import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  z: number
  size: number
  r: number
  g: number
  b: number
  baseAlpha: number
  twinkleSpeed: number
  twinklePhase: number
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

function sampleParticleColor(ny: number, rand: number): [number, number, number] {
  // ny in [-1, 1]: -1 is top of sphere, +1 is bottom of sphere
  // Monochrome shadcn/ui Zinc Darkmode palette: crisp white (#FAFAFA) to zinc grays (#D4D4D8 -> #52525B)
  const shifted = ny + (rand - 0.5) * 0.45

  if (shifted < -0.15) {
    // Upper hemisphere: crisp white & bright zinc-200 / zinc-300
    const palette: [number, number, number][] = [
      [250, 250, 250], // #fafafa zinc-50
      [244, 244, 245], // #f4f4f5 zinc-100
      [228, 228, 231], // #e4e4e7 zinc-200
      [212, 212, 216], // #d4d4d8 zinc-300
      [161, 161, 170], // #a1a1aa zinc-400
    ]
    return palette[Math.floor(Math.random() * palette.length)]
  }

  if (shifted < 0.25) {
    // Equatorial transition: silver & mid zinc grays with occasional white highlights
    const palette: [number, number, number][] = [
      [244, 244, 245], // #f4f4f5 zinc-100
      [212, 212, 216], // #d4d4d8 zinc-300
      [161, 161, 170], // #a1a1aa zinc-400
      [113, 113, 122], // #71717a zinc-500
      [82, 82, 91],    // #52525b zinc-600
    ]
    return palette[Math.floor(Math.random() * palette.length)]
  }

  // Lower hemisphere: deeper zinc grays with subtle light-gray speckles
  const lowerPalette: [number, number, number][] = [
    [161, 161, 170], // #a1a1aa zinc-400
    [113, 113, 122], // #71717a zinc-500
    [82, 82, 91],    // #52525b zinc-600
    [63, 63, 70],    // #3f3f46 zinc-700
    [212, 212, 216], // #d4d4d8 subtle bright fleck
  ]
  return lowerPalette[Math.floor(Math.random() * lowerPalette.length)]
}

export function ParticleSphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const PARTICLE_COUNT = 5200
    const particles: Particle[] = []

    // Generate particles uniformly on a 3D spherical shell with subtle volumetric thickness
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const u = Math.random()
      const v = Math.random()
      const theta = Math.acos(2 * u - 1)
      const phi = 2 * Math.PI * v

      // Slight shell thickness so edge feels organic & starry
      const shellR = 0.93 + Math.random() * 0.09
      const x = shellR * Math.sin(theta) * Math.cos(phi)
      const y = shellR * Math.cos(theta)
      const z = shellR * Math.sin(theta) * Math.sin(phi)

      const [r, g, b] = sampleParticleColor(y, Math.random())
      const isSparkle = Math.random() > 0.92

      particles.push({
        x,
        y,
        z,
        size: isSparkle ? 1.5 + Math.random() * 1.0 : 0.75 + Math.random() * 0.95,
        r,
        g,
        b,
        baseAlpha: isSparkle ? 0.78 + Math.random() * 0.22 : 0.35 + Math.random() * 0.5,
        twinkleSpeed: 0.8 + Math.random() * 2.2,
        twinklePhase: Math.random() * Math.PI * 2,
      })
    }

    let animationFrameId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const tiltX = 0.18 // slight forward tilt
    const cosTilt = Math.cos(tiltX)
    const sinTilt = Math.sin(tiltX)

    const render = (timeMs: number) => {
      const t = timeMs * 0.001
      ctx.clearRect(0, 0, width, height)

      // Sphere radius scales proportionally to viewport, matching the reference proportions
      const minDim = Math.min(width, height)
      const radius = Math.max(220, Math.min(minDim * 0.43, 355))
      const centerX = width * 0.5
      // Positioned slightly below exact vertical center so top frames badge and bottom reaches logos
      const centerY = height * 0.58

      const rotY = t * 0.16
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)
      const fov = 3.2

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        // Rotate around Y axis
        const x1 = p.x * cosY - p.z * sinY
        const z1 = p.x * sinY + p.z * cosY

        // Slight tilt around X axis
        const y2 = p.y * cosTilt - z1 * sinTilt
        const z2 = p.y * sinTilt + z1 * cosTilt

        // Perspective projection
        const perspective = fov / (fov - z2)
        const sx = centerX + x1 * radius * perspective
        const sy = centerY + y2 * radius * perspective

        // Depth factor: front particles are brighter, back particles are dimmer
        const depthNorm = (z2 + 1) * 0.5 // 0 (back) -> 1 (front)

        // Natural limb emphasis: particles near the rim of the sphere shine slightly brighter,
        // while the very center behind the headline stays calmer and more readable
        const radialDist = Math.sqrt(x1 * x1 + y2 * y2)
        const limbFactor = lerp(0.45, 1.15, Math.min(radialDist, 1))

        // Gentle fade near the very bottom of the sphere so it blends into the dark background
        const bottomFade = y2 > 0.65 ? lerp(1, 0.35, (y2 - 0.65) / 0.38) : 1

        // Subtle twinkle
        const twinkle = 0.85 + 0.15 * Math.sin(t * p.twinkleSpeed + p.twinklePhase)

        const alpha = Math.min(
          1,
          p.baseAlpha * lerp(0.28, 1.0, depthNorm) * limbFactor * bottomFade * twinkle
        )

        if (alpha < 0.04) continue

        const dotSize = p.size * lerp(0.7, 1.15, depthNorm)

        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sx, sy, dotSize, 0, Math.PI * 2)
        ctx.fill()
      }

      animationFrameId = window.requestAnimationFrame(render)
    }

    animationFrameId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
