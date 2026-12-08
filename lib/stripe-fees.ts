/**
 * Comisiones reales de Stripe por pago (IVA y meses sin intereses incluidos),
 * guardadas en Redis para que Finanzas las cargue a cada reserva en el mes de
 * su tour (no en el mes del cobro).
 *
 *   bk:fees          hash  pi_… → {"fee":…, "amount":…, "created":…}  (MXN, unix s)
 *   bk:fees:synced   unix (segundos) de la última revisión
 *   bk:refunds       hash  re_… → {"pi":…, "amount":…, "created":…}  (reembolsos hechos en Stripe)
 */
import type Stripe from "stripe"
import { kv, kvPipeline } from "@/lib/kv"
import type { StripeFee } from "@/lib/finance-calc"

/** Lo que Stripe ya regresó de un pago (MXN), sumando todos sus reembolsos. */
export interface StripeRefund {
	amount: number
	/** Fecha del último reembolso (unix s). */
	created: number
	count: number
}

export async function listStripeRefunds(): Promise<Record<string, StripeRefund>> {
	const raw = (await kv("HGETALL", "bk:refunds")) as string[] | null
	const out: Record<string, StripeRefund> = {}
	if (Array.isArray(raw))
		for (let i = 0; i + 1 < raw.length; i += 2) {
			try {
				const v = JSON.parse(raw[i + 1]) as { pi: string; amount: number; created: number }
				if (!v.pi || !(v.amount > 0)) continue
				const prev = out[v.pi]
				out[v.pi] = { amount: (prev?.amount ?? 0) + v.amount, created: Math.max(prev?.created ?? 0, v.created), count: (prev?.count ?? 0) + 1 }
			} catch {
				/* renglón dañado: se ignora */
			}
		}
	return out
}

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

const REFUND_TYPES = new Set(["refund", "payment_refund", "refund_failure", "payment_failure_refund"])

/**
 * Trae de Stripe la comisión de cada cobro (y los reembolsos) desde `since` (o desde la última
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
	// Reembolsos: uno por id de reembolso, así revisar dos veces la misma ventana no los duplica.
	const refunds: Record<string, { pi: string; amount: number; created: number }> = {}
	for await (const bt of stripe.balanceTransactions.list({ created: { gte: from }, limit: 100, expand: ["data.source"] })) {
		if (REFUND_TYPES.has(bt.type)) {
			const re = bt.source as Stripe.Refund | string | null
			if (!re || typeof re !== "object") continue
			const rpi = typeof re.payment_intent === "string" ? re.payment_intent : re.payment_intent?.id
			if (!rpi) continue
			// Un reembolso fallido o cancelado no regresó dinero.
			const ok = re.status !== "failed" && re.status !== "canceled"
			refunds[re.id] = { pi: rpi, amount: ok ? re.amount / 100 : 0, created: re.created }
			continue
		}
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
	const reEntries = Object.entries(refunds)
	if (reEntries.length) cmds.push(["HSET", "bk:refunds", ...reEntries.flatMap(([k, v]) => [k, JSON.stringify(v)])])
	await kvPipeline(cmds)
	return { saved: entries.length }
}
