;(async () => {
  const api = 'https://api-iwis.pcd.go.th/mst-station-with-summary-manual-station'
  const stations = new Map()
  for (const year of [2567, 2568, 2569]) {
    for (const round of [1, 2, 3, 4]) {
      const res = await fetch(`${api}?page=1&limit=1000&round=${round}&yearStart=${year}&yearEnd=${year}`)
      const rows = res.ok ? ((await res.json())?.result?.data ?? []) : []
      for (const { mst_station: s } of rows) {
        const code = (s?.STATION_CODE || s?.STATION_NAME || '').trim()
        if (code && Number(s.LAT) && Number(s.LONG)) stations.set(code, s)
      }
      console.log(`${year} round ${round}: ${rows.length} rows (HTTP ${res.status}), ${stations.size} stations so far`)
    }
  }
  const cell = v => `"${String(v ?? '').replace(/"/g, '""')}"`
  const header = 'code,lat,lon,name,water_source,province'
  const lines = [...stations].map(([code, s]) =>
    [code, s.LAT, s.LONG, s.PLACE, s.WATER_SOURCE_NAME, s.PROVINCE_NAME].map(cell).join(','),
  )
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob(['﻿' + [header, ...lines].join('\n')], { type: 'text/csv' }))
  a.download = 'stations.csv'
  a.click()
  console.log(`Saved ${stations.size} stations`)
})()
