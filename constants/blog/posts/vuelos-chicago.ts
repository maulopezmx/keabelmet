import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosChicago: BlogPost = {
	id: "vuelos-chicago",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/dos-ballenas-jorobadas-cerca-de-la-costa-baja-california-sur.webp",
	experiences: ["safari-la-ventana", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-minneapolis", "vuelos-nueva-york", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.swMDW, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-chicago-a-los-cabos-y-la-paz",
		title: "Vuelos de Chicago (O'Hare y Midway) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Chicago (ORD y Midway) a Los Cabos y La Paz",
		description: "American y United vuelan directo de O'Hare a Los Cabos; Southwest, desde Midway por temporada. Para La Paz, cinco aerolíneas vuelan de O'Hare a Ciudad de México.",
		excerpt: "Directos desde O'Hare con American y United, Southwest por temporada desde Midway, y muchas opciones por Ciudad de México.",
		coverAlt: "Dos ballenas jorobadas cerca de la costa de Baja California Sur",
		answer: "Desde **Chicago O'Hare (ORD)** vuelan directo a **Los Cabos (SJD)** **American y United** [^1]; desde **Midway (MDW)**, **Southwest** por temporada [^1], una ruta de **1,805 millas** [^2]. Para **La Paz**, de O'Hare a **Ciudad de México** vuelan Aeroméxico, American, United, Viva y Volaris [^3], y de ahí Aeroméxico o Volaris a La Paz [^4].",
		blocks: [
			{ type: "p", text: "Chicago está a unos 2,900 km en línea recta de Los Cabos. En invierno, cuando el lago se congela, es de los destinos de playa más cómodos con vuelo directo." },
			{ type: "h2", text: "O'Hare o Midway" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos", "A Ciudad de México"], rows: [
				["O'Hare (ORD)", "American, United [^1]", "Aeroméxico, American, United, Viva, Volaris [^3]"],
				["Midway (MDW)", "Southwest, por temporada [^1] [^2]", "—"],
			] },
			{ type: "p", text: "Con tantas opciones a Ciudad de México, O'Hare es la mejor puerta si quieres aterrizar directo en La Paz." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^5]. Si vienes en invierno, es temporada de [ballenas jorobadas en La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding) y de [tiburón ballena en La Paz](/blog/whale-shark-tour-la-paz-price-and-schedule)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: en invierno va **1 hora atrás** de Chicago y en el verano de EE. UU., **2 horas atrás**." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Chicago a Los Cabos?", a: "American y United desde O'Hare, y Southwest desde Midway por temporada [^1]." },
			{ q: "¿Cómo llego de Chicago a La Paz?", a: "Con escala en Ciudad de México desde O'Hare [^3] [^4], o por Los Cabos y 194 km de carretera [^5]." },
			{ q: "¿Qué diferencia de horario hay entre Chicago y La Paz?", a: "La Paz va 1 hora atrás en invierno y 2 horas atrás en el verano de EE. UU. [^6]." },
		],
	},
	en: {
		slug: "flights-from-chicago-to-los-cabos-and-la-paz",
		title: "Flights from Chicago (O'Hare and Midway) to Los Cabos and La Paz",
		metaTitle: "Chicago (ORD & Midway) to Los Cabos and La Paz flights",
		description: "American and United fly nonstop from O'Hare to Los Cabos; Southwest flies from Midway seasonally. For La Paz, five airlines fly O'Hare–Mexico City.",
		excerpt: "Nonstops from O'Hare on American and United, seasonal Southwest from Midway, and plenty of Mexico City options.",
		coverAlt: "Two humpback whales near the coast of Baja California Sur",
		answer: "**American and United** fly nonstop from **Chicago O'Hare (ORD)** to **Los Cabos (SJD)** [^1]; from **Midway (MDW)**, **Southwest** flies seasonally [^1], a **1,805-mile** route [^2]. For **La Paz**, Aeroméxico, American, United, Viva and Volaris fly O'Hare–**Mexico City** [^3], then Aeroméxico or Volaris on to La Paz [^4].",
		blocks: [
			{ type: "p", text: "Chicago is about 1,800 miles in a straight line from Los Cabos. In winter, when the lake freezes, it's one of the easiest beach escapes with a nonstop." },
			{ type: "h2", text: "O'Hare or Midway" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos", "To Mexico City"], rows: [
				["O'Hare (ORD)", "American, United [^1]", "Aeroméxico, American, United, Viva, Volaris [^3]"],
				["Midway (MDW)", "Southwest, seasonal [^1] [^2]", "—"],
			] },
			{ type: "p", text: "With so many Mexico City options, O'Hare is the best gateway if you want to land in La Paz itself." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]. If you come in winter, it's the season for [humpbacks at La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding) and [whale sharks in La Paz](/blog/whale-shark-tour-la-paz-price-and-schedule)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: in winter it's **1 hour behind** Chicago and during US daylight saving time, **2 hours behind**." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Chicago to Los Cabos?", a: "American and United from O'Hare, and Southwest from Midway seasonally [^1]." },
			{ q: "How do I get from Chicago to La Paz?", a: "Connect in Mexico City from O'Hare [^3] [^4], or go via Los Cabos and 194 km of road [^5]." },
			{ q: "What's the time difference between Chicago and La Paz?", a: "La Paz is 1 hour behind in winter and 2 hours behind during US daylight saving time [^6]." },
		],
	},
}
