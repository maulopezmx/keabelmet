import type { Deal } from "@/lib/deal"

/**
 * Lee los conceptos de un deal y los separa en una actividad por renglón.
 * El bot escribe cada concepto como "Actividad · Opción · 2 personas · 2026-12-11 · Descuento";
 * los deals hechos a mano en /arma-deal llevan texto libre. Si algún concepto no se
 * entiende (actividad o fecha), devuelve null y la reserva entra como un solo renglón,
 * igual que antes.
 */
export interface DealPart {
	slug: string
	dateISO: string
	/** 0 si el concepto es por embarcación o no dice personas. */
	people: number
	amountMxn: number
	/** Transporte comprado junto con esta actividad (se suma a su precio). */
	ride: boolean
	label: string
}

const DATE = /\b(\d{4}-\d{2}-\d{2})\b/
const PEOPLE = /(\d+)\s*(?:personas?|people|persons?|pax|personnes?|Personen|persone)\b/i

/** Actividad a partir del nombre (primer tramo del concepto), en cualquiera de los idiomas del sitio. */
export function slugFromDealLabel(label: string): string | null {
	const s = label.split(" · ")[0].toLowerCase()
	if (/transport|traslado/.test(s)) return null
	if (/open water/.test(s)) return "certificacion-open-water"
	if (/cabo pulmo/.test(s)) return "buceo-cabo-pulmo"
	if (/(buceo|bucear|dive|diving|plong|tauch|immersion|busseig).*(esp[ií]ritu|la paz)|(esp[ií]ritu|la paz).*(buceo|dive|diving)/.test(s)) return "buceo-la-paz"
	if (/scuba discovery|buceo (desde|de) playa|beach dive/.test(s)) return "scuba-discovery"
	if (/tibur|whale shark|requin|walhai|squalo|tauró|鲸鲨/.test(s)) return "tiburon-ballena"
	if (/ballena gris|gray whale|grey whale|baleine grise|grauwal|balena grigia|balena grisa|灰鲸/.test(s)) return "tour-ballena-gris"
	if (/magdalena|sardine/.test(s)) return "safari-bahia-magdalena"
	if (/ventana/.test(s)) return "safari-la-ventana"
	if (/esp[ií]ritu santo/.test(s)) return "tour-espiritu-santo"
	return null
}

export function splitDeal(deal: Deal): DealPart[] | null {
	const parts: DealPart[] = []
	const rides: { dateISO?: string; amountMxn: number }[] = []
	for (const l of deal.lines) {
		const first = l.label.split(" · ")[0].toLowerCase()
		const date = l.label.match(DATE)?.[1]
		if (/transport|traslado/.test(first)) {
			rides.push({ dateISO: date, amountMxn: l.amountMxn })
			continue
		}
		const slug = slugFromDealLabel(l.label)
		if (!slug) return null
		parts.push({ slug, dateISO: date ?? "", people: Number(l.label.match(PEOPLE)?.[1] ?? 0), amountMxn: l.amountMxn, ride: false, label: l.label })
	}
	if (!parts.length) return null
	// Un solo concepto sin fecha (deals de /arma-deal): usa la fecha de inicio del deal.
	if (parts.length === 1 && !parts[0].dateISO && deal.startISO && DATE.test(deal.startISO)) parts[0].dateISO = deal.startISO
	if (parts.some((p) => !p.dateISO)) return null
	// El transporte se suma a La Ventana del mismo día (o a la única La Ventana del deal).
	for (const r of rides) {
		const ventanas = parts.filter((p) => p.slug === "safari-la-ventana")
		const target = ventanas.find((p) => p.dateISO === r.dateISO) ?? (ventanas.length === 1 ? ventanas[0] : undefined)
		if (!target) return null
		target.amountMxn += r.amountMxn
		target.ride = true
	}
	return parts
}

/** Reparte un monto entre las partes en proporción a su precio; el redondeo cae en la primera. */
export function spread(total: number, parts: DealPart[]): number[] {
	const sum = parts.reduce((a, p) => a + p.amountMxn, 0) || 1
	const out = parts.map((p) => Math.round((total * p.amountMxn) / sum))
	out[0] += total - out.reduce((a, b) => a + b, 0)
	return out
}
