import { mkdir, readFile, rename, rm, stat, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { bboxOf, fromPointsCsv } from '../src/lib/geo.js'
import { readFeatures } from './lib/io.js'

// ============= Configs and Constrains ==============================
const OUT_DIR = 'public/data/tiles'
const WORK_DIR = resolve('data/.tiles-work') // git-ignored (under data/), mounted into the container here
const PAGES_LIMIT = 25 * 1024 * 1024

// ============= Shared tippecanoe settings ==========================
// Zoom 4 = whole country, 14 = street level (MapLibre over-zooms beyond).
const POLYGONS = ['-Z4', '--detect-shared-borders', '--coalesce-densest-as-needed', '--extend-zooms-if-still-dropping'] // Polygons has no -z here. each tileset sets its deepest zoom to match its source detail (more zooms = many more tiles!).
const LINES = ['-Z4', '-z13', '--no-tile-size-limit', '--no-feature-limit']
const CLUSTERED_POINTS = ['-Z4', '-z13', '-r1', '--cluster-distance=40', '--cluster-maxzoom=12', '--no-tile-size-limit']

const TILESETS = [
  { name: 'rice', file: 'rice-2026-ldd', input: 'data/rice-fields.topo.json', args: [...POLYGONS, '-z11'] }, // need to simplified to 3% of points z12 made it 24.7 MiB, too close to the size limit (25 MB)
  { name: 'rivers', file: 'rivers-2013-hydrorivers', input: 'data/rivers.topo.json', args: LINES },
  { name: 'canals', file: 'canals-2026-osm', input: 'data/canals.topo.json', args: LINES },
  {
    name: 'groundwater',
    file: 'groundwater-2026-dgr',
    input: 'data/groundwater.topo.json',
    args: [...POLYGONS, '-z10'],
  }, // approx 1:250,000 DGR maps
  { name: 'aquifers', file: 'aquifers-2026-dgr', input: 'data/aquifers.topo.json', args: [...POLYGONS, '-z10'] },
  {
    name: 'mine-potential',
    file: 'mine-potential-2026-dmr',
    input: 'data/mine-potential.topo.json',
    args: [...POLYGONS, '-z12'],
  },
  {
    name: 'fish-freshwater',
    file: 'fish-freshwater-2026-ldd',
    input: 'data/fish-farms.points.csv',
    filter: { species: ['freshwater fish'] },
    args: CLUSTERED_POINTS,
  },
  {
    name: 'fish-shrimp',
    file: 'fish-shrimp-2026-ldd',
    input: 'data/fish-farms.points.csv',
    filter: { species: ['marine shrimp', 'freshwater shrimp'] },
    args: CLUSTERED_POINTS,
  },
]

//============================ Helper ================================
const load = async path =>
  path.endsWith('.csv') ? fromPointsCsv(await readFile(path, 'utf8')).features : readFeatures(path)
const matches = (filter, p) => Object.entries(filter).every(([k, allowed]) => allowed.includes(p?.[k]))
const mib = n => `${(n / 1048576).toFixed(1)} MiB`

const metaOnly = process.argv.includes('--meta-only')
const wanted = process.argv.slice(2).filter(a => !a.startsWith('--'))
await mkdir(WORK_DIR, { recursive: true })
await mkdir(OUT_DIR, { recursive: true })

const metaPath = join(OUT_DIR, 'meta.json') //{ name: { count, bounds } } so the app can show record counts and zoom to a layer without loading tiles
const meta = JSON.parse(await readFile(metaPath, 'utf8').catch(() => '{}'))
let tooBig = []

const valueCounts = features => {
  const fields = {}
  for (const { properties } of features)
    for (const [k, v] of Object.entries(properties ?? {})) {
      if (v == null || typeof v === 'object' || k === 'minzoom') continue
      const counts = (fields[k] ??= {})
      counts[v] = (counts[v] ?? 0) + 1
    }
  return Object.fromEntries(Object.entries(fields).filter(([, counts]) => Object.keys(counts).length <= 30))
}

//======================== Buld each tileste ===========================
for (const t of TILESETS.filter(t => !wanted.length || wanted.includes(t.name))) {
  let features = (await load(t.input)).filter(f => f.geometry)
  if (t.filter) features = features.filter(f => matches(t.filter, f.properties))

  if (metaOnly) {
    meta[t.file] = {
      layer: t.name,
      count: features.length,
      bounds: bboxOf({ features }),
      values: valueCounts(features),
    }
    console.log(`${t.name}: meta only`)
    continue
  }

  const ndjson = features
    .map(({ geometry, properties: { minzoom, ...properties } }) =>
      JSON.stringify({ type: 'Feature', geometry, properties, ...(minzoom ? { tippecanoe: { minzoom } } : {}) }),
    )
    .join('\n')
  await writeFile(join(WORK_DIR, `${t.name}.ndjson`), ndjson)

  const run = spawnSync(
    'docker',
    [
      'run',
      '--rm',
      '-v',
      `${WORK_DIR}:/work`,
      'riverwatch-atlas-th/tippecanoe',
      'tippecanoe',
      '-o',
      `/work/${t.file}.pmtiles`,
      '--force',
      '--quiet',
      '-l',
      t.name,
      '-P',
      ...t.args,
      `/work/${t.name}.ndjson`,
    ],
    { encoding: 'utf8' },
  )
  if (run.status !== 0) throw new Error(`tippecanoe failed for ${t.name}:\n${run.stderr || run.error}`)

  const dest = join(OUT_DIR, `${t.file}.pmtiles`)
  await rename(join(WORK_DIR, `${t.file}.pmtiles`), dest)
  await rm(join(WORK_DIR, `${t.name}.ndjson`))
  const size = (await stat(dest)).size
  if (size >= PAGES_LIMIT) tooBig.push(t.file)
  meta[t.file] = { layer: t.name, count: features.length, bounds: bboxOf({ features }), values: valueCounts(features) }
  await writeFile(metaPath, JSON.stringify(meta, null, 1))
  console.log(
    `${t.name.padEnd(16)} ${String(features.length).padStart(7)} features → ${mib(size).padStart(9)}${size >= PAGES_LIMIT ? '  ✗ over the 25 MiB Pages limit' : ''}`,
  )
}

//========================== Finish ======================================
if (metaOnly) await writeFile(metaPath, JSON.stringify(meta, null, 1))
if (tooBig.length) {
  console.error(`\nOver Cloudflare Pages' 25 MiB file limit: ${tooBig.join(', ')}`)
  process.exit(1)
}
