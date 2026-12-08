import { NextRequest, NextResponse } from "next/server"
import { runGoogleReviews } from "@/lib/google-reviews"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 300

/** Diario: responde solas las reseñas de 4–5★ en Google; las de 3★ o menos se las avisa al dueño. */
async function run(req: NextRequest) {
	const secret = process.env.CRON_SECRET
	if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
		return NextResponse.json({ error: "no autorizado" }, { status: 401 })
	}
	try {
		return NextResponse.json(await runGoogleReviews())
	} catch (err) {
		return NextResponse.json({ error: err instanceof Error ? err.message : "error" }, { status: 500 })
	}
}

export async function GET(req: NextRequest) {
	return run(req)
}
