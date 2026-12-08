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
/** Foto real para su tarjeta (y otra por si la portada del correo ya es esa). */
const ARGO_IMG = "/cabo-pulmo-cardumen-buzo.jpg"
const ARGO_IMG_ALT = "/lobo-marino-espiritu-hero.jpg"
const WHATSAPP = "https://wa.me/526122347897"

const T: Record<Locale, { subject: string; heading: string; hello: string; body: string; google: string; trip: string; photos: string; problem: string; wTitle: string; wText: string; argoBadge: string; argoTag: string; argoChips: string[]; argoCta: string; argoIntro: string; footer: string }> = {
	es: {
		subject: "¿Cómo te fue en tu expedición? 🐋",
		heading: "¡Gracias por venir!",
		hello: "Hola",
		body: "Somos una empresa chica con muchísimas ganas de ayudarte a pasar el mejor día posible en tu viaje aquí en La Paz. Tu reseña nos ayudaría muchísimo a que más gente nos encuentre. ¿Nos ayudas con una? 🙏",
		google: "Dejar reseña en Google",
		trip: "Dejar reseña en TripAdvisor",
		photos: "Etiquétanos en tus fotos",
		problem: "¿Algo no salió bien? Cuéntanos",
		wTitle: "¿Te quedaste con ganas de más?",
		wText: "Siempre eres bienvenido. Antes, durante y después de tu viaje, aquí estamos para echarte la mano.",
		argoBadge: "EMPRESA HERMANA",
		argoTag: "Viajes de varios días · grupales o privados",
		argoChips: ["🤿 Snorkel","🫧 Buceo","🧭 Y mucho más"],
		argoCta: "Síguenos",
		argoIntro: "¿Quieres conocer más de Baja? Seguro durante tu actividad te platicamos de muchísimas cosas más: otras temporadas para venir, animales, playas, restaurantes, puestos locales… Por eso te invitamos a conocer a nuestra empresa hermana: organizamos expediciones de varios días todo incluido (transporte, hospedaje, comidas y salidas al mar) con rutas pensadas para snorkel, buceo y más. Únete a un grupo pequeño o arma tu viaje privado.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	en: {
		subject: "How was your expedition? 🐋",
		heading: "Thanks for coming!",
		hello: "Hi",
		body: "We're a small company that truly wants to help you have the best possible day on your trip here in La Paz. Your review would help us so much so more people can find us. Would you leave us one? 🙏",
		google: "Review us on Google",
		trip: "Review us on TripAdvisor",
		photos: "Tag us in your photos",
		problem: "Something not right? Tell us",
		wTitle: "Left wanting more?",
		wText: "You're always welcome back. Before, during and after your trip, we're here to help.",
		argoBadge: "SISTER COMPANY",
		argoTag: "Multi-day trips · group or private",
		argoChips: ["🤿 Snorkeling","🫧 Diving","🧭 And much more"],
		argoCta: "Follow us",
		argoIntro: "Want to see more of Baja? During your tour we probably told you about lots more to do: other seasons to come back, wildlife, beaches, restaurants, local food stands… That's why we'd love to introduce our sister company: we run all-inclusive multi-day expeditions (transport, lodging, meals and days at sea) on routes built for snorkeling, diving and more. Join a small group or plan your own private trip.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	fr: {
		subject: "Comment s'est passée votre expédition ? 🐋",
		heading: "Merci d'être venus !",
		hello: "Bonjour",
		body: "Nous sommes une petite entreprise qui a très envie de vous faire vivre la meilleure journée possible pendant votre voyage ici à La Paz. Votre avis nous aiderait énormément à être découverts par plus de monde. Vous nous en laissez un ? 🙏",
		google: "Laisser un avis sur Google",
		trip: "Laisser un avis sur TripAdvisor",
		photos: "Identifiez-nous sur vos photos",
		problem: "Un souci ? Dites-le-nous",
		wTitle: "Envie d'en voir plus ?",
		wText: "Vous êtes toujours le bienvenu. Avant, pendant et après votre voyage, nous sommes là pour vous aider.",
		argoBadge: "ENTREPRISE SŒUR",
		argoTag: "Voyages de plusieurs jours · en groupe ou privés",
		argoChips: ["🤿 Snorkeling","🫧 Plongée","🧭 Et bien plus"],
		argoCta: "Suivez-nous",
		argoIntro: "Envie de découvrir davantage la Basse-Californie ? Pendant votre activité, nous vous avons sûrement parlé de plein d'autres choses à faire : d'autres saisons pour revenir, des animaux, des plages, des restaurants, des stands locaux… C'est pourquoi nous vous invitons à découvrir notre entreprise sœur : nous organisons des expéditions tout compris de plusieurs jours (transport, hébergement, repas et sorties en mer) sur des itinéraires pensés pour le snorkeling, la plongée et plus encore. Rejoignez un petit groupe ou créez votre voyage privé.",
		footer: "Keabelmet Expeditions · La Paz, Basse-Californie du Sud",
	},
	de: {
		subject: "Wie war deine Expedition? 🐋",
		heading: "Danke, dass du dabei warst!",
		hello: "Hallo",
		body: "Wir sind ein kleines Unternehmen und möchten dir unbedingt den bestmöglichen Tag deiner Reise hier in La Paz bereiten. Deine Bewertung würde uns enorm helfen, damit mehr Menschen uns finden. Hilfst du uns mit einer? 🙏",
		google: "Auf Google bewerten",
		trip: "Auf TripAdvisor bewerten",
		photos: "Markiere uns auf deinen Fotos",
		problem: "Lief etwas nicht gut? Sag es uns",
		wTitle: "Lust auf mehr?",
		wText: "Du bist jederzeit willkommen. Vor, während und nach deiner Reise sind wir für dich da.",
		argoBadge: "SCHWESTERFIRMA",
		argoTag: "Mehrtägige Reisen · in der Gruppe oder privat",
		argoChips: ["🤿 Schnorcheln","🫧 Tauchen","🧭 Und vieles mehr"],
		argoCta: "Folge uns",
		argoIntro: "Lust, mehr von Baja zu sehen? Bei deiner Tour haben wir dir bestimmt von vielen weiteren Dingen erzählt: andere Jahreszeiten für einen Besuch, Tiere, Strände, Restaurants, lokale Essensstände… Deshalb laden wir dich zu unserer Schwesterfirma ein: Wir organisieren mehrtägige All-inclusive-Expeditionen (Transport, Unterkunft, Verpflegung und Ausfahrten aufs Meer) auf Routen zum Schnorcheln, Tauchen und mehr. Schließ dich einer kleinen Gruppe an oder plane deine private Reise.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	it: {
		subject: "Com'è andata la tua spedizione? 🐋",
		heading: "Grazie per essere venuti!",
		hello: "Ciao",
		body: "Siamo una piccola azienda con tantissima voglia di farti vivere la giornata migliore possibile durante il tuo viaggio qui a La Paz. La tua recensione ci aiuterebbe tantissimo a farci conoscere da più persone. Ci aiuti con una? 🙏",
		google: "Lascia una recensione su Google",
		trip: "Lascia una recensione su TripAdvisor",
		photos: "Taggaci nelle tue foto",
		problem: "Qualcosa non è andato bene? Diccelo",
		wTitle: "Ti è rimasta la voglia di altro?",
		wText: "Sei sempre il benvenuto. Prima, durante e dopo il viaggio, siamo qui per aiutarti.",
		argoBadge: "AZIENDA SORELLA",
		argoTag: "Viaggi di più giorni · di gruppo o privati",
		argoChips: ["🤿 Snorkeling","🫧 Immersioni","🧭 E molto altro"],
		argoCta: "Seguici",
		argoIntro: "Vuoi scoprire di più della Baja? Durante la tua attività ti avremo sicuramente parlato di tantissime altre cose da fare: altre stagioni in cui tornare, animali, spiagge, ristoranti, chioschi locali… Per questo ti invitiamo a conoscere la nostra azienda sorella: organizziamo spedizioni all inclusive di più giorni (trasporto, alloggio, pasti e uscite in mare) su itinerari pensati per snorkeling, immersioni e altro. Unisciti a un piccolo gruppo o organizza il tuo viaggio privato.",
		footer: "Keabelmet Expeditions · La Paz, Baja California Sur",
	},
	ca: {
		subject: "Com va anar la teva expedició? 🐋",
		heading: "Gràcies per venir!",
		hello: "Hola",
		body: "Som una empresa petita amb moltíssimes ganes d'ajudar-te a passar el millor dia possible del teu viatge aquí a La Paz. La teva ressenya ens ajudaria moltíssim a fer que més gent ens trobi. Ens ajudes amb una? 🙏",
		google: "Deixar ressenya a Google",
		trip: "Deixar ressenya a TripAdvisor",
		photos: "Etiqueta'ns a les teves fotos",
		problem: "Alguna cosa no va anar bé? Explica'ns-ho",
		wTitle: "T'has quedat amb ganes de més?",
		wText: "Sempre ets benvingut. Abans, durant i després del viatge, som aquí per donar-te un cop de mà.",
		argoBadge: "EMPRESA GERMANA",
		argoTag: "Viatges de diversos dies · en grup o privats",
		argoChips: ["🤿 Snorkel","🫧 Busseig","🧭 I molt més"],
		argoCta: "Segueix-nos",
		argoIntro: "Vols conèixer més la Baixa Califòrnia? Segur que durant la teva activitat et vam parlar de moltíssimes coses més: altres temporades per venir, animals, platges, restaurants, parades locals… Per això et volem convidar a conèixer la nostra empresa germana: organitzem expedicions tot inclòs de diversos dies (transport, allotjament, menjars i sortides al mar) amb rutes pensades per a snorkel, busseig i més. Uneix-te a un grup petit o munta el teu viatge privat.",
		footer: "Keabelmet Expeditions · La Paz, Baixa Califòrnia Sud",
	},
	zh: {
		subject: "您的探险之旅怎么样?🐋",
		heading: "感谢您的光临!",
		hello: "你好",
		body: "我们是一家小公司,非常希望让您在拉巴斯的旅行中度过最美好的一天。您的评价能帮助更多人找到我们。能帮我们留个评价吗?🙏",
		google: "在 Google 上评价",
		trip: "在 TripAdvisor 上评价",
		photos: "在照片中标记我们",
		problem: "有不满意的地方?告诉我们",
		wTitle: "还没玩够?",
		wText: "随时欢迎您再来。旅行前、旅行中和旅行后,我们都在这里为您提供帮助。",
		argoBadge: "姐妹公司",
		argoTag: "多日旅行 · 拼团或私人定制",
		argoChips: ["🤿 浮潜","🫧 潜水","🧭 更多精彩"],
		argoCta: "关注我们",
		argoIntro: "想更深入探索下加利福尼亚吗?在活动中,我们一定跟您聊过很多其他值得做的事:适合再来的其他季节、动物、海滩、餐厅、当地小摊……所以我们想邀请您认识我们的姐妹公司:我们组织多日全包探险(交通、住宿、餐食和出海活动),路线专为浮潜、潜水等设计。可以加入小团,也可以定制私人行程。",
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
	const argoUrl = `https://www.instagram.com/${ARGO_INSTAGRAM_HANDLE}/`
	const hero = heroUrl(slug)
	// Foto real para la tarjeta de Argo Navis, distinta de la portada del correo.
	const argoImg = `${SITE_URL}${hero.endsWith(ARGO_IMG) ? ARGO_IMG_ALT : ARGO_IMG}`
	const igBtn = (href: string, label: string) => `<a href="${href}" style="display:inline-block;border:1px solid ${teal};color:${teal};text-decoration:none;font-weight:700;font-size:13px;padding:8px 14px;border-radius:999px;margin:4px">${label}</a>`
	const chips = L.argoChips.map((c) => `<span style="display:inline-block;background:rgba(244,239,228,0.08);color:${sand};font-size:12px;padding:5px 11px;border-radius:999px;margin:3px">${c}</span>`).join("")
	const html = `<!doctype html><html><body style="margin:0;background:${ink};font-family:'Poppins',Segoe UI,Arial,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${ink};padding:28px 16px"><tr><td align="center">
<table role="presentation" width="480" cellpadding="0" cellspacing="0" style="max-width:480px;width:100%;background:${cardBg};border:1px solid ${line};border-radius:20px;overflow:hidden">
	<tr><td style="padding:0"><img src="${hero}" width="480" alt="Keabelmet" style="display:block;width:100%;height:170px;object-fit:cover;border:0" /></td></tr>
	<tr><td style="padding:22px 32px 0;text-align:center"><img src="${SITE_URL}/logo-email.png" width="64" height="64" alt="Keabelmet" style="display:block;width:64px;height:64px;margin:0 auto 10px;border-radius:50%;border:2px solid rgba(244,239,228,0.16)" /><div style="color:${teal};letter-spacing:0.22em;font-size:12px;font-weight:700">KEABELMET</div><h1 style="margin:10px 0 0;color:${sand};font-size:24px;font-weight:800">${L.heading}</h1></td></tr>
	<tr><td style="padding:8px 32px 0;text-align:center"><p style="color:${dim};font-size:14.5px;line-height:1.6;margin:10px 0 20px"><strong style="color:${sand}">${L.hello}${name ? ` ${name}` : ""},</strong><br />${L.body}</p></td></tr>
	<tr><td style="padding:0 32px 6px" align="center">${btn(GOOGLE_REVIEW_URL, `⭐ ${L.google}`, true)}</td></tr>
	${TRIPADVISOR_REVIEW_URL ? `<tr><td style="padding:8px 32px 6px" align="center">${btn(TRIPADVISOR_REVIEW_URL, L.trip, false)}</td></tr>` : ""}
	<tr><td style="padding:22px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:rgba(40,194,160,0.10);border:1px solid rgba(40,194,160,0.35);border-radius:14px"><tr><td style="padding:16px 18px;text-align:center"><div style="font-size:24px;line-height:1">🌊</div><div style="color:${sand};font-size:16px;font-weight:700;margin-top:8px">${L.wTitle}</div><div style="color:${dim};font-size:13px;line-height:1.5;margin-top:4px">${L.wText}</div></td></tr></table></td></tr>
	${ARGO_INSTAGRAM_HANDLE ? `<tr><td style="padding:24px 30px 0;text-align:center"><p style="color:${dim};font-size:13.5px;line-height:1.6;margin:0">${L.argoIntro}</p></td></tr>
	<tr><td style="padding:14px 24px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${ink};border:1px solid ${line};border-radius:14px;overflow:hidden">
	<tr><td style="padding:0"><a href="${argoUrl}"><img src="${argoImg}" width="430" alt="Argo Navis Expeditions" style="display:block;width:100%;height:140px;object-fit:cover;border:0" /></a></td></tr>
	<tr><td style="padding:14px 18px 18px;text-align:center"><div style="color:${teal};letter-spacing:0.18em;font-size:10.5px;font-weight:700">${L.argoBadge}</div><div style="color:${sand};font-size:19px;font-weight:800;margin-top:4px">Argo Navis Expeditions</div><div style="color:${dim};font-size:13px;margin-top:4px">${L.argoTag}</div><div style="margin-top:10px">${chips}</div><div style="margin-top:16px;color:${sand};font-size:13px;font-weight:700">📸 ${L.argoCta}</div><div style="margin-top:6px">${igBtn(argoUrl, `@${ARGO_INSTAGRAM_HANDLE}`)}${igBtn(INSTAGRAM, "@keabelmet__expeditions")}</div></td></tr>
	</table></td></tr>` : ""}
	<tr><td style="padding:18px 24px 18px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
	<td width="50%" valign="top" style="text-align:center;padding:4px"><a href="${INSTAGRAM}" style="color:${sand};text-decoration:none;font-size:12.5px;line-height:1.5"><span style="font-size:20px">📸</span><br />${L.photos}<br /><span style="color:${teal}">@keabelmet__expeditions</span></a></td>
	<td width="50%" valign="top" style="text-align:center;padding:4px"><a href="${WHATSAPP}" style="color:${sand};text-decoration:none;font-size:12.5px;line-height:1.5"><span style="font-size:20px">💬</span><br />${L.problem}<br /><span style="color:${teal}">WhatsApp</span></a></td>
	</tr></table></td></tr>
	<tr><td style="padding:2px 32px 24px" align="center">${btn(GOOGLE_REVIEW_URL, `⭐ ${L.google}`, true)}</td></tr>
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
	opts: { dryRun?: boolean; again?: boolean } = {},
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
		// again: reenviar la versión nueva (v2) solo a quien ya recibió la vieja, una sola vez.
		const sentSet = opts.again ? "rv:sent:v2" : "rv:sent"
		const gotOld = Number(await kv("SISMEMBER", "rv:sent", email)) === 1
		if (opts.again ? !gotOld || Number(await kv("SISMEMBER", sentSet, email)) === 1 : gotOld) { out.skipped++; continue }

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
			await kv("SADD", sentSet, email)
			out.sent++
		} catch (err) {
			out.errors.push(`${b.id}: ${err instanceof Error ? err.message : "send_failed"}`)
		}
	}
	return out
}
