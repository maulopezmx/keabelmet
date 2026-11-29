import { blogPosts } from "@/constants/blog"
import { defaultLocale, type Locale } from "@/lib/i18n"
import { BLOG_EXTRA_LOCALES, type BlogCategory, type BlogExtraLocale, type BlogLocale, type BlogPost, type BlogPostContent } from "./types"

export * from "./types"
export * from "./search"
import { normalizeSearch, type SearchItem } from "./search"

export const BLOG_CATEGORIES: ({ key: BlogCategory } & Record<BlogLocale, string>)[] = [
	{ key: "fauna", es: "Fauna marina", en: "Marine wildlife", fr: "Faune marine", de: "Meerestiere", it: "Fauna marina", ca: "Fauna marina" },
	{ key: "temporadas", es: "Cuándo ir", en: "When to go", fr: "Quand partir", de: "Wann reisen", it: "Quando andare", ca: "Quan anar-hi" },
	{ key: "destinos", es: "Lugares", en: "Places", fr: "Lieux", de: "Orte", it: "Luoghi", ca: "Llocs" },
	{ key: "actividades", es: "Buceo y tours", en: "Diving & tours", fr: "Plongée et tours", de: "Tauchen und Touren", it: "Immersioni e tour", ca: "Busseig i tours" },
	{ key: "planea", es: "Planea tu viaje", en: "Plan your trip", fr: "Préparer son voyage", de: "Reiseplanung", it: "Organizza il viaggio", ca: "Planifica el viatge" },
	{ key: "conservacion", es: "Ciencia y conservación", en: "Science & conservation", fr: "Science et conservation", de: "Wissenschaft und Naturschutz", it: "Scienza e conservazione", ca: "Ciència i conservació" },
]

export function isExtraLocale(l: string): l is BlogExtraLocale {
	return (BLOG_EXTRA_LOCALES as readonly string[]).includes(l)
}

/**
 * Idioma de la interfaz del blog (portada, temas, buscador): es, en, fr, de,
 * it y ca tienen textos propios; el resto (zh) usa inglés.
 */
export function contentLocale(locale: Locale): BlogLocale {
	if (locale === "es" || locale === "en" || isExtraLocale(locale)) return locale
	return "en"
}

/** Idioma en que se muestra un artículo: el del sitio si está traducido; si no, inglés. */
export function postLang(post: BlogPost, locale: Locale): BlogLocale {
	if (locale === "es") return "es"
	if (isExtraLocale(locale) && post[locale]) return locale
	return "en"
}

/** Contenido del artículo en el idioma en que se muestra para ese idioma del sitio. */
export function postContent(post: BlogPost, locale: Locale): BlogPostContent {
	return post[postLang(post, locale)]!
}

/** Idiomas en que existe el artículo (es, en y las traducciones que tenga). */
export function postLangs(post: BlogPost): BlogLocale[] {
	return ["es", "en", ...BLOG_EXTRA_LOCALES.filter((l) => !!post[l])]
}

export function categoryLabel(key: BlogCategory, lang: BlogLocale): string {
	return BLOG_CATEGORIES.find((c) => c.key === key)?.[lang] ?? key
}

/** Prefijo de idioma para rutas del sitio ("" para español). */
export function localePrefix(locale: Locale): string {
	return locale === defaultLocale ? "" : `/${locale}`
}

/** Agrega el prefijo de idioma a enlaces internos; deja intactos los externos y anclas. */
export function localizeHref(href: string, locale: Locale): string {
	if (!href.startsWith("/") || href.startsWith("//")) return href
	return `${localePrefix(locale)}${href}`
}

export function getAllPosts(): BlogPost[] {
	return [...blogPosts].sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
}

/**
 * Artículos que se listan en la portada y los temas del blog para un idioma:
 * en fr, de, it y ca solo los traducidos (la página queda completa en ese
 * idioma); en el resto, todos.
 */
export function listedPosts(locale: Locale, posts: BlogPost[] = getAllPosts()): BlogPost[] {
	if (!isExtraLocale(locale)) return posts
	const own = posts.filter((p) => !!p[locale])
	// Mientras un idioma no tenga ningún artículo traducido, se listan todos (en inglés).
	return own.length ? own : posts
}

/** Idiomas cuya portada del blog tiene contenido propio: es, en y los que ya tienen artículos traducidos. */
export function blogIndexLangs(): BlogLocale[] {
	return ["es", "en", ...BLOG_EXTRA_LOCALES.filter((l) => blogPosts.some((p) => !!p[l]))]
}

export function getPostById(id: string): BlogPost | undefined {
	return blogPosts.find((p) => p.id === id)
}

/** Busca un artículo por slug en cualquier idioma. */
export function findPostBySlug(slug: string): { post: BlogPost; lang: BlogLocale } | undefined {
	for (const post of blogPosts) {
		for (const lang of postLangs(post)) if (post[lang]?.slug === slug) return { post, lang }
	}
	return undefined
}

/** Ruta del artículo para un idioma del sitio (sin dominio). */
export function postPath(post: BlogPost, locale: Locale): string {
	return `${localePrefix(locale)}/blog/${postContent(post, locale).slug}`
}

/** URL canónica de cada versión existente del artículo, por idioma. */
export function postUrls(post: BlogPost, site: string): Partial<Record<BlogLocale, string>> {
	const out: Partial<Record<BlogLocale, string>> = {}
	for (const lang of postLangs(post)) out[lang] = `${site}${localePrefix(lang)}/blog/${post[lang]!.slug}`
	return out
}

export function readMinutes(c: BlogPostContent): number {
	const parts: string[] = [c.answer]
	for (const b of c.blocks) {
		if ("text" in b) parts.push(b.text)
		if ("items" in b) parts.push(...b.items)
		if (b.type === "table") parts.push(...b.rows.flat())
	}
	for (const f of c.faq) parts.push(f.q, f.a)
	const words = parts.join(" ").split(/\s+/).filter(Boolean).length
	return Math.max(2, Math.round(words / 200))
}

/** Quita la sintaxis inline (negritas, enlaces, citas) para texto plano (JSON-LD, llms.txt). */
export function plainText(s: string): string {
	return s
		.replace(/\s*\[\^\d+\]/g, "")
		.replace(/\*\*(.+?)\*\*/g, "$1")
		.replace(/\*([^*\s][^*]*?)\*/g, "$1")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/\s{2,}/g, " ")
		.trim()
}

/**
 * Artículos relacionados. En fr, de, it y ca se prefieren los traducidos a ese
 * idioma, para no mandar al lector a una página en inglés.
 */
export function relatedPosts(post: BlogPost, max = 3, locale?: Locale): BlogPost[] {
	const explicit = (post.related ?? []).map(getPostById).filter((p): p is BlogPost => !!p)
	const sameCat = getAllPosts().filter((p) => p.id !== post.id && p.category === post.category && !explicit.includes(p))
	const others = getAllPosts().filter((p) => p.id !== post.id && !explicit.includes(p) && !sameCat.includes(p))
	const all = [...explicit, ...sameCat, ...others]
	if (locale && isExtraLocale(locale)) {
		const translated = all.filter((p) => !!p[locale])
		return [...translated, ...all.filter((p) => !p[locale])].slice(0, max)
	}
	return all.slice(0, max)
}

// ── Temas (subpáginas /blog/tema/<slug>) ────────────────────────────────────

export interface CategoryMeta {
	key: BlogCategory
	slug: Record<BlogLocale, string>
	image: string
	desc: Record<BlogLocale, string>
}

export const CATEGORY_META: CategoryMeta[] = [
	{
		key: "fauna",
		slug: { es: "fauna-marina", en: "marine-wildlife", fr: "faune-marine", de: "meerestiere", it: "fauna-marina", ca: "fauna-marina" },
		image: "/images/especies/lobomarinonadando.jpeg",
		desc: {
			es: "Tiburón ballena, ballenas, lobos marinos, móbulas, marlines y más: cómo viven, qué comen y cómo verlos con respeto.",
			en: "Whale sharks, whales, sea lions, mobula rays, marlin and more: how they live, what they eat and how to see them respectfully.",
			fr: "Requins-baleines, baleines, otaries, raies mobula, marlins et plus : comment ils vivent, ce qu'ils mangent et comment les observer avec respect.",
			de: "Walhaie, Wale, Seelöwen, Mobula-Rochen, Marline und mehr: wie sie leben, was sie fressen und wie man sie respektvoll beobachtet.",
			it: "Squali balena, balene, leoni marini, mante mobula, marlin e altro: come vivono, cosa mangiano e come osservarli con rispetto.",
			ca: "Tauró balena, balenes, lleons marins, móbules, marlins i més: com viuen, què mengen i com veure'ls amb respecte.",
		},
	},
	{
		key: "temporadas",
		slug: { es: "cuando-ir", en: "when-to-go", fr: "quand-partir", de: "wann-reisen", it: "quando-andare", ca: "quan-anar-hi" },
		image: "/images/especies/ballena-jorobada-saltando.jpeg",
		desc: {
			es: "Mes por mes: cuándo llega cada animal, la temperatura del agua y la mejor época para tu viaje.",
			en: "Month by month: when each animal arrives, water temperature and the best time for your trip.",
			fr: "Mois par mois : quand arrive chaque animal, la température de l'eau et la meilleure période pour votre voyage.",
			de: "Monat für Monat: wann welches Tier kommt, die Wassertemperatur und die beste Zeit für deine Reise.",
			it: "Mese per mese: quando arriva ogni animale, la temperatura dell'acqua e il periodo migliore per il tuo viaggio.",
			ca: "Mes a mes: quan arriba cada animal, la temperatura de l'aigua i la millor època per al teu viatge.",
		},
	},
	{
		key: "destinos",
		slug: { es: "lugares", en: "places", fr: "lieux", de: "orte", it: "luoghi", ca: "llocs" },
		image: "/espiritu-santo-aerea.jpg",
		desc: {
			es: "Isla Espíritu Santo, Balandra, Bahía Magdalena, Cabo Pulmo y los rincones del Mar de Cortés.",
			en: "Espíritu Santo Island, Balandra, Magdalena Bay, Cabo Pulmo and the corners of the Sea of Cortez.",
			fr: "L'île Espíritu Santo, Balandra, Bahía Magdalena, Cabo Pulmo et les recoins de la mer de Cortés.",
			de: "Die Insel Espíritu Santo, Balandra, die Bahía Magdalena, Cabo Pulmo und die Winkel des Golfs von Kalifornien.",
			it: "L'Isola Espíritu Santo, Balandra, Bahía Magdalena, Cabo Pulmo e gli angoli del Mare di Cortez.",
			ca: "L'illa Espíritu Santo, Balandra, Bahía Magdalena, Cabo Pulmo i els racons del Mar de Cortés.",
		},
	},
	{
		key: "actividades",
		slug: { es: "buceo-y-tours", en: "diving-and-tours", fr: "plongee-et-tours", de: "tauchen-und-touren", it: "immersioni-e-tour", ca: "busseig-i-tours" },
		image: "/images/buceo/espiritu-buzo-cardumen.jpg",
		desc: {
			es: "Snorkel, buceo, certificación y safaris: qué esperar, qué nivel necesitas y cómo elegir.",
			en: "Snorkeling, diving, certification and safaris: what to expect, the level you need and how to choose.",
			fr: "Snorkeling, plongée, certification et safaris : à quoi s'attendre, le niveau nécessaire et comment choisir.",
			de: "Schnorcheln, Tauchen, Tauchschein und Safaris: was dich erwartet, welches Niveau du brauchst und wie du wählst.",
			it: "Snorkeling, immersioni, brevetto e safari: cosa aspettarsi, che livello serve e come scegliere.",
			ca: "Snorkel, busseig, certificació i safaris: què esperar, quin nivell necessites i com triar.",
		},
	},
	{
		key: "planea",
		slug: { es: "planea-tu-viaje", en: "plan-your-trip", fr: "preparer-son-voyage", de: "reiseplanung", it: "organizza-il-viaggio", ca: "planifica-el-viatge" },
		image: "/images/safari/lancha-avistando-ballena.jpg",
		desc: {
			es: "Cuántos días quedarte, qué llevar a la lancha y cómo armar tu viaje a La Paz.",
			en: "How many days to stay, what to bring on the boat and how to put together your trip to La Paz.",
			fr: "Combien de jours rester, quoi emporter sur le bateau et comment organiser votre voyage à La Paz.",
			de: "Wie viele Tage du bleiben solltest, was du aufs Boot mitnimmst und wie du deine Reise nach La Paz planst.",
			it: "Quanti giorni fermarsi, cosa portare in barca e come organizzare il tuo viaggio a La Paz.",
			ca: "Quants dies quedar-te, què portar a la llanxa i com muntar el teu viatge a La Paz.",
		},
	},
	{
		key: "conservacion",
		slug: { es: "ciencia-y-conservacion", en: "science-and-conservation", fr: "science-et-conservation", de: "wissenschaft-und-naturschutz", it: "scienza-e-conservazione", ca: "ciencia-i-conservacio" },
		image: "/buceo-cabo-pulmo-cardumen.jpg",
		desc: {
			es: "Surgencias, El Niño, la recuperación de Cabo Pulmo y la ciencia que explica el Mar de Cortés.",
			en: "Upwellings, El Niño, Cabo Pulmo's recovery and the science behind the Sea of Cortez.",
			fr: "Remontées d'eau froide, El Niño, la renaissance de Cabo Pulmo et la science qui explique la mer de Cortés.",
			de: "Auftrieb, El Niño, die Erholung von Cabo Pulmo und die Wissenschaft hinter dem Golf von Kalifornien.",
			it: "Risalite di acqua fredda, El Niño, la rinascita di Cabo Pulmo e la scienza che spiega il Mare di Cortez.",
			ca: "Aflorament, El Niño, la recuperació de Cabo Pulmo i la ciència que explica el Mar de Cortés.",
		},
	},
]

export function categoryMeta(key: BlogCategory): CategoryMeta {
	return CATEGORY_META.find((c) => c.key === key)!
}

/** Ruta de la subpágina de un tema para un idioma del sitio. */
export function categoryPath(key: BlogCategory, locale: Locale): string {
	return `${localePrefix(locale)}/blog/tema/${categoryMeta(key).slug[contentLocale(locale)]}`
}

/** Busca un tema por su slug en cualquier idioma. */
export function findCategoryBySlug(slug: string): { meta: CategoryMeta; lang: BlogLocale } | undefined {
	for (const meta of CATEGORY_META) {
		const lang = (Object.keys(meta.slug) as BlogLocale[]).find((l) => meta.slug[l] === slug)
		if (lang) return { meta, lang }
	}
	return undefined
}

export function searchIndex(locale: Locale, posts: BlogPost[] = getAllPosts()): SearchItem[] {
	const ui = contentLocale(locale)
	return posts.map((p) => {
		const c = postContent(p, locale)
		const heads = c.blocks.filter((b) => b.type === "h2" || b.type === "h3").map((b) => ("text" in b ? b.text : ""))
		const text = normalizeSearch(
			plainText([c.title, c.excerpt, c.description, c.answer, ...heads, ...c.faq.map((f) => f.q), categoryLabel(p.category, ui)].join(" ")),
		)
		return {
			id: p.id,
			href: postPath(p, locale),
			title: c.title,
			excerpt: c.excerpt,
			cover: p.cover,
			coverAlt: c.coverAlt,
			category: p.category,
			categoryLabel: categoryLabel(p.category, ui),
			minutes: readMinutes(c),
			text,
			titleN: normalizeSearch(c.title),
		}
	})
}
