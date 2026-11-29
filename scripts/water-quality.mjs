import readXlsxFile from 'read-excel-file/node'
import Papa from 'papaparse'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'

const DIR = 'data/water-quality'
const OUT = 'public/data/water-quality-2026-pcd.geojson'
const LOCATIONS = [
  { file: 'public/data/river-monitoring-2026-aicare.csv', code: 'รหัส', name: 'สถานที่', river: 'แม่น้ำ' },
  { file: `${DIR}/stations.csv`, code: 'code', name: 'name', river: 'river' },
]

const csv = file =>
  Papa.parse(readFileSync(file, 'utf8').replace(/^﻿/, ''), { header: true, skipEmptyLines: true }).data
const coord = row => {
  const lat = Number(row.lat ?? row.Latitude ?? row.latitude)
  const lon = Number(row.lon ?? row.lng ?? row.Longitude ?? row.longitude)
  return Number.isFinite(lat) && Number.isFinite(lon) && lat && lon ? [lon, lat] : null
}
const places = new Map()
for (const { file, code, name, river } of LOCATIONS) {
  if (!existsSync(file)) continue
  for (const row of csv(file)) {
    const at = coord(row)
    if (row[code] && at)
      places.set(row[code].trim().toUpperCase(), { at, name: row[name]?.trim(), river: row[river]?.trim() })
  }
}

const rows = []
for (const f of readdirSync(DIR).filter(f => /\.xlsx$/i.test(f))) {
  const out = await readXlsxFile(`${DIR}/${f}`)
  const [head, ...body] = Array.isArray(out[0]) ? out : out[0].data
  rows.push(...body.map(r => Object.fromEntries(head.map((k, i) => [k, r[i]]))))
}

const num = v => {
  const n = Number(String(v ?? '').trim())
  return String(v ?? '').trim() !== '' && Number.isFinite(n) ? n : null
}
const roundOf = r => `${r.Year}/${r['ครั้งที่ (Round)']}`
const months = new Map()
for (const r of rows) {
  const k = roundOf(r)
  const m = months.get(k) ?? {}
  m[r.Month] = (m[r.Month] ?? 0) + 1
  months.set(k, m)
}
const rounds = [...months.keys()]
  .sort((a, b) => {
    const [ya, ra] = a.split('/').map(Number)
    const [yb, rb] = b.split('/').map(Number)
    return ya - yb || ra - rb
  })
  .map(k => {
    const [year, round] = k.split('/').map(Number)
    const month = Number(Object.entries(months.get(k)).sort((a, b) => b[1] - a[1])[0][0])
    return { key: `WQI ${k}`, year, round, month }
  })

const stations = new Map()
for (const r of rows) {
  const code = String(r.Station ?? '').trim()
  const wqi = num(r.WQI)
  if (!code || wqi == null) continue
  const s = stations.get(code) ?? { river: r['แม่น้ำ (River Name)'], basin: r['Basin Name'], values: {} }
  s.values[`WQI ${roundOf(r)}`] = Math.round(wqi)
  stations.set(code, s)
}

const missing = []
const conflicts = []
const features = []
for (const [code, s] of stations) {
  const place = places.get(code.toUpperCase())
  if (place?.river && s.river && !place.river.includes(s.river)) {
    conflicts.push(`${code} (${s.river} ≠ ${place.river})`)
    continue
  }
  if (!place) {
    missing.push(code)
    continue
  }
  features.push({
    type: 'Feature',
    geometry: { type: 'Point', coordinates: place.at.map(v => Math.round(v * 1e5) / 1e5) },
    properties: { สถานี: code, แม่น้ำ: s.river, ...(place.name ? { สถานที่: place.name } : {}), ลุ่มน้ำ: s.basin, ...s.values },
  })
}

for (const r of rounds) r.stations = features.filter(f => f.properties[r.key] != null).length
await writeFile(OUT, JSON.stringify({ type: 'FeatureCollection', rounds, features }))
console.log(`${rows.length} measurements, ${stations.size} stations, ${rounds.length} rounds`)
console.log(`wrote ${OUT}: ${features.length} stations with coordinates`)
if (conflicts.length) console.warn(`skipped, same code on a different river: ${conflicts.join(', ')}`)
if (missing.length)
  console.warn(`${missing.length} stations have no coordinates; add them to ${DIR}/stations.csv (code,lat,lon,name)`)
