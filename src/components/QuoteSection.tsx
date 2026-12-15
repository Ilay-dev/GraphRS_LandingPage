import { Quote } from 'lucide-react'
import { Reveal } from './Reveal'
import { useLanguage } from '../lib/i18n'

export function QuoteSection() {
  const { t } = useLanguage()

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(250, 250, 250, 0.035) 0%, rgba(39, 39, 42, 0.12) 45%, rgba(12, 12, 14, 0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[860px] px-6 sm:px-10">
        <Reveal direction="up">
          <div className="relative overflow-hidden rounded-[26px] border border-white/[0.1] bg-gradient-to-b from-[#18181b]/85 via-[#141416]/90 to-[#0c0c0e]/95 px-7 py-10 text-center shadow-[0_28px_80px_-20px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl sm:rounded-[30px] sm:px-12 sm:py-14">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#0c0c0e]/80 px-3.5 py-1.5 text-[12px] font-normal text-[#a1a1aa]">
              <Quote className="h-3.5 w-3.5 text-[#fafafa]" />
              <span>{t.quote.badge}</span>
            </div>

            <blockquote className="font-serif-italic mx-auto max-w-[700px] text-[26px] leading-[1.35] font-normal tracking-[-0.01em] text-[#fafafa] sm:text-[34px] md:text-[38px]">
              {t.quote.text}
            </blockquote>

            <div className="mt-7 flex items-center justify-center gap-3 text-[13.5px] font-medium tracking-[0.02em] text-[#a1a1aa]">
              <span className="h-px w-6 bg-[#3f3f46]" />
              <span>{t.quote.attribution}</span>
              <span className="h-px w-6 bg-[#3f3f46]" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
