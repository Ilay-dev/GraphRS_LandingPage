import { useEffect, useRef } from 'react'

export function MathWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let t = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(canvas.clientWidth * dpr)
      canvas.height = Math.floor(canvas.clientHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      // Faint zinc coordinate axes
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.045)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, h * 0.56)
      ctx.lineTo(w, h * 0.56)
      ctx.moveTo(w * 0.5, 0)
      ctx.lineTo(w * 0.5, h)
      ctx.stroke()

      const waves = [
        { amp: 46, freq: 0.0055, speed: 0.016, color: 'rgba(250, 250, 250, 0.22)', width: 1.8 },
        { amp: 34, freq: 0.0085, speed: -0.012, color: 'rgba(161, 161, 170, 0.2)', width: 1.4 },
        { amp: 22, freq: 0.012, speed: 0.02, color: 'rgba(113, 113, 122, 0.16)', width: 1.1 },
      ]

      for (const wave of waves) {
        ctx.beginPath()
        ctx.strokeStyle = wave.color
        ctx.lineWidth = wave.width
        for (let x = 0; x <= w; x += 6) {
          const y =
            h * 0.56 +
            Math.sin(x * wave.freq + t * wave.speed) * wave.amp * Math.cos(x * 0.0018 + t * 0.005)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      t += 1
      animId = requestAnimationFrame(draw)
    }

    animId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  )
}
