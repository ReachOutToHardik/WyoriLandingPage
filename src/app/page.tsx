import { ogFor } from '@/lib/toolMeta'
import { HOME_HREFLANG } from '@/lib/i18n/routes'
import IntentLink from '@/components/IntentLink'
import type { Metadata } from 'next'
import { ArrowRight, ShieldCheck, Zap, Smartphone, BadgeCheck, ChevronDown } from 'lucide-react'
import ToolSearch from '@/components/ToolSearch'
import { TOOL_CATEGORIES, AUDIO_TOOLS, ALL_TOOLS, type Tool } from '@/lib/toolsCatalog'
import { POSTS } from '@/lib/blogPosts'

export const metadata: Metadata = {
  title: { absolute: 'Wyori: Free Online Audio, PDF & Image Tools (No Upload)' },
  description:
    'Cut MP3s, change audio speed without the chipmunk voice, boost volume, merge PDFs and compress photos. Free, in your browser, nothing uploaded.',
  alternates: { canonical: 'https://www.wyori.app', languages: HOME_HREFLANG },
  ...ogFor("/", "Wyori: Free Online Audio, PDF & Image Tools (No Upload)", "Cut MP3s, change audio speed without the chipmunk voice, boost volume, merge PDFs and compress photos. Free, in your browser, nothing uploaded."),
}

const FAQS = [
  {
    q: 'Are Wyori tools really free?',
    a: 'Yes. Every tool is free to use with no account, no watermark and no daily limit. The site is supported by ads, not by charging you.',
  },
  {
    q: 'Do my files get uploaded to a server?',
    a: 'No. Audio, PDF and image tools process your file inside your browser using your own device. The file is never sent to us, which is also why big files work without waiting for an upload.',
  },
  {
    q: 'Do the tools work on my phone?',
    a: 'Yes. They work in Chrome, Safari, Edge and Firefox on Android, iPhone, Windows, Mac and Chromebook. Very long audio files are faster on a computer.',
  },
  {
    q: 'Which audio formats are supported?',
    a: 'MP3, WAV, M4A, AAC, OGG, Opus and FLAC, plus the audio inside MP4 and WebM videos. You can export a real MP3 (128 to 320 kbps) or a lossless WAV.',
  },
  {
    q: 'Can I change the speed of audio without changing the pitch?',
    a: 'Yes. The speed changer time-stretches the audio, so 1.5x or 2x keeps voices natural instead of sounding like chipmunks. If you want the pitch to change, use the Pitch tab or the pitch changer.',
  },
]

function HeroArt() {
  const bars = [14, 26, 40, 30, 52, 70, 46, 62, 84, 60, 44, 76, 96, 68, 50, 80, 58, 40, 66, 46, 32, 54, 36, 22, 34, 20, 12, 24, 18, 10]
  return (
    <svg viewBox="0 0 560 450" className="w-full h-auto" role="img" aria-label="Illustration: an audio waveform being edited in a browser, next to a PDF and a photo">
      <defs>
        <linearGradient id="hw-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--card-bg)" />
          <stop offset="1" stopColor="var(--light-gray-bg)" />
        </linearGradient>
        <linearGradient id="hw-orange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A2E" />
          <stop offset="1" stopColor="#FF5A00" />
        </linearGradient>
        <filter id="hw-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000" floodOpacity="0.14" />
        </filter>
      </defs>

      {/* glow */}
      <ellipse cx="290" cy="230" rx="230" ry="150" fill="#FF5A00" opacity="0.10" />

      {/* browser window */}
      <g filter="url(#hw-shadow)" transform="translate(40 0)">
        <rect x="30" y="60" width="420" height="250" rx="22" fill="url(#hw-card)" stroke="var(--border-page)" />
        <rect x="30" y="60" width="420" height="40" rx="22" fill="var(--light-gray-bg)" />
        <rect x="30" y="86" width="420" height="14" fill="var(--light-gray-bg)" />
        <circle cx="56" cy="80" r="5.5" fill="#FF5F57" />
        <circle cx="74" cy="80" r="5.5" fill="#FEBC2E" />
        <circle cx="92" cy="80" r="5.5" fill="#28C840" />
        <rect x="120" y="70" width="220" height="20" rx="10" fill="var(--card-bg)" stroke="var(--border-page)" />
        <text x="134" y="84" fontSize="10.5" fill="var(--text-muted)" fontFamily="ui-monospace, monospace">wyori.app/tools/audio-trimmer</text>

        {/* selection */}
        <rect x="150" y="128" width="170" height="120" rx="10" fill="#FF5A00" opacity="0.12" />
        <rect x="148" y="128" width="5" height="120" rx="2.5" fill="#FF5A00" />
        <rect x="317" y="128" width="5" height="120" rx="2.5" fill="#FF5A00" />

        {/* waveform */}
        {bars.map((h, i) => {
          const x = 62 + i * 12.4
          const inSel = x > 150 && x < 320
          return <rect key={i} x={x} y={188 - h / 2} width="6.5" height={h} rx="3.25" fill={inSel ? 'url(#hw-orange)' : 'var(--text-muted)'} opacity={inSel ? 1 : 0.35} />
        })}

        {/* playhead */}
        <rect x="236" y="120" width="2" height="136" fill="var(--text-page)" />
        <circle cx="237" cy="120" r="5" fill="var(--text-page)" />

        {/* controls */}
        <rect x="62" y="266" width="96" height="28" rx="9" fill="var(--light-gray-bg)" stroke="var(--border-page)" />
        <text x="76" y="284" fontSize="11" fontWeight="700" fill="var(--text-page)">Speed 1.5x</text>
        <rect x="166" y="266" width="86" height="28" rx="9" fill="var(--light-gray-bg)" stroke="var(--border-page)" />
        <text x="180" y="284" fontSize="11" fontWeight="700" fill="var(--text-page)">Vol 180%</text>
        <rect x="330" y="264" width="98" height="32" rx="10" fill="#FF5A00" />
        <text x="346" y="284" fontSize="12" fontWeight="800" fill="#fff">Export MP3</text>
      </g>

      {/* PDF card */}
      <g filter="url(#hw-shadow)" transform="translate(62 46) rotate(-8 430 330)">
        <rect x="378" y="250" width="110" height="140" rx="14" fill="var(--card-bg)" stroke="var(--border-page)" />
        <rect x="378" y="250" width="110" height="34" rx="14" fill="#E5322D" />
        <rect x="378" y="270" width="110" height="14" fill="#E5322D" />
        <text x="415" y="273" fontSize="14" fontWeight="800" fill="#fff">PDF</text>
        {[300, 314, 328, 342, 356].map((y, i) => (
          <rect key={y} x="392" y={y} width={i % 2 ? 62 : 82} height="6" rx="3" fill="var(--text-muted)" opacity="0.35" />
        ))}
      </g>

      {/* image card */}
      <g filter="url(#hw-shadow)" transform="translate(-2 66) rotate(7 70 330)">
        <rect x="6" y="262" width="128" height="110" rx="14" fill="var(--card-bg)" stroke="var(--border-page)" />
        <rect x="16" y="272" width="108" height="66" rx="9" fill="#FFE2CC" />
        <circle cx="42" cy="292" r="9" fill="#FF9A52" />
        <path d="M16 330 L52 300 L76 320 L96 304 L124 330 L124 338 L16 338 Z" fill="#FF5A00" opacity="0.85" />
        <rect x="16" y="346" width="58" height="16" rx="8" fill="#16A34A" opacity="0.15" />
        <text x="24" y="358" fontSize="10.5" fontWeight="800" fill="#16A34A">48 KB ✓</text>
      </g>

      {/* privacy badge */}
      <g filter="url(#hw-shadow)" transform="translate(40 0)">
        <rect x="300" y="14" width="200" height="44" rx="22" fill="var(--card-bg)" stroke="var(--border-page)" />
        <circle cx="324" cy="36" r="13" fill="#16A34A" opacity="0.15" />
        <path d="M319 36.5 l3.5 3.5 l7-7.5" stroke="#16A34A" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="344" y="40.5" fontSize="12.5" fontWeight="700" fill="var(--text-page)">Stays on your device</text>
      </g>
    </svg>
  )
}

function ToolCard({ t, big = false }: { t: Tool; big?: boolean }) {
  return (
    <IntentLink
      href={t.href}
      className={`group relative bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 rounded-2xl hover:border-[#FF5A00]/50 hover:shadow-lg hover:-translate-y-0.5 transition-all ${big ? 'p-5' : 'p-4'}`}
    >
      {t.isNew && <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-2 py-0.5 rounded-full">New</span>}
      <span className={`rounded-xl bg-[#FF5A00]/10 flex items-center justify-center mb-3 ${big ? 'w-11 h-11' : 'w-9 h-9'}`}>
        <t.icon className={`text-[#FF5A00] ${big ? 'w-5.5 h-5.5' : 'w-4.5 h-4.5'}`} />
      </span>
      <span className={`block font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00] transition-colors ${big ? 'text-[15px]' : 'text-sm'}`}>{t.name}</span>
      <span className="block text-xs text-medium-gray mt-1 leading-snug">{t.desc}</span>
    </IntentLink>
  )
}

export default function HomePage() {
  const guides = Object.entries(POSTS)
    .filter(([, p]) => p.tool)
    .slice(0, 3)
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  const popular = AUDIO_TOOLS.filter((t) => t.popular)

  return (
    <div className="relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="relative px-6 pt-14 md:pt-20 pb-16">
        <div className="absolute inset-x-0 top-0 h-[520px] -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,90,0,0.12),transparent_60%)]" />
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 mb-6">
              <ShieldCheck className="w-3.5 h-3.5" /> {ALL_TOOLS.length} free tools · no upload · no signup
            </span>
            <h1 className="text-[40px] md:text-[58px] font-serif font-extrabold tracking-tight leading-[1.04] text-charcoal dark:text-white mb-5">
              Every file tool you need, <span className="text-[#FF5A00]">right in your browser.</span>
            </h1>
            <p className="text-base md:text-lg text-medium-gray max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Cut and convert audio, speed it up without the chipmunk voice, merge PDFs and shrink photos to the exact KB a form asks for. Your files never leave your device.
            </p>
            <ToolSearch autoFocus />
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mt-5">
              <span className="text-xs font-semibold text-medium-gray mr-1">Popular:</span>
              {[...popular, ALL_TOOLS.find((t) => t.href === '/tools/merge-pdf')!, ALL_TOOLS.find((t) => t.href === '/tools/image-compressor')!].map((t) => (
                <IntentLink key={t.href} href={t.href} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border dark:border-neutral-800 text-charcoal dark:text-neutral-200 hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors bg-white/60 dark:bg-neutral-950/60">
                  {t.name}
                </IntentLink>
              ))}
            </div>
          </div>
          <div className="max-w-md lg:max-w-none mx-auto w-full">
            <HeroArt />
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      {TOOL_CATEGORIES.map((cat, idx) => {
        const isAudio = cat.id === 'audio'
        const shown = cat.id === 'calculators' ? cat.tools.slice(0, 12) : cat.tools
        return (
          <section key={cat.id} id={cat.id} className={`px-6 py-14 scroll-mt-24 ${idx % 2 === 0 ? 'bg-neutral-50/70 dark:bg-[#050505]' : ''} border-t border-border/60 dark:border-neutral-900`}>
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white">{cat.name}</h2>
                  <p className="text-sm text-medium-gray mt-1.5">{cat.tagline}</p>
                </div>
                <IntentLink href={`/tools#${cat.id}`} className="text-sm font-bold text-[#FF5A00] inline-flex items-center gap-1 hover:gap-2 transition-all">
                  All {cat.name.toLowerCase()} <ArrowRight className="w-4 h-4" />
                </IntentLink>
              </div>
              <div className={`grid gap-3 ${isAudio ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'}`}>
                {shown.map((t) => (
                  <ToolCard key={t.href} t={t} big={isAudio} />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {/* WHY */}
      <section className="px-6 py-16 border-t border-border/60 dark:border-neutral-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-10">Why people use Wyori</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: ShieldCheck, title: 'Private by design', body: 'Files are processed on your device, not uploaded. Close the tab and nothing is left anywhere.' },
              { icon: Zap, title: 'Fast, no waiting', body: 'No upload or download queue. Most audio and PDF jobs finish in a few seconds.' },
              { icon: BadgeCheck, title: 'Free, no catches', body: 'No signup, no watermark, no “3 files per day” limit, no paywall on export.' },
              { icon: Smartphone, title: 'Works everywhere', body: 'Android, iPhone, Windows, Mac and Chromebook. Nothing to install.' },
            ].map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950">
                <f.icon className="w-6 h-6 text-[#FF5A00] mb-4" />
                <h3 className="font-bold text-charcoal dark:text-white mb-1.5">{f.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDES */}
      {guides.length > 0 && (
        <section className="px-6 py-16 bg-neutral-50/70 dark:bg-[#050505] border-t border-border/60 dark:border-neutral-900">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between gap-3 mb-8">
              <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white">Guides</h2>
              <IntentLink href="/blog" className="text-sm font-bold text-[#FF5A00] inline-flex items-center gap-1">All guides <ArrowRight className="w-4 h-4" /></IntentLink>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {guides.map(([slug, p]) => (
                <IntentLink key={slug} href={`/blog/${slug}`} className="group p-6 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-[#FF5A00]/50 transition-colors">
                  <span className="text-[11px] font-semibold text-[#FF5A00]">{p.readTime}</span>
                  <h3 className="font-bold text-charcoal dark:text-white mt-2 mb-2 leading-snug group-hover:text-[#FF5A00] transition-colors">{p.title}</h3>
                  <p className="text-sm text-medium-gray leading-relaxed">{p.description}</p>
                </IntentLink>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="px-6 py-16 border-t border-border/60 dark:border-neutral-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-8">Questions</h2>
          <div className="divide-y divide-border dark:divide-neutral-800 border border-border dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-neutral-950">
            {FAQS.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors">
                  <h3 className="text-sm md:text-[15px] font-semibold text-charcoal dark:text-white">{f.q}</h3>
                  <ChevronDown className="w-4 h-4 text-medium-gray group-open:rotate-180 transition-transform shrink-0" />
                </summary>
                <p className="px-6 pb-5 text-sm text-medium-gray leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
