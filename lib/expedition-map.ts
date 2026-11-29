import type { Locale } from "@/lib/i18n"
import type { TourId } from "@/lib/tour-finder"

/**
 * Mapa de expediciones: puntos de salida, zonas donde ocurre cada actividad,
 * ruta del traslado a Puerto Chale y tiempos de camino desde las zonas donde
 * suele hospedarse la gente.
 *
 * Fuentes:
 * - Puntos de salida confirmados por Keabelmet (2026-11-21). Coordenadas de
 *   OpenStreetMap: Muelle Fiscal y Playa Central (La Ventana) son el lugar
 *   exacto. Playa El Saltito, Cabo Pulmo Watersports y el muelle de Puerto
 *   Chale vienen de los enlaces de Google Maps que mandó Keabelmet.
 * - Tiempos de camino: OSRM (router.project-osrm.org, 2026-11-21), redondeados
 *   hacia arriba a 15 min porque suele quedarse corto. Son aproximados.
 * - Ruta La Paz → Puerto Chale: OSRM, geometría simplificada (≈ 179 km).
 * - Zonas de actividad: aproximadas a propósito; el lugar exacto cambia cada día.
 */

type L = Record<Locale, string>

export type PointId = "muelle-fiscal" | "la-ventana" | "cabo-pulmo" | "puerto-chale" | "el-saltito"
export type StayId = "la-paz" | "la-ventana" | "los-barriles" | "todos-santos" | "san-jose" | "cabo-san-lucas"
export type ZoneId = "bahia-la-paz" | "espiritu-santo" | "cerralvo" | "cabo-pulmo" | "bahia-magdalena" | "sardine-run"

export interface MapPoint {
	lng: number
	lat: number
	name: L
	/** Línea corta debajo del nombre (lugar / referencia). */
	place: L
	/** Abre el lugar en Google Maps. */
	mapsUrl: string
	/** true = el pin marca el lugar exacto; false = el centro del pueblo. */
	exact: boolean
}

export const POINTS: Record<PointId, MapPoint> = {
	"muelle-fiscal": {
		lng: -110.3194,
		lat: 24.1616,
		name: { es: "Muelle Fiscal de La Paz", en: "Muelle Fiscal, La Paz", fr: "Muelle Fiscal, La Paz", zh: "拉巴斯 Muelle Fiscal 码头", ca: "Muelle Fiscal de La Paz", de: "Muelle Fiscal, La Paz", it: "Muelle Fiscal di La Paz" },
		place: { es: "Malecón de La Paz", en: "La Paz waterfront (Malecón)", fr: "Front de mer de La Paz (Malecón)", zh: "拉巴斯海滨大道", ca: "Passeig marítim de La Paz", de: "Uferpromenade von La Paz (Malecón)", it: "Lungomare di La Paz (Malecón)" },
		mapsUrl: "https://www.google.com/maps/search/?api=1&query=Muelle%20Fiscal%20La%20Paz%20Baja%20California%20Sur",
		exact: true,
	},
	"la-ventana": {
		lng: -109.9892,
		lat: 24.0534,
		name: { es: "Keabelmet Expeditions · La Ventana", en: "Keabelmet Expeditions · La Ventana", fr: "Keabelmet Expeditions · La Ventana", zh: "Keabelmet Expeditions · 拉文塔纳", ca: "Keabelmet Expeditions · La Ventana", de: "Keabelmet Expeditions · La Ventana", it: "Keabelmet Expeditions · La Ventana" },
		place: { es: "Playa Central, La Ventana", en: "Playa Central, La Ventana", fr: "Playa Central, La Ventana", zh: "拉文塔纳中央海滩", ca: "Playa Central, La Ventana", de: "Playa Central, La Ventana", it: "Playa Central, La Ventana" },
		mapsUrl: "https://maps.google.com/?cid=7082429946220755653",
		exact: true,
	},
	"el-saltito": {
		lng: -110.1464,
		lat: 24.2438,
		name: { es: "Playa El Saltito", en: "Playa El Saltito", fr: "Playa El Saltito", zh: "El Saltito 海滩", ca: "Playa El Saltito", de: "Playa El Saltito", it: "Playa El Saltito" },
		place: { es: "Costa del Golfo, al noreste de La Paz", en: "Gulf coast, northeast of La Paz", fr: "Côte du golfe, au nord-est de La Paz", zh: "拉巴斯东北方的海湾沿岸", ca: "Costa del golf, al nord-est de La Paz", de: "Golfküste, nordöstlich von La Paz", it: "Costa del golfo, a nord-est di La Paz" },
		mapsUrl: "https://maps.app.goo.gl/F1KgENP73mRCSkDu8",
		exact: true,
	},
	"cabo-pulmo": {
		lng: -109.4298,
		lat: 23.4362,
		name: { es: "Cabo Pulmo Watersports", en: "Cabo Pulmo Watersports", fr: "Cabo Pulmo Watersports", zh: "Cabo Pulmo Watersports", ca: "Cabo Pulmo Watersports", de: "Cabo Pulmo Watersports", it: "Cabo Pulmo Watersports" },
		place: { es: "Cabo Pulmo", en: "Cabo Pulmo", fr: "Cabo Pulmo", zh: "卡波普尔莫", ca: "Cabo Pulmo", de: "Cabo Pulmo", it: "Cabo Pulmo" },
		mapsUrl: "https://maps.app.goo.gl/314ckegQdjZ3Dnd2A",
		exact: true,
	},
	"puerto-chale": {
		lng: -111.5546,
		lat: 24.4228,
		name: { es: "Muelle de Puerto Chale", en: "Puerto Chale pier", fr: "Jetée de Puerto Chale", zh: "查莱港码头", ca: "Moll de Puerto Chale", de: "Anleger von Puerto Chale", it: "Molo di Puerto Chale" },
		place: { es: "Puerto Chale, costa del Pacífico", en: "Puerto Chale, Pacific coast", fr: "Puerto Chale, côte Pacifique", zh: "查莱港，太平洋沿岸", ca: "Puerto Chale, costa del Pacífic", de: "Puerto Chale, Pazifikküste", it: "Puerto Chale, costa del Pacifico" },
		mapsUrl: "https://maps.app.goo.gl/ADNBeyhR2y5XhcYn9",
		exact: true,
	},
}

export interface MapZone {
	/** Centro (para el círculo) o, con polígono, dónde va la etiqueta. */
	lng: number
	lat: number
	/** Radio del círculo en km (zona aproximada). Se ignora si hay polígono. */
	radiusKm: number
	/** Zona real dibujada por Keabelmet (se usa en lugar del círculo). */
	polygon?: [number, number][]
	name: L
}

/**
 * Polígonos trazados sobre los dibujos que hizo Keabelmet en el mapa
 * (2026-11-21), georreferenciados con las islas (Cerralvo, Margarita, Espíritu
 * Santo), El Centenario y los pines de salida. Son aproximados: muestran la
 * zona habitual del recorrido.
 */
const ZONE_LA_VENTANA: [number, number][] = [[-109.9064,24.432],[-110.0212,24.3947],[-110.1195,24.3247],[-110.1359,24.2781],[-110.0649,24.2221],[-110.0048,24.1662],[-109.9829,24.0915],[-109.9228,24.0216],[-109.8354,23.9796],[-109.8135,23.905],[-109.7152,23.905],[-109.584,24.0169],[-109.5731,24.0915],[-109.6715,24.2035],[-109.7589,24.3341],[-109.8791,24.4273]]
/** Snorkel y buceo: Espíritu Santo y Partida, Los Islotes y El Bajo (seamount Marisla, ~24°42'N 110°18'W). */
const ZONE_ESPIRITU_SANTO: [number, number][] = [[-110.345,24.35],[-110.385,24.36],[-110.42,24.42],[-110.445,24.5],[-110.445,24.58],[-110.425,24.625],[-110.37,24.66],[-110.33,24.73],[-110.28,24.735],[-110.255,24.7],[-110.27,24.62],[-110.255,24.52],[-110.26,24.43],[-110.3,24.37]]
/** Cabo Pulmo: franja de mar frente a la costa, al este del pueblo (dibujo de Keabelmet). */
const ZONE_CABO_PULMO: [number, number][] = [[-109.4247,23.4544],[-109.4032,23.4637],[-109.3918,23.4518],[-109.3832,23.428],[-109.3804,23.4148],[-109.3875,23.3977],[-109.4089,23.3963],[-109.4189,23.4069],[-109.4247,23.4175],[-109.4232,23.4333]]
/** Ballena gris: laguna al oeste de Puerto Chale, bajando hacia la boca (dibujo de Keabelmet). */
const ZONE_BALLENA_GRIS: [number, number][] = [[-111.5546,24.4228],[-111.5809,24.4401],[-111.6178,24.4688],[-111.6283,24.5024],[-111.6651,24.512],[-111.7072,24.5072],[-111.7335,24.4832],[-111.7283,24.4496],[-111.6914,24.4161],[-111.6809,24.3825],[-111.6862,24.3394],[-111.6546,24.3873],[-111.6072,24.4017],[-111.5704,24.4161]]
/** Tiburón ballena: franja de la bahía a lo largo de la orilla norte de El Mogote, hacia el oeste. */
const ZONE_TIBURON_BALLENA: [number, number][] = [[-110.5056,24.2234],[-110.4221,24.2093],[-110.3316,24.1967],[-110.3253,24.1905],[-110.3264,24.1795],[-110.3455,24.1716],[-110.4221,24.1811],[-110.5091,24.2046]]
const ZONE_SARDINE_RUN: [number, number][] = [[-111.5546,24.4228],[-111.7016,24.4056],[-111.9285,24.4583],[-112.1644,24.4745],[-112.2551,24.3453],[-112.2642,24.2322],[-112.11,24.1433],[-111.8377,24.0706],[-111.6562,23.8929],[-111.511,23.8444],[-111.3477,23.8202],[-111.2207,23.9252],[-111.1571,24.0868],[-111.2025,24.2],[-111.3477,24.3129],[-111.4747,24.4018]]

export const ZONES: Record<ZoneId, MapZone> = {
	"bahia-la-paz": { lng: -110.42, lat: 24.196, radiusKm: 0, polygon: ZONE_TIBURON_BALLENA, name: { es: "Bahía de La Paz, frente a El Mogote", en: "Bay of La Paz, off El Mogote", fr: "Baie de La Paz, au large d'El Mogote", zh: "拉巴斯湾，El Mogote 外侧", ca: "Badia de La Paz, davant d'El Mogote", de: "Bucht von La Paz, vor El Mogote", it: "Baia di La Paz, davanti a El Mogote" } },
	"espiritu-santo": { lng: -110.3, lat: 24.755, radiusKm: 0, polygon: ZONE_ESPIRITU_SANTO, name: { es: "Espíritu Santo, Los Islotes y El Bajo", en: "Espíritu Santo, Los Islotes & El Bajo", fr: "Espíritu Santo, Los Islotes et El Bajo", zh: "圣灵岛、Los Islotes 与 El Bajo", ca: "Espíritu Santo, Los Islotes i El Bajo", de: "Espíritu Santo, Los Islotes und El Bajo", it: "Espíritu Santo, Los Islotes ed El Bajo" } },
	cerralvo: { lng: -109.85, lat: 24.45, radiusKm: 0, polygon: ZONE_LA_VENTANA, name: { es: "Alrededor de Isla Cerralvo", en: "Around Cerralvo Island", fr: "Autour de l'île Cerralvo", zh: "塞拉尔沃岛周边", ca: "Al voltant de l'illa Cerralvo", de: "Rund um die Insel Cerralvo", it: "Intorno all'Isola Cerralvo" } },
	"cabo-pulmo": { lng: -109.403, lat: 23.474, radiusKm: 0, polygon: ZONE_CABO_PULMO, name: { es: "Parque Nacional Cabo Pulmo", en: "Cabo Pulmo National Park", fr: "Parc national de Cabo Pulmo", zh: "卡波普尔莫国家公园", ca: "Parc Nacional Cabo Pulmo", de: "Nationalpark Cabo Pulmo", it: "Parco Nazionale di Cabo Pulmo" } },
	"bahia-magdalena": { lng: -111.665, lat: 24.527, radiusKm: 0, polygon: ZONE_BALLENA_GRIS, name: { es: "Bahía Magdalena", en: "Magdalena Bay", fr: "Baie Magdalena", zh: "马格达莱纳湾", ca: "Badia Magdalena", de: "Bahía Magdalena", it: "Bahía Magdalena" } },
	"sardine-run": { lng: -111.75, lat: 24.12, radiusKm: 0, polygon: ZONE_SARDINE_RUN, name: { es: "Pacífico frente a Isla Margarita", en: "Pacific off Isla Margarita", fr: "Pacifique au large de l'île Margarita", zh: "玛格丽塔岛外的太平洋", ca: "Pacífic davant l'illa Margarita", de: "Pazifik vor der Isla Margarita", it: "Pacifico davanti all'Isla Margarita" } },
}

/** Traslado incluido La Paz → Puerto Chale (carretera, OSRM simplificado). */
export const ROUTE_LA_PAZ_CHALE: [number, number][] = [[-110.3184,24.1612],[-110.343,24.1309],[-110.3447,24.1161],[-110.3634,24.107],[-110.4043,24.0964],[-110.4339,24.1191],[-110.4739,24.1216],[-110.5585,24.0664],[-110.5685,24.0533],[-110.5729,24.0586],[-110.5799,24.0517],[-110.6436,24.0961],[-110.7146,24.0889],[-110.7361,24.1022],[-110.7608,24.134],[-110.7757,24.1418],[-110.7935,24.1458],[-110.8169,24.1398],[-110.8271,24.1516],[-110.8429,24.1554],[-110.8668,24.1539],[-110.9044,24.1613],[-110.9198,24.1573],[-110.925,24.1712],[-110.9453,24.1817],[-110.9511,24.2142],[-110.947,24.2299],[-110.9571,24.2679],[-110.9993,24.3468],[-111.0135,24.3494],[-111.0215,24.3636],[-111.0933,24.38],[-111.1369,24.4175],[-111.1438,24.4365],[-111.1641,24.4503],[-111.3411,24.5019],[-111.3673,24.5394],[-111.4688,24.5905],[-111.4815,24.5846],[-111.4961,24.5562],[-111.4965,24.5395],[-111.5073,24.5374],[-111.5091,24.4897],[-111.5209,24.4549],[-111.5532,24.4235],[-111.5546,24.4228]]
export const ROUTE_LA_PAZ_CHALE_MIN = 150

export interface Stay {
	id: StayId
	name: L
	/** Minutos aproximados en auto hasta cada punto de salida (y hasta La Paz para los traslados). */
	minutes: Record<"muelle-fiscal" | "la-ventana" | "cabo-pulmo" | "el-saltito", number>
}

export const STAYS: Stay[] = [
	{ id: "la-paz", name: { es: "La Paz (centro y malecón)", en: "La Paz (downtown & waterfront)", fr: "La Paz (centre et front de mer)", zh: "拉巴斯（市中心与海滨）", ca: "La Paz (centre i passeig marítim)", de: "La Paz (Zentrum und Uferpromenade)", it: "La Paz (centro e lungomare)" }, minutes: { "muelle-fiscal": 15, "la-ventana": 60, "cabo-pulmo": 180, "el-saltito": 45 } },
	{ id: "la-ventana", name: { es: "La Ventana / El Sargento", en: "La Ventana / El Sargento", fr: "La Ventana / El Sargento", zh: "拉文塔纳 / 埃尔萨尔亨托", ca: "La Ventana / El Sargento", de: "La Ventana / El Sargento", it: "La Ventana / El Sargento" }, minutes: { "muelle-fiscal": 60, "la-ventana": 10, "cabo-pulmo": 165, "el-saltito": 90 } },
	{ id: "los-barriles", name: { es: "Los Barriles", en: "Los Barriles", fr: "Los Barriles", zh: "洛斯巴里莱斯", ca: "Los Barriles", de: "Los Barriles", it: "Los Barriles" }, minutes: { "muelle-fiscal": 105, "la-ventana": 90, "cabo-pulmo": 90, "el-saltito": 135 } },
	{ id: "todos-santos", name: { es: "Todos Santos", en: "Todos Santos", fr: "Todos Santos", zh: "托多斯桑托斯", ca: "Todos Santos", de: "Todos Santos", it: "Todos Santos" }, minutes: { "muelle-fiscal": 75, "la-ventana": 120, "cabo-pulmo": 195, "el-saltito": 105 } },
	{ id: "san-jose", name: { es: "San José del Cabo", en: "San José del Cabo", fr: "San José del Cabo", zh: "圣何塞德尔卡沃", ca: "San José del Cabo", de: "San José del Cabo", it: "San José del Cabo" }, minutes: { "muelle-fiscal": 165, "la-ventana": 180, "cabo-pulmo": 135, "el-saltito": 195 } },
	{ id: "cabo-san-lucas", name: { es: "Cabo San Lucas", en: "Cabo San Lucas", fr: "Cabo San Lucas", zh: "卡波圣卢卡斯", ca: "Cabo San Lucas", de: "Cabo San Lucas", it: "Cabo San Lucas" }, minutes: { "muelle-fiscal": 135, "la-ventana": 180, "cabo-pulmo": 165, "el-saltito": 180 } },
]

export type Transport =
	| { kind: "none" }
	/** Transporte opcional desde La Paz (se agrega al reservar). */
	| { kind: "optional"; mxn: number }
	/** Traslado incluido desde La Paz: recogida en hotel/Airbnb o en un punto que se manda al reservar. */
	| { kind: "included"; pickup: "hotel" | "point" }

export interface ExpeditionMapInfo {
	point: PointId
	/** Zona aproximada de la actividad (sin zona: la actividad es en el mismo punto o no está confirmada). */
	zone?: ZoneId
	/** Sin dato: no se muestra la línea de transporte. */
	transport?: Transport
	/** Dibuja la ruta del traslado La Paz → Puerto Chale. */
	route?: boolean
}

/**
 * Solo las expediciones con punto de salida confirmado (todas, al 2026-11-21).
 */
export const EXPEDITION_MAP: Partial<Record<TourId, ExpeditionMapInfo>> = {
	"tiburon-ballena": { point: "muelle-fiscal", zone: "bahia-la-paz", transport: { kind: "none" } },
	"tour-espiritu-santo": { point: "muelle-fiscal", zone: "espiritu-santo", transport: { kind: "none" } },
	"buceo-la-paz": { point: "muelle-fiscal", zone: "espiritu-santo", transport: { kind: "none" } },
	"safari-la-ventana": { point: "la-ventana", zone: "cerralvo", transport: { kind: "optional", mxn: 1000 } },
	"buceo-cabo-pulmo": { point: "cabo-pulmo", zone: "cabo-pulmo", transport: { kind: "none" } },
	"tour-ballena-gris": { point: "puerto-chale", zone: "bahia-magdalena", transport: { kind: "included", pickup: "hotel" }, route: true },
	"safari-bahia-magdalena": { point: "puerto-chale", zone: "sardine-run", transport: { kind: "included", pickup: "point" }, route: true },
	"scuba-discovery": { point: "el-saltito" },
	"certificacion-open-water": { point: "muelle-fiscal" },
}

/** "≈ 2 h 30 min" en cada idioma. */
export function formatMinutes(min: number, locale: Locale): string {
	const h = Math.floor(min / 60)
	const m = min % 60
	if (locale === "zh") return `约 ${h ? `${h} 小时` : ""}${m ? `${m} 分钟` : ""}`
	return `≈ ${h ? `${h} h` : ""}${h && m ? " " : ""}${m ? `${m} min` : ""}`
}

export function directionsUrl(p: MapPoint): string {
	return `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`
}

/** Textos del mapa en los 7 idiomas. */
export const MAP_TEXT = {
	es: {
		monthResult: "En {m} salen {n} de {total} expediciones",
		outOfSeason: "Fuera de temporada",
		kicker: "Dónde empieza tu aventura",
		gestureMobile: "Usa dos dedos para mover el mapa",
		gestureWin: "Usa Ctrl + rueda del ratón para hacer zoom",
		gestureMac: "Usa ⌘ + rueda del ratón para hacer zoom",
		zoomIn: "Acercar",
		zoomOut: "Alejar",
		title: "Así llegas a tu expedición",
		meeting: "Punto de encuentro",
		zone: "Aquí ocurre la actividad",
		zoneNote: "Zona aproximada: el lugar exacto depende de las condiciones y de la fauna de ese día.",
		approx: "Ubicación aproximada del pueblo; te mandamos el punto exacto al reservar.",
		openMaps: "Ver en Google Maps",
		directions: "Cómo llegar",
		transportNone: "Transporte no incluido: llegas por tu cuenta al punto de encuentro.",
		transportOptional: "Transporte opcional desde La Paz",
		transportIncludedHotel: "Transporte incluido: te recogemos en tu hotel o Airbnb en La Paz.",
		transportIncludedPoint: "Transporte incluido desde La Paz: te mandamos el punto de salida al reservar.",
		routeLabel: "Traslado incluido La Paz → Puerto Chale",
		stayQ: "¿Dónde te hospedas?",
		stayPick: "Elige tu zona",
		stayTo: "hasta el punto de encuentro en auto",
		stayToLaPaz: "hasta La Paz, donde empieza el traslado",
		stayLaPaz: "Estás en La Paz: te recogemos ahí mismo.",
		stayFar: "Queda lejos de tu zona. Escríbenos y te ayudamos a armar la ruta o a combinarlo con otra expedición.",
		stayHelp: "Ayúdame con la ruta",
		stayWa: "Hola! me hospedo en {stay} y quiero ir a {tour}. ¿Me ayudan con la ruta?",
		timesNote: "Tiempos aproximados en auto, sin tráfico.",
		homeKicker: "El mapa de nuestras expediciones",
		homeTitle: "Elige dónde vivir el mar de Cortés y el Pacífico",
		homeText: "Del Pacífico de Bahía Magdalena al arrecife de Cabo Pulmo: toca una expedición para ver de dónde sale y cómo llegar.",
		allMonths: "Todo el año",
		monthQ: "¿Cuándo vienes?",
		noneInMonth: "No hay expediciones con salida ese mes.",
		view: "Ver expedición",
		from: "Desde",
		mapLabel: "Mapa interactivo",
		loading: "Cargando mapa…",
		months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
	},
	en: {
		monthResult: "{n} of {total} expeditions run in {m}",
		outOfSeason: "Out of season",
		kicker: "Where your adventure starts",
		gestureMobile: "Use two fingers to move the map",
		gestureWin: "Use Ctrl + scroll to zoom the map",
		gestureMac: "Use ⌘ + scroll to zoom the map",
		zoomIn: "Zoom in",
		zoomOut: "Zoom out",
		title: "How to get to your expedition",
		meeting: "Meeting point",
		zone: "Where the activity happens",
		zoneNote: "Approximate area: the exact spot depends on conditions and wildlife that day.",
		approx: "Approximate town location; we send you the exact spot when you book.",
		openMaps: "Open in Google Maps",
		directions: "Get directions",
		transportNone: "Transport not included: you get to the meeting point on your own.",
		transportOptional: "Optional transport from La Paz",
		transportIncludedHotel: "Transport included: we pick you up at your hotel or Airbnb in La Paz.",
		transportIncludedPoint: "Transport included from La Paz: we send you the departure point when you book.",
		routeLabel: "Included transfer La Paz → Puerto Chale",
		stayQ: "Where are you staying?",
		stayPick: "Pick your area",
		stayTo: "to the meeting point by car",
		stayToLaPaz: "to La Paz, where the transfer starts",
		stayLaPaz: "You're in La Paz: we pick you up right there.",
		stayFar: "It's far from your area. Message us and we'll help you plan the route or pair it with another expedition.",
		stayHelp: "Help me with the route",
		stayWa: "Hi! I'm staying in {stay} and want to do {tour}. Can you help me with the route?",
		timesNote: "Approximate driving times, no traffic.",
		homeKicker: "Our expeditions on the map",
		homeTitle: "Choose where to experience the Sea of Cortez and the Pacific",
		homeText: "From the Pacific side of Magdalena Bay to the Cabo Pulmo reef: tap an expedition to see where it departs and how to get there.",
		allMonths: "All year",
		monthQ: "When are you coming?",
		noneInMonth: "No expeditions depart that month.",
		view: "View expedition",
		from: "From",
		mapLabel: "Interactive map",
		loading: "Loading map…",
		months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
	},
	fr: {
		monthResult: "En {m}, {n} expéditions sur {total} partent",
		outOfSeason: "Hors saison",
		kicker: "Là où commence votre aventure",
		gestureMobile: "Utilisez deux doigts pour déplacer la carte",
		gestureWin: "Utilisez Ctrl + molette pour zoomer",
		gestureMac: "Utilisez ⌘ + molette pour zoomer",
		zoomIn: "Zoom avant",
		zoomOut: "Zoom arrière",
		title: "Comment rejoindre votre expédition",
		meeting: "Point de rendez-vous",
		zone: "Là où se déroule l'activité",
		zoneNote: "Zone approximative : le lieu exact dépend des conditions et de la faune du jour.",
		approx: "Emplacement approximatif du village ; nous vous envoyons le point exact à la réservation.",
		openMaps: "Voir sur Google Maps",
		directions: "Itinéraire",
		transportNone: "Transport non inclus : vous vous rendez par vos propres moyens au point de rendez-vous.",
		transportOptional: "Transport optionnel depuis La Paz",
		transportIncludedHotel: "Transport inclus : nous venons vous chercher à votre hôtel ou Airbnb à La Paz.",
		transportIncludedPoint: "Transport inclus depuis La Paz : nous vous envoyons le point de départ à la réservation.",
		routeLabel: "Transfert inclus La Paz → Puerto Chale",
		stayQ: "Où logez-vous ?",
		stayPick: "Choisissez votre zone",
		stayTo: "jusqu'au point de rendez-vous en voiture",
		stayToLaPaz: "jusqu'à La Paz, où commence le transfert",
		stayLaPaz: "Vous êtes à La Paz : nous venons vous chercher sur place.",
		stayFar: "C'est loin de votre zone. Écrivez-nous et nous vous aiderons à organiser le trajet ou à le combiner avec une autre expédition.",
		stayHelp: "Aidez-moi pour le trajet",
		stayWa: "Bonjour ! Je loge à {stay} et je veux faire {tour}. Pouvez-vous m'aider pour le trajet ?",
		timesNote: "Temps de trajet approximatifs en voiture, sans trafic.",
		homeKicker: "Nos expéditions sur la carte",
		homeTitle: "Choisissez où vivre la mer de Cortés et le Pacifique",
		homeText: "Du Pacifique de la baie Magdalena au récif de Cabo Pulmo : touchez une expédition pour voir d'où elle part et comment y aller.",
		allMonths: "Toute l'année",
		monthQ: "Quand venez-vous ?",
		noneInMonth: "Aucune expédition ne part ce mois-là.",
		view: "Voir l'expédition",
		from: "Dès",
		mapLabel: "Carte interactive",
		loading: "Chargement de la carte…",
		months: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"],
	},
	zh: {
		monthResult: "{m}有 {n}/{total} 项探险出发",
		outOfSeason: "非当季",
		kicker: "你的冒险从这里开始",
		gestureMobile: "用两根手指移动地图",
		gestureWin: "按住 Ctrl 并滚动鼠标滚轮缩放地图",
		gestureMac: "按住 ⌘ 并滚动鼠标滚轮缩放地图",
		zoomIn: "放大",
		zoomOut: "缩小",
		title: "如何到达你的探险地点",
		meeting: "集合地点",
		zone: "活动所在区域",
		zoneNote: "大致区域：具体地点取决于当天的海况和野生动物。",
		approx: "小镇的大致位置；预订后我们会发给你准确地点。",
		openMaps: "在 Google 地图中查看",
		directions: "导航",
		transportNone: "不含交通：请自行前往集合地点。",
		transportOptional: "可选拉巴斯往返交通",
		transportIncludedHotel: "含交通：我们到你在拉巴斯的酒店或民宿接你。",
		transportIncludedPoint: "含拉巴斯出发的交通：预订后我们会发给你出发地点。",
		routeLabel: "含交通：拉巴斯 → 查莱港",
		stayQ: "你住在哪里？",
		stayPick: "选择你的区域",
		stayTo: "开车到集合地点",
		stayToLaPaz: "到拉巴斯（交通从这里出发）",
		stayLaPaz: "你住在拉巴斯：我们直接到那里接你。",
		stayFar: "离你住的地方比较远。给我们留言，我们帮你规划路线或搭配其他探险。",
		stayHelp: "帮我规划路线",
		stayWa: "你好！我住在{stay}，想参加{tour}。可以帮我规划路线吗？",
		timesNote: "开车大致时间，不含堵车。",
		homeKicker: "我们的探险地图",
		homeTitle: "选择在哪里体验科尔特斯海和太平洋",
		homeText: "从马格达莱纳湾的太平洋到卡波普尔莫珊瑚礁：点选一项探险，查看出发地点和交通方式。",
		allMonths: "全年",
		monthQ: "你什么时候来？",
		noneInMonth: "那个月没有出发的探险。",
		view: "查看探险",
		from: "起价",
		mapLabel: "互动地图",
		loading: "地图加载中…",
		months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
	},
	ca: {
		monthResult: "Mes de {m}: surten {n} de {total} expedicions",
		outOfSeason: "Fora de temporada",
		kicker: "On comença la teva aventura",
		gestureMobile: "Fes servir dos dits per moure el mapa",
		gestureWin: "Fes servir Ctrl + roda del ratolí per fer zoom",
		gestureMac: "Fes servir ⌘ + roda del ratolí per fer zoom",
		zoomIn: "Apropar",
		zoomOut: "Allunyar",
		title: "Com arribar a la teva expedició",
		meeting: "Punt de trobada",
		zone: "On passa l'activitat",
		zoneNote: "Zona aproximada: el lloc exacte depèn de les condicions i de la fauna del dia.",
		approx: "Ubicació aproximada del poble; t'enviem el punt exacte en reservar.",
		openMaps: "Veure a Google Maps",
		directions: "Com arribar-hi",
		transportNone: "Transport no inclòs: arribes pel teu compte al punt de trobada.",
		transportOptional: "Transport opcional des de La Paz",
		transportIncludedHotel: "Transport inclòs: et recollim al teu hotel o Airbnb a La Paz.",
		transportIncludedPoint: "Transport inclòs des de La Paz: t'enviem el punt de sortida en reservar.",
		routeLabel: "Trasllat inclòs La Paz → Puerto Chale",
		stayQ: "On t'allotges?",
		stayPick: "Tria la teva zona",
		stayTo: "fins al punt de trobada en cotxe",
		stayToLaPaz: "fins a La Paz, on comença el trasllat",
		stayLaPaz: "Ets a La Paz: et recollim allà mateix.",
		stayFar: "Queda lluny de la teva zona. Escriu-nos i t'ajudem a fer la ruta o a combinar-ho amb una altra expedició.",
		stayHelp: "Ajudeu-me amb la ruta",
		stayWa: "Hola! M'allotjo a {stay} i vull fer {tour}. M'ajudeu amb la ruta?",
		timesNote: "Temps aproximats en cotxe, sense trànsit.",
		homeKicker: "Les nostres expedicions al mapa",
		homeTitle: "Tria on viure el mar de Cortés i el Pacífic",
		homeText: "Del Pacífic de la badia Magdalena a l'escull de Cabo Pulmo: toca una expedició per veure d'on surt i com arribar-hi.",
		allMonths: "Tot l'any",
		monthQ: "Quan véns?",
		noneInMonth: "Cap expedició no surt aquell mes.",
		view: "Veure l'expedició",
		from: "Des de",
		mapLabel: "Mapa interactiu",
		loading: "Carregant el mapa…",
		months: ["Gen", "Febr", "Març", "Abr", "Maig", "Juny", "Jul", "Ag", "Set", "Oct", "Nov", "Des"],
	},
	de: {
		monthResult: "Im {m} finden {n} von {total} Expeditionen statt",
		outOfSeason: "Außerhalb der Saison",
		kicker: "Wo dein Abenteuer beginnt",
		gestureMobile: "Bewege die Karte mit zwei Fingern",
		gestureWin: "Zum Zoomen Strg + Mausrad verwenden",
		gestureMac: "Zum Zoomen ⌘ + Mausrad verwenden",
		zoomIn: "Vergrößern",
		zoomOut: "Verkleinern",
		title: "So kommst du zu deiner Expedition",
		meeting: "Treffpunkt",
		zone: "Hier findet die Aktivität statt",
		zoneNote: "Ungefähres Gebiet: Der genaue Ort hängt von den Bedingungen und den Tieren des Tages ab.",
		approx: "Ungefähre Lage des Ortes; den genauen Treffpunkt schicken wir dir bei der Buchung.",
		openMaps: "In Google Maps öffnen",
		directions: "Route planen",
		transportNone: "Transport nicht inklusive: Du kommst selbst zum Treffpunkt.",
		transportOptional: "Optionaler Transport ab La Paz",
		transportIncludedHotel: "Transport inklusive: Wir holen dich in deinem Hotel oder Airbnb in La Paz ab.",
		transportIncludedPoint: "Transport ab La Paz inklusive: Den Abfahrtsort schicken wir dir bei der Buchung.",
		routeLabel: "Inklusive Transfer La Paz → Puerto Chale",
		stayQ: "Wo übernachtest du?",
		stayPick: "Wähle deine Gegend",
		stayTo: "mit dem Auto bis zum Treffpunkt",
		stayToLaPaz: "bis La Paz, wo der Transfer beginnt",
		stayLaPaz: "Du bist in La Paz: Wir holen dich direkt dort ab.",
		stayFar: "Das ist weit von deiner Gegend entfernt. Schreib uns und wir helfen dir, die Route zu planen oder es mit einer anderen Expedition zu kombinieren.",
		stayHelp: "Hilf mir mit der Route",
		stayWa: "Hallo! Ich übernachte in {stay} und möchte {tour} machen. Könnt ihr mir mit der Route helfen?",
		timesNote: "Ungefähre Fahrzeiten mit dem Auto, ohne Verkehr.",
		homeKicker: "Unsere Expeditionen auf der Karte",
		homeTitle: "Wähle, wo du den Golf von Kalifornien und den Pazifik erleben willst",
		homeText: "Vom Pazifik der Bahía Magdalena bis zum Riff von Cabo Pulmo: Tippe auf eine Expedition, um zu sehen, wo sie startet und wie du hinkommst.",
		allMonths: "Ganzjährig",
		monthQ: "Wann kommst du?",
		noneInMonth: "In diesem Monat startet keine Expedition.",
		view: "Expedition ansehen",
		from: "Ab",
		mapLabel: "Interaktive Karte",
		loading: "Karte wird geladen…",
		months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
	},
	it: {
		monthResult: "A {m} partono {n} spedizioni su {total}",
		outOfSeason: "Fuori stagione",
		kicker: "Dove inizia la tua avventura",
		gestureMobile: "Usa due dita per spostare la mappa",
		gestureWin: "Usa Ctrl + rotellina per lo zoom",
		gestureMac: "Usa ⌘ + rotellina per lo zoom",
		zoomIn: "Ingrandisci",
		zoomOut: "Riduci",
		title: "Come arrivare alla tua spedizione",
		meeting: "Punto d'incontro",
		zone: "Qui si svolge l'attività",
		zoneNote: "Zona approssimativa: il punto esatto dipende dalle condizioni e dalla fauna di quel giorno.",
		approx: "Posizione approssimativa del paese; il punto esatto te lo mandiamo alla prenotazione.",
		openMaps: "Apri in Google Maps",
		directions: "Indicazioni stradali",
		transportNone: "Trasporto non incluso: arrivi per conto tuo al punto d'incontro.",
		transportOptional: "Trasporto facoltativo da La Paz",
		transportIncludedHotel: "Trasporto incluso: ti veniamo a prendere in hotel o nel tuo Airbnb a La Paz.",
		transportIncludedPoint: "Trasporto incluso da La Paz: ti mandiamo il punto di partenza alla prenotazione.",
		routeLabel: "Trasferimento incluso La Paz → Puerto Chale",
		stayQ: "Dove alloggi?",
		stayPick: "Scegli la tua zona",
		stayTo: "in auto fino al punto d'incontro",
		stayToLaPaz: "fino a La Paz, dove parte il trasferimento",
		stayLaPaz: "Sei a La Paz: ti veniamo a prendere lì.",
		stayFar: "È lontano dalla tua zona. Scrivici e ti aiutiamo a organizzare il percorso o ad abbinarlo a un'altra spedizione.",
		stayHelp: "Aiutami con il percorso",
		stayWa: "Ciao! Alloggio a {stay} e vorrei fare {tour}. Mi aiutate con il percorso?",
		timesNote: "Tempi approssimativi in auto, senza traffico.",
		homeKicker: "La mappa delle nostre spedizioni",
		homeTitle: "Scegli dove vivere il Mare di Cortez e il Pacifico",
		homeText: "Dal Pacifico di Bahía Magdalena al reef di Cabo Pulmo: tocca una spedizione per vedere da dove parte e come arrivarci.",
		allMonths: "Tutto l'anno",
		monthQ: "Quando vieni?",
		noneInMonth: "Nessuna spedizione parte in quel mese.",
		view: "Vedi la spedizione",
		from: "Da",
		mapLabel: "Mappa interattiva",
		loading: "Caricamento della mappa…",
		months: ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"],
	},
} as const satisfies Record<Locale, Record<string, string | readonly string[]>>

/** Más de 2 h 30 min en auto = "queda lejos". */
export const FAR_MINUTES = 150
