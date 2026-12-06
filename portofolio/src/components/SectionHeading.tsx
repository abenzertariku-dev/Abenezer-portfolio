import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl`}>
      <p className={`mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-bright ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-px w-6 bg-accent-bright/60" />
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink text-balance sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed text-ink-faint ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  )
}
