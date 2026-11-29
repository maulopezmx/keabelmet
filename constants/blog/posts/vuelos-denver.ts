import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosDenver: BlogPost = {
	id: "vuelos-denver",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/ballena-jorobada-sacando-la-cabeza-baja-california-sur.webp",
	experiences: ["safari-la-ventana", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-salt-lake-city", "vuelos-phoenix", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swDEN, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-denver-a-los-cabos-y-la-paz",
		title: "Vuelos de Denver (DEN) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Denver (DEN) a Los Cabos y La Paz: Southwest y United",
		description: "Southwest y United vuelan directo de Denver a Los Cabos; con Southwest son unas 3 h 5 min. Aeroméxico y Volaris vuelan de Denver a Ciudad de México, con conexión a La Paz.",
		excerpt: "Dos aerolíneas directo a Los Cabos y dos a Ciudad de México. Y en invierno, Denver y La Paz tienen la misma hora.",
		coverAlt: "Ballena jorobada sacando la cabeza del agua en Baja California Sur",
		answer: "Desde **Denver (DEN)** vuelan directo a **Los Cabos (SJD)** **Southwest y United** [^2]. Con Southwest son unas **3 h 5 min** (1,189 millas); en estas fechas su página muestra **un vuelo los sábados y domingos** [^1]. Para aterrizar en **La Paz**, vuela a Ciudad de México con **Aeroméxico o Volaris** (United, por temporada) [^3] y conecta [^4], o maneja **194 km** desde Los Cabos [^5].",
		blocks: [
			{ type: "p", text: "De las Montañas Rocosas al Mar de Cortés hay unos 1,920 km en línea recta. Es un cambio de clima total: en enero, La Paz anda en playera mientras Denver tiene nieve." },
			{ type: "h2", text: "Vuelos desde DEN" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Denver → Los Cabos (directo)", "Southwest (≈ 3 h 5 min) [^1] y United [^2]"],
				["Denver → Ciudad de México", "Aeroméxico, Volaris; United por temporada [^3]"],
				["Ciudad de México → La Paz", "Aeroméxico, Volaris [^4]"],
			] },
			{ type: "p", text: "Revisa los días de operación en el sitio de cada aerolínea: la frecuencia de Southwest cambia según la temporada [^1]." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^5]. Para decidir dónde dormir, lee [La Paz o Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6], igual que la hora estándar de la Montaña. En invierno **Denver y La Paz tienen la misma hora**; en el verano de EE. UU., La Paz va **1 hora atrás**." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Denver a Los Cabos?", a: "Southwest y United [^2]." },
			{ q: "¿Cuánto dura el vuelo de Denver a Los Cabos?", a: "Unas 3 h 5 min con Southwest [^1]." },
			{ q: "¿Cómo llego de Denver a La Paz?", a: "Con escala en Ciudad de México [^3] [^4], o por Los Cabos y 194 km de carretera [^5]." },
		],
	},
	en: {
		slug: "flights-from-denver-to-los-cabos-and-la-paz",
		title: "Flights from Denver (DEN) to Los Cabos and La Paz",
		metaTitle: "Denver (DEN) to Los Cabos & La Paz flights: Southwest and United",
		description: "Southwest and United fly nonstop from Denver to Los Cabos; on Southwest it's about 3 h 5 min. Aeroméxico and Volaris fly Denver–Mexico City, with connections to La Paz.",
		excerpt: "Two airlines nonstop to Los Cabos and two to Mexico City. And in winter, Denver and La Paz share the same time.",
		coverAlt: "Humpback whale lifting its head out of the water in Baja California Sur",
		answer: "**Southwest and United** fly nonstop from **Denver (DEN)** to **Los Cabos (SJD)** [^2]. On Southwest it's about **3 h 5 min** (1,189 miles); for these dates its page shows **one flight on Saturdays and Sundays** [^1]. To land in **La Paz**, fly to Mexico City on **Aeroméxico or Volaris** (United, seasonally) [^3] and connect [^4], or drive **194 km** (120 miles) from Los Cabos [^5].",
		blocks: [
			{ type: "p", text: "From the Rockies to the Sea of Cortez it's about 1,190 miles in a straight line. A full climate swap: in January, La Paz is T-shirt weather while Denver has snow." },
			{ type: "h2", text: "Flights from DEN" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Denver → Los Cabos (nonstop)", "Southwest (≈ 3 h 5 min) [^1] and United [^2]"],
				["Denver → Mexico City", "Aeroméxico, Volaris; United seasonally [^3]"],
				["Mexico City → La Paz", "Aeroméxico, Volaris [^4]"],
			] },
			{ type: "p", text: "Check operating days on each airline's site: Southwest's frequency changes with the season [^1]." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]. To decide where to stay, read [La Paz or Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6], the same as Mountain Standard Time. In winter **Denver and La Paz share the same time**; during US daylight saving time, La Paz is **1 hour behind**." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Denver to Los Cabos?", a: "Southwest and United [^2]." },
			{ q: "How long is the flight from Denver to Los Cabos?", a: "About 3 h 5 min on Southwest [^1]." },
			{ q: "How do I get from Denver to La Paz?", a: "Connect in Mexico City [^3] [^4], or go via Los Cabos and 194 km of road [^5]." },
		],
	},
}
