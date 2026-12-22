"use client"

import { useMemo, useState } from "react"
import s from "./ReservasPanel.module.css"
import { currencyConfig, type Currency } from "@/config/currency"
import { useCurrency } from "@/contexts/CurrencyContext"
import type { Expense, StripeFee } from "@/lib/finance-calc"
import {
	ACTIVITY_NAMES,
	GOAL,
	activityStats,
	buildRows,
	countryStats,
	departures,
	periodKeys,
	periodLabel,
	periodTotals,
	todayBcs,
	type AnBooking,
	type Gran,
	type Totals,
} from "@/lib/analytics"

const GRANS: { id: Gran; label: string }[] = [
	{ id: "semana", label: "Semanas" },
	{ id: "mes", label: "Meses" },
	{ id: "trimestre", label: "Trimestres" },
	{ id: "año", label: "Años" },
]

const pct = (v: number | null, d = 0) => (v === null ? "—" : `${(v * 100).toFixed(d)}%`)
/** Tono según la meta: verde si llega, coral si no, rojo si pierde. */
const tone = (m: number | null, goal = GOAL) => (m === null ? "" : m >= goal ? s.anGood : m >= 0 ? s.anLow : s.anNeg)
const mark = (m: number | null, goal = GOAL) => (m === null ? "" : m >= goal ? "✓" : m >= 0 ? "↓" : "✕")

/** Análisis: márgenes reales contra la meta del 30 %, por periodo, actividad y salida; mercados y anticipación. */
export default function PanelAnalisis({ bookings, expenses, stripeFees }: { bookings: AnBooking[]; expenses: Expense[]; stripeFees: Record<string, StripeFee> }) {
	const { currency, rates } = useCurrency()
	const rate = rates[currency as Currency] ?? currencyConfig.exchangeRates[currency as Currency]
	const sym = currencyConfig.symbols[currency as Currency]
	const money = (n: number) => `${n < 0 ? "−" : ""}${sym}${Math.round(Math.abs(n) * rate).toLocaleString("en-US")}`

	const today = todayBcs()
	const years = useMemo(() => {
		const ys = new Set(bookings.filter((b) => b.status === "active" && b.dateISO <= today).map((b) => Number(b.dateISO.slice(0, 4))))
		ys.add(Number(today.slice(0, 4)))
		return [...ys].sort()
	}, [bookings, today])
	const [gran, setGran] = useState<Gran>("mes")
	const [year, setYear] = useState(Number(today.slice(0, 4)))
	const [filter, setFilter] = useState("")
	const [showTable, setShowTable] = useState(false)
	const [hover, setHover] = useState<string | null>(null)

	const { rows, orphanFees } = useMemo(() => buildRows(bookings, stripeFees), [bookings, stripeFees])
	const keys = useMemo(() => periodKeys(gran, year, years, today), [gran, year, years, today])
	const all = useMemo(() => periodTotals(rows, orphanFees, expenses, keys, gran, today, ""), [rows, orphanFees, expenses, keys, gran, today])
	const shown = useMemo(() => (filter ? periodTotals(rows, orphanFees, expenses, keys, gran, today, filter) : all), [filter, all, rows, orphanFees, expenses, keys, gran, today])

	// Rango del análisis por actividad: el mismo que la gráfica.
	const from = gran === "semana" ? keys[0] : gran === "año" ? `${years[0]}-01-01` : `${year}-01-01`
	const to = gran === "año" ? today : gran === "semana" ? today : `${year}-12-31` < today ? `${year}-12-31` : today
	const rangeLabel = gran === "semana" ? "las últimas 12 semanas" : gran === "año" ? "todos los años" : String(year)

	const t = all.total
	const opexShare = t.base > 0 ? (t.opex + (t.fees - rows.filter((r) => r.cost !== null && r.b.dateISO >= from && r.b.dateISO <= to).reduce((a, r) => a + r.fee, 0))) / t.base : 0
	/** Lo que cada tour necesita dejar (antes de gastos) para que al final quede el 30 %. */
	const tourGoal = Math.min(0.9, GOAL + Math.max(0, opexShare))
	const deps = useMemo(() => departures(rows, from, to), [rows, from, to])
	const acts = useMemo(() => activityStats(rows, deps, from, to, tourGoal), [rows, deps, from, to, tourGoal])
	const markets = useMemo(() => countryStats(bookings), [bookings])

	const filterOptions = useMemo(() => {
		const m = new Map<string, string>()
		for (const r of rows) m.set(r.key, r.label)
		return [...m.entries()].sort((a, b) => a[1].localeCompare(b[1]))
	}, [rows])

	const gap = t.base > 0 ? GOAL * t.base - t.profit : 0
	const ideas = buildIdeas(acts, tourGoal, money)

	return (
		<div className={s.fin}>
			<div className={s.anControls}>
				<div className={s.tabs}>
					{GRANS.map((g) => (
						<button key={g.id} className={gran === g.id ? s.tabOn : ""} onClick={() => setGran(g.id)}>{g.label}</button>
					))}
				</div>
				{(gran === "mes" || gran === "trimestre") && (
					<select className={s.anSelect} value={year} onChange={(e) => setYear(Number(e.target.value))} aria-label="Año">
						{years.map((y) => <option key={y} value={y}>{y}</option>)}
					</select>
				)}
				<select className={s.anSelect} value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Actividad">
					<option value="">Todas las actividades</option>
					{filterOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
				</select>
			</div>

			{/* Resumen contra la meta */}
			<div className={s.kpis}>
				<div className={`${s.kpi} ${t.margin !== null && t.margin >= GOAL ? s.kpiGood : s.kpiBad}`}>
					<span className={s.muted}>Utilidad real · {rangeLabel}</span>
					<b>{pct(t.margin, 1)}</b>
					<span className={s.muted}>Meta 30 % · {t.margin === null ? "sin datos" : t.margin >= GOAL ? "✓ la cumples" : `te faltan ${((GOAL - t.margin) * 100).toFixed(1)} puntos`}</span>
				</div>
				<div className={s.kpi}>
					<span className={s.muted}>Te quedó</span>
					<b>{money(t.profit)}</b>
					<span className={s.muted}>de {money(t.base)} en ventas</span>
				</div>
				<div className={s.kpi}>
					<span className={s.muted}>Para llegar al 30 %</span>
					<b>{gap > 0 ? `+${money(gap)}` : "✓"}</b>
					<span className={s.muted}>{gap > 0 ? "más de utilidad en este rango" : "vas arriba de la meta"}</span>
				</div>
				<div className={s.kpi}>
					<span className={s.muted}>Cada tour debe dejar</span>
					<b>{pct(tourGoal)}</b>
					<span className={s.muted}>antes de gastos (hoy deja {pct(t.tourMargin)})</span>
				</div>
			</div>

			{/* A dónde se va cada peso */}
			{t.base > 0 && (
				<div className={s.chartBox}>
					<h3 className={s.anH}>¿A dónde se va cada $100 que vendes?</h3>
					<Split t={t} money={money} />
				</div>
			)}

			{/* Margen por periodo */}
			<div className={s.chartBox}>
				<div className={s.anHead}>
					<h3 className={s.anH}>Utilidad real por {({ semana: "semana", mes: "mes", trimestre: "trimestre", año: "año" } as const)[gran]}{filter ? ` · ${filterOptions.find(([k]) => k === filter)?.[1]}` : ""}</h3>
					<span className={s.anGoalKey}><i />Meta {pct(filter ? tourGoal : GOAL)}</span>
					<button className={s.linkBtn} onClick={() => setShowTable((v) => !v)}>{showTable ? "Ver gráfica" : "Ver tabla"}</button>
				</div>
				{filter && <p className={s.muted}>Con una actividad elegida no se restan los gastos de operación (no son de una sola actividad); el porcentaje es lo que deja el tour.</p>}
				{showTable ? (
					<PeriodTable periods={shown.periods} gran={gran} money={money} />
				) : (
					<PeriodBars periods={shown.periods} gran={gran} money={money} hover={hover} setHover={setHover} goal={filter ? tourGoal : GOAL} />
				)}
				{shown.total.noCostCount > 0 && (
					<p className={s.muted}>⚠ {shown.total.noCostCount} reserva(s) que ya pasaron no tienen costo ({money(shown.total.noCost)} en ventas) y no cuentan aquí.</p>
				)}
			</div>

			{/* Qué mejorar */}
			{ideas.length > 0 && (
				<div className={s.card}>
					<h3>Dónde subir el porcentaje</h3>
					<ol>{ideas.map((i, n) => <li key={n}>{i}</li>)}</ol>
				</div>
			)}

			{/* Por actividad */}
			<div className={s.chartBox}>
				<h3 className={s.anH}>Por actividad · {rangeLabel}</h3>
				<p className={s.muted}>La línea marca el {pct(tourGoal)} que necesita dejar cada tour para que al final te quede el 30 %. Ordenado de peor a mejor.</p>
				<div className={s.anActs}>
					{acts.map((a) => (
						<div key={a.key} className={s.anAct}>
							<div className={s.anActTop}>
								<b>{a.label}</b>
								<span className={tone(a.margin, tourGoal)}>{mark(a.margin, tourGoal)} {pct(a.margin)}</span>
							</div>
							<MarginBar m={a.margin} goal={tourGoal} />
							<div className={s.anFacts}>
								<span>{a.people} pers. · {a.departures} salida(s)</span>
								<span>Ventas {money(a.sale)} · te quedó <b className={tone(a.margin, tourGoal)}>{money(a.profit)}</b></span>
								<span>Cobras {money(a.pricePP)}/pers. · te cuesta {money(a.costPP)}</span>
								{a.margin !== null && a.margin < tourGoal && <span>Para la meta: <b>{money(a.targetPP)}/pers.</b> o bajar el costo a {money(a.pricePP * (1 - tourGoal))}</span>}
								{a.targetPeople !== null && (
									<span>Llevas {a.peoplePerDep.toFixed(1)} pers. por salida · {a.peoplePerDep >= a.targetPeople ? "✓" : "necesitas"} {a.targetPeople} para la meta</span>
								)}
							</div>
						</div>
					))}
					{!acts.length && <p className={s.muted}>No hay tours con costo en este rango.</p>}
				</div>
			</div>

			{/* Salidas */}
			{deps.length > 0 && (
				<div className={s.chartBox}>
					<h3 className={s.anH}>Salidas · {rangeLabel}</h3>
					<div className={s.tableWrap}>
						<table className={`${s.table} ${s.anTable}`}>
							<thead>
								<tr><th>Día</th><th>Salida</th><th>Pers.</th><th>Venta</th><th>Costo</th><th>Te quedó</th><th>%</th></tr>
							</thead>
							<tbody>
								{deps.slice(0, 40).map((d) => (
									<tr key={d.key} title={d.names.join(", ")}>
										<td>{Number(d.dateISO.slice(8))}/{Number(d.dateISO.slice(5, 7))}</td>
										<td>{d.label}</td>
										<td>{d.people}</td>
										<td>{money(d.sale)}</td>
										<td>{money(d.cost)}</td>
										<td className={tone(d.margin, tourGoal)}>{money(d.profit)}</td>
										<td className={tone(d.margin, tourGoal)}>{mark(d.margin, tourGoal)} {pct(d.margin)}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className={s.muted}>Costo incluye la comisión de Stripe. Pasa el cursor por una salida para ver quiénes fueron.</p>
				</div>
			)}

			{/* Mercados */}
			<Markets m={markets} money={money} />
		</div>
	)
}

/** Barra de 100: costos, comisiones, gastos y lo que te queda. */
function Split({ t, money }: { t: Totals; money: (n: number) => string }) {
	const parts = [
		{ label: "Costo de los tours", v: t.costs, cls: s.anSegCost },
		{ label: "Comisiones Stripe", v: t.fees, cls: s.anSegFee },
		{ label: "Gastos de operación", v: t.opex, cls: s.anSegOpex },
		{ label: "Te queda", v: Math.max(0, t.profit), cls: s.anSegProfit },
	]
	const total = Math.max(t.base, parts.reduce((a, p) => a + p.v, 0))
	return (
		<>
			<div className={s.anSplit} role="img" aria-label={parts.map((p) => `${p.label} ${Math.round((p.v / t.base) * 100)}%`).join(", ")}>
				{parts.map((p) => p.v > 0 && (
					<div key={p.label} className={`${s.anSeg} ${p.cls}`} style={{ width: `${(p.v / total) * 100}%` }} title={`${p.label}: ${money(p.v)}`}>
						{p.v / total > 0.07 && <span>${Math.round((p.v / t.base) * 100)}</span>}
					</div>
				))}
			</div>
			<div className={s.anLegend}>
				{parts.map((p) => (
					<span key={p.label}><i className={p.cls} />{p.label} <b>{Math.round((p.v / t.base) * 100)} %</b> · {money(p.v)}</span>
				))}
				{t.profit < 0 && <span className={s.anNeg}>✕ Pérdida de {money(-t.profit)}</span>}
			</div>
		</>
	)
}

type Period = Totals & { key: string }

function PeriodBars({ periods, gran, money, hover, setHover, goal }: { periods: Period[]; gran: Gran; money: (n: number) => string; hover: string | null; setHover: (k: string | null) => void; goal: number }) {
	const vals = periods.map((p) => p.margin ?? 0)
	const max = Math.max(goal + 0.1, ...vals, 0.1)
	const min = Math.min(0, ...vals)
	const span = max - min
	const y = (v: number) => ((max - v) / span) * 100
	const h = periods.find((p) => p.key === hover)
	return (
		<div className={s.anBarsWrap}>
			<div className={s.anBars}>
				<div className={s.anGoal} style={{ top: `${y(goal)}%` }} />
				{min < 0 && <div className={s.anZero} style={{ top: `${y(0)}%` }} />}
				{periods.map((p) => {
					const m = p.margin
					const top = m === null ? y(0) : y(Math.max(m, 0))
					const bottom = m === null ? y(0) : y(Math.min(m, 0))
					return (
						<div key={p.key} className={s.anCol} onMouseEnter={() => setHover(p.key)} onMouseLeave={() => setHover(null)} onClick={() => setHover(hover === p.key ? null : p.key)}>
							{m !== null && (
								<>
									<div className={`${s.anBar} ${m >= goal ? s.anBarGood : m >= 0 ? s.anBarLow : s.anBarNeg}`} style={{ top: `${top}%`, height: `${Math.max(0.8, bottom - top)}%` }} />
									<span className={s.anVal} style={{ top: `calc(${top}% - 18px)` }}>{pct(m)}</span>
								</>
							)}
							<span className={s.anTick}>{periodLabel(p.key, gran)}</span>
						</div>
					)
				})}
			</div>
			<div className={s.anTip}>
				{h ? (
					h.margin === null ? <span>{periodLabel(h.key, gran)}: sin tours con costo.</span> : (
						<span><b>{periodLabel(h.key, gran)}</b> · ventas {money(h.base)} · costos {money(h.costs)} · Stripe {money(h.fees)}{h.opex ? ` · gastos ${money(h.opex)}` : ""} · <b className={tone(h.margin, goal)}>te quedó {money(h.profit)} ({pct(h.margin, 1)})</b> · {h.people} pers.</span>
					)
				) : <span className={s.muted}>Pasa el cursor (o toca) una barra para ver el detalle.</span>}
			</div>
		</div>
	)
}

function PeriodTable({ periods, gran, money }: { periods: Period[]; gran: Gran; money: (n: number) => string }) {
	return (
		<div className={s.tableWrap}>
			<table className={`${s.table} ${s.anTable}`}>
				<thead><tr><th>Periodo</th><th>Ventas</th><th>Costos</th><th>Stripe</th><th>Gastos</th><th>Te quedó</th><th>%</th><th>Pers.</th></tr></thead>
				<tbody>
					{periods.map((p) => (
						<tr key={p.key}>
							<td>{periodLabel(p.key, gran)}</td>
							<td>{money(p.base)}</td>
							<td>{money(p.costs)}</td>
							<td>{money(p.fees)}</td>
							<td>{money(p.opex)}</td>
							<td className={tone(p.margin)}>{money(p.profit)}</td>
							<td className={tone(p.margin)}>{mark(p.margin)} {pct(p.margin, 1)}</td>
							<td>{p.people}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

function MarginBar({ m, goal }: { m: number | null; goal: number }) {
	const w = m === null ? 0 : Math.max(0, Math.min(1, m))
	return (
		<div className={s.anMBar}>
			<div className={`${s.anMFill} ${m !== null && m >= goal ? s.anBarGood : m !== null && m >= 0 ? s.anBarLow : s.anBarNeg}`} style={{ width: `${m !== null && m < 0 ? 100 : w * 100}%`, opacity: m !== null && m < 0 ? 0.5 : 1 }} />
			<div className={s.anMGoal} style={{ left: `${goal * 100}%` }} />
		</div>
	)
}

function buildIdeas(acts: ReturnType<typeof activityStats>, goal: number, money: (n: number) => string) {
	const out: string[] = []
	const below = acts.filter((a) => a.margin !== null && a.margin < goal && a.sale > 0)
	// Primero las que más utilidad dejan ir (en pesos).
	below.sort((a, b) => (goal * b.sale - b.profit) - (goal * a.sale - a.profit))
	for (const a of below.slice(0, 4)) {
		const missing = goal * a.sale - a.profit
		if (a.targetPeople !== null && a.peoplePerDep < a.targetPeople) {
			out.push(`${a.label}: deja ${pct(a.margin)}. Sales con ${a.peoplePerDep.toFixed(1)} personas en promedio y la lancha se paga igual; con ${a.targetPeople} por salida llegas a la meta. Junta grupos en menos salidas o sube a ${money(a.targetPP)} por persona. Se fueron ${money(missing)}.`)
		} else {
			out.push(`${a.label}: deja ${pct(a.margin)}. Cobras ${money(a.pricePP)} por persona y te cuesta ${money(a.costPP)}; para la meta cobra ${money(a.targetPP)} o baja el costo a ${money(a.pricePP * (1 - goal))}. Se fueron ${money(missing)}.`)
		}
	}
	return out
}

function Markets({ m, money }: { m: ReturnType<typeof countryStats>; money: (n: number) => string }) {
	const known = m.countries.filter((c) => c.iso !== "??")
	const totalTrav = m.countries.reduce((a, c) => a + c.travelers, 0)
	// Los porcentajes por país se sacan solo de los viajeros con país conocido.
	const knownTrav = known.reduce((a, c) => a + c.travelers, 0)
	const maxTrav = Math.max(1, ...known.map((c) => c.travelers))
	const top = known.slice(0, 8)
	const slugs = Object.keys(ACTIVITY_NAMES).filter((sl) => top.some((c) => c.acts[sl]))
	const maxCell = Math.max(1, ...top.flatMap((c) => slugs.map((sl) => c.acts[sl] ?? 0)))
	const maxBucket = Math.max(1, ...m.buckets.map((b) => b.n))
	const unknown = m.countries.find((c) => c.iso === "??")
	return (
		<>
			<h2 className={s.subh}>Mercados · desde que hay registro</h2>
			<div className={s.kpis}>
				<div className={s.kpi}><span className={s.muted}>Países</span><b>{known.length}</b></div>
				<div className={s.kpi}><span className={s.muted}>Clientes</span><b>{m.customers}</b></div>
				<div className={s.kpi}><span className={s.muted}>Viajeros</span><b>{totalTrav}</b></div>
				<div className={s.kpi}><span className={s.muted}>Reservan con</span><b>{m.leadMedian === null ? "—" : `${Math.round(m.leadMedian)} días`}</b><span className={s.muted}>de anticipación (mediana web)</span></div>
			</div>

			<div className={s.twoCols}>
				<div className={s.chartBox}>
					<h3 className={s.anH}>¿De dónde vienen?</h3>
					<div className={s.anCountries}>
						{known.map((c) => (
							<div key={c.iso} className={s.anCountry} title={`${c.customers} cliente(s) · ${c.bookings} reserva(s) · ${money(c.sale)}`}>
								<span className={s.anCName}><Flag iso={c.iso} /> {c.name}</span>
								<span className={s.anCBar}><i style={{ width: `${(c.travelers / maxTrav) * 100}%` }} /></span>
								<span className={s.anCNum}><b>{c.travelers}</b> · {Math.round((c.travelers / Math.max(1, knownTrav)) * 100)} %</span>
							</div>
						))}
					</div>
					{unknown && <p className={s.muted}>Sin dato de país: {unknown.customers} cliente(s) ({unknown.travelers} viajeros), casi todos del Excel sin teléfono. Los porcentajes son sobre los {knownTrav} viajeros con país conocido.</p>}
				</div>

				<div className={s.chartBox}>
					<h3 className={s.anH}>¿Con cuánta anticipación reservan?</h3>
					<div className={s.anCountries}>
						{m.buckets.map((b) => (
							<div key={b.label} className={s.anCountry}>
								<span className={s.anCName}>{b.label}</span>
								<span className={s.anCBar}><i style={{ width: `${(b.n / maxBucket) * 100}%` }} /></span>
								<span className={s.anCNum}><b>{b.n}</b> · {Math.round((b.n / Math.max(1, m.leadN)) * 100)} %</span>
							</div>
						))}
					</div>
					<p className={s.muted}>Por actividad (mediana): {m.leadByAct.map((a) => `${ACTIVITY_NAMES[a.slug] ?? "Otro"} ${Math.round(a.median)} d`).join(" · ")}</p>
					<p className={s.muted}>Solo reservas pagadas en la web ({m.leadN}), que guardan la fecha real del pago.</p>
				</div>
			</div>

			<div className={s.chartBox}>
				<h3 className={s.anH}>¿Qué le interesa a cada país?</h3>
				<p className={s.muted}>Personas por actividad. Más intenso = más personas.</p>
				<div className={s.tableWrap}>
					<table className={`${s.table} ${s.anTable} ${s.anHeat}`}>
						<thead>
							<tr><th>País</th>{slugs.map((sl) => <th key={sl}>{ACTIVITY_NAMES[sl]}</th>)}<th>Ventas</th><th>Anticipación</th><th>Privados</th></tr>
						</thead>
						<tbody>
							{top.map((c) => (
								<tr key={c.iso}>
									<td><Flag iso={c.iso} /> {c.name}</td>
									{slugs.map((sl) => {
										const v = c.acts[sl] ?? 0
										return <td key={sl} style={v ? { background: `rgba(40, 194, 160, ${0.12 + 0.6 * (v / maxCell)})` } : undefined}>{v || ""}</td>
									})}
									<td>{money(c.sale)}</td>
									<td>{c.leadMedian === null ? "—" : `${Math.round(c.leadMedian)} d`}{c.leadN ? <span className={s.muted}> ({c.leadN})</span> : null}</td>
									<td>{Math.round(c.privShare * 100)} %</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className={s.muted}>El país sale de la lada del teléfono (o del dominio del correo si no hay teléfono). Los números de 10 dígitos sin lada cuentan como México.</p>
			</div>
		</>
	)
}

/** Bandera como imagen (Windows no dibuja las banderas en emoji). Las SVG están en /public/flags (country-flag-icons, MIT). */
function Flag({ iso }: { iso: string }) {
	if (!/^[A-Z]{2}$/.test(iso)) return <span className={s.anFlag} aria-hidden="true" />
	// eslint-disable-next-line @next/next/no-img-element
	return <img className={s.anFlag} src={`/flags/${iso}.svg`} alt="" width={21} height={14} style={{ width: 21, height: 14, maxWidth: "none", display: "inline-block" }} loading="lazy" onError={(e) => { e.currentTarget.style.visibility = "hidden" }} />
}
