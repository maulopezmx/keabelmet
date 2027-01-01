/**
 * Equipo que hay que preparar para cada salida cuando vamos nosotros.
 * La lista base sale de lo que la web dice que incluye cada tour, más lo básico
 * de seguridad. Para cambiarla, edita LISTS.
 */
import { WETSUIT_MX, type ParticipantInfo } from "./participants"
import type { InventoryItem } from "./finance-calc"

/** Quién opera la salida. */
export const MODES = ["nosotros", "tercero"] as const
export type Mode = (typeof MODES)[number]

interface GearDef {
	label: string
	/** Una pieza por persona; si no, una por salida. */
	each: boolean
	/** Cómo reconocerlo en la pestaña Inventario. */
	stock?: RegExp
}

export const GEAR = {
	visor: { label: "Visor y snorkel", each: true, stock: /visor|mascara/ },
	aletas: { label: "Aletas", each: true, stock: /aleta/ },
	neopreno: { label: "Neopreno", each: true, stock: /neopreno|wetsuit/ },
	chaleco: { label: "Chaleco salvavidas", each: true, stock: /salvavidas/ },
	tanque: { label: "Tanques", each: true, stock: /tanque/ },
	bcd: { label: "Chaleco de buceo", each: true, stock: /\bbcd\b|chaleco.*buceo/ },
	regulador: { label: "Regulador", each: true, stock: /regulador/ },
	plomos: { label: "Plomos", each: true },
	guia: { label: "Equipo del guía", each: false },
	boya: { label: "Boya", each: false },
	oxigeno: { label: "Oxígeno", each: false },
	botiquin: { label: "Botiquín", each: false },
	agua: { label: "Hielera y bebidas", each: false },
	comida: { label: "Comida", each: false },
	playa: { label: "Equipo de playa", each: false },
	camara: { label: "Cámara", each: false },
} satisfies Record<string, GearDef>
export type GearKey = keyof typeof GEAR

const SNORKEL: GearKey[] = ["visor", "aletas", "neopreno", "chaleco", "guia", "botiquin", "agua"]
const DIVE: GearKey[] = ["visor", "aletas", "neopreno", "tanque", "bcd", "regulador", "plomos", "guia", "boya", "oxigeno", "botiquin", "agua"]
const LISTS: Record<string, GearKey[]> = {
	"safari-la-ventana": [...SNORKEL, "comida", "playa", "camara"],
	"safari-bahia-magdalena": [...SNORKEL, "comida", "camara"],
	"tiburon-ballena": [...SNORKEL, "camara"],
	"tour-espiritu-santo": [...SNORKEL, "comida", "camara"],
	// La ballena gris se ve desde la lancha y la comida es en Puerto Chale.
	"tour-ballena-gris": ["chaleco", "botiquin", "agua", "camara"],
	"buceo-la-paz": [...DIVE, "comida", "camara"],
	"buceo-cabo-pulmo": [...DIVE, "comida", "camara"],
	"scuba-discovery": [...DIVE, "camara"],
	"certificacion-open-water": DIVE,
}
const OTHER: GearKey[] = ["chaleco", "botiquin", "agua", "camara"]
/** Tanques por persona (dos inmersiones); en lo demás, uno por inmersión. */
const TANKS: Record<string, number> = { "buceo-la-paz": 2, "buceo-cabo-pulmo": 2 }

export interface GearExtra {
	id: string
	label: string
}
export interface GearCheck {
	mode: Mode | ""
	/** Cuántas piezas ya están listas, o "na" si no hace falta. */
	gear: Record<string, number | "na">
	extras: GearExtra[]
}
export interface GearItem {
	key: string
	label: string
	qty: number
	/** Tallas u otra nota. */
	detail: string
	state: "ok" | "todo" | "na"
	extra: boolean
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

/** Lo que hay que llevar. Si va un tercero, solo lo que se agregó a mano. */
export function gearItems(b: { activity: string; people: number }, c: GearCheck, info: ParticipantInfo | null): GearItem[] {
	const state = (key: string, qty: number): GearItem["state"] => {
		const v = c.gear[key]
		// Si después se suma gente, lo que ya estaba listo vuelve a faltar.
		return v === "na" ? "na" : typeof v === "number" && v >= qty ? "ok" : "todo"
	}
	const people = Math.max(1, b.people)
	const base = c.mode !== "nosotros" ? [] : (LISTS[b.activity] ?? OTHER).map((key) => {
		const qty = GEAR[key].each ? people * (key === "tanque" ? TANKS[b.activity] ?? 1 : 1) : 1
		const detail = key === "tanque" && !TANKS[b.activity] ? "por inmersión" : sizesText(key, people, info)
		return { key: key as string, label: GEAR[key].label, qty, detail, state: state(key, qty), extra: false }
	})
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
			const shared = !i.extra && !GEAR[i.key as GearKey].each
			if (!shared || !d.acts.has(r.activity)) d.qty += i.qty
			d.acts.add(r.activity)
			if (i.detail && !d.details.includes(i.detail)) d.details.push(i.detail)
			if (i.state === "todo") d.state = "todo"
			d.parts.push({ id: r.id, key: i.key, qty: i.qty })
			out.set(k, d)
		}
	return [...out.values()].map(({ acts: _a, details, ...d }) => ({ ...d, detail: details.join(" + ") }))
}

const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")

/** Cuántas piezas en buen estado hay en Inventario; null si no está anotado. */
export function stockOf(key: string, inventory: InventoryItem[]): number | null {
	const def: GearDef | undefined = (GEAR as Record<string, GearDef>)[key]
	if (!def?.stock) return null
	const hits = inventory.filter((i) => i.qty !== null && def.stock!.test(norm(i.item)))
	if (!hits.length) return null
	return hits.reduce((a, i) => a + (/^(cr|mant)/i.test(i.condition.trim()) ? 0 : i.qty ?? 0), 0)
}

// ── Limpieza de lo que manda el panel ──────────────────────────────────────

const ID = /^[a-z0-9-]{1,40}$/

export function mergeGear(base: GearCheck, p: Record<string, unknown>): GearCheck {
	const out: GearCheck = { mode: base.mode, gear: { ...base.gear }, extras: base.extras }
	if ("mode" in p) out.mode = (MODES as readonly unknown[]).includes(p.mode) ? (p.mode as Mode) : ""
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
