'use client'

import React from 'react'
import AudioStudioWorkspace from '@/components/AudioStudioWorkspace'

export default function VolumeBoosterPage() {
  return (
    <AudioStudioWorkspace
      initialTab="volume"
      toolTitle="Volume Booster"
      toolSubtitle="Increase decibel volume levels of quiet recordings and audio tracks up to 300% directly in your web browser."
    />
  )
}
