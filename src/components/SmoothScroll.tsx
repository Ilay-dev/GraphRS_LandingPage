import { useEffect } from 'react'
import Lenis from 'lenis'

export function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) return

    const lenis = new Lenis({
      lerp: 0.22,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = window.requestAnimationFrame(raf)
    }
    rafId = window.requestAnimationFrame(raf)

    // Smoothly intercept same-page #anchor links
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return

      const href = anchor.getAttribute('href')
      if (!href) return

      if (href === '#') {
        e.preventDefault()
        lenis.scrollTo(0, { duration: 0.75 })
        return
      }

      const section = document.querySelector(href)
      if (section instanceof HTMLElement) {
        e.preventDefault()
        lenis.scrollTo(section, { duration: 0.8, offset: -20 })
      }
    }

    document.addEventListener('click', onDocumentClick)

    return () => {
      document.removeEventListener('click', onDocumentClick)
      window.cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return null
}
