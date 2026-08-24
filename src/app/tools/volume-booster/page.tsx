import type { Metadata } from 'next'
import VolumeBoosterClient from './client'

export const metadata: Metadata = {
  title: 'Volume Booster Online — Boost Audio Volume Free | Wyori',
  description: 'Increase the volume of quiet audio recordings and music tracks up to 300% for free. Works entirely in your browser — no uploads, no account needed.',
  keywords: ['volume booster online','boost audio online','increase audio volume','boost mp3 volume','audio volume increaser free','loud volume converter','sound booster online','audio amplifier online free','mp3 volume booster','quiet audio boost'],
  openGraph: {
    title: 'Free Online Volume Booster — Amplify Audio | Wyori',
    description: 'Boost quiet audio tracks up to 300% for free. Works in your browser, no uploads needed.',
    url: 'https://wyori.app/tools/volume-booster',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://wyori.app/tools/volume-booster' },
}

export default function VolumeBoosterPage() {
  return <VolumeBoosterClient />
}
