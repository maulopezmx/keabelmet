import type { MetadataRoute } from "next"
import { experiences } from "@/constants/experiences"
import { locales, defaultLocale, type Locale } from "@/lib/i18n"
import { getAllPosts, CATEGORY_META, blogIndexLangs, postUrls } from "@/lib/blog"

const baseUrl = "https://www.keabelmet.com"

const staticRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/sobre-nosotros", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/experiencias", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/que-hacer-en-la-paz", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/tarifas", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/arma-tu-reserva", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/galeria", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contacto", priority: 0.7, changeFrequency: "monthly" as const },
]

// Experience detail routes derived from the canonical constants.
const experienceRoutes = experiences.map((e) => ({
  path: e.href,
  priority: e.featuredOrder != null ? 0.9 : 0.8,
  changeFrequency: "monthly" as const,
}))

const routes = [...staticRoutes, ...experienceRoutes]

// Prefix / hreflang helpers derived from the i18n locale list so new
// languages (e.g. Catalan) are picked up automatically.
const prefixFor = (loc: Locale) => (loc === defaultLocale ? "" : `/${loc}`)
const hreflangFor = (loc: Locale) => (loc === "zh" ? "zh-CN" : loc)
const urlFor = (path: string, loc: Locale) => {
  const prefix = prefixFor(loc)
  return path === "/" ? `${baseUrl}${prefix || "/"}` : `${baseUrl}${prefix}${path}`
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []

  for (const route of routes) {
    const languages: Record<string, string> = {}
    for (const loc of locales) languages[hreflangFor(loc)] = urlFor(route.path, loc)
    languages["x-default"] = urlFor(route.path, defaultLocale)

    for (const loc of locales) {
      entries.push({
        url: urlFor(route.path, loc),
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages },
      })
    }
  }

  // Blog: es y en completos; fr, de, it y ca con los artículos ya traducidos.
  const blogLangs = blogIndexLangs()
  const blogIndexAlt: Record<string, string> = Object.fromEntries(blogLangs.map((l) => [l, `${baseUrl}${l === "es" ? "" : `/${l}`}/blog`]))
  blogIndexAlt["x-default"] = `${baseUrl}/blog`
  for (const l of blogLangs) {
    entries.push({ url: blogIndexAlt[l], lastModified: new Date(), changeFrequency: "weekly", priority: 0.8, alternates: { languages: blogIndexAlt } })
  }
  // Páginas de tema del blog (en cada idioma donde el tema tiene artículos propios)
  const posts = getAllPosts()
  for (const m of CATEGORY_META) {
    const inCat = posts.filter((p) => p.category === m.key)
    const langs = blogLangs.filter((l) => l === "es" || l === "en" || inCat.some((p) => !!p[l]))
    const languages: Record<string, string> = Object.fromEntries(langs.map((l) => [l, `${baseUrl}${l === "es" ? "" : `/${l}`}/blog/tema/${m.slug[l]}`]))
    languages["x-default"] = languages.es
    for (const l of langs) entries.push({ url: languages[l], lastModified: new Date(), changeFrequency: "weekly", priority: 0.7, alternates: { languages } })
  }
  for (const post of posts) {
    const urls = postUrls(post, baseUrl)
    const languages: Record<string, string> = { ...urls, "x-default": urls.es! }
    const lastModified = new Date(post.updated ?? post.date)
    for (const url of Object.values(urls)) entries.push({ url: url!, lastModified, changeFrequency: "monthly", priority: 0.7, alternates: { languages } })
  }

  return entries
}
