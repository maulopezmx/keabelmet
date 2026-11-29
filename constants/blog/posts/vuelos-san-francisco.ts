import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosSanFrancisco: BlogPost = {
	id: "vuelos-san-francisco",
	category: "planea",
	date: "2026-11-28",
	cover: "/pristine-beach-turquoise-water-espiritu-santo-isla.jpg",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-oakland", "vuelos-san-jose-california", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-san-francisco-a-los-cabos-y-la-paz",
		title: "Vuelos de San Francisco (SFO) a Los Cabos y La Paz",
		metaTitle: "Vuelos de San Francisco (SFO) a Los Cabos y La Paz: directos y escalas",
		description: "Desde SFO vuelan directo a Los Cabos Alaska y United. A La Paz no hay directo: se llega por Los Cabos (194 km por carretera) o con escala en Ciudad de México. Opciones y diferencia de horario.",
		excerpt: "Alaska y United vuelan directo de SFO a Los Cabos. Cómo seguir a La Paz y cuándo conviene la escala en Ciudad de México.",
		coverAlt: "Playa de arena blanca y agua turquesa en la Isla Espíritu Santo",
		answer: "Desde **San Francisco (SFO)** vuelan directo a **Los Cabos (SJD)** **Alaska Airlines y United** [^1]. No hay vuelo directo de SFO a La Paz: llegas a Los Cabos y sigues **194 km** por carretera [^4], o vuelas con **Aeroméxico** de SFO a **Ciudad de México** [^2] y de ahí a **La Paz** con Aeroméxico o Volaris [^3].",
		blocks: [
			{ type: "p", text: "Desde el Área de la Bahía, la forma más rápida de llegar a la Baja Sur es el vuelo directo a Los Cabos. Son unos 2,000 km en línea recta hasta San José del Cabo." },
			{ type: "h2", text: "Vuelos directos desde SFO" },
			{ type: "table", head: ["Destino", "Aerolíneas", "Notas"], rows: [
				["Los Cabos (SJD)", "Alaska Airlines y United [^1]", "≈ 2,010 km en línea recta"],
				["Ciudad de México (MEX)", "Aeroméxico [^2]", "Para conectar a La Paz con Aeroméxico o Volaris [^3]"],
			] },
			{ type: "p", text: "Confirma horarios y temporadas en el sitio de cada aerolínea antes de comprar." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Del aeropuerto de San José del Cabo a La Paz hay unos **194 km**, cerca de 2 h 40 min en auto sin tráfico [^4]. Si vas a hacer tours de fauna en La Paz, conviene dormir en La Paz y no en Cabo: lee [La Paz o Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Otros aeropuertos del Área de la Bahía" },
			{ type: "p", text: "Si te queda más cerca, revisa también [los vuelos desde Oakland](/blog/flights-from-oakland-to-los-cabos-and-la-paz) y [desde San José, California](/blog/flights-from-san-jose-california-to-los-cabos)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en la Zona Pacífico y no cambia de horario en verano [^5]: en invierno La Paz va una hora adelante de San Francisco; en el verano de EE. UU., misma hora." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de San Francisco a Los Cabos?", a: "Alaska Airlines y United [^1]." },
			{ q: "¿Hay vuelos directos de San Francisco a La Paz?", a: "No. Se llega por Los Cabos y 194 km de carretera [^4], o con escala en Ciudad de México [^2] [^3]." },
			{ q: "¿Cuánto hay del aeropuerto de Los Cabos a La Paz?", a: "Unos 194 km, cerca de 2 h 40 min en auto [^4]." },
		],
	},
	en: {
		slug: "flights-from-san-francisco-to-los-cabos-and-la-paz",
		title: "Flights from San Francisco (SFO) to Los Cabos and La Paz",
		metaTitle: "San Francisco (SFO) to Los Cabos & La Paz flights: nonstop and connections",
		description: "Alaska and United fly nonstop from SFO to Los Cabos. There's no nonstop to La Paz: go via Los Cabos (194 km by road) or connect in Mexico City. Options and time difference.",
		excerpt: "Alaska and United fly nonstop SFO–Los Cabos. How to continue to La Paz and when a Mexico City connection makes sense.",
		coverAlt: "White-sand beach and turquoise water at Espíritu Santo Island",
		answer: "**Alaska Airlines and United** fly nonstop from **San Francisco (SFO)** to **Los Cabos (SJD)** [^1]. There's no nonstop from SFO to La Paz: land in Los Cabos and drive **194 km** (120 miles) [^4], or fly **Aeroméxico** from SFO to **Mexico City** [^2] and connect to **La Paz** on Aeroméxico or Volaris [^3].",
		blocks: [
			{ type: "p", text: "From the Bay Area, the quickest way into southern Baja is the nonstop to Los Cabos, about 1,250 miles in a straight line to San José del Cabo." },
			{ type: "h2", text: "Nonstop flights from SFO" },
			{ type: "table", head: ["Destination", "Airlines", "Notes"], rows: [
				["Los Cabos (SJD)", "Alaska Airlines and United [^1]", "≈ 1,250 miles straight-line"],
				["Mexico City (MEX)", "Aeroméxico [^2]", "To connect to La Paz on Aeroméxico or Volaris [^3]"],
			] },
			{ type: "p", text: "Check schedules and seasons on each airline's site before you buy." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "From the San José del Cabo airport to La Paz it's about **194 km** (120 miles), roughly 2 h 40 min by car without traffic [^4]. If you're doing wildlife tours in La Paz, sleep in La Paz rather than Cabo: read [La Paz or Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Other Bay Area airports" },
			{ type: "p", text: "If they're closer, also check [flights from Oakland](/blog/flights-from-oakland-to-los-cabos-and-la-paz) and [from San Jose, California](/blog/flights-from-san-jose-california-to-los-cabos)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is in Mexico's Pacific Zone and doesn't change its clocks in summer [^5]: in winter La Paz is one hour ahead of San Francisco; during US daylight saving time, same time." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from San Francisco to Los Cabos?", a: "Alaska Airlines and United [^1]." },
			{ q: "Are there nonstop flights from San Francisco to La Paz?", a: "No. Go via Los Cabos and 194 km of road [^4], or connect in Mexico City [^2] [^3]." },
			{ q: "How far is the Los Cabos airport from La Paz?", a: "About 194 km (120 miles), roughly 2 h 40 min by car [^4]." },
		],
	},
}
