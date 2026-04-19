'use client'

import { motion } from 'framer-motion'
import RevealOnScroll from './effects/RevealOnScroll'

const PARAGRAPHS = [
  {
    lead: true,
    html: (
      <>
        The leopard watches, and then it <em className="italic text-copper">moves</em>. A
        single, decisive leap. Forward, and up.
      </>
    ),
  },
  {
    lead: false,
    html: (
      <>
        We named the company for that entire motion. Not for the waiting alone, and not for
        the leap in isolation, but for the intelligence that connects the two. Patient
        preparation. Precise observation. And then, when the moment is right, commitment
        without hesitation.
      </>
    ),
  },
  {
    lead: false,
    html: (
      <>
        Pardus builds and holds operating companies for the long haul. We back fewer bets,
        we take them deeper, and we measure ourselves by what they actually accomplish in
        the world. We love the work, and we love the continent we are building for. Both
        deserve our best.
      </>
    ),
  },
  {
    lead: false,
    html: (
      <>
        Every Pardus company is built to a single standard, to be the best in its category,
        regardless of whether that category is loud or quiet today. Excellence compounds.
        Patience compounds. And, we believe, so does Africa.
      </>
    ),
  },
]

export default function Manifesto() {
  return (
    <section id="manifesto" className="py-[180px] relative">
      <div
        className="max-w-[1400px] mx-auto"
        style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-[140px] items-start">
          {/* Left column */}
          <RevealOnScroll>
            <div>
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper mb-7 flex items-center gap-4 font-medium">
                <motion.span
                  className="block h-px bg-copper origin-left"
                  initial={{ scaleX: 0, width: 36 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />
                Chapter I, The Name
              </div>
              <h2
                className="font-serif font-normal leading-[0.98] tracking-[-0.02em] text-obsidian"
                style={{ fontSize: 'clamp(40px, 5.5vw, 84px)' }}
              >
                Named for a creature that <em className="italic text-copper">leaps</em>.
              </h2>
              <div className="font-mono text-[10px] tracking-[0.26em] uppercase text-sand mt-10 pt-6 border-t border-ink/15">
                Panthera pardus · Patient · Precise · Decisive
              </div>
            </div>
          </RevealOnScroll>

          {/* Right column, body copy staggered */}
          <div className="space-y-6">
            {PARAGRAPHS.map((p, i) => (
              <motion.p
                key={i}
                className={
                  p.lead
                    ? 'font-serif text-[clamp(20px,2vw,26px)] leading-[1.45] text-obsidian mb-8'
                    : 'text-[17px] leading-[1.75] text-ink'
                }
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.9,
                  delay: 0.2 + i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {p.html}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
