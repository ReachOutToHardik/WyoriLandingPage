"use client"

import React from "react"
import Link from "next/link"
import AudioStudioWorkspace from "@/components/AudioStudioWorkspace"
import WyoriFunnelBanner from "@/components/WyoriFunnelBanner"
import { ChevronDown, Shield, Zap, Scissors, Volume2, Gauge } from "lucide-react"

const faqs = [
  { q: "How do I trim an audio file online?", a: "Upload your MP3, WAV, or OGG file using the tool above. Set your start and end points using the waveform editor, then click Trim. The trimmed audio file is available to download immediately." },
  { q: "What audio formats can I trim?", a: "The tool supports MP3, WAV, OGG, and M4A audio files. All processing happens in your browser — no uploads required." },
  { q: "Can I cut out a section from the middle of an audio file?", a: "Yes. Use the waveform editor to select the exact section you want to remove, then trim or cut it out. You can also split the file and save individual segments." },
  { q: "How do I remove silence from an audio file?", a: "Upload the audio and use the trim tool to select and cut out the silent sections from the beginning or end of the file. For advanced silence removal, use the start and end trim handles." },
  { q: "Is the audio trimmer free?", a: "Yes, completely free with no limits on file size or number of uses. No account required. Your audio stays on your device — nothing is uploaded to any server." },
]

const steps = [
  { step: "1", title: "Upload your audio file", desc: "Click Choose File and select an MP3, WAV, OGG, or M4A audio file from your device." },
  { step: "2", title: "Set trim points", desc: "Use the waveform viewer to set the start and end points for your trim." },
  { step: "3", title: "Download the trimmed audio", desc: "Click Trim and download the cropped audio file directly to your device." },
]

const relatedTools = [
  { name: "Volume Booster", desc: "Boost quiet audio up to 300%", href: "/tools/volume-booster", Icon: Volume2 },
  { name: "Audio Extractor", desc: "Extract MP3 from video files", href: "/tools/audio-extractor", Icon: Scissors },
  { name: "Audio Speed Changer", desc: "Speed up or slow down audio", href: "/tools/audio-speed-changer", Icon: Gauge },
]

const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }

export default function AudioTrimmerClient() {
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
              <span className="text-charcoal dark:text-white">Audio Trimmer</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">Free Online Audio Trimmer</h1>
            <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">Cut, trim, and crop MP3, WAV, or OGG audio files directly in your browser. Set start and end points with precision. Free, private, no account needed.</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
              <span className="flex items-center gap-1.5 font-semibold"><Shield className="w-4 h-4 text-[#FF5A00]" />No Uploads (100% Private)</span>
              <span className="flex items-center gap-1.5 font-semibold"><Zap className="w-4 h-4 text-[#FF5A00]" />Instant Browser Processing</span>
              <span className="flex items-center gap-1.5 font-semibold"><Scissors className="w-4 h-4 text-[#FF5A00]" />Precision Waveform Editor</span>
            </div>
          </div>
        </section>
        <section className="py-14 px-6">
          <div className="max-w-4xl mx-auto">
            <AudioStudioWorkspace initialTab="trim" toolTitle="Audio Trimmer & Cutter" toolSubtitle="Cut out parts of a song, trim silence, and crop audio tracks directly inside your web browser. 100% Client-Side." />
          </div>
          <div className="max-w-4xl mx-auto mt-10"><WyoriFunnelBanner toolName="Audio Trimmer" /></div>
        </section>
        <section className="py-16 px-6 border-t border-border dark:border-neutral-800/40 bg-light-gray/30 dark:bg-white/[0.01]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-charcoal dark:text-white text-center mb-10">How to Trim Audio Online (3 Steps)</h2>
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
