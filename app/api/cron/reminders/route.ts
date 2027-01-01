import { NextRequest, NextResponse } from "next/server"
import { getStripe } from "@/lib/stripe"
import { runReminders } from "@/lib/reminders"
import { sendReviewRequests } from "@/lib/review-email"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

// Fecha en horario de Baja California Sur (UTC-7, sin horario de verano), `n` días después de hoy.
function bcsDay(n = 0): string {
	return new Date(Date.now() - 7 * 3600 * 1000 + n * 24 * 3600 * 1000).toISOString().slice(0, 10)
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
	// Recordatorios antes del tour (ver lib/reminders.ts).
	const summary = await runReminders(stripe, bcsDay())
	if (summary.errors.length) console.error("[cron/reminders]", summary.errors.join(" | "))

	// Reseñas: al día siguiente del último tour de cada cliente.
	let reviews: { sent: number; skipped: number; errors: string[] } = { sent: 0, skipped: 0, errors: [] }
	try {
		reviews = await sendReviewRequests(stripe, bcsDay(-1))
	} catch (err) {
		reviews.errors.push(err instanceof Error ? err.message : "error")
	}

	return NextResponse.json({ ok: true, ...summary, reviews })
}
