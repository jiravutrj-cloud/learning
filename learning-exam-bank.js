/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy (learn.coerj.com)
 * File: learning-exam-bank.js (v2027.210 • 40-Question Bilingual Pre/Post Exam Bank + Admin Editor)
 * Public Export: window.RJCLOUD_EXAM_BANK
 *
 * Capabilities:
 *   1. 40 Fresh Bilingual Clinical Questions (TH/EN) mapped 2:1 across all 20 Modules:
 *      - Q01–Q20 (set: 'pretest')  : 20 Diagnostic Baseline Questions (1 per module 1–20)
 *      - Q21–Q40 (set: 'posttest') : 20 Applied Clinical Mastery Questions (1 per module 1–20)
 *      - Includes detailed clinical rationales (expTH / expEN) for every item
 *   2. Real-Time Admin Sync via Firestore:
 *      - Document: artifacts/rjcloud-organ-2027/public/data/elearning_config/exams
 *      - Admin can edit questions, choices, correct answers, rationales, Pre/Post mode,
 *        passing percentage, add/delete items, and Export/Import JSON
 *   3. Drop-in Visual Admin Exam Editor (`mountAdminEditor`) — zero alert()/confirm()
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.210-exam-bank-40-admin-sync';
  var FIRESTORE_APP_ID = 'rjcloud-organ-2027';
  var LOCAL_CACHE_KEY = 'rjcloud_exam_bank_cache_v210';

  var DEFAULT_CONFIG = {
    mode: 'split_20_20', // 'split_20_20' (Pre 20 + Post 20) | 'all_40' (All 40 active)
    passPercent: 80,
    shuffleQuestions: false,
    showRationaleAfterPost: true
  };

  // ==========================================================================
  // 1. 40 FRESH BILINGUAL CLINICAL QUESTIONS (2 PER MODULE x 20 MODULES)
  //    Q01–Q20: PRE-TEST (Baseline Core) | Q21–Q40: POST-TEST (Clinical Mastery)
  // ==========================================================================
  var DEFAULT_EXAM_BANK_40 = [
    // ---------------- PRE-TEST SET (Q01–Q20 • MODULES 1–20) ----------------
    {
      id: 'Q01', mod: 1, set: 'pretest', active: true,
      qTH: 'ผู้บริจาคอวัยวะภาวะสมองตาย 1 ท่าน สามารถช่วยต่อชีวิตใหม่จากอวัยวะสำคัญได้สูงสุดกี่ชีวิต?',
      qEN: 'Up to how many lives can one brain-dead organ donor save through vital organs?',
      optsTH: ['2 ชีวิต', '5 ชีวิต', '8 ชีวิต', '12 ชีวิต'],
      optsEN: ['2 lives', '5 lives', '8 lives', '12 lives'],
      ans: 2,
      expTH: 'อวัยวะสำคัญ 8 ชีวิต ได้แก่ หัวใจ 1 ปอด 2 ตับ 1 ไต 2 ตับอ่อน 1 และลำไส้เล็ก 1 พร้อมกระจกตาและเนื้อเยื่ออีกหลายสิบราย (บทที่ 1)',
      expEN: 'Up to 8 vital-organ lives (heart, 2 lungs, liver, 2 kidneys, pancreas, small intestine) plus dozens via corneas and tissues (Module 1).'
    },
    {
      id: 'Q02', mod: 2, set: 'pretest', active: true,
      qTH: 'ข้อใดกล่าวถูกต้องเกี่ยวกับผู้ที่มีสิทธิ์บริจาคดวงตา (กระจกตา) และกรอบเวลาทองในการจัดเก็บ?',
      qEN: 'Which statement accurately describes eligibility and the golden retrieval window for eye (corneal) donation?',
      optsTH: [
        'บริจาคได้เฉพาะผู้ป่วยภาวะสมองตายเท่านั้น และต้องจัดเก็บภายใน 1 ชั่วโมง',
        'บริจาคได้ทั้งกรณีหัวใจหยุดเต้นและสมองตาย และควรจัดเก็บภายใน 6 ชั่วโมงหลังเสียชีวิต',
        'บริจาคได้เฉพาะผู้เสียชีวิตอายุต่ำกว่า 30 ปีเท่านั้น',
        'จัดเก็บได้ภายใน 72 ชั่วโมงโดยไม่ต้องแช่เย็น'
      ],
      optsEN: [
        'Only brain-dead donors are eligible, and recovery must occur within 1 hour',
        'Eligible after both cardiac death and brain death, ideally recovered within 6 hours post-mortem',
        'Only donors under 30 years old are eligible',
        'Can be recovered up to 72 hours without cooling'
      ],
      ans: 1,
      expTH: 'ดวงตาสามารถบริจาคได้ทั้งกรณีหัวใจหยุดเต้นและสมองตาย ควรจัดเก็บภายใน 6 ชั่วโมงหลังเสียชีวิตเพื่อให้เซลล์กระจกตายังใส (บทที่ 2)',
      expEN: 'Corneas can be donated after cardiac death or brain death, ideally recovered within 6 hours to preserve endothelial clarity (Module 2).'
    },
    {
      id: 'Q03', mod: 3, set: 'pretest', active: true,
      qTH: 'หากผู้บริจาคอวัยวะสมองตายเสียชีวิตจากอุบัติเหตุจราจร (คดีนิติเวช) ต้องดำเนินการข้อใดก่อนจัดเก็บอวัยวะ?',
      qEN: 'If a brain-dead organ donor died from a traffic accident (medico-legal case), what is mandatory prior to retrieval?',
      optsTH: [
        'จัดเก็บอวัยวะได้ทันทีโดยไม่ต้องแจ้งหน่วยงานภายนอก',
        'ต้องได้รับอนุญาตจากพนักงานสอบสวนและแพทย์นิติเวชก่อนเสมอ',
        'ต้องรอคำพิพากษาศาลชั้นต้นสิ้นสุดก่อน',
        'ใช้ใบยินยอมจากญาติแทนการอนุญาตของพนักงานสอบสวนได้'
      ],
      optsEN: [
        'Proceed immediately without external clearance',
        'Obtain formal clearance from police investigators and forensic pathologists first',
        'Wait for the final court verdict',
        'Next-of-kin consent replaces police and forensic clearance'
      ],
      ans: 1,
      expTH: 'กรณีอุบัติเหตุหรือคดีความต้องได้รับอนุญาตจากพนักงานสอบสวนและแพทย์นิติเวชก่อนจัดเก็บอวัยวะทุกครั้งตามกฎหมายไทย (บทที่ 3)',
      expEN: 'All trauma or medico-legal cases require formal clearance from police investigators and forensic pathologists before retrieval (Module 3).'
    },
    {
      id: 'Q04', mod: 4, set: 'pretest', active: true,
      qTH: 'บทบาทด่านหน้าที่สำคัญที่สุดของพยาบาลห้องฉุกเฉิน (ER) และไอซียู (ICU) เพื่อลด Missed Potential Donors คือข้อใด?',
      qEN: 'What is the most critical frontline role of ER and ICU nurses in preventing missed potential donors?',
      optsTH: [
        'รอจนผู้ป่วยหัวใจหยุดเต้นแล้วค่อยแจ้งทีมประสานงาน',
        'คัดกรองและแจ้งเตือนทีม TC ตั้งแต่ระยะแรกเมื่อพบผู้ป่วยบาดเจ็บสมองรุนแรงที่ GCS ≤ 8',
        'ปฏิเสธเคสทันทีหากผู้ป่วยมีอายุมากกว่า 55 ปี',
        'เจรจาขอบริจาคอวัยวะทันทีในห้องฉุกเฉินก่อนแพทย์วินิจฉัย'
      ],
      optsEN: [
        'Wait until cardiac arrest occurs before calling the TC team',
        'Screen and refer early to TC upon identifying severe brain injury patients with GCS <= 8',
        'Automatically exclude patients older than 55 years',
        'Request organ donation in the ER before medical diagnosis'
      ],
      ans: 1,
      expTH: 'พยาบาล ER/ICU คือด่านหน้าในการคัดกรองผู้ป่วยบาดเจ็บสมองรุนแรงที่มี GCS ≤ 8 เพื่อแจ้งเตือนทีม TC ตั้งแต่ระยะแรก (บทที่ 4)',
      expEN: 'ER and ICU nurses drive early identification and referral of severe brain injury patients with GCS <= 8 to TC teams (Module 4).'
    },
    {
      id: 'Q05', mod: 5, set: 'pretest', active: true,
      qTH: 'หน่วยงานกลางที่ทำหน้าที่จัดสรรอวัยวะจากผู้บริจาคสมองตายอย่างโปร่งใส 100% ในประเทศไทยคือหน่วยงานใด?',
      qEN: 'Which national body transparently manages 100% of deceased-donor organ allocation in Thailand?',
      optsTH: [
        'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย',
        'โรงพยาบาลเอกชนแต่ละแห่งจัดสรรกันเอง',
        'ครอบครัวผู้บริจาคเป็นผู้เลือกผู้รับเองทั้งหมด',
        'บริษัทตัวแทนประกันสุขภาพ'
      ],
      optsEN: [
        'Thai Red Cross Organ Donation Center',
        'Individual private hospitals independently',
        'Donor families directly selecting recipients',
        'Health insurance agencies'
      ],
      ans: 0,
      expTH: 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย จัดสรรอวัยวะตามหมู่เลือด ABO ความเข้ากันได้ของเนื้อเยื่อ HLA ความเร่งด่วน และระยะเวลารอคอย (บทที่ 5)',
      expEN: 'The Thai Red Cross Organ Donation Center allocates all organs by ABO compatibility, HLA match, urgency, and waiting time (Module 5).'
    },
    {
      id: 'Q06', mod: 6, set: 'pretest', active: true,
      qTH: 'ในการผ่าตัดปลูกถ่ายไต โดยทั่วไปศัลยแพทย์จะวางไตปลูกถ่ายใหม่ไว้ที่ตำแหน่งใดของร่างกายผู้รับ?',
      qEN: 'Where is a transplanted donor kidney typically placed surgically in the recipient?',
      optsTH: [
        'ตัดไตเดิมด้านหลังออกแล้ววางแทนที่เดิมทุกครั้ง',
        'แอ่งเชิงกรานขวาหรือซ้าย (Right/Left Iliac Fossa) โดยทั่วไปไม่ต้องผ่าตัดไตเดิมออก',
        'ช่องอกด้านซ้ายใกล้หัวใจ',
        'ใต้กะบังลมด้านขวาติดกับตับ'
      ],
      optsEN: [
        'Always replacing the native kidneys posteriorly',
        'Heterotopically in the right or left iliac fossa, usually leaving native kidneys intact',
        'Inside the left thoracic cavity',
        'Directly beneath the right diaphragm'
      ],
      ans: 1,
      expTH: 'ศัลยแพทย์วางไตปลูกถ่ายแบบ Heterotopic ที่แอ่งเชิงกรานขวาหรือซ้าย เพื่อต่อหลอดเลือด Iliac และท่อไตเข้ากระเพาะปัสสาวะได้สะดวก (บทที่ 6)',
      expEN: 'The donor kidney is placed heterotopically in the right or left iliac fossa; native kidneys typically remain in place (Module 6).'
    },
    {
      id: 'Q07', mod: 7, set: 'pretest', active: true,
      qTH: 'ข้อความสำคัญที่สุดที่ควรรณรงค์แก่ประชาชนที่ลงทะเบียนแสดงความจำนงบริจาคอวัยวะแล้วในประเทศไทยคือข้อใด?',
      qEN: 'What is the most essential message to share with individuals who have registered an organ donor card in Thailand?',
      optsTH: [
        'ให้เก็บเป็นความลับส่วนตัวไม่ต้องบอกครอบครัว',
        'ควรบอกกล่าวความตั้งใจให้ครอบครัวและญาติสายตรงรับทราบไว้เสมอ',
        'เมื่อเสียชีวิตครอบครัวจะได้รับเงินตอบแทนเป็นค่าชดเชย',
        'หลังบริจาคจะไม่สามารถจัดพิธีรดน้ำศพตามประเพณีได้'
      ],
      optsEN: [
        'Keep the registration private without telling relatives',
        'Openly inform family members and next-of-kin of your wish to donate',
        'The family will receive direct monetary payment upon death',
        'Traditional open-casket funerals are no longer allowed'
      ],
      ans: 1,
      expTH: 'กุญแจสำคัญในบริบทไทยคือการบอกกล่าวเจตนาแก่ครอบครัว เพราะทายาทโดยธรรมคือผู้ร่วมตัดสินใจลงนามยินยอมในวาระสุดท้าย (บทที่ 7)',
      expEN: 'Sharing one’s wish with next-of-kin is vital because families play the decisive role in providing legal consent (Module 7).'
    },
    {
      id: 'Q08', mod: 8, set: 'pretest', active: true,
      qTH: 'หน่วยคะแนนการศึกษาต่อเนื่อง (CNEU) ของหลักสูตร organ cloud 2.0 สงวนสิทธิ์มอบให้วิชาชีพใด?',
      qEN: 'Continuing Nursing Education Units (CNEU) in Organ Cloud 2.0 are awarded exclusively to which profession?',
      optsTH: ['พยาบาลวิชาชีพเท่านั้น', 'ทุกสาขาวิชาชีพเท่ากัน', 'เฉพาะนักศึกษาแพทย์', 'เฉพาะเจ้าหน้าที่ธุรการ'],
      optsEN: ['Registered Nurses only', 'All professions equally', 'Medical students only', 'Administrative staff only'],
      ans: 0,
      expTH: 'หน่วยคะแนน CNEU สงวนสิทธิ์สำหรับพยาบาลวิชาชีพที่มีเลขที่ใบอนุญาต ส่วนแพทย์และสหวิชาชีพได้รับใบรับรองชั่วโมงอบรมสมรรถนะคลินิก (บทที่ 8)',
      expEN: 'CNEU credits are exclusively for Registered Nurses; physicians and MDT staff receive certified clinical training hours (Module 8).'
    },
    {
      id: 'Q09', mod: 9, set: 'pretest', active: true,
      qTH: 'หลักการ "Never Self-Rule-Out" ในการคัดกรองผู้บริจาคอวัยวะหมายถึงข้อใด?',
      qEN: 'What does the "Never Self-Rule-Out" principle mean during donor identification?',
      optsTH: [
        'ไม่ควรด่วนตัดสิทธิ์ผู้ป่วยออกเองแม้สูงอายุหรือมีโรคประจำตัว ให้ปรึกษา TC ประเมินเป็นรายอวัยวะเสมอ',
        'รับอวัยวะจากผู้ป่วยติดเชื้อ HIV ทุกรายโดยไม่ต้องคัดกรอง',
        'ไม่ต้องตรวจผลห้องปฏิบัติการก่อนจัดเก็บอวัยวะ',
        'ให้ญาติเป็นผู้ตัดสินใจประเมินผลตรวจเลือดเอง'
      ],
      optsEN: [
        'Never unilaterally exclude a donor due to age or comorbidities; always consult TC to evaluate each organ',
        'Accept organs from active HIV donors without screening',
        'Skip laboratory workup prior to organ procurement',
        'Ask family members to evaluate medical lab results'
      ],
      ans: 0,
      expTH: 'ผู้ป่วยที่สูงอายุหรือมีโรคประจำตัวบางอย่างอาจยังมีอวัยวะบางชิ้น (เช่น ตับหรือไต) ที่สมบูรณ์พอช่วยชีวิตผู้อื่นได้ จึงต้องปรึกษา TC เสมอ (บทที่ 9)',
      expEN: 'Advanced age or controlled comorbidities may still permit life-saving donation of specific organs—always consult TC (Module 9).'
    },
    {
      id: 'Q10', mod: 10, set: 'pretest', active: true,
      qTH: 'อุณหภูมิ Cold Chain มาตรฐานในการบรรจุและขนส่งอวัยวะสำหรับโรงพยาบาลผู้บริจาคคือข้อใด?',
      qEN: 'What is the standard Cold-Chain temperature and cooling method for organ packaging and transportation?',
      optsTH: [
        '-78°C โดยใช้น้ำแข็งแห้ง (Dry Ice)',
        '2–4°C โดยใช้น้ำแข็งบดละลาย (Melting Crushed Ice) และห้ามใช้น้ำแข็งแห้งเด็ดขาด',
        '15–20°C อุณหภูมิห้องปรับอากาศปกติ',
        '37°C เท่าอุณหภูมิร่างกายมนุษย์'
      ],
      optsEN: [
        '-78°C packed with dry ice',
        '2–4°C using melting crushed ice only (dry ice is strictly prohibited)',
        '15–20°C air-conditioned ambient temperature',
        '37°C normal body temperature'
      ],
      ans: 1,
      expTH: 'Cold Chain มาตรฐานคือ 2–4°C ด้วยน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งหรือสัมผัสน้ำแข็งโดยตรงเพราะทำให้เซลล์ตายจากความเย็นจัด (บทที่ 10)',
      expEN: 'Maintain 2–4°C strictly with melting crushed ice; dry ice or direct ice contact causes irreversible cellular freeze injury (Module 10).'
    },
    {
      id: 'Q11', mod: 11, set: 'pretest', active: true,
      qTH: 'หลักการ "Decoupling" ในการสื่อสารกับครอบครัวผู้ป่วยสมองตายหมายถึงข้อใด?',
      qEN: 'What is the core meaning of the "Decoupling" rule in family approach?',
      optsTH: [
        'เปิดประเด็นขอบริจาคอวัยวะทันทีในประโยคเดียวกับที่แจ้งข่าวสมองตาย',
        'แยกช่วงเวลาการแจ้งข่าวภาวะสมองตายออกจากการเปิดประเด็นเรื่องการบริจาคอวัยวะ',
        'ขอให้ญาติเซ็นใบยินยอมก่อนแพทย์จะเข้าพบ',
        'สื่อสารแจ้งข่าวร้ายผ่านทางโทรศัพท์เพื่อประหยัดเวลา'
      ],
      optsEN: [
        'Request organ donation in the very same sentence as death notification',
        'Clearly separate brain death notification from the organ donation discussion',
        'Obtain written consent before the physician speaks with the family',
        'Deliver brain death news by phone to save time'
      ],
      ans: 1,
      expTH: 'กฎทอง Decoupling คือต้องให้ครอบครัวเข้าใจและยอมรับการเสียชีวิตจากภาวะสมองตายก่อน แล้วจึงค่อยเปิดประเด็นบริจาคอวัยวะในจังหวะที่เหมาะสม (บทที่ 11)',
      expEN: 'Decoupling gives families space to understand and acknowledge permanent death before gently raising organ donation (Module 11).'
    },
    {
      id: 'Q12', mod: 12, set: 'pretest', active: true,
      qTH: 'ตามข้อบังคับแพทยสภา การตรวจวินิจฉัยยืนยันภาวะสมองตายต้องตรวจครบกี่ครั้ง และห่างกันอย่างน้อยกี่ชั่วโมง?',
      qEN: 'Under Thai Medical Council criteria, how many examinations and what minimum interval are required to confirm brain death?',
      optsTH: ['1 ครั้งเท่านั้น', '2 ครั้ง ห่างกันอย่างน้อย 6 ชั่วโมง', '2 ครั้ง ห่างกันอย่างน้อย 48 ชั่วโมง', '3 ครั้ง ห่างกันอย่างน้อย 72 ชั่วโมง'],
      optsEN: ['1 examination only', '2 independent examinations separated by at least 6 hours', '2 examinations separated by at least 48 hours', '3 examinations separated by at least 72 hours'],
      ans: 1,
      expTH: 'ข้อบังคับแพทยสภากำหนดให้คณะแพทย์อิสระตรวจประเมินภาวะสมองตายยืนยันครบ 2 ครั้ง ห่างกันอย่างน้อย 6 ชั่วโมง (บทที่ 12)',
      expEN: 'Thai Medical Council standards mandate two independent clinical examinations separated by at least 6 hours (Module 12).'
    },
    {
      id: 'Q13', mod: 13, set: 'pretest', active: true,
      qTH: 'เป้าหมายความดันโลหิตเฉลี่ย (MAP) ในการประคองสัญญาณชีพผู้บริจาคสมองตายในไอซียูตามเกณฑ์ DMGs คือข้อใด?',
      qEN: 'What is the target Mean Arterial Pressure (MAP) under ICU Donor Management Goals (DMGs)?',
      optsTH: ['40–50 mmHg', '60–100 mmHg', '120–160 mmHg', 'ต่ำกว่า 55 mmHg'],
      optsEN: ['40–50 mmHg', '60–100 mmHg', '120–160 mmHg', 'Below 55 mmHg'],
      ans: 1,
      expTH: 'เป้าหมายการไหลเวียนเลือดใน ICU (DMGs) คือคุม MAP 60–100 mmHg และชีพจร 60–120/นาที เพื่อให้เลือดเลี้ยงอวัยวะทุกชิ้นสมบูรณ์ (บทที่ 13)',
      expEN: 'ICU DMGs target MAP 60–100 mmHg and HR 60–120 bpm to maintain optimal organ perfusion before procurement (Module 13).'
    },
    {
      id: 'Q14', mod: 14, set: 'pretest', active: true,
      qTH: 'ระยะเวลาทอง Cold Ischemia Time (CIT) ของ “หัวใจและปอด” อยู่ที่ประมาณกี่ชั่วโมง?',
      qEN: 'What is the standard Cold Ischemia Time (CIT) golden preservation window for the heart and lungs?',
      optsTH: ['4–6 ชั่วโมง', '12–18 ชั่วโมง', '24–36 ชั่วโมง', '7–14 วัน'],
      optsEN: ['4–6 hours', '12–18 hours', '24–36 hours', '7–14 days'],
      ans: 0,
      expTH: 'หัวใจและปอดมีระยะเวลาทอง CIT สั้นที่สุดเพียง 4–6 ชั่วโมง จึงต้องจัดเก็บเป็นลำดับแรกและประสานการขนส่งเร่งด่วน (บทที่ 14)',
      expEN: 'Heart and lungs have the shortest golden CIT window of 4–6 hours, requiring top surgical and transport priority (Module 14).'
    },
    {
      id: 'Q15', mod: 15, set: 'pretest', active: true,
      qTH: 'ลำดับการจัดเก็บอวัยวะในห้องผ่าตัดสำหรับผู้บริจาคหลายระบบ (Multi-Organ Procurement) เรียงตามหลักการใด?',
      qEN: 'How is the surgical retrieval sequence ordered during multi-organ procurement?',
      optsTH: [
        'จัดเก็บไตก่อน แล้วค่อยจัดเก็บหัวใจและปอดเป็นลำดับสุดท้าย',
        'เรียงจากอวัยวะที่เวลาทอง CIT สั้นที่สุดก่อน: หัวใจและปอด → ตับ → ตับอ่อน/ลำไส้ → ไต → ดวงตา/เนื้อเยื่อ',
        'จัดเก็บดวงตาและผิวหนังก่อนเปิดช่องอก',
        'ไม่มีลำดับมาตรฐาน ขึ้นอยู่กับความสะดวกของแต่ละทีม'
      ],
      optsEN: [
        'Kidneys first, followed by heart and lungs last',
        'Shortest to longest CIT: Heart & Lungs -> Liver -> Pancreas/Intestine -> Kidneys -> Eyes/Tissues',
        'Corneas and skin before opening the thorax',
        'No standard order; purely ad-hoc'
      ],
      ans: 1,
      expTH: 'ลำดับจัดเก็บอวัยวะเรียงตามเวลาทอง CIT จากสั้นไปยาว เริ่มจากทีมทรวงอก (หัวใจ–ปอด) ต่อด้วยตับ ตับอ่อน ลำไส้ ไต และปิดท้ายด้วยดวงตา/เนื้อเยื่อ (บทที่ 15)',
      expEN: 'Retrieval proceeds from shortest to longest CIT: thoracic organs first, then abdominal organs, and finally corneas and tissues (Module 15).'
    },
    {
      id: 'Q16', mod: 16, set: 'pretest', active: true,
      qTH: 'หลักปฏิบัติที่ถูกต้องในการเจาะเลือดวัดระดับยากดภูมิคุ้มกัน Tacrolimus (C0 Trough Level) คือข้อใด?',
      qEN: 'What is the correct rule for drawing a Tacrolimus C0 trough blood level?',
      optsTH: [
        'เจาะเลือดหลังรับประทานยามื้อเช้าไปแล้ว 2 ชั่วโมง',
        'เจาะเลือด “ก่อนรับประทานยามื้อเช้า” เสมอ (ห่างจากมื้อเย็นเดิมประมาณ 12 ชม.)',
        'เจาะเลือดเวลาใดก็ได้โดยไม่ขึ้นกับเวลากินยา',
        'หยุดกินยากดภูมิคุ้มกัน 3 วันก่อนมาเจาะเลือด'
      ],
      optsEN: [
        'Draw blood 2 hours after taking the morning dose',
        'Always draw blood strictly BEFORE taking the morning dose (~12 hours post-evening dose)',
        'Draw at any random time regardless of dosing',
        'Stop immunosuppressants 3 days prior to the lab visit'
      ],
      ans: 1,
      expTH: 'C0 Trough Level คือระดับยาต่ำสุดก่อนกินยามื้อถัดไป ต้องให้ผู้ป่วยพกยามื้อเช้ามาด้วยแต่กินหลังเจาะเลือดเสร็จเท่านั้น (บทที่ 16)',
      expEN: 'C0 trough measures baseline pre-dose concentration—patients must hold their morning dose until immediately after blood draw (Module 16).'
    },
    {
      id: 'Q17', mod: 17, set: 'pretest', active: true,
      qTH: 'วัคซีนประเภทใดที่ “ห้ามฉีดโดยเด็ดขาด” ในผู้ป่วยหลังปลูกถ่ายอวัยวะที่รับประทานยากดภูมิคุ้มกัน?',
      qEN: 'Which category of vaccines is strictly contraindicated in immunosuppressed transplant recipients?',
      optsTH: [
        'วัคซีนไข้หวัดใหญ่ชนิดเชื้อตาย (Inactivated Influenza)',
        'วัคซีนชนิดเชื้อเป็นอ่อนฤทธิ์ (Live-Attenuated Vaccines เช่น MMR, อีสุกอีใส, ไข้เหลือง)',
        'วัคซีนไวรัสตับอักเสบบี (Hepatitis B)',
        'วัคซีนป้องกันปอดอักเสบชนิดเชื้อตาย'
      ],
      optsEN: [
        'Inactivated seasonal influenza vaccine',
        'Live-attenuated vaccines (e.g., MMR, Varicella, Yellow Fever)',
        'Hepatitis B vaccine',
        'Inactivated pneumococcal vaccine'
      ],
      ans: 1,
      expTH: 'ผู้ป่วยที่กินยากดภูมิคุ้มกันสามารถฉีดวัคซีนเชื้อตายได้ แต่ห้ามฉีดวัคซีนเชื้อเป็น (Live-Attenuated) เด็ดขาดเพราะเสี่ยงติดเชื้อรุนแรง (บทที่ 17)',
      expEN: 'Inactivated vaccines are safe and encouraged, whereas live-attenuated vaccines carry severe infection risk and are contraindicated (Module 17).'
    },
    {
      id: 'Q18', mod: 18, set: 'pretest', active: true,
      qTH: 'นอกจากอวัยวะหลัก 8 ชนิด ข้อใดคือ “เนื้อเยื่อ” ที่สามารถบริจาคเข้าธนาคารเนื้อเยื่อเพื่อช่วยเหลือผู้ป่วยได้อีกหลายสิบราย?',
      qEN: 'Beyond the 8 vital organs, which human tissues can be donated to tissue banks to heal dozens more patients?',
      optsTH: [
        'ลิ้นหัวใจ กระดูก เส้นเอ็น ผิวหนัง และกระจกตา',
        'เส้นผมและเล็บเท่านั้น',
        'เฉพาะเม็ดเลือดขาวในไขกระดูกหลังหัวใจหยุดเต้น',
        'เนื้อเยื่อไม่สามารถบริจาคได้หลังเสียชีวิต'
      ],
      optsEN: [
        'Heart valves, bone, tendons, skin, and corneas',
        'Hair and fingernails only',
        'Only white blood cells after cardiac death',
        'Human tissues cannot be donated post-mortem'
      ],
      ans: 0,
      expTH: 'ธนาคารเนื้อเยื่อรับบริจาคลิ้นหัวใจ (ซ่อมหัวใจเด็ก), กระดูก/เส้นเอ็น (ช่วยผู้ป่วยเนื้องอกกระดูก), ผิวหนัง (ช่วยแผลไฟไหม้รุนแรง) และกระจกตา (บทที่ 18)',
      expEN: 'Donatable tissues include heart valves, bone, tendons, allograft skin, and corneas—healing dozens of recipients (Module 18).'
    },
    {
      id: 'Q19', mod: 19, set: 'pretest', active: true,
      qTH: 'ข้อใดคือแนวปฏิบัติที่ถูกต้องตามมาตรฐาน Zero-PII PDPA เมื่อใช้งานระบบ AI และแดชบอร์ดของ organ cloud 2.0?',
      qEN: 'Which practice complies with Zero-PII PDPA safeguards when using Organ Cloud 2.0 AI tools and dashboards?',
      optsTH: [
        'พิมพ์ชื่อ–นามสกุลและเลข HN ผู้ป่วยจริงลงในแชท AI เพื่อให้คำปรึกษาละเอียดขึ้น',
        'ห้ามระบุชื่อ–นามสกุล เลขบัตรประชาชน 13 หลัก หรือเลข HN ผู้ป่วยจริง ให้ใช้ข้อมูลคลินิกแบบนิรนามเท่านั้น',
        'โพสต์ภาพถ่ายคู่ระหว่างครอบครัวผู้บริจาคและผู้รับอวัยวะลงสื่อสังคมออนไลน์',
        'แชร์รหัสผ่าน Admin เดียวกันให้เจ้าหน้าที่ทุกคนในหอผู้ป่วย'
      ],
      optsEN: [
        'Type real patient full names and HN numbers into AI chat',
        'Never enter names, 13-digit national IDs, or HNs; use anonymized clinical summaries and blind codes only',
        'Post identifiable photos of donor families and recipients together publicly',
        'Share a single Admin password across the entire ward'
      ],
      ans: 1,
      expTH: 'มาตรฐาน Zero-PII PDPA ห้ามส่งชื่อ เลขบัตรประชาชน หรือ HN ผู้ป่วยจริงเข้าสู่ AI หรือแดชบอร์ดสาธารณะโดยเด็ดขาด (บทที่ 19)',
      expEN: 'Zero-PII PDPA strictly prohibits entering real names, national IDs, or HNs into AI tools or executive dashboards (Module 19).'
    },
    {
      id: 'Q20', mod: 20, set: 'pretest', active: true,
      qTH: 'มาตรฐานการสื่อสารส่งต่อเคสฉุกเฉิน “SBAR” ระหว่างหอผู้ป่วย ER/ICU กับศูนย์รับบริจาคอวัยวะ หมายถึงข้อใด?',
      qEN: 'In emergency clinical handoffs between ER/ICU and the organ donation center, what does SBAR stand for?',
      optsTH: [
        'Sign, Blood, Allocation, Recovery',
        'Situation, Background, Assessment, Recommendation',
        'Screening, Brainstem, Apnea, Report',
        'Surgery, Biopsy, Anesthesia, Rehab'
      ],
      optsEN: [
        'Sign, Blood, Allocation, Recovery',
        'Situation, Background, Assessment, Recommendation',
        'Screening, Brainstem, Apnea, Report',
        'Surgery, Biopsy, Anesthesia, Rehab'
      ],
      ans: 1,
      expTH: 'SBAR ย่อมาจาก Situation, Background, Assessment, Recommendation ช่วยให้การส่งต่อข้อมูลผู้บริจาคกระชับ ครบถ้วน ลดความคลาดเคลื่อน (บทที่ 20)',
      expEN: 'SBAR stands for Situation, Background, Assessment, and Recommendation—standardizing clear, error-free clinical handoffs (Module 20).'
    },

    // ---------------- POST-TEST SET (Q21–Q40 • MODULES 1–20) ----------------
    {
      id: 'Q21', mod: 1, set: 'posttest', active: true,
      qTH: 'บทบาทสำคัญของผู้บริหารโรงพยาบาลตามยุทธศาสตร์ Service Plan สาขารับบริจาคและปลูกถ่ายอวัยวะคือข้อใด?',
      qEN: 'Under Thailand’s National Service Plan, what is the decisive role of hospital executives in organ donation?',
      optsTH: [
        'ปล่อยให้เป็นหน้าที่ของพยาบาลห้องฉุกเฉินเพียงฝ่ายเดียวโดยไม่ต้องมีนโยบาย',
        'กำหนดนโยบายสนับสนุนชัดเจน จัดสรรอัตรากำลัง TC สนับสนุนห้อง ICU/OR ลด Missed Potential Donors และเชิดชูเกียรติครอบครัวผู้บริจาค',
        'ห้ามรายงานตัวชี้วัดผู้ป่วย GCS ≤ 8 ต่อคณะกรรมการ Service Plan',
        'จัดซื้ออวัยวะจากต่างประเทศมาทดแทนทั้งหมด'
      ],
      optsEN: [
        'Leave screening solely to ER nurses without institutional policy',
        'Establish clear policy, fund dedicated TC roles, prioritize ICU/OR access, reduce missed donors, and honor donor families',
        'Stop monthly auditing of GCS <= 8 patients',
        'Rely exclusively on imported organs from abroad'
      ],
      ans: 1,
      expTH: 'ผู้บริหารโรงพยาบาลมีบทบาทชี้ขาดด้านนโยบาย อัตรากำลัง TC เต็มเวลา สนับสนุน ICU/OR ติดตามลด Missed Donors และยกย่องครอบครัวผู้ให้ (บทที่ 1)',
      expEN: 'Hospital executives drive policy, full-time TC staffing, ICU/OR priority, zero missed donors, and donor family recognition (Module 1).'
    },
    {
      id: 'Q22', mod: 2, set: 'posttest', active: true,
      qTH: 'ทันทีที่ผู้ป่วยเสียชีวิตและครอบครัวแสดงความจำนงบริจาคดวงตา พยาบาลควรดูแลปกป้องกระจกตาและคัดกรองข้อห้ามอย่างไร?',
      qEN: 'Immediately after death when eye donation is consented, how should nurses protect the corneas and screen contraindications?',
      optsTH: [
        'เปิดเปลือกตาค้างไว้และเป่าพัดลมเพื่อให้ดวงตาแห้ง',
        'ปิดเปลือกตาให้สนิท วางผ้าก๊อซชุบ 0.9% NSS ปราศจากเชื้อประคบเย็นเบาๆ และตรวจคัดกรองข้อห้าม เช่น HIV หรือ Sepsis ที่คุมไม่ได้',
        'หยอดแอลกอฮอล์ฆ่าเชื้อลงบนกระจกตาโดยตรง',
        'รอ 24 ชั่วโมงค่อยปิดเปลือกตาและโทรแจ้งศูนย์ดวงตา'
      ],
      optsEN: [
        'Leave eyelids open under a fan to keep the surface dry',
        'Gently close eyelids with damp sterile 0.9% NSS gauze and cool compresses, and screen for HIV or uncontrolled sepsis',
        'Apply rubbing alcohol directly onto the cornea',
        'Wait 24 hours before closing the eyelids or notifying the Eye Bank'
      ],
      ans: 1,
      expTH: 'ต้องปิดเปลือกตาด้วยก๊อซชุบ 0.9% NSS หมาดๆ ประคบเย็น งดพัดลม เพื่อป้องกันกระจกตาแห้ง และตรวจคัดกรอง HIV/ไวรัสตับอักเสบ/Sepsis/มะเร็งเม็ดเลือดขาว (บทที่ 2)',
      expEN: 'Close eyelids with sterile saline-moistened gauze and gentle cooling to prevent drying, while ruling out HIV, Hep B/C, sepsis, or leukemia (Module 2).'
    },
    {
      id: 'Q23', mod: 3, set: 'posttest', active: true,
      qTH: 'ข้อใดสะท้อนการปฏิบัติตามหลัก “Dead Donor Rule” และ “ปฏิญญาอิสตันบูล (Declaration of Istanbul)” อย่างครบถ้วนที่สุด?',
      qEN: 'Which practice fully upholds both the "Dead Donor Rule" and the "Declaration of Istanbul"?',
      optsTH: [
        'ให้ศัลยแพทย์ปลูกถ่ายเป็นผู้ตรวจวินิจฉัยภาวะสมองตายเองเพื่อความรวดเร็ว',
        'วินิจฉัยสมองตายสมบูรณ์ก่อนจัดเก็บ แยกทีมแพทย์ผู้รักษาออกจากทีมปลูกถ่าย 100% ได้รับความยินยอมจากทายาท และห้ามซื้อขายอวัยวะเด็ดขาด',
        'เสนอเงินตอบแทนพิเศษให้ญาติเพื่อจูงใจให้ลงนามยินยอมเร็วขึ้น',
        'จัดเก็บอวัยวะได้ทันทีหากมีบัตรบริจาคโดยไม่ต้องพูดคุยขอความยินยอมจากญาติ'
      ],
      optsEN: [
        'Allow transplant surgeons to diagnose brain death directly for speed',
        'Confirm permanent death first, maintain 100% separation of ICU and transplant teams, obtain legal next-of-kin consent, and ban all organ commercialization',
        'Offer financial incentives to relatives to accelerate consent',
        'Recover organs using a donor card without consulting next-of-kin'
      ],
      ans: 1,
      expTH: 'Dead Donor Rule บังคับยืนยันการเสียชีวิตก่อนและแยกทีมรักษาออกจากทีมปลูกถ่าย 100% ส่วนปฏิญญาอิสตันบูลห้ามซื้อขายหรือให้ผลตอบแทนทางการเงินโดยเด็ดขาด (บทที่ 3)',
      expEN: 'The Dead Donor Rule demands confirmed death and independent teams, while the Declaration of Istanbul strictly prohibits commercialization (Module 3).'
    },
    {
      id: 'Q24', mod: 4, set: 'posttest', active: true,
      qTH: 'เหตุใดการปลูกถ่ายอวัยวะจึงมีความสำคัญอย่างยิ่งยวดต่อผู้ป่วย “หัวใจวาย ปอดวาย หรือตับวายระยะสุดท้าย” เมื่อเทียบกับไตวาย?',
      qEN: 'Why is organ transplantation uniquely urgent for end-stage heart, lung, or liver failure compared with end-stage renal disease?',
      optsTH: [
        'เพราะผู้ป่วยโรคหัวใจและตับสามารถใช้เครื่องฟอกทดแทนถาวรที่บ้านได้เหมือนการฟอกไต',
        'เพราะไม่สามารถใช้เครื่องฟอกทดแทนการทำงานได้อย่างถาวร การปลูกถ่ายอวัยวะจึงเป็น “ทางรอดเดียว” ของผู้ป่วยกลุ่มนี้',
        'เพราะการผ่าตัดเปลี่ยนหัวใจและปอดไม่จำเป็นต้องทานยากดภูมิคุ้มกัน',
        'เพราะอวัยวะเหล่านี้เก็บในน้ำแข็งได้นานกว่า 14 วัน'
      ],
      optsEN: [
        'Because heart and liver patients can use permanent home dialysis machines',
        'Because no permanent replacement machine exists—transplantation is their sole definitive life-saving therapy',
        'Because heart and lung recipients do not need immunosuppressants',
        'Because these organs remain viable on ice for over 14 days'
      ],
      ans: 1,
      expTH: 'ผู้ป่วยไตวายยังพยุงชีพด้วยเครื่องฟอกเลือดได้ชั่วคราว แต่ผู้ป่วยหัวใจ ปอด และตับวายระยะสุดท้ายไม่มีเครื่องทดแทนถาวร การปลูกถ่ายจึงเป็นทางรอดเดียว (บทที่ 4)',
      expEN: 'Unlike dialysis for renal failure, no permanent machine replaces heart, lungs, or liver—making transplantation their only definitive survival option (Module 4).'
    },
    {
      id: 'Q25', mod: 5, set: 'posttest', active: true,
      qTH: 'เหตุใดพยาบาลผู้ประสานงาน (TC) จึงต้องรีบเจาะเลือดตรวจ Serology และ HLA ของผู้บริจาค “ก่อน” การให้เลือดหรือสารน้ำปริมาณมาก?',
      qEN: 'Why must transplant coordinators draw donor serology and HLA blood samples BEFORE massive blood transfusion or fluid resuscitation?',
      optsTH: [
        'เพื่อประหยัดค่าหลอดเก็บตัวอย่างเลือด',
        'เพื่อป้องกันผลลบลวงจากภาวะเลือดเจือจาง (Hemodilution)',
        'เพราะหลังให้เลือดแล้วหลอดเลือดจะยุบตัวเจาะไม่ได้อีก',
        'เพื่อทำให้ผลตรวจหมู่เลือด ABO เปลี่ยนเป็นหมู่ O'
      ],
      optsEN: [
        'To reduce the cost of blood collection tubes',
        'To prevent false-negative serology results caused by hemodilution',
        'Because venipuncture becomes physically impossible afterward',
        'To convert the donor blood group to type O'
      ],
      ans: 1,
      expTH: 'การให้เลือดหรือสารน้ำปริมาณมากจะทำให้แอนติบอดีและแอนติเจนในเลือดเจือจาง (Hemodilution) จนอาจอ่านผลคัดกรองโรคติดเชื้อเป็นผลลบลวงได้ (บทที่ 5)',
      expEN: 'Massive transfusion dilutes circulating antibodies/antigens (hemodilution), risking dangerous false-negative infectious disease screens (Module 5).'
    },
    {
      id: 'Q26', mod: 6, set: 'posttest', active: true,
      qTH: 'ในช่วง 24–48 ชั่วโมงแรกหลังผ่าตัดปลูกถ่ายไต หากปริมาณปัสสาวะของผู้รับลดลงกะทันหัน (< 30 mL/hr) พยาบาลควรทำสิ่งใดเป็นอันดับแรก?',
      qEN: 'During the first 24–48 hours post-kidney transplant, if urine output abruptly drops (< 30 mL/hr), what should the nurse do first?',
      optsTH: [
        'รอสังเกตอาการไปอีก 12 ชั่วโมงแล้วค่อยบันทึกเวร',
        'ตรวจสอบสาย Foley Catheter ว่าพับงอหรืออุดตันลิ่มเลือดทันที พร้อมรายงานศัลยแพทย์เพื่อตรวจ Doppler Ultrasound หลอดเลือดไต',
        'หยุดให้สารน้ำทั้งหมดทันทีโดยไม่ต้องรายงานแพทย์',
        'ให้ผู้ป่วยรับประทานยาแก้ปวดกลุ่ม NSAIDs ทันที'
      ],
      optsEN: [
        'Observe passively for 12 hours until the next shift',
        'Immediately inspect the Foley catheter for kinks or clots and notify the surgeon for urgent renal Doppler ultrasound',
        'Stop all IV fluids without informing the physician',
        'Administer NSAID painkillers immediately'
      ],
      ans: 1,
      expTH: 'ปัสสาวะลดลงกะทันหันใน 48 ชม. แรกอาจเกิดจากสาย Foley อุดตันลิ่มเลือด หรือลิ่มเลือดอุดตันหลอดเลือดไตปลูกถ่าย ต้องเช็กสายและรายงานแพทย์ตรวจ Doppler ทันที (บทที่ 6)',
      expEN: 'Abrupt oliguria in the first 48h warrants immediate Foley check for clots and urgent surgeon alert for Doppler ultrasound to rule out vascular thrombosis (Module 6).'
    },
    {
      id: 'Q27', mod: 7, set: 'posttest', active: true,
      qTH: 'ในการจัดกิจกรรมประชาสัมพันธ์เรื่องราวชีวิตใหม่และพิธีเชิดชูเกียรติผู้บริจาค ข้อใดคือข้อควรระวังด้านจริยธรรมที่ต้องยึดถือเคร่งครัด?',
      qEN: 'When organizing public new-life storytelling and donor recognition ceremonies, which ethical safeguard must be strictly maintained?',
      optsTH: [
        'เปิดเผยชื่อ–นามสกุลและที่อยู่ของผู้บริจาคให้ผู้รับอวัยวะรู้จักกันบนเวทีทุกครั้ง',
        'รักษาความลับแบบ Double-Blind ไม่เปิดเผยข้อมูลระบุตัวตนระหว่างครอบครัวผู้บริจาคและผู้รับอวัยวะ',
        'แจ้งมูลค่าทางการเงินของแต่ละอวัยวะเพื่อกระตุ้นการบริจาค',
        'บังคับให้ญาติผู้บริจาคทุกคนต้องออกสื่อสาธารณะ'
      ],
      optsEN: [
        'Publicly announce donor and recipient full names together on stage',
        'Maintain strict double-blind confidentiality without disclosing identifying data between donor families and recipients',
        'Publish financial price tags for each organ',
        'Require all donor families to appear in media interviews'
      ],
      ans: 1,
      expTH: 'การรณรงค์และพิธีเชิดชูเกียรติช่วยเยียวยาใจครอบครัวผู้สูญเสีย แต่ต้องยึดหลัก Double-Blind Confidentiality และกฎหมาย PDPA ไม่เปิดเผยตัวตนข้ามฝ่าย (บทที่ 7)',
      expEN: 'Public advocacy and memorial ceremonies celebrate the gift of life while strictly upholding double-blind anonymity under PDPA (Module 7).'
    },
    {
      id: 'Q28', mod: 8, set: 'posttest', active: true,
      qTH: 'ข้อใดคือตัวชี้วัดคุณภาพสำคัญ (KPIs) ของกลุ่มงานการพยาบาลรับบริจาคและปลูกถ่ายอวัยวะ พร้อมการป้องกันภาวะหมดไฟของทีม?',
      qEN: 'Which set represents core Transplant Nursing Department KPIs alongside team burnout prevention?',
      optsTH: [
        'Referral Rate, Conversion Rate, OTPD (จำนวนอวัยวะต่อผู้บริจาค) และจัดระบบ Debriefing ดูแลจิตใจหลังเคสสะเทือนอารมณ์',
        'จำนวนแผ่นพับที่แจกเพียงอย่างเดียว โดยไม่ต้องทบทวนเคส',
        'เวลาเฉลี่ยในการงดน้ำงดอาหารของญาติ',
        'จำนวนเงินบริจาคเข้ากองทุนห้องผ่าตัด'
      ],
      optsEN: [
        'Referral Rate, Conversion Rate, Organs Transplanted per Donor (OTPD), and post-case emotional debriefings',
        'Number of printed brochures distributed without case reviews',
        'Average fasting time of relatives',
        'Cash donations raised for the operating room'
      ],
      ans: 0,
      expTH: 'ตัวชี้วัดหลักคือ Referral Rate, Conversion Rate, Consent Rate, OTPD และต้องจัด Post-case Debriefing เพื่อป้องกัน Compassion Fatigue ของพยาบาล TC/ICU (บทที่ 8)',
      expEN: 'Core KPIs include Referral Rate, Conversion Rate, and OTPD, paired with structured post-case debriefing to prevent compassion fatigue (Module 8).'
    },
    {
      id: 'Q29', mod: 9, set: 'posttest', active: true,
      qTH: 'เกณฑ์เบื้องต้นในการประเมินคุณภาพ “หัวใจและปอด” ของผู้บริจาคที่มีศักยภาพคือค่าใด?',
      qEN: 'Which organ-specific benchmarks are standard initial suitability targets for donor heart and lungs?',
      optsTH: [
        'หัวใจ LVEF ≥ 50% (Echocardiogram) และปอด PaO2/FiO2 ≥ 300 พร้อมภาพถ่ายรังสีทรวงอกสะอาด',
        'หัวใจ LVEF < 25% และปอด PaO2/FiO2 < 100',
        'ตรวจเฉพาะความสูงและน้ำหนักตัวโดยไม่ต้องทำ Echo หรือ ABG',
        'ประเมินจากอายุผู้ป่วยต่ำกว่า 20 ปีเท่านั้น'
      ],
      optsEN: [
        'Heart LVEF >= 50% on Echocardiogram and Lungs PaO2/FiO2 >= 300 with clear CXR',
        'Heart LVEF < 25% and Lungs PaO2/FiO2 < 100',
        'Height and weight alone without Echo or ABG',
        'Donor age strictly under 20 years'
      ],
      ans: 0,
      expTH: 'เกณฑ์ประเมินรายอวัยวะเบื้องต้น ได้แก่ หัวใจ LVEF ≥ 50% จาก Echocardiogram และปอดมีค่า PaO2/FiO2 ≥ 300 ร่วมกับภาพรังสีทรวงอกสะอาด (บทที่ 9)',
      expEN: 'Standard organ-specific benchmarks include Echocardiogram LVEF >= 50% for the heart and P/F ratio >= 300 with clear CXR for lungs (Module 9).'
    },
    {
      id: 'Q30', mod: 10, set: 'posttest', active: true,
      qTH: 'ข้อใดคือขั้นตอนการบรรจุอวัยวะแบบ 3 ชั้นปราศจากเชื้อ (Triple Sterile Bagging) และการตรวจเช็กก่อนปิดกล่องขนส่งที่ถูกต้อง?',
      qEN: 'Which sequence correctly describes Triple Sterile Bagging and pre-dispatch verification?',
      optsTH: [
        'ใส่อวัยวะในถุงเดียวแล้ววางบนก้อนน้ำแข็งโดยตรงเพื่อความเย็นเร็วที่สุด',
        'ชั้นในจมมิดน้ำยาถนอมเย็นไล่อากาศออก → ชั้นกลางน้ำเกลือเย็นปลอดเชื้อ → ชั้นนอกถุงปลอดเชื้อ + ตรวจฉลาก 2 คน (รหัส ABO ข้างซ้าย/ขวา เวลา Cross-Clamp)',
        'บรรจุในถุงซิปล็อกทั่วไปโดยไม่ต้องติดฉลากข้างซ้ายหรือขวาของไต',
        'เติมน้ำร้อนอุ่นๆ ในชั้นกลางเพื่อกันความเย็นจัด'
      ],
      optsEN: [
        'Single bag placed directly onto solid ice blocks for rapid cooling',
        'Inner bag submerged in chilled UW/HTK air expelled -> Middle cold sterile saline -> Outer sterile bag + two-person verification (ID, ABO, Left/Right, cross-clamp time)',
        'Standard non-sterile zip bag without laterality labels',
        'Warm water in the middle layer to prevent freezing'
      ],
      ans: 1,
      expTH: 'ต้องบรรจุ 3 ชั้นปราศจากเชื้อพร้อมไล่อากาศออกให้หมด และให้เจ้าหน้าที่ 2 คนตรวจเช็ก (Double-Check) รหัสผู้บริจาค หมู่เลือด ข้างซ้าย/ขวา และเวลา Cross-Clamp ทุกครั้ง (บทที่ 10)',
      expEN: 'Triple sterile bagging with air expelled plus mandatory two-person verification of Donor ID, ABO, laterality, and cross-clamp time prevents fatal errors (Module 10).'
    },
    {
      id: 'Q31', mod: 11, set: 'posttest', active: true,
      qTH: 'หากญาติเห็นแขนหรือไหล่ของผู้ป่วยภาวะสมองตายขยับกระตุก (Lazarus Sign) แล้วถามด้วยความหวังว่า “พี่เขากำลังจะฟื้นใช่ไหมคะ?” บุคลากรควรสื่อสารอย่างไร?',
      qEN: 'If a grieving relative sees arm movement (Lazarus Sign) in a brain-dead patient and asks hopefully if they are waking up, how should clinicians respond?',
      optsTH: [
        'ตอบว่า “ใช่ค่ะ เขากำลังจะฟื้นคืนสติแล้ว” เพื่อปลอบใจญาติ',
        'อธิบายอย่างอ่อนโยนด้วยภาษาที่เข้าใจง่ายว่าเป็นปฏิกิริยาอัตโนมัติของไขสันหลัง ไม่ใช่สัญญาณว่าสมองกลับมาทำงาน และเปิดพื้นที่รับฟังความเสียใจ',
        'รีบปิดเครื่องช่วยหายใจทันทีโดยไม่บอกญาติ',
        'ใช้ศัพท์แพทย์ยาวๆ โดยไม่เปิดโอกาสให้ญาติซักถาม'
      ],
      optsEN: [
        'Say "Yes, he is waking up" to comfort them temporarily',
        'Gently explain in plain language that it is an automatic spinal cord reflex, not brain recovery, while holding empathetic space for their grief',
        'Switch off the ventilator immediately without explanation',
        'Use dense technical jargon without allowing questions'
      ],
      ans: 1,
      expTH: 'Lazarus Sign เป็นปฏิกิริยาอัตโนมัติระดับไขสันหลัง (Spinal Reflex) ไม่ได้เกิดจากสมอง ต้องอธิบายอย่างอ่อนโยน ชัดเจน ไม่ให้ความหวังลวง และโอบรับอารมณ์ญาติ (บทที่ 11)',
      expEN: 'Lazarus Sign is a spinal reflex independent of brain activity—explain kindly in plain language without false hope while validating grief (Module 11).'
    },
    {
      id: 'Q32', mod: 12, set: 'posttest', active: true,
      qTH: 'ก่อนเริ่มทำ Apnea Test และตรวจวินิจฉัยภาวะสมองตาย เงื่อนไขเบื้องต้น (Prerequisites) และเกณฑ์ยืนยันผลบวกคือข้อใด?',
      qEN: 'What are the mandatory prerequisites and positive diagnostic threshold for an Apnea Test in brain death confirmation?',
      optsTH: [
        'ทำได้ทันทีแม้ผู้ป่วยตัวเย็น 32°C และยังมีฤทธิ์ยานอนหลับเต็มที่',
        'ต้องคุมอุณหภูมิ ≥ 35–36°C, SBP ≥ 90 mmHg, ไม่มีฤทธิ์ยากดประสาท/ยาหย่อนกล้ามเนื้อ และยืนยันไม่มีการหายใจเองเมื่อ PaCO2 ≥ 60 mmHg (หรือเพิ่ม ≥ 20 mmHg)',
        'หยุดเครื่องช่วยหายใจโดยไม่ให้ออกซิเจนและรอจนหัวใจหยุดเต้น',
        'ยืนยันผลบวกเมื่อ PaCO2 ลดลงต่ำกว่า 20 mmHg'
      ],
      optsEN: [
        'Perform immediately even at 32°C hypothermia under full sedation',
        'Confirm core temp >= 35–36°C, SBP >= 90 mmHg, clearance of sedatives/paralytics, and zero spontaneous breathing once PaCO2 >= 60 mmHg (or +20 mmHg rise)',
        'Disconnect ventilator without oxygen until cardiac arrest occurs',
        'Positive when PaCO2 drops below 20 mmHg'
      ],
      ans: 1,
      expTH: 'ต้องตัดสาเหตุที่แก้ไขได้ (ตัวเย็น ช็อก ยากดประสาท เกลือแร่ผิดปกติ) ออกก่อน และ Apnea Test ยืนยันเมื่อไม่มีการหายใจเองที่ PaCO2 ≥ 60 mmHg (บทที่ 12)',
      expEN: 'Reversible coma mimics must be excluded first; a positive Apnea Test confirms zero respiratory effort at PaCO2 >= 60 mmHg (Module 12).'
    },
    {
      id: 'Q33', mod: 13, set: 'posttest', active: true,
      qTH: 'ผู้บริจาคภาวะสมองตายใน ICU มีปัสสาวะออก > 300 mL/hr ต่อเนื่องร่วมกับโซเดียมในเลือดพุ่งสูง (Na+ > 152 mEq/L) นึกถึงภาวะใดและต้องรักษาอย่างไร?',
      qEN: 'A brain-dead donor in the ICU develops polyuria (> 300 mL/hr) with rising serum sodium (Na+ > 152 mEq/L). What is the condition and proper treatment?',
      optsTH: [
        'ไตวายเฉียบพลัน — ให้ยาขับปัสสาวะ Furosemide ขนาดสูง',
        'ภาวะเบาจืดจากแกนสมอง (Central Diabetes Insipidus) — ชดเชยสารน้ำ ให้ DDAVP หรือ Vasopressin และคุม Na+ < 155 mEq/L เพื่อรักษาคุณภาพตับ',
        'ภาวะน้ำตาลในเลือดต่ำ — ฉีด 50% Glucose ทันที',
        'ภาวะน้ำเกิน — งดสารน้ำทุกชนิดทันที'
      ],
      optsEN: [
        'Acute renal failure — give high-dose Furosemide',
        'Central Diabetes Insipidus — replace fluids, give DDAVP or Vasopressin, and keep Na+ < 155 mEq/L to protect liver viability',
        'Severe hypoglycemia — give 50% IV dextrose',
        'Fluid overload — restrict all IV fluids completely'
      ],
      ans: 1,
      expTH: 'ภาวะสมองตายทำให้ขาดฮอร์โมน ADH เกิดเบาจืด (Central DI) ต้องรีบชดเชยน้ำและให้ DDAVP/Vasopressin เพื่อคุม Na+ < 155 mEq/L ป้องกันเซลล์ตับเสียหาย (บทที่ 13)',
      expEN: 'Loss of ADH causes Central Diabetes Insipidus—prompt fluid replacement plus DDAVP/Vasopressin keeps Na+ < 155 mEq/L to safeguard the donor liver (Module 13).'
    },
    {
      id: 'Q34', mod: 14, set: 'posttest', active: true,
      qTH: 'การลดอุณหภูมิอวัยวะลงที่ 2–4°C ด้วยน้ำยา UW หรือ HTK มีผลต่อเซลล์อย่างไร และเวลาทอง CIT ของ “ตับ” และ “ไต” คือเท่าใด?',
      qEN: 'How does 2–4°C hypothermic preservation with UW/HTK affect cellular metabolism, and what are the golden CIT windows for liver and kidneys?',
      optsTH: [
        'เพิ่มเมตาบอลิซึมขึ้น 50%; ตับ 2 ชม. และไต 4 ชม.',
        'ลดอัตราเมตาบอลิซึมและการใช้ออกซิเจนของเซลล์ลง 90–95%; ตับ 8–12 ชม. และไต 24–36 ชม.',
        'หยุดเมตาบอลิซึม 100% ทำให้เก็บอวัยวะได้นาน 6 เดือน',
        'ไม่เปลี่ยนเมตาบอลิซึม ใช้เพียงเพื่อล้างสีเลือดออกเท่านั้น'
      ],
      optsEN: [
        'Increases metabolism by 50%; Liver 2h, Kidneys 4h',
        'Reduces cellular metabolic oxygen demand by 90–95%; Liver 8–12 hrs and Kidneys 24–36 hrs',
        'Halts metabolism 100% allowing 6-month ice storage',
        'Has no metabolic effect; only rinses blood color'
      ],
      ans: 1,
      expTH: 'การแช่เย็น 2–4°C ลดเมตาบอลิซึมของเซลล์ได้ถึง 90–95% ทำให้ตับมีเวลาทอง CIT 8–12 ชม. และไต 24–36 ชม. ยิ่งลด CIT สั้นเท่าไร Delayed Graft Function ยิ่งน้อยลง (บทที่ 14)',
      expEN: '2–4°C cooling cuts cellular oxygen demand by 90–95%, granting 8–12h CIT for liver and 24–36h for kidneys while minimizing DGF (Module 14).'
    },
    {
      id: 'Q35', mod: 15, set: 'posttest', active: true,
      qTH: 'ข้อใดกล่าวถูกต้องเกี่ยวกับบทบาททีมห้องผ่าตัดและวิสัญญีในขั้นตอนจัดเก็บอวัยวะและการตกแต่งร่าง?',
      qEN: 'Which statement is correct regarding OR, anesthesia, and dignified body restoration during surgical organ procurement?',
      optsTH: [
        'งดพิธีสงบนิ่งไว้อาลัยและไม่ต้องให้ยาต้านการแข็งตัวของเลือดก่อน Cross-Clamp',
        'ร่วมยืนสงบนิ่งไว้อาลัย (Moment of Honor) ก่อนลงมีด ให้ยา Heparin (300 U/kg) ก่อน Cross-Clamp และเย็บตกแต่งร่างประณีตสมเกียรติเพื่อให้จัดพิธีรดน้ำศพได้ปกติ',
        'ไม่ต้องเย็บปิดแผลผ่าตัดหลังจัดเก็บอวัยวะเสร็จ',
        'ถอดเครื่องช่วยหายใจตั้งแต่ก่อนพาผู้บริจาคเข้าห้องผ่าตัด'
      ],
      optsEN: [
        'Skip the Moment of Honor and omit anticoagulants prior to cross-clamp',
        'Observe a solemn Moment of Honor before incision, give systemic Heparin (300 U/kg) before cross-clamp, and perform meticulous body restoration for normal funerals',
        'Leave surgical incisions unclosed after retrieval',
        'Discontinue ventilation before entering the operating room'
      ],
      ans: 1,
      expTH: 'ทุกเคสเริ่มด้วยพิธีสงบนิ่งไว้อาลัย ทีมวิสัญญีประคองสัญญาณชีพและให้ Heparin 300 U/kg ก่อน Cross-Clamp แล้วศัลยแพทย์เย็บตกแต่งร่างอย่างสมเกียรติที่สุด (บทที่ 15)',
      expEN: 'Teams observe a Moment of Honor, administer systemic heparin before cross-clamp, and complete dignified layered closure so funerals proceed normally (Module 15).'
    },
    {
      id: 'Q36', mod: 16, set: 'posttest', active: true,
      qTH: 'เหตุใดผู้ป่วยหลังปลูกถ่ายอวัยวะที่ทานยา Tacrolimus จึง “ห้ามรับประทานส้มโอ (Pomelo/Grapefruit) หรือซื้อสมุนไพร เช่น ฟ้าทะลายโจร ทานเอง”?',
      qEN: 'Why must transplant recipients taking Tacrolimus strictly avoid pomelo/grapefruit and unprescribed herbs like Andrographis?',
      optsTH: [
        'เพราะทำให้ยากดภูมิคุ้มกันมีรสขมขึ้นเท่านั้น',
        'เพราะรบกวนเอนไซม์ CYP3A4 ทำให้ระดับยากดภูมิพุ่งสูงเป็นพิษต่อไตหรือตกลงจนเกิดการปฏิเสธอวัยวะเฉียบพลันได้',
        'เพราะทำให้ร่างกายสร้างเม็ดเลือดแดงมากเกินไป',
        'เพราะทำให้ไม่สามารถตรวจปัสสาวะได้'
      ],
      optsEN: [
        'They merely make the tablets taste bitter',
        'They interfere with CYP3A4 liver enzymes, triggering dangerous drug toxicity spikes or subtherapeutic acute organ rejection',
        'They cause excessive red blood cell production',
        'They prevent routine urinalysis testing'
      ],
      ans: 1,
      expTH: 'ส้มโอ เกรปฟรุต และสมุนไพรหลายชนิดรบกวนการทำลายยาผ่านเอนไซม์ CYP3A4 ทำให้ระดับยา Tacrolimus แกว่งจนเกิดพิษต่อไตหรือสลัดอวัยวะได้ (บทที่ 16)',
      expEN: 'Pomelo, grapefruit, and certain herbs disrupt CYP3A4 metabolism, causing toxic Tacrolimus nephrotoxicity or sudden acute rejection (Module 16).'
    },
    {
      id: 'Q37', mod: 17, set: 'posttest', active: true,
      qTH: 'ช่วงเวลาใดหลังปลูกถ่ายอวัยวะที่ผู้ป่วยเสี่ยงต่อ “เชื้อฉวยโอกาส (เช่น CMV, PCP)” สูงที่สุด และหลักโภชนาการปลอดภัยคือข้อใด?',
      qEN: 'Which post-transplant period carries the highest risk of opportunistic infections (CMV, PCP), and what is the core food safety rule?',
      optsTH: [
        'ช่วงเดือนที่ 1–6 หลังปลูกถ่าย (ต้องได้รับยาป้องกัน CMV/PCP) และทานอาหารปรุงสุกใหม่สะอาด งดของดิบ/กึ่งสุกกึ่งดิบทุกชนิด',
        'เฉพาะวันที่ 1 หลังผ่าตัดเท่านั้น และสามารถทานปลาดิบหรือยำหอยแครงได้ตามปกติ',
        'หลังผ่าตัดครบ 5 ปีไปแล้ว และควรทานอาหารรสเค็มจัดเพื่อเพิ่มความดัน',
        'ไม่มีความเสี่ยงการติดเชื้อฉวยโอกาสหลังปลูกถ่ายอวัยวะ'
      ],
      optsEN: [
        'Months 1–6 post-transplant (requiring CMV/PCP prophylaxis), paired with freshly cooked hot meals and strict avoidance of raw foods',
        'Only Day 1 post-op; raw sashimi and undercooked shellfish are safe',
        'Only after 5 years; a high-sodium diet is advised',
        'Opportunistic infections do not occur after transplantation'
      ],
      ans: 0,
      expTH: 'เดือนที่ 1–6 คือช่วงกดภูมิคุ้มกันสูงสุด จึงเสี่ยงเชื้อฉวยโอกาส CMV/PCP ต้องทานยาป้องกันครบและยึดหลักอาหารปรุงสุกใหม่ งดของดิบ ลดเค็มลดหวาน (บทที่ 17)',
      expEN: 'Months 1–6 mark peak immunosuppression requiring CMV/PCP prophylaxis, freshly cooked hygienic meals, zero raw seafood, and sodium moderation (Module 17).'
    },
    {
      id: 'Q38', mod: 18, set: 'posttest', active: true,
      qTH: 'ข้อใดคือความพิเศษสำคัญของ “การบริจาคเนื้อเยื่อ (เช่น ลิ้นหัวใจ กระดูก ผิวหนัง)” เมื่อเทียบกับการบริจาคอวัยวะภายใน?',
      qEN: 'What is a major clinical advantage of human tissue donation (heart valves, bone, skin) compared with solid organ donation?',
      optsTH: [
        'ต้องจัดเก็บภายใน 15 นาทีหลังหัวใจหยุดเต้นเท่านั้น',
        'สามารถจัดเก็บหลังหัวใจหยุดเต้นได้นานกว่า (6–24 ชม. ในห้องเย็น) เก็บในธนาคารได้นานเป็นเดือนถึงหลายปี และผู้รับส่วนใหญ่ไม่ต้องทานยากดภูมิระยะยาว',
        'ต้องใช้เฉพาะผู้บริจาคที่หมู่เลือดตรงกัน 100% ทุกกรณี',
        'ไม่สามารถช่วยเหลือเด็กโรคหัวใจพิการแต่กำเนิดหรือผู้ป่วยไฟไหม้ได้'
      ],
      optsEN: [
        'Must be recovered within 15 minutes of cardiac death',
        'Can be recovered up to 6–24 hours post-cardiac death under refrigeration, stored months to years, and most recipients do not require lifelong systemic immunosuppressants',
        'Always requires exact ABO and 6/6 HLA matching',
        'Cannot be used for pediatric heart valves or severe burn victims'
      ],
      ans: 1,
      expTH: 'เนื้อเยื่อจัดเก็บได้หลังหัวใจหยุดเต้นภายใต้ห้องเย็น เก็บรักษาได้นานในธนาคารเนื้อเยื่อ และผู้รับส่วนใหญ่ไม่จำเป็นต้องทานยากดภูมิคุ้มกันตลอดชีวิต (บทที่ 18)',
      expEN: 'Tissues allow extended post-cardiac recovery under cooling, long-term banking, and minimal need for lifelong systemic immunosuppression (Module 18).'
    },
    {
      id: 'Q39', mod: 19, set: 'posttest', active: true,
      qTH: 'หัวใจของระบบคัดกรองผู้บริจาคเชิงรุก “NOED” และ “Death Audit” ในโรงพยาบาลเครือข่ายคือข้อใด?',
      qEN: 'What is the core workflow of Proactive Donor Screening (NOED) and Death Audits across hospital networks?',
      optsTH: [
        'รอให้ญาติเดินมาขอติดต่อบริจาคเองที่เคาน์เตอร์ประชาสัมพันธ์',
        'ตรวจเยี่ยมเชิงรุก (Proactive Rounding) ใน ER/ICU ทุกวันสำหรับผู้ป่วย GCS ≤ 8 และทบทวนเวชระเบียนผู้ป่วยสมองบาดเจ็บที่เสียชีวิตทุกรายเพื่อลด Missed Donors',
        'ลบข้อมูลผู้ป่วยที่ไม่ได้บริจาคทิ้งโดยไม่ต้องวิเคราะห์สาเหตุ',
        'บันทึกข้อมูลชื่อจริงและเลขบัตรประชาชนผู้ป่วยลงแดชบอร์ดสาธารณะ'
      ],
      optsEN: [
        'Wait passively for relatives to approach the hospital front desk',
        'Conduct active daily ER/ICU rounding for GCS <= 8 patients and audit neuro-critical deaths to pinpoint and eliminate missed donors',
        'Discard records of non-donated cases without root-cause review',
        'Publish real patient names and national IDs on public dashboards'
      ],
      ans: 1,
      expTH: 'NOED เปลี่ยนจากการตั้งรับเป็นการตรวจเยี่ยม ER/ICU เชิงรุกทุกวันคู่กับ Death Audit เพื่ออุดช่องว่าง Missed Potential Donors ภายใต้มาตรฐาน Zero-PII (บทที่ 19)',
      expEN: 'NOED replaces passive waiting with active daily ER/ICU GCS <= 8 rounding and structured death audits under Zero-PII privacy standards (Module 19).'
    },
    {
      id: 'Q40', mod: 20, set: 'posttest', active: true,
      qTH: 'เส้นทางการเรียนรู้ครบ 5 ขั้นตอนของสถาบัน organ cloud 2.0 เพื่อรับใบประกาศนียบัตรดิจิทัล QR 2 ภาษา และการต่อยอด R2R คือข้อใด?',
      qEN: 'What is the complete 5-step certification pathway in Organ Cloud 2.0 and how does it support R2R research?',
      optsTH: [
        'สมัครเรียนแล้วดาวน์โหลดใบประกาศนียบัตรทันทีโดยไม่ต้องสอบ',
        'Pre-test → 20 บทเรียน/เทียบโอน Onsite → ห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา → Post-test ≥ 80% → ใบประกาศฯ QR 2 ภาษา พร้อมส่งออกข้อมูล OSCE แบบ Zero-PII สู่งานวิจัย R2R',
        'สอบเฉพาะ Pre-test ให้ได้ 50% ก็รับหน่วยคะแนน CNEU ได้ทันที',
        'เข้าชมวิดีโอเฉพาะบทที่ 1 เพียงบทเดียว'
      ],
      optsEN: [
        'Register and download the certificate immediately without testing',
        'Pre-test -> 20 Modules/Onsite transfer -> 3D AI Skill Lab (Khun Nicha) -> Post-test >= 80% -> Bilingual QR Certificate, with Zero-PII OSCE metrics powering R2R research',
        'Score 50% on the Pre-test to claim CNEU credits instantly',
        'Watch Module 1 only'
      ],
      ans: 1,
      expTH: 'ครบทั้ง 5 ขั้นตอนมาตรฐานปี 2027 พร้อมเชื่อมห้องฝึก 3 มิติคุณฌิชาและนำข้อมูลตัวชี้วัดแบบ Zero-PII ไปต่อยอดงานวิจัย R2R พัฒนาคุณภาพระดับชาติได้ทันที (บทที่ 20)',
      expEN: 'Completing all 5 steps earns your bilingual QR certificate while anonymized conversion and OSCE metrics drive R2R clinical quality research (Module 20).'
    }
  ];

  // ==========================================================================
  // 2. LIVE RUNTIME STORE (DEFAULTS + LOCAL CACHE + FIRESTORE ADMIN OVERRIDES)
  // ==========================================================================
  var store = {
    config: Object.assign({}, DEFAULT_CONFIG),
    questions: cloneQuestions(DEFAULT_EXAM_BANK_40),
    source: 'default_40',
    updatedAt: null,
    updatedBy: ''
  };

  function cloneQuestions(arr) {
    return (Array.isArray(arr) ? arr : []).map(function (q, idx) {
      var optsTH = Array.isArray(q.optsTH) ? q.optsTH.slice(0, 4) : ['', '', '', ''];
      var optsEN = Array.isArray(q.optsEN) ? q.optsEN.slice(0, 4) : optsTH.slice();
      while (optsTH.length < 4) optsTH.push('');
      while (optsEN.length < 4) optsEN.push('');
      return {
        id: String(q.id || ('Q' + String(idx + 1).padStart(2, '0'))),
        mod: Math.max(1, Math.min(20, parseInt(q.mod, 10) || ((idx % 20) + 1))),
        set: (q.set === 'pretest' || q.set === 'posttest' || q.set === 'both') ? q.set : (idx < 20 ? 'pretest' : 'posttest'),
        active: q.active !== false,
        qTH: String(q.qTH || ''),
        qEN: String(q.qEN || q.qTH || ''),
        optsTH: optsTH,
        optsEN: optsEN,
        ans: Math.max(0, Math.min(3, parseInt(q.ans, 10) || 0)),
        expTH: String(q.expTH || ''),
        expEN: String(q.expEN || '')
      };
    });
  }

  function applyRemoteData(rawData) {
    if (!rawData || typeof rawData !== 'object') return false;
    if (Array.isArray(rawData.questions) && rawData.questions.length > 0) {
      store.questions = cloneQuestions(rawData.questions);
      store.source = 'firestore_admin';
    }
    if (rawData.config && typeof rawData.config === 'object') {
      store.config = Object.assign({}, DEFAULT_CONFIG, rawData.config);
    }
    if (rawData.updatedAt) store.updatedAt = rawData.updatedAt;
    if (rawData.updatedBy) store.updatedBy = String(rawData.updatedBy);
    try {
      localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify({
        config: store.config,
        questions: store.questions,
        updatedAt: store.updatedAt
      }));
    } catch (_) {}
    return true;
  }

  // Hydrate instantly from localStorage cache if Admin previously synced
  try {
    var cachedRaw = localStorage.getItem(LOCAL_CACHE_KEY);
    if (cachedRaw) {
      var parsedCache = JSON.parse(cachedRaw);
      if (parsedCache && Array.isArray(parsedCache.questions) && parsedCache.questions.length > 0) {
        store.questions = cloneQuestions(parsedCache.questions);
        if (parsedCache.config) store.config = Object.assign({}, DEFAULT_CONFIG, parsedCache.config);
        store.updatedAt = parsedCache.updatedAt || null;
        store.source = 'local_cache';
      }
    }
  } catch (_) {}

  // ==========================================================================
  // 3. EXAM SELECTION & GRADING ENGINE (PRE-TEST / POST-TEST)
  // ==========================================================================
  function getQuestionsFor(examType) {
    var type = examType === 'posttest' ? 'posttest' : (examType === 'all' ? 'all' : 'pretest');
    var activeList = store.questions.filter(function (q) { return q.active !== false; });
    if (type === 'all') return cloneQuestions(activeList);

    var filtered;
    if (store.config.mode === 'all_40') {
      filtered = activeList;
    } else {
      filtered = activeList.filter(function (q) {
        return q.set === type || q.set === 'both';
      });
      if (filtered.length === 0) filtered = activeList;
    }

    var out = cloneQuestions(filtered);
    if (store.config.shuffleQuestions) {
      for (var i = out.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
      }
    }
    return out;
  }

  function gradeSubmission(questionsArr, answersMap) {
    var list = Array.isArray(questionsArr) ? questionsArr : [];
    var ans = answersMap || {};
    var correct = 0;
    var missedModulesMap = {};
    var breakdown = [];

    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      var picked = ans[i];
      var isOk = picked === q.ans;
      if (isOk) correct += 1;
      else missedModulesMap[q.mod] = true;
      breakdown.push({
        index: i,
        id: q.id,
        mod: q.mod,
        picked: picked,
        correctAns: q.ans,
        isCorrect: isOk
      });
    }

    var total = Math.max(1, list.length);
    var pct = Math.round((correct / total) * 100);
    var passThreshold = Number(store.config.passPercent || 80);
    var weakModules = Object.keys(missedModulesMap).map(function (k) { return parseInt(k, 10); }).sort(function (a, b) { return a - b; });

    return {
      correct: correct,
      total: list.length,
      pct: pct,
      passThreshold: passThreshold,
      passed: pct >= passThreshold,
      scoreStr: correct + '/' + list.length,
      weakModules: weakModules,
      breakdown: breakdown
    };
  }

  // ==========================================================================
  // 4. FIRESTORE READ / WRITE HELPERS (FOR ADMIN.HTML & LEARNING-INDEX.HTML)
  // ==========================================================================
  async function loadFromFirestore(db, fs) {
    if (!db || !fs) return { ok: false, data: store };
    try {
      var ref = fs.doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_config', 'exams');
      var snap = await fs.getDoc(ref);
      if (snap.exists()) {
        applyRemoteData(snap.data());
        return { ok: true, fromCloud: true, data: store };
      }
      return { ok: true, fromCloud: false, data: store };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Firestore read error', data: store };
    }
  }

  async function saveToFirestore(db, fs, payload, adminLabel) {
    if (!db || !fs) return { ok: false, error: 'Firestore instance not provided' };
    try {
      var nextQuestions = cloneQuestions((payload && payload.questions) || store.questions);
      var nextConfig = Object.assign({}, DEFAULT_CONFIG, (payload && payload.config) || store.config);
      var docData = {
        version: VERSION,
        config: nextConfig,
        questions: nextQuestions,
        totalCount: nextQuestions.length,
        updatedAt: new Date().toISOString(),
        updatedBy: String(adminLabel || 'Admin')
      };
      var ref = fs.doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_config', 'exams');
      await fs.setDoc(ref, docData, { merge: true });
      applyRemoteData(docData);
      return { ok: true, data: docData };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Firestore write error' };
    }
  }

  // ==========================================================================
  // 5. DROP-IN VISUAL ADMIN EXAM EDITOR (ZERO alert()/confirm() — READY FOR ADMIN.HTML)
  //    Usage in admin.html:
  //      window.RJCLOUD_EXAM_BANK.mountAdminEditor(document.getElementById('examAdminHost'), { db, fs, adminName });
  // ==========================================================================
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mountAdminEditor(containerEl, opts) {
    if (!containerEl) return null;
    var o = opts || {};
    var edState = {
      questions: cloneQuestions(store.questions),
      config: Object.assign({}, store.config),
      filterSet: 'all', // 'all' | 'pretest' | 'posttest' | 'both'
      filterMod: 0,     // 0 = all, 1..20 = specific module
      search: '',
      expandedId: null,
      saving: false,
      confirmReset: false,
      confirmDeleteId: null,
      statusMsg: '',
      statusErr: false
    };

    function notify(msg, isErr) {
      edState.statusMsg = msg;
      edState.statusErr = Boolean(isErr);
      render();
      if (typeof o.onNotify === 'function') o.onNotify(msg, Boolean(isErr));
    }

    function getFiltered() {
      var qLow = edState.search.trim().toLowerCase();
      return edState.questions.filter(function (item) {
        if (edState.filterSet !== 'all' && item.set !== edState.filterSet) return false;
        if (edState.filterMod > 0 && item.mod !== edState.filterMod) return false;
        if (qLow) {
          var hay = (item.id + ' ' + item.qTH + ' ' + item.qEN + ' ' + item.expTH).toLowerCase();
          if (hay.indexOf(qLow) === -1) return false;
        }
        return true;
      });
    }

    function render() {
      var list = getFiltered();
      var preCnt = edState.questions.filter(function (q) { return q.active !== false && (q.set === 'pretest' || q.set === 'both'); }).length;
      var postCnt = edState.questions.filter(function (q) { return q.active !== false && (q.set === 'posttest' || q.set === 'both'); }).length;

      containerEl.innerHTML =
        '<div style="font-family:Anuphan,Inter,sans-serif;display:flex;flex-direction:column;gap:14px;">' +
          // Header & Cloud Save Bar
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-radius:20px;background:rgba(15,118,110,0.08);border:1px solid rgba(15,118,110,0.22);">' +
            '<div>' +
              '<div style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:#0f766e;">EXAM BANK MANAGER • 40 QUESTIONS (MODULES 1–20)</div>' +
              '<div style="font-size:13px;font-weight:600;margin-top:2px;">ทั้งหมด ' + edState.questions.length + ' ข้อ (Pre-test ' + preCnt + ' ข้อ • Post-test ' + postCnt + ' ข้อ • เกณฑ์ผ่าน ≥ ' + edState.config.passPercent + '%)</div>' +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
              '<button type="button" data-ed-act="add" style="padding:7px 14px;border-radius:999px;border:1px solid #0f766e;background:#fff;color:#0f766e;font-size:12px;font-weight:600;cursor:pointer;">+ เพิ่มข้อสอบ</button>' +
              '<button type="button" data-ed-act="export" style="padding:7px 14px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:12px;font-weight:600;cursor:pointer;">⬇ Export JSON</button>' +
              '<label style="padding:7px 14px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;">⬆ Import JSON<input type="file" accept=".json" data-ed-import="1" style="display:none;" /></label>' +
              '<button type="button" data-ed-act="reset" style="padding:7px 14px;border-radius:999px;border:1px solid #f59e0b;background:' + (edState.confirmReset ? '#b45309' : '#fff') + ';color:' + (edState.confirmReset ? '#fff' : '#b45309') + ';font-size:12px;font-weight:600;cursor:pointer;">' + (edState.confirmReset ? 'ยืนยันคืนค่า 40 ข้อ?' : '↺ คืนค่ามาตรฐาน 40 ข้อ') + '</button>' +
              '<button type="button" data-ed-act="save" ' + (edState.saving ? 'disabled' : '') + ' style="padding:8px 18px;border-radius:999px;border:none;background:linear-gradient(135deg,#0f766e,#0284c7);color:#fff;font-size:12px;font-weight:700;cursor:pointer;">' + (edState.saving ? '⏳ กำลังบันทึก...' : '💾 บันทึกขึ้น Cloud (Firestore)') + '</button>' +
            '</div>' +
          '</div>' +

          (edState.statusMsg
            ? '<div style="padding:10px 14px;border-radius:14px;font-size:12px;font-weight:600;background:' + (edState.statusErr ? 'rgba(190,18,60,0.12)' : 'rgba(15,118,110,0.12)') + ';color:' + (edState.statusErr ? '#be123c' : '#0f766e') + ';">' + esc(edState.statusMsg) + '</div>'
            : '') +

          // Global Exam Settings Row
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;padding:12px 14px;border-radius:18px;background:rgba(148,163,184,0.10);border:1px solid rgba(148,163,184,0.22);font-size:12px;">' +
            '<label style="display:flex;flex-direction:column;gap:4px;"><strong>รูปแบบชุดข้อสอบ</strong>' +
              '<select data-ed-cfg="mode" style="padding:7px 10px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;">' +
                '<option value="split_20_20" ' + (edState.config.mode === 'split_20_20' ? 'selected' : '') + '>แยกชุด Pre-test (20) / Post-test (20)</option>' +
                '<option value="all_40" ' + (edState.config.mode === 'all_40' ? 'selected' : '') + '>ใช้ทุกข้อที่เปิดใช้งาน (40 ข้อทั้งคู่)</option>' +
              '</select>' +
            '</label>' +
            '<label style="display:flex;flex-direction:column;gap:4px;"><strong>เกณฑ์สอบผ่าน Post-test (%)</strong>' +
              '<input type="number" min="50" max="100" step="5" data-ed-cfg="passPercent" value="' + edState.config.passPercent + '" style="padding:7px 10px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;" />' +
            '</label>' +
            '<label style="display:flex;align-items:center;gap:8px;padding-top:18px;cursor:pointer;">' +
              '<input type="checkbox" data-ed-cfg="shuffleQuestions" ' + (edState.config.shuffleQuestions ? 'checked' : '') + ' />' +
              '<span>สลับลำดับข้อสอบอัตโนมัติ (Shuffle)</span>' +
            '</label>' +
          '</div>' +

          // Filter & Search Bar
          '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
            '<select data-ed-filter="set" style="padding:7px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12px;">' +
              '<option value="all" ' + (edState.filterSet === 'all' ? 'selected' : '') + '>ทุกชุด (' + edState.questions.length + ')</option>' +
              '<option value="pretest" ' + (edState.filterSet === 'pretest' ? 'selected' : '') + '>เฉพาะ Pre-test</option>' +
              '<option value="posttest" ' + (edState.filterSet === 'posttest' ? 'selected' : '') + '>เฉพาะ Post-test</option>' +
              '<option value="both" ' + (edState.filterSet === 'both' ? 'selected' : '') + '>ใช้ทั้ง Pre & Post</option>' +
            '</select>' +
            '<select data-ed-filter="mod" style="padding:7px 12px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12px;">' +
              '<option value="0">ทุกบทเรียน (บทที่ 1–20)</option>' +
              Array.from({ length: 20 }, function (_, idx) {
                var n = idx + 1;
                return '<option value="' + n + '" ' + (edState.filterMod === n ? 'selected' : '') + '>บทที่ ' + String(n).padStart(2, '0') + '</option>';
              }).join('') +
            '</select>' +
            '<input type="search" data-ed-filter="search" value="' + esc(edState.search) + '" placeholder="ค้นหาโจทย์ รหัสข้อ หรือคำอธิบาย..." style="flex:1;min-width:180px;padding:7px 14px;border-radius:999px;border:1px solid #cbd5e1;background:#fff;color:#0f172a;font-size:12px;" />' +
          '</div>' +

          // Question Cards List
          '<div style="display:flex;flex-direction:column;gap:8px;">' +
            list.map(function (q) {
              var isOpen = edState.expandedId === q.id;
              var badgeBg = q.set === 'pretest' ? '#0284c7' : (q.set === 'posttest' ? '#0f766e' : '#a16207');
              var badgeTxt = q.set === 'pretest' ? 'PRE' : (q.set === 'posttest' ? 'POST' : 'BOTH');
              return (
                '<div style="border-radius:16px;border:1px solid ' + (isOpen ? '#0f766e' : 'rgba(148,163,184,0.28)') + ';background:rgba(255,255,255,0.88);overflow:hidden;">' +
                  '<div data-ed-toggle="' + esc(q.id) + '" style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;cursor:pointer;">' +
                    '<div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">' +
                      '<span style="font-family:monospace;font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;color:#fff;background:' + badgeBg + ';">' + esc(q.id) + ' • ' + badgeTxt + '</span>' +
                      '<span style="font-family:monospace;font-size:10px;padding:2px 7px;border-radius:999px;background:#f1f5f9;color:#0f766e;font-weight:700;">MOD ' + String(q.mod).padStart(2, '0') + '</span>' +
                      '<span style="font-size:12.5px;font-weight:600;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:' + (q.active ? '1' : '0.45') + ';">' + esc(q.qTH || q.qEN) + '</span>' +
                    '</div>' +
                    '<span style="font-size:11px;font-weight:600;color:#64748b;flex-shrink:0;">' + (q.active ? 'เปิด' : 'ปิด') + ' • ' + (isOpen ? 'ซ่อน ▴' : 'แก้ไข ▾') + '</span>' +
                  '</div>' +
                  (isOpen
                    ? '<div style="padding:12px 14px;border-top:1px solid rgba(148,163,184,0.22);display:flex;flex-direction:column;gap:10px;font-size:12px;color:#0f172a;">' +
                        '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
                          '<label>บทเรียน: <select data-q-field="' + esc(q.id) + ':mod" style="padding:4px 8px;border-radius:8px;border:1px solid #cbd5e1;">' +
                            Array.from({ length: 20 }, function (_, i) { return '<option value="' + (i + 1) + '" ' + (q.mod === i + 1 ? 'selected' : '') + '>บทที่ ' + (i + 1) + '</option>'; }).join('') +
                          '</select></label>' +
                          '<label>ชุดข้อสอบ: <select data-q-field="' + esc(q.id) + ':set" style="padding:4px 8px;border-radius:8px;border:1px solid #cbd5e1;">' +
                            '<option value="pretest" ' + (q.set === 'pretest' ? 'selected' : '') + '>Pre-test</option>' +
                            '<option value="posttest" ' + (q.set === 'posttest' ? 'selected' : '') + '>Post-test</option>' +
                            '<option value="both" ' + (q.set === 'both' ? 'selected' : '') + '>ใช้ทั้ง Pre & Post</option>' +
                          '</select></label>' +
                          '<label>เฉลยที่ถูก: <select data-q-field="' + esc(q.id) + ':ans" style="padding:4px 8px;border-radius:8px;border:1px solid #0f766e;font-weight:700;color:#0f766e;">' +
                            ['A (ข้อ 1)', 'B (ข้อ 2)', 'C (ข้อ 3)', 'D (ข้อ 4)'].map(function (lb, ai) { return '<option value="' + ai + '" ' + (q.ans === ai ? 'selected' : '') + '>' + lb + '</option>'; }).join('') +
                          '</select></label>' +
                          '<label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;"><input type="checkbox" data-q-field="' + esc(q.id) + ':active" ' + (q.active ? 'checked' : '') + ' /> เปิดใช้งาน</label>' +
                          '<button type="button" data-q-del="' + esc(q.id) + '" style="margin-left:auto;padding:4px 10px;border-radius:999px;border:1px solid #be123c;background:' + (edState.confirmDeleteId === q.id ? '#be123c' : '#fff') + ';color:' + (edState.confirmDeleteId === q.id ? '#fff' : '#be123c') + ';font-size:11px;font-weight:600;cursor:pointer;">' + (edState.confirmDeleteId === q.id ? 'คลิกซ้ำเพื่อลบข้อนี้' : '🗑️ ลบข้อนี้') + '</button>' +
                        '</div>' +
                        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
                          '<label style="display:flex;flex-direction:column;gap:3px;"><strong>โจทย์ (ภาษาไทย)</strong><textarea rows="2" data-q-field="' + esc(q.id) + ':qTH" style="padding:6px 8px;border-radius:10px;border:1px solid #cbd5e1;width:100%;">' + esc(q.qTH) + '</textarea></label>' +
                          '<label style="display:flex;flex-direction:column;gap:3px;"><strong>Question (English)</strong><textarea rows="2" data-q-field="' + esc(q.id) + ':qEN" style="padding:6px 8px;border-radius:10px;border:1px solid #cbd5e1;width:100%;">' + esc(q.qEN) + '</textarea></label>' +
                        '</div>' +
                        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
                          [0, 1, 2, 3].map(function (oi) {
                            var letter = String.fromCharCode(65 + oi);
                            return (
                              '<div style="display:flex;flex-direction:column;gap:4px;padding:6px;border-radius:10px;background:' + (q.ans === oi ? 'rgba(15,118,110,0.10)' : '#f8fafc') + ';border:1px solid ' + (q.ans === oi ? '#0f766e' : '#e2e8f0') + ';">' +
                                '<strong style="font-size:11px;color:' + (q.ans === oi ? '#0f766e' : '#475569') + ';">ตัวเลือก ' + letter + (q.ans === oi ? ' ✓ (เฉลย)' : '') + '</strong>' +
                                '<input type="text" data-q-opt="' + esc(q.id) + ':optsTH:' + oi + '" value="' + esc(q.optsTH[oi] || '') + '" placeholder="ภาษาไทย..." style="padding:5px 8px;border-radius:8px;border:1px solid #cbd5e1;font-size:11.5px;" />' +
                                '<input type="text" data-q-opt="' + esc(q.id) + ':optsEN:' + oi + '" value="' + esc(q.optsEN[oi] || '') + '" placeholder="English..." style="padding:5px 8px;border-radius:8px;border:1px solid #cbd5e1;font-size:11.5px;" />' +
                              '</div>'
                            );
                          }).join('') +
                        '</div>' +
                        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
                          '<label style="display:flex;flex-direction:column;gap:3px;"><strong>คำอธิบายเฉลย (TH)</strong><textarea rows="2" data-q-field="' + esc(q.id) + ':expTH" style="padding:6px 8px;border-radius:10px;border:1px solid #cbd5e1;width:100%;">' + esc(q.expTH) + '</textarea></label>' +
                          '<label style="display:flex;flex-direction:column;gap:3px;"><strong>Clinical Rationale (EN)</strong><textarea rows="2" data-q-field="' + esc(q.id) + ':expEN" style="padding:6px 8px;border-radius:10px;border:1px solid #cbd5e1;width:100%;">' + esc(q.expEN) + '</textarea></label>' +
                        '</div>' +
                      '</div>'
                    : '') +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';

      // Bind editor actions
      containerEl.querySelectorAll('[data-ed-toggle]').forEach(function (el) {
        el.addEventListener('click', function () {
          var id = el.getAttribute('data-ed-toggle');
          edState.expandedId = edState.expandedId === id ? null : id;
          edState.confirmDeleteId = null;
          render();
        });
      });

      containerEl.querySelectorAll('[data-ed-cfg]').forEach(function (el) {
        el.addEventListener('change', function () {
          var k = el.getAttribute('data-ed-cfg');
          if (k === 'passPercent') edState.config.passPercent = Math.max(50, Math.min(100, parseInt(el.value, 10) || 80));
          else if (k === 'shuffleQuestions') edState.config.shuffleQuestions = Boolean(el.checked);
          else edState.config[k] = el.value;
          render();
        });
      });

      containerEl.querySelectorAll('[data-ed-filter]').forEach(function (el) {
        var evName = el.tagName === 'INPUT' ? 'input' : 'change';
        el.addEventListener(evName, function () {
          var k = el.getAttribute('data-ed-filter');
          if (k === 'mod') edState.filterMod = parseInt(el.value, 10) || 0;
          else if (k === 'set') edState.filterSet = el.value;
          else edState.search = el.value;
          render();
        });
      });

      containerEl.querySelectorAll('[data-q-field]').forEach(function (el) {
        var evName = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
        el.addEventListener(evName, function () {
          var parts = el.getAttribute('data-q-field').split(':');
          var item = edState.questions.find(function (x) { return x.id === parts[0]; });
          if (!item) return;
          var field = parts[1];
          if (field === 'mod' || field === 'ans') { item[field] = parseInt(el.value, 10) || 0; render(); }
          else if (field === 'active') { item.active = Boolean(el.checked); render(); }
          else if (field === 'set') { item.set = el.value; render(); }
          else { item[field] = el.value; }
        });
      });

      containerEl.querySelectorAll('[data-q-opt]').forEach(function (el) {
        el.addEventListener('input', function () {
          var parts = el.getAttribute('data-q-opt').split(':');
          var item = edState.questions.find(function (x) { return x.id === parts[0]; });
          if (!item) return;
          item[parts[1]][parseInt(parts[2], 10)] = el.value;
        });
      });

      containerEl.querySelectorAll('[data-q-del]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-q-del');
          if (edState.confirmDeleteId !== id) {
            edState.confirmDeleteId = id;
            render();
            return;
          }
          edState.questions = edState.questions.filter(function (x) { return x.id !== id; });
          edState.expandedId = null;
          edState.confirmDeleteId = null;
          notify('ลบข้อสอบ ' + id + ' แล้ว (กด “💾 บันทึกขึ้น Cloud” เพื่อยืนยัน)', false);
        });
      });

      var impEl = containerEl.querySelector('[data-ed-import]');
      if (impEl) {
        impEl.addEventListener('change', function () {
          var f = impEl.files && impEl.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function () {
            try {
              var parsed = JSON.parse(String(reader.result || '{}'));
              var arr = Array.isArray(parsed) ? parsed : parsed.questions;
              if (!Array.isArray(arr) || arr.length === 0) throw new Error('ไม่พบรายการข้อสอบในไฟล์ JSON');
              edState.questions = cloneQuestions(arr);
              if (parsed.config) edState.config = Object.assign({}, DEFAULT_CONFIG, parsed.config);
              notify('✓ นำเข้าข้อสอบ ' + edState.questions.length + ' ข้อเรียบร้อย (กด “💾 บันทึกขึ้น Cloud” เพื่อเผยแพร่)', false);
            } catch (err) {
              notify('⚠️ ไฟล์ JSON ไม่ถูกต้อง: ' + (err && err.message ? err.message : ''), true);
            }
          };
          reader.readAsText(f);
        });
      }

      containerEl.querySelectorAll('[data-ed-act]').forEach(function (btn) {
        btn.addEventListener('click', async function () {
          var act = btn.getAttribute('data-ed-act');
          if (act === 'add') {
            var nextNum = edState.questions.length + 1;
            var newId = 'Q' + String(nextNum).padStart(2, '0');
            edState.questions.unshift({
              id: newId, mod: edState.filterMod > 0 ? edState.filterMod : 1,
              set: edState.filterSet === 'posttest' ? 'posttest' : 'pretest',
              active: true, qTH: 'ข้อสอบใหม่...', qEN: 'New clinical question...',
              optsTH: ['ตัวเลือก ก', 'ตัวเลือก ข', 'ตัวเลือก ค', 'ตัวเลือก ง'],
              optsEN: ['Option A', 'Option B', 'Option C', 'Option D'],
              ans: 0, expTH: '', expEN: ''
            });
            edState.expandedId = newId;
            notify('เพิ่มข้อสอบ ' + newId + ' ด้านบนสุดแล้วค่ะ', false);
          } else if (act === 'export') {
            var blob = new Blob([JSON.stringify({ version: VERSION, config: edState.config, questions: edState.questions }, null, 2)], { type: 'application/json' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url; a.download = 'organ-cloud-exam-bank-40.json';
            a.click();
            setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
            notify('⬇ ส่งออกไฟล์ JSON ครบ ' + edState.questions.length + ' ข้อเรียบร้อยค่ะ', false);
          } else if (act === 'reset') {
            if (!edState.confirmReset) { edState.confirmReset = true; render(); return; }
            edState.confirmReset = false;
            edState.questions = cloneQuestions(DEFAULT_EXAM_BANK_40);
            edState.config = Object.assign({}, DEFAULT_CONFIG);
            notify('↺ คืนค่าคลังข้อสอบมาตรฐาน 40 ข้อแล้ว (กด “💾 บันทึกขึ้น Cloud” เพื่อทับฐานข้อมูล)', false);
          } else if (act === 'save') {
            edState.saving = true; render();
            applyRemoteData({ config: edState.config, questions: edState.questions, updatedAt: new Date().toISOString() });
            if (o.db && o.fs) {
              var res = await saveToFirestore(o.db, o.fs, { config: edState.config, questions: edState.questions }, o.adminName || 'Admin');
              edState.saving = false;
              if (res.ok) notify('✓ บันทึกคลังข้อสอบ ' + edState.questions.length + ' ข้อขึ้น Firestore สำเร็จแล้วค่ะ', false);
              else notify('⚠️ บันทึกขึ้น Firestore ไม่สำเร็จ: ' + res.error, true);
            } else {
              edState.saving = false;
              notify('✓ บันทึกลงแคชเครื่องเรียบร้อย (เชื่อมต่อ Firestore ใน admin.html เพื่อบันทึกขึ้น Cloud)', false);
            }
          }
        });
      });
    }

    // Pull latest from Firestore on mount if provided
    if (o.db && o.fs) {
      loadFromFirestore(o.db, o.fs).then(function (r) {
        if (r && r.fromCloud) {
          edState.questions = cloneQuestions(store.questions);
          edState.config = Object.assign({}, store.config);
          render();
        }
      });
    }
    render();
    return { refresh: render, getDraft: function () { return { config: edState.config, questions: edState.questions }; } };
  }

  global.RJCLOUD_EXAM_BANK = {
    version: VERSION,
    DEFAULT_CONFIG: DEFAULT_CONFIG,
    DEFAULT_EXAM_BANK_40: DEFAULT_EXAM_BANK_40,
    getConfig: function () { return Object.assign({}, store.config); },
    getAllQuestions: function () { return cloneQuestions(store.questions); },
    getQuestionsFor: getQuestionsFor,
    gradeSubmission: gradeSubmission,
    applyRemoteData: applyRemoteData,
    loadFromFirestore: loadFromFirestore,
    saveToFirestore: saveToFirestore,
    mountAdminEditor: mountAdminEditor
  };
})(typeof window !== 'undefined' ? window : globalThis);
