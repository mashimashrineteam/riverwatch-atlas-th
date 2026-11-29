import { fromFile } from 'geotiff'
import { writeOverlay } from './lib/overlay.js'

const [input, output, blockArg = '5', hex = '#7c3aed'] = process.argv.slice(2)
if (!input || !output) throw new Error('usage: raster.mjs <in.tif> <out.png> [blockSize] [hexColor]')

const k = Number(blockArg)
const img = await (await fromFile(input)).getImage()
const W = img.getWidth(),
  H = img.getHeight(),
  nodata = img.getGDALNoData()
const [west, south, east, north] = img.getBoundingBox()
const w = Math.ceil(W / k),
  h = Math.ceil(H / k)

// Sum kxk source pixels per cell, streamed in row bands.
const sum = new Float32Array(w * h)
for (let y0 = 0; y0 < H; y0 += k * 64) {
  const y1 = Math.min(H, y0 + k * 64)
  const [band] = await img.readRasters({ window: [0, y0, W, y1] })
  for (let y = y0; y < y1; y++) {
    const row = Math.floor(y / k) * w
    for (let x = 0; x < W; x++) {
      const v = band[(y - y0) * W + x]
      if (v !== nodata && v > 0) sum[row + Math.floor(x / k)] += v
    }
  }
  process.stdout.write(`\r${Math.round((y1 / H) * 100)}%`)
}

// Log color scale up to the 99.5th percentile (ignores a few extreme cells).
const sorted = sum.filter(v => v > 0).sort()
const max = sorted[Math.floor(sorted.length * 0.995)]
const out = await writeOverlay({
  grid: sum,
  w,
  h,
  bounds: [west, south, east, north],
  hex,
  output,
  alphaOf: v => (v > 0 ? Math.round(30 + 210 * Math.min(1, Math.log1p(v) / Math.log1p(max))) : 0),
  meta: { cell: `${k * 100} m`, max: Math.round(max) },
})
console.log(`\n→ ${output} (${out.width}×${out.height}px)`)
