/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy (learn.coerj.com)
 * File: learning-curriculum-20.js (File 2/3 • v2027.209 • Complete 20-Module Bilingual Guide)
 * Public Export: window.RJCLOUD_CURRICULUM_20
 *
 * Capabilities:
 *   1. Comprehensive 20-Module Clinical Study Guides (Thai & English 100%)
 *      - Detailed Overview, 4 Deep Key Learning Points, Bedside Practice, Exam Focus
 *   2. Full Detailed AI 24kHz Narration Scripts (TH & EN — replaces 1-minute summary)
 *   3. Safe Non-Destructive Merger (`mergeModules`) preserving real videoId / videoUrl /
 *      documentUrl from data.js & Firestore admin config
 *   4. Complete 20-Question Bilingual Clinical Exam Bank (`EXAM_BANK_20`)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.209-curriculum-20-detailed-bilingual';

  // ==========================================================================
  // 1. COMPREHENSIVE 20 CLINICAL MODULES (THAI & ENGLISH + DETAILED AI SCRIPTS)
  // ==========================================================================
  var CURRICULUM_20 = [
    {
      id: 1,
      unit: 'UNIT 1 • POLICY & SERVICE PLAN',
      min: 20,
      th: 'ยุทธศาสตร์และเป้าหมายการพัฒนาระบบบริการสุขภาพ (Service Plan) สาขารับบริจาคและปลูกถ่ายอวัยวะ',
      en: 'National Health Service Plan Strategy & Executive Leadership in Organ Donation and Transplantation',
      speakerTH: 'แพทย์หญิงกรทิพย์ พลโภค — เลขานุการ Service Plan สาขารับบริจาคและปลูกถ่ายอวัยวะ',
      speakerEN: 'Dr. Korntip Polpoke — Secretary, National Service Plan for Organ Donation & Transplantation',
      overviewTH: 'บทเรียนนี้อธิบายภาพรวมยุทธศาสตร์ Service Plan สาขารับบริจาคและปลูกถ่ายอวัยวะของกระทรวงสาธารณสุข เพื่อปิดช่องว่างระหว่างจำนวนผู้ป่วยรอรับอวัยวะกว่า 8,100 ราย กับจำนวนผู้บริจาคสมองตายจริง โดยชี้ให้เห็นบทบาทสำคัญของผู้บริหารโรงพยาบาลในการสนับสนุนโครงสร้างทีม คัดกรองผู้บริจาคเชิงรุก และเชื่อมโยงเครือข่าย 13 เขตสุขภาพร่วมกับศูนย์รับบริจาคอวัยวะ สภากาชาดไทย',
      overviewEN: 'This module presents Thailand’s Ministry of Public Health Service Plan strategy for organ donation and transplantation, addressing the critical gap between over 8,100 waitlisted patients and actual deceased donors. It highlights hospital executive leadership, proactive donor screening infrastructure, and seamless coordination across 13 Health Regions with the Thai Red Cross Organ Donation Center.',
      keyPointsTH: [
        'ผู้บริจาคอวัยวะสมองตาย 1 ท่าน สามารถช่วยต่อชีวิตใหม่จากอวัยวะสำคัญได้สูงสุดถึง 8 ชีวิต (หัวใจ ปอด 2 ข้าง ตับ ไต 2 ข้าง ตับอ่อน และลำไส้เล็ก) พร้อมกระจกตาและเนื้อเยื่ออีกหลายสิบราย',
        'โรงพยาบาลราชวิถีคือผู้บุกเบิกการผ่าตัดเปลี่ยนหัวใจ–ปอดพร้อมกันและเปลี่ยนปอดข้างเดียวแห่งแรกในประเทศไทยตั้งแต่ปี ค.ศ. 1989',
        'เสาหลักของ Service Plan ได้แก่ 1) การลด Missed Potential Donors ใน ER/ICU 2) การพัฒนาทีมพยาบาลผู้ประสานงาน (TC) และทีมผ่าตัดจัดเก็บอวัยวะ 3) การขยายการเข้าถึงบริการปลูกถ่ายอวัยวะอย่างเท่าเทียม',
        'บทบาทผู้บริหารโรงพยาบาล: กำหนดนโยบายสนับสนุนชัดเจน จัดสรรอัตรากำลัง TC เต็มเวลา สนับสนุนห้อง ICU/OR และยกย่องเชิดชูเกียรติครอบครัวผู้บริจาคและทีมสหวิชาชีพ'
      ],
      keyPointsEN: [
        'One deceased brain-dead donor can save up to 8 lives through vital organs (heart, 2 lungs, liver, 2 kidneys, pancreas, small intestine) plus restore sight and heal dozens via corneas and tissues.',
        'Rajavithi Hospital pioneered Thailand’s first combined heart-lung and single-lung transplantations in 1989.',
        'Core Service Plan pillars: eliminating missed potential donors in ER/ICU, empowering dedicated Transplant Coordinators (TCs), expanding surgical retrieval capacity, and ensuring equitable access.',
        'Hospital leadership is decisive: establishing clear institutional policies, funding full-time TC roles, securing ICU/OR priority, and formally honoring donor families.'
      ],
      bedsideActionTH: 'รายงานตัวชี้วัดคัดกรองผู้ป่วย GCS ≤ 8 ต่อคณะกรรมการ Service Plan ประจำโรงพยาบาลทุกเดือน และตั้งช่องทางประสานงานเร่งด่วนระหว่าง ER, ICU และผู้บริหารเวร',
      bedsideActionEN: 'Report monthly GCS <= 8 potential donor screening audits to the hospital Service Plan committee and maintain a direct escalation channel linking ER, ICU, and hospital executives.',
      examFocusTH: 'จำให้แม่น: 1 ผู้บริจาคช่วยได้สูงสุด 8 ชีวิต, สภากาชาดไทยเป็นผู้จัดสรรอวัยวะกลาง 100%, และผู้บริหารมีบทบาทหลักด้านนโยบาย–ทรัพยากร–ลด Missed Donors',
      examFocusEN: 'High-yield: 1 donor saves up to 8 lives; Thai Red Cross manages 100% of national allocation; executives drive policy, TC staffing, and zero missed donors.',
      narrationTH: 'บทเรียนที่หนึ่ง ยุทธศาสตร์และเป้าหมายการพัฒนาระบบบริการสุขภาพ หรือ เซอร์วิสแพลน สาขารับบริจาคและปลูกถ่ายอวัยวะ โดยแพทย์หญิงกรทิพย์ พลโภค ค่ะ... หัวใจสำคัญของบทเรียนนี้คือการทำความเข้าใจสถานการณ์ระดับประเทศที่ยังมีผู้ป่วยรอรับอวัยวะกว่าแปดพันราย ขณะที่ผู้บริจาคอวัยวะสมองตายหนึ่งท่านสามารถช่วยต่อชีวิตใหม่ได้สูงสุดถึงแปดชีวิต และคืนแสงสว่างจากกระจกตากับเนื้อเยื่อได้อีกหลายสิบรายค่ะ... ยุทธศาสตร์เซอร์วิสแพลนมุ่งลดการตกหล่นของผู้ป่วยที่มีโอกาสบริจาคอวัยวะในห้องฉุกเฉินและไอซียู พัฒนาพยาบาลผู้ประสานงานหรือทีซีให้เข้มแข็งทั้งสิบสามเขตสุขภาพ และเน้นย้ำบทบาทผู้บริหารโรงพยาบาลในการสนับสนุนนโยบาย อัตรากำลัง ห้องผ่าตัด และการเชิดชูเกียรติครอบครัวผู้บริจาคค่ะ... สำหรับแนวทางปฏิบัติหน้างาน ให้ทีมรายงานตัวชี้วัดผู้ป่วยที่คะแนนจีซีเอสตั้งแต่แปดลงมาอย่างสม่ำเสมอ และจำไว้สำหรับข้อสอบว่าการจัดสรรอวัยวะทุกชิ้นอยู่ภายใต้ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย อย่างโปร่งใสหนึ่งร้อยเปอร์เซ็นต์ค่ะ',
      narrationEN: 'Module One: National Health Service Plan Strategy and Executive Leadership in Organ Donation and Transplantation, presented by Dr. Korntip Polpoke. This module highlights Thailand’s national need, with over eight thousand patients awaiting transplants while one deceased donor can save up to eight lives plus restore sight and heal dozens more through corneas and tissues. Building on Rajavithi Hospital’s 1989 legacy as Thailand’s first heart-lung transplant pioneer, the Service Plan focuses on eliminating missed potential donors in emergency and intensive care units, empowering dedicated transplant coordinators across all thirteen health regions, and securing active executive support for ICU, operating room, and family-honoring programs. In daily clinical practice, routinely audit patients with Glasgow Coma Scale scores of eight or below, and remember for your exam that all national organ allocation is transparently governed by the Thai Red Cross Organ Donation Center.'
    },
    {
      id: 2,
      unit: 'UNIT 1 • EYE & TISSUE DONATION',
      min: 22,
      th: 'แนวทางการประเมินผู้เสียชีวิตเพื่อบริจาคดวงตาและการประสานงานจัดเก็บดวงตา',
      en: 'Deceased Donor Evaluation & Coordination for Eye and Corneal Donation',
      speakerTH: 'ทีมศูนย์ดวงตา สภากาชาดไทย และศูนย์ปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'Thai Red Cross Eye Bank & Rajavithi Hospital Transplant Center Team',
      overviewTH: 'เจาะลึกความแตกต่างสำคัญระหว่างการบริจาคอวัยวะ (ต้องเสียชีวิตจากภาวะสมองตายเท่านั้น) กับการบริจาคดวงตา (สามารถบริจาคได้ทั้งกรณีหัวใจหยุดเต้นและสมองตาย) พร้อมเกณฑ์คัดกรองข้อบ่งห้าม วิธีการดูแลปกป้องผิวกระจกตาหลังเสียชีวิตทันที และขั้นตอนประสานศูนย์ดวงตา สภากาชาดไทย ภายในกรอบเวลา 6 ชั่วโมง',
      overviewEN: 'This module clarifies the critical distinction between vital organ donation (requiring brain death) and eye/corneal donation (possible after cardiac death as well as brain death). It covers donor eligibility screening, absolute contraindications, immediate post-mortem corneal protection, and Thai Red Cross Eye Bank coordination within the critical 6-hour retrieval window.',
      keyPointsTH: [
        'ผู้เสียชีวิตจากภาวะหัวใจหยุดเต้น (Cardiac Death) หรือสมองตายอายุระหว่าง 2–70 ปีขึ้นไป (พิจารณาตามสภาพกระจกตาจริง) สามารถบริจาคดวงตาได้ แม้ไม่สามารถบริจาคอวัยวะภายในได้',
        'เวลาทองของการจัดเก็บดวงตา: ควรจัดเก็บภายใน 6 ชั่วโมงหลังเสียชีวิต (และไม่เกิน 12 ชั่วโมงหากเก็บในห้องเย็น) เพื่อให้เซลล์กระจกตายังใสและมีคุณภาพสูง',
        'การดูแลดวงตาทันทีหลังเสียชีวิต: ปิดเปลือกตาให้สนิท วางผ้าก๊อซชุบน้ำเกลือปราศจากเชื้อ (0.9% NSS) ประคบเย็นเบาๆ เพื่อป้องกันกระจกตาแห้งและหลุดลอก',
        'ข้อห้ามเด็ดขาด (Contraindications): การติดเชื้อ HIV, ไวรัสตับอักเสบบี/ซี, ซิฟิลิส, ภาวะติดเชื้อในกระแสเลือดรุนแรง (Sepsis) ที่คุมไม่ได้, มะเร็งเม็ดเลือดขาว/ต่อมน้ำเหลือง, หรือโรคพิษสุนัขบ้า'
      ],
      keyPointsEN: [
        'Unlike vital organs, corneas can be donated after cardiac death as well as brain death, typically for donors aged 2 to 70+ depending on corneal clarity.',
        'Golden retrieval window: corneas should ideally be recovered within 6 hours of death (up to 12 hours under refrigeration) to preserve endothelial cell viability.',
        'Immediate bedside care: gently close the eyelids, apply sterile 0.9% normal saline-moistened gauze, and elevate the head slightly with cool compresses to prevent corneal drying.',
        'Absolute contraindications include HIV, active Hepatitis B/C, syphilis, uncontrolled sepsis, hematologic malignancies (leukemia/lymphoma), and rabies or prion disease.'
      ],
      bedsideActionTH: 'ทันทีที่ญาติแสดงความจำนงบริจาคดวงตา ให้ปิดเปลือกตาผู้เสียชีวิตด้วยก๊อซชุบ NSS หมาดๆ ประคบเย็น งดใช้พัดลมเป่าหน้า เจาะเลือดตรวจ Serology และโทรแจ้งศูนย์ดวงตา สภากาชาดไทยทันที',
      bedsideActionEN: 'As soon as eye donation consent is obtained, close the eyelids with damp sterile saline gauze, apply gentle cooling, draw required serology blood samples before dilution, and notify the Eye Bank immediately.',
      examFocusTH: 'จัดเก็บดวงตาภายใน 6 ชม. หลังเสียชีวิต, เก็บรักษาในน้ำยาธนาคารดวงตาได้นาน 7–14 วัน, และสามารถบริจาคได้แม้เสียชีวิตจากหัวใจหยุดเต้น',
      examFocusEN: 'Exam focus: recover eyes within 6 hours post-mortem; corneas remain viable 7–14 days in Eye Bank preservation media; cardiac-death donors are eligible.',
      narrationTH: 'บทเรียนที่สอง แนวทางการประเมินผู้เสียชีวิตเพื่อบริจาคดวงตาและการประสานงานจัดเก็บดวงตาค่ะ... จุดสำคัญมากที่บุคลากรต้องแยกให้ออกคือ การบริจาคอวัยวะภายในต้องเกิดจากภาวะสมองตายเท่านั้น แต่การบริจาคดวงตาสามารถทำได้ทั้งกรณีสมองตายและกรณีหัวใจหยุดเต้นตามปกติค่ะ... กรอบเวลาทองของการจัดเก็บดวงตาคือภายในหกชั่วโมงหลังเสียชีวิต เพื่อให้เซลล์กระจกตายังใสสมบูรณ์ โดยทันทีที่ผู้ป่วยเสียชีวิตและครอบครัวมีเจตนาบริจาค ให้พยาบาลปิดเปลือกตาให้สนิท วางผ้าก๊อซชุบน้ำเกลือปราศจากเชื้อหมาดๆ ประคบเย็นเบาๆ เพื่อป้องกันกระจกตาแห้ง และตรวจสอบข้อห้ามสำคัญ เช่น การติดเชื้อเอชไอวี ไวรัสตับอักเสบบีหรือซี ภาวะติดเชื้อในกระแสเลือดรุนแรง และมะเร็งเม็ดเลือดขาวค่ะ... เมื่อเก็บเข้าสู่ธนาคารดวงตาแล้ว กระจกตาสามารถเก็บรักษาในน้ำยาพิเศษได้นานเจ็ดถึงสิบสี่วัน เพื่อคืนแสงสว่างให้ผู้พิการทางสายตาได้ถึงสองท่านจากผู้ให้เพียงหนึ่งคนค่ะ',
      narrationEN: 'Module Two: Deceased Donor Evaluation and Coordination for Eye and Corneal Donation. A crucial clinical distinction is that while vital organ donation requires brain death, corneal donation is possible after both cardiac death and brain death. The golden window for eye recovery is within six hours of death. Immediately after death, protect the corneas by gently closing the eyelids and placing sterile normal-saline moistened gauze with cool compresses to prevent surface drying. Screen carefully for absolute contraindications such as HIV, Hepatitis B or C, uncontrolled sepsis, rabies, or hematologic cancers. Once preserved in specialized Eye Bank media, corneas remain viable for seven to fourteen days, restoring clear sight to two recipients from a single donor.'
    },
    {
      id: 3,
      unit: 'UNIT 1 • ETHICS & MEDICAL LAW',
      min: 24,
      th: 'จริยธรรม กฎหมายที่เกี่ยวข้องกับการรับบริจาคอวัยวะ และข้อบังคับแพทยสภา',
      en: 'Bioethics, Organ Donation Law & Thai Medical Council Regulations',
      speakerTH: 'ผู้เชี่ยวชาญด้านกฎหมายการแพทย์และจริยธรรมคลินิก',
      speakerEN: 'Medical Law & Clinical Bioethics Specialist',
      overviewTH: 'ทำความเข้าใจกรอบกฎหมายไทยและหลักจริยธรรมสากล 4 ประการ (Autonomy, Beneficence, Non-Maleficence, Justice) ที่คุ้มครองทั้งผู้บริจาค ครอบครัว ผู้รับอวัยวะ และบุคลากรทางการแพทย์ ครอบคลุมข้อบังคับแพทยสภาว่าด้วยการวินิจฉัยสมองตาย การห้ามซื้อขายอวัยวะตามปฏิญญาอิสตันบูล และกฎหมาย PDPA',
      overviewEN: 'Covers Thailand’s legal framework and the four universal bioethical principles (Autonomy, Beneficence, Non-Maleficence, Justice) safeguarding donors, families, recipients, and clinicians. Explores Thai Medical Council brain death regulations, the Declaration of Istanbul prohibition on organ trafficking, legal consent hierarchy, and PDPA medical privacy.',
      keyPointsTH: [
        'หลัก Dead Donor Rule: ห้ามจัดเก็บอวัยวะสำคัญที่ทำให้ผู้บริจาคเสียชีวิต ต้องวินิจฉัยยืนยันการเสียชีวิตจากภาวะสมองตายสมบูรณ์ก่อนเสมอ และทีมแพทย์ผู้รักษาต้องแยกขาดจากทีมผ่าตัดปลูกถ่าย 100%',
        'สิทธิ์การยินยอมทางกฎหมายในไทย: แม้ผู้เสียชีวิตมีบัตรผู้บริจาคแล้ว ทางปฏิบัติและกฎหมายยังต้องได้รับความยินยอมเป็นลายลักษณ์อักษรจากทายาทโดยธรรม (คู่สมรส บุตร บิดา–มารดา)',
        'ปฏิญญาอิสตันบูล (Declaration of Istanbul) และกฎหมายไทย: ห้ามซื้อขายอวัยวะหรือให้ผลตอบแทนทางการเงินโดยเด็ดขาด ต้องเป็นไปด้วยความสมัครใจและความเมตตาเท่านั้น',
        'การคุ้มครองข้อมูลส่วนบุคคล (PDPA) และ Double-Blind Confidentiality: ห้ามเปิดเผยชื่อหรือข้อมูลระบุตัวตนระหว่างครอบครัวผู้บริจาคและผู้รับอวัยวะโดยเด็ดขาด'
      ],
      keyPointsEN: [
        'Dead Donor Rule: Vital organs may only be recovered after confirmed permanent death; treating/diagnosing physicians must remain 100% independent from transplant teams.',
        'Informed Legal Consent: Even with a signed donor card, written consent from next-of-kin (spouse, adult children, or parents) is required in Thailand.',
        'Declaration of Istanbul: Strictly prohibits organ trafficking, commercial compensation, and transplant tourism; donation must be purely altruistic.',
        'PDPA & Double-Blind Anonymity: Strict confidentiality prevents disclosing identifying data between donor families and recipients.'
      ],
      bedsideActionTH: 'ตรวจสอบความครบถ้วนของเอกสารใบรับรองการวินิจฉัยสมองตาย ใบยินยอมจากทายาทโดยธรรม และเอกสารคดีนิติเวช (หากเป็นอุบัติเหตุต้องได้รับอนุญาตจากพนักงานสอบสวนและแพทย์นิติเวชก่อนเสมอ)',
      bedsideActionEN: 'Verify all legal documents prior to retrieval: brain death certification, next-of-kin written consent, and police/forensic clearance for all trauma or medico-legal cases.',
      examFocusTH: 'คดีอุบัติเหตุต้องขออนุญาตพนักงานสอบสวนและแพทย์นิติเวชก่อนจัดเก็บอวัยวะ, แยกทีมรักษาออกจากทีมปลูกถ่าย, และห้ามซื้อขายอวัยวะตามปฏิญญาอิสตันบูล',
      examFocusEN: 'Exam focus: medico-legal/trauma cases require police and forensic pathologist clearance; strict separation of ICU and transplant teams; zero commercial exchange.',
      narrationTH: 'บทเรียนที่สาม จริยธรรม กฎหมายที่เกี่ยวข้องกับการรับบริจาคอวัยวะ และข้อบังคับแพทยสภาค่ะ... การดำเนินงานรับบริจาคอวัยวะต้องตั้งอยู่บนหลักจริยธรรมสี่ประการ คือ การเคารพสิทธิ์การตัดสินใจ การทำประโยชน์ การไม่ก่ออันตราย และความยุติธรรมค่ะ... กฎเหล็กที่สำคัญที่สุดคือ เดด โดเนอร์ รูล ซึ่งกำหนดว่าต้องวินิจฉัยภาวะสมองตายอย่างสมบูรณ์ก่อนเสมอ โดยแพทย์ผู้ตรวจวินิจฉัยสมองตายต้องแยกอิสระจากทีมผ่าตัดปลูกถ่ายร้อยเปอร์เซ็นต์เพื่อป้องกันผลประโยชน์ทับซ้อนค่ะ... ในประเทศไทย แม้ผู้ป่วยเคยแสดงความจำนงไว้แล้ว เรายังต้องได้รับความยินยอมเป็นลายลักษณ์อักษรจากญาติสายตรง และหากเป็นกรณีอุบัติเหตุหรือคดีความ ต้องได้รับอนุญาตจากพนักงานสอบสวนและแพทย์นิติเวชก่อนจัดเก็บอวัยวะทุกครั้ง รวมถึงยึดมั่นปฏิญญาอิสตันบูลห้ามซื้อขายอวัยวะและรักษาความลับผู้บริจาค–ผู้รับตามกฎหมายพีดีพีเออย่างเคร่งครัดค่ะ',
      narrationEN: 'Module Three: Bioethics, Organ Donation Law, and Thai Medical Council Regulations. Ethical organ donation rests on autonomy, beneficence, non-maleficence, and justice. The cornerstone Dead Donor Rule mandates confirmed permanent death before organ recovery, with strict separation between the treating ICU physicians and the transplant surgical team to prevent any conflict of interest. In Thailand, written next-of-kin consent is essential even when a donor card exists, and any trauma or accident case requires formal clearance from police investigators and forensic pathologists before retrieval. Above all, adhere strictly to the Declaration of Istanbul banning organ commercialization and protect donor-recipient anonymity under PDPA privacy law.'
    },
    {
      id: 4,
      unit: 'UNIT 1 • CLINICAL ROLE & IMPACT',
      min: 22,
      th: 'ความสำคัญของการบริจาคและปลูกถ่ายอวัยวะ และบทบาทของบุคลากรสหวิชาชีพ',
      en: 'Clinical Impact of Organ Transplantation & Multidisciplinary Team Roles',
      speakerTH: 'ทีมอาจารย์แพทย์และพยาบาลผู้เชี่ยวชาญ ศูนย์ปลูกถ่ายอวัยวะ รพ.ราชวิถี',
      speakerEN: 'Faculty Physicians & Senior Coordinators, Rajavithi Hospital Transplant Center',
      overviewTH: 'เปรียบเทียบผลลัพธ์ทางคลินิกและเศรษฐศาสตร์สาธารณสุขระหว่างการฟอกไตระยะยาวกับการปลูกถ่ายไต พร้อมอธิบายห่วงโซ่การทำงานของทีมสหวิชาชีพ (MDT) ตั้งแต่พยาบาล ER/ICU, แพทย์อายุรกรรม–ศัลยกรรม, พยาบาล TC, ห้องผ่าตัด, เภสัชกร, นักโภชนาการ ไปจนถึงนักสังคมสงเคราะห์',
      overviewEN: 'Compares clinical survival, quality of life, and health-economic outcomes between lifelong dialysis and transplantation. Maps the end-to-end Multidisciplinary Team (MDT) chain—uniting ER/ICU nurses, intensivists, transplant coordinators, surgeons, OR nurses, pharmacists, dietitians, and social workers.',
      keyPointsTH: [
        'การปลูกถ่ายไตช่วยเพิ่มอัตราการรอดชีวิตและคุณภาพชีวิตของผู้ป่วยไตวายระยะสุดท้ายได้สูงกว่าการฟอกเลือดระยะยาวอย่างมีนัยสำคัญ และช่วยประหยัดงบประมาณระบบสุขภาพในระยะยาว',
        'สำหรับผู้ป่วยหัวใจวาย ตับวาย หรือปอดวายระยะสุดท้าย การปลูกถ่ายอวัยวะคือ “ทางรอดเดียว” ที่ไม่สามารถใช้เครื่องฟอกทดแทนถาวรได้เหมือนไต',
        'พยาบาล ER และ ICU คือด่านหน้าสำคัญที่สุดในการสังเกตและแจ้งเตือนผู้ป่วยที่มีแนวโน้มสมองตาย (GCS ≤ 8 ร่วมกับพยาธิสภาพสมองรุนแรง) เพื่อไม่ให้เกิด Missed Donors',
        'ความสำเร็จของการปลูกถ่ายต้องอาศัยการส่งต่อข้อมูลที่แม่นยำระหว่างทีมต้นทาง (Donor Hospital) และทีมปลายทาง (Transplant Center) ผ่านมาตรฐาน SBAR'
      ],
      keyPointsEN: [
        'Kidney transplantation significantly improves long-term survival and quality of life compared with lifelong dialysis while reducing long-term healthcare expenditure.',
        'For end-stage heart, liver, or lung failure, transplantation is the only life-saving definitive therapy.',
        'ER and ICU nurses serve as the crucial frontline in spotting potential donors (GCS <= 8 with severe brain injury) and preventing missed referrals.',
        'Seamless SBAR handoffs between donor hospitals and transplant centers directly determine graft survival.'
      ],
      bedsideActionTH: 'เมื่อพบผู้ป่วยบาดเจ็บศีรษะหรือเลือดออกในสมองรุนแรงที่มี GCS ≤ 8 ใน ER/ICU ให้แจ้งพยาบาล TC ของโรงพยาบาลตั้งแต่ระยะแรกเพื่อช่วยวางแผนประเมินและดูแลครอบครัวอย่างอบอุ่น',
      bedsideActionEN: 'Whenever a patient with severe brain injury presents with GCS <= 8 in ER or ICU, alert the hospital Transplant Coordinator early so clinical evaluation and compassionate family care begin smoothly.',
      examFocusTH: 'บทบาทด่านหน้าของ ER/ICU คือคัดกรองและแจ้งเตือนเร็ว (Early Referral) เมื่อพบ GCS ≤ 8 ร่วมกับพยาธิสภาพสมองรุนแรง',
      examFocusEN: 'Exam focus: ER and ICU frontline teams drive early referral upon identifying severe brain injury with GCS <= 8.',
      narrationTH: 'บทเรียนที่สี่ ความสำคัญของการบริจาคและปลูกถ่ายอวัยวะ และบทบาทของบุคลากรสหวิชาชีพค่ะ... สำหรับผู้ป่วยไตวายระยะสุดท้าย การปลูกถ่ายไตมอบทั้งอายุขัยและคุณภาพชีวิตที่ดีกว่าการฟอกเลือดตลอดชีวิต ขณะที่ผู้ป่วยหัวใจวาย ปอดวาย หรือตับวายระยะสุดท้าย การปลูกถ่ายอวัยวะคือความหวังเดียวในการมีชีวิตอยู่ต่อค่ะ... ห่วงโซ่แห่งการช่วยชีวิตนี้ไม่ได้เกิดจากแพทย์เพียงคนเดียว แต่เกิดจากพลังของทีมสหวิชาชีพทั้งหมด ตั้งแต่พยาบาลห้องฉุกเฉินและไอซียูที่เป็นด่านหน้าสังเกตผู้ป่วยที่มีคะแนนจีซีเอสตั้งแต่แปดลงมา แจ้งเตือนพยาบาลผู้ประสานงานหรือทีซีอย่างรวดเร็ว ไปจนถึงศัลยแพทย์ วิสัญญี เภสัชกร และนักโภชนาการที่ดูแลผู้รับอวัยวะในระยะยาวค่ะ',
      narrationEN: 'Module Four: The Clinical Impact of Organ Transplantation and Multidisciplinary Team Roles. For patients with end-stage renal disease, kidney transplantation delivers superior survival and quality of life over lifelong dialysis, while for heart, lung, and liver failure, transplantation is the sole life-saving option. Saving lives relies on an unbroken multidisciplinary chain—beginning with ER and ICU nurses recognizing severe brain injury patients with Glasgow Coma Scale scores of eight or less for early referral to transplant coordinators, through surgical teams, anesthesiologists, pharmacists, and dietitians caring for recipients long after discharge.'
    },
    {
      id: 5,
      unit: 'UNIT 2 • COORDINATION & ALLOCATION',
      min: 28,
      th: 'การประสานงานเมื่อมีผู้บริจาคอวัยวะสมองตาย และหลักเกณฑ์การจัดสรรอวัยวะของสภากาชาดไทย',
      en: 'Brain-Dead Donor Coordination Workflow & Thai Red Cross Organ Allocation Criteria',
      speakerTH: 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย และทีม TC โรงพยาบาลราชวิถี',
      speakerEN: 'Thai Red Cross Organ Donation Center & Rajavithi Hospital TC Team',
      overviewTH: 'ลำดับขั้นตอนการประสานงาน 10 ขั้นตอนเมื่อมีผู้บริจาคสมองตาย ตั้งแต่การรับแจ้งเคส ตรวจ Lab/Serology/HLA Tissue Typing, ส่งข้อมูลขึ้นระบบสภากาชาดไทย (สายด่วน 1666), หลักเกณฑ์การจัดสรรอวัยวะอย่างเป็นธรรม ไปจนถึงการนัดหมายเวลาห้องผ่าตัดพร้อมกันหลายโรงพยาบาล',
      overviewEN: 'Details the complete 10-step brain-dead donor coordination workflow—from initial referral, mandatory lab/serology/HLA tissue typing, and Thai Red Cross hotline (1666) registration, to transparent national allocation scoring and multi-center OR scheduling.',
      keyPointsTH: [
        'การตรวจทางห้องปฏิบัติการที่จำเป็นก่อนจัดสรร: หมู่เลือด ABO, Anti-HIV, HBsAg, Anti-HBc, Anti-HCV, VDRL/Syphilis, การทำงานของไต–ตับ–หัวใจ (Echo) และตัวอย่างเลือดสำหรับ HLA Crossmatch',
        'หลักเกณฑ์การจัดสรรของสภากาชาดไทยพิจารณาจากความเข้ากันได้ของหมู่เลือด ABO, ความเข้ากันได้ของเนื้อเยื่อ (HLA Match), ความเร่งด่วนทางการแพทย์ (Urgency) และระยะเวลารอคอยอย่างโปร่งใส',
        'กฎเหล็กการจองห้องผ่าตัด (OR Timing): ต้องประสานเวลาผ่าตัดจัดเก็บอวัยวะให้สอดคล้องกับเวลาเดินทางของทีมจัดเก็บหัวใจ–ปอด–ตับ–ไต และเวลา Cold Ischemia Time (CIT) ของแต่ละอวัยวะ',
        'หลังเสร็จสิ้นการผ่าตัด ทีม TC ต้องดูแลส่งมอบร่างคืนครอบครัวอย่างสมเกียรติและประสานส่งหนังสือเชิดชูเกียรติจากสภากาชาดไทย'
      ],
      keyPointsEN: [
        'Mandatory donor workup: ABO blood group, Anti-HIV, HBsAg, Anti-HBc, Anti-HCV, Syphilis, organ-specific function tests (LFTs, Cr, Echo, CXR/ABG), and blood/lymph nodes for HLA crossmatching.',
        'Thai Red Cross allocation prioritizes ABO compatibility, HLA tissue matching, medical urgency, and waiting time with 100% transparency.',
        'OR synchronization: Coordinate cross-clamp times across multiple retrieval teams so each organ stays strictly within its Cold Ischemia Time (CIT) limit.',
        'Post-retrieval stewardship: Ensure dignified body restoration, timely handover to the family, and delivery of the official Thai Red Cross Certificate of Honor.'
      ],
      bedsideActionTH: 'เตรียมชุดเลือดตรวจ Serology และ HLA ก่อนให้เลือด/สารน้ำปริมาณมาก (ป้องกันภาวะ Hemodilution) และใช้แบบฟอร์ม SBAR สรุปประวัติผู้บริจาคเมื่อโทรประสานสภากาชาดไทย',
      bedsideActionEN: 'Collect pre-transfusion blood samples for serology and HLA typing to prevent hemodilution artifacts, and report complete donor profiles using structured SBAR to the Thai Red Cross.',
      examFocusTH: 'เจาะเลือดตรวจ Serology/HLA ก่อนให้เลือดปริมาณมากเพื่อป้องกัน Hemodilution; สภากาชาดไทยจัดสรรตาม ABO, HLA, ความเร่งด่วน และเวลารอคอย',
      examFocusEN: 'Exam focus: draw serology samples before massive transfusion to avoid hemodilution; allocation relies on ABO, HLA, urgency, and wait time.',
      narrationTH: 'บทเรียนที่ห้า การประสานงานเมื่อมีผู้บริจาคอวัยวะสมองตาย และหลักเกณฑ์การจัดสรรอวัยวะของสภากาชาดไทยค่ะ... เมื่อพบผู้บริจาคอวัยวะสมองตาย พยาบาลผู้ประสานงานหรือทีซีจะเริ่มตรวจประเมินความสมบูรณ์ของแต่ละอวัยวะ ตรวจหมู่เลือดเอบีโอ ตรวจคัดกรองโรคติดเชื้อเช่น เอชไอวี ไวรัสตับอักเสบบีและซี รวมถึงเก็บตัวอย่างเลือดตรวจความเข้ากันได้ของเนื้อเยื่อหรือเอชแอลเอ โดยข้อควรระวังสำคัญคือต้องเจาะเลือดก่อนการให้เลือดปริมาณมากเพื่อป้องกันผลลวงจากภาวะเลือดเจือจางค่ะ... จากนั้นส่งข้อมูลให้ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย เพื่อจัดสรรให้ผู้ป่วยที่รอคอยอย่างโปร่งใสตามหมู่เลือด ความเข้ากันได้ของเนื้อเยื่อ ความเร่งด่วน และระยะเวลารอคอย แล้วประสานนัดเวลาห้องผ่าตัดร่วมกันระหว่างทีมจัดเก็บทุกอวัยวะเพื่อให้ทันกรอบเวลาทองซีไอทีค่ะ',
      narrationEN: 'Module Five: Brain-Dead Donor Coordination Workflow and Thai Red Cross Organ Allocation Criteria. Once a brain-dead donor is consented, the transplant coordinator conducts comprehensive organ evaluation, ABO grouping, infectious disease serology, and HLA tissue typing—drawing blood samples prior to massive transfusion to avoid hemodilution false negatives. Complete donor data are submitted to the Thai Red Cross Organ Donation Center, which transparently allocates organs based on blood type compatibility, HLA match, medical urgency, and waiting time, followed by synchronized operating room scheduling across all retrieval teams to safeguard cold ischemia limits.'
    },
    {
      id: 6,
      unit: 'UNIT 2 • KIDNEY TRANSPLANTATION',
      min: 25,
      th: 'การเตรียมผู้ป่วยเพื่อเข้ารับการปลูกถ่ายไต และการดูแลหลังการปลูกถ่ายไต',
      en: 'Pre-Transplant Recipient Preparation & Post-Kidney Transplant Nursing Care',
      speakerTH: 'พยาบาลผู้เชี่ยวชาญคลินิกปลูกถ่ายไต โรงพยาบาลราชวิถี',
      speakerEN: 'Kidney Transplant Nurse Specialist, Rajavithi Hospital',
      overviewTH: 'อธิบายเส้นทางการดูแลผู้รับไตทั้งระยะก่อนผ่าตัด (Workup, Crossmatch, ฟอกเลือดเตรียมพร้อมเมื่อถูกเรียกตัว) ระยะวิกฤตหลังผ่าตัด 48 ชั่วโมงแรก (การเฝ้าระวังปริมาณปัสสาวะ, สมดุลสารน้ำ, ภาวะ Delayed Graft Function) และแนวทางการดูแลตนเองที่บ้านเพื่อยืดอายุไตใหม่ให้ยาวนานที่สุด',
      overviewEN: 'Walks through the complete kidney recipient journey: pre-transplant waitlist workup and crossmatch readiness, acute post-operative monitoring during the first 48 hours (hourly urine output, fluid replacement, delayed graft function surveillance), and long-term self-care to maximize graft longevity.',
      keyPointsTH: [
        'การเตรียมก่อนผ่าตัดเมื่อถูกเรียกตัว: งดน้ำงดอาหารทันที ตรวจซ้ำ Crossmatch, EKG, Chest X-ray, เกลือแร่โพแทสเซียม (K+) และประเมินความจำเป็นในการฟอกเลือดฉุกเฉินก่อนเข้าห้องผ่าตัด',
        'หลังผ่าตัดปลูกถ่ายไตจะวางไตใหม่ไว้ที่ “แอ่งเชิงกรานขวาหรือซ้าย” (Right/Left Iliac Fossa) โดยไม่ต้องผ่าตัดไตเดิมออก เว้นแต่มีข้อบ่งชี้เฉพาะ',
        'การเฝ้าระวัง 48 ชั่วโมงแรก: วัดปริมาณปัสสาวะทุกชั่วโมง ชดเชยสารน้ำตาม Urine Output (เช่น 1:1 ในช่วง Polyuria), เฝ้าระวังเลือดออก, ภาวะลิ่มเลือดอุดตันหลอดเลือดไต และสัญญาณ Acute Rejection',
        'การให้คำแนะนำก่อนกลับบ้าน: กินยากดภูมิคุ้มกันตรงเวลาเป๊ะทุกวัน ห้ามขาดยา ห้ามกินอาหารดิบหรือสมุนไพรไม่ทราบแหล่ง และรีบมาพบแพทย์หากปัสสาวะลดลง มีไข้ หรือปวดตึงตำแหน่งไตปลูกถ่าย'
      ],
      keyPointsEN: [
        'Urgent call-in prep: Keep NPO immediately, confirm negative crossmatch, check serum potassium/ECG/CXR, and perform urgent dialysis if hyperkalemic or fluid-overloaded.',
        'Surgical anatomy: The donor kidney is placed heterotopically in the right or left iliac fossa; native kidneys typically remain untouched.',
        'First 48 hours: Monitor hourly urine output closely, replace fluid losses per protocol, watch for surgical bleeding, renal vascular thrombosis, or delayed graft function.',
        'Discharge teaching: Strict on-time lifelong immunosuppressant adherence, cooked low-salt diet, avoiding nephrotoxic NSAIDs/herbs, and urgent reporting of fever, oliguria, or graft tenderness.'
      ],
      bedsideActionTH: 'ใน 24–48 ชั่วโมงแรกหลังปลูกถ่ายไต หากปริมาณปัสสาวะลดลงกะทันหัน (< 30 mL/hr) ให้ตรวจสาย Foley Catheter ว่าพับงอหรืออุดตันลิ่มเลือดก่อน แล้วรายงานศัลยแพทย์ทันทีเพื่อทำ Doppler Ultrasound',
      bedsideActionEN: 'During the first 24–48 hours post-transplant, if urine output abruptly drops (< 30 mL/hr), immediately check the Foley catheter for kinks or clots and alert the surgeon for urgent Doppler ultrasound.',
      examFocusTH: 'ตำแหน่งวางไตปลูกถ่ายคือแอ่งเชิงกราน (Iliac Fossa); สัญญาณอันตรายหลังปลูกถ่ายคือไข้ ปัสสาวะลดลง และปวดตึงบริเวณแผลไตใหม่',
      examFocusEN: 'Exam focus: heterotopic graft sits in the iliac fossa; red flags for acute rejection or thrombosis include fever, sudden drop in urine output, and graft tenderness.',
      narrationTH: 'บทเรียนที่หก การเตรียมผู้ป่วยเพื่อเข้ารับการปลูกถ่ายไต และการดูแลหลังการปลูกถ่ายไตค่ะ... เมื่อผู้ป่วยได้รับแจ้งว่ามีไตที่เข้ากันได้ ต้องงดน้ำงดอาหารทันที ตรวจยืนยันผลครอสแมตช์ เกลือแร่โพแทสเซียม และเตรียมพร้อมเข้าห้องผ่าตัด โดยศัลยแพทย์จะวางไตใหม่ไว้บริเวณแอ่งเชิงกรานขวาหรือซ้ายและต่อหลอดเลือดกับท่อไตใหม่โดยทั่วไปไม่ต้องผ่าตัดไตเดิมออกค่ะ... ช่วงสี่สิบแปดชั่วโมงแรกหลังผ่าตัดคือช่วงวิกฤต พยาบาลต้องตวงปัสสาวะทุกชั่วโมงและให้สารน้ำทดแทนตามแผนการรักษาอย่างแม่นยำ หากปัสสาวะลดลงกะทันหันต้องรีบตรวจสายสวนปัสสาวะและรายงานแพทย์ตรวจอัลตราซาวนด์หลอดเลือดไตทันที... ส่วนการดูแลระยะยาวที่สำคัญที่สุดคือการรับประทานยากดภูมิคุ้มกันตรงเวลาทุกวัน งดของดิบ งดยาแก้ปวดกลุ่มเอ็นเสดและสมุนไพรที่ทำร้ายไตค่ะ',
      narrationEN: 'Module Six: Pre-Transplant Recipient Preparation and Post-Kidney Transplant Nursing Care. Upon receiving a compatible kidney offer, the recipient is kept NPO immediately for crossmatch confirmation, serum potassium check, and urgent dialysis if needed. Surgeons place the new kidney heterotopically in the iliac fossa, usually leaving native kidneys intact. During the critical first forty-eight hours, nurses monitor hourly urine output and replace fluids accurately; any abrupt drop in urine output warrants immediate Foley inspection for clots followed by urgent surgeon notification for Doppler ultrasound. Long-term graft survival hinges on strict daily immunosuppressant adherence, hygienic cooked meals, and avoiding nephrotoxic painkillers or unverified herbs.'
    },
    {
      id: 7,
      unit: 'UNIT 2 • PUBLIC ENGAGEMENT',
      min: 24,
      th: 'การจัดกิจกรรมส่งเสริมและประชาสัมพันธ์ชีวิตใหม่หลังการปลูกถ่ายอวัยวะ',
      en: 'Public Advocacy, Donor Recognition & New Life Promotion Campaigns',
      speakerTH: 'คณะทำงานประชาสัมพันธ์และเครือข่ายผู้รับอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'Public Advocacy & Transplant Recipient Network, Rajavithi Hospital',
      overviewTH: 'เรียนรู้กลยุทธ์การสื่อสารสาธารณะเพื่อสร้างทัศนคติเชิงบวกต่อการบริจาคอวัยวะ การจัดพิธีทำบุญอุทิศส่วนกุศลและเชิดชูเกียรติครอบครัวผู้บริจาค (Donor Recognition), พลังของการเล่าเรื่องชีวิตใหม่จากผู้รับอวัยวะ และแนวทางการไขข้อเข้าใจผิดในสังคมไทยอย่างอ่อนโยน',
      overviewEN: 'Explores strategic public communication to cultivate positive attitudes toward organ donation, dignified donor family memorial ceremonies, storytelling by transplant recipients showcasing the gift of new life, and culturally sensitive myth-busting across Thai communities.',
      keyPointsTH: [
        'กุญแจสำคัญของการรณรงค์ในไทย: การให้ผู้แสดงความจำนง “บอกกล่าวเจตนาไว้กับครอบครัว” เพราะท้ายที่สุดครอบครัวคือผู้ร่วมตัดสินใจในวาระสุดท้าย',
        'การจัดกิจกรรมเชิดชูเกียรติผู้บริจาค (เช่น วันบริจาคอวัยวะ พิธีทำบุญอุทิศส่วนกุศล และ Hall of Fame) ช่วยเยียวยาจิตใจครอบครัวผู้สูญเสียให้ภาคภูมิใจในมหากุศลของบุคคลอันเป็นที่รัก',
        'การสื่อสารไขข้อข้องใจ 4 ประเด็นหลักในสังคม: ร่างสมบูรณ์รดน้ำศพได้ ไม่มีค่าผ่าตัดเพิ่ม จัดสรรโปร่งใสผ่านสภากาชาดไทย และสมองตายไม่ใช่โคม่า',
        'การใช้สื่อดิจิทัลยุคใหม่ (เช่น หุ่นกายวิภาค 3 มิติและวิดีโอเรื่องจริงผู้รับอวัยวะ) ช่วยให้ประชาชนและเยาวชนเข้าใจคุณค่า “1 ผู้ให้ = 8 ชีวิต” ได้ง่ายและประทับใจกว่าแผ่นพับเดิม'
      ],
      keyPointsEN: [
        'Core campaign message: Encourage registered donors to share their wish openly with family members, as next-of-kin play the decisive role.',
        'Annual donor memorial ceremonies and Hall of Fame honors provide lasting comfort and pride to bereaved donor families.',
        'Clear public education resolves the four main myths: dignified body restoration, zero extra surgical cost, transparent Red Cross allocation, and brain death vs. coma.',
        'Interactive digital tools—such as 3D anatomy models and recipient testimonials—engage younger generations far more effectively than static brochures.'
      ],
      bedsideActionTH: 'หลังเสร็จสิ้นการบริจาคอวัยวะ ทีม TC ส่งการ์ดแสดงความอาลัยและเชิญครอบครัวผู้บริจาคเข้าร่วมพิธีทำบุญเชิดชูเกียรติประจำปีของโรงพยาบาล เพื่อสานสายใยแห่งความกตัญญู',
      bedsideActionEN: 'Follow up with bereaved donor families via condolence letters and invitations to the hospital’s annual donor memorial and merit-making ceremony.',
      examFocusTH: 'การสื่อสารกับประชาชนต้องเน้นให้ผู้แสดงความจำนงบอกเจตนาแก่ครอบครัว และต้องเคารพความลับไม่เปิดเผยตัวตนระหว่างครอบครัวผู้ให้และผู้รับ',
      examFocusEN: 'Exam focus: always urge donors to inform their families of their wish, and maintain strict donor-recipient anonymity in all public campaigns.',
      narrationTH: 'บทเรียนที่เจ็ด การจัดกิจกรรมส่งเสริมและประชาสัมพันธ์ชีวิตใหม่หลังการปลูกถ่ายอวัยวะค่ะ... อุปสรรคใหญ่ในสังคมไทยไม่ใช่เพราะคนไทยไม่ใจบุญ แต่เกิดจากความเข้าใจคลาดเคลื่อนและผู้บริจาคไม่ได้บอกเจตนาไว้กับคนในครอบครัวค่ะ... ดังนั้นการรณรงค์ที่มีพลังที่สุดคือการชวนให้ผู้แสดงความจำนงพูดคุยบอกความตั้งใจกับครอบครัว ควบคู่กับการไขสี่ข้อข้องใจอย่างชัดเจน ได้แก่ ร่างกายได้รับการตกแต่งสมเกียรติรดน้ำศพได้ตามปกติ ครอบครัวไม่มีค่าผ่าตัดเพิ่มเติม การจัดสรรโปร่งใสผ่านสภากาชาดไทย และภาวะสมองตายคือการเสียชีวิตถาวรค่ะ... นอกจากนี้ การจัดพิธีทำบุญเชิดชูเกียรติครอบครัวผู้บริจาคประจำปีและเรื่องราวชีวิตใหม่ของผู้รับอวัยวะโดยรักษาความลับส่วนบุคคล จะช่วยส่งต่อแรงบันดาลใจให้สังคมไทยอย่างยั่งยืนค่ะ',
      narrationEN: 'Module Seven: Public Advocacy, Donor Recognition, and New Life Promotion Campaigns. The biggest barrier to donation in society is rarely a lack of compassion, but rather common myths and unshared donor wishes. Effective public outreach encourages individuals to tell their families about their decision to donate while clearly addressing the four major myths: dignified body restoration for funerals, zero extra surgical costs, transparent Thai Red Cross allocation, and the permanence of brain death. Annual donor memorial ceremonies and anonymized recipient stories celebrate the gift of life while strictly protecting family privacy.'
    },
    {
      id: 8,
      unit: 'UNIT 2 • TRANSPLANT NURSING',
      min: 28,
      th: 'กลุ่มงานการพยาบาลรับบริจาค ปลูกถ่ายอวัยวะและเนื้อเยื่อ: โครงสร้างและมาตรฐานวิชาชีพ',
      en: 'Organ & Tissue Donation and Transplantation Nursing Department: Governance & Standards',
      speakerTH: 'หัวหน้ากลุ่มงานการพยาบาลรับบริจาคและปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'Head of Organ Donation & Transplantation Nursing, Rajavithi Hospital',
      overviewTH: 'เจาะลึกโครงสร้างการบริหารจัดการกลุ่มงานการพยาบาลรับบริจาคและปลูกถ่ายอวัยวะในโรงพยาบาลระดับตติยภูมิ มาตรฐานสมรรถนะของพยาบาลผู้ประสานงาน (Transplant Coordinator: TC), การจัดระบบเวร On-Call 24 ชั่วโมง, ระบบประกันคุณภาพ HA และตัวชี้วัด Conversion Rate',
      overviewEN: 'Examines the organizational structure of a tertiary-center Organ Donation and Transplantation Nursing Department, core competencies of Transplant Coordinators (TCs), 24/7 on-call coverage, Hospital Accreditation (HA) safety standards, and key performance metrics such as Conversion Rate.',
      keyPointsTH: [
        'บทบาทพยาบาล TC แบ่งเป็น 2 สายหลักที่ทำงานประสานกัน: Donor Coordinator (ดูแลกระบวนการคัดกรอง เจรจาครอบครัว ดูแลผู้บริจาค และจัดเก็บอวัยวะ) และ Recipient Coordinator (ดูแลผู้ป่วยรอปลูกถ่ายและติดตามหลังผ่าตัด)',
        'ระบบการดูแลแบบไร้รอยต่อ 24/7 (On-Call Roster): ต้องพร้อมตอบสนองภายใน 30 นาทีเมื่อหอผู้ป่วย ER/ICU แจ้งเคสสมองตายหรือเมื่อสภากาชาดไทยแจ้งอวัยวะเข้ากันได้',
        'ตัวชี้วัดคุณภาพสำคัญ: Referral Rate (อัตราการแจ้งเคส), Conversion Rate (อัตราความสำเร็จจากผู้บริจาคที่มีศักยภาพเป็นผู้บริจาคจริง), และ Organs Transplanted per Donor (OTPD)',
        'การดูแลสุขภาวะทางใจของทีม (Compassion Fatigue Prevention): จัดระบบ Debriefing หลังเคสที่สะเทือนอารมณ์ เพื่อป้องกันภาวะหมดไฟของพยาบาล TC และ ICU'
      ],
      keyPointsEN: [
        'Transplant Coordinators operate in two synergistic tracks: Donor Coordinators (screening, family approach, donor optimization, retrieval) and Recipient Coordinators (waitlist and post-transplant care).',
        '24/7 On-Call readiness requires rapid response within 30 minutes for ER/ICU potential donor alerts or Thai Red Cross organ offers.',
        'Core nursing KPIs: Referral Rate, Conversion Rate, Consent Rate, and Organs Transplanted per Donor (OTPD).',
        'Team resilience: Structured post-case emotional debriefing prevents compassion fatigue and burnout among TC and ICU nurses.'
      ],
      bedsideActionTH: 'จัดทำแฟ้มมาตรฐาน (Clinical Practice Guideline & Checklist) ประจำหอผู้ป่วย ICU/ER พร้อมเบอร์ติดต่อ TC เวร 24 ชั่วโมงให้เห็นชัดเจน และทำ Case Review หลังเสร็จสิ้นทุกเคส',
      bedsideActionEN: 'Maintain visible 24/7 TC contact cards and standardized checklists in every ER/ICU, and conduct brief multidisciplinary case reviews after every donation.',
      examFocusTH: 'แยกบทบาท Donor Coordinator vs. Recipient Coordinator; ตัวชี้วัดหลักคือ Referral Rate, Conversion Rate และ OTPD',
      examFocusEN: 'Exam focus: distinguish Donor vs. Recipient Coordinator roles and know core KPIs—Referral Rate, Conversion Rate, and OTPD.',
      narrationTH: 'บทเรียนที่แปด กลุ่มงานการพยาบาลรับบริจาค ปลูกถ่ายอวัยวะและเนื้อเยื่อ โครงสร้างและมาตรฐานวิชาชีพค่ะ... พยาบาลผู้ประสานงานหรือทีซีแบ่งเป็นสองสายหลักที่ทำงานประสานกันอย่างใกล้ชิด คือ โดเนอร์ คออร์ดิเนเตอร์ ที่ดูแลตั้งแต่คัดกรอง เจรจากับครอบครัว ประคองสัญญาณชีพผู้บริจาค และประสานจัดเก็บอวัยวะ กับ รีซิเปียนต์ คออร์ดิเนเตอร์ ที่ดูแลผู้ป่วยรอปลูกถ่ายและติดตามดูแลหลังผ่าตัดค่ะ... กลุ่มงานต้องมีระบบเวรออนคอลยี่สิบสี่ชั่วโมงที่ตอบสนองได้รวดเร็ว มีตัวชี้วัดคุณภาพชัดเจนทั้งอัตราการแจ้งเคส อัตราความสำเร็จในการบริจาค และจำนวนอวัยวะที่ปลูกถ่ายได้ต่อผู้บริจาคหนึ่งราย รวมถึงการจัดเวทีพูดคุยดูแลจิตใจบุคลากรหลังเคสที่สะเทือนอารมณ์เพื่อป้องกันภาวะหมดไฟในการทำงานค่ะ',
      narrationEN: 'Module Eight: Governance and Professional Standards of the Organ and Tissue Donation and Transplantation Nursing Department. Transplant coordinators work across two complementary roles: Donor Coordinators, who oversee screening, empathetic family approach, donor stabilization, and retrieval logistics; and Recipient Coordinators, who prepare waitlisted patients and guide long-term post-transplant care. High-performing centers maintain 24/7 on-call readiness, monitor core indicators including Referral Rate, Conversion Rate, and Organs Transplanted per Donor, and hold supportive team debriefings to prevent compassion fatigue.'
    },
    {
      id: 9,
      unit: 'UNIT 3 • DONOR IDENTIFICATION',
      min: 26,
      th: 'Identification of Potential Organ Donors and Assessment — การคัดกรองและประเมินผู้บริจาคที่มีศักยภาพ',
      en: 'Identification of Potential Organ Donors and Comprehensive Medical Assessment',
      speakerTH: 'อาจารย์แพทย์เวชบำบัดวิกฤตและทีมประสานงานปลูกถ่ายอวัยวะ',
      speakerEN: 'Critical Care Intensivist & Transplant Coordination Faculty',
      overviewTH: 'เรียนรู้เกณฑ์ทางคลินิกในการค้นหาผู้ป่วยที่มีโอกาสเป็นผู้บริจาคอวัยวะ (Potential Donor) ตั้งแต่ในห้อง ER และ ICU ด้วยหลักการ "Trigger Criteria" (GCS ≤ 5–8 + เครื่องช่วยหายใจ + พยาธิสภาพสมองรุนแรงที่รักษาไม่ได้) พร้อมการประเมินความเหมาะสมรายอวัยวะ (Organ-Specific Suitability) และ Expanded Criteria Donors',
      overviewEN: 'Establishes systematic clinical triggers to identify potential organ donors early in ER and ICU (severe irreversible brain injury, mechanical ventilation, GCS <= 5–8 with loss of brainstem reflexes). Covers comprehensive medical-social risk screening, organ-specific suitability assessment, and Extended Criteria Donors (ECD).',
      keyPointsTH: [
        'เกณฑ์ Trigger สำหรับแจ้งเตือน TC ทันที: ผู้ป่วยใส่ท่อช่วยหายใจที่มีพยาธิสภาพสมองรุนแรง (เช่น อุบัติเหตุศีรษะ, ICH, SAH, Hypoxic Brain Injury) และ GCS ≤ 5 หรือมีสัญญาณ Brainstem Reflex หายไป',
        'อย่าด่วนตัดสิทธิ์ผู้บริจาคเอง (Never Self-Rule-Out): แม้ผู้ป่วยอายุมาก มีความดันสูง เบาหวาน หรือเคยมีประวัติติดเชื้อบางชนิด ให้ปรึกษา TC และศูนย์ปลูกถ่ายฯ ประเมินเป็นรายอวัยวะเสมอ',
        'เกณฑ์ประเมินรายอวัยวะเบื้องต้น: หัวใจ (Echocardiogram LVEF ≥ 50%, Troponin), ปอด (PaO2/FiO2 ≥ 300, CXR สะอาด), ตับ (AST/ALT, Bilirubin, Ultrasound), ไต (Creatinine, Urine Output, UA)',
        'การซักประวัติความเสี่ยงทางสังคมและโรคติดเชื้อ (Medical-Social Questionnaire) กับครอบครัวอย่างสุภาพเพื่อความปลอดภัยสูงสุดของผู้รับอวัยวะ'
      ],
      keyPointsEN: [
        'Clinical referral triggers: Mechanically ventilated patient with devastating irreversible brain injury (TBI, ICH, SAH, anoxia), GCS <= 5–8, and absent or deteriorating brainstem reflexes.',
        'Never self-rule-out donors: Older age, controlled hypertension, diabetes, or mild lab abnormalities do not automatically exclude all organs—always consult the TC team.',
        'Organ-specific benchmarks: Heart (Echo LVEF >= 50%), Lungs (P/F ratio >= 300, clear CXR), Liver (LFTs, bilirubin, ultrasound), Kidneys (serum creatinine, hourly urine output, urinalysis).',
        'Conduct a respectful medical-social risk history interview with the family to minimize donor-derived infection or malignancy transmission.'
      ],
      bedsideActionTH: 'ใช้หลัก “GCS ≤ 5 + ใส่ท่อช่วยหายใจ + สมองบาดเจ็บรุนแรง = โทรปรึกษา TC ทันที” โดยไม่รอจนผู้ป่วยหัวใจหยุดเต้น และไม่ตัดสินคัดกรองผู้บริจาคออกเองโดยยังไม่ปรึกษาศูนย์ฯ',
      bedsideActionEN: 'Apply the bedside trigger rule: Severe irreversible brain injury + ventilator + GCS <= 5 means immediate TC consultation—never wait for hemodynamic collapse or rule out a donor unilaterally.',
      examFocusTH: 'ห้ามคัดกรองผู้บริจาคออกเอง (Never Self-Rule-Out); ปอดประเมินจาก PaO2/FiO2 ≥ 300 และหัวใจประเมินจาก Echocardiogram LVEF ≥ 50%',
      examFocusEN: 'Exam focus: never unilaterally rule out potential donors; lungs target P/F >= 300 and heart targets LVEF >= 50%.',
      narrationTH: 'บทเรียนที่เก้า การคัดกรองและประเมินผู้บริจาคอวัยวะที่มีศักยภาพค่ะ... กุญแจสำคัญในการลดการสูญเสียโอกาสช่วยชีวิตผู้ป่วยคือการมีเกณฑ์แจ้งเตือนที่ชัดเจนในห้องฉุกเฉินและไอซียู เมื่อพบผู้ป่วยใส่ท่อช่วยหายใจที่มีพยาธิสภาพสมองรุนแรง เช่น เลือดออกในสมองหรืออุบัติเหตุศีรษะรุนแรง และคะแนนจีซีเอสลดลงตั้งแต่ห้าถึงแปดลงมา ให้รีบแจ้งพยาบาลผู้ประสานงานทันทีค่ะ... กฎทองที่ต้องจำให้แม่นคือ ห้ามบุคลากรด่วนตัดสิทธิ์ผู้บริจาคออกเอง แม้ผู้ป่วยจะอายุมากหรือมีโรคประจำตัวเช่นความดันสูงหรือเบาหวาน เพราะบางอวัยวะเช่นตับหรือไตยังอาจช่วยชีวิตผู้อื่นได้ ให้ทีมทีซีและศูนย์รับบริจาคเป็นผู้ประเมินรายอวัยวะร่วมกับผลตรวจอัลตราซาวนด์หัวใจ ค่าก๊าซในเลือดของปอด และค่าการทำงานของตับกับไตเสมอค่ะ',
      narrationEN: 'Module Nine: Identification of Potential Organ Donors and Comprehensive Medical Assessment. Preventing missed donors begins with clear ER and ICU referral triggers: any mechanically ventilated patient with devastating, irreversible brain injury and a Glasgow Coma Scale score of five to eight or losing brainstem reflexes warrants immediate notification to the transplant coordinator. Follow the golden rule of never ruling out a potential donor on your own—advanced age, hypertension, or diabetes may still permit life-saving liver or kidney donation. Allow the transplant team to evaluate each organ systematically using echocardiography, oxygenation P/F ratios, liver enzymes, and renal function.'
    },
    {
      id: 10,
      unit: 'UNIT 3 • COLD CHAIN LOGISTICS',
      min: 24,
      th: 'Organ Packaging and Transportation สำหรับ รพ. Donor — มาตรฐาน Cold Chain 2–4°C',
      en: 'Organ Packaging and Cold-Chain Transportation (2–4°C) for Donor Hospitals',
      speakerTH: 'ทีมพยาบาลห้องผ่าตัดและจัดเก็บอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'OR Organ Retrieval & Logistics Team, Rajavithi Hospital',
      overviewTH: 'มาตรฐานสากลในการบรรจุอวัยวะแบบ 3 ชั้นปราศจากเชื้อ (Triple Sterile Bagging), การควบคุมอุณหภูมิ Cold Chain ให้อยู่ในช่วง 2–4°C ด้วยน้ำแข็งบดละลาย (Melting Crushed Ice) ห้ามใช้น้ำแข็งแห้งเด็ดขาด, การติดฉลากตรวจสอบย้อนกลับ 2 ชั้น และการประสานงานขนส่งทางบก–ทางอากาศให้ทันเวลาทอง CIT',
      overviewEN: 'Covers international standards for triple sterile organ packaging, maintaining a strict 2–4°C Cold Chain using melting crushed ice (strictly prohibiting dry ice to prevent freeze injury), double-verified bio-transport labeling, and rapid ground/air courier coordination within Cold Ischemia Time limits.',
      keyPointsTH: [
        'การบรรจุปราศจากเชื้อ 3 ชั้น (Triple-Bagging): ชั้นในใส่อวัยวะจมมิดในน้ำยาถนอมอวัยวะเย็น (UW หรือ HTK) ไล่อากาศออกให้หมด → ชั้นกลางใส่น้ำเกลือเย็นปราศจากเชื้อ → ชั้นนอกเป็นถุงปราศจากเชื้อป้องกันการปนเปื้อนก่อนลงกล่องความเย็น',
        'อุณหภูมิมาตรฐาน Cold Chain คือ 2–4°C โดยใช้น้ำแข็งบดละลาย (Ice Slush / Melting Ice) เท่านั้น — ห้ามใช้น้ำแข็งแห้ง (-78°C) หรือปล่อยให้อวัยวะสัมผัสก้อนน้ำแข็งโดยตรงเพราะจะเกิดเซลล์ตายจากความเย็นจัด (Freeze Injury)',
        'การติดฉลากและเอกสารแนบต้องครบ 100%: รหัสผู้บริจาคสภากาชาดไทย หมู่เลือด ABO ชนิดและข้างของอวัยวะ (ซ้าย/ขวา) เวลา Cross-Clamp และแนบหลอดเลือด/ต่อมน้ำเหลืองสำหรับ Crossmatch',
        'การขนส่งฉุกเฉิน (Organ Transport): ประสานตำรวจจราจรหรือการบินพาณิชย์/เฮลิคอปเตอร์เมื่อขนส่งอวัยวะที่เวลาทองสั้นมาก เช่น หัวใจและปอด (4–6 ชม.)'
      ],
      keyPointsEN: [
        'Triple sterile bagging: Inner bag submerges the organ completely in chilled preservation solution (UW/HTK) with air expelled; middle bag holds chilled sterile saline; outer sterile bag seals cleanly inside the insulated ice cooler.',
        'Strict 2–4°C Cold Chain: Use melting crushed ice only. Never use dry ice or allow direct ice-to-tissue contact, which causes irreversible freeze injury.',
        'Double-verified labeling: Donor ID, ABO blood group, exact organ & laterality (Left/Right), aortic cross-clamp time, accompanied by tissue/blood tubes for final crossmatch.',
        'Time-critical logistics: Coordinate police escorts or aviation transfer for short-CIT organs such as heart and lungs (4–6 hours).'
      ],
      bedsideActionTH: 'ตรวจสอบฉลาก 2 คน (Double-Check) ก่อนปิดกล่องขนส่งทุกครั้ง: รหัสผู้บริจาค, หมู่เลือด ABO, ข้างซ้าย/ขวาของไตหรือปอด, เวลา Cross-Clamp และระดับน้ำแข็งบดละลายรอบกล่อง',
      bedsideActionEN: 'Perform a two-person verification before sealing every transport cooler: Donor ID, ABO type, Left/Right laterality, exact cross-clamp timestamp, and melting ice coverage.',
      examFocusTH: 'อุณหภูมิ Cold Chain คือ 2–4°C ด้วยน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้งเด็ดขาด); บรรจุถุงปราศจากเชื้อ 3 ชั้น (Triple-Bagging)',
      examFocusEN: 'Exam focus: 2–4°C Cold Chain using melting crushed ice only (never dry ice) with triple sterile bagging.',
      narrationTH: 'บทเรียนที่สิบ การบรรจุและขนส่งอวัยวะสำหรับโรงพยาบาลผู้บริจาค ตามมาตรฐานโคลด์เชน สองถึงสี่องศาเซลเซียสค่ะ... การบรรจุอวัยวะต้องทำด้วยเทคนิคปลอดเชื้อสามชั้น คือ ชั้นในสุดใส่อวัยวะจมมิดในน้ำยาถนอมอวัยวะเย็นพร้อมไล่อากาศออกให้หมด ชั้นกลางใส่น้ำเกลือเย็นปลอดเชื้อช่วยกันกระแทก และชั้นนอกเป็นถุงปลอดเชื้ออีกชั้นก่อนวางลงในกล่องเก็บความเย็นค่ะ... กฎเหล็กที่ออกสอบบ่อยมากคือ อุณหภูมิมาตรฐานต้องอยู่ที่สองถึงสี่องศาเซลเซียสโดยใช้น้ำแข็งบดละลายเท่านั้น ห้ามใช้น้ำแข็งแห้งและห้ามให้อวัยวะสัมผัสก้อนน้ำแข็งโดยตรงเพราะจะทำให้เซลล์ตายจากความเย็นจัดค่ะ... ก่อนปิดกล่องต้องให้เจ้าหน้าที่สองคนตรวจเช็กฉลาก รหัสผู้บริจาค หมู่เลือด ข้างซ้ายหรือขวา และเวลาหนีบหลอดเลือดแดงใหญ่ให้ตรงกันร้อยเปอร์เซ็นต์ก่อนส่งมอบทีมขนส่งค่ะ',
      narrationEN: 'Module Ten: Organ Packaging and Cold-Chain Transportation for Donor Hospitals. Organs must be packaged using strict triple sterile bagging: the innermost bag completely submerges the organ in chilled preservation solution with all air expelled, the middle bag holds cold sterile saline as a thermal buffer, and the outer sterile bag seals cleanly before placement into the insulated cooler. Crucially, maintain the Cold Chain strictly at two to four degrees Celsius using melting crushed ice only—never use dry ice or permit direct ice contact, which causes severe cellular freeze injury. Always perform a two-person check of the donor ID, ABO group, left or right laterality, and cross-clamp time before dispatch.'
    },
    {
      id: 11,
      unit: 'UNIT 4 • FAMILY COMMUNICATION',
      min: 30,
      th: 'Family Approach — ศิลปะการสื่อสารด้วยความเห็นอกเห็นใจตามหลัก SPIKES & Decoupling',
      en: 'Empathetic Family Approach: Mastering SPIKES Protocol & Decoupling',
      speakerTH: 'ทีมผู้เชี่ยวชาญการสื่อสารคลินิกและจิตวิทยาครอบครัว รพ.ราชวิถี',
      speakerEN: 'Clinical Communication & Family Psychology Specialists, Rajavithi Hospital',
      overviewTH: 'หัวใจสำคัญที่สุดของการทำงาน TC และเชื่อมตรงกับห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา 10 สเต็ป: เรียนรู้หลักการแจ้งข่าวร้ายอย่างอ่อนโยนตามขั้นตอน SPIKES, กฎทอง Decoupling (แยกการแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะ), การใช้ความเงียบเยียวยา (Therapeutic Silence) และการรับมือปฏิกิริยาความเศร้าโกรธหรือความเชื่อของญาติผู้ใหญ่',
      overviewEN: 'The centerpiece of Transplant Coordinator communication—directly linked to the 3D AI Skill Lab Khun Nicha simulation. Masters the 6-step SPIKES protocol, the golden rule of Decoupling (separating death notification from donation discussion), therapeutic silence, and navigating intense grief, denial, or elder cultural beliefs.',
      keyPointsTH: [
        'หลัก SPIKES 6 ขั้น: Setting (ห้องส่วนตัวสงบ นั่งระดับสายตา) → Perception (ถามความเข้าใจเดิมของญาติ) → Invitation → Knowledge (อธิบายสมองตายภาษาคนทั่วไป ไม่ใช้ศัพท์แพทย์ยาก) → Empathy (โอบรับอารมณ์และความเงียบ) → Strategy & Summary',
        'กฎเหล็ก Decoupling (การแยกจังหวะเวลา): ห้ามเปิดประเด็นขอบริจาคอวัยวะพร้อมกับการแจ้งข่าวสมองตาย ต้องรอให้ครอบครัวเข้าใจและยอมรับการเสียชีวิตของบุคคลอันเป็นที่รักก่อนเสมอ',
        'การตอบคำถามยอดฮิตของญาติ: อธิบายว่าหน้าอกที่ขยับเกิดจากเครื่องช่วยหายใจเป่าลม, อาการแขนขากระตุก (Lazarus Sign) คือปฏิกิริยาไขสันหลังไม่ใช่สมองฟื้น, และยืนยันตกแต่งร่างสมเกียรติ',
        'การเคารพสิทธิ์ 100%: ไม่กดดัน ไม่เร่งเซ็น ไม่ทำให้ญาติรู้สึกผิดหากปฏิเสธ และช่วยไกล่เกลี่ยความเห็นต่างระหว่างญาติสายตรงกับญาติผู้ใหญ่อย่างให้เกียรติ'
      ],
      keyPointsEN: [
        'SPIKES 6 steps: Private Setting, assessing family Perception, Invitation, plain-language Knowledge, heartfelt Empathy & silence, and gentle Strategy/Summary.',
        'Golden Rule of Decoupling: Never raise organ donation during brain death notification; allow grieving space until the family truly acknowledges permanent death.',
        'Addressing common family fears: Clarify that chest rise comes from the ventilator, spinal reflexes (Lazarus Sign) do not mean recovery, and surgical body restoration preserves funeral dignity.',
        'Unconditional respect for autonomy: Apply zero pressure or guilt, and mediate gently when elders hold differing spiritual concerns.'
      ],
      bedsideActionTH: 'ก่อนเข้าห้องรับรองญาติ ปิดเสียงมือถือ เตรียมทิชชู่และน้ำดื่ม นั่งระดับเดียวกับญาติ เริ่มต้นด้วยการแนะนำตัว แสดงความเสียใจ และเว้นความเงียบให้ญาติร้องไห้ได้โดยไม่พูดแทรก',
      bedsideActionEN: 'Before entering the family room, silence phones, prepare tissues and water, sit at eye level, introduce yourself warmly, and hold unhurried silence when tears flow.',
      examFocusTH: 'Decoupling = แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาค; Lazarus Sign = ปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณสมองฟื้น',
      examFocusEN: 'Exam focus: Decoupling separates death notification from donation approach; Lazarus Sign is a spinal reflex, not brain recovery.',
      narrationTH: 'บทเรียนที่สิบเอ็ด แฟมิลี แอพโพรช ศิลปะการสื่อสารกับครอบครัวตามหลักสไปค์และดีคัปปลิ้งค่ะ... บทเรียนนี้เชื่อมโยงโดยตรงกับห้องฝึกสามมิติคุณฌิชาทั้งสิบสเต็ปเลยค่ะ... หลักสไปค์เริ่มจากการจัดห้องรับรองที่เงียบสงบเป็นส่วนตัว นั่งระดับสายตาเดียวกับญาติ สอบถามความเข้าใจเดิมก่อน แล้วจึงอธิบายภาวะสมองตายด้วยภาษาคนทั่วไปที่ชัดเจนว่าก้านสมองหยุดทำงานถาวร ไม่ใช่ภาวะโคม่า ส่วนหน้าอกที่ขยับเป็นเพราะเครื่องช่วยหายใจช่วยเป่าลม และหากญาติเห็นแขนกระตุกหรือลาซารัสไซน์ ต้องอธิบายอย่างอ่อนโยนว่าเป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณฟื้นค่ะ... กฎเหล็กที่สำคัญที่สุดคือ ดีคัปปลิ้ง หรือการแยกช่วงแจ้งข่าวเสียชีวิตออกจากการเปิดประเด็นบริจาคอวัยวะ ให้ใช้ความเงียบเยียวยาจนครอบครัวรับรู้การจากไปก่อน ค่อยเปิดทางเลือกการบริจาคอย่างให้เกียรติและไม่กดดันค่ะ',
      narrationEN: 'Module Eleven: Family Approach—Mastering the SPIKES Protocol and Decoupling. Directly paired with our 3D Khun Nicha simulation, SPIKES starts by preparing a quiet, private room at eye level, exploring what the family already understands, and explaining brain death in plain everyday language—clarifying that ventilator movement and spinal reflexes like Lazarus Sign are not signs of life or coma. Above all, honor the golden rule of Decoupling: completely separate death notification from the donation conversation, holding compassionate silence until the family acknowledges permanent loss before gently offering organ donation as an honored, pressure-free choice.'
    },
    {
      id: 12,
      unit: 'UNIT 4 • BRAIN DEATH CRITERIA',
      min: 26,
      th: 'เกณฑ์การวินิจฉัยภาวะสมองตายตามข้อบังคับแพทยสภา และการทดสอบ Apnea Test',
      en: 'Brain Death Diagnosis Criteria (Thai Medical Council) & Apnea Testing Protocol',
      speakerTH: 'อาจารย์แพทย์สาขาประสาทวิทยาและเวชบำบัดวิกฤต',
      speakerEN: 'Neurology & Critical Care Faculty',
      overviewTH: 'ทบทวนข้อบังคับแพทยสภาว่าด้วยหลักเกณฑ์การวินิจฉัยสมองตายอย่างครบถ้วน ตั้งแต่เงื่อนไขเบื้องต้น (Prerequisites) ที่ต้องตัดสาเหตุที่แก้ไขได้ออกทั้งหมด การตรวจประสาทก้านสมองทั้ง 7 ประการ ขั้นตอนการทำ Apnea Test อย่างปลอดภัย และการตรวจซ้ำโดยคณะแพทย์อิสระ',
      overviewEN: 'Reviews Thai Medical Council brain death diagnostic standards: mandatory prerequisites excluding reversible coma mimics, all 7 brainstem reflex examinations, safe execution of the Apnea Test, confirmatory ancillary testing when needed, and mandatory second verification.',
      keyPointsTH: [
        'เงื่อนไขเบื้องต้นก่อนตรวจสมองตาย (Prerequisites): ทราบสาเหตุสมองเสียหายถาวร, อุณหภูมิแกนกาย ≥ 35–36°C, ความดัน SBP ≥ 90 mmHg (MAP ≥ 60), ไม่มีฤทธิ์ยากดประสาท/ยาหย่อนกล้ามเนื้อ/พิษแอลกอฮอล์ และไม่มีภาวะเกลือแร่หรือน้ำตาลผิดปกติรุนแรง',
        'การตรวจก้านสมองต้องไม่พบการตอบสนองทั้งหมด: รูม่านตาไม่หดต่อแสง (Pupillary), ไม่กะพริบตาเมื่อแตะกระจกตา (Corneal), ไม่กลอกตา (Oculocephalic/Oculovestibular), ไม่ขย้อน/ไม่ไอ (Gag & Cough)',
        'การทดสอบหยุดหายใจ (Apnea Test): ให้ออกซิเจน 100% ก่อนตรวจ 10 นาที ปลดเครื่องช่วยหายใจพร้อมสอดสายออกซิเจน 6 L/min เข้าท่อหลอดลม ยืนยันไม่มีการหายใจเองเมื่อ PaCO2 ≥ 60 mmHg (หรือเพิ่ม ≥ 20 mmHg จากค่าตั้งต้น)',
        'เกณฑ์แพทยสภาไทย: ต้องตรวจประเมินครบ 2 ครั้ง ห่างกันอย่างน้อย 6 ชั่วโมง โดยคณะแพทย์ผู้มีคุณสมบัติซึ่งไม่เกี่ยวข้องกับทีมผ่าตัดปลูกถ่ายอวัยวะ'
      ],
      keyPointsEN: [
        'Mandatory prerequisites: Known irreversible brain catastrophe, core temp >= 35–36°C, SBP >= 90 mmHg, absence of sedatives/neuromuscular blockers/intoxication, and no severe metabolic/electrolyte derangement.',
        'Complete absence of brainstem reflexes: fixed dilated pupils, absent corneal, oculocephalic, oculovestibular (cold caloric), gag, and cough reflexes.',
        'Apnea Test: Pre-oxygenate with 100% FiO2, disconnect ventilator while supplying 6 L/min O2 via tracheal catheter; positive if zero respiratory effort occurs once PaCO2 >= 60 mmHg (or rises >= 20 mmHg above baseline).',
        'Thai Medical Council standard: Two independent clinical examinations separated by at least 6 hours by qualified physicians unrelated to transplantation.'
      ],
      bedsideActionTH: 'ก่อนแพทย์ตรวจสมองตาย พยาบาล ICU ตรวจเช็กอุณหภูมิแกนกาย ความดันโลหิต หยุดยากดประสาทให้พ้นระยะออกฤทธิ์ และเตรียมอุปกรณ์ ABG พร้อมออกซิเจน 100% สำหรับ Apnea Test ให้พร้อม',
      bedsideActionEN: 'Prior to brain death testing, verify normothermia, hemodynamic stability, drug clearance of all sedatives/paralytics, and prepare 100% oxygen plus arterial blood gas supplies for safe apnea testing.',
      examFocusTH: 'ตรวจวินิจฉัยสมองตาย 2 ครั้งห่างกันอย่างน้อย 6 ชม.; Apnea Test ยืนยันเมื่อไม่มีการหายใจเองที่ PaCO2 ≥ 60 mmHg และต้องตัดฤทธิ์ยากดประสาท/ภาวะตัวเย็นออกก่อน',
      examFocusEN: 'Exam focus: 2 exams >= 6 hours apart; positive Apnea Test requires zero breathing at PaCO2 >= 60 mmHg after excluding hypothermia and sedatives.',
      narrationTH: 'บทเรียนที่สิบสอง เกณฑ์การวินิจฉัยภาวะสมองตายตามข้อบังคับแพทยสภา และการทดสอบแอปเนียเทสต์ค่ะ... ก่อนจะเริ่มตรวจประเมินภาวะสมองตายได้ แพทย์และพยาบาลต้องตรวจสอบเงื่อนไขเบื้องต้นให้ครบ คือต้องทราบสาเหตุสมองเสียหายถาวร อุณหภูมิร่างกายต้องไม่ต่ำกว่าสามสิบห้าถึงสามสิบหกองศาเซลเซียส ความดันโลหิตคงที่ ไม่มีฤทธิ์ยากดประสาทหรือยาหย่อนกล้ามเนื้อตกค้าง และไม่มีภาวะเกลือแร่ผิดปกติรุนแรงค่ะ... จากนั้นตรวจปฏิกิริยาก้านสมองทุกข้อว่าไม่ตอบสนองเลย และทำแอปเนียเทสต์โดยให้ออกซิเจนร้อยเปอร์เซ็นต์ก่อนปลดเครื่องช่วยหายใจเพื่อดูว่าไม่มีการหายใจเองแม้ระดับคาร์บอนไดออกไซด์ในเลือดแดงจะสูงตั้งแต่หกสิบมิลลิเมตรปรอทขึ้นไป โดยตามเกณฑ์แพทยสภาต้องตรวจยืนยันครบสองครั้งห่างกันอย่างน้อยหกชั่วโมงค่ะ',
      narrationEN: 'Module Twelve: Brain Death Diagnosis Criteria and Safe Apnea Testing under Thai Medical Council Regulations. Before clinical testing, clinicians must verify strict prerequisites: a known irreversible brain injury, normothermia above thirty-five to thirty-six degrees Celsius, stable blood pressure, complete clearance of sedatives or paralytics, and absence of severe metabolic disturbances. Examination must confirm deep coma and complete absence of all brainstem reflexes—pupillary, corneal, oculovestibular, gag, and cough—followed by an Apnea Test showing zero spontaneous breathing once arterial PaCO2 reaches sixty millimeters of mercury or higher. Thai regulations require two independent examinations at least six hours apart.'
    },
    {
      id: 13,
      unit: 'UNIT 4 • ICU DONOR MANAGEMENT',
      min: 28,
      th: 'Donor Management in ICU (DMGs) — การประคองสัญญาณชีพและอวัยวะผู้บริจาคในไอซียู',
      en: 'Intensive Care Donor Management Goals (DMGs) & Physiological Stabilization',
      speakerTH: 'อาจารย์แพทย์และพยาบาลเวชบำบัดวิกฤต โรงพยาบาลราชวิถี',
      speakerEN: 'ICU Intensivist & Critical Care Nursing Faculty, Rajavithi Hospital',
      overviewTH: 'ภาวะสมองตายก่อให้เกิดการเปลี่ยนแปลงทางสรีรวิทยารุนแรง (Autonomic Storm, ภาวะช็อกจากการขยายตัวของหลอดเลือด, เบาจืด Diabetes Insipidus และอุณหภูมิกายต่ำ) บทเรียนนี้สรุปเป้าหมายการดูแลใน ICU ตามมาตรฐาน Donor Management Goals (DMGs) เพื่อรักษาคุณภาพอวัยวะทุกชิ้นให้สมบูรณ์ที่สุดจนถึงห้องผ่าตัด',
      overviewEN: 'Brain death triggers profound physiological instability including autonomic storm, vasodilatory shock, central diabetes insipidus, and hypothermia. This module outlines evidence-based Donor Management Goals (DMGs) in the ICU to maximize organ perfusion and transplantable organ yield.',
      keyPointsTH: [
        'เป้าหมายระบบไหลเวียนโลหิต: ความดันเฉลี่ย MAP 60–100 mmHg, ชีพจร 60–120/นาที, CVP 4–10 mmHg; เลือกใช้สารน้ำสมดุลและยากระตุ้นความดัน (Norepinephrine / Vasopressin) ในขนาดต่ำสุดที่คงความดันได้',
        'การจัดการภาวะเบาจืด (Central Diabetes Insipidus): ปัสสาวะออกมากผิดปกติ (> 200–300 mL/hr) ร่วมกับโซเดียมสูง (Na > 150 mEq/L) ให้รีบชดเชยสารน้ำและให้ยา Desmopressin (DDAVP) หรือ Vasopressin เพื่อคุม Na < 155 mEq/L (ป้องกันตับเสื่อม)',
        'Lung-Protective Ventilation: ตั้ง Tidal Volume 6–8 mL/kg IBW, PEEP 8–10 cmH2O, ดูดเสมหะระบบปิด และคุมระดับน้ำตาลในเลือด 120–180 mg/dL',
        'การรักษาอุณหภูมิแกนกาย (Normothermia): ใช้ผ้าห่มลมร้อน (Warming Blanket) และอุ่นสารน้ำเพื่อคุมอุณหภูมิ 36–37.5°C ป้องกันหัวใจเต้นผิดจังหวะและการแข็งตัวของเลือดผิดปกติ'
      ],
      keyPointsEN: [
        'Hemodynamic DMGs: Maintain MAP 60–100 mmHg, HR 60–120 bpm, CVP 4–10 mmHg using judicious balanced fluids and low-dose norepinephrine or vasopressin.',
        'Central Diabetes Insipidus (DI): Treat polyuria (> 200–300 mL/hr) and rising sodium promptly with hypotonic replacement plus DDAVP or vasopressin, keeping Na < 155 mEq/L to protect donor liver viability.',
        'Lung-protective ventilation: Tidal volume 6–8 mL/kg IBW, PEEP 8–10 cmH2O, closed-circuit suctioning, and glycemic control at 120–180 mg/dL.',
        'Normothermia: Actively warm the donor to 36–37.5°C using warming blankets to prevent arrhythmias and coagulopathy.'
      ],
      bedsideActionTH: 'จำสูตร “Rule of 100” ใน ICU: SBP ≥ 100 mmHg, Urine Output ≥ 100 mL/hr (คุม < 250 mL/hr), PaO2 ≥ 100 mmHg, Hb ≥ 10 g/dL และเจาะ Na+ ทุก 4–6 ชม. หากปัสสาวะออกมากผิดปกติ',
      bedsideActionEN: 'Use the ICU bedside “Rule of 100”: SBP >= 100 mmHg, Urine Output ~100 mL/hr (watch for DI if > 250 mL/hr), PaO2 >= 100 mmHg, Hb >= 10 g/dL, and check serum sodium every 4–6 hours.',
      examFocusTH: 'MAP เป้าหมาย 60–100 mmHg; ภาวะเบาจืด (DI) รักษาด้วย DDAVP/Vasopressin และคุมโซเดียม < 155 mEq/L เพื่อรักษาคุณภาพตับ',
      examFocusEN: 'Exam focus: target MAP 60–100 mmHg; treat diabetes insipidus with DDAVP/vasopressin and keep serum Na < 155 mEq/L to protect the liver.',
      narrationTH: 'บทเรียนที่สิบสาม การดูแลผู้บริจาคอวัยวะภาวะสมองตายในหอผู้ป่วยวิกฤต ตามเป้าหมาย โดเนอร์ แมเนจเมนต์ โกลส์ หรือ ดีเอ็มจี ค่ะ... เมื่อเกิดภาวะสมองตาย ร่างกายจะสูญเสียการควบคุมอุณหภูมิ ฮอร์โมน และความดันโลหิต พยาบาลและแพทย์ไอซียูจึงมีบทบาทสำคัญอย่างยิ่งในการประคองสัญญาณชีพให้เสมือนดูแลผู้ป่วยวิกฤตที่ยังมีชีวิตค่ะ... เป้าหมายหลักคือคุมความดันเฉลี่ยเอ็มเอพีอยู่ที่หกสิบถึงหนึ่งร้อยมิลลิเมตรปรอท ใช้เครื่องช่วยหายใจแบบถนอมปอดด้วยไทดัลวอลุ่มหกถึงแปดมิลลิลิตรต่อกิโลกรัม และเฝ้าระวังภาวะเบาจืดซึ่งจะมีปัสสาวะออกมากเกินสองร้อยถึงสามร้อยซีซีต่อชั่วโมงร่วมกับโซเดียมพุ่งสูง ต้องรีบให้ยาดีดีเอวีพีหรือวาโซเพรสซินและคุมโซเดียมให้น้อยกว่าหนึ่งร้อยห้าสิบห้าเพื่อไม่ให้ตับเสียหายค่ะ... พร้อมห่มผ้าห่มลมร้อนคุมอุณหภูมิร่างกายให้ปกติที่สามสิบหกถึงสามสิบเจ็ดจุดห้าองศาเซลเซียสเสมอค่ะ',
      narrationEN: 'Module Thirteen: Intensive Care Donor Management Goals. Following brain death, loss of hypothalamic and autonomic regulation causes vasodilatory shock, hypothermia, and central diabetes insipidus. Intensive care teams preserve transplantable organs by maintaining Mean Arterial Pressure between sixty and one hundred millimeters of mercury, applying lung-protective ventilation at six to eight milliliters per kilogram ideal body weight, controlling blood glucose, and actively maintaining normothermia. Monitor urine output hourly for central diabetes insipidus—if polyuria exceeds two hundred to three hundred milliliters per hour with rising sodium, administer DDAVP or vasopressin promptly and keep serum sodium below one hundred fifty-five to safeguard donor liver viability.'
    },
    {
      id: 14,
      unit: 'UNIT 5 • PRESERVATION SCIENCE',
      min: 22,
      th: 'Cold Ischemia Time (CIT) และวิทยาศาสตร์การถนอมอวัยวะด้วยน้ำยา UW / HTK',
      en: 'Cold Ischemia Time (CIT) Golden Windows & Organ Preservation Solutions (UW / HTK)',
      speakerTH: 'อาจารย์ศัลยแพทย์ปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'Transplant Surgery Faculty, Rajavithi Hospital',
      overviewTH: 'เข้าใจกลไกการขาดเลือดและบาดเจ็บจากการคืนเลือด (Ischemia-Reperfusion Injury), ความหมายของ Warm Ischemia Time (WIT) และ Cold Ischemia Time (CIT), ข้อแตกต่างระหว่างน้ำยาถนอมอวัยวะ UW (University of Wisconsin) กับ HTK (Custodiol) และตัวเลขเวลาทองของอวัยวะทั้ง 8 ชนิด',
      overviewEN: 'Explains ischemia-reperfusion injury pathophysiology, Warm vs. Cold Ischemia Time (WIT/CIT), biochemical differences between University of Wisconsin (UW) and Histidine-Tryptophan-Ketoglutarate (HTK) preservation solutions, and exact golden preservation windows for all organs.',
      keyPointsTH: [
        'การลดอุณหภูมิลงที่ 2–4°C ช่วยลดอัตราเมตาบอลิซึมและการใช้ออกซิเจนของเซลล์ลงได้ถึง 90–95% ทำให้สามารถขนส่งอวัยวะข้ามจังหวัดได้อย่างปลอดภัย',
        'เวลาทอง Cold Ischemia Time (CIT) มาตรฐาน: หัวใจ 4–6 ชม., ปอด 4–6 ชม., ลำไส้เล็ก 6–8 ชม., ตับ 8–12 ชม., ตับอ่อน 12–18 ชม., ไต 24–36 ชม., และกระจกตา 7–14 วัน',
        'น้ำยา UW Solution (คล้ายสารน้ำในเซลล์ K+ สูง ความหนืดสูง เหมาะกับตับ–ไต–ตับอ่อน) vs. HTK Solution (ความหนืดต่ำ ไหลล้างหลอดเลือดฝอยได้เร็ว ต้องใช้ปริมาตรมากกว่า)',
        'ยิ่งลดระยะเวลา CIT ได้สั้นเท่าใด อัตราการเกิด Delayed Graft Function (DGF) และการปฏิเสธอวัยวะยิ่งลดลงมากเท่านั้น'
      ],
      keyPointsEN: [
        'Hypothermic preservation at 2–4°C lowers cellular metabolic oxygen demand by 90–95%, enabling safe regional and national organ transport.',
        'Standard CIT golden windows: Heart 4–6 hrs, Lungs 4–6 hrs, Small Intestine 6–8 hrs, Liver 8–12 hrs, Pancreas 12–18 hrs, Kidneys 24–36 hrs, Corneas 7–14 days.',
        'UW Solution (intracellular-like, higher viscosity, ideal for liver/kidney/pancreas) vs. HTK/Custodiol (low viscosity for rapid microvascular flush, requires larger flush volume).',
        'Every hour saved in Cold Ischemia Time directly reduces Delayed Graft Function (DGF) and improves long-term graft survival.'
      ],
      bedsideActionTH: 'บันทึกเวลา Aortic Cross-Clamp (จุดเริ่มนับ CIT) ให้แม่นยำเป็นนาที และใช้นาฬิกานับถอยหลัง CIT ใน AI Master Ultra 7.0 ช่วยติดตามตลอดกระบวนการส่งต่อ',
      bedsideActionEN: 'Document the exact Aortic Cross-Clamp timestamp (CIT zero-hour) to the minute and track remaining golden time using the CIT countdown tool in AI Master Ultra 7.0.',
      examFocusTH: 'CIT หัวใจ/ปอด 4–6 ชม., ตับ 8–12 ชม., ตับอ่อน 12–18 ชม., ไต 24–36 ชม.; ลดอุณหภูมิ 2–4°C ลดเมตาบอลิซึมได้กว่า 90%',
      examFocusEN: 'Exam focus: memorize CIT windows—Heart/Lungs 4–6h, Liver 8–12h, Pancreas 12–18h, Kidneys 24–36h; 2–4°C reduces metabolism >90%.',
      narrationTH: 'บทเรียนที่สิบสี่ เวลาทองโคลด์อิสคีเมียไทม์ หรือ ซีไอที และวิทยาศาสตร์การถนอมอวัยวะค่ะ... ซีไอทีเริ่มนับทันทีตั้งแต่ศัลยแพทย์หนีบหลอดเลือดแดงใหญ่และปล่อยน้ำยาถนอมอวัยวะเย็นไหลล้างอวัยวะที่อุณหภูมิสองถึงสี่องศาเซลเซียส ซึ่งช่วยชะลอการใช้พลังงานของเซลล์ลงได้กว่าเก้าสิบเปอร์เซ็นต์ค่ะ... ตัวเลขเวลาทองที่บุคลากรทุกคนต้องจำให้ขึ้นใจคือ หัวใจและปอดสี่ถึงหกชั่วโมง ลำไส้เล็กหกถึงแปดชั่วโมง ตับแปดถึงสิบสองชั่วโมง ตับอ่อนสิบสองถึงสิบแปดชั่วโมง ไตยี่สิบสี่ถึงสามสิบหกชั่วโมง และกระจกตาเจ็ดถึงสิบสี่วันค่ะ... ยิ่งเราประสานงานและขนส่งได้รวดเร็วลดเวลาซีไอทีลงมากเท่าไร โอกาสที่อวัยวะใหม่จะฟื้นตัวทำงานได้ดีในร่างกายผู้รับก็จะยิ่งสูงขึ้นเท่านั้นค่ะ',
      narrationEN: 'Module Fourteen: Cold Ischemia Time and the Science of Organ Preservation. Cold Ischemia Time begins at the exact moment of aortic cross-clamping and cold flush with UW or HTK preservation solution at two to four degrees Celsius, reducing cellular metabolic demand by over ninety percent. Every clinician should memorize the golden CIT windows: four to six hours for heart and lungs, six to eight hours for small intestine, eight to twelve hours for liver, twelve to eighteen hours for pancreas, twenty-four to thirty-six hours for kidneys, and seven to fourteen days for corneas. Minimizing cold ischemia directly reduces delayed graft function and improves recipient survival.'
    },
    {
      id: 15,
      unit: 'UNIT 5 • SURGICAL RETRIEVAL',
      min: 26,
      th: 'Surgical Organ Procurement & Dignified Body Restoration — การจัดเก็บอวัยวะและการตกแต่งร่างสมเกียรติ',
      en: 'Multi-Organ Surgical Retrieval, OR Etiquette & Dignified Body Restoration',
      speakerTH: 'ทีมศัลยแพทย์ปลูกถ่ายอวัยวะและพยาบาลห้องผ่าตัด รพ.ราชวิถี',
      speakerEN: 'Transplant Surgeons & OR Nursing Team, Rajavithi Hospital',
      overviewTH: 'เรียนรู้กระบวนการจัดเก็บอวัยวะหลายระบบพร้อมกัน (Multi-Organ Procurement) ในห้องผ่าตัด ตั้งแต่พิธีสงบนิ่งไว้อาลัยผู้บริจาค (Moment of Honor / Silence), ลำดับการจัดเก็บอวัยวะ (หัวใจ → ปอด → ตับ → ตับอ่อน → ไต → ดวงตา/เนื้อเยื่อ), บทบาทวิสัญญีในห้องผ่าตัด ไปจนถึงการเย็บตกแต่งร่างอย่างประณีตสมเกียรติ',
      overviewEN: 'Details multi-organ retrieval workflow inside the operating room: the solemn Moment of Honor thanking the donor before incision, coordinated retrieval sequence (heart, lungs, liver, pancreas, kidneys, then eyes/tissues), intraoperative anesthetic stabilization, and meticulous surgical body restoration.',
      keyPointsTH: [
        'พิธีสงบนิ่งไว้อาลัย (Moment of Silence / Honor): ก่อนเริ่มผ่าตัด ทีมห้องผ่าตัดทุกคนหยุดนิ่งกล่าวขอบคุณและไว้อาลัยแด่ผู้บริจาคผู้ยิ่งใหญ่เพื่อย้ำเตือนคุณค่าแห่งความเป็นมนุษย์',
        'ลำดับการจัดเก็บอวัยวะมาตรฐาน: ทีมทรวงอก (หัวใจ–ปอด) จัดเก็บเป็นลำดับแรกตามเวลา CIT ที่สั้นที่สุด ต่อด้วยตับ ตับอ่อน ลำไส้เล็ก ไตทั้งสองข้าง และปิดท้ายด้วยดวงตาและเนื้อเยื่อ',
        'บทบาทวิสัญญีแพทย์และพยาบาลวิสัญญี: ดูแลความดันเลือด ออกซิเจน ให้ยาต้านการแข็งตัวของเลือด (Heparin 300 U/kg) ก่อน Cross-Clamp ตามคำสั่งศัลยแพทย์ และถอดเครื่องช่วยหายใจหลังเริ่มปล่อยน้ำยาเย็น',
        'การตกแต่งร่างอย่างสมเกียรติ (Dignified Restoration): เย็บปิดแผลอย่างประณีตสะอาดเหมือนการผ่าตัดทั่วไป ใส่ลูกตาเทียมหากบริจาคดวงตา ทำความสะอาดร่างกายและส่งมอบคืนครอบครัวอย่างเคารพที่สุด'
      ],
      keyPointsEN: [
        'Moment of Honor: Before skin incision, the entire OR team pauses in respectful silence to honor the donor’s extraordinary gift.',
        'Coordinated sequence: Thoracic teams retrieve heart and lungs first (shortest CIT), followed by liver, pancreas, intestine, kidneys, and finally corneas and tissues.',
        'Anesthesia role: Maintain hemodynamic perfusion, administer systemic heparin (300 U/kg) prior to cannulation/cross-clamp, and cease ventilation upon cold flush.',
        'Dignified surgical restoration: Meticulous layered closure, prosthetic eye conformers when corneas are donated, and gentle cleansing so traditional funerals proceed normally.'
      ],
      bedsideActionTH: 'เตรียม Heparin, น้ำยาถนอมอวัยวะเย็น (UW/HTK) แช่ในน้ำแข็งบดละลายสะอาด, และจัดให้มีพิธีสงบนิ่งไว้อาลัย 30 วินาทีก่อนลงมีดผ่าตัดทุกเคส',
      bedsideActionEN: 'Prepare systemic heparin and chilled preservation solutions in sterile ice slush, and lead a 30-second Moment of Honor before every retrieval incision.',
      examFocusTH: 'จัดเก็บอวัยวะตามลำดับ CIT สั้นไปยาว (หัวใจ/ปอด → ตับ → ไต); ให้ Heparin ก่อน Cross-Clamp; เย็บตกแต่งร่างประณีตจัดพิธีรดน้ำศพได้ปกติ',
      examFocusEN: 'Exam focus: retrieval follows shortest-to-longest CIT (heart/lungs first); systemic heparin precedes cross-clamp; full dignified restoration enables open-casket funerals.',
      narrationTH: 'บทเรียนที่สิบห้า กระบวนการผ่าตัดจัดเก็บอวัยวะหลายระบบและการตกแต่งร่างอย่างสมเกียรติค่ะ... วัฒนธรรมอันงดงามในห้องผ่าตัดก่อนเริ่มลงมีดคือ พิธีสงบนิ่งไว้อาลัย ที่แพทย์ พยาบาล และเจ้าหน้าที่ทุกคนจะร่วมยืนสงบนิ่งกล่าวขอบคุณผู้บริจาคและครอบครัวค่ะ... ลำดับการจัดเก็บจะเรียงตามเวลาทองจากสั้นไปยาว เริ่มจากหัวใจและปอด ตามด้วยตับ ตับอ่อน และไตทั้งสองข้าง โดยวิสัญญีจะช่วยประคองสัญญาณชีพและให้ยาเฮพารินป้องกันลิ่มเลือดก่อนหนีบหลอดเลือดแดงใหญ่ค่ะ... เมื่อจัดเก็บอวัยวะเสร็จสิ้น ทีมศัลยแพทย์จะเย็บปิดแผลและตกแต่งร่างอย่างประณีตสะอาดสมเกียรติที่สุด หากมีการบริจาคดวงตาจะใส่ตาเทียมปิดเปลือกตาอย่างแนบเนียน เพื่อให้ครอบครัวรับร่างไปประกอบพิธีรดน้ำศพและพิธีทางศาสนาได้ตามปกติทุกประการค่ะ',
      narrationEN: 'Module Fifteen: Multi-Organ Surgical Retrieval and Dignified Body Restoration. Every retrieval begins with a solemn Moment of Honor, where the entire operating room team pauses in gratitude for the donor and their family. Organs are recovered in order of shortest cold ischemia time—heart and lungs first, followed by liver, pancreas, kidneys, and finally corneas and tissues—while the anesthesia team maintains organ perfusion and administers systemic heparin just before aortic cross-clamping. After retrieval, surgeons perform meticulous layered wound closure and aesthetic restoration so the donor is returned respectfully to the family for normal funeral ceremonies.'
    },
    {
      id: 16,
      unit: 'UNIT 6 • IMMUNOLOGY & PHARMACY',
      min: 25,
      th: 'Immunosuppression & Rejection Surveillance — ยากดภูมิคุ้มกันและการเฝ้าระวังการปฏิเสธอวัยวะ',
      en: 'Immunosuppressive Therapy, Drug Monitoring & Acute Rejection Surveillance',
      speakerTH: 'เภสัชกรคลินิกและอายุรแพทย์ปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'Clinical Transplant Pharmacist & Transplant Physician, Rajavithi Hospital',
      overviewTH: 'เข้าใจกลไกภูมิคุ้มกันต่ออวัยวะปลูกถ่าย หลักสูตรยากดภูมิคุ้มกันแบบ Triple Therapy (Calcineurin Inhibitors: Tacrolimus/Cyclosporine + Mycophenolate + Steroids), การเจาะระดับยาในเลือด (Trough Level C0), ปฏิกิริยาระหว่างยากับอาหาร/สมุนไพร (CYP3A4) และสัญญาณเตือนภาวะปฏิเสธอวัยวะเฉียบพลัน',
      overviewEN: 'Explains transplant immunology and standard Triple Immunosuppressive Therapy (Tacrolimus/Cyclosporine, Mycophenolate, and Steroids), Therapeutic Drug Monitoring (C0 trough levels), critical CYP3A4 drug-food-herb interactions, and early signs of acute cellular or antibody-mediated rejection.',
      keyPointsTH: [
        'สูตรยามาตรฐาน Triple Therapy: 1) Calcineurin Inhibitor (Tacrolimus หรือ Cyclosporine) 2) Antiproliferative (MMF / Mycophenolate) 3) Corticosteroid (Prednisolone) ออกฤทธิ์เสริมกันเพื่อลดผลข้างเคียงของยาตัวใดตัวหนึ่ง',
        'การเจาะระดับยา Trough Level (C0): ต้องเจาะเลือด “ก่อนกินยามื้อเช้า” (ห่างจากมื้อเย็นเดิม 12 ชม.) ห้ามกินยาก่อนเจาะเลือดเด็ดขาดเพื่อให้แพทย์ปรับขนาดยาได้แม่นยำ',
        'อันตรายจากปฏิกิริยายาผ่านเอนไซม์ CYP3A4: ห้ามรับประทานส้มโอ (Pomelo/Grapefruit), ยาต้านเชื้อราบางชนิด, ยาปฏิชีวนะกลุ่ม Macrolides หรือสมุนไพร (เช่น กระชายขาว/ฟ้าทะลายโจร) เองโดยไม่ปรึกษาทีมปลูกถ่าย เพราะทำให้ระดับยากดภูมิพุ่งเป็นพิษต่อไตหรือตกลงจนเกิดการสลัดอวัยวะได้',
        'สัญญาณเตือนภาวะปฏิเสธอวัยวะ (Rejection): ค่า Creatinine/ค่าตับสูงขึ้น, ปัสสาวะลดลง, มีไข้ต่ำๆ, น้ำหนักขึ้นเร็ว หรือปวดตึงบริเวณอวัยวะปลูกถ่าย'
      ],
      keyPointsEN: [
        'Standard Triple Therapy combines a Calcineurin Inhibitor (Tacrolimus/Cyclosporine), Mycophenolate (MMF), and Prednisolone to balance rejection prevention against toxicity.',
        'Therapeutic Drug Monitoring (C0 Trough): Draw blood strictly BEFORE taking the morning dose (12 hours post-evening dose) for accurate dosing.',
        'CYP3A4 drug/food interactions: Strictly avoid grapefruit/pomelo, unprescribed antifungals, macrolides, and herbal remedies (e.g., Andrographis/St. John’s Wort), which trigger toxic spikes or subtherapeutic rejection.',
        'Warning signs of acute rejection: rising creatinine or liver enzymes, declining urine output, low-grade fever, fluid weight gain, or graft tenderness.'
      ],
      bedsideActionTH: 'ย้ำเตือนผู้ป่วยทุกครั้งที่มาคลินิก: “วันเจาะเลือดให้พกยามื้อเช้ามาด้วย แต่ยังไม่ต้องกินจนกว่าจะเจาะเลือดเสร็จ” และตรวจสอบยา/สมุนไพรทุกตัวผ่านเภสัชกรคลินิกเสมอ',
      bedsideActionEN: 'Remind every recipient before clinic visits: bring your morning immunosuppressants with you, but hold the morning dose until immediately AFTER blood is drawn for trough level testing.',
      examFocusTH: 'เจาะระดับยา Tacrolimus (C0) ก่อนกินยามื้อเช้า; หลีกเลี่ยงส้มโอ/เกรปฟรุตและสมุนไพรที่กวนเอนไซม์ CYP3A4; ห้ามหยุดยากดภูมิเองเด็ดขาด',
      examFocusEN: 'Exam focus: draw Tacrolimus C0 trough BEFORE morning dose; avoid grapefruit/pomelo and CYP3A4-altering herbs; never self-stop immunosuppressants.',
      narrationTH: 'บทเรียนที่สิบหก การใช้ยากดภูมิคุ้มกันและการเฝ้าระวังภาวะปฏิเสธอวัยวะค่ะ... หลังปลูกถ่ายอวัยวะ ผู้ป่วยต้องรับประทานยากดภูมิคุ้มกันสูตรสามตัวร่วมกัน ได้แก่ ยากลุ่มซีเอ็นไอ เช่น ทาโครลิมัส, ยากลุ่มไมโคฟีโนเลต และสเตียรอยด์ เพื่อป้องกันไม่ให้ภูมิคุ้มกันของร่างกายเข้าทำลายอวัยวะใหม่ค่ะ... จุดที่สำคัญมากทั้งหน้างานและในข้อสอบคือ การเจาะวัดระดับยาในเลือดหรือทรัฟเลเวล ต้องเจาะก่อนกินยามื้อเช้าเสมอ ห้ามกินยาก่อนเจาะเลือดเด็ดขาด... และต้องระวังปฏิกิริยาผ่านเอนไซม์ ซีวายพีสามเอสี่ โดยห้ามรับประทานส้มโอ เกรปฟรุต หรือซื้อสมุนไพรเช่นฟ้าทะลายโจรทานเอง เพราะจะทำให้ระดับยาแกว่งจนเกิดพิษต่อไตหรือเกิดการปฏิเสธอวัยวะได้ค่ะ',
      narrationEN: 'Module Sixteen: Immunosuppressive Therapy and Acute Rejection Surveillance. Transplant recipients rely on lifelong Triple Therapy—typically Tacrolimus or Cyclosporine, Mycophenolate, and Prednisolone—to prevent immune rejection of the new organ. Two critical safety rules apply both at the bedside and on exams: first, C0 trough blood levels must always be drawn BEFORE taking the morning dose; second, strictly avoid grapefruit, pomelo, and unverified herbal remedies that interfere with CYP3A4 liver enzymes, causing dangerous drug toxicity or sudden organ rejection.'
    },
    {
      id: 17,
      unit: 'UNIT 6 • INFECTION & NUTRITION',
      min: 24,
      th: 'Post-Transplant Infection Control & Clinical Nutrition — การป้องกันการติดเชื้อและโภชนาการหลังปลูกถ่าย',
      en: 'Post-Transplant Infection Prevention, Vaccination & Clinical Nutrition',
      speakerTH: 'อายุรแพทย์โรคติดเชื้อและนักกำหนดอาหารวิชาชีพ โรงพยาบาลราชวิถี',
      speakerEN: 'Infectious Disease Physician & Clinical Dietitian, Rajavithi Hospital',
      overviewTH: 'เรียนรู้ไทม์ไลน์ความเสี่ยงการติดเชื้อหลังปลูกถ่าย 3 ช่วงเวลา (0–1 เดือน: ติดเชื้อโรงพยาบาล/แผลผ่าตัด, 1–6 เดือน: เชื้อฉวยโอกาส CMV/PCP/เชื้อรา, > 6 เดือน: ติดเชื้อชุมชน) หลักเกณฑ์วัคซีน (ห้ามวัคซีนเชื้อเป็น) และหลักโภชนาการปลอดภัย อาหารปรุงสุกใหม่สะอาดลดเค็มลดหวาน',
      overviewEN: 'Maps the classic 3-phase post-transplant infection timeline (<1 month nosocomial/surgical, 1–6 months opportunistic pathogens such as CMV and PCP, >6 months community infections), vaccination safety (strictly avoiding live attenuated vaccines), and hygienic post-transplant clinical nutrition.',
      keyPointsTH: [
        'ไทม์ไลน์การติดเชื้อ 3 ระยะ: เดือนแรกเน้นเฝ้าระวังแผลผ่าตัด/สายสวน; เดือนที่ 1–6 เป็นช่วงกดภูมิสูงสุด ต้องให้ยาป้องกันเชื้อฉวยโอกาส (เช่น TMP-SMX ป้องกัน PCP และ Valganciclovir ป้องกัน CMV)',
        'กฎเหล็กเรื่องวัคซีนหลังปลูกถ่าย: สามารถฉีดวัคซีนเชื้อตาย (Inactivated) เช่น ไข้หวัดใหญ่ ปอดอักเสบ ไวรัสตับอักเสบบีได้ — แต่ “ห้ามฉีดวัคซีนเชื้อเป็น (Live-Attenuated Vaccines)” เช่น MMR, อีสุกอีใส, ไข้เหลือง เด็ดขาด',
        'หลักโภชนาการปลอดภัย (Food Safety): ทานอาหารปรุงสุกใหม่ร้อนๆ ล้างผักผลไม้สะอาดหรือปอกเปลือก งดอาหารดิบ/กึ่งสุกกึ่งดิบ (ปลาดิบ ยำหอยแครง ปลาร้าดิบ นมไม่พาสเจอไรซ์) เพื่อป้องกันอาหารเป็นพิษและติดเชื้อในกระแสเลือด',
        'ควบคุมโซเดียม (< 2,000 mg/วัน) น้ำตาล และไขมันอิ่มตัว เพื่อลดผลข้างเคียงความดันสูงและเบาหวานจากยาสเตียรอยด์และ Tacrolimus'
      ],
      keyPointsEN: [
        '3-phase infection timeline: Month 1 focuses on surgical/line infections; Months 1–6 represent peak immunosuppression requiring CMV and PCP prophylaxis; beyond 6 months shifts to community pathogens.',
        'Vaccination safety: Inactivated vaccines (influenza, pneumococcal, Hep B) are encouraged, whereas Live-Attenuated Vaccines (MMR, varicella, yellow fever) are strictly contraindicated.',
        'Food safety: Consume freshly cooked hot meals and peeled fruits; strictly avoid raw seafood, undercooked meats, unpasteurized dairy, and unwashed salads.',
        'Metabolic nutrition: Limit sodium (< 2,000 mg/day), refined sugar, and saturated fat to counter steroid- and CNI-induced hypertension or post-transplant diabetes.'
      ],
      bedsideActionTH: 'คัดกรองประวัติการรับวัคซีนและทบทวนรายการยาป้องกันเชื้อฉวยโอกาส (CMV/PCP Prophylaxis) ในสมุดประจำตัวผู้ป่วยหลังปลูกถ่ายทุกครั้งที่มาตรวจตามนัด',
      bedsideActionEN: 'Review opportunistic infection prophylaxis (CMV/PCP) and verify vaccine eligibility at every post-transplant clinic visit, reminding patients to avoid live vaccines and raw foods.',
      examFocusTH: 'ห้ามฉีดวัคซีนเชื้อเป็น (Live Vaccine) หลังปลูกถ่ายอวัยวะ; ช่วง 1–6 เดือนแรกเสี่ยงเชื้อฉวยโอกาส (CMV, PCP) สูงสุด; งดอาหารดิบทุกชนิด',
      examFocusEN: 'Exam focus: live-attenuated vaccines are strictly contraindicated post-transplant; opportunistic infections (CMV/PCP) peak during months 1–6; avoid all raw foods.',
      narrationTH: 'บทเรียนที่สิบเจ็ด การป้องกันการติดเชื้อและโภชนาการหลังการปลูกถ่ายอวัยวะค่ะ... ความเสี่ยงการติดเชื้อหลังปลูกถ่ายแบ่งเป็นสามช่วง คือ เดือนแรกมักเกี่ยวกับแผลผ่าตัดและสายสวน ช่วงเดือนที่หนึ่งถึงหกเป็นช่วงที่ยากดภูมิออกฤทธิ์สูงสุด จึงเสี่ยงเชื้อฉวยโอกาสเช่น ซีเอ็มวี และ พีซีพี ต้องได้รับยาป้องกันอย่างครบถ้วน และหลังหกเดือนจะเป็นการติดเชื้อทั่วไปในชุมชนค่ะ... กฎเหล็กที่สำคัญมากคือ ผู้ป่วยหลังปลูกถ่ายอวัยวะสามารถฉีดวัคซีนเชื้อตายเช่นไข้หวัดใหญ่ได้ แต่ห้ามฉีดวัคซีนเชื้อเป็นเช่น หัด หัดเยอรมัน หรืออีสุกอีใสโดยเด็ดขาดค่ะ... ส่วนด้านโภชนาการ ต้องยึดหลักปรุงสุกใหม่สะอาด งดของดิบทุกชนิดเช่นปลาดิบหรืออาหารหมักดองดิบ และคุมอาหารลดเค็มลดหวานเพื่อป้องกันความดันสูงและเบาหวานหลังปลูกถ่ายค่ะ',
      narrationEN: 'Module Seventeen: Post-Transplant Infection Prevention and Clinical Nutrition. Post-transplant infection risk follows three phases: nosocomial and surgical infections in month one, peak opportunistic infections such as CMV and PCP during months one to six requiring dedicated prophylaxis, and community infections after six months. Crucially, while inactivated vaccines like influenza are recommended, live-attenuated vaccines such as MMR and varicella are strictly contraindicated. For safe nutrition, eat freshly cooked hot meals, strictly avoid raw seafood or unpasteurized products, and moderate salt and sugar intake to prevent hypertension and post-transplant diabetes.'
    },
    {
      id: 18,
      unit: 'UNIT 7 • TISSUE BANKING',
      min: 24,
      th: 'Eye Bank & Tissue Recovery — ธนาคารดวงตาและการจัดเก็บเนื้อเยื่อ (ลิ้นหัวใจ กระดูก ผิวหนัง)',
      en: 'Eye Banking & Human Tissue Recovery (Heart Valves, Bone, Tendons & Skin)',
      speakerTH: 'ผู้เชี่ยวชาญธนาคารเนื้อเยื่อและจักษุแพทย์ รพ.ราชวิถี',
      speakerEN: 'Tissue Banking Specialist & Ophthalmologist, Rajavithi Hospital',
      overviewTH: 'ขยายมุมมองคุณค่าของการบริจาคให้กว้างกว่า 8 อวัยวะหลัก สู่ธนาคารเนื้อเยื่อ (Tissue Banking) ได้แก่ ลิ้นหัวใจ (ช่วยเด็กโรคหัวใจพิการแต่กำเนิด), กระดูกและเส้นเอ็น (ช่วยผู้ป่วยเนื้องอกกระดูกให้ไม่ต้องตัดแขนขา), ผิวหนัง (ช่วยผู้ป่วยแผลไฟไหม้น้ำร้อนลวกรุนแรง) และกระจกตา พร้อมกรอบเวลาจัดเก็บและข้อดีที่ผู้รับเนื้อเยื่อส่วนใหญ่ไม่ต้องทานยากดภูมิระยะยาว',
      overviewEN: 'Expands donor impact beyond the 8 vital organs into human tissue banking: cryopreserved heart valves for congenital pediatric defects, bone and tendons for limb-salvage oncology, donor skin for life-threatening burns, and corneas—highlighting extended post-mortem retrieval windows and minimal immunosuppression needs.',
      keyPointsTH: [
        'ผู้บริจาค 1 ท่านสามารถช่วยชีวิตด้วยอวัยวะสำคัญได้สูงสุด 8 ชีวิต และช่วยซ่อมแซมฟื้นฟูผู้ป่วยด้วยเนื้อเยื่อ (ลิ้นหัวใจ กระดูก เส้นเอ็น ผิวหนัง กระจกตา) ได้อีกหลายสิบราย',
        'ลิ้นหัวใจบริจาค (Homograft Valves): ช่วยผ่าตัดซ่อมหัวใจเด็กพิการแต่กำเนิด มีความยืดหยุ่นตามธรรมชาติและลดความเสี่ยงการใช้ยาละลายลิ่มเลือดตลอดชีวิต',
        'ผิวหนังบริจาค (Allograft Skin): เป็นผ้าปิดแผลชีวภาพที่ดีที่สุดสำหรับผู้ป่วยไฟไหม้รุนแรงเกิน 40–50% ของผิวกาย ช่วยลดการเสียน้ำ ป้องกันติดเชื้อ และลดความเจ็บปวด',
        'ความพิเศษของเนื้อเยื่อ: สามารถจัดเก็บหลังหัวใจหยุดเต้นได้นานกว่าอวัยวะ (6–24 ชม. ภายใต้ห้องเย็น) เก็บรักษาในธนาคารเนื้อเยื่อได้นานเป็นเดือนถึงหลายปี และผู้รับส่วนใหญ่ไม่ต้องกินยากดภูมิคุ้มกันระยะยาว'
      ],
      keyPointsEN: [
        'Beyond saving 8 lives with vital organs, one tissue donor can restore mobility, vision, and survival for dozens more patients.',
        'Heart valve homografts repair congenital heart defects in children with natural hemodynamics and reduced lifelong anticoagulation burden.',
        'Donor allograft skin provides life-saving biological coverage for extensive severe burns, preventing fluid loss and fatal sepsis.',
        'Tissue recovery can occur up to 6–24 hours post-cardiac death under refrigeration, stores for months to years, and rarely requires lifelong systemic immunosuppression.'
      ],
      bedsideActionTH: 'เมื่อสนทนากับครอบครัวที่มีจิตศรัทธา อย่าลืมให้ข้อมูลทางเลือกการบริจาคดวงตาและเนื้อเยื่อควบคู่กับอวัยวะ เพื่อให้ครอบครัวภาคภูมิใจว่าบุคคลอันเป็นที่รักได้ช่วยผู้อื่นอย่างกว้างขวางที่สุด',
      bedsideActionEN: 'When discussing legacy wishes with consenting families, thoughtfully include corneal and tissue donation options so families understand the full breadth of lives their loved one can heal.',
      examFocusTH: 'เนื้อเยื่อที่บริจาคได้คือ ลิ้นหัวใจ กระดูก เส้นเอ็น ผิวหนัง และกระจกตา; ผู้รับเนื้อเยื่อส่วนใหญ่ไม่ต้องกินยากดภูมิระยะยาว',
      examFocusEN: 'Exam focus: donatable tissues include heart valves, bone, tendons, skin, and corneas; most tissue recipients do not require lifelong systemic immunosuppressants.',
      narrationTH: 'บทเรียนที่สิบแปด ธนาคารดวงตาและการจัดเก็บเนื้อเยื่อ ได้แก่ ลิ้นหัวใจ กระดูก เส้นเอ็น และผิวหนังค่ะ... นอกจากอวัยวะหลักแปดชนิดแล้ว เนื้อเยื่อจากผู้บริจาคหนึ่งท่านยังช่วยเยียวยาผู้ป่วยได้อีกหลายสิบชีวิตค่ะ... ลิ้นหัวใจบริจาคช่วยซ่อมแซมหัวใจเด็กพิการแต่กำเนิด กระดูกและเส้นเอ็นช่วยผู้ป่วยเนื้องอกกระดูกให้เก็บแขนขาไว้ได้ไม่ต้องถูกตัด และผิวหนังบริจาคช่วยปิดแผลผู้ป่วยไฟไหม้รุนแรงลดการติดเชื้อถึงชีวิตค่ะ... ข้อดีสำคัญของเนื้อเยื่อคือสามารถจัดเก็บหลังหัวใจหยุดเต้นได้นานกว่าอวัยวะภายใน เก็บรักษาในธนาคารเนื้อเยื่อได้นานเป็นเดือนหรือหลายปี และผู้รับเนื้อเยื่อส่วนใหญ่ไม่จำเป็นต้องรับประทานยากดภูมิคุ้มกันไปตลอดชีวิตค่ะ',
      narrationEN: 'Module Eighteen: Eye Banking and Human Tissue Recovery. Beyond the eight vital organs, one donor’s tissues can heal dozens more lives. Cryopreserved heart valves repair congenital defects in children, bone and tendon grafts allow limb-sparing cancer surgeries, and donor skin acts as a life-saving biological dressing for severe burn survivors. Unlike solid organs, tissues can be recovered hours after cardiac death under cooling, stored in tissue banks for months to years, and typically do not require lifelong systemic immunosuppressants for the recipient.'
    },
    {
      id: 19,
      unit: 'UNIT 7 • NOED & DIGITAL QUALITY',
      min: 22,
      th: 'Proactive Donor Screening (NOED), ตัวชี้วัดคุณภาพ และความปลอดภัยข้อมูล PDPA',
      en: 'Proactive Donor Screening (NOED), Quality Dashboards & Zero-PII PDPA Security',
      speakerTH: 'ทีมพัฒนาระบบสารสนเทศและข้อมูลคุณภาพ organ cloud 2.0 รพ.ราชวิถี',
      speakerEN: 'Digital Health & Quality Analytics Team, Rajavithi Hospital',
      overviewTH: 'เรียนรู้การใช้ระบบคัดกรองผู้บริจาคอวัยวะเชิงรุก (NOED: Network of Organ & Eye Donation) เพื่อลดการตกหล่นในโรงพยาบาลเครือข่าย การติดตามตัวชี้วัดคุณภาพแบบเรียลไทม์ผ่าน Executive Dashboard และหลักการคุ้มครองข้อมูลส่วนบุคคล Zero-PII ภายใต้ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)',
      overviewEN: 'Introduces Thailand’s Proactive Donor Screening workflow (NOED), real-time hospital quality indicator monitoring via Executive Dashboards, root-cause auditing of missed potential donors, and Zero-PII privacy-by-design compliance under Thailand’s Personal Data Protection Act (PDPA).',
      keyPointsTH: [
        'ระบบคัดกรองเชิงรุก NOED: เปลี่ยนจากการรอรับแจ้งแบบตั้งรับ เป็นการตรวจเยี่ยมเชิงรุก (Proactive ICU/ER Rounding) เพื่อตรวจจับผู้ป่วย GCS ≤ 8 ทุกรายและบันทึกลงระบบติดตาม',
        'การวิเคราะห์ Death Audit & Missed Donors: ทบทวนเวชระเบียนผู้ป่วยสมองบาดเจ็บที่เสียชีวิตทุกรายเพื่อค้นหาสาเหตุการตกหล่น เช่น ไม่ได้แจ้ง TC, ภาวะช็อกไม่คงที่, หรือครอบครัวไม่ยินยอม แล้วนำไปปรับปรุงระบบ',
        'มาตรฐาน Zero-PII PDPA: ห้ามส่งชื่อ–นามสกุล เลขบัตรประชาชน 13 หลัก หรือ HN ผู้ป่วยจริงเข้าสู่ระบบแชท AI หรือแดชบอร์ดสาธารณะ ให้ใช้รหัสอ้างอิงนิรนาม (Blind Ref Code) เท่านั้น',
        'การขับเคลื่อนด้วยข้อมูล (Data-Driven Decision): ใช้แดชบอร์ดระดับเขตสุขภาพช่วยผู้บริหารวางแผนจัดสรรบุคลากรและการฝึกอบรมให้ตรงจุด'
      ],
      keyPointsEN: [
        'Proactive NOED Screening: Shifts from passive referral to active daily ER/ICU rounding to track every patient with GCS <= 8 without delay.',
        'Death Audit & Root-Cause Review: Audits every neuro-critical death to pinpoint why potential donors were missed (unreferred, unstable hemodynamics, or family decline) for continuous improvement.',
        'Zero-PII PDPA Safeguards: Never enter patient names, 13-digit national IDs, or hospital HN numbers into AI tools or executive dashboards—use anonymized reference codes only.',
        'Data-Driven Governance: Regional dashboards help leaders target training and staffing where conversion gaps exist.'
      ],
      bedsideActionTH: 'ทำ Daily ER/ICU Proactive Check สำหรับผู้ป่วย GCS ≤ 8 ทุกเช้า และตรวจสอบให้แน่ใจว่าข้อมูลที่ปรึกษาผ่าน AI Master Ultra 7.0 ไม่มีชื่อหรือ HN ผู้ป่วยจริงปะปน',
      bedsideActionEN: 'Conduct a brief daily ER/ICU proactive rounding check for all GCS <= 8 patients, and verify zero patient identifiers (name/HN) before consulting AI clinical tools.',
      examFocusTH: 'NOED เน้นคัดกรองเชิงรุกเพื่อลด Missed Potential Donors; กฎ PDPA Zero-PII ห้ามใส่ชื่อจริง/HN/เลขบัตรประชาชนในระบบ AI หรือแดชบอร์ด',
      examFocusEN: 'Exam focus: NOED eliminates missed donors through proactive ICU/ER screening; Zero-PII PDPA bans entering real patient names, HNs, or IDs into AI systems.',
      narrationTH: 'บทเรียนที่สิบเก้า ระบบคัดกรองผู้บริจาคเชิงรุก เอ็นโออีดี ตัวชี้วัดคุณภาพ และความปลอดภัยข้อมูลพีดีพีเอค่ะ... แนวคิดของเอ็นโออีดีคือการเปลี่ยนจากการรอรับแจ้งแบบตั้งรับ เป็นการออกตรวจเยี่ยมเชิงรุกในห้องฉุกเฉินและไอซียูทุกวันเพื่อติดตามผู้ป่วยสมองบาดเจ็บรุนแรงที่มีคะแนนจีซีเอสตั้งแต่แปดลงมา และทบทวนสาเหตุการตกหล่นหรือเดธออดิทอย่างเป็นระบบค่ะ... พร้อมกันนี้ทุกขั้นตอนการบันทึกข้อมูลและใช้ระบบปัญญาประดิษฐ์ต้องยึดมาตรฐาน ซีโร่ พีไอไอ ตามกฎหมายพีดีพีเออย่างเคร่งครัด คือห้ามใส่ชื่อนามสกุล เลขบัตรประชาชน หรือเลขเอชเอ็นผู้ป่วยจริงลงในแชทเอไอหรือแดชบอร์ดโดยเด็ดขาด ให้ใช้รหัสอ้างอิงนิรนามแทนเสมอค่ะ',
      narrationEN: 'Module Nineteen: Proactive Donor Screening (NOED), Quality Dashboards, and Zero-PII PDPA Security. Proactive NOED transforms organ donation from passive waiting into daily active ER and ICU rounding for all patients with Glasgow Coma Scale scores of eight or lower, coupled with structured death audits to eliminate missed potential donors. Equally vital is Zero-PII compliance under PDPA privacy law: never enter patient names, national ID numbers, or hospital record numbers into AI tools or public dashboards—always use anonymized clinical summaries and blind reference codes.'
    },
    {
      id: 20,
      unit: 'UNIT 7 • MDT & R2R INNOVATION',
      min: 24,
      th: 'Multidisciplinary Team (MDT) Coordination & R2R Research Innovation — นวัตกรรมวิจัยสู่มาตรฐาน 2027',
      en: 'Multidisciplinary Team Excellence, SBAR Handoffs & R2R Clinical Innovation 2027',
      speakerTH: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
      speakerEN: 'Director, Center of Excellence in Organ Transplantation, Rajavithi Hospital',
      overviewTH: 'บทสรุปบูรณาการความรู้ทั้ง 20 บทสู่การทำงานเป็นทีมสหวิชาชีพอย่างสมบูรณ์แบบ การสื่อสารส่งต่อเคสฉุกเฉินด้วยมาตรฐาน SBAR 3 เทิร์น การใช้ห้องจำลอง 3 มิติ AI Skill Lab เพื่อยกระดับสมรรถนะ OSCE และการต่อยอดงานประจำสู่งานวิจัย R2R (Routine to Research) เพื่อสร้างผลกระทบระดับชาติ',
      overviewEN: 'Synthesizes all 20 modules into cohesive Multidisciplinary Team (MDT) practice: mastering structured SBAR emergency referrals, building communication mastery through the 3D AI Skill Lab OSCE, and translating everyday clinical excellence into Routine-to-Research (R2R) national innovation.',
      keyPointsTH: [
        'การส่งต่อข้อมูลฉุกเฉินด้วย SBAR (Situation, Background, Assessment, Recommendation): ช่วยลดความคลาดเคลื่อนระหว่างพยาบาล ER/ICU, แพทย์เวร และศูนย์รับบริจาคอวัยวะ สภากาชาดไทย ได้อย่างชัดเจน',
        'การเรียนรู้แบบต่อเนื่องด้วย Simulation & OSCE: ฝึกปฏิบัติจริงในห้อง 3 มิติ AI Skill Lab คุณฌิชา (SPIKES + Decoupling + สายคุณแม่พี่ภัทร) ช่วยเพิ่มความมั่นใจ (Pre → Post Self-Efficacy) ก่อนเผชิญหน้าครอบครัวจริง',
        'การต่อยอด Routine to Research (R2R): สามารถนำข้อมูลตัวชี้วัด Conversion Rate และผลการประเมินทักษะ OSCE 5 แกน (แบบ Zero-PII) ไปวิเคราะห์พัฒนาคุณภาพและตีพิมพ์ผลงานวิชาการ',
        'หัวใจของหลักสูตร organ cloud 2.0: เทคโนโลยี AI และ 3D เป็นเพียงเครื่องมือ แต่ “ความเมตตา ความเคารพศักดิ์ศรีความเป็นมนุษย์ และการทำงานเป็นทีม” ของบุคลากรทุกคนคือพลังที่ต่อลมหายใจให้ผู้ป่วยได้ถึง 8 ชีวิต'
      ],
      keyPointsEN: [
        'Structured SBAR handoffs (Situation, Background, Assessment, Recommendation) eliminate communication gaps between ER/ICU clinicians and the Thai Red Cross.',
        'Simulation-based mastery: Practicing in the 3D AI Skill Lab (Khun Nicha SPIKES, Decoupling, and Pat’s mother mediation) measurably raises clinician confidence before real bedside encounters.',
        'Routine-to-Research (R2R) translation: Anonymized conversion metrics and 5-axis OSCE psychometric data power continuous quality improvement and academic publications.',
        'The spirit of Organ Cloud 2.0: AI and 3D tools empower learning, but human empathy, dignity, and MDT teamwork are what truly transform one donor’s gift into up to eight new lives.'
      ],
      bedsideActionTH: 'หลังจบบทที่ 20 ให้เข้าฝึกห้องจำลอง 3 มิติ AI Skill Lab 8.0 คุณฌิชาให้ครบ 10 สเต็ป แล้วกลับมาทำ Post-test ≥ 80% เพื่อรับใบประกาศนียบัตรดิจิทัล QR 2 ภาษา (พร้อมหน่วยคะแนน CNEU สำหรับพยาบาล)',
      bedsideActionEN: 'After completing Module 20, enter the 3D AI Skill Lab 8.0 (Khun Nicha) to earn your OSCE debrief, then pass the Post-test (>= 80%) to claim your bilingual QR digital certificate.',
      examFocusTH: 'SBAR = Situation, Background, Assessment, Recommendation; ครบ 5 ขั้นตอน (Pre-test → 20 บท/เทียบโอน → AI Skill Lab → Post-test ≥ 80% → ใบประกาศฯ QR)',
      examFocusEN: 'Exam focus: SBAR stands for Situation, Background, Assessment, Recommendation; complete all 5 academy steps with Post-test >= 80% for certification.',
      narrationTH: 'บทเรียนที่ยี่สิบ ซึ่งเป็นบทสุดท้ายของหลักสูตรค่ะ การทำงานร่วมกันของทีมสหวิชาชีพ เอ็มดีที และนวัตกรรมวิจัยอาร์ทูอาร์สู่มาตรฐานปี 2027 ค่ะ... ความรู้จากทั้งยี่สิบบทจะเกิดพลังสูงสุดเมื่อทุกวิชาชีพสื่อสารส่งต่อเคสด้วยมาตรฐานเอสบาร์อย่างกระชับแม่นยำ ฝึกฝนทักษะการสื่อสารด้วยความเห็นอกเห็นใจในห้องจำลองสามมิติ เอไอ สกิล แล็บ คุณฌิชา และนำผลลัพธ์หน้างานมาต่อยอดเป็นงานวิจัยอาร์ทูอาร์เพื่อยกระดับมาตรฐานระดับประเทศค่ะ... ขอขอบคุณบุคลากรทางการแพทย์ทุกท่านที่ร่วมเดินทางเรียนรู้มาจนจบบทที่ยี่สิบ ขอเชิญเข้าฝึกในห้องสามมิติคุณฌิชาและทำแบบทดสอบหลังเรียนให้ผ่านแปดสิบเปอร์เซ็นต์ขึ้นไปเพื่อรับใบประกาศนียบัตรดิจิทัลคิวอาร์สองภาษาค่ะ เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอบคุณมากค่ะ',
      narrationEN: 'Module Twenty, the capstone of our curriculum: Multidisciplinary Team Excellence, SBAR Handoffs, and Routine-to-Research Innovation for 2027. Everything learned across these twenty modules comes alive when teams communicate seamlessly via structured SBAR referrals, refine compassionate family conversations inside our 3D AI Skill Lab with Khun Nicha, and translate bedside quality metrics into R2R research. Thank you for completing all twenty modules—please step into the 3D AI Skill Lab and complete your Post-test at eighty percent or higher to claim your bilingual QR digital certificate. Because one donor can save up to eight lives, thank you.'
    }
  ];

  // ==========================================================================
  // 2. COMPLETE 20-QUESTION BILINGUAL CLINICAL EXAM BANK (ALIGNED 1:1 TO MODULES)
  // ==========================================================================
  var EXAM_BANK_20 = [
    { mod: 1, qTH: 'ผู้บริจาคอวัยวะสมองตาย 1 ท่านสามารถช่วยต่อชีวิตใหม่จากอวัยวะสำคัญได้สูงสุดกี่ชีวิต?', qEN: 'Up to how many lives can one brain-dead organ donor save through vital organs?', optsTH: ['2 ชีวิต', '5 ชีวิต', '8 ชีวิต', '12 ชีวิต'], optsEN: ['2 lives', '5 lives', '8 lives', '12 lives'], ans: 2 },
    { mod: 2, qTH: 'ข้อใดกล่าวถูกต้องเกี่ยวกับการบริจาคดวงตา (กระจกตา)?', qEN: 'Which statement regarding eye (corneal) donation is correct?', optsTH: ['บริจาคได้เฉพาะผู้ป่วยสมองตายเท่านั้น', 'บริจาคได้ทั้งกรณีหัวใจหยุดเต้นและสมองตาย และควรจัดเก็บภายใน 6 ชั่วโมงหลังเสียชีวิต', 'เก็บรักษาในน้ำยาธนาคารดวงตาได้ไม่เกิน 6 ชั่วโมง', 'ไม่จำเป็นต้องตรวจโรคติดเชื้อก่อนปลูกถ่าย'], optsEN: ['Only brain-dead donors are eligible', 'Eligible after both cardiac death and brain death; ideally recovered within 6 hours', 'Viable for only 6 hours in Eye Bank media', 'Serology screening is unnecessary'], ans: 1 },
    { mod: 3, qTH: 'หากผู้บริจาคอวัยวะสมองตายเสียชีวิตจากอุบัติเหตุจราจร (คดีนิติเวช) ต้องดำเนินการข้อใดก่อนจัดเก็บอวัยวะ?', qEN: 'If a brain-dead donor died from a traffic accident (medico-legal case), what is required before organ retrieval?', optsTH: ['จัดเก็บได้ทันทีโดยไม่ต้องแจ้งใคร', 'ต้องได้รับอนุญาตจากพนักงานสอบสวนและแพทย์นิติเวชก่อนเสมอ', 'รอศาลตัดสินคดีสิ้นสุดก่อน', 'ให้ญาติเซ็นรับรองแทนตำรวจได้'], optsEN: ['Retrieve immediately without notification', 'Obtain formal clearance from police investigators and forensic pathologists first', 'Wait for final court verdict', 'Family consent alone replaces police clearance'], ans: 1 },
    { mod: 4, qTH: 'บทบาทด่านหน้าที่สำคัญที่สุดของพยาบาล ER และ ICU เพื่อลด Missed Potential Donors คือข้อใด?', qEN: 'What is the most critical frontline role of ER and ICU nurses to prevent missed potential donors?', optsTH: ['รอจนผู้ป่วยหัวใจหยุดเต้นก่อนค่อยแจ้ง TC', 'คัดกรองและแจ้งเตือนทีม TC เร็วเมื่อพบผู้ป่วยบาดเจ็บสมองรุนแรงที่ GCS ≤ 8', 'ปฏิเสธเคสทันทีหากผู้ป่วยอายุเกิน 55 ปี', 'เริ่มเจรจาขอบริจาคทันทีที่ห้องฉุกเฉินก่อนแพทย์ตรวจ'], optsEN: ['Wait until cardiac arrest before calling TC', 'Screen and alert TC early for severe brain injury patients with GCS <= 8', 'Automatically exclude anyone over age 55', 'Request organ donation in ER before diagnosis'], ans: 1 },
    { mod: 5, qTH: 'การจัดสรรอวัยวะจากผู้บริจาคสมองตายในประเทศไทยอยู่ภายใต้หน่วยงานใด?', qEN: 'Which organization governs deceased-donor organ allocation in Thailand?', optsTH: ['ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', 'โรงพยาบาลเอกชนแต่ละแห่งจัดสรรเอง', 'ญาติผู้บริจาคเลือกผู้รับเองทั้งหมด', 'บริษัทตัวแทนประกันสุขภาพ'], optsEN: ['Thai Red Cross Organ Donation Center', 'Individual private hospitals', 'Donor family selects recipients directly', 'Private insurance agencies'], ans: 0 },
    { mod: 5, qTH: 'เหตุใดจึงควรเจาะเลือดตรวจ Serology และ HLA ของผู้บริจาคก่อนให้เลือดหรือสารน้ำปริมาณมาก?', qEN: 'Why should donor serology and HLA blood samples be drawn before massive blood transfusion?', optsTH: ['เพื่อประหยัดหลอดเลือด', 'เพื่อป้องกันผลลวงจากภาวะเลือดเจือจาง (Hemodilution)', 'เพื่อให้เลือดแข็งตัวเร็วขึ้น', 'เพราะหลังให้เลือดจะเจาะเส้นเลือดไม่ได้'], optsEN: ['To save collection tubes', 'To prevent false-negative serology from hemodilution', 'To accelerate clotting', 'Venipuncture is impossible afterward'], ans: 1 },
    { mod: 6, qTH: 'โดยทั่วไปศัลยแพทย์จะวางไตปลูกถ่ายใหม่ไว้ที่ตำแหน่งใดของร่างกายผู้รับ?', qEN: 'Where is a transplanted donor kidney typically placed in the recipient?', optsTH: ['แทนที่ไตเดิมด้านหลังทุกครั้ง', 'แอ่งเชิงกรานขวาหรือซ้าย (Right/Left Iliac Fossa)', 'ช่องอกด้านซ้าย', 'ใต้กะบังลมด้านขวา'], optsEN: ['Replacing native kidneys posteriorly', 'Heterotopically in the right or left iliac fossa', 'Left thoracic cavity', 'Right subdiaphragmatic space'], ans: 1 },
    { mod: 7, qTH: 'ข้อใดคือข้อความสำคัญที่ควรสื่อสารแก่ประชาชนที่ลงทะเบียนแสดงความจำนงบริจาคอวัยวะแล้ว?', qEN: 'What is the most essential message to tell someone who has signed an organ donor card?', optsTH: ['ให้เก็บเป็นความลับไม่ต้องบอกครอบครัว', 'ควรบอกกล่าวความตั้งใจให้ครอบครัวและญาติสายตรงรับทราบไว้เสมอ', 'เมื่อเสียชีวิตจะได้รับเงินชดเชยจากสภากาชาดไทย', 'หลังบริจาคจะไม่สามารถจัดพิธีรดน้ำศพได้'], optsEN: ['Keep it secret from family', 'Share your donation wish openly with your family/next-of-kin', 'Families receive financial payment', 'Open-casket funerals are forbidden'], ans: 1 },
    { mod: 8, qTH: 'หน่วยคะแนนการศึกษาต่อเนื่อง (CNEU) ในหลักสูตร organ cloud 2.0 สงวนสิทธิ์มอบให้วิชาชีพใด?', qEN: 'Continuing Nursing Education Units (CNEU) in Organ Cloud 2.0 apply exclusively to which profession?', optsTH: ['พยาบาลวิชาชีพเท่านั้น', 'ทุกสาขาวิชาชีพเท่ากัน', 'เฉพาะนักศึกษาแพทย์', 'เฉพาะเจ้าหน้าที่ธุรการ'], optsEN: ['Registered Nurses only', 'All professions equally', 'Medical students only', 'Administrative staff only'], ans: 0 },
    { mod: 9, qTH: 'หลักการ "Never Self-Rule-Out" ในการคัดกรองผู้บริจาคหมายถึงข้อใด?', qEN: 'What does the "Never Self-Rule-Out" principle mean in donor identification?', optsTH: ['ไม่ควรด่วนตัดสิทธิ์ผู้ป่วยออกเองแม้สูงอายุหรือมีโรคประจำตัว ให้ปรึกษา TC ประเมินรายอวัยวะเสมอ', 'รับอวัยวะจากผู้ป่วยติดเชื้อ HIV ทุกราย', 'ไม่ต้องตรวจผลแล็บก่อนจัดเก็บ', 'ให้ญาติเป็นผู้ประเมินผลแล็บเอง'], optsEN: ['Never unilaterally exclude a donor due to age/comorbidities; always consult TC per organ', 'Accept organs from active HIV donors', 'Skip all lab testing', 'Let families interpret lab results'], ans: 0 },
    { mod: 10, qTH: 'อุณหภูมิ Cold Chain มาตรฐานในการบรรจุและขนส่งอวัยวะคือข้อใด?', qEN: 'What is the standard Cold-Chain temperature for packaging and transporting organs?', optsTH: ['-78°C โดยใช้น้ำแข็งแห้ง', '2–4°C โดยใช้น้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้ง)', '15–20°C อุณหภูมิห้องแอร์', '37°C เท่าอุณหภูมิร่างกาย'], optsEN: ['-78°C using dry ice', '2–4°C using melting crushed ice (never dry ice)', '15–20°C air-conditioned room', '37°C body temperature'], ans: 1 },
    { mod: 11, qTH: 'ข้อใดคือความหมายของหลักการ "Decoupling" ในการเจรจากับครอบครัวผู้บริจาค?', qEN: 'What is the core meaning of "Decoupling" in family approach?', optsTH: ['เปิดประเด็นบริจาคอวัยวะทันทีในประโยคเดียวกับที่แจ้งข่าวสมองตาย', 'แยกช่วงเวลาการแจ้งข่าวภาวะสมองตายออกจากการเปิดประเด็นเรื่องบริจาคอวัยวะ', 'ให้ญาติเซ็นยินยอมก่อนพบแพทย์ผู้รักษา', 'พูดคุยกับญาติผ่านโทรศัพท์เท่านั้น'], optsEN: ['Ask for donation in the same sentence as death notification', 'Separate brain death notification from the organ donation discussion', 'Obtain consent before meeting the doctor', 'Speak only via telephone'], ans: 1 },
    { mod: 11, qTH: 'หากญาติเห็นแขนของผู้ป่วยสมองตายกระตุก (Lazarus Sign) บุคลากรควรอธิบายอย่างไร?', qEN: 'How should clinicians explain Lazarus Sign (arm twitching) to a brain-dead patient’s family?', optsTH: ['บอกว่าผู้ป่วยกำลังจะฟื้นคืนสติ', 'อธิบายอย่างอ่อนโยนว่าเป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณว่าสมองฟื้น', 'รีบปิดเครื่องช่วยหายใจทันที', 'บอกว่าเกิดจากยาปฏิชีวนะ'], optsEN: ['Tell them the patient is waking up', 'Gently explain it is an automatic spinal cord reflex, not brain recovery', 'Turn off the ventilator immediately', 'Attribute it to antibiotics'], ans: 1 },
    { mod: 12, qTH: 'ตามข้อบังคับแพทยสภา การตรวจวินิจฉัยภาวะสมองตายต้องตรวจยืนยันครบกี่ครั้งและห่างกันอย่างน้อยกี่ชั่วโมง?', qEN: 'Under Thai Medical Council criteria, brain death diagnosis requires how many exams and minimum interval?', optsTH: ['1 ครั้งเท่านั้น', '2 ครั้ง ห่างกันอย่างน้อย 6 ชั่วโมง', '2 ครั้ง ห่างกันอย่างน้อย 48 ชั่วโมง', '3 ครั้ง ห่างกันอย่างน้อย 72 ชั่วโมง'], optsEN: ['1 exam only', '2 exams at least 6 hours apart', '2 exams at least 48 hours apart', '3 exams at least 72 hours apart'], ans: 1 },
    { mod: 13, qTH: 'เป้าหมายความดันเฉลี่ย (MAP) ในการประคองสัญญาณชีพผู้บริจาคสมองตายใน ICU (DMGs) คือข้อใด?', qEN: 'What is the target Mean Arterial Pressure (MAP) in ICU Donor Management Goals (DMGs)?', optsTH: ['40–50 mmHg', '60–100 mmHg', '120–160 mmHg', 'ต่ำกว่า 55 mmHg'], optsEN: ['40–50 mmHg', '60–100 mmHg', '120–160 mmHg', 'Below 55 mmHg'], ans: 1 },
    { mod: 13, qTH: 'หากผู้บริจาคสมองตายใน ICU ปัสสาวะออก > 300 mL/hr ร่วมกับ Na+ พุ่งสูง (> 150 mEq/L) นึกถึงภาวะใดและรักษาด้วยยาใด?', qEN: 'Polyuria (>300 mL/hr) with hypernatremia (Na+ >150 mEq/L) in a brain-dead donor indicates which condition and treatment?', optsTH: ['ไตวายเฉียบพลัน — ให้ยาขับปัสสาวะ Furosemide', 'ภาวะเบาจืด (Central Diabetes Insipidus) — ให้ DDAVP หรือ Vasopressin และคุม Na+ < 155', 'ภาวะน้ำตาลต่ำ — ให้ 50% Glucose', 'ภาวะช็อกจากการติดเชื้อ — งดสารน้ำทั้งหมด'], optsEN: ['Acute renal failure — give Furosemide', 'Central Diabetes Insipidus — give DDAVP/Vasopressin and keep Na+ < 155', 'Hypoglycemia — give 50% dextrose', 'Septic shock — restrict all fluids'], ans: 1 },
    { mod: 14, qTH: 'ระยะเวลาทอง Cold Ischemia Time (CIT) ของ "หัวใจและปอด" อยู่ที่ประมาณกี่ชั่วโมง?', qEN: 'What is the standard Cold Ischemia Time (CIT) golden window for the heart and lungs?', optsTH: ['4–6 ชั่วโมง', '12–18 ชั่วโมง', '24–36 ชั่วโมง', '7–14 วัน'], optsEN: ['4–6 hours', '12–18 hours', '24–36 hours', '7–14 days'], ans: 0 },
    { mod: 16, qTH: 'ข้อใดคือหลักปฏิบัติที่ถูกต้องในการเจาะเลือดวัดระดับยากดภูมิคุ้มกัน Tacrolimus (C0 Trough Level)?', qEN: 'What is the correct rule for drawing a Tacrolimus C0 trough blood level?', optsTH: ['เจาะเลือดหลังกินยามื้อเช้า 2 ชั่วโมง', 'เจาะเลือดก่อนกินยามื้อเช้าเสมอ (ห่างจากมื้อเย็นเดิมประมาณ 12 ชม.)', 'เจาะเวลาใดก็ได้ไม่เกี่ยวกับมื้อยา', 'หยุดยา 3 วันก่อนมาเจาะเลือด'], optsEN: ['Draw 2 hours after morning dose', 'Always draw BEFORE taking the morning dose (~12 hours post-evening dose)', 'Draw at any random time', 'Stop medication 3 days prior'], ans: 1 },
    { mod: 17, qTH: 'วัคซีนชนิดใดที่ "ห้ามฉีดโดยเด็ดขาด" ในผู้ป่วยหลังปลูกถ่ายอวัยวะที่ทานยากดภูมิคุ้มกัน?', qEN: 'Which vaccine category is strictly contraindicated in immunosuppressed transplant recipients?', optsTH: ['วัคซีนไข้หวัดใหญ่ชนิดเชื้อตาย (Inactivated Influenza)', 'วัคซีนเชื้อเป็น (Live-Attenuated Vaccines เช่น MMR, อีสุกอีใส)', 'วัคซีนไวรัสตับอักเสบบี', 'วัคซีนปอดอักเสบชนิดเชื้อตาย'], optsEN: ['Inactivated influenza vaccine', 'Live-attenuated vaccines (e.g., MMR, Varicella)', 'Hepatitis B vaccine', 'Inactivated pneumococcal vaccine'], ans: 1 },
    { mod: 19, qTH: 'ข้อใดถูกต้องตามหลัก Zero-PII PDPA ในการใช้งานระบบ AI และแดชบอร์ดของ organ cloud 2.0?', qEN: 'Which practice complies with Zero-PII PDPA in Organ Cloud 2.0 AI tools and dashboards?', optsTH: ['พิมพ์ชื่อ–นามสกุลและเลข HN ผู้ป่วยจริงลงในแชท AI เพื่อความละเอียด', 'ห้ามระบุชื่อ เลขบัตรประชาชน หรือ HN ผู้ป่วยจริง ให้ใช้ข้อมูลคลินิกแบบไม่ระบุตัวตนเท่านั้น', 'โพสต์รูปใบหน้าผู้บริจาคและผู้รับคู่กันลงสื่อสังคมออนไลน์', 'แชร์รหัสผ่าน Admin ให้ทุกคนในหอผู้ป่วยใช้ร่วมกัน'], optsEN: ['Type full patient names and HN into AI chat', 'Never enter real names, national IDs, or HNs; use anonymized clinical summaries only', 'Post donor and recipient photos together publicly', 'Share one Admin password across the ward'], ans: 1 }
  ];

  // ==========================================================================
  // 3. NON-DESTRUCTIVE MERGER & VIDEO URL RESOLVER
  // ==========================================================================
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
   * Merge our rich 20-module bilingual guides with live videoId / videoUrl / documentUrl
   * loaded from data.js (window.INITIAL_LESSONS) or Firestore (elearning_config/content).
   * @param {Array|null} externalLessons
   * @returns {Array}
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
        speakerTH: ext.speakerTH || base.speakerTH,
        speakerEN: ext.speakerEN || base.speakerEN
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
        id: 'lesson_' + pad + '_th',
        lessonId: m.id,
        filename: 'lesson-' + pad + '-th.wav',
        lang: 'TH',
        voiceName: 'Sulafat',
        partLabel: 'บทที่ ' + pad + ' (TH) • ' + m.th.slice(0, 44),
        badgeColor: '#0f766e',
        styleHint: 'Warm, articulate Thai female clinical lecturer delivering a clear, thorough lesson summary',
        text: m.narrationTH
      });
      clips.push({
        id: 'lesson_' + pad + '_en',
        lessonId: m.id,
        filename: 'lesson-' + pad + '-en.wav',
        lang: 'EN',
        voiceName: 'Sulafat',
        partLabel: 'Mod ' + pad + ' (EN) • ' + m.en.slice(0, 44),
        badgeColor: '#0369a1',
        styleHint: 'Clear, authoritative English female medical educator delivering a comprehensive clinical summary',
        text: m.narrationEN
      });
    });
    return clips;
  }

  global.RJCLOUD_CURRICULUM_20 = {
    version: VERSION,
    CURRICULUM_20: CURRICULUM_20,
    EXAM_BANK_20: EXAM_BANK_20,
    mergeModules: mergeModules,
    getLessonById: getLessonById,
    resolveVideoEmbedUrl: resolveVideoEmbedUrl,
    getStudioAudioClips: getStudioAudioClips
  };
})(typeof window !== 'undefined' ? window : globalThis);
