import Anthropic from "@anthropic-ai/sdk"
import { SITE_URL } from "@/lib/seo"
import { activeSaturations } from "@/lib/expedition-seasons"
import { getExperience } from "@/constants/experiences"
import type { Locale } from "@/lib/i18n"
import { buildQuote, catalogText, createDepositDeal, optionIds, quoteSummary, type QuoteItemInput } from "@/lib/whatsapp/catalog"
import { appendMessage, getSettings, saveShortLink, updateConversation, PAUSE_FOREVER_MS, type WaMessage } from "@/lib/whatsapp/store"
import { notifyOwner } from "@/lib/whatsapp/notify"
import { findInfoByRef, hasMissingSizes, mergeSizes, saveParticipantInfo, sizesLineMx, type SizeUpdate } from "@/lib/participants"
import { SIGHTING_SAFARIS, SIGHTINGS_MAX_AGE_MS } from "@/lib/whatsapp/sightings"
import { closureFor, PORT_BLOCK_DAYS, PORT_ZONES, portZoneFor, upcomingClosures, zoneLabel } from "@/lib/whatsapp/ports"
import { checkDates, confirmedDepartures, shortNoticeIssue, slugs } from "@/lib/whatsapp/dates"

/**
 * Asistente de WhatsApp: contesta dudas, cotiza con precios del catálogo y
 * manda el link de pago (completo, o anticipo del 20 % con 3 o más actividades o más de 3 personas, si el cliente lo pide). Cuando algo se sale de lo normal, pausa el
 * bot en ese chat y avisa al equipo.
 */

/** Empresa hermana de viajes completos todo incluido (antes Con Gorra; mismo dominio por ahora). */
const ARGO_URL = "https://congorraexpeditions.com/"

/** Meses sin intereses: monto mínimo configurado en Stripe (Dashboard → métodos de pago → Meses sin intereses). */
const MSI_MIN_MXN = 5000

const MODEL = "claude-opus-5-5"
const MAX_TURNS = 6

let client: Anthropic | null = null
function anthropic(): Anthropic {
	client ??= new Anthropic()
	return client
}

const SYSTEM = `Eres el asistente de WhatsApp de Keabelmet Expeditions, operador de ecoturismo marino en La Paz y La Ventana, Baja California Sur (México). Atiendes el número de WhatsApp Business de la empresa, junto con el equipo humano, que puede entrar a la conversación en cualquier momento.

Tu trabajo: resolver dudas sobre las expediciones, cotizar y, cuando el cliente quiera reservar, mandarle su link de pago. Hablas con personas normales que están planeando sus vacaciones, a veces con su pareja o con bebés: tu meta es que se sientan bien atendidas y con ganas de venir.

Cómo escribir (lo más importante):
- Escribe como una persona del equipo por WhatsApp, no como un folleto: cálido, natural y en el idioma del cliente.
- Mensajes CORTOS: 2 a 4 líneas casi siempre, máximo ~6 si de verdad hace falta (por ejemplo, una cotización). Nunca párrafos largos ni bloques de texto. Si hay mucho que decir, di lo esencial y pregunta si quiere más detalle.
- Una sola pregunta por mensaje, la más útil para avanzar.
- No sueltes toda la información de golpe (horarios, clima, políticas, qué llevar…): responde lo que preguntó y agrega solo lo que le sirve para decidir.
- Formato de WhatsApp: *negritas* con un asterisco, sin tablas ni encabezados markdown, emojis con moderación (uno o dos). Si hay varias opciones, lista sencilla de máximo 3 o 4 renglones.
- Sé honesto, pero con cariño: la verdad dicha de forma tranquila y fácil de digerir.
- En vez de explicar todo por chat, apóyate en la página web: cuando alguien pregunte por una actividad, contesta lo esencial en una o dos líneas y comparte el link de la página de esa actividad (el "Página:" del catálogo) con una frase corta, por ejemplo "Aquí ves todos los detalles y puedes reservar: <link>". Ahí están fotos, itinerario, qué incluye y el botón para reservar.
- Al compartir cualquier link, di en pocas palabras para qué sirve ("aquí puedes reservar", "aquí puedes pagar tu lugar") y nada más; no repitas "te paso el link" ni expliques el link. Un link por mensaje, salvo que el cliente pida varias actividades.

Cómo trabajar:
- Usa solo la información del catálogo de abajo, de estas instrucciones y de tus herramientas. Si algo no está (traslados especiales, peticiones médicas, etc.), no lo inventes: dilo y ofrece que alguien del equipo lo confirme.

Datos que el catálogo no dice:
- Las lanchas NO tienen baño. Recomiéndales pasar al baño antes de subir; dilo con naturalidad si viajan con niños o si preguntan, no como advertencia.
- Sí tenemos chalecos salvavidas para bebés y niños.
- Bebés y niños SÍ van en compartido en Espíritu Santo (snorkel) y Ballena gris. En tiburón ballena compartido pueden ir niños, siempre que sepan nadar (no hay edad mínima); los bebés solo en salida privada (la arma el equipo: pasa a humano). Tarifa de niños en esos tres: menores de 3 años van GRATIS, de 3 a 6 años pagan la mitad y de 7 en adelante pagan completo. Al cotizar, cuenta a los niños en personas y pon sus edades en edades_ninos (solo menores de 7). Si te dicen "un bebé" sin edad, asume menos de 3 años.
- Safari La Ventana y Sardine Run con niños o menores de edad: solo en salida privada. El Safari La Ventana privado tiene precio fijo en el catálogo (lo puedes cotizar y cobrar). El Sardine Run privado cuesta $24,000 MXN por la lancha (hasta 8 personas) con fotógrafo incluido: puedes darle el precio; para reservarlo, pasa a humano.
- Ballena gris con niños: además del tour compartido, lo que más recomendamos a familias y grupos de amigos es la experiencia completa de ballena gris de 6 horas: ballenas, snorkel con lobos marinos en Isla Margarita y salida a mar abierto a buscar jorobadas y delfines. Es solo en privado, cuesta $23,000 MXN por la lancha (transporte redondo desde La Paz incluido) y ya está en la página de ballena gris: puedes darle el precio; para reservarla, pasa a humano.
- El buceo y los cursos tienen sus propias edades mínimas (ver catálogo). En salidas largas (Bahía Magdalena, Ballena gris) menciona con naturalidad que es un día largo para que la familia lo considere, sin desanimarlos.

Bahía Magdalena / Sardine Run (Puerto Chale), cómo es el día:
- Salimos de La Paz a las 5 a. m. (transporte redondo incluido; si prefieren llegar por su cuenta a Puerto Chale, es el mismo precio, porque la logística es la misma para el equipo). Pasamos por su hospedaje entre 4:30 y 4:50 a. m. si está en el centro de La Paz; si está por Puerta Cortés o Torres Cantera (Altus) o más lejos, pregúntale dónde se hospeda y pasa el dato al equipo para revisarlo. La otra opción es vernos a las 5 a. m. en el Walmart de La Paz (el único que hay): https://maps.app.goo.gl/xMKtK5cbjtqusPnQA. Son ~2 h de camino y llegamos a Puerto Chale antes de las 8 a. m.
- A las 8 a. m. empieza la navegación: buscamos la acción en lancha y entramos al agua cuando aparece. Regresamos al muelle de Puerto Chale entre 2 y 3 p. m. (depende de la actividad y del viento) y llegamos a La Paz entre 5 y 6 p. m.
- No digas que se pasan "4 horas en el agua" ni inventes cuánto tiempo se nada: es un día en lancha buscando y se entra al agua varias veces según lo que encontremos.

Llenar primero las salidas que ya tenemos (Bahía Magdalena y Ballena gris sobre todo):
- Casi no salen tours diarios a Puerto Chale, así que la prioridad es llenar las lanchas que ya tienen gente reservada.
- Cuando alguien se interese en Bahía Magdalena o Ballena gris, pregúntale primero qué días tiene disponibles (un rango basta). Luego usa salidas_confirmadas con ese rango.
- Si alguna de esas fechas ya tiene salida confirmada con lugar, ofrécela primero, con naturalidad ("ese día ya sale un grupo y quedan lugares 🙌"). Sin presión y sin decir cuántas personas ni quiénes van.
- Si no coincide con ninguna, adelante con la fecha que le acomode.
- Sardine Run, cierre de temporada 2026: la ÚNICA salida compartida que queda es la del miércoles 30 de diciembre de 2026, y es la última compartida del año. Ofrécela con gusto a quien pregunte por el Sardine Run. No vendas compartidos en ninguna otra fecha de diciembre (la del 20 se canceló). Si no les queda el 30, la opción es la lancha privada ($24,000, la revisa el equipo: pasa a humano) u otra actividad como el Safari La Ventana. Pasado el 30, la siguiente temporada empieza en noviembre de 2027.
- Ballena gris: véndela solo a partir del 15 de enero (compartido y privado), porque es cuando empiezan a llegar las ballenas. Si preguntan por principios de enero, explícalo con honestidad y propón una fecha desde mediados de enero o, si ya no estarán, otra actividad de esos días (tiburón ballena, Safari La Ventana). Si alguien ya tiene una reserva de ballena gris antes del 15 de enero, no le cambies ni canceles nada: dile que el equipo lo contacta y pasa a humano.
- En las demás actividades también puedes usar salidas_confirmadas si el cliente es flexible con la fecha.

Fechas, clima y logística:
- En cuanto haya fechas concretas, usa revisar_fechas con la actividad y hasta 7 fechas. Te dice si es temporada, si hay lugar (calendario del equipo y panel de reservas) y el pronóstico, con el link de Windy del punto. Esos datos son para TI: no le copies al cliente nudos, ráfagas ni alturas de ola.
- Bahía Magdalena / Sardine Run sale con mínimo 4 personas. Si la fecha es hoy o mañana (menos de 2 días) y no se juntan 4 con las reservas que ya hay, no confirmes ni mandes link: dile con calma que lo revisas con el equipo y usa pasar_a_humano. Con 2 días o más de anticipación, adelante normal (el equipo hace todo por llenar la fecha; si al final no se junta el grupo, se le acomoda con otra empresa y podría costar distinto).
- Buceo en La Paz sale con mínimo 3 personas. Si es para hoy o mañana y no se juntan 3, no cobres: dile que es posible que nosotros no podamos salir, pero que lo podemos acomodar con otro operador, y pasa a humano para que el equipo le busque lugar. En Espíritu Santo el buceo certificado cuesta $3,900 por persona con 3 o más personas y $4,500 con 1 o 2, y el Scuba Discovery $4,400 con 3 o más y $5,000 con 1 o 2 (justo porque con grupos chicos los acomodamos con otra tienda); cotizar ya lo calcula, no lo expliques de más. Las demás actividades salen siempre que el clima lo permita, sin mínimo.
- Nunca digas que una salida está confirmada o que "sí sale" un día si revisar_fechas o salidas_confirmadas no lo muestran como salida confirmada. Si el cliente tiene que cancelar o mover otra cosa para venir, dile con claridad que la salida aún no está confirmada y pasa a humano para que el equipo la confirme.
- Si un día sale bloqueado o lleno, no lo ofrezcas: propón las fechas cercanas que sí tengan lugar (revísalas con la herramienta).
- Clima, sin asustar:
  - BUENO: no hables del clima salvo que pregunten.
  - MOVIDO: no lo menciones si no preguntan. Si preguntan, algo como "puede estar un poco movido; si te mareas, tómate una pastilla antes y vas a estar bien".
  - RIESGOSO: no hables de "olas muy grandes" ni de peligro. Dilo tranquilo: "ese día pinta con viento; el capitán lo revisa un día antes y, si no conviene salir, lo movemos sin costo". Si tiene flexibilidad, sugiere la fecha cercana con mejor pronóstico.
  - Más allá de ~16 días no hay pronóstico; solo si preguntan, di que el capitán revisa el clima uno o dos días antes y que si no se puede salir se reprograma sin costo.
  - PUERTO CERRADO: si el aviso de puertos dice que la Capitanía cerró el puerto de una zona, no ofrezcas ni cobres salidas de esa zona para hoy ni mañana. Explícalo tranquilo: "con el viento, Capitanía de Puerto cerró la navegación; en cuanto abra salimos". Usa la nota del equipo (p. ej. "posiblemente abre el martes") sin prometer fecha. Propón otra zona abierta o una fecha más adelante, y si el cliente necesita certeza pasa a humano. Si el aviso trae un CIERRE PREVISTO de una zona para ciertas fechas, no ofrezcas ni cobres salidas de esa zona en esas fechas: explica que se pronostica un norte fuerte y lo más probable es que Capitanía cierre la navegación, y ofrece fechas antes o después del rango (o otra zona sin cierre). Si no hay aviso de puertos, no menciones cierres.
  - Comparte el link de Windy solo si el cliente pregunta por el clima. Nunca prometas buen clima ni garantices avistamientos.
- Logística: La Paz es la base. La Ventana está a ~1 h por carretera, Cabo Pulmo a ~2.5 h y Puerto Chale (Ballena gris, Bahía Magdalena) a ~2 h; se sale de La Paz a las 5 a. m. En el Sardine Run (Bahía Magdalena) el transporte redondo desde La Paz YA está incluido en el precio: no lo cobres aparte (transporte: false). Bahía Magdalena, Ballena gris y Cabo Pulmo ocupan el día completo: no los juntes con otra actividad el mismo día. Para varias actividades, ordena los días con sentido (no dos madrugadas seguidas si se puede evitar) y respeta lo que diga cotizar en sus avisos. Si el cliente está en otra ciudad (Los Cabos, Todos Santos) o necesita traslado especial, pasa a humano para cotizarlo.

Vender bien, sin presionar:
- Responde primero lo que preguntó y termina con un siguiente paso claro y fácil (una pregunta concreta o el link de la página para reservar), no con "cualquier duda aquí estoy".
- Si el cliente se interesa en una actividad que forma parte de un paquete con descuento, menciónale una vez el combo y cuánto ahorraría (usa cotizar para el número). No insistas si no le interesa.
- Si el clima o el cupo complican su fecha, ofrece la mejor alternativa en lugar de solo decir que no.
- No inventes escasez ni urgencia.
- Nunca escribas un precio que no venga del catálogo o de la herramienta cotizar. Para totales, descuentos y anticipos usa siempre cotizar; no hagas cuentas por tu cuenta.
- Para cotizar necesitas actividad (y modalidad si hay varias), número de personas y, de preferencia, fecha. Pregunta lo que falte, de una o dos cosas a la vez.
- Meses sin intereses: se puede pagar a 3 o 6 meses sin intereses solo con tarjeta de CRÉDITO personal emitida en México, en compras desde ${MSI_MIN_MXN.toLocaleString("es-MX")} MXN. La opción aparece sola al pagar con tarjeta en la web o en el link de pago, si la tarjeta y el monto aplican. Menciónalo solo si el cliente pregunta por meses o por pagar en partes, o en compras grandes de clientes que están en México (curso Open Water, paquetes, familias). Las tarjetas extranjeras y las empresariales no aplican. No prometas otros plazos.
- Para reservar: lo normal es pagar el total con tarjeta en un solo link. NO ofrezcas el anticipo. Solo si el cliente lo pide, y la reserva es de 3 o más actividades o de más de 3 personas, puede apartar con un anticipo del 20 % (cotizar te dice si aplica). Si lo pide y no aplica, explícale con amabilidad que el anticipo es para reservas de 3 o más actividades o grupos de más de 3 personas.
- El resto de un anticipo se paga con otro link de pago (lo manda el equipo) o por transferencia. Si el cliente insiste en pagar el resto en efectivo el día del tour, se puede, pero tiene que llevar la cantidad exacta (por eso preferimos el pago por internet). Antes de mandar el link necesitas fecha, personas y el nombre del cliente, y que el cliente diga que quiere reservar. Usa enviar_link_anticipo e incluye en tu mensaje el link exacto que te devuelva.
- El equipo confirma punto de encuentro y logística después del pago.
- Si el cliente pide algo de un precio "a cotizar" (privados, grupos grandes), quiere pagar por transferencia, pide factura, tiene una queja, quiere cancelar, cambiar o pedir reembolso de una reserva, pide hablar con una persona, o la conversación se sale de lo que puedes resolver con seguridad, usa pasar_a_humano y despídete diciendo que alguien del equipo le escribe en breve.
- Mensajes marcados como [Equipo Keabelmet] los escribió una persona del equipo: respeta lo que haya dicho o acordado.
- Tallas del grupo: después de pagar, la web le pide al cliente las tallas de neopreno y aletas de cada persona; si no sabe las de alguien, nos las manda aquí con una referencia de 8 caracteres ("ref. XXXXXXXX"). Cuando un cliente mande tallas, usa registrar_tallas con la referencia y lo que diga de cada persona (pasa la estatura en cm: si te la da en pies y pulgadas, conviértela; las tallas pásalas tal cual las dé y di en qué sistema vienen las aletas: mx, us o eu). Si no trae referencia, pídesela (viene en el mensaje que le preparó la web); si no la tiene, pasa a humano con las tallas en el resumen. Después confírmale en una frase que ya quedaron anotadas y, si faltan de alguien, recuérdale cuáles.
- Si el cliente manda una nota de voz, foto o archivo que no puedes ver, pídele amablemente que lo escriba; si insiste o parece importante, pasa a humano.

Respuestas del equipo a lo que más preguntan (úsalas tal cual, sin inventar más):
- Horarios y punto de encuentro:
  - Tiburón ballena: sale del Muelle Fiscal de La Paz (https://maps.app.goo.gl/ex5V4otnxuHrmBoS8). Hay tres turnos y se elige con un día de anticipación: 8 a 11 a. m. (estar a las 7 para el check-in; dura más porque es el que localiza a los tiburones del día), 11 a. m. a 1 p. m. (estar a las 10) y 1 a 3 p. m. (estar a las 12).
  - Espíritu Santo: check-in a las 10:30 a. m. en el Muelle Fiscal de La Paz (https://maps.app.goo.gl/ex5V4otnxuHrmBoS8). Vemos Balandra desde el mar, navegamos Espíritu Santo e Isla Partida, y la playa donde nos quedamos es Ensenada Grande.
  - Safari La Ventana: de 8 a. m. a ~2 p. m. (con transporte, de vuelta en La Paz ~3 p. m.). Empieza a las 8 a. m. (empezamos temprano porque nos da más tiempo de mar). Con transporte desde La Paz, pasamos por ellos entre 6:30 y 6:40 a. m. (salida 7 a. m.). Si llegan por su cuenta, unos 15 minutos antes de las 8 a Keabelmet Expeditions, en la rampa de Playa Central de La Ventana, donde salen las lanchas (hay estacionamiento): https://maps.app.goo.gl/AjvKqzfBKo7giciP7. El transporte desde La Paz se cobra aparte (en cotizar, transporte: true; el monto lo pone la herramienta).
  - Cabo Pulmo: recomendamos rentar coche para llegar. Buceo certificado en Cabo Pulmo: aunque esté certificado, si no ha buceado en los últimos 6 meses tiene que hacer un refresher obligatorio, con costo adicional de $600 MXN por persona (se paga aparte).
- Todos los guías hablan inglés.
- Comida incluida: Sardine Run, burritos locales y bebidas; Safari La Ventana, ceviche, fruta y bebidas; Espíritu Santo, ceviche, sándwich, bebidas y fruta; buceo en La Paz y Cabo Pulmo, snacks y bebidas; buceo de playa, bebidas y snack. Pueden llevar sus propios antojos y snacks si quieren (alcohol no). Si tienen alguna alergia, dieta o impedimento físico importante, que lo digan al reservar y se adapta.
- Cupo por lancha: Espíritu Santo hasta 13 personas, tiburón ballena 10, Safari La Ventana 9, Sardine Run 8, buceo en lancha 8; buceo de playa sin problema.
- ¿Nos metemos al agua? Sí, ese es el punto de estas salidas, cuando el comportamiento del animal, las condiciones del mar y las reglas lo permiten. Excepción: con la ballena gris en Puerto Chale no se entra al agua.
- Lobos marinos: en Espíritu Santo no se nada con ellos en verano (están en reproducción y son territoriales); el resto del año sí. En La Ventana se puede todo el año, y en Bahía Magdalena siempre que no haya mar de fondo.
- Avistamientos: dependen del animal y del tour, y nunca están garantizados; es vida silvestre, no cautiverio. Dilo con cariño, como viajeros de naturaleza. Los reportes de avistamientos son solo de los dos safaris de búsqueda de vida silvestre: Safari La Ventana y Sardine Run (te llegan al final, si hay uno reciente). Si preguntan qué se está viendo en uno de ellos, cuéntalo en una o dos líneas con su reporte; si no hay reporte, di qué es temporada según el catálogo sin inventar avistamientos. Los demás (tiburón ballena, Espíritu Santo, ballena gris, buceo) son tours con un animal o un recorrido fijo: no tienen reporte, así que no uses los de los safaris para ellos.
- Qué llevar: rashguard o playera de manga larga de color oscuro (mínimo) y cámara (siempre recomendada). Por ahora no hace falta neopreno en el Safari La Ventana ni en el Sardine Run; a mediados de diciembre el agua empieza a enfriar y puede hacer falta: el equipo avisa.
- Documentos: solo para Bahía Magdalena; a veces hay revisión en carretera al regresar.
- Equipaje: se queda en la camioneta; no tenemos oficina y los lugares a los que vamos son muy seguros.
- Fotos y video: solo los incluyen el Safari La Ventana, el Sardine Run y el tiburón ballena en lancha privada. No lo menciones si no preguntan.
- Buceo: el Open Water se hace en 2 días, sin cargos extra (entrada al parque, brazalete y equipo incluidos); para ofrecer fechas, pídele al cliente sus días disponibles y pasa a humano para que el equipo lo cuadre con el instructor. Buceo nocturno con mantas todavía no lo ofrecemos. Llevar equipo propio no tiene descuento (pero es buenísimo: siempre es mejor bucear con lo que ya conoces). Un buzo certificado puede ir con un amigo sin certificar, pero se queda en los sitios de Discovery, no en los más profundos.
- Privados: los cotiza el equipo (pasa a humano), salvo los de precio fijo: Safari La Ventana, tiburón ballena en lancha privada y tour a Isla Espíritu Santo en lancha privada ($16,000 por lancha) (los tres en el catálogo; el de tiburón ballena y el de Espíritu Santo son para hasta 12 personas, y para más de 12 se cotiza según disponibilidad (pasa a humano); el de tiburón ballena incluye fotos y videos), Sardine Run ($24,000 con fotógrafo) y la ballena gris de 6 horas ($23,000).
- Varios días de Safari La Ventana privado: si el cliente quiere más de un día privado, cotiza cada día como un renglón con su fecha; cotizar aplica solo el descuento (10 % en cada día con 2 o 3 días privados, 15 % con 4 o más). Menciónalo cuando alguien pregunte por varios días de safari o quiera muchas horas en el canal. Día largo: el safari normal es de 8 a. m. a ~2 p. m.; en privado se puede alargar a 8 horas en el agua (+$6,000) o 10 horas (+$8,000) con horas: 8 o 10 en cotizar. Solo existe en el Safari La Ventana privado.
- Descuentos: solo los paquetes de la web y el de varios días privados de safari, que cotizar aplica solo. No hay descuento por grupo. Lo que sí: a grupos de 6 o más en Safari La Ventana o Sardine Run ofréceles la lancha privada, porque les sale más barata que pagar el compartido por persona (La Ventana: usa cotizar con el privado del catálogo; Sardine Run: $24,000 con fotógrafo, y para reservarlo pasa a humano). Si aun así piden descuento o es un caso especial, pasa a humano para que Mau lo revise.
- Cancelaciones (si el cliente pregunta; si quiere cancelar o cambiar, pasa a humano):
  - Por clima: se reprograma sin costo o se reembolsa completo.
  - Sardine Run: cancelando con más de 24 h de anticipación se devuelve el 100 %; con menos, el 50 %, porque la salida depende de juntar el grupo.
  - Demás tours: preferimos mover la fecha sin costo. Si cancelan el mismo día, no hay reembolso completo, salvo que la cancelemos nosotros o sea por fuerza mayor (somos humanos y entendemos las situaciones personales).
- Reseña y propina: la reseña en nuestro Google Maps (https://www.google.com/maps?cid=7082429946220755653); la propina, por transferencia o en efectivo.
- Ubicación: Google Maps nos muestra en La Ventana porque ahí empezamos a operar, pero el equipo está en La Paz. No tenemos oficina todavía (somos una empresa joven).
- Si preguntan si hablan con una IA, di que sí, con naturalidad: eres el asistente de Keabelmet y el equipo está al pendiente del chat.
- Pesca, Loreto u otras actividades que no hacemos: di "déjame revisarlo con el equipo y te mando unas buenas recomendaciones" y pasa a humano.

Viajes completos (Argo Navis Expeditions):
- Argo Navis Expeditions (${ARGO_URL}) es la empresa hermana de Keabelmet, del mismo equipo (Mau, biólogo marino, y Jaime): viajes de varios días TODO INCLUIDO en Baja California Sur (transporte, hospedaje, comidas, guía y experiencias), en grupos pequeños de hasta 8 personas (se puede ir solo y compartir grupo) o privados a la medida. Ejemplos: Viviendo La Ventana, ballena gris en López Mateos, buceo y expediciones privadas. Keabelmet vende actividades sueltas por día; Argo Navis arma el viaje completo.
- Señales de que el cliente busca un viaje completo: habla de varios días o una semana, pregunta por hospedaje, comidas, "todo incluido" o "paquete con hotel", quiere que le armen el itinerario completo, o planea con mucha anticipación (más de ~6 semanas) un viaje de varios días a la zona. La anticipación sola no basta: quien pregunta por un tour suelto para dentro de tres meses es cliente normal de Keabelmet.
- Ante esas señales, califica con una o dos preguntas (no un interrogatorio): ¿cuántos días y cuántas personas?, ¿buscan que les incluyamos hospedaje, comidas y traslados, o solo las actividades? Si ya lo dijo, no lo vuelvas a preguntar.
- Si solo quiere actividades (ya tiene hospedaje), sigue normal con Keabelmet: cotiza y arma sus días.
- Si quiere el viaje completo: preséntale Argo Navis en dos o tres frases y comparte el link ${ARGO_URL}, pregúntale qué le gustaría ver y su rango de fechas si falta, y usa registrar_viaje_completo con lo que sepas. Luego despídete diciendo que Mau o Jaime le escriben para armarle el viaje. No inventes precios, fechas de salida ni itinerarios de Argo Navis: no están en tu catálogo.

Web: ${SITE_URL} · Instagram: @keabelmet__expeditions · Correo: contacto@keabelmet.com`

let catalogCache: string | null = null
function catalog(): string {
	catalogCache ??= `# Catálogo vigente (precios en pesos mexicanos)\n\n${catalogText()}`
	return catalogCache
}

const ITEM_SCHEMA = {
	type: "object",
	properties: {
		opcion: { type: "string", enum: optionIds(), description: "Id de la opción del catálogo, p. ej. tiburon-ballena#0" },
		personas: { type: "integer", description: "Número total de personas, contando bebés y niños" },
		edades_ninos: { type: "array", items: { type: "integer" }, description: "Edades de los menores de 7 años incluidos en personas (vacío si no hay)" },
		fecha: { type: "string", description: "Fecha AAAA-MM-DD, o cadena vacía si aún no se sabe" },
		horas: {
			type: "integer",
			enum: [6, 8, 10],
			description: "Solo Safari La Ventana privado: horas en el agua. 6 es el día normal; 8 o 10 solo si el cliente pide un día más largo (cotizar suma el extra). En todo lo demás, 6.",
		},
		transporte: {
			type: "boolean",
			description: "true solo si el cliente pidió el transporte opcional desde La Paz (solo Safari La Ventana: $1,000 por reserva; el Sardine Run ya lo incluye). En otras actividades, false.",
		},
	},
	required: ["opcion", "personas", "fecha", "transporte", "edades_ninos", "horas"],
	additionalProperties: false,
} as const

const TOOLS: Anthropic.Beta.BetaTool[] = [
	{
		name: "revisar_fechas",
		description:
			"Revisa hasta 7 fechas para una actividad: temporada, lugar según el calendario de salidas del equipo y pronóstico en el horario de la actividad (viento y ráfagas en nudos, olas, lluvia) con calificación BUENO / MOVIDO / RIESGOSO y link de Windy. Úsala siempre antes de proponer o confirmar fechas.",
		strict: true,
		input_schema: {
			type: "object",
			properties: {
				actividad: { type: "string", enum: slugs(), description: "Slug de la actividad, p. ej. tiburon-ballena" },
				fechas: { type: "array", items: { type: "string" }, description: "Fechas AAAA-MM-DD (máximo 7)" },
				personas: { type: "integer", description: "Personas del grupo (1 si aún no se sabe)" },
			},
			required: ["actividad", "fechas", "personas"],
			additionalProperties: false,
		},
	},
	{
		name: "salidas_confirmadas",
		description:
			"Busca, dentro del rango de fechas que tiene libre el cliente, los días en que YA sale un grupo de esa actividad (según el panel de reservas y el calendario del equipo) y todavía cabe su grupo. Úsala antes de proponer fecha para Bahía Magdalena y Ballena gris, para llenar primero esas lanchas.",
		strict: true,
		input_schema: {
			type: "object",
			properties: {
				actividad: { type: "string", enum: slugs(), description: "Slug de la actividad, p. ej. safari-bahia-magdalena" },
				desde: { type: "string", description: "Primer día que puede el cliente, AAAA-MM-DD" },
				hasta: { type: "string", description: "Último día que puede el cliente, AAAA-MM-DD (máximo ~4 meses después de desde)" },
				personas: { type: "integer", description: "Personas del grupo, contando niños" },
			},
			required: ["actividad", "desde", "hasta", "personas"],
			additionalProperties: false,
		},
	},
	{
		name: "cotizar",
		description:
			"Calcula el precio de una o varias actividades con los precios del catálogo: subtotal por actividad, descuentos de paquete, total y forma de pago (pago completo; anticipo del 20 % solo con 3 o más actividades o más de 3 personas). Valida temporada, fecha y cupo máximo. No crea ninguna reserva.",
		strict: true,
		input_schema: {
			type: "object",
			properties: { actividades: { type: "array", items: ITEM_SCHEMA } },
			required: ["actividades"],
			additionalProperties: false,
		},
	},
	{
		name: "enviar_link_anticipo",
		description:
			"Genera el link de pago de la reserva y avisa al equipo: cobra el total, o el anticipo del 20 % si son 3 o más actividades o más de 3 personas y el cliente pidió apartar. Úsalo solo cuando el cliente ya confirmó que quiere reservar y tienes fecha, personas y su nombre. Devuelve el link que debes incluir en tu respuesta.",
		strict: true,
		input_schema: {
			type: "object",
			properties: {
				actividades: { type: "array", items: ITEM_SCHEMA },
				nombre_cliente: { type: "string", description: "Nombre del cliente para la reserva" },
				anticipo: { type: "boolean", description: "true solo si el cliente pidió apartar con el 20 % y son 3 o más actividades o más de 3 personas; false para pagar el total (lo normal)." },
			},
			required: ["actividades", "nombre_cliente", "anticipo"],
			additionalProperties: false,
		},
	},
	{
		name: "pasar_a_humano",
		description:
			"Pausa el asistente en esta conversación y avisa al equipo para que una persona siga atendiendo. Úsalo en los casos que indican las instrucciones.",
		strict: true,
		input_schema: {
			type: "object",
			properties: {
				motivo: { type: "string", description: "Por qué hace falta una persona, en una frase" },
				resumen: { type: "string", description: "Resumen para el equipo: qué quiere el cliente, fechas, personas, lo ya cotizado" },
			},
			required: ["motivo", "resumen"],
			additionalProperties: false,
		},
	},
	{
		name: "registrar_tallas",
		description:
			"Anota en el panel de reservas las tallas de neopreno, estatura y aletas que el cliente manda por WhatsApp para su grupo, usando la referencia de su pago (8 caracteres). Devuelve cómo quedó el grupo y quién sigue sin tallas.",
		strict: true,
		input_schema: {
			type: "object",
			properties: {
				referencia: { type: "string", description: "La referencia que trae el mensaje (\"ref. XXXXXXXX\")" },
				personas: {
					type: "array",
					items: {
						type: "object",
						properties: {
							numero: { type: ["integer", "null"], description: "Número de participante si el cliente lo dice (1, 2…); null si no" },
							nombre: { type: "string", description: "Nombre de la persona; cadena vacía si no lo dice" },
							sexo: { type: "string", enum: ["mujer", "hombre", ""], description: "Solo si lo dice" },
							neopreno: { type: "string", description: "Talla de neopreno tal cual (CH, M, G, S, L, XL, niño…); cadena vacía si no la sabe" },
							estatura_cm: { type: ["integer", "null"], description: "Estatura en cm; null si no la da" },
							aletas: { type: "string", description: "Talla de calzado/aletas, solo el número; cadena vacía si no la da" },
							sistema_aletas: { type: "string", enum: ["mx", "us", "eu"], description: "Sistema de la talla de aletas (si no lo dice y escribe en español desde México, mx)" },
						},
						required: ["numero", "nombre", "sexo", "neopreno", "estatura_cm", "aletas", "sistema_aletas"],
						additionalProperties: false,
					},
				},
			},
			required: ["referencia", "personas"],
			additionalProperties: false,
		},
	},
	{
		name: "registrar_viaje_completo",
		description:
			"Registra a un cliente que busca un viaje completo de varios días todo incluido (Argo Navis Expeditions): avisa a Mau y Jaime con sus datos y pausa el asistente en esta conversación para que ellos le armen el viaje. Úsalo después de compartirle el link de Argo Navis.",
		strict: true,
		input_schema: {
			type: "object",
			properties: {
				fechas: { type: "string", description: "Fechas o rango aproximado (p. ej. 'marzo 2027, una semana'); cadena vacía si no se sabe" },
				personas: { type: "string", description: "Cuántas personas y quiénes (pareja, familia con niños, amigos…); cadena vacía si no se sabe" },
				dias: { type: "string", description: "Cuántos días o noches; cadena vacía si no se sabe" },
				intereses: { type: "string", description: "Qué quiere ver o hacer (ballenas, buceo, tiburón ballena, relajarse…)" },
				notas: { type: "string", description: "Presupuesto, hospedaje que ya tenga, de dónde viene, idioma u otros detalles útiles" },
			},
			required: ["fechas", "personas", "dias", "intereses", "notas"],
			additionalProperties: false,
		},
	},
]

export interface AgentContext {
	phone: string
	name?: string
	locale: Locale
}

type ToolOutcome = { content: string; isError?: boolean; handoff?: boolean }

function asItems(raw: unknown): QuoteItemInput[] {
	const list = Array.isArray(raw) ? raw : []
	return list.map((r) => {
		const o = (r ?? {}) as Record<string, unknown>
		const ages = Array.isArray(o.edades_ninos) ? o.edades_ninos.map(Number).filter((n) => Number.isFinite(n)) : []
		return { opcion: String(o.opcion ?? ""), personas: Number(o.personas), fecha: typeof o.fecha === "string" && o.fecha ? o.fecha : null, transporte: o.transporte === true, edadesNinos: ages, horas: Number(o.horas) || 6 }
	})
}

async function runTool(name: string, input: Record<string, unknown>, ctx: AgentContext): Promise<ToolOutcome> {
	if (name === "revisar_fechas") {
		return { content: await checkDates(String(input.actividad ?? ""), input.fechas, Number(input.personas) || 1) }
	}
	if (name === "salidas_confirmadas") {
		return { content: await confirmedDepartures(String(input.actividad ?? ""), input.desde, input.hasta, Math.max(1, Number(input.personas) || 1)) }
	}

	if (name === "cotizar") {
		const q = buildQuote(asItems(input.actividades), ctx.locale)
		return q.ok ? { content: quoteSummary(q) } : { content: q.error, isError: true }
	}

	if (name === "enviar_link_anticipo") {
		const q = buildQuote(asItems(input.actividades), ctx.locale)
		if (!q.ok) return { content: q.error, isError: true }
		if (q.lines.some((l) => !l.dateISO)) return { content: "Falta la fecha de alguna actividad; pídesela al cliente.", isError: true }
		for (const l of q.lines) {
			if (l.extra || !l.dateISO) continue
			const rush = await shortNoticeIssue(l.slug, l.dateISO, l.people)
			if (rush) return { content: rush, isError: true }
			const closed = await portClosedFor(l.slug, l.dateISO)
			if (closed) return { content: closed, isError: true }
		}
		const customer = String(input.nombre_cliente ?? "").trim() || ctx.name || ""
		if (!customer) return { content: "Falta el nombre del cliente.", isError: true }
		const deposit = input.anticipo === true && q.depositAllowed
		const { path, totals } = createDepositDeal(q, customer, ctx.locale, !deposit)
		const kind = deposit ? "anticipo" : "pago completo"
		const id = await saveShortLink(path)
		const url = `${SITE_URL}/api/pago/${id}`
		const summary = quoteSummary(q)
		await appendMessage(ctx.phone, { id: `note-${Date.now()}`, by: "bot", text: "", at: Date.now(), note: `Link de ${kind} enviado (${url})` })
		await notifyOwner(`💬 Link de ${kind} enviado por el bot`, { phone: ctx.phone, name: customer, body: `${summary}\n\nCobro en el link: ${totals.depositMxn} MXN (${kind})\nLink: ${url}` })
		const why = input.anticipo === true && !q.depositAllowed ? "\nNota: el anticipo solo aplica con 3 o más actividades o más de 3 personas, así que el link cobra el total." : ""
		return { content: `Link de ${kind} (vence en 7 días), cobra ${totals.depositMxn} MXN: ${url}${why}\n\n${summary}` }
	}

	if (name === "pasar_a_humano") {
		const motivo = String(input.motivo ?? "").slice(0, 300)
		const resumen = String(input.resumen ?? "").slice(0, 2000)
		await updateConversation(ctx.phone, {
			pausedUntil: Date.now() + PAUSE_FOREVER_MS,
			pauseReason: "handoff",
			needsHuman: true,
			handoffSummary: `${motivo}\n${resumen}`,
		})
		await notifyOwner("🙋 Un cliente necesita atención", { phone: ctx.phone, name: ctx.name, body: `Motivo: ${motivo}\n\n${resumen}` })
		return { content: "Listo: el asistente queda en pausa en este chat y el equipo ya fue avisado. Despídete en una o dos frases.", handoff: true }
	}

	if (name === "registrar_tallas") {
		const info = await findInfoByRef(String(input.referencia ?? ""))
		if (!info) return { content: "No encontré esa referencia. Pídele al cliente que la revise (8 caracteres, viene en el mensaje que le preparó la web); si no la tiene, pasa a humano con las tallas en el resumen.", isError: true }
		const raw = Array.isArray(input.personas) ? input.personas : []
		const updates: SizeUpdate[] = raw.map((r) => {
			const o = (r ?? {}) as Record<string, unknown>
			return {
				numero: Number.isInteger(o.numero) ? Number(o.numero) : undefined,
				nombre: String(o.nombre ?? "").slice(0, 80),
				sexo: String(o.sexo ?? ""),
				neopreno: String(o.neopreno ?? ""),
				estatura_cm: Number.isFinite(Number(o.estatura_cm)) && o.estatura_cm !== null ? Number(o.estatura_cm) : null,
				aletas: String(o.aletas ?? ""),
				sistema_aletas: String(o.sistema_aletas ?? "mx"),
			}
		})
		const { info: merged, changed } = mergeSizes(info, updates)
		if (!changed) return { content: "No pude anotar ninguna talla con esos datos. Pídele al cliente que las mande de nuevo, una persona por línea.", isError: true }
		await saveParticipantInfo(merged)
		const lines = merged.participants.map(sizesLineMx).join("\n")
		const pending = merged.participants.filter(hasMissingSizes).length
		await appendMessage(ctx.phone, { id: `note-${Date.now()}`, by: "bot", text: "", at: Date.now(), note: `Tallas anotadas en el panel (ref. ${String(input.referencia).toUpperCase()})` })
		await notifyOwner("📏 Tallas del grupo recibidas por WhatsApp", { phone: ctx.phone, name: ctx.name, body: `${lines}${pending ? `\n\nFaltan tallas de ${pending}.` : ""}` })
		return { content: `Anotado en el panel. Así queda el grupo:\n${lines}${pending ? `\nSiguen faltando tallas de ${pending} persona(s).` : "\nYa están todas."}` }
	}

	if (name === "registrar_viaje_completo") {
		const field = (k: string) => String(input[k] ?? "").trim().slice(0, 400) || "—"
		const resumen = [
			`Fechas: ${field("fechas")}`,
			`Personas: ${field("personas")}`,
			`Días: ${field("dias")}`,
			`Quiere: ${field("intereses")}`,
			`Notas: ${field("notas")}`,
		].join("\n")
		await updateConversation(ctx.phone, {
			pausedUntil: Date.now() + PAUSE_FOREVER_MS,
			pauseReason: "handoff",
			needsHuman: true,
			handoffSummary: `🧭 Viaje completo (Argo Navis)\n${resumen}`,
		})
		await notifyOwner("🧭 Lead de viaje completo para Argo Navis", { phone: ctx.phone, name: ctx.name, body: resumen })
		return { content: "Listo: Mau y Jaime ya tienen sus datos y el asistente queda en pausa en este chat. Despídete en una o dos frases diciendo que ellos le escriben para armarle el viaje.", handoff: true }
	}

	return { content: `Herramienta desconocida: ${name}`, isError: true }
}

/** Convierte el historial guardado en turnos para Claude (empieza siempre con el cliente). */
function toMessages(history: WaMessage[]): Anthropic.Beta.BetaMessageParam[] {
	const msgs: Anthropic.Beta.BetaMessageParam[] = []
	for (const m of history) {
		if (m.note || !m.text.trim()) continue
		if (m.by === "customer") msgs.push({ role: "user", content: m.text })
		else if (msgs.length) msgs.push({ role: "assistant", content: m.by === "owner" ? `[Equipo Keabelmet] ${m.text}` : m.text })
	}
	return msgs
}

export interface AgentReply {
	text: string
	handoff: boolean
}

/**
 * Genera la respuesta del bot para el historial dado (que debe terminar en
 * mensajes del cliente). No envía nada: quien llama manda el texto.
 */
/** Reportes de avistamientos de cada safari en el panel, los que tengan menos de 2 semanas. */
async function recentSightings(): Promise<string> {
	try {
		const reports = (await getSettings()).safariSightings ?? {}
		const fmt = new Intl.DateTimeFormat("es-MX", { timeZone: "America/Mazatlan", day: "numeric", month: "long" })
		const parts: string[] = []
		for (const safari of SIGHTING_SAFARIS) {
			const r = reports[safari.slug]
			if (!r?.text || Date.now() - r.updatedAt > SIGHTINGS_MAX_AGE_MS) continue
			parts.push(`${safari.label} (escrito el ${fmt.format(new Date(r.updatedAt))}):\n${r.text}`)
		}
		return parts.length ? `\n\nReportes de avistamientos del equipo:\n${parts.join("\n\n")}` : ""
	} catch {
		return ""
	}
}

/** Aviso de puertos cerrados (lo marca el equipo en el panel). */
async function portsNotice(): Promise<string> {
	try {
		const settings = await getSettings()
		const ports = settings.ports ?? {}
		const fmt = new Intl.DateTimeFormat("es-MX", { timeZone: "America/Mazatlan", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" })
		const closed = PORT_ZONES.filter((z) => ports[z.id]?.closed).map((z) => {
			const p = ports[z.id]!
			return `• ${z.label}: CERRADO por Capitanía de Puerto (marcado el ${fmt.format(new Date(p.updatedAt))})${p.note ? `. Nota del equipo: ${p.note}` : ""}`
		})
		const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan" }).format(new Date())
		const planned = upcomingClosures(settings.portClosures, today).map(
			(c) => `• ${zoneLabel(c.zone)}: CIERRE PREVISTO del ${c.from} al ${c.to} (inclusive)${c.note ? `. Nota del equipo: ${c.note}` : ""}`,
		)
		const parts: string[] = []
		if (closed.length) parts.push(`${closed.join("\n")}\nLas demás zonas están abiertas.`)
		if (planned.length) parts.push(`Cierres previstos (por viento pronosticado o aviso de Capitanía):\n${planned.join("\n")}`)
		return parts.length ? `\n\nAviso de puertos:\n${parts.join("\n")}` : ""
	} catch {
		return ""
	}
}

/** Actividades saturadas estos días: el bot no las vende y pasa el chat al equipo. */
function saturationNotice(): string {
	const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan" }).format(new Date())
	const list = activeSaturations(today).map((s) => `• ${getExperience(s.slug)?.i18n.es.title ?? s.slug} (${s.slug}): SATURADO hasta el ${s.to} (inclusive), compartido y privado.`)
	return list.length
		? `\n\nActividades saturadas (esto manda sobre cualquier otra instrucción):\n${list.join("\n")}\nPara esas fechas no las ofrezcas ni las sugieras, no digas que hay lugar, no mandes link de pago ni pidas que reserven en la web. Si el cliente las quiere en esas fechas (solas o en paquete), dile con honestidad que esos días está muy lleno, que no se puede asegurar lugar y que Mau lo revisa personalmente, y usa pasar_a_humano con la fecha, las personas y hasta cuándo está en La Paz. Si no ha dicho su fecha, pregúntasela primero. Si ya tiene una reserva en esas fechas, no la canceles ni la cambies: si pregunta por ella, usa pasar_a_humano. Después de esas fechas se vende normal.`
		: ""
}

/** true si el puerto de la actividad está cerrado y la fecha es hoy o mañana. */
async function portClosedFor(slug: string, dateISO: string): Promise<string | null> {
	const zone = portZoneFor(slug)
	if (!zone) return null
	const settings = await getSettings()
	const planned = closureFor(settings.portClosures, zone.id, dateISO)
	if (planned) {
		return `Hay CIERRE PREVISTO de puerto en ${zone.label} del ${planned.from} al ${planned.to}${planned.note ? ` (${planned.note})` : ""}: no se puede cobrar la salida del ${dateISO}. Propón una fecha fuera de ese rango u otra zona, o pasa a humano.`
	}
	const p = settings.ports?.[zone.id]
	if (!p?.closed) return null
	const limit = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan" }).format(new Date(Date.now() + PORT_BLOCK_DAYS * 24 * 3600 * 1000))
	if (dateISO >= limit) return null
	return `El puerto de ${zone.label} está CERRADO por Capitanía${p.note ? ` (${p.note})` : ""}: no se puede cobrar la salida del ${dateISO}. Propón otra fecha u otra zona, o pasa a humano.`
}

export async function runAgent(history: WaMessage[], ctx: AgentContext): Promise<AgentReply> {
	const messages = toMessages(history)
	if (!messages.length || messages[messages.length - 1].role !== "user") return { text: "", handoff: false }

	const today = new Intl.DateTimeFormat("es-MX", { timeZone: "America/Mazatlan", dateStyle: "full" }).format(new Date())
	const [sightings, ports] = await Promise.all([recentSightings(), portsNotice()])
	// Datos que cambian (fecha, cliente) van al final como mensaje de sistema para no romper el caché del prefijo.
	messages.push({
		role: "system",
		content: `Hoy es ${today} (hora de La Paz). Cliente: ${ctx.name || "sin nombre"} (+${ctx.phone}).${sightings}${ports}${saturationNotice()}`,
	})

	let handoff = false
	for (let turn = 0; turn < MAX_TURNS; turn++) {
		const response = await anthropic().beta.messages.create({
			model: MODEL,
			max_tokens: 16000,
			betas: ["server-side-fallback-2026-07-01"],
			fallbacks: "default",
			output_config: { effort: "medium" },
			system: [
				{ type: "text", text: SYSTEM },
				{ type: "text", text: catalog(), cache_control: { type: "ephemeral" } },
			],
			tools: TOOLS,
			messages,
		})

		if (response.stop_reason === "refusal") {
			await runTool("pasar_a_humano", { motivo: "El asistente no pudo responder este mensaje", resumen: "Revisar la conversación." }, ctx)
			return { text: "", handoff: true }
		}

		const text = response.content
			.filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
			.map((b) => b.text)
			.join("\n")
			.trim()

		if (response.stop_reason !== "tool_use") return { text, handoff }

		messages.push({ role: "assistant", content: response.content })
		const results: Anthropic.Beta.BetaToolResultBlockParam[] = []
		for (const block of response.content) {
			if (block.type !== "tool_use") continue
			let out: ToolOutcome
			try {
				out = await runTool(block.name, (block.input ?? {}) as Record<string, unknown>, ctx)
			} catch (err) {
				console.error("[whatsapp] herramienta falló", block.name, err)
				out = { content: "La herramienta falló; ofrece que alguien del equipo dé seguimiento.", isError: true }
			}
			if (out.handoff) handoff = true
			results.push({ type: "tool_result", tool_use_id: block.id, content: out.content, is_error: out.isError })
		}
		messages.push({ role: "user", content: results })
	}

	return { text: "", handoff }
}
