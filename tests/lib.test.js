// File parsing, water quality classes and subcategories. Run with `npm test`.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { esc, fromPointsCsv, parseFile, popupHtml } from '../src/lib/geo.js'
import { NO_DATA, WQI_CLASSES, defaultRound, wqiClass } from '../src/lib/wqi.js'
import { categoriesOf } from '../src/lib/categories.js'

const csvFile = (text, name = 'test.csv') => new File([text], name)

test('CSV with lat/lng columns becomes points', async () => {
  const fc = await parseFile(csvFile('name,lat,lng\nA,13.75,100.5\nB,18.79,98.98'))
  assert.equal(fc.features.length, 2)
  assert.deepEqual(fc.features[0].geometry.coordinates, [100.5, 13.75])
  assert.equal(fc.features[0].properties.name, 'A')
})

test('a [lat, lng] pair inside Thailand is swapped to [lng, lat]', async () => {
  const fc = await parseFile(csvFile('name,wkt\nA,POINT (13.75 100.5)'))
  assert.deepEqual(fc.features[0].geometry.coordinates, [100.5, 13.75])
})

test('a WKT column is read as geometry', async () => {
  const fc = await parseFile(csvFile('name,WKT\nA,"POINT (101.5131 13.9831)"'))
  assert.deepEqual(fc.features[0].geometry.coordinates, [101.5131, 13.9831])
})

test('unquoted commas followed by a space are repaired', async () => {
  const fc = await parseFile(csvFile('name,type,lat,lng\nA,E-waste, circuit boards,13.9,101.5'))
  assert.equal(fc.features[0].properties.type, 'E-waste, circuit boards')
  assert.deepEqual(fc.features[0].geometry.coordinates, [101.5, 13.9])
})

test('a file with no valid coordinates is rejected', async () => {
  await assert.rejects(parseFile(csvFile('name\nA')), /no features/)
  await assert.rejects(parseFile(csvFile('x', 'test.txt')), /unsupported/)
})

test('GeoJSON and bare records with lat/lng are accepted', async () => {
  const gj = {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [100, 14] }, properties: {} }],
  }
  assert.equal((await parseFile(csvFile(JSON.stringify(gj), 'a.geojson'))).features.length, 1)
  assert.equal((await parseFile(csvFile('[{"lat":14,"lng":100}]', 'b.json'))).features.length, 1)
})

test('points CSV keeps the other columns as properties', () => {
  const fc = fromPointsCsv('lng,lat,category\n100.1,13.2,metal')
  assert.deepEqual(fc.features[0], {
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [100.1, 13.2] },
    properties: { category: 'metal' },
  })
})

test('popups escape HTML so data cannot inject markup', () => {
  // values land in table cells and double-quoted attributes, so these four are the ones that matter
  assert.equal(esc('<b>"&'), '&#60;b&#62;&#34;&#38;')
  assert.ok(!popupHtml({ name: '<img src=x onerror=alert(1)>' }).includes('<img'))
})

test('WQI classes follow PCD thresholds', () => {
  assert.equal(wqiClass(95).name.en, 'Excellent')
  assert.equal(wqiClass(91).name.en, 'Excellent')
  assert.equal(wqiClass(90.9).name.en, 'Good')
  assert.equal(wqiClass(61).name.en, 'Fair')
  assert.equal(wqiClass(31).name.en, 'Poor')
  assert.equal(wqiClass(0).name.en, 'Very poor')
  assert.equal(wqiClass(null), NO_DATA)
  assert.equal(WQI_CLASSES.length, 5)
})

test('the timeline opens on the latest round covering at least half the stations', () => {
  const rounds = [{ stations: 500 }, { stations: 480 }, { stations: 120 }]
  assert.equal(defaultRound(rounds), 1)
  assert.equal(defaultRound([{ stations: 10 }]), 0)
})

test('subcategories count each value and sort by count', () => {
  const layer = {
    categories: { field: 'category', labels: { metal: { en: 'Metal' } } },
    data: { features: ['metal', 'waste', 'metal'].map(category => ({ properties: { category } })) },
  }
  const cats = categoriesOf(layer)
  assert.deepEqual(
    cats.map(c => [c.value, c.count]),
    [
      ['metal', 2],
      ['waste', 1],
    ],
  )
  assert.deepEqual(cats[0].label, { en: 'Metal' })
})
