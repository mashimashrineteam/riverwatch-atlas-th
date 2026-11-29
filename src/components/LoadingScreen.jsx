import { Compass, LoaderCircle, Play } from 'lucide-react'
import { useI18n } from '../i18n'

export default function LoadingScreen({ ready, done, loaded, total, onChoose }) {
  const { t } = useI18n()
  const pct = total ? Math.round((loaded / total) * 100) : 0
  return (
    <div
      aria-hidden={done}
      role="status"
      className={`fixed inset-0 z-loading flex flex-col items-center justify-center gap-3 bg-surface px-6 text-sm
        transition-opacity duration-700 ${done ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <p className="font-semibold text-ink">RiverWatch Atlas TH</p>
      {ready ? (
        <div className="animate-fade-in flex flex-col items-center gap-3">
          <section className="max-w-md border border-line p-3 text-left" aria-labelledby="about-map-title">
            <h2 id="about-map-title" className="eyebrow mb-1">
              {t('aboutMapTitle')}
            </h2>
            <p className="text-body">{t('aboutMap')}</p>
            <h2 className="eyebrow mt-3 mb-1">{t('wqiNoteTitle')}</h2>
            <p className="text-body">{t('wqiNoteLong')}</p>
          </section>
          <p className="max-w-sm text-center text-body">{t('tourPrompt')}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button className="btn-primary" onClick={() => onChoose('tour')}>
              <Play className="size-4" aria-hidden="true" />
              {t('tour')}
            </button>
            <button className="btn-secondary" onClick={() => onChoose('explore')}>
              <Compass className="size-4" aria-hidden="true" />
              {t('explore')}
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="subtle flex items-center gap-1.5">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            {t('loadingMap')}
          </p>
          <div
            className="h-1 w-56 overflow-hidden bg-line"
            role="progressbar"
            aria-label={t('loadingProgress')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <div className="h-full bg-ink transition-[width] duration-300" style={{ width: `${pct}%` }} />
          </div>
          <p className="subtle tabular-nums">
            {loaded} / {total} {t('layersWord')}
          </p>
        </>
      )}
      <p className="font-semibold text-ink">{t('desktopHint')}</p>
    </div>
  )
}
