"use client"

import { rideAddonAvailable, rideAddonMxn, rideRoute, rideUnitLabel, RIDE_NOT_INCLUDED } from "@/lib/ride-addon"
import { groupUnitPrice } from "@/lib/group-pricing"
import { useEffect, useMemo, useState, type FormEvent } from "react"
import { Elements, PaymentElement, LinkAuthenticationElement } from "@stripe/react-stripe-js"
import type { StripeElementLocale, StripeElementsOptions } from "@stripe/stripe-js"
import { getStripeClient } from "@/lib/stripe-client"
import { dateNote, getSeason, seasonLabel, isDateInSeason } from "@/lib/expedition-seasons"
import { folioFromPaymentIntent, formatMxn } from "@/lib/reservation"
import { checkPayment, clearPending, isPaid, paymentCopy, savePending, useConfirmPayment, useResumePayment } from "@/lib/payment-check"
import PaymentResumeNotice from "@/components/PaymentResumeNotice"
import type { BookableActivity } from "@/lib/bookable-activities"
import { computePackageDiscount } from "@/lib/packages"
import { useCart } from "@/contexts/CartContext"
import type { Locale } from "@/lib/i18n"
import ParticipantInfoPrompt from "@/components/ParticipantInfoPrompt"

const DEPOSIT_RATE = 0.2
/** Igual que lib/deposit.ts: el anticipo solo se ofrece con 3 o más actividades. */
const DEPOSIT_MIN_ITEMS = 3
const MAX_ITEMS = 6
const PENDING_KEY = "cart"
/** Lo que hace falta para enseñar la confirmación si el cliente sale y regresa. */
interface PendingCart {
	paidMode: "full" | "deposit"
	totals: { subtotal: number; discount: number; total: number; deposit: number; remaining: number }
}

function stripeLocale(locale: string): StripeElementLocale {
	if (locale === "es" || locale === "en" || locale === "fr" || locale === "zh" || locale === "de" || locale === "it") return locale
	return "auto"
}
function tomorrowISO(): string {
	const d = new Date()
	d.setDate(d.getDate() + 1)
	return d.toISOString().slice(0, 10)
}

const RIDE_Q: Record<string, string> = { es: "Transporte", en: "Transport", fr: "Transfert", zh: "接送", ca: "Transport", de: "Transport", it: "Trasporto" }

interface UI {
	title: string; sub: string; pick: string; add: string; inCart: string; yourTrip: string; empty: string;
	option: string; refresher: string; date: string; people: string; per: string; season: string; remove: string; from: string;
	name: string; email: string; phone: string; namePh: string; phonePh: string;
	subtotal: string; discount: string; total: string; deposit: string; remaining: string; payNote: string;
	payBtn: string; processing: string; secure: string; back: string; pay: string;
	okTitle: string; okText: string; close: string; emailSent: string;
	errItems: string; errDate: string; errName: string; errEmail: string; errPhone: string; errGeneric: string;
	dueToday: string; payFullBtn: string; depositHint: string; modeTitle: string; modeFull: string; modeDeposit: string;
	okTitleFull: string; okTextFull: string; paidFull: string; payFull: string;
}

const copy: Record<string, UI> = {
	es: { title: "Arma tu reserva", sub: "Elige tus actividades y paga en línea. Con 3 o más actividades puedes apartar con solo el 20%.", pick: "Elige tus actividades", add: "Agregar", inCart: "Agregada", yourTrip: "Tu reserva", empty: "Aún no has agregado actividades.", option: "Opción", refresher: "Buceo certificado: si no has buceado en los últimos 6 meses, es obligatorio hacer un refresher con costo adicional de $600 MXN por persona.", date: "Fecha", people: "Personas", per: "persona", season: "Temporada", remove: "Quitar", from: "desde", name: "Nombre completo", email: "Correo electrónico", phone: "Teléfono / WhatsApp", namePh: "Tu nombre", phonePh: "+52 …", subtotal: "Subtotal", discount: "Descuento de paquete", total: "Total", deposit: "Anticipo a pagar hoy (20%)", remaining: "Restante (el día del tour)", payNote: "El restante lo pagas en efectivo, transferencia o tarjeta el día de tus tours.", payBtn: "Apartar con 20%", processing: "Procesando…", secure: "Pago seguro procesado por Stripe", back: "← Editar", pay: "Pagar anticipo", okTitle: "¡Tu reserva está apartada!", okText: "Te enviamos un correo de bienvenida con el resumen, el calendario de todas tus actividades y el restante por liquidar.", close: "Cerrar", emailSent: "Revisa tu correo (y spam).", errItems: "Agrega al menos una actividad con su fecha.", errDate: "Elige una fecha futura y en temporada para cada actividad.", errName: "Escribe tu nombre.", errEmail: "Correo inválido.", errPhone: "Teléfono inválido.", errGeneric: "No pudimos iniciar el pago. Intenta de nuevo o escríbenos por WhatsApp.", dueToday: "A pagar hoy", payFullBtn: "Pagar", depositHint: "Con 3 o más actividades puedes apartar con solo el 20% y pagar el resto el día del tour.", modeTitle: "¿Cómo quieres pagar?", modeFull: "Pagar todo hoy", modeDeposit: "Apartar con 20%", okTitleFull: "¡Tu reserva está confirmada!", okTextFull: "Te enviamos un correo de bienvenida con el resumen y el calendario de todas tus actividades.", paidFull: "Pagado", payFull: "Pagar" },
	en: { title: "Build your reservation", sub: "Pick your activities and pay online. With 3 or more activities you can reserve with just 20%.", pick: "Choose your activities", add: "Add", inCart: "Added", yourTrip: "Your reservation", empty: "You haven't added any activities yet.", option: "Option", refresher: "Certified diving: if you haven't dived in the last 6 months, a refresher is required at an extra $600 MXN per person.", date: "Date", people: "People", per: "person", season: "Season", remove: "Remove", from: "from", name: "Full name", email: "Email", phone: "Phone / WhatsApp", namePh: "Your name", phonePh: "+1 …", subtotal: "Subtotal", discount: "Package discount", total: "Total", deposit: "Deposit due today (20%)", remaining: "Balance (day of tour)", payNote: "You pay the balance in cash, transfer or card on the day of your tours.", payBtn: "Reserve with 20%", processing: "Processing…", secure: "Secure payment processed by Stripe", back: "← Edit", pay: "Pay deposit", okTitle: "Your reservation is held!", okText: "We've sent you a welcome email with the summary, the calendar of all your activities and the balance due.", close: "Close", emailSent: "Check your email (and spam).", errItems: "Add at least one activity with its date.", errDate: "Pick a future, in-season date for each activity.", errName: "Enter your name.", errEmail: "Invalid email.", errPhone: "Invalid phone.", errGeneric: "We couldn't start the payment. Try again or message us on WhatsApp.", dueToday: "Due today", payFullBtn: "Pay", depositHint: "With 3 or more activities you can reserve with just 20% and pay the rest on the day of your tour.", modeTitle: "How would you like to pay?", modeFull: "Pay in full today", modeDeposit: "Reserve with 20%", okTitleFull: "Your reservation is confirmed!", okTextFull: "We've sent you a welcome email with the summary and the calendar of all your activities.", paidFull: "Paid", payFull: "Pay" },
	fr: { title: "Composez votre réservation", sub: "Choisissez vos activités et payez en ligne. Avec 3 activités ou plus, vous pouvez réserver avec seulement 20%.", pick: "Choisissez vos activités", add: "Ajouter", inCart: "Ajoutée", yourTrip: "Votre réservation", empty: "Vous n'avez pas encore ajouté d'activités.", option: "Option", refresher: "Plongée certifiée : si vous n'avez pas plongé au cours des 6 derniers mois, un refresher est obligatoire, pour 600 MXN de plus par personne.", date: "Date", people: "Personnes", per: "personne", season: "Saison", remove: "Retirer", from: "dès", name: "Nom complet", email: "E-mail", phone: "Téléphone / WhatsApp", namePh: "Votre nom", phonePh: "+33 …", subtotal: "Sous-total", discount: "Remise forfait", total: "Total", deposit: "Acompte à payer aujourd'hui (20%)", remaining: "Solde (le jour du tour)", payNote: "Vous réglez le solde en espèces, virement ou carte le jour de vos tours.", payBtn: "Réserver avec 20%", processing: "Traitement…", secure: "Paiement sécurisé traité par Stripe", back: "← Modifier", pay: "Payer l'acompte", okTitle: "Votre réservation est enregistrée !", okText: "Nous vous avons envoyé un e-mail de bienvenue avec le résumé, l'agenda de toutes vos activités et le solde à régler.", close: "Fermer", emailSent: "Vérifiez votre e-mail (et les spams).", errItems: "Ajoutez au moins une activité avec sa date.", errDate: "Choisissez une date future et en saison pour chaque activité.", errName: "Indiquez votre nom.", errEmail: "E-mail invalide.", errPhone: "Téléphone invalide.", errGeneric: "Nous n'avons pas pu démarrer le paiement. Réessayez ou écrivez-nous sur WhatsApp.", dueToday: "À payer aujourd'hui", payFullBtn: "Payer", depositHint: "Avec 3 activités ou plus, vous pouvez réserver avec seulement 20% et payer le reste le jour du tour.", modeTitle: "Comment souhaitez-vous payer ?", modeFull: "Tout payer aujourd'hui", modeDeposit: "Réserver avec 20%", okTitleFull: "Votre réservation est confirmée !", okTextFull: "Nous vous avons envoyé un e-mail de bienvenue avec le résumé et l'agenda de toutes vos activités.", paidFull: "Payé", payFull: "Payer" },
	zh: { title: "定制你的预订", sub: "选择活动并在线支付。预订3项或以上活动时，可先付20%定金。", pick: "选择你的活动", add: "添加", inCart: "已添加", yourTrip: "你的预订", empty: "你还没有添加任何活动。", option: "选项", refresher: "认证潜水:如果你在过去6个月内没有潜过水,必须参加复习课程(Refresher),每人额外收费600墨西哥比索。", date: "日期", people: "人数", per: "人", season: "季节", remove: "移除", from: "起", name: "全名", email: "电子邮箱", phone: "电话 / WhatsApp", namePh: "你的姓名", phonePh: "+86 …", subtotal: "小计", discount: "套餐折扣", total: "总计", deposit: "今天支付的定金（20%）", remaining: "余额（行程当天）", payNote: "余额在行程当天以现金、转账或刷卡支付。", payBtn: "付20%预订", processing: "处理中…", secure: "由 Stripe 处理的安全支付", back: "← 编辑", pay: "支付定金", okTitle: "你的预订已保留！", okText: "我们已向你发送欢迎邮件，内含摘要、所有活动的日历以及待付余额。", close: "关闭", emailSent: "请查看你的邮箱（及垃圾邮件）。", errItems: "请至少添加一个活动及其日期。", errDate: "请为每个活动选择一个未来且在季节内的日期。", errName: "请输入你的姓名。", errEmail: "邮箱无效。", errPhone: "电话无效。", errGeneric: "无法开始付款。请重试或通过 WhatsApp 联系我们。", dueToday: "今天支付", payFullBtn: "支付", depositHint: "预订3项或以上活动时，可先付20%定金，其余在行程当天支付。", modeTitle: "选择付款方式", modeFull: "今天全额支付", modeDeposit: "先付20%定金", okTitleFull: "你的预订已确认！", okTextFull: "我们已向你发送欢迎邮件，内含摘要和所有活动的日历。", paidFull: "已付", payFull: "支付" },
	ca: { title: "Munta la teva reserva", sub: "Tria les teves activitats i paga en línia. Amb 3 activitats o més pots apartar amb només el 20%.", pick: "Tria les teves activitats", add: "Afegir", inCart: "Afegida", yourTrip: "La teva reserva", empty: "Encara no has afegit activitats.", option: "Opció", refresher: "Busseig certificat: si no has bussejat en els últims 6 mesos, és obligatori fer un refresher amb un cost addicional de 600 MXN per persona.", date: "Data", people: "Persones", per: "persona", season: "Temporada", remove: "Treure", from: "des de", name: "Nom complet", email: "Correu electrònic", phone: "Telèfon / WhatsApp", namePh: "El teu nom", phonePh: "+34 …", subtotal: "Subtotal", discount: "Descompte de paquet", total: "Total", deposit: "Bestreta a pagar avui (20%)", remaining: "Pendent (el dia del tour)", payNote: "El pendent el pagues en efectiu, transferència o targeta el dia dels teus tours.", payBtn: "Apartar amb 20%", processing: "Processant…", secure: "Pagament segur processat per Stripe", back: "← Editar", pay: "Pagar bestreta", okTitle: "La teva reserva està apartada!", okText: "T'hem enviat un correu de benvinguda amb el resum, el calendari de totes les teves activitats i el pendent de liquidar.", close: "Tancar", emailSent: "Revisa el teu correu (i el correu brossa).", errItems: "Afegeix almenys una activitat amb la seva data.", errDate: "Tria una data futura i en temporada per a cada activitat.", errName: "Escriu el teu nom.", errEmail: "Correu no vàlid.", errPhone: "Telèfon no vàlid.", errGeneric: "No hem pogut iniciar el pagament. Torna-ho a provar o escriu-nos per WhatsApp.", dueToday: "A pagar avui", payFullBtn: "Pagar", depositHint: "Amb 3 activitats o més pots apartar amb només el 20% i pagar la resta el dia del tour.", modeTitle: "Com vols pagar?", modeFull: "Pagar-ho tot avui", modeDeposit: "Apartar amb 20%", okTitleFull: "La teva reserva està confirmada!", okTextFull: "T'hem enviat un correu de benvinguda amb el resum i el calendari de totes les teves activitats.", paidFull: "Pagat", payFull: "Pagar" },
	de: { title: "Buchung zusammenstellen", sub: "Wähle deine Aktivitäten und bezahle online. Ab 3 Aktivitäten kannst du mit nur 20 % reservieren.", pick: "Wähle deine Aktivitäten", add: "Hinzufügen", inCart: "Hinzugefügt", yourTrip: "Deine Buchung", empty: "Du hast noch keine Aktivitäten hinzugefügt.", option: "Option", refresher: "Tauchen mit Tauchschein: Wenn du in den letzten 6 Monaten nicht getaucht bist, ist ein Refresher Pflicht, für $600 MXN extra pro Person.", date: "Datum", people: "Personen", per: "Person", season: "Saison", remove: "Entfernen", from: "ab", name: "Vollständiger Name", email: "E-Mail", phone: "Telefon / WhatsApp", namePh: "Dein Name", phonePh: "+49 …", subtotal: "Zwischensumme", discount: "Paketrabatt", total: "Gesamt", deposit: "Heute fällige Anzahlung (20 %)", remaining: "Restbetrag (am Tag der Tour)", payNote: "Den Restbetrag zahlst du am Tag deiner Touren bar, per Überweisung oder mit Karte.", payBtn: "Mit 20 % reservieren", processing: "Wird bearbeitet…", secure: "Sichere Zahlung über Stripe", back: "← Ändern", pay: "Anzahlung bezahlen", okTitle: "Deine Buchung ist reserviert!", okText: "Wir haben dir eine Willkommens-E-Mail mit der Übersicht, dem Kalender all deiner Aktivitäten und dem offenen Restbetrag geschickt.", close: "Schließen", emailSent: "Schau in dein Postfach (auch in den Spam-Ordner).", errItems: "Füge mindestens eine Aktivität mit Datum hinzu.", errDate: "Wähle für jede Aktivität ein zukünftiges Datum in der Saison.", errName: "Gib deinen Namen ein.", errEmail: "Ungültige E-Mail.", errPhone: "Ungültige Telefonnummer.", errGeneric: "Wir konnten die Zahlung nicht starten. Versuch es noch einmal oder schreib uns per WhatsApp.", dueToday: "Heute zu zahlen", payFullBtn: "Bezahlen", depositHint: "Ab 3 Aktivitäten kannst du mit nur 20 % reservieren und den Rest am Tag deiner Tour zahlen.", modeTitle: "Wie möchtest du bezahlen?", modeFull: "Heute alles bezahlen", modeDeposit: "Mit 20 % reservieren", okTitleFull: "Deine Buchung ist bestätigt!", okTextFull: "Wir haben dir eine Willkommens-E-Mail mit der Übersicht und dem Kalender all deiner Aktivitäten geschickt.", paidFull: "Bezahlt", payFull: "Bezahlen" },
	it: { title: "Componi la tua prenotazione", sub: "Scegli le tue attività e paga online. Con 3 o più attività puoi prenotare con solo il 20%.", pick: "Scegli le tue attività", add: "Aggiungi", inCart: "Aggiunta", yourTrip: "La tua prenotazione", empty: "Non hai ancora aggiunto attività.", option: "Opzione", refresher: "Immersioni con brevetto: se non ti immergi da più di 6 mesi, è obbligatorio un refresher con un costo aggiuntivo di $600 MXN a persona.", date: "Data", people: "Persone", per: "persona", season: "Stagione", remove: "Rimuovi", from: "da", name: "Nome e cognome", email: "E-mail", phone: "Telefono / WhatsApp", namePh: "Il tuo nome", phonePh: "+39 …", subtotal: "Subtotale", discount: "Sconto pacchetto", total: "Totale", deposit: "Acconto da pagare oggi (20%)", remaining: "Saldo (il giorno del tour)", payNote: "Il saldo lo paghi in contanti, con bonifico o con carta il giorno dei tuoi tour.", payBtn: "Prenota con il 20%", processing: "Elaborazione…", secure: "Pagamento sicuro elaborato da Stripe", back: "← Modifica", pay: "Paga l'acconto", okTitle: "La tua prenotazione è bloccata!", okText: "Ti abbiamo inviato un'e-mail di benvenuto con il riepilogo, il calendario di tutte le tue attività e il saldo da pagare.", close: "Chiudi", emailSent: "Controlla la tua e-mail (anche lo spam).", errItems: "Aggiungi almeno un'attività con la sua data.", errDate: "Scegli per ogni attività una data futura e in stagione.", errName: "Inserisci il tuo nome.", errEmail: "E-mail non valida.", errPhone: "Telefono non valido.", errGeneric: "Non siamo riusciti ad avviare il pagamento. Riprova o scrivici su WhatsApp.", dueToday: "Da pagare oggi", payFullBtn: "Paga", depositHint: "Con 3 o più attività puoi prenotare con solo il 20% e pagare il resto il giorno del tour.", modeTitle: "Come vuoi pagare?", modeFull: "Paga tutto oggi", modeDeposit: "Prenota con il 20%", okTitleFull: "La tua prenotazione è confermata!", okTextFull: "Ti abbiamo inviato un'e-mail di benvenuto con il riepilogo e il calendario di tutte le tue attività.", paidFull: "Pagato", payFull: "Paga" },
}

export default function DepositBuilder({ locale = "es", activities }: { locale?: Locale; activities: BookableActivity[] }) {
	const t = copy[locale] ?? copy.es
	const { items: cart, add, update: updateItem, remove: removeItem, clear: clearCart, ready: cartReady } = useCart()
	const [name, setName] = useState("")
	const [email, setEmail] = useState("")
	const [phone, setPhone] = useState("")
	const [step, setStep] = useState<"build" | "pay" | "result">("build")
	const [clientSecret, setClientSecret] = useState<string | null>(null)
	const [folio, setFolio] = useState("")
	const [totals, setTotals] = useState({ subtotal: 0, discount: 0, total: 0, deposit: 0, remaining: 0 })
	const [err, setErr] = useState<string | null>(null)
	const [payChoice, setPayChoice] = useState<"full" | "deposit">("full")
	const [paidMode, setPaidMode] = useState<"full" | "deposit">("full")
	const [busy, setBusy] = useState(false)

	const itemRide = (it: { slug: string; people: number; ride?: boolean }) => (it.ride && rideAddonAvailable(it.slug) ? rideAddonMxn(it.slug, it.people) : 0)
	// Precio por persona según el grupo (p. ej. buceo: más caro con 1 o 2 personas); el servidor cobra lo mismo.
	const unitOf = (it: { slug: string; unitAmountMxn: number; people: number }) => groupUnitPrice(it.slug, it.unitAmountMxn, it.people)
	const subtotal = useMemo(() => cart.reduce((s, it) => s + unitOf(it) * it.people + itemRide(it), 0), [cart])
	const { discountMxn: discount, applied: appliedPackages } = useMemo(
		() => computePackageDiscount(cart.map((it) => ({ slug: it.slug, unitAmountMxn: unitOf(it), people: it.people })), locale),
		[cart, locale],
	)
	const total = subtotal - discount
	// Pago completo por defecto; con 3+ actividades el cliente puede elegir apartar con 20%.
	const canDeposit = cart.length >= DEPOSIT_MIN_ITEMS
	const payMode = canDeposit ? payChoice : "full"
	const deposit = payMode === "deposit" ? Math.round(total * DEPOSIT_RATE) : total
	const remaining = total - deposit

	const optionsBySlug = useMemo(() => new Map(activities.map((a) => [a.slug, a.options])), [activities])

	// Carritos guardados de antes: el nombre de la opción siempre debe coincidir con su precio.
	useEffect(() => {
		for (const it of cart) {
			const match = optionsBySlug.get(it.slug)?.find((o) => o.amountMxn === it.unitAmountMxn)
			if (match && match.name !== it.cardName) updateItem(it.key, { cardName: match.name })
		}
	}, [cart, optionsBySlug, updateItem])

	// Enlaces como /arma-tu-reserva?add=safari-bahia-magdalena,tiburon-ballena (p. ej. desde el aviso de
	// temporada) llegan con esas actividades ya en el carrito, sin duplicar las que ya estaban.
	const [addedFromLink, setAddedFromLink] = useState(false)
	useEffect(() => {
		if (addedFromLink || !cartReady) return
		setAddedFromLink(true)
		let slugs: string[] = []
		// &date=YYYY-MM-DD (p. ej. la última salida del Sardine Run) llega ya puesta si es válida.
		let linkDate = ""
		try {
			const url = new URL(window.location.href)
			slugs = (url.searchParams.get("add") ?? "").split(",").map((s) => s.trim()).filter(Boolean)
			if (!slugs.length) return
			const d = url.searchParams.get("date") ?? ""
			if (/^\d{4}-\d{2}-\d{2}$/.test(d)) linkDate = d
			url.searchParams.delete("add")
			url.searchParams.delete("date")
			window.history.replaceState(null, "", url.pathname + url.search + url.hash)
		} catch {
			return
		}
		let count = cart.length
		for (const slug of slugs) {
			const a = activities.find((x) => x.slug === slug)
			if (!a || cart.some((it) => it.slug === slug) || count >= MAX_ITEMS) continue
			const dateISO = linkDate && linkDate >= tomorrowISO() && isDateInSeason(a.slug, linkDate) ? linkDate : ""
			add({ slug: a.slug, title: a.title, cardName: a.cardName, unitAmountMxn: a.unitAmountMxn, image: a.image, dateISO, people: 1 })
			count++
		}
	}, [addedFromLink, cartReady, cart, activities, add])

	function finishPayment() {
		clearPending(PENDING_KEY)
		clearCart()
		setStep("result")
	}

	// Regresó de autorizar en su banco, o recargó la página después de pagar.
	const resume = useResumePayment<PendingCart>({
		storageKey: PENDING_KEY,
		maxDays: 1,
		ready: cartReady,
		onPaid: ({ cs, id, amountMxn, data, params }) => {
			setClientSecret(cs)
			setFolio(folioFromPaymentIntent(id))
			setPaidMode(data?.paidMode ?? (params.get("modo") === "deposit" ? "deposit" : "full"))
			// Sin el detalle guardado (regresó en otro navegador) solo enseñamos lo que Stripe confirma: lo pagado.
			setTotals(data?.totals ?? { subtotal: 0, discount: 0, total: 0, deposit: amountMxn, remaining: 0 })
			finishPayment()
		},
	})

	// La confirmación es más corta que el formulario: sin esto la pantalla se queda en el pie de página.
	useEffect(() => {
		if (step === "result") window.scrollTo({ top: 0, behavior: "instant" })
	}, [step])

	function addActivity(a: BookableActivity) {
		if (cart.length >= MAX_ITEMS) return
		add({ slug: a.slug, title: a.title, cardName: a.cardName, unitAmountMxn: a.unitAmountMxn, image: a.image, dateISO: "", people: 1 })
	}

	async function startPayment(e: FormEvent) {
		e.preventDefault()
		if (cart.length === 0) return setErr(t.errItems)
		for (const it of cart) {
			if (!it.dateISO || it.dateISO < tomorrowISO() || !isDateInSeason(it.slug, it.dateISO)) return setErr([t.errDate, dateNote(it.slug, locale)].filter(Boolean).join(" "))
		}
		if (name.trim().length < 2) return setErr(t.errName)
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setErr(t.errEmail)
		if (phone.trim().length < 7) return setErr(t.errPhone)
		setErr(null)
		setBusy(true)
		try {
			// Volvió del formulario de tarjeta: antes de crear otro cobro, ver si el anterior ya entró.
			if (clientSecret) {
				const prev = await checkPayment(clientSecret, 2)
				if (isPaid(prev)) return finishPayment()
				if (prev.status === "unknown") return setErr(paymentCopy(locale).unknown)
			}
			const res = await fetch("/api/create-deposit-intent", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					items: cart.map((it) => ({ slug: it.slug, cardName: it.cardName, expeditionName: it.title, unitAmountMxn: it.unitAmountMxn, people: it.people, dateISO: it.dateISO, ride: !!it.ride && rideAddonAvailable(it.slug) })),
					customerName: name.trim(), customerEmail: email.trim(), customerPhone: phone.trim(), locale, payMode,
				}),
			})
			const data = await res.json()
			if (!res.ok) throw new Error(data.error || "init")
			setClientSecret(data.clientSecret)
			setFolio(data.folio)
			const mode = data.payMode === "deposit" ? "deposit" : "full"
			const sums = { subtotal: data.subtotalMxn ?? subtotal, discount: data.discountMxn ?? discount, total: data.totalMxn ?? total, deposit: data.depositMxn ?? deposit, remaining: data.remainingMxn ?? remaining }
			setPaidMode(mode)
			setTotals(sums)
			savePending<PendingCart>(PENDING_KEY, data.clientSecret, { paidMode: mode, totals: sums })
			setStep("pay")
		} catch (e2) {
			setErr(e2 instanceof Error && e2.message !== "init" ? t.errGeneric : t.errGeneric)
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
				},
			}
		: undefined

	if (resume.state === "checking" || resume.state === "unknown") {
		return <PaymentResumeNotice state={resume.state} locale={locale} onRetry={resume.retry} />
	}

	if (step === "result") {
		const fullPaid = paidMode === "full"
		return (
			<div className="dep-result">
				<ParticipantInfoPrompt clientSecret={clientSecret} locale={locale} />
				<div className="dep-result-badge">✓</div>
				<h2>{fullPaid ? t.okTitleFull : t.okTitle}</h2>
				<p className="dep-result-text">{fullPaid ? t.okTextFull : t.okText}</p>
				<div className="dep-result-folio">{folio}</div>
				<div className="dep-sum">
					{totals.discount > 0 && (
						<>
							<div className="dep-sum-row"><span>{t.subtotal}</span><strong>{formatMxn(totals.subtotal)} MXN</strong></div>
							<div className="dep-sum-row dep-sum-disc"><span>🎁 {t.discount}</span><strong>−{formatMxn(totals.discount)} MXN</strong></div>
						</>
					)}
					{totals.total > 0 && <div className="dep-sum-row"><span>{t.total}</span><strong>{formatMxn(totals.total)} MXN</strong></div>}
					<div className="dep-sum-row dep-sum-paid"><span>{fullPaid ? t.paidFull : t.deposit}</span><strong>{formatMxn(totals.deposit)} MXN</strong></div>
					{!fullPaid && totals.remaining > 0 && <div className="dep-sum-row"><span>{t.remaining}</span><strong>{formatMxn(totals.remaining)} MXN</strong></div>}
				</div>
				{!fullPaid && <p className="dep-note">💵 {t.payNote}</p>}
				<p className="dep-email-sent">📧 {t.emailSent}</p>
			</div>
		)
	}

	if (step === "pay" && clientSecret && options) {
		return (
			<div className="dep-pay">
				<div className="dep-pay-head">
					<button type="button" className="checkout-back" onClick={() => setStep("build")}>{t.back}</button>
					<div className="dep-pay-amount"><span>{paidMode === "deposit" ? t.deposit : t.dueToday}</span><strong>{formatMxn(totals.deposit)} MXN</strong></div>
				</div>
				<Elements stripe={getStripeClient()} options={options}>
					<DepositPaymentForm clientSecret={clientSecret} locale={locale} full={paidMode !== "deposit"} emailDefault={email} returnUrl={`${window.location.origin}/${locale}/arma-tu-reserva?modo=${paidMode}`} onDone={finishPayment} />
				</Elements>
			</div>
		)
	}

	const added = new Set(cart.map((c) => c.slug))

	return (
		<div className="dep-wrap">
			<div className="dep-head">
				<h1>{t.title}</h1>
				<p>{t.sub}</p>
			</div>

			<div className="dep-grid">
				<section className="dep-catalog">
					<h2 className="dep-sec-title">{t.pick}</h2>
					<div className="dep-cards">
						{activities.map((a) => (
							<div key={a.slug} className="dep-card">
								<div className="dep-card-img" style={{ backgroundImage: `linear-gradient(rgba(8,21,31,0.15), rgba(8,21,31,0.65)), url("${a.image}")` }} />
								<div className="dep-card-body">
									<h3>{a.title}</h3>
									<div className="dep-card-price">{t.from} {formatMxn(a.fromAmountMxn)} <span>MXN / {t.per}</span></div>
									<button type="button" className={`btn ${added.has(a.slug) ? "btn-ghost" : "btn-teal"} dep-add`} onClick={() => addActivity(a)} disabled={cart.length >= MAX_ITEMS}>
										{added.has(a.slug) ? `+ ${t.add}` : t.add}
									</button>
								</div>
							</div>
						))}
					</div>
				</section>

				<aside className="dep-cart">
					<h2 className="dep-sec-title">{t.yourTrip}</h2>
					{cart.length === 0 && <p className="dep-empty">{t.empty}</p>}
					{cart.map((it) => {
						const season = getSeason(it.slug)
						const opts = optionsBySlug.get(it.slug) ?? []
						return (
							<div key={it.key} className="dep-item">
								<div className="dep-item-top">
									<div className="dep-item-title">{it.title}</div>
									<button type="button" className="dep-item-remove" onClick={() => removeItem(it.key)} aria-label={t.remove}>×</button>
								</div>
								{opts.length > 1 && (
									<label className="dep-item-option">
										<span>{t.option}</span>
										<select
											value={String(it.unitAmountMxn)}
											onChange={(e) => {
												const o = opts.find((x) => String(x.amountMxn) === e.target.value)
												if (o) updateItem(it.key, { cardName: o.name, unitAmountMxn: o.amountMxn })
											}}
										>
											{opts.map((o) => (
												<option key={o.name} value={String(o.amountMxn)}>{o.name} · {formatMxn(o.amountMxn)} MXN / {t.per}</option>
											))}
										</select>
									</label>
								)}
								<div className="dep-item-fields">
									<label>
										<span>{t.date}</span>
										<input type="date" value={it.dateISO} min={tomorrowISO()} onChange={(e) => updateItem(it.key, { dateISO: e.target.value })} />
									</label>
									<div className="dep-item-people">
										<span>{t.people}</span>
										<div className="res-stepper">
											<button type="button" onClick={() => updateItem(it.key, { people: Math.max(1, it.people - 1) })}>−</button>
											<input type="number" min={1} max={season.maxPeople} value={it.people} onChange={(e) => updateItem(it.key, { people: Math.max(1, Math.min(season.maxPeople, Number(e.target.value) || 1)) })} />
											<button type="button" onClick={() => updateItem(it.key, { people: Math.min(season.maxPeople, it.people + 1) })}>+</button>
										</div>
									</div>
								</div>
								{rideAddonAvailable(it.slug) && (
									<label className={`res-ride dep-item-ride${it.ride ? " is-on" : ""}`}>
										<span className="res-ride-flag">ℹ️ {RIDE_NOT_INCLUDED[locale] ?? RIDE_NOT_INCLUDED.es}</span>
										<input type="checkbox" checked={!!it.ride} onChange={(e) => updateItem(it.key, { ride: e.target.checked })} />
										<span className="res-ride-body">
											<span className="res-ride-q">🚐 {RIDE_Q[locale] ?? RIDE_Q.es} {rideRoute(it.slug, locale)}</span>
											<span className="res-ride-note">+{formatMxn(rideAddonMxn(it.slug, 1))} MXN {rideUnitLabel(it.slug, locale)}</span>
										</span>
										<span className="res-ride-price">+{formatMxn(rideAddonMxn(it.slug, it.people))}</span>
									</label>
								)}
								{it.slug === "buceo-cabo-pulmo" && <p className="dep-item-hint">ℹ️ {t.refresher}</p>}
								<div className="dep-item-foot">
									<em>{dateNote(it.slug, locale) || `${t.season}: ${seasonLabel(it.slug, locale)}`}</em>
									<strong>{formatMxn(unitOf(it) * it.people + itemRide(it))} MXN</strong>
								</div>
							</div>
						)
					})}

					{cart.length > 0 && (
						<form onSubmit={startPayment} className="dep-checkout">
							<div className="dep-sum">
								{discount > 0 && (
									<>
										<div className="dep-sum-row"><span>{t.subtotal}</span><strong>{formatMxn(subtotal)} MXN</strong></div>
										{appliedPackages.map((p) => (
											<div key={p.id} className="dep-sum-row dep-sum-disc">
												<span>🎁 {p.name} · {p.offLabel}</span>
												<strong>−{formatMxn(p.discountMxn)} MXN</strong>
											</div>
										))}
									</>
								)}
								<div className={`dep-sum-row${payMode === "full" ? " dep-sum-paid" : ""}`}><span>{payMode === "full" ? t.dueToday : t.total}</span><strong>{formatMxn(total)} MXN</strong></div>
								{payMode === "deposit" && (
									<>
										<div className="dep-sum-row dep-sum-paid"><span>{t.deposit}</span><strong>{formatMxn(deposit)} MXN</strong></div>
										<div className="dep-sum-row"><span>{t.remaining}</span><strong>{formatMxn(remaining)} MXN</strong></div>
									</>
								)}
							</div>
							{canDeposit ? (
								<fieldset className="dep-mode">
									<legend>{t.modeTitle}</legend>
									<label className={payMode === "full" ? "is-on" : ""}>
										<input type="radio" name="dep-mode" checked={payMode === "full"} onChange={() => setPayChoice("full")} />
										<span>{t.modeFull}</span>
										<strong>{formatMxn(total)} MXN</strong>
									</label>
									<label className={payMode === "deposit" ? "is-on" : ""}>
										<input type="radio" name="dep-mode" checked={payMode === "deposit"} onChange={() => setPayChoice("deposit")} />
										<span>{t.modeDeposit}</span>
										<strong>{formatMxn(Math.round(total * DEPOSIT_RATE))} MXN</strong>
									</label>
								</fieldset>
							) : (
								<p className="dep-note">💡 {t.depositHint}</p>
							)}
							{payMode === "deposit" && <p className="dep-note">💵 {t.payNote}</p>}
							<label className="res-field"><span>{t.name}</span><input type="text" value={name} placeholder={t.namePh} onChange={(e) => setName(e.target.value)} /></label>
							<label className="res-field"><span>{t.email}</span><input type="email" value={email} placeholder="tu@correo.com" onChange={(e) => setEmail(e.target.value)} /></label>
							<label className="res-field"><span>{t.phone}</span><input type="tel" value={phone} placeholder={t.phonePh} onChange={(e) => setPhone(e.target.value)} /></label>
							{(err || resume.state === "unpaid") && <p className="checkout-error">⚠️ {err ?? paymentCopy(locale).notPaid}</p>}
							<button type="submit" className="btn btn-teal dep-pay-btn" disabled={busy}>{busy ? t.processing : `${payMode === "deposit" ? t.payBtn : t.payFullBtn} · ${formatMxn(deposit)} MXN`}</button>
						</form>
					)}
				</aside>
			</div>
		</div>
	)
}

function DepositPaymentForm({ clientSecret, locale, full, emailDefault, returnUrl, onDone }: { clientSecret: string; locale: string; full: boolean; emailDefault: string; returnUrl: string; onDone: () => void }) {
	const t = copy[locale] ?? copy.es
	const [email, setEmail] = useState(emailDefault)
	const { submit, submitting, message, ready, checkLabel } = useConfirmPayment({ clientSecret, returnUrl, email, locale, onDone })

	return (
		<form onSubmit={submit} className="checkout-form">
			<LinkAuthenticationElement options={{ defaultValues: { email: emailDefault } }} onChange={(e) => setEmail(e.value.email)} />
			<PaymentElement options={{ layout: "tabs" }} />
			{message && <p className="checkout-error">⚠️ {message}</p>}
			<button type="submit" className="btn btn-teal checkout-submit" disabled={!ready || submitting}>{submitting ? t.processing : checkLabel ?? (full ? t.payFull : t.pay)}</button>
			<p className="checkout-secure">🔒 {t.secure}</p>
		</form>
	)
}
