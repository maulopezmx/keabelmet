"use client"

import { useRef, useState } from "react"
import s from "./ReservasPanel.module.css"
import {
	EMPTY_CHECK,
	PAY_ROLES,
	PAY_ROLE_LABEL,
	checkItems,
	clientMoney,
	mergeCheck,
	paysOf,
	progress,
	providerDebt,
	type CheckBooking,
	type CheckItem,
	type CheckPatch,
	type Checklist,
	type PayRole,
	type ProviderPay,
} from "@/lib/checklist"
import { pendingOf } from "@/lib/finance-calc"
import type { ParticipantInfo } from "@/lib/participants"

type Booking = CheckBooking & { activityLabel: string; phone: string }
type BookingPatch = Partial<Pick<CheckBooking, "captain" | "guide" | "cost" | "settled">>
export type SaveCheck = (id: string, check: CheckPatch, booking?: BookingPatch) => Promise<void>

const money = (n: number) => `$${n.toLocaleString("en-US")}`
const dayLabel = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-MX", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" })
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 86400000).toISOString().slice(0, 10)

export function CheckPill({ p, detail, onClick }: { p: ReturnType<typeof progress>; detail?: boolean; onClick: () => void }) {
	const done = p.todo.length === 0
	return (
		<button type="button" className={`${s.ckPill} ${done ? s.ckDone : ""}`} onClick={onClick}>
			<b>{done ? "✓ Todo listo" : `☑ ${p.done} de ${p.total}`}</b>
			{detail && !done && <span>Falta: {p.todo.slice(0, 2).map((i) => i.label.toLowerCase()).join("; ")}{p.todo.length > 2 ? ` y ${p.todo.length - 2} más` : ""}</span>}
		</button>
	)
}

/** Pestaña: próximas salidas con lo que falta, y las pasadas con dinero pendiente. */
export default function PanelChecklist({ bookings, checks, infoOf, today, onOpen }: { bookings: Booking[]; checks: Record<string, Checklist>; infoOf: (b: Booking) => ParticipantInfo | null; today: string; onOpen: (id: string) => void }) {
	const [onlyTodo, setOnlyTodo] = useState(true)
	const active = bookings.filter((b) => b.status === "active")
	const rows = active.map((b) => {
		const c = checks[b.id] ?? EMPTY_CHECK
		const p = progress(checkItems(b, c, infoOf(b), bookings))
		return { b, c, p, client: pendingOf(b), prov: providerDebt(b, c) }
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

	const card = (r: (typeof rows)[number], onlyMoney = false) => (
		<div key={r.b.id} className={s.ckCard}>
			<div className={s.ckCardTop}>
				<b>{r.b.name || "(sin nombre)"}</b>
				<span>{dayLabel(r.b.dateISO)}{r.c.time ? ` · ${r.c.time}` : ""}</span>
			</div>
			<span className={s.muted}>{r.b.activityLabel} · {r.b.people} pers.{r.b.captain ? ` · ${r.b.captain}` : ""}</span>
			{(r.client > 0 || r.prov > 0) && (
				<div className={s.ckOwe}>
					{r.client > 0 && <span>Te deben {money(r.client)}</span>}
					{r.prov > 0 && <span>Debes a proveedores {money(r.prov)}</span>}
				</div>
			)}
			{onlyMoney ? <button className={s.btn} onClick={() => onOpen(r.b.id)}>Abrir checklist</button> : <CheckPill p={r.p} detail onClick={() => onOpen(r.b.id)} />}
		</div>
	)

	return (
		<div className={s.fin}>
			<div className={s.kpis}>
				<div className={s.kpi}><span className={s.muted}>Próximas reservas</span><b>{next.length}</b></div>
				<div className={s.kpi}><span className={s.muted}>Con algo pendiente</span><b>{next.filter((r) => r.p.todo.length > 0).length}</b></div>
				<div className={s.kpi}><span className={s.muted}>Te deben los clientes</span><b>{money(sum("client"))}</b></div>
				<div className={s.kpi}><span className={s.muted}>Debes a proveedores</span><b>{money(sum("prov"))}</b></div>
			</div>
			<div className={s.detailHead}>
				<h3 className={s.h3}>Próximas salidas</h3>
				<label className={s.muted}><input type="checkbox" checked={onlyTodo} onChange={(e) => setOnlyTodo(e.target.checked)} /> Solo con pendientes</label>
			</div>
			{shown.length ? <div className={s.ckList}>{shown.map((r) => card(r))}</div> : <p className={s.muted}>{next.length ? "Todo listo en las próximas salidas." : "No hay próximas reservas."}</p>}
			{past.length > 0 && (
				<>
					<h3 className={s.h3}>Ya pasaron y falta dinero (últimos 60 días)</h3>
					<div className={s.ckList}>{past.map((r) => card(r, true))}</div>
				</>
			)}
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

export function ChecklistModal({ booking, check, info, all, today, onSave, onClose, onEdit }: { booking: Booking; check: Checklist; info: ParticipantInfo | null; all: Booking[]; today: string; onSave: SaveCheck; onClose: () => void; onEdit: () => void }) {
	const [c, setC] = useState(check)
	const [b, setB] = useState(booking)
	const [status, setStatus] = useState<"" | "saving" | "saved" | "error">("")
	const [error, setError] = useState("")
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
	const setPays = (list: ProviderPay[]) => apply({ pays: list })
	const editPay = (id: string, patch: Partial<ProviderPay>) => setPays(pays.map((x) => (x.id === id ? { ...x, ...patch } : x)))
	const addPay = (role: PayRole) => setPays([...pays, { id: `p${Date.now().toString(36)}`, role, name: role === "capitan" ? b.captain : role === "guia" ? b.guide : "", amount: null, paid: false }])

	const fields: Partial<Record<CheckItem["key"], React.ReactNode>> = {
		captain: <Field aria-label="Nombre del capitán o proveedor" placeholder="Nombre del capitán o proveedor" value={b.captain} onCommit={(v) => apply({}, { captain: v })} />,
		guide: <Field aria-label="Nombre del guía" placeholder="Nombre del guía" value={b.guide} onCommit={(v) => apply({}, { guide: v })} />,
		time: (
			<>
				<Field aria-label="Hora de salida" type="time" value={c.time} onCommit={(v) => apply({ time: v })} />
				<Field aria-label="Punto de encuentro" placeholder="Punto de encuentro" value={c.meet} onCommit={(v) => apply({ meet: v })} />
			</>
		),
		contactSent: (
			<>
				<Field aria-label="Quién los lleva" placeholder="Quién los lleva" value={c.contactName} onCommit={(v) => apply({ contactName: v })} />
				<Field aria-label="Teléfono de quien los lleva" placeholder="Teléfono" inputMode="tel" value={c.contactPhone} onCommit={(v) => apply({ contactPhone: v })} />
			</>
		),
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

	const line = (i: CheckItem) => (
		<div key={i.key} className={`${s.ckItem} ${i.state === "na" ? s.ckNa : ""}`}>
			<div className={s.ckLine}>
				<label>
					<input type="checkbox" checked={i.state === "ok"} disabled={i.auto || i.state === "na" || (locked(i) && cm.inPackage)} onChange={(e) => toggle(i, e.target.checked)} />
					<span>{i.label}{i.hint && <small>{i.hint}</small>}</span>
				</label>
				{!i.auto && i.state !== "ok" && !locked(i) && (
					<button type="button" className={s.linkBtn} onClick={() => apply({ marks: { [i.key]: i.state === "na" ? "" : "na" } })}>{i.state === "na" ? "Sí aplica" : "No aplica"}</button>
				)}
			</div>
			{fields[i.key] && i.state !== "na" && <div className={s.ckFields}>{fields[i.key]}</div>}
		</div>
	)

	return (
		<div className={s.modalBg} onClick={onClose}>
			<div className={s.modal} role="dialog" aria-label={`Checklist de ${b.name}`} onClick={(e) => e.stopPropagation()}>
				<div className={s.ckHead}>
					<div className={s.ckCardTop}><h3>{b.name || "(sin nombre)"}</h3><b className={p.todo.length ? "" : s.pUp}>{p.todo.length ? `${p.done} de ${p.total} listos` : "✓ Todo listo"}</b></div>
					<span className={s.muted}>{dayLabel(b.dateISO)} · {b.activityLabel} · {b.people} pers.{b.phone ? ` · ${b.phone}` : ""}</span>
				</div>

				<h4 className={s.ckSec}>Logística</h4>
				{items.filter((i) => !i.money).map(line)}

				<h4 className={s.ckSec}>Lo que te paga el cliente</h4>
				{line(items.find((i) => i.key === "clientPaid")!)}
				{cm.pending > 0 && !cm.inPackage && (
					<div className={s.ckMoney}>
						<span>Pagado {money(cm.collected)} · <b className={s.bad}>falta {money(cm.pending)}</b></span>
						<button type="button" className={s.btn} onClick={settle}>Ya me pagó el resto</button>
					</div>
				)}
				{cm.pending > 0 && cm.inPackage && <p className={s.muted}>El saldo está anotado en otra actividad del mismo paquete. Márcalo como pagado ahí.</p>}

				<h4 className={s.ckSec}>Lo que pagas tú</h4>
				{line(items.find((i) => i.key === "providersPaid")!)}
				{pays.map((x) => (
					<div key={x.id} className={s.ckPay}>
						<select aria-label="A quién le pagas" className={s.input} value={x.role} onChange={(e) => editPay(x.id, { role: e.target.value as PayRole })}>
							{PAY_ROLES.map((r) => <option key={r} value={r}>{PAY_ROLE_LABEL[r]}</option>)}
						</select>
						<Field aria-label="Nombre" placeholder="Nombre" value={x.name} onCommit={(v) => editPay(x.id, { name: v })} />
						<Field aria-label="Monto" placeholder="$" inputMode="decimal" value={x.amount === null ? "" : String(x.amount)} onCommit={(v) => { const n = Number(v.replace(/[$,\s]/g, "")); editPay(x.id, { amount: v && Number.isFinite(n) ? n : null }) }} />
						<label><input type="checkbox" checked={x.paid} onChange={(e) => editPay(x.id, { paid: e.target.checked, paidAt: e.target.checked ? today : undefined })} />{x.paid && x.paidAt ? `Pagado ${dayLabel(x.paidAt)}` : "Pagado"}</label>
						{c.pays.length > 0 && <button type="button" className={s.linkBtn} aria-label="Quitar pago" onClick={() => setPays(pays.filter((q) => q.id !== x.id))}>✕</button>}
					</div>
				))}
				<div className={s.row}>
					{PAY_ROLES.map((r) => <button key={r} type="button" className={s.btn} onClick={() => addPay(r)}>+ {PAY_ROLE_LABEL[r]}</button>)}
				</div>
				{(paySum > 0 || typeof b.cost === "number") && (
					<div className={s.ckMoney} style={{ marginTop: 10 }}>
						<span>Total {money(paySum)} · {debt ? <b className={s.bad}>debes {money(debt)}</b> : "no debes nada"}</span>
						{paySum > 0 && paySum !== b.cost && (
							<span className={s.muted}>En Finanzas el costo es {typeof b.cost === "number" ? money(b.cost) : "sin anotar"}. <button type="button" className={s.linkBtn} onClick={() => apply({}, { cost: paySum })}>Poner {money(paySum)}</button></span>
						)}
					</div>
				)}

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
