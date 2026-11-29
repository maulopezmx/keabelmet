import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosSanJoseCalifornia: BlogPost = {
	id: "vuelos-san-jose-california",
	category: "planea",
	date: "2026-11-28",
	cover: "/lobo-marino-espiritu-santo-v2.jpg",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-san-francisco", "vuelos-oakland", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-san-jose-california-a-los-cabos",
		title: "Vuelos de San José, California (SJC) a Los Cabos y La Paz",
		metaTitle: "Vuelos de San José, California (SJC) a Los Cabos: Alaska por temporada",
		description: "Alaska Airlines vuela de San José, California, a Los Cabos por temporada. Cómo llegar el resto del año desde Silicon Valley y cómo seguir a La Paz.",
		excerpt: "Alaska vuela directo de SJC a Los Cabos en temporada; el resto del año, SFO u Oakland son las alternativas.",
		coverAlt: "Lobo marino nadando en la Isla Espíritu Santo",
		answer: "Desde **San José, California (SJC)**, **Alaska Airlines** vuela directo a **Los Cabos (SJD)** **por temporada** [^1]. Fuera de esas fechas, las opciones cercanas son **SFO** (Alaska y United) u **Oakland** (Southwest por temporada) [^1]. De Los Cabos a La Paz hay **194 km** por carretera [^2].",
		blocks: [
			{ type: "p", text: "Para quien vive en Silicon Valley, SJC es el aeropuerto más cómodo. La ruta a Los Cabos existe, pero solo en temporada, así que conviene revisar fechas antes de planear." },
			{ type: "h2", text: "Vuelos desde SJC y alternativas" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos", "Cuándo"], rows: [
				["San José (SJC)", "Alaska Airlines [^1]", "Por temporada [^1]"],
				["San Francisco (SFO)", "Alaska y United [^1]", "Todo el año"],
				["Oakland (OAK)", "Southwest [^1]", "Por temporada [^1]"],
			] },
			{ type: "p", text: "Detalles de cada aeropuerto: [vuelos desde San Francisco](/blog/flights-from-san-francisco-to-los-cabos-and-la-paz) y [desde Oakland](/blog/flights-from-oakland-to-los-cabos-and-la-paz)." },
			{ type: "h2", text: "Del aeropuerto de Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto sin tráfico [^2]. La Paz es la base de los tours de [tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) y de la [Isla Espíritu Santo](/blog/espiritu-santo-island-tour-what-to-expect)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur no cambia de horario en verano [^3]: en invierno va una hora adelante de California; en el verano de EE. UU., misma hora." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de San José, California, a Los Cabos?", a: "Sí, con Alaska Airlines, por temporada [^1]." },
			{ q: "¿Qué hago si no hay vuelo desde SJC en mis fechas?", a: "Vuela desde San Francisco, con directos de Alaska y United, o desde Oakland en temporada con Southwest [^1]." },
			{ q: "¿Cuánto hay de Los Cabos a La Paz?", a: "Unos 194 km por carretera [^2]." },
		],
	},
	en: {
		slug: "flights-from-san-jose-california-to-los-cabos",
		title: "Flights from San Jose, California (SJC) to Los Cabos and La Paz",
		metaTitle: "San Jose, CA (SJC) to Los Cabos flights: seasonal Alaska nonstop",
		description: "Alaska Airlines flies San Jose, California–Los Cabos seasonally. How to get there the rest of the year from Silicon Valley, and how to continue to La Paz.",
		excerpt: "Alaska flies SJC–Los Cabos nonstop in season; the rest of the year, SFO or Oakland are the alternatives.",
		coverAlt: "Sea lion swimming at Espíritu Santo Island",
		answer: "From **San Jose, California (SJC)**, **Alaska Airlines** flies nonstop to **Los Cabos (SJD)** **seasonally** [^1]. Outside those dates, the nearby options are **SFO** (Alaska and United) or **Oakland** (seasonal Southwest) [^1]. From Los Cabos to La Paz it's **194 km** (120 miles) by road [^2].",
		blocks: [
			{ type: "p", text: "For Silicon Valley, SJC is the easiest airport. The Los Cabos route exists, but only in season, so check dates before planning." },
			{ type: "h2", text: "Flights from SJC and alternatives" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos", "When"], rows: [
				["San Jose (SJC)", "Alaska Airlines [^1]", "Seasonal [^1]"],
				["San Francisco (SFO)", "Alaska and United [^1]", "Year-round"],
				["Oakland (OAK)", "Southwest [^1]", "Seasonal [^1]"],
			] },
			{ type: "p", text: "Details for each airport: [flights from San Francisco](/blog/flights-from-san-francisco-to-los-cabos-and-la-paz) and [from Oakland](/blog/flights-from-oakland-to-los-cabos-and-la-paz)." },
			{ type: "h2", text: "From the Los Cabos airport to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car without traffic [^2]. La Paz is the base for [whale shark](/blog/whale-shark-tour-la-paz-price-and-schedule) and [Espíritu Santo Island](/blog/espiritu-santo-island-tour-what-to-expect) tours." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur doesn't change its clocks in summer [^3]: in winter it's one hour ahead of California; during US daylight saving time, same time." },
		],
		faq: [
			{ q: "Are there nonstop flights from San Jose, California, to Los Cabos?", a: "Yes, on Alaska Airlines, seasonally [^1]." },
			{ q: "What if there's no SJC flight on my dates?", a: "Fly from San Francisco, with nonstops on Alaska and United, or from Oakland in season on Southwest [^1]." },
			{ q: "How far is Los Cabos from La Paz?", a: "About 194 km (120 miles) by road [^2]." },
		],
	},
}
