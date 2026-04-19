const TICKER_ITEMS = [
  { pds: 'PDS.01', accent: 'Concierge', desc: 'AI sales engine' },
  { pds: 'PDS.02', accent: 'AML', desc: 'Enterprise compliance' },
  { pds: 'PDS.∞', accent: 'The Leap', desc: 'What comes next' },
  { text: 'Est. MMXXV · Johannesburg · Patience as doctrine' },
] as const

/**
 * Horizontal infinite ticker sitting between the hero and manifesto.
 * Duplicated inline for seamless CSS-driven scroll (no JS loop cost).
 */
export default function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="border-t border-b border-ink/15 py-[18px] overflow-hidden bg-ink/[0.02] relative">
      <div className="flex gap-[60px] whitespace-nowrap font-mono text-[11px] tracking-[0.2em] uppercase text-sand animate-ticker w-max">
        {doubled.map((item, i) => (
          <span key={i} className="shrink-0">
            {'pds' in item ? (
              <>
                {item.pds} <span className="text-copper">{item.accent}</span> · {item.desc}
              </>
            ) : (
              item.text
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
