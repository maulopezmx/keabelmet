import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosParis: BlogPost = {
	id: "vuelos-paris",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/tortuga-marina-nadando-en-aguas-azules-la-ventana.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-londres", "vuelos-amsterdam", "llegar-la-paz-desde-europa"],
	sources: fuentes(V.wikiMEX, V.wikiCUN, V.wikiLAP, V.wikiSJD, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-paris-a-la-paz-y-los-cabos",
		title: "Vuelos de París a La Paz y Los Cabos",
		metaTitle: "Vuelos de París a La Paz y Los Cabos: Air France, Aeroméxico y Air Caraïbes",
		description: "Air France y Aeroméxico vuelan directo de París-Charles de Gaulle a Ciudad de México, con conexión a La Paz. A Cancún vuelan Air France (CDG) y Air Caraïbes (Orly).",
		excerpt: "Air France o Aeroméxico a Ciudad de México y de ahí a La Paz, o Air France y Air Caraïbes a Cancún.",
		coverAlt: "Tortuga marina nadando en aguas azules en La Ventana",
		answer: "No hay vuelo directo de **París** a Baja California Sur. **Air France y Aeroméxico** vuelan directo de **Charles de Gaulle (CDG) a Ciudad de México** [^1], y de ahí Aeroméxico o Volaris vuelan a **La Paz** [^3]. A **Cancún** vuelan **Air France** desde CDG y **Air Caraïbes** desde **Orly** [^2], con conexión a **Los Cabos** en Viva (o Volaris desde el 1 de diciembre de 2026) [^2].",
		blocks: [
			{ type: "p", text: "París está a unos 9,200 km en línea recta de Ciudad de México y unos 8,220 km de Cancún." },
			{ type: "h2", text: "Rutas desde París" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["París CDG → Ciudad de México", "Aeroméxico, Air France [^1]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Ciudad de México → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["París → Cancún", "Air France (CDG), Air Caraïbes (Orly) [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris desde el 1 de diciembre de 2026 [^2]"],
			] },
			{ type: "p", text: "Air France y Aeroméxico son socios, así que puedes comprar París–Ciudad de México–La Paz en un solo boleto. Confirma que el equipaje vaya documentado hasta La Paz." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si aterrizas en Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^5]. Revisa los [requisitos para entrar a México](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: va **8 horas atrás** de Francia en invierno y **9 horas atrás** en el verano europeo." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de París a México?", a: "Sí: Air France y Aeroméxico a Ciudad de México [^1], y Air France y Air Caraïbes a Cancún [^2]." },
			{ q: "¿Cómo llego de París a La Paz?", a: "A Ciudad de México [^1] y de ahí a La Paz con Aeroméxico o Volaris [^3]." },
			{ q: "¿Qué diferencia de horario hay entre Francia y La Paz?", a: "8 horas en invierno y 9 en el verano europeo [^6]." },
		],
	},
	en: {
		slug: "flights-from-paris-to-la-paz-and-los-cabos",
		title: "Flights from Paris to La Paz and Los Cabos",
		metaTitle: "Paris to La Paz & Los Cabos: Air France, Aeroméxico and Air Caraïbes",
		description: "Air France and Aeroméxico fly nonstop from Paris-Charles de Gaulle to Mexico City, with connections to La Paz. Air France (CDG) and Air Caraïbes (Orly) fly to Cancún.",
		excerpt: "Air France or Aeroméxico to Mexico City and on to La Paz, or Air France and Air Caraïbes to Cancún.",
		coverAlt: "Sea turtle swimming in blue water at La Ventana",
		answer: "There's no nonstop from **Paris** to Baja California Sur. **Air France and Aeroméxico** fly nonstop from **Charles de Gaulle (CDG) to Mexico City** [^1], and Aeroméxico or Volaris fly on to **La Paz** [^3]. To **Cancún** there's **Air France** from CDG and **Air Caraïbes** from **Orly** [^2], connecting to **Los Cabos** on Viva (or Volaris from December 1, 2026) [^2].",
		blocks: [
			{ type: "p", text: "Paris is about 9,200 km in a straight line from Mexico City and about 8,220 km from Cancún." },
			{ type: "h2", text: "Routes from Paris" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Paris CDG → Mexico City", "Aeroméxico, Air France [^1]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Mexico City → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Paris → Cancún", "Air France (CDG), Air Caraïbes (Orly) [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris from December 1, 2026 [^2]"],
			] },
			{ type: "p", text: "Air France and Aeroméxico are partners, so you can book Paris–Mexico City–La Paz on one ticket. Confirm your bags are checked through to La Paz." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you land in Los Cabos, La Paz is about **194 km** away, roughly 2 h 40 min by car [^5]. Check the [Mexico entry requirements](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: it's **8 hours behind** France in winter and **9 hours behind** in the European summer." },
		],
		faq: [
			{ q: "Are there nonstop flights from Paris to Mexico?", a: "Yes: Air France and Aeroméxico to Mexico City [^1], and Air France and Air Caraïbes to Cancún [^2]." },
			{ q: "How do I get from Paris to La Paz?", a: "Fly to Mexico City [^1], then Aeroméxico or Volaris to La Paz [^3]." },
			{ q: "What's the time difference between France and La Paz?", a: "8 hours in winter and 9 in the European summer [^6]." },
		],
	},
}
