"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import s from "./WhatsAppPanel.module.css"
import { SIGHTING_SAFARIS, type SightingReport, type SightingSafari } from "@/lib/whatsapp/sightings"
import { PORT_ZONES, upcomingClosures, zoneLabel, type PortClosure, type PortId, type PortStatus } from "@/lib/whatsapp/ports"

type MsgBy = "customer" | "bot" | "owner"
interface Msg { id: string; by: MsgBy; text: string; at: number; note?: string }
interface Conv {
	phone: string
	name?: string
	lastAt: number
	lastText: string
	lastBy: MsgBy
	lastCustomerAt?: number
	pausedUntil: number
	pauseReason?: "owner" | "handoff" | "manual"
	needsHuman?: boolean
	handoffSummary?: string
	unread: number
}
interface Settings { botEnabled: boolean; ownerPauseHours: number; followUpMode?: "off" | "preview" | "on"; safariSightings?: Partial<Record<SightingSafari, SightingReport>>; ports?: Partial<Record<PortId, PortStatus>>; portClosures?: PortClosure[]; weatherWatchMode?: "off" | "preview" | "on" }

interface WeatherCheck {
	mode: string
	checked: number
	groups: {
		name: string
		phone: string
		email: string
		locale: string
		text: string
		whatsappOpen: boolean
		items: { kind: string; dateISO: string; activity: string; people: number; reason: string | null; windKn: number | null; gustKn: number | null; alternatives: string[] }[]
	}[]
}

const fmtTime = (ms: number) =>
	new Intl.DateTimeFormat("es-MX", { timeZone: "America/Mazatlan", dateStyle: "short", timeStyle: "short" }).format(ms)

/** Hoy en La Paz, AAAA-MM-DD. */
const todayLocal = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan" }).format(new Date())

/** "2026-12-23" → "mar 23 dic". */
const fmtDay = (iso: string) =>
	new Intl.DateTimeFormat("es-MX", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(new Date(`${iso}T12:00:00Z`))

async function api<T>(init?: { method: "POST"; body: unknown }, query = ""): Promise<T> {
	const res = await fetch(`/api/whatsapp/admin${query}`, {
		method: init?.method ?? "GET",
		headers: init ? { "Content-Type": "application/json" } : undefined,
		body: init ? JSON.stringify(init.body) : undefined,
		cache: "no-store",
	})
	const data = await res.json().catch(() => ({}))
	if (!res.ok) throw Object.assign(new Error(data.error || `Error ${res.status}`), { status: res.status })
	return data as T
}

function pauseLabel(c: Conv, now: number): string | null {
	if (!c.pausedUntil || c.pausedUntil <= now) return null
	if (c.pausedUntil - now > 300 * 24 * 3600 * 1000) return "Bot en pausa"
	return `Bot en pausa hasta ${fmtTime(c.pausedUntil)}`
}

export default function WhatsAppPanel() {
	const [authed, setAuthed] = useState<boolean | null>(null)
	const [password, setPassword] = useState("")
	const [settings, setSettings] = useState<Settings | null>(null)
	const [convs, setConvs] = useState<Conv[]>([])
	const [now, setNow] = useState(() => Date.now())
	const [active, setActive] = useState<string | null>(null)
	const [conv, setConv] = useState<Conv | null>(null)
	const [msgs, setMsgs] = useState<Msg[]>([])
	const [draft, setDraft] = useState("")
	/** Borradores de los reportes de avistamientos por safari; sin entrada = sin cambios (muestra lo guardado). */
	const [sightDrafts, setSightDrafts] = useState<Partial<Record<SightingSafari, string>>>({})
	const [portNotes, setPortNotes] = useState<Partial<Record<PortId, string>>>({})
	/** Formulario de cierre previsto por rango de fechas. */
	const [closureDraft, setClosureDraft] = useState<{ zone: PortId; from: string; to: string; note: string }>({ zone: "la-paz", from: "", to: "", note: "" })
	const [error, setError] = useState("")
	const [busy, setBusy] = useState(false)
	const [weather, setWeather] = useState<WeatherCheck | null>(null)
	const msgsRef = useRef<HTMLDivElement>(null)

	const loadList = useCallback(async () => {
		try {
			const data = await api<{ settings: Settings; conversations: Conv[]; now: number }>()
			setSettings(data.settings)
			setConvs(data.conversations)
			setNow(data.now)
			setAuthed(true)
		} catch (e) {
			if ((e as { status?: number }).status === 401) setAuthed(false)
			else setError((e as Error).message)
		}
	}, [])

	const loadConv = useCallback(async (phone: string) => {
		try {
			const data = await api<{ conversation: Conv; messages: Msg[] }>(undefined, `?c=${phone}`)
			setConv(data.conversation)
			setMsgs(data.messages)
		} catch (e) {
			setError((e as Error).message)
		}
	}, [])

	useEffect(() => {
		const c = new URLSearchParams(window.location.search).get("c")
		if (c) setActive(c.replace(/\D/g, ""))
		loadList()
	}, [loadList])

	// Actualiza cada 8 s mientras el panel está abierto.
	useEffect(() => {
		if (!authed) return
		const t = setInterval(() => {
			loadList()
			if (active) loadConv(active)
		}, 8000)
		return () => clearInterval(t)
	}, [authed, active, loadList, loadConv])

	useEffect(() => {
		if (active && authed) loadConv(active)
	}, [active, authed, loadConv])

	useEffect(() => {
		msgsRef.current?.scrollTo({ top: msgsRef.current.scrollHeight })
	}, [msgs.length, active])

	async function act(body: Record<string, unknown>) {
		setBusy(true)
		setError("")
		try {
			await api({ method: "POST", body })
			await loadList()
			if (active) await loadConv(active)
		} catch (e) {
			setError((e as Error).message)
		} finally {
			setBusy(false)
		}
	}

	async function login(e: React.FormEvent) {
		e.preventDefault()
		setError("")
		try {
			await api({ method: "POST", body: { action: "login", password } })
			setPassword("")
			await loadList()
		} catch (err) {
			setError((err as Error).message)
		}
	}

	async function send(e: React.FormEvent) {
		e.preventDefault()
		if (!active || !draft.trim()) return
		const text = draft
		setDraft("")
		await act({ action: "send", phone: active, text })
	}

	if (authed === null) return <main className={s.page}><p className={s.muted}>Cargando…</p></main>

	if (!authed)
		return (
			<main className={s.page}>
				<form className={s.login} onSubmit={login}>
					<h1 className={s.title}>Panel de WhatsApp</h1>
					<input className={s.input} type="password" autoComplete="current-password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
					<button className={`${s.btn} ${s.btnOn}`} type="submit">Entrar</button>
					{error && <p className={s.error}>{error}</p>}
				</form>
			</main>
		)

	const paused = conv ? pauseLabel(conv, now) : null
	const windowOpen = conv?.lastCustomerAt ? now - conv.lastCustomerAt < 24 * 3600 * 1000 : false
	const needsHuman = convs.filter((c) => c.needsHuman).length

	return (
		<main className={s.page}>
			<div className={s.bar}>
				<div>
					<h1 className={s.title}>WhatsApp · Asistente</h1>
					<span className={s.muted}>
						{convs.length} conversaciones{needsHuman ? ` · ${needsHuman} esperan a una persona` : ""}
					</span>
				</div>
				{settings && (
					<div className={s.row}>
						<button
							className={`${s.btn} ${settings.botEnabled ? s.btnOn : s.btnWarn}`}
							disabled={busy}
							onClick={() => act({ action: "settings", botEnabled: !settings.botEnabled })}
						>
							{settings.botEnabled ? "🤖 Bot encendido" : "⏸ Bot apagado (todos los chats)"}
						</button>
						<label className={s.muted}>
							Pausa tras escribir yo:{" "}
							<select
								className={s.btn}
								value={settings.ownerPauseHours}
								onChange={(e) => act({ action: "settings", ownerPauseHours: Number(e.target.value) })}
							>
								{[1, 3, 6, 12, 24, 48, 168].map((h) => (
									<option key={h} value={h}>{h < 24 ? `${h} h` : `${h / 24} d`}</option>
								))}
							</select>
						</label>
						<label className={s.muted} title="Dos veces al día, a quien el bot le cotizó y no pagó le escribe un recordatorio (dentro de las 24 h que permite WhatsApp). En vista previa solo te manda por correo lo que enviaría.">
							Seguimiento de cotizaciones:{" "}
							<select
								className={s.btn}
								value={settings.followUpMode ?? "preview"}
								onChange={(e) => act({ action: "settings", followUpMode: e.target.value })}
							>
								<option value="off">Apagado</option>
								<option value="preview">Vista previa (solo correo)</option>
								<option value="on">Encendido</option>
							</select>
						</label>
						<button className={s.btn} onClick={() => act({ action: "logout" }).then(() => setAuthed(false))}>Salir</button>
					</div>
				)}
			</div>
			{settings && (
				<details
					className={s.sightings}
					open={PORT_ZONES.some((z) => settings.ports?.[z.id]?.closed) || upcomingClosures(settings.portClosures, todayLocal()).length > 0}
				>
					<summary>
						⚓ Estado de puertos
						<span className={s.muted}>
							{PORT_ZONES.some((z) => settings.ports?.[z.id]?.closed)
								? ` · cerrado: ${PORT_ZONES.filter((z) => settings.ports?.[z.id]?.closed).map((z) => z.label.split(" (")[0]).join(", ")}`
								: " · todos abiertos"}
							{upcomingClosures(settings.portClosures, todayLocal()).length > 0 &&
								` · ${upcomingClosures(settings.portClosures, todayLocal()).length} cierre(s) previsto(s)`}
						</span>
					</summary>
					{PORT_ZONES.map((zone) => {
						const st = settings.ports?.[zone.id]
						const note = portNotes[zone.id] ?? st?.note ?? ""
						const save = (closed: boolean) =>
							act({ action: "settings", port: { id: zone.id, closed, note: closed ? note : "" } }).then(() =>
								setPortNotes((d) => {
									const next = { ...d }
									delete next[zone.id]
									return next
								}),
							)
						return (
							<div key={zone.id} className={s.row}>
								<strong style={{ minWidth: 150 }}>{st?.closed ? "🔴" : "🟢"} {zone.label}</strong>
								<input
									className={s.input}
									style={{ flex: 1, minWidth: 160 }}
									placeholder="Nota: p. ej. posiblemente abre el martes"
									value={note}
									maxLength={500}
									onChange={(e) => setPortNotes((d) => ({ ...d, [zone.id]: e.target.value }))}
								/>
								{st?.closed ? (
									<>
										<button className={s.btn} disabled={busy || portNotes[zone.id] === undefined} onClick={() => save(true)}>
											Guardar nota
										</button>
										<button className={s.btn} disabled={busy} onClick={() => save(false)}>
											Ya abrió
										</button>
									</>
								) : (
									<button className={s.btn} disabled={busy} onClick={() => save(true)}>
										Marcar cerrado
									</button>
								)}
								{st && (
									<span className={s.muted}>
										{new Date(st.updatedAt).toLocaleString("es-MX", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
									</span>
								)}
							</div>
						)
					})}
					<div className={s.row} style={{ marginTop: 8 }}>
						<strong style={{ minWidth: 150 }}>📅 Cierre previsto</strong>
						<select className={s.input} value={closureDraft.zone} onChange={(e) => setClosureDraft((d) => ({ ...d, zone: e.target.value as PortId }))}>
							{PORT_ZONES.map((z) => (
								<option key={z.id} value={z.id}>
									{z.label}
								</option>
							))}
						</select>
						<label className={s.muted}>
							del{" "}
							<input type="date" className={s.input} value={closureDraft.from} min={todayLocal()} onChange={(e) => setClosureDraft((d) => ({ ...d, from: e.target.value, to: d.to && d.to >= e.target.value ? d.to : e.target.value }))} />
						</label>
						<label className={s.muted}>
							al{" "}
							<input type="date" className={s.input} value={closureDraft.to} min={closureDraft.from || todayLocal()} onChange={(e) => setClosureDraft((d) => ({ ...d, to: e.target.value }))} />
						</label>
						<input
							className={s.input}
							style={{ flex: 1, minWidth: 140 }}
							placeholder="Nota: p. ej. norte fuerte pronosticado"
							value={closureDraft.note}
							maxLength={300}
							onChange={(e) => setClosureDraft((d) => ({ ...d, note: e.target.value }))}
						/>
						<button
							className={s.btn}
							disabled={busy || !closureDraft.from || !closureDraft.to}
							onClick={() =>
								act({ action: "settings", addPortClosure: closureDraft }).then(() => setClosureDraft((d) => ({ ...d, from: "", to: "", note: "" })))
							}
						>
							Agregar cierre
						</button>
					</div>
					{upcomingClosures(settings.portClosures, todayLocal()).map((c) => (
						<div key={c.id} className={s.row}>
							<span>
								🟠 {zoneLabel(c.zone)}: del {fmtDay(c.from)} al {fmtDay(c.to)}
								{c.note ? ` · ${c.note}` : ""}
							</span>
							<button className={s.btn} disabled={busy} onClick={() => act({ action: "settings", removePortClosure: c.id })}>
								Quitar
							</button>
						</div>
					))}
					<div className={s.row} style={{ marginTop: 10 }}>
						<strong style={{ minWidth: 150 }}>🌬️ Avisos de clima a clientes</strong>
						<select
							className={s.input}
							value={settings.weatherWatchMode ?? "preview"}
							onChange={(e) => act({ action: "settings", weatherWatchMode: e.target.value })}
						>
							<option value="off">Apagado</option>
							<option value="preview">Vista previa (solo correo al equipo)</option>
							<option value="on">Encendido (le escribe al cliente)</option>
						</select>
						<button
							className={s.btn}
							disabled={busy}
							onClick={async () => {
								setBusy(true)
								setError("")
								try {
									setWeather((await api<{ weather: WeatherCheck }>({ method: "POST", body: { action: "weatherCheck" } })).weather)
								} catch (e) {
									setError((e as Error).message)
								} finally {
									setBusy(false)
								}
							}}
						>
							Revisar reservas ahora
						</button>
					</div>
					{weather && (
						<div style={{ margin: "4px 0 8px" }}>
							<span className={s.muted}>
								{weather.checked} {weather.checked === 1 ? "reserva" : "reservas"} en los próximos 5 días ·{" "}
								{weather.groups.length ? `${weather.groups.length} por avisar` : "ninguna con riesgo nuevo"}
							</span>
							{weather.groups.map((g) => (
								<div key={g.phone + g.name} className={s.row} style={{ alignItems: "flex-start", flexDirection: "column", gap: 4 }}>
									<strong>
										{g.name}
										{g.phone ? ` · +${g.phone}` : ""}
										<span className={s.muted}>
											{" "}
											· {g.whatsappOpen ? "WhatsApp abierto" : "sin ventana de WhatsApp"} · {g.email ? "con correo" : "sin correo"}
										</span>
									</strong>
									{g.items.map((i) => (
										<span key={i.dateISO + i.activity} className={s.muted}>
											{i.kind === "aviso" ? "⚠️" : "✅"} {fmtDay(i.dateISO)} · {i.activity} · {i.people} pers.
											{i.windKn != null ? ` · ${i.windKn} kn${i.gustKn != null ? `, ráfagas ${i.gustKn}` : ""}` : ""}
											{i.reason === "cierre-previsto" ? " · cierre previsto" : i.reason === "puerto-cerrado" ? " · puerto cerrado" : ""}
											{i.alternatives.length ? ` · mejores días: ${i.alternatives.map(fmtDay).join(", ")}` : ""}
										</span>
									))}
									<pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 13, margin: 0, opacity: 0.9 }}>{g.text}</pre>
									{g.phone && (
										<a className={s.btn} href={`https://wa.me/${g.phone}?text=${encodeURIComponent(g.text)}`} target="_blank" rel="noreferrer">
											Mandar por WhatsApp
										</a>
									)}
								</div>
							))}
						</div>
					)}
					<span className={s.muted}>
						Avisos de clima: dos veces al día se revisa el pronóstico de las reservas de los próximos 5 días; si puede cerrar el puerto, se le escribe al cliente una vez (WhatsApp si escribió en las últimas 24 h, y correo) ofreciendo cambiar de fecha sin costo o esperar con reembolso del 100 %, y si mejora le llega la buena noticia. Al equipo siempre le llega un correo con el texto y un link para mandarlo.{" "}
						Un cierre previsto hace que el bot no cobre salidas de esa zona en esas fechas (avisa que se pronostica norte y ofrece otros días); se borra solo al pasar la fecha final.{" "}
						Con un puerto cerrado el bot no cobra salidas de esa zona para hoy ni mañana y le explica al cliente. Cada tarde llega un correo si se pronostica viento fuerte o si un puerto lleva días cerrado.
					</span>
				</details>
			)}
			{settings &&
				SIGHTING_SAFARIS.map((safari) => {
					const saved = settings.safariSightings?.[safari.slug]
					const draftText = sightDrafts[safari.slug]
					return (
						<details key={safari.slug} className={s.sightings} open={!saved?.text}>
							<summary>
								🐋 Avistamientos de la semana · {safari.label}
								<span className={s.muted}>
									{saved?.text
										? ` · actualizado el ${new Date(saved.updatedAt).toLocaleDateString("es-MX", { day: "numeric", month: "short" })}`
										: " · vacío"}
								</span>
							</summary>
							<textarea
								className={s.input}
								rows={3}
								maxLength={2000}
								placeholder={safari.placeholder}
								value={draftText ?? saved?.text ?? ""}
								onChange={(e) => setSightDrafts((d) => ({ ...d, [safari.slug]: e.target.value }))}
							/>
							<div className={s.row}>
								<button
									className={s.btn}
									disabled={busy || draftText === undefined}
									onClick={() =>
										act({ action: "settings", safariSightings: { slug: safari.slug, text: draftText ?? "" } }).then(() =>
											setSightDrafts((d) => {
												const next = { ...d }
												delete next[safari.slug]
												return next
											}),
										)
									}
								>
									Guardar
								</button>
								<span className={s.muted}>El bot lo usa cuando preguntan qué se está viendo en este safari. Escríbelo cada semana; si pasan más de 2 semanas sin actualizar, ya no lo usa.</span>
							</div>
						</details>
					)
				})}
			{error && <p className={s.error}>{error}</p>}

			<div className={s.layout}>
				<div className={`${s.list} ${active ? s.hideMobile : ""}`}>
					{convs.length === 0 && <p className={s.empty}>Aún no hay conversaciones.</p>}
					{convs.map((c) => {
						const p = pauseLabel(c, now)
						return (
							<button key={c.phone} className={`${s.item} ${c.phone === active ? s.itemActive : ""}`} onClick={() => setActive(c.phone)}>
								<div className={s.itemTop}>
									<span>{c.name || `+${c.phone}`}</span>
									<span className={s.muted}>{fmtTime(c.lastAt)}</span>
								</div>
								<div className={s.preview}>
									{c.lastBy === "bot" ? "🤖 " : c.lastBy === "owner" ? "Tú: " : ""}
									{c.lastText}
								</div>
								<div className={s.badges}>
									{c.unread > 0 && <span className={`${s.badge} ${s.badgeUnread}`}>{c.unread} nuevos</span>}
									{c.needsHuman && <span className={`${s.badge} ${s.badgeHuman}`}>Necesita persona</span>}
									{p ? <span className={s.badge}>{p}</span> : <span className={`${s.badge} ${s.badgeBot}`}>Bot activo</span>}
								</div>
							</button>
						)
					})}
				</div>

				<div className={`${s.chat} ${active ? "" : s.hideMobile}`}>
					{!active || !conv ? (
						<p className={s.empty}>Elige una conversación.</p>
					) : (
						<>
							<div className={s.chatHead}>
								<div>
									<button className={`${s.btn} ${s.back}`} onClick={() => setActive(null)}>← Volver</button>{" "}
									<strong>{conv.name || `+${conv.phone}`}</strong>{" "}
									<a className={s.muted} href={`https://wa.me/${conv.phone}`} target="_blank" rel="noopener noreferrer">+{conv.phone}</a>
									<div className={s.muted}>{paused ?? "Bot activo en este chat"}</div>
								</div>
								<div className={s.row}>
									{paused ? (
										<button className={`${s.btn} ${s.btnOn}`} disabled={busy} onClick={() => act({ action: "resume", phone: conv.phone })}>▶ Reactivar bot</button>
									) : (
										<>
											<button className={s.btn} disabled={busy} onClick={() => act({ action: "pause", phone: conv.phone, hours: 24 })}>Pausar 24 h</button>
											<button className={s.btn} disabled={busy} onClick={() => act({ action: "pause", phone: conv.phone })}>Pausar siempre</button>
										</>
									)}
									{conv.needsHuman && (
										<button className={s.btn} disabled={busy} onClick={() => act({ action: "resolve", phone: conv.phone })}>✓ Atendido</button>
									)}
								</div>
							</div>
							{conv.needsHuman && conv.handoffSummary && <div className={s.summary}>🙋 {conv.handoffSummary}</div>}
							<div className={s.msgs} ref={msgsRef}>
								{msgs.map((m) =>
									m.note ? (
										<div key={m.id} className={s.msgNote}>📝 {m.note} · {fmtTime(m.at)}</div>
									) : (
										<div key={m.id} className={`${s.msg} ${m.by === "customer" ? s.msgIn : m.by === "bot" ? s.msgBot : s.msgOwner}`}>
											{m.text}
											<span className={s.meta}>
												{m.by === "bot" ? "🤖 Bot" : m.by === "owner" ? "Equipo" : "Cliente"} · {fmtTime(m.at)}
											</span>
										</div>
									),
								)}
							</div>
							<form className={s.compose} onSubmit={send}>
								<textarea
									className={s.input}
									rows={2}
									placeholder={windowOpen ? "Escribe como Keabelmet… (el bot se pausa en este chat)" : "Pasaron más de 24 h: contesta desde la app de WhatsApp"}
									disabled={!windowOpen || busy}
									value={draft}
									onChange={(e) => setDraft(e.target.value)}
								/>
								<button className={`${s.btn} ${s.btnOn}`} type="submit" disabled={!windowOpen || busy || !draft.trim()}>Enviar</button>
							</form>
						</>
					)}
				</div>
			</div>
		</main>
	)
}
