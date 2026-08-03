'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ComingSoonPage() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      })
      const result = await res.json()

      if (res.ok) {
        setSubmitted(true)
      } else {
        setError(result.error || 'Failed to join waitlist. Please try again.')
      }
    } catch (err) {
      setError('A connection error occurred. Please check your internet and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6">
      {/* Dynamic Background Grid and Glow */}
      <div className="absolute inset-0 -z-10 bg-white dark:bg-[#000000]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      <div className="max-w-md w-full bg-white dark:bg-[#080809] border border-border/80 dark:border-neutral-800 rounded-3xl p-8 md:p-10 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_50px_-12px_rgba(0,0,0,0.5)] backdrop-blur-sm relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-1 text-[22px] font-extrabold tracking-tight text-charcoal dark:text-white mb-4">
            Wyori<span className="text-[#FF5A00] font-black">.</span>
          </Link>
          <span className="block text-[11px] font-bold text-[#FF5A00] tracking-widest uppercase mb-3 bg-[#FF5A00]/5 px-3 py-1 rounded-full w-fit mx-auto border border-[#FF5A00]/10">
            Coming Soon
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-charcoal dark:text-white mb-3">
            Join the waitlist
          </h1>
          <p className="text-[14px] text-medium-gray dark:text-neutral-400 leading-relaxed">
            Our dashboard is currently in private beta. Sign up to get early access and product updates.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#FF5A00]/5 border border-[#FF5A00]/15 rounded-2xl p-6 text-center animate-in fade-in zoom-in-95 duration-300">
            <div className="w-12 h-12 bg-[#FF5A00] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_8px_16px_rgba(255,90,0,0.2)]">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-[16px] font-bold text-charcoal dark:text-white mb-1">You're on the list!</h3>
            <p className="text-[13px] text-medium-gray dark:text-neutral-400">
              Thank you for registering interest. We'll reach out to <strong className="text-charcoal dark:text-white">{email}</strong> soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="enter your name"
                className="w-full bg-light-gray dark:bg-neutral-900 rounded-xl px-4 py-3.5 text-[14px] text-charcoal dark:text-white placeholder:text-medium-gray/60 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 border border-transparent dark:border-neutral-800 focus:border-border transition-all"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter your email address"
                className="w-full bg-light-gray dark:bg-neutral-900 rounded-xl px-4 py-3.5 text-[14px] text-charcoal dark:text-white placeholder:text-medium-gray/60 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#FF5A00]/20 border border-transparent dark:border-neutral-800 focus:border-border transition-all"
              />
            </div>
            {error && (
              <p className="text-[12px] text-red-500 font-medium px-1">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF5A00] hover:bg-[#E65100] disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl text-[14px] transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
              ) : 'Reserve your spot'}
            </button>
          </form>
        )}

        <div className="mt-8 pt-6 border-t border-border/60 dark:border-neutral-800 text-center">
          <Link href="/" className="text-[12px] font-semibold text-medium-gray dark:text-neutral-400 hover:text-charcoal dark:hover:text-white transition-colors inline-flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}
