# Data sources & licenses

**English** · [ภาษาไทย](data-sources.th.md)

The **code** is MIT-licensed. The **data** in `public/data/` comes from the organizations below and stays under
their terms. Credit each source when you reuse its data.

## How we cite

RiverWatch Atlas TH is both a data visualization and a geospatial data integration, so it keeps three things:

- **References** — APA 7 citations of the datasets, reports and original research articles. They are generated from
  each layer's `cite` in `src/config/layers.config.js` and shown in the "Read more" card and in the 📖 Data sources &
  references panel. See [adding a layer](adding-a-layer.md#citations) for the fields.
- **Data attribution** — a short credit per layer (creator · license, linked) in the map's ⓘ button.
- **Methodology** — what we did to each dataset (clip, filter, simplify, join, aggregate), in each layer's
  `methodology` and in [data-pipeline.md](data-pipeline.md).

Keep `publication_year` (when the provider published the data) separate from `retrieved_at` (when we downloaded it).
When the publication year is unknown the citation uses `(n.d.)` with the retrieval date.

> Thai government terms were checked by the team (2026-11-29). Cells marked **–** have no verified source link,
> provider or terms yet. Please
> fill them in (in this file and in `cite` in `src/config/layers.config.js`) before relying on them.

## Layers

| Layer | Provider | Link | Terms |
|---|---|---|---|
| Rivers | HydroRIVERS v1.0, HydroSHEDS. Cite Lehner, B., & Grill, G. (2013), *Hydrological Processes, 27*(15), 2171–2186, https://doi.org/10.1002/hyp.9740 | https://www.hydrosheds.org/products/hydrorivers | **HydroSHEDS v1 License Agreement (© WWF)**, not CC BY — see note below |
| Lakes & reservoirs | HydroLAKES v1.0, HydroSHEDS. Cite Messager, M. L., et al. (2016), *Nature Communications, 7*, Article 13603, https://doi.org/10.1038/ncomms13603 | https://www.hydrosheds.org/products/hydrolakes | **CC BY 4.0** |
| Canals | © OpenStreetMap contributors, via HOT export (2026-11-15) | https://www.openstreetmap.org/copyright | **ODbL 1.0** — see note below |
| Population 2025 | WorldPop, constrained R2025A v1 (100 m) | https://www.worldpop.org | **CC BY 4.0** |
| Groundwater availability, aquifers | Department of Groundwater Resources (กรมทรัพยากรน้ำบาดาล, DGR) | https://datum.dgr.go.th/mapgroundwater/ | **Thai government data**, confirmed OK to use with credit |
| Mineral resource potential | Department of Mineral Resources (กรมทรัพยากรธรณี, DMR) | – | **Thai government data**, confirmed OK to use with credit |
| Mines | Stimson Center / Planet Labs (751 points) and Shan Human Rights Foundation (89 points from three reports: 87 + 1 + 1, https://shanhumanrights.org/), 1 point without a source | https://experience.arcgis.com/experience/2aff9a41cec14a50ac284ff989a5fdc2 | free to use with credit to the Stimson Center (per their dashboard FAQ); imagery © Planet Labs. Shan Human Rights Foundation: – |
| Waste disposal sites 2567 (2024) | Pollution Control Department (กรมควบคุมมลพิษ, PCD) | https://thaimsw.pcd.go.th/report_map.php | **Thai government data**, confirmed OK to use with credit |
| Factories in chemical-related categories | Department of Industrial Works (กรมโรงงานอุตสาหกรรม, DIW), factory register | – | **Thai government data**, confirmed OK to use with credit. Filtered; names and street addresses removed. Selected by registered type/activity only, not evidence of pollution |
| PWA raw water intakes | Provincial Waterworks Authority (การประปาส่วนภูมิภาค, PWA) open data | https://opendata.pwa.co.th/sq/dataset/d_c02_004/resource/682a218b-07ff-45ea-bad2-25893c4e91ce | **Open Data Common** (per the dataset page) |
| River monitoring stations, Chiang Rai | AI CARE Research Cluster, Naresuan University (Sai River) | https://ai-care-research.re-groups.com/Sai_River/ep1/#summary | – (no license stated on the page; ask the authors for permission) |
| Surface water quality (WQI) 2567–2569 | Pollution Control Department (PCD), IWIS manual monitoring stations; station coordinates from the IWIS station list | https://iwis.pcd.go.th | **Thai government data**, confirmed OK to use with credit. Heavy-metal and arsenic columns of the export are empty |
| Rice fields | Agri-Map Online (Land Development Department, กรมพัฒนาที่ดิน) | https://agrimap-online.ldd.go.th/map | **Thai government data**, confirmed OK to use with credit |
| Fish & shrimp farms | – (the data link is Agri-Map Online (LDD), earlier notes say Department of Fisheries (กรมประมง) registered farms) | https://agrimap-online.ldd.go.th/map | **Thai government data**, confirmed OK to use with credit |
| Illegal waste sites | compiled by the team from news reports; each article is cited in the layer's `cite` | see the layer's references | facts from news reports; no article text is copied |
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

## HydroRIVERS (HydroSHEDS v1 License)

HydroRIVERS is distributed under the HydroSHEDS v1 License Agreement (Appendix A of the
[HydroSHEDS Technical Documentation v1.4](https://data.hydrosheds.org/file/technical-documentation/HydroSHEDS_TechDoc_v1_4.pdf)),
not a Creative Commons license. It is free for commercial and non-commercial use, but it may only be distributed
**built into a derived product, not as a stand-alone product**, and every distribution must carry this notice
(Exhibit B):

> This product RiverWatch Atlas TH incorporates data from the HydroSHEDS version 1 database which is © World Wildlife Fund, Inc. (2006-2022) and has been used herein under license. WWF has not evaluated the data as altered and incorporated within RiverWatch Atlas TH, and therefore gives no warranty regarding its accuracy, completeness, currency or suitability for any particular purpose. Portions of the HydroSHEDS v1 database incorporate data which are the intellectual property rights of © USGS (2006-2008), NASA (2000-2005), ESRI (1992-1998), CIAT (2004-2006), UNEP-WCMC (1993), WWF (2004), Commonwealth of Australia (2007), and Her Royal Majesty and the British Crown and are used under license. The HydroSHEDS v1 database and more information are available at https://www.hydrosheds.org.

## OpenStreetMap (ODbL)

`public/data/tiles/canals-2026-osm.pmtiles` is a database derived from OpenStreetMap. Under ODbL, anyone may use it with
the credit "© OpenStreetMap contributors", and **the canal data itself must stay available under ODbL** it is,
since it is published in this repository. The MIT license of the code does not change that.

## Privacy

- Raw files that contain personal data stay in `data/` (git-ignored) and are never deployed. 
- Published layers drop names of private individuals 
- the factory layer keeps only activity, DIW type, status and tambon/amphoe/province.
