import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { V } from "../fuentes-vuelos"

export const navidadLosCabosEscapadaLaPaz: BlogPost = {
	id: "navidad-los-cabos-escapada-la-paz",
	category: "destinos",
	date: "2026-12-02",
	cover: "/images/blog/tiburon-ballena-visto-desde-dron-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-bahia-magdalena"],
	related: ["cabo-a-la-paz-en-un-dia", "navidad-y-ano-nuevo-la-paz", "la-paz-o-los-cabos", "la-paz-en-diciembre"],
	sources: fuentes(T.osrmCabo, V.osrm, T.tiburonTemporada, T.canadaManejo, T.unescoGolfo, T.smnLaPaz),
	es: {
		slug: "navidad-en-los-cabos-escapada-a-la-paz",
		title: "Navidad en Los Cabos: escápate a La Paz a nadar con tiburón ballena",
		metaTitle: "Navidad en Los Cabos: escapada a La Paz con tiburón ballena",
		description: "Si pasas las fiestas en Los Cabos, La Paz está a unas 2 h 15 de Cabo San Lucas. Cómo armar una escapada de uno o dos días en diciembre: tiburón ballena, Espíritu Santo y Sardine Run.",
		excerpt: "Las fiestas en Cabo, un par de días en La Paz: tiburones ballena, islas y un malecón tranquilo a poco más de dos horas.",
		coverAlt: "Tiburón ballena visto desde dron en Baja California Sur",
		answer: "Si pasas Navidad o Año Nuevo en Los Cabos, **La Paz está a unos 160 km (cerca de 2 h 15) de Cabo San Lucas** [^1] y a unas **2 h 40 del aeropuerto de San José del Cabo** [^2]. En diciembre está abierta la temporada de **tiburón ballena** [^3], así que se puede hacer en un día. Para sumar **Isla Espíritu Santo** o el **Sardine Run**, quédate **una o dos noches** en La Paz y evita manejar de noche [^4].",
		blocks: [
			{ type: "p", text: "Muchas familias pasan las fiestas en Cabo San Lucas o San José del Cabo y buscan algo distinto a la alberca del hotel. La Paz es la escapada más fácil: otra cara de Baja, menos gente y el Mar de Cortés en temporada alta de vida silvestre." },
			{ type: "h2", text: "Cuánto se hace" },
			{ type: "table", head: ["Desde", "Distancia a La Paz", "Tiempo en auto"], rows: [
				["Cabo San Lucas", "≈ 160 km", "≈ 2 h 15 [^1]"],
				["Aeropuerto de San José del Cabo", "≈ 194 km", "≈ 2 h 40 [^2]"],
			] },
			{ type: "p", text: "Sal temprano y regresa de día: las recomendaciones oficiales para manejar en México piden evitar la carretera de noche [^4]. En diciembre oscurece temprano, así que planea con margen." },
			{ type: "h2", text: "Tres formas de armar la escapada" },
			{ type: "table", head: ["Plan", "Qué incluye", "Para quién"], rows: [
				["En un día", "Nado con tiburón ballena y comida en el malecón", "Quien no quiere cambiar de hotel. Lee [de Cabo a La Paz en un día](/blog/day-trip-from-cabo-san-lucas-to-la-paz)"],
				["Una noche", "Tiburón ballena el primer día y Espíritu Santo el segundo", "La opción que más recomendamos"],
				["Dos noches", "Lo anterior más el Sardine Run en Bahía Magdalena", "Quien busca la experiencia más salvaje de diciembre"],
			] },
			{ type: "h2", text: "Qué hacer en La Paz en diciembre" },
			{ type: "ul", items: [
				"**Tiburón ballena:** la temporada va del 1 de octubre al 30 de abril [^3]. Deja margen: la Semarnat puede suspender el nado si hay menos de seis ejemplares [^3].",
				"**Isla Espíritu Santo:** islas y lobos marinos en un sitio Patrimonio Mundial de la UNESCO [^5]. Lee [qué esperar del tour](/blog/espiritu-santo-island-tour-what-to-expect).",
				"**Sardine Run:** solo en noviembre y diciembre. Lee la [guía del Sardine Run](/blog/magdalena-bay-sardine-run-guide).",
			] },
			{ type: "p", text: "El clima ayuda: en diciembre La Paz promedia máximas de 25.5 °C y casi no llueve [^6]." },
			{ type: "tip", text: "Del 20 de diciembre al 6 de enero las salidas se llenan. Reserva antes de llegar y confirma la disponibilidad del 24, 25, 31 y 1. Lee [Navidad y Año Nuevo en La Paz](/blog/christmas-and-new-years-in-la-paz-mexico)." },
		],
		faq: [
			{ q: "¿Cuánto se hace de Los Cabos a La Paz?", a: "Unos 160 km y cerca de 2 h 15 desde Cabo San Lucas [^1]; unas 2 h 40 desde el aeropuerto de San José del Cabo [^2]." },
			{ q: "¿Se puede nadar con tiburón ballena en Navidad viniendo de Cabo?", a: "Sí: la temporada va del 1 de octubre al 30 de abril [^3] y el tour cabe en un día desde Cabo. Confirma la disponibilidad de los días festivos." },
			{ q: "¿Vale la pena quedarse a dormir en La Paz?", a: "Sí, si quieres más de un tour: con una noche haces tiburón ballena y Espíritu Santo sin manejar de noche [^4]." },
		],
	},
	en: {
		slug: "christmas-in-los-cabos-day-trip-to-la-paz",
		title: "Christmas in Los Cabos: escape to La Paz to swim with whale sharks",
		metaTitle: "Christmas in Los Cabos: a getaway to La Paz with whale sharks",
		description: "Spending the holidays in Los Cabos? La Paz is about 2 h 15 from Cabo San Lucas. How to plan a one- or two-day December getaway: whale sharks, Espíritu Santo and the Sardine Run.",
		excerpt: "The holidays in Cabo, a couple of days in La Paz: whale sharks, islands and a quiet malecón just over two hours away.",
		coverAlt: "Whale shark seen from a drone in Baja California Sur",
		answer: "If you're spending Christmas or New Year's in Los Cabos, **La Paz is about 160 km (100 miles, roughly 2 h 15) from Cabo San Lucas** [^1] and about **2 h 40 from San José del Cabo airport** [^2]. In December **whale shark** season is open [^3], so you can do it in a day. To add **Espíritu Santo Island** or the **Sardine Run**, stay **one or two nights** in La Paz and avoid driving at night [^4].",
		blocks: [
			{ type: "p", text: "Many families spend the holidays in Cabo San Lucas or San José del Cabo and look for something beyond the hotel pool. La Paz is the easiest getaway: another side of Baja, fewer crowds and the Sea of Cortez in peak wildlife season." },
			{ type: "h2", text: "How far it is" },
			{ type: "table", head: ["From", "Distance to La Paz", "Driving time"], rows: [
				["Cabo San Lucas", "≈ 160 km / 100 mi", "≈ 2 h 15 [^1]"],
				["San José del Cabo airport", "≈ 194 km / 120 mi", "≈ 2 h 40 [^2]"],
			] },
			{ type: "p", text: "Leave early and drive back in daylight: official advice for driving in Mexico says to avoid the highway at night [^4]. In December it gets dark early, so plan with margin." },
			{ type: "h2", text: "Three ways to plan the getaway" },
			{ type: "table", head: ["Plan", "What it includes", "Best for"], rows: [
				["Day trip", "Whale shark swim and lunch on the malecón", "Those who don't want to switch hotels. Read [Cabo to La Paz in a day](/blog/day-trip-from-cabo-san-lucas-to-la-paz)"],
				["One night", "Whale sharks on day one and Espíritu Santo on day two", "The option we recommend most"],
				["Two nights", "All of the above plus the Sardine Run in Magdalena Bay", "Those after December's wildest experience"],
			] },
			{ type: "h2", text: "Things to do in La Paz in December" },
			{ type: "ul", items: [
				"**Whale sharks:** the season runs October 1 to April 30 [^3]. Leave margin: Semarnat can suspend swimming if there are fewer than six sharks [^3].",
				"**Espíritu Santo Island:** islands and sea lions in a UNESCO World Heritage site [^5]. Read [what to expect on the tour](/blog/espiritu-santo-island-tour-what-to-expect).",
				"**Sardine Run:** only in November and December. Read the [Sardine Run guide](/blog/magdalena-bay-sardine-run-guide).",
			] },
			{ type: "p", text: "The weather helps: in December La Paz averages highs of 25.5 °C (78 °F) and barely any rain [^6]." },
			{ type: "tip", text: "From December 20 to January 6 trips fill up. Book before you arrive and confirm availability for the 24th, 25th, 31st and 1st. Read [Christmas and New Year's in La Paz](/blog/christmas-and-new-years-in-la-paz-mexico)." },
		],
		faq: [
			{ q: "How far is Los Cabos from La Paz?", a: "About 160 km (100 miles) and roughly 2 h 15 from Cabo San Lucas [^1]; about 2 h 40 from San José del Cabo airport [^2]." },
			{ q: "Can I swim with whale sharks at Christmas coming from Cabo?", a: "Yes: the season runs October 1 to April 30 [^3] and the tour fits in a day trip from Cabo. Confirm holiday availability." },
			{ q: "Is it worth staying overnight in La Paz?", a: "Yes, if you want more than one tour: with one night you can do whale sharks and Espíritu Santo without driving after dark [^4]." },
		],
	},
}
