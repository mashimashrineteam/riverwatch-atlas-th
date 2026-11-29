# แหล่งข้อมูลและสัญญาอนุญาต

[English](data-sources.md) · **ภาษาไทย**

**โค้ด** ใช้สัญญาอนุญาต MIT ส่วน **ข้อมูล** ใน `public/data/` มาจากหน่วยงานด้านล่างและยังคงอยู่ภายใต้เงื่อนไขของแต่ละแหล่ง
โปรดให้เครดิตทุกแหล่งเมื่อนำข้อมูลไปใช้ต่อ

## วิธีการอ้างอิง

RiverWatch Atlas TH เป็นทั้งการนำเสนอข้อมูลด้วยภาพและการบูรณาการข้อมูลภูมิสารสนเทศ จึงเก็บข้อมูล 3 ส่วน:

- **รายการอ้างอิง** มีการอ้างอิงแบบ APA 7 ของชุดข้อมูล รายงาน และบทความวิจัยต้นฉบับ สร้างจาก `cite`
  ของแต่ละชั้นข้อมูลใน `src/config/layers.config.js` และแสดงในการ์ด "อ่านต่อ" และแผง 📖 แหล่งข้อมูลและการอ้างอิง
  ดูฟิลด์ได้ที่[เพิ่มชั้นข้อมูล](adding-a-layer.th.md#การอ้างอิง)
- **เครดิตข้อมูล** เครดิตแบบย่อของแต่ละชั้นข้อมูล (ผู้จัดทำ · สัญญาอนุญาต พร้อมลิงก์) ในปุ่ม ⓘ บนแผนที่
- **วิธีการ (Methodology)** วิธีที่เราจัดการกับแต่ละชุดข้อมูล (ตัด กรอง ลบ ลดรายละเอียด เป็นต้น) ใน `methodology` ของแต่ละชั้นข้อมูล
  และใน [data-pipeline.th.md](data-pipeline.th.md)

แยก `publication_year` (ปีที่ผู้จัดทำเผยแพร่) ออกจาก `retrieved_at` (วันที่เราดาวน์โหลด) เมื่อไม่ทราบปีที่เผยแพร่
การอ้างอิงจะใช้ `(n.d.)` พร้อมวันที่สืบค้น

> ทีมงานตรวจสอบเงื่อนไขของข้อมูลหน่วยงานรัฐไทยแล้ว (29 พ.ย. 2569) ช่องที่ระบุ **–** ยังไม่มีลิงก์แหล่งที่มา ผู้จัดทำ
> หรือเงื่อนไขที่ยืนยันแล้ว โปรดเติมให้ครบ (ทั้งในไฟล์นี้และใน `cite` ของ `src/config/layers.config.js`) ก่อนนำไปใช้

## ชั้นข้อมูล

| ชั้นข้อมูล | ผู้จัดทำ | ลิงก์ | เงื่อนไข |
| --- | --- | --- | --- |
| แม่น้ำ | HydroRIVERS v1.0, HydroSHEDS อ้างอิง Lehner, B., & Grill, G. (2013), _Hydrological Processes, 27_(15), 2171–2186, https://doi.org/10.1002/hyp.9740 | https://www.hydrosheds.org/products/hydrorivers | **HydroSHEDS v1 License Agreement (© WWF)** ไม่ใช่ CC BY — ดูหมายเหตุด้านล่าง |
| ทะเลสาบและอ่างเก็บน้ำ | HydroLAKES v1.0, HydroSHEDS อ้างอิง Messager, M. L., et al. (2016), _Nature Communications, 7_, Article 13603, https://doi.org/10.1038/ncomms13603 | https://www.hydrosheds.org/products/hydrolakes | **CC BY 4.0** |
| คลอง | © OpenStreetMap contributors ผ่าน HOT export (15 พ.ย. 2569) | https://www.openstreetmap.org/copyright | **ODbL 1.0** — ดูหมายเหตุด้านล่าง |
| ประชากร 2025 | WorldPop, constrained R2025A v1 (100 ม.) | https://www.worldpop.org | **CC BY 4.0** |
| พื้นที่น้ำบาดาล หน่วยศิลาอุทกวิทยา | กรมทรัพยากรน้ำบาดาล (ทบ.) | https://datum.dgr.go.th/mapgroundwater/ | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต |
| พื้นที่ศักยภาพแร่ | กรมทรัพยากรธรณี (ทธ.) | – | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต |
| เหมืองแร่ | Stimson Center / Planet Labs (751 จุด) และ Shan Human Rights Foundation (89 จุด จากรายงาน 3 ฉบับ: 87 + 1 + 1, https://shanhumanrights.org/) และไม่ระบุแหล่ง 1 จุด | https://experience.arcgis.com/experience/2aff9a41cec14a50ac284ff989a5fdc2 | ใช้ได้ฟรีโดยให้เครดิต Stimson Center (ตาม FAQ ของแดชบอร์ด) ภาพถ่ายดาวเทียม © Planet Labs ส่วน Shan Human Rights Foundation: – |
| สถานที่กำจัดขยะ 2567 | กรมควบคุมมลพิษ (คพ.) | https://thaimsw.pcd.go.th/report_map.php | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต |
| โรงงานประเภทที่เกี่ยวข้องกับสารเคมี | กรมโรงงานอุตสาหกรรม (กรอ.) ทะเบียนโรงงาน | – | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต คัดกรองแล้ว และตัดชื่อกับที่อยู่ออก คัดเลือกจากประเภท/กิจกรรมที่จดทะเบียนเท่านั้น ไม่ใช่หลักฐานการก่อมลพิษ |
| แหล่งน้ำดิบ กปภ. | การประปาส่วนภูมิภาค (กปภ.) ข้อมูลเปิด | https://opendata.pwa.co.th/sq/dataset/d_c02_004/resource/682a218b-07ff-45ea-bad2-25893c4e91ce | **Open Data Common** (ตามหน้าชุดข้อมูล) |
| สถานีติดตามแม่น้ำ เชียงราย | กลุ่มวิจัย AI CARE มหาวิทยาลัยนเรศวร (แม่น้ำสาย) | https://ai-care-research.re-groups.com/Sai_River/ep1/#summary | – (หน้าเว็บไม่ระบุสัญญาอนุญาต ขออนุญาตจากผู้จัดทำ) |
| คุณภาพน้ำผิวดิน (WQI) 2567–2569 | กรมควบคุมมลพิษ (คพ.) สถานีตรวจวัดแบบเก็บตัวอย่างใน IWIS พิกัดสถานีจากรายชื่อสถานีของ IWIS | https://iwis.pcd.go.th | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต คอลัมน์โลหะหนักและสารหนูในข้อมูลที่ส่งออกยังว่างอยู่ |
| นาข้าว | Agri-Map Online (กรมพัฒนาที่ดิน) | https://agrimap-online.ldd.go.th/map | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต |
| ฟาร์มปลาและฟาร์มกุ้ง | – (ลิงก์ข้อมูลคือ Agri-Map Online (กรมพัฒนาที่ดิน) บันทึกก่อนหน้าระบุว่าเป็นฟาร์มที่ขึ้นทะเบียนกับกรมประมง) | https://agrimap-online.ldd.go.th/map | **ข้อมูลหน่วยงานรัฐไทย** ยืนยันแล้วว่าใช้ได้โดยให้เครดิต |
| แหล่งของเสียที่มีรายงานข่าวว่าผิดกฎหมาย | ทีมงานรวบรวมจากรายงานข่าว ทุกบทความอ้างอิงไว้ใน `cite` ของชั้นข้อมูล | ดูรายการอ้างอิงของชั้นข้อมูล | ข้อเท็จจริงจากรายงานข่าว ไม่ได้คัดลอกเนื้อหาบทความ |
| ข่าว | ผลการค้นหาจาก Google News (เฉพาะหัวข้อ ลิงก์ แหล่งข่าว และวันที่) | https://news.google.com | ลิงก์ไปยังบทความของสำนักข่าว ไม่ได้คัดลอกเนื้อหาบทความ |

**แผนที่ฐานและไฟล์ประกอบ** (โหลดจากบุคคลที่สามหรือรวมไว้ในโปรเจกต์):

| ไฟล์ประกอบ | เงื่อนไข |
| --- | --- |
| OpenStreetMap standard tiles (`tile.openstreetmap.org`) | © OpenStreetMap contributors (ODbL) อยู่ภายใต้[นโยบายการใช้ tile ของ OSM](https://operations.osmfoundation.org/policies/tiles/): ใช้งานเบา ๆ ได้ เว็บที่มีผู้เข้าชมมากควรเปลี่ยนไปใช้ผู้ให้บริการ tile เชิงพาณิชย์หรือโฮสต์เอง |
| Esri World Terrain Base | เงื่อนไขของ Esri ให้เครดิต "Esri, USGS, NOAA" |
| ฟอนต์ Noto Sans (`public/fonts/`) | SIL Open Font License 1.1 ผ่าน [protomaps/basemaps-assets](https://github.com/protomaps/basemaps-assets) |
| ไอคอน | [Lucide](https://lucide.dev) สัญญาอนุญาต ISC |

## อ่านเพิ่มเติมเรื่องการอ้างอิงข้อมูล

1. Purdue OWL — APA electronic sources
2. Harvard — guidelines for citing data
3. ICPSR — how to cite data correctly
4. APA Style — data set references

## HydroRIVERS (HydroSHEDS v1 License)

HydroRIVERS เผยแพร่ภายใต้ HydroSHEDS v1 License Agreement (ภาคผนวก A ของ
[HydroSHEDS Technical Documentation v1.4](https://data.hydrosheds.org/file/technical-documentation/HydroSHEDS_TechDoc_v1_4.pdf))
ไม่ใช่สัญญาอนุญาต Creative Commons ใช้ได้ฟรีทั้งเชิงพาณิชย์และไม่ใช่เชิงพาณิชย์ แต่เผยแพร่ได้เฉพาะเมื่อ
**รวมอยู่ในผลงานที่พัฒนาต่อ ไม่ใช่เป็นชุดข้อมูลเดี่ยว** และทุกการเผยแพร่ต้องมีข้อความนี้ (Exhibit B ต้องคงไว้เป็นภาษาอังกฤษ):

> This product RiverWatch Atlas TH incorporates data from the HydroSHEDS version 1 database which is © World Wildlife Fund, Inc. (2006-2022) and has been used herein under license. WWF has not evaluated the data as altered and incorporated within RiverWatch Atlas TH, and therefore gives no warranty regarding its accuracy, completeness, currency or suitability for any particular purpose. Portions of the HydroSHEDS v1 database incorporate data which are the intellectual property rights of © USGS (2006-2008), NASA (2000-2005), ESRI (1992-1998), CIAT (2004-2006), UNEP-WCMC (1993), WWF (2004), Commonwealth of Australia (2007), and Her Royal Majesty and the British Crown and are used under license. The HydroSHEDS v1 database and more information are available at https://www.hydrosheds.org.

## OpenStreetMap (ODbL)

`public/data/tiles/canals-2026-osm.pmtiles` เป็นฐานข้อมูลที่พัฒนาต่อจาก OpenStreetMap ภายใต้ ODbL ทุกคนใช้ได้โดยให้เครดิต
"© OpenStreetMap contributors" และ **ข้อมูลคลองต้องเปิดให้ใช้ภายใต้ ODbL ต่อไป**  

## ข้อระวังด้าน Data Privacy

- ไฟล์ raw ที่มีข้อมูลส่วนบุคคลเก็บไว้ใน `data/` (git ไม่ติดตาม) และไม่ถูกเผยแพร่
- ชั้นข้อมูลที่เผยแพร่ตัดชื่อบุคคลทั่วไปออกด้วย
- ชั้นข้อมูลโรงงานเก็บเฉพาะประเภทกิจการ ประเภทตาม กรอ. สถานะ และตำบล/อำเภอ/จังหวัด
