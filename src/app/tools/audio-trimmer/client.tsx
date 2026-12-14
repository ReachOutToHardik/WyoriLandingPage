'use client'

import React from 'react'
import IntentLink from '@/components/IntentLink'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'
import { AUDIO_TOOLS } from '@/lib/toolsCatalog'
import { ChevronDown, Volume2, Gauge, Mic, CheckCircle, Star } from 'lucide-react'

const faqs = [
  { q: 'What is the difference between cutting, cropping and trimming audio?', a: 'They mean the same job here: keeping one part of a recording and removing the rest. Trimming usually means shaving the start and end, cropping or cutting means keeping a section from anywhere in the track. In Wyori you do all three by dragging the two orange edges around the part you want.' },
  { q: 'How do I trim an MP3 audio file online?', a: 'Upload your MP3, WAV, or OGG file above. Drag the waveform handles to set your start and end points, then click "Export" to download the trimmed audio.' },
  { q: 'Can I cut out a section from the middle of a track?', a: 'Yes. Use the start and end time inputs to select any section of the audio to keep or remove. You can trim from the beginning, end, or any point in the middle.' },
  { q: 'How do I remove silence from an audio file?', a: 'Upload the audio, identify the silent sections on the waveform, set the trim handles to cut them out, then export. Works for silence at the start, end, or middle.' },
  { q: 'What audio formats does the trimmer support?', a: 'MP3, WAV, M4A, AAC, OGG, FLAC and the audio from MP4/WebM videos. You can export a real MP3 (128–320 kbps) or a lossless WAV.' },
  { q: 'Is the audio trimmer free with no watermarks?', a: 'Yes — completely free. No account required. No watermarks added. Your file never leaves your browser.' },
  { q: 'Can I trim audio on my phone?', a: 'Yes. The audio trimmer works on iOS Safari and Android Chrome. No app download required.' },
]

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }

const relatedTools = AUDIO_TOOLS.filter((t) => t.href !== '/tools/audio-trimmer').slice(0, 8)

export default function AudioTrimmerClient() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Wyori Free Audio Trimmer',
    url: 'https://www.wyori.app/tools/audio-trimmer',
    description: 'Free online audio trimmer and cutter. Trim, cut, or crop any MP3, WAV, or OGG audio file directly in your browser. No uploads, 100% private, instant results.',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern browser (Chrome, Firefox, Safari, Edge)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.wyori.app' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.wyori.app/tools' },
      { '@type': 'ListItem', position: 3, name: 'Audio Trimmer', item: 'https://www.wyori.app/tools/audio-trimmer' },
    ],
  }

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Trim Audio Online for Free',
    description: 'Cut, trim, or crop any MP3, WAV, or OGG audio file directly in your browser using Wyori Audio Trimmer.',
    step: [
      { '@type': 'HowToStep', name: 'Upload your audio file', text: 'Click Choose File and select an MP3, WAV, OGG, or M4A file from your device.' },
      { '@type': 'HowToStep', name: 'Set trim points', text: 'Drag the waveform handles to set your desired start and end points.' },
      { '@type': 'HowToStep', name: 'Export the trimmed audio', text: 'Click Export to download the trimmed audio file.' },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <AudioStudioWorkspace
        currentPath="/tools/audio-trimmer"
        initialTab="trim"
        toolTitle="Audio Trimmer & MP3 Cutter"
        toolSubtitle="Cut, trim or crop MP3, WAV, M4A and more to the exact second. Drag the handles on the waveform, add fades, and download. Free and private."
      />

      <div className="bg-[#fafafa] dark:bg-[#080f1a] border-t border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6 py-20 space-y-20">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: 'Waveform', label: 'Precision editor' },
              { num: '8+ formats', label: 'MP3, WAV, M4A, FLAC, video' },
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
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">How to trim audio online — 3 steps</h2>
            <p className="text-gray-500 dark:text-neutral-400 text-sm mb-8">Works in Chrome, Firefox, Safari, and Edge. No download or installation required.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { n: '01', title: 'Upload your audio file', body: 'Click "Choose File" and select an MP3, WAV, OGG, or M4A audio file from your device. Drag & drop also works.' },
                { n: '02', title: 'Set your trim points', body: 'Use the waveform editor to drag the start and end handles to the exact points you want to keep. Preview in real time.' },
                { n: '03', title: 'Export & download', body: 'Click "Export" to download your trimmed audio file. Choose MP3 or WAV as your output format.' },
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
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">What people use the audio trimmer for</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {['Remove silence at the start or end of a recording','Cut a song clip for ringtone or notification sound','Trim a podcast intro or outro','Extract a specific section from a long audio file','Remove an unwanted part from a voice memo','Crop background music for a video project'].map((u) => (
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
                <IntentLink key={t.href} href={t.href} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-5 hover:border-[#FF5A00]/40 hover:shadow-md transition-all group">
                  <t.icon className="w-5 h-5 text-[#FF5A00] mb-3" />
                  <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-[#FF5A00] transition-colors">{t.name}</div>
                  <div className="text-xs text-gray-500 dark:text-neutral-400">{t.desc}</div>
                </IntentLink>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
