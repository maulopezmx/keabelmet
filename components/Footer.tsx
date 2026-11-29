import Link from "next/link"
import { defaultLocale, type Locale } from "@/lib/i18n"
import Logo from "@/components/Logo"
import { buildWhatsAppLink } from "@/config/whatsapp"

const INSTAGRAM_URL = "https://www.instagram.com/keabelmet__expeditions/"

interface FooterDict {
  tagline: string
  exploreTitle: string
  companyTitle: string
  contactTitle: string
  rights: string
  motto: string
  about: string
  quiz: string
  gallery: string
  espirituSanto: string
  ballenaGris: string
  tiburonBallena: string
  caboPulmo: string
  laPaz: string
  scubaDiscovery: string
  safariBahia: string
  safariVentana: string
  allTours: string
  rates: string
  build: string
  blog: string
  contact: string
  openWater: string
  review: string
}

const dict: Record<Locale, FooterDict> = {
  es: {
    tagline: "Safaris marinos y buceo en el Golfo de California. Encuentros auténticos con la vida salvaje, guiados por biólogos.",
    exploreTitle: "Expediciones",
    companyTitle: "Keabelmet",
    contactTitle: "Contacto",
    rights: "Todos los derechos reservados.",
    motto: "Siendo agua y tierra.",
    about: "Nuestra historia",
    quiz: "¿Qué tour elegir?",
    gallery: "Galería",
    espirituSanto: "Tour Snorkel Isla Espíritu Santo",
    ballenaGris: "Ballena Gris Puerto Chale",
    tiburonBallena: "Tiburón Ballena",
    caboPulmo: "Scuba Diving Cabo Pulmo",
    laPaz: "Scuba Diving Espíritu Santo",
    scubaDiscovery: "Scuba Discovery desde Playa",
    safariBahia: "Safari Bahía Magdalena",
    safariVentana: "Ocean Safari La Ventana",
    allTours: "Todos los tours",
    rates: "Precios",
    build: "Arma tu reserva",
    blog: "Blog de fauna marina",
    contact: "Contacto",
    openWater: "Certificación PADI Open Water",
    review: "⭐ Déjanos tu reseña en Google",
  },
  en: {
    tagline: "Marine safaris and diving in the Gulf of California. Authentic wildlife encounters, guided by biologists.",
    exploreTitle: "Expeditions",
    companyTitle: "Keabelmet",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    motto: "Being water and land.",
    about: "Our story",
    quiz: "Which tour to choose?",
    gallery: "Gallery",
    espirituSanto: "Snorkel Tour Espiritu Santo Island",
    ballenaGris: "Gray Whale Puerto Chale",
    tiburonBallena: "Whale Shark",
    caboPulmo: "Scuba Diving Cabo Pulmo",
    laPaz: "Scuba Diving Espiritu Santo",
    scubaDiscovery: "Scuba Discovery from the Beach",
    safariBahia: "Magdalena Bay Safari",
    safariVentana: "Ocean Safari La Ventana",
    allTours: "All tours",
    rates: "Prices",
    build: "Build your booking",
    blog: "Marine wildlife blog",
    contact: "Contact",
    openWater: "PADI Open Water Certification",
    review: "⭐ Review us on Google",
  },
  fr: {
    tagline: "Safaris marins et plongée dans le Golfe de Californie. Rencontres authentiques avec la vie sauvage, guidées par des biologistes.",
    exploreTitle: "Expéditions",
    companyTitle: "Keabelmet",
    contactTitle: "Contact",
    rights: "Tous droits réservés.",
    motto: "Être eau et terre.",
    about: "Notre histoire",
    quiz: "Quel tour choisir ?",
    gallery: "Galerie",
    espirituSanto: "Tour Snorkel Île Espiritu Santo",
    ballenaGris: "Baleine Grise Puerto Chale",
    tiburonBallena: "Requin-Baleine",
    caboPulmo: "Plongée Cabo Pulmo",
    laPaz: "Plongée Espiritu Santo",
    scubaDiscovery: "Scuba Discovery depuis la plage",
    safariBahia: "Safari Bahía Magdalena",
    safariVentana: "Ocean Safari La Ventana",
    allTours: "Toutes les excursions",
    rates: "Prix",
    build: "Composez votre réservation",
    blog: "Blog faune marine",
    contact: "Contact",
    openWater: "Certification PADI Open Water",
    review: "⭐ Laissez-nous un avis sur Google",
  },
  zh: {
    tagline: "加利福尼亚湾海洋探险与潜水。由生物学家带领，与野生动物的真实相遇。",
    exploreTitle: "探险项目",
    companyTitle: "Keabelmet",
    contactTitle: "联系",
    rights: "保留所有权利。",
    motto: "成为水与陆地。",
    about: "我们的故事",
    quiz: "选择哪个行程？",
    gallery: "图库",
    espirituSanto: "圣灵岛浮潜之旅",
    ballenaGris: "Puerto Chale 灰鲸",
    tiburonBallena: "鲸鲨",
    caboPulmo: "卡波普尔莫水肺潜水",
    laPaz: "圣灵岛水肺潜水",
    scubaDiscovery: "海滩体验潜水",
    safariBahia: "马格达莱纳湾探险",
    safariVentana: "拉文塔纳探险",
    allTours: "全部行程",
    rates: "价格",
    build: "定制预订",
    blog: "海洋生物博客",
    contact: "联系我们",
    openWater: "PADI 开放水域认证",
    review: "⭐ 在 Google 上评价我们",
  },
  ca: {
    tagline: "Safaris marins i submarinisme al Golf de Califòrnia. Trobades autèntiques amb la vida salvatge, guiades per biòlegs.",
    exploreTitle: "Expedicions",
    companyTitle: "Keabelmet",
    contactTitle: "Contacte",
    rights: "Tots els drets reservats.",
    motto: "Sent aigua i terra.",
    about: "La nostra història",
    quiz: "Quin tour triar?",
    gallery: "Galeria",
    espirituSanto: "Tour Snorkel Illa Espíritu Santo",
    ballenaGris: "Balena Grisa Puerto Chale",
    tiburonBallena: "Tauró Balena",
    caboPulmo: "Submarinisme Cabo Pulmo",
    laPaz: "Submarinisme Espíritu Santo",
    scubaDiscovery: "Scuba Discovery des de la platja",
    safariBahia: "Safari Bahía Magdalena",
    safariVentana: "Ocean Safari La Ventana",
    allTours: "Tots els tours",
    rates: "Preus",
    build: "Munta la teva reserva",
    blog: "Blog de fauna marina",
    contact: "Contacte",
    openWater: "Certificació PADI Open Water",
    review: "⭐ Deixa’ns la teva ressenya a Google",
  },
  de: {
    tagline: "Meeressafaris und Tauchen im Golf von Kalifornien. Echte Begegnungen mit Meerestieren, geführt von Biologen.",
    exploreTitle: "Expeditionen",
    companyTitle: "Keabelmet",
    contactTitle: "Kontakt",
    rights: "Alle Rechte vorbehalten.",
    motto: "Wasser und Land sein.",
    about: "Unsere Geschichte",
    quiz: "Welche Tour passt zu mir?",
    gallery: "Galerie",
    espirituSanto: "Schnorcheltour Insel Espíritu Santo",
    ballenaGris: "Grauwale Puerto Chale",
    tiburonBallena: "Walhai",
    caboPulmo: "Tauchen Cabo Pulmo",
    laPaz: "Tauchen Espíritu Santo",
    scubaDiscovery: "Schnuppertauchen vom Strand",
    safariBahia: "Safari Bahía Magdalena",
    safariVentana: "Ocean Safari La Ventana",
    allTours: "Alle Touren",
    rates: "Preise",
    build: "Buchung zusammenstellen",
    blog: "Meerestier-Blog",
    contact: "Kontakt",
    openWater: "PADI Open Water Tauchschein",
    review: "⭐ Bewerte uns auf Google",
  },
  it: {
    tagline: "Safari marini e immersioni nel Golfo di California. Incontri autentici con la fauna, guidati da biologi.",
    exploreTitle: "Spedizioni",
    companyTitle: "Keabelmet",
    contactTitle: "Contatti",
    rights: "Tutti i diritti riservati.",
    motto: "Essere acqua e terra.",
    about: "La nostra storia",
    quiz: "Quale tour scegliere?",
    gallery: "Galleria",
    espirituSanto: "Tour di snorkeling all'Isola Espíritu Santo",
    ballenaGris: "Balena grigia Puerto Chale",
    tiburonBallena: "Squalo balena",
    caboPulmo: "Immersioni a Cabo Pulmo",
    laPaz: "Immersioni a Espíritu Santo",
    scubaDiscovery: "Battesimo subacqueo dalla spiaggia",
    safariBahia: "Safari Bahía Magdalena",
    safariVentana: "Ocean Safari La Ventana",
    allTours: "Tutti i tour",
    rates: "Prezzi",
    build: "Componi la tua prenotazione",
    blog: "Blog sulla fauna marina",
    contact: "Contatti",
    openWater: "Brevetto PADI Open Water",
    review: "⭐ Lasciaci una recensione su Google",
  },
}

function localizeHref(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path
  return `/${locale}${path === "/" ? "" : path}`
}

export default function Footer({ locale = defaultLocale }: { locale?: Locale }) {
  const t = dict[locale] || dict.es
  const lh = (path: string) => localizeHref(path, locale)
  const year = new Date().getFullYear()

  const experiences = [
    { label: t.safariVentana, path: "/experiencias/safari-la-ventana" },
    { label: t.safariBahia, path: "/experiencias/safari-bahia-magdalena" },
    { label: t.ballenaGris, path: "/experiencias/tour-ballena-gris" },
    { label: t.tiburonBallena, path: "/experiencias/tiburon-ballena" },
    { label: t.espirituSanto, path: "/experiencias/tour-espiritu-santo" },
    { label: t.caboPulmo, path: "/experiencias/buceo-cabo-pulmo" },
    { label: t.laPaz, path: "/experiencias/buceo-la-paz" },
    { label: t.scubaDiscovery, path: "/experiencias/scuba-discovery" },
    { label: t.openWater, path: "/experiencias/certificacion-open-water" },
  ]

  const company = [
    // Enlaces a las páginas de soporte: sin ellos quedaban huérfanas (solo
    // aparecían en el sitemap) y Google les daba poca importancia.
    { label: t.allTours, path: "/experiencias" },
    { label: t.rates, path: "/tarifas" },
    { label: t.build, path: "/arma-tu-reserva" },
    { label: t.blog, path: "/blog" },
    { label: t.about, path: "/sobre-nosotros" },
    { label: t.gallery, path: "/galeria" },
    { label: t.quiz, path: "/que-hacer-en-la-paz" },
  ]

  return (
    <footer className="kbm-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Logo href={lh("/")} />
          <p>{t.tagline}</p>
          <div className="footer-social">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WA</a>
          </div>
        </div>
        <div>
          <h5>{t.exploreTitle}</h5>
          <ul>
            {experiences.map((e) => (
              <li key={e.path}>
                <Link href={lh(e.path)}>{e.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5>{t.companyTitle}</h5>
          <ul>
            {company.map((c) => (
              <li key={c.path}>
                <Link href={lh(c.path)}>{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h5>{t.contactTitle}</h5>
          <ul>
            <li><Link href={lh("/contacto")}>{t.contact}</Link></li>
            <li><a href="/resena" target="_blank" rel="noopener noreferrer">{t.review}</a></li>
            <li><a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@keabelmet__expeditions</a></li>
            <li>La Paz, BCS, México</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} Keabelmet Expeditions. {t.rights}</span>
        <span>{t.motto}</span>
      </div>
    </footer>
  )
}
