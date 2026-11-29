import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, LoaderCircle, Search, TriangleAlert } from 'lucide-react'
import SlidePanel from './SlidePanel'
import { useI18n } from '../i18n'
import { getJson } from '../lib/load'
import { dataUrl } from '../lib/pmtiles'

const CATEGORIES = ['arsenic', 'heavy', 'industrial', 'river']
const WEEK = 7 * 24 * 60 * 60 * 1000
const isWebLink = url => /^https?:\/\//i.test(url)

export default function NewsPanel({ open, onClose }) {
  const { t, date, num } = useI18n()
  const [news, setNews] = useState(null)
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  useEffect(() => {
    if (!open || news) return
    let alive = true
    getJson(dataUrl('news.json')).then(
      d => alive && (setNews(d), setFailed(false)),
      () => alive && setFailed(true),
    )
    return () => {
      alive = false
    }
  }, [open, news])

  const articles = useMemo(() => news?.articles ?? [], [news])
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter(
      a => (!category || a.category === category) && (!q || `${a.title} ${a.source}`.toLowerCase().includes(q)),
    )
  }, [articles, query, category])
  const stats = useMemo(() => {
    const since = (news ? Date.parse(news.updated) : 0) - WEEK
    return [
      ['newsTotal', articles.length],
      ['newsSources', new Set(articles.map(a => a.source)).size],
      ['newsWeek', articles.filter(a => Date.parse(a.date) >= since).length],
    ]
  }, [articles, news])

  return (
    <SlidePanel open={open} onClose={onClose} title={t('newsTitle')}>
      {failed ? (
        <p className="subtle flex items-center gap-1.5">
          <TriangleAlert className="size-3.5" aria-hidden="true" />
          {t('failed')}
        </p>
      ) : !news ? (
        <p className="subtle flex items-center gap-1.5">
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
          {t('loading')}
        </p>
      ) : (
        <>
          <p className="subtle">{t('newsAbout').replace('{date}', date(news.updated))}</p>
          <dl className="grid grid-cols-3 gap-2">
            {stats.map(([key, n]) => (
              <div key={key} className="card flex flex-col-reverse">
                <dt className="subtle">{t(key)}</dt>
                <dd className="text-lg font-semibold">{num(n)}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-2">
            <label className="field flex items-center gap-1.5 px-2">
              <Search className="size-3.5 shrink-0 text-faint" aria-hidden="true" />
              <input
                type="search"
                className="w-full py-1.5 outline-none"
                placeholder={t('newsSearch')}
                aria-label={t('newsSearch')}
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
            <select
              className="field w-full px-1.5 py-1.5"
              aria-label={t('newsCategory')}
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="">{t('newsAll')}</option>
              {CATEGORIES.map(c => (
                <option key={c} value={c}>
                  {t(`newsCategories.${c}`)}
                </option>
              ))}
            </select>
          </div>
          {shown.length ? (
            <ul className="space-y-2">
              {shown.map(a => (
                <li key={a.link} className="card">
                  <span className="eyebrow">{t(`newsCategories.${a.category}`)}</span>
                  {isWebLink(a.link) ? (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block font-medium leading-snug hover:underline"
                    >
                      {a.title}
                      <ExternalLink className="ml-1 inline size-3 text-faint" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="font-medium leading-snug">{a.title}</p>
                  )}
                  <p className="subtle">
                    {a.source} · {date(a.date)}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="subtle">{t('newsEmpty')}</p>
          )}
        </>
      )}
    </SlidePanel>
  )
}
