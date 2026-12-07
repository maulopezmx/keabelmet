/**
 * Datos de los participantes que el cliente llena después de pagar
 * (alimentación, alergias, limitaciones, edad y tallas de neopreno y aletas).
 * Se guardan en Redis por pago (`bk:info` → piId) y el panel los muestra en
 * las reservas de ese pago.
 */
import { kv } from "./kv"

/** Actividades que piden estos datos: llevan comida y equipo de agua. */
export const INFO_ACTIVITIES = ["tour-espiritu-santo", "tour-ballena-gris", "safari-bahia-magdalena", "safari-la-ventana"] as const

export const DIETS = ["todo", "sin-pescado", "pescetariano", "vegetariano", "vegano"] as const
export type Diet = (typeof DIETS)[number]

export const SEXES = ["mujer", "hombre"] as const
export type Sex = (typeof SEXES)[number]

export const WETSUIT_SIZES = ["nino", "XS", "S", "M", "L", "XL", "XXL"] as const
export const SHOE_SYSTEMS = ["mx", "us", "eu"] as const
export type ShoeSystem = (typeof SHOE_SYSTEMS)[number]

export interface Participant {
	name: string
	age: number | null
	sex: Sex | ""
	diet: Diet | ""
	allergies: string
	limitation: string
	wetsuit: string
	/** Estatura en cm (si viene en pies y pulgadas, el formulario ya la convierte). */
	heightCm: number | null
	fin: string
	finSystem: ShoeSystem
	/** Talla de aletas convertida a talla mexicana de calzado (aprox.). */
	finMx: number | null
}

export interface ParticipantInfo {
	piId: string
	submittedAt: number
	locale: string
	participants: Participant[]
	comments: string
	/** Última vez que llegaron tallas por WhatsApp (el bot las anota). */
	sizesUpdatedAt?: number
}

export const MAX_PARTICIPANTS = 20

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "")

export function cleanParticipant(raw: unknown): Participant | null {
	if (!raw || typeof raw !== "object") return null
	const r = raw as Record<string, unknown>
	const ageNum = Number(r.age)
	const hNum = Number(r.heightCm)
	const p: Participant = {
		name: str(r.name, 80),
		age: r.age === "" || r.age === null || r.age === undefined || !Number.isFinite(ageNum) || ageNum < 0 || ageNum > 110 ? null : Math.round(ageNum),
		sex: (SEXES as readonly string[]).includes(String(r.sex)) ? (r.sex as Sex) : "",
		diet: (DIETS as readonly string[]).includes(String(r.diet)) ? (r.diet as Diet) : "",
		allergies: str(r.allergies, 300),
		limitation: str(r.limitation, 300),
		wetsuit: (WETSUIT_SIZES as readonly string[]).includes(String(r.wetsuit)) ? String(r.wetsuit) : "",
		heightCm: r.heightCm === "" || r.heightCm === null || r.heightCm === undefined || !Number.isFinite(hNum) || hNum < 40 || hNum > 230 ? null : Math.round(hNum),
		fin: str(r.fin, 8).replace(/[^0-9.,½]/g, ""),
		finSystem: (SHOE_SYSTEMS as readonly string[]).includes(String(r.finSystem)) ? (r.finSystem as ShoeSystem) : "mx",
		finMx: null,
	}
	p.finMx = finToMx(p.fin, p.finSystem, p.sex)
	const empty = !p.name && p.age === null && !p.sex && !p.diet && !p.allergies && !p.limitation && !p.wetsuit && p.heightCm === null && !p.fin
	return empty ? null : p
}

/** Limpia lo que manda el formulario. Devuelve null si no trae ningún dato útil. */
export function sanitizeInfo(raw: unknown, piId: string, locale: string): ParticipantInfo | null {
	if (!raw || typeof raw !== "object") return null
	const r = raw as Record<string, unknown>
	const list = Array.isArray(r.participants) ? r.participants.slice(0, MAX_PARTICIPANTS) : []
	const participants = list.map(cleanParticipant).filter((p): p is Participant => p !== null)
	const comments = str(r.comments, 600)
	if (!participants.length && !comments) return null
	return { piId, submittedAt: Date.now(), locale: str(locale, 5) || "es", participants, comments }
}

export async function saveParticipantInfo(info: ParticipantInfo): Promise<void> {
	await kv("HSET", "bk:info", info.piId, JSON.stringify(info))
}

export async function getParticipantInfo(piId: string): Promise<ParticipantInfo | null> {
	const raw = (await kv("HGET", "bk:info", piId)) as string | null
	if (!raw) return null
	try {
		return JSON.parse(raw) as ParticipantInfo
	} catch {
		return null
	}
}

export async function listParticipantInfo(): Promise<Record<string, ParticipantInfo>> {
	const raw = (await kv("HGETALL", "bk:info")) as string[] | null
	const out: Record<string, ParticipantInfo> = {}
	if (Array.isArray(raw))
		for (let i = 0; i + 1 < raw.length; i += 2) {
			try {
				out[raw[i]] = JSON.parse(raw[i + 1]) as ParticipantInfo
			} catch {
				/* renglón dañado: se ignora */
			}
		}
	return out
}

/** El id del PaymentIntent sale del client secret (`pi_xxx_secret_yyy`). */
export function piIdFromClientSecret(cs: string): string | null {
	const m = /^(pi_[A-Za-z0-9]+)_secret_[A-Za-z0-9]+$/.exec(cs.trim())
	return m ? m[1] : null
}

/** Etiquetas en español para el panel. */
export const DIET_LABEL_ES: Record<Diet, string> = {
	todo: "Come de todo",
	"sin-pescado": "No come pescado ni mariscos",
	pescetariano: "Pescetariano (no carne, sí pescado)",
	vegetariano: "Vegetariano",
	vegano: "Vegano",
}
export const SEX_LABEL_ES: Record<Sex, string> = { mujer: "Mujer", hombre: "Hombre" }
/**
 * Talla de calzado → talla mexicana (aprox., redondeada a medio número).
 * EE. UU.: hombre +18, mujer +17 (US 9 hombre ≈ MX 27). Europa: MX ≈ EU × 2/3 − 1 (EU 42 ≈ MX 27).
 */
export function finToMx(fin: string, system: ShoeSystem, sex: Sex | ""): number | null {
	const n = Number(fin.replace(",", ".").replace("½", ".5"))
	if (!fin || !Number.isFinite(n) || n <= 0) return null
	const mx = system === "mx" ? n : system === "us" ? n + (sex === "mujer" ? 17 : 18) : (n * 2) / 3 - 1
	const r = Math.round(mx * 2) / 2
	return r >= 10 && r <= 35 ? r : null
}

/** Tallas de neopreno como se dicen en México. */
export const WETSUIT_MX: Record<string, string> = { nino: "Infantil", XS: "ECH (XS)", S: "CH (S)", M: "M", L: "G (L)", XL: "EG (XL)", XXL: "2EG (XXL)" }

export const SHOE_LABEL: Record<ShoeSystem, string> = { mx: "MX", us: "US", eu: "EU" }
export const WETSUIT_LABEL_ES: Record<string, string> = { nino: "Infantil" }

/** ¿A esta persona le falta talla de neopreno (o estatura) o de aletas? */
export function missingSizes(p: Participant): { wetsuit: boolean; fin: boolean } {
	return { wetsuit: !p.wetsuit && p.heightCm === null, fin: !p.fin }
}
export const hasMissingSizes = (p: Participant) => {
	const m = missingSizes(p)
	return m.wetsuit || m.fin
}

/** Referencia corta del pago para que el cliente mande tallas por WhatsApp. */
export const infoRef = (piId: string) => piId.slice(-8).toUpperCase()

export async function findInfoByRef(ref: string): Promise<ParticipantInfo | null> {
	const want = ref.replace(/[^A-Za-z0-9]/g, "").slice(-8).toLowerCase()
	if (want.length < 6) return null
	const all = await listParticipantInfo()
	const hits = Object.values(all).filter((i) => i.piId.slice(-8).toLowerCase() === want)
	return hits.length === 1 ? hits[0] : null
}

/** Talla de neopreno como la diga el cliente (CH, G, small, niño…) → XS…XXL / nino. */
export function normalizeWetsuit(raw: string): string {
	const t = raw.trim().toUpperCase().replace(/[().\s-]/g, "")
	if (!t) return ""
	if (/^(NI[NÑ]O|NINA|NIÑA|INFANTIL|KIDS?|CHILD)/.test(t)) return "nino"
	const map: Record<string, string> = { XS: "XS", ECH: "XS", EXTRACHICA: "XS", S: "S", CH: "S", CHICA: "S", SMALL: "S", M: "M", MEDIANA: "M", MEDIUM: "M", L: "L", G: "L", GRANDE: "L", LARGE: "L", XL: "XL", EG: "XL", EXTRAGRANDE: "XL", XXL: "XXL", "2XL": "XXL", "2EG": "XXL", XXG: "XXL" }
	return map[t] ?? ""
}

export interface SizeUpdate {
	numero?: number
	nombre?: string
	sexo?: string
	neopreno?: string
	estatura_cm?: number | null
	aletas?: string
	sistema_aletas?: string
}

/**
 * Mete las tallas que llegaron por WhatsApp en los datos del grupo: busca a la
 * persona por número o por nombre; si no aparece, la agrega. Solo toca tallas,
 * estatura y sexo (y el nombre si estaba vacío).
 */
export function mergeSizes(info: ParticipantInfo, updates: SizeUpdate[]): { info: ParticipantInfo; changed: number } {
	const list = info.participants.map((p) => ({ ...p }))
	let changed = 0
	for (const u of updates.slice(0, MAX_PARTICIPANTS)) {
		const name = (u.nombre ?? "").trim().toLowerCase()
		let idx = u.numero && u.numero >= 1 && u.numero <= list.length ? u.numero - 1 : -1
		if (idx < 0 && name) idx = list.findIndex((p) => p.name && (p.name.toLowerCase().includes(name) || name.includes(p.name.toLowerCase())))
		if (idx < 0) idx = list.findIndex((p) => !p.name && hasMissingSizes(p))
		const base: Record<string, unknown> = idx >= 0 ? { ...list[idx] } : { name: u.nombre ?? "" }
		if (idx >= 0 && !list[idx].name && u.nombre) base.name = u.nombre
		const wetsuit = u.neopreno ? normalizeWetsuit(u.neopreno) : ""
		if (wetsuit) base.wetsuit = wetsuit
		if (u.estatura_cm) base.heightCm = u.estatura_cm
		if (u.sexo && (SEXES as readonly string[]).includes(u.sexo)) base.sex = u.sexo
		if (u.aletas) {
			base.fin = u.aletas
			base.finSystem = (SHOE_SYSTEMS as readonly string[]).includes(String(u.sistema_aletas)) ? u.sistema_aletas : "mx"
		}
		const clean = cleanParticipant(base)
		if (!clean) continue
		if (idx >= 0) list[idx] = clean
		else if (list.length < MAX_PARTICIPANTS) list.push(clean)
		else continue
		changed++
	}
	return { info: { ...info, participants: list, sizesUpdatedAt: Date.now() }, changed }
}

/** Una línea por persona, en medidas mexicanas (para avisos al equipo). */
export function sizesLineMx(p: Participant, i: number): string {
	const parts = [
		p.name || `Persona ${i + 1}`,
		p.sex ? SEX_LABEL_ES[p.sex] : "",
		p.age !== null ? `${p.age} años` : "",
		p.heightCm ? `${p.heightCm} cm` : "",
		p.wetsuit ? `neopreno ${WETSUIT_MX[p.wetsuit] ?? p.wetsuit}` : p.heightCm ? "neopreno por estatura" : "neopreno pendiente",
		p.finMx ? `aletas ${p.finMx} MX` : p.fin ? `aletas ${p.fin} ${SHOE_LABEL[p.finSystem]}` : "aletas pendientes",
	]
	return `${i + 1}. ${parts.filter(Boolean).join(" · ")}`
}
