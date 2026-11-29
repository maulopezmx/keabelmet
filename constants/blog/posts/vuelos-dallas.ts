import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosDallas: BlogPost = {
	id: "vuelos-dallas",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/ballena-jorobada-saltando-cerca-de-la-costa-baja-california-sur.webp",
	experiences: ["safari-la-ventana", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-houston", "vuelos-austin", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-dallas-a-los-cabos-y-la-paz",
		title: "Vuelos de Dallas/Fort Worth (DFW) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Dallas (DFW) a Los Cabos y La Paz: directos y escalas",
		description: "American Airlines vuela directo de Dallas/Fort Worth a Los Cabos. Para aterrizar en La Paz, conecta en Ciudad de México: de DFW vuelan Aeroméxico, American, Viva y Volaris.",
		excerpt: "American vuela DFW–Los Cabos sin escalas. Y DFW tiene cuatro aerolíneas a Ciudad de México para seguir a La Paz.",
		coverAlt: "Ballena jorobada saltando cerca de la costa de Baja California Sur",
		answer: "Desde **Dallas/Fort Worth (DFW)**, **American Airlines** vuela directo a **Los Cabos (SJD)** [^1]. Para llegar a **La Paz** tienes dos caminos: Los Cabos y **194 km** de carretera [^4], o volar a **Ciudad de México** con Aeroméxico, American, Viva o Volaris [^2] y conectar a La Paz con Aeroméxico o Volaris [^3].",
		blocks: [
			{ type: "p", text: "DFW es el hub principal de American, y Los Cabos está a unos 1,650 km en línea recta. El directo es la opción más rápida; la escala en Ciudad de México conviene si quieres aterrizar en La Paz." },
			{ type: "h2", text: "Rutas desde DFW" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["DFW → Los Cabos (directo)", "American Airlines [^1]"],
				["DFW → Ciudad de México", "Aeroméxico, American, Viva, Volaris [^2]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^2] [^3]"],
			] },
			{ type: "p", text: "Si compras la conexión por Ciudad de México en un solo boleto con la misma aerolínea (por ejemplo, Aeroméxico o Volaris), tu equipaje va documentado hasta La Paz y la aerolínea responde si pierdes la conexión. Confírmalo al comprar." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^4]. Compara dónde dormir en [La Paz o Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]. Texas usa horario del Centro: en invierno La Paz va **1 hora atrás** de Dallas, y en el verano de EE. UU., **2 horas atrás**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Dallas a Los Cabos?", a: "Sí, con American Airlines [^1]." },
			{ q: "¿Cómo llego de Dallas a La Paz?", a: "Por Los Cabos y 194 km de carretera [^4], o con escala en Ciudad de México [^2] [^3]." },
			{ q: "¿Qué diferencia de horario hay entre Dallas y La Paz?", a: "La Paz va 1 hora atrás en invierno y 2 horas atrás en el verano de EE. UU. [^5]." },
		],
	},
	en: {
		slug: "flights-from-dallas-to-los-cabos-and-la-paz",
		title: "Flights from Dallas/Fort Worth (DFW) to Los Cabos and La Paz",
		metaTitle: "Dallas (DFW) to Los Cabos & La Paz flights: nonstop and via Mexico City",
		description: "American Airlines flies nonstop from Dallas/Fort Worth to Los Cabos. To land in La Paz, connect in Mexico City: Aeroméxico, American, Viva and Volaris fly there from DFW.",
		excerpt: "American flies DFW–Los Cabos nonstop. And DFW has four airlines to Mexico City for the onward hop to La Paz.",
		coverAlt: "Humpback whale breaching near the coast of Baja California Sur",
		answer: "From **Dallas/Fort Worth (DFW)**, **American Airlines** flies nonstop to **Los Cabos (SJD)** [^1]. To reach **La Paz** you have two routes: Los Cabos plus **194 km** (120 miles) of road [^4], or fly to **Mexico City** on Aeroméxico, American, Viva or Volaris [^2] and connect to La Paz on Aeroméxico or Volaris [^3].",
		blocks: [
			{ type: "p", text: "DFW is American's main hub, and Los Cabos is about 1,025 miles away in a straight line. The nonstop is fastest; the Mexico City connection makes sense if you want to land in La Paz." },
			{ type: "h2", text: "Routes from DFW" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["DFW → Los Cabos (nonstop)", "American Airlines [^1]"],
				["DFW → Mexico City", "Aeroméxico, American, Viva, Volaris [^2]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^2] [^3]"],
			] },
			{ type: "p", text: "If you book the Mexico City connection on one ticket with the same airline (Aeroméxico or Volaris, for example), your bags are checked through to La Paz and the airline is responsible if you miss the connection. Confirm it when you buy." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^4]. Compare where to stay in [La Paz or Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]. Texas uses Central time: in winter La Paz is **1 hour behind** Dallas, and during US daylight saving time, **2 hours behind**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Dallas to Los Cabos?", a: "Yes, on American Airlines [^1]." },
			{ q: "How do I get from Dallas to La Paz?", a: "Via Los Cabos and 194 km of road [^4], or connect in Mexico City [^2] [^3]." },
			{ q: "What's the time difference between Dallas and La Paz?", a: "La Paz is 1 hour behind in winter and 2 hours behind during US daylight saving time [^5]." },
		],
	},
}
