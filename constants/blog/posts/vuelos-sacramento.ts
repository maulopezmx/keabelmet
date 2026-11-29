import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosSacramento: BlogPost = {
	id: "vuelos-sacramento",
	category: "planea",
	date: "2026-11-28",
	cover: "/tiburon-ballena-drone.jpg",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-san-francisco", "vuelos-oakland", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swSMF, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-sacramento-a-los-cabos-y-la-paz",
		title: "Vuelos de Sacramento (SMF) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Sacramento (SMF) a Los Cabos y La Paz: Southwest y Volaris",
		description: "Southwest vuela directo de Sacramento a Los Cabos todos los días, en unas 3 h 6 min. Volaris vuela de Sacramento a Ciudad de México, con conexión a La Paz.",
		excerpt: "Un vuelo directo diario a Los Cabos con Southwest, o Volaris a Ciudad de México y de ahí a La Paz.",
		coverAlt: "Tiburón ballena visto desde dron en La Paz",
		answer: "Desde **Sacramento (SMF)**, **Southwest** vuela directo a **Los Cabos (SJD)** **una vez al día**, en unas **3 h 6 min** y **1,279 millas** [^1]. Otra opción es **Volaris** de Sacramento a **Ciudad de México** [^3] y de ahí a **La Paz** con Volaris o Aeroméxico [^4].",
		blocks: [
			{ type: "p", text: "Sacramento tiene vuelo directo diario a Los Cabos, así que no necesitas bajar al Área de la Bahía para tomar el avión." },
			{ type: "h2", text: "Vuelos desde SMF" },
			{ type: "table", head: ["", "Sacramento → Los Cabos (Southwest)"], rows: [
				["Tiempo de vuelo", "≈ 3 h 6 min [^1]"],
				["Distancia", "1,279 millas, unos 2,060 km [^1]"],
				["Frecuencia", "Un vuelo directo al día, también en fin de semana [^1]"],
			] },
			{ type: "p", text: "Southwest es la aerolínea con vuelo directo de Sacramento a Los Cabos [^2]. Para llegar directo a La Paz, la alternativa es Volaris por Ciudad de México [^3] [^4]." },
			{ type: "h2", text: "Del aeropuerto de Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^5]. Si vienes por la fauna, duerme en La Paz: el [tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) y la [Isla Espíritu Santo](/blog/espiritu-santo-island-tour-what-to-expect) salen de su malecón." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur no cambia de horario en verano [^6]: en invierno va una hora adelante de Sacramento; en el verano de EE. UU., misma hora." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Sacramento a Los Cabos?", a: "Sí, con Southwest, un vuelo al día de unas 3 h 6 min [^1]." },
			{ q: "¿Cómo llego de Sacramento a La Paz?", a: "Por Los Cabos y 194 km de carretera [^5], o con Volaris por Ciudad de México [^3] [^4]." },
			{ q: "¿Cuánto dura el vuelo de Sacramento a Los Cabos?", a: "Unas 3 h 6 min [^1]." },
		],
	},
	en: {
		slug: "flights-from-sacramento-to-los-cabos-and-la-paz",
		title: "Flights from Sacramento (SMF) to Los Cabos and La Paz",
		metaTitle: "Sacramento (SMF) to Los Cabos & La Paz flights: Southwest and Volaris",
		description: "Southwest flies nonstop from Sacramento to Los Cabos every day, in about 3 h 6 min. Volaris flies Sacramento–Mexico City, with connections to La Paz.",
		excerpt: "A daily Southwest nonstop to Los Cabos, or Volaris to Mexico City and on to La Paz.",
		coverAlt: "Whale shark seen from a drone in La Paz",
		answer: "From **Sacramento (SMF)**, **Southwest** flies nonstop to **Los Cabos (SJD)** **once a day**, about **3 h 6 min** and **1,279 miles** [^1]. Another option is **Volaris** from Sacramento to **Mexico City** [^3], then on to **La Paz** on Volaris or Aeroméxico [^4].",
		blocks: [
			{ type: "p", text: "Sacramento has a daily nonstop to Los Cabos, so you don't need to drive down to the Bay Area to fly." },
			{ type: "h2", text: "Flights from SMF" },
			{ type: "table", head: ["", "Sacramento → Los Cabos (Southwest)"], rows: [
				["Flight time", "≈ 3 h 6 min [^1]"],
				["Distance", "1,279 miles [^1]"],
				["Frequency", "One nonstop a day, weekends included [^1]"],
			] },
			{ type: "p", text: "Southwest is the airline flying nonstop from Sacramento to Los Cabos [^2]. To land in La Paz itself, the alternative is Volaris via Mexico City [^3] [^4]." },
			{ type: "h2", text: "From the Los Cabos airport to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]. If you're coming for wildlife, stay in La Paz: [whale shark](/blog/whale-shark-tour-la-paz-price-and-schedule) and [Espíritu Santo Island](/blog/espiritu-santo-island-tour-what-to-expect) tours leave from its malecón." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur doesn't change its clocks in summer [^6]: in winter it's one hour ahead of Sacramento; during US daylight saving time, same time." },
		],
		faq: [
			{ q: "Are there nonstop flights from Sacramento to Los Cabos?", a: "Yes, on Southwest, one flight a day of about 3 h 6 min [^1]." },
			{ q: "How do I get from Sacramento to La Paz?", a: "Via Los Cabos and 194 km (120 miles) of road [^5], or Volaris via Mexico City [^3] [^4]." },
			{ q: "How long is the flight from Sacramento to Los Cabos?", a: "About 3 h 6 min [^1]." },
		],
	},
}
