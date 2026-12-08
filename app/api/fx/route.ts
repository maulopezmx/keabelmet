import { NextResponse } from "next/server"
import { getRates } from "@/lib/fx"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/** Tipos de cambio para mostrar precios en USD/EUR/CAD (se actualizan cada 7 días). */
export async function GET() {
	const fx = await getRates()
	return NextResponse.json(fx, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } })
}
