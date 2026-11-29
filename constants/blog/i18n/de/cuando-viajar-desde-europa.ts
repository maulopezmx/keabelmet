import type { BlogPostContent } from "@/lib/blog/types"

export const cuandoViajarDesdeEuropa: BlogPostContent = {
	slug: "la-paz-an-weihnachten-ostern-oder-im-sommer",
	title: "La Paz an Weihnachten, Ostern oder im Sommer: was du in jeder Saison sehen kannst",
	metaTitle: "La Paz an Weihnachten, Ostern oder im Sommer: Tiere, Wetter und was dich erwartet",
	description: "Wenn dein Urlaub an Weihnachten, Ostern oder in den europäischen Sommer fällt, siehst du hier, was dich in La Paz jeweils erwartet: Walhaie, Grauwale, der Sardine Run, Mobulas und das Wetter in jedem Monat.",
	excerpt: "Deine Urlaubsdaten stehen fest: Das sind die Tiere und das Wetter, die dich in La Paz an Weihnachten, Ostern und im Sommer erwarten.",
	coverAlt: "Fluke eines Grauwals mit Zeichnungen und Narben in Puerto Chale",
	answer: "**Weihnachten** ist eine der besten Zeiten: Es ist **Walhai-Saison** (1. Oktober bis 30. April) [^1], das Ende des **Sardine Run**, und die Höchstwerte liegen um **25 °C** [^5]. An **Ostern** überschneiden sich die Walhaie [^1] mit den **Mobulas** (März bis August) [^3] und, wenn Ostern in den März fällt, mit den **Grauwalen** [^2]. Im **europäischen Sommer** gibt es keine Walhaie [^1], es ist sehr heiß (38,2 °C im Juli) [^5], und das Schwimmen mit den Seelöwen von Los Islotes ist vom 1. Juni bis 31. August eingeschränkt [^4].",
	blocks: [
		{ type: "p", text: "Viele Reisende aus Europa suchen sich den Monat nicht aus: Sie reisen, wenn sie Urlaub haben. Dieser Guide zeigt dir, was dich in La Paz in den drei häufigsten Urlaubszeiten erwartet." },
		{ type: "h2", text: "Weihnachten und Neujahr (Dezember–Januar)" },
		{ type: "ul", items: [
			"**Walhaie:** in der Saison (1. Oktober bis 30. April) [^1].",
			"**Sardine Run:** November und Dezember in der Bahía Magdalena.",
			"**Grauwale:** ab Januar; die Kälber kommen zwischen Anfang Januar und Mitte Februar zur Welt [^2].",
			"**Wetter:** Höchstwerte um 25 °C und Tiefstwerte von 12–14 °C [^5]. Nimm einen Pulli fürs Boot mit.",
		] },
		{ type: "tip", text: "Im Winter fliegt Condor außerdem nonstop von Frankfurt nach Los Cabos (November bis April) [^7]." },
		{ type: "img", src: "/images/blog/ballena-jorobada-sacando-la-cabeza-baja-california-sur.webp", alt: "Buckelwal streckt den Kopf aus dem Wasser", caption: "Ein Buckelwal in Baja California Sur, eine der Begegnungen im Winter. Foto: Keabelmet." },
		{ type: "h2", text: "Ostern (März–April)" },
		{ type: "ul", items: [
			"**Walhaie:** noch in der Saison, bis zum 30. April [^1].",
			"**Mobulas:** Ihre Balzzeit in La Ventana dauert von März bis August, mit dem Höhepunkt im Mai [^3].",
			"**Grauwale:** Wenn Ostern in den März fällt, gibt es noch eine Chance; die Saison dauert von Januar bis März [^2].",
			"**Wetter:** Höchstwerte von 29 °C im März und 32 °C im April, fast ohne Regen [^5].",
		] },
		{ type: "h2", text: "Europäischer Sommer (Juli–August)" },
		{ type: "ul", items: [
			"**Hitze:** durchschnittliche Höchstwerte von 38,2 °C im Juli und 37,8 °C im August [^5].",
			"**Keine Walhaie:** Die Saison endet am 30. April [^1].",
			"**Seelöwen:** Bei Los Islotes sind Schwimmen, Apnoe- und Gerätetauchen vom 1. Juni bis 31. August wegen der Fortpflanzungszeit eingeschränkt [^4].",
			"**Mobulas:** noch bis August in der Saison [^3].",
			"**Hurrikane:** Die Saison im Ostpazifik läuft vom 15. Mai bis 30. November [^6]; lies, [wie groß das Risiko ist](/blog/hurricane-season-baja-california-sur).",
		] },
		{ type: "h2", text: "Zusammenfassung" },
		{ type: "table", head: ["Zeitraum", "Walhaie", "Andere Arten", "Wetter"], rows: [
			["Weihnachten", "Ja [^1]", "Sardine Run; Grauwale ab Januar [^2]", "Mild (≈ 25 °C) [^5]"],
			["Ostern", "Ja [^1]", "Mobulas [^3]; Grauwale, wenn im März [^2]", "Warm und trocken [^5]"],
			["Europäischer Sommer", "Nein [^1]", "Mobulas [^3]", "Sehr heiß (≈ 38 °C) [^5]"],
		] },
		{ type: "p", text: "Für Details Monat für Monat sieh dir [die beste Reisezeit für La Paz](/blog/best-time-to-visit-la-paz-mexico) und [das Wetter nach Monaten](/blog/la-paz-weather-by-month) an. Und für die Anreise: [So kommst du aus Europa nach La Paz](/blog/how-to-get-to-la-paz-mexico-from-europe)." },
	],
	faq: [
		{ q: "Lohnt sich La Paz an Weihnachten?", a: "Ja: Es ist Walhai-Saison [^1], Zeit des Sardine Run, und die Höchstwerte liegen um 25 °C [^5]." },
		{ q: "Was kann man an Ostern in La Paz sehen?", a: "Walhaie bis zum 30. April [^1], Mobulas in La Ventana [^3] und, wenn Ostern im März ist, Grauwale [^2]." },
		{ q: "Kann man im August mit Walhaien schwimmen?", a: "Nein: Die Saison in La Paz läuft vom 1. Oktober bis 30. April [^1]." },
		{ q: "Ist es in La Paz im Sommer sehr heiß?", a: "Ja: Der durchschnittliche Höchstwert im Juli liegt bei 38,2 °C [^5]." },
	],
}
