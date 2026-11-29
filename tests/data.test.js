// Checks on the published data and configuration: every layer points at a real file, every CSV is well formed,
// no personal data is published, the tour only uses real layers, and Thai and English text stay in step.
// Run with `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import Papa from 'papaparse'
import LAYERS, { GROUPS } from '../src/config/layers.config.js'
import SCENES from '../src/config/story.config.js'
import { citationText, citesOf } from '../src/lib/cite.js'

const DATA = new URL('../public/data/', import.meta.url)
const read = name => readFileSync(new URL(name, DATA), 'utf8')
const leaves = LAYERS.flatMap(l => l.sublayers ?? [l])
const families = LAYERS.filter(l => l.sublayers)
const i18n = { tr: v => (v && typeof v === 'object' ? (v.en ?? v.th) : v), lang: 'en' }

test('layer ids are unique', () => {
  const ids = [...families, ...leaves].map(l => l.id)
  assert.deepEqual(
    ids.filter((id, i) => ids.indexOf(id) !== i),
    [],
  )
})

test('every layer has a valid group, color and an existing data file', () => {
  for (const l of leaves) {
    assert.ok(GROUPS.includes(l.group), `${l.id}: unknown group ${l.group}`)
    assert.match(l.color ?? '', /^#[0-9a-f]{6}$/i, `${l.id}: color must be #rrggbb`)
    assert.ok(l.file, `${l.id}: no file`)
    assert.ok(existsSync(new URL(l.file, DATA)), `${l.id}: missing public/data/${l.file}`)
    if (/\.(webp|png)$/.test(l.file)) {
      const bounds = l.file.replace(/\.(webp|png)$/, '.json')
      assert.ok(existsSync(new URL(bounds, DATA)), `${l.id}: missing bounds file ${bounds}`)
    }
    if (l.file.endsWith('.pmtiles')) assert.ok(['fill', 'line', 'circle'].includes(l.geometry), `${l.id}: geometry`)
  }
})

test('every layer is cited, with dates in ISO format', () => {
  for (const l of [...leaves, ...families]) {
    if (!l.cite && families.some(f => f.sublayers.includes(l))) continue
    const cites = citesOf(l.cite ?? families.find(f => f.sublayers?.includes(l))?.cite)
    if (l.id === 'illegal-waste') assert.ok(cites.length > 0, 'illegal-waste must cite its news reports')
    for (const c of cites) {
      if (c.retrieved_at) assert.match(c.retrieved_at, /^\d{4}-\d{2}-\d{2}$/, `${l.id}: retrieved_at`)
      if (c.published) assert.match(c.published, /^\d{4}(-\d{2}){0,2}$/, `${l.id}: published`)
      if (c.type === 'news') assert.match(c.source_url ?? '', /^https:\/\//, `${l.id}: news needs a URL`)
    }
    const cited = cites.filter(c => citationText(c, i18n))
    if (cites.length) assert.ok(cited.length > 0 || l.id === 'illegal-waste', `${l.id}: cite has no creator or title`)
  }
})

test('every layer has a methodology in Thai and English', () => {
  for (const l of leaves) {
    const m = l.methodology
    assert.ok(m?.th && m?.en, `${l.id}: methodology needs th and en`)
  }
})

const csvFiles = readdirSync(DATA).filter(f => f.endsWith('.csv'))

test('every CSV row has the same number of columns as the header', () => {
  for (const f of csvFiles) {
    const { data, errors } = Papa.parse(read(f), { skipEmptyLines: true })
    assert.deepEqual(errors, [], `${f}: parse errors`)
    const bad = data.map((r, i) => [i + 1, r.length]).filter(([, n]) => n !== data[0].length)
    assert.deepEqual(bad, [], `${f}: rows with the wrong number of columns (line, columns)`)
  }
})

test('every point has coordinates inside the map area', () => {
  for (const f of csvFiles) {
    const { data } = Papa.parse(read(f), { header: true, skipEmptyLines: true })
    const key = names => Object.keys(data[0]).find(k => names.includes(k.toLowerCase()))
    const lat = key(['lat', 'latitude']),
      lng = key(['lng', 'lon', 'longitude'])
    if (!lat || !lng) continue
    const outside = data.filter(r => !(+r[lat] > 5 && +r[lat] < 27 && +r[lng] > 92 && +r[lng] < 110))
    assert.equal(outside.length, 0, `${f}: ${outside.length} points outside Thailand and the upstream area`)
  }
})

test('no personal data: no person-name or contact columns, no titled names in text', () => {
  const PERSONAL_COLUMN =
    /(^|_|\s)(owner|person|phone|tel|mobile|email|e-mail|id_?card|citizen|เจ้าของ|โทร|อีเมล)(_|\s|$)/i
  const TITLED_NAME = /(^|[\s,("])(นาย|นางสาว|น\.ส\.|Mr\.|Mrs\.|Ms\.)\s?[ก-๙A-Z][ก-๙a-z]+\s+[ก-๙A-Z]/
  for (const f of csvFiles) {
    const { data } = Papa.parse(read(f), { header: true, skipEmptyLines: true })
    for (const col of Object.keys(data[0])) assert.doesNotMatch(col, PERSONAL_COLUMN, `${f}: column "${col}"`)
    const hits = data.flatMap(r => Object.values(r)).filter(v => TITLED_NAME.test(v))
    assert.deepEqual(hits.slice(0, 5), [], `${f}: looks like a private person's name`)
  }
})

test('the tour only uses layers that exist', () => {
  const ids = new Set([...LAYERS, ...leaves].map(l => l.id))
  for (const [i, s] of SCENES.entries()) {
    for (const id of s.layers) assert.ok(ids.has(id), `scene ${i + 1}: unknown layer ${id}`)
    for (const id of Object.keys(s.sample ?? {})) assert.ok(s.layers.includes(id), `scene ${i + 1}: sample ${id}`)
    assert.ok(s.title.th && s.title.en && s.text.th && s.text.en, `scene ${i + 1}: needs th and en text`)
    if (s.source) assert.match(s.source.url, /^https:\/\//, `scene ${i + 1}: source URL`)
  }
})

test('Thai and English interface text have the same keys', () => {
  const src = readFileSync(new URL('../src/i18n.jsx', import.meta.url), 'utf8')
  const body = src.slice(src.indexOf('const STRINGS ='), src.indexOf('export const LANGS'))
  const STRINGS = new Function(`${body}; return STRINGS`)()
  const keys = (o, p = '') =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]))
  const th = keys(STRINGS.th),
    en = keys(STRINGS.en)
  assert.deepEqual(
    th.filter(k => !en.includes(k)),
    [],
    'keys only in Thai',
  )
  assert.deepEqual(
    en.filter(k => !th.includes(k)),
    [],
    'keys only in English',
  )
})
