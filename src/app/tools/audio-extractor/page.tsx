import type { Metadata } from 'next'
import AudioExtractorClient from './client'

export const metadata: Metadata = {
  title: 'Audio Extractor Online — Extract MP3 from Video Free | Wyori',
  description: 'Free online audio extractor. Extract high-quality MP3 audio from MP4, MOV, or WebM video files instantly in your browser. No uploads, no signup, 100% private.',
  keywords: ['audio extractor online','extract audio from video','extract mp3 from video','video to mp3','online mp3 extractor','free audio extractor','extract audio from url online','audio extractor link','website audio extractor','mp4 to mp3 online','free audio extract','audio ripper online','extract audio from url free','fast audio converter','sound track extractor'],
  openGraph: {
    title: 'Free Online Audio Extractor — Extract MP3 from Video | Wyori',
    description: 'Extract high-quality MP3 audio from any video file instantly in your browser. 100% free, no uploads.',
    url: 'https://wyori.app/tools/audio-extractor',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://wyori.app/tools/audio-extractor' },
}

export default function AudioExtractorPage() {
  return <AudioExtractorClient />
}
