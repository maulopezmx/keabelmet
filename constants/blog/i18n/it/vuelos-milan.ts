import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosMilan: BlogPostContent = {
	slug: "voli-da-milano-a-la-paz-e-los-cabos",
	title: "Voli da Milano a La Paz e Los Cabos",
	metaTitle: "Voli da Milano a La Paz e Los Cabos: Neos e Aeroméxico (dal 2027)",
	description: "Neos vola senza scalo da Milano Malpensa (e da Verona) a Cancún, con coincidenza per Los Cabos. Aeroméxico inizia il Milano–Città del Messico il 28 marzo 2027. Le opzioni per arrivare a La Paz.",
	excerpt: "Oggi: Neos per Cancún e poi Los Cabos. Da marzo 2027: Aeroméxico senza scalo per Città del Messico.",
	coverAlt: "Marlin striato che nuota durante il Sardine Run a Bahía Magdalena",
	answer: "Da **Milano Malpensa (MXP)**, **Neos** vola senza scalo a **Cancún** (anche da **Verona**) [^1], e da lì **Viva** (o Volaris dal 1° dicembre 2026) vola a **Los Cabos** [^1]. Dal **28 marzo 2027**, **Aeroméxico** volerà da Milano a **Città del Messico** [^2], con coincidenza per **La Paz** [^3].",
	blocks: [
		{ type: "p", text: "Milano dista circa 8.770 km in linea d'aria da Cancún e circa 9.780 km da Città del Messico. La nuova rotta di Aeroméxico aprirà un collegamento senza scalo con la capitale e con la stessa compagnia fino a La Paz." },
		{ type: "h2", text: "Rotte da Milano" },
		{ type: "table", head: ["Rotta", "Compagnie", "Quando"], rows: [
			["Milano / Verona → Cancún", "Neos [^1]", "Già oggi"],
			["Cancún → Los Cabos", "Viva; Volaris [^1]", "Volaris dal 1° dicembre 2026"],
			["Milano → Città del Messico", "Aeroméxico [^2]", "Dal 28 marzo 2027"],
			["Città del Messico → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]", "Tutto l'anno"],
		] },
		{ type: "p", text: "Finché non parte la rotta di Aeroméxico, un altro modo per arrivare a Città del Messico è fare scalo in un'altra città europea, per esempio [da Roma](/blog/flights-from-rome-to-la-paz-and-los-cabos)." },
		{ type: "h2", text: "Da Los Cabos a La Paz" },
		{ type: "p", text: "Se arrivi a Los Cabos passando per Cancún, La Paz è a circa **194 km**, più o meno 2 h 40 min in auto [^4]. Più dettagli su quella coincidenza nei [voli da Cancún alla Baja California Sur](/blog/flights-from-cancun-to-los-cabos-and-la-paz)." },
		{ type: "h2", text: "Differenza di fuso orario" },
		{ type: "p", text: "La Baja California Sur è su UTC−7 tutto l'anno [^5]: in inverno è **8 ore indietro** rispetto all'Italia e **9 ore indietro** nell'estate europea." },
	],
	faq: [
		{ q: "Ci sono voli diretti da Milano al Messico?", a: "Sì: Neos vola a Cancún [^1]; Aeroméxico volerà a Città del Messico dal 28 marzo 2027 [^2]." },
		{ q: "Come arrivo da Milano a Los Cabos?", a: "Con Neos fino a Cancún e poi con Viva o Volaris a Los Cabos [^1]." },
		{ q: "Come arrivo da Milano a La Paz?", a: "Via Città del Messico con coincidenza per La Paz [^2] [^3], oppure via Cancún e Los Cabos più 194 km di strada [^1] [^4]." },
	],
}
