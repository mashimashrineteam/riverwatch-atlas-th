import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import Papa from 'papaparse'

const [input = 'data/factory', output = 'public/data/factories-2026-diw.points.csv'] = process.argv.slice(2)
const CATEGORIES = [
  { key: 'waste', types: ['101', '105', '106'], words: /กากอุตสาหกรรม|ฝังกลบ|คัดแยกวัสดุที่ไม่ใช้แล้ว|วัสดุที่ไม่ใช้แล้ว|ที่ใช้แล้ว/ },
  {
    key: 'metal',
    types: ['59', '60'],
    words: /ชุบโลหะ|ชุบ(สังกะสี|โครเมียม|นิกเกิล|ทอง|เงิน|ซิงค์)|หลอม|ถลุง|ตะกั่ว|(ผลิต|ประกอบ|อัด)แบตเตอรี่|แบตเตอรี่เก่า/,
    not: /อุปกรณ์ที่ใช้ในการชุบ|กล่องแบตเตอรี่|ซ่อมแซมสภาพรถ/,
  },
  {
    key: 'chemical',
    types: ['42', '43', '45'],
    words: /กำจัดศัตรูพืช|ยาฆ่าแมลง|วัตถุอันตราย|ทินเนอร์/,
    not: /^(?!.*เคมี).*(ปุ๋ยหมัก|ปุ๋ยอินทรีย์|ชีวภาพ)/,
  },
  { key: 'textile', types: ['30'], words: /ฟอกย้อม|ย้อม|ฟอกหนัง/ },
  { key: 'electronics', types: [], words: /แผงวงจร|วงจรพิมพ์|เซมิคอนดักเตอร์|semiconductor|PCB/i },
  { key: 'petroleum', types: ['49'], words: /ถ่านหิน/ },
  { key: 'pulp', types: [], words: /เยื่อกระดาษ|เยื่อฟอก/, not: /ไม่มีการผลิตเยื่อ/ },
]
const typeOf = reg => (String(reg).match(/\d-(\d+)(?:\(\d+\))?/) ?? [])[1] ?? ''
const categoryOf = (type, activity) =>
  CATEGORIES.find(c => !c.not?.test(activity) && (c.types.includes(type) || c.words.test(activity)))?.key

const rows = []
for (const f of (await readdir(input)).filter(f => f.endsWith('.csv'))) {
  const { data } = Papa.parse((await readFile(join(input, f), 'utf8')).replace(/^﻿/, ''), {
    header: true,
    skipEmptyLines: true,
  })
  for (const r of data) {
    const lat = +r.LAT,
      lng = +r.LNG
    if (!(lat > 5 && lat < 21 && lng > 97 && lng < 106)) continue
    const type = typeOf(r.DISPFACREG),
      activity = String(r.OBJECT ?? '').trim()
    const category = categoryOf(type, activity)
    if (!category) continue
    rows.push({
      lng: +lng.toFixed(5),
      lat: +lat.toFixed(5),
      category,
      activity,
      diw_type: type,
      status: r.STATUS,
      tambon: r.FTUMNAME,
      amphoe: r.FAMPNAME,
      province: r.FPROVNAME,
      updated: String(r.Last_update ?? '').slice(0, 10),
    })
  }
}
const csv = Papa.unparse(rows)
await writeFile(output, csv)
const count = rows.reduce((m, r) => ((m[r.category] = (m[r.category] ?? 0) + 1), m), {})
console.log(
  `${output}: ${rows.length} factories, ${(Buffer.byteLength(csv) / 1e6).toFixed(2)} MB`,
  JSON.stringify(count),
)
