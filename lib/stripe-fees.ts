/**
 * Comisiones reales de Stripe por pago (IVA y meses sin intereses incluidos),
 * guardadas en Redis para que Finanzas las cargue a cada reserva en el mes de
 * su tour (no en el mes del cobro).
 *
 *   bk:fees          hash  pi_… → {"fee":…, "amount":…, "created":…}  (MXN, unix s)
 *   bk:fees:synced   unix (segundos) de la última revisión
 */
import type Stripe from "stripe"
import { kv, kvPipeline } from "@/lib/kv"
import type { StripeFee } from "@/lib/finance-calc"

export async function listStripeFees(): Promise<Record<string, StripeFee>> {
	const raw = (await kv("HGETALL", "bk:fees")) as string[] | null
	const out: Record<string, StripeFee> = {}
	if (Array.isArray(raw))
		for (let i = 0; i + 1 < raw.length; i += 2) {
			try {
				const v = JSON.parse(raw[i + 1]) as StripeFee
				if (typeof v.fee === "number") out[raw[i]] = v
			} catch {
				/* renglón dañado: se ignora */
			}
		}
	return out
}

/**
 * Trae de Stripe la comisión de cada cobro desde `since` (o desde la última
 * revisión, con 3 días de margen). Revisa como máximo cada 5 minutos salvo
 * que se fuerce.
 */
export async function syncStripeFees(stripe: Stripe, since: number, opts: { force?: boolean } = {}): Promise<{ saved: number; skipped?: string }> {
	if (!since) return { saved: 0, skipped: "Primero importa tu Excel" }
	const nowS = Math.floor(Date.now() / 1000)
	const last = Number(await kv("GET", "bk:fees:synced")) || 0
	if (!opts.force && last > nowS - 300) return { saved: 0, skipped: "Revisado hace menos de 5 min" }
	const from = opts.force || !last ? since : Math.max(since, last - 3 * 24 * 3600)

	const fees: Record<string, StripeFee> = {}
	for await (const bt of stripe.balanceTransactions.list({ created: { gte: from }, limit: 100, expand: ["data.source"] })) {
		if (bt.type !== "charge" && bt.type !== "payment") continue
		const src = bt.source as Stripe.Charge | string | null
		const pi = src && typeof src === "object" ? src.payment_intent : null
		const piId = typeof pi === "string" ? pi : pi?.id
		if (!piId) continue
		const prev = fees[piId]
		// Un PaymentIntent puede tener varios cobros (reintentos): se suman.
		fees[piId] = {
			fee: (prev?.fee ?? 0) + bt.fee / 100,
			amount: (prev?.amount ?? 0) + bt.amount / 100,
			created: Math.min(prev?.created ?? bt.created, bt.created),
		}
	}
	const cmds: (string | number)[][] = [["SET", "bk:fees:synced", nowS]]
	const entries = Object.entries(fees)
	if (entries.length) cmds.push(["HSET", "bk:fees", ...entries.flatMap(([k, v]) => [k, JSON.stringify(v)])])
	await kvPipeline(cmds)
	return { saved: entries.length }
}
