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
      th: 'วิกฤตแม่น้ำเป็นพิษเริ่มปรากฏชัดเมื่อวันที่ 21 เม.ย. 2568 หลังการตรวจพบสารหนูในแหล่งน้ำเกินมาตรฐาน เหตุการณ์ที่ควรเป็นเพียงสัญญาณเตือนกลับยืดเยื้อมาจนถึงปัจจุบัน โดยปัญหายังไม่ได้รับการแก้ไขอย่างเป็นรูปธรรม ส่งผลกระทบต่อระบบนิเวศ และผู้คนจำนวนมากที่พึ่งพาแม่น้ำในการดำรงชีวิต',
      en: 'The toxic river crisis became clear on 21 April 2025, when arsenic above safe limits was found in the water. What should have been only a warning has dragged on to this day without a concrete fix, harming the ecosystem and the many people who depend on the river for their lives.',
    },
    camera: { bounds: KOK_SAI },
    layers: ['rivers', 'monitoring'],
  },
  {
    title: { th: 'เหมืองแร่ต้นน้ำ', en: 'Mines upstream' },
    text: {
      th: 'หนึ่งในปัจจัยสำคัญมาจากเหมืองแร่ในพื้นที่ต้นน้ำ ซึ่งมีการดำเนินงานกว่า 2,400 แห่ง และมีความเสี่ยงต่อการปล่อยน้ำเสียปนเปื้อนสารพิษจากกระบวนการสกัดแร่ ก่อนจะไหลข้ามพรมแดนเข้าสู่ประเทศไทย',
      en: 'A key factor is mining upstream: more than 2,400 operations whose ore extraction risks releasing toxic wastewater that then flows across the border into Thailand.',
    },
    camera: { bounds: KOK_SAI },
    layers: ['rivers', 'mines', 'monitoring'],
  },
  {
    title: { th: 'ความเสี่ยงภายในประเทศ', en: 'Risks at home' },
    text: {
      th: 'อย่างไรก็ตาม ความเสี่ยงไม่ได้มาจากภายนอกประเทศเพียงอย่างเดียว แต่ยังรวมถึงนิคมอุตสาหกรรม เหมืองแร่ในประเทศ และการจัดการขยะอิเล็กทรอนิกส์ที่ไม่เหมาะสม ซึ่งเป็นปัจจัยเพิ่มเติมของการสะสมของสารปนเปื้อนในแหล่งน้ำ',
      en: 'But the risk does not only come from abroad. Industrial estates, domestic mining and poorly managed electronic waste add further to the contamination building up in our waters.',
    },
    camera: { bounds: UPSTREAM },
    layers: ['rivers', 'mines', 'monitoring', 'factories', 'mine-metal', 'mine-energy', 'landfills', 'illegal-waste'],
    sample: { factories: 2, landfills: 1 },
  },
  {
    title: { th: 'จากแม่น้ำสู่ชีวิตประจำวัน', en: 'From the river into daily life' },
    text: {
      th: 'เมื่อแหล่งน้ำปนเปื้อน ผลกระทบไม่ได้หยุดอยู่เพียงแม่น้ำ แต่สามารถเชื่อมโยงไปถึงน้ำบาดาล คลองชลประทาน พื้นที่ทางการเกษตร การเลี้ยงสัตว์น้ำในกระชัง และแหล่งน้ำดิบที่ใช้ในการผลิตน้ำประปา ส่งผลกระทบและเป็นความเสี่ยงทั้งทางตรงและทางอ้อมต่อการอุปโภคบริโภค',
      en: 'Once water is contaminated, the impact does not stop at the river. It reaches groundwater, irrigation canals, farmland, cage fish farming and the raw water used to make tap water, a direct and indirect risk to what we drink and eat.',
    },
    camera: { bounds: THAILAND },
    layers: ['rivers', 'canals', 'groundwater', 'rice', 'fish-freshwater', 'raw-water', 'mines'],
    sample: { 'raw-water': 2 },
  },
  {
    title: { th: 'ผลกระทบระยะยาว', en: 'The long-term cost' },
    text: {
      th: 'ท้ายที่สุด สารพิษอาจสะสมในสิ่งแวดล้อมในระยะยาว และหากเข้าสู่ร่างกายก็จะส่งผลกระทบต่อสุขภาพในระยะยาว นี่จึงไม่ใช่ปัญหาของแม่น้ำเพียงไม่กี่สาย แต่คือสัญญาณการล่มสลายของโครงสร้างสาธารณูปโภค ที่อาจใช้เวลาในการฟื้นฟูนานหลายทศวรรษ',
      en: 'In the end, toxins can build up in the environment for years, and once in the body they harm health over the long term. This is not a problem of a few rivers: it is a sign of collapsing public infrastructure that may take decades to restore.',
    },
    camera: { bounds: THAILAND },
    layers: ['population', 'rivers', 'mines', 'factories', 'landfills'],
    sample: { mines: 2, factories: 6, landfills: 4 },
  },
]
