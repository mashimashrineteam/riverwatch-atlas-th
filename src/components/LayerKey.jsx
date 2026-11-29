import { Circle, Grid3x3, Square, Waves } from 'lucide-react'

function keyShape(layer) {
  if (layer.kind === 'image') return 'raster'
  if (layer.kind === 'tiles') return layer.geometry
  if (/\.csv$/i.test(layer.file ?? '')) return 'circle'
  const type = layer.data?.features.find(f => f.geometry)?.geometry.type ?? ''
  return type.includes('Point') ? 'circle' : type.includes('Line') ? 'line' : 'fill'
}

const ICONS = {
  circle: { Icon: Circle, fill: true },
  line: { Icon: Waves },
  fill: { Icon: Square, fill: true, fillOpacity: 0.35 },
  raster: { Icon: Grid3x3 },
}

export default function LayerKey({ layer }) {
  if (layer.icon) {
    const Marker = layer.icon
    return (
      <span
        className="flex size-4 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: layer.color }}
        aria-hidden="true"
      >
        <Marker className="size-2.5" color="#fff" strokeWidth={3} />
      </span>
    )
  }
  const { Icon, fill, fillOpacity } = ICONS[keyShape(layer)] ?? ICONS.fill
  return (
    <Icon
      className="size-4 shrink-0"
      color={layer.color}
      fill={fill ? layer.color : 'none'}
      fillOpacity={fillOpacity}
      aria-hidden="true"
    />
  )
}
