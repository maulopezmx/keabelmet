import type { BlogPostContent } from "@/lib/blog/types"

export const vuelosFrankfurt: BlogPostContent = {
	slug: "fluege-von-frankfurt-nach-los-cabos-und-la-paz",
	title: "Flüge von Frankfurt nach Los Cabos und La Paz: der einzige Nonstopflug aus Europa",
	metaTitle: "Nonstop Frankfurt–Los Cabos (Condor) und Weiterreise nach La Paz",
	description: "Condor fliegt von November bis April zweimal pro Woche nonstop von Frankfurt nach Los Cabos: der einzige Nonstopflug aus Europa nach Süd-Baja. Außerhalb der Saison mit Lufthansa nach Mexiko-Stadt. Preise und Zeitverschiebung.",
	excerpt: "Der einzige Nonstopflug aus Europa nach Baja California Sur startet in Frankfurt. Wann er fliegt, was er kostet und was du außerhalb der Saison machst.",
	coverAlt: "Blauwal aus der Luft gesehen bei der Isla Cerralvo",
	answer: "**Condor** fliegt **von November bis April zweimal pro Woche** nonstop von **Frankfurt (FRA) nach Los Cabos (SJD)** [^1] [^3]: der **einzige Nonstopflug aus Europa nach Baja California Sur**. Im November 2026 zeigte condor.com Preise ab **339,99 €** pro Strecke als Teil eines Hin- und Rückflugs [^2]. Außerhalb der Saison fliegt **Lufthansa** von Frankfurt nach **Mexiko-Stadt** [^4], mit Anschluss nach **La Paz** [^5].",
	blocks: [
		{ type: "p", text: "Frankfurt liegt rund 9.870 km Luftlinie von Los Cabos entfernt. Mit dem Nonstopflug von Condor kommst du nach Süd-Baja, ohne über die USA oder Mexiko-Stadt zu reisen und ohne umzusteigen." },
		{ type: "h2", text: "Der Nonstopflug von Condor" },
		{ type: "table", head: ["", "Frankfurt → Los Cabos (Condor)"], rows: [
			["Saison", "November bis April [^1] [^3]"],
			["Frequenz", "Zwei Flüge pro Woche [^1]"],
			["Kapazität", "Etwa 310 Passagiere pro Flug [^1]"],
			["Referenzpreis", "Ab 339,99 € pro Strecke bei Hin- und Rückflug (November 2026) [^2]"],
		] },
		{ type: "p", text: "Die Saison fällt in die besten Monate von La Paz: [Walhaie](/blog/whale-shark-tour-la-paz-price-and-schedule), Wale beim [Safari in La Ventana](/blog/things-to-do-in-la-ventana-besides-kiteboarding) und trockenes, mildes Wetter. Die Preise hängen vom Datum ab: Vergleiche auf condor.com." },
		{ type: "h2", text: "Außerhalb der Saison: über Mexiko-Stadt oder Cancún" },
		{ type: "table", head: ["Route", "Airlines"], rows: [
			["Frankfurt → Mexiko-Stadt", "Lufthansa [^4]"],
			["Mexiko-Stadt → La Paz", "Aeroméxico, Aeroméxico Connect, Volaris [^5]"],
			["Mexiko-Stadt → Los Cabos", "Aeroméxico, Aeroméxico Connect, Viva, Volaris [^3]"],
			["Frankfurt → Cancún", "Condor; Discover Airlines saisonal [^6]"],
			["Cancún → Los Cabos", "Viva; Volaris ab dem 1. Dezember 2026 [^6]"],
		] },
		{ type: "p", text: "Über Mexiko-Stadt landest du direkt in La Paz und sparst dir die Autofahrt. Über Cancún durchquert der Anschlussflug nach Los Cabos das ganze Land: rund 2.360 km Luftlinie." },
		{ type: "h2", text: "Von Los Cabos nach La Paz" },
		{ type: "p", text: "Vom Flughafen Los Cabos nach La Paz sind es etwa **194 km**, rund 2 Std. 40 Min. mit dem Auto [^7]. Mehr in [Anreise nach La Paz aus Europa](/blog/how-to-get-to-la-paz-mexico-from-europe) und zu den [Einreisebestimmungen für Mexiko](/blog/mexico-entry-requirements-europe-us)." },
		{ type: "h2", text: "Zeitverschiebung" },
		{ type: "p", text: "Baja California Sur liegt das ganze Jahr auf UTC−7 [^8]: im Winter **8 Stunden hinter** Deutschland, im europäischen Sommer **9 Stunden hinter**." },
	],
	faq: [
		{ q: "Gibt es Nonstopflüge von Deutschland nach Los Cabos?", a: "Ja: Condor fliegt von November bis April zweimal pro Woche von Frankfurt nach Los Cabos [^1] [^3]." },
		{ q: "Was kostet der Flug Frankfurt–Los Cabos?", a: "Im November 2026 zeigte Condor Preise ab 339,99 € pro Strecke bei Hin- und Rückflug [^2]. Der Preis hängt vom Datum ab." },
		{ q: "Gibt es Nonstopflüge von Frankfurt nach La Paz?", a: "Nein. Du reist über Los Cabos (194 km Straße) [^7] oder steigst in Mexiko-Stadt um [^4] [^5]." },
		{ q: "Wie groß ist die Zeitverschiebung zwischen Deutschland und La Paz?", a: "8 Stunden im Winter und 9 im europäischen Sommer [^8]." },
	],
}
