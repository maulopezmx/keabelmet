import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosSaltLakeCity: BlogPost = {
	id: "vuelos-salt-lake-city",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/tursiones-sobre-fondo-de-arena-safari-la-ventana.webp",
	experiences: ["safari-la-ventana", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-denver", "vuelos-phoenix", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-salt-lake-city-a-los-cabos-y-la-paz",
		title: "Vuelos de Salt Lake City (SLC) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Salt Lake City (SLC) a Los Cabos y La Paz: Delta",
		description: "Delta vuela directo de Salt Lake City a Los Cabos todo el año, y también de SLC a Ciudad de México, con conexión a La Paz. Opciones y diferencia de horario.",
		excerpt: "Delta tiene directo de SLC a Los Cabos y a Ciudad de México. Cómo seguir a La Paz desde Utah.",
		coverAlt: "Tursiones nadando sobre fondo de arena en el safari de La Ventana",
		answer: "Desde **Salt Lake City (SLC)**, **Delta** vuela directo a **Los Cabos (SJD)** todo el año [^1]. Delta también vuela de SLC a **Ciudad de México** [^2], donde conectas a **La Paz** con Aeroméxico o Volaris [^3]. Desde Los Cabos, La Paz está a **194 km** por carretera [^4].",
		blocks: [
			{ type: "p", text: "SLC es hub de Delta, y Los Cabos está a unos 1,970 km en línea recta. Si vives en Utah, Idaho o Montana, es probablemente tu mejor conexión a la Baja Sur." },
			{ type: "h2", text: "Vuelos desde SLC" },
			{ type: "table", head: ["Ruta", "Aerolínea"], rows: [
				["Salt Lake City → Los Cabos (directo)", "Delta [^1]"],
				["Salt Lake City → Ciudad de México", "Delta [^2]"],
				["Ciudad de México → La Paz", "Aeroméxico, Volaris [^3]"],
			] },
			{ type: "p", text: "Delta y Aeroméxico son socios, así que suele haber boletos combinados SLC–Ciudad de México–La Paz. Confirma en el momento de comprar que el equipaje vaya documentado hasta La Paz." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^4]. Si vas a manejar, lee la guía para [rentar auto en Baja California Sur](/blog/renting-a-car-and-driving-in-baja-california-sur)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]. En invierno **Salt Lake City y La Paz tienen la misma hora**; en el verano de EE. UU., La Paz va **1 hora atrás**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Salt Lake City a Los Cabos?", a: "Sí, con Delta [^1]." },
			{ q: "¿Cómo llego de Salt Lake City a La Paz?", a: "Con Delta a Ciudad de México [^2] y de ahí a La Paz [^3], o por Los Cabos y 194 km de carretera [^4]." },
			{ q: "¿Hay diferencia de horario entre Utah y La Paz?", a: "En invierno no; en el verano de EE. UU., La Paz va una hora atrás [^5]." },
		],
	},
	en: {
		slug: "flights-from-salt-lake-city-to-los-cabos-and-la-paz",
		title: "Flights from Salt Lake City (SLC) to Los Cabos and La Paz",
		metaTitle: "Salt Lake City (SLC) to Los Cabos & La Paz flights: Delta",
		description: "Delta flies nonstop from Salt Lake City to Los Cabos year-round, and also SLC–Mexico City, with connections to La Paz. Options and time difference.",
		excerpt: "Delta flies SLC nonstop to Los Cabos and to Mexico City. How to reach La Paz from Utah.",
		coverAlt: "Bottlenose dolphins swimming over sand on the La Ventana safari",
		answer: "From **Salt Lake City (SLC)**, **Delta** flies nonstop to **Los Cabos (SJD)** year-round [^1]. Delta also flies SLC to **Mexico City** [^2], where you connect to **La Paz** on Aeroméxico or Volaris [^3]. From Los Cabos, La Paz is **194 km** (120 miles) by road [^4].",
		blocks: [
			{ type: "p", text: "SLC is a Delta hub, and Los Cabos is about 1,225 miles in a straight line. If you live in Utah, Idaho or Montana, it's probably your best link to southern Baja." },
			{ type: "h2", text: "Flights from SLC" },
			{ type: "table", head: ["Route", "Airline"], rows: [
				["Salt Lake City → Los Cabos (nonstop)", "Delta [^1]"],
				["Salt Lake City → Mexico City", "Delta [^2]"],
				["Mexico City → La Paz", "Aeroméxico, Volaris [^3]"],
			] },
			{ type: "p", text: "Delta and Aeroméxico are partners, so SLC–Mexico City–La Paz is often sold as one ticket. When you buy, confirm your bags are checked through to La Paz." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^4]. If you'll drive, read the guide to [renting a car in Baja California Sur](/blog/renting-a-car-and-driving-in-baja-california-sur)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]. In winter **Salt Lake City and La Paz share the same time**; during US daylight saving time, La Paz is **1 hour behind**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Salt Lake City to Los Cabos?", a: "Yes, on Delta [^1]." },
			{ q: "How do I get from Salt Lake City to La Paz?", a: "Delta to Mexico City [^2] and on to La Paz [^3], or via Los Cabos and 194 km of road [^4]." },
			{ q: "Is there a time difference between Utah and La Paz?", a: "Not in winter; during US daylight saving time, La Paz is one hour behind [^5]." },
		],
	},
}
