import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosMontreal: BlogPost = {
	id: "vuelos-montreal",
	category: "planea",
	date: "2026-11-29",
	cover: "/images/blog/ballena-de-bryde-bajo-el-agua-bahia-magdalena.webp",
	experiences: ["safari-la-ventana", "tiburon-ballena", "tour-espiritu-santo"],
	related: ["vuelos-canada-los-cabos", "vuelos-toronto", "vuelos-ciudad-de-mexico"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-montreal-a-los-cabos-y-la-paz",
		title: "Vuelos de Montreal y Ottawa a Los Cabos y La Paz",
		metaTitle: "Montreal y Ottawa a Los Cabos y La Paz: WestJet, Air Canada y Transat",
		description: "WestJet vuela directo de Montreal a Los Cabos todo el año; Air Canada por temporada y Air Transat desde el 10 de diciembre de 2026. Porter empieza Ottawa–Los Cabos el 18 de diciembre de 2026. Cómo seguir a La Paz.",
		excerpt: "Tres aerolíneas desde Montreal y una nueva ruta desde Ottawa. Y cómo llegar a La Paz por Ciudad de México.",
		coverAlt: "Ballena de Bryde bajo el agua en Bahía Magdalena",
		answer: "Desde **Montreal-Trudeau (YUL)**, **WestJet** vuela directo a **Los Cabos (SJD)** todo el año; **Air Canada**, por temporada; y **Air Transat** empieza su ruta de temporada el **10 de diciembre de 2026** [^1]. Desde **Ottawa (YOW)**, **Porter** empieza el **18 de diciembre de 2026**, por temporada [^1]. A **La Paz** no hay vuelos desde Canadá [^3]: conecta en **Ciudad de México** con **Aeroméxico o Air Canada** [^2] o maneja **194 km** desde Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Montreal está a unos 4,080 km en línea recta de Los Cabos y Ottawa a unos 3,940 km: los vuelos directos más largos de Canadá a la Baja Sur. En invierno, el cambio de la nieve al sol del Mar de Cortés es total." },
			{ type: "h2", text: "Vuelos desde Quebec y Ottawa" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos [^1]", "Cuándo"], rows: [
				["Montreal (YUL)", "WestJet", "Todo el año"],
				["Montreal (YUL)", "Air Canada", "Por temporada"],
				["Montreal (YUL)", "Air Transat", "Por temporada, desde el 10 de diciembre de 2026"],
				["Ottawa (YOW)", "Porter", "Por temporada, desde el 18 de diciembre de 2026"],
			] },
			{ type: "h2", text: "Cómo llegar a La Paz" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Montreal → Ciudad de México", "Aeroméxico, Air Canada [^2]"],
				["Ciudad de México → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Montreal → Los Cabos + carretera (194 km)", "WestJet, Air Canada, Air Transat [^1] [^4]"],
			] },
			{ type: "p", text: "Con Aeroméxico puedes volar Montreal–Ciudad de México–La Paz en un solo boleto. Más detalles de terminales en [vuelos de Ciudad de México a La Paz](/blog/flights-from-mexico-city-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^5]: en invierno va **2 horas atrás** de Montreal y Ottawa, y con el horario de verano, **3 horas atrás**." },
			{ type: "tip", text: "Entre diciembre y abril coinciden en La Paz el [tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) y la [Isla Espíritu Santo](/blog/espiritu-santo-island-tour-what-to-expect) con sus lobos marinos." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Montreal a Los Cabos?", a: "WestJet todo el año; Air Canada por temporada; Air Transat desde el 10 de diciembre de 2026 [^1]." },
			{ q: "¿Hay vuelos directos de Ottawa a Los Cabos?", a: "Sí: Porter empieza el 18 de diciembre de 2026, por temporada [^1]." },
			{ q: "¿Cómo llego de Montreal a La Paz?", a: "Con Aeroméxico o Air Canada a Ciudad de México [^2] y de ahí a La Paz [^3], o por Los Cabos y 194 km de carretera [^4]." },
		],
	},
	en: {
		slug: "flights-from-montreal-to-los-cabos-and-la-paz",
		title: "Flights from Montreal and Ottawa to Los Cabos and La Paz",
		metaTitle: "Montreal & Ottawa to Los Cabos and La Paz: WestJet, Air Canada, Transat",
		description: "WestJet flies nonstop from Montreal to Los Cabos year-round; Air Canada seasonally and Air Transat from December 10, 2026. Porter starts Ottawa–Los Cabos on December 18, 2026. How to continue to La Paz.",
		excerpt: "Three airlines from Montreal and a new route from Ottawa. And how to reach La Paz via Mexico City.",
		coverAlt: "Bryde's whale underwater in Magdalena Bay",
		answer: "From **Montreal-Trudeau (YUL)**, **WestJet** flies nonstop to **Los Cabos (SJD)** year-round; **Air Canada** seasonally; and **Air Transat** starts its seasonal route on **December 10, 2026** [^1]. From **Ottawa (YOW)**, **Porter** starts on **December 18, 2026**, seasonally [^1]. There are no flights from Canada to **La Paz** [^3]: connect in **Mexico City** on **Aeroméxico or Air Canada** [^2] or drive **194 km** (120 miles) from Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Montreal is about 4,080 km (2,535 miles) in a straight line from Los Cabos and Ottawa about 3,940 km (2,445 miles): Canada's longest nonstops to southern Baja. In winter, the switch from snow to Sea of Cortez sunshine is complete." },
			{ type: "h2", text: "Flights from Quebec and Ottawa" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos [^1]", "When"], rows: [
				["Montreal (YUL)", "WestJet", "Year-round"],
				["Montreal (YUL)", "Air Canada", "Seasonal"],
				["Montreal (YUL)", "Air Transat", "Seasonal, from December 10, 2026"],
				["Ottawa (YOW)", "Porter", "Seasonal, from December 18, 2026"],
			] },
			{ type: "h2", text: "How to get to La Paz" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Montreal → Mexico City", "Aeroméxico, Air Canada [^2]"],
				["Mexico City → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
				["Montreal → Los Cabos + road (194 km)", "WestJet, Air Canada, Air Transat [^1] [^4]"],
			] },
			{ type: "p", text: "With Aeroméxico you can fly Montreal–Mexico City–La Paz on one ticket. Terminal details in [Mexico City to La Paz flights](/blog/flights-from-mexico-city-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^5]: in winter it's **2 hours behind** Montreal and Ottawa, and during daylight saving time, **3 hours behind**." },
			{ type: "tip", text: "From December to April, La Paz has both [whale sharks](/blog/whale-shark-tour-la-paz-price-and-schedule) and [Espíritu Santo Island](/blog/espiritu-santo-island-tour-what-to-expect) with its sea lions." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Montreal to Los Cabos?", a: "WestJet year-round; Air Canada seasonally; Air Transat from December 10, 2026 [^1]." },
			{ q: "Are there nonstop flights from Ottawa to Los Cabos?", a: "Yes: Porter starts December 18, 2026, seasonally [^1]." },
			{ q: "How do I get from Montreal to La Paz?", a: "Aeroméxico or Air Canada to Mexico City [^2], then on to La Paz [^3], or via Los Cabos and 194 km of road [^4]." },
		],
	},
}
