'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ReactNode, useRef } from 'react'

interface MetaRow {
  label: string
  value: ReactNode
  dot?: 'build' | 'plan' | 'watch'
}

interface PortfolioCardProps {
  num: string
  name: string
  nameItalic: string
  tagline: string
  desc: string
  meta: MetaRow[]
  index: number
}

const DOT_COLORS: Record<string, string> = {
  build: '#d48a3f',
  plan: '#8a8071',
  watch: '#d48a3f',
}

export default function PortfolioCard({
  num,
  name,
  nameItalic,
  tagline,
  desc,
  meta,
  index,
}: PortfolioCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)

  // 3D tilt on hover
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 200,
    damping: 25,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 200,
    damping: 25,
  })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative grid gap-8 md:gap-12 md:grid-cols-[80px_1fr_1.2fr_240px] py-14 border-t border-white/15 cursor-pointer items-start"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ paddingLeft: 24, paddingRight: 24 }}
    >
      {/* Copper sweep line on hover */}
      <motion.span
        className="absolute top-0 left-0 h-px bg-copper-bright"
        initial={{ width: 0 }}
        whileHover={{ width: '100%' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Num */}
      <div className="font-mono text-[11px] tracking-[0.24em] text-sand pt-2">{num}</div>

      {/* Identity */}
      <div>
        <h3 className="font-serif text-[clamp(32px,3.5vw,44px)] font-normal leading-[1.02] tracking-[-0.015em] group-hover:text-copper-bright transition-colors duration-500">
          {name} <em className="italic">{nameItalic}</em>
        </h3>
        <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-copper-bright mt-4">
          {tagline}
        </div>
      </div>

      {/* Desc */}
      <div className="text-[15px] leading-[1.7] text-bone-dim pt-2">{desc}</div>

      {/* Meta */}
      <div className="pt-2 font-mono text-[10px] tracking-[0.2em] uppercase text-sand">
        {meta.map((row, i) => (
          <div
            key={i}
            className={`flex justify-between py-2 ${
              i < meta.length - 1 ? 'border-b border-dashed border-white/15' : ''
            }`}
          >
            <span>{row.label}</span>
            <strong className="text-bone font-normal flex items-center gap-2">
              {row.dot && (
                <motion.span
                  className="inline-block w-2 h-2 rounded-full"
                  style={{ backgroundColor: DOT_COLORS[row.dot] }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              {row.value}
            </strong>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
