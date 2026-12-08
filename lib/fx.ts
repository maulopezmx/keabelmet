import { currencyConfig, type Currency } from "@/config/currency"
import { kv, kvConfigured } from "@/lib/kv"

/**
 * Tipos de cambio al día (cuántas unidades de cada moneda vale 1 MXN). Un cron semanal
 * los baja y los guarda en Redis; la página los lee de /api/fx. Si algo falla se usan
 * los de config/currency.ts. Solo es para mostrar precios: siempre se cobra en MXN.
 */
export type Rates = Record<Currency, number>
export type FxState = { rates: Rates; updatedAt: string | null; source: string }

const KEY = "fx:rates"
const OTHER = currencyConfig.available.filter((c) => c !== "MXN") as Exclude<Currency, "MXN">[]

/** Rechaza valores raros: cada tasa debe quedar a menos de ±40% de la de config. */
function sane(rates: Partial<Record<string, number>>): Rates | null {
	const out = { MXN: 1 } as Rates
	for (const c of OTHER) {
		const v = Number(rates[c])
		const ref = currencyConfig.exchangeRates[c]
		if (!Number.isFinite(v) || v <= 0 || v < ref * 0.6 || v > ref * 1.4) return null
		out[c] = Number(v.toFixed(6))
	}
	return out
}

/** Baja las tasas de hoy: open.er-api.com y, si falla, el Banco Central Europeo (frankfurter). */
export async function fetchLiveRates(): Promise<{ rates: Rates; source: string } | null> {
	try {
		const r = await fetch("https://open.er-api.com/v6/latest/MXN", { cache: "no-store" })
		const j = (await r.json()) as { result?: string; rates?: Record<string, number> }
		const rates = j.result === "success" && j.rates ? sane(j.rates) : null
		if (rates) return { rates, source: "open.er-api.com" }
	} catch {}
	try {
		const r = await fetch(`https://api.frankfurter.dev/v1/latest?base=MXN&symbols=${OTHER.join(",")}`, { cache: "no-store" })
		const j = (await r.json()) as { rates?: Record<string, number> }
		const rates = j.rates ? sane(j.rates) : null
		if (rates) return { rates, source: "frankfurter (BCE)" }
	} catch {}
	return null
}

export async function getRates(): Promise<FxState> {
	const fallback: FxState = { rates: { ...currencyConfig.exchangeRates }, updatedAt: null, source: "config" }
	if (!kvConfigured()) return fallback
	try {
		const raw = (await kv("GET", KEY)) as string | null
		if (!raw) return fallback
		const saved = JSON.parse(raw) as FxState
		const rates = sane(saved.rates)
		return rates ? { rates, updatedAt: saved.updatedAt, source: saved.source } : fallback
	} catch {
		return fallback
	}
}

/** Lo corre el cron cada 7 días. */
export async function refreshRates(): Promise<FxState | null> {
	const live = await fetchLiveRates()
	if (!live) return null
	const state: FxState = { rates: live.rates, updatedAt: new Date().toISOString(), source: live.source }
	await kv("SET", KEY, JSON.stringify(state))
	return state
}
