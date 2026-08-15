import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export const runtime = "edge"

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://wukqotiuxvverydciskv.supabase.co"
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1a3FvdGl1eHZ2ZXJ5ZGNpc2t2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNjQ1NDQsImV4cCI6MjEwMDY0MDU0NH0.EbUTcLFXx-O7sdYkab3xKqxtlgSieSsoQYJho8HcFUM"

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { searchParams } = new URL(request.url)
  const buttonId = searchParams.get("btn")
  const destinationUrl = searchParams.get("url")

  if (!buttonId || !destinationUrl) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 })
  }

  const headers = request.headers
  const userAgent = headers.get("user-agent") || ""
  const referer = headers.get("referer") || ""
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || ""

  const device = /mobile/i.test(userAgent) ? "mobile" : /tablet/i.test(userAgent) ? "tablet" : "desktop"
  const browser = /edg/i.test(userAgent) ? "Edge" : /firefox/i.test(userAgent) ? "Firefox" : /chrome/i.test(userAgent) ? "Chrome" : /safari/i.test(userAgent) ? "Safari" : "Other"

  let country = "Unknown"
  let city = "Unknown"
  const vercelCountry = headers.get("x-vercel-ip-country")
  const vercelCity = headers.get("x-vercel-ip-city")

  if (vercelCountry && vercelCountry !== "XX") {
    country = vercelCountry
    city = vercelCity ? decodeURIComponent(vercelCity) : "Unknown"
  } else if (ip && ip !== "127.0.0.1") {
    try {
      const res = await fetch(`http://ip-api.com/json/${ip}?fields=countryCode,city`, { signal: AbortSignal.timeout(1500) })
      if (res.ok) {
        const data = await res.json()
        country = data.countryCode || "Unknown"
        city = data.city || "Unknown"
      }
    } catch {}
  }

  supabase.from("bio_button_clicks").insert({
    bio_button_id: buttonId,
    ip_hash: ip ? hashIP(ip) : null,
    country,
    city,
    device_type: device,
    browser,
    referrer: referer ? referer.substring(0, 500) : "Direct",
  }).then(() => {})

  let target = destinationUrl
  if (!/^https?:\/\//i.test(target)) {
    target = `https://${target}`
  }
  return NextResponse.redirect(target, { status: 302 })
}

function hashIP(ip: string): string {
  let hash = 0
  for (let i = 0; i < ip.length; i++) {
    hash = ((hash << 5) - hash) + ip.charCodeAt(i)
    hash |= 0
  }
  return hash.toString(36)
}
