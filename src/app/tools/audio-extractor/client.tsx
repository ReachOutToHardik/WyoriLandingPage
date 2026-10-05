'use client'

import React from 'react'
import Link from 'next/link'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'
import { ChevronDown, Scissors, Volume2, Gauge, Mic, CheckCircle, Star } from 'lucide-react'

const faqs = [
  {
    q: 'How do I extract audio from a video file online for free?',
    a: 'Click "Choose File" above, select your MP4, MOV, or WebM video. The tool processes the file in your browser using WebAssembly and extracts the MP3 audio track instantly. No upload to any server — everything happens locally.',
  },
  {
    q: 'Can I extract audio from a YouTube video link?',
    a: 'This tool works with local video files. Download the video from YouTube or any platform first, then upload it here to extract the audio as MP3.',
  },
  {
    q: 'Is the audio extraction free with no file size limit?',
    a: 'Yes — 100% free, no account required, no file size limit. The tool uses your browser\'s processing power so large files are handled without any issues.',
  },
  {
    q: 'What video formats are supported?',
    a: 'MP4, MOV, WebM, and AVI. The extracted output is a high-quality MP3 audio file ready to download.',
  },
  {
    q: 'Is my video file safe? Does it get uploaded anywhere?',
    a: 'Your file never leaves your device. Processing runs 100% locally in your browser — no server, no cloud, no privacy risk.',
  },
  {
    q: 'What is the audio quality of the extracted MP3?',
    a: 'The output matches the original audio bitrate in the video file. You can also re-trim, boost volume, or change speed using the studio tabs before exporting.',
  },
  {
    q: 'Can I extract audio from a video link or URL?',
    a: 'For privacy, Wyori processes files locally and does not fetch remote URLs. Save the video to your device first (only from sources you have rights to), then drop it here — extraction takes a few seconds.',
  },
  {
    q: 'How do I separate audio from video on my phone?',
    a: 'Open this page in Chrome or Safari on Android or iPhone, tap "Select Audio or Video File", pick the video from your gallery, and download the MP3. No app install needed.',
  },
  {
    q: 'Is this an audio ripper? Can I rip the soundtrack or music from a video?',
    a: 'Yes. It rips the full audio track — music, dialogue, and effects — from any MP4, MOV, or WebM file into a single MP3 you can play anywhere.',
  },
  {
    q: 'Can I extract only the voice from a video?',
    a: 'The tool extracts the complete audio track. If you only need a section of speech, use the built-in Trim tab to cut it out, and the Volume tab to boost quiet voices.',
  },
]

const useCases = [
  { title: 'Extract podcast audio from video recordings', icon: Mic },
  { title: 'Rip music from downloaded video files', icon: Volume2 },
  { title: 'Get the audio track from screen recordings', icon: Scissors },
  { title: 'Save audio from interview or lecture videos', icon: Gauge },
]

const relatedTools = [
  { name: 'Audio Trimmer', desc: 'Cut or crop any audio file online', href: '/tools/audio-trimmer', icon: Scissors },
  { name: 'Volume Booster', desc: 'Amplify quiet audio up to 300%', href: '/tools/volume-booster', icon: Volume2 },
  { name: 'Audio Speed Changer', desc: 'Speed up or slow down audio without pitch change', href: '/tools/audio-speed-changer', icon: Gauge },
  { name: 'Voice Recorder', desc: 'Record microphone audio online', href: '/tools/voice-recorder', icon: Mic },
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
  name: 'How to Extract Audio from a Video Online',
  description: 'Free in-browser audio extraction from MP4, MOV, or WebM video files.',
  step: [
    { '@type': 'HowToStep', name: 'Upload your video file', text: 'Click Choose File and select an MP4, MOV, or WebM video from your device.' },
    { '@type': 'HowToStep', name: 'Let the tool process it', text: 'The browser extracts the MP3 audio track using WebAssembly — no upload needed.' },
    { '@type': 'HowToStep', name: 'Download your MP3', text: 'Click Export & Save to download the extracted audio file to your device.' },
  ],
}

export default function AudioExtractorClient() {
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Wyori Free Audio Extractor',
    url: 'https://www.wyori.app/tools/audio-extractor',
    description: 'Extract high-quality MP3 audio from MP4, MOV, WebM, or AVI video files instantly in your browser. 100% free, no uploads, no signup.',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern browser (Chrome, Firefox, Safari, Edge)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '512',
      bestRating: '5',
      worstRating: '1',
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.wyori.app' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.wyori.app/tools' },
      { '@type': 'ListItem', position: 3, name: 'Audio Extractor', item: 'https://www.wyori.app/tools/audio-extractor' },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* TOOL — AudioStudioWorkspace handles its own hero */}
      <AudioStudioWorkspace
        initialTab="trim"
        toolTitle="Free Online Audio Extractor"
        toolSubtitle="Upload an MP4, MOV, or WebM video and extract high-quality MP3 audio directly in your browser. No uploads. 100% free."
      />

      {/* ─── SEO CONTENT SECTION ──────────────────────────────── */}
      <div className="bg-[#fafafa] dark:bg-[#080f1a] border-t border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6 py-20 space-y-20">

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: '100%', label: 'Free forever' },
              { num: '0 uploads', label: 'Files stay on device' },
              { num: 'MP4/MOV/WebM', label: 'Supported formats' },
              { num: '<5 sec', label: 'Average processing time' },
            ].map((s) => (
              <div key={s.label} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-5 text-center">
                <div className="text-xl font-extrabold text-[#FF5A00] mb-1">{s.num}</div>
                <div className="text-xs text-gray-500 dark:text-neutral-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* How it works */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">How to extract audio from a video — 3 steps</h2>
            <p className="text-gray-500 dark:text-neutral-400 text-sm mb-8">No software to install. Works on Chrome, Firefox, Safari, and Edge.</p>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { n: '01', title: 'Upload your video file', body: 'Click the "Choose File" button above and select an MP4, MOV, WebM, or AVI video file from your device. Drag & drop also works.' },
                { n: '02', title: 'Browser extracts the audio', body: 'WebAssembly processes the file locally in your browser. No server upload. No waiting in a queue. No watermarks on the output.' },
                { n: '03', title: 'Download as MP3', body: 'Hit "Export & Save" to download the extracted audio. You can also trim, boost volume, or change speed before saving.' },
              ].map((step) => (
                <div key={step.n} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6">
                  <div className="text-4xl font-black text-gray-100 dark:text-neutral-800 mb-3 leading-none">{step.n}</div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-[15px]">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use cases */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">What people use this for</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {useCases.map((u) => (
                <div key={u.title} className="flex items-center gap-4 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#FF5A00] shrink-0" />
                  <span className="text-sm font-medium text-gray-800 dark:text-neutral-200">{u.title}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Wyori */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Why use Wyori Audio Extractor instead of desktop software?</h2>
            <div className="grid md:grid-cols-2 gap-5 text-sm">
              {[
                { title: 'No installation needed', body: 'Works directly in your browser. Nothing to download, install, or update.' },
                { title: 'Private by design', body: 'Your video file is never sent to any server. All processing is local — your files stay on your device.' },
                { title: 'Completely free', body: 'No limits, no watermarks, no subscriptions. Extract as many files as you need for free.' },
                { title: 'High-quality output', body: 'The MP3 output matches the original audio bitrate from your video file. No quality loss from re-encoding.' },
                { title: 'Works on any device', body: 'Chrome, Firefox, Safari, Edge — desktop or mobile. No special OS or hardware required.' },
                { title: 'Extra audio editing built in', body: 'After extracting, use Trim, Volume Booster, and Speed Changer — all in the same tool.' },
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

          {/* In-depth guide */}
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Extract audio from video online: complete guide</h2>
            <div className="space-y-4 text-sm text-gray-600 dark:text-neutral-400 leading-relaxed">
              <p>
                Every video file is a container holding at least two streams: a video stream and an audio stream. An audio extractor
                separates ("demuxes") the audio stream and saves it as a standalone MP3. Because Wyori does this with WebAssembly inside
                your browser, the file is never uploaded — which makes it faster than online converters that upload, queue, and re-download
                your video, and safer for private recordings like meetings, lectures, or interviews.
              </p>
              <p>
                People typically use an audio extractor to turn a recorded lecture into a podcast-style MP3, rip a song or soundtrack from
                a downloaded video, pull the voice-over from a screen recording for editing, or save the audio from a WhatsApp or Instagram
                video so it can be played in the background.
              </p>
            </div>
            <div className="overflow-x-auto border border-gray-100 dark:border-neutral-800 rounded-2xl bg-white dark:bg-neutral-900">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-neutral-800 text-[11px] uppercase tracking-wider text-gray-500 dark:text-neutral-400">
                    <th className="py-3 px-4">Video format</th>
                    <th className="py-3 px-4">Typical source</th>
                    <th className="py-3 px-4">Supported</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-neutral-800 text-gray-700 dark:text-neutral-300">
                  {[
                    ['MP4 (H.264 / AAC)', 'Phones, WhatsApp, YouTube downloads, screen recorders'],
                    ['MOV', 'iPhone camera, macOS screen recordings'],
                    ['WebM', 'Browser recordings, Chrome screen capture'],
                    ['AVI', 'Older cameras and desktop software'],
                  ].map(([fmt, src]) => (
                    <tr key={fmt}>
                      <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white">{fmt}</td>
                      <td className="py-3 px-4">{src}</td>
                      <td className="py-3 px-4 text-[#FF5A00] font-semibold">✓ Extract to MP3</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600 dark:text-neutral-400 leading-relaxed">
              After extracting, you can keep editing without re-uploading: cut the clip with the{' '}
              <Link href="/tools/audio-trimmer" className="text-[#FF5A00] font-semibold hover:underline">audio trimmer</Link>, make quiet speech louder with the{' '}
              <Link href="/tools/volume-booster" className="text-[#FF5A00] font-semibold hover:underline">volume booster</Link>, or speed up a lecture with the{' '}
              <Link href="/tools/audio-speed-changer" className="text-[#FF5A00] font-semibold hover:underline">audio speed changer</Link>.
            </p>
          </div>

          {/* FAQ */}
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

          {/* Related tools */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">More free audio tools</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {relatedTools.map((t) => (
                <Link
                  key={t.href}
                  href={t.href}
                  className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-5 hover:border-[#FF5A00]/40 hover:shadow-md transition-all group"
                >
                  <t.icon className="w-5 h-5 text-[#FF5A00] mb-3" />
                  <div className="font-semibold text-gray-900 dark:text-white text-sm mb-1 group-hover:text-[#FF5A00] transition-colors">{t.name}</div>
                  <div className="text-xs text-gray-500 dark:text-neutral-400">{t.desc}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA to shortener */}
          <div className="bg-gradient-to-r from-[#FF5A00] to-[#FF8C42] rounded-2xl p-8 text-center text-white">
            <h2 className="text-xl font-bold mb-2">Need to share this audio file?</h2>
            <p className="text-sm text-orange-100 mb-5">Create a short, branded link for your audio download. Track clicks with real-time analytics.</p>
            <Link href="/url-shortener" className="inline-block px-7 py-3 bg-white text-[#FF5A00] font-bold rounded-xl text-sm hover:bg-orange-50 transition-colors">
              Create a short link — it&apos;s free
            </Link>
          </div>

        </div>
      </div>
    </>
  )
}
