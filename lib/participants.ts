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
}

export const MAX_PARTICIPANTS = 20

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "")

function cleanParticipant(raw: unknown): Participant | null {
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
