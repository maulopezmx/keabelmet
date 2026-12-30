"use client"

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react"
import { useElements, useStripe } from "@stripe/react-stripe-js"
import { getStripeClient } from "@/lib/stripe-client"

/**
 * Comprobación del pago antes de decirle algo al cliente.
 *
 * Si se corta la conexión (o el cliente sale a la app de su banco) el cobro puede
 * haber entrado aunque la página no reciba la respuesta. Por eso nunca mostramos
 * un error ni creamos otro cobro sin preguntarle antes a Stripe cómo quedó.
 */

export type PaidStatus = "succeeded" | "processing"
/** "unpaid": Stripe confirma que no está pagado. "unknown": no pudimos preguntarle. */
export type PaymentCheck = { status: PaidStatus; id: string; amountMxn: number } | { status: "unpaid" | "unknown" }

export function isPaid(c: PaymentCheck): c is { status: PaidStatus; id: string; amountMxn: number } {
	return c.status === "succeeded" || c.status === "processing"
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Pregunta a Stripe cómo quedó el pago. `tries` > 1 insiste si aún no hay respuesta o no aparece pagado. */
export async function checkPayment(clientSecret: string, tries = 1): Promise<PaymentCheck> {
	let last: PaymentCheck = { status: "unknown" }
	for (let i = 0; i < tries; i++) {
		if (i > 0) await wait(1500)
		try {
			const stripe = await getStripeClient()
			const { paymentIntent: pi, error } = (await stripe?.retrievePaymentIntent(clientSecret)) ?? {}
			if (pi) {
				if (pi.status === "succeeded" || pi.status === "processing") return { status: pi.status, id: pi.id, amountMxn: Math.round(pi.amount / 100) }
				last = { status: "unpaid" }
			} else if (error && error.type === "invalid_request_error") {
				// Ese pago no existe: no hay nada cobrado que proteger.
				return { status: "unpaid" }
			} else {
				last = { status: "unknown" }
			}
		} catch {
			last = { status: "unknown" }
		}
	}
	return last
}

interface PayCopy { checking: string; unknown: string; check: string; notPaid: string }

const payCopy: Record<string, PayCopy> = {
	es: { checking: "Comprobando tu pago…", unknown: "Se cortó la conexión y no pudimos comprobar tu pago. No pagues otra vez: usa el botón para ver si ya entró.", check: "Comprobar mi pago", notPaid: "Tu pago no se completó. Puedes intentarlo de nuevo." },
	en: { checking: "Checking your payment…", unknown: "The connection dropped and we couldn't check your payment. Please don't pay again: use the button to see if it went through.", check: "Check my payment", notPaid: "Your payment wasn't completed. You can try again." },
	fr: { checking: "Vérification de votre paiement…", unknown: "La connexion a été interrompue et nous n'avons pas pu vérifier votre paiement. Ne payez pas une seconde fois : utilisez le bouton pour voir s'il est passé.", check: "Vérifier mon paiement", notPaid: "Votre paiement n'a pas abouti. Vous pouvez réessayer." },
	zh: { checking: "正在核实你的付款…", unknown: "连接中断，我们无法核实你的付款。请不要重复付款：点击按钮查看付款是否成功。", check: "核实我的付款", notPaid: "付款未完成，你可以重试。" },
	ca: { checking: "Comprovant el teu pagament…", unknown: "S'ha tallat la connexió i no hem pogut comprovar el teu pagament. No paguis una altra vegada: fes servir el botó per veure si ja ha entrat.", check: "Comprovar el meu pagament", notPaid: "El pagament no s'ha completat. Pots tornar-ho a provar." },
	de: { checking: "Deine Zahlung wird geprüft…", unknown: "Die Verbindung wurde unterbrochen und wir konnten deine Zahlung nicht prüfen. Bitte zahl nicht noch einmal: Über den Button siehst du, ob sie angekommen ist.", check: "Meine Zahlung prüfen", notPaid: "Deine Zahlung wurde nicht abgeschlossen. Du kannst es noch einmal versuchen." },
	it: { checking: "Stiamo verificando il pagamento…", unknown: "La connessione si è interrotta e non siamo riusciti a verificare il pagamento. Non pagare di nuovo: usa il pulsante per vedere se è andato a buon fine.", check: "Verifica il mio pagamento", notPaid: "Il pagamento non è stato completato. Puoi riprovare." },
}

export function paymentCopy(locale: string): PayCopy {
	return payCopy[locale] ?? payCopy.es
}

/* ── Pago pendiente guardado en este dispositivo ─────────────────────────── */

interface Pending<T> { cs: string; at: number; data: T }
const DAY = 24 * 3600 * 1000

export function savePending<T>(key: string, cs: string, data: T) {
	try {
		window.localStorage.setItem(`kb-pay:${key}`, JSON.stringify({ cs, at: Date.now(), data }))
	} catch {
		/* sin localStorage */
	}
}
export function loadPending<T>(key: string, maxDays: number): Pending<T> | null {
	try {
		const p = JSON.parse(window.localStorage.getItem(`kb-pay:${key}`) ?? "null") as Pending<T> | null
		return p && typeof p.cs === "string" && Date.now() - p.at < maxDays * DAY ? p : null
	} catch {
		return null
	}
}
export function clearPending(key: string) {
	try {
		window.localStorage.removeItem(`kb-pay:${key}`)
	} catch {
		/* sin localStorage */
	}
}

/* ── Formulario de tarjeta ───────────────────────────────────────────────── */

/**
 * Confirma el pago dentro de <Elements>. Ante cualquier error comprueba primero
 * con Stripe; si no logra comprobarlo, `uncertain` cambia el botón a "Comprobar
 * mi pago", que solo pregunta y nunca cobra.
 */
export function useConfirmPayment({ clientSecret, returnUrl, email, locale, onDone, onPending }: { clientSecret: string; returnUrl: string; email: string; locale: string; onDone: (status: PaidStatus) => void; onPending?: () => void }) {
	const stripe = useStripe()
	const elements = useElements()
	const [submitting, setSubmitting] = useState(false)
	const [message, setMessage] = useState<string | null>(null)
	const [uncertain, setUncertain] = useState(false)
	const t = paymentCopy(locale)

	async function submit(e: FormEvent) {
		e.preventDefault()
		if (!stripe || !elements || submitting) return
		setSubmitting(true)
		setMessage(null)
		try {
			if (!uncertain) {
				const res = await stripe
					.confirmPayment({ elements, redirect: "if_required", confirmParams: { return_url: returnUrl, receipt_email: email || undefined } })
					.catch(() => null)
				if (res?.paymentIntent) {
					const { status } = res.paymentIntent
					if (status === "succeeded" || status === "processing") return onDone(status)
					// Aún sin pagar (p. ej. OXXO o transferencia, en espera de que el cliente lo complete).
					if (onPending) return onPending()
					return setMessage(t.notPaid)
				}
				// Faltan datos en el formulario: Stripe ya los marca y no se intentó ningún cobro.
				if (res?.error?.type === "validation_error") return setMessage(res.error.message ?? t.notPaid)
				const failure = res?.error?.message ?? null
				// Si se cortó la conexión, el cobro puede tardar unos segundos en reflejarse: insistimos.
				const dropped = !res?.error || res.error.type === "api_connection_error" || res.error.type === "api_error"
				const check = await checkPayment(clientSecret, dropped ? 4 : 1)
				if (isPaid(check)) return onDone(check.status)
				if (check.status === "unknown" && res?.error?.type !== "card_error") {
					setUncertain(true)
					return setMessage(t.unknown)
				}
				return setMessage(failure ?? t.notPaid)
			}
			const check = await checkPayment(clientSecret, 3)
			if (isPaid(check)) return onDone(check.status)
			if (check.status === "unknown") return setMessage(t.unknown)
			setUncertain(false)
			setMessage(t.notPaid)
		} finally {
			setSubmitting(false)
		}
	}

	return { submit, submitting, message, ready: Boolean(stripe), checkLabel: uncertain ? t.check : null }
}

/* ── Regreso a la página ─────────────────────────────────────────────────── */

const RETURN_PARAMS = ["payment_intent", "payment_intent_client_secret", "redirect_status", "source_type", "modo"]

/**
 * Al abrir la página: si el cliente regresa de autorizar en su banco, o ya había
 * empezado un pago en este dispositivo, comprueba cómo quedó antes de volver a
 * enseñarle el formulario.
 */
export function useResumePayment<T>({ storageKey, maxDays, ready = true, onPaid }: { storageKey: string; maxDays: number; ready?: boolean; onPaid: (r: { cs: string; id: string; amountMxn: number; data: T | null; params: URLSearchParams }) => void }) {
	const [state, setState] = useState<"idle" | "checking" | "unknown" | "unpaid">("idle")
	const started = useRef(false)
	const onPaidRef = useRef(onPaid)
	useEffect(() => {
		onPaidRef.current = onPaid
	})

	const run = useCallback(async () => {
		const url = new URL(window.location.href)
		const fromUrl = url.searchParams.get("payment_intent_client_secret")
		const saved = loadPending<T>(storageKey, maxDays)
		const cs = fromUrl ?? saved?.cs
		if (!cs) return
		setState("checking")
		const check = await checkPayment(cs, fromUrl ? 3 : 1)
		if (check.status === "unknown") return setState("unknown")
		if (fromUrl) {
			const clean = new URL(url)
			RETURN_PARAMS.forEach((p) => clean.searchParams.delete(p))
			window.history.replaceState(null, "", clean.pathname + clean.search + clean.hash)
		}
		if (isPaid(check)) {
			onPaidRef.current({ cs, id: check.id, amountMxn: check.amountMxn, data: saved?.cs === cs ? saved.data : null, params: url.searchParams })
			setState("idle")
		} else {
			// Solo avisamos si venía de pagar; si nada más dejó el formulario a medias, seguimos normal.
			setState(fromUrl ? "unpaid" : "idle")
		}
	}, [storageKey, maxDays])

	useEffect(() => {
		if (!ready || started.current) return
		started.current = true
		void run()
	}, [ready, run])

	return { state, retry: run }
}
