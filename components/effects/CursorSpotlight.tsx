'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A soft copper glow that follows the cursor on pointer devices. Disabled
 * on touch. Uses mix-blend-overlay for a warm-highlight feel across both
 * light and dark sections.
 */
export default function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(hover: none)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setEnabled(true)

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden
      className="fixed pointer-events-none z-[150] mix-blend-overlay"
      animate={{ x: pos.x - 260, y: pos.y - 260 }}
      transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
      style={{
        width: 520,
        height: 520,
        background:
          'radial-gradient(circle, rgba(184,115,47,0.18) 0%, rgba(184,115,47,0.05) 35%, transparent 65%)',
      }}
    />
  )
}
