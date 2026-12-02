import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { V } from "../fuentes-vuelos"
import { L } from "../fuentes-lote11"

export const itinerarioInviernoLaPaz: BlogPost = {
	id: "itinerario-invierno-la-paz",
	category: "planea",
	date: "2026-12-02",
	cover: "/images/blog/rocas-y-mar-isla-espiritu-santo-la-paz.webp",
	experiences: ["tiburon-ballena", "tour-ballena-gris", "tour-espiritu-santo", "safari-la-ventana", "safari-bahia-magdalena"],
	related: ["cuantos-dias-la-paz", "que-tour-elegir-invierno", "la-paz-en-enero", "paquetes-tours-la-paz"],
	sources: fuentes(T.tiburonTemporada, T.noaaGris, T.urban1987, T.conanpIslotes, V.osrm, L.badanDangon1991),
	es: {
		slug: "itinerario-de-5-dias-en-la-paz-en-invierno",
		title: "Itinerario de 5 días en La Paz en invierno: tiburón ballena, ballenas e islas",
		metaTitle: "Itinerario de 5 días en La Paz en invierno (diciembre a marzo)",
		description: "Un plan de 5 días en La Paz de diciembre a marzo: tiburón ballena, Espíritu Santo, ballena gris o Sardine Run, La Ventana y un día libre por el viento. Con la versión para diciembre y para enero.",
		excerpt: "Cinco días bien armados para ver lo mejor del invierno en La Paz, con un día de margen por si sopla el norte.",
		coverAlt: "Rocas y mar en la Isla Espíritu Santo, La Paz",
		answer: "Con **5 días** en La Paz en invierno puedes nadar con **tiburón ballena** (temporada del 1 de octubre al 30 de abril) [^1], pasar un día en **Isla Espíritu Santo**, ver **ballena gris** en Puerto Chale (enero a marzo) [^2] o hacer el **Sardine Run** (noviembre y diciembre), salir de **safari en La Ventana**, donde hay ballena jorobada de septiembre a abril [^3], y dejar **un día libre** por si el viento obliga a mover algo.",
		blocks: [
			{ type: "p", text: "Este es el itinerario que más recomendamos a quien viene en invierno. Está pensado para que las salidas en lancha queden al principio y haya margen para reprogramar." },
			{ type: "h2", text: "El plan día por día" },
			{ type: "table", head: ["Día", "Plan", "Por qué ese día"], rows: [
				["1", "Llegada, malecón y atardecer", "Si llegas por Los Cabos, son unas 2 h 40 por carretera desde el aeropuerto de San José del Cabo [^5]"],
				["2", "Nado con tiburón ballena", "Lo más pedido va primero, para tener días de respaldo"],
				["3", "Isla Espíritu Santo y lobos marinos", "En invierno el nado con lobos está abierto (solo se restringe de junio a agosto) [^4]"],
				["4", "Ballena gris (enero a marzo) o Sardine Run (diciembre)", "Día completo hacia el Pacífico, con salida de madrugada"],
				["5", "Día libre o safari en La Ventana", "Respaldo por viento; si todo salió bien, safari con jorobadas [^3]"],
			] },
			{ type: "h2", text: "Versión diciembre" },
			{ type: "p", text: "En diciembre el día 4 es para el **Sardine Run** en Bahía Magdalena: es el último mes de la temporada. Lee la [guía del Sardine Run](/blog/magdalena-bay-sardine-run-guide). Si vienes en fiestas, reserva con tiempo: lee [Navidad y Año Nuevo en La Paz](/blog/christmas-and-new-years-in-la-paz-mexico)." },
			{ type: "h2", text: "Versión enero a marzo" },
			{ type: "p", text: "De enero a marzo el día 4 es para la **ballena gris** en Puerto Chale, donde llegan madres y crías [^2]. Lee el [tour de ballena gris](/blog/gray-whale-tour-puerto-chale-from-la-paz)." },
			{ type: "h2", text: "Por qué dejar un día libre" },
			{ type: "ul", items: [
				"**El viento del norte** llega en episodios de 3 a 6 días [^6]; algunos días el capitán puede mover la salida.",
				"**El tiburón ballena** depende de que haya ejemplares: la Semarnat puede suspender el nado si hay menos de seis [^1].",
			] },
			{ type: "tip", text: "Si solo tienes 3 días, quédate con los días 2, 3 y 4. Lee [cuántos días quedarte en La Paz](/blog/how-many-days-in-la-paz) y nuestros [paquetes de tours](/blog/la-paz-tour-packages)." },
		],
		faq: [
			{ q: "¿Cuántos días necesito en La Paz en invierno?", a: "Con 5 días ves tiburón ballena, Espíritu Santo, ballena gris o Sardine Run y te queda un día de margen por el viento." },
			{ q: "¿Puedo ver tiburón ballena y ballena gris en el mismo viaje?", a: "Sí, de enero a marzo coinciden: el tiburón ballena va de octubre a abril [^1] y la ballena gris de enero a marzo [^2]." },
			{ q: "¿Qué hago si el viento cancela un tour?", a: "Por eso dejamos un día libre: lo movemos a ese día. Haz lo más importante al principio del viaje." },
		],
	},
	en: {
		slug: "5-day-winter-itinerary-la-paz-mexico",
		title: "5-day winter itinerary for La Paz: whale sharks, whales and islands",
		metaTitle: "5-day winter itinerary for La Paz, Mexico (December to March)",
		description: "A 5-day plan for La Paz from December to March: whale sharks, Espíritu Santo, gray whales or the Sardine Run, La Ventana and a spare day for the wind. With a December and a January version.",
		excerpt: "Five well-planned days to see the best of winter in La Paz, with a spare day in case the north wind blows.",
		coverAlt: "Rocks and sea at Espíritu Santo Island, La Paz",
		answer: "With **5 days** in La Paz in winter you can swim with **whale sharks** (season October 1 to April 30) [^1], spend a day at **Espíritu Santo Island**, see **gray whales** at Puerto Chale (January to March) [^2] or do the **Sardine Run** (November and December), go on a **La Ventana safari**, where humpbacks are around September to April [^3], and keep **one spare day** in case the wind forces a change.",
		blocks: [
			{ type: "p", text: "This is the itinerary we recommend most to winter visitors. It puts the boat trips early so there's room to reschedule." },
			{ type: "h2", text: "Day-by-day plan" },
			{ type: "table", head: ["Day", "Plan", "Why that day"], rows: [
				["1", "Arrival, malecón and sunset", "If you fly into Los Cabos, it's about 2 h 40 by road from San José del Cabo airport [^5]"],
				["2", "Whale shark swim", "The most requested trip goes first, so you have backup days"],
				["3", "Espíritu Santo Island and sea lions", "In winter swimming with sea lions is open (only restricted June to August) [^4]"],
				["4", "Gray whales (January to March) or Sardine Run (December)", "Full day to the Pacific, leaving before dawn"],
				["5", "Spare day or La Ventana safari", "Backup for wind; if all went well, a safari with humpbacks [^3]"],
			] },
			{ type: "h2", text: "December version" },
			{ type: "p", text: "In December, day 4 is the **Sardine Run** in Magdalena Bay: it's the last month of the season. Read the [Sardine Run guide](/blog/magdalena-bay-sardine-run-guide). Coming over the holidays? Book early: read [Christmas and New Year's in La Paz](/blog/christmas-and-new-years-in-la-paz-mexico)." },
			{ type: "h2", text: "January to March version" },
			{ type: "p", text: "From January to March, day 4 is for **gray whales** at Puerto Chale, where mothers and calves arrive [^2]. Read about the [gray whale tour](/blog/gray-whale-tour-puerto-chale-from-la-paz)." },
			{ type: "h2", text: "Why keep a spare day" },
			{ type: "ul", items: [
				"**The north wind** arrives in 3- to 6-day events [^6]; some days the captain may move the trip.",
				"**Whale sharks** have to be there: Semarnat can suspend swimming if there are fewer than six [^1].",
			] },
			{ type: "tip", text: "Only have 3 days? Keep days 2, 3 and 4. Read [how many days to spend in La Paz](/blog/how-many-days-in-la-paz) and our [tour packages](/blog/la-paz-tour-packages)." },
		],
		faq: [
			{ q: "How many days do I need in La Paz in winter?", a: "With 5 days you can see whale sharks, Espíritu Santo, gray whales or the Sardine Run, and keep a spare day for the wind." },
			{ q: "Can I see whale sharks and gray whales on the same trip?", a: "Yes, they overlap January to March: whale sharks run October to April [^1] and gray whales January to March [^2]." },
			{ q: "What if the wind cancels a tour?", a: "That's why we keep a spare day: we move it there. Do the most important trip early in your stay." },
		],
	},
}
