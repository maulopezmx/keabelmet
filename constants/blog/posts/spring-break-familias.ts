import type { BlogPost } from "@/lib/blog/types"
import { fuentes } from "../fuentes"
import { T } from "../fuentes-temporada"

export const springBreakFamilias: BlogPost = {
	id: "spring-break-familias",
	category: "planea",
	date: "2026-11-29",
	cover: "/images/blog/tortuga-marina-nadando-en-la-reina-la-ventana.webp",
	experiences: ["tour-espiritu-santo", "tour-ballena-gris", "tiburon-ballena"],
	related: ["spring-break-la-paz", "ninos-tours-la-paz", "cabo-a-la-paz-en-un-dia"],
	sources: fuentes(T.noaaGris, T.tiburonTemporada, T.conanpIslotes, T.oisstLaPaz, T.smnLaPaz, T.cdcMareo, T.osrmCabo, T.unescoGolfo),
	es: {
		slug: "spring-break-en-familia-los-cabos-y-la-paz",
		title: "Spring break en familia: planes con niños en La Paz, más allá del resort de Cabo",
		metaTitle: "Spring break en familia en Los Cabos y La Paz: planes con niños",
		description: "Qué hacer con niños y adolescentes en spring break fuera del resort: Isla Espíritu Santo (de 0 a 3 años gratis), ballena gris desde la lancha en marzo, tiburón ballena desde los 12 años. Edades, agua, mareo y un plan de 3 días en La Paz.",
		excerpt: "El kids club se olvida; la primera vez que tu hijo ve un lobo marino bajo el agua, no. Planes por edad para spring break en La Paz.",
		coverAlt: "Tortuga marina nadando en La Reina, La Ventana",
		answer: "Para familias, el mejor plan de spring break fuera del resort es **La Paz**, a unos 160 km de Cabo San Lucas [^7]. Con niños pequeños: **Isla Espíritu Santo** ($1,800 MXN; **de 0 a 3 años no pagan**) y, en marzo, la **ballena gris** vista desde la lancha (temporada de enero a marzo) [^1]. Desde los **12 años**: **nado con tiburón ballena** (hasta el 30 de abril) [^2] y **Scuba Discovery**. El agua ronda los **21 °C**: lleven neopreno [^4].",
		blocks: [
			{ type: "p", text: "En el resort, los días se parecen. En el mar de La Paz, cada salida es distinta: lobos marinos que se acercan a curiosear, a veces delfines junto a la lancha, playas de un Parque Nacional que es Patrimonio Mundial [^8]. Es el tipo de viaje del que los niños hablan años después." },
			{ type: "h2", text: "Qué puede hacer cada edad" },
			{ type: "table", head: ["Edad", "Planes", "Notas"], rows: [
				["0 a 3 años", "[Isla Espíritu Santo](/experiencias/tour-espiritu-santo)", "No pagan. Día de unas 6 h con playa y picnic"],
				["4 a 11 años", "Espíritu Santo; [ballena gris](/experiencias/tour-ballena-gris) en marzo", "La ballena gris se ve desde la lancha [^1]; salida muy temprano"],
				["12 a 13 años", "+ [tiburón ballena](/experiencias/tiburon-ballena) y [Scuba Discovery](/experiencias/scuba-discovery)", "Tiburón ballena hasta el 30 de abril [^2]"],
				["14 años o más", "+ [safari en La Ventana](/experiencias/safari-la-ventana) compartido", "Menores de 14, solo en safari privado"],
			] },
			{ type: "p", text: "Detalles por tour en [tours con niños y edades mínimas](/blog/tours-with-kids-in-la-paz-minimum-ages)." },
			{ type: "h2", text: "Plan de 3 días en La Paz" },
			{ type: "ol", items: [
				"**Día 1 · Isla Espíritu Santo:** snorkel, lobos marinos y picnic en la playa. En marzo y abril se puede nadar con los lobos; solo se restringe del 1 de junio al 31 de agosto [^3].",
				"**Día 2 · Tiburón ballena (12 años o más):** 2 a 3 horas en la bahía. Con niños más chicos, ese día pueden ir a la playa: mira [las mejores playas de La Paz](/blog/best-beaches-in-la-paz-mexico).",
				"**Día 3 · Ballena gris (si es marzo) o día libre:** la salida a Puerto Chale es de día completo y empieza muy temprano; si prefieren descansar, malecón y [comida local](/blog/what-to-eat-in-la-paz-mexico).",
			] },
			{ type: "h2", text: "Agua, sol y mareo" },
			{ type: "ul", items: [
				"**Agua:** unos 20.8 °C en marzo y 21.7 °C en abril [^4]. Los niños se enfrían más rápido: neopreno largo y toalla a la mano.",
				"**Sol:** días secos y soleados [^5]. Gorra, playera de manga larga y bloqueador biodegradable.",
				"**Mareo:** si alguien se marea, que tome la pastilla **antes** de subir a la lancha [^6]. Lee [¿me voy a marear en la lancha?](/blog/will-i-get-seasick-on-the-boat-tips)",
			] },
			{ type: "h2", text: "Cómo llegar desde el hotel en Cabo" },
			{ type: "p", text: "Son unos **160 km, cerca de 2 h 15 min** de Cabo San Lucas a La Paz [^7]. Con niños, lo más cómodo es dormir dos o tres noches en La Paz. Si solo tienen un día, revisa [la excursión de un día de Cabo a La Paz](/blog/day-trip-from-cabo-san-lucas-to-la-paz)." },
			{ type: "tip", text: "El paquete **Dúo La Paz** (tiburón ballena + Espíritu Santo) cuesta $3,690 MXN por persona en [Arma tu reserva](/arma-tu-reserva). Más en [paquetes de tours](/blog/la-paz-tour-packages)." },
		],
		faq: [
			{ q: "¿Qué hacer con niños en Los Cabos además del hotel?", a: "Ir a La Paz: Isla Espíritu Santo es apta para familias y de 0 a 3 años no pagan; en marzo hay ballena gris, que se ve desde la lancha [^1]." },
			{ q: "¿Desde qué edad se puede nadar con tiburón ballena?", a: "Desde los 12 años con Keabelmet. La temporada va hasta el 30 de abril [^2]." },
			{ q: "¿Está fría el agua en spring break para los niños?", a: "Ronda los 21 °C [^4]; con neopreno largo se disfruta." },
		],
	},
	en: {
		slug: "family-spring-break-los-cabos-la-paz",
		title: "Family spring break: kid-friendly adventures in La Paz, beyond the Cabo resort",
		metaTitle: "Family spring break in Cabo and La Paz: things to do with kids",
		description: "What to do with kids and teens over spring break outside the resort: Espíritu Santo Island (ages 0–3 free), gray whales from the boat in March, whale sharks from age 12. Ages, water, seasickness and a 3-day La Paz plan.",
		excerpt: "Kids forget the kids' club; they don't forget the first time they see a sea lion underwater. Plans by age for spring break in La Paz.",
		coverAlt: "Sea turtle swimming at La Reina, La Ventana",
		answer: "For families, the best spring break plan outside the resort is **La Paz**, about 160 km (100 miles) from Cabo San Lucas [^7]. With little kids: **Espíritu Santo Island** ($1,800 MXN; **ages 0 to 3 go free**) and, in March, **gray whales** seen from the boat (season January to March) [^1]. From **age 12**: the **whale shark swim** (until April 30) [^2] and **Scuba Discovery**. The water is about **21 °C (70 °F)**: bring wetsuits [^4].",
		blocks: [
			{ type: "p", text: "At the resort, the days blur together. On the sea at La Paz, every outing is different: curious sea lions, sometimes dolphins alongside the boat, beaches in a National Park that's a World Heritage site [^8]. It's the kind of trip kids still talk about years later." },
			{ type: "h2", text: "What each age can do" },
			{ type: "table", head: ["Age", "Plans", "Notes"], rows: [
				["0 to 3", "[Espíritu Santo Island](/experiencias/tour-espiritu-santo)", "Free. About a 6-hour day with beach and picnic"],
				["4 to 11", "Espíritu Santo; [gray whales](/experiencias/tour-ballena-gris) in March", "Gray whales are watched from the boat [^1]; very early start"],
				["12 to 13", "+ [whale shark swim](/experiencias/tiburon-ballena) and [Scuba Discovery](/experiencias/scuba-discovery)", "Whale sharks until April 30 [^2]"],
				["14 and up", "+ shared [La Ventana safari](/experiencias/safari-la-ventana)", "Under 14, private safari only"],
			] },
			{ type: "p", text: "Details per tour in [tours with kids and minimum ages](/blog/tours-with-kids-in-la-paz-minimum-ages)." },
			{ type: "h2", text: "A 3-day La Paz plan" },
			{ type: "ol", items: [
				"**Day 1 · Espíritu Santo Island:** snorkeling, sea lions and a beach picnic. In March and April you can swim with the sea lions; it's only restricted June 1 to August 31 [^3].",
				"**Day 2 · Whale sharks (age 12+):** 2 to 3 hours in the bay. With younger kids, make it a beach day: see [the best beaches in La Paz](/blog/best-beaches-in-la-paz-mexico).",
				"**Day 3 · Gray whales (if it's March) or a free day:** the Puerto Chale trip is a full day with a very early start; if you'd rather rest, the malecón and [local food](/blog/what-to-eat-in-la-paz-mexico).",
			] },
			{ type: "h2", text: "Water, sun and seasickness" },
			{ type: "ul", items: [
				"**Water:** about 20.8 °C (69 °F) in March and 21.7 °C (71 °F) in April [^4]. Kids cool down faster: full wetsuit and a towel at hand.",
				"**Sun:** dry, sunny days [^5]. Hat, long-sleeve shirt and reef-safe sunscreen.",
				"**Seasickness:** anyone prone to it should take the pill **before** boarding [^6]. Read [will I get seasick on the boat?](/blog/will-i-get-seasick-on-the-boat-tips)",
			] },
			{ type: "h2", text: "Getting there from your Cabo hotel" },
			{ type: "p", text: "It's about **160 km (100 miles), roughly 2 h 15 min** from Cabo San Lucas to La Paz [^7]. With kids, staying two or three nights in La Paz is easiest. If you only have one day, see [the Cabo to La Paz day trip](/blog/day-trip-from-cabo-san-lucas-to-la-paz)." },
			{ type: "tip", text: "The **Dúo La Paz** package (whale shark + Espíritu Santo) is $3,690 MXN per person in [Build your booking](/arma-tu-reserva). More in [tour packages](/blog/la-paz-tour-packages)." },
		],
		faq: [
			{ q: "What can kids do in Cabo besides the hotel?", a: "Head to La Paz: Espíritu Santo Island is family-friendly and ages 0–3 go free; in March there are gray whales, watched from the boat [^1]." },
			{ q: "What's the minimum age to swim with whale sharks?", a: "12, with Keabelmet. The season runs until April 30 [^2]." },
			{ q: "Is the water too cold for kids during spring break?", a: "It's about 21 °C (70 °F) [^4]; with a full wetsuit it's comfortable." },
		],
	},
}
