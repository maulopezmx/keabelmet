import type { Locale } from "@/lib/i18n"
import { getStoryPage } from "@/constants/story-pages"
import { seasonLabel } from "@/lib/expedition-seasons"
import type { Block } from "@/components/StoryPage"

/**
 * Texto para buscadores con IA (llms.txt, llms-full.txt, experiences.json),
 * sacado de las MISMAS páginas que ve el cliente: precios de las tarjetas,
 * "Información importante", preguntas frecuentes… Así la web, las IAs y el bot
 * dicen siempre lo mismo y nada se queda viejo.
 */

const fmtMxn = (n: number) => `$${n.toLocaleString("en-US")} MXN`

/** Opciones de precio de la página: "Compartido: $2,300 MXN / persona". */
export function priceOptions(slug: string, locale: Locale = "es"): { name: string; price: string; amountMxn?: number; note?: string }[] {
	const story = getStoryPage(slug, locale)
	const out: { name: string; price: string; amountMxn?: number; note?: string }[] = []
	for (const b of story?.blocks ?? []) {
		if (b.type !== "pricing") continue
		for (const c of b.cards) {
			const price = typeof c.amountMxn === "number" ? fmtMxn(c.amountMxn) : c.amountText ?? ""
			if (!price) continue
			out.push({ name: c.name, price, amountMxn: c.amountMxn, note: c.amountNote })
		}
	}
	return out
}

/** Datos de "Información importante" de la página (etiqueta → valor). */
export function infoFacts(slug: string, locale: Locale = "es"): { label: string; value: string }[] {
	const story = getStoryPage(slug, locale)
	return (story?.blocks ?? []).flatMap((b) => (b.type === "info" ? b.items : []))
}

/** Resumen de una línea para llms.txt: precios, temporada y datos clave. */
export function experienceSummary(slug: string, locale: Locale = "es"): string {
	const prices = priceOptions(slug, locale)
		.map((p) => `${p.name}: ${p.price}${p.note ? ` ${p.note}` : ""}`)
		.join("; ")
	const parts: string[] = []
	if (prices) parts.push(`Precio: ${prices}.`)
	parts.push(`Temporada: ${seasonLabel(slug, locale)}.`)
	const wanted = /^(duración|duración total|horario|horarios|horario de salida|punto de encuentro|ubicación|niños|edad mínima|transporte)$/i
	for (const f of infoFacts(slug, locale)) if (wanted.test(f.label)) parts.push(`${f.label}: ${f.value}`)
	return parts.join(" ")
}

const text = (p: string | { lead: string } | { accent: string }) => (typeof p === "string" ? p : "lead" in p ? p.lead : p.accent)

/** Página completa en Markdown (sin fotos ni botones). */
export function storyMarkdown(slug: string, locale: Locale = "es"): string {
	const story = getStoryPage(slug, locale)
	if (!story) return ""
	const out: string[] = []
	const h = (t?: string) => t && out.push(`#### ${t}`, "")
	const push = (...lines: string[]) => out.push(...lines.filter(Boolean), "")
	for (const b of story.blocks as Block[]) {
		switch (b.type) {
			case "quickfacts":
				push(...b.items.map((i) => `- ${i.label}: ${i.value}`))
				break
			case "prose":
				h(b.heading ?? b.kicker)
				push(...b.paragraphs.map(text))
				break
			case "callout":
				h(b.heading)
				push(...b.paragraphs)
				break
			case "timeline":
				h(b.title ?? b.kicker)
				for (const i of b.items) push(`- ${i.time ? `${i.time} · ` : ""}${i.title}: ${i.paragraphs.join(" ")}`)
				if (b.note) push(b.note)
				break
			case "seasons":
				h(b.title ?? b.kicker)
				if (b.intro) push(b.intro)
				push(...b.items.map((i) => `- ${i.name}: ${i.text}`))
				break
			case "fauna":
				h(b.title ?? b.kicker)
				push(...b.tiers.map((t) => `- ${t.label}: ${t.species.join(", ")}`))
				if (b.note) push(b.note)
				break
			case "mediaSplit":
				h(b.title)
				push(...b.paragraphs)
				break
			case "encounters":
				h(b.title ?? b.kicker)
				if (b.intro) push(b.intro)
				push(...b.items.map((i) => `- ${i.title}: ${i.text}`))
				break
			case "checklist":
				h(b.title ?? b.kicker)
				push(`${b.good.title}`, ...b.good.items.map((i) => `- ${i}`))
				push(`${b.bad.title}`, ...b.bad.items.map((i) => `- ${i}`))
				break
			case "details":
				h(b.title ?? b.kicker)
				push(...b.items.map((i) => `- ${i.title}: ${i.text}`))
				break
			case "groups":
				h(b.title ?? b.kicker)
				for (const g of b.groups) push(`${g.name}:`, ...g.items.map((i) => `- ${i}`))
				break
			case "info":
				h(b.title ?? b.kicker)
				push(...b.items.map((i) => `- ${i.label}: ${i.value}`))
				break
			case "pricing":
				h(b.title ?? b.kicker)
				if (b.notice) push(b.notice)
				for (const c of b.cards) {
					const price = typeof c.amountMxn === "number" ? fmtMxn(c.amountMxn) : c.amountText ?? ""
					push(`- ${c.name}: ${price}${c.amountNote ? ` ${c.amountNote}` : ""}${c.desc ? `. ${c.desc}` : ""}${c.items?.length ? ` Incluye: ${c.items.join("; ")}.` : ""}`)
				}
				if (b.note) push(b.note)
				break
			case "policies":
				h(b.title ?? b.kicker)
				for (const i of b.items) push(`- ${i.title}: ${i.paragraphs.join(" ")}`)
				break
			case "faq":
				h(b.title ?? b.kicker)
				for (const i of b.items) push(`- ${i.q} ${i.a.join(" ")}`)
				break
			case "closing":
				h(b.heading)
				push(...b.paragraphs.map(text))
				break
			default:
				break
		}
	}
	return out.join("\n").replace(/\n{3,}/g, "\n\n").trim()
}
