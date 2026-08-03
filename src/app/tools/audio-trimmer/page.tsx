'use client'

import React from 'react'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'

export default function AudioTrimmerPage() {
  return (
    <AudioStudioWorkspace
      initialTab="trim"
      toolTitle="Audio Trimmer & Cutter"
      toolSubtitle="Cut out parts of a song, trim silence, and crop audio tracks directly inside your web browser. 100% Client-Side."
    />
  )
}
