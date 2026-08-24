import type { Metadata } from "next"
import AudioTrimmerClient from "./client"

export const metadata: Metadata = {
  title: "Audio Trimmer Online — Cut & Crop MP3 Audio Free | Wyori",
  description: "Free online audio trimmer and cutter. Trim, cut, or crop any MP3, WAV, or OGG audio file directly in your browser. No uploads, 100% private, instant results.",
  keywords: ["audio trimmer online","mp3 cutter online","trim audio online","cut audio online free","crop audio file","audio cutter free","trim mp3 online","remove silence from audio","cut song online","audio editor free online","trim audio clip"],
  openGraph: {
    title: "Free Online Audio Trimmer & Cutter | Wyori",
    description: "Trim, cut, and crop audio files online for free. Works in your browser, no server uploads.",
    url: "https://wyori.app/tools/audio-trimmer",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://wyori.app/tools/audio-trimmer" },
}

export default function AudioTrimmerPage() {
  return <AudioTrimmerClient />
}
