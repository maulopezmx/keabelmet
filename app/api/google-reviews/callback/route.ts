import { NextRequest, NextResponse } from "next/server"
import { safeKeyEqual } from "@/lib/deal"
import { gbpRedirectUri, runGoogleReviews, saveRefreshToken } from "@/lib/google-reviews"
import { isReservasRequest } from "@/lib/reservas-auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

const page = (msg: string, status = 200) =>
	new NextResponse(`<!doctype html><meta charset="utf-8"><body style="font-family:system-ui;max-width:520px;margin:40px auto;padding:0 16px"><h2>Reseñas de Google</h2><p>${msg}</p></body>`, {
		status,
		headers: { "Content-Type": "text/html; charset=utf-8" },
	})

/** Paso 2: Google regresa con un código; lo cambiamos por el refresh token y lo guardamos (no se muestra). */
export async function GET(req: NextRequest) {
	if (!isReservasRequest(req)) return page("Entra primero al panel de reservas.", 401)
	const code = req.nextUrl.searchParams.get("code") ?? ""
	const state = req.nextUrl.searchParams.get("state") ?? ""
	const saved = req.cookies.get("gr_state")?.value ?? ""
	if (req.nextUrl.searchParams.get("error")) return page(`Google no autorizó: ${req.nextUrl.searchParams.get("error")}`, 400)
	if (!code || !saved || !safeKeyEqual(state, saved)) return page("La autorización expiró. Vuelve a intentarlo.", 400)

	const res = await fetch("https://oauth2.googleapis.com/token", {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: new URLSearchParams({
			code,
			client_id: process.env.GBP_CLIENT_ID ?? "",
			client_secret: process.env.GBP_CLIENT_SECRET ?? "",
			redirect_uri: gbpRedirectUri(req.nextUrl.origin),
			grant_type: "authorization_code",
		}),
	})
	const j = (await res.json()) as { refresh_token?: string; error_description?: string; error?: string }
	if (!j.refresh_token) return page(`No recibí el permiso de Google (${j.error_description || j.error || res.status}).`, 400)
	await saveRefreshToken(j.refresh_token)

	// Prueba sin publicar nada: confirma que la API responde.
	let check = ""
	try {
		const r = await runGoogleReviews({ dryRun: true })
		check = r.errors.length ? `Conectado, pero Google respondió: ${r.errors[0]}` : `Conectado. Reseñas sin respuesta ahora: ${r.checked}.`
	} catch (err) {
		check = `Conectado, pero la API todavía no responde: ${err instanceof Error ? err.message : "error"} (puede que Google aún no apruebe el acceso).`
	}
	const out = page(`✅ Listo. ${check}`)
	out.cookies.set("gr_state", "", { path: "/api/google-reviews", maxAge: 0 })
	return out
}
