import Linked from './Linked'
import LayerKey from './LayerKey'
import Citation from './Citation'
import SlidePanel, { Section } from './SlidePanel'
import { useI18n } from '../i18n'
import { featureCount } from '../lib/geo'
import { citationText, citesOf } from '../lib/cite'

export default function LayerPanel({ layer, open, onClose }) {
  const i18n = useI18n()
  const { t, tr, date, num } = i18n
  const members = layer?.children ?? (layer ? [layer] : [])
  const memberCites = members.flatMap(m => citesOf(m.cite).map((c, i) => [citationText(c, i18n) || `${m.id}#${i}`, c]))
  const cites = [...new Map(memberCites).values()]
  const licenses = [...new Set(cites.map(c => c.license).filter(Boolean))].join(', ')
  const retrieved = cites
    .map(c => c.retrieved_at)
    .filter(Boolean)
    .sort()
    .pop()
  const count = layer && featureCount(layer)
  const facts = [
    ['retrieved', retrieved && date(retrieved)],
    ['records', count != null && num(count)],
    ['license', licenses],
  ].filter(([, v]) => v)
  const methods = members.filter(m => tr(m.methodology))
  return (
    <SlidePanel
      open={open}
      onClose={onClose}
      title={
        layer && (
          <>
            {!layer.children && <LayerKey layer={layer} />}
            {tr(layer.name)}
          </>
        )
      }
    >
      {layer && (
        <>
          {facts.length > 0 && (
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              {facts.map(([key, value]) => (
                <div key={key} className="contents">
                  <dt className="eyebrow self-center">{t(key)}</dt>
                  <dd className="text-body">{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {tr(layer.note) && (
            <Section title={t('why')}>
              <p className="whitespace-pre-line text-body">
                <Linked text={tr(layer.note)} />
              </p>
            </Section>
          )}
          {methods.length > 0 && (
            <Section title={t('methodology')}>
              <div className="space-y-2">
                {methods.map(m => (
                  <p key={m.id} className="text-body">
                    {layer.children && <span className="font-medium text-ink">{tr(m.name)}: </span>}
                    {tr(m.methodology)}
                  </p>
                ))}
              </div>
            </Section>
          )}
          <Section title={t('reference')}>
            <div className="space-y-2">
              {cites.map((cite, i) => (
                <Citation key={i} cite={cite} copy />
              ))}
            </div>
          </Section>
        </>
      )}
    </SlidePanel>
  )
}
