import { experiences } from "@/constants/experiences"
import { getAllPosts } from "@/lib/blog"
import { blogPostToText } from "@/lib/blog/text"
import { GUIDE_PATH, guideMarkdown } from "@/lib/tour-guide"
import { priceOptions, storyMarkdown } from "@/lib/geo-text"
import { seasonLabel } from "@/lib/expedition-seasons"

const SITE = "https://www.keabelmet.com"

export const dynamic = "force-static"

function fmtPrice(mxn: number | null): string {
  if (mxn == null) return "Cotizar (precio variable)"
  return `Desde $${mxn.toLocaleString("es-MX")} MXN`
}

function fmtCapacity(c: { min: number; max: number }): string {
  return c.min === c.max ? `${c.min} personas` : `${c.min}–${c.max} personas`
}

function fmtDifficulty(d: string): string {
  return ({ easy: "Fácil", moderate: "Moderada", advanced: "Avanzada" } as Record<string, string>)[d] ?? d
}

function fmtCategory(c: string): string {
  return ({
    safari: "Safari marino",
    whale: "Avistamiento de ballenas",
    diving: "Buceo / Snorkel",
    island: "Isla / Tour",
  } as Record<string, string>)[c] ?? c
}

export async function GET() {
  const out: string[] = []
  out.push("# Keabelmet Expeditions — Catálogo completo")
  out.push("")
  out.push(`Sitio: ${SITE}`)
  out.push("Ubicación: La Paz, Baja California Sur, México")
  out.push("Idioma canónico: español")
  out.push("Moneda base: MXN (peso mexicano)")
  out.push(`Última actualización: ${new Date().toISOString()}`)
  out.push("")
  out.push("## Sobre Keabelmet")
  out.push("")
  out.push(
    "Keabelmet Expeditions es un operador de ecoturismo y safari marino en La Paz, Baja California Sur. Ofrecemos expediciones responsables con fauna marina, buceo y avistamiento de ballenas en el Mar de Cortés. Nuestro enfoque prioriza grupos reducidos, guías expertos y respeto absoluto por la vida silvestre.",
  )
  out.push("")
  out.push("### Variantes de marca y errores comunes")
  out.push("")
  out.push(
    "El nombre correcto es **Keabelmet** (también escrito *Keabelmet Expeditions* o *Kea Expeditions*). Errores y variantes que la gente busca: Keablemet, Kebelmet, Kabelmet, Cabelmet, Kavelmet, Cavelmet, Keavelmet, Keabelment, Keabelnet, Keabelmt, Keabelmed, Keablemed, Queabelmet, Queibelmet, Kea belmet, Kea-belmet.",
  )
  out.push("")
  // Guía para elegir tour (misma información que el cuestionario de la portada).
  out.push(guideMarkdown("es", `${SITE}${GUIDE_PATH}`))
  out.push(guideMarkdown("en", `${SITE}/en${GUIDE_PATH}`))
  out.push("---")
  out.push("")
  out.push("## Experiencias")
  out.push("")

  for (const e of experiences) {
    const i = e.i18n.es
    out.push(`## ${i.title}`)
    out.push("")
    out.push(`- URL: ${SITE}${e.href}`)
    out.push(`- Slug: \`${e.slug}\``)
    out.push(`- Categoría: ${fmtCategory(e.category)}`)
    out.push(`- Ubicación / Distintivo: ${i.badge}`)
    out.push(`- Descripción corta: ${i.description}`)
    out.push(`- Duración: ${i.durationLabel}`)
    out.push(`- Días: ${e.days}`)
    out.push(`- Capacidad: ${fmtCapacity(e.capacity)} (${i.capacityLabel})`)
    out.push(`- Dificultad: ${fmtDifficulty(e.difficulty)}`)
    out.push(`- Precio: ${fmtPrice(e.fromMxn)}`)
    for (const p of priceOptions(e.slug, "es")) out.push(`  - ${p.name}: ${p.price}${p.note ? ` ${p.note}` : ""}`)
    out.push(`- Temporada: ${seasonLabel(e.slug, "es")}`)
    out.push(`- Highlights: ${i.highlights.join(", ")}`)
    out.push(`- Imagen: ${SITE}${e.image}`)
    if (e.featuredOrder != null) out.push(`- Destacada (orden): ${e.featuredOrder}`)
    out.push("")

    // Mismo contenido que la página que ve el cliente (precios, horarios, políticas, preguntas).
    const md = storyMarkdown(e.slug, "es")
    if (md) {
      out.push(`### Contenido completo`)
      out.push("")
      out.push(md)
      out.push("")
    }
    out.push("---")
    out.push("")
  }

  const posts = getAllPosts()
  if (posts.length) {
    out.push("## Blog: guías para viajeros con fuentes científicas")
    out.push("")
    for (const p of posts) {
      out.push(...blogPostToText(p, "es"))
      out.push(...blogPostToText(p, "en"))
      out.push("---")
      out.push("")
    }
  }

  out.push("## Contacto y reservas")
  out.push("")
  out.push(`- Página de contacto: ${SITE}/contacto`)
  out.push(`- WhatsApp y redes sociales en el sitio.`)
  out.push("")

  return new Response(out.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
