import Papa from 'papaparse'
import JSON5 from 'json5'
import { parse as parseWkt } from 'wellknown'
import { arcgisToGeoJSON } from '@terraformer/arcgis'
import { feature as topoFeature } from 'topojson-client'

const LAT = ['lat', 'latitude', 'y']
const LNG = ['lng', 'lon', 'long', 'longitude', 'x']
const GEOM = ['wkt', 'geometry', 'geom', 'the_geom', 'shape', 'location', 'coords', 'coordinates', 'position', 'point']
const TYPES = Object.fromEntries(
  ['Point', 'MultiPoint', 'LineString', 'MultiLineString', 'Polygon', 'MultiPolygon'].map(t => [t.toLowerCase(), t]),
)

// Numbers that may arrive as text ("13.75"); anything else → NaN.
const toNum = v => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN)
const DEFAULT_COLOR = '#525252' // dropped files and layers without a configured color

const findKey = (keys, names) => keys.find(k => names.includes(k.toLowerCase().trim()))
const typeOf = o => String(o?.type ?? '').toLowerCase()
const fc = features => ({ type: 'FeatureCollection', features })

// Thailand is lng 97–106, lat 5–21, so a [lat, lng] pair can be detected and swapped.
const fixPair = ([a, b, ...rest]) => {
  a = toNum(a)
  b = toNum(b)
  return a >= 5 && a <= 21 && b >= 97 && b <= 106 ? [b, a, ...rest] : [a, b, ...rest]
}
const fixCoords = c => (Array.isArray(c[0]) ? c.map(fixCoords) : fixPair(c))
const isPair = v => Array.isArray(v) && v.length >= 2 && !Array.isArray(v[0])

function toGeometry(v) {
  if (v == null) return null
  if (typeof v === 'string') {
    const s = v.trim()
    try {
      return toGeometry(s[0] === '{' || s[0] === '[' ? JSON5.parse(s) : parseWkt(s))
    } catch {
      return null
    }
    // accepts GeoJSON geometry (in any case), Esri JSON, WKT, JSON string, [lng, lat], or { lat, lng }.
  }
  if (isPair(v)) return toGeometry({ type: 'Point', coordinates: v })
  if (typeof v !== 'object') return null
  if (typeOf(v) === 'geometrycollection')
    return { type: 'GeometryCollection', geometries: (v.geometries ?? []).map(toGeometry).filter(Boolean) }
  const type = TYPES[typeOf(v)]
  if (type && Array.isArray(v.coordinates)) {
    const coordinates = fixCoords(v.coordinates)
    return type !== 'Point' || coordinates.slice(0, 2).every(Number.isFinite) ? { type, coordinates } : null
  }
  if (v.rings || v.paths || v.points) return toGeometry(arcgisToGeoJSON(v)) // Esri JSON geometry
  const keys = Object.keys(v),
    lat = findKey(keys, LAT),
    lng = findKey(keys, LNG)
  return lat && lng ? toGeometry([v[lng], v[lat]]) : null
}

function toFeature(rec) {
  if (!rec || typeof rec !== 'object' || Array.isArray(rec)) return null
  if (typeOf(rec) === 'feature') {
    const geometry = toGeometry(rec.geometry)
    return geometry && { type: 'Feature', geometry, properties: rec.properties ?? {} }
  }
  if (rec.attributes && rec.geometry) {
    // Esri JSON feature
    const geometry = toGeometry(rec.geometry)
    return geometry && { type: 'Feature', geometry, properties: rec.attributes }
  }
  if (TYPES[typeOf(rec)]) {
    const geometry = toGeometry(rec)
    return geometry && { type: 'Feature', geometry, properties: {} }
  }
  const g = findKey(Object.keys(rec), GEOM)
  const { [g]: geomValue, ...properties } = rec
  const geometry = toGeometry(g ? geomValue : rec)
  return geometry && { type: 'Feature', geometry, properties: g ? properties : rec }
}

function collect(j) {
  if (Array.isArray(j)) return j.flatMap(collect)
  if (!j || typeof j !== 'object') return []
  if (typeOf(j) === 'featurecollection' || (!j.type && Array.isArray(j.features))) return collect(j.features)
  const f = toFeature(j)
  return f ? [f] : Object.values(j).flatMap(collect)
}

// accept strict JSON, JSON5
function parseLooseJson(text) {
  const body = text.slice(Math.max(0, text.search(/[[{]/))).replace(/;\s*$/, '')
  try {
    return JSON.parse(body)
  } catch {
    /* fall through... */
  }
  try {
    return JSON5.parse(body)
  } catch (e) {
    try {
      return body
        .split(/\r?\n/)
        .filter(l => l.trim())
        .map(l => JSON5.parse(l))
    } catch {
      throw new Error(`invalid JSON (${e.message})`)
    }
  }
}

function repairRow(row, n) {
  if (row.length <= n) return row
  const merged = row.reduce((out, v) => {
    if (/^\s/.test(v) && out.length)
      out[out.length - 1] += ',' + v // unquote the comment
    else out.push(v)
    return out
  }, [])
  return merged.length === n ? merged : row
}

function parseCsv(text) {
  const [header, ...rows] = Papa.parse(text, { skipEmptyLines: true }).data
  return rows.map(r => {
    const cells = repairRow(r, header.length)
    return Object.fromEntries(header.map((h, i) => [h, cells[i]?.trim() ?? '']))
  })
}

export function fromPointsCsv(text) {
  const { data } = Papa.parse(text, { header: true, skipEmptyLines: true })
  return fc(
    data.map(({ lng, lat, ...properties }) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [+lng, +lat] },
      properties,
    })),
  )
}

export const fromTopo = topo =>
  fc(Object.values(topo.objects).flatMap(o => [topoFeature(topo, o)].flatMap(r => r.features ?? [r])))

export async function parseFile(file, opts = {}) {
  const ext = file.name.split('.').pop().toLowerCase()
  let features
  if (ext === 'zip') {
    const { default: shp } = await import('shpjs')
    features = [await shp(await file.arrayBuffer())]
      .flat()
      .filter(c => !opts.layer || opts.layer.test(c.fileName))
      .flatMap(c => c.features)
  } else if (ext === 'csv') {
    features = collect(parseCsv(await file.text()))
  } else if (['geojson', 'json', 'topojson'].includes(ext)) {
    const j = parseLooseJson(await file.text())
    features = collect(j?.type === 'Topology' ? fromTopo(j) : j)
  } else throw new Error(`unsupported file type .${ext}`)
  if (!features.length) throw new Error('no features with valid coordinates found')
  return fc(features)
}

export const newLayer = (name, extra) => ({
  id: crypto.randomUUID(),
  name,
  kind: 'vector',
  data: null,
  visible: true,
  color: DEFAULT_COLOR,
  opacity: 0.8,
  source: '',
  ...extra,
})

export const makeLayer = (name, data, extra) => newLayer(name, { data, ...extra })
// Records: loaded features, or the total from tiles/meta.json for PMTiles layers.
export const featureCount = layer => layer.data?.features.length ?? layer.count
export const isReady = l => (l.kind === 'tiles' ? l.count != null : l.kind === 'image' ? !!l.bounds : !!l.data)

// [[south, west], [north, east]] of a FeatureCollection (the bounds format used across the app).
export function bboxOf({ features }) {
  const b = [Infinity, Infinity, -Infinity, -Infinity]
  const walk = c =>
    typeof c[0] === 'number'
      ? ((b[0] = Math.min(b[0], c[0])),
        (b[1] = Math.min(b[1], c[1])),
        (b[2] = Math.max(b[2], c[0])),
        (b[3] = Math.max(b[3], c[1])))
      : c.forEach(walk)
  for (const f of features) if (f.geometry) walk(f.geometry.coordinates)
  return Number.isFinite(b[0])
    ? [
        [b[1], b[0]],
        [b[3], b[2]],
      ]
    : null
}

export const esc = v =>
  String(v != null && typeof v === 'object' ? JSON.stringify(v) : (v ?? '')).replace(
    /[&<>"]/g,
    c => `&#${c.charCodeAt(0)};`,
  )

export const URL_RE = /(https?:\/\/[^\s<]+)/g
export const linkify = text => esc(text).replace(URL_RE, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)
export const popupHtml = props =>
  `<table>${Object.entries(props ?? {})
    .map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`)
    .join('')}</table>`
