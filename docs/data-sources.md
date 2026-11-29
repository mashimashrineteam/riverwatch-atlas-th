# Data sources & licenses

The **code** is MIT-licensed. The **data** in `public/data/` comes from the organizations below and stays under
their terms. Credit each source when you reuse its data.

## How we cite

RiverWatch Atlas TH is both a data visualization and a geospatial data integration, so it keeps three things:

- **References** — APA 7 citations of the datasets, reports and original research articles. They are generated from
  each layer's `cite` in `src/layers.config.js` and shown in the "Read more" card and in the 📖 Data sources &
  references panel. See [adding a layer](adding-a-layer.md#citations) for the fields.
- **Data attribution** — a short credit per layer (creator · license, linked) in the map's ⓘ button.
- **Methodology** — what we did to each dataset (clip, filter, simplify, join, aggregate), in each layer's
  `methodology` and in [data-pipeline.md](data-pipeline.md).

Keep `publication_year` (when the provider published the data) separate from `retrieved_at` (when we downloaded it).
When the publication year is unknown the citation uses `(n.d.)` with the retrieval date.

> Rows marked **to confirm** have no verified source link, official title, publication year or terms yet. Please
> fill them in (in this file and in `cite` in `src/layers.config.js`) before relying on them.

## Layers

| Layer | Provider | Link | Terms |
|---|---|---|---|
| Rivers | HydroRIVERS v1.0, HydroSHEDS. Cite Lehner, B., & Grill, G. (2013), *Hydrological Processes, 27*(15), 2171–2186, https://doi.org/10.1002/hyp.9740 | https://www.hydrosheds.org/products/hydrorivers | HydroSHEDS terms (to confirm) |
| Lakes & reservoirs | HydroLAKES v1.0, HydroSHEDS. Cite Messager, M. L., et al. (2016), *Nature Communications, 7*, Article 13603, https://doi.org/10.1038/ncomms13603 | https://www.hydrosheds.org/products/hydrolakes | HydroSHEDS terms (to confirm) |
| Canals | © OpenStreetMap contributors, via HOT export (2026-11-15) | https://www.openstreetmap.org/copyright | **ODbL 1.0** — see note below |
| Population 2025 | WorldPop, constrained R2025A v1 (100 m) | https://www.worldpop.org | **CC BY 4.0** |
| Groundwater availability, aquifers | Department of Groundwater Resources (กรมทรัพยากรน้ำบาดาล, DGR) | https://datum.dgr.go.th/mapgroundwater/ | provider's terms (to confirm) |
| Mineral resource potential | Department of Mineral Resources (กรมทรัพยากรธรณี, DMR) | to confirm | to confirm |
| Mines | Stimson Center / Planet Labs (751 points) and Shan Human Rights Foundation (87 points, https://shanhumanrights.org/) | https://experience.arcgis.com/experience/2aff9a41cec14a50ac284ff989a5fdc2 | provider's terms (to confirm) |
| Waste disposal sites 2567 (2024) | Pollution Control Department (กรมควบคุมมลพิษ, PCD) | https://thaimsw.pcd.go.th/report_map.php | provider's terms (to confirm) |
| Factories with toxic-release risk | Department of Industrial Works (กรมโรงงานอุตสาหกรรม, DIW), factory register | to confirm | to confirm. Filtered; names and street addresses removed |
| PWA raw water intakes | Provincial Waterworks Authority (การประปาส่วนภูมิภาค, PWA) open data | https://opendata.pwa.co.th/sq/dataset/d_c02_004/resource/682a218b-07ff-45ea-bad2-25893c4e91ce | open data terms of the portal (to confirm) |
| River monitoring stations, Chiang Rai | AI CARE Research Cluster, Naresuan University (Sai River) | https://ai-care-research.re-groups.com/Sai_River/ep1/#summary | to confirm |
| Surface water quality (WQI) 2567–2569 | Pollution Control Department (PCD), IWIS manual monitoring stations; station coordinates from the IWIS station list | https://iwis.pcd.go.th | provider's terms (to confirm). Heavy-metal and arsenic columns of the export are empty |
| Rice fields | Agri-Map Online (Land Development Department, กรมพัฒนาที่ดิน — agency to confirm) | https://agrimap-online.ldd.go.th/map | to confirm |
| Fish & shrimp farms | to confirm: the data link is Agri-Map Online (LDD), earlier notes say Department of Fisheries (กรมประมง) registered farms | https://agrimap-online.ldd.go.th/map | to confirm |
| Illegal waste sites | compiled list | to confirm | to confirm |
| News | Google News search results (headline, link, source, date only) | https://news.google.com | links to the publishers' articles; no article text is copied |

**Basemaps and assets** (loaded from third parties or bundled):

| Asset | Terms |
|---|---|
| OpenStreetMap standard tiles (`tile.openstreetmap.org`) | © OpenStreetMap contributors (ODbL). Subject to the [OSM tile usage policy](https://operations.osmfoundation.org/policies/tiles/): fine for light use; a high-traffic site should switch to a commercial or self-hosted tile provider |
| Esri World Terrain Base | Esri terms; credit "Esri, USGS, NOAA" |
| Noto Sans glyphs (`public/fonts/`) | SIL Open Font License 1.1, via [protomaps/basemaps-assets](https://github.com/protomaps/basemaps-assets) |
| Icons | [Lucide](https://lucide.dev), ISC license |

## Further reading on citing data

1. Purdue OWL — APA electronic sources
2. Harvard — guidelines for citing data
3. ICPSR — how to cite data correctly
4. APA Style — data set references

## OpenStreetMap (ODbL)

`public/data/tiles/canals-2026-osm.pmtiles` is a database derived from OpenStreetMap. Under ODbL, anyone may use it with
the credit "© OpenStreetMap contributors", and **the canal data itself must stay available under ODbL** it is,
since it is published in this repository. The MIT license of the code does not change that.

## Privacy

- Raw files that contain personal data stay in `data/` (git-ignored) and are never deployed. 
- Published layers drop names of private individuals 
- the factory layer keeps only activity, DIW type, status and tambon/amphoe/province.
