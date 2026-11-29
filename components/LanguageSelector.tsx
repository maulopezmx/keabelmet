"use client"

import { useState, useRef, useEffect, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { locales, type Locale, pathnameForLocale } from "@/lib/i18n"

const svgProps = { viewBox: "0 0 27 18", width: 18, height: 12, style: { display: "inline-block", borderRadius: 2, verticalAlign: "-1px", flex: "none" }, "aria-hidden": true } as const

const senyera = (
  <svg {...svgProps}>
    <rect width="27" height="18" fill="#FCDD09" />
    <rect y="2" width="27" height="2" fill="#DA121A" />
    <rect y="6" width="27" height="2" fill="#DA121A" />
    <rect y="10" width="27" height="2" fill="#DA121A" />
    <rect y="14" width="27" height="2" fill="#DA121A" />
  </svg>
)

/**
 * Banderas dibujadas para las computadoras que no tienen banderas emoji
 * (Windows muestra las letras "MX", "US"…). Donde sí hay emoji (teléfonos,
 * Mac) se sigue usando el emoji.
 */
const svgFlags: Record<string, ReactNode> = {
  es: (
    <svg {...svgProps}>
      <rect width="9" height="18" fill="#006847" />
      <rect x="9" width="9" height="18" fill="#fff" />
      <rect x="18" width="9" height="18" fill="#CE1126" />
      <circle cx="13.5" cy="9" r="2.2" fill="#8C5A2B" />
    </svg>
  ),
  en: (
    <svg {...svgProps}>
      <rect width="27" height="18" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 18) / 13} width="27" height={18 / 13} fill="#B22234" />
      ))}
      <rect width="11.5" height={(18 / 13) * 7} fill="#3C3B6E" />
    </svg>
  ),
  fr: (
    <svg {...svgProps}>
      <rect width="9" height="18" fill="#0055A4" />
      <rect x="9" width="9" height="18" fill="#fff" />
      <rect x="18" width="9" height="18" fill="#EF4135" />
    </svg>
  ),
  zh: (
    <svg {...svgProps}>
      <rect width="27" height="18" fill="#DE2910" />
      <polygon points="4.5,1.8 5.3,4.2 7.8,4.2 5.8,5.7 6.6,8.1 4.5,6.6 2.4,8.1 3.2,5.7 1.2,4.2 3.7,4.2" fill="#FFDE00" />
      <circle cx="9" cy="1.8" r="0.7" fill="#FFDE00" />
      <circle cx="10.8" cy="3.6" r="0.7" fill="#FFDE00" />
      <circle cx="10.8" cy="6.3" r="0.7" fill="#FFDE00" />
      <circle cx="9" cy="8.1" r="0.7" fill="#FFDE00" />
    </svg>
  ),
  ca: senyera,
  de: (
    <svg {...svgProps}>
      <rect width="27" height="6" fill="#000" />
      <rect y="6" width="27" height="6" fill="#DD0000" />
      <rect y="12" width="27" height="6" fill="#FFCE00" />
    </svg>
  ),
  it: (
    <svg {...svgProps}>
      <rect width="9" height="18" fill="#009246" />
      <rect x="9" width="9" height="18" fill="#fff" />
      <rect x="18" width="9" height="18" fill="#CE2B37" />
    </svg>
  ),
}

/** true si el dispositivo dibuja banderas emoji en color (en Windows salen letras grises). */
function supportsFlagEmoji(): boolean {
  try {
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 24
    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return true
    ctx.textBaseline = "top"
    ctx.font = "20px sans-serif"
    ctx.fillStyle = "#000"
    ctx.fillText("\u{1F1EB}\u{1F1F7}", 0, 0)
    const d = ctx.getImageData(0, 0, 24, 24).data
    for (let i = 0; i < d.length; i += 4) {
      const [r, g, b, a] = [d[i], d[i + 1], d[i + 2], d[i + 3]]
      if (a > 0 && Math.max(r, g, b) - Math.min(r, g, b) > 40) return true
    }
    return false
  } catch {
    return true
  }
}

const localeLabels: Record<Locale, { label: string; name: string; flag: ReactNode }> = {
  es: { label: "ES", name: "Español", flag: "\u{1F1F2}\u{1F1FD}" },
  en: { label: "EN", name: "English", flag: "\u{1F1FA}\u{1F1F8}" },
  fr: { label: "FR", name: "Français", flag: "\u{1F1EB}\u{1F1F7}" },
  zh: { label: "ZH", name: "中文", flag: "\u{1F1E8}\u{1F1F3}" },
  ca: { label: "CA", name: "Català", flag: senyera },
  de: { label: "DE", name: "Deutsch", flag: "\u{1F1E9}\u{1F1EA}" },
  it: { label: "IT", name: "Italiano", flag: "\u{1F1EE}\u{1F1F9}" },
}

export default function LanguageSelector({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()
  // Se decide en el navegador: el servidor manda el emoji y, si el dispositivo no lo dibuja, se cambia a la bandera dibujada.
  const [svg, setSvg] = useState(false)
  useEffect(() => setSvg(!supportsFlagEmoji()), [])
  const flagOf = (loc: Locale) => (svg ? svgFlags[loc] : localeLabels[loc].flag)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSelect = (targetLocale: Locale) => {
    setOpen(false)
    if (targetLocale === locale) return
    const newPath = pathnameForLocale(pathname, targetLocale)
    // Conserva el query y el ancla (p. ej. /deal?d=<token>), que antes se perdían.
    const extra = typeof window !== "undefined" ? window.location.search + window.location.hash : ""
    router.push(newPath + extra)
  }

  const current = localeLabels[locale]

  return (
    <div ref={ref} className={`switcher${open ? " open" : ""}`}>
      <button className="switcher-btn" onClick={() => setOpen(!open)} aria-label="Elegir idioma">
        <span style={{ whiteSpace: "nowrap" }}>{flagOf(locale)} {current.label}</span>
        <svg viewBox="0 0 10 6" fill="none"><path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
      </button>
      <div className="switcher-menu">
        {locales.map((loc) => {
          const item = localeLabels[loc]
          return (
            <button
              key={loc}
              className={loc === locale ? "active" : undefined}
              onClick={() => handleSelect(loc)}
            >
              {flagOf(loc)} {item.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}
