import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosSeattle: BlogPost = {
	id: "vuelos-seattle",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/orca-saliendo-a-la-superficie-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "safari-la-ventana", "tour-espiritu-santo"],
	related: ["vuelos-san-francisco", "vuelos-los-angeles", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.wikiSJD, V.wikiMEX, V.wikiLAP, V.alaskaLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-seattle-a-los-cabos-y-la-paz",
		title: "Vuelos de Seattle (SEA) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Seattle (SEA) a Los Cabos y La Paz: Alaska y Delta",
		description: "Alaska Airlines y Delta vuelan directo de Seattle-Tacoma a Los Cabos. A La Paz no hay directo: por Los Cabos, por Los Ángeles con Alaska o por Ciudad de México con Aeroméxico.",
		excerpt: "Alaska y Delta directo a Los Cabos. Y tres formas de llegar a La Paz desde Seattle.",
		coverAlt: "Orca saliendo a la superficie en Baja California Sur",
		answer: "Desde **Seattle (SEA)** vuelan directo a **Los Cabos (SJD)** **Alaska Airlines y Delta** [^1]. Para **La Paz** hay tres caminos: Los Cabos y **194 km** de carretera [^5]; Alaska con conexión en **Los Ángeles**, que tiene el único directo de EE. UU. a La Paz [^3] [^4]; o **Aeroméxico** a Ciudad de México [^2] y de ahí a La Paz [^3].",
		blocks: [
			{ type: "p", text: "Seattle está a unos 2,925 km en línea recta de Los Cabos, una de las rutas directas más largas de la costa oeste. En invierno, el cambio de lluvia a sol se agradece." },
			{ type: "h2", text: "Opciones desde SEA" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Seattle → Los Cabos (directo)", "Alaska Airlines y Delta [^1]"],
				["Seattle → Los Ángeles → La Paz", "Alaska Airlines [^3] [^4]"],
				["Seattle → Ciudad de México → La Paz", "Aeroméxico [^2]; luego Aeroméxico o Volaris [^3]"],
			] },
			{ type: "p", text: "La conexión en Los Ángeles te deja en La Paz sin manejar; detalles en [vuelos desde Los Ángeles](/blog/flights-from-los-angeles-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Son unos **194 km**, cerca de 2 h 40 min en auto [^5]." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur no cambia de horario en verano [^6]: en invierno va **1 hora adelante** de Seattle; en el verano de EE. UU., **misma hora**." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Seattle a Los Cabos?", a: "Alaska Airlines y Delta [^1]." },
			{ q: "¿Cómo llego de Seattle a La Paz?", a: "Con Alaska vía Los Ángeles [^3] [^4], con Aeroméxico vía Ciudad de México [^2] [^3] o por Los Cabos y 194 km de carretera [^5]." },
			{ q: "¿Qué diferencia de horario hay entre Seattle y La Paz?", a: "Una hora en invierno; ninguna en el verano de EE. UU. [^6]." },
		],
	},
	en: {
		slug: "flights-from-seattle-to-los-cabos-and-la-paz",
		title: "Flights from Seattle (SEA) to Los Cabos and La Paz",
		metaTitle: "Seattle (SEA) to Los Cabos & La Paz flights: Alaska and Delta",
		description: "Alaska Airlines and Delta fly nonstop from Seattle-Tacoma to Los Cabos. There's no nonstop to La Paz: go via Los Cabos, via Los Angeles on Alaska, or via Mexico City on Aeroméxico.",
		excerpt: "Alaska and Delta nonstop to Los Cabos. And three ways to reach La Paz from Seattle.",
		coverAlt: "Orca surfacing in Baja California Sur",
		answer: "**Alaska Airlines and Delta** fly nonstop from **Seattle (SEA)** to **Los Cabos (SJD)** [^1]. For **La Paz** there are three routes: Los Cabos plus **194 km** (120 miles) of road [^5]; Alaska connecting in **Los Angeles**, which has the only US nonstop to La Paz [^3] [^4]; or **Aeroméxico** to Mexico City [^2] and on to La Paz [^3].",
		blocks: [
			{ type: "p", text: "Seattle is about 1,820 miles in a straight line from Los Cabos, one of the longest West Coast nonstops. In winter, swapping rain for sun is welcome." },
			{ type: "h2", text: "Options from SEA" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Seattle → Los Cabos (nonstop)", "Alaska Airlines and Delta [^1]"],
				["Seattle → Los Angeles → La Paz", "Alaska Airlines [^3] [^4]"],
				["Seattle → Mexico City → La Paz", "Aeroméxico [^2]; then Aeroméxico or Volaris [^3]"],
			] },
			{ type: "p", text: "The Los Angeles connection lands you in La Paz without driving; details in [flights from Los Angeles](/blog/flights-from-los-angeles-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "It's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur doesn't change its clocks in summer [^6]: in winter it's **1 hour ahead** of Seattle; during US daylight saving time, **same time**." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Seattle to Los Cabos?", a: "Alaska Airlines and Delta [^1]." },
			{ q: "How do I get from Seattle to La Paz?", a: "Alaska via Los Angeles [^3] [^4], Aeroméxico via Mexico City [^2] [^3], or via Los Cabos and 194 km of road [^5]." },
			{ q: "What's the time difference between Seattle and La Paz?", a: "One hour in winter; none during US daylight saving time [^6]." },
		],
	},
}
