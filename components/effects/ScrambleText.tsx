'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

const CHARS = '!<>-_\\/[]{}=+*^?#0123456789ABCXYZabc'

const scrambleAll = (text: string) =>
  text
    .split('')
    .map((c) =>
      c === ' ' || c === '\n' ? c : CHARS[Math.floor(Math.random() * CHARS.length)]
    )
    .join('')

interface ScrambleTextProps {
  text: string
  className?: string
  delay?: number
  revealSpeed?: number
  scrambleInterval?: number
}

/**
 * Renders text that appears scrambled, then resolves letter-by-letter when
 * scrolled into view. Signature effect for the "AI decoding" feel.
 */
export default function ScrambleText({
  text,
  className = '',
  delay = 0,
  revealSpeed = 55,
  scrambleInterval = 70,
}: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [display, setDisplay] = useState<string>(() => scrambleAll(text))

  useEffect(() => {
    if (!inView) return

    let scrambleTimer: ReturnType<typeof setInterval>
    let revealTimer: ReturnType<typeof setInterval>

    // Keep scrambling during the delay window
    scrambleTimer = setInterval(() => {
      setDisplay(scrambleAll(text))
    }, scrambleInterval)

    const startReveal = setTimeout(() => {
      clearInterval(scrambleTimer)
      let revealed = 0
      revealTimer = setInterval(() => {
        revealed += 1
        if (revealed > text.length) {
          clearInterval(revealTimer)
          setDisplay(text)
          return
        }
        const output = text
          .split('')
          .map((char, i) => {
            if (char === ' ' || char === '\n') return char
            if (i < revealed) return char
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
        setDisplay(output)
      }, revealSpeed)
    }, delay)

    return () => {
      clearInterval(scrambleTimer)
      clearInterval(revealTimer)
      clearTimeout(startReveal)
    }
  }, [inView, text, delay, revealSpeed, scrambleInterval])

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  )
}
