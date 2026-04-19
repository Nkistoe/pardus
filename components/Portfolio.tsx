'use client'

import { motion } from 'framer-motion'
import PortfolioCard from './PortfolioCard'
import NeuralGrid from './effects/NeuralGrid'

const COMPANIES = [
  {
    num: 'PDS.01',
    name: 'Pardus',
    nameItalic: 'Concierge',
    tagline: 'AI Sales Engine for SMBs',
    desc: 'An AI sales assistant and dynamic quoting engine for small and mid-sized businesses, deploying on WordPress, WooCommerce, Shopify, and custom web applications. Concierge qualifies leads, answers product questions from a verified knowledge base, and issues priced quotes, all in a POPIA-compliant pipeline. Our first product, our first proof, and the origin story of the group.',
    meta: [
      { label: 'Status', value: 'Building', dot: 'build' as const },
      { label: 'GA Target', value: 'Q4 2026' },
      { label: 'Stack', value: 'Claude · RAG · WhatsApp' },
    ],
  },
  {
    num: 'PDS.02',
    name: 'Pardus',
    nameItalic: 'AML',
    tagline: 'Enterprise Compliance',
    desc: 'A dedicated anti money laundering and regulatory compliance product for African financial institutions, fintechs, and regulated service businesses. Built to meet FIC, FICA, and pan-African obligations with modern tooling, continuous monitoring, and transparent audit trails. The most regulated work we will ever do, and the company that will define our institutional weight.',
    meta: [
      { label: 'Status', value: 'Planned', dot: 'plan' as const },
      { label: 'Segment', value: 'Enterprise, regulated' },
      { label: 'Posture', value: 'Institutional grade' },
    ],
  },
  {
    num: 'PDS.∞',
    name: 'The',
    nameItalic: 'Leap',
    tagline: 'Future Technologies for Africa',
    desc: 'A leopard does not walk to where it is going. When the moment is right, it leaps, forward and up. We believe Africa is preparing for the same motion. Pardus is positioning patiently across a handful of frontier categories we believe will define the next African decade. We are not ready to name those bets yet, and we will not be rushed into doing so. But we are building toward that moment with everything we have.',
    meta: [
      { label: 'Status', value: 'Watching', dot: 'watch' as const },
      { label: 'Horizon', value: 'Undated, patient' },
      { label: 'Posture', value: 'Read, then leap' },
    ],
  },
]

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="relative bg-obsidian text-bone py-[180px] overflow-hidden"
    >
      {/* Faint neural layer */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <NeuralGrid cols={30} rows={20} color="#d48a3f" />
      </div>

      <div
        className="max-w-[1400px] mx-auto relative z-10"
        style={{ paddingLeft: 'clamp(24px, 4vw, 48px)', paddingRight: 'clamp(24px, 4vw, 48px)' }}
      >
        {/* Head */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[80px] mb-[100px] items-end">
          <div>
            <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-copper-bright mb-7 flex items-center gap-4 font-medium">
              <motion.span
                className="block h-px bg-copper-bright origin-left"
                initial={{ scaleX: 0, width: 36 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              Chapter II, The Portfolio
            </div>
            <motion.h2
              className="font-serif font-normal leading-[0.92] tracking-[-0.025em]"
              style={{ fontSize: 'clamp(48px, 7vw, 120px)' }}
              initial={{ opacity: 0, y: 40, filter: 'blur(14px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Two companies.
              <br />
              <em className="italic text-copper-bright">And the leap.</em>
            </motion.h2>
          </div>
          <motion.p
            className="font-serif text-[22px] leading-[1.55] text-bone-dim max-w-[460px] pb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Each Pardus company stands on its own, with its own team, its own customers, and
            its own revenue discipline. What unites them is a shared{' '}
            <em className="italic text-copper-bright">standard of work</em>, and a shared
            belief in what Africa can become.
          </motion.p>
        </div>

        {/* Companies */}
        <div className="border-b border-white/15">
          {COMPANIES.map((company, i) => (
            <PortfolioCard key={company.num} {...company} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
