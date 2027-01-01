import Link from "next/link"
import { Fragment, type ReactNode } from "react"
import type { Locale } from "@/lib/i18n"
import { defaultLocale } from "@/lib/i18n"
import { Price } from "@/contexts/CurrencyContext"
import PhotoCarousel from "@/components/PhotoCarousel"
import HeroVideo from "@/components/HeroVideo"
import MeetingPointMap from "@/components/MeetingPointMap"
import { EXPEDITION_MAP } from "@/lib/expedition-map"
import { WHATSAPP_NUMBER } from "@/config/whatsapp"
import PayButton from "@/components/PayButton"
import { smallGroupRule } from "@/lib/group-pricing"
import StickyBookBar from "@/components/StickyBookBar"
import { faunaSeasons, faunaNames, monthsShort, faunaLegend, type FaunaIcon } from "@/lib/fauna-calendar"

function wa(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

const faunaIcons: Record<FaunaIcon, ReactNode> = {
  manta: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6c-3.5 0-7.5 2.5-10 7 3-.5 6 0 8 2l2 5 2-5c2-2 5-2.5 8-2-2.5-4.5-6.5-7-10-7z" /></svg>
  ),
  whale: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12c0-3 2.5-6 6.5-6 5 0 6.5 4 11 3.5-1 3-3.5 5-7 5-1 2-3 3.5-5.5 3.5.5-1.5.5-3 0-4.5C5 12.5 3.5 12 3 12z" /><circle cx="8.5" cy="10.5" r="0.5" fill="currentColor" /></svg>
  ),
  fin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17c4 0 6-1 8-4s4-6 10-6c-1 6-5 12-13 12-2 0-4-.5-5-2z" /></svg>
  ),
  shark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 13c3-4.5 7-7 11-7 4 0 6.5 2.5 7 6-1 3-4 5-8 5-4 0-7-1.5-10-4z" /><path d="M11 6.5L13 3l1.5 3.2" /><circle cx="9" cy="11" r="0.4" fill="currentColor" /></svg>
  ),
  seal: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 18c1-5 4-9 8-9 3 0 5 2 5 5 2 0 3 1.5 3 4" /><path d="M12 9c0-1.5 1-3 3-3" /><circle cx="15" cy="8" r="0.5" fill="currentColor" /></svg>
  ),
}

const payLabel: Record<string, string> = { es: "Pagar ahora", en: "Pay now", fr: "Payer maintenant", zh: "立即支付", ca: "Paga ara", de: "Jetzt bezahlen", it: "Paga ora" }
// Foto destacada para el modal de pago (si no, se usa la del hero).
const modalImageBySlug: Record<string, string> = {
  "safari-la-ventana": "/images/especies/orcalaventana.jpeg",
}
/** Precio según el grupo (lib/group-pricing): "3 o más personas" / "1 o 2 personas" / "por persona". */
const groupLabels: Record<string, { big: string; small: string; per: string }> = {
  es: { big: "{min} o más personas", small: "1 o 2 personas", per: "por persona" },
  en: { big: "{min} or more people", small: "1 or 2 people", per: "per person" },
  fr: { big: "{min} personnes ou plus", small: "1 ou 2 personnes", per: "par personne" },
  zh: { big: "{min}人及以上", small: "1或2人", per: "每人" },
  ca: { big: "{min} o més persones", small: "1 o 2 persones", per: "per persona" },
  de: { big: "Ab {min} Personen", small: "1 oder 2 Personen", per: "pro Person" },
  it: { big: "{min} o più persone", small: "1 o 2 persone", per: "a persona" },
}

const waAskLabel: Record<string, string> = { es: "¿Dudas? Escríbenos", en: "Questions? Message us", fr: "Des questions ? Écrivez-nous", zh: "有疑问?联系我们", ca: "Dubtes? Escriu-nos", de: "Fragen? Schreib uns", it: "Domande? Scrivici" }

/** Imagen o video real; si no hay `src`, muestra un placeholder intencional
 *  con ícono y la descripción del shot ideal (guía para el fotógrafo). */
export interface Media {
  src?: string
  video?: string
  alt?: string
  /** Texto del placeholder: describe la foto/video que irá aquí. */
  suggest?: string
  /** Etiqueta pequeña sobre la imagen real. */
  caption?: string
  /** Encuadre de la foto (object-position), p. ej. "50% 90%" para mostrar más la parte de abajo. */
  position?: string
}

function MediaSlot({ media, className = "" }: { media: Media; className?: string }) {
  const isVideo = !!media.video
  const hasReal = !!(media.src || media.video)
  return (
    <div className={`media${!hasReal ? " has-ph" : ""} ${className}`.trim()}>
      {media.video ? (
        <video src={media.video} autoPlay muted loop playsInline poster={media.src} />
      ) : media.src ? (
        <img src={media.src} alt={media.alt ?? ""} loading="lazy" decoding="async" style={media.position ? { objectPosition: media.position } : undefined} />
      ) : (
        <div className="media-ph">
          <span className="ph-ic">
            {isVideo ? (
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L19 6h0a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><circle cx="12" cy="12.5" r="3.5" /></svg>
            )}
          </span>
          <span className="ph-kind">{isVideo ? "Video sugerido" : "Foto sugerida"}</span>
          {media.suggest && <span className="ph-cap">{media.suggest}</span>}
        </div>
      )}
      {hasReal && media.caption && <div className="media-cap">{media.caption}</div>}
    </div>
  )
}

export interface StoryHero {
  image: string
  imageMobile?: string
  heroVideo?: string
  /** Versión vertical del video de portada para celular (con heroVideo). */
  heroVideoMobile?: string
  /** Para la ficha de video en Google (VideoObject): fecha ISO de publicación y duración ISO 8601 (p. ej. PT22S). */
  heroVideoUploaded?: string
  heroVideoDuration?: string
  /** Portada de mensaje corto (título grande, línea de confianza, botón con precio). Se activa sola con `slides`. */
  cinematic?: boolean
  /** Fotos que se suceden en la portada con zoom lento (efecto de video con fotos reales). La primera es `image`. */
  slides?: { src: string; srcMobile?: string }[]
  /** Muestra el precio "desde" de la tarjeta de precios dentro del botón principal. */
  ctaShowPrice?: boolean
  /** Línea corta bajo los botones (p. ej. la temporada). */
  note?: string
  alt: string
  kicker: string
  title: string
  text: string
  meta?: string
  primaryLabel: string
  primaryWa: string
  secondaryLabel?: string
  secondaryHref?: string
}

export type Block =
  | { type: "quickfacts"; items: { value: string; label: string }[] }
  | { type: "prose"; id?: string; kicker?: string; heading?: string; paragraphs: (string | { lead: string })[]; ink2?: boolean }
  | { type: "callout"; heading: string; paragraphs: string[]; ink2?: boolean; /** Foto de fondo detrás del recuadro. */ bg?: Media; /** En celular, la foto va completa arriba del texto en vez de quedar tapada. */ photoTop?: boolean }
  | { type: "timeline"; id?: string; kicker?: string; title?: string; note?: string; ink2?: boolean; items: { time?: string; title: string; paragraphs: string[]; media?: Media }[] }
  | { type: "seasons"; kicker?: string; title?: string; intro?: string; ink2?: boolean; items: { name: string; text: string }[] }
  | { type: "faunaCalendar"; kicker?: string; title?: string; intro?: string; ink2?: boolean }
  | { type: "fauna"; kicker?: string; title?: string; note?: string; ink2?: boolean; tiers: { label: string; warn?: boolean; species: string[] }[] }
  | { type: "mediaBanner"; media: Media; quote?: string; sub?: string; align?: "bottom"; /** Texto más chico para que se vea la foto (md: un poco; sm: bastante). */ size?: "sm" | "md" }
  /** Galería deslizable de fotos a lo ancho; el texto va arriba, fuera de las fotos. */
  | { type: "carousel"; ink2?: boolean; kicker?: string; quote?: string; items: { src: string; alt: string; caption?: string }[] }
  | { type: "mediaSplit"; media: Media; /** Foto vertical: se muestra completa, más alta. */ portrait?: boolean; reverse?: boolean; ink2?: boolean; kicker?: string; title: string; paragraphs: string[] }
  | { type: "video"; ink2?: boolean; kicker?: string; title?: string; media: Media }
  | { type: "gallery"; ink2?: boolean; kicker?: string; title?: string; cols?: 3 | 4; /** Fotos verticales (3:4); en celular van de dos en dos. */ portrait?: boolean; items: Media[] }
  | { type: "encounters"; kicker?: string; title?: string; intro?: string; ink2?: boolean; items: { title: string; text: string; media: Media }[] }
  | { type: "checklist"; kicker?: string; title?: string; ink2?: boolean; /** media: foto opcional arriba de cada recuadro. */ good: { title: string; items: string[]; media?: Media }; bad: { title: string; items: string[]; media?: Media } }
  | { type: "details"; kicker?: string; title?: string; ink2?: boolean; items: { title: string; text: string }[] }
  | { type: "groups"; kicker?: string; title?: string; ink2?: boolean; groups: { name: string; items: string[] }[] }
  | { type: "info"; kicker?: string; title?: string; ink2?: boolean; items: { label: string; value: string }[] }
  | {
      type: "pricing"
      id?: string
      kicker?: string
      title?: string
      ink2?: boolean
      note?: string
      /** Aviso destacado arriba de las tarjetas (p. ej. "transporte no incluido"). */
      notice?: string
      cards: {
        name: string
        amountMxn?: number
        amountText?: string
        amountNote?: string
        /** Cupo de la embarcación en precios por embarcación (si difiere del máximo de la temporada). */
        maxPeople?: number
        desc?: string
        sub?: string
        items?: string[]
        waText: string
        ctaLabel: string
        featured?: boolean
        featuredTag?: string
      }[]
    }
  | { type: "policies"; kicker?: string; title?: string; ink2?: boolean; items: { title: string; paragraphs: string[] }[] }
  | { type: "faq"; kicker?: string; title?: string; ink2?: boolean; items: { q: string; a: string[] }[] }
  | { type: "closing"; ink2?: boolean; heading: string; paragraphs: (string | { accent: string })[] }
  | { type: "finalCta"; image: string; alt: string; title: string; text: string; primaryLabel: string; primaryWa: string; secondaryLabel?: string; secondaryHref?: string; /** Texto más chico y abajo, para que se vea la foto. */ compact?: boolean }

export interface StoryPageData {
  breadcrumb: string
  hero: StoryHero
  blocks: Block[]
}

const crumbLabels: Record<string, [string, string]> = {
  es: ["Inicio", "Expediciones"],
  en: ["Home", "Expeditions"],
  fr: ["Accueil", "Expéditions"],
  zh: ["首页", "探险项目"],
  ca: ["Inici", "Expedicions"],
  de: ["Startseite", "Expeditionen"],
  it: ["Home", "Spedizioni"],
}

export default function StoryPage({ data, locale = defaultLocale, slug }: { data: StoryPageData; locale?: Locale; slug: string }) {
  const lh = (path: string) => (locale === defaultLocale ? path : `/${locale}${path}`)
  const h = data.hero

  const heroPriceMxn = (() => {
    const p = data.blocks.find((b) => b.type === "pricing")
    if (!p || p.type !== "pricing") return 0
    const nums = p.cards.map((c) => c.amountMxn).filter((n): n is number => typeof n === "number" && n > 0)
    return nums.length ? Math.min(...nums) : 0
  })()
  const sec = (ink2?: boolean, extra = "", tight = false) =>
    `sp-section${tight ? " tight" : ""}${ink2 ? " sp-ink2" : ""}${extra ? " " + extra : ""}`

  const priceAmounts = data.blocks.flatMap((b) => (b.type === "pricing" ? b.cards.map((c) => c.amountMxn) : []))
  const fromMxn = priceAmounts.filter((n): n is number => typeof n === "number" && n > 0).sort((a, b) => a - b)[0]

  const midCta: Record<string, { title: string; text: string; cta: string; wa: string }> = {
    es: { title: "¿Listo para vivirlo?", text: "Cupo limitado y grupos pequeños. Aparta tu lugar hoy.", cta: "Reservar ahora", wa: "Preguntar por WhatsApp" },
    en: { title: "Ready to live it?", text: "Limited spots and small groups. Save your place today.", cta: "Book now", wa: "Ask on WhatsApp" },
    fr: { title: "Prêt à le vivre ?", text: "Places limitées et petits groupes. Réservez dès aujourd'hui.", cta: "Réserver", wa: "Demander sur WhatsApp" },
    zh: { title: "准备好体验了吗？", text: "名额有限，小团队出行。今天就预留您的位置。", cta: "立即预订", wa: "通过 WhatsApp 询问" },
    ca: { title: "A punt per viure-ho?", text: "Places limitades i grups petits. Reserva el teu lloc avui.", cta: "Reservar ara", wa: "Preguntar per WhatsApp" },
    de: { title: "Bereit, es zu erleben?", text: "Begrenzte Plätze und kleine Gruppen. Sichere dir heute deinen Platz.", cta: "Jetzt buchen", wa: "Per WhatsApp fragen" },
    it: { title: "Pronto a viverlo?", text: "Posti limitati e piccoli gruppi. Prenota oggi il tuo posto.", cta: "Prenota ora", wa: "Chiedi su WhatsApp" },
  }
  const mc = midCta[locale] ?? midCta.es

  const renderBlocks: (Block | { type: "midcta" })[] = [...data.blocks]
  if (data.blocks.length > 3) {
    const tl = data.blocks.findIndex((b) => b.type === "timeline")
    const insertAfter = tl >= 0 ? tl : Math.floor(data.blocks.length / 2) - 1
    renderBlocks.splice(insertAfter + 1, 0, { type: "midcta" })
  }

  return (
    <main>
      <div className="crumbs">
        <Link href={lh("/")}>{crumbLabels[locale]?.[0] ?? "Inicio"}</Link> / <Link href={lh("/experiencias")}>{crumbLabels[locale]?.[1] ?? "Expediciones"}</Link> / {data.breadcrumb}
      </div>

      {/* HERO */}
      <section className={`thero${h.slides?.length || h.cinematic ? " thero-cine" : ""}`}>
        {h.slides?.length ? (
          <div className="thero-slides" aria-hidden={false}>
            {[{ src: h.image, srcMobile: h.imageMobile }, ...h.slides].slice(0, 5).map((s, k) => (
              <picture key={k} className={`ts ts-${k}`}>
                {s.srcMobile && <source media="(max-width: 767px)" srcSet={s.srcMobile} />}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={k === 0 ? h.alt : ""} fetchPriority={k === 0 ? "high" : "low"} decoding="async" />
              </picture>
            ))}
          </div>
        ) : h.heroVideo && h.heroVideoMobile ? (
          <div className="thero-video"><HeroVideo src={h.heroVideo} srcMobile={h.heroVideoMobile} poster={h.image} posterMobile={h.imageMobile} label={h.alt} /></div>
        ) : h.heroVideo ? (
          <video src={h.heroVideo} autoPlay muted loop playsInline poster={h.image} aria-label={h.alt} />
        ) : h.imageMobile ? (
          <picture>
            <source media="(max-width: 767px)" srcSet={h.imageMobile} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={h.image} alt={h.alt} fetchPriority="high" />
          </picture>
        ) : (
          <img src={h.image} alt={h.alt} fetchPriority="high" />
        )}
        <div className="thero-inner">
          {/* El kicker (lugar · actividad) va dentro del H1 para que el encabezado
              principal lleve las palabras que se buscan; se ve igual que antes. */}
          <h1><span className="kicker">{h.kicker}</span>{" "}{h.title}</h1>
          {h.text && <p>{h.text}</p>}
          {h.meta && <p style={{ color: "var(--teal)", fontSize: 14, fontWeight: 600, letterSpacing: "0.02em", margin: "-8px 0 26px" }}>{h.meta}</p>}
          <div className="hero-ctas">
            <a href="#precios" className="btn btn-pop">{h.primaryLabel}{h.ctaShowPrice && heroPriceMxn ? <> · <Price amount={heroPriceMxn} /></> : null}</a>
            {h.secondaryLabel && <a href={h.secondaryHref ?? "#itinerario"} className={h.slides?.length || h.cinematic ? "thero-link" : "btn btn-ghost"}>{h.secondaryLabel}</a>}
          </div>
          {h.note && <p className="thero-note">{h.note}</p>}
        </div>
      </section>

      {renderBlocks.map((b, i) => {
        switch (b.type) {
          case "midcta":
            return (
              <section key={i} className="band-cta">
                <div className="band-cta-inner">
                  <h3>{mc.title}</h3>
                  <p>{mc.text}</p>
                  <div className="band-cta-btns">
                    <a href="#precios" className="btn btn-pop">{mc.cta}</a>
                    <a href={wa(`Hola! quiero información sobre ${h.title}`)} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">{mc.wa}</a>
                  </div>
                </div>
              </section>
            )
          case "quickfacts":
            return (
              <div key={i} className="quickfacts">
                <div className="wrap">
                  {b.items.map((f) => (
                    <div key={f.label} className="qf"><b>{f.value}</b><span>{f.label}</span></div>
                  ))}
                </div>
              </div>
            )

          case "prose":
            return (
              <section key={i} id={b.id} className={sec(b.ink2)}>
                <div className="sp-prose">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.heading && <h2>{b.heading}</h2>}
                  {b.paragraphs.map((p, j) =>
                    typeof p === "string" ? <p key={j}>{p}</p> : <p key={j} className="lead">{p.lead}</p>
                  )}
                </div>
              </section>
            )

          case "callout":
            return (
              <section key={i} className={sec(b.ink2, b.bg?.src ? `sp-callout-bg${b.photoTop ? " photo-top" : ""}` : "", !b.bg?.src)}>
                {b.bg?.src && <MediaSlot media={b.bg} className="callout-bg" />}
                <div className="sp-callout">
                  <h3>{b.heading}</h3>
                  {b.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                </div>
              </section>
            )

          case "timeline":
            return (
              <section key={i} id={b.id} className={sec(b.ink2)}>
                <div className="sp-timeline">
                  <div className="sp-head">
                    {b.kicker && <span className="kicker">{b.kicker}</span>}
                    {b.title && <h2>{b.title}</h2>}
                  </div>
                  {b.note && <p className="sp-note">{b.note}</p>}
                  {b.items.map((it, j) => (
                    <div key={j} className="sp-step">
                      <div className="n">{String(j + 1).padStart(2, "0")}</div>
                      <div>
                        {it.time && <span className="tl-time">{it.time}</span>}
                        <h4>{it.title}</h4>
                        {it.paragraphs.map((p, k) => <p key={k}>{p}</p>)}
                        {it.media && <MediaSlot media={it.media} className="step-media" />}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )

          case "seasons":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                  {b.intro && <p>{b.intro}</p>}
                </div>
                <div className="sp-seasons">
                  {b.items.map((s) => (
                    <div key={s.name} className="sp-season">
                      <h4>{s.name}</h4>
                      <p>{s.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            )

          case "faunaCalendar": {
            const species = faunaSeasons[slug] ?? []
            const names = faunaNames[locale] ?? faunaNames.es
            const months = monthsShort[locale] ?? monthsShort.es
            const lg = faunaLegend[locale] ?? faunaLegend.es
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                  {b.intro && <p>{b.intro}</p>}
                </div>
                <div className="cal-hint">{lg.hint}</div>
                <div className="cal-scroll">
                  <div className="cal-table fauna-cal">
                    <div className="cal-corner" />
                    {months.map((m) => (
                      <div key={m} className="cal-month">{m}</div>
                    ))}
                    {species.map((sp) => (
                      <Fragment key={sp.id}>
                        <div className="cal-tour">
                          <span className="cal-icon">{faunaIcons[sp.icon]}</span>
                          <div><span className="fauna-name">{names[sp.id] ?? sp.id}</span></div>
                        </div>
                        {months.map((_, mi) => {
                          const month = mi + 1
                          const peak = sp.peak.includes(month)
                          const on = sp.months.includes(month)
                          return (
                            <div
                              key={`${sp.id}-${month}`}
                              className={`cal-cell${peak ? " peak" : on ? " on" : ""}`}
                              title={`${names[sp.id]} · ${months[mi]}${peak ? lg.peakSuffix : on ? lg.seasonSuffix : ""}`}
                            />
                          )
                        })}
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div className="cal-legend">
                  <span><i className="cal-dot on" /> {lg.season}</span>
                  <span><i className="cal-dot peak" /> {lg.peak}</span>
                  <span><i className="cal-dot" /> {lg.off}</span>
                </div>
              </section>
            )
          }

          case "fauna":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <div className="sp-fauna-tiers">
                  {b.tiers.map((t) => (
                    <div key={t.label} className={`sp-tier${t.warn ? " warn" : ""}`}>
                      <h4>{t.label}</h4>
                      <div className="sp-chips">
                        {t.species.map((s) => <span key={s} className="sp-chip">{s}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
                {b.note && <p className="sp-note" style={{ marginTop: 26, marginBottom: 0 }}>{b.note}</p>}
              </section>
            )

          case "checklist":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <div className="sp-checks">
                  <div className="sp-check good">
                    {b.good.media?.src && <MediaSlot media={b.good.media} className="chk-media" />}
                    <h4>{b.good.title}</h4>
                    <ul>{b.good.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                  <div className="sp-check bad">
                    {b.bad.media?.src && <MediaSlot media={b.bad.media} className="chk-media" />}
                    <h4>{b.bad.title}</h4>
                    <ul>{b.bad.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                </div>
              </section>
            )

          case "details":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <div className="sp-detail-grid">
                  {b.items.map((it) => (
                    <div key={it.title} className="sp-detail">
                      <h4>{it.title}</h4>
                      <p>{it.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            )

          case "groups":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <div className="sp-groups">
                  {b.groups.map((g) => (
                    <div key={g.name} className="sp-group">
                      <h4>{g.name}</h4>
                      <ul>{g.items.map((it) => <li key={it}>{it}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </section>
            )

          case "info":
            return (
              <Fragment key={i}>
              {/* Mapa "Dónde empieza tu aventura" justo antes de la información importante (antes de reservar) */}
              {i === renderBlocks.findIndex((x) => x.type === "info") && slug in EXPEDITION_MAP && <MeetingPointMap slug={slug} locale={locale} tourTitle={data.breadcrumb} />}
              <section className={sec(b.ink2, "", true)}>
                <div className="sp-head" style={{ textAlign: "center" }}>
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <dl className="sp-info">
                  {b.items.map((it) => (
                    <div key={it.label} className="sp-info-row">
                      <dt>{it.label}</dt>
                      <dd>{it.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
              </Fragment>
            )

          case "pricing":
            return (
              <section key={i} id={b.id} className={`pricing${b.ink2 === false ? "" : ""}`}>
                <div className="section-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                {b.notice && <div className="sp-notice" role="note">{b.notice}</div>}
                <div className="price-grid">
                  {b.cards.map((c) => (
                    <div key={c.name} className={`price-card${c.featured ? " feat" : ""}`}>
                      {c.featured && <span className="price-tag">{c.featuredTag ?? "Recomendado"}</span>}
                      <h3>{c.name}</h3>
                      <div className="amount">
                        {typeof c.amountMxn === "number" ? <Price amount={c.amountMxn} /> : c.amountText}
                        {c.amountNote ? <> <span>{c.amountNote}</span></> : null}
                      </div>
                      {(() => {
                        const g = typeof c.amountMxn === "number" ? smallGroupRule(slug, c.amountMxn) : undefined
                        if (!g) return null
                        const L = groupLabels[locale] ?? groupLabels.es
                        return (
                          <div className="price-group">
                            <div className="price-group-row is-main"><span>{L.big.replace("{min}", String(g.minPeople))}</span><strong><Price amount={g.groupMxn} /> <em>{L.per}</em></strong></div>
                            <div className="price-group-row"><span>{L.small}</span><strong><Price amount={g.smallMxn} /> <em>{L.per}</em></strong></div>
                          </div>
                        )
                      })()}
                      {c.desc && <p className="sp-price-desc">{c.desc}</p>}
                      {c.items && (
                        <ul>{c.items.map((it) => <li key={it} className={it.startsWith("🚐") ? "price-item-warn" : undefined}>{it}</li>)}</ul>
                      )}
                      <div className="price-ctas" style={{ marginTop: c.items ? undefined : "auto" }}>
                        {typeof c.amountMxn === "number" ? (
                          <>
                            <PayButton slug={slug} expeditionName={h.title} cardName={c.name} amountMxn={c.amountMxn} amountNote={c.amountNote} maxPeople={c.maxPeople} label={payLabel[locale] ?? payLabel.es} locale={locale} featured={c.featured} items={c.items} image={modalImageBySlug[slug] ?? h.image} />
                            <a href={wa(c.waText)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                              {waAskLabel[locale] ?? waAskLabel.es}
                            </a>
                          </>
                        ) : (
                          <a href={wa(c.waText)} target="_blank" rel="noopener noreferrer" className={`btn ${c.featured ? "btn-teal" : "btn-solid"}`}>
                            {c.ctaLabel}
                          </a>
                        )}
                      </div>
                      {c.sub && <p className="sp-price-sub">{c.sub}</p>}
                    </div>
                  ))}
                </div>
                {b.note && <div className="kids-note">{b.note}</div>}
              </section>
            )

          case "policies":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <div className="sp-policies">
                  {b.items.map((it) => (
                    <div key={it.title} className="sp-policy">
                      <h4>{it.title}</h4>
                      {it.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                    </div>
                  ))}
                </div>
              </section>
            )

          case "faq":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head" style={{ textAlign: "center" }}>
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                </div>
                <div className="sp-faq">
                  {b.items.map((it, j) => (
                    <details key={j}>
                      <summary>{it.q}</summary>
                      <div className="sp-faq-a">
                        {it.a.map((p, k) => <p key={k}>{p}</p>)}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )

          case "closing":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-closing">
                  <h2>{b.heading}</h2>
                  {b.paragraphs.map((p, j) =>
                    typeof p === "string" ? <p key={j}>{p}</p> : <p key={j} className="accent">{p.accent}</p>
                  )}
                </div>
              </section>
            )

          case "finalCta":
            return (
              <section key={i} className={`final-cta${b.compact ? " final-compact" : ""}`}>
                <img src={b.image} alt={b.alt} loading="lazy" decoding="async" />
                <div className="final-cta-inner">
                  <h2>{b.title}</h2>
                  <p>{b.text}</p>
                  <div className="ctas">
                    <a href="#precios" className="btn btn-pop">{b.primaryLabel}</a>
                    {b.secondaryLabel && <a href={b.secondaryHref ?? "#expediciones"} className="btn btn-ghost">{b.secondaryLabel}</a>}
                  </div>
                </div>
              </section>
            )

          case "mediaBanner":
            return (
              <section key={i} className={`media-banner${!(b.media.src || b.media.video) ? " has-ph" : ""}${b.align === "bottom" ? " mb-bottom" : ""}${b.size ? " mb-" + b.size : ""}`}>
                <MediaSlot media={b.media} />
                {(b.quote || b.sub) && (
                  <div className="mb-inner">
                    {b.quote && <p className="mb-quote">{b.quote}</p>}
                    {b.sub && <p className="mb-sub">{b.sub}</p>}
                  </div>
                )}
              </section>
            )

          case "carousel":
            return (
              <section key={i} className={sec(b.ink2)}>
                {(b.kicker || b.quote) && (
                  <div className="sp-head pc-head">
                    {b.kicker && <span className="kicker">{b.kicker}</span>}
                    {b.quote && <p className="pc-quote">{b.quote}</p>}
                  </div>
                )}
                <PhotoCarousel items={b.items} />
              </section>
            )

          case "mediaSplit":
            return (
              <section key={i} className={b.ink2 ? "sp-ink2" : undefined}>
                <div className={`media-split${b.reverse ? " rev" : ""}${b.portrait ? " portrait" : ""}`}>
                  <div className="ms-media"><MediaSlot media={b.media} /></div>
                  <div className="ms-text">
                    {b.kicker && <span className="kicker">{b.kicker}</span>}
                    <h2>{b.title}</h2>
                    {b.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                  </div>
                </div>
              </section>
            )

          case "video":
            return (
              <section key={i} className={b.ink2 ? "sp-ink2" : undefined}>
                <div className="video-sec">
                  {(b.kicker || b.title) && (
                    <div className="sp-head" style={{ textAlign: "center" }}>
                      {b.kicker && <span className="kicker">{b.kicker}</span>}
                      {b.title && <h2>{b.title}</h2>}
                    </div>
                  )}
                  <div className="video-frame"><MediaSlot media={{ ...b.media, video: b.media.video ?? undefined }} /></div>
                </div>
              </section>
            )

          case "gallery":
            return (
              <section key={i} className={sec(b.ink2)}>
                {(b.kicker || b.title) && (
                  <div className="sp-head">
                    {b.kicker && <span className="kicker">{b.kicker}</span>}
                    {b.title && <h2>{b.title}</h2>}
                  </div>
                )}
                <div className={`media-gallery g${b.cols ?? 4}${b.portrait ? " portrait" : ""}`}>
                  {b.items.map((m, j) => <MediaSlot key={j} media={m} />)}
                </div>
              </section>
            )

          case "encounters":
            return (
              <section key={i} className={sec(b.ink2)}>
                <div className="sp-head">
                  {b.kicker && <span className="kicker">{b.kicker}</span>}
                  {b.title && <h2>{b.title}</h2>}
                  {b.intro && <p>{b.intro}</p>}
                </div>
                <div className="sp-encounters">
                  {b.items.map((it) => (
                    <div key={it.title} className="sp-enc">
                      <div className="enc-media"><MediaSlot media={it.media} /></div>
                      <div className="enc-body">
                        <h4>{it.title}</h4>
                        <p>{it.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )

          default:
            return <Fragment key={i} />
        }
      })}
      {fromMxn ? <StickyBookBar fromMxn={fromMxn} locale={locale} /> : null}
    </main>
  )
}
