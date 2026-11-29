import type { BlogExtraLocale, BlogPostContent } from "@/lib/blog/types"
import { fr } from "./fr"
import { de } from "./de"
import { it } from "./it"
import { ca } from "./ca"

/**
 * Traducciones del blog por idioma, indexadas por id del artículo. Se traducen
 * del inglés manteniendo la misma estructura de bloques, citas [^n], FAQ y
 * enlaces internos (el renderer los lleva a la versión de cada idioma).
 */
export const blogTranslations: Record<BlogExtraLocale, Record<string, BlogPostContent>> = { fr, de, it, ca }
