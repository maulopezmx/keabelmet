import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { V } from "../fuentes-vuelos"

export const vuelosLosAngeles: BlogPost = {
	id: "vuelos-los-angeles",
	category: "planea",
	date: "2026-11-28",
	cover: "/espiritu-santo-aerea.jpg",
	experiences: ["tiburon-ballena", "tour-espiritu-santo", "safari-la-ventana"],
	related: ["vuelos-estados-unidos-los-cabos", "vuelos-san-diego", "la-paz-o-los-cabos"],
	sources: fuentes(V.alaskaLAP, V.wikiLAP, V.wikiSJD, V.osrm, V.husos),
	es: {
		slug: "vuelos-de-los-angeles-a-la-paz-y-los-cabos",
		title: "Vuelos de Los Ángeles (LAX) a La Paz y Los Cabos: el único directo a La Paz desde EE. UU.",
		metaTitle: "Vuelos de Los Ángeles (LAX) a La Paz y Los Cabos: aerolíneas y opciones",
		description: "LAX es el único aeropuerto de Estados Unidos con vuelo directo a La Paz, con Alaska Airlines. A Los Cabos vuelan directo Alaska, American, Delta y United. Qué conviene según tu plan.",
		excerpt: "Desde Los Ángeles puedes aterrizar directo en La Paz o en Los Cabos. Cuál elegir y qué aerolíneas vuelan cada ruta.",
		coverAlt: "Vista aérea de la Isla Espíritu Santo frente a La Paz",
		answer: "Desde **Los Ángeles (LAX)** hay vuelo directo a **La Paz (LAP)** con **Alaska Airlines**, la única ruta directa entre Estados Unidos y La Paz [^1] [^2]. A **Los Cabos (SJD)** vuelan directo **Alaska, American, Delta y United** [^3]. Si vienes a ver fauna en La Paz, el vuelo a LAP te ahorra unos **194 km** de carretera desde Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Los Ángeles tiene una ventaja que ninguna otra ciudad de Estados Unidos tiene: puedes aterrizar directamente en La Paz, a minutos del malecón y del muelle de donde salen los tours. Desde 2024, Alaska Airlines opera la ruta LAX–La Paz [^1], y hoy sigue siendo la única aerolínea estadounidense con vuelo directo a La Paz [^2]." },
			{ type: "h2", text: "Vuelos directos desde LAX" },
			{ type: "table", head: ["Destino", "Aerolíneas con vuelo directo", "Distancia en línea recta"], rows: [
				["La Paz (LAP)", "Alaska Airlines [^2]", "≈ 1,350 km"],
				["Los Cabos (SJD)", "Alaska, American, Delta y United [^3]", "≈ 1,470 km"],
			] },
			{ type: "p", text: "Las rutas y frecuencias cambian por temporada. Antes de comprar, confirma el horario en el sitio de la aerolínea." },
			{ type: "h2", text: "¿La Paz o Los Cabos?" },
			{ type: "ul", items: [
				"**Vuela a La Paz** si tu viaje es de fauna: el tiburón ballena, la Isla Espíritu Santo y los lobos marinos salen del Muelle Fiscal de La Paz.",
				"**Vuela a Los Cabos** si encuentras mejor precio u horario, o si vas a combinar con días en Cabo San Lucas. Del aeropuerto de San José del Cabo a La Paz hay unos **194 km**, cerca de 2 h 40 min en auto sin tráfico [^4].",
				"**Combina:** llega a un aeropuerto y sal del otro si vas a recorrer la península.",
			] },
			{ type: "h2", text: "Diferencia de horario" },
			{ type: "p", text: "Baja California Sur está en la **Zona Pacífico** de México (meridiano 105° oeste) y no cambia de horario en verano [^5]. En la práctica: en invierno La Paz va **una hora adelante** de Los Ángeles; en el verano de EE. UU. tienen la **misma hora**." },
			{ type: "tip", text: "Si aterrizas en La Paz por la mañana, puedes hacer el mismo día un tour corto, como el [nado con tiburón ballena](/blog/whale-shark-tour-la-paz-price-and-schedule) (de octubre a abril). Revisa [los mejores tours en La Paz](/blog/best-tours-in-la-paz-mexico)." },
		],
		faq: [
			{ q: "¿Hay vuelos directos de Los Ángeles a La Paz?", a: "Sí. Alaska Airlines vuela directo de LAX a La Paz; es la única ruta directa entre Estados Unidos y La Paz [^1] [^2]." },
			{ q: "¿Qué aerolíneas vuelan directo de LAX a Los Cabos?", a: "Alaska, American, Delta y United [^3]." },
			{ q: "¿Me conviene más volar a La Paz o a Los Cabos desde Los Ángeles?", a: "Para tours de fauna en La Paz, el vuelo directo a La Paz te ahorra unos 194 km de carretera desde el aeropuerto de Los Cabos [^4]." },
			{ q: "¿Qué hora es en La Paz comparada con Los Ángeles?", a: "En invierno, una hora más que en Los Ángeles; en el verano de EE. UU., la misma hora, porque Baja California Sur no cambia de horario [^5]." },
		],
	},
	en: {
		slug: "flights-from-los-angeles-to-la-paz-and-los-cabos",
		title: "Flights from Los Angeles (LAX) to La Paz and Los Cabos: the only US nonstop to La Paz",
		metaTitle: "Los Angeles (LAX) to La Paz & Los Cabos flights: airlines and options",
		description: "LAX is the only US airport with a nonstop flight to La Paz, on Alaska Airlines. Alaska, American, Delta and United fly nonstop to Los Cabos. Which one suits your trip.",
		excerpt: "From Los Angeles you can land straight in La Paz or in Los Cabos. Which to choose and which airlines fly each route.",
		coverAlt: "Aerial view of Espíritu Santo Island off La Paz",
		answer: "From **Los Angeles (LAX)** there's a nonstop flight to **La Paz (LAP)** on **Alaska Airlines**, the only nonstop route between the US and La Paz [^1] [^2]. **Alaska, American, Delta and United** fly nonstop to **Los Cabos (SJD)** [^3]. If you're coming for wildlife in La Paz, flying into LAP saves you about **194 km** (120 miles) of driving from Los Cabos [^4].",
		blocks: [
			{ type: "p", text: "Los Angeles has something no other US city has: you can land right in La Paz, minutes from the malecón and the pier where tours leave. Alaska Airlines has flown LAX–La Paz since 2024 [^1], and it's still the only US airline with a nonstop to La Paz [^2]." },
			{ type: "h2", text: "Nonstop flights from LAX" },
			{ type: "table", head: ["Destination", "Airlines flying nonstop", "Straight-line distance"], rows: [
				["La Paz (LAP)", "Alaska Airlines [^2]", "≈ 840 miles"],
				["Los Cabos (SJD)", "Alaska, American, Delta and United [^3]", "≈ 910 miles"],
			] },
			{ type: "p", text: "Routes and frequencies change by season. Check the schedule on the airline's site before you buy." },
			{ type: "h2", text: "La Paz or Los Cabos?" },
			{ type: "ul", items: [
				"**Fly to La Paz** if your trip is about wildlife: whale sharks, Espíritu Santo Island and the sea lions all leave from the Muelle Fiscal pier in La Paz.",
				"**Fly to Los Cabos** if the price or schedule is better, or if you're adding days in Cabo San Lucas. From the San José del Cabo airport to La Paz it's about **194 km** (120 miles), roughly 2 h 40 min by car without traffic [^4].",
				"**Mix them:** land at one airport and leave from the other if you're exploring the peninsula.",
			] },
			{ type: "h2", text: "Time difference" },
			{ type: "p", text: "Baja California Sur is in Mexico's **Pacific Zone** (105° west meridian) and doesn't change its clocks in summer [^5]. In practice: in winter La Paz is **one hour ahead** of Los Angeles; during US daylight saving time they share the **same time**." },
			{ type: "tip", text: "If you land in La Paz in the morning, you can do a short tour the same day, like the [whale shark swim](/blog/whale-shark-tour-la-paz-price-and-schedule) (October to April). See [the best tours in La Paz](/blog/best-tours-in-la-paz-mexico)." },
		],
		faq: [
			{ q: "Are there nonstop flights from Los Angeles to La Paz?", a: "Yes. Alaska Airlines flies nonstop from LAX to La Paz; it's the only nonstop route between the US and La Paz [^1] [^2]." },
			{ q: "Which airlines fly nonstop from LAX to Los Cabos?", a: "Alaska, American, Delta and United [^3]." },
			{ q: "Should I fly from Los Angeles to La Paz or to Los Cabos?", a: "For wildlife tours in La Paz, the nonstop to La Paz saves you about 194 km (120 miles) of driving from the Los Cabos airport [^4]." },
			{ q: "What time is it in La Paz compared with Los Angeles?", a: "In winter, one hour later than Los Angeles; during US daylight saving time, the same time, because Baja California Sur doesn't change its clocks [^5]." },
		],
	},
}
