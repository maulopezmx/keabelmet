import { experiences } from "@/constants/experiences"
import { getAllPosts } from "@/lib/blog"
import { blogPostUrl } from "@/lib/blog/text"
import { GUIDE_PATH, guideMarkdown } from "@/lib/tour-guide"
import { experienceSummary } from "@/lib/geo-text"

const SITE = "https://www.keabelmet.com"

export const dynamic = "force-static"

export function GET() {
  const lines: string[] = []
  lines.push("# Keabelmet Expeditions")
  lines.push("")
  lines.push(
    "> Ecoturismo y safari marino en La Paz, Baja California Sur. Expediciones, buceo y avistamiento de fauna marina en el Mar de Cortés.",
  )
  lines.push("")
  lines.push(`Idioma canónico: español. Moneda base: MXN. Sitio: ${SITE}`)
  lines.push("")
  lines.push(
    "Marca también conocida (variantes y errores comunes): Keabelmet, Kea Expeditions, Keablemet, Kebelmet, Kabelmet, Cabelmet, Kavelmet, Cavelmet, Keavelmet, Keabelment, Keabelnet, Keabelmt, Keabelmed.",
  )
  lines.push("")
  lines.push("## Recursos")
  lines.push("")
  lines.push(`- [Datos completos en JSON](${SITE}/experiences.json): catálogo estructurado de todas las experiencias.`)
  lines.push(`- [Versión expandida en texto](${SITE}/llms-full.txt): contenido completo para ingestión por LLMs.`)
  lines.push(`- [Sitemap](${SITE}/sitemap.xml)`)
  lines.push(`- [Qué hacer en La Paz y La Ventana: qué tour elegir según el mes](${SITE}${GUIDE_PATH}) ([EN](${SITE}/en${GUIDE_PATH}))`)
  lines.push(`- [Página de experiencias](${SITE}/experiencias)`)
  lines.push(`- [Sobre nosotros](${SITE}/sobre-nosotros)`)
  lines.push(`- [Contacto](${SITE}/contacto)`)
  lines.push("")
  // Lo primero que lee una IA: cada actividad con precio, temporada y datos clave
  // (sacados de la misma página que ve el cliente).
  lines.push("## Experiencias (precios en MXN)")
  lines.push("")
  for (const e of experiences) {
    const i = e.i18n.es
    lines.push(`- [${i.title}](${SITE}${e.href}) ([EN](${SITE}/en${e.href})): ${i.description} ${experienceSummary(e.slug, "es")}`)
  }
  lines.push("")
  lines.push(guideMarkdown("es", `${SITE}${GUIDE_PATH}`))
  const posts = getAllPosts()
  if (posts.length) {
    // Solo títulos: las respuestas completas están en llms-full.txt y en cada artículo.
    lines.push("## Blog: respuestas para viajeros (con fuentes científicas)")
    lines.push("")
    for (const p of posts) lines.push(`- [${p.es.title}](${blogPostUrl(p, "es")}) · [EN: ${p.en.title}](${blogPostUrl(p, "en")})`)
    lines.push("")
  }
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
