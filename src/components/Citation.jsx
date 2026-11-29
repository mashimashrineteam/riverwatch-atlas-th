import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { useI18n } from '../i18n'
import { citation, citationText } from '../lib/cite'

export default function Citation({ cite, copy = false }) {
  const i18n = useI18n()
  const [copied, setCopied] = useState(false)
  const parts = citation(cite, i18n)
  if (!parts.length) return <p className="subtle">{i18n.t('noSource')}</p>
  const onCopy = async () => {
    await navigator.clipboard.writeText(citationText(cite, i18n))
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <p className="break-words text-body">
      {parts.map((p, i) =>
        p.url ? (
          <a key={i} className="link" href={p.url} target="_blank" rel="noopener noreferrer">
            {p.text}
          </a>
        ) : p.italic ? (
          <i key={i}>{p.text}</i>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
      {copy && (
        <button
          className="icon-btn ml-1 inline-flex align-middle"
          title={i18n.t(copied ? 'copied' : 'copyCitation')}
          aria-label={i18n.t(copied ? 'copied' : 'copyCitation')}
          onClick={onCopy}
        >
          {copied ? (
            <Check className="size-3.5" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
        </button>
      )}
    </p>
  )
}
