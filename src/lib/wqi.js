export const WQI_CLASSES = [
  { min: 91, color: '#2563eb', name: { th: 'ดีมาก', en: 'Excellent' } },
  { min: 71, color: '#16a34a', name: { th: 'ดี', en: 'Good' } },
  { min: 61, color: '#eab308', name: { th: 'พอใช้', en: 'Fair' } },
  { min: 31, color: '#ea580c', name: { th: 'เสื่อมโทรม', en: 'Poor' } },
  { min: 0, color: '#dc2626', name: { th: 'เสื่อมโทรมมาก', en: 'Very poor' } },
]

export const NO_DATA = { min: null, color: '#a3a3a3', name: { th: 'ไม่มีข้อมูล', en: 'No data' } }

const ascending = [...WQI_CLASSES].reverse()
const measured = key => ['has', key]
export const wqiColor = key => [
  'case',
  measured(key),
  ['step', ['get', key], ascending[0].color, ...ascending.slice(1).flatMap(c => [c.min, c.color])],
  NO_DATA.color,
]
export const wqiRadius = key => ['case', measured(key), 8, 5]
export const wqiOrder = key => ['case', measured(key), 1, 0]
export const wqiClass = value => (value == null ? NO_DATA : WQI_CLASSES.find(c => value >= c.min))

export const defaultRound = rounds => {
  const most = Math.max(0, ...rounds.map(r => r.stations ?? 0))
  return rounds.findLastIndex(r => (r.stations ?? most) >= most / 2)
}

export const roundKey = layer => {
  const rounds = layer.data?.rounds ?? []
  return rounds[layer.round ?? defaultRound(rounds)]?.key
}
