/**
 * Checklist de cada reserva del panel: capitán, guía, horario, avisos al
 * cliente, tallas, cobro al cliente y pagos a proveedores.
 *
 * Se guarda aparte de la reserva (Redis `bk:check`: id de reserva -> JSON) para
 * que ni Stripe ni una edición de la reserva lo pisen. Lo que el panel ya sabe
 * (capitán escrito, tallas que llenó el cliente, saldo) se marca solo.
 */
import { kv } from "./kv"
import { collectedOf, pendingOf, saleOf } from "./finance-calc"
import { gearItems, mergeGear, type GearCheck, type Mode } from "./gear"
import { TELL_TEXT, crewState, hostOf, isMapsUrl, mergeComms, missingPlan, seatsTotal, tellState, type CommsCheck, type Tell, type TellKey } from "./comms"
import { hasMissingSizes, type ParticipantInfo } from "./participants"

export const CHECK_KEYS = ["operator", "gear", "captain", "guide", "transport", "seats", "time", "clientKnows", "crewKnows", "sizes", "clientPaid", "providersPaid"] as const
export type CheckKey = (typeof CHECK_KEYS)[number]
export type Mark = "ok" | "na"

export const PAY_ROLES = ["lugar", "lancha", "capitan", "guia", "transporte", "comida", "otro"] as const
export type PayRole = (typeof PAY_ROLES)[number]
export const PAY_ROLE_LABEL: Record<PayRole, string> = { lugar: "Lugar con operador", lancha: "Lancha", capitan: "Capitán", guia: "Guía", transporte: "Transporte", comida: "Comida y bebidas", otro: "Otro proveedor" }
/** Lo que normalmente se paga en cada forma de operar. Solo es recordatorio. */
export const USUAL_PAYS: Record<Mode, PayRole[]> = { nosotros: ["lancha", "comida"], contratado: ["lancha", "guia", "transporte", "comida"], tercero: ["lugar"] }

export interface ProviderPay {
	id: string
	role: PayRole
	name: string
	amount: number | null
	paid: boolean
	/** Día en que se marcó como pagado (AAAA-MM-DD). */
	paidAt?: string
}

export interface Checklist extends GearCheck, CommsCheck {
	marks: Partial<Record<CheckKey, Mark>>
	/** HH:MM */
	checkin: string
	time: string
	meet: string
	meetMap: string
	contactName: string
	contactPhone: string
	pays: ProviderPay[]
	updatedAt: number
}

/** Lo que manda el panel: solo lo que cambió. Una marca vacía la quita. */
export interface CheckPatch extends Partial<Omit<Checklist, "marks" | "gear" | "tell" | "updatedAt">> {
	/** null = quitar el aviso. */
	tell?: Partial<Record<TellKey, Tell | null>>
	/** Piezas listas; 0 lo desmarca. */
	gear?: Record<string, number | "na">
	marks?: Partial<Record<CheckKey, Mark | "">>
}

export const EMPTY_CHECK: Checklist = { mode: "", gear: {}, extras: [], vests: null, tell: {}, seats: [], marks: {}, checkin: "", time: "", meet: "", meetMap: "", contactName: "", contactPhone: "", pays: [], updatedAt: 0 }

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

function cleanPay(raw: unknown, i: number): ProviderPay | null {
	if (!raw || typeof raw !== "object") return null
	const r = raw as Record<string, unknown>
	const n = r.amount === null || r.amount === undefined || r.amount === "" ? NaN : Number(r.amount)
	const paid = r.paid === true
	const paidAt = str(r.paidAt, 10)
	return {
		id: str(r.id, 40) || `p${i}`,
		role: (PAY_ROLES as readonly string[]).includes(String(r.role)) ? (r.role as PayRole) : "otro",
		name: str(r.name, 80),
		amount: Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null,
		paid,
		...(paid && /^\d{4}-\d{2}-\d{2}$/.test(paidAt) ? { paidAt } : {}),
	}
}

/** Aplica solo lo que cambió, para que dos personas no se pisen. */
export function mergeCheck(base: Checklist, input: unknown): Checklist {
	const p = (input && typeof input === "object" ? input : {}) as Record<string, unknown>
	const out: Checklist = { ...base, ...mergeGear(base, p), ...mergeComms(base, p), marks: { ...base.marks }, updatedAt: Date.now() }
	if (p.marks && typeof p.marks === "object") {
		for (const [k, v] of Object.entries(p.marks as Record<string, unknown>)) {
			if (!(CHECK_KEYS as readonly string[]).includes(k)) continue
			if (v === "ok" || v === "na") out.marks[k as CheckKey] = v
			else delete out.marks[k as CheckKey]
		}
	}
	for (const k of ["checkin", "time"] as const) if (k in p) out[k] = /^([01]\d|2[0-3]):[0-5]\d$/.test(str(p[k], 5)) ? str(p[k], 5) : ""
	if ("meetMap" in p) out.meetMap = isMapsUrl(str(p.meetMap, 501)) ? str(p.meetMap, 501) : ""
	if ("meet" in p) out.meet = str(p.meet, 200)
	if ("contactName" in p) out.contactName = str(p.contactName, 80)
	if ("contactPhone" in p) out.contactPhone = str(p.contactPhone, 40)
	if (Array.isArray(p.pays)) out.pays = p.pays.slice(0, 12).map(cleanPay).filter((x): x is ProviderPay => x !== null)
	return out
}

// ── Cálculo (lo usa el panel) ──────────────────────────────────────────────

type Cell = string | number | null
export interface CheckBooking {
	id: string
	piId?: string
	dateISO: string
	activity: string
	name: string
	phone?: string
	people: number
	paidFull: Cell
	deposit: Cell
	settled: Cell
	balance: Cell
	guide: string
	captain: string
	transport: string
	status: "active" | "cancelled"
	cost?: number | null
}

export interface CheckItem {
	key: CheckKey
	label: string
	/** Nombre corto, si cambia según quién opera. */
	short?: string
	state: "ok" | "todo" | "na"
	/** Se marca solo con los datos: no se puede desmarcar a mano. */
	auto: boolean
	hint: string
	money: boolean
}

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`
const piOf = (b: CheckBooking) => b.piId || (b.id.startsWith("pi_") ? b.id.split("#")[0] : "")

/** Renglones de pago; si no hay desglose pero la reserva tiene costo, ese costo es lo que se debe. */
export function paysOf(b: CheckBooking, c: Checklist): ProviderPay[] {
	if (c.pays.length) return c.pays
	return typeof b.cost === "number" && b.cost > 0 ? [{ id: "costo", role: c.mode === "tercero" ? "lugar" : "otro", name: b.captain, amount: b.cost, paid: false }] : []
}

/** Pagos habituales que todavía no se anotan en esta reserva. */
export function missingPays(b: CheckBooking, c: Checklist): PayRole[] {
	if (!c.mode || c.marks.providersPaid) return []
	const usual = c.mode === "tercero" && b.transport === "si" ? [...USUAL_PAYS.tercero, "transporte" as const] : USUAL_PAYS[c.mode]
	const have = paysOf(b, c).map((p) => p.role)
	return usual.filter((r) => !have.includes(r) && !(r === "lancha" && have.includes("capitan")))
}

/** Lo que falta por pagarle a proveedores. */
export function providerDebt(b: CheckBooking, c: Checklist): number {
	if (c.marks.providersPaid === "na") return 0
	return paysOf(b, c).reduce((a, p) => a + (p.paid ? 0 : p.amount ?? 0), 0)
}

export interface ClientMoney {
	pending: number
	collected: number
	known: boolean
	/** El cobro está en otro renglón del mismo paquete. */
	inPackage: boolean
}

export function clientMoney(b: CheckBooking, all: CheckBooking[]): ClientMoney {
	if (saleOf(b) > 0) return { pending: pendingOf(b), collected: collectedOf(b), known: true, inPackage: false }
	const pi = piOf(b)
	const mates = pi ? all.filter((x) => x.status === "active" && x.id !== b.id && piOf(x) === pi && saleOf(x) > 0) : []
	if (mates.length) return { pending: mates.reduce((a, x) => a + pendingOf(x), 0), collected: mates.reduce((a, x) => a + collectedOf(x), 0), known: true, inPackage: true }
	return { pending: 0, collected: 0, known: b.settled === "si", inPackage: false }
}

export function checkItems(b: CheckBooking, c: Checklist, info: ParticipantInfo | null, all: CheckBooking[]): CheckItem[] {
	const out: CheckItem[] = []
	const add = (key: CheckKey, label: string, auto: boolean, hint = "", money = false, owed = false) => {
		// Con una deuda conocida, una palomita vieja puesta a mano no la esconde.
		const mark = owed && c.marks[key] === "ok" ? undefined : c.marks[key]
		out.push({ key, label, auto, hint, money, state: auto || mark === "ok" ? "ok" : mark === "na" ? "na" : "todo" })
	}
	out.push({ key: "operator", label: "Quién va", auto: true, hint: c.mode ? "" : "Falta elegir", money: false, state: c.mode ? "ok" : "todo" })
	const gear = gearItems(b, c, info).filter((g) => g.state !== "na")
	const left = gear.filter((g) => g.state === "todo").length
	out.push({ key: "gear", label: "Equipo listo", auto: true, hint: left ? `Faltan ${left}` : "", money: false, state: !c.mode || left ? "todo" : gear.length ? "ok" : "na" })
	const operator = c.mode === "tercero"
	add("captain", operator ? "Operador o contacto que los recibe" : "Capitán o proveedor asignado", !!b.captain, b.captain)
	if (operator) out[out.length - 1].short = "Operador"
	// Con otro operador el guía ya viene incluido.
	if (!operator || b.guide) add("guide", "Guía asignado", !!b.guide, b.guide)
	if (b.transport === "si" || c.mode === "contratado" || c.pays.some((p) => p.role === "transporte")) add("transport", "Transporte organizado", false)

	const seats = seatsTotal(c)
	// Con lugares anotados, lo que manda es que cuadren con la gente que va.
	if (operator || seats) out.push({ key: "seats", label: "Lugares apartados", auto: true, hint: `${seats} de ${b.people}`, money: false, state: seats === b.people ? "ok" : "todo" })
	const miss = missingPlan(b, c)
	out.push({ key: "time", label: "Hora, lugar y quién recibe", auto: true, hint: miss.length ? `Falta: ${miss.join(", ")}` : [c.checkin, c.time, c.meet, hostOf(b, c)].join(" · "), money: false, state: miss.length ? "todo" : "ok" })
	const client = tellState("client", b, c, info)
	out.push({ key: "clientKnows", label: "El cliente ya sabe todo", auto: true, hint: TELL_TEXT[client], money: false, state: client === "ok" ? "ok" : "todo" })
	const crew = crewState(b, c, info)
	out.push({ key: "crewKnows", label: "Quien los recibe ya sabe todo", auto: true, hint: TELL_TEXT[crew], money: false, state: crew === "ok" ? "ok" : "todo" })

	const ps = info?.participants ?? []
	const missing = ps.filter(hasMissingSizes).length
	const lack = Math.max(0, b.people - ps.length) + missing
	add("sizes", "Tengo las tallas del grupo", ps.length > 0 && lack === 0, ps.length ? (lack ? `Faltan las de ${lack}` : "Las llenó el cliente") : "")

	const m = clientMoney(b, all)
	add(
		"clientPaid",
		"El cliente ya pagó todo",
		m.known && m.pending === 0,
		!m.known ? "Sin pago registrado" : `${m.pending ? `Falta ${fmt(m.pending)}` : m.collected ? `Pagado ${fmt(m.collected)}` : "Liquidado"}${m.inPackage ? " (paquete completo)" : ""}`,
		true,
		m.pending > 0,
	)
	const pays = paysOf(b, c)
	const debt = pays.reduce((a, p) => a + (p.paid ? 0 : p.amount ?? 0), 0)
	const noAmount = pays.some((p) => !p.paid && p.amount === null)
	add(
		"providersPaid",
		"Proveedores pagados",
		pays.length > 0 && pays.every((p) => p.paid),
		!pays.length ? "Falta anotar cuánto pagas" : debt ? `Debes ${fmt(debt)}` : noAmount ? "Falta anotar cuánto pagas" : `Pagado ${fmt(pays.reduce((a, p) => a + (p.amount ?? 0), 0))}`,
		true,
		pays.some((p) => !p.paid),
	)
	return out
}

/** La salida está lista aunque falte dinero por cobrar o pagar. */
export const tripReady = (items: CheckItem[]) => !items.some((i) => !i.money && i.state === "todo")

export function progress(items: CheckItem[]): { done: number; total: number; todo: CheckItem[] } {
	const need = items.filter((i) => i.state !== "na")
	return { done: need.filter((i) => i.state === "ok").length, total: need.length, todo: need.filter((i) => i.state === "todo") }
}

// ── Redis ──────────────────────────────────────────────────────────────────

const parse = (raw: unknown): Checklist | null => {
	if (typeof raw !== "string") return null
	try {
		return { ...EMPTY_CHECK, ...(JSON.parse(raw) as Partial<Checklist>) }
	} catch {
		return null
	}
}

export async function listChecks(): Promise<Record<string, Checklist>> {
	const raw = (await kv("HGETALL", "bk:check")) as string[] | null
	const out: Record<string, Checklist> = {}
	if (Array.isArray(raw))
		for (let i = 0; i + 1 < raw.length; i += 2) {
			const c = parse(raw[i + 1])
			if (c) out[raw[i]] = c
		}
	return out
}

export async function patchCheck(id: string, patch: unknown): Promise<Checklist> {
	const next = mergeCheck(parse(await kv("HGET", "bk:check", id)) ?? EMPTY_CHECK, patch)
	await kv("HSET", "bk:check", id, JSON.stringify(next))
	return next
}

export async function deleteCheck(id: string): Promise<void> {
	await kv("HDEL", "bk:check", id)
}

type Ref = { id: string; dateISO: string; activity: string; name: string }

/**
 * Al reimportar el Excel las reservas cambian de id: busca a cuál corresponde
 * cada una (misma actividad y nombre, y misma fecha; o si cambió de fecha, la
 * única con ese nombre). Si hay duda no adivina.
 */
export function matchReimported(old: Ref[], fresh: Ref[]): Map<string, string> {
	const who = (b: Ref) => `${b.activity}|${b.name.trim().toLowerCase()}`
	const day = (b: Ref) => `${b.dateISO}|${who(b)}`
	const out = new Map<string, string>()
	const used = new Set<string>()
	for (const key of [day, who]) {
		const left = old.filter((o) => !out.has(o.id) && o.name.trim())
		const free = fresh.filter((f) => !used.has(f.id))
		for (const o of left) {
			const hits = free.filter((f) => key(f) === key(o))
			if (hits.length !== 1 || left.filter((x) => key(x) === key(o)).length !== 1) continue
			out.set(o.id, hits[0].id)
			used.add(hits[0].id)
		}
	}
	return out
}

export async function moveChecks(old: Ref[], fresh: Ref[]): Promise<void> {
	const checks = await listChecks()
	const withCheck = new Set(old.filter((o) => checks[o.id]).map((o) => o.id))
	if (!withCheck.size) return
	for (const [from, to] of matchReimported(old, fresh)) {
		if (!withCheck.has(from)) continue
		await kv("HSET", "bk:check", to, JSON.stringify(checks[from]))
		await kv("HDEL", "bk:check", from)
	}
}
