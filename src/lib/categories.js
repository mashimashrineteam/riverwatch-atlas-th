export function categoriesOf(layer) {
  const config = layer.categories
  if (!config) return []
  const counts = new Map()
  if (layer.data)
    for (const f of layer.data.features) {
      const value = String(f.properties?.[config.field] ?? '')
      counts.set(value, (counts.get(value) ?? 0) + 1)
    }
  else {
    const known = layer.values?.[config.field]
    for (const value of config.labels ? Object.keys(config.labels) : Object.keys(known ?? {}))
      counts.set(value, known ? (known[value] ?? 0) : null)
  }
  return [...counts]
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
    .map(([value, count]) => ({ value, count, label: config.labels?.[value] ?? (value || '—') }))
}
