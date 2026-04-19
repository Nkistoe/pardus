'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

interface NeuralGridProps {
  cols?: number
  rows?: number
  color?: string
  className?: string
}

/**
 * SVG grid of dots that pulse at random phases, like a data layer just
 * beneath the surface. Used as a subtle background in the hero and elsewhere.
 */
export default function NeuralGrid({
  cols = 24,
  rows = 14,
  color = '#b8732f',
  className = '',
}: NeuralGridProps) {
  const dots = useMemo(() => {
    const out: { r: number; c: number; delay: number; dur: number }[] = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out.push({
          r,
          c,
          delay: Math.random() * 5,
          dur: 3 + Math.random() * 3,
        })
      }
    }
    return out
  }, [cols, rows])

  const cell = 40
  const width = cols * cell
  const height = rows * cell

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      <svg
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
        viewBox={`0 0 ${width} ${height}`}
      >
        {dots.map((dot, i) => (
          <motion.circle
            key={i}
            cx={dot.c * cell + cell / 2}
            cy={dot.r * cell + cell / 2}
            r={1}
            fill={color}
            initial={{ opacity: 0.06 }}
            animate={{ opacity: [0.06, 0.35, 0.06] }}
            transition={{
              duration: dot.dur,
              repeat: Infinity,
              delay: dot.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  )
}
