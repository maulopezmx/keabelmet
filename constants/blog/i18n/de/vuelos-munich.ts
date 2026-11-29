import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosMunich: BlogPostContent = {
	slug: "fluege-von-muenchen-nach-la-paz-und-los-cabos",
	title: "Flüge von München nach La Paz und Los Cabos",
	metaTitle: "München nach La Paz und Los Cabos: mit Lufthansa über Mexiko-Stadt",
	description: "Lufthansa fliegt nonstop von München nach Mexiko-Stadt, und Aeroméxico und Volaris fliegen weiter nach La Paz. Im Winter ist der Nonstopflug von Condor ab Frankfurt nach Los Cabos eine weitere Option.",
	excerpt: "Lufthansa München–Mexiko-Stadt mit Anschluss nach La Paz, oder in der Saison Condor Frankfurt–Los Cabos.",
	coverAlt: "Pottwal an der Oberfläche beim Safari in La Ventana",
	answer: "Ab **München (MUC)** fliegt **Lufthansa** nonstop nach **Mexiko-Stadt** [^1], wo du mit **Aeroméxico oder Volaris** nach **La Paz** [^2] oder nach **Los Cabos** [^3] umsteigst. **Von November bis April** gibt es eine weitere Option: nach Frankfurt und mit dem **Nonstopflug von Condor nach Los Cabos**, zweimal pro Woche [^4].",
	blocks: [
		{ type: "p", text: "München liegt rund 9.850 km Luftlinie von Mexiko-Stadt entfernt. Mit einem Umstieg in der mexikanischen Hauptstadt kannst du bei passenden Flugzeiten noch am selben Tag in La Paz ankommen." },
		{ type: "h2", text: "Routen ab München" },
		{ type: "table", head: ["Route", "Airlines"], rows: [
			["München → Mexiko-Stadt", "Lufthansa [^1]"],
			["Mexiko-Stadt → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^2]"],
			["Mexiko-Stadt → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^3]"],
			["Frankfurt → Los Cabos (nonstop, Nov.–Apr.)", "Condor [^4]"],
		] },
		{ type: "p", text: "Wenn dir ein Abflug ab Frankfurt besser passt, lies den Ratgeber zum [Nonstopflug Frankfurt–Los Cabos](/blog/flights-from-frankfurt-to-los-cabos-and-la-paz)." },
		{ type: "h2", text: "Und über die USA?" },
		{ type: "p", text: "Wenn du in einer US-Stadt umsteigst, brauchst du ein **ESTA** (oder ein Visum), auch wenn du den Flughafen nicht verlässt [^5]. Die Route über Mexiko-Stadt braucht das nicht." },
		{ type: "h2", text: "Von Los Cabos nach La Paz" },
		{ type: "p", text: "Wenn du in Los Cabos landest, liegt La Paz etwa **194 km** entfernt, rund 2 Std. 40 Min. mit dem Auto [^6]." },
		{ type: "h2", text: "Zeitverschiebung" },
		{ type: "p", text: "Baja California Sur liegt das ganze Jahr auf UTC−7 [^7]: im Winter **8 Stunden hinter** Deutschland, im europäischen Sommer **9 Stunden hinter**." },
	],
	faq: [
		{ q: "Gibt es Nonstopflüge von München nach Mexiko?", a: "Ja: Lufthansa fliegt München–Mexiko-Stadt [^1]." },
		{ q: "Wie komme ich von München nach La Paz?", a: "Mit Lufthansa nach Mexiko-Stadt [^1], dann mit Aeroméxico oder Volaris nach La Paz [^2]." },
		{ q: "Brauche ich ein ESTA, wenn ich in den USA umsteige?", a: "Ja, auch im Transit [^5]." },
	],
}
