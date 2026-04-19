'use client'

import { motion, Variants } from 'framer-motion'
import { ReactNode } from 'react'

interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  blur?: number
  duration?: number
  once?: boolean
}

/**
 * Wraps children in a motion div that fades/slides/deblurs into view as
 * it enters the viewport. The blur easing is the signature "AI rendering"
 * feel, like an image coming into focus.
 */
export default function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 40,
  blur = 12,
  duration = 1,
  once = true,
}: RevealOnScrollProps) {
  const variants: Variants = {
    hidden: {
      opacity: 0,
      y,
      filter: `blur(${blur}px)`,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2, margin: '0px 0px -80px 0px' }}
      variants={variants}
    >
      {children}
    </motion.div>
  )
}
