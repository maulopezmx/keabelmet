"use client"

import { useState } from "react"
import { AlertTriangle, Anchor, Backpack, BriefcaseMedical, CalendarDays, Camera, Check, CupSoda, Cylinder, Footprints, Glasses, HeartPulse, LifeBuoy, Package, Plus, Shirt, Umbrella, UserCheck, Users, Utensils, Weight, Wind, X, type LucideIcon } from "lucide-react"
import s from "./ReservasPanel.module.css"
import { dayGear, gearItems, stockOf, type GearItem, type GearKey, type Mode } from "@/lib/gear"
import type { Checklist, CheckPatch } from "@/lib/checklist"
import type { InventoryItem } from "@/lib/finance-calc"
import type { ParticipantInfo } from "@/lib/participants"

const ICON: Record<GearKey, LucideIcon> = {
	visor: Glasses, aletas: Footprints, neopreno: Shirt, chaleco: LifeBuoy, tanque: Cylinder, bcd: Backpack, regulador: Wind, plomos: Weight,
	guia: UserCheck, boya: Anchor, oxigeno: HeartPulse, botiquin: BriefcaseMedical, agua: CupSoda, comida: Utensils, playa: Umbrella, camara: Camera,
}
const iconOf = (key: string) => (ICON as Record<string, LucideIcon>)[key] ?? Package

/** Dos botones grandes: vamos nosotros o va un tercero. */
export function ModePick({ mode, onPick, small }: { mode: Mode | ""; onPick: (m: Mode | "") => void; small?: boolean }) {
	const opt = (m: Mode, Icon: LucideIcon, label: string, note: string) => (
		<button type="button" className={`${s.ckMode} ${mode === m ? s.ckBigOn : ""}`} aria-pressed={mode === m} onClick={() => onPick(mode === m ? "" : m)}>
			<Icon size={small ? 20 : 30} /><span><b>{label}</b>{!small && <small>{note}</small>}</span>
		</button>
	)
	return <div className={s.ckModes}>{opt("nosotros", UserCheck, "Vamos nosotros", "Preparamos el equipo")}{opt("tercero", Users, "Va un tercero", "Él pone el equipo")}</div>
}

/** Tarjetas de equipo: se toca y queda listo. */
export function GearTiles({ items, inventory, onToggle, onSkip }: { items: GearItem[]; inventory: InventoryItem[]; onToggle: (i: GearItem) => void; onSkip?: (i: GearItem) => void }) {
	return (
		<div className={s.ckTiles}>
			{items.map((i) => {
				const Icon = iconOf(i.key)
				const have = stockOf(i.key, inventory)
				const short = i.state !== "na" && have !== null && have < i.qty
				return (
					<div key={i.key} className={s.ckGear}>
						<button type="button" className={`${s.ckTile} ${i.state === "ok" ? s.ckTileOk : i.state === "na" ? s.ckTileNa : ""}`} aria-pressed={i.state === "ok"} aria-label={`${i.label}, ${i.qty}: ${i.state === "ok" ? "listo" : i.state === "na" ? "no hace falta" : "falta"}`} onClick={() => onToggle(i)}>
							<span className={s.ckIcon}><Icon size={26} />{i.state === "ok" && <i><Check size={13} strokeWidth={4} /></i>}</span>
							<b>{i.qty > 1 && <em>{i.qty} </em>}{i.label}</b>
							{i.state === "na" ? <span className={s.ckNote}>No hace falta</span> : i.detail && <span className={s.ckNote}>{i.detail}</span>}
							{short && <span className={s.ckShort}><AlertTriangle size={13} /> Hay {have}</span>}
						</button>
						{onSkip && i.state === "todo" && <button type="button" className={s.ckSkip} aria-label={`${i.extra ? "Quitar" : "No hace falta"}: ${i.label}`} title={i.extra ? "Quitar" : "No hace falta"} onClick={() => onSkip(i)}><X size={14} /></button>}
					</div>
				)
			})}
		</div>
	)
}

/** Dentro de la reserva: quién va y qué equipo hay que llevar. */
export function GearSection({ booking, c, info, inventory, apply }: { booking: { activity: string; people: number }; c: Checklist; info: ParticipantInfo | null; inventory: InventoryItem[]; apply: (p: CheckPatch) => void }) {
	const [extra, setExtra] = useState("")
	const items = gearItems(booking, c, info)
	const left = items.filter((i) => i.state === "todo")
	function add() {
		const label = extra.trim()
		if (!label) return
		apply({ extras: [...c.extras, { id: `x${Date.now().toString(36)}`, label }] })
		setExtra("")
	}
	return (
		<>
			<h4 className={s.ckSec}><UserCheck size={16} /> ¿Quién va?</h4>
			<ModePick mode={c.mode} onPick={(mode) => apply({ mode })} />
			{c.mode && (
				<>
					<h4 className={s.ckSec}><Backpack size={16} /> {c.mode === "nosotros" ? `Equipo para llevar · ${items.filter((i) => i.state === "ok").length}/${items.filter((i) => i.state !== "na").length}` : "¿Llevamos algo nosotros?"}</h4>
					{items.length > 0 && <GearTiles items={items} inventory={inventory} onToggle={(i) => apply({ gear: { [i.key]: i.state === "todo" ? i.qty : 0 } })} onSkip={(i) => (i.extra ? apply({ extras: c.extras.filter((x) => x.id !== i.key) }) : apply({ gear: { [i.key]: "na" } }))} />}
					<div className={s.ckExtra}>
						<input className={s.input} aria-label="Agregar otra cosa" placeholder="Agregar otra cosa" value={extra} maxLength={60} onChange={(e) => setExtra(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} />
						<button type="button" className={s.ckBig} aria-label="Agregar" disabled={!extra.trim()} onClick={add}><Plus size={18} /></button>
					</div>
					{left.length > 1 && <button type="button" className={`${s.ckBig} ${s.ckAll}`} onClick={() => apply({ gear: Object.fromEntries(left.map((i) => [i.key, i.qty])) })}><Check size={18} /> Todo el equipo listo</button>}
				</>
			)}
		</>
	)
}

type Row = { id: string; name: string; dateISO: string; activity: string; activityLabel: string; people: number; c: Checklist; info: ParticipantInfo | null }

/** Suma de lo que hay que preparar cada día. */
export function GearDays({ rows, inventory, onSave, dayLabel }: { rows: Row[]; inventory: InventoryItem[]; onSave: (id: string, p: CheckPatch) => Promise<void>; dayLabel: (iso: string) => string }) {
	const [busy, setBusy] = useState(false)
	const [error, setError] = useState("")
	async function run(jobs: [string, CheckPatch][]) {
		setBusy(true)
		setError("")
		try {
			for (const [id, p] of jobs) await onSave(id, p)
		} catch (e) {
			setError(e instanceof Error ? e.message : "Revisa tu internet")
		}
		setBusy(false)
	}
	const days = [...new Set(rows.map((r) => r.dateISO))].sort()
	return (
		<fieldset className={s.ckDays} disabled={busy} aria-busy={busy}>
			{error && <p className={s.error}>No se guardó: {error}</p>}
			{days.map((d) => {
				const list = rows.filter((r) => r.dateISO === d)
				const gear = dayGear(list.map((r) => ({ id: r.id, activity: r.activity, items: gearItems(r, r.c, r.info) })))
				const ready = gear.filter((g) => g.state === "ok").length
				const open = list.filter((r) => !r.c.mode)
				return (
					<section key={d} className={s.ckDay}>
						<h4><CalendarDays size={18} /> {dayLabel(d)}{gear.length > 0 && <span className={ready === gear.length ? s.ckDayOk : ""}>{ready === gear.length ? "Todo listo" : `${ready}/${gear.length}`}</span>}</h4>
						{open.map((r) => (
							<div key={r.id} className={s.ckAsk}>
								<p><b>{r.activityLabel}</b> · {r.name || "(sin nombre)"} · {r.people} — ¿quién va?</p>
								<ModePick small mode="" onPick={(mode) => run([[r.id, { mode }]])} />
							</div>
						))}
						{gear.length > 0 && (
							<GearTiles
								items={gear}
								inventory={inventory}
								onToggle={(i) => {
									const g = gear.find((x) => x.key === i.key)!
									const by = new Map<string, Record<string, number>>()
									for (const p of g.parts) by.set(p.id, { ...by.get(p.id), [p.key]: g.state === "ok" ? 0 : p.qty })
									run([...by].map(([id, v]) => [id, { gear: v }]))
								}}
							/>
						)}
						{!gear.length && !open.length && <p className={s.muted}>Va un tercero: no hay equipo que preparar.</p>}
					</section>
				)
			})}
		</fieldset>
	)
}
