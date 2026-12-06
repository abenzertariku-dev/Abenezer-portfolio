import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-electric-glow font-display text-xs font-bold text-white">
            AT
          </span>
          <span className="font-display text-base font-bold tracking-tight text-ink">
            Abenezer<span className="text-accent-bright">.</span>
          </span>
        </a>

        <p className="text-center text-xs text-ink-faint">
          © {YEAR} {PROFILE.name}. Built with React, TypeScript &amp; Three.js.
        </p>

        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2 text-xs text-ink-faint">
            Charcoal · Sand · Electric Blue
            <span className="flex gap-1">
              <i className="h-2.5 w-2.5 rounded-full bg-charcoal-800 ring-1 ring-line" />
              <i className="h-2.5 w-2.5 rounded-full bg-sand-200" />
              <i className="h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
          </span>
          <a
            href="#home"
            aria-label="Back to top"
            className="rounded-full border border-line p-2 text-ink-soft transition hover:border-accent hover:text-accent-bright"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
