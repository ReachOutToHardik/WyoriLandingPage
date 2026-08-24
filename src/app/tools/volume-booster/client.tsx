"use client"

import React from "react"
import Link from "next/link"
import AudioStudioWorkspace from "@/components/AudioStudioWorkspace"
import WyoriFunnelBanner from "@/components/WyoriFunnelBanner"
import { ChevronDown, Shield, Zap, Volume2, Scissors, Gauge } from "lucide-react"

const faqs = [
  { q: "How do I boost the volume of an audio file online?", a: "Upload your MP3, WAV, or OGG file using the tool above and use the volume slider to increase the audio level. The boosted file processes entirely in your browser and you can download it instantly." },
  { q: "How much can I boost the audio volume?", a: "Wyori Volume Booster lets you increase audio volume up to 300% of the original level. This is particularly useful for quiet recordings, voice memos, or lecture audio." },
  { q: "Will boosting volume reduce quality?", a: "Moderate volume boosts (up to 200%) preserve audio quality well. Very high boosts (300%) may introduce slight clipping on already-loud sections, which is normal behavior for all volume boosters." },
  { q: "What audio formats does the volume booster support?", a: "The tool supports MP3, WAV, OGG, and M4A audio formats. The output is a downloadable audio file in the same format or as MP3." },
  { q: "Is the volume booster free and private?", a: "Yes, completely free. Your audio file never leaves your device — all processing happens locally in your browser. No server uploads, no account required." },
]

const steps = [
  { step: "1", title: "Upload your audio file", desc: "Click Choose File and select an MP3, WAV, OGG, or M4A audio file from your device." },
  { step: "2", title: "Adjust the volume", desc: "Use the volume slider to set the boost level from 100% to 300%." },
  { step: "3", title: "Download boosted audio", desc: "Preview the louder audio, then download the boosted file directly to your device." },
]

const relatedTools = [
  { name: "Audio Trimmer", desc: "Cut and trim audio files", href: "/tools/audio-trimmer", Icon: Scissors },
  { name: "Audio Extractor", desc: "Extract MP3 from video files", href: "/tools/audio-extractor", Icon: Volume2 },
  { name: "Audio Speed Changer", desc: "Speed up or slow down audio", href: "/tools/audio-speed-changer", Icon: Gauge },
]

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }

export default function VolumeBoosterClient() {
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
              <span className="text-charcoal dark:text-white">Volume Booster</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">Free Online Volume Booster</h1>
            <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">Boost the volume of quiet audio recordings and music tracks up to 300% instantly in your browser. Free, private, no account needed.</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
              <span className="flex items-center gap-1.5 font-semibold"><Shield className="w-4 h-4 text-[#FF5A00]" />No Uploads (100% Private)</span>
              <span className="flex items-center gap-1.5 font-semibold"><Zap className="w-4 h-4 text-[#FF5A00]" />Instant Browser Processing</span>
              <span className="flex items-center gap-1.5 font-semibold"><Volume2 className="w-4 h-4 text-[#FF5A00]" />Boost up to 300%</span>
            </div>
          </div>
        </section>
        <section className="py-14 px-6">
          <div className="max-w-4xl mx-auto">
            <AudioStudioWorkspace initialTab="volume" toolTitle="Volume Booster" toolSubtitle="Increase decibel volume levels of quiet recordings and audio tracks up to 300% directly in your web browser." />
          </div>
          <div className="max-w-4xl mx-auto mt-10"><WyoriFunnelBanner toolName="Volume Booster" /></div>
        </section>
        <section className="py-16 px-6 border-t border-border dark:border-neutral-800/40 bg-light-gray/30 dark:bg-white/[0.01]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-charcoal dark:text-white text-center mb-10">How to Boost Audio Volume (3 Steps)</h2>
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
