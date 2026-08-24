'use client'

import React from 'react'
import Link from 'next/link'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { ChevronDown, Shield, Zap, Globe, Scissors, Volume2 } from 'lucide-react'

const faqs = [
  {
    q: 'How do I extract audio from a video file online?',
    a: 'Upload your MP4, MOV, or WebM video file using the button above. Wyori processes the file entirely in your browser and extracts a high-quality MP3 track instantly. Click Download to save the audio.',
  },
  {
    q: 'Can I extract audio from a URL or online video link?',
    a: 'Upload the video file you downloaded from any source — YouTube, Instagram, or any platform — and extract the MP3 audio instantly. All processing happens in your browser.',
  },
  {
    q: 'Is this audio extractor completely free?',
    a: 'Yes. Wyori Audio Extractor is 100% free with no file size limit, no registration, and no ads. The tool runs entirely client-side in your browser.',
  },
  {
    q: 'What video formats can I extract audio from?',
    a: 'The tool supports MP4, MOV, WebM, and AVI video formats. The extracted output is a high-fidelity MP3 audio file you can download directly.',
  },
  {
    q: 'Is my video file uploaded to any server?',
    a: 'No. Your video is never sent to any server. All processing happens locally in your browser. Complete privacy — your files stay on your device at all times.',
  },
  {
    q: 'What is the difference between an audio extractor and an audio trimmer?',
    a: 'An audio extractor pulls the audio track out of a video file. An audio trimmer lets you cut or shorten an existing audio file. Wyori offers both tools for free.',
  },
]

const steps = [
  { step: '1', title: 'Upload your video', desc: 'Click Choose File and select an MP4, MOV, or WebM video file from your device.' },
  { step: '2', title: 'Extract audio instantly', desc: 'The tool processes your video in-browser and extracts a clean MP3 audio track in seconds.' },
  { step: '3', title: 'Download your MP3', desc: 'Preview the extracted audio, then download the MP3 directly to your device.' },
]

const relatedTools = [
  { name: 'Audio Trimmer', desc: 'Cut and trim MP3 audio files', href: '/tools/audio-trimmer', Icon: Scissors },
  { name: 'Volume Booster', desc: 'Boost quiet audio up to 300%', href: '/tools/volume-booster', Icon: Volume2 },
  { name: 'Audio Speed Changer', desc: 'Speed up or slow down audio', href: '/tools/audio-speed-changer', Icon: Zap },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Extract Audio from a Video File Online',
  description: 'Extract MP3 audio from MP4, MOV, or WebM video files for free in your browser.',
  step: steps.map((s) => ({ '@type': 'HowToStep', name: s.title, text: s.desc })),
}

export default function AudioExtractorClient() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
        <section className="pt-20 pb-14 px-6 text-center border-b border-border dark:border-neutral-800/40 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="max-w-4xl mx-auto space-y-4 relative z-10">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
              <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
              <span>/</span>
              <span className="text-charcoal dark:text-white">Audio Extractor</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">
              Free Online Audio Extractor
            </h1>
            <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Extract high-quality MP3 audio from MP4, MOV, or WebM video files directly in your browser. No uploads, no account required — 100% free and private.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
              <span className="flex items-center gap-1.5 font-semibold"><Shield className="w-4 h-4 text-[#FF5A00]" />No File Uploads (100% Private)</span>
              <span className="flex items-center gap-1.5 font-semibold"><Zap className="w-4 h-4 text-[#FF5A00]" />Instant Browser Processing</span>
              <span className="flex items-center gap-1.5 font-semibold"><Globe className="w-4 h-4 text-[#FF5A00]" />Works on Any Device</span>
            </div>
          </div>
        </section>

        <section className="py-14 px-6">
          <div className="max-w-4xl mx-auto">
            <AudioStudioWorkspace
              initialTab="trim"
              toolTitle="Audio Extractor (Video to MP3)"
              toolSubtitle="Upload MP4, MOV, or WebM video files and extract high-fidelity MP3 audio directly in your browser."
            />
          </div>
          <div className="max-w-4xl mx-auto mt-10">
            <WyoriFunnelBanner toolName="Audio Extractor" />
          </div>
        </section>

        <section className="py-16 px-6 border-t border-border dark:border-neutral-800/40 bg-light-gray/30 dark:bg-white/[0.01]">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-charcoal dark:text-white text-center mb-10">
              How to Extract Audio from a Video (3 Steps)
            </h2>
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
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold text-charcoal dark:text-white text-center mb-10">
              Frequently Asked Questions
            </h2>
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
