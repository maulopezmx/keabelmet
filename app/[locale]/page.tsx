import Link from "next/link"
import Image from "next/image"
import { type Locale, defaultLocale, isValidLocale } from "@/lib/i18n"
import HomeQuiz from "@/components/HomeQuiz"
import SeasonCalendar from "@/components/SeasonCalendar"
import FounderStory from "@/components/FounderStory"
import SeasonPopup from "@/components/SeasonPopup"
import { getBookableActivities } from "@/lib/bookable-activities"
import { PACKAGES } from "@/lib/packages"
import { laPazMonth, homeSeason, homePackageIds } from "@/lib/home-season"
import TestiCarousel from "@/components/TestiCarousel"
import { Price } from "@/contexts/CurrencyContext"
import HomeExpeditionMap from "@/components/HomeExpeditionMap"
import { homeMapRows } from "@/lib/home-map-rows"
import { homeContent } from "@/constants/home-content"
import { WHATSAPP_NUMBER } from "@/config/whatsapp"

const INSTAGRAM_URL = "https://www.instagram.com/keabelmet__expeditions/"
const INSTAGRAM_HANDLE = "@keabelmet__expeditions"
// Página hermana: viajes de varios días todo incluido (grupos abiertos y privados).
const CON_GORRA_URL = "https://congorraexpeditions.com/"

function wa(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

const whyIcons = [
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-7.58 7-13a7 7 0 1 0-14 0c0 5.42 7 13 7 13z" /><circle cx="12" cy="9" r="2.5" /></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.2" /><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" /><circle cx="17" cy="8.5" r="2.6" /><path d="M15.2 14.3c2.7.4 4.8 2.5 4.8 5.7" /></svg>,
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h3" /><path d="M10.5 3v5.5" /><path d="M7 21h10" /><path d="M9.5 21c-1.6-1-2.5-2.5-2.5-4.4 0-3 2.5-5.1 5.5-5.1s5 2 6.3 4.6" /><circle cx="18" cy="16" r="2.2" /></svg>,
  <svg key="4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>,
  <svg key="5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>,
]

// Fondo opcional por tarjeta "why" (indice = posicion). "" = sin foto (fondo normal).
const whyImages = [
  "/playa-balandra-aerea.jpg", // 1 - Experiencia local
  "/why-snorkel-grupo.jpg", // 2 - Seguridad primero
  "/why-grupo-agua.jpg", // 3 - Grupos pequenos
  "/why-ballena-lancha.jpg", // 4 - Liderado por biologos marinos
  "/why-delfines.jpg", // 5 - Educacion y conservacion
  "/why-fotografo.jpg", // 6 - Foto y video incluidos
]

const instaImages = [
  "/instagram/grupo-feliz.jpg",
  "/instagram/ballena-azul.jpg",
  "/instagram/pareja-dunas.jpg",
  "/instagram/orcas.jpg",
  "/instagram/snorkel-lancha.jpg",
  "/instagram/ballena-gris-aerea.jpg",
]

// La portada cambia sola según la temporada (lib/home-season): se regenera cada hora.
export const revalidate = 3600

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: loc } = await params
  const locale: Locale = isValidLocale(loc) ? loc : defaultLocale
  const t = homeContent[locale]
  const lh = (path: string) => (locale === defaultLocale ? path : `/${locale}${path}`)

  const homeCta: Record<string, { kicker: string; title: string; text: string; cta: string; wa: string }> = {
    es: { kicker: "Tu próxima aventura", title: "¿Listo para vivir el Mar de Cortés?", text: "Grupos pequeños, guías biólogos y encuentros reales con la vida marina. Elige tu expedición y aparta tu lugar.", cta: "Ver expediciones", wa: "Escríbenos por WhatsApp" },
    en: { kicker: "Your next adventure", title: "Ready to experience the Sea of Cortez?", text: "Small groups, marine-biologist guides and real encounters with wildlife. Pick your expedition and save your spot.", cta: "View expeditions", wa: "Message us on WhatsApp" },
    fr: { kicker: "Votre prochaine aventure", title: "Prêt à vivre la mer de Cortés ?", text: "Petits groupes, guides biologistes marins et rencontres réelles avec la faune. Choisissez votre expédition et réservez.", cta: "Voir les expéditions", wa: "Écrivez-nous sur WhatsApp" },
    zh: { kicker: "你的下一场冒险", title: "准备好探索科尔特斯海了吗？", text: "小团队、海洋生物学家向导，以及与海洋生物的真实相遇。选择你的探险并预留名额。", cta: "查看探险项目", wa: "通过 WhatsApp 联系我们" },
    ca: { kicker: "La teva propera aventura", title: "A punt per viure el Mar de Cortés?", text: "Grups petits, guies biòlegs i trobades reals amb la vida marina. Tria la teva expedició i reserva el teu lloc.", cta: "Veure expedicions", wa: "Escriu-nos per WhatsApp" },
    de: { kicker: "Dein nächstes Abenteuer", title: "Bereit für den Golf von Kalifornien?", text: "Kleine Gruppen, Meeresbiologen als Guides und echte Begegnungen mit Meerestieren. Wähle deine Expedition und sichere dir deinen Platz.", cta: "Expeditionen ansehen", wa: "Schreib uns per WhatsApp" },
    it: { kicker: "La tua prossima avventura", title: "Pronto a vivere il Mare di Cortez?", text: "Piccoli gruppi, guide biologi marini e incontri veri con la fauna marina. Scegli la tua spedizione e prenota il tuo posto.", cta: "Vedi le spedizioni", wa: "Scrivici su WhatsApp" },
  }
  const hc = homeCta[locale] ?? homeCta.es

  // Paquetes de temporada (ver lib/home-season). El precio sale del catálogo menos el descuento del
  // paquete en lib/packages, así que siempre coincide con lo que cobra el carrito.
  const fromBySlug = new Map(getBookableActivities(locale).map((a) => [a.slug, a.fromAmountMxn]))
  const packagePrice = (id: string) => {
    const pkgDef = PACKAGES.find((x) => x.id === id)
    if (!pkgDef) return 0
    return pkgDef.slugs.reduce((sum, slug) => {
      const from = fromBySlug.get(slug) ?? 0
      const off = pkgDef.perPersonOffMxn ? (pkgDef.perPersonOffMxn[slug] ?? 0) : Math.round(pkgDef.off * from)
      return sum + from - off
    }, 0)
  }
  const month = laPazMonth()
  const season = homeSeason(month)
  const shownPackages = homePackageIds(month)
  const allComboCards = [
    { id: "temporada", image: "/images/paquetes/lobo-marino-bola-de-sardinas-sardine-run.webp", featured: false, alt: { es: "Lobo marino nadando junto a una bola de sardinas en el Sardine Run", en: "Sea lion swimming by a sardine bait ball during the Sardine Run", fr: "Otarie nageant près d'une boule de sardines pendant le Sardine Run", zh: "沙丁鱼大迁徙中在沙丁鱼球旁游动的海狮", ca: "Lleó marí nedant al costat d'una bola de sardines durant el Sardine Run", de: "Seelöwe schwimmt beim Sardine Run neben einem Sardinenschwarm", it: "Leone marino che nuota accanto a una palla di sardine durante il Sardine Run" } as Record<string, string> },
    { id: "gran-temporada", image: "/images/paquetes/marlin-rayado-sardine-run-bahia-magdalena.webp", featured: true, alt: { es: "Marlín rayado cazando en el Sardine Run de Bahía Magdalena", en: "Striped marlin hunting during the Sardine Run in Magdalena Bay", fr: "Marlin rayé chassant pendant le Sardine Run dans la baie Magdalena", zh: "马格达莱纳湾沙丁鱼大迁徙中捕猎的条纹四鳍旗鱼", ca: "Marlí ratllat caçant durant el Sardine Run a la badia Magdalena", de: "Gestreifter Marlin jagt beim Sardine Run in der Bahía Magdalena", it: "Marlin striato a caccia durante il Sardine Run a Bahía Magdalena" } as Record<string, string> },
    { id: "ballenas", image: "/tiburon-ballena-drone.jpg", featured: false, alt: { es: "Tiburón ballena en La Paz", en: "Whale shark in La Paz", fr: "Requin-baleine à La Paz", zh: "拉巴斯的鲸鲨", ca: "Tauró balena a La Paz", de: "Walhai in La Paz", it: "Squalo balena a La Paz" } as Record<string, string> },
    { id: "gran-ballenas", image: "/ballena-gris-spyhop-drone.jpg", featured: true, alt: { es: "Ballena gris sacando la cabeza del agua en Bahía Magdalena", en: "Gray whale lifting its head out of the water in Magdalena Bay", fr: "Baleine grise sortant la tête de l'eau dans la baie Magdalena", zh: "马格达莱纳湾探出水面的灰鲸", ca: "Balena grisa traient el cap fora de l'aigua a la badia Magdalena", de: "Grauwal streckt in der Bahía Magdalena den Kopf aus dem Wasser", it: "Balena grigia che solleva la testa fuori dall'acqua a Bahía Magdalena" } as Record<string, string> },
    { id: "duo-la-paz", image: "/tiburon-ballena-drone.jpg", featured: false, alt: { es: "Tiburón ballena en La Paz", en: "Whale shark in La Paz", fr: "Requin-baleine à La Paz", zh: "拉巴斯的鲸鲨", ca: "Tauró balena a La Paz", de: "Walhai in La Paz", it: "Squalo balena a La Paz" } as Record<string, string> },
    { id: "semana-baja", image: "/images/orca-safari.jpg", featured: true, alt: { es: "Safari marino en La Ventana", en: "La Ventana ocean safari", fr: "Safari marin à La Ventana", zh: "拉文塔纳海洋巡游", ca: "Safari marí a La Ventana", de: "Meeressafari in La Ventana", it: "Safari marino a La Ventana" } as Record<string, string> },
  ]
  const comboCards = shownPackages.map((id) => allComboCards.find((c) => c.id === id)).filter((c): c is (typeof allComboCards)[number] => !!c)
  type ComboItem = { name: string; badge: string; days: string; activities: string[] }
  const packagesT: Record<string, { kicker: string; title: string; sub: string; perPerson: string; priceLabel: string; note: string; cta: string; items: Record<string, ComboItem>; customBadge: string; customTitle: string; customText: string; customCta: string }> = {
    es: {
      kicker: "Temporada nov – dic", title: "Combina y vive la temporada", sub: "Solo en noviembre y diciembre coinciden el Sardine Run en Bahía Magdalena y el tiburón ballena en La Paz. Júntalos en un mismo viaje.",
      perPerson: "por persona", priceLabel: "Precio de paquete", note: "Se aplica al reservar las actividades juntas.", cta: "Reservar paquete",
      items: {
        temporada: { name: "Paquete Temporada", badge: "Nov – dic", days: "2 días", activities: ["Sardine Run en Bahía Magdalena (transporte desde La Paz incluido)", "Nado con tiburón ballena"] },
        "gran-temporada": { name: "Gran Temporada", badge: "La más completa", days: "3 días", activities: ["Sardine Run en Bahía Magdalena (transporte desde La Paz incluido)", "Safari marino en La Ventana", "Nado con tiburón ballena"] },
      },
      customBadge: "Viajes todo incluido", customTitle: "Expediciones de varios días", customText: "¿Buscas el viaje completo? Con Gorra Expeditions, nuestra página hermana, organiza expediciones todo incluido en Baja California Sur: transporte, hospedaje, comidas y experiencias. Únete a un grupo pequeño con otros viajeros o armamos un viaje privado para tu grupo.", customCta: "Ver viajes en Con Gorra",
    },
    en: {
      kicker: "Season · Nov – Dec", title: "Combine and live the season", sub: "Only in November and December do the Magdalena Bay Sardine Run and the La Paz whale sharks overlap. Do both on the same trip.",
      perPerson: "per person", priceLabel: "Package price", note: "Applies when you book the activities together.", cta: "Book package",
      items: {
        temporada: { name: "Season Combo", badge: "Nov – Dec", days: "2 days", activities: ["Magdalena Bay Sardine Run (transport from La Paz included)", "Swim with whale sharks"] },
        "gran-temporada": { name: "Grand Season Combo", badge: "Most complete", days: "3 days", activities: ["Magdalena Bay Sardine Run (transport from La Paz included)", "La Ventana marine safari", "Swim with whale sharks"] },
      },
      customBadge: "All-inclusive trips", customTitle: "Multi-day expeditions", customText: "Looking for the full trip? Con Gorra Expeditions, our sister company, runs all-inclusive expeditions in Baja California Sur: transport, lodging, meals and experiences. Join a small group with other travelers, or we'll build a private trip for your group.", customCta: "See trips at Con Gorra",
    },
    fr: {
      kicker: "Saison · nov – déc", title: "Combinez et vivez la saison", sub: "Ce n'est qu'en novembre et décembre que le Sardine Run de Bahía Magdalena et les requins-baleines de La Paz coïncident. Faites les deux pendant le même voyage.",
      perPerson: "par personne", priceLabel: "Prix du forfait", note: "S'applique en réservant les activités ensemble.", cta: "Réserver le forfait",
      items: {
        temporada: { name: "Combo Saison", badge: "Nov – déc", days: "2 jours", activities: ["Sardine Run à Bahía Magdalena (transport depuis La Paz inclus)", "Nage avec les requins-baleines"] },
        "gran-temporada": { name: "Grande Saison", badge: "Le plus complet", days: "3 jours", activities: ["Sardine Run à Bahía Magdalena (transport depuis La Paz inclus)", "Safari marin à La Ventana", "Nage avec les requins-baleines"] },
      },
      customBadge: "Voyages tout compris", customTitle: "Expéditions de plusieurs jours", customText: "Vous cherchez le voyage complet ? Con Gorra Expeditions, notre société sœur, organise des expéditions tout compris en Basse-Californie du Sud : transport, hébergement, repas et expériences. Rejoignez un petit groupe avec d'autres voyageurs, ou nous créons un voyage privé pour votre groupe.", customCta: "Voir les voyages Con Gorra",
    },
    zh: {
      kicker: "季节 · 11月–12月", title: "组合体验本季精彩", sub: "只有在11月和12月，马格达莱纳湾的沙丁鱼奔流和拉巴斯的鲸鲨才会同时出现。在同一次旅行中两者兼得。",
      perPerson: "每人", priceLabel: "套餐价", note: "一起预订这些活动时适用。", cta: "预订套餐",
      items: {
        temporada: { name: "季节套餐", badge: "11月–12月", days: "2 天", activities: ["马格达莱纳湾沙丁鱼奔流（含拉巴斯往返交通）", "与鲸鲨同游"] },
        "gran-temporada": { name: "季节大套餐", badge: "最完整", days: "3 天", activities: ["马格达莱纳湾沙丁鱼奔流（含拉巴斯往返交通）", "拉文塔纳海洋探险", "与鲸鲨同游"] },
      },
      customBadge: "全包旅行", customTitle: "多日探险之旅", customText: "想要完整的旅程？我们的姊妹品牌 Con Gorra Expeditions 在南下加利福尼亚州组织全包式探险：交通、住宿、餐食和体验一应俱全。您可以加入与其他旅行者同行的小团，也可以为您的团体定制私人行程。", customCta: "查看 Con Gorra 行程",
    },
    ca: {
      kicker: "Temporada · nov – des", title: "Combina i viu la temporada", sub: "Només al novembre i al desembre coincideixen el Sardine Run de Badia Magdalena i el tauró balena de La Paz. Fes els dos en un mateix viatge.",
      perPerson: "per persona", priceLabel: "Preu de paquet", note: "S'aplica en reservar les activitats juntes.", cta: "Reservar paquet",
      items: {
        temporada: { name: "Paquet Temporada", badge: "Nov – des", days: "2 dies", activities: ["Sardine Run a Badia Magdalena (transport des de La Paz inclòs)", "Neda amb el tauró balena"] },
        "gran-temporada": { name: "Gran Temporada", badge: "El més complet", days: "3 dies", activities: ["Sardine Run a Badia Magdalena (transport des de La Paz inclòs)", "Safari marí a La Ventana", "Neda amb el tauró balena"] },
      },
      customBadge: "Viatges tot inclòs", customTitle: "Expedicions de diversos dies", customText: "Busques el viatge complet? Con Gorra Expeditions, la nostra pàgina germana, organitza expedicions tot inclòs a Baixa Califòrnia Sud: transport, allotjament, menjars i experiències. Uneix-te a un grup petit amb altres viatgers o et muntem un viatge privat per al teu grup.", customCta: "Veure viatges a Con Gorra",
    },
    de: {
      kicker: "Saison · Nov. – Dez.", title: "Kombinieren und die Saison erleben", sub: "Nur im November und Dezember fallen der Sardine Run in der Bahía Magdalena und die Walhaie von La Paz zusammen. Erlebe beides auf derselben Reise.",
      perPerson: "pro Person", priceLabel: "Paketpreis", note: "Gilt, wenn du die Aktivitäten zusammen buchst.", cta: "Paket buchen",
      items: {
        temporada: { name: "Saisonpaket", badge: "Nov. – Dez.", days: "2 Tage", activities: ["Sardine Run in der Bahía Magdalena (Transport ab La Paz inklusive)", "Schwimmen mit Walhaien"] },
        "gran-temporada": { name: "Großes Saisonpaket", badge: "Das vollständigste", days: "3 Tage", activities: ["Sardine Run in der Bahía Magdalena (Transport ab La Paz inklusive)", "Meeressafari in La Ventana", "Schwimmen mit Walhaien"] },
      },
      customBadge: "All-inclusive-Reisen", customTitle: "Mehrtägige Expeditionen", customText: "Du suchst die komplette Reise? Con Gorra Expeditions, unser Schwesterunternehmen, organisiert All-inclusive-Expeditionen in Baja California Sur: Transport, Unterkunft, Verpflegung und Erlebnisse. Schließ dich einer kleinen Gruppe mit anderen Reisenden an oder wir stellen eine private Reise für deine Gruppe zusammen.", customCta: "Reisen bei Con Gorra ansehen",
    },
    it: {
      kicker: "Stagione · nov – dic", title: "Combina e vivi la stagione", sub: "Solo a novembre e dicembre il Sardine Run di Bahía Magdalena e lo squalo balena di La Paz coincidono. Vivili entrambi nello stesso viaggio.",
      perPerson: "a persona", priceLabel: "Prezzo del pacchetto", note: "Si applica prenotando le attività insieme.", cta: "Prenota il pacchetto",
      items: {
        temporada: { name: "Pacchetto Stagione", badge: "Nov – dic", days: "2 giorni", activities: ["Sardine Run a Bahía Magdalena (trasporto da La Paz incluso)", "Nuoto con lo squalo balena"] },
        "gran-temporada": { name: "Gran Stagione", badge: "Il più completo", days: "3 giorni", activities: ["Sardine Run a Bahía Magdalena (trasporto da La Paz incluso)", "Safari marino a La Ventana", "Nuoto con lo squalo balena"] },
      },
      customBadge: "Viaggi all inclusive", customTitle: "Spedizioni di più giorni", customText: "Cerchi il viaggio completo? Con Gorra Expeditions, la nostra società sorella, organizza spedizioni all inclusive in Baja California Sur: trasporto, alloggio, pasti ed esperienze. Unisciti a un piccolo gruppo con altri viaggiatori, oppure organizziamo un viaggio privato per il tuo gruppo.", customCta: "Vedi i viaggi di Con Gorra",
    },
  }
  type YearPk = { kicker: string; title: string; sub: string; items: Record<string, ComboItem> }
  const yearPackagesT: Record<string, YearPk> = {
    es: { kicker: "Paquetes con descuento", title: "Combina y ahorra", sub: "Reserva juntos el nado con tiburón ballena, la Isla Espíritu Santo y el safari en La Ventana: el descuento se aplica solo.", items: {
      "duo-la-paz": { name: "Dúo La Paz", badge: "−10 %", days: "2 días", activities: ["Nado con tiburón ballena", "Snorkel en Isla Espíritu Santo"] },
      "semana-baja": { name: "Semana Baja", badge: "La más completa · −15 %", days: "3 días", activities: ["Nado con tiburón ballena", "Snorkel en Isla Espíritu Santo", "Safari marino en La Ventana"] } } },
    en: { kicker: "Discount packages", title: "Combine and save", sub: "Book the whale shark swim, Espíritu Santo Island and the La Ventana safari together and the discount applies automatically.", items: {
      "duo-la-paz": { name: "La Paz Duo", badge: "−10%", days: "2 days", activities: ["Swim with whale sharks", "Snorkeling at Espíritu Santo Island"] },
      "semana-baja": { name: "Baja Week", badge: "Most complete · −15%", days: "3 days", activities: ["Swim with whale sharks", "Snorkeling at Espíritu Santo Island", "La Ventana ocean safari"] } } },
    fr: { kicker: "Forfaits à prix réduit", title: "Combinez et économisez", sub: "Réservez ensemble la nage avec les requins-baleines, l'île Espíritu Santo et le safari à La Ventana : la remise s'applique automatiquement.", items: {
      "duo-la-paz": { name: "Duo La Paz", badge: "−10 %", days: "2 jours", activities: ["Nage avec les requins-baleines", "Snorkeling à l'île Espíritu Santo"] },
      "semana-baja": { name: "Semaine Baja", badge: "Le plus complet · −15 %", days: "3 jours", activities: ["Nage avec les requins-baleines", "Snorkeling à l'île Espíritu Santo", "Safari marin à La Ventana"] } } },
    zh: { kicker: "优惠套餐", title: "组合预订更省钱", sub: "同时预订与鲸鲨共游、圣灵岛浮潜和拉文塔纳海洋巡游，折扣自动生效。", items: {
      "duo-la-paz": { name: "拉巴斯双人组合", badge: "−10%", days: "2天", activities: ["与鲸鲨共游", "圣灵岛浮潜"] },
      "semana-baja": { name: "下加州一周", badge: "最完整 · −15%", days: "3天", activities: ["与鲸鲨共游", "圣灵岛浮潜", "拉文塔纳海洋巡游"] } } },
    ca: { kicker: "Paquets amb descompte", title: "Combina i estalvia", sub: "Reserva junts el bany amb tauró balena, l'illa Espíritu Santo i el safari a La Ventana: el descompte s'aplica sol.", items: {
      "duo-la-paz": { name: "Duo La Paz", badge: "−10 %", days: "2 dies", activities: ["Bany amb tauró balena", "Snorkel a l'illa Espíritu Santo"] },
      "semana-baja": { name: "Setmana Baixa", badge: "El més complet · −15 %", days: "3 dies", activities: ["Bany amb tauró balena", "Snorkel a l'illa Espíritu Santo", "Safari marí a La Ventana"] } } },
    de: { kicker: "Pakete mit Rabatt", title: "Kombinieren und sparen", sub: "Buche das Schwimmen mit Walhaien, die Insel Espíritu Santo und die Safari in La Ventana zusammen – der Rabatt wird automatisch abgezogen.", items: {
      "duo-la-paz": { name: "La-Paz-Duo", badge: "−10 %", days: "2 Tage", activities: ["Schwimmen mit Walhaien", "Schnorcheln an der Insel Espíritu Santo"] },
      "semana-baja": { name: "Baja-Woche", badge: "Das vollständigste · −15 %", days: "3 Tage", activities: ["Schwimmen mit Walhaien", "Schnorcheln an der Insel Espíritu Santo", "Meeressafari in La Ventana"] } } },
    it: { kicker: "Pacchetti scontati", title: "Combina e risparmia", sub: "Prenota insieme la nuotata con lo squalo balena, l'Isola Espíritu Santo e il safari a La Ventana: lo sconto si applica da solo.", items: {
      "duo-la-paz": { name: "Duo La Paz", badge: "−10%", days: "2 giorni", activities: ["Nuotata con lo squalo balena", "Snorkeling all'Isola Espíritu Santo"] },
      "semana-baja": { name: "Settimana Baja", badge: "Il più completo · −15%", days: "3 giorni", activities: ["Nuotata con lo squalo balena", "Snorkeling all'Isola Espíritu Santo", "Safari marino a La Ventana"] } } },
  }
  // Temporada de ballena gris (ene–mar, o desde que acaba el Sardine Run).
  const whalePackagesT: Record<string, YearPk> = {
    es: { kicker: "Temporada ene – mar", title: "Dos gigantes en un mismo viaje", sub: "De mediados de enero a marzo las ballenas grises llegan con sus crías a Bahía Magdalena, y en La Paz sigue la temporada de tiburón ballena. Júntalos en un mismo viaje.", items: {
      ballenas: { name: "Dos Gigantes", badge: "Ene – mar", days: "2 días", activities: ["Ballena gris en Puerto Chale, Bahía Magdalena", "Nado con tiburón ballena"] },
      "gran-ballenas": { name: "Temporada de Gigantes", badge: "La más completa", days: "3 días", activities: ["Ballena gris en Puerto Chale, Bahía Magdalena", "Nado con tiburón ballena", "Snorkel en Isla Espíritu Santo"] } } },
    en: { kicker: "Season · Jan – Mar", title: "Two giants, one trip", sub: "From mid-January to March gray whales arrive in Magdalena Bay with their calves, and whale shark season continues in La Paz. Do both on the same trip.", items: {
      ballenas: { name: "Two Giants", badge: "Jan – Mar", days: "2 days", activities: ["Gray whales at Puerto Chale, Magdalena Bay", "Swim with whale sharks"] },
      "gran-ballenas": { name: "Giants Season", badge: "Most complete", days: "3 days", activities: ["Gray whales at Puerto Chale, Magdalena Bay", "Swim with whale sharks", "Snorkeling at Espíritu Santo Island"] } } },
    fr: { kicker: "Saison · janv. – mars", title: "Deux géants, un seul voyage", sub: "De mi-janvier à mars, les baleines grises arrivent dans la baie Magdalena avec leurs petits, et la saison des requins-baleines continue à La Paz. Faites les deux pendant le même voyage.", items: {
      ballenas: { name: "Deux Géants", badge: "Janv. – mars", days: "2 jours", activities: ["Baleines grises à Puerto Chale, baie Magdalena", "Nage avec les requins-baleines"] },
      "gran-ballenas": { name: "Saison des Géants", badge: "Le plus complet", days: "3 jours", activities: ["Baleines grises à Puerto Chale, baie Magdalena", "Nage avec les requins-baleines", "Snorkeling à l'île Espíritu Santo"] } } },
    zh: { kicker: "季节 · 1月–3月", title: "一次旅行，两大巨兽", sub: "每年1月中旬至3月，灰鲸带着幼鲸来到马格达莱纳湾，拉巴斯的鲸鲨季也仍在继续。在同一次旅行中体验两者。", items: {
      ballenas: { name: "双巨之旅", badge: "1月–3月", days: "2天", activities: ["马格达莱纳湾查莱港观灰鲸", "与鲸鲨共游"] },
      "gran-ballenas": { name: "巨兽季", badge: "最完整", days: "3天", activities: ["马格达莱纳湾查莱港观灰鲸", "与鲸鲨共游", "圣灵岛浮潜"] } } },
    ca: { kicker: "Temporada · gen – març", title: "Dos gegants en un mateix viatge", sub: "De mitjan gener a març les balenes grises arriben amb les seves cries a la badia Magdalena, i a La Paz continua la temporada del tauró balena. Fes els dos en un mateix viatge.", items: {
      ballenas: { name: "Dos Gegants", badge: "Gen – març", days: "2 dies", activities: ["Balena grisa a Puerto Chale, badia Magdalena", "Bany amb tauró balena"] },
      "gran-ballenas": { name: "Temporada de Gegants", badge: "El més complet", days: "3 dies", activities: ["Balena grisa a Puerto Chale, badia Magdalena", "Bany amb tauró balena", "Snorkel a l'illa Espíritu Santo"] } } },
    de: { kicker: "Saison · Jan. – März", title: "Zwei Riesen, eine Reise", sub: "Von Mitte Januar bis März kommen die Grauwale mit ihren Kälbern in die Bahía Magdalena, und in La Paz läuft die Walhai-Saison weiter. Erlebe beides auf derselben Reise.", items: {
      ballenas: { name: "Zwei Riesen", badge: "Jan. – März", days: "2 Tage", activities: ["Grauwale in Puerto Chale, Bahía Magdalena", "Schwimmen mit Walhaien"] },
      "gran-ballenas": { name: "Riesensaison", badge: "Das vollständigste", days: "3 Tage", activities: ["Grauwale in Puerto Chale, Bahía Magdalena", "Schwimmen mit Walhaien", "Schnorcheln an der Insel Espíritu Santo"] } } },
    it: { kicker: "Stagione · gen – mar", title: "Due giganti in un solo viaggio", sub: "Da metà gennaio a marzo le balene grigie arrivano con i loro piccoli a Bahía Magdalena, e a La Paz continua la stagione dello squalo balena. Vivili entrambi nello stesso viaggio.", items: {
      ballenas: { name: "Due Giganti", badge: "Gen – mar", days: "2 giorni", activities: ["Balene grigie a Puerto Chale, Bahía Magdalena", "Nuotata con lo squalo balena"] },
      "gran-ballenas": { name: "Stagione dei Giganti", badge: "Il più completo", days: "3 giorni", activities: ["Balene grigie a Puerto Chale, Bahía Magdalena", "Nuotata con lo squalo balena", "Snorkeling all'Isola Espíritu Santo"] } } },
  }
  const pkBase = packagesT[locale] ?? packagesT.es
  const pk = shownPackages.includes("temporada")
    ? pkBase
    : shownPackages.includes("ballenas")
      ? { ...pkBase, ...(whalePackagesT[locale] ?? whalePackagesT.es) }
      : { ...pkBase, ...(yearPackagesT[locale] ?? yearPackagesT.es) }

  // Tarjetas de expediciones: en ene–mar la ballena gris va primero; fuera de nov–dic el Sardine Run va al final.
  const tourCards = [...t.tourCards].sort((a, b) => {
    const rank = (href: string) =>
      season === "gray-whale" && href.endsWith("/tour-ballena-gris") ? -1 : season !== "sardine" && href.endsWith("/safari-bahia-magdalena") ? 1 : 0
    return rank(a.href) - rank(b.href)
  })

  const regionBadge: Record<string, Record<string, string>> = {
    "/experiencias/safari-la-ventana": { es: "Nuestro favorito", en: "Our favorite", fr: "Notre préféré", zh: "我们的最爱", ca: "El nostre preferit", de: "Unser Favorit", it: "Il nostro preferito" },
    "/experiencias/safari-bahia-magdalena": { es: "El más aventurero", en: "The most adventurous", fr: "Le plus aventureux", zh: "最刺激", ca: "El més aventurer", de: "Das abenteuerlichste", it: "Il più avventuroso" },
    "/experiencias/buceo-cabo-pulmo": { es: "El mejor buceo", en: "Best diving", fr: "La meilleure plongée", zh: "最佳潜水", ca: "El millor busseig", de: "Das beste Tauchen", it: "Le migliori immersioni" },
    "/experiencias/tour-espiritu-santo": { es: "El más reconocido", en: "Most iconic", fr: "Le plus emblématique", zh: "最知名", ca: "El més reconegut", de: "Das bekannteste", it: "Il più famoso" },
  }

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <picture>
            <source media="(max-width: 767px)" srcSet="/tiburon-ballena-mobile.jpg" />
            <img src="/cachalotecta.jpeg" alt={t.hero.alt} fetchPriority="high" />
          </picture>
        </div>
        <div className="hero-content">
          <span className="kicker">{t.hero.kicker}</span>
          <h1>{t.hero.titleLine1}<br />{t.hero.titleLine2}<em>{t.hero.titleEm}</em></h1>
          <p className="hero-sub">{t.hero.sub}</p>
          <div className="hero-ctas">
            <a href="#expediciones" className="btn btn-pop">{t.hero.cta1}</a>
            <a href="#historia" className="btn btn-ghost">{t.hero.cta2}</a>
          </div>
        </div>
        <div className="scrolldown">{t.hero.scroll}</div>
      </section>

      {/* STATS */}
      <div className="stats">
        <div className="wrap">
          {t.stats.map((s) => (
            <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      </div>

      {/* MISSION */}
      <section className="mission">
        <div className="mission-card">
          <div className="mission-text">
            <span className="mission-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
              Documental · Jacques Cousteau
            </span>
            <p>{t.mission.main}<em>{t.mission.em}</em></p>
            <div className="mission-btns">
              <a className="btn btn-pop" href="https://youtu.be/_LGkiNljhak" target="_blank" rel="noopener noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginRight: 8, verticalAlign: "-2px" }}><path d="M8 5v14l11-7z" /></svg>
                Ver en YouTube
              </a>
              <a className="btn btn-ghost" href="#historia">Nuestra historia</a>
            </div>
          </div>
          <div className="mission-video">
            <div className="yt-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/_LGkiNljhak?rel=0"
                title="Jacques Cousteau · El Mar de Cortés"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* REGIONS */}
      {t.regions.map((r) => (
        <div key={r.href} className={`region${r.right ? " region-right" : ""}`}>
          {r.imageMobile ? (
            <picture>
              <source media="(max-width: 767px)" srcSet={r.imageMobile} />
              <img src={r.image} alt={r.alt} loading="lazy" decoding="async" />
            </picture>
          ) : (
            <img src={r.image} alt={r.alt} loading="lazy" decoding="async" />
          )}
          {regionBadge[r.href]?.[locale] && (
            <div className="region-badge-wrap"><span className="region-badge">{regionBadge[r.href][locale]}</span></div>
          )}
          <div className="region-inner">
            <div className="region-text">
              <span className="kicker">{r.kicker}</span>
              <h2>{r.title}</h2>
              <p>{r.text}</p>
              <Link href={lh(r.href)} className="btn btn-ghost">{t.viewExpedition}</Link>
            </div>
          </div>
        </div>
      ))}

      {/* QUIZ */}
      <HomeQuiz locale={locale} />

      {/* TOURS */}
      <section id="expediciones" className="tours">
        <div className="section-head" style={{ paddingLeft: 0, paddingRight: 0 }}>
          <span className="kicker">{t.toursHead.kicker}</span>
          <h2>{t.toursHead.title}</h2>
          <p>{t.toursHead.sub}</p>
        </div>

        <div className="tour-grid">
          {tourCards.map((c) => (
            <Link key={c.href} className="tour-card" href={lh(c.href)}>
              <div className="tour-media">
                <span className={`tour-tag${c.coral ? " coral" : ""}`}>{c.tag}</span>
                <img src={c.image} alt={c.alt} loading="lazy" decoding="async" />
              </div>
              <div className="tour-body">
                <h3>{c.title}</h3>
                <div className="tour-meta">
                  {c.meta.map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
                <div className="tour-foot">
                  <div className="tour-price"><b><Price amount={c.priceMxn} /></b><span>{c.per}</span></div>
                  <span className="tour-link">{t.viewExpedition}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MAPA DE EXPEDICIONES */}
      <HomeExpeditionMap locale={locale} rows={homeMapRows(locale)} />

      {/* PAQUETES */}
      <section className="packages" id="paquetes">
        <div className="section-head" style={{ padding: 0 }}>
          <span className="kicker">{pk.kicker}</span>
          <h2>{pk.title}</h2>
          <p>{pk.sub}</p>
        </div>
        <div className="packages-grid">
          {comboCards.map((card) => {
            const combo = pk.items[card.id]
            const pkgDef = PACKAGES.find((x) => x.id === card.id)
            if (!combo || !pkgDef) return null
            return (
              <div key={card.id} className={`pkg-card pkg-photo${card.featured ? " pkg-featured" : ""}`}>
                <div className="pkg-bg" aria-hidden="true">
                  <Image src={card.image} alt={card.alt[locale] ?? card.alt.es} fill sizes="(max-width: 860px) 100vw, 420px" style={{ objectFit: "cover" }} />
                </div>
                <div className="pkg-body">
                  <span className="pkg-badge">{combo.badge}</span>
                  <h3>{combo.name}</h3>
                  <div className="pkg-days">{combo.days}</div>
                  <ul className="pkg-acts">
                    {combo.activities.map((a) => <li key={a}>{a}</li>)}
                  </ul>
                  <div className="pkg-price">
                    <span className="pkg-price-label">{pk.priceLabel}</span>
                    <span className="now"><b><Price amount={packagePrice(card.id)} /></b><span className="per">{pk.perPerson}</span></span>
                    <span className="pkg-note">{pk.note}</span>
                  </div>
                  <a href={`${locale === defaultLocale ? "" : `/${locale}`}/arma-tu-reserva?add=${pkgDef.slugs.join(",")}`} className="btn btn-teal">{pk.cta}</a>
                </div>
              </div>
            )
          })}
          <div className="pkg-card pkg-photo pkg-custom">
            <div className="pkg-bg" aria-hidden="true">
              <Image src="/espiritu-santo-aerea.jpg" alt={({ es: "Vista aérea de Isla Espíritu Santo", en: "Aerial view of Espíritu Santo Island", fr: "Vue aérienne de l'île Espíritu Santo", zh: "圣灵岛航拍", ca: "Vista aèria de l'illa Espíritu Santo", de: "Luftaufnahme der Insel Espíritu Santo", it: "Vista aerea dell'Isola Espíritu Santo" } as Record<string, string>)[locale] ?? "Vista aérea de Isla Espíritu Santo"} fill sizes="(max-width: 860px) 100vw, 420px" style={{ objectFit: "cover" }} />
            </div>
            <div className="pkg-body">
              <span className="pkg-badge">{pk.customBadge}</span>
              <h3>{pk.customTitle}</h3>
              <p>{pk.customText}</p>
              <a href={CON_GORRA_URL} className="btn btn-ghost" style={{ marginTop: "auto" }} target="_blank" rel="noopener">{pk.customCta} ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* SEASON CALENDAR */}
      <SeasonCalendar locale={locale} />

      {/* COMPARISON */}
      <section className="compare">
        <div className="section-head" style={{ paddingTop: 0, paddingLeft: 0, paddingRight: 0, margin: "0 auto 50px" }}>
          <span className="kicker">{t.compare.kicker}</span>
          <h2>{t.compare.title}</h2>
        </div>
        <div className="compare-grid">
          <div className="compare-col bad">
            <h4>{t.compare.badCol}</h4>
            {t.compare.bad.map((item) => (
              <div key={item.title} className="compare-item"><span className="x">✕</span><p><strong>{item.title}</strong>{item.text}</p></div>
            ))}
          </div>
          <div className="compare-col good">
            <h4>{t.compare.goodCol}</h4>
            {t.compare.good.map((item) => (
              <div key={item.title} className="compare-item"><span className="ok">✓</span><p><strong>{item.title}</strong>{item.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="why">
        <div className="section-head" style={{ padding: 0 }}>
          <span className="kicker">{t.why.kicker}</span>
          <h2>{t.why.title}</h2>
        </div>
        <div className="why-grid">
          {t.why.items.map((w, i) => (
            <div key={w.title} className={`why-item${whyImages[i] ? " has-bg" : ""}`} data-num={String(i + 1).padStart(2, "0")}>
              {whyImages[i] && (
                <div
                  className="why-bg"
                  aria-hidden="true"
                  style={{ backgroundImage: `linear-gradient(rgba(8,21,31,0.70), rgba(8,21,31,0.84)), url("${whyImages[i]}")` }}
                />
              )}
              <div className="why-icon">{whyIcons[i]}</div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi">
        <div className="section-head">
          <span className="kicker">{t.testi.kicker}</span>
          <h2>{t.testi.title}</h2>
        </div>
        <TestiCarousel items={t.testi.items} locale={locale} />
      </section>

      {/* CTA BAND */}
      <section className="band-cta band-cta-photo">
        <div className="band-cta-inner">
          <span className="kicker">{hc.kicker}</span>
          <h3>{hc.title}</h3>
          <p>{hc.text}</p>
          <div className="band-cta-btns">
            <a href="#expediciones" className="btn btn-pop">{hc.cta}</a>
            <a href={wa(t.finalCta.waText)} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">{hc.wa}</a>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <FounderStory content={t.founder} />

      {/* INSTAGRAM */}
      <section className="insta" id="instagram">
        <div className="insta-head">
          <div>
            <span className="kicker">{t.insta.kicker}</span>
            <h2>{INSTAGRAM_HANDLE}</h2>
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">{t.insta.btn}</a>
        </div>
        <div className="insta-grid">
          {instaImages.map((src) => (
            <a key={src} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <img src={src} alt="Keabelmet Instagram" loading="lazy" decoding="async" />
            </a>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta" id="contacto">
        <picture>
          {/* Desktop: cachalote bajo el agua. Mobile: mobula vertical. */}
          <source media="(min-width: 768px)" srcSet="/images/especies/cachalote-buceo.jpg" />
          <img src="/cta-mobula-mobile.jpg" alt={t.finalCta.alt} loading="lazy" decoding="async" />
        </picture>
        <div className="final-cta-inner">
          <h2>{t.finalCta.title}</h2>
          <p>{t.finalCta.text}</p>
          <div className="hero-ctas">
            <a href={wa(t.finalCta.waText)} className="btn btn-pop" target="_blank" rel="noopener noreferrer">{t.finalCta.btn1}</a>
            <a href="#expediciones" className="btn btn-ghost">{t.finalCta.btn2}</a>
          </div>
        </div>
      </section>

      <SeasonPopup
        locale={locale}
        items={getBookableActivities(locale)
          .filter((a) => ["safari-bahia-magdalena", "tiburon-ballena", "safari-la-ventana", "tour-ballena-gris"].includes(a.slug))
          .map((a) => ({ slug: a.slug, fromMxn: a.fromAmountMxn }))}
      />
    </main>
  )
}
