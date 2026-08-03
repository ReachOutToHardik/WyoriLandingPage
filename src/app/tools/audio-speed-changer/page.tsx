'use client'

import React from 'react'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'

export default function SpeedChangerPage() {
  return (
    <AudioStudioWorkspace
      initialTab="speed"
      toolTitle="Audio Speed Changer"
      toolSubtitle="Slow down or speed up audio tracks from 0.5x to 2.0x without changing pitch directly inside your web browser."
    />
  )
}
