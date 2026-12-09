import Link from 'next/link'
import type { Metadata } from 'next'
import { AUDIO_TOOLS } from '@/lib/toolsCatalog'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  const popular = AUDIO_TOOLS.filter((t) => t.popular)
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-lg w-full text-center animate-[fadeSlideIn_300ms_ease-out]">
        <p className="font-mono text-sm font-bold text-[#FF5A00] mb-3">404</p>
        <h1 className="text-3xl md:text-4xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-3">This page doesn’t exist</h1>
        <p className="text-medium-gray mb-8">The link may be old or mistyped. These are the tools most people are looking for:</p>
        <div className="grid grid-cols-2 gap-2 mb-8 text-left">
          {popular.map((t) => (
            <Link key={t.href} href={t.href} prefetch={false} className="flex items-center gap-2 p-3 rounded-xl border border-border dark:border-neutral-800 text-sm font-semibold hover:border-[#FF5A00]/50 hover:text-[#FF5A00] transition-colors">
              <t.icon className="w-4 h-4 text-[#FF5A00] shrink-0" />
              {t.name}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/tools" className="px-5 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold">All tools</Link>
          <Link href="/" className="px-5 py-2.5 rounded-xl border border-border dark:border-neutral-800 text-sm font-semibold">Home</Link>
        </div>
      </div>
    </section>
  )
}
