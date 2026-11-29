import { parseFile, newLayer, fromTopo, fromPointsCsv } from './geo'
import { dataUrl, preloadPmtiles, tilesetName } from './pmtiles'

const get = async url => {
  const r = await fetch(url)
  if (!r.ok) throw new Error(`HTTP ${r.status}`)
  return r
}
export const getJson = async url => (await get(url)).json()

const fileCache = new Map()

function loadFeatures(file) {
  if (!fileCache.has(file)) {
    const p = get(dataUrl(file)).then(async r => {
      if (/\.topo\.json$/i.test(file)) return fromTopo(await r.json())
      if (/\.geojson$/i.test(file)) return r.json()
      if (/\.points\.csv$/i.test(file)) return fromPointsCsv(await r.text())
      return parseFile(new File([await r.blob()], file))
    })
    p.catch(() => fileCache.delete(file))
    fileCache.set(file, p)
  }
  return fileCache.get(file)
}

const matches = (filter, props) => Object.entries(filter).every(([k, allowed]) => allowed.includes(props?.[k]))

// tiles/meta.json (scripts/tiles.mjs): { name: { count, bounds } } for every PMTiles file, fetched once
let tilesMeta
const tileMeta = async file => (await (tilesMeta ??= getJson(dataUrl('tiles/meta.json'))))[tilesetName(file)]

const filteredCount = (meta, filter) => {
  const fields = Object.entries(filter ?? {})
  const counts = fields.length === 1 && meta.values?.[fields[0][0]]
  return counts ? fields[0][1].reduce((n, v) => n + (counts[v] ?? 0), 0) : meta.count
}

export async function loadContent({ file, kind, filter }) {
  const url = dataUrl(file)
  if (kind === 'image') return { url, bounds: (await getJson(url.replace(/\.(png|webp)$/i, '.json'))).bounds }
  if (kind === 'tiles') {
    // whole archive downloaded once, so zooming reads tiles from memory (lib/pmtiles.js)
    const [m] = await Promise.all([tileMeta(file), preloadPmtiles(dataUrl(file))])
    if (!m) throw new Error('not in tiles/meta.json (run npm run data:tiles)')
    return { count: filteredCount(m, filter), bounds: m.bounds, values: m.values, sourceLayer: m.layer }
  }
  const fc = await loadFeatures(file)
  return { data: filter ? { ...fc, features: fc.features.filter(f => matches(filter, f.properties)) } : fc }
}

const kindOf = ({ file }) => (/\.pmtiles$/i.test(file) ? 'tiles' : /\.(png|webp)$/i.test(file) ? 'image' : 'vector')
export const toStub = ({ name, ...config }) => newLayer(name, { kind: kindOf(config), ...config })
