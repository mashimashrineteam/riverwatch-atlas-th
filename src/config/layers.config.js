import { Biohazard, Droplet, Factory, Fish, FlaskConical, Pickaxe, Shrimp, Trash2 } from 'lucide-react'

export const GROUPS = ['sources', 'transport', 'monitoring', 'exposure', 'population']

export default [
  {
    id: 'population',
    name: { th: 'ประชากร ปี 2568 (WorldPop, 100 ม.)', en: 'Population 2025 (WorldPop, 100 m)' },
    group: 'population',
    file: 'population-2025-worldpop.webp',
    color: '#966ddd',
    visible: false,
    note: 'ข้อมูลความหนาแน่นของประชากรไทยประจำปี 2025',
    cite: {
      creator: 'WorldPop',
      title: 'Thailand constrained population 2025, 100 m',
      described: true,
      version: 'R2025A v1',
      source_url: 'https://www.worldpop.org',
      license: 'CC BY 4.0',
      retrieved_at: '2026-11-27',
    },
    methodology: {
      th: 'รวมจำนวนประชากรจาก GeoTIFF ความละเอียด 100 ม. เป็นช่องขนาด 500 ม. (5×5) ใช้สเกลสีแบบลอการิทึมถึงเปอร์เซ็นไทล์ที่ 99.5 แล้วแปลงเป็นภาพซ้อน WebP บนระบบพิกัด Web Mercator',
      en: 'Population counts from the 100 m GeoTIFF summed into 500 m cells (5×5), colored on a log scale up to the 99.5th percentile, and rendered as a WebP overlay in Web Mercator.',
    },
  },

  {
    id: 'groundwater-dgr',
    name: { th: 'น้ำบาดาล (ทบ.)', en: 'Groundwater (DGR)' },
    sublayers: [
      {
        id: 'groundwater',
        name: { th: 'พื้นที่น้ำบาดาล (ทบ.)', en: 'Groundwater availability (DGR)' },
        group: 'transport',
        file: 'tiles/groundwater-2026-dgr.pmtiles',
        geometry: 'fill',
        color: '#0e7490',
        visible: false,
        note: 'ทรัพยากรที่ใช้ทั้งในการอุปโภคบริโภค และในด้านของประมงและเกษตรกรรม ซึ่งมีการละลายของแร่ธาติในดินลงสู่น้ำบาดาล',
        cite: {
          creator: {
            th: 'กรมทรัพยากรน้ำบาดาล',
            en: 'Department of Groundwater Resources',
          },
          title: {
            th: 'แผนที่น้ำบาดาลรายจังหวัด',
            en: 'Provincial groundwater maps',
          },
          described: true,
          source_url: 'https://datum.dgr.go.th/mapgroundwater/',
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'รวม shapefile รายจังหวัดจากแหล่งข้อมูล ใช้ชั้นข้อมูล gwav_ เก็บฟิลด์ GWAV, TDS และ YIELD รวมรูปหลายเหลี่ยมที่อยู่ติดกันและมีค่าเดียวกัน ตัดพื้นที่ที่เล็กกว่า 50,000 ตร.ม. แล้วสร้าง PMTiles',
          en: 'Provincial shapefiles from the source merged; "gwav_" layers kept with the fields GWAV, TDS and YIELD; neighbouring polygons with the same values dissolved; areas under 50,000 m² dropped; converted to PMTiles.',
        },
      },
      {
        id: 'aquifers',
        name: { th: 'ชั้นหินอุ้มน้ำ (ทบ.)', en: 'Aquifers / hydrogeology (DGR)' },
        group: 'transport',
        file: 'tiles/aquifers-2026-dgr.pmtiles',
        geometry: 'fill',
        color: '#78716c',
        visible: false,
        note: 'ทรัพยากรที่ใช้ทั้งในการอุปโภคบริโภค และในด้านของประมงและเกษตรกรรม ซึ่งมีการละลายของแร่ธาติในดินลงสู่น้ำบาดาล',
        cite: {
          creator: {
            th: 'กรมทรัพยากรน้ำบาดาล',
            en: 'Department of Groundwater Resources',
          },
          title: {
            th: 'หน่วยศิลาอุทกวิทยา จากแผนที่น้ำบาดาลรายจังหวัด',
            en: 'Hydrogeological units from the provincial groundwater maps',
          },
          described: true,
          source_url: 'https://datum.dgr.go.th/mapgroundwater/',
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'รวม shapefile รายจังหวัดจากแหล่งข้อมูล ใช้ชั้นข้อมูล hydrounit (ไม่รวมมาตราส่วน 1:50,000) รวมรูปหลายเหลี่ยมที่อยู่ติดกันและมีค่าเดียวกัน ตัดพื้นที่ที่เล็กกว่า 50,000 ตร.ม. แล้วสร้าง PMTiles',
          en: 'Provincial shapefiles from the source merged; "hydrounit" layers kept (excluding the 1:50,000 series); neighbouring polygons with the same values dissolved; areas under 50,000 m² dropped; converted to PMTiles.',
        },
      },
    ],
  },

  {
    id: 'rice',
    name: { th: 'พื้นที่นาข้าว', en: 'Rice fields' },
    group: 'exposure',
    file: 'tiles/rice-2026-ldd.pmtiles',
    geometry: 'fill',
    color: '#65a30d',
    visible: false,
    note: 'ข้าวเป็นผลผลิตทางการเกษตรที่เป็นอาหารจานหลักของประชากรในประเทศ ซึ่งแหล่งเพาะปลูกอาจมีสารพิษตกค้างที่ยากจะฟื้นฟูได้ในเวลาอันสั้น',
    cite: {
      creator: {
        th: 'กรมพัฒนาที่ดิน',
        en: 'Land Development Department',
      },
      title: {
        th: 'พื้นที่นาข้าว จากระบบ Agri-Map Online',
        en: 'Rice field areas from Agri-Map Online',
      },
      described: true,
      source_url: 'https://agrimap-online.ldd.go.th/map',
      retrieved_at: '2026-11-26',
    },
    methodology: {
      th: 'รวมไฟล์จากแหล่งข้อมูล ตัดรายการซ้ำด้วย OBJECTID เก็บฟิลด์จังหวัด อำเภอ ตำบล และพื้นที่ (ไร่) ตัดพื้นที่ที่เล็กกว่า 10,000 ตร.ม. (6.25 ไร่) แล้วสร้าง PMTiles',
      en: 'Files from the source merged; duplicates removed by OBJECTID; province, district, sub-district and area (rai) fields kept; areas under 10,000 m² (6.25 rai) dropped; converted to PMTiles.',
    },
  },

  {
    id: 'mine-potential',
    name: { th: 'พื้นที่ศักยภาพแร่ (ทธ.)', en: 'Mineral resource potential (DMR)' },
    sublayers: [
      {
        id: 'mine-metal',
        name: { th: 'แร่โลหะ', en: 'Metallic minerals' },
        group: 'sources',
        file: 'tiles/mine-potential-2026-dmr.pmtiles',
        geometry: 'fill',
        color: '#c4c128',
        filter: { group: ['metal'] },
        note: 'มีการร้องเรียนจากชาวบ้านในบางพื้นที่ว่าอาจมีการทำเหมืองแร่โดยไม่ได้รับอนุญาตในพื้นที่ศักยภาพแร่ ซึ่งยังไม่มีการสำรวจตำแหน่งที่แน่ชัด การทำเหมืองที่ไม่มีการควบคุมมีความเสี่ยงในการปล่อยน้ำปนเปื้อนจากการสกัดแร่ลงสู่แหล่งน้ำ',
        cite: {
          creator: {
            th: 'กรมทรัพยากรธรณี',
            en: 'Department of Mineral Resources',
          },
          title: {
            th: 'พื้นที่ศักยภาพแร่',
            en: 'Mineral resource potential zones',
          },
          described: true,
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'จัดกลุ่มพื้นที่จากแหล่งข้อมูลตามชื่อแร่เป็นแร่โลหะ แร่พลังงาน และแร่อุตสาหกรรม ชั้นข้อมูลนี้แสดงเฉพาะแร่โลหะ ลด vertices เหลือ 30% แล้วสร้าง PMTiles ',
          en: 'Areas from the source grouped by mineral name into metallic, energy and industrial minerals; this layer shows only metallic minerals; simplified to 30% of  vertices ; converted to PMTiles (zoom 4–12).',
        },
      },
      {
        id: 'mine-energy',
        name: { th: 'แร่พลังงาน (ถ่านหิน ลิกไนต์ ฯลฯ)', en: 'Energy minerals (coal, lignite…)' },
        group: 'sources',
        file: 'tiles/mine-potential-2026-dmr.pmtiles',
        geometry: 'fill',
        color: '#334155',
        filter: { group: ['energy'] },
        note: 'มีการร้องเรียนจากชาวบ้านในบางพื้นที่ว่าอาจมีการทำเหมืองแร่โดยไม่ได้รับอนุญาตในพื้นที่ศักยภาพแร่ ซึ่งยังไม่มีการสำรวจตำแหน่งที่แน่ชัด การทำเหมืองที่ไม่มีการควบคุมมีความเสี่ยงในการปล่อยน้ำปนเปื้อนจากการสกัดแร่ลงสู่แหล่งน้ำ',
        cite: {
          creator: {
            th: 'กรมทรัพยากรธรณี',
            en: 'Department of Mineral Resources',
          },
          title: {
            th: 'พื้นที่ศักยภาพแร่',
            en: 'Mineral resource potential zones',
          },
          described: true,
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'จัดกลุ่มพื้นที่จากแหล่งข้อมูลตามชื่อแร่เป็นแร่โลหะ แร่พลังงาน และแร่อุตสาหกรรม ชั้นข้อมูลนี้แสดงเฉพาะแร่พลังงาน ลด vertices เหลือ 30% แล้วสร้าง PMTiles ',
          en: 'Areas from the source grouped by mineral name into metallic, energy and industrial minerals; this layer shows only energy minerals; simplified to 30% of  vertices ; converted to PMTiles (zoom 4–12).',
        },
      },
      {
        id: 'mine-industrial',
        name: { th: 'แร่อุตสาหกรรมและแร่ก่อสร้าง', en: 'Industrial & construction minerals' },
        group: 'sources',
        file: 'tiles/mine-potential-2026-dmr.pmtiles',
        geometry: 'fill',
        color: '#a8a29e',
        visible: false,
        filter: { group: ['industrial'] },
        note: 'มีการร้องเรียนจากชาวบ้านในบางพื้นที่ว่าอาจมีการทำเหมืองแร่โดยไม่ได้รับอนุญาตในพื้นที่ศักยภาพแร่ ซึ่งยังไม่มีการสำรวจตำแหน่งที่แน่ชัด การทำเหมืองที่ไม่มีการควบคุมมีความเสี่ยงในการปล่อยน้ำปนเปื้อนจากการสกัดแร่ลงสู่แหล่งน้ำ',
        cite: {
          creator: {
            th: 'กรมทรัพยากรธรณี',
            en: 'Department of Mineral Resources',
          },
          title: {
            th: 'พื้นที่ศักยภาพแร่',
            en: 'Mineral resource potential zones',
          },
          described: true,
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'ชุดข้อมูลเดียวกับแร่โลหะ แสดงเฉพาะกลุ่มแร่อุตสาหกรรมและแร่ก่อสร้าง',
          en: 'Same dataset as the metallic minerals, showing only industrial and construction minerals.',
        },
      },
    ],
  },

  {
    id: 'lakes',
    name: { th: 'ทะเลสาบ และอ่างเก็บน้ำ (HydroLAKES)', en: 'Lakes & reservoirs (HydroLAKES)' },
    group: 'transport',
    file: 'lakes-2016-hydrolakes.topo.json',
    color: '#3b82f6',
    note: 'ทรัพยากรที่ใช้ทั้งในการอุปโภคบริโภค และในด้านของประมงและเกษตรกรรม ซึ่งมีส่วนที่เชื่อมต่อกับต้นน้ำจากแหล่งน้ำธรรมชาติ',
    cite: {
      type: 'article',
      creator: 'Messager, M. L., Lehner, B., Grill, G., Nedeva, I., & Schmitt, O.',
      publication_year: 2016,
      title: 'Estimating the volume and age of water stored in global lakes using a geo-statistical approach',
      journal: 'Nature Communications',
      volume: '7',
      pages: 'Article 13603',
      doi: '10.1038/ncomms13603',
      attribution: 'HydroLAKES v1.0 (Messager et al., 2016)',
      source_url: 'https://www.hydrosheds.org/products/hydrolakes',
      license: 'CC BY 4.0',
      retrieved_at: '2026-11-26',
    },
    methodology: {
      th: 'ตัดขอบเขตเฉพาะประเทศไทยและรัศมี 50 กม. รอบประเทศ เก็บแหล่งน้ำที่มีพื้นที่ตั้งแต่ 1 ตร.กม. ลด vertices เหลือ 30% แล้วบันทึกเป็น TopoJSON',
      en: 'Clipped to Thailand and a 50 km radius around it; water bodies of at least 1 km² kept; simplified to 30% of  vertices ; saved as TopoJSON.',
    },
  },

  {
    id: 'canals',
    name: { th: 'คลอง (OpenStreetMap)', en: 'Canals (OpenStreetMap)' },
    group: 'transport',
    file: 'tiles/canals-2026-osm.pmtiles',
    geometry: 'line',
    color: '#0d9488',
    weight: 1.5,
    note: 'ทรัพยากรที่ใช้ทั้งในการอุปโภคบริโภค และในด้านของประมงและเกษตรกรรม ซึ่งเชื่อมต่อกับต้นน้ำจากแหล่งน้ำธรรมชาติ',
    cite: {
      creator: 'OpenStreetMap contributors',
      title: 'Waterways of Thailand, extracted with the HOT Export Tool',
      described: true,
      source_url: 'https://www.openstreetmap.org',
      license: 'ODbL 1.0',
      retrieved_at: '2026-11-15',
    },
    methodology: {
      th: 'เลือกเฉพาะ waterway = canal จากแหล่งข้อมูล คลองที่ไม่มีชื่อแสดงตั้งแต่ซูมระดับ 9 ลด vertices เหลือ 30% แล้วสร้าง PMTiles ',
      en: 'Only waterway = canal selected from the source; unnamed canals shown from zoom 9; simplified to 30% of  vertices ; converted to PMTiles (zoom 4–13).',
    },
  },

  {
    id: 'rivers',
    name: { th: 'แม่น้ำ (HydroRIVERS)', en: 'Rivers (HydroRIVERS)' },
    group: 'transport',
    file: 'tiles/rivers-2013-hydrorivers.pmtiles',
    geometry: 'line',
    color: '#3b82f6',
    note: 'ทรัพยากรที่ใช้ทั้งในการอุปโภคบริโภค และในด้านของประมงและเกษตรกรรม',
    cite: {
      type: 'article',
      creator: 'Lehner, B., & Grill, G.',
      publication_year: 2013,
      title:
        "Global river hydrography and network routing: Baseline data and new approaches to study the world's large river systems",
      journal: 'Hydrological Processes',
      volume: '27',
      issue: '15',
      pages: '2171–2186',
      doi: '10.1002/hyp.9740',
      attribution: 'HydroRIVERS v1.0 (Lehner & Grill, 2013)',
      source_url: 'https://www.hydrosheds.org/products/hydrorivers',
      license: 'HydroSHEDS v1 License (© WWF)',
      retrieved_at: '2026-11-26',
    },
    methodology: {
      th: 'ตัดขอบเขตเฉพาะประเทศไทยและรัศมี 50 กม. รอบประเทศ เก็บแม่น้ำลำดับการไหล (ORD_FLOW) 1–6 กำหนดความกว้างเส้นตามลำดับการไหล ลำน้ำสาขาย่อยแสดงตั้งแต่ซูม 8 ลด vertices เหลือ 30% แล้วสร้าง PMTiles ',
      en: 'Clipped to Thailand and a 50 km radius around it; rivers of flow order (ORD_FLOW) 1–6 kept; line width set by flow order; small tributaries shown from zoom 8; simplified to 30% of  vertices ; converted to PMTiles (zoom 4–13).',
    },
  },

  {
    id: 'fish-farms',
    name: { th: 'ฟาร์มประมง', en: 'Aquaculture farms' },
    sublayers: [
      {
        id: 'fish-freshwater',
        icon: Fish,
        name: { th: 'ฟาร์มประมงน้ำจืด', en: 'Freshwater fish farms' },
        group: 'exposure',
        file: 'tiles/fish-freshwater-2026-ldd.pmtiles',
        geometry: 'circle',
        color: '#4b6db6',
        visible: false,
        cluster: true,
        note: 'การเลี้ยงปลาในกระชังมีความเสี่ยงจากการสัมผัสกับน้ำที่ปนเปื้อนโดยตรง โดยที่สัตว์น้ำจืดเมื่อมีการสะสมสารพิษสามารถทำให้ป่วย ตาย และเกิดปัญหาน้ำเน่าเสียเป็นทอดๆ นอกจากนีปลาที่จับจากบริเวณที่มีการปนเปื้อนนั้นมีค่าสารพิษตกค่าสูงเกินกว่าความปลอดภัยที่จะบริโภค',
        cite: {
          creator: {
            th: 'กรมพัฒนาที่ดิน',
            en: 'Land Development Department',
          },
          title: {
            th: 'ที่ตั้งฟาร์มเพาะเลี้ยงสัตว์น้ำ จากระบบ Agri-Map Online',
            en: 'Aquaculture farm locations from Agri-Map Online',
          },
          described: true,
          source_url: 'https://agrimap-online.ldd.go.th/map',
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'รวมไฟล์จากแหล่งข้อมูล ตัดจุดที่ซ้ำกัน แปลชื่อชนิดสัตว์น้ำ แยกเป็นปลาน้ำจืดและกุ้ง แล้วสร้าง PMTiles แบบรวมกลุ่มจุด (cluster)',
          en: 'Files from the source merged; duplicate points removed; species names translated and split into freshwater fish and shrimp; converted to PMTiles with point clustering.',
        },
      },
      {
        id: 'fish-shrimp',
        icon: Shrimp,
        name: { th: 'ฟาร์มกุ้ง', en: 'Shrimp farms' },
        group: 'exposure',
        file: 'tiles/fish-shrimp-2026-ldd.pmtiles',
        geometry: 'circle',
        color: '#db885b',
        visible: false,
        cluster: true,
        note: 'การเลี้ยงปลาในกระชังมีความเสี่ยงจากการสัมผัสกับน้ำที่ปนเปื้อนโดยตรง โดยที่สัตว์น้ำจืดเมื่อมีการสะสมสารพิษสามารถทำให้ป่วย ตาย และเกิดปัญหาน้ำเน่าเสียเป็นทอดๆ นอกจากนีปลาที่จับจากบริเวณที่มีการปนเปื้อนนั้นมีค่าสารพิษตกค่าสูงเกินกว่าความปลอดภัยที่จะบริโภค',
        cite: {
          creator: {
            th: 'กรมพัฒนาที่ดิน',
            en: 'Land Development Department',
          },
          title: {
            th: 'ที่ตั้งฟาร์มเพาะเลี้ยงสัตว์น้ำ จากระบบ Agri-Map Online',
            en: 'Aquaculture farm locations from Agri-Map Online',
          },
          described: true,
          source_url: 'https://agrimap-online.ldd.go.th/map',
          retrieved_at: '2026-11-27',
        },
        methodology: {
          th: 'ชุดข้อมูลเดียวกับฟาร์มประมงน้ำจืด แสดงเฉพาะฟาร์มกุ้ง',
          en: 'Same dataset as the freshwater fish farms, showing only shrimp farms.',
        },
      },
    ],
  },

  {
    id: 'raw-water',
    icon: Droplet,
    categories: {
      field: 'หลัก/สำรอง',
      labels: { หลัก: { th: 'แหล่งหลัก', en: 'Main' }, สำรอง: { th: 'แหล่งสำรอง', en: 'Backup' } },
    },
    name: { th: 'แหล่งน้ำดิบ กปภ.', en: 'PWA raw water intakes' },
    group: 'exposure',
    file: 'raw-water-2026-pwa.csv',
    visible: false,
    color: '#0891b2',
    note: 'ในการผลิตน้ำประปาเพื่อใช้ในการอุปโภคบริโภค จะมีการวางท่อส่งน้ำดิบเข้าสู่โรงบำบัง ซึ่งเป็นการนำน้ำดิบจากแหล่งน้ำธรรมชาติ ซึ่งหากมีสารพิษปนเปื้อนในปริมาณสูง อาจทำให้เกิดการตกค้างจนไม่สามารถที่จะกรองให้ได้มาตราฐานในกระบวนการผลิตน้ำประปาแบบปกติได้',
    cite: {
      creator: {
        th: 'การประปาส่วนภูมิภาค',
        en: 'Provincial Waterworks Authority',
      },
      title: {
        th: 'แหล่งน้ำดิบของการประปาส่วนภูมิภาค',
        en: 'Raw water sources of the Provincial Waterworks Authority',
      },
      described: true,
      source_url: 'https://opendata.pwa.co.th/sq/dataset/d_c02_004/resource/682a218b-07ff-45ea-bad2-25893c4e91ce',
      license: 'Open Data Common',
      retrieved_at: '2026-11-27',
    },
    methodology: {
      th: 'อ่านพิกัดละติจูด/ลองจิจูด (WGS 84) จากแหล่งข้อมูล แล้วแสดงผลเป็นจุดโดยไม่ได้แปลงข้อมูลเพิ่มเติม',
      en: 'Latitude/longitude (WGS 84) read from the source and shown as points without further processing.',
    },
  },

  {
    id: 'mines',
    icon: Pickaxe,
    categories: {
      field: 'Method',
      labels: {
        'Heap Leach': { th: 'ชะละลายแบบกองแร่ (Heap Leach)', en: 'Heap leach' },
        'Alluvial Mining': { th: 'เหมืองลานแร่ (Alluvial)', en: 'Alluvial mining' },
        'In-situ Leaching': { th: 'ชะละลายในชั้นแร่ (In-situ)', en: 'In-situ leaching' },
        Unknown: { th: 'ไม่ทราบวิธี', en: 'Unknown' },
      },
    },
    name: { th: 'เหมืองแร่', en: 'Mines' },
    group: 'sources',
    file: 'mines-2026-stimson.csv',
    visible: false,
    color: '#927a39',
    note: 'แหล่งเหมืองที่อาจเป็นแหล่งกำเนิดสารพิษที่อยู่ต้นน้ำก่อนที่จะปนเปื้อนในแหล่งน้ำและเข้าสู่พรมแดนประเทศไทย',
    cite: {
      creator: 'Stimson Center',
      title: 'Mine sites in the Mekong region mapped from Planet Labs satellite imagery',
      described: true,
      source_url: 'https://experience.arcgis.com/experience/2aff9a41cec14a50ac284ff989a5fdc2',
      retrieved_at: '2026-11-27',
    },
    methodology: {
      th: 'อ่านพิกัดละติจูด/ลองจิจูด (WGS 84) จากแหล่งข้อมูล แล้วแสดงผลเป็นจุดโดยไม่ได้แปลงข้อมูลเพิ่มเติม มีทั้งสิ้น 841 จุด มาจาก Stimson Center/Planet Labs 751 จุด Shan Human Rights Foundation 89 จุด (87 + 1 + 1 จากรายงาน 3 ฉบับ) และไม่ระบุแหล่ง 1 จุด (ตามคอลัมน์ Source)',
      en: 'Latitude/longitude (WGS 84) read from the source and shown as points without further processing. 841 points in total: 751 from Stimson Center/Planet Labs, 89 from the Shan Human Rights Foundation (87 + 1 + 1 from three reports) and 1 without a source (per the Source column).',
    },
  },

  {
    id: 'landfills',
    icon: Trash2,
    categories: { field: 'Disposal Process' },
    name: { th: 'สถานที่กำจัดขยะ', en: 'Waste disposal sites (PCD 2024)' },
    group: 'sources',
    file: 'landfills-2024-pcd.csv',
    visible: false,
    color: '#475c44',
    note: 'สถานที่กำจัดขยะภายในประเทศ จากสถิติโดยกรมควบคุมมลพิษพบว่า 1 ใน 3 ของประเทศไม่ได้กำจัดขยะถูกต้องตามหลักวิชาการที่กรมควบคุมมลพิษกำหนดเกณฑ์เอาไว้ โดยมีความเสี่ยงที่จะปนเปื้อนสารพิษ',
    cite: {
      creator: {
        th: 'กรมควบคุมมลพิษ',
        en: 'Pollution Control Department',
      },
      title: {
        th: 'ข้อมูลสถานที่กำจัดขยะมูลฝอย ปี 2567',
        en: 'Municipal solid waste disposal sites, 2024',
      },
      described: true,
      source_url: 'https://thaimsw.pcd.go.th/report_map.php',
      retrieved_at: '2026-11-26',
    },
    methodology: {
      th: 'อ่านพิกัดละติจูด/ลองจิจูด (WGS 84) จากแหล่งข้อมูล แล้วแสดงผลเป็นจุดโดยไม่ได้แปลงข้อมูลเพิ่มเติม',
      en: 'Latitude/longitude (WGS 84) read from the source and shown as points without further processing.',
    },
  },

  {
    id: 'factories',
    icon: Factory,
    categories: {
      field: 'category',
      labels: {
        waste: { th: 'บำบัด/กำจัดของเสีย', en: 'Waste treatment' },
        metal: { th: 'โลหะ', en: 'Metal' },
        chemical: { th: 'เคมี', en: 'Chemical' },
        textile: { th: 'สิ่งทอ/ฟอกย้อม', en: 'Textile & dyeing' },
        electronics: { th: 'อิเล็กทรอนิกส์', en: 'Electronics' },
        petroleum: { th: 'ปิโตรเลียม', en: 'Petroleum' },
        pulp: { th: 'เยื่อกระดาษ', en: 'Pulp & paper' },
      },
    },
    name: { th: 'โรงงานประเภทที่เกี่ยวข้องกับสารเคมี (กรอ.)', en: 'Factories in chemical-related categories (DIW)' },
    group: 'sources',
    file: 'factories-2026-diw.points.csv',
    color: '#690d33',
    visible: false,
    note: {
      th: 'โรงงานที่ได้รับอนุญาตซึ่งประเภทหรือกิจกรรมที่จดทะเบียนเกี่ยวข้องกับสารเคมี เช่น ชุบโลหะ ฟอกย้อม หรือบำบัดของเสีย บริเวณนิคมอุตสาหกรรมเป็นพื้นที่ที่อาจเกิดการปนเปื้อนได้ การอยู่ในชั้นข้อมูลนี้ไม่ใช่หลักฐานว่าโรงงานใดก่อมลพิษหรือกระทำผิด',
      en: 'Licensed factories whose registered type or activity involves chemicals, such as metal plating, dyeing or waste treatment. Industrial areas are places where contamination could occur. Being in this layer is not evidence that any factory is polluting or breaking the law.',
    },
    cite: {
      creator: {
        th: 'กรมโรงงานอุตสาหกรรม',
        en: 'Department of Industrial Works',
      },
      title: {
        th: 'ทะเบียนโรงงาน',
        en: 'Factory register',
      },
      described: true,
      retrieved_at: '2026-11-27',
    },
    methodology: {
      th: 'รวมไฟล์รายภาคจากแหล่งข้อมูล คัดเฉพาะโรงงาน 7 ประเภทที่เกี่ยวข้องกับสารพิษในแหล่งน้ำ ได้แก่ โรงงานบำบัดของเสีย โลหะ เคมี สิ่งทอ อิเล็กทรอนิกส์ ปิโตรเลียม และเยื่อกระดาษ ตามประเภทและกิจกรรมของโรงงาน จากนั้นลบชื่อและที่อยู่ของโรงงานออก การคัดเลือกอิงจากประเภทและกิจกรรมที่จดทะเบียนเท่านั้น ไม่ได้อิงจากผลตรวจวัดการปล่อยมลพิษหรือประวัติการกระทำผิด',
      en: 'Regional files from the source merged and filtered to 7 factory categories linked to toxic substances in water (waste treatment, metal, chemical, textile, electronics, petroleum and pulp) by factory type and activity. Names and addresses were then removed. Selection is based only on registered type and activity, not on measured emissions or any record of violations.',
    },
  },

  {
    id: 'illegal-waste',
    icon: Biohazard,
    name: { th: 'แหล่งของเสียที่มีรายงานข่าวว่าผิดกฎหมาย', en: 'Reported illegal waste sites (news)' },
    group: 'sources',
    file: 'illegal-waste-2026-compiled.csv',
    visible: false,
    color: '#171717',
    note: {
      th: 'ตำแหน่งที่มีรายงานข่าวว่ามีการเก็บ ทิ้ง หรือแปรรูปของเสียโดยไม่ได้รับอนุญาต ข้อมูลทั้งหมดสรุปจากรายงานข่าว และการแถลงของหน่วยงานรัฐ (ดูรายการอ้างอิง) หลายเคสยังอยู่ระหว่างการตรวจสอบหรือดำเนินคดี และยังไม่มีคำพิพากษาถึงที่สุด การแสดงบนแผนที่ไม่ได้หมายความว่าบุคคลหรือบริษัทใดกระทำความผิด ตำแหน่งเป็นค่าโดยประมาณ หากพบข้อมูลคลาดเคลื่อน หรือผิดพลาดประการใด โปรดแจ้งทีมงานเพื่อแก้ไข',
      en: 'Places where news reports describe waste being stored, dumped or processed without permission. Everything shown is summarised from news reports and official statements (see references). Many cases are still under investigation or before the courts, with no final judgment; being shown on this map does not mean any person or company has broken the law. Locations are approximate. If something is wrong, please tell us and we will correct it.',
    },
    cite: [
      // sites 1
      {
        type: 'news',
        title: 'DSI to probe Chinese firm in Prachin Buri for possessing 8,000 tonnes of electronic waste',
        publisher: 'Nation Thailand',
        published: '2025-06',
        source_url: 'https://www.nationthailand.com/news/general/40051412',
        retrieved_at: '2026-11-29',
      },
      // sites 1, 16
      {
        type: 'news',
        title: 'Three arrested for allegedly smuggling e-waste from closed Chinese factory',
        publisher: 'Nation Thailand',
        published: '2025-08-14',
        source_url: 'https://www.nationthailand.com/news/general/40054026',
        retrieved_at: '2026-11-29',
      },
      // sites 16
      {
        type: 'news',
        title: 'Police halt illegal electronic waste transport in Prachin Buri',
        publisher: 'The Thaiger',
        source_url:
          'https://thethaiger.com/hot-news/crime/police-halt-illegal-electronic-waste-transport-in-prachin-buri',
        retrieved_at: '2026-11-29',
      },
      // sites 2
      {
        type: 'news',
        title: 'Prachinburi governor shuts illegal e-waste plant in forest reserve',
        publisher: 'Khaosod English',
        published: '2026-08-08',
        source_url:
          'https://www.khaosodenglish.com/tech/2026/08/08/prachinburi-governor-shuts-illegal-e-waste-plant-in-forest-reserve/',
        retrieved_at: '2026-11-29',
      },
      // sites 3
      {
        type: 'news',
        title: 'Thailand monitors Prachin Buri floodwater for toxic contamination',
        publisher: 'Nation Thailand',
        published: '2026-10',
        source_url: 'https://www.nationthailand.com/news/general/40071879',
        retrieved_at: '2026-11-29',
      },
      // sites 3
      {
        type: 'news',
        title: "Thai floods expose waste pollution in 'garbage dump' region",
        publisher: 'The Star (AFP)',
        published: '2026-11-19',
        source_url:
          'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/11/19/thai-floods-expose-waste-pollution-in-039garbage-dump039-region',
        retrieved_at: '2026-11-29',
      },
      // sites 4, 17
      {
        type: 'news',
        title: 'Chachoengsao raid uncovers over 6,000 tonnes of industrial waste',
        publisher: 'Nation Thailand',
        published: '2026-11',
        source_url: 'https://www.nationthailand.com/news/general/40073679',
        retrieved_at: '2026-11-29',
      },
      // sites 5
      {
        type: 'news',
        title: 'Cops raid shady electronic waste plant',
        publisher: 'Bangkok Post',
        published: '2018-05',
        source_url: 'https://bangkokpost.com/news/environment/1472601/cops-raid-shady-electronic-waste-plant',
        retrieved_at: '2026-11-29',
      },
      // sites 6
      {
        type: 'news',
        title: 'Thai officials raid illegal e-waste facility, arrest two Chinese nationals',
        publisher: 'Khaosod English',
        published: '2025-01-26',
        source_url:
          'https://www.khaosodenglish.com/news/2025/01/26/thai-officials-raid-illegal-e-waste-facility-arrest-two-chinese-nationals/',
        retrieved_at: '2026-11-29',
      },
      // sites 7
      {
        type: 'news',
        title: 'Trail of debris leads to 1,200-ton e-waste seizure at Chinese factory',
        publisher: 'Khaosod English',
        published: '2025-01-06',
        source_url:
          'https://www.khaosodenglish.com/featured/2025/01/06/trail-of-debris-leads-to-1200-ton-e-waste-seizure-at-chinese-factory/',
        retrieved_at: '2026-11-29',
      },
      // sites 8
      {
        type: 'news',
        title: 'Thailand raids illegal e-waste plant run by Chinese operators',
        publisher: 'Chiang Rai Times',
        source_url:
          'https://www.chiangraitimes.com/thailand-news/thailand-raids-illegal-e-waste-plant-run-by-chinese-operators/',
        retrieved_at: '2026-11-29',
      },
      // sites 9
      {
        type: 'news',
        title: 'Two Chinese-owned factories in Samut Sakhon raided',
        publisher: 'Nation Thailand',
        published: '2025-02',
        source_url: 'https://www.nationthailand.com/news/general/40046155',
        retrieved_at: '2026-11-29',
      },
      // sites 11
      {
        type: 'news',
        title: 'Rayong raid finds at least 2,500 tonnes of e-waste and scrap',
        publisher: 'Nation Thailand',
        published: '2026-10',
        source_url: 'https://www.nationthailand.com/news/general/40072391',
        retrieved_at: '2026-11-29',
      },
      // sites 12
      {
        type: 'news',
        title: 'Rayong factory told to pay 1.3bn baht compensation for poisoning farmland',
        publisher: 'Nation Thailand',
        source_url: 'https://nationthailand.com/in-focus/40002109',
        retrieved_at: '2026-11-29',
      },
      // sites 12
      {
        type: 'news',
        title: 'Chemical fires still burning at deserted Rayong plant as 67 locals treated',
        publisher: 'Nation Thailand',
        published: '2024',
        source_url: 'https://www.nationthailand.com/news/general/40037460',
        retrieved_at: '2026-11-29',
      },
      // sites 13
      {
        type: 'news',
        title: 'Illegal waste found in Rayong factories, two sites shut down',
        publisher: 'ASEAN Now',
        source_url: 'https://aseannow.com/topic/1377701-illegal-waste-found-in-rayong-factories-two-sites-shut-down/',
        retrieved_at: '2026-11-29',
      },
      // sites 14
      {
        type: 'news',
        title: 'Thai customs reports 9,670 tonnes of imported waste seized in 11 months',
        publisher: 'Nation Thailand',
        source_url: 'https://www.nationthailand.com/news/general/40072784',
        retrieved_at: '2026-11-29',
      },
      // sites 15
      {
        type: 'news',
        title: 'Illegal e-scrap imports blocked in Malaysia, Thailand',
        publisher: 'Resource Recycling',
        published: '2025-05-29',
        source_url:
          'https://resource-recycling.com/e-scrap/2025/05/29/illegal-e-scrap-imports-blocked-in-malaysia-thailand/',
        retrieved_at: '2026-11-29',
      },
      // sites 18
      {
        type: 'news',
        title: 'Rare earth rush in Myanmar blamed for toxic river spillover into Thailand',
        publisher: 'Mongabay',
        published: '2025-06',
        source_url:
          'https://news.mongabay.com/2025/06/rare-earth-rush-in-myanmar-blamed-for-toxic-river-spillover-into-thailand/',
        retrieved_at: '2026-11-29',
      },
    ],
    methodology: {
      th: 'ทีมงานรวบรวมรายชื่อสถานที่จากรายงานข่าว (ดูรายการอ้างอิง) อ่านพิกัดละติจูด/ลองจิจูด (WGS 84) แล้วแสดงผลเป็นจุดโดยไม่ได้แปลงข้อมูลเพิ่มเติม ตำแหน่งเป็นค่า "โดยประมาณ" ตามรายงานข่าว',
      en: 'Sites compiled by the team from news reports (see references). Latitude/longitude (WGS 84) shown as points without further processing; locations are approximate, as reported in the news.',
    },
  },

  {
    id: 'water-quality',
    name: { th: 'คุณภาพน้ำผิวดิน (WQI) กรมควบคุมมลพิษ', en: 'Surface water quality (WQI, PCD)' },
    group: 'monitoring',
    file: 'water-quality-2026-pcd.geojson',
    color: '#0f766e',
    timeline: true,
    note: {
      th: 'ดัชนีคุณภาพน้ำ (WQI) ของแต่ละจุดตรวจวัด ที่วัดประมาณ 4 ครั้งต่อปี เลื่อนแถบเวลาด้านล่างเพื่อดูการเปลี่ยนแปลง ข้อมูลโลหะหนักและสารหนูในชุดข้อมูลนี้ยังว่างอยู่\n\nหมายเหตุเกี่ยวกับค่า WQI: แผนที่นี้มีการอ้างอิงค่าดัชนีคุณภาพน้ำ (WQI) ซึ่งใช้ประเมินคุณภาพน้ำผิวดินโดยรวม อย่างไรก็ตาม การคำนวณ WQI ไม่ได้ครอบคลุมการตรวจวัดสารหนู (Arsenic) โดยตรง ดังนั้น แม้แหล่งน้ำจะมีค่า WQI อยู่ในเกณฑ์ดี ก็ไม่ได้หมายความว่าจะปราศจากการปนเปื้อนของสารหนูหรือสารพิษชนิดอื่น ๆ',
      en: 'Water Quality Index (WQI) per monitoring station, about 4 rounds a year. Slide the timeline at the bottom to see how it changes. Heavy-metal and arsenic columns in this dataset are still empty.\n\nA note on WQI: This map uses the Water Quality Index (WQI) to assess overall surface water quality. However, WQI is not calculated from arsenic measurements. A river with a good WQI is therefore not necessarily free of arsenic or other toxic substances.',
    },
    cite: {
      creator: {
        th: 'กรมควบคุมมลพิษ',
        en: 'Pollution Control Department',
      },
      title: {
        th: 'ข้อมูลคุณภาพน้ำแหล่งน้ำผิวดิน สถานีตรวจวัดแบบเก็บตัวอย่าง ปี 2567–2569',
        en: 'Surface water quality data, manual monitoring stations, 2024–2026',
      },
      described: true,
      source_url: 'https://iwis.pcd.go.th/dashboard',
      retrieved_at: '2026-11-27',
    },
    methodology: {
      th: 'รวมไฟล์จากแหล่งข้อมูลให้ได้รอบการตรวจวัดช่วงปี 2567–2569 ใช้ค่า WQI ของแต่ละรอบ จับคู่พิกัดสถานีจากรายชื่อสถานีของระบบ IWIS ด้วยรหัสสถานีตรวจวัด ได้พิกัดทั้งสิ้น 523 สถานี อีก 62 สถานียังไม่มีพิกัด แล้วแบ่งค่า WQI เป็น 5 ระดับตามเกณฑ์กรมควบคุมมลพิษ',
      en: 'Files from the source merged into the measurement rounds of 2024–2026 (B.E. 2567–2569); the WQI of each round kept; station coordinates matched from the IWIS station list by station code, locating 523 stations, with 62 still without coordinates; WQI split into the 5 classes of the Pollution Control Department.',
    },
  },
  {
    id: 'monitoring',
    icon: FlaskConical,
    categories: { field: 'แม่น้ำ' },
    name: { th: 'จุดตรวจวัดคุณภาพน้ำ เชียงราย', en: 'River monitoring stations – Chiang Rai' },
    group: 'monitoring',
    file: 'river-monitoring-2026-aicare.csv',
    visible: false,
    color: '#ff0037',
    note: 'สารหนูในแม่น้ำสายเกินค่ามาตรฐานทุกรอบตรวจ (เม.ย. 2568 – ก.ย. 2569) มากับตะกอนแขวนลอยเป็นหลัก (เฉลี่ย 69% ของสารหนูทั้งหมด ช่วง 52–82% จาก 10 ตัวอย่าง) และพุ่งถึง 28.4 เท่าของค่ามาตรฐานในช่วงน้ำหลาก, ราว 1 ใน 3 ของสารหนูส่วนเกินอธิบายได้ด้วยเหมืองแร่หายาก ขณะที่ส่วนใหญ่ (ราว 2 ใน 3) มาจากเหมืองแร่ประเภทซัลไฟด์ เช่น เหมืองทองคำ',
    cite: {
      type: 'webpage',
      creator: {
        th: 'กลุ่มวิจัย AI CARE มหาวิทยาลัยนเรศวร',
        en: 'AI CARE Research Cluster, Naresuan University',
      },
      title: {
        th: 'การติดตามคุณภาพน้ำแม่น้ำสาย ตอนที่ 1',
        en: 'Sai River monitoring, episode 1',
      },
      described: true,
      source_url: 'https://ai-care-research.re-groups.com/Sai_River/ep1/#summary',
      retrieved_at: '2026-11-27',
    },
    methodology: {
      th: 'อ่านพิกัดละติจูด/ลองจิจูด (WGS 84) จากแหล่งข้อมูล แล้วแสดงผลเป็นจุดโดยไม่ได้แปลงข้อมูลเพิ่มเติม',
      en: 'Latitude/longitude (WGS 84) read from the source and shown as points without further processing.',
    },
  },
]
