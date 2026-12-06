import { useState } from 'react'
import type { FormEvent } from 'react'
import { Briefcase, Camera, Code2, Mail, MapPin, Send } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'GitHub':
      return <Code2 className="h-4 w-4" />
    case 'LinkedIn':
      return <Briefcase className="h-4 w-4" />
    case 'Telegram':
      return <Send className="h-4 w-4" />
    case 'Instagram':
      return <Camera className="h-4 w-4" />
    default:
      return <Mail className="h-4 w-4" />
  }
}

type Status = { type: 'success' | 'error'; message: string } | null

const CONTACT_ENDPOINT: string = import.meta.env.VITE_CONTACT_ENDPOINT ?? '/api/contact'

export default function Contact() {
  const [status, setStatus] = useState<Status>(null)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please fill in every field so I can get back to you.' })
      return
    }

    setSending(true)
    setStatus(null)

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error ?? 'The message could not be delivered.')
      }

      setStatus({ type: 'success', message: 'Message delivered successfully. I will get back to you soon!' })
      form.reset()
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please email me directly.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something <span className="text-gradient-brand">Great</span>
                </>
              }
              description="Have a project in mind, a role to fill, or just want to talk shop? Drop me a line."
            />

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-line bg-app-soft/40 p-4 transition hover:border-accent/50"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-bright">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-faint">Email</span>
                  <span className="text-sm font-medium text-ink-soft transition group-hover:text-accent-bright">
                    {PROFILE.email}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-line bg-app-soft/40 p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-bright">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
                    Location
                  </span>
                  <span className="text-sm font-medium text-ink-soft">{PROFILE.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">Find me online</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name}: ${social.handle}`}
                    className="group flex items-center gap-2 rounded-xl border border-line bg-app-soft/40 px-3 py-2.5 text-ink-faint transition hover:border-accent/50 hover:text-accent-bright"
                  >
                    <SocialIcon name={social.name} />
                    <span className="truncate text-xs font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-surface space-y-5 rounded-3xl p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">Send a message</h3>
                <p className="mt-1 text-xs text-ink-faint">
                  Delivered straight to my Telegram.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink-soft">
                    Name
                  </label>
                  <input id="name" name="name" type="text" required placeholder="Your name" className="field-input" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink-soft">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="field-input"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-ink-soft">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project or role..."
                  className="field-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn-electric inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Send Message'}
                <Send className="h-4 w-4" />
              </button>

              {status && (
                <p
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs font-medium ${
                    status.type === 'success'
                      ? 'border-accent/25 bg-accent/10 text-accent-bright'
                      : 'border-red-500/25 bg-red-500/10 text-red-400'
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
