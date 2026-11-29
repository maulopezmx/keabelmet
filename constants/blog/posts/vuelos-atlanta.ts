import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosAtlanta: BlogPost = {
	id: "vuelos-atlanta",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/tiburon-ballena-nadando-vista-aerea-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-nueva-york", "vuelos-dallas", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-atlanta-a-los-cabos-y-la-paz",
		title: "Vuelos de Atlanta (ATL) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Atlanta (ATL) a Los Cabos y La Paz: Delta",
		description: "Delta vuela directo de Atlanta a Los Cabos todo el año, y también a Ciudad de México, con conexión a La Paz. La mejor puerta del sureste de EE. UU. a la Baja Sur.",
		excerpt: "Delta directo de ATL a Los Cabos y a Ciudad de México. Opciones para llegar a La Paz desde el sureste.",
		coverAlt: "Tiburón ballena nadando visto desde el aire en Baja California Sur",
		answer: "Desde **Atlanta (ATL)**, **Delta** vuela directo a **Los Cabos (SJD)** todo el año [^1]. Delta también vuela de Atlanta a **Ciudad de México** [^2], donde conectas a **La Paz** con Aeroméxico o Volaris [^3]. Desde Los Cabos, La Paz está a **194 km** por carretera [^4].",
		blocks: [
			{ type: "p", text: "Atlanta es el hub principal de Delta y está a unos 2,725 km en línea recta de Los Cabos. Para el sureste de EE. UU. (Georgia, Carolinas, Florida, Tennessee) suele ser la conexión más directa." },
			{ type: "h2", text: "Vuelos desde ATL" },
			{ type: "table", head: ["Ruta", "Aerolínea"], rows: [
				["Atlanta → Los Cabos (directo)", "Delta [^1]"],
				["Atlanta → Ciudad de México", "Delta [^2]"],
				["Ciudad de México → La Paz", "Aeroméxico, Volaris [^3]"],
			] },
			{ type: "p", text: "Delta y Aeroméxico son socios, así que puedes comprar ATL–Ciudad de México–La Paz en un solo boleto. Confirma que el equipaje vaya documentado hasta La Paz." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^4]. Para el presupuesto del viaje, revisa [cuánto cuesta un viaje a La Paz](/blog/how-much-does-a-trip-to-la-paz-cost-budget)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]: en invierno va **2 horas atrás** de Atlanta y en el verano de EE. UU., **3 horas atrás**." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Atlanta a Los Cabos?", a: "Sí, con Delta [^1]." },
			{ q: "¿Cómo llego de Atlanta a La Paz?", a: "Con Delta a Ciudad de México [^2] y de ahí a La Paz [^3], o por Los Cabos y 194 km de carretera [^4]." },
			{ q: "¿Qué diferencia de horario hay entre Atlanta y La Paz?", a: "La Paz va 2 horas atrás en invierno y 3 horas atrás en el verano de EE. UU. [^5]." },
		],
	},
	en: {
		slug: "flights-from-atlanta-to-los-cabos-and-la-paz",
		title: "Flights from Atlanta (ATL) to Los Cabos and La Paz",
		metaTitle: "Atlanta (ATL) to Los Cabos & La Paz flights: Delta",
		description: "Delta flies nonstop from Atlanta to Los Cabos year-round, and also to Mexico City, with connections to La Paz. The Southeast's best gateway to southern Baja.",
		excerpt: "Delta flies ATL nonstop to Los Cabos and to Mexico City. Options for reaching La Paz from the Southeast.",
		coverAlt: "Whale shark swimming, seen from the air in Baja California Sur",
		answer: "From **Atlanta (ATL)**, **Delta** flies nonstop to **Los Cabos (SJD)** year-round [^1]. Delta also flies Atlanta–**Mexico City** [^2], where you connect to **La Paz** on Aeroméxico or Volaris [^3]. From Los Cabos, La Paz is **194 km** (120 miles) by road [^4].",
		blocks: [
			{ type: "p", text: "Atlanta is Delta's main hub and about 1,695 miles in a straight line from Los Cabos. For the US Southeast (Georgia, the Carolinas, Florida, Tennessee) it's usually the most direct link." },
			{ type: "h2", text: "Flights from ATL" },
			{ type: "table", head: ["Route", "Airline"], rows: [
				["Atlanta → Los Cabos (nonstop)", "Delta [^1]"],
				["Atlanta → Mexico City", "Delta [^2]"],
				["Mexico City → La Paz", "Aeroméxico, Volaris [^3]"],
			] },
			{ type: "p", text: "Delta and Aeroméxico are partners, so you can book ATL–Mexico City–La Paz on one ticket. Confirm your bags are checked through to La Paz." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^4]. For your budget, see [how much a trip to La Paz costs](/blog/how-much-does-a-trip-to-la-paz-cost-budget)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]: in winter it's **2 hours behind** Atlanta and during US daylight saving time, **3 hours behind**." },
		],
		faq: [
			{ q: "Are there nonstop flights from Atlanta to Los Cabos?", a: "Yes, on Delta [^1]." },
			{ q: "How do I get from Atlanta to La Paz?", a: "Delta to Mexico City [^2] and on to La Paz [^3], or via Los Cabos and 194 km of road [^4]." },
			{ q: "What's the time difference between Atlanta and La Paz?", a: "La Paz is 2 hours behind in winter and 3 hours behind during US daylight saving time [^5]." },
		],
	},
}
