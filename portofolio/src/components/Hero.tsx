import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, Download, Eye, MapPin, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import ErrorBoundary from './ErrorBoundary'
import Reveal from './Reveal'

const Scene3D = lazy(() => import('./Scene3D'))

const ROLES = [
  'Full-Stack Developer',
  'Electromechanical Specialist',
  'UI/UX Craftsman',
  'Clean Energy Installer',
]

function SceneFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 via-accent-bright/20 to-sand-300/20 sm:h-60 sm:w-60">
        <div className="absolute inset-0 animate-pulse rounded-full bg-accent/20 blur-2xl" />
        <span className="font-display relative text-4xl font-bold text-gradient-brand sm:text-5xl">AT</span>
      </div>
    </div>
  )
}

export default function Hero({ onOpenCV }: { onOpenCV: () => void }) {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setRoleIndex((i) => (i + 1) % ROLES.length), 3200)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-24 right-[-10%] h-[460px] w-[460px] rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[10%] h-[360px] w-[360px] rounded-full bg-sand-300/10 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-app-soft/60 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-soft backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-7 font-display text-5xl font-bold leading-[1.02] tracking-tight text-balance text-ink sm:text-6xl xl:text-7xl">
              Hi, I&apos;m Abenezer<span className="text-accent-bright">.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-5 flex h-8 items-center gap-3 font-display text-lg font-semibold text-ink-soft sm:text-xl">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-bright" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -16, opacity: 0 }}
                  transition={{ duration: 0.32 }}
                  className="truncate"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-faint sm:text-lg">
              {PROFILE.tagline} I build fast, interactive products with the MERN stack and bring a hardware-precision
              mindset from electromechanical &amp; solar systems.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvDownloadName}
                className="btn-electric inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
              <button
                type="button"
                onClick={onOpenCV}
                className="btn-sand-outline inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                <Eye className="h-4 w-4" />
                Preview CV
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-faint">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-accent-bright" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-accent-bright" />
                MERN · 3D · Clean Energy
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="relative">
          <div className="relative h-[340px] w-full sm:h-[440px] lg:h-[560px]">
            <ErrorBoundary fallback={<SceneFallback />}>
              <div className="pointer-events-none h-full w-full md:pointer-events-auto">
                <Suspense fallback={<SceneFallback />}>
                  <Scene3D />
                </Suspense>
              </div>
            </ErrorBoundary>

            <div className="absolute bottom-2 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl border border-line bg-app-soft/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-6 sm:left-4 sm:translate-x-0">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                className="h-11 w-11 rounded-xl object-cover ring-2 ring-accent/40"
              />
              <div>
                <p className="font-display text-sm font-semibold text-ink">{PROFILE.name}</p>
                <p className="text-[11px] text-ink-faint">{PROFILE.shortRole}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-ink-faint transition hover:text-accent-bright"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="mx-auto h-4 w-4 animate-bounce" />
      </a>
    </section>
  )
}
