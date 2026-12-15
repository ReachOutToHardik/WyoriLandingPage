import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import IntentLink from '@/components/IntentLink'
import { ShieldCheck } from 'lucide-react'
import ToolSearch from '@/components/ToolSearch'
import { TOOL_CATEGORIES, ALL_TOOLS, IMAGE_SIZE_PAGES, FORMAT_PAGES } from '@/lib/toolsCatalog'

export const metadata: Metadata = {
  title: 'All Free Online Tools: Audio, PDF, Image & Calculators',
  description:
    'Every Wyori tool in one place: audio cutter, speed changer, volume booster, MP3 converter, PDF tools, image compressor and calculators. Free, no upload.',
  alternates: { canonical: 'https://www.wyori.app/tools' },
  ...ogFor("/tools", "All Free Online Tools: Audio, PDF, Image & Calculators", "Every Wyori tool in one place: audio cutter, speed changer, volume booster, MP3 converter, PDF tools, image compressor and calculators. Free, no upload."),
}

export default function ToolsHubPage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Wyori free online tools',
    itemListElement: ALL_TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, url: `https://www.wyori.app${t.href}` })),
  }

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />

      <section className="px-6 pt-14 md:pt-20 pb-12 text-center relative">
        <div className="absolute inset-x-0 top-0 h-[380px] -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,90,0,0.10),transparent_60%)]" />
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 mb-5">
            <ShieldCheck className="w-3.5 h-3.5" /> Files never leave your device
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-4">All free tools</h1>
          <p className="text-base text-medium-gray mb-8">
            {ALL_TOOLS.length} tools for audio, PDFs, images and everyday maths. No signup, no watermark, no upload.
          </p>
          <div className="flex justify-center">
            <ToolSearch />
          </div>
          <nav aria-label="Tool categories" className="flex flex-wrap justify-center gap-2 mt-6">
            {TOOL_CATEGORIES.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="text-sm font-semibold px-4 py-2 rounded-full border border-border dark:border-neutral-800 hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors">
                {c.name} <span className="text-medium-gray font-normal">({c.tools.length})</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {TOOL_CATEGORIES.map((cat) => (
        <section key={cat.id} id={cat.id} className="px-6 py-12 border-t border-border/60 dark:border-neutral-900 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white">{cat.name}</h2>
            <p className="text-sm text-medium-gray mt-1.5 mb-7">{cat.tagline}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {cat.tools.map((t) => (
                <IntentLink
                  key={t.href}
                  href={t.href}
                  className="group flex items-start gap-3 p-4 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-[#FF5A00]/50 hover:shadow-md transition-all"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center shrink-0">
                    <t.icon className="w-5 h-5 text-[#FF5A00]" />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2">
                      <span className="font-bold text-sm text-charcoal dark:text-white group-hover:text-[#FF5A00] transition-colors">{t.name}</span>
                      {t.isNew && <span className="text-[10px] font-bold uppercase text-[#FF5A00] bg-[#FF5A00]/10 px-1.5 py-0.5 rounded">New</span>}
                    </span>
                    <span className="block text-xs text-medium-gray mt-0.5 leading-snug">{t.desc}</span>
                  </span>
                </IntentLink>
              ))}
            </div>

            {cat.id === 'audio' && (
              <div className="mt-6">
                <h3 className="text-sm font-bold text-charcoal dark:text-white mb-3">Convert a specific format</h3>
                <div className="flex flex-wrap gap-2">
                  {FORMAT_PAGES.map((p) => (
                    <IntentLink key={p.name} href={p.href} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border dark:border-neutral-800 text-medium-gray hover:text-[#FF5A00] hover:border-[#FF5A00]/50 transition-colors">
                      {p.name}
                    </IntentLink>
                  ))}
                </div>
              </div>
            )}

            {cat.id === 'image' && (
              <div className="mt-6">
                <h3 className="text-sm font-bold text-charcoal dark:text-white mb-3">Compress to an exact size or for a specific site</h3>
                <div className="flex flex-wrap gap-2">
                  {IMAGE_SIZE_PAGES.map((p) => (
                    <IntentLink key={p.href} href={p.href} className="text-xs font-semibold px-3 py-1.5 rounded-full border border-border dark:border-neutral-800 text-medium-gray hover:text-[#FF5A00] hover:border-[#FF5A00]/50 transition-colors">
                      {p.name}
                    </IntentLink>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  )
}
