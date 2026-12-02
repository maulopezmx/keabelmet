import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { L } from "../fuentes-lote11"

export const snorkelInviernoLaPaz: BlogPost = {
	id: "snorkel-invierno-la-paz",
	category: "actividades",
	date: "2026-12-02",
	cover: "/images/blog/snorkel-en-el-mar-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["temperatura-agua-la-paz", "que-llevar-la-paz-invierno", "snorkel-en-la-paz", "la-paz-en-enero"],
	sources: fuentes(T.oisstLaPaz, T.smnLaPaz, L.badanDangon1991, T.conanpIslotes),
	es: {
		slug: "snorkel-en-invierno-en-la-paz-temperatura-y-neopreno",
		title: "Snorkel en invierno en La Paz: temperatura del agua y qué neopreno usar",
		metaTitle: "Snorkel en invierno en La Paz: agua a 20–23 °C y qué neopreno usar",
		description: "De diciembre a marzo el agua de la bahía de La Paz está entre 20.5 y 23.4 °C. Qué neopreno usar cada mes, cómo no pasar frío y por qué el invierno sigue siendo buena época para el snorkel.",
		excerpt: "El agua baja a 20–23 °C en invierno. Con el neopreno correcto, el snorkel sigue siendo de lo mejor del viaje.",
		coverAlt: "Persona haciendo snorkel en el mar de Baja California Sur",
		answer: "En invierno el agua de la bahía de La Paz promedia **23.4 °C en diciembre, 21 °C en enero, 20.5 °C en febrero y 20.8 °C en marzo** [^1]. No es agua helada, pero después de 20 o 30 minutos se siente. Recomendamos **neopreno largo de 3 a 5 mm en diciembre** y **de 5 mm de enero a marzo**. Con eso, el snorkel en invierno es cómodo y el agua suele estar tranquila los días sin viento.",
		blocks: [
			{ type: "p", text: "Mucha gente cree que en invierno no se puede hacer snorkel en La Paz. Sí se puede: el tiburón ballena, los lobos marinos de Espíritu Santo y los arrecifes siguen ahí. Lo único que cambia es lo que te pones." },
			{ type: "h2", text: "Temperatura del agua mes a mes" },
			{ type: "table", head: ["Mes", "Promedio en la bahía", "Rango típico", "Neopreno"], rows: [
				["Diciembre", "23.4 °C [^1]", "22.0 – 24.9 °C", "Largo 3–5 mm"],
				["Enero", "21.0 °C [^1]", "19.8 – 22.3 °C", "Largo 5 mm"],
				["Febrero", "20.5 °C [^1]", "19.4 – 21.8 °C", "Largo 5 mm (el mes más frío)"],
				["Marzo", "20.8 °C [^1]", "19.7 – 21.9 °C", "Largo 5 mm"],
			] },
			{ type: "p", text: "Para la tabla de todo el año, lee [temperatura del agua en La Paz mes a mes](/blog/la-paz-water-temperature-by-month)." },
			{ type: "h2", text: "Por qué se siente más frío de lo que dice el termómetro" },
			{ type: "ul", items: [
				"**El viento:** en invierno sopla del noroeste con aire frío y seco [^3]. Al salir del agua mojado, la sensación baja mucho.",
				"**Las mañanas:** la mínima promedio es de 13.9 °C en diciembre y 12.3 °C en enero [^2], y las salidas en lancha son temprano.",
				"**El tiempo en el agua:** en el tiburón ballena o con los lobos marinos entras y sales varias veces. Cada salida enfría.",
			] },
			{ type: "h2", text: "Cómo no pasar frío" },
			{ type: "ol", items: [
				"**Usa neopreno largo**, no corto. En nuestros tours lo prestamos.",
				"**Lleva una licra debajo** si eres friolento: suma calor y evita rozaduras.",
				"**Sécate y abrígate entre entradas:** una toalla y un rompevientos en la lancha hacen la diferencia.",
				"**Come algo antes:** con el estómago vacío se pasa más frío (y uno se marea más).",
			] },
			{ type: "h2", text: "Qué ver en invierno" },
			{ type: "ul", items: [
				"**Tiburón ballena** en la bahía de La Paz. Lee [cuándo nadar con tiburón ballena](/blog/when-to-swim-with-whale-sharks-in-la-paz).",
				"**Lobos marinos** en Los Islotes: el nado solo se restringe del 1 de junio al 31 de agosto [^4], así que en invierno está abierto.",
				"**Peces de arrecife** en Espíritu Santo. Lee [qué peces vas a ver](/blog/fish-you-will-see-snorkeling-in-la-paz).",
			] },
			{ type: "tip", text: "Los días de viento del norte el mar se pica y la visibilidad baja. Si puedes elegir, haz el snorkel en un día tranquilo: lee [el viento Norte y los tours](/blog/el-norte-wind-la-paz-la-ventana-tours)." },
		],
		faq: [
			{ q: "¿Se puede hacer snorkel en La Paz en invierno?", a: "Sí. El agua está entre 20.5 y 23.4 °C de diciembre a marzo [^1]; con neopreno largo se disfruta." },
			{ q: "¿Qué neopreno necesito en enero?", a: "Recomendamos uno largo de 5 mm: en enero el agua promedia 21 °C [^1]." },
			{ q: "¿Cuál es el mes con el agua más fría?", a: "Febrero, con unos 20.5 °C en promedio en la bahía de La Paz [^1]." },
		],
	},
	en: {
		slug: "winter-snorkeling-in-la-paz-water-temperature-and-wetsuits",
		title: "Winter snorkeling in La Paz: water temperature and which wetsuit to wear",
		metaTitle: "Winter snorkeling in La Paz: 69–74 °F water and which wetsuit to use",
		description: "From December to March the water in La Paz bay is 20.5–23.4 °C (69–74 °F). Which wetsuit to wear each month, how to stay warm and why winter is still a great time to snorkel.",
		excerpt: "The water drops to 69–74 °F in winter. With the right wetsuit, snorkeling is still one of the highlights of the trip.",
		coverAlt: "Person snorkeling in the sea of Baja California Sur",
		answer: "In winter the water in La Paz bay averages **23.4 °C (74 °F) in December, 21 °C (70 °F) in January, 20.5 °C (69 °F) in February and 20.8 °C (69 °F) in March** [^1]. It's not freezing, but after 20 or 30 minutes you feel it. We recommend a **3–5 mm full wetsuit in December** and **5 mm from January to March**. With that, winter snorkeling is comfortable, and the water is usually calm on days without wind.",
		blocks: [
			{ type: "p", text: "Many people think you can't snorkel in La Paz in winter. You can: whale sharks, Espíritu Santo's sea lions and the reefs are all still there. The only thing that changes is what you wear." },
			{ type: "h2", text: "Water temperature by month" },
			{ type: "table", head: ["Month", "Bay average", "Typical range", "Wetsuit"], rows: [
				["December", "23.4 °C / 74 °F [^1]", "22.0 – 24.9 °C", "Full 3–5 mm"],
				["January", "21.0 °C / 70 °F [^1]", "19.8 – 22.3 °C", "Full 5 mm"],
				["February", "20.5 °C / 69 °F [^1]", "19.4 – 21.8 °C", "Full 5 mm (coldest month)"],
				["March", "20.8 °C / 69 °F [^1]", "19.7 – 21.9 °C", "Full 5 mm"],
			] },
			{ type: "p", text: "For the full-year table, read [La Paz water temperature by month](/blog/la-paz-water-temperature-by-month)." },
			{ type: "h2", text: "Why it feels colder than the thermometer says" },
			{ type: "ul", items: [
				"**The wind:** in winter it blows from the northwest with cool, dry air [^3]. Getting out of the water wet, it feels much colder.",
				"**The mornings:** the average low is 13.9 °C (57 °F) in December and 12.3 °C (54 °F) in January [^2], and boat trips leave early.",
				"**Time in the water:** with whale sharks or sea lions you get in and out several times. Every exit chills you.",
			] },
			{ type: "h2", text: "How to stay warm" },
			{ type: "ol", items: [
				"**Wear a full wetsuit**, not a shorty. We provide one on our tours.",
				"**Wear a rash guard underneath** if you get cold easily: it adds warmth and prevents chafing.",
				"**Dry off and cover up between swims:** a towel and a windbreaker on the boat make a difference.",
				"**Eat something first:** on an empty stomach you get colder (and more seasick).",
			] },
			{ type: "h2", text: "What you'll see in winter" },
			{ type: "ul", items: [
				"**Whale sharks** in La Paz bay. Read [when to swim with whale sharks](/blog/when-to-swim-with-whale-sharks-in-la-paz).",
				"**Sea lions** at Los Islotes: swimming is only restricted June 1 to August 31 [^4], so it's open in winter.",
				"**Reef fish** at Espíritu Santo. Read [which fish you'll see](/blog/fish-you-will-see-snorkeling-in-la-paz).",
			] },
			{ type: "tip", text: "On north-wind days the sea gets choppy and visibility drops. If you can choose, snorkel on a calm day: read [the Norte wind and tours](/blog/el-norte-wind-la-paz-la-ventana-tours)." },
		],
		faq: [
			{ q: "Can you snorkel in La Paz in winter?", a: "Yes. The water is 20.5–23.4 °C (69–74 °F) from December to March [^1]; with a full wetsuit it's enjoyable." },
			{ q: "What wetsuit do I need in January?", a: "We recommend a 5 mm full wetsuit: in January the water averages 21 °C (70 °F) [^1]." },
			{ q: "Which month has the coldest water?", a: "February, at about 20.5 °C (69 °F) on average in La Paz bay [^1]." },
		],
	},
}
