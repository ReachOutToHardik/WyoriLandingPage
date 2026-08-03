'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Link2 } from 'lucide-react'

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
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-4 py-12">
      {/* Background Gradients & Mesh */}
      <div className="absolute inset-0 -z-10 bg-white dark:bg-[#000000] transition-colors">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,#000_70%,transparent_100%)]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[130px] pointer-events-none" />
      </div>

      <div className="max-w-md w-full mx-auto relative z-10">

        {/* Clean Header */}
        <div className="text-center mb-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white">
            Get early access
          </h1>
          <p className="text-[14px] text-medium-gray dark:text-neutral-400 max-w-sm mx-auto leading-relaxed">
            Short links, custom domains, and analytics that just work. Join the waitlist to get your invite.
          </p>
        </div>

        {/* Clean Card Form */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl relative"
        >
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 text-center space-y-3"
            >
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-charcoal dark:text-white">You're in!</h3>
                <p className="text-[13px] text-medium-gray dark:text-neutral-400">
                  We saved a spot for <strong className="text-charcoal dark:text-white">{email}</strong>. We'll email you as soon as invites open.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/"
                  className="text-[13px] font-bold text-[#FF5A00] hover:underline inline-flex items-center gap-1"
                >
                  <span>Back to homepage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label htmlFor="name" className="block text-[11px] font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-light-gray dark:bg-neutral-900 rounded-xl px-4 py-3 text-[14px] text-charcoal dark:text-white placeholder:text-medium-gray/50 dark:placeholder:text-neutral-500 border border-border dark:border-neutral-800 focus:outline-none focus:border-[#FF5A00] transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[11px] font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-light-gray dark:bg-neutral-900 rounded-xl px-4 py-3 text-[14px] text-charcoal dark:text-white placeholder:text-medium-gray/50 dark:placeholder:text-neutral-500 border border-border dark:border-neutral-800 focus:outline-none focus:border-[#FF5A00] transition-all"
                />
              </div>

              {error && (
                <p className="text-[12px] text-red-500 font-medium px-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#FF5A00] hover:bg-[#E65100] active:scale-[0.99] disabled:opacity-50 text-white font-bold py-3.5 px-6 rounded-xl text-[14px] transition-all flex items-center justify-center gap-2 shadow-md shadow-[#FF5A00]/20 cursor-pointer mt-1"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Join Waitlist</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-medium-gray dark:text-neutral-500 pt-1">
                Free forever tier included • No credit card required
              </p>
            </form>
          )}

        </motion.div>

        {/* Simple Footer Link */}
        <div className="mt-8 text-center">
          <Link 
            href="/" 
            className="text-[12px] font-semibold text-medium-gray dark:text-neutral-400 hover:text-charcoal dark:hover:text-white transition-colors"
          >
            ← Back to homepage
          </Link>
        </div>

      </div>
    </div>
  )
}
