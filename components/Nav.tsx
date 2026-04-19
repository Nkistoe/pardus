'use client'

import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'

const LINKS = ['Philosophy', 'Portfolio', 'Method', 'Horizon', 'Contact']

const LINK_HREFS: Record<string, string> = {
  Philosophy: '#manifesto',
  Portfolio: '#portfolio',
  Method: '#method',
  Horizon: '#horizon',
  Contact: '#contact',
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 20)
  })

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[100] backdrop-blur-md flex justify-between items-center"
      animate={{
        paddingTop: scrolled ? 18 : 24,
        paddingBottom: scrolled ? 18 : 24,
        backgroundColor: scrolled ? 'rgba(237,230,214,0.85)' : 'rgba(237,230,214,0.6)',
      }}
      style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="font-serif text-[22px] md:text-[26px] font-normal tracking-tight text-obsidian flex items-baseline gap-[10px]"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <span className="w-[10px] h-[10px] bg-copper rounded-full inline-block relative -top-[2px]" />
        Pardus
      </motion.div>

      <motion.div
        className="hidden lg:flex gap-[40px] font-mono text-[11px] tracking-[0.22em] uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {LINKS.map((link) => (
          <a
            key={link}
            href={LINK_HREFS[link]}
            className="text-ink hover:text-copper transition-colors duration-300"
          >
            {link}
          </a>
        ))}
      </motion.div>

      <motion.div
        className="hidden sm:block font-mono text-[10px] tracking-[0.22em] uppercase text-sand"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        26°09′S · 28°02′E
      </motion.div>
    </motion.nav>
  )
}
