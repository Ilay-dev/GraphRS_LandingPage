import { PiLogo } from './PiLogo'
import { useLanguage } from '../lib/i18n'

export function Navbar() {
  const { t } = useLanguage()

  const navItems = [
    { label: t.nav.benefits, href: '#benefits' },
    { label: t.nav.features, href: '#features' },
    { label: t.nav.testimonials, href: '#demo' },
    { label: t.nav.newsletter, href: '#newsletter' },
  ]

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:px-6 select-none">
      <nav className="liquid-glass-nav relative flex h-[58px] w-full max-w-[980px] items-center justify-between rounded-full px-3.5 sm:px-5">
        {/* Brand: Pi Mascot + Graph.Rs */}
        <a
          href="#"
          className="group relative z-10 flex items-center gap-2.5 pl-1.5 select-none focus:outline-none"
          aria-label="Graph.Rs"
        >
          <PiLogo className="h-[30px] w-[30px] text-[#fafafa] transition-transform duration-200 group-hover:scale-105" />
          <span className="text-[15.5px] font-semibold tracking-[-0.025em] text-[#fafafa]">
            Graph.Rs
          </span>
        </a>

        {/* Center Navigation Links */}
        <ul className="relative z-10 hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex items-center rounded-full px-3.5 py-1.5 text-[13.5px] font-normal text-[#a1a1aa] transition-all duration-200 hover:bg-white/[0.07] hover:text-[#fafafa]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Primary CTA Button (shadcn Zinc primary) */}
        <a
          href="https://graph-rs-app.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex h-[38px] items-center justify-center rounded-full bg-[#fafafa] px-5 text-[13px] font-medium text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-200 hover:bg-[#e4e4e7] active:scale-[0.98]"
        >
          {t.nav.getStarted}
        </a>
      </nav>
    </header>
  )
}
