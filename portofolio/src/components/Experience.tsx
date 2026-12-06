import { Award, Briefcase, Download, Eye, GraduationCap } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience({ onOpenCV }: { onOpenCV: () => void }) {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Journey"
            title={
              <>
                Experience &amp; <span className="text-gradient-brand">Education</span>
              </>
            }
            description="Real-world roles across clean energy hardware and automotive diagnostics, backed by formal training in web engineering and electronics."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h3 className="mb-8 flex items-center gap-3 font-display text-lg font-semibold text-ink">
              <Briefcase className="h-4 w-4 text-accent-bright" />
              Professional Experience
            </h3>

            <div className="relative space-y-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-line">
              {EXPERIENCES.map((exp, i) => (
                <Reveal key={exp.company} delay={i * 0.08}>
                  <article className="relative pl-8">
                    <span className="absolute left-0 top-6 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-accent bg-app">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-bright" />
                    </span>
                    <div className="glass-surface rounded-2xl p-6 transition hover:border-accent/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-ink">{exp.role}</h4>
                        <span className="rounded-full bg-accent/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-bright">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-ink-soft">
                        {exp.company} · {exp.location}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-faint">{exp.period}</p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-faint">{exp.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {exp.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="rounded-full border border-line px-2.5 py-1 text-[10px] font-medium text-ink-soft"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="mb-6 flex items-center gap-3 font-display text-lg font-semibold text-ink">
                <GraduationCap className="h-4 w-4 text-accent-bright" />
                Education
              </h3>
              <div className="space-y-3">
                {EDUCATION.map((edu, i) => (
                  <Reveal key={edu.title} delay={i * 0.07}>
                    <div className="glass-surface rounded-2xl p-5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-bright">
                        {edu.credential}
                      </span>
                      <h4 className="mt-1 font-display text-sm font-semibold text-ink">{edu.title}</h4>
                      <p className="text-xs text-ink-soft">{edu.institution}</p>
                      <p className="mt-2 text-xs leading-relaxed text-ink-faint">{edu.focus}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-semibold text-ink">
                <Award className="h-4 w-4 text-accent-bright" />
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {CERTIFICATIONS.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-full border border-line bg-app-soft/50 px-3 py-1.5 text-xs font-medium text-ink-soft"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/15 via-transparent to-electric-glow/10 p-6">
              <p className="font-display text-lg font-semibold text-ink">Want the full picture?</p>
              <p className="mt-1 text-sm text-ink-faint">Grab a copy of my CV or preview it right here.</p>
              <div className="mt-4 flex flex-wrap gap-3">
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
                  Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
