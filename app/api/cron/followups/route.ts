import { NextRequest, NextResponse } from "next/server"
import { storeConfigured } from "@/lib/whatsapp/store"
import { runFollowUps } from "@/lib/whatsapp/followup"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 300

/**
 * Cron (8 a. m. y 2 p. m. en La Paz): seguimiento de cotizaciones del bot que
 * no se pagaron. Ver lib/whatsapp/followup.ts.
 */
export async function GET(req: NextRequest) {
	const secret = process.env.CRON_SECRET
	if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
		return NextResponse.json({ error: "no autorizado" }, { status: 401 })
	}
	if (!storeConfigured()) return NextResponse.json({ error: "Falta conectar la base de datos" }, { status: 500 })
	const report = await runFollowUps()
	return NextResponse.json({
		mode: report.mode,
		checked: report.checked,
		sent: report.sent.length,
		previewed: report.previewed.length,
		skipped: report.skipped.length,
		cold: report.cold.length,
		errors: report.errors,
	})
}
