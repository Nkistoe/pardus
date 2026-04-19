import type { Metadata } from 'next'
import { Instrument_Serif, Archivo, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-archivo',
  display: 'swap',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pardus, the Leap forward.',
  description:
    "A parent company for Africa's next generation of operating businesses. Two companies today, in artificial intelligence and enterprise compliance.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-ZA"
      className={`${instrument.variable} ${archivo.variable} ${mono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light" />
      </head>
      <body className="bg-bone text-ink antialiased">{children}</body>
    </html>
  )
}
