import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Language = 'de' | 'en' | 'ru'

export interface Pillar {
  id: string
  tab: string
  badge: string
  title: string
  description: string
  bullets: string[]
  src: string
}

export interface Translations {
  nav: {
    features: string
    film: string
    recognition: string
    getStarted: string
  }
  hero: {
    badge: string
    headlineLine1: string
    headlineHighlight: string
    subtext: string
    primaryCta: string
    secondaryCta: string
    tapHint: string
    supportedBy: string
  }
  pillarsHeader: {
    eyebrow: string
    headline: string
    subtext: string
  }
  pillars: Pillar[]
  video: {
    badge: string
    headlineStart: string
    headlineHighlight: string
    subtext: string
    highlights: [string, string, string]
  }
  quote: {
    badge: string
    text: string
    attribution: string
  }
  footer: {
    headline: string
    subtext: string
    primary: string
    secondary: string
    rights: string
  }
}

const TRANSLATIONS: Record<Language, Translations> = {
  de: {
    nav: {
      features: 'Module',
      film: 'Produktfilm',
      recognition: 'Stimmen',
      getStarted: 'Jetzt starten',
    },
    hero: {
      badge: 'NEU: VERSION 1.3 · OFFLINE-PWA · LEHRPLANPLUS',
      headlineLine1: 'Mathe mit echter Klarheit.',
      headlineHighlight: 'Lektion für Lektion.',
      subtext:
        'Interaktive Lernpfade, digitales Skizzenfeld, sofortige KI-Hilfe von Pi und tägliche Ligen — alles in einer schnellen Web-App.',
      primaryCta: 'Kostenlos starten',
      secondaryCta: 'Dokumentation',
      tapHint: 'Klicke auf ein iPhone, um die Ansicht zu wechseln',
      supportedBy: 'Unterstützt von',
    },
    pillarsHeader: {
      eyebrow: '5 MODULE · EIN ZIEL',
      headline: 'Alles, was du bis zum Abitur brauchst.',
      subtext: 'Wechsle durch die Kernbereiche von Graph.Rs und entdecke, wie jede Funktion ineinandergreift.',
    },
    pillars: [
      {
        id: 'paths',
        tab: 'Lernpfade',
        badge: 'LEHRPLANPLUS 5–13',
        title: 'Strukturierte Kapitel in deinem Tempo',
        description:
          'Ob Gymnasium, Realschule oder Mittelschule — jedes Kapitel baut logisch aufeinander auf und passt sich deinem Fortschritt an.',
        bullets: [
          'Gezieltes Schwachstellen-Training für alte Fehler',
          'Kapitel-Überspring-Tests für fortgeschrittene Schüler',
          'Klare Tagesziele & Fortschrittsringe',
        ],
        src: '/screenshots/01_home.png',
      },
      {
        id: 'scratchpad',
        tab: 'Skizzenfeld',
        badge: 'KATEX & KAROPAPIER',
        title: 'Rechnen & Skizzieren direkt in der Aufgabe',
        description:
          'Kein loses Schmierblatt nötig: Nutze Stift, Marker, Text und Wertetabellen direkt unter gestochen scharfen LaTeX-Formeln.',
        bullets: [
          'Multiple-Choice & Freitext-Aufgaben',
          'Integriertes Karo-Skizzenfeld mit Zoom & Undo',
          'Schritt-für-Schritt-Hinweise bei jeder Aufgabe',
        ],
        src: '/screenshots/02_lesson.png',
      },
      {
        id: 'pi',
        tab: 'Frag Pi',
        badge: 'KI-MATHE-TUTOR',
        title: 'Sofortige Hilfe — auch per Foto aus dem Heft',
        description:
          'Steckst du fest? Frag Pi nach deinem letzten Fehler oder lade ein Foto deiner Hausaufgabe hoch.',
        bullets: [
          'Streaming-Antworten mit verständlichen Erklärungen',
          'Foto-Erkennung für handschriftliche Aufgaben',
          'Chat-Verlauf & persönliche Mathe-Notizbücher',
        ],
        src: '/screenshots/03_pi_chat.png',
      },
      {
        id: 'tutorials',
        tab: 'Tutorials',
        badge: 'VISUELLE ERKLÄRUNGEN',
        title: 'Kapitel-Videos, die Formeln lebendig machen',
        description:
          'Kurze, klare Erklärvideos mit direkter Kapitelnavigation und automatischem Fortschrittsspeicher.',
        bullets: [
          'Kapitelmarker zum sofortigen Springen',
          'Themenfilter & Volltextsuche',
          'Automatische Watch-Progress-Synchronisierung',
        ],
        src: '/screenshots/04_tutorials.png',
      },
      {
        id: 'leagues',
        tab: 'Ligen & Lehrer',
        badge: 'MOTIVATION & KLASSENZIMMER',
        title: '5-Stufen-Ligen, Streaks & Teacher Studio',
        description:
          'Wöchentliche Ligen halten dich im Rhythmus — und im Teacher Studio erstellen Lehrkräfte eigene Kurse mit Beitrittscode.',
        bullets: [
          '5-Stufen-Ligasystem mit XP & 7-Tage-Aktivität',
          'Teacher Studio für private Klassenkurse',
          '100 % kostenlos, Offline-PWA & Dark/Light Mode',
        ],
        src: '/screenshots/05_liga.png',
      },
    ],
    video: {
      badge: 'PRODUKTFILM · 33 SEKUNDEN',
      headlineStart: 'Erlebe Graph.Rs in',
      headlineHighlight: 'Aktion',
      subtext:
        'Von interaktiven Lernpfaden und digitalem Skizzenfeld bis zur Schritt-für-Schritt-Hilfe von Pi — die gesamte App in 33 Sekunden.',
      highlights: [
        'Interaktive Lernpfade',
        'Digitales Skizzenfeld & Frag-Pi KI',
        '100 % kostenlos & Offline-PWA',
      ],
    },
    quote: {
      badge: 'STIMME AUS DER INDUSTRIE',
      text: '„Ihr Projekt verbindet auf spannende Weise Mathematiklernen, Softwareentwicklung und praktische Hardware-Anwendungen.“',
      attribution: 'Major Tech Company',
    },
    footer: {
      headline: 'Mach Mathe zu deiner Stärke.',
      subtext: 'Öffne Graph.Rs direkt im Browser — kostenlos, DSGVO-konform und auf jedem Gerät.',
      primary: 'App jetzt öffnen',
      secondary: 'GitHub Repository',
      rights: '© 2026 Graph.Rs · MIT License',
    },
  },
  en: {
    nav: {
      features: 'Modules',
      film: 'Product Film',
      recognition: 'Recognition',
      getStarted: 'Get Started',
    },
    hero: {
      badge: 'NEW: VERSION 1.3 · OFFLINE PWA · GRADES 5–13',
      headlineLine1: 'Master math with real clarity.',
      headlineHighlight: 'One lesson at a time.',
      subtext:
        'Interactive learning paths, a digital scratchpad, instant AI help from Pi, and daily leagues — all inside one fast web app.',
      primaryCta: 'Start Free Now',
      secondaryCta: 'View Documentation',
      tapHint: 'Click any iPhone to bring it into focus',
      supportedBy: 'Supported by',
    },
    pillarsHeader: {
      eyebrow: '5 MODULES · ONE GOAL',
      headline: 'Everything built to make math click.',
      subtext: 'Explore the core pillars of Graph.Rs and see how every tool works together seamlessly.',
    },
    pillars: [
      {
        id: 'paths',
        tab: 'Learning Paths',
        badge: 'CURRICULUM 5–13',
        title: 'Structured chapters at your own pace',
        description:
          'Aligned with LehrplanPLUS across school tracks — every chapter builds step by step with adaptive reviews.',
        bullets: [
          'Targeted weakness review for past mistakes',
          'Chapter skip placement tests',
          'Clear daily goals & progress rings',
        ],
        src: '/screenshots/01_home.png',
      },
      {
        id: 'scratchpad',
        tab: 'Scratchpad',
        badge: 'KATEX & GRID CANVAS',
        title: 'Sketch & calculate right inside the lesson',
        description:
          'No scrap paper needed: draw with pen, highlight, type notes, and solve crisp LaTeX problems in one view.',
        bullets: [
          'Multiple-choice & free-text input tasks',
          'Built-in graph-paper scratchpad with zoom & undo',
          'Step-by-step hints whenever needed',
        ],
        src: '/screenshots/02_lesson.png',
      },
      {
        id: 'pi',
        tab: 'Ask Pi',
        badge: 'AI MATH TUTOR',
        title: 'Instant guidance — including homework photos',
        description:
          'Stuck on a step? Ask Pi to explain your latest mistake or upload a photo of a handwritten problem.',
        bullets: [
          'Streaming step-by-step explanations',
          'Image recognition for photographed problems',
          'Chat history & personal math notebooks',
        ],
        src: '/screenshots/03_pi_chat.png',
      },
      {
        id: 'tutorials',
        tab: 'Tutorials',
        badge: 'VISUAL WALKTHROUGHS',
        title: 'Chaptered videos that make formulas click',
        description:
          'Focused video tutorials with chapter markers, topic filters, and automatic watch-progress tracking.',
        bullets: [
          'Instant jump chapter markers',
          'Topic filters & fast search',
          'Automatic watch-progress sync',
        ],
        src: '/screenshots/04_tutorials.png',
      },
      {
        id: 'leagues',
        tab: 'Leagues & Teachers',
        badge: 'MOTIVATION & CLASSROOM',
        title: '5-Tier Leagues, Streaks & Teacher Studio',
        description:
          'Weekly leagues keep you consistent — while Teacher Studio lets educators build private courses with join codes.',
        bullets: [
          '5-tier league system with XP & 7-day activity',
          'Teacher Studio for private classroom courses',
          '100% free, Offline PWA & Dark/Light Mode',
        ],
        src: '/screenshots/05_liga.png',
      },
    ],
    video: {
      badge: 'PRODUCT FILM · 33 SECONDS',
      headlineStart: 'See Graph.Rs in',
      headlineHighlight: 'action',
      subtext:
        'From interactive learning paths and digital scratchpads to step-by-step guidance from Pi — experience the full app in 33 seconds.',
      highlights: [
        'Interactive Learning Paths',
        'Digital Scratchpad & Ask Pi AI',
        '100% Free & Offline PWA',
      ],
    },
    quote: {
      badge: 'INDUSTRY RECOGNITION',
      text: '“Your project combines math learning, software development, and practical hardware applications in an exciting way.”',
      attribution: 'Major Tech Company',
    },
    footer: {
      headline: 'Turn math into your strength.',
      subtext: 'Open Graph.Rs right in your browser — free, GDPR-compliant, and ready offline.',
      primary: 'Launch Graph.Rs',
      secondary: 'GitHub Repository',
      rights: '© 2026 Graph.Rs · MIT License',
    },
  },
  ru: {
    nav: {
      features: 'Модули',
      film: 'Видео',
      recognition: 'Отзывы',
      getStarted: 'Начать',
    },
    hero: {
      badge: 'ВЕРСИЯ 1.3 · ОФЛАЙН-PWA · 5–13 КЛАССЫ',
      headlineLine1: 'Математика с настоящей ясностью.',
      headlineHighlight: 'Урок за уроком.',
      subtext:
        'Интерактивные учебные пути, цифровой черновик, мгновенная помощь ИИ от Pi и лиги — всё в одном быстром веб-приложении.',
      primaryCta: 'Начать бесплатно',
      secondaryCta: 'Документация',
      tapHint: 'Нажми на любой iPhone, чтобы вывести его на передний план',
      supportedBy: 'При поддержке',
    },
    pillarsHeader: {
      eyebrow: '5 МОДУЛЕЙ · ОДНА ЦЕЛЬ',
      headline: 'Всё, чтобы математика стала понятной.',
      subtext: 'Переключайся между разделами Graph.Rs и изучи ключевые возможности.',
    },
    pillars: [
      {
        id: 'paths',
        tab: 'Учебные пути',
        badge: '5–13 КЛАССЫ',
        title: 'Структурированные главы в твоём темпе',
        description:
          'Каждая тема выстроена последовательно, с тренировкой ошибок и тестами пропуска глав.',
        bullets: [
          'Точечная работа над ошибками',
          'Тесты для перехода к сложным главам',
          'Ежедневные цели и кольца прогресса',
        ],
        src: '/screenshots/01_home.png',
      },
      {
        id: 'scratchpad',
        tab: 'Черновик',
        badge: 'KATEX И КЛЕТКА',
        title: 'Решай и рисуй прямо в задаче',
        description:
          'Встроенный клетчатый черновик с ручкой, текстом и формулами LaTeX.',
        bullets: [
          'Тесты и задачи со свободным вводом',
          'Черновик с масштабированием и отменой',
          'Пошаговые подсказки к заданиям',
        ],
        src: '/screenshots/02_lesson.png',
      },
      {
        id: 'pi',
        tab: 'Спроси Pi',
        badge: 'ИИ-РЕПЕТИТОР',
        title: 'Мгновенная помощь — даже по фото',
        description:
          'Спроси Pi о последней ошибке или загрузи фото задачи из тетради.',
        bullets: [
          'Пошаговые объяснения в реальном времени',
          'Распознавание фото рукописных задач',
          'История чатов и конспекты',
        ],
        src: '/screenshots/03_pi_chat.png',
      },
      {
        id: 'tutorials',
        tab: 'Видеоуроки',
        badge: 'НАГЛЯДНЫЕ РАЗБОРЫ',
        title: 'Видео с главами для быстрого понимания',
        description:
          'Встроенный плеер с таймкодами, фильтрами и сохранением прогресса.',
        bullets: [
          'Быстрый переход по главам',
          'Поиск и фильтры по темам',
          'Синхронизация прогресса просмотра',
        ],
        src: '/screenshots/04_tutorials.png',
      },
      {
        id: 'leagues',
        tab: 'Лиги и учителя',
        badge: 'МОТИВАЦИЯ И КЛАСС',
        title: 'Лиги, серии и Teacher Studio',
        description:
          '5 уровней лиг для мотивации и Teacher Studio для собственных курсов учителей.',
        bullets: [
          '5 уровней лиг, XP и 7-дневная статистика',
          'Teacher Studio с кодами доступа',
          'Бесплатно, офлайн-PWA, Dark & Light',
        ],
        src: '/screenshots/05_liga.png',
      },
    ],
    video: {
      badge: 'ДЕМО-ВИДЕО · 33 СЕКУНДЫ',
      headlineStart: 'Смотри Graph.Rs в',
      headlineHighlight: 'действии',
      subtext:
        'От интерактивных учебных путей и цифрового черновика до пошаговой помощи Pi — за 33 секунды.',
      highlights: [
        'Интерактивные учебные пути',
        'Цифровой черновик и ИИ Pi',
        'Бесплатно и работает офлайн (PWA)',
      ],
    },
    quote: {
      badge: 'ОТЗЫВ ИЗ ИНДУСТРИИ',
      text: '«Ваш проект увлекательным образом объединяет изучение математики, разработку программного обеспечения и практическое применение оборудования.»',
      attribution: 'Major Tech Company',
    },
    footer: {
      headline: 'Сделай математику своей сильной стороной.',
      subtext: 'Открой Graph.Rs прямо в браузере — бесплатно и без ограничений.',
      primary: 'Открыть приложение',
      secondary: 'GitHub Repository',
      rights: '© 2026 Graph.Rs · MIT License',
    },
  },
}

function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'de'
  const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
  if (param === 'de' || param === 'en' || param === 'ru') return param
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language || 'de']
  for (const locale of candidates) {
    const code = locale.toLowerCase().split('-')[0]
    if (code === 'de') return 'de'
    if (code === 'ru') return 'ru'
    if (code === 'en') return 'en'
  }
  return 'de'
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
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider')
  return ctx
}
