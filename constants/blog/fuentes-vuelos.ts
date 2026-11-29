/**
 * Fuentes de los artículos de vuelos a La Paz y Los Cabos (lote 9).
 * Rutas consultadas el 28 de noviembre de 2026: las de Southwest en sus
 * páginas de ruta (tiempo de vuelo, distancia y frecuencia), las demás en las
 * tablas de rutas de cada aeropuerto. Los horarios cambian: los artículos
 * piden confirmarlos con la aerolínea antes de comprar.
 * Uso: `sources: fuentes(V.wikiSJD, V.osrm, …)`.
 */
const consulta = "consultado el 28 de noviembre de 2026"

const sw = (origen: string, slug: string) => ({
	authors: "Southwest Airlines",
	year: "2026",
	title: `Flights from ${origen} to Los Cabos`,
	publication: `southwest.com (${consulta})`,
	url: `https://www.southwest.com/en/flights/flights-from-${slug}-to-los-cabos`,
	kind: "report" as const,
})

const wiki = (aeropuerto: string, pagina: string) => ({
	authors: "Colaboradores de Wikipedia",
	year: "2026",
	title: `${aeropuerto}: Airlines and destinations`,
	publication: `Wikipedia en inglés (${consulta})`,
	url: `https://en.wikipedia.org/wiki/${pagina}#Airlines_and_destinations`,
	kind: "report" as const,
})

export const V = {
	wikiSJD: wiki("Los Cabos International Airport", "Los_Cabos_International_Airport"),
	wikiLAP: wiki("Manuel Márquez de León International Airport (La Paz)", "Manuel_M%C3%A1rquez_de_Le%C3%B3n_International_Airport"),
	wikiMEX: wiki("Mexico City International Airport", "Mexico_City_International_Airport"),
	wikiCUN: wiki("Cancún International Airport", "Canc%C3%BAn_International_Airport"),
	gapLAP: { authors: "Grupo Aeroportuario del Pacífico (GAP)", year: "2026", title: "Aeropuerto de La Paz: aerolíneas", publication: "aeropuertosgap.com.mx", url: "https://www.aeropuertosgap.com.mx/es/la-paz/aerolineas.html", kind: "official" as const },
	gapSJD: { authors: "Grupo Aeroportuario del Pacífico (GAP)", year: "2026", title: "Aeropuerto de Los Cabos: aerolíneas", publication: "aeropuertosgap.com.mx", url: "https://www.aeropuertosgap.com.mx/es/los-cabos/aerolineas.html", kind: "official" as const },
	osrm: { authors: "Colaboradores de OpenStreetMap; cálculo de rutas con OSRM", year: "2026", title: "Distancia por carretera del aeropuerto de San José del Cabo a La Paz", publication: "OpenStreetMap", url: "https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=23.1518%2C-109.7210%3B24.1610%2C-110.3137", kind: "report" as const },
	husos: { authors: "Cámara de Diputados del H. Congreso de la Unión", year: "2022", title: "Ley de los Husos Horarios en los Estados Unidos Mexicanos (artículo 3, fracción II: Zona Pacífico)", publication: "Diario Oficial de la Federación, 28 de octubre de 2022", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LHHEUM.pdf", kind: "official" as const },
	alaskaLAP: { authors: "Alaska Airlines", year: "2024", title: "Alaska Airlines launches historic routes to La Paz and Monterrey, Mexico from Los Angeles", publication: "Alaska Airlines News, 2 de julio de 2024", url: "https://news.alaskaair.com/destinations/alaska-airlines-launches-historic-routes-to-la-paz-and-monterrey-mexico-from-los-angeles/", kind: "report" as const },
	cbx: { authors: "Cross Border Xpress", year: "2026", title: "CBX: the Tijuana Airport terminal in San Diego", publication: `crossborderxpress.com (${consulta})`, url: "https://www.crossborderxpress.com/en/", kind: "official" as const },
	condorFRA: { authors: "Condor", year: "2026", title: "Flights from Frankfurt/Main to Los Cabos / San José del Cabo", publication: "condor.com (consultado el 20 de noviembre de 2026)", url: "https://www.condor.com/en-de/flights-from-frankfurt-main-to-los-cabos-san-jose-del-cabo", kind: "report" as const },
	visitLosCabosFRA: { authors: "Los Cabos Tourism Board", year: "2024", title: "Los Cabos sets its sights high: Announces New Direct flight with Frankfurt, Germany", publication: "visitloscabos.travel", url: "https://www.visitloscabos.travel/articles/post/los-cabos-sets-its-sights-high-announces-new-direct-flight-with-frankfurt-germany/", kind: "official" as const },
	cbpEsta: { authors: "U.S. Customs and Border Protection", year: "2026", title: "Frequently Asked Questions about the Visa Waiver Program (VWP) and the Electronic System for Travel Authorization (ESTA)", publication: "cbp.gov", url: "https://www.cbp.gov/travel/international-visitors/esta/frequently-asked-questions-about-visa-waiver-program-vwp-and-electronic-system-travel", kind: "official" as const },
	aicm: { authors: "Aeropuerto Internacional de la Ciudad de México (AICM)", year: "2026", title: "Líneas aéreas que operan en el aeropuerto", publication: "aicm.com.mx", url: "https://www.aicm.com.mx/pasajeros/aerolineas", kind: "official" as const },
	swSAN: sw("San Diego", "san-diego"),
	swSNA: sw("Orange County/Santa Ana", "orange-county-santa-ana"),
	swSMF: sw("Sacramento", "sacramento"),
	swOAK: sw("Oakland", "oakland"),
	swPHX: sw("Phoenix", "phoenix"),
	swHOU: sw("Houston (Hobby)", "houston-hobby"),
	swAUS: sw("Austin", "austin"),
	swDEN: sw("Denver", "denver"),
	swLAS: sw("Las Vegas", "las-vegas"),
	swMDW: sw("Chicago (Midway)", "chicago-midway"),
	swBWI: sw("Baltimore/Washington", "baltimore"),
	swIND: sw("Indianapolis", "indianapolis"),
	swMCI: sw("Kansas City", "kansas-city"),
	swBNA: sw("Nashville", "nashville"),
	swSTL: sw("St. Louis", "st-louis"),
}
