<img width="1280" height="320" alt="static-baner" src="https://github.com/user-attachments/assets/7f4f4f9e-5b23-456e-a642-10f2ee113096" />

**English** · [ภาษาไทย](README.th.md)

[![License](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

# RiverWatch Atlas TH

River Watch Atlas TH (RWATH) is an open-source web map tracing where mine-sourced and industry-sourced arsenic and heavy-metal contamination can reach
people, food and water in Thailand. 

<img width="989" height="173" alt="overview-flow" src="https://github.com/user-attachments/assets/e1eb74d3-8151-4415-a2ef-f48ee8920a4c" />

Built with Vite, React, Tailwind CSS, MapLibre GL and PMTiles. Everything is served as static files with no Backends.
Thai first, with an English switch.

**[riverwatchth.org](https://riverwatchth.org/)**

- **Guided tour** of the crisis (5 scenes) or free exploration, chosen after the map has loaded
- **Layer cards** with subcategories and sublayers, color keys and map icons, and a "Read more" card with an APA 7
  citation and methodology for every layer
- **Water quality timeline**: PCD's WQI for 523 monitoring stations across 7 rounds (2567–2569)
- **News panel**: water pollution news from Google News, refreshed daily at build time
- **Data sources & references** panel listing every dataset in APA 7

```sh
npm install
npm run dev       
```

## Documentation

| Guide | For |
|---|---|
| [Getting started](docs/getting-started.md) | Run the map locally, project layout |
| [Features](docs/features.md) | Tour, water quality timeline, news, references: how they work and how to edit them |
| [Adding or editing a layer](docs/adding-a-layer.md) | `src/config/layers.config.js`: cards, sublayers, subcategories, icons, citations |
| [Data pipeline](docs/data-pipeline.md) | Rebuilding map data from raw sources (Node scripts + tippecanoe in Docker) |
| [Data sources & licenses](docs/data-sources.md) | Where every dataset comes from, under which terms, and how we cite it |
| [Deployment & CI](docs/deployment.md) | Cloudflare Pages, GitHub Actions checks, the daily news job, branches and releases |

Contributions are welcome, please see [CONTRIBUTING.md](CONTRIBUTING.md). No coding or GitHub account? Report a site or a data error through the [Google Form](https://forms.gle/8GfMscYmRyZTPmxZ8).

## Note 
This project was built under a live streaming <a href="https://www.youtube.com/live/lv6D71MVuUs?si=G8wRyoIwWV8zDozy"> "Hackathon: Building a River Toxicity Map Overnight" </a>
