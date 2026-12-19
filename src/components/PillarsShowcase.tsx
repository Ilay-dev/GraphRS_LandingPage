import { useRef, useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { useLanguage } from '../lib/i18n'

export function PillarsShowcase() {
  const { t } = useLanguage()
  const count = t.pillars.length

  const [activeIndex, setActiveIndex] = useState(0)
  const mobileTrackRef = useRef<HTMLDivElement | null>(null)
  const mobileCardRefs = useRef<Array<HTMLDivElement | null>>([])

  const activePillar = t.pillars[activeIndex] ?? t.pillars[0]

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count)
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count)

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current
    if (!track) return
    const trackCenter = track.scrollLeft + track.clientWidth / 2
    let closest = 0
    let minDist = Infinity
    for (let i = 0; i < count; i++) {
      const card = mobileCardRefs.current[i]
      if (!card) continue
      const cardCenter = card.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(cardCenter - trackCenter)
      if (dist < minDist) {
        minDist = dist
        closest = i
      }
    }
    setActiveIndex((prev) => (prev === closest ? prev : closest))
  }

  const scrollMobileTo = (idx: number) => {
    setActiveIndex(idx)
    const card = mobileCardRefs.current[idx]
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }

  return (
    <section id="features" className="relative py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1140px]">
        {/* Section Header */}
        <Reveal direction="up" className="mx-auto max-w-[680px] px-5 text-center sm:px-10">
          <span className="font-mono-code text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase">
            {t.pillarsHeader.eyebrow}
          </span>
          <h2 className="font-syne mt-2 text-[26px] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#fafafa] sm:text-[38px] lg:text-[42px]">
            {t.pillarsHeader.headline}
          </h2>
          <p className="mt-3 text-[14px] leading-[1.6] text-[#a1a1aa] sm:text-[15px]">
            {t.pillarsHeader.subtext}
          </p>
        </Reveal>

        {/* ================================================================
            MOBILE (< 1024px): Clean Horizontal Swipe Carousel
           ================================================================ */}
        <div className="mt-8 lg:hidden">
          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[7vw] pb-2"
          >
            {t.pillars.map((pillar, idx) => (
              <div
                key={pillar.id}
                ref={(el) => {
                  mobileCardRefs.current[idx] = el
                }}
                className="w-[86vw] max-w-[350px] shrink-0 snap-center"
              >
                <article className="spatial-glass flex h-full flex-col rounded-[24px] p-5">
                  {/* Compact top meta */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[11px] text-[#71717a]">
                      0{idx + 1} / 0{count}
                    </span>
                    <span className="font-mono-code text-[11px] text-[#a1a1aa]">
                      {pillar.tab}
                    </span>
                  </div>

                  {/* Compact Phone Preview — fits comfortably on mobile screens */}
                  <div className="my-4 flex justify-center">
                    <div className="h-[205px] aspect-[9/19.2] overflow-hidden rounded-[22px] border border-[#3f3f46] bg-[#09090b] p-1 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.9)]">
                      <div className="h-full w-full overflow-hidden rounded-[17px] bg-[#09090b]">
                        <img
                          src={pillar.src}
                          alt={pillar.title}
                          loading="lazy"
                          className="block h-full w-full object-contain select-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text content */}
                  <h3 className="font-syne text-[18px] leading-[1.2] font-extrabold text-[#fafafa]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[#a1a1aa]">
                    {pillar.description}
                  </p>

                  <ul className="mt-3.5 space-y-1.5">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-[12.5px] leading-[1.45] text-[#e4e4e7]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fafafa]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>

          {/* Mobile Swipe Dots & Arrow Controls */}
          <div className="mt-4 flex items-center justify-center gap-3 px-5">
            <button
              type="button"
              onClick={() => scrollMobileTo((activeIndex - 1 + count) % count)}
              aria-label="Vorheriges Modul"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#27272a] bg-[#141416] text-[#d4d4d8] active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {t.pillars.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollMobileTo(idx)}
                  aria-label={item.tab}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                    idx === activeIndex ? 'w-6 bg-[#fafafa]' : 'w-1.5 bg-[#3f3f46]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollMobileTo((activeIndex + 1) % count)}
              aria-label="Nächstes Modul"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#27272a] bg-[#141416] text-[#d4d4d8] active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ================================================================
            DESKTOP (>= 1024px): Clean Interactive Split Showcase (No Parallax)
           ================================================================ */}
        <div className="mt-12 hidden px-10 lg:block">
          <div className="grid grid-cols-12 items-stretch gap-6">
            {/* Left Vertical Module Selector */}
            <div className="col-span-4 flex flex-col justify-between gap-2.5">
              {t.pillars.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full cursor-pointer items-start gap-3.5 rounded-[20px] border p-4 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-white/20 bg-[#18181b] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.85)]'
                        : 'border-[#27272a]/70 bg-[#111114]/60 hover:border-[#3f3f46] hover:bg-[#141418]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono-code text-[11.5px] font-semibold ${
                        isActive ? 'text-[#fafafa]' : 'text-[#71717a]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`font-syne text-[15px] font-bold transition-colors ${
                          isActive ? 'text-[#fafafa]' : 'text-[#a1a1aa] group-hover:text-[#e4e4e7]'
                        }`}
                      >
                        {item.tab}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[12.5px] text-[#71717a]">
                        {item.title}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Right Active Module Stage Card */}
            <div className="spatial-glass col-span-8 flex items-center gap-9 rounded-[28px] p-9">
              {/* Phone Preview — 100% inside the box */}
              <div className="flex h-[400px] shrink-0 items-center justify-center">
                <div className="h-full aspect-[9/19.2] overflow-hidden rounded-[30px] border-2 border-[#3f3f46] bg-[#09090b] p-1.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.95)]">
                  <div className="h-full w-full overflow-hidden rounded-[23px] bg-[#09090b]">
                    <img
                      key={activePillar.src}
                      src={activePillar.src}
                      alt={activePillar.title}
                      className="block h-full w-full object-contain select-none"
                    />
                  </div>
                </div>
              </div>

              {/* Active Module Details */}
              <div className="flex flex-1 flex-col justify-between self-stretch py-2">
                <div>
                  <span className="font-mono-code text-[12px] text-[#71717a]">
                    0{activeIndex + 1} / 0{count}
                  </span>
                  <h3 className="font-syne mt-2 text-[28px] leading-[1.15] font-extrabold text-[#fafafa]">
                    {activePillar.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#a1a1aa]">
                    {activePillar.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {activePillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[14px] text-[#e4e4e7]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fafafa]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prev / Next Arrows */}
                <div className="mt-6 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Vorheriges Modul"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#27272a] bg-[#18181b] text-[#e4e4e7] transition-colors hover:border-[#3f3f46] hover:bg-[#27272a]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Nächstes Modul"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#27272a] bg-[#18181b] text-[#e4e4e7] transition-colors hover:border-[#3f3f46] hover:bg-[#27272a]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
