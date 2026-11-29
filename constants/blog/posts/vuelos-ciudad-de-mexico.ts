import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosCiudadDeMexico: BlogPost = {
	id: "vuelos-ciudad-de-mexico",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/bola-de-sardinas-bajo-el-agua-bahia-magdalena.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-bahia-magdalena"],
	related: ["vuelos-cancun-baja-california-sur", "como-llegar-la-paz", "la-paz-o-los-cabos"],
	sources: fuentes(V.wikiLAP, V.wikiSJD, V.wikiMEX, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-ciudad-de-mexico-a-la-paz-y-los-cabos",
		title: "Vuelos de Ciudad de México a La Paz y Los Cabos: AICM, AIFA y Toluca",
		metaTitle: "Vuelos de CDMX a La Paz y Los Cabos: aerolíneas por aeropuerto",
		description: "Qué aerolíneas vuelan directo de Ciudad de México a La Paz y a Los Cabos desde cada aeropuerto: AICM (Aeroméxico, Volaris, Viva), AIFA (Viva, Volaris, Mexicana) y Toluca. Terminales y diferencia de horario.",
		excerpt: "De la capital a la Baja Sur sin escalas: qué aerolínea sale de qué aeropuerto y qué terminal, a La Paz o a Los Cabos.",
		coverAlt: "Bola de sardinas bajo el agua en Bahía Magdalena",
		answer: "Desde **Ciudad de México** hay vuelos directos a **La Paz (LAP)** desde dos aeropuertos: el **AICM** con **Aeroméxico, Aeroméxico Connect y Volaris**, y el **AIFA** con **Viva y Volaris** [^1]. A **Los Cabos (SJD)** vuelan desde el AICM **Aeroméxico, Aeroméxico Connect, Viva y Volaris**; desde el AIFA **Mexicana, Viva y Volaris**; y desde **Toluca**, **Viva y Volaris** [^2].",
		blocks: [
			{ type: "p", text: "Es la conexión más usada por quienes vienen de Europa, Sudamérica o el resto de México. Son unos 1,270 km en línea recta a La Paz y 1,180 km a Los Cabos." },
			{ type: "h2", text: "Aerolíneas por aeropuerto" },
			{ type: "table", head: ["Aeropuerto", "A La Paz [^1]", "A Los Cabos [^2]"], rows: [
				["AICM (Benito Juárez)", "Aeroméxico, Aeroméxico Connect, Volaris", "Aeroméxico, Aeroméxico Connect, Viva, Volaris"],
				["AIFA (Felipe Ángeles)", "Viva, Volaris", "Mexicana, Viva, Volaris"],
				["Toluca", "—", "Viva, Volaris"],
			] },
			{ type: "h2", text: "Terminales del AICM" },
			{ type: "p", text: "En el AICM, **Aeroméxico** opera en la **Terminal 2**; **Volaris y Viva**, en la **Terminal 1** [^3]. Si llegas de Europa con una aerolínea y sigues con otra, revisa en qué terminal sale tu vuelo nacional y deja tiempo para el traslado entre terminales, además de migración y aduana." },
			{ type: "h2", text: "¿La Paz o Los Cabos?" },
			{ type: "p", text: "Si vienes a nadar con [tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) o a la [Isla Espíritu Santo](/blog/espiritu-santo-island-tour-what-to-expect), vuela directo a La Paz: te ahorras los **194 km** de carretera desde Los Cabos [^4]. Más opciones en [cómo llegar a La Paz y moverse](/blog/how-to-get-to-la-paz-and-get-around)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Ciudad de México está en la Zona Centro (UTC−6) y Baja California Sur en la Zona Pacífico (UTC−7); ninguna cambia de horario [^5]. **La Paz va 1 hora atrás de la capital todo el año.**" },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan de Ciudad de México a La Paz?", a: "Aeroméxico, Aeroméxico Connect y Volaris desde el AICM; Viva y Volaris desde el AIFA [^1]." },
			{ q: "¿Qué aerolíneas vuelan de Ciudad de México a Los Cabos?", a: "Aeroméxico, Aeroméxico Connect, Viva y Volaris desde el AICM; Mexicana, Viva y Volaris desde el AIFA; Viva y Volaris desde Toluca [^2]." },
			{ q: "¿Qué diferencia de horario hay entre CDMX y La Paz?", a: "La Paz va 1 hora atrás todo el año [^5]." },
		],
	},
	en: {
		slug: "flights-from-mexico-city-to-la-paz-and-los-cabos",
		title: "Flights from Mexico City to La Paz and Los Cabos: MEX, AIFA and Toluca",
		metaTitle: "Mexico City to La Paz & Los Cabos flights: airlines by airport",
		description: "Which airlines fly nonstop from Mexico City to La Paz and Los Cabos from each airport: MEX (Aeroméxico, Volaris, Viva), AIFA (Viva, Volaris, Mexicana) and Toluca. Terminals and time difference.",
		excerpt: "From the capital to southern Baja nonstop: which airline leaves from which airport and terminal, to La Paz or Los Cabos.",
		coverAlt: "Sardine bait ball underwater in Magdalena Bay",
		answer: "**Mexico City** has nonstops to **La Paz (LAP)** from two airports: **MEX (Benito Juárez)** on **Aeroméxico, Aeroméxico Connect and Volaris**, and **AIFA** on **Viva and Volaris** [^1]. To **Los Cabos (SJD)**: **Aeroméxico, Aeroméxico Connect, Viva and Volaris** from MEX; **Mexicana, Viva and Volaris** from AIFA; and **Viva and Volaris** from **Toluca** [^2].",
		blocks: [
			{ type: "p", text: "It's the most common connection for travelers from Europe, South America and the rest of Mexico. It's about 1,270 km in a straight line to La Paz and 1,180 km to Los Cabos." },
			{ type: "h2", text: "Airlines by airport" },
			{ type: "table", head: ["Airport", "To La Paz [^1]", "To Los Cabos [^2]"], rows: [
				["MEX (Benito Juárez)", "Aeroméxico, Aeroméxico Connect, Volaris", "Aeroméxico, Aeroméxico Connect, Viva, Volaris"],
				["AIFA (Felipe Ángeles)", "Viva, Volaris", "Mexicana, Viva, Volaris"],
				["Toluca", "—", "Viva, Volaris"],
			] },
			{ type: "h2", text: "MEX terminals" },
			{ type: "p", text: "At MEX, **Aeroméxico** uses **Terminal 2**; **Volaris and Viva** use **Terminal 1** [^3]. If you arrive from Europe on one airline and continue on another, check which terminal your domestic flight leaves from and allow time to change terminals, plus immigration and customs." },
			{ type: "h2", text: "La Paz or Los Cabos?" },
			{ type: "p", text: "If you're coming to swim with [whale sharks](/blog/whale-shark-tour-la-paz-price-and-schedule) or visit [Espíritu Santo Island](/blog/espiritu-santo-island-tour-what-to-expect), fly straight to La Paz: you skip the **194 km** drive from Los Cabos [^4]. More options in [how to get to La Paz and get around](/blog/how-to-get-to-la-paz-and-get-around)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Mexico City is in the Central Zone (UTC−6) and Baja California Sur in the Pacific Zone (UTC−7); neither changes its clocks [^5]. **La Paz is 1 hour behind the capital all year.**" },
		],
		faq: [
			{ q: "Which airlines fly from Mexico City to La Paz?", a: "Aeroméxico, Aeroméxico Connect and Volaris from MEX; Viva and Volaris from AIFA [^1]." },
			{ q: "Which airlines fly from Mexico City to Los Cabos?", a: "Aeroméxico, Aeroméxico Connect, Viva and Volaris from MEX; Mexicana, Viva and Volaris from AIFA; Viva and Volaris from Toluca [^2]." },
			{ q: "What's the time difference between Mexico City and La Paz?", a: "La Paz is 1 hour behind all year [^5]." },
		],
	},
}
