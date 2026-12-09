'use client'

import Link from 'next/link'
import { useState, type ComponentProps } from 'react'

/**
 * A Link that only prefetches when the user shows intent (hover, focus or touch),
 * instead of as soon as it scrolls into view. Use it for big grids of links
 * (tool lists, footer) so phones don't download dozens of pages in the background.
 */
export default function IntentLink({ onMouseEnter, onFocus, onTouchStart, ...props }: ComponentProps<typeof Link>) {
  const [active, setActive] = useState(false)
  return (
    <Link
      {...props}
      prefetch={active ? null : false}
      onMouseEnter={(e) => {
        setActive(true)
        onMouseEnter?.(e)
      }}
      onFocus={(e) => {
        setActive(true)
        onFocus?.(e)
      }}
      onTouchStart={(e) => {
        setActive(true)
        onTouchStart?.(e)
      }}
    />
  )
}
