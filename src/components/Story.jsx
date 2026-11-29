import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, Compass, X } from 'lucide-react'
import { useI18n } from '../i18n'
import SCENES from '../config/story.config'
import LayerKey from './LayerKey'

export default function Story({ step, layers, onStep, onEnd }) {
  const { t, tr } = useI18n()
  const last = step === SCENES.length - 1
  const scene = SCENES[step]
  const legend = scene.layers.map(id => layers.find(l => l.id === id)).filter(Boolean)

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onEnd()
      else if (e.key === 'ArrowRight') last ? onEnd() : onStep(step + 1)
      else if (e.key === 'ArrowLeft' && step > 0) onStep(step - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, last, onStep, onEnd])

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-2 z-story flex justify-center px-2 md:bottom-6 md:px-4">
      <section
        className="floating pointer-events-auto max-h-[55dvh] w-full max-w-xl space-y-3 overflow-y-auto p-3 text-sm md:max-h-none md:p-4"
        aria-live="polite"
      >
        <div className="flex items-center gap-2">
          <p className="eyebrow flex-1 tabular-nums">
            {t('scene')} {step + 1} / {SCENES.length}
          </p>
          <button className="icon-btn" title={t('skipTour')} aria-label={t('skipTour')} onClick={onEnd}>
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div key={step} className="animate-fade-in space-y-1.5">
          <h2 className="text-base font-semibold">{tr(scene.title)}</h2>
          <p className="leading-relaxed text-body">{tr(scene.text)}</p>
          {scene.source && (
            <p className="text-xs text-faint">
              {t('source')}:{' '}
              <a className="link" href={scene.source.url} target="_blank" rel="noopener noreferrer">
                {tr(scene.source.label)}
              </a>
            </p>
          )}
        </div>
        {legend.length > 0 && (
          <ul
            key={`legend-${step}`}
            className="animate-fade-in divider flex flex-wrap gap-x-4 gap-y-1.5 pt-2.5 text-xs"
          >
            {legend.map(l => (
              <li key={l.id} className="flex items-center gap-1.5">
                <LayerKey layer={l} />
                {tr(l.name)}
                {scene.sample?.[l.id] > 1 && <span className="text-faint">({t('sampled')})</span>}
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap gap-1">
            {SCENES.map((s, i) => (
              <button
                key={i}
                className={`h-1.5 w-4 md:w-6 ${i === step ? 'bg-ink' : 'bg-line hover:bg-faint'}`}
                title={tr(s.title)}
                aria-label={tr(s.title)}
                aria-current={i === step}
                onClick={() => onStep(i)}
              />
            ))}
          </div>
          <button
            className="btn-secondary"
            title={t('back')}
            aria-label={t('back')}
            disabled={step === 0}
            onClick={() => onStep(step - 1)}
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          {last ? (
            <button className="btn-primary" onClick={onEnd}>
              <Compass className="size-4" aria-hidden="true" />
              {t('startExplore')}
            </button>
          ) : (
            <button className="btn-primary" onClick={() => onStep(step + 1)}>
              {t('next')}
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
