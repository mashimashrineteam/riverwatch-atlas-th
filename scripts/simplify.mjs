// Merge + simplify big layers into one small file for the browser.
// Each input file is processed on its own (low memory), then merged.
//
// usage: node scripts/simplify.mjs <input dir|file> <output.topo.json|.geojson> [options]
//   --fields=a,b,c        keep only these properties
//   --rename=old:new,...  unify field names that differ between input files (applied first)
//   --file-field=NAME     store each input's file name (without extension) in this property
//   --dedupe=FIELD        drop features whose FIELD value was already seen (only for globally unique IDs)
//   --pct=5%              mapshaper simplify percentage (share of  vertices  kept)
//   --min-area=10000      drop polygon patches/holes smaller than this many m² (1 ha = 10000)
//   --layer=/GWAV_        regex (case-insensitive) picking shapefile(s) inside each .zip by path
//   --dissolve            merge touching polygons whose kept fields are all equal
import { readFile, readdir, stat, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { parseArgs } from 'node:util'
import mapshaper from 'mapshaper'
import { parseFile } from '../src/lib/geo.js'
import { toTopo } from './lib/pack.js'
import { mb, stem } from './lib/io.js'

const {
  positionals: [input, output],
  values: opt,
} = parseArgs({
  allowPositionals: true,
  options: {
    fields: { type: 'string' },
    rename: { type: 'string' },
    'file-field': { type: 'string' },
    dedupe: { type: 'string' },
    pct: { type: 'string', default: '5%' },
    'min-area': { type: 'string' },
    layer: { type: 'string' },
    dissolve: { type: 'boolean' },
  },
})
if (!input || !output) throw new Error('usage: simplify.mjs <input dir|file> <output> [options] (see header)')

const renames = (opt.rename?.split(',') ?? []).map(r => r.split(':'))
const keep = opt.fields?.split(',')
const layer = opt.layer ? new RegExp(opt.layer, 'i') : undefined
const dissolve = opt.dissolve ? `-dissolve2 ${keep ? `fields=${keep.join(',')}` : ''}` : ''
const minArea = opt['min-area']
  ? `-filter-islands min-area=${opt['min-area']} -filter-slivers min-area=${opt['min-area']}`
  : ''
const paths = (await stat(input)).isDirectory()
  ? (await readdir(input))
      .filter(f => /\.(json|geojson|csv|zip)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map(f => join(input, f))
  : [input]

const seen = new Set()
const merged = []
for (const p of paths) {
  const { features } = await parseFile(new File([await readFile(p)], basename(p)), { layer }).catch(
    e => (console.log(`${basename(p)}: skipped (${e.message})`), { features: [] }),
  )
  const fresh = features.filter(f => {
    const id = opt.dedupe && f.properties?.[opt.dedupe]
    if (id == null || id === false) return true
    if (seen.has(id)) return false
    seen.add(id)
    return true
  })
  if (!fresh.length) {
    console.log(`${basename(p)}: no features`)
    continue
  }
  for (const f of fresh) {
    const props = (f.properties ??= {})
    for (const [from, to] of renames) if (from in props && !(to in props)) props[to] = props[from]
    if (opt['file-field']) props[opt['file-field']] = stem(p)
    if (keep) f.properties = Object.fromEntries(keep.map(k => [k, props[k]]))
  }

  const out = await mapshaper.applyCommands(
    `-i in.json ${dissolve} ${minArea} -simplify ${opt.pct} keep-shapes -clean -o out.json format=geojson precision=0.00001`,
    { 'in.json': { type: 'FeatureCollection', features: fresh } },
  )
  const simplified = (JSON.parse(out['out.json']).features ?? []).filter(f => f.geometry)
  merged.push(...simplified)
  console.log(
    `${basename(p)}: ${features.length} read, ${features.length - fresh.length} duplicates, ${simplified.length} kept`,
  )
}

const text = output.endsWith('.topo.json') // TopoJSON: shared borders + quantized coords, ~half the size
  ? await toTopo(merged, stem(output))
  : JSON.stringify({ type: 'FeatureCollection', features: merged })
await writeFile(output, text)
console.log(`→ ${output} (${merged.length} features, ${mb(text)})`)
