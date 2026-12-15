import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'de' | 'en' | 'ru'

interface FeatureCopy {
  title: string
  description: string
}

export interface Translations {
  nav: {
    benefits: string
    features: string
    testimonials: string
    newsletter: string
    getStarted: string
  }
  hero: {
    badge: string
    headlineStart: string
    headlineItalic: string
    headlineLine2: string
    subtext: string
    primaryCta: string
    secondaryCta: string
    supportedBy: string
  }
  showcase: {
    eyebrowPrefix: string
    eyebrowHighlight: string
    headlineLine1: string
    headlineLine2: string
    leftFeatures: [FeatureCopy, FeatureCopy]
    rightFeatures: [FeatureCopy, FeatureCopy]
  }
  video: {
    badge: string
    headlineStart: string
    headlineItalic: string
    subtext: string
    playLabel: string
    pauseLabel: string
    muteLabel: string
    unmuteLabel: string
    fullscreenLabel: string
    highlights: [string, string, string]
  }
  quote: {
    badge: string
    text: string
    attribution: string
  }
}

const TRANSLATIONS: Record<Language, Translations> = {
  de: {
    nav: {
      benefits: 'Vorteile',
      features: 'Funktionen',
      testimonials: 'Bewertungen',
      newsletter: 'Newsletter',
      getStarted: 'Jetzt starten',
    },
    hero: {
      badge: 'Neu: Version 1.3',
      headlineStart: 'Mathe mit',
      headlineItalic: 'echter Klarheit',
      headlineLine2: 'Lektion für Lektion',
      subtext:
        'Interaktive Lernpfade, sofortige KI-Hilfe von Pi und tägliche Challenges, damit Schulmathe endlich Klick macht.',
      primaryCta: 'Jetzt starten',
      secondaryCta: 'Dokumentation',
      supportedBy: 'Unterstützt von',
    },
    showcase: {
      eyebrowPrefix: 'Gemacht für',
      eyebrowHighlight: 'echtes Verständnis.',
      headlineLine1: 'Eine App mit vielen Wegen, um',
      headlineLine2: 'Schulmathe mühelos zu meistern',
      leftFeatures: [
        {
          title: 'Lernpfade',
          description:
            'Strukturierte Mathe-Kapitel, Schritt für Schritt in deinem eigenen Tempo',
        },
        {
          title: 'Frag Pi jederzeit',
          description:
            'Sofortige KI-Erklärungen und Tipps, sobald du bei einer Aufgabe feststeckst',
        },
      ],
      rightFeatures: [
        {
          title: 'Visuelle Tutorials',
          description:
            'Klare interaktive Erklärungen, mit denen Formeln und Graphen sofort einleuchten',
        },
        {
          title: 'Ligen & Streaks',
          description:
            'Bleib motiviert mit Tageszielen, XP-Boosts und freundschaftlichen Ligen',
        },
      ],
    },
    video: {
      badge: 'Produktvideo',
      headlineStart: 'Erlebe Graph.Rs in',
      headlineItalic: 'Aktion',
      subtext:
        'Von interaktiven Lernpfaden und digitalem Skizzenfeld bis zur Schritt-für-Schritt-Hilfe von Pi — entdecke die gesamte App in 33 Sekunden.',
      playLabel: 'Demo-Video abspielen',
      pauseLabel: 'Demo-Video pausieren',
      muteLabel: 'Stummschalten',
      unmuteLabel: 'Ton einschalten',
      fullscreenLabel: 'Vollbild umschalten',
      highlights: [
        'Interaktive Lernpfade',
        'Digitales Skizzenfeld & Frag-Pi KI',
        '100 % kostenlos & Offline-PWA',
      ],
    },
    quote: {
      badge: 'Stimme aus der Industrie',
      text: '„Ihr Projekt verbindet auf spannende Weise Mathematiklernen, Softwareentwicklung und praktische Hardware-Anwendungen.“',
      attribution: 'Major Tech Company',
    },
  },
  en: {
    nav: {
      benefits: 'Benefits',
      features: 'Features',
      testimonials: 'Testimonials',
      newsletter: 'Newsletter',
      getStarted: 'Get Started',
    },
    hero: {
      badge: 'Announcing Version 1.3',
      headlineStart: 'Master math with',
      headlineItalic: 'real clarity',
      headlineLine2: 'one lesson at a time',
      subtext:
        'Interactive learning paths, instant AI help from Pi, and daily challenges built to make school math click.',
      primaryCta: 'Get Started',
      secondaryCta: 'View Documentation',
      supportedBy: 'Supported by',
    },
    showcase: {
      eyebrowPrefix: 'Built for',
      eyebrowHighlight: 'real understanding.',
      headlineLine1: 'One application with multiple ways to',
      headlineLine2: 'master school math effortlessly',
      leftFeatures: [
        {
          title: 'Learning Paths',
          description:
            'Structured school math chapters tailored step by step to your pace',
        },
        {
          title: 'Ask Pi Anytime',
          description:
            'Instant AI explanations and hints whenever you get stuck on a problem',
        },
      ],
      rightFeatures: [
        {
          title: 'Visual Tutorials',
          description:
            'Clear interactive walkthroughs that make formulas and graphs click',
        },
        {
          title: 'Leagues & Streaks',
          description:
            'Stay consistent with daily goals, XP boosts, and friendly leagues',
        },
      ],
    },
    video: {
      badge: 'Product Film',
      headlineStart: 'See Graph.Rs in',
      headlineItalic: 'action',
      subtext:
        'From interactive learning paths and digital scratchpads to step-by-step guidance from Pi — experience the full app in 33 seconds.',
      playLabel: 'Play demo video',
      pauseLabel: 'Pause demo video',
      muteLabel: 'Mute',
      unmuteLabel: 'Unmute',
      fullscreenLabel: 'Toggle fullscreen',
      highlights: [
        'Interactive Learning Paths',
        'Digital Scratchpad & Ask Pi AI',
        '100% Free & Offline PWA',
      ],
    },
    quote: {
      badge: 'Industry Recognition',
      text: '“Your project combines math learning, software development, and practical hardware applications in an exciting way.”',
      attribution: 'Major Tech Company',
    },
  },
  ru: {
    nav: {
      benefits: 'Преимущества',
      features: 'Функции',
      testimonials: 'Отзывы',
      newsletter: 'Рассылка',
      getStarted: 'Начать',
    },
    hero: {
      badge: 'Анонс версии 1.3',
      headlineStart: 'Изучай математику с',
      headlineItalic: 'ясностью',
      headlineLine2: 'урок за уроком',
      subtext:
        'Интерактивные учебные пути, мгновенная помощь ИИ от Pi и ежедневные задания, чтобы школьная математика стала понятной.',
      primaryCta: 'Начать',
      secondaryCta: 'Документация',
      supportedBy: 'При поддержке',
    },
    showcase: {
      eyebrowPrefix: 'Создано для',
      eyebrowHighlight: 'глубокого понимания.',
      headlineLine1: 'Одно приложение с разными способами',
      headlineLine2: 'легко освоить школьную математику',
      leftFeatures: [
        {
          title: 'Учебные пути',
          description:
            'Структурированные темы шаг за шагом в твоём собственном темпе',
        },
        {
          title: 'Спроси Pi в любой момент',
          description:
            'Мгновенные объяснения и подсказки ИИ, если задача вызывает сложности',
        },
      ],
      rightFeatures: [
        {
          title: 'Наглядные уроки',
          description:
            'Понятные интерактивные разборы, с которыми формулы и графики становятся ясными',
        },
        {
          title: 'Лиги и серии',
          description:
            'Поддерживай ритм с ежедневными целями, бонусами XP и лигами',
        },
      ],
    },
    video: {
      badge: 'Демо-видео',
      headlineStart: 'Смотри Graph.Rs в',
      headlineItalic: 'действии',
      subtext:
        'От интерактивных учебных путей и цифрового черновика до пошаговой помощи Pi — познакомься с приложением за 33 секунды.',
      playLabel: 'Воспроизвести демо-видео',
      pauseLabel: 'Поставить на паузу',
      muteLabel: 'Выключить звук',
      unmuteLabel: 'Включить звук',
      fullscreenLabel: 'Полный экран',
      highlights: [
        'Интерактивные учебные пути',
        'Цифровой черновик и ИИ Pi',
        'Бесплатно и работает офлайн (PWA)',
      ],
    },
    quote: {
      badge: 'Отзыв из индустрии',
      text: '«Ваш проект увлекательным образом объединяет изучение математики, разработку программного обеспечения и практическое применение оборудования.»',
      attribution: 'Major Tech Company',
    },
  },
}

function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'en'

  // Optional query override (?lang=de|en|ru) for easy testing
  const param = new URLSearchParams(window.location.search)
    .get('lang')
    ?.toLowerCase()
  if (param === 'de' || param === 'en' || param === 'ru') {
    return param
  }

  const candidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || 'en']

  for (const locale of candidates) {
    const code = locale.toLowerCase().split('-')[0]
    if (code === 'de') return 'de'
    if (code === 'ru') return 'ru'
    if (code === 'en') return 'en'
  }

  return 'en'
}

interface LanguageContextValue {
  lang: Language
  setLang: (lang: Language) => void
  t: Translations
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(() => detectLanguage())

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
