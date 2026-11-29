/** Textos de la portada del blog y de las páginas de tema. */
import type { BlogLocale } from "./types"

export const blogCopy: Record<
	BlogLocale,
	{
		kicker: string
		title: string
		sub: string
		min: string
		metaTitle: string
		metaDesc: string
		topics: string
		latest: string
		articles: (n: number) => string
		placeholder: string
		results: (n: number, q: string) => string
		none: (q: string) => string
		try: string
		clear: string
		suggestions: string[]
		/** Enlace a la portada en inglés (idiomas con solo parte del blog traducida). */
		moreEn?: string
	}
> = {
	es: {
		kicker: "Blog Keabelmet",
		title: "Todo lo que quieres saber antes de lanzarte al Mar de Cortés",
		sub: "Respuestas claras, con fotos reales y respaldadas por ciencia, a las preguntas que todo viajero se hace sobre La Paz y Baja California Sur: fauna, temporadas, lugares, buceo y cómo planear tu viaje.",
		min: "min",
		metaTitle: "Blog de fauna marina de La Paz y la Baja",
		metaDesc: "Guías con base científica sobre el Mar de Cortés: cuándo ver tiburón ballena, ballena gris y lobos marinos, el Sardine Run, buceo y cómo planear tu viaje.",
		topics: "Explora por tema",
		latest: "Artículos más recientes",
		articles: (n) => `${n} ${n === 1 ? "artículo" : "artículos"}`,
		placeholder: "Busca un tema: tiburón ballena, temporada, buceo…",
		results: (n, q) => `${n} ${n === 1 ? "artículo" : "artículos"} sobre “${q}”`,
		none: (q) => `No encontramos artículos sobre “${q}”. Prueba con otra palabra o explora los temas.`,
		try: "Prueba:",
		clear: "Borrar búsqueda",
		suggestions: ["tiburón ballena", "ballena gris", "Sardine Run", "lobos marinos", "buceo", "Espíritu Santo", "temporada"],
	},
	en: {
		kicker: "Keabelmet Blog",
		title: "Everything you want to know before diving into the Sea of Cortez",
		sub: "Clear, science-backed answers with real photos to the questions every traveler asks about La Paz and Baja California Sur: wildlife, seasons, places, diving and how to plan your trip.",
		min: "min",
		metaTitle: "La Paz & Baja Marine Wildlife Blog",
		metaDesc: "Science-backed guides to the Sea of Cortez: when to see whale sharks, gray whales and sea lions, the Sardine Run, diving and how to plan your trip.",
		topics: "Explore by topic",
		latest: "Latest articles",
		articles: (n) => `${n} ${n === 1 ? "article" : "articles"}`,
		placeholder: "Search a topic: whale shark, season, diving…",
		results: (n, q) => `${n} ${n === 1 ? "article" : "articles"} about “${q}”`,
		none: (q) => `We couldn't find articles about “${q}”. Try another word or browse the topics.`,
		try: "Try:",
		clear: "Clear search",
		suggestions: ["whale shark", "gray whale", "Sardine Run", "sea lions", "diving", "Espíritu Santo", "season"],
	},
	fr: {
		kicker: "Blog Keabelmet",
		title: "Tout ce que vous voulez savoir avant de vous lancer dans la mer de Cortés",
		sub: "Des réponses claires, avec de vraies photos et appuyées par la science, aux questions que se pose tout voyageur sur La Paz et la Basse-Californie du Sud : faune, saisons, lieux, plongée et organisation du voyage.",
		min: "min",
		metaTitle: "Blog faune marine de La Paz et de la Baja",
		metaDesc: "Guides fondés sur la science sur la mer de Cortés : quand voir le requin-baleine, la baleine grise et les otaries, le Sardine Run, la plongée et comment préparer votre voyage.",
		topics: "Explorer par thème",
		latest: "Derniers articles",
		articles: (n) => `${n} article${n === 1 ? "" : "s"}`,
		placeholder: "Cherchez un sujet : requin-baleine, saison, plongée…",
		results: (n, q) => `${n} article${n === 1 ? "" : "s"} sur « ${q} »`,
		none: (q) => `Aucun article sur « ${q} ». Essayez un autre mot ou explorez les thèmes.`,
		try: "Essayez :",
		clear: "Effacer la recherche",
		suggestions: ["requin-baleine", "baleine grise", "Sardine Run", "otaries", "plongée", "Espíritu Santo", "saison"],
		moreEn: "Plus d'articles en anglais",
	},
	de: {
		kicker: "Keabelmet Blog",
		title: "Alles, was du wissen willst, bevor du in den Golf von Kalifornien eintauchst",
		sub: "Klare, wissenschaftlich fundierte Antworten mit echten Fotos auf die Fragen, die sich alle Reisenden zu La Paz und Baja California Sur stellen: Tiere, Saisons, Orte, Tauchen und Reiseplanung.",
		min: "Min.",
		metaTitle: "Meerestier-Blog über La Paz und die Baja",
		metaDesc: "Wissenschaftlich fundierte Guides zum Golf von Kalifornien: wann man Walhaie, Grauwale und Seelöwen sieht, der Sardine Run, Tauchen und Reiseplanung.",
		topics: "Nach Thema entdecken",
		latest: "Neueste Artikel",
		articles: (n) => `${n} Artikel`,
		placeholder: "Suche ein Thema: Walhai, Saison, Tauchen…",
		results: (n, q) => `${n} Artikel zu „${q}“`,
		none: (q) => `Keine Artikel zu „${q}“ gefunden. Versuch ein anderes Wort oder stöbere in den Themen.`,
		try: "Versuch:",
		clear: "Suche löschen",
		suggestions: ["Walhai", "Grauwal", "Sardine Run", "Seelöwen", "Tauchen", "Espíritu Santo", "Saison"],
		moreEn: "Mehr Artikel auf Englisch",
	},
	it: {
		kicker: "Blog Keabelmet",
		title: "Tutto quello che vuoi sapere prima di tuffarti nel Mare di Cortez",
		sub: "Risposte chiare, con foto vere e basate sulla scienza, alle domande che ogni viaggiatore si fa su La Paz e la Baja California Sur: fauna, stagioni, luoghi, immersioni e come organizzare il viaggio.",
		min: "min",
		metaTitle: "Blog sulla fauna marina di La Paz e della Baja",
		metaDesc: "Guide basate sulla scienza sul Mare di Cortez: quando vedere lo squalo balena, la balena grigia e i leoni marini, il Sardine Run, le immersioni e come organizzare il viaggio.",
		topics: "Esplora per tema",
		latest: "Articoli più recenti",
		articles: (n) => `${n} ${n === 1 ? "articolo" : "articoli"}`,
		placeholder: "Cerca un tema: squalo balena, stagione, immersioni…",
		results: (n, q) => `${n} ${n === 1 ? "articolo" : "articoli"} su «${q}»`,
		none: (q) => `Nessun articolo su «${q}». Prova un'altra parola o esplora i temi.`,
		try: "Prova:",
		clear: "Cancella la ricerca",
		suggestions: ["squalo balena", "balena grigia", "Sardine Run", "leoni marini", "immersioni", "Espíritu Santo", "stagione"],
		moreEn: "Altri articoli in inglese",
	},
	ca: {
		kicker: "Blog Keabelmet",
		title: "Tot el que vols saber abans de llançar-te al Mar de Cortés",
		sub: "Respostes clares, amb fotos reals i avalades per la ciència, a les preguntes que es fa tot viatger sobre La Paz i Baixa Califòrnia Sud: fauna, temporades, llocs, busseig i com planificar el viatge.",
		min: "min",
		metaTitle: "Blog de fauna marina de La Paz i la Baixa",
		metaDesc: "Guies amb base científica sobre el Mar de Cortés: quan veure el tauró balena, la balena grisa i els lleons marins, el Sardine Run, el busseig i com planificar el viatge.",
		topics: "Explora per tema",
		latest: "Articles més recents",
		articles: (n) => `${n} ${n === 1 ? "article" : "articles"}`,
		placeholder: "Busca un tema: tauró balena, temporada, busseig…",
		results: (n, q) => `${n} ${n === 1 ? "article" : "articles"} sobre «${q}»`,
		none: (q) => `No hem trobat articles sobre «${q}». Prova amb una altra paraula o explora els temes.`,
		try: "Prova:",
		clear: "Esborrar la cerca",
		suggestions: ["tauró balena", "balena grisa", "Sardine Run", "lleons marins", "busseig", "Espíritu Santo", "temporada"],
		moreEn: "Més articles en anglès",
	},
}

