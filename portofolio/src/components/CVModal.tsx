import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface CVModalProps {
  open: boolean
  onClose: () => void
}

export default function CVModal({ open, onClose }: CVModalProps) {
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="CV preview"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="glass-surface relative flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <h3 className="font-display text-sm font-semibold text-ink sm:text-base">Curriculum Vitae</h3>
                <p className="text-xs text-ink-faint">
                  {PROFILE.name} · {PROFILE.shortRole}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvDownloadName}
                  className="btn-electric inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-sand-outline inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="rounded-full border border-line p-2 text-ink-soft transition hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-app-soft">
              <iframe src={`${PROFILE.cvUrl}#view=FitH`} title="Abenezer Tariku CV" className="h-full w-full" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
