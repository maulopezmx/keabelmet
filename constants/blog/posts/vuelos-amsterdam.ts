import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosAmsterdam: BlogPost = {
	id: "vuelos-amsterdam",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/apneista-nadando-bajo-manta-gigante.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-paris", "vuelos-londres", "llegar-la-paz-desde-europa"],
	sources: fuentes(V.wikiMEX, V.wikiCUN, V.wikiLAP, V.wikiSJD, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-amsterdam-a-la-paz-y-los-cabos",
		title: "Vuelos de Ámsterdam a La Paz y Los Cabos",
		metaTitle: "Vuelos de Ámsterdam a La Paz y Los Cabos: KLM, Aeroméxico y TUI",
		description: "KLM y Aeroméxico vuelan directo de Ámsterdam a Ciudad de México, con conexión a La Paz. A Cancún vuelan TUI fly y, por temporada, KLM. Opciones desde los Países Bajos.",
		excerpt: "KLM o Aeroméxico a Ciudad de México y de ahí a La Paz, o TUI y KLM a Cancún.",
		coverAlt: "Apneísta nadando bajo una manta gigante",
		answer: "No hay vuelo directo de **Ámsterdam (AMS)** a Baja California Sur. **KLM y Aeroméxico** vuelan directo a **Ciudad de México** [^1], y de ahí Aeroméxico o Volaris vuelan a **La Paz** [^3]. A **Cancún** vuelan **TUI fly Netherlands** y, por temporada, **KLM** [^2], con conexión a **Los Cabos** en Viva (o Volaris desde el 1 de diciembre de 2026) [^2].",
		blocks: [
			{ type: "p", text: "Ámsterdam está a unos 9,200 km en línea recta de Ciudad de México y unos 8,280 km de Cancún. Schiphol también es punto de conexión para viajeros de Bélgica y el norte de Alemania." },
			{ type: "h2", text: "Rutas desde Ámsterdam" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Ámsterdam → Ciudad de México", "Aeroméxico, KLM [^1]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Ciudad de México → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Ámsterdam → Cancún", "TUI fly Netherlands; KLM por temporada [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris desde el 1 de diciembre de 2026 [^2]"],
			] },
			{ type: "p", text: "KLM y Aeroméxico son socios, así que puedes comprar Ámsterdam–Ciudad de México–La Paz en un solo boleto. Confirma que el equipaje vaya documentado hasta La Paz." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si aterrizas en Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^5]. Revisa los [requisitos para entrar a México](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: va **8 horas atrás** de los Países Bajos en invierno y **9 horas atrás** en el verano europeo." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Ámsterdam a México?", a: "Sí: KLM y Aeroméxico a Ciudad de México [^1], y TUI fly y KLM (por temporada) a Cancún [^2]." },
			{ q: "¿Cómo llego de Ámsterdam a La Paz?", a: "A Ciudad de México [^1] y de ahí a La Paz con Aeroméxico o Volaris [^3]." },
			{ q: "¿Qué diferencia de horario hay entre los Países Bajos y La Paz?", a: "8 horas en invierno y 9 en el verano europeo [^6]." },
		],
	},
	en: {
		slug: "flights-from-amsterdam-to-la-paz-and-los-cabos",
		title: "Flights from Amsterdam to La Paz and Los Cabos",
		metaTitle: "Amsterdam to La Paz & Los Cabos flights: KLM, Aeroméxico and TUI",
		description: "KLM and Aeroméxico fly nonstop from Amsterdam to Mexico City, with connections to La Paz. TUI fly and, seasonally, KLM fly to Cancún. Options from the Netherlands.",
		excerpt: "KLM or Aeroméxico to Mexico City and on to La Paz, or TUI and KLM to Cancún.",
		coverAlt: "Freediver swimming beneath a giant manta ray",
		answer: "There's no nonstop from **Amsterdam (AMS)** to Baja California Sur. **KLM and Aeroméxico** fly nonstop to **Mexico City** [^1], and Aeroméxico or Volaris fly on to **La Paz** [^3]. To **Cancún** there's **TUI fly Netherlands** and, seasonally, **KLM** [^2], connecting to **Los Cabos** on Viva (or Volaris from December 1, 2026) [^2].",
		blocks: [
			{ type: "p", text: "Amsterdam is about 9,200 km in a straight line from Mexico City and about 8,280 km from Cancún. Schiphol is also a handy gateway for travelers from Belgium and northern Germany." },
			{ type: "h2", text: "Routes from Amsterdam" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Amsterdam → Mexico City", "Aeroméxico, KLM [^1]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Mexico City → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Amsterdam → Cancún", "TUI fly Netherlands; KLM seasonally [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris from December 1, 2026 [^2]"],
			] },
			{ type: "p", text: "KLM and Aeroméxico are partners, so you can book Amsterdam–Mexico City–La Paz on one ticket. Confirm your bags are checked through to La Paz." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you land in Los Cabos, La Paz is about **194 km** away, roughly 2 h 40 min by car [^5]. Check the [Mexico entry requirements](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: it's **8 hours behind** the Netherlands in winter and **9 hours behind** in the European summer." },
		],
		faq: [
			{ q: "Are there nonstop flights from Amsterdam to Mexico?", a: "Yes: KLM and Aeroméxico to Mexico City [^1], and TUI fly and KLM (seasonal) to Cancún [^2]." },
			{ q: "How do I get from Amsterdam to La Paz?", a: "Fly to Mexico City [^1], then Aeroméxico or Volaris to La Paz [^3]." },
			{ q: "What's the time difference between the Netherlands and La Paz?", a: "8 hours in winter and 9 in the European summer [^6]." },
		],
	},
}
