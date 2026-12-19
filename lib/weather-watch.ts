import { Resend } from "resend"
import { experiences } from "@/constants/experiences"
import { listBookings, type Booking } from "@/lib/bookings"
import { FROM, SITE_URL } from "@/lib/email"
import { kvPipeline } from "@/lib/kv"
import { closureFor, PORT_BLOCK_DAYS, portZoneFor } from "@/lib/whatsapp/ports"
import { notifyOwnerText } from "@/lib/whatsapp/notify"
import { sendText } from "@/lib/whatsapp/send"
import { appendMessage, getSettings, listConversations, rememberSent, type Conversation, type Settings } from "@/lib/whatsapp/store"
import { forecastFor, SPOTS, type DayForecast } from "@/lib/whatsapp/weather"

/**
 * Vigilancia del clima para reservas ya pagadas.
 *
 * Corre dos veces al día (cron). Para cada reserva activa de mañana a
 * WATCH_DAYS días, revisa el pronóstico de su zona y los cierres de puerto del
 * panel. Si pinta como para que Capitanía cierre (o ya hay cierre marcado), le
 * escribe al cliente UNA vez con dos opciones: cambiar de fecha sin costo (con
 * los días que mejor se ven) o esperar a que confirmemos un día antes, con
 * reembolso del 100 % si no se sale. Si luego el pronóstico mejora, le manda
 * la buena noticia.
 *
 * Canales: WhatsApp si el cliente escribió en las últimas ~23 h (regla de
 * Meta), y correo si la reserva lo tiene. Al equipo siempre le llega un
 * resumen con el texto listo y un link de WhatsApp para mandarlo con un toque
 * a quien no se pudo escribir directo.
 *
 * Modo (wa:settings.weatherWatchMode): "off", "preview" (solo correo al
 * equipo, no se le escribe a nadie) u "on". Sin valor = "preview".
 */

export type WeatherWatchMode = "off" | "preview" | "on"

const DAY = 24 * 3600 * 1000
const TZ = "America/Mazatlan"
/** Hasta cuántos días adelante se vigila (más allá el pronóstico no es confiable). */
export const WATCH_DAYS = 5
/** Buenas noticias solo si la salida es pronto (si no, puede volver a cambiar). */
const GOOD_NEWS_DAYS = 2
/** Días alrededor de la fecha original donde buscar alternativas. */
const ALT_RANGE = 4
/** Ventana de WhatsApp con margen. */
const WA_WINDOW = 23 * 3600 * 1000
/** Máximo de mensajes por reserva y fecha (aviso, buena noticia, nuevo aviso). */
const MAX_MESSAGES = 3

type Level = "riesgo" | "ok"
interface WatchState {
	level: Level
	at: number
	count: number
}

export interface RiskInfo {
	reason: "cierre-previsto" | "puerto-cerrado" | "pronostico"
	note?: string
	forecast?: DayForecast
}

export interface WatchItem {
	booking: Booking
	kind: "aviso" | "buena-noticia"
	risk?: RiskInfo
	alternatives: string[]
}

export interface WatchGroup {
	key: string
	name: string
	phone: string
	email: string
	locale: "es" | "en"
	items: WatchItem[]
	text: string
	conv?: Conversation
	channels: string[]
}

export interface WatchReport {
	mode: WeatherWatchMode
	checked: number
	groups: WatchGroup[]
	errors: string[]
}

const isoIn = (days: number, now: number) => new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(now + days * DAY))
const digits = (s: string) => (s ?? "").replace(/\D/g, "")
const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / DAY)
const stateKey = (b: Booking) => `wxwatch:${b.id}:${b.dateISO}`

/** Prefijos de países donde se habla español. */
const ES_PREFIXES = ["52", "34", "54", "56", "57", "58", "51", "53", "591", "593", "595", "598", "502", "503", "504", "505", "506", "507"]
export function localeForPhone(phone: string): "es" | "en" {
	const d = digits(phone)
	return ES_PREFIXES.some((p) => d.startsWith(p)) ? "es" : "en"
}

function activityName(slug: string, fallback: string, locale: "es" | "en"): string {
	const e = experiences.find((x) => x.slug === slug)
	return (locale === "en" ? e?.i18n.en?.title : e?.i18n.es.title) ?? fallback ?? slug
}

/** "domingo 20 de diciembre" / "Sunday December 20" (sin comas, para que se lean bien en listas). */
function fmtDate(iso: string, locale: "es" | "en"): string {
	const d = new Date(`${iso}T12:00:00Z`)
	const lang = locale === "es" ? "es-MX" : "en-US"
	const weekday = new Intl.DateTimeFormat(lang, { timeZone: "UTC", weekday: "long" }).format(d)
	const rest = new Intl.DateTimeFormat(lang, { timeZone: "UTC", day: "numeric", month: "long" }).format(d)
	return `${weekday} ${rest}`
}

function joinOr(list: string[], locale: "es" | "en"): string {
	if (list.length <= 1) return list[0] ?? ""
	return `${list.slice(0, -1).join(", ")} ${locale === "es" ? "o" : "or"} ${list[list.length - 1]}`
}

function firstName(name: string): string {
	return (name ?? "").trim().split(/\s+/)[0] ?? ""
}

/** ¿Hay riesgo de que no se salga esa fecha? */
export function riskFor(b: Booking, forecast: DayForecast | undefined, settings: Settings, today: string): RiskInfo | null {
	const zone = portZoneFor(b.activity)
	if (zone) {
		const planned = closureFor(settings.portClosures, zone.id, b.dateISO)
		if (planned) return { reason: "cierre-previsto", note: planned.note, forecast }
		const p = settings.ports?.[zone.id]
		if (p?.closed && daysBetween(today, b.dateISO) < PORT_BLOCK_DAYS) return { reason: "puerto-cerrado", note: p.note, forecast }
	}
	if (forecast?.outlook === "riesgoso") return { reason: "pronostico", forecast }
	return null
}

function windPhrase(f: DayForecast | undefined, locale: "es" | "en"): string {
	if (!f || f.windKn == null) return ""
	const g = f.gustKn != null ? (locale === "es" ? `, ráfagas de ${f.gustKn}` : `, gusts of ${f.gustKn}`) : ""
	const w = f.waveM != null && f.waveM >= 1 ? (locale === "es" ? ` y olas de ${f.waveM} m` : ` and ${f.waveM} m waves`) : ""
	return locale === "es" ? ` (viento de ${f.windKn} nudos${g}${w})` : ` (${f.windKn}-knot winds${g}${w})`
}

export function composeMessage(g: Pick<WatchGroup, "name" | "locale" | "items">): string {
	const es = g.locale === "es"
	const name = firstName(g.name)
	const avisos = g.items.filter((i) => i.kind === "aviso")
	const buenas = g.items.filter((i) => i.kind === "buena-noticia")
	const parts: string[] = []

	if (avisos.length) {
		parts.push(es ? `¡Hola${name ? ` ${name}` : ""}! 👋 Te escribe Mau de Keabelmet.` : `Hi${name ? ` ${name}` : ""}! 👋 Mau from Keabelmet here.`)
		const lines = avisos.map((i) => {
			const act = activityName(i.booking.activity, i.booking.activityLabel, g.locale)
			const date = fmtDate(i.booking.dateISO, g.locale)
			const closing =
				i.risk?.reason === "puerto-cerrado"
					? es
						? "Capitanía de Puerto cerró la navegación por el viento"
						: "the Port Authority has closed the harbor because of the wind"
					: es
						? "el pronóstico marca viento fuerte y es probable que Capitanía de Puerto cierre la navegación"
						: "the forecast shows strong wind and the Port Authority will likely close the harbor"
			return `• ${act}, ${date}: ${closing}${windPhrase(i.risk?.forecast, g.locale)}.`
		})
		parts.push(
			(es
				? "Estamos al pendiente del clima de tu salida y queremos avisarte con tiempo:"
				: "We keep an eye on the weather for your trip and want to give you a heads-up:") +
				"\n" +
				lines.join("\n"),
		)
		const alts = avisos
			.filter((i) => i.alternatives.length)
			.map((i) => {
				const days = joinOr(i.alternatives.map((d) => fmtDate(d, g.locale)), g.locale)
				return avisos.length > 1 ? `${activityName(i.booking.activity, i.booking.activityLabel, g.locale)}: ${days}` : days
			})
		parts.push(
			es
				? `Tienes dos opciones, la que más te acomode:\n1) Cambiar la fecha sin ningún costo.${alts.length ? ` Los días que mejor se ven son ${alts.join("; ")}.` : ""}\n2) Esperar: seguimos el pronóstico y te confirmamos un día antes. Si no se puede salir, te reprogramamos o te devolvemos el 100 %.`
				: `You have two options, whichever suits you best:\n1) Move to another date at no cost.${alts.length ? ` The days that look best are ${alts.join("; ")}.` : ""}\n2) Wait: we keep watching the forecast and confirm the day before. If we can't go out, we reschedule or give you a 100% refund.`,
		)
		parts.push(es ? "¿Qué prefieres? Aquí estamos para lo que necesites 🙌" : "What would you prefer? We're here for anything you need 🙌")
	}

	if (buenas.length) {
		const lines = buenas.map((i) => `${activityName(i.booking.activity, i.booking.activityLabel, g.locale)}, ${fmtDate(i.booking.dateISO, g.locale)}`)
		parts.push(
			es
				? `${avisos.length ? "Y una buena noticia: el" : `¡Buenas noticias${name ? `, ${name}` : ""}! El`} viento bajó en el pronóstico y ${lines.join(" y ")} ya se ve bien para salir. Te confirmamos los detalles un día antes 🌊`
				: `${avisos.length ? "And some good news:" : `Good news${name ? `, ${name}` : ""}!`} The wind has dropped in the forecast and ${lines.join(" and ")} now looks good to go. We'll confirm the details the day before 🌊`,
		)
	}
	return parts.join("\n\n")
}

async function readStates(bookings: Booking[]): Promise<Map<string, WatchState>> {
	const out = new Map<string, WatchState>()
	if (!bookings.length) return out
	const res = await kvPipeline(bookings.map((b) => ["GET", stateKey(b)]))
	res.forEach((r, i) => {
		if (typeof r !== "string") return
		try {
			out.set(stateKey(bookings[i]), JSON.parse(r) as WatchState)
		} catch {}
	})
	return out
}

/** Mejores días cerca de la fecha original: buen pronóstico y sin cierre. */
function alternativesFor(b: Booking, byDate: Map<string, DayForecast>, settings: Settings, tomorrow: string): string[] {
	const zone = portZoneFor(b.activity)
	const out: { d: string; dist: number }[] = []
	for (let k = -ALT_RANGE; k <= ALT_RANGE; k++) {
		if (!k) continue
		const d = new Date(Date.parse(`${b.dateISO}T12:00:00Z`) + k * DAY).toISOString().slice(0, 10)
		if (d < tomorrow) continue
		if (zone && closureFor(settings.portClosures, zone.id, d)) continue
		if (byDate.get(d)?.outlook !== "bueno") continue
		out.push({ d, dist: Math.abs(k) })
	}
	return out
		.sort((a, b) => a.dist - b.dist || a.d.localeCompare(b.d))
		.slice(0, 3)
		.map((x) => x.d)
		.sort()
}

/**
 * Revisa las reservas. Con dryRun no escribe a nadie ni guarda estado (para la
 * vista del panel); sin dryRun respeta el modo.
 */
export async function runWeatherWatch(opts: { dryRun?: boolean; now?: number } = {}): Promise<WatchReport> {
	const now = opts.now ?? Date.now()
	const settings = await getSettings()
	const mode: WeatherWatchMode = settings.weatherWatchMode ?? "preview"
	const report: WatchReport = { mode, checked: 0, groups: [], errors: [] }
	if (mode === "off" && !opts.dryRun) return report

	const today = isoIn(0, now)
	const tomorrow = isoIn(1, now)
	const last = isoIn(WATCH_DAYS, now)
	const bookings = (await listBookings()).filter(
		(b) => b.status !== "cancelled" && b.dateISO >= tomorrow && b.dateISO <= last && SPOTS[b.activity],
	)
	report.checked = bookings.length
	if (!bookings.length) return report

	// Pronóstico por actividad, incluyendo los días alrededor para proponer alternativas.
	const forecasts = new Map<string, Map<string, DayForecast>>()
	const maxAlt = isoIn(WATCH_DAYS + ALT_RANGE, now)
	for (const slug of [...new Set(bookings.map((b) => b.activity))]) {
		const dates: string[] = []
		for (let k = 1; isoIn(k, now) <= maxAlt; k++) dates.push(isoIn(k, now))
		const f = await forecastFor(slug, dates).catch(() => null)
		forecasts.set(slug, new Map((f ?? []).map((x) => [x.date, x])))
	}

	const states = await readStates(bookings)
	const items: WatchItem[] = []
	for (const b of bookings) {
		const byDate = forecasts.get(b.activity) ?? new Map()
		const risk = riskFor(b, byDate.get(b.dateISO), settings, today)
		const st = states.get(stateKey(b))
		if ((st?.count ?? 0) >= MAX_MESSAGES) continue
		if (risk && st?.level !== "riesgo") {
			items.push({ booking: b, kind: "aviso", risk, alternatives: alternativesFor(b, byDate, settings, tomorrow) })
		} else if (!risk && st?.level === "riesgo" && daysBetween(today, b.dateISO) <= GOOD_NEWS_DAYS && byDate.get(b.dateISO)?.outlook === "bueno") {
			items.push({ booking: b, kind: "buena-noticia", alternatives: [] })
		}
	}
	let pending = items
	if (mode === "preview" && !opts.dryRun) {
		// En vista previa no se toca el estado real (para que al encender sí se avise); solo se evita repetir el correo al equipo.
		const keys = items.map((it) => `wxwatch-preview:${it.booking.id}:${it.booking.dateISO}:${it.kind}`)
		const seen = await kvPipeline(keys.map((k) => ["GET", k]))
		pending = items.filter((_, i) => !seen[i])
		if (pending.length) await kvPipeline(keys.filter((_, i) => !seen[i]).map((k) => ["SET", k, "1", "EX", 12 * 24 * 3600]))
	}
	if (!pending.length) return report

	// Un mensaje por cliente.
	const convs = await listConversations(300).catch(() => [] as Conversation[])
	const groups = new Map<string, WatchGroup>()
	for (const it of pending) {
		const b = it.booking
		const tel = digits(b.phone).slice(-10)
		const key = tel.length >= 8 ? `t${tel}` : b.email ? `e${b.email.toLowerCase()}` : `n${b.name.toLowerCase()}`
		const g =
			groups.get(key) ??
			({
				key,
				name: b.name,
				phone: digits(b.phone),
				email: b.email ?? "",
				locale: localeForPhone(b.phone),
				items: [],
				text: "",
				conv: tel.length >= 8 ? convs.find((c) => digits(c.phone).slice(-10) === tel) : undefined,
				channels: [],
			} satisfies WatchGroup)
		if (!g.email && b.email) g.email = b.email
		// Una reserva puede venir en varios renglones (misma actividad y fecha): se menciona una sola vez.
		if (!g.items.some((x) => x.kind === it.kind && x.booking.activity === b.activity && x.booking.dateISO === b.dateISO)) g.items.push(it)
		groups.set(key, g)
	}

	for (const g of groups.values()) {
		g.items.sort((a, b) => a.booking.dateISO.localeCompare(b.booking.dateISO))
		g.text = composeMessage(g)
		report.groups.push(g)
		if (opts.dryRun || mode !== "on") continue

		const windowOpen = !!g.conv?.lastCustomerAt && now - g.conv.lastCustomerAt < WA_WINDOW
		if (windowOpen && g.conv) {
			try {
				const ids = await sendText(g.conv.phone, g.text)
				await Promise.all(ids.map((id) => rememberSent(id)))
				await appendMessage(g.conv.phone, { id: ids[0] ?? `wxwatch-${now}`, by: "bot", text: g.text, at: Date.now() })
				await appendMessage(g.conv.phone, { id: `note-wxwatch-${now}`, by: "bot", text: "", at: Date.now(), note: "Aviso de clima enviado (vigilancia automática)" })
				g.channels.push("WhatsApp")
			} catch (err) {
				report.errors.push(`WhatsApp ${g.name}: ${err instanceof Error ? err.message : "error"}`)
			}
		}
		if (g.email && /@/.test(g.email)) {
			const r = await sendWeatherEmail(g)
			if (r.ok) g.channels.push("correo")
			else report.errors.push(`Correo ${g.name}: ${r.error}`)
		}
	}

	if (!opts.dryRun) {
		// Guarda el estado de cada reserva avisada (aunque no se haya podido escribir: el equipo ya recibió el texto para mandarlo).
		const cmds = report.groups.flatMap((g) =>
			g.items.map((it) => {
				const prev = states.get(stateKey(it.booking))
				const st: WatchState = { level: it.kind === "aviso" ? "riesgo" : "ok", at: now, count: (prev?.count ?? 0) + 1 }
				return ["SET", stateKey(it.booking), JSON.stringify(st), "EX", 12 * 24 * 3600] as (string | number)[]
			}),
		)
		if (cmds.length && mode === "on") await kvPipeline(cmds).catch((err) => report.errors.push(`Redis: ${err instanceof Error ? err.message : "error"}`))
		await notifyOwnerText(ownerSubject(report), ownerBody(report))
	}
	return report
}

/** Clientes a los que no se les pudo mandar por WhatsApp (ventana de 24 h cerrada): el equipo se los manda. */
function needsManualWhatsApp(r: WatchReport): WatchGroup[] {
	return r.groups.filter((g) => !g.channels.includes("WhatsApp"))
}

function ownerSubject(r: WatchReport): string {
	const manual = r.mode === "on" ? needsManualWhatsApp(r).length : 0
	const tail = manual ? ` · ${manual} sin WhatsApp abierto: mándaselo tú` : ""
	const n = r.groups.reduce((s, g) => s + g.items.filter((i) => i.kind === "aviso").length, 0)
	const good = r.groups.reduce((s, g) => s + g.items.filter((i) => i.kind === "buena-noticia").length, 0)
	const pre = r.mode === "preview" ? "[Vista previa] " : ""
	if (n) return `${pre}🌬️ Clima: ${n} ${n === 1 ? "reserva" : "reservas"} con riesgo de cierre de puerto${tail}`
	return `${pre}🌤️ Clima: ${good} ${good === 1 ? "reserva" : "reservas"} ya se ve bien${tail}`
}

function ownerBody(r: WatchReport): string {
	const blocks = r.groups.map((g) => {
		const lines = g.items.map((i) => {
			const b = i.booking
			const f = i.risk?.forecast
			const why =
				i.kind === "buena-noticia"
					? "mejoró el pronóstico"
					: i.risk?.reason === "cierre-previsto"
						? `cierre previsto en el panel${i.risk.note ? ` (${i.risk.note})` : ""}`
						: i.risk?.reason === "puerto-cerrado"
							? "puerto marcado cerrado"
							: "pronóstico riesgoso"
			const wind = f?.windKn != null ? ` · ${f.windKn} kn${f.gustKn != null ? `, ráfagas ${f.gustKn}` : ""}${f.waveM != null ? `, ola ${f.waveM} m` : ""}` : ""
			return `  ${i.kind === "aviso" ? "⚠️" : "✅"} ${b.dateISO} · ${b.activityLabel || b.activity} · ${b.people} pers. — ${why}${wind}${i.alternatives.length ? ` · alternativas: ${i.alternatives.join(", ")}` : ""}`
		})
		const noWa = !g.channels.includes("WhatsApp")
		const sent =
			r.mode === "on"
				? `${g.channels.length ? `Enviado por ${g.channels.join(" y ")}.` : "No se le pudo escribir por ningún medio."}${noWa ? " 👉 Sin ventana de WhatsApp de 24 h: mándaselo tú por WhatsApp con el link de abajo." : ""}`
				: "Vista previa: no se le envió nada."
		const wa = g.phone ? `\nMandar por WhatsApp: https://wa.me/${g.phone}?text=${encodeURIComponent(g.text)}` : ""
		return `${g.name}${g.phone ? ` · +${g.phone}` : ""}${g.email ? ` · ${g.email}` : ""}\n${lines.join("\n")}\n${sent}${wa}\n\nMensaje (${g.locale}):\n${g.text}`
	})
	const head =
		r.mode === "preview"
			? "Vigilancia de clima en VISTA PREVIA: esto es lo que se le mandaría a cada cliente. Para que se envíe solo, enciéndela en el panel de WhatsApp (Estado de puertos)."
			: "Vigilancia de clima: avisos a clientes con reserva."
	const manual = r.mode === "on" ? needsManualWhatsApp(r) : []
	const manualHead = manual.length
		? `\n\n👉 Sin ventana de WhatsApp abierta (${manual.length}): mándales tú el mensaje desde la app con estos links:\n${manual
				.map((g) => `• ${g.name}${g.phone ? `: https://wa.me/${g.phone}?text=${encodeURIComponent(g.text)}` : " (sin teléfono)"}`)
				.join("\n")}`
		: ""
	return `${head}${manualHead}\n\n${blocks.join("\n\n────────\n\n")}${r.errors.length ? `\n\nErrores:\n${r.errors.join("\n")}` : ""}\n\nPanel de reservas: ${SITE_URL}/panel-reservas`
}

async function sendWeatherEmail(g: WatchGroup): Promise<{ ok: boolean; error?: string }> {
	const apiKey = process.env.RESEND_API_KEY
	if (!apiKey) return { ok: false, error: "RESEND_API_KEY no configurada" }
	const es = g.locale === "es"
	const aviso = g.items.some((i) => i.kind === "aviso")
	const subject = aviso
		? es
			? "🌬️ Aviso de clima para tu salida con Keabelmet"
			: "🌬️ Weather update for your Keabelmet trip"
		: es
			? "🌤️ Buenas noticias sobre el clima de tu salida"
			: "🌤️ Good news about the weather for your trip"
	const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
	const wa = `https://wa.me/526122347897?text=${encodeURIComponent(es ? `Hola, soy ${g.name}. Sobre el aviso de clima de mi reserva:` : `Hi, this is ${g.name}. About the weather update for my booking:`)}`
	const html = `<!doctype html><html><body style="margin:0;background:#0d222f;font-family:'Poppins',Segoe UI,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0d222f;padding:28px 16px"><tr><td align="center">
<table role="presentation" width="480" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;background:#0f2836;border:1px solid rgba(244,239,228,0.14);border-radius:20px">
<tr><td style="padding:24px 28px 0;text-align:center"><div style="color:#28c2a0;letter-spacing:0.22em;font-size:12px;font-weight:700">KEABELMET</div></td></tr>
<tr><td style="padding:14px 28px 4px"><div style="color:#f4efe4;font-size:14.5px;line-height:1.6;white-space:pre-wrap">${esc(g.text)}</div></td></tr>
<tr><td style="padding:18px 28px 26px" align="center"><a href="${wa}" style="display:inline-block;background:#28c2a0;color:#04121a;text-decoration:none;font-weight:700;font-size:15px;padding:14px 28px;border-radius:999px">${es ? "Responder por WhatsApp" : "Reply on WhatsApp"}</a></td></tr>
</table></td></tr></table></body></html>`
	try {
		const { error } = await new Resend(apiKey).emails.send({ from: FROM, to: [g.email], subject, html })
		return error ? { ok: false, error: error.message } : { ok: true }
	} catch (err) {
		return { ok: false, error: err instanceof Error ? err.message : "send_failed" }
	}
}

