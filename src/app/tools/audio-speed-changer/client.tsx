'use client'

import React from 'react'
import Link from 'next/link'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'
import { ChevronDown, Scissors, Volume2, Mic, CheckCircle, Star } from 'lucide-react'

const faqs = [
  { q: 'Can I change audio speed without changing the pitch?', a: 'Yes. Wyori preserves pitch when changing playback speed, so a 2x speed-up sounds natural — not like a chipmunk — and 0.5x sounds normal, just slower.' },
  { q: 'What speed range can I set?', a: 'The speed slider goes from 0.5x (half speed) to 2.0x (double speed). 1.5x and 1.75x are the most popular for podcasts and lectures.' },
  { q: 'Can I use this to practice music at a slower tempo?', a: 'Yes. Slowing audio to 0.5x–0.75x is popular with musicians who want to learn complex parts. The pitch stays in tune so the music does not sound distorted.' },
  { q: 'What formats are supported?', a: 'MP3, WAV, OGG, M4A, and AAC. The output is a downloadable audio file.' },
  { q: 'Is this tool free with no watermarks?', a: 'Yes — 100% free. No account needed. No watermarks. Your file never leaves your device.' },
]

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }

const relatedTools = [
  { name: 'Audio Trimmer', desc: 'Cut or crop any audio file online', href: '/tools/audio-trimmer', icon: Scissors },
  { name: 'Volume Booster', desc: 'Amplify quiet audio up to 300%', href: '/tools/volume-booster', icon: Volume2 },
  { name: 'Audio Extractor', desc: 'Extract MP3 audio from video files', href: '/tools/audio-extractor', icon: Mic },
  { name: 'Voice Recorder', desc: 'Record microphone audio online', href: '/tools/voice-recorder', icon: Mic },
]

export default function AudioSpeedClient() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Wyori Audio Speed Changer',
    url: 'https://www.wyori.app/tools/audio-speed-changer',
    description: 'Change the playback speed of any audio file from 0.25x to 4x without changing pitch. Free online audio speed changer — no uploads, works in your browser.',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern browser (Chrome, Firefox, Safari, Edge)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '198', bestRating: '5', worstRating: '1' },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.wyori.app' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.wyori.app/tools' },
      { '@type': 'ListItem', position: 3, name: 'Audio Speed Changer', item: 'https://www.wyori.app/tools/audio-speed-changer' },
    ],
  }

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Change Audio Playback Speed Online for Free',
    description: 'Speed up or slow down any audio file without changing pitch using the Wyori Audio Speed Changer.',
    step: [
      { '@type': 'HowToStep', name: 'Upload your audio file', text: 'Click Choose File and select an MP3, WAV, OGG, or M4A file.' },
      { '@type': 'HowToStep', name: 'Set the playback speed', text: 'Switch to the Speed tab and drag the slider between 0.25x and 4x.' },
      { '@type': 'HowToStep', name: 'Download the result', text: 'Click Export & Save to download the speed-adjusted audio file.' },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <AudioStudioWorkspace
        initialTab="speed"
        toolTitle="Free Audio Speed Changer"
        toolSubtitle="Speed up or slow down any audio file from 0.5x to 2x without changing pitch. 100% free, works in your browser."
      />

      <div className="bg-[#fafafa] dark:bg-[#080f1a] border-t border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6 py-20 space-y-20">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: '0.5x – 2x', label: 'Speed range' },
              { num: 'Pitch safe', label: 'No chipmunk effect' },
              { num: '100%', label: 'Free, no limits' },
              { num: '0 uploads', label: 'Stays on your device' },
            ].map((s) => (
              <div key={s.label} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-5 text-center">
                <div className="text-xl font-extrabold text-[#FF5A00] mb-1">{s.num}</div>
                <div className="text-xs text-gray-500 dark:text-neutral-400">{s.label}</div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">How to change audio playback speed — 3 steps</h2>
            <p className="text-gray-500 dark:text-neutral-400 text-sm mb-8">Works in Chrome, Firefox, Safari, and Edge. No installation.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { n: '01', title: 'Upload your audio file', body: 'Click "Choose File" and select an MP3, WAV, OGG, or M4A file from your device.' },
                { n: '02', title: 'Set the playback speed', body: 'Click the Speed tab and use the slider to choose your speed — 0.5x, 1.25x, 1.5x, 1.75x, 2x or anywhere in between.' },
                { n: '03', title: 'Export & download', body: 'Click "Export & Save" to download the speed-adjusted audio. Pick MP3, WAV, FLAC or OGG as output.' },
              ].map((step) => (
                <div key={step.n} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6">
                  <div className="text-4xl font-black text-gray-100 dark:text-neutral-800 mb-3 leading-none">{step.n}</div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-[15px]">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">Popular speed changer use cases</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {['Listen to podcasts at 1.5x or 2x speed','Slow down music to learn guitar, piano, or vocals','Speed up lectures and audiobooks to save time','Slow motion audio for sports or pronunciation practice','Speed up long interview recordings for review','Practice language pronunciation at 0.75x speed'].map((u) => (
                <div key={u} className="flex items-center gap-4 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#FF5A00] shrink-0" />
                  <span className="text-sm font-medium text-gray-800 dark:text-neutral-200">{u}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">Frequently asked questions</h2>
            <div className="divide-y divide-gray-100 dark:divide-neutral-800 border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-neutral-900">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex items-center justify-between cursor-pointer list-none gap-4 px-6 py-5 hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                    <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <div className="px-6 pb-5 text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">More free audio tools</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedTools.map((t) => (
                <Link key={t.href} href={t.href} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-5 hover:border-[#FF5A00]/40 hover:shadow-md transition-all group">
                  <t.icon className="w-5 h-5 text-[#FF5A00] mb-3" />
                  <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-[#FF5A00] transition-colors">{t.name}</div>
                  <div className="text-xs text-gray-500 dark:text-neutral-400">{t.desc}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#FF5A00] to-[#FF8C42] rounded-2xl p-8 text-center text-white">
            <h2 className="text-xl font-bold mb-2">Share your audio with a branded short link</h2>
            <p className="text-sm text-orange-100 mb-5">Create a clean, trackable link for your audio file. See clicks and analytics in real time.</p>
            <Link href="/url-shortener" className="inline-block px-7 py-3 bg-white text-[#FF5A00] font-bold rounded-xl text-sm hover:bg-orange-50 transition-colors">Create a free short link</Link>
          </div>

        </div>
      </div>
    </>
  )
}
