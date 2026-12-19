import { LanguageProvider } from './lib/i18n'
import { SmoothScroll } from './components/SmoothScroll'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { PillarsShowcase } from './components/PillarsShowcase'
import { VideoAndFooter } from './components/VideoAndFooter'

export function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen w-full text-[#fafafa]">
        <SmoothScroll />
        <Navbar />
        <main>
          <HeroSection />
          <PillarsShowcase />
          <VideoAndFooter />
        </main>
      </div>
    </LanguageProvider>
  )
}

export default App
