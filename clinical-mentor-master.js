/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — CLINICAL MENTOR & AI NAVIGATOR (AI MASTER ULTRA v2027.134)
 * ----------------------------------------------------------------------------
 * File: clinical-mentor-master.js (Zero-Dependency Production Module)
 * Public Export: window.RJCLOUD_MENTOR_MASTER
 *
 * Ultra Capabilities:
 *   1. Persistent Longitudinal Learner Memory (Tracks 10 Stages to Graduation)
 *   2. Dynamic Time-of-Day & Profession-Aware Greeting (TH / EN)
 *   3. On-Device 20-Module Clinical Knowledge Graph (Mini-RAG Grounding)
 *   4. Adaptive Weakness Coach (Reads Pre-test, Study % & AI Skill Lab 5-Axis)
 *   5. Multi-Turn Contextual AI Chat (Remembers 12 Turns Across Reloads)
 *   6. Socratic Flash-Quiz Coach (1-Tap Post-Test >= 80% Readiness Drill)
 *   7. Hands-Free Voice Input (Mic) + 24kHz Studio AI Audio Readout
 *   8. Deep-Link Classroom Bridge (Jumps Directly to Exact Module / AI Skill Lab)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.135-ai-master-frameless';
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

  var KNOWLEDGE_GRAPH = [
    { id: 1,  domain: 'policy',     th: 'บทที่ 1 นโยบายและมาตรฐานการรับบริจาคอวัยวะแห่งชาติ ปี 2027', en: 'Module 1 National Organ Donation Policy 2027', kw: ['นโยบาย', '2027', 'policy', 'standard', 'ราชวิถี', '1989', '8 ชีวิต'], factTH: 'ผู้บริจาคสมองตาย 1 ท่านช่วยต่อชีวิตใหม่ได้สูงสุด 8 ชีวิต (หัวใจ ปอด 2 ตับ ไต 2 ตับอ่อน ลำไส้เล็ก) และเนื้อเยื่ออีกหลายสิบราย รพ.ราชวิถีบุกเบิกเปลี่ยนหัวใจ-ปอดและปอดข้างเดียวแห่งแรกของไทยปี ค.ศ. 1989', factEN: 'One brain-dead donor can save up to 8 lives plus dozens via tissues. Rajavithi Hospital pioneered Thailand’s first heart-lung and single-lung transplants in 1989.' },
    { id: 2,  domain: 'ethics',     th: 'บทที่ 2 กฎหมาย จริยธรรม และบทบาทสภากาชาดไทย', en: 'Module 2 Legal Ethics & Thai Red Cross Allocation', kw: ['กฎหมาย', 'จริยธรรม', 'สภากาชาด', 'ซื้อขาย', 'ค่าใช้จ่าย', 'ethics', 'red cross', 'fair', 'cost'], factTH: 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย เป็นผู้จัดสรรอวัยวะอย่างโปร่งใสตามความเข้ากันได้ของเนื้อเยื่อและความเร่งด่วนทางการแพทย์ 100% และไม่มีค่าใช้จ่ายผ่าตัดเพิ่มเติมสำหรับครอบครัวผู้บริจาค', factEN: 'The Thai Red Cross Organ Donation Center allocates all organs transparently by tissue compatibility and urgency, with zero extra surgical cost to donor families.' },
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
    { id: 16, domain: 'ethics',     th: 'บทที่ 16 การคืนร่างผู้บริจาคอย่างสมเกียรติและการดูแลครอบครัว', en: 'Module 16 Dignified Restoration & Bereavement', kw: ['คืนร่าง', 'สมเกียรติ', 'เกียรติบัตร', 'ครอบครัว', 'bereavement', 'restoration'], factTH: 'หลังจัดเก็บอวัยวะ ทีมจะตกแต่งร่างอย่างเรียบร้อยที่สุด ส่งมอบร่างคืนครอบครัวภายใน 12–24 ชั่วโมง พร้อมใบประกาศเกียรติคุณเชิดชูเกียรติจากสภากาชาดไทย', factEN: 'After recovery, the body is restored with full dignity and returned to the family within 12–24 hours alongside a Thai Red Cross certificate of honor.' },
    { id: 17, domain: 'transplant', th: 'บทที่ 17 ภาพรวมการปลูกถ่ายไต หัวใจ ปอด และตับ รพ.ราชวิถี', en: 'Module 17 Organ Transplantation Overview', kw: ['ปลูกถ่าย', 'ไต', 'หัวใจ', 'ปอด', 'ตับ', 'transplant', 'graft'], factTH: 'การปลูกถ่ายอวัยวะช่วยคืนคุณภาพชีวิตและอายุยืนยาว โดยเฉพาะการปลูกถ่ายไตที่ช่วยให้ผู้ป่วยหลุดพ้นจากการฟอกเลือดระยะยาว', factEN: 'Transplantation restores quality of life and longevity, freeing kidney recipients from lifelong dialysis and heart/lung patients from organ failure.' },
    { id: 18, domain: 'transplant', th: 'บทที่ 18 การดูแลผู้ป่วยหลังปลูกถ่ายและยากดภูมิคุ้มกัน', en: 'Module 18 Post-Transplant Care & Immunosuppression', kw: ['ยากดภูมิ', 'immunosuppressant', 'หลังปลูกถ่าย', 'สลัดอวัยวะ', 'rejection', 'ติดเชื้อ', 'อาหารดิบ'], factTH: 'ผู้รับอวัยวะต้องทานยากดภูมิคุ้มกันตรงเวลาทุกวัน ห้ามหยุดยาเอง ห้ามทานของดิบหรือสมุนไพรที่ไม่ได้รับอนุญาต และมาตรวจระดับยากับค่าการทำงานอวัยวะตามนัดสม่ำเสมอ', factEN: 'Recipients must take immunosuppressants strictly on schedule, avoid raw foods and unverified herbs, and attend routine graft monitoring.' },
    { id: 19, domain: 'policy',     th: 'บทที่ 19 การทำงานร่วมกันของทีมสหวิชาชีพ (MDT) และตัวชี้วัด', en: 'Module 19 Multidisciplinary Team (MDT) & KPIs', kw: ['mdt', 'สหวิชาชีพ', 'kpi', 'ประสานงาน', 'tc', 'coordinator'], factTH: 'ความสำเร็จของการรับบริจาคและปลูกถ่ายอวัยวะเกิดจากความร่วมมือของทีมสหวิชาชีพ ทั้งแพทย์ พยาบาล ICU พยาบาลผู้ประสานงาน (TC) เภสัชกร และนักสังคมสงเคราะห์', factEN: 'Transplantation excellence depends on multidisciplinary coordination among physicians, ICU nurses, transplant coordinators, pharmacists, and social workers.' },
    { id: 20, domain: 'spikes',     th: 'บทที่ 20 กรณีศึกษาคุณฌิชา และการเตรียมสอบรับประกาศนียบัตร', en: 'Module 20 Nicha Case & Certification Prep', kw: ['ฌิชา', 'nicha', 'osce', 'post-test', 'สอบ', 'ใบประกาศ', 'skill lab', 'cneu'], factTH: 'เกณฑ์รับใบประกาศนียบัตร QR 2 ภาษา: เรียนครบ >= 80% (หรือเทียบโอน Onsite) + ผ่านห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา + สอบ Post-test >= 80% (พยาบาลวิชาชีพได้รับหน่วยคะแนน CNEU)', factEN: 'Certification criteria: >=80% modules (or onsite credit transfer) + 3D AI Skill Lab Nicha case + Post-test >=80% for bilingual QR digital certificate.' }
  ];

  var TEN_STAGES = [
    { step: 1,  th: 'เปิดระบบและเลือกภาษา (TH/EN)',             en: 'Welcome & Language Setup',          doTH: 'เลือกภาษาที่ถนัดและเริ่มลงทะเบียนเข้าห้องเรียน', doEN: 'Select your preferred language and begin sign-in.', nextTH: 'เข้าสู่ขั้นตอนยืนยันตัวตนบุคลากร', nextEN: 'Proceed to clinician identity verification.' },
    { step: 2,  th: 'ยืนยันตัวตนบุคลากร & OTP',                en: 'Clinician Profile & OTP',           doTH: 'กรอกเลขใบอนุญาต (หรืออีเมลสำหรับนานาชาติ) และยืนยันรหัส OTP 6 หลัก', doEN: 'Enter your license/institutional email and verify your 6-digit OTP.', nextTH: 'ปลดล็อกแบบทดสอบวัดความรู้ก่อนเรียน (Pre-test)', nextEN: 'Unlocks the baseline diagnostic Pre-test.' },
    { step: 3,  th: 'แบบทดสอบก่อนเรียน (Pre-test)',             en: 'Pre-Test Diagnostic Assessment',    doTH: 'ทำ Pre-test เพื่อประเมินพื้นฐานความรู้ (ไม่มีผลตก/ผ่าน) เพื่อวางแผนติวเฉพาะบุคคล', doEN: 'Complete the baseline Pre-test (no pass/fail penalty) to personalize your coaching.', nextTH: 'ปลดล็อกบทเรียนคลินิกครบทั้ง 20 บท', nextEN: 'Unlocks all 20 clinical modules immediately.' },
    { step: 4,  th: 'บทเรียนฐานราก (บทที่ 1–6)',                en: 'Core Foundation (Modules 1–6)',     doTH: 'ศึกษาหลักนโยบาย จริยธรรม สภากาชาดไทย และพยาธิสรีรวิทยาภาวะสมองตาย', doEN: 'Study national policy, ethics, Thai Red Cross allocation, and brain death physiology.', nextTH: 'ก้าวสู่ทักษะสื่อสารครอบครัว SPIKES & Decoupling', nextEN: 'Advance to SPIKES & Decoupling family communication.' },
    { step: 5,  th: 'ศิลปะการสื่อสารญาติ (บทที่ 7–10)',         en: 'Family Communication (Modules 7–10)', doTH: 'เจาะลึกจิตวิทยาความสูญเสีย หลัก SPIKES และ Decoupling เพื่อเตรียมเข้าห้องฝึก 3 มิติ', doEN: 'Master grief psychology, SPIKES, and Decoupling before entering 3D Skill Lab.', nextTH: 'ศึกษาการวินิจฉัยสมองตายและดูแลผู้บริจาคใน ICU', nextEN: 'Proceed to brain death diagnosis and ICU donor care.' },
    { step: 6,  th: 'สมองตาย & มาตรฐาน Cold Chain (บทที่ 11–16)', en: 'Brain Death & Cold Chain (11–16)',  doTH: 'ทบทวนเกณฑ์แพทยสภา Apnea Test, เป้าหมาย ICU DMGs และ Cold Chain 2–4°C', doEN: 'Review brain death confirmation, ICU DMGs, and 2–4°C Cold Chain windows.', nextTH: 'ศึกษาการปลูกถ่ายอวัยวะและการดูแลหลังผ่าตัด', nextEN: 'Continue to transplantation and post-op care.' },
    { step: 7,  th: 'การปลูกถ่าย & เตรียมสอบ (บทที่ 17–20)',    en: 'Transplant & Capstone (17–20)',     doTH: 'เก็บชั่วโมงบทเรียนให้ครบ >= 80% พร้อมฟังสรุป 1 นาที 24kHz', doEN: 'Complete >= 80% of modules with 1-minute 24kHz clinical briefings.', nextTH: 'เข้าสู่ห้องฝึกจำลอง 3 มิติ AI Skill Lab คุณฌิชา', nextEN: 'Enter the 3D AI Skill Lab (Nicha Case).' },
    { step: 8,  th: 'ห้องฝึก 3 มิติ AI Skill Lab (Brain 6.0)',  en: '3D AI Skill Lab (AI Brain 6.0)',    doTH: 'ฝึกสื่อสาร 10 สเต็ปกับคุณฌิชา ตรวจกราฟความเชื่อ 5 มิติ และใช้ Time-Travel Replay แก้จุดพลาด', doEN: 'Practice 10 steps with Nicha, track the 5-dimension Belief Graph, and use Time-Travel Replay.', nextTH: 'ปลดล็อกข้อสอบวัดผลหลังเรียน (Post-test)', nextEN: 'Unlocks the Post-test Certification Exam.' },
    { step: 9,  th: 'สอบประเมินผล Post-test (>= 80%)',          en: 'Certification Post-Test (>= 80%)',  doTH: 'ทำข้อสอบ Post-test ให้ผ่านเกณฑ์ >= 80% (กดปุ่ม 🎯 ติวข้อสอบด่วน ในหน้านี้ก่อนสอบได้ค่ะ)', doEN: 'Score >= 80% on the Post-test (try 🎯 Flash Quiz here first to warm up!).', nextTH: 'ปลดล็อกใบประกาศนียบัตรดิจิทัล QR 2 ภาษา', nextEN: 'Unlocks your QR-verified bilingual certificate.' },
    { step: 10, th: 'สำเร็จหลักสูตร & ใบประกาศฯ QR 2 ภาษา',     en: 'Certified Graduate & QR Credential', doTH: 'ดาวน์โหลดใบประกาศนียบัตร PNG ไทย/อังกฤษ และทำแบบประเมินความพึงพอใจ CSAT', doEN: 'Download your TH/EN QR certificate PNG and complete the CSAT evaluation.', nextTH: 'ยินดีด้วยค่ะ! ท่านสำเร็จหลักสูตรครบ 100% พร้อมประยุกต์ใช้จริงหน้างาน', nextEN: 'Congratulations! You have completed 100% of Organ Cloud 2.0.' }
  ];

  // ==========================================================================
  // 2. PERSISTENT MEMORY, LEARNER CONTEXT & DYNAMIC GREETING ENGINE
  // ==========================================================================
  var state = {
    open: false,
    lang: 'th',
    busy: false,
    speaking: false,
    micLive: false,
    stageView: 1,
    memory: null,
    activeQuiz: null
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
    var weakestAxis = '';
    var weakestScore = 101;
    if (latestLab && latestLab.axes && typeof latestLab.axes === 'object') {
      Object.keys(latestLab.axes).forEach(function (k) {
        var v = Number(latestLab.axes[k]);
        if (Number.isFinite(v) && v < weakestScore) { weakestScore = v; weakestAxis = k; }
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
      weakestAxis: weakestAxis,
      weakestScore: weakestScore <= 100 ? weakestScore : null,
      postDone: postDone,
      posttest: (user && user.posttest) || '-',
      stage: stage
    };
  }

  function loadMemory(licenseId) {
    var def = { license: licenseId || 'GUEST', messages: [], quizCorrect: 0, quizTotal: 0, lastVisitAt: new Date().toISOString() };
    try {
      var raw = JSON.parse(localStorage.getItem(MEMORY_KEY) || 'null');
      if (raw && raw.license === (licenseId || 'GUEST') && Array.isArray(raw.messages)) {
        return Object.assign(def, raw);
      }
    } catch (_) {}
    return def;
  }

  function saveMemory(mem) {
    try {
      mem.messages = (mem.messages || []).slice(-12);
      mem.lastVisitAt = new Date().toISOString();
      localStorage.setItem(MEMORY_KEY, JSON.stringify(mem));
    } catch (_) {}
  }

  /* Dynamic Time-of-Day + Profession-Aware Salutation (Zero Hardcoded "Good morning, Doctor.") */
  function buildDynamicGreeting(ctx, lang) {
    var hr = new Date().getHours();
    var isEn = lang === 'en';
    var timeWordTH = hr >= 5 && hr < 12 ? 'สวัสดีตอนเช้าค่ะ' : (hr >= 12 && hr < 17 ? 'สวัสดีตอนบ่ายค่ะ' : (hr >= 17 && hr < 22 ? 'สวัสดีตอนเย็นค่ะ' : 'สวัสดีรอบดึกค่ะ (ดูแลสุขภาพช่วงเข้าเวรนะคะ)'));
    var timeWordEN = hr >= 5 && hr < 12 ? 'Good morning' : (hr >= 12 && hr < 17 ? 'Good afternoon' : (hr >= 17 && hr < 22 ? 'Good evening' : 'Welcome to your late-shift study'));

    var prof = String(ctx.profession || '');
    var roleTitleEN = /แพทย์|doctor/i.test(prof) ? 'Doctor' : (/พยาบาล|nurse/i.test(prof) ? 'Nurse' : 'Clinician');
    var displayName = ctx.name ? ctx.name : (isEn ? roleTitleEN : 'บุคลากรทางการแพทย์');

    if (isEn) {
      var focusEN = ctx.weakestAxis
        ? (' I noticed from your AI Skill Lab that focusing on ' + ctx.weakestAxis.toUpperCase() + ' (' + ctx.weakestScore + '%) will boost your mastery.')
        : (' You are currently at Stage ' + ctx.stage + '/10 (' + ctx.studyPct + '% modules completed).');
      return timeWordEN + ', ' + displayName + '.' + focusEN + ' Ask any clinical question across all 20 modules, or tap 🎯 Flash Quiz to prepare for your Post-test.';
    }
    var focusTH = ctx.weakestAxis
      ? (' จากผลฝึก AI Skill Lab ล่าสุด แกน ' + ctx.weakestAxis.toUpperCase() + ' (' + ctx.weakestScore + '%) ยังพัฒนาเพิ่มได้อีกนะคะ เค้าพร้อมช่วยติวจุดนี้ให้ค่ะ')
      : (' ตอนนี้ท่านอยู่ขั้นตอนที่ ' + ctx.stage + '/10 (เรียนไปแล้ว ' + ctx.studyPct + '%) ค่ะ');
    return timeWordTH + ' ' + displayName + focusTH + ' สามารถพิมพ์หรือกดไมค์ถามได้ทุกเรื่องใน 20 บทเรียน หรือกด 🎯 ติวข้อสอบด่วนได้เลยนะคะ';
  }

  // ==========================================================================
  // 3. ON-DEVICE MINI-RAG RETRIEVER & AI MASTER GEMINI ORCHESTRATOR
  // ==========================================================================
  function retrieveRelevantModules(query, topK) {
    var q = String(query || '').toLowerCase();
    var scored = KNOWLEDGE_GRAPH.map(function (m) {
      var score = 0;
      if (q.indexOf(String(m.id)) !== -1 && (q.indexOf('บท') !== -1 || q.indexOf('module') !== -1 || q.indexOf('lesson') !== -1)) score += 6;
      for (var i = 0; i < m.kw.length; i++) {
        if (q.indexOf(m.kw[i].toLowerCase()) !== -1) score += 3;
      }
      return { mod: m, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    var hits = scored.filter(function (x) { return x.score > 0; }).slice(0, topK || 3).map(function (x) { return x.mod; });
    return hits.length > 0 ? hits : [KNOWLEDGE_GRAPH[7], KNOWLEDGE_GRAPH[10], KNOWLEDGE_GRAPH[13]];
  }

  function buildLocalGroundedFallback(query, ragMods, lang) {
    var isEn = lang === 'en';
    var top = ragMods[0] || KNOWLEDGE_GRAPH[0];
    return isEn
      ? ('[' + top.en + '] ' + top.factEN + ' — Tap the quick-jump chip above if you would like to open this module directly.')
      : ('[อ้างอิง ' + top.th + '] ' + top.factTH + ' — หากต้องการทบทวนเชิงลึก สามารถแตะเปิดบทเรียนนี้จากแถบด้านบนได้เลยค่ะ');
  }

  async function askAiMaster(userQuery, ctx, mem, lang) {
    var isEn = lang === 'en';
    var ragMods = retrieveRelevantModules(userQuery, 3);
    var ragContext = ragMods.map(function (m) {
      return '- ' + (isEn ? (m.en + ': ' + m.factEN) : (m.th + ': ' + m.factTH));
    }).join('\n');

    var sysPrompt = [
      isEn
        ? 'You are AI Master Ultra — Senior Clinical Mentor for Organ Cloud 2.0 (Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand).'
        : 'คุณคือ AI Master Ultra — อาจารย์พี่เลี้ยงคลินิกอาวุโสประจำหลักสูตร organ cloud 2.0 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      'LEARNER PROFILE (Zero-PII): Name=' + (ctx.name || 'Clinician') + ', Profession=' + (ctx.profession || 'MDT') + ', Stage=' + ctx.stage + '/10, Study=' + ctx.studyPct + '%, Pretest=' + ctx.pretest + ', AI_SkillLab=' + (ctx.labScore !== null ? ctx.labScore + '/100' : 'Not yet') + (ctx.weakestAxis ? (', WeakestAxis=' + ctx.weakestAxis) : '') + ', Posttest=' + ctx.posttest + '.',
      'GROUNDED RAJAVITHI 20-MODULE KNOWLEDGE (Cite exact module number when relevant):\n' + ragContext,
      isEn
        ? 'RULES: Respond concisely in 100% pure English (2–4 crisp clinical sentences). Be warm, empowering, accurate to Rajavithi 2027 standards, and recommend the next logical step toward graduation.'
        : 'กติกา: ตอบเป็นภาษาไทยที่สุภาพ อบอุ่น กระชับ ชัดเจน (2–4 ประโยค) อ้างอิงเลขบทเรียนจริงของ รพ.ราชวิถีเสมอ และช่วยแนะนำก้าวถัดไปให้ผู้เรียนจบหลักสูตรได้อย่างมั่นใจ'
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

  /* ==========================================================================
   * 4. SOCRATIC FLASH-QUIZ BANK (TARGETED BY WEAKNESS FOR POST-TEST >= 80%)
   * ========================================================================== */
  var FLASH_QUIZ_BANK = [
    { axis: 'decoupling', mod: 9,  qTH: 'หลักการ "Decoupling" ข้อใดถูกต้องที่สุด?', qEN: 'Which best describes the "Decoupling" strategy?', optsTH: ['ขอบริจาคพร้อมตอนแจ้งข่าวสมองตาย', 'แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะ', 'ให้ญาติเซ็นยินยอมก่อนแจ้งอาการ'], optsEN: ['Ask for donation during death notification', 'Separate brain death notification from the donation discussion', 'Hand over consent forms immediately'], ans: 1, expTH: 'บทที่ 9: ต้องแยกเวลาให้ญาติเข้าใจและยอมรับการเสียชีวิตจากภาวะสมองตายก่อนเสมอ ห้ามเร่งรัดค่ะ', expEN: 'Module 9: Always separate death notification from donation discussion so the family can process grief first.' },
    { axis: 'clarity',    mod: 11, qTH: 'หากญาติเห็นแขนผู้ป่วยสมองตายขยับกระตุก (Lazarus Sign) ควรอธิบายอย่างไร?', qEN: 'How should you explain an arm twitch (Lazarus Sign) in a brain-dead patient?', optsTH: ['ผู้ป่วยกำลังจะฟื้นคืนสติ', 'เป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณการฟื้นตัวของสมอง', 'ต้องหยุดเครื่องช่วยหายใจทันที'], optsEN: ['The patient is waking up', 'It is a spinal cord reflex, not a sign of brain recovery', 'Turn off the ventilator immediately'], ans: 1, expTH: 'บทที่ 11: Lazarus Sign เป็น Spinal Reflex จากไขสันหลัง โดยสมองและก้านสมองหยุดทำงานถาวรแล้วค่ะ', expEN: 'Module 11: Lazarus sign originates from spinal reflexes while brainstem function has permanently ceased.' },
    { axis: 'clarity',    mod: 14, qTH: 'อุณหภูมิ Cold Chain มาตรฐานสำหรับเก็บรักษาไตระหว่างขนส่งคือข้อใด?', qEN: 'What is the target Cold-Chain temperature for transporting recovered kidneys?', optsTH: ['-18°C ด้วยน้ำแข็งแห้ง', '2–4°C ในน้ำแข็งบดละลาย', '15–20°C อุณหภูมิห้อง'], optsEN: ['-18°C with dry ice', '2–4°C in melting crushed ice', '15–20°C room temperature'], ans: 1, expTH: 'บทที่ 14: เก็บรักษาที่ 2–4°C ในน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งเพราะจะทำลายเซลล์อวัยวะค่ะ', expEN: 'Module 14: Store at 2–4°C in melting crushed ice—never dry ice, which freezes and destroys tissue.' },
    { axis: 'ethics',     mod: 2,  qTH: 'ข้อใดถูกต้องเกี่ยวกับค่าใช้จ่ายในการผ่าตัดจัดเก็บอวัยวะ?', qEN: 'Which statement about organ recovery surgery costs is correct?', optsTH: ['ครอบครัวผู้บริจาคต้องร่วมจ่าย 50%', 'ไม่มีค่าใช้จ่ายเพิ่มเติมใดๆ สำหรับครอบครัวผู้บริจาค', 'ต้องจ่ายค่าขนส่งอวัยวะเอง'], optsEN: ['Family pays 50% of OR fees', 'Zero extra surgical cost to the donor’s family', 'Family pays transport fees'], ans: 1, expTH: 'บทที่ 2: ครอบครัวผู้บริจาคไม่มีค่าใช้จ่ายผ่าตัดจัดเก็บอวัยวะเพิ่มเติม และได้รับเกียรติบัตรจากสภากาชาดไทยค่ะ', expEN: 'Module 2: Donor families incur zero extra recovery costs and receive a Thai Red Cross certificate of honor.' },
    { axis: 'autonomy',   mod: 10, qTH: 'เมื่อญาติขอเวลาปรึกษาญาติผู้ใหญ่ก่อนตัดสินใจ ทีมควรปฏิบัติอย่างไร?', qEN: 'When a grieving family asks for time to consult elders, what should you do?', optsTH: ['เร่งให้เซ็นภายใน 5 นาที', 'เคารพการตัดสินใจ เปิดพื้นที่ให้ครอบครัวปรึกษากันโดยไม่กดดัน', 'ยุติการตอบคำถามทั้งหมด'], optsEN: ['Urge them to sign within 5 minutes', 'Respect their autonomy and give unhurried space without pressure', 'End all communication'], ans: 1, expTH: 'บทที่ 10: การเคารพสิทธิ์การตัดสินใจของครอบครัว 100% โดยไม่กดดันคือหัวใจจริยธรรมคลินิกค่ะ', expEN: 'Module 10: Unconditional respect for autonomous family decision-making is a core ethical principle.' }
  ];

  function pickAdaptiveQuiz(ctx) {
    var weak = String(ctx.weakestAxis || '').toLowerCase();
    var match = FLASH_QUIZ_BANK.find(function (q) { return q.axis === weak; });
    if (match && Math.random() > 0.35) return match;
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

    // Gentle browser fallback if offline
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
  // 6. CLASSROOM BRIDGE NAVIGATION & STYLES (APPLE CERAMIC ULTRA POLISH)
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
      '.rjm-fab-tag{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9px;letter-spacing:0.12em;text-transform:uppercase;color:#0f766e;opacity:0.82;margin-left:1px;}',
      'html[data-theme="dark"] .rjm-fab-tag{color:#5eead4;}',
      '@keyframes rjmOrbBreathe{0%,100%{transform:scale(0.92);opacity:0.86;}50%{transform:scale(1.12);opacity:1;}}',
      '@keyframes rjmKeynoteFlow{0%{background-position:0% 50%;}100%{background-position:220% 50%;}}',

      /* Modal Backdrop & Apple Ceramic Sheet */
      '#rjMasterModal{position:fixed;inset:0;z-index:175;display:none;align-items:flex-end;justify-content:center;padding:12px;background:rgba(7,11,20,0.56);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);}',
      '@media(min-width:640px){#rjMasterModal{align-items:center;padding:20px;}}',
      '#rjMasterModal.is-open{display:flex;}',
      '.rjm-sheet{width:100%;max-width:480px;max-height:90dvh;display:flex;flex-direction:column;border-radius:30px;overflow:hidden;background:linear-gradient(160deg,#f7f9fc 0%,#e9eff5 100%);color:#1d1d1f;border:1px solid rgba(255,255,255,0.96);box-shadow:0 32px 72px -18px rgba(15,23,42,0.36);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;}',
      'html[data-theme="dark"] .rjm-sheet{background:linear-gradient(160deg,#151e30 0%,#0b101b 100%);color:#f8fafc;border-color:rgba(255,255,255,0.14);box-shadow:0 34px 80px -16px rgba(0,0,0,0.82);}',

      '.rjm-head{padding:16px 18px 12px;border-bottom:1px solid rgba(15,23,42,0.08);display:flex;align-items:flex-start;justify-content:space-between;gap:10px;}',
      'html[data-theme="dark"] .rjm-head{border-bottom-color:rgba(255,255,255,0.10);}',
      '.rjm-close{width:34px;height:34px;border-radius:9999px;border:1px solid rgba(15,23,42,0.10);background:rgba(255,255,255,0.85);color:#334155;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}',
      'html[data-theme="dark"] .rjm-close{background:rgba(255,255,255,0.10);border-color:rgba(255,255,255,0.14);color:#e2e8f0;}',

      '.rjm-body{padding:14px 18px 18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch;}',
      '.rjm-progress{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:8px;}',
      '.rjm-seg{height:4px;border-radius:9999px;background:rgba(15,23,42,0.12);}',
      'html[data-theme="dark"] .rjm-seg{background:rgba(255,255,255,0.14);}',
      '.rjm-seg.is-done{background:#0f766e;}',
      '.rjm-seg.is-now{background:linear-gradient(90deg,#0f766e,#0284c7);box-shadow:0 0 8px rgba(15,118,110,0.5);}',

      '.rjm-card{border-radius:20px;padding:12px 14px;background:rgba(255,255,255,0.84);border:1px solid rgba(255,255,255,0.96);box-shadow:0 6px 18px -10px rgba(15,23,42,0.12);}',
      'html[data-theme="dark"] .rjm-card{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.10);box-shadow:none;}',

      '.rjm-chips{display:flex;flex-wrap:wrap;gap:6px;}',
      '.rjm-chip{padding:6px 11px;border-radius:9999px;font-size:11px;font-weight:500;border:1px solid rgba(15,118,110,0.22);background:rgba(15,118,110,0.07);color:#0f766e;cursor:pointer;touch-action:manipulation;transition:all 0.16s ease;}',
      '.rjm-chip:hover{background:#0f766e;color:#ffffff;}',
      'html[data-theme="dark"] .rjm-chip{background:rgba(94,234,212,0.12);border-color:rgba(94,234,212,0.26);color:#5eead4;}',

      '.rjm-chat-log{max-height:190px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-right:2px;}',
      '.rjm-msg{font-size:12.5px;line-height:1.55;padding:9px 12px;border-radius:16px;max-width:92%;word-break:break-word;}',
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

      '.rjm-voice-btn{width:100%;padding:11px 16px;border-radius:9999px;border:none;background:linear-gradient(135deg,#2563eb 0%,#4f46e5 100%);color:#ffffff;font-size:12.5px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 22px -8px rgba(37,99,235,0.52);}',
      '.rjm-nav-row{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center;}',
      '.rjm-nav-btn{padding:8px 12px;border-radius:9999px;border:1px solid rgba(15,23,42,0.10);background:rgba(255,255,255,0.88);color:#1e293b;font-size:11.5px;font-weight:600;cursor:pointer;}',
      'html[data-theme="dark"] .rjm-nav-btn{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14);color:#e2e8f0;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 7. DOM RENDERING & EVENT HANDLERS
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
      : ('<span>🔊</span><span>' + (isEn ? 'Listen to AI Master Guide (24kHz)' : 'ฟังเสียงแนะนำจาก AI Master (24kHz)') + '</span>');
  }

  function updateMicUi() {
    if (!modalEl) return;
    var btn = modalEl.querySelector('#rjmMicBtn');
    if (btn) btn.classList.toggle('is-live', state.micLive);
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

    var segsHtml = TEN_STAGES.map(function (st) {
      var cls = st.step < ctx.stage ? 'is-done' : (st.step === state.stageView ? 'is-now' : '');
      return '<span class="rjm-seg ' + cls + '"></span>';
    }).join('');

    var chatHtml = '<div class="rjm-msg is-ai">' + escapeHtml(greeting) + '</div>' +
      (state.memory.messages || []).map(function (m) {
        return '<div class="rjm-msg ' + (m.role === 'user' ? 'is-user' : 'is-ai') + '">' + escapeHtml(m.text) + '</div>';
      }).join('');

    var quizHtml = '';
    if (state.activeQuiz) {
      var q = state.activeQuiz;
      var opts = isEn ? q.optsEN : q.optsTH;
      quizHtml =
        '<div class="rjm-card" style="border-color:rgba(15,118,110,0.35);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
            '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">🎯 ' + (isEn ? ('FLASH QUIZ • MODULE ' + q.mod) : ('ติวข้อสอบด่วน • อ้างอิงบทที่ ' + q.mod)) + '</span>' +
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

    var adaptiveBanner = '';
    if (ctx.weakestAxis) {
      adaptiveBanner =
        '<div style="font-size:11px;padding:7px 11px;border-radius:14px;background:rgba(245,158,11,0.12);color:#b45309;font-weight:600;">' +
          '🧠 ' + (isEn
            ? ('Adaptive Focus: Boost ' + ctx.weakestAxis.toUpperCase() + ' (' + ctx.weakestScore + '%) before Post-test')
            : ('แผนติวเฉพาะบุคคล: เสริมแกน ' + ctx.weakestAxis.toUpperCase() + ' (' + ctx.weakestScore + '%) ก่อนสอบ Post-test')) +
        '</div>';
    }

    modalEl.innerHTML =
      '<div class="rjm-sheet" role="dialog" aria-modal="true" aria-label="Clinical Mentor AI Master Ultra">' +
        '<div class="rjm-head">' +
          '<div style="min-width:0;flex:1;">' +
            '<div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:14.5px;">' +
              '<span>🧭</span><span>Clinical Mentor • AI Master Ultra</span>' +
            '</div>' +
            '<div style="font-size:11px;color:#0f766e;margin-top:2px;font-family:monospace;">' +
              'Stage ' + ctx.stage + '/10 • ' + escapeHtml(ctx.license) + ' • ' + ctx.studyPct + '%' +
            '</div>' +
            '<div class="rjm-progress">' + segsHtml + '</div>' +
          '</div>' +
          '<button type="button" id="rjmCloseBtn" class="rjm-close" aria-label="Close">✕</button>' +
        '</div>' +

        '<div class="rjm-body">' +
          adaptiveBanner +
          '<div class="rjm-card" style="display:flex;flex-direction:column;gap:10px;">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;">' +
              '<span style="font-size:11.5px;font-weight:700;color:#0284c7;">✨ ' + (isEn ? 'AI Master Tutor (20-Module RAG + Memory)' : 'ถาม AI Master (จำบริบท + อ้างอิง 20 บทจริง)') + '</span>' +
              (state.memory.messages.length > 0 ? '<button type="button" id="rjmClearChat" style="border:none;background:transparent;font-size:10.5px;color:#64748b;cursor:pointer;">' + (isEn ? 'Clear' : 'ล้างแชท') + '</button>' : '') +
            '</div>' +
            '<form id="rjmChatForm" class="rjm-form">' +
              '<button type="button" id="rjmMicBtn" class="rjm-mic" title="Voice input">🎙️</button>' +
              '<input id="rjmChatInput" class="rjm-input" type="text" autocomplete="off" placeholder="' + (isEn ? 'Ask a clinical question...' : 'พิมพ์หรือพูดถามคลินิก...') + '" />' +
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
          '</div>' +
        '</div>' +
      '</div>';

    // Scroll chat log to bottom
    var logEl = modalEl.querySelector('#rjmChatLog');
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
    updateVoiceButtonUi();
    updateMicUi();

    // Wire events
    var closeBtn = modalEl.querySelector('#rjmCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    var clearBtn = modalEl.querySelector('#rjmClearChat');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      state.memory.messages = [];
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
        state.busy = true;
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

    var quizBtn = modalEl.querySelector('#rjmStartQuiz');
    if (quizBtn) quizBtn.addEventListener('click', function () {
      state.activeQuiz = pickAdaptiveQuiz(ctx);
      renderModalContent();
    });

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
        var feedback = (ok
          ? (isEn ? '✓ Spot on! ' : '✓ ถูกต้องยอดเยี่ยมค่ะ! ')
          : (isEn ? '💡 Almost! ' : '💡 เกือบถูกค่ะ! ')) + (isEn ? q.expEN : q.expTH);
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
        var speakStr = lastAi ? lastAi.text : ((isEn ? (stageObj.en + '. ' + stageObj.doEN) : (stageObj.th + ' ' + stageObj.doTH)));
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

  function openModal() {
    var ctx = readLearnerContext();
    state.stageView = ctx.stage;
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
      fabEl.setAttribute('aria-label', 'Open Clinical Mentor AI Master');
      fabEl.innerHTML =
        '<span class="rjm-fab-orb" aria-hidden="true"></span>' +
        '<span class="rjm-fab-label" data-rjm-fab-lbl>พี่เลี้ยง AI</span>' +
        '<span class="rjm-fab-tag">ULTRA</span>';
      fabEl.addEventListener('click', openModal);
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
    getLearnerContext: readLearnerContext,
    retrieveRelevantModules: retrieveRelevantModules
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootMentorMaster, { once: true });
  } else {
    bootMentorMaster();
  }
})(typeof window !== 'undefined' ? window : globalThis);
