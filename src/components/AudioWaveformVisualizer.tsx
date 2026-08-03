'use client'

import { useEffect, useRef, useState } from 'react'

export function AudioWaveformVisualizer({ isPlaying = false }: { isPlaying?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let phase = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const bars = 40
      const barWidth = 4
      const gap = 3

      for (let i = 0; i < bars; i++) {
        const x = i * (barWidth + gap)
        const baseHeight = Math.sin(i * 0.2 + phase) * 15 + 20
        const height = isPlaying ? Math.max(6, baseHeight + Math.random() * 15) : Math.max(6, baseHeight)

        ctx.fillStyle = '#FF5A00'
        ctx.beginPath()
        ctx.roundRect(x, (canvas.height - height) / 2, barWidth, height, 2)
        ctx.fill()
      }

      if (isPlaying) {
        phase += 0.15
      } else {
        phase += 0.02
      }
      animationId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animationId)
  }, [isPlaying])

  return <canvas ref={canvasRef} width={280} height={50} className="mx-auto" />
}
