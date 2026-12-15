import { useLanguage } from '../lib/i18n'

const SUPPORTERS = [
  {
    id: 'eckstein-komponente',
    name: 'Eckstein Komponente',
    href: 'https://www.eckstein-shop.de/',
    src: '/logos/eckstein-komponente.png',
    imgClass: 'h-8 sm:h-9 w-auto object-contain',
    pillClass: 'bg-white/95 px-3.5 py-1.5 rounded-xl',
  },
  {
    id: 'roboter-bausatz',
    name: 'Roboter Bausatz',
    href: 'https://www.roboter-bausatz.de/',
    src: '/logos/roboter-bausatz.png',
    imgClass: 'h-7 sm:h-8 w-auto object-contain',
    pillClass: 'bg-white/95 px-3.5 py-1.5 rounded-xl',
  },
] as const

export function LogoMarquee() {
  const { t } = useLanguage()

  return (
    <div className="relative z-10 mt-auto flex w-full flex-col items-center pb-8 pt-10 select-none">
      <p className="mb-4 text-[12px] font-normal tracking-[0.01em] text-[#a1a1aa]">
        {t.hero.supportedBy}
      </p>

      <div className="marquee-mask w-full max-w-[660px] overflow-hidden">
        <div className="animate-marquee flex items-center">
          {[0, 1, 2, 3].map((dupIndex) => (
            <div
              key={dupIndex}
              className="flex shrink-0 items-center gap-10 pr-10"
              aria-hidden={dupIndex > 0}
            >
              {SUPPORTERS.map((supporter) => (
                <a
                  key={`${dupIndex}-${supporter.id}`}
                  href={supporter.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={supporter.name}
                  className={`block shrink-0 opacity-90 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all duration-200 hover:scale-[1.03] hover:opacity-100 ${supporter.pillClass}`}
                >
                  <img
                    src={supporter.src}
                    alt={supporter.name}
                    className={supporter.imgClass}
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
