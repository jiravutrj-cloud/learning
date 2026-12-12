/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — CLINICAL MENTOR & AI NAVIGATOR (AI MASTER ULTRA 2.0)
 * ----------------------------------------------------------------------------
 * File: clinical-mentor-master.js (v2027.136 • 100% Complete Production Module)
 * Public Export: window.RJCLOUD_MENTOR_MASTER
 *
 * AI Master Ultra 2.0 Capabilities (Paired with AI Skill Lab 6.0 Ultimate):
 *   1. Closed-Loop Synergy with AI Skill Lab 6.0 Ultimate:
 *      - Reads 5-Dimension Belief Graph (bd/dignity/fair/family/ready),
 *        Consent Probability, OSCE 5-Axis, Contradictions & Barge-In telemetry
 *        to build 1-tap personalized remediation.
 *   2. Agentic Tool Calling (Natural Language + Hands-Free Voice):
 *      - Executes real classroom actions from chat or voice commands:
 *        openModule(1..20), openSkillLab(), openExam('pretest'|'posttest'),
 *        openCertificate(), startFlashQuiz(), switchBedsideMode().
 *   3. Bayesian Knowledge Tracing (BKT) Mastery Matrix:
 *      - Tracks probabilistic mastery P(L_t) across 4 clinical domains
 *        (policy, braindeath, spikes, transplant) updated via Bayes' rule.
 *   4. Hybrid Weighted 20-Module Clinical RAG (Zero Hallucination Grounding)
 *   5. Post-Graduation "Bedside ER/ICU Pocket Mode":
 *      - Rapid ICU Donor Management Goals (DMGs), Organ CIT Golden Windows,
 *        Brain Death Checklist, and SPIKES Rapid Scripts with 24kHz Audio.
 *   6. 100% Frameless Apple Keynote Floating Launcher + Legacy Button Cleanup.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.136-ai-master-ultra-2.0';
  if (global.RJCLOUD_MENTOR_MASTER && global.RJCLOUD_MENTOR_MASTER.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, STORAGE KEYS & 20-MODULE CLINICAL KNOWLEDGE GRAPH (RAG)
  // ==========================================================================
  var WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_GAS_URL = 'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  var MEMORY_KEY = 'rjcloud_mentor_master_memory_v2';
  var LANG_KEY = 'rjcloud_lang_v2';
  var USER_KEYS = ['rjcloud_user_v2', 'rjcloud_organ_state_v2027', 'rjcloud_active_session_v2027'];
  var SKILLLAB_HISTORY_KEY = 'rjcloud_skilllab_history_v2';

  var BKT_DOMAINS = [
    { key: 'braindeath', th: 'สมองตาย & ICU',   en: 'Brain Death & ICU',   mod: 11 },
    { key: 'spikes',     th: 'สื่อสาร SPIKES',  en: 'SPIKES & Decoupling', mod: 8  },
    { key: 'transplant', th: 'Cold Chain & OR', en: 'Cold Chain & OR',     mod: 14 },
    { key: 'policy',     th: 'จริยธรรม & กม.',  en: 'Policy & Ethics',     mod: 2  }
  ];

  var BELIEF_TO_MODULE = {
    bd:      { mod: 11, domain: 'braindeath', th: 'การอธิบายภาวะสมองตาย & Lazarus Sign', en: 'Brain Death & Lazarus Sign Clarity' },
    dignity: { mod: 16, domain: 'policy',     th: 'ความสมบูรณ์ของร่าง & พิธีศพ',        en: 'Body Dignity & Funeral Rites' },
    fair:    { mod: 2,  domain: 'policy',     th: 'ความโปร่งใสสภากาชาด & ค่าใช้จ่าย',   en: 'Thai Red Cross Fairness & Zero Cost' },
    family:  { mod: 9,  domain: 'spikes',     th: 'หลัก Decoupling & ญาติผู้ใหญ่',      en: 'Decoupling & Family Elders' },
    ready:   { mod: 8,  domain: 'spikes',     th: 'หลัก SPIKES & ความเงียบเยียวยา',     en: 'SPIKES & Therapeutic Silence' }
  };

  var KNOWLEDGE_GRAPH = [
    { id: 1,  domain: 'policy',     th: 'บทที่ 1 นโยบายและมาตรฐานการรับบริจาคอวัยวะแห่งชาติ ปี 2027', en: 'Module 1 National Organ Donation Policy 2027', kw: ['นโยบาย', '2027', 'policy', 'standard', 'ราชวิถี', '1989', '8 ชีวิต'], factTH: 'ผู้บริจาคสมองตาย 1 ท่านช่วยต่อชีวิตใหม่ได้สูงสุด 8 ชีวิต (หัวใจ ปอด 2 ตับ ไต 2 ตับอ่อน ลำไส้เล็ก) และเนื้อเยื่ออีกหลายสิบราย รพ.ราชวิถีบุกเบิกเปลี่ยนหัวใจ-ปอดและปอดข้างเดียวแห่งแรกของไทยปี ค.ศ. 1989', factEN: 'One brain-dead donor can save up to 8 lives plus dozens via tissues. Rajavithi Hospital pioneered Thailand’s first heart-lung and single-lung transplants in 1989.' },
    { id: 2,  domain: 'policy',     th: 'บทที่ 2 กฎหมาย จริยธรรม และบทบาทสภากาชาดไทย', en: 'Module 2 Legal Ethics & Thai Red Cross Allocation', kw: ['กฎหมาย', 'จริยธรรม', 'สภากาชาด', 'ซื้อขาย', 'ค่าใช้จ่าย', 'ethics', 'red cross', 'fair', 'cost'], factTH: 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย เป็นผู้จัดสรรอวัยวะอย่างโปร่งใสตามความเข้ากันได้ของเนื้อเยื่อและความเร่งด่วนทางการแพทย์ 100% และไม่มีค่าใช้จ่ายผ่าตัดเพิ่มเติมสำหรับครอบครัวผู้บริจาค', factEN: 'The Thai Red Cross Organ Donation Center allocates all organs transparently by tissue compatibility and urgency, with zero extra surgical cost to donor families.' },
    { id: 3,  domain: 'braindeath', th: 'บทที่ 3 การคัดกรองผู้ป่วยเข้าข่ายสมองตายใน ER และ ICU', en: 'Module 3 Donor Identification in ER & ICU', kw: ['คัดกรอง', 'er', 'icu', 'gcs', 'identification', 'trigger', 'เข้าข่าย'], factTH: 'เกณฑ์คัดกรองผู้ป่วยเข้าข่าย (Clinical Trigger) ได้แก่ GCS <= 4–5 จากพยาธิสภาพสมองรุนแรงที่ทราบสาเหตุและไม่สามารถแก้ไขได้ ร่วมกับหายใจเองไม่ได้และสูญเสีย Brainstem Reflex', factEN: 'Clinical triggers include GCS <= 4–5 from irreversible structural brain injury, apnea, and loss of brainstem reflexes.' },
    { id: 4,  domain: 'braindeath', th: 'บทที่ 4 ข้อบ่งชี้และข้อห้ามเด็ดขาดในการบริจาคอวัยวะ', en: 'Module 4 Eligibility & Contraindications', kw: ['ข้อห้าม', 'ข้อบ่งชี้', 'มะเร็ง', 'ติดเชื้อ', 'contraindication', 'eligibility', 'hiv'], factTH: 'ข้อห้ามเด็ดขาด ได้แก่ มะเร็งระยะแพร่กระจาย (ยกเว้นเนื้องอกสมองปฐมภูมิบางชนิดและมะเร็งผิวหนังบางชนิด) และการติดเชื้อรุนแรงที่ไม่สามารถควบคุมได้ในกระแสเลือด', factEN: 'Absolute contraindications include active metastatic malignancy (excluding certain primary CNS tumors) and uncontrolled systemic sepsis.' },
    { id: 5,  domain: 'policy',     th: 'บทที่ 5 ระบบบันทึกผู้บริจาคเชิงรุก NOED Dashboard', en: 'Module 5 Proactive Donor Registry & NOED', kw: ['noed', 'dashboard', 'เชิงรุก', 'registry', 'บันทึก'], factTH: 'NOED Dashboard ใช้ติดตามและบันทึกผู้ป่วยเข้าข่ายผู้บริจาคเชิงรุกตั้งแต่ระยะแรกในโรงพยาบาลเครือข่าย เพื่อไม่ให้พลาดโอกาสการช่วยชีวิต', factEN: 'NOED Dashboard tracks potential donors proactively across network hospitals to prevent missed donation opportunities.' },
    { id: 6,  domain: 'braindeath', th: 'บทที่ 6 พยาธิสรีรวิทยาของภาวะสมองตายและ Autonomic Storm', en: 'Module 6 Brain Death Pathophysiology & Autonomic Storm', kw: ['พยาธิ', 'autonomic', 'storm', 'ความดัน', 'เบาจืด', 'diabetes insipidus', 'pathophysiology'], factTH: 'เมื่อเกิด Brainstem Herniation จะเกิด Autonomic Storm ความดันพุ่งสูงเฉียบพลันตามด้วยความดันตก ภาวะเบาจืด (DI) และอุณหภูมิกายต่ำ ต้องเฝ้าระวังใกล้ชิดใน ICU', factEN: 'Brainstem herniation triggers an autonomic storm followed by hypotension, diabetes insipidus (DI), and hypothermia requiring active ICU care.' },
    { id: 7,  domain: 'spikes',     th: 'บทที่ 7 จิตวิทยาความสูญเสียและภาวะโศกเศร้าของครอบครัว', en: 'Module 7 Family Grief Psychology', kw: ['โศกเศร้า', 'จิตวิทยา', 'ความเงียบ', 'grief', 'silence', 'ร้องไห้', 'emotion'], factTH: 'เมื่อญาติกำลังช็อกและโศกเศร้า ควรเปิดพื้นที่ปลอดภัย ใช้ความเงียบเยียวยา (Therapeutic Silence) และสะท้อนความรู้สึกก่อนให้ข้อมูลทางการแพทย์ปริมาณมาก', factEN: 'During acute grief and shock, offer a safe space, use therapeutic silence, and validate emotions before delivering heavy medical details.' },
    { id: 8,  domain: 'spikes',     th: 'บทที่ 8 หลักการสื่อสารแบบ SPIKES', en: 'Module 8 SPIKES Breaking Bad News Protocol', kw: ['spikes', 'แจ้งข่าวร้าย', 'empathy', 'setting', 'perception', 'invitation', 'knowledge', 'strategy'], factTH: 'SPIKES ประกอบด้วย Setting (สถานที่ส่วนตัว) - Perception (ประเมินความเข้าใจ) - Invitation (ขออนุญาต) - Knowledge (อธิบายภาษาคนทั่วไป) - Emotions (โอบรับอารมณ์ด้วย Empathy) - Strategy & Summary', factEN: 'SPIKES stands for Setting, Perception, Invitation, Knowledge (plain language), Emotions (empathy), and Strategy/Summary.' },
    { id: 9,  domain: 'spikes',     th: 'บทที่ 9 กลยุทธ์ Decoupling แยกช่วงแจ้งข่าวสมองตายกับการขอบริจาค', en: 'Module 9 Decoupling Strategy', kw: ['decoupling', 'แยกช่วง', 'ขอบริจาค', 'กดดัน', 'rupture', 'เร่ง'], factTH: 'Decoupling คือการแยกช่วงเวลาแจ้งข่าวการเสียชีวิตจากภาวะสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะ ให้ญาติได้เข้าใจและยอมรับการเสียชีวิตก่อนเสมอ ห้ามเร่งรัดหรือพูดพร้อมกัน', factEN: 'Decoupling strictly separates brain death notification from the organ donation discussion so the family can process the death first without pressure.' },
    { id: 10, domain: 'spikes',     th: 'บทที่ 10 ไขข้อข้องใจยอดฮิต (Myth vs. Fact) และการเคารพสิทธิ์', en: 'Module 10 Myth vs Fact & Family Autonomy', kw: ['myth', 'fact', 'รดน้ำศพ', 'ชาติหน้า', 'มหาทาน', 'เคารพ', 'autonomy', 'ตกแต่งร่าง'], factTH: 'ทีมศัลยแพทย์จะเย็บตกแต่งร่างอย่างประณีตสมเกียรติ สามารถรดน้ำศพและประกอบพิธีทางศาสนาได้ตามปกติ และทีมต้องเคารพการตัดสินใจของครอบครัว 100% ไม่ว่าจะยินยอมหรือปฏิเสธ', factEN: 'Surgeons restore the donor body with utmost dignity for normal religious funerals, and clinicians must respect the family’s autonomous decision 100%.' },
    { id: 11, domain: 'braindeath', th: 'บทที่ 11 การวินิจฉัยภาวะสมองตายตามเกณฑ์แพทยสภาและ Apnea Test', en: 'Module 11 Brain Death Diagnosis & Apnea Test', kw: ['สมองตาย', 'brain death', 'apnea', 'แพทยสภา', '6 ชั่วโมง', 'lazarus', 'โคม่า', 'coma'], factTH: 'ภาวะสมองตายคือการเสียชีวิตถาวรทั้งทางการแพทย์และกฎหมาย (ไม่ใช่โคม่า) ต้องวินิจฉัยโดยคณะแพทย์ตามเกณฑ์แพทยสภาครบ 2 ครั้งห่างกันอย่างน้อย 6 ชั่วโมงร่วมกับ Apnea Test ส่วนแขนขากระตุก (Lazarus Sign) เป็นปฏิกิริยาไขสันหลังไม่ใช่สัญญาณการฟื้นตัว', factEN: 'Brain death is permanent medical and legal death (not coma), confirmed by a physician panel across 2 separate exams at least 6 hours apart plus Apnea Test. Lazarus sign is a spinal reflex, not recovery.' },
    { id: 12, domain: 'braindeath', th: 'บทที่ 12 การดูแลผู้บริจาคสมองตายใน ICU (Donor Management Goals)', en: 'Module 12 ICU Donor Management Goals (DMGs)', kw: ['dmg', 'donor management', 'map', 'ปัสสาวะ', 'urine', 'vasopressor', 'ดูแลผู้บริจาค'], factTH: 'เป้าหมายดูแลผู้บริจาคใน ICU (DMGs): MAP 60–100 mmHg, Urine Output 0.5–3 mL/kg/hr, SpO2 >= 95%, Na 135–155 mEq/L, อุณหภูมิ 36–37.5°C เพื่อคงคุณภาพอวัยวะก่อนจัดเก็บ', factEN: 'ICU Donor Management Goals (DMGs): MAP 60–100 mmHg, urine output 0.5–3 mL/kg/hr, SpO2 >= 95%, serum Na 135–155 mEq/L, normothermia 36–37.5°C.' },
    { id: 13, domain: 'transplant', th: 'บทที่ 13 การประสานงานห้องผ่าตัดและจัดเก็บอวัยวะหลายระบบ', en: 'Module 13 Multi-Organ Procurement Coordination', kw: ['ห้องผ่าตัด', 'or', 'จัดเก็บ', 'procurement', 'multi-organ', 'ศัลยแพทย์'], factTH: 'การผ่าตัดจัดเก็บอวัยวะหลายระบบต้องประสานเวลาทีมหัวใจ ปอด ตับ ไต และวิสัญญีอย่างแม่นยำ พร้อมยืนสงบนิ่งไว้อาลัย (Moment of Silence) เพื่อเชิดชูเกียรติผู้บริจาคก่อนเริ่มผ่าตัด', factEN: 'Multi-organ procurement requires synchronized heart, lung, liver, kidney, and anesthesia teams, opening with a respectful Moment of Silence.' },
    { id: 14, domain: 'transplant', th: 'บทที่ 14 มาตรฐาน Cold Chain และการเก็บรักษาอวัยวะ (2–4 °C)', en: 'Module 14 Cold Chain 2–4°C & CIT Windows', kw: ['cold chain', 'cit', 'อุณหภูมิ', 'น้ำแข็ง', '2-4', 'ชั่วโมง', 'หัวใจ', 'ไต', 'ตับ', 'ปอด', 'preservation'], factTH: 'มาตรฐาน Cold Chain เก็บอวัยวะที่อุณหภูมิ 2–4°C ในน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้งเด็ดขาด!) ระยะเวลาทอง (CIT): หัวใจ 4–6 ชม., ปอด 4–6 ชม., ลำไส้เล็ก 6–8 ชม., ตับ 8–12 ชม., ตับอ่อน 12–18 ชม., ไต 24–36 ชม.', factEN: 'Cold-chain preservation requires 2–4°C in melting crushed ice (never dry ice). Typical CIT windows: Heart 4–6h, Lungs 4–6h, Intestine 6–8h, Liver 8–12h, Pancreas 12–18h, Kidneys 24–36h.' },
    { id: 15, domain: 'transplant', th: 'บทที่ 15 การจัดเก็บและถนอมกระจกตาร่วมกับศูนย์ดวงตา', en: 'Module 15 Cornea & Eye Bank Standards', kw: ['กระจกตา', 'ดวงตา', 'cornea', 'eye bank', 'ศูนย์ดวงตา', 'rsvp'], factTH: 'กระจกตาสามารถจัดเก็บได้ภายใน 6–8 ชั่วโมงหลังหัวใจหยุดเต้น และเก็บรักษาในน้ำยาของศูนย์ดวงตาสภากาชาดไทยได้นาน 7–14 วัน ช่วยคืนแสงสว่างได้ 2 ท่าน', factEN: 'Corneas can be recovered within 6–8 hours of cardiac death and preserved 7–14 days in Eye Bank media, restoring sight to 2 recipients.' },
    { id: 16, domain: 'policy',     th: 'บทที่ 16 การคืนร่างผู้บริจาคอย่างสมเกียรติและการดูแลครอบครัว', en: 'Module 16 Dignified Restoration & Bereavement', kw: ['คืนร่าง', 'สมเกียรติ', 'เกียรติบัตร', 'ครอบครัว', 'bereavement', 'restoration'], factTH: 'หลังจัดเก็บอวัยวะ ทีมจะตกแต่งร่างอย่างเรียบร้อยที่สุด ส่งมอบร่างคืนครอบครัวภายใน 12–24 ชั่วโมง พร้อมใบประกาศเกียรติคุณเชิดชูเกียรติจากสภากาชาดไทย', factEN: 'After recovery, the body is restored with full dignity and returned to the family within 12–24 hours alongside a Thai Red Cross certificate of honor.' },
    { id: 17, domain: 'transplant', th: 'บทที่ 17 ภาพรวมการปลูกถ่ายไต หัวใจ ปอด และตับ รพ.ราชวิถี', en: 'Module 17 Organ Transplantation Overview', kw: ['ปลูกถ่าย', 'ไต', 'หัวใจ', 'ปอด', 'ตับ', 'transplant', 'graft'], factTH: 'การปลูกถ่ายอวัยวะช่วยคืนคุณภาพชีวิตและอายุยืนยาว โดยเฉพาะการปลูกถ่ายไตที่ช่วยให้ผู้ป่วยหลุดพ้นจากการฟอกเลือดระยะยาว', factEN: 'Transplantation restores quality of life and longevity, freeing kidney recipients from lifelong dialysis and heart/lung patients from organ failure.' },
    { id: 18, domain: 'transplant', th: 'บทที่ 18 การดูแลผู้ป่วยหลังปลูกถ่ายและยากดภูมิคุ้มกัน', en: 'Module 18 Post-Transplant Care & Immunosuppression', kw: ['ยากดภูมิ', 'immunosuppressant', 'หลังปลูกถ่าย', 'สลัดอวัยวะ', 'rejection', 'ติดเชื้อ', 'อาหารดิบ'], factTH: 'ผู้รับอวัยวะต้องทานยากดภูมิคุ้มกันตรงเวลาทุกวัน ห้ามหยุดยาเอง ห้ามทานของดิบหรือสมุนไพรที่ไม่ได้รับอนุญาต และมาตรวจระดับยากับค่าการทำงานอวัยวะตามนัดสม่ำเสมอ', factEN: 'Recipients must take immunosuppressants strictly on schedule, avoid raw foods and unverified herbs, and attend routine graft monitoring.' },
    { id: 19, domain: 'policy',     th: 'บทที่ 19 การทำงานร่วมกันของทีมสหวิชาชีพ (MDT) และตัวชี้วัด', en: 'Module 19 Multidisciplinary Team (MDT) & KPIs', kw: ['mdt', 'สหวิชาชีพ', 'kpi', 'ประสานงาน', 'tc', 'coordinator'], factTH: 'ความสำเร็จของการรับบริจาคและปลูกถ่ายอวัยวะเกิดจากความร่วมมือของทีมสหวิชาชีพ ทั้งแพทย์ พยาบาล ICU พยาบาลผู้ประสานงาน (TC) เภสัชกร และนักสังคมสงเคราะห์', factEN: 'Transplantation excellence depends on multidisciplinary coordination among physicians, ICU nurses, transplant coordinators, pharmacists, and social workers.' },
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
    lang: 'th',
    busy: false,
    speaking: false,
    micLive: false,
    stageView: 1,
    memory: null,
    activeQuiz: null,
    lastAgentBanner: ''
  };

  var voiceEl = null;
  var recogRef = null;
  try { voiceEl = new Audio(); voiceEl.playsInline = true; } catch (_) {}

  function getLang() {
    try {
      var l = document.documentElement.getAttribute('lang') || localStorage.getItem(LANG_KEY) || 'th';
      return String(l).toLowerCase() === 'en' ? 'en' : 'th';
    } catch (_) { return 'th'; }
  }

  function createDefaultBkt() {
    return { braindeath: 0.45, spikes: 0.45, transplant: 0.45, policy: 0.45 };
  }

  /* Bayesian Knowledge Tracing Posterior Update P(L_t | obs) */
  function updateBktDomain(bktMap, domainKey, isCorrect) {
    var next = Object.assign(createDefaultBkt(), bktMap || {});
    var prior = typeof next[domainKey] === 'number' ? next[domainKey] : 0.45;
    var pSlip = 0.10;
    var pGuess = 0.25;
    var pTransit = 0.18;
    var posterior = prior;
    if (isCorrect) {
      var num = prior * (1 - pSlip);
      posterior = num / (num + (1 - prior) * pGuess);
    } else {
      var numW = prior * pSlip;
      posterior = numW / (numW + (1 - prior) * (1 - pGuess));
    }
    var updated = posterior + (1 - posterior) * (isCorrect ? pTransit : 0.05);
    next[domainKey] = Math.max(0.12, Math.min(0.98, Number(updated.toFixed(2))));
    return next;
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
      stage: stage
    };
  }

  function loadMemory(licenseId) {
    var def = {
      license: licenseId || 'GUEST',
      messages: [],
      bkt: createDefaultBkt(),
      quizCorrect: 0,
      quizTotal: 0,
      lastVisitAt: new Date().toISOString()
    };
    try {
      var raw = JSON.parse(localStorage.getItem(MEMORY_KEY) || 'null');
      if (raw && raw.license === (licenseId || 'GUEST') && Array.isArray(raw.messages)) {
        return Object.assign(def, raw, { bkt: Object.assign(createDefaultBkt(), raw.bkt || {}) });
      }
    } catch (_) {}
    return def;
  }

  function saveMemory(mem) {
    try {
      mem.messages = (mem.messages || []).slice(-14);
      mem.lastVisitAt = new Date().toISOString();
      localStorage.setItem(MEMORY_KEY, JSON.stringify(mem));
    } catch (_) {}
  }

  function computeEffectiveBkt(ctx, mem) {
    var base = Object.assign(createDefaultBkt(), (mem && mem.bkt) || {});
    // Blend completed lessons into domain mastery gently
    var doneSet = Array.isArray(ctx.completedLessons) ? ctx.completedLessons : [];
    var domainCounts = { braindeath: 0, spikes: 0, transplant: 0, policy: 0 };
    var domainTotals = { braindeath: 6, spikes: 5, transplant: 6, policy: 3 };
    doneSet.forEach(function (id) {
      var m = KNOWLEDGE_GRAPH.find(function (x) { return x.id === Number(id); });
      if (m && domainCounts[m.domain] !== undefined) domainCounts[m.domain] += 1;
    });
    Object.keys(base).forEach(function (k) {
      var studyRatio = ctx.isExempt ? 0.80 : (domainCounts[k] / Math.max(1, domainTotals[k]));
      var boosted = Math.max(base[k], 0.35 + studyRatio * 0.50);
      if (k === 'spikes' && ctx.labScore !== null) {
        boosted = Math.max(boosted, Math.min(0.96, ctx.labScore / 100));
      }
      base[k] = Math.min(0.98, Number(boosted.toFixed(2)));
    });
    return base;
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
  // 3. AGENTIC TOOL CALLING ROUTER (NATURAL LANGUAGE -> REAL CLASSROOM TOOLS)
  // ==========================================================================
  function detectAgenticCommand(rawText, lang) {
    var q = String(rawText || '').trim();
    var low = q.toLowerCase();
    var isEn = lang === 'en';

    // 1. Open Bedside ER/ICU Pocket Mode
    if (/(คู่มือหน้างาน|คู่มือ\s*icu|คู่มือ\s*er|bedside|pocket\s*mode|dmg\s*chart|ตาราง\s*cit)/i.test(low)) {
      return {
        tool: 'bedside',
        banner: isEn ? '⚡ Agentic Action: Switched to Bedside ER/ICU Pocket Reference' : '⚡ Agentic Action: เปิดโหมดคู่มือหน้างาน ER/ICU ให้แล้วค่ะ',
        reply: isEn ? 'I have switched to Bedside ER/ICU Pocket Mode with ICU DMGs, Organ CIT windows, and SPIKES scripts.' : 'เปิดโหมดคู่มือหน้างาน ER/ICU ให้เรียบร้อยค่ะ รวมเป้าหมาย ICU DMGs, ระยะเวลาทอง CIT และสคริปต์ SPIKES ครบจบในหน้าเดียวค่ะ'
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
    if (cmd.tool === 'bedside') {
      state.mode = 'bedside';
      return;
    }
    if (cmd.tool === 'quiz') {
      state.mode = 'mentor';
      state.activeQuiz = pickAdaptiveQuiz(ctx, state.memory);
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

  // ==========================================================================
  // 4. HYBRID WEIGHTED 20-MODULE RAG & AI MASTER 2.0 ORCHESTRATOR
  // ==========================================================================
  function retrieveRelevantModules(query, topK) {
    var q = String(query || '').toLowerCase();
    var tokens = q.split(/[\s,.;:!?/()]+/).filter(function (w) { return w.length >= 2; });
    var scored = KNOWLEDGE_GRAPH.map(function (m) {
      var score = 0;
      if (q.indexOf(String(m.id)) !== -1 && (q.indexOf('บท') !== -1 || q.indexOf('module') !== -1 || q.indexOf('lesson') !== -1)) score += 8;
      for (var i = 0; i < m.kw.length; i++) {
        var kw = m.kw[i].toLowerCase();
        if (q.indexOf(kw) !== -1) score += 4;
      }
      var hay = (m.th + ' ' + m.en + ' ' + m.factTH + ' ' + m.factEN).toLowerCase();
      for (var j = 0; j < tokens.length; j++) {
        if (hay.indexOf(tokens[j]) !== -1) score += 1;
      }
      return { mod: m, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var hits = scored.filter(function (x) { return x.score > 1; }).slice(0, topK || 3).map(function (x) { return x.mod; });
    return hits.length > 0 ? hits : [KNOWLEDGE_GRAPH[7], KNOWLEDGE_GRAPH[10], KNOWLEDGE_GRAPH[13]];
  }

  function buildLocalGroundedFallback(query, ragMods, lang) {
    var isEn = lang === 'en';
    var top = ragMods[0] || KNOWLEDGE_GRAPH[0];
    return isEn
      ? ('[' + top.en + '] ' + top.factEN + ' — Say “Open Module ' + top.id + '” anytime and I will jump right there for you.')
      : ('[อ้างอิง ' + top.th + '] ' + top.factTH + ' — พิมพ์หรือพูดว่า “เปิดบท ' + top.id + '” ได้เลยนะคะ เค้าจะวาร์ปเปิดให้ทันทีค่ะ');
  }

  async function askAiMaster(userQuery, ctx, mem, lang) {
    var isEn = lang === 'en';
    var ragMods = retrieveRelevantModules(userQuery, 3);
    var ragContext = ragMods.map(function (m) {
      return '- ' + (isEn ? (m.en + ': ' + m.factEN) : (m.th + ': ' + m.factTH));
    }).join('\n');

    var bkt = computeEffectiveBkt(ctx, mem);
    var bktSummary = 'braindeath=' + Math.round(bkt.braindeath * 100) + '%, spikes=' + Math.round(bkt.spikes * 100) + '%, transplant=' + Math.round(bkt.transplant * 100) + '%, policy=' + Math.round(bkt.policy * 100) + '%';
    var lab6Summary = ctx.beliefGraph
      ? ('AI Skill Lab 6.0 BeliefGraph -> lowest=' + ctx.lowestBeliefKey + '(' + ctx.lowestBeliefPct + '%), consentProb=' + ctx.consentProb + '%, bargeIns=' + ctx.bargeInCount + ', contradictions=' + ctx.contradictionCount)
      : ('AI Skill Lab=' + (ctx.labScore !== null ? ctx.labScore + '/100' : 'Not started'));

    var sysPrompt = [
      isEn
        ? 'You are AI Master Ultra 2.0 — Agentic Clinical Co-Pilot for Organ Cloud 2.0 (Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand).'
        : 'คุณคือ AI Master Ultra 2.0 — อาจารย์พี่เลี้ยงคลินิกอัจฉริยะ (Agentic Co-Pilot) ประจำหลักสูตร organ cloud 2.0 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      'UNIFIED LEARNER TWIN (Zero-PII): Name=' + (ctx.name || 'Clinician') + ', Profession=' + (ctx.profession || 'MDT') + ', Stage=' + ctx.stage + '/10, Study=' + ctx.studyPct + '%, BKT=[' + bktSummary + '], ' + lab6Summary + ', Posttest=' + ctx.posttest + '.',
      'GROUNDED RAJAVITHI 20-MODULE KNOWLEDGE (Cite exact module number):\n' + ragContext,
      isEn
        ? 'RULES: Reply concisely in 100% pure English (2–4 crisp clinical sentences). Ground every clinical answer in the Rajavithi modules above, and proactively suggest the smartest next step toward certification.'
        : 'กติกา: ตอบเป็นภาษาไทยที่สุภาพ อบอุ่น กระชับ ชัดเจน (2–4 ประโยค) อ้างอิงเลขบทเรียนจริงของ รพ.ราชวิถีเสมอ และเชื่อมโยงกับผลฝึก AI Skill Lab 6.0 หรือจุดที่ควรเสริมตาม BKT ของผู้เรียน'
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

  // ==========================================================================
  // 5. 24kHz STUDIO VOICE READOUT & HANDS-FREE MIC INPUT
  // ==========================================================================
  function stopMentorVoice() {
    state.speaking = false;
    if (voiceEl) { try { voiceEl.onended = null; voiceEl.onerror = null; voiceEl.pause(); voiceEl.currentTime = 0; } catch (_) {} }
    if ('speechSynthesis' in global) { try { global.speechSynthesis.cancel(); } catch (_) {} }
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
      '.rjm-kv:last-child{border-bottom:none;}'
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
      : ('<span>🔊</span><span>' + (isEn ? 'Listen to AI Master 2.0 (24kHz)' : 'ฟังเสียงแนะนำจาก AI Master 2.0 (24kHz)') + '</span>');
  }

  function updateMicUi() {
    if (!modalEl) return;
    var btn = modalEl.querySelector('#rjmMicBtn');
    if (btn) btn.classList.toggle('is-live', state.micLive);
  }

  function renderBedsideBody(isEn) {
    return (
      '<div class="rjm-card" style="border-color:rgba(15,118,110,0.35);">' +
        '<div style="font-size:11px;font-weight:700;color:#0f766e;margin-bottom:6px;">🩺 ' + (isEn ? 'ICU DONOR MANAGEMENT GOALS (DMGs • MOD 12)' : 'เป้าหมายดูแลผู้บริจาคใน ICU (DMGs • บทที่ 12)') + '</div>' +
        '<div class="rjm-kv"><span>MAP</span><strong style="font-family:monospace;color:#0f766e;">60 – 100 mmHg</strong></div>' +
        '<div class="rjm-kv"><span>Urine Output</span><strong style="font-family:monospace;color:#0f766e;">0.5 – 3.0 mL/kg/hr</strong></div>' +
        '<div class="rjm-kv"><span>SpO₂ / PaO₂</span><strong style="font-family:monospace;color:#0f766e;">≥ 95% / ≥ 100 mmHg</strong></div>' +
        '<div class="rjm-kv"><span>Serum Na⁺</span><strong style="font-family:monospace;color:#0f766e;">135 – 155 mEq/L</strong></div>' +
        '<div class="rjm-kv"><span>Core Temp</span><strong style="font-family:monospace;color:#0f766e;">36.0 – 37.5 °C</strong></div>' +
      '</div>' +

      '<div class="rjm-card">' +
        '<div style="font-size:11px;font-weight:700;color:#0284c7;margin-bottom:6px;">❄️ ' + (isEn ? 'COLD ISCHEMIC TIME WINDOWS (2–4°C • MOD 14)' : 'ระยะเวลาทอง Cold Chain (2–4°C ห้ามน้ำแข็งแห้ง • บทที่ 14)') + '</div>' +
        '<div class="rjm-kv"><span>❤️ ' + (isEn ? 'Heart / Lungs' : 'หัวใจ / ปอด') + '</span><strong style="font-family:monospace;color:#be123c;">4 – 6 hrs</strong></div>' +
        '<div class="rjm-kv"><span>🩹 ' + (isEn ? 'Small Intestine' : 'ลำไส้เล็ก') + '</span><strong style="font-family:monospace;color:#d97706;">6 – 8 hrs</strong></div>' +
        '<div class="rjm-kv"><span>🫀 ' + (isEn ? 'Liver' : 'ตับ') + '</span><strong style="font-family:monospace;color:#d97706;">8 – 12 hrs</strong></div>' +
        '<div class="rjm-kv"><span>🧬 ' + (isEn ? 'Pancreas' : 'ตับอ่อน') + '</span><strong style="font-family:monospace;color:#0284c7;">12 – 18 hrs</strong></div>' +
        '<div class="rjm-kv"><span>🫘 ' + (isEn ? 'Kidneys' : 'ไต 2 ข้าง') + '</span><strong style="font-family:monospace;color:#0f766e;">24 – 36 hrs</strong></div>' +
        '<div class="rjm-kv"><span>👁️ ' + (isEn ? 'Corneas (Eye Bank)' : 'กระจกตา (จัดเก็บใน 6–8 ชม.)') + '</span><strong style="font-family:monospace;color:#0f766e;">7 – 14 days</strong></div>' +
      '</div>' +

      '<div class="rjm-card">' +
        '<div style="font-size:11px;font-weight:700;color:#a16207;margin-bottom:6px;">💬 ' + (isEn ? 'SPIKES & DECOUPLING RAPID SCRIPT (MOD 8–10)' : 'สคริปต์ด่วน SPIKES & Decoupling หน้างาน (บทที่ 8–10)') + '</div>' +
        '<div style="font-size:12px;line-height:1.55;opacity:0.92;">' +
          (isEn
            ? '1) Separate brain death notification from donation (Decoupling).<br/>2) Hold 3s of therapeutic silence during tears.<br/>3) Reassure: dignified body restoration for normal funeral, zero extra cost, transparent Thai Red Cross allocation.'
            : '1) แยกช่วงแจ้งข่าวสมองตายออกจากการขอบริจาคเสมอ (Decoupling)<br/>2) ใช้ความเงียบเยียวยา 3 วินาทีเมื่อญาติร้องไห้ ไม่เร่งรัด<br/>3) ยืนยันตกแต่งร่างสมเกียรติ รดน้ำศพได้ปกติ ไม่มีค่าใช้จ่ายเพิ่ม และจัดสรรโปร่งใสโดยสภากาชาดไทย') +
        '</div>' +
      '</div>' +

      '<button type="button" id="rjmBedsideAudioBtn" class="rjm-voice-btn">' +
        '<span>🔊</span><span>' + (isEn ? 'Listen to Bedside ICU & CIT Summary (24kHz)' : 'ฟังสรุปเกณฑ์ ICU DMGs & Cold Chain (24kHz)') + '</span>' +
      '</button>'
    );
  }

  function renderModalContent() {
    if (!modalEl) return;
    state.lang = getLang();
    var isEn = state.lang === 'en';
    var ctx = readLearnerContext();
    if (!state.memory || state.memory.license !== ctx.license) {
      state.memory = loadMemory(ctx.license);
    }
    var stageObj = TEN_STAGES[Math.max(0, Math.min(9, (state.stageView || ctx.stage) - 1))];
    var greeting = buildDynamicGreeting(ctx, state.lang);
    var bkt = computeEffectiveBkt(ctx, state.memory);

    var segsHtml = TEN_STAGES.map(function (st) {
      var cls = st.step < ctx.stage ? 'is-done' : (st.step === state.stageView ? 'is-now' : '');
      return '<span class="rjm-seg ' + cls + '"></span>';
    }).join('');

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
            '<button type="button" id="rjmLoopQuizBtn" class="rjm-chip">🎯 ' + (isEn ? 'Drill This Weakness' : 'ติวโจทย์จุดอ่อนนี้') + '</button>' +
          '</div>' +
        '</div>';
    }

    /* BKT Mastery Matrix Strip */
    var bktHtml =
      '<div class="rjm-card">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
          '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">📊 ' + (isEn ? 'BKT KNOWLEDGE MASTERY P(L_t)' : 'กราฟความเข้าใจรายหมวด (BKT Mastery)') + '</span>' +
          '<span style="font-family:monospace;font-size:10px;opacity:0.75;">Quiz ' + (state.memory.quizCorrect || 0) + '/' + (state.memory.quizTotal || 0) + '</span>' +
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
      '</div>';

    var agentBannerHtml = state.lastAgentBanner
      ? '<div style="font-size:11px;font-weight:600;padding:7px 11px;border-radius:14px;background:rgba(2,132,199,0.12);color:#0369a1;">' + escapeHtml(state.lastAgentBanner) + '</div>'
      : '';

    var chatHtml = '<div class="rjm-msg is-ai">' + escapeHtml(greeting) + '</div>' +
      (state.memory.messages || []).map(function (m) {
        return '<div class="rjm-msg ' + (m.role === 'user' ? 'is-user' : 'is-ai') + '">' + escapeHtml(m.text) + '</div>';
      }).join('');

    var quizHtml = '';
    if (state.activeQuiz) {
      var q = state.activeQuiz;
      var opts = isEn ? q.optsEN : q.optsTH;
      quizHtml =
        '<div class="rjm-card" style="border-color:rgba(15,118,110,0.38);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
            '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">🎯 ' + (isEn ? ('ADAPTIVE BKT QUIZ • MODULE ' + q.mod) : ('ติวข้อสอบด่วน BKT • อ้างอิงบทที่ ' + q.mod)) + '</span>' +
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
      closedLoopHtml +
      bktHtml +
      '<div class="rjm-card" style="display:flex;flex-direction:column;gap:9px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:11.5px;font-weight:700;color:#0284c7;">✨ ' + (isEn ? 'Agentic Co-Pilot (Ask or Command)' : 'ถาม หรือ พูดสั่ง AI Master 2.0 (เปิดบทเรียนได้เอง)') + '</span>' +
          (state.memory.messages.length > 0 ? '<button type="button" id="rjmClearChat" style="border:none;background:transparent;font-size:10.5px;color:#64748b;cursor:pointer;">' + (isEn ? 'Clear' : 'ล้างแชท') + '</button>' : '') +
        '</div>' +
        '<form id="rjmChatForm" class="rjm-form">' +
          '<button type="button" id="rjmMicBtn" class="rjm-mic" title="Voice input">🎙️</button>' +
          '<input id="rjmChatInput" class="rjm-input" type="text" autocomplete="off" placeholder="' + (isEn ? 'Ask or say “Open Module 14”...' : 'ถาม หรือสั่ง “เปิดบท 14” / “ติวข้อสอบ”...') + '" />' +
          '<button type="submit" id="rjmSendBtn" class="rjm-send">' + (state.busy ? '...' : (isEn ? 'Send' : 'ส่ง')) + '</button>' +
        '</form>' +
        '<div class="rjm-chips">' +
          '<button type="button" data-rjm-jump="lesson:11" class="rjm-chip">' + (isEn ? 'Mod 11 Brain Death' : 'บท 11 สมองตาย') + '</button>' +
          '<button type="button" data-rjm-jump="lesson:14" class="rjm-chip">' + (isEn ? 'Mod 14 Cold Chain' : 'บท 14 Cold Chain') + '</button>' +
          '<button type="button" data-rjm-jump="lesson:8" class="rjm-chip">' + (isEn ? 'Mod 8–9 SPIKES' : 'บท 8–9 SPIKES') + '</button>' +
          '<button type="button" data-rjm-jump="skilllab" class="rjm-chip">✨ 3D AI Skill Lab</button>' +
          '<button type="button" id="rjmStartQuiz" class="rjm-chip">🎯 ' + (isEn ? 'Flash Quiz' : 'ติวข้อสอบด่วน') + '</button>' +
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
      '<div class="rjm-sheet" role="dialog" aria-modal="true" aria-label="AI Master Ultra 2.0">' +
        '<div class="rjm-head">' +
          '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">' +
            '<div style="min-width:0;flex:1;">' +
              '<div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:14.5px;">' +
                '<span>🧭</span><span>AI Master Ultra <span style="color:#0f766e;">2.0</span></span>' +
              '</div>' +
              '<div style="font-size:10.5px;color:#0f766e;margin-top:2px;font-family:monospace;">' +
                'Stage ' + ctx.stage + '/10 • ' + escapeHtml(ctx.license) + ' • ' + ctx.studyPct + '%' +
              '</div>' +
            '</div>' +
            '<button type="button" id="rjmCloseBtn" class="rjm-close" aria-label="Close">✕</button>' +
          '</div>' +
          '<div class="rjm-progress">' + segsHtml + '</div>' +
          '<div class="rjm-mode-tabs">' +
            '<button type="button" data-rjm-mode="mentor" class="rjm-mode-btn ' + (state.mode === 'mentor' ? 'is-active' : '') + '">🧭 ' + (isEn ? 'AI Master 2.0' : 'พี่เลี้ยง AI 2.0') + '</button>' +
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

    // Bedside mode audio button
    var bedsideAudioBtn = modalEl.querySelector('#rjmBedsideAudioBtn');
    if (bedsideAudioBtn) {
      bedsideAudioBtn.addEventListener('click', function () {
        var txt = isEn
          ? 'ICU Donor Management Goals: keep MAP 60 to 100, urine output 0.5 to 3 milliliters per kilogram per hour, oxygen saturation at least 95 percent. Cold-chain storage is 2 to 4 degrees Celsius in melting crushed ice: heart and lungs 4 to 6 hours, liver 8 to 12 hours, kidneys 24 to 36 hours.'
          : 'สรุปเป้าหมายดูแลผู้บริจาคในไอซียูค่ะ คุมความดันเฉลี่ย 60 ถึง 100 มิลลิเมตรปรอท ปัสสาวะ 0.5 ถึง 3 มิลลิลิตรต่อกิโลกรัมต่อชั่วโมง ออกซิเจนอย่างน้อย 95 เปอร์เซ็นต์ และมาตรฐานโคลด์เชน 2 ถึง 4 องศาเซลเซียสในน้ำแข็งบดละลาย หัวใจและปอด 4 ถึง 6 ชั่วโมง ตับ 8 ถึง 12 ชั่วโมง และไต 24 ถึง 36 ชั่วโมงค่ะ';
        speakText24kHz(txt, state.lang);
      });
    }

    // Mentor mode handlers
    var clearBtn = modalEl.querySelector('#rjmClearChat');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      state.memory.messages = [];
      state.lastAgentBanner = '';
      saveMemory(state.memory);
      renderModalContent();
    });

    var inputEl = modalEl.querySelector('#rjmChatInput');
    var micBtn = modalEl.querySelector('#rjmMicBtn');
    if (micBtn) micBtn.addEventListener('click', function () { toggleMicInput(inputEl); });

    var formEl = modalEl.querySelector('#rjmChatForm');
    if (formEl) {
      formEl.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        var q = String((inputEl && inputEl.value) || '').trim();
        if (!q || state.busy) return;

        // 1. Check Agentic Tool Calling first (Instant 0-ms Action Execution)
        var agentCmd = detectAgenticCommand(q, state.lang);
        if (agentCmd) {
          state.memory.messages.push({ role: 'user', text: q });
          state.memory.messages.push({ role: 'ai', text: agentCmd.reply });
          saveMemory(state.memory);
          executeAgenticTool(agentCmd, ctx);
          renderModalContent();
          return;
        }

        // 2. Otherwise call AI Master 2.0 Hybrid RAG + Gemini
        state.busy = true;
        state.lastAgentBanner = '';
        state.memory.messages.push({ role: 'user', text: q });
        saveMemory(state.memory);
        renderModalContent();

        var reply = await askAiMaster(q, ctx, state.memory, state.lang);
        state.busy = false;
        state.memory.messages.push({ role: 'ai', text: reply });
        saveMemory(state.memory);
        renderModalContent();
      });
    }

    modalEl.querySelectorAll('[data-rjm-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cmd = String(btn.getAttribute('data-rjm-jump') || '');
        if (cmd.indexOf('lesson:') === 0) {
          navigateAction('lesson', { lessonId: parseInt(cmd.split(':')[1], 10) || 1 });
        } else {
          navigateAction(cmd, {});
        }
      });
    });

    var startQuizFn = function () {
      state.activeQuiz = pickAdaptiveQuiz(ctx, state.memory);
      renderModalContent();
    };
    var quizBtn = modalEl.querySelector('#rjmStartQuiz');
    var loopQuizBtn = modalEl.querySelector('#rjmLoopQuizBtn');
    if (quizBtn) quizBtn.addEventListener('click', startQuizFn);
    if (loopQuizBtn) loopQuizBtn.addEventListener('click', startQuizFn);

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
        state.memory.quizTotal = (state.memory.quizTotal || 0) + 1;
        if (ok) state.memory.quizCorrect = (state.memory.quizCorrect || 0) + 1;
        state.memory.bkt = updateBktDomain(state.memory.bkt, q.domain || 'braindeath', ok);
        var newPct = Math.round((state.memory.bkt[q.domain || 'braindeath'] || 0.5) * 100);
        var feedback = (ok
          ? (isEn ? '✓ Spot on! ' : '✓ ถูกต้องยอดเยี่ยมค่ะ! ')
          : (isEn ? '💡 Almost! ' : '💡 เกือบถูกค่ะ! ')) +
          (isEn ? q.expEN : q.expTH) +
          (isEn ? (' (BKT Mastery updated -> ' + newPct + '%)') : (' (อัปเดตความเข้าใจ BKT -> ' + newPct + '%)'));
        state.memory.messages.push({ role: 'ai', text: feedback });
        saveMemory(state.memory);
        state.activeQuiz = null;
        renderModalContent();
      });
    });

    var voiceBtn = modalEl.querySelector('#rjmVoiceGuideBtn');
    if (voiceBtn) {
      voiceBtn.addEventListener('click', function () {
        var lastAi = (state.memory.messages || []).slice().reverse().find(function (m) { return m.role === 'ai'; });
        var speakStr = lastAi ? lastAi.text : (isEn ? (stageObj.en + '. ' + stageObj.doEN) : (stageObj.th + ' ' + stageObj.doTH));
        speakText24kHz(speakStr, state.lang);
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
    if (fabEl) fabEl.classList.add('is-hidden');
    if (modalEl) {
      modalEl.classList.add('is-open');
      renderModalContent();
    }
  }

  function closeModal() {
    state.open = false;
    stopMentorVoice();
    if (modalEl) modalEl.classList.remove('is-open');
    if (fabEl) fabEl.classList.remove('is-hidden');
  }

  function syncFabLabel() {
    if (!fabEl) return;
    var isEn = getLang() === 'en';
    var lbl = fabEl.querySelector('[data-rjm-fab-lbl]');
    if (lbl) lbl.textContent = isEn ? 'AI Master' : 'พี่เลี้ยง AI';
  }

  /* Sweep and suppress any legacy floating "Mentor & Ask AI" button from learning-core.js */
  function suppressLegacyMentorButtons() {
    try {
      var nodes = document.querySelectorAll('button, a, div[role="button"]');
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el || el.id === 'rjMasterFab' || (modalEl && modalEl.contains(el))) continue;
        if (el.getAttribute('data-rjm-legacy-hidden') === '1') continue;
        var txt = String(el.textContent || '').trim();
        if (!txt || txt.length > 48) continue;
        if (/(Mentor\s*&\s*Ask\s*AI|พี่เลี้ยง\s*&\s*ถาม|Clinical\s*Mentor)/i.test(txt)) {
          var cs = global.getComputedStyle ? global.getComputedStyle(el) : null;
          if (cs && (cs.position === 'fixed' || cs.position === 'sticky' || /bottom/i.test(el.getAttribute('style') || ''))) {
            el.setAttribute('data-rjm-legacy-hidden', '1');
            el.style.setProperty('display', 'none', 'important');
          }
        }
      }
    } catch (_) {}
  }

  function bootMentorMaster() {
    injectStyles();
    state.lang = getLang();

    if (!document.getElementById('rjMasterFab')) {
      fabEl = document.createElement('button');
      fabEl.id = 'rjMasterFab';
      fabEl.type = 'button';
      fabEl.setAttribute('aria-label', 'Open AI Master Ultra 2.0');
      fabEl.innerHTML =
        '<span class="rjm-fab-orb" aria-hidden="true"></span>' +
        '<span class="rjm-fab-label" data-rjm-fab-lbl>พี่เลี้ยง AI</span>' +
        '<span class="rjm-fab-tag">2.0</span>';
      fabEl.addEventListener('click', function () { openModal('mentor'); });
      document.body.appendChild(fabEl);
    } else {
      fabEl = document.getElementById('rjMasterFab');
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
    getLearnerContext: readLearnerContext,
    retrieveRelevantModules: retrieveRelevantModules
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMentorMaster, { once: true });
  } else {
    bootMentorMaster();
  }
})(typeof window !== 'undefined' ? window : globalThis);
