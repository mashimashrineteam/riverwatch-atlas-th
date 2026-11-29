const KOK_SAI = [
  [99.35, 19.91],
  [100.18, 20.78],
]
const UPSTREAM = [
  [95.2, 14.5],
  [107.5, 26.3],
]
const THAILAND = [
  [97.3, 5.6],
  [105.7, 20.5],
]

export default [
  {
    title: { th: 'จุดเริ่มต้นของวิกฤต', en: 'Where the crisis began' },
    text: {
      th: 'วิกฤตแม่น้ำเป็นพิษเริ่มเป็นที่รับรู้ในวงกว้างในเดือนเมษายน 2568 เมื่อมีรายงานผลตรวจพบสารหนูในแม่น้ำกกเกินค่ามาตรฐาน (สูงสุด 0.026 มก./ล. เทียบกับมาตรฐานไม่เกิน 0.01 มก./ล.) เหตุการณ์ที่ควรเป็นเพียงสัญญาณเตือนกลับยืดเยื้อมาจนถึงปัจจุบัน โดยปัญหายังไม่ได้รับการแก้ไขอย่างเป็นรูปธรรม ส่งผลกระทบต่อระบบนิเวศ และผู้คนจำนวนมากที่พึ่งพาแม่น้ำในการดำรงชีวิต',
      en: 'The toxic river crisis became widely known in April 2025, when tests reported arsenic above the standard in the Kok River (up to 0.026 mg/L against a limit of 0.01 mg/L). What should have been only a warning has dragged on to this day without a concrete fix, affecting the ecosystem and the many people who depend on the river for their lives.',
    },
    source: {
      label: 'The MATTER (22 เม.ย. 2568 · 22 April 2025)',
      url: 'https://thematter.co/brief/242278/242278',
    },
    camera: { bounds: KOK_SAI },
    layers: ['rivers', 'monitoring'],
  },
  {
    title: { th: 'เหมืองแร่ต้นน้ำ', en: 'Mines upstream' },
    text: {
      th: 'หนึ่งในปัจจัยสำคัญที่มีการรายงานคือเหมืองแร่ในพื้นที่ต้นน้ำ ซึ่งมีรายงานว่ามีกว่า 2,400 แห่งในภูมิภาค แผนที่นี้แสดงเพียงบางส่วน 841 แห่ง กระบวนการสกัดแร่มีความเสี่ยงต่อการปล่อยน้ำเสียปนเปื้อนสารพิษ ก่อนจะไหลข้ามพรมแดนเข้าสู่ประเทศไทย',
      en: 'A key reported factor is mining upstream: more than 2,400 sites have been reported across the region, and this map shows 841 of them. Ore extraction risks releasing toxic wastewater that can flow across the border into Thailand.',
    },
    camera: { bounds: KOK_SAI },
    layers: ['rivers', 'mines', 'monitoring'],
  },
  {
    title: { th: 'ความเสี่ยงภายในประเทศ', en: 'Risks at home' },
    text: {
      th: 'อย่างไรก็ตาม ความเสี่ยงอาจไม่ได้มาจากภายนอกประเทศเพียงอย่างเดียว นิคมอุตสาหกรรม เหมืองแร่ในประเทศ และการจัดการขยะอิเล็กทรอนิกส์ที่ไม่เหมาะสม อาจเป็นแหล่งปนเปื้อนเพิ่มเติม แผนที่แสดงตำแหน่งของแหล่งเหล่านี้ แต่ไม่ได้แสดงว่าแหล่งใดก่อมลพิษจริง',
      en: 'But the risk may not only come from abroad. Industrial estates, domestic mining and poorly managed electronic waste are possible additional sources. The map shows where they are, not whether any of them is polluting.',
    },
    camera: { bounds: UPSTREAM },
    layers: ['rivers', 'mines', 'monitoring', 'factories', 'mine-metal', 'mine-energy', 'landfills', 'illegal-waste'],
    sample: { factories: 2, landfills: 1 },
  },
  {
    title: { th: 'จากแม่น้ำสู่ชีวิตประจำวัน', en: 'From the river into daily life' },
    text: {
      th: 'เมื่อแหล่งน้ำปนเปื้อน ผลกระทบไม่ได้หยุดอยู่เพียงแม่น้ำ แต่สามารถเชื่อมโยงไปถึงน้ำบาดาล คลองชลประทาน พื้นที่ทางการเกษตร การเลี้ยงสัตว์น้ำในกระชัง และแหล่งน้ำดิบที่ใช้ในการผลิตน้ำประปา ส่งผลกระทบและเป็นความเสี่ยงทั้งทางตรงและทางอ้อมต่อการอุปโภคบริโภค',
      en: 'Once water is contaminated, the impact may not stop at the river. It can reach groundwater, irrigation canals, farmland, cage fish farming and the raw water used to make tap water, a direct and indirect risk to what we drink and eat.',
    },
    camera: { bounds: THAILAND },
    layers: ['rivers', 'canals', 'groundwater', 'rice', 'fish-freshwater', 'raw-water', 'mines'],
    sample: { 'raw-water': 2 },
  },
  {
    title: { th: 'ผลกระทบระยะยาว', en: 'The long-term cost' },
    text: {
      th: 'ท้ายที่สุด สารพิษอาจสะสมในสิ่งแวดล้อมในระยะยาว และหากเข้าสู่ร่างกายอาจส่งผลกระทบต่อสุขภาพในระยะยาว ปัญหานี้จึงอาจไม่ได้จำกัดอยู่เพียงแม่น้ำไม่กี่สาย แต่สะท้อนช่องว่างในการเฝ้าระวังและจัดการมลพิษ ซึ่งอาจต้องใช้เวลาหลายทศวรรษในการฟื้นฟู',
      en: 'In the end, toxins can build up in the environment for years, and once in the body they can harm health over the long term. This may not be a problem of only a few rivers: it points to gaps in how pollution is monitored and managed, which may take decades to repair.',
    },
    camera: { bounds: THAILAND },
    layers: ['population', 'rivers', 'mines', 'factories', 'landfills'],
    sample: { mines: 2, factories: 6, landfills: 4 },
  },
]
