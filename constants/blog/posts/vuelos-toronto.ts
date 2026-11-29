import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosToronto: BlogPost = {
	id: "vuelos-toronto",
	category: "planea",
	date: "2026-11-29",
	cover: "/images/blog/dorado-mahi-mahi-nadando-en-aguas-azules.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-canada-los-cabos", "vuelos-montreal", "vuelos-ciudad-de-mexico"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-toronto-a-los-cabos-y-la-paz",
		title: "Vuelos de Toronto (YYZ) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Toronto a Los Cabos y La Paz: WestJet, Air Canada y Porter",
		description: "WestJet vuela directo de Toronto Pearson a Los Cabos todo el año; Air Canada y Porter, por temporada. Para La Paz, Aeroméxico, Air Canada y Flair vuelan de Toronto a Ciudad de México.",
		excerpt: "Tres aerolíneas directo a Los Cabos y tres a Ciudad de México. Cómo llegar a La Paz desde Toronto.",
		coverAlt: "Dorado nadando en aguas azules",
		answer: "Desde **Toronto Pearson (YYZ)**, **WestJet** vuela directo a **Los Cabos (SJD)** todo el año, y **Air Canada y Porter** por temporada [^1]. A **La Paz** no hay vuelos desde Canadá [^3]: conecta en **Ciudad de México**, a donde vuelan desde Toronto **Aeroméxico, Air Canada y Flair** [^2], o maneja **194 km** desde Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Toronto está a unos 3,570 km en línea recta de Los Cabos, pero más cerca de Ciudad de México (unos 3,250 km). Por eso la escala en la capital mexicana compite bien con el directo si tu destino final es La Paz." },
			{ type: "h2", text: "Rutas desde Toronto" },
			{ type: "table", head: ["Ruta", "Aerolíneas", "Cuándo"], rows: [
				["Toronto → Los Cabos (directo)", "WestJet [^1]", "Todo el año"],
				["Toronto → Los Cabos (directo)", "Air Canada, Porter [^1]", "Por temporada"],
				["Toronto → Ciudad de México", "Aeroméxico, Air Canada, Flair [^2]", "—"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]", "Todo el año"],
			] },
			{ type: "p", text: "Si compras Toronto–Ciudad de México–La Paz con Aeroméxico en un solo boleto, el equipaje va documentado hasta La Paz. En Ciudad de México pasas migración y aduana antes del vuelo nacional: revisa la terminal en [vuelos de Ciudad de México a La Paz](/blog/flights-from-mexico-city-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si eliges el directo a Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^4]." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]: en invierno va **2 horas atrás** de Toronto y con el horario de verano, **3 horas atrás**." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Toronto a Los Cabos?", a: "WestJet todo el año; Air Canada y Porter por temporada [^1]." },
			{ q: "¿Cómo llego de Toronto a La Paz?", a: "Con escala en Ciudad de México [^2] [^3], o por Los Cabos y 194 km de carretera [^4]." },
			{ q: "¿Qué diferencia de horario hay entre Toronto y La Paz?", a: "La Paz va 2 horas atrás en invierno y 3 con el horario de verano [^5]." },
		],
	},
	en: {
		slug: "flights-from-toronto-to-los-cabos-and-la-paz",
		title: "Flights from Toronto (YYZ) to Los Cabos and La Paz",
		metaTitle: "Toronto to Los Cabos & La Paz flights: WestJet, Air Canada and Porter",
		description: "WestJet flies nonstop from Toronto Pearson to Los Cabos year-round; Air Canada and Porter seasonally. For La Paz, Aeroméxico, Air Canada and Flair fly Toronto–Mexico City.",
		excerpt: "Three airlines nonstop to Los Cabos and three to Mexico City. How to reach La Paz from Toronto.",
		coverAlt: "Mahi-mahi swimming in blue water",
		answer: "From **Toronto Pearson (YYZ)**, **WestJet** flies nonstop to **Los Cabos (SJD)** year-round, and **Air Canada and Porter** seasonally [^1]. There are no flights from Canada to **La Paz** [^3]: connect in **Mexico City**, served from Toronto by **Aeroméxico, Air Canada and Flair** [^2], or drive **194 km** (120 miles) from Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Toronto is about 3,570 km (2,220 miles) in a straight line from Los Cabos, but closer to Mexico City (about 3,250 km). That's why a connection in the Mexican capital competes well with the nonstop if La Paz is your final stop." },
			{ type: "h2", text: "Routes from Toronto" },
			{ type: "table", head: ["Route", "Airlines", "When"], rows: [
				["Toronto → Los Cabos (nonstop)", "WestJet [^1]", "Year-round"],
				["Toronto → Los Cabos (nonstop)", "Air Canada, Porter [^1]", "Seasonal"],
				["Toronto → Mexico City", "Aeroméxico, Air Canada, Flair [^2]", "—"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]", "Year-round"],
			] },
			{ type: "p", text: "If you book Toronto–Mexico City–La Paz on one Aeroméxico ticket, your bags are checked through to La Paz. In Mexico City you clear immigration and customs before the domestic flight: check the terminal in [Mexico City to La Paz flights](/blog/flights-from-mexico-city-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you take the Los Cabos nonstop, La Paz is about **194 km** (120 miles) away, roughly 2 h 40 min by car [^4]." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]: in winter it's **2 hours behind** Toronto and during daylight saving time, **3 hours behind**." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Toronto to Los Cabos?", a: "WestJet year-round; Air Canada and Porter seasonally [^1]." },
			{ q: "How do I get from Toronto to La Paz?", a: "Connect in Mexico City [^2] [^3], or go via Los Cabos and 194 km of road [^4]." },
			{ q: "What's the time difference between Toronto and La Paz?", a: "La Paz is 2 hours behind in winter and 3 during daylight saving time [^5]." },
		],
	},
}
