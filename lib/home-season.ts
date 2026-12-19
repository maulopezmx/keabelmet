/**
 * Temporada de la portada según el mes en La Paz. Se usa para ordenar las
 * tarjetas, elegir los paquetes y el aviso emergente sin tener que publicar
 * nada al cambiar de mes.
 *   - nov–dic: Sardine Run + paquetes de temporada.
 *   - ene–mar: ballena gris al frente.
 *   - resto: orden normal.
 */
export type HomeSeason = "sardine" | "gray-whale" | "default"

export function laPazMonth(now: Date = new Date()): number {
	// Solo en desarrollo: HOME_SEASON_MONTH=1 para ver la portada como en enero.
	if (process.env.NODE_ENV !== "production" && process.env.HOME_SEASON_MONTH) return Number(process.env.HOME_SEASON_MONTH)
	const m = new Intl.DateTimeFormat("en-US", { timeZone: "America/Mazatlan", month: "numeric" }).format(now)
	return Number(m)
}

export function homeSeason(month: number = laPazMonth()): HomeSeason {
	if (month === 11 || month === 12) return "sardine"
	if (month >= 1 && month <= 3) return "gray-whale"
	return "default"
}

/** Paquetes que se muestran en la portada: los de temporada en nov–dic; los del año mientras haya tiburón ballena (oct–abr). */
export function homePackageIds(month: number = laPazMonth()): string[] {
	if (month === 11 || month === 12) return ["temporada", "gran-temporada"]
	if (month === 10 || month <= 4) return ["duo-la-paz", "semana-baja"]
	return []
}
