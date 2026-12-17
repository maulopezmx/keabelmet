import { NextResponse } from "next/server"
import { experiences } from "@/constants/experiences"
import { infoFacts, priceOptions, storyMarkdown } from "@/lib/geo-text"
import { seasonLabel } from "@/lib/expedition-seasons"

const SITE = "https://www.keabelmet.com"

export const dynamic = "force-static"

export async function GET() {
  const items = await Promise.all(
    experiences.map(async (e) => {
      const i = e.i18n.es
      const content = storyMarkdown(e.slug, "es")
      return {
        slug: e.slug,
        url: `${SITE}${e.href}`,
        category: e.category,
        title: i.title,
        description: i.description,
        badge: i.badge,
        durationLabel: i.durationLabel,
        capacityLabel: i.capacityLabel,
        highlights: i.highlights,
        days: e.days,
        difficulty: e.difficulty,
        capacity: e.capacity,
        priceFromMxn: e.fromMxn,
        prices: priceOptions(e.slug, "es"),
        season: seasonLabel(e.slug, "es"),
        facts: infoFacts(e.slug, "es"),
        image: `${SITE}${e.image}`,
        featuredOrder: e.featuredOrder ?? null,
        content,
      }
    }),
  )

  const data = {
    site: SITE,
    locale: "es",
    currency: "MXN",
    updatedAt: new Date().toISOString(),
    count: experiences.length,
    experiences: items,
  }

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
