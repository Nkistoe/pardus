'use client'

import { motion } from 'framer-motion'
import NeuralGrid from './effects/NeuralGrid'
import MagneticButton from './effects/MagneticButton'
import ScrambleText from './effects/ScrambleText'

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-obsidian text-bone py-[200px] text-center overflow-hidden"
    >
      {/* Background neural layer */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <NeuralGrid cols={34} rows={18} color="#d48a3f" />
      </div>

      {/* Copper radial wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(212,138,63,0.08) 0%, transparent 60%)',
        }}
      />

      <div
        className="max-w-[1400px] mx-auto relative z-10"
        style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        <motion.div
          className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper-bright mb-8"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <ScrambleText text="Correspondence" />
        </motion.div>

        <motion.h2
          className="font-serif font-normal leading-[0.9] tracking-[-0.03em] mb-12 max-w-[1100px] mx-auto"
          style={{ fontSize: 'clamp(52px, 9vw, 150px)' }}
          initial={{ opacity: 0, y: 40, filter: 'blur(18px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          We are <em className="italic text-copper-bright">building</em>.
          <br />
          Come <em className="italic text-copper-bright">find</em> us.
        </motion.h2>

        <motion.p
          className="font-serif text-[22px] text-bone-dim max-w-[620px] mx-auto mb-14 leading-[1.5]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          We love hearing from operators, institutional partners, and builders who want to
          help us make <em className="italic text-copper-bright">one company very well</em>,
          for a very long time. Every letter gets an answer, usually within two working
          days.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          <MagneticButton
            href="mailto:hello@pardus.africa"
            className="inline-flex items-center gap-3 bg-copper text-bone px-9 py-5 font-mono text-[11px] tracking-[0.26em] uppercase font-medium cursor-pointer hover:bg-copper-bright transition-colors duration-300"
          >
            Write to Pardus <span aria-hidden>→</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
