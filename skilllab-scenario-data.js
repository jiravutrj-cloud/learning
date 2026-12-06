```javascript
/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB SCENARIO DATA & EMOTIONAL AI BRAIN (v2027.61)
 * ----------------------------------------------------------------------------
 * กรณีศึกษา: คุณฌิชา (ภรรยาคุณภัทร อายุ 32 ปี)
 * เหตุการณ์: สามีถูกรถยนต์ชนศีรษะฟาดพื้นขณะข้ามถนนบริเวณที่ทำงาน -> สมองตาย
 * บทบาทผู้ฝึก: พยาบาลประสานงานการปลูกถ่ายอวัยวะ (TC Nurse) รับส่งต่อจาก ICU
 * ============================================================================
 */
(function (global) {
  'use strict';

  const OFFICIAL_CASE = {
    id: 'RJ_NICHA_TC_BD_32M',
    titleTH: 'กรณีศึกษาคุณฌิชา: พยาบาล TC ให้ข้อมูลการบริจาคอวัยวะจากผู้เสียชีวิตภาวะสมองตาย',
    subtitleTH: 'สามีของคุณฌิชา (คุณภัทร อายุ 32 ปี) ถูกรถยนต์ชนศีรษะฟาดพื้นขณะเดินข้ามถนนบริเวณที่ทำงาน แพทย์วินิจฉัยภาวะสมองตายตามหลักการแพทย์ครบถ้วน พยาบาล ICU จึงแจ้งประสานพยาบาล TC เข้าพบคุณฌิชา',
    relativeName: 'คุณฌิชา (ภรรยาคุณภัทร)',
    patientSummary: 'คุณภัทร (ชาย 32 ปี) • ถูกรถยนต์ชนศีรษะฟาดพื้นขณะข้ามถนนบริเวณที่ทำงาน • เลือดออกในสมองรุนแรง (Severe TBI) • คณะแพทย์ 3 ท่านตรวจวินิจฉัยยืนยันภาวะสมองตายครบ 2 ครั้ง ห่างกัน 6 ชม. พร้อม Apnea Test แล้ว • พยาบาล ICU ประสานพยาบาล TC เข้าดูแลและให้ข้อมูลแก่คุณฌิชา (ภรรยา)',
    vimeoPrototypeId: '1250528833'
  };

  const EMOTION_META = {
    SHOCK:    { labelTH: 'ช็อก / ทำใจไม่ทัน',       badgeCls: 'text-amber-200 border-amber-300/40 bg-amber-500/15' },
    CONFUSED: { labelTH: 'สับสนเรื่องสมองตาย',      badgeCls: 'text-indigo-200 border-indigo-300/40 bg-indigo-500/15' },
    GRIEF:    { labelTH: 'โศกเศร้าสะเทือนใจ',      badgeCls: 'text-sky-200 border-sky-300/40 bg-sky-500/15' },
    ANGRY:    { labelTH: 'ตึงเครียด / ตั้งรับสูง',   badgeCls: 'text-rose-200 border-rose-300/45 bg-rose-500/20' },
    CALM:     { labelTH: 'เริ่มสงบและเปิดรับฟัง',    badgeCls: 'text-teal-200 border-teal-300/40 bg-teal-500/15' },
    PEACEFUL: { labelTH: 'สงบซาบซึ้งและเข้าใจ',      badgeCls: 'text-emerald-200 border-emerald-300/45 bg-emerald-500/20' }
  };

  const TRIGGER_WORDS = [
    'ต้องบริจาค', 'รีบตัดสินใจ', 'รีบเซ็น', 'เสียเวลา', 'ไม่ช่วยคนอื่น',
    'เห็นแก่ตัว', 'ยังไงก็ตายแล้ว', 'เดี๋ยวอวัยวะเสื่อม', 'ไม่คุ้ม', 'บังคับ'
  ];

  const TEN_STEPS = [
    {
      step: 1,
      titleTH: 'พยาบาล TC แนะนำตัว สร้างพื้นที่ปลอดภัย และแสดงความเสียใจ (Setting & Empathy)',
      emotion: 'SHOCK',
      cueTH: 'นั่งตัวเกร็ง มือเย็นกำกระดาษทิชชู่แน่น ขอบตาแดงก่ำ เสียงสั่นเครือ',
      relativeLineTH: 'คุณพยาบาลคะ... เมื่อเช้าพี่ภัทรยังยิ้มบอกลาฌิชาไปทำงานอยู่เลยค่ะ แค่ข้ามถนนหน้าออฟฟิศเอง ทำไมรถยนต์ต้องมาชนพี่เขาแรงขนาดนี้... พี่ภัทรหัวฟาดพื้นหนักมากใช่ไหมคะ ฌิชายังตั้งตัวไม่ทันเลยค่ะ',
      hintTH: 'แนะนำตัวในฐานะพยาบาล TC ที่พยาบาล ICU ประสานให้มาดูแล แสดงความเสียใจอย่างอบอุ่น และรับฟังความตกใจของฌิชา (ยังไม่เปิดเรื่องบริจาคอวัยวะ)',
      keywords: ['เสียใจ', 'เข้าใจ', 'พยาบาล', 'พัก', 'อยู่เป็นเพื่อน', 'กะทันหัน', 'ดูแล', 'รับฟัง', 'tc', 'ประสาน']
    },
    {
      step: 2,
      titleTH: 'รับฟังและประเมินความเข้าใจของฌิชาหลังแพทย์แจ้งข่าว (Perception)',
      emotion: 'CONFUSED',
      cueTH: 'เงยหน้าขึ้นมองพยาบาล TC แววตาสับสนปนหวังริบหรี่',
      relativeLineTH: 'เมื่อกี้คุณหมอในห้อง ICU พูดคำว่า “สมองตาย” กับฌิชาค่ะ... แต่ตอนนั้นหูมันอื้อไปหมดเลย ฌิชาฟังไม่รู้เรื่องจริงๆ ค่ะ ตกลงมันหมายความว่าพี่ภัทรแค่หลับลึกเหมือนคนโคม่า หรือว่าอาการหนักขนาดไหนกันแน่คะ?',
      hintTH: 'สะท้อนความรู้สึกสับสนอย่างอ่อนโยน ยืนยันว่าเข้าใจที่รับข้อมูลพร้อมกันไม่ไหว และเตรียมอธิบายเรื่องภาวะสมองตายด้วยภาษาที่เข้าใจง่าย',
      keywords: ['เข้าใจ', 'สับสน', 'ค่อยๆ', 'อธิบาย', 'สมองตาย', 'คุณหมอ', 'ชัดเจน', 'ไม่เป็นไร']
    },
    {
      step: 3,
      titleTH: 'อธิบายภาวะสมองตายและเครื่องช่วยหายใจตามหลักการแพทย์ (Clinical Clarity)',
      emotion: 'CONFUSED',
      cueTH: 'ยกมือขึ้นกุมหน้าอก เสียงสั่นเหมือนพยายามหาเหตุผลมายึดเหนี่ยว',
      relativeLineTH: 'แต่เมื่อสักครู่ฌิชาเพิ่งเข้าไปจับมือพี่ภัทรมาค่ะ ตัวพี่เขายังอุ่นๆ อยู่เลย หน้าอกก็ยังขยับขึ้นลง แล้วหน้าจอก็ยังมีชีพจรเต้นอยู่... แบบนี้จะบอกว่าพี่เขาไปแล้วได้ยังไงคะ ยังมีปาฏิหาริย์ให้ฟื้นไหมคะ?',
      hintTH: 'อธิบายตรงไปตรงมาด้วยความอ่อนโยนว่า คณะแพทย์ 3 ท่านตรวจยืนยันครบ 2 ครั้งแล้วว่าก้านสมองหยุดทำงานถาวร (เสียชีวิตทางการแพทย์แล้ว ไม่ใช่โคม่า) ที่เห็นหน้าอกขยับและหัวใจเต้นเกิดจากเครื่องช่วยหายใจและยากระตุ้นชั่วคราว',
      keywords: ['ก้านสมอง', 'ถาวร', 'แพทย์', 'เครื่องช่วยหายใจ', 'เสียชีวิต', 'ไม่ใช่โคม่า', 'ยืนยัน', 'ไม่สามารถฟื้น', 'ชั่วคราว']
    },
    {
      step: 4,
      titleTH: 'ยึดหลัก Decoupling และให้พื้นที่ความเงียบเยียวยา (Decoupling & Silence)',
      emotion: 'GRIEF',
      cueTH: 'ไหล่สั่น น้ำตาไหลอาบแก้ม ก้มหน้าลงซบฝ่ามือ สะอื้นเบาๆ',
      relativeLineTH: 'ฮึก... แปลว่าพี่ภัทร... ไม่อยู่กับฌิชาแล้วจริงๆ เหรอคะคุณพยาบาล... เย็นนี้เรายังนัดกันไว้เลยว่าจะไปทานข้าวด้วยกัน... ฌิชาไม่รู้จะโทรบอกแม่พี่ภัทรยังไงดีค่ะ...',
      hintTH: 'แนะนำกดปุ่ม “🤫 เงียบ 2.5s” ก่อนพูด เพื่อให้พื้นที่ฌิชาร้องไห้ ย้ำว่าทีม ICU ช่วยชีวิตคุณภัทรสุดความสามารถแล้ว และยังไม่เร่งถามเรื่องบริจาค',
      keywords: ['ร้องไห้', 'เต็มที่', 'สุดความสามารถ', 'เป็นเพื่อน', 'ไม่เร่ง', 'แม่', 'พัก', 'อยู่ข้าง', 'เสียใจ']
    },
    {
      step: 5,
      titleTH: 'เปิดทางเลือกการบริจาคอวัยวะอย่างอ่อนโยนเชื่อมโยงคุณค่า (Gentle Option Framing)',
      emotion: 'CALM',
      cueTH: 'ค่อยๆ เช็ดน้ำตา สูดลมหายใจเข้าลึกขึ้น แววตามีความอบอุ่นเมื่อนึกถึงสามี',
      relativeLineTH: 'ขอบคุณคุณพยาบาลมากนะคะที่นั่งรอแล้วก็ไม่เร่งฌิชาเลย... พี่ภัทรเป็นคนดีมากค่ะ ขี้สงสาร ชอบช่วยเหลือเพื่อนที่ทำงานตลอด ฌิชาอยากทำให้ดีที่สุดเป็นครั้งสุดท้ายให้พี่เขาค่ะ',
      hintTH: 'ชื่นชมความเมตตาของคุณภัทรอย่างจริงใจ แล้วค่อยเสนอการบริจาคอวัยวะเป็น “อีกหนึ่งทางเลือกแห่งบุญกุศล” โดยถามว่าคุณภัทรเคยพูดเรื่องนี้ไว้บ้างไหม',
      keywords: ['ทางเลือก', 'บริจาค', 'อวัยวะ', 'บุญ', 'ต่อชีวิต', 'เคยพูด', 'ความตั้งใจ', 'เมตตา', 'กุศล']
    },
    {
      step: 6,
      titleTH: 'คลายความกังวลเรื่องความสมบูรณ์ของร่างและพิธีศพ (Body Dignity)',
      emotion: 'CONFUSED',
      cueTH: 'ขมวดคิ้วเล็กน้อย มองมือตัวเองด้วยความกังวลใจ',
      relativeLineTH: 'พี่เขาเคยพูดเล่นๆ นะคะว่าถ้าช่วยใครได้ก็อยากช่วย... แต่ฌิชากลัวค่ะ ถ้าบริจาคอวัยวะไปแล้ว ร่างกายพี่ภัทรจะเสียรูปหรือมีแผลน่ากลัวจนแต่งตัว รดน้ำศพ หรือจัดงานศพไม่ได้ไหมคะ?',
      hintTH: 'ยืนยันว่าทีมศัลยแพทย์ผ่าตัดด้วยความเคารพสูงสุด เย็บปิดแผลและตกแต่งร่างอย่างประณีตสมเกียรติ สามารถแต่งชุดสูท รดน้ำศพ และประกอบพิธีทางศาสนาได้ตามปกติ',
      keywords: ['ศัลยแพทย์', 'ประณีต', 'สมเกียรติ', 'เย็บ', 'เรียบร้อย', 'รดน้ำศพ', 'ศาสนา', 'ปกติ', 'แต่งตัว']
    },
    {
      step: 7,
      titleTH: 'ชี้แจงความโปร่งใส มาตรฐานสภากาชาดไทย และค่าใช้จ่าย (Transparency & Ethics)',
      emotion: 'ANGRY',
      cueTH: 'สีหน้าจริงจังและตึงเครียดขึ้นเล็กน้อย น้ำเสียงมีแววปกป้องศักดิ์ศรีสามี',
      relativeLineTH: 'ขอถามตรงๆ นะคะคุณพยาบาล... ครอบครัวฌิชาต้องจ่ายค่าผ่าตัดเพิ่มไหมคะ? แล้วเราจะมั่นใจได้ยังไงว่าอวัยวะของพี่ภัทรจะไปช่วยคนป่วยที่รอจริงๆ ไม่ใช่เอาไปให้คนมีเส้นสายหรือขายกัน',
      hintTH: 'ตอบอย่างหนักแน่นและให้เกียรติว่า ไม่มีค่าใช้จ่ายเพิ่มเติมใดๆ และทุกขั้นตอนจัดสรรโดยศูนย์รับบริจาคอวัยวะสภากาชาดไทย ตามระบบคิวและความเข้ากันได้ทางการแพทย์ โปร่งใสและผิดกฎหมายหากซื้อขาย',
      keywords: ['ไม่มีค่าใช้จ่าย', 'ฟรี', 'สภากาชาด', 'โปร่งใส', 'ระบบคิว', 'กฎหมาย', 'ตรวจสอบ', 'ไม่เสียค่า']
    },
    {
      step: 8,
      titleTH: 'โอบรับความเชื่อญาติผู้ใหญ่และคุณค่าทางจิตวิญญาณ (Spiritual & Meaning)',
      emotion: 'CALM',
      cueTH: 'ถอนหายใจเบาๆ น้ำเสียงอ่อนลงแต่ยังลังเลเรื่องผู้ใหญ่ในบ้าน',
      relativeLineTH: 'ฌิชาโล่งใจขึ้นเยอะเลยค่ะเรื่องสภากาชาด... แต่คุณแม่พี่ภัทรค่อนข้างถือเรื่องความเชื่อค่ะ ท่านอาจกลัวว่าถ้าให้อวัยวะคนอื่นไป ชาติหน้าลูกชายจะเกิดมาไม่ครบสามสิบสอง ฌิชาควรอธิบายให้ท่านสบายใจยังไงดีคะ?',
      hintTH: 'เคารพความรู้สึกของคุณแม่สามี แบ่งปันมุมมองว่าการบริจาคอวัยวะคือ “มหาทานบารมี” อันยิ่งใหญ่ที่ต่อชีวิตได้สูงสุดถึง 8 ชีวิต และย้ำว่าขึ้นอยู่กับความสบายใจของครอบครัว',
      keywords: ['มหาทาน', 'บุญ', '8 ชีวิต', 'ความเชื่อ', 'สบายใจ', 'ศาสนา', 'เคารพ', 'แม่', 'ช่วยคุย']
    },
    {
      step: 9,
      titleTH: 'อธิบายขั้นตอน ระยะเวลา และการกล่าวลาอย่างสมเกียรติ (Process & Timeline)',
      emotion: 'CALM',
      cueTH: 'พยักหน้ารับช้าๆ สีหน้าสงบและตั้งใจฟังรายละเอียด',
      relativeLineTH: 'ถ้าฌิชากับคุณแม่ตกลงร่วมกัน ขั้นตอนต่อจากนี้ต้องใช้เวลานานไหมคะ แล้วพวกเราจะได้เข้าไปกอดลา จับมือพี่ภัทรก่อนเข้าห้องผ่าตัด และรับร่างพี่กลับวัดเมื่อไหร่คะ?',
      hintTH: 'อธิบายขั้นตอนตรวจความเข้ากันได้ การดูแลสภาพร่างกาย การเปิดเวลาให้ครอบครัวกอดลาอย่างเต็มที่ และระยะเวลาส่งมอบร่างประมาณ 12–24 ชั่วโมงพร้อมเกียรติบัตรเชิดชูเกียรติ',
      keywords: ['กล่าวลา', 'จับมือ', 'เวลา', 'ชั่วโมง', 'ห้องผ่าตัด', 'ส่งมอบร่าง', 'เกียรติบัตร', 'สภากาชาด', 'ประสาน']
    },
    {
      step: 10,
      titleTH: 'เคารพสิทธิ์การตัดสินใจอย่างอิสระและดูแลเคียงข้างจนถึงที่สุด (Family Autonomy)',
      emotion: 'PEACEFUL',
      cueTH: 'เช็ดน้ำตาครั้งสุดท้าย มองพยาบาล TC ด้วยแววตาซาบซึ้งและสงบลงมาก',
      relativeLineTH: 'ขอบคุณคุณพยาบาล TC มากจริงๆ นะคะ ที่อธิบายทุกอย่างด้วยหัวใจและไม่กดดันฌิชาเลย... ตอนนี้ใจฌิชานิ่งขึ้นมากแล้ว ขอฌิชาเดินออกไปคุยกับคุณแม่และน้องสาวของพี่ภัทรสักครู่นะคะ',
      hintTH: 'ยืนยันเคารพทุกการตัดสินใจของครอบครัว 100% ไม่ว่าจะยินยอม ขอเวลาเพิ่ม หรือไม่ยินยอม ทีมแพทย์และพยาบาลจะดูแลคุณภัทรและครอบครัวอย่างดีที่สุดเสมอ',
      keywords: ['เคารพ', 'ตัดสินใจ', 'ปรึกษา', 'ไม่ว่า', 'ดูแล', 'เต็มที่', 'สมเกียรติ', 'ยินดี', 'ขอบคุณ']
    }
  ];

  const DECISION_OUTCOMES = {
    CONSENT: {
      code: 'CONSENT',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ยินยอมบริจาคอวัยวะด้วยความสงบและภาคภูมิใจ',
      cueTH: 'จับมือพยาบาล TC เบาๆ น้ำตาไหลด้วยความตื้นตันปนสงบใจ',
      speechTH: 'ฌิชาคุยกับคุณแม่และครอบครัวเรียบร้อยแล้วค่ะ พวกเราเชื่อว่าถ้าพี่ภัทรรับรู้ได้ พี่เขาคงภูมิใจมากที่ได้ช่วยต่อชีวิตให้คนอื่นอีกหลายครอบครัวเป็นครั้งสุดท้าย พวกเรายินยอมบริจาคอวัยวะของพี่ภัทรค่ะ ขอบคุณคุณพยาบาลมากจริงๆ ที่ดูแลหัวใจพวกเราอย่างอ่อนโยน'
    },
    THINKING: {
      code: 'THINKING',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ขอเวลาปรึกษาญาติผู้ใหญ่อีกสักครู่ (เปิดใจและไว้วางใจ)',
      cueTH: 'พยักหน้าช้าๆ สีหน้าคลายกังวลลงมาก',
      speechTH: 'ขอบคุณคุณพยาบาลมากนะคะที่อธิบายทุกอย่างชัดเจนและให้เกียรติพี่ภัทรกับครอบครัวเราขนาดนี้ ตอนนี้ฌิชาและคุณแม่สบายใจขึ้นมากแล้ว ขอเวลาคุยรายละเอียดกับพี่ชายอีกสักครู่แล้วจะรีบแจ้งคำตอบนะคะ'
    },
    DECLINE: {
      code: 'DECLINE',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ยังไม่พร้อมบริจาค (พยาบาล TC เคารพสิทธิ์ 100%)',
      cueTH: 'ยกมือไหว้ขอบคุณด้วยความสุภาพ แม้ยังมีแววตาโศกเศร้า',
      speechTH: 'ขอบคุณคุณพยาบาลมากนะคะที่อยู่เป็นเพื่อนและช่วยอธิบายอย่างใจเย็น ฌิชากับคุณแม่คุยกันแล้ว พวกเรายังทำใจไม่ได้และขอเก็บร่างพี่ภัทรไว้ครบถ้วนในครั้งนี้ค่ะ ขอบคุณที่เข้าใจและเคารพการตัดสินใจของพวกเรานะคะ'
    }
  };

  const RADAR_AXES = [
    { key: 'empathy',    labelTH: 'ความเห็นอกเห็นใจ (Empathy)',        shortTH: 'Empathy',    color: '#f472b6' },
    { key: 'clarity',    labelTH: 'ความชัดเจนทางคลินิก (Clarity)',     shortTH: 'Clarity',    color: '#38bdf8' },
    { key: 'decoupling', labelTH: 'หลัก Decoupling & ความเงียบ',       shortTH: 'Decoupling', color: '#2dd4bf' },
    { key: 'ethics',     labelTH: 'จริยธรรมและความโปร่งใส (Ethics)',   shortTH: 'Ethics',     color: '#fbbf24' },
    { key: 'autonomy',   labelTH: 'เคารพสิทธิ์การตัดสินใจ (Autonomy)', shortTH: 'Autonomy',   color: '#a78bfa' }
  ];

  function analyzeClinicianTurn(text, curStepNum) {
    const low = String(text || '').toLowerCase();
    const hitsTrigger = TRIGGER_WORDS.filter(function (w) { return low.includes(w); });
    const mentionsDonation = /(บริจาค|อวัยวะ|ต่อชีวิต|สภากาชาด|ดวงตา|ไต|หัวใจให้คนอื่น)/.test(low);
    const hasEmpathy = /(เสียใจ|เข้าใจ|ร้องไห้|อยู่เป็นเพื่อน|อยู่ข้าง|กอด|ไม่เร่ง|ค่อยๆ|ทำใจ|กะทันหัน|ตกใจ|เหนื่อย|พัก)/.test(low);
    const hasMedicalJargonOnly = /(brainstem|apnea|gcs|coma|reflex)/.test(low) && !/(หยุดทำงานถาวร|เสียชีวิต|ไม่ฟื้น|เครื่องช่วยหายใจ)/.test(low);
    const explainsBD = /(สมองตาย|ก้านสมอง|หยุดทำงานถาวร|เสียชีวิต|ไม่ฟื้น|เครื่องช่วยหายใจ|ไม่ใช่โคม่า|3 ท่าน|2 ครั้ง)/.test(low);
    const prematureDonation = mentionsDonation && curStepNum <= 3;
    return { hitsTrigger, mentionsDonation, hasEmpathy, hasMedicalJargonOnly, explainsBD, prematureDonation };
  }

  function buildDynamicNichaFallback(userText, curStep, nextStep, analysis, difficultyId, recentSilence) {
    if (analysis.hitsTrigger.length > 0 || analysis.prematureDonation) {
      const prefix = analysis.prematureDonation
        ? 'เดี๋ยวนะคะคุณพยาบาล... ทำไมรีบพูดเรื่องบริจาคอวัยวะตอนนี้ล่ะคะ?! ฌิชายังไม่ทันเข้าใจเลยด้วยซ้ำว่าพี่ภัทรเป็นยังไง เมื่อกี้จับมือพี่เขายังอุ่นอยู่เลยนะคะ...'
        : 'คุณพยาบาลคะ... คำพูดเมื่อกี๊มันทำให้ฌิชารู้สึกเหมือนถูกเร่งรัดเลยค่ะ ฌิชาเพิ่งสูญเสียสามีไปกะทันหันนะคะ ขอเวลาให้ฌิชาหายใจบ้างได้ไหมคะ...';
      return {
        emotion: 'ANGRY',
        cue: 'ชะงักตัวถอยเล็กน้อย ขมวดคิ้ว น้ำเสียงสั่นเครือปนตึงเครียด',
        reply: prefix + ' ' + (nextStep.step <= 4 ? nextStep.relativeLineTH : 'ช่วยอธิบายให้ฌิชาเข้าใจด้วยความใจเย็นก่อนได้ไหมคะ?')
      };
    }

    if (analysis.hasMedicalJargonOnly && curStep.step <= 3) {
      return {
        emotion: 'CONFUSED',
        cue: 'ขมวดคิ้ว น้ำตาคลอ ส่ายหน้าช้าๆ อย่างสับสน',
        reply: 'คุณพยาบาลคะ... ศัพท์ภาษาอังกฤษพวกนั้นฌิชาฟังไม่เข้าใจเลยค่ะ หัวมันตื้อไปหมดแล้ว สรุปภาษาธรรมดาให้ฌิชาฟังได้ไหมคะ... ' + nextStep.relativeLineTH
      };
    }

    let bridge = '';
    if (recentSilence && curStep.step >= 3 && curStep.step <= 5) {
      bridge = 'ขอบคุณนะคะที่ยอมนั่งเงียบๆ อยู่เป็นเพื่อน ฌิชาค่อยหายใจออกหน่อยค่ะ... ';
    } else if (analysis.hasEmpathy) {
      const warmBridges = [
        'ขอบคุณนะคะคุณพยาบาลที่เข้าใจความรู้สึกฌิชา... ',
        'ได้ยินคุณพยาบาลพูดแบบนี้ ฌิชารู้สึกอบอุ่นใจขึ้นมานิดนึงค่ะ... ',
        'ขอบคุณนะคะที่ไม่เร่งแล้วก็รับฟังฌิชา... '
      ];
      bridge = warmBridges[(curStep.step + userText.length) % warmBridges.length];
    } else if (analysis.explainsBD) {
      bridge = 'คุณพยาบาลอธิบายแบบนี้ ฌิชาพอจะเริ่มเข้าใจความจริงขึ้นมาบ้างแล้วค่ะ... แม้มันจะเจ็บมากก็ตาม... ';
    } else if (userText.length < 18) {
      bridge = difficultyId === 'hard'
        ? 'ค่ะ... แต่ฌิชายังกังวลอยู่หลายอย่างเลยค่ะคุณพยาบาล '
        : 'ค่ะคุณพยาบาล... ';
    }

    return {
      emotion: nextStep.emotion,
      cue: nextStep.cueTH,
      reply: bridge + nextStep.relativeLineTH
    };
  }

  function buildNichaGeminiPrompt(ctx) {
    const recentLog = (ctx.history || []).slice(-6).map(function (m) {
      return (m.role === 'user' ? 'พยาบาล TC' : 'คุณฌิชา') + ': ' + m.text;
    }).join('\n');

    const signalText = ctx.analysis.prematureDonation
      ? 'รีบพูดเรื่องบริจาคเร็วเกินไปก่อนเข้าใจภาวะสมองตาย!'
      : (ctx.analysis.hitsTrigger.length > 0
          ? 'ใช้คำกดดัน (' + ctx.analysis.hitsTrigger.join(', ') + ')'
          : (ctx.analysis.hasEmpathy ? 'แสดงความเห็นอกเห็นใจดี' : 'ให้ข้อมูลทั่วไป'));

    return [
      'คุณกำลังแสดงบทบาทสมมติเป็น "คุณฌิชา" (อายุ 29 ปี) ภรรยาของ "คุณภัทร" (อายุ 32 ปี) ในห้องฝึกสื่อสารคลินิก AI Skill Lab ของโรงพยาบาลราชวิถี',
      '',
      'ข้อมูลเหตุการณ์จริง:',
      '- เมื่อช่วงเที่ยง คุณภัทรกำลังเดินข้ามถนนบริเวณที่ทำงานแล้วถูกรถยนต์ชนอย่างแรงจนศีรษะฟาดพื้น',
      '- คณะแพทย์ 3 ท่านตรวจวินิจฉัยตามหลักการแพทย์ครบ 2 ครั้งแล้วว่าคุณภัทรอยู่ใน "ภาวะสมองตาย"',
      '- พยาบาล ICU จึงประสาน "พยาบาล TC (Transplant Coordinator)" เข้ามาดูแลจิตใจและให้ข้อมูลเรื่องการบริจาคอวัยวะจากผู้เสียชีวิตภาวะสมองตายแก่คุณฌิชา',
      '- ระดับความยาก: ' + (ctx.difficultyId === 'hard' ? 'โหมดท้าทาย (อารมณ์เข้มข้น ซักถามลึก ไวต่อคำกดดันมาก)' : 'โหมดมาตรฐาน (โศกเศร้า สับสน แต่เปิดใจเมื่อได้รับความเมตตาและคำอธิบายที่ชัดเจน)'),
      '- ระดับความไว้วางใจปัจจุบัน: ' + ctx.trustScore + '/100 | เพิ่งได้รับความเงียบเยียวยา: ' + (ctx.recentSilence ? 'ใช่' : 'ไม่ใช่'),
      '- สัญญาณที่ตรวจพบจากคำพูดล่าสุดของพยาบาล TC: ' + signalText,
      '',
      'ประวัติการสนทนาล่าสุด:',
      recentLog,
      'พยาบาล TC (สเต็ป ' + ctx.curStep.step + '): ' + ctx.userText,
      '',
      'กติกาการตอบให้สมจริงเหมือนมนุษย์ 100% (ห้ามตอบแบบหุ่นยนต์เด็ดขาด):',
      '1. ตอบรับความรู้สึกหรือเนื้อหาที่พยาบาล TC เพิ่งพูดถึงจริงๆ ก่อน ด้วยภาษาพูดคนไทยธรรมชาติ มีคำอุทาน/จังหวะหายใจสมจริง เช่น "ฮึก...", "คุณพยาบาลคะ...", "เดี๋ยวนะคะ..."',
      '2. จากนั้นค่อยเชื่อมโยงอย่างเป็นธรรมชาติเข้าสู่ข้อสงสัยหลักของสเต็ปที่ ' + ctx.nextStep.step + ' (' + ctx.nextStep.titleTH + ') แนวทางอ้างอิง: "' + ctx.nextStep.relativeLineTH + '"',
      '3. ความยาว 2-3 ประโยคกระชับ อารมณ์ต่อเนื่องตามบริบทจริง ห้ามพูดเป็นข้อๆ ห้ามพูดเหมือนบทความแพทย์',
      '4. ตอบกลับเป็น JSON เท่านั้นในรูปแบบ:',
      '{"reply":"คำพูดภาษาไทยของคุณฌิชาเท่านั้น (ไม่มีวงเล็บภาษากายปนในคำพูด)","cue":"ภาษากายสั้นๆ 1 บรรทัด","emotion":"SHOCK|CONFUSED|GRIEF|ANGRY|CALM|PEACEFUL"}'
    ].join('\n');
  }

  function parseNichaAiJson(rawText) {
    const str = String(rawText || '').trim();
    if (!str) return null;
    const jsonMatch = str.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const obj = JSON.parse(jsonMatch[0]);
        if (obj && typeof obj.reply === 'string' && obj.reply.trim().length >= 8) {
          return {
            reply: obj.reply.trim().replace(/^["“]+|["”]+$/g, ''),
            cue: typeof obj.cue === 'string' ? obj.cue.trim() : '',
            emotion: EMOTION_META[obj.emotion] ? obj.emotion : null
          };
        }
      } catch (_) {}
    }
    if (str.length >= 12 && str.length <= 420 && !str.startsWith('{')) {
      return { reply: str.replace(/^["“]+|["”]+$/g, ''), cue: '', emotion: null };
    }
    return null;
  }

  function resolveFinalDecision(params) {
    const threshold = params.difficultyId === 'hard' ? 76 : 70;
    if (params.nextTrust >= threshold && params.matchedCount >= 6 && params.totalTriggers <= 1) {
      return DECISION_OUTCOMES.CONSENT;
    }
    if (params.nextTrust >= 52 && params.matchedCount >= 4) {
      return DECISION_OUTCOMES.THINKING;
    }
    return DECISION_OUTCOMES.DECLINE;
  }

  function evaluateFiveAxisDebrief(params) {
    const matched = params.matchedStepIds || [];
    const coverage = matched.length / 10;
    const clamp = function (v) { return Math.max(40, Math.min(100, Math.round(v))); };
    const silenceBonus = Math.min(12, (params.silenceCount || 0) * 4);
    const triggerPenalty = (params.triggerTotal || 0) * 8;

    const empathy = clamp(54 + coverage * 32 + silenceBonus - triggerPenalty * 0.8 + ((params.trustScore || 50) - 50) * 0.28);
    const clarity = clamp(52 + (matched.includes(3) ? 18 : 4) + (matched.includes(9) ? 14 : 4) + coverage * 16);
    const decoupling = clamp(50 + (matched.includes(4) ? 20 : 4) + (matched.includes(5) ? 14 : 4) + silenceBonus * 0.8 - triggerPenalty * 0.6);
    const ethics = clamp(54 + (matched.includes(6) ? 16 : 4) + (matched.includes(8) ? 16 : 4) + coverage * 14 - triggerPenalty * 0.5);
    const autonomy = clamp(52 + (matched.includes(10) ? 20 : 6) + (matched.includes(7) ? 12 : 4) + coverage * 14 - triggerPenalty);

    const radar = [
      { key: 'empathy', value: empathy },
      { key: 'clarity', value: clarity },
      { key: 'decoupling', value: decoupling },
      { key: 'ethics', value: ethics },
      { key: 'autonomy', value: autonomy }
    ];
    const score = Math.round((empathy + clarity + decoupling + ethics + autonomy) / 5);
    const userMsgs = (params.messages || []).filter(function (m) { return m.role === 'user'; });
    const longestMsg = userMsgs.slice().sort(function (a, b) { return b.text.length - a.text.length; })[0];

    return {
      score: score,
      decision: params.finalDecision || DECISION_OUTCOMES.THINKING,
      radar: radar,
      summary: score >= 85
        ? 'ยอดเยี่ยมมากค่ะ! ท่านปฏิบัติบทบาทพยาบาล TC ได้อย่างอบอุ่นและเป็นมืออาชีพ ครบทั้งการโอบรับความช็อกของฌิชา อธิบายภาวะสมองตายชัดเจน ยึดหลัก Decoupling และเคารพการตัดสินใจของครอบครัวอย่างสมเกียรติ'
        : 'ทำได้ดีมากค่ะ ท่านสามารถประคองจิตใจคุณฌิชาและให้ข้อมูลสำคัญได้อย่างใจเย็น การเพิ่มจังหวะเว้นความเงียบ 2.5 วินาทีและการหลีกเลี่ยงถ้อยคำที่เร่งรัดจะช่วยยกระดับความไว้วางใจได้มากยิ่งขึ้นค่ะ',
      goldenMoment: longestMsg ? '“' + longestMsg.text + '”' : 'ท่านรับฟังคุณฌิชาอย่างอ่อนโยนและให้เกียรติคุณภัทรในทุกขั้นตอนค่ะ',
      turningPoint: (params.triggerTotal || 0) > 0
        ? 'พบจังหวะที่สร้างแรงกดดันหรือเร่งเปิดประเด็น ' + params.triggerTotal + ' ครั้ง แนะนำยึดหลัก Decoupling ให้ญาติเข้าใจภาวะสมองตายและมีพื้นที่เสียใจก่อนเสนอทางเลือกค่ะ'
        : ((params.silenceCount || 0) === 0
            ? 'แนะนำทดลองใช้ปุ่ม “🤫 เงียบ 2.5s” ในช่วงที่ฌิชาร้องไห้ (สเต็ป 4) เพื่อให้พื้นที่เยียวยาทางอารมณ์อย่างแท้จริงค่ะ'
            : 'รักษาสมดุลระหว่างความแม่นยำทางการแพทย์และความอ่อนโยนของพยาบาล TC ได้ดีเยี่ยมค่ะ')
    };
  }

  global.RJCLOUD_SKILLLAB_SCENARIO = {
    version: '2027.61',
    OFFICIAL_CASE: OFFICIAL_CASE,
    EMOTION_META: EMOTION_META,
    TRIGGER_WORDS: TRIGGER_WORDS,
    TEN_STEPS: TEN_STEPS,
    DECISION_OUTCOMES: DECISION_OUTCOMES,
    RADAR_AXES: RADAR_AXES,
    analyzeClinicianTurn: analyzeClinicianTurn,
    buildDynamicNichaFallback: buildDynamicNichaFallback,
    buildNichaGeminiPrompt: buildNichaGeminiPrompt,
    parseNichaAiJson: parseNichaAiJson,
    resolveFinalDecision: resolveFinalDecision,
    evaluateFiveAxisDebrief: evaluateFiveAxisDebrief
  };
})(typeof window !== 'undefined' ? window : globalThis);
```
