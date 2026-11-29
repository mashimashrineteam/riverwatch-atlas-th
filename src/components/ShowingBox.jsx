import { ChevronDown, Eye } from 'lucide-react'
import { useI18n } from '../i18n'
import LayerKey from './LayerKey'

export default function ShowingBox({ layers, defaultOpen = true }) {
  const { t, tr, num } = useI18n()
  const shown = layers.filter(l => l.visible)
  return (
    <details open={defaultOpen} className="floating group/showing pointer-events-auto w-56 max-w-full shrink-0 text-xs">
      <summary className="disclosure p-2">
        <Eye className="size-3.5" aria-hidden="true" />
        <span className="eyebrow flex-1">{t('showing')}</span>
        <span className="count">{num(shown.length)}</span>
        <ChevronDown
          className="size-3.5 text-faint transition-transform group-open/showing:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <ul className="divider max-h-32 space-y-1 md:max-h-48 overflow-y-auto p-2">
        {shown.length ? (
          shown.map(l => (
            <li key={l.id} className="flex items-center gap-1.5">
              <LayerKey layer={l} />
              <span className="flex-1 truncate" title={tr(l.name)}>
                {tr(l.name)}
              </span>
              {l.hidden?.length > 0 && (
                <span className="shrink-0 text-faint">{t('hiddenSub').replace('{n}', num(l.hidden.length))}</span>
              )}
            </li>
          ))
        ) : (
          <li className="text-faint">{t('nothingShown')}</li>
        )}
      </ul>
    </details>
  )
}
