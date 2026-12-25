import type { Booking } from "@/lib/bookings"

/**
 * Qué fecha manda para los recordatorios: la del panel de reservas. La metadata
 * de Stripe guarda la fecha original de la compra y no cambia cuando una reserva
 * se mueve, así que solo sirve de respaldo si el pago no está en el panel.
 */

/** Reservas del panel agrupadas por pago de Stripe. */
export function groupByPayment(bookings: Booking[]): Map<string, Booking[]> {
	const out = new Map<string, Booking[]>()
	for (const b of bookings) {
		if (!b.piId) continue
		const list = out.get(b.piId)
		if (list) list.push(b)
		else out.set(b.piId, [b])
	}
	return out
}

/**
 * Decide si a un pago le toca recordatorio para `dateISO`.
 * - En el panel: solo si tiene una reserva activa ese día (movida o cancelada = no).
 * - Fuera del panel: se respeta la fecha original de Stripe.
 */
export function reminderFor(rows: Booking[] | undefined, originalISO: string | undefined, dateISO: string): { send: boolean; booking?: Booking } {
	if (!rows?.length) return { send: originalISO === dateISO }
	const booking = rows.find((b) => b.status === "active" && b.dateISO === dateISO)
	return booking ? { send: true, booking } : { send: false }
}

/**
 * La marca guarda la fecha avisada: si la reserva se mueve, el recordatorio de la
 * fecha nueva sí sale. Las marcas viejas ("1") eran para la fecha original.
 */
export function alreadyReminded(mark: string | undefined, originalISO: string | undefined, dateISO: string): boolean {
	return mark === dateISO || (mark === "1" && originalISO === dateISO)
}
