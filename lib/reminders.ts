import type Stripe from "stripe"
import { ACTIVITIES, activityLabel, bookingPending, isPrivateBooking, kvConfigured, listBookings, syncFromStripe, type Booking } from "@/lib/bookings"
import { optionLabel } from "@/lib/bookable-activities"
import { activityName, unpackItems } from "@/lib/deposit"
import { kv } from "@/lib/kv"
import { isValidLocale } from "@/lib/i18n"
import { folioFromPaymentIntent } from "@/lib/reservation"
import { sendClientReminder, sendOwnerReminder, type ReminderData } from "@/lib/reminder-email"

/**
 * Recordatorios antes del tour, para todo lo pagado en la página: tours sueltos,
 * carrito y links personalizados.
 *
 * Manda el panel de reservas: ahí hay un renglón por actividad y es donde se
 * mueven y cancelan. La metadata de Stripe guarda la fecha original de la compra,
 * así que solo sirve de respaldo para tours sueltos que no están en el panel.
 */

/** Días antes del tour en que se avisa. */
const OWNER_OFFSETS = [7, 2, 1]
const CLIENT_OFFSETS = [7, 1]
const ALL_OFFSETS = [7, 2, 1]
/** La marca de "ya se mandó" se borra sola cuando el tour ya pasó. */
const MARK_TTL_S = 30 * 24 * 3600

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const errText = (err: unknown) => (err instanceof Error ? err.message : "error")

export interface ReminderSummary {
	date: string
	ownerSent: number
	clientSent: number
	errors: string[]
}

function addDaysISO(iso: string, n: number): string {
	const [y, m, d] = iso.split("-").map(Number)
	return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10)
}

/** Reservas del panel agrupadas por pago de Stripe. */
export function groupByPayment(bookings: Booking[]): Map<string, Booking[]> {
	const out = new Map<string, Booking[]>()
	for (const b of bookings) if (b.piId) out.set(b.piId, [...(out.get(b.piId) ?? []), b])
	return out
}

function isRefunded(pi: Stripe.PaymentIntent): boolean {
	const charge = pi.latest_charge
	return !!charge && typeof charge === "object" && charge.refunded
}

/** Tours sueltos pagados para ese día según Stripe (respaldo de lo que no está en el panel). */
async function searchByDate(stripe: Stripe, dateISO: string): Promise<Stripe.PaymentIntent[]> {
	const out: Stripe.PaymentIntent[] = []
	const params = { query: `status:'succeeded' AND metadata['dateISO']:'${dateISO}'`, limit: 100, expand: ["data.latest_charge"] }
	let page = await stripe.paymentIntents.search(params)
	out.push(...page.data)
	while (page.has_more && page.next_page) {
		page = await stripe.paymentIntents.search({ ...params, page: page.next_page })
		out.push(...page.data)
	}
	return out
}

/** Datos del correo. `row` es el renglón del panel; sin él se usa lo que dice Stripe. */
export function reminderData(pi: Stripe.PaymentIntent, dateISO: string, row?: Booking, siblings: Booking[] = []): ReminderData {
	const m = pi.metadata ?? {}
	const locale = isValidLocale(m.locale) ? m.locale : "es"
	const paidMxn = Math.round((pi.amount_received || pi.amount || 0) / 100)
	const single = !!m.slug
	const slug = row && (!single || ACTIVITIES.some((a) => a.slug === row.activity)) ? row.activity : m.slug
	const known = ACTIVITIES.some((a) => a.slug === slug)
	const same = single && slug === m.slug

	let cardName = same ? m.cardName || "" : ""
	if (m.kind === "deposit" && row) {
		const item = unpackItems(m.items)[Number(row.id.split("#")[1])]
		if (item?.slug === slug) cardName = optionLabel(slug, item.unitAmountMxn, locale)
	}

	return {
		folio: folioFromPaymentIntent(pi.id),
		paymentIntentId: pi.id,
		slug,
		expeditionName: same && m.expeditionName ? m.expeditionName : known ? activityName(slug, locale) : row?.activityLabel || activityLabel(slug),
		cardName,
		dateISO,
		// 0 = no se sabe (links sin número de personas): el correo omite el renglón.
		people: row ? row.people : Number(m.people) || 1,
		totalMxn: single ? Number(m.totalMxn) || paidMxn : paidMxn,
		rideAddon: row?.transport ? row.transport === "si" : m.rideAddon === "true",
		customerName: m.customerName || row?.name || "",
		// El correo del panel manda por si el equipo corrigió uno mal escrito.
		customerEmail: row && EMAIL_RE.test(row.email) ? row.email : m.customerEmail || "",
		customerPhone: m.customerPhone || row?.phone || "",
		locale,
		hasVoucher: single,
		isPrivate: !!row && isPrivateBooking(row),
		packageSize: siblings.filter((b) => b.status === "active").length,
		pendingMxn: siblings.filter((b) => b.status === "active").reduce((sum, b) => sum + bookingPending(b), 0),
	}
}

/**
 * Aparta el aviso antes de mandarlo, para que nunca salga dos veces. La marca
 * incluye la fecha: si la reserva se mueve, el aviso de la fecha nueva sí sale.
 */
async function sendOnce(key: string, send: () => Promise<{ ok: boolean; error?: string }>): Promise<"sent" | "skipped"> {
	if ((await kv("SET", key, "1", "NX", "EX", MARK_TTL_S)) !== "OK") return "skipped"
	// Resend acepta máximo 10 envíos por segundo.
	await new Promise((r) => setTimeout(r, 150))
	const r = await send()
	if (r.ok) return "sent"
	await kv("DEL", key)
	throw new Error(r.error || "no se pudo mandar")
}

export async function runReminders(stripe: Stripe, today: string): Promise<ReminderSummary> {
	const summary: ReminderSummary = { date: today, ownerSent: 0, clientSent: 0, errors: [] }
	if (!kvConfigured()) {
		summary.errors.push("Falta conectar la base de datos")
		return summary
	}

	// Por si algún pago no entró al panel (webhook caído). Si falla, seguimos con lo que hay.
	try {
		await syncFromStripe(stripe)
	} catch (err) {
		summary.errors.push(`sync: ${errText(err)}`)
	}

	// Si no se puede leer el panel, mejor no mandar nada que avisar "tu tour es
	// mañana" con una fecha que ya cambió.
	let panel: Map<string, Booking[]>
	try {
		panel = groupByPayment(await listBookings())
	} catch (err) {
		summary.errors.push(`panel: ${errText(err)}`)
		return summary
	}

	for (const offset of ALL_OFFSETS) {
		const dateISO = addDaysISO(today, offset)
		const due: { id: string; pi: Stripe.PaymentIntent; row?: Booking }[] = []

		for (const [piId, rows] of panel) {
			const todays = rows.filter((b) => b.status === "active" && b.dateISO === dateISO)
			if (!todays.length) continue
			try {
				const pi = await stripe.paymentIntents.retrieve(piId, { expand: ["latest_charge"] })
				if (pi.status === "succeeded" && !isRefunded(pi)) due.push(...todays.map((row) => ({ id: row.id, pi, row })))
			} catch (err) {
				summary.errors.push(`retrieve ${piId}: ${errText(err)}`)
			}
		}
		try {
			for (const pi of await searchByDate(stripe, dateISO)) {
				if (!panel.has(pi.id) && pi.metadata?.slug && !isRefunded(pi)) due.push({ id: `${pi.id}#0`, pi })
			}
		} catch (err) {
			summary.errors.push(`search ${dateISO}: ${errText(err)}`)
		}

		for (const { id, pi, row } of due) {
			const data = reminderData(pi, dateISO, row, panel.get(pi.id))
			const m = pi.metadata ?? {}
			// Marcas de la versión anterior: valían para la fecha original del tour suelto.
			const legacy = (k: string) => m[k] === "1" && m.dateISO === dateISO
			if (OWNER_OFFSETS.includes(offset) && !legacy(`remOwn${offset}`)) {
				try {
					if ((await sendOnce(`bk:rem:${id}:own${offset}:${dateISO}`, () => sendOwnerReminder(data, offset))) === "sent") summary.ownerSent++
				} catch (err) {
					summary.errors.push(`owner ${id} d${offset}: ${errText(err)}`)
				}
			}
			if (CLIENT_OFFSETS.includes(offset) && !legacy(`remCli${offset}`) && EMAIL_RE.test(data.customerEmail)) {
				try {
					if ((await sendOnce(`bk:rem:${id}:cli${offset}:${dateISO}`, () => sendClientReminder(data, offset))) === "sent") summary.clientSent++
				} catch (err) {
					summary.errors.push(`client ${id} d${offset}: ${errText(err)}`)
				}
			}
		}
	}
	return summary
}
