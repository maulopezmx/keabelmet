import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosBarcelona: BlogPost = {
	id: "vuelos-barcelona",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/tres-tursiones-nadando-bajo-el-agua-la-ventana.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-madrid", "vuelos-ciudad-de-mexico", "llegar-la-paz-desde-europa"],
	sources: fuentes(V.wikiMEX, V.wikiCUN, V.wikiLAP, V.wikiSJD, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-barcelona-a-la-paz-y-los-cabos",
		title: "Vuelos de Barcelona a La Paz y Los Cabos",
		metaTitle: "Vuelos de Barcelona a La Paz y Los Cabos: Aeroméxico, Emirates e Iberojet",
		description: "Desde Barcelona vuelan directo a Ciudad de México Aeroméxico y Emirates, y de ahí hay conexión a La Paz. Iberojet vuela a Cancún por temporada. Opciones, escalas y diferencia de horario.",
		excerpt: "Dos aerolíneas directo a Ciudad de México y una a Cancún en temporada. Cómo llegar de Barcelona a La Paz.",
		coverAlt: "Tres tursiones nadando bajo el agua en La Ventana",
		answer: "No hay vuelo directo de **Barcelona (BCN)** a Baja California Sur. Vuela directo a **Ciudad de México** con **Aeroméxico o Emirates** [^1] y conecta a **La Paz** con Aeroméxico o Volaris [^3]. Por temporada, **Iberojet** vuela de Barcelona a **Cancún** [^2], con conexión a **Los Cabos** en Viva (o Volaris desde el 1 de diciembre de 2026) [^2].",
		blocks: [
			{ type: "p", text: "Barcelona está a unos 9,480 km en línea recta de Ciudad de México. El vuelo de Emirates a Ciudad de México llega desde Dubái con escala en Barcelona [^1]." },
			{ type: "h2", text: "Rutas desde Barcelona" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Barcelona → Ciudad de México", "Aeroméxico, Emirates [^1]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Ciudad de México → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Barcelona → Cancún", "Iberojet, por temporada [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris desde el 1 de diciembre de 2026 [^2]"],
			] },
			{ type: "p", text: "Si en tus fechas no hay buen horario desde Barcelona, compara también con [los vuelos desde Madrid](/blog/flights-from-madrid-to-la-paz-and-los-cabos), que tiene más aerolíneas a México." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si aterrizas en Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^5]. Revisa los [requisitos para entrar a México](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: va **8 horas atrás** de Barcelona en invierno y **9 horas atrás** en verano." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Barcelona a México?", a: "Sí: Aeroméxico y Emirates vuelan a Ciudad de México [^1], e Iberojet a Cancún por temporada [^2]." },
			{ q: "¿Cómo llego de Barcelona a La Paz?", a: "A Ciudad de México [^1] y de ahí a La Paz con Aeroméxico o Volaris [^3]." },
			{ q: "¿Qué diferencia de horario hay entre Barcelona y La Paz?", a: "8 horas en invierno y 9 en verano [^6]." },
		],
	},
	en: {
		slug: "flights-from-barcelona-to-la-paz-and-los-cabos",
		title: "Flights from Barcelona to La Paz and Los Cabos",
		metaTitle: "Barcelona to La Paz & Los Cabos flights: Aeroméxico, Emirates and Iberojet",
		description: "Aeroméxico and Emirates fly nonstop from Barcelona to Mexico City, with connections to La Paz. Iberojet flies to Cancún seasonally. Options, connections and time difference.",
		excerpt: "Two airlines nonstop to Mexico City and one to Cancún in season. How to get from Barcelona to La Paz.",
		coverAlt: "Three bottlenose dolphins swimming underwater at La Ventana",
		answer: "There's no nonstop from **Barcelona (BCN)** to Baja California Sur. Fly nonstop to **Mexico City** on **Aeroméxico or Emirates** [^1] and connect to **La Paz** on Aeroméxico or Volaris [^3]. Seasonally, **Iberojet** flies Barcelona–**Cancún** [^2], connecting to **Los Cabos** on Viva (or Volaris from December 1, 2026) [^2].",
		blocks: [
			{ type: "p", text: "Barcelona is about 9,480 km in a straight line from Mexico City. Emirates' Mexico City flight comes from Dubai with a stop in Barcelona [^1]." },
			{ type: "h2", text: "Routes from Barcelona" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Barcelona → Mexico City", "Aeroméxico, Emirates [^1]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Mexico City → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
				["Barcelona → Cancún", "Iberojet, seasonal [^2]"],
				["Cancún → Los Cabos", "Viva; Volaris from December 1, 2026 [^2]"],
			] },
			{ type: "p", text: "If Barcelona's schedules don't fit your dates, also compare [flights from Madrid](/blog/flights-from-madrid-to-la-paz-and-los-cabos), which has more airlines to Mexico." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you land in Los Cabos, La Paz is about **194 km** away, roughly 2 h 40 min by car [^5]. Check the [Mexico entry requirements](/blog/mexico-entry-requirements-europe-us)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: it's **8 hours behind** Barcelona in winter and **9 hours behind** in summer." },
		],
		faq: [
			{ q: "Are there nonstop flights from Barcelona to Mexico?", a: "Yes: Aeroméxico and Emirates fly to Mexico City [^1], and Iberojet to Cancún seasonally [^2]." },
			{ q: "How do I get from Barcelona to La Paz?", a: "Fly to Mexico City [^1], then Aeroméxico or Volaris to La Paz [^3]." },
			{ q: "What's the time difference between Barcelona and La Paz?", a: "8 hours in winter and 9 in summer [^6]." },
		],
	},
}
