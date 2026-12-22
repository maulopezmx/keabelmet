/**
 * Análisis del panel (sin dependencias de servidor: lo usa la interfaz).
 *
 * - Márgenes reales por semana, mes, trimestre y año, y por actividad y salida, con las
 *   mismas reglas que Finanzas y Ganancias: venta repartida en paquetes, costo capturado,
 *   comisión de Stripe repartida entre las reservas del pago y gastos de operación por fecha.
 * - Mercados: país de cada cliente según la lada de su teléfono (o el dominio del correo),
 *   qué actividades reservan y con cuánta anticipación (solo reservas pagadas en la web,
 *   que son las que guardan la fecha real del pago).
 */

import { kindOf, opexSlices, packageSales, saleOf, type Expense, type FinBooking, type StripeFee } from "@/lib/finance-calc"

export type AnBooking = FinBooking & {
	name?: string
	activityLabel?: string
	phone?: string
	email?: string
	source?: string
	createdAt?: number
}

export const GOAL = 0.3

export const ACTIVITY_NAMES: Record<string, string> = {
	"safari-la-ventana": "Safari La Ventana",
	"safari-bahia-magdalena": "Sardine Run",
	"tiburon-ballena": "Tiburón ballena",
	"tour-espiritu-santo": "Espíritu Santo",
	"tour-ballena-gris": "Ballena gris",
	"buceo-la-paz": "Buceo La Paz",
	"buceo-cabo-pulmo": "Buceo Cabo Pulmo",
	"scuba-discovery": "Scuba Discovery",
	"certificacion-open-water": "Open Water",
}

/** Tours donde la lancha cuesta lo mismo vayan 2 o 8: ahí el margen depende de cuántos van en cada salida. */
export const FIXED_COST = new Set(["safari-la-ventana", "safari-bahia-magdalena", "tour-ballena-gris"])

export const isPrivate = (b: { activityLabel?: string }) => /\b(privad[oa]s?|private)\b/i.test(b.activityLabel ?? "")

/** Hoy en Baja California Sur (UTC−7). */
export const todayBcs = () => new Date(Date.now() - 7 * 3600 * 1000).toISOString().slice(0, 10)

const DAY = 86400000
const toDay = (iso: string) => Date.parse(`${iso}T00:00:00Z`)
const fromDay = (t: number) => new Date(t).toISOString().slice(0, 10)

// ---------------------------------------------------------------------------
// Reservas con su venta, costo y comisión
// ---------------------------------------------------------------------------

export interface Row {
	b: AnBooking
	sale: number
	cost: number | null
	fee: number
	priv: boolean
	/** Actividad + privado/compartido (para agrupar). */
	key: string
	label: string
}

export function activityKey(b: AnBooking) {
	const priv = isPrivate(b)
	const act = b.activity ?? ""
	const known = !!ACTIVITY_NAMES[act]
	// Las actividades fuera del catálogo ("otro") se separan por su nombre (Shark Safari Cabo, Buceo La Ventana…).
	const own = (b.activityLabel ?? "").replace(/\b(privad[oa]s?|private)\b/gi, "").replace(/\s+/g, " ").trim() || "Otro"
	const slug = known ? act : `otro:${own.toLowerCase()}`
	const base = known ? ACTIVITY_NAMES[act] : own
	return { priv, key: `${slug}${priv ? ":p" : ""}`, label: `${base}${priv ? " · privado" : ""}` }
}

/** Reservas activas con venta o costo, más las comisiones de pagos que ya no tienen reserva. */
export function buildRows(bookings: AnBooking[], stripeFees: Record<string, StripeFee>) {
	const saleMap = packageSales(bookings)
	const rows: Row[] = []
	const byPi = new Map<string, Row[]>()
	for (const b of bookings) {
		if (b.status !== "active") continue
		const sale = saleMap.get(b) ?? saleOf(b)
		if (!sale && !b.cost) continue
		const r: Row = { b, sale, cost: typeof b.cost === "number" ? b.cost : null, fee: 0, ...activityKey(b) }
		rows.push(r)
		const pi = b.piId || (b.id?.startsWith("pi_") ? b.id.split("#")[0] : "")
		if (pi) byPi.set(pi, [...(byPi.get(pi) ?? []), r])
	}
	const orphanFees: { dateISO: string; fee: number }[] = []
	for (const [pi, f] of Object.entries(stripeFees)) {
		const list = byPi.get(pi)
		if (list?.length) {
			const w = list.map((r) => r.sale || 1)
			const tw = w.reduce((a, x) => a + x, 0)
			list.forEach((r, i) => (r.fee += (f.fee * w[i]) / tw))
		} else {
			orphanFees.push({ dateISO: fromDay(f.created * 1000 - 7 * 3600 * 1000), fee: f.fee })
		}
	}
	return { rows, orphanFees }
}

// ---------------------------------------------------------------------------
// Periodos
// ---------------------------------------------------------------------------

export type Gran = "semana" | "mes" | "trimestre" | "año"
const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"]

/** Lunes de la semana de una fecha. */
const mondayOf = (iso: string) => {
	const t = toDay(iso)
	const wd = (new Date(t).getUTCDay() + 6) % 7
	return fromDay(t - wd * DAY)
}

export function periodKey(iso: string, g: Gran) {
	if (g === "semana") return mondayOf(iso)
	if (g === "mes") return iso.slice(0, 7)
	if (g === "trimestre") return `${iso.slice(0, 4)}-T${Math.floor((Number(iso.slice(5, 7)) - 1) / 3) + 1}`
	return iso.slice(0, 4)
}

export function periodLabel(key: string, g: Gran) {
	if (g === "semana") return `${Number(key.slice(8))} ${MONTHS[Number(key.slice(5, 7)) - 1].toLowerCase()}`
	if (g === "mes") return MONTHS[Number(key.slice(5, 7)) - 1]
	if (g === "trimestre") return key.slice(5)
	return key
}

/** Periodos que se muestran: 12 semanas hasta hoy, los meses o trimestres del año elegido, o todos los años. */
export function periodKeys(g: Gran, year: number, years: number[], today: string) {
	if (g === "semana") {
		const last = toDay(mondayOf(today))
		return Array.from({ length: 12 }, (_, i) => fromDay(last - (11 - i) * 7 * DAY))
	}
	if (g === "mes") return Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, "0")}`)
	if (g === "trimestre") return [1, 2, 3, 4].map((q) => `${year}-T${q}`)
	return years.map(String)
}

export interface Totals {
	/** Ventas de tours que ya pasaron y tienen costo (base de los porcentajes). */
	base: number
	costs: number
	fees: number
	opex: number
	profit: number
	/** Utilidad de los tours antes de gastos de operación. */
	tourProfit: number
	margin: number | null
	tourMargin: number | null
	bookings: number
	people: number
	/** Ventas que ya pasaron pero no tienen costo (no cuentan en los porcentajes). */
	noCost: number
	noCostCount: number
}

const emptyTotals = (): Totals => ({ base: 0, costs: 0, fees: 0, opex: 0, profit: 0, tourProfit: 0, margin: null, tourMargin: null, bookings: 0, people: 0, noCost: 0, noCostCount: 0 })

function finish(t: Totals) {
	t.tourProfit = t.base - t.costs - t.fees
	t.profit = t.tourProfit - t.opex
	t.margin = t.base > 0 ? t.profit / t.base : null
	t.tourMargin = t.base > 0 ? t.tourProfit / t.base : null
	return t
}

/**
 * Totales por periodo. Solo cuenta tours que ya pasaron (la utilidad real se conoce cuando
 * se hace la salida). Con filtro de actividad, los gastos de operación y las comisiones sin
 * reserva no se cargan (no son de una actividad).
 */
export function periodTotals(
	rows: Row[],
	orphanFees: { dateISO: string; fee: number }[],
	expenses: Expense[],
	keys: string[],
	g: Gran,
	today: string,
	filter: string,
) {
	const map = new Map(keys.map((k) => [k, emptyTotals()]))
	for (const r of rows) {
		if (r.b.dateISO > today || (filter && r.key !== filter)) continue
		const t = map.get(periodKey(r.b.dateISO, g))
		if (!t) continue
		if (r.cost === null) {
			if (r.sale) {
				t.noCost += r.sale
				t.noCostCount++
			}
			continue
		}
		t.base += r.sale
		t.costs += r.cost
		t.fees += r.fee
		t.bookings++
		t.people += r.b.people || 0
	}
	if (!filter) {
		for (const f of orphanFees) {
			if (f.dateISO > today) continue
			const t = map.get(periodKey(f.dateISO, g))
			if (t) t.fees += f.fee
		}
		for (const e of expenses) {
			if (kindOf(e) !== "operacion") continue
			for (const sl of opexSlices(e)) {
				if (sl.dateISO > today) continue
				const t = map.get(periodKey(sl.dateISO, g))
				if (t) t.opex += sl.amount
			}
		}
	}
	for (const t of map.values()) finish(t)
	const sum = emptyTotals()
	for (const t of map.values()) {
		sum.base += t.base
		sum.costs += t.costs
		sum.fees += t.fees
		sum.opex += t.opex
		sum.bookings += t.bookings
		sum.people += t.people
		sum.noCost += t.noCost
		sum.noCostCount += t.noCostCount
	}
	return { periods: keys.map((k) => ({ key: k, ...(map.get(k) as Totals) })), total: finish(sum) }
}

// ---------------------------------------------------------------------------
// Actividades y salidas
// ---------------------------------------------------------------------------

export interface Departure {
	key: string
	dateISO: string
	actKey: string
	label: string
	priv: boolean
	people: number
	sale: number
	cost: number
	profit: number
	margin: number | null
	names: string[]
}

export interface ActivityStat {
	key: string
	label: string
	priv: boolean
	bookings: number
	people: number
	sale: number
	cost: number
	fees: number
	profit: number
	margin: number | null
	pricePP: number
	costPP: number
	departures: number
	peoplePerDep: number
	costPerDep: number
	/** Precio por persona para llegar a la meta de los tours. */
	targetPP: number
	/** Personas por salida para llegar a la meta (compartidos). */
	targetPeople: number | null
	worst: Departure | null
}

/** Salidas (día + actividad; cada privado es su propia salida) de tours que ya pasaron y tienen costo. */
export function departures(rows: Row[], from: string, to: string): Departure[] {
	const map = new Map<string, Departure>()
	for (const r of rows) {
		const d = r.b.dateISO
		if (d < from || d > to || r.cost === null) continue
		const key = `${d}|${r.key}${r.priv ? `|${r.b.id ?? r.b.name}` : ""}`
		const dep = map.get(key) ?? { key, dateISO: d, actKey: r.key, label: r.label, priv: r.priv, people: 0, sale: 0, cost: 0, profit: 0, margin: null, names: [] }
		dep.people += r.b.people || 0
		dep.sale += r.sale
		dep.cost += r.cost + r.fee
		if (r.b.name) dep.names.push(r.b.name)
		map.set(key, dep)
	}
	const list = [...map.values()]
	for (const d of list) {
		d.profit = d.sale - d.cost
		d.margin = d.sale > 0 ? d.profit / d.sale : null
	}
	return list.sort((a, b) => b.dateISO.localeCompare(a.dateISO))
}

export function activityStats(rows: Row[], deps: Departure[], from: string, to: string, tourGoal: number): ActivityStat[] {
	const map = new Map<string, ActivityStat>()
	for (const r of rows) {
		const d = r.b.dateISO
		if (d < from || d > to || r.cost === null) continue
		const a = map.get(r.key) ?? ({ key: r.key, label: r.label, priv: r.priv, bookings: 0, people: 0, sale: 0, cost: 0, fees: 0 } as ActivityStat)
		a.bookings++
		a.people += r.b.people || 0
		a.sale += r.sale
		a.cost += r.cost
		a.fees += r.fee
		map.set(r.key, a)
	}
	const keep = Math.max(0.05, 1 - tourGoal)
	return [...map.values()]
		.map((a) => {
			const ds = deps.filter((d) => d.actKey === a.key)
			const profit = a.sale - a.cost - a.fees
			const ppl = Math.max(1, a.people)
			const pricePP = a.sale / ppl
			const costPP = (a.cost + a.fees) / ppl
			const costPerDep = ds.length ? ds.reduce((s, d) => s + d.cost, 0) / ds.length : 0
			return {
				...a,
				profit,
				margin: a.sale > 0 ? profit / a.sale : null,
				pricePP,
				costPP,
				departures: ds.length,
				peoplePerDep: ds.length ? a.people / ds.length : 0,
				costPerDep,
				targetPP: costPP / keep,
				targetPeople: !a.priv && FIXED_COST.has(a.key) && pricePP > 0 && ds.length ? Math.ceil(costPerDep / (pricePP * keep)) : null,
				worst: ds.reduce<Departure | null>((w, d) => (d.margin !== null && (!w || (w.margin ?? 1) > d.margin) ? d : w), null),
			}
		})
		.sort((x, y) => (x.margin ?? 1) - (y.margin ?? 1))
}

// ---------------------------------------------------------------------------
// Países
// ---------------------------------------------------------------------------

/** Ladas internacionales → código ISO del país. */
const CODES: Record<string, string> = {
	"1": "US", "7": "RU", "20": "EG", "27": "ZA", "30": "GR", "31": "NL", "32": "BE", "33": "FR", "34": "ES", "36": "HU",
	"39": "IT", "40": "RO", "41": "CH", "43": "AT", "44": "GB", "45": "DK", "46": "SE", "47": "NO", "48": "PL", "49": "DE",
	"51": "PE", "52": "MX", "53": "CU", "54": "AR", "55": "BR", "56": "CL", "57": "CO", "58": "VE", "60": "MY", "61": "AU",
	"62": "ID", "63": "PH", "64": "NZ", "65": "SG", "66": "TH", "81": "JP", "82": "KR", "84": "VN", "86": "CN", "90": "TR",
	"91": "IN", "92": "PK", "98": "IR", "212": "MA", "216": "TN", "234": "NG", "254": "KE", "350": "GI", "351": "PT",
	"352": "LU", "353": "IE", "354": "IS", "356": "MT", "357": "CY", "358": "FI", "359": "BG", "370": "LT", "371": "LV",
	"372": "EE", "373": "MD", "375": "BY", "376": "AD", "377": "MC", "380": "UA", "381": "RS", "382": "ME", "385": "HR",
	"386": "SI", "387": "BA", "389": "MK", "420": "CZ", "421": "SK", "423": "LI", "501": "BZ", "502": "GT", "503": "SV",
	"504": "HN", "505": "NI", "506": "CR", "507": "PA", "509": "HT", "591": "BO", "593": "EC", "595": "PY", "598": "UY",
	"852": "HK", "853": "MO", "855": "KH", "880": "BD", "886": "TW", "960": "MV", "961": "LB", "962": "JO", "965": "KW",
	"966": "SA", "968": "OM", "971": "AE", "972": "IL", "973": "BH", "974": "QA", "977": "NP", "994": "AZ", "995": "GE",
}

/** Ladas de Canadá y del Caribe dentro del +1. */
const NANP: Record<string, string> = {}
for (const a of "204 226 236 249 250 257 263 289 306 343 354 365 367 368 382 387 403 416 418 428 431 437 438 450 460 468 474 506 514 519 548 579 581 584 587 604 613 639 647 672 683 709 742 753 778 780 782 807 819 825 867 873 879 902 905 942".split(" ")) NANP[a] = "CA"
for (const a of ["787", "939"]) NANP[a] = "PR"
for (const a of ["809", "829", "849"]) NANP[a] = "DO"

const TLD: Record<string, string> = {
	mx: "MX", es: "ES", fr: "FR", de: "DE", it: "IT", uk: "GB", ch: "CH", at: "AT", nl: "NL", be: "BE", pt: "PT", ca: "CA",
	ar: "AR", cl: "CL", co: "CO", pe: "PE", br: "BR", au: "AU", nz: "NZ", jp: "JP", cn: "CN", kr: "KR", ru: "RU", ua: "UA",
	pl: "PL", se: "SE", no: "NO", dk: "DK", fi: "FI", ie: "IE", cz: "CZ", hu: "HU", gr: "GR", il: "IL", tw: "TW", sg: "SG",
}

export const COUNTRY_NAMES: Record<string, string> = {
	US: "Estados Unidos", CA: "Canadá", MX: "México", ES: "España", FR: "Francia", DE: "Alemania", IT: "Italia", GB: "Reino Unido",
	CH: "Suiza", AT: "Austria", NL: "Países Bajos", BE: "Bélgica", PT: "Portugal", IE: "Irlanda", DK: "Dinamarca", SE: "Suecia",
	NO: "Noruega", FI: "Finlandia", PL: "Polonia", CZ: "Chequia", HU: "Hungría", GR: "Grecia", RO: "Rumania", UA: "Ucrania",
	RU: "Rusia", KZ: "Kazajistán", AR: "Argentina", CL: "Chile", CO: "Colombia", PE: "Perú", BR: "Brasil", VE: "Venezuela",
	UY: "Uruguay", EC: "Ecuador", CR: "Costa Rica", GT: "Guatemala", PA: "Panamá", PR: "Puerto Rico", DO: "Rep. Dominicana",
	CU: "Cuba", AU: "Australia", NZ: "Nueva Zelanda", JP: "Japón", KR: "Corea del Sur", CN: "China", TW: "Taiwán", HK: "Hong Kong",
	SG: "Singapur", PH: "Filipinas", TH: "Tailandia", IN: "India", IL: "Israel", AE: "Emiratos Árabes", TR: "Turquía", ZA: "Sudáfrica",
	LU: "Luxemburgo", IS: "Islandia", HR: "Croacia", SI: "Eslovenia", SK: "Eslovaquia", BG: "Bulgaria", RS: "Serbia", EE: "Estonia",
	LT: "Lituania", LV: "Letonia", MA: "Marruecos", EG: "Egipto", MY: "Malasia", ID: "Indonesia", VN: "Vietnam",
	PK: "Pakistán", IR: "Irán", TN: "Túnez", NG: "Nigeria", KE: "Kenia", GI: "Gibraltar", MT: "Malta", CY: "Chipre", MD: "Moldavia",
	BY: "Bielorrusia", AD: "Andorra", MC: "Mónaco", ME: "Montenegro", BA: "Bosnia", MK: "Macedonia del Norte", LI: "Liechtenstein",
	BZ: "Belice", SV: "El Salvador", HN: "Honduras", NI: "Nicaragua", HT: "Haití", BO: "Bolivia", PY: "Paraguay", MO: "Macao",
	KH: "Camboya", BD: "Bangladés", MV: "Maldivas", LB: "Líbano", JO: "Jordania", KW: "Kuwait", SA: "Arabia Saudita", OM: "Omán",
	BH: "Baréin", QA: "Catar", NP: "Nepal", AZ: "Azerbaiyán", GE: "Georgia",
}

export const flag = (iso: string) =>
	/^[A-Z]{2}$/.test(iso) ? String.fromCodePoint(...[...iso].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : "🏳️"

/** País de un cliente por la lada del teléfono; si no hay teléfono, por el dominio del correo. "" si no se sabe. */
export function countryOf(phone?: string, email?: string): string {
	let d = (phone ?? "").replace(/\D/g, "")
	if ((phone ?? "").trim().startsWith("00")) d = d.slice(2)
	if (d.length >= 7 && !d.startsWith("0")) {
		if (d.length === 10 && !(phone ?? "").includes("+")) return "MX"
		if (d.startsWith("1") && d.length === 11) return NANP[d.slice(1, 4)] ?? "US"
		if (d.startsWith("7")) return /^7[67]/.test(d) ? "KZ" : "RU"
		for (const n of [3, 2, 1]) {
			const c = CODES[d.slice(0, n)]
			if (c) return c
		}
	}
	const tld = (email ?? "").toLowerCase().match(/\.([a-z]{2})$/)?.[1]
	return (tld && TLD[tld]) || ""
}

export interface CountryStat {
	iso: string
	name: string
	customers: number
	travelers: number
	bookings: number
	sale: number
	/** Personas por actividad (slug base). */
	acts: Record<string, number>
	topAct: string
	/** Mediana de días entre el pago y el tour (reservas web). */
	leadMedian: number | null
	leadN: number
	privShare: number
}

const median = (xs: number[]) => {
	if (!xs.length) return null
	const s = [...xs].sort((a, b) => a - b)
	const m = Math.floor(s.length / 2)
	return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

/** Días entre el pago en la web y el día del tour. */
export function leadDays(b: AnBooking): number | null {
	if (b.source !== "web" || !b.createdAt) return null
	const paid = fromDay(b.createdAt - 7 * 3600 * 1000)
	const d = Math.round((toDay(b.dateISO) - toDay(paid)) / DAY)
	return d >= 0 && d < 730 ? d : null
}

export const LEAD_BUCKETS = [
	{ label: "Mismo día o 1 día", max: 1 },
	{ label: "2 a 7 días", max: 7 },
	{ label: "8 a 30 días", max: 30 },
	{ label: "1 a 3 meses", max: 90 },
	{ label: "Más de 3 meses", max: Infinity },
]

/**
 * Clientes por país. Un cliente es un teléfono (o un nombre si no tiene teléfono); sus viajeros
 * son las personas de su reserva más grande, para no contar dos veces a quien reservó varias actividades.
 */
export function countryStats(bookings: AnBooking[]) {
	const customers = new Map<string, { iso: string; people: number; bookings: AnBooking[] }>()
	for (const b of bookings) {
		if (b.status !== "active" || !(b.people > 0)) continue
		const ph = (b.phone ?? "").replace(/\D/g, "")
		const id = ph.length >= 7 ? `t${ph.slice(-9)}` : `n${(b.name ?? "").trim().toLowerCase()}`
		if (id === "n") continue
		const c = customers.get(id) ?? { iso: countryOf(b.phone, b.email), people: 0, bookings: [] }
		if (!c.iso) c.iso = countryOf(b.phone, b.email)
		c.people = Math.max(c.people, b.people || 0)
		c.bookings.push(b)
		customers.set(id, c)
	}
	const saleMap = packageSales(bookings)
	const map = new Map<string, CountryStat & { leads: number[]; priv: number }>()
	const allLeads: number[] = []
	for (const c of customers.values()) {
		const iso = c.iso || "??"
		const s = map.get(iso) ?? { iso, name: COUNTRY_NAMES[iso] ?? (iso === "??" ? "Sin dato" : iso), customers: 0, travelers: 0, bookings: 0, sale: 0, acts: {}, topAct: "", leadMedian: null, leadN: 0, privShare: 0, leads: [], priv: 0 }
		s.customers++
		s.travelers += c.people
		for (const b of c.bookings) {
			s.bookings++
			s.sale += saleMap.get(b) ?? saleOf(b)
			const slug = b.activity && ACTIVITY_NAMES[b.activity] ? b.activity : "otro"
			s.acts[slug] = (s.acts[slug] ?? 0) + (b.people || 0)
			if (isPrivate(b)) s.priv++
			const l = leadDays(b)
			if (l !== null) {
				s.leads.push(l)
				allLeads.push(l)
			}
		}
		map.set(iso, s)
	}
	const list = [...map.values()].map(({ leads, priv, ...s }) => ({
		...s,
		topAct: Object.entries(s.acts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "",
		leadMedian: median(leads),
		leadN: leads.length,
		privShare: s.bookings ? priv / s.bookings : 0,
	}))
	list.sort((a, b) => (a.iso === "??" ? 1 : b.iso === "??" ? -1 : b.travelers - a.travelers))
	const buckets = LEAD_BUCKETS.map((bk, i) => ({
		label: bk.label,
		n: allLeads.filter((l) => l <= bk.max && (i === 0 || l > LEAD_BUCKETS[i - 1].max)).length,
	}))
	// Anticipación por actividad (web)
	const byAct = new Map<string, number[]>()
	for (const b of bookings) {
		if (b.status !== "active") continue
		const l = leadDays(b)
		if (l === null) continue
		const slug = b.activity && ACTIVITY_NAMES[b.activity] ? b.activity : "otro"
		byAct.set(slug, [...(byAct.get(slug) ?? []), l])
	}
	const leadByAct = [...byAct.entries()].map(([slug, ls]) => ({ slug, median: median(ls) ?? 0, n: ls.length })).sort((a, b) => b.n - a.n)
	return { countries: list, leadMedian: median(allLeads), leadN: allLeads.length, buckets, leadByAct, customers: customers.size }
}
