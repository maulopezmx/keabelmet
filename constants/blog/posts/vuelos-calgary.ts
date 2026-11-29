import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosCalgary: BlogPost = {
	id: "vuelos-calgary",
	category: "planea",
	date: "2026-11-29",
	cover: "/images/blog/lobos-marinos-cazando-bola-de-sardinas-bahia-magdalena.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-canada-los-cabos", "vuelos-vancouver", "vuelos-denver"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-calgary-y-edmonton-a-los-cabos-y-la-paz",
		title: "Vuelos de Calgary y Edmonton a Los Cabos y La Paz",
		metaTitle: "Vuelos de Calgary y Edmonton a Los Cabos y La Paz: WestJet y Porter",
		description: "WestJet vuela directo de Calgary a Los Cabos todo el año, y de Edmonton por temporada; Porter también vuela de Edmonton por temporada. WestJet vuela de Calgary a Ciudad de México, con conexión a La Paz.",
		excerpt: "Desde Alberta: WestJet todo el año desde Calgary, y WestJet o Porter en temporada desde Edmonton.",
		coverAlt: "Lobos marinos cazando una bola de sardinas en Bahía Magdalena",
		answer: "Desde **Calgary (YYC)**, **WestJet** vuela directo a **Los Cabos (SJD)** todo el año [^1]. Desde **Edmonton (YEG)**, **WestJet y Porter** vuelan por temporada [^1]. A **La Paz** no hay vuelos desde Canadá [^3]: desde Los Cabos son **194 km** [^4], o vuela con **WestJet de Calgary a Ciudad de México** [^2] y conecta a La Paz con Aeroméxico o Volaris [^3].",
		blocks: [
			{ type: "p", text: "Calgary está a unos 3,130 km en línea recta de Los Cabos y Edmonton a unos 3,370 km. Para Alberta, el directo de WestJet es la forma más simple de llegar al Mar de Cortés." },
			{ type: "h2", text: "Vuelos desde Alberta" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos [^1]", "Cuándo"], rows: [
				["Calgary (YYC)", "WestJet", "Todo el año"],
				["Edmonton (YEG)", "WestJet, Porter", "Por temporada"],
			] },
			{ type: "h2", text: "Cómo llegar a La Paz" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Calgary o Edmonton → Los Cabos + carretera", "WestJet, Porter [^1]; 194 km por carretera [^4]"],
				["Calgary → Ciudad de México", "WestJet [^2]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			] },
			{ type: "p", text: "Del aeropuerto de Los Cabos a La Paz son unas 2 h 40 min en auto [^4]. Si vas a manejar, lee la guía para [rentar auto en Baja California Sur](/blog/renting-a-car-and-driving-in-baja-california-sur)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5], igual que la hora estándar de la Montaña. En invierno **Alberta y La Paz tienen la misma hora**; con el horario de verano, La Paz va **1 hora atrás**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Calgary a Los Cabos?", a: "Sí, con WestJet todo el año [^1]." },
			{ q: "¿Hay vuelos directos de Edmonton a Los Cabos?", a: "Sí, con WestJet y Porter por temporada [^1]." },
			{ q: "¿Cómo llego de Calgary a La Paz?", a: "Por Los Cabos y 194 km de carretera [^4], o con WestJet a Ciudad de México [^2] y de ahí a La Paz [^3]." },
		],
	},
	en: {
		slug: "flights-from-calgary-and-edmonton-to-los-cabos-and-la-paz",
		title: "Flights from Calgary and Edmonton to Los Cabos and La Paz",
		metaTitle: "Calgary & Edmonton to Los Cabos and La Paz flights: WestJet and Porter",
		description: "WestJet flies nonstop from Calgary to Los Cabos year-round, and from Edmonton seasonally; Porter also flies from Edmonton seasonally. WestJet flies Calgary–Mexico City, with connections to La Paz.",
		excerpt: "From Alberta: WestJet year-round from Calgary, and seasonal WestJet or Porter from Edmonton.",
		coverAlt: "Sea lions hunting a sardine bait ball in Magdalena Bay",
		answer: "From **Calgary (YYC)**, **WestJet** flies nonstop to **Los Cabos (SJD)** year-round [^1]. From **Edmonton (YEG)**, **WestJet and Porter** fly seasonally [^1]. There are no flights from Canada to **La Paz** [^3]: from Los Cabos it's **194 km** (120 miles) [^4], or fly **WestJet from Calgary to Mexico City** [^2] and connect to La Paz on Aeroméxico or Volaris [^3].",
		blocks: [
			{ type: "p", text: "Calgary is about 3,130 km (1,945 miles) in a straight line from Los Cabos, and Edmonton about 3,370 km (2,095 miles). For Alberta, WestJet's nonstop is the simplest way to the Sea of Cortez." },
			{ type: "h2", text: "Flights from Alberta" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos [^1]", "When"], rows: [
				["Calgary (YYC)", "WestJet", "Year-round"],
				["Edmonton (YEG)", "WestJet, Porter", "Seasonal"],
			] },
			{ type: "h2", text: "How to get to La Paz" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Calgary or Edmonton → Los Cabos + road", "WestJet, Porter [^1]; 194 km by road [^4]"],
				["Calgary → Mexico City", "WestJet [^2]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			] },
			{ type: "p", text: "From the Los Cabos airport to La Paz it's about 2 h 40 min by car [^4]. If you'll drive, read the guide to [renting a car in Baja California Sur](/blog/renting-a-car-and-driving-in-baja-california-sur)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5], the same as Mountain Standard Time. In winter **Alberta and La Paz share the same time**; during daylight saving time, La Paz is **1 hour behind**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Calgary to Los Cabos?", a: "Yes, on WestJet year-round [^1]." },
			{ q: "Are there nonstop flights from Edmonton to Los Cabos?", a: "Yes, seasonally on WestJet and Porter [^1]." },
			{ q: "How do I get from Calgary to La Paz?", a: "Via Los Cabos and 194 km of road [^4], or WestJet to Mexico City [^2] and on to La Paz [^3]." },
		],
	},
}
