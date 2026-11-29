# ขั้นตอนการเตรียมข้อมูล

[English](data-pipeline.md) · **ภาษาไทย**

ข้อมูลแผนที่จะถูกสร้าง **ครั้งเดียวบนเครื่องของนักพัฒนา** แล้ว commit ผลลัพธ์ลัพธ์ที่เกิดใน `public/data/` Viewer และ CI
จะไม่ได้รันขั้นตอนเหล่านี้ (ยกเว้นงานอัปเดตข่าวรายวัน (News Section) ดู[การเผยแพร่](deployment.th.md))

```
data/ (ไฟล์ดิบ, git ไม่ติดตาม)  →  scripts/*.mjs  →  public/data/  (commit แล้วเผยแพร่)
                                                └→ tiles/*.pmtiles ผ่าน tippecanoe (Docker)
```

ไฟล์ดิบอยู่ใน `data/` ซึ่ง git ไม่ติดตาม เพราะมีขนาดใหญ่ (หลายกิกะไบต์) และบางไฟล์มีข้อมูลส่วนบุคคล (เช่น ชื่อเจ้าของโรงงาน)
ไฟล์เหล่านี้ไม่ได้อยู่ในรีโพสิทอรี ให้ดาวน์โหลดจากแหล่งที่ระบุใน [data-sources.th.md](data-sources.th.md) เท่านั้น

## เครื่องมือ

- **Node.js** ใช้รันทุกสคริปต์
- **Docker Desktop** ใช้รัน [tippecanoe](https://github.com/felt/tippecanoe) (ไม่มีเวอร์ชัน Windows) เพื่อสร้าง PMTiles
  บิลด์ image ครั้งเดียว:

  ```sh
  npm run data:tiles:docker
  ```

## กติกาที่สคริปต์ปฏิบัติตาม

- **ขนาดจำกัดที่ 25 MiB ต่อไฟล์** (เป็นกฎของ Cloudflare Pages) `scripts/tiles.mjs` หากเกินนี้การ build อาจจะล้มเหลว เพราะ tileset ใหญ่เกิน  
- **แม่น้ำและทะเลสาบ** ถูกจำกัดเส้นทางให้อยู่ในประเทศไทย + รัศมีภายนอก 50 กม. (`data/boundary/thailand-50km.json`) เพื่อเก็บแม่น้ำที่ผ่านเหมืองบริเวณชายแดน
  ข้ามพรมแดนที่ไหลเข้าประเทศไทย (แม่น้ำกก สาย–รวก Len และโขง)
- **`stroke-width`** กำหนดความหนาเส้น **`minzoom`** ซ่อน feature จนกว่าจะซูมถึงระดับนั้น
- **การลดรายละเอียด:** พื้นที่เล็กกว่าขนาดขั้นต่ำถูกตัดออกและรูปร่างถูกทำให้เรียบง่ายขึ้น ชั้นข้อมูลขนาดเล็กใช้ TopoJSON
- **`tiles/meta.json`** เก็บจำนวน data ขอบเขต และจำนวน feature ของแต่ละค่าในทุกฟิลด์ที่มีค่าไม่เกิน 30 แบบ ของแต่ละ
  tileset นั้น ๆ 

## การอัปเดตข้อมูล

1. วางไฟล์ raw อันใหม่ใน `data/…`
2. รันสคริปต์ `npm run data:...` เพื่อตรวจสอบ data ประเภทที่ตรงกัน (อย่าลืมเปิด Docker ก่อนสำหรับงานที่สร้าง PMTiles)
3. อัปเดต `cite.retrieved_at` (และฟิลด์อื่น ๆ ใน `cite`, `methodology` และ `note` ถ้าจำเป็น) ใน
   `src/config/layers.config.js`
4. Commit การเปลี่ยนแปลงใน `public/data/` **แยกเป็น commit ของตัวเองเท่านั้น** (เช่น `data: update rice fields 2027`)
   ไฟล์ไบนารีทำให้รีโพสิทอรีใหญ่ขึ้นทุกครั้งที่เปลี่ยน จึงควรอัปเดตเฉพาะเมื่อข้อมูลเปลี่ยนจริง

## สคริปต์

แต่ละสคริปต์อ่านจาก `data/` และเขียนลง `public/data/` (บางสคริปต์ผ่านไฟล์ขั้นกลางใน `data/`)

| สคริปต์ | แหล่งข้อมูล (ใน `data/`) | ผลลัพธ์ |
| --- | --- | --- |
| `npm run data:rice` | `rice/*.json` (Esri JSON หลายหน้า) | `data/rice-fields.topo.json` → `tiles/rice-2026-ldd.pmtiles` (ถึงซูม 11) |
| `npm run data:rivers` | `hydrosheds/HydroRIVERS_th/` | `data/rivers.topo.json` → `tiles/rivers-2013-hydrorivers.pmtiles`; ลำน้ำ 1–10 ลบ.ม./วินาที แสดงตั้งแต่ซูม 8 |
| `npm run data:canals` | `osm-waterways/waterways.geojson` (HOT OSM export) | `data/canals.topo.json` → `tiles/canals-2026-osm.pmtiles`; คลองที่ไม่มีชื่อแสดงตั้งแต่ซูม 9 |
| `npm run data:lakes` | `hydrosheds/HydroLAKES_th/` | `lakes-2016-hydrolakes.topo.json`: ทะเลสาบและอ่างเก็บน้ำ ≥ 1 ตร.กม. |
| `npm run data:population` | `tha_pop_2025_CN_100m_R2025A_v1.tif` (WorldPop) | `population-2025-worldpop.webp` + `population-2025-worldpop.json` (ขอบเขต) จำนวนคนต่อ 500 ม. ระบบพิกัด Web Mercator |
| `npm run data:groundwater` | `groundwater/zip/*.zip` (ทบ. ชั้น GWAV) | `data/groundwater.topo.json` → `tiles/groundwater-2026-dgr.pmtiles` (ถึงซูม 10) |
| `npm run data:aquifers` | `groundwater/zip/*.zip` (ทบ. ชั้น Hydrounit) | `data/aquifers.topo.json` → `tiles/aquifers-2026-dgr.pmtiles` |
| `npm run data:mine-potential` | `dmr/mine_potential.geojson` (ทธ.) | `data/mine-potential.topo.json` → `tiles/mine-potential-2026-dmr.pmtiles`; เพิ่ม `group` metal / energy / industrial |
| `npm run data:fish-farms` | `fish-con/fish_prov*.json` | `data/fish-farms.points.csv` → `tiles/fish-freshwater-2026-ldd.pmtiles`, `tiles/fish-shrimp-2026-ldd.pmtiles` (จัดกลุ่มจุด) |
| `npm run data:factories` | `factory/*.csv` (ทะเบียนโรงงาน กรอ.) | `factories-2026-diw.points.csv`: 3,563 จาก 42,843 โรงงานประเภทที่เกี่ยวข้องกับสารเคมี **ตัดชื่อและที่อยู่ออก** |
| `npm run data:water-quality` | `water-quality/*.xlsx` (IWIS ของ คพ.) + `water-quality/stations.csv` | `water-quality-2026-pcd.geojson`: WQI ต่อสถานีต่อรอบ ดู[ฟีเจอร์](features.th.md#แถบเวลาคุณภาพน้ำ) |
| `npm run data:news` | Google News RSS (ไม่มีไฟล์ดิบ) | `news.json`; ปกติรันโดย GitHub Action รายวัน |
| `npm run data:tiles` | ไฟล์ขั้นกลางด้านบน | PMTiles ทั้งหมด + `tiles/meta.json` `node scripts/tiles.mjs <name>` บิลด์ใหม่ทีละชุด `--meta-only` เขียนแค่ `meta.json` (ไม่ต้องใช้ Docker) |
| `npm run data:pack` | `public/data/*.topo.json` | บีบอัด TopoJSON ขนาดเล็กในที่เดิม (ตัดค่าว่าง ปัดทศนิยม กริดพิกัด 50k) |

`npm run data:groundwater:download` เคยอ้างถึงสคริปต์ดาวน์โหลดที่ไม่มีใน repository แล้ว ไฟล์ zip รายจังหวัดของ ทบ.
มาจาก `https://datum.dgr.go.th/mapgroundwater/files/shapefile/<รหัสจังหวัด>.zip`
