import { createContext, useContext, useEffect, useState } from 'react'

const STRINGS = {
  th: {
    readMore: 'อ่าน',
    close: 'ปิด',
    loading: 'กำลังโหลด',
    failed: 'โหลดไม่สำเร็จ',
    switchLang: 'English',
    show: 'แสดงชั้นข้อมูล',
    hide: 'ซ่อนชั้นข้อมูล',
    zoom: 'ซูมไปที่ชั้นข้อมูล',
    opacity: 'ระดับความทึบ',
    closePanel: 'ปิด',
    loadingMap: 'กำลังโหลดข้อมูลแผนที่',
    desktopHint: 'แนะนำให้ใช้งานผ่านคอมพิวเตอร์',
    layersWord: 'Layer',
    team: 'เกี่ยวกับเว็บไซต์',
    sourceCode: 'Contribute on GitHub',
    basemap: 'แผนที่ฐาน',
    street: 'แผนที่ถนน (OSM)',
    terrain: 'ภูมิประเทศ (Esri)',
    mapLayers: 'ชั้นข้อมูลบนแผนที่',
    reference: 'แหล่งอ้างอิง',
    license: 'สัญญาอนุญาต',
    methodology: 'วิธีการจัดการข้อมูล',
    copyCitation: 'คัดลอกการอ้างอิง',
    copied: 'คัดลอกแล้ว',
    noSource: 'ยังไม่ระบุแหล่งที่มา',
    references: 'แหล่งข้อมูลและการอ้างอิง',
    referenceList: 'รายการอ้างอิง (APA 7)',
    referencesIntro: 'แหล่งที่มาของทุกชั้นข้อมูลบนแผนที่ ส่วนเครดิตแบบย่อแสดงอยู่ที่ปุ่ม ⓘ มุมขวาล่างของแผนที่',
    projectMethodology:
      'ข้อมูลทุกชั้นใช้ระบบพิกัด WGS 84 และแสดงผลบน Web Mercator ชั้นข้อมูลขนาดใหญ่แปลงเป็น PMTiles ด้วย tippecanoe 2.79.0 ชั้นข้อมูลขนาดเล็กเก็บเป็น TopoJSON หรือ CSV ขั้นตอนเฉพาะของแต่ละชั้นข้อมูล (การกรอง ตัดขอบเขต ลดรายละเอียด และจับคู่ข้อมูล) ดูได้ที่ "อ่านต่อ" ของชั้นข้อมูลนั้น ๆ',
    why: 'รายละเอียด',
    retrieved: 'วันที่ได้รับข้อมูล',
    records: 'จำนวนข้อมูล',
    news: 'ข่าว',
    subcategories: 'หมวดย่อย',
    sampled: 'แสดงบางส่วน',
    aboutMapTitle: 'แผนที่นี้บอกอะไรได้บ้าง',
    aboutMap:
      'แผนที่นี้แสดง "เส้นทางที่อาจเป็นไปได้" ของการปนเปื้อน โดยนำแหล่งที่อาจก่อมลพิษ ทางน้ำ และพื้นที่ที่อาจได้รับผลกระทบมาวางซ้อนกัน การอยู่ใกล้กันบนแผนที่ไม่ได้แปลว่าเกิดการปนเปื้อนจริงหรือมีผู้กระทำผิด ค่าที่ตรวจวัดจริงมีเฉพาะในชั้นข้อมูลจุดตรวจวัด ดูแหล่งที่มาและข้อจำกัดของแต่ละชั้นข้อมูลได้ที่ "อ่านต่อ"',
    source: 'ที่มา',
    wqiNote: 'WQI ไม่ได้รวมค่าสารหนูและโลหะหนัก',
    wqiNoteTitle: 'หมายเหตุเกี่ยวกับค่า WQI',
    wqiNoteLong:
      'แผนที่นี้มีการอ้างอิงค่าดัชนีคุณภาพน้ำ (WQI) ซึ่งใช้ประเมินคุณภาพน้ำผิวดินโดยรวม อย่างไรก็ตาม การคำนวณ WQI ไม่ได้ครอบคลุมการตรวจวัดสารหนู (Arsenic) โดยตรง ดังนั้น แม้แหล่งน้ำจะมีค่า WQI อยู่ในเกณฑ์ดี ก็ไม่ได้หมายความว่าจะปราศจากการปนเปื้อนของสารหนูหรือสารพิษชนิดอื่น ๆ',
    loadingProgress: 'ความคืบหน้าการโหลด',
    toggleLayer: '{action}: {name}',
    showing: 'กำลังแสดง',
    hiddenSub: 'ซ่อน {n} หมวด',
    nothingShown: 'ยังไม่ได้เลือกชั้นข้อมูล',
    wqiTitle: 'คุณภาพน้ำผิวดิน (WQI)',
    round: 'ครั้งที่',
    play: 'เล่น',
    pause: 'หยุด',
    tour: 'พาชมเรื่องราว',
    explore: 'สำรวจด้วยตัวเอง',
    tourPrompt: 'ให้เราพาชมเรื่องราวของวิกฤตแม่น้ำเป็นพิษ หรือจะสำรวจแผนที่ด้วยตัวเอง',
    scene: 'ฉากที่',
    next: 'ถัดไป',
    back: 'ย้อนกลับ',
    skipTour: 'ข้ามไปสำรวจเอง',
    startExplore: 'เริ่มสำรวจ',
    playTour: 'ชมเรื่องราวอีกครั้ง',
    newsTitle: 'ข่าวสารพิษและมลพิษทางน้ำ',
    newsAbout: 'รวบรวมจาก Google News ย้อนหลัง 30 วัน อัปเดตล่าสุด {date}',
    newsTotal: 'ข่าวทั้งหมด',
    newsSources: 'แหล่งข่าว',
    newsWeek: '7 วันล่าสุด',
    newsSearch: 'ค้นหาข่าว เช่น สารหนู แม่น้ำกก',
    newsCategory: 'ประเภทข่าว',
    newsAll: 'ทุกประเภท',
    newsEmpty: 'ไม่พบข่าวที่ตรงกับเงื่อนไข',
    newsCategories: { arsenic: 'สารหนู / สารพิษ', heavy: 'โลหะหนัก', industrial: 'อุตสาหกรรม', river: 'มลพิษทางน้ำ' },
    groups: {
      sources: 'แหล่งที่อาจกำเนิดการปนเปื้อน',
      transport: 'ช่องทางที่อาจนำพาสารมลพิษ',
      monitoring: 'จุดตรวจวัด',
      exposure: 'พื้นที่เปราะบางต่อผลกระทบ',
      population: 'ประชากร',
      other: 'อื่น ๆ',
    },
  },
  en: {
    readMore: 'Read more',
    close: 'Close',
    loading: 'Loading',
    failed: 'Failed to load',
    switchLang: 'ภาษาไทย',
    show: 'Show layer',
    hide: 'Hide layer',
    zoom: 'Zoom to layer',
    opacity: 'Opacity',
    closePanel: 'Close',
    loadingMap: 'Loading map data',
    desktopHint: 'Best viewed on a computer',
    layersWord: 'layers',
    team: 'Team',
    sourceCode: 'Source code on GitHub',
    basemap: 'Basemap',
    street: 'Streets (OSM)',
    terrain: 'Terrain (Esri)',
    mapLayers: 'Map layers',
    reference: 'Reference (APA 7)',
    license: 'License',
    methodology: 'Methodology',
    copyCitation: 'Copy citation',
    copied: 'Copied',
    noSource: 'Source not yet recorded',
    references: 'Data sources & references',
    referenceList: 'Reference list (APA 7)',
    referencesIntro:
      'Sources for every layer on the map. Short credits are in the ⓘ button at the bottom right of the map.',
    projectMethodology:
      'All layers use WGS 84 coordinates and are displayed in Web Mercator. Large layers are converted to PMTiles with tippecanoe 2.79.0; small layers are stored as TopoJSON or CSV. The steps for each layer (filtering, clipping, simplification and joins) are under its "Read more", and all scripts are in the scripts/ folder of the project code.',
    why: 'Why this layer',
    retrieved: 'Retrieved',
    records: 'Records',
    news: 'News',
    subcategories: 'Subcategories',
    sampled: 'sample',
    aboutMapTitle: 'What this map can tell you',
    aboutMap:
      'This map shows possible contamination pathways by layering potential sources, waterways and places that could be affected. Being close together on the map does not mean contamination has happened or that anyone did something wrong. Only the monitoring layers show measured values. Each layer’s source and limits are under "Read more".',
    source: 'Source',
    wqiNote: 'WQI does not include arsenic or heavy metals.',
    wqiNoteTitle: 'A note on WQI',
    wqiNoteLong:
      'This map uses the Water Quality Index (WQI) to assess overall surface water quality. However, WQI is not calculated from arsenic measurements. A river with a good WQI is therefore not necessarily free of arsenic or other toxic substances.',
    loadingProgress: 'Loading progress',
    toggleLayer: '{action}: {name}',
    showing: 'Now showing',
    hiddenSub: '{n} hidden',
    nothingShown: 'No layers selected',
    wqiTitle: 'Surface water quality (WQI)',
    round: 'Round',
    play: 'Play',
    pause: 'Pause',
    tour: 'Take the tour',
    explore: 'Explore on my own',
    tourPrompt: 'Let us walk you through the toxic river crisis, or explore the map on your own.',
    scene: 'Scene',
    next: 'Next',
    back: 'Back',
    skipTour: 'Skip and explore',
    startExplore: 'Start exploring',
    playTour: 'Replay the tour',
    newsTitle: 'Toxic and water pollution news',
    newsAbout: 'Collected from Google News, last 30 days. Updated {date}',
    newsTotal: 'Articles',
    newsSources: 'Sources',
    newsWeek: 'Last 7 days',
    newsSearch: 'Search news, e.g. arsenic, Kok River',
    newsCategory: 'News category',
    newsAll: 'All categories',
    newsEmpty: 'No news matches these filters',
    newsCategories: {
      arsenic: 'Arsenic / toxins',
      heavy: 'Heavy metals',
      industrial: 'Industrial',
      river: 'Water pollution',
    },
    groups: {
      sources: 'Contamination sources',
      transport: 'Transport pathways',
      monitoring: 'Monitoring',
      exposure: 'Exposure',
      population: 'Population',
      other: 'Other',
    },
  },
}
export const LANGS = ['th', 'en']
const KEY = 'lang'

const I18n = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => (LANGS.includes(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : 'th'))
  useEffect(() => {
    localStorage.setItem(KEY, lang)
    document.documentElement.lang = lang
  }, [lang])
  return <I18n.Provider value={{ lang, setLang }}>{children}</I18n.Provider>
}

export function useI18n() {
  const { lang, setLang } = useContext(I18n)
  const t = key => key.split('.').reduce((o, k) => o?.[k], STRINGS[lang]) ?? key
  const tr = value => (value && typeof value === 'object' ? (value[lang] ?? value.en ?? value.th) : value) ?? ''
  const date = iso =>
    iso ? new Date(iso).toLocaleDateString(lang === 'th' ? 'th-TH' : 'en-GB', { dateStyle: 'medium' }) : ''
  const num = n => (n == null ? '' : n.toLocaleString(lang === 'th' ? 'th-TH' : 'en-US'))
  return { lang, setLang, t, tr, date, num }
}
