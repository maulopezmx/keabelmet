/**
 * Avisos de cada reserva: si el cliente y quien lo recibe ya saben todo, y
 * cuántos lugares se apartaron con el operador. El panel no manda nada: arma
 * el mensaje para copiarlo y guarda a quién se le avisó.
 */
import { DIET_LABEL_ES, WETSUIT_MX, type ParticipantInfo } from "./participants"
import type { Mode } from "./gear"

export const VIAS = ["whatsapp", "llamada", "correo", "persona", "yo"] as const
export type Via = (typeof VIAS)[number]
export const VIA_LABEL: Record<Via, string> = { whatsapp: "WhatsApp", llamada: "Llamada", correo: "Correo", persona: "En persona", yo: "Soy yo" }

/** A quién se le avisa: al cliente y a cada persona del equipo. */
export const TELL_KEYS = ["client", "captain", "guide"] as const
export type TellKey = (typeof TELL_KEYS)[number]

export interface Tell {
	via: Via
	/** AAAA-MM-DD */
	at: string
	/** Huella de los datos que se le dieron, para notar si algo cambió después. */
	sig: string
	confirmed: boolean
}
export interface Seats {
	id: string
	who: string
	n: number
	at: string
}
export interface CommsCheck {
	tell: Partial<Record<TellKey, Tell>>
	seats: Seats[]
}

interface Trip {
	id?: string
	dateISO: string
	activity: string
	activityLabel?: string
	name: string
	people: number
	phone?: string
	captain: string
	guide: string
}
interface Plan extends CommsCheck {
	mode: Mode | ""
	/** HH:MM en que el cliente debe llegar. */
	checkin: string
	/** HH:MM en que sale la lancha. */
	time: string
	meet: string
	/** Link de Google Maps, si el lugar no es uno de los guardados. */
	meetMap: string
	contactName: string
	contactPhone: string
}

const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim()

/** Puntos de encuentro con su link de Google Maps (los mismos que da el bot de WhatsApp y el mapa de la web). */
export const PLACES: { name: string; map: string; match: RegExp; activities: string[] }[] = [
	{ name: "Muelle Fiscal de La Paz", map: "https://maps.app.goo.gl/ex5V4otnxuHrmBoS8", match: /muelle fiscal/, activities: ["tiburon-ballena", "tour-espiritu-santo", "buceo-la-paz"] },
	{ name: "Keabelmet, Playa Central de La Ventana", map: "https://maps.app.goo.gl/AjvKqzfBKo7giciP7", match: /playa central|keabelmet/, activities: ["safari-la-ventana"] },
	{ name: "Muelle de Puerto Chale", map: "https://maps.app.goo.gl/ADNBeyhR2y5XhcYn9", match: /puerto chale/, activities: ["tour-ballena-gris", "safari-bahia-magdalena"] },
	{ name: "Walmart de La Paz", map: "https://maps.app.goo.gl/xMKtK5cbjtqusPnQA", match: /walmart/, activities: ["tour-ballena-gris", "safari-bahia-magdalena"] },
	{ name: "Cabo Pulmo Watersports", map: "https://maps.app.goo.gl/314ckegQdjZ3Dnd2A", match: /cabo pulmo/, activities: ["buceo-cabo-pulmo"] },
	{ name: "Playa El Saltito", map: "https://maps.app.goo.gl/F1KgENP73mRCSkDu8", match: /saltito/, activities: ["scuba-discovery", "certificacion-open-water"] },
]

const MAPS_URL = /^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|(www\.)?google\.[a-z.]{2,8}\/maps|maps\.google\.[a-z.]{2,8})[/?][^\s]*$/
export const isMapsUrl = (x: string) => x.length <= 500 && MAPS_URL.test(x)

/** Link del lugar: el que se pegó a mano o el del punto guardado. */
export const mapOf = (c: { meet: string; meetMap: string }) => c.meetMap || PLACES.find((p) => p.match.test(norm(c.meet)))?.map || ""
/** "muelle fiscal" a secas sale con su nombre completo; si trae más detalle, se respeta. */
const placeName = (meet: string) => (norm(meet) === "muelle fiscal" ? PLACES[0].name : meet)

/** Horarios fijos que también da el bot (lib/whatsapp/agent.ts): si cambian, cambiar los dos. */
export const SLOTS: Record<string, { checkin: string; time: string }[]> = {
	"tiburon-ballena": [{ checkin: "07:00", time: "08:00" }, { checkin: "10:00", time: "11:00" }, { checkin: "12:00", time: "13:00" }],
	"safari-la-ventana": [{ checkin: "07:45", time: "08:00" }],
}

export const hour = (hhmm: string, lang: "es" | "en" = "es") => {
	const [h, m] = hhmm.split(":").map(Number)
	return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${lang === "es" ? (h < 12 ? "a. m." : "p. m.") : h < 12 ? "AM" : "PM"}`
}

export interface Contact {
	name: string
	phone: string
}
/** Quienes ya recibieron gente, el más reciente primero. De cada nombre queda su último teléfono. */
export function contactsOf(bookings: Trip[], checks: Record<string, Plan & { updatedAt: number }>): Contact[] {
	const rows = bookings
		.flatMap((b) => (b.id && checks[b.id] ? [{ name: hostOf(b, checks[b.id]).trim(), phone: checks[b.id].contactPhone, at: checks[b.id].updatedAt }] : []))
		.filter((r) => r.name)
		.sort((a, b) => b.at - a.at)
	const out = new Map<string, Contact>()
	for (const r of rows) {
		const old = out.get(norm(r.name))
		if (!old) out.set(norm(r.name), { name: r.name, phone: r.phone })
		else if (!old.phone) old.phone = r.phone
	}
	return [...out.values()].slice(0, 12)
}

/** Quién recibe al cliente; si no se escribió, el operador o el guía. */
export const hostOf = (b: Trip, c: Plan) => c.contactName || (c.mode === "tercero" ? b.captain : b.guide || b.captain)

/** Datos que el cliente necesita y todavía no están puestos. */
export function missingPlan(b: Trip, c: Plan): string[] {
	return [!c.checkin && "hora de check-in", !c.time && "hora de salida", !c.meet && "lugar", !hostOf(b, c) && "quién los recibe"].filter((x): x is string => !!x)
}

/** Personas del equipo que tienen que saber de esta reserva. */
export function crewOf(b: Trip, c: Plan): { key: TellKey; role: string; name: string }[] {
	const out: { key: TellKey; role: string; name: string }[] = []
	if (b.captain) out.push({ key: "captain", role: c.mode === "tercero" ? "Operador" : "Capitán", name: b.captain })
	if (b.guide && b.guide.trim().toLowerCase() !== b.captain.trim().toLowerCase()) out.push({ key: "guide", role: "Guía", name: b.guide })
	return out
}

const hash = (v: unknown) => {
	let h = 5381
	for (const ch of JSON.stringify(v)) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0
	return h.toString(36)
}

export function sigOf(key: TellKey, b: Trip, c: Plan, info: ParticipantInfo | null): string {
	// Lo nuevo solo cuenta si se llenó, para no invalidar avisos que ya se dieron.
	const plan = [b.dateISO, c.time, c.meet, ...(c.checkin ? [`in ${c.checkin}`] : []), ...(c.meetMap && key === "client" ? [c.meetMap] : [])]
	if (key === "client") return hash([...plan, hostOf(b, c), c.contactPhone])
	const ps = (info?.participants ?? []).map((p) => [p.name, p.age, p.wetsuit, p.heightCm, p.fin, p.finSystem, p.diet, p.allergies, p.limitation])
	return hash([...plan, b[key === "captain" ? "captain" : "guide"], b.activity, b.name, b.people, b.phone ?? "", ps])
}

/** none = falta avisar · stale = cambió algo después · told = falta que confirme · ok = ya sabe. */
export type TellState = "none" | "stale" | "told" | "ok"
export function tellState(key: TellKey, b: Trip, c: Plan, info: ParticipantInfo | null): TellState {
	const t = c.tell[key]
	if (!t) return "none"
	if (t.via === "yo") return "ok"
	if (t.sig !== sigOf(key, b, c, info)) return "stale"
	return t.confirmed ? "ok" : "told"
}
export const TELL_TEXT: Record<TellState, string> = { none: "Falta avisar", stale: "Cambió algo: vuelve a avisar", told: "Avisado, falta que confirme", ok: "Ya sabe todo" }

const ORDER: TellState[] = ["none", "stale", "told", "ok"]
/** El equipo sabe solo cuando saben todos: se muestra el más atrasado. */
export function crewState(b: Trip, c: Plan, info: ParticipantInfo | null): TellState {
	const all = crewOf(b, c).map((p) => tellState(p.key, b, c, info))
	return all.length ? all.reduce((a, x) => (ORDER.indexOf(x) < ORDER.indexOf(a) ? x : a)) : "none"
}

export const seatsTotal = (c: CommsCheck) => c.seats.reduce((a, x) => a + x.n, 0)

// ── Mensajes para copiar ───────────────────────────────────────────────────

const longDate = (iso: string, lang: "es" | "en") => new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-MX" : "en-US", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
const TOUR_EN: Record<string, string> = {
	"safari-la-ventana": "Ocean Safari, La Ventana",
	"safari-bahia-magdalena": "Sardine Run, Magdalena Bay",
	"tiburon-ballena": "Whale Shark Swim",
	"tour-espiritu-santo": "Espíritu Santo Island",
	"tour-ballena-gris": "Gray Whale Watching",
	"buceo-la-paz": "Scuba Diving, La Paz",
	"buceo-cabo-pulmo": "Scuba Diving, Cabo Pulmo",
	"scuba-discovery": "Scuba Discovery",
	"certificacion-open-water": "Open Water Certification",
}
const tourName = (b: Trip, lang: "es" | "en") => (lang === "en" && TOUR_EN[b.activity]) || (b.activityLabel ?? b.activity).replace("Tiburon", "Tiburón")
const NONE = /^(no|ninguna?|none|nada|-)$/i

export function clientMessage(b: Trip, c: Plan, lang: "es" | "en"): string {
	const es = lang === "es"
	const first = b.name.trim().split(/\s+/)[0] ?? ""
	const host = [hostOf(b, c), c.contactPhone].filter(Boolean).join(" · ")
	return [
		es ? `Hola${first ? ` ${first}` : ""}, estos son los datos de tu salida con Keabelmet:` : `Hi${first ? ` ${first}` : ""}, here are the details for your trip with Keabelmet:`,
		"",
		`🌊 ${tourName(b, lang)}`,
		`📅 ${longDate(b.dateISO, lang)}`,
		...(c.checkin ? [`🕐 ${es ? "Check-in (hora de llegar)" : "Check-in (please arrive by)"}: ${hour(c.checkin, lang)}`] : []),
		`⛵ ${es ? "Salida" : "Departure"}: ${hour(c.time, lang)}`,
		`📍 ${placeName(c.meet)}`,
		...(mapOf(c) ? [`🗺️ ${mapOf(c)}`] : []),
		`👤 ${es ? "Te recibe" : "You will meet"}: ${host}`,
		`👥 ${b.people} ${es ? (b.people === 1 ? "persona" : "personas") : b.people === 1 ? "person" : "people"}`,
		"",
		es ? "¿Nos confirmas que lo recibiste, por favor?" : "Could you please confirm you got this?",
	].join("\n")
}

export function crewMessage(b: Trip, c: Plan, info: ParticipantInfo | null, name: string): string {
	const people = (info?.participants ?? []).map((p, i) => {
		const bits = [
			p.age !== null && `${p.age} años`,
			p.wetsuit ? `neopreno ${WETSUIT_MX[p.wetsuit] ?? p.wetsuit}` : p.heightCm && `mide ${p.heightCm} cm`,
			p.fin && `aletas ${p.finMx ? `${p.finMx} MX` : `${p.fin} ${p.finSystem.toUpperCase()}`}`,
			p.diet && p.diet !== "todo" && DIET_LABEL_ES[p.diet],
			p.allergies && !NONE.test(p.allergies) && `alergia: ${p.allergies}`,
			p.limitation && !NONE.test(p.limitation) && `ojo: ${p.limitation}`,
		].filter(Boolean)
		return `• ${p.name || `Persona ${i + 1}`}${bits.length ? `: ${bits.join(", ")}` : ""}`
	})
	return [
		`Hola ${name}, te paso los datos de la reserva:`,
		"",
		`🌊 ${tourName(b, "es")}`,
		`📅 ${longDate(b.dateISO, "es")}`,
		...(c.checkin ? [`🕐 Check-in: ${hour(c.checkin)}`] : []),
		`⛵ Salida: ${hour(c.time)}`,
		`📍 ${placeName(c.meet)}`,
		`👥 ${b.people} ${b.people === 1 ? "persona" : "personas"} en total`,
		`👤 Cliente: ${[b.name, b.phone].filter(Boolean).join(" · ")}`,
		...(people.length ? ["", ...people] : []),
		"",
		`¿Me confirmas que ${b.people === 1 ? "es" : "son"} ${b.people} ${b.people === 1 ? "lugar" : "lugares"}, por favor?`,
	].join("\n")
}

// ── Limpieza de lo que manda el panel ──────────────────────────────────────

const DAY = /^\d{4}-\d{2}-\d{2}$/
const txt = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "")

export function mergeComms(base: CommsCheck, p: Record<string, unknown>): CommsCheck {
	const out: CommsCheck = { tell: { ...base.tell }, seats: base.seats }
	if (p.tell && typeof p.tell === "object")
		for (const k of TELL_KEYS) {
			if (!(k in p.tell)) continue
			const t = (p.tell as Record<string, Partial<Tell> | null>)[k]
			if (!t || !(VIAS as readonly unknown[]).includes(t.via) || !DAY.test(txt(t.at, 10))) delete out.tell[k]
			else out.tell[k] = { via: t.via as Via, at: t.at!, sig: txt(t.sig, 12), confirmed: t.confirmed === true }
		}
	if (Array.isArray(p.seats))
		out.seats = p.seats
			.slice(0, 12)
			.map((x, i) => ({ id: txt(x?.id, 40) || `s${i}`, who: txt(x?.who, 80), n: Math.min(99, Math.max(0, Math.round(Number(x?.n)) || 0)), at: DAY.test(txt(x?.at, 10)) ? x.at : "" }))
			.filter((x) => x.n > 0)
	return out
}
