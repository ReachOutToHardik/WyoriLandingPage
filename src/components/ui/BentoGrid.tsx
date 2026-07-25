'use client'

import React from 'react'
import { cn } from '@/lib/utils'

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string
  children?: React.ReactNode
}) => {
  return (
    <div
      className={cn(
        'grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto',
        className
      )}
    >
      {children}
    </div>
  )
}

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
  tag,
}: {
  className?: string
  title?: string | React.ReactNode
  description?: string | React.ReactNode
  header?: React.ReactNode
  icon?: React.ReactNode
  tag?: string
}) => {
  return (
    <div
      className={cn(
        'row-span-1 rounded-3xl group/bento hover:shadow-2xl transition duration-300 p-6 md:p-7 bg-[#080809] border border-neutral-800 flex flex-col justify-between space-y-4 hover:border-[#FF5A00]/40 relative overflow-hidden',
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-1 transition duration-300 relative z-10">
        {tag && (
          <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">
            {tag}
          </span>
        )}
        <div className="flex items-center gap-2 mb-2">
          {icon}
          <div className="font-serif font-extrabold text-white text-lg tracking-tight">
            {title}
          </div>
        </div>
        <div className="font-normal text-[#A3A3A3] text-xs leading-relaxed">
          {description}
        </div>
      </div>
    </div>
  )
}
