'use client'

import React, { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export const Spotlight = ({
  className,
  fill = '#FF5A00',
}: {
  className?: string
  fill?: string
}) => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY })
  }

  const handleMouseEnter = () => setOpacity(1)
  const handleMouseLeave = () => setOpacity(0)

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden dark:block',
        className
      )}
      style={{
        background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255, 90, 0, 0.08), transparent 80%)`,
      }}
    />
  )
}
