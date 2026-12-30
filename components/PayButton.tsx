"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react"
import { createPortal } from "react-dom"
import {
	Elements,
	PaymentElement,
	LinkAuthenticationElement,
} from "@stripe/react-stripe-js"
import type { StripeElementLocale, StripeElementsOptions } from "@stripe/stripe-js"
import { getStripeClient } from "@/lib/stripe-client"
import { dateIssue, dateNote, getSeason, seasonLabel, isDateInSeason } from "@/lib/expedition-seasons"
import { formatMxn } from "@/lib/reservation"
import { checkPayment, clearPending, isPaid, loadPending, paymentCopy, savePending, useConfirmPayment, type PaidStatus } from "@/lib/payment-check"
import { rideAddonAvailable, rideAddonMxn, rideRoute, rideUnitLabel, RIDE_NOT_INCLUDED } from "@/lib/ride-addon"
import { groupUnitPrice, smallGroupRule } from "@/lib/group-pricing"
import Voucher from "@/components/Voucher"
import ParticipantInfoPrompt from "@/components/ParticipantInfoPrompt"

function stripeLocale(locale: string): StripeElementLocale {
	if (locale === "es" || locale === "en" || locale === "fr" || locale === "zh" || locale === "de" || locale === "it") return locale
	return "auto"
}

function tomorrowISO(): string {
	const d = new Date()
	d.setDate(d.getDate() + 1)
	return d.toISOString().slice(0, 10)
}

const PERSON_WORDS = ["persona", "person", "personne", "人"]
function isPerPerson(note?: string): boolean {
	if (!note) return false
	const n = note.toLowerCase()
	return PERSON_WORDS.some((w) => n.includes(w))
}

interface UI {
	detailsTitle: string; date: string; people: string; name: string; email: string; phone: string
	season: string; continue: string; perPerson: string; perBoat: string; total: string
	cancelNote: string; back: string; editDetails: string; secure: string; pay: string; processing: string
	preparing: string; close: string; viewVoucher: string; includes: string
	errDate: string; errPast: string; errSeason: string; errName: string; errEmail: string; errPhone: string; errGeneric: string
	namePh: string; phonePh: string
	rideQuestion: string; rideNote: string; rideLine: string
	/** Precio según el grupo: {group} con {min} o más personas; {small} con menos. */
	groupHint: string
}

const copy: Record<string, UI> = {
	es: {
		detailsTitle: "Detalles de tu reserva", date: "Fecha deseada", people: "Personas", name: "Nombre completo", email: "Correo electrónico", phone: "Teléfono / WhatsApp",
		season: "Temporada", continue: "Continuar al pago", perPerson: "por persona", perBoat: "por embarcación", total: "Total",
		cancelNote: "Cancelación con reembolso hasta 24 h antes de la salida.", back: "Editar datos", editDetails: "← Editar datos", secure: "Pago seguro procesado por Stripe", pay: "Pagar", processing: "Procesando…",
		preparing: "Preparando tu pago…", close: "Cerrar", viewVoucher: "Ver mi voucher", includes: "Qué incluye",
		errDate: "Elige una fecha.", errPast: "Elige una fecha futura.", errSeason: "Esa fecha está fuera de temporada.", errName: "Escribe tu nombre.", errEmail: "Correo inválido.", errPhone: "Teléfono inválido.", errGeneric: "No pudimos iniciar el pago. Intenta de nuevo o escríbenos por WhatsApp.",
		namePh: "Tu nombre", phonePh: "+52 …",
		rideQuestion: "¿Necesitas transporte {route}?", rideNote: "Transporte redondo · +{price} MXN {unit}", rideLine: "Transporte {route}",
		groupHint: "{group} MXN por persona con {min} o más personas; con 1 o 2, {small} MXN por persona.",
	},
	en: {
		detailsTitle: "Your reservation details", date: "Preferred date", people: "People", name: "Full name", email: "Email", phone: "Phone / WhatsApp",
		season: "Season", continue: "Continue to payment", perPerson: "per person", perBoat: "per boat", total: "Total",
		cancelNote: "Refundable cancellation up to 24 h before departure.", back: "Edit details", editDetails: "← Edit details", secure: "Secure payment processed by Stripe", pay: "Pay", processing: "Processing…",
		preparing: "Preparing your payment…", close: "Close", viewVoucher: "View my voucher", includes: "What's included",
		errDate: "Choose a date.", errPast: "Choose a future date.", errSeason: "That date is out of season.", errName: "Enter your name.", errEmail: "Invalid email.", errPhone: "Invalid phone.", errGeneric: "We couldn't start the payment. Try again or message us on WhatsApp.",
		namePh: "Your name", phonePh: "+1 …",
		rideQuestion: "Need transport {route}?", rideNote: "Round-trip transport · +{price} MXN {unit}", rideLine: "Transport {route}",
		groupHint: "{group} MXN per person for groups of {min} or more; for 1 or 2 people, {small} MXN per person.",
	},
	fr: {
		detailsTitle: "Détails de votre réservation", date: "Date souhaitée", people: "Personnes", name: "Nom complet", email: "E-mail", phone: "Téléphone / WhatsApp",
		season: "Saison", continue: "Continuer vers le paiement", perPerson: "par personne", perBoat: "par bateau", total: "Total",
		cancelNote: "Annulation remboursable jusqu'à 24 h avant le départ.", back: "Modifier", editDetails: "← Modifier", secure: "Paiement sécurisé traité par Stripe", pay: "Payer", processing: "Traitement…",
		preparing: "Préparation de votre paiement…", close: "Fermer", viewVoucher: "Voir mon voucher", includes: "Ce qui est inclus",
		errDate: "Choisissez une date.", errPast: "Choisissez une date future.", errSeason: "Cette date est hors saison.", errName: "Indiquez votre nom.", errEmail: "E-mail invalide.", errPhone: "Téléphone invalide.", errGeneric: "Nous n'avons pas pu démarrer le paiement. Réessayez ou écrivez-nous sur WhatsApp.",
		namePh: "Votre nom", phonePh: "+33 …",
		rideQuestion: "Besoin d'un transfert {route} ?", rideNote: "Transport aller-retour · +{price} MXN {unit}", rideLine: "Transfert {route}",
		groupHint: "{group} MXN par personne à partir de {min} personnes ; pour 1 ou 2 personnes, {small} MXN par personne.",
	},
	zh: {
		detailsTitle: "您的预订详情", date: "希望的日期", people: "人数", name: "全名", email: "电子邮箱", phone: "电话 / WhatsApp",
		season: "季节", continue: "继续付款", perPerson: "每人", perBoat: "每船", total: "总计",
		cancelNote: "出发前 24 小时内可取消并退款。", back: "编辑信息", editDetails: "← 编辑信息", secure: "由 Stripe 处理的安全支付", pay: "支付", processing: "处理中…",
		preparing: "正在准备付款…", close: "关闭", viewVoucher: "查看我的凭证", includes: "包含内容",
		errDate: "请选择日期。", errPast: "请选择未来的日期。", errSeason: "该日期不在季节内。", errName: "请输入您的姓名。", errEmail: "邮箱无效。", errPhone: "电话无效。", errGeneric: "无法开始付款。请重试或通过 WhatsApp 联系我们。",
		namePh: "您的姓名", phonePh: "+86 …",
		rideQuestion: "需要{route}的接送吗？", rideNote: "往返接送 · {unit} +{price} MXN", rideLine: "接送 {route}",
		groupHint: "{min}人及以上每人 {group} MXN；1或2人每人 {small} MXN。",
	},
	ca: {
		detailsTitle: "Detalls de la teva reserva", date: "Data desitjada", people: "Persones", name: "Nom complet", email: "Correu electrònic", phone: "Telèfon / WhatsApp",
		season: "Temporada", continue: "Continuar al pagament", perPerson: "per persona", perBoat: "per embarcació", total: "Total",
		cancelNote: "Cancel·lació amb reemborsament fins a 24 h abans de la sortida.", back: "Editar dades", editDetails: "← Editar dades", secure: "Pagament segur processat per Stripe", pay: "Pagar", processing: "Processant…",
		preparing: "Preparant el teu pagament…", close: "Tancar", viewVoucher: "Veure el meu voucher", includes: "Què inclou",
		errDate: "Tria una data.", errPast: "Tria una data futura.", errSeason: "Aquesta data és fora de temporada.", errName: "Escriu el teu nom.", errEmail: "Correu no vàlid.", errPhone: "Telèfon no vàlid.", errGeneric: "No hem pogut iniciar el pagament. Torna-ho a provar o escriu-nos per WhatsApp.",
		namePh: "El teu nom", phonePh: "+34 …",
		rideQuestion: "Necessites transport {route}?", rideNote: "Transport d'anada i tornada · +{price} MXN {unit}", rideLine: "Transport {route}",
		groupHint: "{group} MXN per persona amb {min} o més persones; amb 1 o 2, {small} MXN per persona.",
	},
	de: {
		detailsTitle: "Details deiner Buchung", date: "Wunschdatum", people: "Personen", name: "Vollständiger Name", email: "E-Mail", phone: "Telefon / WhatsApp",
		season: "Saison", continue: "Weiter zur Zahlung", perPerson: "pro Person", perBoat: "pro Boot", total: "Gesamt",
		cancelNote: "Kostenlose Stornierung bis 24 Std. vor Abfahrt.", back: "Angaben ändern", editDetails: "← Angaben ändern", secure: "Sichere Zahlung über Stripe", pay: "Bezahlen", processing: "Wird bearbeitet…",
		preparing: "Deine Zahlung wird vorbereitet…", close: "Schließen", viewVoucher: "Meinen Voucher ansehen", includes: "Inklusive",
		errDate: "Wähle ein Datum.", errPast: "Wähle ein Datum in der Zukunft.", errSeason: "Dieses Datum liegt außerhalb der Saison.", errName: "Gib deinen Namen ein.", errEmail: "Ungültige E-Mail.", errPhone: "Ungültige Telefonnummer.", errGeneric: "Wir konnten die Zahlung nicht starten. Versuch es noch einmal oder schreib uns per WhatsApp.",
		namePh: "Dein Name", phonePh: "+49 …",
		rideQuestion: "Brauchst du Transport {route}?", rideNote: "Hin- und Rücktransport · +{price} MXN {unit}", rideLine: "Transport {route}",
		groupHint: "{group} MXN pro Person ab {min} Personen; bei 1 oder 2 Personen {small} MXN pro Person.",
	},
	it: {
		detailsTitle: "Dettagli della tua prenotazione", date: "Data preferita", people: "Persone", name: "Nome e cognome", email: "E-mail", phone: "Telefono / WhatsApp",
		season: "Stagione", continue: "Continua al pagamento", perPerson: "a persona", perBoat: "a barca", total: "Totale",
		cancelNote: "Cancellazione con rimborso fino a 24 ore prima della partenza.", back: "Modifica i dati", editDetails: "← Modifica i dati", secure: "Pagamento sicuro elaborato da Stripe", pay: "Paga", processing: "Elaborazione…",
		preparing: "Stiamo preparando il pagamento…", close: "Chiudi", viewVoucher: "Vedi il mio voucher", includes: "Cosa include",
		errDate: "Scegli una data.", errPast: "Scegli una data futura.", errSeason: "Questa data è fuori stagione.", errName: "Inserisci il tuo nome.", errEmail: "E-mail non valida.", errPhone: "Telefono non valido.", errGeneric: "Non siamo riusciti ad avviare il pagamento. Riprova o scrivici su WhatsApp.",
		namePh: "Il tuo nome", phonePh: "+39 …",
		rideQuestion: "Ti serve il trasporto {route}?", rideNote: "Trasporto andata e ritorno · +{price} MXN {unit}", rideLine: "Trasporto {route}",
		groupHint: "{group} MXN a persona con {min} o più persone; con 1 o 2, {small} MXN a persona.",
	},
}

interface PayButtonProps {
	slug: string
	expeditionName: string
	cardName: string
	amountMxn: number
	amountNote?: string
	/** Cupo de la embarcación (precio por embarcación); si no, el máximo de la temporada. */
	maxPeople?: number
	label: string
	locale?: string
	featured?: boolean
	items?: string[]
	image?: string
}

export default function PayButton({ slug, expeditionName, cardName, amountMxn, amountNote, maxPeople, label, locale = "es", featured, items, image }: PayButtonProps) {
	const [open, setOpen] = useState(false)
	return (
		<>
			<button type="button" className={`btn ${featured ? "btn-teal" : "btn-solid"} pay-btn`} onClick={() => setOpen(true)}>
				{label}
			</button>
			{open && (
				<CheckoutModal
					slug={slug}
					expeditionName={expeditionName}
					cardName={cardName}
					unitAmountMxn={amountMxn}
					perPerson={isPerPerson(amountNote)}
					maxPeople={maxPeople}
					locale={locale}
					items={items}
					image={image}
					onClose={() => setOpen(false)}
				/>
			)}
		</>
	)
}

interface Reservation {
	dateISO: string; people: number; quantity: number; totalMxn: number
	name: string; email: string; phone: string
	folio: string; paymentIntentId: string
}

function CheckoutModal({ slug, expeditionName, cardName, unitAmountMxn, perPerson, maxPeople, locale, items, image, onClose }: {
	slug: string; expeditionName: string; cardName: string; unitAmountMxn: number; perPerson: boolean; maxPeople?: number; locale: string; items?: string[]; image?: string; onClose: () => void
}) {
	const t = copy[locale] ?? copy.es
	const season = getSeason(slug)
	const [step, setStep] = useState<"details" | "pay" | "result">("details")

	const [dateISO, setDateISO] = useState("")
	const [people, setPeople] = useState(perPerson ? 1 : 2)
	const [name, setName] = useState("")
	const [email, setEmail] = useState("")
	const [phone, setPhone] = useState("")
	const [ride, setRide] = useState(false)
	const [err, setErr] = useState<string | null>(null)
	const [busy, setBusy] = useState(false)

	const [clientSecret, setClientSecret] = useState<string | null>(null)
	const [reservation, setReservation] = useState<Reservation | null>(null)
	const [resultStatus, setResultStatus] = useState<"succeeded" | "processing">("succeeded")

	const quantity = perPerson ? people : 1
	const rideEligible = rideAddonAvailable(slug)
	const rideCost = rideAddonMxn(slug, people)
	const rideMxn = ride && rideEligible ? rideCost : 0
	const fillRide = (txt: string) =>
		txt.replace("{route}", rideRoute(slug, locale)).replace("{price}", formatMxn(rideAddonMxn(slug, 1))).replace("{unit}", rideUnitLabel(slug, locale))
	// Precio por persona según el grupo (p. ej. buceo: más caro con 1 o 2 personas); el servidor cobra lo mismo.
	const unitMxn = perPerson ? groupUnitPrice(slug, unitAmountMxn, people) : unitAmountMxn
	const groupRule = perPerson ? smallGroupRule(slug, unitAmountMxn) : undefined
	const totalMxn = unitMxn * quantity + rideMxn

	useEffect(() => {
		function onKey(e: KeyboardEvent) { if (e.key === "Escape") onClose() }
		document.addEventListener("keydown", onKey)
		const prev = document.body.style.overflow
		document.body.style.overflow = "hidden"
		return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev }
	}, [onClose])

	const pendingKey = `tour:${slug}`
	const modalRef = useRef<HTMLDivElement>(null)

	function finishPayment(status: PaidStatus) {
		clearPending(pendingKey)
		setResultStatus(status)
		setStep("result")
	}

	// La confirmación es más corta que el formulario: que se vea desde arriba.
	useEffect(() => {
		if (step !== "result" || !modalRef.current) return
		modalRef.current.scrollTop = 0
		modalRef.current.scrollIntoView({ block: "start", behavior: "instant" })
	}, [step])

	async function submitDetails(e: FormEvent) {
		e.preventDefault()
		if (!dateISO) return setErr(t.errDate)
		if (dateISO <= new Date().toISOString().slice(0, 10)) return setErr(t.errPast)
		if (!isDateInSeason(slug, dateISO)) return setErr(dateIssue(slug, locale, dateISO) || t.errSeason)
		if (name.trim().length < 2) return setErr(t.errName)
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr(t.errEmail)
		if (phone.trim().length < 7) return setErr(t.errPhone)
		setErr(null)
		setBusy(true)
		try {
			// Antes de crear otro cobro, ver si ya entró el que había empezado: al volver a editar sus datos,
			// o si cerró la ventana y está repitiendo la misma reserva.
			const saved = loadPending<Reservation>(pendingKey, 1)
			const same = saved && saved.data.dateISO === dateISO && saved.data.people === people && saved.data.email === email.trim() ? saved : null
			const prevSecret = clientSecret ?? same?.cs
			if (prevSecret) {
				const prev = await checkPayment(prevSecret, 2)
				if (isPaid(prev)) {
					if (!clientSecret && same) {
						setClientSecret(same.cs)
						setReservation(same.data)
					}
					return finishPayment(prev.status)
				}
				if (prev.status === "unknown") return setErr(paymentCopy(locale).unknown)
			}
			const res = await fetch("/api/create-payment-intent", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					slug, unitAmountMxn, quantity, people, dateISO,
					customerName: name.trim(), customerEmail: email.trim(), customerPhone: phone.trim(),
					cardName, expeditionName, locale, rideAddon: ride && rideEligible,
				}),
			})
			const data = await res.json()
			if (!res.ok) throw new Error(data.error || "init")
			const booked: Reservation = { dateISO, people, quantity, totalMxn: data.totalMxn ?? totalMxn, name: name.trim(), email: email.trim(), phone: phone.trim(), folio: data.folio, paymentIntentId: data.paymentIntentId }
			savePending(pendingKey, data.clientSecret, booked)
			setClientSecret(data.clientSecret)
			setReservation(booked)
			setStep("pay")
		} catch {
			setErr(t.errGeneric)
		} finally {
			setBusy(false)
		}
	}

	const options: StripeElementsOptions | undefined = clientSecret
		? {
				clientSecret,
				locale: stripeLocale(locale),
				fonts: [{ cssSrc: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" }],
				appearance: {
					theme: "night",
					variables: { colorPrimary: "#28c2a0", colorBackground: "#0d222f", colorText: "#f4efe4", colorTextSecondary: "#cdc6b4", colorDanger: "#ff8a80", fontFamily: "Poppins, sans-serif", borderRadius: "12px", spacingUnit: "4px" },
					rules: {
						".Input": { border: "1.5px solid rgba(244,239,228,0.16)", backgroundColor: "rgba(244,239,228,0.04)" },
						".Input:focus": { border: "1.5px solid #28c2a0", boxShadow: "0 0 0 1px #28c2a0" },
						".Label": { color: "#cdc6b4", fontSize: "13px" },
						".Tab": { border: "1.5px solid rgba(244,239,228,0.16)", backgroundColor: "rgba(244,239,228,0.04)" },
						".Tab--selected": { border: "1.5px solid #28c2a0", backgroundColor: "rgba(40,194,160,0.12)" },
						".Tab--selected .TabIcon, .Tab--selected .TabLabel": { color: "#f4efe4" },
					},
				},
			}
		: undefined

	const maxHead = !perPerson && maxPeople ? maxPeople : season.maxPeople
	const clamp = (n: number) => Math.max(1, Math.min(maxHead, n))

	const modal = (
		<div className="checkout-overlay" onMouseDown={onClose}>
			<div ref={modalRef} className={`checkout-modal${image ? " has-hero" : ""}`} onMouseDown={(e) => e.stopPropagation()}>
				{image && <img src={image} alt={expeditionName} className="checkout-hero" />}
				<button type="button" className="checkout-close" onClick={onClose} aria-label={t.close}>×</button>

				<div className="checkout-summary">
					<span className="kicker">{expeditionName}</span>
					<h3>{cardName}</h3>
					<div className="checkout-amount">{formatMxn(totalMxn)} <span>MXN</span></div>
					{perPerson && people > 1 && (
						<div className="checkout-breakdown">{people} × {formatMxn(unitMxn)} {t.perPerson}</div>
					)}
					{!perPerson && <div className="checkout-breakdown">{t.perBoat}</div>}
				</div>

				{step === "details" && items && items.length > 0 && (
					<div className="checkout-includes">
						<span className="checkout-includes-h">{t.includes}</span>
						<ul>
							{items.map((it) => <li key={it}>{it}</li>)}
						</ul>
					</div>
				)}

				{step === "details" && (
					<form onSubmit={submitDetails} className="checkout-form res-form">
						<label className="res-field">
							<span>{t.date}</span>
							<input type="date" required value={dateISO} min={tomorrowISO()} onChange={(e) => setDateISO(e.target.value)} />
							<em className="res-hint">{dateNote(slug, locale) || `${t.season}: ${seasonLabel(slug, locale)}`}</em>
						</label>

						<div className="res-field">
							<span>{t.people}</span>
							<div className="res-stepper">
								<button type="button" onClick={() => setPeople((p) => clamp(p - 1))} aria-label="-">−</button>
								<input type="number" min={1} max={maxHead} value={people} onChange={(e) => setPeople(clamp(Number(e.target.value) || 1))} />
								<button type="button" onClick={() => setPeople((p) => clamp(p + 1))} aria-label="+">+</button>
							</div>
							{groupRule && (
								<em className="res-hint">
									{t.groupHint.replace("{group}", formatMxn(groupRule.groupMxn)).replace("{small}", formatMxn(groupRule.smallMxn)).replace("{min}", String(groupRule.minPeople))}
								</em>
							)}
						</div>

						<label className="res-field">
							<span>{t.name}</span>
							<input type="text" required value={name} placeholder={t.namePh} onChange={(e) => setName(e.target.value)} />
						</label>
						<label className="res-field">
							<span>{t.email}</span>
							<input type="email" required value={email} placeholder="tu@correo.com" onChange={(e) => setEmail(e.target.value)} />
						</label>
						<label className="res-field">
							<span>{t.phone}</span>
							<input type="tel" required value={phone} placeholder={t.phonePh} onChange={(e) => setPhone(e.target.value)} />
						</label>

						{rideEligible && (
							<label className={`res-ride${ride ? " is-on" : ""}`}>
								<span className="res-ride-flag">ℹ️ {RIDE_NOT_INCLUDED[locale] ?? RIDE_NOT_INCLUDED.es}</span>
								<input type="checkbox" checked={ride} onChange={(e) => setRide(e.target.checked)} />
								<span className="res-ride-body">
									<span className="res-ride-q">🚐 {fillRide(t.rideQuestion)}</span>
									<span className="res-ride-note">{fillRide(t.rideNote)}</span>
								</span>
								<span className="res-ride-price">+{formatMxn(rideCost)}</span>
							</label>
						)}

						{rideMxn > 0 && (
							<div className="checkout-breakdown res-ride-line">+ {fillRide(t.rideLine)} · {formatMxn(rideMxn)} MXN</div>
						)}

						<div className="res-total">
							<span>{t.total}</span>
							<strong>{formatMxn(totalMxn)} MXN</strong>
						</div>
						<p className="res-cancel">↺ {t.cancelNote}</p>

						{err && <p className="checkout-error">⚠️ {err}</p>}
						<button type="submit" className="btn btn-teal checkout-submit" disabled={busy}>
							{busy ? t.processing : t.continue}
						</button>
					</form>
				)}

				{step === "pay" && clientSecret && options && reservation && (
					<Elements stripe={getStripeClient()} options={options}>
						<PaymentForm
							clientSecret={clientSecret}
							locale={locale}
							emailDefault={reservation.email}
							returnUrl={`${window.location.origin}/${locale}/reserva/${reservation.paymentIntentId}`}
							onBack={() => setStep("details")}
							onDone={finishPayment}
							onPending={() => finishPayment("processing")}
						/>
					</Elements>
				)}

				{step === "result" && reservation && (
					<>
						<ParticipantInfoPrompt clientSecret={clientSecret} locale={locale} />
						<Voucher data={{ folio: reservation.folio, expeditionName, cardName, dateISO: reservation.dateISO, people: reservation.people, totalMxn: reservation.totalMxn, locale, status: resultStatus, includes: rideMxn > 0 ? [...(items ?? []), fillRide(t.rideLine)] : items }} />
						<div className="voucher-actions">
							<a className="btn btn-solid" href={`/${locale}/reserva/${reservation.paymentIntentId}`}>{t.viewVoucher}</a>
							<button type="button" className="btn btn-ghost" onClick={onClose}>{t.close}</button>
						</div>
					</>
				)}
			</div>
		</div>
	)

	return createPortal(modal, document.body)
}

function PaymentForm({ clientSecret, locale, emailDefault, returnUrl, onBack, onDone, onPending }: { clientSecret: string; locale: string; emailDefault: string; returnUrl: string; onBack: () => void; onDone: (status: PaidStatus) => void; onPending: () => void }) {
	const t = copy[locale] ?? copy.es
	const [email, setEmail] = useState(emailDefault)
	const { submit, submitting, message, ready, checkLabel } = useConfirmPayment({ clientSecret, returnUrl, email, locale, onDone, onPending })

	return (
		<form onSubmit={submit} className="checkout-form">
			<button type="button" className="checkout-back" onClick={onBack}>{t.editDetails}</button>
			<LinkAuthenticationElement options={{ defaultValues: { email: emailDefault } }} onChange={(e) => setEmail(e.value.email)} />
			<PaymentElement options={{ layout: "tabs" }} />
			{message && <p className="checkout-error">⚠️ {message}</p>}
			<button type="submit" className="btn btn-teal checkout-submit" disabled={!ready || submitting}>
				{submitting ? t.processing : checkLabel ?? t.pay}
			</button>
			<p className="checkout-secure">🔒 {t.secure}</p>
		</form>
	)
}
