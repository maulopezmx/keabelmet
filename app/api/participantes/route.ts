import { NextRequest, NextResponse } from "next/server"
import { getStripe } from "@/lib/stripe"
import { kvConfigured } from "@/lib/kv"
import { bookingsFromPaymentIntent } from "@/lib/bookings"
import { INFO_ACTIVITIES, getParticipantInfo, piIdFromClientSecret, sanitizeInfo, saveParticipantInfo } from "@/lib/participants"

export const runtime = "nodejs"

const noStore = { "Cache-Control": "no-store" }
const err = (error: string, status = 400) => NextResponse.json({ error }, { status, headers: noStore })

/**
 * Solo quien acaba de pagar tiene el client secret del PaymentIntent: con él
 * comprobamos que el pago es real y está pagado antes de leer o guardar datos.
 */
async function paymentFromSecret(cs: string) {
	const piId = piIdFromClientSecret(cs)
	if (!piId) return null
	const pi = await getStripe().paymentIntents.retrieve(piId)
	if (pi.client_secret !== cs.trim()) return null
	if (pi.status !== "succeeded" && pi.status !== "processing") return null
	return pi
}

function eligibility(pi: Awaited<ReturnType<typeof paymentFromSecret>>) {
	const bookings = pi ? bookingsFromPaymentIntent(pi) : []
	const matching = bookings.filter((b) => (INFO_ACTIVITIES as readonly string[]).includes(b.activity))
	return {
		eligible: matching.length > 0,
		activities: [...new Set(matching.map((b) => b.activity))],
		people: Math.max(1, ...matching.map((b) => Number(b.people) || 0)),
	}
}

/** GET ?cs=<client secret>: ¿este pago pide datos de participantes? */
export async function GET(req: NextRequest) {
	const cs = req.nextUrl.searchParams.get("cs") ?? ""
	if (!kvConfigured()) return NextResponse.json({ eligible: false }, { headers: noStore })
	try {
		const pi = await paymentFromSecret(cs)
		if (!pi) return NextResponse.json({ eligible: false }, { headers: noStore })
		const e = eligibility(pi)
		const saved = e.eligible ? await getParticipantInfo(pi.id) : null
		return NextResponse.json({ ...e, submitted: Boolean(saved) }, { headers: noStore })
	} catch {
		return NextResponse.json({ eligible: false }, { headers: noStore })
	}
}

/** POST { cs, locale, info: { participants, comments } } */
export async function POST(req: NextRequest) {
	const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
	if (!body) return err("JSON inválido")
	if (!kvConfigured()) return err("No disponible", 503)
	const cs = typeof body.cs === "string" ? body.cs : ""
	let pi: Awaited<ReturnType<typeof paymentFromSecret>>
	try {
		pi = await paymentFromSecret(cs)
	} catch {
		return err("No pudimos verificar el pago", 502)
	}
	if (!pi) return err("Pago no válido", 403)
	if (!eligibility(pi).eligible) return err("Este pago no pide datos", 400)
	const info = sanitizeInfo(body.info, pi.id, typeof body.locale === "string" ? body.locale : "es")
	if (!info) return err("Faltan datos", 400)
	await saveParticipantInfo(info)
	return NextResponse.json({ ok: true }, { headers: noStore })
}
