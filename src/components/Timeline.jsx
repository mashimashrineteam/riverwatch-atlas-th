import { useEffect, useMemo, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'
import { useI18n } from '../i18n'
import { NO_DATA, WQI_CLASSES, defaultRound, wqiClass } from '../lib/wqi'

const STEP_MS = 1600

export default function Timeline({ layer, onRound, onClose }) {
  const { lang, t, tr, num } = useI18n()
  const rounds = layer.data.rounds
  const last = rounds.length - 1
  const index = layer.round ?? defaultRound(rounds)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(
      () => onRound(i => ((i ?? defaultRound(rounds)) >= last ? 0 : (i ?? defaultRound(rounds)) + 1)),
      STEP_MS,
    )
    return () => clearInterval(timer)
  }, [playing, last, rounds, onRound])

  const label = r =>
    new Date(Date.UTC(r.year - 543, r.month - 1)).toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', {
      month: 'short',
      year: 'numeric',
    })
  const counts = useMemo(() => {
    const key = rounds[index].key
    const c = new Map([...WQI_CLASSES, NO_DATA].map(k => [k, 0]))
    for (const f of layer.data.features) {
      const v = f.properties[key]
      c.set(wqiClass(v), c.get(wqiClass(v)) + 1)
    }
    return c
  }, [layer.data, rounds, index])

  return (
    <section className="floating pointer-events-auto w-full max-w-3xl space-y-2 p-3 text-xs" aria-label={t('wqiTitle')}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:flex-nowrap">
        <button
          className="btn-secondary px-2"
          title={t(playing ? 'pause' : 'play')}
          aria-label={t(playing ? 'pause' : 'play')}
          onClick={() => setPlaying(p => !p)}
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className="eyebrow">{t('wqiTitle')}</p>
          <p className="whitespace-nowrap text-sm font-semibold">
            {label(rounds[index])} · {t('round')} {rounds[index].round}/{rounds[index].year}
          </p>
          <p className="text-faint">{t('wqiNote')}</p>
        </div>
        <ul className="order-last flex w-full flex-wrap gap-x-3 gap-y-1 md:order-none md:w-auto md:justify-end">
          {[...counts].map(([c, n]) => (
            <li key={c.color} className="flex items-center gap-1">
              <span className="size-2.5 rounded-full" style={{ background: c.color }} aria-hidden="true" />
              {tr(c.name)}
              <span className="count">{num(n)}</span>
            </li>
          ))}
        </ul>
        <button className="icon-btn self-start" title={t('closePanel')} aria-label={t('closePanel')} onClick={onClose}>
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <input
        type="range"
        min="0"
        max={last}
        step="1"
        className="w-full accent-ink"
        aria-label={t('wqiTitle')}
        aria-valuetext={label(rounds[index])}
        value={index}
        onChange={e => {
          setPlaying(false)
          onRound(Number(e.target.value))
        }}
      />
      <div className="hidden justify-between text-faint md:flex">
        {rounds.map((r, i) => (
          <button
            key={r.key}
            className={`tabular-nums hover:text-ink ${i === index ? 'font-semibold text-ink' : ''}`}
            aria-pressed={i === index}
            onClick={() => {
              setPlaying(false)
              onRound(i)
            }}
          >
            {label(r)}
          </button>
        ))}
      </div>
    </section>
  )
}
