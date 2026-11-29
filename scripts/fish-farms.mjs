import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import Papa from 'papaparse'
import { parseFile } from '../src/lib/geo.js'

const [input = 'data/fish-con', output = 'data/fish-farms.points.csv'] = process.argv.slice(2)

const SPECIES = {
  ปลาน้ำจืด: 'Freshwater fish',
  กุ้งทะเล: 'Marine Shrimp',
  กุ้งน้ำจืด: 'Freshwater Shrimp',
  ปลาทะเล: 'Marine fish',
  สัตว์น้ำสวยงาม: 'Ornamental',
  ปู: 'Crab',
  หอยน้ำจืด: 'Freshwater Shellfish',
  สัตว์น้ำอื่นๆ: 'Other',
}
const OPERATION = { เลี้ยงแบบพาณิชย์: 'commercial', เลี้ยงแบบยังชีพ: 'subsistence' }

const rows = [],
  seen = new Set()

for (const f of (await readdir(input)).filter(f => f.endsWith('.json'))) {
  const { features } = await parseFile(new File([await readFile(join(input, f))], f))
  for (const {
    geometry: {
      coordinates: [lng, lat],
    },
    properties: p,
  } of features) {
    if (seen.has(p.OBJECTID)) continue
    seen.add(p.OBJECTID)
    rows.push({
      lng: +lng.toFixed(5),
      lat: +lat.toFixed(5),
      species: SPECIES[p.SPECIES_GRP] ?? p.SPECIES_GRP,
      operation: OPERATION[p.OPER_TYPE] ?? p.OPER_TYPE,
      tambon: p.ADMIN_ID3,
    })
  }
}

const csv = Papa.unparse(rows)
await writeFile(output, csv)
const count = Object.entries(rows.reduce((m, r) => ((m[r.species] = (m[r.species] ?? 0) + 1), m), {}))
console.log(`→ ${output}: ${rows.length} farms, ${(csv.length / 1e6).toFixed(1)} MB`, JSON.stringify(count))
