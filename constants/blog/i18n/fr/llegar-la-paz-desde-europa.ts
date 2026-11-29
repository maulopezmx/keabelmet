import type { BlogPostContent } from "@/lib/blog/types"

export const llegarLaPazDesdeEuropa: BlogPostContent = {
	slug: "comment-aller-a-la-paz-mexique-depuis-l-europe",
	title: "Comment aller à La Paz, en Basse-Californie du Sud, depuis l'Europe",
	metaTitle: "Aller à La Paz, Mexique, depuis la France et l'Europe : vols et correspondances",
	description: "Il n'y a pas de vol direct entre l'Europe et La Paz : on fait escale à Mexico, dans une autre ville mexicaine ou aux États-Unis, ou on prend le vol direct Francfort–Los Cabos de Condor en hiver. Itinéraires, compagnies et conseils.",
	excerpt: "Les trois façons de venir depuis l'Europe : une correspondance à Mexico, une correspondance aux États-Unis ou le vol direct d'hiver Francfort–Los Cabos.",
	coverAlt: "Paysage de désert et de mer en Basse-Californie du Sud",
	answer: "Il n'y a pas de vol direct entre l'Europe et La Paz. La plupart des voyageurs vont à **Mexico**, desservie par Iberia, Air France, KLM, Lufthansa, British Airways et Turkish Airlines [^1], puis prennent une correspondance pour La Paz avec des compagnies comme **Aeroméxico Connect, Volaris ou Viva Aerobus** [^2]. En hiver, il existe aussi un vol direct **Francfort–Los Cabos** avec **Condor** [^3], et de là, il reste environ 194 km par la route jusqu'à La Paz [^6].",
	blocks: [
		{ type: "p", text: "La Paz se trouve à la pointe sud de la péninsule de Basse-Californie, côté mer de Cortés. Il n'y a pas de vol direct depuis l'Europe, mais plusieurs façons d'y arriver." },
		{ type: "h2", text: "Option 1 : correspondance à Mexico" },
		{ type: "p", text: "L'aéroport international de Mexico est desservi notamment par **Iberia, Air France, KLM, Lufthansa, British Airways et Turkish Airlines** [^1]. De là, on prend un vol intérieur pour La Paz : l'aéroport de La Paz est desservi par **Aeroméxico Connect, Volaris, Viva Aerobus et Aereocalafia** [^2]." },
		{ type: "tip", text: "Prévoyez une bonne marge entre le vol international et le vol intérieur : à l'arrivée au Mexique, on passe l'immigration et la douane dans le premier aéroport." },
		{ type: "h2", text: "Option 2 : vol direct Francfort–Los Cabos (hiver)" },
		{ type: "p", text: "Depuis novembre 2024, **Condor** relie **Francfort à Los Cabos** sans escale, avec **deux vols par semaine de novembre à avril**, sur des avions d'environ 310 places [^3]. En novembre 2026, la page de Condor affichait des tarifs à partir de **339,99 €** l'aller simple (dans le cadre d'un aller-retour) [^4] ; les prix varient selon les dates et la demande." },
		{ type: "p", text: "De l'aéroport de San José del Cabo à La Paz, il y a environ **194 km**, soit environ 2 h 40 de voiture sans circulation [^6]. Lisez [comment aller de Los Cabos à La Paz](/blog/how-to-get-to-la-paz-and-get-around)." },
		{ type: "h2", text: "Option 3 : correspondance aux États-Unis" },
		{ type: "p", text: "Vous pouvez aussi faire escale dans une ville américaine comme Los Angeles. Dans ce cas, il vous faut un ESTA ou le bon visa américain, même si vous n'êtes qu'en transit [^5]. Lisez [comment venir depuis les États-Unis](/blog/how-to-get-to-la-paz-from-the-us-and-canada)." },
		{ type: "table", head: ["Itinéraire", "Avantage", "À savoir"], rows: [
			["Europe → Mexico → La Paz", "Nombreuses compagnies européennes [^1]", "Une correspondance intérieure [^2]"],
			["Francfort → Los Cabos (Condor)", "Sans escale [^3]", "De novembre à avril seulement [^3] ; puis ~194 km jusqu'à La Paz [^6]"],
			["Europe → États-Unis → La Paz", "Plus d'horaires", "ESTA ou visa américain obligatoire [^5]"],
		] },
		{ type: "h2", text: "Conseils pour les voyageurs européens" },
		{ type: "ul", items: [
			"**Vérifiez les conditions d'entrée** avant d'acheter : [conditions d'entrée au Mexique](/blog/mexico-entry-requirements-europe-us).",
			"**Réservez les tours importants à l'avance** si vous voyagez en saison (requins-baleines, baleines grises, Sardine Run), et gardez une journée de marge pour la météo.",
			"**Faites votre budget :** [combien coûte un voyage à La Paz ?](/blog/how-much-does-a-trip-to-la-paz-cost-budget)",
		] },
	],
	faq: [
		{ q: "Y a-t-il des vols directs de la France vers La Paz ?", a: "Non. On fait escale, généralement à Mexico, qui est desservie notamment par Air France [^1]." },
		{ q: "Existe-t-il un vol sans escale entre l'Europe et la Basse-Californie du Sud ?", a: "En hiver, Condor relie Francfort à Los Cabos sans escale deux fois par semaine, de novembre à avril [^3]." },
		{ q: "Quelles compagnies desservent La Paz ?", a: "Selon l'aéroport : Aeroméxico Connect, Volaris, Viva Aerobus, Aereocalafia et Horizon Air / Alaska Airlines [^2]." },
		{ q: "Faut-il un ESTA si je fais escale aux États-Unis ?", a: "Oui : pour transiter par les États-Unis, il faut un ESTA ou le bon visa [^5]." },
	],
}
