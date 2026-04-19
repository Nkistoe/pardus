'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface TimelineNode {
  date: string
  title: ReactNode
  body: string
}

const NODES: TimelineNode[] = [
  {
    date: 'Now · 2025 to 2026',
    title: (
      <>
        Concierge <em className="italic text-copper">ships</em>
      </>
    ),
    body: 'First commercial product deploys to pilot customers. Revenue discipline from day one. The group earns its first real money, and its first real feedback loop.',
  },
  {
    date: 'Next · 2027',
    title: (
      <>
        AML <em className="italic text-copper">enters market</em>
      </>
    ),
    body: 'Compliance product reaches enterprise customers. The group passes through its regulated inflection point, and becomes institutionally credible.',
  },
  {
    date: 'Beyond · Undated',
    title: (
      <>
        The <em className="italic text-copper">leap</em>
      </>
    ),
    body: 'When the reading is done and the moment is right, we commit. To the frontier categories that will let Africa move forward, and up. We are watching them carefully, and we are excited about the possibilities.',
  },
]

export default function Horizon() {
  return (
    <section
      id="horizon"
      className="py-[180px] relative"
      style={{ background: 'linear-gradient(to bottom, #ede6d6, #e4ddc8)' }}
    >
      <div
        className="max-w-[1400px] mx-auto"
        style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        {/* Head */}
        <div className="text-center mb-[100px] max-w-[900px] mx-auto">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper mb-7 flex items-center justify-center gap-4 font-medium">
            <motion.span
              className="block h-px bg-copper origin-right"
              initial={{ scaleX: 0, width: 36 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            Chapter IV, The Leap
            <motion.span
              className="block h-px bg-copper origin-left"
              initial={{ scaleX: 0, width: 36 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <motion.h2
            className="font-serif font-normal leading-[0.95] tracking-[-0.024em] text-obsidian mt-5"
            style={{ fontSize: 'clamp(48px, 7vw, 110px)' }}
            initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Forward, and <em className="italic text-copper">up</em>.
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="max-w-[1100px] mx-auto relative">
          {/* Horizontal line that draws in */}
          <motion.div
            className="hidden lg:block absolute left-0 right-0 top-[88px] h-px bg-ink/15 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-5 relative">
            {NODES.map((node, i) => (
              <motion.div
                key={i}
                className="relative text-center px-3"
                initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: 0.3 + i * 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* Dot */}
                <motion.div
                  className="hidden lg:block w-[18px] h-[18px] rounded-full bg-bone border-2 border-copper mx-auto mb-7 relative z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.8 + i * 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ scale: 1.3, backgroundColor: '#b8732f' }}
                />
                {/* Mobile dot */}
                <div className="lg:hidden w-[10px] h-[10px] rounded-full bg-copper mx-auto mb-5" />

                <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-copper mb-3 font-medium">
                  {node.date}
                </div>
                <h5 className="font-serif text-[26px] font-normal leading-[1.1] text-obsidian mb-2.5">
                  {node.title}
                </h5>
                <p className="text-[13px] leading-[1.55] text-sand">{node.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
