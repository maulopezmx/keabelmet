import { BLOG_EXTRA_LOCALES } from "@/lib/blog/types"
import { blogTranslations } from "./i18n"
import type { BlogPost } from "@/lib/blog/types"
import { tiburonBallenaTemporada } from "./posts/tiburon-ballena-temporada"
import { tiburonBallenaReglas } from "./posts/tiburon-ballena-reglas"
import { tiburonBallenaPeligroso } from "./posts/tiburon-ballena-peligroso"
import { ballenaGrisTemporada } from "./posts/ballena-gris-temporada"
import { ballenaGrisMigracion } from "./posts/ballena-gris-migracion"
import { lobosMarinosNadar } from "./posts/lobos-marinos-nadar"
import { mobulasTemporada } from "./posts/mobulas-temporada"
import { mobulasSaltan } from "./posts/mobulas-saltan"
import { orcasMarDeCortes } from "./posts/orcas-mar-de-cortes"
import { caboPulmoRecuperacion } from "./posts/cabo-pulmo-recuperacion"
import { marDeCortesAcuario } from "./posts/mar-de-cortes-acuario"
import { islaEspirituSanto } from "./posts/isla-espiritu-santo"
import { mejorEpocaLaPaz } from "./posts/mejor-epoca-la-paz"
import { sardineRun } from "./posts/sardine-run"
import { temperaturaAguaLaPaz } from "./posts/temperatura-agua-la-paz"
import { ballenasBcs } from "./posts/ballenas-bcs"
import { elNinoFauna } from "./posts/el-nino-fauna"
import { marlinRayado } from "./posts/marlin-rayado"
import { bloqueadorBiodegradable } from "./posts/bloqueador-biodegradable"
import { queLlevarTourLancha } from "./posts/que-llevar-tour-lancha"
import { fotoidentificacion } from "./posts/fotoidentificacion"
import { playaBalandra } from "./posts/playa-balandra"
import { bucearSinCertificacion } from "./posts/bucear-sin-certificacion"
import { snorkelOBuceo } from "./posts/snorkel-o-buceo"
import { cuantosDiasLaPaz } from "./posts/cuantos-dias-la-paz"
import { sardineRunPorQue } from "./posts/sardine-run-por-que"
import { surgencias } from "./posts/surgencias"
import { corrienteDeCalifornia } from "./posts/corriente-de-california"
import { cadenaSardineRun } from "./posts/cadena-sardine-run"
import { bolaDeSardinas } from "./posts/bola-de-sardinas"
import { sardinaDelPacifico } from "./posts/sardina-del-pacifico"
import { animalesSardineRun } from "./posts/animales-sardine-run"
import { marlinCaza } from "./posts/marlin-caza"
import { lobosSardineRun } from "./posts/lobos-sardine-run"
import { ballenaDeBryde } from "./posts/ballena-de-bryde"
import { avesSardineRun } from "./posts/aves-sardine-run"
import { superNino2026 } from "./posts/super-nino-2026"
import { laMancha } from "./posts/la-mancha"
import { sardineRunMundo } from "./posts/sardine-run-mundo"
import { ciclosSardinaAnchoveta } from "./posts/ciclos-sardina-anchoveta"
import { magdalenaMesAMes } from "./posts/magdalena-mes-a-mes"
import { certificacionOpenWaterPrecio } from "./posts/certificacion-open-water-precio"
import { mareoEnLancha } from "./posts/mareo-en-lancha"
import { ninosToursLaPaz } from "./posts/ninos-tours-la-paz"
import { huracanesBcs } from "./posts/huracanes-bcs"
import { mejorEpocaBucearLaPaz } from "./posts/mejor-epoca-bucear-la-paz"
import { losIslotesLobosMarinos } from "./posts/los-islotes-lobos-marinos"
import { seguridadLaPaz } from "./posts/seguridad-la-paz"
import { comoLlegarLaPaz } from "./posts/como-llegar-la-paz"
import { mejoresPlayasLaPaz } from "./posts/mejores-playas-la-paz"
import { queComerLaPaz } from "./posts/que-comer-la-paz"
import { laPazOLosCabos } from "./posts/la-paz-o-los-cabos"
import { climaLaPazMesAMes } from "./posts/clima-la-paz-mes-a-mes"
import { tiburonBallenaTamanoEdad } from "./posts/tiburon-ballena-tamano-edad"
import { tiburonBallenaEnPeligro } from "./posts/tiburon-ballena-en-peligro"
import { delfinesMarDeCortes } from "./posts/delfines-mar-de-cortes"
import { tortugasMarinasBcs } from "./posts/tortugas-marinas-bcs"
import { mantaVsMobula } from "./posts/manta-vs-mobula"
import { rayasPlayaPicaduras } from "./posts/rayas-playa-picaduras"
import { ballenaJorobadaTemporada } from "./posts/ballena-jorobada-temporada"
import { ballenaAzulLoreto } from "./posts/ballena-azul-loreto"
import { vaquitaMarina } from "./posts/vaquita-marina"
import { pecesSnorkelLaPaz } from "./posts/peces-snorkel-la-paz"
import { tourTiburonBallenaLaPaz } from "./posts/tour-tiburon-ballena-la-paz"
import { queComenTiburonesBallena } from "./posts/que-comen-tiburones-ballena"
import { tiburonBallenaLaPazVsHolbox } from "./posts/tiburon-ballena-la-paz-vs-holbox"
import { porQueHayTiburonesBallenaEnLaPaz } from "./posts/por-que-hay-tiburones-ballena-en-la-paz"
import { nadarTiburonBallenaPrimeraVez } from "./posts/nadar-tiburon-ballena-primera-vez"
import { llegarLaPazDesdeEuropa } from "./posts/llegar-la-paz-desde-europa"
import { llegarLaPazDesdeEstadosUnidos } from "./posts/llegar-la-paz-desde-estados-unidos"
import { requisitosEntrarMexico } from "./posts/requisitos-entrar-mexico"
import { cuantoCuestaViajeLaPaz } from "./posts/cuanto-cuesta-viaje-la-paz"
import { valeLaPenaLaPaz } from "./posts/vale-la-pena-la-paz"
import { reservarToursAnticipacion } from "./posts/reservar-tours-anticipacion"
import { dineroEnLaPaz } from "./posts/dinero-en-la-paz"
import { rentarAutoBcs } from "./posts/rentar-auto-bcs"
import { saludViajarLaPaz } from "./posts/salud-viajar-la-paz"
import { cuandoViajarDesdeEuropa } from "./posts/cuando-viajar-desde-europa"
import { guiaBuceoCaboPulmo } from "./posts/guia-buceo-cabo-pulmo"
import { tiburonToroCaboPulmo } from "./posts/tiburon-toro-cabo-pulmo"
import { tiburonMartilloElBajo } from "./posts/tiburon-martillo-el-bajo"
import { mejoresSitiosBuceoLaPaz } from "./posts/mejores-sitios-buceo-la-paz"
import { tourEspirituSantoGuia } from "./posts/tour-espiritu-santo-guia"
import { safariMarinoLaVentana } from "./posts/safari-marino-la-ventana"
import { tourBallenaGrisPuertoChale } from "./posts/tour-ballena-gris-puerto-chale"
import { elegirOperadorToursLaPaz } from "./posts/elegir-operador-tours-la-paz"
import { turismoResponsableFauna } from "./posts/turismo-responsable-fauna"
import { islaPartidaEnsenadaGrande } from "./posts/isla-partida-ensenada-grande"
import { mejoresToursLaPaz } from "./posts/mejores-tours-la-paz"
import { queHacerLaVentana } from "./posts/que-hacer-la-ventana"
import { snorkelCercaLosCabos } from "./posts/snorkel-cerca-los-cabos"
import { centroBuceoLaPaz } from "./posts/centro-buceo-la-paz"
import { comoIrSardineRun } from "./posts/como-ir-sardine-run"
import { paquetesToursLaPaz } from "./posts/paquetes-tours-la-paz"
import { excursionesDesdeLaPaz } from "./posts/excursiones-desde-la-paz"
import { snorkelEnLaPaz } from "./posts/snorkel-en-la-paz"
import { toursBiologoMarinoLaPaz } from "./posts/tours-biologo-marino-la-paz"
import { vuelosEstadosUnidosLosCabos } from "./posts/vuelos-estados-unidos-los-cabos"
import { vuelosLosAngeles } from "./posts/vuelos-los-angeles"
import { vuelosSanDiego } from "./posts/vuelos-san-diego"
import { vuelosOrangeCounty } from "./posts/vuelos-orange-county"
import { vuelosSanFrancisco } from "./posts/vuelos-san-francisco"
import { vuelosSanJoseCalifornia } from "./posts/vuelos-san-jose-california"
import { vuelosOakland } from "./posts/vuelos-oakland"
import { vuelosSacramento } from "./posts/vuelos-sacramento"
import { vuelosPhoenix } from "./posts/vuelos-phoenix"
import { vuelosLasVegas } from "./posts/vuelos-las-vegas"
import { vuelosSeattle } from "./posts/vuelos-seattle"
import { vuelosSaltLakeCity } from "./posts/vuelos-salt-lake-city"
import { vuelosDenver } from "./posts/vuelos-denver"
import { vuelosDallas } from "./posts/vuelos-dallas"
import { vuelosHouston } from "./posts/vuelos-houston"
import { vuelosAustin } from "./posts/vuelos-austin"
import { vuelosChicago } from "./posts/vuelos-chicago"
import { vuelosMinneapolis } from "./posts/vuelos-minneapolis"
import { vuelosAtlanta } from "./posts/vuelos-atlanta"
import { vuelosNuevaYork } from "./posts/vuelos-nueva-york"
import { vuelosFrankfurt } from "./posts/vuelos-frankfurt"
import { vuelosMunich } from "./posts/vuelos-munich"
import { vuelosZurich } from "./posts/vuelos-zurich"
import { vuelosMadrid } from "./posts/vuelos-madrid"
import { vuelosBarcelona } from "./posts/vuelos-barcelona"
import { vuelosRoma } from "./posts/vuelos-roma"
import { vuelosMilan } from "./posts/vuelos-milan"
import { vuelosLondres } from "./posts/vuelos-londres"
import { vuelosParis } from "./posts/vuelos-paris"
import { vuelosAmsterdam } from "./posts/vuelos-amsterdam"
import { vuelosCancunBajaCaliforniaSur } from "./posts/vuelos-cancun-baja-california-sur"
import { vuelosCiudadDeMexico } from "./posts/vuelos-ciudad-de-mexico"
import { springBreakLaPaz } from "./posts/spring-break-la-paz"
import { caboALaPazEnUnDia } from "./posts/cabo-a-la-paz-en-un-dia"
import { springBreakGrupos } from "./posts/spring-break-grupos"
import { springBreakFamilias } from "./posts/spring-break-familias"
import { semanaSantaLaPaz } from "./posts/semana-santa-la-paz"
import { vuelosCanadaLosCabos } from "./posts/vuelos-canada-los-cabos"
import { vuelosVancouver } from "./posts/vuelos-vancouver"
import { vuelosCalgary } from "./posts/vuelos-calgary"
import { vuelosToronto } from "./posts/vuelos-toronto"
import { vuelosMontreal } from "./posts/vuelos-montreal"
import { cachalotesGolfoDeCalifornia } from "./posts/cachalotes-golfo-de-california"
import { calamarGiganteGolfoDeCalifornia } from "./posts/calamar-gigante-golfo-de-california"
import { avesMarinasLaPaz } from "./posts/aves-marinas-la-paz"
import { medusasLaPaz } from "./posts/medusas-la-paz"
import { mareasRojasLaPaz } from "./posts/mareas-rojas-la-paz"
import { vientoNorteLaPaz } from "./posts/viento-norte-la-paz"
import { bahiaDeLaPazRemolino } from "./posts/bahia-de-la-paz-remolino"
import { bahiaMagdalenaGeografia } from "./posts/bahia-magdalena-geografia"
import { islaCerralvo } from "./posts/isla-cerralvo"
import { formacionGolfoDeCalifornia } from "./posts/formacion-golfo-de-california"
import { laPazEnDiciembre } from "./posts/la-paz-en-diciembre"
import { laPazEnEnero } from "./posts/la-paz-en-enero"
import { navidadYAnoNuevoLaPaz } from "./posts/navidad-y-ano-nuevo-la-paz"
import { queLlevarLaPazInvierno } from "./posts/que-llevar-la-paz-invierno"
import { snorkelInviernoLaPaz } from "./posts/snorkel-invierno-la-paz"
import { itinerarioInviernoLaPaz } from "./posts/itinerario-invierno-la-paz"
import { inviernoLargoLaPaz } from "./posts/invierno-largo-la-paz"
import { navidadLosCabosEscapadaLaPaz } from "./posts/navidad-los-cabos-escapada-la-paz"
import { planesDiasDeVientoLaPaz } from "./posts/planes-dias-de-viento-la-paz"
import { queTourElegirInvierno } from "./posts/que-tour-elegir-invierno"
import { bioluminiscenciaLaPaz } from "./posts/bioluminiscencia-la-paz"
import { mobulasPeligrosas } from "./posts/mobulas-peligrosas"
import { hayTiburonesLaPaz } from "./posts/hay-tiburones-la-paz"
import { cardonBajaCaliforniaSur } from "./posts/cardon-baja-california-sur"
import { manglaresLaPaz } from "./posts/manglares-la-paz"
import { laPazOLoreto } from "./posts/la-paz-o-loreto"
import { sargazoLaPaz } from "./posts/sargazo-la-paz"
import { coralesLaPaz } from "./posts/corales-la-paz"
import { faunaEndemicaEspirituSanto } from "./posts/fauna-endemica-espiritu-santo"
import { acamparIslaEspirituSanto } from "./posts/acampar-isla-espiritu-santo"
import { ballenaGrisVsJorobada } from "./posts/ballena-gris-vs-jorobada"
import { tiburonBallenaEtico } from "./posts/tiburon-ballena-etico"
import { lobosMarinosPeligrosos } from "./posts/lobos-marinos-peligrosos"
import { buceoLaPazOCaboPulmo } from "./posts/buceo-la-paz-o-cabo-pulmo"
import { pulposMorenasNudibranquios } from "./posts/pulpos-morenas-nudibranquios"
import { nadarConOrcas } from "./posts/nadar-con-orcas"
import { barcosHundidosLaPaz } from "./posts/barcos-hundidos-la-paz"
import { areasNaturalesProtegidasBcs } from "./posts/areas-naturales-protegidas-bcs"
import { vientoCoromuel } from "./posts/viento-coromuel"
import { sierraLaLaguna } from "./posts/sierra-la-laguna"
import { todosSantosElTriunfo } from "./posts/todos-santos-el-triunfo"
import { pezGloboBoteteLaPaz } from "./posts/pez-globo-botete-la-paz"
import { loboMarinoLeonMarinoFoca } from "./posts/lobo-marino-leon-marino-foca"
import { alacranesLaPazBcs } from "./posts/alacranes-la-paz-bcs"
import { serpientesBajaCaliforniaSur } from "./posts/serpientes-baja-california-sur"
import { pitahayaBajaCaliforniaSur } from "./posts/pitahaya-baja-california-sur"
import { elMogoteLaPaz } from "./posts/el-mogote-la-paz"
import { tembloresLaPazBcs } from "./posts/temblores-la-paz-bcs"
import { perlasDeLaPaz } from "./posts/perlas-de-la-paz"
import { mareasLaPazBcs } from "./posts/mareas-la-paz-bcs"
import { damianaBajaCaliforniaSur } from "./posts/damiana-baja-california-sur"
import { oasisBajaCaliforniaSur } from "./posts/oasis-baja-california-sur"
import { liberacionTortugasLaPaz } from "./posts/liberacion-tortugas-la-paz"
import { almejaChocolata } from "./posts/almeja-chocolata"
import { iguanaColaEspinosaBcs } from "./posts/iguana-cola-espinosa-bcs"
import { colibriDeXantus } from "./posts/colibri-de-xantus"
import { animalesBajaCaliforniaSur } from "./posts/animales-baja-california-sur"
import { plantasBajaCaliforniaSur } from "./posts/plantas-baja-california-sur"
import { animalesEnPeligroBcs } from "./posts/animales-en-peligro-bcs"
import { volcanesBajaCaliforniaSur } from "./posts/volcanes-baja-california-sur"
import { calloDeHachaBcs } from "./posts/callo-de-hacha-bcs"
import { langostaBajaCaliforniaSur } from "./posts/langosta-baja-california-sur"
import { puestaDeSolLaPazBcs } from "./posts/puesta-de-sol-la-paz-bcs"
import { borregoCimarronBcs } from "./posts/borrego-cimarron-bcs"
import { avesDeLaPazBcs } from "./posts/aves-de-la-paz-bcs"
import { erizosDeMarLaPaz } from "./posts/erizos-de-mar-la-paz"
import { pepinoDeMarBcs } from "./posts/pepino-de-mar-bcs"
import { cactusBajaCaliforniaSur } from "./posts/cactus-baja-california-sur"
import { ballenaDeAletaGolfoDeCalifornia } from "./posts/ballena-de-aleta-golfo-de-california"
import { totoabaGolfoDeCalifornia } from "./posts/totoaba-golfo-de-california"
import { murcielagoPescador } from "./posts/murcielago-pescador"
import { doradoPezBcs } from "./posts/dorado-pez-bcs"
import { pezVelaGolfoDeCalifornia } from "./posts/pez-vela-golfo-de-california"
import { pezSierraGolfoDeCalifornia } from "./posts/pez-sierra-golfo-de-california"
import { ballenaGrisExtintaAtlantico } from "./posts/ballena-gris-extinta-atlantico"
import { piqueroPatasAzules } from "./posts/piquero-patas-azules"
import { abulonBajaCaliforniaSur } from "./posts/abulon-baja-california-sur"
import { pezBallestaCochito } from "./posts/pez-ballesta-cochito"
import { meroGiganteGolfoDeCalifornia } from "./posts/mero-gigante-golfo-de-california"
import { aguilaPescadoraBcs } from "./posts/aguila-pescadora-bcs"
import { caballitoDeMarGolfoDeCalifornia } from "./posts/caballito-de-mar-golfo-de-california"
import { pezGalloBajaCaliforniaSur } from "./posts/pez-gallo-baja-california-sur"
import { pezLoroMarDeCortes } from "./posts/pez-loro-mar-de-cortes"
import { ballenaGrisVsBallenaAzul } from "./posts/ballena-gris-vs-ballena-azul"
import { pelicanoPardoBcs } from "./posts/pelicano-pardo-bcs"
import { tiburonSedosoBcs } from "./posts/tiburon-sedoso-bcs"
import { estrellaCoronaDeEspinas } from "./posts/estrella-corona-de-espinas"
import { pezLunaGolfoDeCalifornia } from "./posts/pez-luna-golfo-de-california"
import { tiburonZorroBcs } from "./posts/tiburon-zorro-bcs"
import { tiburonBlancoBcs } from "./posts/tiburon-blanco-bcs"
import { tiburonMakoBcs } from "./posts/tiburon-mako-bcs"
import { langostillaRojaBcs } from "./posts/langostilla-roja-bcs"
import { tiburonAzulBcs } from "./posts/tiburon-azul-bcs"
import { pezEspadaBcs } from "./posts/pez-espada-bcs"
import { falsaOrcaBcs } from "./posts/falsa-orca-bcs"
import { pezGuitarraBcs } from "./posts/pez-guitarra-bcs"
import { fragataMagnificaBcs } from "./posts/fragata-magnifica-bcs"
import { tiburonGataBcs } from "./posts/tiburon-gata-bcs"
import { pezAngelReyYPezAngelDeCortes } from "./posts/pez-angel-rey-y-pez-angel-de-cortes"
import { ballenaMinkeGolfoDeCalifornia } from "./posts/ballena-minke-golfo-de-california"
import { pezEscorpionYPezPiedraGolfoDeCalifornia } from "./posts/pez-escorpion-y-pez-piedra-golfo-de-california"

/**
 * Todos los artículos del blog. Cada artículo vive en su propio archivo en
 * ./posts y se registra aquí. Los datos científicos llevan cita a su fuente.
 * Mapa completo de temas (publicados y pendientes): docs/blog/mapa-de-temas.md
 */
const basePosts: BlogPost[] = [
	tiburonBallenaTemporada,
	tiburonBallenaReglas,
	tiburonBallenaPeligroso,
	ballenaGrisTemporada,
	ballenaGrisMigracion,
	lobosMarinosNadar,
	mobulasTemporada,
	mobulasSaltan,
	orcasMarDeCortes,
	caboPulmoRecuperacion,
	marDeCortesAcuario,
	islaEspirituSanto,
	mejorEpocaLaPaz,
	sardineRun,
	temperaturaAguaLaPaz,
	ballenasBcs,
	elNinoFauna,
	marlinRayado,
	bloqueadorBiodegradable,
	queLlevarTourLancha,
	fotoidentificacion,
	playaBalandra,
	bucearSinCertificacion,
	snorkelOBuceo,
	cuantosDiasLaPaz,
	sardineRunPorQue,
	surgencias,
	corrienteDeCalifornia,
	cadenaSardineRun,
	bolaDeSardinas,
	sardinaDelPacifico,
	animalesSardineRun,
	marlinCaza,
	lobosSardineRun,
	ballenaDeBryde,
	avesSardineRun,
	superNino2026,
	laMancha,
	sardineRunMundo,
	ciclosSardinaAnchoveta,
	magdalenaMesAMes,
	certificacionOpenWaterPrecio,
	mareoEnLancha,
	ninosToursLaPaz,
	huracanesBcs,
	mejorEpocaBucearLaPaz,
	losIslotesLobosMarinos,
	seguridadLaPaz,
	comoLlegarLaPaz,
	mejoresPlayasLaPaz,
	queComerLaPaz,
	laPazOLosCabos,
	climaLaPazMesAMes,
	tiburonBallenaTamanoEdad,
	tiburonBallenaEnPeligro,
	delfinesMarDeCortes,
	tortugasMarinasBcs,
	mantaVsMobula,
	rayasPlayaPicaduras,
	ballenaJorobadaTemporada,
	ballenaAzulLoreto,
	vaquitaMarina,
	pecesSnorkelLaPaz,
	tourTiburonBallenaLaPaz,
	queComenTiburonesBallena,
	tiburonBallenaLaPazVsHolbox,
	porQueHayTiburonesBallenaEnLaPaz,
	nadarTiburonBallenaPrimeraVez,
	llegarLaPazDesdeEuropa,
	llegarLaPazDesdeEstadosUnidos,
	requisitosEntrarMexico,
	cuantoCuestaViajeLaPaz,
	valeLaPenaLaPaz,
	reservarToursAnticipacion,
	dineroEnLaPaz,
	rentarAutoBcs,
	saludViajarLaPaz,
	cuandoViajarDesdeEuropa,
	guiaBuceoCaboPulmo,
	tiburonToroCaboPulmo,
	tiburonMartilloElBajo,
	mejoresSitiosBuceoLaPaz,
	tourEspirituSantoGuia,
	safariMarinoLaVentana,
	tourBallenaGrisPuertoChale,
	elegirOperadorToursLaPaz,
	turismoResponsableFauna,
	islaPartidaEnsenadaGrande,
	mejoresToursLaPaz,
	queHacerLaVentana,
	snorkelCercaLosCabos,
	centroBuceoLaPaz,
	comoIrSardineRun,
	paquetesToursLaPaz,
	excursionesDesdeLaPaz,
	snorkelEnLaPaz,
	toursBiologoMarinoLaPaz,
	vuelosEstadosUnidosLosCabos,
	vuelosLosAngeles,
	vuelosSanDiego,
	vuelosOrangeCounty,
	vuelosSanFrancisco,
	vuelosSanJoseCalifornia,
	vuelosOakland,
	vuelosSacramento,
	vuelosPhoenix,
	vuelosLasVegas,
	vuelosSeattle,
	vuelosSaltLakeCity,
	vuelosDenver,
	vuelosDallas,
	vuelosHouston,
	vuelosAustin,
	vuelosChicago,
	vuelosMinneapolis,
	vuelosAtlanta,
	vuelosNuevaYork,
	vuelosFrankfurt,
	vuelosMunich,
	vuelosZurich,
	vuelosMadrid,
	vuelosBarcelona,
	vuelosRoma,
	vuelosMilan,
	vuelosLondres,
	vuelosParis,
	vuelosAmsterdam,
	vuelosCancunBajaCaliforniaSur,
	vuelosCiudadDeMexico,
	springBreakLaPaz,
	caboALaPazEnUnDia,
	springBreakGrupos,
	springBreakFamilias,
	semanaSantaLaPaz,
	vuelosCanadaLosCabos,
	vuelosVancouver,
	vuelosCalgary,
	vuelosToronto,
	vuelosMontreal,
	cachalotesGolfoDeCalifornia,
	calamarGiganteGolfoDeCalifornia,
	avesMarinasLaPaz,
	medusasLaPaz,
	mareasRojasLaPaz,
	vientoNorteLaPaz,
	bahiaDeLaPazRemolino,
	bahiaMagdalenaGeografia,
	islaCerralvo,
	formacionGolfoDeCalifornia,
	laPazEnDiciembre,
	laPazEnEnero,
	navidadYAnoNuevoLaPaz,
	queLlevarLaPazInvierno,
	snorkelInviernoLaPaz,
	itinerarioInviernoLaPaz,
	inviernoLargoLaPaz,
	navidadLosCabosEscapadaLaPaz,
	planesDiasDeVientoLaPaz,
	queTourElegirInvierno,
	bioluminiscenciaLaPaz,
	mobulasPeligrosas,
	hayTiburonesLaPaz,
	cardonBajaCaliforniaSur,
	manglaresLaPaz,
	laPazOLoreto,
	sargazoLaPaz,
	coralesLaPaz,
	faunaEndemicaEspirituSanto,
	acamparIslaEspirituSanto,
	ballenaGrisVsJorobada,
	tiburonBallenaEtico,
	lobosMarinosPeligrosos,
	buceoLaPazOCaboPulmo,
	pulposMorenasNudibranquios,
	nadarConOrcas,
	barcosHundidosLaPaz,
	areasNaturalesProtegidasBcs,
	vientoCoromuel,
	sierraLaLaguna,
	todosSantosElTriunfo,
	pezGloboBoteteLaPaz,
	loboMarinoLeonMarinoFoca,
	alacranesLaPazBcs,
	serpientesBajaCaliforniaSur,
	pitahayaBajaCaliforniaSur,
	elMogoteLaPaz,
	tembloresLaPazBcs,
	perlasDeLaPaz,
	mareasLaPazBcs,
	damianaBajaCaliforniaSur,
	oasisBajaCaliforniaSur,
	liberacionTortugasLaPaz,
	almejaChocolata,
	iguanaColaEspinosaBcs,
	colibriDeXantus,
	animalesBajaCaliforniaSur,
	plantasBajaCaliforniaSur,
	animalesEnPeligroBcs,
	volcanesBajaCaliforniaSur,
	calloDeHachaBcs,
	langostaBajaCaliforniaSur,
	puestaDeSolLaPazBcs,
	borregoCimarronBcs,
	avesDeLaPazBcs,
	erizosDeMarLaPaz,
	pepinoDeMarBcs,
	cactusBajaCaliforniaSur,
	ballenaDeAletaGolfoDeCalifornia,
	totoabaGolfoDeCalifornia,
	murcielagoPescador,
	doradoPezBcs,
	pezVelaGolfoDeCalifornia,
	pezSierraGolfoDeCalifornia,
	ballenaGrisExtintaAtlantico,
	piqueroPatasAzules,
	abulonBajaCaliforniaSur,
	pezBallestaCochito,
	meroGiganteGolfoDeCalifornia,
	aguilaPescadoraBcs,
	caballitoDeMarGolfoDeCalifornia,
	pezGalloBajaCaliforniaSur,
	pezLoroMarDeCortes,
	ballenaGrisVsBallenaAzul,
	pelicanoPardoBcs,
	tiburonSedosoBcs,
	estrellaCoronaDeEspinas,
	pezLunaGolfoDeCalifornia,
	tiburonZorroBcs,
	tiburonBlancoBcs,
	tiburonMakoBcs,
	langostillaRojaBcs,
	tiburonAzulBcs,
	pezEspadaBcs,
	falsaOrcaBcs,
	pezGuitarraBcs,
	fragataMagnificaBcs,
	tiburonGataBcs,
	pezAngelReyYPezAngelDeCortes,
	ballenaMinkeGolfoDeCalifornia,
	pezEscorpionYPezPiedraGolfoDeCalifornia,
]

/** Artículos con sus traducciones (fr, de, it, ca) ya adjuntas cuando existen. */
export const blogPosts: BlogPost[] = basePosts.map((p) => {
	const out: BlogPost = { ...p }
	for (const lang of BLOG_EXTRA_LOCALES) {
		const c = blogTranslations[lang][p.id]
		if (c) out[lang] = c
	}
	return out
})
