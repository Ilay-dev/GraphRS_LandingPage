import { ArrowUpRight, Globe } from 'lucide-react'
import { PiLogo } from './PiLogo'
import { useLanguage, type Language } from '../lib/i18n'

const LANG_ORDER: Language[] = ['de', 'en', 'ru']

export function Navbar() {
  const { lang, setLang, t } = useLanguage()

  const cycleLanguage = () => {
    const nextIdx = (LANG_ORDER.indexOf(lang) + 1) % LANG_ORDER.length
    setLang(LANG_ORDER[nextIdx])
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:px-6 select-none">
      <nav className="spatial-nav flex h-[58px] w-full max-w-[1060px] items-center justify-between rounded-full px-3.5 sm:px-5">
        <a href="#" className="group flex items-center gap-2.5 focus:outline-none">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#18181b] text-[#fafafa] transition-transform duration-200 group-hover:scale-105">
            <PiLogo className="h-5 w-5" />
          </span>
          <span className="font-syne text-[16px] font-bold tracking-tight text-[#fafafa]">
            Graph.Rs
          </span>
        </a>

        <div className="hidden items-center gap-1 text-[13.5px] font-medium text-[#a1a1aa] md:flex">
          <a
            href="#features"
            className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/[0.07] hover:text-[#fafafa]"
          >
            {t.nav.features}
          </a>
          <a
            href="#demo"
            className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/[0.07] hover:text-[#fafafa]"
          >
            {t.nav.film}
          </a>
          <a
            href="#testimonials"
            className="rounded-full px-3.5 py-1.5 transition-colors hover:bg-white/[0.07] hover:text-[#fafafa]"
          >
            {t.nav.recognition}
          </a>
        </div>

        <div className="flex items-center gap-2">
          {/* Single Language Toggle Button (DE -> EN -> RU) */}
          <button
            type="button"
            onClick={cycleLanguage}
            title="Sprache wechseln (DE / EN / RU)"
            aria-label="Toggle language"
            className="inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#27272a] bg-[#18181b]/90 px-3.5 font-mono-code text-[11.5px] font-semibold uppercase text-[#e4e4e7] transition-all duration-200 hover:border-[#3f3f46] hover:bg-[#27272a] hover:text-[#fafafa] active:scale-[0.97]"
          >
            <Globe className="h-3.5 w-3.5 text-[#a1a1aa]" />
            <span>{lang}</span>
          </button>

          <a
            href="https://graph-rs-app.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[38px] items-center gap-1.5 rounded-full bg-[#fafafa] px-4.5 text-[13px] font-semibold text-[#18181b] shadow-[0_1px_2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.6)] transition-all hover:bg-[#e4e4e7] active:scale-[0.98]"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </header>
  )
}
