import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2, ArrowRight, Github } from 'lucide-react'
import { PiLogo } from './PiLogo'
import { Reveal } from './Reveal'
import { useLanguage } from '../lib/i18n'

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function VideoAndFooter() {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const hasStartedRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(33)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onLoadedMetadata = () => {
      if (video.duration && Number.isFinite(video.duration)) setDuration(video.duration)
      if (!hasStartedRef.current) video.currentTime = 3.2
    }
    const onTimeUpdate = () => {
      if (hasStartedRef.current) setCurrentTime(video.currentTime)
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onEnded = () => {
      hasStartedRef.current = false
      setIsPlaying(false)
      setCurrentTime(0)
      video.currentTime = 3.2
    }
    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('play', onPlay)
    video.addEventListener('pause', onPause)
    video.addEventListener('ended', onEnded)
    return () => {
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('play', onPlay)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('ended', onEnded)
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      if (!hasStartedRef.current) {
        hasStartedRef.current = true
        video.currentTime = 0
        setCurrentTime(0)
      }
      video.muted = isMuted
      void video.play().catch(() => {
        video.muted = true
        setIsMuted(true)
        void video.play()
      })
    } else {
      video.pause()
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    const nextMuted = !video.muted
    video.muted = nextMuted
    setIsMuted(nextMuted)
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current
    if (!video) return
    hasStartedRef.current = true
    const nextTime = Number(e.target.value)
    video.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  const toggleFullscreen = () => {
    const target = containerRef.current
    if (!target) return
    if (document.fullscreenElement) void document.exitFullscreen()
    else if (target.requestFullscreen) void target.requestFullscreen()
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

  return (
    <>
      <section id="demo" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-[1080px] px-6 sm:px-10">
          <Reveal direction="up" className="mx-auto max-w-[680px] text-center">
            <span className="font-mono-code text-[11.5px] tracking-[0.14em] text-[#a1a1aa] uppercase">
              {t.video.badge}
            </span>
            <h2 className="font-syne mt-3 text-[34px] leading-[1.08] font-bold text-[#fafafa] sm:text-[48px]">
              {t.video.headlineStart}{' '}
              <span className="bg-gradient-to-b from-[#fafafa] to-[#a1a1aa] bg-clip-text text-transparent">
                {t.video.headlineHighlight}
              </span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[#a1a1aa]">
              {t.video.subtext}
            </p>
          </Reveal>

          <Reveal direction="scale" delay={100} className="mt-12">
            <div className="spatial-glass rounded-[30px] p-2.5 sm:p-3.5">
              <div
                ref={containerRef}
                className="relative aspect-video w-full overflow-hidden rounded-[22px] border border-[#27272a] bg-[#09090b]"
              >
                <video
                  ref={videoRef}
                  src="/videos/GraphRS_Promo_DE.mp4"
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  className="h-full w-full cursor-pointer object-cover"
                />
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Play"
                    className="spatial-nav absolute left-1/2 top-1/2 z-20 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#fafafa] transition-transform hover:scale-105"
                  >
                    <Play className="ml-1 h-8 w-8 fill-current" />
                  </button>
                )}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#09090b]/95 to-transparent px-4 pb-3.5 pt-8">
                  <div className="flex items-center gap-3 text-[#fafafa]">
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#18181b]/80 hover:bg-[#27272a]"
                    >
                      {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
                    </button>
                    <div className="relative flex flex-1 items-center">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full bg-[#fafafa]"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={duration || 33}
                        step={0.1}
                        value={currentTime}
                        onChange={handleSeek}
                        className="absolute inset-0 h-5 w-full cursor-pointer opacity-0"
                      />
                    </div>
                    <span className="font-mono-code text-[11px] text-[#d4d4d8]">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#18181b]/80 hover:bg-[#27272a]"
                    >
                      {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[#18181b]/80 hover:bg-[#27272a]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[13px] text-[#a1a1aa]">
            {t.video.highlights.map((h) => (
              <span key={h} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#71717a]" />
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section id="testimonials" className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-[920px] px-6 sm:px-10">
          <Reveal direction="up">
            <div className="spatial-glass rounded-[30px] px-8 py-12 text-center sm:px-14 sm:py-16">
              <span className="font-mono-code text-[11px] tracking-[0.14em] text-[#a1a1aa] uppercase">
                {t.quote.badge}
              </span>
              <blockquote className="font-syne mx-auto mt-5 max-w-[720px] text-[24px] leading-[1.35] font-semibold text-[#fafafa] sm:text-[32px]">
                {t.quote.text}
              </blockquote>
              <div className="mt-7 flex items-center justify-center gap-3 font-mono-code text-[12px] text-[#a1a1aa]">
                <span className="h-px w-8 bg-[#3f3f46]" />
                <span>{t.quote.attribution}</span>
                <span className="h-px w-8 bg-[#3f3f46]" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Monochrome CTA + Footer */}
      <footer className="relative border-t border-[#27272a] py-16">
        <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
          <div className="spatial-glass rounded-[30px] p-8 text-center sm:p-14">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fafafa] text-[#18181b] shadow-xl">
              <PiLogo className="h-9 w-9" />
            </div>
            <h2 className="font-syne text-[32px] leading-[1.1] font-extrabold text-[#fafafa] sm:text-[44px]">
              {t.footer.headline}
            </h2>
            <p className="mx-auto mt-3 max-w-[500px] text-[15px] text-[#a1a1aa]">
              {t.footer.subtext}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="https://graph-rs-app.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] items-center gap-2 rounded-full bg-[#fafafa] px-7 text-[14px] font-semibold text-[#18181b] transition-colors hover:bg-[#e4e4e7]"
              >
                <span>{t.footer.primary}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/Lukas-eft/GraphRS_app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[48px] items-center gap-2 rounded-full border border-[#27272a] bg-[#18181b]/80 px-6 text-[14px] font-medium text-[#fafafa] transition-colors hover:border-[#3f3f46] hover:bg-[#27272a]"
              >
                <Github className="h-4 w-4" />
                <span>{t.footer.secondary}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 font-mono-code text-[11.5px] text-[#71717a] sm:flex-row">
            <span className="flex items-center gap-2 text-[#e4e4e7]">
              <PiLogo className="h-5 w-5 text-[#fafafa]" />
              Graph.rs(a)
            </span>
            <span>{t.footer.rights}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
