import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosVancouver: BlogPost = {
	id: "vuelos-vancouver",
	category: "planea",
	date: "2026-11-29",
	cover: "/images/blog/orca-nadando-aleta-dorsal-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "safari-la-ventana", "tour-espiritu-santo"],
	related: ["vuelos-canada-los-cabos", "vuelos-calgary", "vuelos-seattle"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-vancouver-a-los-cabos-y-la-paz",
		title: "Vuelos de Vancouver (YVR) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Vancouver a Los Cabos y La Paz: WestJet, Air Canada y Flair",
		description: "WestJet vuela directo de Vancouver a Los Cabos todo el año; Air Canada y Flair, por temporada. Desde Victoria y Kelowna, WestJet por temporada. Cómo seguir a La Paz y diferencia de horario.",
		excerpt: "Tres aerolíneas directo de YVR a Los Cabos, más Victoria y Kelowna en temporada. Y cómo llegar a La Paz desde Columbia Británica.",
		coverAlt: "Orca nadando con la aleta dorsal fuera del agua en Baja California Sur",
		answer: "Desde **Vancouver (YVR)**, **WestJet** vuela directo a **Los Cabos (SJD)** todo el año, y **Air Canada y Flair** por temporada [^1]. En Columbia Británica, **WestJet** también vuela por temporada desde **Victoria y Kelowna** [^1]. No hay vuelos de Canadá a **La Paz** [^3]: desde Los Cabos son **194 km** por carretera [^4], o puedes conectar en **Ciudad de México**, a donde vuelan desde Vancouver **Aeroméxico, Air Canada y Flair** [^2].",
		blocks: [
			{ type: "p", text: "Vancouver está a unos 3,130 km en línea recta de Los Cabos. En invierno, cambiar la lluvia de la costa del Pacífico canadiense por el sol del Mar de Cortés es de los viajes más fáciles: un solo vuelo." },
			{ type: "h2", text: "Vuelos desde Columbia Británica" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos [^1]", "Cuándo"], rows: [
				["Vancouver (YVR)", "WestJet", "Todo el año"],
				["Vancouver (YVR)", "Air Canada, Flair", "Por temporada"],
				["Victoria (YYJ)", "WestJet", "Por temporada"],
				["Kelowna (YLW)", "WestJet", "Por temporada"],
			] },
			{ type: "h2", text: "Cómo llegar a La Paz" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Vancouver → Los Cabos + carretera (194 km)", "WestJet, Air Canada, Flair [^1] [^4]"],
				["Vancouver → Ciudad de México", "Aeroméxico, Air Canada, Flair [^2]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			] },
			{ type: "p", text: "Por carretera, del aeropuerto de Los Cabos a La Paz son unas 2 h 40 min [^4]. Si vienes por la fauna, duerme en La Paz: lee [La Paz o Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año y no cambia de horario en verano [^5]. Con Columbia Británica: en invierno La Paz va **1 hora adelante**; con el horario de verano, **misma hora**." },
			{ type: "tip", text: "En invierno, en La Paz es temporada de [tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) y de ballenas en el [safari de La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding)." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Vancouver a Los Cabos?", a: "WestJet todo el año; Air Canada y Flair por temporada [^1]." },
			{ q: "¿Hay vuelos directos de Vancouver a La Paz?", a: "No. Se llega por Los Cabos y 194 km de carretera [^4] o con escala en Ciudad de México [^2] [^3]." },
			{ q: "¿Hay vuelos de Victoria o Kelowna a Los Cabos?", a: "Sí, con WestJet por temporada [^1]." },
		],
	},
	en: {
		slug: "flights-from-vancouver-to-los-cabos-and-la-paz",
		title: "Flights from Vancouver (YVR) to Los Cabos and La Paz",
		metaTitle: "Vancouver to Los Cabos & La Paz flights: WestJet, Air Canada and Flair",
		description: "WestJet flies nonstop from Vancouver to Los Cabos year-round; Air Canada and Flair seasonally. From Victoria and Kelowna, seasonal WestJet. How to continue to La Paz, and the time difference.",
		excerpt: "Three airlines nonstop from YVR to Los Cabos, plus seasonal Victoria and Kelowna flights. And how to reach La Paz from British Columbia.",
		coverAlt: "Orca swimming with its dorsal fin out of the water in Baja California Sur",
		answer: "From **Vancouver (YVR)**, **WestJet** flies nonstop to **Los Cabos (SJD)** year-round, and **Air Canada and Flair** seasonally [^1]. In British Columbia, **WestJet** also flies seasonally from **Victoria and Kelowna** [^1]. There are no flights from Canada to **La Paz** [^3]: from Los Cabos it's **194 km** (120 miles) by road [^4], or connect in **Mexico City**, served from Vancouver by **Aeroméxico, Air Canada and Flair** [^2].",
		blocks: [
			{ type: "p", text: "Vancouver is about 3,130 km (1,945 miles) in a straight line from Los Cabos. In winter, trading West Coast rain for Sea of Cortez sunshine is one of the easiest trips around: a single flight." },
			{ type: "h2", text: "Flights from British Columbia" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos [^1]", "When"], rows: [
				["Vancouver (YVR)", "WestJet", "Year-round"],
				["Vancouver (YVR)", "Air Canada, Flair", "Seasonal"],
				["Victoria (YYJ)", "WestJet", "Seasonal"],
				["Kelowna (YLW)", "WestJet", "Seasonal"],
			] },
			{ type: "h2", text: "How to get to La Paz" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Vancouver → Los Cabos + road (194 km)", "WestJet, Air Canada, Flair [^1] [^4]"],
				["Vancouver → Mexico City", "Aeroméxico, Air Canada, Flair [^2]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			] },
			{ type: "p", text: "By road, it's about 2 h 40 min from the Los Cabos airport to La Paz [^4]. If you're coming for wildlife, stay in La Paz: read [La Paz or Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year and doesn't change its clocks in summer [^5]. Versus British Columbia: in winter La Paz is **1 hour ahead**; during daylight saving time, **same time**." },
			{ type: "tip", text: "In winter, La Paz has [whale shark](/blog/whale-shark-tour-la-paz-price-and-schedule) season and whales on the [La Ventana safari](/blog/things-to-do-in-la-ventana-besides-kiteboarding)." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Vancouver to Los Cabos?", a: "WestJet year-round; Air Canada and Flair seasonally [^1]." },
			{ q: "Are there nonstop flights from Vancouver to La Paz?", a: "No. Go via Los Cabos and 194 km of road [^4] or connect in Mexico City [^2] [^3]." },
			{ q: "Are there flights from Victoria or Kelowna to Los Cabos?", a: "Yes, seasonally on WestJet [^1]." },
		],
	},
}
