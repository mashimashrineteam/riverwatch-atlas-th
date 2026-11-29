import { esc } from './geo'
import { attribution as creditOf } from './cite'
import { dataUrl, tilesetName } from './pmtiles'
import { roundKey, wqiColor, wqiOrder, wqiRadius } from './wqi'
import { HALO, iconId } from './icons'

const ICON_MINZOOM = 7
const iconRadius = ['interpolate', ['linear'], ['zoom'], 5, 4, ICON_MINZOOM, 6, 9, 10]
const shade = hex =>
  /^#[0-9a-f]{6}$/i.test(hex)
    ? `#${hex
        .slice(1)
        .match(/../g)
        .map(h =>
          Math.round(parseInt(h, 16) * 0.5)
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')}`
    : HALO
const iconSize = ['interpolate', ['linear'], ['zoom'], ICON_MINZOOM, 0.6, 9, 1]

// ── Style expressions shared by every layer ────────────────────────────────────────────────
const widthExpr = weight => ['coalesce', ['get', 'stroke-width'], weight ?? 3] // simplestyle stroke-width, else layer weight
const filterExpr = filter =>
  filter && ['all', ...Object.entries(filter).map(([k, v]) => ['in', ['get', k], ['literal', v]])]
const hiddenExpr = l =>
  l.categories && l.hidden?.length && ['!', ['in', ['to-string', ['get', l.categories.field]], ['literal', l.hidden]]]
const geomIs = type => ['==', ['geometry-type'], type] // Multi* report their single type

// MapLibre style layers for one app layer, bottom → top. Ids are prefixed with the app layer id.
export function styleLayers(l) {
  const id = s => `${l.id}:${s}`
  const src = {
    source: l.id,
    ...(l.kind === 'tiles' ? { 'source-layer': l.sourceLayer ?? tilesetName(l.file) } : {}),
  }
  const { color } = l
  const only = (geomFilter, extra) => ({
    filter: ['all', ...[geomFilter, filterExpr(l.filter), hiddenExpr(l), extra].filter(Boolean)],
  })
  const icon = extra =>
    l.icon && !l.timeline
      ? [
          {
            id: id('icon'),
            type: 'symbol',
            ...src,
            minzoom: ICON_MINZOOM,
            ...only(geomIs('Point'), extra),
            layout: {
              'icon-image': iconId(l),
              'icon-size': iconSize,
              'icon-padding': 0,
            },
          },
        ]
      : []
  const wants = g => (l.kind === 'tiles' ? l.geometry === g : true) // GeoJSON may mix geometry types

  if (l.kind === 'image')
    return [
      {
        id: id('image'),
        type: 'raster',
        source: l.id,
        paint: { 'raster-opacity': l.opacity, 'raster-fade-duration': 0 },
      },
    ]
  return [
    ...(wants('fill')
      ? [
          {
            id: id('fill'),
            type: 'fill',
            ...src,
            ...only(geomIs('Polygon')),
            paint: { 'fill-color': color, 'fill-opacity': 0.35 },
          },
          {
            id: id('outline'),
            type: 'line',
            ...src,
            ...only(geomIs('Polygon')),
            paint: { 'line-color': color, 'line-width': 0.75 },
          },
        ]
      : []),
    ...(wants('line')
      ? [
          {
            id: id('line'),
            type: 'line',
            ...src,
            ...only(geomIs('LineString')),
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: { 'line-color': color, 'line-width': widthExpr(l.weight) },
          },
        ]
      : []),
    ...(wants('circle')
      ? l.cluster
        ? [
            // tippecanoe clusters carry point_count / point_count_abbreviated; single points don't
            {
              id: id('cluster'),
              type: 'circle',
              ...src,
              ...only(geomIs('Point'), ['has', 'point_count']),
              paint: {
                'circle-color': color,
                'circle-opacity': 0.9,
                'circle-stroke-color': HALO,
                'circle-stroke-width': 2,
                'circle-radius': [
                  'interpolate',
                  ['linear'],
                  ['get', 'point_count'],
                  2,
                  10,
                  100,
                  14,
                  1000,
                  19,
                  10000,
                  24,
                ],
              },
            },
            {
              id: id('count'),
              type: 'symbol',
              ...src,
              ...only(geomIs('Point'), ['has', 'point_count']),
              layout: {
                'text-field': ['get', 'point_count_abbreviated'],
                'text-font': ['Noto Sans Regular'],
                'text-size': 11,
                'text-allow-overlap': true,
              },
              paint: { 'text-color': HALO },
            },
            {
              id: id('point'),
              type: 'circle',
              ...src,
              ...only(geomIs('Point'), ['!', ['has', 'point_count']]),
              paint: {
                'circle-color': color,
                'circle-radius': l.icon ? iconRadius : 4,
                'circle-stroke-color': l.icon ? shade(color) : HALO,
                'circle-stroke-width': 1,
                'circle-opacity': 0.9,
              },
            },
            ...icon(['!', ['has', 'point_count']]),
          ]
        : [
            {
              id: id('point'),
              type: 'circle',
              ...src,
              ...only(geomIs('Point')),
              ...(l.timeline ? { layout: { 'circle-sort-key': wqiOrder(roundKey(l) ?? '') } } : {}),
              paint: {
                'circle-color': l.timeline ? wqiColor(roundKey(l) ?? '') : color,
                'circle-radius': l.timeline ? wqiRadius(roundKey(l) ?? '') : l.icon ? iconRadius : 6,
                'circle-stroke-color': l.icon && !l.timeline ? shade(color) : HALO,
                'circle-stroke-width': 1,
                'circle-opacity': 0.9,
              },
            },
            ...icon(),
          ]
      : []),
  ]
}

export function sourceSpec(l, tr) {
  const credit = creditOf(l.cite, tr)
  const text = credit && esc(credit.license ? `${credit.who} · ${credit.license}` : credit.who)
  const attribution = credit?.url
    ? `<a href="${esc(credit.url)}" target="_blank" rel="noopener">${text}</a>`
    : text || undefined
  if (l.kind === 'tiles') return { type: 'vector', url: `pmtiles://${dataUrl(l.file)}`, attribution }
  if (l.kind === 'image') {
    const [[s, w], [n, e]] = l.bounds
    return {
      type: 'image',
      url: l.url,
      coordinates: [
        [w, n],
        [e, n],
        [e, s],
        [w, s],
      ],
    }
  }
  return { type: 'geojson', data: l.data, attribution, generateId: true }
}
