# Data pipeline

**English** · [ภาษาไทย](data-pipeline.th.md)

Map data is built **once, on a developer's machine**, and the results in `public/data/` are committed. Visitors
and CI never run these steps (the daily news job is the one exception, see [deployment](deployment.md)).

```
data/ (raw downloads, git-ignored)  →  scripts/*.mjs  →  public/data/  (committed, deployed)
                                                       └→ tiles/*.pmtiles via tippecanoe (Docker)
```

Raw files live in `data/`, which is git-ignored because they are large (gigabytes), and some contain personal data (e.g.
factory owner names). They are not part of the repository, only get them from the sources in
[data-sources.md](data-sources.md).

## Tools

- **Node.js** runs every script.
- **Docker Desktop** runs [tippecanoe](https://github.com/felt/tippecanoe) (no Windows build) to make PMTiles.
  Build its image once:

  ```sh
  npm run data:tiles:docker     
  ```

## Rules the scripts follow

- **25 MiB per file** (Cloudflare Pages' Rule). `scripts/tiles.mjs` will fail if a tileset is bigger; CI checks `dist/`.
- **Rivers and lakes** are clipped to Thailand + 50 km (`data/boundary/thailand-50km.json`), which keeps rivers
  around mines across the border that drain into Thailand (Kok, Sai–Ruak, Len, Mekong).
- **`stroke-width`** sets line thickness. **`minzoom`** hides a feature until that zoom.
- **Generalization:** polygons drop patches below a minimum area and are simplified; TopoJSON is used for small layers.
- **`tiles/meta.json`** stores, per tileset, the record count, bounds and how many features have each value of every
  field with up to 30 different values. The app uses it for counts of filtered sublayers and subcategories.

## Updating data

1. Put new raw files in `data/…`.
2. Run the matching `npm run data:...` script (start Docker for anything that makes PMTiles).
3. Update `cite.retrieved_at` (and the other `cite` fields, `methodology` and `note` if needed) in
   `src/config/layers.config.js`.
4. Commit `public/data/` changes **in their own commit** (e.g. `data: update rice fields 2027`) — binary files grow
   the repository with every change, so update them only when the data really changed.


## Scripts

Each script reads from `data/` and writes into `public/data/` (some go through an intermediate file in `data/`).

| Script | Source (in `data/`) | Output |
|---|---|---|
| `npm run data:rice` | `rice/*.json` (Esri JSON pages) | `data/rice-fields.topo.json` → `tiles/rice-2026-ldd.pmtiles` (to zoom 11) |
| `npm run data:rivers` | `hydrosheds/HydroRIVERS_th/` | `data/rivers.topo.json` → `tiles/rivers-2013-hydrorivers.pmtiles`; 1–10 m³/s streams from zoom 8 |
| `npm run data:canals` | `osm-waterways/waterways.geojson` (HOT OSM export) | `data/canals.topo.json` → `tiles/canals-2026-osm.pmtiles`; unnamed canals from zoom 9 |
| `npm run data:lakes` | `hydrosheds/HydroLAKES_th/` | `lakes-2016-hydrolakes.topo.json`: lakes and reservoirs ≥ 1 km² |
| `npm run data:population` | `tha_pop_2025_CN_100m_R2025A_v1.tif` (WorldPop) | `population-2025-worldpop.webp` + `population-2025-worldpop.json` (bounds), people per 500 m, Web Mercator |
| `npm run data:groundwater` | `groundwater/zip/*.zip` (DGR, GWAV layer) | `data/groundwater.topo.json` → `tiles/groundwater-2026-dgr.pmtiles` (to zoom 10) |
| `npm run data:aquifers` | `groundwater/zip/*.zip` (DGR, Hydrounit layer) | `data/aquifers.topo.json` → `tiles/aquifers-2026-dgr.pmtiles` |
| `npm run data:mine-potential` | `dmr/mine_potential.geojson` (DMR) | `data/mine-potential.topo.json` → `tiles/mine-potential-2026-dmr.pmtiles`; adds `group` metal / energy / industrial |
| `npm run data:fish-farms` | `fish-con/fish_prov*.json` | `data/fish-farms.points.csv` → `tiles/fish-freshwater-2026-ldd.pmtiles`, `tiles/fish-shrimp-2026-ldd.pmtiles` (clustered) |
| `npm run data:factories` | `factory/*.csv` (DIW register) | `factories-2026-diw.points.csv`: 3,563 of 42,843 factories in chemical-related categories; **names and street addresses dropped** |
| `npm run data:water-quality` | `water-quality/*.xlsx` (PCD IWIS export) + `water-quality/stations.csv` | `water-quality-2026-pcd.geojson`: WQI per station per round; see [features](features.md#water-quality-timeline) |
| `npm run data:news` | Google News RSS (no raw file) | `news.json`; normally run by the daily GitHub Action |
| `npm run data:tiles` | the intermediate files above | all PMTiles + `tiles/meta.json`. `node scripts/tiles.mjs <name>` rebuilds one; `--meta-only` only rewrites `meta.json` (no Docker needed) |
| `npm run data:pack` | `public/data/*.topo.json` | re-packs small TopoJSON in place (drops nulls, rounds decimals, 50k coordinate grid) |

`npm run data:groundwater:download` referred to a downloader script that is no longer in the repository; the DGR
province zips came from `https://datum.dgr.go.th/mapgroundwater/files/shapefile/<province code>.zip`.
