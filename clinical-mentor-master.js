/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — CLINICAL MENTOR & AI NAVIGATOR (AI MASTER ULTRA 7.0)
 * ----------------------------------------------------------------------------
 * File: clinical-mentor-master.js (v2027.149 • Full 7.0-A & 7.0-B Complete)
 * Host: learn.coerj.com & coerj.com (Spatial & Multimodal Ecosystem Brain)
 * Public Export: window.RJCLOUD_MENTOR_MASTER
 *
 * AI Master Ultra 7.0 Capabilities:
 *   1. Spatial 3D Anatomy Co-Pilot Bridge (website.html Two-Way Control)
 *   2. Adaptive Dual-Persona Engine (Public Empathy Mode <-> Clinician ER/ICU)
 *   3. Multi-Turn Live SBAR Roleplay (3-Turn Attending/Red Cross + Zero-PII)
 *   4. Zero-PII Bedside Monitor / ABG Numeric Crop-OCR Vision Reader
 *   5. Hands-Free Shift Voice Loop (Auto-Listen after 24kHz TTS)
 *   6. Unified Clinical Readiness Score (CRS) + 6-Domain Safety + Admin Loop
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.155-ai-master-ultra-7.0-no-overlap';
  if (global.RJCLOUD_MENTOR_MASTER && global.RJCLOUD_MENTOR_MASTER.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, STORAGE KEYS & CLINICAL KNOWLEDGE CONSTANTS
  // ==========================================================================
  var WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_GAS_URL = 'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  var FIRESTORE_APP_ID = 'rjcloud-organ-2027';
  var FIRESTORE_CONFIG = {
    apiKey: 'AIzaSyCpvK0FCVVk9dt0ylHn_VzUStl7540UsbY',
    authDomain: 'rj-cloud-organ.firebaseapp.com',
    projectId: 'rj-cloud-organ',
    storageBucket: 'rj-cloud-organ.firebasestorage.app',
    messagingSenderId: '1030088973707',
    appId: '1:1030088973707:web:8104bb1d90ac6a58f8e38e'
  };

  var MEMORY_KEY = 'rjcloud_mentor_master_memory_v2';
  var QUIET_MODE_KEY = 'rjcloud_mentor_quiet_v4';
  var OSCE_RX_KEY = 'rjcloud_osce_prescription_v1';
  var WEEKLY_FOCUS_CACHE_KEY = 'rjcloud_weekly_focus_cache_v1';
  var RAG_CACHE_KEY = 'rjcloud_mentor_rag_cache_v1';
  var LANG_KEY = 'rjcloud_lang_v2';
  var USER_KEYS = ['rjcloud_user_v2', 'rjcloud_organ_state_v2027', 'rjcloud_active_session_v2027'];
  var SKILLLAB_HISTORY_KEY = 'rjcloud_skilllab_history_v2';

  var BKT_DOMAINS = [
    { key: 'braindeath', mod: 11, th: 'สมองตาย & ICU',   en: 'Brain Death & ICU' },
    { key: 'spikes',     mod: 8,  th: 'สื่อสาร SPIKES',   en: 'SPIKES & Grief' },
    { key: 'transplant', mod: 14, th: 'Cold Chain & OR',  en: 'Cold Chain & OR' },
    { key: 'policy',     mod: 2,  th: 'จริยธรรม & กม.',    en: 'Ethics & Policy' }
  ];

  var BELIEF_TO_MODULE = {
    bd:      { mod: 11, th: 'อธิบายภาวะสมองตาย (บทที่ 11)',        en: 'Brain Death Clarity (Mod 11)' },
    dignity: { mod: 16, th: 'ความสมเกียรติและการคืนร่าง (บทที่ 16)', en: 'Body Dignity & Restoration (Mod 16)' },
    fair:    { mod: 2,  th: 'ความโปร่งใสสภากาชาดไทย (บทที่ 2)',     en: 'Fairness & Zero Cost (Mod 2)' },
    family:  { mod: 10, th: 'โอบรับความเชื่อญาติผู้ใหญ่ (บทที่ 10)', en: 'Family & Elder Beliefs (Mod 10)' },
    ready:   { mod: 9,  th: 'หลัก Decoupling ไม่เร่งรัด (บทที่ 9)',  en: 'Decoupling & Readiness (Mod 9)' }
  };

  var CIT_ORGANS = [
    { id: 'heart',     icon: '❤️', th: 'หัวใจ & ปอด', en: 'Heart & Lungs', minH: 4,  maxH: 6  },
    { id: 'intestine', icon: '🩹', th: 'ลำไส้เล็ก',   en: 'Intestine',     minH: 6,  maxH: 8  },
    { id: 'liver',     icon: '🫀', th: 'ตับ',         en: 'Liver',         minH: 8,  maxH: 12 },
    { id: 'pancreas',  icon: '🧬', th: 'ตับอ่อน',     en: 'Pancreas',      minH: 12, maxH: 18 },
    { id: 'kidneys',   icon: '🫘', th: 'ไต 2 ข้าง',   en: 'Kidneys',       minH: 24, maxH: 36 }
  ];

  var SCREENER_ITEMS = [
    { id: 'gcs',      th: 'GCS ≤ 4–5 จากพยาธิสภาพสมองรุนแรงที่ทราบสาเหตุและแก้ไขไม่ได้',     en: 'GCS ≤ 4–5 from known irreversible structural brain injury' },
    { id: 'apnea',    th: 'ผู้ป่วยหายใจเองไม่ได้ (พึ่งเครื่องช่วยหายใจเต็มรูปแบบ)',             en: 'Apneic / fully dependent on mechanical ventilation' },
    { id: 'reflex',   th: 'สูญเสีย Brainstem Reflex (รูม่านตาไม่ตอบสนองแสง / ไม่มี Gag-Cough)', en: 'Absent brainstem reflexes (fixed pupils, no gag/cough)' },
    { id: 'confound', th: 'อุณหภูมิกาย ≥ 35°C และปราศจากฤทธิ์ยานอนหลับ/ยาคลายกล้ามเนื้อ',       en: 'Core temp ≥ 35°C and free of sedatives/neuromuscular blockers' },
    { id: 'contra',   th: 'ไม่มีข้อห้ามเด็ดขาด (มะเร็งระยะแพร่กระจาย / ติดเชื้อในกระแสเลือดคุมไม่ได้)', en: 'No absolute contraindication (metastatic cancer / uncontrolled sepsis)' }
  ];

  var CLINICAL_SYNONYMS = {
    'สมองตาย': ['brain death', 'apnea', 'brainstem', 'lazarus', 'แพทยสภา'],
    'apnea': ['สมองตาย', 'paco2', 'brainstem', 'หายใจ'],
    'cold chain': ['cit', '2-4', 'น้ำแข็ง', 'ขนส่ง', 'เวลาทอง', 'uw', 'htk'],
    'cit': ['cold chain', 'เวลาทอง', 'หัวใจ', 'ตับ', 'ไต'],
    'spikes': ['decoupling', 'แจ้งข่าวร้าย', 'ญาติ', 'empathy', 'ความเงียบ'],
    'dmg': ['dmgs', 'map', 'urine', 'ddavp', 'เบาจืด', 'icu'],
    'sbar': ['ส่งเวร', 'ประสานงาน', 'mdt', 'tc'],
    'ค่าใช้จ่าย': ['ฟรี', 'สภากาชาด', 'จริยธรรม', 'red cross', 'cost'],
    'ฉี่พุ่ง': ['เบาจืด', 'diabetes insipidus', 'ddavp', 'urine', 'dmg', 'sodium'],
    'ปัสสาวะเยอะ': ['เบาจืด', 'diabetes insipidus', 'ddavp', 'urine', 'dmg'],
    'ปัสสาวะออกมาก': ['เบาจืด', 'diabetes insipidus', 'ddavp', 'urine', 'dmg'],
    'แขนกระตุก': ['lazarus', 'spinal reflex', 'สมองตาย', 'brain death'],
    'ขยับเอง': ['lazarus', 'spinal reflex', 'สมองตาย', 'brain death'],
    'น้ำแข็งแห้ง': ['cold chain', '2-4', 'frostbite', 'น้ำแข็งบดละลาย'],
    'ความดันตก': ['autonomic storm', 'map', 'vasopressor', 'dmg', 'icu'],
    'ยากดภูมิ': ['tacrolimus', 'nsaid', 'สมุนไพร', 'ของดิบ', 'rejection', 'rsvp']
  };

  var KNOWLEDGE_GRAPH = [
    { id: 1,  domain: 'policy',     th: 'บทที่ 1 นโยบายและมาตรฐานการรับบริจาคอวัยวะแห่งชาติ ปี 2027', en: 'Module 1 National Organ Donation Policy & 2027 Standards', kw: ['นโยบาย', 'ราชวิถี', '1989', '8 ชีวิต', 'policy', 'standard', '2027'], factTH: 'ผู้บริจาคอวัยวะสมองตาย 1 ท่านสามารถช่วยต่อชีวิตใหม่ได้สูงสุดถึง 8 ชีวิต (หัวใจ ปอด 2 ตับ ไต 2 ตับอ่อน ลำไส้เล็ก) และเนื้อเยื่อ/กระจกตาอีกหลายสิบราย รพ.ราชวิถีบุกเบิกเปลี่ยนหัวใจ–ปอดตั้งแต่ปี 1989', factEN: 'One deceased organ donor can save up to 8 lives plus restore sight and heal dozens via corneas and tissues. Rajavithi Hospital pioneered Thailand’s first heart-lung transplant in 1989.' },
    { id: 2,  domain: 'policy',     th: 'บทที่ 2 กฎหมาย จริยธรรม และสภากาชาดไทย', en: 'Module 2 Legal Ethics & Thai Red Cross Allocation', kw: ['กฎหมาย', 'จริยธรรม', 'สภากาชาด', 'ค่าใช้จ่าย', 'ฟรี', 'ซื้อขาย', 'ethics', 'red cross', 'cost'], factTH: 'การจัดสรรอวัยวะทุกชิ้นอยู่ภายใต้ศูนย์รับบริจาคอวัยวะ สภากาชาดไทยอย่างโปร่งใส ห้ามซื้อขาย ครอบครัวผู้บริจาคไม่มีค่าผ่าตัดจัดเก็บอวัยวะเพิ่มเติม และได้รับเกียรติบัตรเชิดชูเกียรติ', factEN: 'All organs are transparently allocated by the Thai Red Cross Organ Donation Center. Commercialization is illegal, and donor families pay zero extra surgical recovery costs.' },
    { id: 3,  domain: 'braindeath', th: 'บทที่ 3 การคัดกรองผู้ป่วยเข้าข่ายสมองตายใน ER และ ICU', en: 'Module 3 Proactive Donor Identification (ER/ICU)', kw: ['คัดกรอง', 'trigger', 'gcs', 'er', 'icu', 'donor identification'], factTH: 'เกณฑ์ Donor Trigger ใน ER/ICU คือผู้ป่วยบาดเจ็บสมองรุนแรงหรือหลอดเลือดสมองแตกที่ GCS <= 4–5 พึ่งเครื่องช่วยหายใจเต็มรูปแบบ และสูญเสีย Brainstem Reflex ควรแจ้งทีมพยาบาล TC ตั้งแต่เนิ่นๆ', factEN: 'ER/ICU Donor Triggers include severe irreversible brain injury with GCS <= 4–5, full ventilator dependence, and loss of brainstem reflexes—refer early to the Transplant Coordinator.' },
    { id: 4,  domain: 'braindeath', th: 'บทที่ 4 ข้อบ่งชี้และข้อห้ามเด็ดขาดในการบริจาคอวัยวะ', en: 'Module 4 Eligibility & Absolute Contraindications', kw: ['ข้อห้าม', 'contraindication', 'มะเร็ง', 'ติดเชื้อ', 'sepsis', 'cancer'], factTH: 'ข้อห้ามเด็ดขาด ได้แก่ มะเร็งระยะแพร่กระจายที่ยังควบคุมไม่ได้ และภาวะติดเชื้อในกระแสเลือดรุนแรงที่ดื้อยา ทั้งนี้บางรายที่ไม่สามารถบริจาคอวัยวะได้อาจยังบริจาคกระจกตาได้ตามเกณฑ์ศูนย์ดวงตา', factEN: 'Absolute contraindications include active metastatic cancer and uncontrolled disseminated sepsis; corneal donation may still be evaluated separately by the Eye Bank.' },
    { id: 5,  domain: 'braindeath', th: 'บทที่ 5 การบันทึกข้อมูลผู้บริจาคเชิงรุกและ NOED Dashboard', en: 'Module 5 Proactive Donor Registry & NOED Dashboard', kw: ['noed', 'dashboard', 'เชิงรุก', 'conversion', 'audit'], factTH: 'NOED Dashboard ใช้ติดตามผู้ป่วยเข้าข่ายสมองตายเชิงรุกตั้งแต่ ER/ICU จนถึงการเจรจาและการจัดเก็บอวัยวะ เพื่อลด Missed Potential Donor ภายใต้มาตรฐาน PDPA', factEN: 'The NOED Dashboard tracks potential donors from ER/ICU through recovery to reduce missed opportunities and improve conversion rates under PDPA safeguards.' },
    { id: 6,  domain: 'braindeath', th: 'บทที่ 6 พยาธิสรีรวิทยาภาวะสมองตายและ Autonomic Storm', en: 'Module 6 Brain Death Pathophysiology & Autonomic Storm', kw: ['autonomic storm', 'เบาจืด', 'diabetes insipidus', 'di', 'hypotension', 'hypothermia'], factTH: 'ภาวะสมองตายก่อให้เกิด Autonomic Storm ความดันและชีพจรพุ่งสูงชั่วคราว ตามด้วยความดันตก ภาวะเบาจืด (ปัสสาวะมาก โซเดียมสูง) และอุณหภูมิกายต่ำ', factEN: 'Brainstem herniation triggers an initial Autonomic Storm followed by vasodilatory hypotension, Diabetes Insipidus (polyuria/hypernatremia), and hypothermia.' },
    { id: 7,  domain: 'spikes',     th: 'บทที่ 7 จิตวิทยาความสูญเสียและภาวะโศกเศร้าของครอบครัว', en: 'Module 7 Family Grief Psychology in ICU', kw: ['โศกเศร้า', 'grief', 'ช็อก', 'ความเงียบ', 'silence', 'ญาติ'], factTH: 'ครอบครัวที่เผชิญความสูญเสียฉับพลันมักเกิดอาการช็อก ปฏิเสธ หรือโกรธ ทีมดูแลต้องเปิดพื้นที่ปลอดภัย ใช้ความเงียบเยียวยา (Therapeutic Silence) 3–5 วินาที และไม่เร่งรัด', factEN: 'Acute grief causes shock, disbelief, or anger. Provide a quiet safe space, hold 3–5 seconds of therapeutic silence during tears, and avoid rushing decisions.' },
    { id: 8,  domain: 'spikes',     th: 'บทที่ 8 หลักการสื่อสารแบบ SPIKES สำหรับการแจ้งข่าวร้าย', en: 'Module 8 SPIKES Protocol for Breaking Bad News', kw: ['spikes', 'setting', 'perception', 'invitation', 'knowledge', 'empathy', 'แจ้งข่าวร้าย'], factTH: 'SPIKES ประกอบด้วย Setting (ห้องส่วนตัว) -> Perception (ถามความเข้าใจเดิม) -> Invitation -> Knowledge (ภาษาคนทั่วไป) -> Empathy (โอบรับอารมณ์) -> Strategy & Summary', factEN: 'SPIKES: Setting (private room), Perception, Invitation, Knowledge (plain language), Empathy (validate emotions), and Strategy & Summary.' },
    { id: 9,  domain: 'spikes',     th: 'บทที่ 9 กลยุทธ์ Decoupling แยกช่วงแจ้งข่าวจากการขอบริจาค', en: 'Module 9 Decoupling Strategy', kw: ['decoupling', 'แยกช่วง', 'ขอบริจาค', 'เร่งรัด', 'rupture'], factTH: 'Decoupling คือการแยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะอย่างชัดเจน รอให้ญาติเข้าใจและยอมรับการเสียชีวิตก่อนเสมอ หากเผลอเร่งให้ขอโทษและหยุดทันที', factEN: 'Decoupling separates brain death notification from the organ donation discussion. Wait until death is understood before gently offering donation as an honored option.' },
    { id: 10, domain: 'spikes',     th: 'บทที่ 10 การตอบข้อข้องใจ (Myth vs. Fact) และการเคารพสิทธิ์ญาติ', en: 'Module 10 Cultural Myths & Family Autonomy', kw: ['myth', 'fact', 'ชาติหน้า', 'มหาทาน', 'autonomy', 'เคารพสิทธิ์', 'ความเชื่อ'], factTH: 'ยืนยันตกแต่งร่างสมเกียรติ รดน้ำศพได้ปกติ แบ่งปันมุมมองเรื่องมหาทานบารมีอย่างเคารพความเชื่อญาติผู้ใหญ่ และเคารพสิทธิ์การตัดสินใจของครอบครัว 100%', factEN: 'Reassure dignified body restoration for normal funerals, honor cultural/spiritual beliefs, and affirm 100% unconditional respect for family autonomy.' },
    { id: 11, domain: 'braindeath', th: 'บทที่ 11 การวินิจฉัยภาวะสมองตายตามเกณฑ์แพทยสภาและ Apnea Test', en: 'Module 11 Brain Death Criteria, Apnea Test & Lazarus Sign', kw: ['สมองตาย', 'แพทยสภา', '6 ชั่วโมง', 'apnea', 'lazarus', 'กระตุก', 'brain death', 'brainstem'], factTH: 'วินิจฉัยโดยคณะแพทย์ที่ไม่ใช่ทีมปลูกถ่ายครบ 2 ครั้งห่างกัน >= 6 ชม. อุณหภูมิ >= 35°C ไม่ตกฤทธิ์ยา และผล Apnea Test (PaCO2 >= 60 mmHg) หายใจเองไม่ได้ ส่วน Lazarus Sign เป็นปฏิกิริยาไขสันหลัง ไม่ใช่สมองฟื้น', factEN: 'Confirmed by an independent panel across 2 exams >= 6 hrs apart (temp >= 35°C, no sedatives) plus positive Apnea Test (PaCO2 >= 60 mmHg). Lazarus sign is a spinal reflex, not brain recovery.' },
    { id: 12, domain: 'braindeath', th: 'บทที่ 12 การดูแลผู้บริจาคสมองตายใน ICU (Donor Management Goals)', en: 'Module 12 ICU Donor Management Goals (DMGs)', kw: ['dmg', 'dmgs', 'map', 'urine', 'spo2', 'sodium', 'ddavp', 'icu'], factTH: 'เป้าหมาย ICU DMGs: MAP 60–100 mmHg, Urine Output 0.5–3.0 mL/kg/hr (ให้ DDAVP หากเบาจืด), SpO2 >= 95%, PaO2 >= 100 mmHg, Na+ 135–155 mEq/L และอุณหภูมิ 36.0–37.5°C', factEN: 'ICU DMGs: MAP 60–100 mmHg, urine output 0.5–3.0 mL/kg/hr (treat DI with DDAVP), SpO2 >= 95%, PaO2 >= 100 mmHg, Na+ 135–155 mEq/L, core temp 36.0–37.5°C.' },
    { id: 13, domain: 'transplant', th: 'บทที่ 13 การประสานงานห้องผ่าตัดและจัดเก็บอวัยวะหลายระบบ', en: 'Module 13 Multi-Organ Procurement & OR Coordination', kw: ['or', 'ห้องผ่าตัด', 'procurement', 'cross-clamp', 'perfusion', 'honor walk'], factTH: 'ประสานเวลาทีมศัลยแพทย์หัวใจ ปอด ตับ ไต ให้พร้อมเพรียงก่อน Aortic Cross-Clamp และ Cold Perfusion พร้อมยืนสงบนิ่งให้เกียรติผู้บริจาค (Moment of Silence)', factEN: 'Synchronize thoracic and abdominal surgical teams prior to Aortic Cross-Clamp and cold perfusion, honoring the donor with a Moment of Silence.' },
    { id: 14, domain: 'transplant', th: 'บทที่ 14 มาตรฐาน Cold Chain (2–4°C) และระยะเวลาทอง CIT', en: 'Module 14 Cold-Chain 2–4°C & CIT Golden Windows', kw: ['cold chain', 'cit', '2-4', 'น้ำแข็ง', 'น้ำแข็งแห้ง', 'หัวใจ', 'ปอด', 'ตับ', 'ไต', 'เวลาทอง'], factTH: 'เก็บรักษาที่ 2–4°C ใน Triple Bag แช่น้ำยา UW/HTK ล้อมด้วยน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้ง) เวลาทอง CIT: หัวใจ/ปอด 4–6 ชม., ลำไส้เล็ก 6–8 ชม., ตับ 8–12 ชม., ตับอ่อน 12–18 ชม., ไต 24–36 ชม.', factEN: 'Store at 2–4°C in triple sterile bags with UW/HTK surrounded by melting crushed ice (never dry ice). CIT windows: Heart/Lungs 4–6h, Intestine 6–8h, Liver 8–12h, Pancreas 12–18h, Kidneys 24–36h.' },
    { id: 15, domain: 'transplant', th: 'บทที่ 15 การจัดเก็บและถนอมกระจกตาร่วมกับศูนย์ดวงตา สภากาชาดไทย', en: 'Module 15 Cornea Recovery & Eye Bank', kw: ['กระจกตา', 'ดวงตา', 'cornea', 'eye bank', 'ศูนย์ดวงตา'], factTH: 'จัดเก็บกระจกตาภายใน 6–8 ชม. ปิดเปลือกตาและวางก๊อซชุบน้ำเกลือหมาดประคบเย็นเบาๆ เก็บในน้ำยาศูนย์ดวงตาได้ 7–14 วัน ช่วยคืนแสงสว่างได้ถึง 2 ราย', factEN: 'Recover corneas within 6–8 hrs using moistened gauze over closed eyelids. Viable 7–14 days in Eye Bank media, restoring sight to 2 recipients.' },
    { id: 16, domain: 'spikes',     th: 'บทที่ 16 การคืนร่างผู้บริจาคอย่างสมเกียรติและการดูแลครอบครัว', en: 'Module 16 Dignified Donor Restoration & Bereavement Care', kw: ['คืนร่าง', 'ตกแต่งร่าง', 'สมเกียรติ', 'รดน้ำศพ', 'พิธีศพ', 'dignity', '12-24'], factTH: 'ทีมศัลยแพทย์เย็บตกแต่งร่างอย่างประณีตสมเกียรติ ส่งมอบร่างคืนครอบครัวภายในประมาณ 12–24 ชั่วโมง จัดพิธีรดน้ำศพและพิธีทางศาสนาได้ตามปกติทุกประการ', factEN: 'Surgeons restore the body with full dignity, returning the donor within 12–24 hours for normal open-casket and religious funeral ceremonies.' },
    { id: 17, domain: 'transplant', th: 'บทที่ 17 ภาพรวมการปลูกถ่ายไต หัวใจ ปอด และตับ โรงพยาบาลราชวิถี', en: 'Module 17 Kidney, Heart, Lung & Liver Transplantation', kw: ['ปลูกถ่ายไต', 'ปลูกถ่ายหัวใจ', 'ปลูกถ่ายตับ', 'crossmatch', 'hla', 'abo'], factTH: 'ตรวจความเข้ากันได้ของหมู่เลือด ABO, HLA และ Crossmatch ก่อนปลูกถ่ายเพื่อป้องกัน Hyperacute Rejection การปลูกถ่ายไตช่วยให้ผู้ป่วยพ้นการฟอกเลือดและมีคุณภาพชีวิตดีขึ้นมาก', factEN: 'ABO, HLA, and crossmatch testing prevent hyperacute rejection. Kidney transplantation frees ESRD patients from dialysis with superior survival.' },
    { id: 18, domain: 'transplant', th: 'บทที่ 18 การดูแลหลังปลูกถ่ายและการใช้ยากดภูมิคุ้มกันอย่างปลอดภัย', en: 'Module 18 Post-Transplant Care & Immunosuppression', kw: ['ยากดภูมิ', 'tacrolimus', 'rejection', 'สลัดอวัยวะ', 'nsaid', 'rsvp', 'red flag'], factTH: 'ทานยากดภูมิคุ้มกันตรงเวลาทุกวัน ห้ามหยุดยาเอง งดอาหารดิบ NSAIDs และสมุนไพรไม่ทราบแหล่ง สัญญาณเตือน Red Flags: ไข้ ปัสสาวะน้อย ปวดแผลปลูกถ่าย เหนื่อย หรือ RSVP สำหรับดวงตา', factEN: 'Take immunosuppressants strictly on time; avoid raw foods, NSAIDs, and unverified herbs. Urgent red flags: fever, low urine output, graft tenderness, dyspnea, or RSVP eye signs.' },
    { id: 19, domain: 'policy',     th: 'บทที่ 19 การทำงานร่วมกันของทีมสหวิชาชีพ (MDT) และตัวชี้วัด', en: 'Module 19 Multidisciplinary Team (MDT) & KPIs', kw: ['mdt', 'สหวิชาชีพ', 'kpi', 'ประสานงาน', 'tc', 'coordinator', 'sbar'], factTH: 'ความสำเร็จของการรับบริจาคและปลูกถ่ายอวัยวะเกิดจากความร่วมมือของทีมสหวิชาชีพ ทั้งแพทย์ พยาบาล ICU พยาบาลผู้ประสานงาน (TC) เภสัชกร และนักสังคมสงเคราะห์ โดยใช้โครงสร้างส่งเวร SBAR', factEN: 'Transplantation excellence depends on multidisciplinary coordination among physicians, ICU nurses, transplant coordinators, pharmacists, and social workers using structured SBAR handoffs.' },
    { id: 20, domain: 'spikes',     th: 'บทที่ 20 กรณีศึกษาคุณฌิชา และการเตรียมสอบรับประกาศนียบัตร', en: 'Module 20 Nicha Case & Certification Prep', kw: ['ฌิชา', 'nicha', 'osce', 'post-test', 'สอบ', 'ใบประกาศ', 'skill lab', 'cneu'], factTH: 'เกณฑ์รับใบประกาศนียบัตร QR 2 ภาษา: เรียนครบ >= 80% (หรือเทียบโอน Onsite) + ผ่านห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา + สอบ Post-test >= 80% (พยาบาลวิชาชีพได้รับหน่วยคะแนน CNEU)', factEN: 'Certification criteria: >= 80% modules (or onsite credit transfer) + 3D AI Skill Lab Nicha case + Post-test >= 80% for bilingual QR digital certificate.' }
  ];

  var TEN_STAGES = [
    { step: 1,  th: 'เปิดระบบและเลือกภาษา (TH/EN)',             en: 'Welcome & Language Setup',           doTH: 'เลือกภาษาที่ถนัดและเริ่มลงทะเบียนเข้าห้องเรียน', doEN: 'Select your preferred language and begin sign-in.', nextTH: 'เข้าสู่ขั้นตอนยืนยันตัวตนบุคลากร', nextEN: 'Proceed to clinician identity verification.' },
    { step: 2,  th: 'ยืนยันตัวตนบุคลากร & OTP',                en: 'Clinician Profile & OTP',            doTH: 'กรอกเลขใบอนุญาต (หรืออีเมลสำหรับนานาชาติ) และยืนยันรหัส OTP 6 หลัก', doEN: 'Enter your license/institutional email and verify your 6-digit OTP.', nextTH: 'ปลดล็อกแบบทดสอบวัดความรู้ก่อนเรียน (Pre-test)', nextEN: 'Unlocks the baseline diagnostic Pre-test.' },
    { step: 3,  th: 'แบบทดสอบก่อนเรียน (Pre-test)',             en: 'Pre-Test Diagnostic Assessment',     doTH: 'ทำ Pre-test เพื่อประเมินพื้นฐานความรู้ (ไม่มีผลตก/ผ่าน) เพื่อวางแผนติวเฉพาะบุคคล', doEN: 'Complete the baseline Pre-test (no pass/fail penalty) to personalize your coaching.', nextTH: 'ปลดล็อกบทเรียนคลินิกครบทั้ง 20 บท', nextEN: 'Unlocks all 20 clinical modules immediately.' },
    { step: 4,  th: 'บทเรียนฐานราก (บทที่ 1–6)',                en: 'Core Foundation (Modules 1–6)',      doTH: 'ศึกษาหลักนโยบาย จริยธรรม สภากาชาดไทย และพยาธิสรีรวิทยาภาวะสมองตาย', doEN: 'Study national policy, ethics, Thai Red Cross allocation, and brain death physiology.', nextTH: 'ก้าวสู่ทักษะสื่อสารครอบครัว SPIKES & Decoupling', nextEN: 'Advance to SPIKES & Decoupling family communication.' },
    { step: 5,  th: 'ศิลปะการสื่อสารญาติ (บทที่ 7–10)',         en: 'Family Communication (Modules 7–10)', doTH: 'เจาะลึกจิตวิทยาความสูญเสีย หลัก SPIKES และ Decoupling เพื่อเตรียมเข้าห้องฝึก 3 มิติ', doEN: 'Master grief psychology, SPIKES, and Decoupling before entering 3D Skill Lab.', nextTH: 'ศึกษาการวินิจฉัยสมองตายและดูแลผู้บริจาคใน ICU', nextEN: 'Proceed to brain death diagnosis and ICU donor care.' },
    { step: 6,  th: 'สมองตาย & มาตรฐาน Cold Chain (บทที่ 11–16)', en: 'Brain Death & Cold Chain (11–16)',   doTH: 'ทบทวนเกณฑ์แพทยสภา Apnea Test, เป้าหมาย ICU DMGs และ Cold Chain 2–4°C', doEN: 'Review brain death confirmation, ICU DMGs, and 2–4°C Cold Chain windows.', nextTH: 'ศึกษาการปลูกถ่ายอวัยวะและการดูแลหลังผ่าตัด', nextEN: 'Continue to transplantation and post-op care.' },
    { step: 7,  th: 'การปลูกถ่าย & เตรียมสอบ (บทที่ 17–20)',    en: 'Transplant & Capstone (17–20)',      doTH: 'เก็บชั่วโมงบทเรียนให้ครบ >= 80% พร้อมฟังสรุป 1 นาที 24kHz', doEN: 'Complete >= 80% of modules with 1-minute 24kHz clinical briefings.', nextTH: 'เข้าสู่ห้องฝึกจำลอง 3 มิติ AI Skill Lab คุณฌิชา', nextEN: 'Enter the 3D AI Skill Lab (Nicha Case).' },
    { step: 8,  th: 'ห้องฝึก 3 มิติ AI Skill Lab (Brain 6.0)',  en: '3D AI Skill Lab (AI Brain 6.0)',     doTH: 'ฝึกสื่อสาร 10 สเต็ปกับคุณฌิชา ตรวจกราฟความเชื่อ 5 มิติ และใช้ Time-Travel Replay แก้จุดพลาด', doEN: 'Practice 10 steps with Nicha, track the 5-dimension Belief Graph, and use Time-Travel Replay.', nextTH: 'ปลดล็อกข้อสอบวัดผลหลังเรียน (Post-test)', nextEN: 'Unlocks the Post-test Certification Exam.' },
    { step: 9,  th: 'สอบประเมินผล Post-test (>= 80%)',          en: 'Certification Post-Test (>= 80%)',   doTH: 'ทำข้อสอบ Post-test ให้ผ่านเกณฑ์ >= 80% (กดปุ่ม 🎯 ติวข้อสอบด่วน เพื่อเช็กความพร้อม BKT ก่อนสอบค่ะ)', doEN: 'Score >= 80% on the Post-test (use 🎯 Flash Quiz to verify your BKT mastery first!).', nextTH: 'ปลดล็อกใบประกาศนียบัตรดิจิทัล QR 2 ภาษา', nextEN: 'Unlocks your QR-verified bilingual certificate.' },
    { step: 10, th: 'สำเร็จหลักสูตร & Bedside Pocket Mode',     en: 'Certified Graduate & Bedside Mode',  doTH: 'ดาวน์โหลดใบประกาศฯ QR 2 ภาษา และใช้แท็บ 🩺 คู่มือ ER/ICU ช่วยงานคลินิกหน้างานได้ตลอดเวลา', doEN: 'Download your QR bilingual certificate and use the 🩺 Bedside ER/ICU Pocket Mode on shift.', nextTH: 'ยินดีด้วยค่ะ! ท่านสำเร็จหลักสูตรครบ 100% พร้อมใช้งานจริงหน้างาน', nextEN: 'Congratulations! 100% completed and ready for bedside clinical excellence.' }
  ];

  var FLASH_QUIZ_BANK = [
    { domain: 'spikes',     mod: 9,  difficulty: 0.2, qTH: 'หลักการ "Decoupling" ข้อใดถูกต้องที่สุด?', qEN: 'Which best describes the "Decoupling" strategy?', optsTH: ['ขอบริจาคพร้อมตอนแจ้งข่าวสมองตาย', 'แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะ', 'ให้ญาติเซ็นยินยอมก่อนแจ้งอาการ'], optsEN: ['Ask for donation during death notification', 'Separate brain death notification from the donation discussion', 'Hand over consent forms immediately'], ans: 1, expTH: 'บทที่ 9: ต้องแยกเวลาให้ญาติเข้าใจและยอมรับการเสียชีวิตจากภาวะสมองตายก่อนเสมอ ห้ามเร่งรัดค่ะ [MOD:9]', expEN: 'Module 9: Always separate death notification from donation discussion so the family can process grief first. [MOD:9]' },
    { domain: 'braindeath', mod: 11, difficulty: 0.4, qTH: 'หากญาติเห็นแขนผู้ป่วยสมองตายขยับกระตุก (Lazarus Sign) ควรอธิบายอย่างไร?', qEN: 'How should you explain an arm twitch (Lazarus Sign) in a brain-dead patient?', optsTH: ['ผู้ป่วยกำลังจะฟื้นคืนสติ', 'เป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณการฟื้นตัวของสมอง', 'ต้องหยุดเครื่องช่วยหายใจทันที'], optsEN: ['The patient is waking up', 'It is a spinal cord reflex, not a sign of brain recovery', 'Turn off the ventilator immediately'], ans: 1, expTH: 'บทที่ 11: Lazarus Sign เป็น Spinal Reflex จากไขสันหลัง โดยสมองและก้านสมองหยุดทำงานถาวรแล้วค่ะ [MOD:11]', expEN: 'Module 11: Lazarus sign originates from spinal reflexes while brainstem function has permanently ceased. [MOD:11]' },
    { domain: 'braindeath', mod: 12, difficulty: 0.3, qTH: 'เป้าหมายความดันเฉลี่ย (MAP) ในการดูแลผู้บริจาคสมองตายใน ICU (DMGs) คือข้อใด?', qEN: 'What is the target Mean Arterial Pressure (MAP) for ICU Donor Management Goals?', optsTH: ['MAP 40–50 mmHg', 'MAP 60–100 mmHg', 'MAP > 140 mmHg'], optsEN: ['MAP 40–50 mmHg', 'MAP 60–100 mmHg', 'MAP > 140 mmHg'], ans: 1, expTH: 'บทที่ 12: เป้าหมาย ICU DMGs คือ MAP 60–100 mmHg, Urine Output 0.5–3 mL/kg/hr และ SpO2 >= 95% ค่ะ [MOD:12]', expEN: 'Module 12: ICU DMGs target MAP 60–100 mmHg, urine output 0.5–3 mL/kg/hr, and SpO2 >= 95%. [MOD:12]' },
    { domain: 'transplant', mod: 14, difficulty: 0.3, qTH: 'อุณหภูมิ Cold Chain มาตรฐานสำหรับเก็บรักษาไตระหว่างขนส่งคือข้อใด?', qEN: 'What is the target Cold-Chain temperature for transporting recovered kidneys?', optsTH: ['-18°C ด้วยน้ำแข็งแห้ง', '2–4°C ในน้ำแข็งบดละลาย', '15–20°C อุณหภูมิห้อง'], optsEN: ['-18°C with dry ice', '2–4°C in melting crushed ice', '15–20°C room temperature'], ans: 1, expTH: 'บทที่ 14: เก็บรักษาที่ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งเพราะจะทำลายเซลล์อวัยวะค่ะ [MOD:14]', expEN: 'Module 14: Store at 2–4°C in melting crushed ice—never dry ice, which freezes and destroys tissue. [MOD:14]' },
    { domain: 'transplant', mod: 14, difficulty: 0.4, qTH: 'ระยะเวลาทอง (Cold Ischemic Time) ของหัวใจอยู่ที่ประมาณกี่ชั่วโมง?', qEN: 'What is the typical Cold Ischemic Time (CIT) window for a donated heart?', optsTH: ['4–6 ชั่วโมง', '24–36 ชั่วโมง', '7–14 วัน'], optsEN: ['4–6 hours', '24–36 hours', '7–14 days'], ans: 0, expTH: 'บทที่ 14: หัวใจและปอดมีระยะเวลาทองสั้นที่สุดคือประมาณ 4–6 ชั่วโมง ส่วนไตอยู่ที่ 24–36 ชั่วโมงค่ะ [MOD:14]', expEN: 'Module 14: Heart and lungs have the tightest CIT window (4–6 hours), while kidneys can reach 24–36 hours. [MOD:14]' },
    { domain: 'policy',     mod: 2,  difficulty: 0.1, qTH: 'ข้อใดถูกต้องเกี่ยวกับค่าใช้จ่ายในการผ่าตัดจัดเก็บอวัยวะ?', qEN: 'Which statement about organ recovery surgery costs is correct?', optsTH: ['ครอบครัวผู้บริจาคต้องร่วมจ่าย 50%', 'ไม่มีค่าใช้จ่ายเพิ่มเติมใดๆ สำหรับครอบครัวผู้บริจาค', 'ต้องจ่ายค่าขนส่งอวัยวะเอง'], optsEN: ['Family pays 50% of OR fees', 'Zero extra surgical cost to the donor’s family', 'Family pays transport fees'], ans: 1, expTH: 'บทที่ 2: ครอบครัวผู้บริจาคไม่มีค่าใช้จ่ายผ่าตัดจัดเก็บอวัยวะเพิ่มเติม และได้รับเกียรติบัตรจากสภากาชาดไทยค่ะ [MOD:2]', expEN: 'Module 2: Donor families incur zero extra recovery costs and receive a Thai Red Cross certificate of honor. [MOD:2]' },
    { domain: 'spikes',     mod: 10, difficulty: 0.2, qTH: 'เมื่อญาติขอเวลาปรึกษาญาติผู้ใหญ่ก่อนตัดสินใจ ทีมควรปฏิบัติอย่างไร?', qEN: 'When a grieving family asks for time to consult elders, what should you do?', optsTH: ['เร่งให้เซ็นภายใน 5 นาที', 'เคารพการตัดสินใจ เปิดพื้นที่ให้ครอบครัวปรึกษากันโดยไม่กดดัน', 'ยุติการตอบคำถามทั้งหมด'], optsEN: ['Urge them to sign within 5 minutes', 'Respect their autonomy and give unhurried space without pressure', 'End all communication'], ans: 1, expTH: 'บทที่ 10: การเคารพสิทธิ์การตัดสินใจของครอบครัว 100% โดยไม่กดดันคือหัวใจจริยธรรมคลินิกค่ะ [MOD:10]', expEN: 'Module 10: Unconditional respect for autonomous family decision-making is a core ethical principle. [MOD:10]' }
  ];

  var IRT_VIGNETTE_FALLBACKS = [
    {
      domain: 'braindeath', mod: 12, difficulty: 0.8, isIrt: true,
      qTH: '[เคสจำลอง ICU] ผู้ป่วยสมองตายน้ำหนัก 60 กก. ปัสสาวะออก 320 mL/hr ต่อเนื่อง 2 ชม. และ Serum Na+ พุ่งเป็น 161 mEq/L ควรจัดการอย่างไรเป็นอันดับแรก?',
      qEN: '[ICU Vignette] A 60 kg brain-dead donor produces 320 mL/hr urine for 2 hrs with Serum Na+ 161 mEq/L. What is the priority management?',
      optsTH: ['ให้ยาขับปัสสาวะเพิ่มทันที', 'ประเมินภาวะเบาจืด (Diabetes Insipidus) พิจารณาให้ DDAVP และทดแทนสารน้ำควบคุม Na+ 135–155 mEq/L', 'งดสารน้ำทุกชนิดและรอสังเกตอาการ 12 ชม.'],
      optsEN: ['Administer loop diuretics immediately', 'Treat suspected Diabetes Insipidus with DDAVP and fluid replacement targeting Na+ 135–155 mEq/L', 'Restrict all IV fluids for 12 hours'],
      ans: 1,
      expTH: 'บทที่ 12: ปัสสาวะ > 3 mL/kg/hr (5.3 mL/kg/hr) ร่วมกับ Na+ > 155 mEq/L บ่งชี้ภาวะเบาจืด (DI) ต้องให้ DDAVP และปรับสารน้ำเพื่อรักษาอวัยวะค่ะ [MOD:12]',
      expEN: 'Module 12: Urine > 3 mL/kg/hr (5.3 mL/kg/hr) with Na+ > 155 mEq/L indicates Diabetes Insipidus—treat promptly with DDAVP and balanced fluids. [MOD:12]'
    },
    {
      domain: 'braindeath', mod: 11, difficulty: 0.6, isIrt: true,
      qTH: '[เคสจำลองสมองตาย] ผล Apnea Test ของผู้ป่วยอุณหภูมิ 36.2°C พบ PaCO2 เพิ่มจาก 40 เป็น 64 mmHg โดยไม่มีการหายใจเอง แต่ญาติเห็นแขนกระตุกเล็กน้อย (Lazarus Sign) ข้อใดสรุปได้ถูกต้อง?',
      qEN: '[Brain Death Vignette] At 36.2°C, Apnea Test PaCO2 rises from 40 to 64 mmHg with no respiratory effort, but an arm twitches (Lazarus Sign). Which is accurate?',
      optsTH: ['ผล Apnea Test ผ่านเกณฑ์สมองตาย และ Lazarus Sign เป็นเพียงปฏิกิริยาไขสันหลัง ไม่ใช่สมองฟื้น', 'ต้องยกเลิกการวินิจฉัยสมองตายเพราะแขนยังขยับได้', 'ต้องรอให้ PaCO2 สูงเกิน 90 mmHg ก่อนจึงจะสรุปได้'],
      optsEN: ['Apnea Test is positive for brain death; Lazarus Sign is a spinal reflex, not brain recovery', 'Cancel brain death diagnosis because the arm moved', 'Wait until PaCO2 exceeds 90 mmHg before concluding'],
      ans: 0,
      expTH: 'บทที่ 11: อุณหภูมิ >= 35°C และ PaCO2 >= 60 mmHg (เพิ่ม >= 20 mmHg) ถือว่าผ่านเกณฑ์ Apnea Test ส่วน Lazarus Sign เกิดจากไขสันหลังค่ะ [MOD:11]',
      expEN: 'Module 11: Temp >= 35°C and PaCO2 >= 60 mmHg (+24 mmHg rise) confirms a positive Apnea Test; Lazarus Sign is a spinal cord reflex. [MOD:11]'
    },
    {
      domain: 'transplant', mod: 14, difficulty: 0.9, isIrt: true,
      qTH: '[เคสจำลอง Cold Chain] ทีมผ่าตัด Cross-Clamp เวลา 08:00 น. และต้องขนส่งหัวใจกับไตไปต่างจังหวัด ข้อใดปฏิบัติได้ถูกต้องตามมาตรฐาน?',
      qEN: '[Cold-Chain Vignette] Cross-clamp occurs at 08:00 for heart and kidney transport. Which protocol is standard?',
      optsTH: ['แช่น้ำแข็งแห้ง -18°C เพื่อให้เย็นนานที่สุด', 'บรรจุ Triple Bag แช่น้ำยา UW/HTK ในน้ำแข็งบดละลาย 2–4°C โดยเร่งส่งหัวใจภายใน 4–6 ชม. และไตภายใน 24–36 ชม.', 'ส่งไตก่อนหัวใจเพราะไตมีเวลาทองสั้นกว่า'],
      optsEN: ['Pack with dry ice at -18°C for maximum cooling', 'Triple-bag in UW/HTK with melting crushed ice at 2–4°C; prioritize heart (4–6h) over kidneys (24–36h)', 'Prioritize kidneys first since their CIT window is shorter'],
      ans: 1,
      expTH: 'บทที่ 14: หัวใจมีเวลาทอง CIT สั้นที่สุด (4–6 ชม.) และต้องเก็บที่ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งเด็ดขาดค่ะ [MOD:14]',
      expEN: 'Module 14: Heart has the tightest CIT (4–6 hrs) and all organs require 2–4°C melting crushed ice—never dry ice. [MOD:14]'
    }
  ];

  // ==========================================================================
  // 2. INTERNAL STATE, BKT / IRT ENGINE & CLOUD SYNC
  // ==========================================================================
  var EXTERNAL_RAG_CHUNKS = [];
  var externalRagLoaded = false;
  var cloudTwinSyncedFor = '';
  var weeklyFocusLoaded = false;
  var cloudSyncTimer = null;
  var citTickTimer = null;
  var voiceEl = null;
  var recogRef = null;
  var fabEl = null;
  var modalEl = null;
  var whisperEl = null;

  try { voiceEl = new Audio(); voiceEl.playsInline = true; } catch (_) {}

  var state = {
    open: false,
    mode: 'mentor',       // 'mentor' | 'bedside'
    persona: 'clinician', // 'public' | 'clinician'
    handsFree: false,
    bedsideTab: 'cit',    // 'cit' | 'calc' | 'screener' | 'sbar' | 'dmg'
    sbarMode: 'builder',  // 'builder' | 'drill'
    socraticMode: false,
    lang: 'th',
    busy: false,
    irtBusy: false,
    speaking: false,
    micLive: false,
    calcMicLive: false,
    sbarMicLive: false,
    calcVoiceNote: '',
    visionBusy: false,
    visionNote: '',
    sbarVitalsNote: '',
    sbarDrillInput: '',
    sbarDrillResult: null,
    sbarRole: 'physician', // 'physician' | 'redcross'
    sbarTurns: [],
    sbarBusy: false,
    sbarCovered: { S: false, B: false, A: false, R: false },
    sbarPiiFlagged: false,
    anatomyCtx: null,      // { organId, organTH, organEN, citTH, citEN, livesTH, livesEN }
    stageView: 1,
    memory: null,
    activeQuiz: null,
    lastAgentBanner: '',
    lastFollowUps: [],
    weeklyFocus: null,
    citClampTime: '',
    screenerChecks: { gcs: false, apnea: false, reflex: false, confound: false, contra: false },
    sbarOpts: { ward: 'ICU', familyNotified: false, dmgStable: true, copied: false },
    calc: { basePaco2: 40, postPaco2: 64, temp: 36.2, weight: 60, map: 72, urineHr: 90, spo2: 98, na: 144 },
    whisperVisible: false,
    cloudStatus: ''
  };

  function isRealHostEnv() {
    try {
      var h = String(global.location.hostname || '').toLowerCase();
      var p = String(global.location.protocol || '').toLowerCase();
      return (p === 'https:' || p === 'http:') && Boolean(h) && !/(googleusercontent|scf\.usercontent|webcontainer|stackblitz|codesandbox)/i.test(h);
    } catch (_) { return false; }
  }

  function isWebsiteHostContext() {
    try {
      var path = String(global.location.pathname || '').toLowerCase();
      return path.indexOf('website.html') !== -1;
    } catch (_) { return false; }
  }

  function getLang() {
    try {
      var l = document.documentElement.getAttribute('lang') || localStorage.getItem(LANG_KEY) || 'th';
      return String(l).toLowerCase() === 'en' ? 'en' : 'th';
    } catch (_) { return 'th'; }
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function copyTextSafe(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = String(text || '');
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) { return false; }
  }

  function createDefaultBkt() {
    return { braindeath: 0.45, spikes: 0.45, transplant: 0.45, policy: 0.45 };
  }

  function createDefaultBktStrength() {
    return { braindeath: 14, spikes: 14, transplant: 14, policy: 14 };
  }

  /* Ebbinghaus Forgetting Curve Decay */
  function applyForgettingDecay(prob, lastTs, strengthDays) {
    var p = typeof prob === 'number' ? prob : 0.45;
    if (!lastTs) return p;
    var dtDays = Math.max(0, (Date.now() - Number(lastTs)) / 86400000);
    if (dtDays < 0.5) return p;
    var s = Math.max(5, Number(strengthDays || 14));
    var pMin = 0.25;
    var decayed = pMin + Math.max(0, p - pMin) * Math.exp(-dtDays / s);
    return Math.max(0.20, Math.min(0.98, Number(decayed.toFixed(2))));
  }

  /* Bayesian Knowledge Tracing Posterior Update */
  function updateBktDomain(memObj, domainKey, isCorrect) {
    var nextBkt = Object.assign(createDefaultBkt(), (memObj && memObj.bkt) || {});
    var nextStr = Object.assign(createDefaultBktStrength(), (memObj && memObj.bktStrength) || {});
    var nextAt = Object.assign({}, (memObj && memObj.bktUpdatedAt) || {});
    var prior = applyForgettingDecay(nextBkt[domainKey], nextAt[domainKey], nextStr[domainKey]);
    var pSlip = 0.10, pGuess = 0.25, pTransit = 0.18;
    var posterior = isCorrect
      ? (prior * (1 - pSlip)) / (prior * (1 - pSlip) + (1 - prior) * pGuess)
      : (prior * pSlip) / (prior * pSlip + (1 - prior) * (1 - pGuess));
    var updated = posterior + (1 - posterior) * (isCorrect ? pTransit : 0.05);
    nextBkt[domainKey] = Math.max(0.12, Math.min(0.98, Number(updated.toFixed(2))));
    nextStr[domainKey] = isCorrect ? Math.min(60, (nextStr[domainKey] || 14) + 7) : Math.max(7, (nextStr[domainKey] || 14) - 3);
    nextAt[domainKey] = Date.now();
    memObj.bkt = nextBkt;
    memObj.bktStrength = nextStr;
    memObj.bktUpdatedAt = nextAt;
    return nextBkt;
  }

  /* Item Response Theory (2PL) Ability Theta Update */
  function updateIrtTheta(memObj, difficultyB, isCorrect) {
    var theta = typeof memObj.theta === 'number' && Number.isFinite(memObj.theta) ? memObj.theta : 0.0;
    var b = typeof difficultyB === 'number' && Number.isFinite(difficultyB) ? difficultyB : 0.0;
    var pCorrect = 1 / (1 + Math.exp(-1.25 * (theta - b)));
    var step = 0.42 * ((isCorrect ? 1 : 0) - pCorrect);
    memObj.theta = Math.max(-2.5, Math.min(2.5, Number((theta + step).toFixed(2))));
    return memObj.theta;
  }

  /* Firebase Helper (Lazy ESM Import only on real host) */
  async function getFirestoreBundle() {
    if (!isRealHostEnv()) return null;
    try {
      var mods = await Promise.all([
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js')
      ]);
      var app = mods[0].getApps().length === 0 ? mods[0].initializeApp(FIRESTORE_CONFIG) : mods[0].getApp();
      var auth = mods[1].getAuth(app);
      if (!auth.currentUser) await mods[1].signInAnonymously(auth).catch(function () {});
      var db = mods[2].getFirestore(app);
      return { db: db, fs: mods[2] };
    } catch (_) {
      return null;
    }
  }

  /* Zero-PII Cohort Misconception Telemetry (Global + Regional Breakdown) */
  async function recordCohortMisconception(domainKey, isCorrect, regionCode) {
    if (!domainKey) return;
    var fb = await getFirestoreBundle();
    if (!fb) return;
    try {
      var payload = { updatedAt: new Date().toISOString() };
      payload['total_' + domainKey] = fb.fs.increment(1);
      if (!isCorrect) payload['miss_' + domainKey] = fb.fs.increment(1);
      if (regionCode) {
        payload['reg_' + regionCode + '_total_' + domainKey] = fb.fs.increment(1);
        if (!isCorrect) payload['reg_' + regionCode + '_miss_' + domainKey] = fb.fs.increment(1);
      }
      await fb.fs.setDoc(
        fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'site_analytics', 'mentor_misconceptions'),
        payload,
        { merge: true }
      );
    } catch (_) {}
  }

  /* Pillar 3 & 6 (7.0): Zero-PII National SBAR Roleplay & CRS Telemetry */
  async function recordSbarTelemetry(score, piiHit, regionCode) {
    var s = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
    var fb = await getFirestoreBundle();
    if (!fb) return;
    try {
      var payload = {
        sbar_sum: fb.fs.increment(s),
        sbar_count: fb.fs.increment(1),
        updatedAt: new Date().toISOString()
      };
      if (piiHit) payload.sbar_pii_hits = fb.fs.increment(1);
      if (regionCode) {
        payload['reg_' + regionCode + '_sbar_sum'] = fb.fs.increment(s);
        payload['reg_' + regionCode + '_sbar_count'] = fb.fs.increment(1);
      }
      await fb.fs.setDoc(
        fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'site_analytics', 'mentor_misconceptions'),
        payload,
        { merge: true }
      );
    } catch (_) {}
  }

  /* Pillar 2 (6.0): Pull National Admin Command Loop (weeklyClinicalFocus) */
  async function pullWeeklyClinicalFocus() {
    if (weeklyFocusLoaded) return;
    weeklyFocusLoaded = true;
    try {
      var cached = JSON.parse(localStorage.getItem(WEEKLY_FOCUS_CACHE_KEY) || 'null');
      if (cached && cached.active && (cached.titleTH || cached.messageTH)) {
        state.weeklyFocus = cached;
      }
    } catch (_) {}

    var fb = await getFirestoreBundle();
    if (!fb) return;
    try {
      var snap = await fb.fs.getDoc(
        fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_config', 'settings')
      );
      if (snap.exists() && snap.data().weeklyClinicalFocus) {
        var wf = snap.data().weeklyClinicalFocus;
        state.weeklyFocus = wf.active ? wf : null;
        try { localStorage.setItem(WEEKLY_FOCUS_CACHE_KEY, JSON.stringify(wf)); } catch (_) {}
        if (state.open) renderModalContent();
      }
    } catch (_) {}
  }

  /* Cross-Device Cloud Learner Twin Sync (Zero-PII) */
  async function syncCloudLearnerTwin(direction, ctx, mem) {
    var lic = String((ctx && ctx.license) || (mem && mem.license) || '').trim().toUpperCase();
    if (!lic || lic === 'GUEST' || lic.length < 4) return;
    var fb = await getFirestoreBundle();
    if (!fb) return;
    try {
      var ref = fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lic);
      if (direction === 'pull') {
        var snap = await fb.fs.getDoc(ref);
        if (snap.exists() && snap.data().mentorTwin) {
          var twin = snap.data().mentorTwin;
          if (twin.bkt && typeof twin.bkt === 'object') {
            var merged = Object.assign(createDefaultBkt(), mem.bkt || {});
            Object.keys(twin.bkt).forEach(function (k) {
              if (typeof twin.bkt[k] === 'number') merged[k] = Math.max(merged[k] || 0.45, twin.bkt[k]);
            });
            mem.bkt = merged;
          }
          if (typeof twin.theta === 'number') mem.theta = twin.theta;
          if (typeof twin.quizCorrect === 'number') mem.quizCorrect = Math.max(mem.quizCorrect || 0, twin.quizCorrect);
          if (typeof twin.quizTotal === 'number') mem.quizTotal = Math.max(mem.quizTotal || 0, twin.quizTotal);
          if (typeof twin.lastSbarScore === 'number') mem.lastSbarScore = twin.lastSbarScore;
          saveMemory(mem, true);
          state.cloudStatus = 'synced';
          if (state.open) renderModalContent();
        }
      } else if (direction === 'push') {
        var curCtx = readLearnerContext();
        var curBkt = computeEffectiveBkt(curCtx, mem);
        var crsObj = computeClinicalReadiness(curCtx, mem, curBkt);
        await fb.fs.setDoc(ref, {
          mentorTwin: {
            version: VERSION,
            bkt: mem.bkt || createDefaultBkt(),
            theta: typeof mem.theta === 'number' ? mem.theta : 0.0,
            quizCorrect: Number(mem.quizCorrect || 0),
            quizTotal: Number(mem.quizTotal || 0),
            lastSbarScore: typeof mem.lastSbarScore === 'number' ? mem.lastSbarScore : null,
            crs: crsObj.score,
            updatedAt: new Date().toISOString()
          }
        }, { merge: true });
        state.cloudStatus = 'synced';
      }
    } catch (_) {}
  }

  /* Offline-First Hybrid RAG Index Loader (Caches JSON in localStorage) */
  function loadExternalKnowledgeIndex() {
    if (externalRagLoaded) return;
    externalRagLoaded = true;
    try {
      var cached = JSON.parse(localStorage.getItem(RAG_CACHE_KEY) || 'null');
      if (Array.isArray(cached) && cached.length > 0) EXTERNAL_RAG_CHUNKS = cached;
    } catch (_) {}
    if (!isRealHostEnv()) return;
    fetch('./mentor-knowledge-index.json?v=2027140', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.chunks) && data.chunks.length > 0) {
          EXTERNAL_RAG_CHUNKS = data.chunks;
          try { localStorage.setItem(RAG_CACHE_KEY, JSON.stringify(data.chunks)); } catch (_) {}
        }
      })
      .catch(function () {});
  }

  function resolveRegionShortCode(deptStr) {
    var d = String(deptStr || '');
    var m = d.match(/เขตสุขภาพที่\s*(\d{1,2})/);
    if (m) return 'R' + m[1];
    if (/กรุงเทพ|กรมการแพทย์|กทม/i.test(d)) return 'R13';
    return '';
  }

  function readLearnerContext() {
    var user = null;
    try {
      for (var i = 0; i < USER_KEYS.length; i++) {
        var raw = localStorage.getItem(USER_KEYS[i]) || sessionStorage.getItem(USER_KEYS[i]);
        if (!raw) continue;
        var parsed = JSON.parse(raw);
        var u = parsed && parsed.user ? parsed.user : parsed;
        if (u && (u.name || u.license || u.id)) { user = u; break; }
      }
    } catch (_) {}

    var labHist = [];
    try {
      var h = JSON.parse(localStorage.getItem(SKILLLAB_HISTORY_KEY) || '[]');
      if (Array.isArray(h)) labHist = h;
    } catch (_) {}

    var latestLab = labHist[0] || null;
    var weakestAxis = '', weakestScore = 101;
    if (latestLab && latestLab.axes && typeof latestLab.axes === 'object') {
      Object.keys(latestLab.axes).forEach(function (k) {
        var v = Number(latestLab.axes[k]);
        if (Number.isFinite(v) && v < weakestScore) { weakestScore = v; weakestAxis = k; }
      });
    }

    var beliefGraph = (latestLab && latestLab.beliefGraph && typeof latestLab.beliefGraph === 'object') ? latestLab.beliefGraph : null;
    var lowestBeliefKey = '', lowestBeliefPct = 101;
    if (beliefGraph) {
      Object.keys(beliefGraph).forEach(function (k) {
        var pct = Math.round(Number(beliefGraph[k] || 0) * 100);
        if (pct < lowestBeliefPct) { lowestBeliefPct = pct; lowestBeliefKey = k; }
      });
    }

    var completed = (user && Array.isArray(user.completedLessons)) ? user.completedLessons : [];
    var isExempt = Boolean(user && (user.isExemptHours || user.studyHoursExempt));
    var studyPct = isExempt ? 100 : Math.min(100, Math.round((completed.length / 20) * 100));
    var preDone = Boolean(user && user.pretest && user.pretest !== '-');
    var labDone = Boolean((user && user.skillLabPassed) || latestLab);
    var postDone = Boolean(user && (user.passed || Number(user.posttestPercent || 0) >= 80));

    var stage = 1;
    if (!user) stage = 2;
    else if (!preDone) stage = 3;
    else if (!isExempt && completed.length < 6) stage = 4;
    else if (!isExempt && completed.length < 10) stage = 5;
    else if (!isExempt && completed.length < 16) stage = 6;
    else if (!isExempt && studyPct < 80) stage = 7;
    else if (!labDone) stage = 8;
    else if (!postDone) stage = 9;
    else stage = 10;

    return {
      user: user,
      name: (user && (user.name || user.nameEN)) || '',
      license: (user && (user.learnerRefCode || user.license || user.id)) || 'GUEST',
      profession: (user && user.professionGroup) || '',
      hospital: (user && user.hospital) || '',
      regionCode: resolveRegionShortCode(user && user.department),
      completedLessons: completed,
      studyPct: studyPct,
      isExempt: isExempt,
      preDone: preDone,
      pretest: (user && user.pretest) || '-',
      labDone: labDone,
      labScore: latestLab ? Number(latestLab.score || 0) : (user && typeof user.skillLabLastScore === 'number' ? user.skillLabLastScore : null),
      labAttempts: labHist.length,
      beliefGraph: beliefGraph,
      lowestBeliefKey: lowestBeliefKey,
      lowestBeliefPct: lowestBeliefPct <= 100 ? lowestBeliefPct : null,
      consentProb: latestLab && typeof latestLab.consentProbability === 'number' ? Math.round(latestLab.consentProbability * 100) : null,
      bargeInCount: latestLab ? Number(latestLab.bargeInCount || 0) : 0,
      contradictionCount: latestLab ? Number(latestLab.contradictionCount || 0) : 0,
      weakestAxis: weakestAxis,
      weakestScore: weakestScore <= 100 ? weakestScore : null,
      postDone: postDone,
      posttest: (user && user.posttest) || '-',
      posttestPercent: (user && typeof user.posttestPercent === 'number') ? user.posttestPercent : null,
      stage: stage
    };
  }

  function loadMemory(licenseId) {
    var def = {
      license: licenseId || 'GUEST',
      messages: [],
      bkt: createDefaultBkt(),
      bktStrength: createDefaultBktStrength(),
      bktUpdatedAt: {},
      theta: 0.0,
      quizCorrect: 0,
      quizTotal: 0,
      lastSbarScore: null,
      lastVisitAt: new Date().toISOString()
    };
    try {
      var raw = JSON.parse(localStorage.getItem(MEMORY_KEY) || 'null');
      if (raw && raw.license === (licenseId || 'GUEST') && Array.isArray(raw.messages)) {
        return Object.assign(def, raw, {
          bkt: Object.assign(createDefaultBkt(), raw.bkt || {}),
          bktStrength: Object.assign(createDefaultBktStrength(), raw.bktStrength || {}),
          bktUpdatedAt: Object.assign({}, raw.bktUpdatedAt || {}),
          theta: typeof raw.theta === 'number' ? raw.theta : 0.0
        });
      }
    } catch (_) {}
    return def;
  }

  function saveMemory(mem, skipCloudPush) {
    try {
      mem.messages = (mem.messages || []).slice(-14);
      mem.lastVisitAt = new Date().toISOString();
      localStorage.setItem(MEMORY_KEY, JSON.stringify(mem));
      if (!skipCloudPush && mem.license && mem.license !== 'GUEST') {
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = setTimeout(function () {
          syncCloudLearnerTwin('push', { license: mem.license }, mem);
        }, 1200);
      }
    } catch (_) {}
  }

  function computeEffectiveBkt(ctx, mem) {
    var rawBkt = Object.assign(createDefaultBkt(), (mem && mem.bkt) || {});
    var strMap = Object.assign(createDefaultBktStrength(), (mem && mem.bktStrength) || {});
    var atMap = Object.assign({}, (mem && mem.bktUpdatedAt) || {});
    var base = {};
    var decayedDomains = [];

    Object.keys(rawBkt).forEach(function (k) {
      var dVal = applyForgettingDecay(rawBkt[k], atMap[k], strMap[k]);
      if (rawBkt[k] - dVal >= 0.05) decayedDomains.push(k);
      base[k] = dVal;
    });

    var doneSet = Array.isArray(ctx.completedLessons) ? ctx.completedLessons : [];
    var domainCounts = { braindeath: 0, spikes: 0, transplant: 0, policy: 0 };
    var domainTotals = { braindeath: 6, spikes: 5, transplant: 6, policy: 3 };
    doneSet.forEach(function (id) {
      var m = KNOWLEDGE_GRAPH.find(function (x) { return x.id === Number(id); });
      if (m && domainCounts[m.domain] !== undefined) domainCounts[m.domain] += 1;
    });

    Object.keys(base).forEach(function (k) {
      var studyRatio = ctx.isExempt ? 0.80 : (domainCounts[k] / Math.max(1, domainTotals[k]));
      var boosted = Math.max(base[k], 0.35 + studyRatio * 0.48);
      if (k === 'spikes' && ctx.labScore !== null) {
        boosted = Math.max(boosted, Math.min(0.96, ctx.labScore / 100));
      }
      base[k] = Math.min(0.98, Number(boosted.toFixed(2)));
    });
    base._decayedDomains = decayedDomains;
    return base;
  }

  function getWeakestBktDomains(bkt, count) {
    return BKT_DOMAINS.slice().sort(function (a, b) {
      return (bkt[a.key] || 0.45) - (bkt[b.key] || 0.45);
    }).slice(0, count || 2);
  }

  /* Pillar 6 (7.0): Unified Clinical Readiness Score (CRS = 0..100) */
  function computeClinicalReadiness(ctx, mem, bkt) {
    var b = bkt || computeEffectiveBkt(ctx || {}, mem || {});
    var bktAvg = ((b.braindeath || 0.45) + (b.spikes || 0.45) + (b.transplant || 0.45) + (b.policy || 0.45)) / 4;
    var theta = (mem && typeof mem.theta === 'number') ? mem.theta : 0.0;
    var irtProb = 1 / (1 + Math.exp(-theta));

    var labNorm = 0.50;
    if (ctx && ctx.beliefGraph) {
      var vals = Object.keys(ctx.beliefGraph).map(function (k) { return Number(ctx.beliefGraph[k] || 0); });
      if (vals.length > 0) labNorm = vals.reduce(function (a, c) { return a + c; }, 0) / vals.length;
    } else if (ctx && typeof ctx.labScore === 'number') {
      labNorm = Math.max(0.1, Math.min(1, ctx.labScore / 100));
    }

    var sbarNorm = (mem && typeof mem.lastSbarScore === 'number')
      ? Math.max(0.1, Math.min(1, mem.lastSbarScore / 100))
      : 0.60;

    var raw = 100 * (0.35 * bktAvg + 0.25 * irtProb + 0.25 * labNorm + 0.15 * sbarNorm);
    var score = Math.max(15, Math.min(99, Math.round(raw)));

    var weakestBkt = getWeakestBktDomains(b, 1)[0] || BKT_DOMAINS[0];
    var bottleneck = { key: 'ready', action: 'posttest', mod: 20, th: 'พร้อมสอบ Post-test ≥ 80% ในครั้งเดียว!', en: 'Ready to clear Post-test ≥ 80%!' };
    if (score < 82) {
      if (bktAvg <= labNorm && bktAvg <= sbarNorm) {
        bottleneck = { key: 'bkt', action: 'lesson', mod: weakestBkt.mod, th: 'เสริมหมวด ' + weakestBkt.th + ' (บทที่ ' + weakestBkt.mod + ')', en: 'Reinforce ' + weakestBkt.en + ' (Mod ' + weakestBkt.mod + ')' };
      } else if (labNorm <= sbarNorm) {
        bottleneck = { key: 'lab6', action: 'skilllab', mod: 9, th: 'ฝึกเคส 3 มิติ AI Skill Lab คุณฌิชา', en: 'Practice 3D AI Skill Lab (Nicha)' };
      } else {
        bottleneck = { key: 'sbar', action: 'sbar_drill', mod: 19, th: 'ซ้อมส่งเวร SBAR 4 แกนให้ได้ ≥ 75%', en: 'Score ≥ 75% in SBAR Live Drill' };
      }
    }
    return {
      score: score,
      ready: score >= 82,
      bktPct: Math.round(bktAvg * 100),
      irtPct: Math.round(irtProb * 100),
      labPct: Math.round(labNorm * 100),
      sbarPct: Math.round(sbarNorm * 100),
      bottleneck: bottleneck
    };
  }

  /* Pillar 1 (7.0): Spatial 3D Anatomy Command Bridge -> website.html */
  function sendAnatomyCommand(command, value) {
    try {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', {
        detail: { command: command, value: value }
      }));
      return true;
    } catch (_) { return false; }
  }

  function buildDynamicGreeting(ctx, lang) {
    var hr = new Date().getHours();
    var isEn = lang === 'en';
    var timeWordTH = hr >= 5 && hr < 12 ? 'สวัสดีตอนเช้าค่ะ' : (hr >= 12 && hr < 17 ? 'สวัสดีตอนบ่ายค่ะ' : (hr >= 17 && hr < 22 ? 'สวัสดีตอนเย็นค่ะ' : 'สวัสดีรอบดึกค่ะ (ดูแลสุขภาพช่วงเข้าเวรนะคะ)'));
    var timeWordEN = hr >= 5 && hr < 12 ? 'Good morning' : (hr >= 12 && hr < 17 ? 'Good afternoon' : (hr >= 17 && hr < 22 ? 'Good evening' : 'Welcome to your late-shift study'));
    var prof = String(ctx.profession || '');
    var roleTitleEN = /แพทย์|doctor/i.test(prof) ? 'Doctor' : (/พยาบาล|nurse/i.test(prof) ? 'Nurse' : 'Clinician');
    var displayName = ctx.name ? ctx.name : (state.persona === 'public' ? (isEn ? 'friend' : 'คุณผู้เยี่ยมชม') : (isEn ? roleTitleEN : 'บุคลากรทางการแพทย์'));

    if (state.persona === 'public') {
      var orgHintTH = state.anatomyCtx && state.anatomyCtx.organTH ? (' ตอนนี้ท่านกำลังชม ' + state.anatomyCtx.organTH + ' ถามหรือสั่ง “หมุนดูด้านหลัง” / “แยกเดี่ยว” ได้เลยนะคะ') : ' ถามข้อสงสัยเรื่องการบริจาคอวัยวะ Myth vs. Fact หรือการดูแลหลังปลูกถ่ายด้วยภาษาเข้าใจง่ายได้เลยค่ะ';
      var orgHintEN = state.anatomyCtx && state.anatomyCtx.organEN ? (' You are viewing the ' + state.anatomyCtx.organEN + '—ask anything or say “rotate back” / “solo view”!') : ' Ask anything about organ donation, Myth vs. Fact, or caring for loved ones after transplantation.';
      return isEn ? (timeWordEN + ', ' + displayName + '.' + orgHintEN) : (timeWordTH + ' ' + displayName + orgHintTH);
    }

    if (isWebsiteHostContext() && state.anatomyCtx && state.anatomyCtx.organId) {
      return isEn
        ? (timeWordEN + ', ' + displayName + '. Active 3D Organ: ' + state.anatomyCtx.organEN + ' (CIT ' + (state.anatomyCtx.citEN || '-') + '). Ask clinical questions or control the 3D view directly.')
        : (timeWordTH + ' ' + displayName + ' กำลังโฟกัสอวัยวะ 3 มิติ: ' + state.anatomyCtx.organTH + ' (เวลาทอง ' + (state.anatomyCtx.citTH || '-') + ') ถามเชิงคลินิกหรือสั่งคุมกล้อง 3 มิติได้เลยค่ะ');
    }

    if (isEn) {
      var tailEN = ctx.stage === 10
        ? ' You have graduated! Tap 🩺 Bedside ER/ICU for live CIT, Vision Scan, or 3-Turn SBAR Roleplay.'
        : (ctx.lowestBeliefKey && BELIEF_TO_MODULE[ctx.lowestBeliefKey]
          ? (' From AI Skill Lab 6.0, let’s reinforce ' + BELIEF_TO_MODULE[ctx.lowestBeliefKey].en + ' (' + ctx.lowestBeliefPct + '%).')
          : (' Stage ' + ctx.stage + '/10. Ask any clinical question, scan/speak ICU vitals, or try 3-Turn SBAR Roleplay!'));
      return timeWordEN + ', ' + displayName + '.' + tailEN;
    }

    var tailTH = ctx.stage === 10
      ? ' ยินดีด้วยที่เรียนจบครบ 100% ค่ะ! แตะแท็บ 🩺 คู่มือ ER/ICU เพื่อสแกนมอนิเตอร์, นาฬิกา CIT หรือซ้อมโทรส่งเวร SBAR 3 เทิร์นได้เลยค่ะ'
      : (ctx.lowestBeliefKey && BELIEF_TO_MODULE[ctx.lowestBeliefKey]
        ? (' จากกราฟความเชื่อ AI Skill Lab 6.0 ลองเสริมเรื่อง ' + BELIEF_TO_MODULE[ctx.lowestBeliefKey].th + ' (' + ctx.lowestBeliefPct + '%) อีกนิดจะสมบูรณ์แบบเลยค่ะ')
        : (' ตอนนี้อยู่ขั้นที่ ' + ctx.stage + '/10 พิมพ์ถาม, เปิดโหมดไร้สัมผัส 🎧, สแกนมอนิเตอร์ หรือซ้อมส่งเวร SBAR ได้เลยค่ะ'));
    return timeWordTH + ' ' + displayName + tailTH;
  }

  // ==========================================================================
  // 3. AI MASTER 6.0 CORE ENGINES (6-DOMAIN SAFETY, VOICE CALC, SBAR DRILL)
  // ==========================================================================
  function parseBedsideVitalsFromText(rawText) {
    var s = String(rawText || '').replace(/,/g, '').trim();
    if (!s) return null;
    var vals = {};
    var count = 0;
    var grab = function (re, key, minV, maxV) {
      var m = s.match(re);
      if (m && m[1]) {
        var n = parseFloat(m[1]);
        if (Number.isFinite(n) && n >= minV && n <= maxV) {
          vals[key] = n;
          count += 1;
        }
      }
    };
    grab(/(?:หนัก|น้ำหนัก|weight|wt)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i, 'weight', 15, 220);
    grab(/(?:map|ความดันเฉลี่ย|ความดัน\s*map)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i, 'map', 25, 190);
    grab(/(?:ปัสสาวะ|ฉี่|urine|uo)\s*(?:ออก)?\s*[:=]?\s*(\d{1,4}(?:\.\d+)?)/i, 'urineHr', 0, 2500);
    grab(/(?:spo2|ออกซิเจน|o2\s*sat|sat)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i, 'spo2', 50, 100);
    grab(/(?:โซเดียม|sodium|na\+?)\s*[:=]?\s*(\d{3}(?:\.\d+)?)/i, 'na', 100, 195);
    grab(/(?:อุณหภูมิ|ไข้|temp|temperature)\s*[:=]?\s*(\d{2}(?:\.\d+)?)/i, 'temp', 28, 43);
    grab(/(?:base\s*paco2|paco2\s*ตั้งต้น|co2\s*ตั้งต้น)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i, 'basePaco2', 15, 100);
    grab(/(?:post\s*paco2|paco2\s*หลัง|หลังทดสอบ|paco2)\s*[:=]?\s*(\d{2,3}(?:\.\d+)?)/i, 'postPaco2', 20, 140);
    return count > 0 ? { values: vals, count: count } : null;
  }

  /* Pillar 3 (6.0): 6-Domain Clinical Safety & Pharmacovigilance Verifier */
  function verifyClinicalSafety(replyText, lang) {
    var txt = String(replyText || '').trim();
    var isEn = lang === 'en';
    var warnings = [];
    var rulesChecked = 6;

    // Rule 1: Cold Chain (2-4°C, never dry ice)
    if (/(cold\s*chain|โคลด์เชน|ขนส่งอวัยวะ|เก็บรักษาอวัยวะ)/i.test(txt)) {
      if (/(น้ำแข็งแห้ง|dry\s*ice|-18|-20)/i.test(txt) && !/(ห้าม|ไม่ใช้|never|avoid|do\s*not)/i.test(txt)) {
        warnings.push(isEn
          ? 'Cold-Chain Safety: Store at 2–4°C in melting crushed ice—NEVER dry ice [MOD:14].'
          : 'ความปลอดภัย Cold Chain: ต้องเก็บที่ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งเด็ดขาดค่ะ [MOD:14]');
      }
    }

    // Rule 2: Apnea Test Prerequisites (Temp >= 35°C, PaCO2 >= 60)
    if (/(apnea\s*test|ทดสอบการหายใจ)/i.test(txt)) {
      if (/(temp|อุณหภูมิ)[^.\n]{0,20}(32|33|34)/i.test(txt) && !/(>=?\s*35|อย่างน้อย\s*35|ต่ำกว่า\s*35)/i.test(txt)) {
        warnings.push(isEn
          ? 'Apnea Test Safety: Core Temp must be ≥ 35°C and PaCO₂ ≥ 60 mmHg (or +20 mmHg rise) [MOD:11].'
          : 'เกณฑ์ Apnea Test: อุณหภูมิกายต้อง ≥ 35°C และ PaCO₂ ≥ 60 mmHg (หรือเพิ่ม ≥ 20 mmHg) ค่ะ [MOD:11]');
      }
    }

    // Rule 3: ICU DMGs & DI Safety
    if (/(diabetes\s*insipidus|เบาจืด)/i.test(txt) && /(งดสารน้ำ|restrict\s*all\s*fluid)/i.test(txt) && !/(ห้าม|ไม่ควร|never|avoid)/i.test(txt)) {
      warnings.push(isEn
        ? 'ICU DMG Safety: Treat Diabetes Insipidus with DDAVP and balanced fluid replacement, keeping Na⁺ 135–155 mEq/L [MOD:12].'
        : 'เกณฑ์ ICU DMGs: ภาวะเบาจืด (DI) พิจารณาให้ DDAVP และทดแทนสารน้ำเพื่อคุม Na⁺ 135–155 mEq/L ค่ะ [MOD:12]');
    }

    // Rule 4: Cornea Recovery Window (6-8 hrs)
    if (/(กระจกตา|cornea)/i.test(txt) && /(48\s*ชม|72\s*ชม|48\s*hour|72\s*hour)/i.test(txt) && !/(น้ำยา|media|7\s*[-–]\s*14)/i.test(txt)) {
      warnings.push(isEn
        ? 'Eye Bank Standard: Recover corneas within 6–8 hours after cardiac cessation (viable 7–14 days in media) [MOD:15].'
        : 'มาตรฐานศูนย์ดวงตา: ควรจัดเก็บกระจกตาภายใน 6–8 ชม. และเก็บในน้ำยาได้ 7–14 วันค่ะ [MOD:15]');
    }

    // Rule 5: Immunosuppressant Pharmacovigilance (Tacrolimus / NSAIDs / Herbs)
    if (/(tacrolimus|ยากดภูมิ|หลังปลูกถ่าย)/i.test(txt) && /(nsaid|ibuprofen|naproxen|สมุนไพร|ของดิบ|หยุดยาเอง)/i.test(txt) && !/(ห้าม|งด|เลี่ยง|avoid|never|do\s*not)/i.test(txt)) {
      warnings.push(isEn
        ? 'Pharmacovigilance Alert: Never self-stop immunosuppressants; strictly avoid NSAIDs, raw food, and unverified herbs [MOD:18].'
        : 'เตือนความปลอดภัยด้านยา: ห้ามหยุดยากดภูมิเอง และควรงดยาแก้ปวด NSAIDs ของดิบ และสมุนไพรไม่ทราบแหล่งค่ะ [MOD:18]');
    }

    // Rule 6: PDPA & Zero-Cost Donor Ethics
    if (/(ครอบครัว.*จ่ายค่าผ่าตัด|donor\s*family\s*pays\s*for\s*recovery)/i.test(txt) && !/(ไม่|zero|no\s*extra)/i.test(txt)) {
      warnings.push(isEn
        ? 'Ethics Standard: Donor families pay ZERO extra surgical recovery costs [MOD:2].'
        : 'มาตรฐานจริยธรรม: ครอบครัวผู้บริจาคไม่มีค่าใช้จ่ายผ่าตัดจัดเก็บอวัยวะเพิ่มเติมค่ะ [MOD:2]');
    }

    if (warnings.length > 0) {
      return { text: txt + '\n\n⚠️ ' + warnings.join(' '), verified: false, flagged: true, rulesChecked: rulesChecked };
    }
    return { text: txt, verified: true, flagged: false, rulesChecked: rulesChecked };
  }

  /* Pillar 1 (6.0): Interactive SBAR 4-Axis Evaluator + Zero-PII PDPA Guard */
  function evaluateSbarDrill(rawText, lang) {
    var txt = String(rawText || '').trim();
    var isEn = lang === 'en';
    if (!txt) return null;

    var hasS = /(gcs|สมองตาย|เข้าข่าย|อุบัติเหตุ|เลือดออกในสมอง|icu|er|หอผู้ป่วย|potential\s*donor|brain\s*injury|situation)/i.test(txt);
    var hasB = /(brainstem|reflex|ม่านตา|หายใจเองไม่ได้|เครื่องช่วยหายใจ|อุณหภูมิ|ยานอนหลับ|แจ้งญาติ|ventilator|sedative|background|temp)/i.test(txt);
    var hasA = /(map|ความดัน|ปัสสาวะ|urine|spo2|ออกซิเจน|โซเดียม|na\b|dmg|คงที่|เบาจืด|stable|assessment)/i.test(txt);
    var hasR = /(ประสาน|ขอทีม|tc|สภากาชาด|คณะแพทย์|ประเมิน|วินิจฉัย|recommend|refer|coordinator|panel)/i.test(txt);
    var piiHit = /(hn\s*[:=]?\s*\d{4,}|เลขบัตร|ประชาชน\s*\d|นาย\s*[ก-ฮ]{2,}|นาง\s*[ก-ฮ]{2,}|นางสาว\s*[ก-ฮ]{2,}|mr\.\s*[a-z]{2,}|mrs\.\s*[a-z]{2,})/i.test(txt);

    var axes = [
      { key: 'S', ok: hasS, th: 'Situation (ระบุวอร์ด/GCS/ผู้ป่วยเข้าข่าย)', en: 'Situation (Ward/GCS/Trigger)' },
      { key: 'B', ok: hasB, th: 'Background (สาเหตุ/Reflex/สถานะแจ้งญาติ)', en: 'Background (Reflexes/Confounders/Family)' },
      { key: 'A', ok: hasA, th: 'Assessment (ค่า ICU DMGs: MAP/UO/SpO2/Na)', en: 'Assessment (ICU DMGs: MAP/UO/SpO2/Na)' },
      { key: 'R', ok: hasR, th: 'Recommendation (ขอประสานทีม TC/คณะแพทย์)', en: 'Recommendation (Request TC / Panel Eval)' }
    ];
    var score = axes.filter(function (a) { return a.ok; }).length * 25;
    if (piiHit) score = Math.max(0, score - 15);

    var missing = axes.filter(function (a) { return !a.ok; }).map(function (a) { return a.key; });
    var reply = piiHit
      ? (isEn
          ? '⚠️ PDPA Alert: Avoid real patient names or HN numbers during handoff practice! Remove PII and keep reports anonymized.'
          : '⚠️ เตือนมาตรฐาน PDPA: พบข้อมูลที่คล้ายชื่อจริงหรือเลข HN ผู้ป่วย ควรรายงานแบบไม่ระบุตัวตนในระบบฝึกหรือแชทนะคะ')
      : (score === 100
          ? (isEn
              ? '🌟 Excellent 100/100 SBAR! As the TC on call, I have complete clinical context and will mobilize the evaluation panel immediately.'
              : '🌟 ยอดเยี่ยม 100/100 ค่ะ! ทีมพยาบาล TC ได้รับข้อมูลครบทั้ง 4 แกน S-B-A-R ชัดเจน พร้อมประสานคณะแพทย์ประเมินภาวะสมองตายทันทีค่ะ')
          : (isEn
              ? ('Good start (' + score + '/100). Please also mention: ' + missing.join(', ') + ' so the physician/TC can act immediately.')
              : ('สื่อสารได้ดีค่ะ (' + score + '/100) ลองเติมแกน ' + missing.join(', ') + ' เพิ่มอีกนิดเพื่อให้แพทย์และทีม TC วางแผนต่อได้ทันทีนะคะ')));

    return { score: score, axes: axes, piiHit: piiHit, reply: reply };
  }

  /* Pillar 3 (7.0): Multi-Turn Live SBAR Roleplay Engine (3 Turns + Attending/Red Cross AI) */
  async function submitSbarDrillTurn(rawText, ctx) {
    var txt = String(rawText || '').trim();
    if (!txt || state.sbarBusy) return;
    var isEn = state.lang === 'en';
    state.sbarBusy = true;
    state.sbarDrillInput = '';
    state.sbarTurns.push({ role: 'user', text: txt });

    var evalNow = evaluateSbarDrill(txt, state.lang);
    if (evalNow) {
      evalNow.axes.forEach(function (ax) { if (ax.ok) state.sbarCovered[ax.key] = true; });
      if (evalNow.piiHit) state.sbarPiiFlagged = true;
    }
    var userTurnCount = state.sbarTurns.filter(function (t) { return t.role === 'user'; }).length;
    var coveredKeys = ['S', 'B', 'A', 'R'].filter(function (k) { return state.sbarCovered[k]; });
    var missingKeys = ['S', 'B', 'A', 'R'].filter(function (k) { return !state.sbarCovered[k]; });
    var cumScore = Math.max(0, coveredKeys.length * 25 - (state.sbarPiiFlagged ? 15 : 0));
    var isFinalTurn = userTurnCount >= 3 || (missingKeys.length === 0 && !state.sbarPiiFlagged);

    renderModalContent();

    var aiRoleLabel = state.sbarRole === 'redcross'
      ? (isEn ? 'Thai Red Cross Organ Donation Center Coordinator' : 'พยาบาลผู้ประสานงานศูนย์รับบริจาคอวัยวะ สภากาชาดไทย')
      : (isEn ? 'ICU Attending Physician on Call' : 'แพทย์เวรเจ้าของไข้หอผู้ป่วยวิกฤต (ICU)');

    var aiReply = '';
    if (state.sbarPiiFlagged && evalNow && evalNow.piiHit) {
      aiReply = evalNow.reply;
    } else {
      var sbarPrompt = [
        'You are roleplaying a live 60-second clinical phone call as: ' + aiRoleLabel + ' (Rajavithi Hospital Protocol).',
        'Language: ' + (isEn ? '100% pure English' : '100% natural polite Thai clinical handoff') + '.',
        'Turn ' + userTurnCount + '/3. Covered SBAR axes so far: [' + coveredKeys.join(', ') + ']. Missing axes: [' + missingKeys.join(', ') + '].',
        isFinalTurn
          ? 'This is the final turn: acknowledge the handoff concisely (1-2 sentences), confirm next clinical step, and give 1 encouraging clinical note.'
          : 'Respond in-character in 1-2 brief realistic sentences and ask 1 targeted probing question about the missing SBAR axis (e.g., core temp >=35°C, sedative washout, MAP/UO/Na+, family notification status, or TC panel request).',
        'Recent transcript:\n' + state.sbarTurns.map(function (t) { return (t.role === 'user' ? 'CALLER: ' : 'RECEIVER: ') + t.text; }).join('\n')
      ].join('\n');

      try {
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 10000) : null;
        var res = await fetch(WORKER_URL, {
          method: 'POST', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'callGemini', prompt: sbarPrompt, temperature: 0.4, maxOutputTokens: 320 }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (res.ok) {
          var d = JSON.parse((await res.text()) || '{}');
          var rTxt = String(d.reply || d.text || '').trim();
          if (rTxt.length > 6) aiReply = rTxt;
        }
      } catch (_) {}
    }

    if (!aiReply) {
      if (isFinalTurn) {
        aiReply = isEn
          ? ('Copy that—handoff complete (' + cumScore + '/100). I will mobilize the evaluation team right away.')
          : ('รับทราบครบถ้วนค่ะ (คะแนน SBAR ' + cumScore + '/100) จะรีบประสานคณะแพทย์และทีม TC เข้าประเมินทันทีค่ะ');
      } else {
        var probeMapTH = {
          S: 'รับสายค่ะ รบกวนแจ้งหอผู้ป่วยและค่า GCS ปัจจุบันของผู้ป่วยเข้าข่ายสมองตายด้วยนะคะ',
          B: 'รับทราบค่ะ ตอนนี้อุณหภูมิกายเกิน 35 องศา และหยุดยานอนหลับหมดหรือยังคะ? แจ้งญาติเรื่องสมองตายแล้วหรือยัง?',
          A: 'ขอบคุณค่ะ ขอทราบค่า MAP, อัตราปัสสาวะ, SpO₂ และโซเดียมในเลือดตอนนี้ด้วยนะคะว่าคงที่ไหม?',
          R: 'ข้อมูลชัดมากค่ะ ตอนนี้ต้องการให้ทีมประสานคณะแพทย์ประเมินสมองตายหรือทีม TC เข้าไปดูแลต่อเลยไหมคะ?'
        };
        var probeMapEN = {
          S: 'Go ahead—which unit is the patient in and what is their current GCS?',
          B: 'Got it. Is core temp ≥35°C with sedatives cleared, and has the family been notified?',
          A: 'Thanks—could you share current MAP, urine output, SpO₂, and serum sodium?',
          R: 'Clear report. Would you like us to mobilize the brain-death evaluation panel and TC team now?'
        };
        var nextMiss = missingKeys[0] || 'A';
        aiReply = isEn ? probeMapEN[nextMiss] : probeMapTH[nextMiss];
      }
    }

    state.sbarTurns.push({ role: 'ai', text: aiReply });
    state.sbarDrillResult = {
      score: cumScore,
      axes: ['S', 'B', 'A', 'R'].map(function (k) { return { key: k, ok: Boolean(state.sbarCovered[k]) }; }),
      piiHit: state.sbarPiiFlagged,
      finalized: isFinalTurn,
      reply: aiReply
    };
    state.sbarBusy = false;

    if (isFinalTurn && state.memory) {
      state.memory.lastSbarScore = cumScore;
      saveMemory(state.memory);
      recordSbarTelemetry(cumScore, state.sbarPiiFlagged, ctx && ctx.regionCode);
    }
    renderModalContent();
  }

  function resetSbarRoleplay() {
    state.sbarTurns = [];
    state.sbarCovered = { S: false, B: false, A: false, R: false };
    state.sbarPiiFlagged = false;
    state.sbarDrillResult = null;
    state.sbarDrillInput = '';
    renderModalContent();
  }

  /* Pillar 4 (7.0): Zero-PII Bedside Monitor / ABG Numeric Crop-OCR Vision Reader */
  async function processBedsideVisionFile(file) {
    if (!file || state.visionBusy) return;
    var isEn = state.lang === 'en';
    state.visionBusy = true;
    state.visionNote = isEn
      ? '🔒 Cropping center numeric zone in-memory (Zero-PII) & reading vitals...'
      : '🔒 กำลังตัดเฉพาะกรอบตัวเลขกลางภาพในเครื่อง (Zero-PII ตัดแถบชื่อ/HN ออก) และอ่านค่าสัญญาณชีพ...';
    renderModalContent();

    try {
      var dataUrl = await new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onload = function () { resolve(reader.result); };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      var croppedB64 = await new Promise(function (resolve, reject) {
        var img = new Image();
        img.onload = function () {
          // Strict Privacy Crop: remove top 24% & bottom 18% (where hospital monitors/ABG slips place Patient Name & HN)
          var sx = Math.round(img.width * 0.08);
          var sy = Math.round(img.height * 0.24);
          var sw = Math.max(80, Math.round(img.width * 0.84));
          var sh = Math.max(80, Math.round(img.height * 0.58));
          var scale = Math.min(1, 768 / Math.max(sw, sh));
          var cw = Math.round(sw * scale), ch = Math.round(sh * scale);
          var cv = document.createElement('canvas');
          cv.width = cw; cv.height = ch;
          var c2d = cv.getContext('2d');
          c2d.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
          var out = cv.toDataURL('image/jpeg', 0.82);
          resolve(out.replace(/^data:image\/jpeg;base64,/i, ''));
        };
        img.onerror = reject;
        img.src = dataUrl;
      });

      var visionPrompt = 'Extract ONLY numeric bedside vitals/ABG values visible in this cropped clinical monitor or lab slip image. Do NOT read or output any patient names or IDs. Return ONLY valid JSON with numeric values (omit unknown fields): {"map":72,"spo2":98,"temp":36.5,"na":144,"urineHr":120,"basePaco2":40,"postPaco2":64}.';

      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          contents: [{
            role: 'user',
            parts: [
              { text: visionPrompt },
              { inlineData: { mimeType: 'image/jpeg', data: croppedB64 } }
            ]
          }],
          prompt: visionPrompt,
          responseMimeType: 'application/json',
          temperature: 0.1,
          maxOutputTokens: 256
        })
      });

      if (!res.ok) throw new Error('HTTP ' + res.status);
      var parsedRes = JSON.parse((await res.text()) || '{}');
      var rawTxt = String(parsedRes.reply || parsedRes.text || '').trim();
      var fb = rawTxt.indexOf('{'), lb = rawTxt.lastIndexOf('}');
      if (fb === -1 || lb <= fb) throw new Error('No numeric JSON detected');
      var vals = JSON.parse(rawTxt.slice(fb, lb + 1));

      var ranges = {
        map: [25, 190], spo2: [50, 100], temp: [28, 43], na: [100, 195],
        urineHr: [0, 2500], basePaco2: [15, 100], postPaco2: [20, 140], weight: [15, 220]
      };
      var applied = 0;
      Object.keys(ranges).forEach(function (k) {
        var n = Number(vals[k]);
        if (Number.isFinite(n) && n >= ranges[k][0] && n <= ranges[k][1]) {
          state.calc[k] = n;
          applied += 1;
        }
      });

      state.visionNote = applied > 0
        ? (isEn ? ('✓ Zero-PII Vision OCR filled ' + applied + ' values! Image discarded from memory.') : ('✓ อ่านตัวเลขเข้าเครื่องคิดเลขแล้ว ' + applied + ' ค่า (ทำลายภาพออกจากหน่วยความจำทันที Zero-PII)'))
        : (isEn ? 'Could not detect clear numbers—try closer framing or use Voice-to-Calc.' : 'อ่านตัวเลขไม่ชัดเจน ลองถ่ายใกล้เฉพาะตัวเลข หรือใช้ปุ่ม 🎙️ พูดค่าสัญญาณชีพแทนค่ะ');
    } catch (_) {
      state.visionNote = isEn
        ? 'Vision OCR unavailable right now—use 🎙️ Speak Vitals or type numbers directly.'
        : 'สแกนภาพไม่สำเร็จในขณะนี้ ใช้ปุ่ม 🎙️ พูดค่าสัญญาณชีพ หรือกรอกตัวเลขด้านล่างแทนได้ทันทีค่ะ';
    } finally {
      state.visionBusy = false;
      renderModalContent();
    }
  }

  function saveOscePrescription(domainKey, modId) {
    var map = {
      braindeath: { focusKey: 'bd', mod: 11, th: 'อธิบายภาวะสมองตาย & Lazarus Sign ด้วยภาษาคนทั่วไป (บทที่ 11)', en: 'Explain Brain Death & Lazarus Sign in plain language (Mod 11)' },
      spikes:     { focusKey: 'ready', mod: 9, th: 'ใช้หลัก Decoupling และความเงียบเยียวยาโดยไม่เร่งรัด (บทที่ 8–9)', en: 'Practice Decoupling & therapeutic silence without pressure (Mod 8–9)' },
      policy:     { focusKey: 'fair', mod: 2, th: 'ชี้แจงความโปร่งใสสภากาชาดไทยและไม่มีค่าใช้จ่ายเพิ่ม (บทที่ 2)', en: 'Reassure Thai Red Cross fairness & zero extra cost (Mod 2)' },
      transplant: { focusKey: 'dignity', mod: 16, th: 'ยืนยันความสมเกียรติในการคืนร่างและพิธีศพ (บทที่ 16)', en: 'Reassure dignified body restoration for normal funeral (Mod 16)' }
    };
    var item = map[domainKey] || map.spikes;
    var rx = {
      source: 'ai-master-ultra-7.0',
      domainKey: domainKey || 'spikes',
      focusKey: item.focusKey,
      targetMod: Number(modId) || item.mod,
      reasonTH: item.th,
      reasonEN: item.en,
      createdAt: Date.now()
    };
    try { localStorage.setItem(OSCE_RX_KEY, JSON.stringify(rx)); } catch (_) {}
    return rx;
  }

  function launchSkillLabWithPrescription(domainKey, modId) {
    saveOscePrescription(domainKey, modId);
    closeModal();
    global.location.href = './aiskilllab.html?lang=' + encodeURIComponent(state.lang) + '&rx=' + encodeURIComponent(domainKey || 'spikes');
  }

  function buildPersonalizedMicroPodcastScript(ctx, mem, lang) {
    var isEn = lang === 'en';
    var bkt = computeEffectiveBkt(ctx || {}, mem || {});
    var weak = getWeakestBktDomains(bkt, 2);
    var w1 = weak[0] || BKT_DOMAINS[0];
    var w2 = weak[1] || BKT_DOMAINS[1];
    var m1 = KNOWLEDGE_GRAPH.find(function (m) { return m.id === w1.mod; }) || KNOWLEDGE_GRAPH[10];
    var m2 = KNOWLEDGE_GRAPH.find(function (m) { return m.id === w2.mod; }) || KNOWLEDGE_GRAPH[13];
    var nameStr = (ctx && ctx.name) ? ctx.name : (isEn ? 'Clinician' : 'บุคลากรทางการแพทย์');

    if (isEn) {
      return 'Hello ' + nameStr + ', here is your 45-second AI Master 7.0 briefing. ' +
        'First priority — ' + w1.en + ' (' + Math.round((bkt[w1.key] || 0.45) * 100) + '% mastery): ' + m1.factEN + ' ' +
        'Second refresher — ' + w2.en + ': ' + m2.factEN + ' ' +
        'Keep going—one donor can save up to eight lives!';
    }
    return 'สวัสดีค่ะคุณ' + nameStr + ' นี่คือสรุปเสียงส่วนตัว 45 วินาทีจากพี่เลี้ยง เอไอ มาสเตอร์ 7.0 ค่ะ ' +
      'ประเด็นแรกที่ควรย้ำคือหมวด ' + w1.th + ' (ความแม่นยำ ' + Math.round((bkt[w1.key] || 0.45) * 100) + ' เปอร์เซ็นต์): ' + m1.factTH + ' ' +
      'ประเด็นที่สองคือหมวด ' + w2.th + ': ' + m2.factTH + ' ' +
      'สู้ๆ นะคะ เพราะหนึ่งผู้ให้ต่อชีวิตใหม่ได้ถึงแปดชีวิตค่ะ';
  }

  function playMicroPodcast45s(ctx) {
    speakText24kHz(buildPersonalizedMicroPodcastScript(ctx, state.memory, state.lang), state.lang);
  }

  // ==========================================================================
  // 4. AGENTIC TOOL ROUTER & HYBRID BM25 + SYNONYM RAG
  // ==========================================================================
  function expandQueryTokens(query) {
    var q = String(query || '').toLowerCase();
    var tokens = q.split(/[\s,.;:!?/()]+/).filter(function (w) { return w.length >= 2; });
    var expanded = tokens.slice();
    Object.keys(CLINICAL_SYNONYMS).forEach(function (k) {
      if (q.indexOf(k) !== -1) {
        CLINICAL_SYNONYMS[k].forEach(function (syn) {
          if (expanded.indexOf(syn) === -1) expanded.push(syn);
        });
      }
    });
    return expanded;
  }

  function retrieveRelevantModules(query, topK) {
    var q = String(query || '').toLowerCase();
    var tokens = expandQueryTokens(q);
    var scored = KNOWLEDGE_GRAPH.map(function (m) {
      var score = 0;
      if (q.indexOf(String(m.id)) !== -1 && (q.indexOf('บท') !== -1 || q.indexOf('module') !== -1 || q.indexOf('lesson') !== -1)) score += 9;
      for (var i = 0; i < m.kw.length; i++) {
        if (q.indexOf(m.kw[i].toLowerCase()) !== -1) score += 4.5;
      }
      var hay = (m.th + ' ' + m.en + ' ' + m.factTH + ' ' + m.factEN).toLowerCase();
      for (var j = 0; j < tokens.length; j++) {
        if (hay.indexOf(tokens[j]) !== -1) score += 1.5;
      }
      return { mod: m, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var hits = scored.filter(function (x) { return x.score > 1; }).slice(0, topK || 3).map(function (x) { return x.mod; });
    return hits.length > 0 ? hits : [KNOWLEDGE_GRAPH[7], KNOWLEDGE_GRAPH[10], KNOWLEDGE_GRAPH[13]];
  }

  function retrieveDeepChunks(query, topK) {
    if (!EXTERNAL_RAG_CHUNKS.length) return [];
    var q = String(query || '').toLowerCase();
    var tokens = expandQueryTokens(q);
    var scored = EXTERNAL_RAG_CHUNKS.map(function (ch) {
      var score = 0;
      var hay = (String(ch.titleTH || '') + ' ' + String(ch.titleEN || '') + ' ' + String(ch.contentTH || '') + ' ' + String(ch.contentEN || '') + ' ' + (Array.isArray(ch.tags) ? ch.tags.join(' ') : '')).toLowerCase();
      for (var i = 0; i < tokens.length; i++) {
        if (hay.indexOf(tokens[i]) !== -1) score += 2;
      }
      if (ch.moduleId && q.indexOf(String(ch.moduleId)) !== -1) score += 5;
      return { chunk: ch, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.filter(function (x) { return x.score >= 2; }).slice(0, topK || 2).map(function (x) { return x.chunk; });
  }

  function extractModuleCitations(text) {
    var s = String(text || '');
    var found = [];
    var re = /(?:\[MOD:|บทที่\s*|Module\s*)([0-9]{1,2})/gi;
    var m;
    while ((m = re.exec(s)) !== null) {
      var n = parseInt(m[1], 10);
      if (n >= 1 && n <= 20 && found.indexOf(n) === -1) found.push(n);
    }
    return found.slice(0, 3);
  }

  function detectAgenticCommand(rawText, lang, ctx, mem) {
    var q = String(rawText || '').trim();
    var low = q.toLowerCase();
    var isEn = lang === 'en';

    // 0. Spatial 3D Anatomy Commands (website.html Two-Way Control)
    if (isWebsiteHostContext() || state.anatomyCtx) {
      if (/(หมุน.*หลัง|ดูด้านหลัง|มุมด้านหลัง|rotate\s*back|back\s*view|posterior)/i.test(low)) {
        return {
          tool: 'anatomy_3d', cmd: 'rotateBack', val: true,
          banner: isEn ? '🔄 3D Anatomy: Rotated to Posterior View' : '🔄 สั่งหุ่น 3 มิติหมุนไปด้านหลังแล้วค่ะ',
          reply: isEn ? 'Rotated the 3D body to the posterior view so you can clearly inspect both kidneys, adrenal glands, and ureters.' : 'หมุนหุ่น Anatomy 3D ไปด้านหลังให้เรียบร้อยค่ะ จะเห็นตำแหน่งไตคู่ ต่อมหมวกไต และท่อไตชัดเจนเลยค่ะ'
        };
      }
      if (/(แยกเดี่ยว|ดูอวัยวะเดี่ยว|solo\s*mode|isolate)/i.test(low)) {
        var soloOrg = /(หัวใจ|heart)/i.test(low) ? 'heart' : (/(ไต|kidney)/i.test(low) ? 'kidneys' : (/(ตับอ่อน|pancreas)/i.test(low) ? 'pancreas' : (/(ตับ|liver)/i.test(low) ? 'liver' : (/(ปอด|lung)/i.test(low) ? 'lungs' : (/(กระจกตา|cornea)/i.test(low) ? 'corneas' : null)))));
        return {
          tool: 'anatomy_3d', cmd: 'setSolo', val: { solo: true, organId: soloOrg },
          banner: isEn ? '🔬 3D Anatomy: Isolated Solo View' : '🔬 สั่งแยกอวัยวะเดี่ยวบนหุ่น 3 มิติแล้วค่ะ',
          reply: isEn ? 'Switched 3D Anatomy into Solo Isolation mode for close-up inspection.' : 'เปิดโหมดแยกอวัยวะเดี่ยวบนหุ่น 3 มิติให้เรียบร้อยค่ะ หมุนซูมดูรายละเอียดได้รอบทิศทางเลยค่ะ'
        };
      }
      if (/(รวม\s*8|ดูทั้งหมด|รีเซ็ตมุม|reset\s*view|all\s*organs)/i.test(low)) {
        return {
          tool: 'anatomy_3d', cmd: 'resetView', val: true,
          banner: isEn ? '✨ 3D Anatomy: Reset to All 8 Organs' : '✨ รีเซ็ตหุ่น 3 มิติกลับสู่มุมรวมทั้ง 8 อวัยวะค่ะ',
          reply: isEn ? 'Reset the 3D Anatomy Observatory back to the full 8-organ view.' : 'รีเซ็ตมุมกล้องและแสดงรวมทั้ง 8 อวัยวะให้เรียบร้อยค่ะ'
        };
      }
      if (/(โหมดพีช|แสงพีช|peach\s*mood|โหมด\s*mri|วงแหวน\s*mri)/i.test(low)) {
        var isPeach = /(พีช|peach)/i.test(low);
        return {
          tool: 'anatomy_3d', cmd: isPeach ? 'setMood' : 'setScan', val: isPeach ? 'peach' : true,
          banner: isPeach ? '🌸 3D Dome: Peach Horizon Lighting' : '◎ 3D Dome: MRI Scan Ring Active',
          reply: isEn ? 'Updated the 3D Anatomy lighting and visualization mode.' : 'ปรับแสงและโหมดแสดงผลในหอสังเกตการณ์ 3 มิติให้เรียบร้อยค่ะ'
        };
      }
    }

    // 0B. Dual-Persona Switching
    if (/(โหมดประชาชน|โหมดครอบครัว|public\s*mode)/i.test(low)) {
      return {
        tool: 'persona', val: 'public',
        banner: isEn ? '👥 Switched to Public & Family Empathy Mode' : '👥 สลับเป็นโหมดประชาชน & ครอบครัวแล้วค่ะ',
        reply: isEn ? 'Switched to Public & Family Mode with warm, jargon-free guidance.' : 'สลับเป็นโหมดประชาชนและครอบครัวเรียบร้อยค่ะ ถามทุกข้อสงสัยด้วยภาษาเข้าใจง่ายได้เลยนะคะ'
      };
    }
    if (/(โหมดคลินิก|โหมดบุคลากร|clinician\s*mode)/i.test(low)) {
      return {
        tool: 'persona', val: 'clinician',
        banner: isEn ? '🩺 Switched to Clinician ER/ICU Pro Mode' : '🩺 สลับเป็นโหมดบุคลากรคลินิก ER/ICU แล้วค่ะ',
        reply: isEn ? 'Switched to Clinician Pro Mode with Bedside Calc, CIT Timer, CRS & SBAR Roleplay.' : 'สลับเป็นโหมดบุคลากรคลินิก ER/ICU เรียบร้อยค่ะ พร้อมเครื่องคิดเลข, นาฬิกา CIT และฝึกส่งเวร SBAR ค่ะ'
      };
    }

    // 1. Voice/Text Vitals Auto-Fill into Bedside Calculator
    var parsedVitals = parseBedsideVitalsFromText(q);
    if (parsedVitals && parsedVitals.count >= 2) {
      return {
        tool: 'fill_calc',
        vitals: parsedVitals.values,
        banner: isEn
          ? ('⚡ Voice-to-Calculator: Auto-filled ' + parsedVitals.count + ' vitals into Bedside Calc')
          : ('⚡ Voice-to-Calculator: แตกค่าสัญญาณชีพ ' + parsedVitals.count + ' ค่าลงเครื่องคิดเลขให้แล้วค่ะ'),
        reply: isEn
          ? 'Auto-filled your bedside vitals into the ICU DMG / Apnea Calculator. Review the live alerts or send directly to SBAR! [MOD:12]'
          : 'ดึงค่าสัญญาณชีพลงเครื่องคิดเลขคลินิกให้ครบ ' + parsedVitals.count + ' ค่าแล้วค่ะ ตรวจเกณฑ์แจ้งเตือนและกดส่งเข้าสคริปต์ SBAR ได้ทันทีค่ะ [MOD:12]'
      };
    }

    // 2. Interactive SBAR Drill
    if (/(ฝึกส่งเวร|ฝึก\s*sbar|sbar\s*drill|ซ้อม\s*sbar|practice\s*sbar)/i.test(low)) {
      return {
        tool: 'sbar_drill',
        banner: isEn ? '🗣️ Opened Interactive SBAR 4-Axis Drill' : '🗣️ เปิดโหมดฝึกพูดส่งเวร SBAR 4 แกนให้แล้วค่ะ',
        reply: isEn ? 'Switched to Interactive SBAR Voice Drill! Speak or type your handoff to get instant 4-axis S/B/A/R + PDPA scoring. [MOD:19]' : 'เปิดโหมดฝึกส่งเวร SBAR ให้แล้วค่ะ กดไมค์หรือพิมพ์รายงานเคสเพื่อให้ประเมินครบทั้ง 4 แกน S-B-A-R ได้เลยค่ะ [MOD:19]'
      };
    }

    // 3. Personalized 45s Audio Micro-Podcast
    if (/(พอดแคสต์|สรุปส่วนตัว|ฟังสรุป\s*45|micro-?podcast|daily\s*briefing)/i.test(low)) {
      return {
        tool: 'micro_podcast',
        banner: isEn ? '🎧 Playing Personalized 45s Clinical Micro-Podcast (24kHz)' : '🎧 กำลังเปิดสรุปเสียงส่วนตัว 45 วินาที (24kHz) ตามกราฟ BKT ค่ะ',
        reply: buildPersonalizedMicroPodcastScript(ctx, mem, lang)
      };
    }

    // 4. Bedside ER/ICU Tools
    if (/(คู่มือหน้างาน|คู่มือ\s*er|คู่มือ\s*icu|เครื่องคิดเลข|จับเวลา\s*cit|คัดกรอง\s*60|สร้าง\s*sbar|bedside|pocket\s*mode|open\s*calc|cit\s*timer)/i.test(low)) {
      var bTab = /(เครื่องคิดเลข|calc|apnea|คำนวณ)/i.test(low) ? 'calc'
        : (/(sbar|ส่งเวร)/i.test(low) ? 'sbar'
        : (/(คัดกรอง|60|trigger|screener)/i.test(low) ? 'screener'
        : (/(dmg|สคริปต์)/i.test(low) ? 'dmg' : 'cit')));
      return {
        tool: 'bedside',
        bedsideTab: bTab,
        banner: isEn ? ('🩺 Opened Bedside ER/ICU Tool: ' + bTab.toUpperCase()) : ('🩺 เปิดเครื่องมือหน้างาน ER/ICU (' + bTab.toUpperCase() + ') ให้แล้วค่ะ'),
        reply: isEn ? 'Switched to Bedside ER/ICU Pocket Copilot (100% Zero-PII & offline-capable).' : 'เปิดแท็บคู่มือหน้างาน ER/ICU ให้เรียบร้อยค่ะ ใช้งานได้ทันทีและรองรับการทำงานแบบออฟไลน์ค่ะ'
      };
    }

    // 5. Generate IRT Mini-Case Quiz
    if (/(สร้างเคส|โจทย์เคส|irt|vignette|case\s*quiz|เคสจำลอง)/i.test(low)) {
      return {
        tool: 'irt_quiz',
        banner: isEn ? '✨ Generating IRT Clinical Vignette calibrated to θ' : '✨ กำลังสร้างเคสจำลอง IRT ปรับความยากตามระดับ θ ค่ะ',
        reply: isEn ? 'Generating a fresh clinical mini-case calibrated to your current IRT ability level (θ).' : 'กำลังสร้างโจทย์เคสคลินิกจำลองใหม่ให้เหมาะกับระดับความสามารถ IRT (θ) ของท่านค่ะ'
      };
    }

    // 6. Adaptive Flash Quiz
    if (/(ติวข้อสอบ|ขอข้อสอบ|ทดสอบด่วน|ลองทำโจทย์|flash\s*quiz|quiz\s*me|จัดแผนติว)/i.test(low)) {
      return {
        tool: 'quiz',
        banner: isEn ? '🎯 Launched Adaptive BKT Flash Quiz' : '🎯 เปิดโหมดติวข้อสอบด่วนตามจุดอ่อน BKT ให้แล้วค่ะ',
        reply: isEn ? 'Starting an adaptive Flash Quiz targeted to your current BKT mastery profile!' : 'จัดโจทย์ติวข้อสอบด่วนให้ตรงกับหมวดที่ควรเสริมตามกราฟ BKT ของท่านแล้วค่ะ ลองเลือกคำตอบด้านล่างได้เลยนะคะ'
      };
    }

    // 7. Launch 3D AI Skill Lab / Exams / Cert
    if (/(เข้าห้องฝึก|เปิด\s*ai\s*skill\s*lab|ไปหาคุณฌิชา|ฝึกคุยกับคุณฌิชา|open\s*(3d\s*)?skill\s*lab)/i.test(low)) {
      return { tool: 'skilllab', banner: isEn ? '🚪 Launching 3D AI Skill Lab (Brain 6.0)' : '🚪 กำลังเปิดห้องฝึก 3 มิติ AI Skill Lab คุณฌิชาค่ะ', reply: isEn ? 'Opening 3D AI Skill Lab (AI Brain 6.0 Ultimate) now.' : 'กำลังพาท่านเข้าสู่ห้องฝึกสื่อสาร 3 มิติ AI Skill Lab คุณฌิชาค่ะ' };
    }
    if (/(ไปทำ\s*post-?test|เปิด\s*post-?test|สอบหลังเรียน|open\s*post-?test)/i.test(low)) {
      return { tool: 'posttest', banner: isEn ? '📝 Opening Post-test' : '📝 กำลังพาไปหน้าสอบ Post-test ค่ะ', reply: isEn ? 'Navigating to the Post-test Certification Exam.' : 'พาท่านไปหน้าสอบ Post-test เรียบร้อยค่ะ ขอให้ผ่าน >= 80% นะคะ!' };
    }
    if (/(ไปทำ\s*pre-?test|เปิด\s*pre-?test|สอบก่อนเรียน|open\s*pre-?test)/i.test(low)) {
      return { tool: 'pretest', banner: isEn ? '📝 Opening Pre-test' : '📝 กำลังพาไปหน้าทำ Pre-test ค่ะ', reply: isEn ? 'Opening the diagnostic Pre-test.' : 'เปิดหน้าทำ Pre-test ให้เรียบร้อยค่ะ' };
    }
    if (/(เปิดใบประกาศ|ดูใบประกาศ|ดาวน์โหลดใบประกาศ|open\s*certificate)/i.test(low)) {
      return { tool: 'certificate', banner: isEn ? '🏅 Opening Certificate Studio' : '🏅 เปิดหน้าใบประกาศนียบัตร QR ให้แล้วค่ะ', reply: isEn ? 'Opening your Bilingual QR Certificate Studio.' : 'เปิดหน้าสตูดิโอใบประกาศนียบัตร QR 2 ภาษาให้เรียบร้อยค่ะ' };
    }

    // 8. Jump to Specific Module
    var wantsOpen = /(เปิด|พาไป|ไปที่|เข้า|วาร์ป|ดูบท|open|jump\s*to|go\s*to|show\s*module|show\s*lesson)/i.test(low);
    var numMatch = low.match(/(?:บทที่|บท|module|lesson)\s*([0-9]{1,2})/i);
    if (wantsOpen && numMatch) {
      var modNum = parseInt(numMatch[1], 10);
      if (modNum >= 1 && modNum <= 20) {
        var modObj = KNOWLEDGE_GRAPH[modNum - 1];
        return {
          tool: 'lesson',
          lessonId: modNum,
          banner: isEn ? ('📖 Jumped to Module ' + modNum) : ('📖 วาร์ปเปิดบทที่ ' + modNum + ' ให้เรียบร้อยค่ะ'),
          reply: isEn
            ? ('Opened ' + modObj.en + '. Key point: ' + modObj.factEN + ' [MOD:' + modNum + ']')
            : ('เปิด ' + modObj.th + ' ให้บนหน้าจอเรียบร้อยค่ะ สรุปสั้นๆ: ' + modObj.factTH + ' [MOD:' + modNum + ']')
        };
      }
    }
    if (wantsOpen && /(สมองตาย|brain\s*death|apnea|cold\s*chain|spikes|decoupling|dmg|กระจกตา|cornea|ยากดภูมิ)/i.test(low)) {
      var hit = retrieveRelevantModules(q, 1)[0];
      if (hit) {
        return {
          tool: 'lesson',
          lessonId: hit.id,
          banner: isEn ? ('📖 Jumped to Module ' + hit.id) : ('📖 วาร์ปเปิดบทที่ ' + hit.id + ' ให้เรียบร้อยค่ะ'),
          reply: isEn
            ? ('Opened ' + hit.en + '. Key takeaway: ' + hit.factEN + ' [MOD:' + hit.id + ']')
            : ('เปิด ' + hit.th + ' ให้เรียบร้อยค่ะ สาระสำคัญ: ' + hit.factTH + ' [MOD:' + hit.id + ']')
        };
      }
    }

    return null;
  }

  function executeAgenticTool(cmd, ctx) {
    if (!cmd) return;
    state.lastAgentBanner = cmd.banner || '';
    if (cmd.tool === 'anatomy_3d') {
      if (cmd.cmd === 'setSolo' && cmd.val && cmd.val.organId) {
        sendAnatomyCommand('selectOrgan', cmd.val.organId);
        sendAnatomyCommand('setSolo', true);
      } else {
        sendAnatomyCommand(cmd.cmd, cmd.val);
      }
      return;
    }
    if (cmd.tool === 'persona') {
      state.persona = cmd.val === 'public' ? 'public' : 'clinician';
      if (state.persona === 'public') state.mode = 'mentor';
      return;
    }
    if (cmd.tool === 'fill_calc' && cmd.vitals) {
      Object.keys(cmd.vitals).forEach(function (k) { state.calc[k] = cmd.vitals[k]; });
      state.mode = 'bedside';
      state.bedsideTab = 'calc';
      return;
    }
    if (cmd.tool === 'sbar_drill') {
      state.mode = 'bedside';
      state.bedsideTab = 'sbar';
      state.sbarMode = 'drill';
      return;
    }
    if (cmd.tool === 'micro_podcast') {
      state.mode = 'mentor';
      playMicroPodcast45s(ctx);
      return;
    }
    if (cmd.tool === 'bedside') {
      state.mode = 'bedside';
      if (cmd.bedsideTab) state.bedsideTab = cmd.bedsideTab;
      return;
    }
    if (cmd.tool === 'quiz') {
      state.mode = 'mentor';
      state.activeQuiz = pickAdaptiveQuiz(ctx, state.memory);
      return;
    }
    if (cmd.tool === 'irt_quiz') {
      state.mode = 'mentor';
      launchGenerativeIrtQuiz(ctx);
      return;
    }
    if (cmd.tool === 'lesson') {
      setTimeout(function () { navigateAction('lesson', { lessonId: cmd.lessonId || 1 }); }, 550);
      return;
    }
    if (cmd.tool === 'skilllab' || cmd.tool === 'pretest' || cmd.tool === 'posttest' || cmd.tool === 'certificate') {
      setTimeout(function () { navigateAction(cmd.tool, {}); }, 550);
    }
  }

  function buildLocalGroundedFallback(query, ragMods, lang) {
    var isEn = lang === 'en';
    var deep = retrieveDeepChunks(query, 1)[0];
    if (deep) {
      return isEn
        ? ('[' + (deep.citeEN || ('Module ' + deep.moduleId)) + '] ' + (deep.contentEN || deep.contentTH) + ' [MOD:' + (deep.moduleId || 1) + ']')
        : ('[อ้างอิง: ' + (deep.citeTH || ('บทที่ ' + deep.moduleId)) + '] ' + (deep.contentTH || deep.contentEN) + ' [MOD:' + (deep.moduleId || 1) + ']');
    }
    var top = ragMods[0] || KNOWLEDGE_GRAPH[0];
    return isEn
      ? ('[' + top.en + '] ' + top.factEN + ' [MOD:' + top.id + ']')
      : ('[อ้างอิง ' + top.th + '] ' + top.factTH + ' [MOD:' + top.id + ']');
  }

  async function askAiMaster(userQuery, ctx, mem, lang) {
    var isEn = lang === 'en';
    var ragMods = retrieveRelevantModules(userQuery, 3);
    var deepChunks = retrieveDeepChunks(userQuery, 2);
    var ragContext = ragMods.map(function (m) {
      return '- ' + (isEn ? (m.en + ': ' + m.factEN) : (m.th + ': ' + m.factTH));
    }).join('\n');
    if (deepChunks.length > 0) {
      ragContext += '\nDEEP CLINICAL GUIDELINES:\n' + deepChunks.map(function (c) {
        return '- [' + (isEn ? (c.citeEN || 'Mod ' + c.moduleId) : (c.citeTH || 'บทที่ ' + c.moduleId)) + '] ' + (isEn ? c.contentEN : c.contentTH);
      }).join('\n');
    }

    var bkt = computeEffectiveBkt(ctx, mem);
    var bktSummary = 'braindeath=' + Math.round(bkt.braindeath * 100) + '%, spikes=' + Math.round(bkt.spikes * 100) + '%, transplant=' + Math.round(bkt.transplant * 100) + '%, policy=' + Math.round(bkt.policy * 100) + '%';
    var lab6Summary = ctx.beliefGraph
      ? ('AI Skill Lab 6.0 BeliefGraph -> lowest=' + ctx.lowestBeliefKey + '(' + ctx.lowestBeliefPct + '%), consentProb=' + ctx.consentProb + '%, bargeIns=' + ctx.bargeInCount + ', contradictions=' + ctx.contradictionCount)
      : ('AI Skill Lab=' + (ctx.labScore !== null ? ctx.labScore + '/100' : 'Not started'));
    var wfLine = state.weeklyFocus && state.weeklyFocus.active
      ? ('NATIONAL WEEKLY CLINICAL FOCUS FROM RAJAVITHI ADMIN: ' + (isEn ? (state.weeklyFocus.titleEN || state.weeklyFocus.titleTH) : state.weeklyFocus.titleTH))
      : '';
    var anatomyLine = state.anatomyCtx && state.anatomyCtx.organId
      ? ('LIVE 3D ANATOMY CONTEXT ON WEBSITE: User is viewing ' + state.anatomyCtx.organEN + ' (' + state.anatomyCtx.organTH + '), CIT=' + (state.anatomyCtx.citEN || '-') + ', Lives=' + (state.anatomyCtx.livesEN || '-') + '.')
      : '';
    var personaDirective = state.persona === 'public'
      ? (isEn
          ? 'DUAL-PERSONA = PUBLIC & FAMILY EMPATHY MODE: Speak warmly in plain, comforting everyday language. Zero heavy medical jargon. Address donation myths, dignity, zero cost, and post-transplant family care gently.'
          : 'โหมดประชาชนและครอบครัว (PUBLIC EMPATHY MODE): ตอบด้วยภาษาอบอุ่น อ่อนโยน เข้าใจง่ายสำหรับประชาชนทั่วไป หลีกเลี่ยงศัพท์แพทย์ยากๆ เน้นไขข้อข้องใจ ความสมเกียรติ ไม่มีค่าใช้จ่าย และวิธีดูแลคนรักหลังปลูกถ่ายค่ะ')
      : (isEn
          ? 'DUAL-PERSONA = CLINICIAN ER/ICU PRO MODE: Provide crisp evidence-based clinical reasoning aligned with Rajavithi 2027 Protocol.'
          : 'โหมดบุคลากรคลินิก ER/ICU: ตอบอย่างแม่นยำ กระชับ ตามเกณฑ์แพทยสภาและมาตรฐานโรงพยาบาลราชวิถีปี 2027 ค่ะ');

    var socraticDirective = state.socraticMode
      ? (isEn
          ? 'SOCRATIC TUTOR MODE ON: Give 1 concise clinical clue with [MOD:X] tag, then ask 1 thoughtful guiding question.'
          : 'โหมดอาจารย์ชวนคิด (SOCRATIC MODE ON): ให้คำใบ้คลินิกสั้นๆ 1 ประโยคพร้อมแท็ก [MOD:X] แล้วตั้งคำถามชวนคิดต่อ 1 ข้อให้ผู้เรียนลองคิดตามค่ะ')
      : (isEn
          ? 'DIRECT MODE: Reply concisely in 100% pure English (2–4 crisp sentences) and include exact module tags like [MOD:11] or [MOD:14] when relevant.'
          : 'โหมดตอบตรง: ตอบเป็นภาษาไทยที่สุภาพ อบอุ่น กระชับ ชัดเจน (2–4 ประโยค) และใส่แท็กอ้างอิงบทเรียนเช่น [MOD:11] หรือ [MOD:14] เมื่อเกี่ยวข้องค่ะ');

    var jsonSpec = 'TRUE JSON MULTI-TOOL ORCHESTRATOR: Return ONLY valid JSON: {"reply":"...","tools":[{"name":"openBedsideTab|openLesson|launchIrtQuiz|fillBedsideCalc|openSbarDrill|controlAnatomy3D","args":{}}],"followUpChips":["short suggestion 1","short suggestion 2"]}. For controlAnatomy3D use args {"command":"selectOrgan|rotateBack|resetView|setSolo|setMood","value":"heart|lungs|liver|kidneys|pancreas|intestine|corneas|tissues|true|peach"}. Always provide 2 short followUpChips in target language.';

    var sysPrompt = [
      isEn
        ? 'You are AI Master Ultra 7.0 — Spatial 3D-Aware, Dual-Persona & Safety-Verified Co-Pilot for Organ Cloud 2.0 (Rajavithi Hospital, Thailand).'
        : 'คุณคือ AI Master Ultra 7.0 — ผู้ช่วยอัจฉริยะเชื่อมต่อ Anatomy 3D และพี่เลี้ยงคลินิกมาตรฐานความปลอดภัย 6 ด้าน ประจำระบบ organ cloud 2.0 โรงพยาบาลราชวิถี',
      personaDirective,
      anatomyLine,
      'CLOUD LEARNER TWIN (Zero-PII): Name=' + (ctx.name || 'Clinician') + ', Profession=' + (ctx.profession || 'MDT') + ', Stage=' + ctx.stage + '/10, Study=' + ctx.studyPct + '%, IRT_theta=' + (mem.theta || 0) + ', BKT=[' + bktSummary + '], ' + lab6Summary + ', Posttest=' + ctx.posttest + '.',
      wfLine,
      'GROUNDED RAJAVITHI HYBRID RAG KNOWLEDGE:\n' + ragContext,
      socraticDirective,
      jsonSpec
    ].filter(Boolean).join('\n\n');

    var contents = [];
    var recent = (mem.messages || []).slice(-8);
    for (var i = 0; i < recent.length; i++) {
      var m = recent[i];
      if (m && m.text) contents.push({ role: m.role === 'ai' ? 'model' : 'user', parts: [{ text: String(m.text) }] });
    }
    contents.push({ role: 'user', parts: [{ text: userQuery }] });

    var endpoints = [WORKER_URL, LEGACY_GAS_URL];
    for (var e = 0; e < endpoints.length; e++) {
      try {
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 15000) : null;
        var res = await fetch(endpoints[e], {
          method: 'POST', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGemini',
            contents: contents,
            prompt: sysPrompt + '\n\nClinician Question: ' + userQuery,
            systemInstruction: sysPrompt,
            responseMimeType: 'application/json',
            temperature: 0.30,
            maxOutputTokens: 820
          }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (!res.ok) continue;
        var data = JSON.parse((await res.text()) || '{}');
        var rawReply = String(data.reply || data.text || data.response || '').trim();
        if (!rawReply || rawReply.length <= 8) continue;

        var parsedReply = rawReply;
        var followUps = [];
        var toolList = [];
        var fb = rawReply.indexOf('{'), lb = rawReply.lastIndexOf('}');
        if (fb !== -1 && lb > fb) {
          try {
            var j = JSON.parse(rawReply.slice(fb, lb + 1));
            if (j && typeof j.reply === 'string' && j.reply.trim()) {
              parsedReply = j.reply.trim();
              if (Array.isArray(j.followUpChips)) followUps = j.followUpChips.filter(Boolean).slice(0, 3);
              if (Array.isArray(j.tools)) toolList = j.tools.slice(0, 2);
            }
          } catch (_) {}
        }

        for (var tIdx = 0; tIdx < toolList.length; tIdx++) {
          var tc = toolList[tIdx];
          if (!tc || !tc.name) continue;
          var args = tc.args || {};
          if (tc.name === 'fillBedsideCalc' && typeof args === 'object') {
            ['weight', 'urineHr', 'map', 'spo2', 'na', 'temp', 'basePaco2', 'postPaco2'].forEach(function (k) {
              var n = Number(args[k]);
              if (Number.isFinite(n) && n > 0) state.calc[k] = n;
            });
            state.lastAgentBanner = isEn ? '⚡ AI 6.0 Tool: Updated Bedside Calculator' : '⚡ AI 6.0 Tool: กรอกค่าลงเครื่องคิดเลขคลินิกให้แล้วค่ะ';
          } else if (tc.name === 'openBedsideTab') {
            state.mode = 'bedside';
            state.bedsideTab = String(args.tab || 'calc');
          } else if (tc.name === 'openSbarDrill') {
            state.mode = 'bedside';
            state.bedsideTab = 'sbar';
            state.sbarMode = 'drill';
          } else if (tc.name === 'openLesson' && Number(args.moduleId) >= 1 && Number(args.moduleId) <= 20) {
            setTimeout((function (id) { return function () { navigateAction('lesson', { lessonId: id }); }; })(Number(args.moduleId)), 600);
          } else if (tc.name === 'controlAnatomy3D' && args.command) {
            sendAnatomyCommand(String(args.command), args.value);
            state.lastAgentBanner = isEn ? ('🫀 3D Anatomy Action: ' + args.command) : ('🫀 สั่งควบคุมหุ่น 3 มิติ: ' + args.command);
          } else if (tc.name === 'launchIrtQuiz') {
            launchGenerativeIrtQuiz(ctx);
          }
        }

        var safeCheck = verifyClinicalSafety(parsedReply, lang);
        state.lastFollowUps = followUps;
        return { text: safeCheck.text, verified: safeCheck.verified };
      } catch (_) {}
    }

    var fbTxt = buildLocalGroundedFallback(userQuery, ragMods, lang);
    var fbSafe = verifyClinicalSafety(fbTxt, lang);
    state.lastFollowUps = isEn ? ['Practice SBAR Drill', 'Generate IRT Case'] : ['ฝึกพูดส่งเวร SBAR', 'สร้างเคสจำลอง IRT'];
    return { text: fbSafe.text, verified: fbSafe.verified };
  }

  function pickAdaptiveQuiz(ctx, mem, forcedDomain) {
    var targetDom = forcedDomain || '';
    if (!targetDom) {
      var bkt = computeEffectiveBkt(ctx, mem);
      var lowestVal = 2;
      Object.keys(bkt).forEach(function (k) {
        if (k !== '_decayedDomains' && bkt[k] < lowestVal) { lowestVal = bkt[k]; targetDom = k; }
      });
    }
    var pool = FLASH_QUIZ_BANK.filter(function (q) { return q.domain === targetDom; });
    if (pool.length > 0) return pool[Math.floor(Math.random() * pool.length)];
    return FLASH_QUIZ_BANK[Math.floor(Math.random() * FLASH_QUIZ_BANK.length)];
  }

  async function generateIrtClinicalCase(ctx, mem, lang, forcedDomain) {
    var isEn = lang === 'en';
    var bkt = computeEffectiveBkt(ctx, mem);
    var weak = forcedDomain
      ? (BKT_DOMAINS.find(function (d) { return d.key === forcedDomain; }) || BKT_DOMAINS[0])
      : (getWeakestBktDomains(bkt, 1)[0] || BKT_DOMAINS[0]);
    var theta = typeof mem.theta === 'number' ? mem.theta : 0.0;
    var diffLevel = theta >= 0.7 ? 'advanced clinical vignette (2-3 lines with vitals/lab numbers)' : (theta <= -0.4 ? 'foundational clinical recall' : 'applied clinical scenario');
    var modObj = KNOWLEDGE_GRAPH.find(function (m) { return m.id === weak.mod; }) || KNOWLEDGE_GRAPH[10];

    var prompt = [
      'Generate 1 fresh multiple-choice clinical question for Rajavithi Hospital Organ Cloud 2.0.',
      'Target Domain: ' + weak.en + ' (Module ' + weak.mod + '). Grounded fact: ' + modObj.factEN,
      'Difficulty calibration (IRT theta=' + theta + '): ' + diffLevel + '.',
      'Language: ' + (isEn ? '100% pure English' : '100% natural Thai') + '.',
      'Return ONLY valid JSON: {"q":"...","opts":["A","B","C"],"ans":0,"exp":"...","mod":' + weak.mod + '}'
    ].join('\n');

    try {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 12000) : null;
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGemini', prompt: prompt, responseMimeType: 'application/json', temperature: 0.55, maxOutputTokens: 512 }),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (tm) clearTimeout(tm);
      if (res.ok) {
        var data = JSON.parse((await res.text()) || '{}');
        var raw = String(data.reply || data.text || '').trim();
        var fb = raw.indexOf('{'), lb = raw.lastIndexOf('}');
        if (fb !== -1 && lb > fb) {
          var parsed = JSON.parse(raw.slice(fb, lb + 1));
          if (parsed && parsed.q && Array.isArray(parsed.opts) && parsed.opts.length >= 3) {
            return {
              domain: weak.key,
              mod: Number(parsed.mod) || weak.mod,
              difficulty: Math.max(-1.0, Math.min(1.5, Number((theta + 0.3).toFixed(2)))),
              isIrt: true,
              qTH: parsed.q, qEN: parsed.q,
              optsTH: parsed.opts.slice(0, 3), optsEN: parsed.opts.slice(0, 3),
              ans: Math.max(0, Math.min(2, parseInt(parsed.ans, 10) || 0)),
              expTH: parsed.exp || modObj.factTH, expEN: parsed.exp || modObj.factEN
            };
          }
        }
      }
    } catch (_) {}

    var fbPool = IRT_VIGNETTE_FALLBACKS.filter(function (v) { return v.domain === weak.key; });
    if (fbPool.length > 0) return fbPool[Math.floor(Math.random() * fbPool.length)];
    return IRT_VIGNETTE_FALLBACKS[Math.floor(Math.random() * IRT_VIGNETTE_FALLBACKS.length)];
  }

  async function launchGenerativeIrtQuiz(ctx, forcedDomain) {
    if (state.irtBusy) return;
    state.irtBusy = true;
    renderModalContent();
    var q = await generateIrtClinicalCase(ctx || readLearnerContext(), state.memory || loadMemory('GUEST'), state.lang, forcedDomain);
    state.irtBusy = false;
    state.activeQuiz = q;
    renderModalContent();
  }

  // ==========================================================================
  // 5. 24kHz STUDIO VOICE, HANDS-FREE SHIFT LOOP & MICROPHONE CAPTURE
  // ==========================================================================
  function stopMentorVoice() {
    state.speaking = false;
    if (voiceEl) {
      try { voiceEl.onended = null; voiceEl.onerror = null; voiceEl.pause(); voiceEl.currentTime = 0; } catch (_) {}
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
    updateVoiceButtonUi();
  }

  async function speakText24kHz(text, lang, onCompleteCb) {
    var clean = String(text || '').replace(/\[MOD:\d+\]/g, '').trim();
    if (!clean) return;
    if (state.speaking) { stopMentorVoice(); return; }
    state.speaking = true;
    updateVoiceButtonUi();

    var finishVoice = function () {
      state.speaking = false;
      updateVoiceButtonUi();
      if (typeof onCompleteCb === 'function') onCompleteCb();
    };

    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', text: clean.slice(0, 440), voiceName: 'Sulafat' })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64 && voiceEl) {
          voiceEl.src = 'data:audio/wav;base64,' + b64;
          voiceEl.onended = voiceEl.onerror = finishVoice;
          await voiceEl.play();
          return;
        }
      }
    } catch (_) {}

    if ('speechSynthesis' in global) {
      try {
        var u = new SpeechSynthesisUtterance(clean);
        u.lang = lang === 'en' ? 'en-US' : 'th-TH';
        u.onend = u.onerror = finishVoice;
        global.speechSynthesis.speak(u);
        return;
      } catch (_) {}
    }
    finishVoice();
  }

  /* Pillar 5 (7.0): Hands-Free Shift Voice Loop Auto-Listen */
  function startHandsFreeAutoListen() {
    if (!state.handsFree || !state.open || state.mode !== 'mentor' || state.busy || state.speaking || !modalEl) return;
    var inputEl = modalEl.querySelector('#rjmChatInput');
    var formEl = modalEl.querySelector('#rjmChatForm');
    if (inputEl && formEl && !state.micLive) {
      toggleMicInput(inputEl, formEl, true);
    }
  }

  function toggleMicInput(inputEl, formEl, autoSubmitOnEnd) {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) return;
    if (state.micLive && recogRef) {
      try { recogRef.stop(); } catch (_) {}
      state.micLive = false;
      updateMicUi();
      return;
    }
    try {
      var rec = new SR();
      rec.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
      rec.interimResults = true;
      recogRef = rec;
      state.micLive = true;
      updateMicUi();
      var latestTranscript = '';
      rec.onresult = function (ev) {
        var tr = '';
        for (var i = 0; i < ev.results.length; i++) tr += ev.results[i][0].transcript;
        if (tr) {
          latestTranscript = tr.trim();
          if (inputEl) inputEl.value = latestTranscript;
        }
      };
      rec.onerror = function () { state.micLive = false; updateMicUi(); };
      rec.onend = function () {
        state.micLive = false;
        updateMicUi();
        if ((autoSubmitOnEnd || state.handsFree) && latestTranscript && formEl) {
          if (/^(หยุด|จบการสนทนา|ปิดโหมดไร้สัมผัส|stop|end\s*session)/i.test(latestTranscript)) {
            state.handsFree = false;
            state.lastAgentBanner = state.lang === 'en' ? '🎧 Hands-Free Shift Loop paused.' : '🎧 ปิดโหมดไร้สัมผัสแล้วค่ะ';
            renderModalContent();
            return;
          }
          if (inputEl) inputEl.value = latestTranscript;
          formEl.dispatchEvent(new Event('submit', { cancelable: true }));
        }
      };
      rec.start();
    } catch (_) { state.micLive = false; updateMicUi(); }
  }

  function startCalcVoiceCapture() {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      state.calcVoiceNote = state.lang === 'en' ? 'Voice input not supported on this browser.' : 'เบราว์เซอร์นี้ไม่รองรับไมค์ กรุณากรอกตัวเลขด้านล่างแทนค่ะ';
      renderModalContent();
      return;
    }
    if (state.calcMicLive && recogRef) {
      try { recogRef.stop(); } catch (_) {}
      state.calcMicLive = false;
      renderModalContent();
      return;
    }
    try {
      var rec = new SR();
      rec.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
      rec.interimResults = false;
      recogRef = rec;
      state.calcMicLive = true;
      state.calcVoiceNote = state.lang === 'en' ? '🎙️ Listening... e.g. "Weight 60, MAP 58, Urine 350, Na 162"' : '🎙️ กำลังฟัง... พูดเช่น "หนัก 60 MAP 58 ปัสสาวะ 350 โซเดียม 162"';
      renderModalContent();
      rec.onresult = function (ev) {
        var tr = '';
        for (var i = 0; i < ev.results.length; i++) tr += ev.results[i][0].transcript;
        var parsed = parseBedsideVitalsFromText(tr);
        if (parsed && parsed.count > 0) {
          Object.keys(parsed.values).forEach(function (k) { state.calc[k] = parsed.values[k]; });
          state.calcVoiceNote = (state.lang === 'en' ? '✓ Parsed ' : '✓ กรอกอัตโนมัติ ') + parsed.count + (state.lang === 'en' ? ' values from: "' : ' ค่าจาก: "') + tr + '"';
        } else {
          state.calcVoiceNote = (state.lang === 'en' ? 'Heard: "' : 'ได้ยินว่า: "') + tr + (state.lang === 'en' ? '" — try saying Weight, MAP, Urine, Na.' : '" — ลองระบุคำว่า หนัก, MAP, ปัสสาวะ, โซเดียม ค่ะ');
        }
        state.calcMicLive = false;
        renderModalContent();
      };
      rec.onerror = rec.onend = function () { state.calcMicLive = false; renderModalContent(); };
      rec.start();
    } catch (_) { state.calcMicLive = false; renderModalContent(); }
  }

  function startSbarDrillVoiceCapture() {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) return;
    if (state.sbarMicLive && recogRef) {
      try { recogRef.stop(); } catch (_) {}
      state.sbarMicLive = false;
      renderModalContent();
      return;
    }
    try {
      var rec = new SR();
      rec.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
      rec.interimResults = false;
      recogRef = rec;
      state.sbarMicLive = true;
      renderModalContent();
      rec.onresult = function (ev) {
        var tr = '';
        for (var i = 0; i < ev.results.length; i++) tr += ev.results[i][0].transcript;
        if (tr) {
          state.sbarDrillInput = tr;
          var curCtx = readLearnerContext();
          submitSbarDrillTurn(tr, curCtx);
        }
        state.sbarMicLive = false;
        renderModalContent();
      };
      rec.onerror = rec.onend = function () { state.sbarMicLive = false; renderModalContent(); };
      rec.start();
    } catch (_) { state.sbarMicLive = false; renderModalContent(); }
  }

  // ==========================================================================
  // 6. CLASSROOM BRIDGE NAVIGATION & STYLES
  // ==========================================================================
  function navigateAction(action, payload) {
    try {
      global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', {
        detail: Object.assign({ action: action }, payload || {})
      }));
    } catch (_) {}
    if (action === 'skilllab') {
      closeModal();
      global.location.href = './aiskilllab.html?lang=' + encodeURIComponent(state.lang);
      return;
    }
    if (action === 'lesson' || action === 'pretest' || action === 'posttest' || action === 'certificate') {
      closeModal();
    }
  }

  function injectStyles() {
    if (document.getElementById('rj-mentor-master-style')) return;
    var st = document.createElement('style');
    st.id = 'rj-mentor-master-style';
    st.textContent = [
      /* Suppress any legacy mentor floating buttons, preview fallback, or old modals cleanly */
      '#rjMentorFab, #rjMentorBtn, #rjClinicalMentorBtn, #rjMentorModal, #rjMasterPreviewFab, .rj-mentor-fab, [data-legacy-mentor="true"], [data-rjm-legacy-hidden="1"]{display:none!important;visibility:hidden!important;pointer-events:none!important;}',

      /* Floating Apple Intelligence Warm Ivory Trigger Pill (Bottom-Left) */
      '#rjMasterFab{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:120;display:inline-flex;align-items:center;gap:9px;padding:8px 16px 8px 10px;border:1px solid rgba(255,255,255,0.96);border-radius:9999px;background:linear-gradient(180deg,rgba(255,253,247,0.95) 0%,rgba(251,240,223,0.93) 100%);backdrop-filter:blur(22px) saturate(185%);-webkit-backdrop-filter:blur(22px) saturate(185%);box-shadow:0 14px 30px -10px rgba(133,77,14,0.28),0 4px 12px -2px rgba(15,23,42,0.10),inset 0 1.5px 0 #ffffff;color:#1c1917;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Anuphan",sans-serif;font-size:13px;font-weight:600;letter-spacing:-0.01em;-webkit-font-smoothing:antialiased;cursor:pointer;touch-action:manipulation;transition:transform 0.24s cubic-bezier(0.22,1,0.36,1),box-shadow 0.24s ease,opacity 0.22s ease;}',
      'html[data-theme="dark"] #rjMasterFab{background:linear-gradient(180deg,rgba(24,32,50,0.92) 0%,rgba(13,20,34,0.94) 100%);border-color:rgba(253,230,138,0.32);box-shadow:0 16px 36px -10px rgba(0,0,0,0.75),0 0 22px -6px rgba(253,230,138,0.28),inset 0 1px 0 rgba(255,255,255,0.16);color:#f8fafc;}',
      '#rjMasterFab:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 18px 34px -10px rgba(133,77,14,0.36),0 0 22px -4px rgba(56,189,248,0.24);}',
      '#rjMasterFab.is-hidden{opacity:0;pointer-events:none;transform:translateY(14px) scale(0.94);}',

      /* Living Neural Core Orb (Apple Intelligence Iridescent Sphere) */
      '.rjm-fab-orb,.rjm-ai-orb{position:relative;border-radius:9999px;flex-shrink:0;background:conic-gradient(from 0deg,#2dd4bf,#38bdf8,#a78bfa,#f472b6,#fbbf24,#2dd4bf);animation:rjmOrbSpin 6.5s linear infinite;}',
      '.rjm-fab-orb{width:22px;height:22px;box-shadow:0 0 14px rgba(56,189,248,0.52),inset 0 0 6px rgba(255,255,255,0.85);}',
      '.rjm-fab-orb::after,.rjm-ai-orb::after{content:"";position:absolute;inset:3px;border-radius:9999px;background:radial-gradient(circle at 32% 28%,#ffffff 0%,rgba(255,255,255,0.45) 35%,rgba(15,118,110,0.28) 100%);}',
      '.rjm-ai-orb{width:36px;height:36px;box-shadow:0 0 22px rgba(56,189,248,0.46),0 0 10px rgba(167,139,250,0.36);}',
      '.rjm-ai-orb.is-busy{animation:rjmOrbSpin 1.4s linear infinite,rjmOrbPulse 1.1s ease-in-out infinite;}',
      '.rjm-ai-orb.is-speaking{box-shadow:0 0 26px rgba(244,114,182,0.65),0 0 14px rgba(45,212,191,0.65);animation:rjmOrbSpin 2.2s linear infinite,rjmOrbPulse 0.8s ease-in-out infinite;}',
      '.rjm-fab-label{background:linear-gradient(105deg,#0f172a 0%,#0f766e 48%,#0284c7 82%,#a16207 100%);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:600;}',
      'html[data-theme="dark"] .rjm-fab-label{background:linear-gradient(105deg,#ffffff 0%,#5eead4 45%,#7dd3fc 78%,#fde68a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}',
      '.rjm-fab-tag{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9px;font-weight:700;padding:2px 6px;border-radius:9999px;background:linear-gradient(135deg,rgba(15,118,110,0.14),rgba(2,132,199,0.14));color:#0f766e;letter-spacing:0.06em;}',
      'html[data-theme="dark"] .rjm-fab-tag{background:rgba(94,234,212,0.16);color:#5eead4;}',
      '@keyframes rjmOrbSpin{to{transform:rotate(360deg);}}',
      '@keyframes rjmOrbPulse{0%,100%{transform:scale(0.95);}50%{transform:scale(1.08);}}',
      '@keyframes rjmPrismFlow{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}',

      /* Modal Backdrop & Apple Intelligence Prismatic Shell */
      '#rjMasterModal{position:fixed;inset:0;z-index:175;display:none;align-items:flex-end;justify-content:center;padding:8px;background:rgba(6,10,20,0.52);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);}',
      '@media(min-width:640px){#rjMasterModal{align-items:center;padding:20px;}}',
      '#rjMasterModal.is-open{display:flex;}',
      '.rjm-sheet{position:relative;width:100%;max-width:520px;max-height:92dvh;display:flex;flex-direction:column;border-radius:32px;overflow:hidden;background:linear-gradient(168deg,rgba(252,253,255,0.95) 0%,rgba(238,243,250,0.96) 100%);color:#1d1d1f;border:1.5px solid rgba(255,255,255,0.95);box-shadow:0 36px 90px -20px rgba(15,23,42,0.42),0 0 0 1px rgba(56,189,248,0.18),0 0 42px -12px rgba(45,212,191,0.28);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;animation:rjmSheetIn 0.34s cubic-bezier(0.22,1,0.36,1);}',
      'html[data-theme="dark"] .rjm-sheet{background:linear-gradient(168deg,rgba(19,27,44,0.95) 0%,rgba(9,13,24,0.97) 100%);color:#f8fafc;border-color:rgba(255,255,255,0.14);box-shadow:0 40px 96px -18px rgba(0,0,0,0.88),0 0 48px -12px rgba(56,189,248,0.28);}',
      '.rjm-sheet::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#14b8a6,#38bdf8,#a78bfa,#f472b6,#fbbf24,#14b8a6);background-size:260% 100%;animation:rjmPrismFlow 6s ease infinite;z-index:5;}',
      '@keyframes rjmSheetIn{from{opacity:0;transform:translateY(18px) scale(0.97);}to{opacity:1;transform:translateY(0) scale(1);}}',

      /* Editorial Header */
      '.rjm-head{padding:16px 18px 12px;border-bottom:1px solid rgba(15,23,42,0.07);display:flex;flex-direction:column;gap:10px;background:radial-gradient(ellipse 85% 90% at 15% 0%,rgba(45,212,191,0.10),transparent 65%),radial-gradient(ellipse 75% 80% at 88% 0%,rgba(167,139,250,0.09),transparent 65%);}',
      'html[data-theme="dark"] .rjm-head{border-bottom-color:rgba(255,255,255,0.09);}',
      '.rjm-brand-title{font-family:"Cormorant Garamond",Georgia,serif;font-size:24px;line-height:1;font-weight:600;letter-spacing:-0.015em;background:linear-gradient(108deg,#0f172a 0%,#0f766e 48%,#0284c7 78%,#a16207 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}',
      'html[data-theme="dark"] .rjm-brand-title{background:linear-gradient(108deg,#ffffff 0%,#5eead4 46%,#7dd3fc 76%,#fde68a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}',
      '.rjm-ultra-badge{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9px;font-weight:700;letter-spacing:0.10em;padding:2.5px 7px;border-radius:9999px;background:linear-gradient(135deg,#0f766e,#0284c7,#7c3aed);color:#ffffff;box-shadow:0 4px 12px -4px rgba(2,132,199,0.5);}',
      '.rjm-close{width:32px;height:32px;border-radius:9999px;border:1px solid rgba(15,23,42,0.08);background:rgba(255,255,255,0.78);color:#475569;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.16s ease;}',
      '.rjm-close:hover{background:#ffffff;color:#0f172a;transform:scale(1.06);}',
      'html[data-theme="dark"] .rjm-close{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14);color:#cbd5e1;}',

      /* Segmented Glass Mode Tabs */
      '.rjm-mode-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3.5px;border-radius:9999px;background:rgba(15,23,42,0.055);box-shadow:inset 0 2px 5px rgba(15,23,42,0.06);}',
      'html[data-theme="dark"] .rjm-mode-tabs{background:rgba(255,255,255,0.06);box-shadow:inset 0 2px 6px rgba(0,0,0,0.45);}',
      '.rjm-mode-btn{border:none;background:transparent;padding:7px 10px;border-radius:9999px;font-size:11.5px;font-weight:600;color:#64748b;cursor:pointer;transition:all 0.2s cubic-bezier(0.22,1,0.36,1);}',
      'html[data-theme="dark"] .rjm-mode-btn{color:#94a3b8;}',
      '.rjm-mode-btn.is-active{background:#ffffff;color:#0f766e;box-shadow:0 6px 16px -6px rgba(15,23,42,0.18);}',
      'html[data-theme="dark"] .rjm-mode-btn.is-active{background:linear-gradient(135deg,#0f766e,#0284c7);color:#ffffff;box-shadow:0 6px 16px -4px rgba(15,118,110,0.5);}',

      /* Body & Luminous Cards */
      '.rjm-body{padding:14px 18px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch;}',
      '.rjm-progress{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;}',
      '.rjm-seg{height:3.5px;border-radius:9999px;background:rgba(15,23,42,0.10);transition:all 0.3s ease;}',
      'html[data-theme="dark"] .rjm-seg{background:rgba(255,255,255,0.12);}',
      '.rjm-seg.is-done{background:linear-gradient(90deg,#14b8a6,#0f766e);}',
      '.rjm-seg.is-now{background:linear-gradient(90deg,#0f766e,#38bdf8,#a78bfa);box-shadow:0 0 8px rgba(56,189,248,0.62);}',

      '.rjm-card{border-radius:22px;padding:13px 15px;background:rgba(255,255,255,0.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.96);box-shadow:0 8px 24px -14px rgba(15,23,42,0.14),inset 0 1px 0 rgba(255,255,255,0.85);}',
      'html[data-theme="dark"] .rjm-card{background:rgba(255,255,255,0.045);border-color:rgba(255,255,255,0.09);box-shadow:inset 0 1px 0 rgba(255,255,255,0.05);}',
      '.rjm-console-card{position:relative;border-radius:24px;padding:13px 14px;background:rgba(255,255,255,0.88);border:1px solid rgba(56,189,248,0.22);box-shadow:0 12px 30px -14px rgba(2,132,199,0.18),inset 0 1px 0 #ffffff;display:flex;flex-direction:column;gap:10px;}',
      'html[data-theme="dark"] .rjm-console-card{background:rgba(15,23,42,0.72);border-color:rgba(94,234,212,0.22);box-shadow:0 14px 34px -14px rgba(0,0,0,0.65);}',

      /* CRS Activity Ring & Telemetry Strip */
      '.rjm-crs-row{display:flex;align-items:center;gap:13px;}',
      '.rjm-crs-ring{position:relative;width:58px;height:58px;flex-shrink:0;display:flex;align-items:center;justify-content:center;}',
      '.rjm-crs-ring svg{width:58px;height:58px;transform:rotate(-90deg);}',
      '.rjm-crs-val{position:absolute;font-family:"SF Mono","JetBrains Mono",monospace;font-size:13px;font-weight:700;}',
      '.rjm-metric-pills{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;}',
      '.rjm-metric-pill{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9.5px;padding:2.5px 7px;border-radius:9999px;background:rgba(15,23,42,0.05);color:#475569;}',
      'html[data-theme="dark"] .rjm-metric-pill{background:rgba(255,255,255,0.08);color:#cbd5e1;}',

      '.rjm-bkt-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
      '.rjm-bkt-bar{height:5px;border-radius:9999px;background:rgba(15,23,42,0.09);overflow:hidden;margin-top:4px;}',
      'html[data-theme="dark"] .rjm-bkt-bar{background:rgba(255,255,255,0.11);}',
      '.rjm-bkt-fill{height:100%;border-radius:9999px;background:linear-gradient(90deg,#0f766e,#38bdf8);transition:width 0.45s ease;}',

      /* Sleek Action Chips */
      '.rjm-chips{display:flex;flex-wrap:wrap;gap:6px;}',
      '.rjm-chip{padding:6px 11px;border-radius:9999px;font-size:11px;font-weight:500;border:1px solid rgba(15,118,110,0.20);background:rgba(15,118,110,0.06);color:#0f766e;cursor:pointer;touch-action:manipulation;transition:all 0.16s ease;}',
      '.rjm-chip:hover{background:#0f766e;color:#ffffff;transform:translateY(-1px);}',
      'html[data-theme="dark"] .rjm-chip{background:rgba(94,234,212,0.10);border-color:rgba(94,234,212,0.24);color:#5eead4;}',
      'html[data-theme="dark"] .rjm-chip:hover{background:#14b8a6;color:#0f172a;}',

      /* Chat Stream */
      '.rjm-chat-log{max-height:205px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-right:2px;}',
      '.rjm-msg{font-size:12.5px;line-height:1.55;padding:10px 13px;border-radius:18px;max-width:93%;word-break:break-word;white-space:pre-line;}',
      '.rjm-msg.is-ai{align-self:flex-start;background:rgba(241,245,249,0.92);color:#1e293b;border:1px solid rgba(15,23,42,0.05);border-bottom-left-radius:5px;}',
      'html[data-theme="dark"] .rjm-msg.is-ai{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.08);color:#e2e8f0;}',
      '.rjm-msg.is-user{align-self:flex-end;background:linear-gradient(135deg,#0f766e 0%,#0284c7 100%);color:#ffffff;border-bottom-right-radius:5px;box-shadow:0 8px 18px -8px rgba(2,132,199,0.45);}',

      /* Spotlight Prismatic Input Bar */
      '.rjm-form{display:flex;align-items:center;gap:6px;padding:4px 5px 4px 8px;border-radius:9999px;background:#edf2f7;border:1.5px solid rgba(255,255,255,0.96);box-shadow:inset 2px 2px 6px rgba(148,163,184,0.26),inset -2px -2px 6px #ffffff;transition:border-color 0.2s ease,box-shadow 0.2s ease;}',
      '.rjm-form:focus-within{border-color:rgba(15,118,110,0.55);box-shadow:0 0 0 3px rgba(45,212,191,0.18),0 6px 18px -8px rgba(2,132,199,0.24);background:#ffffff;}',
      'html[data-theme="dark"] .rjm-form{background:#090f1d;border-color:rgba(255,255,255,0.14);box-shadow:none;}',
      'html[data-theme="dark"] .rjm-form:focus-within{border-color:rgba(94,234,212,0.55);box-shadow:0 0 0 3px rgba(45,212,191,0.16);}',
      '.rjm-input{flex:1;min-width:0;border:none;background:transparent;font-size:13px;color:inherit;outline:none;padding:6px 2px;}',
      '.rjm-mic{width:34px;height:34px;border-radius:9999px;border:none;background:transparent;font-size:15px;cursor:pointer;flex-shrink:0;transition:all 0.16s ease;}',
      '.rjm-mic.is-live{background:rgba(225,29,72,0.16);animation:rjmMicPulse 0.9s infinite;}',
      '@keyframes rjmMicPulse{0%,100%{transform:scale(1);}50%{transform:scale(1.12);}}',
      '.rjm-send{width:34px;height:34px;border-radius:9999px;border:none;background:linear-gradient(135deg,#0f766e 0%,#0284c7 60%,#7c3aed 100%);color:#ffffff;font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 14px -4px rgba(2,132,199,0.48);transition:transform 0.15s ease;}',
      '.rjm-send:hover{transform:scale(1.06);}',

      /* Elegant Voice Bar & Compact Stage Strip */
      '.rjm-voice-btn{width:100%;padding:11px 16px;border-radius:9999px;border:1px solid rgba(255,255,255,0.35);background:linear-gradient(125deg,#0f172a 0%,#0f766e 52%,#0284c7 100%);color:#ffffff;font-size:12.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 12px 26px -10px rgba(15,118,110,0.48);transition:transform 0.16s ease,filter 0.16s ease;}',
      '.rjm-voice-btn:hover{transform:translateY(-1px);filter:brightness(1.06);}',
      '.rjm-nav-row{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;}',
      '.rjm-nav-btn{padding:7px 12px;border-radius:9999px;border:1px solid rgba(15,23,42,0.09);background:rgba(255,255,255,0.82);color:#334155;font-size:11px;font-weight:600;cursor:pointer;transition:all 0.15s ease;}',
      '.rjm-nav-btn:hover{border-color:#0f766e;color:#0f766e;}',
      'html[data-theme="dark"] .rjm-nav-btn{background:rgba(255,255,255,0.07);border-color:rgba(255,255,255,0.12);color:#e2e8f0;}',
      '.rjm-kv{display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:5px 0;border-bottom:1px dashed rgba(148,163,184,0.24);}',
      '.rjm-kv:last-child{border-bottom:none;}',
      '.rjm-subtabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;}',
      '.rjm-subtab{padding:6px 2px;border-radius:14px;border:1px solid rgba(15,23,42,0.09);background:rgba(255,255,255,0.75);color:#475569;font-size:10px;font-weight:600;cursor:pointer;text-align:center;white-space:nowrap;transition:all 0.16s ease;}',
      'html[data-theme="dark"] .rjm-subtab{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.12);color:#cbd5e1;}',
      '.rjm-subtab.is-active{background:linear-gradient(135deg,#0f766e,#0284c7);color:#ffffff;border-color:transparent;}',
      '.rjm-check-row{display:flex;align-items:flex-start;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(15,23,42,0.03);font-size:11.5px;line-height:1.4;cursor:pointer;}',
      'html[data-theme="dark"] .rjm-check-row{background:rgba(255,255,255,0.05);}',
      '.rjm-sbar-box{font-family:"SF Mono","JetBrains Mono",monospace;font-size:11px;line-height:1.55;white-space:pre-wrap;padding:10px 12px;border-radius:14px;background:rgba(15,23,42,0.045);border:1px solid rgba(15,118,110,0.22);}',
      'html[data-theme="dark"] .rjm-sbar-box{background:rgba(0,0,0,0.32);border-color:rgba(94,234,212,0.24);}',
      '.rjm-cite-row{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;}',
      '.rjm-cite-btn{padding:3px 9px;border-radius:9999px;border:1px solid rgba(15,118,110,0.28);background:rgba(15,118,110,0.10);color:#0f766e;font-size:10.5px;font-weight:600;cursor:pointer;}',
      'html[data-theme="dark"] .rjm-cite-btn{background:rgba(94,234,212,0.14);border-color:rgba(94,234,212,0.30);color:#5eead4;}',
      '.rjm-calc-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;}',
      '.rjm-calc-field{display:flex;flex-direction:column;gap:3px;font-size:10.5px;}',
      '.rjm-calc-input{width:100%;padding:6px 9px;border-radius:12px;border:1px solid rgba(15,23,42,0.14);background:rgba(255,255,255,0.88);color:#0f172a;font-family:"SF Mono","JetBrains Mono",monospace;font-size:12px;outline:none;}',
      'html[data-theme="dark"] .rjm-calc-input{background:rgba(0,0,0,0.34);border-color:rgba(255,255,255,0.16);color:#f8fafc;}',
      '.rjm-calc-badge{padding:8px 11px;border-radius:14px;font-size:11.5px;font-weight:600;line-height:1.45;}',
      '#rjmWhisper{position:fixed;left:16px;bottom:calc(62px + env(safe-area-inset-bottom,0px));z-index:109;max-width:min(86vw,320px);display:none;align-items:center;gap:8px;padding:8px 11px 8px 13px;border-radius:20px;background:rgba(255,255,255,0.94);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border:1px solid rgba(56,189,248,0.28);box-shadow:0 14px 32px -10px rgba(15,23,42,0.22);font-size:11.5px;color:#1e293b;cursor:pointer;}',
      'html[data-theme="dark"] #rjmWhisper{background:rgba(15,23,42,0.94);border-color:rgba(94,234,212,0.30);color:#e2e8f0;}',
      '#rjmWhisper.is-show{display:inline-flex;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 7. BEDSIDE & MENTOR MODAL RENDERERS (CLEAN ZERO-DUPLICATE DOM BINDING)
  // ==========================================================================
  function updateVoiceButtonUi() {
    if (!modalEl) return;
    var btn = modalEl.querySelector('#rjmVoiceGuideBtn');
    if (!btn) return;
    var isEn = state.lang === 'en';
    btn.innerHTML = state.speaking
      ? ('<span>■</span><span>' + (isEn ? 'Stop 24kHz Voice' : 'หยุดเสียงแนะนำ 24kHz') + '</span>')
      : ('<span>🔊</span><span>' + (isEn ? 'Listen to AI Master 7.0 (24kHz)' : 'ฟังเสียงแนะนำจาก AI Master 7.0 (24kHz)') + '</span>');
  }

  function updateMicUi() {
    if (!modalEl) return;
    var btn = modalEl.querySelector('#rjmMicBtn');
    if (btn) btn.classList.toggle('is-live', state.micLive);
  }

  function formatNowHHMM() {
    var d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function computeElapsedHoursFromHHMM(hhmm) {
    if (!hhmm || hhmm.indexOf(':') === -1) return 0;
    var p = hhmm.split(':');
    var h = parseInt(p[0], 10), m = parseInt(p[1], 10);
    if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
    var now = new Date();
    var clamp = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0);
    var diffMs = now.getTime() - clamp.getTime();
    if (diffMs < -60000) diffMs += 86400000;
    return Math.max(0, diffMs / 3600000);
  }

  function buildSbarScript(isEn) {
    var o = state.sbarOpts || {};
    var doneCnt = Object.keys(state.screenerChecks).filter(function (k) { return state.screenerChecks[k]; }).length;
    var vitalsLine = state.sbarVitalsNote ? ('\n  • ' + state.sbarVitalsNote) : '';
    if (isEn) {
      return [
        '[SBAR HANDOFF • ZERO-PII • ' + (o.ward || 'ICU') + ']',
        'S (Situation): Potential brain-dead donor in ' + (o.ward || 'ICU') + ' (' + doneCnt + '/5 clinical triggers checked).',
        'B (Background): Irreversible structural brain injury, ventilator-dependent; family notification: ' + (o.familyNotified ? 'Completed' : 'Pending physician conference') + '.',
        'A (Assessment): ICU Donor Management Goals (DMGs) currently ' + (o.dmgStable ? 'stable (MAP 60–100, SpO2 ≥95%)' : 'requiring active hemodynamic optimization') + '.' + vitalsLine,
        'R (Recommendation): Requesting Transplant Coordinator (TC) / brain death panel evaluation per Medical Council protocol.'
      ].join('\n');
    }
    return [
      '[SBAR ส่งเวร/ประสานทีม TC • ZERO-PII • หอผู้ป่วย ' + (o.ward || 'ICU') + ']',
      'S (Situation): พบผู้ป่วยเข้าข่ายภาวะสมองตายที่ ' + (o.ward || 'ICU') + ' (ผ่านเกณฑ์คัดกรองเบื้องต้น ' + doneCnt + '/5 ข้อ)',
      'B (Background): พยาธิสภาพสมองรุนแรงถาวร พึ่งเครื่องช่วยหายใจ • สถานะแจ้งข่าวญาติ: ' + (o.familyNotified ? 'แพทย์แจ้งข่าวสมองตายแล้ว (พร้อมวางแผน Decoupling)' : 'รอคณะแพทย์แจ้งข่าวญาติ'),
      'A (Assessment): เป้าหมายดูแลผู้บริจาค ICU DMGs ' + (o.dmgStable ? 'คงที่ดี (MAP 60–100, SpO2 ≥95%)' : 'ต้องปรับเพิ่มความดัน/สารน้ำใกล้ชิด') + vitalsLine,
      'R (Recommendation): ขอประสานทีมพยาบาล TC และคณะแพทย์ประเมินยืนยันภาวะสมองตายตามเกณฑ์แพทยสภาค่ะ'
    ].join('\n');
  }

  function renderBedsideBody(isEn) {
    var tab = state.bedsideTab || 'cit';
    var subTabsHtml =
      '<div class="rjm-subtabs">' +
        '<button type="button" data-rjm-btab="cit" class="rjm-subtab ' + (tab === 'cit' ? 'is-active' : '') + '">⏱️ CIT</button>' +
        '<button type="button" data-rjm-btab="calc" class="rjm-subtab ' + (tab === 'calc' ? 'is-active' : '') + '">🧮 Calc</button>' +
        '<button type="button" data-rjm-btab="screener" class="rjm-subtab ' + (tab === 'screener' ? 'is-active' : '') + '">📋 60s</button>' +
        '<button type="button" data-rjm-btab="sbar" class="rjm-subtab ' + (tab === 'sbar' ? 'is-active' : '') + '">🗣️ SBAR</button>' +
        '<button type="button" data-rjm-btab="dmg" class="rjm-subtab ' + (tab === 'dmg' ? 'is-active' : '') + '">🩺 DMGs</button>' +
      '</div>';

    var contentHtml = '';
    if (tab === 'calc') {
      var c = state.calc || {};
      var baseCo2 = Number(c.basePaco2 || 0), postCo2 = Number(c.postPaco2 || 0), temp = Number(c.temp || 0);
      var deltaCo2 = Number((postCo2 - baseCo2).toFixed(1));
      var tempOk = temp >= 35.0;
      var apneaPositive = tempOk && (postCo2 >= 60 || deltaCo2 >= 20);
      var wt = Math.max(10, Number(c.weight || 60));
      var mapVal = Number(c.map || 0), uHr = Number(c.urineHr || 0), spo2 = Number(c.spo2 || 0), na = Number(c.na || 0);
      var uoRate = Number((uHr / wt).toFixed(2));
      var diAlert = uoRate > 3.0 && na > 155;
      var dmgIssues = [];
      if (mapVal < 60 || mapVal > 100) dmgIssues.push('MAP ' + mapVal + ' (60–100)');
      if (uoRate < 0.5 || uoRate > 3.0) dmgIssues.push('UO ' + uoRate + ' mL/kg/hr (0.5–3.0)');
      if (spo2 < 95) dmgIssues.push('SpO₂ ' + spo2 + '% (≥95%)');
      if (na < 135 || na > 155) dmgIssues.push('Na⁺ ' + na + ' (135–155)');

      contentHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;border-color:rgba(15,118,110,0.34);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
            '<span style="font-size:11px;font-weight:700;color:#0f766e;">🎙️📷 ' + (isEn ? 'VOICE & ZERO-PII VISION CALC' : 'พูดค่า หรือ สแกนมอนิเตอร์ (Zero-PII)') + '</span>' +
            '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
              '<button type="button" id="rjmCalcMicBtn" class="rjm-chip" style="padding:4px 9px;' + (state.calcMicLive ? 'background:#be123c;color:#fff;border-color:#be123c;' : '') + '">' +
                (state.calcMicLive ? (isEn ? '■ Stop' : '■ ฟังอยู่...') : (isEn ? '🎙️ Speak' : '🎙️ พูดค่า')) +
              '</button>' +
              '<button type="button" id="rjmVisionScanBtn" class="rjm-chip" style="padding:4px 9px;border-color:rgba(2,132,199,0.34);color:#0284c7;">' +
                (state.visionBusy ? '⏳ OCR...' : (isEn ? '📷 Scan Monitor/ABG' : '📷 สแกนตัวเลข')) +
              '</button>' +
              '<input type="file" id="rjmVisionFileInput" accept="image/*" capture="environment" style="display:none;" />' +
            '</div>' +
          '</div>' +
          '<div style="font-size:11px;opacity:0.84;line-height:1.4;">' +
            escapeHtml(state.visionNote || state.calcVoiceNote || (isEn ? 'Speak vitals or snap the center numbers of a monitor/ABG (top/bottom name bars are auto-cropped & discarded).' : 'พูดค่าสัญญาณชีพ หรือถ่ายภาพเฉพาะตัวเลขกลางจอมอนิเตอร์/ใบ ABG (ระบบตัดแถบชื่อ/HN ออกในเครื่องอัตโนมัติ 100%)')) +
          '</div>' +
        '</div>' +
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="font-size:11px;font-weight:700;color:#0f766e;">🧮 ' + (isEn ? 'APNEA TEST EVALUATOR (MOD 11)' : 'ประเมินผล Apnea Test (บทที่ 11)') + '</div>' +
          '<div class="rjm-calc-grid" style="grid-template-columns:repeat(3,1fr);">' +
            '<label class="rjm-calc-field"><span>Base PaCO₂</span><input type="number" step="1" data-rjm-calc="basePaco2" value="' + baseCo2 + '" class="rjm-calc-input" /></label>' +
            '<label class="rjm-calc-field"><span>Post PaCO₂</span><input type="number" step="1" data-rjm-calc="postPaco2" value="' + postCo2 + '" class="rjm-calc-input" /></label>' +
            '<label class="rjm-calc-field"><span>Temp (°C)</span><input type="number" step="0.1" data-rjm-calc="temp" value="' + temp + '" class="rjm-calc-input" /></label>' +
          '</div>' +
          '<div class="rjm-calc-badge" style="background:' + (apneaPositive ? 'rgba(15,118,110,0.14);color:#0f766e;' : 'rgba(217,119,6,0.14);color:#a16207;') + '">' +
            (apneaPositive
              ? (isEn ? ('✓ Meets Apnea Test Criteria (ΔPaCO₂ +' + deltaCo2 + ' mmHg, Temp ≥35°C)') : ('✓ ผ่านเกณฑ์ Apnea Test แพทยสภา (ΔPaCO₂ +' + deltaCo2 + ' mmHg, อุณหภูมิ ≥35°C)'))
              : (!tempOk
                ? (isEn ? '⚠️ Core Temp < 35°C — Warm patient before interpreting Apnea Test.' : '⚠️ อุณหภูมิกายต่ำกว่า 35°C — ต้องปรับอุณหภูมิให้ ≥35°C ก่อนแปรผลค่ะ')
                : (isEn ? ('⏳ Below threshold (ΔPaCO₂ +' + deltaCo2 + ' mmHg; need ≥60 or +20)') : ('⏳ ยังไม่ถึงเกณฑ์ (ΔPaCO₂ +' + deltaCo2 + ' mmHg; ต้อง ≥60 หรือเพิ่ม ≥20)')))) +
          '</div>' +
        '</div>' +
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-size:11px;font-weight:700;color:#0284c7;">💧 ' + (isEn ? 'ICU DMG RAPID EVALUATOR (MOD 12)' : 'ประเมินเป้าหมาย ICU DMGs (บทที่ 12)') + '</span>' +
            '<strong style="font-family:monospace;font-size:11px;color:#0f766e;">UO: ' + uoRate + ' mL/kg/hr</strong>' +
          '</div>' +
          '<div class="rjm-calc-grid">' +
            '<label class="rjm-calc-field"><span>Weight (kg)</span><input type="number" step="1" data-rjm-calc="weight" value="' + wt + '" class="rjm-calc-input" /></label>' +
            '<label class="rjm-calc-field"><span>Urine (mL/hr)</span><input type="number" step="10" data-rjm-calc="urineHr" value="' + uHr + '" class="rjm-calc-input" /></label>' +
            '<label class="rjm-calc-field"><span>MAP (mmHg)</span><input type="number" step="1" data-rjm-calc="map" value="' + mapVal + '" class="rjm-calc-input" /></label>' +
            '<label class="rjm-calc-field"><span>SpO₂ (%) / Na⁺</span><div style="display:flex;gap:4px;"><input type="number" data-rjm-calc="spo2" value="' + spo2 + '" class="rjm-calc-input" /><input type="number" data-rjm-calc="na" value="' + na + '" class="rjm-calc-input" /></div></label>' +
          '</div>' +
          '<div class="rjm-calc-badge" style="background:' + (diAlert ? 'rgba(190,18,60,0.14);color:#be123c;' : (dmgIssues.length === 0 ? 'rgba(15,118,110,0.14);color:#0f766e;' : 'rgba(217,119,6,0.14);color:#a16207;')) + '">' +
            (diAlert
              ? (isEn ? '🚨 Diabetes Insipidus Alert! (UO >3 mL/kg/hr + Na⁺ >155) — Consider DDAVP (Mod 12).' : '🚨 เตือนภาวะเบาจืด (DI)! ปัสสาวะ ' + uoRate + ' mL/kg/hr ร่วมกับ Na⁺ ' + na + ' — พิจารณา DDAVP ตามบทที่ 12 ค่ะ')
              : (dmgIssues.length === 0
                ? (isEn ? '✓ All 4 core ICU DMG targets are within optimal range!' : '✓ ค่า ICU DMGs ทั้ง 4 รายการอยู่ในเกณฑ์เหมาะสมครบถ้วนค่ะ')
                : ('⚠️ ' + (isEn ? 'Out of target: ' : 'ค่าที่หลุดเกณฑ์: ') + dmgIssues.join(' • ')))) +
          '</div>' +
          '<button type="button" id="rjmCalcToSbarBtn" class="rjm-voice-btn" style="padding:9px 14px;">' +
            '<span>🗣️</span><span>' + (isEn ? 'Send Live Vitals to Auto-SBAR →' : 'ส่งค่าสัญญาณชีพนี้เข้าสคริปต์ส่งเวร SBAR →') + '</span>' +
          '</button>' +
        '</div>';
    } else if (tab === 'cit') {
      var clampVal = state.citClampTime || formatNowHHMM();
      var elapsedH = state.citClampTime ? computeElapsedHoursFromHHMM(state.citClampTime) : 0;
      contentHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:9px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<span style="font-size:11px;font-weight:700;color:#0284c7;">⏱️ ' + (isEn ? 'LIVE CIT COUNTDOWN (2–4°C • ZERO-PII)' : 'นาฬิกานับถอยหลัง CIT สด (2–4°C)') + '</span>' +
            '<button type="button" id="rjmCitNowBtn" class="rjm-chip" style="padding:3px 9px;font-size:10px;">' + (isEn ? 'Set Now' : 'ตั้งเวลาตอนนี้') + '</button>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;font-size:11.5px;">' +
            '<label for="rjmCitTimeInput" style="opacity:0.8;">Cross-Clamp:</label>' +
            '<input id="rjmCitTimeInput" type="time" value="' + escapeHtml(clampVal) + '" class="rjm-calc-input" style="width:auto;padding:4px 10px;" />' +
            '<span style="font-family:monospace;font-size:11px;color:#0f766e;margin-left:auto;">' +
              (state.citClampTime ? (isEn ? ('Elapsed ' + elapsedH.toFixed(1) + 'h') : ('ผ่านมา ' + elapsedH.toFixed(1) + ' ชม.')) : (isEn ? 'Tap Set Now' : 'แตะตั้งเวลา')) +
            '</span>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:7px;">' +
            CIT_ORGANS.map(function (org) {
              var remain = Math.max(0, org.maxH - elapsedH);
              var pctUsed = state.citClampTime ? Math.min(100, Math.round((elapsedH / org.maxH) * 100)) : 0;
              var col = !state.citClampTime ? '#0f766e' : (remain <= 1.0 ? '#be123c' : (remain <= 2.0 ? '#d97706' : '#0f766e'));
              return (
                '<div style="font-size:11.5px;">' +
                  '<div style="display:flex;justify-content:space-between;">' +
                    '<span>' + org.icon + ' ' + escapeHtml(isEn ? org.en : org.th) + ' (' + org.minH + '–' + org.maxH + 'h)</span>' +
                    '<strong style="font-family:monospace;color:' + col + ';">' +
                      (state.citClampTime ? (remain > 0 ? ((isEn ? 'Left ' : 'เหลือ ') + remain.toFixed(1) + 'h') : (isEn ? 'EXCEEDED' : 'เกินเวลาทอง!')) : (org.minH + '–' + org.maxH + ' ชม.')) +
                    '</strong>' +
                  '</div>' +
                  '<div class="rjm-bkt-bar"><div class="rjm-bkt-fill" style="width:' + (state.citClampTime ? pctUsed : 12) + '%;background:' + col + ';"></div></div>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    } else if (tab === 'screener') {
      var checkedCount = Object.keys(state.screenerChecks).filter(function (k) { return state.screenerChecks[k]; }).length;
      var readyRefer = checkedCount >= 4;
      contentHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-size:11px;font-weight:700;color:#0f766e;">📋 ' + (isEn ? '60-SEC DONOR TRIGGER SCREENER (MOD 3–4)' : 'คัดกรองผู้ป่วยเข้าข่ายสมองตาย 60 วิ (บทที่ 3–4)') + '</span>' +
            '<strong style="font-family:monospace;font-size:11px;color:' + (readyRefer ? '#0f766e' : '#a16207') + ';">' + checkedCount + '/5</strong>' +
          '</div>' +
          SCREENER_ITEMS.map(function (it) {
            var isChk = Boolean(state.screenerChecks[it.id]);
            return (
              '<label class="rjm-check-row">' +
                '<input type="checkbox" data-rjm-scr="' + it.id + '" ' + (isChk ? 'checked' : '') + ' style="margin-top:2px;accent-color:#0f766e;" />' +
                '<span>' + escapeHtml(isEn ? it.en : it.th) + '</span>' +
              '</label>'
            );
          }).join('') +
          '<div class="rjm-calc-badge" style="background:' + (readyRefer ? 'rgba(15,118,110,0.14);color:#0f766e;' : 'rgba(148,163,184,0.14);color:inherit;') + '">' +
            (readyRefer
              ? (isEn ? '✓ Potential Donor Trigger met! Refer early to TC & open SBAR tab.' : '✓ เข้าข่าย Donor Trigger! แนะนำประสานทีม TC ตั้งแต่เนิ่นๆ และเปิดแท็บ SBAR เพื่อส่งเวรได้เลยค่ะ')
              : (isEn ? 'Check clinical triggers above (100% Zero-PII client-side).' : 'แตะเลือกข้อที่ตรงกับอาการคลินิก (ไม่บันทึกชื่อ/HN ผู้ป่วย 100% Zero-PII)')) +
          '</div>' +
        '</div>';
    } else if (tab === 'sbar') {
      var isDrill = state.sbarMode === 'drill';
      var sbarSwitch =
        '<div class="rjm-mode-tabs" style="margin-bottom:2px;">' +
          '<button type="button" data-rjm-sbarmode="builder" class="rjm-mode-btn ' + (!isDrill ? 'is-active' : '') + '">📋 ' + (isEn ? 'SBAR Builder' : 'สร้างสคริปต์ส่งเวร') + '</button>' +
          '<button type="button" data-rjm-sbarmode="drill" class="rjm-mode-btn ' + (isDrill ? 'is-active' : '') + '">🎙️ ' + (isEn ? 'SBAR Live Drill (6.0)' : 'ฝึกพูดส่งเวรจริง (6.0)') + '</button>' +
        '</div>';

      if (isDrill) {
        var dr = state.sbarDrillResult;
        var turnNum = state.sbarTurns.filter(function (t) { return t.role === 'user'; }).length;
        var sbarLogHtml = state.sbarTurns.length > 0
          ? ('<div class="rjm-chat-log" style="max-height:135px;">' + state.sbarTurns.map(function (t) {
              return '<div class="rjm-msg ' + (t.role === 'user' ? 'is-user' : 'is-ai') + '">' + escapeHtml(t.text) + '</div>';
            }).join('') + '</div>')
          : '<div style="font-size:11.5px;opacity:0.82;line-height:1.45;">' + (isEn ? '📞 Start a 3-turn simulated referral call. The AI Receiver will ask follow-up questions on any missing S-B-A-R axis!' : '📞 เริ่มจำลองสายโทรประสานงาน 3 เทิร์น! AI แพทย์เวร/ศูนย์สภากาชาดจะซักถามจี้จุดที่ตกหล่นจริงเหมือนหน้างาน (ห้ามระบุชื่อ/HN ผู้ป่วย)') + '</div>';

        contentHtml = sbarSwitch +
          '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;border-color:rgba(15,118,110,0.34);">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
              '<span style="font-size:11px;font-weight:700;color:#0f766e;">📞 ' + (isEn ? ('LIVE 3-TURN SBAR CALL (' + Math.min(3, turnNum) + '/3)') : ('จำลองสายส่งเวร SBAR 3 เทิร์น (' + Math.min(3, turnNum) + '/3)')) + '</span>' +
              '<div style="display:flex;gap:4px;">' +
                '<button type="button" id="rjmSbarRoleBtn" class="rjm-chip" style="padding:3px 8px;font-size:10px;">' + (state.sbarRole === 'redcross' ? '🏥 สภากาชาด (⇄)' : '👨‍⚕️ แพทย์เวร ICU (⇄)') + '</button>' +
                '<button type="button" id="rjmSbarResetBtn" class="rjm-chip" style="padding:3px 8px;font-size:10px;">↺</button>' +
              '</div>' +
            '</div>' +
            '<div class="rjm-chips">' +
              ['S', 'B', 'A', 'R'].map(function (k) {
                var ok = Boolean(state.sbarCovered[k]);
                return '<span class="rjm-chip" style="cursor:default;padding:3px 8px;font-size:10px;' + (ok ? 'background:rgba(15,118,110,0.16);color:#0f766e;' : 'opacity:0.65;') + '">' + (ok ? '✓ ' : '○ ') + k + '</span>';
              }).join('') +
              (dr ? '<span style="margin-left:auto;font-family:monospace;font-size:11px;font-weight:700;color:' + (dr.piiHit ? '#be123c' : '#0f766e') + ';">' + dr.score + '/100' + (dr.piiHit ? ' ⚠️PII' : ' ✓PDPA') + '</span>' : '') +
            '</div>' +
            sbarLogHtml +
            '<div style="display:flex;gap:6px;align-items:flex-end;">' +
              '<button type="button" id="rjmSbarMicBtn" class="rjm-mic ' + (state.sbarMicLive ? 'is-live' : '') + '" title="Speak SBAR">🎙️</button>' +
              '<textarea id="rjmSbarDrillInput" rows="2" class="rjm-calc-input" style="flex:1;font-family:inherit;font-size:12px;resize:none;" placeholder="' + (isEn ? 'Speak or type your handoff turn (Zero-PII)...' : 'พูดหรือพิมพ์รายงาน/ตอบคำถามแพทย์เวร (Zero-PII)...') + '">' + escapeHtml(state.sbarDrillInput || '') + '</textarea>' +
              '<button type="button" id="rjmEvalSbarBtn" class="rjm-send" style="height:36px;">' + (state.sbarBusy ? '...' : (isEn ? 'Send' : 'ส่ง')) + '</button>' +
            '</div>' +
          '</div>';
      } else {
        var sbarTxt = buildSbarScript(isEn);
        var so = state.sbarOpts || {};
        contentHtml = sbarSwitch +
          '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div style="font-size:11px;font-weight:700;color:#0284c7;">🗣️ ' + (isEn ? 'SBAR CLINICAL HANDOFF BUILDER (ZERO-PII)' : 'ตัวสร้างสคริปต์ส่งเวร SBAR หน้างาน (ZERO-PII)') + '</div>' +
            '<div class="rjm-chips">' +
              '<button type="button" data-rjm-sbar="ward" class="rjm-chip">🏥 ' + escapeHtml(so.ward || 'ICU') + ' (⇄)</button>' +
              '<button type="button" data-rjm-sbar="family" class="rjm-chip">' + (so.familyNotified ? '✓ แจ้งญาติแล้ว' : '⏳ รอแจ้งญาติ') + '</button>' +
              '<button type="button" data-rjm-sbar="dmg" class="rjm-chip">' + (so.dmgStable ? '✓ DMGs คงที่' : '⚠️ DMGs ต้องปรับ') + '</button>' +
            '</div>' +
            '<div class="rjm-sbar-box">' + escapeHtml(sbarTxt) + '</div>' +
            '<button type="button" id="rjmCopySbarBtn" class="rjm-voice-btn">' +
              '<span>' + (so.copied ? '✓' : '📋') + '</span><span>' + (so.copied ? (isEn ? 'Copied SBAR Script!' : 'คัดลอกสคริปต์ SBAR แล้วค่ะ!') : (isEn ? 'Copy SBAR Script (Zero-PII)' : 'คัดลอกสคริปต์ส่งเวร SBAR')) + '</span>' +
            '</button>' +
          '</div>';
      }
    } else {
      contentHtml =
        '<div class="rjm-card" style="border-color:rgba(15,118,110,0.35);">' +
          '<div style="font-size:11px;font-weight:700;color:#0f766e;margin-bottom:6px;">🩺 ' + (isEn ? 'ICU DONOR MANAGEMENT GOALS (DMGs • MOD 12)' : 'เป้าหมายดูแลผู้บริจาคใน ICU (DMGs • บทที่ 12)') + '</div>' +
          '<div class="rjm-kv"><span>MAP</span><strong style="font-family:monospace;color:#0f766e;">60 – 100 mmHg</strong></div>' +
          '<div class="rjm-kv"><span>Urine Output</span><strong style="font-family:monospace;color:#0f766e;">0.5 – 3.0 mL/kg/hr</strong></div>' +
          '<div class="rjm-kv"><span>SpO₂ / PaO₂</span><strong style="font-family:monospace;color:#0f766e;">≥ 95% / ≥ 100 mmHg</strong></div>' +
          '<div class="rjm-kv"><span>Serum Na⁺</span><strong style="font-family:monospace;color:#0f766e;">135 – 155 mEq/L</strong></div>' +
          '<div class="rjm-kv"><span>Core Temp</span><strong style="font-family:monospace;color:#0f766e;">36.0 – 37.5 °C</strong></div>' +
        '</div>' +
        '<div class="rjm-card">' +
          '<div style="font-size:11px;font-weight:700;color:#a16207;margin-bottom:6px;">💬 ' + (isEn ? 'SPIKES & DECOUPLING RAPID SCRIPT (MOD 8–10)' : 'สคริปต์ด่วน SPIKES & Decoupling หน้างาน (บทที่ 8–10)') + '</div>' +
          '<div style="font-size:12px;line-height:1.55;opacity:0.92;">' +
            (isEn
              ? '1) Separate brain death notification from donation (Decoupling).<br/>2) Hold 3s of therapeutic silence during tears.<br/>3) Reassure: dignified body restoration, zero extra cost, transparent Thai Red Cross allocation.'
              : '1) แยกช่วงแจ้งข่าวสมองตายออกจากการขอบริจาคเสมอ (Decoupling)<br/>2) ใช้ความเงียบเยียวยา 3 วินาทีเมื่อญาติร้องไห้ ไม่เร่งรัด<br/>3) ยืนยันตกแต่งร่างสมเกียรติ รดน้ำศพได้ปกติ ไม่มีค่าใช้จ่ายเพิ่ม และจัดสรรโปร่งใสโดยสภากาชาดไทย') +
          '</div>' +
        '</div>' +
        '<button type="button" id="rjmBedsideAudioBtn" class="rjm-voice-btn">' +
          '<span>🔊</span><span>' + (isEn ? 'Listen to Bedside ICU & CIT Summary (24kHz)' : 'ฟังสรุปเกณฑ์ ICU DMGs & Cold Chain (24kHz)') + '</span>' +
        '</button>';
    }

    return subTabsHtml + contentHtml;
  }

  function renderModalContent() {
    if (!modalEl) return;
    state.lang = getLang();
    var isEn = state.lang === 'en';
    var ctx = readLearnerContext();
    if (!state.memory || state.memory.license !== ctx.license) {
      state.memory = loadMemory(ctx.license);
    }
    if (cloudTwinSyncedFor !== ctx.license && ctx.license !== 'GUEST') {
      cloudTwinSyncedFor = ctx.license;
      syncCloudLearnerTwin('pull', ctx, state.memory);
    }

    var stageObj = TEN_STAGES[Math.max(0, Math.min(9, (state.stageView || ctx.stage) - 1))];
    var greeting = buildDynamicGreeting(ctx, state.lang);
    var bkt = computeEffectiveBkt(ctx, state.memory);
    var weak2 = getWeakestBktDomains(bkt, 2);
    var isPublicPersona = state.persona === 'public';
    var crs = computeClinicalReadiness(ctx, state.memory, bkt);
    var segsHtml = TEN_STAGES.map(function (st) {
      var cls = st.step < ctx.stage ? 'is-done' : (st.step === ctx.stage ? 'is-now' : '');
      return '<span class="rjm-seg ' + cls + '"></span>';
    }).join('');

    var anatomyCardHtml = '';
    if (isWebsiteHostContext() || state.anatomyCtx) {
      var orgName = state.anatomyCtx ? (isEn ? state.anatomyCtx.organEN : state.anatomyCtx.organTH) : (isEn ? 'All 8 Organs' : 'รวมทั้ง 8 อวัยวะ');
      anatomyCardHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:7px;border-color:rgba(15,118,110,0.28);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">🫀 3D ANATOMY CO-PILOT</span>' +
            '<span style="font-family:monospace;font-size:10px;opacity:0.8;">' + escapeHtml(orgName) + '</span>' +
          '</div>' +
          '<div class="rjm-chips">' +
            '<button type="button" data-rjm-3d="rotateBack:true" class="rjm-chip">🔄 ' + (isEn ? 'Back View' : 'หมุนด้านหลัง') + '</button>' +
            '<button type="button" data-rjm-3d="setSolo:true" class="rjm-chip">🔬 ' + (isEn ? 'Solo View' : 'แยกเดี่ยว') + '</button>' +
            '<button type="button" data-rjm-3d="resetView:true" class="rjm-chip">✨ ' + (isEn ? 'All 8' : 'รวม 8') + '</button>' +
            '<button type="button" data-rjm-3d="setMood:peach" class="rjm-chip">🌸 Peach</button>' +
          '</div>' +
        '</div>';
    }

    /* Pillar 6 (7.0): Unified Clinical Readiness Score (CRS) Activity Ring Card */
    var crsCardHtml = '';
    if (!isPublicPersona) {
      var crsCol = crs.ready ? '#0f766e' : (crs.score >= 65 ? '#0284c7' : '#d97706');
      var bn = crs.bottleneck;
      var ringR = 23, ringCirc = 2 * Math.PI * ringR;
      var ringDash = ringCirc * (1 - Math.max(0, Math.min(100, crs.score)) / 100);
      crsCardHtml =
        '<div class="rjm-card rjm-crs-row">' +
          '<div class="rjm-crs-ring">' +
            '<svg viewBox="0 0 58 58">' +
              '<circle cx="29" cy="29" r="' + ringR + '" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="5"></circle>' +
              '<circle cx="29" cy="29" r="' + ringR + '" fill="none" stroke="' + crsCol + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + ringCirc.toFixed(1) + '" stroke-dashoffset="' + ringDash.toFixed(1) + '"></circle>' +
            '</svg>' +
            '<span class="rjm-crs-val" style="color:' + crsCol + ';">' + crs.score + '%</span>' +
          '</div>' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="font-size:9.5px;font-weight:700;letter-spacing:0.08em;color:' + crsCol + ';font-family:monospace;">CLINICAL READINESS INDEX</div>' +
            '<div style="font-size:12px;font-weight:600;margin-top:2px;line-height:1.35;">' + (crs.ready ? '✓ ' : '🎯 ') + escapeHtml(isEn ? bn.en : bn.th) + '</div>' +
            '<div class="rjm-metric-pills">' +
              '<span class="rjm-metric-pill">BKT ' + crs.bktPct + '%</span>' +
              '<span class="rjm-metric-pill">θ ' + Number(state.memory.theta || 0).toFixed(1) + '</span>' +
              '<span class="rjm-metric-pill">Lab6 ' + crs.labPct + '%</span>' +
              '<span class="rjm-metric-pill">SBAR ' + crs.sbarPct + '%</span>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    /* Pillar 2 (6.0): National Admin Weekly Clinical Focus Card */
    var weeklyFocusHtml = '';
    if (state.weeklyFocus && state.weeklyFocus.active) {
      var wf = state.weeklyFocus;
      var wfMod = Number(wf.moduleId || 11);
      var wfDom = wf.domain || 'braindeath';
      weeklyFocusHtml =
        '<div class="rjm-card" style="background:linear-gradient(135deg,rgba(2,132,199,0.11),rgba(15,118,110,0.09));border-color:rgba(2,132,199,0.34);">' +
          '<div style="font-size:10.5px;font-weight:700;color:#0284c7;margin-bottom:3px;">📢 ' + (isEn ? 'RAJAVITHI NATIONAL WEEKLY CLINICAL FOCUS' : 'จุดเน้นคลินิกประจำสัปดาห์ (ศูนย์ปลูกถ่ายอวัยวะ รพ.ราชวิถี)') + '</div>' +
          '<div style="font-size:12px;font-weight:600;line-height:1.45;margin-bottom:6px;">' + escapeHtml(isEn ? (wf.titleEN || wf.titleTH) : (wf.titleTH || wf.titleEN)) + '</div>' +
          (wf.messageTH || wf.messageEN
            ? '<div style="font-size:11.5px;opacity:0.88;line-height:1.4;margin-bottom:7px;">' + escapeHtml(isEn ? (wf.messageEN || wf.messageTH) : (wf.messageTH || wf.messageEN)) + '</div>'
            : '') +
          '<div class="rjm-chips">' +
            '<button type="button" data-rjm-jump="lesson:' + wfMod + '" class="rjm-chip">📖 ' + (isEn ? ('Open Mod ' + wfMod) : ('เปิดบทที่ ' + wfMod)) + '</button>' +
            '<button type="button" data-rjm-wf-irt="' + escapeHtml(wfDom) + '" class="rjm-chip">✨ ' + (isEn ? 'Drill This Focus' : 'ทำเคส IRT ประเด็นนี้') + '</button>' +
          '</div>' +
        '</div>';
    }

    /* 5-Min Exam Rescue Plan */
    var rescueHtml = '';
    if (ctx.posttestPercent !== null && ctx.posttestPercent > 0 && ctx.posttestPercent < 80) {
      var w1 = weak2[0] || BKT_DOMAINS[0];
      rescueHtml =
        '<div class="rjm-card" style="background:rgba(190,18,60,0.08);border-color:rgba(190,18,60,0.32);">' +
          '<div style="font-size:11px;font-weight:700;color:#be123c;margin-bottom:4px;">🚑 ' + (isEn ? ('5-MINUTE EXAM RESCUE PLAN (Post-test ' + ctx.posttestPercent + '%)') : ('แผนกู้คะแนนเร่งด่วน 5 นาที (Post-test ' + ctx.posttestPercent + '%)')) + '</div>' +
          '<div style="font-size:11.5px;line-height:1.45;margin-bottom:7px;">' +
            (isEn ? ('Focus on ' + w1.en + ' (Module ' + w1.mod + ') and 2 quick Flash Quizzes to clear ≥80%.') : ('โฟกัสทบทวนบทที่ ' + w1.mod + ' (' + w1.th + ') และติวโจทย์ด่วน 2 ข้อ เพื่อสอบผ่าน ≥80% ในรอบถัดไปค่ะ')) +
          '</div>' +
          '<div class="rjm-chips">' +
            '<button type="button" data-rjm-jump="lesson:' + w1.mod + '" class="rjm-chip">📖 ' + (isEn ? ('Open Mod ' + w1.mod) : ('เปิดบทที่ ' + w1.mod)) + '</button>' +
            '<button type="button" id="rjmRescueQuizBtn" class="rjm-chip">🎯 ' + (isEn ? 'Start Rescue Drill' : 'เริ่มติวกู้คะแนน') + '</button>' +
          '</div>' +
        '</div>';
    }

    /* Closed-Loop 6.0 Synergy Card */
    var closedLoopHtml = '';
    if (ctx.labDone && (ctx.lowestBeliefKey || ctx.weakestAxis)) {
      var rec = BELIEF_TO_MODULE[ctx.lowestBeliefKey] || { mod: 11, th: 'ทบทวนบทเรียนแกนหลัก', en: 'Core Clinical Review' };
      var issueTags = [];
      if (ctx.lowestBeliefPct !== null) issueTags.push((isEn ? rec.en : rec.th) + ' ' + ctx.lowestBeliefPct + '%');
      if (ctx.bargeInCount > 0) issueTags.push(isEn ? ('Barge-In ×' + ctx.bargeInCount) : ('พูดแทรก ×' + ctx.bargeInCount));
      if (ctx.contradictionCount > 0) issueTags.push(isEn ? ('Contradiction ×' + ctx.contradictionCount) : ('คำพูดย้อนแย้ง ×' + ctx.contradictionCount));

      closedLoopHtml =
        '<div class="rjm-card" style="background:linear-gradient(135deg,rgba(15,118,110,0.10),rgba(217,119,6,0.09));border-color:rgba(15,118,110,0.32);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">' +
            '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">🔗 CLOSED-LOOP • AI SKILL LAB 6.0</span>' +
            (ctx.labScore !== null ? '<span style="font-family:monospace;font-size:10.5px;font-weight:700;color:#a16207;">OSCE ' + ctx.labScore + '/100</span>' : '') +
          '</div>' +
          '<div style="font-size:11.5px;line-height:1.45;margin-bottom:8px;">' +
            (isEn ? 'Detected focus area: ' : 'จุดที่ควรเสริมจากรอบฝึกคุณฌิชา: ') + '<strong>' + escapeHtml(issueTags.join(' • ')) + '</strong>' +
          '</div>' +
          '<div class="rjm-chips">' +
            '<button type="button" data-rjm-jump="lesson:' + rec.mod + '" class="rjm-chip">' + (isEn ? ('📖 Open Mod ' + rec.mod) : ('📖 เปิดบทที่ ' + rec.mod + ' ทันที')) + '</button>' +
            '<button type="button" id="rjmLoopQuizBtn" class="rjm-chip">🎯 ' + (isEn ? 'Drill Weak Area' : 'ติวเฉพาะจุดอ่อน') + '</button>' +
            '<button type="button" data-rjm-rx="' + (ctx.lowestBeliefKey === 'bd' ? 'braindeath' : (ctx.lowestBeliefKey === 'fair' ? 'policy' : 'spikes')) + ':' + rec.mod + '" class="rjm-chip" style="border-color:rgba(161,98,7,0.38);color:#a16207;">🚪 ' + (isEn ? 'Practice with Nicha' : 'ส่งฝึกจุดนี้กับคุณฌิชา') + '</button>' +
          '</div>' +
        '</div>';
    }

    var decayNote = (bkt._decayedDomains && bkt._decayedDomains.length > 0)
      ? '<div style="font-size:10.5px;color:#a16207;margin-top:6px;">⏳ ' + (isEn ? 'Memory decay detected — tap Flash Quiz for a 30s refresher!' : 'ตรวจพบความจำบางหมวดเริ่มลดลงตามเวลา — แตะ ติวข้อสอบด่วน เพื่อทบทวน 30 วิค่ะ') + '</div>'
      : '';

    var bktHtml =
      '<div class="rjm-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">📊 ' + (isEn ? 'BKT + FORGETTING CURVE' : 'กราฟความจำ BKT (ซิงก์ข้ามเครื่อง)') + '</span>' +
          '<span style="font-family:monospace;font-size:10px;opacity:0.78;">' + (state.cloudStatus === 'synced' ? '☁️ Synced • ' : '') + 'Quiz ' + (state.memory.quizCorrect || 0) + '/' + (state.memory.quizTotal || 0) + '</span>' +
        '</div>' +
        '<div class="rjm-bkt-grid">' +
          BKT_DOMAINS.map(function (d) {
            var pct = Math.round((bkt[d.key] || 0.45) * 100);
            var col = pct >= 80 ? '#0f766e' : (pct >= 60 ? '#0284c7' : '#d97706');
            return (
              '<div style="font-size:11px;">' +
                '<div style="display:flex;justify-content:space-between;">' +
                  '<span>' + escapeHtml(isEn ? d.en : d.th) + '</span>' +
                  '<strong style="font-family:monospace;color:' + col + ';">' + pct + '%</strong>' +
                '</div>' +
                '<div class="rjm-bkt-bar"><div class="rjm-bkt-fill" style="width:' + pct + '%;background:' + col + ';"></div></div>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        decayNote +
      '</div>';

    var agentBannerHtml = state.lastAgentBanner
      ? '<div style="font-size:11px;font-weight:600;padding:7px 11px;border-radius:14px;background:rgba(2,132,199,0.12);color:#0369a1;">' + escapeHtml(state.lastAgentBanner) + '</div>'
      : '';

    var chatHtml = '<div class="rjm-msg is-ai">' + escapeHtml(greeting) + '</div>' +
      (state.memory.messages || []).map(function (m) {
        var cites = m.role === 'ai' ? extractModuleCitations(m.text) : [];
        var citeHtml = cites.length > 0
          ? ('<div class="rjm-cite-row">' + cites.map(function (num) {
              return '<button type="button" data-rjm-jump="lesson:' + num + '" class="rjm-cite-btn">📖 ' + (isEn ? ('Mod ' + num) : ('เปิดบทที่ ' + num)) + '</button>';
            }).join('') + '</div>')
          : '';
        var verifiedBadge = (m.role === 'ai' && m.verified)
          ? '<div style="margin-top:5px;font-family:monospace;font-size:9.5px;color:#0f766e;opacity:0.88;">✓ Verified • 6-Domain Rajavithi 2027 Protocol</div>'
          : '';
        return '<div class="rjm-msg ' + (m.role === 'user' ? 'is-user' : 'is-ai') + '">' + escapeHtml(m.text) + citeHtml + verifiedBadge + '</div>';
      }).join('');

    var followUpHtml = (state.lastFollowUps && state.lastFollowUps.length > 0)
      ? ('<div class="rjm-chips" style="margin-top:2px;">' + state.lastFollowUps.map(function (chip) {
          return '<button type="button" data-rjm-followup="' + escapeHtml(chip) + '" class="rjm-chip" style="font-size:10.5px;padding:4px 9px;">↳ ' + escapeHtml(chip) + '</button>';
        }).join('') + '</div>')
      : '';

    var quizHtml = '';
    if (state.activeQuiz) {
      var q = state.activeQuiz;
      var opts = isEn ? q.optsEN : q.optsTH;
      quizHtml =
        '<div class="rjm-card" style="border-color:rgba(15,118,110,0.38);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
            '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">' + (q.isIrt ? '✨ ' : '🎯 ') + (isEn ? ((q.isIrt ? 'IRT VIGNETTE' : 'BKT QUIZ') + ' • MODULE ' + q.mod) : ((q.isIrt ? 'เคสจำลอง IRT' : 'ติวข้อสอบ BKT') + ' • บทที่ ' + q.mod)) + '</span>' +
            '<button type="button" id="rjmCloseQuiz" style="border:none;background:transparent;cursor:pointer;font-size:12px;color:#64748b;">✕</button>' +
          '</div>' +
          '<div style="font-size:12.5px;font-weight:600;margin-bottom:8px;line-height:1.45;">' + escapeHtml(isEn ? q.qEN : q.qTH) + '</div>' +
          '<div style="display:flex;flex-direction:column;gap:6px;">' +
            opts.map(function (o, idx) {
              return '<button type="button" data-rjm-ans="' + idx + '" style="text-align:left;padding:8px 11px;border-radius:12px;border:1px solid rgba(15,23,42,0.12);background:rgba(255,255,255,0.75);color:#1e293b;font-size:12px;cursor:pointer;">' + String.fromCharCode(65 + idx) + '. ' + escapeHtml(o) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    var mentorBodyHtml =
      agentBannerHtml +
      anatomyCardHtml +
      '<div class="rjm-console-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
          '<span style="font-size:11px;font-weight:700;letter-spacing:0.04em;color:#0284c7;font-family:monospace;">✦ ' + (isPublicPersona ? (isEn ? 'PUBLIC EMPATHY CONSOLE' : 'ถามพี่เลี้ยง AI • โหมดประชาชน') : (isEn ? 'INTELLIGENT COMMAND CONSOLE' : 'ถาม หรือ พูดสั่ง AI MASTER ULTRA')) + '</span>' +
          '<div style="display:flex;align-items:center;gap:5px;">' +
            '<button type="button" id="rjmHandsFreeBtn" class="rjm-chip" style="padding:3px 8px;font-size:10px;' + (state.handsFree ? 'background:#be123c;color:#ffffff;border-color:#be123c;' : '') + '">🎧 ' + (state.handsFree ? (isEn ? 'Hands-Free ON' : 'ไร้สัมผัส ON') : (isEn ? 'Hands-Free' : 'ไร้สัมผัส')) + '</button>' +
            (!isPublicPersona ? '<button type="button" id="rjmSocraticToggle" class="rjm-chip" style="padding:3px 8px;font-size:10px;' + (state.socraticMode ? 'background:#0f766e;color:#ffffff;' : '') + '">' + (state.socraticMode ? '🎓 Socratic' : '⚡ Direct') + '</button>' : '') +
            (state.memory.messages.length > 0 ? '<button type="button" id="rjmClearChat" style="border:none;background:transparent;font-size:10.5px;color:#64748b;cursor:pointer;">' + (isEn ? 'Clear' : 'ล้าง') + '</button>' : '') +
          '</div>' +
        '</div>' +
        '<div id="rjmChatLog" class="rjm-chat-log">' + chatHtml + '</div>' +
        followUpHtml +
        '<form id="rjmChatForm" class="rjm-form">' +
          '<button type="button" id="rjmMicBtn" class="rjm-mic" title="Voice input">🎙️</button>' +
          '<input id="rjmChatInput" class="rjm-input" type="text" autocomplete="off" placeholder="' + (isPublicPersona ? (isEn ? 'Ask about organ donation or 3D organs...' : 'ถามเรื่องบริจาคอวัยวะ หรือสั่ง “หมุนดูไตด้านหลัง”...') : (isEn ? 'Ask, speak vitals, or say “SBAR drill”...' : 'ถามคลินิก, พูดค่าสัญญาณชีพ หรือสั่ง “ฝึกส่งเวร SBAR”...')) + '" />' +
          '<button type="submit" id="rjmSendBtn" class="rjm-send" aria-label="Send">' + (state.busy ? '·' : '↑') + '</button>' +
        '</form>' +
        (isPublicPersona
          ? '<div class="rjm-chips">' +
              '<button type="button" data-rjm-followup="' + (isEn ? 'Can the family still hold a normal funeral?' : 'บริจาคอวัยวะแล้วรดน้ำศพได้ไหม?') + '" class="rjm-chip">🕊️ ' + (isEn ? 'Funeral Dignity' : 'รดน้ำศพได้ไหม?') + '</button>' +
              '<button type="button" data-rjm-followup="' + (isEn ? 'Does the donor family pay extra surgery costs?' : 'ครอบครัวต้องเสียค่าผ่าตัดเพิ่มไหม?') + '" class="rjm-chip">💚 ' + (isEn ? 'Zero Extra Cost' : 'เสียค่าใช้จ่ายไหม?') + '</button>' +
              '<button type="button" data-rjm-followup="' + (isEn ? 'How is organ allocation kept fair?' : 'การจัดสรรอวัยวะโปร่งใสแค่ไหน?') + '" class="rjm-chip">⚖️ ' + (isEn ? 'Red Cross Fairness' : 'ความโปร่งใสสภากาชาด') + '</button>' +
            '</div>'
          : '<div class="rjm-chips">' +
              '<button type="button" id="rjmPodcastBtn" class="rjm-chip" style="border-color:rgba(2,132,199,0.34);color:#0284c7;">🎧 ' + (isEn ? '45s Podcast' : 'สรุปส่วนตัว 45 วิ') + '</button>' +
              '<button type="button" id="rjmStartIrtQuiz" class="rjm-chip" style="border-color:rgba(161,98,7,0.34);color:#a16207;">' + (state.irtBusy ? '⏳...' : ('✨ ' + (isEn ? 'IRT Case' : 'เคสจำลอง IRT'))) + '</button>' +
              '<button type="button" id="rjmStartQuiz" class="rjm-chip">🎯 ' + (isEn ? 'Flash Quiz' : 'ติวข้อสอบด่วน') + '</button>' +
              '<button type="button" data-rjm-rx="' + ((weak2[0] && weak2[0].key) || 'spikes') + ':' + ((weak2[0] && weak2[0].mod) || 11) + '" class="rjm-chip">🚪 ' + (isEn ? 'Lab 6.0 Rx' : 'ฝึกจุดอ่อนคุณฌิชา') + '</button>' +
            '</div>') +
      '</div>' +

      (!isPublicPersona ? quizHtml : '') +
      (!isPublicPersona ? weeklyFocusHtml : '') +
      (!isPublicPersona ? rescueHtml : '') +
      (!isPublicPersona ? crsCardHtml : '') +
      (!isPublicPersona ? closedLoopHtml : '') +
      (!isPublicPersona ? bktHtml : '') +

      (!isPublicPersona
        ? '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
              '<span style="font-size:11.5px;font-weight:700;color:#0f766e;">' + (isEn ? ('Stage ' + stageObj.step + '/10 · ' + stageObj.en) : ('ขั้นที่ ' + stageObj.step + '/10 · ' + stageObj.th)) + '</span>' +
            '</div>' +
            '<div style="font-size:12px;line-height:1.48;opacity:0.9;">✅ ' + escapeHtml(isEn ? stageObj.doEN : stageObj.doTH) + '</div>' +
            '<div style="font-size:11.5px;line-height:1.42;color:#0284c7;">→ ' + escapeHtml(isEn ? stageObj.nextEN : stageObj.nextTH) + '</div>' +
            '<div class="rjm-nav-row" style="padding-top:4px;">' +
              '<button type="button" id="rjmPrevStage" class="rjm-nav-btn">« ' + (isEn ? 'Prev' : 'ก่อนหน้า') + '</button>' +
              '<button type="button" id="rjmMyStage" class="rjm-nav-btn">🎯 ' + (isEn ? 'My Step' : 'ขั้นของฉัน') + '</button>' +
              '<button type="button" id="rjmNextStage" class="rjm-nav-btn">' + (isEn ? 'Next' : 'ถัดไป') + ' »</button>' +
            '</div>' +
          '</div>'
        : '') +

      '<button type="button" id="rjmVoiceGuideBtn" class="rjm-voice-btn"></button>';

    modalEl.innerHTML =
      '<div class="rjm-sheet" role="dialog" aria-modal="true" aria-label="AI Master Ultra 7.0">' +
        '<div class="rjm-head">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
            '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">' +
              '<div class="rjm-ai-orb ' + (state.busy || state.irtBusy ? 'is-busy' : (state.speaking ? 'is-speaking' : '')) + '" aria-hidden="true"></div>' +
              '<div style="min-width:0;flex:1;">' +
                '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">' +
                  '<span class="rjm-brand-title">AI Master</span>' +
                  '<span class="rjm-ultra-badge">ULTRA 7.0</span>' +
                '</div>' +
                '<div style="font-size:10px;color:#0f766e;margin-top:3px;font-family:monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' +
                  (isPublicPersona
                    ? ('Public Empathy · 3D Spatial · 6-Guard ✓')
                    : ('Stage ' + ctx.stage + '/10 · CRS ' + crs.score + '% · 6-Guard Verified ✓')) +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' +
              '<button type="button" id="rjmPersonaToggle" class="rjm-chip" style="padding:4px 9px;font-size:10px;">' + (isPublicPersona ? '👥 ประชาชน ⇄' : '🩺 คลินิก ⇄') + '</button>' +
              '<button type="button" id="rjmCloseBtn" class="rjm-close" aria-label="Close">✕</button>' +
            '</div>' +
          '</div>' +
          (!isPublicPersona ? '<div class="rjm-progress">' + segsHtml + '</div>' : '') +
          (!isPublicPersona
            ? '<div class="rjm-mode-tabs">' +
                '<button type="button" data-rjm-mode="mentor" class="rjm-mode-btn ' + (state.mode === 'mentor' ? 'is-active' : '') + '">✦ ' + (isEn ? 'AI Master 7.0' : 'AI Master 7.0') + '</button>' +
                '<button type="button" data-rjm-mode="bedside" class="rjm-mode-btn ' + (state.mode === 'bedside' ? 'is-active' : '') + '">🩺 ' + (isEn ? 'Bedside ER/ICU' : 'คู่มือหน้างาน ER/ICU') + '</button>' +
              '</div>'
            : '') +
        '</div>' +
        '<div class="rjm-body">' +
          (!isPublicPersona && state.mode === 'bedside' ? renderBedsideBody(isEn) : mentorBodyHtml) +
        '</div>' +
      '</div>';

    bindModalEvents(ctx, stageObj, isEn);
  }

  function bindModalEvents(ctx, stageObj, isEn) {
    var logEl = modalEl.querySelector('#rjmChatLog');
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
    updateVoiceButtonUi();
    updateMicUi();

    var closeBtn = modalEl.querySelector('#rjmCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    var personaBtn = modalEl.querySelector('#rjmPersonaToggle');
    if (personaBtn) {
      personaBtn.addEventListener('click', function () {
        state.persona = state.persona === 'public' ? 'clinician' : 'public';
        if (state.persona === 'public') state.mode = 'mentor';
        renderModalContent();
      });
    }

    var handsFreeBtn = modalEl.querySelector('#rjmHandsFreeBtn');
    if (handsFreeBtn) {
      handsFreeBtn.addEventListener('click', function () {
        state.handsFree = !state.handsFree;
        renderModalContent();
        if (state.handsFree) startHandsFreeAutoListen();
      });
    }

    modalEl.querySelectorAll('[data-rjm-3d]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = String(btn.getAttribute('data-rjm-3d') || '').split(':');
        if (parts[0]) sendAnatomyCommand(parts[0], parts[1] === 'true' ? true : parts[1]);
      });
    });

    modalEl.querySelectorAll('[data-rjm-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-rjm-mode') === 'bedside' ? 'bedside' : 'mentor';
        renderModalContent();
      });
    });

    // Bedside sub-tabs & controls
    modalEl.querySelectorAll('[data-rjm-btab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.bedsideTab = btn.getAttribute('data-rjm-btab') || 'cit';
        renderModalContent();
      });
    });

    var citInput = modalEl.querySelector('#rjmCitTimeInput');
    if (citInput) citInput.addEventListener('change', function () { state.citClampTime = citInput.value; renderModalContent(); });
    var citNowBtn = modalEl.querySelector('#rjmCitNowBtn');
    if (citNowBtn) citNowBtn.addEventListener('click', function () { state.citClampTime = formatNowHHMM(); renderModalContent(); });

    modalEl.querySelectorAll('[data-rjm-calc]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var key = inp.getAttribute('data-rjm-calc');
        var v = parseFloat(inp.value);
        if (key && Number.isFinite(v)) { state.calc[key] = v; renderModalContent(); }
      });
    });

    var calcMicBtn = modalEl.querySelector('#rjmCalcMicBtn');
    if (calcMicBtn) calcMicBtn.addEventListener('click', startCalcVoiceCapture);

    var visScanBtn = modalEl.querySelector('#rjmVisionScanBtn');
    var visFileInp = modalEl.querySelector('#rjmVisionFileInput');
    if (visScanBtn && visFileInp) {
      visScanBtn.addEventListener('click', function () { visFileInp.click(); });
      visFileInp.addEventListener('change', function () {
        var f = visFileInp.files && visFileInp.files[0];
        if (f) processBedsideVisionFile(f);
        visFileInp.value = '';
      });
    }

    var calcToSbarBtn = modalEl.querySelector('#rjmCalcToSbarBtn');
    if (calcToSbarBtn) {
      calcToSbarBtn.addEventListener('click', function () {
        var c = state.calc || {};
        var wt = Math.max(10, Number(c.weight || 60));
        var uoRate = (Number(c.urineHr || 0) / wt).toFixed(2);
        var unstable = Number(c.map || 0) < 60 || Number(c.map || 0) > 100 || Number(uoRate) > 3.0 || Number(c.na || 0) > 155;
        state.sbarOpts.dmgStable = !unstable;
        state.sbarOpts.copied = false;
        state.sbarVitalsNote = (isEn ? 'Live Calc: ' : 'ค่าคำนวณหน้างาน: ') +
          'MAP ' + c.map + ' mmHg, UO ' + uoRate + ' mL/kg/hr (' + c.urineHr + ' mL/hr), SpO₂ ' + c.spo2 + '%, Na⁺ ' + c.na + ' mEq/L, Temp ' + c.temp + '°C';
        state.bedsideTab = 'sbar';
        state.sbarMode = 'builder';
        renderModalContent();
      });
    }

    modalEl.querySelectorAll('[data-rjm-scr]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var key = cb.getAttribute('data-rjm-scr');
        if (key) { state.screenerChecks[key] = cb.checked; renderModalContent(); }
      });
    });

    modalEl.querySelectorAll('[data-rjm-sbarmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.sbarMode = btn.getAttribute('data-rjm-sbarmode') === 'drill' ? 'drill' : 'builder';
        renderModalContent();
      });
    });

    modalEl.querySelectorAll('[data-rjm-sbar]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-rjm-sbar');
        state.sbarOpts.copied = false;
        if (act === 'ward') state.sbarOpts.ward = state.sbarOpts.ward === 'ICU' ? 'ER' : (state.sbarOpts.ward === 'ER' ? 'OR' : 'ICU');
        else if (act === 'family') state.sbarOpts.familyNotified = !state.sbarOpts.familyNotified;
        else if (act === 'dmg') state.sbarOpts.dmgStable = !state.sbarOpts.dmgStable;
        renderModalContent();
      });
    });

    var copySbarBtn = modalEl.querySelector('#rjmCopySbarBtn');
    if (copySbarBtn) {
      copySbarBtn.addEventListener('click', function () {
        copyTextSafe(buildSbarScript(isEn));
        state.sbarOpts.copied = true;
        renderModalContent();
      });
    }

    var sbarMicBtn = modalEl.querySelector('#rjmSbarMicBtn');
    if (sbarMicBtn) sbarMicBtn.addEventListener('click', startSbarDrillVoiceCapture);

    var sbarRoleBtn = modalEl.querySelector('#rjmSbarRoleBtn');
    if (sbarRoleBtn) {
      sbarRoleBtn.addEventListener('click', function () {
        state.sbarRole = state.sbarRole === 'redcross' ? 'physician' : 'redcross';
        renderModalContent();
      });
    }
    var sbarResetBtn = modalEl.querySelector('#rjmSbarResetBtn');
    if (sbarResetBtn) sbarResetBtn.addEventListener('click', resetSbarRoleplay);

    var sbarDrillInp = modalEl.querySelector('#rjmSbarDrillInput');
    if (sbarDrillInp) {
      sbarDrillInp.addEventListener('input', function () { state.sbarDrillInput = sbarDrillInp.value; });
    }
    var evalSbarBtn = modalEl.querySelector('#rjmEvalSbarBtn');
    if (evalSbarBtn) {
      evalSbarBtn.addEventListener('click', function () {
        var val = sbarDrillInp ? sbarDrillInp.value : state.sbarDrillInput;
        submitSbarDrillTurn(val, ctx);
      });
    }

    var bedsideAudioBtn = modalEl.querySelector('#rjmBedsideAudioBtn');
    if (bedsideAudioBtn) {
      bedsideAudioBtn.addEventListener('click', function () {
        var txt = isEn
          ? 'Bedside ICU Donor Management Goals: MAP 60 to 100, Urine Output 0.5 to 3 milliliters per kilogram per hour, SpO2 at least 95 percent, Sodium 135 to 155, Temp 36 to 37.5 Celsius. Cold-Chain 2 to 4 degrees: Heart and Lungs 4 to 6 hours, Liver 8 to 12 hours, Kidneys 24 to 36 hours.'
          : 'สรุปเกณฑ์หน้างาน ICU DMGs ค่ะ: ความดันเฉลี่ย MAP 60 ถึง 100, ปัสสาวะ 0.5 ถึง 3 ซีซีต่อกิโลกรัมต่อชั่วโมง, ออกซิเจนอย่างน้อย 95 เปอร์เซ็นต์, โซเดียม 135 ถึง 155 และอุณหภูมิ 36 ถึง 37.5 องศาค่ะ ส่วน Cold Chain 2 ถึง 4 องศา หัวใจและปอด 4 ถึง 6 ชั่วโมง ตับ 8 ถึง 12 ชั่วโมง และไต 24 ถึง 36 ชั่วโมงค่ะ';
        speakText24kHz(txt, state.lang);
      });
    }

    // Mentor mode controls
    modalEl.querySelectorAll('[data-rjm-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = String(btn.getAttribute('data-rjm-jump') || '').split(':');
        if (p[0] === 'lesson') navigateAction('lesson', { lessonId: parseInt(p[1], 10) || 1 });
        else navigateAction(p[0], {});
      });
    });

    modalEl.querySelectorAll('[data-rjm-wf-irt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        launchGenerativeIrtQuiz(ctx, btn.getAttribute('data-rjm-wf-irt') || 'braindeath');
      });
    });

    modalEl.querySelectorAll('[data-rjm-rx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = String(btn.getAttribute('data-rjm-rx') || 'spikes:11').split(':');
        launchSkillLabWithPrescription(p[0], parseInt(p[1], 10) || 11);
      });
    });

    var socraticBtn = modalEl.querySelector('#rjmSocraticToggle');
    if (socraticBtn) socraticBtn.addEventListener('click', function () { state.socraticMode = !state.socraticMode; renderModalContent(); });

    var clearBtn = modalEl.querySelector('#rjmClearChat');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.memory.messages = [];
        state.lastFollowUps = [];
        state.lastAgentBanner = '';
        saveMemory(state.memory);
        renderModalContent();
      });
    }

    var podcastBtn = modalEl.querySelector('#rjmPodcastBtn');
    if (podcastBtn) podcastBtn.addEventListener('click', function () { playMicroPodcast45s(ctx); });

    var startQuizFn = function () { state.activeQuiz = pickAdaptiveQuiz(ctx, state.memory); renderModalContent(); };
    var quizBtn = modalEl.querySelector('#rjmStartQuiz');
    var loopQuizBtn = modalEl.querySelector('#rjmLoopQuizBtn');
    var rescueQuizBtn = modalEl.querySelector('#rjmRescueQuizBtn');
    var irtBtn = modalEl.querySelector('#rjmStartIrtQuiz');
    if (quizBtn) quizBtn.addEventListener('click', startQuizFn);
    if (loopQuizBtn) loopQuizBtn.addEventListener('click', startQuizFn);
    if (rescueQuizBtn) rescueQuizBtn.addEventListener('click', startQuizFn);
    if (irtBtn) irtBtn.addEventListener('click', function () { launchGenerativeIrtQuiz(ctx); });

    var closeQuiz = modalEl.querySelector('#rjmCloseQuiz');
    if (closeQuiz) closeQuiz.addEventListener('click', function () { state.activeQuiz = null; renderModalContent(); });

    modalEl.querySelectorAll('[data-rjm-ans]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var picked = parseInt(btn.getAttribute('data-rjm-ans'), 10);
        var q = state.activeQuiz;
        if (!q) return;
        var ok = picked === q.ans;
        var domKey = q.domain || 'braindeath';
        state.memory.quizTotal = (state.memory.quizTotal || 0) + 1;
        if (ok) state.memory.quizCorrect = (state.memory.quizCorrect || 0) + 1;
        updateBktDomain(state.memory, domKey, ok);
        var newTheta = updateIrtTheta(state.memory, q.difficulty || 0.2, ok);
        recordCohortMisconception(domKey, ok, ctx.regionCode);
        var newPct = Math.round((state.memory.bkt[domKey] || 0.5) * 100);
        var feedback = (ok
          ? (isEn ? ('✅ Spot on! (BKT ' + newPct + '% • θ=' + newTheta + ') ') : ('✅ ถูกต้องยอดเยี่ยมค่ะ! (BKT ' + newPct + '% • θ=' + newTheta + ') '))
          : (isEn ? ('💡 Not quite (BKT ' + newPct + '% • θ=' + newTheta + ') — ') : ('💡 ยังไม่ตรงทีเดียวนะคะ (BKT ' + newPct + '% • θ=' + newTheta + ') — '))) +
          (isEn ? q.expEN : q.expTH);
        state.memory.messages.push({ role: 'ai', text: feedback, verified: true });
        state.activeQuiz = null;
        saveMemory(state.memory);
        renderModalContent();
      });
    });

    var formEl = modalEl.querySelector('#rjmChatForm');
    var inputEl = modalEl.querySelector('#rjmChatInput');
    var micBtn = modalEl.querySelector('#rjmMicBtn');
    if (micBtn) micBtn.addEventListener('click', function () { toggleMicInput(inputEl, formEl, state.handsFree); });

    modalEl.querySelectorAll('[data-rjm-followup]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var txt = btn.getAttribute('data-rjm-followup') || '';
        if (inputEl && formEl && txt) {
          inputEl.value = txt;
          formEl.dispatchEvent(new Event('submit', { cancelable: true }));
        }
      });
    });

    if (formEl && inputEl) {
      formEl.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        var qText = String(inputEl.value || '').trim();
        if (!qText || state.busy) return;
        inputEl.value = '';

        // 1. Check Instant Agentic Command Router first (0 ms)
        var cmd = detectAgenticCommand(qText, state.lang, ctx, state.memory);
        if (cmd) {
          state.memory.messages.push({ role: 'user', text: qText });
          state.memory.messages.push({ role: 'ai', text: cmd.reply, verified: true });
          saveMemory(state.memory);
          executeAgenticTool(cmd, ctx);
          renderModalContent();
          if (state.handsFree && state.mode === 'mentor') {
            speakText24kHz(cmd.reply, state.lang, function () { setTimeout(startHandsFreeAutoListen, 750); });
          }
          return;
        }

        // 2. Call AI Master 7.0 True JSON Orchestrator + 6-Domain Safety Verifier
        state.busy = true;
        state.lastAgentBanner = '';
        state.lastFollowUps = [];
        state.memory.messages.push({ role: 'user', text: qText });
        saveMemory(state.memory);
        renderModalContent();

        var aiResult = await askAiMaster(qText, ctx, state.memory, state.lang);
        var finalReplyText = typeof aiResult === 'string' ? aiResult : aiResult.text;
        state.busy = false;
        state.memory.messages.push({
          role: 'ai',
          text: finalReplyText,
          verified: Boolean(aiResult && aiResult.verified)
        });
        saveMemory(state.memory);
        renderModalContent();
        if (state.handsFree && state.mode === 'mentor') {
          speakText24kHz(finalReplyText, state.lang, function () { setTimeout(startHandsFreeAutoListen, 750); });
        }
      });
    }

    var voiceBtn = modalEl.querySelector('#rjmVoiceGuideBtn');
    if (voiceBtn) {
      voiceBtn.addEventListener('click', function () {
        var lastAi = '';
        for (var i = (state.memory.messages || []).length - 1; i >= 0; i--) {
          if (state.memory.messages[i].role === 'ai') { lastAi = state.memory.messages[i].text; break; }
        }
        var script = lastAi || (isEn
          ? ('Step ' + stageObj.step + ': ' + stageObj.en + '. ' + stageObj.doEN)
          : ('ขั้นตอนที่ ' + stageObj.step + ' ' + stageObj.th + ' ค่ะ ' + stageObj.doTH));
        speakText24kHz(script, state.lang);
      });
    }

    var prevBtn = modalEl.querySelector('#rjmPrevStage');
    var myBtn = modalEl.querySelector('#rjmMyStage');
    var nextBtn = modalEl.querySelector('#rjmNextStage');
    if (prevBtn) prevBtn.addEventListener('click', function () { state.stageView = Math.max(1, state.stageView - 1); renderModalContent(); });
    if (myBtn) myBtn.addEventListener('click', function () { state.stageView = ctx.stage; renderModalContent(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { state.stageView = Math.min(10, state.stageView + 1); renderModalContent(); });
  }

  // ==========================================================================
  // 8. MODAL LIFECYCLE, AMBIENT WHISPER & BOOTSTRAP
  // ==========================================================================
  function openModal(initialMode) {
    var ctx = readLearnerContext();
    state.stageView = ctx.stage;
    state.mode = initialMode === 'bedside' ? 'bedside' : 'mentor';
    state.open = true;
    dismissAmbientWhisper(false);
    loadExternalKnowledgeIndex();
    pullWeeklyClinicalFocus();
    if (fabEl) fabEl.classList.add('is-hidden');
    if (modalEl) modalEl.classList.add('is-open');
    renderModalContent();
    clearInterval(citTickTimer);
    citTickTimer = setInterval(function () {
      if (state.open && state.mode === 'bedside' && state.bedsideTab === 'cit' && state.citClampTime) {
        renderModalContent();
      }
    }, 30000);
  }

  function closeModal() {
    state.open = false;
    state.handsFree = false;
    clearInterval(citTickTimer);
    citTickTimer = null;
    stopMentorVoice();
    if (modalEl) modalEl.classList.remove('is-open');
    if (fabEl) fabEl.classList.remove('is-hidden');
  }

  function syncFabLabel() {
    if (!fabEl) return;
    var lbl = fabEl.querySelector('[data-rjm-fab-lbl]');
    if (lbl) lbl.textContent = getLang() === 'en' ? 'AI Master' : 'พี่เลี้ยง AI';
  }

  function suppressLegacyMentorButtons() {
    try {
      // Remove preview fallback FAB so only the live AI Master 7.0 pill renders
      var prevFab = document.getElementById('rjMasterPreviewFab');
      if (prevFab && prevFab.parentNode) prevFab.parentNode.removeChild(prevFab);

      // Hide known legacy mentor IDs/classes explicitly
      document.querySelectorAll('#rjMentorFab, #rjMentorBtn, #rjClinicalMentorBtn, #rjMentorModal, .rj-mentor-fab, [data-legacy-mentor="true"]').forEach(function (el) {
        el.setAttribute('data-rjm-legacy-hidden', '1');
        el.style.setProperty('display', 'none', 'important');
        el.style.setProperty('visibility', 'hidden', 'important');
        el.style.setProperty('pointer-events', 'none', 'important');
      });

      // Match legacy floating mentor buttons even when prefixed with compass emoji or status dots
      document.querySelectorAll('button, a, div[role="button"], div[role="dialog"]').forEach(function (el) {
        if (!el || el.id === 'rjMasterFab' || el.closest('#rjMasterModal') || el.closest('#rjmWhisper') || el.closest('#appRoot')) return;
        var txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt.length > 0 && txt.length < 120 && /(Mentor\s*&\s*Ask\s*AI|พี่เลี้ยง\s*&\s*ถาม\s*AI|พี่เลี้ยงนำทาง\s*&\s*ถาม\s*AI)/i.test(txt)) {
          el.setAttribute('data-rjm-legacy-hidden', '1');
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
          el.style.setProperty('pointer-events', 'none', 'important');
        }
      });
    } catch (_) {}
  }

  function dismissAmbientWhisper(rememberQuiet) {
    state.whisperVisible = false;
    if (whisperEl) whisperEl.classList.remove('is-show');
    if (rememberQuiet) {
      try { localStorage.setItem(QUIET_MODE_KEY, '1'); } catch (_) {}
    }
  }

  function scheduleProactiveWhisper() {
    try { if (localStorage.getItem(QUIET_MODE_KEY) === '1') return; } catch (_) {}
    setTimeout(function () {
      if (state.open || document.hidden || !whisperEl) return;
      var ctx = readLearnerContext();
      var isEn = getLang() === 'en';
      var msg = (state.weeklyFocus && state.weeklyFocus.active)
        ? ('📢 ' + (isEn ? (state.weeklyFocus.titleEN || state.weeklyFocus.titleTH) : state.weeklyFocus.titleTH))
        : (state.persona === 'public'
          ? (isEn ? '🫀 Ask AI Master 7.0 about any 3D organ or donation myths!' : '🫀 แตะพี่เลี้ยง AI 7.0 เพื่อถามเรื่องอวัยวะ 3 มิติหรือไขข้อข้องใจนะคะ')
          : (ctx.stage === 10
            ? (isEn ? '🩺 Need Bedside CIT, Monitor OCR, or 3-Turn SBAR?' : '🩺 เปิดนาฬิกา CIT, สแกนมอนิเตอร์ หรือซ้อม SBAR 3 เทิร์นไหมคะ?')
            : (ctx.stage >= 8
              ? (isEn ? '✨ Check your CRS Readiness or try 3-Turn SBAR!' : '✨ เช็กคะแนนความพร้อม CRS หรือซ้อม SBAR 3 เทิร์นไหมคะ?')
              : (isEn ? '💡 Tap AI Master 7.0 for 45s podcast or hands-free Q&A.' : '💡 แตะพี่เลี้ยง AI 7.0 เพื่อฟังสรุป 45 วิ หรือคุยไร้สัมผัสได้นะคะ'))));
      var txtNode = whisperEl.querySelector('[data-rjm-wtxt]');
      if (txtNode) txtNode.textContent = msg;
      state.whisperVisible = true;
      whisperEl.classList.add('is-show');
    }, 32000);
  }

  function bootMentorMaster() {
    injectStyles();
    state.lang = getLang();
    var initCtx = readLearnerContext();
    state.persona = (isWebsiteHostContext() && (!initCtx || !initCtx.user)) ? 'public' : 'clinician';
    loadExternalKnowledgeIndex();
    pullWeeklyClinicalFocus();

    if (!document.getElementById('rjMasterFab')) {
      fabEl = document.createElement('button');
      fabEl.id = 'rjMasterFab';
      fabEl.type = 'button';
      fabEl.setAttribute('aria-label', 'Open AI Master Ultra 7.0');
      fabEl.innerHTML =
        '<span class="rjm-fab-orb" aria-hidden="true"></span>' +
        '<span class="rjm-fab-label" data-rjm-fab-lbl>พี่เลี้ยง AI</span>' +
        '<span class="rjm-fab-tag">7.0</span>';
      fabEl.addEventListener('click', function () { openModal('mentor'); });
      document.body.appendChild(fabEl);
    } else {
      fabEl = document.getElementById('rjMasterFab');
    }

    if (!document.getElementById('rjmWhisper')) {
      whisperEl = document.createElement('div');
      whisperEl.id = 'rjmWhisper';
      whisperEl.innerHTML =
        '<span data-rjm-wtxt style="line-height:1.35;"></span>' +
        '<button type="button" id="rjmWhisperClose" aria-label="Quiet mode" style="border:none;background:transparent;color:#64748b;font-size:12px;cursor:pointer;padding:2px 4px;flex-shrink:0;">✕</button>';
      whisperEl.addEventListener('click', function (ev) {
        if (ev.target && ev.target.id === 'rjmWhisperClose') {
          ev.stopPropagation();
          dismissAmbientWhisper(true);
          return;
        }
        dismissAmbientWhisper(false);
        openModal('mentor');
      });
      document.body.appendChild(whisperEl);
    } else {
      whisperEl = document.getElementById('rjmWhisper');
    }

    if (!document.getElementById('rjMasterModal')) {
      modalEl = document.createElement('div');
      modalEl.id = 'rjMasterModal';
      modalEl.addEventListener('click', function (ev) {
        if (ev.target === modalEl) closeModal();
      });
      document.body.appendChild(modalEl);
    } else {
      modalEl = document.getElementById('rjMasterModal');
    }

    syncFabLabel();
    suppressLegacyMentorButtons();
    scheduleProactiveWhisper();
    setTimeout(suppressLegacyMentorButtons, 400);
    setTimeout(suppressLegacyMentorButtons, 1200);
    setTimeout(suppressLegacyMentorButtons, 3000);

    if (typeof MutationObserver !== 'undefined' && document.body) {
      var mo = new MutationObserver(function () { suppressLegacyMentorButtons(); });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    global.addEventListener('rjcloud:lang-change', function () {
      state.lang = getLang();
      syncFabLabel();
      if (state.open) renderModalContent();
    });

    /* Pillar 1 (7.0): Listen to live 3D organ selection from website.html */
    global.addEventListener('rjcloud:anatomy-context', function (ev) {
      var d = (ev && ev.detail) || null;
      state.anatomyCtx = d && d.organId ? d : null;
      if (state.open) renderModalContent();
    });
  }

  global.RJCLOUD_MENTOR_MASTER = {
    version: VERSION,
    open: openModal,
    close: closeModal,
    openBedside: function () { state.persona = 'clinician'; openModal('bedside'); },
    openSbarDrill: function () { state.persona = 'clinician'; state.bedsideTab = 'sbar'; state.sbarMode = 'drill'; openModal('bedside'); },
    setPersona: function (p) { state.persona = p === 'public' ? 'public' : 'clinician'; if (state.open) renderModalContent(); },
    playMicroPodcast: function () { playMicroPodcast45s(readLearnerContext()); },
    prescribeOsce: launchSkillLabWithPrescription,
    computeClinicalReadiness: function () { var c = readLearnerContext(); var m = loadMemory(c.license); return computeClinicalReadiness(c, m, computeEffectiveBkt(c, m)); },
    verifyClinicalSafety: verifyClinicalSafety,
    evaluateSbarDrill: evaluateSbarDrill,
    getLearnerContext: readLearnerContext,
    retrieveRelevantModules: retrieveRelevantModules
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMentorMaster, { once: true });
  } else {
    bootMentorMaster();
  }
})(typeof window !== 'undefined' ? window : globalThis);
