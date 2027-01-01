/**
 * Equipo que hay que preparar para cada salida cuando vamos nosotros.
 * Listas confirmadas por Mau (1 ene 2027). Para cambiarlas, edita LISTS.
 */
import { WETSUIT_MX, type ParticipantInfo } from "./participants"
import type { InventoryItem } from "./finance-calc"

/**
 * Quién opera la salida:
 * - nosotros: conseguimos todo y uno de nosotros guía y transporta.
 * - contratado: conseguimos todo, pero pagamos guía y transporte.
 * - tercero: los acomodamos con otro operador; todo incluido, pagamos su lugar.
 */
export const MODES = ["nosotros", "contratado", "tercero"] as const
export type Mode = (typeof MODES)[number]

export const GROUPS = ["Para los clientes", "Guía y seguridad", "Comida y playa", "Fotos y video"] as const
type Group = 0 | 1 | 2 | 3

interface GearDef {
	label: string
	group: Group
	/** Una pieza por persona; si no, una por salida. */
	each?: boolean
	/** Pendiente que se hace una sola vez al día, aunque haya varias salidas. */
	once?: boolean
	note?: string
	/** Cómo reconocerlo en la pestaña Inventario. */
	stock?: RegExp
}

export const GEAR = {
	visor: { label: "Visor y snorkel", group: 0, each: true, stock: /visor|mascara/ },
	aletas: { label: "Aletas", group: 0, each: true, stock: /aleta/ },
	neopreno: { label: "Neopreno", group: 0, each: true, stock: /neopreno|wetsuit/ },
	renta: { label: "Checar neoprenos", group: 0, once: true, note: "Rentar las tallas que falten" },
	chaleco: { label: "Chalecos especiales", group: 0, once: true, note: "Falta preguntar" },
	chaleconino: { label: "Chaleco de niño", group: 0, each: true, stock: /chaleco.*(nin|infantil)/ },
	chaleconada: { label: "Chaleco", group: 0, each: true, note: "Para quien no sabe nadar" },
	tanque: { label: "Tanques", group: 0, each: true, stock: /tanque/ },
	bcd: { label: "Chaleco de buceo", group: 0, each: true, stock: /\bbcd\b|chaleco.*buceo/ },
	regulador: { label: "Regulador", group: 0, each: true, stock: /regulador/ },
	plomos: { label: "Plomos", group: 0, each: true },
	guiasnorkel: { label: "Visor y aletas del guía", group: 1 },
	guiabuceo: { label: "Equipo de buceo del guía", group: 1 },
	boya: { label: "Boya", group: 1 },
	hidrofono: { label: "Hidrófono", group: 1 },
	didactico: { label: "Material didáctico", group: 1 },
	botiquin: { label: "Botiquín", group: 1, note: "¿Lo trae la lancha?" },
	oxigeno: { label: "Oxígeno", group: 1 },
	agua: { label: "Hielera y bebidas", group: 2 },
	comida: { label: "Comida", group: 2 },
	snacks: { label: "Snacks", group: 2, note: "Para el camino" },
	fruta: { label: "Fruta", group: 2, note: "Comprar en La Paz" },
	barritas: { label: "Barritas", group: 2, note: "Comprar en La Paz" },
	sombrilla: { label: "Sombrilla", group: 2 },
	mesa: { label: "Mesa", group: 2 },
	toallas: { label: "Toallas", group: 2, each: true },
	gopro: { label: "GoPro", group: 3, note: "Cargada" },
	camara: { label: "Cámara", group: 3, note: "Cargada" },
	dron: { label: "Dron", group: 3, note: "Cargado" },
} satisfies Record<string, GearDef>
export type GearKey = keyof typeof GEAR
const defOf = (key: string): GearDef | undefined => (GEAR as Record<string, GearDef>)[key]
export const groupOf = (key: string): string => GROUPS[defOf(key)?.group ?? 1]

const PHOTO: GearKey[] = ["gopro", "camara", "dron"]
const TEACH: GearKey[] = ["hidrofono", "didactico", "botiquin"]
const GUIDE: GearKey[] = ["guiasnorkel", "boya", ...TEACH]
const SUIT: GearKey[] = ["neopreno", "renta"]
const DIVE: GearKey[] = ["visor", "aletas", ...SUIT, "tanque", "bcd", "regulador", "plomos", "guiabuceo", "boya", ...TEACH, "oxigeno", "agua"]
const LISTS: Record<string, GearKey[]> = {
	"safari-la-ventana": ["visor", "aletas", ...SUIT, ...GUIDE, "agua", "comida", "sombrilla", "mesa", "toallas", ...PHOTO],
	// Burritos, agua y bebidas los dan allá.
	"safari-bahia-magdalena": ["visor", "aletas", ...SUIT, ...GUIDE, "fruta", "barritas", ...PHOTO],
	"tiburon-ballena": ["visor", "aletas", ...SUIT, ...GUIDE, "agua", ...PHOTO],
	"tour-espiritu-santo": ["visor", "aletas", ...GUIDE, "agua", "comida", ...PHOTO],
	// La ballena gris se ve desde la lancha y la comida es en Puerto Chale.
	"tour-ballena-gris": [...TEACH, "agua", "snacks", ...PHOTO],
	"buceo-la-paz": [...DIVE, "comida", ...PHOTO],
	"buceo-cabo-pulmo": [...DIVE, "comida", ...PHOTO],
	"scuba-discovery": [...DIVE, ...PHOTO],
	"certificacion-open-water": DIVE,
}
const OTHER: GearKey[] = [...TEACH, "agua", ...PHOTO]
/** Tanques por persona (dos inmersiones); en lo demás, uno por inmersión. */
const TANKS: Record<string, number> = { "buceo-la-paz": 2, "buceo-cabo-pulmo": 2 }

/**
 * En los safaris hay que saber si van niños o alguien que no nada, para llevar
 * (o pedirle al proveedor) su chaleco. En los demás tours la lancha siempre trae.
 */
const ASK_VESTS = ["safari-la-ventana", "safari-bahia-magdalena"]
export const asksVests = (activity: string) => ASK_VESTS.includes(activity)

export interface Vests {
	kids: number
	noSwim: number
}

/** Lo que se contestó; nunca menos niños de los que el cliente puso en su formulario. */
export function vestsOf(c: GearCheck, info: ParticipantInfo | null): Vests {
	const kids = (info?.participants ?? []).filter((p) => (p.age !== null ? p.age <= 12 : p.wetsuit === "nino")).length
	return { kids: Math.max(c.vests?.kids ?? 0, kids), noSwim: c.vests?.noSwim ?? 0 }
}

export interface GearExtra {
	id: string
	label: string
}
export interface GearCheck {
	mode: Mode | ""
	/** Cuántas piezas ya están listas, o "na" si no hace falta. */
	gear: Record<string, number | "na">
	extras: GearExtra[]
	/** null = todavía no se pregunta. */
	vests: Vests | null
}
export interface GearItem {
	key: string
	label: string
	qty: number
	/** Tallas u otra nota. */
	detail: string
	state: "ok" | "todo" | "na"
	extra: boolean
	/** Es una pregunta sin contestar: no se puede palomear. */
	ask?: boolean
}

const count = (list: string[]) => {
	const m = new Map<string, number>()
	for (const x of list) m.set(x, (m.get(x) ?? 0) + 1)
	return [...m].map(([k, n]) => `${n} ${k}`)
}

function sizesText(key: string, people: number, info: ParticipantInfo | null): string {
	if (key !== "neopreno" && key !== "aletas") return ""
	const ps = info?.participants ?? []
	const known = ps
		.map((p) => (key === "aletas" ? (p.finMx ? `del ${p.finMx}` : p.fin ? `del ${p.fin} ${p.finSystem.toUpperCase()}` : "") : p.wetsuit ? WETSUIT_MX[p.wetsuit] ?? p.wetsuit : p.heightCm ? `de ${p.heightCm} cm` : ""))
		.filter(Boolean)
	const lack = Math.max(people, ps.length) - known.length
	return [...count(known), lack > 0 ? `${lack} sin talla` : ""].filter(Boolean).join(", ")
}

/** Lo que hay que llevar. Si van con otro operador, solo lo que se agregó a mano. */
export function gearItems(b: { activity: string; people: number }, c: GearCheck, info: ParticipantInfo | null): GearItem[] {
	const state = (key: string, qty: number): GearItem["state"] => {
		const v = c.gear[key]
		// Si después se suma gente, lo que ya estaba listo vuelve a faltar.
		return v === "na" ? "na" : typeof v === "number" && v >= qty ? "ok" : "todo"
	}
	const people = Math.max(1, b.people)
	const make = (key: GearKey, qty: number): GearItem => {
		const def = defOf(key)!
		const detail = key === "tanque" && !TANKS[b.activity] ? "por inmersión" : sizesText(key, people, info) || def.note || ""
		return { key, label: def.label, qty, detail, state: state(key, qty), extra: false }
	}
	const base = !c.mode || c.mode === "tercero" ? [] : (LISTS[b.activity] ?? OTHER).map((key) => make(key, defOf(key)!.each ? people * (key === "tanque" ? TANKS[b.activity] ?? 1 : 1) : 1))
	if (c.mode && asksVests(b.activity)) {
		const v = vestsOf(c, info)
		const vests: GearItem[] = []
		if (!c.vests) vests.push({ ...make("chaleco", 1), state: "todo", ask: true })
		if (v.kids) vests.push(make("chaleconino", v.kids))
		if (v.noSwim) vests.push(make("chaleconada", v.noSwim))
		// Si van con otro operador, se le piden a él.
		base.unshift(...vests.map((i) => (c.mode === "tercero" && !i.ask ? { ...i, detail: [i.detail, "Pedir al operador"].filter(Boolean).join(". ") } : i)))
	}
	return [...base, ...c.extras.map((x) => ({ key: x.id, label: x.label, qty: 1, detail: "", state: state(x.id, 1), extra: true }))]
}

export interface DayGear extends GearItem {
	/** Piezas que aporta cada reserva, para marcarlas todas juntas. */
	parts: { id: string; key: string; qty: number }[]
}

/** Suma el equipo de todas las salidas de un día. Lo que va uno por salida no se repite en la misma actividad. */
export function dayGear(rows: { id: string; activity: string; items: GearItem[] }[]): DayGear[] {
	const out = new Map<string, DayGear & { acts: Set<string>; details: string[] }>()
	for (const r of rows)
		for (const i of r.items) {
			if (i.state === "na") continue
			const k = i.extra ? `x:${i.label.trim().toLowerCase()}` : i.key
			const d = out.get(k) ?? { ...i, key: k, qty: 0, state: "ok" as const, parts: [], acts: new Set<string>(), details: [] }
			const def = i.extra ? undefined : defOf(i.key)
			if (def?.once) d.qty = 1
			else if (!def || def.each || !d.acts.has(r.activity)) d.qty += i.qty
			d.acts.add(r.activity)
			if (i.detail && !d.details.includes(i.detail)) d.details.push(i.detail)
			if (i.state === "todo") d.state = "todo"
			d.parts.push({ id: r.id, key: i.key, qty: i.qty })
			out.set(k, d)
		}
	return [...out.values()].sort((a, b) => GROUPS.indexOf(groupOf(a.key) as (typeof GROUPS)[number]) - GROUPS.indexOf(groupOf(b.key) as (typeof GROUPS)[number])).map(({ acts: _a, details, ...d }) => ({ ...d, detail: details.join(" + ") }))
}

const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")

/** Cuántas piezas en buen estado hay en Inventario; null si no está anotado. */
export function stockOf(key: string, inventory: InventoryItem[]): number | null {
	const def = defOf(key)
	if (!def?.stock) return null
	const hits = inventory.filter((i) => i.qty !== null && def.stock!.test(norm(i.item)))
	if (!hits.length) return null
	return hits.reduce((a, i) => a + (/^(cr|mant)/i.test(i.condition.trim()) ? 0 : i.qty ?? 0), 0)
}

// ── Limpieza de lo que manda el panel ──────────────────────────────────────

const ID = /^[a-z0-9-]{1,40}$/

export function mergeGear(base: GearCheck, p: Record<string, unknown>): GearCheck {
	const out: GearCheck = { mode: base.mode, gear: { ...base.gear }, extras: base.extras, vests: base.vests }
	if ("vests" in p) {
		const v = p.vests as Partial<Vests> | null
		const n = (x: unknown) => Math.min(50, Math.max(0, Math.round(Number(x)) || 0))
		out.vests = v && typeof v === "object" ? { kids: n(v.kids), noSwim: n(v.noSwim) } : null
	}
	if ("mode" in p) out.mode = (MODES as readonly unknown[]).includes(p.mode) ? (p.mode as Mode) : ""
	// Llevar el chaleco y pedírselo al operador son cosas distintas: al cambiar quién va, se vuelve a revisar.
	if ((out.mode === "tercero") !== (base.mode === "tercero")) for (const k of ["chaleconino", "chaleconada"]) delete out.gear[k]
	if (Array.isArray(p.extras))
		out.extras = p.extras
			.slice(0, 20)
			.map((x) => ({ id: String(x?.id ?? ""), label: typeof x?.label === "string" ? x.label.trim().slice(0, 60) : "" }))
			.filter((x) => x.label && ID.test(x.id) && !(x.id in GEAR))
	if (p.gear && typeof p.gear === "object")
		for (const [k, v] of Object.entries(p.gear as Record<string, unknown>)) {
			if (!ID.test(k)) continue
			if (v === "na") out.gear[k] = "na"
			else if (typeof v === "number" && v > 0 && v < 1000) out.gear[k] = Math.round(v)
			else delete out.gear[k]
		}
	out.gear = Object.fromEntries(Object.entries(out.gear).filter(([k]) => k in GEAR || out.extras.some((x) => x.id === k)))
	return out
}
