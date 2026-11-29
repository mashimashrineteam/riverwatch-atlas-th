import { writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const mercY = lat => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))
const hexRgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16))

export async function writeOverlay({
  grid,
  w,
  h,
  bounds: [west, south, east, north],
  hex,
  alphaOf,
  output,
  meta = {},
}) {
  const yN = mercY(north),
    yS = mercY(south)
  const hm = Math.round((w * (yN - yS)) / (((east - west) * Math.PI) / 180))
  const [r, g, b] = hexRgb(hex)
  const rgba = Buffer.alloc(w * hm * 4)
  for (let j = 0; j < hm; j++) {
    const lat = (Math.atan(Math.sinh(yN - ((j + 0.5) * (yN - yS)) / hm)) * 180) / Math.PI
    const src = Math.min(h - 1, Math.floor(((north - lat) / (north - south)) * h)) * w
    for (let x = 0; x < w; x++) {
      const a = alphaOf(grid[src + x])
      if (!a) continue
      const o = (j * w + x) * 4
      rgba[o] = r
      rgba[o + 1] = g
      rgba[o + 2] = b
      rgba[o + 3] = a
    }
  }
  const image = sharp(rgba, { raw: { width: w, height: hm, channels: 4 } })
  await writeFile(
    output,
    await (/\.webp$/i.test(output) ? image.webp({ lossless: true, effort: 6 }) : image.png()).toBuffer(),
  )
  const json = {
    bounds: [
      [south, west],
      [north, east],
    ],
    ...meta,
  }
  await writeFile(output.replace(/\.(png|webp)$/i, '.json'), JSON.stringify(json))
  return { width: w, height: hm, ...json }
}
