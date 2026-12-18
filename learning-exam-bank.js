/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy (learn.coerj.com)
 * File   : learning-exam-bank.js (v2027.317 • 3-Set 120-Question Bilingual KPI Bank)
 * Export : window.RJCLOUD_EXAM_BANK
 * Role   : Official 3-Set (40 questions/set = 120 total) Thai & English Clinical Exam Bank
 *          with automatic random Set 1–3 assignment on Pre-test and strict paired-set
 *          persistence so each learner takes the EXACT same set for Post-test (KPI Gain).
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.317-3sets-120q-bilingual-kpi';
  var LOCAL_SET_PREFIX = 'rjcloud_exam_set_v1_';

  // Compact schema per question:
  // [num, moduleId, answerIdx, qTH, optsTH, expTH, qEN, optsEN, expEN]

  var RAW_SET_1 = [
    [1, 1, 0,
      'ระดับของโรงพยาบาลใน Service plan ที่มีศักยภาพในการผ่าตัดนำอวัยวะออก (Procurement) คือระดับใด?',
      ['ระดับ A (ศูนย์ความเชี่ยวชาญระดับสูง)', 'ระดับ F (โรงพยาบาลส่งเสริมสุขภาพตำบล)', 'ระดับ M2', 'ระดับ S'],
      'โรงพยาบาลระดับ A จะเป็นจุดหลักที่มีความพร้อมด้านทีมผ่าตัดและเครื่องมือในการนำอวัยวะออก',
      'Which hospital level in the Service Plan has the capability to perform organ procurement surgery?',
      ['Level A (Advanced-level center of excellence)', 'Level F (Sub-district health promoting hospital)', 'Level M2', 'Level S'],
      'Level A hospitals serve as primary hubs equipped with surgical teams and instruments for organ procurement.'
    ],
    [2, 1, 1,
      'เป้าหมายหลักของ Service Plan สาขาการรับบริจาคและปลูกถ่ายอวัยวะคือข้อใด?',
      ['ลดค่าใช้จ่ายในการดูแลผู้ป่วยวิกฤต', 'เพิ่มจำนวนผู้บริจาคอวัยวะสมองตายและผู้ได้รับการปลูกถ่ายอวัยวะให้เพียงพอ', 'ลดภาระงานของบุคลากรทางการแพทย์ในห้อง ICU', 'สร้างศูนย์ปลูกถ่ายอวัยวะในทุกชุมชน'],
      'เป้าหมายหลักของ Service Plan คือการพัฒนาระบบเพื่อให้ผู้ป่วยเข้าถึงการรักษาได้มากขึ้น โดยเพิ่มยอดผู้บริจาคสมองตาย',
      'What is the primary goal of the Organ Donation and Transplantation Service Plan?',
      ['Reduce critical care expenses', 'Increase brain-dead organ donors and ensure adequate transplants for waiting patients', 'Reduce ICU staff workload', 'Build a transplant center in every community'],
      'The Service Plan aims to expand patient access to transplantation by increasing brain-dead organ donors.'
    ],
    [3, 1, 2,
      'ตัวชี้วัดความสำเร็จ (KPI) ที่สำคัญของกระทรวงสาธารณสุขในงานรับบริจาคอวัยวะคือข้อใด?',
      ['จำนวนผู้เสียชีวิตในตึกอุบัติเหตุ', 'งบประมาณที่ประหยัดได้ต่อปี', 'อัตราผู้บริจาคอวัยวะสมองตายต่อล้านประชากร (PMP)', 'ระยะเวลาเฉลี่ยในการรักษาผู้ป่วยสมองตาย'],
      'อัตราผู้บริจาคอวัยวะต่อล้านประชากร (Per Million Population - PMP) เป็นตัวชี้วัดมาตรฐานสากล',
      'Which key performance indicator (KPI) is used by the Ministry of Public Health for organ donation?',
      ['Number of trauma ward deaths', 'Annual budget saved', 'Deceased organ donor rate per million population (PMP)', 'Average length of treatment for brain-dead patients'],
      'Donors Per Million Population (PMP) is the international benchmark indicator for organ donation performance.'
    ],
    [4, 2, 3,
      'การจัดเก็บดวงตา (Eye procurement) ควรดำเนินการให้แล้วเสร็จอย่างช้าที่สุดภายในกี่ชั่วโมงหลังผู้ป่วยเสียชีวิต?',
      ['ภายใน 2 ชั่วโมง', 'ภายใน 24-48 ชั่วโมง', 'ภายใน 3 วัน', 'ภายใน 6-8 ชั่วโมง (หากมีการประคบเย็นอาจยืดได้)'],
      'เพื่อรักษาคุณภาพของกระจกตา ควรจัดเก็บภายใน 6-8 ชั่วโมงหลังเสียชีวิต หากประคบเย็นอาจยืดเวลาได้แต่ยิ่งเร็วยิ่งดี',
      'Eye procurement should ideally be completed within how many hours after death at the latest?',
      ['Within 2 hours', 'Within 24-48 hours', 'Within 3 days', 'Within 6-8 hours (slightly longer with cold compresses)'],
      'To preserve corneal endothelial quality, recovery should be completed within 6-8 hours post-mortem.'
    ],
    [5, 2, 0,
      'โรคใดเป็น "ข้อห้ามเด็ดขาด" (Absolute Contraindication) ในการรับบริจาคดวงตา?',
      ['โรคพิษสุนัขบ้า (Rabies)', 'โรคความดันโลหิตสูง', 'โรคเบาหวาน', 'โรคต้อกระจกตาเสื่อมตามวัย'],
      'โรคพิษสุนัขบ้าและโรคติดเชื้อรุนแรงทางระบบประสาทเป็นข้อห้ามเด็ดขาดเนื่องจากสามารถติดต่อสู่ผู้รับได้',
      'Which condition is an absolute contraindication for eye donation?',
      ['Rabies', 'Hypertension', 'Diabetes mellitus', 'Age-related cataract'],
      'Rabies and severe central nervous system infections are absolute contraindications due to transmission risk.'
    ],
    [6, 5, 2,
      'องค์กรใดทำหน้าที่เป็นศูนย์กลางของชาติในการจัดสรรอวัยวะในประเทศไทย?',
      ['กรมการแพทย์', 'แพทยสภา', 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', 'สมาคมปลูกถ่ายอวัยวะแห่งประเทศไทย'],
      'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย เป็นองค์กรกลางที่ทำหน้าที่บริหารจัดการและจัดสรรอวัยวะอย่างโปร่งใส',
      'Which organization serves as Thailand’s national center for organ allocation?',
      ['Department of Medical Services', 'Medical Council of Thailand', 'Thai Red Cross Organ Donation Center', 'Thai Transplantation Society'],
      'The Thai Red Cross Organ Donation Center transparently coordinates and allocates donated organs nationwide.'
    ],
    [7, 3, 1,
      'การซื้อขายอวัยวะในประเทศไทยมีความผิดตามข้อกำหนดใด?',
      ['ไม่ผิดกฎหมายหากผู้ขายยินยอม', 'ผิดหลักจริยธรรมทางการแพทย์และกฎหมาย ข้อบังคับแพทยสภาว่าด้วยการค้ามนุษย์', 'มีความผิดเฉพาะทางวินัยสงฆ์เท่านั้น', 'เป็นสิ่งที่สามารถทำได้อย่างเสรีผ่านนายหน้า'],
      'การซื้อขายอวัยวะในประเทศไทยเป็นสิ่งผิดกฎหมายอย่างร้ายแรงและขัดต่อหลักจริยธรรมวิชาชีพ',
      'Under what rules is organ commercialization prohibited in Thailand?',
      ['Not illegal if the seller consents', 'Violates medical ethics, national anti-trafficking law, and Medical Council regulations', 'Only a religious disciplinary offense', 'Permitted freely through brokers'],
      'Organ buying and selling is strictly illegal and a severe violation of medical ethics in Thailand.'
    ],
    [8, 3, 0,
      'หลักจริยธรรมที่สำคัญที่สุดในการเจรจาขอรับบริจาคอวัยวะจากครอบครัวคือข้อใด?',
      ['การเคารพสิทธิในการตัดสินใจของครอบครัว (Autonomy) โดยปราศจากการบีบบังคับ', 'การให้ผลตอบแทนเป็นตัวเงินแก่ญาติเพื่อเป็นแรงจูงใจ', 'การปกปิดข้อมูลบางส่วนเพื่อไม่ให้ญาติสะเทือนใจ', 'การใช้กฎหมายบังคับผู้ป่วยสมองตายทุกราย'],
      'ต้องให้ข้อมูลอย่างรอบด้านและปล่อยให้ครอบครัวเป็นผู้ตัดสินใจอย่างอิสระโดยไม่ผูกมัด',
      'What is the most important ethical principle during family organ donation discussions?',
      ['Respecting family autonomy without any coercion', 'Offering financial compensation as an incentive', 'Withholding facts to spare family feelings', 'Legally mandating donation for every brain-dead patient'],
      'Families must receive full, honest information and decide freely without pressure or obligation.'
    ],
    [9, 4, 3,
      'ประโยชน์สูงสุดของการปลูกถ่ายไตเมื่อเทียบกับการฟอกเลือด (Dialysis) คืออะไร?',
      ['ผู้ป่วยไม่ต้องทานยากดภูมิคุ้มกันอีกเลย', 'แพทย์ทำงานง่ายขึ้นโดยไม่ต้องตรวจติดตามผล', 'สามารถรับประทานอาหารได้ทุกชนิดโดยไม่มีข้อจำกัด', 'ผู้ป่วยมีคุณภาพชีวิตที่ดีขึ้น อัตราการรอดชีวิตสูง และลดภาระค่าใช้จ่ายระยะยาว'],
      'การปลูกถ่ายไตเป็นวิธีการบำบัดทดแทนไตที่ดีที่สุด ช่วยยืดอายุขัย ทำให้ผู้ป่วยกลับไปใช้ชีวิตใกล้เคียงปกติ',
      'What is the greatest benefit of kidney transplantation compared with lifelong dialysis?',
      ['Patients never need immunosuppressants', 'Doctors no longer need follow-up visits', 'Patients can eat any food without restriction', 'Better quality of life, higher survival rate, and lower long-term healthcare cost'],
      'Kidney transplantation is the optimal renal replacement therapy, improving survival and returning patients to near-normal life.'
    ],
    [10, 8, 1,
      'ข้อใดคือบทบาทสำคัญของพยาบาลผู้ประสานงาน (Transplant Coordinator)?',
      ['เป็นผู้ผ่าตัดนำอวัยวะออกด้วยตนเอง', 'เป็นศูนย์กลางในการประสานงานระหว่างทีมแพทย์ ญาติผู้บริจาค และสภากาชาดไทย', 'เป็นผู้ประเมินวินิจฉัยภาวะสมองตายแทนแพทย์', 'เป็นผู้อนุมัติงบประมาณการผ่าตัด'],
      'พยาบาลประสานงานทำหน้าที่เสมือนโซ่ข้อกลาง ที่เชื่อมโยงทุกฝ่ายตั้งแต่การดูแลผู้บริจาคไปจนถึงการจัดเก็บอวัยวะ',
      'What is the core role of a Transplant Coordinator nurse?',
      ['Perform organ retrieval surgery personally', 'Serve as the central link coordinating medical teams, donor families, and the Thai Red Cross', 'Certify brain death in place of physicians', 'Approve surgical hospital budgets'],
      'Transplant Coordinators bridge every stakeholder from donor care and family support to organ procurement.'
    ],
    [11, 11, 2,
      'ในกระบวนการแจ้งข่าวร้าย (Breaking Bad News) สมาชิกในทีมที่เหมาะสมที่สุดในการแจ้งข่าวคือใคร?',
      ['เจ้าหน้าที่เวชระเบียน', 'พยาบาลจบใหม่ที่เข้าเวร', 'แพทย์เจ้าของไข้ผู้ทำการรักษาผู้ป่วย', 'อาสาสมัครสภากาชาดไทย'],
      'แพทย์เจ้าของไข้เป็นผู้ที่มีความน่าเชื่อถือและรู้ข้อมูลทางคลินิกดีที่สุด',
      'Who is the most appropriate team member to deliver bad news (Breaking Bad News) to the family?',
      ['Medical records clerk', 'Newly graduated on-duty nurse', 'The attending physician caring for the patient', 'Thai Red Cross volunteer'],
      'The attending physician holds clinical authority and knows the patient’s medical details best.'
    ],
    [12, 5, 0,
      'หลักเกณฑ์การจัดสรรอวัยวะของสภากาชาดไทยยึดถือหลักการใดเป็นสำคัญ?',
      ['จัดสรรตามความยุติธรรม ระยะเวลารอคอย และความเข้ากันได้ของเนื้อเยื่อ (HLA matching)', 'จัดสรรให้ผู้ที่มีฐานะทางการเงินดีที่สุดก่อน', 'จัดสรรให้ผู้ป่วยในโรงพยาบาลเอกชนก่อนเสมอ', 'ผู้บริจาคสามารถระบุชื่อผู้รับได้อย่างอิสระทุกกรณี'],
      'ระบบจัดสรรอวัยวะใช้ระบบคอมพิวเตอร์ประมวลผลความเข้ากันได้ เพื่อความโปร่งใสและยุติธรรมที่สุด',
      'What principle governs organ allocation by the Thai Red Cross?',
      ['Fairness, waiting time, and tissue compatibility (HLA matching)', 'Financial wealth of the recipient', 'Priority for private hospital patients', 'Free nomination of any recipient by the donor'],
      'A computerized matching system allocates organs transparently based on compatibility and fairness.'
    ],
    [13, 9, 3,
      'เมื่อพบผู้ป่วยที่มีโอกาสสมองตาย (Potential Donor) ทีมผู้ดูแลควรดำเนินการอย่างไรเป็นอันดับแรก?',
      ['หยุดการรักษาและถอดเครื่องช่วยหายใจทันที', 'รีบโทรศัพท์ไปขออวัยวะจากญาติทันที', 'แจ้งห้องดับจิตให้เตรียมพื้นที่', 'ประเมินอาการทางคลินิกอย่างต่อเนื่องและรักษาสัญญาณชีพให้อวัยวะมีเลือดไปเลี้ยงเพียงพอ'],
      'ต้องรักษาคุณภาพอวัยวะโดยควบคุมความดันโลหิตและการหายใจ จนกว่าจะมีการวินิจฉัยสมองตายและญาติยินยอม',
      'What should the care team do first upon identifying a potential brain-dead donor?',
      ['Stop treatment and disconnect the ventilator immediately', 'Call the family immediately to request organs', 'Notify the morgue to prepare space', 'Continuously assess clinical status and maintain vital signs for adequate organ perfusion'],
      'Maintaining blood pressure and oxygenation protects organ quality until brain death is confirmed and family consent is obtained.'
    ],
    [14, 5, 2,
      'การประสานงานแจ้งศูนย์รับบริจาคอวัยวะ สภากาชาดไทย ควรเริ่มต้นเมื่อใด?',
      ['เมื่อผู้ป่วยเข้ามารับการรักษาในวันแรก', 'หลังจากผ่าตัดนำอวัยวะออกเสร็จสิ้นแล้ว', 'เมื่อสงสัยว่าผู้ป่วยมีภาวะสมองตายและเข้าสู่กระบวนการเตรียมทดสอบ', 'เมื่อผู้ป่วยหัวใจหยุดเต้นไปแล้ว 2 วัน'],
      'ควรแจ้งสภากาชาดแต่เนิ่นๆ (Early trigger) เพื่อเตรียมทีมและหาผู้รับที่เหมาะสมรอไว้',
      'When should notification to the Thai Red Cross Organ Donation Center begin?',
      ['On the patient’s first day of admission', 'After organ procurement surgery finishes', 'When brain death is suspected and testing preparation begins (Early Trigger)', 'Two days after cardiac arrest'],
      'Early trigger notification gives teams time to evaluate the donor and match suitable recipients.'
    ],
    [15, 16, 3,
      'ก่อนการปลูกถ่ายไต การตรวจ Tissue Typing (ตรวจความเข้ากันได้ของเนื้อเยื่อ) มีความสำคัญอย่างไร?',
      ['เพื่อกำหนดราคาค่าผ่าตัด', 'เพื่อตรวจสอบว่าผู้บริจาคมีโรคติดต่อทางพันธุกรรมหรือไม่', 'เพื่อดูว่าไตมีขนาดพอดีกับช่องท้องหรือไม่', 'เพื่อลดโอกาสที่ร่างกายของผู้รับจะสร้างภูมิคุ้มกันมาต่อต้านและปฏิเสธไตใหม่'],
      'การตรวจ HLA และ Crossmatch สำคัญมากในการหลีกเลี่ยงภาวะปฏิเสธอวัยวะอย่างรุนแรงหลังผ่าตัด',
      'Why is Tissue Typing (HLA matching) crucial before kidney transplantation?',
      ['To determine surgical fees', 'To check for genetic diseases in the donor', 'To check if the kidney fits the abdomen', 'To minimize the risk of the recipient’s immune system rejecting the new kidney'],
      'HLA typing and crossmatching prevent severe acute organ rejection after transplantation.'
    ],
    [16, 6, 2,
      'ภาวะแทรกซ้อนสำคัญที่ผู้ป่วยต้องเฝ้าระวังอย่างใกล้ชิดในระยะแรกหลังการปลูกถ่ายไตคือข้อใด?',
      ['ภาวะผมร่วงอย่างรุนแรง', 'ภาวะกระดูกพรุนทันทีหลังผ่าตัด', 'ภาวะติดเชื้อ (Infection) และภาวะการปฏิเสธอวัยวะ (Rejection)', 'ภาวะสายตาสั้นเฉียบพลัน'],
      'ผู้ป่วยต้องได้รับยากดภูมิคุ้มกันขนาดสูงในระยะแรก ทำให้เสี่ยงต่อการติดเชื้อและการปฏิเสธไตใหม่',
      'Which major complications require close monitoring in the early post-kidney transplant period?',
      ['Severe hair loss', 'Immediate post-op osteoporosis', 'Infection and organ rejection', 'Acute nearsightedness'],
      'High early immunosuppression creates twin risks of opportunistic infection and graft rejection.'
    ],
    [17, 7, 0,
      'วัตถุประสงค์หลักของการจัดกิจกรรมส่งเสริมการบริจาคอวัยวะคืออะไร?',
      ['เพื่อสร้างความตระหนักรู้และปรับเปลี่ยนทัศนคติของประชาชนให้เห็นถึงความสำคัญของการให้ชีวิตใหม่', 'เพื่อหารายได้เข้าโรงพยาบาล', 'เพื่อขายสินค้าของที่ระลึกของสภากาชาด', 'เพื่อโฆษณาชื่อเสียงของแพทย์ผู้ผ่าตัด'],
      'การประชาสัมพันธ์ช่วยลบล้างความเชื่อที่ผิดและสร้างทัศนคติเชิงบวกต่อการบริจาคอวัยวะ',
      'What is the main objective of organ donation public awareness campaigns?',
      ['Build public awareness and foster positive attitudes toward giving the gift of new life', 'Generate hospital revenue', 'Sell Red Cross souvenirs', 'Advertise individual surgeons'],
      'Public advocacy dispels myths and cultivates positive community attitudes toward donation.'
    ],
    [18, 7, 1,
      'ใครเป็นผู้ที่สามารถ "แสดงความจำนง" บริจาคอวัยวะล่วงหน้าผ่านสภากาชาดไทยได้?',
      ['ต้องเป็นผู้ที่สุขภาพแข็งแรงสมบูรณ์และไม่มีโรคประจำตัวใดๆ เท่านั้น', 'บุคคลทั่วไปทุกเพศทุกวัย (หากมีอวัยวะที่ใช้ได้แพทย์จะพิจารณาอีกครั้งเมื่อเสียชีวิต)', 'เฉพาะข้าราชการกระทรวงสาธารณสุข', 'เฉพาะผู้ที่มีอายุเกิน 60 ปีขึ้นไป'],
      'ทุกคนสามารถแสดงความจำนงไว้ก่อนได้ เพื่อเป็นพินัยกรรมทางใจแจ้งให้ญาติทราบ',
      'Who is eligible to register advance intent to donate organs with the Thai Red Cross?',
      ['Only completely healthy people without any chronic illness', 'Anyone of any gender or age (organ suitability is evaluated medically upon death)', 'Only Ministry of Public Health civil servants', 'Only individuals over 60 years old'],
      'Anyone can register their wishes in advance to guide their family; medical suitability is assessed at death.'
    ],
    [19, 13, 2,
      'บทบาทพยาบาลไอซียูในการดูแลผู้ป่วยสมองตาย (Donor Management) คือข้อใด?',
      ['ปิดเครื่องช่วยหายใจทันทีเมื่อผู้ป่วยไม่รู้สึกตัว', 'งดการทำความสะอาดร่างกายผู้ป่วยเพื่อเตรียมส่งห้องดับจิต', 'ดูแลให้สารน้ำ ปรับยา และรักษาสัญญาณชีพให้อวัยวะต่างๆ มีเลือดไปเลี้ยงเพียงพอ', 'งดให้ยาทุกชนิดเพื่อให้อวัยวะปลอดสารเคมี'],
      'พยาบาลต้องคงสภาพร่างกายผู้บริจาคให้อวัยวะมีเลือดและออกซิเจนไปหล่อเลี้ยงให้ดีที่สุดจนถึงเวลาผ่าตัด',
      'What is the ICU nurse’s role in brain-dead donor management?',
      ['Turn off the ventilator as soon as the patient is unresponsive', 'Stop hygiene care to prepare for the morgue', 'Administer fluids, titrate medications, and maintain vital signs for optimal organ perfusion', 'Withhold all medications so organs stay chemical-free'],
      'ICU nurses optimize hemodynamics and oxygenation to keep donor organs viable until retrieval.'
    ],
    [20, 11, 3,
      'สิ่งที่พยาบาลประสานงานต้องคำนึงถึงเสมอในการเจรจาขอบริจาคอวัยวะคืออะไร?',
      ['ต้องทำให้ญาติเซ็นเอกสารให้ได้ภายใน 10 นาที', 'การใช้คำพูดเชิงบังคับเพื่อให้ผู้รอรับอวัยวะได้อวัยวะเร็วที่สุด', 'การอธิบายกระบวนการผ่าตัดอย่างละเอียดและน่ากลัวเพื่อให้ญาติเข้าใจความยากลำบาก', 'การดูแลจิตใจของครอบครัวที่สูญเสียต้องมาเป็นอันดับแรก (Family Care first)'],
      'หากพยาบาลดูแลประคับประคองจิตใจญาติได้ดี ครอบครัวจะรู้สึกไว้วางใจและพิจารณาบริจาคอวัยวะด้วยตนเอง',
      'What must a Transplant Coordinator prioritize during family donation conversations?',
      ['Get family signatures within 10 minutes', 'Use pressuring language to obtain organs faster', 'Describe graphic surgical details to show difficulty', 'Emotional care and support for the grieving family come first (Family Care First)'],
      'Compassionate family care builds trust and allows relatives to consider donation freely.'
    ],
    [21, 12, 2,
      'สัญญาณทางคลินิกใดที่เป็นข้อบ่งชี้สำคัญว่าผู้ป่วยอาจเข้าสู่ภาวะสมองตาย?',
      ['ผู้ป่วยยังสามารถลืมตาตามเสียงเรียกได้', 'ผู้ป่วยมีอาการกระตุกของแขนขาทุกครั้งที่สัมผัส', 'ผู้ป่วยมีคะแนน GCS = 3, หายใจเองไม่ได้ และไม่มีรีเฟล็กซ์ก้านสมอง', 'ผู้ป่วยหายใจหอบลึกและรวดเร็ว'],
      'เกณฑ์เบื้องต้นของการสงสัยภาวะสมองตายคือ ไม่รู้สึกตัวอย่างสมบูรณ์ (GCS 3) และไม่มีการหายใจเอง',
      'Which clinical finding strongly indicates possible brain death?',
      ['Patient opens eyes to verbal command', 'Limb jerking with every touch', 'GCS = 3, no spontaneous breathing, and absent brainstem reflexes', 'Deep, rapid spontaneous breathing'],
      'Core indicators of suspected brain death are deep coma (GCS 3), apnea, and absent brainstem reflexes.'
    ],
    [22, 9, 3,
      'อวัยวะหลักใดบ้างที่สามารถรับบริจาคได้จากผู้เสียชีวิตจากภาวะสมองตาย?',
      ['เส้นผม เล็บ และกระดูกอ่อน', 'สมองและไขสันหลัง', 'ต่อมไทรอยด์และต่อมน้ำเหลือง', 'หัวใจ ปอด ตับ ไต ตับอ่อน และลำไส้เล็ก'],
      'อวัยวะสำคัญที่สามารถปลูกถ่ายได้เพื่อช่วยชีวิต (Solid Organs) ได้แก่ หัวใจ ปอด ตับ ไต ตับอ่อน และลำไส้เล็ก',
      'Which major solid organs can be donated from a brain-dead donor?',
      ['Hair, nails, and cartilage', 'Brain and spinal cord', 'Thyroid and lymph nodes', 'Heart, lungs, liver, kidneys, pancreas, and small intestine'],
      'Life-saving solid organs include the heart, lungs, liver, kidneys, pancreas, and small intestine.'
    ],
    [23, 9, 1,
      'การประเมินเบื้องต้นเพื่อดูการทำงานของไตในผู้บริจาค (Kidney Function) พิจารณาจากค่าใด?',
      ['Troponin และ CK-MB', 'BUN, Creatinine และปริมาณปัสสาวะต่อชั่วโมง', 'AST, ALT', 'Amylase และ Lipase'],
      'การทำงานของไตประเมินจากการขจัดของเสีย (BUN, Cr) และการผลิตปัสสาวะอย่างเหมาะสม',
      'Which parameters are used to assess donor kidney function initially?',
      ['Troponin and CK-MB', 'BUN, Creatinine, and hourly urine output', 'AST and ALT', 'Amylase and Lipase'],
      'Donor renal function is evaluated via waste clearance markers (BUN, Cr) and adequate urine output.'
    ],
    [24, 10, 0,
      'สารละลายสำหรับเก็บรักษาอวัยวะ (Preservation Solution) ทำหน้าที่สำคัญอะไร?',
      ['ลดกระบวนการเมตาบอลิซึม ชะลอความเสื่อมของเซลล์ระหว่างที่ขาดเลือด', 'ทำให้เซลล์ตายอย่างรวดเร็วเพื่อให้ผ่าตัดง่าย', 'เปลี่ยนหมู่เลือดของอวัยวะให้เข้ากับทุกคนได้', 'ทำให้เนื้อเยื่อเปลี่ยนเป็นสีชมพูเพื่อความสวยงาม'],
      'สารละลายเย็นจัด (Cold flush) จะเข้าไปแทนที่เลือดและลดการเผาผลาญพลังงานของเซลล์',
      'What is the primary function of an organ preservation solution?',
      ['Reduce cellular metabolism and slow ischemic injury during storage', 'Accelerate cell death for easier surgery', 'Change the organ’s blood type to universal', 'Turn tissues pink for appearance'],
      'Cold preservation solutions flush out blood and markedly reduce cellular metabolic demand.'
    ],
    [25, 10, 2,
      'การบรรจุไตเพื่อขนส่ง (Kidney Packaging) ต้องรักษาอุณหภูมิให้อยู่ในช่วงใด?',
      ['แช่แข็งในน้ำแข็งแห้ง (-20 องศาเซลเซียส)', 'อุณหภูมิห้อง (25 องศาเซลเซียส)', '2-4 องศาเซลเซียส (แช่ในน้ำแข็งเกล็ดที่กำลังละลาย)', 'แช่ในน้ำอุ่น (37 องศาเซลเซียส)'],
      'อวัยวะต้องถูกเก็บในความเย็นระดับ 2-4°C (Cold Ischemia) ห้ามแช่แข็งเด็ดขาด',
      'What temperature range must be maintained when packaging a kidney for transport?',
      ['Frozen in dry ice (-20°C)', 'Room temperature (25°C)', '2-4°C (in melting crushed ice)', 'Warm water bath (37°C)'],
      'Organs must be maintained at 2-4°C using melting ice; freezing is strictly prohibited.'
    ],
    [26, 14, 2,
      'การขนส่งอวัยวะใดที่ต้องแข่งขันกับเวลามากที่สุด (Ischemic time สั้นที่สุด)?',
      ['ไต (Kidney)', 'ตับ (Liver)', 'หัวใจ (Heart)', 'ดวงตา (Cornea)'],
      'หัวใจและปอดมีระยะเวลาขาดเลือดที่สั้นมากที่สุด โดยทั่วไปไม่ควรเกิน 4-6 ชั่วโมง',
      'Which organ has the shortest tolerable cold ischemic time during transport?',
      ['Kidney', 'Liver', 'Heart', 'Cornea'],
      'The heart (and lungs) have the shortest ischemic window, typically limited to 4-6 hours.'
    ],
    [27, 11, 1,
      'หลักการ Decoupling ในกระบวนการ Family Approach คืออะไร?',
      ['การแยกส่วนอวัยวะผู้ป่วยออกจากกัน', 'การแยกเวลาแจ้งข่าวร้ายเรื่องสมองตาย ออกจากการเจรจาขอรับบริจาคอวัยวะ', 'การแยกญาติออกจากผู้ป่วยให้เร็วที่สุด', 'การแยกระบบการรักษาของแพทย์และพยาบาล'],
      'Decoupling คือการให้เวลาญาติยอมรับความจริงว่าผู้ป่วยเสียชีวิตแล้ว ก่อนที่จะเสนอทางเลือกบริจาคอวัยวะ',
      'What does the principle of "Decoupling" mean in Family Approach?',
      ['Separating donor organs surgically', 'Separating brain-death notification from the organ donation discussion', 'Separating relatives from the bedside rapidly', 'Separating physician and nursing care systems'],
      'Decoupling gives families time to comprehend and accept death before organ donation is introduced.'
    ],
    [28, 11, 3,
      'หากครอบครัวปฏิเสธการบริจาคอวัยวะอย่างเด็ดขาด พยาบาลผู้ประสานงานควรมีท่าทีอย่างไร?',
      ['ขู่ว่าจะไม่ทำการรักษาผู้ป่วยต่อ', 'พยายามตื้อและพูดซ้ำๆ จนกว่าญาติจะใจอ่อน', 'ตำหนิญาติว่าไม่มีความเสียสละ', 'เคารพการตัดสินใจของญาติ และให้การดูแลผู้ป่วยในระยะท้ายอย่างสมศักดิ์ศรี'],
      'พยาบาลต้องมีใจเป็นกลาง เคารพในสิทธิส่วนบุคคล และดูแลแบบ Palliative Care ต่อไป',
      'How should a Transplant Coordinator respond if the family firmly declines organ donation?',
      ['Threaten to stop medical care', 'Keep insisting repeatedly until they agree', 'Blame the family for lacking generosity', 'Respect their decision unconditionally and provide dignified end-of-life care'],
      'Coordinators remain neutral, honor family autonomy, and continue respectful end-of-life support.'
    ],
    [29, 11, 0,
      'เทคนิคที่ช่วยให้การสนทนาขอบริจาคอวัยวะประสบความสำเร็จมากขึ้นคือข้อใด?',
      ['การจัดเตรียมห้องพูดคุยที่เป็นสัดส่วน เงียบสงบ และมีสมาชิกครอบครัวสำคัญอยู่พร้อม', 'แจ้งผ่านทางโทรศัพท์เพื่อให้จบเร็วๆ', 'การพูดคุยที่หน้าเตียงผู้ป่วยท่ามกลางผู้คนพลุกพล่าน', 'การใช้ศัพท์ทางการแพทย์ให้มากที่สุดเพื่อให้ดูน่าเชื่อถือ'],
      'สถานที่ที่เหมาะสมและบรรยากาศที่สงบช่วยให้ญาติมีสมาธิและรับข้อมูลได้อย่างเต็มที่',
      'Which technique best supports a compassionate and effective family donation conversation?',
      ['Preparing a quiet, private room with key family decision-makers present', 'Delivering the request quickly by phone', 'Discussing at a crowded bedside', 'Using heavy medical jargon to sound authoritative'],
      'A quiet, private setting with key relatives present fosters focus, trust, and emotional safety.'
    ],
    [30, 3, 1,
      'แพทย์ผู้มีสิทธิ์วินิจฉัยและลงนามในใบรับรองภาวะสมองตาย ต้องมีคุณสมบัติตามกฎหมายอย่างไร?',
      ['ต้องเป็นแพทย์เฉพาะทางระบบประสาทเท่านั้น', 'ต้องประกอบด้วยแพทย์อย่างน้อย 2 ท่าน ที่ไม่ใช่แพทย์ในทีมผ่าตัดปลูกถ่ายอวัยวะ', 'ต้องเป็นแพทย์ผู้ทำการผ่าตัดนำอวัยวะออก', 'แพทย์เวชปฏิบัติทั่วไปเพียง 1 ท่านก็สามารถลงนามได้'],
      'กฎหมายระบุให้องค์คณะแพทย์ผู้ทดสอบสมองตายต้องไม่เกี่ยวข้องกับทีมที่จะนำอวัยวะไปใช้',
      'What are the legal qualifications of physicians certifying brain death?',
      ['Must be neurologists only', 'At least 2 independent physicians who are NOT part of the transplant surgical team', 'Must be the organ procurement surgeon', 'A single general practitioner is sufficient'],
      'Regulations mandate independent physicians completely separate from the transplant team to prevent conflict of interest.'
    ],
    [31, 12, 1,
      'การทำ Apnea Test เป็นขั้นตอนสำคัญเพื่อพิสูจน์สิ่งใด?',
      ['เพื่อดูว่าหัวใจยังเต้นอยู่หรือไม่', 'เพื่อพิสูจน์ว่าศูนย์ควบคุมการหายใจที่ก้านสมองสูญเสียการทำงานอย่างถาวร', 'เพื่อกระตุ้นให้ผู้ป่วยฟื้นคืนสติ', 'เพื่อดูการทำงานของปอดก่อนบริจาค'],
      'เป็นการทดสอบว่าเมื่อระดับคาร์บอนไดออกไซด์ในเลือดสูงขึ้น ก้านสมองยังสั่งการให้หายใจเองได้หรือไม่',
      'What is the purpose of performing an Apnea Test?',
      ['Check whether the heart is still beating', 'Prove permanent loss of brainstem respiratory center drive', 'Stimulate the patient to wake up', 'Evaluate lung suitability before donation'],
      'The apnea test verifies whether rising arterial CO2 fails to trigger spontaneous breathing from the brainstem.'
    ],
    [32, 12, 1,
      'เงื่อนไขใดต่อไปนี้ต้องได้รับการ "แก้ไข" ก่อนที่จะเริ่มทำการทดสอบสมองตาย?',
      ['ระดับน้ำตาลในเลือดสูง', 'ภาวะอุณหภูมิกายต่ำรุนแรง (Hypothermia) ช็อก หรือได้รับยากดประสาท', 'อาการไข้สูง', 'ผู้ป่วยไม่มีญาติมาติดต่อ'],
      'การทดสอบสมองตายจะแม่นยำก็ต่อเมื่อผู้ป่วยไม่มีปัจจัยรบกวนที่ทำให้ก้านสมองถูกกดทับชั่วคราว',
      'Which confounding condition MUST be corrected before initiating brain death testing?',
      ['Mildly elevated blood glucose', 'Severe hypothermia, shock, or residual sedative/CNS depressant drugs', 'High fever', 'Absence of visiting relatives'],
      'Confounders like hypothermia, shock, and sedatives reversibly suppress brainstem function and must be excluded first.'
    ],
    [33, 13, 2,
      'เป้าหมายหลักของการดูแลรักษาร่างกายผู้บริจาค (Donor Management) หลังวินิจฉัยสมองตายคือข้อใด?',
      ['เพื่อรอปาฏิหาริย์ให้ผู้ป่วยฟื้น', 'เพื่อยืดเวลาให้ญาติที่อยู่ต่างจังหวัดเดินทางมาดูใจ', 'รักษาระดับการไหลเวียนเลือดและปริมาณออกซิเจนให้เพียงพอต่ออวัยวะที่รอจัดเก็บ', 'เพื่อให้ยาปฏิชีวนะทำลายเชื้อโรคทุกชนิด'],
      'ต้องรักษาเสถียรภาพของสัญญาณชีพ (Hemodynamic stability) เพื่อให้อวัยวะไม่เน่าเสีย',
      'What is the main goal of Donor Management after brain death is confirmed?',
      ['Wait for a miracle recovery', 'Delay time indefinitely for distant relatives', 'Maintain adequate blood perfusion and oxygenation to preserve transplantable organs', 'Sterilize the body with broad antibiotics'],
      'Hemodynamic stability and tissue oxygenation preserve organ viability until surgical recovery.'
    ],
    [34, 13, 1,
      'ภาวะแทรกซ้อนทางต่อมไร้ท่อที่พบได้บ่อยที่สุดเมื่อผู้ป่วยเกิดภาวะสมองตายคือข้อใด?',
      ['ต่อมไทรอยด์เป็นพิษรุนแรง', 'โรคเบาจืด (Diabetes Insipidus) ทำให้ปัสสาวะออกมากผิดปกติ', 'เบาหวานชนิดที่ 1', 'ภาวะแคลเซียมในเลือดสูงเกิน'],
      'เมื่อก้านสมองตาย ร่างกายจะไม่หลั่งฮอร์โมน ADH ทำให้ไตไม่ดูดกลับน้ำ เกิดปัสสาวะออกปริมาณมหาศาล',
      'What is the most common endocrine complication following brain death?',
      ['Thyroid storm', 'Central Diabetes Insipidus causing massive polyuria', 'Type 1 diabetes mellitus', 'Severe hypercalcemia'],
      'Loss of hypothalamic ADH secretion causes Diabetes Insipidus with profuse dilute urine output.'
    ],
    [35, 13, 2,
      'เป้าหมายการควบคุมความดันโลหิต (MAP) ในผู้บริจาคสมองตายควรให้อยู่ในระดับใด?',
      ['MAP มากกว่า 100 mmHg', 'MAP น้อยกว่า 50 mmHg', 'MAP ระหว่าง 65 - 90 mmHg', 'รักษาระดับความดันตัวบนที่ 180 mmHg ตลอดเวลา'],
      'เป้าหมายมาตรฐาน ควรรักษา MAP ให้ >= 65 mmHg เพื่อรับประกันว่ามีเลือดไปเลี้ยงอวัยวะเพียงพอ',
      'What is the recommended Mean Arterial Pressure (MAP) target in a brain-dead donor?',
      ['MAP > 100 mmHg', 'MAP < 50 mmHg', 'MAP between 65 and 90 mmHg', 'Maintain systolic BP at 180 mmHg continuously'],
      'Standard Donor Management Goals maintain MAP ≥ 65 mmHg (65-90 mmHg) for adequate organ perfusion.'
    ],
    [36, 14, 1,
      'บทบาทสำคัญของพยาบาลห้องผ่าตัดในกระบวนการผ่าตัดนำอวัยวะออก (Organ Procurement) คือข้อใด?',
      ['เป็นผู้วินิจฉัยสมองตายซ้ำในห้องผ่าตัด', 'จัดการเตรียมสารละลายเย็น (Preservation Solution) และน้ำแข็งสเตอไรล์', 'เจรจาเรื่องค่าใช้จ่ายในการผ่าตัดกับสภากาชาด', 'ทำหน้าที่แจ้งญาติให้มารับศพ'],
      'พยาบาลมีบทบาทสำคัญในการเตรียมเครื่องมือ น้ำแข็งปราศจากเชื้อ และสารละลายเย็นให้พร้อม',
      'What is a key responsibility of operating room nurses during organ procurement?',
      ['Re-certify brain death in the OR', 'Prepare chilled preservation solutions and sterile slush ice', 'Negotiate surgical fees with the Red Cross', 'Notify relatives to pick up the body'],
      'OR nurses ensure sterile instruments, cold preservation solutions, and sterile ice are staged accurately.'
    ],
    [37, 14, 2,
      'ในกระบวนการตัดอวัยวะออก ทีมแพทย์ต้องพยายามลดระยะเวลาใดให้สั้นที่สุดเพื่อป้องกันความเสียหายของเซลล์?',
      ['ระยะเวลาญาติเยี่ยมศพ', 'ระยะเวลาผ่าตัดเปิดหน้าท้อง', 'ระยะเวลา Warm Ischemic Time (ระยะเวลาขาดเลือดขณะร่างกายอุ่น)', 'ระยะเวลาเย็บปิดแผล'],
      'Warm Ischemic Time เป็นช่วงที่เซลล์ขาดเลือดแต่อุณหภูมิอุ่นอยู่ ซึ่งเซลล์จะตายเร็วมาก',
      'Which time interval must the surgical team minimize most strictly to prevent rapid cellular injury?',
      ['Family visitation duration', 'Abdominal incision time', 'Warm Ischemic Time (ischemia at body temperature)', 'Skin closure duration'],
      'Cells deteriorate extremely rapidly during Warm Ischemic Time before cold flush cooling begins.'
    ],
    [38, 1, 0,
      'การประเมินและการบันทึกข้อมูลศักยภาพผู้บริจาค (Potential Donor) ระดับโรงพยาบาล มีเป้าหมายหลักเพื่ออะไร?',
      ['เพื่อวิเคราะห์ช่องว่าง (Gap analysis) และพัฒนาระบบรับบริจาคอวัยวะของเครือข่าย', 'เพื่อลงโทษแพทย์ที่ไม่สามารถเจรจาขออวัยวะได้สำเร็จ', 'เพื่อส่งข้อมูลให้บริษัทประกันภัยประเมินค่าชดเชย', 'เพื่อจัดอันดับโรงพยาบาลที่ดีที่สุด'],
      'การจัดเก็บฐานข้อมูลทำให้เครือข่ายทราบถึงข้อจำกัดเพื่อนำไปสู่การปรับปรุงกลยุทธ์',
      'What is the main purpose of auditing and recording Potential Donor data at the hospital level?',
      ['Conduct gap analysis and improve network donation workflows', 'Punish doctors who do not obtain consent', 'Submit data to insurance companies', 'Rank the best hospitals competitively'],
      'Structured donor audits reveal bottlenecks and guide continuous quality improvement across networks.'
    ],
    [39, 16, 2,
      'ผู้ป่วยโรคไตระดับใดที่เข้าเกณฑ์พิจารณาเตรียมตัวรับการปลูกถ่ายไต?',
      ['โรคไตเรื้อรังระยะที่ 1', 'ผู้ป่วยที่มีนิ่วในไตขนาดเล็ก', 'โรคไตเรื้อรังระยะสุดท้าย (ESRD) ที่จำเป็นต้องได้รับการบำบัดทดแทนไต', 'ผู้ป่วยโรคกระเพาะปัสสาวะอักเสบ'],
      'การปลูกถ่ายไตสงวนไว้สำหรับผู้ป่วยโรคไตเรื้อรังระยะสุดท้ายที่ไตสูญเสียการทำงานถาวร',
      'Which kidney patients qualify for evaluation as kidney transplant candidates?',
      ['Chronic kidney disease Stage 1', 'Patients with small kidney stones', 'End-Stage Renal Disease (ESRD) requiring renal replacement therapy', 'Patients with simple cystitis'],
      'Kidney transplantation is indicated for End-Stage Renal Disease with irreversible renal failure.'
    ],
    [40, 12, 2,
      'ในกรณีที่ผู้ป่วยมีสภาวะ Hypothermia (ตัวเย็นจัด) สามารถวินิจฉัยสมองตายได้หรือไม่?',
      ['ได้ทันที', 'ได้หากญาติอนุญาต', 'ไม่ได้ ต้องทำให้อุณหภูมิกายกลับมาอุ่น (>35 องศา) ก่อนจึงจะทดสอบได้', 'ได้หากแพทย์มีเวลาจำกัด'],
      'อุณหภูมิกายที่ต่ำเกินไปอาจกดการทำงานของก้านสมองชั่วคราว ทำให้ผลทดสอบผิดพลาดได้',
      'Can brain death be certified while a patient has severe hypothermia?',
      ['Yes, immediately', 'Yes, if the family consents', 'No—core temperature must be rewarmed (>35°C) before clinical testing', 'Yes, if physicians are short on time'],
      'Low core temperature can reversibly mimic absent brainstem reflexes and invalidate testing.'
    ]
  ];

  var RAW_SET_2 = [
    [1, 1, 1,
      'ข้อใดคือความท้าทายหลักของ Service Plan สาขาการปลูกถ่ายอวัยวะในปัจจุบัน?',
      ['มีจำนวนแพทย์เฉพาะทางล้นระบบ', 'อัตราการปฏิเสธการบริจาคของญาติยังคงสูง', 'ไม่มีผู้ป่วยรอรับอวัยวะในคิว', 'งบประมาณในการฟอกเลือดมีมากเกินไป'],
      'แม้ระบบจะพัฒนาขึ้น แต่อัตราการปฏิเสธจากญาติ (Refusal rate) ยังคงเป็นอุปสรรคสำคัญในการเพิ่มยอดอวัยวะ',
      'What remains a primary challenge for Thailand’s Organ Transplantation Service Plan today?',
      ['An oversupply of specialist surgeons', 'High family refusal rates for organ donation', 'No patients on the transplant waitlist', 'Excess dialysis budgets'],
      'Despite stronger hospital systems, family refusal rates remain a key barrier to expanding organ supply.'
    ],
    [2, 1, 0,
      'การพัฒนาระบบรับบริจาคอวัยวะสอดคล้องกับนโยบายใดของกระทรวงสาธารณสุข?',
      ['การลดความเหลื่อมล้ำและลดอัตราตายของผู้ป่วยวิกฤต', 'การเพิ่มรายได้จากนักท่องเที่ยวต่างชาติ', 'การลดจำนวนพยาบาลในตึกผู้ป่วยหนัก', 'การส่งเสริมการใช้ยาสมุนไพร'],
      'การปลูกถ่ายอวัยวะช่วยรักษาชีวิตผู้ป่วยวิกฤตระยะสุดท้าย ลดอัตราตาย และทำให้เกิดความเท่าเทียมในการรักษา',
      'Strengthening the organ donation system aligns with which Ministry of Public Health policy?',
      ['Reducing health inequity and lowering mortality among critically ill patients', 'Increasing medical tourism revenue', 'Reducing ICU nurse staffing', 'Promoting herbal medicine use'],
      'Transplantation saves end-stage patients, reduces mortality, and expands equitable access to care.'
    ],
    [3, 1, 2,
      'โรงพยาบาลระดับ M1 มีบทบาทอย่างไรใน Service Plan รับบริจาคอวัยวะ?',
      ['สามารถทำผ่าตัดปลูกถ่ายหัวใจได้', 'ไม่มีส่วนเกี่ยวข้องใดๆ', 'สามารถวินิจฉัยสมองตายและบำรุงรักษาอวัยวะเบื้องต้นเพื่อรอทีมผ่าตัด', 'รับเฉพาะบริจาคดวงตาเท่านั้น'],
      'รพ. ระดับ M (เช่น รพ.ทั่วไป) เป็นเครือข่ายสำคัญที่ต้องค้นหา วินิจฉัย และดูแลผู้ป่วยสมองตายเบื้องต้น',
      'What is the role of Level M1 hospitals in the Organ Donation Service Plan?',
      ['Perform heart transplant surgery', 'No involvement at all', 'Diagnose brain death and stabilize donor organs while awaiting the retrieval team', 'Accept eye donations only'],
      'Level M1 general hospitals are vital network nodes for donor identification, brain-death diagnosis, and stabilization.'
    ],
    [4, 2, 1,
      'ผู้ป่วยที่เสียชีวิตจากโรคใดต่อไปนี้ ไม่สามารถบริจาคดวงตาได้?',
      ['โรคเบาหวาน', 'มะเร็งเม็ดเลือดขาว (Leukemia)', 'โรคความดันโลหิตสูง', 'โรคหัวใจขาดเลือดเฉียบพลัน'],
      'มะเร็งระบบเลือดและต่อมน้ำเหลือง รวมถึงโรคติดเชื้อรุนแรง เป็นข้อห้ามเด็ดขาดในการบริจาคดวงตา',
      'Patients who died from which condition CANNOT donate their eyes/corneas?',
      ['Diabetes mellitus', 'Leukemia (hematologic malignancy)', 'Hypertension', 'Acute myocardial infarction'],
      'Hematologic malignancies (such as leukemia/lymphoma) and severe infections are absolute contraindications.'
    ],
    [5, 2, 2,
      'การประคบเย็นที่ดวงตาของผู้เสียชีวิตโดยใช้ Ice pack ช่วยในเรื่องใด?',
      ['ทำให้ศพดูเหมือนกำลังหลับ', 'เพื่อป้องกันไม่ให้ดวงตาเปิดออก', 'ชะลอความเสื่อมของเซลล์กระจกตาระหว่างรอทีมจัดเก็บ', 'เพื่อให้เลือดแข็งตัวเร็วขึ้น'],
      'ความเย็นช่วยลดอัตราการเผาผลาญและรักษาความใสของกระจกตาไว้ได้นานขึ้น',
      'What is the main benefit of applying cool compresses (ice packs) over a deceased donor’s closed eyes?',
      ['Make the body look asleep', 'Prevent eyelids from opening', 'Slow corneal cellular degeneration while awaiting the eye recovery team', 'Accelerate blood clotting'],
      'Cooling lowers metabolic activity and preserves corneal clarity until recovery.'
    ],
    [6, 2, 0,
      'หากผู้เสียชีวิตมีประวัติติดเชื้อ HIV สามารถบริจาคดวงตาได้หรือไม่?',
      ['ไม่ได้ ถือเป็นข้อห้ามเด็ดขาดในการรับบริจาคเนื้อเยื่อ', 'ได้ หากผู้ตายทานยาต้านไวรัสสม่ำเสมอ', 'ได้ หากนำไปล้างด้วยแอลกอฮอล์', 'ได้เฉพาะผู้รับที่ติดเชื้อ HIV เหมือนกัน'],
      'การติดเชื้อ HIV, ไวรัสตับอักเสบ B, C, ซิฟิลิส และพิษสุนัขบ้า เป็นข้อห้ามเด็ดขาดเพื่อความปลอดภัยของผู้รับ',
      'Can a deceased person with HIV infection donate corneas?',
      ['No—it is an absolute contraindication for tissue donation', 'Yes, if they took antiretroviral therapy regularly', 'Yes, after rinsing with alcohol', 'Yes, only for HIV-positive recipients'],
      'HIV, Hepatitis B/C, syphilis, and rabies are strict contraindications to protect recipient safety.'
    ],
    [7, 3, 1,
      'การวินิจฉัยสมองตายตามมาตรฐานแพทยสภา ต้องกระทำโดยแพทย์จำนวนกี่ท่าน?',
      ['แพทย์เฉพาะทาง 1 ท่าน', 'แพทย์อย่างน้อย 2 ท่าน และต้องไม่เป็นทีมเดียวกับผู้ผ่าตัดปลูกถ่าย', 'แพทย์เวรและพยาบาลวิชาชีพรวม 2 ท่าน', 'แพทย์ 3 ท่านจากสถาบันนิติเวช'],
      'ต้องใช้แพทย์อย่างน้อย 2 ท่าน (หนึ่งในนั้นควรเป็นอายุรแพทย์ประสาทวิทยาหรือศัลยแพทย์ประสาท) เพื่อความรัดกุม',
      'Under Medical Council standards, how many physicians must certify brain death?',
      ['1 specialist physician', 'At least 2 independent physicians not belonging to the transplant team', '1 on-call doctor and 1 registered nurse', '3 forensic pathologists'],
      'At least two independent physicians (typically including a neurology/neurosurgery specialist) must confirm brain death.'
    ],
    [8, 3, 0,
      'หากผู้ป่วยเคยทำหนังสือแสดงความจำนงบริจาคอวัยวะไว้ แต่ญาติสายตรงปฏิเสธเด็ดขาด จะดำเนินการอย่างไร?',
      ['เคารพการตัดสินใจของญาติ และยุติกระบวนการรับบริจาค', 'แจ้งความดำเนินคดีกับญาติ', 'แอบผ่าตัดนำอวัยวะออกโดยไม่ให้ญาติรู้', 'บังคับให้ญาติทำตามพินัยกรรมของผู้ตาย'],
      'แม้ผู้ตายจะแสดงความจำนงไว้ แต่ในทางปฏิบัติและจริยธรรมของไทย หากญาติสายตรงปฏิเสธ จะไม่มีการบังคับผ่าตัดอวัยวะเด็ดขาด',
      'If a decedent registered a donor card but direct next of kin firmly refuse donation, what must be done?',
      ['Respect the family’s decision and stop the donation process', 'File legal charges against the relatives', 'Recover organs secretly without telling relatives', 'Legally force relatives to comply'],
      'In Thai ethical and clinical practice, organ procurement never proceeds without next-of-kin consent.'
    ],
    [9, 3, 2,
      'สมาคมปลูกถ่ายอวัยวะแห่งประเทศไทย มีหน้าที่หลักในเรื่องใด?',
      ['จ่ายเงินชดเชยให้ครอบครัวผู้บริจาค', 'รับผิดชอบการจัดส่งอวัยวะด้วยเฮลิคอปเตอร์', 'กำหนดมาตรฐานวิชาการ แนวทางการรักษา และจรรยาบรรณด้านการปลูกถ่ายอวัยวะ', 'เป็นเจ้าของศูนย์รับบริจาคอวัยวะทั้งหมด'],
      'สมาคมฯ เป็นองค์กรวิชาชีพที่ดูแลด้านวิชาการ มาตรฐานการรักษา และให้ความรู้แก่แพทย์เฉพาะทาง',
      'What is the primary role of the Thai Transplantation Society?',
      ['Pay compensation to donor families', 'Operate organ transport helicopters', 'Establish academic standards, clinical guidelines, and ethics in transplantation', 'Own all organ donation centers'],
      'The society serves as the professional body guiding clinical standards, education, and transplant ethics.'
    ],
    [10, 4, 1,
      'การผ่าตัดปลูกถ่ายตับ (Liver Transplantation) เหมาะสมที่สุดสำหรับผู้ป่วยกลุ่มใด?',
      ['ผู้ป่วยไขมันพอกตับระยะแรก', 'ผู้ป่วยตับวายระยะสุดท้าย (End Stage Liver Disease) ที่รักษาด้วยยาไม่ได้ผล', 'ผู้ที่ต้องการลดความอ้วน', 'ผู้ป่วยที่ติดเชื้อไวรัสตับอักเสบเอ (HAV)'],
      'การปลูกถ่ายตับเป็นการรักษามาตรฐานสำหรับผู้ป่วยตับวายเรื้อรัง ตับแข็งระยะท้าย หรือมะเร็งตับบางชนิด',
      'Which patient group is the primary candidate for liver transplantation?',
      ['Early fatty liver disease', 'End-Stage Liver Disease refractory to medical therapy', 'Individuals seeking weight loss', 'Uncomplicated Hepatitis A infection'],
      'Liver transplantation is standard therapy for end-stage cirrhosis, chronic liver failure, and selected liver cancers.'
    ],
    [11, 9, 1,
      'บทบาทเบื้องต้นที่สำคัญที่สุดของพยาบาลวิกฤต (ICU Nurse) ในระบบรับบริจาคอวัยวะคือข้อใด?',
      ['การซักประวัติเรื่องพินัยกรรมจากญาติ', 'ค้นหา เฝ้าระวังผู้ป่วยที่มีโอกาสสมองตาย และแจ้งเตือนศูนย์ประสานงาน (Early Trigger)', 'การผ่าตัดศพ', 'การสั่งเจาะเลือดตรวจความเข้ากันได้ของเนื้อเยื่อ'],
      'พยาบาล ICU คือด่านแรกที่ใกล้ชิดผู้ป่วยที่สุด การค้นหาและส่งต่อข้อมูลที่รวดเร็วคือหัวใจสำคัญของความสำเร็จ',
      'What is the most critical initial role of an ICU nurse in the organ donation pathway?',
      ['Question relatives about financial wills', 'Identify and monitor potential brain-dead patients and alert the coordinator early (Early Trigger)', 'Perform post-mortem surgery', 'Independently order HLA matching'],
      'ICU nurses are the frontline watchers whose early identification and referral launch the donation chain.'
    ],
    [12, 16, 2,
      'ข้อใดคือความสำคัญของการตรวจ Tissue Typing (HLA) ก่อนปลูกถ่ายอวัยวะ?',
      ['เพื่อหากรุ๊ปเลือดที่ตรงกัน', 'เพื่อระบุเพศของผู้บริจาคและผู้รับ', 'เพื่อลดอัตราการเกิดภาวะต่อต้านอวัยวะ (Rejection) จากระบบภูมิคุ้มกัน', 'เพื่อตรวจสอบว่าผู้รับมีประวัติอาชญากรรมหรือไม่'],
      'เนื้อเยื่อ (HLA) ที่ตรงกันมากที่สุด จะทำให้ระบบภูมิคุ้มกันของผู้รับไม่ทำลายอวัยวะใหม่ และอวัยวะมีอายุการใช้งานนานขึ้น',
      'Why is HLA Tissue Typing performed before organ transplantation?',
      ['Determine ABO blood group', 'Identify donor and recipient gender', 'Reduce immune-mediated organ rejection and improve graft longevity', 'Verify recipient background history'],
      'Better HLA matching minimizes immune attack on the graft and prolongs long-term organ survival.'
    ],
    [13, 5, 0,
      'การจัดสรร (Matching) อวัยวะ "หัวใจ" ให้ความสำคัญกับปัจจัยใดเพิ่มเติมจากระยะเวลารอคอย?',
      ['ขนาดของหัวใจและน้ำหนักตัวของผู้บริจาคเทียบกับผู้รับ', 'ศาสนาของผู้บริจาค', 'อาชีพของผู้รับอวัยวะ', 'ระยะทางจากบ้านผู้รับถึงโรงพยาบาล'],
      'นอกจากหมู่เลือดตรงกันแล้ว หัวใจต้องมีขนาดพอดีกับช่องอกของผู้รับ (บวกลบน้ำหนักตัวไม่เกิน 20-30%)',
      'Besides waiting time and ABO match, what additional factor is critical for heart allocation?',
      ['Donor-to-recipient heart size and body weight matching', 'Donor’s religion', 'Recipient’s occupation', 'Distance from recipient’s home to hospital'],
      'A donated heart must fit the recipient’s chest cavity properly (typically within ±20-30% body weight).'
    ],
    [14, 17, 3,
      'ยาประเภทใดที่ผู้ป่วยปลูกถ่ายอวัยวะทุกคน "ต้องรับประทานอย่างเคร่งครัดตลอดชีวิต"?',
      ['ยาแก้ปวดกลุ่มสเตียรอยด์', 'ยาปฏิชีวนะฆ่าเชื้อแบคทีเรีย', 'ยาลดกรดในกระเพาะอาหาร', 'ยากดภูมิคุ้มกัน (Immunosuppressants)'],
      'ยากดภูมิคุ้มกันมีความจำเป็นตลอดชีวิต เพื่อป้องกันไม่ให้เม็ดเลือดขาวไปทำลายอวัยวะใหม่ที่ร่างกายมองว่าเป็นสิ่งแปลกปลอม',
      'Which medication class must all solid-organ transplant recipients take strictly for life?',
      ['Steroid painkillers only', 'Oral antibiotics', 'Stomach antacids', 'Immunosuppressants'],
      'Lifelong immunosuppressants prevent white blood cells from rejecting the transplanted organ.'
    ],
    [15, 6, 1,
      'ภาวะใดที่เป็น "ข้อห้าม" ในการเข้ารับการปลูกถ่ายไตสำหรับผู้ป่วยโรคไตเรื้อรัง?',
      ['ผู้ป่วยมีภาวะโลหิตจางจากโรคไต', 'ผู้ป่วยที่มีการติดเชื้อรุนแรงที่ยังควบคุมไม่ได้ หรือมะเร็งที่กำลังลุกลาม', 'ผู้ป่วยที่ฟอกเลือดมาแล้วกว่า 10 ปี', 'ผู้ป่วยที่มีอายุ 50 ปี'],
      'การปลูกถ่ายอวัยวะต้องให้ยากดภูมิคุ้มกัน หากผู้ป่วยมีเชื้อรุนแรงหรือมะเร็ง ยากดภูมิจะทำให้โรคลุกลามจนเสียชีวิตได้รวดเร็ว',
      'Which condition is a contraindication to receiving a kidney transplant?',
      ['Renal anemia', 'Active uncontrolled severe infection or progressing malignancy', 'Being on dialysis for over 10 years', 'Age of 50 years'],
      'Immunosuppression would rapidly worsen active infections or progressing cancers.'
    ],
    [16, 7, 2,
      'ช่องทางหลักในการแสดงความจำนงบริจาคอวัยวะล่วงหน้าในปัจจุบันที่สะดวกที่สุดคือช่องทางใด?',
      ['การส่งไปรษณียบัตรเท่านั้น', 'การเดินไปที่ศาลากลางจังหวัด', 'ผ่านแอปพลิเคชัน "บริจาคดวงตา-อวัยวะ" หรือเว็บไซต์สภากาชาดไทย', 'แจ้งกับโรงพยาบาลส่งเสริมสุขภาพตำบล'],
      'สภากาชาดไทยได้พัฒนาระบบ e-Donation ผ่านแอปพลิเคชันและเว็บไซต์ เพื่อให้ประชาชนลงทะเบียนได้ง่ายและรวดเร็ว',
      'What is the most convenient channel today to register advance intent for organ donation?',
      ['Postcard mail only', 'Visiting the provincial hall in person', 'The Thai Red Cross Organ & Eye Donation mobile app or official website', 'Reporting to a local health center only'],
      'The Thai Red Cross e-Donation app and website allow quick, accessible public registration.'
    ],
    [17, 7, 0,
      'หากผู้แสดงความจำนงบริจาคอวัยวะต้องการ "ยกเลิก" การบริจาคในภายหลัง สามารถทำได้หรือไม่?',
      ['ทำได้ตลอดเวลา โดยการแจ้งยกเลิกกับศูนย์รับบริจาคอวัยวะฯ หรือครอบครัว', 'ทำไม่ได้ ถือเป็นสัญญาผูกมัดทางกฎหมายแล้ว', 'ทำได้ แต่ต้องจ่ายค่าปรับ', 'ทำได้เฉพาะเมื่อมีอายุเกิน 60 ปีเท่านั้น'],
      'การบริจาคอวัยวะเป็นความสมัครใจอย่างแท้จริง สามารถเปลี่ยนแปลงการตัดสินใจได้เสมอ',
      'Can a registered organ donor cancel their donation intent later?',
      ['Yes, at any time by notifying the Organ Donation Center or family', 'No, it is legally irrevocable', 'Yes, after paying a cancellation fee', 'Only after turning 60 years old'],
      'Organ donation is entirely voluntary, and individuals may change or withdraw their intent anytime.'
    ],
    [18, 5, 1,
      'พยาบาลผู้ประสานงานการปลูกถ่ายอวัยวะ (Transplant Coordinator) ต้องติดต่อกับหน่วยงานใดเป็นอันดับแรกเมื่อญาติเซ็นยินยอมบริจาค?',
      ['บริษัทประกันชีวิต', 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', 'สถานีตำรวจในพื้นที่', 'สำนักงานเขตเพื่อขอใบมรณบัตร'],
      'ต้องแจ้งศูนย์รับบริจาคอวัยวะ สภากาชาดไทย ทันที เพื่อนำข้อมูลผู้บริจาคไปเข้าระบบจัดสรรอวัยวะส่วนกลางและเตรียมทีมผ่าตัด',
      'Which agency must the Transplant Coordinator contact first once the family signs donation consent?',
      ['Life insurance company', 'Thai Red Cross Organ Donation Center', 'Local police station', 'District office for death certificate'],
      'Immediate notification to the Thai Red Cross initiates national recipient matching and retrieval coordination.'
    ],
    [19, 9, 0,
      'ผู้บริจาคอวัยวะสมองตายที่มีอายุ 70 ปี สามารถพิจารณาบริจาคอวัยวะใดได้บ้าง?',
      ['ตับและไต (หากประเมินการทำงานและค่าผลเลือดพบว่ายังอยู่ในเกณฑ์ดี)', 'บริจาคหัวใจเท่านั้น', 'ไม่สามารถบริจาคอวัยวะได้เลยเนื่องจากอายุเกิน', 'บริจาคได้เฉพาะผิวหนัง'],
      'ปัจจุบันไม่มีข้อจำกัดอายุด้านบนที่ตายตัวสำหรับตับและไต หากแพทย์ประเมินการทำงาน (Function) ของอวัยวะนั้นว่าดี ก็สามารถใช้ได้',
      'Which organs may still be considered from a 70-year-old brain-dead donor?',
      ['Liver and kidneys (if organ function and labs remain satisfactory)', 'Heart only', 'No organs at all due to age', 'Skin only'],
      'There is no rigid upper age cutoff for liver and kidneys; organ suitability is based on physiological function.'
    ],
    [20, 9, 2,
      'การประเมินการทำงานของ "ตับ" (Liver Function) ในผู้บริจาคสมองตาย เบื้องต้นดูจากค่าผลเลือดใด?',
      ['BUN, Creatinine', 'Troponin, CK-MB', 'AST, ALT, Total Bilirubin', 'Amylase, Lipase'],
      'ค่าเอนไซม์ตับ (AST, ALT) และค่าบิลิรูบิน เป็นตัวบ่งชี้การบาดเจ็บและการทำงานของเซลล์ตับ',
      'Which baseline blood tests evaluate donor liver function?',
      ['BUN and Creatinine', 'Troponin and CK-MB', 'AST, ALT, and Total Bilirubin', 'Amylase and Lipase'],
      'Transaminases (AST, ALT) and bilirubin indicate hepatocellular integrity and liver function.'
    ],
    [21, 9, 1,
      'ผู้ป่วยภาวะใดที่จัดเป็น "ข้อห้ามเด็ดขาด" (Absolute Contraindication) ในการเป็นผู้บริจาคอวัยวะแบบสมองตาย?',
      ['ผู้ป่วยกระดูกต้นขาหัก', 'ผู้ป่วยมะเร็งที่แพร่กระจายแล้ว (Metastatic Malignancy) หรือติดเชื้อ HIV', 'ผู้ป่วยเบาหวานที่คุมน้ำตาลได้', 'ผู้ป่วยอายุ 50 ปีที่มีสายตายาว'],
      'มะเร็งที่แพร่กระจายแล้วและโรคติดเชื้อรุนแรงบางชนิด ถือเป็นข้อห้ามเพราะสามารถแพร่ไปยังผู้รับอวัยวะที่ต้องกินยากดภูมิได้',
      'Which condition is an absolute contraindication for deceased organ donation?',
      ['Femur fracture', 'Metastatic malignancy or HIV infection', 'Well-controlled diabetes', 'Age 50 with farsightedness'],
      'Metastatic cancers and high-risk systemic infections can transmit to immunosuppressed recipients.'
    ],
    [22, 10, 1,
      'สารละลาย (Solution) ชนิดใดที่เป็นมาตรฐานในการใช้หล่อเย็นและถนอมอวัยวะ (Cold Flush)?',
      ['Normal Saline 0.9%', 'HTK Solution หรือ UW (University of Wisconsin) Solution', 'Lactated Ringer’s', 'Glucose 5% in water'],
      'สารละลาย HTK และ UW ถูกออกแบบมาพิเศษให้มีอิเล็กโทรไลต์ที่ป้องกันไม่ให้เซลล์บวมแตกขณะขาดเลือดและอยู่ในอุณหภูมิเย็นจัด',
      'Which preservation solutions are standard for cold-flushing and storing solid organs?',
      ['Normal Saline 0.9%', 'HTK Solution or UW (University of Wisconsin) Solution', 'Lactated Ringer’s', '5% Dextrose in water'],
      'HTK and UW solutions are specially formulated to prevent cellular swelling and ischemic damage during cold storage.'
    ],
    [23, 10, 2,
      'ในขั้นตอนการบรรจุอวัยวะ (Organ Packaging) เพื่อป้องกันการปนเปื้อนเชื้อ โดยทั่วไปต้องบรรจุในถุงพลาสติกปราศจากเชื้อกี่ชั้น?',
      ['1 ชั้น', '2 ชั้น', '3 ชั้น', 'ไม่ต้องใส่ถุงพลาสติก ใส่ในกล่องน้ำแข็งได้เลย'],
      'มาตรฐานการแพ็คอวัยวะต้องใส่ถุงสเตอไรล์ซ้อนกัน 3 ชั้น โดยมีสารละลายเย็นหล่อเลี้ยง เพื่อให้มั่นใจในความสะอาดก่อนนำลงกล่องน้ำแข็ง',
      'How many sterile plastic barrier bags are standard for packaging a donated organ?',
      ['1 layer', '2 layers', '3 layers (Triple Sterile Barrier)', 'No bags needed—place directly on ice'],
      'Standard organ packaging requires three nested sterile bags with preservation solution before placing in the ice cooler.'
    ],
    [24, 11, 1,
      'หากในขณะสนทนาขอบริจาคอวัยวะ ญาติผู้ป่วยมีภาวะร้องไห้ฟูมฟายและโกรธเกรี้ยว พยาบาลผู้ประสานงานควรทำสิ่งใดเป็นอันดับแรก?',
      ['เรียก รปภ. มาควบคุมตัว', 'อยู่เคียงข้าง ให้เวลา และใช้ความเงียบเพื่อรับฟังอย่างสงบ (Active Listening)', 'พูดแทรกเพื่ออธิบายถึงบุญกุศลที่จะได้รับ', 'เดินหนีออกจากห้องทันที'],
      'การตอบสนองต่อความสูญเสีย (Grief response) แตกต่างกัน พยาบาลต้องใช้ความเห็นอกเห็นใจ (Empathy) และให้เวลาญาติในการระบายอารมณ์',
      'If a grieving relative cries intensely or expresses anger during the meeting, what should the coordinator do first?',
      ['Call hospital security immediately', 'Stay present, give space, and listen calmly with empathy (Active Listening)', 'Interrupt to explain spiritual merit', 'Walk out of the room immediately'],
      'Grief responses vary widely; staying present with empathy and silence helps relatives process shock safely.'
    ],
    [25, 11, 2,
      'ข้อใด "ไม่ใช่" เทคนิคที่ดีในการทำ Family Approach ขอบริจาคอวัยวะ?',
      ['การให้ข้อมูลที่ถูกต้อง ซื่อสัตย์ และโปร่งใส', 'การดูแลผู้ป่วยอย่างสมศักดิ์ศรีจนถึงวาระสุดท้าย', 'การเกลี้ยกล่อมและให้สัญญาว่าจะลดค่ารักษาพยาบาลหากยินยอมบริจาค', 'การจัดเตรียมสถานที่เงียบสงบในการพูดคุย'],
      'การบริจาคต้องเกิดจากความสมัครใจโดยปราศจากข้อแลกเปลี่ยนหรือการติดสินบนทางผลประโยชน์ (Financial coercion)',
      'Which of the following is NOT an ethical Family Approach practice?',
      ['Providing honest, accurate, and transparent information', 'Caring for the patient with dignity until the end', 'Promising hospital bill discounts in exchange for donation consent', 'Preparing a quiet, private room for discussion'],
      'Organ donation must be completely voluntary without financial inducement or coercion.'
    ],
    [26, 12, 3,
      'การทดสอบรีเฟล็กซ์ก้านสมอง (Brainstem Reflexes) ข้อใดที่ใช้วิธี "ฉีดน้ำเย็นจัดเข้ารูหู" เพื่อดูการตอบสนอง?',
      ['Pupillary light reflex', 'Gag reflex', 'Corneal reflex', 'Caloric test (Oculovestibular reflex)'],
      'Caloric test ทำโดยใช้น้ำเย็น 50cc ฉีดเข้าไปในรูหู หากก้านสมองยังทำงาน ตาจะเกิดการกระตุก (Nystagmus) หากสมองตายตาจะไม่ขยับเลย',
      'Which brainstem reflex test involves irrigating ice-cold water into the external ear canal?',
      ['Pupillary light reflex', 'Gag reflex', 'Corneal reflex', 'Caloric test (Oculovestibular reflex)'],
      'In the caloric test, instilling 50 mL of cold water elicits zero eye movement when brainstem function is absent.'
    ],
    [27, 12, 1,
      'หากผู้ป่วยมีระดับโซเดียมในเลือดผิดปกติอย่างรุนแรง (Severe Hyper/Hyponatremia) จะสามารถทำทดสอบสมองตายได้หรือไม่?',
      ['ทำได้ทันที', 'ทำไม่ได้ ต้องแก้ไขระดับโซเดียมให้กลับมาใกล้เคียงค่าปกติก่อน', 'ทำได้ แต่ต้องบันทึกหมายเหตุไว้', 'ทำได้หากญาติยินยอมเซ็นชื่อ'],
      'ความผิดปกติของอิเล็กโทรไลต์อย่างรุนแรงสามารถทำให้เกิดภาวะหมดสติลึก (Metabolic coma) ซึ่งรบกวนผลการทดสอบสมองตายได้',
      'Can clinical brain death testing be performed during severe hypernatremia or hyponatremia?',
      ['Yes, immediately', 'No—severe electrolyte imbalances must be corrected near normal first', 'Yes, with a chart note', 'Yes, if relatives sign consent'],
      'Severe electrolyte disturbances can cause reversible metabolic coma that confounds brain-death examination.'
    ],
    [28, 13, 1,
      'ตามหลัก "Rule of 100s" ในการดูแลรักษาร่างกายผู้บริจาค (Donor Management) เป้าหมายใดต่อไปนี้ถูกต้อง?',
      ['Heart Rate > 100', 'Systolic Blood Pressure > 100 mmHg, Urine Output > 100 ml/hr, PaO2 > 100 mmHg', 'Temperature > 100°F', 'Blood Sugar < 100 mg/dL'],
      'เป้าหมายหลักคือรักษาความดันตัวบนให้เกิน 100, ปัสสาวะออกดีเกิน 100 ซีซี/ชม. และออกซิเจนในเลือดเกิน 100 เพื่อคุณภาพอวัยวะ',
      'Which target correctly describes the "Rule of 100s" in Donor Management?',
      ['Heart rate > 100 bpm', 'Systolic BP > 100 mmHg, Urine Output > 100 mL/hr, PaO2 > 100 mmHg', 'Temperature > 100°F', 'Blood glucose < 100 mg/dL'],
      'The classic Rule of 100s targets SBP > 100, urine output > 100 mL/hr, and PaO2 > 100 mmHg to optimize organ viability.'
    ],
    [29, 13, 1,
      'การรักษาภาวะ "เบาจืด" (Diabetes Insipidus) ในผู้ป่วยสมองตายที่มีปัสสาวะออกมากกว่า 500-1000 ซีซีต่อชั่วโมง ควรทำอย่างไร?',
      ['ให้ยาลดความดัน', 'ให้สารน้ำทดแทนตามปริมาณปัสสาวะที่สูญเสียไป ร่วมกับการให้ยา Vasopressin หรือ Desmopressin', 'งดน้ำและอาหารทุกชนิด', 'เจาะเลือดทิ้งเพื่อลดปริมาณน้ำในร่างกาย'],
      'ต้องทดแทนสารน้ำ (Fluid replacement) ควบคู่กับการให้ฮอร์โมนต้านการขับปัสสาวะ (ADH/Vasopressin) เพื่อหยุดการสูญเสียน้ำทางไต',
      'How should Central Diabetes Insipidus (urine output > 500-1000 mL/hr) in a brain-dead donor be treated?',
      ['Give antihypertensive drugs', 'Replace urinary fluid losses and administer Vasopressin or Desmopressin (DDAVP)', 'Restrict all fluids completely', 'Perform phlebotomy'],
      'Fluid replacement paired with ADH replacement (DDAVP or Vasopressin) stops excessive renal water loss.'
    ],
    [30, 13, 1,
      'ภาวะใดมักเกิดร่วมกับภาวะสมองตายและต้องเฝ้าระวังรักษาความอบอุ่นให้ผู้ป่วยอย่างใกล้ชิด?',
      ['ภาวะไข้สูงเกิน 40 องศาเซลเซียส', 'ภาวะอุณหภูมิกายต่ำ (Hypothermia) จากการที่สมองส่วนไฮโปทาลามัสไม่ทำงาน', 'ภาวะเหงื่อออกมากผิดปกติ', 'ภาวะกล้ามเนื้อกระตุกเกร็งตลอดเวลา'],
      'ผู้ป่วยสมองตายจะสูญเสียการควบคุมอุณหภูมิ ทำให้ตัวเย็นลงเรื่อยๆ (Poikilothermia) พยาบาลต้องใช้ผ้าห่มลมร้อน (Bair Hugger) ช่วยให้อบอุ่น',
      'Which thermoregulatory complication commonly accompanies brain death and requires active warming?',
      ['Fever above 40°C', 'Hypothermia due to loss of hypothalamic thermoregulation', 'Excessive sweating', 'Continuous rigid muscle spasms'],
      'Brain-dead donors lose hypothalamic temperature control (poikilothermia) and require active warming blankets.'
    ],
    [31, 14, 1,
      'การผ่าตัดนำอวัยวะออก (Organ Procurement) โดยทีมแพทย์เฉพาะทาง โดยเฉลี่ยใช้ระยะเวลาประมาณเท่าใด?',
      ['30 นาที', '2-4 ชั่วโมง', '10-12 ชั่วโมง', '24 ชั่วโมง'],
      'กระบวนการผ่าตัดจัดเก็บอวัยวะในช่องท้องและช่องอก มักใช้เวลาเตรียมและทำผ่าตัดประมาณ 2 ถึง 4 ชั่วโมง',
      'On average, how long does multi-organ procurement surgery take?',
      ['30 minutes', '2-4 hours', '10-12 hours', '24 hours'],
      'Thoracic and abdominal organ procurement typically requires around 2 to 4 hours.'
    ],
    [32, 14, 2,
      'หลังจากการผ่าตัดนำอวัยวะออกเสร็จสิ้น ทีมผ่าตัดและพยาบาลมีหน้าที่สำคัญประการสุดท้ายคืออะไร?',
      ['ทิ้งบาดแผลเปิดไว้เพื่อส่งชันสูตรต่อ', 'รีบเดินทางกลับโรงพยาบาลโดยไม่สนใจร่างผู้ตาย', 'เย็บตกแต่งบาดแผลและทำความสะอาดร่างผู้บริจาคให้เรียบร้อยสมบูรณ์ที่สุดเพื่อเป็นการให้เกียรติ', 'ทำลายเอกสารผู้ป่วยทิ้งทั้งหมด'],
      'การเย็บปิดแผลอย่างประณีตและส่งมอบร่างผู้บริจาคคืนให้ครอบครัวอย่างสมศักดิ์ศรี เป็นขั้นตอนที่สำคัญและเป็นข้อบังคับทางจริยธรรม',
      'What is the final essential duty of the surgical and nursing team after organ procurement?',
      ['Leave the incision open for autopsy', 'Leave immediately without tending to the body', 'Meticulously suture and restore the donor’s body with utmost dignity and respect', 'Destroy all patient records'],
      'Respectful layered closure and restoration honor the donor and enable normal family funeral rites.'
    ],
    [33, 3, 2,
      'ในกรณีที่ผู้ตายประสบอุบัติเหตุจราจรและเป็น "คดีความ" ใครต้องเป็นผู้อนุมัติร่วมจึงจะสามารถผ่าตัดบริจาคอวัยวะได้?',
      ['ทนายความฝ่ายจำเลย', 'ผู้ใหญ่บ้าน', 'ตำรวจเจ้าของคดีและแพทย์นิติเวช', 'บริษัทประกันภัยรถยนต์'],
      'ศพคดีต้องผ่านความเห็นชอบจากพนักงานสอบสวน (ตำรวจ) และแพทย์นิติเวช เพื่อยืนยันว่าการผ่าตัดอวัยวะจะไม่ทำลายหลักฐานรูปคดี',
      'For a medico-legal traffic accident death, who must provide clearance before organ procurement?',
      ['Defense attorney', 'Village headman', 'Investigating police officer and forensic pathologist', 'Auto insurance company'],
      'Police investigators and forensic pathologists must confirm retrieval will not compromise legal evidence.'
    ],
    [34, 10, 2,
      'กระบวนการประสานงานการขนส่งอวัยวะ (เช่น หัวใจ) ในภาวะเร่งด่วนจราจรติดขัด มักใช้ช่องทางใดเพื่อความรวดเร็วสูงสุด?',
      ['ส่งผ่านทางไปรษณีย์ EMS', 'ใช้รถแท็กซี่สาธารณะ', 'ขอความร่วมมือตำรวจจราจรนำขบวนรถพยาบาลฉุกเฉิน หรือใช้การขนส่งทางอากาศ (เครื่องบิน/เฮลิคอปเตอร์)', 'ใช้รถจักรยานยนต์ส่วนตัว'],
      'อวัยวะที่ทนการขาดเลือดได้น้อยมากอย่างหัวใจ จำเป็นต้องใช้การประสานงานขั้นสูง (ตำรวจนำขบวน หรือเที่ยวบินพาณิชย์/ทหาร)',
      'How are urgent, time-critical organs (such as hearts) transported during heavy traffic?',
      ['Standard postal EMS', 'Public street taxi', 'Traffic police ambulance escort or air transport (commercial/military flight or helicopter)', 'Personal motorcycle'],
      'Organs with short ischemic windows rely on police escorts and dedicated organ flights.'
    ],
    [35, 3, 1,
      'หากผู้เสียชีวิตด้วยภาวะสมองตายเป็น "ชาวต่างชาติ" สามารถรับบริจาคอวัยวะในประเทศไทยได้หรือไม่?',
      ['ไม่ได้ ถือว่าผิดกฎหมายระหว่างประเทศ', 'ได้ หากมีเอกสารระบุตัวตนชัดเจนและสามารถติดต่อสถานทูตหรือญาติสายตรงให้เซ็นยินยอมได้ตามกฎหมาย', 'ได้ โดยไม่ต้องขออนุญาตใคร', 'ได้เฉพาะประเทศเพื่อนบ้านเท่านั้น'],
      'ชาวต่างชาติสามารถบริจาคอวัยวะเพื่อช่วยเหลือคนในไทยได้ แต่กระบวนการติดต่อญาติและทำเอกสารทางกฎหมายผ่านสถานทูตต้องครบถ้วนและรัดกุม',
      'Can a brain-dead foreign national donate organs in Thailand?',
      ['No, it violates international law', 'Yes, with verified identity and lawful consent from direct next of kin/embassy coordination', 'Yes, without needing anyone’s permission', 'Only citizens of neighboring countries'],
      'Foreign nationals may donate once identity, embassy coordination, and lawful next-of-kin consent are completed.'
    ],
    [36, 1, 1,
      'หน้าที่สำคัญประการหนึ่งของ ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี คืออะไร?',
      ['เก็บภาษีการนำเข้าเครื่องมือแพทย์', 'เป็นศูนย์ประสานงาน รับส่งต่อ และสนับสนุนวิชาการเครือข่ายการปลูกถ่ายอวัยวะในระดับภูมิภาค', 'ผลิตยาปฏิชีวนะขายให้โรงพยาบาลชุมชน', 'ทำหน้าที่ชันสูตรพลิกศพผู้เสียชีวิตทั้งหมด'],
      'โรงพยาบาลราชวิถีเป็นโหนด (Node) หลักที่มีศักยภาพระดับ A ในการให้คำปรึกษา เป็นศูนย์ผ่าตัดปลูกถ่าย และสนับสนุนเครือข่ายทั่วประเทศ',
      'What is a key mission of the Center of Excellence in Organ Transplantation at Rajavithi Hospital?',
      ['Collect medical import taxes', 'Serve as a referral, coordination, transplant, and academic support hub for regional networks', 'Manufacture antibiotics for community hospitals', 'Perform all national forensic autopsies'],
      'Rajavithi Hospital is a Level A hub providing clinical consultation, transplantation, and nationwide network training.'
    ],
    [37, 11, 1,
      'ในการจำลองสถานการณ์ (Workshop) การแจ้งข่าวร้าย (Breaking Bad News) สิ่งแรกที่แพทย์/พยาบาลควรทำเมื่อพบญาติคือข้อใด?',
      ['แจ้งผลการวินิจฉัยสมองตายทันทีที่เดินเข้าห้อง', 'ประเมินความรู้ความเข้าใจเดิมของญาติเกี่ยวกับการเจ็บป่วยของผู้ป่วยในปัจจุบัน (Ask what they know)', 'พูดเรื่องการบริจาคอวัยวะก่อนเรื่องการเสียชีวิต', 'แจกกระดาษทิชชูให้ญาติร้องไห้ก่อนเริ่มคุย'],
      'ตามหลัก SPIKES protocol การเริ่มต้นที่ดีคือประเมินว่าญาติตามอาการผู้ป่วยทันหรือไม่ เพื่อปรับระดับข้อมูลที่จะแจ้งต่อไป',
      'According to the SPIKES protocol, what should clinicians assess first when meeting relatives to break bad news?',
      ['Announce brain death the moment they walk in', 'Assess the family’s current understanding of the patient’s illness (Perception)', 'Mention organ donation before announcing death', 'Hand out tissues and ask them to cry first'],
      'Assessing perception ("Ask what they know") lets clinicians tailor information with clarity and compassion.'
    ],
    [38, 7, 2,
      'การจัดกิจกรรมวัน "ชีวิตใหม่" (New Life Day) มีวัตถุประสงค์หลักเพื่ออะไร?',
      ['เพื่อรับบริจาคเงินเข้ามูลนิธิ', 'เพื่อแข่งขันยอดผู้บริจาคอวัยวะระหว่างโรงพยาบาล', 'เพื่อเชิดชูเกียรติและรำลึกถึงพระคุณของผู้บริจาคอวัยวะและครอบครัว', 'เพื่อฉลองความสำเร็จของทีมแพทย์ผ่าตัด'],
      'วันชีวิตใหม่จัดขึ้นเพื่อเป็นเกียรติแก่ความเสียสละอันยิ่งใหญ่ของผู้บริจาคอวัยวะ และสร้างความตระหนักรู้ในสังคม',
      'What is the main purpose of hosting "New Life Day" events?',
      ['Fundraise for private foundations', 'Compete for donor rankings among hospitals', 'Honor and remember the noble generosity of organ donors and their families', 'Celebrate surgical teams exclusively'],
      'New Life Day honors donor families’ extraordinary gift and raises positive public awareness.'
    ],
    [39, 11, 1,
      'คำถามใดที่เหมาะสมในการเริ่มเชื่อมโยงเข้าสู่การขอบริจาคอวัยวะ หลังจากญาติเข้าใจและยอมรับภาวะสมองตายแล้ว?',
      ['เซ็นยินยอมตรงนี้ได้เลยไหมคะ?', 'ก่อนผู้ป่วยจะประสบอุบัติเหตุ เขาเคยพูดเรื่องการทำบุญครั้งสุดท้าย หรือเคยทำพินัยกรรมบริจาคอวัยวะไว้บ้างไหมคะ?', 'โรงพยาบาลเราต้องการตับมาก ญาติช่วยบริจาคหน่อยได้ไหม?', 'ถ้าไม่บริจาคศพจะเน่าไปเปล่าๆ นะคะ ทราบไหม?'],
      'การถามถึงความตั้งใจเดิมหรืออุปนิสัยชอบช่วยเหลือผู้อื่นของผู้ตาย เป็นการเกริ่นนำที่ให้เกียรติและเปิดโอกาสให้ญาติได้พิจารณาด้วยมุมมองเชิงบวก',
      'Which phrasing respectfully introduces organ donation after the family has acknowledged brain death?',
      ['Can you sign the consent form right here now?', 'Before the accident, had your loved one ever spoken about helping others or wishing to donate organs?', 'Our hospital urgently needs a liver—can you give it?', 'Do you realize the body will just decompose if you don’t donate?'],
      'Exploring the decedent’s generous values and prior wishes honors them and invites positive reflection.'
    ],
    [40, 11, 1,
      'ในกรณีที่ญาติมีความเชื่อว่า "หากบริจาคอวัยวะไป ชาติหน้าเกิดมาอวัยวะจะไม่ครบ" พยาบาลผู้ประสานงานควรให้คำแนะนำที่เหมาะสมที่สุดอย่างไร?',
      ['บอกญาติว่าชาติหน้าไม่มีจริง', 'อธิบายว่าการบริจาคอวัยวะคือการทำทานบารมีขั้นสูงสุด (ทานอุปบารมี) ซึ่งจะส่งผลให้ชาติหน้าเกิดมามีร่างกายที่สมบูรณ์แข็งแรงยิ่งขึ้น', 'ข้ามไปขอให้บริจาคส่วนอื่นที่ญาติยอมรับแทน', 'บอกให้ญาติไปปรึกษาพระสงฆ์ก่อนแล้วค่อยมาให้คำตอบ'],
      'การใช้หลักศาสนาพุทธเรื่องการให้ทานบารมี จะช่วยปรับเปลี่ยนความเชื่อที่ผิดและสร้างความมั่นใจให้ญาติได้อย่างลึกซึ้ง',
      'How should a coordinator sensitively address a Buddhist family’s fear of being reborn incomplete after organ donation?',
      ['Tell the family the afterlife does not exist', 'Explain respectfully that organ donation is a supreme act of generosity (Dāna-upapāramī) believed to bring great merit and wholeness', 'Skip directly to asking for other tissues', 'Tell them to leave and ask a monk first'],
      'Framing donation through compassionate spiritual values of supreme merit comforts families without dismissing their faith.'
    ]
  ];

  var RAW_SET_3 = [
    [1, 1, 3,
      'โหนด (Node) ระดับใดใน Service Plan ที่รับผิดชอบการผ่าตัดปลูกถ่ายอวัยวะที่ซับซ้อน เช่น หัวใจ หรือ ตับ?',
      ['ระดับ F', 'ระดับ M1', 'ระดับ S', 'ระดับ A'],
      'โรงพยาบาลระดับ A (ศูนย์ความเชี่ยวชาญระดับสูง) จะมีความพร้อมทั้งด้านทีมแพทย์เฉพาะทางและเครื่องมือในการปลูกถ่ายอวัยวะที่ซับซ้อน',
      'Which hospital node level in the Service Plan performs complex transplants such as heart or liver transplantation?',
      ['Level F', 'Level M1', 'Level S', 'Level A'],
      'Level A centers of excellence possess the specialized multidisciplinary teams and infrastructure for complex transplants.'
    ],
    [2, 11, 2,
      'การแจ้งข่าวร้าย (Breaking Bad News) ควรดำเนินการในสภาพแวดล้อมแบบใด?',
      ['แจ้งทางโทรศัพท์เพื่อความรวดเร็ว', 'แจ้งที่หน้าเตียงผู้ป่วยท่ามกลางคนพลุกพล่าน', 'ห้องที่เป็นสัดส่วน เงียบสงบ และเป็นส่วนตัว', 'แจ้งในห้องอาหารของโรงพยาบาล'],
      'ควรใช้ห้องที่มิดชิดและเงียบสงบ เพื่อให้เกียรติและให้เวลาครอบครัวในการรับมือกับความสูญเสีย',
      'What physical environment is best suited for Breaking Bad News?',
      ['Over the telephone for speed', 'At a crowded open bedside', 'A quiet, private, dedicated consultation room', 'In the hospital cafeteria'],
      'A private, calm room respects the family’s dignity and gives them safe space to process grief.'
    ],
    [3, 5, 2,
      'องค์กรใดทำหน้าที่เป็นศูนย์กลางของชาติในการบริหารจัดการอวัยวะบริจาค?',
      ['แพทยสภา', 'กระทรวงสาธารณสุข', 'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', 'สถาบันการแพทย์ฉุกเฉินแห่งชาติ'],
      'ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย ทำหน้าที่เป็นศูนย์กลางในการจัดสรรอวัยวะอย่างโปร่งใสและยุติธรรมทั่วประเทศ',
      'Which organization acts as the national hub managing donated organs in Thailand?',
      ['Medical Council of Thailand', 'Ministry of Public Health', 'Thai Red Cross Organ Donation Center', 'National Institute for Emergency Medicine'],
      'The Thai Red Cross Organ Donation Center oversees transparent and equitable national organ allocation.'
    ],
    [4, 12, 2,
      'การทำ Apnea test มีวัตถุประสงค์เพื่อประเมินอะไร?',
      ['การทำงานของไขสันหลัง', 'การตอบสนองของรูม่านตา', 'การทำงานของศูนย์ควบคุมการหายใจที่ก้านสมอง', 'การเต้นของหัวใจ'],
      'Apnea test ใช้ประเมินว่าก้านสมองสูญเสียความสามารถในการสั่งการให้ร่างกายหายใจเองหรือไม่เมื่อระดับคาร์บอนไดออกไซด์สูงขึ้น',
      'What does the Apnea Test specifically evaluate?',
      ['Spinal cord reflexes', 'Pupillary light reactivity', 'Brainstem respiratory center function', 'Cardiac rhythm'],
      'Apnea testing confirms whether elevated PaCO2 fails to stimulate spontaneous breathing from the brainstem.'
    ],
    [5, 5, 1,
      'หลักการสำคัญที่สุดในการจัดสรรอวัยวะ (Organ Allocation) คืออะไร?',
      ['ความสามารถในการจ่ายค่ารักษาพยาบาล', 'ความยุติธรรม โปร่งใส และข้อบ่งชี้ทางการแพทย์', 'ความใกล้ชิดกับทีมแพทย์ผู้ผ่าตัด', 'ระดับชั้นยศและตำแหน่งของผู้รอรับอวัยวะ'],
      'การจัดสรรอวัยวะยึดหลักความยุติธรรม ความเข้ากันได้ของเนื้อเยื่อ และระยะเวลารอคอยเป็นสำคัญ',
      'What is the guiding principle of Organ Allocation?',
      ['Ability to pay medical bills', 'Fairness, transparency, and objective medical criteria', 'Personal connection with surgeons', 'Social rank or official title'],
      'Allocation relies strictly on medical compatibility, urgency, waiting time, and transparency.'
    ],
    [6, 9, 2,
      'โรคใดเป็นข้อห้ามเด็ดขาด (Absolute contraindication) ในการรับบริจาคอวัยวะ?',
      ['ความดันโลหิตสูงที่ควบคุมได้', 'โรคเบาหวาน', 'มะเร็งที่แพร่กระจายไปทั่วร่างกาย (Metastatic cancer)', 'โรคหอบหืด'],
      'มะเร็งที่แพร่กระจายแล้วหรือโรคติดเชื้อรุนแรงถือเป็นข้อห้ามเด็ดขาด เนื่องจากสามารถแพร่กระจายไปยังผู้รับอวัยวะได้',
      'Which disease is an absolute contraindication for organ donation?',
      ['Controlled hypertension', 'Diabetes mellitus', 'Metastatic cancer', 'Bronchial asthma'],
      'Metastatic malignancies can be transmitted through transplanted organs to immunosuppressed recipients.'
    ],
    [7, 2, 1,
      'การประคบเย็นที่ดวงตาของผู้เสียชีวิตช่วยในเรื่องใดมากที่สุด?',
      ['ลดรอยคล้ำใต้ตา', 'ชะลอการเสื่อมสภาพของเซลล์กระจกตาระหว่างรอการจัดเก็บ', 'ทำให้ผู้เสียชีวิตหลับตาได้สนิท', 'ป้องกันการติดเชื้อแบคทีเรีย'],
      'ความเย็นจะช่วยลดอัตราการเผาผลาญของเซลล์ ทำให้กระจกตายังคงคุณภาพดีและใสอยู่ได้นานขึ้น',
      'How does applying cool compresses to a deceased donor’s eyes help most?',
      ['Reduce under-eye dark circles', 'Slow corneal endothelial degeneration before recovery', 'Keep eyelids permanently shut', 'Sterilize bacteria on the skin'],
      'Cooling reduces cellular metabolism and keeps the cornea clear and viable longer.'
    ],
    [8, 11, 2,
      'ในกระบวนการ Family Approach ระยะเวลาที่เหมาะสมที่สุดในการเสนอเรื่องบริจาคอวัยวะคือตอนใด?',
      ['ทันทีที่ผู้ป่วยมาถึงห้องฉุกเฉิน', 'พร้อมกับการแจ้งข่าวร้ายเรื่องสมองตายในประโยคเดียวกัน', 'หลังจากแจ้งข่าวสมองตาย และให้เวลาญาติยอมรับความสูญเสียระยะหนึ่งแล้ว (Decoupling)', 'ระหว่างที่แพทย์กำลังทำ CPR'],
      'หลักการ Decoupling คือการแยกเวลาแจ้งการตายออกจากการขอบริจาคอวัยวะ เพื่อให้ญาติมีเวลาประมวลผลความรู้สึก',
      'When is the most appropriate time to introduce organ donation during Family Approach?',
      ['Immediately upon ER arrival', 'In the exact same sentence as breaking brain-death news', 'After brain death is explained and the family has had time to process the loss (Decoupling)', 'While the team is performing CPR'],
      'Decoupling separates death notification from the donation offer so relatives can first acknowledge permanent loss.'
    ],
    [9, 2, 1,
      'ข้อใดคือระยะเวลาที่เหมาะสมที่สุดในการจัดเก็บกระจกตา (Eye procurement) หลังเสียชีวิต?',
      ['ไม่เกิน 24 ชั่วโมง', 'ภายใน 6-8 ชั่วโมง', 'ภายใน 2 วัน', 'ไม่จำกัดเวลาหากเก็บในห้องเย็น'],
      'เพื่อให้เซลล์กระจกตามีคุณภาพดีที่สุด ควรดำเนินการจัดเก็บให้เสร็จสิ้นภายใน 6-8 ชั่วโมง',
      'What is the optimal timeframe to complete eye/corneal procurement after death?',
      ['Within 24 hours', 'Within 6-8 hours', 'Within 2 days', 'No time limit if refrigerated'],
      'Completing recovery within 6-8 hours maximizes corneal endothelial cell quality.'
    ],
    [10, 11, 0,
      'หากญาติปฏิเสธการบริจาคอวัยวะ ทีมแพทย์และพยาบาลควรปฏิบัติอย่างไร?',
      ['เคารพการตัดสินใจของญาติและดูแลผู้ป่วยในวาระสุดท้ายอย่างสมศักดิ์ศรี', 'อธิบายซ้ำๆ จนกว่าญาติจะเปลี่ยนใจ', 'ยุติการดูแลผู้ป่วยทันที', 'ให้ญาติเซ็นรับผิดชอบค่าใช้จ่ายทั้งหมด'],
      'การบริจาคอวัยวะต้องเกิดจากความสมัครใจ หากญาติปฏิเสธ ต้องเคารพสิทธิ์และให้การดูแลแบบ Palliative care ต่อไป',
      'How must clinicians act if relatives decline organ donation?',
      ['Respect their decision and provide dignified end-of-life care', 'Repeat arguments until they change their minds', 'Withdraw all nursing care immediately', 'Make them sign extra penalty bills'],
      'Donation is strictly voluntary; clinicians unconditionally honor family autonomy and continue compassionate care.'
    ],
    [11, 13, 2,
      'ภาวะแทรกซ้อนใดที่พบบ่อยที่สุดในผู้ป่วยสมองตาย ซึ่งส่งผลให้ปัสสาวะออกมากผิดปกติ?',
      ['โรคเบาหวาน', 'ภาวะน้ำคั่งในสมอง', 'โรคเบาจืด (Diabetes Insipidus)', 'ไตวายเฉียบพลัน'],
      'ภาวะสมองตายทำให้ต่อมใต้สมองไม่หลั่งฮอร์โมน ADH ส่งผลให้เกิดโรคเบาจืดและปัสสาวะออกปริมาณมาก',
      'Which complication most frequently causes massive polyuria in brain-dead donors?',
      ['Diabetes mellitus', 'Hydrocephalus', 'Central Diabetes Insipidus', 'Acute renal failure'],
      'Pituitary failure halts ADH release, causing Central Diabetes Insipidus with profuse dilute urine.'
    ],
    [12, 13, 0,
      'เป้าหมายการดูแลผู้บริจาค (Donor Management) ตาม Rule of 100s ข้อใดถูกต้อง?',
      ['Systolic BP > 100 mmHg, Urine output > 100 ml/hr', 'Heart rate > 100 bpm', 'Blood sugar < 100 mg/dL', 'Temperature > 100°F'],
      'Rule of 100s เน้นที่การรักษาความดันโลหิตตัวบนให้เกิน 100 และให้มีปัสสาวะออกมากกว่า 100 ซีซีต่อชั่วโมง',
      'Which target correctly reflects the "Rule of 100s" in Donor Management?',
      ['Systolic BP > 100 mmHg and Urine output > 100 mL/hr', 'Heart rate > 100 bpm', 'Blood glucose < 100 mg/dL', 'Temperature > 100°F'],
      'The Rule of 100s focuses on SBP > 100 mmHg, urine output > 100 mL/hr, and PaO2 > 100 mmHg.'
    ],
    [13, 3, 1,
      'การทดสอบสมองตายตามกฎหมายไทย ต้องดำเนินการโดยแพทย์กี่ท่าน?',
      ['1 ท่าน', 'อย่างน้อย 2 ท่าน', '3 ท่าน', '4 ท่าน'],
      'กฎหมายและแพทยสภากำหนดให้องค์คณะแพทย์ผู้ทดสอบสมองตายประกอบด้วยแพทย์อย่างน้อย 2 ท่าน',
      'Under Thai Medical Council standards, brain death testing requires at least how many physicians?',
      ['1 physician', 'At least 2 physicians', '3 physicians', '4 physicians'],
      'Thai regulations mandate a panel of at least two independent physicians to certify brain death.'
    ],
    [14, 3, 2,
      'แพทย์กลุ่มใดที่ "ไม่มีสิทธิ์" เป็นผู้ลงนามวินิจฉัยสมองตาย?',
      ['แพทย์ทั่วไปที่ผ่านการอบรม', 'อายุรแพทย์ระบบประสาท', 'แพทย์ในทีมผ่าตัดปลูกถ่ายอวัยวะของผู้รับบริจาค', 'ศัลยแพทย์ทั่วไป'],
      'เพื่อป้องกันผลประโยชน์ทับซ้อน แพทย์ในทีมที่จะนำอวัยวะไปปลูกถ่ายห้ามเป็นผู้วินิจฉัยสมองตาย',
      'Which group of physicians is strictly PROHIBITED from certifying brain death?',
      ['Trained general physicians', 'Neurologists', 'Physicians on the recipient’s transplant surgical team', 'General surgeons'],
      'To avoid conflict of interest, transplant team members may never participate in brain-death certification.'
    ],
    [15, 10, 1,
      'การให้สารละลาย HTK หรือ UW solution ระหว่างการนำอวัยวะออก มีประโยชน์อย่างไร?',
      ['เพื่อฆ่าเชื้อแบคทีเรีย', 'เพื่อล้างลิ่มเลือดและลดการเผาผลาญพลังงานของเซลล์อวัยวะ (Cold flush)', 'เพื่อให้เนื้อเยื่อมีสีสดใส', 'เพื่อเปลี่ยนกรุ๊ปเลือดของอวัยวะ'],
      'สารละลายเย็นจัดช่วยปกป้องเซลล์จากการขาดเลือด โดยลดเมตาบอลิซึมและรักษาสมดุลเกลือแร่',
      'What is the purpose of flushing organs with cold HTK or UW solution during retrieval?',
      ['Kill bacterial pathogens', 'Flush out blood clots and drastically lower cellular metabolism (Cold flush)', 'Brighten tissue color', 'Alter organ blood group'],
      'Cold perfusion removes blood and protects cells from ischemic swelling and energy depletion.'
    ],
    [16, 14, 2,
      'อวัยวะใดมีระยะเวลาทนต่อการขาดเลือด (Ischemic time) สั้นที่สุด และต้องรีบขนส่งมากที่สุด?',
      ['ไต', 'ตับ', 'หัวใจ', 'ดวงตา'],
      'หัวใจทนต่อการขาดเลือดได้น้อยที่สุด (ประมาณ 4 ชั่วโมง) จึงต้องแข่งกับเวลาในการขนส่ง',
      'Which organ tolerates the shortest cold ischemic time and requires the fastest transport?',
      ['Kidney', 'Liver', 'Heart', 'Cornea'],
      'The heart has the shortest ischemic tolerance (~4-6 hours) and demands top transport urgency.'
    ],
    [17, 1, 2,
      'ข้อใดคือเป้าหมายหลักของการพัฒนาระบบรับบริจาคอวัยวะ (Service Plan)?',
      ['เพื่อแข่งขันกับโรงพยาบาลเอกชน', 'เพื่อให้แพทย์มีรายได้เพิ่มขึ้น', 'เพื่อเพิ่มอัตราการเข้าถึงอวัยวะของผู้ป่วยรอคอยและลดอัตราการเสียชีวิต', 'เพื่อนำอวัยวะไปขายในต่างประเทศ'],
      'เป้าหมายสูงสุดคือการช่วยเหลือผู้ป่วยระยะสุดท้ายให้ได้รับการปลูกถ่ายและกลับมามีคุณภาพชีวิตที่ดี',
      'What is the overarching goal of developing the Organ Donation Service Plan?',
      ['Compete with private hospitals', 'Increase physician income', 'Expand transplant access for waitlisted patients and reduce mortality', 'Export organs overseas'],
      'The ultimate goal is saving end-stage patients and restoring their quality of life.'
    ],
    [18, 12, 2,
      'การเกิดภาวะสมองตาย (Brain death) หมายถึงการสูญเสียการทำงานของสมองส่วนใดอย่างถาวร?',
      ['สมองส่วนหน้า (Cerebrum) เท่านั้น', 'ก้านสมอง (Brainstem) เท่านั้น', 'สมองทั้งระบบรวมถึงก้านสมองอย่างถาวร', 'สมองส่วนหลัง (Cerebellum)'],
      'ภาวะสมองตายคือภาวะที่สมองทุกส่วนรวมถึงก้านสมองสูญเสียการทำงานอย่างสิ้นเชิงและถาวร',
      'Brain death is defined as the irreversible loss of function of which brain regions?',
      ['Cerebrum only', 'Brainstem only', 'The entire brain including the brainstem permanently', 'Cerebellum only'],
      'Brain death means complete, permanent loss of all cerebral and brainstem functions.'
    ],
    [19, 3, 1,
      'เมื่อมีการบริจาคอวัยวะในคดีอุบัติเหตุจราจร ใครต้องเป็นผู้รับทราบและอนุญาตตามกฎหมาย?',
      ['บริษัทประกันภัย', 'แพทย์นิติเวชและพนักงานสอบสวน (ตำรวจ)', 'นายอำเภอในพื้นที่', 'นักข่าว'],
      'ศพคดีต้องได้รับการยินยอมจากพนักงานสอบสวนและแพทย์นิติเวช เพื่อไม่ให้เสียรูปคดี',
      'In a traffic-accident medico-legal donation case, who must legally review and approve retrieval?',
      ['Insurance company', 'Forensic pathologist and investigating police officer', 'District chief officer', 'News reporters'],
      'Forensic and police authorization ensures organ procurement does not interfere with legal proceedings.'
    ],
    [20, 16, 3,
      'ผู้ป่วยที่จะรับการปลูกถ่ายไต ควรอยู่ในระยะใดของโรคไต?',
      ['ระยะที่ 1', 'ระยะที่ 2', 'ระยะที่ 3', 'โรคไตเรื้อรังระยะสุดท้าย (End Stage Renal Disease)'],
      'การปลูกถ่ายไตสงวนไว้เป็นทางเลือกที่ดีที่สุดสำหรับผู้ป่วยโรคไตเรื้อรังระยะสุดท้าย',
      'At which stage of kidney disease are patients indicated for kidney transplantation?',
      ['CKD Stage 1', 'CKD Stage 2', 'CKD Stage 3', 'End-Stage Renal Disease (ESRD)'],
      'Kidney transplantation is the treatment of choice for patients with End-Stage Renal Disease.'
    ],
    [21, 12, 1,
      'ก่อนทดสอบสมองตาย สิ่งใดที่ "ต้องแน่ใจว่าไม่มี" เพื่อป้องกันผลคลาดเคลื่อน?',
      ['ญาติผู้ป่วย', 'ภาวะอุณหภูมิกายต่ำรุนแรง (Hypothermia) หรือฤทธิ์จากยากดประสาท', 'การติดเชื้อในกระแสเลือด', 'โรคเบาหวาน'],
      'ต้องแก้ไขภาวะอุณหภูมิต่ำ ช็อก และหมดฤทธิ์ยากดประสาท/กล้ามเนื้อ ก่อนเสมอ จึงจะทดสอบสมองตายได้แม่นยำ',
      'What must be confirmed ABSENT before performing brain death tests to avoid false results?',
      ['Family visitors', 'Severe hypothermia or residual sedative/CNS depressant drugs', 'Bloodstream infection', 'Diabetes mellitus'],
      'Hypothermia, shock, and sedative/paralytic effects must be completely excluded before clinical testing.'
    ],
    [22, 8, 1,
      'บทบาทสำคัญของพยาบาลประสานงาน (Transplant Coordinator) คือข้อใด?',
      ['ผ่าตัดอวัยวะด้วยตนเอง', 'เป็นสื่อกลางประสานงานระหว่างญาติ ทีมแพทย์ และศูนย์รับบริจาคอวัยวะ', 'วินิจฉัยสมองตาย', 'เจรจาค่าใช้จ่ายกับญาติผู้รับ'],
      'พยาบาลประสานงานทำหน้าที่จัดการทุกขั้นตอนตั้งแต่การเจรจา ประสานทีม ดูแลผู้บริจาค และการจัดส่งอวัยวะ',
      'What is the primary role of a Transplant Coordinator?',
      ['Perform retrieval surgery personally', 'Coordinate seamlessly between donor families, medical teams, and the Organ Donation Center', 'Diagnose brain death independently', 'Negotiate recipient hospital bills'],
      'Coordinators manage every link from family care and donor stabilization to retrieval logistics.'
    ],
    [23, 10, 2,
      'ในขั้นตอนการแพ็คอวัยวะเพื่อขนส่ง นิยมใช้ถุงพลาสติกปราศจากเชื้อกี่ชั้น?',
      ['1 ชั้น', '2 ชั้น', '3 ชั้น', 'ไม่ต้องใช้ถุง ใช้กล่องโฟมได้เลย'],
      'มาตรฐานความปลอดภัยต้องแพ็คอวัยวะในถุงปราศจากเชื้อ 3 ชั้นพร้อมสารละลายเย็น ก่อนนำลงกล่องน้ำแข็ง',
      'How many sterile plastic bag layers are used when packaging an organ for transport?',
      ['1 layer', '2 layers', '3 layers', 'No bags—place straight in a foam box'],
      'Triple sterile bagging with cold preservation solution guarantees sterility inside the ice cooler.'
    ],
    [24, 17, 3,
      'ผู้ที่ได้รับอวัยวะใหม่ จำเป็นต้องรับประทานยาชนิดใดไปตลอดชีวิต?',
      ['ยาปฏิชีวนะ', 'ยาแก้ปวด', 'ยาลดความดัน', 'ยากดภูมิคุ้มกัน (Immunosuppressants)'],
      'ยากดภูมิคุ้มกันมีความจำเป็นอย่างยิ่งเพื่อป้องกันร่างกายต่อต้านและทำลายอวัยวะที่ปลูกถ่ายใหม่',
      'Which medication must every organ transplant recipient take lifelong?',
      ['Antibiotics', 'Analgesics', 'Antihypertensives only', 'Immunosuppressants'],
      'Immunosuppressants are indispensable to prevent immune rejection of the transplanted organ.'
    ],
    [25, 7, 3,
      'ข้อใดเป็นความเชื่อที่ผิดเกี่ยวกับการบริจาคอวัยวะ?',
      ['สามารถบริจาคได้ทั้งขณะมีชีวิตและหลังเสียชีวิต', 'ศาสนาส่วนใหญ่สนับสนุนการบริจาคอวัยวะ', 'ศพผู้บริจาคจะถูกเย็บตกแต่งอย่างดี', 'ทีมแพทย์จะไม่รักษาผู้ป่วยอย่างเต็มที่หากรู้ว่าเป็นผู้ประสงค์บริจาคอวัยวะ'],
      'เป็นความเชื่อที่ผิดอย่างยิ่ง ทีมแพทย์มีจรรยาบรรณที่จะรักษาชีวิตผู้ป่วยอย่างเต็มที่จนถึงที่สุดเสมอ',
      'Which statement is a MYTH (false belief) about organ donation?',
      ['Donation is possible both while living and after death', 'Major religions support organ donation', 'Donor bodies are restored with dignity', 'Doctors will not try as hard to save a patient’s life if they are a registered donor'],
      'Emergency and ICU teams always make every effort to save a patient’s life regardless of donor registration.'
    ],
    [26, 9, 1,
      'ข้อใดคือตัวชี้วัดการทำงานของตับ (Liver function) เบื้องต้นในผู้บริจาคสมองตาย?',
      ['BUN, Cr', 'AST, ALT, Bilirubin', 'Amylase, Lipase', 'Troponin, CK-MB'],
      'เอนไซม์ตับ (AST, ALT) และค่าบิลิรูบินเป็นตัวชี้วัดสำคัญในการประเมินความสมบูรณ์ของตับ',
      'Which laboratory panel assesses baseline liver function in a brain-dead donor?',
      ['BUN, Cr', 'AST, ALT, Bilirubin', 'Amylase, Lipase', 'Troponin, CK-MB'],
      'Liver enzymes (AST, ALT) and bilirubin are key indicators of donor hepatic integrity.'
    ],
    [27, 7, 2,
      'กิจกรรม "ชีวิตใหม่" (New Life Day) จัดขึ้นเพื่อจุดประสงค์ใด?',
      ['หาทุนเข้าโรงพยาบาล', 'โปรโมทยารักษาโรค', 'เชิดชูเกียรติและรำลึกถึงผู้บริจาคอวัยวะที่เสียสละชีวิต', 'ฉลองให้ทีมแพทย์ผ่าตัด'],
      'กิจกรรมนี้จัดขึ้นเพื่อให้เกียรติและขอบคุณครอบครัวผู้บริจาคที่ได้มอบชีวิตใหม่ให้ผู้อื่น',
      'Why is "New Life Day" organized?',
      ['Raise hospital capital', 'Promote pharmaceutical brands', 'Honor and remember selfless organ donors and their families', 'Celebrate surgical teams only'],
      'New Life Day expresses deep gratitude to donor families who granted others a second chance at life.'
    ],
    [28, 4, 2,
      'ทัศนคติสำคัญที่บุคลากรทางการแพทย์ควรมีต่องานรับบริจาคอวัยวะคืออะไร?',
      ['มองว่าเป็นภาระงานที่เพิ่มขึ้น', 'มองว่าการเจรจาขออวัยวะเป็นการรบกวนญาติ', 'มองว่าเป็นการช่วยเหลือเพื่อนมนุษย์ขั้นสูงสุด และเป็นการให้ที่ยิ่งใหญ่', 'ทำเฉพาะเมื่อมีคำสั่งจากผู้บริหาร'],
      'ทัศนคติเชิงบวกต่อการบริจาคอวัยวะของบุคลากร เป็นกุญแจสำคัญที่ทำให้การเจรจาประสบความสำเร็จ',
      'What core attitude should healthcare professionals hold toward organ donation work?',
      ['View it as extra unwanted burden', 'View family approach as an intrusion', 'View it as the highest act of humanitarian service and giving life', 'Participate only when ordered by executives'],
      'Positive, compassionate clinician attitudes are key to supportive, successful family conversations.'
    ],
    [29, 11, 2,
      'เมื่อต้องสื่อสารกับครอบครัวที่กำลังร้องไห้ฟูมฟาย พยาบาลควรทำสิ่งใด?',
      ['ห้ามไม่ให้ร้องไห้', 'เดินหนีไปทำหน้าที่อื่น', 'อยู่เป็นเพื่อน รับฟังด้วยความเห็นอกเห็นใจ (Active listening & Empathy) และให้เวลาระบาย', 'อธิบายหลักวิชาการแทรกทันที'],
      'การให้ความเห็นอกเห็นใจและให้เวลากับกระบวนการเศร้าโศก (Grief process) เป็นหัวใจสำคัญของ Family care',
      'How should a nurse respond when communicating with a family weeping heavily?',
      ['Tell them to stop crying', 'Walk away to do other tasks', 'Stay beside them with active listening, empathy, and space to grieve', 'Interrupt immediately with technical lectures'],
      'Compassionate presence and giving space to grieve form the heart of Family Care.'
    ],
    [30, 5, 2,
      'ปัจจัยใดที่ใช้พิจารณาความเหมาะสมในการจัดสรร "หัวใจ" นอกเหนือจากหมู่เลือด?',
      ['ฐานะทางการเงิน', 'ระยะทางจากบ้านผู้รับถึงโรงพยาบาล', 'ความเข้ากันได้ของขนาด (Size matching) และน้ำหนักตัว', 'อาชีพของผู้รับ'],
      'หัวใจผู้บริจาคและผู้รับควรมีขนาดและน้ำหนักตัวที่ใกล้เคียงกัน (ไม่ต่างกันเกิน 20-30%)',
      'Which factor is crucial when matching a donor heart besides ABO blood group?',
      ['Financial status', 'Distance from home to hospital', 'Anatomical size matching and body weight compatibility', 'Recipient’s profession'],
      'Donor and recipient body weights should closely match (within ~20-30%) for proper cardiac fit.'
    ],
    [31, 16, 1,
      'การตรวจหาแอนติบอดีและแอนติเจนของเนื้อเยื่อเรียกว่าอะไร?',
      ['Blood typing', 'Tissue Typing (HLA) และ Crossmatch', 'CBC', 'Electrolyte panel'],
      'การทำ Tissue Typing (HLA) มีความสำคัญมากในการจับคู่ผู้บริจาคกับผู้รับเพื่อป้องกันภาวะ Rejection',
      'What is the laboratory test for matching tissue antigens and donor-specific antibodies called?',
      ['Blood typing', 'Tissue Typing (HLA) and Crossmatch', 'Complete Blood Count (CBC)', 'Electrolyte panel'],
      'HLA Tissue Typing and Crossmatching are vital for safe donor-recipient matching to prevent rejection.'
    ],
    [32, 7, 0,
      'หากผู้เสียชีวิตเป็นผู้บริจาคอวัยวะ ญาติจะต้องเสียค่าใช้จ่ายในการผ่าตัดนำอวัยวะออกหรือไม่?',
      ['ญาติผู้บริจาคไม่ต้องเสียค่าใช้จ่ายใดๆ ในกระบวนการผ่าตัดนำอวัยวะออก', 'ญาติผู้บริจาคต้องจ่ายครึ่งหนึ่ง', 'เบิกได้เฉพาะผู้มีสิทธิ์ข้าราชการ', 'ต้องจ่ายทั้งหมด'],
      'ค่าใช้จ่ายในการบำรุงรักษาและการผ่าตัดอวัยวะ สภากาชาดไทยและระบบของรัฐจะเป็นผู้รับผิดชอบทั้งหมด',
      'Do donor families have to pay for the organ procurement surgery?',
      ['No—donor families incur zero cost for organ procurement surgery', 'They must pay half the fee', 'Only civil servants are covered', 'They must pay the full cost'],
      'All donor stabilization and retrieval surgical costs are fully covered by the Thai Red Cross and public system.'
    ],
    [33, 9, 2,
      'พยาบาลไอซียูมีบทบาทในขั้นตอน Early trigger อย่างไร?',
      ['ผ่าตัดอวัยวะ', 'วินิจฉัยสมองตายด้วยตนเอง', 'เฝ้าระวังผู้ป่วยบาดเจ็บทางสมองรุนแรง และแจ้งศูนย์รับบริจาคฯ ทันทีเมื่อผู้ป่วยมีเกณฑ์สงสัยสมองตาย', 'แจ้งญาติให้มารับศพ'],
      'การแจ้งเตือนตั้งแต่เนิ่นๆ (Early trigger) ช่วยให้ทีมมีเวลาเตรียมตัวประเมินและดูแลผู้ป่วยได้อย่างมีประสิทธิภาพ',
      'What is the ICU nurse’s role in the Early Trigger step?',
      ['Perform organ retrieval', 'Certify brain death independently', 'Monitor severe brain injury patients and alert the donation team as soon as brain-death triggers appear', 'Ask relatives to claim the body'],
      'Early trigger alerts enable timely donor evaluation and organ-preserving ICU management.'
    ],
    [34, 11, 2,
      'ในการอธิบายเรื่องสมองตาย ควรใช้คำศัพท์แบบใด?',
      ['ใช้ศัพท์ทางการแพทย์ (Medical Jargon) ให้มากที่สุด', 'ใช้คำเปรียบเทียบที่กำกวม เช่น "ผู้ป่วยหลับลึก"', 'ใช้ภาษาง่ายๆ ชัดเจนตรงไปตรงมา และยืนยันว่าสมองตายคือการเสียชีวิตแล้ว', 'บอกว่าผู้ป่วยยังมีโอกาสรอดถ้าปาฏิหาริย์มีจริง'],
      'ต้องใช้ภาษาที่เข้าใจง่ายและไม่ให้ความหวังที่ผิด เพื่อให้ญาติยอมรับความจริงได้เร็วที่สุด',
      'What language style should clinicians use when explaining brain death to a family?',
      ['Use heavy medical jargon', 'Use ambiguous euphemisms like "deep sleep"', 'Use simple, clear, honest language confirming that brain death means permanent death', 'Say the patient might still recover by a miracle'],
      'Clear, plain, compassionate language prevents false hope and helps families understand reality.'
    ],
    [35, 14, 2,
      'การจัดเก็บอวัยวะ (Organ Procurement) ในห้องผ่าตัด ควรกระทำโดยใคร?',
      ['พยาบาลทั่วไป', 'ศัลยแพทย์ทั่วไปของโรงพยาบาลชุมชน', 'ทีมศัลยแพทย์เฉพาะทางด้านการปลูกถ่ายอวัยวะที่ได้รับการรับรอง', 'นักศึกษาแพทย์ชั้นปีที่ 1'],
      'การนำอวัยวะออกเป็นกระบวนการละเอียดอ่อน ต้องอาศัยทีมศัลยแพทย์เฉพาะทางที่มีประสบการณ์',
      'Who should perform surgical organ procurement in the operating room?',
      ['General ward nurses', 'Community hospital generalists', 'Certified specialist transplant procurement surgical teams', 'First-year medical students'],
      'Organ retrieval is delicate microsurgery performed exclusively by accredited specialist transplant surgeons.'
    ],
    [36, 13, 1,
      'การดูแลผู้ป่วยสมองตาย (Donor management) ที่มีภาวะความดันตก ควรเริ่มให้การรักษาอย่างไร?',
      ['ให้ยากระตุ้นความดันขนาดสูงทันที', 'ให้สารน้ำทางหลอดเลือดดำ (IV Fluid resuscitation) เป็นอันดับแรก', 'งดน้ำงดอาหาร', 'เจาะเลือดทิ้ง'],
      'การให้สารน้ำ (Volume resuscitation) เป็นก้าวแรกที่สำคัญที่สุดในการรักษาความดันตกในผู้บริจาคสมองตาย',
      'What is the first-line intervention for hypotension in a brain-dead donor?',
      ['Start high-dose vasopressors immediately without fluids', 'Intravenous fluid resuscitation (volume replacement) first', 'Keep strictly dry', 'Perform bloodletting'],
      'Restoring intravascular volume with IV fluids is the primary initial step before titrating vasopressors.'
    ],
    [37, 9, 3,
      'ข้อใดไม่ใช่ อวัยวะหลัก (Solid organs) ที่ปลูกถ่ายได้?',
      ['หัวใจ', 'ตับ', 'ไต', 'ผมและเล็บ'],
      'ผมและเล็บไม่ใช่อวัยวะที่นำไปปลูกถ่ายเพื่อช่วยชีวิตได้',
      'Which of the following is NOT a transplantable solid organ?',
      ['Heart', 'Liver', 'Kidney', 'Hair and nails'],
      'Hair and nails are not life-saving transplantable solid organs.'
    ],
    [38, 14, 1,
      'การเตรียมสารละลายเย็นและน้ำแข็งเกล็ดปราศจากเชื้อ เป็นหน้าที่สำคัญของบุคลากรใดในห้องผ่าตัด?',
      ['เจ้าหน้าที่รักษาความปลอดภัย', 'พยาบาลห้องผ่าตัด (Scrub / Circulate Nurse)', 'เจ้าหน้าที่เวชระเบียน', 'พนักงานขับรถ'],
      'พยาบาลห้องผ่าตัดมีบทบาทสำคัญในการจัดการเครื่องมือและความเย็นเพื่อปกป้องอวัยวะจากการขาดเลือด',
      'Who in the operating room is primarily responsible for preparing cold preservation solutions and sterile slush ice?',
      ['Security staff', 'Operating room nurses (Scrub / Circulating Nurse)', 'Medical records clerk', 'Ambulance driver'],
      'Scrub and circulating OR nurses stage sterile slush ice and cold preservation solutions for organ protection.'
    ],
    [39, 12, 2,
      'เมื่อผู้ป่วยเข้าสู่ภาวะสมองตาย ร่างกายจะไม่สามารถทำสิ่งใดได้เองอีกเลย?',
      ['ผลิตปัสสาวะ', 'ย่อยอาหาร', 'ควบคุมอุณหภูมิกายและการหายใจ', 'หลั่งน้ำตา'],
      'ก้านสมองมีหน้าที่ควบคุมสัญญาณชีพพื้นฐาน เมื่อตายลงจะไม่สามารถหายใจเองและควบคุมอุณหภูมิตัวเองได้',
      'Once brain death occurs, which vital functions can the body no longer perform on its own?',
      ['Produce urine', 'Digest food', 'Regulate body temperature and breathe spontaneously', 'Produce tears'],
      'Loss of the hypothalamus and brainstem permanently eliminates spontaneous breathing and thermoregulation.'
    ],
    [40, 1, 1,
      'วัตถุประสงค์ของการรวบรวมข้อมูล Potential Donor ไว้ในระบบคืออะไร?',
      ['เพื่อฟ้องร้องญาติที่ปฏิเสธ', 'เพื่อเป็นฐานข้อมูลในการพัฒนาระบบ วิเคราะห์ปัญหา และวางแผนเชิงรุก', 'เพื่อใช้ในการคำนวณภาษี', 'เพื่อจัดประกวดโรงพยาบาลยอดเยี่ยม'],
      'การมีฐานข้อมูลที่แม่นยำช่วยให้เครือข่ายสามารถหาแนวทางแก้ไขปัญหาอุปสรรคได้อย่างตรงจุด',
      'What is the purpose of compiling Potential Donor data in the hospital registry?',
      ['Sue families who decline', 'Serve as an evidence base for system improvement, gap analysis, and proactive planning', 'Calculate institutional taxes', 'Run hospital popularity contests'],
      'Accurate potential donor registries empower networks to pinpoint barriers and strengthen proactive care.'
    ]
  ];

  function unpackSet(rawList, setId) {
    return rawList.map(function (r, idx) {
      return {
        id: 'S' + setId + '_Q' + String(r[0] || (idx + 1)).padStart(2, '0'),
        setId: setId,
        index: idx,
        moduleId: r[1] || 1,
        answer: r[2],
        qTH: r[3],
        optionsTH: r[4],
        explainTH: r[5],
        qEN: r[6],
        optionsEN: r[7],
        explainEN: r[8],
        reference: 'โครงการ e-Learning เครือข่ายรับบริจาคและปลูกถ่ายอวัยวะ รพ.ราชวิถี (ชุดที่ ' + setId + ')'
      };
    });
  }

  var SET_1 = unpackSet(RAW_SET_1, 1);
  var SET_2 = unpackSet(RAW_SET_2, 2);
  var SET_3 = unpackSet(RAW_SET_3, 3);
  var EXAM_SETS = { 1: SET_1, 2: SET_2, 3: SET_3 };

  function normalizeSetId(val) {
    var n = parseInt(String(val || '').replace(/\D/g, ''), 10);
    return (n === 1 || n === 2 || n === 3) ? n : 0;
  }

  function getUserKey(user) {
    if (!user || typeof user !== 'object') return 'GUEST';
    var raw = String(user.license || user.id || user.email || 'GUEST').trim().toUpperCase();
    return raw || 'GUEST';
  }

  /**
   * Assigns a random exam set (1, 2, or 3) on first Pre-test and locks it to the learner
   * so both Pre-test and Post-test use the exact same set for valid KPI Learning Gain.
   */
  function assignOrGetUserExamSet(user) {
    var existing = user ? normalizeSetId(user.examSetId || user.examSet) : 0;
    var uKey = getUserKey(user);

    if (!existing) {
      try {
        existing = normalizeSetId(localStorage.getItem(LOCAL_SET_PREFIX + uKey));
      } catch (_) {}
    }

    if (!existing) {
      existing = Math.floor(Math.random() * 3) + 1; // Random 1, 2, or 3
    }

    if (user && typeof user === 'object') {
      user.examSetId = existing;
    }
    try {
      localStorage.setItem(LOCAL_SET_PREFIX + uKey, String(existing));
    } catch (_) {}

    return existing;
  }

  function getQuestionsForSet(setId) {
    var sid = normalizeSetId(setId) || 1;
    return (EXAM_SETS[sid] || SET_1).slice();
  }

  function getQuestionsFor(examType, userOrSetId) {
    var sid = 0;
    if (typeof userOrSetId === 'number' || typeof userOrSetId === 'string') {
      sid = normalizeSetId(userOrSetId);
    } else if (userOrSetId && typeof userOrSetId === 'object') {
      sid = assignOrGetUserExamSet(userOrSetId);
    }
    if (!sid) {
      try {
        var savedRaw = localStorage.getItem('rjcloud_user_v2') || localStorage.getItem('rjcloud_user');
        if (savedRaw) sid = assignOrGetUserExamSet(JSON.parse(savedRaw));
      } catch (_) {}
    }
    return getQuestionsForSet(sid || 1);
  }

  function gradeExam(examType, answersMap, questionsOrSetId, passPercent) {
    var bank = Array.isArray(questionsOrSetId) && questionsOrSetId.length > 0
      ? questionsOrSetId
      : getQuestionsFor(examType, questionsOrSetId);
    var pass = Number.isFinite(Number(passPercent)) ? Number(passPercent) : 80;
    var ans = answersMap || {};
    var correct = 0;
    var itemResults = [];

    for (var i = 0; i < bank.length; i++) {
      var q = bank[i];
      var picked = ans[i];
      var isCorrect = picked === q.answer;
      if (isCorrect) correct += 1;
      itemResults.push({
        index: i,
        id: q.id,
        setId: q.setId || 1,
        moduleId: q.moduleId || 1,
        qTH: q.qTH,
        qEN: q.qEN,
        optionsTH: q.optionsTH,
        optionsEN: q.optionsEN,
        picked: picked,
        answer: q.answer,
        isCorrect: isCorrect,
        explainTH: q.explainTH,
        explainEN: q.explainEN,
        reference: q.reference || ''
      });
    }

    var total = Math.max(1, bank.length);
    var pct = Math.round((correct / total) * 100);
    return {
      setId: (bank[0] && bank[0].setId) || 1,
      correct: correct,
      total: total,
      pct: pct,
      scoreStr: correct + '/' + total,
      passed: pct >= pass,
      passPercent: pass,
      itemResults: itemResults
    };
  }

  global.RJCLOUD_EXAM_BANK = {
    version: VERSION,
    SET_COUNT: 3,
    QUESTIONS_PER_SET: 40,
    SET_1: SET_1,
    SET_2: SET_2,
    SET_3: SET_3,
    EXAM_SETS: EXAM_SETS,
    EXAM_BANK_40: SET_1,
    PRETEST_40: SET_1,
    POSTTEST_40: SET_1,
    EXAM_BANK_120: SET_1.concat(SET_2, SET_3),
    normalizeSetId: normalizeSetId,
    assignOrGetUserExamSet: assignOrGetUserExamSet,
    getQuestionsForSet: getQuestionsForSet,
    getQuestionsFor: getQuestionsFor,
    gradeExam: gradeExam
  };
})(typeof window !== 'undefined' ? window : globalThis);
