# Features

**English** · [ภาษาไทย](features.th.md)
This Website contains 5 features as below

## Loading screen and guided tour

Every layer downloads behind the loading screen (about 70 MB on the first visit). When loading finishes, the screen
asks visitors if they want to **take the tour** or **explore on their own**. The "moive slate" button in the sidebar header replays the tour.

The tour is defined in [`src/config/story.config.js`](../src/config/story.config.js). Each scene is...

```js
{
  title: { th: 'เหมืองแร่ต้นน้ำ', en: 'Mines upstream' },
  text: { th: '...', en: '...' },
  camera: { bounds: [[west, south], [east, north]] },
  layers: ['rivers', 'mines', 'monitoring'],
  sample: { factories: 4 },
}
```

- `layers` are layer `id`s from `layers.config.js`. only these layer are shown during the scene.
- `camera` flies the map to the bounds. A scene without `camera` keeps the previous scene's view.
- `sample: { id: n }` shows only every n-th point of a dense point layer, so the scene shows the spread without
  covering the map. The scene card marks those layers "(แสดงบางส่วน)".
- The scene card lists the scene's layers with their color keys as a legend.
- Back/next, the dots, the arrow keys and Esc (skip) control it. When the tour ends, layers return to how they were.

## Layer cards

- Click anywhere on a card (or its checkbox) to switch the layer. Switched-on cards are tinted in the layer color.
- **หมวดย่อย** (subcategories) folds out a list of the layer's types (ex.factory categories) or its sublayers
  (e.g. freshwater fish / shrimp farms), each with its own checkbox and count.
- **อ่านต่อ** (Read more) opens the large card: APA 7 citation (with a copy button), retrieved date, record count,
  license, the layer's note and its methodology.
- The **กำลังแสดง** (now showing) box at the bottom left lists every layer on the map.
- Point layers show an icon inside their dots from zoom 7; where icons would overlap, some are skipped.

## Dropping your own files on the map

You can simply drag files onto the page to view them as a temporary layer (won't be saved):

| File | Format |
|---|---|
| `.csv` pins | columns `lat`/`latitude` + `lng`/`lon`/`longitude`, any other columns |
| `.csv` shapes | a `wkt`/`geometry` column with WKT (`POLYGON((lng lat, ...))`) |
| `.zip` | zipped shapefile (`.shp .dbf .prj`); reprojected to WGS84 via `.prj` |
| `.geojson` / `.json` / `.topojson` | GeoJSON (any case), TopoJSON, Esri JSON, bare geometries, arrays of records with `lat`/`lng`, JSON5, NDJSON |

## Water quality timeline

- The timeline at the bottom of the map shows the **Water Quality Index (WQI)** of PCD's manual monitoring stations,
about 12 rounds a year from 2567 to 2569. Drag the slider, click a date, or press play to play through the rounds. 
- Stations are colored by PCD's five WQI classes. 
- Stations without a measurement in that round are small gray dots.
- Clicking a station shows its WQI in every round. 
- The timeline opens on the latest round that covers at least half of the stations, and closes (X) by switching the layer off.

To refresh the data:

1. Export the surface water quality data (manual stations) from [IWIS](https://iwis.pcd.go.th) as Excel and put
   the files in `data/water-quality/`.
2. If stations changed, get their coordinates: open iwis.pcd.go.th in a browser, paste
   [`scripts/iwis-stations.browser.js`](../scripts/iwis-stations.browser.js) into the developer console, and save the
   downloaded `stations.csv` into `data/water-quality/`. Copy the script from your editor, not from a terminal.
3. `npm run data:water-quality` writes `public/data/water-quality-2026-pcd.geojson` and lists stations still missing
   coordinates. Missing ones can be added by hand to `stations.csv` (`code,lat,lon,name`).

Station codes are matched case-insensitively. When a code exists in both the Chiang Rai monitoring file and PCD's list
on different rivers (e.g. `SA01`), the script keeps PCD's.

## News

- The "newspaper" button under the zoom buttons opens water pollution news from Google News (last 30 days, four Thai searches,
sorted by date, with search and a category filter). 
- The browser never calls but a GitHub Action will runs `npm run data:news` every day at 06:00 Thai time, which writes `public/data/news.json` and commits it only when the news changed (see [deployment](deployment.md)). Only `http(s)` links are kept and titles are capped at 160 characters.

## Data sources & references

- The "Book" button in the sidebar header opens the full reference list (APA 7, alphabetical, duplicates merged), the layers
that still have no source, and the project-wide methodology. 
- Short credits for the layers on the map are in the i
button at the bottom right of the map. See [adding a layer](adding-a-layer.md#citations) for the citation fields.

## Team card

- The collapsible card under the basemap box reads [`src/config/team.config.js`](../src/config/team.config.js): `about`, `members`
(name, role, affiliation, link), `contact` and `repo`.
