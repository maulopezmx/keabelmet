import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosRoma: BlogPostContent = {
	slug: "voli-da-roma-a-la-paz-e-los-cabos",
	title: "Voli da Roma a La Paz e Los Cabos",
	metaTitle: "Voli da Roma a La Paz e Los Cabos: Aeroméxico e Neos",
	description: "Aeroméxico vola senza scalo da Roma Fiumicino a Città del Messico, con coincidenza per La Paz; Neos vola da Roma a Cancún. Come arrivare in Baja California Sur dall'Italia.",
	excerpt: "Aeroméxico Roma–Città del Messico e poi La Paz, oppure Neos per Cancún e Viva per Los Cabos.",
	coverAlt: "Leoni marini della California che nuotano sott'acqua",
	answer: "Non ci sono voli diretti da **Roma (FCO)** alla Baja California Sur. **Aeroméxico** vola senza scalo da Fiumicino a **Città del Messico** [^1], e da lì Aeroméxico o Volaris volano a **La Paz** [^3]. Un'altra opzione: **Neos** da Roma a **Cancún** [^2] e poi **Viva** (o Volaris dal 1° dicembre 2026) per **Los Cabos** [^2].",
	blocks: [
		{ type: "p", text: "Roma dista circa 10.220 km in linea d'aria da Città del Messico. Con Aeroméxico puoi fare tutto il viaggio fino a La Paz con la stessa compagnia." },
		{ type: "h2", text: "Rotte da Roma" },
		{ type: "table", head: ["Rotta", "Compagnie"], rows: [
			["Roma → Città del Messico", "Aeroméxico [^1]"],
			["Città del Messico → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^3]"],
			["Città del Messico → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^4]"],
			["Roma → Cancún", "Neos [^2]"],
			["Cancún → Los Cabos", "Viva; Volaris dal 1° dicembre 2026 [^2]"],
		] },
		{ type: "p", text: "Se vivi nel nord Italia, confronta con i [voli da Milano](/blog/flights-from-milan-to-la-paz-and-los-cabos)." },
		{ type: "h2", text: "Da Los Cabos a La Paz" },
		{ type: "p", text: "Se atterri a Los Cabos, La Paz è a circa **194 km**, più o meno 2 h 40 min in auto [^5]. Controlla i [requisiti per entrare in Messico](/blog/mexico-entry-requirements-europe-us)." },
		{ type: "h2", text: "Differenza di fuso orario" },
		{ type: "p", text: "La Baja California Sur è su UTC−7 tutto l'anno [^6]: in inverno è **8 ore indietro** rispetto all'Italia e **9 ore indietro** nell'estate europea." },
	],
	faq: [
		{ q: "Ci sono voli diretti da Roma al Messico?", a: "Sì: Aeroméxico per Città del Messico [^1] e Neos per Cancún [^2]." },
		{ q: "Come arrivo da Roma a La Paz?", a: "Con Aeroméxico fino a Città del Messico [^1] e poi a La Paz [^3]." },
		{ q: "Qual è la differenza di fuso orario tra l'Italia e La Paz?", a: "8 ore in inverno e 9 nell'estate europea [^6]." },
	],
}
