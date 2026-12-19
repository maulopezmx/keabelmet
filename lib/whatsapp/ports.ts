/**
 * Estado de los puertos por zona. La Capitanía de Puerto cierra la navegación
 * de embarcaciones menores con viento fuerte (sobre todo nortes) y no publica
 * el estado en un lugar que se pueda leer solo, así que lo marca el equipo en
 * el panel de WhatsApp. El bot lo usa para no vender salidas con el puerto
 * cerrado. Sin dependencias de servidor: lo usan el panel (cliente) y el bot.
 */
export const PORT_ZONES = [
	{
		id: "la-paz",
		label: "La Paz (Muelle Fiscal y bahía)",
		slugs: ["tiburon-ballena", "tour-espiritu-santo", "buceo-la-paz", "scuba-discovery", "certificacion-open-water"],
	},
	{ id: "la-ventana", label: "La Ventana", slugs: ["safari-la-ventana"] },
	{ id: "cabo-pulmo", label: "Cabo Pulmo", slugs: ["buceo-cabo-pulmo"] },
	{ id: "puerto-chale", label: "Puerto Chale / Bahía Magdalena", slugs: ["tour-ballena-gris", "safari-bahia-magdalena"] },
] as const

export type PortId = (typeof PORT_ZONES)[number]["id"]

export interface PortStatus {
	closed: boolean
	/** Nota del equipo, p. ej. "posiblemente abre el martes". */
	note: string
	updatedAt: number
}

export function isPortId(id: unknown): id is PortId {
	return PORT_ZONES.some((p) => p.id === id)
}

export function portZoneFor(slug: string): (typeof PORT_ZONES)[number] | undefined {
	return PORT_ZONES.find((p) => (p.slugs as readonly string[]).includes(slug))
}

/** Con el puerto cerrado, el bot no cobra salidas de hoy ni de mañana. */
export const PORT_BLOCK_DAYS = 2

/**
 * Cierre previsto por rango de fechas (p. ej. un norte pronosticado del 23 al
 * 26). A diferencia de "cerrado" (que es el estado de hoy), sirve para que el
 * bot no cobre salidas de esas fechas aunque falten días.
 */
export interface PortClosure {
	id: string
	zone: PortId
	/** AAAA-MM-DD, inclusive. */
	from: string
	/** AAAA-MM-DD, inclusive. */
	to: string
	note: string
	createdAt: number
}

export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/

/** Cierre previsto que cubre esa zona y fecha, si hay. */
export function closureFor(closures: readonly PortClosure[] | undefined, zone: PortId, dateISO: string): PortClosure | undefined {
	return (closures ?? []).find((c) => c.zone === zone && c.from <= dateISO && dateISO <= c.to)
}

/** Cierres que no han terminado, ordenados por fecha. */
export function upcomingClosures(closures: readonly PortClosure[] | undefined, todayISO: string): PortClosure[] {
	return (closures ?? []).filter((c) => c.to >= todayISO).sort((a, b) => a.from.localeCompare(b.from))
}

export function zoneLabel(zone: PortId): string {
	return PORT_ZONES.find((z) => z.id === zone)?.label ?? zone
}
