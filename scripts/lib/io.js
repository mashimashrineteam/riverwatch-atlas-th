import { readFile } from 'node:fs/promises'
import { basename } from 'node:path'
import { fromTopo } from '../../src/lib/geo.js'

export const stem = path => basename(path).replace(/\..*$/, '')
export const mb = text => `${(text.length / 1e6).toFixed(1)} MB`

export async function readFeatures(path) {
  const j = JSON.parse(await readFile(path, 'utf8'))
  return j.type === 'Topology' ? fromTopo(j).features : j.features // Read from topo and geojson
}
