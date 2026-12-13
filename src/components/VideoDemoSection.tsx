import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX, Maximize2 } from 'lucide-react'
import { Reveal } from './Reveal'
import { useLanguage } from '../lib/i18n'

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function VideoDemoSection() {
  const { t } = useLanguage()
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const hasStartedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(33)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onLoadedMetadata = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        setDuration(video.duration)
      }
      // Show a crisp preview frame (Graph.rs title + sine wave + phone) instead of black frame 0
      if (!hasStartedRef.current) {
        video.currentTime = 3.2
      }
    }
    const onTimeUpdate = () => {
      if (hasStartedRef.current) {
        setCurrentTime(video.currentTime)
      }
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
      video.volume = 1
      void video.play().catch(() => {
        // Fallback if browser autoplay policy blocks unmuted playback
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
    if (!nextMuted) {
      video.volume = 1
    }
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
    if (document.fullscreenElement) {
      void document.exitFullscreen()
    } else if (target.requestFullscreen) {
      void target.requestFullscreen()
    }
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0
  const showControls = !isPlaying || isHovered

  return (
    <section
      id="demo"
      className="relative w-full overflow-hidden py-24 sm:py-32"
    >
      {/* Subtle ambient spotlight behind cinema player */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 58%, rgba(250, 250, 250, 0.045) 0%, rgba(39, 39, 42, 0.14) 40%, rgba(12, 12, 14, 0) 74%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1080px] px-6 sm:px-10">
        {/* Centered Header */}
        <Reveal direction="up" className="mx-auto max-w-[740px] text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#27272a] bg-[#141416]/85 px-3.5 py-1.5 text-[12px] font-normal text-[#a1a1aa] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fafafa]" />
            <span>{t.video.badge}</span>
          </div>

          <h2 className="text-[32px] leading-[1.14] font-medium tracking-[-0.025em] text-[#fafafa] sm:text-[42px] md:text-[48px]">
            {t.video.headlineStart}{' '}
            <span className="font-serif-italic text-[1.08em] font-normal tracking-[-0.01em] text-[#fafafa]">
              {t.video.headlineItalic}
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[540px] text-[14px] leading-[1.6] text-[#a1a1aa] sm:text-[15px]">
            {t.video.subtext}
          </p>
        </Reveal>

        {/* Liquid Glass Cinema Frame */}
        <Reveal direction="scale" delay={120} className="mt-12 sm:mt-14">
          <div className="relative rounded-[26px] border border-white/[0.11] bg-gradient-to-b from-[#27272a]/45 via-[#141416]/80 to-[#0c0c0e]/90 p-2 shadow-[0_36px_100px_-24px_rgba(0,0,0,0.95),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl sm:rounded-[30px] sm:p-3">
            <div
              ref={containerRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="group relative aspect-video w-full overflow-hidden rounded-[18px] border border-[#27272a]/80 bg-[#09090b] sm:rounded-[20px]"
            >
              <video
                ref={videoRef}
                src="/videos/GraphRS_Promo_DE.mp4"
                playsInline
                preload="metadata"
                onClick={togglePlay}
                className="h-full w-full cursor-pointer object-cover"
              />

              {/* Subtle Vignette When Paused */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20 transition-opacity duration-300 ${
                  isPlaying ? 'opacity-0' : 'opacity-100'
                }`}
              />

              {/* Center Liquid Glass Play Overlay */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? t.video.pauseLabel : t.video.playLabel}
                className={`absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none ${
                  isPlaying
                    ? 'pointer-events-none scale-90 opacity-0'
                    : 'scale-100 opacity-100'
                }`}
              >
                <span className="liquid-glass-nav relative flex h-18 w-18 items-center justify-center rounded-full text-[#fafafa] transition-transform duration-300 hover:scale-108 active:scale-95 sm:h-20 sm:w-20">
                  <Play className="ml-1 h-7 w-7 fill-[#fafafa] text-[#fafafa] sm:h-8 sm:w-8" />
                </span>
              </button>

              {/* Custom Minimalist Bottom Control Bar */}
              <div
                className={`absolute inset-x-0 bottom-0 z-20 px-3 pb-3 pt-10 transition-opacity duration-300 sm:px-5 sm:pb-4 ${
                  showControls ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                style={{
                  background:
                    'linear-gradient(to top, rgba(9,9,11,0.88) 0%, rgba(9,9,11,0.45) 55%, rgba(9,9,11,0) 100%)',
                }}
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* Play / Pause */}
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#18181b]/80 text-[#fafafa] backdrop-blur-md transition-colors hover:bg-[#27272a] cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                    )}
                  </button>

                  {/* Scrubber */}
                  <div className="relative flex flex-1 items-center">
                    <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-[#fafafa] transition-[width] duration-75"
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
                      aria-label="Seek video timeline"
                      className="absolute inset-0 h-5 w-full cursor-pointer opacity-0"
                    />
                  </div>

                  {/* Timecode */}
                  <span className="shrink-0 text-[12px] font-medium tabular-nums text-[#d4d4d8]">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>

                  {/* Mute Toggle */}
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? t.video.unmuteLabel : t.video.muteLabel}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#18181b]/80 text-[#d4d4d8] backdrop-blur-md transition-colors hover:bg-[#27272a] hover:text-[#fafafa] cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>

                  {/* Fullscreen Toggle */}
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={t.video.fullscreenLabel}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 bg-[#18181b]/80 text-[#d4d4d8] backdrop-blur-md transition-colors hover:bg-[#27272a] hover:text-[#fafafa] cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Minimal Feature Meta Row Below Video */}
        <Reveal
          direction="up"
          delay={200}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-[12.5px] text-[#a1a1aa]"
        >
          {t.video.highlights.map((label) => (
            <span key={label} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#71717a]" />
              {label}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
