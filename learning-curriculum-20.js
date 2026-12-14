/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — 20-MODULE CLINICAL CURRICULUM & EXAM ENGINE (v2027.151)
 * ----------------------------------------------------------------------------
 * File: learning-curriculum-20.js (Dedicated Curriculum Data Module)
 * Host: learn.coerj.com
 * Public Export: window.RJCLOUD_CURRICULUM_20
 *
 * Purpose:
 *   - Keeps learning-index.html lean and maintainable (Zero-Truncation safe).
 *   - Stores all 20 clinical modules (TH/EN titles, duration, summaries,
 *     default Google Drive/Vimeo videoId & PDF documentUrl fields) and merges
 *     seamlessly with window.INITIAL_LESSONS and Firestore elearning_config/content.
 *   - Stores the full 20-question clinical Pre/Post-test bank and 5-step rules.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.151-curriculum-20';

  var RULES = {
    minStudyPercent: 80,
    minPosttestPercent: 80,
    totalTrainingHours: 8,
    cneuCredits: '8.0'
  };

  /**
   * 20 Clinical Modules — Rajavithi Hospital Organ Donation & Transplantation Standard 2027
   * Note: videoId & documentUrl auto-merge with window.INITIAL_LESSONS (data.js)
   * and live Firestore (elearning_config/content) when hosted on learn.coerj.com.
   */
  var MODULES_20 = [
    {
      id: 1, unit: 'Unit 1 • Policy & Identification', min: 20, videoId: '', documentUrl: '',
      th: 'นโยบายและมาตรฐานการรับบริจาคอวัยวะแห่งชาติ ปี 2027',
      en: 'National Organ Donation Policy & 2027 Standards',
      summaryTH: 'ผู้บริจาคอวัยวะสมองตาย 1 ท่านสามารถช่วยต่อชีวิตใหม่ได้สูงสุดถึง 8 ชีวิต (หัวใจ ปอด 2 ตับ ไต 2 ตับอ่อน ลำไส้เล็ก) และกระจกตา/เนื้อเยื่ออีกหลายสิบราย รพ.ราชวิถีบุกเบิกการผ่าตัดเปลี่ยนหัวใจ–ปอดตั้งแต่ปี ค.ศ. 1989',
      summaryEN: 'One deceased donor saves up to 8 lives plus sight and tissues for dozens more. Rajavithi Hospital pioneered Thailand’s first combined heart-lung and single-lung transplants in 1989.'
    },
    {
      id: 2, unit: 'Unit 1 • Policy & Identification', min: 22, videoId: '', documentUrl: '',
      th: 'กฎหมาย จริยธรรม และการจัดสรรโดยสภากาชาดไทย',
      en: 'Legal Ethics & Thai Red Cross Allocation',
      summaryTH: 'การจัดสรรอวัยวะทุกชิ้นอยู่ภายใต้ศูนย์รับบริจาคอวัยวะ สภากาชาดไทยอย่างโปร่งใส 100% ห้ามซื้อขาย ครอบครัวผู้บริจาคไม่มีค่าผ่าตัดจัดเก็บอวัยวะเพิ่มเติม และได้รับเกียรติบัตรเชิดชูเกียรติ',
      summaryEN: 'All organs are transparently allocated by the Thai Red Cross Organ Donation Center. Commercialization is illegal and donor families pay zero extra surgical recovery costs.'
    },
    {
      id: 3, unit: 'Unit 1 • Policy & Identification', min: 24, videoId: '', documentUrl: '',
      th: 'การคัดกรองผู้ป่วยเข้าข่ายสมองตายใน ER และ ICU (Donor Trigger)',
      en: 'Proactive Donor Identification (ER/ICU)',
      summaryTH: 'เกณฑ์ Donor Trigger: พยาธิสภาพสมองรุนแรงถาวร, GCS <= 4–5, พึ่งเครื่องช่วยหายใจเต็มรูปแบบ และสูญเสีย Brainstem Reflex ควรประสานทีมพยาบาล TC ตั้งแต่เนิ่นๆ เพื่อไม่ให้เกิด Missed Potential Donor',
      summaryEN: 'ER/ICU Donor Triggers: severe irreversible brain injury, GCS <= 4–5, full ventilator dependence, and absent brainstem reflexes—refer early to the Transplant Coordinator.'
    },
    {
      id: 4, unit: 'Unit 1 • Policy & Identification', min: 22, videoId: '', documentUrl: '',
      th: 'ข้อบ่งชี้และข้อห้ามเด็ดขาดในการบริจาคอวัยวะและดวงตา',
      en: 'Eligibility & Absolute Contraindications',
      summaryTH: 'ข้อห้ามเด็ดขาด ได้แก่ มะเร็งระยะแพร่กระจายที่คุมไม่ได้และภาวะติดเชื้อในกระแสเลือดดื้อยารุนแรง ทั้งนี้ผู้ป่วยที่ไม่เข้าเกณฑ์บริจาคอวัยวะอาจยังประเมินการบริจาคกระจกตากับศูนย์ดวงตาแยกได้',
      summaryEN: 'Absolute contraindications include active metastatic malignancy and uncontrolled disseminated sepsis; corneal eligibility is evaluated separately by the Eye Bank.'
    },
    {
      id: 5, unit: 'Unit 1 • Policy & Identification', min: 20, videoId: '', documentUrl: '',
      th: 'การบันทึกข้อมูลผู้บริจาคเชิงรุกและ NOED Dashboard',
      en: 'Proactive Donor Registry & NOED Dashboard',
      summaryTH: 'ติดตามเส้นทางผู้ป่วยเข้าข่ายสมองตายเชิงรุกตั้งแต่ ER/ICU จนถึงการเจรจาและการจัดเก็บอวัยวะผ่าน NOED Dashboard เพื่อเพิ่มอัตรา Conversion Rate ภายใต้มาตรฐานคุ้มครองข้อมูล PDPA',
      summaryEN: 'Track potential donors from ER/ICU through organ recovery on the NOED Dashboard to reduce missed opportunities under strict PDPA safeguards.'
    },
    {
      id: 6, unit: 'Unit 2 • Grief & Communication', min: 25, videoId: '', documentUrl: '',
      th: 'พยาธิสรีรวิทยาภาวะสมองตายและ Autonomic Storm',
      en: 'Brain Death Pathophysiology & Autonomic Storm',
      summaryTH: 'การกดทับก้านสมองก่อให้เกิด Autonomic Storm ความดันและชีพจรพุ่งสูงชั่วคราว ตามด้วยภาวะหลอดเลือดขยายความดันตก ภาวะเบาจืด (Diabetes Insipidus) และอุณหภูมิกายต่ำ',
      summaryEN: 'Brainstem herniation triggers an initial Autonomic Storm followed by vasodilatory hypotension, Diabetes Insipidus (polyuria/hypernatremia), and hypothermia.'
    },
    {
      id: 7, unit: 'Unit 2 • Grief & Communication', min: 24, videoId: '', documentUrl: '',
      th: 'จิตวิทยาความสูญเสียและภาวะโศกเศร้าของครอบครัวใน ICU',
      en: 'Family Grief Psychology in ICU',
      summaryTH: 'เปิดพื้นที่ปลอดภัยที่เป็นส่วนตัว ใช้ความเงียบเยียวยา (Therapeutic Silence) 3–5 วินาทีเมื่อญาติร้องไห้ รับฟังโดยไม่ตัดสิน และไม่เร่งรัดการตัดสินใจขณะครอบครัวยังอยู่ในภาวะช็อก',
      summaryEN: 'Offer a private safe space, hold 3–5 seconds of therapeutic silence during tears, listen without judgment, and never rush decisions during acute shock.'
    },
    {
      id: 8, unit: 'Unit 2 • Grief & Communication', min: 28, videoId: '', documentUrl: '',
      th: 'หลักการสื่อสารแบบ SPIKES สำหรับการแจ้งข่าวร้าย',
      en: 'SPIKES Protocol for Breaking Bad News',
      summaryTH: 'SPIKES 6 ขั้น: Setting (ห้องส่วนตัว) -> Perception (ถามความเข้าใจเดิม) -> Invitation -> Knowledge (ภาษาคนทั่วไป ไม่ใช้ศัพท์ยาก) -> Empathy (โอบรับอารมณ์) -> Strategy & Summary',
      summaryEN: 'SPIKES: Setting, Perception, Invitation, Knowledge in plain language, warm Empathy, and Strategy & Summary.'
    },
    {
      id: 9, unit: 'Unit 2 • Grief & Communication', min: 26, videoId: '', documentUrl: '',
      th: 'กลยุทธ์ Decoupling แยกช่วงแจ้งข่าวสมองตายจากการขอบริจาค',
      en: 'Decoupling Strategy',
      summaryTH: 'แยกช่วงเวลาการแจ้งข่าวภาวะสมองตายออกจากการเสนอทางเลือกบริจาคอวัยวะอย่างชัดเจน รอให้ญาติเข้าใจและยอมรับการเสียชีวิตก่อนเสมอ หากเผลอเร่งรัดให้ขอโทษและหยุดพักทันที',
      summaryEN: 'Separate brain death notification from the organ donation discussion so families can understand and acknowledge the permanence of death first.'
    },
    {
      id: 10, unit: 'Unit 2 • Grief & Communication', min: 24, videoId: '', documentUrl: '',
      th: 'การตอบข้อข้องใจ (Myth vs. Fact) และการเคารพสิทธิ์ครอบครัว',
      en: 'Cultural Myths & Family Autonomy',
      summaryTH: 'ยืนยันการตกแต่งร่างอย่างประณีตสมเกียรติ รดน้ำศพได้ปกติ เคารพความเชื่อญาติผู้ใหญ่โดยแบ่งปันมุมมองมหาทานบารมี และเคารพสิทธิ์การตัดสินใจของครอบครัว 100%',
      summaryEN: 'Reassure dignified body restoration for normal funerals, respect cultural/spiritual beliefs, and affirm 100% unconditional family autonomy.'
    },
    {
      id: 11, unit: 'Unit 3 • Brain Death & ICU DMGs', min: 30, videoId: '', documentUrl: '',
      th: 'การวินิจฉัยภาวะสมองตายตามเกณฑ์แพทยสภาและ Apnea Test',
      en: 'Brain Death Criteria, Apnea Test & Lazarus Sign',
      summaryTH: 'คณะแพทย์อิสระตรวจยืนยัน 2 ครั้งห่างกัน >= 6 ชม. อุณหภูมิกาย >= 35°C ปราศจากฤทธิ์ยา ผล Apnea Test PaCO2 >= 60 mmHg (หรือเพิ่ม >= 20 mmHg) และอธิบาย Lazarus Sign ว่าเป็น Spinal Reflex',
      summaryEN: 'Independent panel confirms twice >= 6 hrs apart (temp >= 35°C, no sedatives) with positive Apnea Test (PaCO2 >= 60 mmHg). Lazarus Sign is a spinal reflex.'
    },
    {
      id: 12, unit: 'Unit 3 • Brain Death & ICU DMGs', min: 30, videoId: '', documentUrl: '',
      th: 'การดูแลผู้บริจาคสมองตายใน ICU (Donor Management Goals)',
      en: 'ICU Donor Management Goals (DMGs)',
      summaryTH: 'เป้าหมาย ICU DMGs: MAP 60–100 mmHg, Urine Output 0.5–3.0 mL/kg/hr (ให้ DDAVP หากเกิดภาวะเบาจืด DI), SpO2 >= 95%, PaO2 >= 100 mmHg, Na+ 135–155 mEq/L, Temp 36.0–37.5°C',
      summaryEN: 'ICU DMGs: MAP 60–100 mmHg, urine output 0.5–3.0 mL/kg/hr (treat DI with DDAVP), SpO2 >= 95%, PaO2 >= 100 mmHg, Na+ 135–155 mEq/L, core temp 36.0–37.5°C.'
    },
    {
      id: 13, unit: 'Unit 4 • OR, Cold Chain & Recovery', min: 25, videoId: '', documentUrl: '',
      th: 'การประสานงานห้องผ่าตัดและจัดเก็บอวัยวะหลายระบบ (Multi-Organ)',
      en: 'Multi-Organ Procurement & OR Coordination',
      summaryTH: 'ประสานเวลาทีมศัลยแพทย์หัวใจ ปอด ตับ ไต ให้พร้อมเพรียงก่อนจังหวะ Aortic Cross-Clamp และ Cold Perfusion พร้อมยืนสงบนิ่งให้เกียรติผู้บริจาค (Moment of Silence)',
      summaryEN: 'Synchronize thoracic and abdominal surgical teams before Aortic Cross-Clamp and cold perfusion, honoring the donor with a Moment of Silence.'
    },
    {
      id: 14, unit: 'Unit 4 • OR, Cold Chain & Recovery', min: 28, videoId: '', documentUrl: '',
      th: 'มาตรฐาน Cold Chain (2–4°C) และระยะเวลาทอง CIT',
      en: 'Cold-Chain 2–4°C & CIT Golden Windows',
      summaryTH: 'บรรจุ Triple Bag แช่น้ำยา UW/HTK ในน้ำแข็งบดละลาย 2–4°C (ห้ามใช้น้ำแข็งแห้งเด็ดขาด) เวลาทอง CIT: หัวใจ/ปอด 4–6 ชม., ลำไส้เล็ก 6–8 ชม., ตับ 8–12 ชม., ตับอ่อน 12–18 ชม., ไต 24–36 ชม.',
      summaryEN: 'Triple-bag in UW/HTK with 2–4°C melting crushed ice (never dry ice). CIT windows: Heart/Lungs 4–6h, Intestine 6–8h, Liver 8–12h, Pancreas 12–18h, Kidneys 24–36h.'
    },
    {
      id: 15, unit: 'Unit 4 • OR, Cold Chain & Recovery', min: 22, videoId: '', documentUrl: '',
      th: 'การจัดเก็บและถนอมกระจกตาร่วมกับศูนย์ดวงตา สภากาชาดไทย',
      en: 'Cornea Recovery & Eye Bank',
      summaryTH: 'จัดเก็บภายใน 6–8 ชม. ปิดเปลือกตาให้สนิทและวางก๊อซชุบน้ำเกลือหมาดประคบเย็นเบา เก็บในน้ำยาศูนย์ดวงตาได้ 7–14 วัน ช่วยคืนแสงสว่างได้ถึง 2 ราย',
      summaryEN: 'Recover corneas within 6–8 hrs using moistened gauze over closed eyelids. Viable 7–14 days in Eye Bank media, restoring sight to 2 recipients.'
    },
    {
      id: 16, unit: 'Unit 4 • OR, Cold Chain & Recovery', min: 22, videoId: '', documentUrl: '',
      th: 'การคืนร่างผู้บริจาคอย่างสมเกียรติและการดูแลครอบครัวหลังบริจาค',
      en: 'Dignified Donor Restoration & Bereavement Care',
      summaryTH: 'ศัลยแพทย์เย็บตกแต่งร่างอย่างประณีตสมเกียรติ ส่งมอบร่างคืนครอบครัวภายใน 12–24 ชม. จัดพิธีรดน้ำศพและพิธีทางศาสนาได้ตามปกติ พร้อมติดตามเยี่ยมครอบครัว',
      summaryEN: 'Surgeons restore the body with full dignity, returning the donor within 12–24 hrs for normal religious funerals and bereavement follow-up.'
    },
    {
      id: 17, unit: 'Unit 5 • Transplant & Capstone', min: 26, videoId: '', documentUrl: '',
      th: 'ภาพรวมการปลูกถ่ายไต หัวใจ ปอด และตับ โรงพยาบาลราชวิถี',
      en: 'Kidney, Heart, Lung & Liver Transplantation Overview',
      summaryTH: 'ตรวจความเข้ากันได้หมู่เลือด ABO, HLA Tissue Typing และ Crossmatch เพื่อป้องกัน Hyperacute Rejection การปลูกถ่ายไตช่วยให้ผู้ป่วยพ้นการฟอกเลือดและมีคุณภาพชีวิตดีขึ้นมาก',
      summaryEN: 'Perform ABO, HLA, and crossmatch testing to prevent hyperacute rejection and optimize long-term recipient survival and quality of life.'
    },
    {
      id: 18, unit: 'Unit 5 • Transplant & Capstone', min: 26, videoId: '', documentUrl: '',
      th: 'การดูแลหลังปลูกถ่ายและการใช้ยากดภูมิคุ้มกันอย่างปลอดภัย',
      en: 'Post-Transplant Care & Immunosuppression Safety',
      summaryTH: 'รับประทานยากดภูมิคุ้มกันตรงเวลาทุกวัน ห้ามหยุดยาเอง งดของดิบ NSAIDs และสมุนไพรไม่ทราบแหล่ง สัญญาณเตือน Red Flags: ไข้ ปัสสาวะน้อย ปวดแผลปลูกถ่าย เหนื่อย หรือหลัก RSVP สำหรับดวงตา',
      summaryEN: 'Maintain strict immunosuppressant timing; avoid raw food, NSAIDs, and unverified herbs. Watch for fever, low urine, graft tenderness, dyspnea, or RSVP eye signs.'
    },
    {
      id: 19, unit: 'Unit 5 • Transplant & Capstone', min: 22, videoId: '', documentUrl: '',
      th: 'การทำงานร่วมกันของทีมสหวิชาชีพ (MDT) และการส่งเวร SBAR',
      en: 'Multidisciplinary Team (MDT) & SBAR Handoff',
      summaryTH: 'ประสานงานไร้รอยต่อระหว่างแพทย์ พยาบาล ICU พยาบาล TC ศัลยแพทย์ เภสัชกร และนักสังคมสงเคราะห์ ด้วยโครงสร้างรายงาน SBAR (Situation, Background, Assessment, Recommendation)',
      summaryEN: 'Seamless MDT coordination across physicians, ICU nurses, TCs, surgeons, pharmacists, and social workers using structured SBAR handoffs.'
    },
    {
      id: 20, unit: 'Unit 5 • Transplant & Capstone', min: 24, videoId: '', documentUrl: '',
      th: 'กรณีศึกษาคุณฌิชา (AI Skill Lab 6.0) และการเตรียมสอบรับใบประกาศฯ',
      en: 'Nicha Case Study & Certification Preparation',
      summaryTH: 'เกณฑ์รับใบประกาศนียบัตร QR 2 ภาษา: ทำ Pre-test + เรียนครบ >= 80% (หรือเทียบโอน Onsite) + ผ่านห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา + สอบ Post-test >= 80% + ประเมินผล CSAT',
      summaryEN: 'Graduation criteria: Pre-test + >= 80% modules (or onsite transfer) + 3D AI Skill Lab Nicha + Post-test >= 80% + CSAT survey.'
    }
  ];

  var EXAM_BANK_20 = [
    { qTH: 'ผู้บริจาคอวัยวะสมองตาย 1 ท่านสามารถช่วยต่อชีวิตใหม่จากอวัยวะสำคัญได้สูงสุดกี่ชีวิต?', qEN: 'Up to how many lives can one deceased organ donor save?', optsTH: ['2 ชีวิต', '5 ชีวิต', '8 ชีวิต'], optsEN: ['2 lives', '5 lives', '8 lives'], ans: 2 },
    { qTH: 'การจัดสรรอวัยวะในประเทศไทยอยู่ภายใต้หน่วยงานใด?', qEN: 'Which organization transparently allocates deceased-donor organs in Thailand?', optsTH: ['ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', 'โรงพยาบาลเอกชนที่เสนอราคาสูงสุด', 'ตัวแทนจัดหางาน'], optsEN: ['Thai Red Cross Organ Donation Center', 'Highest-bidding private hospital', 'Private brokers'], ans: 0 },
    { qTH: 'ข้อใดถูกต้องเกี่ยวกับค่าใช้จ่ายในการผ่าตัดจัดเก็บอวัยวะสำหรับครอบครัวผู้บริจาค?', qEN: 'Which statement is true regarding organ recovery surgery costs for donor families?', optsTH: ['ครอบครัวต้องร่วมจ่าย 50%', 'ไม่มีค่าใช้จ่ายเพิ่มเติมใดๆ สำหรับครอบครัวผู้บริจาค', 'ต้องชำระค่าขนส่งอวัยวะเอง'], optsEN: ['Family pays 50%', 'Zero extra surgical recovery cost to the donor family', 'Family pays transport fees'], ans: 1 },
    { qTH: 'เกณฑ์คัดกรองผู้ป่วยเข้าข่ายสมองตาย (Donor Trigger) ใน ER/ICU ข้อใดสำคัญที่สุด?', qEN: 'Which criterion is a primary ER/ICU Donor Trigger?', optsTH: ['GCS <= 4–5 จากพยาธิสภาพสมองรุนแรงถาวร พึ่งเครื่องช่วยหายใจ และสูญเสีย Brainstem Reflex', 'ผู้ป่วยปวดศีรษะไมเกรนทั่วไป', 'ผู้ป่วยที่มีไข้หวัดเล็กน้อย'], optsEN: ['GCS <= 4–5 from irreversible brain injury, ventilator-dependent, absent brainstem reflexes', 'Mild tension headache', 'Uncomplicated upper respiratory infection'], ans: 0 },
    { qTH: 'ข้อใดคือข้อห้ามเด็ดขาด (Absolute Contraindication) ในการบริจาคอวัยวะ?', qEN: 'Which condition is an absolute contraindication for solid organ donation?', optsTH: ['ผู้ป่วยอายุ 45 ปี ไม่มีโรคประจำตัว', 'มะเร็งระยะแพร่กระจายที่คุมไม่ได้ หรือติดเชื้อในกระแสเลือดรุนแรงดื้อยา', 'ผู้ป่วยที่สวมแว่นสายตาสั้น'], optsEN: ['Healthy 45-year-old donor', 'Active metastatic malignancy or uncontrolled disseminated sepsis', 'Myopia requiring eyeglasses'], ans: 1 },
    { qTH: 'ภาวะ Autonomic Storm ในผู้ป่วยสมองตายมักตามมาด้วยความเปลี่ยนแปลงใดใน ICU?', qEN: 'What commonly follows the initial Autonomic Storm after brain death?', optsTH: ['ความดันโลหิตตก ภาวะเบาจืด (Diabetes Insipidus) และอุณหภูมิกายต่ำ', 'ผู้ป่วยฟื้นคืนสติเองภายใน 1 ชั่วโมง', 'ความดันคงที่โดยไม่ต้องเฝ้าระวัง'], optsEN: ['Vasodilatory hypotension, Diabetes Insipidus, and hypothermia', 'Spontaneous neurological recovery within 1 hour', 'Permanent normotension without monitoring'], ans: 0 },
    { qTH: 'เมื่อญาติร้องไห้สะอื้นอย่างหนักระหว่างแจ้งข่าวร้าย หลักสื่อสารข้อใดเหมาะสมที่สุด?', qEN: 'When a grieving relative breaks down in tears, what is the best immediate response?', optsTH: ['รีบยื่นใบยินยอมบริจาคให้เซ็นทันที', 'ใช้ความเงียบเยียวยา (Therapeutic Silence) 3–5 วินาที อยู่เคียงข้างอย่างสงบและโอบรับความรู้สึก', 'เดินออกจากห้องโดยไม่กล่าวอะไร'], optsEN: ['Immediately present donation consent forms', 'Hold 3–5 seconds of therapeutic silence and offer warm empathy', 'Leave the room without saying anything'], ans: 1 },
    { qTH: 'ตัวอักษร E ในหลักการแจ้งข่าวร้าย "SPIKES" หมายถึงข้อใด?', qEN: 'What does the letter "E" represent in the SPIKES protocol?', optsTH: ['Empathy — การโอบรับและสะท้อนอารมณ์ความรู้สึกของครอบครัว', 'Emergency — การเร่งรัดให้จบการสนทนา', 'Exclusion — การกีดกันญาติผู้ใหญ่'], optsEN: ['Empathy — acknowledging and validating family emotions', 'Emergency — rushing the meeting', 'Exclusion — excluding elders'], ans: 0 },
    { qTH: 'ข้อใดคือความหมายที่ถูกต้องที่สุดของหลักการ "Decoupling"?', qEN: 'What is the core principle of "Decoupling"?', optsTH: ['ขอบริจาคทันทีตอนแจ้งข่าวสมองตาย', 'แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะอย่างชัดเจน', 'ให้ญาติเซ็นยินยอมก่อนพบแพทย์'], optsEN: ['Ask for donation during death notification', 'Separate brain death notification from the donation conversation', 'Request consent before diagnosis'], ans: 1 },
    { qTH: 'เกณฑ์วินิจฉัยภาวะสมองตายของแพทยสภาต้องตรวจยืนยันครบกี่ครั้งและห่างกันอย่างน้อยกี่ชั่วโมง?', qEN: 'Thai Medical Council brain death criteria require how many exams and minimum interval?', optsTH: ['1 ครั้ง', '2 ครั้ง ห่างกันอย่างน้อย 6 ชั่วโมง', '2 ครั้ง ห่างกันอย่างน้อย 48 ชั่วโมง'], optsEN: ['1 exam', '2 exams at least 6 hours apart', '2 exams at least 48 hours apart'], ans: 1 },
    { qTH: 'ข้อใดคือเกณฑ์อุณหภูมิกายและค่า PaCO2 ที่สำคัญของ Apnea Test?', qEN: 'Which prerequisite core temperature and PaCO2 threshold apply to the Apnea Test?', optsTH: ['อุณหภูมิกาย >= 35°C และ PaCO2 >= 60 mmHg (หรือเพิ่ม >= 20 mmHg)', 'อุณหภูมิกาย 31°C และ PaCO2 30 mmHg', 'ไม่ต้องตรวจอุณหภูมิกาย'], optsEN: ['Core temp >= 35°C and PaCO2 >= 60 mmHg (or >= 20 mmHg rise)', 'Core temp 31°C and PaCO2 30 mmHg', 'Temperature check is unnecessary'], ans: 0 },
    { qTH: 'หากญาติเห็นแขนผู้ป่วยสมองตายกระตุก (Lazarus Sign) ข้อใดคือคำอธิบายที่ถูกต้อง?', qEN: 'How should you explain Lazarus Sign to a grieving family?', optsTH: ['ผู้ป่วยกำลังฟื้นคืนสติ', 'เป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณสมองฟื้น', 'ต้องหยุดเครื่องช่วยหายใจทันที'], optsEN: ['The patient is waking up', 'It is a spinal cord reflex, not brain recovery', 'Stop ventilation immediately'], ans: 1 },
    { qTH: 'เป้าหมายความดันเฉลี่ย (MAP) ในการดูแลผู้บริจาคสมองตายใน ICU (DMGs) คือข้อใด?', qEN: 'What is the target MAP in ICU Donor Management Goals (DMGs)?', optsTH: ['MAP 40–50 mmHg', 'MAP 60–100 mmHg', 'MAP > 140 mmHg'], optsEN: ['MAP 40–50 mmHg', 'MAP 60–100 mmHg', 'MAP > 140 mmHg'], ans: 1 },
    { qTH: 'หากผู้บริจาคสมองตายใน ICU ปัสสาวะออก > 3 mL/kg/hr ร่วมกับ Na+ > 155 mEq/L ควรนึกถึงภาวะใด?', qEN: 'Polyuria (> 3 mL/kg/hr) with Na+ > 155 mEq/L in a brain-dead donor strongly suggests:', optsTH: ['ภาวะเบาจืด (Diabetes Insipidus) — พิจารณาให้ DDAVP และปรับสารน้ำ', 'ภาวะไตวายเฉียบพลันระยะไม่มีปัสสาวะ', 'ภาวะน้ำตาลต่ำเฉียบพลัน'], optsEN: ['Diabetes Insipidus — consider DDAVP and balanced fluid replacement', 'Anuric renal failure', 'Severe hypoglycemia'], ans: 0 },
    { qTH: 'อุณหภูมิ Cold Chain มาตรฐานในการเก็บรักษาและขนส่งอวัยวะคือเท่าใด?', qEN: 'What is the standard Cold-Chain storage temperature for donor organs?', optsTH: ['-18°C ด้วยน้ำแข็งแห้ง', '2–4°C ในน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้ง)', '15–20°C อุณหภูมิห้อง'], optsEN: ['-18°C with dry ice', '2–4°C in melting crushed ice (never dry ice)', '15–20°C room temperature'], ans: 1 },
    { qTH: 'ระยะเวลาทอง Cold Ischemic Time (CIT) ของหัวใจและปอดอยู่ที่ประมาณกี่ชั่วโมง?', qEN: 'What is the typical Cold Ischemic Time (CIT) window for heart and lungs?', optsTH: ['4–6 ชั่วโมง', '24–36 ชั่วโมง', '7–14 วัน'], optsEN: ['4–6 hours', '24–36 hours', '7–14 days'], ans: 0 },
    { qTH: 'ระยะเวลาที่เหมาะสมในการจัดเก็บกระจกตาหลังเสียชีวิตคือภายในกี่ชั่วโมง?', qEN: 'Within how many hours should corneas ideally be recovered?', optsTH: ['ภายใน 6–8 ชั่วโมง', 'ภายใน 72 ชั่วโมง', 'ภายใน 7 วัน'], optsEN: ['Within 6–8 hours', 'Within 72 hours', 'Within 7 days'], ans: 0 },
    { qTH: 'หลังเสร็จสิ้นการจัดเก็บอวัยวะ ครอบครัวสามารถประกอบพิธีรดน้ำศพได้หรือไม่?', qEN: 'Can donor families still hold a traditional open-casket funeral after organ recovery?', optsTH: ['ไม่ได้ทุกกรณี', 'ได้ตามปกติ เพราะศัลยแพทย์เย็บตกแต่งร่างอย่างประณีตสมเกียรติและคืนร่างภายใน 12–24 ชม.', 'ต้องรออย่างน้อย 7 วัน'], optsEN: ['Never allowed', 'Yes—surgeons restore the body with full dignity and return it within 12–24 hrs', 'Must wait at least 7 days'], ans: 1 },
    { qTH: 'ข้อใดคือข้อควรระวังสำคัญที่สุดสำหรับผู้ป่วยหลังปลูกถ่ายอวัยวะที่ทานยากดภูมิคุ้มกัน?', qEN: 'Which safety rule is vital for post-transplant recipients on immunosuppressants?', optsTH: ['ทานยาตรงเวลาทุกวัน ห้ามหยุดยาเอง งดของดิบ NSAIDs และสมุนไพรไม่ทราบแหล่ง', 'หยุดยาได้ทันทีเมื่อรู้สึกสบายดี', 'รับประทานยาแก้ปวดกลุ่ม NSAIDs เป็นประจำทุกวัน'], optsEN: ['Take meds strictly on time; avoid raw food, NSAIDs, and unverified herbs', 'Stop meds once feeling well', 'Take daily NSAIDs for comfort'], ans: 0 },
    { qTH: 'หน่วยคะแนนการศึกษาต่อเนื่อง CNEU ในหลักสูตรนี้สงวนสิทธิ์ให้วิชาชีพใด?', qEN: 'CNEU continuing education credits in this course apply exclusively to which profession?', optsTH: ['พยาบาลวิชาชีพเท่านั้น (แพทย์และสหวิชาชีพรับรองเป็นชั่วโมงฝึกอบรมวิชาการ 8 ชม.)', 'ทุกสาขาวิชาชีพได้รับ CNEU เท่ากัน', 'เฉพาะนักศึกษาแพทย์'], optsEN: ['Registered Nurses only (physicians & allied health receive 8 certified clinical hours)', 'All professions receive identical CNEU', 'Medical students only'], ans: 0 }
  ];

  /**
   * Merge live Firestore / data.js lessons (videoId & documentUrl) onto the 20 base modules.
   */
  function mergeModules(externalLessons) {
    var extMap = {};
    if (Array.isArray(externalLessons)) {
      externalLessons.forEach(function (l, idx) {
        var id = Number((l && l.id) || (idx + 1));
        extMap[id] = l;
      });
    }
    return MODULES_20.map(function (base) {
      var ext = extMap[base.id] || null;
      return {
        id: base.id,
        unit: base.unit,
        min: Number((ext && ext.min) || base.min),
        th: (ext && ext.title) ? String(ext.title) : base.th,
        en: (ext && ext.titleEN) ? String(ext.titleEN) : base.en,
        summaryTH: (ext && ext.summaryTH) ? String(ext.summaryTH) : base.summaryTH,
        summaryEN: (ext && ext.summaryEN) ? String(ext.summaryEN) : base.summaryEN,
        videoId: (ext && ext.videoId) ? String(ext.videoId).trim() : base.videoId,
        videoUrl: (ext && ext.videoUrl) ? String(ext.videoUrl).trim() : '',
        documentUrl: (ext && ext.documentUrl) ? String(ext.documentUrl).trim() : base.documentUrl
      };
    });
  }

  /**
   * Resolve embeddable video URL from Google Drive ID, YouTube URL, or Vimeo URL.
   */
  function resolveVideoEmbedUrl(mod) {
    if (!mod) return '';
    var raw = String(mod.videoUrl || mod.videoId || '').trim();
    if (!raw) return '';
    if (/^https?:\/\//i.test(raw)) {
      if (raw.indexOf('drive.google.com/file/d/') !== -1) {
        var dm = raw.match(/\/d\/([a-zA-Z0-9_-]+)/);
        if (dm) return 'https://drive.google.com/file/d/' + dm[1] + '/preview';
      }
      if (raw.indexOf('youtube.com/watch') !== -1 || raw.indexOf('youtu.be/') !== -1) {
        var ym = raw.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
        if (ym) return 'https://www.youtube.com/embed/' + ym[1] + '?rel=0';
      }
      return raw;
    }
    return 'https://drive.google.com/file/d/' + encodeURIComponent(raw) + '/preview';
  }

  global.RJCLOUD_CURRICULUM_20 = {
    version: VERSION,
    RULES: RULES,
    MODULES_20: MODULES_20,
    EXAM_BANK_20: EXAM_BANK_20,
    mergeModules: mergeModules,
    resolveVideoEmbedUrl: resolveVideoEmbedUrl
  };
})(typeof window !== 'undefined' ? window : globalThis);
