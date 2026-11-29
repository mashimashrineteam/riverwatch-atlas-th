import mapshaper from 'mapshaper'

export const QUANTIZATION = 50000

export function cleanProps(props) {
  const out = {}
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === '' || (k === 'minzoom' && v === 0)) continue // drop null and min zoom = 0
    out[k] = typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 100) / 100 : v // truncate to .2 decial (reduce size)
  }
  return out
}

export async function toTopo(features, name, quantization = QUANTIZATION) {
  const kept = features.filter(f => f.geometry) // Features left without geometry (e.g. by -clip) are dropped.
  for (const f of kept) f.properties = cleanProps(f.properties)
  const out = await mapshaper.applyCommands(
    `-i in.json name=${name} -o out.json format=topojson quantization=${quantization}`,
    { 'in.json': { type: 'FeatureCollection', features: kept } },
  )
  return out['out.json']
}
