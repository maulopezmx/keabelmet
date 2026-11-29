import type { BlogPostContent } from "@/lib/blog/types"

export const llegarLaPazDesdeEuropa: BlogPostContent = {
	slug: "anreise-nach-la-paz-mexiko-aus-europa",
	title: "Anreise nach La Paz, Baja California Sur, aus Europa",
	metaTitle: "Anreise nach La Paz, Mexiko, aus Deutschland und Europa: Flüge und Verbindungen",
	description: "Es gibt keine Direktflüge von Europa nach La Paz: Du steigst in Mexiko-Stadt, einer anderen mexikanischen Stadt oder in den USA um oder fliegst im Winter nonstop mit Condor von Frankfurt nach Los Cabos. Routen, Airlines und Tipps.",
	excerpt: "Die drei Wege aus Europa: Umsteigen in Mexiko-Stadt, Umsteigen in den USA oder der Winter-Nonstopflug Frankfurt–Los Cabos.",
	coverAlt: "Wüsten- und Meereslandschaft in Baja California Sur",
	answer: "Es gibt keine Direktflüge von Europa nach La Paz. Die meisten Reisenden fliegen nach **Mexiko-Stadt**, das unter anderem von Iberia, Air France, KLM, Lufthansa, British Airways und Turkish Airlines angeflogen wird [^1], und steigen dort in einen Flug nach La Paz mit Airlines wie **Aeroméxico Connect, Volaris oder Viva Aerobus** um [^2]. Im Winter gibt es außerdem einen Nonstopflug **Frankfurt–Los Cabos** mit **Condor** [^3]; von dort sind es etwa 194 km auf der Straße bis La Paz [^6].",
	blocks: [
		{ type: "p", text: "La Paz liegt an der Südspitze der Halbinsel Baja California, auf der Seite des Golfs von Kalifornien. Einen Direktflug aus Europa gibt es nicht, aber mehrere Wege dorthin." },
		{ type: "h2", text: "Option 1: Umsteigen in Mexiko-Stadt" },
		{ type: "p", text: "Der internationale Flughafen von Mexiko-Stadt wird unter anderem von **Iberia, Air France, KLM, Lufthansa, British Airways und Turkish Airlines** angeflogen [^1]. Von dort nimmst du einen Inlandsflug nach La Paz: Den Flughafen von La Paz bedienen **Aeroméxico Connect, Volaris, Viva Aerobus und Aereocalafia** [^2]." },
		{ type: "tip", text: "Plane genug Zeit zwischen internationalem Flug und Inlandsflug ein: Bei der Ankunft in Mexiko gehst du am ersten Flughafen durch Einreise und Zoll." },
		{ type: "h2", text: "Option 2: Nonstop Frankfurt–Los Cabos (Winter)" },
		{ type: "p", text: "Seit November 2024 fliegt **Condor** nonstop von **Frankfurt nach Los Cabos**, mit **zwei Flügen pro Woche von November bis April** in Maschinen mit etwa 310 Sitzplätzen [^3]. Im November 2026 zeigte die Seite von Condor Preise ab **339,99 €** pro Strecke (als Teil eines Hin- und Rückflugs) [^4]; die Preise ändern sich je nach Datum und Nachfrage." },
		{ type: "p", text: "Vom Flughafen San José del Cabo nach La Paz sind es etwa **194 km**, rund 2 Std. 40 Min. mit dem Auto ohne Verkehr [^6]. Lies [wie du von Los Cabos nach La Paz kommst](/blog/how-to-get-to-la-paz-and-get-around)." },
		{ type: "h2", text: "Option 3: Umsteigen in den USA" },
		{ type: "p", text: "Du kannst auch in einer US-Stadt wie Los Angeles umsteigen. Dann brauchst du ein ESTA oder das passende US-Visum, auch wenn du nur im Transit bist [^5]. Lies [wie man aus den USA anreist](/blog/how-to-get-to-la-paz-from-the-us-and-canada)." },
		{ type: "table", head: ["Route", "Vorteil", "Zu beachten"], rows: [
			["Europa → Mexiko-Stadt → La Paz", "Viele europäische Airlines [^1]", "Ein Inlandsanschluss [^2]"],
			["Frankfurt → Los Cabos (Condor)", "Nonstop [^3]", "Nur November bis April [^3]; danach ~194 km bis La Paz [^6]"],
			["Europa → USA → La Paz", "Mehr Flugzeiten", "ESTA oder US-Visum nötig [^5]"],
		] },
		{ type: "h2", text: "Tipps für Reisende aus Europa" },
		{ type: "ul", items: [
			"**Prüfe die Einreisebestimmungen** vor dem Kauf: [Einreisebestimmungen für Mexiko](/blog/mexico-entry-requirements-europe-us).",
			"**Buche die wichtigsten Touren im Voraus**, wenn du in der Saison reist (Walhaie, Grauwale, Sardine Run), und plane einen Puffertag fürs Wetter ein.",
			"**Plane dein Budget:** [Was kostet eine Reise nach La Paz?](/blog/how-much-does-a-trip-to-la-paz-cost-budget)",
		] },
	],
	faq: [
		{ q: "Gibt es Direktflüge aus Deutschland nach La Paz?", a: "Nein. Man steigt um, meist in Mexiko-Stadt, das unter anderem von Lufthansa angeflogen wird [^1]." },
		{ q: "Gibt es einen Nonstopflug von Europa nach Baja California Sur?", a: "Im Winter fliegt Condor von November bis April zweimal pro Woche nonstop von Frankfurt nach Los Cabos [^3]." },
		{ q: "Welche Airlines fliegen nach La Paz?", a: "Laut Flughafen: Aeroméxico Connect, Volaris, Viva Aerobus, Aereocalafia und Horizon Air / Alaska Airlines [^2]." },
		{ q: "Brauche ich ein ESTA, wenn ich in den USA umsteige?", a: "Ja: Für die Durchreise durch die USA brauchst du ein ESTA oder das passende Visum [^5]." },
	],
}
