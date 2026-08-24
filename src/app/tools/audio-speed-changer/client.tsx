"use client"

import React from "react"
import Link from "next/link"
import AudioStudioWorkspace from "@/components/AudioStudioWorkspace"
import WyoriFunnelBanner from "@/components/WyoriFunnelBanner"
import { ChevronDown, Shield, Zap, Gauge, Scissors, Volume2 } from "lucide-react"

const faqs = [
  { q: "Can I change audio speed without changing the pitch?", a: "Yes. Wyori Audio Speed Changer uses pitch-preserving algorithms so you can speed up or slow down audio without the chipmunk or slow-motion distortion effect on the pitch." },
  { q: "What speed range can I set?", a: "You can set the speed from 0.25x (very slow) up to 4x (very fast). The most common uses are 1.5x–2x for podcasts and lectures, and 0.5x–0.75x for music practice." },
  { q: "What audio formats does the speed changer support?", a: "The tool supports MP3, WAV, OGG, and M4A audio formats. The output is downloadable directly as an audio file." },
  { q: "Is this tool free and private?", a: "Yes. Completely free, no account needed. Your audio never leaves your device — all processing happens in your browser with no server uploads." },
  { q: "Can I use this to slow down music for practice?", a: "Absolutely. Slowing down music to 0.5x–0.75x is very popular for musicians and singers who want to learn complex parts. Wyori preserves the pitch so the music stays in tune." },
]

const steps = [
  { step: "1", title: "Upload your audio file", desc: "Click Choose File and select an MP3, WAV, OGG, or M4A audio file from your device." },
  { step: "2", title: "Set the playback speed", desc: "Use the speed slider to choose from 0.25x to 4x. Preview the result in real time." },
  { step: "3", title: "Download the result", desc: "Download the speed-adjusted audio file directly to your device." },
]

const relatedTools = [
  { name: "Audio Trimmer", desc: "Cut and trim audio files", href: "/tools/audio-trimmer", Icon: Scissors },
  { name: "Volume Booster", desc: "Boost quiet audio up to 300%", href: "/tools/volume-booster", Icon: Volume2 },
  { name: "Audio Extractor", desc: "Extract MP3 from video", href: "/tools/audio-extractor", Icon: Gauge },
]

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }

export default function AudioSpeedClient() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
        <section className="pt-20 pb-14 px-6 text-center border-b border-border dark:border-neutral-800/40 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
              <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
              <span>/</span>
              <span className="text-charcoal dark:text-white">Audio Speed Changer</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">Free Online Audio Speed Changer</h1>
            <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">Speed up or slow down any audio file from 0.25x to 4x without changing pitch. Free, 100% private, works directly in your browser.</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
              <span className="flex items-center gap-1.5 font-semibold"><Shield className="w-4 h-4 text-[#FF5A00]" />No Uploads (100% Private)</span>
              <span className="flex items-center gap-1.5 font-semibold"><Zap className="w-4 h-4 text-[#FF5A00]" />Pitch Preserved</span>
              <span className="flex items-center gap-1.5 font-semibold"><Gauge className="w-4 h-4 text-[#FF5A00]" />0.25x – 4x Speed Range</span>
            </div>
          </div>
        </section>
        <section className="py-14 px-6">
          <div className="max-w-4xl mx-auto">
            <AudioStudioWorkspace initialTab="speed" toolTitle="Audio Speed Changer" toolSubtitle="Slow down or speed up audio tracks from 0.25x to 4x without changing pitch directly inside your web browser." />
          </div>
          <div className="max-w-4xl mx-auto mt-10"><WyoriFunnelBanner toolName="Audio Speed Changer" /></div>
        </section>
        <section className="py-16 px-6 border-t border-border dark:border-neutral-800/40 bg-light-gray/30 dark:bg-white/[0.01]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-charcoal dark:text-white text-center mb-10">How to Change Audio Speed (3 Steps)</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s) => (
                <div key={s.step} className="bg-card-bg border border-border dark:border-neutral-800 rounded-2xl p-6 space-y-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FF5A00] text-white font-extrabold text-sm flex items-center justify-center">{s.step}</div>
                  <h3 className="font-bold text-charcoal dark:text-white text-base">{s.title}</h3>
                  <p className="text-sm text-medium-gray dark:text-neutral-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 px-6 border-t border-border dark:border-neutral-800/40">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-charcoal dark:text-white text-center mb-10">Frequently Asked Questions</h2>
            <div className="divide-y divide-border dark:divide-neutral-800">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                    <h3 className="text-sm font-semibold text-charcoal dark:text-white pr-4">{faq.q}</h3>
                    <ChevronDown className="w-4 h-4 text-medium-gray dark:text-neutral-400 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="text-sm text-medium-gray dark:text-neutral-400 leading-relaxed mt-3 pr-8">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="py-16 px-6 border-t border-border dark:border-neutral-800/40 bg-light-gray/30 dark:bg-white/[0.01]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-charcoal dark:text-white mb-6">Related Free Audio Tools</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedTools.map((t) => (
                <Link key={t.href} href={t.href} className="bg-card-bg border border-border dark:border-neutral-800 rounded-2xl p-5 hover:border-[#FF5A00]/30 transition-all group">
                  <t.Icon className="w-5 h-5 text-[#FF5A00] mb-3" />
                  <div className="font-semibold text-charcoal dark:text-white text-sm group-hover:text-[#FF5A00] transition-colors">{t.name}</div>
                  <div className="text-xs text-medium-gray dark:text-neutral-400 mt-1">{t.desc}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
