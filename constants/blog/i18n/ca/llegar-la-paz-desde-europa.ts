import type { BlogPostContent } from "@/lib/blog/types"

export const llegarLaPazDesdeEuropa: BlogPostContent = {
	slug: "com-arribar-a-la-paz-mexic-des-d-europa",
	title: "Com arribar a La Paz, Baixa Califòrnia Sud, des d'Europa",
	metaTitle: "Com arribar a La Paz, Mèxic, des de Catalunya i Europa: vols i escales",
	description: "No hi ha vols directes d'Europa a La Paz: es fa escala a Ciutat de Mèxic, en una altra ciutat mexicana o als Estats Units, o a l'hivern es vola sense escales Frankfurt–Los Cabos amb Condor. Rutes, aerolínies i consells.",
	excerpt: "Les tres maneres d'arribar des d'Europa: escala a Ciutat de Mèxic, escala als Estats Units o el vol directe d'hivern Frankfurt–Los Cabos.",
	coverAlt: "Paisatge de desert i mar a Baixa Califòrnia Sud",
	answer: "No hi ha vols directes d'Europa a La Paz. La majoria de viatgers volen a **Ciutat de Mèxic**, on operen Iberia, Air France, KLM, Lufthansa, British Airways i Turkish Airlines [^1], i hi enllacen amb un vol a La Paz d'aerolínies com **Aeroméxico Connect, Volaris o Viva Aerobus** [^2]. A l'hivern també hi ha un vol sense escales **Frankfurt–Los Cabos** amb **Condor** [^3], i d'allà queden uns 194 km per carretera fins a La Paz [^6].",
	blocks: [
		{ type: "p", text: "La Paz és a l'extrem sud de la península de Baixa Califòrnia, al costat del Mar de Cortés. No hi ha vol directe des d'Europa, però hi ha diverses maneres d'arribar-hi." },
		{ type: "h2", text: "Opció 1: escala a Ciutat de Mèxic" },
		{ type: "p", text: "A l'aeroport internacional de Ciutat de Mèxic hi operen, entre d'altres, **Iberia, Air France, KLM, Lufthansa, British Airways i Turkish Airlines** [^1]. D'allà prens un vol nacional a La Paz: a l'aeroport de La Paz hi operen **Aeroméxico Connect, Volaris, Viva Aerobus i Aereocalafia** [^2]." },
		{ type: "tip", text: "Deixa prou marge entre el vol internacional i el nacional: en arribar a Mèxic passes la immigració i la duana al primer aeroport." },
		{ type: "h2", text: "Opció 2: vol directe Frankfurt–Los Cabos (hivern)" },
		{ type: "p", text: "Des del novembre de 2024, **Condor** vola sense escales de **Frankfurt a Los Cabos**, amb **dos vols setmanals de novembre a abril**, en avions d'unes 310 places [^3]. El novembre de 2026, la pàgina de Condor mostrava tarifes des de **339,99 €** per trajecte (com a part d'un anada i tornada) [^4]; els preus canvien segons les dates i la demanda." },
		{ type: "p", text: "De l'aeroport de San José del Cabo a La Paz hi ha uns **194 km**, aproximadament 2 h 40 min en cotxe sense trànsit [^6]. Llegeix [com anar de Los Cabos a La Paz](/blog/how-to-get-to-la-paz-and-get-around)." },
		{ type: "h2", text: "Opció 3: escala als Estats Units" },
		{ type: "p", text: "També pots fer escala en una ciutat dels Estats Units com Los Angeles. En aquest cas necessites l'ESTA o el visat nord-americà adequat, encara que només hi siguis en trànsit [^5]. Llegeix [com arribar-hi des dels Estats Units](/blog/how-to-get-to-la-paz-from-the-us-and-canada)." },
		{ type: "table", head: ["Ruta", "Avantatge", "Tingues en compte"], rows: [
			["Europa → Ciutat de Mèxic → La Paz", "Moltes aerolínies europees [^1]", "Un enllaç nacional [^2]"],
			["Frankfurt → Los Cabos (Condor)", "Sense escales [^3]", "Només de novembre a abril [^3]; després ~194 km fins a La Paz [^6]"],
			["Europa → EUA → La Paz", "Més horaris", "Cal l'ESTA o el visat dels EUA [^5]"],
		] },
		{ type: "h2", text: "Consells per a viatgers europeus" },
		{ type: "ul", items: [
			"**Revisa els requisits d'entrada** abans de comprar: [requisits per entrar a Mèxic](/blog/mexico-entry-requirements-europe-us).",
			"**Reserva amb antelació els tours clau** si viatges en temporada (tauró balena, balena grisa, Sardine Run), i deixa un dia de marge pel temps.",
			"**Calcula el pressupost:** [quant costa un viatge a La Paz?](/blog/how-much-does-a-trip-to-la-paz-cost-budget)",
		] },
	],
	faq: [
		{ q: "Hi ha vols directes de Catalunya o Espanya a La Paz?", a: "No. Es fa escala, normalment a Ciutat de Mèxic, on opera Iberia, entre d'altres [^1]." },
		{ q: "Hi ha cap vol sense escales d'Europa a Baixa Califòrnia Sud?", a: "A l'hivern, Condor vola sense escales Frankfurt–Los Cabos dues vegades per setmana, de novembre a abril [^3]." },
		{ q: "Quines aerolínies volen a La Paz?", a: "Segons l'aeroport: Aeroméxico Connect, Volaris, Viva Aerobus, Aereocalafia i Horizon Air / Alaska Airlines [^2]." },
		{ q: "Necessito l'ESTA si faig escala als Estats Units?", a: "Sí: per passar pels Estats Units cal l'ESTA o el visat adequat [^5]." },
	],
}
