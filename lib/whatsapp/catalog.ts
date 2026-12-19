import { experiences } from "@/constants/experiences"
import { getStoryPage } from "@/constants/story-pages"
import { getSeason, isDateInSeason, seasonLabel } from "@/lib/expedition-seasons"
import { computePackageDiscount, PACKAGES } from "@/lib/packages"
import { isValidPrice, boatCapacity } from "@/lib/pricing-catalog"
import { groupUnitPrice, smallGroupRule } from "@/lib/group-pricing"
import { signDeal, computeDealTotals, DEAL_DEPOSIT_RATE, type Deal, type DealLine } from "@/lib/deal"
import { SITE_URL } from "@/lib/seo"
import { rideAddonAvailable, rideAddonMxn, rideRoute } from "@/lib/ride-addon"
import type { Locale } from "@/lib/i18n"

/**
 * En WhatsApp el anticipo se permite (solo si el cliente lo pide) con 3 o más
 * actividades o con más de 3 personas. El carrito de la web sigue con su regla
 * de 3 o más actividades (lib/deposit.ts).
 */
const DEPOSIT_MIN_ACTIVITIES = 3
const DEPOSIT_MIN_PEOPLE = 4

/**
 * Catálogo y cotizaciones del bot. Todo precio sale de las tarjetas de precio
 * de las páginas de expedición (la misma fuente que valida el cobro en el
 * servidor): el modelo solo elige actividad, modalidad, personas y fecha; nunca
 * escribe un monto.
 */

const PHOTO_BY_SLUG: Record<string, string> = {
	"tiburon-ballena": "tiburon",
	"safari-bahia-magdalena": "sardine",
	"safari-la-ventana": "orca",
	"tour-ballena-gris": "ballena-gris",
	"tour-espiritu-santo": "lobos",
	"buceo-la-paz": "buceo-espiritu",
	"certificacion-open-water": "open-water",
	"scuba-discovery": "buceo-playa",
	"buceo-cabo-pulmo": "cabo-pulmo",
}

export interface CatalogOption {
	/** Identificador estable "slug#índice" que usa el modelo. */
	id: string
	slug: string
	index: number
	activity: string
	name: string
	amountMxn?: number
	/** true si el precio es por embarcación (no se multiplica por personas). */
	perBoat: boolean
	unitNote?: string
	items: string[]
}

type PricingCard = { name: string; amountMxn?: number; amountText?: string; amountNote?: string; desc?: string; sub?: string; items?: string[] }

function pricingCards(slug: string, locale: Locale): PricingCard[] {
	const page = getStoryPage(slug, locale)
	const cards: PricingCard[] = []
	for (const b of page?.blocks ?? []) if (b.type === "pricing") cards.push(...b.cards)
	return cards
}

export function catalogOptions(locale: Locale = "es"): CatalogOption[] {
	const out: CatalogOption[] = []
	for (const exp of experiences) {
		const es = pricingCards(exp.slug, "es")
		const loc = pricingCards(exp.slug, locale)
		const title = ((exp.i18n as Record<string, { title: string }>)[locale] ?? exp.i18n.es).title
		es.forEach((card, index) => {
			const shown = loc[index] ?? card
			out.push({
				id: `${exp.slug}#${index}`,
				slug: exp.slug,
				index,
				activity: title,
				name: shown.name,
				amountMxn: card.amountMxn,
				perBoat: /embarcaci|lancha completa|boat/i.test(card.amountNote ?? ""),
				unitNote: shown.amountNote,
				items: shown.items ?? [],
			})
		})
	}
	return out
}

export function optionIds(): string[] {
	return catalogOptions("es").map((o) => o.id)
}

const mxn = (n: number) => `$${n.toLocaleString("es-MX")} MXN`

/** Texto del catálogo para el prompt del sistema (estable: no depende de la fecha). */
export function catalogText(): string {
	const parts: string[] = []
	for (const exp of experiences) {
		const page = getStoryPage(exp.slug, "es")
		if (!page) continue
		const season = getSeason(exp.slug)
		const lines: string[] = [
			`## ${exp.i18n.es.title} (slug: ${exp.slug})`,
			`Página: ${SITE_URL}${exp.href}`,
			`Temporada: ${seasonLabel(exp.slug, "es")} · Máximo ${season.maxPeople} personas por reserva`,
			`Resumen: ${exp.i18n.es.description}`,
		]
		for (const b of page.blocks) {
			switch (b.type) {
				case "quickfacts":
					lines.push(`Datos: ${b.items.map((i) => `${i.label}: ${i.value}`).join(" · ")}`)
					break
				case "pricing":
					lines.push("Opciones y precios:")
					b.cards.forEach((c, i) => {
						const price = typeof c.amountMxn === "number" ? `${mxn(c.amountMxn)} ${c.amountNote ?? ""}`.trim() : `${c.amountText ?? "A cotizar"} ${c.amountNote ?? ""}`.trim()
						lines.push(`- [${exp.slug}#${i}] ${c.name}: ${price}${c.sub ? ` (${c.sub})` : ""}${c.desc ? `. ${c.desc}` : ""}`)
						if (c.items?.length) lines.push(`  Incluye: ${c.items.join("; ")}`)
						const g = typeof c.amountMxn === "number" ? smallGroupRule(exp.slug, c.amountMxn) : undefined
						if (g) lines.push(`  Precio según el grupo: ${mxn(g.groupMxn)} por persona con ${g.minPeople} o más personas; con menos, ${mxn(g.smallMxn)} por persona (cotizar lo aplica solo).`)
					})
					if (b.note) lines.push(`Nota de precios: ${b.note}`)
					break
				case "details":
				case "policies":
					for (const it of b.items) {
						const text = "text" in it ? it.text : it.paragraphs.join(" ")
						lines.push(`${it.title}: ${text}`)
					}
					break
				case "info":
					lines.push(b.items.map((i) => `${i.label}: ${i.value}`).join(" · "))
					break
				case "groups":
					for (const g of b.groups) lines.push(`${g.name}: ${g.items.join("; ")}`)
					break
				case "timeline":
					lines.push(`Itinerario: ${b.items.map((i) => `${i.time ? `${i.time} ` : ""}${i.title}`).join(" → ")}`)
					break
				case "faq":
					for (const it of b.items) lines.push(`P: ${it.q} R: ${it.a.join(" ")}`)
					break
			}
		}
		parts.push(lines.join("\n"))
	}
	const combos = PACKAGES.map(
		(p) =>
			p.perPersonOffMxn
				? `- ${p.name.es}: por persona que haga todas estas actividades (${p.slugs.join(", ")}), descuento fijo de ${Object.entries(p.perPersonOffMxn).map(([s, v]) => `$${v} MXN en ${s}`).join(" y ")}; las demás quedan a precio normal`
				: `- ${p.name.es}: ${Math.round(p.off * 100)}% de descuento por persona que haga todas estas actividades: ${p.slugs.join(", ")}`,
	)
	return `${parts.join("\n\n")}\n\n## Paquetes con descuento (se aplican solos al cotizar)\n${combos.join("\n")}`
}

// ── Cotización ─────────────────────────────────────────────────────────────

export interface QuoteItemInput {
	opcion: string
	/** Total de personas, contando bebés y niños. */
	personas: number
	fecha?: string | null
	/** Transporte opcional desde La Paz (solo expediciones que lo ofrecen). */
	transporte?: boolean
	/** Edades de los menores de 7 años incluidos en personas (para tarifa de niños). */
	edadesNinos?: number[]
	/** Safari La Ventana privado: horas en el agua (6 normal, 8 o 10 = día largo con costo extra). */
	horas?: number
}

/**
 * Safari La Ventana privado:
 * - Varios días privados en la misma reserva: 10 % de descuento en cada uno con
 *   2 o 3 días, 15 % con 4 o más.
 * - Día largo: el día normal es de ~6 h (8:00 a ~14:00); 8 h en el agua suma
 *   $6,000 y 10 h suma $8,000 (renglón aparte, sin descuento).
 */
export const MULTI_DAY_PRIVATE_SLUG = "safari-la-ventana"
export const MULTI_DAY_PRIVATE_TIERS = [
	{ minDays: 4, pct: 0.15 },
	{ minDays: 2, pct: 0.1 },
] as const
export const LONG_DAY_EXTRA_MXN: Record<number, number> = { 8: 6000, 10: 8000 }

/**
 * Tarifa de niños en los tours en lancha (precio por persona): menores de 3
 * años gratis, de 3 a 6 años mitad de precio, de 7 en adelante precio completo.
 * Ajusta las edades aquí si cambia la política.
 */
export const KIDS_FREE_MAX_AGE = 2
export const KIDS_HALF_MAX_AGE = 6
const KIDS_PRICING = new Set(["tiburon-ballena", "tour-ballena-gris", "tour-espiritu-santo"])
/** Con niños solo se va en privado (en compartido no se aceptan menores). */
const KIDS_PRIVATE_ONLY = new Set(["safari-la-ventana", "safari-bahia-magdalena"])

function kidsBreakdown(slug: string, people: number, ages: number[] | undefined): { free: number; half: number; note?: string } {
	const kids = (ages ?? []).filter((a) => Number.isFinite(a) && a >= 0 && a <= KIDS_HALF_MAX_AGE).slice(0, Math.max(0, people - 1))
	if (!kids.length || !KIDS_PRICING.has(slug)) return { free: 0, half: 0 }
	const free = kids.filter((a) => a <= KIDS_FREE_MAX_AGE).length
	const half = kids.length - free
	const parts = [free ? `${free} ${free === 1 ? "bebé gratis" : "bebés gratis"}` : "", half ? `${half} ${half === 1 ? "niño a mitad de precio" : "niños a mitad de precio"}` : ""].filter(Boolean)
	return { free, half, note: parts.join(", ") }
}

export interface QuoteLine {
	optionId: string
	slug: string
	label: string
	people: number
	dateISO?: string
	unitMxn: number
	perBoat: boolean
	grossMxn: number
	discountMxn: number
	discountLabel?: string
	netMxn: number
	/** Renglón de transporte opcional (no lleva descuento de paquete). */
	extra?: boolean
	/** Personas que pagan precio completo (para paquetes). */
	fullPayers?: number
	/** "1 bebé gratis, 1 niño a mitad de precio". */
	kidsNote?: string
}

export interface Quote {
	ok: true
	lines: QuoteLine[]
	totalMxn: number
	discountMxn: number
	depositMxn: number
	remainingMxn: number
	warnings: string[]
	/** Actividades (sin contar transporte). Con 3 o más se puede apartar con anticipo. */
	activityCount: number
	depositAllowed: boolean
}

export type QuoteResult = Quote | { ok: false; error: string }

/** Expediciones que salen de madrugada o lejos de La Paz y ocupan el día. */
const FULL_DAY = new Set(["safari-bahia-magdalena", "tour-ballena-gris", "buceo-cabo-pulmo"])

function todayISO(): string {
	// La Paz (BCS) usa la hora del Pacífico mexicano.
	return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan" }).format(new Date())
}

export function buildQuote(items: QuoteItemInput[], locale: Locale = "es"): QuoteResult {
	if (!items.length) return { ok: false, error: "No hay actividades para cotizar." }
	const options = new Map(catalogOptions(locale).map((o) => [o.id, o]))
	const warnings: string[] = []
	const lines: QuoteLine[] = []

	for (const it of items) {
		const opt = options.get(it.opcion)
		if (!opt) return { ok: false, error: `Opción desconocida: ${it.opcion}` }
		if (typeof opt.amountMxn !== "number" || !isValidPrice(opt.slug, opt.amountMxn))
			return { ok: false, error: `"${opt.activity} · ${opt.name}" no tiene precio fijo (es "a cotizar"): pásalo al equipo con pasar_a_humano.` }
		const people = Math.floor(it.personas)
		if (!Number.isFinite(people) || people < 1) return { ok: false, error: "El número de personas debe ser 1 o más." }
		const max = (opt.perBoat && boatCapacity(opt.slug, opt.amountMxn)) || getSeason(opt.slug).maxPeople
		if (people > max)
			return { ok: false, error: `${opt.activity} admite máximo ${max} personas por reserva; para ${people} el equipo arma la logística (pasar_a_humano).` }
		let dateISO: string | undefined
		if (it.fecha) {
			if (!/^\d{4}-\d{2}-\d{2}$/.test(it.fecha) || Number.isNaN(Date.parse(it.fecha)))
				return { ok: false, error: `Fecha inválida: ${it.fecha} (usa AAAA-MM-DD).` }
			if (it.fecha < todayISO()) return { ok: false, error: `La fecha ${it.fecha} ya pasó.` }
			if (!isDateInSeason(opt.slug, it.fecha))
				return { ok: false, error: `${it.fecha} está fuera de temporada de ${opt.activity} (${seasonLabel(opt.slug, "es")}).` }
			dateISO = it.fecha
		}
		const hours = Number(it.horas ?? 0)
		if (hours && hours !== 6 && !LONG_DAY_EXTRA_MXN[hours])
			return { ok: false, error: `Día largo: solo hay 8 o 10 horas (no ${hours}).` }
		if (LONG_DAY_EXTRA_MXN[hours] && !(opt.perBoat && opt.slug === MULTI_DAY_PRIVATE_SLUG))
			return { ok: false, error: "El día largo (8 o 10 horas) solo existe en el Safari La Ventana privado." }
		const kids = opt.perBoat ? { free: 0, half: 0 } : kidsBreakdown(opt.slug, people, it.edadesNinos)
		const fullPayers = people - kids.free - kids.half
		// Precio por persona según el grupo (p. ej. buceo: más caro con 1 o 2 personas).
		const unit = opt.perBoat ? opt.amountMxn : groupUnitPrice(opt.slug, opt.amountMxn, people)
		const gross = opt.perBoat ? unit : unit * fullPayers + Math.round(unit / 2) * kids.half
		if (!opt.perBoat && KIDS_PRIVATE_ONLY.has(opt.slug) && (it.edadesNinos ?? []).length)
			warnings.push(`${opt.activity}: con niños solo se puede en salida privada, no en compartido.`)
		else if (!opt.perBoat && !KIDS_PRICING.has(opt.slug) && (it.edadesNinos ?? []).some((a) => a < 7))
			warnings.push(`${opt.activity}: no hay tarifa de niños y tiene edad mínima; revisa el catálogo o pásalo al equipo.`)
		lines.push({
			optionId: opt.id,
			slug: opt.slug,
			label: `${opt.activity} · ${opt.name}`,
			people,
			dateISO,
			unitMxn: unit,
			perBoat: opt.perBoat,
			grossMxn: gross,
			discountMxn: 0,
			netMxn: gross,
			fullPayers,
			kidsNote: kids.note,
		})
	}

	// Descuentos de paquete (solo precios por persona). Se reparten por actividad
	// para que cada renglón del link de pago muestre su monto neto.
	const perPerson = lines.filter((l) => !l.perBoat)
	const { applied } = computePackageDiscount(
		// Los descuentos de paquete van solo sobre quienes pagan precio completo.
		perPerson.map((l) => ({ slug: l.slug, unitAmountMxn: l.unitMxn, people: l.fullPayers ?? l.people })),
		locale,
	)
	for (const pkg of applied) {
		const def = PACKAGES.find((p) => p.id === pkg.id)
		if (!def) continue
		for (const slug of def.slugs) {
			const line = perPerson.find((l) => l.slug === slug && l.netMxn > 0)
			if (!line) continue
			const d = pkg.perSlug[slug] ?? 0
			if (d <= 0) continue
			line.discountMxn += d
			line.netMxn -= d
			const tag = `${pkg.name} ${pkg.offLabel}`
			line.discountLabel = line.discountLabel ? `${line.discountLabel} + ${tag}` : tag
		}
	}

	// Varios días de Safari La Ventana privado: 10 % (2–3 días) o 15 % (4 o más) en cada día.
	const privateDays = lines.filter((l) => l.slug === MULTI_DAY_PRIVATE_SLUG && l.perBoat && !l.extra)
	const tier = MULTI_DAY_PRIVATE_TIERS.find((t) => privateDays.length >= t.minDays)
	if (tier) {
		for (const line of privateDays) {
			const d = Math.round(line.grossMxn * tier.pct)
			line.discountMxn += d
			line.netMxn -= d
			const tag = `${privateDays.length} días privados ${Math.round(tier.pct * 100)}%`
			line.discountLabel = line.discountLabel ? `${line.discountLabel} + ${tag}` : tag
		}
	}

	// Día largo (8 o 10 h) en Safari La Ventana privado: renglón aparte, sin descuento.
	for (const it of items) {
		const extraMxn = LONG_DAY_EXTRA_MXN[Number(it.horas ?? 0)]
		if (!extraMxn) continue
		const opt = options.get(it.opcion)
		if (!opt) continue
		const dateISO = it.fecha && /^\d{4}-\d{2}-\d{2}$/.test(it.fecha) ? it.fecha : undefined
		lines.push({
			optionId: `${opt.id}#dia-largo`,
			slug: opt.slug,
			label: `Día largo · ${it.horas} horas en el agua`,
			people: Math.floor(it.personas),
			dateISO,
			unitMxn: extraMxn,
			perBoat: true,
			grossMxn: extraMxn,
			discountMxn: 0,
			netMxn: extraMxn,
			extra: true,
		})
	}

	// Transporte opcional desde La Paz: renglón aparte, sin descuento de paquete.
	for (const it of items) {
		if (!it.transporte) continue
		const opt = options.get(it.opcion)
		if (!opt || !rideAddonAvailable(opt.slug)) continue
		const people = Math.floor(it.personas)
		const cost = rideAddonMxn(opt.slug, people)
		const dateISO = it.fecha && /^\d{4}-\d{2}-\d{2}$/.test(it.fecha) ? it.fecha : undefined
		lines.push({
			optionId: `${opt.id}#transporte`,
			slug: opt.slug,
			label: `Transporte ${rideRoute(opt.slug, "es")}`,
			people,
			dateISO,
			unitMxn: cost,
			perBoat: true,
			grossMxn: cost,
			discountMxn: 0,
			netMxn: cost,
			extra: true,
		})
	}

	const totalMxn = lines.reduce((s, l) => s + l.netMxn, 0)
	const discountMxn = lines.reduce((s, l) => s + l.discountMxn, 0)
	// Anticipo: con 3 o más actividades o con más de 3 personas; si no, se paga completo.
	const activityCount = lines.filter((l) => !l.extra).length
	const maxPeople = Math.max(0, ...lines.filter((l) => !l.extra).map((l) => l.people))
	const depositAllowed = activityCount >= DEPOSIT_MIN_ACTIVITIES || maxPeople >= DEPOSIT_MIN_PEOPLE
	const depositMxn = depositAllowed ? Math.round(totalMxn * DEAL_DEPOSIT_RATE) : totalMxn
	// Logística: actividades de día completo no se combinan con otra el mismo día.
	const byDate = new Map<string, QuoteLine[]>()
	for (const l of lines) if (l.dateISO) byDate.set(l.dateISO, [...(byDate.get(l.dateISO) ?? []), l])
	for (const [date, same] of byDate) {
		const distinct = new Set(same.map((l) => l.slug))
		if (distinct.size < 2) continue
		const full = same.filter((l) => FULL_DAY.has(l.slug))
		warnings.push(
			full.length
				? `${date}: ${full[0].label} ocupa el día completo; mueve la otra actividad a otro día.`
				: `${date}: dos actividades el mismo día; confirma con el equipo que los horarios no se crucen o muévela a otro día.`,
		)
	}
	if (lines.some((l) => !l.dateISO)) warnings.push("Falta la fecha de alguna actividad: pídela antes de generar el link de pago.")
	return { ok: true, lines, totalMxn, discountMxn, depositMxn, remainingMxn: totalMxn - depositMxn, warnings, activityCount, depositAllowed }
}

export function quoteSummary(q: Quote): string {
	const rows = q.lines.map((l) => {
		const qty = l.extra
			? `${l.people} ${l.people === 1 ? "persona" : "personas"}`
			: l.perBoat
				? "embarcación completa"
				: l.kidsNote
					? `${l.people} personas (${l.kidsNote}) · ${mxn(l.unitMxn)} precio completo`
					: `${l.people} × ${mxn(l.unitMxn)}`
		const disc = l.discountMxn ? ` (−${mxn(l.discountMxn)} ${l.discountLabel})` : ""
		return `• ${l.label}${l.dateISO ? ` · ${l.dateISO}` : ""}: ${qty} = ${mxn(l.netMxn)}${disc}`
	})
	return [
		...rows,
		`Total: ${mxn(q.totalMxn)}${q.discountMxn ? ` (ahorro ${mxn(q.discountMxn)})` : ""}`,
		q.depositAllowed
			? `Forma de pago: el total en el link, o apartar con anticipo del ${Math.round(DEAL_DEPOSIT_RATE * 100)}% (${mxn(q.depositMxn)}) y el resto un día antes de la primera actividad (${mxn(q.remainingMxn)}). Ofrece el pago completo; el anticipo solo si el cliente lo pide.`
			: `Forma de pago: el total (${mxn(q.totalMxn)}) en el link. El anticipo del ${Math.round(DEAL_DEPOSIT_RATE * 100)}% solo aplica con ${DEPOSIT_MIN_ACTIVITIES} o más actividades o con más de ${DEPOSIT_MIN_PEOPLE - 1} personas.`,
		...q.warnings.map((w) => `Aviso: ${w}`),
	].join("\n")
}

/**
 * Deal firmado (página /deal) con los montos del catálogo: pago completo, o
 * anticipo del 20 % si son 3 o más actividades o más de 3 personas y el cliente lo pide. Vence
 * en 7 días. Devuelve la ruta completa; el bot la guarda tras un link corto.
 */
export function createDepositDeal(q: Quote, customerName: string, locale: Locale = "es", payFull = true): { path: string; totals: ReturnType<typeof computeDealTotals> } {
	const deposit = q.depositAllowed && !payFull
	const lines: DealLine[] = q.lines.map((l) => ({
		label: [
			l.label,
			l.perBoat && !l.extra ? "embarcación" : `${l.people} ${l.people === 1 ? "persona" : "personas"}${l.kidsNote ? ` (${l.kidsNote})` : ""}`,
			l.dateISO,
			l.discountLabel,
		]
			.filter(Boolean)
			.join(" · "),
		amountMxn: l.netMxn,
	}))
	const dates = q.lines.map((l) => l.dateISO).filter((d): d is string => !!d).sort()
	const photos = [...new Set(q.lines.map((l) => PHOTO_BY_SLUG[l.slug]).filter(Boolean))]
	const includes = [...new Set(q.lines.flatMap((l) => catalogOptions(locale).find((o) => o.id === l.optionId)?.items ?? []))]
	const name = customerName.trim().slice(0, 60)
	const deal: Deal = {
		v: 1,
		title: name ? `Reserva de ${name}` : "Tu reserva Keabelmet",
		subtitle: "Cotización por WhatsApp",
		lines,
		depositRate: deposit ? DEAL_DEPOSIT_RATE : 1,
		startISO: dates[0],
		endISO: dates.length > 1 ? dates[dates.length - 1] : undefined,
		includes: includes.join("\n").slice(0, 1200) || undefined,
		note: `El equipo de Keabelmet confirma contigo punto de encuentro y logística después de tu ${deposit ? "anticipo" : "pago"}.`,
		photos,
		exp: Date.now() + 7 * 24 * 3600 * 1000,
	}
	const token = signDeal(deal)
	const prefix = locale === "es" ? "" : `/${locale}`
	return { path: `${prefix}/deal?d=${token}`, totals: computeDealTotals(deal) }
}
