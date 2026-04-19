import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import Manifesto from '@/components/Manifesto'
import Portfolio from '@/components/Portfolio'
import Method from '@/components/Method'
import Horizon from '@/components/Horizon'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/effects/ScrollProgress'
import CursorSpotlight from '@/components/effects/CursorSpotlight'
import GrainOverlay from '@/components/effects/GrainOverlay'

export default function Home() {
  return (
    <main className="relative">
      {/* Global overlays and indicators */}
      <ScrollProgress />
      <CursorSpotlight />
      <GrainOverlay />

      {/* Structure */}
      <Nav />
      <Hero />
      <Ticker />
      <Manifesto />
      <Portfolio />
      <Method />
      <Horizon />
      <Contact />
      <Footer />
    </main>
  )
}
