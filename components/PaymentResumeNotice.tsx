"use client"

import { paymentCopy } from "@/lib/payment-check"

/** Lo que ve el cliente mientras comprobamos un pago que ya había empezado. */
export default function PaymentResumeNotice({ state, locale, onRetry }: { state: "checking" | "unknown"; locale: string; onRetry: () => void }) {
	const t = paymentCopy(locale)
	return (
		<div className="dep-result" role="status">
			<p className="dep-result-text">{state === "checking" ? t.checking : t.unknown}</p>
			{state === "unknown" && <button type="button" className="btn btn-teal" onClick={onRetry}>{t.check}</button>}
		</div>
	)
}
