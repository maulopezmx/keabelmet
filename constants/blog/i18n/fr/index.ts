import type { BlogPostContent } from "@/lib/blog/types"
import { comoIrSardineRun } from "./como-ir-sardine-run"
import { cuandoViajarDesdeEuropa } from "./cuando-viajar-desde-europa"
import { llegarLaPazDesdeEuropa } from "./llegar-la-paz-desde-europa"
import { mejorEpocaLaPaz } from "./mejor-epoca-la-paz"
import { mejoresToursLaPaz } from "./mejores-tours-la-paz"
import { queHacerLaVentana } from "./que-hacer-la-ventana"
import { safariMarinoLaVentana } from "./safari-marino-la-ventana"
import { snorkelEnLaPaz } from "./snorkel-en-la-paz"
import { tiburonBallenaTemporada } from "./tiburon-ballena-temporada"
import { tourBallenaGrisPuertoChale } from "./tour-ballena-gris-puerto-chale"
import { tourEspirituSantoGuia } from "./tour-espiritu-santo-guia"
import { tourTiburonBallenaLaPaz } from "./tour-tiburon-ballena-la-paz"
import { vuelosCanadaLosCabos } from "./vuelos-canada-los-cabos"
import { vuelosMontreal } from "./vuelos-montreal"
import { vuelosParis } from "./vuelos-paris"

/** Generado con `npx tsx scripts/blog-i18n.mts index`. */
export const fr: Record<string, BlogPostContent> = {
	"como-ir-sardine-run": comoIrSardineRun,
	"cuando-viajar-desde-europa": cuandoViajarDesdeEuropa,
	"llegar-la-paz-desde-europa": llegarLaPazDesdeEuropa,
	"mejor-epoca-la-paz": mejorEpocaLaPaz,
	"mejores-tours-la-paz": mejoresToursLaPaz,
	"que-hacer-la-ventana": queHacerLaVentana,
	"safari-marino-la-ventana": safariMarinoLaVentana,
	"snorkel-en-la-paz": snorkelEnLaPaz,
	"tiburon-ballena-temporada": tiburonBallenaTemporada,
	"tour-ballena-gris-puerto-chale": tourBallenaGrisPuertoChale,
	"tour-espiritu-santo-guia": tourEspirituSantoGuia,
	"tour-tiburon-ballena-la-paz": tourTiburonBallenaLaPaz,
	"vuelos-canada-los-cabos": vuelosCanadaLosCabos,
	"vuelos-montreal": vuelosMontreal,
	"vuelos-paris": vuelosParis,
}
