import { Resend } from "resend"
import { activityLabel, bookingPending, listBookings, type Booking } from "@/lib/bookings"
import { FROM, OWNER_EMAIL, SITE_URL } from "@/lib/email"
import { listParticipantInfo, type ParticipantInfo } from "@/lib/participants"
import { listConversations, storeConfigured, type Conversation } from "@/lib/whatsapp/store"
import { forecastFor, type DayForecast } from "@/lib/whatsapp/weather"

/**
 * Resumen diario para el equipo (7 p. m. en La Paz): salidas de mañana con su
 * logística, lo que viene en la semana, chats de WhatsApp que esperan a una
 * persona, costos por capturar y cobros pendientes.
 */

const TZ = "America/Mazatlan"
const DAY = 24 * 3600 * 1000

export function isoIn(days: number, now = Date.now()): string {
	return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(now + days * DAY))
}

function prettyDate(iso: string): string {
	const [y, m, d] = iso.split("-").map(Number)
	return new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(Date.UTC(y, m - 1, d)))
}

const mxn = (n: number) => `$${Math.round(n).toLocaleString("es-MX")}`
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
const label = (b: Booking) => b.activityLabel || activityLabel(b.activity)

export interface DailyBrief {
	tomorrowISO: string
	tomorrow: Booking[]
	week: { dateISO: string; items: Booking[] }[]
	weather: Record<string, DayForecast | null>
	waiting: Conversation[]
	missingCost: Booking[]
	pending: Booking[]
	sizes: Record<string, { got: number; of: number } | undefined>
}

export function buildBrief(bookings: Booking[], convs: Conversation[], info: Record<string, ParticipantInfo>, now = Date.now()): Omit<DailyBrief, "weather"> {
	const active = bookings.filter((b) => b.status === "active")
	const today = isoIn(0, now)
	const tomorrowISO = isoIn(1, now)
	const tomorrow = active.filter((b) => b.dateISO === tomorrowISO).sort((a, b) => a.activity.localeCompare(b.activity))
	const week: DailyBrief["week"] = []
	for (let i = 2; i <= 7; i++) {
		const d = isoIn(i, now)
		const items = active.filter((b) => b.dateISO === d)
		if (items.length) week.push({ dateISO: d, items })
	}
	const from = isoIn(-21, now)
	const missingCost = active
		.filter((b) => b.dateISO >= from && b.dateISO <= today && b.activity !== "otro" && (b.cost === null || b.cost === undefined))
		.sort((a, b) => a.dateISO.localeCompare(b.dateISO))
	const until = isoIn(7, now)
	const pending = active.filter((b) => b.dateISO >= today && b.dateISO <= until && bookingPending(b) > 0).sort((a, b) => a.dateISO.localeCompare(b.dateISO))
	const waiting = convs.filter((c) => c.needsHuman)
	const sizes: DailyBrief["sizes"] = {}
	for (const b of tomorrow) {
		const i = b.piId ? info[b.piId] : undefined
		sizes[b.id] = i ? { got: i.participants.length, of: b.people } : undefined
	}
	return { tomorrowISO, tomorrow, week, waiting, missingCost, pending, sizes }
}

export async function collectBrief(now = Date.now()): Promise<DailyBrief> {
	const [bookings, convs, info] = await Promise.all([
		listBookings(),
		storeConfigured() ? listConversations(200).catch(() => []) : Promise.resolve([] as Conversation[]),
		listParticipantInfo().catch(() => ({}) as Record<string, ParticipantInfo>),
	])
	const base = buildBrief(bookings, convs, info, now)
	const weather: DailyBrief["weather"] = {}
	for (const slug of new Set(base.tomorrow.map((b) => b.activity))) {
		weather[slug] = (await forecastFor(slug, [base.tomorrowISO]).catch(() => null))?.[0] ?? null
	}
	return { ...base, weather }
}

const OUTLOOK: Record<string, string> = { bueno: "🟢 bueno", movido: "🟡 movido", riesgoso: "🔴 riesgoso" }

export function briefHtml(d: DailyBrief): string {
	const h2 = (t: string) => `<h2 style="font-size:16px;margin:22px 0 8px;color:#0b4f5c">${t}</h2>`
	const li = (t: string) => `<li style="margin:0 0 6px">${t}</li>`
	const ul = (items: string[]) => `<ul style="margin:0;padding-left:18px">${items.join("")}</ul>`
	const parts: string[] = []

	parts.push(h2(`🚤 Mañana · ${esc(prettyDate(d.tomorrowISO))}`))
	if (!d.tomorrow.length) parts.push(`<p style="margin:0">No hay salidas.</p>`)
	else {
		const bySlug = new Map<string, Booking[]>()
		for (const b of d.tomorrow) bySlug.set(b.activity, [...(bySlug.get(b.activity) ?? []), b])
		for (const [slug, list] of bySlug) {
			const people = list.reduce((s, b) => s + (b.people || 0), 0)
			const w = d.weather[slug]
			const wx = w
				? ` · ${OUTLOOK[w.outlook ?? ""] ?? "pronóstico"}: viento ${w.windKn ?? "?"} kn${w.gustKn ? `, ráfagas ${w.gustKn}` : ""}${w.windFrom ? ` del ${esc(w.windFrom)}` : ""}${w.waveM != null ? `, ola ${w.waveM} m` : ""}`
				: ""
			const head = slug === "otro" ? label(list[0]) : activityLabel(slug)
			parts.push(`<p style="margin:12px 0 6px"><b>${esc(head)}</b> · ${people} ${people === 1 ? "persona" : "personas"}${wx}</p>`)
			parts.push(
				ul(
					list.map((b) => {
						const bits = [
							`<b>${esc(b.name || "sin nombre")}</b> · ${b.people} p.`,
							label(b) !== head ? esc(label(b)) : "",
							b.phone ? `<a href="https://wa.me/${b.phone.replace(/\D/g, "")}">${esc(b.phone)}</a>` : "",
							b.transport === "si" ? "🚐 transporte" : "",
							b.guide ? `guía: ${esc(b.guide)}` : "",
							b.captain ? `capitán: ${esc(b.captain)}` : "",
							bookingPending(b) > 0 ? `💵 <b>cobrar ${mxn(bookingPending(b))}</b>` : "pagado",
						]
						const s = d.sizes[b.id]
						if (s) bits.push(s.got >= s.of ? "tallas ✓" : `tallas ${s.got}/${s.of}`)
						const notes = b.notes ? `<br><span style="color:#667">${esc(b.notes.slice(0, 220))}</span>` : ""
						return li(bits.filter(Boolean).join(" · ") + notes)
					}),
				),
			)
		}
	}

	if (d.week.length) {
		parts.push(h2("📅 Próximos días"))
		parts.push(
			ul(
				d.week.map((day) => {
					const byAct = new Map<string, number>()
					for (const b of day.items) byAct.set(label(b), (byAct.get(label(b)) ?? 0) + (b.people || 0))
					return li(`<b>${esc(prettyDate(day.dateISO))}</b>: ${[...byAct].map(([a, n]) => `${esc(a)} (${n})`).join(", ")}`)
				}),
			),
		)
	}

	if (d.waiting.length) {
		parts.push(h2(`💬 WhatsApp: ${d.waiting.length} ${d.waiting.length === 1 ? "chat espera" : "chats esperan"} tu respuesta`))
		parts.push(
			ul(
				d.waiting.map((c) => {
					const why = (c.handoffSummary ?? "").split("\n")[0].slice(0, 160)
					return li(`<a href="${SITE_URL}/panel-whatsapp?c=${c.phone}"><b>${esc(c.name || `+${c.phone}`)}</b></a>${why ? ` · ${esc(why)}` : ""}`)
				}),
			),
		)
	}

	if (d.pending.length) {
		parts.push(h2("💵 Por cobrar esta semana"))
		parts.push(ul(d.pending.map((b) => li(`${esc(prettyDate(b.dateISO))} · ${esc(label(b))} · ${esc(b.name)} · <b>${mxn(bookingPending(b))}</b>`))))
	}

	if (d.missingCost.length) {
		parts.push(h2(`🧾 Costos por capturar (${d.missingCost.length})`))
		parts.push(ul(d.missingCost.map((b) => li(`${esc(prettyDate(b.dateISO))} · ${esc(label(b))} · ${esc(b.name)} (${b.people} p.)`))))
	}

	parts.push(
		`<p style="margin:24px 0 0;font-size:13px"><a href="${SITE_URL}/panel-reservas">Panel de reservas</a> · <a href="${SITE_URL}/panel-whatsapp">Panel de WhatsApp</a></p>`,
	)
	return `<div style="font-family:system-ui,sans-serif;max-width:620px;font-size:14px;line-height:1.5;color:#1d2a30">${parts.join("\n")}</div>`
}

export function briefSubject(d: DailyBrief): string {
	const people = d.tomorrow.reduce((s, b) => s + (b.people || 0), 0)
	const head = d.tomorrow.length ? `Mañana: ${new Set(d.tomorrow.map((b) => b.activity)).size} salida(s), ${people} personas` : "Mañana sin salidas"
	const extra = [d.waiting.length ? `${d.waiting.length} chat(s) esperando` : "", d.missingCost.length ? `${d.missingCost.length} costo(s) por capturar` : ""].filter(Boolean)
	return `🌅 Resumen del día · ${head}${extra.length ? ` · ${extra.join(" · ")}` : ""}`
}

export async function sendDailyBrief(now = Date.now()): Promise<{ ok: boolean; subject?: string; error?: string }> {
	const apiKey = process.env.RESEND_API_KEY
	if (!apiKey) return { ok: false, error: "RESEND_API_KEY no configurada" }
	const to = OWNER_EMAIL.split(",").map((s) => s.trim()).filter(Boolean)
	if (!to.length) return { ok: false, error: "OWNER_NOTIFY_EMAIL vacío" }
	const brief = await collectBrief(now)
	const subject = briefSubject(brief)
	await new Resend(apiKey).emails.send({ from: FROM, to, subject, html: briefHtml(brief) })
	return { ok: true, subject }
}
