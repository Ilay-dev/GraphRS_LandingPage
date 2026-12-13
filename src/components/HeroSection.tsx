import { ArrowRight } from 'lucide-react'
import { Navbar } from './Navbar'
import { ParticleSphere } from './ParticleSphere'
import { LogoMarquee } from './LogoMarquee'
import { useLanguage } from '../lib/i18n'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-hidden select-none">
      {/* Subtle ambient depth vignette matching Graph.Rs Zinc Darkmode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 56%, rgba(39, 39, 42, 0.25) 0%, rgba(20, 20, 22, 0.14) 36%, rgba(12, 12, 14, 0) 68%)',
        }}
      />

      {/* Animated 3D Particle Sphere */}
      <ParticleSphere />

      {/* Floating Liquid Glass Top Navigation */}
      <Navbar />

      {/* Center Hero Content (non-selectable) */}
      <div className="relative z-10 mx-auto flex flex-1 flex-col items-center justify-center px-6 pt-24 text-center select-none">
        {/* Announcement Badge */}
        <a
          href="#demo"
          className="group mb-7 inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b]/75 px-3.5 py-1.5 text-[12px] font-normal text-[#fafafa] backdrop-blur-md transition-colors duration-200 hover:border-[#3f3f46] hover:bg-[#27272a]/70"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#fafafa] shadow-[0_0_8px_rgba(250,250,250,0.8)]" />
          <span>{t.hero.badge}</span>
          <ArrowRight className="h-3 w-3 text-[#a1a1aa] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#fafafa]" />
        </a>

        {/* Main Display Headline */}
        <h1 className="max-w-[960px] text-[42px] leading-[1.08] font-normal tracking-[-0.03em] text-[#fafafa] sm:text-[60px] md:text-[72px]">
          {t.hero.headlineStart}{' '}
          <span className="font-serif-italic text-[1.06em] font-normal tracking-[-0.01em] text-[#fafafa]">
            {t.hero.headlineItalic}
          </span>
          <br />
          {t.hero.headlineLine2}
        </h1>

        {/* Subheadline */}
        <p className="mt-5 max-w-[490px] text-[14px] leading-[1.6] font-normal text-[#a1a1aa] sm:text-[15px]">
          {t.hero.subtext}
        </p>

        {/* CTA Button Pair */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="https://graph-rs-app.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#fafafa] px-6 text-[13.5px] font-medium text-[#18181b] transition-all duration-200 hover:bg-[#e4e4e7] active:scale-[0.98]"
          >
            {t.hero.primaryCta}
          </a>

          <a
            href="https://github.com/Lukas-eft/GraphRS_app"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-[44px] items-center justify-center gap-2 rounded-full border border-[#27272a] bg-[#18181b]/75 px-6 text-[13.5px] font-medium text-[#fafafa] backdrop-blur-md transition-all duration-200 hover:border-[#3f3f46] hover:bg-[#27272a]/80 active:scale-[0.98]"
          >
            <span>{t.hero.secondaryCta}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#a1a1aa] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#fafafa]" />
          </a>
        </div>
      </div>

      {/* Bottom Supported-By Logo Marquee */}
      <LogoMarquee />
    </section>
  )
}
