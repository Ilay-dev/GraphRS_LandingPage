import type { ReactNode } from 'react'

interface IPhone15ProMaxProps {
  children: ReactNode
}

export function IPhone15ProMax({ children }: IPhone15ProMaxProps) {
  return (
    <div className="relative z-10 select-none">
      {/* === Physical Hardware Side Buttons (iPhone 15 Pro Max Black Titanium) === */}
      {/* Left: Action Button */}
      <div
        aria-hidden="true"
        className="absolute -left-[3.5px] top-[112px] h-[24px] w-[3.5px] rounded-l-[2px] bg-gradient-to-b from-[#71717a] via-[#3f3f46] to-[#27272a] shadow-[-1px_0_3px_rgba(0,0,0,0.85)]"
      />
      {/* Left: Volume Up */}
      <div
        aria-hidden="true"
        className="absolute -left-[3.5px] top-[158px] h-[48px] w-[3.5px] rounded-l-[2px] bg-gradient-to-b from-[#71717a] via-[#3f3f46] to-[#27272a] shadow-[-1px_0_3px_rgba(0,0,0,0.85)]"
      />
      {/* Left: Volume Down */}
      <div
        aria-hidden="true"
        className="absolute -left-[3.5px] top-[218px] h-[48px] w-[3.5px] rounded-l-[2px] bg-gradient-to-b from-[#71717a] via-[#3f3f46] to-[#27272a] shadow-[-1px_0_3px_rgba(0,0,0,0.85)]"
      />
      {/* Right: Power / Side Button */}
      <div
        aria-hidden="true"
        className="absolute -right-[3.5px] top-[178px] h-[74px] w-[3.5px] rounded-r-[2px] bg-gradient-to-b from-[#71717a] via-[#3f3f46] to-[#27272a] shadow-[1px_0_3px_rgba(0,0,0,0.85)]"
      />

      {/* === Outer Brushed Titanium Chassis (True iPhone 15 Pro Max width) === */}
      <div
        className="relative w-[318px] rounded-[56px] p-[3.5px] sm:w-[338px]"
        style={{
          background:
            'linear-gradient(145deg, #71717a 0%, #3f3f46 18%, #1f1f23 48%, #3f3f46 78%, #52525b 100%)',
          boxShadow:
            '0 36px 96px -18px rgba(0, 0, 0, 0.96), 0 14px 36px -10px rgba(0, 0, 0, 0.85), inset 0 1px 1px rgba(255, 255, 255, 0.3)',
        }}
      >
        {/* Subtle Titanium Antenna Bands */}
        <span
          aria-hidden="true"
          className="absolute left-0 top-[74px] h-[2.5px] w-[3.5px] bg-[#09090b]/85"
        />
        <span
          aria-hidden="true"
          className="absolute right-0 top-[74px] h-[2.5px] w-[3.5px] bg-[#09090b]/85"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[74px] left-0 h-[2.5px] w-[3.5px] bg-[#09090b]/85"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[74px] right-0 h-[2.5px] w-[3.5px] bg-[#09090b]/85"
        />

        {/* === Ultra-Slim Black Ceramic Shield Display Bezel === */}
        <div className="relative rounded-[52.5px] bg-[#040405] p-[8px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
          {/* === OLED Screen Surface (Exact 19.5:9 Pro Max Display Ratio) === */}
          <div className="relative aspect-[9/19.45] w-full overflow-hidden rounded-[44.5px] bg-[#09090b]">
            {/* === iOS 18 Status Bar with Mathematically Centered Dynamic Island === */}
            <div className="relative z-20 flex h-[44px] w-full items-center justify-between bg-[#09090b] px-[24px] pt-[4px]">
              {/* Left: Time */}
              <span className="text-[13px] font-semibold tracking-[-0.02em] text-[#fafafa]">
                9:41
              </span>

              {/* Dead-Center Dynamic Island */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[11px] flex h-[26px] w-[94px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[9px] shadow-[0_0_0_0.5px_rgba(255,255,255,0.08)]"
              >
                {/* TrueDepth Front Camera Lens */}
                <span className="relative flex h-[11px] w-[11px] items-center justify-center rounded-full bg-[#0b101b] ring-1 ring-[#1e293b]/80">
                  <span className="h-[4.5px] w-[4.5px] rounded-full bg-[#1e3a5f] shadow-[0_0_3px_rgba(96,165,250,0.5)]" />
                </span>
              </div>

              {/* Right: Authentic Apple iOS Signal, Wi-Fi & Battery */}
              <div className="flex items-center gap-[5.5px] text-[#fafafa]">
                {/* iOS Cellular Signal (4 rounded bars) */}
                <svg
                  width="16"
                  height="11"
                  viewBox="0 0 18 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <rect x="0.5" y="7.5" width="2.8" height="4" rx="1" />
                  <rect x="5" y="5.2" width="2.8" height="6.3" rx="1" />
                  <rect x="9.5" y="2.8" width="2.8" height="8.7" rx="1" />
                  <rect x="14" y="0.5" width="2.8" height="11" rx="1" />
                </svg>

                {/* Authentic iOS Wi-Fi Icon */}
                <svg
                  width="15"
                  height="11"
                  viewBox="0 0 16 12"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M8 9.25a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7Z" />
                  <path d="M4.65 7.45a4.85 4.85 0 0 1 6.7 0 .75.75 0 0 1-1.06 1.06 3.35 3.35 0 0 0-4.58 0 .75.75 0 0 1-1.06-1.06Z" />
                  <path d="M2.28 5.05a8.18 8.18 0 0 1 11.44 0 .75.75 0 0 1-1.06 1.06 6.68 6.68 0 0 0-9.32 0 .75.75 0 0 1-1.06-1.06Z" />
                  <path d="M.22 2.95a11.15 11.15 0 0 1 15.56 0 .75.75 0 0 1-1.06 1.06 9.65 9.65 0 0 0-13.44 0 .75.75 0 0 1-1.06-1.06Z" />
                </svg>

                {/* Authentic iOS Battery Icon */}
                <svg
                  width="25"
                  height="12"
                  viewBox="0 0 27 13"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="0.75"
                    y="1"
                    width="22.5"
                    height="11"
                    rx="3.2"
                    stroke="currentColor"
                    strokeOpacity="0.4"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="2.4"
                    y="2.6"
                    width="19.2"
                    height="7.8"
                    rx="1.8"
                    fill="currentColor"
                  />
                  <path
                    d="M24.8 4.4v4.2c.85-.35 1.45-1.15 1.45-2.1s-.6-1.75-1.45-2.1Z"
                    fill="currentColor"
                    fillOpacity="0.45"
                  />
                </svg>
              </div>
            </div>

            {/* App Content Area */}
            <div className="relative z-10 flex h-[calc(100%-44px)] w-full items-center justify-center overflow-hidden bg-[#09090b] pb-[16px]">
              {children}
            </div>

            {/* Floating iOS Home Indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[7px] left-1/2 z-30 h-[4.5px] w-[114px] -translate-x-1/2 rounded-full bg-[#fafafa]/80"
            />

            {/* Subtle Diagonal Ceramic Shield Glass Reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 rounded-[44.5px]"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,255,255,0.065) 0%, rgba(255,255,255,0.015) 26%, rgba(255,255,255,0) 48%)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
