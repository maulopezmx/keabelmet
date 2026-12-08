import { NextRequest, NextResponse } from "next/server"
import { kvConfigured } from "@/lib/kv"
import { refreshRates } from "@/lib/fx"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/** Cron semanal: actualiza los tipos de cambio al de hoy. */
export async function GET(req: NextRequest) {
	const secret = process.env.CRON_SECRET
	if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
		return NextResponse.json({ error: "no autorizado" }, { status: 401 })
	}
	if (!kvConfigured()) return NextResponse.json({ error: "Falta conectar la base de datos" }, { status: 500 })
	const fx = await refreshRates()
	if (!fx) return NextResponse.json({ error: "No se pudo bajar el tipo de cambio; se queda el anterior" }, { status: 502 })
	return NextResponse.json({ ok: true, ...fx })
}
