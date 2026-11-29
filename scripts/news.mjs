import { readFile, writeFile } from 'node:fs/promises'

const OUT = 'public/data/news.json'
const DAYS = 30
const MAX = 300
const TITLE = 160
const QUERIES = [
  '(สารหนู OR สารพิษ OR สารปนเปื้อน) แม่น้ำ',
  '(โลหะหนัก OR ตะกั่ว OR ปรอท OR แคดเมียม) น้ำ',
  '(น้ำเสียอุตสาหกรรม OR โรงงานปล่อยน้ำเสีย) แม่น้ำ',
  '(มลพิษทางน้ำ OR น้ำปนเปื้อน OR คุณภาพน้ำ) ไทย',
]
const CATEGORIES = [
  ['arsenic', /สารหนู|arsenic/i],
  ['heavy', /โลหะหนัก|ตะกั่ว|ปรอท|แคดเมียม/],
  ['industrial', /โรงงาน|อุตสาหกรรม|น้ำเสีย/],
]

const feedUrl = q =>
  `https://news.google.com/rss/search?q=${encodeURIComponent(`${q} when:${DAYS}d`)}&hl=th&gl=TH&ceid=TH:th`

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decode = s =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) =>
      e[0] !== '#'
        ? (ENTITIES[e] ?? m)
        : String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : Number(e.slice(1))),
    )
    .replace(/\s+/g, ' ')
    .trim()
const field = (xml, name) => decode(xml.match(new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`))?.[1] ?? '')

const webLink = s => {
  try {
    const u = new URL(s)
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : null
  } catch {
    return null
  }
}

const clip = s => (s.length > TITLE ? `${s.slice(0, TITLE - 1).trimEnd()}…` : s)

function toArticle(item) {
  const source = field(item, 'source').slice(0, 120)
  const raw = field(item, 'title')
  const title = clip(raw.endsWith(` - ${source}`) ? raw.slice(0, -source.length - 3) : raw)
  const link = webLink(field(item, 'link'))
  const time = Date.parse(field(item, 'pubDate'))
  if (!title || !link || Number.isNaN(time)) return null
  const category = CATEGORIES.find(([, re]) => re.test(title))?.[0] ?? 'river'
  return { title, link, source, date: new Date(time).toISOString(), category }
}

async function fetchFeed(q) {
  const r = await fetch(feedUrl(q), { signal: AbortSignal.timeout(20000) })
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return ((await r.text()).match(/<item>[\s\S]*?<\/item>/g) ?? []).map(toArticle).filter(Boolean)
}

const results = await Promise.allSettled(QUERIES.map(fetchFeed))
results.forEach((r, i) => r.status === 'rejected' && console.warn(`feed ${i + 1} failed: ${r.reason.message}`))
if (results.every(r => r.status === 'rejected')) process.exit(1)

const since = Date.now() - DAYS * 24 * 60 * 60 * 1000
const unique = new Map()
for (const a of results.flatMap(r => r.value ?? [])) {
  const key = a.title.toLowerCase()
  if (Date.parse(a.date) >= since && !unique.has(key)) unique.set(key, a)
}
const articles = [...unique.values()].sort((a, b) => b.date.localeCompare(a.date)).slice(0, MAX)

const previous = await readFile(OUT, 'utf8').then(JSON.parse, () => null)
if (previous && JSON.stringify(previous.articles) === JSON.stringify(articles)) {
  console.log(`news unchanged (${articles.length} articles)`)
} else {
  await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), articles }))
  console.log(`wrote ${OUT}: ${articles.length} articles`)
}
