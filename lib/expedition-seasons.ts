/**
 * Temporadas y capacidad por expedición. Sirven para el selector de fecha
 * (bloquea meses fuera de temporada) y el máximo de personas por reserva.
 * months: array de meses permitidos (1=enero … 12=diciembre). null = todo el año.
 */
export interface SeasonInfo {
	months: number[] | null
	maxPeople: number
	/** Primer día (MM-DD) en que se vende dentro de la temporada, si no es el día 1 del primer mes. */
	opens?: string
	/** Etiqueta legible por idioma para mostrar la temporada. */
	label: Record<string, string>
}

const ALL_YEAR: Record<string, string> = {
	es: "Todo el año",
	en: "All year",
	fr: "Toute l'année",
	zh: "全年",
	de: "Ganzjährig",
	it: "Tutto l'anno",
}

export const SEASONS: Record<string, SeasonInfo> = {
	"safari-la-ventana": { months: null, maxPeople: 8, label: ALL_YEAR },
	"buceo-cabo-pulmo": { months: null, maxPeople: 8, label: ALL_YEAR },
	"buceo-la-paz": { months: null, maxPeople: 8, label: ALL_YEAR },
	"tour-espiritu-santo": { months: null, maxPeople: 10, label: ALL_YEAR },
	"scuba-discovery": { months: null, maxPeople: 6, label: ALL_YEAR },
	"certificacion-open-water": { months: null, maxPeople: 6, label: ALL_YEAR },
	"tiburon-ballena": {
		months: [10, 11, 12, 1, 2, 3, 4],
		maxPeople: 8,
		label: { es: "Octubre – abril", en: "October – April", fr: "Octobre – avril", zh: "10月至4月", de: "Oktober – April", it: "Ottobre – aprile" },
	},
	"tour-ballena-gris": {
		months: [1, 2, 3],
		maxPeople: 8,
		// Las ballenas empiezan a llegar a mediados de enero: antes no se vende.
		opens: "01-15",
		label: { es: "Mediados de enero – marzo", en: "Mid-January – March", fr: "Mi-janvier – mars", zh: "1月中旬至3月", ca: "Mitjan gener – març", de: "Mitte Januar – März", it: "Metà gennaio – marzo" },
	},
	"safari-bahia-magdalena": {
		months: [11, 12],
		maxPeople: 8,
		label: { es: "Noviembre – diciembre", en: "November – December", fr: "Novembre – décembre", zh: "11月至12月", de: "November – Dezember", it: "Novembre – dicembre" },
	},
}

const FALLBACK: SeasonInfo = { months: null, maxPeople: 8, label: ALL_YEAR }

export function getSeason(slug: string): SeasonInfo {
	return SEASONS[slug] ?? FALLBACK
}

/**
 * Cierre de temporada: entre from y to solo se venden lugares compartidos en las
 * fechas de `dates` (la lancha privada la arma el equipo aparte). Fuera de ese
 * rango la actividad se vende normal, así que la próxima temporada abre sola.
 */
const SHARED_ONLY_ON: Record<string, { from: string; to: string; dates: string[]; note: Record<string, string> }> = {
	"safari-bahia-magdalena": {
		from: "2026-12-19",
		to: "2026-12-31",
		dates: ["2026-12-30"],
		note: {
			es: "Última salida compartida del año: 30 de diciembre de 2026.",
			en: "Last shared departure of the year: December 30, 2026.",
			fr: "Dernière sortie partagée de l'année : 30 décembre 2026.",
			zh: "今年最后一次拼船出发：2026年12月30日。",
			ca: "Última sortida compartida de l'any: 30 de desembre de 2026.",
			de: "Letzte Gruppenfahrt des Jahres: 30. Dezember 2026.",
			it: "Ultima uscita condivisa dell'anno: 30 dicembre 2026.",
		},
	},
}

/** Días sin ninguna salida por clima: no se venden en la web, el carrito ni el bot. */
const NO_DEPARTURES: Record<string, Record<string, string>> = {
	"2026-12-27": {
		es: "El 27 de diciembre no hay salidas por el clima. Elige otra fecha.",
		en: "There are no departures on December 27 because of the weather. Please choose another date.",
		fr: "Pas de sortie le 27 décembre en raison de la météo. Choisissez une autre date.",
		zh: "因天气原因，12月27日没有出海行程。请选择其他日期。",
		ca: "El 27 de desembre no hi ha sortides per la meteorologia. Tria una altra data.",
		de: "Am 27. Dezember gibt es wegen des Wetters keine Ausfahrten. Bitte wähle ein anderes Datum.",
		it: "Il 27 dicembre non ci sono uscite a causa del meteo. Scegli un'altra data.",
	},
}

/** Aviso para el formulario si esa fecha no tiene salidas por clima; si no, "". */
export function noDeparturesNote(dateISO: string, locale: string): string {
	const note = NO_DEPARTURES[dateISO]
	return note ? (note[locale] ?? note.es) : ""
}

/** Salidas compartidas en una lancha más grande o más chica que la de siempre: lugares de ese día. */
const DEPARTURE_CAPACITY: Record<string, Record<string, number>> = {
	"tiburon-ballena": { "2026-12-28": 13 },
}

/** Lugares de la salida compartida de ese día (el máximo por reserva sigue siendo maxPeople). */
export function departureCapacity(slug: string, dateISO: string): number {
	return DEPARTURE_CAPACITY[slug]?.[dateISO] ?? getSeason(slug).maxPeople
}

/** La fecha está en temporada, pero ese día ya no se venden lugares compartidos. */
export function isSharedClosed(slug: string, dateISO: string): boolean {
	const rule = SHARED_ONLY_ON[slug]
	return !!rule && dateISO >= rule.from && dateISO <= rule.to && !rule.dates.includes(dateISO)
}

/** Valida que una fecha ISO (yyyy-mm-dd) caiga en temporada y esté a la venta. */
export function isDateInSeason(slug: string, dateISO: string): boolean {
	if (NO_DEPARTURES[dateISO] || isSharedClosed(slug, dateISO)) return false
	const season = getSeason(slug)
	if (!season.months) return true
	const month = Number(dateISO.slice(5, 7))
	if (!season.months.includes(month)) return false
	return !(season.opens && month === Number(season.opens.slice(0, 2)) && dateISO.slice(5) < season.opens)
}

/** Aviso de fechas para el formulario (p. ej. la última salida del año) mientras quede alguna; si no, "". */
export function dateNote(slug: string, locale: string, todayISO = new Date().toISOString().slice(0, 10)): string {
	const rule = SHARED_ONLY_ON[slug]
	if (!rule || todayISO < rule.from || !rule.dates.some((d) => d > todayISO)) return ""
	return rule.note[locale] ?? rule.note.es
}

/** Por qué no se vende esa fecha, en español (para el bot). */
export function closedReason(slug: string, dateISO: string): string {
	if (NO_DEPARTURES[dateISO]) return "NO HAY NINGUNA SALIDA ese día por el clima. Ofrece otra fecha"
	if (isSharedClosed(slug, dateISO))
		return `YA NO HAY SALIDA COMPARTIDA ese día. Única fecha compartida que queda este año: ${SHARED_ONLY_ON[slug].dates.join(", ")}. La lancha privada la revisa el equipo (pasar_a_humano)`
	return `FUERA DE TEMPORADA (${seasonLabel(slug, "es")})`
}

export function seasonLabel(slug: string, locale: string): string {
	const season = getSeason(slug)
	return season.label[locale] ?? season.label.es
}
