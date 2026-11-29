/**
 * Traducciones del blog (constants/blog/i18n/<idioma>/<id>.ts).
 *
 *   npx tsx scripts/blog-i18n.mts index   → regenera los index.ts de cada idioma
 *   npx tsx scripts/blog-i18n.mts check   → valida cada traducción contra la versión en inglés
 *
 * La validación revisa que cada traducción tenga la misma estructura que el
 * inglés (tipos de bloque, filas de tablas, número de FAQ), las mismas citas
 * [^n] en cada bloque, los mismos enlaces e imágenes, y que los slugs no se
 * repitan entre artículos ni idiomas.
 */
import fs from "node:fs"
import path from "node:path"

const LANGS = ["fr", "de", "it", "ca"] as const
const ROOT = path.resolve("constants/blog/i18n")
const mode = process.argv[2]

function camel(id: string): string {
	return id.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
}

function files(lang: string): string[] {
	const dir = path.join(ROOT, lang)
	return fs.readdirSync(dir).filter((f) => f.endsWith(".ts") && f !== "index.ts").sort()
}

if (mode === "index") {
	for (const lang of LANGS) {
		const ids = files(lang).map((f) => f.replace(/\.ts$/, ""))
		const lines = [
			`import type { BlogPostContent } from "@/lib/blog/types"`,
			...ids.map((id) => `import { ${camel(id)} } from "./${id}"`),
			"",
			"/** Generado con `npx tsx scripts/blog-i18n.mts index`. */",
			`export const ${lang}: Record<string, BlogPostContent> = {`,
			...ids.map((id) => `\t"${id}": ${camel(id)},`),
			"}",
			"",
		]
		fs.writeFileSync(path.join(ROOT, lang, "index.ts"), lines.join("\n"))
		console.log(lang, ids.length)
	}
} else if (mode === "check") {
	const { blogPosts } = await import("../constants/blog/index.ts")
	const cites = (s: string) => (s.match(/\[\^\d+\]/g) ?? []).sort().join(",")
	const links = (s: string) => (s.match(/\]\(([^)\s]+)\)/g) ?? []).map((m) => m.slice(2, -1)).sort().join(",")
	const blockText = (b: any): string => [b.text ?? "", ...(b.items ?? []), ...(b.rows ?? []).flat(), ...(b.head ?? []), b.caption ?? "", b.alt ?? ""].join(" ")
	const slugs = new Map<string, string>()
	let errors = 0
	const err = (m: string) => { errors++; console.log("✗", m) }
	for (const p of blogPosts) for (const l of ["es", "en", ...LANGS] as const) {
		const c = (p as any)[l]
		if (!c) continue
		const prev = slugs.get(c.slug)
		if (prev && prev !== p.id) err(`slug repetido "${c.slug}" (${prev} y ${p.id})`)
		slugs.set(c.slug, p.id)
	}
	let n = 0
	for (const lang of LANGS) {
		for (const f of files(lang)) {
			const id = f.replace(/\.ts$/, "")
			const post = blogPosts.find((p: any) => p.id === id)
			if (!post) { err(`${lang}/${f}: no existe el artículo "${id}"`); continue }
			const t = (post as any)[lang]
			if (!t) { err(`${lang}/${id}: falta en index.ts (corre "index")`); continue }
			const en = post.en
			n++
			const where = `${lang}/${id}`
			if (t.blocks.length !== en.blocks.length) err(`${where}: ${t.blocks.length} bloques, en tiene ${en.blocks.length}`)
			en.blocks.forEach((b: any, i: number) => {
				const tb: any = t.blocks[i]
				if (!tb) return
				if (tb.type !== b.type) return err(`${where} bloque ${i}: ${tb.type} ≠ ${b.type}`)
				if (cites(blockText(tb)) !== cites(blockText(b))) err(`${where} bloque ${i} (${b.type}): citas ${cites(blockText(tb))} ≠ ${cites(blockText(b))}`)
				if (links(blockText(tb)) !== links(blockText(b))) err(`${where} bloque ${i} (${b.type}): enlaces distintos\n    ${links(blockText(tb))}\n    ${links(blockText(b))}`)
				if (b.items && tb.items?.length !== b.items.length) err(`${where} bloque ${i}: ${tb.items?.length} elementos ≠ ${b.items.length}`)
				if (b.rows && (tb.rows?.length !== b.rows.length || tb.rows.some((r: string[], j: number) => r.length !== b.rows[j].length))) err(`${where} bloque ${i}: tabla de otro tamaño`)
				if (b.src && tb.src !== b.src) err(`${where} bloque ${i}: imagen ${tb.src} ≠ ${b.src}`)
			})
			if (cites(t.answer) !== cites(en.answer)) err(`${where} answer: citas ${cites(t.answer)} ≠ ${cites(en.answer)}`)
			if (links(t.answer) !== links(en.answer)) err(`${where} answer: enlaces distintos`)
			if (t.faq.length !== en.faq.length) err(`${where}: ${t.faq.length} FAQ, en tiene ${en.faq.length}`)
			en.faq.forEach((q: any, i: number) => {
				const tq = t.faq[i]
				if (tq && cites(tq.a) !== cites(q.a)) err(`${where} FAQ ${i}: citas ${cites(tq.a)} ≠ ${cites(q.a)}`)
				if (tq && links(tq.a) !== links(q.a)) err(`${where} FAQ ${i}: enlaces distintos`)
			})
			for (const k of ["slug", "title", "description", "excerpt", "coverAlt", "answer"]) if (!t[k]) err(`${where}: falta ${k}`)
			if (!/^[a-z0-9-]+$/.test(t.slug)) err(`${where}: slug inválido "${t.slug}"`)
		}
	}
	console.log(`${n} traducciones revisadas, ${errors} errores`)
	if (errors) process.exit(1)
} else {
	console.log("uso: npx tsx scripts/blog-i18n.mts index|check")
}
