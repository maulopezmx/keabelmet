import { NextResponse, type NextRequest } from "next/server"
import { isPrivateBooking, listBookings } from "@/lib/bookings"
import { kvConfigured } from "@/lib/kv"
import { departureCapacity } from "@/lib/expedition-seasons"
import { getExperience } from "@/constants/experiences"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

/**
 * Lugares libres de una salida compartida (p. ej. el aviso de la portada):
 * cupo de la expedición menos las personas de las reservas compartidas activas de ese día.
 * Solo devuelve números, nunca datos de clientes.
 */
export async function GET(req: NextRequest) {
	const slug = req.nextUrl.searchParams.get("slug") ?? ""
	const date = req.nextUrl.searchParams.get("date") ?? ""
	if (!getExperience(slug) || !DATE_RE.test(date)) return NextResponse.json({ error: "Parámetros inválidos" }, { status: 400 })
	if (!kvConfigured()) return NextResponse.json({ error: "Sin datos" }, { status: 503 })
	const capacity = departureCapacity(slug, date)
	// Los privados van en su propia lancha: no ocupan lugares del compartido.
	const booked = (await listBookings())
		.filter((b) => b.status === "active" && b.activity === slug && b.dateISO === date && !isPrivateBooking(b))
		.reduce((a, b) => a + Math.max(0, b.people || 0), 0)
	return NextResponse.json(
		{ capacity, booked, left: Math.max(0, capacity - booked) },
		{ headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
	)
}
