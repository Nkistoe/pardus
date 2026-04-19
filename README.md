# Pardus

A Next.js 14 + TypeScript build of the Pardus parent-company site.

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Stack

- **Next.js 14** with App Router
- **React 18**
- **TypeScript**, strict mode
- **Tailwind CSS** for layout and design tokens
- **Framer Motion** for animation
- **next/font/google** for Instrument Serif, Archivo, and IBM Plex Mono

## Design language

- **Palette.** Bone (`#ede6d6`) dominant, obsidian (`#0a0908`) for the dark sections, a single copper accent (`#b8732f`). The palette variables live in `tailwind.config.ts`.
- **Typography.** Instrument Serif for display italics, Archivo for body, IBM Plex Mono for technical metadata.
- **Tone.** Thoughtful, purposeful, enthusiastic. South African English throughout. Commas, no em dashes.

## Animation strategy

The site is animated to suggest intelligence without being busy. Every animation is spring-damped, uses long durations, and resolves with precision. Four motion primitives do most of the work.

1. **Blur-focus reveals.** Sections enter with a short Y-translate and a blur-to-clear filter. This feels like an image rendering into view, the signature "AI" texture of the site.
2. **Text scramble.** `ScrambleText` renders text that cycles through random symbols then resolves letter-by-letter when scrolled into view. Used on the Contact section eyebrow and available for any heading.
3. **Scroll-linked dissolve.** The hero is tied to scroll progress and fades, translates, and blurs out as the user scrolls away, so it feels like it is surrendering the stage rather than just leaving it.
4. **Magnetic CTAs.** Primary buttons gently follow the cursor on hover with spring physics.

Supporting effects:

- **NeuralGrid.** SVG layer of pulsing dots behind hero, portfolio, and contact. Randomised phase per dot.
- **ScrollProgress.** Thin copper bar across the top of the viewport tied to document scroll.
- **CursorSpotlight.** A soft copper glow that follows the cursor on pointer devices, disabled on touch and when reduced motion is requested.
- **GrainOverlay.** SVG film grain for warmth.
- **Portfolio tilt.** Each company card has a 3D mouse-tracked tilt with a copper sweep line on hover.
- **Timeline draw-in.** The horizontal line in the Horizon section scales in from the left when in view.

All motion respects `prefers-reduced-motion`.

## Structure

```
app/
  layout.tsx       // fonts, metadata, global html shell
  page.tsx         // composes all sections
  globals.css      // Tailwind layers, scrollbar, selection, reduced-motion
components/
  Nav.tsx
  Hero.tsx
  Ticker.tsx
  Manifesto.tsx
  Portfolio.tsx
  PortfolioCard.tsx
  Method.tsx
  Horizon.tsx
  Contact.tsx
  Footer.tsx
  effects/
    ScrambleText.tsx
    NeuralGrid.tsx
    ScrollProgress.tsx
    CursorSpotlight.tsx
    GrainOverlay.tsx
    MagneticButton.tsx
    RevealOnScroll.tsx
lib/
  utils.ts
```

## Content edits

All copy lives inline in the component files for now. The portfolio, method, and horizon sections use local data arrays at the top of each component, so content changes are straightforward:

- Portfolio companies: `components/Portfolio.tsx`, `COMPANIES`
- Method principles: `components/Method.tsx`, `PRINCIPLES`
- Timeline nodes: `components/Horizon.tsx`, `NODES`
- Ticker items: `components/Ticker.tsx`, `TICKER_ITEMS`
- Manifesto body: `components/Manifesto.tsx`, `PARAGRAPHS`

If you would like any of these lifted into a CMS (Sanity, Contentful, Payload, or a simple MDX file), that is a small refactor.

## Build

```bash
npm run build
npm start
```

Deploys cleanly to Vercel with zero config.

## Accessibility

- `color-scheme: light` declared in both HTML meta and CSS to prevent forced dark-mode inversion on Chrome Android and Samsung Internet.
- All decorative elements are `aria-hidden`.
- `prefers-reduced-motion` disables animations and transitions globally.
- Scramble text components expose the real text via `aria-label` so screen readers are unaffected.
