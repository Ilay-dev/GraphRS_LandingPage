import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../lib/i18n'

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

export function PillarsShowcase() {
  const { t } = useLanguage()
  const count = t.pillars.length

  // Desktop sticky snappy parallax state
  const desktopSectionRef = useRef<HTMLDivElement | null>(null)
  const [desktopActiveIdx, setDesktopActiveIdx] = useState(0)
  const [microOffset, setMicroOffset] = useState(0)

  // Mobile sticky stacking deck parallax state (modeled after Ilay-dev/LandingPage ProjectsSection)
  const mobileSectionRef = useRef<HTMLDivElement | null>(null)
  const mobileItemRefs = useRef<Array<HTMLDivElement | null>>([])
  const mobileCardRefs = useRef<Array<HTMLElement | null>>([])
  const mobileDimRefs = useRef<Array<HTMLDivElement | null>>([])
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0)

  // Desktop scroll handler
  useEffect(() => {
    let rafId = 0

    const updateDesktop = () => {
      rafId = 0
      if (window.innerWidth < 1024) return
      const el = desktopSectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
      const normalized = clamp(-rect.top / scrollable, 0, 0.9999)

      const exactStep = normalized * count
      const nextIndex = clamp(Math.floor(exactStep), 0, count - 1)
      const localProgress = exactStep - nextIndex

      setDesktopActiveIdx((prev) => (prev === nextIndex ? prev : nextIndex))
      setMicroOffset((0.5 - localProgress) * 16)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(updateDesktop)
    }

    updateDesktop()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [count])

  // Mobile sticky stacking parallax handler
  useEffect(() => {
    let rafId = 0

    const updateMobile = () => {
      rafId = 0
      if (window.innerWidth >= 1024) return
      const vh = window.innerHeight || 1
      const focalY = vh * 0.44

      // Pass 1: Batch DOM reads
      const itemRects = new Array<DOMRect | null>(count).fill(null)
      const cardRects = new Array<DOMRect | null>(count).fill(null)
      for (let i = 0; i < count; i++) {
        const itemEl = mobileItemRefs.current[i]
        const cardEl = mobileCardRefs.current[i]
        if (!itemEl || !cardEl) continue
        itemRects[i] = itemEl.getBoundingClientRect()
        cardRects[i] = cardEl.getBoundingClientRect()
      }

      // Pass 2: Compute & apply writes
      let closestIdx = 0
      let closestDist = Infinity

      for (let i = 0; i < count; i++) {
        const cardEl = mobileCardRefs.current[i]
        const dimEl = mobileDimRefs.current[i]
        const rect = itemRects[i]
        const cardRect = cardRects[i]
        if (!cardEl || !rect || !cardRect) continue

        const cardCenterY = cardRect.top + cardRect.height * 0.5
        const distFromFocus = Math.abs(cardCenterY - focalY)
        if (distFromFocus < closestDist) {
          closestDist = distFromFocus
          closestIdx = i
        }

        if (cardRect.bottom < -vh * 0.6 || cardRect.top > vh * 1.6) continue

        let buryProgress = 0
        const nextRect = itemRects[i + 1]
        if (nextRect) {
          const stickyTop = 80 + i * 10
          const overlapStart = stickyTop + cardRect.height * 0.85
          const overlapSpan = Math.max(140, cardRect.height * 0.85)
          buryProgress = clamp((overlapStart - nextRect.top) / overlapSpan, 0, 1)
        }

        const entryProgress = clamp((rect.top - vh * 0.72) / (vh * 0.35), 0, 1)
        const scale = 1 - buryProgress * 0.036 - entryProgress * 0.03
        const translateY = entryProgress * 22 - buryProgress * 8
        const dimOpacity = buryProgress * 0.45

        cardEl.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`
        if (dimEl) {
          dimEl.style.opacity = dimOpacity.toFixed(3)
        }
      }

      setMobileActiveIdx((prev) => (prev !== closestIdx ? closestIdx : prev))
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(updateMobile)
    }

    updateMobile()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [count])

  const scrollToDesktopStep = (idx: number) => {
    const el = desktopSectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const sectionTop = window.scrollY + rect.top
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
    const targetY = sectionTop + ((idx + 0.15) / count) * scrollable
    window.scrollTo({ top: targetY, behavior: 'smooth' })
  }

  return (
    <section id="features" className="relative w-full">
      {/* ================================================================
          DESKTOP (>= 1024px): Snappy Sticky Viewport Parallax
         ================================================================ */}
      <div
        ref={desktopSectionRef}
        style={{ height: `${count * 72}vh` }}
        className="relative hidden w-full lg:block"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden pt-16 pb-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 54%, rgba(250, 250, 250, 0.04) 0%, rgba(39, 39, 42, 0.14) 36%, rgba(12, 12, 14, 0) 70%)',
            }}
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1120px] flex-col px-10">
            <div className="mx-auto mb-5 max-w-[700px] text-center">
              <span className="font-mono-code text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase">
                {t.pillarsHeader.eyebrow}
              </span>
              <h2 className="font-syne mt-1.5 text-[38px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#fafafa]">
                {t.pillarsHeader.headline}
              </h2>
            </div>

            <div className="relative mx-auto h-[500px] w-full">
              {t.pillars.map((pillar, idx) => {
                const isActive = idx === desktopActiveIdx
                const isPast = idx < desktopActiveIdx

                const stateClasses = isActive
                  ? 'z-20 scale-100 opacity-100 translate-y-0 pointer-events-auto'
                  : isPast
                    ? 'z-10 scale-[1.04] opacity-0 -translate-y-6 pointer-events-none'
                    : 'z-10 scale-[0.76] opacity-0 translate-y-10 pointer-events-none'

                return (
                  <div
                    key={pillar.id}
                    aria-hidden={!isActive}
                    className={`spatial-glass absolute inset-0 grid grid-cols-12 items-center gap-10 overflow-hidden rounded-[28px] px-12 py-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${stateClasses}`}
                  >
                    <div
                      style={{
                        transform: isActive
                          ? `translate3d(0, ${microOffset.toFixed(1)}px, 0)`
                          : undefined,
                      }}
                      className="col-span-5 flex h-[420px] items-center justify-center transition-transform duration-150 ease-out"
                    >
                      <div className="h-full aspect-[9/19.2] overflow-hidden rounded-[32px] border-2 border-[#3f3f46] bg-[#09090b] p-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.95)]">
                        <div className="h-full w-full overflow-hidden rounded-[25px] bg-[#09090b]">
                          <img
                            src={pillar.src}
                            alt={pillar.title}
                            className="block h-full w-full object-contain select-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-span-7 text-left">
                      <span className="font-mono-code text-[12px] text-[#71717a]">
                        0{idx + 1} / 0{count}
                      </span>
                      <h3 className="font-syne mt-2 text-[34px] leading-[1.14] font-extrabold text-[#fafafa]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-[15.5px] leading-[1.65] text-[#a1a1aa]">
                        {pillar.description}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {pillar.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[14.5px] text-[#e4e4e7]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fafafa]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {t.pillars.map((item, idx) => {
                const isActive = idx === desktopActiveIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToDesktopStep(idx)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#fafafa] text-[#18181b]'
                        : 'border border-[#27272a] bg-[#141416]/80 text-[#a1a1aa] hover:border-[#3f3f46] hover:text-[#fafafa]'
                    }`}
                  >
                    {item.tab}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ================================================================
          MOBILE (< 1024px): Sticky Stacking Card Deck Parallax
         ================================================================ */}
      <div ref={mobileSectionRef} className="relative px-4 py-16 sm:px-6 lg:hidden">
        <div className="mx-auto max-w-[560px]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="font-mono-code text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase">
                {t.pillarsHeader.eyebrow}
              </span>
              <h2 className="font-syne mt-1.5 text-[26px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#fafafa] sm:text-[32px]">
                {t.pillarsHeader.headline}
              </h2>
            </div>

            <div
              aria-hidden="true"
              className="shrink-0 rounded-full border border-[#27272a] bg-[#141416]/90 px-3 py-1 font-mono-code text-[12px] text-[#a1a1aa]"
            >
              <span className="font-semibold text-[#fafafa]">
                0{mobileActiveIdx + 1}
              </span>
              <span className="mx-1 text-[#52525b]">/</span>
              <span>0{count}</span>
            </div>
          </div>

          <div className="flex flex-col gap-7 pb-6">
            {t.pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                ref={(el) => {
                  mobileItemRefs.current[idx] = el
                }}
                style={{
                  top: `${80 + idx * 10}px`,
                  zIndex: 10 + idx,
                }}
                className="sticky"
              >
                <article
                  ref={(el) => {
                    mobileCardRefs.current[idx] = el
                  }}
                  className="spatial-glass relative overflow-hidden rounded-[26px] p-5 will-change-transform sm:p-6"
                >
                  {/* Bury dim overlay */}
                  <div
                    ref={(el) => {
                      mobileDimRefs.current[idx] = el
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-30 rounded-[26px] bg-black opacity-0 transition-opacity duration-75"
                  />

                  {/* Subtle Watermark Index */}
                  <div
                    aria-hidden="true"
                    className="font-syne pointer-events-none absolute right-4 top-2 select-none text-[64px] leading-none font-extrabold text-white/[0.035]"
                  >
                    0{idx + 1}
                  </div>

                  <div className="relative z-10 flex flex-col items-center gap-5">
                    <div className="h-[250px] aspect-[9/19.2] overflow-hidden rounded-[26px] border-2 border-[#3f3f46] bg-[#09090b] p-1.5 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.95)]">
                      <div className="h-full w-full overflow-hidden rounded-[20px] bg-[#09090b]">
                        <img
                          src={pillar.src}
                          alt={pillar.title}
                          className="block h-full w-full object-contain select-none"
                        />
                      </div>
                    </div>

                    <div className="w-full text-left">
                      <span className="font-mono-code text-[11px] text-[#71717a]">
                        0{idx + 1} / 0{count}
                      </span>
                      <h3 className="font-syne mt-1.5 text-[21px] leading-[1.18] font-extrabold text-[#fafafa]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#a1a1aa]">
                        {pillar.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {pillar.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-[13px] text-[#e4e4e7]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fafafa]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
