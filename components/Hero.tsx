'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import NeuralGrid from './effects/NeuralGrid'
import MagneticButton from './effects/MagneticButton'

const HERO_META = [
  { label: 'Founded', value: 'Johannesburg, 2025' },
  { label: 'Today', value: 'AI · Compliance' },
  { label: 'Horizon', value: 'Ten years, minimum' },
  { label: 'Posture', value: 'Thoughtful, bold, built to last' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Scroll-linked exit transforms: the hero dissolves as you scroll past it
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, -120])
  const blur = useTransform(scrollYProgress, [0, 1], ['blur(0px)', 'blur(12px)'])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center pt-[140px] pb-[80px] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none opacity-70">
        <NeuralGrid />
      </div>

      {/* Content, tied to scroll for an intelligent exit */}
      <motion.div
        className="max-w-[1400px] mx-auto relative z-10 w-full"
        style={{ opacity, y, filter: blur, paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        {/* Meta row */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 pb-7 border-b border-ink/15"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {HERO_META.map((item, i) => (
            <motion.div
              key={item.label}
              className="font-mono text-[10px] tracking-[0.24em] uppercase text-sand"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
            >
              {item.label}
              <strong className="block text-obsidian font-normal mt-2 tracking-[0.16em] text-[11px]">
                {item.value}
              </strong>
            </motion.div>
          ))}
        </motion.div>

        {/* Display headline, blur-focus reveal on stagger */}
        <h1
          className="font-serif font-normal leading-[0.9] tracking-[-0.025em] text-obsidian mb-[72px]"
          style={{ fontSize: 'clamp(68px, 12vw, 200px)' }}
        >
          {['Pardus,', 'the Leap', 'forward.'].map((line, i) => (
            <motion.span
              key={line}
              className="block"
              initial={{ opacity: 0, y: 60, filter: 'blur(20px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 1.2,
                delay: 0.7 + i * 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {line === 'the Leap' ? (
                <>
                  the <em className="italic text-copper">Leap</em>
                </>
              ) : (
                line
              )}
            </motion.span>
          ))}
        </h1>

        {/* Foot row */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-[80px] items-end"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <p className="font-serif leading-[1.4] text-ink max-w-[620px]" style={{ fontSize: 'clamp(20px, 2vw, 28px)' }}>
            A parent company for Africa&apos;s next generation of operating businesses. Two companies today,
            in artificial intelligence and enterprise compliance. A horizon full of{' '}
            <em className="italic text-copper">what comes next</em>, and a serious appetite for
            getting there.
          </p>

          <div className="flex gap-5 items-center justify-start lg:justify-end flex-wrap">
            <a
              href="#portfolio"
              className="text-obsidian font-mono text-[11px] tracking-[0.26em] uppercase border-b border-obsidian pb-[6px] hover:text-copper hover:border-copper transition-colors duration-300"
            >
              The Portfolio
            </a>
            <MagneticButton
              href="#contact"
              className="inline-flex items-center gap-3 bg-obsidian text-bone px-9 py-5 font-mono text-[11px] tracking-[0.26em] uppercase font-medium cursor-pointer hover:bg-copper transition-colors duration-300"
            >
              Correspond <span aria-hidden>→</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="mt-24 flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] uppercase text-sand"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
        >
          <motion.span
            className="inline-block w-6 h-px bg-sand origin-left"
            animate={{ scaleX: [1, 0.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          Scroll to read
        </motion.div>
      </motion.div>
    </section>
  )
}
