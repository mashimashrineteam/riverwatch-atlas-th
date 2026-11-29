import { useEffect, useMemo, useRef } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, ListTree } from 'lucide-react'
import { useI18n } from '../i18n'
import { categoriesOf } from '../lib/categories'
import { featureCount } from '../lib/geo'
import { citesOf } from '../lib/cite'
import LayerKey from './LayerKey'

const tintOf = (on, color) =>
  on ? { borderColor: color, backgroundColor: `color-mix(in srgb, ${color} 8%, var(--color-surface))` } : undefined

const cardClick = toggle => e => {
  const control = e.target.closest('a, button, input, select, label, details')
  if (control && e.currentTarget.contains(control)) return
  toggle()
}

function ReadMore({ active, onClick }) {
  const { t } = useI18n()
  return (
    <button className="subtle link flex shrink-0 items-center gap-0.5" onClick={onClick}>
      {active && <ChevronLeft className="size-3.5" aria-hidden="true" />}
      {t(active ? 'close' : 'readMore')}
      {!active && <ChevronRight className="size-3.5" aria-hidden="true" />}
    </button>
  )
}

function Subcategories({ layer, onChange }) {
  const { t, tr, num } = useI18n()
  const categories = useMemo(() => categoriesOf(layer), [layer])
  if (categories.length < 2) return null
  const hidden = layer.hidden ?? []
  const toggle = (value, on) => onChange({ hidden: on ? hidden.filter(v => v !== value) : [...hidden, value] })
  return (
    <details className="group/cats">
      <summary className="disclosure subtle hover:text-ink">
        <ListTree className="size-3.5" aria-hidden="true" />
        <span className="flex-1">{t('subcategories')}</span>
        <span className="tabular-nums">
          {categories.length - hidden.length}/{categories.length}
        </span>
        <ChevronDown className="size-3.5 transition-transform group-open/cats:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="max-h-48 space-y-1 overflow-y-auto pt-1.5 text-xs">
        {categories.map(c => (
          <li key={c.value}>
            <label className="check-row">
              <input
                type="checkbox"
                checked={!hidden.includes(c.value)}
                onChange={e => toggle(c.value, e.target.checked)}
              />
              <span className="flex-1 truncate" title={tr(c.label)}>
                {tr(c.label)}
              </span>
              {c.count != null && <span className="count">{num(c.count)}</span>}
            </label>
          </li>
        ))}
      </ul>
    </details>
  )
}

export default function LayerRow({ layer, active, onChange, onReadMore }) {
  const { t, tr } = useI18n()
  const preview = tr(layer.note) || tr(citesOf(layer.cite)[0]?.creator)
  return (
    <li
      className={`card cursor-pointer transition-colors ${active ? 'ring-1 ring-ink' : ''} ${layer.visible ? '' : 'text-muted hover:border-faint'}`}
      style={tintOf(layer.visible, layer.color)}
      title={t(layer.visible ? 'hide' : 'show')}
      onClick={cardClick(() => onChange({ visible: !layer.visible }))}
    >
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          title={t(layer.visible ? 'hide' : 'show')}
          aria-label={t('toggleLayer')
            .replace('{action}', t(layer.visible ? 'hide' : 'show'))
            .replace('{name}', tr(layer.name))}
          checked={layer.visible}
          onChange={e => onChange({ visible: e.target.checked })}
        />
        <span className={layer.visible ? '' : 'opacity-40'}>
          <LayerKey layer={layer} />
        </span>
        <span className="flex-1 truncate font-medium">{tr(layer.name)}</span>
        {preview && <ReadMore active={active} onClick={onReadMore} />}
      </div>

      {layer.kind === 'image' && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          title={t('opacity')}
          aria-label={`${t('opacity')}: ${tr(layer.name)}`}
          className="w-full accent-body"
          value={layer.opacity}
          onChange={e => onChange({ opacity: Number(e.target.value) })}
        />
      )}

      {preview && <p className="subtle line-clamp-2 break-words">{preview}</p>}

      <Subcategories layer={layer} onChange={onChange} />
    </li>
  )
}

export function FamilyRow({ family, active, onChange, onReadMore }) {
  const { t, tr, num } = useI18n()
  const { children } = family
  const shown = children.filter(c => c.visible)
  const all = shown.length === children.length
  const some = shown.length > 0
  const box = useRef(null)
  useEffect(() => {
    if (box.current) box.current.indeterminate = some && !all
  }, [some, all])
  const setAll = visible => children.forEach(c => onChange(c.id, { visible }))
  const preview = tr(family.note) || tr(citesOf(family.cite)[0]?.creator)
  return (
    <li
      className={`card cursor-pointer transition-colors ${active ? 'ring-1 ring-ink' : ''} ${some ? '' : 'text-muted hover:border-faint'}`}
      style={tintOf(some, (shown[0] ?? children[0]).color)}
      title={t(some ? 'hide' : 'show')}
      onClick={cardClick(() => setAll(!some))}
    >
      <div className="flex items-center gap-2">
        <input
          ref={box}
          type="checkbox"
          title={t(some ? 'hide' : 'show')}
          aria-label={t('toggleLayer')
            .replace('{action}', t(some ? 'hide' : 'show'))
            .replace('{name}', tr(family.name))}
          checked={all}
          onChange={() => setAll(!all)}
        />
        <span className="flex-1 truncate font-medium">{tr(family.name)}</span>
        {preview && <ReadMore active={active} onClick={onReadMore} />}
      </div>

      {preview && <p className="subtle line-clamp-2 break-words">{preview}</p>}

      <details className="group/cats">
        <summary className="disclosure subtle hover:text-ink">
          <ListTree className="size-3.5" aria-hidden="true" />
          <span className="flex-1">{t('subcategories')}</span>
          <span className="tabular-nums">
            {shown.length}/{children.length}
          </span>
          <ChevronDown className="size-3.5 transition-transform group-open/cats:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="max-h-48 space-y-1.5 overflow-y-auto pt-1.5">
          {children.map(c => (
            <li key={c.id} className="space-y-1">
              <label className={`check-row text-xs ${c.visible ? '' : 'text-muted'}`}>
                <input
                  type="checkbox"
                  checked={c.visible}
                  onChange={e => onChange(c.id, { visible: e.target.checked })}
                />
                <span className={c.visible ? '' : 'opacity-40'}>
                  <LayerKey layer={c} />
                </span>
                <span className="flex-1 truncate" title={tr(c.name)}>
                  {tr(c.name)}
                </span>
                <span className="count">{num(featureCount(c))}</span>
              </label>
              <Subcategories layer={c} onChange={p => onChange(c.id, p)} />
            </li>
          ))}
        </ul>
      </details>
    </li>
  )
}
