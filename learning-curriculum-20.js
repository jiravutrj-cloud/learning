/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy (learn.coerj.com)
 * File   : learning-curriculum-20.js (v2027.251 • Full 20 Real-Video Modules)
 * Export : window.RJCLOUD_CURRICULUM_20
 * Role   : Complete, distinct bilingual (TH/EN) clinical study guides aligned 1:1
 *          with all 20 real training videos (Service Plan, Eye Donation, Ethics,
 *          Coordination, Kidney Transplant, Potential Donors, Packaging, Family
 *          Approach, Brain Death, Donor Management, Procurement & Post-KT EP 1–6).
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.251-curriculum-20-real-content';

  var CURRICULUM_20 = [
    {
      id: 1, unit: 'Unit 1', min: 24,
      th: 'ยุทธศาสตร์และเป้าหมายการพัฒนาระบบบริการสุขภาพ (Service plan)',
      en: 'National Health Service Plan Strategy & Executive Leadership',
      speakerTH: 'พญ.กรทิพย์ ผลโภค • เลขานุการ Service Plan สาขารับบริจาคและปลูกถ่ายอวัยวะ',
      speakerEN: 'Dr. Korntip Polpoke • Secretary, National Service Plan for Organ Donation',
      overviewTH: 'วิเคราะห์สถานการณ์ผู้ป่วยรอรับอวัยวะในประเทศไทยกว่า 8,000 ราย เป้าหมายยุทธศาสตร์ Service Plan ระดับชาติ เพื่อลดการตกหล่นของผู้ป่วยที่มีศักยภาพบริจาค (Missed Potential Donors) และบทบาทผู้บริหารโรงพยาบาลในการขับเคลื่อนระบบรับบริจาคและปลูกถ่ายอวัยวะครบวงจร',
      overviewEN: 'Overview of Thailand’s national transplant waiting list (>8,000 patients), Service Plan strategic targets to eliminate missed potential donors, and hospital executive sponsorship.',
      keyPointsTH: [
        'ผู้บริจาคอวัยวะสมองตาย 1 ท่าน สามารถช่วยต่อชีวิตใหม่ได้สูงสุดถึง 8 ชีวิต พร้อมคืนแสงสว่างจากกระจกตาและเนื้อเยื่ออีกหลายสิบราย',
        'ตัวชี้วัดหลักระดับสากลคือ Conversion Rate (อัตราเปลี่ยนผู้มีศักยภาพเป็นผู้บริจาคจริง) และจำนวนผู้บริจาคต่อล้านประชากร (PMP)',
        'การสนับสนุนจากผู้บริหารโรงพยาบาลด้านอัตรากำลังพยาบาลผู้ประสานงาน (TC) เตียง ICU และคิวห้องผ่าตัด เป็นปัจจัยชี้ขาดความสำเร็จ',
        'อวัยวะทุกชิ้นในประเทศไทยจัดสรรผ่านระบบคิวกลางของศูนย์รับบริจาคอวัยวะ สภากาชาดไทย อย่างโปร่งใส 100%'
      ],
      keyPointsEN: [
        'One brain-dead donor can save up to 8 vital-organ lives plus restore sight and heal dozens via corneas and tissues.',
        'Core KPIs include Potential-to-Actual Conversion Rate and Deceased Donors Per Million Population (PMP).',
        'Active hospital executive support for TC staffing, ICU beds, and OR access drives sustainable performance.',
        'All national organ allocation is transparently governed by the Thai Red Cross Organ Donation Center.'
      ],
      bedsideActionTH: 'ร่วมทบทวนตัวชี้วัดผู้เสียชีวิตจากบาดเจ็บสมองรุนแรง (GCS ≤ 8) ใน ER/ICU ทุกเดือน และนำเสนอผู้บริหารเพื่อปลดล็อกอุปสรรคหน้างาน',
      bedsideActionEN: 'Audit severe brain-injury deaths (GCS ≤ 8) in ER/ICU monthly and report system bottlenecks to hospital leadership.'
    },
    {
      id: 2, unit: 'Unit 2', min: 24,
      th: 'แนวทางการประเมินผู้เสียชีวิตเพื่อบริจาคดวงตาและการประสานงานจัดเก็บดวงตา',
      en: 'Deceased Donor Evaluation & Coordination for Eye and Corneal Donation',
      overviewTH: 'หลักเกณฑ์การคัดกรองผู้เสียชีวิตเพื่อบริจาคดวงตา ความแตกต่างจากการบริจาคอวัยวะภายใน ข้อห้ามเด็ดขาดตามมาตรฐานศูนย์ดวงตาสภากาชาดไทย และเทคนิคการดูแลถนอมกระจกตาก่อนทีมจัดเก็บเดินทางมาถึง',
      overviewEN: 'Screening protocols for ocular donation after cardiac or brain death, Thai Red Cross Eye Bank contraindications, and immediate pre-recovery corneal protection.',
      keyPointsTH: [
        'การบริจาคดวงตาทำได้ทั้งกรณีหัวใจหยุดเต้นตามปกติและภาวะสมองตาย โดยไม่จำเป็นต้องตรวจจับคู่หมู่เลือด ABO หรือ HLA',
        'กรอบเวลาทอง (Golden Window) ในการจัดเก็บดวงตาคือภายใน 6–8 ชั่วโมงหลังเสียชีวิต เพื่อรักษาเซลล์เยื่อบุชั้นในกระจกตา (Endothelium)',
        'ข้อห้ามเด็ดขาด ได้แก่ โรคพิษสุนัขบ้า (Rabies), โรคพรีออน (CJD), การติดเชื้อ HIV/ไวรัสตับอักเสบบี–ซี, ติดเชื้อในกระแสเลือดรุนแรง และมะเร็งเม็ดเลือดขาว',
        'ผู้ป่วยสูงอายุ มีสายตาสั้น–ยาว หรือเคยผ่าตัดต้อกระจกใส่เลนส์เทียม ยังสามารถประเมินบริจาคกระจกตาได้'
      ],
      keyPointsEN: [
        'Corneal donation is feasible after both circulatory and brain death without ABO or HLA matching.',
        'The golden window for ocular recovery is within 6–8 hours post-mortem to preserve corneal endothelial cells.',
        'Absolute contraindications include rabies, prion disease (CJD), HIV, active viral hepatitis, uncontrolled sepsis, and hematologic malignancies.',
        'Advanced age, refractive errors, or prior uncomplicated cataract surgery do not automatically exclude donors.'
      ],
      bedsideActionTH: 'หลังผู้ป่วยเสียชีวิตและครอบครัวมีเจตนาบริจาค ให้หยอดน้ำเกลือปลอดเชื้อ ปิดเปลือกตาสนิท วางก๊อซชุ่ม NSS หมาดๆ ประคบเย็นเบาๆ หนุนศีรษะสูง 15–30 องศา และรีบแจ้งศูนย์ดวงตา',
      bedsideActionEN: 'Instill sterile saline drops, gently tape eyelids closed under moist saline gauze with cool packs, elevate the head 15–30°, and notify the Eye Bank promptly.'
    },
    {
      id: 3, unit: 'Unit 3', min: 24,
      th: 'จริยธรรม กฎหมายที่เกี่ยวข้องกับการรับบริจาคอวัยวะ และข้อบังคับแพทยสภา',
      en: 'Bioethics, Organ Donation Law & Thai Medical Council Regulations',
      overviewTH: 'หลักจริยธรรมการแพทย์ 4 ประการ ปฏิญญาอิสตันบูลต่อต้านการซื้อขายอวัยวะ กฎเหล็ก Dead Donor Rule ข้อบังคับแพทยสภาว่าด้วยการวินิจฉัยสมองตาย และการประสานงานคดีนิติเวชกับพนักงานสอบสวน',
      overviewEN: 'Foundational bioethics, Declaration of Istanbul anti-commercialization standards, the Dead Donor Rule, Thai Medical Council regulations, and forensic clearance.',
      keyPointsTH: [
        'กฎเหล็ก Dead Donor Rule: ต้องยืนยันภาวะสมองตายสมบูรณ์ก่อนเสมอ และคณะแพทย์ผู้วินิจฉัยสมองตายต้องแยกอิสระจากทีมผ่าตัดปลูกถ่าย 100%',
        'ในประเทศไทย แม้ผู้เสียชีวิตจะมีบัตรแสดงความจำนงบริจาคอวัยวะแล้ว ยังคงต้องได้รับความยินยอมเป็นลายลักษณ์อักษรจากญาติสายตรงทุกครั้ง',
        'กรณีเสียชีวิตจากอุบัติเหตุจราจรหรือคดีความ ต้องได้รับหนังสืออนุญาตจากพนักงานสอบสวนและแพทย์นิติเวชก่อนเริ่มจัดเก็บอวัยวะ',
        'ห้ามซื้อขายหรือแลกเปลี่ยนผลประโยชน์ใดๆ ตามปฏิญญาอิสตันบูล และรักษาความลับข้อมูลเชื่อมโยงผู้บริจาค–ผู้รับตามกฎหมาย PDPA'
      ],
      keyPointsEN: [
        'Dead Donor Rule: Brain death must be certified by physicians completely independent from the transplant and procurement teams.',
        'In Thailand, written next-of-kin consent is legally and ethically mandatory even when the decedent carried a donor card.',
        'Trauma or medico-legal deaths require formal written clearance from police investigators and forensic pathologists before retrieval.',
        'Strictly uphold the Declaration of Istanbul banning commercialization and maintain donor–recipient anonymity under PDPA.'
      ],
      bedsideActionTH: 'ตรวจสอบความครบถ้วนของเอกสารยินยอมญาติสายตรง ใบรับรองสมองตาย 3 แพทย์ และหนังสืออนุญาตนิติเวช (หากเป็นคดี) ให้ครบ 100% ก่อนนำเข้าห้องผ่าตัด',
      bedsideActionEN: 'Verify signed next-of-kin consent, 3-physician brain-death certification, and forensic/police clearance (for trauma cases) before OR transfer.'
    },
    {
      id: 4, unit: 'Unit 4', min: 24,
      th: 'ความสำคัญของการบริจาคและปลูกถ่ายอวัยวะ และบทบาทของบุคลากรสหวิชาชีพ',
      en: 'Clinical Impact of Organ Transplantation & Multidisciplinary Team Roles',
      overviewTH: 'คุณค่าของการปลูกถ่ายอวัยวะต่อการรอดชีวิตและคุณภาพชีวิตผู้ป่วยระยะสุดท้าย ตลอดจนบทบาทเชื่อมโยงของทีมสหวิชาชีพ (MDT) ตั้งแต่ห้องฉุกเฉิน ICU ห้องผ่าตัด เภสัชกร นักโภชนาการ และพยาบาลผู้ประสานงาน',
      overviewEN: 'Survival and quality-of-life impact of transplantation and coordinated roles of ER, ICU, OR, pharmacy, nutrition, and Transplant Coordinator teams.',
      keyPointsTH: [
        'การปลูกถ่ายไตให้อัตราการรอดชีวิตและคุณภาพชีวิตสูงกว่าการฟอกเลือดระยะยาว พร้อมลดภาระงบประมาณสาธารณสุขของประเทศ',
        'สำหรับผู้ป่วยหัวใจวาย ปอดวาย หรือตับวายระยะสุดท้าย การปลูกถ่ายอวัยวะคือทางเลือกเดียวที่ช่วยรักษาชีวิตไว้ได้',
        'พยาบาล ER และ ICU เป็นด่านหน้าสำคัญในการตรวจพบผู้ป่วยบาดเจ็บสมองรุนแรงและส่งต่อสัญญาณเตือนให้ทีม TC ตั้งแต่ระยะแรก',
        'ความปลอดภัยของผู้รับอวัยวะขึ้นอยู่กับการซักประวัติเสี่ยง (DRAI) และส่งต่อข้อมูลคลินิกที่ถูกต้องแม่นยำระหว่างทีมสหวิชาชีพ'
      ],
      keyPointsEN: [
        'Kidney transplantation offers superior survival, quality of life, and cost-effectiveness compared with lifelong dialysis.',
        'For end-stage heart, lung, and liver failure, organ transplantation is the sole life-saving therapy.',
        'ER and ICU nurses serve as the frontline safety net for early donor recognition and referral.',
        'Recipient safety relies on thorough Donor Risk Assessment Interviews (DRAI) and accurate multidisciplinary handovers.'
      ],
      bedsideActionTH: 'สร้างวัฒนธรรมการสื่อสารแบบ SBAR ระหว่างทีม ER/ICU กับพยาบาลผู้ประสานงานทันทีเมื่อพบผู้ป่วยสมองบาดเจ็บรุนแรงที่มีแนวโน้มเข้าสู่ภาวะสมองตาย',
      bedsideActionEN: 'Initiate structured SBAR notifications from ER/ICU to the Transplant Coordinator whenever severe brain injury progresses toward brain death.'
    },
    {
      id: 5, unit: 'Unit 5', min: 24,
      th: 'การประสานงานเมื่อมีผู้บริจาคอวัยวะสมองตาย และหลักเกณฑ์การจัดสรรอวัยวะ',
      en: 'Brain-Dead Donor Coordination & Thai Red Cross Allocation Criteria',
      overviewTH: 'ขั้นตอนการประสานงานตั้งแต่ยืนยันสมองตาย การเจาะเลือดตรวจหมู่เลือด ABO, HLA, Serology/NAT โดยระวังภาวะ Hemodilution จนถึงการส่งข้อมูลเข้าศูนย์รับบริจาคอวัยวะสภากาชาดไทยและการนัดเวลาห้องผ่าตัดหลายสถาบัน',
      overviewEN: 'End-to-end donor coordination: ABO/HLA/serology workup, hemodilution verification, Thai Red Cross allocation criteria, and multi-center OR scheduling.',
      keyPointsTH: [
        'ต้องตรวจสอบหาเลือด Pre-transfusion ก่อนได้รับเลือดหรือสารน้ำปริมาณมาก เพื่อป้องกันผลลวงลบจากภาวะเลือดเจือจาง (Hemodilution)',
        'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย จัดสรรอวัยวะตามหมู่เลือด ABO ความเข้ากันได้ของเนื้อเยื่อ HLA ขนาดอวัยวะ ความเร่งด่วน และระยะเวลารอคอย',
        'ข้อมูลที่ต้องส่งรายงานครบถ้วน ได้แก่ อายุ น้ำหนัก–ส่วนสูง สาเหตุเสียชีวิต ค่าการทำงานรายอวัยวะ ยากระตุ้นความดัน และผลคัดกรองเชื้อ',
        'การประสานนัดเวลา Aortic Cross-Clamp ต้องสอดประสานกับทีมจัดเก็บหัวใจ ปอด ตับ และไต เพื่อให้ทันกรอบเวลาทอง CIT'
      ],
      keyPointsEN: [
        'Prioritize pre-transfusion admission blood samples to prevent false-negative infectious serology caused by hemodilution.',
        'Thai Red Cross allocation matches ABO compatibility, HLA typing, organ size, medical urgency, and waitlist duration.',
        'Complete referral packets include anthropometrics, cause of death, organ-specific labs, vasopressor doses, and serology/NAT.',
        'Synchronize OR cross-clamp timing across thoracic and abdominal teams to minimize cold ischemia times.'
      ],
      bedsideActionTH: 'เตรียมชุดแบบฟอร์มประเมินผู้บริจาค ตรวจสอบตัวอย่างเลือดในธนาคารเลือดก่อนรับเลือด และประสานคิวห้องผ่าตัดล่วงหน้ากับวิสัญญีและศูนย์รับบริจาคฯ',
      bedsideActionEN: 'Check blood bank admission tubes first, assemble complete donor labs, and coordinate OR/anesthesia readiness early.'
    },
    {
      id: 6, unit: 'Unit 6', min: 24,
      th: 'การเตรียมผู้ป่วยเพื่อเข้ารับการปลูกถ่ายไต และการดูแลหลังการปลูกถ่ายไต',
      en: 'Pre- & Post-Kidney Transplant Recipient Preparation & Nursing Care',
      overviewTH: 'การเตรียมผู้ป่วยไตวายเรื้อรังเมื่อได้รับแจ้งเข้าผ่าตัดเร่งด่วน (NPO, Crossmatch, โพแทสเซียม/ฟอกเลือดก่อนผ่าตัด) และการเฝ้าระวังภาวะแทรกซ้อน 48 ชั่วโมงแรกหลังปลูกถ่ายไตในห้องพักฟื้น/หอผู้ป่วยปลูกถ่าย',
      overviewEN: 'Urgent pre-operative kidney recipient readiness (NPO, crossmatch, potassium/dialysis) and critical first 48-hour post-transplant nursing surveillance.',
      keyPointsTH: [
        'เมื่อได้รับแจ้งไตเข้ากันได้ ต้องงดน้ำ–อาหาร (NPO) ทันที ตรวจยืนยันผล Crossmatch ลบ และเช็กระดับโพแทสเซียม/ภาวะน้ำเกินก่อนเข้าห้องผ่าตัด',
        'ศัลยแพทย์วางไตใหม่ที่แอ่งเชิงกราน (Iliac Fossa) เพื่อต่อหลอดเลือดและท่อไตได้สะดวก โดยทั่วไปไม่จำเป็นต้องผ่าตัดไตเดิมออก',
        '48 ชั่วโมงแรกต้องตวงปัสสาวะทุก 1 ชั่วโมงและทดแทนสารน้ำให้สมดุล (Hourly Fluid Replacement) เพื่อป้องกันภาวะขาดน้ำหรือน้ำท่วมปอด',
        'หากปัสสาวะลดลงฉับพลัน (Sudden Anuria) หลังเคยออกดี ต้องตรวจสายสวนปัสสาวะทันทีและรายงานแพทย์ทำ Doppler Ultrasound ตัดภาวะหลอดเลือดอุดตัน'
      ],
      keyPointsEN: [
        'Upon organ offer, enforce immediate NPO, confirm negative crossmatch, and evaluate serum potassium and volume status.',
        'Surgeons implant the graft heterotopically in the iliac fossa, typically leaving native kidneys untouched.',
        'During the first 48 hours, measure strict hourly urine output and administer precise fluid replacement.',
        'Sudden anuria after initial diuresis demands immediate Foley clot check and urgent Doppler ultrasound to rule out vascular thrombosis.'
      ],
      bedsideActionTH: 'บันทึกตาราง Intake–Output รายชั่วโมงอย่างแม่นยำ ตรวจความใสและลิ่มเลือดในสายสวนปัสสาวะ และสังเกตอาการปวดตึงบริเวณแผลปลูกถ่ายไตทุกเวร',
      bedsideActionEN: 'Chart strict hourly I/O, inspect Foley patency for clots, and assess graft tenderness and vital trends every shift.'
    },
    {
      id: 7, unit: 'Unit 7', min: 24,
      th: 'การจัดกิจกรรมส่งเสริมและประชาสัมพันธ์ชีวิตใหม่หลังการปลูกถ่ายอวัยวะ',
      en: 'Public Advocacy, Myth-Busting & Donor Family Recognition',
      overviewTH: 'กลยุทธ์การสร้างความตระหนักรู้แก่ประชาชน การสื่อสารแก้ไข 4 ความเชื่อคลาดเคลื่อนยอดฮิต การชวนให้บอกเจตนาบริจาคกับครอบครัว และการจัดกิจกรรมเชิดชูเกียรติผู้บริจาคอวัยวะภายใต้หลัก PDPA',
      overviewEN: 'Public awareness strategies, addressing the four common organ donation myths, encouraging family disclosure, and PDPA-compliant donor memorial ceremonies.',
      keyPointsTH: [
        'หัวใจของการรณรงค์คือ “ทำบัตรแล้วต้องบอกครอบครัว” เพราะญาติสายตรงคือผู้ร่วมตัดสินใจในวาระสุดท้าย',
        'ไข 4 ข้อข้องใจหลักด้วยข้อเท็จจริง: ตกแต่งร่างสมเกียรติรดน้ำศพได้ปกติ, ญาติไม่มีค่าผ่าตัดเพิ่ม, สภากาชาดจัดสรรโปร่งใส, และสมองตายคือการเสียชีวิตถาวร',
        'ยืนยันระบบกำแพงจริยธรรม 2 ชั้นว่าทีม ER/ICU ช่วยชีวิตเต็มที่เสมอและแยกขาดจากทีมปลูกถ่ายอวัยวะ',
        'การจัดงานทำบุญเชิดชูเกียรติครอบครัวผู้บริจาคและเล่าเรื่องราวชีวิตใหม่ต้องได้รับความยินยอมและไม่เปิดเผยตัวตนเชื่อมโยงผู้บริจาค–ผู้รับ'
      ],
      keyPointsEN: [
        'Encourage registered donors to share their wishes openly with next of kin, who provide final written consent.',
        'Dispel four myths clearly: dignified restoration for funerals, zero extra cost, transparent Red Cross allocation, and permanence of brain death.',
        'Reassure the public that ER/ICU resuscitation teams work completely independently of donor status.',
        'Donor memorial events and recipient stories must obtain consent while upholding strict donor–recipient confidentiality.'
      ],
      bedsideActionTH: 'ใช้ภาษาที่อบอุ่นให้เกียรติและสื่อประชาสัมพันธ์ที่ถูกต้องเมื่อตอบคำถามประชาชนหรือญาติผู้ป่วย โดยหลีกเลี่ยงการกดดันหรือสร้างความรู้สึกผิด',
      bedsideActionEN: 'Use respectful, evidence-based explanations when answering public or family questions without applying guilt or pressure.'
    },
    {
      id: 8, unit: 'Unit 8', min: 24,
      th: 'กลุ่มงานการพยาบาลรับบริจาค ปลูกถ่ายอวัยวะและเนื้อเยื่อ',
      en: 'Transplant Nursing Governance, KPIs & Staff Well-Being',
      overviewTH: 'โครงสร้างการบริหารจัดการกลุ่มงานการพยาบาลรับบริจาคและปลูกถ่ายอวัยวะ การแบ่งบทบาท Donor Coordinator และ Recipient Coordinator ระบบเวรออนคอล 24 ชั่วโมง การติดตามตัวชี้วัดคุณภาพ และการดูแลจิตใจบุคลากร',
      overviewEN: 'Governance of organ & tissue transplant nursing departments, Donor vs. Recipient Coordinator tracks, 24/7 on-call readiness, quality KPIs, and burnout prevention.',
      keyPointsTH: [
        'แบ่งสายงานชัดเจนและทำงานประสานกัน: Donor Coordinator (คัดกรอง ดูแลครอบครัว ประคองผู้บริจาค) และ Recipient Coordinator (เตรียมและติดตามผู้รับระยะยาว)',
        'จัดระบบเวร On-Call 24 ชั่วโมง พร้อมแนวทางส่งต่อแบบไร้รอยต่อ (End-to-End Care Pathway) ระหว่าง ER, ICU, ห้องผ่าตัด และคลินิก',
        'ติดตามตัวชี้วัดหลักของกลุ่มงาน ได้แก่ Referral Rate, Consent Rate, Conversion Rate และจำนวนอวัยวะที่ปลูกถ่ายได้ต่อผู้บริจาค (OTPD)',
        'จัดกระบวนการ Team Debriefing และดูแลสุขภาวะทางใจหลังดูแลเคสสะเทือนอารมณ์ เพื่อป้องกันภาวะ Compassion Fatigue'
      ],
      keyPointsEN: [
        'Integrate complementary Donor Coordinator and Recipient Coordinator pathways across the hospital.',
        'Maintain 24/7 on-call coverage with seamless handovers between ER, ICU, OR, and outpatient clinics.',
        'Monitor core nursing KPIs: Referral Rate, Consent Rate, Conversion Rate, and Organs Transplanted Per Donor (OTPD).',
        'Conduct supportive team debriefings after emotionally demanding cases to prevent compassion fatigue.'
      ],
      bedsideActionTH: 'ทบทวนตารางเวรประสานงาน ช่องทางติดต่อฉุกเฉิน และเข้าร่วมประชุมทบทวนเคส (Case Review & Debriefing) ของกลุ่มงานอย่างสม่ำเสมอ',
      bedsideActionEN: 'Verify 24/7 referral contacts and participate actively in monthly case audits and team emotional debriefings.'
    },
    {
      id: 9, unit: 'Unit 9', min: 24,
      th: 'Identification of Potential Organ Donors and Assessment',
      en: 'Potential Donor Identification & Organ-Specific Assessment',
      overviewTH: 'เกณฑ์สัญญาณเตือน (Clinical Trigger) ในการค้นหาผู้บริจาคที่มีศักยภาพใน ER และ ICU หลักการไม่ด่วนตัดสิทธิ์ผู้บริจาคเอง และการประเมินความเหมาะสมรายอวัยวะ (หัวใจ ปอด ตับ ไต) ร่วมกับภาวะติดเชื้อแบคทีเรียเฉพาะที่',
      overviewEN: 'Early ER/ICU clinical triggers for potential donor identification, avoiding premature self-exclusion, and organ-specific suitability evaluation.',
      keyPointsTH: [
        'Clinical Trigger สำคัญ: ผู้ป่วยบาดเจ็บสมองรุนแรงหรือโรคหลอดเลือดสมองที่ใช้เครื่องช่วยหายใจ มี GCS ≤ 5 (หรือ ≤ 8 ร่วมกับสูญเสีย Brainstem Reflex)',
        'กฎทอง: ห้ามบุคลากรหน้างานด่วนตัดสิทธิ์ผู้บริจาคเอง แม้ผู้ป่วยสูงอายุหรือมีโรคประจำตัว ให้ส่งต่อทีม TC ประเมินรายอวัยวะก่อนเสมอ',
        'ประเมินรายอวัยวะอย่างเป็นระบบ: หัวใจ (Echo LVEF ≥ 50%), ปอด (CXR, PaO₂/FiO₂), ตับ (LFT, INR, Steatosis), ไต (Cr, Urine Output)',
        'การติดเชื้อแบคทีเรียเฉพาะที่ซึ่งไวต่อยา (เช่น VAP ไม่มี Bacteremia และได้ยาตรงเชื้อ ≥ 24–48 ชม.) ไม่ใช่ข้อห้ามเด็ดขาดสำหรับอวัยวะนอกปอด'
      ],
      keyPointsEN: [
        'Key clinical trigger: mechanically ventilated patients with catastrophic brain injury and GCS ≤ 5 (or ≤ 8 with lost brainstem reflexes).',
        'Golden rule: never prematurely exclude a donor for age or comorbidities; allow the TC and transplant teams to assess each organ.',
        'Evaluate organ-specific metrics systematically: Echo LVEF (heart), P/F ratio (lungs), LFTs/INR (liver), and creatinine/diuresis (kidneys).',
        'Localized antibiotic-susceptible infection without bacteremia after 24–48h targeted therapy does not automatically preclude non-pulmonary organs.'
      ],
      bedsideActionTH: 'ทันทีที่พบผู้ป่วยใส่ท่อช่วยหายใจที่มี GCS ≤ 5 หรือแนวโน้มสมองตาย ให้แจ้งทีม TC ประเมินร่วมกันทันทีโดยไม่รอให้ผ่านการตรวจครบ 2 ครั้งก่อน',
      bedsideActionEN: 'Notify the Transplant Coordinator immediately upon encountering ventilated GCS ≤ 5 patients without waiting for final certification.'
    },
    {
      id: 10, unit: 'Unit 10', min: 24,
      th: 'Organ Packaging and Transportation สำหรับ รพ. Donor',
      en: 'Organ Packaging & Cold-Chain Transportation (2–4°C)',
      overviewTH: 'มาตรฐานการบรรจุอวัยวะด้วยเทคนิคปลอดเชื้อ 3 ชั้น (Triple Sterile Barrier) การควบคุมอุณหภูมิ Cold Chain 2–4°C ด้วยน้ำแข็งบดละลาย การตรวจฉลาก 2 คน (Two-Person Check) และวิธีจัดการเมื่ออุณหภูมิสูงขึ้นระหว่างขนส่ง',
      overviewEN: 'Triple sterile barrier organ packaging, 2–4°C static cold storage with melting crushed ice, two-person labeling verification, and transport excursion handling.',
      keyPointsTH: [
        'บรรจุด้วยถุงปลอดเชื้อ 3 ชั้น (Triple Sterile Barrier): ชั้นในสุดแช่อวัยวะจมมิดน้ำยา UW/HTK ไล่อากาศออก, ชั้นกลางใส่น้ำเกลือเย็น, ชั้นนอกปิดผนึกปลอดเชื้อ',
        'คุมอุณหภูมิ Cold Chain ที่ 2–4°C ด้วยน้ำแข็งบดละลาย (Melting Crushed Ice) เท่านั้น ห้ามใช้น้ำแข็งแห้ง (-20°C) หรือสัมผัสน้ำแข็งโดยตรงเพราะเกิด Freezing Injury',
        'ทำ Two-Person Check ตรวจฉลาก รหัสผู้บริจาค หมู่เลือด ABO ข้างซ้าย/ขวา (Laterality) และเวลา Cross-Clamp ให้ตรงกัน 100%',
        'หากอุณหภูมิในกระติกสูงขึ้นระหว่างขนส่ง ให้เติมน้ำแข็งบดสะอาดเฉพาะช่องนอกถุงปลอดเชื้อทั้ง 3 ชั้น (ห้ามเปิดถุง) และแจ้งทีมปลายทางทันที'
      ],
      keyPointsEN: [
        'Use triple sterile barrier packaging: innermost bag submerged in chilled UW/HTK with air expelled, middle cold saline cushion, outer sterile seal.',
        'Maintain 2–4°C using melting crushed ice only; dry ice or direct ice contact causes irreversible cellular freezing injury.',
        'Perform mandatory two-person verification of donor ID, ABO blood group, left/right laterality, and cross-clamp timestamp.',
        'If transport temperature rises, replenish clean crushed ice outside the intact triple bags without opening them and notify the receiving team.'
      ],
      bedsideActionTH: 'เตรียมกระติกเก็บความเย็น น้ำแข็งบดสะอาด ถุงปลอดเชื้อ 3 ชั้น และใบเช็กฉลากคู่ขนานให้พร้อมก่อนเวลา Cross-Clamp ในห้องผ่าตัดเสมอ',
      bedsideActionEN: 'Stage insulated coolers, clean crushed ice, triple sterile bags, and dual-verification labels in the OR prior to cross-clamping.'
    },
    {
      id: 11, unit: 'Unit 11', min: 24,
      th: 'Family Approach',
      en: 'Compassionate Family Approach: SPIKES & Decoupling',
      overviewTH: 'ศิลปะการสื่อสารกับครอบครัวผู้ป่วยภาวะสมองตายตามหลัก SPIKES และ Decoupling การอธิบายกลไกเครื่องช่วยหายใจและ Lazarus Sign ด้วยภาษาคนทั่วไป การใช้ความเงียบเยียวยา และการเคารพสิทธิ์การตัดสินใจของครอบครัว',
      overviewEN: 'Mastering SPIKES and Decoupling in brain-death family conversations, plain-language ventilator/Lazarus Sign clarity, therapeutic silence, and family autonomy.',
      keyPointsTH: [
        'จัดห้องรับรองที่เงียบสงบเป็นส่วนตัว นั่งระดับสายตาเดียวกับญาติ และถามสำรวจความเข้าใจเดิมของครอบครัวก่อนให้ข้อมูลเพิ่ม',
        'กฎเหล็ก Decoupling: แยกช่วงเวลา “แจ้งข่าวภาวะสมองตาย” ออกจาก “การเสนอทางเลือกบริจาคอวัยวะ” เพื่อให้ครอบครัวรับรู้การสูญเสียก่อน',
        'อธิบายชัดเจนด้วยภาษาคนทั่วไปว่าสมองตายคือการเสียชีวิตถาวรไม่ใช่โคม่า หน้าอกที่ขยับมาจากเครื่องช่วยหายใจ และอาการแขนกระตุก (Lazarus Sign) คือรีเฟล็กซ์ไขสันหลัง',
        'ใช้ความเงียบเยียวยา (Therapeutic Silence) โอบรับน้ำตา ไม่เร่งรัด และยืนยันว่าจะเคารพทุกการตัดสินใจของครอบครัวเท่าเทียมกัน'
      ],
      keyPointsEN: [
        'Prepare a quiet private room at eye level and explore what the family already understands before explaining further.',
        'Enforce Decoupling: separate brain-death notification and comprehension from the organ donation discussion.',
        'Explain in plain language that brain death is permanent death (not coma), ventilator breaths are mechanical, and Lazarus Sign is a spinal reflex.',
        'Hold compassionate therapeutic silence, avoid pressure, and affirm unconditional respect for whatever the family decides.'
      ],
      bedsideActionTH: 'ฝึกประยุกต์หลัก SPIKES และ Decoupling ในห้องฝึกสื่อสาร 3 มิติ AI Skill Lab คุณฌิชา เพื่อสร้างความชำนาญในการตอบคำถามครอบครัวอย่างอ่อนโยน',
      bedsideActionEN: 'Practice SPIKES, Decoupling, and empathetic responses inside the 3D Khun Nicha AI Skill Lab before real family conferences.'
    },
    {
      id: 12, unit: 'Unit 12', min: 24,
      th: 'Brain Death Diagnosis',
      en: 'Brain Death Diagnosis Criteria & Safe Apnea Testing',
      overviewTH: 'หลักเกณฑ์การวินิจฉัยภาวะสมองตายตามข้อบังคับแพทยสภา เงื่อนไขพื้นฐานก่อนตรวจ (Prerequisites) การตรวจรีเฟล็กซ์ก้านสมองทุกข้อ ขั้นตอนการทำ Apnea Test อย่างปลอดภัย และการเลือกใช้ Ancillary Test เมื่อทำ Apnea Test ไม่ได้',
      overviewEN: 'Thai Medical Council brain death criteria, mandatory prerequisites, brainstem reflex examination, safe apnea testing, and ancillary perfusion studies.',
      keyPointsTH: [
        'Prerequisites ก่อนตรวจ: ทราบสาเหตุสมองเสียหายถาวร, อุณหภูมิกาย ≥ 35–36°C, SBP ≥ 90–100 mmHg, ไม่มีฤทธิ์ยากดประสาท/หย่อนกล้ามเนื้อ และเกลือแร่ไม่ผิดปกติรุนแรง',
        'ตรวจยืนยัน Coma และสูญเสียรีเฟล็กซ์ก้านสมองครบทุกข้อ (Pupillary, Corneal, Oculocephalic/Oculovestibular, Gag, Cough)',
        'Apnea Test: ให้ออกซิเจน 100% ล่วงหน้า ~10 นาที แล้วสังเกตว่าไม่มีการหายใจเองเมื่อ PaCO₂ ≥ 60 mmHg (หรือเพิ่ม ≥ 20 mmHg จากค่าตั้งต้น)',
        'หากความดันตกหรือ SpO₂ < 85% ระหว่างทดสอบ ต้องยุติและต่อเครื่องช่วยหายใจทันที แล้วใช้ Ancillary Test (เช่น Cerebral Angiography/Scintigraphy) ยืนยันแทน'
      ],
      keyPointsEN: [
        'Verify prerequisites: known irreversible etiology, core temp ≥ 35–36°C, SBP ≥ 90–100 mmHg, clearance of sedatives/paralytics, and metabolic stability.',
        'Confirm deep coma and complete absence of all brainstem reflexes (pupillary, corneal, oculovestibular, gag, and cough).',
        'Apnea test: pre-oxygenate with 100% FiO₂ for ~10 min and confirm zero respiratory effort once PaCO₂ reaches ≥ 60 mmHg.',
        'Abort immediately for hypotension or SpO₂ < 85%, reconnect ventilation, and perform a validated ancillary cerebral perfusion test.'
      ],
      bedsideActionTH: 'ก่อนแพทย์เข้าตรวจสมองตายทั้ง 2 ครั้ง (ห่างกัน ≥ 6 ชม.) ให้พยาบาลตรวจสอบอุณหภูมิ ความดัน ประวัติยาที่หยุดแล้ว และเตรียมอุปกรณ์ Pre-oxygenation กับ ABG ให้พร้อม',
      bedsideActionEN: 'Prior to both examinations (≥ 6 hours apart), verify normothermia, stable BP, sedative washout times, 100% O₂ setup, and ABG syringes.'
    },
    {
      id: 13, unit: 'Unit 13', min: 24,
      th: 'Donor Management',
      en: 'Intensive Care Donor Management Goals (DMGs)',
      overviewTH: 'พยาธิสรีรวิทยาหลังเกิดภาวะสมองตาย (Autonomic Storm ตามด้วย Vasodilatory Shock, อุณหภูมิต่ำ และภาวะเบาจืด Central DI) พร้อมเป้าหมายการดูแลรักษาสภาพอวัยวะใน ICU (DMGs) และการฟื้นฟูปอดแบบ Lung-Protective',
      overviewEN: 'Brain-death pathophysiology (autonomic storm, shock, hypothermia, central DI), ICU Donor Management Goals (DMGs), and lung-protective optimization.',
      keyPointsTH: [
        'เป้าหมาย DMGs หลัก: MAP ≥ 65 mmHg, อุณหภูมิกาย 36–37.5°C, ปัสสาวะ 0.5–3 mL/kg/hr, ระดับ Na⁺ 135–150 mEq/L และน้ำตาล 120–180 mg/dL',
        'เฝ้าระวังภาวะเบาจืด (Central DI): ปัสสาวะออก > 200–300 mL/hr, Urine Sp.Gr. < 1.005 และ Na⁺ สูง ต้องรีบให้ DDAVP หรือ Vasopressin ร่วมกับสารน้ำ Hypotonic',
        'ควบคุมระดับโซเดียมให้น้อยกว่า 150–155 mEq/L เสมอ เพื่อป้องกันภาวะตับปลูกถ่ายไม่ทำงาน (Primary Non-Function)',
        'ใช้ Lung-Protective Ventilation (Vt 6–8 mL/kg IBW, PEEP 8–10 cmH₂O), ดูดเสมหะระบบปิด และคุมสมดุลสารน้ำไม่ให้ปอดบวมน้ำเพื่อรักษาค่า PaO₂/FiO₂ ≥ 300 mmHg'
      ],
      keyPointsEN: [
        'Core DMG targets: MAP ≥ 65 mmHg, temp 36–37.5°C, urine output 0.5–3 mL/kg/hr, serum Na⁺ 135–150 mEq/L, glucose 120–180 mg/dL.',
        'Treat Central Diabetes Insipidus (polyuria > 200–300 mL/hr, Sp.Gr. < 1.005, rising Na⁺) promptly with DDAVP or vasopressin plus hypotonic fluids.',
        'Maintain serum sodium < 150–155 mEq/L to protect donor liver viability against primary non-function.',
        'Apply lung-protective ventilation (Vt 6–8 mL/kg IBW, PEEP 8–10 cmH₂O), closed suctioning, and conservative fluids to preserve PaO₂/FiO₂ ≥ 300.'
      ],
      bedsideActionTH: 'ติดตามปัสสาวะและ Urine Sp.Gr. รายชั่วโมง ตรวจ Na⁺ ทุก 2–4 ชั่วโมง ใช้ผ้าห่มลมร้อนคุมอุณหภูมิ และประสานแพทย์ปรับ Vasopressin/Ventilator ตามเป้า DMGs',
      bedsideActionEN: 'Monitor hourly urine output and Sp.Gr., recheck Na⁺ q2–4h, actively warm the donor, and titrate vasopressin/ventilator settings to DMG targets.'
    },
    {
      id: 14, unit: 'Unit 14', min: 24,
      th: 'Organ Procurement',
      en: 'Multi-Organ Surgical Procurement, CIT & Dignified Restoration',
      overviewTH: 'กระบวนการผ่าตัดจัดเก็บอวัยวะหลายระบบในห้องผ่าตัด ตั้งแต่พิธีสงบนิ่งไว้อาลัย การให้ยา Heparin ก่อน Aortic Cross-Clamp และ Cold Perfusion ลำดับการจัดเก็บอวัยวะตามกรอบเวลาทอง CIT จนถึงการเย็บตกแต่งร่างอย่างสมเกียรติ',
      overviewEN: 'Operating room multi-organ recovery: Moment of Honor, systemic heparinization before cross-clamp, explantation sequence by CIT, and dignified body restoration.',
      keyPointsTH: [
        'เริ่มต้นด้วยพิธีสงบนิ่งไว้อาลัย (Moment of Honor) เพื่อขอบคุณและแสดงความเคารพสูงสุดต่อผู้บริจาคและครอบครัว',
        'ให้ Systemic Heparin (300–400 IU/kg IV) ก่อนหนีบหลอดเลือดแดงใหญ่ (Aortic Cross-Clamp) 3–5 นาที เพื่อป้องกันลิ่มเลือดอุดตันหลอดเลือดฝอยขณะล้างด้วยน้ำยาเย็น',
        'ลำดับการนำอวัยวะออกเรียงตามความไวต่อภาวะขาดเลือด (CIT): หัวใจ–ปอด (4–6 ชม.) → ตับ (8–12 ชม.) → ตับอ่อน (12–18 ชม.) → ไต (24–36 ชม.)',
        'หลังเสร็จสิ้นการผ่าตัด ทีมศัลยแพทย์จะเย็บปิดแผลอย่างประณีต ทำความสะอาด และตกแต่งร่างให้เรียบร้อยสมเกียรติเพื่อให้ครอบครัวจัดพิธีทางศาสนาได้ตามปกติ'
      ],
      keyPointsEN: [
        'Begin every procurement with a solemn Moment of Honor expressing gratitude to the donor and family.',
        'Administer high-dose IV heparin (300–400 IU/kg) 3–5 minutes before aortic cross-clamping to prevent microvascular thrombosis during cold flush.',
        'Recover organs in order of ischemic sensitivity (CIT): Heart/Lungs (4–6h) → Liver (8–12h) → Pancreas (12–18h) → Kidneys (24–36h).',
        'Perform meticulous layered wound closure and respectful restoration so the family can proceed with normal funeral ceremonies.'
      ],
      bedsideActionTH: 'บันทึกเวลาให้ Heparin เวลา Aortic Cross-Clamp และเวลาเริ่ม Cold Perfusion อย่างแม่นยำ พร้อมตรวจเช็กความเรียบร้อยของร่างก่อนส่งมอบแก่ครอบครัว',
      bedsideActionEN: 'Record exact heparin, cross-clamp, and cold-flush timestamps and ensure respectful, thorough body preparation prior to family return.'
    },
    {
      id: 15, unit: 'Unit 15', min: 24,
      th: 'การปฏิบัติตัวหลังผ่าตัด',
      en: 'Post-Operative Self-Care After Kidney Transplantation (EP 1)',
      overviewTH: 'แนวทางการดูแลตนเองของผู้ป่วยระยะฟื้นตัวหลังผ่าตัดปลูกถ่ายไต ทั้งการดูแลแผลผ่าตัด การลุกเดินและหายใจลึกเพื่อป้องกันปอดแฟบ–ลิ่มเลือดอุดตัน การสังเกตปริมาณปัสสาวะ และข้อควรระวังในการยกของหนัก',
      overviewEN: 'Early post-operative recovery guidance for kidney recipients: surgical wound care, early ambulation, deep breathing, urine output tracking, and activity precautions.',
      keyPointsTH: [
        'ดูแลแผลผ่าตัดให้แห้งสะอาด ห้ามแกะเกาแผล และสังเกตอาการผิดปกติ เช่น แผลบวมแดง ร้อน ปวดมากขึ้น หรือมีน้ำเหลือง/หนองซึม',
        'ฝึกหายใจเข้าลึก–ไออย่างมีประสิทธิภาพ และเริ่มพลิกตัว–ลุกเดินตามคำแนะนำของแพทย์เพื่อป้องกันภาวะปอดอักเสบและลิ่มเลือดอุดตันที่ขา',
        'จดบันทึกปริมาณน้ำดื่ม ปริมาณปัสสาวะ น้ำหนักตัว อุณหภูมิ และความดันโลหิตประจำวันทุกวันหลังกลับบ้าน',
        'หลีกเลี่ยงการยกของหนัก การเกร็งหน้าท้อง หรือการกระแทกบริเวณไตใหม่ในช่วง 6–8 สัปดาห์แรกหลังผ่าตัด'
      ],
      keyPointsEN: [
        'Keep the surgical incision clean and dry; watch for redness, warmth, escalating pain, or purulent drainage.',
        'Practice incentive spirometry and early ambulation to prevent atelectasis, pneumonia, and deep vein thrombosis.',
        'Maintain a daily home log of fluid intake, urine output, body weight, temperature, and blood pressure.',
        'Avoid heavy lifting, abdominal straining, or direct impact over the graft site for the first 6–8 weeks.'
      ],
      bedsideActionTH: 'สอนสาธิตผู้ป่วยและญาติเรื่องการตวงปัสสาวะ การบันทึกสมุดประจำตัวผู้ป่วยปลูกถ่ายไต และทบทวนสัญญาณอันตรายที่ต้องรีบมาโรงพยาบาลก่อนวันจำหน่าย',
      bedsideActionEN: 'Coach patients and caregivers on urine measurement, daily home logs, and red-flag symptoms requiring urgent return before discharge.'
    },
    {
      id: 16, unit: 'Unit 16', min: 24,
      th: 'ภาพรวมการปลูกถ่ายไต',
      en: 'Overview of Kidney Transplantation & Long-Term Expectations (EP 2)',
      overviewTH: 'ภาพรวมกระบวนการปลูกถ่ายไตทั้งจากผู้บริจาคสมองตายและผู้บริจาคที่มีชีวิต (Living Donor) ความเข้ากันได้ทางภูมิคุ้มกัน (ABO, HLA, Crossmatch) ประโยชน์เทียบกับการบำบัดทดแทนไตวิธีอื่น และเป้าหมายการรักษาอายุไตใหม่ให้นานที่สุด',
      overviewEN: 'Comprehensive overview of deceased-donor vs. living-donor kidney transplantation, ABO/HLA compatibility, benefits over dialysis, and maximizing graft longevity.',
      keyPointsTH: [
        'การปลูกถ่ายไตแบ่งเป็น 2 แหล่งหลัก คือ จากผู้บริจาคภาวะสมองตาย (ผ่านคิวสภากาชาดไทย) และจากผู้บริจาคที่มีชีวิตที่เป็นญาติสายตรงหรือคู่สมรสตามเกณฑ์แพทยสภา',
        'ความสำเร็จระยะยาวขึ้นอยู่กับความเข้ากันได้ของหมู่เลือด ABO, HLA, ผล Crossmatch (CDC/FCXM) ที่เป็นลบ และวินัยในการดูแลตนเองหลังผ่าตัด',
        'ไตปลูกถ่ายใหม่ช่วยคืนสมดุลน้ำ เกลือแร่ ฮอร์โมนสร้างเม็ดเลือดแดง และปลดปล่อยผู้ป่วยจากการฟอกเลือดสัปดาห์ละ 2–3 ครั้ง',
        'ภาวะสลัดไต (Rejection) อาจเกิดขึ้นได้ในทุกระยะ จึงต้องติดตามค่า Creatinine และระดับยากดภูมิคุ้มกันอย่างสม่ำเสมอตลอดชีวิต'
      ],
      keyPointsEN: [
        'Transplant sources include deceased donors (via Thai Red Cross waitlist) and eligible living related or spousal donors.',
        'Graft longevity depends on ABO/HLA compatibility, negative crossmatch (CDC/FCXM), and disciplined lifelong self-care.',
        'A functioning kidney graft restores fluid/electrolyte balance and frees patients from routine dialysis schedules.',
        'Because rejection can occur at any time, regular creatinine and drug-level monitoring remain essential lifelong.'
      ],
      bedsideActionTH: 'ให้คำปรึกษาเปรียบเทียบข้อดี–ข้อควรระวังของการปลูกถ่ายไตแก่ผู้ป่วยโรคไตระยะสุดท้ายและครอบครัว เพื่อวางแผนเข้าสู่บัญชีรอรับไตตั้งแต่ระยะเริ่มต้น',
      bedsideActionEN: 'Counsel ESRD patients and families early on transplant eligibility, waitlist enrollment, and lifelong commitment.'
    },
    {
      id: 17, unit: 'Unit 17', min: 24,
      th: 'การปฏิบัติตัวหลังปลูกถ่าย (ยา)',
      en: 'Post-Transplant Immunosuppressive Medications & Safety (EP 3)',
      overviewTH: 'หลักการใช้ยากดภูมิคุ้มกันสูตรมาตรฐาน (Tacrolimus/Cyclosporine, Mycophenolate, Prednisolone) การเจาะวัดระดับยาก่อนกินยามื้อเช้า (C0 Trough) อันตรกิริยาผ่านเอนไซม์ CYP3A4 และข้อห้ามเรื่องยาแก้ปวด NSAIDs สมุนไพร และวัคซีนเชื้อเป็น',
      overviewEN: 'Standard triple-therapy immunosuppression, pre-dose C0 trough monitoring, CYP3A4 drug–food interactions, and avoiding NSAIDs, unverified herbs, and live vaccines.',
      keyPointsTH: [
        'ต้องรับประทานยากดภูมิคุ้มกันตรงเวลาทุกวัน ห้ามหยุดยาหรือปรับขนาดยาเองโดยเด็ดขาดแม้รู้สึกสบายดี',
        'วันนัดเจาะเลือดวัดระดับยา (C0 Trough Level) ต้องเจาะเลือดก่อนรับประทานยากดภูมิคุ้มกันมื้อเช้าเสมอ แล้วจึงกินยาทันทีหลังเจาะเสร็จ',
        'หลีกเลี่ยงผลไม้และสมุนไพรที่มีผลต่อเอนไซม์ CYP3A4 เช่น ส้มโอ เกรปฟรุต ทับทิม และยาสมุนไพร/ยาหม้อ รวมถึงห้ามซื้อยาแก้ปวดกลุ่ม NSAIDs ทานเอง',
        'ผู้ป่วยหลังปลูกถ่ายสามารถฉีดวัคซีนเชื้อตาย (เช่น ไข้หวัดใหญ่) ได้ตามแพทย์แนะนำ แต่ห้ามฉีดวัคซีนเชื้อเป็น (เช่น MMR, อีสุกอีใส) เด็ดขาด'
      ],
      keyPointsEN: [
        'Take immunosuppressants strictly on schedule every day; never skip or self-adjust doses even when feeling well.',
        'On clinic lab days, draw C0 trough blood levels BEFORE taking the morning immunosuppressant dose.',
        'Strictly avoid grapefruit, pomelo, unverified herbal remedies (CYP3A4 interference), and nephrotoxic NSAIDs.',
        'Inactivated vaccines (e.g., influenza) are safe per physician advice, whereas live-attenuated vaccines (MMR, varicella) are contraindicated.'
      ],
      bedsideActionTH: 'ทวนสอบความเข้าใจผู้ป่วยด้วยเทคนิค Teach-Back ให้ผู้ป่วยอธิบายชื่อยา เวลาทาน วิธีปฏิบัติเมื่อลืมกินยา และวันเจาะเลือด C0 Trough ได้ถูกต้อง 100%',
      bedsideActionEN: 'Use Teach-Back verification so recipients accurately state each drug’s name, timing, missed-dose rule, and pre-dose lab protocol.'
    },
    {
      id: 18, unit: 'Unit 18', min: 24,
      th: 'โภชนาการอาหาร',
      en: 'Post-Transplant Clinical Nutrition & Food Safety (EP 4)',
      overviewTH: 'หลักโภชนาการปลอดภัยสำหรับผู้ป่วยหลังปลูกถ่ายไตที่ได้รับยากดภูมิคุ้มกัน หลักปรุงสุกใหม่สะอาดลดความเสี่ยงติดเชื้อทางเดินอาหาร การควบคุมโซเดียม–น้ำตาล–ไขมันเพื่อป้องกันความดันสูงและเบาหวานหลังปลูกถ่าย (PTDM)',
      overviewEN: 'Safe nutrition for immunosuppressed kidney recipients: foodborne infection prevention, cooked-food hygiene, and sodium/sugar/lipid moderation to prevent hypertension and PTDM.',
      keyPointsTH: [
        'ยึดหลัก “ปรุงสุกใหม่ สะอาด ล้างมือก่อนทาน” งดอาหารสุกๆ ดิบๆ ทุกชนิด (เช่น ปลาดิบ ลาบดิบ หอยนางรมสด ไข่ลวก อาหารหมักดองดิบ และน้ำแข็งไม่สะอาด)',
        'เลือกผลไม้เปลือกหนาที่ล้างสะอาดและปอกเปลือกเองก่อนรับประทาน หลีกเลี่ยงส้มโอและเกรปฟรุตที่ตีกับยากดภูมิคุ้มกัน',
        'จำกัดโซเดียม (< 2,000 มก./วัน) ลดอาหารเค็มจัดและแปรรูป เพื่อควบคุมความดันโลหิตและถนอมไตใหม่',
        'ควบคุมแป้งขัดขาว น้ำตาล และไขมันอิ่มตัว เพื่อป้องกันภาวะน้ำหนักเกิน เบาหวานหลังปลูกถ่าย (PTDM) และไขมันในเลือดสูงจากยากดภูมิ'
      ],
      keyPointsEN: [
        'Eat freshly cooked, hygienic meals; strictly avoid raw seafood, undercooked meat, raw eggs, unpasteurized dairy, and unverified ice.',
        'Choose washed thick-skinned fruits peeled personally, while strictly avoiding pomelo and grapefruit.',
        'Limit dietary sodium (< 2,000 mg/day) and processed foods to control blood pressure and protect graft function.',
        'Moderate refined sugars and saturated fats to prevent steroid/CNI-induced weight gain, PTDM, and dyslipidemia.'
      ],
      bedsideActionTH: 'ประเมินพฤติกรรมการกินอาหารร่วมกับนักโภชนาการ ช่วยผู้ป่วยและผู้ดูแลวางแผนเมนูอาหารที่ปรุงสุกง่าย ปลอดภัย และเหมาะกับวิถีชีวิตประจำวัน',
      bedsideActionEN: 'Collaborate with clinical dietitians to design practical, food-safe daily meal plans tailored to the patient’s home routine.'
    },
    {
      id: 19, unit: 'Unit 19', min: 24,
      th: 'ขั้นตอนการเข้ารับบริการคลินิกปลูกถ่ายไต',
      en: 'Kidney Transplant Outpatient Clinic Service Workflow (EP 5)',
      overviewTH: 'คู่มือขั้นตอนการมารับบริการที่คลินิกปลูกถ่ายไตอย่างเป็นระบบ ตั้งแต่การเตรียมตัวเจาะเลือดวัดระดับยาก่อนกินยามื้อเช้า การชั่งน้ำหนัก–วัดความดัน การยื่นสมุดบันทึกประจำตัว การพบแพทย์–เภสัชกร และช่องทางติดต่อฉุกเฉินนอกเวลา',
      overviewEN: 'Step-by-step outpatient transplant clinic workflow: pre-dose blood draws, vitals/weight checks, daily log review, physician–pharmacist consultation, and urgent contact channels.',
      keyPointsTH: [
        'เตรียมตัวก่อนมาคลินิก: พกยาประจำตัวและสมุดบันทึกน้ำดื่ม–ปัสสาวะ–ความดันมาด้วยทุกครั้ง และงดกินยากดภูมิคุ้มกันมื้อเช้าจนกว่าจะเจาะเลือดเสร็จ',
        'ขั้นตอนบริการ: เจาะเลือดวัดระดับยาและค่าไตตามเวลานัด → รับประทานยากดภูมิมื้อเช้าทันที → ชั่งน้ำหนักและวัดความดันโลหิต → รอพบทีมแพทย์และพยาบาลคลินิก',
        'รับคำปรึกษาจากเภสัชกรประจำคลินิกทุกครั้งที่มีการปรับขนาดยา หรือเมื่อต้องได้รับยาจากแผนก/คลินิกอื่นร่วมด้วย',
        'มาตรวจตรงตามนัดทุกครั้ง (ช่วง 3 เดือนแรกนัดถี่ และค่อยๆ ห่างออกเมื่อค่าไตและระดับยาคงที่) เพื่อตรวจจับภาวะแทรกซ้อนได้ตั้งแต่เนิ่นๆ'
      ],
      keyPointsEN: [
        'Clinic prep: bring all current medications and your home vital/urine log; hold morning immunosuppressants until blood draw is complete.',
        'Clinic flow: pre-dose trough & renal blood draw → take morning immunosuppressants immediately → weight/BP check → physician & nurse review.',
        'Consult the transplant pharmacist whenever doses change or external medications are prescribed.',
        'Keep every scheduled follow-up (frequent in the first 3 months, gradually spaced once stable) to catch complications early.'
      ],
      bedsideActionTH: 'แจกบัตรนัดพร้อมคู่มือลำดับขั้นตอนคลินิกปลูกถ่ายไตและหมายเลขโทรศัพท์สายด่วนให้ผู้ป่วยก่อนกลับบ้าน เพื่อลดความสับสนและป้องกันการกินยาก่อนเจาะเลือด',
      bedsideActionEN: 'Provide a clear clinic checklist card and urgent hotline number at discharge to prevent pre-lab dosing mistakes.'
    },
    {
      id: 20, unit: 'Unit 20', min: 24,
      th: 'ขั้นตอนการดูแลผู้ป่วยปลูกถ่ายไตในระยะต่างๆ',
      en: 'Phased Long-Term Care for Kidney Transplant Recipients (EP 6)',
      overviewTH: 'แผนการดูแลผู้ป่วยปลูกถ่ายไตแบ่งตาม 3 ช่วงเวลา (เดือนที่ 1, เดือนที่ 1–6 และหลัง 6 เดือนขึ้นไป) ความเสี่ยงภาวะติดเชื้อฉวยโอกาส เช่น CMV และ PCP สัญญาณอันตรายของภาวะสลัดไตเฉียบพลัน และการกลับไปใช้ชีวิตและทำงานอย่างมีคุณภาพ',
      overviewEN: 'Three-phase post-transplant care timeline (Month 1, Months 1–6, >6 Months), opportunistic infection windows (CMV, PCP), rejection red flags, and returning to active life.',
      keyPointsTH: [
        'ระยะที่ 1 (เดือนที่ 1): เฝ้าระวังแผลผ่าตัด การติดเชื้อในโรงพยาบาล การรั่ว/อุดตันท่อไต และภาวะไตเริ่มทำงานช้า (DGF)',
        'ระยะที่ 2 (เดือนที่ 1–6): เป็นช่วงที่ยากดภูมิออกฤทธิ์สูงสุด เสี่ยงเชื้อฉวยโอกาส เช่น CMV และ PCP ต้องรับประทานยาป้องกันครบตามแผนและเฝ้าระวัง Late-Onset CMV หลังหยุดยา',
        'ระยะที่ 3 (หลัง 6 เดือนขึ้นไป): เน้นดูแลสุขภาพระยะยาว คุมความดัน–น้ำตาล–ไขมัน ตรวจคัดกรองมะเร็งตามวัย และป้องกันการติดเชื้อทั่วไปในชุมชน',
        'สัญญาณเตือนต้องรีบพบแพทย์ทันที: ไข้ ≥ 38°C, ปัสสาวะลดลง, น้ำหนักขึ้นเร็ว/ขาบวม, ปวดตึงบริเวณไตปลูกถ่าย, ท้องเสียรุนแรง หรือไอเหนื่อยหอบ'
      ],
      keyPointsEN: [
        'Phase 1 (Month 1): Monitor surgical wound healing, nosocomial infections, ureteral leaks/obstruction, and delayed graft function (DGF).',
        'Phase 2 (Months 1–6): Peak immunosuppression window—adhere strictly to CMV/PCP prophylaxis and watch for late-onset CMV after stopping prophylaxis.',
        'Phase 3 (>6 Months): Focus on cardiovascular risk control, age-appropriate cancer screening, and community infection prevention.',
        'Urgent red flags requiring immediate evaluation: fever ≥ 38°C, falling urine output, rapid weight gain/edema, graft tenderness, severe diarrhea, or dyspnea.'
      ],
      bedsideActionTH: 'จัดทำแผนติดตามดูแลระยะยาวตามช่วงเวลาหลังผ่าตัด ทบทวนสัญญาณเตือนฉุกเฉินทุกครั้งที่มาตรวจคลินิก และส่งเสริมให้ผู้ป่วยกลับไปใช้ชีวิตอย่างมั่นใจ',
      bedsideActionEN: 'Tailor follow-up counseling to the patient’s post-transplant phase, reinforce emergency red flags at every visit, and support return to active living.'
    }
  ];

  // Auto-synthesize rich 24kHz narration text from each module's distinct clinical guide
  CURRICULUM_20.forEach(function (m) {
    m.narrationTH = 'บทเรียนที่ ' + m.id + ' เรื่อง ' + m.th + ' ค่ะ... ' + m.overviewTH + '... ประเด็นสำคัญที่ต้องเข้าใจ ได้แก่... ' + m.keyPointsTH.join('... ') + '... แนวทางนำไปปฏิบัติหน้างานคือ ' + m.bedsideActionTH + ' ค่ะ';
    m.narrationEN = 'Module ' + m.id + ': ' + m.en + '. ' + m.overviewEN + ' Key clinical takeaways: ' + m.keyPointsEN.join(' ') + ' In bedside practice: ' + m.bedsideActionEN;
  });

  function getExamBank(examType) {
    if (global.RJCLOUD_EXAM_BANK && typeof global.RJCLOUD_EXAM_BANK.getQuestionsFor === 'function') {
      return global.RJCLOUD_EXAM_BANK.getQuestionsFor(examType || 'pretest');
    }
    return [];
  }

  function resolveVideoEmbedUrl(mod) {
    var raw = String((mod && (mod.videoUrl || mod.videoId)) || '').trim();
    if (!raw) return '';
    var ytWatch = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/i);
    if (ytWatch && ytWatch[1]) return 'https://www.youtube.com/embed/' + ytWatch[1];
    var gdMatch = raw.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (gdMatch && gdMatch[1]) return 'https://drive.google.com/file/d/' + gdMatch[1] + '/preview';
    if (/^https?:\/\//i.test(raw)) return raw;
    return 'https://drive.google.com/file/d/' + encodeURIComponent(raw) + '/preview';
  }

  /**
   * Merge our rich, distinct 20-module clinical guides with real videoId / videoUrl /
   * documentUrl loaded from data.js (window.INITIAL_LESSONS) or Firestore Admin config.
   */
  function mergeModules(externalLessons) {
    var extMap = {};
    if (Array.isArray(externalLessons)) {
      externalLessons.forEach(function (item, idx) {
        if (!item) return;
        var idNum = Number(item.id || (idx + 1));
        extMap[idNum] = item;
      });
    }

    return CURRICULUM_20.map(function (base) {
      var ext = extMap[base.id] || {};
      var realTitleTH = String(ext.title || ext.th || '').trim();
      var realTitleEN = String(ext.titleEN || ext.en || '').trim();
      return Object.assign({}, base, {
        th: realTitleTH || base.th,
        en: realTitleEN || base.en,
        min: Number(ext.min || ext.durationMin || base.min),
        videoId: ext.videoId || base.videoId || '',
        videoUrl: ext.videoUrl || base.videoUrl || '',
        documentUrl: ext.documentUrl || ext.pdfUrl || base.documentUrl || '',
        speakerTH: ext.speakerTH || base.speakerTH || '',
        speakerEN: ext.speakerEN || base.speakerEN || ''
      });
    });
  }

  function getLessonById(id, externalLessons) {
    var list = mergeModules(externalLessons);
    var num = Number(id) || 1;
    return list.find(function (m) { return m.id === num; }) || list[0];
  }

  function getStudioAudioClips() {
    var clips = [];
    CURRICULUM_20.forEach(function (m) {
      var pad = String(m.id).padStart(2, '0');
      clips.push({
        id: 'lesson_' + pad + '_th', lessonId: m.id, filename: 'lesson-' + pad + '-th.wav',
        lang: 'TH', voiceName: 'Sulafat', partLabel: 'บทที่ ' + pad + ' (TH) • ' + m.th.slice(0, 44),
        badgeColor: '#0f766e', styleHint: 'Warm, articulate Thai female clinical lecturer', text: m.narrationTH
      });
      clips.push({
        id: 'lesson_' + pad + '_en', lessonId: m.id, filename: 'lesson-' + pad + '-en.wav',
        lang: 'EN', voiceName: 'Sulafat', partLabel: 'Mod ' + pad + ' (EN) • ' + m.en.slice(0, 44),
        badgeColor: '#0369a1', styleHint: 'Clear, authoritative English female medical educator', text: m.narrationEN
      });
    });
    return clips;
  }

  global.RJCLOUD_CURRICULUM_20 = {
    version: VERSION,
    CURRICULUM_20: CURRICULUM_20,
    get EXAM_BANK_20() { return getExamBank('pretest'); },
    getExamBank: getExamBank,
    mergeModules: mergeModules,
    getLessonById: getLessonById,
    resolveVideoEmbedUrl: resolveVideoEmbedUrl,
    getStudioAudioClips: getStudioAudioClips
  };
})(typeof window !== 'undefined' ? window : globalThis);
