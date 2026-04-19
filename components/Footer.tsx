'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-obsidian text-bone pt-20 pb-10 border-t border-white/15 relative">
      <div
        className="max-w-[1400px] mx-auto"
        style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2.4fr_1fr_1fr_1fr] gap-10 lg:gap-[60px] mb-20">
          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-serif text-[48px] md:text-[56px] font-normal leading-none tracking-[-0.02em] mb-5 flex items-baseline gap-3.5">
              <span className="w-[14px] h-[14px] bg-copper rounded-full inline-block" />
              Pardus
            </div>
            <p className="font-serif italic text-bone-dim text-[17px] max-w-[380px] leading-[1.5]">
              A Johannesburg parent company, building patiently in artificial intelligence
              and enterprise compliance, and watching the frontier for what lets Africa
              leap.
            </p>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-sand mt-6">
              Panthera pardus · solitaria, patiens, exacta
            </div>
          </motion.div>

          {/* Portfolio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <h4 className="font-mono text-[10px] tracking-[0.26em] uppercase text-copper-bright mb-5 font-medium">
              Portfolio
            </h4>
            <a
              href="#portfolio"
              className="block text-bone-dim text-[14px] mb-2.5 hover:text-copper-bright transition-colors duration-300"
            >
              Pardus Concierge
            </a>
            <a
              href="#portfolio"
              className="block text-bone-dim text-[14px] mb-2.5 hover:text-copper-bright transition-colors duration-300"
            >
              Pardus AML
            </a>
            <a
              href="#portfolio"
              className="block text-bone-dim text-[14px] mb-2.5 hover:text-copper-bright transition-colors duration-300"
            >
              The Leap
            </a>
          </motion.div>

          {/* Office */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h4 className="font-mono text-[10px] tracking-[0.26em] uppercase text-copper-bright mb-5 font-medium">
              Office
            </h4>
            <p className="text-bone-dim text-[14px] leading-[1.7]">
              Rivonia, Sandton
              <br />
              Johannesburg, 2196
              <br />
              South Africa
            </p>
          </motion.div>

          {/* Correspond */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <h4 className="font-mono text-[10px] tracking-[0.26em] uppercase text-copper-bright mb-5 font-medium">
              Correspond
            </h4>
            <a
              href="mailto:hello@pardus.africa"
              className="block text-bone-dim text-[14px] mb-2.5 hover:text-copper-bright transition-colors duration-300"
            >
              hello@pardus.africa
            </a>
            <a
              href="#"
              className="block text-bone-dim text-[14px] mb-2.5 hover:text-copper-bright transition-colors duration-300"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="block text-bone-dim text-[14px] mb-2.5 hover:text-copper-bright transition-colors duration-300"
            >
              The Journal
            </a>
          </motion.div>
        </div>

        <div className="pt-8 border-t border-white/15 flex flex-wrap justify-between gap-4 font-mono text-[10px] tracking-[0.22em] uppercase text-sand">
          <span>© MMXXVI Pardus Holdings (Pty) Ltd</span>
          <span>Registered in the Republic of South Africa</span>
          <span>Patience as doctrine.</span>
        </div>
      </div>
    </footer>
  )
}
