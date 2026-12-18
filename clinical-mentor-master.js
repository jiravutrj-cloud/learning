/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — Nong Nam AI Ultra 8.0 (Living Clinical Co-Pilot)
 * File   : clinical-mentor-master.js (Complete Full-File Build • v2027.330)
 * Export : window.RJCLOUD_MENTOR_MASTER (aliases: RJMentorMaster, ClinicalMentorMaster)
 *
 * Ultra 8.0 — 5-Dimension Elevation:
 *   1. 3D Liquid-Crystal Orb: Multi-layer glass refraction, chromatic prismatic
 *      rim dispersion, parallax inner bio-core (ECG pulse in ER/ICU & CIT,
 *      golden coach aura in Quiz, ocean spectrum in Live Voice), and real-time
 *      WebAudio FFT fluid surface morphing.
 *   2. Voice-First Living Mode (`🎙️ คุยสด`): Dedicated hands-friendly voice
 *      console with auto 24kHz TTS replies, animated spectrum & live captions.
 *   3. Rich Interactive Clinical Cards & Anti-Spoiler 3-Question Flash Quiz:
 *      Auto-extracts vital target pills (`MAP ≥ 65`, `2–4°C`, `PaCO₂ ≥ 60`),
 *      attaches 1-click lesson deep-link cards, and runs a 3-question quiz
 *      sourced from non-assigned sets of `RJCLOUD_EXAM_BANK` (never spoils KPI).
 *   4. Context-Aware Multi-Turn Memory: Sends 6-turn dialogue context, reads
 *      the active screen/module from `RJCLOUD_LEARN_APP` + `RJCLOUD_CURRICULUM_20`,
 *      dynamically adapts quick chips, and detects missed Post-test weak spots.
 *   5. Fluid Progressive Reveal + Dismissible Smart Whispers + 100% Female Thai
 *      Persona (`ค่ะ / นะคะ`) + Strict Viewport Boundary Guard.
 * ============================================================================
 */
(function (global) {
  'use strict';

  if (global.__RJ_AI_MASTER_SLIME_V330) return;
  global.__RJ_AI_MASTER_SLIME_V330 = true;
  global.__RJ_AI_MASTER_SLIME_V273 = true;
  global.__RJ_AI_MASTER_SLIME_V272 = true;

  var VERSION = '2027.330-nong-nam-ultra-8.0-living-copilot';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var POS_STORAGE_KEY = 'rjcloud_slime_pos_v1';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var HOST_SIZE = 132;
  var NODE_COUNT = 24;

  // ==========================================================================
  // 1. CLINICAL DATA CONSTANTS (10-STEP GUIDE, BD CHECKLIST, CIT, MODULES MAP)
  // ==========================================================================
  var GUIDE_STEPS_10 = [
    {
      n: 1, shortTH: 'เข้าสู่ระบบ', shortEN: 'Sign In',
      titleTH: 'ลงทะเบียนหรือตรวจสอบสิทธิ์เข้าเรียน', titleEN: 'Register or Verify Clinician Account',
      doTH: 'กรอกเลขที่ใบอนุญาตประกอบวิชาชีพ (ไทย) หรืออีเมล/รหัสผู้เรียน INT-2027 (อังกฤษ) แล้วยืนยันรหัส OTP 6 หลักทางอีเมล',
      doEN: 'Sign in with your clinician license (TH) or E-mail / auto-issued Learner ID (EN) and verify the 6-digit email OTP.',
      tipTH: 'หากลงทะเบียนภาษาอังกฤษ ระบบจะออกเลขที่ผู้เรียน INT-2027 ให้อัตโนมัติทันทีที่กรอกอีเมล กด Copy เก็บไว้เข้าเรียนต่อได้เลยค่ะ',
      tipEN: 'International registrants automatically receive an INT-2027 Learner ID as soon as a valid email is entered.',
      actionLabelTH: 'เปิดหน้าเข้าสู่ระบบ ↗', actionLabelEN: 'Open Sign In ↗', navAction: 'classroom'
    },
    {
      n: 2, shortTH: 'Pre-test', shortEN: 'Pre-test',
      titleTH: 'ทำแบบทดสอบก่อนเรียน (Pre-test 40 ข้อ)', titleEN: 'Complete 40-Item Baseline Pre-test',
      doTH: 'ระบบสุ่มชุดข้อสอบ (ชุด 1–3) และล็อกคู่ไว้ให้ทำชุดเดิมตอน Post-test เพื่อวัดค่า KPI Learning Gain อย่างแม่นยำ',
      doEN: 'The system assigns Exam Set 1–3 and pairs the exact same set for your Post-test to measure true KPI Learning Gain.',
      tipTH: 'หลังส่งคำตอบ Pre-test จะมีการ์ดนับถอยหลัง 5.00 วินาทีพาเข้าสู่ห้องเรียน 20 บทเรียนอัตโนมัติค่ะ',
      tipEN: 'After submitting Pre-test, a 5.00s countdown automatically guides you into the 20-module classroom.',
      actionLabelTH: 'ไปทำ Pre-test →', actionLabelEN: 'Go to Pre-test →', navAction: 'pretest'
    },
    {
      n: 3, shortTH: 'เรียนบท 1–10', shortEN: 'Mods 1–10',
      titleTH: 'ศึกษาบทเรียนคลินิก บทที่ 1–10', titleEN: 'Study Clinical Modules 1–10',
      doTH: 'รับชมวิดีโอหรือฟังเสียงบรรยายละเอียด 24kHz ตั้งแต่ยุทธศาสตร์ Service Plan, ดวงตา, จริยธรรม, คัดกรองผู้บริจาค และ Cold Chain 2–4°C',
      doEN: 'Watch videos or listen to 24kHz study guides covering Service Plan, Eye Donation, Bioethics, Donor ID & Cold Chain.',
      tipTH: 'ระบบนับเวลาเรียนสะสมต่อเนื่องแม้เปิดวิดีโอเต็มจอแท็บใหม่ และบันทึกขึ้น Cloud อัตโนมัติค่ะ',
      tipEN: 'Study time counts continuously even when opening videos in a new tab and syncs automatically to the Cloud.',
      actionLabelTH: 'เปิดบทที่ 1 →', actionLabelEN: 'Open Module 1 →', navAction: 'lesson:1'
    },
    {
      n: 4, shortTH: 'เรียนบท 11–14', shortEN: 'Mods 11–14',
      titleTH: 'เจาะลึกหัวใจคลินิก บทที่ 11–14', titleEN: 'Core Critical Care Modules 11–14',
      doTH: 'เน้นความเข้าใจเรื่อง Family Approach (SPIKES & Decoupling), เกณฑ์สมองตาย & Apnea Test, ICU DMGs และการจัดเก็บอวัยวะ',
      doEN: 'Master Family Approach (SPIKES & Decoupling), Brain Death & Apnea Testing, ICU DMGs, and Surgical Procurement.',
      tipTH: 'บทที่ 11–14 ออกข้อสอบ Post-test เยอะที่สุด และใช้ตรงๆ ในห้องฝึก 3 มิติคุณฌิชาค่ะ',
      tipEN: 'Modules 11–14 carry the highest exam weight and directly prepare you for the 3D Khun Nicha simulation.',
      actionLabelTH: 'เปิดบทที่ 11 →', actionLabelEN: 'Open Module 11 →', navAction: 'lesson:11'
    },
    {
      n: 5, shortTH: 'เรียนบท 15–20', shortEN: 'Mods 15–20',
      titleTH: 'การดูแลหลังปลูกถ่ายไตครบวงจร บทที่ 15–20', titleEN: 'Post-Transplant Care Modules 15–20',
      doTH: 'ศึกษาการดูแลหลังผ่าตัด การใช้ยากดภูมิ C0 Trough โภชนาการปลอดภัย คลินิกปลูกถ่ายไต และการดูแลระยะยาวให้ครบ 80% ขึ้นไป',
      doEN: 'Complete post-op recovery, immunosuppression C0 trough safety, clinical nutrition, and phased follow-up to reach ≥80%.',
      tipTH: 'อย่าลืมกดปุ่ม “บันทึกว่าเรียนจบบทนี้ ✓” เมื่อศึกษาจบแต่ละบท หรือใช้สิทธิ์เทียบโอน Onsite 100% หากอบรมหน้างานแล้ว',
      tipEN: 'Tap “Mark Module Complete ✓” after each module, or use Onsite 100% credit transfer if eligible.',
      actionLabelTH: 'เปิดบทที่ 15 →', actionLabelEN: 'Open Module 15 →', navAction: 'lesson:15'
    },
    {
      n: 6, shortTH: 'คุณฌิชา 3D', shortEN: 'Nicha 3D',
      titleTH: 'เข้าฝึกสื่อสาร 3 มิติ AI Skill Lab (คุณฌิชา)', titleEN: 'Enter 3D AI Skill Lab (Khun Nicha)',
      doTH: 'ฝึกสื่อสารกับคุณฌิชาในห้องรับรองญาติ รพ.ราชวิถี แนะนำชื่อ–ตำแหน่ง อธิบายสมองตายด้วยภาษาคนทั่วไป และแยกช่วง Decoupling',
      doEN: 'Practice SPIKES & Decoupling with Khun Nicha in the 3D Rajavithi lounge—introduce yourself and explain brain death plainly.',
      tipTH: 'เปิดโหมด 🎧 Hands-Free เพื่อพูดคุยต่อเนื่องได้โดยไม่ต้องคอยกดไมค์ และลองใช้ปุ่ม “🤫 เงียบ” เพื่อโอบรับความเศร้าค่ะ',
      tipEN: 'Toggle 🎧 Hands-Free to speak naturally without holding the mic, and use “🤫 Silence” to hold compassionate space.',
      actionLabelTH: 'เข้าห้องฝึก 3 มิติ →', actionLabelEN: 'Enter 3D Skill Lab →', navAction: 'skilllab'
    },
    {
      n: 7, shortTH: 'สายคุณแม่', shortEN: 'Mom Call',
      titleTH: 'รับสายเปิดลำโพง & ไกล่เกลี่ยคุณแม่พี่ภัทร', titleEN: '3rd-Party Speakerphone Mediation (Mother)',
      doTH: 'เมื่อคุณแม่โทรเข้ามาระหว่างสนทนา ให้ตอบคำถามเรื่องการตกแต่งร่างสมเกียรติ ไม่มีค่าผ่าตัดเพิ่ม และเคารพความเชื่อของครอบครัว',
      doEN: 'When Pat’s mother calls on speakerphone, address her directly with dignity reassurance, zero extra cost, and cultural respect.',
      tipTH: 'อย่าลืมเรียกทักทายคุณแม่โดยตรงในบทสนทนา และยืนยันว่าจะเคารพการตัดสินใจของครอบครัวทุกทางค่ะ',
      tipEN: 'Address Mother directly on speakerphone and affirm unconditional respect for whatever decision the family chooses.',
      actionLabelTH: 'ฝึกในห้อง 3 มิติ →', actionLabelEN: 'Practice in 3D Lab →', navAction: 'skilllab'
    },
    {
      n: 8, shortTH: 'Post-test', shortEN: 'Post-test',
      titleTH: 'สอบวัดผลหลังเรียน (Post-test ≥ 32/40 ข้อ)', titleEN: 'Pass Post-test Assessment (≥ 32/40)',
      doTH: 'ทำข้อสอบ Post-test ชุดเดิมที่ผูกคู่ KPI ให้ได้ตั้งแต่ 32/40 ข้อ (80%) ขึ้นไป พร้อมดูเฉลยละเอียดทุกข้อ และสอบซ้ำได้จนกว่าจะผ่าน',
      doEN: 'Score ≥ 32/40 (80%) on your paired Post-test set with full rationales; retake anytime until you pass.',
      tipTH: 'ลองใช้แท็บ “🎯 ติว” ของน้องน้ำเพื่อซ้อมทำควิซด่วน 3 ข้อก่อนเข้าสอบจริงได้เลยนะคะ',
      tipEN: 'Try Nong Nam’s “🎯 Quiz” tab for a 3-question warm-up before taking the real Post-test!',
      actionLabelTH: 'ไปสอบ Post-test →', actionLabelEN: 'Go to Post-test →', navAction: 'posttest'
    },
    {
      n: 9, shortTH: 'ประเมิน CSAT', shortEN: 'CSAT Survey',
      titleTH: 'ประเมินความพึงพอใจเพื่อปลดล็อกเอกสาร', titleEN: 'Complete Satisfaction Survey to Unlock',
      doTH: 'ให้คะแนนความพึงพอใจ 1–5 ดาว และข้อเสนอแนะสั้นๆ ในหน้า Step 5 เพื่อปลดล็อกปุ่มดาวน์โหลดเอกสารทั้ง 2 ฉบับ',
      doEN: 'Submit your 1–5 star evaluation on Step 5 to unlock both your QR Certificate and Official A4 Letter.',
      tipTH: 'ข้อมูลประเมินช่วยพัฒนาหลักสูตรระดับชาติของ รพ.ราชวิถี และบันทึกแยกแบบ Zero-PII ค่ะ',
      tipEN: 'Your feedback improves national training standards under strict Zero-PII privacy.',
      actionLabelTH: 'ไปหน้าเอกสาร →', actionLabelEN: 'Open Documents →', navAction: 'certificate'
    },
    {
      n: 10, shortTH: 'ใบประกาศฯ/A4', shortEN: 'Cert & A4',
      titleTH: 'ดาวน์โหลดใบประกาศฯ QR & หนังสือรับรอง A4', titleEN: 'Download QR Certificate & A4 Letter',
      doTH: 'ดาวน์โหลดไฟล์ PNG ใบประกาศนียบัตรดิจิทัลพร้อม QR ตรวจสอบตัวตน และสั่งพิมพ์/บันทึก PDF หนังสือรับรองการผ่านการอบรม A4',
      doEN: 'Download your bilingual QR Digital Certificate (PNG) and print or save your Official A4 Confirmation Letter (PDF).',
      tipTH: 'QR Code บนเอกสารสามารถสแกนยืนยันความถูกต้องได้ทันทีผ่านหน้า learn.coerj.com/verify.html ค่ะ',
      tipEN: 'Anyone can scan the QR code to authenticate both credentials via learn.coerj.com/verify.html.',
      actionLabelTH: 'รับใบประกาศฯ/A4 →', actionLabelEN: 'Claim Cert & A4 →', navAction: 'certificate'
    }
  ];

  var BD_PREREQS = [
    { id: 'etiology', th: 'ทราบสาเหตุสมองเสียหายถาวรชัดเจน (Imaging ยืนยัน)', en: 'Known irreversible neuroimaging etiology' },
    { id: 'temp',     th: 'อุณหภูมิกาย ≥ 35–36°C (ไม่มี Hypothermia)',        en: 'Core temperature ≥ 35–36°C' },
    { id: 'bp',       th: 'ความดันโลหิตคงที่ (SBP ≥ 90–100 / MAP ≥ 65 mmHg)', en: 'Hemodynamic stability (SBP ≥ 90–100 / MAP ≥ 65)' },
    { id: 'drugs',    th: 'ปลอดฤทธิ์ยากดประสาท / ยาหย่อนกล้ามเนื้อ',        en: 'Complete washout of sedatives & paralytics' },
    { id: 'metab',    th: 'ไม่มีความผิดปกติเกลือแร่/กรด-ด่าง/น้ำตาลรุนแรง',  en: 'No severe electrolyte/acid-base/endocrine disorder' },
    { id: 'apnea',    th: 'Apnea Test: ไม่หายใจเองเมื่อ PaCO₂ ≥ 60 mmHg (2 ครั้ง ≥ 6 ชม.)', en: 'Apnea Test: no breathing at PaCO₂ ≥ 60 mmHg (2 exams ≥ 6h)' }
  ];

  var CIT_ORGANS = [
    { icon: '❤️', th: 'หัวใจ (Heart)',        en: 'Heart',           minH: 4,  maxH: 6 },
    { icon: '🫁', th: 'ปอด (Lungs)',          en: 'Lungs',           minH: 4,  maxH: 6 },
    { icon: '🩹', th: 'ลำไส้เล็ก (Intestine)', en: 'Small Intestine', minH: 6,  maxH: 8 },
    { icon: '🫀', th: 'ตับ (Liver)',          en: 'Liver',           minH: 8,  maxH: 12 },
    { icon: '🧬', th: 'ตับอ่อน (Pancreas)',    en: 'Pancreas',        minH: 12, maxH: 18 },
    { icon: '🫘', th: 'ไต (Kidneys)',         en: 'Kidneys',         minH: 24, maxH: 36 }
  ];

  // Keyword -> Module deep-link resolver for Rich Clinical Cards
  var MODULE_TOPIC_MATCHERS = [
    { id: 1,  re: /(service\s*plan|pmp|conversion\s*rate|ระดับ\s*a|ยุทธศาสตร์)/i, th: 'บทที่ 1: ยุทธศาสตร์ Service Plan', en: 'Mod 1: Service Plan Strategy' },
    { id: 2,  re: /(กระจกตา|ดวงตา|cornea|eye\s*bank|rabies|พิษสุนัขบ้า|ประคบเย็น)/i, th: 'บทที่ 2: การบริจาคและจัดเก็บดวงตา', en: 'Mod 2: Eye & Corneal Donation' },
    { id: 3,  re: /(จริยธรรม|กฎหมาย|แพทยสภา|นิติเวช|ซื้อขายอวัยวะ|dead\s*donor)/i, th: 'บทที่ 3: จริยธรรมและกฎหมาย', en: 'Mod 3: Bioethics & Law' },
    { id: 5,  re: /(สภากาชาด|จัดสรรอวัยวะ|allocation|hemodilution)/i, th: 'บทที่ 5: การประสานงานและจัดสรรอวัยวะ', en: 'Mod 5: Allocation & Coordination' },
    { id: 9,  re: /(potential\s*donor|early\s*trigger|gcs|คัดกรองผู้บริจาค)/i, th: 'บทที่ 9: คัดกรอง Potential Donor', en: 'Mod 9: Potential Donor ID' },
    { id: 10, re: /(cold\s*chain|packaging|uw|htk|ถุง.*3\s*ชั้น|2[–-]4|น้ำแข็ง|บรรจุ)/i, th: 'บทที่ 10: Organ Packaging & Cold Chain', en: 'Mod 10: Packaging & Cold Chain' },
    { id: 11, re: /(spikes|decoupling|family\s*approach|lazarus|แจ้งข่าวร้าย|เจรจา)/i, th: 'บทที่ 11: Family Approach (SPIKES)', en: 'Mod 11: Family Approach' },
    { id: 12, re: /(สมองตาย|apnea|brain\s*death|caloric|hypothermia|ก้านสมอง)/i, th: 'บทที่ 12: เกณฑ์วินิจฉัยสมองตาย', en: 'Mod 12: Brain Death Diagnosis' },
    { id: 13, re: /(dmg|donor\s*management|เบาจืด|diabetes\s*insipidus|ddavp|vasopressin|rule\s*of\s*100|map)/i, th: 'บทที่ 13: ICU Donor Management (DMGs)', en: 'Mod 13: ICU Donor Management' },
    { id: 14, re: /(procurement|cross-?clamp|warm\s*ischemi|cit\b|เวลาทอง|heparin)/i, th: 'บทที่ 14: Organ Procurement & CIT', en: 'Mod 14: Organ Procurement' },
    { id: 16, re: /(hla|crossmatch|tissue\s*typing|rejection|ปฏิเสธอวัยวะ)/i, th: 'บทที่ 16: ภาพรวมปลูกถ่ายไต & HLA', en: 'Mod 16: Kidney Transplant & HLA' },
    { id: 17, re: /(ยากดภูมิ|immunosuppress|tacrolimus|c0\s*trough|ส้มโอ|เกรปฟรุต|nsaid|วัคซีน)/i, th: 'บทที่ 17: ยากดภูมิคุ้มกันและความปลอดภัย', en: 'Mod 17: Immunosuppression' },
    { id: 18, re: /(โภชนาการ|อาหารดิบ|ปรุงสุก|โซเดียม|ptdm)/i, th: 'บทที่ 18: โภชนาการหลังปลูกถ่ายไต', en: 'Mod 18: Post-KT Nutrition' }
  ];

  // Fallback mini-quiz bank (used only if RJCLOUD_EXAM_BANK is not loaded on the page)
  var FALLBACK_QUIZ_ITEMS = [
    {
      moduleId: 10, answer: 2,
      qTH: 'อุณหภูมิมาตรฐาน Cold Chain ในการบรรจุและขนส่งไต (Kidney Packaging) คือช่วงใด?',
      optionsTH: ['แช่แข็ง -20°C ด้วยน้ำแข็งแห้ง', 'อุณหภูมิห้อง 25°C', '2–4°C ด้วยน้ำแข็งบดกำลังละลาย', 'แช่ในน้ำอุ่น 37°C'],
      explainTH: 'ต้องคุมความเย็นที่ 2–4°C ด้วยน้ำแข็งบดละลายในถุงปลอดเชื้อ 3 ชั้น ห้ามแช่แข็งเด็ดขาดค่ะ',
      qEN: 'What is the standard Cold Chain temperature range for kidney packaging?',
      optionsEN: ['Frozen at -20°C in dry ice', 'Room temperature 25°C', '2–4°C in melting crushed ice', 'Warm bath 37°C'],
      explainEN: 'Organs must stay at 2–4°C inside triple sterile bags surrounded by melting crushed ice.'
    },
    {
      moduleId: 11, answer: 1,
      qTH: 'หลักการ Decoupling ในกระบวนการ Family Approach หมายถึงข้อใด?',
      optionsTH: ['การแยกห้องพักญาติกับแพทย์', 'การแยกช่วงแจ้งข่าวสมองตายออกจากการเสนอทางเลือกบริจาคอวัยวะ', 'การถอดเครื่องช่วยหายใจทันที', 'การให้ญาติตัดสินใจภายใน 10 นาที'],
      explainTH: 'Decoupling คือการให้เวลาครอบครัวรับรู้และยอมรับภาวะสมองตายก่อนเปิดประเด็นบริจาคอวัยวะค่ะ',
      qEN: 'What does "Decoupling" mean in Family Approach?',
      optionsEN: ['Separating waiting rooms', 'Separating brain-death notification from the organ donation offer', 'Turning off the ventilator immediately', 'Requesting consent within 10 minutes'],
      explainEN: 'Decoupling gives families space to accept permanent death before donation is introduced.'
    },
    {
      moduleId: 13, answer: 1,
      qTH: 'ภาวะแทรกซ้อนทางต่อมไร้ท่อที่พบบ่อยที่สุดในผู้ป่วยสมองตาย (ปัสสาวะออกมากผิดปกติ) คือข้อใด?',
      optionsTH: ['ไทรอยด์เป็นพิษ', 'โรคเบาจืด (Central Diabetes Insipidus)', 'เบาหวานชนิดที่ 1', 'แคลเซียมในเลือดสูง'],
      explainTH: 'ก้านสมอง/ไฮโปทาลามัสหยุดหลั่ง ADH ทำให้เกิดเบาจืด ต้องให้สารน้ำทดแทนร่วมกับ DDAVP/Vasopressin ค่ะ',
      qEN: 'What is the most common endocrine complication in brain-dead donors causing polyuria?',
      optionsEN: ['Thyroid storm', 'Central Diabetes Insipidus', 'Type 1 diabetes', 'Hypercalcemia'],
      explainEN: 'Loss of ADH causes Central DI; treat promptly with fluid replacement plus DDAVP or Vasopressin.'
    }
  ];

  // ==========================================================================
  // 2. RUNTIME STATE & 3D LIQUID-CRYSTAL PHYSICS BUFFERS
  // ==========================================================================
  var state = {
    open: false,
    liveVoiceMode: false,
    autoSpeakLive: true,
    whisperMuted: false,
    tab: 'guide', // 'guide' | 'mentor' | 'quiz' | 'tools' | 'cit' | 'sbar'
    lang: 'th',
    guideStepView: 1,
    history: [],
    busy: false,
    speaking: false,
    listening: false,
    mood: 'happy',
    aiOverrideMood: null,
    nextAutoMoodAt: 6.0,
    posX: 12,
    posY: 420,
    dragging: false,
    dragMoved: 0,
    dragStartX: 0,
    dragStartY: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    moveVelX: 0,
    moveVelY: 0,
    hovering: false,
    lastPetX: 0,
    petScore: 0,
    lastTapTs: 0,
    lookX: 0,
    lookY: 0,
    targetLookX: 0,
    targetLookY: 0,
    squish: 0,
    squishVel: 0,
    hopY: 0,
    hopVel: 0,
    spinAngle: 0,
    spinVel: 0,
    meltAmount: 0,
    blush: 0,
    mitosisActive: false,
    mitosisPhase: 0,
    mitosisProgress: 0,
    blinkTimer: 0,
    blinking: false,
    sleepBubblePhase: 0,
    fftLow: 0,
    fftMid: 0,
    fftHigh: 0,
    fftEnergy: 0,
    calcSex: 'male',
    calcHeight: 168,
    calcUrine: 120,
    calcNa: 142,
    bdChecks: {},
    citRunning: false,
    citStartTs: 0,
    sbar: {
      ageSex: 'ชาย 32 ปี (Zero-PII)',
      abo: 'O+',
      dx: 'Severe TBI • Suspected Brain Death',
      gcs: 'GCS E1V1M1 (3T), Pupils 5mm fixed',
      vitals: 'MAP 72 mmHg, HR 86, Temp 36.8°C',
      labs: 'Na+ 143, Cr 0.9, UO 110 mL/hr'
    },
    quiz: {
      items: [],
      idx: 0,
      picked: null,
      score: 0,
      done: false,
      focusMod: null
    },
    anatomyCtx: null,
    skillLabCtx: null,
    lastLiveCaption: '',
    lastLiveCards: null
  };

  var nodes = [];
  for (var ni = 0; ni < NODE_COUNT; ni++) nodes.push({ rOff: 0, rVel: 0 });

  var internalBubbles = [];
  for (var bi = 0; bi < 10; bi++) {
    internalBubbles.push({
      ox: (Math.random() - 0.5) * 1.15,
      oy: (Math.random() - 0.5) * 1.15,
      oz: 0.45 + Math.random() * 0.55, // Depth factor for 3D parallax
      r: 1.1 + Math.random() * 2.3,
      spd: 0.22 + Math.random() * 0.36,
      wob: Math.random() * Math.PI * 2
    });
  }

  var sparkles = [];
  for (var si = 0; si < 8; si++) {
    sparkles.push({
      angle: (si / 8) * Math.PI * 2,
      dist: 0.35 + (si % 3) * 0.042,
      size: 3.4 + (si % 3) * 1.6,
      speed: (0.42 + si * 0.07) * (si % 2 === 0 ? 1 : -1),
      phase: si * 1.15
    });
  }

  var waterBeads = [];
  var floorRipples = [];
  var dripPhase = 0;
  var whisperTimer = null;
  var toastTimer = null;
  var citInterval = null;
  var revealTimer = null;
  var voiceAudio = null;
  var voiceToken = 0;
  var speechRec = null;
  var sfxCtx = null;
  var fftCtx = null;
  var fftAnalyser = null;
  var fftSourceConnected = false;
  var fftBins = null;
  var answerCache = {};

  try {
    voiceAudio = new Audio();
    voiceAudio.playsInline = true;
    voiceAudio.crossOrigin = 'anonymous';
  } catch (_) {}

  // ==========================================================================
  // 3. CORE UTILITIES, LIVE CONTEXT INSPECTOR & RICH CLINICAL CARD PARSER
  // ==========================================================================
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function detectLang() {
    try {
      var dl = String(document.documentElement.getAttribute('lang') || '').toLowerCase();
      if (dl === 'en' || dl === 'th') return dl;
      var saved = String(localStorage.getItem('rjcloud_lang_v2') || '').toLowerCase();
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
  }

  function isDarkTheme() {
    return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
  }

  function getWorkerUrl() {
    var cfg = global.RJCLOUD_CONFIG || {};
    return String(cfg.gatewayUrl || DEFAULT_WORKER_URL).trim();
  }

  function copyTextSafe(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = String(text || '');
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;left:-9999px;';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function getSfxCtx() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!sfxCtx) sfxCtx = new AC();
    if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(function () {});
    return sfxCtx;
  }

  function playWaterBloop(pitch) {
    try {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + 0.004;
      var m = Number(pitch) || 1.0;
      var osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300 * m, t0);
      osc.frequency.exponentialRampToValueAtTime(840 * m, t0 + 0.08);
      osc.frequency.exponentialRampToValueAtTime(540 * m, t0 + 0.14);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.030, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.15);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.16);
    } catch (_) {}
  }

  function playVortexSfx() {
    try {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + 0.005;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var st = t0 + idx * 0.045;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, st);
        osc.frequency.exponentialRampToValueAtTime(hz * 1.12, st + 0.13);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.020, st + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.16);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(st); osc.stop(st + 0.18);
      });
    } catch (_) {}
  }

  function playSageChimeSfx() {
    try {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + 0.005;
      [880, 1318.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var st = t0 + idx * 0.055;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(hz, st);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.016, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.28);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(st); osc.stop(st + 0.30);
      });
    } catch (_) {}
  }

  // Real-Time WebAudio FFT Binding for 3D Liquid Surface Morphing
  function ensureVoiceFftConnected() {
    if (fftSourceConnected || !voiceAudio) return;
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!fftCtx) fftCtx = new AC();
      if (fftCtx.state === 'suspended') fftCtx.resume().catch(function () {});
      var src = fftCtx.createMediaElementSource(voiceAudio);
      fftAnalyser = fftCtx.createAnalyser();
      fftAnalyser.fftSize = 128;
      fftAnalyser.smoothingTimeConstant = 0.72;
      src.connect(fftAnalyser);
      fftAnalyser.connect(fftCtx.destination);
      fftBins = new Uint8Array(fftAnalyser.frequencyBinCount);
      fftSourceConnected = true;
    } catch (_) {
      fftAnalyser = null;
    }
  }

  function sampleAudioFft(sec) {
    if (state.speaking && fftAnalyser && fftBins) {
      try {
        fftAnalyser.getByteFrequencyData(fftBins);
        var l = 0, m = 0, h = 0;
        for (var i = 1; i <= 6; i++) l += fftBins[i];
        for (var j = 7; j <= 20; j++) m += fftBins[j];
        for (var k = 21; k <= 44; k++) h += fftBins[k];
        var low = (l / (6 * 255));
        var mid = (m / (14 * 255));
        var high = (h / (24 * 255));
        var energy = Math.min(1, low * 0.45 + mid * 0.45 + high * 0.25);
        if (energy > 0.02) {
          state.fftLow += (low - state.fftLow) * 0.35;
          state.fftMid += (mid - state.fftMid) * 0.35;
          state.fftHigh += (high - state.fftHigh) * 0.35;
          state.fftEnergy += (energy - state.fftEnergy) * 0.35;
          return;
        }
      } catch (_) {}
    }
    // Graceful organic harmonic envelope when using SpeechSynthesis or Mic Listening
    if (state.speaking || state.listening) {
      var base = state.listening ? 0.42 : 0.56;
      var wL = base * (0.55 + 0.45 * Math.abs(Math.sin(sec * 7.2)));
      var wM = base * (0.45 + 0.55 * Math.abs(Math.sin(sec * 11.4 + 1.1)));
      var wH = base * (0.35 + 0.65 * Math.abs(Math.cos(sec * 16.2 + 2.3)));
      state.fftLow += (wL - state.fftLow) * 0.28;
      state.fftMid += (wM - state.fftMid) * 0.28;
      state.fftHigh += (wH - state.fftHigh) * 0.28;
      state.fftEnergy += (((wL + wM + wH) / 3) - state.fftEnergy) * 0.28;
    } else {
      state.fftLow *= 0.86;
      state.fftMid *= 0.86;
      state.fftHigh *= 0.86;
      state.fftEnergy *= 0.86;
    }
  }

  function getLearnerSnapshot() {
    var u = null;
    try {
      var raw = localStorage.getItem('rjcloud_user_v2') || localStorage.getItem('rjcloud_user');
      if (raw) u = JSON.parse(raw);
      if (!u) {
        var stRaw = localStorage.getItem('rjcloud_organ_state_v2027');
        if (stRaw) {
          var parsed = JSON.parse(stRaw);
          if (parsed && parsed.user) u = parsed.user;
        }
      }
    } catch (_) {}

    if (!u || typeof u !== 'object') {
      return { signedIn: false, license: '', currentStep: 1, studyPct: 0, examSetId: 0 };
    }

    var doneLen = Array.isArray(u.completedLessons) ? u.completedLessons.length : 0;
    var isExempt = Boolean(u.studyHoursExempt || u.isExemptHours || u.userType === 'เทียบโอน');
    var studyPct = isExempt ? 100 : Math.min(100, Math.round((doneLen / 20) * 100));
    var preDone = Boolean(u.pretest && u.pretest !== '-');
    var labDone = Boolean(u.skillLabPassed || Number(u.skillLabLastScore || u.skillLabBestScore || 0) > 0);
    var postDone = Boolean(u.passed || u.status === 'ผ่าน' || Number(u.posttestPercent || 0) >= 80);
    var csatDone = Number(u.satisfactionScore || 0) >= 1;

    var curStep = 1;
    if (!preDone) curStep = 2;
    else if (studyPct < 50) curStep = 3;
    else if (studyPct < 70) curStep = 4;
    else if (studyPct < 80) curStep = 5;
    else if (!labDone) curStep = 6;
    else if (!postDone) curStep = 8;
    else if (!csatDone) curStep = 9;
    else curStep = 10;

    return {
      signedIn: true,
      license: String(u.license || u.id || '').trim(),
      currentStep: curStep,
      studyPct: studyPct,
      examSetId: Number(u.examSetId || 0)
    };
  }

  // Dimension 4: Live Page, Module & Post-Test Weak-Spot Inspector
  function getLiveAppContext() {
    var ctx = {
      screen: '',
      lessonId: 0,
      lessonTitleTH: '',
      lessonTitleEN: '',
      missedModules: [],
      failedPosttest: false,
      inSkillLab: String(global.location.pathname || '').toLowerCase().indexOf('aiskilllab') !== -1
    };
    try {
      if (global.RJCLOUD_LEARN_APP && typeof global.RJCLOUD_LEARN_APP.getState === 'function') {
        var st = global.RJCLOUD_LEARN_APP.getState();
        if (st) {
          ctx.screen = String(st.screen || '');
          if (st.screen === 'classroom' && Number(st.selectedLessonId) > 0) {
            ctx.lessonId = Number(st.selectedLessonId);
            if (global.RJCLOUD_CURRICULUM_20 && typeof global.RJCLOUD_CURRICULUM_20.getLessonById === 'function') {
              var mod = global.RJCLOUD_CURRICULUM_20.getLessonById(ctx.lessonId, st.remoteLessons);
              if (mod) {
                ctx.lessonTitleTH = String(mod.th || '');
                ctx.lessonTitleEN = String(mod.en || '');
              }
            }
          }
          if (st.examResult && st.examResult.examType === 'posttest' && !st.examResult.passed) {
            ctx.failedPosttest = true;
            var missedSet = {};
            (st.examResult.itemResults || []).forEach(function (it) {
              if (!it.isCorrect && it.moduleId) missedSet[it.moduleId] = true;
            });
            ctx.missedModules = Object.keys(missedSet).map(Number).slice(0, 4);
          }
        }
      }
    } catch (_) {}
    return ctx;
  }

  // Dimension 3: Extract Vital Clinical Target Pills & Lesson Deep-Links from AI Text
  function extractRichClinicalCards(text, isEn) {
    var raw = String(text || '');
    var vitals = [];
    var addVital = function (lbl, val, tone) {
      if (vitals.length >= 4) return;
      if (vitals.some(function (v) { return v.val === val; })) return;
      vitals.push({ lbl: lbl, val: val, tone: tone || 'ocean' });
    };

    if (/MAP\s*[≥>=]+\s*65|65\s*[–-]\s*90/i.test(raw)) addVital('MAP Target', '≥ 65 mmHg', 'teal');
    if (/PaCO[₂2]\s*[≥>=]+\s*60/i.test(raw)) addVital('Apnea Test', 'PaCO₂ ≥ 60', 'rose');
    if (/2\s*[–-]\s*4\s*°?C/i.test(raw)) addVital('Cold Chain', '2–4 °C', 'ocean');
    if (/Na[⁺+]?\s*(?:135\s*[–-]\s*150|<\s*150|<\s*155)/i.test(raw)) addVital('Serum Na⁺', '135–150 mEq/L', 'amber');
    if (/6\s*[–-]\s*8\s*(?:ชม\.|ชั่วโมง|h|hr)/i.test(raw)) addVital('Eye / Vt', '6–8', 'ocean');
    if (/4\s*[–-]\s*6\s*(?:ชม\.|ชั่วโมง|h|hr)/i.test(raw)) addVital('Heart/Lung CIT', '4–6 hrs', 'rose');
    if (/24\s*[–-]\s*36\s*(?:ชม\.|ชั่วโมง|h|hr)/i.test(raw)) addVital('Kidney CIT', '24–36 hrs', 'teal');
    if (/(?:32\s*\/\s*40|80%)/i.test(raw)) addVital('Pass Score', '≥ 32/40 (80%)', 'teal');
    if (/(?:6\s*(?:ชม\.|ชั่วโมง|h)|2\s*ครั้ง)/i.test(raw) && /(?:สมองตาย|brain\s*death|apnea)/i.test(raw)) addVital('Brain Death', '2 Exams ≥ 6h', 'rose');

    var links = [];
    var modMatch = raw.match(/(?:บทที่|บท\s*|Module\s*)(\d{1,2})/i);
    if (modMatch) {
      var mId = Math.max(1, Math.min(20, parseInt(modMatch[1], 10) || 1));
      var foundM = MODULE_TOPIC_MATCHERS.find(function (m) { return m.id === mId; });
      links.push({
        id: mId,
        label: foundM ? (isEn ? foundM.en : foundM.th) : (isEn ? ('Open Module ' + mId) : ('เปิดบทเรียนที่ ' + mId))
      });
    } else {
      for (var i = 0; i < MODULE_TOPIC_MATCHERS.length && links.length < 2; i++) {
        var mt = MODULE_TOPIC_MATCHERS[i];
        if (mt.re.test(raw)) {
          links.push({ id: mt.id, label: isEn ? mt.en : mt.th });
        }
      }
    }

    return { vitals: vitals, links: links };
  }

  function executeGuideNavigation(navAction) {
    var act = String(navAction || '');
    if (!act) return;
    if (act === 'skilllab') {
      if (String(global.location.pathname || '').toLowerCase().indexOf('aiskilllab') === -1) {
        global.location.href = './aiskilllab.html?lang=' + encodeURIComponent(state.lang);
      } else {
        close();
      }
      return;
    }
    if (act.indexOf('lesson:') === 0) {
      var num = parseInt(act.split(':')[1], 10) || 1;
      global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: 'lesson', lessonId: num } }));
      if (String(global.location.pathname || '').toLowerCase().indexOf('aiskilllab') !== -1) {
        global.location.href = './index.html?return=classroom&lang=' + encodeURIComponent(state.lang);
      }
      close();
      return;
    }
    if (act === 'pretest' || act === 'posttest' || act === 'certificate' || act === 'classroom') {
      global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: act } }));
      if (String(global.location.pathname || '').toLowerCase().indexOf('aiskilllab') !== -1) {
        global.location.href = './index.html?return=' + encodeURIComponent(act) + '&lang=' + encodeURIComponent(state.lang);
      }
      close();
    }
  }

  // ==========================================================================
  // 4. ANTI-SPOILER 3-QUESTION FLASH QUIZ ENGINE (USES NON-ASSIGNED KPI SETS)
  // ==========================================================================
  function buildFlashQuiz(focusModuleId) {
    var snap = getLearnerSnapshot();
    var assignedSet = snap.examSetId || 0;
    var pool = [];

    try {
      var eb = global.RJCLOUD_EXAM_BANK;
      if (eb && eb.EXAM_SETS) {
        [1, 2, 3].forEach(function (sid) {
          // Never pull from the learner's assigned KPI exam set so Post-test stays unspoiled
          if (assignedSet && sid === assignedSet) return;
          if (Array.isArray(eb.EXAM_SETS[sid])) pool = pool.concat(eb.EXAM_SETS[sid]);
        });
        if (pool.length === 0 && Array.isArray(eb.SET_2)) pool = eb.SET_2.slice();
      }
    } catch (_) {}

    if (pool.length === 0) pool = FALLBACK_QUIZ_ITEMS.slice();

    var filtered = focusModuleId
      ? pool.filter(function (q) { return Number(q.moduleId) === Number(focusModuleId); })
      : [];
    var source = filtered.length >= 2 ? filtered : pool;

    // Fisher-Yates shuffle
    var copy = source.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }

    state.quiz = {
      items: copy.slice(0, 3),
      idx: 0,
      picked: null,
      score: 0,
      done: false,
      focusMod: focusModuleId || null
    };
  }

  function startFlashQuiz(focusModuleId) {
    buildFlashQuiz(focusModuleId);
    state.liveVoiceMode = false;
    state.tab = 'quiz';
    if (!state.open) open('quiz');
    else {
      playSageChimeSfx();
      renderLiquidChat();
    }
  }

  // ==========================================================================
  // 5. BILINGUAL LEGACY MENTOR WIDGET SUPPRESSION
  // ==========================================================================
  function suppressLegacyMentorWidgets() {
    try {
      var legacySelectors = [
        '#rjAiMasterOrb', '#rjAiMasterBackdrop', '#rjMentorFab', '.rj-mentor-fab',
        '#clinicalMentorFab', '.clinical-mentor-fab', '#rjLegacyMentorBtn', '.rj-legacy-mentor-fab', '#rjmLegacyLauncher'
      ];
      legacySelectors.forEach(function (sel) {
        document.querySelectorAll(sel).forEach(function (el) {
          if (!el || el.id === 'rjmFab' || el.id === 'rjmLiquidChat' || el.id === 'rjmWhisper') return;
          el.style.setProperty('display', 'none', 'important');
        });
      });

      var legacyLabelRe = /^(?:พี่เลี้ยง\s*&\s*ถาม\s*AI|ถาม\s*AI|Mentor\s*&\s*Ask\s*AI|Guide\s*&\s*Ask\s*AI|Ask\s*AI\s*Mentor)$/i;
      document.querySelectorAll('body > button, body > div > button, [id*="mentor" i], [class*="mentor" i]').forEach(function (el) {
        if (!el || !el.isConnected) return;
        if (el.id === 'rjmFab' || (el.closest && (el.closest('#rjmLiquidChat') || el.closest('#rjmFab') || el.closest('header') || el.closest('nav')))) return;
        var cs = global.getComputedStyle ? global.getComputedStyle(el) : null;
        if (!cs || cs.position !== 'fixed') return;
        var txt = String(el.textContent || '').replace(/[^\u0E00-\u0E7Fa-zA-Z0-9& ]+/g, ' ').replace(/\s+/g, ' ').trim();
        if (legacyLabelRe.test(txt) || /Mentor\s*&\s*Ask\s*AI|พี่เลี้ยง\s*&\s*ถาม\s*AI/i.test(txt)) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    } catch (_) {}
  }

  // ==========================================================================
  // 6. VISIONOS LIQUID-CRYSTAL STYLESHEET INJECTION
  // ==========================================================================
  function injectStyles() {
    var old = document.getElementById('rjmUltraSlimeStyles');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var css = [
      '#rjmFab{position:fixed;left:10px;top:auto;width:' + HOST_SIZE + 'px;height:' + HOST_SIZE + 'px;padding:0;margin:0;border:none;background:transparent;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;z-index:148;display:flex;align-items:center;justify-content:center;outline:none;transition:transform 0.34s cubic-bezier(0.22,1,0.36,1);}',
      '#rjmFab:active{cursor:grabbing;}',
      '#rjmFab.is-live-voice{transform:scale(1.16);}',
      '#rjmSlimeCanvas{width:' + HOST_SIZE + 'px;height:' + HOST_SIZE + 'px;display:block;background:transparent;pointer-events:none;}',
      '#rjmWhisper{position:fixed;z-index:147;max-width:min(68vw,275px);padding:8px 26px 8px 13px;border-radius:20px 20px 20px 6px;background:rgba(255,255,255,0.90);backdrop-filter:blur(22px) saturate(195%);-webkit-backdrop-filter:blur(22px) saturate(195%);border:1.25px solid rgba(14,116,144,0.22);box-shadow:0 14px 32px -10px rgba(14,52,88,0.22);color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;font-size:11.5px;font-weight:500;line-height:1.42;pointer-events:auto;opacity:0;transform:translateY(6px) scale(0.95);transition:opacity 0.28s ease,transform 0.28s cubic-bezier(0.22,1,0.36,1);}',
      '#rjmWhisper:not(.is-show){pointer-events:none;}',
      '#rjmWhisper.is-show{opacity:1;transform:translateY(0) scale(1);}',
      'html[data-theme="dark"] #rjmWhisper{background:rgba(14,24,42,0.92);border-color:rgba(125,211,252,0.30);color:#f8fafc;box-shadow:0 16px 36px -10px rgba(0,0,0,0.72);}',
      '.rjm-wh-close{position:absolute;top:5px;right:6px;width:18px;height:18px;border:none;background:transparent;color:inherit;opacity:0.55;font-size:10px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;}',
      '.rjm-wh-close:hover{opacity:1;background:rgba(148,163,184,0.2);}',
      '#rjmEdgeAura{position:fixed;inset:0;z-index:190;pointer-events:none;opacity:0;padding:4px;background:linear-gradient(120deg,#0284c7,#38bdf8,#06b6d4,#14b8a6,#22d3ee,#0284c7);background-size:300% 300%;-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;filter:drop-shadow(0 0 18px rgba(56,189,248,0.55));transition:opacity 0.4s ease;}',
      '@keyframes rjmEdgeFlow{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}',
      'body.rjm-ai-active #rjmEdgeAura{opacity:0.92;animation:rjmEdgeFlow 3.2s ease infinite;}',
      '#rjmLiquidChat{position:fixed;z-index:196;width:min(94vw,430px);max-height:min(76dvh,590px);display:flex;flex-direction:column;gap:7px;padding:0;margin:0;background:transparent;border:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;color:#0f172a;animation:rjmPopIn 0.24s cubic-bezier(0.22,1,0.36,1) both;}',
      '#rjmLiquidChat.is-live-stage{width:min(92vw,368px);}',
      '#rjmLiquidChat.hidden{display:none !important;}',
      'html[data-theme="dark"] #rjmLiquidChat{color:#f8fafc;}',
      '@keyframes rjmPopIn{from{opacity:0;transform:translateY(10px) scale(0.96)}to{opacity:1;transform:translateY(0) scale(1)}}',
      '.rjm-float-row{display:flex;align-items:center;gap:4px;flex-wrap:wrap;}',
      '.rjm-stream{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:2px 2px 4px;scrollbar-width:none;}',
      '.rjm-stream::-webkit-scrollbar{display:none;}',
      '.rjm-water-chip{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:30px;padding:4px 9px;border-radius:9999px;background:rgba(255,255,255,0.86);backdrop-filter:blur(22px) saturate(195%);-webkit-backdrop-filter:blur(22px) saturate(195%);border:1.25px solid rgba(14,116,144,0.20);box-shadow:0 6px 16px -6px rgba(14,52,88,0.18),inset 0 1px 0 rgba(255,255,255,0.96);color:#0f172a;font-size:10.5px;font-weight:600;cursor:pointer;white-space:nowrap;transition:transform 0.14s ease,border-color 0.18s ease,background 0.18s ease,color 0.18s ease;}',
      '.rjm-water-chip:hover:not(:disabled){transform:translateY(-1px);border-color:#0284c7;color:#0284c7;}',
      '.rjm-water-chip.is-active{background:linear-gradient(135deg,#0284c7 0%,#06b6d4 58%,#14b8a6 100%);border-color:rgba(255,255,255,0.55);color:#ffffff !important;box-shadow:0 8px 20px -6px rgba(2,132,199,0.50);}',
      '.rjm-water-chip.is-live-pill{background:linear-gradient(135deg,rgba(2,132,199,0.14),rgba(20,184,166,0.18));border-color:rgba(2,132,199,0.48);color:#0284c7;}',
      'html[data-theme="dark"] .rjm-water-chip{background:rgba(16,28,48,0.84);border-color:rgba(125,211,252,0.24);color:#e2e8f0;box-shadow:0 8px 18px -6px rgba(0,0,0,0.56);}',
      'html[data-theme="dark"] .rjm-water-chip.is-live-pill{color:#38bdf8;border-color:rgba(56,189,248,0.55);}',
      '.rjm-water-card{border-radius:22px;padding:12px 14px;background:rgba(255,255,255,0.90);backdrop-filter:blur(26px) saturate(210%);-webkit-backdrop-filter:blur(26px) saturate(210%);border:1.25px solid rgba(14,116,144,0.20);box-shadow:0 16px 36px -12px rgba(14,52,88,0.22),inset 0 1px 0 rgba(255,255,255,0.98);color:#0f172a;}',
      'html[data-theme="dark"] .rjm-water-card{background:rgba(14,24,42,0.90);border-color:rgba(125,211,252,0.26);color:#f8fafc;box-shadow:0 18px 40px -10px rgba(0,0,0,0.72);}',
      '.rjm-water-msg{max-width:90%;padding:10px 13px;border-radius:19px;font-size:12.5px;line-height:1.54;white-space:pre-wrap;word-break:break-word;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);}',
      '.rjm-msg-ai{background:rgba(255,255,255,0.92);border:1.25px solid rgba(14,116,144,0.20);color:#0f172a;border-bottom-left-radius:6px;box-shadow:0 12px 26px -10px rgba(14,52,88,0.18);}',
      'html[data-theme="dark"] .rjm-msg-ai{background:rgba(14,24,42,0.92);border-color:rgba(125,211,252,0.24);color:#f8fafc;}',
      '.rjm-msg-user{background:linear-gradient(135deg,#0284c7 0%,#06b6d4 55%,#14b8a6 100%);color:#ffffff;border:1px solid rgba(255,255,255,0.40);border-bottom-right-radius:6px;box-shadow:0 10px 24px -8px rgba(2,132,199,0.45);}',
      '.rjm-vital-strip{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;}',
      '.rjm-vital-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;font-size:10.5px;font-weight:700;font-family:"SF Mono","JetBrains Mono",monospace;border:1px solid rgba(2,132,199,0.28);background:rgba(2,132,199,0.10);color:#0369a1;}',
      '.rjm-vital-pill.is-teal{border-color:rgba(13,148,136,0.32);background:rgba(20,184,166,0.12);color:#0f766e;}',
      '.rjm-vital-pill.is-rose{border-color:rgba(225,29,72,0.30);background:rgba(244,63,94,0.10);color:#be123c;}',
      '.rjm-vital-pill.is-amber{border-color:rgba(217,119,6,0.32);background:rgba(245,158,11,0.12);color:#b45309;}',
      'html[data-theme="dark"] .rjm-vital-pill{background:rgba(56,189,248,0.16);color:#7dd3fc;border-color:rgba(125,211,252,0.32);}',
      'html[data-theme="dark"] .rjm-vital-pill.is-teal{background:rgba(45,212,191,0.16);color:#5eead4;}',
      'html[data-theme="dark"] .rjm-vital-pill.is-rose{background:rgba(251,113,133,0.16);color:#fda4af;}',
      'html[data-theme="dark"] .rjm-vital-pill.is-amber{background:rgba(251,191,36,0.16);color:#fde68a;}',
      '.rjm-deeplink-card{display:inline-flex;align-items:center;justify-content:space-between;gap:8px;margin-top:5px;padding:6px 11px;border-radius:14px;background:linear-gradient(135deg,rgba(2,132,199,0.12),rgba(20,184,166,0.14));border:1px solid rgba(2,132,199,0.35);color:#0369a1;font-size:11px;font-weight:700;cursor:pointer;transition:transform 0.14s ease,box-shadow 0.18s ease;}',
      '.rjm-deeplink-card:hover{transform:translateY(-1px);box-shadow:0 8px 18px -6px rgba(2,132,199,0.34);}',
      'html[data-theme="dark"] .rjm-deeplink-card{color:#7dd3fc;border-color:rgba(56,189,248,0.42);}',
      '.rjm-water-input-bar{display:flex;align-items:center;gap:6px;padding:5px 6px;border-radius:9999px;background:rgba(255,255,255,0.92);backdrop-filter:blur(24px) saturate(200%);-webkit-backdrop-filter:blur(24px) saturate(200%);border:1.25px solid rgba(14,116,144,0.24);box-shadow:0 12px 28px -10px rgba(14,52,88,0.22);}',
      'html[data-theme="dark"] .rjm-water-input-bar{background:rgba(14,24,42,0.92);border-color:rgba(125,211,252,0.28);}',
      '.rjm-water-inp{flex:1;min-width:0;border:none;background:transparent;color:inherit;font-size:13px;padding:6px 6px;outline:none;}',
      '.rjm-water-send{width:36px;height:36px;border-radius:9999px;border:none;background:linear-gradient(135deg,#0284c7,#06b6d4,#14b8a6);color:#ffffff;font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 6px 16px -4px rgba(2,132,199,0.48);}',
      '.rjm-mini-field{width:100%;padding:7px 10px;border-radius:12px;border:1px solid rgba(14,116,144,0.22);background:rgba(241,245,249,0.85);color:#0f172a;font-size:12px;outline:none;}',
      'html[data-theme="dark"] .rjm-mini-field{background:rgba(22,36,58,0.88);border-color:rgba(125,211,252,0.24);color:#f8fafc;}',
      '@keyframes rjmMicSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}',
      '@keyframes rjmMicRipple{0%{transform:scale(0.92);opacity:0.86}100%{transform:scale(1.68);opacity:0}}',
      '.rjm-ambient-mic{position:relative;width:36px;height:36px;border-radius:9999px;border:none;background:transparent;color:#0284c7;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;isolation:isolate;transition:transform 0.16s ease,color 0.2s ease;}',
      '.rjm-ambient-mic.is-lg{width:62px;height:62px;}',
      '.rjm-ambient-mic::before{content:"";position:absolute;inset:-4px;border-radius:9999px;z-index:-2;background:conic-gradient(from 0deg,#0284c7,#38bdf8,#06b6d4,#2dd4bf,#0284c7);filter:blur(8px);opacity:0.25;transition:opacity 0.25s ease;}',
      '.rjm-ambient-mic::after{content:"";position:absolute;inset:0;border-radius:9999px;z-index:-1;background:#ffffff;box-shadow:0 6px 16px -4px rgba(15,23,42,0.26);transition:background 0.22s ease;}',
      '.rjm-ambient-mic.is-listening{color:#ffffff;transform:scale(1.06);}',
      '.rjm-ambient-mic.is-listening::before{opacity:1;animation:rjmMicSpin 1.4s linear infinite;}',
      '.rjm-ambient-mic.is-listening::after{background:linear-gradient(135deg,#0284c7,#06b6d4,#14b8a6);box-shadow:0 0 22px rgba(56,189,248,0.78);}',
      '.rjm-mic-ring{position:absolute;inset:0;border-radius:9999px;pointer-events:none;opacity:0;box-shadow:0 0 0 2.5px rgba(56,189,248,0.85);}',
      '.rjm-ambient-mic.is-listening .rjm-mic-ring{animation:rjmMicRipple 1.2s cubic-bezier(0.16,1,0.3,1) infinite;}',
      '@keyframes rjmSpecBar{0%,100%{transform:scaleY(0.28)}50%{transform:scaleY(1)}}',
      '.rjm-live-spec{display:inline-flex;align-items:center;justify-content:center;gap:4px;height:28px;}',
      '.rjm-live-spec span{width:3.5px;height:24px;border-radius:999px;background:linear-gradient(180deg,#38bdf8,#06b6d4,#14b8a6);transform:scaleY(0.25);transition:transform 0.16s ease;}',
      '.rjm-live-spec.is-active span{animation:rjmSpecBar 0.72s ease-in-out infinite;}',
      '.rjm-live-spec.is-active span:nth-child(2){animation-delay:0.10s;}.rjm-live-spec.is-active span:nth-child(3){animation-delay:0.20s;}.rjm-live-spec.is-active span:nth-child(4){animation-delay:0.30s;}.rjm-live-spec.is-active span:nth-child(5){animation-delay:0.40s;}.rjm-live-spec.is-active span:nth-child(6){animation-delay:0.50s;}.rjm-live-spec.is-active span:nth-child(7){animation-delay:0.60s;}',
      '.rjm-quiz-opt{width:100%;text-align:left;padding:8px 11px;border-radius:14px;border:1.25px solid rgba(14,116,144,0.20);background:rgba(248,250,252,0.86);color:inherit;font-size:11.5px;line-height:1.42;cursor:pointer;display:flex;align-items:flex-start;justify-content:space-between;gap:8px;transition:all 0.16s ease;}',
      '.rjm-quiz-opt:hover:not(:disabled){border-color:#0284c7;background:rgba(224,242,254,0.70);}',
      '.rjm-quiz-opt.is-correct{border-color:#059669;background:rgba(16,185,129,0.16);color:#047857;font-weight:600;}',
      '.rjm-quiz-opt.is-wrong{border-color:#e11d48;background:rgba(244,63,94,0.14);color:#be123c;}',
      'html[data-theme="dark"] .rjm-quiz-opt{background:rgba(22,36,58,0.82);border-color:rgba(125,211,252,0.22);}',
      'html[data-theme="dark"] .rjm-quiz-opt.is-correct{color:#6ee7b7;}',
      'html[data-theme="dark"] .rjm-quiz-opt.is-wrong{color:#fda4af;}',
      '.rjm-step-seg-row{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;}',
      '.rjm-step-seg{height:5px;border-radius:999px;background:rgba(148,163,184,0.32);}',
      '.rjm-step-seg.is-done{background:#10b981;}',
      '.rjm-step-seg.is-cur{background:linear-gradient(90deg,#0284c7,#14b8a6);box-shadow:0 0 8px rgba(6,182,212,0.65);}',
      '.rjm-step-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;}',
      '.rjm-step-pill{display:flex;align-items:center;gap:5px;padding:6px 8px;border-radius:12px;border:1px solid rgba(14,116,144,0.18);background:rgba(241,245,249,0.68);color:inherit;font-size:10.5px;font-weight:500;cursor:pointer;text-align:left;min-width:0;}',
      '.rjm-step-pill.is-view{background:linear-gradient(135deg,rgba(2,132,199,0.16),rgba(20,184,166,0.18));border-color:#0284c7;font-weight:700;}',
      'html[data-theme="dark"] .rjm-step-pill{background:rgba(22,36,58,0.72);border-color:rgba(125,211,252,0.20);}',
      '#rjmMiniToast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,14px);z-index:210;padding:8px 16px;border-radius:9999px;background:rgba(15,23,42,0.92);color:#e0f2fe;font-size:12px;font-weight:600;box-shadow:0 12px 28px rgba(0,0,0,0.4);opacity:0;pointer-events:none;transition:all 0.22s ease;}',
      '#rjmMiniToast.is-show{opacity:1;transform:translate(-50%,0);}',
      '@media print{#rjmFab,#rjmWhisper,#rjmLiquidChat,#rjmEdgeAura,#rjmMiniToast{display:none !important;}}'
    ].join('');

    var st = document.createElement('style');
    st.id = 'rjmUltraSlimeStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 7. POSITIONING ENGINE (DRAG ANYWHERE + STRICT VIEWPORT GUARD)
  // ==========================================================================
  function getSafeViewport() {
    var vv = global.visualViewport || null;
    var vw = Math.max(240, Math.round((vv && vv.width) || global.innerWidth || document.documentElement.clientWidth || 1024));
    var vh = Math.max(240, Math.round((vv && vv.height) || global.innerHeight || document.documentElement.clientHeight || 768));
    var offX = Math.round((vv && vv.offsetLeft) || 0);
    var offY = Math.round((vv && vv.offsetTop) || 0);
    return { vw: vw, vh: vh, offX: offX, offY: offY };
  }

  function clampSlimePos(x, y) {
    var vp = getSafeViewport();
    var margin = 10;
    var minX = vp.offX + margin;
    var minY = vp.offY + margin;
    var maxX = Math.max(minX, vp.offX + vp.vw - HOST_SIZE - margin);
    var maxY = Math.max(minY, vp.offY + vp.vh - HOST_SIZE - margin);
    var nx = Number.isFinite(Number(x)) ? Number(x) : minX;
    var ny = Number.isFinite(Number(y)) ? Number(y) : maxY;
    return {
      x: Math.max(minX, Math.min(maxX, Math.round(nx))),
      y: Math.max(minY, Math.min(maxY, Math.round(ny)))
    };
  }

  function enforceSlimeInBounds(shouldPersist) {
    var cl = clampSlimePos(state.posX, state.posY);
    var changed = (cl.x !== state.posX || cl.y !== state.posY);
    state.posX = cl.x;
    state.posY = cl.y;
    applySlimeAndFloatingPositions();
    if (changed && shouldPersist) saveSlimePosition();
  }

  function loadInitialPosition() {
    var vp = getSafeViewport();
    var defX = vp.offX + 10;
    var defY = Math.max(10, vp.offY + vp.vh - HOST_SIZE - 12);
    try {
      var raw = localStorage.getItem(POS_STORAGE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) {
          var cl = clampSlimePos(p.x, p.y);
          state.posX = cl.x; state.posY = cl.y; return;
        }
      }
    } catch (_) {}
    var clDef = clampSlimePos(defX, defY);
    state.posX = clDef.x; state.posY = clDef.y;
  }

  function saveSlimePosition() {
    try {
      var cl = clampSlimePos(state.posX, state.posY);
      state.posX = cl.x; state.posY = cl.y;
      localStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ x: cl.x, y: cl.y }));
    } catch (_) {}
  }

  function applySlimeAndFloatingPositions() {
    var vp = getSafeViewport();
    var cl = clampSlimePos(state.posX, state.posY);
    state.posX = cl.x; state.posY = cl.y;

    var fab = document.getElementById('rjmFab');
    if (fab) {
      fab.style.left = state.posX + 'px';
      fab.style.top = state.posY + 'px';
      fab.classList.toggle('is-live-voice', Boolean(state.open && state.liveVoiceMode));
    }

    var vw = vp.vw, vh = vp.vh;
    var centerX = state.posX + HOST_SIZE * 0.5;
    var centerY = state.posY + HOST_SIZE * 0.5;
    var onRightHalf = centerX > (vp.offX + vw * 0.5);
    var onTopHalf = centerY < (vp.offY + vh * 0.44);

    var wh = document.getElementById('rjmWhisper');
    if (wh) {
      var whW = Math.min(vw * 0.68, 275);
      var whLeft = onRightHalf
        ? Math.max(vp.offX + 10, state.posX - whW + 8)
        : Math.min(vp.offX + vw - whW - 10, state.posX + HOST_SIZE - 10);
      var whTop = Math.max(vp.offY + 12, Math.min(vp.offY + vh - 68, state.posY + 26));
      wh.style.left = Math.round(whLeft) + 'px';
      wh.style.top = Math.round(whTop) + 'px';
      wh.style.borderRadius = onRightHalf ? '20px 20px 6px 20px' : '20px 20px 20px 6px';
    }

    var chat = document.getElementById('rjmLiquidChat');
    if (chat) {
      var chatW = Math.min(vw * 0.94, state.liveVoiceMode ? 368 : 430);
      var chatLeft = onRightHalf
        ? Math.max(vp.offX + 12, Math.min(vp.offX + vw - chatW - 12, state.posX + HOST_SIZE - chatW))
        : Math.max(vp.offX + 12, Math.min(vp.offX + vw - chatW - 12, state.posX));
      chat.style.left = Math.round(chatLeft) + 'px';

      if (onTopHalf) {
        chat.style.bottom = 'auto';
        chat.style.top = Math.max(vp.offY + 12, Math.min(vp.offY + vh - 220, state.posY + HOST_SIZE - 2)) + 'px';
      } else {
        chat.style.top = 'auto';
        var bottomDist = Math.max(14, (vh - (state.posY - vp.offY)) + 4);
        chat.style.bottom = Math.min(vh - 180, bottomDist) + 'px';
      }
    }
  }

  // ==========================================================================
  // 8. DIMENSION 1: 3D LIQUID-CRYSTAL ORB RENDERER (REFRACTION + FFT + BIO-CORE)
  // ==========================================================================
  function showWhisper(text, ms) {
    var el = document.getElementById('rjmWhisper');
    if (!el || state.open || state.whisperMuted) return;
    applySlimeAndFloatingPositions();
    el.innerHTML = '<span>' + esc(text) + '</span><button type="button" class="rjm-wh-close" title="ปิดข้อความกระซิบ">✕</button>';
    var btn = el.querySelector('.rjm-wh-close');
    if (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        state.whisperMuted = true;
        hideWhisper();
      });
    }
    el.classList.add('is-show');
    clearTimeout(whisperTimer);
    whisperTimer = setTimeout(function () { el.classList.remove('is-show'); }, ms || 3400);
  }

  function hideWhisper() {
    var el = document.getElementById('rjmWhisper');
    if (el) el.classList.remove('is-show');
  }

  function showMiniToast(msg) {
    var el = document.getElementById('rjmMiniToast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2600);
  }

  function emitFloorRipple(strength) {
    floorRipples.push({ life: 0, maxR: 1.55 + (strength || 0.5) * 0.70 });
  }

  function emitHeartParticles(count) {
    var n = count || 4;
    for (var i = 0; i < n; i++) {
      waterBeads.push({
        x: 0.5 + (Math.random() - 0.5) * 0.24, y: 0.44 + (Math.random() - 0.5) * 0.12,
        vx: (Math.random() - 0.5) * 0.9, vy: -(1.2 + Math.random() * 1.3),
        r: 4.2 + Math.random() * 2.2, life: 1.0, kind: 'heart', gravity: -0.35
      });
    }
  }

  function impulseWaterSurface(strength, countDrops, withSpin) {
    state.squishVel = -(strength || 8.5);
    state.hopVel = Math.min(5.8, (strength || 8.5) * 0.52);
    if (withSpin) state.spinVel = 12.0;
    for (var i = 0; i < NODE_COUNT; i++) {
      nodes[i].rVel += (Math.random() - 0.5) * (strength || 8.5) * 0.50;
    }
    var n = countDrops || 8;
    for (var k = 0; k < n; k++) {
      var a = -Math.PI * 0.12 - Math.random() * Math.PI * 0.76;
      var sp = 1.5 + Math.random() * 2.9;
      waterBeads.push({
        x: 0.5 + (Math.random() - 0.5) * 0.20, y: 0.52 + (Math.random() - 0.5) * 0.12,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.85,
        r: 1.8 + Math.random() * 3.2, life: 1.0, kind: k % 3 === 0 ? 'star' : 'drop', gravity: 6.0
      });
    }
  }

  function triggerLiquidMitosis() {
    if (state.mitosisActive) return;
    state.mitosisActive = true;
    state.mitosisPhase = 0;
    state.mood = 'mitosis';
    emitFloorRipple(1.0);
    impulseWaterSurface(7.8, 11, false);
    playVortexSfx();
  }

  function drawDiamondStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.17, y - r * 0.17, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.17, y + r * 0.17, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.17, y + r * 0.17, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.17, y - r * 0.17, x, y - r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawWaterHeart(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.fillStyle = '#fb7185';
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 7;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.35);
    ctx.bezierCurveTo(-r * 0.9, -r * 0.35, -r * 0.45, -r * 1.1, 0, -r * 0.4);
    ctx.bezierCurveTo(r * 0.45, -r * 1.1, r * 0.9, -r * 0.35, 0, r * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawSmoothClosedContour(ctx, pts) {
    var len = pts.length;
    ctx.beginPath();
    ctx.moveTo((pts[len - 1].x + pts[0].x) * 0.5, (pts[len - 1].y + pts[0].y) * 0.5);
    for (var i = 0; i < len; i++) {
      var p0 = pts[i], p1 = pts[(i + 1) % len];
      ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5);
    }
    ctx.closePath();
  }

  function drawGreatSageMandala(ctx, cx, cy, baseR, sec, dark) {
    ctx.save();
    ctx.translate(cx, cy);
    var ringCol = dark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(2, 132, 199, 0.75)';
    var subCol = dark ? 'rgba(45, 212, 191, 0.80)' : 'rgba(13, 148, 136, 0.68)';

    ctx.save();
    ctx.rotate(sec * 1.05);
    ctx.strokeStyle = ringCol;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([9, 5, 2, 5]);
    ctx.beginPath(); ctx.arc(0, 0, baseR * 1.66, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = subCol;
    ctx.lineWidth = 1.1;
    for (var tri = 0; tri < 2; tri++) {
      ctx.beginPath();
      for (var v = 0; v < 3; v++) {
        var a = (v / 3) * Math.PI * 2 + (tri * Math.PI / 3);
        var vx = Math.cos(a) * baseR * 1.54, vy = Math.sin(a) * baseR * 1.54;
        if (v === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.rotate(-sec * 1.85);
    ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.78)' : 'rgba(2, 132, 199, 0.58)';
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(0, 0, baseR * 1.32, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function renderWaterSlime(sec, dt) {
    var cv = document.getElementById('rjmSlimeCanvas');
    if (!cv) return;
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var w = HOST_SIZE, h = HOST_SIZE;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    sampleAudioFft(sec);

    var activeMood = state.aiOverrideMood || state.mood;
    var dark = isDarkTheme();
    var baseR = w * 0.236;
    var floorY = h * 0.81;

    var cx = w * 0.5 + state.lookX * (w * 0.025);
    var breathY = Math.sin(sec * (activeMood === 'puddle_sleep' ? 1.3 : 2.5)) * (h * 0.018) * (1 - state.meltAmount * 0.7);
    var meltDropY = state.meltAmount * baseR * 0.44;
    var cy = h * 0.55 + breathY + meltDropY - state.hopY * (h * 0.060) + state.squish * (h * 0.036);

    // 1. Expanding Floor Ripple Rings
    for (var rIdx = floorRipples.length - 1; rIdx >= 0; rIdx--) {
      var fr = floorRipples[rIdx];
      fr.life += dt * 1.45;
      if (fr.life >= 1.0) { floorRipples.splice(rIdx, 1); continue; }
      var radX = baseR * (0.75 + fr.life * fr.maxR);
      ctx.save();
      ctx.strokeStyle = dark ? '#38bdf8' : '#0284c7';
      ctx.globalAlpha = (1 - fr.life) * 0.58;
      ctx.lineWidth = 1.8 * (1 - fr.life * 0.45);
      ctx.beginPath(); ctx.ellipse(w * 0.5, floorY, radX, radX * 0.27, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // 2. Soft Translucent Caustic Floor Shadow
    if (!state.dragging) {
      var shSc = Math.max(0.55, (1.0 - state.hopY * 0.14) * (1.0 + state.meltAmount * 0.36));
      ctx.save();
      var shGrad = ctx.createRadialGradient(cx, floorY, 2, cx, floorY, baseR * 1.32 * shSc);
      shGrad.addColorStop(0, dark ? 'rgba(56, 189, 248, 0.42)' : 'rgba(2, 132, 199, 0.28)');
      shGrad.addColorStop(0.55, dark ? 'rgba(20, 184, 166, 0.16)' : 'rgba(6, 182, 212, 0.10)');
      shGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
      ctx.fillStyle = shGrad;
      ctx.beginPath(); ctx.ellipse(cx, floorY, baseR * 1.22 * shSc, baseR * 0.27 * shSc, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 3. Thinking Mandala OR Real-Time FFT Speaking/Listening Aura Rings
    if (activeMood === 'thinking') {
      drawGreatSageMandala(ctx, cx, cy, baseR, sec, dark);
    } else if (activeMood === 'speaking' || state.listening || state.liveVoiceMode) {
      var ringCount = state.liveVoiceMode ? 4 : 3;
      for (var rg = 0; rg < ringCount; rg++) {
        var ph = (sec * (1.15 + state.fftEnergy * 0.9) + rg / ringCount) % 1.0;
        ctx.save();
        ctx.strokeStyle = rg % 2 === 0 ? (dark ? '#38bdf8' : '#0284c7') : (dark ? '#2dd4bf' : '#0d9488');
        ctx.globalAlpha = (1.0 - ph) * (0.42 + state.fftEnergy * 0.45);
        ctx.lineWidth = 1.6 + state.fftLow * 1.4;
        ctx.beginPath(); ctx.arc(cx, cy, baseR * (1.06 + ph * (0.72 + state.fftEnergy * 0.45)), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
    }

    // 4. Liquid Mitosis Vortex (5 Orbiting Crystal Orbs)
    if (state.mitosisProgress > 0.02) {
      var mp = state.mitosisProgress;
      var orbDist = baseR * 1.26 * mp;
      ctx.save();
      ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.55)' : 'rgba(14, 165, 233, 0.52)';
      ctx.lineWidth = Math.max(1.4, baseR * 0.20 * (1 - mp * 0.55));
      ctx.beginPath();
      for (var o = 0; o < 5; o++) {
        var oa = (o / 5) * Math.PI * 2 + sec * 5.2;
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(oa) * orbDist, cy + Math.sin(oa) * orbDist * 0.78);
      }
      ctx.stroke();
      for (var o2 = 0; o2 < 5; o2++) {
        var oa2 = (o2 / 5) * Math.PI * 2 + sec * 5.2;
        var ox2 = cx + Math.cos(oa2) * orbDist, oy2 = cy + Math.sin(oa2) * orbDist * 0.78;
        var orad = baseR * (0.27 + 0.15 * mp);
        var og = ctx.createRadialGradient(ox2 - orad * 0.3, oy2 - orad * 0.3, 1, ox2, oy2, orad);
        og.addColorStop(0, 'rgba(240, 253, 255, 0.96)');
        og.addColorStop(0.5, 'rgba(56, 189, 248, 0.88)');
        og.addColorStop(1, 'rgba(2, 132, 199, 0.92)');
        ctx.fillStyle = og;
        ctx.beginPath(); ctx.arc(ox2, oy2, orad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 1.3; ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Compute 24-Node Soft-Body Silhouette with Real-Time FFT Audio Harmonics
    var coreScale = 1.0 - state.mitosisProgress * 0.56;
    var meltX = 1.0 + state.meltAmount * 0.50;
    var meltY = 1.0 - state.meltAmount * 0.54;
    var fftBreath = state.fftLow * 0.095;
    var sqX = (1.0 + Math.sin(sec * 2.5) * 0.042 + state.squish * 0.15 + fftBreath) * meltX * coreScale;
    var sqY = (1.0 - Math.sin(sec * 2.5) * 0.042 - state.squish * 0.15 - fftBreath * 0.5) * meltY * coreScale;

    var pts = [];
    var lookAng = Math.atan2(state.lookY, state.lookX);
    var lookMag = Math.min(1, Math.hypot(state.lookX, state.lookY));
    var dragAng = Math.atan2(-state.moveVelY, -state.moveVelX);
    var dragMag = Math.min(18, Math.hypot(state.moveVelX, state.moveVelY));

    for (var i = 0; i < NODE_COUNT; i++) {
      var a = (i / NODE_COUNT) * Math.PI * 2;
      var cosA = Math.cos(a), sinA = Math.sin(a);
      var rx = baseR * (1.13 + (sinA > 0 ? sinA * 0.14 : 0)) * sqX;
      var ry = baseR * (0.95 + (sinA < 0 ? Math.abs(sinA) * 0.08 : 0)) * sqY;

      var earDiff = Math.atan2(Math.sin(a - (-0.42)), Math.cos(a - (-0.42)));
      var earBump = Math.exp(-(earDiff * earDiff) / 0.11) * (1 - state.meltAmount * 0.85) *
        (baseR * (0.34 + Math.sin(sec * 3.4) * 0.08 + (activeMood === 'excited' || activeMood === 'love' ? 0.14 : 0))) * coreScale;

      var dripDiff = Math.atan2(Math.sin(a - 2.25), Math.cos(a - 2.25));
      var dripBump = Math.exp(-(dripDiff * dripDiff) / 0.12) * baseR * (0.12 + Math.sin(sec * 2.1) * 0.05) * coreScale;

      var ptrPull = 0;
      if (state.hovering || lookMag > 0.2) {
        var pDiff = Math.atan2(Math.sin(a - lookAng), Math.cos(a - lookAng));
        ptrPull = Math.exp(-(pDiff * pDiff) / 0.24) * baseR * (state.hovering ? 0.17 : 0.07 * lookMag) * coreScale;
      }

      var dragTail = 0;
      if (dragMag > 1.2) {
        var dDiff = Math.atan2(Math.sin(a - dragAng), Math.cos(a - dragAng));
        dragTail = Math.exp(-(dDiff * dDiff) / 0.28) * (dragMag * 0.65);
      }

      // Multi-band FFT liquid surface ripple
      var baseWaveAmp = activeMood === 'speaking' || state.listening ? (0.042 + state.fftMid * 0.11) : (activeMood === 'thinking' ? 0.068 : 0.030);
      var surfWave = (
        Math.sin(a * 3.0 + sec * 4.6) * (0.58 + state.fftLow * 0.6) +
        Math.cos(a * 5.0 - sec * 3.4) * (0.32 + state.fftMid * 0.7) +
        Math.sin(a * 7.0 + sec * 8.2) * (state.fftHigh * 0.45)
      ) * baseR * baseWaveAmp * coreScale;

      pts.push({
        x: cx + cosA * (rx + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08),
        y: cy + sinA * (ry + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08)
      });
    }

    // 6. 3D Liquid-Crystal Body with Multi-Layer Glass Refraction
    ctx.save();
    if (Math.abs(state.spinAngle) > 0.005) {
      ctx.translate(cx, cy); ctx.rotate(state.spinAngle); ctx.translate(-cx, -cy);
    }

    // Outer ambient chromatic halo
    ctx.save();
    ctx.shadowColor = dark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(2, 132, 199, 0.48)';
    ctx.shadowBlur = dark ? 26 : 18;
    drawSmoothClosedContour(ctx, pts);

    var bodyGrad = ctx.createRadialGradient(
      cx - baseR * 0.28, cy - baseR * 0.36, baseR * 0.06,
      cx + baseR * 0.08, cy + baseR * 0.16, baseR * 1.52 * coreScale
    );
    if (state.open && state.tab === 'quiz') {
      bodyGrad.addColorStop(0.00, 'rgba(248, 254, 255, 0.98)');
      bodyGrad.addColorStop(0.28, 'rgba(125, 211, 252, 0.92)');
      bodyGrad.addColorStop(0.66, 'rgba(14, 165, 233, 0.86)');
      bodyGrad.addColorStop(1.00, 'rgba(13, 148, 136, 0.92)');
    } else {
      bodyGrad.addColorStop(0.00, 'rgba(244, 254, 255, 0.98)');
      bodyGrad.addColorStop(0.24, 'rgba(147, 224, 255, 0.90)');
      bodyGrad.addColorStop(0.60, 'rgba(14, 165, 233, 0.84)');
      bodyGrad.addColorStop(0.86, 'rgba(3, 105, 161, 0.90)');
      bodyGrad.addColorStop(1.00, 'rgba(12, 74, 110, 0.94)');
    }
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.restore();

    // 7. Clipped 3D Interior: Parallax Bio-Core + Caustic Lens + Contextual Props + Bubbles
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    ctx.clip();

    // 7a. Parallax Inner Bio-Core (shifts opposite to gaze for authentic 3D depth)
    var coreX = cx - state.lookX * baseR * 0.14;
    var coreY = cy + baseR * 0.14 - state.lookY * baseR * 0.10;
    var isMedCore = state.open && (state.tab === 'tools' || state.tab === 'cit');
    var coreRad = baseR * (0.72 + state.fftEnergy * 0.26) * coreScale;
    var innerGrad = ctx.createRadialGradient(coreX, coreY, baseR * 0.05, coreX, coreY, coreRad);
    if (isMedCore) {
      innerGrad.addColorStop(0, 'rgba(45, 212, 191, 0.72)');
      innerGrad.addColorStop(0.55, 'rgba(14, 165, 233, 0.36)');
      innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else if (state.liveVoiceMode || state.speaking || state.listening) {
      innerGrad.addColorStop(0, 'rgba(103, 232, 249, 0.76)');
      innerGrad.addColorStop(0.50, 'rgba(56, 189, 248, 0.40)');
      innerGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    } else {
      innerGrad.addColorStop(0, 'rgba(56, 189, 248, 0.48)');
      innerGrad.addColorStop(0.55, 'rgba(37, 99, 235, 0.34)');
      innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = innerGrad;
    ctx.beginPath(); ctx.ellipse(coreX, coreY, coreRad * meltX, coreRad * 0.80 * meltY, 0, 0, Math.PI * 2); ctx.fill();

    // 7b. Contextual Visual Prop inside Core: Live Mini ECG Pulse in ER/ICU or CIT tab!
    if (isMedCore && state.mitosisProgress < 0.3) {
      ctx.save();
      ctx.strokeStyle = 'rgba(204, 251, 241, 0.88)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      var ecgY = cy + baseR * 0.32;
      for (var ex = -baseR * 0.75; ex <= baseR * 0.75; ex += 2) {
        var u = ((ex / (baseR * 1.5)) + sec * 0.85) % 1.0;
        if (u < 0) u += 1.0;
        var spike = 0;
        if (u > 0.42 && u < 0.46) spike = -5.5;
        else if (u >= 0.46 && u < 0.50) spike = 3.2;
        else if (u >= 0.54 && u < 0.62) spike = -1.8;
        if (ex === -baseR * 0.75) ctx.moveTo(cx + ex, ecgY + spike);
        else ctx.lineTo(cx + ex, ecgY + spike);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 7c. Lower Refracted Glass Caustic Crescent (Key 3D Liquid Glass Cue)
    var caustX = cx + Math.sin(sec * 1.9) * baseR * 0.22;
    var caustY = cy + baseR * 0.46 * meltY;
    var cGrad = ctx.createRadialGradient(caustX, caustY, 1, caustX, caustY, baseR * 0.72 * coreScale);
    cGrad.addColorStop(0.0, 'rgba(236, 254, 255, 0.78)');
    cGrad.addColorStop(0.45, 'rgba(125, 211, 252, 0.34)');
    cGrad.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath(); ctx.ellipse(caustX, caustY, baseR * 0.72 * meltX * coreScale, baseR * 0.24 * coreScale, 0, 0, Math.PI * 2); ctx.fill();

    // 7d. Parallax Internal Rising Micro-Bubbles
    for (var b = 0; b < internalBubbles.length; b++) {
      var bub = internalBubbles[b];
      bub.oy -= bub.spd * dt * (activeMood === 'thinking' || activeMood === 'speaking' || state.listening ? 2.2 : 1.0);
      if (bub.oy < -0.95) { bub.oy = 0.92; bub.ox = (Math.random() - 0.5) * 1.15; }
      var pShiftX = -state.lookX * baseR * 0.16 * bub.oz;
      var bx = cx + pShiftX + (bub.ox + Math.sin(sec * 2.2 + bub.wob) * 0.10) * baseR * 0.70 * meltX * coreScale;
      var by = cy + bub.oy * baseR * 0.66 * meltY * coreScale;
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + (0.45 + bub.oz * 0.42).toFixed(2) + ')';
      ctx.fillStyle = 'rgba(224, 249, 255, ' + (0.20 + bub.oz * 0.24).toFixed(2) + ')';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(bx, by, bub.r * bub.oz * coreScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // 7e. Dual Specular Glass Highlights (Top-Left Soft Window + Top-Right Sharp Glint)
    var specGrad = ctx.createLinearGradient(cx - baseR * 0.4, cy - baseR * 0.65, cx + baseR * 0.3, cy - baseR * 0.15);
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
    specGrad.addColorStop(0.6, 'rgba(240, 253, 255, 0.42)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.ellipse(cx - baseR * 0.20 * meltX * coreScale, cy - baseR * 0.44 * meltY * coreScale, baseR * 0.42 * coreScale, baseR * 0.18 * meltY * coreScale, -0.32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.ellipse(cx + baseR * 0.28 * meltX * coreScale, cy - baseR * 0.46 * meltY * coreScale, baseR * 0.22 * coreScale, baseR * 0.095 * meltY * coreScale, 0.36, 0, Math.PI * 2);
    ctx.fill();

    if (state.meltAmount < 0.5) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.beginPath();
      ctx.ellipse(cx + baseR * 0.94 * coreScale, cy - baseR * 0.42 * coreScale, baseR * 0.09 * coreScale, baseR * 0.055 * coreScale, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 8. Prismatic Chromatic Dispersion Rim Outline (3D Glass Edge)
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    var prismGrad = ctx.createLinearGradient(
      cx + Math.cos(sec * 0.9) * baseR, cy + Math.sin(sec * 0.9) * baseR,
      cx - Math.cos(sec * 0.9) * baseR, cy - Math.sin(sec * 0.9) * baseR
    );
    prismGrad.addColorStop(0.00, 'rgba(255, 255, 255, 0.98)');
    prismGrad.addColorStop(0.35, 'rgba(125, 211, 252, 0.92)');
    prismGrad.addColorStop(0.68, 'rgba(45, 212, 191, 0.88)');
    prismGrad.addColorStop(1.00, 'rgba(196, 181, 253, 0.85)');
    ctx.strokeStyle = prismGrad;
    ctx.lineWidth = 2.1;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();

    // 9. Expressive Eyes-Only Face (Foreground Depth)
    if (state.mitosisProgress < 0.55) {
      var faceAlpha = 1.0 - (state.mitosisProgress / 0.55);
      var fx = cx + state.lookX * (baseR * 0.16) * coreScale;
      var fy = cy - baseR * 0.02 * meltY + state.lookY * (baseR * 0.09);
      var eyeSpread = baseR * 0.34 * coreScale;
      ctx.save();
      ctx.globalAlpha = faceAlpha;

      if (state.blush > 0.02 || activeMood === 'love' || state.liveVoiceMode) {
        var blAlpha = Math.max(state.blush, activeMood === 'love' ? 0.65 : (state.liveVoiceMode ? 0.34 : 0));
        ctx.fillStyle = 'rgba(251, 113, 133, ' + (blAlpha * 0.52).toFixed(2) + ')';
        [-1, 1].forEach(function (sd) {
          ctx.beginPath();
          ctx.ellipse(fx + sd * eyeSpread * 1.18, fy + baseR * 0.16 * coreScale, baseR * 0.13 * coreScale, baseR * 0.07 * coreScale, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.strokeStyle = 'rgba(7, 25, 58, 0.90)';
      ctx.fillStyle = 'rgba(7, 25, 58, 0.88)';
      ctx.lineWidth = Math.max(1.7, baseR * 0.074 * coreScale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (activeMood === 'thinking') {
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.moveTo(ex - baseR * 0.14, fy); ctx.lineTo(ex + baseR * 0.14, fy + sd * -baseR * 0.02); ctx.stroke();
        });
      } else if (activeMood === 'excited' || activeMood === 'love') {
        ctx.beginPath();
        ctx.moveTo(fx - eyeSpread - baseR * 0.11, fy - baseR * 0.09);
        ctx.lineTo(fx - eyeSpread + baseR * 0.09, fy);
        ctx.lineTo(fx - eyeSpread - baseR * 0.11, fy + baseR * 0.09);
        ctx.moveTo(fx + eyeSpread + baseR * 0.11, fy - baseR * 0.09);
        ctx.lineTo(fx + eyeSpread - baseR * 0.09, fy);
        ctx.lineTo(fx + eyeSpread + baseR * 0.11, fy + baseR * 0.09);
        ctx.stroke();
      } else if (activeMood === 'curious' || state.listening) {
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.ellipse(ex, fy, baseR * 0.09, state.blinking ? baseR * 0.015 : baseR * 0.118, 0, 0, Math.PI * 2); ctx.fill();
          if (!state.blinking) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(ex - baseR * 0.028, fy - baseR * 0.04, baseR * 0.032, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(7, 25, 58, 0.88)';
          }
        });
      } else if (activeMood === 'puddle_sleep') {
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.moveTo(ex - baseR * 0.13, fy); ctx.quadraticCurveTo(ex, fy + baseR * 0.09, ex + baseR * 0.13, fy); ctx.stroke();
        });
        state.sleepBubblePhase = (state.sleepBubblePhase + dt * 0.55) % 1.0;
        var sbSc = state.sleepBubblePhase < 0.82 ? (0.35 + (state.sleepBubblePhase / 0.82) * 0.65) : 0;
        if (sbSc > 0) {
          var sbr = baseR * 0.21 * sbSc;
          ctx.fillStyle = 'rgba(224, 249, 255, 0.58)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.arc(fx + baseR * 0.35, fy - baseR * 0.10 - sbr * 0.8, sbr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      } else {
        var bend = state.blinking ? baseR * 0.02 : (baseR * (0.15 + state.fftMid * 0.05));
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.moveTo(ex - baseR * 0.16, fy + baseR * 0.04); ctx.quadraticCurveTo(ex, fy - bend, ex + baseR * 0.16, fy + baseR * 0.04); ctx.stroke();
          ctx.lineWidth = Math.max(0.95, baseR * 0.038);
          ctx.beginPath(); ctx.moveTo(ex - sd * baseR * 0.09, fy + baseR * 0.07); ctx.lineTo(ex - sd * baseR * 0.16, fy + baseR * 0.12); ctx.stroke();
          ctx.lineWidth = Math.max(1.7, baseR * 0.074 * coreScale);
        });
      }
      ctx.restore();
    }
    ctx.restore();

    // 10. Falling Organic Droplet
    dripPhase = (dripPhase + dt * 0.42) % 1.0;
    if (dripPhase > 0.18 && dripPhase < 0.86 && state.meltAmount < 0.4 && !state.dragging) {
      var dy = cy + baseR * (0.94 + (dripPhase - 0.18) * 0.46);
      var dr = baseR * 0.105 * (1.0 - (dripPhase - 0.18) * 0.65);
      ctx.save();
      ctx.globalAlpha = Math.sin(((dripPhase - 0.18) / 0.68) * Math.PI) * 0.86;
      ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(cx - baseR * 0.40, dy, Math.max(1.3, dr), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // 11. Orbiting Diamond Sparkles (Golden tint in Quiz Coach Mode)
    var starCol = (state.open && state.tab === 'quiz') ? '#fbbf24' : (dark ? '#e0f2fe' : '#0284c7');
    for (var spI = 0; spI < sparkles.length; spI++) {
      var sp = sparkles[spI];
      var ang = sp.angle + sec * sp.speed * (activeMood === 'thinking' || state.liveVoiceMode ? 2.0 : 1.0);
      var sx = cx + Math.cos(ang) * (w * sp.dist);
      var sy = cy + Math.sin(ang) * (h * sp.dist * 0.86);
      var tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(sec * 2.8 + sp.phase), 2.0);
      drawDiamondStar(ctx, sx, sy, sp.size * (0.72 + tw * 0.38), starCol, tw * 0.86);
    }

    // 12. Splash Drops, Stars & Petting Hearts
    for (var bdI = waterBeads.length - 1; bdI >= 0; bdI--) {
      var bd = waterBeads[bdI];
      bd.x += bd.vx * dt * 0.22; bd.y += bd.vy * dt * 0.22;
      bd.vy += (bd.gravity !== undefined ? bd.gravity : 6.0) * dt;
      bd.life -= dt * (bd.kind === 'heart' ? 0.95 : 1.38);
      if (bd.life <= 0) { waterBeads.splice(bdI, 1); continue; }
      var bx2 = bd.x * w, by2 = bd.y * h;
      if (bd.kind === 'heart') drawWaterHeart(ctx, bx2, by2, bd.r * (0.7 + bd.life * 0.4), bd.life);
      else if (bd.kind === 'star') drawDiamondStar(ctx, bx2, by2, bd.r * 1.6 * bd.life, '#ffffff', bd.life);
      else {
        ctx.save();
        ctx.globalAlpha = bd.life * 0.88;
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(bx2, by2, bd.r * bd.life, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(bx2 - bd.r * 0.25, by2 - bd.r * 0.25, bd.r * 0.34 * bd.life, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
  }

  // ==========================================================================
  // 9. 24kHz VOICE TTS + REAL-TIME FFT + VOICE-FIRST LIVING MODE + MULTI-TURN AI
  // ==========================================================================
  function syncEdgeAura() {
    document.body.classList.toggle('rjm-ai-active', Boolean(state.busy || state.speaking || state.listening));
  }

  function stopVoice() {
    voiceToken += 1;
    state.speaking = false;
    if (state.aiOverrideMood === 'speaking') state.aiOverrideMood = null;
    syncEdgeAura();
    if (voiceAudio) { try { voiceAudio.onended = null; voiceAudio.onerror = null; voiceAudio.pause(); voiceAudio.currentTime = 0; } catch (_) {} }
    if ('speechSynthesis' in global) { try { global.speechSynthesis.cancel(); } catch (_) {} }
  }

  function pcmBase64ToWavUrl(b64, sr) {
    try {
      var clean = String(b64 || '').replace(/^data:audio\/[^;]+;base64,/i, '').replace(/[\r\n\s]+/g, '').replace(/-/g, '+').replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      var bin = atob(clean);
      var raw = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      if (raw.length > 44 && raw[0] === 0x52 && raw[1] === 0x49 && raw[8] === 0x57 && raw[9] === 0x41) {
        return URL.createObjectURL(new Blob([raw], { type: 'audio/wav' }));
      }
      var sampleRate = sr || 24000, dataLen = raw.byteLength - (raw.byteLength % 2);
      var buf = new ArrayBuffer(44 + dataLen), dv = new DataView(buf);
      var ws = function (o, s) { for (var j = 0; j < s.length; j++) dv.setUint8(o + j, s.charCodeAt(j)); };
      ws(0, 'RIFF'); dv.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 2, true);
      dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      ws(36, 'data'); dv.setUint32(40, dataLen, true);
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    } catch (_) { return ''; }
  }

  async function speakText24k(text) {
    var clean = String(text || '').replace(/[*#`_•]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return;
    stopVoice();
    ensureVoiceFftConnected();
    if (voiceAudio) { try { voiceAudio.src = SILENT_WAV; voiceAudio.play().catch(function () {}); } catch (_) {} }
    var myTok = ++voiceToken;
    state.speaking = true;
    state.aiOverrideMood = 'speaking';
    syncEdgeAura();
    impulseWaterSurface(7.2, 8, false);
    if (state.open) renderLiquidChat();

    var url = '';
    try {
      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', text: clean.slice(0, 520), voiceName: 'Sulafat' })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64) url = pcmBase64ToWavUrl(b64, 24000);
      }
    } catch (_) {}

    if (voiceToken !== myTok) return;
    if (url && voiceAudio) {
      await new Promise(function (res) { voiceAudio.onended = res; voiceAudio.onerror = res; voiceAudio.src = url; voiceAudio.play().catch(res); });
    } else if ('speechSynthesis' in global) {
      await new Promise(function (res) {
        try {
          var u = new SpeechSynthesisUtterance(clean.slice(0, 440));
          u.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
          u.onend = u.onerror = res;
          global.speechSynthesis.speak(u);
        } catch (_) { res(); }
      });
    }
    if (voiceToken === myTok) {
      state.speaking = false;
      state.aiOverrideMood = null;
      syncEdgeAura();
      if (state.open) renderLiquidChat();
    }
  }

  function toggleVoiceMic(fromLiveMode) {
    var isEn = state.lang === 'en';
    if (state.listening) {
      if (speechRec) { try { speechRec.stop(); } catch (_) {} }
      state.listening = false; syncEdgeAura(); renderLiquidChat(); return;
    }
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) { showMiniToast(isEn ? 'Voice input not supported in this browser.' : 'เบราว์เซอร์นี้ยังไม่รองรับไมค์เสียงค่ะ'); return; }
    stopVoice();
    speechRec = new SR();
    speechRec.lang = isEn ? 'en-US' : 'th-TH';
    speechRec.interimResults = false;
    speechRec.onstart = function () { state.listening = true; state.mood = 'curious'; syncEdgeAura(); renderLiquidChat(); };
    speechRec.onresult = function (ev) {
      var transcript = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : '';
      state.listening = false; syncEdgeAura();
      if (transcript.trim()) {
        askMentor(transcript.trim(), { autoSpeak: Boolean(fromLiveMode || state.liveVoiceMode) && state.autoSpeakLive });
      } else {
        renderLiquidChat();
      }
    };
    speechRec.onerror = speechRec.onend = function () { state.listening = false; syncEdgeAura(); renderLiquidChat(); };
    try { speechRec.start(); } catch (_) {}
  }

  function detectEcosystemCommand(q) {
    var low = String(q || '').toLowerCase();
    var modMatch = low.match(/(?:เปิดบทที่|เปิดบท\s*|ไปบทที่|open\s*module\s*)(\d{1,2})/i);
    if (modMatch) {
      var mNum = Math.max(1, Math.min(20, parseInt(modMatch[1], 10) || 1));
      global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: 'lesson', lessonId: mNum } }));
    } else if (/(เข้า\s*ai\s*skill\s*lab|เปิดห้องฝึก|ไปคุณฌิชา|open skill lab)/i.test(low)) {
      executeGuideNavigation('skilllab');
    } else if (/(ไปทำ\s*pre-?test|เปิด\s*pre-?test|ไปสอบก่อนเรียน)/i.test(low)) {
      executeGuideNavigation('pretest');
    } else if (/(ไปทำ\s*post-?test|เปิด\s*post-?test|ไปสอบหลังเรียน)/i.test(low)) {
      executeGuideNavigation('posttest');
    } else if (/(รับใบประกาศ|เปิดใบประกาศ|หนังสือรับรอง|open certificate)/i.test(low)) {
      executeGuideNavigation('certificate');
    }
  }

  function enforceFemaleThaiPersona(text) {
    var out = String(text || '');
    if (!out) return '';
    return out
      .replace(/นะครับผม|ครับผม/g, 'ค่ะ')
      .replace(/นะครับ/g, 'นะคะ')
      .replace(/ครับ/g, 'ค่ะ')
      .replace(/(^|[\s\n])ผม(?=(?:ขอ|ยินดี|เป็น|ช่วย|พร้อม|สามารถ|จะ|แนะนำ|ดูแล|ต้อง))/g, '$1น้องน้ำ');
  }

  function tryInstantReply(q, isEn, snap, liveCtx) {
    var clean = String(q || '').trim();
    var low = clean.toLowerCase();

    if (/^(?:สวัสดี(?:ครับ|ค่ะ|จ้า|จ๊ะ|นะ)?|หวัดดี(?:ครับ|ค่ะ)?|ดี(?:ครับ|ค่ะ|จ้า)|ทักทาย|ฮัลโหล|น้องน้ำ(?:ครับ|ค่ะ)?|hi+|hello+|hey+|good\s*(?:morning|afternoon|evening))[\s!?.~]*$/i.test(clean)) {
      var ctxHintTH = liveCtx.lessonId
        ? ('\nตอนนี้เห็นกำลังเปิดบทที่ ' + liveCtx.lessonId + ' อยู่ อยากให้น้องน้ำสรุปจุดออกสอบ หรือลองติวควิซ 3 ข้อได้เลยนะคะ')
        : ('\nตอนนี้ความคืบหน้าอยู่ที่ขั้น ' + snap.currentStep + '/10 มีข้อสงสัยด้านคลินิกหรืออยากลองโหมด “🎙️ คุยสด” ถามน้องน้ำได้เลยค่ะ');
      var ctxHintEN = liveCtx.lessonId
        ? (' I see you are studying Module ' + liveCtx.lessonId + '—want a quick exam recap or a 3-question quiz?')
        : (' You are currently at Step ' + snap.currentStep + '/10. Ask me anything or try Live Voice mode!');
      return isEn
        ? ('Hello! I’m Nong Nam, your female AI Clinical Co-Pilot at Rajavithi Hospital COE 💧' + ctxHintEN)
        : ('สวัสดีค่ะ! น้องน้ำ ผู้ช่วยคลินิก AI ประจำ รพ.ราชวิถี ยินดีดูแลนะคะ 💧' + ctxHintTH);
    }

    if (/^(?:ขอบคุณ(?:มาก)?(?:ครับ|ค่ะ|นะ|นะคะ|นะครับ)?|ขอบใจ(?:นะ)?|โอเค(?:ครับ|ค่ะ)?|รับทราบ(?:ครับ|ค่ะ)?|thanks?|thank\s*you|ok(?:ay)?|got\s*it)[\s!?.~]*$/i.test(clean)) {
      return isEn
        ? 'You’re very welcome! I’m right here whenever you want to review a lesson or practice a quick quiz 💧'
        : 'ยินดีมากเลยค่ะ! หากอยากให้ช่วยทบทวนบทไหนหรือลองติวควิซก่อนสอบ ทักน้องน้ำได้ตลอดเลยนะคะ 💧';
    }

    var cacheKey = (isEn ? 'en:' : 'th:') + (liveCtx.lessonId || 0) + ':' + low;
    if (answerCache[cacheKey]) return answerCache[cacheKey];
    return '';
  }

  // Dimension 5: Smooth Progressive Fluid Reveal (No abrupt wall-of-text jump)
  function startFluidReveal(msgIndex, fullText, isLiveCaption) {
    clearInterval(revealTimer);
    var text = String(fullText || '');
    if (text.length <= 24) return;
    var step = Math.max(4, Math.ceil(text.length / 26));
    var cursor = Math.min(text.length, step);

    var applyFrame = function () {
      var targetId = isLiveCaption ? 'rjmLiveCaptionText' : ('rjmMsgTxt_' + msgIndex);
      var node = document.getElementById(targetId);
      if (!node) { clearInterval(revealTimer); return; }
      node.textContent = text.slice(0, cursor) + (cursor < text.length ? ' 💧' : '');
      var stream = document.getElementById('rjmChatStream');
      if (stream) stream.scrollTop = stream.scrollHeight;
      if (cursor >= text.length) {
        clearInterval(revealTimer);
        revealTimer = null;
      } else {
        cursor = Math.min(text.length, cursor + step);
      }
    };
    applyFrame();
    revealTimer = setInterval(applyFrame, 26);
  }

  async function askMentor(questionText, opts) {
    var q = String(questionText || '').trim();
    if (!q || state.busy) return;
    var o = opts || {};
    var isEn = state.lang === 'en';
    var snap = getLearnerSnapshot();
    var liveCtx = getLiveAppContext();

    if (/^(?:ติวข้อสอบ|ติวควิซ|ลองถามควิซ|ถามควิซ|flash\s*quiz|start\s*quiz)/i.test(q)) {
      startFlashQuiz(liveCtx.lessonId || null);
      return;
    }

    if (!state.liveVoiceMode) state.tab = 'mentor';
    state.history.push({ role: 'user', text: q });
    state.busy = true;
    state.aiOverrideMood = 'thinking';
    syncEdgeAura();
    impulseWaterSurface(7.5, 8, false);
    emitFloorRipple(0.8);
    playSageChimeSfx();
    renderLiquidChat();

    detectEcosystemCommand(q);

    function finalizeReply(replyText) {
      var finalTxt = !isEn ? enforceFemaleThaiPersona(replyText) : replyText;
      var cards = extractRichClinicalCards(finalTxt, isEn);
      state.history.push({ role: 'ai', text: finalTxt, cards: cards });
      state.lastLiveCaption = finalTxt;
      state.lastLiveCards = cards;
      state.busy = false;
      state.aiOverrideMood = 'speaking';
      syncEdgeAura();
      impulseWaterSurface(8.8, 10, false);
      emitFloorRipple(0.85);
      playWaterBloop(1.10);
      renderLiquidChat();

      startFluidReveal(state.history.length - 1, finalTxt, state.liveVoiceMode);

      if (o.autoSpeak || (state.liveVoiceMode && state.autoSpeakLive)) {
        speakText24k(finalTxt);
      } else {
        setTimeout(function () {
          if (!state.speaking && !state.busy) {
            state.aiOverrideMood = null;
            state.mood = 'happy';
            syncEdgeAura();
          }
        }, 2600);
      }
    }

    // 1. Fast-Path Instant Response (~140 ms)
    var instantReply = tryInstantReply(q, isEn, snap, liveCtx);
    if (instantReply) {
      setTimeout(function () { finalizeReply(instantReply); }, 140);
      return;
    }

    // 2. Context-Aware Multi-Turn Prompt (Dimension 4)
    var ctxParts = [];
    if (snap.signedIn) ctxParts.push('Learner Step ' + snap.currentStep + '/10, Study ' + snap.studyPct + '%');
    if (liveCtx.lessonId) ctxParts.push('Currently studying Module ' + liveCtx.lessonId + ': ' + (isEn ? liveCtx.lessonTitleEN : liveCtx.lessonTitleTH));
    if (liveCtx.failedPosttest && liveCtx.missedModules.length) ctxParts.push('Recently missed Post-test items from Modules: ' + liveCtx.missedModules.join(', '));
    if (liveCtx.inSkillLab) ctxParts.push('Inside 3D AI Skill Lab (Khun Nicha SPIKES & Decoupling)');
    var ctxNote = ctxParts.length ? (' [' + ctxParts.join(' | ') + ']') : '';

    // Build 6-turn conversation memory transcript + native Gemini contents array
    var recentTurns = state.history.slice(-7, -1);
    var historyText = recentTurns.map(function (m) {
      return (m.role === 'user' ? 'Learner: ' : 'Nong Nam: ') + String(m.text || '').slice(0, 220);
    }).join('\n');
    var promptWithMemory = historyText
      ? ('Previous conversation (for continuity):\n' + historyText + '\n\nLatest question from learner:\n' + q)
      : q;

    var contentsPayload = recentTurns.map(function (m) {
      return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: String(m.text || '').slice(0, 260) }] };
    });
    contentsPayload.push({ role: 'user', parts: [{ text: q }] });

    var reply = '';
    try {
      var sysPrompt = isEn
        ? 'You are "Nong Nam", a warm, articulate FEMALE AI Clinical Co-Pilot at Rajavithi Hospital Organ Transplantation COE, Thailand. Always keep a friendly female persona. Remember prior turns naturally. Reply concisely (2–4 sharp bullet points with exact numeric clinical targets like MAP ≥ 65, PaCO₂ ≥ 60, 2–4°C when relevant), strictly Zero-PII.' + ctxNote
        : 'คุณคือ "น้องน้ำ" ผู้ช่วยคลินิก AI หญิง (เพศหญิง 100%) ประจำศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ รพ.ราชวิถี กฎเหล็ก: แทนตัวเองว่า "น้องน้ำ" และลงท้าย "ค่ะ / นะคะ" เสมอ ห้ามใช้คำว่า "ครับ / นะครับ / ผม" โดยเด็ดขาด ตอบต่อเนื่องจากบริบทบทสนทนาก่อนหน้าอย่างเป็นธรรมชาติ กระชับอ่านง่าย (2–4 ข้อสั้นๆ พร้อมระบุตัวเลขคลินิกสำคัญ เช่น MAP ≥ 65, PaCO₂ ≥ 60, 2–4°C เมื่อเกี่ยวข้อง) อ้างอิงมาตรฐานแพทยสภา สภากาชาดไทย ICU DMGs และ SPIKES & Decoupling (Zero-PII)' + ctxNote;

      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var reqTimer = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 9000) : null;

      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          task: 'mentor_fast',
          prompt: promptWithMemory,
          contents: contentsPayload,
          systemInstruction: sysPrompt,
          temperature: 0.3,
          maxOutputTokens: 440
        }),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (reqTimer) clearTimeout(reqTimer);
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        reply = String(d.reply || d.text || '').trim();
      }
    } catch (_) {}

    if (!reply) {
      var low = q.toLowerCase();
      if (/(สมองตาย|apnea|brain\s*death|lazarus)/i.test(low)) {
        reply = isEn
          ? '• Brain Death Prerequisites (Module 12): Known irreversible etiology, Temp ≥ 35–36°C, SBP ≥ 90–100 mmHg, zero sedatives/paralytics.\n• Apnea Test: No breathing at PaCO₂ ≥ 60 mmHg across 2 independent exams ≥ 6h apart.'
          : '• เงื่อนไขสมองตาย (บทที่ 12): ทราบสาเหตุถาวร, อุณหภูมิ ≥ 35–36°C, SBP ≥ 90–100 mmHg, ปลอดยากดประสาท/หย่อนกล้ามเนื้อ\n• Apnea Test: PaCO₂ ≥ 60 mmHg ยืนยัน 2 ครั้งห่างกัน ≥ 6 ชม. โดยคณะแพทย์อิสระค่ะ';
      } else if (/(dmg|icu|เบาจืด|na\+|di\b)/i.test(low)) {
        reply = isEn
          ? '• ICU DMGs (Module 13): MAP ≥ 65 mmHg, Temp 36–37.5°C, Urine 0.5–3 mL/kg/hr, Na⁺ 135–150 mEq/L, Vt 6–8 mL/kg IBW.\n• Central DI (>200–300 mL/hr, Sp.Gr <1.005): Give DDAVP / Vasopressin + hypotonic fluid.'
          : '• เป้าหมาย ICU DMGs (บทที่ 13): MAP ≥ 65 mmHg, อุณหภูมิ 36–37.5°C, ปัสสาวะ 0.5–3 mL/kg/hr, Na⁺ 135–150 mEq/L, Vt 6–8 mL/kg IBW\n• หากพบเบาจืด Central DI ให้รีบให้ DDAVP / Vasopressin ร่วมกับสารน้ำ Hypotonic ค่ะ';
      } else if (/(cit|cold|น้ำแข็ง|อุณหภูมิ|บรรจุ)/i.test(low)) {
        reply = isEn
          ? '• Cold Chain (Module 10): Triple sterile barrier in UW/HTK + melting crushed ice 2–4°C (never dry ice).\n• CIT: Heart/Lungs 4–6h | Liver 8–12h | Pancreas 12–18h | Kidneys 24–36h.'
          : '• Cold Chain (บทที่ 10): ถุงปลอดเชื้อ 3 ชั้น แช่ UW/HTK ในน้ำแข็งบดละลาย 2–4°C (ห้ามใช้น้ำแข็งแห้ง)\n• เวลาทอง CIT: หัวใจ–ปอด 4–6 ชม. | ตับ 8–12 ชม. | ตับอ่อน 12–18 ชม. | ไต 24–36 ชม. ค่ะ';
      } else {
        reply = isEn
          ? '• SPIKES & Decoupling (Module 11): Always separate brain-death notification from organ donation discussion and respect family autonomy unconditionally.\n• Tip: Tap “🎯 Quiz” to practice 3 quick exam questions anytime!'
          : '• หลัก SPIKES & Decoupling (บทที่ 11): แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคเสมอ ใช้ความเงียบเยียวยา และเคารพการตัดสินใจของครอบครัวค่ะ\n• สามารถกดแท็บ “🎯 ติว” เพื่อซ้อมควิซด่วน 3 ข้อได้ทุกเมื่อนะคะ';
      }
    }

    answerCache[(isEn ? 'en:' : 'th:') + (liveCtx.lessonId || 0) + ':' + q.toLowerCase()] = reply;
    finalizeReply(reply);
  }

  // ==========================================================================
  // 10. UI RENDERER: VOICE-FIRST LIVING STAGE + 6 UNIFIED TABS + RICH CARDS
  // ==========================================================================
  function renderAmbientMicBtnHtml(isEn, isLarge) {
    var titleTxt = state.listening
      ? (isEn ? 'Listening... tap to stop' : 'กำลังรับฟังเสียง... แตะเพื่อหยุด')
      : (isEn ? 'Speak with Nong Nam' : 'พูดคุยกับน้องน้ำด้วยเสียง');
    var icoSz = isLarge ? 26 : 16;
    return (
      '<button id="rjmMicBtn" type="button" class="rjm-ambient-mic' + (isLarge ? ' is-lg' : '') + (state.listening ? ' is-listening' : '') + '" aria-label="' + esc(titleTxt) + '" title="' + esc(titleTxt) + '">' +
        '<span class="rjm-mic-ring" aria-hidden="true"></span>' +
        '<svg viewBox="0 0 24 24" width="' + icoSz + '" height="' + icoSz + '" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<rect x="9" y="2.5" width="6" height="11.5" rx="3"></rect>' +
          '<path d="M5.5 10.5a6.5 6.5 0 0 0 13 0"></path>' +
          '<line x1="12" y1="17" x2="12" y2="21.5"></line>' +
          '<line x1="9" y1="21.5" x2="15" y2="21.5"></line>' +
        '</svg>' +
      '</button>'
    );
  }

  function renderRichCardsHtml(cards) {
    if (!cards) return '';
    var html = '';
    if (Array.isArray(cards.vitals) && cards.vitals.length > 0) {
      html += '<div class="rjm-vital-strip">' + cards.vitals.map(function (v) {
        return '<span class="rjm-vital-pill is-' + esc(v.tone) + '">' + esc(v.lbl) + ': ' + esc(v.val) + '</span>';
      }).join('') + '</div>';
    }
    if (Array.isArray(cards.links) && cards.links.length > 0) {
      html += '<div style="display:flex;flex-wrap:wrap;gap:5px;">' + cards.links.map(function (lk) {
        return '<button type="button" data-rjm-jump-mod="' + lk.id + '" class="rjm-deeplink-card"><span>📖 ' + esc(lk.label) + '</span><span>→</span></button>';
      }).join('') + '</div>';
    }
    return html;
  }

  function renderLiveVoiceStage(isEn, liveCtx) {
    var statusTxt = state.listening
      ? (isEn ? 'Listening to your voice...' : 'น้องน้ำกำลังตั้งใจฟังอยู่นะคะ...')
      : (state.busy
          ? (isEn ? 'Thinking clinically...' : 'น้องน้ำกำลังวิเคราะห์คำตอบให้ค่ะ...')
          : (state.speaking
              ? (isEn ? 'Speaking (24kHz Studio Voice)...' : 'น้องน้ำกำลังตอบเสียง 24kHz ค่ะ...')
              : (isEn ? 'Tap the glowing mic to speak with Nong Nam' : 'แตะปุ่มไมค์เพื่อพูดถามน้องน้ำได้เลยค่ะ')));

    var specActive = Boolean(state.listening || state.speaking || state.busy);
    var capTxt = state.lastLiveCaption || (isEn
      ? 'Live Voice Mode ready! Ask about Brain Death, ICU DMGs, Cold Chain, or the lesson on your screen.'
      : 'พร้อมคุยสดแล้วค่ะ! ลองพูดถามเรื่องสมองตาย, ICU DMGs, Cold Chain หรือให้สรุปบทที่เปิดอยู่ได้เลยนะคะ');

    var quickVoicePrompts = liveCtx.lessonId
      ? (isEn
          ? ['Summarize Module ' + liveCtx.lessonId, 'Exam focus for Module ' + liveCtx.lessonId]
          : ['สรุปจุดออกสอบบทที่ ' + liveCtx.lessonId, 'แนวทางปฏิบัติหน้างานบทที่ ' + liveCtx.lessonId])
      : (isEn
          ? ['Explain Brain Death prerequisites', 'What are ICU DMGs targets?']
          : ['สรุปเกณฑ์สมองตายสั้นๆ', 'เป้าหมาย ICU DMGs มีอะไรบ้าง']);

    return (
      '<div class="rjm-water-card" style="display:flex;flex-direction:column;align-items:center;gap:11px;text-align:center;padding:15px 16px;">' +
        '<div style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
          '<span style="font-size:11px;font-weight:700;color:#0284c7;">🎙️ ' + (isEn ? 'LIVE VOICE • NONG NAM 8.0' : 'โหมดคุยสดกับน้องน้ำ 8.0') + '</span>' +
          '<div style="display:flex;gap:5px;">' +
            '<button id="rjmExitLiveBtn" type="button" class="rjm-water-chip" style="min-height:26px;padding:2px 9px;font-size:10px;">💬 ' + (isEn ? 'Chat' : 'กลับโหมดแชต') + '</button>' +
            '<button id="rjmCloseBtn" type="button" class="rjm-water-chip" style="min-height:26px;width:26px;padding:0;">✕</button>' +
          '</div>' +
        '</div>' +

        '<div class="rjm-live-spec ' + (specActive ? 'is-active' : '') + '" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>' +

        '<div style="font-size:11.5px;font-weight:700;color:' + (state.listening ? '#0284c7' : 'inherit') + ';">' + esc(statusTxt) + '</div>' +

        '<div style="width:100%;text-align:left;padding:10px 12px;border-radius:16px;background:rgba(2,132,199,0.08);font-size:12px;line-height:1.52;max-height:145px;overflow-y:auto;">' +
          '<div id="rjmLiveCaptionText">' + esc(capTxt) + '</div>' +
          renderRichCardsHtml(state.lastLiveCards) +
        '</div>' +

        '<div style="display:flex;align-items:center;justify-content:center;gap:14px;padding:2px 0;">' +
          '<button id="rjmLiveAutoToggle" type="button" class="rjm-water-chip ' + (state.autoSpeakLive ? 'is-active' : '') + '" style="font-size:10.5px;">' +
            (state.autoSpeakLive ? '🔊 24kHz ON' : '🔇 24kHz OFF') +
          '</button>' +
          renderAmbientMicBtnHtml(isEn, true) +
          '<button id="rjmLiveStopVoice" type="button" class="rjm-water-chip" style="font-size:10.5px;" ' + (!state.speaking ? 'disabled style="opacity:0.45;"' : '') + '>■ ' + (isEn ? 'Stop' : 'หยุดพูด') + '</button>' +
        '</div>' +

        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:5px;">' +
          quickVoicePrompts.map(function (p) {
            return '<button type="button" data-rjm-live-ask="' + esc(p) + '" class="rjm-water-chip" style="min-height:26px;padding:2px 9px;font-size:10px;">✦ ' + esc(p) + '</button>';
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderLiquidChat() {
    var host = document.getElementById('rjmLiquidChat');
    if (!host || !state.open) return;
    host.classList.toggle('is-live-stage', Boolean(state.liveVoiceMode));
    applySlimeAndFloatingPositions();
    var isEn = state.lang === 'en';
    var liveCtx = getLiveAppContext();

    // Dimension 2: Voice-First Living Mode View
    if (state.liveVoiceMode) {
      host.innerHTML = renderLiveVoiceStage(isEn, liveCtx);
      var clsLive = host.querySelector('#rjmCloseBtn');
      if (clsLive) clsLive.addEventListener('click', close);
      var exLive = host.querySelector('#rjmExitLiveBtn');
      if (exLive) exLive.addEventListener('click', function () {
        state.liveVoiceMode = false;
        state.tab = 'mentor';
        playWaterBloop(1.0);
        renderLiquidChat();
      });
      var micL = host.querySelector('#rjmMicBtn');
      if (micL) micL.addEventListener('click', function () { toggleVoiceMic(true); });
      var autoT = host.querySelector('#rjmLiveAutoToggle');
      if (autoT) autoT.addEventListener('click', function () {
        state.autoSpeakLive = !state.autoSpeakLive;
        renderLiquidChat();
      });
      var stopL = host.querySelector('#rjmLiveStopVoice');
      if (stopL) stopL.addEventListener('click', function () { stopVoice(); renderLiquidChat(); });
      host.querySelectorAll('[data-rjm-live-ask]').forEach(function (b) {
        b.addEventListener('click', function () { askMentor(b.getAttribute('data-rjm-live-ask'), { autoSpeak: state.autoSpeakLive }); });
      });
      host.querySelectorAll('[data-rjm-jump-mod]').forEach(function (b) {
        b.addEventListener('click', function () { executeGuideNavigation('lesson:' + b.getAttribute('data-rjm-jump-mod')); });
      });
      return;
    }

    var topPillsHtml =
      '<div class="rjm-float-row" style="justify-content:space-between;flex-wrap:nowrap;">' +
        '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
          '<button id="rjmEnterLiveBtn" type="button" class="rjm-water-chip is-live-pill">🎙️ ' + (isEn ? 'Live' : 'คุยสด') + '</button>' +
          '<button type="button" data-rjm-tab="guide" class="rjm-water-chip ' + (state.tab === 'guide' ? 'is-active' : '') + '">🧭 ' + (isEn ? '10 Steps' : 'นำทาง') + '</button>' +
          '<button type="button" data-rjm-tab="mentor" class="rjm-water-chip ' + (state.tab === 'mentor' ? 'is-active' : '') + '">💧 ' + (isEn ? 'Ask AI' : 'ถาม AI') + '</button>' +
          '<button type="button" data-rjm-tab="quiz" class="rjm-water-chip ' + (state.tab === 'quiz' ? 'is-active' : '') + '">🎯 ' + (isEn ? 'Quiz' : 'ติว') + '</button>' +
          '<button type="button" data-rjm-tab="tools" class="rjm-water-chip ' + (state.tab === 'tools' ? 'is-active' : '') + '">🩺 ICU</button>' +
          '<button type="button" data-rjm-tab="cit" class="rjm-water-chip ' + (state.tab === 'cit' ? 'is-active' : '') + '">⏱️ CIT</button>' +
          '<button type="button" data-rjm-tab="sbar" class="rjm-water-chip ' + (state.tab === 'sbar' ? 'is-active' : '') + '">📞 SBAR</button>' +
        '</div>' +
        '<button id="rjmCloseBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;flex-shrink:0;" aria-label="ปิด">✕</button>' +
      '</div>';

    var bodyHtml = '';

    if (state.tab === 'guide') {
      var snap = getLearnerSnapshot();
      var viewN = Math.max(1, Math.min(10, Number(state.guideStepView) || snap.currentStep));
      var stObj = GUIDE_STEPS_10[viewN - 1] || GUIDE_STEPS_10[0];
      var segsHtml = GUIDE_STEPS_10.map(function (s) {
        var cls = 'rjm-step-seg' + (s.n < snap.currentStep ? ' is-done' : (s.n === snap.currentStep ? ' is-cur' : ''));
        return '<span class="' + cls + '"></span>';
      }).join('');

      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
              '<div style="font-size:11.5px;font-weight:700;">🧭 ' + (isEn ? 'Nong Nam Ultra 8.0 (10-Step Guide)' : 'ผู้ช่วยคลินิก น้องน้ำ 8.0 (นำทาง 10 ขั้น)') + '</div>' +
              '<span style="font-family:monospace;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(2,132,199,0.14);">' +
                (isEn ? ('Step ' + snap.currentStep + '/10') : ('ขั้นปัจจุบัน ' + snap.currentStep + '/10')) +
              '</span>' +
            '</div>' +
            '<div class="rjm-step-seg-row">' + segsHtml + '</div>' +
          '</div>' +

          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:8px;">' +
            '<div style="font-size:13px;font-weight:700;line-height:1.35;">' +
              (isEn ? ('Step ' + stObj.n + '/10: ' + esc(stObj.titleEN)) : ('ขั้นที่ ' + stObj.n + '/10: ' + esc(stObj.titleTH))) +
            '</div>' +
            '<div style="padding:8px 10px;border-radius:14px;background:rgba(2,132,199,0.10);font-size:12px;line-height:1.5;">' +
              '<div style="font-weight:700;font-size:11px;margin-bottom:2px;">💧 ' + (isEn ? 'What to do here' : 'ทำอะไรในขั้นนี้') + '</div>' +
              '<div>' + esc(isEn ? stObj.doEN : stObj.doTH) + '</div>' +
            '</div>' +
            '<div style="padding:8px 10px;border-radius:14px;background:rgba(20,184,166,0.12);font-size:11.5px;line-height:1.5;">' +
              '<div style="font-weight:700;font-size:11px;margin-bottom:2px;">✨ ' + (isEn ? 'Quick Tip' : 'เคล็ดลับให้ผ่านเร็ว') + '</div>' +
              '<div>' + esc(isEn ? stObj.tipEN : stObj.tipTH) + '</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;padding-top:2px;">' +
              '<button id="rjmGuideSpeakBtn" type="button" class="rjm-water-chip is-active" style="flex:1;min-height:34px;font-size:11px;">' +
                (state.speaking ? ('■ ' + (isEn ? 'Stop Audio' : 'หยุดเสียงอธิบาย')) : ('🔊 ' + (isEn ? 'Listen 24kHz' : 'ฟังเสียงอธิบายขั้นนี้ (24kHz)'))) +
              '</button>' +
              '<button id="rjmGuideGoBtn" type="button" class="rjm-water-chip" style="min-height:34px;font-size:11px;">' +
                esc(isEn ? stObj.actionLabelEN : stObj.actionLabelTH) +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:8px;padding:10px 12px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:5px;">' +
              '<button id="rjmGuidePrev" type="button" class="rjm-water-chip" ' + (viewN <= 1 ? 'disabled style="opacity:0.45;"' : '') + '>« ' + (isEn ? 'Prev' : 'ก่อนหน้า') + '</button>' +
              '<button id="rjmGuideMyStep" type="button" class="rjm-water-chip">🎯 ' + (isEn ? 'My Step (' + snap.currentStep + ')' : 'ขั้นปัจจุบันของฉัน') + '</button>' +
              '<button id="rjmGuideNext" type="button" class="rjm-water-chip" ' + (viewN >= 10 ? 'disabled style="opacity:0.45;"' : '') + '>' + (isEn ? 'Next' : 'ถัดไป') + ' »</button>' +
            '</div>' +
            '<div class="rjm-step-grid">' +
              GUIDE_STEPS_10.map(function (s) {
                var isDone = s.n < snap.currentStep;
                var isSel = s.n === viewN;
                return '<button type="button" data-guide-pick="' + s.n + '" class="rjm-step-pill ' + (isSel ? 'is-view' : '') + '">' +
                  '<span style="font-family:monospace;font-weight:700;opacity:0.85;">' + (isDone ? '✓' : (s.n + '.')) + '</span>' +
                  '<span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(isEn ? s.shortEN : s.shortTH) + '</span>' +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
        '<form id="rjmGuideQuickForm" class="rjm-water-input-bar">' +
          renderAmbientMicBtnHtml(isEn, false) +
          '<input id="rjmGuideQuickInp" type="text" class="rjm-water-inp" placeholder="' + (isEn ? 'Ask Nong Nam or tap Live Voice...' : 'พิมพ์ถามน้องน้ำ หรือกดปุ่ม 🎙️ คุยสด...') + '" autocomplete="off" />' +
          '<button type="submit" class="rjm-water-send">➤</button>' +
        '</form>';
    } else if (state.tab === 'mentor') {
      if (state.history.length === 0) {
        state.history.push({
          role: 'ai',
          text: isEn
            ? 'Hi! I’m Nong Nam Ultra 8.0 — your Living Clinical Co-Pilot 💧 I remember our conversation, highlight key clinical numbers, and can quiz you with 3 quick questions anytime!'
            : 'สวัสดีค่ะ น้องน้ำ Ultra 8.0 พร้อมดูแลแล้วนะคะ 💧 คุยต่อเนื่องได้ น้องน้ำจำบริบทบทสนทนา ดึงตัวเลขคลินิกสำคัญให้ดูชัดๆ และกด “🎙️ คุยสด” หรือ “🎯 ติว” 3 ข้อก่อนสอบได้เลยค่ะ'
        });
      }

      // Context-Aware Smart Quick Chips (Dimension 4)
      var chips = [];
      if (liveCtx.failedPosttest && liveCtx.missedModules.length > 0) {
        chips.push(isEn
          ? ('Review missed Modules ' + liveCtx.missedModules.join(', '))
          : ('ช่วยติวสรุปจุดที่พลาด บทที่ ' + liveCtx.missedModules.join(', ')));
      }
      if (liveCtx.lessonId) {
        chips.push(isEn ? ('Exam focus for Module ' + liveCtx.lessonId) : ('สรุปจุดออกสอบบทที่ ' + liveCtx.lessonId));
        chips.push(isEn ? ('Flash quiz for Module ' + liveCtx.lessonId) : ('ติวควิซบทที่ ' + liveCtx.lessonId));
      } else {
        chips.push(isEn ? 'Brain Death prerequisites' : 'เกณฑ์สมองตาย บท 12');
        chips.push(isEn ? 'ICU DMGs & Central DI' : 'เป้าหมาย ICU DMGs');
      }
      chips.push(isEn ? 'Cold Chain 2–4°C CIT' : 'Cold Chain 2–4°C CIT');
      chips.push(isEn ? 'Open AI Skill Lab' : 'เข้า AI Skill Lab');

      bodyHtml =
        (liveCtx.lessonId
          ? '<div style="font-size:10.5px;font-weight:600;padding:3px 10px;border-radius:999px;background:rgba(2,132,199,0.14);color:#0369a1;align-self:flex-start;">' +
              '📍 ' + (isEn ? ('Context: Module ' + liveCtx.lessonId) : ('บริบทปัจจุบัน: บทที่ ' + liveCtx.lessonId + (liveCtx.lessonTitleTH ? (' • ' + liveCtx.lessonTitleTH.slice(0, 26)) : ''))) +
            '</div>'
          : '') +
        '<div id="rjmChatStream" class="rjm-stream">' +
          state.history.map(function (m, idx) {
            var isU = m.role === 'user';
            return '<div style="display:flex;flex-direction:column;align-items:' + (isU ? 'flex-end' : 'flex-start') + ';gap:4px;">' +
              '<div class="rjm-water-msg ' + (isU ? 'rjm-msg-user' : 'rjm-msg-ai') + '">' +
                '<div id="rjmMsgTxt_' + idx + '">' + esc(m.text) + '</div>' +
                (!isU ? renderRichCardsHtml(m.cards) : '') +
              '</div>' +
              (!isU
                ? '<div style="display:flex;gap:4px;">' +
                    '<button type="button" data-rjm-speak="' + idx + '" class="rjm-water-chip" style="min-height:24px;padding:2px 9px;font-size:10px;">🔊 ' + (isEn ? '24kHz' : 'ฟัง 24kHz') + '</button>' +
                  '</div>'
                : '') +
            '</div>';
          }).join('') +
          (state.busy ? '<div class="rjm-water-msg rjm-msg-ai" style="font-size:12px;">💧 ' + (isEn ? 'Nong Nam is analyzing...' : 'น้องน้ำกำลังวิเคราะห์คำตอบคลินิกให้นะคะ...') + '</div>' : '') +
        '</div>' +
        '<div class="rjm-float-row" style="overflow-x:auto;flex-wrap:nowrap;">' +
          chips.map(function (c) {
            return '<button type="button" data-rjm-chip="' + esc(c) + '" class="rjm-water-chip" style="min-height:28px;padding:3px 10px;font-size:10.5px;">' + esc(c) + '</button>';
          }).join('') +
        '</div>' +
        '<form id="rjmLiquidForm" class="rjm-water-input-bar">' +
          renderAmbientMicBtnHtml(isEn, false) +
          '<input id="rjmLiquidInp" type="text" class="rjm-water-inp" placeholder="' + (isEn ? 'Ask Nong Nam (remembers conversation)...' : 'พิมพ์ถามน้องน้ำ (คุยต่อเนื่องได้เลย)...') + '" autocomplete="off" />' +
          '<button type="submit" class="rjm-water-send" ' + (state.busy ? 'disabled' : '') + '>➤</button>' +
        '</form>';
    } else if (state.tab === 'quiz') {
      if (!state.quiz.items || state.quiz.items.length === 0) {
        buildFlashQuiz(liveCtx.lessonId || null);
      }
      var qz = state.quiz;
      var letters = isEn ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];

      if (qz.done) {
        var passAll = qz.score === qz.items.length;
        bodyHtml =
          '<div class="rjm-stream">' +
            '<div class="rjm-water-card" style="text-align:center;display:flex;flex-direction:column;gap:10px;padding:18px 16px;">' +
              '<div style="font-size:11px;font-weight:700;color:#0284c7;">🎯 FLASH QUIZ COMPLETE • ZERO-SPOILER</div>' +
              '<div style="font-size:34px;font-weight:800;color:' + (passAll ? '#059669' : '#0284c7') + ';">' + qz.score + ' / ' + qz.items.length + '</div>' +
              '<div style="font-size:12.5px;line-height:1.5;">' +
                (passAll
                  ? (isEn ? 'Awesome! You nailed every clinical question—ready for your Post-test!' : 'เก่งมากเลยค่ะ! ตอบถูกครบทุกข้อ พร้อมลุย Post-test เต็มร้อยแล้วนะคะ 🎉')
                  : (isEn ? 'Great warm-up! Review the rationales or try another fresh 3-question set.' : 'ซ้อมได้ดีมากค่ะ! กดสุ่มชุดติวใหม่ 3 ข้อเพื่อทบทวนให้แม่นยิ่งขึ้นได้เลยนะคะ')) +
              '</div>' +
              '<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;padding-top:4px;">' +
                '<button id="rjmQuizRestart" type="button" class="rjm-water-chip is-active" style="min-height:36px;padding:6px 14px;">🔄 ' + (isEn ? 'New 3 Questions' : 'สุ่มชุดติวใหม่ 3 ข้อ') + '</button>' +
                '<button id="rjmQuizGoPost" type="button" class="rjm-water-chip" style="min-height:36px;padding:6px 14px;">📝 ' + (isEn ? 'Go to Post-test' : 'ไปสอบ Post-test →') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      } else {
        var curQ = qz.items[qz.idx];
        var optsArr = isEn ? (curQ.optionsEN || curQ.optionsTH) : (curQ.optionsTH || curQ.optionsEN);
        var answered = qz.picked !== null;
        bodyHtml =
          '<div class="rjm-stream">' +
            '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:9px;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
                '<span style="font-size:11px;font-weight:700;color:#0284c7;">🎯 ' + (isEn ? ('Flash Quiz ' + (qz.idx + 1) + '/' + qz.items.length) : ('ติวด่วนข้อที่ ' + (qz.idx + 1) + ' / ' + qz.items.length)) + '</span>' +
                '<span style="font-family:monospace;font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.14);color:#047857;">' + (isEn ? ('Score ' + qz.score) : ('ถูกแล้ว ' + qz.score)) + '</span>' +
              '</div>' +
              '<div style="font-size:12.5px;font-weight:700;line-height:1.48;">' + esc(isEn ? (curQ.qEN || curQ.qTH) : (curQ.qTH || curQ.qEN)) + '</div>' +
              '<div style="display:flex;flex-direction:column;gap:6px;">' +
                optsArr.map(function (op, oi) {
                  var cls = 'rjm-quiz-opt';
                  if (answered) {
                    if (oi === curQ.answer) cls += ' is-correct';
                    else if (oi === qz.picked) cls += ' is-wrong';
                  }
                  return '<button type="button" data-quiz-pick="' + oi + '" class="' + cls + '" ' + (answered ? 'disabled' : '') + '>' +
                    '<span><strong>' + (letters[oi] || 'A') + '.</strong> ' + esc(op) + '</span>' +
                    '<span>' + (answered && oi === curQ.answer ? '✓' : (answered && oi === qz.picked ? '✕' : '')) + '</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
              (answered
                ? '<div style="padding:8px 10px;border-radius:14px;background:rgba(2,132,199,0.10);font-size:11.5px;line-height:1.48;">' +
                    '💡 <strong>' + (isEn ? 'Rationale: ' : 'เฉลยเหตุผล: ') + '</strong>' + esc(isEn ? (curQ.explainEN || curQ.explainTH) : (curQ.explainTH || curQ.explainEN)) +
                  '</div>' +
                  '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding-top:2px;">' +
                    '<button type="button" data-rjm-jump-mod="' + (curQ.moduleId || 1) + '" class="rjm-water-chip" style="font-size:10.5px;">📖 ' + (isEn ? ('Mod ' + (curQ.moduleId || 1)) : ('ทบทวนบท ' + (curQ.moduleId || 1))) + '</button>' +
                    '<button id="rjmQuizNext" type="button" class="rjm-water-chip is-active" style="min-height:34px;padding:5px 14px;">' + (qz.idx + 1 >= qz.items.length ? (isEn ? 'See Score →' : 'ดูสรุปคะแนน →') : (isEn ? 'Next Question →' : 'ข้อถัดไป →')) + '</button>' +
                  '</div>'
                : '<div style="font-size:10px;opacity:0.68;">🛡️ ' + (isEn ? 'Anti-spoiler: pulls only from practice sets outside your paired KPI Post-test.' : 'ระบบป้องกันสปอยล์: สุ่มจากชุดฝึกนอกชุด KPI ที่ท่านต้องสอบจริงค่ะ') + '</div>') +
            '</div>' +
          '</div>';
      }
    } else if (state.tab === 'tools') {
      var hCm = Number(state.calcHeight) || 168;
      var ibw = Math.max(35, (state.calcSex === 'male' ? 50 : 45.5) + 0.91 * (hCm - 152.4));
      var diRisk = Number(state.calcUrine) >= 250 || Number(state.calcNa) >= 150;
      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:7px;">' +
            '<div style="font-size:11.5px;font-weight:700;">🫁 ' + (isEn ? 'ICU DMGs & IBW Tidal Volume' : 'คำนวณ ICU DMGs & IBW Vt (6–8 mL/kg)') + '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
              '<select id="rjmSex" class="rjm-mini-field"><option value="male" ' + (state.calcSex === 'male' ? 'selected' : '') + '>' + (isEn ? 'Male' : 'ชาย') + '</option><option value="female" ' + (state.calcSex === 'female' ? 'selected' : '') + '>' + (isEn ? 'Female' : 'หญิง') + '</option></select>' +
              '<input id="rjmHeight" type="number" class="rjm-mini-field" value="' + hCm + '" placeholder="Height cm" />' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:10.5px;">' +
              '<label>UO (mL/hr)<input id="rjmUrine" type="number" class="rjm-mini-field" value="' + state.calcUrine + '" /></label>' +
              '<label>Na⁺ (mEq/L)<input id="rjmNa" type="number" class="rjm-mini-field" value="' + state.calcNa + '" /></label>' +
            '</div>' +
            '<div style="font-size:12px;line-height:1.45;padding:7px 9px;border-radius:12px;background:rgba(2,132,199,0.14);">' +
              'IBW: <strong>' + ibw.toFixed(1) + ' kg</strong> • Vt: <strong>' + Math.round(ibw * 6) + '–' + Math.round(ibw * 8) + ' mL</strong><br/>' +
              '<strong style="color:' + (diRisk ? '#e11d48' : '#059669') + ';">' + (diRisk ? '⚠️ เตือน Central DI! พิจารณา DDAVP / Vasopressin' : '✓ อยู่ในเกณฑ์ DMGs (MAP ≥ 65, Na⁺ < 150)') + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:5px;">' +
            '<div style="font-size:11.5px;font-weight:700;">🧠 ' + (isEn ? 'Brain Death Checklist' : 'เช็กลิสต์เกณฑ์สมองตาย & Apnea Test') + '</div>' +
            BD_PREREQS.map(function (b) {
              var ck = Boolean(state.bdChecks[b.id]);
              return '<label style="display:flex;align-items:flex-start;gap:7px;font-size:11.5px;cursor:pointer;">' +
                '<input type="checkbox" data-rjm-bd="' + b.id + '" ' + (ck ? 'checked' : '') + ' style="margin-top:2px;accent-color:#0284c7;" />' +
                '<span style="' + (ck ? 'text-decoration:line-through;opacity:0.65;' : '') + '">' + esc(isEn ? b.en : b.th) + '</span></label>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (state.tab === 'cit') {
      var elSec = state.citStartTs ? Math.max(0, Math.floor((Date.now() - state.citStartTs) / 1000)) : 0;
      var elH = elSec / 3600;
      var clk = String(Math.floor(elSec / 3600)).padStart(2, '0') + ':' + String(Math.floor((elSec % 3600) / 60)).padStart(2, '0') + ':' + String(elSec % 60).padStart(2, '0');
      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="text-align:center;">' +
            '<div style="font-size:10px;font-weight:700;opacity:0.75;">COLD ISCHEMIA TIME (2–4°C)</div>' +
            '<div style="font-family:monospace;font-size:28px;font-weight:700;margin:4px 0;">' + clk + '</div>' +
            '<div style="display:flex;justify-content:center;gap:8px;">' +
              '<button id="rjmCitToggle" type="button" class="rjm-water-chip is-active">' + (state.citRunning ? '⏸ หยุด' : '▶ เริ่ม Cross-Clamp') + '</button>' +
              '<button id="rjmCitReset" type="button" class="rjm-water-chip">↺ Reset</button>' +
            '</div>' +
          '</div>' +
          CIT_ORGANS.map(function (o) {
            var pct = Math.min(100, Math.round((elH / o.maxH) * 100));
            var col = elH >= o.maxH ? '#e11d48' : (elH >= o.minH ? '#d97706' : '#059669');
            return '<div class="rjm-water-card" style="padding:8px 12px;">' +
              '<div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;margin-bottom:4px;"><span>' + o.icon + ' ' + esc(isEn ? o.en : o.th) + '</span><span style="font-family:monospace;color:' + col + ';">' + o.minH + '–' + o.maxH + 'h</span></div>' +
              '<div style="height:5px;border-radius:999px;background:rgba(148,163,184,0.28);overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:' + col + ';"></div></div>' +
            '</div>';
          }).join('') +
        '</div>';
    } else if (state.tab === 'sbar') {
      var sb = state.sbar;
      var compiled = '[ZERO-PII SBAR — ORGAN CLOUD 2.0]\nS: ' + sb.ageSex + ' • ' + sb.dx + '\nB: ' + sb.gcs + ' • ABO: ' + sb.abo + '\nA: ' + sb.vitals + ' | ' + sb.labs + '\nR: ประสานทีม TC ประเมิน Potential Donor & DMGs';
      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:6px;">' +
            '<div style="font-size:10.5px;font-weight:700;">🛡️ ZERO-PII SBAR (ห้ามกรอกชื่อหรือ HN ผู้ป่วย)</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"><input data-sbar="ageSex" class="rjm-mini-field" value="' + esc(sb.ageSex) + '" /><input data-sbar="abo" class="rjm-mini-field" value="' + esc(sb.abo) + '" /></div>' +
            '<input data-sbar="dx" class="rjm-mini-field" value="' + esc(sb.dx) + '" />' +
            '<input data-sbar="gcs" class="rjm-mini-field" value="' + esc(sb.gcs) + '" />' +
            '<input data-sbar="vitals" class="rjm-mini-field" value="' + esc(sb.vitals) + '" />' +
            '<input data-sbar="labs" class="rjm-mini-field" value="' + esc(sb.labs) + '" />' +
            '<pre style="margin:2px 0;padding:8px;border-radius:10px;font-size:10.5px;white-space:pre-wrap;background:rgba(2,132,199,0.12);">' + esc(compiled) + '</pre>' +
            '<div style="display:flex;gap:6px;"><button id="rjmCopySbar" type="button" class="rjm-water-chip" style="flex:1;">📋 คัดลอก SBAR</button><button id="rjmAuditSbar" type="button" class="rjm-water-chip is-active" style="flex:1;">✦ ให้ AI ตรวจ</button></div>' +
          '</div>' +
        '</div>';
    }

    host.innerHTML = topPillsHtml + bodyHtml;

    host.querySelector('#rjmCloseBtn').addEventListener('click', close);
    var enterLive = host.querySelector('#rjmEnterLiveBtn');
    if (enterLive) enterLive.addEventListener('click', startLiveVoice);

    host.querySelectorAll('[data-rjm-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-rjm-tab');
        if (state.tab === 'guide') state.guideStepView = getLearnerSnapshot().currentStep;
        if (state.tab === 'quiz' && (!state.quiz.items || state.quiz.items.length === 0)) {
          buildFlashQuiz(getLiveAppContext().lessonId || null);
        }
        playWaterBloop(1.06);
        renderLiquidChat();
      });
    });

    host.querySelectorAll('[data-rjm-jump-mod]').forEach(function (b) {
      b.addEventListener('click', function () {
        executeGuideNavigation('lesson:' + b.getAttribute('data-rjm-jump-mod'));
      });
    });

    if (state.tab === 'guide') {
      var snapNow = getLearnerSnapshot();
      var curV = Math.max(1, Math.min(10, Number(state.guideStepView) || snapNow.currentStep));
      var curStepObj = GUIDE_STEPS_10[curV - 1] || GUIDE_STEPS_10[0];

      var spkBtn = host.querySelector('#rjmGuideSpeakBtn');
      if (spkBtn) spkBtn.addEventListener('click', function () {
        if (state.speaking) { stopVoice(); renderLiquidChat(); return; }
        var scriptTxt = isEn
          ? ('Step ' + curStepObj.n + ' of 10: ' + curStepObj.titleEN + '. ' + curStepObj.doEN + ' Tip: ' + curStepObj.tipEN)
          : ('ขั้นที่ ' + curStepObj.n + ' จาก 10 เรื่อง ' + curStepObj.titleTH + ' ... ' + curStepObj.doTH + ' เคล็ดลับเพิ่มเติมคือ ' + curStepObj.tipTH);
        speakText24k(scriptTxt);
      });

      var goBtn = host.querySelector('#rjmGuideGoBtn');
      if (goBtn) goBtn.addEventListener('click', function () { playWaterBloop(1.16); executeGuideNavigation(curStepObj.navAction); });
      var prevB = host.querySelector('#rjmGuidePrev');
      if (prevB) prevB.addEventListener('click', function () { if (curV > 1) { state.guideStepView = curV - 1; playWaterBloop(0.95); renderLiquidChat(); } });
      var nextB = host.querySelector('#rjmGuideNext');
      if (nextB) nextB.addEventListener('click', function () { if (curV < 10) { state.guideStepView = curV + 1; playWaterBloop(1.12); renderLiquidChat(); } });
      var myB = host.querySelector('#rjmGuideMyStep');
      if (myB) myB.addEventListener('click', function () { state.guideStepView = getLearnerSnapshot().currentStep; playWaterBloop(1.18); renderLiquidChat(); });
      host.querySelectorAll('[data-guide-pick]').forEach(function (b) {
        b.addEventListener('click', function () { state.guideStepView = parseInt(b.getAttribute('data-guide-pick'), 10) || 1; playWaterBloop(1.06); renderLiquidChat(); });
      });
      var gMic = host.querySelector('#rjmMicBtn');
      if (gMic) gMic.addEventListener('click', function () { toggleVoiceMic(false); });
      var gForm = host.querySelector('#rjmGuideQuickForm');
      if (gForm) gForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var inp = host.querySelector('#rjmGuideQuickInp');
        var v = inp ? inp.value.trim() : '';
        if (v) { inp.value = ''; askMentor(v); }
      });
    } else if (state.tab === 'mentor') {
      var stream = host.querySelector('#rjmChatStream');
      if (stream) stream.scrollTop = stream.scrollHeight;
      host.querySelectorAll('[data-rjm-chip]').forEach(function (b) {
        b.addEventListener('click', function () { askMentor(b.getAttribute('data-rjm-chip')); });
      });
      host.querySelectorAll('[data-rjm-speak]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = state.history[parseInt(b.getAttribute('data-rjm-speak'), 10)];
          if (item && item.text) speakText24k(item.text);
        });
      });
      var micBtn = host.querySelector('#rjmMicBtn');
      if (micBtn) micBtn.addEventListener('click', function () { toggleVoiceMic(false); });
      var form = host.querySelector('#rjmLiquidForm');
      if (form) form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var inp = host.querySelector('#rjmLiquidInp');
        var v = inp ? inp.value.trim() : '';
        if (v) { inp.value = ''; askMentor(v); }
      });
    } else if (state.tab === 'quiz') {
      host.querySelectorAll('[data-quiz-pick]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (state.quiz.picked !== null) return;
          var oi = parseInt(b.getAttribute('data-quiz-pick'), 10);
          var curQ = state.quiz.items[state.quiz.idx];
          state.quiz.picked = oi;
          if (oi === curQ.answer) {
            state.quiz.score += 1;
            state.mood = 'excited';
            emitHeartParticles(3);
            playWaterBloop(1.26);
          } else {
            state.mood = 'curious';
            playWaterBloop(0.84);
          }
          renderLiquidChat();
        });
      });
      var qNext = host.querySelector('#rjmQuizNext');
      if (qNext) qNext.addEventListener('click', function () {
        if (state.quiz.idx + 1 >= state.quiz.items.length) state.quiz.done = true;
        else { state.quiz.idx += 1; state.quiz.picked = null; }
        playWaterBloop(1.08);
        renderLiquidChat();
      });
      var qRst = host.querySelector('#rjmQuizRestart');
      if (qRst) qRst.addEventListener('click', function () { startFlashQuiz(getLiveAppContext().lessonId || null); });
      var qPost = host.querySelector('#rjmQuizGoPost');
      if (qPost) qPost.addEventListener('click', function () { executeGuideNavigation('posttest'); });
    } else if (state.tab === 'tools') {
      var sx = host.querySelector('#rjmSex'), ht = host.querySelector('#rjmHeight'), uo = host.querySelector('#rjmUrine'), na = host.querySelector('#rjmNa');
      if (sx) sx.addEventListener('change', function () { state.calcSex = sx.value; renderLiquidChat(); });
      if (ht) ht.addEventListener('change', function () { state.calcHeight = Number(ht.value) || 168; renderLiquidChat(); });
      if (uo) uo.addEventListener('change', function () { state.calcUrine = Number(uo.value) || 0; renderLiquidChat(); });
      if (na) na.addEventListener('change', function () { state.calcNa = Number(na.value) || 140; renderLiquidChat(); });
      host.querySelectorAll('[data-rjm-bd]').forEach(function (c) {
        c.addEventListener('change', function () { state.bdChecks[c.getAttribute('data-rjm-bd')] = c.checked; renderLiquidChat(); });
      });
    } else if (state.tab === 'cit') {
      var tog = host.querySelector('#rjmCitToggle'), rst = host.querySelector('#rjmCitReset');
      if (tog) tog.addEventListener('click', function () {
        if (state.citRunning) { state.citRunning = false; clearInterval(citInterval); }
        else {
          if (!state.citStartTs) state.citStartTs = Date.now();
          state.citRunning = true; clearInterval(citInterval);
          citInterval = setInterval(function () { if (state.open && state.tab === 'cit') renderLiquidChat(); }, 1000);
        }
        renderLiquidChat();
      });
      if (rst) rst.addEventListener('click', function () { state.citRunning = false; state.citStartTs = 0; clearInterval(citInterval); renderLiquidChat(); });
    } else if (state.tab === 'sbar') {
      host.querySelectorAll('[data-sbar]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbar[inp.getAttribute('data-sbar')] = inp.value; });
      });
      var cp = host.querySelector('#rjmCopySbar'), au = host.querySelector('#rjmAuditSbar');
      if (cp) cp.addEventListener('click', function () {
        var pre = host.querySelector('pre');
        copyTextSafe(pre ? pre.textContent : '');
        showMiniToast(isEn ? '✓ Zero-PII SBAR copied!' : '✓ คัดลอก SBAR (Zero-PII) เรียบร้อยค่ะ');
      });
      if (au) au.addEventListener('click', function () {
        var pre = host.querySelector('pre');
        askMentor((isEn ? 'Review this Zero-PII SBAR:\n' : 'ช่วยตรวจความครบถ้วนของ SBAR นี้:\n') + (pre ? pre.textContent : ''));
      });
    }
  }

  // ==========================================================================
  // 11. DOM MOUNT, FREE 2D DRAG INTERACTION & VIEWPORT BOUNDARY GUARD
  // ==========================================================================
  function ensureDom() {
    suppressLegacyMentorWidgets();

    if (!document.getElementById('rjmEdgeAura')) {
      var aura = document.createElement('div');
      aura.id = 'rjmEdgeAura'; aura.setAttribute('aria-hidden', 'true');
      document.body.appendChild(aura);
    }
    if (!document.getElementById('rjmWhisper')) {
      var wh = document.createElement('div');
      wh.id = 'rjmWhisper'; wh.setAttribute('aria-live', 'polite');
      document.body.appendChild(wh);
    }
    if (!document.getElementById('rjmLiquidChat')) {
      var chat = document.createElement('section');
      chat.id = 'rjmLiquidChat'; chat.className = 'hidden';
      chat.setAttribute('role', 'dialog'); chat.setAttribute('aria-label', 'ผู้ช่วยคลินิก AI น้องน้ำ 8.0');
      document.body.appendChild(chat);
    }
    if (!document.getElementById('rjmMiniToast')) {
      var ts = document.createElement('div');
      ts.id = 'rjmMiniToast'; ts.setAttribute('role', 'status');
      document.body.appendChild(ts);
    }
    if (!document.getElementById('rjmFab')) {
      var fab = document.createElement('button');
      fab.id = 'rjmFab'; fab.type = 'button';
      fab.setAttribute('aria-label', 'เปิดผู้ช่วยคลินิก AI น้องน้ำ 8.0 (ลากย้ายได้ทั่วหน้าจอ)');
      fab.innerHTML = '<canvas id="rjmSlimeCanvas" width="264" height="264"></canvas>';
      document.body.appendChild(fab);
      wireSlimeInteractions(fab);
    }
  }

  function wireSlimeInteractions(fab) {
    global.addEventListener('pointermove', function (ev) {
      if (state.dragging) {
        var vp = getSafeViewport();
        var clampedPtrX = Math.max(vp.offX, Math.min(vp.offX + vp.vw, ev.clientX));
        var clampedPtrY = Math.max(vp.offY, Math.min(vp.offY + vp.vh, ev.clientY));
        var nextPos = clampSlimePos(clampedPtrX - state.dragOffsetX, clampedPtrY - state.dragOffsetY);
        state.moveVelX = (nextPos.x - state.posX) * 0.9;
        state.moveVelY = (nextPos.y - state.posY) * 0.9;
        state.posX = nextPos.x; state.posY = nextPos.y;
        state.dragMoved = Math.hypot(clampedPtrX - state.dragStartX, clampedPtrY - state.dragStartY);
        applySlimeAndFloatingPositions();
        return;
      }

      var sx = state.posX + HOST_SIZE * 0.5;
      var sy = state.posY + HOST_SIZE * 0.5;
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      var dist = Math.hypot(dx, dy);
      state.targetLookX = Math.max(-1, Math.min(1, dx / 220));
      state.targetLookY = Math.max(-1, Math.min(1, dy / 220));
      if (dist < 150 && !state.aiOverrideMood && state.mood === 'puddle_sleep') {
        state.mood = 'curious';
        impulseWaterSurface(5.2, 4, false);
      } else if (dist < 130 && !state.aiOverrideMood && state.mood === 'happy') {
        state.mood = 'curious';
      }
    }, { passive: true });

    fab.addEventListener('pointermove', function (ev) {
      if (state.dragging || state.aiOverrideMood) return;
      var rub = Math.abs(ev.clientX - state.lastPetX);
      state.lastPetX = ev.clientX;
      if (rub > 2 && rub < 32) {
        state.petScore += rub * 0.04;
        if (state.petScore > 1.8) {
          state.petScore = 0; state.mood = 'love'; state.blush = 1.0;
          impulseWaterSurface(5.5, 5, false); emitHeartParticles(4); playWaterBloop(1.30);
          setTimeout(function () { if (!state.aiOverrideMood && state.mood === 'love') state.mood = 'happy'; }, 2400);
        }
      }
    }, { passive: true });

    fab.addEventListener('pointerenter', function () {
      state.hovering = true;
      if (!state.aiOverrideMood && state.mood === 'puddle_sleep') state.mood = 'happy';
      impulseWaterSurface(4.8, 4, false);
    });
    fab.addEventListener('pointerleave', function () { state.hovering = false; });

    fab.addEventListener('pointerdown', function (ev) {
      state.dragging = true; state.dragMoved = 0;
      state.dragStartX = ev.clientX; state.dragStartY = ev.clientY;
      state.dragOffsetX = ev.clientX - state.posX; state.dragOffsetY = ev.clientY - state.posY;
      state.mood = 'curious';
      try { fab.setPointerCapture(ev.pointerId); } catch (_) {}
    });

    function onRelease() {
      if (!state.dragging) return;
      state.dragging = false;
      var wasMoved = state.dragMoved > 10;
      enforceSlimeInBounds(true);

      if (wasMoved) {
        saveSlimePosition();
        impulseWaterSurface(8.0, 9, false); emitFloorRipple(0.85); playWaterBloop(1.12);
        return;
      }

      var now = Date.now();
      if (now - state.lastTapTs < 330) {
        state.lastTapTs = 0;
        triggerLiquidMitosis();
        return;
      }
      state.lastTapTs = now;
      toggle();
    }

    fab.addEventListener('pointerup', onRelease);
    fab.addEventListener('pointercancel', onRelease);
    fab.addEventListener('lostpointercapture', onRelease);

    var onViewportAdjust = function () { enforceSlimeInBounds(true); };
    global.addEventListener('resize', onViewportAdjust, { passive: true });
    global.addEventListener('orientationchange', function () { setTimeout(onViewportAdjust, 180); }, { passive: true });
    if (global.visualViewport) {
      global.visualViewport.addEventListener('resize', onViewportAdjust, { passive: true });
      global.visualViewport.addEventListener('scroll', onViewportAdjust, { passive: true });
    }
  }

  function startPhysicsLoop() {
    var prevTs = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      var dt = Math.min(0.04, Math.max(0.001, (now - prevTs) * 0.001));
      prevTs = now;
      var sec = now * 0.001;

      if (!state.aiOverrideMood && !state.hovering && !state.dragging && !state.mitosisActive && !state.liveVoiceMode && sec >= state.nextAutoMoodAt) {
        var pool = ['happy', 'curious', 'puddle_sleep', 'excited', 'mitosis', 'happy'];
        var nextM = pool[Math.floor(Math.random() * pool.length)];
        state.nextAutoMoodAt = sec + 5.2 + Math.random() * 4.5;
        if (nextM === 'mitosis') triggerLiquidMitosis();
        else {
          state.mood = nextM;
          if (nextM === 'excited') impulseWaterSurface(8.4, 9, true);
          else if (nextM === 'curious') { state.targetLookX = (Math.random() - 0.5) * 1.4; state.targetLookY = -0.35; }
        }
      }

      if (state.mitosisActive) {
        state.mitosisPhase += dt * 0.46;
        if (state.mitosisPhase >= 1.0) {
          state.mitosisActive = false; state.mitosisProgress = 0; state.mood = 'happy';
          impulseWaterSurface(8.5, 9, false); emitFloorRipple(0.9);
        } else {
          state.mitosisProgress = Math.sin(state.mitosisPhase * Math.PI);
        }
      }

      var targetMelt = ((state.aiOverrideMood || state.mood) === 'puddle_sleep' && !state.dragging && !state.liveVoiceMode) ? 1.0 : 0.0;
      state.meltAmount += (targetMelt - state.meltAmount) * 0.06;
      state.moveVelX *= 0.84; state.moveVelY *= 0.84; state.blush *= 0.985;

      if (Math.abs(state.spinVel) > 0.04 || Math.abs(state.spinAngle) > 0.02) {
        state.spinAngle += state.spinVel * dt; state.spinVel *= 0.90;
        if (Math.abs(state.spinVel) < 0.25) {
          var snap = Math.round(state.spinAngle / (Math.PI * 2)) * Math.PI * 2;
          state.spinAngle += (snap - state.spinAngle) * 0.18;
          if (Math.abs(snap - state.spinAngle) < 0.01) { state.spinAngle = 0; state.spinVel = 0; }
        }
      }

      state.lookX += (state.targetLookX - state.lookX) * 0.10;
      state.lookY += (state.targetLookY - state.lookY) * 0.10;
      state.squishVel += (-state.squish * 135 - state.squishVel * 8.2) * dt;
      state.squish += state.squishVel * dt;

      state.hopVel -= 24.0 * dt; state.hopY += state.hopVel * dt;
      if (state.hopY < 0) {
        if (state.hopVel < -1.5) {
          state.squishVel += 5.4;
          emitFloorRipple(Math.min(1.0, Math.abs(state.hopVel) / 6.0));
        }
        state.hopY = 0; state.hopVel = 0;
      }

      for (var i = 0; i < NODE_COUNT; i++) {
        var prevN = nodes[(i - 1 + NODE_COUNT) % NODE_COUNT];
        var nextN = nodes[(i + 1) % NODE_COUNT];
        var nf = (prevN.rOff + nextN.rOff - 2 * nodes[i].rOff) * 44;
        nodes[i].rVel += (-nodes[i].rOff * 95 + nf - nodes[i].rVel * 6.2) * dt;
      }
      for (var j = 0; j < NODE_COUNT; j++) nodes[j].rOff += nodes[j].rVel * dt;

      state.blinkTimer += dt;
      if (state.blinkTimer > 3.8) state.blinking = true;
      if (state.blinkTimer > 3.95) { state.blinking = false; state.blinkTimer = 0; }

      renderWaterSlime(sec, dt);
    }
    requestAnimationFrame(tick);
  }

  // ==========================================================================
  // 12. PUBLIC API & ECOSYSTEM EVENT BRIDGES
  // ==========================================================================
  function open(tabName) {
    ensureDom();
    state.lang = detectLang();
    if (tabName === 'live') { startLiveVoice(); return; }
    state.liveVoiceMode = false;
    if (tabName && ['guide', 'mentor', 'quiz', 'tools', 'cit', 'sbar'].indexOf(tabName) !== -1) state.tab = tabName;
    if (state.tab === 'guide') state.guideStepView = getLearnerSnapshot().currentStep;
    state.open = true;
    hideWhisper();
    state.mood = 'excited';
    impulseWaterSurface(9.2, 10, false);
    emitFloorRipple(0.85);
    playWaterBloop(1.16);
    var chat = document.getElementById('rjmLiquidChat');
    if (chat) chat.classList.remove('hidden');
    enforceSlimeInBounds(false);
    renderLiquidChat();
    setTimeout(function () { if (!state.aiOverrideMood) state.mood = 'happy'; }, 900);
  }

  function startLiveVoice() {
    ensureDom();
    state.lang = detectLang();
    state.open = true;
    state.liveVoiceMode = true;
    hideWhisper();
    impulseWaterSurface(8.8, 9, false);
    emitFloorRipple(0.92);
    playSageChimeSfx();
    var chat = document.getElementById('rjmLiquidChat');
    if (chat) chat.classList.remove('hidden');
    enforceSlimeInBounds(false);
    renderLiquidChat();
  }

  function close() {
    state.open = false;
    state.liveVoiceMode = false;
    clearInterval(revealTimer);
    stopVoice();
    if (state.listening && speechRec) { try { speechRec.stop(); } catch (_) {} state.listening = false; }
    playWaterBloop(0.90);
    var chat = document.getElementById('rjmLiquidChat');
    if (chat) chat.classList.add('hidden');
    applySlimeAndFloatingPositions();
  }

  function toggle() {
    if (state.open) close();
    else open(state.tab);
  }

  function ask(q) {
    open('mentor');
    askMentor(q);
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'th';
    if (state.open) renderLiquidChat();
  }

  function boot() {
    try {
      state.lang = detectLang();
      state.guideStepView = getLearnerSnapshot().currentStep;
      injectStyles();
      loadInitialPosition();
      ensureDom();
      enforceSlimeInBounds(true);
      startPhysicsLoop();

      if (typeof MutationObserver !== 'undefined' && document.body) {
        var mo = new MutationObserver(function () { suppressLegacyMentorWidgets(); });
        mo.observe(document.body, { childList: true });
        setTimeout(function () { try { mo.disconnect(); } catch (_) {} }, 12000);
      }
      setTimeout(suppressLegacyMentorWidgets, 450);
      setTimeout(suppressLegacyMentorWidgets, 1800);

      global.addEventListener('rjcloud:lang-change', function (ev) {
        if (ev && ev.detail && ev.detail.lang) setLang(ev.detail.lang);
        suppressLegacyMentorWidgets();
      });
      global.addEventListener('rjcloud:skilllab-context', function (ev) {
        state.skillLabCtx = (ev && ev.detail) || null;
        if (ev && ev.detail && ev.detail.lang) setLang(ev.detail.lang);
      });

      setTimeout(function () {
        var snap = getLearnerSnapshot();
        var liveCtx = getLiveAppContext();
        enforceSlimeInBounds(false);
        impulseWaterSurface(6.5, 7, false);
        emitFloorRipple(0.75);
        var msg = liveCtx.lessonId
          ? (state.lang === 'en'
              ? ('Hi! I’m Nong Nam 8.0 — tap for Module ' + liveCtx.lessonId + ' tips, Live Voice, or a 3-Q quiz 💧')
              : ('สวัสดีค่ะ! น้องน้ำ 8.0 พร้อมสรุปบทที่ ' + liveCtx.lessonId + ', โหมด 🎙️ คุยสด หรือติว 3 ข้อนะคะ 💧'))
          : (state.lang === 'en'
              ? ('Hi! Nong Nam 8.0 (Step ' + snap.currentStep + '/10) — try Live Voice or 3-Q Flash Quiz 💧')
              : ('สวัสดีค่ะ! น้องน้ำ 8.0 (ขั้น ' + snap.currentStep + '/10) ลองโหมด 🎙️ คุยสด หรือ 🎯 ติว 3 ข้อได้นะคะ 💧'));
        showWhisper(msg, 4200);
      }, 1150);
    } catch (err) {
      console.error('Nong Nam Ultra 8.0 boot error:', err);
    }
  }

  var API = {
    version: VERSION,
    open: open,
    close: close,
    toggle: toggle,
    ask: ask,
    setLang: setLang,
    startLiveVoice: startLiveVoice,
    startFlashQuiz: startFlashQuiz
  };
  global.RJCLOUD_MENTOR_MASTER = API;
  global.RJMentorMaster = API;
  global.ClinicalMentorMaster = API;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
