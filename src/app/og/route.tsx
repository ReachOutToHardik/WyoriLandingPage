import { ImageResponse } from 'next/og'
import { ALL_TOOLS, FORMAT_PAGES } from '@/lib/toolsCatalog'
import { POSTS } from '@/lib/blogPosts'
import { IMAGE_TARGETS } from '@/lib/imageCompressionTargets'
import { CALCULATOR_TOOLS } from '@/lib/calculatorToolsData'

/**
 * Per-page social preview image: /og?p=/tools/pitch-changer
 * Only paths that exist on the site are rendered (title looked up from the catalog),
 * so nobody can make wyori.app-branded images with arbitrary text.
 */
// Fixed pages. Hindi uses English text: the image renderer has no Devanagari font.
const STATIC: Record<string, { title: string; sub: string; label: string }> = {
  '/': { title: 'Free tools that run in your browser', sub: 'Audio · PDF · Image · Calculators — no upload, no signup', label: 'wyori.app' },
  '/tools': { title: 'All free tools', sub: 'Audio, PDF, image and everyday calculators', label: 'wyori.app' },
  '/blog': { title: 'Guides', sub: 'Quick how-tos for audio, PDF and image jobs', label: 'Guides' },
  '/about': { title: 'About Wyori', sub: 'Free browser tools that keep your files on your device', label: 'wyori.app' },
  '/contact': { title: 'Contact Wyori', sub: 'Questions, ideas or problems with a tool', label: 'wyori.app' },
  '/privacy': { title: 'Privacy Policy', sub: 'Your files are processed on your device', label: 'wyori.app' },
  '/terms': { title: 'Terms of Use', sub: 'Simple terms for Wyori free browser tools', label: 'wyori.app' },
  '/url-shortener': { title: 'URL Shortener', sub: 'Branded short links by Wyori', label: 'wyori.app' },
  '/es': { title: 'Herramientas de audio gratis', sub: 'Cortar, acelerar, subir volumen y convertir a MP3', label: 'Español' },
  '/id': { title: 'Alat audio gratis', sub: 'Potong, ubah kecepatan, perkeras volume, konversi ke MP3', label: 'Bahasa Indonesia' },
  '/hi': { title: 'Free audio tools in Hindi', sub: 'Audio cutter, speed changer, volume booster, MP3 converter', label: 'Hindi' },
}

function lookup(path: string): { title: string; sub: string; label: string } | null {
  if (STATIC[path]) return STATIC[path]
  const tool = ALL_TOOLS.find((t) => t.href === path)
  if (tool) return { title: tool.name, sub: tool.desc, label: 'Free tool · runs in your browser' }
  const fmt = FORMAT_PAGES.find((f) => f.href === path)
  if (fmt) return { title: fmt.name, sub: 'Free converter. Nothing is uploaded.', label: 'Free tool · runs in your browser' }
  const slug = path.match(/^\/tools\/([a-z0-9-]+)$/)?.[1]
  const img = slug && Object.values(IMAGE_TARGETS).find((t) => t.slug === slug)
  if (img) return { title: img.pageHeading, sub: 'Free image compressor. Nothing is uploaded.', label: 'Free tool · runs in your browser' }
  const calc = slug && Object.values(CALCULATOR_TOOLS).find((t) => t.slug === slug)
  if (calc) return { title: calc.name, sub: calc.pageSubtitle, label: 'Free calculator' }
  const m = path.match(/^\/blog\/([a-z0-9-]+)$/)
  if (m && POSTS[m[1]]) return { title: POSTS[m[1]].title, sub: POSTS[m[1]].tool ? `Do it with the free ${POSTS[m[1]].tool!.name}` : 'Wyori guide', label: 'Guide' }
  return null
}

const bars = [18, 34, 52, 40, 70, 96, 62, 84, 120, 88, 60, 104, 140, 96, 72, 110, 80, 56, 92, 64, 44, 76, 50, 30, 46, 26, 16]

export function GET(req: Request) {
  const p = new URL(req.url).searchParams.get('p') ?? ''
  const info = lookup(p) ?? { title: 'Free tools that run in your browser', sub: 'Audio · PDF · Image · Calculators', label: 'wyori.app' }
  const long = info.title.length > 42

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0A0A0A', padding: '60px 72px', color: 'white', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: '#FF5A00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 800 }}>W</div>
            <div style={{ fontSize: 34, fontWeight: 800 }}>wyori</div>
          </div>
          <div style={{ fontSize: 22, color: '#FF5A00', border: '2px solid #FF5A00', borderRadius: 999, padding: '6px 18px' }}>{info.label}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: long ? 58 : 76, fontWeight: 800, lineHeight: 1.06, letterSpacing: -2 }}>{info.title}</div>
          <div style={{ fontSize: 30, color: '#A3A3A3' }}>{info.sub}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 120 }}>
          {bars.map((h, i) => (
            <div key={i} style={{ width: 20, height: h * 0.85, borderRadius: 10, background: i >= 7 && i <= 17 ? '#FF5A00' : '#2A2A2A' }} />
          ))}
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=604800' } }
  )
}
