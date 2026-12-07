import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { L } from "../fuentes-lote11"

export const navidadYAnoNuevoLaPaz: BlogPost = {
	id: "navidad-y-ano-nuevo-la-paz",
	category: "planea",
	date: "2026-12-02",
	cover: "/images/blog/grupo-de-snorkel-en-lancha-keabelmet.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-bahia-magdalena", "safari-la-ventana"],
	related: ["la-paz-en-diciembre", "la-paz-en-enero", "reservar-tours-anticipacion", "viento-norte-la-paz"],
	sources: fuentes(T.smnLaPaz, T.oisstLaPaz, T.tiburonTemporada, L.badanDangon1991, T.urban1987),
	es: {
		slug: "navidad-y-ano-nuevo-en-la-paz",
		title: "Navidad y Año Nuevo en La Paz: cómo pasar las fiestas en el Mar de Cortés",
		metaTitle: "Navidad y Año Nuevo en La Paz, BCS: qué hacer en las fiestas",
		description: "Pasar Navidad y Año Nuevo en La Paz: días de 25 °C, tiburón ballena, Sardine Run y ballenas. Cómo planear las fiestas, cuándo reservar y por qué dejar días libres por el viento.",
		excerpt: "Navidad con tiburones ballena y Año Nuevo en una isla: cómo planear las fiestas en La Paz sin que el viento o los cupos te arruinen el plan.",
		coverAlt: "Grupo de snorkel en una lancha de Keabelmet",
		answer: "Pasar las fiestas en La Paz es cambiar el frío por días de unos **25 °C** y casi sin lluvia [^1], con el mar a unos **23 °C** [^2]. En esas fechas está abierta la temporada de **tiburón ballena** [^3], es la recta final del **Sardine Run** y hay **ballena jorobada** en el sur de la península [^5]. Son dos semanas de temporada alta: **reserva con tiempo** y deja días libres por si sopla el viento del norte, que llega en episodios de 3 a 6 días [^4].",
		blocks: [
			{ type: "p", text: "Cada año más familias y parejas eligen pasar Navidad o Año Nuevo en La Paz. Tiene sentido: el clima es perfecto para estar afuera y el Mar de Cortés está en uno de sus mejores momentos. Aquí te contamos cómo planearlo bien." },
			{ type: "h2", text: "El clima de las fiestas" },
			{ type: "p", text: "En diciembre, La Paz promedia máximas de 25.5 °C y mínimas de 13.9 °C, con solo 7 mm de lluvia en todo el mes [^1]. El mar de la bahía ronda los 23.4 °C [^2]. Traducido: días de playa, noches de suéter." },
			{ type: "h2", text: "Qué hacer en las fiestas" },
			{ type: "ul", items: [
				"**Nadar con tiburón ballena:** la temporada va del 1 de octubre al 30 de abril [^3]. Es la experiencia más pedida en estas fechas.",
				"**Sardine Run en Bahía Magdalena:** la temporada es noviembre y diciembre; las últimas salidas del año caen justo en las fiestas.",
				"**Isla Espíritu Santo:** un día de islas, lobos marinos y playa para empezar el año.",
				"**Safari en La Ventana:** en el sur de la península es temporada de ballena jorobada [^5].",
			] },
			{ type: "h2", text: "Cómo planear las fiestas sin estrés" },
			{ type: "ol", items: [
				"**Reserva con tiempo.** Del 20 de diciembre al 6 de enero es temporada alta y las salidas se llenan. Lee [¿reservar con anticipación o al llegar?](/blog/booking-tours-in-la-paz-in-advance-or-last-minute).",
				"**Pregunta qué días operamos.** El 24, el 25, el 31 de diciembre y el 1 de enero conviene confirmar la disponibilidad antes de planear.",
				"**Deja días libres.** En invierno el viento del noroeste llega en episodios de 3 a 6 días [^4], y la Semarnat puede suspender el nado con tiburón ballena si hay menos de seis ejemplares [^3]. Con un día de margen, nada se pierde.",
				"**Haz lo más importante al principio del viaje**, para tener días de reserva si hay que reprogramar.",
			] },
			{ type: "tip", text: "Si vienes con niños, revisa las [edades mínimas de cada tour](/blog/tours-with-kids-in-la-paz-minimum-ages). El tiburón ballena acepta niños que sepan nadar." },
			{ type: "h2", text: "¿Vienes de Los Cabos?" },
			{ type: "p", text: "Si pasas las fiestas en Los Cabos, La Paz es una escapada perfecta para un par de días. Lee [Navidad en Los Cabos: escápate a La Paz](/blog/christmas-in-los-cabos-day-trip-to-la-paz)." },
		],
		faq: [
			{ q: "¿Qué clima hace en La Paz en Navidad?", a: "En diciembre las máximas promedian 25.5 °C y las mínimas 13.9 °C, con muy poca lluvia [^1]." },
			{ q: "¿Se puede nadar con tiburón ballena en Navidad y Año Nuevo?", a: "Sí, la temporada va del 1 de octubre al 30 de abril [^3]. Confirma la disponibilidad de los días festivos al reservar." },
			{ q: "¿Con cuánto tiempo debo reservar para las fiestas?", a: "Lo antes posible: del 20 de diciembre al 6 de enero es temporada alta y las salidas se llenan." },
		],
	},
	en: {
		slug: "christmas-and-new-years-in-la-paz-mexico",
		title: "Christmas and New Year's in La Paz: spending the holidays on the Sea of Cortez",
		metaTitle: "Christmas & New Year's in La Paz, Mexico: holiday things to do",
		description: "Spending Christmas and New Year's in La Paz: 78 °F days, whale sharks, the Sardine Run and whales. How to plan the holidays, when to book and why to leave spare days for the wind.",
		excerpt: "Christmas with whale sharks and New Year's on an island: how to plan the holidays in La Paz without wind or full trips ruining it.",
		coverAlt: "Snorkel group on a Keabelmet boat",
		answer: "Spending the holidays in La Paz means trading the cold for days around **25 °C (78 °F)** with almost no rain [^1], and the sea around **23 °C (74 °F)** [^2]. **Whale shark** season is open [^3], it's the final stretch of the **Sardine Run**, and there are **humpback whales** in the south of the peninsula [^5]. It's two weeks of high season: **book early** and leave spare days in case the north wind blows, which arrives in 3- to 6-day events [^4].",
		blocks: [
			{ type: "p", text: "Every year more families and couples choose to spend Christmas or New Year's in La Paz. It makes sense: the weather is perfect for being outdoors and the Sea of Cortez is at one of its best moments. Here's how to plan it well." },
			{ type: "h2", text: "Holiday weather" },
			{ type: "p", text: "In December, La Paz averages highs of 25.5 °C (78 °F) and lows of 13.9 °C (57 °F), with just 7 mm of rain all month [^1]. The bay sits around 23.4 °C (74 °F) [^2]. Translation: beach days, sweater nights." },
			{ type: "h2", text: "Things to do over the holidays" },
			{ type: "ul", items: [
				"**Swim with whale sharks:** the season runs October 1 to April 30 [^3]. It's the most requested experience on these dates.",
				"**Sardine Run in Magdalena Bay:** the season is November and December; the last trips of the year fall right on the holidays.",
				"**Espíritu Santo Island:** a day of islands, sea lions and beach to start the year.",
				"**La Ventana safari:** it's humpback whale season in the south of the peninsula [^5].",
			] },
			{ type: "h2", text: "How to plan the holidays stress-free" },
			{ type: "ol", items: [
				"**Book early.** December 20 to January 6 is high season and trips fill up. Read [book in advance or on arrival?](/blog/booking-tours-in-la-paz-in-advance-or-last-minute).",
				"**Ask which days we operate.** For December 24, 25, 31 and January 1, confirm availability before you plan.",
				"**Leave spare days.** In winter, northwesterly wind arrives in 3- to 6-day events [^4], and Semarnat can suspend whale shark swimming if there are fewer than six sharks [^3]. With a day of margin, nothing is lost.",
				"**Do the most important thing early in your trip**, so you have backup days if something needs rescheduling.",
			] },
			{ type: "tip", text: "Coming with kids? Check the [minimum ages for each tour](/blog/tours-with-kids-in-la-paz-minimum-ages). The whale shark tour accepts kids who can swim." },
			{ type: "h2", text: "Coming from Los Cabos?" },
			{ type: "p", text: "If you're spending the holidays in Los Cabos, La Paz is a perfect getaway for a couple of days. Read [Christmas in Los Cabos: escape to La Paz](/blog/christmas-in-los-cabos-day-trip-to-la-paz)." },
		],
		faq: [
			{ q: "What's the weather like in La Paz at Christmas?", a: "In December highs average 25.5 °C (78 °F) and lows 13.9 °C (57 °F), with very little rain [^1]." },
			{ q: "Can you swim with whale sharks at Christmas and New Year's?", a: "Yes, the season runs October 1 to April 30 [^3]. Confirm holiday availability when you book." },
			{ q: "How far ahead should I book for the holidays?", a: "As early as possible: December 20 to January 6 is high season and trips fill up." },
		],
	},
}
