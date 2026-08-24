import type { Metadata } from "next"
import VoiceRecorderClient from "./client"

export const metadata: Metadata = {
  title: "Free Online Voice Recorder — Record Audio in Browser | Wyori",
  description: "Record your voice or microphone audio directly in your browser and download as MP3. Free online voice recorder — no downloads, no signup, 100% private.",
  keywords: ["voice recorder online","online voice recorder","record audio online free","microphone recorder browser","voice recorder free","audio recorder online","record voice online","online mic recorder","browser voice recorder","record audio free"],
  openGraph: {
    title: "Free Online Voice Recorder | Wyori",
    description: "Record microphone audio directly in your browser and download as MP3. 100% free and private.",
    url: "https://wyori.app/tools/voice-recorder",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://wyori.app/tools/voice-recorder" },
}

export default function VoiceRecorderPage() {
  return <VoiceRecorderClient />
}
