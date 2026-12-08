import crypto from "node:crypto"
import { NextRequest, NextResponse } from "next/server"
import { GBP_SCOPE, gbpConfigured, gbpRedirectUri } from "@/lib/google-reviews"
import { isReservasRequest } from "@/lib/reservas-auth"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/** Paso 1: manda al dueño a Google para autorizar las respuestas a reseñas (requiere sesión del panel). */
export async function GET(req: NextRequest) {
	if (!isReservasRequest(req)) return NextResponse.redirect(new URL("/panel-reservas", req.url))
	if (!gbpConfigured()) return NextResponse.json({ error: "Faltan GBP_CLIENT_ID y GBP_CLIENT_SECRET en Vercel" }, { status: 400 })
	const state = crypto.randomBytes(16).toString("hex")
	const url = new URL("https://accounts.google.com/o/oauth2/v2/auth")
	url.search = new URLSearchParams({
		client_id: process.env.GBP_CLIENT_ID!,
		redirect_uri: gbpRedirectUri(req.nextUrl.origin),
		response_type: "code",
		scope: GBP_SCOPE,
		access_type: "offline",
		prompt: "consent",
		state,
	}).toString()
	const res = NextResponse.redirect(url)
	res.cookies.set("gr_state", state, { httpOnly: true, secure: true, sameSite: "lax", path: "/api/google-reviews", maxAge: 600 })
	return res
}
