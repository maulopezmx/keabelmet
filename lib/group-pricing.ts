/**
 * Precio por persona que depende del tamaño del grupo.
 *
 * La tarjeta de la página muestra (y el catálogo valida) el precio de grupo.
 * Con menos de `minPeople` personas en esa salida se cobra `smallMxn` por
 * persona, porque con grupos chicos hay que acomodar a los clientes con otra
 * tienda de buceo y sale más caro.
 *
 * Se usa igual en el navegador (para mostrar el total) y en el servidor (que
 * es quien decide el monto que se cobra).
 */
export interface SmallGroupRule {
	/** Precio por persona de la tarjeta (grupos de minPeople o más). */
	groupMxn: number
	/** Precio por persona con menos de minPeople personas. */
	smallMxn: number
	minPeople: number
}

export const SMALL_GROUP_RULES: Record<string, SmallGroupRule[]> = {
	// Buceo en Isla Espíritu Santo, con 3 o más / con 1 o 2 personas:
	// certificado $3,900 / $4,500; Scuba Discovery $4,400 / $5,000.
	"buceo-la-paz": [
		{ groupMxn: 3900, smallMxn: 4500, minPeople: 3 },
		{ groupMxn: 4400, smallMxn: 5000, minPeople: 3 },
	],
}

function ruleFor(slug: string, cardMxn: number): SmallGroupRule | undefined {
	return SMALL_GROUP_RULES[slug]?.find((r) => r.groupMxn === cardMxn)
}

/** Precio por persona que se cobra para esa tarjeta y ese número de personas. */
export function groupUnitPrice(slug: string, cardMxn: number, people: number): number {
	const r = ruleFor(slug, cardMxn)
	if (!r) return cardMxn
	return people >= 1 && people < r.minPeople ? r.smallMxn : cardMxn
}

/** La regla de grupo chico de una tarjeta, si tiene (para mostrar el aviso). */
export function smallGroupRule(slug: string, cardMxn: number): SmallGroupRule | undefined {
	return ruleFor(slug, cardMxn)
}

/**
 * Precio de la tarjeta a partir de un precio cobrado: $4,500 → $3,900 en el
 * buceo. Sirve para encontrar el nombre de la opción en reservas ya cobradas.
 */
export function cardAmountFor(slug: string, unitMxn: number): number {
	return SMALL_GROUP_RULES[slug]?.find((r) => r.smallMxn === unitMxn)?.groupMxn ?? unitMxn
}
