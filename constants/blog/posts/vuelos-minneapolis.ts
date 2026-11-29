import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosMinneapolis: BlogPost = {
	id: "vuelos-minneapolis",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/ballenas-jorobadas-en-superficie-baja-california-sur.webp",
	experiences: ["safari-la-ventana", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-chicago", "vuelos-denver", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-minneapolis-a-los-cabos-y-la-paz",
		title: "Vuelos de Minneapolis–St. Paul (MSP) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Minneapolis (MSP) a Los Cabos y La Paz: Delta y Sun Country",
		description: "Delta y Sun Country vuelan directo de Minneapolis–St. Paul a Los Cabos por temporada. Delta también vuela de MSP a Ciudad de México todo el año, con conexión a La Paz.",
		excerpt: "Directos de temporada con Delta y Sun Country, y Delta a Ciudad de México todo el año para seguir a La Paz.",
		coverAlt: "Ballenas jorobadas en la superficie del mar en Baja California Sur",
		answer: "Desde **Minneapolis–St. Paul (MSP)** vuelan directo a **Los Cabos (SJD)** **Delta y Sun Country**, ambas **por temporada** [^1]. Todo el año, **Delta** vuela de MSP a **Ciudad de México** [^2], donde conectas a **La Paz** con Aeroméxico o Volaris [^3]. Desde Los Cabos, La Paz está a **194 km** [^4].",
		blocks: [
			{ type: "p", text: "MSP está a unos 2,840 km en línea recta de Los Cabos. Los dos directos son de temporada, así que conviene revisar fechas antes de planear." },
			{ type: "h2", text: "Vuelos desde MSP" },
			{ type: "table", head: ["Ruta", "Aerolínea", "Cuándo"], rows: [
				["MSP → Los Cabos (directo)", "Delta [^1]", "Por temporada"],
				["MSP → Los Cabos (directo)", "Sun Country [^1]", "Por temporada"],
				["MSP → Ciudad de México", "Delta [^2]", "Todo el año"],
				["Ciudad de México → La Paz", "Aeroméxico, Volaris [^3]", "Todo el año"],
			] },
			{ type: "p", text: "Las fechas de temporada están en el sitio de cada aerolínea; fuera de ellas, la opción es la escala en Ciudad de México." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^4]. En invierno, no te pierdas el [safari de ballenas en La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]: en invierno va **1 hora atrás** de Minneapolis y en el verano de EE. UU., **2 horas atrás**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Minneapolis a Los Cabos?", a: "Sí, con Delta y Sun Country, por temporada [^1]." },
			{ q: "¿Cómo llego de Minneapolis a La Paz?", a: "Con Delta a Ciudad de México [^2] y de ahí a La Paz [^3], o por Los Cabos y 194 km de carretera [^4]." },
			{ q: "¿Qué diferencia de horario hay entre Minneapolis y La Paz?", a: "La Paz va 1 hora atrás en invierno y 2 horas atrás en el verano de EE. UU. [^5]." },
		],
	},
	en: {
		slug: "flights-from-minneapolis-to-los-cabos-and-la-paz",
		title: "Flights from Minneapolis–St. Paul (MSP) to Los Cabos and La Paz",
		metaTitle: "Minneapolis (MSP) to Los Cabos & La Paz flights: Delta and Sun Country",
		description: "Delta and Sun Country fly nonstop from Minneapolis–St. Paul to Los Cabos seasonally. Delta also flies MSP–Mexico City year-round, with connections to La Paz.",
		excerpt: "Seasonal nonstops on Delta and Sun Country, and Delta to Mexico City year-round for the hop to La Paz.",
		coverAlt: "Humpback whales at the surface in Baja California Sur",
		answer: "**Delta and Sun Country** fly nonstop from **Minneapolis–St. Paul (MSP)** to **Los Cabos (SJD)**, both **seasonally** [^1]. Year-round, **Delta** flies MSP–**Mexico City** [^2], where you connect to **La Paz** on Aeroméxico or Volaris [^3]. From Los Cabos, La Paz is **194 km** (120 miles) away [^4].",
		blocks: [
			{ type: "p", text: "MSP is about 1,770 miles in a straight line from Los Cabos. Both nonstops are seasonal, so check dates before you plan." },
			{ type: "h2", text: "Flights from MSP" },
			{ type: "table", head: ["Route", "Airline", "When"], rows: [
				["MSP → Los Cabos (nonstop)", "Delta [^1]", "Seasonal"],
				["MSP → Los Cabos (nonstop)", "Sun Country [^1]", "Seasonal"],
				["MSP → Mexico City", "Delta [^2]", "Year-round"],
				["Mexico City → La Paz", "Aeroméxico, Volaris [^3]", "Year-round"],
			] },
			{ type: "p", text: "Season dates are on each airline's site; outside them, the Mexico City connection is the option." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^4]. In winter, don't miss the [whale safari at La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]: in winter it's **1 hour behind** Minneapolis and during US daylight saving time, **2 hours behind**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Minneapolis to Los Cabos?", a: "Yes, on Delta and Sun Country, seasonally [^1]." },
			{ q: "How do I get from Minneapolis to La Paz?", a: "Delta to Mexico City [^2] and on to La Paz [^3], or via Los Cabos and 194 km of road [^4]." },
			{ q: "What's the time difference between Minneapolis and La Paz?", a: "La Paz is 1 hour behind in winter and 2 hours behind during US daylight saving time [^5]." },
		],
	},
}
