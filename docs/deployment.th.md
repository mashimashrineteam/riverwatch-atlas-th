# การเผยแพร่และ CI

[English](deployment.md) · **ภาษาไทย**

```
feature branch ──pull request──▶ GitHub Actions (CI): format, lint, build, ตรวจ 25 MiB
                                  Cloudflare Pages: เว็บทดสอบ (preview) ของ PR
merge เข้า main ────────────────▶   Cloudflare Pages: เผยแพร่เว็บจริง
ทุกวัน 06:00 (เวลาไทย) ──────────▶ GitHub Actions (News): อัปเดต public/data/news.json, commit ถ้าเปลี่ยน → เผยแพร่
```

**ไม่มี API และไม่มีเซิร์ฟเวอร์ใด ๆ** ในเฟสนี้เว็บทำงานเป็น Static Cloudflare Pages ไม่มีการเก็บ secret
ใน repository หรือใน GitHub 

Cloudflare Pages จำกัดแต่ละไฟล์ไว้ที่ **25 MiB** ไฟล์ที่ใหญ่ที่สุดตอนนี้คือ `tiles/rice-2026-ldd.pmtiles` (~18 MiB)
`npm run check:size` และ CI จะ fail ก่อนที่การเผยแพร่จะพัง

## การตั้งค่า Cloudflare Pages

- คำสั่งบิลด์ `npm run build` โฟลเดอร์ result จะเป็น `dist`
- เว็บไซต์อยู่ที่ **https://riverwatchth.org/** ซึ่งเป็นค่าเริ่มต้นของ `SITE_URL` ใน `vite.config.js`  
- [`public/_headers`](../public/_headers) กำหนด header ด้านแคชและความปลอดภัย
  - `/assets/*` และ `/fonts/*`: แคช 1 ปี (ชื่อไฟล์เปลี่ยนเมื่อเนื้อหาเปลี่ยน)
  - `/data/*`: แคช 1 ชั่วโมง แล้วรีเฟรชเบื้องหลัง ข้อมูลที่อัปเดตจึงปรากฏภายในประมาณ 1 ชั่วโมง
  - ทุกหน้า: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- [`public/404.html`](../public/404.html): เมื่อมีไฟล์นี้ Cloudflare Pages จะตอบลิงก์ที่ไม่มีอยู่ด้วยหน้านี้และสถานะ **404**
  จริง แทนที่จะแสดงแผนที่ในทุกที่อยู่ (โหมด single-page app)

## CI (GitHub Actions)

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) รันทุกครั้งที่ push เข้า `main` และทุก pull request:
`npm ci`, `npm run format:check` (Prettier), `npm run lint` (ESLint), ตรวจไวยากรณ์ของ `scripts/`, `npm run build`
และ `npm run check:size` ไม่ต้องใช้ secret

[`.github/workflows/news.yml`](../.github/workflows/news.yml) รัน `node scripts/news.mjs` ทุกวัน (และสั่งรันเองได้จากแท็บ
Actions) แล้ว commit `public/data/news.json` เฉพาะเมื่อข่าวเปลี่ยน ซึ่งจะทำให้ Cloudflare เผยแพร่ใหม่ ต้องเปิดสิทธิ์
"Read and write permissions" ของ workflow ในการตั้งค่า Repository

## Branch, commit และ release

- ทำงานบน branch (`feature/…`, `fix/…`, `data/…`) เปิด pull request เข้า `main` แล้ว merge เมื่อตรวจสอบ CI ผ่าน
- แยกการอัปเดตข้อมูล (`public/data/`) เป็น commit ของตัวเอง เช่น `data: update rice fields 2027`
- กำหนดเวอร์ชันด้วย tag: `npm version minor` (หรือ `patch`/`major`) จะอัปเดต `package.json` และสร้าง tag `vX.Y.Z`
  จากนั้น `git push --follow-tags` แล้วสร้าง GitHub Release อธิบายการเปลี่ยนแปลงและการอัปเดตข้อมูล
