"use client"

import { useSearchParams } from "next/navigation"
import ParticipantInfoPrompt from "@/components/ParticipantInfoPrompt"

/** Para páginas a las que Stripe regresa con ?payment_intent_client_secret=… */
export default function ParticipantInfoFromUrl({ locale }: { locale: string }) {
	const cs = useSearchParams().get("payment_intent_client_secret")
	return <ParticipantInfoPrompt clientSecret={cs} locale={locale} />
}
