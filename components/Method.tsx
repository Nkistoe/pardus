'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface Principle {
  num: string
  title: ReactNode
  body: string
}

const PRINCIPLES: Principle[] = [
  {
    num: 'i.',
    title: (
      <>
        Research before <em className="italic text-copper">taste</em>.
      </>
    ),
    body: 'We do the reading first. Often for years. We enter a category only when we have a genuine point of view, and when we do, we enter completely.',
  },
  {
    num: 'ii.',
    title: (
      <>
        Execute the <em className="italic text-copper">known</em> better.
      </>
    ),
    body: 'Most winning products are not new ideas. They are old ideas executed with unusual care. We love being the team that finally does the obvious thing properly.',
  },
  {
    num: 'iii.',
    title: (
      <>
        Vertical where it <em className="italic text-copper">matters</em>.
      </>
    ),
    body: 'We build vertically where quality demands it, and we partner where it does not. The intelligence layer is ours. The compliance engine is ours. The CDN is not.',
  },
  {
    num: 'iv.',
    title: (
      <>
        Revenue is the <em className="italic text-copper">proof</em>.
      </>
    ),
    body: 'A Pardus company must earn its keep. From day one, on its own merits. Revenue is the proof that the work matters to someone other than us, and that is the only proof that counts.',
  },
]

export default function Method() {
  return (
    <section id="method" className="py-[180px] relative bg-bone">
      <div
        className="max-w-[1400px] mx-auto"
        style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        {/* Head */}
        <div className="mb-[100px] max-w-[900px]">
          <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper mb-7 flex items-center gap-4 font-medium">
            <motion.span
              className="block h-px bg-copper origin-left"
              initial={{ scaleX: 0, width: 36 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            />
            Chapter III, The Method
          </div>
          <motion.h2
            className="font-serif font-normal leading-[0.95] tracking-[-0.022em] text-obsidian"
            style={{ fontSize: 'clamp(44px, 6vw, 100px)' }}
            initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            How we <em className="italic text-copper">build</em>, and what we refuse to
            compromise on.
          </motion.h2>
        </div>

        {/* Principles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-ink/15">
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={i}
              className={`py-12 relative ${
                i > 0 ? 'lg:pl-8 lg:border-l lg:border-ink/15' : ''
              } ${i > 0 && i < PRINCIPLES.length ? 'md:pl-8 md:border-l md:border-ink/15' : ''}
              md:border-t-0 border-t border-ink/15 first:border-t-0 md:first:border-t-0`}
              style={{ paddingRight: i < PRINCIPLES.length - 1 ? '2rem' : 0 }}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <motion.div
                className="font-serif italic text-[32px] text-copper mb-9"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 + 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {p.num}
              </motion.div>
              <h4 className="font-serif text-[28px] font-normal leading-[1.1] tracking-[-0.01em] mb-5 text-obsidian">
                {p.title}
              </h4>
              <p className="text-[14px] leading-[1.65] text-ink">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
