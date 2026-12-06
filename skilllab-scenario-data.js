/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB SCENARIO DATA & MULTIDISCIPLINARY AI BRAIN
 * Version: 2027.69
 * ----------------------------------------------------------------------------
 * - ผู้เรียน: บุคลากรสหวิชาชีพ (แพทย์, พยาบาล, พยาบาล TC, นักสังคมสงเคราะห์,
 *   นักจิตวิทยา, เภสัชกร, นักกายภาพบำบัด, เทคนิคการแพทย์ ฯลฯ)
 * - คุณฌิชาเริ่มต้นถาม "คุณคือใครคะ" เพื่อจดจำชื่อและอาชีพที่ผู้เรียนแนะนำตัว
 *   แล้วใช้เรียกตลอดการสนทนา (หากยังไม่ทราบจะเรียกว่า "คุณ")
 * - ระบบฐานข้อมูลสหวิชาชีพ + ระบบตรวจจับความรู้ที่ผู้เรียนพูดมา เพื่อ "ถามย้อนกลับ"
 *   ด้วยความสงสัยในมุมมองญาติที่ไม่รู้ ไม่ใช่แค่รอถูกถามแล้วตอบ
 * - อัปเดตพร็อพห้องสนทนาเป็น "กาแฟ" และลิงก์วิดีโอ Vimeo ID: 1248608457
 * ============================================================================
 */
(function (global) {
  'use strict';

  const OFFICIAL_CASE = {
    id: 'RJ_NICHA_MDT_BD_32M',
    titleTH: 'กรณีศึกษาคุณฌิชา: ทีมสหวิชาชีพสื่อสารและให้ข้อมูลการบริจาคอวัยวะจากผู้เสียชีวิตภาวะสมองตาย',
    subtitleTH: 'สามีของคุณฌิชา (คุณภัทร อายุ 32 ปี) ถูกรถยนต์ชนศีรษะฟาดพื้นขณะเดินข้ามถนนบริเวณที่ทำงาน แพทย์วินิจฉัยภาวะสมองตายตามหลักการแพทย์ครบถ้วน พยาบาล ICU จึงแจ้งประสานทีมสหวิชาชีพเข้าดูแลและให้ข้อมูลแก่คุณฌิชา',
    relativeName: 'คุณฌิชา (ภรรยาคุณภัทร)',
    patientSummary: 'คุณภัทร (ชาย 32 ปี) • ถูกรถยนต์ชนศีรษะฟาดพื้นขณะข้ามถนนบริเวณที่ทำงาน • เลือดออกในสมองรุนแรง (Severe TBI) • คณะแพทย์ 3 ท่านตรวจวินิจฉัยยืนยันภาวะสมองตายครบ 2 ครั้ง ห่างกัน 6 ชม. พร้อม Apnea Test แล้ว • พยาบาล ICU ประสานทีมสหวิชาชีพ (ผู้เรียนรับบทตามวิชาชีพของตน) เข้าพบคุณฌิชา (ภรรยา)',
    vimeoPrototypeId: '1248608457'
  };

  const EMOTION_META = {
    SHOCK:    { labelTH: 'ช็อก / ทำใจไม่ทัน',       labelEN: 'Shocked',   badgeCls: 'text-amber-200 border-amber-300/40 bg-amber-500/15' },
    CONFUSED: { labelTH: 'สับสนเรื่องสมองตาย',      labelEN: 'Confused',  badgeCls: 'text-indigo-200 border-indigo-300/40 bg-indigo-500/15' },
    GRIEF:    { labelTH: 'โศกเศร้าสะเทือนใจ',      labelEN: 'Grieving',  badgeCls: 'text-sky-200 border-sky-300/40 bg-sky-500/15' },
    ANGRY:    { labelTH: 'ตึงเครียด / ตั้งรับสูง',   labelEN: 'Defensive', badgeCls: 'text-rose-200 border-rose-300/45 bg-rose-500/20' },
    CALM:     { labelTH: 'เริ่มสงบและเปิดรับฟัง',    labelEN: 'Calmer',    badgeCls: 'text-teal-200 border-teal-300/40 bg-teal-500/15' },
    PEACEFUL: { labelTH: 'สงบซาบซึ้งและเข้าใจ',      labelEN: 'Peaceful',  badgeCls: 'text-emerald-200 border-emerald-300/45 bg-emerald-500/20' }
  };

  // ฐานข้อมูลสหวิชาชีพในความรับรู้ของคุณฌิชา (ญาติทั่วไป) พร้อมคำถามสงสัยย้อนกลับเฉพาะวิชาชีพ
  const MULTIDISCIPLINARY_ROLES = {
    tc_nurse: {
      id: 'tc_nurse',
      labelTH: 'พยาบาลประสานงานการปลูกถ่ายอวัยวะ (TC)',
      defaultAddr: 'คุณพยาบาล',
      detectRx: /(พยาบาล\s*tc|tc\s*nurse|ผู้ประสานงานปลูกถ่าย|ประสานงานรับบริจาค|transplant\s*coordinator|พยาบาลประสานงาน|ทีซี)/i,
      nichaKnowledgeTH: 'ฌิชาไม่เคยได้ยินคำว่าพยาบาล TC มาก่อน สงสัยว่าต่างจากพยาบาล ICU อย่างไร และทำไม ICU ต้องเรียกเข้ามาคุย',
      introCounterQ: 'เอ่อ... พยาบาลประสานงานนี่ดูแลเรื่องอะไรเหรอคะ ปกติต่างจากพยาบาลในห้อง ICU ยังไงคะ ทำไมเขาต้องให้{ADDR}เข้ามาคุยกับฌิชาตอนนี้?'
    },
    doctor: {
      id: 'doctor',
      labelTH: 'แพทย์',
      defaultAddr: 'คุณหมอ',
      detectRx: /(แพทย์|คุณหมอ|หมอ|นพ\.|พญ\.|doctor|dr\.|physician|หมอเวร|อาจารย์หมอ)/i,
      nichaKnowledgeTH: 'ฌิชามองว่าแพทย์เป็นผู้วินิจฉัยและรักษาโดยตรง จึงอยากถามย้ำเรื่องผลสแกนสมอง โอกาสผ่าตัด และโอกาสฟื้น',
      introCounterQ: 'คุณหมอเป็นหนึ่งในทีมที่ตรวจพี่ภัทรใช่ไหมคะ... ฌิชาขอถามตรงๆ เลยได้ไหมคะ ว่าผ่าตัดหรือใช้ยาอะไรช่วยพี่ภัทรไม่ได้แล้วจริงๆ เหรอคะ?'
    },
    nurse: {
      id: 'nurse',
      labelTH: 'พยาบาลวิชาชีพ',
      defaultAddr: 'คุณพยาบาล',
      detectRx: /(พยาบาล|nurse|พว\.|icu|ไอซียู|วอร์ด|หอผู้ป่วย)/i,
      nichaKnowledgeTH: 'ฌิชาเห็นพยาบาลดูแลใกล้ชิดข้างเตียง จึงสงสัยเรื่องจอมอนิเตอร์ ชีพจร และความอุ่นของตัวสามี',
      introCounterQ: '{ADDR}อยู่ดูแลพี่ภัทรข้างเตียงในห้อง ICU ตลอดเลยใช่ไหมคะ... เมื่อกี้ฌิชาเห็นเครื่องมันยังร้องติ๊ดๆ อยู่เลย พี่เขาเจ็บหรือรับรู้ไหมคะ?'
    },
    social_worker: {
      id: 'social_worker',
      labelTH: 'นักสังคมสงเคราะห์',
      defaultAddr: 'คุณนักสังคมสงเคราะห์',
      detectRx: /(นักสังคม|สังคมสงเคราะห์|social\s*worker|สวัสดิการ)/i,
      nichaKnowledgeTH: 'ฌิชาไม่ค่อยแน่ใจว่านักสังคมสงเคราะห์เข้ามาช่วยเรื่องอะไรในโรงพยาบาล สงสัยเรื่องสิทธิ์ ค่าใช้จ่าย และการดูแลครอบครัว',
      introCounterQ: 'เอ่อ... นักสังคมสงเคราะห์เข้ามาช่วยดูแลเรื่องอะไรเหรอคะ ฌิชาต้องเตรียมเอกสารหรือจัดการเรื่องค่าใช้จ่ายอะไรตอนนี้เลยไหมคะ?'
    },
    psychologist: {
      id: 'psychologist',
      labelTH: 'นักจิตวิทยา / ทีมดูแลจิตใจ',
      defaultAddr: 'คุณนักจิตวิทยา',
      detectRx: /(นักจิตวิทยา|จิตวิทยา|จิตแพทย์|psychologist|counselor|ผู้ให้คำปรึกษา)/i,
      nichaKnowledgeTH: 'ฌิชารู้สึกเปราะบางมากและกังวลว่าจะรับมือกับความเสียใจหรือบอกข่าวร้ายกับแม่สามีอย่างไรดี',
      introCounterQ: '{ADDR}เข้ามาช่วยดูแลใจฌิชาใช่ไหมคะ... แต่ตอนนี้หัวฌิชาว่างเปล่าไปหมดเลยค่ะ ฌิชาจะทำยังไงให้มีแรงไปบอกคุณแม่พี่ภัทรดีคะ?'
    },
    pharmacist: {
      id: 'pharmacist',
      labelTH: 'เภสัชกร',
      defaultAddr: 'คุณเภสัชกร',
      detectRx: /(เภสัชกร|เภสัช|ภก\.|ภญ\.|pharmacist|ห้องยา)/i,
      nichaKnowledgeTH: 'ฌิชาเห็นสายน้ำเกลือและขวดยาหลายขวดรอบเตียงพี่ภัทร จึงสงสัยว่ายาเหล่านั้นกำลังรักษาให้ฟื้นอยู่หรือไม่',
      introCounterQ: 'เอ่อ... {ADDR}เป็นคนดูแลเรื่องยาให้พี่ภัทรใช่ไหมคะ เมื่อกี้ฌิชาเห็นสายยาห้อยเต็มเตียงเลย ยาพวกนั้นมันช่วยรักษาสมองพี่ภัทรให้ฟื้นไม่ได้เหรอคะ?'
    },
    physio_rehab: {
      id: 'physio_rehab',
      labelTH: 'นักกายภาพบำบัด / เวชศาสตร์ฟื้นฟู',
      defaultAddr: 'คุณนักกายภาพ',
      detectRx: /(กายภาพ|นักกายภาพ|กิจกรรมบำบัด|ฟื้นฟู|physiotherapist|physical\s*therapist|pt\b|ot\b)/i,
      nichaKnowledgeTH: 'ฌิชาเคยเข้าใจว่านักกายภาพช่วยฟื้นฟูคนป่วยให้กลับมาเดินได้ จึงเกิดความหวังและสงสัยว่าพี่ภัทรยังทำกายภาพฟื้นตัวได้ไหม',
      introCounterQ: 'ถ้า{ADDR}เป็นนักกายภาพบำบัด... แปลว่าพี่ภัทรยังมีโอกาสทำกายภาพหรือฟื้นฟูให้กลับมาขยับตัวได้อยู่ใช่ไหมคะ?'
    },
    allied_health: {
      id: 'allied_health',
      labelTH: 'บุคลากรสหวิชาชีพทางการแพทย์',
      defaultAddr: 'คุณเจ้าหน้าที่',
      detectRx: /(เทคนิคการแพทย์|รังสี|โภชนากร|สาธารณสุข|เจ้าหน้าที่|บุคลากร|ทีมดูแล|ทีมผู้ป่วย|สหวิชาชีพ|medical\s*tech|staff|team)/i,
      nichaKnowledgeTH: 'ฌิชาไม่คุ้นเคยกับบทบาทแต่ละแผนกในโรงพยาบาล จึงอยากรู้ว่าผู้เรียนดูแลส่วนไหนและเกี่ยวข้องกับพี่ภัทรอย่างไร',
      introCounterQ: 'ขอโทษนะคะ ฌิชาไม่ค่อยรู้เรื่องแผนกในโรงพยาบาลเลย... บทบาทของ{ADDR}ในทีมตอนนี้คือเข้ามาช่วยดูเรื่องไหนของพี่ภัทรเหรอคะ?'
    },
    unknown: {
      id: 'unknown',
      labelTH: 'ยังไม่ระบุวิชาชีพ',
      defaultAddr: 'คุณ',
      detectRx: null,
      nichaKnowledgeTH: 'ฌิชายังไม่รู้ว่าผู้ที่นั่งตรงหน้าคือใคร ชื่ออะไร หรือทำหน้าที่อะไรในโรงพยาบาล',
      introCounterQ: 'เอ่อ... ขอโทษนะคะ ฌิชายังไม่รู้เลยว่าคุณเป็นใคร ชื่ออะไร แล้วมาจากแผนกไหนเหรอคะ? ฌิชาจะได้คุยถูกค่ะ...'
    }
  };

  const TRIGGER_WORDS = [
    'ต้องบริจาค', 'รีบตัดสินใจ', 'รีบเซ็น', 'เสียเวลา', 'ไม่ช่วยคนอื่น',
    'เห็นแก่ตัว', 'ยังไงก็ตายแล้ว', 'เดี๋ยวอวัยวะเสื่อม', 'ไม่คุ้ม', 'บังคับ'
  ];

  const PROP_RESPONSES = {
    tissue: {
      th: 'ขอบคุณนะคะ{ADDR} ขอฌิชาเช็ดน้ำตาสักครู่นะคะ',
      en: 'Thank you so much, {ADDR_EN}. Let me wipe my tears for a moment.',
      cueTH: 'รับกระดาษทิชชู่มาซับน้ำตาเบาๆ มือยังสั่นเล็กน้อย'
    },
    coffee: {
      th: 'ขอบคุณนะคะ{ADDR} กาแฟช่วยให้ใจฌิชาค่อยๆ นิ่งลงหน่อยค่ะ',
      en: 'Thank you, {ADDR_EN}. This warm coffee helps steady my heart a little.',
      cueTH: 'รับแก้วกาแฟอุ่นมาประคองไว้ด้วยสองมือ สูดกลิ่นกาแฟเบาๆ เพื่อตั้งสติ'
    }
  };

  const TEN_STEPS = [
    {
      step: 1,
      titleTH: 'แนะนำตัว สร้างพื้นที่ปลอดภัย และแสดงความเสียใจ (Setting & Empathy)',
      emotion: 'SHOCK',
      cueTH: 'นั่งตัวเกร็ง มือเย็นกำกระดาษทิชชู่แน่น ขอบตาแดงก่ำ เสียงสั่นเครือ มองผู้เรียนอย่างระแวงปนสับสน',
      relativeLineTH: 'คุณคือใครคะ... เมื่อกี้พยาบาลหน้าห้อง ICU บอกให้ฌิชามานั่งรอตรงนี้ แต่ไม่ได้บอกเลยว่าใครจะเข้ามาคุย... พี่ภัทรเป็นยังไงบ้างคะ เมื่อเช้าพี่เขายังยิ้มบอกลาฌิชาไปทำงานอยู่เลย แค่ข้ามถนนหน้าออฟฟิศเอง ทำไมรถยนต์ต้องมาชนพี่เขาแรงขนาดนี้คะ?',
      relativeLineEN: 'Who are you? The ICU nurse asked me to wait in here, but didn’t tell me who was coming... How is Pat? He just smiled goodbye to me for work this morning.',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): แนะนำชื่อและบทบาทอาชีพของตนเองให้ชัดเจน แสดงความเสียใจอย่างอบอุ่น และรับฟังความตกใจของฌิชา (ยังไม่เปิดเรื่องบริจาคอวัยวะ)',
      hintEN: 'Multidisciplinary Learner: Clearly introduce your name and profession, express warm empathy, and listen to Nicha first (do not mention donation yet).',
      keywords: ['ชื่อ', 'ผม', 'ดิฉัน', 'หนู', 'เป็น', 'หมอ', 'แพทย์', 'พยาบาล', 'นักสังคม', 'นักจิต', 'เภสัช', 'กายภาพ', 'เจ้าหน้าที่', 'เสียใจ', 'เข้าใจ', 'ดูแล', 'รับฟัง', 'อยู่เป็นเพื่อน', 'กะทันหัน', 'tc', 'ประสาน'],
      keywordsEN: ['name', 'doctor', 'nurse', 'social', 'psychologist', 'pharmacist', 'sorry', 'understand', 'listen', 'here with you']
    },
    {
      step: 2,
      titleTH: 'รับฟังและประเมินความเข้าใจหลังแพทย์แจ้งข่าว (Perception)',
      emotion: 'CONFUSED',
      cueTH: 'เงยหน้าขึ้นมองผู้เรียน แววตาสับสนปนหวังริบหรี่',
      relativeLineTH: 'เมื่อกี้คุณหมอในห้อง ICU พูดคำว่า “สมองตาย” กับฌิชาค่ะ... แต่ตอนนั้นหูมันอื้อไปหมดเลย ฌิชาฟังไม่รู้เรื่องจริงๆ ค่ะ ตกลงมันหมายความว่าพี่ภัทรแค่หลับลึกเหมือนคนโคม่า หรือว่าอาการหนักขนาดไหนกันแน่คะ?',
      relativeLineEN: 'Earlier the ICU doctor said “brain death” to me... but my ears were ringing and I couldn’t process anything. Does it mean Pat is just in a deep coma, or how serious is it really?',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): สะท้อนความรู้สึกสับสนอย่างอ่อนโยน ยืนยันว่าเข้าใจที่รับข้อมูลพร้อมกันไม่ไหว และเตรียมอธิบายเรื่องภาวะสมองตายด้วยภาษาที่เข้าใจง่าย',
      hintEN: 'Multidisciplinary Learner: Gently reflect her confusion, validate how overwhelming this is, and prepare to explain brain death in plain words.',
      keywords: ['เข้าใจ', 'สับสน', 'ค่อยๆ', 'อธิบาย', 'สมองตาย', 'คุณหมอ', 'ชัดเจน', 'ไม่เป็นไร', 'รับข้อมูล'],
      keywordsEN: ['understand', 'confused', 'explain', 'brain death', 'slowly', 'overwhelming']
    },
    {
      step: 3,
      titleTH: 'อธิบายภาวะสมองตายและเครื่องช่วยหายใจ (Clinical Clarity)',
      emotion: 'CONFUSED',
      cueTH: 'ยกมือขึ้นกุมหน้าอก เสียงสั่นเหมือนพยายามหาเหตุผลมายึดเหนี่ยว',
      relativeLineTH: 'แต่เมื่อสักครู่ฌิชาเพิ่งเข้าไปจับมือพี่ภัทรมาค่ะ ตัวพี่เขายังอุ่นๆ อยู่เลย หน้าอกก็ยังขยับขึ้นลง แล้วหน้าจอก็ยังมีชีพจรเต้นอยู่... แบบนี้จะบอกว่าพี่เขาไปแล้วได้ยังไงคะ ยังมีปาฏิหาริย์ให้ฟื้นไหมคะ?',
      relativeLineEN: 'But I just held Pat’s hand a moment ago! His body is still warm, his chest is moving up and down, and the monitor still shows a heartbeat... How can he be gone? Could there still be a miracle?',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): อธิบายตรงไปตรงมาด้วยความอ่อนโยนว่า คณะแพทย์ 3 ท่านตรวจยืนยันครบ 2 ครั้งแล้วว่าก้านสมองหยุดทำงานถาวร (เสียชีวิตทางการแพทย์แล้ว ไม่ใช่โคม่า) ที่เห็นหน้าอกขยับและหัวใจเต้นเกิดจากเครื่องช่วยหายใจและยากระตุ้นชั่วคราว',
      hintEN: 'Multidisciplinary Learner: Gently explain that 3 doctors confirmed twice that his brainstem has permanently stopped (medical death, not coma), and the ventilator/meds temporarily move his chest and keep his heart beating.',
      keywords: ['ก้านสมอง', 'ถาวร', 'แพทย์', 'เครื่องช่วยหายใจ', 'เสียชีวิต', 'ไม่ใช่โคม่า', 'ยืนยัน', 'ไม่สามารถฟื้น', 'ชั่วคราว', 'ยากระตุ้น'],
      keywordsEN: ['brainstem', 'permanent', 'ventilator', 'passed away', 'not a coma', 'confirmed', 'temporary']
    },
    {
      step: 4,
      titleTH: 'ยึดหลัก Decoupling และความเงียบเยียวยา (Decoupling & Silence)',
      emotion: 'GRIEF',
      cueTH: 'ไหล่สั่น น้ำตาไหลอาบแก้ม ก้มหน้าลงซบฝ่ามือ สะอื้นเบาๆ',
      relativeLineTH: 'ฮึก... แปลว่าพี่ภัทร... ไม่อยู่กับฌิชาแล้วจริงๆ เหรอคะ{ADDR}... เย็นนี้เรายังนัดกันไว้เลยว่าจะไปทานข้าวด้วยกัน... ฌิชาไม่รู้จะโทรบอกแม่พี่ภัทรยังไงดีค่ะ...',
      relativeLineEN: 'So Pat... is really not with me anymore, {ADDR_EN}? We even planned to have dinner tonight... I don’t know how I’m going to call his mother...',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): แนะนำกดปุ่ม “🤫 เงียบ 2.5s” ก่อนพูด เพื่อให้พื้นที่ฌิชาร้องไห้ ย้ำว่าทีม ICU ช่วยชีวิตคุณภัทรสุดความสามารถแล้ว และยังไม่เร่งถามเรื่องบริจาค',
      hintEN: 'Multidisciplinary Learner: Tap “🤫 Silence 2.5s” first to give space for grief, affirm the ICU team did everything possible, and do not rush donation.',
      keywords: ['ร้องไห้', 'เต็มที่', 'สุดความสามารถ', 'เป็นเพื่อน', 'ไม่เร่ง', 'แม่', 'พัก', 'อยู่ข้าง', 'เสียใจ', 'เวลา'],
      keywordsEN: ['cry', 'everything', 'here with you', 'no rush', 'mother', 'time', 'sorry']
    },
    {
      step: 5,
      titleTH: 'เปิดทางเลือกการบริจาคอวัยวะอย่างอ่อนโยน (Gentle Option Framing)',
      emotion: 'CALM',
      cueTH: 'ค่อยๆ เช็ดน้ำตา สูดลมหายใจเข้าลึกขึ้น แววตามีความอบอุ่นเมื่อนึกถึงสามี',
      relativeLineTH: 'ขอบคุณ{ADDR}มากนะคะที่นั่งรอแล้วก็ไม่เร่งฌิชาเลย... พี่ภัทรเป็นคนดีมากค่ะ ขี้สงสาร ชอบช่วยเหลือเพื่อนที่ทำงานตลอด ฌิชาอยากทำให้ดีที่สุดเป็นครั้งสุดท้ายให้พี่เขาค่ะ',
      relativeLineEN: 'Thank you so much, {ADDR_EN}, for waiting and not rushing me... Pat was such a kind man who always helped his coworkers. I want to do the very best for him one last time.',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): ชื่นชมความเมตตาของคุณภัทรอย่างจริงใจ แล้วค่อยเสนอการบริจาคอวัยวะเป็น “อีกหนึ่งทางเลือกแห่งบุญกุศล” โดยถามว่าคุณภัทรเคยพูดเรื่องนี้ไว้บ้างไหม',
      hintEN: 'Multidisciplinary Learner: Sincerely honor Pat’s kindness, then gently introduce organ donation as one meaningful option and ask if Pat ever shared his wishes.',
      keywords: ['ทางเลือก', 'บริจาค', 'อวัยวะ', 'บุญ', 'ต่อชีวิต', 'เคยพูด', 'ความตั้งใจ', 'เมตตา', 'กุศล'],
      keywordsEN: ['option', 'donate', 'organ', 'save lives', 'wishes', 'kindness', 'legacy']
    },
    {
      step: 6,
      titleTH: 'คลายกังวลเรื่องความสมบูรณ์ของร่างและพิธีศพ (Body Dignity)',
      emotion: 'CONFUSED',
      cueTH: 'ขมวดคิ้วเล็กน้อย มองมือตัวเองด้วยความกังวลใจ',
      relativeLineTH: 'พี่เขาเคยพูดเล่นๆ นะคะว่าถ้าช่วยใครได้ก็อยากช่วย... แต่ฌิชากลัวค่ะ ถ้าบริจาคอวัยวะไปแล้ว ร่างกายพี่ภัทรจะเสียรูปหรือมีแผลน่ากลัวจนแต่งตัว รดน้ำศพ หรือจัดงานศพไม่ได้ไหมคะ?',
      relativeLineEN: 'He used to joke that he’d help anyone if he could... but I’m scared. If we donate his organs, will his body be disfigured or have scary scars so we can’t dress him for his funeral?',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): ยืนยันว่าทีมศัลยแพทย์ผ่าตัดด้วยความเคารพสูงสุด เย็บปิดแผลและตกแต่งร่างอย่างประณีตสมเกียรติ สามารถแต่งชุดสูท รดน้ำศพ และประกอบพิธีทางศาสนาได้ตามปกติ',
      hintEN: 'Multidisciplinary Learner: Reassure her that surgeons operate with utmost respect, carefully close incisions, and prepare his body with full dignity for normal funeral rites.',
      keywords: ['ศัลยแพทย์', 'ประณีต', 'สมเกียรติ', 'เย็บ', 'เรียบร้อย', 'รดน้ำศพ', 'ศาสนา', 'ปกติ', 'แต่งตัว'],
      keywordsEN: ['surgeon', 'respect', 'dignity', 'carefully', 'funeral', 'normal', 'dress']
    },
    {
      step: 7,
      titleTH: 'ชี้แจงความโปร่งใส สภากาชาดไทย และค่าใช้จ่าย (Transparency & Ethics)',
      emotion: 'ANGRY',
      cueTH: 'สีหน้าจริงจังและตึงเครียดขึ้นเล็กน้อย น้ำเสียงมีแววปกป้องศักดิ์ศรีสามี',
      relativeLineTH: 'ขอถามตรงๆ นะคะ{ADDR}... ครอบครัวฌิชาต้องจ่ายค่าผ่าตัดเพิ่มไหมคะ? แล้วเราจะมั่นใจได้ยังไงว่าอวัยวะของพี่ภัทรจะไปช่วยคนป่วยที่รอจริงๆ ไม่ใช่เอาไปให้คนมีเส้นสายหรือขายกัน',
      relativeLineEN: 'Let me ask you frankly, {ADDR_EN}... Will our family have to pay extra surgery fees? And how can we trust his organs will truly go to patients in need, not to VIP connections or sold?',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): ตอบอย่างหนักแน่นและให้เกียรติว่า ไม่มีค่าใช้จ่ายเพิ่มเติมใดๆ และทุกขั้นตอนจัดสรรโดยศูนย์รับบริจาคอวัยวะสภากาชาดไทย ตามระบบคิวและความเข้ากันได้ทางการแพทย์ โปร่งใสและผิดกฎหมายหากซื้อขาย',
      hintEN: 'Multidisciplinary Learner: Firmly and respectfully confirm zero extra fees, and explain transparent allocation by the Thai Red Cross Organ Donation Centre based on medical matching and strict law.',
      keywords: ['ไม่มีค่าใช้จ่าย', 'ฟรี', 'สภากาชาด', 'โปร่งใส', 'ระบบคิว', 'กฎหมาย', 'ตรวจสอบ', 'ไม่เสียค่า'],
      keywordsEN: ['free', 'no cost', 'red cross', 'transparent', 'queue', 'illegal', 'matching']
    },
    {
      step: 8,
      titleTH: 'โอบรับความเชื่อญาติผู้ใหญ่และคุณค่าทางจิตวิญญาณ (Spiritual & Meaning)',
      emotion: 'CALM',
      cueTH: 'ถอนหายใจเบาๆ น้ำเสียงอ่อนลงแต่ยังลังเลเรื่องผู้ใหญ่ในบ้าน',
      relativeLineTH: 'ฌิชาโล่งใจขึ้นเยอะเลยค่ะเรื่องสภากาชาด... แต่คุณแม่พี่ภัทรค่อนข้างถือเรื่องความเชื่อค่ะ ท่านอาจกลัวว่าถ้าให้อวัยวะคนอื่นไป ชาติหน้าลูกชายจะเกิดมาไม่ครบสามสิบสอง ฌิชาควรอธิบายให้ท่านสบายใจยังไงดีคะ?',
      relativeLineEN: 'I’m much more relieved about the Red Cross... but Pat’s mother is very traditional. She might fear he won’t be born whole in the next life. How should I explain this gently to her?',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): เคารพความรู้สึกของคุณแม่สามี แบ่งปันมุมมองว่าการบริจาคอวัยวะคือ “มหาทานบารมี” อันยิ่งใหญ่ที่ต่อชีวิตได้สูงสุดถึง 8 ชีวิต และย้ำว่าขึ้นอยู่กับความสบายใจของครอบครัว',
      hintEN: 'Multidisciplinary Learner: Respect his mother’s beliefs, share the view of organ donation as a supreme act of merit saving up to 8 lives, and emphasize family peace of mind.',
      keywords: ['มหาทาน', 'บุญ', '8 ชีวิต', 'ความเชื่อ', 'สบายใจ', 'ศาสนา', 'เคารพ', 'แม่', 'ช่วยคุย'],
      keywordsEN: ['merit', '8 lives', 'belief', 'respect', 'mother', 'peace', 'help talk']
    },
    {
      step: 9,
      titleTH: 'อธิบายขั้นตอน ระยะเวลา และการกล่าวลา (Process & Timeline)',
      emotion: 'CALM',
      cueTH: 'พยักหน้ารับช้าๆ สีหน้าสงบและตั้งใจฟังรายละเอียด',
      relativeLineTH: 'ถ้าฌิชากับคุณแม่ตกลงร่วมกัน ขั้นตอนต่อจากนี้ต้องใช้เวลานานไหมคะ แล้วพวกเราจะได้เข้าไปกอดลา จับมือพี่ภัทรก่อนเข้าห้องผ่าตัด และรับร่างพี่กลับวัดเมื่อไหร่คะ?',
      relativeLineEN: 'If his mother and I agree, how long will the process take? Will we have time to hold Pat’s hand and say goodbye before surgery, and when can we bring him to the temple?',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): อธิบายขั้นตอนตรวจความเข้ากันได้ การดูแลสภาพร่างกาย การเปิดเวลาให้ครอบครัวกอดลาอย่างเต็มที่ และระยะเวลาส่งมอบร่างประมาณ 12–24 ชั่วโมงพร้อมเกียรติบัตรเชิดชูเกียรติ',
      hintEN: 'Multidisciplinary Learner: Explain compatibility testing, dedicated goodbye time before surgery, and return of the body within ~12–24 hours with a certificate of honor.',
      keywords: ['กล่าวลา', 'จับมือ', 'เวลา', 'ชั่วโมง', 'ห้องผ่าตัด', 'ส่งมอบร่าง', 'เกียรติบัตร', 'สภากาชาด', 'ประสาน'],
      keywordsEN: ['goodbye', 'hold hand', 'hours', '12', '24', 'certificate', 'process']
    },
    {
      step: 10,
      titleTH: 'เคารพสิทธิ์การตัดสินใจอย่างอิสระ (Family Autonomy)',
      emotion: 'PEACEFUL',
      cueTH: 'เช็ดน้ำตาครั้งสุดท้าย มองผู้เรียนด้วยแววตาซาบซึ้งและสงบลงมาก',
      relativeLineTH: 'ขอบคุณ{ADDR}มากจริงๆ นะคะ ที่อธิบายทุกอย่างด้วยหัวใจและไม่กดดันฌิชาเลย... ตอนนี้ใจฌิชานิ่งขึ้นมากแล้ว ขอฌิชาเดินออกไปคุยกับคุณแม่และน้องสาวของพี่ภัทรสักครู่นะคะ',
      relativeLineEN: 'Thank you so much, {ADDR_EN}, for explaining everything with heart and never pressuring me... My mind feels much calmer now. Let me step out to talk with Pat’s mother and sister.',
      hintTH: 'ผู้เรียน (สหวิชาชีพ): ยืนยันเคารพทุกการตัดสินใจของครอบครัว 100% ไม่ว่าจะยินยอม ขอเวลาเพิ่ม หรือไม่ยินยอม ทีมแพทย์ พยาบาล และสหวิชาชีพจะดูแลคุณภัทรและครอบครัวอย่างดีที่สุดเสมอ',
      hintEN: 'Multidisciplinary Learner: Affirm 100% respect for whatever the family decides — consent, more time, or decline — and promise full ongoing care.',
      keywords: ['เคารพ', 'ตัดสินใจ', 'ปรึกษา', 'ไม่ว่า', 'ดูแล', 'เต็มที่', 'สมเกียรติ', 'ยินดี', 'ขอบคุณ'],
      keywordsEN: ['respect', 'decision', 'family', 'whatever', 'care', 'honor', 'welcome']
    }
  ];

  const DECISION_OUTCOMES = {
    CONSENT: {
      code: 'CONSENT',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ยินยอมบริจาคอวัยวะด้วยความสงบและภาคภูมิใจ',
      badgeEN: 'Decision: Peaceful Consent to Organ Donation',
      cueTH: 'จับมือผู้เรียนเบาๆ น้ำตาไหลด้วยความตื้นตันปนสงบใจ',
      speechTH: 'ฌิชาคุยกับคุณแม่และครอบครัวเรียบร้อยแล้วค่ะ พวกเราเชื่อว่าถ้าพี่ภัทรรับรู้ได้ พี่เขาคงภูมิใจมากที่ได้ช่วยต่อชีวิตให้คนอื่นอีกหลายครอบครัวเป็นครั้งสุดท้าย พวกเรายินยอมบริจาคอวัยวะของพี่ภัทรค่ะ ขอบคุณ{ADDR}มากจริงๆ ที่ดูแลหัวใจพวกเราอย่างอ่อนโยน',
      speechEN: 'I spoke with his mother and our family. We believe Pat would be deeply proud to help save other lives one last time. We consent to organ donation. Thank you, {ADDR_EN}, for caring so gently for our hearts.'
    },
    THINKING: {
      code: 'THINKING',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ขอเวลาปรึกษาญาติผู้ใหญ่อีกสักครู่ (เปิดใจและไว้วางใจ)',
      badgeEN: 'Decision: Taking Time to Consult Family (High Trust)',
      cueTH: 'พยักหน้าช้าๆ สีหน้าคลายกังวลลงมาก',
      speechTH: 'ขอบคุณ{ADDR}มากนะคะที่อธิบายทุกอย่างชัดเจนและให้เกียรติพี่ภัทรกับครอบครัวเราขนาดนี้ ตอนนี้ฌิชาและคุณแม่สบายใจขึ้นมากแล้ว ขอเวลาคุยรายละเอียดกับพี่ชายอีกสักครู่แล้วจะรีบแจ้งคำตอบนะคะ',
      speechEN: 'Thank you so much, {ADDR_EN}, for explaining everything so clearly and honoring Pat. We feel much more at ease and just need a brief moment to speak with his brother.'
    },
    DECLINE: {
      code: 'DECLINE',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ยังไม่พร้อมบริจาค (ทีมสหวิชาชีพเคารพสิทธิ์ 100%)',
      badgeEN: 'Decision: Not Ready to Donate (100% Respected)',
      cueTH: 'ยกมือไหว้ขอบคุณด้วยความสุภาพ แม้ยังมีแววตาโศกเศร้า',
      speechTH: 'ขอบคุณ{ADDR}มากนะคะที่อยู่เป็นเพื่อนและช่วยอธิบายอย่างใจเย็น ฌิชากับคุณแม่คุยกันแล้ว พวกเรายังทำใจไม่ได้และขอเก็บร่างพี่ภัทรไว้ครบถ้วนในครั้งนี้ค่ะ ขอบคุณที่เข้าใจและเคารพการตัดสินใจของพวกเรานะคะ',
      speechEN: 'Thank you, {ADDR_EN}, for sitting with us and explaining patiently. After talking together, we aren’t ready to donate this time. Thank you for understanding and respecting our decision.'
    }
  };

  const RADAR_AXES = [
    { key: 'empathy',    labelTH: 'ความเห็นอกเห็นใจ (Empathy)',        shortTH: 'Empathy',    color: '#f472b6' },
    { key: 'clarity',    labelTH: 'ความชัดเจนทางคลินิก (Clarity)',     shortTH: 'Clarity',    color: '#38bdf8' },
    { key: 'decoupling', labelTH: 'หลัก Decoupling & ความเงียบ',       shortTH: 'Decoupling', color: '#2dd4bf' },
    { key: 'ethics',     labelTH: 'จริยธรรมและความโปร่งใส (Ethics)',   shortTH: 'Ethics',     color: '#fbbf24' },
    { key: 'autonomy',   labelTH: 'เคารพสิทธิ์การตัดสินใจ (Autonomy)', shortTH: 'Autonomy',   color: '#a78bfa' }
  ];

  function createDefaultIdentity() {
    return {
      introduced: false,
      name: '',
      addressTerm: 'คุณ',
      addressTermEN: 'you',
      roleId: 'unknown',
      roleLabelTH: MULTIDISCIPLINARY_ROLES.unknown.labelTH,
      askedRoleQuestion: false
    };
  }

  function formatNichaLine(template, identity) {
    const id = identity || createDefaultIdentity();
    const addr = id.addressTerm || 'คุณ';
    const addrEn = id.addressTermEN || 'you';
    return String(template || '')
      .replace(/\{ADDR\}/g, addr)
      .replace(/\{ADDR_EN\}/g, addrEn)
      .replace(/คุณคุณ/g, 'คุณ');
  }

  function extractLearnerIdentity(text, prevIdentity) {
    const prev = prevIdentity ? Object.assign({}, prevIdentity) : createDefaultIdentity();
    const raw = String(text || '').trim();
    if (!raw) return prev;

    let roleId = prev.roleId || 'unknown';
    let newlyDetectedRole = false;
    const roleOrder = ['tc_nurse', 'doctor', 'social_worker', 'psychologist', 'pharmacist', 'physio_rehab', 'nurse', 'allied_health'];
    for (let i = 0; i < roleOrder.length; i++) {
      const rKey = roleOrder[i];
      const roleObj = MULTIDISCIPLINARY_ROLES[rKey];
      if (roleObj && roleObj.detectRx && roleObj.detectRx.test(raw)) {
        if (roleId === 'unknown' || (roleId === 'nurse' && rKey === 'tc_nurse')) {
          newlyDetectedRole = (roleId !== rKey);
          roleId = rKey;
        }
        break;
      }
    }

    // สกัดชื่อที่ผู้เรียนแนะนำตัวเอง (เช่น "ผมชื่อเอก", "ดิฉันชื่อพยาบาลเมย์", "ชื่อนัทครับ", "หมอต้นค่ะ", "I'm Dr. Ann")
    let extractedName = prev.name || '';
    const stopWords = new Set(['ครับ', 'ค่ะ', 'คะ', 'นะ', 'นะครับ', 'นะคะ', 'เป็น', 'จาก', 'อยู่', 'มา', 'ที่', 'ขอ', 'แสดง', 'เสียใจ', 'ยินดี', 'ช่วย', 'ดูแล', 'พยาบาล', 'แพทย์', 'หมอ', 'นักสังคมสงเคราะห์', 'นักจิตวิทยา', 'เภสัชกร', 'นักกายภาพ', 'เจ้าหน้าที่', 'ผู้ประสานงาน', 'ทีม', 'โรงพยาบาล']);
    const patterns = [
      /(?:ผม|ดิฉัน|ฉัน|หนู|พี่|เรา|กระผม)?\s*ชื่อ\s*(?:ว่า\s*)?(?:คุณ|นพ\.|พญ\.|ภก\.|ภญ\.|พว\.|หมอ|พยาบาล)?\s*([ก-๙a-zA-Z]{2,18})/i,
      /(?:เรียก(?:ผม|ดิฉัน|หนู|พี่|ฉัน)?ว่า)\s*(?:คุณ)?\s*([ก-๙a-zA-Z]{2,18})/i,
      /(?:หมอ|พยาบาล|เภสัช|พี่|คุณ)\s*([ก-๙]{2,12})(?:\s*(?:ครับ|ค่ะ|นะคะ|นะครับ|เอง|เป็น|มา|ขอ))/,
      /(?:my\s+name\s+is|i\s*am|i'm)\s+(?:dr\.?\s*|nurse\s+)?([a-zA-Z]{2,16})/i
    ];

    if (!extractedName) {
      for (let p = 0; p < patterns.length; p++) {
        const m = raw.match(patterns[p]);
        if (m && m[1]) {
          const cand = m[1].replace(/(?:ครับ|ค่ะ|คะ|นะครับ|นะคะ|เอง)$/g, '').trim();
          if (cand.length >= 2 && !stopWords.has(cand.toLowerCase())) {
            extractedName = cand;
            break;
          }
        }
      }
    }

    const roleMeta = MULTIDISCIPLINARY_ROLES[roleId] || MULTIDISCIPLINARY_ROLES.unknown;
    let addressTerm = prev.addressTerm || 'คุณ';
    let addressTermEN = prev.addressTermEN || 'you';

    if (extractedName) {
      if (roleId === 'doctor') {
        addressTerm = 'คุณหมอ' + extractedName;
        addressTermEN = 'Dr. ' + extractedName;
      } else if (roleId === 'nurse' || roleId === 'tc_nurse') {
        addressTerm = 'คุณพยาบาล' + extractedName;
        addressTermEN = 'Nurse ' + extractedName;
      } else {
        addressTerm = 'คุณ' + extractedName;
        addressTermEN = extractedName;
      }
    } else if (roleId !== 'unknown') {
      addressTerm = roleMeta.defaultAddr;
      addressTermEN = roleId === 'doctor' ? 'Doctor' : (roleId === 'nurse' || roleId === 'tc_nurse' ? 'Nurse' : roleMeta.labelTH);
    }

    const introduced = Boolean(prev.introduced || extractedName || roleId !== 'unknown');
    return {
      introduced: introduced,
      name: extractedName,
      addressTerm: addressTerm,
      addressTermEN: addressTermEN,
      roleId: roleId,
      roleLabelTH: roleMeta.labelTH,
      askedRoleQuestion: prev.askedRoleQuestion || false,
      newlyDetectedRole: newlyDetectedRole
    };
  }

  function analyzeClinicianTurn(text, curStepNum) {
    const low = String(text || '').toLowerCase();
    const hitsTrigger = TRIGGER_WORDS.filter(function (w) { return low.includes(w); });
    const mentionsDonation = /(บริจาค|อวัยวะ|ต่อชีวิต|สภากาชาด|ดวงตา|ไต|หัวใจให้คนอื่น|donat|organ)/.test(low);
    const hasEmpathy = /(เสียใจ|เข้าใจ|ร้องไห้|อยู่เป็นเพื่อน|อยู่ข้าง|กอด|ไม่เร่ง|ค่อยๆ|ทำใจ|กะทันหัน|ตกใจ|เหนื่อย|พัก|sorry|understand|here with you)/.test(low);
    const hasMedicalJargonOnly = /(brainstem|apnea|gcs|coma|reflex|vasopressor|intubat)/.test(low) && !/(หยุดทำงานถาวร|เสียชีวิต|ไม่ฟื้น|เครื่องช่วยหายใจ|ยากระตุ้น)/.test(low);
    const explainsBD = /(สมองตาย|ก้านสมอง|หยุดทำงานถาวร|เสียชีวิต|ไม่ฟื้น|เครื่องช่วยหายใจ|ไม่ใช่โคม่า|3 ท่าน|2 ครั้ง|brain\s*death)/.test(low);
    const prematureDonation = mentionsDonation && curStepNum <= 3;

    // ตรวจจับองค์ความรู้เฉพาะทางที่ผู้เรียนสหวิชาชีพนำมาพูด เพื่อให้คุณฌิชา "ถามย้อนกลับด้วยความสงสัย"
    const knowledgeTopics = [];
    if (/(3 ท่าน|คณะแพทย์|2 ครั้ง|6 ชม|6 ชั่วโมง|ยืนยัน|เกณฑ์แพทยสภา)/.test(low)) knowledgeTopics.push('confirm_protocol');
    if (/(เครื่องช่วยหายใจ|ออกซิเจน|หน้าอกขยับ|ventilator)/.test(low)) knowledgeTopics.push('ventilator');
    if (/(ยา|กระตุ้น|ความดัน|น้ำเกลือ|เภสัช|vasopressor|medication)/.test(low)) knowledgeTopics.push('medications');
    if (/(ก้านสมอง|สมองหยุดทำงาน|เลือดออกในสมอง|สมองบวม|brainstem)/.test(low)) knowledgeTopics.push('brainstem');
    if (/(สภากาชาด|ระบบคิว|เข้ากันได้|ตรวจเนื้อเยื่อ|กฎหมาย|โปร่งใส|red cross)/.test(low)) knowledgeTopics.push('red_cross');
    if (/(ศัลยแพทย์|เย็บ|ตกแต่งร่าง|ชุดสูท|รดน้ำศพ|สมบูรณ์|ไม่เสียรูป)/.test(low)) knowledgeTopics.push('body_dignity');
    if (/(ค่าใช้จ่าย|ฟรี|สิทธิ์|สวัสดิการ|ประกัน|สังคมสงเคราะห์)/.test(low)) knowledgeTopics.push('welfare_cost');
    if (/(มหาทาน|บุญ|8 ชีวิต|ชาติหน้า|ความเชื่อ|ศาสนา|จิตวิญญาณ)/.test(low)) knowledgeTopics.push('spiritual');
    if (/(12|24|ชั่วโมง|ขั้นตอน|กอดลา|จับมือ|เกียรติบัตร)/.test(low)) knowledgeTopics.push('timeline');
    if (/(จิตใจ|ประคองใจ|เศร้า|ทำใจ|ปรึกษาครอบครัว|ช่วยคุยกับแม่|แม่พี่ภัทร)/.test(low)) knowledgeTopics.push('psych_family');

    return {
      hitsTrigger: hitsTrigger,
      mentionsDonation: mentionsDonation,
      hasEmpathy: hasEmpathy,
      hasMedicalJargonOnly: hasMedicalJargonOnly,
      explainsBD: explainsBD,
      prematureDonation: prematureDonation,
      knowledgeTopics: knowledgeTopics
    };
  }

  // สร้างคำถามย้อนกลับด้วยความสงสัยในมุมมองญาติที่ไม่รู้ ตามองค์ความรู้ที่ผู้เรียนเพิ่งอธิบายมา
  function buildCuriousCounterQuestion(analysis, identity, curStepNum) {
    const topics = analysis.knowledgeTopics || [];
    const mapQ = {
      confirm_protocol: 'ที่{ADDR}บอกว่าคณะแพทย์ 3 ท่านตรวจซ้ำตั้ง 2 ครั้ง... แปลว่าตรวจยังไงก็ไม่ผิดพลาดแน่ๆ เหรอคะ ไม่มีเครื่องมือหรือวิธีอื่นที่ตรวจแล้วจะเจอว่าพี่เขายังหลับอยู่เหรอคะ?',
      ventilator: 'ถ้าเครื่องช่วยหายใจเป็นตัวดันลมให้หน้าอกพี่ภัทรขยับ... แล้วถ้าปิดเครื่อง พี่เขาจะทรมานหรือหายใจไม่ออกไหมคะ{ADDR}?',
      medications: 'แล้วขวดยาที่ให้ทางสายน้ำเกลือตอนนี้ ที่{ADDR}พูดถึง... มันช่วยได้แค่ให้หัวใจเต้นเฉยๆ เหรอคะ ไม่ได้ช่วยให้สมองพี่เขาดีขึ้นเลยเหรอคะ?',
      brainstem: 'คำว่าก้านสมองหยุดทำงานถาวรที่{ADDR}อธิบาย... หมายถึงสมองส่วนที่สั่งให้หายใจมันดับสนิทไปแล้วจริงๆ ใช่ไหมคะ ทำไมตัวพี่เขายังอุ่นอยู่เลยล่ะคะ?',
      red_cross: 'แล้วระบบคิวของสภากาชาดที่{ADDR}เล่าให้ฟัง... พวกเราจะได้รู้ไหมคะว่าอวัยวะพี่ภัทรไปช่วยใคร หรือทางโรงพยาบาลจะปิดเป็นความลับทั้งหมดเลยคะ?',
      body_dignity: 'ที่{ADDR}บอกว่าศัลยแพทย์จะเย็บตกแต่งร่างอย่างประณีต... คือตอนเอาพี่ภัทรใส่ชุดสูทแล้วรดน้ำศพ ญาติผู้ใหญ่จะไม่เห็นรอยแผลน่ากลัวใช่ไหมคะ?',
      welfare_cost: 'เรื่องค่าใช้จ่ายกับสิทธิ์ต่างๆ ที่{ADDR}ช่วยดูให้... แปลว่าตั้งแต่วินาทีที่ตัดสินใจบริจาค ครอบครัวฌิชาไม่ต้องวิ่งวุ่นหาเงินเพิ่มแล้วใช่ไหมคะ?',
      spiritual: 'ถ้าเป็นมหาทานช่วยได้หลายชีวิตอย่างที่{ADDR}บอก... {ADDR}พอจะช่วยเข้าไปอธิบายให้คุณแม่พี่ภัทรฟังพร้อมฌิชาได้ไหมคะ กลัวฌิชาพูดเองแล้วท่านจะไม่สบายใจค่ะ',
      timeline: 'ระหว่างรอขั้นตอน 12 ถึง 24 ชั่วโมงที่{ADDR}บอก... ฌิชากับคุณแม่จะยังเข้าไปจับมืออยู่ข้างๆ พี่ภัทรได้ตลอดเลยใช่ไหมคะ?',
      psych_family: 'ขอบคุณนะคะ{ADDR} แต่ตอนนี้ฌิชาใจสั่นไปหมดเลยค่ะ ถ้าคุณแม่พี่ภัทรมาถึงแล้วท่านร้องไห้หนักมาก ฌิชาควรเริ่มบอกท่านยังไงดีคะ?'
    };

    for (let i = 0; i < topics.length; i++) {
      const tKey = topics[i];
      if (mapQ[tKey]) return formatNichaLine(mapQ[tKey], identity);
    }

    // หากเพิ่งแนะนำอาชีพครั้งแรก ให้ถามกลับด้วยความสงสัยเกี่ยวกับอาชีพนั้นทันที
    if (identity && identity.newlyDetectedRole && identity.roleId !== 'unknown') {
      const roleMeta = MULTIDISCIPLINARY_ROLES[identity.roleId];
      if (roleMeta && roleMeta.introCounterQ) {
        return formatNichaLine(roleMeta.introCounterQ, identity);
      }
    }

    if (curStepNum <= 2 && identity && !identity.introduced) {
      return formatNichaLine(MULTIDISCIPLINARY_ROLES.unknown.introCounterQ, identity);
    }
    return '';
  }

  function buildDynamicNichaFallback(userText, curStep, nextStep, analysis, difficultyId, recentSilence, identity) {
    const id = identity || createDefaultIdentity();

    if (analysis.hitsTrigger.length > 0 || analysis.prematureDonation) {
      const prefix = analysis.prematureDonation
        ? formatNichaLine('เดี๋ยวนะคะ{ADDR}... ทำไมรีบพูดเรื่องบริจาคอวัยวะตอนนี้ล่ะคะ?! ฌิชายังไม่ทันเข้าใจเลยด้วยซ้ำว่าพี่ภัทรเป็นยังไง เมื่อกี้จับมือพี่เขายังอุ่นอยู่เลยนะคะ...', id)
        : formatNichaLine('{ADDR}คะ... คำพูดเมื่อกี๊มันทำให้ฌิชารู้สึกเหมือนถูกเร่งรัดเลยค่ะ ฌิชาเพิ่งสูญเสียสามีไปกะทันหันนะคะ ขอเวลาให้ฌิชาหายใจบ้างได้ไหมคะ...', id);
      return {
        emotion: 'ANGRY',
        cue: 'ชะงักตัวถอยเล็กน้อย ขมวดคิ้ว น้ำเสียงสั่นเครือปนตึงเครียด',
        reply: prefix + ' ' + (nextStep.step <= 4 ? formatNichaLine(nextStep.relativeLineTH, id) : 'ช่วยอธิบายให้ฌิชาเข้าใจด้วยความใจเย็นก่อนได้ไหมคะ?')
      };
    }

    if (analysis.hasMedicalJargonOnly && curStep.step <= 3) {
      return {
        emotion: 'CONFUSED',
        cue: 'ขมวดคิ้ว น้ำตาคลอ ส่ายหน้าช้าๆ อย่างสับสน',
        reply: formatNichaLine('{ADDR}คะ... ศัพท์ภาษาอังกฤษพวกนั้นฌิชาฟังไม่เข้าใจเลยค่ะ หัวมันตื้อไปหมดแล้ว สรุปภาษาธรรมดาให้ฌิชาฟังได้ไหมคะ... ', id) + formatNichaLine(nextStep.relativeLineTH, id)
      };
    }

    // ถ้าสเต็ป 1 ผู้เรียนยังไม่แนะนำชื่อหรืออาชีพเลย ฌิชาจะท้วงถามกลับด้วยความสงสัยก่อน
    if (curStep.step === 1 && !id.introduced) {
      return {
        emotion: 'SHOCK',
        cue: 'มองผู้เรียนอย่างไม่แน่ใจ มือกำทิชชู่แน่น น้ำเสียงสั่นเครือ',
        reply: 'เอ่อ... ขอโทษนะคะ แต่ฌิชายังไม่รู้เลยว่าคุณชื่ออะไร เป็นหมอ เป็นพยาบาล หรือมาจากแผนกไหนเหรอคะ? ' + formatNichaLine(nextStep.relativeLineTH, id)
      };
    }

    const curiousQ = buildCuriousCounterQuestion(analysis, id, curStep.step);
    let bridge = '';
    if (recentSilence && curStep.step >= 3 && curStep.step <= 5) {
      bridge = 'ขอบคุณนะคะที่ยอมนั่งเงียบๆ อยู่เป็นเพื่อน ฌิชาค่อยหายใจออกหน่อยค่ะ... ';
    } else if (curiousQ) {
      bridge = curiousQ + ' ';
    } else if (analysis.hasEmpathy) {
      const warmBridges = [
        'ขอบคุณนะคะ{ADDR}ที่เข้าใจความรู้สึกฌิชา... ',
        'ได้ยิน{ADDR}พูดแบบนี้ ฌิชารู้สึกอุ่นใจขึ้นมานิดนึงค่ะ... ',
        'ขอบคุณนะคะ{ADDR}ที่ไม่เร่งแล้วก็รับฟังฌิชา... '
      ];
      bridge = formatNichaLine(warmBridges[(curStep.step + userText.length) % warmBridges.length], id);
    } else if (analysis.explainsBD) {
      bridge = formatNichaLine('{ADDR}อธิบายแบบนี้ ฌิชาพอจะเริ่มเข้าใจความจริงขึ้นมาบ้างแล้วค่ะ... แม้มันจะเจ็บมากก็ตาม... ', id);
    }

    return {
      emotion: nextStep.emotion,
      cue: nextStep.cueTH,
      reply: bridge + formatNichaLine(nextStep.relativeLineTH, id)
    };
  }

  function buildNichaGeminiPrompt(ctx) {
    const id = ctx.identity || createDefaultIdentity();
    const roleMeta = MULTIDISCIPLINARY_ROLES[id.roleId] || MULTIDISCIPLINARY_ROLES.unknown;
    const recentLog = (ctx.history || []).slice(-6).map(function (m) {
      return (m.role === 'user' ? ('ผู้เรียน (' + roleMeta.labelTH + ')') : 'คุณฌิชา') + ': ' + m.text;
    }).join('\n');

    const signalText = ctx.analysis.prematureDonation
      ? 'รีบพูดเรื่องบริจาคเร็วเกินไปก่อนเข้าใจภาวะสมองตาย!'
      : (ctx.analysis.hitsTrigger.length > 0
          ? 'ใช้คำกดดัน (' + ctx.analysis.hitsTrigger.join(', ') + ')'
          : (ctx.analysis.hasEmpathy ? 'แสดงความเห็นอกเห็นใจดี' : 'ให้ข้อมูลทั่วไป'));

    const topicsStr = (ctx.analysis.knowledgeTopics && ctx.analysis.knowledgeTopics.length)
      ? ctx.analysis.knowledgeTopics.join(', ')
      : 'ยังไม่ได้ลงรายละเอียดเฉพาะทาง';

    const targetLangRule = ctx.lang === 'en'
      ? 'ตอบเป็นภาษาอังกฤษธรรมชาติ (Natural Empathetic English) 2-3 ประโยค เรียกผู้เรียนว่า "' + id.addressTermEN + '"'
      : 'ตอบเป็นภาษาไทยธรรมชาติ 2-3 ประโยค เรียกผู้เรียนว่า "' + id.addressTerm + '" ทุกครั้ง (ห้ามเรียกผิดอาชีพหรือเรียก "คุณพยาบาล" ถ้าผู้เรียนไม่ใช่พยาบาล!)';

    return [
      'คุณกำลังแสดงบทบาทสมมติเป็น "คุณฌิชา" (อายุ 29 ปี) ภรรยาของ "คุณภัทร" (อายุ 32 ปี) ในห้องฝึกสื่อสารคลินิก AI Skill Lab โรงพยาบาลราชวิถี',
      '',
      'ข้อมูลผู้ป่วยและเหตุการณ์:',
      '- คุณภัทรถูกรถยนต์ชนศีรษะฟาดพื้นขณะข้ามถนนบริเวณที่ทำงาน คณะแพทย์ 3 ท่านยืนยันภาวะสมองตายครบ 2 ครั้งแล้ว',
      '- ผู้เรียนที่กำลังสนทนากับคุณเป็น "บุคลากรสหวิชาชีพ" โดยข้อมูลที่ฌิชาเพิ่งทราบตอนนี้:',
      '  * สถานะการแนะนำตัว: ' + (id.introduced ? 'ทราบแล้ว' : 'ยังไม่ทราบ (ผู้เรียนยังไม่บอกว่าเป็นใคร!)'),
      '  * คำเรียก/ชื่อที่ผู้เรียนแนะนำตัวเอง: "' + id.addressTerm + '"',
      '  * อาชีพ/บทบาทที่ตรวจพบ: ' + roleMeta.labelTH + ' (' + roleMeta.nichaKnowledgeTH + ')',
      '  * องค์ความรู้/ประเด็นที่ผู้เรียนเพิ่งพูดถึงในรอบนี้: ' + topicsStr,
      '- ระดับความยาก: ' + (ctx.difficultyId === 'hard' ? 'Hard (อารมณ์เข้มข้น ซักถามลึก ไวต่อคำกดดันมาก)' : 'Normal (โศกเศร้า สับสน เปิดใจเมื่อได้รับความเมตตาและคำอธิบายชัดเจน)'),
      '- ระดับความไว้วางใจ: ' + ctx.trustScore + '/100 | เพิ่งได้รับความเงียบเยียวยา: ' + (ctx.recentSilence ? 'ใช่' : 'ไม่ใช่'),
      '- สัญญาณจากคำพูดล่าสุดของผู้เรียน: ' + signalText,
      '',
      'ประวัติการสนทนาล่าสุด:',
      recentLog,
      'ผู้เรียน (สเต็ป ' + ctx.curStep.step + '): ' + ctx.userText,
      '',
      'กติกาสำคัญมาก (ต้องทำทุกข้อเพื่อให้สมจริงเหมือนมนุษย์ ไม่ใช่หุ่นยนต์):',
      '1. ' + targetLangRule,
      '2. ถ้าผู้เรียนยังไม่เคยบอกชื่อหรืออาชีพเลย ฌิชาต้องถามด้วยความสงสัยก่อนว่า "คุณคือใครคะ มาจากแผนกไหนเหรอคะ"',
      '3. ห้ามแค่ตอบรับเฉยๆ! ฌิชาต้อง "หยิบสิ่งที่ผู้เรียนเพิ่งแสดงความรู้หรือพูดมา" มาถามย้อนกลับด้วยความสงสัยแบบคนทั่วไปที่ไม่รู้ (เช่น สงสัยเรื่องยา เครื่องช่วยหายใจ บทบาทของอาชีพนั้นๆ ขั้นตอน หรือความรู้สึก)',
      '4. จากนั้นค่อยเชื่อมโยงอย่างเป็นธรรมชาติเข้าสู่ประเด็นหลักของสเต็ปที่ ' + ctx.nextStep.step + ' (' + ctx.nextStep.titleTH + ') แนวทางอ้างอิง: "' + formatNichaLine(ctx.nextStep.relativeLineTH, id) + '"',
      '5. ตอบกลับเป็น JSON เท่านั้นในรูปแบบ:',
      '{"reply":"คำพูดของคุณฌิชาเท่านั้น (ไม่มีวงเล็บภาษากายปนในคำพูด)","cue":"ภาษากายสั้นๆ 1 บรรทัด","emotion":"SHOCK|CONFUSED|GRIEF|ANGRY|CALM|PEACEFUL"}'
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
    let base = DECISION_OUTCOMES.DECLINE;
    if (params.nextTrust >= threshold && params.matchedCount >= 6 && params.totalTriggers <= 1) {
      base = DECISION_OUTCOMES.CONSENT;
    } else if (params.nextTrust >= 52 && params.matchedCount >= 4) {
      base = DECISION_OUTCOMES.THINKING;
    }
    const id = params.identity || createDefaultIdentity();
    return Object.assign({}, base, {
      speechTH: formatNichaLine(base.speechTH, id),
      speechEN: formatNichaLine(base.speechEN, id)
    });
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
        ? 'ยอดเยี่ยมมากค่ะ! ท่านสื่อสารในบทบาทสหวิชาชีพได้อย่างอบอุ่นและเป็นมืออาชีพ ครบทั้งการแนะนำตัวสร้างความไว้วางใจ ตอบคำถามย้อนกลับของฌิชาได้อย่างชัดเจน ยึดหลัก Decoupling และเคารพการตัดสินใจของครอบครัวอย่างสมเกียรติ'
        : 'ทำได้ดีมากค่ะ ท่านสามารถประคองจิตใจคุณฌิชาและตอบข้อสงสัยสำคัญได้อย่างใจเย็น การแนะนำตัวพร้อมบทบาทให้ชัดเจนตั้งแต่ต้น เพิ่มจังหวะเว้นความเงียบ 2.5 วินาที และหลีกเลี่ยงถ้อยคำที่เร่งรัดจะช่วยยกระดับความไว้วางใจได้มากยิ่งขึ้นค่ะ',
      goldenMoment: longestMsg ? '“' + longestMsg.text + '”' : 'ท่านรับฟังคุณฌิชาอย่างอ่อนโยนและให้เกียรติคุณภัทรในทุกขั้นตอนค่ะ',
      turningPoint: (params.triggerTotal || 0) > 0
        ? 'พบจังหวะที่สร้างแรงกดดันหรือเร่งเปิดประเด็น ' + params.triggerTotal + ' ครั้ง แนะนำยึดหลัก Decoupling ให้ญาติเข้าใจภาวะสมองตายและมีพื้นที่เสียใจก่อนเสนอทางเลือกค่ะ'
        : ((params.silenceCount || 0) === 0
            ? 'แนะนำทดลองใช้ปุ่ม “🤫 เงียบ 2.5s” ในช่วงที่ฌิชาร้องไห้ (สเต็ป 4) เพื่อให้พื้นที่เยียวยาทางอารมณ์อย่างแท้จริงค่ะ'
            : 'รักษาสมดุลระหว่างความแม่นยำตามบทบาทสหวิชาชีพและความอ่อนโยนได้ดีเยี่ยมค่ะ')
    };
  }

  global.RJCLOUD_SKILLLAB_SCENARIO = {
    version: '2027.69',
    OFFICIAL_CASE: OFFICIAL_CASE,
    EMOTION_META: EMOTION_META,
    MULTIDISCIPLINARY_ROLES: MULTIDISCIPLINARY_ROLES,
    PROP_RESPONSES: PROP_RESPONSES,
    TRIGGER_WORDS: TRIGGER_WORDS,
    TEN_STEPS: TEN_STEPS,
    DECISION_OUTCOMES: DECISION_OUTCOMES,
    RADAR_AXES: RADAR_AXES,
    createDefaultIdentity: createDefaultIdentity,
    formatNichaLine: formatNichaLine,
    extractLearnerIdentity: extractLearnerIdentity,
    analyzeClinicianTurn: analyzeClinicianTurn,
    buildCuriousCounterQuestion: buildCuriousCounterQuestion,
    buildDynamicNichaFallback: buildDynamicNichaFallback,
    buildNichaGeminiPrompt: buildNichaGeminiPrompt,
    parseNichaAiJson: parseNichaAiJson,
    resolveFinalDecision: resolveFinalDecision,
    evaluateFiveAxisDebrief: evaluateFiveAxisDebrief
  };
})(typeof window !== 'undefined' ? window : globalThis);
