# Adding or editing a layer

**English** · [ภาษาไทย](adding-a-layer.th.md)

Every layer is one entry in [`src/config/layers.config.js`](../src/config/layers.config.js). Layers are drawn bottom to the top in the
order they appear. the sidebar groups them by `group`.

```js
{
  id: 'landfills',
  icon: Trash2,
  categories: { field: 'Disposal Process' },
  name: { th: 'สถานที่กำจัดขยะ', en: 'Waste disposal sites (PCD 2024)' },
  group: 'sources',
  file: 'landfills-2024-pcd.csv',
  color: '#7c2d12',
  visible: false,
  note: 'สถานที่กำจัดขยะ 1 ใน 3 ของประเทศ...',
  cite: {
    creator: { th: 'กรมควบคุมมลพิษ', en: 'Pollution Control Department' },
    title: { th: 'ข้อมูลสถานที่กำจัดขยะมูลฝอย ปี 2567', en: 'Municipal solid waste disposal sites, 2024' },
    described: true,
    source_url: 'https://thaimsw.pcd.go.th/report_map.php',
    retrieved_at: '2026-11-26',
  },
  methodology: { th: '...', en: '...' },
},
```

## Features and Options

| Key | Meaning |
|---|---|
| `id` | Stable id, unique. Used by the tour (`story.config.js`) and the map. Don't rename without updating the tour |
| `name` | Card title. Text, or `{ th, en }` |
| `group` | Sidebar section: `sources`, `transport`, `monitoring`, `exposure`, `population` (order set by `GROUPS`) |
| `file` | File in `public/data/`: `tiles/*.pmtiles`, `.csv`, `.topo.json`, `.geojson`, or a `.webp`/`.png` raster with a `.json` bounds file |
| `geometry` | PMTiles only: `fill`, `line` or `circle` |
| `color` | Fill/line/point color, and the card tint when the layer is on (use `#rrggbb`) |
| `icon` | Point layers: a [lucide](https://lucide.dev/icons) icon imported at the top of the file. Shown inside the dots from zoom 7 and as the card key |
| `note` | Layer Description, Mostly explain why it's important. URLs become links; line breaks kept. Text or `{ th, en }` |
| `cite` | Citation metadata, see [Citations](#citations) below |
| `methodology` | What we did to the data (clip, filter, simplify, join…). Text or `{ th, en }` |
| `visible` | `false` = switched off at start (it still preloads behind the loading screen) |
| `filter` | `{ property: [allowed values] }` show only matching features, several layers can share one file |
| `categories` | `{ field, labels? }` adds a **หมวดย่อย** list to the card: one checkbox per value of `field`. `labels` gives `{ value: { th, en } }` names; for PMTiles the listed values must be in `labels` |
| `cluster` | PMTiles points built with clustering: draw count circles |
| `weight` | Line width when features have no `stroke-width` |
| `control` | `true` = toggled from the map's top-right panel instead of a sidebar card |
| `timeline` | Only for the water quality layer: colors points by WQI and shows the timeline |

## Add a small point layer (CSV)

1. Put the CSV in `public/data/` with `lat` and `lng` (or `latitude`/`longitude`) columns. Use a plain file name with
   "no spaces".
2. Add an entry to `layers.config.js` with `id`, `file`, `name`, `group`, `color`, `icon`, `cite`, `methodology`.
3. `npm run dev` and check the card, the "Read more" card and popups.

**Never put personal data in `public/`** everything there is deployed. Drop names of private individuals, address and companies name before
publishing (see how `scripts/factories.mjs` does it).

## Add a large layer (PMTiles)

Large layers (more than ~10,000 features or more than a few MB) should become PMTiles 
- add the source to `TILESETS` in [`scripts/tiles.mjs`](../scripts/tiles.mjs), then build it (see [data pipeline](data-pipeline.md)) and point the config entry at `tiles/<name>.pmtiles` with a `geometry`.
- `tiles/meta.json` stores each tileset's record count, bounds and value counts, which give filtered sublayers and
  subcategories their counts.

## Sublayers (one card, several layers)

Layers that belong together (same source, or two views of one topic) can share one card. Wrap them in an entry with
`sublayers`; each sublayer is a normal layer entry with its own `id`, `file`, `color`, `cite`, etc.

```js
{
  id: 'fish-farms',
  name: { th: 'ฟาร์มประมง', en: 'Aquaculture farms' },
  sublayers: [
    { id: 'fish-freshwater', name: { … }, file: 'tiles/fish-freshwater-2026-ldd.pmtiles', … },
    { id: 'fish-shrimp', name: { … }, file: 'tiles/fish-shrimp-2026-ldd.pmtiles', … },
  ],
},
```

The card's header checkbox switches all sublayers; the sublayers are listed in the card's **หมวดย่อย** fold-out with
their own checkboxes. "Read more" shows every sublayer's citation and methodology.

## Citations

We follow "APA 7" for the reference list and show a short **data attribution** on the map (the ⓘ button). Each
layer's `cite` uses these fields:

| Field | Example | Notes |
|---|---|---|
| `creator` | `{ th: 'กรมทรัพยากรธรณี', en: 'Department of Mineral Resources' }` | author or agency |
| `title` | `'Thailand constrained population 2025, 100 m'` | the official dataset title |
| `described` | `true` | the title is our own description, not an official one; APA shows it in `[brackets]` |
| `publication_year` | `2024` | **the year the provider published it**, not the year we downloaded it |
| `version` | `'R2025A v1'` | |
| `publisher` | | only if different from `creator` |
| `source_url` | official download or landing page | |
| `retrieved_at` | `'2026-11-27'` | the date **we** downloaded it |
| `license` | `'CC BY 4.0'` | shown in the card and the map credit |
| `type` | `'article'`, `'webpage'`, `'news'` | default is a data set |
| `published` | `'2026-08-12'` | for `type: 'news'`: the article's date; `publisher` is the outlet (shown in italics) |
| `journal`, `volume`, `issue`, `pages`, `doi` | | for journal articles: cite the original article, not a site that shows it |
| `attribution` | `'HydroRIVERS v1.0 (Lehner & Grill, 2013)'` | optional shorter credit for the map |
| `citation` | | optional: a hand-written APA citation that replaces the generated one |

A layer built from several sources (e.g. a list compiled from news reports) can set `cite` to an **array** of these
objects; each one becomes its own reference.

When `publication_year` is unknown the citation shows `(n.d.)` and a "Retrieved … from URL" date, as APA recommends.
**Don't guess** years, titles or licenses; leave them out until they're confirmed.

## Interface text
Buttons, labels and group names are in [`src/i18n.jsx`](../src/i18n.jsx) (`th` and `en`).
