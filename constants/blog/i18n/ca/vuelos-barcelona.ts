import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosBarcelona: BlogPostContent = {
	slug: "vols-de-barcelona-a-la-paz-i-los-cabos",
	title: "Vols de Barcelona a La Paz i Los Cabos",
	metaTitle: "Vols de Barcelona a La Paz i Los Cabos: Aeroméxico, Emirates i Iberojet",
	description: "Des de Barcelona volen directe a Ciutat de Mèxic Aeroméxico i Emirates, i d'allà hi ha connexió a La Paz. Iberojet vola a Cancún per temporada. Opcions, escales i diferència horària.",
	excerpt: "Dues companyies directes a Ciutat de Mèxic i una a Cancún en temporada. Com arribar de Barcelona a La Paz.",
	coverAlt: "Tres dofins mulars nedant sota l'aigua a La Ventana",
	answer: "No hi ha vol directe de **Barcelona (BCN)** a Baja California Sur. Vola directe a **Ciutat de Mèxic** amb **Aeroméxico o Emirates** [^1] i connecta a **La Paz** amb Aeroméxico o Volaris [^3]. Per temporada, **Iberojet** vola de Barcelona a **Cancún** [^2], amb connexió a **Los Cabos** amb Viva (o Volaris a partir de l'1 de desembre de 2026) [^2].",
	blocks: [
		{ type: "p", text: "Barcelona és a uns 9.480 km en línia recta de Ciutat de Mèxic. El vol d'Emirates a Ciutat de Mèxic ve de Dubai amb escala a Barcelona [^1]." },
		{ type: "h2", text: "Rutes des de Barcelona" },
		{ type: "table", head: ["Ruta", "Companyies"], rows: [
			["Barcelona → Ciutat de Mèxic", "Aeroméxico, Emirates [^1]"],
			["Ciutat de Mèxic → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			["Ciutat de Mèxic → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
			["Barcelona → Cancún", "Iberojet, per temporada [^2]"],
			["Cancún → Los Cabos", "Viva; Volaris a partir de l'1 de desembre de 2026 [^2]"],
		] },
		{ type: "p", text: "Si en les teves dates no hi ha un bon horari des de Barcelona, compara també amb els [vols des de Madrid](/blog/flights-from-madrid-to-la-paz-and-los-cabos), que té més companyies cap a Mèxic." },
		{ type: "h2", text: "De Los Cabos a La Paz" },
		{ type: "p", text: "Si aterres a Los Cabos, La Paz és a uns **194 km**, prop de 2 h 40 min en cotxe [^5]. Revisa els [requisits per entrar a Mèxic](/blog/mexico-entry-requirements-europe-us)." },
		{ type: "h2", text: "Diferència horària" },
		{ type: "p", text: "Baja California Sur és a UTC−7 tot l'any [^6]: va **8 hores per darrere** de Barcelona a l'hivern i **9 hores per darrere** a l'estiu." },
	],
	faq: [
		{ q: "Hi ha vols directes de Barcelona a Mèxic?", a: "Sí: Aeroméxico i Emirates volen a Ciutat de Mèxic [^1], i Iberojet a Cancún per temporada [^2]." },
		{ q: "Com arribo de Barcelona a La Paz?", a: "Vola a Ciutat de Mèxic [^1] i d'allà a La Paz amb Aeroméxico o Volaris [^3]." },
		{ q: "Quina diferència horària hi ha entre Barcelona i La Paz?", a: "8 hores a l'hivern i 9 a l'estiu [^6]." },
	],
}
