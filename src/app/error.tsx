'use client'

import { useEffect } from 'react'
import Link from 'next/link'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('Unhandled error:', error)
  }, [error])

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center animate-[fadeSlideIn_300ms_ease-out]">
        <p className="font-mono text-sm font-bold text-[#FF5A00] mb-3">Something went wrong</p>
        <h1 className="text-3xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-3">This page hit an error</h1>
        <p className="text-medium-gray mb-8">Your files were never uploaded, so nothing is lost on our side. Try again, or pick another tool.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="px-5 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold">Try again</button>
          <Link href="/tools" className="px-5 py-2.5 rounded-xl border border-border dark:border-neutral-800 text-sm font-semibold">All tools</Link>
        </div>
      </div>
    </section>
  )
}
