import { LanguageProvider } from './lib/i18n'
import { SmoothScroll } from './components/SmoothScroll'
import { AmbientBackdrop } from './components/AmbientBackdrop'
import { HeroSection } from './components/HeroSection'
import { FeaturesShowcase } from './components/FeaturesShowcase'
import { VideoDemoSection } from './components/VideoDemoSection'
import { QuoteSection } from './components/QuoteSection'

export function App() {
  return (
    <LanguageProvider>
      <main className="relative min-h-screen w-full">
        <SmoothScroll />
        <AmbientBackdrop />
        <div className="relative z-10">
          <HeroSection />
          <FeaturesShowcase />
          <VideoDemoSection />
          <QuoteSection />
        </div>
      </main>
    </LanguageProvider>
  )
}

export default App
