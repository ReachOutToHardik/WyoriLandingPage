'use client'

import React from 'react'
import Link from 'next/link'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'
import { ChevronDown, Scissors, Gauge, Mic, CheckCircle, Star } from 'lucide-react'

const faqs = [
  { q: 'How much can I boost the volume of an audio file?', a: 'Use the Volume Boost slider to increase gain up to 300% of the original. Moderate boosts (up to 200%) preserve audio quality well. Higher boosts on loud tracks may introduce clipping, which is normal.' },
  { q: 'What file formats does the volume booster support?', a: 'MP3, WAV, OGG, M4A, and AAC files. The output is a downloadable WAV or MP3 file depending on your export setting.' },
  { q: 'Does boosting volume reduce the audio quality?', a: 'At up to 200% boost, quality is well-preserved. At 300%, very loud sections may clip slightly. You can use Fade In/Fade Out to smooth the transition.' },
  { q: 'Is this tool free and safe to use?', a: 'Yes — 100% free, no account needed, and your audio file never leaves your device. All processing is local in your browser.' },
  { q: 'Can I boost the volume of a voice recording or podcast?', a: 'Absolutely. This is the most common use — boosting quiet microphone recordings, lectures, and podcasts to a listenable level.' },
]

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }

const relatedTools = [
  { name: 'Audio Trimmer', desc: 'Cut or crop any audio file online', href: '/tools/audio-trimmer', icon: Scissors },
  { name: 'Audio Extractor', desc: 'Extract MP3 audio from video files', href: '/tools/audio-extractor', icon: Gauge },
  { name: 'Audio Speed Changer', desc: 'Speed up or slow down audio', href: '/tools/audio-speed-changer', icon: Gauge },
  { name: 'Voice Recorder', desc: 'Record microphone audio online', href: '/tools/voice-recorder', icon: Mic },
]

export default function VolumeBoosterClient() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Wyori Free Volume Booster',
    url: 'https://www.wyori.app/tools/volume-booster',
    description: 'Increase the volume of quiet audio recordings and music tracks up to 300% for free. Works entirely in your browser — no uploads, no account needed.',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern browser (Chrome, Firefox, Safari, Edge)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', ratingCount: '284', bestRating: '5', worstRating: '1' },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.wyori.app' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.wyori.app/tools' },
      { '@type': 'ListItem', position: 3, name: 'Volume Booster', item: 'https://www.wyori.app/tools/volume-booster' },
    ],
  }

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Boost Audio Volume Online for Free',
    description: 'Increase the volume of any audio file online for free using Wyori Volume Booster.',
    step: [
      { '@type': 'HowToStep', name: 'Upload your audio file', text: 'Click Choose File and select an MP3, WAV, OGG, or M4A audio file from your device.' },
      { '@type': 'HowToStep', name: 'Set the volume boost level', text: 'Switch to the Volume tab and drag the slider to your desired gain level — from 50% to 300%.' },
      { '@type': 'HowToStep', name: 'Export & download', text: 'Click Export & Save to download the boosted audio in your preferred format.' },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <AudioStudioWorkspace
        initialTab="volume"
        toolTitle="Free Online Volume Booster"
        toolSubtitle="Boost the volume of quiet audio recordings and music tracks up to 300% instantly in your browser. Free, private, no account needed."
      />

      <div className="bg-[#fafafa] dark:bg-[#080f1a] border-t border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6 py-20 space-y-20">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: 'Up to 300%', label: 'Volume boost range' },
              { num: '100%', label: 'Free, no limits' },
              { num: '0 uploads', label: 'Stays on your device' },
              { num: 'MP3/WAV/OGG', label: 'Supported formats' },
            ].map((s) => (
              <div key={s.label} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-5 text-center">
                <div className="text-xl font-extrabold text-[#FF5A00] mb-1">{s.num}</div>
                <div className="text-xs text-gray-500 dark:text-neutral-400">{s.label}</div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">How to boost audio volume online — 3 steps</h2>
            <p className="text-gray-500 dark:text-neutral-400 text-sm mb-8">No software needed. Works in Chrome, Firefox, Safari, and Edge.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { n: '01', title: 'Upload your audio file', body: 'Click "Choose File" and select an MP3, WAV, OGG, or M4A audio file from your device.' },
                { n: '02', title: 'Set the volume boost level', body: 'Switch to the Volume tab and drag the slider to your desired gain level — from 50% to 300%.' },
                { n: '03', title: 'Export & download', body: 'Click "Export & Save" to download the boosted audio. Choose MP3, WAV, FLAC, or OGG as output format.' },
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
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">What people use this for</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {['Boosting quiet voice memos and voice recordings','Increasing podcast audio to broadcast volume','Making quiet YouTube or lecture downloads audible','Amplifying microphone recordings before sharing','Fixing low-volume audio from old recordings','Boosting audio from screen recordings'].map((u) => (
                <div key={u} className="flex items-center gap-4 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#FF5A00] shrink-0" />
                  <span className="text-sm font-medium text-gray-800 dark:text-neutral-200">{u}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Volume Booster vs. desktop audio editors</h2>
            <div className="grid md:grid-cols-2 gap-5 text-sm">
              {[
                { title: 'No download required', body: 'Open in your browser and start immediately. No Audacity, no Adobe Audition, no GarageBand.' },
                { title: '100% private', body: 'Your audio file never leaves your device. No cloud upload, no storage on third-party servers.' },
                { title: 'Free with no watermarks', body: 'Unlike many audio tools, Wyori adds no watermark and puts no limit on file count or length.' },
                { title: 'Works on mobile', body: 'Volume boosting works on iOS Safari and Android Chrome — no app installation needed.' },
              ].map((f) => (
                <div key={f.title} className="flex gap-3">
                  <Star className="w-4 h-4 text-[#FF5A00] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white mb-0.5">{f.title}</div>
                    <div className="text-gray-500 dark:text-neutral-400 leading-relaxed">{f.body}</div>
                  </div>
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
            <h2 className="text-xl font-bold mb-2">Share your audio file with a clean short link</h2>
            <p className="text-sm text-orange-100 mb-5">Create a branded, trackable link for your audio. See who clicks and from where.</p>
            <Link href="/url-shortener" className="inline-block px-7 py-3 bg-white text-[#FF5A00] font-bold rounded-xl text-sm hover:bg-orange-50 transition-colors">Create a free short link</Link>
          </div>

        </div>
      </div>
    </>
  )
}
