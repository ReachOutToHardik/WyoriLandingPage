import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
}
export default function NotFound() {
  return (
    <section className="py-32 text-center">
      <div className="max-w-md mx-auto px-6">
        <h1 className="text-6xl font-extrabold text-charcoal tracking-tight mb-4">404</h1>
        <p className="text-lg text-medium-gray mb-8">This page doesn't exist. Maybe the link was shortened a bit too much.</p>
        <Link href="/" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
          Back to home
        </Link>
      </div>
    </section>
  )
}
