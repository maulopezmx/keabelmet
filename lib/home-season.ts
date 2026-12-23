/**
 * Temporada de la portada según el mes en La Paz. Se usa para ordenar las
 * tarjetas, elegir los paquetes y el aviso emergente sin tener que publicar
 * nada al cambiar de mes.
 *   - nov–dic: Sardine Run + paquetes de temporada.
 *   - ene–mar: ballena gris al frente.
 *   - resto: orden normal.
 * Si el Sardine Run termina antes de fin de año, se agrega el mes a
 * SARDINE_ENDED_EARLY y la portada pasa desde ya a la temporada de ballena gris.
 */
export type HomeSeason = "sardine" | "gray-whale" | "default"

export function laPazMonth(now: Date = new Date()): number {
	// Solo en desarrollo: HOME_SEASON_MONTH=1 para ver la portada como en enero.
	if (process.env.NODE_ENV !== "production" && process.env.HOME_SEASON_MONTH) return Number(process.env.HOME_SEASON_MONTH)
	const m = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mazatlan", month: "numeric" }).format(now)
	return Number(m)
}

/** Meses (AAAA-MM, hora de La Paz) en que el Sardine Run ya terminó aunque sea nov–dic. */
const SARDINE_ENDED_EARLY = ["2026-12"]

export function sardineEndedEarly(now: Date = new Date()): boolean {
	const ym = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Mazatlan", year: "numeric", month: "2-digit" }).format(now).slice(0, 7)
	return SARDINE_ENDED_EARLY.includes(ym)
}

export function homeSeason(month: number = laPazMonth(), sardineOver: boolean = sardineEndedEarly()): HomeSeason {
	if ((month === 11 || month === 12) && sardineOver) return "gray-whale"
	if (month === 11 || month === 12) return "sardine"
	if (month >= 1 && month <= 3) return "gray-whale"
	return "default"
}

/**
 * Paquetes que se muestran en la portada: Sardine Run en nov–dic; ballena gris en ene–mar
 * (o desde que acaba el Sardine Run); los del año en octubre y abril (aún hay tiburón ballena).
 */
export function homePackageIds(month: number = laPazMonth(), sardineOver: boolean = sardineEndedEarly()): string[] {
	if ((month === 11 || month === 12) && !sardineOver) return ["temporada", "gran-temporada"]
	if (month === 11 || month === 12 || month <= 3) return ["ballenas", "gran-ballenas"]
	if (month === 10 || month === 4) return ["duo-la-paz", "semana-baja"]
	return []
}
