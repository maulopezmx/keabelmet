import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosOrangeCounty: BlogPost = {
	id: "vuelos-orange-county",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/gallery/vistapanga.jpeg",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-los-angeles", "vuelos-san-diego", "vuelos-estados-unidos-los-cabos"],
	sources: fuentes(V.swSNA, V.wikiSJD, V.wikiMEX, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-orange-county-santa-ana-a-los-cabos",
		title: "Vuelos de Orange County (SNA, John Wayne) a Los Cabos y La Paz",
		metaTitle: "Vuelos de Orange County (SNA) a Los Cabos: Southwest diario",
		description: "Southwest vuela directo del aeropuerto John Wayne de Orange County a Los Cabos todos los días, en unas 2 h 25 min. Cómo seguir a La Paz y cuándo conviene LAX.",
		excerpt: "Un vuelo diario de 2 h 25 min con Southwest. Y si quieres aterrizar en La Paz, LAX está a la mano.",
		coverAlt: "Panga navegando en el Mar de Cortés",
		answer: "Desde **Orange County (SNA, aeropuerto John Wayne)**, **Southwest** vuela directo a **Los Cabos (SJD)** **una vez al día**, en unas **2 h 25 min** y **877 millas** [^1] [^2]. Para aterrizar directo en **La Paz**, la opción cercana es el vuelo de Alaska desde **Los Ángeles**. De Los Cabos a La Paz hay **194 km** [^4].",
		blocks: [
			{ type: "p", text: "Si vives en el condado de Orange, John Wayne te evita el tráfico de LAX y tiene vuelo directo diario a Los Cabos." },
			{ type: "h2", text: "Vuelos desde SNA" },
			{ type: "table", head: ["", "Orange County → Los Cabos (Southwest)"], rows: [
				["Tiempo de vuelo", "≈ 2 h 25 min [^1]"],
				["Distancia", "877 millas, unos 1,410 km [^1]"],
				["Frecuencia", "Un vuelo directo al día, también en fin de semana [^1]"],
			] },
			{ type: "p", text: "Aeroméxico anunció vuelos de Orange County a Ciudad de México a partir del 11 de enero de 2027 [^3], una futura opción para conectar a La Paz." },
			{ type: "h2", text: "¿Y para llegar a La Paz?" },
			{ type: "p", text: "Desde Los Cabos son unos **194 km**, cerca de 2 h 40 min en auto [^4]. Si prefieres aterrizar en La Paz, revisa el vuelo directo de Alaska desde [Los Ángeles](/blog/flights-from-los-angeles-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur no cambia de horario en verano [^5]: en invierno va una hora adelante de Orange County; en el verano de EE. UU., misma hora." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Orange County a Los Cabos?", a: "Sí, con Southwest, un vuelo al día de unas 2 h 25 min [^1] [^2]." },
			{ q: "¿Hay vuelos de Orange County a La Paz?", a: "No directos. Se llega por Los Cabos (194 km de carretera) [^4] o volando desde LAX con Alaska." },
			{ q: "¿Cuánto dura el vuelo de Orange County a Los Cabos?", a: "Unas 2 h 25 min [^1]." },
		],
	},
	en: {
		slug: "flights-from-orange-county-santa-ana-to-los-cabos",
		title: "Flights from Orange County (SNA, John Wayne) to Los Cabos and La Paz",
		metaTitle: "Orange County (SNA) to Los Cabos flights: daily Southwest nonstop",
		description: "Southwest flies nonstop from Orange County's John Wayne Airport to Los Cabos every day, in about 2 h 25 min. How to continue to La Paz and when LAX makes sense.",
		excerpt: "A daily 2 h 25 min nonstop on Southwest. And if you want to land in La Paz, LAX is close by.",
		coverAlt: "Panga sailing in the Sea of Cortez",
		answer: "From **Orange County (SNA, John Wayne Airport)**, **Southwest** flies nonstop to **Los Cabos (SJD)** **once a day**, about **2 h 25 min** and **877 miles** [^1] [^2]. To land in **La Paz** itself, the nearby option is Alaska's nonstop from **Los Angeles**. From Los Cabos to La Paz it's **194 km** (120 miles) [^4].",
		blocks: [
			{ type: "p", text: "If you live in Orange County, John Wayne saves you LAX traffic and has a daily nonstop to Los Cabos." },
			{ type: "h2", text: "Flights from SNA" },
			{ type: "table", head: ["", "Orange County → Los Cabos (Southwest)"], rows: [
				["Flight time", "≈ 2 h 25 min [^1]"],
				["Distance", "877 miles [^1]"],
				["Frequency", "One nonstop a day, weekends included [^1]"],
			] },
			{ type: "p", text: "Aeroméxico has announced Orange County–Mexico City flights starting January 11, 2027 [^3], a future option for connecting to La Paz." },
			{ type: "h2", text: "What about La Paz?" },
			{ type: "p", text: "From Los Cabos it's about **194 km** (120 miles), roughly 2 h 40 min by car [^4]. If you'd rather land in La Paz, check Alaska's nonstop from [Los Angeles](/blog/flights-from-los-angeles-to-la-paz-and-los-cabos)." },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur doesn't change its clocks in summer [^5]: in winter it's one hour ahead of Orange County; during US daylight saving time, same time." },
		],
		faq: [
			{ q: "Are there nonstop flights from Orange County to Los Cabos?", a: "Yes, on Southwest, one flight a day of about 2 h 25 min [^1] [^2]." },
			{ q: "Are there flights from Orange County to La Paz?", a: "Not nonstop. Go via Los Cabos (194 km of road) [^4] or fly Alaska from LAX." },
			{ q: "How long is the flight from Orange County to Los Cabos?", a: "About 2 h 25 min [^1]." },
		],
	},
}
