import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { L } from "../fuentes-lote11"

export const queLlevarLaPazInvierno: BlogPost = {
	id: "que-llevar-la-paz-invierno",
	category: "planea",
	date: "2026-12-02",
	cover: "/images/blog/grupo-en-tour-en-lancha-keabelmet-la-paz.webp",
	experiences: ["tiburon-ballena", "tour-ballena-gris", "safari-bahia-magdalena", "tour-espiritu-santo"],
	related: ["que-llevar-tour-lancha", "la-paz-en-diciembre", "la-paz-en-enero", "snorkel-invierno-la-paz"],
	sources: fuentes(T.smnLaPaz, T.oisstLaPaz, L.badanDangon1991, T.cdcMareo),
	es: {
		slug: "que-llevar-a-la-paz-en-invierno",
		title: "Qué llevar a La Paz en invierno (diciembre a febrero)",
		metaTitle: "Qué llevar a La Paz en invierno: ropa y lista para los tours",
		description: "En invierno La Paz tiene días de 25 °C y madrugadas de 12–14 °C, y el mar está a 21–23 °C. Lista de qué llevar para la ciudad, las lanchas y las salidas de madrugada a Puerto Chale.",
		excerpt: "Días de playa, madrugadas frías y viento en la lancha. Esta es la lista para no pasar frío (ni calor) en invierno.",
		coverAlt: "Grupo en un tour en lancha de Keabelmet en La Paz",
		answer: "En invierno La Paz tiene días cálidos, con máximas de unos **25 °C**, pero mínimas de **12 a 14 °C** [^1], y el mar está entre **21 y 23 °C** [^2]. Lleva **ropa de verano para el día**, una **chamarra ligera o rompevientos** para las mañanas y la lancha, y **sudadera** si vas a las salidas de madrugada. Para el agua, una **licra de manga larga**; en los tours de snorkel recomendamos neopreno largo.",
		blocks: [
			{ type: "p", text: "El error más común en invierno es empacar solo ropa de playa. Los días son de verano, pero en la lancha, con el viento y a las 6 de la mañana, se siente el frío. Esta es la lista que le recomendamos a nuestros viajeros." },
			{ type: "h2", text: "Por qué se siente frío en la lancha" },
			{ type: "ul", items: [
				"**Las madrugadas son frescas:** en diciembre la mínima promedio es de 13.9 °C y en enero de 12.3 °C [^1].",
				"**El viento enfría:** en invierno el viento del noroeste trae aire frío y seco del desierto [^3].",
				"**Sales mojado del agua:** el mar ronda los 23 °C en diciembre y 21 °C en enero [^2], y con viento la sensación baja.",
			] },
			{ type: "h2", text: "Lista para el viaje" },
			{ type: "table", head: ["Para…", "Lleva"], rows: [
				["El día en la ciudad y la playa", "Playeras, shorts, sandalias, sombrero y lentes de sol"],
				["Las noches", "Pantalón largo y una sudadera"],
				["La lancha", "Rompevientos o chamarra ligera, gorra que no se vuele"],
				["Salidas de madrugada (Puerto Chale, Bahía Magdalena)", "Sudadera y chamarra; en el camión hace frío al salir"],
				["El agua", "Traje de baño y licra de manga larga; toalla de microfibra"],
				["Cuidar el mar", "Bloqueador biodegradable"],
			] },
			{ type: "p", text: "En nuestros tours de snorkel y tiburón ballena prestamos el equipo; en invierno recomendamos neopreno largo. Lee [snorkel en invierno: temperatura del agua y neopreno](/blog/winter-snorkeling-in-la-paz-water-temperature-and-wetsuits)." },
			{ type: "h2", text: "Si te mareas" },
			{ type: "p", text: "En invierno, con viento, el mar puede estar movido. Si te mareas fácil, toma la pastilla **antes** de subir a la lancha [^4]. Lee [¿me voy a marear en la lancha?](/blog/will-i-get-seasick-on-the-boat-tips)." },
			{ type: "tip", text: "Para la lista completa de un día en lancha (agua, snacks, cámara y dinero), lee [qué llevar a un tour en lancha](/blog/what-to-bring-on-a-boat-tour-in-la-paz)." },
		],
		faq: [
			{ q: "¿Necesito chamarra en La Paz en invierno?", a: "Sí, una ligera: las mínimas promedian 13.9 °C en diciembre y 12.3 °C en enero [^1], y en la lancha el viento enfría." },
			{ q: "¿Qué ropa llevo para un tour en lancha en invierno?", a: "Traje de baño, licra de manga larga, rompevientos, gorra y bloqueador biodegradable; para el snorkel recomendamos neopreno largo." },
			{ q: "¿Qué tan fría está el agua en invierno?", a: "Unos 23.4 °C en diciembre y 21 °C en enero en la bahía de La Paz [^2]." },
		],
	},
	en: {
		slug: "what-to-pack-for-la-paz-in-winter",
		title: "What to pack for La Paz in winter (December to February)",
		metaTitle: "What to pack for La Paz, Mexico in winter: clothes and tour list",
		description: "In winter La Paz has 78 °F days and 54–57 °F early mornings, and the sea is 70–74 °F. A packing list for the city, the boats and the predawn trips to Puerto Chale.",
		excerpt: "Beach days, cold mornings and wind on the boat. This is the list so you're neither cold nor hot in winter.",
		coverAlt: "Group on a Keabelmet boat tour in La Paz",
		answer: "In winter La Paz has warm days, with highs around **25 °C (78 °F)**, but lows of **12 to 14 °C (54–57 °F)** [^1], and the sea is **21 to 23 °C (70–74 °F)** [^2]. Pack **summer clothes for the day**, a **light jacket or windbreaker** for mornings and the boat, and a **sweater** for predawn trips. For the water, a **long-sleeve rash guard**; on snorkel tours we recommend a full wetsuit.",
		blocks: [
			{ type: "p", text: "The most common winter mistake is packing only beach clothes. Days feel like summer, but on a boat, in the wind, at 6 a.m., you feel the cold. This is the list we recommend to our travelers." },
			{ type: "h2", text: "Why you feel cold on the boat" },
			{ type: "ul", items: [
				"**Early mornings are cool:** the average low is 13.9 °C (57 °F) in December and 12.3 °C (54 °F) in January [^1].",
				"**The wind chills you:** in winter, northwesterly wind brings cool, dry desert air [^3].",
				"**You get out of the water wet:** the sea is around 23 °C (74 °F) in December and 21 °C (70 °F) in January [^2], and the wind makes it feel colder.",
			] },
			{ type: "h2", text: "Packing list" },
			{ type: "table", head: ["For…", "Bring"], rows: [
				["Days in town and at the beach", "T-shirts, shorts, sandals, hat and sunglasses"],
				["Evenings", "Long pants and a sweater"],
				["The boat", "Windbreaker or light jacket, a cap that won't blow away"],
				["Predawn trips (Puerto Chale, Magdalena Bay)", "Sweater and jacket; it's cold in the van when you leave"],
				["The water", "Swimsuit and long-sleeve rash guard; microfiber towel"],
				["Caring for the sea", "Reef-safe sunscreen"],
			] },
			{ type: "p", text: "On our snorkel and whale shark tours we provide the gear; in winter we recommend a full wetsuit. Read [winter snorkeling: water temperature and wetsuits](/blog/winter-snorkeling-in-la-paz-water-temperature-and-wetsuits)." },
			{ type: "h2", text: "If you get seasick" },
			{ type: "p", text: "In winter, with wind, the sea can be choppy. If you get seasick easily, take the pill **before** boarding [^4]. Read [will I get seasick on the boat?](/blog/will-i-get-seasick-on-the-boat-tips)." },
			{ type: "tip", text: "For the full list for a boat day (water, snacks, camera and cash), read [what to bring on a boat tour](/blog/what-to-bring-on-a-boat-tour-in-la-paz)." },
		],
		faq: [
			{ q: "Do I need a jacket in La Paz in winter?", a: "Yes, a light one: lows average 13.9 °C (57 °F) in December and 12.3 °C (54 °F) in January [^1], and the wind on the boat chills you." },
			{ q: "What should I wear on a boat tour in winter?", a: "Swimsuit, long-sleeve rash guard, windbreaker, cap and reef-safe sunscreen; for snorkeling we recommend a full wetsuit." },
			{ q: "How cold is the water in winter?", a: "About 23.4 °C (74 °F) in December and 21 °C (70 °F) in January in La Paz bay [^2]." },
		],
	},
}
