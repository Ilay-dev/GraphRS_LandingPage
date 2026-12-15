<div align="center">
  <img src="public/icon.svg" alt="Graph.Rs Logo" width="76" height="76" />
  <h1>Graph.Rs — Landing Page</h1>
  <p>
    <strong>Master math with real clarity, one lesson at a time.</strong><br />
    A monochrome Zinc dark-mode marketing landing page for the Graph.Rs learning platform, featuring an interactive 3D particle sphere, liquid-glass navigation, an iPhone 15 Pro Max feature showcase, a custom HTML5 product film player, and built-in DE / EN / RU localization.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-18181b?style=flat-square&logo=react&logoColor=fafafa" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-18181b?style=flat-square&logo=typescript&logoColor=fafafa" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Vite-6-18181b?style=flat-square&logo=vite&logoColor=fafafa" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-18181b?style=flat-square&logo=tailwindcss&logoColor=fafafa" alt="Tailwind CSS 4" />
    <img src="https://img.shields.io/badge/Vercel-Ready-18181b?style=flat-square&logo=vercel&logoColor=fafafa" alt="Vercel Ready" />
  </p>

  <p>
    <a href="https://graph-rs-app.vercel.app/">Live Graph.Rs App</a>
    &nbsp;&middot;&nbsp;
    <a href="https://github.com/Lukas-eft/GraphRS_app">Graph.Rs App Repository</a>
    &nbsp;&middot;&nbsp;
    <a href="#deploy-on-vercel">Deploy on Vercel.</a>
  </p>
</div>

---

## Preview

<div align="center">
  <img src="public/screenshots/01_home.png" alt="Graph.Rs mobile interface preview" width="260" />
</div>

---

## Highlights & Features

- **Interactive 3D Particle Sphere (`src/components/ParticleSphere.tsx`)** — Canvas-rendered 3D spherical shell with 5,200 depth-projected, twinkling Zinc-palette particles behind the hero headline.
- **Mouse-Reactive Ambient Backdrop (`src/components/AmbientBackdrop.tsx`)** — Smooth cursor-following radial spotlight paired with drifting edge stardust and a subtle dot-grid background.
- **Liquid Glass Navigation (`src/components/Navbar.tsx`)** — Fixed pill-shaped glassmorphic header with smooth anchor navigation and direct launch CTA to the Graph.Rs web app.
- **iPhone 15 Pro Max Feature Orbit (`src/components/FeaturesShowcase.tsx`, `src/components/IPhone15ProMax.tsx`)** — Realistic hardware frame displaying the mobile UI surrounded by animated medallions and four core pillars (*Learning Paths*, *Ask Pi Anytime*, *Visual Tutorials*, *Leagues & Streaks*).
- **Custom HTML5 Product Film Player (`src/components/VideoDemoSection.tsx`)** — Cinema-framed video showcase (`public/videos/GraphRS_Promo_DE.mp4`) with custom play/pause overlay, timeline scrubber, mute toggle, and fullscreen support.
- **Built-in Multilingual Support (`src/lib/i18n.tsx`)** — Automatic browser locale detection for **German (`de`)**, **English (`en`)**, and **Russian (`ru`)**, plus instant `?lang=de|en|ru` query parameter override.
- **Smooth Scroll & Reveal Animations (`src/components/SmoothScroll.tsx`, `src/components/Reveal.tsx`)** — Lenis-powered smooth scrolling (automatically respecting `prefers-reduced-motion`) and `IntersectionObserver` scroll-reveal transitions.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Library | [React 19](https://react.dev/) |
| Language | [TypeScript 5.8](https://www.typescriptlang.org/) |
| Build Tool | [Vite 6](https://vite.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| Smooth Scrolling | [Lenis](https://lenis.darkroom.engineering/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Hosting | [Vercel](https://vercel.com/) |

---

## Project Structure

```text
GraphRS_LandingPage/
├── public/
│   ├── favicon.ico
│   ├── icon.svg
│   ├── screenshots/
│   │   └── 01_home.png
│   └── videos/
│       └── GraphRS_Promo_DE.mp4
├── src/
│   ├── components/
│   │   ├── AmbientBackdrop.tsx
│   │   ├── FeaturesShowcase.tsx
│   │   ├── HeroSection.tsx
│   │   ├── IPhone15ProMax.tsx
│   │   ├── LogoMarquee.tsx
│   │   ├── Navbar.tsx
│   │   ├── ParticleSphere.tsx
│   │   ├── PiLogo.tsx
│   │   ├── Reveal.tsx
│   │   ├── SmoothScroll.tsx
│   │   └── VideoDemoSection.tsx
│   ├── lib/
│   │   └── i18n.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (LTS recommended) and **npm**

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/Ilay-dev/GraphRS_LandingPage.git
cd GraphRS_LandingPage

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

You can test the three built-in translations locally by appending `?lang=de`, `?lang=en`, or `?lang=ru` to the URL (e.g. `http://localhost:5173/?lang=de`).

### Production Build & Preview

```bash
# Type-check and create the production bundle in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Deploy on Vercel

This repository is pre-configured for zero-setup deployment on Vercel via [`vercel.json`](vercel.json) (Vite framework preset, SPA rewrite fallback to `/index.html`, and immutable/revalidated cache headers for static assets, screenshots, and video).

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FIlay-dev%2FGraphRS_LandingPage)

### Option 2: Vercel Dashboard

1. Open the [Vercel Dashboard](https://vercel.com/new) and click **Add New &rarr; Project**.
2. Import **`Ilay-dev/GraphRS_LandingPage`** from GitHub.
3. Keep the auto-detected settings (`Framework: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.

### Option 3: Vercel CLI

```bash
npx vercel --prod
```
