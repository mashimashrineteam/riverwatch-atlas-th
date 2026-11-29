import { PMTiles, Protocol } from 'pmtiles'

// One absolute URL builder for everything under public/data: the PMTiles protocol matches archives by exact URL,
// so the loader (App) and the map style (MapView) must produce identical strings.
const BASE = new URL(import.meta.env.BASE_URL, location.href).href
export const dataUrl = file => `${BASE}data/${file.split('/').map(encodeURIComponent).join('/')}`
export const BASE_URL = BASE
export const tilesetName = file =>
  file
    .split('/')
    .pop()
    .replace(/\.pmtiles$/, '')

// Shared MapLibre protocol for pmtiles:// URLs (registered once in MapView).
export const protocol = new Protocol()

// Whole archive held in memory: after one download, every zoom/pan reads tiles from memory instead of
// making a new HTTP range request per tile, which is what made zooming feel slow.
class MemorySource {
  constructor(key, buffer) {
    this.key = key
    this.buffer = buffer
  }
  getKey() {
    return this.key
  }
  async getBytes(offset, length) {
    return { data: this.buffer.slice(offset, offset + length) }
  }
}

const loading = new Map() // url → Promise, so two layers sharing a file download it once
export function preloadPmtiles(url) {
  if (!loading.has(url)) {
    const p = fetch(url).then(async r => {
      if (!r.ok) throw new Error(`HTTP ${r.status}`)
      protocol.add(new PMTiles(new MemorySource(url, await r.arrayBuffer())))
    })
    p.catch(() => loading.delete(url)) // allow a retry
    loading.set(url, p)
  }
  return loading.get(url)
}
