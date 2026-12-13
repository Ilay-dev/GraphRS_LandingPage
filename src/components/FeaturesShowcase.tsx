import { Compass, Sparkles, BookOpen, Trophy } from 'lucide-react'
import { PiLogo } from './PiLogo'
import { IPhone15ProMax } from './IPhone15ProMax'
import { Reveal } from './Reveal'
import { useLanguage } from '../lib/i18n'

const LEFT_ICONS = [Compass, Sparkles] as const
const RIGHT_ICONS = [BookOpen, Trophy] as const

export function FeaturesShowcase() {
  const { t } = useLanguage()

  const leftFeatures = t.showcase.leftFeatures.map((item, idx) => ({
    ...item,
    Icon: LEFT_ICONS[idx],
  }))

  const rightFeatures = t.showcase.rightFeatures.map((item, idx) => ({
    ...item,
    Icon: RIGHT_ICONS[idx],
  }))
  return (
    <section
      id="features"
      className="relative w-full overflow-hidden py-24 sm:py-32"
    >
      {/* Subtle ambient radial glow behind the phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 60%, rgba(250, 250, 250, 0.045) 0%, rgba(39, 39, 42, 0.14) 28%, rgba(12, 12, 14, 0) 64%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-10">
        {/* Centered Header */}
        <Reveal direction="up" className="mx-auto max-w-[900px] text-center">
          <p className="mb-3.5 text-[13.5px] font-normal text-[#a1a1aa]">
            {t.showcase.eyebrowPrefix}{' '}
            <span className="font-medium text-[#fafafa]">
              {t.showcase.eyebrowHighlight}
            </span>
          </p>
          <h2 className="text-[28px] leading-[1.18] font-medium tracking-[-0.025em] text-[#fafafa] sm:text-[38px] md:text-[42px]">
            {t.showcase.headlineLine1}
            <br className="hidden md:block" /> {t.showcase.headlineLine2}
          </h2>
        </Reveal>

        {/* Radial Orbit Showcase Layout */}
        <div className="relative mt-16 flex flex-col items-center lg:mt-20 lg:min-h-[680px] lg:flex-row lg:items-center lg:justify-center">
          {/* Faint Circular Orbit Ring (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[490px] w-[490px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#27272a]/85 lg:block xl:h-[540px] xl:w-[540px]"
          />

          {/* Left Feature Column (Desktop) */}
          <div className="order-2 mt-12 grid w-full max-w-[540px] grid-cols-1 gap-8 sm:grid-cols-2 lg:order-1 lg:mt-0 lg:flex lg:w-[320px] lg:flex-col lg:justify-between lg:gap-44 lg:pr-10">
            {leftFeatures.map(({ title, description, Icon }, index) => (
              <Reveal
                key={title}
                direction="left"
                delay={140 + index * 140}
              >
                <div className="group flex items-start gap-4 lg:flex-row lg:justify-end lg:text-right">
                  <div className="order-2 lg:order-1">
                    <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#fafafa]">
                      {title}
                    </h3>
                    <p className="mt-1.5 max-w-[230px] text-[13.5px] leading-[1.55] text-[#a1a1aa]">
                      {description}
                    </p>
                  </div>

                  <div className="order-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#27272a] bg-[#141416]/90 text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#3f3f46] group-hover:bg-[#18181b] lg:order-2">
                    <Icon className="h-[18px] w-[18px] text-[#e4e4e7]" strokeWidth={1.75} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Center iPhone 15 Pro Max Mockup with Floating Medallions */}
          <Reveal
            direction="scale"
            delay={80}
            className="relative order-1 flex items-center justify-center lg:order-2"
          >
            {/* Left Floating Blurred Depth Badge */}
            <div
              aria-hidden="true"
              className="animate-float-slow pointer-events-none absolute -left-8 top-[54%] z-0 flex h-[78px] w-[78px] -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#3f3f46] via-[#27272a] to-[#141416] shadow-[0_12px_32px_rgba(0,0,0,0.85)] blur-[1.2px] opacity-80 sm:-left-12 sm:h-[88px] sm:w-[88px]"
            >
              <span className="font-mono-code text-[22px] font-semibold tracking-tight text-[#d4d4d8]">
                ∑
              </span>
            </div>

            {/* Right Floating Tactile Pi Medallion */}
            <div
              aria-hidden="true"
              className="animate-float-delayed pointer-events-none absolute -right-7 top-[48%] z-20 flex h-[78px] w-[78px] -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#fafafa] via-[#e4e4e7] to-[#a1a1aa] p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.85),inset_0_2px_4px_rgba(255,255,255,0.9)] sm:-right-11 sm:h-[90px] sm:w-[90px]"
            >
              <div className="flex h-full w-full items-center justify-center rounded-full border border-[#18181b]/15 bg-gradient-to-br from-[#fafafa] to-[#d4d4d8]">
                <PiLogo className="h-10 w-10 -rotate-6 text-[#09090b] sm:h-11 sm:w-11" />
              </div>
            </div>

            {/* Realistic iPhone 15 Pro Max Hardware Mockup */}
            <IPhone15ProMax>
              <img
                src="/screenshots/01_home.png"
                alt="Graph.Rs mobile learning path interface"
                className="block h-full w-full object-contain select-none"
                loading="lazy"
              />
            </IPhone15ProMax>
          </Reveal>

          {/* Right Feature Column (Desktop) */}
          <div className="order-3 mt-8 grid w-full max-w-[540px] grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-0 lg:flex lg:w-[320px] lg:flex-col lg:justify-between lg:gap-44 lg:pl-10">
            {rightFeatures.map(({ title, description, Icon }, index) => (
              <Reveal
                key={title}
                direction="right"
                delay={180 + index * 140}
              >
                <div className="group flex items-start gap-4 text-left">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#27272a] bg-[#141416]/90 text-[#fafafa] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#3f3f46] group-hover:bg-[#18181b]">
                    <Icon className="h-[18px] w-[18px] text-[#e4e4e7]" strokeWidth={1.75} />
                  </div>

                  <div>
                    <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#fafafa]">
                      {title}
                    </h3>
                    <p className="mt-1.5 max-w-[230px] text-[13.5px] leading-[1.55] text-[#a1a1aa]">
                      {description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
