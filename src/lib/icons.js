import { createElement } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'

export const HALO = '#fff'

const SIZE = 14
const RATIO = 2

export const iconId = layer => `${layer.id}:icon`

function svgOf(Icon) {
  const box = document.createElement('div')
  const root = createRoot(box)
  flushSync(() => root.render(createElement(Icon, { size: SIZE * RATIO, color: HALO, strokeWidth: 2.5 })))
  const svg = box.innerHTML
  root.unmount()
  return svg
}

const imageOf = svg =>
  new Promise((resolve, reject) => {
    const image = new Image(SIZE * RATIO, SIZE * RATIO)
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  })

export async function addIcon(map, layer) {
  const id = iconId(layer)
  if (map.hasImage(id)) return
  await new Promise(resolve => setTimeout(resolve))
  const image = await imageOf(svgOf(layer.icon))
  if (!map.hasImage(id)) map.addImage(id, image, { pixelRatio: RATIO })
}
