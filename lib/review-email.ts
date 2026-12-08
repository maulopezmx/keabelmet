import type Stripe from "stripe"
import { Resend } from "resend"
import { FROM, OWNER_EMAIL, SITE_URL, heroUrl } from "@/lib/email"
import { isValidLocale, type Locale } from "@/lib/i18n"
import { kv, kvConfigured } from "@/lib/kv"
import { listBookings, type Booking } from "@/lib/bookings"

/**
 * Al día siguiente del último tour de cada cliente le pedimos una reseña.
 * Va a TODOS los clientes (sin filtrar a los contentos y sin dar nada a
 * cambio), como piden Google y TripAdvisor. Un solo correo por cliente para
 * siempre: `rv:sent` (set de correos) evita repetir.
 */

/** Link oficial "Pedir reseñas" del Perfil de Empresa en Google. */
export const GOOGLE_REVIEW_URL = "https://g.page/r/CcW6EwOD2EliEBE/review"
/** Se llena cuando TripAdvisor publique el perfil; vacío = no se muestra el botón. */
export const TRIPADVISOR_REVIEW_URL = ""

const INSTAGRAM = "https://www.instagram.com/keabelmet__expeditions/"
/** Instagram de Argo Navis Expeditions (empresa hermana: viajes de varios días). */
export const ARGO_INSTAGRAM_HANDLE = "argonavisexpeditions"
const WHATSAPP = "https://wa.me/526122347897"

const T: Record<Locale, { subject: string; heading: string; hello: string; body: string; google: string; trip: string; photos: string; problem: string; welcome: string; argo: string; footer: string }> = {
	es: {
		subject: "¿Cómo te fue en tu expedición? 🐋",
		heading: "¡Gracias por venir!",
		hello: "Hola",
		body: "Esperamos que hayas disfrutado el mar tanto como nosotros. Somos un equipo pequeño de La Paz y tu opinión ayuda muchísimo a que otros viajeros nos encuentren. ¿Nos dejas una reseña? Toma un minuto.",
		google: "Dejar reseña en Google",
		trip: "Dejar reseña en TripAdvisor",
		photos: "¿Tienes fotos o videos? Etiquétanos en Instagram",
		problem: "Si algo no salió como esperabas, contéstanos este correo o escríbenos por {wa}: queremos saberlo.",
		welcome: "¿Te quedaste con ganas de algo o ya no alcanzó el tiempo? Siempre eres más que bienvenido. Antes, durante y después de tu viaje nos importa echarte la mano en lo que necesites.",
		argo: "Y si buscas algo más largo: nuestra empresa hermana, Argo Navis Expeditions, organiza viajes completos de varios días, grupales o privados, con rutas pensadas para snorkel, buceo y mucho más. Síguela en Instagram ({ig}) para no perder el contacto y no quedarte con ganas de ver algo en especial.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	en: {
		subject: "How was your expedition? 🐋",
		heading: "Thanks for coming!",
		hello: "Hi",
		body: "We hope you enjoyed the sea as much as we do. We're a small team from La Paz, and your review really helps other travelers find us. Would you leave us one? It takes a minute.",
		google: "Review us on Google",
		trip: "Review us on TripAdvisor",
		photos: "Got photos or videos? Tag us on Instagram",
		problem: "If anything didn't go as you expected, just reply to this email or message us on {wa} — we want to know.",
		welcome: "Left wanting more, or just ran out of time? You're always more than welcome back. Before, during and after your trip, we genuinely care and are happy to help with anything you need.",
		argo: "Looking for something longer? Our sister company, Argo Navis Expeditions, runs complete multi-day trips — group or private — with routes built around snorkeling, diving and much more. Follow them on Instagram ({ig}) so we don't lose touch and you never miss that one thing you're hoping to see.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	fr: {
		subject: "Comment s'est passée votre expédition ? 🐋",
		heading: "Merci d'être venus !",
		hello: "Bonjour",
		body: "Nous espérons que vous avez aimé la mer autant que nous. Nous sommes une petite équipe de La Paz et votre avis aide énormément d'autres voyageurs à nous trouver. Pourriez-vous nous en laisser un ? Cela prend une minute.",
		google: "Laisser un avis sur Google",
		trip: "Laisser un avis sur TripAdvisor",
		photos: "Vous avez des photos ou vidéos ? Identifiez-nous sur Instagram",
		problem: "Si quelque chose ne s'est pas passé comme prévu, répondez à cet e-mail ou écrivez-nous sur {wa} : nous voulons le savoir.",
		welcome: "Vous êtes resté sur votre faim ou vous avez manqué de temps ? Vous êtes toujours le bienvenu. Avant, pendant et après votre voyage, nous tenons à vous aider pour tout ce dont vous avez besoin.",
		argo: "Et si vous cherchez quelque chose de plus long : notre entreprise sœur, Argo Navis Expeditions, organise des voyages complets de plusieurs jours, en groupe ou privés, avec des itinéraires pensés pour le snorkeling, la plongée et bien plus. Suivez-la sur Instagram ({ig}) pour garder le contact et ne rien manquer de ce que vous aimeriez voir.",
		footer: "Keabelmet Expeditions · La Paz, Basse-Californie du Sud",
	},
	de: {
		subject: "Wie war deine Expedition? 🐋",
		heading: "Danke, dass du dabei warst!",
		hello: "Hallo",
		body: "Wir hoffen, du hast das Meer so genossen wie wir. Wir sind ein kleines Team aus La Paz, und deine Bewertung hilft anderen Reisenden sehr, uns zu finden. Hinterlässt du uns eine? Es dauert nur eine Minute.",
		google: "Auf Google bewerten",
		trip: "Auf TripAdvisor bewerten",
		photos: "Hast du Fotos oder Videos? Markiere uns auf Instagram",
		problem: "Wenn etwas nicht so lief wie erwartet, antworte einfach auf diese E-Mail oder schreib uns auf {wa} – wir wollen es wissen.",
		welcome: "Hättest du gern noch mehr erlebt oder hat die Zeit nicht gereicht? Du bist jederzeit herzlich willkommen. Vor, während und nach deiner Reise helfen wir dir gern bei allem, was du brauchst.",
		argo: "Und wenn du etwas Längeres suchst: Unsere Schwesterfirma Argo Navis Expeditions organisiert komplette mehrtägige Reisen, in der Gruppe oder privat, mit Routen rund ums Schnorcheln, Tauchen und vieles mehr. Folge ihr auf Instagram ({ig}), damit wir in Kontakt bleiben und du nichts verpasst, was du unbedingt sehen möchtest.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	it: {
		subject: "Com'è andata la tua spedizione? 🐋",
		heading: "Grazie per essere venuti!",
		hello: "Ciao",
		body: "Speriamo che il mare ti sia piaciuto quanto piace a noi. Siamo un piccolo team di La Paz e la tua recensione aiuta tantissimo altri viaggiatori a trovarci. Ce ne lasci una? Ci vuole un minuto.",
		google: "Lascia una recensione su Google",
		trip: "Lascia una recensione su TripAdvisor",
		photos: "Hai foto o video? Taggaci su Instagram",
		problem: "Se qualcosa non è andato come ti aspettavi, rispondi a questa email o scrivici su {wa}: vogliamo saperlo.",
		welcome: "Sei rimasto con la voglia di qualcosa o non è bastato il tempo? Sei sempre più che benvenuto. Prima, durante e dopo il tuo viaggio ci teniamo ad aiutarti in tutto ciò che ti serve.",
		argo: "E se cerchi qualcosa di più lungo: la nostra azienda sorella, Argo Navis Expeditions, organizza viaggi completi di più giorni, di gruppo o privati, con itinerari pensati per snorkeling, immersioni e molto altro. Seguila su Instagram ({ig}) per non perdere il contatto e non perderti ciò che desideri vedere.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	ca: {
		subject: "Com va anar la teva expedició? 🐋",
		heading: "Gràcies per venir!",
		hello: "Hola",
		body: "Esperem que hagis gaudit del mar tant com nosaltres. Som un equip petit de La Paz i la teva opinió ajuda moltíssim que altres viatgers ens trobin. Ens deixes una ressenya? Només és un minut.",
		google: "Deixar ressenya a Google",
		trip: "Deixar ressenya a TripAdvisor",
		photos: "Tens fotos o vídeos? Etiqueta'ns a Instagram",
		problem: "Si alguna cosa no va sortir com esperaves, respon aquest correu o escriu-nos per {wa}: ho volem saber.",
		welcome: "Et vas quedar amb ganes d'alguna cosa o no et va donar temps? Sempre ets més que benvingut. Abans, durant i després del teu viatge ens importa donar-te un cop de mà en el que necessitis.",
		argo: "I si busques alguna cosa més llarga: la nostra empresa germana, Argo Navis Expeditions, organitza viatges complets de diversos dies, en grup o privats, amb rutes pensades per a snorkel, busseig i molt més. Segueix-la a Instagram ({ig}) per no perdre el contacte i no quedar-te amb ganes de veure res en especial.",
		footer: "Keabelmet Expeditions · La Paz, Baixa Califòrnia Sud",
	},
	zh: {
		subject: "您的探险之旅怎么样?🐋",
		heading: "感谢您的光临!",
		hello: "你好",
		body: "希望您和我们一样享受这片海。我们是来自拉巴斯的小团队,您的评价能帮助更多旅行者找到我们。能给我们留个评价吗?只需一分钟。",
		google: "在 Google 上评价",
		trip: "在 TripAdvisor 上评价",
		photos: "有照片或视频吗?在 Instagram 上标记我们",
		problem: "如果有任何不如意的地方,请直接回复此邮件或通过 {wa} 联系我们,我们很想知道。",
		welcome: "还有没玩够的,或者时间不够?随时欢迎您再来。旅行前、旅行中和旅行后,我们都很乐意为您提供任何帮助。",
		argo: "如果您想要更长的行程:我们的姐妹公司 Argo Navis Expeditions 组织多日全包旅行,可拼团也可私人定制,路线围绕浮潜、潜水等主题设计。在 Instagram 上关注他们({ig}),保持联系,不错过您想看的任何精彩。",
		footer: "Keabelmet Expeditions · 拉巴斯,南下加利福尼亚",
	},
}

/** Nombre para el saludo: sin "(pagó …)" ni "y pareja". */
export function greetName(raw: string): string {
	const n = raw.replace(/\(.*?\)/g, "").split(/\s+y\s+|\s*&\s*|,/i)[0].replace(/\s+/g, " ").trim()
	// Solo el nombre de pila ("Abraham Saucedo" → "Abraham"); si viene en mayúsculas (p. ej. nombres chinos), completo.
	const first = n.split(" ")[0]
	const useFirst = n.includes(" ") && first.length >= 3 && first !== first.toUpperCase()
	return (useFirst ? first : n).slice(0, 40)
}

const ES_PREFIXES = ["52", "34", "54", "56", "57", "51", "58", "53", "591", "593", "595", "598", "502", "503", "504", "505", "506", "507"]

/** Idioma por lada cuando no sabemos en qué idioma reservó. */
export function localeFromPhone(phone: string): Locale {
	const d = (phone || "").replace(/\D/g, "")
	if (!d) return "es"
	if (d.length === 10) return "es" // número mexicano sin lada
	if (ES_PREFIXES.some((p) => d.startsWith(p))) return "es"
	if (d.startsWith("33")) return "fr"
	if (d.startsWith("49") || d.startsWith("43")) return "de"
	if (d.startsWith("39")) return "it"
	if (d.startsWith("86")) return "zh"
	return "en"
}

export function reviewEmailHtml(name: string, locale: Locale, slug?: string): { subject: string; html: string } {
	const L = T[locale] ?? T.es
	const ink = "#0d222f", cardBg = "#0f2836", teal = "#28c2a0", sand = "#f4efe4", dim = "#a9c0cc", line = "rgba(244,239,228,0.14)"
	const btn = (href: string, label: string, solid: boolean) =>
		`<a href="${href}" style="display:inline-block;${solid ? `background:${teal};color:#04121a` : `border:1px solid ${teal};color:${teal}`};text-decoration:none;font-weight:700;font-size:15px;padding:13px 26px;border-radius:999px">${label}</a>`
	const html = `<!doctype html><html><body style="margin:0;background:${ink};font-family:'Poppins',Segoe UI,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${ink};padding:28px 16px"><tr><td align="center">
<table role="presentation" width="480" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;background:${cardBg};border:1px solid ${line};border-radius:20px;overflow:hidden">
	<tr><td style="padding:0"><img src="${heroUrl(slug)}" width="480" alt="Keabelmet" style="display:block;width:100%;height:170px;object-fit:cover;border:0" /></td></tr>
	<tr><td style="padding:22px 32px 0;text-align:center"><div style="color:${teal};letter-spacing:0.22em;font-size:12px;font-weight:700">KEABELMET</div><h1 style="margin:10px 0 0;color:${sand};font-size:24px;font-weight:800">${L.heading}</h1></td></tr>
	<tr><td style="padding:8px 32px 0;text-align:center"><p style="color:${dim};font-size:14.5px;line-height:1.6;margin:10px 0 20px"><strong style="color:${sand}">${L.hello}${name ? ` ${name}` : ""},</strong><br />${L.body}</p></td></tr>
	<tr><td style="padding:0 32px 10px" align="center">${btn(GOOGLE_REVIEW_URL, `⭐ ${L.google}`, true)}</td></tr>
	${TRIPADVISOR_REVIEW_URL ? `<tr><td style="padding:4px 32px 10px" align="center">${btn(TRIPADVISOR_REVIEW_URL, L.trip, false)}</td></tr>` : ""}
	<tr><td style="padding:16px 32px 0;text-align:center"><p style="color:${dim};font-size:13.5px;line-height:1.6;margin:0">${L.welcome}</p></td></tr>
	${ARGO_INSTAGRAM_HANDLE ? `<tr><td style="padding:12px 32px 0;text-align:center"><p style="color:${dim};font-size:13.5px;line-height:1.6;margin:0">${L.argo.replace("{ig}", `<a href="https://www.instagram.com/${ARGO_INSTAGRAM_HANDLE}/" style="color:${teal}">@${ARGO_INSTAGRAM_HANDLE}</a>`)}</p></td></tr>` : ""}
	<tr><td style="padding:14px 32px 0;text-align:center"><a href="${INSTAGRAM}" style="color:${teal};font-size:13px">${L.photos} @keabelmet__expeditions</a></td></tr>
	<tr><td style="padding:14px 32px 22px;text-align:center"><p style="color:${dim};font-size:12.5px;line-height:1.55;margin:0">${L.problem.replace("{wa}", `<a href="${WHATSAPP}" style="color:${teal}">WhatsApp</a>`)}</p></td></tr>
	<tr><td style="padding:14px 32px 22px;text-align:center;border-top:1px solid ${line}"><p style="color:${dim};font-size:11px;margin:0"><a href="${SITE_URL}" style="color:${dim}">${L.footer}</a></p></td></tr>
</table></td></tr></table></body></html>`
	return { subject: L.subject, html }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Manda la petición de reseña a quienes tuvieron su último tour `dateISO`
 * (normalmente ayer). Toma las reservas del panel (web, deals y manuales).
 */
export async function sendReviewRequests(stripe: Stripe, dateISO: string): Promise<{ sent: number; skipped: number; errors: string[] }> {
	const r = await sendReviewsInRange(stripe, dateISO, dateISO)
	return { sent: r.sent, skipped: r.skipped, errors: r.errors }
}

/**
 * Igual, pero para todos los clientes cuyo último tour cayó entre `fromISO` y
 * `toISO` (para pedírsela una vez a clientes anteriores). `dryRun` solo cuenta.
 */
export async function sendReviewsInRange(
	stripe: Stripe,
	fromISO: string,
	toISO: string,
	opts: { dryRun?: boolean } = {},
): Promise<{ sent: number; skipped: number; errors: string[]; would: { name: string; dateISO: string; locale: Locale }[] }> {
	const out = { sent: 0, skipped: 0, errors: [] as string[], would: [] as { name: string; dateISO: string; locale: Locale }[] }
	const apiKey = process.env.RESEND_API_KEY
	if (!apiKey) return { ...out, errors: ["RESEND_API_KEY no configurada"] }
	if (!kvConfigured()) return { ...out, errors: ["Redis no configurado"] }

	const all = (await listBookings()).filter((b) => b.status === "active")
	const byEmail = new Map<string, Booking[]>()
	for (const b of all) {
		const e = (b.email || "").trim().toLowerCase()
		if (!EMAIL_RE.test(e) || e === OWNER_EMAIL.toLowerCase() || e.endsWith("@keabelmet.com")) continue
		byEmail.set(e, [...(byEmail.get(e) ?? []), b])
	}

	const resend = new Resend(apiKey)
	for (const [email, list] of byEmail) {
		const last = list.reduce((a, b) => (b.dateISO > a ? b.dateISO : a), "")
		// Su último tour tiene que caer en el rango; si le queda otro después, esperamos a ese.
		if (last < fromISO || last > toISO) {
			if (list.some((b) => b.dateISO >= fromISO && b.dateISO <= toISO)) out.skipped++
			continue
		}
		if (Number(await kv("SISMEMBER", "rv:sent", email)) === 1) { out.skipped++; continue }

		const b = list.find((x) => x.dateISO === last)!
		let locale: Locale = localeFromPhone(b.phone)
		const pi = list.map((x) => x.piId).find(Boolean)
		if (pi) {
			try {
				const l = (await stripe.paymentIntents.retrieve(pi)).metadata?.locale ?? ""
				if (isValidLocale(l)) locale = l
			} catch {
				/* nos quedamos con el idioma por lada */
			}
		}
		if (opts.dryRun) {
			out.would.push({ name: greetName(b.name), dateISO: last, locale })
			continue
		}
		const { subject, html } = reviewEmailHtml(greetName(b.name), locale, b.activity)
		// Resend acepta máximo 10 envíos por segundo: vamos de uno en uno con una pausa corta.
		await new Promise((r) => setTimeout(r, 250))
		try {
			const { error } = await resend.emails.send({ from: FROM, to: [email], replyTo: OWNER_EMAIL, subject, html })
			if (error) { out.errors.push(`${b.id}: ${error.message}`); continue }
			await kv("SADD", "rv:sent", email)
			out.sent++
		} catch (err) {
			out.errors.push(`${b.id}: ${err instanceof Error ? err.message : "send_failed"}`)
		}
	}
	return out
}
