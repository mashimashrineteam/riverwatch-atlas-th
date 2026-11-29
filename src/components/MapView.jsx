import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Newspaper } from 'lucide-react'
import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { isReady, popupHtml } from '../lib/geo'
import { sourceSpec, styleLayers } from '../lib/style'
import { addIcon } from '../lib/icons'
import { useI18n } from '../i18n'
import TeamCard from './TeamCard'
import { BASE_URL, protocol } from '../lib/pmtiles'

maplibregl.setWorkerUrl(workerUrl)
maplibregl.addProtocol('pmtiles', protocol.tile)

const OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
const BASEMAPS = [
  { id: 'street', tiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', maxzoom: 19, attribution: OSM },
  {
    id: 'terrain',
    tiles: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Terrain_Base/MapServer/tile/{z}/{y}/{x}',
    maxzoom: 13,
    attribution: 'Terrain &copy; Esri, USGS, NOAA',
  },
]
const TH_BOUNDS = [
  [97.3, 5.6],
  [105.7, 20.5],
]

const INTERNAL = /^(stroke-width|minzoom|clustered|point_count|point_count_abbreviated|sqrt_point_count)$/

export default function MapView({ layers, onReady, onChange, onSettled, onNews, newsOpen }) {
  const { t, tr } = useI18n()
  const box = useRef(null)
  const mapRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [basemap, setBasemap] = useState('street')
  const added = useRef(new Map())
  const filters = useRef(new Map())
  const [newsBox] = useState(() =>
    Object.assign(document.createElement('div'), { className: 'maplibregl-ctrl maplibregl-ctrl-group' }),
  )

  // Create the map once.
  useEffect(() => {
    const map = new maplibregl.Map({
      container: box.current,
      bounds: TH_BOUNDS,
      fitBoundsOptions: { padding: 20 },
      attributionControl: { compact: true }, // credits collapsed to an the i button many layers have long citations
      style: {
        version: 8,
        glyphs: `${BASE_URL}fonts/{fontstack}/{range}.pbf`,
        sources: Object.fromEntries(
          BASEMAPS.map(b => [
            b.id,
            { type: 'raster', tiles: [b.tiles], tileSize: 256, maxzoom: b.maxzoom, attribution: b.attribution },
          ]),
        ),
        layers: BASEMAPS.map((b, i) => ({
          id: `basemap:${b.id}`,
          type: 'raster',
          source: b.id,
          layout: { visibility: i ? 'none' : 'visible' },
        })),
      },
    })
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left')
    map.addControl({ onAdd: () => newsBox, onRemove: () => newsBox.remove() }, 'top-left')
    mapRef.current = map
    if (import.meta.env.DEV) window.__map = map // dev-only handle for debugging in the browser console
    onReady(map)

    map.on('load', () => {
      setLoaded(true)

      const credits = box.current.querySelector('.maplibregl-ctrl-attrib')
      credits?.classList.remove('maplibregl-compact-show')
      credits?.removeAttribute('open')
    })
    return () => {
      map.remove()
    }
  }, [newsBox, onReady])

  // ============ Basemap switching ============
  useEffect(() => {
    if (!loaded) return
    for (const b of BASEMAPS)
      mapRef.current.setLayoutProperty(`basemap:${b.id}`, 'visibility', b.id === basemap ? 'visible' : 'none')
  }, [loaded, basemap])

  useEffect(() => {
    const map = mapRef.current
    if (!loaded) return
    layers.forEach((l, i) => {
      if (!isReady(l)) return
      if (!added.current.has(l.id)) {
        const specs = styleLayers(l)
        if (l.icon) addIcon(map, l).catch(e => console.warn(`icon for ${l.id}: ${e.message}`))
        map.addSource(l.id, sourceSpec(l, tr))
        const above = layers
          .slice(i + 1)
          .map(x => added.current.get(x.id)?.[0]?.id)
          .find(Boolean)
        added.current.set(l.id, specs)
        for (const spec of specs) {
          map.addLayer(spec, above)
          if (spec.type === 'raster') continue
          map.on('mouseenter', spec.id, () => {
            map.getCanvas().style.cursor = 'pointer'
          })
          map.on('mouseleave', spec.id, () => {
            map.getCanvas().style.cursor = ''
          })
          map.on('click', spec.id, e => {
            const f = e.features[0]
            if (f.properties.point_count) return map.easeTo({ center: e.lngLat, zoom: map.getZoom() + 2 })
            const props = Object.fromEntries(Object.entries(f.properties).filter(([k]) => !INTERNAL.test(k)))
            new maplibregl.Popup({ maxWidth: '320px' }).setLngLat(e.lngLat).setHTML(popupHtml(props)).addTo(map)
          })
        }
      }
      for (const spec of added.current.get(l.id)) {
        map.setLayoutProperty(spec.id, 'visibility', l.visible ? 'visible' : 'none')
        if (spec.type === 'raster') map.setPaintProperty(spec.id, 'raster-opacity', l.opacity)
      }
      const signature = JSON.stringify([l.sample ?? 1, l.hidden ?? [], l.round ?? null])
      if (signature !== filters.current.get(l.id)) {
        filters.current.set(l.id, signature)
        const specs = styleLayers(l)
        added.current.set(l.id, specs)
        const sample = l.kind !== 'tiles' && l.sample > 1 && ['==', ['%', ['to-number', ['id']], l.sample], 0]
        for (const spec of specs) {
          if (!spec.filter) continue
          map.setFilter(spec.id, sample ? ['all', spec.filter, sample] : spec.filter)
          if (!l.timeline || spec.type !== 'circle') continue
          map.setPaintProperty(spec.id, 'circle-color', spec.paint['circle-color'])
          map.setPaintProperty(spec.id, 'circle-radius', spec.paint['circle-radius'])
          map.setLayoutProperty(spec.id, 'circle-sort-key', spec.layout['circle-sort-key'])
        }
      }
    })
  }, [loaded, layers, tr])

  const settled = useRef(false)
  useEffect(() => {
    const map = mapRef.current
    if (!loaded || settled.current || layers.some(l => l.visible && !isReady(l) && l.status !== 'error')) return
    settled.current = true

    const timer = setInterval(() => {
      if (map.areTilesLoaded()) {
        clearInterval(timer)
        onSettled?.()
      }
    }, 200)
  }, [loaded, layers, onSettled])

  const controlled = layers.filter(l => l.control)
  return (
    <div className="relative h-full w-full">
      <div ref={box} className="h-full w-full" />
      <div className="absolute right-2 top-2 z-10 flex w-44 flex-col gap-2 md:w-56">
        <div className="floating space-y-1 p-2 text-xs">
          <p className="eyebrow">{t('basemap')}</p>
          {BASEMAPS.map(b => (
            <label key={b.id} className="check-row">
              <input type="radio" name="basemap" checked={basemap === b.id} onChange={() => setBasemap(b.id)} />
              {t(b.id)}
            </label>
          ))}
          {controlled.length > 0 && <p className="eyebrow pt-1">{t('mapLayers')}</p>}
          {controlled.map(l => (
            <label key={l.id} className="check-row">
              <input
                type="checkbox"
                checked={l.visible}
                onChange={e => onChange(l.id, { visible: e.target.checked })}
              />
              {tr(l.name)}
            </label>
          ))}
        </div>
        <TeamCard />
      </div>
      {createPortal(
        <button
          type="button"
          className={newsOpen ? 'text-ink' : 'text-muted'}
          title={t('news')}
          aria-label={t('news')}
          aria-pressed={newsOpen}
          onClick={onNews}
        >
          <Newspaper className="mx-auto size-4" aria-hidden="true" />
        </button>,
        newsBox,
      )}
    </div>
  )
}
