import Anthropic from "@anthropic-ai/sdk"
import { Resend } from "resend"
import { FROM, OWNER_EMAIL } from "@/lib/email"
import { kv, kvConfigured } from "@/lib/kv"

/**
 * Respuestas automáticas a las reseñas de Google (API oficial de Google Business Profile).
 *
 * - 4 y 5 estrellas: Claude escribe la respuesta y se publica sola.
 * - 3 estrellas o menos (o si la respuesta no pasa los filtros): NO se publica;
 *   le llega un correo al dueño con la reseña y una respuesta sugerida.
 *
 * Conexión: el dueño entra a /api/google-reviews/connect (con sesión del panel de
 * reservas) y autoriza su cuenta de Google; el refresh token queda en Redis y nunca
 * se muestra. Requiere GBP_CLIENT_ID y GBP_CLIENT_SECRET en Vercel y que Google
 * apruebe el acceso a la API del proyecto.
 */

export const GBP_SCOPE = "https://www.googleapis.com/auth/business.manage"
const REFRESH_KEY = "gr:refresh"
const LOCATION_KEY = "gr:location" // "accounts/123/locations/456"
const DONE_SET = "gr:done" // reseñas ya atendidas (respondidas o avisadas)
const MODEL = "claude-opus-5-5"
const MAX_PER_RUN = 15
export const REVIEWS_PANEL_URL = "https://www.google.com/local/business/3566609786475801687/customers/reviews?hl=es"

export function gbpConfigured(): boolean {
	return !!(process.env.GBP_CLIENT_ID && process.env.GBP_CLIENT_SECRET && kvConfigured())
}

export function gbpRedirectUri(origin: string): string {
	return `${origin}/api/google-reviews/callback`
}

export async function saveRefreshToken(token: string): Promise<void> {
	await kv("SET", REFRESH_KEY, token)
	await kv("DEL", LOCATION_KEY)
}

async function accessToken(): Promise<string> {
	const refresh = (await kv("GET", REFRESH_KEY)) as string | null
	if (!refresh) throw new Error("Google no está conectado (falta autorizar la cuenta)")
	const res = await fetch("https://oauth2.googleapis.com/token", {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({
			client_id: process.env.GBP_CLIENT_ID ?? "",
			client_secret: process.env.GBP_CLIENT_SECRET ?? "",
			refresh_token: refresh,
			grant_type: "refresh_token",
		}),
	})
	const j = (await res.json()) as { access_token?: string; error?: string; error_description?: string }
	if (!j.access_token) throw new Error(`Token de Google: ${j.error_description || j.error || res.status}`)
	return j.access_token
}

async function gget<T>(url: string, token: string): Promise<T> {
	const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
	const j = (await res.json()) as T & { error?: { message?: string } }
	if (!res.ok) throw new Error(`Google ${res.status}: ${j.error?.message ?? "error"}`)
	return j
}

/** Cuenta y ficha del negocio (se busca la primera vez y se guarda). */
async function locationName(token: string): Promise<string> {
	const cached = (await kv("GET", LOCATION_KEY)) as string | null
	if (cached) return cached
	const { accounts = [] } = await gget<{ accounts?: { name: string }[] }>("https://mybusinessaccountmanagement.googleapis.com/v1/accounts", token)
	for (const acc of accounts) {
		const { locations = [] } = await gget<{ locations?: { name: string; title?: string }[] }>(
			`https://mybusinessbusinessinformation.googleapis.com/v1/${acc.name}/locations?readMask=name,title&pageSize=100`,
			token,
		)
		const loc = locations.find((l) => /keabelmet/i.test(l.title ?? "")) ?? locations[0]
		if (loc) {
			const full = `${acc.name}/${loc.name}` // accounts/X/locations/Y
			await kv("SET", LOCATION_KEY, full)
			return full
		}
	}
	throw new Error("No encontré la ficha de Keabelmet en la cuenta de Google conectada")
}

interface Review {
	name: string
	reviewId: string
	reviewer?: { displayName?: string }
	starRating?: "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE" | "STAR_RATING_UNSPECIFIED"
	comment?: string
	createTime?: string
	reviewReply?: { comment?: string }
}

const STARS: Record<string, number> = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 }

/** Google mete "(Translated by Google)" + "(Original)": nos quedamos con el original. */
function originalText(comment = ""): string {
	const m = comment.split(/\(Original\)\s*/)
	return (m.length > 1 ? m[m.length - 1] : comment).replace(/\(Translated by Google\)[\s\S]*$/, "").trim()
}

const SYSTEM = `Respondes reseñas de Google de Keabelmet Expeditions, operador de ecoturismo marino en La Paz y La Ventana, Baja California Sur (safaris, Sardine Run en Bahía Magdalena, tiburón ballena, lobos marinos en Espíritu Santo, buceo). Escribes como el equipo ("nosotros"); la respuesta aparece bajo el nombre del negocio, así que no se firma.

Reglas:
- Responde en el mismo idioma de la reseña (si está en catalán, en catalán; en inglés, en inglés). Si no tiene texto, en español.
- 1 a 3 frases, cálidas y naturales, como las escribiría una persona. Sin sonar a plantilla.
- Usa el nombre de pila de la persona si es claro.
- Menciona algo concreto que la persona escribió (actividad, lugar, guía, animal). No inventes nada que no esté en la reseña: ni animales, ni nombres, ni fechas, ni detalles.
- No prometas nada (descuentos, regalos, reembolsos, "le pasaremos el mensaje a…"), no ofrezcas incentivos y no pidas nada.
- Nunca escribas frases que suenen a perseguir o buscar animales ("ir por las orcas", "a por las ballenas", "volver a buscarlas", "go after", "chase"). Si hace falta, di que ojalá "se dejen ver".
- Sin hashtags, sin links, sin teléfonos. Como mucho un emoji.
- Devuelve solo el texto de la respuesta.

Ejemplos de respuestas aprobadas por el dueño:
- "¡Gracias, Paula! Fue un gusto organizarlo de un día para otro y que el safari en Mag Bay desde Puerto Chale saliera tan increíble. ¡Un 10 para vosotros también! Ojalá volvamos a coincidir en el mar. 😊"
- "Thank you, Annelo! Marlins, pilot whales and humpbacks in one day at Mag Bay — what a lucky day! Thanks for the kind words for Lupe and Mau. We'd love to see you again!"
- "¡Gracias, Bernardo! Las orcas no salieron, pero cuatro ballenas azules no se ven todos los días. ¡Aquí los esperamos para la próxima salida!"`

const BANNED = /\b(ir|vamos|volver a ir|a) por (las|los|el|la) (orcas?|ballenas?|tiburon(es)?|tiburón|delfines?|lobos?|marlin(es)?|animales?)\b|buscarl[ao]s\b|perseguir|\bchase\b|\bgo after\b|https?:\/\/|#\w/i

let client: Anthropic | null = null
async function draftReply(name: string, stars: number, text: string): Promise<string> {
	client ??= new Anthropic()
	const msg = await client.messages.create({
		model: MODEL,
		max_tokens: 400,
		system: SYSTEM,
		messages: [{ role: "user", content: `Reseña de ${name || "(sin nombre)"} · ${stars} estrellas:\n${text || "(sin texto)"}` }],
	})
	return msg.content
		.filter((b): b is Anthropic.TextBlock => b.type === "text")
		.map((b) => b.text)
		.join("")
		.trim()
		.replace(/^["“]|["”]$/g, "")
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string)

async function alertOwner(name: string, stars: number, text: string, suggestion: string, reason: string): Promise<void> {
	const apiKey = process.env.RESEND_API_KEY
	if (!apiKey) return
	const html = `<div style="font-family:system-ui,sans-serif;max-width:560px">
<p><b>${esc(name || "Alguien")}</b> dejó una reseña de <b>${"★".repeat(stars)}${"☆".repeat(5 - stars)}</b> en Google. ${esc(reason)}</p>
<blockquote style="margin:0;padding:10px 14px;background:#f4f7f8;border-radius:8px;white-space:pre-wrap">${esc(text || "(sin texto)")}</blockquote>
<p style="margin-top:16px"><b>Respuesta sugerida</b> (no se publicó):</p>
<blockquote style="margin:0;padding:10px 14px;background:#eefaf6;border-radius:8px;white-space:pre-wrap">${esc(suggestion || "(sin sugerencia)")}</blockquote>
<p><a href="${REVIEWS_PANEL_URL}">Abrir las reseñas en Google</a></p>
</div>`
	await new Resend(apiKey).emails.send({ from: FROM, to: OWNER_EMAIL.split(",").map((s) => s.trim()), subject: `⚠️ Reseña de ${stars}★ en Google · ${name || "sin nombre"}`, html })
}

export interface ReviewRunResult {
	checked: number
	replied: { name: string; stars: number; reply: string }[]
	flagged: { name: string; stars: number; reason: string }[]
	errors: string[]
	skipped?: string
}

export async function runGoogleReviews(opts: { dryRun?: boolean } = {}): Promise<ReviewRunResult> {
	const out: ReviewRunResult = { checked: 0, replied: [], flagged: [], errors: [] }
	if (!gbpConfigured()) return { ...out, skipped: "faltan GBP_CLIENT_ID / GBP_CLIENT_SECRET" }
	if (!process.env.ANTHROPIC_API_KEY) return { ...out, skipped: "falta ANTHROPIC_API_KEY" }
	if (!(await kv("GET", REFRESH_KEY))) return { ...out, skipped: "Google no está conectado todavía" }

	const token = await accessToken()
	const loc = await locationName(token)
	const { reviews = [] } = await gget<{ reviews?: Review[] }>(`https://mybusiness.googleapis.com/v4/${loc}/reviews?pageSize=50&orderBy=updateTime%20desc`, token)

	let handled = 0
	for (const r of reviews) {
		if (handled >= MAX_PER_RUN) break
		if (r.reviewReply?.comment) continue
		if (Number(await kv("SISMEMBER", DONE_SET, r.reviewId)) === 1) continue
		out.checked++
		const name = (r.reviewer?.displayName ?? "").trim()
		const stars = STARS[r.starRating ?? ""] ?? 0
		const text = originalText(r.comment)
		try {
			const reply = await draftReply(name, stars, text)
			const bad = !reply || reply.length > 700 || BANNED.test(reply)
			if (stars >= 4 && !bad) {
				if (!opts.dryRun) {
					const res = await fetch(`https://mybusiness.googleapis.com/v4/${r.name}/reply`, {
						method: "PUT",
						headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
						body: JSON.stringify({ comment: reply }),
					})
					if (!res.ok) throw new Error(`publicar respuesta: ${res.status} ${(await res.text()).slice(0, 200)}`)
					await kv("SADD", DONE_SET, r.reviewId)
				}
				out.replied.push({ name, stars, reply })
			} else {
				const reason = stars >= 4 ? "La respuesta automática no pasó los filtros; revísala tú." : "Las reseñas de 3 estrellas o menos las contestas tú."
				if (!opts.dryRun) {
					await alertOwner(name, stars, text, reply, reason)
					await kv("SADD", DONE_SET, r.reviewId)
				}
				out.flagged.push({ name, stars, reason })
			}
			handled++
		} catch (err) {
			out.errors.push(`${name || r.reviewId}: ${err instanceof Error ? err.message : "error"}`)
		}
	}
	return out
}
