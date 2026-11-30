/**
 * Reportes de avistamientos por safari. Solo aplican a los safaris de búsqueda
 * de vida silvestre (La Ventana y Sardine Run); los demás son tours con un
 * animal o un recorrido fijo y no llevan reporte.
 * Sin dependencias de servidor: lo usan el panel (cliente) y el bot.
 */
export const SIGHTING_SAFARIS = [
	{
		slug: "safari-la-ventana",
		label: "Safari La Ventana",
		placeholder: "Ej.: Esta semana: orcas el martes, muchas móbulas y delfines; ballena jorobada el sábado.",
	},
	{
		slug: "safari-bahia-magdalena",
		label: "Sardine Run (Bahía Magdalena)",
		placeholder: "Ej.: Esta semana: bolas de sardina el jueves con marlines, lobos marinos y ballenas de Bryde.",
	},
] as const

export type SightingSafari = (typeof SIGHTING_SAFARIS)[number]["slug"]

export interface SightingReport {
	text: string
	updatedAt: number
}

/** Después de 2 semanas sin actualizar, el bot ya no usa el reporte. */
export const SIGHTINGS_MAX_AGE_MS = 14 * 24 * 3600 * 1000

export function isSightingSafari(slug: unknown): slug is SightingSafari {
	return SIGHTING_SAFARIS.some((s) => s.slug === slug)
}
