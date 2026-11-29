import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosZurich: BlogPost = {
	id: "vuelos-zurich",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/lobo-marino-de-california-asomando-la-cabeza-la-ventana.webp",
	experiences: ["tour-espiritu-santo", "tiburon-ballena", "safari-la-ventana"],
	related: ["vuelos-frankfurt", "vuelos-munich", "llegar-la-paz-desde-europa"],
	sources: fuentes(V.wikiCUN, V.wikiMEX, V.wikiLAP, V.visitLosCabosFRA, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-zurich-a-la-paz-y-los-cabos",
		title: "Vuelos de Zúrich a La Paz y Los Cabos",
		metaTitle: "Vuelos de Zúrich a La Paz y Los Cabos: Edelweiss, Lufthansa o Condor",
		description: "Desde Zúrich, Edelweiss vuela directo a Cancún y de ahí Viva vuela a Los Cabos. Otras opciones: Lufthansa por Frankfurt o Múnich a Ciudad de México, o el directo de Condor Frankfurt–Los Cabos en invierno.",
		excerpt: "Tres caminos desde Suiza: Edelweiss a Cancún, Lufthansa a Ciudad de México o Condor desde Frankfurt.",
		coverAlt: "Lobo marino de California asomando la cabeza en La Ventana",
		answer: "No hay vuelo directo de **Zúrich (ZRH)** a Baja California Sur. Las opciones son: **Edelweiss** directo a **Cancún** [^1] y de ahí **Viva** (o Volaris desde el 1 de diciembre de 2026) a **Los Cabos** [^1]; **Lufthansa** desde Frankfurt o Múnich a **Ciudad de México** [^2] y conexión a **La Paz** [^3]; o, de **noviembre a abril**, el directo de **Condor** de Frankfurt a Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Zúrich está a unos 8,700 km en línea recta de Cancún y unos 10,000 km de Los Cabos. Elige la ruta según la temporada y si quieres aterrizar en La Paz o en Los Cabos." },
			{ type: "h2", text: "Rutas desde Zúrich" },
			{ type: "table", head: ["Ruta", "Aerolíneas", "Llegas a"], rows: [
				["Zúrich → Cancún → Los Cabos", "Edelweiss [^1]; luego Viva o Volaris [^1]", "Los Cabos"],
				["Zúrich → Frankfurt/Múnich → Ciudad de México → La Paz", "Lufthansa [^2]; luego Aeroméxico o Volaris [^3]", "La Paz"],
				["Zúrich → Frankfurt → Los Cabos (nov–abr)", "Condor [^4]", "Los Cabos"],
			] },
			{ type: "p", text: "La ruta por Cancún te deja pasar unos días en el Caribe antes de cruzar al Pacífico. Si vas directo a la fauna de La Paz, la conexión por Ciudad de México es la más cómoda." },
			{ type: "p", text: "Más detalles del directo alemán en [vuelos desde Frankfurt](/blog/flights-from-frankfurt-to-los-cabos-and-la-paz)." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Del aeropuerto de Los Cabos a La Paz hay unos **194 km**, cerca de 2 h 40 min en auto [^5]." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en UTC−7 todo el año [^6]: va **8 horas atrás** de Suiza en invierno y **9 horas atrás** en el verano europeo." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Suiza a México?", a: "Sí: Edelweiss vuela de Zúrich a Cancún [^1]." },
			{ q: "¿Cómo llego de Zúrich a La Paz?", a: "Con Lufthansa a Ciudad de México [^2] y de ahí a La Paz [^3], o por Cancún o Frankfurt a Los Cabos y 194 km de carretera [^1] [^4] [^5]." },
			{ q: "¿Qué diferencia de horario hay entre Suiza y La Paz?", a: "8 horas en invierno y 9 en el verano europeo [^6]." },
		],
	},
	en: {
		slug: "flights-from-zurich-to-la-paz-and-los-cabos",
		title: "Flights from Zurich to La Paz and Los Cabos",
		metaTitle: "Zurich to La Paz & Los Cabos flights: Edelweiss, Lufthansa or Condor",
		description: "From Zurich, Edelweiss flies nonstop to Cancún and Viva flies on to Los Cabos. Other options: Lufthansa via Frankfurt or Munich to Mexico City, or Condor's Frankfurt–Los Cabos nonstop in winter.",
		excerpt: "Three routes from Switzerland: Edelweiss to Cancún, Lufthansa to Mexico City or Condor from Frankfurt.",
		coverAlt: "California sea lion poking its head out of the water at La Ventana",
		answer: "There's no nonstop from **Zurich (ZRH)** to Baja California Sur. The options: **Edelweiss** nonstop to **Cancún** [^1], then **Viva** (or Volaris from December 1, 2026) to **Los Cabos** [^1]; **Lufthansa** from Frankfurt or Munich to **Mexico City** [^2] and on to **La Paz** [^3]; or, from **November to April**, **Condor's** Frankfurt–Los Cabos nonstop [^4].",
		blocks: [
			{ type: "p", text: "Zurich is about 8,700 km in a straight line from Cancún and about 10,000 km from Los Cabos. Pick the route by season and by whether you want to land in La Paz or Los Cabos." },
			{ type: "h2", text: "Routes from Zurich" },
			{ type: "table", head: ["Route", "Airlines", "You land in"], rows: [
				["Zurich → Cancún → Los Cabos", "Edelweiss [^1]; then Viva or Volaris [^1]", "Los Cabos"],
				["Zurich → Frankfurt/Munich → Mexico City → La Paz", "Lufthansa [^2]; then Aeroméxico or Volaris [^3]", "La Paz"],
				["Zurich → Frankfurt → Los Cabos (Nov–Apr)", "Condor [^4]", "Los Cabos"],
			] },
			{ type: "p", text: "The Cancún route lets you spend a few days on the Caribbean before crossing to the Pacific. If you're heading straight for La Paz's wildlife, the Mexico City connection is the easiest." },
			{ type: "p", text: "More on the German nonstop in [flights from Frankfurt](/blog/flights-from-frankfurt-to-los-cabos-and-la-paz)." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "From the Los Cabos airport to La Paz it's about **194 km**, roughly 2 h 40 min by car [^5]." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is on UTC−7 all year [^6]: it's **8 hours behind** Switzerland in winter and **9 hours behind** in the European summer." },
		],
		faq: [
			{ q: "Are there nonstop flights from Switzerland to Mexico?", a: "Yes: Edelweiss flies Zurich–Cancún [^1]." },
			{ q: "How do I get from Zurich to La Paz?", a: "Lufthansa to Mexico City [^2] and on to La Paz [^3], or via Cancún or Frankfurt to Los Cabos plus 194 km of road [^1] [^4] [^5]." },
			{ q: "What's the time difference between Switzerland and La Paz?", a: "8 hours in winter and 9 in the European summer [^6]." },
		],
	},
}
