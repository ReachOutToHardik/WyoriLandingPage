import Link from 'next/link'
import { ChevronDown, CheckCircle } from 'lucide-react'
import type { ToolPageContent } from '@/lib/toolContent'

const SITE = 'https://www.wyori.app'

/** Server-rendered explainer under a tool: intro, steps, use cases, FAQ (+ structured data), related tools. */
export default function ToolContent({ c, related }: { c: ToolPageContent; related: { name: string; href: string }[] }) {
  const url = `${SITE}${c.path}`
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `${c.name} by Wyori`,
      url,
      description: c.description,
      applicationCategory: c.category,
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
  return (
    <div className="bg-[#fafafa] dark:bg-[#050505] border-t border-gray-100 dark:border-neutral-900">
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-20 space-y-16">
        <section>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">{c.intro.heading}</h2>
          <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 dark:text-neutral-300">
            {c.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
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

        <section>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">Related free tools</h2>
          <div className="flex flex-wrap gap-2">
            {related
              .filter((r) => r.href !== c.path)
              .map((r) => (
                <Link key={r.href} href={r.href} prefetch={false} className="text-sm font-semibold px-3.5 py-2 rounded-full border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-gray-700 dark:text-neutral-300 hover:border-[#FF5A00]/50 hover:text-[#FF5A00] transition-colors">
                  {r.name}
                </Link>
              ))}
          </div>
        </section>
      </div>
    </div>
  )
}
