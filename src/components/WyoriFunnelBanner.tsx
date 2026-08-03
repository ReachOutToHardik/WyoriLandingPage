'use client'

import Link from 'next/link'
import { ArrowRight, Link2, Sparkles, Shield, BarChart3 } from 'lucide-react'

interface WyoriFunnelBannerProps {
  toolName: string
}

export default function WyoriFunnelBanner({ toolName }: WyoriFunnelBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#FF5A00]/30 bg-gradient-to-br from-[#FF5A00]/[0.08] via-white dark:via-[#080809] to-[#FF5A00]/[0.03] p-6 md:p-8 my-12 shadow-[0_8px_32px_rgba(255,90,0,0.08)]">
      {/* Decorative Glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#FF5A00]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-[#FF5A00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20">
            <Sparkles className="w-3 h-3" />
            <span>Turn your PDF into a trackable link</span>
          </div>

          <h3 className="text-xl md:text-2xl font-serif font-extrabold text-charcoal dark:text-white tracking-tight leading-snug">
            Done with your {toolName}? Share it instantly with Wyori
          </h3>

          <p className="text-[13.5px] text-medium-gray dark:text-neutral-300 leading-relaxed">
            Create a short, branded link for your document with real-time click analytics, password protection, expiry dates, and dynamic QR codes in under 10 seconds.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-[12px] text-medium-gray dark:text-neutral-400 pt-1">
            <span className="flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-[#FF5A00]" />
              Real-time click tracking
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#FF5A00]" />
              Password protection & expiry
            </span>
            <span className="flex items-center gap-1.5">
              <Link2 className="w-3.5 h-3.5 text-[#FF5A00]" />
              Custom branded domain
            </span>
          </div>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto">
          <Link
            href="/url-shortener"
            className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-[13px] transition-all duration-200 shadow-[0_4px_20px_rgba(255,90,0,0.3)] hover:shadow-[0_6px_24px_rgba(255,90,0,0.4)]"
          >
            <span>Create Short Link Free</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/qr-code-generator"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border dark:border-neutral-700 hover:border-neutral-400 bg-light-gray/60 dark:bg-neutral-900/60 text-charcoal dark:text-white font-bold rounded-xl text-[13px] transition-all"
          >
            Generate QR Code
          </Link>
        </div>
      </div>
    </div>
  )
}
