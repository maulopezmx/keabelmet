/**
 * Reservas para el panel /panel-reservas: disponibilidad, cupos y logística.
 *
 * - Las reservas pagadas en la página (Stripe) entran solas desde el webhook,
 *   y además el panel revisa Stripe al abrirse por si alguna se escapó.
 * - Las de efectivo, WhatsApp o amigos se agregan a mano en el panel.
 * - El dueño puede editar cualquier reserva (fecha, personas, capitán…); la
 *   sincronización con Stripe nunca sobrescribe lo editado, solo agrega lo nuevo.
 *
 * Redis (Upstash):
 *   bk          hash  id -> JSON de la reserva
 *   bk:pis      hash  paymentIntentId -> "1" (ya registrado; idempotencia)
 *   bk:since    unix (segundos): pagos de Stripe anteriores ya venían en el Excel importado
 *   bk:synced   unix (segundos) de la última revisión de Stripe
 *   bk:check    hash  id de reserva -> JSON del checklist (lib/checklist.ts)
 */
import crypto from "node:crypto"
import type Stripe from "stripe"
import { kv, kvPipeline, kvConfigured } from "@/lib/kv"
import { getSeason } from "@/lib/expedition-seasons"
import { unpackItems } from "@/lib/deposit"
import { unchunkToken, verifyDeal, computeDealTotals } from "@/lib/deal"
import { folioFromPaymentIntent } from "@/lib/reservation"
import { optionLabel } from "@/lib/bookable-activities"
import { splitDeal, spread } from "@/lib/deal-split"
import { moveChecks } from "@/lib/checklist"

export { kvConfigured }

export type Cell = string | number | null

export interface Booking {
	id: string
	/** excel = Excel de actividades; presupuesto = hoja de Ingresos del libro de presupuesto. */
	source: "web" | "manual" | "excel" | "presupuesto"
	piId?: string
	folio?: string
	dateISO: string
	/** slug de la expedición, u "otro". */
	activity: string
	/** Texto libre de la actividad (como lo escribes en el Excel). */
	activityLabel: string
	name: string
	people: number
	phone: string
	email: string
	/** Columnas de pago tal como en tu Excel (número o texto: "nd", "si", "5000 cash"). */
	paidFull: Cell
	deposit: Cell
	settled: Cell
	balance: Cell
	guide: string
	captain: string
	/** "si" / "no" / "" */
	transport: string
	notes: string
	status: "active" | "cancelled"
	/** Lo que se le paga al proveedor o capitán por esta reserva (para la utilidad). */
	cost?: number | null
	createdAt: number
	updatedAt: number
}

/** Expediciones del catálogo para el panel (nombre corto y cupo por lancha). */
export const ACTIVITIES: { slug: string; label: string; max: number; months: number[] | null }[] = [
	{ slug: "safari-la-ventana", label: "Safari La Ventana" },
	{ slug: "safari-bahia-magdalena", label: "Sardine Run" },
	{ slug: "tiburon-ballena", label: "Tiburon Ballena" },
	{ slug: "tour-espiritu-santo", label: "Snorkel Isla Espíritu Santo" },
	{ slug: "tour-ballena-gris", label: "Ballena Gris" },
	{ slug: "buceo-la-paz", label: "Buceo La Paz" },
	{ slug: "buceo-cabo-pulmo", label: "Buceo Cabo Pulmo" },
	{ slug: "scuba-discovery", label: "Scuba Discovery" },
	{ slug: "certificacion-open-water", label: "Open Water" },
].map((a) => {
	const s = getSeason(a.slug)
	return { ...a, max: s.maxPeople, months: s.months }
})

export function activityLabel(slug: string): string {
	return ACTIVITIES.find((a) => a.slug === slug)?.label ?? slug
}

/** Adivina la expedición a partir del texto del Excel ("Sardine Run", "Snorkel Tiburón Ballena"…). */
export function guessActivity(text: string): string {
	const t = text
		.toLowerCase()
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
	if (/sardine|magdalena|sardina/.test(t)) return "safari-bahia-magdalena"
	if (/tiburon|whale shark/.test(t)) return "tiburon-ballena"
	if (/ballena gris|gray whale|chale/.test(t)) return "tour-ballena-gris"
	if (/cabo pulmo/.test(t)) return "buceo-cabo-pulmo"
	if (/discovery|buceo playa|buceo de playa/.test(t)) return "scuba-discovery"
	if (/buceo.*ventana|shark safari/.test(t)) return "otro"
	if (/ventana|cerralvo|safari la/.test(t)) return "safari-la-ventana"
	if (/open water|certific/.test(t)) return "certificacion-open-water"
	if (/buceo|dive|diving/.test(t)) return "buceo-la-paz"
	if (/espiritu|snorkel/.test(t)) return "tour-espiritu-santo"
	return "otro"
}

/**
 * Reserva de lancha privada: nadie más se suma, así que no le quita lugares a la
 * salida compartida de ese día (si alguien más reserva, va en otra lancha).
 */
export function isPrivateBooking(b: { activityLabel?: string }): boolean {
	return /\b(privad[oa]s?|private)\b/i.test(b.activityLabel ?? "")
}

export function newId(prefix = "m"): string {
	return `${prefix}_${crypto.randomBytes(6).toString("hex")}`
}

function parse(raw: unknown): Booking | null {
	if (typeof raw !== "string") return null
	try {
		return JSON.parse(raw) as Booking
	} catch {
		return null
	}
}

// ── Lectura / escritura ────────────────────────────────────────────────────

export async function listBookings(): Promise<Booking[]> {
	const raw = (await kv("HGETALL", "bk")) as string[] | null
	const out: Booking[] = []
	if (Array.isArray(raw)) for (let i = 1; i < raw.length; i += 2) {
		const b = parse(raw[i])
		if (b) out.push(b)
	}
	return out.sort((a, b) => a.dateISO.localeCompare(b.dateISO) || a.createdAt - b.createdAt)
}

export async function getBooking(id: string): Promise<Booking | null> {
	return parse(await kv("HGET", "bk", id))
}

export async function saveBookings(list: Booking[]): Promise<void> {
	if (!list.length) return
	const args: (string | number)[] = ["HSET", "bk"]
	for (const b of list) args.push(b.id, JSON.stringify(b))
	await kv(...args)
}

export async function deleteBooking(id: string): Promise<void> {
	await kv("HDEL", "bk", id)
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : typeof v === "number" ? String(v) : "")
const cell = (v: unknown): Cell => {
	if (v === null || v === undefined || v === "") return null
	if (typeof v === "number" && Number.isFinite(v)) return v
	const s = String(v).trim().slice(0, 60)
	if (/^-?\d+(\.\d+)?$/.test(s.replace(/[$,\s]/g, ""))) return Number(s.replace(/[$,\s]/g, ""))
	return s
}

/** Número dentro de una celda: 4600, "5000 cash" -> 5000, "nd" -> 0. */
export function cellNumber(c: Cell | undefined): number {
	if (typeof c === "number") return c
	if (typeof c === "string") {
		const m = c.replace(/,/g, "").match(/-?\d+(\.\d+)?/)
		return m ? Number(m[0]) : 0
	}
	return 0
}

/** Venta total de la reserva: pago completo, o anticipo + saldo. */
export function bookingTotal(b: Booking): number {
	if (typeof b.paidFull === "number") return b.paidFull
	return cellNumber(b.deposit) + cellNumber(b.balance)
}

/** Lo que falta por cobrar (0 si está liquidado). */
export function bookingPending(b: Booking): number {
	if (typeof b.paidFull === "number" || b.settled === "si") return 0
	return cellNumber(b.balance)
}

/** Limpia lo que manda el panel. */
export function sanitizeBooking(input: Record<string, unknown>, base?: Booking): Booking {
	const now = Date.now()
	const dateISO = str(input.dateISO, 10)
	if (!DATE_RE.test(dateISO)) throw new Error("Fecha inválida")
	const activity = str(input.activity, 60) || "otro"
	const people = Math.max(0, Math.min(200, Math.round(Number(input.people) || 0)))
	const transport = str(input.transport, 4).toLowerCase()
	return {
		id: base?.id ?? newId(),
		source: base?.source ?? "manual",
		piId: base?.piId,
		folio: base?.folio,
		dateISO,
		activity,
		activityLabel: str(input.activityLabel, 120) || activityLabel(activity),
		name: str(input.name, 120),
		people,
		phone: str(input.phone, 40),
		email: str(input.email, 120),
		paidFull: cell(input.paidFull),
		deposit: cell(input.deposit),
		settled: cell(input.settled),
		balance: cell(input.balance),
		guide: str(input.guide, 80),
		captain: str(input.captain, 80),
		transport: transport === "si" || transport === "sí" ? "si" : transport === "no" ? "no" : "",
		notes: str(input.notes, 1000),
		cost: (() => {
			const c = cell(input.cost)
			if (typeof c === "number") return c
			// Reserva nueva sin costo: usamos el costo fijo de la actividad si lo tiene.
			return base ? null : defaultCost(activity, people, cellNumber(cell(input.paidFull)))
		})(),
		status: input.status === "cancelled" ? "cancelled" : "active",
		createdAt: base?.createdAt ?? now,
		updatedAt: now,
	}
}

// ── Desde Stripe ───────────────────────────────────────────────────────────

/** "+524141010268" -> "52 414 101 0268" (como en el Excel). */
export function prettyPhone(raw: string): string {
	const d = (raw || "").replace(/\D/g, "")
	if (!d) return ""
	if (d.length === 10) return `52 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`
	if (d.startsWith("521") && d.length === 13) return `52 ${d.slice(3, 6)} ${d.slice(6, 9)} ${d.slice(9)}`
	if (d.startsWith("52") && d.length === 12) return `52 ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8)}`
	if (d.startsWith("1") && d.length === 11) return `1 ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7)}`
	const cc = d.length > 11 ? d.slice(0, 3) : d.slice(0, 2)
	return `${cc} ${d.slice(cc.length).replace(/(\d{3})(?=\d)/g, "$1 ")}`.trim()
}

/**
 * Costo por defecto de una reserva nueva de la página (lo que se le paga al
 * proveedor), para que la utilidad salga sola. Solo para actividades con
 * costo fijo; las demás (La Ventana, Sardine Run, buceo en La Paz…) varían y
 * se capturan a mano en el panel. Editar la reserva siempre manda.
 *   - Tiburón ballena y snorkel en Espíritu Santo: $1,300 por persona.
 *   - Cabo Pulmo: el centro de buceo cobra su precio de lista menos 10% de comisión.
 *     Desde dic 2026 nuestro precio es mayor que el de lista, así que el costo se
 *     calcula sobre el precio de lista de cada modalidad, no sobre lo que pagó el cliente.
 */
/** Precio nuestro por persona → precio de lista del centro (certificado, Discovery, snorkel). */
const CABO_PULMO_LIST: Record<number, number> = { 3500: 3200, 4200: 3800, 1700: 1500, 3200: 3200, 3800: 3800, 1500: 1500 }

export function defaultCost(slug: string, people: number, tourMxn: number): number | null {
	if (slug === "tiburon-ballena" || slug === "tour-espiritu-santo") return 1300 * Math.max(0, people)
	if (slug === "buceo-cabo-pulmo") {
		if (!(tourMxn > 0)) return null
		const unit = people > 0 ? Math.round(tourMxn / people) : 0
		const list = CABO_PULMO_LIST[unit]
		return list ? Math.round(list * 0.9) * people : Math.round(tourMxn * 0.9)
	}
	return null
}

/** Convierte un pago exitoso en una o varias reservas (una por actividad). */
export function bookingsFromPaymentIntent(pi: Stripe.PaymentIntent): Booking[] {
	const m = pi.metadata ?? {}
	const now = Date.now()
	const created = (pi.created || Math.floor(now / 1000)) * 1000
	const base = {
		source: "web" as const,
		piId: pi.id,
		folio: folioFromPaymentIntent(pi.id),
		name: m.customerName || "",
		phone: prettyPhone(m.customerPhone || ""),
		email: m.customerEmail || "",
		guide: "",
		captain: "",
		transport: "",
		notes: "",
		status: "active" as const,
		createdAt: created,
		updatedAt: now,
	}
	const total = Math.round((pi.amount_received || pi.amount || 0) / 100)

	if (m.kind === "deposit") {
		const items = unpackItems(m.items)
		const deposit = Number(m.depositMxn) || total
		const remaining = Number(m.remainingMxn) || 0
		const full = m.payMode === "full" || remaining === 0
		return items.map((it, i) => ({
			...base,
			id: `${pi.id}#${i}`,
			dateISO: it.dateISO,
			activity: it.slug,
			activityLabel: activityLabel(it.slug) + (optionLabel(it.slug, it.unitAmountMxn, "es") ? ` (${optionLabel(it.slug, it.unitAmountMxn, "es")})` : ""),
			people: it.people,
			// Como en tu Excel: el anticipo y el saldo van en el primer renglón del paquete.
			paidFull: full && i === 0 ? Number(m.totalMxn) || total : null,
			deposit: full ? "nd" : i === 0 ? deposit : null,
			settled: full ? "si" : null,
			balance: full ? "nd" : i === 0 ? remaining : null,
			transport: it.ride ? "si" : "",
			cost: defaultCost(it.slug, it.people, it.unitAmountMxn * it.people),
			notes: items.length > 1 ? `Paquete ${full ? "pagado completo" : "con anticipo"} (${items.length} actividades), folio ${base.folio}` : "",
		}))
	}

	if (m.kind === "deal") {
		const deal = verifyDeal(unchunkToken(m))
		const totals = deal ? computeDealTotals(deal) : null
		const dealNote = deal
			? `Deal: ${deal.lines.map((l) => `${l.label} ($${l.amountMxn.toLocaleString("en-US")})`).join("; ")}${deal.endISO ? `. Hasta ${deal.endISO}` : ""}.`
			: ""
		// Si cada concepto dice qué actividad es y cuándo, entra un renglón por actividad.
		const parts = deal && totals ? splitDeal(deal) : null
		if (deal && totals && parts) {
			const full = totals.remainingMxn <= 0
			const deposits = spread(totals.depositMxn, parts)
			const multi = parts.length > 1
			return parts.map((p, i) => ({
				...base,
				id: `${pi.id}#${i}`,
				dateISO: p.dateISO,
				activity: p.slug,
				activityLabel: activityLabel(p.slug) + (isPrivateBooking({ activityLabel: p.label }) ? " privado" : ""),
				people: p.people,
				paidFull: full ? p.amountMxn : null,
				deposit: full ? "nd" : deposits[i],
				settled: full ? "si" : null,
				balance: full ? "nd" : p.amountMxn - deposits[i],
				transport: p.ride ? "si" : "",
				cost: defaultCost(p.slug, p.people, p.amountMxn),
				notes: `${multi ? `Deal ${full ? "pagado completo" : "con anticipo"} (${parts.length} actividades), folio ${base.folio}. ` : ""}${dealNote}${p.people ? "" : " Revisa cuántas personas son."}`,
			}))
		}
		return [
			{
				...base,
				id: `${pi.id}#0`,
				dateISO: deal?.startISO && DATE_RE.test(deal.startISO) ? deal.startISO : new Date(created).toISOString().slice(0, 10),
				activity: "otro",
				activityLabel: deal?.title || "Reserva personalizada",
				people: 0,
				// Deal pagado completo (p. ej. link del bot con 1 o 2 actividades): queda liquidado.
				paidFull: totals && totals.remainingMxn <= 0 ? totals.totalMxn : null,
				deposit: totals && totals.remainingMxn <= 0 ? "nd" : totals?.depositMxn ?? total,
				settled: totals && totals.remainingMxn <= 0 ? "si" : null,
				balance: totals && totals.remainingMxn <= 0 ? "nd" : totals?.remainingMxn ?? null,
				notes: deal
					? `Deal: ${deal.lines.map((l) => `${l.label} ($${l.amountMxn.toLocaleString("en-US")})`).join("; ")}${deal.endISO ? `. Hasta ${deal.endISO}` : ""}. Revisa fechas y personas.`
					: "Deal: revisa los detalles en el correo.",
			},
		]
	}

	if (!m.slug || !m.dateISO) return []
	return [
		{
			...base,
			id: `${pi.id}#0`,
			dateISO: m.dateISO,
			activity: m.slug,
			activityLabel: activityLabel(m.slug),
			people: Number(m.people) || 1,
			paidFull: Number(m.totalMxn) || total,
			deposit: "nd",
			settled: "si",
			balance: "nd",
			transport: m.rideAddon === "true" ? "si" : "",
			cost: defaultCost(
				m.slug,
				Number(m.people) || 1,
				(Number(m.unitAmountMxn) || 0) * (Number(m.quantity) || 0) || (Number(m.totalMxn) || total) - (Number(m.rideAddonMxn) || 0),
			),
		},
	]
}

/** Registra un pago (idempotente). No hace nada si Redis no está conectado. */
export async function recordPaymentIntent(pi: Stripe.PaymentIntent): Promise<number> {
	if (!kvConfigured()) return 0
	const list = bookingsFromPaymentIntent(pi)
	if (!list.length) return 0
	const fresh = await kv("HSETNX", "bk:pis", pi.id, "1")
	if (Number(fresh) !== 1) return 0
	await saveBookings(list)
	return list.length
}

/** Revisa Stripe por pagos que no hayan entrado (webhook caído, etc.). */
export async function syncFromStripe(stripe: Stripe, opts: { force?: boolean } = {}): Promise<{ added: number; checked: number; skipped?: string }> {
	const [sinceRaw, syncedRaw] = (await kvPipeline([
		["GET", "bk:since"],
		["GET", "bk:synced"],
	])) as (string | null)[]
	const since = Number(sinceRaw) || 0
	if (!since) return { added: 0, checked: 0, skipped: "Primero importa tu Excel" }
	const nowS = Math.floor(Date.now() / 1000)
	if (!opts.force && Number(syncedRaw) > nowS - 300) return { added: 0, checked: 0, skipped: "Revisado hace menos de 5 min" }
	await kv("SET", "bk:synced", nowS)

	let added = 0
	let checked = 0
	const query = `status:'succeeded' AND created>${since}`
	let page = await stripe.paymentIntents.search({ query, limit: 100, expand: ["data.latest_charge"] })
	for (;;) {
		for (const pi of page.data) {
			checked++
			const charge = pi.latest_charge as Stripe.Charge | null
			if (charge && typeof charge === "object" && charge.refunded) continue
			added += await recordPaymentIntent(pi)
		}
		if (!page.has_more || !page.next_page) break
		page = await stripe.paymentIntents.search({ query, limit: 100, page: page.next_page, expand: ["data.latest_charge"] })
	}
	return { added, checked }
}

export async function setSince(unixSeconds: number): Promise<void> {
	await kvPipeline([
		["SET", "bk:since", Math.floor(unixSeconds)],
		["DEL", "bk:synced"],
	])
}

export async function getSince(): Promise<number> {
	return Number(await kv("GET", "bk:since")) || 0
}

/** Reemplaza lo importado antes de ese mismo tipo de Excel (no toca reservas web ni manuales). */
export async function replaceImported(list: Booking[], source: "excel" | "presupuesto" = "excel"): Promise<void> {
	const current = await listBookings()
	const old = current.filter((b) => b.source === source)
	if (old.length) await kv("HDEL", "bk", ...old.map((b) => b.id))
	await saveBookings(list)
	await moveChecks(old, list)
}
