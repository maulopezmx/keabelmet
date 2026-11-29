import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosMilan: BlogPost = {
	id: "vuelos-milan",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/marlin-rayado-nadando-sardine-run-bahia-magdalena.webp",
	experiences: ["safari-bahia-magdalena", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-roma", "vuelos-cancun-baja-california-sur", "llegar-la-paz-desde-europa"],
	sources: fuentes(V.wikiCUN, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-milan-a-la-paz-y-los-cabos",
		title: "Vuelos de Milán a La Paz y Los Cabos",
		metaTitle: "Vuelos de Milán a La Paz y Los Cabos: Neos y Aeroméxico (desde 2027)",
		description: "Neos vuela directo de Milán Malpensa (y de Verona) a Cancún, con conexión a Los Cabos. Aeroméxico empieza Milán–Ciudad de México el 28 de marzo de 2027. Opciones para llegar a La Paz.",
		excerpt: "Hoy: Neos a Cancún y conexión a Los Cabos. Desde marzo de 2027: Aeroméxico directo a Ciudad de México.",
		coverAlt: "Marlín rayado nadando durante el Sardine Run en Bahía Magdalena",
		answer: "Desde **Milán Malpensa (MXP)**, **Neos** vuela directo a **Cancún** (también desde **Verona**) [^1], y de ahí **Viva** (o Volaris desde el 1 de diciembre de 2026) vuela a **Los Cabos** [^1]. A partir del **28 de marzo de 2027**, **Aeroméxico** volará de Milán a **Ciudad de México** [^2], con conexión a **La Paz** [^3].",
		blocks: [
			{ type: "p", text: "Milán está a unos 8,770 km en línea recta de Cancún y unos 9,780 km de Ciudad de México. La nueva ruta de Aeroméxico abrirá una conexión directa a la capital con la misma aerolínea hasta La Paz." },
			{ type: "h2", text: "Rutas desde Milán" },
			{ type: "table", head: ["Ruta", "Aerolíneas", "Cuándo"], rows: [
				["Milán / Verona → Cancún", "Neos [^1]", "Hoy"],
				["Cancún → Los Cabos", "Viva; Volaris [^1]", "Volaris desde el 1 de diciembre de 2026"],
				["Milán → Ciudad de México", "Aeroméxico [^2]", "Desde el 28 de marzo de 2027"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]", "Todo el año"],
			] },
			{ type: "p", text: "Mientras empieza la ruta de Aeroméxico, otra forma de llegar a Ciudad de México es con escala en otra ciudad europea, por ejemplo [desde Roma](/blog/flights-from-rome-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si llegas por Cancún a Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^4]. Más sobre esa conexión en [vuelos de Cancún a Baja California Sur](/blog/flights-from-cancun-to-los-cabos-and-la-paz)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]: va **8 horas atrás** de Italia en invierno y **9 horas atrás** en el verano europeo." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Milán a México?", a: "Sí: Neos vuela a Cancún [^1]; Aeroméxico volará a Ciudad de México desde el 28 de marzo de 2027 [^2]." },
			{ q: "¿Cómo llego de Milán a Los Cabos?", a: "Con Neos a Cancún y Viva o Volaris a Los Cabos [^1]." },
			{ q: "¿Cómo llego de Milán a La Paz?", a: "Por Ciudad de México con conexión a La Paz [^2] [^3], o por Cancún y Los Cabos más 194 km de carretera [^1] [^4]." },
		],
	},
	en: {
		slug: "flights-from-milan-to-la-paz-and-los-cabos",
		title: "Flights from Milan to La Paz and Los Cabos",
		metaTitle: "Milan to La Paz & Los Cabos flights: Neos, and Aeroméxico from 2027",
		description: "Neos flies nonstop from Milan Malpensa (and Verona) to Cancún, with connections to Los Cabos. Aeroméxico starts Milan–Mexico City on March 28, 2027. Options for reaching La Paz.",
		excerpt: "Today: Neos to Cancún and on to Los Cabos. From March 2027: Aeroméxico nonstop to Mexico City.",
		coverAlt: "Striped marlin swimming during the Sardine Run in Magdalena Bay",
		answer: "From **Milan Malpensa (MXP)**, **Neos** flies nonstop to **Cancún** (also from **Verona**) [^1], and from there **Viva** (or Volaris from December 1, 2026) flies to **Los Cabos** [^1]. Starting **March 28, 2027**, **Aeroméxico** will fly Milan–**Mexico City** [^2], with connections to **La Paz** [^3].",
		blocks: [
			{ type: "p", text: "Milan is about 8,770 km in a straight line from Cancún and about 9,780 km from Mexico City. Aeroméxico's new route will open a nonstop to the capital with one airline all the way to La Paz." },
			{ type: "h2", text: "Routes from Milan" },
			{ type: "table", head: ["Route", "Airlines", "When"], rows: [
				["Milan / Verona → Cancún", "Neos [^1]", "Now"],
				["Cancún → Los Cabos", "Viva; Volaris [^1]", "Volaris from December 1, 2026"],
				["Milan → Mexico City", "Aeroméxico [^2]", "From March 28, 2027"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]", "Year-round"],
			] },
			{ type: "p", text: "Until Aeroméxico's route starts, another way to Mexico City is connecting through another European city, for example [from Rome](/blog/flights-from-rome-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you reach Los Cabos via Cancún, La Paz is about **194 km** away, roughly 2 h 40 min by car [^4]. More on that connection in [flights from Cancún to Baja California Sur](/blog/flights-from-cancun-to-los-cabos-and-la-paz)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]: it's **8 hours behind** Italy in winter and **9 hours behind** in the European summer." },
		],
		faq: [
			{ q: "Are there nonstop flights from Milan to Mexico?", a: "Yes: Neos flies to Cancún [^1]; Aeroméxico will fly to Mexico City from March 28, 2027 [^2]." },
			{ q: "How do I get from Milan to Los Cabos?", a: "Neos to Cancún, then Viva or Volaris to Los Cabos [^1]." },
			{ q: "How do I get from Milan to La Paz?", a: "Via Mexico City with a connection to La Paz [^2] [^3], or via Cancún and Los Cabos plus 194 km of road [^1] [^4]." },
		],
	},
}
