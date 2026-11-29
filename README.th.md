<img width="1280" height="320" alt="static-baner" src="https://github.com/user-attachments/assets/7f4f4f9e-5b23-456e-a642-10f2ee113096" />

[English](README.md) · **ภาษาไทย**

[![License](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

# RiverWatch Atlas TH

River Watch Atlas TH (RWATH) คือแผนที่เว็บโอเพนซอร์สที่ติดตามว่าการปนเปื้อนสารหนูและโลหะหนักจากเหมืองแร่และอุตสาหกรรม
สามารถเดินทางไปถึงประชาชน อาหาร และแหล่งน้ำในประเทศไทยได้อย่างไร

<img width="989" height="173" alt="overview-flow" src="https://github.com/user-attachments/assets/e1eb74d3-8151-4415-a2ef-f48ee8920a4c" />

สร้างด้วย Vite, React, Tailwind CSS, MapLibre GL และ PMTiles ทุกอย่างเป็นไฟล์สแตติก ไม่มี Backend
หน้าเว็บเป็นภาษาไทยเป็นหลัก และสลับเป็นภาษาอังกฤษได้

**[riverwatchth.org](https://riverwatchth.org/)**

- **ทัวร์นำชม** วิกฤตแม่น้ำ (5 ฉาก) หรือสำรวจเอง เลือกได้หลังแผนที่โหลดเสร็จ
- **การ์ดชั้นข้อมูล** พร้อมหมวดย่อยและชั้นข้อมูลย่อย สัญลักษณ์สีและไอคอนบนแผนที่ และการ์ด "อ่านต่อ" ที่มีการอ้างอิงแบบ
  APA 7 และวิธีการจัดการข้อมูลของทุกชั้นข้อมูล
- **แถบเวลาคุณภาพน้ำ**: ดัชนีคุณภาพน้ำ (WQI) ของกรมควบคุมมลพิษ 523 สถานี 7 รอบการตรวจวัด (2567–2569)
- **แผงข่าว**: ข่าวมลพิษทางน้ำจาก Google News อัปเดตทุกวันตอนบิลด์
- **แผงแหล่งข้อมูลและการอ้างอิง** รวมทุกชุดข้อมูลในรูปแบบ APA 7

```sh
npm install
npm run dev
```

## เอกสาร

| คู่มือ | เนื้อหา |
| --- | --- |
| [เริ่มต้นใช้งาน](docs/getting-started.th.md) | รันแผนที่บนเครื่อง โครงสร้างโปรเจกต์ |
| [ฟีเจอร์](docs/features.th.md) | ทัวร์ แถบเวลาคุณภาพน้ำ ข่าว การอ้างอิง: ทำงานอย่างไรและแก้ไขอย่างไร |
| [เพิ่มหรือแก้ไขชั้นข้อมูล](docs/adding-a-layer.th.md) | `src/layers.config.js`: การ์ด ชั้นข้อมูลย่อย หมวดย่อย ไอคอน การอ้างอิง |
| [ขั้นตอนการเตรียมข้อมูล](docs/data-pipeline.th.md) | สร้างข้อมูลแผนที่ใหม่จากข้อมูลดิบ (สคริปต์ Node + tippecanoe ใน Docker) |
| [แหล่งข้อมูลและสัญญาอนุญาต](docs/data-sources.th.md) | ที่มาของทุกชุดข้อมูล เงื่อนไขการใช้ และวิธีอ้างอิง |
| [การเผยแพร่และ CI](docs/deployment.th.md) | Cloudflare Pages, การตรวจสอบด้วย GitHub Actions, งานอัปเดตข่าวรายวัน, branch และ release |

ยินดีต้อนรับทุกการมีส่วนร่วม โปรดอ่าน [CONTRIBUTING.th.md](CONTRIBUTING.th.md) ไม่ถนัดเขียนโค้ดหรือไม่มีบัญชี GitHub? แจ้งจุดของเสียหรือข้อมูลผิดพลาดผ่าน [Google Form](https://forms.gle/8GfMscYmRyZTPmxZ8) ได้เลย

## หมายเหตุ

โปรเจกต์นี้สร้างขึ้นระหว่างไลฟ์สตรีม <a href="https://www.youtube.com/live/lv6D71MVuUs?si=G8wRyoIwWV8zDozy">"Hackathon: Building a River Toxicity Map Overnight"</a>
