import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosMontreal: BlogPostContent = {
	slug: "vols-de-montreal-a-los-cabos-et-la-paz",
	title: "Vols de Montréal et Ottawa vers Los Cabos et La Paz",
	metaTitle: "Montréal et Ottawa vers Los Cabos et La Paz : WestJet, Air Canada, Transat",
	description: "WestJet relie Montréal à Los Cabos sans escale toute l'année ; Air Canada en saison et Air Transat à partir du 10 décembre 2026. Porter lance Ottawa–Los Cabos le 18 décembre 2026. Comment continuer jusqu'à La Paz.",
	excerpt: "Trois compagnies au départ de Montréal et une nouvelle route depuis Ottawa. Et comment rejoindre La Paz via Mexico.",
	coverAlt: "Rorqual de Bryde sous l'eau dans la baie Magdalena",
	answer: "Depuis **Montréal-Trudeau (YUL)**, **WestJet** relie **Los Cabos (SJD)** sans escale toute l'année ; **Air Canada**, en saison ; et **Air Transat** lance sa route saisonnière le **10 décembre 2026** [^1]. Depuis **Ottawa (YOW)**, **Porter** commence le **18 décembre 2026**, en saison [^1]. Il n'y a aucun vol du Canada vers **La Paz** [^3] : faites une correspondance à **Mexico** avec **Aeroméxico ou Air Canada** [^2] ou roulez **194 km** depuis Los Cabos [^4].",
	blocks: [
		{ type: "p", text: "Montréal se trouve à environ 4 080 km à vol d'oiseau de Los Cabos et Ottawa à environ 3 940 km : ce sont les vols directs les plus longs du Canada vers le sud de la Basse-Californie. En hiver, passer de la neige au soleil de la mer de Cortés change tout." },
		{ type: "h2", text: "Vols depuis le Québec et Ottawa" },
		{ type: "table", head: ["Aéroport", "Sans escale vers Los Cabos [^1]", "Quand"], rows: [
			["Montréal (YUL)", "WestJet", "Toute l'année"],
			["Montréal (YUL)", "Air Canada", "En saison"],
			["Montréal (YUL)", "Air Transat", "En saison, à partir du 10 décembre 2026"],
			["Ottawa (YOW)", "Porter", "En saison, à partir du 18 décembre 2026"],
		] },
		{ type: "h2", text: "Comment rejoindre La Paz" },
		{ type: "table", head: ["Trajet", "Compagnies"], rows: [
			["Montréal → Mexico", "Aeroméxico, Air Canada [^2]"],
			["Mexico → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			["Montréal → Los Cabos + route (194 km)", "WestJet, Air Canada, Air Transat [^1] [^4]"],
		] },
		{ type: "p", text: "Avec Aeroméxico, vous pouvez voler Montréal–Mexico–La Paz sur un seul billet. Détails sur les terminaux dans [vols de Mexico vers La Paz](/blog/flights-from-mexico-city-to-la-paz-and-los-cabos)." },
		{ type: "h2", text: "Décalage horaire" },
		{ type: "p", text: "La Basse-Californie du Sud est à UTC−7 toute l'année [^5] : en hiver, elle a **2 heures de retard** sur Montréal et Ottawa, et **3 heures** pendant l'heure avancée." },
		{ type: "tip", text: "De décembre à avril, La Paz offre à la fois les [requins-baleines](/blog/whale-shark-tour-la-paz-price-and-schedule) et l'[île Espíritu Santo](/blog/espiritu-santo-island-tour-what-to-expect) avec ses lions de mer." },
	],
	faq: [
		{ q: "Quelles compagnies relient Montréal à Los Cabos sans escale ?", a: "WestJet toute l'année ; Air Canada en saison ; Air Transat à partir du 10 décembre 2026 [^1]." },
		{ q: "Y a-t-il des vols directs d'Ottawa vers Los Cabos ?", a: "Oui : Porter commence le 18 décembre 2026, en saison [^1]." },
		{ q: "Comment aller de Montréal à La Paz ?", a: "Aeroméxico ou Air Canada jusqu'à Mexico [^2], puis La Paz [^3], ou via Los Cabos et 194 km de route [^4]." },
	],
}
