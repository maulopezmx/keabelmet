"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { Backpack, Banknote, CalendarDays, Car, Check, AlertTriangle, Compass, HandCoins, ListChecks, MapPin, MessageCircle, Package, Plus, Ruler, Send, Ship, Ticket, User, UserCheck, Users, Utensils, Wallet, X, type LucideIcon } from "lucide-react"
import s from "./ReservasPanel.module.css"
import {
	EMPTY_CHECK,
	PAY_ROLES,
	PAY_ROLE_LABEL,
	checkItems,
	clientMoney,
	mergeCheck,
	missingPays,
	paysOf,
	progress,
	providerDebt,
	type CheckBooking,
	type CheckItem,
	type CheckKey,
	type CheckPatch,
	type Checklist,
	type PayRole,
	type ProviderPay,
} from "@/lib/checklist"
import { CommsSection, TripStatus, seatsAlert } from "./PanelComms"
import { GearDays, GearSection } from "./PanelGear"
import { pendingOf, type InventoryItem } from "@/lib/finance-calc"
import type { ParticipantInfo } from "@/lib/participants"

type Booking = CheckBooking & { activityLabel: string; phone: string }
type BookingPatch = Partial<Pick<CheckBooking, "captain" | "guide" | "cost" | "settled">>
export type SaveCheck = (id: string, check: CheckPatch, booking?: BookingPatch) => Promise<void>

const money = (n: number) => `$${n.toLocaleString("en-US")}`
const dayLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-MX", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 86400000).toISOString().slice(0, 10)

/** Icono y nombre corto de cada cosa. */
const META: Record<CheckKey, { icon: LucideIcon; short: string }> = {
	operator: { icon: UserCheck, short: "Quién va" },
	gear: { icon: Backpack, short: "Equipo" },
	captain: { icon: Ship, short: "Capitán" },
	guide: { icon: Compass, short: "Guía" },
	transport: { icon: Car, short: "Transporte" },
	seats: { icon: Ticket, short: "Lugares" },
	time: { icon: MapPin, short: "Hora y lugar" },
	clientKnows: { icon: MessageCircle, short: "Cliente sabe" },
	crewKnows: { icon: Send, short: "Quien recibe sabe" },
	sizes: { icon: Ruler, short: "Tallas" },
	clientPaid: { icon: HandCoins, short: "Cliente pagó" },
	providersPaid: { icon: Wallet, short: "Proveedores pagados" },
}
const ROLE_ICON: Record<PayRole, LucideIcon> = { lugar: Ticket, lancha: Ship, capitan: User, guia: Compass, transporte: Car, comida: Utensils, otro: Package }
const ROLE_SHORT: Record<PayRole, string> = { ...PAY_ROLE_LABEL, lugar: "Su lugar", comida: "Comida", otro: "Otro" }
const GROUPS: { title: string; icon: LucideIcon; keys: CheckKey[] }[] = [
	{ title: "Preparar la salida", icon: Ship, keys: ["captain", "guide", "transport", "sizes"] },
]

/** Fotos reales que ya usa la web. */
const PHOTO: Record<string, string> = {
	"safari-la-ventana": "/images/orca-la-ventana-hero.jpeg",
	"safari-bahia-magdalena": "/images/sardine-run/marlin-rayado-sardine-run.jpg",
	"tiburon-ballena": "/tiburon-ballena-cuerpo-completo.jpg",
	"tour-espiritu-santo": "/lobo-marino-espiritu-hero.jpg",
	"tour-ballena-gris": "/ballena-gris-spyhop-drone.jpg",
	"buceo-la-paz": "/buceo-espiritu-santo-lobo-buzo.jpg",
	"buceo-cabo-pulmo": "/cabo-pulmo-cardumen-buzo.jpg",
	"scuba-discovery": "/scuba-discovery-glide.jpg",
	"certificacion-open-water": "/buceo-la-paz-buzo.jpg",
}
const photoOf = (b: Booking) => PHOTO[b.activity] ?? "/espiritu-santo-aerea.jpg"

function Ring({ p, size = 46 }: { p: ReturnType<typeof progress>; size?: number }) {
	const pct = p.total ? Math.round((p.done / p.total) * 100) : 100
	return (
		<span className={s.ckRing} style={{ width: size, height: size, background: `conic-gradient(var(--teal) ${pct}%, rgba(244, 239, 228, 0.22) 0)` }} role="img" aria-label={`${p.done} de ${p.total} listos`}>
			<span>{p.todo.length ? `${p.done}/${p.total}` : <Check size={size / 2} />}</span>
		</span>
	)
}

/** Un icono por cada cosa: lleno = listo, contorno = falta. */
function Dots({ items }: { items: CheckItem[] }) {
	return (
		<span className={s.ckDots}>
			{items.filter((i) => i.state !== "na").map((i) => {
				const Icon = META[i.key].icon
				const text = `${i.short ?? META[i.key].short}: ${i.state === "ok" ? "listo" : "falta"}`
				return <span key={i.key} className={i.state === "ok" ? s.ckDotOk : s.ckDot} role="img" aria-label={text} title={text}><Icon size={15} /></span>
			})}
		</span>
	)
}

export function CheckPill({ p, items, onClick }: { p: ReturnType<typeof progress>; items?: CheckItem[]; onClick: () => void }) {
	return (
		<button type="button" className={s.ckPill} onClick={onClick} aria-label={`Abrir checklist, ${p.done} de ${p.total} listos`}>
			<Ring p={p} size={34} />
			{items && <Dots items={items} />}
		</button>
	)
}

function Bar({ value, total }: { value: number; total: number }) {
	return <span className={s.ckBar}><span style={{ width: `${total > 0 ? Math.min(100, (value / total) * 100) : 0}%` }} /></span>
}

/** Pestaña: próximas salidas con lo que falta, y las pasadas con dinero pendiente. */
export default function PanelChecklist({ bookings, checks, infoOf, today, inventory, onSave, onOpen }: { bookings: Booking[]; checks: Record<string, Checklist>; infoOf: (b: Booking) => ParticipantInfo | null; today: string; inventory: InventoryItem[]; onSave: SaveCheck; onOpen: (id: string) => void }) {
	const [view, setView] = useState<"salidas" | "equipo">("salidas")
	const [onlyTodo, setOnlyTodo] = useState(true)
	const active = bookings.filter((b) => b.status === "active")
	const rows = active.map((b) => {
		const c = checks[b.id] ?? EMPTY_CHECK
		const items = checkItems(b, c, infoOf(b), bookings)
		return { b, c, items, p: progress(items), client: pendingOf(b), prov: providerDebt(b, c) }
	})
	const next = rows.filter((r) => r.b.dateISO >= today)
	// En las pasadas solo cuenta a proveedores lo que se anotó en el checklist (el historial del Excel no dice si ya se pagó).
	const past = rows
		.filter((r) => r.b.dateISO < today && r.b.dateISO >= addDays(today, -60))
		.map((r) => ({ ...r, prov: r.c.pays.length ? r.prov : 0 }))
		.filter((r) => r.client > 0 || r.prov > 0)
		.reverse()
	const shown = next.filter((r) => !onlyTodo || r.p.todo.length > 0)
	const sum = (k: "client" | "prov") => [...next, ...past].reduce((a, r) => a + r[k], 0)

	// Lo que no puede esperar: lugares que no cuadran, y hoy o mañana alguien que todavía no sabe.
	const urgent = next.flatMap((r) => {
		const near = r.b.dateISO <= addDays(today, 1)
		const knows = (k: CheckKey) => r.items.find((i) => i.key === k)?.state === "ok"
		const why = [seatsAlert(r.b, r.c), near && !knows("clientKnows") && "el cliente no ha confirmado", near && !knows("crewKnows") && "quien recibe no ha confirmado"].filter(Boolean)
		return why.length ? [{ b: r.b, why: why.join(" · ") }] : []
	})
	const soon = next.filter((r) => r.b.dateISO <= addDays(today, 14))

	const card = (r: (typeof rows)[number], onlyMoney = false) => (
		<button key={r.b.id} type="button" className={s.ckCard} onClick={() => onOpen(r.b.id)}>
			<span className={s.ckPhoto}>
				<Image src={photoOf(r.b)} alt="" fill sizes="(max-width: 600px) 100vw, 400px" />
				<span className={s.ckDate}><CalendarDays size={14} /> {dayLabel(r.b.dateISO)}{r.c.time ? ` · ${r.c.time}` : ""}</span>
				{!onlyMoney && <Ring p={r.p} size={52} />}
				<span className={s.ckWho}><b>{r.b.name || "(sin nombre)"}</b><span>{r.b.activityLabel} · <Users size={14} /> {r.b.people}</span></span>
			</span>
			<span className={s.ckBody}>
				{!onlyMoney && <><TripStatus items={r.items} b={r.b} c={r.c} info={infoOf(r.b)} />{r.p.todo.length > 0 && <Dots items={r.items} />}</>}
				{(r.client > 0 || r.prov > 0) && (
					<span className={s.ckOwe}>
						{r.client > 0 && <span><HandCoins size={18} /><small>Te deben</small><b>{money(r.client)}</b></span>}
						{r.prov > 0 && <span><Wallet size={18} /><small>Debes</small><b>{money(r.prov)}</b></span>}
					</span>
				)}
			</span>
		</button>
	)
	const kpi = (Icon: LucideIcon, label: string, value: React.ReactNode) => (
		<div className={s.ckKpi}><span><Icon size={22} /></span><div><b>{value}</b><small>{label}</small></div></div>
	)

	return (
		<div className={s.fin}>
			<div className={s.ckKpis}>
				{kpi(CalendarDays, "Próximas", next.length)}
				{kpi(ListChecks, "Con pendientes", next.filter((r) => r.p.todo.length > 0).length)}
				{kpi(HandCoins, "Te deben", money(sum("client")))}
				{kpi(Wallet, "Debes", money(sum("prov")))}
			</div>
			{urgent.length > 0 && (
				<div className={s.ckUrgent}>
					<h3><AlertTriangle size={18} /> Revisa esto primero</h3>
					{urgent.map((u) => <button key={u.b.id} type="button" onClick={() => onOpen(u.b.id)}><b>{dayLabel(u.b.dateISO)} · {u.b.name || "(sin nombre)"}</b><small>{u.b.activityLabel}: {u.why}</small></button>)}
				</div>
			)}
			<div className={s.ckModes}>
				<button type="button" className={`${s.ckMode} ${view === "salidas" ? s.ckBigOn : ""}`} aria-pressed={view === "salidas"} onClick={() => setView("salidas")}><Ship size={22} /><b>Salidas</b></button>
				<button type="button" className={`${s.ckMode} ${view === "equipo" ? s.ckBigOn : ""}`} aria-pressed={view === "equipo"} onClick={() => setView("equipo")}><Backpack size={22} /><b>Equipo por día</b></button>
			</div>
			{view === "equipo" && (soon.length ? <GearDays rows={soon.map((r) => ({ ...r.b, c: r.c, info: infoOf(r.b) }))} inventory={inventory} onSave={(id, p) => onSave(id, p)} onOpen={onOpen} dayLabel={dayLabel} /> : <p className={s.muted}>No hay salidas en los próximos 14 días.</p>)}
			{view === "salidas" && <>
			<div className={s.detailHead}>
				<h3 className={s.h3}>Próximas salidas</h3>
				<label className={s.muted}><input type="checkbox" checked={onlyTodo} onChange={(e) => setOnlyTodo(e.target.checked)} /> Solo con pendientes</label>
			</div>
			{shown.length ? <div className={s.ckList}>{shown.map((r) => card(r))}</div> : <p className={s.muted}>{next.length ? "Todo listo en las próximas salidas." : "No hay próximas reservas."}</p>}
			{past.length > 0 && (
				<>
					<h3 className={s.h3}>Ya pasaron y falta dinero</h3>
					<div className={s.ckList}>{past.map((r) => card(r, true))}</div>
				</>
			)}
			</>}
		</div>
	)
}

/** Campo de texto que guarda al salir de él. */
function Field({ value, onCommit, ...rest }: { value: string; onCommit: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "onBlur">) {
	const [v, setV] = useState(value)
	const [from, setFrom] = useState(value)
	if (from !== value) {
		setFrom(value)
		setV(value)
	}
	return (
		<input
			{...rest}
			className={s.input}
			value={v}
			onChange={(e) => setV(e.target.value)}
			onBlur={() => v.trim() !== value && onCommit(v.trim())}
			onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
		/>
	)
}

export function ChecklistModal({ booking, check, info, all, today, inventory, onSave, onClose, onEdit }: { booking: Booking; check: Checklist; info: ParticipantInfo | null; all: Booking[]; today: string; inventory: InventoryItem[]; onSave: SaveCheck; onClose: () => void; onEdit: () => void }) {
	const [c, setC] = useState(check)
	const [b, setB] = useState(booking)
	const [status, setStatus] = useState<"" | "saving" | "saved" | "error">("")
	const [error, setError] = useState("")
	const [open, setOpen] = useState<CheckKey | null>(null)
	const [openPay, setOpenPay] = useState<string | null>(null)
	const queue = useRef<Promise<void>>(Promise.resolve())
	const waiting = useRef(0)
	const failed = useRef(false)

	/** Se ve al instante y se guarda en orden, uno tras otro. */
	function apply(patch: CheckPatch, bp?: BookingPatch) {
		setC((x) => mergeCheck(x, patch))
		if (bp) setB((x) => ({ ...x, ...bp }))
		setStatus("saving")
		waiting.current++
		queue.current = queue.current.then(async () => {
			try {
				await onSave(booking.id, patch, bp)
			} catch (e) {
				failed.current = true
				setError(e instanceof Error ? e.message : "Revisa tu internet")
			}
			waiting.current--
			if (!waiting.current) setStatus(failed.current ? "error" : "saved")
		})
	}

	const rows = all.map((x) => (x.id === b.id ? b : x))
	const items = checkItems(b, c, info, rows)
	const p = progress(items)
	const cm = clientMoney(b, rows)
	const pays = paysOf(b, c)
	const paySum = pays.reduce((a, x) => a + (x.amount ?? 0), 0)
	const debt = providerDebt(b, c)
	const usual = missingPays(b, c)
	const setPays = (list: ProviderPay[]) => apply({ pays: list })
	const editPay = (id: string, patch: Partial<ProviderPay>) => setPays(pays.map((x) => (x.id === id ? { ...x, ...patch } : x)))
	function addPay(role: PayRole) {
		const id = `p${Date.now().toString(36)}`
		setPays([...pays, { id, role, name: role === "capitan" || role === "lugar" ? b.captain : role === "guia" ? b.guide : "", amount: null, paid: false }])
		setOpenPay(id)
	}

	const fields: Partial<Record<CheckItem["key"], React.ReactNode>> = {
		captain: <Field aria-label={c.mode === "tercero" ? "Operador o contacto" : "Nombre del capitán o proveedor"} placeholder={c.mode === "tercero" ? "Operador o contacto" : "Nombre del capitán o proveedor"} value={b.captain} onCommit={(v) => apply({}, { captain: v })} />,
		guide: <Field aria-label="Nombre del guía" placeholder="Nombre del guía" value={b.guide} onCommit={(v) => apply({}, { guide: v })} />,
	}

	const settle = () => {
		if (confirm(`¿Ya recibiste los ${money(cm.pending)} que faltaban? La reserva queda como liquidada.`)) apply({}, { settled: "si" })
	}
	function toggle(i: CheckItem, on: boolean) {
		// En dinero, la palomita anota el pago de verdad (no solo la marca).
		if (on && i.key === "clientPaid" && cm.pending > 0) return settle()
		if (on && i.key === "providersPaid" && pays.length) return setPays(pays.map((x) => (x.paid ? x : { ...x, paid: true, paidAt: today })))
		apply({ marks: { [i.key]: on ? "ok" : "" } })
	}
	const locked = (i: CheckItem) => i.key === "clientPaid" && cm.pending > 0

	const item = (k: CheckKey) => items.find((i) => i.key === k)
	const buttons = (i: CheckItem, yes: string, no: string) => !i.auto && !locked(i) && (
		<div className={s.ckBtns}>
			<button type="button" className={`${s.ckBig} ${i.state === "ok" ? s.ckBigOn : ""}`} aria-pressed={i.state === "ok"} onClick={() => toggle(i, i.state !== "ok")}><Check size={18} /> {yes}</button>
			{i.state !== "ok" && <button type="button" className={s.ckBig} aria-pressed={i.state === "na"} onClick={() => apply({ marks: { [i.key]: i.state === "na" ? "" : "na" } })}><X size={18} /> {i.state === "na" ? "Sí aplica" : no}</button>}
		</div>
	)
	const value: Partial<Record<CheckKey, string>> = { captain: b.captain, guide: b.guide }

	const tile = (i: CheckItem) => {
		const { icon: Icon, short } = META[i.key]
		const on = open === i.key
		return [
			<button key={i.key} type="button" className={`${s.ckTile} ${i.state === "ok" ? s.ckTileOk : i.state === "na" ? s.ckTileNa : ""} ${on ? s.ckTileOn : ""}`} aria-expanded={on} aria-label={`${i.label}: ${i.state === "ok" ? "listo" : i.state === "na" ? "no aplica" : "falta"}`} onClick={() => setOpen(on ? null : i.key)}>
				<span className={s.ckIcon}><Icon size={26} />{i.state === "ok" && <i><Check size={13} strokeWidth={4} /></i>}</span>
				<b>{i.short ?? short}</b>
				{value[i.key] && <small>{value[i.key]}</small>}
			</button>,
			on && (
				<div key={`${i.key}-open`} className={s.ckOpen}>
					<p>{i.label}</p>
					{i.hint && !value[i.key] && <p className={s.muted}>{i.hint}</p>}
					{i.state !== "na" && fields[i.key]}
					{buttons(i, "Listo", "No aplica")}
				</div>
			),
		]
	}

	const client = item("clientPaid")!
	const prov = item("providersPaid")!
	const field = ({ label, ...x }: { label: string; type?: string; inputMode?: "tel"; value: string; onCommit: (v: string) => void }) => <label><small>{label}</small><Field aria-label={label} {...x} /></label>
	const paid = pays.reduce((a, x) => a + (x.paid ? x.amount ?? 0 : 0), 0)
	const clientKnown = cm.known && cm.pending + cm.collected > 0

	return (
		<div className={s.modalBg} onClick={onClose}>
			<div className={`${s.modal} ${s.ckModal}`} role="dialog" aria-label={`Checklist de ${b.name}`} onClick={(e) => e.stopPropagation()}>
				<div className={`${s.ckPhoto} ${s.ckCover}`}>
					<Image src={photoOf(b)} alt="" fill sizes="640px" />
					<span className={s.ckDate}><CalendarDays size={14} /> {dayLabel(b.dateISO)}{c.time ? ` · ${c.time}` : ""}</span>
					<button type="button" className={s.ckClose} aria-label="Cerrar" onClick={onClose}><X size={20} /></button>
					<span className={s.ckWho}><b>{b.name || "(sin nombre)"}</b><span>{b.activityLabel} · <Users size={14} /> {b.people}</span></span>
					<Ring p={p} size={64} />
				</div>

				<GearSection booking={b} c={c} info={info} inventory={inventory} apply={apply} />

				{GROUPS.map((g) => (
					<section key={g.title}>
						<h4 className={s.ckSec}><g.icon size={16} /> {g.title}</h4>
						<div className={s.ckTiles}>{g.keys.map(item).filter((i): i is CheckItem => !!i).map(tile)}</div>
					</section>
				))}

				<CommsSection b={b} c={c} info={info} today={today} apply={apply} field={field} />

				<h4 className={s.ckSec}><Banknote size={16} /> Dinero</h4>
				<div className={`${s.ckMoney} ${client.state === "ok" ? s.ckMoneyOk : ""}`}>
					<div className={s.ckMoneyTop}>
						<span className={s.ckIcon}><HandCoins size={26} /></span>
						<div><small>{client.state === "ok" ? "El cliente ya pagó" : cm.pending > 0 ? "El cliente te debe" : "Pago del cliente"}</small><b>{cm.pending > 0 ? money(cm.pending) : clientKnown ? money(cm.collected) : client.state === "ok" ? "Listo" : client.state === "na" ? "No aplica" : "Sin anotar"}</b></div>
					</div>
					{clientKnown && <><Bar value={cm.collected} total={cm.collected + cm.pending} /><small className={s.muted}>{money(cm.collected)} de {money(cm.collected + cm.pending)}{cm.inPackage ? " · paquete completo" : ""}</small></>}
					{cm.pending > 0 && !cm.inPackage && <button type="button" className={s.ckBig} onClick={settle}><Check size={18} /> Ya me pagó el resto</button>}
					{cm.pending > 0 && cm.inPackage && <small className={s.muted}>Márcalo como pagado en la otra actividad del paquete.</small>}
					{buttons(client, "Ya pagó", "No aplica")}
				</div>

				<div className={`${s.ckMoney} ${prov.state === "ok" ? s.ckMoneyOk : ""}`}>
					<div className={s.ckMoneyTop}>
						<span className={s.ckIcon}><Wallet size={26} /></span>
						<div><small>{prov.state === "ok" ? "Proveedores pagados" : debt ? "Tú debes" : "Pago a proveedores"}</small><b>{debt ? money(debt) : paySum ? money(paySum) : prov.state === "ok" ? "Listo" : prov.state === "na" ? "No aplica" : "Sin anotar"}</b></div>
					</div>
					{paySum > 0 && <><Bar value={paid} total={paySum} /><small className={s.muted}>{money(paid)} de {money(paySum)}</small></>}
					{pays.map((x) => {
						const Icon = ROLE_ICON[x.role]
						const on = openPay === x.id
						return (
							<div key={x.id} className={s.ckPay}>
								<div className={s.ckPayTop}>
									<button type="button" className={s.ckPayWho} aria-expanded={on} onClick={() => setOpenPay(on ? null : x.id)}><Icon size={22} /><span><b>{x.name || PAY_ROLE_LABEL[x.role]}</b><small>{x.amount === null ? "Toca para poner el monto" : money(x.amount)}</small></span></button>
									<button type="button" className={`${s.ckPaid} ${x.paid ? s.ckBigOn : ""}`} aria-pressed={x.paid} onClick={() => editPay(x.id, { paid: !x.paid, paidAt: x.paid ? undefined : today })}><Check size={16} /> {x.paid ? (x.paidAt ? `Pagado ${dayLabel(x.paidAt)}` : "Pagado") : "Ya pagué"}</button>
								</div>
								{on && (
									<div className={s.ckFields}>
										<select aria-label="A quién le pagas" className={s.input} value={x.role} onChange={(e) => editPay(x.id, { role: e.target.value as PayRole })}>
											{PAY_ROLES.map((r) => <option key={r} value={r}>{PAY_ROLE_LABEL[r]}</option>)}
										</select>
										<Field aria-label="Nombre" placeholder="Nombre" value={x.name} onCommit={(v) => editPay(x.id, { name: v })} />
										<Field aria-label="Monto" placeholder="$ Monto" inputMode="decimal" value={x.amount === null ? "" : String(x.amount)} onCommit={(v) => { const n = Number(v.replace(/[$,\s]/g, "")); editPay(x.id, { amount: v && Number.isFinite(n) ? n : null }) }} />
										{c.pays.length > 0 && <button type="button" className={s.btn} onClick={() => setPays(pays.filter((q) => q.id !== x.id))}>Quitar</button>}
									</div>
								)}
							</div>
						)
					})}
					{usual.length > 0 && <small className={s.muted}>Falta anotar, si aplica: {usual.map((r) => PAY_ROLE_LABEL[r].toLowerCase()).join(", ")}.</small>}
					<b className={s.ckAddT}><Plus size={15} strokeWidth={3} /> Agregar pago</b>
					<div className={s.ckAdd}>
						{PAY_ROLES.map((r) => { const Icon = ROLE_ICON[r]; return <button key={r} type="button" className={usual.includes(r) ? s.ckUsual : ""} aria-label={`Agregar pago: ${PAY_ROLE_LABEL[r]}`} onClick={() => addPay(r)}><Icon size={20} /><small>{ROLE_SHORT[r]}</small></button> })}
					</div>
					{paySum > 0 && paySum !== b.cost && (
						<small className={s.muted}>En Finanzas el costo es {typeof b.cost === "number" ? money(b.cost) : "sin anotar"}. <button type="button" className={s.linkBtn} onClick={() => apply({}, { cost: paySum })}>Poner {money(paySum)}</button></small>
					)}
					{(pays.length === 0 || prov.state === "na") && buttons(prov, "Ya pagué", "No aplica")}
				</div>

				{status === "error" && <p className={s.error}>No se guardó el último cambio: {error}. Cierra y vuelve a abrir para ver lo que sí quedó.</p>}
				<div className={s.modalFoot}>
					<span className={s.muted}>{status === "saving" ? "Guardando…" : status === "saved" ? "✓ Guardado" : status === "error" ? "" : "Se guarda solo"}</span>
					<div className={s.row}>
						<button type="button" className={s.btn} onClick={onEdit}>Editar reserva</button>
						<button type="button" className={`${s.btn} ${s.btnOn}`} onClick={onClose}>Cerrar</button>
					</div>
				</div>
			</div>
		</div>
	)
}
