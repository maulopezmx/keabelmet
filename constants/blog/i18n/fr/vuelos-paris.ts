import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosParis: BlogPostContent = {
	slug: "vols-de-paris-a-la-paz-et-los-cabos",
	title: "Vols de Paris à La Paz et Los Cabos",
	metaTitle: "Vols de Paris à La Paz et Los Cabos : Air France, Aeroméxico et Air Caraïbes",
	description: "Air France et Aeroméxico relient sans escale Paris-Charles de Gaulle à Mexico, avec correspondance pour La Paz. Air France (CDG) et Air Caraïbes (Orly) desservent Cancún.",
	excerpt: "Air France ou Aeroméxico jusqu'à Mexico puis La Paz, ou Air France et Air Caraïbes jusqu'à Cancún.",
	coverAlt: "Tortue marine nageant en eaux bleues à La Ventana",
	answer: "Il n'y a pas de vol direct de **Paris** vers la Basse-Californie du Sud. **Air France et Aeroméxico** relient sans escale **Charles de Gaulle (CDG) à Mexico** [^1], puis Aeroméxico ou Volaris volent jusqu'à **La Paz** [^3]. Vers **Cancún**, il y a **Air France** depuis CDG et **Air Caraïbes** depuis **Orly** [^2], avec correspondance pour **Los Cabos** sur Viva (ou Volaris à partir du 1er décembre 2026) [^2].",
	blocks: [
		{ type: "p", text: "Paris se trouve à environ 9 200 km à vol d'oiseau de Mexico et à environ 8 220 km de Cancún." },
		{ type: "h2", text: "Itinéraires depuis Paris" },
		{ type: "table", head: ["Trajet", "Compagnies"], rows: [
			["Paris CDG → Mexico", "Aeroméxico, Air France [^1]"],
			["Mexico → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			["Mexico → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
			["Paris → Cancún", "Air France (CDG), Air Caraïbes (Orly) [^2]"],
			["Cancún → Los Cabos", "Viva ; Volaris à partir du 1er décembre 2026 [^2]"],
		] },
		{ type: "p", text: "Air France et Aeroméxico sont partenaires : vous pouvez réserver Paris–Mexico–La Paz sur un seul billet. Vérifiez que vos bagages sont enregistrés jusqu'à La Paz." },
		{ type: "h2", text: "De Los Cabos à La Paz" },
		{ type: "p", text: "Si vous atterrissez à Los Cabos, La Paz est à environ **194 km**, soit environ 2 h 40 en voiture [^5]. Consultez les [conditions d'entrée au Mexique](/blog/mexico-entry-requirements-europe-us)." },
		{ type: "h2", text: "Décalage horaire" },
		{ type: "p", text: "La Basse-Californie du Sud est à UTC−7 toute l'année [^6] : elle a **8 heures de retard** sur la France en hiver et **9 heures** pendant l'été européen." },
	],
	faq: [
		{ q: "Y a-t-il des vols directs de Paris vers le Mexique ?", a: "Oui : Air France et Aeroméxico vers Mexico [^1], et Air France et Air Caraïbes vers Cancún [^2]." },
		{ q: "Comment aller de Paris à La Paz ?", a: "Prenez un vol pour Mexico [^1], puis Aeroméxico ou Volaris jusqu'à La Paz [^3]." },
		{ q: "Quel est le décalage horaire entre la France et La Paz ?", a: "8 heures en hiver et 9 pendant l'été européen [^6]." },
	],
}
