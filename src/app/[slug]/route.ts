import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { RESERVED_SLUGS } from "@/lib/utils"

export const runtime = "edge"

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://wukqotiuxvverydciskv.supabase.co"
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1a3FvdGl1eHZ2ZXJ5ZGNpc2t2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwNjQ1NDQsImV4cCI6MjEwMDY0MDU0NH0.EbUTcLFXx-O7sdYkab3xKqxtlgSieSsoQYJho8HcFUM"

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

function parseDevice(ua: string): "mobile" | "tablet" | "desktop" {
  if (/tablet|ipad|playbook|silk/i.test(ua)) return "tablet"
  if (/mobile|iphone|ipod|android.*mobile|blackberry|opera mini|iemobile/i.test(ua)) return "mobile"
  return "desktop"
}

function parseBrowser(ua: string): string {
  if (/edg/i.test(ua)) return "Edge"
  if (/opr|opera/i.test(ua)) return "Opera"
  if (/firefox|fxios/i.test(ua)) return "Firefox"
  if (/crios|chrome/i.test(ua)) return "Chrome"
  if (/safari/i.test(ua) && !/chrome/i.test(ua)) return "Safari"
  return "Other"
}

function parseOS(ua: string): string {
  if (/windows/i.test(ua)) return "Windows"
  if (/mac os|macintosh/i.test(ua) && !/iphone|ipad/i.test(ua)) return "macOS"
  if (/iphone|ipad|ipod/i.test(ua)) return "iOS"
  if (/android/i.test(ua)) return "Android"
  if (/linux/i.test(ua)) return "Linux"
  return "Other"
}

async function resolveGeo(request: NextRequest, ip: string) {
  const vercelCountry = request.headers.get("x-vercel-ip-country")
  const vercelCity = request.headers.get("x-vercel-ip-city")

  if (vercelCountry && vercelCountry !== "XX") {
    return {
      country: vercelCountry,
      city: vercelCity ? decodeURIComponent(vercelCity) : "Unknown",
    }
  }

  if (ip && ip !== "127.0.0.1" && ip !== "::1") {
    try {
      const res = await fetch(`http://ip-api.com/json/${ip}?fields=country,city,countryCode`, {
        signal: AbortSignal.timeout(2000),
      })
      if (res.ok) {
        const data = await res.json()
        return {
          country: data.countryCode || data.country || "Unknown",
          city: data.city || "Unknown",
        }
      }
    } catch {}
  }

  return { country: "Unknown", city: "Unknown" }
}

function selectABUrl(abUrls: { url: string; weight: number }[]): string {
  const totalWeight = abUrls.reduce((sum, v) => sum + (v.weight || 50), 0)
  let random = Math.random() * totalWeight
  for (const variant of abUrls) {
    random -= variant.weight || 50
    if (random <= 0) return variant.url
  }
  return abUrls[0].url
}

function resolveSmartRedirect(link: any, country: string, device: string): string {
  if (link.geo_targets && typeof link.geo_targets === "object") {
    const geoUrl = link.geo_targets[country] || link.geo_targets[country.toUpperCase()]
    if (geoUrl) return geoUrl
  }

  if (link.device_targets && typeof link.device_targets === "object") {
    const deviceUrl = link.device_targets[device]
    if (deviceUrl) return deviceUrl
  }

  if (link.ab_enabled && Array.isArray(link.ab_urls) && link.ab_urls.length > 0) {
    return selectABUrl(link.ab_urls)
  }

  return link.original_url
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const cleanSlug = slug.trim()

  if (RESERVED_SLUGS.has(cleanSlug.toLowerCase()) || cleanSlug.includes('.')) {
    return NextResponse.next()
  }

  try {
    // 1. Try bio_pages by slug (case-insensitive)
    let { data: bioPage } = await supabase
      .from("bio_pages")
      .select("*")
      .ilike("slug", cleanSlug)
      .maybeSingle()

    // 2. Try bio_pages by user_id matching profiles.username
    if (!bioPage) {
      const { data: prof } = await supabase
        .from("profiles")
        .select("*")
        .ilike("username", cleanSlug)
        .maybeSingle()

      if (prof) {
        const { data: bioByProf } = await supabase
          .from("bio_pages")
          .select("*")
          .eq("user_id", prof.id)
          .maybeSingle()

        if (bioByProf) {
          bioPage = bioByProf
        } else {
          bioPage = {
            id: prof.id,
            user_id: prof.id,
            slug: prof.username || cleanSlug,
            title: prof.full_name || prof.username || cleanSlug,
            description: prof.bio || "",
            avatar: prof.avatar_url || "",
            theme: "glass",
            icon_color: "#ff4d00"
          }
        }
      }
    }

    if (bioPage) {
      return renderBioPage(bioPage, cleanSlug, request)
    }

    // 3. Try short links table
    const { data: link, error: linkErr } = await supabase
      .from("links")
      .select("*")
      .ilike("slug", cleanSlug)
      .eq("is_active", true)
      .maybeSingle()

    if (link) {
      if (link.expires_at && new Date(link.expires_at) < new Date()) {
        return new NextResponse(renderExpired(cleanSlug), {
          status: 410,
          headers: { "Content-Type": "text/html" },
        })
      }

      if (link.password_hash) {
        const { searchParams } = new URL(request.url)
        const providedPassword = searchParams.get("pw")
        if (providedPassword !== link.password_hash) {
          return new NextResponse(renderPasswordPage(cleanSlug), {
            status: 401,
            headers: { "Content-Type": "text/html" },
          })
        }
      }

      const headers = request.headers
      const userAgent = headers.get("user-agent") || ""
      const referer = headers.get("referer") || ""
      const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim()
        || headers.get("x-real-ip") || ""

      const { searchParams } = new URL(request.url)
      const utmSource = searchParams.get("utm_source")
      const utmMedium = searchParams.get("utm_medium")
      const utmCampaign = searchParams.get("utm_campaign")

      const device = parseDevice(userAgent)
      const browser = parseBrowser(userAgent)
      const os = parseOS(userAgent)
      const geo = await resolveGeo(request, ip)

      const isBot = /bot|facebookexternalhit|whatsapp|slack|twitter|telegram|discord|googlebot|crawler|bingbot|yandex/i.test(userAgent)

      if (isBot) {
        const ogTitle = link.og_title || `${link.slug} | Wyori`
        const ogDesc = link.og_description || "Branded short link powered by Wyori"
        const ogImg = link.og_image || ""
        return new NextResponse(`<!DOCTYPE html><html><head>
          <title>${ogTitle}</title>
          <meta property="og:title" content="${ogTitle}" />
          <meta property="og:description" content="${ogDesc}" />
          ${ogImg ? `<meta property="og:image" content="${ogImg}" />` : ""}
          <meta property="twitter:card" content="summary_large_image" />
          <meta http-equiv="refresh" content="0;url=${link.original_url}" />
        </head><body>Redirecting...</body></html>`, {
          headers: { "Content-Type": "text/html" },
        })
      }

      const destination = resolveSmartRedirect(link, geo.country, device)

      supabase.from("clicks").insert({
        link_id: link.id,
        ip_hash: ip ? hashIP(ip) : null,
        country: geo.country,
        city: geo.city,
        device_type: device,
        browser,
        os,
        referrer: referer ? referer.substring(0, 500) : "Direct",
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        user_agent: userAgent.substring(0, 500),
      }).then(() => {})

      return NextResponse.redirect(destination, { status: 302 })
    }

    // 4. Server-Side Fetch Fallback to dashboard.wyori.app
    const proxyRes = await fetch(`https://dashboard.wyori.app/${cleanSlug}`, {
      headers: {
        'Accept': 'text/html',
        'User-Agent': request.headers.get('user-agent') || 'WyoriProxy'
      }
    })

    if (proxyRes.ok) {
      const htmlText = await proxyRes.text()
      return new NextResponse(htmlText, {
        status: proxyRes.status,
        headers: { 'Content-Type': 'text/html; charset=utf-8' }
      })
    }

    return new NextResponse(render404(cleanSlug), {
      status: 404,
      headers: { "Content-Type": "text/html" },
    })
  } catch (err: any) {
    console.error("Redirect error:", err)
    try {
      const fallbackRes = await fetch(`https://dashboard.wyori.app/${slug}`, {
        headers: { 'Accept': 'text/html' }
      })
      if (fallbackRes.ok) {
        const text = await fallbackRes.text()
        return new NextResponse(text, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
      }
    } catch {}

    return new NextResponse(render404(slug), { status: 404, headers: { "Content-Type": "text/html" } })
  }
}

function hashIP(ip: string): string {
  let hash = 0
  for (let i = 0; i < ip.length; i++) {
    const char = ip.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  return hash.toString(36)
}

function render404(slug: string): string {
  return `<!DOCTYPE html><html><head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Link Not Found — Wyori</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:-apple-system,system-ui,sans-serif;background:#fafafa;display:flex;align-items:center;justify-content:center;min-height:100vh;color:#0a0a0c}.c{text-align:center;padding:40px}.c h1{font-size:72px;font-weight:800;color:#ff4d00;margin-bottom:8px}.c p{font-size:16px;color:#52525b;margin-bottom:24px}.c a{color:#ff4d00;text-decoration:none;font-weight:600}</style>
  </head><body><div class="c"><h1>404</h1><p>The link <strong>/${slug}</strong> doesn't exist.</p><a href="/">← Back to Wyori</a></div></body></html>`
}

function renderExpired(slug: string): string {
  return `<!DOCTYPE html><html><head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Link Expired — Wyori</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:-apple-system,system-ui,sans-serif;background:#fafafa;display:flex;align-items:center;justify-content:center;min-height:100vh;color:#0a0a0c}.c{text-align:center;padding:40px}.c h1{font-size:48px;font-weight:800;margin-bottom:8px}.c p{font-size:16px;color:#52525b;margin-bottom:24px}.c a{color:#ff4d00;text-decoration:none;font-weight:600}</style>
  </head><body><div class="c"><h1>Expired</h1><p>The link <strong>/${slug}</strong> is no longer active.</p><a href="/">← Back to Wyori</a></div></body></html>`
}

function renderPasswordPage(slug: string): string {
  return `<!DOCTYPE html><html><head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Protected Link — Wyori</title>
    <style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:-apple-system,system-ui,sans-serif;background:#fafafa;display:flex;align-items:center;justify-content:center;min-height:100vh}.c{text-align:center;padding:40px;max-width:380px;width:100%}.c h2{font-size:20px;font-weight:700;margin-bottom:6px;color:#0a0a0c}.c p{font-size:14px;color:#52525b;margin-bottom:20px}form{display:flex;gap:8px}input{flex:1;padding:12px 14px;border:1px solid #e4e4e7;border-radius:10px;font-size:14px;outline:none}input:focus{border-color:#ff4d00}button{padding:12px 20px;border:none;background:#ff4d00;color:#fff;border-radius:10px;font-weight:600;font-size:14px;cursor:pointer}</style>
  </head><body><div class="c"><h2>🔒 Protected Link</h2><p>Enter the password to continue.</p>
    <form onsubmit="window.location.href='/${slug}?pw='+document.getElementById('pw').value;return false;">
      <input id="pw" type="password" placeholder="Password" autofocus />
      <button type="submit">Go</button>
    </form>
  </div></body></html>`
}

async function renderBioPage(bioPage: any, slug: string, request: NextRequest) {
  const { data: buttons } = await supabase
    .from("bio_buttons")
    .select("*")
    .eq("bio_page_id", bioPage.id)
    .order("sort_order", { ascending: true })

  const theme = getThemeStyles(bioPage.theme || "glass")
  const isAdapt = bioPage.bg_color_adapt
  const cardBg = isAdapt ? "rgba(255,255,255,0.75)" : theme.cardBg
  const cardBorder = isAdapt ? "1px solid rgba(255,255,255,0.45)" : theme.cardBorder
  const textColor = isAdapt ? "#0f172a" : theme.text
  const accent = isAdapt ? "#ff4d00" : theme.accent
  const iconColor = bioPage.icon_color || accent

  const titleFont = bioPage.title_font || "Satoshi"
  const bioFont = bioPage.bio_font || "Satoshi"
  const fonts = Array.from(new Set([titleFont, bioFont]))
  const fontHref = `https://fonts.googleapis.com/css2?family=${fonts.map(f => f.replace(/ /g, "+") + ":wght@400;600;700;800").join("&family=")}&display=swap`

  let titleShadow = "none"
  if (bioPage.title_shadow === "subtle") titleShadow = "0 2px 4px rgba(0,0,0,0.3)"
  else if (bioPage.title_shadow === "neon") titleShadow = `0 0 6px ${accent}, 0 0 12px ${accent}`

  const buttonsHtml = (buttons || []).map(b => `
    <a href="https://dashboard.wyori.app/${slug}/click?btn=${b.id}&url=${encodeURIComponent(b.url)}" target="_blank" class="bio-btn">
      <span class="bio-btn-icon">${renderIcon(b.icon, iconColor)}</span>
      <span class="bio-btn-title">${escapeHtml(b.title)}</span>
      <svg class="arrow" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2.5" fill="none"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    </a>
  `).join("")

  const embedsHtml = bioPage.show_embeds !== false ? `
    ${bioPage.spotify_embed ? `<div class="embed"><iframe src="${toEmbed(bioPage.spotify_embed, "spotify")}" width="100%" height="80" frameBorder="0" allow="encrypted-media"></iframe></div>` : ""}
    ${bioPage.youtube_embed ? `<div class="embed"><iframe width="100%" height="200" src="${toEmbed(bioPage.youtube_embed, "youtube")}" frameBorder="0" allowFullScreen></iframe></div>` : ""}
  ` : ""

  const leadHtml = bioPage.show_lead_form ? `
    <div class="lead"><h3>Stay in the Loop</h3><p>Get updates to your inbox.</p>
      <form onsubmit="event.preventDefault();this.querySelector('button').textContent='Joined!';this.reset()"><input type="email" placeholder="your@email.com" required /><button type="submit">Join</button></form>
    </div>` : ""

  const html = `<!DOCTYPE html><html lang="en"><head>
    <meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${escapeHtml(bioPage.title || "My Profile")}</title>
    <meta property="og:title" content="${escapeHtml(bioPage.title || "")}" />
    <meta property="og:description" content="${escapeHtml(bioPage.description || "")}" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="${fontHref}" rel="stylesheet">
    <style>
      :root{--bg:${theme.bg};--card:${cardBg};--border:${cardBorder};--text:${textColor};--accent:${accent}}
      *{margin:0;padding:0;box-sizing:border-box}
      body{background:var(--bg);color:var(--text);font-family:'${bioFont}',sans-serif;display:flex;flex-direction:column;align-items:center;min-height:100vh;padding:48px 20px;position:relative}
      .bg{position:fixed;inset:0;z-index:-1;background-image:url('${bioPage.bg_image_url || ""}');background-size:cover;background-position:center;filter:blur(${bioPage.bg_blur || 0}px) brightness(${bioPage.bg_brightness ?? 100}%);transform:scale(1.05)}
      .bg-overlay{position:fixed;inset:0;z-index:-1;background-color:rgba(0,0,0,${(bioPage.bg_overlay || 0) / 100});pointer-events:none}
      .container{width:100%;max-width:560px;display:flex;flex-direction:column;align-items:center;gap:20px}
      .avatar{width:88px;height:88px;border-radius:50%;border:3px solid var(--accent);object-fit:cover;box-shadow:0 8px 30px rgba(0,0,0,0.25)}
      .title{font-family:'${titleFont}',sans-serif;font-size:24px;font-weight:800;letter-spacing:-0.02em;text-shadow:${titleShadow};color:${bioPage.title_color || textColor};text-align:center}
      .desc{font-size:14px;line-height:1.6;text-align:center;max-width:380px;opacity:0.8;color:${bioPage.bio_color || textColor}}
      .links{width:100%;display:flex;flex-direction:column;gap:10px}
      .bio-btn{display:flex;align-items:center;gap:14px;padding:15px 18px;background:var(--card);border:var(--border);border-radius:14px;color:var(--text);text-decoration:none;font-weight:600;font-size:14px;transition:all 0.2s;backdrop-filter:blur(10px);box-shadow:0 4px 16px rgba(0,0,0,0.08)}
      .bio-btn:hover{transform:translateY(-2px);border-color:var(--accent);box-shadow:0 8px 24px rgba(0,0,0,0.12)}
      .bio-btn-icon{display:flex;align-items:center}
      .bio-btn-title{flex:1}
      .arrow{opacity:0.3;transition:all 0.2s}.bio-btn:hover .arrow{opacity:1;transform:translateX(3px);stroke:var(--accent)}
      .embed{border-radius:14px;overflow:hidden;border:var(--border);box-shadow:0 4px 16px rgba(0,0,0,0.08)}
      .lead{width:100%;background:var(--card);border:var(--border);padding:24px;border-radius:16px;text-align:center;backdrop-filter:blur(10px)}
      .lead h3{font-size:15px;font-weight:700;margin-bottom:4px}.lead p{font-size:12px;opacity:0.6;margin-bottom:14px}
      .lead form{display:flex;gap:8px}.lead input{flex:1;min-width:0;height:40px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.15);color:#fff;padding:0 14px;font-size:13px;outline:none}.lead button{background:var(--accent);color:#fff;border:none;border-radius:10px;font-size:13px;font-weight:700;padding:0 18px;cursor:pointer}
      .footer{margin-top:28px;font-size:11px;font-weight:600;opacity:0.5}
    </style>
  </head><body>
    ${bioPage.bg_image_url ? `<div class="bg"></div><div class="bg-overlay"></div>` : ""}
    <div class="container">
      <img class="avatar" src="${bioPage.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}" alt="" />
      <h1 class="title">${escapeHtml(bioPage.title || "My Profile")}</h1>
      ${bioPage.description ? `<p class="desc">${escapeHtml(bioPage.description)}</p>` : ""}
      <div class="links">${buttonsHtml}</div>
      ${embedsHtml}
      ${leadHtml}
      <div class="footer">wyori.app</div>
    </div>
  </body></html>`

  return new NextResponse(html, { headers: { "Content-Type": "text/html; charset=utf-8" } })
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
}

function renderIcon(name: string, color: string): string {
  const c = color
  const icons: Record<string, string> = {
    music: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="${c}" stroke-width="2" fill="none"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    video: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="${c}" stroke-width="2" fill="none"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="${c}" stroke-width="2" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="${c}" stroke-width="2" fill="none"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    link: `<svg viewBox="0 0 24 24" width="18" height="18" stroke="${c}" stroke-width="2" fill="none"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  }
  return icons[name?.toLowerCase()] || icons.link
}

function toEmbed(url: string, type: "spotify" | "youtube"): string {
  if (!url) return ""
  if (type === "spotify") {
    if (url.includes("/embed/")) return url
    return url.replace("open.spotify.com/", "open.spotify.com/embed/")
  }
  if (url.includes("youtube.com/embed/")) return url
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/").pop()?.split("?")[0]
    return `https://www.youtube.com/embed/${id}`
  }
  const match = url.match(/[?&]v=([^&#]+)/)
  if (match) return `https://www.youtube.com/embed/${match[1]}`
  return url
}

function getThemeStyles(theme: string) {
  const themes: Record<string, { bg: string; cardBg: string; cardBorder: string; text: string; accent: string }> = {
    glass: { bg: "radial-gradient(ellipse at top, #1e1b4b 0%, #09090b 80%)", cardBg: "rgba(255,255,255,0.03)", cardBorder: "1px solid rgba(255,255,255,0.08)", text: "#fafafa", accent: "#a855f7" },
    neon: { bg: "linear-gradient(160deg, #0a0118 0%, #030008 100%)", cardBg: "rgba(168,85,247,0.05)", cardBorder: "1px solid rgba(168,85,247,0.2)", text: "#f5f3ff", accent: "#a78bfa" },
    minimal: { bg: "#09090b", cardBg: "rgba(255,255,255,0.02)", cardBorder: "1px solid rgba(255,255,255,0.06)", text: "#fafafa", accent: "#fafafa" },
    sunset: { bg: "linear-gradient(135deg, #120405 0%, #060101 100%)", cardBg: "rgba(251,146,60,0.04)", cardBorder: "1px solid rgba(251,146,60,0.12)", text: "#ffedd5", accent: "#fb923c" },
    ocean: { bg: "linear-gradient(145deg, #021526 0%, #030712 100%)", cardBg: "rgba(56,189,248,0.03)", cardBorder: "1px solid rgba(56,189,248,0.12)", text: "#e0f2fe", accent: "#38bdf8" },
    forest: { bg: "linear-gradient(150deg, #022c22 0%, #020617 100%)", cardBg: "rgba(52,211,153,0.03)", cardBorder: "1px solid rgba(52,211,153,0.12)", text: "#d1fae5", accent: "#34d399" },
  }
  return themes[theme] || themes.glass
}
