import { useState } from 'react'
import { Code2, Cpu, Download, Eye, Mail, MapPin, Zap } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const CAPABILITIES = [
  {
    icon: Code2,
    title: 'Full-Stack Web',
    text: 'MERN products, React interfaces, and API architecture with a UX-first mindset.',
  },
  {
    icon: Cpu,
    title: 'Electromechanical',
    text: 'Automotive electrical diagnostics and hardware troubleshooting from bench to field.',
  },
  {
    icon: Zap,
    title: 'Clean Energy',
    text: 'Solar installation and induction stove assembly for reliable, efficient energy systems.',
  },
]

export default function About({ onOpenCV }: { onOpenCV: () => void }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -10, y: px * 12 })
  }

  const handleLeave = () => setTilt({ x: 0, y: 0 })

  return (
    <section id="about" className="relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-md [perspective:1000px]">
            <div
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: 'preserve-3d',
              }}
              className="glass-surface group relative overflow-hidden rounded-3xl p-3 transition-transform duration-200 ease-out"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={PROFILE.photoUrl}
                  alt={`${PROFILE.name} portrait`}
                  className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-display text-xl font-bold text-sand-50">{PROFILE.name}</p>
                  <p className="mt-0.5 text-xs font-medium text-sand-200/90">{PROFILE.role}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-medium text-sand-100 backdrop-blur">
                      <MapPin className="h-3 w-3" /> Addis Ababa
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/25 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur">
                      Open to work
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -left-3 -top-3 h-16 w-16 rounded-tl-3xl border-l-2 border-t-2 border-accent-bright/50" />
            <div className="pointer-events-none absolute -bottom-3 -right-3 h-16 w-16 rounded-br-3xl border-b-2 border-r-2 border-sand-300/50" />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="About me"
            title={
              <>
                Precision in code, <span className="text-gradient-brand">craft in design.</span>
              </>
            }
            description="A hybrid builder: I write software like an engineer and read hardware like a technician."
          />

          <div className="mt-6 space-y-4">
            {PROFILE.philosophy.map((line, i) => (
              <Reveal key={line} delay={i * 0.05}>
                <p className="text-sm leading-relaxed text-ink-faint">{line}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {CAPABILITIES.map((cap, i) => (
              <Reveal key={cap.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-line bg-app-soft/50 p-4 transition hover:border-accent/40">
                  <cap.icon className="h-4 w-4 text-accent-bright" />
                  <p className="mt-3 font-display text-sm font-semibold text-ink">{cap.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-faint">{cap.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition hover:text-accent-bright"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <span className="inline-flex items-center gap-2 text-sm text-ink-faint">
              <MapPin className="h-4 w-4" />
              {PROFILE.location}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="btn-electric inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
            <button
              type="button"
              onClick={onOpenCV}
              className="btn-sand-outline inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              <Eye className="h-3.5 w-3.5" />
              Preview CV
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
