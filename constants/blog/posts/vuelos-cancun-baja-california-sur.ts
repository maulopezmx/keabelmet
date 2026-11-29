import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosCancunBajaCaliforniaSur: BlogPost = {
	id: "vuelos-cancun-baja-california-sur",
	category: "planea",
	date: "2026-11-28",
	cover: "/images/blog/tiburon-ballena-visto-desde-dron-baja-california-sur.webp",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-ciudad-de-mexico", "llegar-la-paz-desde-europa", "la-paz-o-los-cabos"],
	sources: fuentes(V.wikiCUN, V.wikiSJD, V.wikiLAP, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-cancun-a-los-cabos-y-la-paz",
		title: "Vuelos de Cancún a Los Cabos y La Paz: del Caribe al Mar de Cortés",
		metaTitle: "Vuelos de Cancún a Los Cabos y La Paz: directos y con escala",
		description: "Viva vuela directo de Cancún a Los Cabos, y Volaris se suma desde el 1 de diciembre de 2026. A La Paz no hay directo: se conecta en Guadalajara, Ciudad de México o Tijuana. Opciones y diferencia de horario.",
		excerpt: "Para combinar el Caribe con la Baja Sur: directo Cancún–Los Cabos con Viva (y Volaris desde diciembre de 2026) o escala rumbo a La Paz.",
		coverAlt: "Tiburón ballena visto desde dron en Baja California Sur",
		answer: "**Viva** vuela directo de **Cancún (CUN) a Los Cabos (SJD)**, y **Volaris** empieza la ruta el **1 de diciembre de 2026** [^1]. No hay directo de Cancún a **La Paz**: conecta en **Guadalajara, Ciudad de México o Tijuana** con Viva o Volaris [^1] [^3], o vuela a Los Cabos y maneja **194 km** [^4].",
		blocks: [
			{ type: "p", text: "Muchos viajeros, sobre todo de Europa, llegan primero a Cancún y luego cruzan el país. Son unos 2,360 km en línea recta: del mar Caribe al Mar de Cortés en un solo vuelo." },
			{ type: "h2", text: "Rutas de Cancún a Baja California Sur" },
			{ type: "table", head: ["Ruta", "Aerolíneas"], rows: [
				["Cancún → Los Cabos (directo)", "Viva; Volaris desde el 1 de diciembre de 2026 [^1] [^2]"],
				["Cancún → Guadalajara → La Paz", "Viva o Volaris en ambos tramos [^1] [^3]"],
				["Cancún → Tijuana → La Paz", "Viva o Volaris en ambos tramos [^1] [^3]"],
				["Cancún → Ciudad de México → La Paz", "Aeroméxico o Volaris en ambos tramos [^1] [^3]"],
			] },
			{ type: "p", text: "Si viajas con la misma aerolínea en los dos tramos y en un solo boleto, tu equipaje va documentado hasta La Paz. Compara horarios: a veces la escala dura más que el propio vuelo." },
			{ type: "h2", text: "De Los Cabos a La Paz" },
			{ type: "p", text: "Si eliges el directo a Los Cabos, La Paz está a unos **194 km**, cerca de 2 h 40 min en auto [^4]. Para decidir dónde quedarte, lee [La Paz o Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Diferencia de horario dentro de México" },
			{ type: "p", text: "Quintana Roo está en la Zona Sureste (UTC−5) y Baja California Sur en la Zona Pacífico (UTC−7), y ninguna cambia de horario [^5]: **La Paz va 2 horas atrás de Cancún todo el año**. Volando al oeste ganas dos horas." },
			{ type: "tip", text: "Si vienes de Europa con la ruta por Cancún, lee también [cómo llegar a La Paz desde Europa](/blog/how-to-get-to-la-paz-mexico-from-europe) y las guías por ciudad, como [Madrid](/blog/flights-from-madrid-to-la-paz-and-los-cabos) o [Milán](/blog/flights-from-milan-to-la-paz-and-los-cabos)." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Cancún a Los Cabos?", a: "Sí, con Viva; Volaris empieza el 1 de diciembre de 2026 [^1]." },
			{ q: "¿Hay vuelos directos de Cancún a La Paz?", a: "No. Se conecta en Guadalajara, Ciudad de México o Tijuana [^1] [^3], o se llega por Los Cabos y 194 km de carretera [^4]." },
			{ q: "¿Qué diferencia de horario hay entre Cancún y La Paz?", a: "La Paz va 2 horas atrás de Cancún todo el año [^5]." },
		],
	},
	en: {
		slug: "flights-from-cancun-to-los-cabos-and-la-paz",
		title: "Flights from Cancún to Los Cabos and La Paz: Caribbean to the Sea of Cortez",
		metaTitle: "Cancún to Los Cabos & La Paz flights: nonstop and connections",
		description: "Viva flies nonstop from Cancún to Los Cabos, and Volaris joins on December 1, 2026. There's no nonstop to La Paz: connect in Guadalajara, Mexico City or Tijuana. Options and time difference.",
		excerpt: "To pair the Caribbean with southern Baja: Cancún–Los Cabos nonstop on Viva (and Volaris from December 2026), or a connection to La Paz.",
		coverAlt: "Whale shark seen from a drone in Baja California Sur",
		answer: "**Viva** flies nonstop from **Cancún (CUN) to Los Cabos (SJD)**, and **Volaris** starts the route on **December 1, 2026** [^1]. There's no nonstop from Cancún to **La Paz**: connect in **Guadalajara, Mexico City or Tijuana** on Viva or Volaris [^1] [^3], or fly to Los Cabos and drive **194 km** [^4].",
		blocks: [
			{ type: "p", text: "Many travelers, especially from Europe, land in Cancún first and then cross the country. It's about 2,360 km in a straight line: from the Caribbean to the Sea of Cortez on one flight." },
			{ type: "h2", text: "Cancún to Baja California Sur routes" },
			{ type: "table", head: ["Route", "Airlines"], rows: [
				["Cancún → Los Cabos (nonstop)", "Viva; Volaris from December 1, 2026 [^1] [^2]"],
				["Cancún → Guadalajara → La Paz", "Viva or Volaris on both legs [^1] [^3]"],
				["Cancún → Tijuana → La Paz", "Viva or Volaris on both legs [^1] [^3]"],
				["Cancún → Mexico City → La Paz", "Aeroméxico or Volaris on both legs [^1] [^3]"],
			] },
			{ type: "p", text: "If you fly the same airline on both legs on one ticket, your bags are checked through to La Paz. Compare schedules: sometimes the layover is longer than the flight." },
			{ type: "h2", text: "From Los Cabos to La Paz" },
			{ type: "p", text: "If you take the Los Cabos nonstop, La Paz is about **194 km** away, roughly 2 h 40 min by car [^4]. To decide where to stay, read [La Paz or Los Cabos](/blog/la-paz-or-los-cabos-where-to-stay-for-wildlife)." },
			{ type: "h2", text: "Time difference within Mexico" },
			{ type: "p", text: "Quintana Roo is in the Southeast Zone (UTC−5) and Baja California Sur in the Pacific Zone (UTC−7), and neither changes its clocks [^5]: **La Paz is 2 hours behind Cancún all year**. Flying west, you gain two hours." },
			{ type: "tip", text: "If you're coming from Europe via Cancún, also read [how to get to La Paz from Europe](/blog/how-to-get-to-la-paz-mexico-from-europe) and the city guides, like [Madrid](/blog/flights-from-madrid-to-la-paz-and-los-cabos) or [Milan](/blog/flights-from-milan-to-la-paz-and-los-cabos)." },
		],
		faq: [
			{ q: "Are there nonstop flights from Cancún to Los Cabos?", a: "Yes, on Viva; Volaris starts December 1, 2026 [^1]." },
			{ q: "Are there nonstop flights from Cancún to La Paz?", a: "No. Connect in Guadalajara, Mexico City or Tijuana [^1] [^3], or go via Los Cabos and 194 km of road [^4]." },
			{ q: "What's the time difference between Cancún and La Paz?", a: "La Paz is 2 hours behind Cancún all year [^5]." },
		],
	},
}
