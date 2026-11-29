// APA 7 citations generated from a layer's `cite`. Run with `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { attribution, citation, citationText, citesOf } from '../src/lib/cite.js'

const tr = v => (v && typeof v === 'object' ? (v.en ?? v.th) : v)
const en = { tr, lang: 'en' }
const th = { tr: v => (v && typeof v === 'object' ? (v.th ?? v.en) : v), lang: 'th' }

test('a data set without a publication year uses (n.d.) and the retrieval date', () => {
  const text = citationText(
    {
      creator: { th: 'กรมควบคุมมลพิษ', en: 'Pollution Control Department' },
      title: 'Municipal solid waste disposal sites, 2024',
      described: true,
      source_url: 'https://thaimsw.pcd.go.th/report_map.php',
      retrieved_at: '2026-11-26',
    },
    en,
  )
  assert.equal(
    text,
    'Pollution Control Department. (n.d.). [Municipal solid waste disposal sites, 2024] [Data set]. Retrieved November 26, 2026, from https://thaimsw.pcd.go.th/report_map.php',
  )
})

test('a journal article links its DOI and italicises the journal', () => {
  const parts = citation(
    {
      type: 'article',
      creator: 'Lehner, B., & Grill, G.',
      publication_year: 2013,
      title: 'Global river hydrography',
      journal: 'Hydrological Processes',
      volume: '27',
      issue: '15',
      pages: '2171–2186',
      doi: '10.1002/hyp.9740',
    },
    en,
  )
  assert.ok(parts.some(p => p.italic && p.text === 'Hydrological Processes, 27'))
  assert.equal(parts.at(-1).url, 'https://doi.org/10.1002/hyp.9740')
})

test('news: outlet stands in for a missing author and dates follow APA 7', () => {
  const base = {
    type: 'news',
    title: 'DSI raids e-waste plant',
    publisher: 'Bangkok Post',
    source_url: 'https://e.com/a',
  }
  assert.equal(
    citationText({ ...base, published: '2026-08-12' }, en),
    'Bangkok Post. (2026, August 12). DSI raids e-waste plant. https://e.com/a',
  )
  assert.match(citationText({ ...base, published: '2025-06' }, en), /\(2025, June\)/)
  assert.match(citationText({ ...base, published: '2024' }, en), /\(2024\)/)
  assert.match(citationText(base, en), /\(n\.d\.\)/)
})

test('news: a named author keeps the outlet in italics', () => {
  const parts = citation({ type: 'news', creator: 'Somchai J.', title: 'X', publisher: 'Thai PBS' }, en)
  assert.ok(parts.some(p => p.italic && p.text === 'Thai PBS'))
})

test('Thai citations use Buddhist-era years', () => {
  const c = { type: 'news', title: 'X', publisher: 'Y', published: '2026-08-08', source_url: 'https://e.com' }
  assert.match(citationText(c, th), /2569/)
  assert.match(citationText({ ...c, published: '2024' }, th), /\(2567\)/)
})

test('a hand-written citation replaces the generated one', () => {
  assert.equal(citationText({ citation: 'Custom.' }, en), 'Custom.')
})

test('a cite without creator or title produces nothing', () => {
  assert.deepEqual(citation({ retrieved_at: '2026-01-01' }, en), [])
  assert.deepEqual(citation(undefined, en), [])
})

test('citesOf accepts one cite, an array, or nothing', () => {
  assert.deepEqual(citesOf({ a: 1 }), [{ a: 1 }])
  assert.deepEqual(citesOf([{ a: 1 }, null, { b: 2 }]), [{ a: 1 }, { b: 2 }])
  assert.deepEqual(citesOf(undefined), [])
})

test('attribution uses the first cite and prefers the short credit', () => {
  const a = attribution(
    [{ attribution: 'HydroRIVERS v1.0', creator: 'WWF', license: 'X', source_url: 'https://h' }, { creator: 'B' }],
    tr,
  )
  assert.deepEqual(a, { who: 'HydroRIVERS v1.0', license: 'X', url: 'https://h' })
  assert.equal(attribution([], tr), null)
})
