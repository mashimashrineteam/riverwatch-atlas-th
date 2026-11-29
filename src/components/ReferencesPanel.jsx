import { useMemo } from 'react'
import Citation from './Citation'
import SlidePanel, { Section } from './SlidePanel'
import { useI18n } from '../i18n'
import { citationText, citesOf } from '../lib/cite'

export default function ReferencesPanel({ layers, open, onClose }) {
  const i18n = useI18n()
  const { t, tr } = i18n
  const { cited, missing } = useMemo(() => {
    const byText = new Map()
    const missing = []
    for (const l of layers.filter(l => l.file)) {
      const texts = citesOf(l.cite)
        .map(c => [citationText(c, i18n), c])
        .filter(([text]) => text)
      if (!texts.length) missing.push(l)
      for (const [text, c] of texts) if (!byText.has(text)) byText.set(text, c)
    }
    const cited = [...byText].sort(([a], [b]) => a.localeCompare(b, i18n.lang)).map(([text, cite]) => ({ text, cite }))
    return { cited, missing }
  }, [layers, i18n])

  return (
    <SlidePanel open={open} onClose={onClose} title={t('references')}>
      <p className="subtle">{t('referencesIntro')}</p>
      <Section title={t('referenceList')}>
        <ul className="space-y-2">
          {cited.map(({ text, cite }) => (
            <li key={text} className="-indent-4 pl-4">
              <Citation cite={cite} />
            </li>
          ))}
        </ul>
      </Section>
      {missing.length > 0 && (
        <Section title={t('noSource')}>
          <ul className="list-disc space-y-0.5 pl-4 text-body">
            {missing.map(l => (
              <li key={l.id}>{tr(l.name)}</li>
            ))}
          </ul>
        </Section>
      )}
      <Section title={t('methodology')}>
        <p className="text-body">{t('projectMethodology')}</p>
      </Section>
    </SlidePanel>
  )
}
