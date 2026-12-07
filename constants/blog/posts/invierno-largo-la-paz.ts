import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { L } from "../fuentes-lote11"

export const inviernoLargoLaPaz: BlogPost = {
	id: "invierno-largo-la-paz",
	category: "temporadas",
	date: "2026-12-02",
	cover: "/images/blog/dos-ballenas-jorobadas-cerca-de-la-costa-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "tour-ballena-gris", "safari-bahia-magdalena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["la-paz-en-diciembre", "la-paz-en-enero", "clima-la-paz-mes-a-mes", "que-tour-elegir-invierno"],
	sources: fuentes(T.smnLaPaz, T.oisstLaPaz, T.tiburonTemporada, T.noaaGris, T.urban1987, L.badanDangon1991),
	es: {
		slug: "pasar-el-invierno-en-la-paz-calendario-de-vida-silvestre",
		title: "Pasar el invierno en La Paz: calendario de vida silvestre de diciembre a marzo",
		metaTitle: "Pasar el invierno en La Paz: qué ver cada mes (diciembre a marzo)",
		description: "Si pasas uno o varios meses del invierno en La Paz, este es el calendario: Sardine Run en diciembre, ballena gris de enero a marzo, tiburón ballena hasta abril y jorobadas en el sur. Clima y agua de cada mes.",
		excerpt: "Para quienes se quedan semanas o meses: qué ver cada mes del invierno y cómo aprovechar que tienes tiempo para elegir el día perfecto.",
		coverAlt: "Dos ballenas jorobadas cerca de la costa de Baja California Sur",
		answer: "Si pasas el invierno en La Paz, cada mes trae algo distinto: en **diciembre** el **Sardine Run** en Bahía Magdalena; de **enero a marzo** la **ballena gris** [^4]; todo el invierno el **tiburón ballena**, cuya temporada va del 1 de octubre al 30 de abril [^3]; y **ballena jorobada** en el sur de la península de septiembre a abril [^5]. El clima va de máximas de unos **25 °C** en diciembre y enero a **29 °C** en marzo [^1], y el agua baja a unos **20.5 °C** en febrero [^2].",
		blocks: [
			{ type: "p", text: "Cada invierno llegan a La Paz viajeros de Canadá, Estados Unidos y Europa que se quedan semanas o meses. Tienen una ventaja enorme: no dependen de un solo día. Pueden esperar a que el mar esté tranquilo y salir cuando todo está perfecto." },
			{ type: "h2", text: "Clima y agua mes a mes" },
			{ type: "table", head: ["Mes", "Máxima", "Mínima", "Lluvia", "Mar en la bahía"], rows: [
				["Diciembre", "25.5 °C", "13.9 °C", "7 mm", "23.4 °C"],
				["Enero", "25.3 °C", "12.3 °C", "9 mm", "21.0 °C"],
				["Febrero", "26.5 °C", "12.8 °C", "6 mm", "20.5 °C"],
				["Marzo", "29.3 °C", "13.7 °C", "<1 mm", "20.8 °C"],
			] },
			{ type: "p", text: "Temperaturas y lluvia: promedios 1991–2020 del Servicio Meteorológico Nacional [^1]. Mar: promedios 1991–2020 de datos satelitales de la NOAA [^2]." },
			{ type: "h2", text: "Calendario de vida silvestre" },
			{ type: "table", head: ["Experiencia", "Dic", "Ene", "Feb", "Mar"], rows: [
				["Sardine Run (Bahía Magdalena)", "Sí", "—", "—", "—"],
				["Ballena gris (Puerto Chale) [^4]", "—", "Sí", "Sí", "Sí"],
				["Tiburón ballena [^3]", "Sí", "Sí", "Sí", "Sí"],
				["Ballena jorobada en el sur [^5]", "Sí", "Sí", "Sí", "Sí"],
				["Lobos marinos en Espíritu Santo", "Sí", "Sí", "Sí", "Sí"],
			] },
			{ type: "h2", text: "Cómo aprovechar una estancia larga" },
			{ type: "ol", items: [
				"**Elige el día, no la fecha.** En invierno el viento del noroeste llega en episodios de 3 a 6 días [^6]. Si tienes tiempo, espera al día tranquilo.",
				"**Escríbenos con unos días de margen** y dinos tu rango de fechas: te avisamos qué día pinta mejor.",
				"**No dejes el Sardine Run para después:** solo hay en noviembre y diciembre.",
				"**Repite el tiburón ballena:** cada salida es distinta, y la Semarnat puede suspender el nado si hay menos de seis ejemplares [^3]; con más días tienes más oportunidades.",
			] },
			{ type: "tip", text: "¿Vas a estar los tres meses? Mira el [itinerario de 5 días en invierno](/blog/5-day-winter-itinerary-la-paz-mexico) como lista de pendientes y lee [qué tour elegir en invierno](/blog/which-winter-tour-to-choose-in-la-paz)." },
		],
		faq: [
			{ q: "¿Cuál es el mejor mes para pasar el invierno en La Paz?", a: "Depende de lo que quieras ver: diciembre para el Sardine Run, de enero a marzo para la ballena gris [^4]. El tiburón ballena está todo el invierno [^3]." },
			{ q: "¿Hace frío en La Paz en invierno?", a: "Los días son cálidos, con máximas de 25 a 29 °C, y las madrugadas frescas, con mínimas de 12 a 14 °C [^1]." },
			{ q: "¿Cuál es el mes con el agua más fría?", a: "Febrero, con unos 20.5 °C en la bahía [^2]." },
		],
	},
	en: {
		slug: "spending-winter-in-la-paz-mexico-wildlife-calendar",
		title: "Spending winter in La Paz: a December-to-March wildlife calendar",
		metaTitle: "Spending winter in La Paz, Mexico: what to see each month",
		description: "If you're spending one or several winter months in La Paz, here's the calendar: Sardine Run in December, gray whales January to March, whale sharks until April and humpbacks in the south. Weather and water by month.",
		excerpt: "For those staying weeks or months: what to see in each winter month, and how to use your extra time to pick the perfect day.",
		coverAlt: "Two humpback whales near the coast of Baja California Sur",
		answer: "If you spend the winter in La Paz, each month brings something different: in **December**, the **Sardine Run** in Magdalena Bay; **January to March**, **gray whales** [^4]; all winter, **whale sharks**, whose season runs October 1 to April 30 [^3]; and **humpback whales** in the south of the peninsula from September to April [^5]. Highs go from about **25 °C (77 °F)** in December and January to **29 °C (85 °F)** in March [^1], and the water drops to about **20.5 °C (69 °F)** in February [^2].",
		blocks: [
			{ type: "p", text: "Every winter, travelers from Canada, the US and Europe come to La Paz for weeks or months. They have a huge advantage: they don't depend on a single day. They can wait for calm seas and go out when everything is perfect." },
			{ type: "h2", text: "Weather and water by month" },
			{ type: "table", head: ["Month", "High", "Low", "Rain", "Bay sea temp"], rows: [
				["December", "25.5 °C / 78 °F", "13.9 °C / 57 °F", "7 mm", "23.4 °C / 74 °F"],
				["January", "25.3 °C / 78 °F", "12.3 °C / 54 °F", "9 mm", "21.0 °C / 70 °F"],
				["February", "26.5 °C / 80 °F", "12.8 °C / 55 °F", "6 mm", "20.5 °C / 69 °F"],
				["March", "29.3 °C / 85 °F", "13.7 °C / 57 °F", "<1 mm", "20.8 °C / 69 °F"],
			] },
			{ type: "p", text: "Temperatures and rain: 1991–2020 averages from Mexico's National Weather Service [^1]. Sea: 1991–2020 averages from NOAA satellite data [^2]." },
			{ type: "h2", text: "Wildlife calendar" },
			{ type: "table", head: ["Experience", "Dec", "Jan", "Feb", "Mar"], rows: [
				["Sardine Run (Magdalena Bay)", "Yes", "—", "—", "—"],
				["Gray whales (Puerto Chale) [^4]", "—", "Yes", "Yes", "Yes"],
				["Whale sharks [^3]", "Yes", "Yes", "Yes", "Yes"],
				["Humpback whales in the south [^5]", "Yes", "Yes", "Yes", "Yes"],
				["Sea lions at Espíritu Santo", "Yes", "Yes", "Yes", "Yes"],
			] },
			{ type: "h2", text: "Making the most of a long stay" },
			{ type: "ol", items: [
				"**Pick the day, not the date.** In winter, northwesterly wind arrives in 3- to 6-day events [^6]. If you have time, wait for the calm day.",
				"**Message us a few days ahead** with your date range: we'll tell you which day looks best.",
				"**Don't leave the Sardine Run for later:** it only happens in November and December.",
				"**Do the whale sharks twice:** every trip is different, and Semarnat can suspend swimming if there are fewer than six sharks [^3]; more days means more chances.",
			] },
			{ type: "tip", text: "Here all three months? Use the [5-day winter itinerary](/blog/5-day-winter-itinerary-la-paz-mexico) as a checklist and read [which winter tour to choose](/blog/which-winter-tour-to-choose-in-la-paz)." },
		],
		faq: [
			{ q: "What's the best month to spend the winter in La Paz?", a: "It depends on what you want to see: December for the Sardine Run, January to March for gray whales [^4]. Whale sharks are around all winter [^3]." },
			{ q: "Is La Paz cold in winter?", a: "Days are warm, with highs of 25–29 °C (77–85 °F), and early mornings cool, with lows of 12–14 °C (54–57 °F) [^1]." },
			{ q: "Which month has the coldest water?", a: "February, at about 20.5 °C (69 °F) in the bay [^2]." },
		],
	},
}
