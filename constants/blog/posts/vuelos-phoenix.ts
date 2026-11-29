import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosPhoenix: BlogPost = {
	id: "vuelos-phoenix",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/delfin-nariz-de-botella-saltando-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "safari-la-ventana", "tour-espiritu-santo"],
	related: ["vuelos-las-vegas", "vuelos-denver", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swPHX, V.wikiSJD, V.wikiMEX, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-phoenix-a-los-cabos-y-la-paz",
		title: "Vuelos de Phoenix (PHX) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Phoenix (PHX) a Los Cabos y La Paz: Southwest y American",
		description: "Southwest y American vuelan directo de Phoenix Sky Harbor a Los Cabos; con Southwest son unas 2 h 11 min. Cómo seguir a La Paz y por qué Arizona y Baja Sur tienen la misma hora todo el año.",
		excerpt: "Uno de los vuelos más cortos de EE. UU. a Los Cabos: 2 h 11 min con Southwest, también con American. Y sin cambio de hora.",
		coverAlt: "Delfín nariz de botella saltando en Baja California Sur",
		answer: "Desde **Phoenix (PHX, Sky Harbor)** vuelan directo a **Los Cabos (SJD)** **Southwest y American** [^2]. Con Southwest el vuelo dura unas **2 h 11 min** (722 millas), con **un vuelo al día entre semana y dos los sábados y domingos** [^1]. No hay directo a La Paz: desde Los Cabos son **194 km** por carretera [^5], o puedes volar a Ciudad de México [^3] y de ahí a La Paz [^4].",
		blocks: [
			{ type: "p", text: "Phoenix está a unos 1,165 km en línea recta de Los Cabos, de las distancias más cortas desde un gran aeropuerto de EE. UU. Eso se nota en el tiempo de vuelo." },
			{ type: "h2", text: "Vuelos directos desde PHX" },
			{ type: "table", head: ["Aerolínea", "Datos"], rows: [
				["Southwest", "≈ 2 h 11 min, 722 millas; 1 vuelo al día de lunes a viernes y 2 en fin de semana [^1]"],
				["American Airlines", "Directo todo el año [^2]"],
			] },
			{ type: "p", text: "Para llegar directo a La Paz, otra opción es volar de Phoenix a Ciudad de México con **Aeroméxico o American** [^3] y conectar con **Aeroméxico o Volaris** a La Paz [^4]. Tarda más, pero evitas la carretera." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Del aeropuerto de San José del Cabo a La Paz hay unos **194 km**, cerca de 2 h 40 min en auto [^5]. Si vas a manejar, lee la guía para [rentar auto en Baja California Sur](/blog/renting-a-car-and-driving-in-baja-california-sur)." },
			{ type: "h2", text: "La misma hora todo el año" },
			{ type: "p", text: "Baja California Sur está en la Zona Pacífico (UTC−7) y no aplica horario de verano [^6]. Arizona tampoco cambia la hora, así que entre Phoenix y La Paz **no hay diferencia de horario en ninguna época del año**." },
			{ type: "tip", text: "Con el vuelo de la mañana puedes llegar a La Paz a media tarde y salir al día siguiente al [tour de tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) (de octubre a abril)." },
		],
		faq: [
			{ q: "¿Qué aerolíneas vuelan directo de Phoenix a Los Cabos?", a: "Southwest y American Airlines [^2]." },
			{ q: "¿Cuánto dura el vuelo de Phoenix a Los Cabos?", a: "Unas 2 h 11 min con Southwest [^1]." },
			{ q: "¿Hay diferencia de horario entre Phoenix y La Paz?", a: "No. Ni Arizona ni Baja California Sur cambian de horario en verano [^6], así que tienen la misma hora todo el año." },
			{ q: "¿Hay vuelos directos de Phoenix a La Paz?", a: "No. Se llega por Los Cabos (194 km de carretera) [^5] o con escala en Ciudad de México [^3] [^4]." },
		],
	},
	en: {
		slug: "flights-from-phoenix-to-los-cabos-and-la-paz",
		title: "Flights from Phoenix (PHX) to Los Cabos and La Paz",
		metaTitle: "Phoenix (PHX) to Los Cabos & La Paz flights: Southwest and American",
		description: "Southwest and American fly nonstop from Phoenix Sky Harbor to Los Cabos; on Southwest it's about 2 h 11 min. How to continue to La Paz, and why Arizona and southern Baja share the same time all year.",
		excerpt: "One of the shortest US flights to Los Cabos: 2 h 11 min on Southwest, also on American. And no time change.",
		coverAlt: "Bottlenose dolphin leaping in Baja California Sur",
		answer: "**Southwest and American** fly nonstop from **Phoenix (PHX, Sky Harbor)** to **Los Cabos (SJD)** [^2]. On Southwest the flight takes about **2 h 11 min** (722 miles), with **one flight a day on weekdays and two on Saturdays and Sundays** [^1]. There's no nonstop to La Paz: from Los Cabos it's **194 km** (120 miles) by road [^5], or fly to Mexico City [^3] and on to La Paz [^4].",
		blocks: [
			{ type: "p", text: "Phoenix is about 725 miles in a straight line from Los Cabos, one of the shortest distances from a major US airport. You feel it in the flight time." },
			{ type: "h2", text: "Nonstop flights from PHX" },
			{ type: "table", head: ["Airline", "Details"], rows: [
				["Southwest", "≈ 2 h 11 min, 722 miles; 1 flight a day Monday to Friday and 2 on weekends [^1]"],
				["American Airlines", "Year-round nonstop [^2]"],
			] },
			{ type: "p", text: "To land in La Paz itself, another option is flying Phoenix–Mexico City on **Aeroméxico or American** [^3] and connecting on **Aeroméxico or Volaris** to La Paz [^4]. It takes longer, but skips the drive." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "From the San José del Cabo airport to La Paz it's about **194 km** (120 miles), roughly 2 h 40 min by car [^5]. If you'll drive, read the guide to [renting a car in Baja California Sur](/blog/renting-a-car-and-driving-in-baja-california-sur)." },
			{ type: "h2", text: "Same time all year" },
			{ type: "p", text: "Baja California Sur is in Mexico's Pacific Zone (UTC−7) and doesn't use daylight saving time [^6]. Arizona doesn't change its clocks either, so **Phoenix and La Paz share the same time all year round**." },
			{ type: "tip", text: "On the morning flight you can reach La Paz by mid-afternoon and do the [whale shark tour](/blog/whale-shark-tour-la-paz-price-and-schedule) the next day (October to April)." },
		],
		faq: [
			{ q: "Which airlines fly nonstop from Phoenix to Los Cabos?", a: "Southwest and American Airlines [^2]." },
			{ q: "How long is the flight from Phoenix to Los Cabos?", a: "About 2 h 11 min on Southwest [^1]." },
			{ q: "Is there a time difference between Phoenix and La Paz?", a: "No. Neither Arizona nor Baja California Sur changes clocks in summer [^6], so they share the same time all year." },
			{ q: "Are there nonstop flights from Phoenix to La Paz?", a: "No. Go via Los Cabos (194 km of road) [^5] or connect in Mexico City [^3] [^4]." },
		],
	},
}
