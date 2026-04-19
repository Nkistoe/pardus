'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin copper progress bar pinned to the top of the viewport. Tracks
 * document scroll. Subtle but gives the site a purposeful, "in-motion" feel.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 right-0 h-[2px] bg-copper origin-left z-[300]"
      style={{ scaleX }}
    />
  )
}
