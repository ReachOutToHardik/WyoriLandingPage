'use client'

import React from 'react'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'

export default function AudioExtractorPage() {
  return (
    <AudioStudioWorkspace
      initialTab="trim"
      toolTitle="Audio Extractor (Video to MP3)"
      toolSubtitle="Upload MP4, MOV, or WebM video files and rip high-fidelity MP3 audio tracks directly in your browser."
    />
  )
}
