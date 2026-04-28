import { NextResponse } from "next/server"
import { headers } from "next/headers"

export async function GET() {
  const h = await headers()
  const country = h.get("x-vercel-ip-country") ?? ""
  return NextResponse.json(
    { country: country.toUpperCase() },
    { headers: { "Cache-Control": "no-store" } },
  )
}
