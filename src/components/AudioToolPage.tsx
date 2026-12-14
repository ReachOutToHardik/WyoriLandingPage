import IntentLink from '@/components/IntentLink'
import { ChevronDown, CheckCircle } from 'lucide-react'
import AudioStudioWorkspace, { type StudioTab } from '@/components/AudioStudioWorkspace'
import { AUDIO_TOOLS, FORMAT_PAGES } from '@/lib/toolsCatalog'
import type { OutputFormat } from '@/lib/audioEngine'

const SITE = 'https://www.wyori.app'

export interface AudioToolContent {
  path: string // e.g. /tools/pitch-changer
  name: string // schema + breadcrumb name
  title: string // H1
  subtitle: string
  initialTab: StudioTab
  defaultFormat?: OutputFormat
  intro: { heading: string; paragraphs: React.ReactNode[] }
  steps: { title: string; body: string }[]
  useCases: string[]
  extra?: { heading: string; rows: [string, string][]; caption?: string }
  faqs: { q: string; a: string }[]
}

export default function AudioToolPage({ c }: { c: AudioToolContent }) {
  const url = `${SITE}${c.path}`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${c.name} by Wyori`,
      url,
      description: c.subtitle,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (runs in the browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE}/tools` },
        { '@type': 'ListItem', position: 3, name: c.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]
  const related = AUDIO_TOOLS.filter((t) => t.href !== c.path).slice(0, 8)

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <AudioStudioWorkspace initialTab={c.initialTab} toolTitle={c.title} toolSubtitle={c.subtitle} defaultFormat={c.defaultFormat} currentPath={c.path} />

      <div className="bg-[#fafafa] dark:bg-[#050505] border-t border-gray-100 dark:border-neutral-900">
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-20 space-y-16">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">{c.intro.heading}</h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 dark:text-neutral-300">
              {c.intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">How to use it</h2>
            <ol className="grid md:grid-cols-3 gap-4">
              {c.steps.map((s, i) => (
                <li key={s.title} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6">
                  <div className="w-8 h-8 rounded-full bg-[#FF5A00] text-white text-sm font-bold flex items-center justify-center mb-3">{i + 1}</div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1.5 text-[15px]">{s.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          {c.extra && (
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">{c.extra.heading}</h2>
              <div className="overflow-hidden rounded-2xl border border-gray-100 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <table className="w-full text-sm">
                  <tbody>
                    {c.extra.rows.map(([a, b]) => (
                      <tr key={a} className="border-b last:border-0 border-gray-100 dark:border-neutral-800">
                        <th scope="row" className="text-left font-semibold text-gray-900 dark:text-white px-5 py-3 w-2/5 align-top">{a}</th>
                        <td className="px-5 py-3 text-gray-600 dark:text-neutral-300">{b}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {c.extra.caption && <p className="text-xs text-gray-500 dark:text-neutral-500 mt-3">{c.extra.caption}</p>}
            </section>
          )}

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">What people use it for</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {c.useCases.map((u) => (
                <li key={u} className="flex items-start gap-3 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#FF5A00] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-800 dark:text-neutral-200">{u}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">Questions people ask</h2>
            <div className="divide-y divide-gray-100 dark:divide-neutral-800 border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-neutral-900">
              {c.faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex items-center justify-between cursor-pointer list-none gap-4 px-6 py-5 hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{f.q}</h3>
                    <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="px-6 pb-5 text-sm text-gray-600 dark:text-neutral-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {(c.path === '/tools/mp3-converter' || FORMAT_PAGES.some((f) => f.href === c.path)) && (
            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Convert a specific format</h2>
              <div className="flex flex-wrap gap-2">
                {FORMAT_PAGES.filter((f) => f.href !== c.path).map((f) => (
                  <IntentLink key={f.name} href={f.href} className="text-sm font-semibold px-3.5 py-2 rounded-full border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-300 hover:border-[#FF5A00]/50 hover:text-[#FF5A00] transition-colors">
                    {f.name}
                  </IntentLink>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">More free audio tools</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {related.map((t) => (
                <IntentLink key={t.href} href={t.href} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4 hover:border-[#FF5A00]/40 hover:shadow-md transition-all group">
                  <t.icon className="w-5 h-5 text-[#FF5A00] mb-2.5" />
                  <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-[#FF5A00] transition-colors">{t.name}</div>
                  <div className="text-xs text-gray-500 dark:text-neutral-400 leading-snug">{t.desc}</div>
                </IntentLink>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
