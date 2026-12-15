# Keabelmet Expeditions — guía para Claude

Este repo es la web de **Keabelmet Expeditions** (ecoturismo marino en La Paz y La Ventana, Baja California Sur): www.keabelmet.com. Next.js en Vercel, pagos con Stripe, correos con Resend, datos en Upstash Redis.
Dueños: **Mau** (Mauricio López, biólogo marino) y **Jaime** (socio, arquitecto). Empresa hermana: **Argo Navis Expeditions** (antes Con Gorra; viajes de varios días todo incluido, cuentas aparte, Instagram @argonavisexpeditions).

> Este repo es **público**. Nunca subas aquí datos personales, de clientes, cifras financieras, contraseñas ni claves. El contexto privado vive en el Proyecto de Claude "Keabelmet y Argo Navis" (cuenta Team).

## Cómo hablar con Mau y Jaime
- Siempre en **español de México**, cercano y directo, sin tecnicismos. Paso a paso cuando lo piden.
- Respuestas cortas; primero lo que cambió y qué falta.
- Antes de publicar algo visible para clientes, **enseñar vista previa**.
- Hablar en primera persona de la empresa ("Síguenos", no "Síguelos").
- Avisos en la web en turquesa, **nunca amarillo** (se siente agresivo).
- Nunca "ir por las orcas / a buscar ballenas": decir que **"se dejen ver"** (turismo responsable).
- No presentar precios tachados ni que parezca que malbaratamos: precios de paquete directos.

## Reglas que no se rompen
1. **Publicar = fusionar a main solo cuando el usuario escriba "publica"** (o lo fusione él). Única excepción: los PRs del blog automático (`claude/blog-auto-*`), que se fusionan solos si Vercel pasa en verde.
2. **Fotos solo reales** y de la especie/lugar exacto. Nada de IA en la web ni en material para clientes. Si no hay foto confiable, decirlo. Las `gray-whale-*.jpg` y `ballena-gris-encuentro.jpg` de `public/` son IA: no usarlas.
3. **Datos científicos con cita verificada** (OpenAlex, Crossref, PubMed, organismos oficiales). Nada que la fuente no diga.
4. **La web y el bot de WhatsApp dicen lo mismo**: si cambias precios, horarios o condiciones en uno, revisa el otro (7 idiomas).
5. Precios: los calcula el servidor desde el catálogo (`constants/`, `lib/`); nunca inventar precios, descuentos ni urgencia.
6. No quitar las etiquetas de verificación de Google y Bing en `app/[locale]/layout.tsx`.
7. Nunca llamar a mano `/api/cron/reminders`, `/api/cron/seo` ni `/api/cron/reviews` (mandan correos reales).
8. En México no se nada con ballenas: en material para clientes no debe verse gente en el agua con jorobadas o grises.
9. Ramas: trabajar en ramas y abrir PR; no force-push; no push directo a main.

## Mapa del proyecto
- Blog científico bilingüe: `constants/blog/` (posts, fuentes, `i18n/<idioma>/`), mapa de temas en `docs/blog/mapa-de-temas.md`, validador `npx tsx scripts/blog-i18n.mts check`. Español sin prefijo `/es` en URLs.
- Bot de WhatsApp (Claude, vía Dualhook, número 612): guía en `docs/whatsapp-bot.md`, panel `/panel-whatsapp`. Si el equipo escribe 👩‍💻 en un chat, el bot se reactiva ahí.
- Panel de reservas, finanzas e inventario: `/panel-reservas` (`docs/panel-reservas.md`), se llena con pagos de Stripe.
- Deals personalizados: `/arma-deal` → links `/deal/<id>` (`lib/deal.ts`).
- Carrito y anticipo: `/arma-tu-reserva` (`lib/deposit.ts`). El anticipo del 20 % solo aplica con 3+ actividades.
- Mapa de expediciones: `lib/expedition-map.ts` (no inventar ubicaciones; pedir link de Google Maps).
- Correo de reseñas post-tour: `lib/review-email.ts`. Respuestas automáticas a reseñas de Google: PR #220, sin fusionar (falta Google Cloud y la aprobación de la API).
- Radar de IA (GEO) + IndexNow: `lib/ai-radar.ts`, `lib/indexnow.ts`.
- Datos de búsquedas del agente automático: rama `claude/datos-busquedas`, carpeta `docs/busquedas/`.

## Validar antes de abrir un PR
- `pnpm install` si hace falta; `npx tsc --noEmit -p .` (hay errores viejos en `components/ui/*`, galerías, `next.config.ts` y `tailwind.config.ts`: ignorarlos, pero ninguno nuevo en lo que tocaste).
- Revisar JSON de `locales/` con `node -e "require('./locales/...json')"`.
- Después de fusionar, confirmar que el deploy de Vercel quedó en verde.
