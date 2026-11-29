<img width="1280" height="320" alt="static-baner" src="https://github.com/user-attachments/assets/7f4f4f9e-5b23-456e-a642-10f2ee113096" />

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
| [Adding or editing a layer](docs/adding-a-layer.md) | `src/layers.config.js`: cards, sublayers, subcategories, icons, citations |
| [Data pipeline](docs/data-pipeline.md) | Rebuilding map data from raw sources (Node scripts + tippecanoe in Docker) |
| [Data sources & licenses](docs/data-sources.md) | Where every dataset comes from, under which terms, and how we cite it |
| [Deployment & CI](docs/deployment.md) | Cloudflare Pages, GitHub Actions checks, the daily news job, branches and releases |

Contributions are welcome, please see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The **source code** is released under the [MIT License](LICENSE).

The **data** in `public/data/` is **not** covered by the MIT License. Each dataset stays under its provider's terms,
and you must credit the provider when you reuse it. Full details are in
[Data sources & licenses](docs/data-sources.md).

**Thai government data** from the Department of Groundwater Resources, Land Development Department, Department of
Mineral Resources, Pollution Control Department, Department of Industrial Works and the Provincial Waterworks
Authority (Open Data Common) is public information used under each agency's terms.

**Third-party data** (not MIT):

| Data | Provider | License / terms |
|---|---|---|
| Population 2025 | WorldPop | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Canals | © OpenStreetMap contributors | [ODbL 1.0](https://www.openstreetmap.org/copyright): the derived canal data stays under ODbL |
| Lakes & reservoirs | HydroLAKES, HydroSHEDS | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Rivers | HydroRIVERS, HydroSHEDS (© WWF) | [HydroSHEDS v1 License Agreement](https://data.hydrosheds.org/file/technical-documentation/HydroSHEDS_TechDoc_v1_4.pdf): free to use, but may not be redistributed as a stand-alone dataset |
| Mines | Stimson Center (imagery: Planet Labs), Shan Human Rights Foundation | provider's terms; credit the Stimson Center |
| River monitoring stations | AI CARE Research Cluster, Naresuan University | provider's terms |
| Illegal waste sites | compiled by the team from news reports | facts from the cited articles; article text belongs to the publishers |
| Basemaps | OpenStreetMap tiles, Esri World Terrain | ODbL and OSM tile policy; Esri terms |

> This product RiverWatch Atlas TH incorporates data from the HydroSHEDS version 1 database which is © World Wildlife
> Fund, Inc. (2006-2022) and has been used herein under license. WWF has not evaluated the data as altered and
> incorporated within RiverWatch Atlas TH, and therefore gives no warranty regarding its accuracy, completeness,
> currency or suitability for any particular purpose. Portions of the HydroSHEDS v1 database incorporate data which
> are the intellectual property rights of © USGS (2006-2008), NASA (2000-2005), ESRI (1992-1998), CIAT (2004-2006),
> UNEP-WCMC (1993), WWF (2004), Commonwealth of Australia (2007), and Her Royal Majesty and the British Crown and are
> used under license. The HydroSHEDS v1 database and more information are available at https://www.hydrosheds.org.

## Note 
This project was built under a live streaming <a href="https://www.youtube.com/live/lv6D71MVuUs?si=G8wRyoIwWV8zDozy"> "Hackathon: Building a River Toxicity Map Overnight" </a>
