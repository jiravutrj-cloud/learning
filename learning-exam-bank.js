/**
 * ============================================================================
 * organ cloud 2.0 — International Clinical Examination Bank (40 Questions)
 * Physician & Transplant Nurse Board Standard (v2027.215)
 * Center of Excellence in Organ Transplantation, Rajavithi Hospital
 * ----------------------------------------------------------------------------
 * - 40 Bilingual (TH/EN) Questions mapped 1:1 across all 20 Video Modules
 *   • Pre-test (Q01–Q20): Clinical Foundations, Guidelines & Pathophysiology
 *   • Post-test (Q21–Q40): Applied Clinical Vignettes & Bedside Management
 * - Balanced Answer Distribution (10 A / 10 B / 10 C / 10 D)
 * - Bloom's Taxonomy (Apply / Analyze / Evaluate) + Evidence-Based References
 * - Seamless Firestore Sync (artifacts/{appId}/public/data/elearning_config/exams)
 * - Compatible with learning-index.html & admin.html (v2027.214+)
 * ============================================================================
 */
(function (global) {
  'use strict';

  const VERSION = '2027.215';
  const DEFAULT_APP_ID = 'rjcloud-organ-2027';
  const DEFAULT_PASS_PERCENT = 80;
  const STORAGE_CACHE_KEY = 'rjcloud_exam_bank_cache_v2027_215';

  const DEFAULT_EXAM_BANK = [
  {
    "id": "Q01",
    "set": "pre",
    "moduleId": 1,
    "bloomLevel": "Analyze",
    "competencyDomain": "Service Plan & Health Systems",
    "reference": "MOPH Service Plan (Organ Donation & Transplantation) / WHO Global Observatory on Donation and Transplantation",
    "qTH": "ตามกรอบยุทธศาสตร์ Service Plan สาขารับบริจาคและปลูกถ่ายอวัยวะ ตัวชี้วัดหลัก (KPI) ใดสะท้อนประสิทธิภาพการค้นหาและเปลี่ยนผู้ป่วยสมองตายให้เป็นผู้บริจาคอวัยวะในโรงพยาบาลระดับตติยภูมิได้ดีที่สุด?",
    "qEN": "Under the Ministry of Public Health Service Plan for Organ Donation and Transplantation, which key performance indicator (KPI) best reflects a tertiary hospital's efficiency in converting brain-dead patients into actual organ donors?",
    "optionsTH": [
      "จำนวนบัตรแสดงความจำนงบริจาคอวัยวะที่ประชาชนลงทะเบียนใหม่ในเขตสุขภาพ",
      "อัตราการเปลี่ยนผู้บริจาคที่มีศักยภาพเป็นผู้บริจาคจริง (Conversion Rate) และจำนวนผู้บริจาคต่อล้านประชากร (PMP)",
      "จำนวนเตียง ICU ทั้งหมดของโรงพยาบาลเมื่อเทียบกับจำนวนประชากรในจังหวัด",
      "ร้อยละของผู้ป่วยโรคไตเรื้อรังระยะสุดท้ายที่เริ่มฟอกเลือดด้วยเครื่องไตเทียม"
    ],
    "optionsEN": [
      "Number of newly signed public organ donor registry cards within the health region",
      "Potential-to-actual donor conversion rate and deceased donors per million population (PMP)",
      "Total ICU bed capacity relative to the provincial population",
      "Percentage of end-stage renal disease patients initiating maintenance hemodialysis"
    ],
    "answer": 1,
    "explainTH": "มาตรฐานสากล (WHO/GODT) และ Service Plan ใช้ Conversion Rate (ร้อยละของผู้ป่วยสมองตายที่เหมาะสมซึ่งได้รับการยินยอมและบริจาคจริง) ร่วมกับ PMP (Per Million Population) เป็นตัวชี้วัดสมรรถนะของระบบค้นหา ประเมิน และประสานงานในโรงพยาบาล",
    "explainEN": "International benchmarks (WHO/GODT) and the Service Plan utilize the donor Conversion Rate and deceased donors per million population (PMP) to measure hospital-level donor identification, evaluation, and family consent effectiveness."
  },
  {
    "id": "Q02",
    "set": "pre",
    "moduleId": 2,
    "bloomLevel": "Apply",
    "competencyDomain": "Ocular & Corneal Donation",
    "reference": "Eye Bank Association of America (EBAA) / Thai Red Cross Eye Bank Medical Standards",
    "qTH": "ข้อใดเป็นข้อห้ามเด็ดขาด (Absolute Contraindication) ในการคัดกรองผู้เสียชีวิตเพื่อบริจาคกระจกตาสำหรับการปลูกถ่ายเชิงแสง (Optical Keratoplasty)?",
    "qEN": "Which of the following represents an absolute contraindication to corneal donation for optical keratoplasty during donor screening?",
    "optionsTH": [
      "ผู้เสียชีวิตอายุ 72 ปี ที่มีประวัติผ่าตัดต้อกระจกและใส่เลนส์แก้วตาเทียม (Pseudophakia) มาแล้ว 3 ปี",
      "ผู้เสียชีวิตจากมะเร็งตับระยะลุกลามที่ไม่มีการแพร่กระจายเข้าลูกตา",
      "ผู้เสียชีวิตที่มีภาวะติดเชื้อพิษสุนัขบ้า (Rabies) หรือโรคพรีออน (Creutzfeldt-Jakob Disease)",
      "ผู้เสียชีวิตที่มีภาวะสายตาสั้นร่วมกับโรคเบาหวานชนิดที่ 2 ที่ควบคุมระดับน้ำตาลได้"
    ],
    "optionsEN": [
      "A 72-year-old decedent with a history of uncomplicated cataract extraction and intraocular lens implantation 3 years prior",
      "A decedent with metastatic hepatocellular carcinoma without intraocular involvement",
      "A decedent with confirmed rabies encephalitis or Creutzfeldt-Jakob disease (prion disease)",
      "A decedent with myopia and well-controlled type 2 diabetes mellitus"
    ],
    "answer": 2,
    "explainTH": "ตามมาตรฐาน EBAA และศูนย์ดวงตาสภากาชาดไทย โรคติดเชื้อระบบประสาทที่รุนแรงและติดต่อผ่านเนื้อเยื่อตาได้ เช่น Rabies, CJD (Prion), HIV, Active Viral Hepatitis และมะเร็งของลูกตา/เม็ดเลือดขาว เป็นข้อห้ามเด็ดขาด ส่วนมะเร็งอวัยวะแข็งนอกลูกตาที่ไม่ใช่ Retinoblastoma/Melanoma หรือเบาหวานไม่ถือเป็นข้อห้ามเด็ดขาดสำหรับกระจกตา",
    "explainEN": "Per EBAA and Thai Red Cross Eye Bank standards, transmissible fatal neurological infections (rabies, prion/CJD), HIV, active viral hepatitis, and hematologic/ocular malignancies are absolute contraindications. Solid extraocular malignancies (excluding ocular melanoma/retinoblastoma) and controlled diabetes do not automatically preclude corneal donation."
  },
  {
    "id": "Q03",
    "set": "pre",
    "moduleId": 3,
    "bloomLevel": "Analyze",
    "competencyDomain": "Medical Ethics & Law",
    "reference": "Declaration of Istanbul / WHO Guiding Principles / Thai Medical Council & Thai Red Cross Regulations",
    "qTH": "ตามหลักจริยธรรมสากล (Declaration of Istanbul) และข้อบังคับแพทยสภาว่าด้วยการปลูกถ่ายอวัยวะ ข้อใดถูกต้องเกี่ยวกับหลักความโปร่งใสและบทบาทของแพทย์?",
    "qEN": "According to the Declaration of Istanbul and Thai Medical Council transplantation regulations, which principle accurately governs ethical transparency and physician roles?",
    "optionsTH": [
      "แพทย์ผู้ลงนามวินิจฉัยภาวะสมองตายต้องไม่มีส่วนเกี่ยวข้องกับทีมผ่าตัดปลูกถ่ายอวัยวะหรือการดูแลผู้รับอวัยวะ",
      "ครอบครัวผู้บริจาคสามารถระบุเลือกผู้รับอวัยวะนอกระบบบัญชีรอรับของศูนย์รับบริจาคอวัยวะได้หากมีความคุ้นเคย",
      "โรงพยาบาลสามารถมอบเงินชดเชยเชิงพาณิชย์ให้ครอบครัวผู้บริจาคเพื่อเพิ่มอัตราการยินยอม",
      "ผู้บริจาคที่มีบัตรแสดงความจำนงแล้วสามารถนำอวัยวะออกได้ทันทีโดยไม่จำเป็นต้องแจ้งญาติสายตรง"
    ],
    "optionsEN": [
      "Physicians certifying brain death must be completely independent from the organ procurement and recipient transplant teams",
      "Donor families may bypass the national waiting list to direct deceased donor organs to acquaintances",
      "Hospitals may provide commercial financial incentives to families to improve organ consent rates",
      "A signed donor card permits immediate organ recovery without informing or obtaining family consent"
    ],
    "answer": 0,
    "explainTH": "หลัก Conflict-of-Interest Separation บังคับให้คณะแพทย์ผู้วินิจฉัยสมองตายแยกขาดจากทีมจัดเก็บและทีมปลูกถ่ายอวัยวะอย่างเด็ดขาด (Dead Donor Rule) และในประเทศไทยการจัดสรรอวัยวะต้องผ่านศูนย์รับบริจาคอวัยวะสภากาชาดไทยอย่างเป็นธรรมและปลอดการค้ามนุษย์",
    "explainEN": "Strict separation of duties requires that physicians certifying brain death have no involvement in organ recovery or recipient care (upholding the Dead Donor Rule). Allocation must occur equitably through the Thai Red Cross Organ Donation Centre without commercial inducement."
  },
  {
    "id": "Q04",
    "set": "pre",
    "moduleId": 4,
    "bloomLevel": "Analyze",
    "competencyDomain": "Transplant Coordination",
    "reference": "TPM-DTI International Transplant Procurement Management / Rajavithi COE Protocol",
    "qTH": "บทบาทเชิงระบบของพยาบาลผู้ประสานงานการรับบริจาคอวัยวะ (Donor Coordinator / TC) ที่ส่งผลโดยตรงต่อความปลอดภัยของผู้รับอวัยวะมากที่สุดคือข้อใด?",
    "qEN": "Which systemic responsibility of the Organ Donor Coordinator (TC) most directly safeguards recipient clinical safety?",
    "optionsTH": [
      "การเป็นผู้ลงนามรับรองใบมรณบัตรแทนแพทย์เจ้าของไข้ในหอผู้ป่วย ICU",
      "การเจรจาค่าใช้จ่ายในการผ่าตัดปลูกถ่ายกับบริษัทประกันชีวิตของผู้รับอวัยวะ",
      "การกำหนดสูตรยากดภูมิคุ้มกันระยะยาวให้แก่ผู้รับอวัยวะทุกรายหลังผ่าตัด",
      "การรวบรวมประวัติพฤติกรรมเสี่ยง การตรวจคัดกรองเชื้อโรคและมะเร็ง การประสานเวลาผ่าตัด และการส่งต่อข้อมูลคลินิกที่ถูกต้องครบถ้วน"
    ],
    "optionsEN": [
      "Certifying the legal death certificate in place of the attending ICU physician",
      "Negotiating surgical reimbursement fees with recipients' private insurance providers",
      "Prescribing long-term maintenance immunosuppressive regimens for all transplant recipients",
      "Conducting comprehensive donor medical/behavioral risk assessment, infectious/malignancy screening, OR logistics, and accurate clinical handover"
    ],
    "answer": 3,
    "explainTH": "Donor Coordinator ทำหน้าที่เป็นแกนกลางคุณภาพและความปลอดภัย (Biovigilance) ตั้งแต่การซักประวัติเสี่ยง (DRAI) ตรวจเลือดคัดกรองเชื้อโรค ประสานทีมผ่าตัดหลายสถาบัน และส่งมอบข้อมูลสรีรวิทยาของอวัยวะอย่างแม่นยำเพื่อลดความเสี่ยงการถ่ายทอดโรคสู่ผู้รับ",
    "explainEN": "The Donor Coordinator anchors biovigilance—completing Donor Risk Assessment Interviews (DRAI), verifying infectious/malignancy panels, orchestrating multi-center OR timelines, and transmitting accurate donor physiology to prevent donor-derived disease transmission."
  },
  {
    "id": "Q05",
    "set": "pre",
    "moduleId": 5,
    "bloomLevel": "Apply",
    "competencyDomain": "Brain Death Coordination",
    "reference": "Thai Medical Council Brain Death Criteria / World Brain Death Project (JAMA 2020)",
    "qTH": "ตามเกณฑ์แพทยสภาของประเทศไทย การวินิจฉัยภาวะสมองตายในผู้ใหญ่ต้องมีองค์ประกอบด้านบุคลากรและระยะเวลาการตรวจประเมินซ้ำอย่างไร?",
    "qEN": "Under Thai Medical Council criteria, what are the mandatory staffing and repeat-examination requirements for adult brain death determination?",
    "optionsTH": [
      "แพทย์ 1 ท่านตรวจประเมินเพียงครั้งเดียวหากผล CT สมองพบเลือดออกขนาดใหญ่",
      "คณะแพทย์อย่างน้อย 3 ท่าน (ห้ามรวมแพทย์ทีมปลูกถ่าย) ตรวจประเมินซ้ำห่างกันอย่างน้อย 6 ชั่วโมง และต้องได้รับการรับรองจากผู้อำนวยการโรงพยาบาลหรือผู้ได้รับมอบหมาย",
      "พยาบาล ICU 2 ท่านร่วมกับแพทย์เวรห้องฉุกเฉินตรวจซ้ำห่างกัน 2 ชั่วโมง",
      "แพทย์ 2 ท่านตรวจประเมินห่างกัน 24 ชั่วโมงโดยไม่ต้องทำ Apnea Test"
    ],
    "optionsEN": [
      "A single physician performing one clinical examination when head CT demonstrates catastrophic hemorrhage",
      "At least 3 physicians (excluding transplant team members) confirming absence of brain function across 2 examinations at least 6 hours apart, countersigned by the hospital director or designee",
      "Two ICU nurses and one emergency physician repeating neurological checks 2 hours apart",
      "Two physicians examining the patient 24 hours apart without performing an apnea test"
    ],
    "answer": 1,
    "explainTH": "เกณฑ์แพทยสภาไทยกำหนดให้ใช้คณะแพทย์ไม่น้อยกว่า 3 ท่านที่เป็นอิสระจากทีมปลูกถ่ายอวัยวะ ตรวจยืนยัน 2 ครั้งห่างกันอย่างน้อย 6 ชั่วโมง (ในผู้ใหญ่) เพื่อพิสูจน์ความถาวรของการสูญเสียการทำงานของสมองทั้งหมด และลงนามรับรองโดยผู้อำนวยการโรงพยาบาลหรือผู้รับมอบอำนาจ",
    "explainEN": "Thai Medical Council regulations require at least 3 independent physicians (unrelated to transplantation) to perform two complete clinical assessments at least 6 hours apart in adults, officially endorsed by the hospital director or authorized designee."
  },
  {
    "id": "Q06",
    "set": "pre",
    "moduleId": 6,
    "bloomLevel": "Apply",
    "competencyDomain": "Kidney Transplant Care",
    "reference": "KDIGO Clinical Practice Guideline on the Evaluation and Management of Candidates for Kidney Transplantation",
    "qTH": "ในการดูแลผู้ป่วยระยะ 24 ชั่วโมงแรกหลังผ่าตัดปลูกถ่ายไต (Early Post-Kidney Transplant) ข้อใดเป็นสัญญาณเตือนเร่งด่วนที่ต้องสงสัยภาวะหลอดเลือดไตอุดตัน (Renal Vascular Thrombosis) หรือการรั่วของท่อไต?",
    "qEN": "During the first 24 hours after kidney transplantation, which clinical finding warrants urgent evaluation for renal vascular thrombosis or technical surgical complication?",
    "optionsTH": [
      "ปัสสาวะออก 250 mL/hr ต่อเนื่องใน 6 ชั่วโมงแรกและระดับ Creatinine ลดลงร้อยละ 25",
      "ระดับโพแทสเซียมในเลือดลดลงจาก 4.8 เป็น 3.9 mEq/L",
      "ปัสสาวะลดลงอย่างฉับพลันจนเกือบไม่มีปัสสาวะ (Sudden Anuria) หลังเคยมีปัสสาวะออกดี ร่วมกับอาการปวดตึงบริเวณแผลปลูกถ่ายไต",
      "ความดันโลหิต 130/80 mmHg และชีพจร 78 ครั้ง/นาที"
    ],
    "optionsEN": [
      "Sustained urine output of 250 mL/hr over the first 6 hours with a 25% drop in serum creatinine",
      "Serum potassium declining from 4.8 to 3.9 mEq/L",
      "Abrupt onset of oliguria/anuria following initial robust diuresis, accompanied by allograft tenderness or swelling",
      "Blood pressure of 130/80 mmHg and heart rate of 78 bpm"
    ],
    "answer": 2,
    "explainTH": "การหยุดออกของปัสสาวะอย่างฉับพลัน (Sudden Anuria) หลังเคยมีปัสสาวะดีใน 24 ชั่วโมงแรก เป็นภาวะฉุกเฉินทางศัลยกรรม ต้องตรวจสายสวนปัสสาวะว่าไม่พับ/อุดตันจากลิ่มเลือดทันที และทำ Bedside Doppler Ultrasound เพื่อประเมินการไหลเวียนเลือดในหลอดเลือดแดง/ดำของไตปลูกถ่าย",
    "explainEN": "Abrupt anuria after initial post-transplant diuresis is a surgical emergency: after ruling out Foley catheter obstruction/clot, urgent bedside Doppler ultrasonography is mandatory to exclude renal arterial or venous thrombosis."
  },
  {
    "id": "Q07",
    "set": "pre",
    "moduleId": 7,
    "bloomLevel": "Understand",
    "competencyDomain": "Public Advocacy & Donor Honor",
    "reference": "Thai Red Cross Organ Donation Centre / Rajavithi Hospital Donor Honor Framework",
    "qTH": "การสื่อสารสาธารณะและการจัดพิธีเชิดชูเกียรติผู้บริจาคอวัยวะที่ถูกต้องตามหลักจริยธรรมสากลและกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ควรยึดหลักใด?",
    "qEN": "Which standard governs ethical public awareness campaigns and donor recognition ceremonies in compliance with international norms and PDPA?",
    "optionsTH": [
      "เคารพความยินยอมของครอบครัวผู้บริจาค รักษาความลับข้อมูลเชื่อมโยงระหว่างผู้บริจาคกับผู้รับ (Double-Blind Confidentiality) และสื่อสารข้อเท็จจริงทางการแพทย์ที่ถูกต้อง",
      "เผยแพร่ชื่อ–นามสกุลและภาพถ่ายผู้รับอวัยวะคู่กับครอบครัวผู้บริจาคบนโซเชียลมีเดียโดยอัตโนมัติเพื่อสร้างแรงบันดาลใจ",
      "ใช้ข้อความเชิงกดดันทางศาสนาเพื่อให้ญาติรู้สึกผิดหากไม่บริจาคอวัยวะ",
      "เปิดเผยประวัติการรักษาในหอผู้ป่วย ICU ของผู้บริจาคเพื่อยืนยันความโปร่งใสต่อสาธารณะ"
    ],
    "optionsEN": [
      "Obtaining explicit family consent, maintaining donor–recipient confidentiality (anonymity), and communicating accurate medical facts",
      "Automatically publishing donor family and recipient identities together on social media to maximize outreach",
      "Using guilt-inducing religious pressure to compel family consent",
      "Publicly releasing donor ICU medical records to demonstrate transparency"
    ],
    "answer": 0,
    "explainTH": "การประชาสัมพันธ์และพิธีเชิดชูเกียรติ (เช่น การมอบพวงหรีดพระราชทาน/เกียรติบัตร) ต้องได้รับความยินยอมจากครอบครัวผู้บริจาคอย่างชัดเจน และต้องรักษาความลับไม่เปิดเผยตัวตนเชื่อมโยงระหว่างผู้บริจาคและผู้รับอวัยวะตามมาตรฐานสภากาชาดไทยและ PDPA",
    "explainEN": "Donor recognition and public advocacy must secure explicit family consent, uphold strict anonymity between donor families and recipients per Thai Red Cross and PDPA rules, and communicate medically accurate information without coercion."
  },
  {
    "id": "Q08",
    "set": "pre",
    "moduleId": 8,
    "bloomLevel": "Analyze",
    "competencyDomain": "Transplant Nursing Governance",
    "reference": "International Transplant Nurses Society (ITNS) / Rajavithi Organ & Tissue Transplant Nursing Standards",
    "qTH": "โครงสร้างการทำงานของกลุ่มงานการพยาบาลรับบริจาค ปลูกถ่ายอวัยวะและเนื้อเยื่อ ที่มีประสิทธิภาพระดับมาตรฐานสากลควรบูรณาการกระบวนการใดมากที่สุด?",
    "qEN": "An internationally benchmarked Organ & Tissue Donation and Transplant Nursing Unit should primarily integrate which clinical governance workflow?",
    "optionsTH": [
      "การทำงานแบบแยกส่วนระหว่างหอผู้ป่วย ICU ห้องผ่าตัด และคลินิกผู้ป่วยนอกโดยไม่มีระบบส่งต่อกลาง",
      "การจำกัดบทบาทเฉพาะงานเอกสารธุรการหลังการผ่าตัดเสร็จสิ้นแล้วเท่านั้น",
      "การมอบหมายให้พยาบาลหอผู้ป่วยทั่วไปรับผิดชอบการเจรจาขอบริจาคโดยไม่ต้องผ่านการอบรมเฉพาะทาง",
      "ระบบประสานงานแบบไร้รอยต่อ (End-to-End Care Pathway) ครอบคลุม Donor Surveillance, Family Support, Pre/Post-Transplant Case Management และตัวชี้วัดคุณภาพคลินิก"
    ],
    "optionsEN": [
      "Siloed operation between ICU, OR, and outpatient transplant clinics without centralized handover",
      "Restricting nursing responsibilities exclusively to post-operative clerical documentation",
      "Assigning untrained general ward nurses to conduct brain-death family approaches",
      "An end-to-end clinical pathway integrating donor surveillance, family support, pre/post-transplant case management, and quality outcome audits"
    ],
    "answer": 3,
    "explainTH": "มาตรฐาน ITNS และศูนย์ความเป็นเลิศทางการแพทย์ รพ.ราชวิถี เน้น Seamless End-to-End Pathway เชื่อมโยงตั้งแต่การเฝ้าระวังผู้บริจาคใน ICU/ER การดูแลครอบครัว การจัดการผู้ป่วยรอปลูกถ่ายและหลังปลูกถ่ายระยะยาว จนถึงการติดตามผลลัพธ์ทางคลินิกอย่างเป็นระบบ",
    "explainEN": "ITNS and Rajavithi COE standards emphasize an integrated end-to-end pathway linking ICU/ER donor surveillance, compassionate family care, recipient case management, and longitudinal clinical quality auditing."
  },
  {
    "id": "Q09",
    "set": "pre",
    "moduleId": 9,
    "bloomLevel": "Apply",
    "competencyDomain": "Potential Donor Identification",
    "reference": "Clinical Trigger System (UNOS/OPTN & Thai Red Cross Clinical Referral Triggers)",
    "qTH": "เกณฑ์สัญญาณเตือนทางคลินิก (Clinical Trigger) ที่พยาบาล ICU/ER ควรรีบแจ้งเตือนทีมผู้ประสานงานรับบริจาคอวัยวะตั้งแต่ระยะเริ่มต้นคือข้อใด?",
    "qEN": "Which clinical trigger in the ICU or Emergency Department should prompt early referral to the Organ Donor Coordination Team?",
    "optionsTH": [
      "ผู้ป่วยที่ได้รับการวินิจฉัยสมองตายครบทั้ง 2 ครั้งและถอดเครื่องช่วยหายใจแล้วเท่านั้น",
      "ผู้ป่วยที่เพิ่งเข้ารับการผ่าตัดไส้ติ่งอักเสบและมีไข้ต่ำๆ",
      "ผู้ป่วยบาดเจ็บสมองรุนแรงหรือโรคหลอดเลือดสมองที่มี GCS ≤ 5 (หรือ ≤ 8 ร่วมกับสูญเสียรีเฟล็กซ์ก้านสมองอย่างน้อย 1 ข้อ) และใช้เครื่องช่วยหายใจ",
      "ผู้ป่วยสมองเสื่อมเรื้อรังที่หายใจได้เองในหอผู้ป่วยอายุรกรรม"
    ],
    "optionsEN": [
      "Only after both brain death examinations are completed and mechanical ventilation has been withdrawn",
      "A postoperative appendectomy patient with low-grade fever",
      "A mechanically ventilated patient with severe structural brain injury and GCS ≤ 5 (or ≤ 8 with loss of at least one brainstem reflex)",
      "A spontaneously breathing patient with chronic dementia on a general medical ward"
    ],
    "answer": 2,
    "explainTH": "ระบบ Clinical Trigger สากล (เช่น GCS ≤ 5 หรือมีภาวะสมองบาดเจ็บรุนแรงร่วมกับใช้เครื่องช่วยหายใจและสูญเสีย Brainstem Reflex) ช่วยให้ทีมประสานงานเข้าเฝ้าระวังและสนับสนุนการดูแลรักษาอวัยวะ (Organ Preservation) ได้ทันท่วงทีก่อนเกิดภาวะหัวใจหยุดเต้น",
    "explainEN": "Early clinical referral triggers (ventilated patients with catastrophic brain injury and GCS ≤ 5 or deteriorating brainstem reflexes) allow timely donor assessment and physiological stabilization before cardiac arrest occurs."
  },
  {
    "id": "Q10",
    "set": "pre",
    "moduleId": 10,
    "bloomLevel": "Apply",
    "competencyDomain": "Organ Packaging & Cold Chain",
    "reference": "OPTN/UNOS Policy 16 (Organ Packaging & Labeling) / Thai Red Cross Packaging Standards",
    "qTH": "ข้อใดคือมาตรฐานการบรรจุและควบคุมอุณหภูมิอวัยวะสำหรับการขนส่ง (Static Cold Storage) ที่ถูกต้องเพื่อป้องกันการบาดเจ็บของเนื้อเยื่อจากความเย็นจัด?",
    "qEN": "Which protocol accurately describes standard static cold storage packaging and temperature control to prevent cold-induced cellular injury during organ transport?",
    "optionsTH": [
      "บรรจุอวัยวะในถุงปลอดเชื้อ 1 ชั้น แช่ในน้ำแข็งแห้ง (Dry Ice) ที่อุณหภูมิ -20°C เพื่อยืดเวลาเก็บให้นานที่สุด",
      "บรรจุอวัยวะในถุงปลอดเชื้อ 3 ชั้น (Triple Sterile Barrier) โดยชั้นในแช่น้ำยารักษาสภาพอวัยวะ (UW/HTK) แล้ววางในกระติกที่มีน้ำแข็งบดละลายควบคุมอุณหภูมิที่ 2–4°C",
      "แช่อวัยวะในน้ำเกลือปลอดเชื้ออุณหภูมิห้อง (25°C) เพื่อรักษาการเผาผลาญของเซลล์",
      "วางอวัยวะสัมผัสก้อนน้ำแข็งโดยตรงโดยไม่ต้องใส่น้ำยารักษาสภาพอวัยวะเพื่อลดน้ำหนักกระติก"
    ],
    "optionsEN": [
      "Single sterile bag packed in dry ice at -20°C to maximize preservation duration",
      "Triple sterile barrier packaging with the organ submerged in preservation solution (UW/HTK) inside an insulated container of melting crushed ice maintained at 2–4°C",
      "Immersion in room-temperature normal saline (25°C) to preserve basal cellular metabolism",
      "Direct placement of the organ onto solid ice cubes without preservation solution to reduce container weight"
    ],
    "answer": 1,
    "explainTH": "มาตรฐานการบรรจุอวัยวะต้องใช้ Triple Sterile Barrier (3 ชั้น) โดยชั้นในสุดแช่ในน้ำยา UW หรือ HTK เย็นจัด และชั้นนอกวางในน้ำแข็งบดละลาย (Ice Slush) คุมอุณหภูมิ 2–4°C ห้ามใช้น้ำแข็งแห้งหรือสัมผัสน้ำแข็งตรงๆ เพราะจะเกิด Freezing Injury ทำลายเซลล์เยื่อบุหลอดเลือด",
    "explainEN": "Standard static cold storage uses a triple sterile barrier with the organ bathed in chilled UW or HTK solution, surrounded by melting crushed ice to hold 2–4°C. Dry ice or direct ice contact causes catastrophic freezing necrosis of vascular endothelium."
  },
  {
    "id": "Q11",
    "set": "pre",
    "moduleId": 11,
    "bloomLevel": "Apply",
    "competencyDomain": "Family Approach & SPIKES",
    "reference": "SPIKES Protocol / European & US Organ Donation Family Approach Best Practices",
    "qTH": "หลักการ 'Decoupling' ในกระบวนการสื่อสารกับครอบครัวผู้ป่วยสมองตายหมายถึงข้อใด และเหตุใดจึงมีความสำคัญอย่างยิ่ง?",
    "qEN": "What does the principle of 'Decoupling' mean in brain-death family communication, and why is it critical?",
    "optionsTH": [
      "การแยกแจ้งข่าวภาวะสมองตายให้ญาติเข้าใจและยอมรับการเสียชีวิตก่อน จึงค่อยเปิดประเด็นเรื่องการบริจาคอวัยวะในช่วงเวลาที่แยกออกจากกัน",
      "การแยกครอบครัวออกเป็นกลุ่มย่อยเพื่อโน้มน้าวทีละคนให้รีบเซ็นยินยอม",
      "การถอดเครื่องช่วยหายใจออกก่อนแจ้งข่าวการเสียชีวิตแก่ครอบครัว",
      "การให้พยาบาลเป็นผู้แจ้งข่าวสมองตายแทนแพทย์เพื่อลดความตึงเครียด"
    ],
    "optionsEN": [
      "Separating the notification and family acceptance of brain death from the subsequent conversation offering the option of organ donation",
      "Separating family members into individual rooms to persuade each person rapidly to sign consent",
      "Disconnecting mechanical ventilation prior to notifying the family of brain death",
      "Having nursing staff deliver the brain-death diagnosis instead of physicians to reduce tension"
    ],
    "answer": 0,
    "explainTH": "Decoupling คือการแยกช่วงเวลา 'การแจ้งข่าวสมองตาย' ออกจาก 'การเสนอทางเลือกบริจาคอวัยวะ' อย่างชัดเจน เพื่อให้ครอบครัวมีพื้นที่รับรู้ความสูญเสียและไม่เกิดความระแวงว่าทีมแพทย์เร่งวินิจฉัยสมองตายเพื่อนำอวัยวะไปใช้ ซึ่งงานวิจัยยืนยันว่าเพิ่มอัตราความยินยอมและความพึงพอใจของครอบครัวอย่างมีนัยสำคัญ",
    "explainEN": "Decoupling temporally separates brain-death disclosure from the donation request. Allowing families time to comprehend death first prevents mistrust regarding conflicts of interest and significantly improves both consent rates and bereavement outcomes."
  },
  {
    "id": "Q12",
    "set": "pre",
    "moduleId": 12,
    "bloomLevel": "Apply",
    "competencyDomain": "ICU Donor Management (DMGs)",
    "reference": "UNOS/OPTN Donor Management Goals (DMGs) / SCCM Consensus Statement",
    "qTH": "ข้อใดสอดคล้องกับเป้าหมายการดูแลรักษาสภาพผู้บริจาคอวัยวะสมองตายในหอผู้ป่วย ICU (Donor Management Goals: DMGs) มาตรฐานสากล?",
    "qEN": "Which physiological target set aligns with international ICU Donor Management Goals (DMGs) for a brain-dead organ donor?",
    "optionsTH": [
      "ควบคุมระดับน้ำตาลในเลือด < 70 mg/dL และใช้ Dopamine ขนาด > 20 mcg/kg/min เป็นยาหลัก",
      "MAP 45–55 mmHg เพื่อลดแรงดันในหลอดเลือด, Tidal Volume 12 mL/kg และปล่อยให้ Na⁺ > 165 mEq/L",
      "จำกัดสารน้ำให้น้อยที่สุดจนปัสสาวะ < 0.2 mL/kg/hr และตั้ง PEEP = 0 cmH₂O",
      "MAP ≥ 65 mmHg, อุณหภูมิกาย 36–37.5°C, ปัสสาวะ 0.5–3 mL/kg/hr, ระดับ Na⁺ 135–150 mEq/L และ Tidal Volume 6–8 mL/kg IBW"
    ],
    "optionsEN": [
      "Intensive glucose control < 70 mg/dL with high-dose dopamine > 20 mcg/kg/min as first-line vasopressor",
      "Permissive hypotension (MAP 45–55 mmHg), Vt 12 mL/kg, and serum Na⁺ > 165 mEq/L",
      "Strict fluid restriction targeting urine output < 0.2 mL/kg/hr with PEEP 0 cmH₂O",
      "MAP ≥ 65 mmHg, core temperature 36–37.5°C, urine output 0.5–3 mL/kg/hr, serum Na⁺ 135–150 mEq/L, and lung-protective Vt 6–8 mL/kg IBW"
    ],
    "answer": 3,
    "explainTH": "DMGs มาตรฐานสากล (SCCM/UNOS) กำหนดให้รักษาภาวะการไหลเวียน (MAP ≥ 65 mmHg, ใช้ Vasopressor น้อยที่สุด), ป้องกันการบาดเจ็บปอด (Vt 6–8 mL/kg IBW, PEEP 5–10 cmH₂O), รักษาอุณหภูมิ 36–37.5°C, คุม Na⁺ < 150–155 mEq/L (ป้องกัน Primary Non-Function ของตับ) และคุมน้ำตาล 120–180 mg/dL",
    "explainEN": "Standardized DMGs prioritize hemodynamic stability (MAP ≥ 65 mmHg on minimal vasopressors), lung-protective ventilation (Vt 6–8 mL/kg IBW, PEEP 5–10 cmH₂O), normothermia (36–37.5°C), serum sodium < 150–155 mEq/L (to prevent hepatic graft failure), and normoglycemia."
  },
  {
    "id": "Q13",
    "set": "pre",
    "moduleId": 13,
    "bloomLevel": "Apply",
    "competencyDomain": "Brain Death Clinical Examination",
    "reference": "World Brain Death Project (2020) / AAN Brain Death Guideline (2023) / Thai Medical Council",
    "qTH": "ก่อนเริ่มทำการทดสอบหยุดหายใจ (Apnea Test) เพื่อวินิจฉัยภาวะสมองตาย ข้อใดเป็นเงื่อนไขพื้นฐาน (Prerequisites) ที่ต้องแก้ไขให้ผ่านเกณฑ์ก่อนทุกครั้ง?",
    "qEN": "Prior to initiating an apnea test for brain death determination, which physiological prerequisites must be confirmed?",
    "optionsTH": [
      "ให้ยา Midazolam และ Cisatracurium ต่อเนื่องเพื่อป้องกันผู้ป่วยดิ้นระหว่างทดสอบ",
      "อุณหภูมิกาย 33°C (Therapeutic Hypothermia), PaCO₂ เริ่มต้น 65 mmHg และปิดเครื่องติดตาม SpO₂",
      "อุณหภูมิกาย ≥ 35–36°C, ความดันโลหิต SBP ≥ 90–100 mmHg (หรือ MAP ≥ 60–65 mmHg), ไม่มีฤทธิ์ยากดประสาท/ยาหย่อนกล้ามเนื้อ และให้ออกซิเจน 100% ล่วงหน้า 10 นาที",
      "ไม่ต้องตรวจ Arterial Blood Gas ก่อนทดสอบ หากผู้ป่วยไม่หายใจเองเกิน 2 นาทีถือว่าสมองตาย"
    ],
    "optionsEN": [
      "Continuous infusion of midazolam and cisatracurium to prevent movement during testing",
      "Core temperature 33°C (therapeutic hypothermia), baseline PaCO₂ 65 mmHg, and suspending SpO₂ monitoring",
      "Core temperature ≥ 35–36°C, SBP ≥ 90–100 mmHg (or MAP ≥ 60–65 mmHg), absence of sedatives/neuromuscular blockers, and pre-oxygenation with 100% FiO₂ for ~10 minutes",
      "Skipping baseline arterial blood gas; absence of breaths for 2 minutes suffices for confirmation"
    ],
    "answer": 2,
    "explainTH": "การทำ Apnea Test ที่ปลอดภัยและแม่นยำต้องคุมอุณหภูมิกาย (ไม่ต่ำกว่าเกณฑ์เพื่อตัดภาวะ Hypothermia ที่เลียนแบบสมองตาย), คุม SBP/MAP ให้เพียงพอ, แน่ใจว่าปลอดฤทธิ์ยากดประสาท/ยาหย่อนกล้ามเนื้อ และ Pre-oxygenation ด้วย FiO₂ 1.0 เพื่อป้องกันภาวะ Hypoxemia ระหว่างรอให้ PaCO₂ เพิ่มถึง ≥ 60 mmHg (หรือเพิ่มขึ้น ≥ 20 mmHg จากค่าตั้งต้น)",
    "explainEN": "Safe, valid apnea testing requires normothermia (≥ 35–36°C per protocol), hemodynamic stability (SBP ≥ 90–100 mmHg/MAP ≥ 60–65 mmHg), clearance of sedatives/paralytics, and 100% FiO₂ pre-oxygenation so PaCO₂ can safely rise to ≥ 60 mmHg (or ≥ 20 mmHg above baseline)."
  },
  {
    "id": "Q14",
    "set": "pre",
    "moduleId": 14,
    "bloomLevel": "Analyze",
    "competencyDomain": "Transplant Immunology & HLA",
    "reference": "ASHI Standards / KDIGO Transplant Immunology Guidelines",
    "qTH": "ผลตรวจ Complement-Dependent Cytotoxicity (CDC) T-cell Crossmatch ที่เป็นบวก (Positive) ก่อนผ่าตัดปลูกถ่ายไต มีความหมายทางคลินิกอย่างไร?",
    "qEN": "What is the clinical significance of a positive pre-transplant Complement-Dependent Cytotoxicity (CDC) T-cell crossmatch in kidney transplantation?",
    "optionsTH": [
      "แสดงว่าผู้รับมีภูมิคุ้มกันป้องกันการติดเชื้อไวรัส CMV สูง จึงสามารถผ่าตัดได้ทันที",
      "บ่งชี้ว่าผู้รับมี Preformed Donor-Specific Anti-HLA Class I Antibodies ที่กระตุ้น Complement ได้ เสี่ยงสูงมากต่อภาวะ Hyperacute Rejection จึงเป็นข้อห้ามในการปลูกถ่าย",
      "แสดงว่าหมู่เลือด ABO ของผู้บริจาคและผู้รับตรงกัน 100%",
      "บ่งชี้ว่าผู้รับไม่จำเป็นต้องรับประทานยากดภูมิคุ้มกันหลังผ่าตัด"
    ],
    "optionsEN": [
      "Indicates protective recipient immunity against CMV, allowing immediate transplantation",
      "Indicates high-titer preformed complement-fixing donor-specific anti-HLA Class I antibodies, posing a severe risk of hyperacute rejection and contraindicating transplantation",
      "Confirms 100% ABO blood group identity between donor and recipient",
      "Indicates operational tolerance, eliminating the need for post-transplant immunosuppression"
    ],
    "answer": 1,
    "explainTH": "T-lymphocyte แสดงออกเฉพาะ HLA Class I บนผิวเซลล์ ดังนั้นผล CDC T-cell Crossmatch บวกหมายถึงผู้รับมีแอนติบอดีต่อ HLA Class I ของผู้บริจาคในระดับสูงพอที่จะกระตุ้น Complement ทำลายเซลล์เยื่อบุหลอดเลือดของไตทันทีหลังเปิดเลือดเข้าอวัยวะ (Hyperacute Rejection) จึงห้ามทำการปลูกถ่าย",
    "explainEN": "T-cells express HLA Class I molecules; a positive CDC T-cell crossmatch detects preformed complement-fixing donor-specific antibodies (DSAs) that trigger immediate endothelial thrombosis and hyperacute graft rejection upon reperfusion, representing a strict contraindication."
  },
  {
    "id": "Q15",
    "set": "pre",
    "moduleId": 15,
    "bloomLevel": "Apply",
    "competencyDomain": "Multi-Organ Recovery Surgery",
    "reference": "ASTS / ESOT Multi-Organ Procurement Manual",
    "qTH": "ในขั้นตอนการผ่าตัดจัดเก็บอวัยวะหลายระบบ (Multi-Organ Recovery) การให้ยา Heparin ขนาดสูงก่อนทำ Aortic Cross-Clamping และ Cold Perfusion มีวัตถุประสงค์หลักเพื่ออะไร?",
    "qEN": "During multi-organ recovery surgery, what is the primary purpose of administering high-dose systemic intravenous heparin prior to aortic cross-clamping and in-situ cold perfusion?",
    "optionsTH": [
      "ลดระดับโพแทสเซียมในเลือดของผู้บริจาคก่อนเปิดน้ำยารักษาอวัยวะ",
      "ป้องกันการติดเชื้อแบคทีเรียในช่องท้องระหว่างการผ่าตัด",
      "กระตุ้นการบีบตัวของกล้ามเนื้อหัวใจก่อนหยุดการเต้นของหัวใจ",
      "ป้องกันการเกิดลิ่มเลือดขนาดเล็กในหลอดเลือดฝอย (Microvascular Thrombosis) เพื่อให้การล้างเลือดและกระจายน้ำยารักษาสภาพอวัยวะทั่วถึง"
    ],
    "optionsEN": [
      "To acutely lower donor serum potassium before cold flushing",
      "To provide broad-spectrum antimicrobial prophylaxis during laparotomy",
      "To augment myocardial contractility immediately before cardioplegia",
      "To prevent microvascular thrombosis so blood is completely cleared and cold preservation solution distributes uniformly throughout the microcirculation"
    ],
    "answer": 3,
    "explainTH": "การให้ Systemic Heparin (โดยทั่วไป 300–400 IU/kg IV) ล่วงหน้าอย่างน้อย 3–5 นาทีก่อน Cannulation และ Cross-Clamp ช่วยป้องกันการแข็งตัวของเลือดใน Microvasculature ทำให้ล้างเม็ดเลือดแดงออกได้หมดและน้ำยา UW/HTK เข้าถึงเซลล์ทุกส่วนอย่างสม่ำเสมอ",
    "explainEN": "Administering systemic heparin (typically 300–400 IU/kg IV) 3–5 minutes prior to cannulation and aortic cross-clamping prevents microvascular sludging and microthrombi, ensuring thorough blood washout and uniform cold preservation perfusion."
  },
  {
    "id": "Q16",
    "set": "pre",
    "moduleId": 16,
    "bloomLevel": "Apply",
    "competencyDomain": "Thoracic Organ Assessment",
    "reference": "ISHLT Consensus Statement on Donor Heart and Lung Selection",
    "qTH": "ระยะเวลาขาดเลือดเย็นสูงสุดที่ยอมรับได้โดยทั่วไป (Standard Cold Ischemia Time: CIT) สำหรับการปลูกถ่ายหัวใจ และเกณฑ์การประเมินเบื้องต้นที่เหมาะสมคือข้อใด?",
    "qEN": "What is the standard acceptable upper limit for Cold Ischemia Time (CIT) in heart transplantation, alongside key baseline donor heart suitability criteria?",
    "optionsTH": [
      "CIT ≤ 4–6 ชั่วโมง, LVEF ≥ 50% และไม่มีความผิดปกติของลิ้นหัวใจหรือหลอดเลือดหัวใจตีบรุนแรง",
      "CIT ≤ 24–36 ชั่วโมง และ LVEF ≥ 25%",
      "CIT ≤ 18 ชั่วโมง และสามารถใช้ผู้บริจาคที่มีภาวะกล้ามเนื้อหัวใจตายเฉียบพลันได้โดยไม่จำกัด",
      "CIT ≤ 12 ชั่วโมง และไม่จำเป็นต้องตรวจ Echocardiography ก่อนจัดเก็บ"
    ],
    "optionsEN": [
      "CIT ≤ 4–6 hours, LVEF ≥ 50%, and absence of significant valvular or coronary artery disease",
      "CIT ≤ 24–36 hours and LVEF ≥ 25%",
      "CIT ≤ 18 hours, including donors with acute transmural myocardial infarction",
      "CIT ≤ 12 hours without requiring pre-recovery echocardiography"
    ],
    "answer": 0,
    "explainTH": "กล้ามเนื้อหัวใจไวต่อภาวะขาดเลือดมากที่สุดในบรรดาอวัยวะแข็งทั้งหมด มาตรฐาน ISHLT จึงจำกัด Static Cold Ischemia Time ไว้ที่ ≤ 4 ชั่วโมง (สูงสุดไม่เกิน 6 ชั่วโมง) โดยประเมินการทำงานด้วย Transthoracic/Transesophageal Echocardiography (LVEF ≥ 50%) และ Coronary Angiography ในกลุ่มเสี่ยงอายุมาก",
    "explainEN": "Myocardium is highly vulnerable to ischemia; ISHLT guidelines target static CIT ≤ 4 hours (upper limit ~6 hours), with echocardiographic verification of LVEF ≥ 50% and exclusion of significant structural or coronary artery disease."
  },
  {
    "id": "Q17",
    "set": "pre",
    "moduleId": 17,
    "bloomLevel": "Analyze",
    "competencyDomain": "Hepatic & Pancreatic Donation",
    "reference": "AASLD / EASL / ILTS Liver Donor Assessment Guidelines",
    "qTH": "ปัจจัยใดของผู้บริจาคอวัยวะสมองตายที่สัมพันธ์กับความเสี่ยงสูงต่อภาวะตับปลูกถ่ายไม่ทำงานตั้งแต่ต้น (Primary Non-Function: PNF) มากที่สุด?",
    "qEN": "Which deceased donor factor is most strongly associated with an increased risk of hepatic Primary Non-Function (PNF) after liver transplantation?",
    "optionsTH": [
      "ผู้บริจาคมีประวัติผ่าตัดไส้ติ่งในวัยเด็ก",
      "ระดับ Albumin ในเลือดผู้บริจาค 3.6 g/dL",
      "ภาวะไขมันพอกตับชนิด Macrovesicular Steatosis รุนแรง (> 60%) ร่วมกับภาวะโซเดียมในเลือดสูงรุนแรง (> 160–165 mEq/L) และ CIT ยาวนาน (> 12 ชั่วโมง)",
      "ระยะเวลานอน ICU 2 วันโดยไม่มีภาวะติดเชื้อในกระแสเลือด"
    ],
    "optionsEN": [
      "A history of uncomplicated appendectomy during childhood",
      "Donor serum albumin of 3.6 g/dL",
      "Severe macrovesicular hepatic steatosis (> 60%) combined with severe hypernatremia (> 160–165 mEq/L) and prolonged CIT (> 12 hours)",
      "A 2-day ICU stay without bacteremia"
    ],
    "answer": 2,
    "explainTH": "Macrovesicular Steatosis > 60% เพิ่มความไวต่อ Ischemia-Reperfusion Injury อย่างรุนแรง และภาวะ Hypernatremia รุนแรง (> 155–160 mEq/L) ทำให้เกิด Cellular Swelling เมื่อเลือดกลับเข้าตับในผู้รับที่มีโซเดียมปกติ รวมถึง CIT > 12 ชั่วโมง ล้วนเป็นปัจจัยเสี่ยงสำคัญของ PNF",
    "explainEN": "Severe macrovesicular steatosis (> 60%), uncorrected donor hypernatremia (> 155–160 mEq/L causing osmotic hepatocyte swelling upon reperfusion), and prolonged CIT (> 12 hours) are major predictors of hepatic primary non-function."
  },
  {
    "id": "Q18",
    "set": "pre",
    "moduleId": 18,
    "bloomLevel": "Apply",
    "competencyDomain": "Immunosuppression & Complications",
    "reference": "KDIGO Care of Kidney Transplant Recipients / AST Infectious Diseases Guidelines",
    "qTH": "ยากดภูมิคุ้มกันกลุ่ม Calcineurin Inhibitors (เช่น Tacrolimus) มีผลข้างเคียงเด่นทางคลินิกที่แพทย์และพยาบาลต้องติดตามระดับยา (Trough Level) อย่างใกล้ชิดคือข้อใด?",
    "qEN": "Which characteristic adverse effect profile of Calcineurin Inhibitors (e.g., tacrolimus) mandates close therapeutic drug monitoring (trough levels) by physicians and transplant nurses?",
    "optionsTH": [
      "พิษต่อไตจากหลอดเลือด Afferent Arteriole หดตัว (Nephrotoxicity), ภาวะโพแทสเซียมสูง, แมกนีเซียมต่ำ, เบาหวานหลังปลูกถ่าย (PTDM) และพิษต่อระบบประสาท",
      "ภาวะความดันโลหิตต่ำเรื้อรังร่วมกับโพแทสเซียมในเลือดต่ำรุนแรง",
      "ภาวะเลือดออกง่ายจากเกล็ดเลือดถูกทำลายเฉียบพลันภายใน 1 ชั่วโมง",
      "ไม่มีอันตรกิริยากับยาปฏิชีวนะหรือยาต้านเชื้อราผ่านเอนไซม์ CYP3A4"
    ],
    "optionsEN": [
      "Afferent arteriolar vasoconstriction causing nephrotoxicity, hyperkalemia, hypomagnesemia, post-transplant diabetes mellitus (PTDM), and neurotoxicity",
      "Chronic hypotension accompanied by severe hypokalemia",
      "Immediate thrombocytopenic hemorrhage within 1 hour of dosing",
      "Complete absence of drug–drug interactions with CYP3A4 inhibitors such as azole antifungals or macrolides"
    ],
    "answer": 0,
    "explainTH": "Tacrolimus มีช่วงการรักษาแคบ (Narrow Therapeutic Index) และเมแทบอลิซึมผ่าน CYP3A4/P-gp ผลข้างเคียงสำคัญคือ Afferent Arteriolar Vasoconstriction (CNI Nephrotoxicity), Hyperkalemia, Hypomagnesemia, Tremor/PRES และ Post-Transplant Diabetes Mellitus จึงต้องตรวจ Trough Level (C0) และระวัง Drug Interactions กับยาต้านเชื้อรากลุ่ม Azoles หรือ Macrolides",
    "explainEN": "Tacrolimus has a narrow therapeutic index metabolized via CYP3A4/P-gp. Key toxicities include afferent arteriolar nephrotoxicity, hyperkalemia, hypomagnesemia, neurotoxicity (tremor/PRES), and PTDM—requiring trough (C0) monitoring and strict CYP3A4 interaction surveillance."
  },
  {
    "id": "Q19",
    "set": "pre",
    "moduleId": 19,
    "bloomLevel": "Apply",
    "competencyDomain": "Tissue & Eye Banking",
    "reference": "Thai Red Cross Eye Bank / AATB Standards for Tissue Banking",
    "qTH": "ระยะเวลาทอง (Golden Window) ที่เหมาะสมในการจัดเก็บดวงตา/กระจกตาหลังผู้บริจาคหัวใจหยุดเต้น (Cardiac Death) เพื่อคงคุณภาพเซลล์เยื่อบุชั้นในกระจกตา (Corneal Endothelium) คือข้อใด?",
    "qEN": "What is the optimal time window for ocular/corneal recovery after cessation of circulation (cardiac death) to preserve corneal endothelial cell viability?",
    "optionsTH": [
      "ภายใน 30 นาทีหลังเสียชีวิตเท่านั้น หากเกิน 1 ชั่วโมงไม่สามารถบริจาคกระจกตาได้",
      "ภายใน 72 ชั่วโมงหลังเสียชีวิตโดยไม่ต้องควบคุมอุณหภูมิ",
      "ต้องจัดเก็บก่อนที่ผู้ป่วยจะเสียชีวิตเท่านั้น",
      "ภายใน 6–8 ชั่วโมงหลังเสียชีวิต (และไม่เกิน 12 ชั่วโมงหากมีการแช่เย็นร่างอย่างเหมาะสมและปิดเปลือกตาชุ่มชื้น)"
    ],
    "optionsEN": [
      "Strictly within 30 minutes; corneal recovery is impossible after 1 hour",
      "Within 72 hours post-mortem without temperature control",
      "Exclusively prior to legal declaration of death",
      "Ideally within 6–8 hours post-mortem (up to 12 hours with proper body refrigeration and moist eyelid closure)"
    ],
    "answer": 3,
    "explainTH": "กระจกตาเป็นเนื้อเยื่อที่ไม่มีหลอดเลือดมาเลี้ยงโดยตรง จึงสามารถจัดเก็บได้หลังหัวใจหยุดเต้น โดยศูนย์ดวงตาสภากาชาดไทยแนะนำให้จัดเก็บภายใน 6–8 ชั่วโมง (หรือไม่เกิน 12 ชั่วโมงหากเก็บร่างในความเย็น 2–8°C และปิดตาด้วยผ้าก๊อซชุ่มน้ำเกลือป้องกันกระจกตาแห้ง)",
    "explainEN": "Because the cornea is avascular, recovery is feasible after circulatory death—ideally within 6–8 hours (extending up to ~12 hours when refrigerated and protected with moist saline-soaked gauze over closed eyelids to prevent exposure desiccation)."
  },
  {
    "id": "Q20",
    "set": "pre",
    "moduleId": 20,
    "bloomLevel": "Analyze",
    "competencyDomain": "Quality Audit & PDPA Governance",
    "reference": "Donor Action Methodology / Thailand Personal Data Protection Act (PDPA B.E. 2562)",
    "qTH": "การทำ Medical Record Review (Potential Donor Audit) ในหอผู้ป่วย ICU เพื่อพัฒนาคุณภาพระบบรับบริจาคอวัยวะของโรงพยาบาลมีเป้าหมายหลักเพื่อสิ่งใด?",
    "qEN": "What is the primary objective of conducting a systematic ICU Medical Record Review (Potential Donor Audit) in a hospital quality improvement program?",
    "optionsTH": [
      "เพื่อลงโทษทางวินัยแก่แพทย์และพยาบาลที่ญาติปฏิเสธการบริจาคอวัยวะ",
      "เพื่อระบุจุดรั่วไหลในห่วงโซ่การบริจาค (Missed Potential Donors) ตั้งแต่การค้นหา การวินิจฉัยสมองตาย การดูแลใน ICU จนถึงการเจรจากับครอบครัว เพื่อนำไปปรับปรุงเชิงระบบ",
      "เพื่อส่งออกชื่อ–นามสกุลและเลขประจำตัวประชาชนของผู้เสียชีวิตทั้งหมดไปยังระบบสาธารณะ",
      "เพื่อลดจำนวนการสั่งตรวจทางห้องปฏิบัติการของผู้ป่วยวิกฤตทุกราย"
    ],
    "optionsEN": [
      "To impose disciplinary sanctions on clinicians when families decline organ donation",
      "To identify systemic gaps (missed potential donors) across identification, brain-death testing, ICU maintenance, and family approach for targeted quality improvement",
      "To export full patient names and national ID numbers into public dashboards",
      "To restrict diagnostic laboratory orders across all critically ill patients"
    ],
    "answer": 1,
    "explainTH": "Potential Donor Audit (Donor Action) เป็นเครื่องมือคุณภาพมาตรฐานสากลในการทบทวนเวชระเบียนผู้เสียชีวิตใน ICU แบบ Zero-PII เพื่อหาสาเหตุการสูญเสียผู้บริจาคที่มีศักยภาพในแต่ละขั้นตอน (เช่น ไม่ได้แจ้งทีม TC, หัวใจหยุดเต้นก่อนตรวจสมองตาย, หรือไม่ทำ Decoupling) แล้ววางแผนพัฒนาทักษะและระบบงานอย่างตรงจุด",
    "explainEN": "Potential Donor Auditing (e.g., Donor Action) reviews de-identified ICU deaths to pinpoint systemic leakage—missed referrals, hemodynamic collapse prior to certification, or suboptimal family approaches—enabling targeted institutional quality improvement under PDPA compliance."
  },
  {
    "id": "Q21",
    "set": "post",
    "moduleId": 1,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Service Plan & Health Systems",
    "reference": "MOPH Service Plan / Spanish Model of Organ Donation (ONT)",
    "qTH": "โรงพยาบาลศูนย์แห่งหนึ่งมีผู้ป่วยเสียชีวิตจากบาดเจ็บสมองและโรคหลอดเลือดสมองใน ICU ปีละ 120 ราย แต่มีการแจ้งทีมผู้ประสานงานเพียง 18 ราย และได้ผู้บริจาคจริง 4 ราย ในฐานะผู้บริหาร/หัวหน้าทีม Service Plan มาตรการเชิงระบบใดควรดำเนินการเป็นอันดับแรก?",
    "qEN": "A regional referral hospital records 120 ICU deaths from severe brain injury/stroke annually, yet only 18 cases are referred to the transplant team, yielding 4 actual donors. As Service Plan lead, which system-level intervention has the highest immediate impact?",
    "optionsTH": [
      "จัดตั้งระบบ Clinical Trigger Notification อัตโนมัติเมื่อผู้ป่วยใช้เครื่องช่วยหายใจมี GCS ≤ 5 พร้อมแต่งตั้งแพทย์–พยาบาล Key Person ประจำ ICU และทำ Audit รายเดือน",
      "รณรงค์แจกแผ่นพับบริจาคอวัยวะเฉพาะที่ห้างสรรพสินค้านอกโรงพยาบาลเพียงอย่างเดียว",
      "รอให้ญาติผู้ป่วยเป็นฝ่ายเอ่ยปากขอบริจาคอวัยวะเองก่อนจึงค่อยติดต่อศูนย์รับบริจาค",
      "เพิ่มจำนวนห้องผ่าตัดปลูกถ่ายหัวใจในโรงพยาบาลก่อนปรับปรุงระบบค้นหาผู้บริจาค"
    ],
    "optionsEN": [
      "Implement mandatory automated ICU/ER Clinical Trigger referrals (GCS ≤ 5 on ventilator), appoint dedicated ICU donor champions, and conduct monthly missed-donor audits",
      "Rely exclusively on external shopping mall donor-card campaigns",
      "Wait for grieving families to spontaneously request organ donation before notifying the coordination team",
      "Construct a new cardiac transplant operating suite prior to fixing donor identification workflows"
    ],
    "answer": 0,
    "explainTH": "ข้อมูลชี้ว่าปัญหาคอขวดอยู่ที่ขั้น 'การค้นหาและส่งต่อ' (Referral Rate เพียง 15%) ตาม Spanish Model (ONT) และ Service Plan การวางระบบ Clinical Trigger ใน ICU/ER ร่วมกับการมีแพทย์–พยาบาลผู้รับผิดชอบในพื้นที่และทบทวนเคสตกหล่นรายเดือนคือมาตรการที่เพิ่มผู้บริจาคได้อย่างยั่งยืนที่สุด",
    "explainEN": "With a 15% referral rate, donor identification is the primary bottleneck. Following the Spanish ONT model and MOPH Service Plan, instituting automated ICU/ER clinical triggers, designated in-hospital donor champions, and monthly missed-donor audits yields the highest sustainable improvement."
  },
  {
    "id": "Q22",
    "set": "post",
    "moduleId": 2,
    "bloomLevel": "Apply",
    "competencyDomain": "Ocular & Corneal Donation",
    "reference": "Thai Red Cross Eye Bank / Corneal Preservation Nursing Care Protocol",
    "qTH": "ผู้ป่วยชายอายุ 58 ปี เสียชีวิตด้วยภาวะกล้ามเนื้อหัวใจขาดเลือดเฉียบพลันในหอผู้ป่วย CCU ครอบครัวแสดงความจำนงบริจาคดวงตาและทีมศูนย์ดวงตาจะเดินทางมาจัดเก็บในอีก 3 ชั่วโมง การดูแลดวงตาก่อนจัดเก็บข้อใดถูกต้องที่สุด?",
    "qEN": "A 58-year-old man dies of acute myocardial infarction in the CCU. His family consents to eye donation, and the Eye Bank recovery team will arrive in 3 hours. What is the most appropriate immediate pre-recovery ocular care?",
    "optionsTH": [
      "เปิดเปลือกตาค้างไว้และส่องไฟอุ่นเพื่อประเมินรูม่านตาจนกว่าทีมจัดเก็บจะมาถึง",
      "ประคบน้ำแข็งก้อนแข็งทับลูกตาโดยตรงเป็นเวลา 3 ชั่วโมงโดยไม่รองผ้า",
      "ใช้น้ำยา Povidone-Iodine เข้มข้น 10% หยอดลงบนกระจกตาโดยตรงทันทีหลังเสียชีวิต",
      "หยอดน้ำตาเทียมหรือน้ำเกลือปลอดเชื้อ ปิดเปลือกตาให้สนิท วางผ้าก๊อซชุ่ม NSS ปิดเบาๆ หนุนศีรษะสูงประมาณ 15–30 องศา และเก็บเจาะเลือดคัดกรองก่อนย้ายร่างเข้าห้องเย็น"
    ],
    "optionsEN": [
      "Keep the eyelids taped open under warm lighting to monitor pupillary size until recovery",
      "Place bare ice cubes directly onto the globes for 3 hours without a barrier",
      "Instill full-strength 10% povidone-iodine directly onto the corneal epithelium immediately",
      "Instill sterile saline/lubricating drops, gently close eyelids with moist saline gauze, elevate the head 15–30°, collect required serology blood samples, and cool the body appropriately"
    ],
    "answer": 3,
    "explainTH": "การดูแลหลังเสียชีวิตเพื่อบริจาคดวงตาต้องป้องกัน Exposure Keratopathy (กระจกตาแห้ง/ถลอก) และภาวะบวมของเปลือกตา โดยปิดเปลือกตาให้สนิท หยอด NSS/น้ำตาเทียม ปิดก๊อซชุ่ม NSS หนุนศีรษะสูง 15–30 องศา (ลด Venous Congestion) และเจาะเลือดตรวจ Serology ให้เรียบร้อย",
    "explainEN": "Proper ocular preservation prevents corneal desiccation and periorbital edema: instill sterile saline/lubricant, close eyelids gently under moist saline gauze, elevate the head 15–30° to reduce venous congestion, obtain pre-hemodilution/post-mortem serology blood, and refrigerate the body."
  },
  {
    "id": "Q23",
    "set": "post",
    "moduleId": 3,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Medical Ethics & Law",
    "reference": "Thai Red Cross Organ Donation Regulations / Clinical Bioethics",
    "qTH": "ผู้ป่วยหญิงอายุ 34 ปี ได้รับการวินิจฉัยสมองตายสมบูรณ์ เธอมีบัตรผู้แสดงความจำนงบริจาคอวัยวะของสภากาชาดไทย แต่บิดามารดาซึ่งเป็นญาติสายตรงคัดค้านอย่างหนักด้วยความสะเทือนใจและไม่ยินยอมลงนาม ทีมแพทย์และพยาบาลควรปฏิบัติอย่างไรตามแนวทางประเทศไทย?",
    "qEN": "A 34-year-old woman is certified brain dead and carries a Thai Red Cross donor card, but her grieving parents strongly object and refuse to sign consent. How should the clinical team proceed under Thai legal and ethical practice?",
    "optionsTH": [
      "ดำเนินการผ่าตัดจัดเก็บอวัยวะทันทีโดยไม่ต้องให้ญาติลงนามเพราะมีบัตรแสดงความจำนงแล้ว",
      "รับฟังความรู้สึกด้วยความเคารพ ให้ข้อมูลที่ชัดเจนเกี่ยวกับเจตนารมณ์ของผู้เสียชีวิตอย่างนุ่มนวล แต่หากญาติสายตรงยังคงยืนยันปฏิเสธ ต้องเคารพการตัดสินใจของครอบครัวและยุติกระบวนการบริจาคอวัยวะ",
      "แจ้งเจ้าหน้าที่ตำรวจให้บังคับญาติลงนามยินยอมตามบัตรผู้บริจาค",
      "จัดเก็บเฉพาะไตทั้งสองข้างโดยไม่แจ้งครอบครัวเพื่อทำตามความต้องการของผู้เสียชีวิต"
    ],
    "optionsEN": [
      "Proceed immediately to organ recovery without family signature based on the donor card alone",
      "Listen empathetically and gently clarify the patient's documented wishes; however, if the next of kin persistently refuses consent, respect the family's decision and discontinue organ donation",
      "Request law enforcement intervention to compel parental consent",
      "Quietly recover only the kidneys without informing the family to honor the patient's card"
    ],
    "answer": 1,
    "explainTH": "ภายใต้แนวปฏิบัติและระเบียบของศูนย์รับบริจาคอวัยวะสภากาชาดไทย (Soft Opt-in) แม้ผู้เสียชีวิตจะมีบัตรแสดงความจำนง แต่การนำอวัยวะไปใช้ยังคงต้องได้รับความยินยอมเป็นลายลักษณ์อักษรจากทายาท/ญาติสายตรง เพื่อรักษาความไว้วางใจของสังคมและศักดิ์ศรีของครอบครัว การบังคับหรือปกปิดถือเป็นความผิดทางจริยธรรมและกฎหมายร้ายแรง",
    "explainEN": "Under Thailand's opt-in framework and Thai Red Cross regulations, written next-of-kin consent remains required even when a donor card exists. While compassionate clarification of the decedent's wishes is appropriate, persistent family refusal must be respected unconditionally."
  },
  {
    "id": "Q24",
    "set": "post",
    "moduleId": 4,
    "bloomLevel": "Analyze",
    "competencyDomain": "Transplant Coordination & Biovigilance",
    "reference": "OPTN/UNOS Hemodilution Policy / Thai Red Cross Serology Guidelines",
    "qTH": "ผู้บริจาคอวัยวะสมองตายชายอายุ 26 ปี ประสบอุบัติเหตุจราจร ได้รับ Packed Red Cells 6 ยูนิต, FFP 4 ยูนิต และ Crystalloid 5,000 mL ในช่วง 12 ชั่วโมงที่ผ่านมา ก่อนส่งเลือดตรวจคัดกรอง HIV, HBV, HCV และ Syphilis พยาบาลผู้ประสานงานต้องดำเนินการอย่างไรเพื่อให้ผลตรวจน่าเชื่อถือ?",
    "qEN": "A 26-year-old brain-dead trauma donor received 6 units of PRBCs, 4 units of FFP, and 5,000 mL of crystalloids over the past 12 hours. Before sending infectious serology (HIV, HBV, HCV, syphilis), what critical biovigilance action must the Donor Coordinator perform?",
    "optionsTH": [
      "เจาะเลือดจากแขนข้างที่กำลังให้สารน้ำเพื่อให้ได้ปริมาณเลือดเพียงพอเร็วที่สุด",
      "งดการตรวจคัดกรองเชื้อไวรัสทั้งหมดเพราะเลือดจากคลังเลือดผ่านการตรวจมาแล้ว",
      "ตรวจสอบหาตัวอย่างเลือด Pre-transfusion (เลือดที่เก็บไว้ในคลังเลือดก่อนได้รับเลือด/สารน้ำปริมาณมาก) หรือคำนวณเกณฑ์ Hemodilution และแจ้งศูนย์รับบริจาคอวัยวะพร้อมตรวจ NAT ควบคู่",
      "รออีก 14 วันใน ICU เพื่อให้สารน้ำถูกขับออกหมดก่อนจึงเจาะเลือดตรวจ"
    ],
    "optionsEN": [
      "Draw the serology specimen directly from the intravenous infusion line to expedite collection",
      "Omit donor infectious screening because transfused blood bank units are already screened",
      "Locate pre-transfusion admission blood samples from the blood bank, calculate plasma/blood hemodilution status, notify the allocation center, and ensure NAT testing is performed",
      "Maintain the donor in the ICU for 14 days until infused fluids clear before testing"
    ],
    "answer": 2,
    "explainTH": "การได้รับเลือดและสารน้ำปริมาณมากภายใน 48 ชั่วโมงทำให้เกิดภาวะ Hemodilution (> 50% ของ Plasma/Blood Volume) ซึ่งอาจทำให้ผล Serology เกิด False Negative ได้ มาตรฐานสากลจึงให้ค้นหา Pre-transfusion Sample จากธนาคารเลือดเป็นอันดับแรก และรายงานภาวะ Hemodilution พร้อมใช้การตรวจ NAT (Nucleic Acid Testing) ประกอบเสมอ",
    "explainEN": "Massive transfusion/crystalloid resuscitation within 48 hours causes hemodilution (> 50% plasma/blood volume), risking false-negative serology. Coordinators must retrieve pre-transfusion blood-bank samples first, formally calculate/report hemodilution, and utilize NAT assays."
  },
  {
    "id": "Q25",
    "set": "post",
    "moduleId": 5,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Brain Death Coordination",
    "reference": "World Brain Death Project (2020) / AAN 2023 Guidelines",
    "qTH": "ผู้ป่วยหญิงอายุ 48 ปี เลือดออกใต้เยื่อหุ้มสมองชั้นกลาง (SAH) มี GCS 3 ไม่มีรีเฟล็กซ์ก้านสมองทุกข้อ แต่ระหว่างเริ่มทำ Apnea Test ได้ 4 นาที ความดันโลหิตตกลงเหลือ 72/44 mmHg และ SpO₂ ลดลงเหลือ 84% ทีมแพทย์ควรดำเนินการอย่างไร?",
    "qEN": "A 48-year-old woman with subarachnoid hemorrhage has GCS 3 and absent brainstem reflexes. Four minutes into the apnea test, her blood pressure drops to 72/44 mmHg and SpO₂ falls to 84%. What is the correct immediate clinical action?",
    "optionsTH": [
      "ดำเนิน Apnea Test ต่อไปอีก 6 นาทีเพื่อให้ PaCO₂ สูงพอแล้วค่อยต่อเครื่องช่วยหายใจกลับ",
      "ถอดท่อช่วยหายใจออกเพื่อลดแรงต้านในทางเดินหายใจ",
      "สรุปผลว่าสมองตายทันทีโดยไม่ต้องอาศัยผล ABG หรือการตรวจเสริมใดๆ",
      "ยุติ Apnea Test ทันที รีบเจาะ ABG ณ ขณะนั้น (ถ้าทำได้โดยไม่ล่าช้า) แล้วต่อเครื่องช่วยหายใจกลับทันที พร้อมพิจารณาใช้วิธีตรวจเสริมยืนยัน (Ancillary Test) เช่น Cerebral Angiography หรือ TCD/Scintigraphy หาก ABG ยังไม่ถึงเกณฑ์"
    ],
    "optionsEN": [
      "Continue the apnea test for 6 more minutes to ensure PaCO₂ reaches threshold before reconnecting the ventilator",
      "Extubate the patient to reduce airway resistance",
      "Declare brain death immediately without ABG confirmation or ancillary testing",
      "Abort the apnea test immediately, draw an ABG if feasible without delay, reconnect mechanical ventilation, and proceed to a validated ancillary test (e.g., 4-vessel cerebral angiography or radionuclide perfusion scan) if PaCO₂ criteria were not met"
    ],
    "answer": 3,
    "explainTH": "หากเกิด Hypotension (SBP < 90 mmHg), Hypoxemia (SpO₂ < 85% นาน > 30 วินาที) หรือ Cardiac Arrhythmia ระหว่าง Apnea Test ต้องยุติการทดสอบและต่อเครื่องช่วยหายใจกลับทันทีเพื่อความปลอดภัยของอวัยวะ หากผล ABG ที่เจาะขณะยุติยังไม่ถึงเกณฑ์ (PaCO₂ ≥ 60 mmHg หรือเพิ่มขึ้น ≥ 20 mmHg) ต้องใช้ Ancillary Test ที่ยืนยันการหยุดไหลเวียนเลือดสมองแทน",
    "explainEN": "Hemodynamic instability (SBP < 90 mmHg), desaturation (SpO₂ < 85% > 30 s), or arrhythmias mandate immediate abortion of the apnea test and ventilator reconnection. If the aborted ABG fails to meet PaCO₂ thresholds (≥ 60 mmHg or Δ ≥ 20 mmHg), a validated ancillary cerebral blood flow study is required."
  },
  {
    "id": "Q26",
    "set": "post",
    "moduleId": 6,
    "bloomLevel": "Analyze",
    "competencyDomain": "Kidney Transplant Care",
    "reference": "KDIGO Transplant Guideline / Post-Transplant Clinical Management",
    "qTH": "ผู้ป่วยหลังผ่าตัดปลูกถ่ายไตวันที่ 4 มีปัสสาวะลดลงเหลือ 20 mL/hr, Serum Creatinine เพิ่มขึ้นจาก 1.6 เป็น 2.5 mg/dL, ไข้ 38.2°C, กดเจ็บบริเวณไตปลูกถ่าย, ผล Ultrasound ไม่พบการอุดกั้นทางเดินปัสสาวะหรือลิ่มเลือดในหลอดเลือด และระดับ Tacrolimus Trough อยู่ที่ 7.5 ng/mL (อยู่ในเกณฑ์) ขั้นตอนการวินิจฉัยที่สำคัญที่สุดคือข้อใด?",
    "qEN": "On postoperative day 4 after kidney transplantation, a recipient develops oliguria (20 mL/hr), serum creatinine rising from 1.6 to 2.5 mg/dL, fever (38.2°C), and graft tenderness. Doppler ultrasound excludes obstruction and vascular thrombosis; tacrolimus trough is therapeutic at 7.5 ng/mL. What is the definitive diagnostic next step?",
    "optionsTH": [
      "ลดขนาดยากดภูมิคุ้มกันทุกชนิดลงครึ่งหนึ่งและรอดูอาการอีก 7 วัน",
      "ประเมินภาวะ Acute Rejection (ร่วมกับแยกภาวะติดเชื้อ) โดยพิจารณาทำ Allograft Kidney Biopsy เพื่อยืนยันชนิด (TCMR vs ABMR) และตรวจ Donor-Specific Antibodies (DSA)",
      "ให้ยา NSAIDs ขนาดสูงเพื่อลดไข้และลดอาการปวดตึงบริเวณไตปลูกถ่าย",
      "หยุดยา Tacrolimus ถาวรทันทีโดยไม่ให้ยาอื่นทดแทน"
    ],
    "optionsEN": [
      "Halve all immunosuppressive doses and observe for 7 days",
      "Evaluate for acute allograft rejection (while excluding infection) via ultrasound-guided allograft kidney biopsy (Banff classification: TCMR vs ABMR) and Donor-Specific Antibody (DSA) testing",
      "Administer high-dose NSAIDs to relieve fever and graft tenderness",
      "Permanently discontinue tacrolimus without alternative immunosuppression"
    ],
    "answer": 1,
    "explainTH": "ภาวะ Creatinine พุ่งขึ้นร่วมกับปัสสาวะลดลง ไข้ และกดเจ็บไตหลังตัดปัญหาหลอดเลือด/ท่อไตอุดตันและพิษยา CNI ออกแล้ว ต้องสงสัย Acute Rejection เป็นอันดับต้น การทำ Kidney Allograft Biopsy (ตามเกณฑ์ Banff) ร่วมกับตรวจ DSA เป็น Gold Standard เพื่อแยก T-cell Mediated Rejection (TCMR) จาก Antibody-Mediated Rejection (ABMR) และห้ามให้ NSAIDs ในผู้ป่วยปลูกถ่ายไตเด็ดขาด",
    "explainEN": "Rising creatinine, oliguria, fever, and graft tenderness—after ruling out technical/vascular causes and CNI toxicity—strongly suggest acute rejection. Allograft biopsy (Banff criteria) plus DSA testing is the gold standard to distinguish TCMR from ABMR; NSAIDs are strictly contraindicated."
  },
  {
    "id": "Q27",
    "set": "post",
    "moduleId": 7,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Public Advocacy & Misconception Management",
    "reference": "WHO / Thai Red Cross Public Communication & Cultural Competence",
    "qTH": "ระหว่างการบรรยายให้ความรู้เรื่องการบริจาคอวัยวะแก่ประชาชน มีผู้ร่วมงานสอบถามด้วยความกังวลว่า 'หากทำบัตรบริจาคอวัยวะไว้ เวลาประสบอุบัติเหตุเข้าห้องฉุกเฉิน แพทย์จะไม่ช่วยชีวิตเต็มที่เพื่อรอเอาอวัยวะจริงหรือไม่?' คำตอบทางวิชาการที่ถูกต้องและสร้างความเชื่อมั่นได้ดีที่สุดคือข้อใด?",
    "qEN": "During a public organ donation seminar, an attendee asks: 'If I carry a donor card and arrive at the ER after an accident, will doctors withhold full resuscitation to harvest my organs?' Which evidence-based response best addresses this misconception?",
    "optionsTH": [
      "อธิบายว่าทีมแพทย์ฉุกเฉินและ ICU มีหน้าที่ช่วยชีวิตผู้ป่วยอย่างเต็มความสามารถสูงสุดและไม่ทราบข้อมูลบัตรบริจาค กระบวนการบริจาคจะเริ่มพิจารณาต่อเมื่อช่วยชีวิตสุดความสามารถแล้วจนเกิดภาวะสมองตาย ซึ่งวินิจฉัยโดยคณะแพทย์อิสระอย่างน้อย 3 ท่านที่ไม่เกี่ยวข้องกับทีมปลูกถ่าย",
      "ตอบว่าแพทย์จะช่วยชีวิตเฉพาะผู้ที่มีประกันสุขภาพเอกชนเท่านั้น",
      "แนะนำว่าไม่ควรพกบัตรแสดงความจำนงไว้กับตัวเพื่อหลีกเลี่ยงปัญหานี้",
      "แจ้งว่าหากมีบัตรบริจาคจะได้รับสิทธิ์ลัดคิวตรวจรักษาในห้องฉุกเฉินก่อนผู้ป่วยรายอื่น"
    ],
    "optionsEN": [
      "Explain that ER/ICU teams focus solely on life-saving resuscitation independent of donor registry status; donation is only considered after exhaustive life-saving efforts fail and brain death is independently certified by ≥ 3 physicians unrelated to transplantation",
      "State that full resuscitation depends on private insurance status",
      "Advise the public not to carry donor cards to avoid potential bias",
      "Promise priority triage in the emergency department for registered donor cardholders"
    ],
    "answer": 0,
    "explainTH": "ความเข้าใจผิดเรื่อง 'แพทย์จะไม่ช่วยเต็มที่' เป็นอุปสรรคสากลที่พบมากที่สุด การตอบต้องยืนยันด้วยหลักกฎหมายและจริยธรรม 2 ชั้น ได้แก่ (1) ทีมรักษาช่วยชีวิตเต็มที่และแยกจากระบบบริจาค (2) การวินิจฉัยสมองตายทำโดยคณะแพทย์อิสระ ≥ 3 ท่านที่ไม่มีส่วนเกี่ยวข้องกับทีมปลูกถ่าย",
    "explainEN": "Fear of premature withdrawal of care is the most prevalent global misconception. Effective reassurance highlights institutional firewalls: ER/ICU resuscitation teams act independently of donor status, and brain death requires certification by ≥ 3 physicians completely separate from transplant teams."
  },
  {
    "id": "Q28",
    "set": "post",
    "moduleId": 8,
    "bloomLevel": "Analyze",
    "competencyDomain": "Transplant Nursing Governance",
    "reference": "ITNS / Clinical Nursing Handover & SBAR Standards",
    "qTH": "พยาบาลผู้ประสานงานต้องรายงานข้อมูลผู้บริจาคอวัยวะสมองตายให้ศูนย์รับบริจาคอวัยวะสภากาชาดไทยทางโทรศัพท์อย่างกระชับและปลอดภัยตามหลัก SBAR และ PDPA ข้อมูลชุดใดเหมาะสมที่สุด?",
    "qEN": "When a Donor Coordinator calls the national allocation center using structured SBAR handover under PDPA compliance, which information set is most clinically appropriate and compliant?",
    "optionsTH": [
      "บอกชื่อ–นามสกุลจริง เลขบัตรประชาชน 13 หลัก และที่อยู่บ้านผู้ป่วยก่อนเป็นอันดับแรก",
      "แจ้งเพียงว่ามีผู้ป่วยสมองตาย 1 รายและให้ทีมผ่าตัดเดินทางมาตรวจข้อมูลเองหน้างาน",
      "ระบุรหัสอ้างอิงเคส/โรงพยาบาล, อายุ, เพศ, น้ำหนัก–ส่วนสูง, หมู่เลือด ABO, สาเหตุการเสียชีวิต, สถานะการตรวจสมองตายครั้งที่ 1–2, ผล Lab สำคัญ (Cr, LFT, Serology), สัญญาณชีพ/ยา Vasopressor และสถานะความยินยอมของญาติ",
      "ส่งภาพถ่ายหน้าจอเวชระเบียนที่มีชื่อ–นามสกุลผู้ป่วยเข้ากลุ่มแชทสาธารณะ"
    ],
    "optionsEN": [
      "Lead with the patient's full legal name, 13-digit national ID number, and home address",
      "State only that one brain-dead patient is present and instruct the surgical team to review charts upon arrival",
      "Report anonymized case ID/hospital, age, sex, height/weight, ABO blood group, cause of death, brain-death certification status (1st/2nd exam), key labs (Cr, LFTs, serology), hemodynamics/vasopressors, and family consent status",
      "Post unredacted EMR screenshots containing full patient identifiers into a public messaging group"
    ],
    "answer": 2,
    "explainTH": "การส่งต่อข้อมูลทางคลินิกแบบ SBAR ที่ได้มาตรฐานสากลต้องให้ข้อมูลครบสำหรับการจับคู่ขนาด–หมู่เลือดและการประเมินการทำงานของอวัยวะ (ABO, Anthropometrics, Cause of Death, Organ Function Labs, Vasopressors, Brain Death & Consent Status) โดยหลีกเลี่ยงการเปิดเผย PII เกินความจำเป็นตาม PDPA",
    "explainEN": "Standardized SBAR donor referral conveys essential matching and organ-viability metrics—ABO group, anthropometrics, cause of death, certification timing, organ-specific labs, vasopressor support, and consent status—while minimizing unnecessary PII exposure under PDPA."
  },
  {
    "id": "Q29",
    "set": "post",
    "moduleId": 9,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Potential Donor Evaluation",
    "reference": "Council of Europe Guide to Quality & Safety of Organs / OPTN Disease Transmission Advisory Committee (DTAC)",
    "qTH": "ผู้ป่วยสมองตายอายุ 52 ปี มีภาวะปอดอักเสบจากเครื่องช่วยหายใจ (VAP) ผลเพาะเชื้อเสมหะพบ Klebsiella pneumoniae (ไวต่อยาปฏิชีวนะ) และเพาะเชื้อในเลือด (Hemoculture) เป็นลบ โดยได้รับยาปฏิชีวนะที่ตรงเชื้อครบ 48 ชั่วโมงแล้ว อุณหภูมิกาย 37.2°C และ WBC ลดลง ข้อใดคือการประเมินความเหมาะสมในการบริจาคอวัยวะที่ถูกต้อง?",
    "qEN": "A 52-year-old brain-dead donor has ventilator-associated pneumonia with antibiotic-susceptible Klebsiella pneumoniae in sputum, negative blood cultures, 48 hours of targeted antibiotic therapy, temperature 37.2°C, and improving WBC count. What is the appropriate organ suitability assessment?",
    "optionsTH": [
      "ตัดสิทธิ์การบริจาคอวัยวะทุกอวัยวะทันทีเนื่องจากมีการติดเชื้อแบคทีเรียในเสมหะ",
      "ไม่ถือเป็นข้อห้ามเด็ดขาดสำหรับการบริจาคอวัยวะนอกปอด (เช่น ไต ตับ หัวใจ) สามารถประสานส่งข้อมูลผลเพาะเชื้อและยาปฏิชีวนะที่ได้รับให้ทีมปลูกถ่ายพิจารณาใช้อวัยวะและให้ยาปฏิชีวนะครอบคลุมในผู้รับได้",
      "สามารถนำปอดไปปลูกถ่ายได้โดยไม่ต้องแจ้งผลเพาะเชื้อให้ทีมปลูกถ่ายทราบ",
      "ต้องรอให้เพาะเชื้อเสมหะซ้ำเป็นลบอีก 14 วันก่อนจึงจะพิจารณาบริจาคอวัยวะได้"
    ],
    "optionsEN": [
      "Immediately rule out all solid organs due to bacterial colonization/infection in sputum",
      "Localized susceptible bacterial pneumonia is not an absolute contraindication to non-pulmonary organs (e.g., kidneys, liver, heart); share culture/susceptibility data and antibiotic duration with transplant centers for targeted recipient prophylaxis",
      "Proceed with lung transplantation without disclosing sputum culture results",
      "Delay organ recovery for 14 days until repeat sputum cultures turn negative"
    ],
    "answer": 1,
    "explainTH": "ตามแนวทาง DTAC/OPTN และ Council of Europe การติดเชื้อแบคทีเรียเฉพาะที่ซึ่งไวต่อยา (ไม่ดื้อยาหลายขนานรุนแรง) ไม่มีภาวะ Bacteremia หรือได้รับยาตรงเชื้ออย่างน้อย 24–48 ชั่วโมงแล้ว ไม่เป็นข้อห้ามเด็ดขาดสำหรับอวัยวะอื่น เช่น ไต ตับ หัวใจ โดยต้องแจ้งผลเพาะเชื้อและความไวต่อยาให้ทีมปลูกถ่ายทราบอย่างโปร่งใส",
    "explainEN": "Per OPTN/DTAC and Council of Europe guidelines, localized non-MDR bacterial pneumonia with negative blood cultures and ≥ 24–48 hours of targeted antimicrobial therapy does not preclude non-pulmonary organ donation (kidneys, liver, heart), provided complete microbiology data are communicated to transplant teams."
  },
  {
    "id": "Q30",
    "set": "post",
    "moduleId": 10,
    "bloomLevel": "Analyze",
    "competencyDomain": "Organ Packaging & Cold Chain",
    "reference": "OPTN/UNOS Policy 16 / Cold Chain & Ischaemia Management",
    "qTH": "ขณะขนส่งไตบริจาคทางรถยนต์จากโรงพยาบาลต่างจังหวัดมายังโรงพยาบาลราชวิถี (คาดว่าใช้เวลา 4 ชั่วโมง) เจ้าหน้าที่ตรวจพบว่าน้ำแข็งในกระติกเริ่มละลายเกือบหมดและอุณหภูมิภายในสูงขึ้นเป็น 11°C การแก้ไขหน้างานที่ถูกต้องที่สุดคือข้อใด?",
    "qEN": "During a 4-hour ground transport of a recovered donor kidney to Rajavithi Hospital, the transport monitor shows melting ice with internal container temperature rising to 11°C. What is the most appropriate immediate corrective action?",
    "optionsTH": [
      "รีบเติมน้ำแข็งแห้ง (Dry Ice) ลงในกระติกทันทีเพื่อดึงอุณหภูมิลงต่ำกว่า 0°C",
      "เปิดถุงปลอดเชื้อชั้นในสุดออกแล้วเทน้ำแข็งก้อนใส่ลงไปในน้ำยา UW โดยตรง",
      "ปล่อยให้อุณหภูมิอยู่ที่ 11°C ต่อไปโดยไม่ต้องแก้ไขเพราะไตทนขาดเลือดได้นานถึง 36 ชั่วโมง",
      "เติมน้ำแข็งบดสะอาด (Crushed Ice) ลงในช่องบรรจุภายนอกถุงปลอดเชื้อทั้ง 3 ชั้นโดยห้ามเปิดถุงปลอดเชื้อ ควบคุมอุณหภูมิกลับสู่ 2–4°C และบันทึกเหตุการณ์แจ้งทีมปลูกถ่ายปลายทางทันที"
    ],
    "optionsEN": [
      "Add dry ice immediately to force the container temperature below 0°C",
      "Open the innermost sterile bag and pour solid ice directly into the UW preservation fluid",
      "Leave the temperature at 11°C uncorrected because kidneys tolerate up to 36 hours of ischemia",
      "Replenish clean crushed wet ice in the outer cooler compartment without breaching the triple sterile barrier, restore 2–4°C, and document/notify the receiving transplant team immediately"
    ],
    "answer": 3,
    "explainTH": "เมื่ออุณหภูมิสูงกว่า 4–8°C อัตราการเผาผลาญของเซลล์ไต (Metabolic Rate) จะเพิ่มขึ้นอย่างรวดเร็ว ทำให้ ATP หมดและเสี่ยง Delayed Graft Function (DGF) การแก้ไขต้องเติมน้ำแข็งบดเปียก (Wet Crushed Ice) เฉพาะด้านนอกของถุงปลอดเชื้อ 3 ชั้น (ห้ามเปิดถุงปลอดเชื้อและห้ามใช้น้ำแข็งแห้ง) พร้อมบันทึกอุณหภูมิแจ้งทีมศัลยแพทย์ปลายทาง",
    "explainEN": "Temperatures above 4–8°C accelerate cellular metabolism and ATP depletion, raising delayed graft function (DGF) risk. Replenish clean wet crushed ice outside the intact triple sterile barrier (never opening sterile bags or using dry ice) to restore 2–4°C and report the temperature excursion to the transplant team."
  },
  {
    "id": "Q31",
    "set": "post",
    "moduleId": 11,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Family Approach & SPIKES",
    "reference": "SPIKES Protocol / Bereavement & Brain Death Communication Standards",
    "qTH": "หลังแพทย์แจ้งข่าวภาวะสมองตายแก่ภรรยาผู้ป่วย ภรรยาร้องไห้และพูดว่า 'แต่หน้าอกพี่ยังขยับหายใจอยู่ ตัวพี่ยังอุ่น และจอมอนิเตอร์หัวใจยังเต้นอยู่เลย พี่เขายังไม่ตายใช่ไหมคะ?' การตอบสนองของแพทย์/พยาบาลในขั้น Empathize & Clarify ข้อใดเหมาะสมที่สุด?",
    "qEN": "After brain death is disclosed, the patient's wife cries and says: 'His chest is still rising, his skin is warm, and the heart monitor is beating—he isn't really dead, is he?' Which response best exemplifies clinical empathy and clarity?",
    "optionsTH": [
      "'เข้าใจเลยค่ะว่าภาพที่เห็นทำให้ทำใจเชื่อได้ยากมาก ขอให้เวลาคุณสักครู่นะคะ... สาเหตุที่หน้าอกยังขยับและหัวใจยังเต้นอยู่เป็นเพราะเครื่องช่วยหายใจและยากระตุ้นกำลังทำงานแทน แต่สมองซึ่งเป็นศูนย์ควบคุมชีวิตหยุดทำงานถาวรแล้วและไม่สามารถฟื้นคืนได้อีกค่ะ'",
      "'คุณต้องยอมรับความจริงนะครับ ใบตรวจสมองตายลงนามแล้ว ตอนนี้เราต้องรีบคุยเรื่องบริจาคอวัยวะก่อนที่หัวใจจะหยุดเต้น'",
      "'ใช่ครับ เขามีโอกาสฟื้นน้อยมาก แต่ถ้าบริจาคอวัยวะเขาจะได้บุญใหญ่และไปเกิดใหม่ที่ดีกว่า'",
      "'อาการนี้เรียกว่า Hemodynamic Autonomy จาก Intrinsic Pacemaker ของ SA Node ภายใต้ Positive Pressure Ventilation ครับ'"
    ],
    "optionsEN": [
      "'I can see how heartbreaking and confusing it is to see his chest moving and feel his warmth. Take a moment... The ventilator is pushing air into his lungs and medications are keeping his heart beating temporarily, but his brain has permanently stopped functioning and cannot recover.'",
      "'You need to accept reality; the brain-death certificate is signed, and we must urgently discuss organ donation before his heart stops.'",
      "'His chance of waking up is very slim, so donating his organs will bring great spiritual merit.'",
      "'What you are observing is intrinsic SA-node automaticity sustained by positive-pressure mechanical ventilation.'"
    ],
    "answer": 0,
    "explainTH": "การสื่อสารตามหลัก SPIKES และ Therapeutic Communication ต้องเริ่มจากการรับรองอารมณ์ (Validate Emotion) ใช้ความเงียบเยียวยา และอธิบายกลไกเครื่องช่วยหายใจกับภาวะสมองตายด้วยภาษาคนทั่วไปที่ชัดเจนตรงไปตรงมา (ไม่ใช้คำว่า 'โอกาสน้อย' ซึ่งทำให้ญาติมีความหวังลวง ไม่ใช้ศัพท์แพทย์ท่วมท้น และไม่เร่งรัดเข้าเรื่องบริจาคก่อนญาติยอมรับความตาย)",
    "explainEN": "Best-practice SPIKES communication validates emotional dissonance, allows silence, and clarifies in plain, unambiguous language that the ventilator and medications create the appearance of breathing/circulation while brain death is permanent—avoiding false hope ('slim chance'), medical jargon, or premature donation pressure."
  },
  {
    "id": "Q32",
    "set": "post",
    "moduleId": 12,
    "bloomLevel": "Evaluate",
    "competencyDomain": "ICU Donor Management (DMGs)",
    "reference": "SCCM/UNOS Donor Management Guidelines / Endocrine Resuscitation",
    "qTH": "ผู้บริจาคอวัยวะสมองตายอายุ 31 ปี อยู่ใน ICU มีปัสสาวะออกมาก 750 mL/hr ต่อเนื่อง 2 ชั่วโมง, Urine Specific Gravity 1.002, Serum Na⁺ เพิ่มขึ้นจาก 142 เป็น 158 mEq/L และ MAP ลดเหลือ 58 mmHg การรักษาที่ตรงกลไกพยาธิสรีรวิทยามากที่สุดคือข้อใด?",
    "qEN": "A 31-year-old brain-dead donor in the ICU develops polyuria of 750 mL/hr for 2 consecutive hours, urine specific gravity 1.002, serum Na⁺ rising from 142 to 158 mEq/L, and MAP dropping to 58 mmHg. Which intervention directly targets the underlying pathophysiology?",
    "optionsTH": [
      "ให้ Furosemide 40 mg IV เพื่อขับโซเดียมส่วนเกินออกทางปัสสาวะ",
      "จำกัดสารน้ำทุกชนิดและให้ 3% Hypertonic Saline เพื่อเพิ่มความดันโลหิต",
      "ให้ Desmopressin (DDAVP) 1–4 mcg IV หรือเริ่ม Vasopressin infusion (0.01–0.04 U/min) ร่วมกับทดแทนสารน้ำชนิด Hypotonic (เช่น 0.45% NSS หรือ 5% D/W) ตามปริมาณปัสสาวะและติดตาม Na⁺ ทุก 2–4 ชั่วโมง",
      "เริ่มให้สารละลาย Mannitol เพื่อลดความดันในกะโหลกศีรษะ"
    ],
    "optionsEN": [
      "Administer furosemide 40 mg IV to enhance urinary sodium excretion",
      "Restrict all fluids and infuse 3% hypertonic saline to raise blood pressure",
      "Administer IV desmopressin (DDAVP 1–4 mcg) or initiate low-dose vasopressin infusion (0.01–0.04 U/min), replace free-water losses with hypotonic fluid (e.g., 0.45% NaCl or D5W), and recheck serum Na⁺ every 2–4 hours",
      "Initiate intravenous mannitol to reduce intracranial pressure"
    ],
    "answer": 2,
    "explainTH": "ผู้บริจาคสมองตายเกิดภาวะ Central Diabetes Insipidus (ขาด ADH จากต่อมใต้สมองส่วนหลังถูกทำลาย) ทำให้ปัสสาวะเจือจางมาก (Polyuria + Urine Sp.Gr. < 1.005) เกิด Hypernatremia และ Hypovolemia การรักษาเฉพาะคือให้ Vasopressin (ช่วยทั้งคุม DI และเพิ่ม MAP) หรือ DDAVP ร่วมกับทดแทน Free Water เพื่อดึง Na⁺ ลงต่ำกว่า 150 mEq/L ป้องกันความเสียหายต่อตับและไต",
    "explainEN": "Posterior pituitary necrosis in brain death causes Central Diabetes Insipidus (polyuria, urine specific gravity < 1.005, hypernatremia, hypovolemia). Targeted treatment uses low-dose vasopressin (correcting both hypotension and DI) or DDAVP plus hypotonic free-water replacement to lower serum Na⁺ below 150 mEq/L and protect hepatic/renal grafts."
  },
  {
    "id": "Q33",
    "set": "post",
    "moduleId": 13,
    "bloomLevel": "Analyze",
    "competencyDomain": "Brain Death Pitfalls & Confounders",
    "reference": "AAN 2023 Brain Death Guidelines / World Brain Death Project",
    "qTH": "ขณะพลิกตะแคงตัวผู้ป่วยสมองตายที่ได้รับการยืนยันครบเกณฑ์แล้ว ทีมพยาบาลและญาติสังเกตเห็นแขนทั้งสองข้างของผู้ป่วยยกงอขึ้นมาแนบอกชั่วขณะแล้วตกลงข้างลำตัว (Lazarus Sign) ข้อใดคือการตีความทางคลินิกและการสื่อสารที่ถูกต้องที่สุด?",
    "qEN": "While repositioning a certified brain-dead patient, nurses and family members witness both arms briefly flexing across the chest before dropping back to the sides (Lazarus sign). What is the most accurate clinical interpretation and response?",
    "optionsTH": [
      "ยกเลิกการวินิจฉัยสมองตายทันทีเพราะการขยับแขนแสดงว่าสมองส่วนหน้าฟื้นตัวแล้ว",
      "เป็นรีเฟล็กซ์ระดับไขสันหลัง (Spinal-Mediated Reflex) ที่เกิดขึ้นได้ในผู้ป่วยสมองตาย ไม่ได้ขัดแย้งกับการวินิจฉัยสมองตาย และควรอธิบายให้ญาติและทีมงานเข้าใจด้วยความอ่อนโยนเพื่อไม่ให้เกิดความสับสน",
      "รีบให้ยาต้านชัก Phenytoin ขนาดสูงเพราะเป็นอาการชักจากเปลือกสมอง",
      "สั่งตรวจ CT สมองซ้ำและเลื่อนการบริจาคอวัยวะออกไป 72 ชั่วโมง"
    ],
    "optionsEN": [
      "Immediately revoke the brain-death diagnosis because arm elevation indicates cortical recovery",
      "Recognize it as a spinal-cord-mediated reflex compatible with brain death (not cortical or brainstem activity), and compassionately explain this phenomenon to family and staff to prevent distress",
      "Administer loading-dose intravenous phenytoin for cortical seizure activity",
      "Order repeat head CT and postpone organ recovery for 72 hours"
    ],
    "answer": 1,
    "explainTH": "Lazarus Sign (รวมถึง Triple Flexion ของขาหรือ Plantar Reflex) เป็น Spinal Automatism ที่เกิดจากเซลล์ประสาทในไขสันหลังส่วนคอ/อกตอบสนองต่อสิ่งกระตุ้นทางกลหรือภาวะขาดออกซิเจน ไม่ได้เกิดจากสมองหรือก้านสมอง จึงยังคงยืนยันภาวะสมองตายได้ แต่จำเป็นอย่างยิ่งที่ทีมต้องสื่อสารอธิบายล่วงหน้าหรือทันทีอย่างอ่อนโยนเพื่อลดความตื่นตระหนกของญาติ",
    "explainEN": "The Lazarus sign (and spinal reflexes like triple flexion) originates purely from cervical/thoracic spinal interneurons rather than brainstem or cortical pathways; it is fully compatible with brain death, though clear, empathetic explanation is essential to prevent family trauma."
  },
  {
    "id": "Q34",
    "set": "post",
    "moduleId": 14,
    "bloomLevel": "Analyze",
    "competencyDomain": "Transplant Immunology & Allocation",
    "reference": "ASHI / OPTN Histocompatibility & Virtual Crossmatch Standards",
    "qTH": "ผู้ป่วยรอรับการปลูกถ่ายไตหญิงอายุ 42 ปี เคยตั้งครรภ์ 3 ครั้งและเคยได้รับเลือดหลายครั้ง มีค่า cPRA (Calculated Panel Reactive Antibody) 94% เมื่อพบผู้บริจาคที่หมู่เลือดเข้ากันได้ การประเมินความเสี่ยงทางภูมิคุ้มกันก่อนผ่าตัดข้อใดแม่นยำที่สุด?",
    "qEN": "A 42-year-old female kidney transplant candidate with 3 prior pregnancies and multiple transfusions has a cPRA of 94%. When an ABO-compatible deceased donor becomes available, which pre-transplant immunological evaluation provides the highest precision?",
    "optionsTH": [
      "ดูเฉพาะความเข้ากันได้ของหมู่เลือด ABO ก็เพียงพอในผู้ป่วยที่มี cPRA สูง",
      "ใช้เฉพาะการตรวจ ABO Typing ซ้ำ 2 ครั้งโดยไม่ต้องตรวจ Crossmatch",
      "ตัดสิทธิ์ผู้ป่วยออกจากบัญชีรอรับไตถาวรเพราะ cPRA > 80% ไม่สามารถปลูกถ่ายไตได้",
      "ทำ Virtual Crossmatch เทียบกับประวัติ Single-Antigen Bead (Luminex) Anti-HLA Antibodies ร่วมกับทำ Flow Cytometry Crossmatch (FCXM) เพื่อตรวจจับ Donor-Specific Antibodies (DSA) ความไวสูงและวางแผน Induction Therapy"
    ],
    "optionsEN": [
      "Confirming ABO blood group compatibility alone is sufficient for high-cPRA candidates",
      "Repeat ABO typing twice without crossmatch evaluation",
      "Permanently remove the patient from the waiting list because cPRA > 80% precludes transplantation",
      "Perform a Virtual Crossmatch using Single-Antigen Bead (Luminex) anti-HLA profiles combined with a high-sensitivity Flow Cytometry Crossmatch (FCXM) to identify DSAs and guide induction immunosuppression"
    ],
    "answer": 3,
    "explainTH": "ผู้ป่วย Highly Sensitized (cPRA 94%) มีความเสี่ยงสูงต่อ Antibody-Mediated Rejection (ABMR) การใช้ Luminex Single-Antigen Bead เพื่อทำ Virtual Crossmatch ร่วมกับ Flow Cytometry Crossmatch (ซึ่งไวกว่า CDC Crossmatch มาก) ช่วยคัดกรอง DSA ที่เป็นอันตรายและช่วยทีมเลือกยา Induction (เช่น rATG) หรือพิจารณา Desensitization ได้อย่างปลอดภัย",
    "explainEN": "Highly sensitized recipients (cPRA 94%) face high risk of ABMR. Combining Luminex Single-Antigen Bead virtual crossmatching with high-sensitivity Flow Cytometry Crossmatch (FCXM) accurately detects clinically relevant DSAs and guides potent induction (e.g., rATG) or avoidance."
  },
  {
    "id": "Q35",
    "set": "post",
    "moduleId": 15,
    "bloomLevel": "Apply",
    "competencyDomain": "Multi-Organ Recovery & Dignity",
    "reference": "ASTS Multi-Organ Procurement Protocol / Rajavithi Hospital Donor Honor Standards",
    "qTH": "ในห้องผ่าตัดจัดเก็บอวัยวะหลายระบบ (Multi-Organ Recovery: หัวใจ ปอด ตับ ไต) ลำดับการผ่าตัดนำอวัยวะออกหลัง Aortic Cross-Clamp และ Cold Perfusion รวมถึงการดูแลร่างผู้บริจาคหลังเสร็จสิ้นที่ถูกต้องคือข้อใด?",
    "qEN": "During a multi-organ recovery (heart, lungs, liver, kidneys), what is the standard sequence of organ explantation after aortic cross-clamping/cold perfusion, and what post-recovery care of the donor body is mandatory?",
    "optionsTH": [
      "นำไตออกก่อนแล้วตามด้วยหัวใจและปอดเป็นลำดับสุดท้าย และปิดแผลด้วยผ้าก๊อซปิดทับไว้เฉยๆ",
      "นำตับออกก่อนหัวใจเสมอเพื่อให้มองเห็นหลอดเลือดดำใหญ่ชัดเจนขึ้น",
      "นำหัวใจและปอดออกก่อน (ไวต่อภาวะขาดเลือดมากที่สุด) ตามด้วยตับ ตับอ่อน และไตเป็นลำดับท้าย จากนั้นเย็บปิดแผลผ่าตัดอย่างประณีต ทำความสะอาดร่าง แต่งกายและจัดเตรียมร่างด้วยความเคารพสูงสุดเพื่อส่งคืนครอบครัว",
      "ทิ้งท่อช่วยหายใจและสายสวนทุกเส้นไว้ในร่างเพื่อให้ห้องเก็บศพเป็นผู้ถอดออกเอง"
    ],
    "optionsEN": [
      "Recover kidneys first followed by heart and lungs last, leaving the incision loosely packed with gauze",
      "Always explant the liver prior to the heart to improve vena cava visualization",
      "Recover thoracic organs first (heart/lungs—shortest ischemia tolerance), followed by liver, pancreas, and kidneys last; then meticulously suture incisions, cleanse, and prepare the donor's body with utmost dignity for return to the family",
      "Leave endotracheal tubes and vascular lines in situ for mortuary personnel to remove"
    ],
    "answer": 2,
    "explainTH": "ลำดับการนำอวัยวะออกยึดตามความทนทานต่อภาวะขาดเลือด (Heart/Lungs → Liver/Pancreas → Kidneys) เพื่อให้หัวใจและปอดเข้าสู่การปลูกถ่ายเร็วที่สุด (CIT ≤ 4–6 ชม.) และหลังจัดเก็บเสร็จ ทีมผ่าตัดและพยาบาลห้องผ่าตัดต้องเย็บปิดแผลอย่างเรียบร้อย สวยงาม ถอดสายอุปกรณ์ที่ไม่จำเป็น และทำความสะอาดร่างด้วยความเคารพศักดิ์ศรีความเป็นมนุษย์สูงสุด",
    "explainEN": "Explantation follows ischemic vulnerability: thoracic organs (heart/lungs) first, then liver/pancreas, and kidneys last. Post-recovery, meticulous surgical closure, removal of lines/tubes, cleansing, and respectful preparation of the body are ethical imperatives to honor the donor and reassure the family."
  },
  {
    "id": "Q36",
    "set": "post",
    "moduleId": 16,
    "bloomLevel": "Analyze",
    "competencyDomain": "Thoracic Organ Optimization",
    "reference": "ISHLT Lung Donor Optimization / Mascia et al. JAMA Lung-Protective Trial",
    "qTH": "ผู้บริจาคอวัยวะสมองตายอายุ 29 ปี ไม่มีประวัติสูบบุหรี่ CXR ปกติ แต่ค่า PaO₂/FiO₂ อยู่ที่ 240 mmHg ที่ PEEP 5 cmH₂O (กำลังตั้ง Tidal Volume 10 mL/kg) มาตรการดูแลปอดใน ICU ข้อใดช่วยฟื้นฟูค่า PaO₂/FiO₂ ให้ผ่านเกณฑ์บริจาคปอด (≥ 300 mmHg) ได้ดีที่สุดตามหลักฐานเชิงประจักษ์?",
    "qEN": "A 29-year-old non-smoking brain-dead donor has a clear chest radiograph but a PaO₂/FiO₂ ratio of 240 mmHg on PEEP 5 cmH₂O and Vt 10 mL/kg. Which evidence-based ICU lung-optimization bundle most effectively improves PaO₂/FiO₂ toward lung donation suitability (≥ 300 mmHg)?",
    "optionsTH": [
      "ปรับสู่ Lung-Protective Ventilation (Vt 6–8 mL/kg IBW, PEEP 8–10 cmH₂O), ทำ Recruitment Maneuver อย่างปลอดภัย, ดูดเสมหะด้วยระบบปิด/ส่องกล้องหลอดลม (Bronchoscopy), พลิกตัวจัดท่า และควบคุมสมดุลสารน้ำไม่ให้ปอดบวมน้ำ (Conservative Fluid Strategy)",
      "เพิ่ม Tidal Volume เป็น 12–14 mL/kg และให้สารน้ำ Crystalloid เพิ่มอีก 4,000 mL",
      "ปิด PEEP เหลือ 0 cmH₂O และลด FiO₂ เหลือ 0.21 ทันที",
      "ตัดสิทธิ์การบริจาคปอดทันทีโดยไม่ต้องลองปรับเครื่องช่วยหายใจหรือทำ Recruitment"
    ],
    "optionsEN": [
      "Switch to lung-protective ventilation (Vt 6–8 mL/kg IBW, PEEP 8–10 cmH₂O), perform controlled recruitment maneuvers, use closed-circuit suction/bronchoscopy for secretion clearance, reposition, and maintain a conservative fluid balance",
      "Increase tidal volume to 12–14 mL/kg and infuse 4,000 mL of crystalloids",
      "Reduce PEEP to 0 cmH₂O and drop FiO₂ to 0.21 immediately",
      "Immediately discard lung donation eligibility without attempting ventilator optimization"
    ],
    "answer": 0,
    "explainTH": "งานวิจัย RCT สำคัญ (Mascia et al., JAMA) พิสูจน์ว่าการใช้ Lung-Protective Strategy (Vt 6–8 mL/kg IBW, PEEP 8–10 cmH₂O, Recruitment Maneuver หลังดูดเสมหะ/ทำ Apnea Test และคุมสมดุลสารน้ำไม่ให้เกิน) ช่วยแก้ Atelectasis และเพิ่มจำนวนปอดที่สามารถนำไปปลูกถ่ายได้จริงเพิ่มขึ้นเกือบเท่าตัว",
    "explainEN": "The landmark JAMA RCT (Mascia et al.) demonstrated that a lung-protective strategy (Vt 6–8 mL/kg IBW, PEEP 8–10 cmH₂O, gentle recruitment after suctioning/apnea testing, bronchoscopy clearance, and conservative fluid management) reverses atelectasis and nearly doubles eligible lung donors."
  },
  {
    "id": "Q37",
    "set": "post",
    "moduleId": 17,
    "bloomLevel": "Analyze",
    "competencyDomain": "Hepatic & Pancreatic Donation",
    "reference": "ILTS / AASLD Extended Criteria Liver Donor Assessment",
    "qTH": "ผู้บริจาคสมองตายอายุ 44 ปี หลังได้รับการกู้ชีพ (CPR) นาน 10 นาทีก่อนเข้า ICU มีค่า AST 820 U/L และ ALT 760 U/L ในวันแรก แต่หลังปรับการไหลเวียนเลือด 24 ชั่วโมงต่อมา AST ลดลงเหลือ 290 U/L, ALT 340 U/L, Total Bilirubin 1.1 mg/dL และ INR 1.15 การประเมินความเหมาะสมของตับข้อใดถูกต้องที่สุด?",
    "qEN": "A 44-year-old brain-dead donor who underwent 10 minutes of CPR before ICU admission initially had AST 820 U/L and ALT 760 U/L. After 24 hours of hemodynamic stabilization, AST falls to 290 U/L, ALT to 340 U/L, total bilirubin is 1.1 mg/dL, and INR is 1.15. What is the correct hepatic suitability interpretation?",
    "optionsTH": [
      "ตับไม่สามารถใช้ปลูกถ่ายได้เด็ดขาดเพราะค่า AST เคยสูงเกิน 500 U/L",
      "แนวโน้มเอนไซม์ตับที่ลดลงอย่างชัดเจน (Downward Trend) ร่วมกับ Bilirubin และ INR ปกติ บ่งชี้ว่าเป็นการบาดเจ็บชั่วคราวจาก Ischemic Hepatitis ที่กำลังฟื้นตัว ตับยังคงมีศักยภาพในการปลูกถ่ายสูงและควรส่งข้อมูลให้ทีมศัลยแพทย์ตับประเมินต่อ",
      "ต้องรอให้ค่า AST และ ALT ลดลงต่ำกว่า 40 U/L ก่อนจึงจะยอมรับตับได้",
      "ค่า INR 1.15 บ่งชี้ว่าตับวายเฉียบพลันระยะสุดท้าย"
    ],
    "optionsEN": [
      "The liver is strictly unusable because AST previously exceeded 500 U/L",
      "A clear downward trend in transaminases with normal total bilirubin and INR indicates resolving ischemic hepatitis; the liver remains potentially transplantable and warrants full surgical evaluation",
      "Liver acceptance must wait until AST and ALT fall below 40 U/L",
      "An INR of 1.15 indicates irreversible fulminant hepatic failure"
    ],
    "answer": 1,
    "explainTH": "ภาวะ Transaminitis ชั่วคราวหลัง CPR (Ischemic Hepatitis) หากมีแนวโน้มลดลงชัดเจนภายใน 24–48 ชั่วโมง และการทำงานสังเคราะห์ของตับ (Synthetic Function: INR, Bilirubin) ยังอยู่ในเกณฑ์ปกติ ไม่ใช่ข้อห้ามในการปลูกถ่ายตับ ศัลยแพทย์จะพิจารณาแนวโน้ม (Trend) ร่วมกับภาพอัลตราซาวนด์/ลักษณะเนื้อตับจริงในห้องผ่าตัด",
    "explainEN": "Transient post-CPR transaminitis (ischemic hepatitis) showing a rapid downward trajectory with preserved synthetic function (normal INR and bilirubin) is not a contraindication to liver transplantation; surgical teams evaluate trends alongside imaging and direct intraoperative inspection."
  },
  {
    "id": "Q38",
    "set": "post",
    "moduleId": 18,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Post-Transplant Complications & ID",
    "reference": "AST Infectious Diseases Community of Practice / KDIGO Post-Transplant Care",
    "qTH": "ผู้ป่วยหลังปลูกถ่ายไตเดือนที่ 4 (Donor CMV IgG+ / Recipient CMV IgG−) เพิ่งหยุดยา Valganciclovir ป้องกันเมื่อ 3 สัปดาห์ก่อน มาตรวจด้วยอาการไข้ อ่อนเพลีย ท้องเสีย, WBC 2,400/µL, เกล็ดเลือด 110,000/µL และ AST/ALT สูงขึ้นเล็กน้อย การวินิจฉัยที่ต้องนึกถึงอันดับแรกและการจัดการที่ถูกต้องคือข้อใด?",
    "qEN": "Four months post-kidney transplant, a high-risk CMV (D+/R−) recipient who completed valganciclovir prophylaxis 3 weeks ago presents with fever, fatigue, diarrhea, leukopenia (WBC 2,400/µL), thrombocytopenia (110,000/µL), and mild transaminitis. What is the primary suspected diagnosis and initial management?",
    "optionsTH": [
      "ภาวะ Late-Onset CMV Disease — ส่งตรวจ Quantitative CMV DNA PCR ในเลือดทันที เริ่มยาต้านไวรัส (IV Ganciclovir หรือ Oral Valganciclovir ตามความรุนแรง) และพิจารณาลดขนาดยา Antimetabolite (MMF) ชั่วคราว",
      "ภาวะ Hyperacute Rejection — ให้ Methylprednisolone 1,000 mg IV ทันทีโดยไม่ต้องตรวจหาเชื้อไวรัส",
      "ภาวะอาหารเป็นพิษทั่วไป — ให้ยาแก้ท้องเสียและนัดตรวจซ้ำอีก 2 เดือน",
      "พิษจากยา Paracetamol — หยุดยากดภูมิคุ้มกันทุกตัวถาวร"
    ],
    "optionsEN": [
      "Late-onset CMV disease — obtain quantitative blood CMV DNA PCR immediately, initiate antiviral therapy (IV ganciclovir or oral valganciclovir based on severity), and consider temporary reduction of antimetabolite (MMF)",
      "Hyperacute rejection — administer IV methylprednisolone 1,000 mg immediately without viral testing",
      "Benign food poisoning — prescribe loperamide and schedule routine follow-up in 2 months",
      "Acetaminophen hepatotoxicity — permanently discontinue all immunosuppressive agents"
    ],
    "answer": 0,
    "explainTH": "ผู้รับกลุ่มเสี่ยงสูง CMV D+/R− มักเกิด Late-Onset CMV Disease หลังหยุดยาป้องกัน (Prophylaxis) ภายใน 1–3 เดือน โดยมีอาการจำเพาะคือไข้ ท้องเสีย (GI invasive), Leukopenia, Thrombocytopenia และ Transaminitis ต้องตรวจ Quantitative CMV PCR และเริ่มยา Ganciclovir/Valganciclovir ร่วมกับปรับลดยา MMF ชั่วคราว",
    "explainEN": "High-risk CMV D+/R− recipients frequently develop late-onset CMV disease 1–3 months after stopping prophylaxis, classically presenting with fever, diarrhea, leukopenia, thrombocytopenia, and transaminitis. Prompt quantitative CMV PCR, ganciclovir/valganciclovir initiation, and judicious MMF reduction are required."
  },
  {
    "id": "Q39",
    "set": "post",
    "moduleId": 19,
    "bloomLevel": "Analyze",
    "competencyDomain": "Tissue & Eye Banking",
    "reference": "EBAA Medical Standards / Thai Red Cross Eye Bank Quality Assurance",
    "qTH": "ข้อใดอธิบายความแตกต่างทางคลินิกและข้อได้เปรียบของการประสานงาน 'บริจาคดวงตา/เนื้อเยื่อ' เมื่อเทียบกับ 'บริจาคอวัยวะแข็ง (Solid Organs)' ได้ถูกต้องที่สุด?",
    "qEN": "Which statement accurately differentiates the clinical eligibility and coordination logistics of 'corneal/tissue donation' compared with 'solid organ donation'?",
    "optionsTH": [
      "ผู้เสียชีวิตต้องอยู่ในภาวะสมองตายและใช้เครื่องช่วยหายใจเท่านั้นจึงจะสามารถบริจาคดวงตาได้",
      "ผู้บริจาคอายุเกิน 60 ปีไม่สามารถบริจาคกระจกตาได้ทุกกรณี",
      "การบริจาคกระจกตาต้องตรวจ CDC Crossmatch และให้ยากดภูมิคุ้มกันทางหลอดเลือดดำตลอดชีวิตเช่นเดียวกับการปลูกถ่ายหัวใจ",
      "ผู้เสียชีวิตจากภาวะหัวใจหยุดเต้น (Cardiac Death) ในหอผู้ป่วยทั่วไปหรือ ER ที่ไม่มีข้อห้ามทางโลหิตวิทยา/เชื้อโรคสามารถบริจาคกระจกตาได้ภายใน 6–8 ชั่วโมง โดยไม่ต้องใช้ระบบจับคู่ HLA และหมู่เลือด ABO"
    ],
    "optionsEN": [
      "Corneal donation is strictly restricted to mechanically ventilated brain-dead patients",
      "Donors over 60 years of age are universally ineligible for corneal donation",
      "Corneal transplantation requires pre-operative CDC crossmatching and lifelong intravenous immunosuppression identical to heart transplantation",
      "Patients dying of circulatory/cardiac arrest in general wards or the ER without systemic infectious/hematologic contraindications can donate corneas within 6–8 hours, without requiring ABO or HLA matching"
    ],
    "answer": 3,
    "explainTH": "กระจกตาเป็นเนื้อเยื่อไร้หลอดเลือดที่มีภาวะ Immune Privilege จึงสามารถจัดเก็บได้จากผู้เสียชีวิตหัวใจหยุดเต้น (Cardiac Death) ในทุกหอผู้ป่วยโดยไม่จำเป็นต้องสมองตาย และไม่ต้องจับคู่ ABO/HLA ทำให้โรงพยาบาลทุกระดับสามารถเพิ่มโอกาสช่วยผู้ป่วยตาบอดได้กว้างขวางกว่าอวัยวะแข็ง",
    "explainEN": "Because the cornea is avascular and immunologically privileged, recovery is possible after circulatory death across general wards/ER within 6–8 hours without ABO or HLA matching, enabling hospitals of all tiers to restore sight."
  },
  {
    "id": "Q40",
    "set": "post",
    "moduleId": 20,
    "bloomLevel": "Evaluate",
    "competencyDomain": "Quality Audit, Ethics & PDPA",
    "reference": "Thailand PDPA B.E. 2562 / Clinical Research & R2R Governance",
    "qTH": "ทีมพยาบาลศูนย์รับบริจาคอวัยวะต้องการนำข้อมูลผลการฝึกทักษะสื่อสาร (AI Skill Lab) และสถิติอัตราการยินยอมของโรงพยาบาล 13 เขตสุขภาพไปวิเคราะห์งานวิจัย R2R และแสดงบน Executive Dashboard แนวทางจัดการข้อมูลข้อใดสอดคล้องกับมาตรฐานจริยธรรมการวิจัยและ PDPA 100%?",
    "qEN": "A transplant nursing team plans to analyze AI Skill Lab simulation scores and regional organ consent rates across 13 health regions for an R2R study and an Executive Dashboard. Which data governance practice achieves 100% compliance with research ethics and PDPA?",
    "optionsTH": [
      "แสดงรายชื่อ–นามสกุล เลขใบอนุญาต และคะแนนสอบรายบุคคลบน Dashboard สาธารณะเพื่อกระตุ้นการแข่งขัน",
      "ส่งไฟล์ Excel ที่มีเบอร์โทรศัพท์และอีเมลของผู้เรียนทุกคนให้หน่วยงานภายนอกช่วยวิเคราะห์โดยไม่ตัดข้อมูลส่วนบุคคล",
      "ใช้ระบบ Zero-PII / De-identification แปลงรหัสเคสแบบไม่ระบุตัวตน (Blind Case ID) สรุปผลเป็นสถิติภาพรวมระดับเขต/กลุ่มวิชาชีพ และขอรับรองจริยธรรมการวิจัยในมนุษย์ (IRB/EC) ก่อนเผยแพร่ผลงานวิจัย",
      "บันทึกเสียงสนทนาจริงของญาติผู้ป่วยในห้อง ICU แล้วอัปโหลดขึ้นเว็บไซต์เปิดสาธารณะโดยไม่ขอความยินยอม"
    ],
    "optionsEN": [
      "Display full names, license numbers, and individual exam scores on the public dashboard to encourage competition",
      "Share unredacted spreadsheets containing learners' phone numbers and emails with external analysts",
      "Apply Zero-PII de-identification (blind case IDs), publish only aggregated regional/professional metrics on dashboards, and obtain IRB/EC ethical approval before publishing R2R research",
      "Record real ICU family conversations and upload them publicly without consent"
    ],
    "answer": 2,
    "explainTH": "หลัก PDPA และจริยธรรมการวิจัยสากล (Belmont Report / ICH-GCP) กำหนดให้ Dashboard ผู้บริหารและชุดข้อมูลวิจัยต้องทำ De-identification (Zero-PII / Blind ID) แสดงเฉพาะค่าสถิติรวม (Aggregate Telemetry) และต้องผ่านการพิจารณาจริยธรรมการวิจัยในมนุษย์ (IRB/EC) ก่อนนำเสนอหรือตีพิมพ์ผลงาน R2R",
    "explainEN": "Under PDPA and ICH-GCP/Belmont research ethics, executive dashboards and R2R datasets must enforce strict Zero-PII de-identification (blind case IDs and aggregated metrics only), with formal IRB/EC ethics approval obtained prior to research dissemination."
  }
];

  function deepClone(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (_) {
      return obj;
    }
  }

  function normalizeQuestion(q, idx) {
    const src = q && typeof q === 'object' ? q : {};
    const rawTH = Array.isArray(src.optionsTH) && src.optionsTH.length ? src.optionsTH : (Array.isArray(src.options) ? src.options : ['', '', '', '']);
    const rawEN = Array.isArray(src.optionsEN) && src.optionsEN.length ? src.optionsEN : ['', '', '', ''];
    const optionsTH = rawTH.map(x => String(x || '')).slice(0, 4);
    const optionsEN = rawEN.map(x => String(x || '')).slice(0, 4);
    while (optionsTH.length < 4) optionsTH.push('');
    while (optionsEN.length < 4) optionsEN.push('');

    const rawSet = String(src.set || src.phase || (idx < 20 ? 'pre' : 'post')).toLowerCase();
    const set = rawSet.includes('post') ? 'post' : 'pre';
    const moduleId = Math.max(1, Math.min(20, Number(src.moduleId || src.module || ((idx % 20) + 1)) || 1));
    const answer = Math.max(0, Math.min(3, Number(src.answer ?? src.correctIndex ?? 0) || 0));

    return {
      id: String(src.id || ('Q' + String(idx + 1).padStart(2, '0'))),
      set: set,
      moduleId: moduleId,
      bloomLevel: String(src.bloomLevel || 'Apply'),
      competencyDomain: String(src.competencyDomain || 'Clinical Transplantation'),
      reference: String(src.reference || 'Rajavithi COE / Thai Red Cross / International Guidelines'),
      qTH: String(src.qTH || src.questionTH || src.question || ''),
      qEN: String(src.qEN || src.questionEN || ''),
      optionsTH: optionsTH,
      optionsEN: optionsEN,
      answer: answer,
      explainTH: String(src.explainTH || src.rationaleTH || src.explanation || ''),
      explainEN: String(src.explainEN || src.rationaleEN || '')
    };
  }

  function normalizeBankConfig(raw) {
    const base = raw && typeof raw === 'object' ? raw : {};
    const rawQs = Array.isArray(base) ? base : (Array.isArray(base.questions) && base.questions.length ? base.questions : DEFAULT_EXAM_BANK);
    const questions = rawQs.map(normalizeQuestion);
    return {
      version: String(base.version || VERSION),
      mode: base.mode === 'all_40' ? 'all_40' : 'split_20_20',
      passPercent: Math.max(50, Math.min(100, Number(base.passPercent || DEFAULT_PASS_PERCENT))),
      totalCount: questions.length,
      preCount: questions.filter(q => q.set === 'pre').length,
      postCount: questions.filter(q => q.set === 'post').length,
      updatedAt: String(base.updatedAt || ''),
      updatedBy: String(base.updatedBy || ''),
      questions: questions
    };
  }

  let _cachedBank = normalizeBankConfig({
    version: VERSION,
    mode: 'split_20_20',
    passPercent: DEFAULT_PASS_PERCENT,
    questions: deepClone(DEFAULT_EXAM_BANK)
  });

  try {
    const saved = localStorage.getItem(STORAGE_CACHE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
        _cachedBank = normalizeBankConfig(parsed);
      }
    }
  } catch (_) {}

  function getDefaultBank() {
    return normalizeBankConfig({
      version: VERSION,
      mode: 'split_20_20',
      passPercent: DEFAULT_PASS_PERCENT,
      questions: deepClone(DEFAULT_EXAM_BANK)
    });
  }

  function getDefaultQuestions() {
    return deepClone(DEFAULT_EXAM_BANK).map(normalizeQuestion);
  }

  function getAllQuestions(bank) {
    const cfg = bank ? normalizeBankConfig(bank) : _cachedBank;
    return deepClone(cfg.questions);
  }

  function getQuestionsForPhase(phase, bank) {
    const cfg = bank ? normalizeBankConfig(bank) : _cachedBank;
    const p = String(phase || 'pre').toLowerCase();
    if (cfg.mode === 'all_40' || p === 'all') {
      return deepClone(cfg.questions);
    }
    const target = p.includes('post') ? 'post' : 'pre';
    const subset = cfg.questions.filter(q => q.set === target);
    return deepClone(subset.length > 0 ? subset : cfg.questions);
  }

  function getDocRef(db, fs, appId) {
    if (!db || !fs || typeof fs.doc !== 'function') return null;
    const aid = String(appId || (global.RJCLOUD_CONFIG && global.RJCLOUD_CONFIG.appId) || DEFAULT_APP_ID);
    return fs.doc(db, 'artifacts', aid, 'public', 'data', 'elearning_config', 'exams');
  }

  async function loadFromFirestore(db, fs, appId) {
    const ref = getDocRef(db, fs, appId);
    if (!ref || typeof fs.getDoc !== 'function') {
      return deepClone(_cachedBank);
    }
    try {
      const snap = await fs.getDoc(ref);
      if (snap && snap.exists()) {
        const data = snap.data();
        if (data && Array.isArray(data.questions) && data.questions.length > 0) {
          _cachedBank = normalizeBankConfig(data);
          try { localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(_cachedBank)); } catch (_) {}
        }
      }
    } catch (err) {
      console.warn('[RJCLOUD_EXAM_BANK] Firestore load warning:', err);
    }
    return deepClone(_cachedBank);
  }

  async function saveToFirestore(db, fs, appId, bankConfig, adminName) {
    const payload = normalizeBankConfig(bankConfig);
    payload.updatedAt = new Date().toISOString();
    payload.updatedBy = String(adminName || 'Admin');
    _cachedBank = deepClone(payload);
    try { localStorage.setItem(STORAGE_CACHE_KEY, JSON.stringify(_cachedBank)); } catch (_) {}

    const ref = getDocRef(db, fs, appId);
    if (!ref || typeof fs.setDoc !== 'function') {
      return { ok: false, error: 'Firestore reference unavailable', data: payload };
    }
    await fs.setDoc(ref, payload, { merge: true });
    return { ok: true, data: payload };
  }

  function gradeSubmission(questions, answersMap, passPercent) {
    const list = Array.isArray(questions) ? questions : [];
    const ans = answersMap && typeof answersMap === 'object' ? answersMap : {};
    const threshold = Math.max(50, Math.min(100, Number(passPercent || _cachedBank.passPercent || DEFAULT_PASS_PERCENT)));
    let score = 0;
    const weakSet = new Set();
    const domainStats = {};
    const itemResults = list.map((q, idx) => {
      const chosen = ans[q.id] !== undefined ? Number(ans[q.id]) : (ans[idx] !== undefined ? Number(ans[idx]) : -1);
      const correct = chosen === Number(q.answer);
      if (correct) score += 1;
      else if (q.moduleId) weakSet.add(Number(q.moduleId));

      const dom = q.competencyDomain || 'General';
      if (!domainStats[dom]) domainStats[dom] = { correct: 0, total: 0 };
      domainStats[dom].total += 1;
      if (correct) domainStats[dom].correct += 1;

      return {
        id: q.id,
        moduleId: q.moduleId,
        chosen: chosen,
        answer: Number(q.answer),
        correct: correct,
        explainTH: q.explainTH || '',
        explainEN: q.explainEN || '',
        reference: q.reference || ''
      };
    });

    const total = list.length || 1;
    const percent = Math.round((score / total) * 100);
    return {
      score: score,
      total: list.length,
      percent: percent,
      passPercent: threshold,
      passed: percent >= threshold,
      weakModules: Array.from(weakSet).sort((a, b) => a - b),
      domainBreakdown: domainStats,
      itemResults: itemResults
    };
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mountAdminEditor(container, opts) {
    if (!container) return;
    const cfgOpts = opts && typeof opts === 'object' ? opts : {};
    let state = {
      bank: deepClone(_cachedBank),
      filterSet: 'ALL',
      filterMod: 'ALL',
      search: '',
      editingId: null,
      statusMsg: ''
    };

    function render() {
      const qs = state.bank.questions || [];
      const preCount = qs.filter(q => q.set === 'pre').length;
      const postCount = qs.filter(q => q.set === 'post').length;
      const qTerm = state.search.trim().toLowerCase();
      const filtered = qs.filter(q => {
        if (state.filterSet !== 'ALL' && q.set !== state.filterSet) return false;
        if (state.filterMod !== 'ALL' && Number(q.moduleId) !== Number(state.filterMod)) return false;
        if (!qTerm) return true;
        return (`${q.id} ${q.qTH} ${q.qEN} ${q.competencyDomain} ${q.reference}`).toLowerCase().includes(qTerm);
      });

      container.innerHTML = `
        <div style="font-family:inherit;color:var(--text-main,#1f2b38);display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
            <div>
              <div style="font-size:11px;font-weight:700;letter-spacing:.05em;color:var(--accent-text,#247870);">
                INTERNATIONAL MEDICAL &amp; NURSING EXAM BANK • v${VERSION} (${qs.length} ข้อ • Pre ${preCount} / Post ${postCount})
              </div>
              <div style="font-size:12px;color:var(--text-muted,#64768a);margin-top:2px;">
                ครอบคลุม 20 บทเรียน (บทละ 2 ข้อ) • มาตรฐาน แพทย์/พยาบาล (Bloom Apply–Evaluate + Reference สากล)
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              <button type="button" data-act="reset40" class="neu-btn" style="padding:8px 14px;font-size:12px;font-weight:700;">โหลดมาตรฐานสากล 40 ข้อ</button>
              <button type="button" data-act="saveCloud" class="rjc2-pill-btn" style="padding:8px 16px;font-size:12px;font-weight:700;">บันทึกขึ้น Firestore (${qs.length} ข้อ)</button>
            </div>
          </div>

          ${state.statusMsg ? `<div class="neu-inset" style="padding:10px 14px;font-size:12px;font-weight:600;color:var(--accent-text,#247870);">${escapeHtml(state.statusMsg)}</div>` : ''}

          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <input data-act="search" value="${escapeHtml(state.search)}" placeholder="ค้นหาข้อสอบ / โดเมน / แหล่งอ้างอิง..." class="spatial-input" style="flex:1;min-width:200px;padding:8px 14px;border-radius:16px;font-size:12px;" />
            <select data-act="filterSet" class="spatial-input" style="padding:8px 12px;border-radius:16px;font-size:12px;font-weight:700;">
              <option value="ALL" ${state.filterSet === 'ALL' ? 'selected' : ''}>ทั้งหมด (${qs.length})</option>
              <option value="pre" ${state.filterSet === 'pre' ? 'selected' : ''}>Pre-test (${preCount})</option>
              <option value="post" ${state.filterSet === 'post' ? 'selected' : ''}>Post-test (${postCount})</option>
            </select>
            <select data-act="filterMod" class="spatial-input" style="padding:8px 12px;border-radius:16px;font-size:12px;font-weight:700;">
              <option value="ALL">ทุกบทเรียน (1–20)</option>
              ${Array.from({ length: 20 }, (_, i) => `<option value="${i + 1}" ${String(state.filterMod) === String(i + 1) ? 'selected' : ''}>บทที่ ${i + 1}</option>`).join('')}
            </select>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;max-height:560px;overflow-y:auto;padding-right:4px;">
            ${filtered.map(q => `
              <div class="spatial-soft" style="border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:8px;font-size:12px;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;">
                  <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                    <span style="font-family:monospace;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(36,120,112,0.12);color:var(--accent-text,#247870);">${escapeHtml(q.id)}</span>
                    <span style="font-family:monospace;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(3,105,161,0.12);color:var(--accent-prism,#0369a1);">${q.set === 'post' ? 'POST-TEST' : 'PRE-TEST'}</span>
                    <span style="font-family:monospace;font-weight:700;padding:2px 8px;border-radius:999px;background:rgba(180,83,9,0.12);color:var(--neu-amber,#b45309);">MOD ${String(q.moduleId).padStart(2, '0')}</span>
                    <span style="font-size:11px;color:var(--text-muted,#64768a);">${escapeHtml(q.bloomLevel)} • ${escapeHtml(q.competencyDomain)}</span>
                  </div>
                  <button type="button" data-edit="${escapeHtml(q.id)}" class="neu-btn" style="padding:5px 12px;font-size:11px;font-weight:700;">${state.editingId === q.id ? 'พับ' : 'แก้ไข'}</button>
                </div>
                ${state.editingId !== q.id ? `
                  <div style="font-weight:600;font-size:13px;line-height:1.5;">${escapeHtml(q.qTH)}</div>
                  <div style="font-size:11.5px;color:var(--text-muted,#64768a);line-height:1.45;">${escapeHtml(q.qEN)}</div>
                  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px;">
                    ${q.optionsTH.map((op, oi) => `
                      <div style="padding:6px 10px;border-radius:10px;border:1px solid ${Number(q.answer) === oi ? 'var(--neu-teal,#247870)' : 'transparent'};font-weight:${Number(q.answer) === oi ? '700' : '400'};color:${Number(q.answer) === oi ? 'var(--accent-text,#247870)' : 'var(--text-secondary,#47586b)'};">
                        ${Number(q.answer) === oi ? '✓ ' : (['ก.', 'ข.', 'ค.', 'ง.'][oi] + ' ')}${escapeHtml(op)}
                      </div>
                    `).join('')}
                  </div>
                  <div style="font-size:11px;color:var(--text-secondary,#47586b);padding:8px 10px;border-radius:12px;background:rgba(148,163,184,0.10);">
                    <b>เฉลยคลินิก:</b> ${escapeHtml(q.explainTH)}<br/>
                    <span style="opacity:.8;"><b>Ref:</b> ${escapeHtml(q.reference)}</span>
                  </div>
                ` : `
                  <div class="neu-inset" style="padding:12px;display:flex;flex-direction:column;gap:8px;">
                    <label style="font-weight:700;">โจทย์ (TH)</label>
                    <textarea data-field="qTH" data-qid="${escapeHtml(q.id)}" rows="2" class="spatial-input" style="padding:8px;border-radius:12px;font-size:12px;">${escapeHtml(q.qTH)}</textarea>
                    <label style="font-weight:700;">Question (EN)</label>
                    <textarea data-field="qEN" data-qid="${escapeHtml(q.id)}" rows="2" class="spatial-input" style="padding:8px;border-radius:12px;font-size:12px;">${escapeHtml(q.qEN)}</textarea>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                      ${[0, 1, 2, 3].map(oi => `
                        <input data-opt="optionsTH" data-oi="${oi}" data-qid="${escapeHtml(q.id)}" value="${escapeHtml(q.optionsTH[oi] || '')}" class="spatial-input" style="padding:7px 10px;border-radius:10px;font-size:12px;" placeholder="ตัวเลือกไทย ${oi + 1}" />
                      `).join('')}
                    </div>
                    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                      <label style="font-weight:700;">เฉลย:</label>
                      <select data-field="answer" data-qid="${escapeHtml(q.id)}" class="spatial-input" style="padding:6px 10px;border-radius:10px;font-size:12px;font-weight:700;">
                        ${[0, 1, 2, 3].map(oi => `<option value="${oi}" ${Number(q.answer) === oi ? 'selected' : ''}>ข้อ ${oi + 1} (${['ก/A', 'ข/B', 'ค/C', 'ง/D'][oi]})</option>`).join('')}
                      </select>
                      <label style="font-weight:700;">Ref:</label>
                      <input data-field="reference" data-qid="${escapeHtml(q.id)}" value="${escapeHtml(q.reference || '')}" class="spatial-input" style="flex:1;min-width:180px;padding:6px 10px;border-radius:10px;font-size:11.5px;" />
                    </div>
                    <label style="font-weight:700;">คำอธิบายเหตุผล (TH)</label>
                    <textarea data-field="explainTH" data-qid="${escapeHtml(q.id)}" rows="2" class="spatial-input" style="padding:8px;border-radius:12px;font-size:12px;">${escapeHtml(q.explainTH)}</textarea>
                  </div>
                `}
              </div>
            `).join('')}
          </div>
        </div>
      `;

      const searchEl = container.querySelector('[data-act="search"]');
      if (searchEl) searchEl.oninput = (e) => { state.search = e.target.value; render(); };
      const setEl = container.querySelector('[data-act="filterSet"]');
      if (setEl) setEl.onchange = (e) => { state.filterSet = e.target.value; render(); };
      const modEl = container.querySelector('[data-act="filterMod"]');
      if (modEl) modEl.onchange = (e) => { state.filterMod = e.target.value; render(); };

      const resetBtn = container.querySelector('[data-act="reset40"]');
      if (resetBtn) resetBtn.onclick = () => {
        state.bank = getDefaultBank();
        state.editingId = null;
        state.statusMsg = 'โหลดชุดข้อสอบมาตรฐานสากล แพทย์/พยาบาล ครบ 40 ข้อแล้ว — กดปุ่ม “บันทึกขึ้น Firestore” เพื่อใช้งานจริงค่ะ';
        render();
      };

      const saveBtn = container.querySelector('[data-act="saveCloud"]');
      if (saveBtn) saveBtn.onclick = async () => {
        state.statusMsg = 'กำลังบันทึกขึ้น Firestore...';
        render();
        try {
          const res = await saveToFirestore(cfgOpts.db, cfgOpts.fs, cfgOpts.appId, state.bank, cfgOpts.adminName);
          state.statusMsg = res.ok
            ? `✓ บันทึกคลังข้อสอบมาตรฐานสากลครบ ${res.data.totalCount} ข้อขึ้น Firestore เรียบร้อยแล้วค่ะ`
            : 'บันทึกในเครื่องแล้ว (ยังไม่ได้เชื่อมต่อ Firestore)';
        } catch (err) {
          state.statusMsg = 'บันทึกไม่สำเร็จ: ' + (err && err.message ? err.message : String(err));
        }
        render();
      };

      container.querySelectorAll('[data-edit]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-edit');
          state.editingId = state.editingId === id ? null : id;
          render();
        };
      });

      container.querySelectorAll('[data-field]').forEach(el => {
        el.onchange = (e) => {
          const qid = el.getAttribute('data-qid');
          const field = el.getAttribute('data-field');
          const val = field === 'answer' ? Number(e.target.value) : e.target.value;
          state.bank.questions = state.bank.questions.map(q => q.id === qid ? Object.assign({}, q, { [field]: val }) : q);
        };
      });

      container.querySelectorAll('[data-opt]').forEach(el => {
        el.onchange = (e) => {
          const qid = el.getAttribute('data-qid');
          const optKey = el.getAttribute('data-opt');
          const oi = Number(el.getAttribute('data-oi'));
          state.bank.questions = state.bank.questions.map(q => {
            if (q.id !== qid) return q;
            const next = q[optKey].slice();
            next[oi] = e.target.value;
            return Object.assign({}, q, { [optKey]: next });
          });
        };
      });
    }

    if (cfgOpts.db && cfgOpts.fs && typeof cfgOpts.fs.getDoc === 'function') {
      loadFromFirestore(cfgOpts.db, cfgOpts.fs, cfgOpts.appId).then(loaded => {
        state.bank = loaded;
        render();
      }).catch(() => render());
    }
    render();
  }

  const API = {
    VERSION: VERSION,
    DEFAULT_PASS_PERCENT: DEFAULT_PASS_PERCENT,
    DEFAULT_EXAM_BANK: deepClone(DEFAULT_EXAM_BANK),
    DEFAULT_QUESTIONS: deepClone(DEFAULT_EXAM_BANK),
    QUESTIONS: deepClone(DEFAULT_EXAM_BANK),
    DEFAULT_CONFIG: getDefaultBank(),
    normalizeQuestion: normalizeQuestion,
    normalizeBankConfig: normalizeBankConfig,
    getDefaultBank: getDefaultBank,
    getDefaultQuestions: getDefaultQuestions,
    getAllQuestions: getAllQuestions,
    getQuestions: getAllQuestions,
    getQuestionsForPhase: getQuestionsForPhase,
    getExamSet: getQuestionsForPhase,
    getExamQuestions: getQuestionsForPhase,
    loadFromFirestore: loadFromFirestore,
    saveToFirestore: saveToFirestore,
    gradeSubmission: gradeSubmission,
    mountAdminEditor: mountAdminEditor
  };

  global.RJCLOUD_EXAM_BANK = API;
  global.EXAM_BANK_40 = API.DEFAULT_EXAM_BANK;
})(typeof window !== 'undefined' ? window : globalThis);
