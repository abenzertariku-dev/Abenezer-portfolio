import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SKILLS } from '../data/portfolio'
import type { SkillCategory } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const CATEGORIES: { key: SkillCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'ai-design', label: 'AI & Design' },
  { key: 'hardware', label: 'Hardware' },
]

export default function Skills() {
  const [filter, setFilter] = useState<SkillCategory>('all')

  const visible = filter === 'all' ? SKILLS : SKILLS.filter((skill) => skill.category === filter)

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Capabilities"
            title={
              <>
                A stack that spans <span className="text-gradient-brand">software & circuits.</span>
              </>
            }
            description="From React components to auto-electrical diagnostics, these are the tools I reach for."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category.key}
                type="button"
                onClick={() => setFilter(category.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  filter === category.key
                    ? 'bg-accent text-white shadow-lg shadow-accent/30'
                    : 'border border-line text-ink-soft hover:border-accent/50 hover:text-ink'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((skill) => (
              <motion.article
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="glass-surface group rounded-2xl p-5 transition-colors hover:border-accent/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
                    {skill.tag}
                  </span>
                  <span className="font-display text-xs font-bold text-accent-bright">{skill.level}%</span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-ink">{skill.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-faint">{skill.description}</p>
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-accent to-electric-glow"
                  />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
