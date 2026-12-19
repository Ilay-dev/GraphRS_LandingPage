import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { MathWaveCanvas } from './MathWaveCanvas'
import { useLanguage } from '../lib/i18n'

const FAN_PHONES = [
  { id: 'lesson', label: 'Skizzenfeld & KaTeX', src: '/screenshots/02_lesson.png' },
  { id: 'home', label: 'Lernpfad', src: '/screenshots/01_home.png' },
  { id: 'pi', label: 'Frag Pi KI', src: '/screenshots/03_pi_chat.png' },
] as const

const SUPPORTERS = [
  {
    id: 'eckstein',
    name: 'Eckstein Komponente',
    href: 'https://www.eckstein-shop.de/',
    src: '/logos/eckstein-komponente.png',
    imgClass: 'h-6 sm:h-7 w-auto object-contain',
  },
  {
    id: 'roboter',
    name: 'Roboter-Bausatz.de',
    href: 'https://www.roboter-bausatz.de/',
    src: '/logos/roboter-bausatz.png',
    imgClass: 'h-5 sm:h-6 w-auto object-contain',
  },
] as const

export function HeroSection() {
  const { t } = useLanguage()
  const [focused, setFocused] = useState(1)
  const [fanSpread, setFanSpread] = useState(215)

  useEffect(() => {
    const updateSpread = () => {
      const w = window.innerWidth
      if (w < 480) setFanSpread(92)
      else if (w < 768) setFanSpread(145)
      else setFanSpread(215)
    }
    updateSpread()
    window.addEventListener('resize', updateSpread, { passive: true })
    return () => window.removeEventListener('resize', updateSpread)
  }, [])

  return (
    <section className="relative overflow-hidden pt-24 pb-12 sm:pt-36 sm:pb-20">
      <MathWaveCanvas />

      {/* Subtle Zinc/White Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-55 blur-[120px] sm:h-[520px] sm:w-[820px]"
        style={{
          background:
            'radial-gradient(circle, rgba(250,250,250,0.09) 0%, rgba(63,63,70,0.18) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 text-center sm:px-10">
        <h1 className="font-syne mx-auto max-w-[820px] text-[30px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#fafafa] sm:text-[48px] md:text-[56px]">
          {t.hero.headlineLine1}
          <span className="mt-1 block bg-gradient-to-b from-[#fafafa] via-[#d4d4d8] to-[#71717a] bg-clip-text text-transparent">
            {t.hero.headlineHighlight}
          </span>
        </h1>

        <p className="mx-auto mt-4 max-w-[520px] text-[14.5px] leading-[1.6] text-[#a1a1aa] sm:mt-5 sm:text-[16px]">
          {t.hero.subtext}
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-3.5">
          <a
            href="https://graph-rs-app.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-[46px] w-full max-w-[260px] items-center justify-center gap-2 rounded-full bg-[#fafafa] px-7 text-[14px] font-semibold text-[#18181b] shadow-[0_12px_36px_-10px_rgba(250,250,250,0.3)] transition-all hover:bg-[#e4e4e7] active:scale-[0.98] sm:h-[50px] sm:w-auto sm:text-[14.5px]"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>

          <a
            href="https://github.com/Lukas-eft/GraphRS_app"
            target="_blank"
            rel="noopener noreferrer"
            className="spatial-glass inline-flex h-[46px] w-full max-w-[260px] items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium text-[#fafafa] transition-colors hover:border-[#3f3f46] sm:h-[50px] sm:w-auto sm:text-[14.5px]"
          >
            <span>{t.hero.secondaryCta}</span>
          </a>
        </div>

        {/* 3D Spatial Interactive Triple-Phone Fan (Responsive on Mobile & Desktop) */}
        <div className="mt-10 sm:mt-16">
          <div className="relative mx-auto flex min-h-[345px] max-w-[900px] items-center justify-center sm:min-h-[480px] md:min-h-[520px]">
            {FAN_PHONES.map((phone, idx) => {
              const offset = idx - focused
              const isCenter = offset === 0
              const translateX = offset * fanSpread
              const rotate = offset * 9
              const scale = isCenter ? 1 : 0.82
              const zIndex = isCenter ? 30 : 20 - Math.abs(offset)

              return (
                <button
                  key={phone.id}
                  type="button"
                  onClick={() => setFocused(idx)}
                  aria-label={phone.label}
                  style={{
                    transform: `translateX(${translateX}px) rotate(${rotate}deg) scale(${scale})`,
                    zIndex,
                  }}
                  className={`absolute w-[166px] cursor-pointer overflow-hidden rounded-[28px] border-2 bg-[#141416] p-1.5 transition-all duration-500 ease-out focus:outline-none sm:w-[225px] sm:rounded-[34px] sm:p-2 md:w-[255px] md:rounded-[36px] ${
                    isCenter
                      ? 'border-white/35 shadow-[0_28px_80px_-18px_rgba(0,0,0,0.95),0_0_36px_-12px_rgba(250,250,250,0.18)] opacity-100'
                      : 'border-[#27272a] opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="overflow-hidden rounded-[22px] bg-[#09090b] sm:rounded-[26px] md:rounded-[28px]">
                    <img
                      src={phone.src}
                      alt={phone.label}
                      className="block aspect-[9/19.2] w-full object-cover object-top select-none"
                    />
                  </div>
                </button>
              )
            })}
          </div>

          <p className="mt-2 font-mono-code text-[11px] text-[#71717a] sm:mt-3 sm:text-[11.5px]">
            {t.hero.tapHint}
          </p>
        </div>

        {/* Supporters */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:mt-14 sm:gap-3.5">
          <span className="font-mono-code text-[10.5px] tracking-[0.14em] text-[#71717a] uppercase sm:text-[11px]">
            {t.hero.supportedBy}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {SUPPORTERS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center rounded-xl bg-white/95 px-3.5 py-2 opacity-90 shadow-lg transition-all hover:scale-[1.04] hover:opacity-100 sm:px-4"
              >
                <img src={s.src} alt={s.name} className={s.imgClass} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
