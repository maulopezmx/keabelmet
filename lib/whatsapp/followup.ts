import Anthropic from "@anthropic-ai/sdk"
import { listBookings, type Booking } from "@/lib/bookings"
import { notifyOwnerText } from "@/lib/whatsapp/notify"
import { sendText } from "@/lib/whatsapp/send"
import {
	appendMessage,
	getMessages,
	getSettings,
	listConversations,
	rememberSent,
	updateConversation,
	type Conversation,
	type FollowUpMode,
	type WaMessage,
} from "@/lib/whatsapp/store"
import { SITE_URL } from "@/lib/email"

/**
 * Seguimiento de cotizaciones del bot de WhatsApp.
 *
 * Corre dos veces al día (cron). Busca chats donde el bot cotizó o mandó link
 * de pago, el cliente dejó de contestar y no hay pago registrado. Si siguen
 * dentro de la ventana de 24 h de WhatsApp, Claude redacta UN recordatorio
 * amable en el idioma del cliente (o decide no escribir si el chat ya se
 * cerró). Los que ya salieron de la ventana se le avisan al equipo por correo
 * para que les escriba desde la app.
 *
 * Modo (wa:settings.followUpMode): "off", "preview" (solo correo al equipo con
 * lo que se enviaría) u "on" (le escribe al cliente).
 */

const HOUR = 3600 * 1000
/** Silencio mínimo del cliente antes de escribirle (no ser insistentes). */
const MIN_SILENCE = 5 * HOUR
/** Margen antes de que cierre la ventana de 24 h de WhatsApp. */
const MAX_SILENCE = 23.5 * HOUR
/** La cotización o el link tienen que ser recientes. */
const QUOTE_MAX_AGE = 72 * HOUR
/** Los links de pago del bot vencen a los 7 días. */
const LINK_TTL = 7 * 24 * HOUR
/** Chats fríos (ventana cerrada) que se le reportan al equipo. */
const COLD_MAX_AGE = 4 * 24 * HOUR

const MODEL = "claude-opus-5-5"

const LINK_NOTE = /Link de (anticipo|pago completo) enviado \((https?:\/\/[^\s)]+)\)/
const PRICE_RE = /\$\s?\d[\d,.]*\s*(MXN|pesos)?|\bMXN\b/i

export interface QuoteSignal {
	quoteAt: number
	linkUrl?: string
	linkAt?: number
}

/** Última cotización o link de pago del bot en la conversación. */
export function lastQuoteSignal(msgs: WaMessage[]): QuoteSignal | null {
	let quoteAt = 0
	let linkUrl: string | undefined
	let linkAt: number | undefined
	for (const m of msgs) {
		if (m.by !== "bot") continue
		const link = m.note?.match(LINK_NOTE)
		if (link) {
			linkUrl = link[2]
			linkAt = m.at
			quoteAt = Math.max(quoteAt, m.at)
		} else if (m.text && PRICE_RE.test(m.text)) quoteAt = Math.max(quoteAt, m.at)
	}
	return quoteAt ? { quoteAt, linkUrl, linkAt } : null
}

const digits = (s: string) => s.replace(/\D/g, "")
const norm = (s: string) =>
	s
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase()
		.replace(/[^a-z\s]/g, " ")
		.split(/\s+/)
		.filter((w) => w.length >= 3)

/** ¿Hay una reserva pagada de este cliente desde la cotización? (teléfono o nombre). Ante la duda, sí. */
export function looksPaid(conv: Conversation, since: number, bookings: Booking[]): boolean {
	const tel = digits(conv.phone).slice(-10)
	const words = norm(conv.name ?? "")
	return bookings.some((b) => {
		if (b.createdAt < since - 24 * HOUR) return false
		if (tel.length >= 8 && digits(b.phone ?? "").slice(-10) === tel) return true
		if (!words.length) return false
		const bw = new Set(norm(b.name ?? ""))
		return words.every((w) => bw.has(w))
	})
}

export type Candidate = { conv: Conversation; msgs: WaMessage[]; signal: QuoteSignal; kind: "window" | "cold" }

/** Clasifica una conversación: dentro de la ventana para recordatorio, fría para avisar al equipo, o nada. */
export function classify(conv: Conversation, msgs: WaMessage[], bookings: Booking[], now: number): Candidate | null {
	if (conv.needsHuman || (conv.pausedUntil ?? 0) > now) return null
	if (conv.lastBy !== "bot" || !conv.lastCustomerAt) return null
	const signal = lastQuoteSignal(msgs)
	if (!signal || now - signal.quoteAt > QUOTE_MAX_AGE + 24 * HOUR) return null
	if (signal.quoteAt < conv.lastCustomerAt - 24 * HOUR) return null
	if (looksPaid(conv, signal.quoteAt, bookings)) return null
	const silence = now - conv.lastCustomerAt
	if (silence >= MIN_SILENCE && silence <= MAX_SILENCE && now - signal.quoteAt <= QUOTE_MAX_AGE) {
		if ((conv.followUpAt ?? 0) > conv.lastCustomerAt) return null
		return { conv, msgs, signal, kind: "window" }
	}
	if (silence > 24 * HOUR && silence <= COLD_MAX_AGE) {
		if ((conv.coldNotifiedAt ?? 0) > conv.lastCustomerAt) return null
		return { conv, msgs, signal, kind: "cold" }
	}
	return null
}

const WRITER_SYSTEM = `Eres el asistente de WhatsApp de Keabelmet Expeditions (safaris marinos, snorkel y buceo en La Paz y La Ventana, Baja California Sur). Te paso una conversación donde ya cotizaste o mandaste link de pago y el cliente dejó de contestar. Decide si conviene mandar UN recordatorio y, si sí, escríbelo.

Reglas del mensaje:
- En el mismo idioma que usa el cliente. Cálido, breve (máximo 3 frases cortas), sin presionar. Un emoji como mucho.
- Saluda por su nombre si lo sabes.
- No inventes ni cambies precios, fechas, disponibilidad ni descuentos. No repitas la cotización completa.
- Si hay link de pago vigente, dile que sigue activo y vuelve a poner el link tal cual. Si no hay link, ofrécele mandárselo o resolver dudas, y pide solo lo que falte (fechas, nombre para la reserva).
- Nunca prometas ver animales. No digas "ir por" ni "ir a por" un animal; si los mencionas, que "se dejen ver".
- No digas que es un mensaje automático ni que es un recordatorio programado.

No mandes nada (send=false) si: el cliente ya dijo que no, que lo pensará y escribe después en una fecha concreta, que reservó con otro operador, que ya pagó, si la conversación quedó cerrada con un agradecimiento o despedida, si el cliente se molestó, o si la conversación no era para reservar.`

const WRITER_TOOL: Anthropic.Tool = {
	name: "decidir_seguimiento",
	description: "Decide si mandar un recordatorio y su texto.",
	input_schema: {
		type: "object",
		properties: {
			send: { type: "boolean", description: "true si conviene mandar el recordatorio" },
			reason: { type: "string", description: "Por qué (en español, una frase)" },
			text: { type: "string", description: "El mensaje para el cliente (vacío si send=false)" },
		},
		required: ["send", "reason", "text"],
	},
}

function transcript(msgs: WaMessage[]): string {
	return msgs
		.map((m) => {
			const when = new Intl.DateTimeFormat("es-MX", { timeZone: "America/Mazatlan", dateStyle: "short", timeStyle: "short" }).format(new Date(m.at))
			if (m.note) return `[${when}] (nota interna) ${m.note}`
			const who = m.by === "customer" ? "Cliente" : m.by === "bot" ? "Keabelmet (bot)" : "Keabelmet (equipo)"
			return `[${when}] ${who}: ${m.text}`
		})
		.join("\n")
}

let client: Anthropic | null = null

export async function writeFollowUp(c: Candidate, now: number): Promise<{ send: boolean; reason: string; text: string }> {
	const linkActive = c.signal.linkUrl && c.signal.linkAt && now - c.signal.linkAt < LINK_TTL
	const context = [
		`Cliente: ${c.conv.name || "sin nombre"}.`,
		linkActive ? `Link de pago vigente: ${c.signal.linkUrl}` : "No hay link de pago vigente.",
		`Hoy: ${new Intl.DateTimeFormat("es-MX", { timeZone: "America/Mazatlan", dateStyle: "full" }).format(new Date(now))}.`,
	].join("\n")
	client ??= new Anthropic()
	const res = await client.messages.create({
		model: MODEL,
		max_tokens: 1500,
		system: WRITER_SYSTEM,
		tools: [WRITER_TOOL],
		tool_choice: { type: "tool", name: WRITER_TOOL.name },
		messages: [{ role: "user", content: `${context}\n\nConversación:\n${transcript(c.msgs.slice(-30))}` }],
	})
	const block = res.content.find((b): b is Anthropic.ToolUseBlock => b.type === "tool_use")
	const input = (block?.input ?? {}) as { send?: unknown; reason?: unknown; text?: unknown }
	const text = typeof input.text === "string" ? input.text.trim() : ""
	return { send: input.send === true && text.length > 0, reason: String(input.reason ?? ""), text }
}

export interface FollowUpReport {
	mode: FollowUpMode
	checked: number
	sent: { phone: string; name?: string; text: string }[]
	previewed: { phone: string; name?: string; text: string }[]
	skipped: { phone: string; name?: string; reason: string }[]
	cold: { phone: string; name?: string; link?: string }[]
	errors: string[]
}

export async function runFollowUps(now = Date.now()): Promise<FollowUpReport> {
	const settings = await getSettings()
	const mode: FollowUpMode = settings.followUpMode ?? "preview"
	const report: FollowUpReport = { mode, checked: 0, sent: [], previewed: [], skipped: [], cold: [], errors: [] }
	if (mode === "off" || !settings.botEnabled) return report

	const [convs, bookings] = await Promise.all([listConversations(200), listBookings()])
	const recent = convs.filter((c) => c.lastCustomerAt && now - c.lastCustomerAt <= COLD_MAX_AGE)
	for (const conv of recent) {
		report.checked++
		try {
			const msgs = await getMessages(conv.phone, 40)
			const cand = classify(conv, msgs, bookings, now)
			if (!cand) continue
			const who = { phone: conv.phone, name: conv.name }
			if (cand.kind === "cold") {
				report.cold.push({ ...who, link: cand.signal.linkUrl })
				await updateConversation(conv.phone, { coldNotifiedAt: now })
				continue
			}
			const draft = await writeFollowUp(cand, now)
			if (!draft.send) {
				report.skipped.push({ ...who, reason: draft.reason })
				await updateConversation(conv.phone, { followUpAt: now })
				continue
			}
			if (mode === "preview") {
				report.previewed.push({ ...who, text: draft.text })
				await updateConversation(conv.phone, { followUpAt: now })
				continue
			}
			const ids = await sendText(conv.phone, draft.text)
			await Promise.all(ids.map((id) => rememberSent(id)))
			await appendMessage(conv.phone, { id: ids[0] ?? `followup-${now}`, by: "bot", text: draft.text, at: Date.now() })
			await appendMessage(conv.phone, { id: `note-followup-${now}`, by: "bot", text: "", at: Date.now(), note: "Recordatorio de cotización enviado (seguimiento automático)" })
			await updateConversation(conv.phone, { followUpAt: now })
			report.sent.push({ ...who, text: draft.text })
		} catch (err) {
			report.errors.push(`${conv.phone}: ${err instanceof Error ? err.message : "error"}`)
		}
	}

	await emailReport(report)
	return report
}

async function emailReport(r: FollowUpReport): Promise<void> {
	if (!r.sent.length && !r.previewed.length && !r.cold.length && !r.errors.length) return
	const tag = (p: { phone: string; name?: string }) => `${p.name ? `${p.name} · ` : ""}+${p.phone}`
	const parts: string[] = []
	if (r.previewed.length) {
		parts.push(
			`VISTA PREVIA (no se envió nada). Esto es lo que el bot les escribiría:\n\n` +
				r.previewed.map((p) => `• ${tag(p)}\n${p.text}\n${SITE_URL}/panel-whatsapp?c=${p.phone}`).join("\n\n") +
				`\n\nSi te gustan, enciende el seguimiento en el panel de WhatsApp.`,
		)
	}
	if (r.sent.length) parts.push(`Recordatorios enviados:\n\n` + r.sent.map((p) => `• ${tag(p)}\n${p.text}`).join("\n\n"))
	if (r.cold.length) {
		parts.push(
			`Ya pasaron más de 24 h sin respuesta y sin pago (WhatsApp ya no deja que el bot les escriba; escríbeles desde la app si quieres):\n\n` +
				r.cold.map((p) => `• ${tag(p)}${p.link ? ` · link: ${p.link}` : ""}\n  https://wa.me/${p.phone}`).join("\n"),
		)
	}
	if (r.skipped.length) parts.push(`No se les escribió:\n` + r.skipped.map((p) => `• ${tag(p)}: ${p.reason}`).join("\n"))
	if (r.errors.length) parts.push(`Errores:\n` + r.errors.join("\n"))
	const n = r.sent.length + r.previewed.length
	await notifyOwnerText(`📬 Seguimiento de cotizaciones${n ? ` · ${n} ${r.mode === "preview" ? "en vista previa" : "enviados"}` : ""}${r.cold.length ? ` · ${r.cold.length} por escribir` : ""}`, parts.join("\n\n———\n\n"))
}
