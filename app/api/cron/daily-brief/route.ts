import { NextRequest, NextResponse } from "next/server"
import { kvConfigured } from "@/lib/bookings"
import { sendDailyBrief } from "@/lib/daily-brief"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 120

/** Cron diario (7 p. m. en La Paz): resumen del día para el equipo. Ver lib/daily-brief.ts. */
export async function GET(req: NextRequest) {
	const secret = process.env.CRON_SECRET
	if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
		return NextResponse.json({ error: "no autorizado" }, { status: 401 })
	}
	if (!kvConfigured()) return NextResponse.json({ error: "Falta conectar la base de datos" }, { status: 500 })
	const r = await sendDailyBrief()
	return NextResponse.json(r, { status: r.ok ? 200 : 500 })
}
