import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosRoma: BlogPost = {
	id: "vuelos-roma",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/lobos-marinos-de-california-bajo-el-agua.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-milan", "vuelos-ciudad-de-mexico", "llegar-la-paz-desde-europa"],
	sources: fuentes(V.wikiMEX, V.wikiCUN, V.wikiLAP, V.wikiSJD, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-roma-a-la-paz-y-los-cabos",
		title: "Vuelos de Roma a La Paz y Los Cabos",
		metaTitle: "Vuelos de Roma a La Paz y Los Cabos: Aeroméxico y Neos",
		description: "Aeroméxico vuela directo de Roma Fiumicino a Ciudad de México, con conexión a La Paz; Neos vuela de Roma a Cancún. Cómo llegar a Baja California Sur desde Italia.",
		excerpt: "Aeroméxico Roma–Ciudad de México y de ahí a La Paz, o Neos a Cancún y Viva a Los Cabos.",
		coverAlt: "Lobos marinos de California nadando bajo el agua",
		answer: "No hay vuelo directo de **Roma (FCO)** a Baja California Sur. **Aeroméxico** vuela directo de Fiumicino a **Ciudad de México** [^1], y de ahí Aeroméxico o Volaris vuelan a **La Paz** [^3]. Otra opción: **Neos** de Roma a **Cancún** [^2] y **Viva** (o Volaris desde el 1 de diciembre de 2026) a **Los Cabos** [^2].",
		blocks: [
			{ type: "p", text: "Roma está a unos 10,220 km en línea recta de Ciudad de México. Con Aeroméxico puedes hacer todo el viaje hasta La Paz con la misma aerolínea." },
			{ type: "h2", text: "Rutas desde Roma" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Roma → Ciudad de México", "Aeroméxico [^1]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Ciudad de México → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Roma → Cancún", "Neos [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris desde el 1 de diciembre de 2026 [^2]"],
			] },
			{ type: "p", text: "Si vives en el norte de Italia, compara con [los vuelos desde Milán](/blog/flights-from-milan-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si aterrizas en Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^5]. Revisa los [requisitos para entrar a México](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: va **8 horas atrás** de Italia en invierno y **9 horas atrás** en el verano europeo." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Roma a México?", a: "Sí: Aeroméxico a Ciudad de México [^1] y Neos a Cancún [^2]." },
			{ q: "¿Cómo llego de Roma a La Paz?", a: "Con Aeroméxico a Ciudad de México [^1] y de ahí a La Paz [^3]." },
			{ q: "¿Qué diferencia de horario hay entre Italia y La Paz?", a: "8 horas en invierno y 9 en el verano europeo [^6]." },
		],
	},
	en: {
		slug: "flights-from-rome-to-la-paz-and-los-cabos",
		title: "Flights from Rome to La Paz and Los Cabos",
		metaTitle: "Rome to La Paz & Los Cabos flights: Aeroméxico and Neos",
		description: "Aeroméxico flies nonstop from Rome Fiumicino to Mexico City, with connections to La Paz; Neos flies Rome–Cancún. How to reach Baja California Sur from Italy.",
		excerpt: "Aeroméxico Rome–Mexico City and on to La Paz, or Neos to Cancún and Viva to Los Cabos.",
		coverAlt: "California sea lions swimming underwater",
		answer: "There's no nonstop from **Rome (FCO)** to Baja California Sur. **Aeroméxico** flies nonstop from Fiumicino to **Mexico City** [^1], and Aeroméxico or Volaris fly on to **La Paz** [^3]. Another option: **Neos** from Rome to **Cancún** [^2], then **Viva** (or Volaris from December 1, 2026) to **Los Cabos** [^2].",
		blocks: [
			{ type: "p", text: "Rome is about 10,220 km in a straight line from Mexico City. With Aeroméxico you can fly the whole way to La Paz on one airline." },
			{ type: "h2", text: "Routes from Rome" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Rome → Mexico City", "Aeroméxico [^1]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Mexico City → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Rome → Cancún", "Neos [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris from December 1, 2026 [^2]"],
			] },
			{ type: "p", text: "If you live in northern Italy, compare [flights from Milan](/blog/flights-from-milan-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you land in Los Cabos, La Paz is about **194 km** away, roughly 2 h 40 min by car [^5]. Check the [Mexico entry requirements](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: it's **8 hours behind** Italy in winter and **9 hours behind** in the European summer." },
		],
		faq: [
			{ q: "Are there nonstop flights from Rome to Mexico?", a: "Yes: Aeroméxico to Mexico City [^1] and Neos to Cancún [^2]." },
			{ q: "How do I get from Rome to La Paz?", a: "Aeroméxico to Mexico City [^1], then on to La Paz [^3]." },
			{ q: "What's the time difference between Italy and La Paz?", a: "8 hours in winter and 9 in the European summer [^6]." },
		],
	},
}
