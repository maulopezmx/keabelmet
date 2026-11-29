import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosLasVegas: BlogPost = {
	id: "vuelos-las-vegas",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/playa-los-viejos-isla-cerralvo-vista-aerea.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-phoenix", "vuelos-los-angeles", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swLAS, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-las-vegas-a-los-cabos-y-la-paz",
		title: "Vuelos de Las Vegas (LAS) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Las Vegas (LAS) a Los Cabos y La Paz: Southwest y escalas",
		description: "Southwest vuela directo de Las Vegas a Los Cabos (948 millas). Aeroméxico, Viva y Volaris vuelan de Las Vegas a Ciudad de México, con conexión a La Paz. Opciones y diferencia de horario.",
		excerpt: "Southwest directo a Los Cabos, o tres aerolíneas mexicanas a Ciudad de México para seguir a La Paz.",
		coverAlt: "Vista aérea de la playa Los Viejos en la Isla Cerralvo",
		answer: "Desde **Las Vegas (LAS, Harry Reid)**, **Southwest** vuela directo a **Los Cabos (SJD)** todo el año [^2]; la ruta es de **948 millas** [^1]. Para llegar a **La Paz**, **Aeroméxico, Viva y Volaris** vuelan de Las Vegas a Ciudad de México [^3] y de ahí Aeroméxico o Volaris a La Paz [^4]. Desde Los Cabos, La Paz está a **194 km** [^5].",
		blocks: [
			{ type: "p", text: "De Las Vegas a Los Cabos hay unos 1,530 km en línea recta: del desierto de Mojave al desierto que se encuentra con el mar." },
			{ type: "h2", text: "Opciones desde LAS" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Las Vegas → Los Cabos (directo)", "Southwest [^1] [^2]"],
				["Las Vegas → Ciudad de México", "Aeroméxico, Viva, Volaris [^3]"],
				["Ciudad de México → La Paz", "Aeroméxico, Volaris [^4]"],
			] },
			{ type: "p", text: "Confirma horario y días de operación en southwest.com antes de comprar [^1]." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^5]. Si es tu primera vez, revisa [los mejores tours en La Paz](/blog/best-tours-in-la-paz-mexico)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur no cambia de horario en verano [^6]: en invierno va **1 hora adelante** de Las Vegas; en el verano de EE. UU., **misma hora**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Las Vegas a Los Cabos?", a: "Sí, con Southwest [^1] [^2]." },
			{ q: "¿Cómo llego de Las Vegas a La Paz?", a: "Con escala en Ciudad de México [^3] [^4], o por Los Cabos y 194 km de carretera [^5]." },
			{ q: "¿Qué distancia hay de Las Vegas a Los Cabos?", a: "948 millas por la ruta de Southwest [^1]." },
		],
	},
	en: {
		slug: "flights-from-las-vegas-to-los-cabos-and-la-paz",
		title: "Flights from Las Vegas (LAS) to Los Cabos and La Paz",
		metaTitle: "Las Vegas (LAS) to Los Cabos & La Paz flights: Southwest and connections",
		description: "Southwest flies nonstop from Las Vegas to Los Cabos (948 miles). Aeroméxico, Viva and Volaris fly Las Vegas–Mexico City, with connections to La Paz. Options and time difference.",
		excerpt: "Southwest nonstop to Los Cabos, or three Mexican airlines to Mexico City and on to La Paz.",
		coverAlt: "Aerial view of Los Viejos beach on Cerralvo Island",
		answer: "From **Las Vegas (LAS, Harry Reid)**, **Southwest** flies nonstop to **Los Cabos (SJD)** year-round [^2]; the route is **948 miles** [^1]. To reach **La Paz**, **Aeroméxico, Viva and Volaris** fly Las Vegas–Mexico City [^3], then Aeroméxico or Volaris on to La Paz [^4]. From Los Cabos, La Paz is **194 km** (120 miles) away [^5].",
		blocks: [
			{ type: "p", text: "Las Vegas to Los Cabos is about 950 miles in a straight line: from the Mojave to the desert that meets the sea." },
			{ type: "h2", text: "Options from LAS" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Las Vegas → Los Cabos (nonstop)", "Southwest [^1] [^2]"],
				["Las Vegas → Mexico City", "Aeroméxico, Viva, Volaris [^3]"],
				["Mexico City → La Paz", "Aeroméxico, Volaris [^4]"],
			] },
			{ type: "p", text: "Confirm the schedule and operating days on southwest.com before you buy [^1]." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]. If it's your first time, see [the best tours in La Paz](/blog/best-tours-in-la-paz-mexico)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur doesn't change its clocks in summer [^6]: in winter it's **1 hour ahead** of Las Vegas; during US daylight saving time, **same time**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Las Vegas to Los Cabos?", a: "Yes, on Southwest [^1] [^2]." },
			{ q: "How do I get from Las Vegas to La Paz?", a: "Connect in Mexico City [^3] [^4], or go via Los Cabos and 194 km of road [^5]." },
			{ q: "How far is Las Vegas from Los Cabos?", a: "948 miles on Southwest's route [^1]." },
		],
	},
}
