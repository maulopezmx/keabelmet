"use client"

import { useMemo, useState } from "react"
import s from "./ReservasPanel.module.css"
import { currencyConfig, type Currency } from "@/config/currency"
import { useCurrency } from "@/contexts/CurrencyContext"
import { kindOf, keabelmetShare, monthDays, packageSales, saleOf, type Expense, type FinBooking, type StripeFee } from "@/lib/finance-calc"

type GBooking = FinBooking & { name?: string; activityLabel?: string }

const WEEK = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"]
const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"]
/** Formateadores en la moneda elegida (las cuentas siempre se hacen en MXN y aquí solo se convierten). */
const formatters = (c: Currency) => {
	const rate = currencyConfig.exchangeRates[c]
	const sym = currencyConfig.symbols[c]
	const money = (n: number) => `${n < 0 ? "−" : ""}${sym}${Math.round(Math.abs(n) * rate).toLocaleString("en-US")}`
	/** Montos cortos para la cuadrícula: $2.5K, $930. */
	const short = (n: number) => {
		const a = Math.abs(n) * rate
		const v = a >= 1000 ? `${sym}${(a / 1000).toFixed(a >= 10000 ? 0 : 1).replace(/\.0$/, "")}K` : `${sym}${Math.round(a)}`
		return `${n < 0 ? "−" : ""}${v}`
	}
	return { money, short }
}
const iso = (y: number, m: number, d: number) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`

/** Ganancias día por día: calendario verde/rojo con la utilidad de cada día y el resumen del mes. */
export default function PanelGanancias({ bookings, expenses, stripeFees }: { bookings: GBooking[]; expenses: Expense[]; stripeFees: Record<string, StripeFee> }) {
	const now = new Date()
	const { currency, setCurrency } = useCurrency()
	const { money, short } = formatters(currency)
	const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() + 1 })
	const [sel, setSel] = useState<string | null>(null)
	const days = useMemo(() => monthDays(bookings, expenses, ym.y, ym.m, stripeFees), [bookings, expenses, stripeFees, ym])

	// Solo cuenta lo que ya pasó: la ganancia de cada día se libera cuando llega ese día.
	const todayISO = iso(now.getFullYear(), now.getMonth() + 1, now.getDate())
	const all = [...days.values()]
	const list = all.filter((d) => d.dateISO <= todayISO)
	const upcoming = all.filter((d) => d.dateISO > todayISO).reduce((a, d) => a + d.bookings, 0)
	const monthStarted = iso(ym.y, ym.m, 1) <= todayISO
	const monthOver = iso(ym.y, ym.m, new Date(ym.y, ym.m, 0).getDate()) <= todayISO
	const sum = (k: "net" | "sales" | "costs" | "profit" | "opex" | "fees" | "salesNoCost" | "missingCost" | "bookings" | "people") => list.reduce((a, d) => a + d[k], 0)
	const net = sum("net")
	const active = list.filter((d) => Math.round(d.net) !== 0)
	const green = active.filter((d) => d.net > 0)
	const red = active.filter((d) => d.net < 0)
	const best = active.reduce<typeof list[number] | null>((a, d) => (!a || d.net > a.net ? d : a), null)
	const worst = red.reduce<typeof list[number] | null>((a, d) => (!a || d.net < a.net ? d : a), null)
	const tourDays = list.filter((d) => d.bookings > 0).length

	const first = new Date(ym.y, ym.m - 1, 1)
	const lead = (first.getDay() + 6) % 7 // lunes = 0
	const nDays = new Date(ym.y, ym.m, 0).getDate()
	const move = (delta: number) => {
		setSel(null)
		setYm(({ y, m }) => {
			const d = new Date(y, m - 1 + delta, 1)
			return { y: d.getFullYear(), m: d.getMonth() + 1 }
		})
	}

	const saleMap = useMemo(() => packageSales(bookings), [bookings])
	const saleFor = (b: GBooking) => saleMap.get(b) ?? saleOf(b)
	const selFuture = !!sel && sel > todayISO
	const selDay = sel && !selFuture ? days.get(sel) : undefined
	const selBookings = sel ? bookings.filter((b) => b.status === "active" && b.dateISO === sel && (saleFor(b) || b.cost)) : []
	const selExpenses = sel ? expenses.filter((e) => e.dateISO.slice(0, 10) === sel && kindOf(e) === "operacion") : []

	return (
		<div>
			<div className={s.monthBar}>
				<button className={s.btn} onClick={() => move(-1)} aria-label="Mes anterior">‹</button>
				<h2 className={s.month}>{MONTHS[ym.m - 1]} {ym.y}</h2>
				<button className={s.btn} onClick={() => move(1)} aria-label="Mes siguiente">›</button>
				<button className={s.btn} onClick={() => { setSel(null); setYm({ y: now.getFullYear(), m: now.getMonth() + 1 }) }}>Hoy</button>
				<span style={{ display: "inline-flex", gap: 4, marginLeft: "auto" }} role="group" aria-label="Moneda">
					{currencyConfig.available.map((c) => (
						<button key={c} className={`${s.btn} ${c === currency ? s.btnOn : ""}`} onClick={() => setCurrency(c)} aria-pressed={c === currency}>{c}</button>
					))}
				</span>
			</div>
			{currency !== "MXN" && (
				<p className={s.muted} style={{ margin: "0 0 8px" }}>
					Montos en {currency} con tipo de cambio aproximado: 1 {currency} = ${(1 / currencyConfig.exchangeRates[currency]).toFixed(2)} MXN. Las cuentas se hacen en pesos.
				</p>
			)}

			<div className={s.layout}>
				<div>
					<div className={s.cal}>
						{WEEK.map((w) => <div key={w} className={s.wd}>{w}</div>)}
						{Array.from({ length: lead }, (_, i) => <div key={`e${i}`} />)}
						{Array.from({ length: nDays }, (_, i) => {
							const d = iso(ym.y, ym.m, i + 1)
							const future = d > todayISO
							const v = future ? undefined : days.get(d)
							const n = v ? Math.round(v.net) : 0
							const tone = n > 0 ? s.pDayUp : n < 0 ? s.pDayDown : ""
							return (
								<button key={d} className={`${s.pDay} ${tone} ${sel === d ? s.dayOn : ""} ${d === todayISO ? s.today : ""}`} style={future ? { opacity: 0.4 } : undefined} onClick={() => setSel(sel === d ? null : d)}>
									<span className={s.dnum}>{i + 1}</span>
									{n !== 0 && <span className={s.pAmt}>{short(n)}</span>}
									{v && v.missingCost > 0 && <span className={s.pWarn} title="Hay reservas sin costo capturado">⚠<span className={s.pWarnTxt}> sin costo</span></span>}
								</button>
							)
						})}
					</div>
				</div>

				<div>
					<div className={s.card}>
						<div className={s.muted}>{!monthStarted ? `${MONTHS[ym.m - 1]} todavía no empieza` : `Utilidad de ${MONTHS[ym.m - 1].toLowerCase()}${monthOver ? "" : ` al día ${now.getDate()}`}`}</div>
						<div className={net >= 0 ? s.pBigUp : s.pBigDown}>{net >= 0 ? "+" : ""}{money(net)}</div>
						<div className={s.pRecord}>
							<span><b className={s.pUp}>{green.length}</b> días en verde</span>
							<span><b className={s.pDown}>{red.length}</b> en rojo</span>
							<span><b>{tourDays}</b> con salidas</span>
						</div>
						<table className={s.pTable}>
							<tbody>
								<tr><td>Ventas{sum("salesNoCost") > 0 ? " con costo" : ""}</td><td>{money(sum("sales") - sum("salesNoCost"))}</td></tr>
								<tr><td>Costos de los tours</td><td>−{money(sum("costs"))}</td></tr>
								<tr><td>Gastos de operación</td><td>−{money(sum("opex"))}</td></tr>
								<tr><td>Comisiones de Stripe</td><td>−{money(sum("fees"))}</td></tr>
								<tr><td><b>Utilidad</b></td><td><b>{money(net)}</b></td></tr>
								<tr><td>Reservas · personas</td><td>{sum("bookings")} · {sum("people")}</td></tr>
								{tourDays > 0 && <tr><td>Promedio por día con salidas</td><td>{money(net / tourDays)}</td></tr>}
								{best && <tr><td>Mejor día</td><td className={s.pUp}>{Number(best.dateISO.slice(8))} · {money(best.net)}</td></tr>}
								{worst && <tr><td>Peor día</td><td className={s.pDown}>{Number(worst.dateISO.slice(8))} · {money(worst.net)}</td></tr>}
							</tbody>
						</table>
						{upcoming > 0 && (
							<p className={s.muted} style={{ marginTop: 10 }}>
								📅 {upcoming} reserva(s) por venir este mes. Su ganancia aparece el día del tour.
							</p>
						)}
						{sum("missingCost") > 0 && (
							<p className={s.muted} style={{ marginTop: 10 }}>
								⚠ {sum("missingCost")} reserva(s) sin costo capturado ({money(sum("salesNoCost"))} en ventas) todavía no cuentan en la utilidad.
							</p>
						)}
					</div>

					{sel && (
						<div className={s.card}>
							<h3>{Number(sel.slice(8))} de {MONTHS[ym.m - 1].toLowerCase()}</h3>
							{selFuture ? (
								<p className={s.muted}>Todavía no llega este día. Su ganancia aparece cuando pase.</p>
							) : !selDay ? (
								<p className={s.muted}>Sin movimientos este día.</p>
							) : (
								<>
									{selBookings.map((b, i) => (
										<div key={b.id ?? i} className={s.pLine}>
											<span>{b.name || "Reserva"} · {b.activityLabel} · {b.people} p.</span>
											<span>{typeof b.cost === "number" ? <b className={saleFor(b) - b.cost >= 0 ? s.pUp : s.pDown}>{money(saleFor(b) - b.cost)}</b> : <span className={s.muted}>{money(saleFor(b))} · sin costo</span>}</span>
										</div>
									))}
									{selExpenses.map((e) => (
										<div key={e.id} className={s.pLine}>
											<span>{e.item || e.category || "Gasto"}</span>
											<b className={s.pDown}>−{money(keabelmetShare(e))}</b>
										</div>
									))}
									{selDay.fees > 0 && (
										<div className={s.pLine}><span>Comisiones de Stripe</span><b className={s.pDown}>−{money(selDay.fees)}</b></div>
									)}
									<div className={s.pLine} style={{ borderTop: "1px solid var(--line)", paddingTop: 6 }}>
										<b>Total del día</b>
										<b className={selDay.net >= 0 ? s.pUp : s.pDown}>{money(selDay.net)}</b>
									</div>
								</>
							)}
						</div>
					)}
					<p className={s.muted}>Verde: el día dejó ganancia. Rojo: hubo más gastos que utilidad (por ejemplo, gasolina o publicidad sin salidas ese día). Cada día suma su ganancia cuando llega; Finanzas muestra el mes completo, con lo que ya está reservado.</p>
				</div>
			</div>
		</div>
	)
}
