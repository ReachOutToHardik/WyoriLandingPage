'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link2, ArrowRight, Check, Copy, Sparkles } from 'lucide-react'

const PLACEHOLDERS = [
  'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
  'https://forms.gle/q5d3A9dKj8fsj',
  'https://www.instagram.com/p/C_yOxS_x8B2',
  'https://www.amazon.in/dp/B0CXMTV5P2',
  'https://open.spotify.com/playlist/37i9dQZF1DX10zKzsJkiag',
  'https://github.com/ReachOutToHardik/WyoriLandingPage'
]

export function InteractiveShortenerHero() {
  const [url, setUrl] = useState('')
  const [shortened, setShortened] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [placeholderIdx, setPlaceholderIdx] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % PLACEHOLDERS.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const handleShorten = (e: React.FormEvent) => {
    e.preventDefault()
    const targetUrl = url.trim() || PLACEHOLDERS[placeholderIdx]
    setLoading(true)
    setTimeout(() => {
      const encoded = encodeURIComponent(targetUrl)
      window.location.href = `https://dashboard.wyori.app/signup?url=${encoded}`
    }, 300)
  }

  const handleCopy = () => {
    if (!shortened) return
    navigator.clipboard.writeText(`https://${shortened}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 p-2 md:p-3 rounded-2xl bg-white/85 dark:bg-[#080809]/80 border border-border dark:border-neutral-800 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl relative z-20 transition-all">
      <form onSubmit={handleShorten} className="flex flex-col sm:flex-row items-center gap-2">
        <div className="relative w-full flex items-center">
          <Link2 className="w-5 h-5 text-medium-gray dark:text-neutral-400 absolute left-4 pointer-events-none" />
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={`Paste your long link (e.g. ${PLACEHOLDERS[placeholderIdx]})...`}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800 text-charcoal dark:text-white text-[14px] placeholder:text-medium-gray/50 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#FF5A00]/50 transition-all"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full sm:w-auto shrink-0 px-6 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold text-[14px] rounded-xl transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 shadow-[0_4px_20px_rgba(255,90,0,0.25)]"
        >
          {loading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
            />
          ) : (
            <>
              <span>Shorten</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <AnimatePresence>
        {shortened && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5 }}
            className="mt-3 p-3 rounded-xl bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800 flex items-center justify-between gap-3 text-left"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-[13px] font-mono font-bold text-charcoal dark:text-white truncate">
                https://{shortened}
              </span>
            </div>
            <button
              onClick={handleCopy}
              className="px-3.5 py-1.5 rounded-lg bg-white dark:bg-white/5 hover:bg-neutral-100 dark:hover:bg-white/10 text-charcoal dark:text-white text-[12px] font-semibold flex items-center gap-1.5 transition-colors border border-border dark:border-white/10 shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-medium-gray dark:text-neutral-400" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
