"use client"

import { useState } from "react"
import { AlertTriangle, BookUser, Check, Clock, Copy, Mail, Map as MapIcon, MapPin, MessageCircle, Minus, Phone, Plus, Ship, Ticket, Trash2, User, UserCheck, Users, type LucideIcon } from "lucide-react"
import s from "./ReservasPanel.module.css"
import { PLACES, SLOTS, TELL_TEXT, VIAS, VIA_LABEL, clientMessage, crewMessage, crewOf, crewState, hostOf, hour, isMapsUrl, mapOf, missingPlan, seatsTotal, sigOf, tellState, type Contact, type TellKey, type TellState, type Via } from "@/lib/comms"
import { tripReady, type CheckBooking, type CheckItem, type Checklist, type CheckPatch } from "@/lib/checklist"
import type { ParticipantInfo } from "@/lib/participants"

type Booking = CheckBooking & { activityLabel: string; phone: string }
const VIA_ICON: Record<Via, LucideIcon> = { whatsapp: MessageCircle, llamada: Phone, correo: Mail, persona: Users, yo: UserCheck }
const day = (iso: string) => (iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-MX", { day: "numeric", month: "short", timeZone: "UTC" }) : "")
const cls = (t: TellState) => (t === "ok" ? s.ckKnowOk : t === "told" ? s.ckKnowMid : "")

/** Lugares de más o de menos contra las personas de la reserva. */
export function seatsAlert(b: CheckBooking, c: Checklist): string {
	const n = seatsTotal(c)
	if (!n || n === b.people) return ""
	return n > b.people ? `Apartaste ${n} lugares y solo van ${b.people}` : `Apartaste ${n} lugares y van ${b.people}`
}

/** "Salida lista" o, si falta algo, quién no sabe todavía. */
export function TripStatus({ items, ...rest }: { items: CheckItem[]; b: Booking; c: Checklist; info: ParticipantInfo | null }) {
	return tripReady(items) ? <span className={s.ckReady}><Check size={20} strokeWidth={3} /> Salida lista</span> : <KnowBadges {...rest} />
}

/** Las dos respuestas que importan: ¿ya sabe el cliente?, ¿ya sabe quien lo recibe? */
function KnowBadges({ b, c, info }: { b: Booking; c: Checklist; info: ParticipantInfo | null }) {
	const one = (Icon: LucideIcon, who: string, t: TellState) => (
		<span className={`${s.ckKnow} ${cls(t)}`}><Icon size={18} /><span><b>{who}</b><small>{TELL_TEXT[t]}</small></span>{t === "ok" && <Check size={16} strokeWidth={3} />}</span>
	)
	const alert = seatsAlert(b, c)
	return (
		<span className={s.ckKnows}>
			{one(User, "Cliente", tellState("client", b, c, info))}
			{one(Ship, "Quien recibe", crewState(b, c, info))}
			{alert && <span className={s.ckAlert}><AlertTriangle size={16} /> {alert}</span>}
		</span>
	)
}

function TellCard({ k, title, sub, icon: Icon, state, c, sig, blocked, messages, phone, today, apply }: { k: TellKey; title: string; sub: string; icon: LucideIcon; state: TellState; c: Checklist; sig: string; blocked: string; messages: { label: string; text: string }[]; phone: string; today: string; apply: (p: CheckPatch) => void }) {
	const [copied, setCopied] = useState("")
	const [pick, setPick] = useState(false)
	const t = c.tell[k]
	const digits = phone.replace(/\D/g, "")
	const wa = digits.length === 10 ? `52${digits}` : digits
	async function copy(m: { label: string; text: string }) {
		try {
			await navigator.clipboard.writeText(m.text)
			setCopied(m.label)
		} catch {
			window.prompt("Copia el mensaje:", m.text)
		}
	}
	const tell = (via: Via) => {
		apply({ tell: { [k]: { via, at: today, sig, confirmed: via === "yo" } } })
		setPick(false)
	}
	const waiting = state === "none" || state === "stale"
	return (
		<div className={`${s.ckTell} ${state === "ok" ? s.ckMoneyOk : ""}`}>
			<div className={s.ckMoneyTop}>
				<span className={`${s.ckIcon} ${cls(state)}`}><Icon size={26} /></span>
				<div><small>{sub}</small><b className={s.ckTellName}>{title}</b><span className={`${s.ckTellState} ${cls(state)}`}>{state === "ok" && <Check size={15} strokeWidth={3} />} {TELL_TEXT[state]}</span></div>
			</div>
			{t && <small className={s.muted}>{t.via === "yo" ? "Lo lleva quien marcó esta reserva" : `Aviso: ${VIA_LABEL[t.via]}, el ${day(t.at)}`}</small>}
			{waiting && blocked && <small className={s.ckBlocked}>{blocked}</small>}
			{waiting && !blocked && (
				<>
					<div className={s.ckBtns}>
						{messages.map((m) => <button key={m.label} type="button" className={s.ckBig} onClick={() => copy(m)}>{copied === m.label ? <Check size={18} /> : <Copy size={18} />} {copied === m.label ? "Copiado" : m.label}</button>)}
						{wa.length > 10 && <a className={s.ckBig} href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Abrir chat</a>}
					</div>
					<details className={s.ckMsg}><summary>Ver mensaje</summary><pre>{messages[0].text}</pre></details>
				</>
			)}
			{waiting && (!blocked || k !== "client") && !(pick && !blocked) && (
				<div className={s.ckBtns}>
					{!blocked && <button type="button" className={`${s.ckBig} ${s.ckBigOn}`} onClick={() => setPick(true)}><Check size={18} /> Ya le avisé</button>}
					{k !== "client" && <button type="button" className={s.ckBig} onClick={() => tell("yo")}><UserCheck size={18} /> Soy yo, ya sé</button>}
				</div>
			)}
			{waiting && pick && !blocked && (
				<div className={s.ckVias}>
					{VIAS.filter((v) => v !== "yo").map((v) => { const V = VIA_ICON[v]; return <button key={v} type="button" onClick={() => tell(v)}><V size={22} /><small>{VIA_LABEL[v]}</small></button> })}
				</div>
			)}
			{t && !waiting && (
				<div className={s.ckBtns}>
					{state === "told" && <button type="button" className={`${s.ckBig} ${s.ckBigOn}`} onClick={() => apply({ tell: { [k]: { ...t, confirmed: true } } })}><Check size={18} /> Ya me confirmó</button>}
					<button type="button" className={s.ckBig} onClick={() => apply({ tell: { [k]: null } })}>Deshacer</button>
				</div>
			)}
		</div>
	)
}

/** Lugares que se apartaron con el operador, para no apartar dos veces. */
function SeatsCard({ b, c, today, apply }: { b: Booking; c: Checklist; today: string; apply: (p: CheckPatch) => void }) {
	const total = seatsTotal(c)
	const left = b.people - total
	const [n, setN] = useState<number | null>(null)
	const [who, setWho] = useState<string | null>(null)
	const num = n ?? Math.max(1, left)
	const name = who ?? b.captain
	const alert = seatsAlert(b, c)
	function add() {
		if (num > left) {
			const before = c.seats.map((x) => `• ${x.n} con ${x.who || "alguien"}${x.at ? ` el ${day(x.at)}` : ""}`).join("\n")
			if (!confirm(`¡Ojo! Esta reserva es de ${b.people} y quedarías con ${total + num} lugares apartados.${before ? `\n\nYa apartaste:\n${before}` : ""}\n\n¿De verdad quieres anotar ${num} más?`)) return
		}
		apply({ seats: [...c.seats, { id: `s${Date.now().toString(36)}`, who: name.trim(), n: num, at: today }] })
		setN(null)
		setWho(null)
	}
	return (
		<div className={`${s.ckTell} ${total === b.people ? s.ckMoneyOk : ""}`}>
			<div className={s.ckMoneyTop}>
				<span className={`${s.ckIcon} ${total === b.people ? s.ckKnowOk : ""}`}><Ticket size={26} /></span>
				<div><small>Lugares apartados</small><b>{total} de {b.people}</b></div>
			</div>
			{alert && <span className={s.ckAlert}><AlertTriangle size={18} /> {alert}. {left < 0 ? `Cancela ${-left}.` : `Faltan ${left}.`}</span>}
			{c.seats.map((x) => (
				<div key={x.id} className={s.ckSeat}><Ticket size={18} /><span><b>{x.n}</b> con {x.who || "alguien"}{x.at && <small> · {day(x.at)}</small>}</span><button type="button" aria-label={`Quitar ${x.n} lugares con ${x.who}`} onClick={() => confirm(`¿Quitar los ${x.n} lugares con ${x.who || "alguien"}? Acuérdate de avisarle también.`) && apply({ seats: c.seats.filter((q) => q.id !== x.id) })}><Trash2 size={17} /></button></div>
			))}
			{left === 0 ? <small className={s.muted}>Ya están completos. No apartes más.</small> : left > 0 && (
				<>
					<input className={s.input} aria-label="Con quién apartaste" placeholder="¿Con quién apartaste?" value={name} maxLength={80} onChange={(e) => setWho(e.target.value)} />
					<div className={s.ckSeatAdd}>
						<button type="button" aria-label="Un lugar menos" disabled={num <= 1} onClick={() => setN(num - 1)}><Minus size={18} /></button>
						<output>{num}</output>
						<button type="button" aria-label="Un lugar más" onClick={() => setN(num + 1)}><Plus size={18} /></button>
						<button type="button" className={`${s.ckBig} ${s.ckBigOn}`} disabled={!name.trim()} onClick={add}><Check size={18} /> Ya los aparté</button>
					</div>
				</>
			)}
		</div>
	)
}

/** Opciones guardadas: se toca una y se llena sola. Se abre si el dato falta. */
function Saved({ title, open, items }: { title: string; open: boolean; items: { key: string; label: string; note?: string; on: boolean; pick: () => void }[] }) {
	const [shown, setShown] = useState(open)
	const [was, setWas] = useState(open)
	if (was !== open) {
		setWas(open)
		setShown(open)
	}
	if (!items.length) return null
	return (
		<div className={s.ckSaved}>
			<button type="button" className={s.ckSavedT} aria-expanded={shown} onClick={() => setShown(!shown)}><BookUser size={16} /> {title} {shown ? "▴" : "▾"}</button>
			{shown && <div>{items.map((i) => <button key={i.key} type="button" className={i.on ? s.ckBigOn : ""} aria-pressed={i.on} onClick={i.pick}><b>{i.label}</b>{i.note && <small>{i.note}</small>}</button>)}</div>}
		</div>
	)
}

/** Contactos que ya recibieron gente. */
export function SavedContacts({ contacts, current, open, onPick }: { contacts: Contact[]; current: string; open: boolean; onPick: (c: Contact) => void }) {
	const same = (n: string) => n.trim().toLowerCase() === current.trim().toLowerCase()
	const list = [...contacts.filter((x) => same(x.name)), ...contacts.filter((x) => !same(x.name))]
	return <Saved title="Contactos ya usados" open={open} items={list.map((x) => ({ key: x.name, label: x.name, note: x.phone || "Sin teléfono", on: same(x.name), pick: () => onPick(x) }))} />
}

/** Dentro de la reserva: datos de la salida, lugares y los dos avisos. */
export function CommsSection({ b, c, info, today, contacts, apply, field }: { b: Booking; contacts: Contact[]; c: Checklist; info: ParticipantInfo | null; today: string; apply: (p: CheckPatch) => void; field: (props: { label: string; type?: string; inputMode?: "tel"; value: string; onCommit: (v: string) => void }) => React.ReactNode }) {
	const miss = missingPlan(b, c)
	const blocked = miss.length ? `Primero pon: ${miss.join(", ")}.` : ""
	const crew = crewOf(b, c)
	const map = mapOf(c)
	const mine = (a: string[]) => a.includes(b.activity)
	const places = [...PLACES].sort((x, y) => Number(mine(y.activities)) - Number(mine(x.activities)))
	const late = !!c.checkin && !!c.time && c.checkin > c.time
	const row = (Icon: LucideIcon, el: React.ReactNode) => <div className={s.ckRow}><Icon size={20} />{el}</div>
	return (
		<>
			{(c.mode === "tercero" || !c.mode || c.seats.length > 0) && (<section id="ck-lugares"><h4 className={s.ckSec}><Ticket size={16} /> Lugares apartados</h4><p className={s.ckHelp}>Anótalos en cuanto los apartes con el operador. Así nadie los aparta dos veces.</p><SeatsCard b={b} c={c} today={today} apply={apply} /></section>)}

			<section id="ck-datos">
			<h4 className={s.ckSec}><MapPin size={16} /> Hora, lugar y quién recibe</h4>
			<p className={s.ckHelp}>Con estos datos se arman solos los mensajes de abajo.</p>
			<div className={s.ckRows}>
				<Saved title="Horarios de este tour" open={!c.checkin && !c.time} items={(SLOTS[b.activity] ?? []).map((x) => ({ key: x.time, label: `Salida ${hour(x.time)}`, note: `Check-in ${hour(x.checkin)}`, on: c.time === x.time && c.checkin === x.checkin, pick: () => apply(x) }))} />
				{row(Clock, field({ label: "Hora de check-in (a la que debe llegar)", type: "time", value: c.checkin, onCommit: (v) => apply({ checkin: v }) }))}
				{row(Ship, field({ label: "Hora de salida", type: "time", value: c.time, onCommit: (v) => apply({ time: v }) }))}
				{late && <small className={s.ckBlocked}>El check-in quedó después de la salida. Revisa las horas.</small>}
				{row(MapPin, field({ label: "¿Dónde se ven?", value: c.meet, onCommit: (v) => apply({ meet: v, meetMap: "" }) }))}
				<Saved title="Lugares guardados" open={!c.meet} items={places.map((p) => ({ key: p.name, label: p.name, on: map === p.map, pick: () => apply({ meet: p.name, meetMap: "" }) }))} />
				{c.meet && map && <a className={s.ckMap} href={map} target="_blank" rel="noopener noreferrer"><MapIcon size={18} /> El mensaje lleva este mapa. Tócalo para revisarlo</a>}
				{c.meet && (!map || c.meetMap) && row(MapIcon, field({ label: "Link de Google Maps (pégalo aquí)", value: c.meetMap, onCommit: (v) => (v && !isMapsUrl(v) ? alert("Ese no parece un link de Google Maps. Abre el lugar en Maps, toca Compartir y copia el link.") : apply({ meetMap: v })) }))}
				{row(User, field({ label: "¿A quién busca el cliente?", value: hostOf(b, c), onCommit: (v) => apply({ contactName: v }) }))}
				{row(Phone, field({ label: "Teléfono de quien recibe", inputMode: "tel", value: c.contactPhone, onCommit: (v) => apply({ contactPhone: v }) }))}
				<SavedContacts contacts={contacts} current={hostOf(b, c)} open={!hostOf(b, c) || !c.contactPhone} onPick={(x) => apply({ contactName: x.name, contactPhone: x.phone })} />
			</div>

			</section>
			<section id="ck-avisos">
			<h4 className={s.ckSec}><MessageCircle size={16} /> ¿Ya saben todo?</h4>
			<p className={s.ckHelp}>Copia el mensaje y mándalo tú: el panel no lo envía. Marca “Ya me confirmó” solo cuando te contesten.</p>
			<TellCard k="client" icon={User} sub="El cliente" title={b.name || "(sin nombre)"} state={tellState("client", b, c, info)} c={c} sig={sigOf("client", b, c, info)} blocked={blocked} phone={b.phone} messages={[{ label: "Copiar mensaje", text: clientMessage(b, c, "es") }, { label: "En inglés", text: clientMessage(b, c, "en") }]} today={today} apply={apply} />
			{crew.map((p) => (
				<TellCard key={p.key} k={p.key} icon={Ship} sub={p.role} title={p.name} state={tellState(p.key, b, c, info)} c={c} sig={sigOf(p.key, b, c, info)} blocked={blocked} phone={p.name === hostOf(b, c) ? c.contactPhone : ""} messages={[{ label: "Copiar mensaje", text: crewMessage(b, c, info, p.name) }]} today={today} apply={apply} />
			))}
			{!crew.length && <div className={s.ckTell}><div className={s.ckMoneyTop}><span className={s.ckIcon}><Ship size={26} /></span><div><small>Quien los recibe</small><b className={s.ckTellName}>Sin asignar</b><span className={s.ckTellState}>Ponlo arriba, en “Quién se encarga”</span></div></div></div>}
			</section>
		</>
	)
}
