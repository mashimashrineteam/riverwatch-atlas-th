const period = s => (/[.?!]$/.test(s) ? s : `${s}.`)

const longDate = (iso, lang) =>
  new Date(iso).toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-US', { dateStyle: 'long' })

export const citesOf = cite => [cite].flat().filter(Boolean)

const newsDate = (iso, lang) => {
  if (iso.length === 4) return lang === 'th' ? String(Number(iso) + 543) : iso
  const d = new Date(iso.length === 7 ? `${iso}-01` : iso)
  const opts =
    iso.length === 7 ? { month: 'long', timeZone: 'UTC' } : { month: 'long', day: 'numeric', timeZone: 'UTC' }
  if (lang === 'th') return d.toLocaleDateString('th-TH', { ...opts, year: 'numeric' })
  return `${iso.slice(0, 4)}, ${d.toLocaleDateString('en-US', opts)}`
}

export function citation(cite, { tr, lang }) {
  if (!cite) return []
  if (cite.citation) return [{ text: tr(cite.citation) }]
  const creator = tr(cite.creator)
  const title = tr(cite.title)
  if (!creator && !title) return []
  const url = cite.doi ? `https://doi.org/${cite.doi}` : cite.source_url
  const parts = []

  if (cite.type === 'news') {
    const outlet = tr(cite.publisher)
    const author = creator || outlet
    if (author) parts.push({ text: `${period(author)} ` })
    parts.push({ text: `(${cite.published ? newsDate(cite.published, lang) : 'n.d.'}). ` })
    if (title) parts.push({ text: `${period(title)} ` })
    if (outlet && outlet !== author) parts.push({ text: outlet, italic: true }, { text: '. ' })
    if (url) parts.push({ text: url, url })
    return parts
  }

  if (creator) parts.push({ text: `${period(creator)} ` })
  parts.push({ text: `(${cite.publication_year ?? 'n.d.'}). ` })

  if (cite.type === 'article') {
    if (title) parts.push({ text: `${period(title)} ` })
    if (cite.journal) parts.push({ text: `${cite.journal}${cite.volume ? `, ${cite.volume}` : ''}`, italic: true })
    if (cite.issue) parts.push({ text: `(${cite.issue})` })
    if (cite.pages) parts.push({ text: `, ${cite.pages}` })
    parts.push({ text: '. ' })
  } else {
    if (title) parts.push(cite.described ? { text: `[${title}]` } : { text: title, italic: true })
    if (cite.version) parts.push({ text: ` (${cite.version})` })
    parts.push({ text: cite.type === 'webpage' ? '. ' : ` [${cite.type ?? 'Data set'}]. ` })
    const publisher = tr(cite.publisher)
    if (publisher && publisher !== creator) parts.push({ text: `${period(publisher)} ` })
  }

  if (url) {
    if (cite.publication_year == null && cite.retrieved_at) {
      const when = longDate(cite.retrieved_at, lang)
      parts.push({ text: lang === 'th' ? `สืบค้นเมื่อ ${when}, จาก ` : `Retrieved ${when}, from ` })
    }
    parts.push({ text: url, url })
  }
  return parts
}

export const citationText = (cite, i18n) =>
  citation(cite, i18n)
    .map(p => p.text)
    .join('')
    .trim()

export const attribution = (cites, tr) => {
  const cite = citesOf(cites)[0]
  if (!cite) return null
  const who = tr(cite.attribution) || tr(cite.creator) || tr(cite.publisher)
  return who
    ? { who, license: cite.license, url: cite.source_url ?? (cite.doi && `https://doi.org/${cite.doi}`) }
    : null
}
