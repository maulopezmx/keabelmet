import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosOakland: BlogPost = {
	id: "vuelos-oakland",
	category: "planea",
	date: "2026-11-28",
	cover: "/snorkeling-crystal-clear-water.jpg",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-san-francisco", "vuelos-san-jose-california", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swOAK, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-oakland-a-los-cabos-y-la-paz",
		title: "Vuelos de Oakland (OAK) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Oakland (OAK) a Los Cabos y La Paz: Southwest y Volaris",
		description: "Southwest vuela de Oakland a Los Cabos por temporada (1,248 millas). Volaris vuela de Oakland a Ciudad de México, con conexión a La Paz. Qué opción conviene según la fecha.",
		excerpt: "Desde Oakland: Southwest directo a Los Cabos en temporada, o Volaris a Ciudad de México y de ahí a La Paz.",
		coverAlt: "Persona haciendo snorkel en agua cristalina de Baja California Sur",
		answer: "Desde **Oakland (OAK)**, **Southwest** vuela directo a **Los Cabos (SJD)** **por temporada** [^2]; la ruta es de **1,248 millas** [^1]. Todo el año, **Volaris** vuela de Oakland a **Ciudad de México** [^3], y de ahí Volaris y Aeroméxico vuelan a **La Paz** [^4].",
		blocks: [
			{ type: "p", text: "Oakland es buena opción si vives en el East Bay, pero el vuelo directo a Los Cabos no opera todo el año. Fuera de temporada, la conexión por Ciudad de México te deja directo en La Paz." },
			{ type: "h2", text: "Opciones desde OAK" },
			{ type: "table", head: ["Ruta", "Aerolínea", "Cuándo"], rows: [
				["Oakland → Los Cabos (directo)", "Southwest [^1] [^2]", "Por temporada [^2]"],
				["Oakland → Ciudad de México → La Paz", "Volaris [^3]; luego Volaris o Aeroméxico [^4]", "Todo el año"],
			] },
			{ type: "p", text: "Revisa en southwest.com si tu fecha tiene vuelo directo; la página de la ruta indica la distancia y los vuelos de la semana [^1]." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si llegas a Los Cabos, del aeropuerto a La Paz hay unos **194 km**, cerca de 2 h 40 min en auto [^5]." },
			{ type: "p", text: "Compara también [los vuelos desde San Francisco](/blog/flights-from-san-francisco-to-los-cabos-and-la-paz), con directos de Alaska y United." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur no cambia de horario en verano [^6]: en invierno va una hora adelante de Oakland; en el verano de EE. UU., misma hora." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Oakland a Los Cabos?", a: "Sí, con Southwest, pero solo por temporada [^2]." },
			{ q: "¿Cómo llego de Oakland a La Paz?", a: "Con Volaris a Ciudad de México [^3] y de ahí a La Paz con Volaris o Aeroméxico [^4], o por Los Cabos y 194 km de carretera [^5]." },
			{ q: "¿Qué distancia hay de Oakland a Los Cabos?", a: "1,248 millas, según Southwest [^1]." },
		],
	},
	en: {
		slug: "flights-from-oakland-to-los-cabos-and-la-paz",
		title: "Flights from Oakland (OAK) to Los Cabos and La Paz",
		metaTitle: "Oakland (OAK) to Los Cabos & La Paz flights: Southwest and Volaris",
		description: "Southwest flies Oakland–Los Cabos seasonally (1,248 miles). Volaris flies Oakland–Mexico City, with connections to La Paz. Which option fits your dates.",
		excerpt: "From Oakland: Southwest nonstop to Los Cabos in season, or Volaris to Mexico City and on to La Paz.",
		coverAlt: "Person snorkeling in crystal-clear water in Baja California Sur",
		answer: "From **Oakland (OAK)**, **Southwest** flies nonstop to **Los Cabos (SJD)** **seasonally** [^2]; the route is **1,248 miles** [^1]. Year-round, **Volaris** flies from Oakland to **Mexico City** [^3], and from there Volaris and Aeroméxico fly to **La Paz** [^4].",
		blocks: [
			{ type: "p", text: "Oakland is a good option if you live in the East Bay, but the Los Cabos nonstop doesn't run all year. Out of season, the Mexico City connection lands you right in La Paz." },
			{ type: "h2", text: "Options from OAK" },
			{ type: "table", head: ["Route", "Airline", "When"], rows: [
				["Oakland → Los Cabos (nonstop)", "Southwest [^1] [^2]", "Seasonal [^2]"],
				["Oakland → Mexico City → La Paz", "Volaris [^3]; then Volaris or Aeroméxico [^4]", "Year-round"],
			] },
			{ type: "p", text: "Check southwest.com for nonstops on your dates; the route page shows the distance and the week's flights [^1]." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you land in Los Cabos, it's about **194 km** (120 miles) from the airport to La Paz, roughly 2 h 40 min by car [^5]." },
			{ type: "p", text: "Also compare [flights from San Francisco](/blog/flights-from-san-francisco-to-los-cabos-and-la-paz), with nonstops on Alaska and United." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur doesn't change its clocks in summer [^6]: in winter it's one hour ahead of Oakland; during US daylight saving time, same time." },
		],
		faq: [
			{ q: "Are there nonstop flights from Oakland to Los Cabos?", a: "Yes, on Southwest, but only seasonally [^2]." },
			{ q: "How do I get from Oakland to La Paz?", a: "Volaris to Mexico City [^3] and on to La Paz on Volaris or Aeroméxico [^4], or via Los Cabos and 194 km of road [^5]." },
			{ q: "How far is Oakland from Los Cabos?", a: "1,248 miles, according to Southwest [^1]." },
		],
	},
}
