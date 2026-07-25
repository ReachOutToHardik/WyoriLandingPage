'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export const MovingBorder = ({
  children,
  duration = 2000,
  className,
  containerClassName,
  as: Component = 'button',
  ...otherProps
}: {
  children: React.ReactNode
  duration?: number
  className?: string
  containerClassName?: string
  as?: any
  [key: string]: any
}) => {
  return (
    <Component
      className={cn(
        'bg-transparent relative p-[1px] overflow-hidden rounded-2xl flex items-center justify-center',
        containerClassName
      )}
      {...otherProps}
    >
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(var(--circle-size, 200px) circle at var(--x, 0px) var(--y, 0px), #FF5A00 0%, transparent 80%)`,
        }}
      />
      <div
        className={cn(
          'relative bg-[#080809] border border-neutral-800 rounded-2xl z-10 w-full h-full flex items-center justify-center',
          className
        )}
      >
        {children}
      </div>
    </Component>
  )
}
