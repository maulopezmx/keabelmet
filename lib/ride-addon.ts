/**
 * Transporte opcional (raite) redondo desde La Paz, por expedición.
 * El monto es autoritativo en el servidor; el cliente solo manda un boolean.
 *
 *   - Safari La Ventana: precio fijo por reserva (hasta 4 personas).
 *   (El Sardine Run ya incluye el transporte redondo en su precio desde nov 2026.)
 */
export interface RideAddon {
	mode: "booking" | "person"
	mxn: number
	route: Record<string, string>
}

export const RIDE_ADDONS: Record<string, RideAddon> = {
	"safari-la-ventana": {
		mode: "booking",
		mxn: 1000,
		route: { es: "La Paz ⇄ La Ventana", en: "La Paz ⇄ La Ventana", fr: "La Paz ⇄ La Ventana", zh: "拉巴斯 ⇄ 拉文塔纳", ca: "La Paz ⇄ La Ventana", de: "La Paz ⇄ La Ventana", it: "La Paz ⇄ La Ventana" },
	},
}

/** Aviso corto de que el transporte NO está incluido en el precio (se agrega aparte). */
export const RIDE_NOT_INCLUDED: Record<string, string> = {
	es: "Transporte NO incluido · agrégalo si no tienes auto",
	en: "Transport NOT included · add it if you don't have a car",
	fr: "Transport NON inclus · ajoute-le si tu n'as pas de voiture",
	zh: "不含交通 · 如果没有车请加选",
	ca: "Transport NO inclòs · afegeix-lo si no tens cotxe",
	de: "Transport NICHT inklusive · buch ihn dazu, wenn du kein Auto hast",
	it: "Trasporto NON incluso · aggiungilo se non hai l'auto",
}

export function rideAddonAvailable(slug: string): boolean {
	return slug in RIDE_ADDONS
}

/** Costo del transporte para esa reserva (0 si la expedición no lo ofrece). */
export function rideAddonMxn(slug: string, people: number): number {
	const r = RIDE_ADDONS[slug]
	if (!r) return 0
	return r.mode === "person" ? r.mxn * Math.max(1, Math.round(people) || 1) : r.mxn
}

export function rideRoute(slug: string, locale: string): string {
	const r = RIDE_ADDONS[slug]
	return r ? r.route[locale] ?? r.route.es : "La Paz"
}

/** "por reserva" / "por persona" en cada idioma. */
export function rideUnitLabel(slug: string, locale: string): string {
	const per = RIDE_ADDONS[slug]?.mode === "person"
	const t: Record<string, [string, string]> = {
		es: ["por reserva", "por persona"],
		en: ["per booking", "per person"],
		fr: ["par réservation", "par personne"],
		zh: ["每次预订", "每人"],
		ca: ["per reserva", "per persona"],
		de: ["pro Buchung", "pro Person"],
		it: ["a prenotazione", "a persona"],
	}
	return (t[locale] ?? t.es)[per ? 1 : 0]
}
