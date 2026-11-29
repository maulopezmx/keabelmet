import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosAustin: BlogPost = {
	id: "vuelos-austin",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/pelicano-pardo-sobre-roca-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-houston", "vuelos-dallas", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swAUS, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-austin-a-los-cabos-y-la-paz",
		title: "Vuelos de Austin (AUS) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Austin (AUS) a Los Cabos y La Paz: American, Delta y Southwest",
		description: "American vuela directo de Austin a Los Cabos todo el año; Delta y Southwest, por temporada. Con Southwest son unas 2 h 40 min. Aeroméxico vuela de Austin a Ciudad de México, con conexión a La Paz.",
		excerpt: "Tres aerolíneas con directo a Los Cabos (dos por temporada) y Aeroméxico a Ciudad de México para seguir a La Paz.",
		coverAlt: "Pelícano pardo posado sobre una roca en Baja California Sur",
		answer: "Desde **Austin (AUS)**, **American** vuela directo a **Los Cabos (SJD)** todo el año, y **Delta y Southwest** por temporada [^2]. El de Southwest dura unas **2 h 40 min** (888 millas); en este momento su página muestra **un vuelo los sábados y domingos** [^1]. Para **La Paz**, Aeroméxico vuela de Austin a Ciudad de México [^3] y de ahí a La Paz [^4], o manejas **194 km** desde Los Cabos [^5].",
		blocks: [
			{ type: "p", text: "Austin está a unos 1,430 km en línea recta de Los Cabos. El directo de American es la opción fija; los de Delta y Southwest se suman en temporada." },
			{ type: "h2", text: "Vuelos desde AUS" },
			{ type: "table", head: ["Aerolínea", "Destino", "Cuándo"], rows: [
				["American Airlines", "Los Cabos", "Todo el año [^2]"],
				["Delta Air Lines", "Los Cabos", "Por temporada [^2]"],
				["Southwest", "Los Cabos (≈ 2 h 40 min)", "Por temporada; fines de semana [^1] [^2]"],
				["Aeroméxico y Aeroméxico Connect", "Ciudad de México, para conectar a La Paz", "[^3] [^4]"],
			] },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^5]. Si vienes en invierno, combina el [tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) con las ballenas jorobadas del [safari de La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: en invierno va **1 hora atrás** de Austin y en el verano de EE. UU., **2 horas atrás**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Austin a Los Cabos?", a: "Sí. American todo el año; Delta y Southwest por temporada [^2]." },
			{ q: "¿Cuánto dura el vuelo de Austin a Los Cabos?", a: "Unas 2 h 40 min con Southwest [^1]." },
			{ q: "¿Cómo llego de Austin a La Paz?", a: "Con Aeroméxico por Ciudad de México [^3] [^4], o por Los Cabos y 194 km de carretera [^5]." },
		],
	},
	en: {
		slug: "flights-from-austin-to-los-cabos-and-la-paz",
		title: "Flights from Austin (AUS) to Los Cabos and La Paz",
		metaTitle: "Austin (AUS) to Los Cabos & La Paz flights: American, Delta and Southwest",
		description: "American flies nonstop from Austin to Los Cabos year-round; Delta and Southwest seasonally. On Southwest it's about 2 h 40 min. Aeroméxico flies Austin–Mexico City, with connections to La Paz.",
		excerpt: "Three airlines with Los Cabos nonstops (two seasonal) and Aeroméxico to Mexico City for the hop to La Paz.",
		coverAlt: "Brown pelican perched on a rock in Baja California Sur",
		answer: "From **Austin (AUS)**, **American** flies nonstop to **Los Cabos (SJD)** year-round, and **Delta and Southwest** seasonally [^2]. Southwest's takes about **2 h 40 min** (888 miles); right now its page shows **one flight on Saturdays and Sundays** [^1]. For **La Paz**, Aeroméxico flies Austin–Mexico City [^3] and on to La Paz [^4], or drive **194 km** (120 miles) from Los Cabos [^5].",
		blocks: [
			{ type: "p", text: "Austin is about 890 miles in a straight line from Los Cabos. American's nonstop is the year-round option; Delta and Southwest add flights in season." },
			{ type: "h2", text: "Flights from AUS" },
			{ type: "table", head: ["Airline", "Destination", "When"], rows: [
				["American Airlines", "Los Cabos", "Year-round [^2]"],
				["Delta Air Lines", "Los Cabos", "Seasonal [^2]"],
				["Southwest", "Los Cabos (≈ 2 h 40 min)", "Seasonal; weekends [^1] [^2]"],
				["Aeroméxico and Aeroméxico Connect", "Mexico City, to connect to La Paz", "[^3] [^4]"],
			] },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]. If you come in winter, pair the [whale shark](/blog/whale-shark-tour-la-paz-price-and-schedule) with the humpbacks on the [La Ventana safari](/blog/things-to-do-in-la-ventana-besides-kiteboarding)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: in winter it's **1 hour behind** Austin and during US daylight saving time, **2 hours behind**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Austin to Los Cabos?", a: "Yes. American year-round; Delta and Southwest seasonally [^2]." },
			{ q: "How long is the flight from Austin to Los Cabos?", a: "About 2 h 40 min on Southwest [^1]." },
			{ q: "How do I get from Austin to La Paz?", a: "Aeroméxico via Mexico City [^3] [^4], or via Los Cabos and 194 km of road [^5]." },
		],
	},
}
