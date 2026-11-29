import Link from "next/link"
import type { ReactNode } from "react"
import type { Locale } from "@/lib/i18n"
import { localizeHref, findPostBySlug, findCategoryBySlug, postPath, categoryPath } from "@/lib/blog"

/**
 * Enlaces internos del blog: /blog/<slug> y /blog/tema/<slug> se llevan a la
 * versión del artículo o tema en el idioma de la página (sin redirecciones).
 */
function internalHref(href: string, locale: Locale): string {
	const [path, hash = ""] = href.split("#")
	const tema = path.match(/^\/blog\/tema\/([^/?]+)$/)
	if (tema) {
		const found = findCategoryBySlug(tema[1])
		if (found) return categoryPath(found.meta.key, locale) + (hash ? `#${hash}` : "")
	}
	const post = path.match(/^\/blog\/([^/?]+)$/)
	if (post) {
		const found = findPostBySlug(post[1])
		if (found) return postPath(found.post, locale) + (hash ? `#${hash}` : "")
	}
	return localizeHref(href, locale)
}

const TOKEN = /(\*\*[^*]+\*\*)|(\[\^\d+\])|(\[[^\]]+\]\([^)\s]+\))|(\*[^*\s][^*]*?\*)/g

/** Renderiza **negritas**, *cursivas*, [enlaces](ruta) y citas [^n] de un texto del blog. */
export default function InlineText({ text, locale }: { text: string; locale: Locale }) {
	const out: ReactNode[] = []
	let last = 0
	let i = 0
	for (const m of text.matchAll(TOKEN)) {
		const idx = m.index ?? 0
		if (idx > last) out.push(text.slice(last, idx))
		const tok = m[0]
		if (m[1]) {
			out.push(<strong key={i++}>{tok.slice(2, -2)}</strong>)
		} else if (m[2]) {
			const n = tok.slice(2, -1)
			out.push(
				<sup key={i++} className="blog-cite">
					<a href={`#fuente-${n}`} aria-label={`Fuente ${n}`}>[{n}]</a>
				</sup>,
			)
		} else if (m[3]) {
			const label = tok.slice(1, tok.indexOf("]("))
			const href = tok.slice(tok.indexOf("](") + 2, -1)
			if (href.startsWith("/")) {
				out.push(<Link key={i++} href={internalHref(href, locale)}>{label}</Link>)
			} else {
				out.push(<a key={i++} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)
			}
		} else if (m[4]) {
			out.push(<em key={i++}>{tok.slice(1, -1)}</em>)
		}
		last = idx + tok.length
	}
	if (last < text.length) out.push(text.slice(last))
	return <>{out}</>
}
