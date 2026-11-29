import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosHouston: BlogPost = {
	id: "vuelos-houston",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/tortuga-marina-vista-desde-arriba-la-ventana.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-dallas", "vuelos-austin", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swHOU, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-houston-a-los-cabos-y-la-paz",
		title: "Vuelos de Houston (IAH y Hobby) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Houston (IAH y Hobby) a Los Cabos y La Paz",
		description: "Desde Houston hay directos a Los Cabos desde los dos aeropuertos: United desde Intercontinental (IAH) y Southwest desde Hobby (HOU), en unas 2 h 48 min. Cómo seguir a La Paz.",
		excerpt: "United desde IAH, Southwest desde Hobby. Qué aeropuerto elegir y cómo llegar a La Paz desde Houston.",
		coverAlt: "Tortuga marina vista desde arriba en La Ventana",
		answer: "Houston tiene vuelo directo a **Los Cabos (SJD)** desde sus dos aeropuertos: **United** desde **Intercontinental (IAH)** y **Southwest** desde **Hobby (HOU)** [^2]. El de Southwest dura unas **2 h 48 min** (1,000 millas), con **un vuelo al día entre semana y dos en fin de semana** [^1]. Para **La Paz**, conecta en Ciudad de México desde IAH [^3] [^4] o maneja **194 km** desde Los Cabos [^5].",
		blocks: [
			{ type: "p", text: "Los dos aeropuertos de Houston están a unos 1,610 km en línea recta de Los Cabos. Elige según la aerolínea que prefieras y qué tan cerca te quede cada uno." },
			{ type: "h2", text: "IAH o Hobby" },
			{ type: "table", head: ["Aeropuerto", "Directo a Los Cabos", "A Ciudad de México"], rows: [
				["Intercontinental (IAH)", "United [^2]", "Aeroméxico, Aeroméxico Connect, United, Viva, Volaris [^3]"],
				["Hobby (HOU)", "Southwest: ≈ 2 h 48 min, 1 vuelo diario entre semana y 2 en fin de semana [^1]", "—"],
			] },
			{ type: "p", text: "Desde IAH vuelan cinco aerolíneas a Ciudad de México, y desde ahí Aeroméxico y Volaris vuelan a La Paz [^4]. Es la mejor opción si quieres aterrizar directo en La Paz." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si llegas a Los Cabos, son unos **194 km** hasta La Paz, cerca de 2 h 40 min en auto [^5]. Más opciones en [cómo llegar a La Paz y moverse](/blog/how-to-get-to-la-paz-and-get-around)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: en invierno va **1 hora atrás** de Houston y en el verano de EE. UU., **2 horas atrás**." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Houston a Los Cabos?", a: "United desde IAH y Southwest desde Hobby [^2]." },
			{ q: "¿Cuánto dura el vuelo de Houston a Los Cabos?", a: "Unas 2 h 48 min con Southwest desde Hobby [^1]." },
			{ q: "¿Cómo llego de Houston a La Paz?", a: "Con escala en Ciudad de México desde IAH [^3] [^4], o por Los Cabos y 194 km de carretera [^5]." },
		],
	},
	en: {
		slug: "flights-from-houston-to-los-cabos-and-la-paz",
		title: "Flights from Houston (IAH and Hobby) to Los Cabos and La Paz",
		metaTitle: "Houston (IAH & Hobby) to Los Cabos and La Paz flights",
		description: "Houston has nonstops to Los Cabos from both airports: United from Intercontinental (IAH) and Southwest from Hobby (HOU), in about 2 h 48 min. How to continue to La Paz.",
		excerpt: "United from IAH, Southwest from Hobby. Which airport to pick and how to reach La Paz from Houston.",
		coverAlt: "Sea turtle seen from above at La Ventana",
		answer: "Houston has nonstop flights to **Los Cabos (SJD)** from both airports: **United** from **Intercontinental (IAH)** and **Southwest** from **Hobby (HOU)** [^2]. Southwest's takes about **2 h 48 min** (1,000 miles), with **one flight a day on weekdays and two on weekends** [^1]. For **La Paz**, connect in Mexico City from IAH [^3] [^4] or drive **194 km** (120 miles) from Los Cabos [^5].",
		blocks: [
			{ type: "p", text: "Both Houston airports are about 1,000 miles in a straight line from Los Cabos. Pick based on your preferred airline and which one is closer to you." },
			{ type: "h2", text: "IAH or Hobby" },
			{ type: "table", head: ["Airport", "Nonstop to Los Cabos", "To Mexico City"], rows: [
				["Intercontinental (IAH)", "United [^2]", "Aeroméxico, Aeroméxico Connect, United, Viva, Volaris [^3]"],
				["Hobby (HOU)", "Southwest: ≈ 2 h 48 min, 1 daily flight on weekdays and 2 on weekends [^1]", "—"],
			] },
			{ type: "p", text: "Five airlines fly from IAH to Mexico City, and from there Aeroméxico and Volaris fly to La Paz [^4]. It's the best option if you want to land in La Paz itself." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you land in Los Cabos, it's about **194 km** (120 miles) to La Paz, roughly 2 h 40 min by car [^5]. More options in [how to get to La Paz and get around](/blog/how-to-get-to-la-paz-and-get-around)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: in winter it's **1 hour behind** Houston and during US daylight saving time, **2 hours behind**." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Houston to Los Cabos?", a: "United from IAH and Southwest from Hobby [^2]." },
			{ q: "How long is the flight from Houston to Los Cabos?", a: "About 2 h 48 min on Southwest from Hobby [^1]." },
			{ q: "How do I get from Houston to La Paz?", a: "Connect in Mexico City from IAH [^3] [^4], or go via Los Cabos and 194 km of road [^5]." },
		],
	},
}
