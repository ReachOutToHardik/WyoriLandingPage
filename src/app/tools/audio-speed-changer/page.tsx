import type { Metadata } from "next"
import AudioSpeedClient from "./client"

export const metadata: Metadata = {
  title: "Audio Speed Changer Online — Speed Up or Slow Down Audio Free | Wyori",
  description: "Change the playback speed of any audio file from 0.25x to 4x without changing pitch. Free online audio speed changer — no uploads, works in your browser.",
  keywords: ["audio speed changer","change audio speed online","speed up audio online","slow down audio online","audio playback speed changer free","mp3 speed changer","audio tempo changer","slow audio without pitch change","speed audio without changing pitch","fast audio converter","podcast speed changer"],
  openGraph: {
    title: "Free Online Audio Speed Changer | Wyori",
    description: "Change audio playback speed from 0.25x to 4x without changing pitch. 100% free, works in browser.",
    url: "https://wyori.app/tools/audio-speed-changer",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  alternates: { canonical: "https://wyori.app/tools/audio-speed-changer" },
}

export default function AudioSpeedChangerPage() {
  return <AudioSpeedClient />
}
