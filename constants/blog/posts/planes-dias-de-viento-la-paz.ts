import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"
import { L } from "../fuentes-lote11"

export const planesDiasDeVientoLaPaz: BlogPost = {
	id: "planes-dias-de-viento-la-paz",
	category: "planea",
	date: "2026-12-02",
	cover: "/images/blog/pelicanos-pardos-volando-sobre-el-mar-baja-california-sur.jpg",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["viento-norte-la-paz", "itinerario-invierno-la-paz", "mareo-en-lancha", "que-hacer-la-ventana"],
	sources: fuentes(L.badanDangon1991, T.tiburonTemporada, T.cdcMareo),
	es: {
		slug: "que-hacer-en-la-paz-si-hay-viento-y-cierran-el-puerto",
		title: "Qué hacer en La Paz si hay viento y cierran el puerto",
		metaTitle: "Viento en La Paz: qué pasa con tu tour y qué hacer si cierran el puerto",
		description: "En invierno el viento del norte puede cerrar el puerto de La Paz uno o varios días. Qué pasa con tu tour si se cancela, cómo reprogramar y qué hacer en tierra mientras pasa el viento.",
		excerpt: "Cuando sopla el norte y cierran el puerto, no se pierde el viaje. Qué pasa con tu reserva y cómo aprovechar el día en tierra.",
		coverAlt: "Pelícanos pardos volando sobre el mar en Baja California Sur",
		answer: "En invierno el viento del noroeste llega en **episodios de 3 a 6 días** [^1], y algunos días la Capitanía de Puerto **cierra el puerto** a las embarcaciones pequeñas. Si eso pasa, **puedes mover tu tour a otro día o pedir el reembolso** (por eso recomendamos dejar un día libre). Mientras tanto, aprovecha el día en tierra: el malecón, el centro, la comida y, si te gusta el kite, La Ventana.",
		blocks: [
			{ type: "p", text: "Es la pregunta que más nos hacen en diciembre y enero: ¿y si hay viento? Pasa. No todos los días, pero pasa. Esto es lo que necesitas saber para que no te arruine el viaje." },
			{ type: "h2", text: "Por qué cierran el puerto" },
			{ type: "p", text: "En invierno, una zona de alta presión sobre el suroeste de Estados Unidos empuja viento frío y seco del noroeste por todo el Golfo de California, en episodios de 3 a 6 días con vientos de 8 a 12 m/s [^1]. Con ese viento el mar se pica, y cuando las condiciones no son seguras la Capitanía de Puerto cierra la navegación para lanchas. No es decisión del operador: nadie sale." },
			{ type: "p", text: "Lee más sobre el fenómeno en [el viento Norte y los tours](/blog/el-norte-wind-la-paz-la-ventana-tours)." },
			{ type: "h2", text: "Qué pasa con tu reserva" },
			{ type: "ol", items: [
				"**Te avisamos en cuanto lo sabemos**, por WhatsApp o correo.",
				"**Movemos tu tour** al siguiente día con buen pronóstico que te funcione.",
				"**Si prefieres no reprogramar**, te devolvemos tu dinero.",
			] },
			{ type: "p", text: "Con el tiburón ballena hay otra razón para dejar margen: la Semarnat puede suspender el nado si hay menos de seis ejemplares en la bahía [^2]." },
			{ type: "h2", text: "Qué hacer en tierra" },
			{ type: "ul", items: [
				"**Caminar el malecón** y ver el atardecer; con viento del norte el cielo suele quedar muy limpio.",
				"**Recorrer el centro** y comer mariscos: los días de viento son perfectos para una comida larga.",
				"**Ir a La Ventana a ver el kite:** los días de viento son justo los que buscan los kitesurfistas. Lee [qué hacer en La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding).",
				"**Planear el día siguiente:** muchas veces el viento baja y al otro día el mar amanece tranquilo.",
			] },
			{ type: "h2", text: "Si el mar está movido pero el puerto abierto" },
			{ type: "p", text: "Hay días intermedios: se puede salir, pero con ola. Si te mareas fácil, toma la pastilla **antes** de subir a la lancha [^3] y lee [¿me voy a marear en la lancha?](/blog/will-i-get-seasick-on-the-boat-tips). Si prefieres no arriesgarte, dinos y buscamos otro día." },
			{ type: "tip", text: "La mejor defensa contra el viento es el calendario: haz lo más importante al principio del viaje y deja un día libre. Mira el [itinerario de 5 días en invierno](/blog/5-day-winter-itinerary-la-paz-mexico)." },
		],
		faq: [
			{ q: "¿Qué pasa si cierran el puerto el día de mi tour?", a: "Te avisamos y puedes mover el tour a otro día o pedir el reembolso." },
			{ q: "¿Cuántos días dura el viento del norte?", a: "Suele llegar en episodios de 3 a 6 días [^1]; entre episodio y episodio hay días tranquilos." },
			{ q: "¿Quién decide si se cierra el puerto?", a: "La Capitanía de Puerto. Cuando el puerto está cerrado ninguna lancha sale, sin importar el operador." },
		],
	},
	en: {
		slug: "what-to-do-in-la-paz-when-its-windy-and-the-port-closes",
		title: "What to do in La Paz when it's windy and the port closes",
		metaTitle: "Wind in La Paz: what happens to your tour if the port closes",
		description: "In winter the north wind can close the port of La Paz for a day or more. What happens to your tour if it's cancelled, how rescheduling works and what to do on land while the wind blows.",
		excerpt: "When the north wind blows and the port closes, the trip isn't lost. What happens to your booking and how to make the most of a day on land.",
		coverAlt: "Brown pelicans flying over the sea in Baja California Sur",
		answer: "In winter, northwesterly wind arrives in **3- to 6-day events** [^1], and on some days the Port Authority **closes the port** to small boats. If that happens, **you can move your tour to another day or get a refund** (that's why we recommend a spare day). Meanwhile, enjoy a day on land: the malecón, downtown, the food and, if you like kiting, La Ventana.",
		blocks: [
			{ type: "p", text: "It's the question we get most in December and January: what if it's windy? It happens. Not every day, but it happens. Here's what you need to know so it doesn't ruin your trip." },
			{ type: "h2", text: "Why the port closes" },
			{ type: "p", text: "In winter, a high-pressure system over the southwestern US pushes cool, dry northwesterly wind down the whole Gulf of California, in 3- to 6-day events with winds of 8 to 12 m/s [^1]. The sea gets choppy, and when conditions aren't safe the Port Authority closes navigation for small boats. It's not the operator's call: nobody goes out." },
			{ type: "p", text: "Read more about it in [the Norte wind and tours](/blog/el-norte-wind-la-paz-la-ventana-tours)." },
			{ type: "h2", text: "What happens to your booking" },
			{ type: "ol", items: [
				"**We let you know as soon as we know**, by WhatsApp or email.",
				"**We move your tour** to the next day with a good forecast that works for you.",
				"**If you'd rather not reschedule**, we refund your money.",
			] },
			{ type: "p", text: "With whale sharks there's another reason to leave margin: Semarnat can suspend swimming if there are fewer than six sharks in the bay [^2]." },
			{ type: "h2", text: "What to do on land" },
			{ type: "ul", items: [
				"**Walk the malecón** and watch the sunset; north-wind days often leave the sky very clear.",
				"**Explore downtown** and eat seafood: windy days are perfect for a long lunch.",
				"**Go to La Ventana to watch the kiters:** windy days are exactly what kiteboarders are after. Read [things to do in La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding).",
				"**Plan the next day:** often the wind drops and the sea is calm the following morning.",
			] },
			{ type: "h2", text: "If the sea is rough but the port is open" },
			{ type: "p", text: "There are in-between days: you can go out, but with waves. If you get seasick easily, take the pill **before** boarding [^3] and read [will I get seasick on the boat?](/blog/will-i-get-seasick-on-the-boat-tips). If you'd rather not risk it, tell us and we'll find another day." },
			{ type: "tip", text: "The best defense against wind is your calendar: do the most important trip early and keep a spare day. See the [5-day winter itinerary](/blog/5-day-winter-itinerary-la-paz-mexico)." },
		],
		faq: [
			{ q: "What happens if the port closes on my tour day?", a: "We let you know, and you can move the tour to another day or get a refund." },
			{ q: "How long does the north wind last?", a: "It usually comes in 3- to 6-day events [^1]; between events there are calm days." },
			{ q: "Who decides whether the port closes?", a: "The Port Authority (Capitanía de Puerto). When the port is closed no boat goes out, whatever the operator." },
		],
	},
}
