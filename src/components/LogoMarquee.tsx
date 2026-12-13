import { useLanguage } from '../lib/i18n'

function LogoDots() {
  return (
    <div className="flex items-center gap-2 text-white/90">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <circle cx="7" cy="7" r="2.6" />
        <circle cx="14" cy="7" r="2.6" />
        <circle cx="7" cy="14" r="2.6" />
        <circle cx="14" cy="14" r="2.6" />
        <circle cx="17.5" cy="10.5" r="2.2" />
        <circle cx="10.5" cy="17.5" r="2.2" />
      </svg>
      <span className="text-[16px] font-bold tracking-[-0.03em]">
        logoipsum<sup className="ml-0.5 text-[8px] font-normal">®</sup>
      </span>
    </div>
  )
}

function LogoOrbit() {
  return (
    <div className="flex items-center gap-2 text-white/90">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="5.5" />
        <path d="M5 14.5c2 3.2 7.5 4.8 12.2 2.2 3.1-1.7 4.4-5.2 2.8-8" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
      </svg>
      <span className="text-[16px] font-semibold italic tracking-[-0.02em]">Logoipsum</span>
    </div>
  )
}

function LogoSunburst() {
  return (
    <div className="flex items-center gap-2 text-white/90">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
        <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M18.7 5.3l-2.8 2.8M8.1 15.9l-2.8 2.8" />
      </svg>
      <span className="text-[15.5px] font-medium tracking-[-0.01em]">Logoipsum</span>
    </div>
  )
}

function LogoWaves() {
  return (
    <div className="flex items-center gap-2 text-white/90">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="currentColor" />
        <path
          d="M5 9.5c2.2-1.4 4.8-1.4 7 0s4.8 1.4 7 0M4.5 13c2.4-1.4 5.1-1.4 7.5 0s5.1 1.4 7.5 0M6.5 16.5c1.8-1 3.7-1 5.5 0s3.7 1 5.5 0"
          stroke="#09090b"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[15.5px] font-semibold tracking-[-0.02em]">Logoipsum</span>
    </div>
  )
}

function LogoPrism() {
  return (
    <div className="flex items-center gap-2 text-white/90">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5L21 9.5L12 16.5L3 9.5L12 2.5Z" />
        <path d="M5 13.8L12 19.2L19 13.8L21 15.3L12 22.3L3 15.3L5 13.8Z" opacity="0.7" />
      </svg>
      <span className="text-[15.5px] font-semibold tracking-[-0.02em]">logoipsum</span>
    </div>
  )
}

const LOGOS = [
  { id: 'dots', Component: LogoDots },
  { id: 'orbit', Component: LogoOrbit },
  { id: 'sunburst', Component: LogoSunburst },
  { id: 'waves', Component: LogoWaves },
  { id: 'prism', Component: LogoPrism },
]

export function LogoMarquee() {
  const { t } = useLanguage()

  return (
    <div className="relative z-10 mt-auto flex w-full flex-col items-center pb-8 pt-10 select-none">
      <p className="mb-4 text-[12px] font-normal tracking-[0.01em] text-[#a1a1aa]">
        {t.hero.supportedBy}
      </p>

      <div className="marquee-mask w-full max-w-[660px] overflow-hidden">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="flex shrink-0 items-center gap-12 pr-12"
              aria-hidden={dupIndex === 1}
            >
              {LOGOS.map(({ id, Component }) => (
                <div
                  key={`${dupIndex}-${id}`}
                  className="shrink-0 opacity-90 transition-opacity duration-200 hover:opacity-100"
                >
                  <Component />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
