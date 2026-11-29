import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosNuevaYork: BlogPost = {
	id: "vuelos-nueva-york",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/manta-gigante-nadando-con-remoras.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-atlanta", "vuelos-chicago", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-nueva-york-a-los-cabos-y-la-paz",
		title: "Vuelos de Nueva York (JFK y Newark) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Nueva York (JFK y Newark) a Los Cabos y La Paz",
		description: "JetBlue vuela directo de JFK a Los Cabos todo el año y Delta por temporada; United, desde Newark. Para La Paz, conecta en Ciudad de México con Aeroméxico, que vuela desde JFK y Newark.",
		excerpt: "JetBlue y Delta desde JFK, United desde Newark. Y cómo llegar a La Paz con una sola escala.",
		coverAlt: "Manta gigante nadando con rémoras",
		answer: "Desde **Nueva York** hay directo a **Los Cabos (SJD)** desde dos aeropuertos: **JetBlue** (todo el año) y **Delta** (por temporada) desde **JFK**, y **United** desde **Newark (EWR)** [^1]. Para **La Paz**, vuela a **Ciudad de México** —Aeroméxico desde JFK y Newark; American, Delta y Viva desde JFK; United desde Newark [^2]— y conecta a La Paz con Aeroméxico o Volaris [^3].",
		blocks: [
			{ type: "p", text: "Nueva York está a unos 3,870 km en línea recta de Los Cabos, la ruta directa más larga desde EE. UU. a la Baja Sur. Confirma el tiempo de vuelo con la aerolínea al comprar." },
			{ type: "h2", text: "JFK o Newark" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos", "A Ciudad de México"], rows: [
				["JFK", "JetBlue; Delta por temporada [^1]", "Aeroméxico, American, Delta, Viva [^2]"],
				["Newark (EWR)", "United [^1]", "Aeroméxico, United [^2]"],
			] },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^4]. Después de un vuelo largo, considera dormir la primera noche en La Paz y empezar los tours al día siguiente: lee [cómo llegar a La Paz y moverse](/blog/how-to-get-to-la-paz-and-get-around)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]: en invierno va **2 horas atrás** de Nueva York y en el verano de EE. UU., **3 horas atrás**. Volando al oeste ganas horas: llegas con la tarde por delante." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Nueva York a Los Cabos?", a: "JetBlue y Delta (por temporada) desde JFK, y United desde Newark [^1]." },
			{ q: "¿Hay vuelos directos de Nueva York a La Paz?", a: "No. Se conecta en Ciudad de México [^2] [^3] o se llega por Los Cabos y 194 km de carretera [^4]." },
			{ q: "¿Qué diferencia de horario hay entre Nueva York y La Paz?", a: "La Paz va 2 horas atrás en invierno y 3 horas atrás en el verano de EE. UU. [^5]." },
		],
	},
	en: {
		slug: "flights-from-new-york-to-los-cabos-and-la-paz",
		title: "Flights from New York (JFK and Newark) to Los Cabos and La Paz",
		metaTitle: "New York (JFK & Newark) to Los Cabos and La Paz flights",
		description: "JetBlue flies nonstop JFK–Los Cabos year-round and Delta seasonally; United flies from Newark. For La Paz, connect in Mexico City on Aeroméxico, which flies from both JFK and Newark.",
		excerpt: "JetBlue and Delta from JFK, United from Newark. And how to reach La Paz with one connection.",
		coverAlt: "Giant manta ray swimming with remoras",
		answer: "**New York** has nonstops to **Los Cabos (SJD)** from two airports: **JetBlue** (year-round) and **Delta** (seasonal) from **JFK**, and **United** from **Newark (EWR)** [^1]. For **La Paz**, fly to **Mexico City** —Aeroméxico from JFK and Newark; American, Delta and Viva from JFK; United from Newark [^2]— and connect to La Paz on Aeroméxico or Volaris [^3].",
		blocks: [
			{ type: "p", text: "New York is about 2,400 miles in a straight line from Los Cabos, the longest US nonstop into southern Baja. Check the flight time with your airline when you book." },
			{ type: "h2", text: "JFK or Newark" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos", "To Mexico City"], rows: [
				["JFK", "JetBlue; Delta seasonally [^1]", "Aeroméxico, American, Delta, Viva [^2]"],
				["Newark (EWR)", "United [^1]", "Aeroméxico, United [^2]"],
			] },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^4]. After a long flight, consider sleeping the first night in La Paz and starting tours the next day: read [how to get to La Paz and get around](/blog/how-to-get-to-la-paz-and-get-around)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]: in winter it's **2 hours behind** New York and during US daylight saving time, **3 hours behind**. Flying west you gain hours, so you land with the afternoon ahead of you." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from New York to Los Cabos?", a: "JetBlue and Delta (seasonal) from JFK, and United from Newark [^1]." },
			{ q: "Are there nonstop flights from New York to La Paz?", a: "No. Connect in Mexico City [^2] [^3] or go via Los Cabos and 194 km of road [^4]." },
			{ q: "What's the time difference between New York and La Paz?", a: "La Paz is 2 hours behind in winter and 3 hours behind during US daylight saving time [^5]." },
		],
	},
}
