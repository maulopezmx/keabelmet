import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosZurich: BlogPostContent = {
	slug: "fluege-von-zuerich-nach-la-paz-und-los-cabos",
	title: "Flüge von Zürich nach La Paz und Los Cabos",
	metaTitle: "Zürich nach La Paz und Los Cabos: Edelweiss, Lufthansa oder Condor",
	description: "Ab Zürich fliegt Edelweiss nonstop nach Cancún, und Viva fliegt weiter nach Los Cabos. Weitere Optionen: Lufthansa über Frankfurt oder München nach Mexiko-Stadt oder im Winter der Nonstopflug von Condor Frankfurt–Los Cabos.",
	excerpt: "Drei Wege aus der Schweiz: Edelweiss nach Cancún, Lufthansa nach Mexiko-Stadt oder Condor ab Frankfurt.",
	coverAlt: "Kalifornischer Seelöwe streckt in La Ventana den Kopf aus dem Wasser",
	answer: "Es gibt keinen Nonstopflug von **Zürich (ZRH)** nach Baja California Sur. Die Optionen: **Edelweiss** nonstop nach **Cancún** [^1], dann mit **Viva** (oder ab dem 1. Dezember 2026 mit Volaris) nach **Los Cabos** [^1]; **Lufthansa** über Frankfurt oder München nach **Mexiko-Stadt** [^2] und weiter nach **La Paz** [^3]; oder **von November bis April** der Nonstopflug von **Condor** Frankfurt–Los Cabos [^4].",
	blocks: [
		{ type: "p", text: "Zürich liegt rund 8.700 km Luftlinie von Cancún und etwa 10.000 km von Los Cabos entfernt. Wähle die Route nach Saison und danach, ob du in La Paz oder in Los Cabos landen willst." },
		{ type: "h2", text: "Routen ab Zürich" },
		{ type: "table", head: ["Route", "Airlines", "Du landest in"], rows: [
			["Zürich → Cancún → Los Cabos", "Edelweiss [^1]; dann Viva oder Volaris [^1]", "Los Cabos"],
			["Zürich → Frankfurt/München → Mexiko-Stadt → La Paz", "Lufthansa [^2]; dann Aeroméxico oder Volaris [^3]", "La Paz"],
			["Zürich → Frankfurt → Los Cabos (Nov.–Apr.)", "Condor [^4]", "Los Cabos"],
		] },
		{ type: "p", text: "Über Cancún kannst du ein paar Tage in der Karibik verbringen, bevor du zum Pazifik weiterreist. Wenn du direkt zu den Tieren von La Paz willst, ist der Umstieg in Mexiko-Stadt am bequemsten." },
		{ type: "p", text: "Mehr zum deutschen Nonstopflug in [Flüge ab Frankfurt](/blog/flights-from-frankfurt-to-los-cabos-and-la-paz)." },
		{ type: "h2", text: "Von Los Cabos nach La Paz" },
		{ type: "p", text: "Vom Flughafen Los Cabos nach La Paz sind es etwa **194 km**, rund 2 Std. 40 Min. mit dem Auto [^5]." },
		{ type: "h2", text: "Zeitverschiebung" },
		{ type: "p", text: "Baja California Sur liegt das ganze Jahr auf UTC−7 [^6]: im Winter **8 Stunden hinter** der Schweiz, im europäischen Sommer **9 Stunden hinter**." },
	],
	faq: [
		{ q: "Gibt es Nonstopflüge von der Schweiz nach Mexiko?", a: "Ja: Edelweiss fliegt Zürich–Cancún [^1]." },
		{ q: "Wie komme ich von Zürich nach La Paz?", a: "Mit Lufthansa nach Mexiko-Stadt [^2] und weiter nach La Paz [^3], oder über Cancún oder Frankfurt nach Los Cabos plus 194 km Straße [^1] [^4] [^5]." },
		{ q: "Wie groß ist die Zeitverschiebung zwischen der Schweiz und La Paz?", a: "8 Stunden im Winter und 9 im europäischen Sommer [^6]." },
	],
}
