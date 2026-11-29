# Getting started

**English** · [ภาษาไทย](getting-started.th.md)

## Requirements

- **Node.js 20 or newer**
- To rebuild map data will use **Docker Desktop** (see [data pipeline](data-pipeline.md)). Running the map does not need it.
- In this phase, Each file size is every important due to cloudflare pages' limitation size is now at 25 MB / file.

## Run locally

```sh
npm install
npm run dev           # dev server with hot reload at http://localhost:5173
npm run build         # production build into dist/
npm run preview       # serve dist/ locally, like production
npm run check:size    # fail if any file in dist/ is >= 25 MiB (Cloudflare Pages' limit. We won't upload any data into a database or storage)
npm run lint          # ESLint: bugs and React rules in src/
npm run format        # Prettier: format everything (npm run format:check only checks, like CI)
```

The dev and preview servers gzip responses like a production host does, so the browser's Network tab shows
realistic sizes. `.pmtiles` files are never compressed (they're read with HTTP range requests).

If the map ever shows an old version after you edit a file, save the file again or restart `npm run dev`: the dev
server's file watcher occasionally misses a change.


## How it works

- **No backend.** All map data is prebuilt into static files in `public/data/` and served as-is. No backend at all simple as is.
- **Everything preloads behind the loading screen.** Every layer, visible or not, is downloaded once when the site
  opens, so switching a layer on is instant. When loading finishes, visitors choose the guided tour or to explore on
  their own.
- **Large layers are PMTiles** (`public/data/tiles/*.pmtiles`) The vector tiles in a single file. Each archive is held
  **whole in memory**, so zooming and panning read tiles from memory instead of the network.
- **Small layers are still GeoJson** they are loaded as GeoJSON in the browser even they're csv, topojson.
- **The population raster** is a pre-reprojected WebP image.
- **News and water quality** are prebuilt JSON files too (`public/data/news.json`, `public/data/water-quality-2026-pcd.geojson`).

## Project layout

```
src/
  config/
    layers.config.js    every map layer goes here: name, group, file, color, icon, citation, methodology (most edits happen here)
    story.config.js     the guided tour: scene text, camera, which layers each scene shows
    team.config.js      team card content
  i18n.jsx              interface text in Thai and English
  App.jsx               loading, sidebar (drawer on mobile), layer state, tour controller
  components/
    MapView.jsx         MapLibre map, basemaps, popups, news button, layer sync
    LayerRow.jsx        sidebar cards (LayerRow) and cards with sublayers (FamilyRow), subcategory lists
    LayerKey.jsx        color key / icon of a layer
    SlidePanel.jsx      the slide-out large card used by the panels below
    LayerPanel.jsx      "Read more" card contains citation, facts, note, methodology
    ReferencesPanel.jsx data sources & references (The APA 7 list) with book icon
    NewsPanel.jsx       news list with search and category filter
    Story.jsx           tour card with scene legend
    Timeline.jsx        water quality timeline (bottom center of the map)
    ShowingBox.jsx      "now showing" box (bottom left of the map)
    Citation.jsx        renders one APA citation
    LoadingScreen.jsx   first-entry loading screen + tour/explore choice
    TeamCard.jsx        collapsible team card under the basemap box
  lib/
    style.js            MapLibre style layers for each app layer (fills, lines, points, clusters, icons)
    load.js             loading layer files and tiles/meta.json
    geo.js              forgiving parsers (CSV, GeoJSON, Esri JSON, shapefile zip, TopoJSON)
    pmtiles.js          PMTiles protocol + in-memory preloading
    cite.js             APA 7 citation and map credit from a layer's `cite`
    categories.js       subcategory lists and counts
    wqi.js              WQI classes, colors and default round
    icons.js            turns lucide icons into map images
    media.js            useIsMobile hook: below the md breakpoint (768px) the sidebar becomes a drawer opened from a top bar
  index.css             palette + shared Tailwind utilities (card, floating, field, btn-primary, …)
scripts/                data build scripts (Node). see data-pipeline.md for more information
public/data/            built map data (deployed)
data/                   raw downloads (git-ignored, never deployed)
docs/                   this documentation
```

Some Special Case: 
- Some CSV rows will contain unquoted commas (`E-waste, circuit boards`) which will be repaired automatically. 
- Points given as `[lat, lng]` are swapped when they fall inside Thailand. 
- Files that can't be read are reported in the browser console.
