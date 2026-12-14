import { NextRequest, NextResponse } from "next/server"
import { getSettings, storeConfigured } from "@/lib/whatsapp/store"
import { PORT_ZONES } from "@/lib/whatsapp/ports"
import { forecastFor } from "@/lib/whatsapp/weather"
import { notifyOwnerText } from "@/lib/whatsapp/notify"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const TZ = "America/Mazatlan"
const DAY_MS = 24 * 3600 * 1000

function isoIn(days: number): string {
	return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(Date.now() + days * DAY_MS))
}

/**
 * Cron diario (tarde): si mañana o pasado pinta viento como para que Capitanía
 * cierre algún puerto, o si un puerto lleva días marcado como cerrado, le manda
 * un correo al equipo para que actualice el estado en el panel de WhatsApp.
 */
export async function GET(req: NextRequest) {
	const secret = process.env.CRON_SECRET
	if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
		return NextResponse.json({ error: "no autorizado" }, { status: 401 })
	}
	if (!storeConfigured()) return NextResponse.json({ error: "Falta conectar la base de datos" }, { status: 500 })

	const dates = [isoIn(1), isoIn(2)]
	const settings = await getSettings()
	const alerts: string[] = []

	for (const zone of PORT_ZONES) {
		const forecast = await forecastFor(zone.slugs[0], dates)
		for (const f of forecast ?? []) {
			if (f.outlook !== "riesgoso") continue
			alerts.push(
				`• ${zone.label}, ${f.date}: viento hasta ${f.windKn ?? "?"} nudos${f.windFrom ? ` del ${f.windFrom}` : ""}, ráfagas ${f.gustKn ?? "?"}. Puede cerrar el puerto.`,
			)
		}
		const st = settings.ports?.[zone.id]
		if (st?.closed && Date.now() - st.updatedAt > 2 * DAY_MS) {
			alerts.push(`• ${zone.label} sigue marcado como CERRADO desde hace ${Math.floor((Date.now() - st.updatedAt) / DAY_MS)} días. ¿Ya abrió?`)
		}
	}

	if (alerts.length) {
		await notifyOwnerText(
			"⚓ Revisa el estado de los puertos",
			`${alerts.join("\n")}\n\nSi Capitanía cierra o abre un puerto, márcalo en el panel de WhatsApp (Estado de puertos) para que el bot no venda salidas con el puerto cerrado.`,
		)
	}
	return NextResponse.json({ ok: true, alerts })
}
