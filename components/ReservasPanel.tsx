"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import s from "./ReservasPanel.module.css"
import PanelFinanzas from "./PanelFinanzas"
import PanelGanancias from "./PanelGanancias"
import PanelAnalisis from "./PanelAnalisis"
import PanelInventario from "./PanelInventario"
import PanelRadarIA from "./PanelRadarIA"
import PanelChecklist, { CheckPill, ChecklistModal, type SaveCheck } from "./PanelChecklist"
import { contactsOf } from "@/lib/comms"
import { TripStatus } from "./PanelComms"
import { EMPTY_CHECK, checkItems, progress, type CheckItem, type Checklist } from "@/lib/checklist"
import { DIET_LABEL_ES, SEX_LABEL_ES, SHOE_LABEL, WETSUIT_MX, finToMx, hasMissingSizes, infoRef, type ParticipantInfo } from "@/lib/participants"
import { DEFAULT_FIN, collectedOf, pendingOf, saleOf, type Expense, type FinSettings, type InventoryItem, type StripeFee } from "@/lib/finance-calc"
import type { StripeRefund } from "@/lib/stripe-fees"

type Cell = string | number | null
interface Booking {
	id: string
	source: "web" | "manual" | "excel" | "presupuesto"
	folio?: string
	dateISO: string
	activity: string
	activityLabel: string
	name: string
	people: number
	phone: string
	email: string
	paidFull: Cell
	deposit: Cell
	settled: Cell
	balance: Cell
	guide: string
	captain: string
	transport: string
	notes: string
	status: "active" | "cancelled"
	cost?: number | null
	piId?: string
}
interface Activity {
	slug: string
	label: string
	max: number
	months: number[] | null
}
interface State {
	auth: boolean
	configured?: boolean
	since?: number
	sync?: { added: number; checked: number; skipped?: string; error?: string }
	bookings?: Booking[]
	activities?: Activity[]
	expenses?: Expense[]
	inventory?: InventoryItem[]
	fin?: FinSettings
	stripeFees?: Record<string, StripeFee>
	stripeRefunds?: Record<string, StripeRefund>
	participantInfo?: Record<string, ParticipantInfo>
	checks?: Record<string, Checklist>
	feeSync?: { saved: number; skipped?: string; error?: string }
}

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
const WEEK = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"]
const COLORS: Record<string, string> = {
	"safari-la-ventana": "#28c2a0",
	"safari-bahia-magdalena": "#e9b949",
	"tiburon-ballena": "#6fa8ff",
	"tour-espiritu-santo": "#f08a5d",
	"tour-ballena-gris": "#b39ddb",
	"buceo-la-paz": "#4dd0e1",
	"buceo-cabo-pulmo": "#81c784",
	"scuba-discovery": "#f48fb1",
	"certificacion-open-water": "#90a4ae",
	otro: "#bdbdbd",
}

const pad = (n: number) => String(n).padStart(2, "0")
const ym = (y: number, m: number) => `${y}-${pad(m)}`
const num = (c: Cell) => (typeof c === "number" ? c : 0)
const money = (n: number) => `$${n.toLocaleString("en-US")}`
const show = (c: Cell) => (c === null || c === "" ? "" : typeof c === "number" ? money(c) : c)

function todayBcs() {
	const d = new Date(Date.now() - 7 * 3600 * 1000)
	return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, iso: d.toISOString().slice(0, 10) }
}

interface Group {
	key: string
	slug: string
	label: string
	items: Booking[]
	people: number
	max: number
	trips: number
	free: number
	offSeason: boolean
}

function addMonths(y: number, m: number, n: number) {
	const t = (y * 12 + (m - 1)) + n
	return ym(Math.floor(t / 12), (t % 12) + 1)
}

const EMPTY: Booking = {
	id: "",
	source: "manual",
	dateISO: "",
	activity: "safari-la-ventana",
	activityLabel: "",
	name: "",
	people: 2,
	phone: "",
	email: "",
	paidFull: null,
	deposit: null,
	settled: null,
	balance: null,
	guide: "",
	captain: "",
	transport: "",
	notes: "",
	status: "active",
}

export default function ReservasPanel() {
	const t0 = todayBcs()
	const [state, setState] = useState<State | null>(null)
	const [error, setError] = useState("")
	const [busy, setBusy] = useState(false)
	const [password, setPassword] = useState("")
	const [y, setY] = useState(t0.y)
	const [m, setM] = useState(t0.m)
	const [view, setView] = useState<"cal" | "list">("cal")
	const [tab, setTab] = useState<"res" | "check" | "gan" | "an" | "fin" | "inv" | "ia">("res")
	const [day, setDay] = useState<string>(t0.iso)
	const [edit, setEdit] = useState<Booking | null>(null)
	const [checkId, setCheckId] = useState<string | null>(null)
	const [showCancelled, setShowCancelled] = useState(false)
	const [importOpen, setImportOpen] = useState(false)
	const [pickSignal, setPickSignal] = useState(0)
	const [notice, setNotice] = useState("")

	const load = useCallback(async (sync = false) => {
		setError("")
		try {
			const res = await fetch(`/api/reservas${sync ? "?sync=1" : ""}`, { cache: "no-store" })
			const j = (await res.json()) as State
			setState(j)
			if (sync && j.sync) {
				setNotice(
					(j.sync.error ? `No pude revisar Stripe: ${j.sync.error}` : j.sync.skipped ? j.sync.skipped : `Revisé ${j.sync.checked} pagos; ${j.sync.added} reservas nuevas.`) +
						(j.feeSync?.error ? ` No pude traer las comisiones de Stripe: ${j.feeSync.error}` : ""),
				)
			} else if (j.sync?.added) {
				setNotice(`Entraron ${j.sync.added} reservas nuevas de la página.`)
			}
		} catch {
			setError("No pude cargar las reservas")
		}
	}, [])

	useEffect(() => {
		load()
	}, [load])

	async function post(body: Record<string, unknown>) {
		setBusy(true)
		setError("")
		try {
			const res = await fetch("/api/reservas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
			const j = await res.json().catch(() => ({}))
			if (!res.ok) throw new Error(j.error || "Error")
			return j
		} catch (e) {
			setError(e instanceof Error ? e.message : "Error")
			return null
		} finally {
			setBusy(false)
		}
	}

	const activities = state?.activities ?? []
	const actMax = (slug: string) => activities.find((a) => a.slug === slug)?.max ?? 0
	const all = useMemo(() => state?.bookings ?? [], [state])
	const folioPi = useMemo(() => folioMap(all), [all])
	const refunds = useMemo(() => state?.stripeRefunds ?? {}, [state])
	const refundRows = useMemo(() => refundReview(all, refunds, state?.stripeFees ?? {}, folioPi), [all, refunds, state, folioPi])
	const pendingRefunds = refundRows.filter((r) => r.pending)
	const refundOf = (b: Booking): StripeRefund | null => {
		const pi = linkedPi(b, folioPi)
		return (pi && refunds[pi]) || null
	}
	const visible = useMemo(() => all.filter((b) => showCancelled || b.status === "active"), [all, showCancelled])
	const monthKey = ym(y, m)
	const inMonth = visible.filter((b) => b.dateISO.startsWith(monthKey))
	const activeMonth = inMonth.filter((b) => b.status === "active")
	const totals = {
		n: activeMonth.length,
		people: activeMonth.reduce((a, b) => a + (b.people || 0), 0),
		collected: activeMonth.reduce((a, b) => a + collectedOf(b), 0),
		pending: activeMonth.reduce((a, b) => a + pendingOf(b), 0),
	}

	function byActivity(list: Booking[]): Group[] {
		const map = new Map<string, Booking[]>()
		for (const b of list) {
			const k = b.activity === "otro" ? `otro:${b.activityLabel}` : b.activity
			map.set(k, [...(map.get(k) ?? []), b])
		}
		return [...map.entries()].map(([k, items]) => {
			const slug = items[0].activity
			const people = items.filter((b) => b.status === "active").reduce((a, b) => a + (b.people || 0), 0)
			const max = actMax(slug)
			const trips = max ? Math.max(1, Math.ceil(people / max)) : 0
			const free = max ? trips * max - people : 0
			const months = activities.find((a) => a.slug === slug)?.months
			const offSeason = !!months && !months.includes(Number(items[0].dateISO.slice(5, 7)))
			return { key: k, slug, label: slug === "otro" ? items[0].activityLabel : activities.find((a) => a.slug === slug)?.label ?? items[0].activityLabel, items, people, max, trips, free, offSeason }
		})
	}

	function prevMonth() {
		if (m === 1) { setY(y - 1); setM(12) } else setM(m - 1)
	}
	function nextMonth() {
		if (m === 12) { setY(y + 1); setM(1) } else setM(m + 1)
	}

	async function save(b: Booking) {
		const j = await post({ action: "save", booking: b })
		if (j) {
			setEdit(null)
			setDay(b.dateISO)
			await load()
		}
	}
	// Checklist: guarda solo lo que cambió y actualiza esa reserva sin recargar todo.
	const saveCheck: SaveCheck = async (id, check, booking) => {
		const res = await fetch("/api/reservas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "saveCheck", id, check, booking }) })
		const j = await res.json().catch(() => ({}))
		if (!res.ok) throw new Error(j.error || "No se pudo guardar")
		setState((st) => st && { ...st, bookings: st.bookings?.map((b) => (b.id === id ? j.booking : b)), checks: { ...st.checks, [id]: j.check } })
	}
	const checks = state?.checks ?? {}
	const itemsOf = (b: Booking) => checkItems(b, checks[b.id] ?? EMPTY_CHECK, infoOf(b, state?.participantInfo), all)
	const checking = checkId ? all.find((b) => b.id === checkId) ?? null : null

	async function remove(b: Booking) {
		const msg = b.source === "web" ? "¿Marcar esta reserva como cancelada? (No reembolsa nada en Stripe.)" : "¿Borrar esta reserva? No se puede deshacer."
		if (!confirm(msg)) return
		const j = await post({ action: "delete", id: b.id })
		if (j) {
			setEdit(null)
			await load()
		}
	}

	if (!state) return <main className={s.page}><p className={s.muted}>Cargando…</p></main>

	if (!state.auth) {
		return (
			<main className={s.page}>
				<form
					className={s.login}
					onSubmit={async (e) => {
						e.preventDefault()
						if (await post({ action: "login", password })) load()
					}}
				>
					<h1 className={s.title}>Reservas Keabelmet</h1>
					<input className={s.input} type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
					<button className={`${s.btn} ${s.btnOn}`} disabled={busy}>Entrar</button>
					{error && <p className={s.error}>{error}</p>}
				</form>
			</main>
		)
	}

	if (!state.configured) {
		return (
			<main className={s.page}>
				<h1 className={s.title}>Reservas Keabelmet</h1>
				<div className={s.card}>
					<p>Falta conectar la base de datos (una sola vez):</p>
					<ol>
						<li>En Vercel, abre el proyecto keabelmet → Storage → Marketplace → <b>Upstash for Redis</b>.</li>
						<li>Créala (el plan gratis alcanza) y conéctala al proyecto.</li>
						<li>Haz redeploy. Vuelve aquí e importa tu Excel.</li>
					</ol>
				</div>
			</main>
		)
	}

	// Calendario del mes (lunes primero)
	const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay()
	const offset = (first + 6) % 7
	const days = new Date(Date.UTC(y, m, 0)).getUTCDate()
	const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
	while (cells.length % 7) cells.push(null)

	const dayList = visible.filter((b) => b.dateISO === day)
	const daysWithBookings = [...new Set(inMonth.map((b) => b.dateISO))].sort()

	return (
		<main className={s.page}>
			<div className={s.bar}>
				<div className={s.row}>
					<h1 className={s.title}>Panel</h1>
					<div className={s.tabs}>
						<button className={tab === "res" ? s.tabOn : ""} onClick={() => setTab("res")}>Reservas</button>
						<button className={tab === "check" ? s.tabOn : ""} onClick={() => setTab("check")}>Checklist</button>
						<button className={tab === "gan" ? s.tabOn : ""} onClick={() => setTab("gan")}>Ganancias</button>
						<button className={tab === "an" ? s.tabOn : ""} onClick={() => setTab("an")}>Análisis</button>
						<button className={tab === "fin" ? s.tabOn : ""} onClick={() => setTab("fin")}>Finanzas</button>
						<button className={tab === "inv" ? s.tabOn : ""} onClick={() => setTab("inv")}>Inventario</button>
						<button className={tab === "ia" ? s.tabOn : ""} onClick={() => setTab("ia")}>Radar IA</button>
					</div>
				</div>
				<div className={s.row}>
					<button className={`${s.btn} ${s.btnOn}`} onClick={() => setEdit({ ...EMPTY, dateISO: day })}>+ Nueva reserva</button>
					<a className={s.btn} href={`/api/reservas/excel?from=${monthKey}&to=${addMonths(y, m, 2)}`}>Descargar Excel (3 meses)</a>
					<button className={s.btn} onClick={() => { setImportOpen(true); setPickSignal((n) => n + 1) }}>Importar Excel</button>
					<button className={s.btn} disabled={busy} onClick={() => load(true)}>Revisar pagos</button>
					<button className={s.btn} onClick={async () => { await post({ action: "logout" }); load() }}>Salir</button>
				</div>
			</div>

			{notice && <p className={s.notice} onClick={() => setNotice("")}>{notice} ✕</p>}
			{error && <p className={s.error}>{error}</p>}

			{(!state.since || importOpen) && (
				<ImportCard
					pickSignal={pickSignal}
					first={!state.since}
					onClose={() => setImportOpen(false)}
					onDone={async (msg) => {
						setImportOpen(false)
						await load(true)
						setNotice(msg)
					}}
				/>
			)}

			{tab === "fin" && (
				<PanelFinanzas bookings={all} expenses={state.expenses ?? []} fin={state.fin ?? DEFAULT_FIN} stripeFees={state.stripeFees ?? {}} post={post} reload={() => load()} />
			)}
			{tab === "gan" && <PanelGanancias bookings={all} expenses={state.expenses ?? []} stripeFees={state.stripeFees ?? {}} />}
			{tab === "an" && <PanelAnalisis bookings={all} expenses={state.expenses ?? []} stripeFees={state.stripeFees ?? {}} />}
			{tab === "ia" && <PanelRadarIA />}
			{tab === "check" && <PanelChecklist bookings={all} checks={checks} infoOf={(b) => infoOf(b as Booking, state.participantInfo)} today={t0.iso} inventory={state.inventory ?? []} onSave={saveCheck} onOpen={setCheckId} />}
			{tab === "inv" && <PanelInventario items={state.inventory ?? []} post={post} reload={() => load()} />}

			{tab === "res" && (<>
			{pendingRefunds.length > 0 && (
				<div className={s.refunds}>
					<b>↩ Reembolsos de Stripe por acomodar ({pendingRefunds.length})</b>
					<span className={s.muted}>Stripe ya regresó este dinero, pero en el panel sigue activa una reserva por más de lo que quedó. Abre la actividad que se regresó y ponla como cancelada, o baja lo pagado si fue reembolso parcial.</span>
					{pendingRefunds.map((r) => (
						<div key={r.pi} className={s.refundRow}>
							<span><b>{r.name || r.pi}</b> · reembolsado {money(r.refunded)} de {money(r.charged)} · {fmtDay(r.created)}</span>
							{r.active.map((b) => (
								<button key={b.id} className={s.btn} onClick={() => setEdit(b)}>
									{Number(b.dateISO.slice(8))} {MONTHS[Number(b.dateISO.slice(5, 7)) - 1].slice(0, 3).toLowerCase()} · {short(b.activityLabel)} · {show(b.paidFull) || "sin monto"}
								</button>
							))}
						</div>
					))}
				</div>
			)}
			<div className={s.monthBar}>
				<button className={s.btn} onClick={prevMonth}>‹</button>
				<h2 className={s.month}>{MONTHS[m - 1]} {y}</h2>
				<button className={s.btn} onClick={nextMonth}>›</button>
				<div className={s.stats}>
					<span><b>{totals.n}</b> reservas</span>
					<span><b>{totals.people}</b> personas</span>
					<span>Cobrado <b>{money(totals.collected)}</b></span>
					<span>Por cobrar <b>{money(totals.pending)}</b></span>
				</div>
				<div className={s.row}>
					<button className={`${s.btn} ${view === "cal" ? s.btnOn : ""}`} onClick={() => setView("cal")}>Calendario</button>
					<button className={`${s.btn} ${view === "list" ? s.btnOn : ""}`} onClick={() => setView("list")}>Lista</button>
					<label className={s.muted}><input type="checkbox" checked={showCancelled} onChange={(e) => setShowCancelled(e.target.checked)} /> Canceladas</label>
				</div>
			</div>

			{view === "cal" ? (
				<div className={s.layout}>
					<div className={s.cal}>
						{WEEK.map((w) => <div key={w} className={s.wd}>{w}</div>)}
						{cells.map((d, i) => {
							if (!d) return <div key={i} className={s.empty} />
							const iso = `${monthKey}-${pad(d)}`
							const groups = byActivity(visible.filter((b) => b.dateISO === iso))
							return (
								<button key={i} className={`${s.day} ${iso === day ? s.dayOn : ""} ${iso === t0.iso ? s.today : ""}`} onClick={() => setDay(iso)}>
									<span className={s.dnum}>{d}</span>
									{groups.map((g) => (
										<span key={g.key} className={s.chip} style={{ borderColor: COLORS[g.slug] ?? COLORS.otro }} title={g.label}>
											<i style={{ background: COLORS[g.slug] ?? COLORS.otro }} />
											{short(g.label)} {g.people}
											{g.trips > 1 ? ` · ${g.trips}🚤` : ""}
											{g.offSeason ? " ⚠" : ""}
										</span>
									))}
								</button>
							)
						})}
					</div>
					<DayDetail checkOf={(b) => checks[b.id] ?? EMPTY_CHECK} iso={day} list={dayList} groups={byActivity(dayList)} info={state.participantInfo ?? {}} refundOf={refundOf} itemsOf={itemsOf} onCheck={setCheckId} onEdit={setEdit} onAdd={() => setEdit({ ...EMPTY, dateISO: day })} />
				</div>
			) : (
				<div className={s.tableWrap}>
					<table className={s.table}>
						<thead>
							<tr>
								<th>Día</th><th>Nombre</th><th>Actividad</th><th>Pers.</th><th>Pago completo</th><th>Anticipo</th><th>Liquidado</th><th>Por liquidar</th><th>Teléfono</th><th>Guía</th><th>Capitán / proveedor</th><th>Transp.</th><th>Costo</th><th>Utilidad</th><th>Checklist</th>
							</tr>
						</thead>
						<tbody>
							{daysWithBookings.length === 0 && <tr><td colSpan={15} className={s.muted}>Sin reservas este mes.</td></tr>}
							{daysWithBookings.flatMap((iso) =>
								inMonth.filter((b) => b.dateISO === iso).map((b) => (
									<tr key={b.id} className={b.status === "cancelled" ? s.cancelled : ""} onClick={() => setEdit(b)}>
										<td>{Number(iso.slice(8))}</td>
										<td>{b.name}{b.source === "web" && <span className={s.web}>web</span>}{infoOf(b, state.participantInfo) && <span className={s.web} title="El cliente llenó los datos del grupo">📋 datos</span>}{refundOf(b) && <span className={s.refundTag} title="Stripe ya reembolsó (todo o parte de) este pago">↩ {money(refundOf(b)!.amount)}</span>}</td>
										<td><i className={s.dot} style={{ background: COLORS[b.activity] ?? COLORS.otro }} />{b.activityLabel}</td>
										<td>{b.people || ""}</td>
										<td>{show(b.paidFull)}</td>
										<td>{show(b.deposit)}</td>
										<td>{show(b.settled)}</td>
										<td>{show(b.balance)}</td>
										<td>{b.phone}</td>
										<td>{b.guide}</td>
										<td>{b.captain}</td>
										<td>{b.transport}</td>
										<td>{typeof b.cost === "number" ? money(b.cost) : ""}</td>
										<td>{typeof b.cost === "number" ? money(saleOf(b) - b.cost) : ""}</td>
										<td onClick={(e) => e.stopPropagation()}>{b.status === "active" && <CheckPill p={progress(itemsOf(b))} onClick={() => setCheckId(b.id)} />}</td>
									</tr>
								)),
							)}
						</tbody>
					</table>
				</div>
			)}
			</>)}

			{checking && <ChecklistModal key={checking.id} booking={checking} check={checks[checking.id] ?? EMPTY_CHECK} info={infoOf(checking, state.participantInfo)} all={all} today={t0.iso} inventory={state.inventory ?? []} contacts={contactsOf(all, checks)} onSave={saveCheck} onClose={() => setCheckId(null)} onEdit={() => { setEdit(checking); setCheckId(null) }} />}
			{edit && <Editor booking={edit} info={infoOf(edit, state.participantInfo)} activities={activities} busy={busy} onSave={save} onDelete={remove} onClose={() => setEdit(null)} />}
		</main>
	)
}

function short(label: string) {
	return label.replace(/^Safari /, "").replace(/^Snorkel Isla /, "").replace(/^Buceo /, "B. ").slice(0, 16)
}

/** Folio KEA-XXXXXXXX → PaymentIntent, para ligar reservas separadas a mano (dicen "Folio KEA-…" en las notas). */
function folioMap(all: Booking[]): Map<string, string> {
	const m = new Map<string, string>()
	for (const b of all) if (b.piId && b.folio) m.set(b.folio.toUpperCase(), b.piId)
	return m
}

function linkedPi(b: Booking, folioPi: Map<string, string>): string {
	const direct = b.piId || (b.id?.startsWith("pi_") ? b.id.split("#")[0] : "")
	if (direct) return direct
	const folio = /\bfolio\s+(KEA-[A-Z0-9]{8})\b/i.exec(b.notes || "")?.[1]
	return folio ? folioPi.get(folio.toUpperCase()) ?? "" : ""
}

const fmtDay = (unix: number) => {
	const d = new Date(unix * 1000)
	return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3).toLowerCase()}`
}

interface RefundRow {
	pi: string
	name: string
	refunded: number
	charged: number
	created: number
	active: Booking[]
	/** Hay reservas activas que suman más de lo que quedó después del reembolso. */
	pending: boolean
}

function refundReview(all: Booking[], refunds: Record<string, StripeRefund>, fees: Record<string, StripeFee>, folioPi: Map<string, string>): RefundRow[] {
	const byPi = new Map<string, Booking[]>()
	for (const b of all) {
		const pi = linkedPi(b, folioPi)
		if (pi && refunds[pi]) byPi.set(pi, [...(byPi.get(pi) ?? []), b])
	}
	return [...byPi.entries()]
		.map(([pi, list]) => {
			const r = refunds[pi]
			const active = list.filter((b) => b.status === "active")
			const charged = fees[pi]?.amount || list.reduce((a, b) => a + saleOf(b), 0)
			const activeSum = active.reduce((a, b) => a + saleOf(b), 0)
			return { pi, name: list[0].name, refunded: r.amount, charged, created: r.created, active, pending: active.length > 0 && activeSum > charged - r.amount + 1 }
		})
		.sort((a, b) => b.created - a.created)
}

function infoOf(b: Booking, all: Record<string, ParticipantInfo> | undefined): ParticipantInfo | null {
	const pi = b.piId || (b.id?.startsWith("pi_") ? b.id.split("#")[0] : "")
	return (pi && all?.[pi]) || null
}

/** Resumen corto: "3 pers. · 1 vegetariano · alergias: nuez · tallas M, L" */
function infoSummary(info: ParticipantInfo): string {
	const ps = info.participants
	const diets = Object.entries(
		ps.reduce<Record<string, number>>((acc, p) => {
			if (p.diet && p.diet !== "todo") acc[DIET_LABEL_ES[p.diet]] = (acc[DIET_LABEL_ES[p.diet]] ?? 0) + 1
			return acc
		}, {}),
	).map(([d, n]) => `${n} ${d.toLowerCase()}`)
	const allergies = ps.map((p) => p.allergies).filter((a) => a && !/^(no|ninguna?|none|nada|-)$/i.test(a))
	const limits = ps.map((p) => p.limitation).filter((a) => a && !/^(no|ninguna?|none|nada|-)$/i.test(a))
	return [
		`📋 ${ps.length} con datos`,
		...diets,
		allergies.length ? `⚠️ alergias: ${allergies.join("; ")}` : "",
		limits.length ? `⚠️ limitación: ${limits.join("; ")}` : "",
		ps.some(hasMissingSizes) ? `⏳ faltan tallas de ${ps.filter(hasMissingSizes).length} (las manda por WhatsApp, ref. ${infoRef(info.piId)})` : "",
	].filter(Boolean).join(" · ")
}

/** Aletas en talla mexicana; si la dio en otro sistema, entre paréntesis la original. */
function finCell(p: ParticipantInfo["participants"][number]) {
	if (!p.fin) return ""
	const mx = p.finMx ?? finToMx(p.fin, p.finSystem, p.sex)
	if (p.finSystem === "mx") return `${p.fin} MX`
	return mx ? `${mx} MX (${p.fin} ${SHOE_LABEL[p.finSystem]})` : `${p.fin} ${SHOE_LABEL[p.finSystem]}`
}

function InfoTable({ info }: { info: ParticipantInfo }) {
	return (
		<div className={s.full}>
			<b>Datos del grupo</b> <span className={s.muted}>(los llenó el cliente el {new Date(info.submittedAt).toLocaleDateString("es-MX", { day: "numeric", month: "short" })}{info.sizesUpdatedAt ? `; tallas por WhatsApp el ${new Date(info.sizesUpdatedAt).toLocaleDateString("es-MX", { day: "numeric", month: "short" })}` : ""} · ref. {infoRef(info.piId)})</span>
			<div style={{ overflowX: "auto" }}>
				<table className={s.table}>
					<thead>
						<tr><th>#</th><th>Nombre</th><th>Edad</th><th>Sexo</th><th>Alimentación</th><th>Alergias</th><th>Limitación física</th><th>Estatura</th><th>Neopreno</th><th>Aletas (MX)</th></tr>
					</thead>
					<tbody>
						{info.participants.map((p, i) => (
							<tr key={i}>
								<td>{i + 1}</td>
								<td>{p.name}</td>
								<td>{p.age ?? ""}</td>
								<td>{p.sex ? SEX_LABEL_ES[p.sex] : ""}</td>
								<td>{p.diet ? DIET_LABEL_ES[p.diet] : ""}</td>
								<td>{p.allergies}</td>
								<td>{p.limitation}</td>
								<td>{p.heightCm ? `${p.heightCm} cm` : ""}</td>
								<td>{p.wetsuit ? WETSUIT_MX[p.wetsuit] ?? p.wetsuit : <span className={s.muted}>{p.heightCm ? "por estatura" : "⏳ pendiente"}</span>}</td>
								<td>{finCell(p) || <span className={s.muted}>⏳ pendiente</span>}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			{info.comments && <p className={s.muted}>Comentarios: {info.comments}</p>}
		</div>
	)
}

function DayDetail({ checkOf, iso, list, groups, info, refundOf, itemsOf, onCheck, onEdit, onAdd }: { checkOf: (b: Booking) => Checklist; itemsOf: (b: Booking) => CheckItem[]; onCheck: (id: string) => void; iso: string; list: Booking[]; groups: Group[]; info: Record<string, ParticipantInfo>; refundOf: (b: Booking) => StripeRefund | null; onEdit: (b: Booking) => void; onAdd: () => void }) {
	const [yy, mm, dd] = iso.split("-").map(Number)
	const isOperator = (b: Booking) => checkOf(b).mode === "tercero"
	return (
		<aside className={s.detail}>
			<div className={s.detailHead}>
				<h3>{dd} de {MONTHS[mm - 1].toLowerCase()} {yy}</h3>
				<button className={s.btn} onClick={onAdd}>+ Agregar</button>
			</div>
			{list.length === 0 && <p className={s.muted}>Sin reservas este día.</p>}
			{groups.map((g) => (
				<div key={g.key} className={s.group}>
					<div className={s.groupHead} style={{ borderColor: COLORS[g.slug] ?? COLORS.otro }}>
						<b>{g.label}</b>
						<span>
							{g.people} personas
							{g.max ? ` · ${g.trips} ${g.trips === 1 ? "salida" : "salidas"} (máx ${g.max}) · ${g.free === 0 ? "lleno" : `quedan ${g.free} lugares`}` : ""}
						</span>
						{g.offSeason && <span className={s.warn}>Fuera de temporada</span>}
						{captains(g.items.filter((b) => !isOperator(b))) && <span className={s.muted}>Capitán: {captains(g.items.filter((b) => !isOperator(b)))}</span>}
						{captains(g.items.filter(isOperator)) && <span className={s.muted}>Operador: {captains(g.items.filter(isOperator))}</span>}
						{transportCount(g.items) > 0 && <span className={s.muted}>Transporte: {transportCount(g.items)} reserva(s)</span>}
					</div>
					{g.items.map((b) => (
						<div key={b.id} className={s.itemWrap}>
						<button className={`${s.item} ${b.status === "cancelled" ? s.cancelled : ""}`} onClick={() => onEdit(b)}>
							<span className={s.itemTop}>
								<b>{b.name || "(sin nombre)"}</b>
								<span>{b.people} pers.</span>
							</span>
							<span className={s.muted}>
								{payLine(b)}
								{b.phone ? ` · ${b.phone}` : ""}
								{b.source === "web" ? ` · web ${b.folio ?? ""}` : ""}
							</span>
							{(b.captain || b.guide || b.transport || b.notes) && (
								<span className={s.muted}>
									{[b.captain && `${isOperator(b) ? "Operador" : "Capitán"} ${b.captain}`, b.guide && `Guía ${b.guide}`, b.transport === "si" && "Transporte", b.notes].filter(Boolean).join(" · ")}
								</span>
							)}
							{infoOf(b, info) && <span className={s.muted}>{infoSummary(infoOf(b, info)!)}</span>}
							{refundOf(b) && <span className={s.refundTag}>↩ Stripe reembolsó {money(refundOf(b)!.amount)} de este pago ({fmtDay(refundOf(b)!.created)})</span>}
						</button>
						{b.status === "active" && <button type="button" className={s.ckKnowBtn} aria-label="Abrir checklist" onClick={() => onCheck(b.id)}><TripStatus items={itemsOf(b)} b={b} c={checkOf(b)} info={infoOf(b, info)} /></button>}
						{b.status === "active" && <CheckPill p={progress(itemsOf(b))} items={itemsOf(b)} onClick={() => onCheck(b.id)} />}
						</div>
					))}
				</div>
			))}
		</aside>
	)
}

function captains(items: Booking[]) {
	return [...new Set(items.map((b) => b.captain).filter(Boolean))].join(", ")
}
function transportCount(items: Booking[]) {
	return items.filter((b) => b.transport === "si").length
}
function payLine(b: Booking) {
	if (typeof b.paidFull === "number") return `Pagado ${money(b.paidFull)}`
	const parts: string[] = []
	if (b.deposit !== null && b.deposit !== "nd") parts.push(`Anticipo ${show(b.deposit)}`)
	if (b.balance !== null && b.balance !== "nd") parts.push(`Por liquidar ${show(b.balance)}`)
	if (b.settled === "si") parts.push("Liquidado")
	return parts.join(" · ") || "Sin pago registrado"
}

function Editor({ booking, info, activities, busy, onSave, onDelete, onClose }: { booking: Booking; info: ParticipantInfo | null; activities: Activity[]; busy: boolean; onSave: (b: Booking) => void; onDelete: (b: Booking) => void; onClose: () => void }) {
	const [b, setB] = useState<Booking>(booking)
	const set = (k: keyof Booking, v: unknown) => setB((x) => ({ ...x, [k]: v }))
	const cellIn = (k: "paidFull" | "deposit" | "settled" | "balance") => (
		<input className={s.input} value={b[k] === null ? "" : String(b[k])} onChange={(e) => set(k, e.target.value)} placeholder="número, nd, si…" />
	)
	return (
		<div className={s.modalBg} onClick={onClose}>
			<form
				className={s.modal}
				onClick={(e) => e.stopPropagation()}
				onSubmit={(e) => {
					e.preventDefault()
					onSave(b)
				}}
			>
				<div className={s.detailHead}>
					<h3>{b.id ? "Editar reserva" : "Nueva reserva"}</h3>
					{b.source === "web" && <span className={s.web}>De la página · {b.folio}</span>}
				</div>
				<div className={s.grid}>
					<label>Fecha<input className={s.input} type="date" required value={b.dateISO} onChange={(e) => set("dateISO", e.target.value)} /></label>
					<label>Actividad
						<select className={s.input} value={b.activity} onChange={(e) => { set("activity", e.target.value); set("activityLabel", activities.find((a) => a.slug === e.target.value)?.label ?? b.activityLabel) }}>
							{activities.map((a) => <option key={a.slug} value={a.slug}>{a.label}</option>)}
							<option value="otro">Otra</option>
						</select>
					</label>
					<label className={s.wide}>Cómo aparece en el Excel<input className={s.input} value={b.activityLabel} onChange={(e) => set("activityLabel", e.target.value)} /></label>
					<label className={s.wide}>Nombre<input className={s.input} value={b.name} onChange={(e) => set("name", e.target.value)} required /></label>
					<label>Personas<input className={s.input} type="number" min={0} value={b.people} onChange={(e) => set("people", Number(e.target.value))} /></label>
					<label>Teléfono<input className={s.input} value={b.phone} onChange={(e) => set("phone", e.target.value)} /></label>
					<label className={s.wide}>Correo<input className={s.input} type="email" value={b.email} onChange={(e) => set("email", e.target.value)} /></label>
					<label>Pago completo{cellIn("paidFull")}</label>
					<label>Anticipo{cellIn("deposit")}</label>
					<label>Liquidado{cellIn("settled")}</label>
					<label>Por liquidar{cellIn("balance")}</label>
					<label>Costo (lo que pagas al proveedor)<input className={s.input} inputMode="decimal" value={b.cost === null || b.cost === undefined ? "" : String(b.cost)} onChange={(e) => set("cost", e.target.value)} /></label>
					<label>Utilidad<input className={s.input} disabled value={b.cost === null || b.cost === undefined || b.cost === ("" as unknown) ? "" : money(saleOf(b) - (Number(b.cost) || 0))} /></label>
					<label>Guía<input className={s.input} value={b.guide} onChange={(e) => set("guide", e.target.value)} /></label>
					<label>Capitán / operador<input className={s.input} value={b.captain} onChange={(e) => set("captain", e.target.value)} /></label>
					<label>Transporte
						<select className={s.input} value={b.transport} onChange={(e) => set("transport", e.target.value)}>
							<option value="">—</option>
							<option value="si">Sí</option>
							<option value="no">No</option>
						</select>
					</label>
					<label>Estado
						<select className={s.input} value={b.status} onChange={(e) => set("status", e.target.value)}>
							<option value="active">Activa</option>
							<option value="cancelled">Cancelada</option>
						</select>
					</label>
					<label className={s.full}>Notas<textarea className={s.input} rows={2} value={b.notes} onChange={(e) => set("notes", e.target.value)} /></label>
					{info && <InfoTable info={info} />}
				</div>
				<div className={s.modalFoot}>
					{b.id ? <button type="button" className={`${s.btn} ${s.btnWarn}`} onClick={() => onDelete(b)} disabled={busy}>{b.source === "web" ? "Cancelar reserva" : "Borrar"}</button> : <span />}
					<div className={s.row}>
						<button type="button" className={s.btn} onClick={onClose}>Cerrar</button>
						<button className={`${s.btn} ${s.btnOn}`} disabled={busy}>Guardar</button>
					</div>
				</div>
			</form>
		</div>
	)
}

function ImportCard({ first, pickSignal, onClose, onDone }: { first: boolean; pickSignal: number; onClose: () => void; onDone: (msg: string) => void }) {
	const inputRef = useRef<HTMLInputElement>(null)
	const [fileName, setFileName] = useState("")
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState("")

	// "Importar Excel" de arriba abre directo el selector de archivo.
	useEffect(() => {
		if (pickSignal > 0) inputRef.current?.click()
	}, [pickSignal])

	async function importFile(file: File) {
		setFileName(file.name)
		setBusy(true)
		setError("")
		try {
			// Leer primero: si el Excel está abierto en la compu, el navegador a veces no puede leerlo.
			let data: ArrayBuffer
			try {
				data = await file.arrayBuffer()
			} catch {
				throw new Error("No pude leer el archivo. Cierra el Excel (o guárdalo y ciérralo) y vuelve a elegirlo.")
			}
			const fd = new FormData()
			fd.append("file", new Blob([data], { type: file.type || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }), file.name)
			fd.append("since", String(file.lastModified || Date.now()))
			const res = await fetch("/api/reservas/import", { method: "POST", body: fd })
			const j = await res.json().catch(() => ({}))
			if (!res.ok) throw new Error(j.error || `No pude importar (error ${res.status}).`)
			const avisos = j.warnings?.length ? " Avisos: " + j.warnings.join(" · ") : ""
			onDone(
				j.kind === "presupuesto"
					? `Presupuesto importado: ${j.imported} ventas pasadas, costo agregado a ${j.costs} reservas del panel, ${j.expenses} gastos y ${j.inventory} artículos de inventario${j.reparto ? ", y tus % de reparto" : ""}.${avisos}`
					: `Importé ${j.imported} reservas.${avisos}`,
			)
		} catch (e) {
			setError(e instanceof Error ? e.message : "No pude importar")
		} finally {
			setBusy(false)
			if (inputRef.current) inputRef.current.value = ""
		}
	}

	return (
		<div className={s.card}>
			<h3>{first ? "Empieza importando tu Excel" : "Importar Excel"}</h3>
			<p className={s.muted}>
				Elige el Excel de actividades (columnas MES, NOMBRE, ACTIVIDAD…) o el libro de presupuesto (hojas Ingresos, Gastos, Inventario, Reparto) y se importa solo. Las reservas de la página pagadas antes de la última vez que guardaste el archivo se toman del Excel; las posteriores entran solas desde Stripe.
				{!first && " Reemplaza lo importado antes; no toca lo que agregaste en el panel ni las reservas que llegaron de la página después."}
			</p>
			<div className={s.row}>
				<input
					ref={inputRef}
					type="file"
					accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
					style={{ display: "none" }}
					onChange={(e) => {
						const f = e.target.files?.[0]
						if (f) importFile(f)
					}}
				/>
				<button className={`${s.btn} ${s.btnOn}`} disabled={busy} onClick={() => inputRef.current?.click()}>
					{busy ? `Importando ${fileName}…` : "Elegir Excel e importar"}
				</button>
				{!first && <button className={s.btn} onClick={onClose}>Cerrar</button>}
			</div>
			{error && <p className={s.error}>{error}</p>}
		</div>
	)
}
