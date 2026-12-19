import { NextRequest, NextResponse } from "next/server"
import { storeConfigured } from "@/lib/whatsapp/store"
import { runWeatherWatch } from "@/lib/weather-watch"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 120

/**
 * Cron (8 a. m. y 6 p. m. en La Paz): vigila el clima de las reservas de los
 * próximos días y avisa al cliente si puede cerrar el puerto. Ver
 * lib/weather-watch.ts.
 */
export async function GET(req: NextRequest) {
	const secret = process.env.CRON_SECRET
	if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
		return NextResponse.json({ error: "no autorizado" }, { status: 401 })
	}
	if (!storeConfigured()) return NextResponse.json({ error: "Falta conectar la base de datos" }, { status: 500 })
	const r = await runWeatherWatch()
	return NextResponse.json({
		mode: r.mode,
		checked: r.checked,
		groups: r.groups.map((g) => ({ name: g.name, items: g.items.map((i) => `${i.kind} ${i.booking.dateISO} ${i.booking.activity}`), channels: g.channels })),
		errors: r.errors,
	})
}
