import { useEffect, useId } from 'react'
import { X } from 'lucide-react'
import { useI18n } from '../i18n'

export const Section = ({ title, children }) => (
  <section className="space-y-1">
    <h3 className="eyebrow">{title}</h3>
    {children}
  </section>
)

export default function SlidePanel({ open, onClose, title, children }) {
  const { t } = useI18n()
  const titleId = useId()
  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <aside
      inert={!open}
      aria-labelledby={titleId}
      className={`sidebar absolute inset-y-0 left-0 z-panel w-full max-w-80 space-y-4 text-sm
      transition-transform duration-300 ${open ? 'translate-x-0 shadow-lg' : '-translate-x-full'}`}
    >
      <div className="flex items-start gap-2">
        <h2 id={titleId} className="flex flex-1 items-center gap-2 font-semibold">
          {title}
        </h2>
        <button className="icon-btn" aria-label={t('closePanel')} title={t('closePanel')} onClick={onClose}>
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      {children}
    </aside>
  )
}
