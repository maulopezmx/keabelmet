import { NextRequest, NextResponse } from "next/server"
import type Stripe from "stripe"
import { getStripe } from "@/lib/stripe"
import { folioFromPaymentIntent } from "@/lib/reservation"
import { sendClientReminder, sendOwnerReminder } from "@/lib/reminder-email"
import { sendReviewRequests } from "@/lib/review-email"
import { ACTIVITIES, activityLabel, kvConfigured, listBookings, type Booking } from "@/lib/bookings"
import { alreadyReminded, groupByPayment, reminderFor } from "@/lib/reminder-dates"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

// Recordatorios: días antes del tour en que se avisa.
const OWNER_OFFSETS = [7, 2, 1]
const CLIENT_OFFSETS = [7, 1]
const ALL_OFFSETS = Array.from(new Set([...OWNER_OFFSETS, ...CLIENT_OFFSETS])) // [7,2,1]

// Fecha "hoy" en horario de Baja California Sur (UTC-7, sin horario de verano).
function bcsToday(): string {
	const d = new Date(Date.now() - 7 * 3600 * 1000)
	return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`
}

function addDaysISO(iso: string, n: number): string {
	const [y, m, d] = iso.split("-").map(Number)
	const dt = new Date(Date.UTC(y, m - 1, d + n))
	return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, "0")}-${String(dt.getUTCDate()).padStart(2, "0")}`
}

async function searchByDate(stripe: Stripe, dateISO: string): Promise<Stripe.PaymentIntent[]> {
	const out: Stripe.PaymentIntent[] = []
	const query = `status:'succeeded' AND metadata['dateISO']:'${dateISO}'`
	let page = await stripe.paymentIntents.search({ query, limit: 100 })
	out.push(...page.data)
	while (page.has_more && page.next_page) {
		page = await stripe.paymentIntents.search({ query, limit: 100, page: page.next_page })
		out.push(...page.data)
	}
	return out
}

export async function POST(req: NextRequest) {
	return run(req)
}
// Vercel Cron invoca por GET.
export async function GET(req: NextRequest) {
	return run(req)
}

async function run(req: NextRequest) {
	// Seguridad: si hay CRON_SECRET, exige el header que manda Vercel Cron.
	const secret = process.env.CRON_SECRET
	if (secret) {
		const auth = req.headers.get("authorization")
		if (auth !== `Bearer ${secret}`) {
			return NextResponse.json({ error: "no autorizado" }, { status: 401 })
		}
	}

	const stripe = getStripe()
	const today = bcsToday()
	const summary: { date: string; ownerSent: number; clientSent: number; errors: string[] } = {
		date: today, ownerSent: 0, clientSent: 0, errors: [],
	}

	// El panel manda: ahí se mueven y cancelan las reservas. Si no se puede leer, mejor
	// no mandar nada que avisar "tu tour es mañana" con una fecha que ya cambió.
	let panel = new Map<string, Booking[]>()
	let offsets = ALL_OFFSETS
	if (kvConfigured()) {
		try {
			panel = groupByPayment(await listBookings())
		} catch (err) {
			offsets = []
			summary.errors.push(`panel: ${err instanceof Error ? err.message : "error"}`)
		}
	}

	for (const offset of offsets) {
		const targetDate = addDaysISO(today, offset)
		let pis: Stripe.PaymentIntent[]
		try {
			pis = await searchByDate(stripe, targetDate)
			// Reservas movidas a este día: en Stripe siguen con su fecha original.
			const found = new Set(pis.map((pi) => pi.id))
			for (const [piId, rows] of panel) {
				if (found.has(piId) || !reminderFor(rows, undefined, targetDate).send) continue
				try {
					const pi = await stripe.paymentIntents.retrieve(piId)
					if (pi.status === "succeeded") pis.push(pi)
				} catch (err) {
					summary.errors.push(`retrieve ${piId}: ${err instanceof Error ? err.message : "error"}`)
				}
			}
		} catch (err) {
			summary.errors.push(`search ${targetDate}: ${err instanceof Error ? err.message : "error"}`)
			continue
		}

		for (const pi of pis) {
			const m = pi.metadata ?? {}
			if (!m.slug || !m.customerEmail) continue
			const { send, booking } = reminderFor(panel.get(pi.id), m.dateISO, targetDate)
			if (!send) continue
			// Si en el panel también se cambió la actividad, el aviso habla de la nueva.
			const changed = booking && booking.activity !== m.slug && ACTIVITIES.some((a) => a.slug === booking.activity) ? booking.activity : null

			const reservation = {
				folio: folioFromPaymentIntent(pi.id),
				paymentIntentId: pi.id,
				slug: changed ?? m.slug,
				expeditionName: changed ? activityLabel(changed) : m.expeditionName || m.slug,
				cardName: changed ? "" : m.cardName || "",
				dateISO: targetDate,
				people: booking?.people || Number(m.people) || 1,
				totalMxn: Number(m.totalMxn) || Math.round((pi.amount || 0) / 100),
				rideAddon: m.rideAddon === "true",
				customerName: m.customerName || "",
				customerEmail: m.customerEmail,
				customerPhone: m.customerPhone || "",
				locale: m.locale || "es",
			}

			const marks: Record<string, string> = {}

			// Aviso al dueño (7, 2, 1 días antes), idempotente por metadata.
			if (OWNER_OFFSETS.includes(offset) && !alreadyReminded(m[`remOwn${offset}`], m.dateISO, targetDate)) {
				const r = await sendOwnerReminder(reservation, offset)
				if (r.ok) { marks[`remOwn${offset}`] = targetDate; summary.ownerSent++ }
				else summary.errors.push(`owner ${pi.id} d${offset}: ${r.error}`)
			}

			// Recordatorio al cliente (7, 1 días antes), idempotente por metadata.
			if (CLIENT_OFFSETS.includes(offset) && !alreadyReminded(m[`remCli${offset}`], m.dateISO, targetDate)) {
				const r = await sendClientReminder(reservation, offset)
				if (r.ok) { marks[`remCli${offset}`] = targetDate; summary.clientSent++ }
				else summary.errors.push(`client ${pi.id} d${offset}: ${r.error}`)
			}

			if (Object.keys(marks).length > 0) {
				try {
					await stripe.paymentIntents.update(pi.id, { metadata: { ...m, ...marks } })
				} catch {
					/* no bloqueamos el proceso por un fallo al marcar */
				}
			}
		}
	}

	// Reseñas: al día siguiente del último tour de cada cliente.
	let reviews: { sent: number; skipped: number; errors: string[] } = { sent: 0, skipped: 0, errors: [] }
	try {
		reviews = await sendReviewRequests(stripe, addDaysISO(today, -1))
	} catch (err) {
		reviews.errors.push(err instanceof Error ? err.message : "error")
	}

	return NextResponse.json({ ok: true, ...summary, reviews })
}
