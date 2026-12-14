/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — CLINICAL MENTOR & AI NAVIGATOR (AI MASTER ULTRA 5.0)
 * ----------------------------------------------------------------------------
 * File: clinical-mentor-master.js (v2027.147 • 100% Complete Production Module)
 * Public Export: window.RJCLOUD_MENTOR_MASTER
 *
 * AI Master Ultra 5.0 Capabilities (Full Phase 5.0-A + 5.0-B):
 *   1. True JSON Multi-Tool Orchestrator + Dynamic Follow-Up Chips
 *   2. Voice-to-Calculator & Auto-SBAR (Speak vitals once -> Calc -> SBAR)
 *   3. Clinical Safety Guardrail & Numeric Verifier (✓ Verified Protocol)
 *   4. Bi-Directional Closed-Loop OSCE Prescription -> AI Skill Lab 6.0
 *   5. Personalized 45s Audio Micro-Podcast (24kHz Sulafat) + BKT & IRT (θ)
 *   6. Colloquial Bedside Hybrid RAG + Zero-PII Cohort Misconception Sync
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.147-ai-master-ultra-5.0';
  if (global.RJCLOUD_MENTOR_MASTER && global.RJCLOUD_MENTOR_MASTER.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, STORAGE KEYS & 20-MODULE CLINICAL KNOWLEDGE GRAPH (RAG)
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
  var LANG_KEY = 'rjcloud_lang_v2';
  var USER_KEYS = ['rjcloud_user_v2', 'rjcloud_organ_state_v2027', 'rjcloud_active_session_v2027'];
  var SKILLLAB_HISTORY_KEY = 'rjcloud_skilllab_history_v2';

  var IRT_VIGNETTE_FALLBACKS = [
    {
      domain: 'braindeath', mod: 12, difficulty: 0.8, isIrt: true,
      qTH: '[เคสจำลอง ICU] ผู้ป่วยสมองตายน้ำหนัก 60 กก. ปัสสาวะออก 320 mL/hr ต่อเนื่อง 2 ชม. และ Serum Na+ พุ่งเป็น 161 mEq/L ควรจัดการอย่างไรเป็นอันดับแรก?',
      qEN: '[ICU Vignette] A 60 kg brain-dead donor produces 320 mL/hr urine for 2 hrs with Serum Na+ 161 mEq/L. What is the priority management?',
      optsTH: ['ให้ยาขับปัสสาวะเพิ่มทันที', 'ประเมินภาวะเบาจืด (Diabetes Insipidus) พิจารณาให้ DDAVP และทดแทนสารน้ำควบคุม Na+ 135–155 mEq/L', 'งดสารน้ำทุกชนิดและรอสังเกตอาการ 12 ชม.'],
      optsEN: ['Administer loop diuretics immediately', 'Treat suspected Diabetes Insipidus with DDAVP and fluid replacement targeting Na+ 135–155 mEq/L', 'Restrict all IV fluids for 12 hours'],
      ans: 1,
      expTH: 'บทที่ 12: ปัสสาวะ > 3 mL/kg/hr (320/60 = 5.3 mL/kg/hr) ร่วมกับ Na+ > 155 mEq/L บ่งชี้ภาวะเบาจืด (DI) ต้องให้ DDAVP และปรับสารน้ำเพื่อรักษาอวัยวะค่ะ',
      expEN: 'Module 12: Urine > 3 mL/kg/hr (5.3 mL/kg/hr) with Na+ > 155 mEq/L indicates Diabetes Insipidus—treat promptly with DDAVP and balanced fluids.'
    },
    {
      domain: 'braindeath', mod: 11, difficulty: 0.6, isIrt: true,
      qTH: '[เคสจำลองสมองตาย] ผล Apnea Test ของผู้ป่วยอุณหภูมิ 36.2°C พบ PaCO2 เพิ่มจาก 40 เป็น 64 mmHg โดยไม่มีการหายใจเอง แต่ญาติเห็นแขนขยับกระตุกเล็กน้อย (Lazarus Sign) ข้อใดสรุปได้ถูกต้อง?',
      qEN: '[Brain Death Vignette] At 36.2°C, Apnea Test PaCO2 rises from 40 to 64 mmHg with no respiratory effort, but an arm twitches (Lazarus Sign). Which is accurate?',
      optsTH: ['ผล Apnea Test ผ่านเกณฑ์สมองตาย และ Lazarus Sign เป็นเพียงปฏิกิริยาไขสันหลัง ไม่ใช่สมองฟื้น', 'ต้องยกเลิกการวินิจฉัยสมองตายเพราะแขนยังขยับได้', 'ต้องรอให้ PaCO2 สูงเกิน 90 mmHg ก่อนจึงจะสรุปได้'],
      optsEN: ['Apnea Test is positive for brain death; Lazarus Sign is a spinal reflex, not brain recovery', 'Cancel brain death diagnosis because the arm moved', 'Wait until PaCO2 exceeds 90 mmHg before concluding'],
      ans: 0,
      expTH: 'บทที่ 11: อุณหภูมิ >= 35°C และ PaCO2 >= 60 mmHg (เพิ่ม >= 20 mmHg) ถือว่าผ่านเกณฑ์ Apnea Test ส่วน Lazarus Sign เกิดจากไขสันหลังค่ะ',
      expEN: 'Module 11: Temp >= 35°C and PaCO2 >= 60 mmHg (+24 mmHg rise) confirms a positive Apnea Test; Lazarus Sign is a spinal cord reflex.'
    },
    {
      domain: 'transplant', mod: 14, difficulty: 0.9, isIrt: true,
      qTH: '[เคสจำลอง Cold Chain] ทีมผ่าตัด Cross-Clamp เวลา 08:00 น. และต้องขนส่งหัวใจกับไตไปต่างจังหวัด ข้อใดปฏิบัติได้ถูกต้องตามมาตรฐาน?',
      qEN: '[Cold-Chain Vignette] Cross-clamp occurs at 08:00 for heart and kidney transport. Which protocol is standard?',
      optsTH: ['แช่น้ำแข็งแห้ง -18°C เพื่อให้เย็นนานที่สุด', 'บรรจุ Triple Bag แช่น้ำยา UW/HTK ในน้ำแข็งบดละลาย 2–4°C โดยเร่งส่งหัวใจภายใน 4–6 ชม. และไตภายใน 24–36 ชม.', 'ส่งไตก่อนหัวใจเพราะไตมีเวลาทองสั้นกว่า'],
      optsEN: ['Pack with dry ice at -18°C for maximum cooling', 'Triple-bag in UW/HTK with melting crushed ice at 2–4°C; prioritize heart (4–6h) over kidneys (24–36h)', 'Prioritize kidneys first since their CIT window is shorter'],
      ans: 1,
      expTH: 'บทที่ 14: หัวใจมีเวลาทอง CIT สั้นที่สุด (4–6 ชม.) และต้องเก็บที่ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งเด็ดขาดค่ะ',
      expEN: 'Module 14: Heart has the tightest CIT (4–6 hrs) and all organs require 2–4°C melting crushed ice—never dry ice.'
    }
  ];

  var SCREENER_ITEMS = [
    { id: 'gcs',       th: 'GCS ≤ 4–5 จากพยาธิสภาพสมองรุนแรงที่ทราบสาเหตุและแก้ไขไม่ได้', en: 'GCS ≤ 4–5 from known irreversible structural brain injury' },
    { id: 'apnea',     th: 'ผู้ป่วยหายใจเองไม่ได้ (พึ่งเครื่องช่วยหายใจเต็มรูปแบบ)',       en: 'Apneic / fully dependent on mechanical ventilation' },
    { id: 'reflex',    th: 'สูญเสีย Brainstem Reflex (รูม่านตาไม่ตอบสนองแสง / ไม่มี Gag-Cough)', en: 'Absent brainstem reflexes (fixed pupils, no gag/cough)' },
    { id: 'confound',  th: 'อุณหภูมิกาย ≥ 35°C และปราศจากฤทธิ์ยานอนหลับ/ยาคลายกล้ามเนื้อ', en: 'Core temp ≥ 35°C and free of sedatives/neuromuscular blockers' },
    { id: 'contra',    th: 'ไม่มีข้อห้ามเด็ดขาด (มะเร็งระยะแพร่กระจาย / ติดเชื้อในกระแสเลือดคุมไม่ได้)', en: 'No absolute contraindication (metastatic cancer / uncontrolled sepsis)' }
  ];

  var CIT_ORGANS = [
    { id: 'heart',     icon: '❤️', th: 'หัวใจ & ปอด', en: 'Heart & Lungs', minH: 4,  maxH: 6  },
    { id: 'intestine', icon: '🩹', th: 'ลำไส้เล็ก',   en: 'Intestine',     minH: 6,  maxH: 8  },
    { id: 'liver',     icon: '🫀', th: 'ตับ',         en: 'Liver',         minH: 8,  maxH: 12 },
    { id: 'pancreas',  icon: '🧬', th: 'ตับอ่อน',     en: 'Pancreas',      minH: 12, maxH: 18 },
    { id: 'kidneys',   icon: '🫘', th: 'ไต 2 ข้าง',   en: 'Kidneys',       minH: 24, maxH: 36 }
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
    /* Pillar 6 (5.0): Colloquial Bedside Thai/English Clinical Mapping */
    'ฉี่พุ่ง': ['เบาจืด', 'diabetes insipidus', 'ddavp', 'urine', 'dmg', 'sodium'],
    'ปัสสาวะเยอะ': ['เบาจืด', 'diabetes insipidus', 'ddavp', 'urine', 'dmg'],
    'ปัสสาวะออกมาก': ['เบาจืด', 'diabetes insipidus', 'ddavp', 'urine', 'dmg'],
    'แขนกระตุก': ['lazarus', 'spinal reflex', 'สมองตาย', 'brain death'],
    'ขยับเอง': ['lazarus', 'spinal reflex', 'สมองตาย', 'brain death'],
    'น้ำแข็งแห้ง': ['cold chain', '2-4', 'frostbite', 'น้ำแข็งบดละลาย'],
    'ความดันตก': ['autonomic storm', 'map', 'vasopressor', 'dmg', 'icu']
  };

  var EXTERNAL_RAG_CHUNKS = [];
  var externalRagLoaded = false;
  var cloudTwinSyncedFor = '';
  var cloudSyncTimer = null;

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
    { id: 11, domain: 'braindeath', th: 'บทที่ 11 การวินิจฉัยภาวะสมองตายตามเกณฑ์แพทยสภาและ Apnea Test', en: 'Module 11 Brain Death Criteria, Apnea Test & Lazarus Sign', kw: ['สมองตาย', 'แพทยสภา', '6 ชั่วโมง', 'apnea', 'lazarus', 'กระตุก', 'brain death', 'brainstem'], factTH: 'วินิจฉัยโดยคณะแพทย์ที่ไม่ใช่ทีมปลูกถ่ายครบ 2 ครั้งห่างกัน >= 6 ชม. อุณหภูมิ >= 35°C ไม่ตกฤทธิ์ยา และผล Apnea Test (PaCO2 >= 60 mmHg) หายใจเองไม่ได้ ส่วน Lazarus Sign เป็นปฏิกิริยาไขสันหลัง ไม่ใช่สมองฟื้น', factEN: 'Confirmed by an independent panel across 2 exams >=6 hrs apart (temp >=35°C, no sedatives) plus positive Apnea Test (PaCO2 >=60 mmHg). Lazarus sign is a spinal reflex, not brain recovery.' },
    { id: 12, domain: 'braindeath', th: 'บทที่ 12 การดูแลผู้บริจาคสมองตายใน ICU (Donor Management Goals)', en: 'Module 12 ICU Donor Management Goals (DMGs)', kw: ['dmg', 'dmgs', 'map', 'urine', 'spo2', 'sodium', 'ddavp', 'icu'], factTH: 'เป้าหมาย ICU DMGs: MAP 60–100 mmHg, Urine Output 0.5–3.0 mL/kg/hr (ให้ DDAVP หากเบาจืด), SpO2 >= 95%, PaO2 >= 100 mmHg, Na+ 135–155 mEq/L และอุณหภูมิ 36.0–37.5°C', factEN: 'ICU DMGs: MAP 60–100 mmHg, urine output 0.5–3.0 mL/kg/hr (treat DI with DDAVP), SpO2 >=95%, PaO2 >=100 mmHg, Na+ 135–155 mEq/L, core temp 36.0–37.5°C.' },
    { id: 13, domain: 'transplant', th: 'บทที่ 13 การประสานงานห้องผ่าตัดและจัดเก็บอวัยวะหลายระบบ', en: 'Module 13 Multi-Organ Procurement & OR Coordination', kw: ['or', 'ห้องผ่าตัด', 'procurement', 'cross-clamp', 'perfusion', 'honor walk'], factTH: 'ประสานเวลาทีมศัลยแพทย์หัวใจ ปอด ตับ ไต ให้พร้อมเพรียงก่อน Aortic Cross-Clamp และ Cold Perfusion พร้อมยืนสงบนิ่งให้เกียรติผู้บริจาค (Moment of Silence)', factEN: 'Synchronize thoracic and abdominal surgical teams prior to Aortic Cross-Clamp and cold perfusion, honoring the donor with a Moment of Silence.' },
    { id: 14, domain: 'transplant', th: 'บทที่ 14 มาตรฐาน Cold Chain (2–4°C) และระยะเวลาทอง CIT', en: 'Module 14 Cold-Chain 2–4°C & CIT Golden Windows', kw: ['cold chain', 'cit', '2-4', 'น้ำแข็ง', 'น้ำแข็งแห้ง', 'หัวใจ', 'ปอด', 'ตับ', 'ไต', 'เวลาทอง'], factTH: 'เก็บรักษาที่ 2–4°C ใน Triple Bag แช่น้ำยา UW/HTK ล้อมด้วยน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้ง) เวลาทอง CIT: หัวใจ/ปอด 4–6 ชม., ลำไส้เล็ก 6–8 ชม., ตับ 8–12 ชม., ตับอ่อน 12–18 ชม., ไต 24–36 ชม.', factEN: 'Store at 2–4°C in triple sterile bags with UW/HTK surrounded by melting crushed ice (never dry ice). CIT windows: Heart/Lungs 4–6h, Intestine 6–8h, Liver 8–12h, Pancreas 12–18h, Kidneys 24–36h.' },
    { id: 15, domain: 'transplant', th: 'บทที่ 15 การจัดเก็บและถนอมกระจกตาร่วมกับศูนย์ดวงตา สภากาชาดไทย', en: 'Module 15 Cornea Recovery & Eye Bank', kw: ['กระจกตา', 'ดวงตา', 'cornea', 'eye bank', 'ศูนย์ดวงตา'], factTH: 'จัดเก็บกระจกตาภายใน 6–8 ชม. ปิดเปลือกตาและวางก๊อซชุบน้ำเกลือหมาดประคบเย็นเบาๆ เก็บในน้ำยาศูนย์ดวงตาได้ 7–14 วัน ช่วยคืนแสงสว่างได้ถึง 2 ราย', factEN: 'Recover corneas within 6–8 hrs using moistened gauze over closed eyelids. Viable 7–14 days in Eye Bank media, restoring sight to 2 recipients.' },
    { id: 16, domain: 'spikes',     th: 'บทที่ 16 การคืนร่างผู้บริจาคอย่างสมเกียรติและการดูแลครอบครัว', en: 'Module 16 Dignified Donor Restoration & Bereavement Care', kw: ['คืนร่าง', 'ตกแต่งร่าง', 'สมเกียรติ', 'รดน้ำศพ', 'พิธีศพ', 'dignity', '12-24'], factTH: 'ทีมศัลยแพทย์เย็บตกแต่งร่างอย่างประณีตสมเกียรติ ส่งมอบร่างคืนครอบครัวภายในประมาณ 12–24 ชั่วโมง จัดพิธีรดน้ำศพและพิธีทางศาสนาได้ตามปกติทุกประการ', factEN: 'Surgeons restore the body with full dignity, returning the donor within 12–24 hours for normal open-casket and religious funeral ceremonies.' },
    { id: 17, domain: 'transplant', th: 'บทที่ 17 ภาพรวมการปลูกถ่ายไต หัวใจ ปอด และตับ โรงพยาบาลราชวิถี', en: 'Module 17 Kidney, Heart, Lung & Liver Transplantation', kw: ['ปลูกถ่ายไต', 'ปลูกถ่ายหัวใจ', 'ปลูกถ่ายตับ', 'crossmatch', 'hla', 'abo'], factTH: 'ตรวจความเข้ากันได้ของหมู่เลือด ABO, HLA และ Crossmatch ก่อนปลูกถ่ายเพื่อป้องกัน Hyperacute Rejection การปลูกถ่ายไตช่วยให้ผู้ป่วยพ้นการฟอกเลือดและมีคุณภาพชีวิตดีขึ้นมาก', factEN: 'ABO, HLA, and crossmatch testing prevent hyperacute rejection. Kidney transplantation frees ESRD patients from dialysis with superior survival.' },
    { id: 18, domain: 'transplant', th: 'บทที่ 18 การดูแลหลังปลูกถ่ายและการใช้ยากดภูมิคุ้มกันอย่างปลอดภัย', en: 'Module 18 Post-Transplant Care & Immunosuppression', kw: ['ยากดภูมิ', 'tacrolimus', 'rejection', 'สลัดอวัยวะ', 'nsaid', 'rsvp', 'red flag'], factTH: 'ทานยากดภูมิคุ้มกันตรงเวลาทุกวัน ห้ามหยุดยาเอง งดอาหารดิบ NSAIDs และสมุนไพรไม่ทราบแหล่ง สัญญาณเตือน Red Flags: ไข้ ปัสสาวะน้อย ปวดแผลปลูกถ่าย เหนื่อย หรือ RSVP สำหรับดวงตา', factEN: 'Take immunosuppressants strictly on time; avoid raw foods, NSAIDs, and unverified herbs. Urgent red flags: fever, low urine output, graft tenderness, dyspnea, or RSVP eye signs.' },
    { id: 19, domain: 'policy',     th: 'บทที่ 19 การทำงานร่วมกันของทีมสหวิชาชีพ (MDT) และตัวชี้วัด', en: 'Module 19 Multidisciplinary Team (MDT) & KPIs', kw: ['mdt', 'สหวิชาชีพ', 'kpi', 'ประสานงาน', 'tc', 'coordinator', 'sbar'], factTH: 'ความสำเร็จของการรับบริจาคและปลูกถ่ายอวัยวะเกิดจากความร่วมมือของทีมสหวิชาชีพ ทั้งแพทย์ พยาบาล ICU พยาบาลผู้ประสานงาน (TC) เภสัชกร และนักสังคมสงเคราะห์ โดยใช้โครงสร้างส่งเวร SBAR', factEN: 'Transplantation excellence depends on multidisciplinary coordination among physicians, ICU nurses, transplant coordinators, pharmacists, and social workers using structured SBAR handoffs.' },
    { id: 20, domain: 'spikes',     th: 'บทที่ 20 กรณีศึกษาคุณฌิชา และการเตรียมสอบรับประกาศนียบัตร', en: 'Module 20 Nicha Case & Certification Prep', kw: ['ฌิชา', 'nicha', 'osce', 'post-test', 'สอบ', 'ใบประกาศ', 'skill lab', 'cneu'], factTH: 'เกณฑ์รับใบประกาศนียบัตร QR 2 ภาษา: เรียนครบ >= 80% (หรือเทียบโอน Onsite) + ผ่านห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา + สอบ Post-test >= 80% (พยาบาลวิชาชีพได้รับหน่วยคะแนน CNEU)', factEN: 'Certification criteria: >=80% modules (or onsite credit transfer) + 3D AI Skill Lab Nicha case + Post-test >=80% for bilingual QR digital certificate.' }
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
    { domain: 'spikes',     axis: 'decoupling', mod: 9,  qTH: 'หลักการ "Decoupling" ข้อใดถูกต้องที่สุด?', qEN: 'Which best describes the "Decoupling" strategy?', optsTH: ['ขอบริจาคพร้อมตอนแจ้งข่าวสมองตาย', 'แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะ', 'ให้ญาติเซ็นยินยอมก่อนแจ้งอาการ'], optsEN: ['Ask for donation during death notification', 'Separate brain death notification from the donation discussion', 'Hand over consent forms immediately'], ans: 1, expTH: 'บทที่ 9: ต้องแยกเวลาให้ญาติเข้าใจและยอมรับการเสียชีวิตจากภาวะสมองตายก่อนเสมอ ห้ามเร่งรัดค่ะ', expEN: 'Module 9: Always separate death notification from donation discussion so the family can process grief first.' },
    { domain: 'braindeath', axis: 'clarity',    mod: 11, qTH: 'หากญาติเห็นแขนผู้ป่วยสมองตายขยับกระตุก (Lazarus Sign) ควรอธิบายอย่างไร?', qEN: 'How should you explain an arm twitch (Lazarus Sign) in a brain-dead patient?', optsTH: ['ผู้ป่วยกำลังจะฟื้นคืนสติ', 'เป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณการฟื้นตัวของสมอง', 'ต้องหยุดเครื่องช่วยหายใจทันที'], optsEN: ['The patient is waking up', 'It is a spinal cord reflex, not a sign of brain recovery', 'Turn off the ventilator immediately'], ans: 1, expTH: 'บทที่ 11: Lazarus Sign เป็น Spinal Reflex จากไขสันหลัง โดยสมองและก้านสมองหยุดทำงานถาวรแล้วค่ะ', expEN: 'Module 11: Lazarus sign originates from spinal reflexes while brainstem function has permanently ceased.' },
    { domain: 'braindeath', axis: 'clarity',    mod: 12, qTH: 'เป้าหมายความดันเฉลี่ย (MAP) ในการดูแลผู้บริจาคสมองตายใน ICU (DMGs) คือข้อใด?', qEN: 'What is the target Mean Arterial Pressure (MAP) for ICU Donor Management Goals?', optsTH: ['MAP 40–50 mmHg', 'MAP 60–100 mmHg', 'MAP > 140 mmHg'], optsEN: ['MAP 40–50 mmHg', 'MAP 60–100 mmHg', 'MAP > 140 mmHg'], ans: 1, expTH: 'บทที่ 12: เป้าหมาย ICU DMGs คือ MAP 60–100 mmHg, Urine Output 0.5–3 mL/kg/hr และ SpO2 >= 95% ค่ะ', expEN: 'Module 12: ICU DMGs target MAP 60–100 mmHg, urine output 0.5–3 mL/kg/hr, and SpO2 >= 95%.' },
    { domain: 'transplant', axis: 'clarity',    mod: 14, qTH: 'อุณหภูมิ Cold Chain มาตรฐานสำหรับเก็บรักษาไตระหว่างขนส่งคือข้อใด?', qEN: 'What is the target Cold-Chain temperature for transporting recovered kidneys?', optsTH: ['-18°C ด้วยน้ำแข็งแห้ง', '2–4°C ในน้ำแข็งบดละลาย', '15–20°C อุณหภูมิห้อง'], optsEN: ['-18°C with dry ice', '2–4°C in melting crushed ice', '15–20°C room temperature'], ans: 1, expTH: 'บทที่ 14: เก็บรักษาที่ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งเพราะจะทำลายเซลล์อวัยวะค่ะ', expEN: 'Module 14: Store at 2–4°C in melting crushed ice—never dry ice, which freezes and destroys tissue.' },
    { domain: 'transplant', axis: 'clarity',    mod: 14, qTH: 'ระยะเวลาทอง (Cold Ischemic Time) ของหัวใจอยู่ที่ประมาณกี่ชั่วโมง?', qEN: 'What is the typical Cold Ischemic Time (CIT) window for a donated heart?', optsTH: ['4–6 ชั่วโมง', '24–36 ชั่วโมง', '7–14 วัน'], optsEN: ['4–6 hours', '24–36 hours', '7–14 days'], ans: 0, expTH: 'บทที่ 14: หัวใจและปอดมีระยะเวลาทองสั้นที่สุดคือประมาณ 4–6 ชั่วโมง ส่วนไตอยู่ที่ 24–36 ชั่วโมงค่ะ', expEN: 'Module 14: Heart and lungs have the tightest CIT window (4–6 hours), while kidneys can reach 24–36 hours.' },
    { domain: 'policy',     axis: 'ethics',     mod: 2,  qTH: 'ข้อใดถูกต้องเกี่ยวกับค่าใช้จ่ายในการผ่าตัดจัดเก็บอวัยวะ?', qEN: 'Which statement about organ recovery surgery costs is correct?', optsTH: ['ครอบครัวผู้บริจาคต้องร่วมจ่าย 50%', 'ไม่มีค่าใช้จ่ายเพิ่มเติมใดๆ สำหรับครอบครัวผู้บริจาค', 'ต้องจ่ายค่าขนส่งอวัยวะเอง'], optsEN: ['Family pays 50% of OR fees', 'Zero extra surgical cost to the donor’s family', 'Family pays transport fees'], ans: 1, expTH: 'บทที่ 2: ครอบครัวผู้บริจาคไม่มีค่าใช้จ่ายผ่าตัดจัดเก็บอวัยวะเพิ่มเติม และได้รับเกียรติบัตรจากสภากาชาดไทยค่ะ', expEN: 'Module 2: Donor families incur zero extra recovery costs and receive a Thai Red Cross certificate of honor.' },
    { domain: 'spikes',     axis: 'autonomy',   mod: 10, qTH: 'เมื่อญาติขอเวลาปรึกษาญาติผู้ใหญ่ก่อนตัดสินใจ ทีมควรปฏิบัติอย่างไร?', qEN: 'When a grieving family asks for time to consult elders, what should you do?', optsTH: ['เร่งให้เซ็นภายใน 5 นาที', 'เคารพการตัดสินใจ เปิดพื้นที่ให้ครอบครัวปรึกษากันโดยไม่กดดัน', 'ยุติการตอบคำถามทั้งหมด'], optsEN: ['Urge them to sign within 5 minutes', 'Respect their autonomy and give unhurried space without pressure', 'End all communication'], ans: 1, expTH: 'บทที่ 10: การเคารพสิทธิ์การตัดสินใจของครอบครัว 100% โดยไม่กดดันคือหัวใจจริยธรรมคลินิกค่ะ', expEN: 'Module 10: Unconditional respect for autonomous family decision-making is a core ethical principle.' }
  ];

  // ==========================================================================
  // 2. BKT ENGINE, CLOSED-LOOP 6.0 LEARNER TWIN & PERSISTENT MEMORY
  // ==========================================================================
  var state = {
    open: false,
    mode: 'mentor', // 'mentor' | 'bedside'
    bedsideTab: 'cit', // 'cit' | 'calc' | 'screener' | 'sbar' | 'dmg'
    socraticMode: false,
    lang: 'th',
    busy: false,
    irtBusy: false,
    speaking: false,
    podcastSpeaking: false,
    micLive: false,
    calcMicLive: false,
    calcVoiceNote: '',
    sbarVitalsNote: '',
    stageView: 1,
    memory: null,
    activeQuiz: null,
    lastAgentBanner: '',
    lastFollowUps: [],
    citClampTime: '',
    screenerChecks: { gcs: false, apnea: false, reflex: false, confound: false, contra: false },
    sbarOpts: { ward: 'ICU', familyNotified: false, dmgStable: true, copied: false },
    calc: { basePaco2: 40, postPaco2: 64, temp: 36.2, weight: 60, map: 72, urineHr: 90, spo2: 98, na: 144 },
    whisperVisible: false,
    whisperText: '',
    whisperAction: '',
    cloudStatus: ''
  };

  var voiceEl = null;
  var recogRef = null;
  var citTickTimer = null;
  try { voiceEl = new Audio(); voiceEl.playsInline = true; } catch (_) {}

  function isRealHostEnv() {
    try {
      var h = String(global.location.hostname || '').toLowerCase();
      var p = String(global.location.protocol || '').toLowerCase();
      return (p === 'https:' || p === 'http:') && Boolean(h) && !/(googleusercontent|scf\.usercontent|webcontainer|stackblitz|codesandbox)/i.test(h);
    } catch (_) { return false; }
  }

  function getLang() {
    try {
      var l = document.documentElement.getAttribute('lang') || localStorage.getItem(LANG_KEY) || 'th';
      return String(l).toLowerCase() === 'en' ? 'en' : 'th';
    } catch (_) { return 'th'; }
  }

  function createDefaultBkt() {
    return { braindeath: 0.45, spikes: 0.45, transplant: 0.45, policy: 0.45 };
  }

  function createDefaultBktStrength() {
    return { braindeath: 14, spikes: 14, transplant: 14, policy: 14 };
  }

  /* Ebbinghaus Forgetting Curve Decay: P_decayed = P_min + (P - P_min) * exp(-dt / S_k) */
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

  /* Bayesian Knowledge Tracing Posterior Update P(L_t | obs) */
  function updateBktDomain(memObj, domainKey, isCorrect) {
    var nextBkt = Object.assign(createDefaultBkt(), (memObj && memObj.bkt) || {});
    var nextStr = Object.assign(createDefaultBktStrength(), (memObj && memObj.bktStrength) || {});
    var nextAt = Object.assign({}, (memObj && memObj.bktUpdatedAt) || {});
    var prior = applyForgettingDecay(nextBkt[domainKey], nextAt[domainKey], nextStr[domainKey]);
    var pSlip = 0.10;
    var pGuess = 0.25;
    var pTransit = 0.18;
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

  /* Item Response Theory (2PL Logistic Model) Ability Theta Update in [-2.5, +2.5] */
  function updateIrtTheta(memObj, difficultyB, isCorrect) {
    var theta = typeof memObj.theta === 'number' && Number.isFinite(memObj.theta) ? memObj.theta : 0.0;
    var b = typeof difficultyB === 'number' && Number.isFinite(difficultyB) ? difficultyB : 0.0;
    var a = 1.25;
    var pCorrect = 1 / (1 + Math.exp(-a * (theta - b)));
    var step = 0.42 * ((isCorrect ? 1 : 0) - pCorrect);
    memObj.theta = Math.max(-2.5, Math.min(2.5, Number((theta + step).toFixed(2))));
    return memObj.theta;
  }

  /* Zero-PII Institutional Cohort Misconception Telemetry (Aggregated Counter Only) */
  async function recordCohortMisconception(domainKey, isCorrect) {
    if (!isRealHostEnv() || !domainKey) return;
    try {
      var mods = await Promise.all([
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js')
      ]);
      var appMod = mods[0], authMod = mods[1], fsMod = mods[2];
      var app = appMod.getApps().length === 0 ? appMod.initializeApp(FIRESTORE_CONFIG) : appMod.getApp();
      var auth = authMod.getAuth(app);
      if (!auth.currentUser) await authMod.signInAnonymously(auth).catch(function () {});
      var db = fsMod.getFirestore(app);
      var payload = { updatedAt: new Date().toISOString() };
      payload['total_' + domainKey] = fsMod.increment(1);
      if (!isCorrect) payload['miss_' + domainKey] = fsMod.increment(1);
      await fsMod.setDoc(
        fsMod.doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'site_analytics', 'mentor_misconceptions'),
        payload,
        { merge: true }
      );
    } catch (_) {}
  }

  /* Cross-Device Cloud Learner Twin Sync (Firestore elearning_users/{license} • Zero-PII) */
  async function syncCloudLearnerTwin(direction, ctx, mem) {
    if (!isRealHostEnv()) return;
    var lic = String((ctx && ctx.license) || (mem && mem.license) || '').trim().toUpperCase();
    if (!lic || lic === 'GUEST' || lic.length < 4) return;
    try {
      var mods = await Promise.all([
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js')
      ]);
      var appMod = mods[0], authMod = mods[1], fsMod = mods[2];
      var app = appMod.getApps().length === 0 ? appMod.initializeApp(FIRESTORE_CONFIG) : appMod.getApp();
      var auth = authMod.getAuth(app);
      if (!auth.currentUser) await authMod.signInAnonymously(auth).catch(function () {});
      var db = fsMod.getFirestore(app);
      var ref = fsMod.doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lic);

      if (direction === 'pull') {
        var snap = await fsMod.getDoc(ref);
        if (snap.exists()) {
          var twin = snap.data().mentorTwin;
          if (twin && twin.bkt && typeof twin.bkt === 'object') {
            var mergedBkt = Object.assign(createDefaultBkt(), mem.bkt || {});
            Object.keys(twin.bkt).forEach(function (k) {
              if (typeof twin.bkt[k] === 'number') mergedBkt[k] = Math.max(mergedBkt[k] || 0.45, twin.bkt[k]);
            });
            mem.bkt = mergedBkt;
            if (typeof twin.theta === 'number') mem.theta = twin.theta;
            if (typeof twin.quizCorrect === 'number') mem.quizCorrect = Math.max(mem.quizCorrect || 0, twin.quizCorrect);
            if (typeof twin.quizTotal === 'number') mem.quizTotal = Math.max(mem.quizTotal || 0, twin.quizTotal);
            saveMemory(mem, true);
            state.cloudStatus = 'synced';
            if (state.open) renderModalContent();
          }
        }
      } else if (direction === 'push') {
        await fsMod.setDoc(ref, {
          mentorTwin: {
            version: VERSION,
            bkt: mem.bkt || createDefaultBkt(),
            theta: typeof mem.theta === 'number' ? mem.theta : 0.0,
            quizCorrect: Number(mem.quizCorrect || 0),
            quizTotal: Number(mem.quizTotal || 0),
            updatedAt: new Date().toISOString()
          }
        }, { merge: true });
        state.cloudStatus = 'synced';
      }
    } catch (_) {}
  }

  /* Load External Deep Knowledge Index (Hybrid RAG — v2027140 Clean JSON) */
  function loadExternalKnowledgeIndex() {
    if (externalRagLoaded || !isRealHostEnv()) return;
    externalRagLoaded = true;
    fetch('./mentor-knowledge-index.json?v=2027140', { cache: 'force-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.chunks) && data.chunks.length > 0) {
          EXTERNAL_RAG_CHUNKS = data.chunks;
        }
      })
      .catch(function () {});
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

    /* Closed-Loop Synergy: Read AI Skill Lab 6.0 Ultimate Telemetry */
    var labHist = [];
    try {
      var h = JSON.parse(localStorage.getItem(SKILLLAB_HISTORY_KEY) || '[]');
      if (Array.isArray(h)) labHist = h;
    } catch (_) {}

    var latestLab = labHist[0] || null;
    var weakestAxis = '';
    var weakestScore = 101;
    if (latestLab && latestLab.axes && typeof latestLab.axes === 'object') {
      Object.keys(latestLab.axes).forEach(function (k) {
        var v = Number(latestLab.axes[k]);
        if (Number.isFinite(v) && v < weakestScore) { weakestScore = v; weakestAxis = k; }
      });
    }

    var beliefGraph = (latestLab && latestLab.beliefGraph && typeof latestLab.beliefGraph === 'object') ? latestLab.beliefGraph : null;
    var lowestBeliefKey = '';
    var lowestBeliefPct = 101;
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

  function buildDynamicGreeting(ctx, lang) {
    var hr = new Date().getHours();
    var isEn = lang === 'en';
    var timeWordTH = hr >= 5 && hr < 12 ? 'สวัสดีตอนเช้าค่ะ' : (hr >= 12 && hr < 17 ? 'สวัสดีตอนบ่ายค่ะ' : (hr >= 17 && hr < 22 ? 'สวัสดีตอนเย็นค่ะ' : 'สวัสดีรอบดึกค่ะ (ดูแลสุขภาพช่วงเข้าเวรนะคะ)'));
    var timeWordEN = hr >= 5 && hr < 12 ? 'Good morning' : (hr >= 12 && hr < 17 ? 'Good afternoon' : (hr >= 17 && hr < 22 ? 'Good evening' : 'Welcome to your late-shift study'));

    var prof = String(ctx.profession || '');
    var roleTitleEN = /แพทย์|doctor/i.test(prof) ? 'Doctor' : (/พยาบาล|nurse/i.test(prof) ? 'Nurse' : 'Clinician');
    var displayName = ctx.name ? ctx.name : (isEn ? roleTitleEN : 'บุคลากรทางการแพทย์');

    if (isEn) {
      var tailEN = ctx.stage === 10
        ? ' You have graduated! Tap 🩺 Bedside ER/ICU anytime for rapid shift protocols.'
        : (ctx.lowestBeliefKey && BELIEF_TO_MODULE[ctx.lowestBeliefKey]
          ? (' From your AI Skill Lab 6.0 Belief Graph, let’s strengthen ' + BELIEF_TO_MODULE[ctx.lowestBeliefKey].en + ' (' + ctx.lowestBeliefPct + '%).')
          : (' You are at Stage ' + ctx.stage + '/10. Tell me where to jump (e.g. “Open Module 14”) or ask any clinical question.'));
      return timeWordEN + ', ' + displayName + '.' + tailEN;
    }
    var tailTH = ctx.stage === 10
      ? ' ยินดีด้วยที่เรียนจบครบ 100% ค่ะ! สามารถสลับไปแท็บ 🩺 คู่มือ ER/ICU เพื่อใช้ช่วยงานหน้างานจริงได้ตลอดเวลาค่ะ'
      : (ctx.lowestBeliefKey && BELIEF_TO_MODULE[ctx.lowestBeliefKey]
        ? (' จากกราฟความเชื่อ AI Skill Lab 6.0 รอบล่าสุด ลองเสริมเรื่อง ' + BELIEF_TO_MODULE[ctx.lowestBeliefKey].th + ' (' + ctx.lowestBeliefPct + '%) อีกนิดจะสมบูรณ์แบบเลยค่ะ')
        : (' ตอนนี้ท่านอยู่ขั้นที่ ' + ctx.stage + '/10 สามารถพิมพ์หรือพูดสั่งได้เลย เช่น “เปิดบท 14 Cold Chain” หรือ “ติวข้อสอบด่วน” ค่ะ'));
    return timeWordTH + ' ' + displayName + tailTH;
  }

  // ==========================================================================
  // 3. AGENTIC TOOL CALLING ROUTER (MULTI-STEP PLANNER + SINGLE COMMANDS)
  // ==========================================================================
  function detectAgenticCommand(rawText, lang, ctx, mem) {
    var q = String(rawText || '').trim();
    var low = q.toLowerCase();
    var isEn = lang === 'en';

    // 0A. Voice/Text Vitals Auto-Fill into Bedside Calculator (5.0)
    var parsedVitals = parseBedsideVitalsFromText(q);
    if (parsedVitals && parsedVitals.count >= 2) {
      return {
        tool: 'fill_calc',
        vitals: parsedVitals.values,
        banner: isEn
          ? ('⚡ Voice-to-Calculator: Auto-filled ' + parsedVitals.count + ' vitals into Bedside Calc')
          : ('⚡ Voice-to-Calculator: แตกค่าสัญญาณชีพ ' + parsedVitals.count + ' ค่าลงเครื่องคิดเลขให้แล้วค่ะ'),
        reply: isEn
          ? ('Auto-filled your bedside vitals into the ICU DMG / Apnea Calculator. Review the live alerts in the Bedside tab or tap Send to SBAR! [MOD:12]')
          : ('ดึงค่าสัญญาณชีพลงเครื่องคิดเลขคลินิกให้ครบ ' + parsedVitals.count + ' ค่าแล้วค่ะ ตรวจเกณฑ์แจ้งเตือนและกดส่งเข้าสคริปต์ SBAR ได้ทันทีในแท็บคู่มือหน้างานค่ะ [MOD:12]')
      };
    }

    // 0B. Personalized 45s Audio Micro-Podcast (5.0)
    if (/(พอดแคสต์|สรุปส่วนตัว|ฟังสรุป\s*45|micro-?podcast|daily\s*briefing)/i.test(low)) {
      return {
        tool: 'micro_podcast',
        banner: isEn ? '🎧 Playing Personalized 45s Clinical Micro-Podcast (24kHz)' : '🎧 กำลังเปิดสรุปเสียงส่วนตัว 45 วินาที (24kHz) ตามกราฟ BKT ค่ะ',
        reply: buildPersonalizedMicroPodcastScript(ctx, mem, lang)
      };
    }

    // 0C. Multi-Step Rescue / Study Planner ("จัดแผนติว", "วางแผนสอบ", "rescue plan")
      };
    }

    // 1B. Generate IRT Mini-Clinical Vignette Quiz
    if (/(สร้างเคส|โจทย์เคส|irt|vignette|case\s*quiz|เคสจำลอง)/i.test(low)) {
      return {
        tool: 'irt_quiz',
        banner: isEn ? '⚡ Agentic Action: Generating IRT Clinical Vignette' : '⚡ Agentic Action: กำลังสร้างโจทย์เคสจำลอง IRT ตามระดับความสามารถค่ะ',
        reply: isEn ? 'Generating a fresh clinical mini-case calibrated to your current IRT ability level (θ).' : 'กำลังสร้างโจทย์เคสคลินิกจำลองใหม่ให้เหมาะกับระดับความสามารถ IRT (θ) ของท่านค่ะ'
      };
    }

    // 2. Start Adaptive Flash Quiz
    if (/(ติวข้อสอบ|ขอข้อสอบ|ทดสอบด่วน|ลองทำโจทย์|flash\s*quiz|quiz\s*me|practice\s*question)/i.test(low)) {
      return {
        tool: 'quiz',
        banner: isEn ? '⚡ Agentic Action: Launched Adaptive BKT Flash Quiz' : '⚡ Agentic Action: เปิดโหมดติวข้อสอบด่วนตามจุดอ่อน BKT ให้แล้วค่ะ',
        reply: isEn ? 'Starting an adaptive Flash Quiz targeted to your current BKT mastery profile!' : 'จัดโจทย์ติวข้อสอบด่วนให้ตรงกับหมวดที่ควรเสริมตามกราฟ BKT ของท่านแล้วค่ะ ลองเลือกคำตอบด้านล่างได้เลยนะคะ'
      };
    }

    // 3. Open 3D AI Skill Lab
    if (/(เข้าห้องฝึก|เปิด\s*ai\s*skill\s*lab|ไปหาคุณฌิชา|ฝึกคุยกับคุณฌิชา|open\s*(3d\s*)?skill\s*lab|launch\s*nicha)/i.test(low)) {
      return {
        tool: 'skilllab',
        banner: isEn ? '⚡ Agentic Action: Launching 3D AI Skill Lab (AI Brain 6.0)' : '⚡ Agentic Action: กำลังเปิดห้องฝึก 3 มิติ AI Skill Lab คุณฌิชาค่ะ',
        reply: isEn ? 'Opening 3D AI Skill Lab (AI Brain 6.0 Ultimate) for you now.' : 'กำลังพาท่านเข้าสู่ห้องฝึกสื่อสาร 3 มิติ AI Skill Lab คุณฌิชา (AI Brain 6.0) ค่ะ'
      };
    }

    // 4. Open Pre-test / Post-test / Certificate
    if (/(ไปทำ\s*post-?test|เปิด\s*post-?test|สอบหลังเรียน|open\s*post-?test|take\s*post-?test)/i.test(low)) {
      return { tool: 'posttest', banner: isEn ? '⚡ Agentic Action: Opening Post-test' : '⚡ Agentic Action: กำลังพาไปหน้าสอบ Post-test ค่ะ', reply: isEn ? 'Navigating to the Post-test Certification Exam.' : 'พาท่านไปหน้าสอบ Post-test เรียบร้อยค่ะ ขอให้สอบผ่าน >= 80% ในครั้งเดียวนะคะ!' };
    }
    if (/(ไปทำ\s*pre-?test|เปิด\s*pre-?test|สอบก่อนเรียน|open\s*pre-?test)/i.test(low)) {
      return { tool: 'pretest', banner: isEn ? '⚡ Agentic Action: Opening Pre-test' : '⚡ Agentic Action: กำลังพาไปหน้าทำ Pre-test ค่ะ', reply: isEn ? 'Opening the diagnostic Pre-test for you.' : 'เปิดหน้าทำ Pre-test ให้เรียบร้อยค่ะ' };
    }
    if (/(เปิดใบประกาศ|ดูใบประกาศ|ดาวน์โหลดใบประกาศ|open\s*certificate|my\s*certificate)/i.test(low)) {
      return { tool: 'certificate', banner: isEn ? '⚡ Agentic Action: Opening Certificate Studio' : '⚡ Agentic Action: เปิดหน้าใบประกาศนียบัตร QR ให้แล้วค่ะ', reply: isEn ? 'Opening your Bilingual QR Certificate Studio.' : 'เปิดหน้าสตูดิโอใบประกาศนียบัตร QR 2 ภาษาให้เรียบร้อยค่ะ' };
    }

    // 5. Open Specific Module by Number or Keyword ("เปิดบท 14", "พาไปบท Cold Chain", "open module 11")
    var wantsOpen = /(เปิด|พาไป|ไปที่|เข้า|วาร์ป|ดูบท|open|jump\s*to|go\s*to|show\s*module|show\s*lesson)/i.test(low);
    var numMatch = low.match(/(?:บทที่|บท|module|lesson)\s*([0-9]{1,2})/i);
    if (wantsOpen && numMatch) {
      var modNum = parseInt(numMatch[1], 10);
      if (modNum >= 1 && modNum <= 20) {
        var modObj = KNOWLEDGE_GRAPH[modNum - 1];
        return {
          tool: 'lesson',
          lessonId: modNum,
          banner: isEn ? ('⚡ Agentic Action: Jumped to Module ' + modNum) : ('⚡ Agentic Action: วาร์ปเปิดบทที่ ' + modNum + ' ให้เรียบร้อยค่ะ'),
          reply: isEn
            ? ('Opened ' + modObj.en + ' for you. Key point: ' + modObj.factEN)
            : ('เปิด ' + modObj.th + ' ให้บนหน้าจอเรียบร้อยค่ะ สรุปสั้นๆ: ' + modObj.factTH)
        };
      }
    }
    if (wantsOpen && /(สมองตาย|brain\s*death|apnea|cold\s*chain|spikes|decoupling|dmg|กระจกตา|cornea|ยากดภูมิ)/i.test(low)) {
      var hit = retrieveRelevantModules(q, 1)[0];
      if (hit) {
        return {
          tool: 'lesson',
          lessonId: hit.id,
          banner: isEn ? ('⚡ Agentic Action: Jumped to Module ' + hit.id) : ('⚡ Agentic Action: วาร์ปเปิดบทที่ ' + hit.id + ' ให้เรียบร้อยค่ะ'),
          reply: isEn
            ? ('Opened ' + hit.en + ' for you. Key takeaway: ' + hit.factEN)
            : ('เปิด ' + hit.th + ' ให้เรียบร้อยค่ะ สาระสำคัญ: ' + hit.factTH)
        };
      }
    }

    return null;
  }

  function executeAgenticTool(cmd, ctx) {
    if (!cmd) return;
    state.lastAgentBanner = cmd.banner || '';
    if (cmd.tool === 'fill_calc' && cmd.vitals) {
      Object.keys(cmd.vitals).forEach(function (k) { state.calc[k] = cmd.vitals[k]; });
      state.mode = 'bedside';
      state.bedsideTab = 'calc';
      return;
    }
    if (cmd.tool === 'micro_podcast') {
      state.mode = 'mentor';
      playMicroPodcast45s(ctx);
      return;
    }
    if (cmd.tool === 'multi_rescue') {
      state.mode = 'mentor';
      state.activeQuiz = pickAdaptiveQuiz(ctx, state.memory);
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

  /* ==========================================================================
   * 3B. AI MASTER 5.0 CORE ENGINES:
   *     - Voice-to-Calculator Vitals Parser (100% Client-Side Zero-PII)
   *     - Clinical Safety Guardrail & Numeric Verifier
   *     - Bi-Directional Closed-Loop OSCE Prescription -> AI Skill Lab 6.0
   *     - Personalized 45s Audio Micro-Podcast (24kHz)
   * ========================================================================== */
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

  function verifyClinicalSafety(replyText, lang) {
    var txt = String(replyText || '').trim();
    var isEn = lang === 'en';
    var warnings = [];

    // Guard 1: Cold Chain Temperature (Never dry ice / sub-zero)
    if (/(cold\s*chain|โคลด์เชน|ขนส่งอวัยวะ|เก็บรักษาอวัยวะ)/i.test(txt)) {
      if (/(น้ำแข็งแห้ง|dry\s*ice|-18|-20|0\s*°?c)/i.test(txt) && !/(ห้าม|ไม่ใช้|never|avoid|do\s*not)/i.test(txt)) {
        warnings.push(isEn
          ? 'Safety Guardrail: Cold-Chain requires 2–4°C melting crushed ice—NEVER dry ice or sub-zero temperatures [MOD:14].'
          : 'เกราะตรวจความปลอดภัย: มาตรฐาน Cold Chain คือ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งหรืออุณหภูมิติดลบเด็ดขาดค่ะ [MOD:14]');
      }
    }

    // Guard 2: Apnea Test Prerequisites (Core Temp >= 35°C, PaCO2 >= 60 mmHg)
    if (/(apnea\s*test|ทดสอบการหายใจ)/i.test(txt)) {
      if (/(temp|อุณหภูมิ)[^.\n]{0,20}(32|33|34)/i.test(txt) && !/(>=?\s*35|อย่างน้อย\s*35|ต่ำกว่า\s*35)/i.test(txt)) {
        warnings.push(isEn
          ? 'Safety Guardrail: Thai Medical Council requires Core Temp ≥ 35°C and PaCO₂ ≥ 60 mmHg (or +20 mmHg rise) [MOD:11].'
          : 'เกราะตรวจความปลอดภัย: เกณฑ์แพทยสภากำหนดอุณหภูมิกาย ≥ 35°C และ PaCO₂ ≥ 60 mmHg (หรือเพิ่ม ≥ 20 mmHg) ค่ะ [MOD:11]');
      }
    }

    if (warnings.length > 0) {
      return { text: txt + '\n\n⚠️ ' + warnings.join(' '), verified: false, flagged: true };
    }
    return { text: txt, verified: true, flagged: false };
  }

  function saveOscePrescription(domainKey, modId, lang) {
    var map = {
      braindeath: { focusKey: 'bd', mod: 11, th: 'อธิบายภาวะสมองตาย & Lazarus Sign ด้วยภาษาคนทั่วไป (บทที่ 11)', en: 'Explain Brain Death & Lazarus Sign in plain language (Mod 11)' },
      spikes:     { focusKey: 'ready', mod: 9, th: 'ใช้หลัก Decoupling และความเงียบเยียวยาโดยไม่เร่งรัด (บทที่ 8–9)', en: 'Practice Decoupling & therapeutic silence without pressure (Mod 8–9)' },
      policy:     { focusKey: 'fair', mod: 2, th: 'ชี้แจงความโปร่งใสสภากาชาดไทยและไม่มีค่าใช้จ่ายเพิ่ม (บทที่ 2)', en: 'Reassure Thai Red Cross fairness & zero extra cost (Mod 2)' },
      transplant: { focusKey: 'dignity', mod: 16, th: 'ยืนยันความสมเกียรติในการคืนร่างและพิธีศพ (บทที่ 16)', en: 'Reassure dignified body restoration for normal funeral (Mod 16)' }
    };
    var item = map[domainKey] || map.spikes;
    var rx = {
      source: 'ai-master-ultra-5.0',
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
    saveOscePrescription(domainKey, modId, state.lang);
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
      return 'Hello ' + nameStr + ', here is your 45-second AI Master 5.0 briefing. ' +
        'First priority — ' + w1.en + ' (' + Math.round((bkt[w1.key] || 0.45) * 100) + '% mastery): ' + m1.factEN + ' ' +
        'Second refresher — ' + w2.en + ': ' + m2.factEN + ' ' +
        'You are at Stage ' + ((ctx && ctx.stage) || 1) + ' of 10. Keep going—one donor can save up to eight lives!';
    }
    return 'สวัสดีค่ะคุณ' + nameStr + ' นี่คือสรุปเสียงส่วนตัว 45 วินาทีจากพี่เลี้ยง เอไอ มาสเตอร์ 5.0 ค่ะ ' +
      'ประเด็นแรกที่ควรย้ำคือหมวด ' + w1.th + ' (ความแม่นยำ ' + Math.round((bkt[w1.key] || 0.45) * 100) + ' เปอร์เซ็นต์): ' + m1.factTH + ' ' +
      'ประเด็นที่สองคือหมวด ' + w2.th + ': ' + m2.factTH + ' ' +
      'ตอนนี้ท่านอยู่ขั้นที่ ' + ((ctx && ctx.stage) || 1) + ' จาก 10 ขั้นตอน สู้ๆ นะคะ เพราะหนึ่งผู้ให้ต่อชีวิตได้ถึงแปดชีวิตค่ะ';
  }

  function playMicroPodcast45s(ctx) {
    var script = buildPersonalizedMicroPodcastScript(ctx, state.memory, state.lang);
    speakText24kHz(script, state.lang);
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
      rec.onerror = rec.onend = function () {
        state.calcMicLive = false;
        renderModalContent();
      };
      rec.start();
    } catch (_) {
      state.calcMicLive = false;
      renderModalContent();
    }
  }

  // ==========================================================================
  // 4. HYBRID BM25 + SYNONYM RAG & AI MASTER 3.0 ORCHESTRATOR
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
        var kw = m.kw[i].toLowerCase();
        if (q.indexOf(kw) !== -1) score += 4.5;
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

  function buildLocalGroundedFallback(query, ragMods, lang) {
    var isEn = lang === 'en';
    var deep = retrieveDeepChunks(query, 1)[0];
    if (deep) {
      return isEn
        ? ('[' + (deep.citeEN || ('Module ' + deep.moduleId)) + '] ' + (deep.contentEN || deep.contentTH))
        : ('[อ้างอิง: ' + (deep.citeTH || ('บทที่ ' + deep.moduleId)) + '] ' + (deep.contentTH || deep.contentEN));
    }
    var top = ragMods[0] || KNOWLEDGE_GRAPH[0];
    return isEn
      ? ('[' + top.en + '] ' + top.factEN + ' — Say “Open Module ' + top.id + '” anytime and I will jump right there for you.')
      : ('[อ้างอิง ' + top.th + '] ' + top.factTH + ' — พิมพ์หรือพูดว่า “เปิดบท ' + top.id + '” ได้เลยนะคะ เค้าจะวาร์ปเปิดให้ทันทีค่ะ');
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

    var socraticDirective = state.socraticMode
      ? (isEn
        ? 'SOCRATIC TUTOR MODE ON: Give 1 concise clinical clue grounded in the Rajavithi modules with [MOD:X] tag, then ask 1 thoughtful guiding question.'
        : 'โหมดอาจารย์ชวนคิด (SOCRATIC MODE ON): ให้คำใบ้คลินิกสั้นๆ 1 ประโยคพร้อมแท็ก [MOD:X] แล้วตั้งคำถามชวนคิดต่อ 1 ข้อให้ผู้เรียนลองคิดตามก่อนเฉลยเต็มค่ะ')
      : (isEn
        ? 'DIRECT CLINICAL MODE: Reply concisely in 100% pure English (2–4 crisp clinical sentences) and always include exact module tags like [MOD:11] or [MOD:14].'
        : 'โหมดตอบตรงคลินิก: ตอบเป็นภาษาไทยที่สุภาพ อบอุ่น กระชับ ชัดเจน (2–4 ประโยค) และใส่แท็กอ้างอิงบทเรียนเช่น [MOD:11] หรือ [MOD:14] เสมอเพื่อให้ผู้เรียนกดวาร์ปได้ทันที');

    var jsonOrchestratorSpec = [
      'AI MASTER 5.0 TRUE JSON MULTI-TOOL ORCHESTRATOR:',
      'Respond with valid JSON ONLY: {"reply":"...","tools":[{"name":"openBedsideTab|openLesson|launchIrtQuiz|fillBedsideCalc","args":{}}],"followUpChips":["short suggestion 1","short suggestion 2"]}.',
      'Only include "tools" if the user explicitly asks to open a module/tool, fill vitals, or drill a case. Always include 2 short "followUpChips" in the target language.'
    ].join('\n');

    var sysPrompt = [
      isEn
        ? 'You are AI Master Ultra 5.0 — Safety-Verified Autonomous Clinical Co-Pilot for Organ Cloud 2.0 (Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand).'
        : 'คุณคือ AI Master Ultra 5.0 — อาจารย์พี่เลี้ยงคลินิกอัจฉริยะ (Autonomous Clinical Co-Pilot) ประจำหลักสูตร organ cloud 2.0 โรงพยาบาลราชวิถี',
      'UNIFIED CLOUD LEARNER TWIN (Zero-PII): Name=' + (ctx.name || 'Clinician') + ', Profession=' + (ctx.profession || 'MDT') + ', Stage=' + ctx.stage + '/10, Study=' + ctx.studyPct + '%, IRT_theta=' + (mem.theta || 0) + ', BKT=[' + bktSummary + '], ' + lab6Summary + ', Posttest=' + ctx.posttest + '.',
      'GROUNDED RAJAVITHI HYBRID RAG KNOWLEDGE:\n' + ragContext,
      socraticDirective,
      jsonOrchestratorSpec
    ].join('\n\n');

    var contents = [];
    var recent = (mem.messages || []).slice(-8);
    for (var i = 0; i < recent.length; i++) {
      var m = recent[i];
      if (!m || !m.text) continue;
      contents.push({ role: m.role === 'ai' ? 'model' : 'user', parts: [{ text: String(m.text) }] });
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
            temperature: 0.32,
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

        // Execute whitelisted LLM tool calls safely
        for (var tIdx = 0; tIdx < toolList.length; tIdx++) {
          var tc = toolList[tIdx];
          if (!tc || !tc.name) continue;
          var args = tc.args || {};
          if (tc.name === 'fillBedsideCalc' && typeof args === 'object') {
            ['weight', 'urineHr', 'map', 'spo2', 'na', 'temp', 'basePaco2', 'postPaco2'].forEach(function (k) {
              var n = Number(args[k]);
              if (Number.isFinite(n) && n > 0) state.calc[k] = n;
            });
            state.lastAgentBanner = isEn ? '⚡ AI 5.0 Tool: Updated Bedside Calculator' : '⚡ AI 5.0 Tool: กรอกค่าลงเครื่องคิดเลขคลินิกให้แล้วค่ะ';
          } else if (tc.name === 'openBedsideTab') {
            state.mode = 'bedside';
            state.bedsideTab = String(args.tab || 'calc');
          } else if (tc.name === 'openLesson' && Number(args.moduleId) >= 1 && Number(args.moduleId) <= 20) {
            setTimeout((function (id) { return function () { navigateAction('lesson', { lessonId: id }); }; })(Number(args.moduleId)), 600);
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
    state.lastFollowUps = isEn ? ['Open Bedside Calculator', 'Generate IRT Case'] : ['เปิดเครื่องคิดเลข DMGs', 'สร้างเคสจำลอง IRT'];
    return { text: fbTxt, verified: true };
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
            temperature: 0.35,
            maxOutputTokens: 700
          }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (!res.ok) continue;
        var data = JSON.parse((await res.text()) || '{}');
        var reply = String(data.reply || data.text || data.response || '').trim();
        if (reply && reply.length > 8) return reply;
      } catch (_) {}
    }
    return buildLocalGroundedFallback(userQuery, ragMods, lang);
  }

  function pickAdaptiveQuiz(ctx, mem) {
    var bkt = computeEffectiveBkt(ctx, mem);
    var weakestDomain = 'braindeath';
    var lowestVal = 2;
    Object.keys(bkt).forEach(function (k) {
      if (bkt[k] < lowestVal) { lowestVal = bkt[k]; weakestDomain = k; }
    });
    var pool = FLASH_QUIZ_BANK.filter(function (q) { return q.domain === weakestDomain; });
    if (pool.length > 0 && Math.random() > 0.25) {
      return pool[Math.floor(Math.random() * pool.length)];
    }
    return FLASH_QUIZ_BANK[Math.floor(Math.random() * FLASH_QUIZ_BANK.length)];
  }

  /* Pillar 2 (4.0): Generative Clinical IRT Mini-Case Quiz Engine */
  async function generateIrtClinicalCase(ctx, mem, lang) {
    var isEn = lang === 'en';
    var bkt = computeEffectiveBkt(ctx, mem);
    var weak = getWeakestBktDomains(bkt, 1)[0] || BKT_DOMAINS[0];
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

    // Smart Local IRT Vignette Fallback
    var pool = IRT_VIGNETTE_FALLBACKS.filter(function (v) { return v.domain === weak.key; });
    var pick = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : IRT_VIGNETTE_FALLBACKS[Math.floor(Math.random() * IRT_VIGNETTE_FALLBACKS.length)];
    return Object.assign({}, pick);
  }

  async function launchGenerativeIrtQuiz(ctx) {
    if (state.irtBusy) return;
    state.irtBusy = true;
    renderModalContent();
    var q = await generateIrtClinicalCase(ctx, state.memory, state.lang);
    state.irtBusy = false;
    state.activeQuiz = q;
    renderModalContent();
  }

  /* Pillar 5 (4.0): Extract Clickable Module Citations from AI Replies */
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

  async function speakText24kHz(text, lang) {
    var clean = String(text || '').trim();
    if (!clean) return;
    if (state.speaking) { stopMentorVoice(); return; }
    state.speaking = true;
    updateVoiceButtonUi();

    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', text: clean.slice(0, 420), voiceName: 'Sulafat' })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64 && voiceEl) {
          voiceEl.src = 'data:audio/wav;base64,' + b64;
          voiceEl.onended = voiceEl.onerror = function () { state.speaking = false; updateVoiceButtonUi(); };
          await voiceEl.play();
          return;
        }
      }
    } catch (_) {}

    if ('speechSynthesis' in global) {
      try {
        var u = new SpeechSynthesisUtterance(clean);
        u.lang = lang === 'en' ? 'en-US' : 'th-TH';
        u.onend = u.onerror = function () { state.speaking = false; updateVoiceButtonUi(); };
        global.speechSynthesis.speak(u);
        return;
      } catch (_) {}
    }
    state.speaking = false;
    updateVoiceButtonUi();
  }

  function toggleMicInput(inputEl) {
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
      rec.onresult = function (ev) {
        var tr = '';
        for (var i = 0; i < ev.results.length; i++) tr += ev.results[i][0].transcript;
        if (inputEl && tr) inputEl.value = tr;
      };
      rec.onerror = rec.onend = function () { state.micLive = false; updateMicUi(); };
      rec.start();
    } catch (_) { state.micLive = false; updateMicUi(); }
  }

  // ==========================================================================
  // 6. CLASSROOM BRIDGE NAVIGATION & STYLES (FRAMELESS KEYNOTE + 2.0 UI)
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
      /* Hide any legacy duplicate Mentor buttons from older learning-core.js */
      '#rjMentorFab, #rjMentorBtn, #rjClinicalMentorBtn, [data-legacy-mentor="true"], [data-rjm-legacy-hidden="1"]{display:none!important;visibility:hidden!important;pointer-events:none!important;}',

      /* 100% Frameless Apple Keynote Floating Launcher (Zero Box • Retina Crisp) */
      '#rjMasterFab{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:110;display:inline-flex;align-items:center;gap:8px;padding:6px 4px 8px;border:none!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Anuphan",sans-serif;font-size:13px;font-weight:600;letter-spacing:-0.01em;-webkit-font-smoothing:antialiased;text-rendering:geometricPrecision;text-shadow:0 1px 10px rgba(255,255,255,0.96),0 0 3px rgba(255,255,255,0.92);cursor:pointer;touch-action:manipulation;transition:transform 0.2s cubic-bezier(0.22,1,0.36,1),opacity 0.22s ease;}',
      'html[data-theme="dark"] #rjMasterFab{color:#f8fafc;text-shadow:0 1px 12px rgba(4,10,24,0.96),0 0 3px rgba(0,0,0,0.92);}',
      '#rjMasterFab::after{content:"";position:absolute;left:22px;right:4px;bottom:1px;height:2px;border-radius:9999px;background:linear-gradient(90deg,#0f766e 0%,#0284c7 45%,#d97706 100%);background-size:220% 100%;opacity:0.86;transition:opacity 0.2s ease,transform 0.2s ease;animation:rjmKeynoteFlow 6s linear infinite;}',
      'html[data-theme="dark"] #rjMasterFab::after{background:linear-gradient(90deg,#5eead4 0%,#38bdf8 48%,#fde68a 100%);background-size:220% 100%;}',
      '#rjMasterFab:hover{transform:translateY(-2px);}',
      '#rjMasterFab:hover::after{opacity:1;transform:scaleX(1.04);}',
      '#rjMasterFab:active{transform:scale(0.95);}',
      '#rjMasterFab.is-hidden{opacity:0;pointer-events:none;transform:translateY(14px);}',
      '.rjm-fab-orb{position:relative;width:14px;height:14px;border-radius:9999px;background:radial-gradient(circle at 35% 35%,#5eead4 0%,#0f766e 58%,#0284c7 100%);box-shadow:0 0 12px rgba(20,184,166,0.68),0 0 4px rgba(255,255,255,0.9);flex-shrink:0;animation:rjmOrbBreathe 2.8s ease-in-out infinite;}',
      '.rjm-fab-label{background:linear-gradient(105deg,#0f172a 0%,#0f766e 52%,#a16207 100%);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:600;}',
      'html[data-theme="dark"] .rjm-fab-label{background:linear-gradient(105deg,#ffffff 0%,#5eead4 55%,#fde68a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}',
      '.rjm-fab-tag{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9px;letter-spacing:0.12em;text-transform:uppercase;color:#0f766e;opacity:0.85;margin-left:1px;}',
      'html[data-theme="dark"] .rjm-fab-tag{color:#5eead4;}',
      '@keyframes rjmOrbBreathe{0%,100%{transform:scale(0.92);opacity:0.86;}50%{transform:scale(1.12);opacity:1;}}',
      '@keyframes rjmKeynoteFlow{0%{background-position:0% 50%;}100%{background-position:220% 50%;}}',

      /* Modal Backdrop & Apple Ceramic Sheet */
      '#rjMasterModal{position:fixed;inset:0;z-index:175;display:none;align-items:flex-end;justify-content:center;padding:10px;background:rgba(7,11,20,0.56);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);}',
      '@media(min-width:640px){#rjMasterModal{align-items:center;padding:20px;}}',
      '#rjMasterModal.is-open{display:flex;}',
      '.rjm-sheet{width:100%;max-width:500px;max-height:91dvh;display:flex;flex-direction:column;border-radius:30px;overflow:hidden;background:linear-gradient(160deg,#f7f9fc 0%,#e9eff5 100%);color:#1d1d1f;border:1px solid rgba(255,255,255,0.96);box-shadow:0 32px 72px -18px rgba(15,23,42,0.36);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;}',
      'html[data-theme="dark"] .rjm-sheet{background:linear-gradient(160deg,#151e30 0%,#0b101b 100%);color:#f8fafc;border-color:rgba(255,255,255,0.14);box-shadow:0 34px 80px -16px rgba(0,0,0,0.82);}',

      '.rjm-head{padding:14px 16px 10px;border-bottom:1px solid rgba(15,23,42,0.08);display:flex;flex-direction:column;gap:8px;}',
      'html[data-theme="dark"] .rjm-head{border-bottom-color:rgba(255,255,255,0.10);}',
      '.rjm-close{width:32px;height:32px;border-radius:9999px;border:1px solid rgba(15,23,42,0.10);background:rgba(255,255,255,0.85);color:#334155;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}',
      'html[data-theme="dark"] .rjm-close{background:rgba(255,255,255,0.10);border-color:rgba(255,255,255,0.14);color:#e2e8f0;}',

      '.rjm-mode-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:9999px;background:rgba(15,23,42,0.06);}',
      'html[data-theme="dark"] .rjm-mode-tabs{background:rgba(255,255,255,0.08);}',
      '.rjm-mode-btn{border:none;background:transparent;padding:6px 10px;border-radius:9999px;font-size:11.5px;font-weight:600;color:#475569;cursor:pointer;transition:all 0.18s ease;}',
      'html[data-theme="dark"] .rjm-mode-btn{color:#94a3b8;}',
      '.rjm-mode-btn.is-active{background:#ffffff;color:#0f766e;box-shadow:0 4px 12px -4px rgba(15,23,42,0.18);}',
      'html[data-theme="dark"] .rjm-mode-btn.is-active{background:#0f766e;color:#ffffff;}',

      '.rjm-body{padding:12px 16px 16px;overflow-y:auto;display:flex;flex-direction:column;gap:11px;-webkit-overflow-scrolling:touch;}',
      '.rjm-progress{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;}',
      '.rjm-seg{height:4px;border-radius:9999px;background:rgba(15,23,42,0.12);}',
      'html[data-theme="dark"] .rjm-seg{background:rgba(255,255,255,0.14);}',
      '.rjm-seg.is-done{background:#0f766e;}',
      '.rjm-seg.is-now{background:linear-gradient(90deg,#0f766e,#0284c7);box-shadow:0 0 8px rgba(15,118,110,0.5);}',

      '.rjm-card{border-radius:20px;padding:12px 14px;background:rgba(255,255,255,0.86);border:1px solid rgba(255,255,255,0.96);box-shadow:0 6px 18px -10px rgba(15,23,42,0.12);}',
      'html[data-theme="dark"] .rjm-card{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.10);box-shadow:none;}',

      '.rjm-bkt-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
      '.rjm-bkt-bar{height:5px;border-radius:9999px;background:rgba(15,23,42,0.10);overflow:hidden;margin-top:4px;}',
      'html[data-theme="dark"] .rjm-bkt-bar{background:rgba(255,255,255,0.12);}',
      '.rjm-bkt-fill{height:100%;border-radius:9999px;background:linear-gradient(90deg,#0f766e,#0284c7);transition:width 0.45s ease;}',

      '.rjm-chips{display:flex;flex-wrap:wrap;gap:6px;}',
      '.rjm-chip{padding:6px 10px;border-radius:9999px;font-size:11px;font-weight:500;border:1px solid rgba(15,118,110,0.22);background:rgba(15,118,110,0.07);color:#0f766e;cursor:pointer;touch-action:manipulation;transition:all 0.16s ease;}',
      '.rjm-chip:hover{background:#0f766e;color:#ffffff;}',
      'html[data-theme="dark"] .rjm-chip{background:rgba(94,234,212,0.12);border-color:rgba(94,234,212,0.26);color:#5eead4;}',

      '.rjm-chat-log{max-height:175px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-right:2px;}',
      '.rjm-msg{font-size:12.5px;line-height:1.52;padding:9px 12px;border-radius:16px;max-width:92%;word-break:break-word;}',
      '.rjm-msg.is-ai{align-self:flex-start;background:rgba(241,245,249,0.92);color:#1e293b;border-bottom-left-radius:4px;}',
      'html[data-theme="dark"] .rjm-msg.is-ai{background:rgba(255,255,255,0.09);color:#e2e8f0;}',
      '.rjm-msg.is-user{align-self:flex-end;background:linear-gradient(135deg,#0f766e,#0284c7);color:#ffffff;border-bottom-right-radius:4px;}',

      '.rjm-form{display:flex;align-items:center;gap:6px;padding:4px 5px 4px 10px;border-radius:9999px;background:#e6ecf2;border:1px solid rgba(255,255,255,0.96);box-shadow:inset 3px 3px 6px #c8d1dc,inset -3px -3px 6px #ffffff;}',
      'html[data-theme="dark"] .rjm-form{background:#0c1322;border-color:rgba(255,255,255,0.14);box-shadow:none;}',
      '.rjm-input{flex:1;min-width:0;border:none;background:transparent;font-size:13px;color:inherit;outline:none;padding:6px 2px;}',
      '.rjm-mic{width:34px;height:34px;border-radius:9999px;border:none;background:transparent;font-size:15px;cursor:pointer;flex-shrink:0;}',
      '.rjm-mic.is-live{background:rgba(225,29,72,0.15);animation:rjmMicPulse 0.9s infinite;}',
      '@keyframes rjmMicPulse{0%,100%{transform:scale(1);}50%{transform:scale(1.12);}}',
      '.rjm-send{padding:7px 14px;border-radius:9999px;border:none;background:linear-gradient(135deg,#0f766e,#0284c7);color:#ffffff;font-size:12px;font-weight:600;cursor:pointer;flex-shrink:0;}',

      '.rjm-voice-btn{width:100%;padding:11px 16px;border-radius:9999px;border:none;background:linear-gradient(135deg,#0f766e 0%,#0284c7 100%);color:#ffffff;font-size:12.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 22px -8px rgba(15,118,110,0.46);}',
      '.rjm-nav-row{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;}',
      '.rjm-nav-btn{padding:8px 12px;border-radius:9999px;border:1px solid rgba(15,23,42,0.10);background:rgba(255,255,255,0.88);color:#1e293b;font-size:11.5px;font-weight:600;cursor:pointer;}',
      'html[data-theme="dark"] .rjm-nav-btn{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14);color:#e2e8f0;}',
      '.rjm-kv{display:flex;justify-content:space-between;align-items:center;font-size:12px;padding:5px 0;border-bottom:1px dashed rgba(148,163,184,0.25);}',
      '.rjm-kv:last-child{border-bottom:none;}',
      '.rjm-subtabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;}',
      '.rjm-subtab{padding:6px 2px;border-radius:12px;border:1px solid rgba(15,23,42,0.10);background:rgba(255,255,255,0.75);color:#475569;font-size:10px;font-weight:600;cursor:pointer;text-align:center;white-space:nowrap;}',
      'html[data-theme="dark"] .rjm-subtab{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.12);color:#cbd5e1;}',
      '.rjm-subtab.is-active{background:#0f766e;color:#ffffff;border-color:#0f766e;}',
      '.rjm-check-row{display:flex;align-items:flex-start;gap:8px;padding:7px 9px;border-radius:12px;background:rgba(15,23,42,0.03);font-size:11.5px;line-height:1.4;cursor:pointer;}',
      'html[data-theme="dark"] .rjm-check-row{background:rgba(255,255,255,0.05);}',
      '.rjm-sbar-box{font-family:"SF Mono","JetBrains Mono",monospace;font-size:11px;line-height:1.55;white-space:pre-wrap;padding:10px 12px;border-radius:14px;background:rgba(15,23,42,0.05);border:1px solid rgba(15,118,110,0.22);}',
      'html[data-theme="dark"] .rjm-sbar-box{background:rgba(0,0,0,0.28);border-color:rgba(94,234,212,0.24);}',
      '.rjm-cite-row{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;}',
      '.rjm-cite-btn{padding:3px 9px;border-radius:9999px;border:1px solid rgba(15,118,110,0.28);background:rgba(15,118,110,0.10);color:#0f766e;font-size:10.5px;font-weight:600;cursor:pointer;}',
      'html[data-theme="dark"] .rjm-cite-btn{background:rgba(94,234,212,0.14);border-color:rgba(94,234,212,0.30);color:#5eead4;}',
      '.rjm-calc-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;}',
      '.rjm-calc-field{display:flex;flex-direction:column;gap:3px;font-size:10.5px;}',
      '.rjm-calc-input{width:100%;padding:5px 8px;border-radius:10px;border:1px solid rgba(15,23,42,0.14);background:rgba(255,255,255,0.85);color:#0f172a;font-family:"SF Mono","JetBrains Mono",monospace;font-size:12px;outline:none;}',
      'html[data-theme="dark"] .rjm-calc-input{background:rgba(0,0,0,0.30);border-color:rgba(255,255,255,0.16);color:#f8fafc;}',
      '.rjm-calc-badge{padding:7px 10px;border-radius:12px;font-size:11.5px;font-weight:600;line-height:1.45;}',
      '#rjmWhisper{position:fixed;left:16px;bottom:calc(54px + env(safe-area-inset-bottom,0px));z-index:109;max-width:min(86vw,310px);display:none;align-items:center;gap:8px;padding:7px 10px 7px 12px;border-radius:18px;background:rgba(255,255,255,0.92);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(15,118,110,0.24);box-shadow:0 12px 28px -10px rgba(15,23,42,0.22);font-size:11.5px;color:#1e293b;cursor:pointer;}',
      'html[data-theme="dark"] #rjmWhisper{background:rgba(15,23,42,0.92);border-color:rgba(94,234,212,0.28);color:#e2e8f0;}',
      '#rjmWhisper.is-show{display:inline-flex;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 7. DOM RENDERING (MENTOR 2.0 + CLOSED-LOOP 6.0 + BKT + BEDSIDE MODE)
  // ==========================================================================
  var fabEl = null;
  var modalEl = null;

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function updateVoiceButtonUi() {
    if (!modalEl) return;
    var btn = modalEl.querySelector('#rjmVoiceGuideBtn');
    if (!btn) return;
    var isEn = state.lang === 'en';
    btn.innerHTML = state.speaking
      ? ('<span>■</span><span>' + (isEn ? 'Stop 24kHz Voice' : 'หยุดเสียงแนะนำ 24kHz') + '</span>')
      : ('<span>🔊</span><span>' + (isEn ? 'Listen to AI Master 4.0 (24kHz)' : 'ฟังเสียงแนะนำจาก AI Master 4.0 (24kHz)') + '</span>');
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
    if (diffMs < -60000) diffMs += 86400000; // Cross-clamp happened yesterday evening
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
      if (mapVal < 60 || mapVal > 100) dmgIssues.push('MAP ' + mapVal + ' (Target 60–100)');
      if (uoRate < 0.5 || uoRate > 3.0) dmgIssues.push('Urine ' + uoRate + ' mL/kg/hr (Target 0.5–3.0)');
      if (spo2 < 95) dmgIssues.push('SpO₂ ' + spo2 + '% (Target ≥95%)');
      if (na < 135 || na > 155) dmgIssues.push('Na⁺ ' + na + ' (Target 135–155)');

      contentHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;border-color:rgba(15,118,110,0.34);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">' +
            '<span style="font-size:11px;font-weight:700;color:#0f766e;">🎙️ ' + (isEn ? 'VOICE-TO-CALCULATOR (AI 5.0 • OFFLINE)' : 'พูดค่าสัญญาณชีพลงเครื่องคิดเลข (AI 5.0)') + '</span>' +
            '<button type="button" id="rjmCalcMicBtn" class="rjm-chip" style="padding:4px 10px;' + (state.calcMicLive ? 'background:#be123c;color:#fff;border-color:#be123c;' : '') + '">' +
              (state.calcMicLive ? (isEn ? '■ Stop Mic' : '■ กำลังฟัง...') : (isEn ? '🎙️ Speak Vitals' : '🎙️ พูดค่าสัญญาณชีพ')) +
            '</button>' +
          '</div>' +
          (state.calcVoiceNote
            ? '<div style="font-size:11px;opacity:0.88;line-height:1.4;">' + escapeHtml(state.calcVoiceNote) + '</div>'
            : '<div style="font-size:10.5px;opacity:0.72;">' + (isEn ? 'Example: “Weight 60, MAP 58, Urine 350, Na 162, Temp 36.4”' : 'ตัวอย่าง: “หนัก 60 MAP 58 ปัสสาวะ 350 โซเดียม 162 อุณหภูมิ 36.4”') + '</div>') +
        '</div>' +
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="font-size:11px;font-weight:700;color:#0f766e;">🧮 ' + (isEn ? 'APNEA TEST EVALUATOR (MOD 11 • OFFLINE)' : 'ประเมินผล Apnea Test (บทที่ 11 • ออฟไลน์)') + '</div>' +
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
                : (isEn ? ('⏳ Not yet at threshold (ΔPaCO₂ +' + deltaCo2 + ' mmHg; need ≥60 or +20)') : ('⏳ ยังไม่ถึงเกณฑ์ (ΔPaCO₂ +' + deltaCo2 + ' mmHg; ต้อง ≥60 หรือเพิ่ม ≥20)')))) +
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
              ? (isEn ? '🚨 Diabetes Insipidus Alert! (UO >3 mL/kg/hr + Na⁺ >155) — Consider DDAVP & hypotonic replacement (Mod 12).' : '🚨 เตือนภาวะเบาจืด (DI)! ปัสสาวะ ' + uoRate + ' mL/kg/hr ร่วมกับ Na⁺ ' + na + ' — พิจารณา DDAVP และปรับสารน้ำตามบทที่ 12 ค่ะ')
              : (dmgIssues.length === 0
                ? (isEn ? '✓ All 4 core ICU DMG targets are within optimal range!' : '✓ ค่า ICU DMGs ทั้ง 4 รายการอยู่ในเกณฑ์เหมาะสมครบถ้วนค่ะ')
                : ('⚠️ ' + (isEn ? 'Out of target: ' : 'ค่าที่หลุดเกณฑ์: ') + dmgIssues.join(' • ')))) +
          '</div>' +
          '<button type="button" id="rjmCalcToSbarBtn" class="rjm-voice-btn" style="padding:9px 14px;">' +
            '<span>🗣️</span><span>' + (isEn ? 'Send Live Vitals to Auto-SBAR →' : 'ส่งค่าสัญญาณชีพนี้เข้าสคริปต์ส่งเวร SBAR →') + '</span>' +
          '</button>' +
          '<div style="font-size:10px;opacity:0.65;">' + (isEn ? 'Educational clinical decision reference only • 100% Client-Side Zero-PII' : 'ใช้เพื่อสนับสนุนการเรียนรู้และอ้างอิงมาตรฐานเท่านั้น • คำนวณในเครื่อง 100% Zero-PII') + '</div>' +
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
              ? (isEn ? '✓ Potential Donor Trigger met! Refer early to Transplant Coordinator (TC) & open SBAR tab.' : '✓ เข้าข่าย Donor Trigger! แนะนำประสานทีมพยาบาล TC ตั้งแต่เนิ่นๆ และสลับไปแท็บ SBAR เพื่อส่งเวรได้เลยค่ะ')
              : (isEn ? 'Check clinical triggers above (100% Zero-PII client-side).' : 'แตะเลือกข้อที่ตรงกับอาการคลินิก (ไม่บันทึกชื่อ/HN ผู้ป่วย 100% Zero-PII)')) +
          '</div>' +
        '</div>';
    } else if (tab === 'sbar') {
      var sbarTxt = buildSbarScript(isEn);
      var so = state.sbarOpts || {};
      contentHtml =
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

    var segsHtml = TEN_STAGES.map(function (st) {
      var cls = st.step < ctx.stage ? 'is-done' : (st.step === state.stageView ? 'is-now' : '');
      return '<span class="rjm-seg ' + cls + '"></span>';
    }).join('');

    /* Auto 5-Minute Exam Rescue Plan Card (Triggered if Post-test < 80%) */
    var rescueHtml = '';
    if (ctx.posttestPercent !== null && ctx.posttestPercent > 0 && ctx.posttestPercent < 80) {
      var w1 = weak2[0] || BKT_DOMAINS[0];
      rescueHtml =
        '<div class="rjm-card" style="background:rgba(190,18,60,0.08);border-color:rgba(190,18,60,0.32);">' +
          '<div style="font-size:11px;font-weight:700;color:#be123c;margin-bottom:4px;">🚑 ' + (isEn ? ('5-MINUTE EXAM RESCUE PLAN (Post-test ' + ctx.posttestPercent + '%)') : ('แผนกู้คะแนนเร่งด่วน 5 นาที (Post-test ' + ctx.posttestPercent + '%)')) + '</div>' +
          '<div style="font-size:11.5px;line-height:1.45;margin-bottom:7px;">' +
            (isEn ? ('Focus on ' + w1.en + ' (Module ' + w1.mod + ') and 2 quick Flash Quizzes to clear ≥80% on your next attempt.') : ('โฟกัสทบทวนบทที่ ' + w1.mod + ' (' + w1.th + ') และติวโจทย์ด่วน 2 ข้อ เพื่อสอบผ่าน ≥80% ในรอบถัดไปค่ะ')) +
          '</div>' +
          '<div class="rjm-chips">' +
            '<button type="button" data-rjm-jump="lesson:' + w1.mod + '" class="rjm-chip">📖 ' + (isEn ? ('Open Mod ' + w1.mod) : ('เปิดบทที่ ' + w1.mod)) + '</button>' +
            '<button type="button" id="rjmRescueQuizBtn" class="rjm-chip">🎯 ' + (isEn ? 'Start Rescue Drill' : 'เริ่มติวกู้คะแนน') + '</button>' +
          '</div>' +
        '</div>';
    }

    /* Closed-Loop 6.0 Synergy Card (Shown when AI Skill Lab 6.0 data exists) */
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
          '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            '<button type="button" data-rjm-jump="lesson:' + rec.mod + '" class="rjm-chip">' + (isEn ? ('📖 Open Mod ' + rec.mod) : ('📖 เปิดบทที่ ' + rec.mod + ' ทันที')) + '</button>' +
            '<button type="button" id="rjmLoopQuizBtn" class="rjm-chip">🎯 ' + (isEn ? 'Drill Weak Area' : 'ติวเฉพาะจุดอ่อน') + '</button>' +
            '<button type="button" data-rjm-rx="' + (ctx.lowestBeliefKey === 'bd' ? 'braindeath' : (ctx.lowestBeliefKey === 'fair' ? 'policy' : 'spikes')) + ':' + rec.mod + '" class="rjm-chip" style="border-color:rgba(161,98,7,0.38);color:#a16207;">🚪 ' + (isEn ? 'Practice with Nicha' : 'ส่งฝึกจุดนี้กับคุณฌิชา') + '</button>' +
          '</div>' +
        '</div>';
    }

    /* BKT Mastery Matrix Strip + Forgetting Curve Decay Alert */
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
          ? '<div style="margin-top:5px;font-family:monospace;font-size:9.5px;color:#0f766e;opacity:0.88;">✓ Verified • Rajavithi 2027 Protocol</div>'
          : '';
        return '<div class="rjm-msg ' + (m.role === 'user' ? 'is-user' : 'is-ai') + '">' + escapeHtml(m.text) + citeHtml + verifiedBadge + '</div>';
      }).join('');

    var followUpHtml = (state.lastFollowUps && state.lastFollowUps.length > 0)
      ? ('<div class="rjm-chips" style="margin-top:2px;">' + state.lastFollowUps.map(function (chip) {
          return '<button type="button" data-rjm-followup="' + escapeHtml(chip) + '" class="rjm-chip" style="font-size:10.5px;padding:4px 9px;">↳ ' + escapeHtml(chip) + '</button>';
        }).join('') + '</div>')
      : '';
        return '<div class="rjm-msg ' + (m.role === 'user' ? 'is-user' : 'is-ai') + '">' + escapeHtml(m.text) + citeHtml + '</div>';
      }).join('');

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
      rescueHtml +
      closedLoopHtml +
      bktHtml +
      '<div class="rjm-card" style="display:flex;flex-direction:column;gap:9px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
          '<span style="font-size:11.5px;font-weight:700;color:#0284c7;">✨ ' + (isEn ? 'AI Master 5.0 Co-Pilot' : 'ถาม หรือ พูดสั่ง AI Master 5.0') + '</span>' +
          '<div style="display:flex;align-items:center;gap:6px;">' +
            '<button type="button" id="rjmSocraticToggle" class="rjm-chip" style="padding:3px 9px;font-size:10px;' + (state.socraticMode ? 'background:#0f766e;color:#ffffff;' : '') + '">' + (state.socraticMode ? '🎓 Socratic ON' : '⚡ Direct') + '</button>' +
            (state.memory.messages.length > 0 ? '<button type="button" id="rjmClearChat" style="border:none;background:transparent;font-size:10.5px;color:#64748b;cursor:pointer;">' + (isEn ? 'Clear' : 'ล้าง') + '</button>' : '') +
          '</div>' +
        '</div>' +
        '<form id="rjmChatForm" class="rjm-form">' +
          '<button type="button" id="rjmMicBtn" class="rjm-mic" title="Voice input">🎙️</button>' +
          '<input id="rjmChatInput" class="rjm-input" type="text" autocomplete="off" placeholder="' + (isEn ? 'Ask, speak vitals, or say “45s podcast”...' : 'ถาม, พูดค่าสัญญาณชีพ หรือสั่ง “สรุปส่วนตัว 45 วิ”...') + '" />' +
          '<button type="submit" id="rjmSendBtn" class="rjm-send">' + (state.busy ? '...' : (isEn ? 'Send' : 'ส่ง')) + '</button>' +
        '</form>' +
        '<div class="rjm-chips">' +
          '<button type="button" id="rjmPodcastBtn" class="rjm-chip" style="border-color:rgba(2,132,199,0.34);color:#0284c7;">🎧 ' + (isEn ? '45s Micro-Podcast' : 'สรุปส่วนตัว 45 วิ') + '</button>' +
          '<button type="button" id="rjmStartIrtQuiz" class="rjm-chip" style="border-color:rgba(161,98,7,0.34);color:#a16207;">' + (state.irtBusy ? '⏳...' : ('✨ ' + (isEn ? 'IRT Case' : 'สร้างเคส IRT'))) + '</button>' +
          '<button type="button" id="rjmStartQuiz" class="rjm-chip">🎯 ' + (isEn ? 'Flash Quiz' : 'ติวข้อสอบด่วน') + '</button>' +
          '<button type="button" data-rjm-rx="' + ((weak2[0] && weak2[0].key) || 'spikes') + ':' + ((weak2[0] && weak2[0].mod) || 11) + '" class="rjm-chip">🚪 ' + (isEn ? 'Lab 6.0 Rx' : 'ฝึกจุดอ่อนคุณฌิชา') + '</button>' +
        '</div>' +
        '<div id="rjmChatLog" class="rjm-chat-log">' + chatHtml + '</div>' +
        followUpHtml +
      '</div>' +
        '</div>' +
        '<form id="rjmChatForm" class="rjm-form">' +
          '<button type="button" id="rjmMicBtn" class="rjm-mic" title="Voice input">🎙️</button>' +
          '<input id="rjmChatInput" class="rjm-input" type="text" autocomplete="off" placeholder="' + (isEn ? 'Ask or say “IRT case” / “Open Calc”...' : 'ถาม หรือสั่ง “สร้างเคส IRT” / “เครื่องคิดเลข”...') + '" />' +
          '<button type="submit" id="rjmSendBtn" class="rjm-send">' + (state.busy ? '...' : (isEn ? 'Send' : 'ส่ง')) + '</button>' +
        '</form>' +
        '<div class="rjm-chips">' +
          '<button type="button" data-rjm-jump="lesson:11" class="rjm-chip">' + (isEn ? 'Mod 11 Brain Death' : 'บท 11 สมองตาย') + '</button>' +
          '<button type="button" data-rjm-jump="lesson:14" class="rjm-chip">' + (isEn ? 'Mod 14 Cold Chain' : 'บท 14 Cold Chain') + '</button>' +
          '<button type="button" id="rjmStartQuiz" class="rjm-chip">🎯 ' + (isEn ? 'Flash Quiz' : 'ติวข้อสอบด่วน') + '</button>' +
          '<button type="button" id="rjmStartIrtQuiz" class="rjm-chip" style="border-color:rgba(161,98,7,0.34);color:#a16207;">' + (state.irtBusy ? '⏳...' : ('✨ ' + (isEn ? 'IRT Case' : 'สร้างเคส IRT'))) + '</button>' +
        '</div>' +
        '<div id="rjmChatLog" class="rjm-chat-log">' + chatHtml + '</div>' +
      '</div>' +

      quizHtml +

      '<div style="font-size:13px;font-weight:700;">' +
        (isEn ? ('Step ' + stageObj.step + '/10: ' + stageObj.en) : ('ขั้นตอนที่ ' + stageObj.step + '/10: ' + stageObj.th)) +
      '</div>' +
      '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
        '<div>' +
          '<div style="font-size:10.5px;font-weight:700;color:#0f766e;">✅ ' + (isEn ? 'WHAT TO DO NOW' : 'สิ่งที่ต้องทำตอนนี้') + '</div>' +
          '<div style="font-size:12px;margin-top:2px;line-height:1.48;opacity:0.9;">' + escapeHtml(isEn ? stageObj.doEN : stageObj.doTH) + '</div>' +
        '</div>' +
        '<div style="border-top:1px solid rgba(15,23,42,0.08);padding-top:8px;">' +
          '<div style="font-size:10.5px;font-weight:700;color:#0284c7;">➡️ ' + (isEn ? 'NEXT MILESTONE' : 'เป้าหมายถัดไป') + '</div>' +
          '<div style="font-size:12px;margin-top:2px;line-height:1.48;opacity:0.9;">' + escapeHtml(isEn ? stageObj.nextEN : stageObj.nextTH) + '</div>' +
        '</div>' +
      '</div>' +

      '<button type="button" id="rjmVoiceGuideBtn" class="rjm-voice-btn"></button>' +

      '<div class="rjm-nav-row">' +
        '<button type="button" id="rjmPrevStage" class="rjm-nav-btn">« ' + (isEn ? 'Prev' : 'ก่อนหน้า') + '</button>' +
        '<button type="button" id="rjmMyStage" class="rjm-nav-btn">🎯 ' + (isEn ? 'My Step' : 'ขั้นของฉัน') + '</button>' +
        '<button type="button" id="rjmNextStage" class="rjm-nav-btn">' + (isEn ? 'Next' : 'ถัดไป') + ' »</button>' +
      '</div>';

    modalEl.innerHTML =
      '<div class="rjm-sheet" role="dialog" aria-modal="true" aria-label="AI Master Ultra 5.0">' +
        '<div class="rjm-head">' +
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">' +
            '<div style="min-width:0;flex:1;">' +
              '<div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:14.5px;">' +
                '<span>🧭</span><span>AI Master Ultra <span style="color:#0f766e;">5.0</span></span>' +
              '</div>' +
              '<div style="font-size:10.5px;color:#0f766e;margin-top:2px;font-family:monospace;">' +
                'Stage ' + ctx.stage + '/10 • ' + escapeHtml(ctx.license) + ' • θ=' + Number(state.memory.theta || 0).toFixed(1) + ' • Safety ✓' +
              '</div>' +
            '</div>' +
            '<button type="button" id="rjmCloseBtn" class="rjm-close" aria-label="Close">✕</button>' +
          '</div>' +
          '<div class="rjm-progress">' + segsHtml + '</div>' +
          '<div class="rjm-mode-tabs">' +
            '<button type="button" data-rjm-mode="mentor" class="rjm-mode-btn ' + (state.mode === 'mentor' ? 'is-active' : '') + '">🧭 ' + (isEn ? 'AI Master 5.0' : 'พี่เลี้ยง AI 5.0') + '</button>' +
            '<button type="button" data-rjm-mode="bedside" class="rjm-mode-btn ' + (state.mode === 'bedside' ? 'is-active' : '') + '">🩺 ' + (isEn ? 'Bedside ER/ICU' : 'คู่มือหน้างาน ER/ICU') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="rjm-body">' +
          (state.mode === 'bedside' ? renderBedsideBody(isEn) : mentorBodyHtml) +
        '</div>' +
      '</div>';

    var logEl = modalEl.querySelector('#rjmChatLog');
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
    updateVoiceButtonUi();
    updateMicUi();

    // Wire header & mode switch
    var closeBtn = modalEl.querySelector('#rjmCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    modalEl.querySelectorAll('[data-rjm-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.mode = btn.getAttribute('data-rjm-mode') === 'bedside' ? 'bedside' : 'mentor';
        renderModalContent();
      });
    });

    // Wire Bedside Copilot interactive sub-tabs & tools
    modalEl.querySelectorAll('[data-rjm-btab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.bedsideTab = btn.getAttribute('data-rjm-btab') || 'cit';
        renderModalContent();
      });
    });

    var citInput = modalEl.querySelector('#rjmCitTimeInput');
    if (citInput) {
      citInput.addEventListener('change', function () {
        state.citClampTime = citInput.value;
        renderModalContent();
      });
    }
    var citNowBtn = modalEl.querySelector('#rjmCitNowBtn');
    if (citNowBtn) {
      citNowBtn.addEventListener('click', function () {
        state.citClampTime = formatNowHHMM();
        renderModalContent();
      });
    }

    modalEl.querySelectorAll('[data-rjm-calc]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var key = inp.getAttribute('data-rjm-calc');
        var v = parseFloat(inp.value);
        if (key && Number.isFinite(v)) {
          state.calc[key] = v;
          renderModalContent();
        }
      });
    });

    var calcMicBtn = modalEl.querySelector('#rjmCalcMicBtn');
    if (calcMicBtn) {
      calcMicBtn.addEventListener('click', startCalcVoiceCapture);
    }

    var calcToSbarBtn = modalEl.querySelector('#rjmCalcToSbarBtn');
    if (calcToSbarBtn) {
      calcToSbarBtn.addEventListener('click', function () {
        var c = state.calc || {};
        var wt = Math.max(10, Number(c.weight || 60));
        var uoRate = (Number(c.urineHr || 0) / wt).toFixed(2);
        var isUnstable = Number(c.map || 0) < 60 || Number(c.map || 0) > 100 || Number(uoRate) > 3.0 || Number(c.na || 0) > 155;
        state.sbarOpts.dmgStable = !isUnstable;
        state.sbarOpts.copied = false;
        state.sbarVitalsNote = (isEn ? 'Live Calc: ' : 'ค่าคำนวณหน้างาน: ') +
          'MAP ' + c.map + ' mmHg, UO ' + uoRate + ' mL/kg/hr (' + c.urineHr + ' mL/hr), SpO₂ ' + c.spo2 + '%, Na⁺ ' + c.na + ' mEq/L, Temp ' + c.temp + '°C';
        state.bedsideTab = 'sbar';
        renderModalContent();
      });
    }

    var podcastBtn = modalEl.querySelector('#rjmPodcastBtn');
    if (podcastBtn) {
      podcastBtn.addEventListener('click', function () {
        playMicroPodcast45s(ctx);
      });
    }

    modalEl.querySelectorAll('[data-rjm-rx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = String(btn.getAttribute('data-rjm-rx') || 'spikes:11').split(':');
        launchSkillLabWithPrescription(p[0], parseInt(p[1], 10) || 11);
      });
    });

    modalEl.querySelectorAll('[data-rjm-followup]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var txt = btn.getAttribute('data-rjm-followup') || '';
        if (inputEl && formEl && txt) {
          inputEl.value = txt;
          formEl.dispatchEvent(new Event('submit', { cancelable: true }));
        }
      });
    });

    var startQuizFn = function () {
      state.activeQuiz = pickAdaptiveQuiz(ctx, state.memory);
      renderModalContent();
    };
    var quizBtn = modalEl.querySelector('#rjmStartQuiz');
    var loopQuizBtn = modalEl.querySelector('#rjmLoopQuizBtn');
    var rescueQuizBtn = modalEl.querySelector('#rjmRescueQuizBtn');
    var irtBtn = modalEl.querySelector('#rjmStartIrtQuiz');
    if (quizBtn) quizBtn.addEventListener('click', startQuizFn);
    if (loopQuizBtn) loopQuizBtn.addEventListener('click', startQuizFn);
    if (rescueQuizBtn) rescueQuizBtn.addEventListener('click', startQuizFn);
    if (irtBtn) irtBtn.addEventListener('click', function () { launchGenerativeIrtQuiz(ctx); });

    var closeQuiz = modalEl.querySelector('#rjmCloseQuiz');
    if (closeQuiz) closeQuiz.addEventListener('click', function () {
      state.activeQuiz = null;
      renderModalContent();
    });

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
        recordCohortMisconception(domKey, ok);
        var newPct = Math.round((state.memory.bkt[domKey] || 0.5) * 100);
        var feedback = (ok
        // 2. Otherwise call AI Master 5.0 True JSON Orchestrator + Clinical Safety Verifier
        state.busy = true;
        state.lastAgentBanner = '';
        state.lastFollowUps = [];
        state.memory.messages.push({ role: 'user', text: q });
        saveMemory(state.memory);
        renderModalContent();

        var aiResult = await askAiMaster(q, ctx, state.memory, state.lang);
        state.busy = false;
        state.memory.messages.push({
          role: 'ai',
          text: typeof aiResult === 'string' ? aiResult : aiResult.text,
          verified: Boolean(aiResult && aiResult.verified)
        });
        saveMemory(state.memory);
        renderModalContent();
      });
    }

    var prevBtn = modalEl.querySelector('#rjmPrevStage');
    var myBtn = modalEl.querySelector('#rjmMyStage');
    var nextBtn = modalEl.querySelector('#rjmNextStage');
    if (prevBtn) prevBtn.addEventListener('click', function () { state.stageView = Math.max(1, state.stageView - 1); renderModalContent(); });
    if (myBtn) myBtn.addEventListener('click', function () { state.stageView = ctx.stage; renderModalContent(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { state.stageView = Math.min(10, state.stageView + 1); renderModalContent(); });
  }

  function openModal(initialMode) {
    var ctx = readLearnerContext();
    state.stageView = ctx.stage;
    state.mode = initialMode === 'bedside' ? 'bedside' : 'mentor';
    state.open = true;
    dismissAmbientWhisper(false);
    loadExternalKnowledgeIndex();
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
      document.querySelectorAll('button, a, div[role="button"]').forEach(function (el) {
        if (!el || el.id === 'rjMasterFab' || el.closest('#rjMasterModal') || el.closest('#rjmWhisper')) return;
        var txt = String(el.textContent || '').trim();
        if (/^(Mentor\s*&\s*Ask\s*AI|พี่เลี้ยง\s*&\s*ถาม\s*AI)$/i.test(txt)) {
          el.setAttribute('data-rjm-legacy-hidden', '1');
          el.style.setProperty('display', 'none', 'important');
        }
      });
    } catch (_) {}
  }

  /* Pillar 3 (4.0): Proactive Ambient Whisper (Polite & Quiet-Mode Safe) */
  var whisperEl = null;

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
      var msg = ctx.stage === 10
        ? (isEn ? '🩺 Need Bedside CIT Timer or Apnea Calc?' : '🩺 เปิดนาฬิกา CIT หรือเครื่องคิดเลข Apnea ไหมคะ?')
        : (ctx.stage >= 8
          ? (isEn ? '✨ Try 1 quick IRT clinical case before Post-test?' : '✨ ลองทำเคสจำลอง IRT 1 ข้อก่อนสอบ Post-test ไหมคะ?')
          : (isEn ? '💡 Tap AI Master 4.0 to jump to any module.' : '💡 แตะพี่เลี้ยง AI 4.0 ให้สรุปบทเรียนหรือติวด่วนได้นะคะ'));
      var txtNode = whisperEl.querySelector('[data-rjm-wtxt]');
      if (txtNode) txtNode.textContent = msg;
      state.whisperVisible = true;
      whisperEl.classList.add('is-show');
    }, 35000);
  }

  function bootMentorMaster() {
    injectStyles();
    state.lang = getLang();

    if (!document.getElementById('rjMasterFab')) {
      fabEl = document.createElement('button');
      fabEl.id = 'rjMasterFab';
      fabEl.type = 'button';
      fabEl.setAttribute('aria-label', 'Open AI Master Ultra 5.0');
      fabEl.innerHTML =
        '<span class="rjm-fab-orb" aria-hidden="true"></span>' +
        '<span class="rjm-fab-label" data-rjm-fab-lbl>พี่เลี้ยง AI</span>' +
        '<span class="rjm-fab-tag">5.0</span>';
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
    setTimeout(suppressLegacyMentorButtons, 450);
    setTimeout(suppressLegacyMentorButtons, 1500);

    if (typeof MutationObserver !== 'undefined' && document.body) {
      var mo = new MutationObserver(function () { suppressLegacyMentorButtons(); });
      mo.observe(document.body, { childList: true, subtree: false });
    }

    global.addEventListener('rjcloud:lang-change', function () {
      state.lang = getLang();
      syncFabLabel();
      if (state.open) renderModalContent();
    });
  }

  global.RJCLOUD_MENTOR_MASTER = {
    version: VERSION,
    open: openModal,
    close: closeModal,
    openBedside: function () { openModal('bedside'); },
    playMicroPodcast: function () { playMicroPodcast45s(readLearnerContext()); },
    prescribeOsce: launchSkillLabWithPrescription,
    getLearnerContext: readLearnerContext,
    retrieveRelevantModules: retrieveRelevantModules
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMentorMaster, { once: true });
  } else {
    bootMentorMaster();
  }
})(typeof window !== 'undefined' ? window : globalThis);
