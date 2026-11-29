import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound, permanentRedirect } from "next/navigation"
import { isValidLocale, defaultLocale, locales, type Locale } from "@/lib/i18n"
import { SITE_URL } from "@/lib/seo"
import {
	getAllPosts,
	findPostBySlug,
	contentLocale,
	postLang,
	postContent,
	postUrls,
	categoryLabel,
	categoryPath,
	postPath,
	readMinutes,
	plainText,
	relatedPosts,
	localizeHref,
	type BlogBlock,
	type BlogLocale,
} from "@/lib/blog"
import { experiences } from "@/constants/experiences"
import InlineText from "@/components/blog/InlineText"
import BlogAnimation from "@/components/blog/BlogAnimation"
import { Price } from "@/contexts/CurrencyContext"

const ui: Record<BlogLocale, Record<string, string>> = {
	es: {
		home: "Inicio", blog: "Blog", answer: "Respuesta rápida", tip: "Tip de guía", fact: "Dato científico", chartData: "Ver los datos de la gráfica", chartOpen: "↔ Desliza o ábrela en tamaño completo",
		by: "Por el equipo de Keabelmet · guías biólogos marinos en La Paz", min: "min de lectura", updated: "Actualizado",
		live: "Vívelo con Keabelmet", from: "desde", see: "Ver expedición", faq: "Preguntas frecuentes",
		sources: "Fuentes científicas", sourcesNote: "Los datos sobre fauna, temporadas y geografía de este artículo provienen de estas publicaciones. Las citas [n] del texto enlazan aquí.",
		related: "Sigue leyendo", back: "Volver al blog",
	},
	en: {
		home: "Home", blog: "Blog", answer: "Quick answer", tip: "Guide tip", fact: "Science fact", chartData: "See the chart data", chartOpen: "↔ Swipe or open it full size",
		by: "By the Keabelmet team · marine biologist guides in La Paz", min: "min read", updated: "Updated",
		live: "Experience it with Keabelmet", from: "from", see: "See expedition", faq: "Frequently asked questions",
		sources: "Scientific sources", sourcesNote: "The wildlife, season and geography facts in this article come from these publications. The [n] citations in the text link here.",
		related: "Keep reading", back: "Back to the blog",
	},
	fr: {
		home: "Accueil", blog: "Blog", answer: "Réponse rapide", tip: "Conseil de guide", fact: "Fait scientifique", chartData: "Voir les données du graphique", chartOpen: "↔ Faites défiler ou ouvrez-le en grand",
		by: "Par l’équipe Keabelmet · guides biologistes marins à La Paz", min: "min de lecture", updated: "Mis à jour",
		live: "Vivez-le avec Keabelmet", from: "dès", see: "Voir l’expédition", faq: "Questions fréquentes",
		sources: "Sources scientifiques", sourcesNote: "Les données sur la faune, les saisons et la géographie de cet article proviennent de ces publications. Les citations [n] du texte renvoient ici.",
		related: "Poursuivez votre lecture", back: "Retour au blog",
	},
	de: {
		home: "Startseite", blog: "Blog", answer: "Kurze Antwort", tip: "Tipp vom Guide", fact: "Wissenschaftlicher Fakt", chartData: "Daten der Grafik ansehen", chartOpen: "↔ Wische oder öffne sie in voller Größe",
		by: "Vom Keabelmet-Team · Meeresbiologen und Guides in La Paz", min: "Min. Lesezeit", updated: "Aktualisiert",
		live: "Erlebe es mit Keabelmet", from: "ab", see: "Expedition ansehen", faq: "Häufige Fragen",
		sources: "Wissenschaftliche Quellen", sourcesNote: "Die Angaben zu Tieren, Saisons und Geografie in diesem Artikel stammen aus diesen Veröffentlichungen. Die Verweise [n] im Text führen hierher.",
		related: "Weiterlesen", back: "Zurück zum Blog",
	},
	it: {
		home: "Home", blog: "Blog", answer: "Risposta rapida", tip: "Consiglio della guida", fact: "Dato scientifico", chartData: "Vedi i dati del grafico", chartOpen: "↔ Scorri o aprilo a grandezza intera",
		by: "Dal team Keabelmet · guide biologi marini a La Paz", min: "min di lettura", updated: "Aggiornato",
		live: "Vivilo con Keabelmet", from: "da", see: "Vedi la spedizione", faq: "Domande frequenti",
		sources: "Fonti scientifiche", sourcesNote: "I dati su fauna, stagioni e geografia di questo articolo provengono da queste pubblicazioni. Le citazioni [n] nel testo rimandano qui.",
		related: "Continua a leggere", back: "Torna al blog",
	},
	ca: {
		home: "Inici", blog: "Blog", answer: "Resposta ràpida", tip: "Consell de guia", fact: "Dada científica", chartData: "Veure les dades del gràfic", chartOpen: "↔ Llisca o obre’l a mida completa",
		by: "Per l’equip de Keabelmet · guies biòlegs marins a La Paz", min: "min de lectura", updated: "Actualitzat",
		live: "Viu-ho amb Keabelmet", from: "des de", see: "Veure l’expedició", faq: "Preguntes freqüents",
		sources: "Fonts científiques", sourcesNote: "Les dades sobre fauna, temporades i geografia d’aquest article provenen d’aquestes publicacions. Les cites [n] del text enllacen aquí.",
		related: "Continua llegint", back: "Tornar al blog",
	},
}

const inLanguage: Record<BlogLocale, string> = { es: "es-MX", en: "en-US", fr: "fr-FR", de: "de-DE", it: "it-IT", ca: "ca-ES" }
const ogLocale: Record<BlogLocale, string> = { es: "es_MX", en: "en_US", fr: "fr_FR", de: "de_DE", it: "it_IT", ca: "ca_ES" }

function formatDate(iso: string, lang: BlogLocale): string {
	const [y, m, d] = iso.split("-").map(Number)
	return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(inLanguage[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
}

export async function generateStaticParams() {
	const params: { locale: string; slug: string }[] = []
	for (const post of getAllPosts()) {
		for (const locale of locales) params.push({ locale, slug: postContent(post, locale).slug })
	}
	return params
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
	const { locale: loc, slug } = await params
	const locale: Locale = isValidLocale(loc) ? loc : defaultLocale
	const found = findPostBySlug(slug)
	if (!found) return {}
	const { post } = found
	const lang = postLang(post, locale)
	const c = postContent(post, locale)
	const urls = postUrls(post, SITE_URL)
	const canonical = urls[lang]!
	const languages: Record<string, string> = { ...urls, "x-default": urls.es! }
	const title = c.metaTitle ?? c.title
	return {
		// Si con el sufijo " | Keabelmet" pasaría de ~60 caracteres, Google lo cortaría:
		// en ese caso el título va solo.
		title: title.length + 12 > 62 ? { absolute: title } : title,
		description: metaDescription(c.description),
		alternates: { canonical, languages },
		openGraph: {
			type: "article",
			title,
			description: metaDescription(c.description),
			url: canonical,
			siteName: "Keabelmet Expeditions",
			locale: ogLocale[lang],
			publishedTime: post.date,
			modifiedTime: post.updated ?? post.date,
			images: [{ url: post.cover, alt: c.coverAlt }],
		},
		twitter: { card: "summary_large_image", title, description: metaDescription(c.description), images: [post.cover] },
		// Si el artículo no está traducido a este idioma se muestra en inglés: que Google no lo indexe ahí.
		robots: lang === contentLocale(locale) ? undefined : { index: false, follow: true },
	}
}

/** Meta description de ≤ 158 caracteres: corta en el último punto o espacio. */
function metaDescription(d: string): string {
	if (d.length <= 158) return d
	const cut = d.slice(0, 157)
	const dot = cut.lastIndexOf(". ")
	if (dot > 90) return cut.slice(0, dot + 1)
	return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…"
}

function Block({ b, locale, lang }: { b: BlogBlock; locale: Locale; lang: BlogLocale }) {
	const t = ui[lang]
	switch (b.type) {
		case "h2":
			return <h2>{b.text}</h2>
		case "h3":
			return <h3>{b.text}</h3>
		case "p":
			return <p><InlineText text={b.text} locale={locale} /></p>
		case "ul":
			return <ul>{b.items.map((x, i) => <li key={i}><InlineText text={x} locale={locale} /></li>)}</ul>
		case "ol":
			return <ol>{b.items.map((x, i) => <li key={i}><InlineText text={x} locale={locale} /></li>)}</ol>
		case "img":
			return (
				<figure className="ba-figure">
					<div className="ba-figure-media"><Image src={b.src} alt={b.alt} fill sizes="(max-width: 820px) 100vw, 760px" style={{ objectFit: "cover" }} /></div>
					{b.caption && <figcaption>{b.caption}</figcaption>}
				</figure>
			)
		case "tip":
			return <aside className="ba-callout ba-tip"><span className="ba-callout-label">🧭 {t.tip}</span><p><InlineText text={b.text} locale={locale} /></p></aside>
		case "fact":
			return <aside className="ba-callout ba-fact"><span className="ba-callout-label">🔬 {t.fact}</span><p><InlineText text={b.text} locale={locale} /></p></aside>
		case "chart":
			return (
				<figure className="ba-chart">
					<div className="ba-chart-scroll">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src={b.src} alt={b.alt} width={b.width} height={b.height} loading="lazy" />
					</div>
					<a className="ba-chart-open" href={b.src} target="_blank" rel="noopener">{t.chartOpen}</a>
					{b.caption && <figcaption><InlineText text={b.caption} locale={locale} /></figcaption>}
					{b.data && (
						<details>
							<summary>{t.chartData}</summary>
							<div className="ba-table-wrap">
								<table className="ba-table">
									<thead><tr>{b.data.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
									<tbody>{b.data.rows.map((r, i) => <tr key={i}>{r.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
								</table>
							</div>
						</details>
					)}
				</figure>
			)
		case "anim":
			return (
				<figure className="ba-anim">
					<div className="ba-anim-scroll"><BlogAnimation name={b.name} lang={lang} /></div>
					{b.caption && <figcaption><InlineText text={b.caption} locale={locale} /></figcaption>}
				</figure>
			)
		case "table":
			return (
				<div className="ba-table-wrap">
					<table className="ba-table">
						<thead><tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
						<tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((cell, j) => <td key={j}><InlineText text={cell} locale={locale} /></td>)}</tr>)}</tbody>
					</table>
				</div>
			)
	}
}

export default async function BlogPostPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
	const { locale: loc, slug } = await params
	const locale: Locale = isValidLocale(loc) ? loc : defaultLocale
	const found = findPostBySlug(slug)
	if (!found) notFound()
	const { post } = found
	const lang = postLang(post, locale)
	const c = postContent(post, locale)
	// Si llegan con el slug de otro idioma (p. ej. al cambiar de idioma), redirigimos.
	if (c.slug !== slug) permanentRedirect(postPath(post, locale))

	const t = ui[lang]
	const url = postUrls(post, SITE_URL)[lang]!
	const exps = post.experiences.map((s) => experiences.find((e) => e.slug === s)).filter((e): e is NonNullable<typeof e> => !!e)
	const related = relatedPosts(post, 3, locale)
	const minutes = readMinutes(c)

	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "BlogPosting",
			headline: c.title,
			description: metaDescription(c.description),
			image: [`${SITE_URL}${post.cover}`],
			datePublished: post.date,
			dateModified: post.updated ?? post.date,
			inLanguage: inLanguage[lang],
			mainEntityOfPage: url,
			articleSection: categoryLabel(post.category, lang),
			author: { "@type": "Organization", name: "Keabelmet Expeditions", url: SITE_URL },
			publisher: { "@id": `${SITE_URL}/#organization` },
			abstract: plainText(c.answer),
			citation: post.sources.map((s) => ({
				"@type": s.kind === "thesis" ? "Thesis" : s.kind === "paper" ? "ScholarlyArticle" : "CreativeWork",
				name: s.title,
				author: s.authors,
				datePublished: s.year,
				publisher: s.publication,
				url: s.url,
			})),
		},
		{
			"@context": "https://schema.org",
			"@type": "FAQPage",
			mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
		},
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}${localizeHref("/", lang)}` },
				{ "@type": "ListItem", position: 2, name: t.blog, item: `${SITE_URL}${localizeHref("/blog", lang)}` },
				{ "@type": "ListItem", position: 3, name: c.title, item: url },
			],
		},
	]

	return (
		<main className="blog-article">
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
			<article>
				<header className="ba-header">
					<nav className="ba-crumbs" aria-label="breadcrumb">
						<Link href={localizeHref("/", locale)}>{t.home}</Link> <span>›</span>{" "}
						<Link href={localizeHref("/blog", locale)}>{t.blog}</Link> <span>›</span>{" "}
						<Link href={categoryPath(post.category, locale)}>{categoryLabel(post.category, lang)}</Link>
					</nav>
					<h1>{c.title}</h1>
					<p className="ba-meta">
						{t.by} · {formatDate(post.updated ?? post.date, lang)} · {minutes} {t.min}
					</p>
				</header>
				<div className="ba-cover">
					<Image src={post.cover} alt={c.coverAlt} fill priority sizes="(max-width: 1100px) 100vw, 1100px" style={{ objectFit: "cover" }} />
				</div>

				<div className="ba-body">
					<section className="ba-answer">
						<span>⚡ {t.answer}</span>
						<p><InlineText text={c.answer} locale={locale} /></p>
					</section>

					{c.blocks.map((b, i) => <Block key={i} b={b} locale={locale} lang={lang} />)}

					{exps.length > 0 && (
						<section className="ba-exps">
							<h2>{t.live}</h2>
							<div className="ba-exps-grid">
								{exps.map((e) => {
									const ei = e.i18n[lang] ?? e.i18n.es
									return (
										<Link key={e.slug} href={localizeHref(e.href, locale)} className="ba-exp">
											<div className="ba-exp-img"><Image src={e.image} alt={ei.title} fill sizes="(max-width: 640px) 100vw, 360px" style={{ objectFit: "cover" }} /></div>
											<div className="ba-exp-body">
												<strong>{ei.title}</strong>
												{e.fromMxn != null && <span className="ba-exp-price">{t.from} <Price amount={e.fromMxn} /></span>}
												<span className="ba-exp-cta">{t.see} →</span>
											</div>
										</Link>
									)
								})}
							</div>
						</section>
					)}

					{c.faq.length > 0 && (
						<section className="ba-faq">
							<h2>{t.faq}</h2>
							{c.faq.map((f, i) => (
								<details key={i}>
									<summary>{f.q}</summary>
									<p><InlineText text={f.a} locale={locale} /></p>
								</details>
							))}
						</section>
					)}

					{post.sources.length > 0 && (
						<section className="ba-sources" id="fuentes">
							<h2>{t.sources}</h2>
							<p className="ba-sources-note">{t.sourcesNote}</p>
							<ol>
								{post.sources.map((s) => (
									<li key={s.id} id={`fuente-${s.id}`}>
										{s.authors} ({s.year}). <em>{s.title}</em>. {s.publication}.{" "}
										<a href={s.url} target="_blank" rel="noopener noreferrer">{s.url.replace(/^https?:\/\//, "").slice(0, 60)}{s.url.replace(/^https?:\/\//, "").length > 60 ? "…" : ""}</a>
									</li>
								))}
							</ol>
						</section>
					)}

					{related.length > 0 && (
						<section className="ba-related">
							<h2>{t.related}</h2>
							<div className="ba-related-grid">
								{related.map((p) => (
									<Link key={p.id} href={postPath(p, locale)} className="ba-related-card">
										<div className="ba-related-img"><Image src={p.cover} alt={postContent(p, locale).coverAlt} fill sizes="(max-width: 640px) 100vw, 260px" style={{ objectFit: "cover" }} /></div>
										<span className="ba-related-cat">{categoryLabel(p.category, lang)}</span>
										<strong>{postContent(p, locale).title}</strong>
									</Link>
								))}
							</div>
						</section>
					)}

					<p className="ba-back"><Link href={localizeHref("/blog", locale)}>← {t.back}</Link></p>
				</div>
			</article>
		</main>
	)
}
