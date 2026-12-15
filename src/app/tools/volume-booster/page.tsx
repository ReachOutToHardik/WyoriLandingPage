import { hreflang } from '@/lib/i18n/routes'
import type { Metadata } from 'next'
import VolumeBoosterClient from './client'

export const metadata: Metadata = {
  title: 'Volume Booster: Make MP3 & Audio Louder Online',
  description: 'Boost quiet MP3s, voice notes and videos up to 400% with a built-in limiter that stops crackling. Free, runs in your browser, nothing is uploaded.',
  keywords: [
    'volume booster online',
    'mp3 volume booster',
    'boost audio online',
    'increase audio volume online',
    'audio volume booster online',
    'online volume booster',
    'volume booster online free',
    'boost mp3 volume',
    'increase mp3 volume online',
    'mp3 volume booster online',
    'volume boost online',
    'sound booster online',
    'increase volume online',
    'boost audio volume online',
    'make audio louder online',
    'volume increaser online',
    'audio amplifier online free',
    'volume booster mp3',
    'online volume booster free',
    'sound volume booster online',
    'volume increase online',
    'boost volume online',
    'volume boost mp3',
    'volume booster no download',
    'increase volume mp3 online',
    'free mp3 volume booster',
    'wav volume booster',
    'wav louder',
    'boost audio file volume',
    'audio file volume booster',
    'volume booster wav',
    'amplify audio online',
    'voice amplifier online',
    'increase volume of mp3 online',
    'increase song volume online',
    'boost voice',
    'booster mp3',
    'booster online',
  ],
  openGraph: {
    title: 'Free Online Volume Booster — Make Audio Louder Up to 300%',
    description: 'Boost quiet audio tracks up to 300% for free. Works in your browser, no uploads needed, no signup.',
    url: 'https://www.wyori.app/tools/volume-booster',
    type: 'website',
    siteName: 'Wyori',
    images: [{ url: '/og?p=/tools/volume-booster', width: 1200, height: 630, alt: 'Volume Booster Online - Wyori' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Volume Booster Online — Boost MP3 Volume Up to 300%',
    description: 'Increase audio volume online for free. No download, no signup. Works in browser.',
    images: ['/og?p=/tools/volume-booster'],
    creator: '@wyoriapp',
  },
  alternates: { canonical: 'https://www.wyori.app/tools/volume-booster', languages: hreflang('/tools/volume-booster') },
}

export default function VolumeBoosterPage() {
  return <VolumeBoosterClient />
}
