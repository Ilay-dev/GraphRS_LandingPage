import { useEffect, useRef } from 'react'

export function AmbientBackdrop() {
  const glowRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // 1. Subtle mouse-reactive spotlight that gently illuminates the dot-grid
  useEffect(() => {
    const el = glowRef.current
    if (!el) return

    let targetX = window.innerWidth * 0.5
    let targetY = window.innerHeight * 0.35
    let currentX = targetX
    let currentY = targetY
    let rafId = 0

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const tick = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      el.style.background = `radial-gradient(640px circle at ${currentX}px ${currentY}px, rgba(250, 250, 250, 0.045), rgba(161, 161, 170, 0.018) 38%, transparent 72%)`
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  // 2. Subtle drifting ambient stardust concentrated gently along the outer widescreen flanks
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    interface Dust {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      alpha: number
      phase: number
      speed: number
    }

    let width = 0
    let height = 0
    let particles: Dust[] = []

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = width >= 1280 ? 85 : 35
      particles = Array.from({ length: count }, () => {
        // Favor outer left/right flanks on widescreen so center content stays crystal clear
        const onSide = Math.random() < 0.78
        let x: number
        if (onSide) {
          const leftSide = Math.random() < 0.5
          x = leftSide
            ? Math.random() * (width * 0.24)
            : width - Math.random() * (width * 0.24)
        } else {
          x = Math.random() * width
        }

        return {
          x,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.08 - Math.random() * 0.16,
          r: 0.7 + Math.random() * 1.15,
          alpha: 0.14 + Math.random() * 0.28,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.4,
        }
      })
    }

    init()
    window.addEventListener('resize', init)

    let rafId = 0
    const render = (timeMs: number) => {
      const t = timeMs * 0.001
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.y < -10) p.y = height + 10
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        const twinkle = 0.6 + 0.4 * Math.sin(t * p.speed + p.phase)
        ctx.fillStyle = `rgba(228, 228, 231, ${(p.alpha * twinkle).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = window.requestAnimationFrame(render)
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', init)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle diagonal monochrome Zinc light shafts framing the widescreen edges */}
      <div
        className="absolute -left-[18%] -top-[10%] h-[78vh] w-[42vw] -rotate-12 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(250, 250, 250, 0.042) 0%, rgba(113, 113, 122, 0.025) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-[15%] -right-[16%] h-[76vh] w-[44vw] rotate-12 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(250, 250, 250, 0.038) 0%, rgba(113, 113, 122, 0.022) 45%, transparent 72%)',
        }}
      />

      {/* Mouse-reactive spotlight */}
      <div ref={glowRef} className="absolute inset-0" />

      {/* Gentle drifting Zinc stardust on the outer flanks */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
