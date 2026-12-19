"use client"

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { buildWhatsAppLink } from "@/config/whatsapp"
import { seasonLabel } from "@/lib/expedition-seasons"
import { formatMxn } from "@/lib/reservation"
import { defaultLocale, type Locale } from "@/lib/i18n"

/**
 * Aviso de la portada. Cambia solo según la fecha en La Paz (America/Mazatlan),
 * sin volver a publicar:
 *   - Próximas salidas compartidas al Sardine Run (SARDINE_DEPARTURES), con los
 *     lugares libres en vivo (/api/cupo). Cada una se anuncia hasta el día
 *     anterior; si se llena, pasa a la siguiente.
 *   - Cuando ya no hay salidas: de enero a marzo, ballena gris + tiburón ballena;
 *     el resto del año, Safari La Ventana + tiburón ballena.
 * Se abre cuando la persona ya bajó por la portada (no al entrar, para no ser un
 * intersticial intrusivo en móvil) y una sola vez por sesión.
 */

export interface SeasonPopupItem {
	slug: string
	fromMxn: number
}

type Mode = "sardine-next" | "sardine-last" | "ventana-shark" | "gray-whale"

/** Salidas compartidas al Sardine Run que se anuncian, en orden. La última del año va con "sardine-last". */
const SARDINE_DEPARTURES: { date: string; mode: Mode }[] = [
	{ date: "2026-12-20", mode: "sardine-next" },
	{ date: "2026-12-30", mode: "sardine-last" },
]

const MODE_SLUGS: Record<Mode, string[]> = {
	"sardine-next": ["safari-bahia-magdalena"],
	"sardine-last": ["safari-bahia-magdalena"],
	"ventana-shark": ["safari-la-ventana", "tiburon-ballena"],
	"gray-whale": ["tour-ballena-gris", "tiburon-ballena"],
}

/** Hoy en La Paz (YYYY-MM-DD). */
function todayLaPaz(): string {
	try {
		return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date())
	} catch {
		return new Date().toISOString().slice(0, 10)
	}
}

/** Lugares libres de una salida (null si no se pudo saber: el aviso sale sin número). */
async function fetchSpotsLeft(date: string): Promise<number | null> {
	try {
		const r = await fetch(`/api/cupo?slug=safari-bahia-magdalena&date=${date}`)
		if (!r.ok) return null
		const j = (await r.json()) as { left?: unknown }
		return typeof j.left === "number" ? j.left : null
	} catch {
		return null
	}
}

/** "domingo 20 de diciembre", "Sunday, December 20"… (la fecha es un día, sin zona horaria). */
function prettyDate(iso: string, locale: Locale): string {
	const tag = locale === "zh" ? "zh-CN" : locale
	try {
		const parts = new Intl.DateTimeFormat(tag, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).formatToParts(new Date(`${iso}T12:00:00Z`))
		const get = (t: string) => parts.find((x) => x.type === t)?.value ?? ""
		const w = get("weekday"), d = get("day"), m = get("month")
		switch (locale) {
			case "en": return `${w}, ${m} ${d}`
			case "de": return `${w}, ${d}. ${m}`
			case "zh": return `${m.endsWith("月") ? m : `${m}月`}${d}日（${w}）`
			// En catalán el mes ya viene como "de desembre" / "d’octubre".
			case "fr": case "it": case "ca": return `${w} ${d} ${m}`
			default: return `${w} ${d} de ${m}`
		}
	} catch {
		return iso
	}
}

type ModeCopy = { badge: string; title: string; text: string; cta: string; waMsg: string }

type Copy = {
	see: string
	from: string
	per: string
	close: string
	wa: string
	names: Record<string, string>
	hooks: Record<string, string>
	/** Lugares que quedan: en la tarjeta y como remate del texto (", y quedan 6 lugares"). */
	spots: (n: number) => string
	spotsText: (n: number) => string
	modes: Record<Mode, ModeCopy>
}

const copy: Record<Locale, Copy> = {
	es: {
		see: "Ver", from: "desde", per: "persona", close: "Cerrar", wa: "Preguntar por WhatsApp",
		names: { "safari-bahia-magdalena": "Sardine Run", "tiburon-ballena": "Tiburón ballena", "safari-la-ventana": "Safari La Ventana", "tour-ballena-gris": "Ballena gris" },
		hooks: { "safari-bahia-magdalena": "Marlines cazando sardinas en Bahía Magdalena", "tiburon-ballena": "Nado con el pez más grande del mundo", "safari-la-ventana": "Mar abierto con biólogos marinos en el canal de Cerralvo", "tour-ballena-gris": "Madres y crías en Puerto Chale, Bahía Magdalena" },
		spots: (n) => (n === 1 ? "Queda 1 lugar" : `Quedan ${n} lugares`),
		spotsText: (n) => (n === 1 ? ", y queda 1 lugar" : `, y quedan ${n} lugares`),
		modes: {
			"sardine-next": {
				badge: "Próxima salida",
				title: "Sardine Run: próxima salida",
				text: "El {date} sale nuestra próxima expedición al Sardine Run en Bahía Magdalena{spots}. La temporada termina este mes.",
				cta: "Apartar mi lugar",
				waMsg: "Hola! Quiero un lugar en la salida al Sardine Run del {date}.",
			},
			"sardine-last": {
				badge: "Última salida del año",
				title: "Último Sardine Run de 2026",
				text: "El {date} sale nuestra última expedición del año al Sardine Run en Bahía Magdalena{spots}. Después, hasta la próxima temporada.",
				cta: "Apartar mi lugar",
				waMsg: "Hola! Quiero un lugar en la última salida al Sardine Run, el {date}.",
			},
			"ventana-shark": {
				badge: "Temporada abierta",
				title: "Safari La Ventana + Tiburón ballena",
				text: "Dos de nuestras salidas favoritas para estos días: mar abierto con biólogos marinos en La Ventana y nado con tiburón ballena en La Paz.",
				cta: "Reservar los dos",
				waMsg: "Hola! Vi en su web el safari de La Ventana y el tiburón ballena. Quiero reservar, ¿qué fechas tienen disponibles?",
			},
			"gray-whale": {
				badge: "Temporada de ballena gris",
				title: "Ballena gris + Tiburón ballena",
				text: "De enero a marzo las ballenas grises llegan a Bahía Magdalena con sus crías, y en La Paz sigue la temporada de tiburón ballena. Dos encuentros que solo coinciden estos meses.",
				cta: "Reservar los dos",
				waMsg: "Hola! Vi en su web la ballena gris y el tiburón ballena. Quiero reservar, ¿qué fechas tienen disponibles?",
			},
		},
	},
	en: {
		see: "See", from: "from", per: "person", close: "Close", wa: "Ask on WhatsApp",
		names: { "safari-bahia-magdalena": "Sardine Run", "tiburon-ballena": "Whale sharks", "safari-la-ventana": "La Ventana Ocean Safari", "tour-ballena-gris": "Gray whales" },
		hooks: { "safari-bahia-magdalena": "Marlin hunting sardines in Magdalena Bay", "tiburon-ballena": "Swim with the biggest fish in the world", "safari-la-ventana": "Open ocean with marine biologists in the Cerralvo Channel", "tour-ballena-gris": "Mothers and calves at Puerto Chale, Magdalena Bay" },
		spots: (n) => (n === 1 ? "1 spot left" : `${n} spots left`),
		spotsText: (n) => (n === 1 ? ", and there's 1 spot left" : `, and there are ${n} spots left`),
		modes: {
			"sardine-next": {
				badge: "Next trip",
				title: "Sardine Run: next departure",
				text: "On {date} we head out on our next Sardine Run expedition in Magdalena Bay{spots}. The season ends this month.",
				cta: "Save my spot",
				waMsg: "Hi! I'd like a spot on the Sardine Run trip on {date}.",
			},
			"sardine-last": {
				badge: "Last trip of the year",
				title: "Last Sardine Run of 2026",
				text: "On {date} we head out on our last Sardine Run expedition of the year in Magdalena Bay{spots}. After that, see you next season.",
				cta: "Save my spot",
				waMsg: "Hi! I'd like a spot on the last Sardine Run trip, on {date}.",
			},
			"ventana-shark": {
				badge: "Season is open",
				title: "La Ventana Safari + Whale sharks",
				text: "Two of our favorite trips right now: open ocean with marine biologists in La Ventana, and swimming with whale sharks in La Paz.",
				cta: "Book both",
				waMsg: "Hi! I saw the La Ventana safari and the whale sharks on your website. I'd like to book. What dates do you have available?",
			},
			"gray-whale": {
				badge: "Gray whale season",
				title: "Gray whales + Whale sharks",
				text: "From January to March gray whales arrive in Magdalena Bay with their calves, and whale shark season continues in La Paz. Two encounters that only overlap these months.",
				cta: "Book both",
				waMsg: "Hi! I saw the gray whale and whale shark tours on your website. I'd like to book. Which dates do you have available?",
			},
		},
	},
	fr: {
		see: "Voir", from: "dès", per: "personne", close: "Fermer", wa: "Demander sur WhatsApp",
		names: { "safari-bahia-magdalena": "Sardine Run", "tiburon-ballena": "Requin-baleine", "safari-la-ventana": "Safari La Ventana", "tour-ballena-gris": "Baleine grise" },
		hooks: { "safari-bahia-magdalena": "Des marlins chassent les sardines à Bahía Magdalena", "tiburon-ballena": "Nage avec le plus grand poisson du monde", "safari-la-ventana": "Le large avec des biologistes marins dans le canal de Cerralvo", "tour-ballena-gris": "Mères et baleineaux à Puerto Chale, baie Magdalena" },
		spots: (n) => (n === 1 ? "Plus qu'une place" : `Plus que ${n} places`),
		spotsText: (n) => (n === 1 ? ", et il reste 1 place" : `, et il reste ${n} places`),
		modes: {
			"sardine-next": {
				badge: "Prochaine sortie",
				title: "Sardine Run : prochaine sortie",
				text: "Le {date} part notre prochaine expédition au Sardine Run à Bahía Magdalena{spots}. La saison se termine ce mois-ci.",
				cta: "Réserver ma place",
				waMsg: "Bonjour ! Je voudrais une place pour la sortie Sardine Run du {date}.",
			},
			"sardine-last": {
				badge: "Dernière sortie de l'année",
				title: "Dernier Sardine Run de 2026",
				text: "Le {date} part notre dernière expédition de l'année au Sardine Run à Bahía Magdalena{spots}. Ensuite, rendez-vous la saison prochaine.",
				cta: "Réserver ma place",
				waMsg: "Bonjour ! Je voudrais une place pour la dernière sortie Sardine Run, le {date}.",
			},
			"ventana-shark": {
				badge: "La saison est ouverte",
				title: "Safari La Ventana + Requin-baleine",
				text: "Deux de nos sorties préférées en ce moment : le large avec des biologistes marins à La Ventana, et la nage avec le requin-baleine à La Paz.",
				cta: "Réserver les deux",
				waMsg: "Bonjour ! J'ai vu le safari de La Ventana et le requin-baleine sur votre site. Je voudrais réserver : quelles dates avez-vous ?",
			},
			"gray-whale": {
				badge: "Saison des baleines grises",
				title: "Baleine grise + Requin-baleine",
				text: "De janvier à mars, les baleines grises arrivent dans la baie Magdalena avec leurs baleineaux, et la saison des requins-baleines continue à La Paz. Deux rencontres qui ne coïncident que ces mois-ci.",
				cta: "Réserver les deux",
				waMsg: "Bonjour ! J'ai vu la baleine grise et le requin-baleine sur votre site. Je voudrais réserver, quelles dates avez-vous ?",
			},
		},
	},
	zh: {
		see: "查看", from: "起", per: "人", close: "关闭", wa: "通过 WhatsApp 咨询",
		names: { "safari-bahia-magdalena": "沙丁鱼奔流", "tiburon-ballena": "鲸鲨", "safari-la-ventana": "拉文塔纳海洋之旅", "tour-ballena-gris": "灰鲸" },
		hooks: { "safari-bahia-magdalena": "马林鱼在马格达莱纳湾追捕沙丁鱼", "tiburon-ballena": "与世界上最大的鱼一起游泳", "safari-la-ventana": "与海洋生物学家一起探索塞拉尔沃海峡", "tour-ballena-gris": "马格达莱纳湾普埃尔托查莱的母鲸与幼鲸" },
		spots: (n) => `仅剩 ${n} 个名额`,
		spotsText: (n) => `，仅剩 ${n} 个名额`,
		modes: {
			"sardine-next": {
				badge: "下一次出海",
				title: "沙丁鱼奔流：下一次出发",
				text: "{date}，我们将出发前往马格达莱纳湾进行下一次沙丁鱼奔流探险{spots}。本季将在本月结束。",
				cta: "预订我的名额",
				waMsg: "你好！我想预订{date}沙丁鱼奔流的名额。",
			},
			"sardine-last": {
				badge: "年度最后一次出海",
				title: "2026 年最后一次沙丁鱼奔流",
				text: "{date}是我们今年最后一次前往马格达莱纳湾的沙丁鱼奔流探险{spots}。之后要等到下一个季节。",
				cta: "预订我的名额",
				waMsg: "你好！我想预订{date}最后一次沙丁鱼奔流的名额。",
			},
			"ventana-shark": {
				badge: "旺季已开放",
				title: "拉文塔纳海洋之旅 + 鲸鲨",
				text: "这段时间我们最喜欢的两项出海：在拉文塔纳与海洋生物学家探索外海，以及在拉巴斯与鲸鲨同游。",
				cta: "两项一起预订",
				waMsg: "你好！我在你们网站上看到了拉文塔纳海洋之旅和鲸鲨，想要预订。请问有哪些可用日期？",
			},
			"gray-whale": {
				badge: "灰鲸季",
				title: "灰鲸 + 鲸鲨",
				text: "每年一月至三月，灰鲸带着幼鲸来到马格达莱纳湾，拉巴斯的鲸鲨季也仍在继续。两种相遇只在这几个月重叠。",
				cta: "两个都预订",
				waMsg: "你好！我在你们网站上看到了灰鲸和鲸鲨行程，想预订，请问有哪些日期？",
			},
		},
	},
	ca: {
		see: "Veure", from: "des de", per: "persona", close: "Tancar", wa: "Pregunta per WhatsApp",
		names: { "safari-bahia-magdalena": "Sardine Run", "tiburon-ballena": "Tauró balena", "safari-la-ventana": "Safari La Ventana", "tour-ballena-gris": "Balena grisa" },
		hooks: { "safari-bahia-magdalena": "Marlins caçant sardines a Badia Magdalena", "tiburon-ballena": "Neda amb el peix més gran del món", "safari-la-ventana": "Mar obert amb biòlegs marins al canal de Cerralvo", "tour-ballena-gris": "Mares i cries a Puerto Chale, badia Magdalena" },
		spots: (n) => (n === 1 ? "Queda 1 plaça" : `Queden ${n} places`),
		spotsText: (n) => (n === 1 ? ", i queda 1 plaça" : `, i queden ${n} places`),
		modes: {
			"sardine-next": {
				badge: "Propera sortida",
				title: "Sardine Run: propera sortida",
				text: "El {date} surt la nostra propera expedició al Sardine Run a Badia Magdalena{spots}. La temporada s'acaba aquest mes.",
				cta: "Reserva la meva plaça",
				waMsg: "Hola! Vull una plaça a la sortida al Sardine Run del {date}.",
			},
			"sardine-last": {
				badge: "Última sortida de l'any",
				title: "Últim Sardine Run del 2026",
				text: "El {date} surt la nostra última expedició de l'any al Sardine Run a Badia Magdalena{spots}. Després, fins a la propera temporada.",
				cta: "Reserva la meva plaça",
				waMsg: "Hola! Vull una plaça a l'última sortida al Sardine Run, el {date}.",
			},
			"ventana-shark": {
				badge: "Temporada oberta",
				title: "Safari La Ventana + Tauró balena",
				text: "Dues de les nostres sortides preferides d'aquests dies: mar obert amb biòlegs marins a La Ventana i nedar amb el tauró balena a La Paz.",
				cta: "Reserva les dues",
				waMsg: "Hola! He vist al vostre web el safari de La Ventana i el tauró balena. Vull reservar, quines dates teniu disponibles?",
			},
			"gray-whale": {
				badge: "Temporada de balena grisa",
				title: "Balena grisa + Tauró balena",
				text: "De gener a març les balenes grises arriben a la badia Magdalena amb les seves cries, i a La Paz continua la temporada de tauró balena. Dues trobades que només coincideixen aquests mesos.",
				cta: "Reservar-los tots dos",
				waMsg: "Hola! He vist a la vostra web la balena grisa i el tauró balena. Vull reservar, quines dates teniu disponibles?",
			},
		},
	},
	de: {
		see: "Ansehen", from: "ab", per: "Person", close: "Schließen", wa: "Per WhatsApp fragen",
		names: { "safari-bahia-magdalena": "Sardine Run", "tiburon-ballena": "Walhai", "safari-la-ventana": "Ocean Safari La Ventana", "tour-ballena-gris": "Grauwal" },
		hooks: { "safari-bahia-magdalena": "Marline jagen Sardinen in der Bahía Magdalena", "tiburon-ballena": "Schwimm mit dem größten Fisch der Welt", "safari-la-ventana": "Offenes Meer mit Meeresbiologen im Cerralvo-Kanal", "tour-ballena-gris": "Mütter und Kälber in Puerto Chale, Bahía Magdalena" },
		spots: (n) => (n === 1 ? "Noch 1 Platz frei" : `Noch ${n} Plätze frei`),
		spotsText: (n) => (n === 1 ? ", und es ist noch 1 Platz frei" : `, und es sind noch ${n} Plätze frei`),
		modes: {
			"sardine-next": {
				badge: "Nächste Tour",
				title: "Sardine Run: nächster Termin",
				text: "Am {date} startet unsere nächste Sardine-Run-Expedition in die Bahía Magdalena{spots}. Die Saison endet diesen Monat.",
				cta: "Platz sichern",
				waMsg: "Hallo! Ich möchte einen Platz auf der Sardine-Run-Tour am {date}.",
			},
			"sardine-last": {
				badge: "Letzte Tour des Jahres",
				title: "Letzter Sardine Run 2026",
				text: "Am {date} startet unsere letzte Sardine-Run-Expedition des Jahres in die Bahía Magdalena{spots}. Danach geht es erst nächste Saison weiter.",
				cta: "Platz sichern",
				waMsg: "Hallo! Ich möchte einen Platz auf der letzten Sardine-Run-Tour am {date}.",
			},
			"ventana-shark": {
				badge: "Die Saison ist eröffnet",
				title: "Safari La Ventana + Walhai",
				text: "Zwei unserer Lieblingstouren gerade jetzt: offenes Meer mit Meeresbiologen in La Ventana und Schwimmen mit Walhaien in La Paz.",
				cta: "Beides buchen",
				waMsg: "Hallo! Ich habe auf eurer Website die Safari in La Ventana und die Walhaie gesehen. Ich möchte buchen. Welche Termine habt ihr frei?",
			},
			"gray-whale": {
				badge: "Grauwal-Saison",
				title: "Grauwal + Walhai",
				text: "Von Januar bis März kommen die Grauwale mit ihren Kälbern in die Bahía Magdalena, und in La Paz läuft weiter die Walhai-Saison. Zwei Begegnungen, die sich nur in diesen Monaten überschneiden.",
				cta: "Beide buchen",
				waMsg: "Hallo! Ich habe auf eurer Website den Grauwal und den Walhai gesehen. Ich möchte buchen. Welche Termine habt ihr frei?",
			},
		},
	},
	it: {
		see: "Vedi", from: "da", per: "persona", close: "Chiudi", wa: "Chiedi su WhatsApp",
		names: { "safari-bahia-magdalena": "Sardine Run", "tiburon-ballena": "Squalo balena", "safari-la-ventana": "Safari La Ventana", "tour-ballena-gris": "Balena grigia" },
		hooks: { "safari-bahia-magdalena": "Marlin a caccia di sardine a Bahía Magdalena", "tiburon-ballena": "Nuota con il pesce più grande del mondo", "safari-la-ventana": "Mare aperto con biologi marini nel canale di Cerralvo", "tour-ballena-gris": "Madri e piccoli a Puerto Chale, Baia Magdalena" },
		spots: (n) => (n === 1 ? "Resta 1 posto" : `Restano ${n} posti`),
		spotsText: (n) => (n === 1 ? ", e resta 1 posto" : `, e restano ${n} posti`),
		modes: {
			"sardine-next": {
				badge: "Prossima uscita",
				title: "Sardine Run: prossima uscita",
				text: "{Date} parte la nostra prossima spedizione al Sardine Run a Bahía Magdalena{spots}. La stagione finisce questo mese.",
				cta: "Prenota il mio posto",
				waMsg: "Ciao! Vorrei un posto nell'uscita al Sardine Run di {date}.",
			},
			"sardine-last": {
				badge: "Ultima uscita dell'anno",
				title: "Ultimo Sardine Run del 2026",
				text: "{Date} parte la nostra ultima spedizione dell'anno al Sardine Run a Bahía Magdalena{spots}. Poi, alla prossima stagione.",
				cta: "Prenota il mio posto",
				waMsg: "Ciao! Vorrei un posto nell'ultima uscita al Sardine Run, {date}.",
			},
			"ventana-shark": {
				badge: "La stagione è aperta",
				title: "Safari La Ventana + Squalo balena",
				text: "Due delle nostre uscite preferite in questi giorni: mare aperto con biologi marini a La Ventana e nuotare con lo squalo balena a La Paz.",
				cta: "Prenota entrambi",
				waMsg: "Ciao! Ho visto sul vostro sito il safari di La Ventana e lo squalo balena. Vorrei prenotare: che date avete disponibili?",
			},
			"gray-whale": {
				badge: "Stagione della balena grigia",
				title: "Balena grigia + Squalo balena",
				text: "Da gennaio a marzo le balene grigie arrivano nella Baia Magdalena con i loro piccoli, e a La Paz continua la stagione dello squalo balena. Due incontri che coincidono solo in questi mesi.",
				cta: "Prenota entrambi",
				waMsg: "Ciao! Ho visto sul vostro sito la balena grigia e lo squalo balena. Vorrei prenotare, che date avete disponibili?",
			},
		},
	},
}

/** Encuadre de cada foto en la tarjeta (que se vea el marlín y no solo las sardinas). */
/** El Sardine Run incluye transporte redondo desde La Paz: que se vea desde el aviso. */
const RIDE_INCLUDED: Record<string, string> = {
	es: "Transporte desde La Paz incluido",
	en: "Transport from La Paz included",
	fr: "Transport depuis La Paz inclus",
	zh: "含拉巴斯往返交通",
	ca: "Transport des de La Paz inclòs",
	de: "Transport ab La Paz inklusive",
	it: "Trasporto da La Paz incluso",
}

const IMAGE_POS: Record<string, string> = { "safari-bahia-magdalena": "30% 65%", "tiburon-ballena": "center", "safari-la-ventana": "center", "tour-ballena-gris": "center" }

const IMAGES: Record<string, string> = {
	"safari-bahia-magdalena": "/images/gallery/marlin-cazando.jpeg",
	"tiburon-ballena": "/tiburon-ballena-snorkel-h.jpg",
	"safari-la-ventana": "/images/orca-safari.jpg",
	"tour-ballena-gris": "/ballena-gris-spyhop-drone.jpg",
}

/** Una llave por aviso: quien ya vio uno sí ve el siguiente. */
const storageKey = (mode: Mode) => `seasonPopupSeen-${mode}-2026-12`

const localize = (path: string, locale: Locale) => (locale === defaultLocale ? path : `/${locale}${path}`)

export default function SeasonPopup({ locale = "es", items }: { locale?: Locale; items: SeasonPopupItem[] }) {
	const [open, setOpen] = useState(false)
	const [mounted, setMounted] = useState(false)
	const [mode, setMode] = useState<Mode>("ventana-shark")
	const [sardineDate, setSardineDate] = useState("")
	const [spotsLeft, setSpotsLeft] = useState<number | null>(null)

	const close = useCallback(() => {
		setOpen(false)
		try { sessionStorage.setItem(storageKey(mode), "1") } catch { /* storage bloqueado */ }
	}, [mode])

	useEffect(() => {
		setMounted(true)
		let cancelled = false
		// El día de la salida ya no se puede apartar (sale de madrugada): se anuncia hasta el día anterior.
		const today = todayLaPaz()
		const upcoming = SARDINE_DEPARTURES.filter((d) => d.date > today)
		// Sin salidas al Sardine Run: de enero a marzo, ballena gris + tiburón ballena; el resto del año, La Ventana + tiburón ballena.
		const month = Number(today.slice(5, 7))
		const fallback: Mode = month >= 1 && month <= 3 ? "gray-whale" : "ventana-shark"
		let m: Mode = upcoming[0]?.mode ?? fallback
		setMode(m)
		if (upcoming[0]) setSardineDate(upcoming[0].date)
		// Si una salida ya se llenó, se anuncia la siguiente; si ya no hay, La Ventana + tiburón ballena.
		;(async () => {
			for (const d of upcoming) {
				const left = await fetchSpotsLeft(d.date)
				if (cancelled) return
				if (left !== 0) {
					m = d.mode
					setMode(m)
					setSardineDate(d.date)
					setSpotsLeft(left)
					return
				}
			}
			if (upcoming.length) { m = fallback; setMode(m) }
		})()
		// Se abre cuando la persona ya bajó por la página, no con un temporizador:
		// un modal a pantalla completa al entrar es un "intersticial intrusivo"
		// para Google en móvil y además se volvía el LCP de la portada.
		const onScroll = () => {
			if (window.scrollY < window.innerHeight * 0.6) return
			window.removeEventListener("scroll", onScroll)
			let seenNow = false
			try { seenNow = sessionStorage.getItem(storageKey(m)) === "1" } catch { /* storage bloqueado */ }
			if (!seenNow) setOpen(true)
		}
		window.addEventListener("scroll", onScroll, { passive: true })
		return () => { cancelled = true; window.removeEventListener("scroll", onScroll) }
	}, [])

	useEffect(() => {
		if (!open) return
		const prev = document.body.style.overflow
		document.body.style.overflow = "hidden"
		const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close() }
		document.addEventListener("keydown", onKey)
		return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey) }
	}, [open, close])

	const shown = MODE_SLUGS[mode].map((slug) => items.find((i) => i.slug === slug)).filter((i): i is SeasonPopupItem => !!i)
	if (!mounted || !open || !shown.length) return null
	const c = copy[locale] ?? copy.es
	const mc = c.modes[mode]
	const isSardine = mode.startsWith("sardine") && !!sardineDate
	const dateText = isSardine ? prettyDate(sardineDate, locale) : ""
	const fill = (t: string) => t.replace("{Date}", dateText.charAt(0).toUpperCase() + dateText.slice(1)).replace("{date}", dateText)
	// El Sardine Run llega al carrito ya con la fecha de la salida.
	const addHref = localize(`/arma-tu-reserva?add=${shown.map((i) => i.slug).join(",")}${isSardine ? `&date=${sardineDate}` : ""}`, locale)

	const modal = (
		<div className="sr-pop-overlay" onClick={close} role="dialog" aria-modal="true" aria-label={mc.title}>
			<div className="sr-pop season-pop" onClick={(e) => e.stopPropagation()}>
				<button className="sr-pop-close" onClick={close} aria-label={c.close}>&times;</button>
				<div className="season-pop-head">
					<span className="sr-pop-badge"><span className="sr-dot" />{mc.badge}</span>
					<h3>{mc.title}</h3>
					<p>{fill(mc.text).replace("{spots}", isSardine && spotsLeft ? c.spotsText(spotsLeft) : "")}</p>
				</div>
				<div className={`season-pop-cards${shown.length === 1 ? " season-pop-cards-one" : ""}`}>
					{shown.map((it) => (
						<a key={it.slug} className="season-pop-card" href={localize(`/experiencias/${it.slug}`, locale)} onClick={close}>
							<span className="season-pop-img" style={{ backgroundImage: `linear-gradient(rgba(5,15,22,0.05), rgba(5,15,22,0.55)), url("${IMAGES[it.slug] ?? ""}")`, backgroundPosition: IMAGE_POS[it.slug] ?? "center" }} />
							<span className="season-pop-info">
								<strong>{c.names[it.slug] ?? it.slug}</strong>
								<small className="season-pop-hook">{c.hooks[it.slug]}</small>
								<small className="season-pop-season">{isSardine ? `📅 ${dateText}${spotsLeft ? ` · ${c.spots(spotsLeft)}` : ""}` : seasonLabel(it.slug, locale)}</small>
								{it.slug === "safari-bahia-magdalena" && <small className="season-pop-warn">🚐 {RIDE_INCLUDED[locale] ?? RIDE_INCLUDED.es}</small>}
								<span className="season-pop-price">{c.from} {formatMxn(it.fromMxn)} MXN / {c.per}</span>
							</span>
						</a>
					))}
				</div>
				<div className="sr-pop-btns season-pop-btns">
					<a className="btn btn-teal" href={addHref} onClick={close}>{mc.cta}</a>
					<a className="btn btn-ghost" href={buildWhatsAppLink(fill(mc.waMsg))} target="_blank" rel="noopener noreferrer" onClick={close}>{c.wa}</a>
				</div>
			</div>
		</div>
	)

	return createPortal(modal, document.body)
}
