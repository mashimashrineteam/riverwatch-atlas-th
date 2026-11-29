import { readdir, stat, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { parseArgs } from 'node:util'
import { toTopo, QUANTIZATION } from './lib/pack.js'
import { mb, readFeatures, stem } from './lib/io.js'

const { positionals, values: opt } = parseArgs({
  allowPositionals: true,
  options: { out: { type: 'string' }, quantization: { type: 'string', default: String(QUANTIZATION) } },
})
const files = positionals.length
  ? positionals
  : (await readdir('public/data')).filter(f => f.endsWith('.topo.json')).map(f => join('public/data', f))

for (const file of files) {
  const before = (await stat(file)).size
  const out = await toTopo(await readFeatures(file), stem(file), opt.quantization)
  const name = basename(file).replace(/\.geojson$/, '.topo.json')
  await writeFile(opt.out ? join(opt.out, name) : join(file, '..', name), out)
  console.log(`${basename(file)}: ${(before / 1e6).toFixed(1)} → ${mb(out)}`)
}
