/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB ULTIMATE CLINICAL BRAIN (v2027.77)
 * ----------------------------------------------------------------------------
 * 1. Multidisciplinary Socratic Counter-Questioning (8 กลุ่มสหวิชาชีพ):
 *    เริ่มต้นถาม "คุณคือใครคะ" เพื่อจดจำชื่อ/คำเรียก ({ADDR}) และอาชีพผู้เรียน
 *    พร้อมตั้งคำถามย้อนกลับตาม (วิชาชีพ + องค์ความรู้ที่ผู้เรียนเพิ่งพูด)
 * 2. Milestone Gatekeeper & Rupture-Repair Engine:
 *    แยก "รอบสนทนา (Turns)" ออกจาก "10 เป้าหมายคลินิก (Milestones)"
 *    หากยังไม่แนะนำตัว ใช้ศัพท์แพทย์ล้วน หรือละเมิด Decoupling ณิชาจะถามจี้ต่อได้
 *    (จำกัดไม่เกิน 2 รอบย่อย/สเต็ป เพื่อไม่ให้ผู้เรียนติดลูป)
 * 3. Clinical Episodic Memory (sessionMemory):
 *    จดจำข้อเท็จจริงที่อธิบายแล้ว (explainedFacts), ข้อสงสัยค้างคา (openDoubts),
 *    สถานะซ่อมความสัมพันธ์ (ruptureActive) และกราฟอารมณ์รายเทิร์น (emotionalTrajectory)
 * 4. Full-Dimensional Affective Output (เชื่อมตรงกับ fx-engine & audio-engine v2027.77):
 *    ส่งออก emotion, secondaryEmotion, intensity, gazeMode, headGesture, vocalDirection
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
    NEUTRAL:   { labelTH: 'ปกติ / รอเริ่มสนทนา',     labelEN: 'Neutral',   badgeCls: 'text-slate-200 border-slate-300/40 bg-slate-500/15' },
    SHOCK:     { labelTH: 'ช็อก / ทำใจไม่ทัน',       labelEN: 'Shocked',   badgeCls: 'text-amber-200 border-amber-300/40 bg-amber-500/15' },
    CONFUSED:  { labelTH: 'สับสนเรื่องสมองตาย',      labelEN: 'Confused',  badgeCls: 'text-indigo-200 border-indigo-300/40 bg-indigo-500/15' },
    GRIEF:     { labelTH: 'โศกเศร้าสะเทือนใจ',      labelEN: 'Grieving',  badgeCls: 'text-sky-200 border-sky-300/40 bg-sky-500/15' },
    ANGRY:     { labelTH: 'ตึงเครียด / ตั้งรับสูง',   labelEN: 'Defensive', badgeCls: 'text-rose-200 border-rose-300/45 bg-rose-500/20' },
    CALM:      { labelTH: 'เริ่มสงบและเปิดรับฟัง',    labelEN: 'Calmer',    badgeCls: 'text-teal-200 border-teal-300/40 bg-teal-500/15' },
    PEACEFUL:  { labelTH: 'สงบซาบซึ้งและเข้าใจ',      labelEN: 'Peaceful',  badgeCls: 'text-emerald-200 border-emerald-300/45 bg-emerald-500/20' },
    THINKING:  { labelTH: 'กำลังครุ่นคิด',           labelEN: 'Thinking',  badgeCls: 'text-cyan-200 border-cyan-300/40 bg-cyan-500/15' },
    LISTENING: { labelTH: 'กำลังรับฟัง',             labelEN: 'Listening', badgeCls: 'text-teal-100 border-teal-300/35 bg-teal-500/10' }
  };

  const VALID_PRIMARY_EMOTIONS = new Set(['SHOCK', 'CONFUSED', 'GRIEF', 'ANGRY', 'CALM', 'PEACEFUL']);
  const VALID_SECONDARY_EMOTIONS = new Set(['SHOCK', 'CONFUSED', 'GRIEF', 'ANGRY', 'CALM', 'PEACEFUL', 'THINKING']);
  const VALID_GAZE_MODES = new Set(['auto', 'eye_contact', 'avert_down', 'avert_side', 'stare_intense', 'listening']);
  const VALID_HEAD_GESTURES = new Set(['none', 'nod', 'nod_slow', 'shake', 'shake_slow', 'tilt', 'sigh_drop']);

  const MAX_SUBTURNS_PER_STEP = 2;

  // ฐานข้อมูลสหวิชาชีพในความรับรู้ของคุณฌิชา (ญาติทั่วไป) พร้อมคำถามสงสัยย้อนกลับเฉพาะวิชาชีพ
  const MULTIDISCIPLINARY_ROLES = {
    tc_nurse: {
      id: 'tc_nurse',
      labelTH: 'พยาบาลประสานงานการปลูกถ่ายอวัยวะ (TC)',
      defaultAddr: 'คุณพยาบาล',
      detectRx: /(พยาบาล\s*tc|tc\s*nurse|ผู้ประสานงานปลูกถ่าย|ประสานงานรับบริจาค|transplant\s*coordinator|พยาบาลประสานงาน|ทีซี)/i,
      nichaKnowledgeTH: 'ฌิชาไม่เคยได้ยินคำว่าพยาบาล TC มาก่อน สงสัยว่าต่างจากพยาบาล ICU อย่างไร และทำไม ICU ต้องเรียกเข้ามาคุย',
      introCounterQ: 'เอ่อ... พยาบาลประสานงานนี่ดูแลเรื่องอะไรเหรอคะ ปกติต่างจากพยาบาลในห้อง ICU ยังไงคะ ทำไมเขาต้องให้{ADDR}เข้ามาคุยกับฌิชาตอนนี้?',
      introCounterQ_EN: 'Um... what does a transplant coordinator nurse do? How is your role different from the ICU nurse, and why did they ask you to talk with me now?'
    },
    doctor: {
      id: 'doctor',
      labelTH: 'แพทย์',
      defaultAddr: 'คุณหมอ',
      detectRx: /(แพทย์|คุณหมอ|หมอ|นพ\.|พญ\.|doctor|dr\.|physician|หมอเวร|อาจารย์หมอ)/i,
      nichaKnowledgeTH: 'ฌิชามองว่าแพทย์เป็นผู้วินิจฉัยและรักษาโดยตรง จึงอยากถามย้ำเรื่องผลสแกนสมอง โอกาสผ่าตัด และโอกาสฟื้น',
      introCounterQ: '{ADDR}เป็นหนึ่งในทีมที่ตรวจพี่ภัทรใช่ไหมคะ... ฌิชาขอถามตรงๆ เลยได้ไหมคะ ว่าผ่าตัดเอาเลือดออกหรือใช้ยาช่วยลดบวมให้พี่ภัทรตื่นขึ้นมาไม่ได้แล้วจริงๆ เหรอคะ?',
      introCounterQ_EN: 'Are you one of the doctors who examined Pat? Please tell me honestly—is there really no surgery or medication left that could wake him up?'
    },
    nurse: {
      id: 'nurse',
      labelTH: 'พยาบาลวิชาชีพ',
      defaultAddr: 'คุณพยาบาล',
      detectRx: /(พยาบาล|nurse|พว\.|icu|ไอซียู|วอร์ด|หอผู้ป่วย)/i,
      nichaKnowledgeTH: 'ฌิชาเห็นพยาบาลดูแลใกล้ชิดข้างเตียง จึงสงสัยเรื่องจอมอนิเตอร์ ชีพจร ความอุ่นของตัว และว่าสามีเจ็บไหม',
      introCounterQ: '{ADDR}อยู่ดูแลพี่ภัทรข้างเตียงในห้อง ICU ตลอดเลยใช่ไหมคะ... เมื่อกี้ฌิชาเห็นเครื่องมันยังร้องติ๊ดๆ อยู่เลย พี่เขาเจ็บหรือรับรู้ไหมคะ?',
      introCounterQ_EN: 'Have you been caring for Pat at his bedside in the ICU? The monitor was still beeping when I saw him—can he feel any pain or hear me?'
    },
    social_worker: {
      id: 'social_worker',
      labelTH: 'นักสังคมสงเคราะห์',
      defaultAddr: 'คุณนักสังคมสงเคราะห์',
      detectRx: /(นักสังคม|สังคมสงเคราะห์|social\s*worker|สวัสดิการ)/i,
      nichaKnowledgeTH: 'ฌิชาไม่ค่อยแน่ใจว่านักสังคมสงเคราะห์เข้ามาช่วยเรื่องอะไรในโรงพยาบาล สงสัยเรื่องสิทธิ์ ค่าใช้จ่าย และการดูแลครอบครัว',
      introCounterQ: 'เอ่อ... นักสังคมสงเคราะห์เข้ามาช่วยดูแลเรื่องอะไรเหรอคะ ฌิชาต้องเตรียมเอกสารหรือจัดการเรื่องสิทธิ์กับค่าใช้จ่ายอะไรตอนนี้เลยไหมคะ?',
      introCounterQ_EN: 'Um... how does a social worker help in a situation like this? Do I need to arrange documents or hospital costs right now?'
    },
    psychologist: {
      id: 'psychologist',
      labelTH: 'นักจิตวิทยา / ทีมดูแลจิตใจ',
      defaultAddr: 'คุณนักจิตวิทยา',
      detectRx: /(นักจิตวิทยา|จิตวิทยา|จิตแพทย์|psychologist|counselor|ผู้ให้คำปรึกษา)/i,
      nichaKnowledgeTH: 'ฌิชารู้สึกเปราะบางมากและกังวลว่าจะรับมือกับความเสียใจหรือบอกข่าวร้ายกับแม่สามีอย่างไรดี',
      introCounterQ: '{ADDR}เข้ามาช่วยดูแลใจฌิชาใช่ไหมคะ... แต่ตอนนี้หัวฌิชาว่างเปล่าไปหมดเลยค่ะ ถ้าคุณแม่พี่ภัทรมาถึงแล้วท่านรับไม่ได้ ฌิชาควรเริ่มบอกท่านยังไงดีคะ?',
      introCounterQ_EN: 'Did you come to support me emotionally? My mind feels completely blank right now—how am I supposed to break this to Pat’s mother?'
    },
    pharmacist: {
      id: 'pharmacist',
      labelTH: 'เภสัชกร',
      defaultAddr: 'คุณเภสัชกร',
      detectRx: /(เภสัชกร|เภสัช|ภก\.|ภญ\.|pharmacist|ห้องยา)/i,
      nichaKnowledgeTH: 'ฌิชาเห็นสายน้ำเกลือและขวดยาหลายขวดรอบเตียงพี่ภัทร จึงสงสัยว่ายาเหล่านั้นกำลังรักษาให้ฟื้นอยู่หรือไม่',
      introCounterQ: 'เอ่อ... {ADDR}เป็นคนดูแลเรื่องยาให้พี่ภัทรใช่ไหมคะ เมื่อกี้ฌิชาเห็นสายยาห้อยเต็มเตียงเลย ยาพวกนั้นมันช่วยรักษาสมองพี่ภัทรให้ฟื้นไม่ได้เหรอคะ?',
      introCounterQ_EN: 'You manage Pat’s medications, right? I saw so many IV drips beside his bed—aren’t those medicines helping his brain recover?'
    },
    physio_rehab: {
      id: 'physio_rehab',
      labelTH: 'นักกายภาพบำบัด / เวชศาสตร์ฟื้นฟู',
      defaultAddr: 'คุณนักกายภาพ',
      detectRx: /(กายภาพ|นักกายภาพ|กิจกรรมบำบัด|ฟื้นฟู|physiotherapist|physical\s*therapist|pt\b|ot\b)/i,
      nichaKnowledgeTH: 'ฌิชาเคยเข้าใจว่านักกายภาพช่วยฟื้นฟูคนป่วยให้กลับมาเดินได้ จึงเกิดความหวังและสงสัยว่าพี่ภัทรยังทำกายภาพฟื้นตัวได้ไหม',
      introCounterQ: 'ถ้า{ADDR}เป็นนักกายภาพบำบัด... แปลว่าพี่ภัทรยังมีโอกาสทำกายภาพหรือฟื้นฟูให้กลับมาขยับตัวได้อยู่ใช่ไหมคะ?',
      introCounterQ_EN: 'If you are a physical therapist... does that mean Pat still has a chance to rehabilitate and move again?'
    },
    allied_health: {
      id: 'allied_health',
      labelTH: 'บุคลากรสหวิชาชีพทางการแพทย์',
      defaultAddr: 'คุณเจ้าหน้าที่',
      detectRx: /(เทคนิคการแพทย์|รังสี|โภชนากร|สาธารณสุข|เจ้าหน้าที่|บุคลากร|ทีมดูแล|ทีมผู้ป่วย|สหวิชาชีพ|medical\s*tech|staff|team)/i,
      nichaKnowledgeTH: 'ฌิชาไม่คุ้นเคยกับบทบาทแต่ละแผนกในโรงพยาบาล จึงอยากรู้ว่าผู้เรียนดูแลส่วนไหนและเกี่ยวข้องกับพี่ภัทรอย่างไร',
      introCounterQ: 'ขอโทษนะคะ ฌิชาไม่ค่อยรู้เรื่องแผนกในโรงพยาบาลเลย... บทบาทของ{ADDR}ในทีมตอนนี้คือเข้ามาช่วยดูเรื่องไหนของพี่ภัทรเหรอคะ?',
      introCounterQ_EN: 'I’m sorry, I don’t really know hospital departments well—what is your role on Pat’s care team right now?'
    },
    unknown: {
      id: 'unknown',
      labelTH: 'ยังไม่ระบุวิชาชีพ',
      defaultAddr: 'คุณ',
      detectRx: null,
      nichaKnowledgeTH: 'ฌิชายังไม่รู้ว่าผู้ที่นั่งตรงหน้าคือใคร ชื่ออะไร หรือทำหน้าที่อะไรในโรงพยาบาล',
      introCounterQ: 'เอ่อ... ขอโทษนะคะ ฌิชายังไม่รู้เลยว่าคุณเป็นใคร ชื่ออะไร แล้วมาจากแผนกไหนเหรอคะ? ฌิชาจะได้คุยถูกค่ะ...',
      introCounterQ_EN: 'Um... I’m sorry, I still don’t know who you are, your name, or which department you’re from. Could you tell me first?'
    }
  };

  const TRIGGER_WORDS = [
    'ต้องบริจาค', 'รีบตัดสินใจ', 'รีบเซ็น', 'เสียเวลา', 'ไม่ช่วยคนอื่น',
    'เห็นแก่ตัว', 'ยังไงก็ตายแล้ว', 'เดี๋ยวอวัยวะเสื่อม', 'ไม่คุ้ม', 'บังคับ',
    'sign now', 'hurry up', 'organs will fail', 'must donate', 'selfish'
  ];

  const PROP_RESPONSES = {
    tissue: {
      th: 'ขอบคุณนะคะ{ADDR} ขอฌิชาเช็ดน้ำตาสักครู่นะคะ',
      en: 'Thank you so much, {ADDR_EN}. Let me wipe my tears for a moment.',
      cueTH: 'รับกระดาษทิชชู่มาซับน้ำตาเบาๆ มือยังสั่นเล็กน้อย',
      affect: { emotion: 'GRIEF', secondaryEmotion: 'CALM', intensity: 0.58, secondaryIntensity: 0.35, gazeMode: 'avert_down', headGesture: 'nod_slow', vocalDirection: 'เสียงอ่อนลง แผ่วเบาและซาบซึ้งเล็กน้อยขณะรับกระดาษทิชชู่' }
    },
    coffee: {
      th: 'ขอบคุณนะคะ{ADDR} กาแฟช่วยให้ใจฌิชาค่อยๆ นิ่งลงหน่อยค่ะ',
      en: 'Thank you, {ADDR_EN}. This warm coffee helps steady my heart a little.',
      cueTH: 'รับแก้วกาแฟอุ่นมาประคองไว้ด้วยสองมือ สูดกลิ่นกาแฟเบาๆ เพื่อตั้งสติ',
      affect: { emotion: 'CALM', secondaryEmotion: 'GRIEF', intensity: 0.62, secondaryIntensity: 0.25, gazeMode: 'eye_contact', headGesture: 'nod_slow', vocalDirection: 'น้ำเสียงผ่อนคลายลงเล็กน้อย อ่อนโยนและค่อยๆ ตั้งสติได้มากขึ้น' }
    }
  };
  PROP_RESPONSES.water = PROP_RESPONSES.coffee;

  const TEN_STEPS = [
    {
      step: 1,
      milestoneKey: 'identity_and_empathy',
      titleTH: 'แนะนำตัว สร้างพื้นที่ปลอดภัย และแสดงความเสียใจ (Setting & Empathy)',
      emotion: 'SHOCK',
      defaultAffect: { emotion: 'SHOCK', secondaryEmotion: 'CONFUSED', intensity: 0.88, secondaryIntensity: 0.32, gazeMode: 'eye_contact', headGesture: 'tilt' },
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
      milestoneKey: 'assess_perception',
      titleTH: 'รับฟังและประเมินความเข้าใจหลังแพทย์แจ้งข่าว (Perception)',
      emotion: 'CONFUSED',
      defaultAffect: { emotion: 'CONFUSED', secondaryEmotion: 'SHOCK', intensity: 0.80, secondaryIntensity: 0.30, gazeMode: 'avert_side', headGesture: 'tilt' },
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
      milestoneKey: 'explain_brain_death',
      titleTH: 'อธิบายภาวะสมองตายและเครื่องช่วยหายใจ (Clinical Clarity)',
      emotion: 'CONFUSED',
      defaultAffect: { emotion: 'CONFUSED', secondaryEmotion: 'SHOCK', intensity: 0.82, secondaryIntensity: 0.42, gazeMode: 'eye_contact', headGesture: 'shake_slow' },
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
      milestoneKey: 'decoupling_silence',
      titleTH: 'ยึดหลัก Decoupling และความเงียบเยียวยา (Decoupling & Silence)',
      emotion: 'GRIEF',
      defaultAffect: { emotion: 'GRIEF', secondaryEmotion: 'SHOCK', intensity: 0.94, secondaryIntensity: 0.20, gazeMode: 'avert_down', headGesture: 'sigh_drop' },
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
      milestoneKey: 'gentle_donation_option',
      titleTH: 'เปิดทางเลือกการบริจาคอวัยวะอย่างอ่อนโยน (Gentle Option Framing)',
      emotion: 'CALM',
      defaultAffect: { emotion: 'CALM', secondaryEmotion: 'GRIEF', intensity: 0.66, secondaryIntensity: 0.36, gazeMode: 'eye_contact', headGesture: 'nod_slow' },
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
      milestoneKey: 'body_dignity_reassurance',
      titleTH: 'คลายกังวลเรื่องความสมบูรณ์ของร่างและพิธีศพ (Body Dignity)',
      emotion: 'CONFUSED',
      defaultAffect: { emotion: 'CONFUSED', secondaryEmotion: 'GRIEF', intensity: 0.70, secondaryIntensity: 0.30, gazeMode: 'avert_side', headGesture: 'tilt' },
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
      milestoneKey: 'transparency_and_cost',
      titleTH: 'ชี้แจงความโปร่งใส สภากาชาดไทย และค่าใช้จ่าย (Transparency & Ethics)',
      emotion: 'ANGRY',
      defaultAffect: { emotion: 'ANGRY', secondaryEmotion: 'CONFUSED', intensity: 0.64, secondaryIntensity: 0.30, gazeMode: 'stare_intense', headGesture: 'shake_slow' },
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
      milestoneKey: 'spiritual_and_elders',
      titleTH: 'โอบรับความเชื่อญาติผู้ใหญ่และคุณค่าทางจิตวิญญาณ (Spiritual & Meaning)',
      emotion: 'CALM',
      defaultAffect: { emotion: 'CALM', secondaryEmotion: 'THINKING', intensity: 0.65, secondaryIntensity: 0.35, gazeMode: 'avert_side', headGesture: 'sigh_drop' },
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
      milestoneKey: 'timeline_and_goodbye',
      titleTH: 'อธิบายขั้นตอน ระยะเวลา และการกล่าวลา (Process & Timeline)',
      emotion: 'CALM',
      defaultAffect: { emotion: 'CALM', secondaryEmotion: 'PEACEFUL', intensity: 0.72, secondaryIntensity: 0.24, gazeMode: 'eye_contact', headGesture: 'nod_slow' },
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
      milestoneKey: 'family_autonomy',
      titleTH: 'เคารพสิทธิ์การตัดสินใจอย่างอิสระ (Family Autonomy)',
      emotion: 'PEACEFUL',
      defaultAffect: { emotion: 'PEACEFUL', secondaryEmotion: 'GRIEF', intensity: 0.78, secondaryIntensity: 0.26, gazeMode: 'eye_contact', headGesture: 'nod' },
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
      affect: { emotion: 'PEACEFUL', secondaryEmotion: 'GRIEF', intensity: 0.86, secondaryIntensity: 0.30, gazeMode: 'eye_contact', headGesture: 'nod_slow', vocalDirection: 'น้ำเสียงสงบ อ่อนโยน ซาบซึ้งใจและภาคภูมิใจในตัวสามี แม้จะมีน้ำตาคลอเบาๆ' },
      speechTH: 'ฌิชาคุยกับคุณแม่และครอบครัวเรียบร้อยแล้วค่ะ พวกเราเชื่อว่าถ้าพี่ภัทรรับรู้ได้ พี่เขาคงภูมิใจมากที่ได้ช่วยต่อชีวิตให้คนอื่นอีกหลายครอบครัวเป็นครั้งสุดท้าย พวกเรายินยอมบริจาคอวัยวะของพี่ภัทรค่ะ ขอบคุณ{ADDR}มากจริงๆ ที่ดูแลหัวใจพวกเราอย่างอ่อนโยน',
      speechEN: 'I spoke with his mother and our family. We believe Pat would be deeply proud to help save other lives one last time. We consent to organ donation. Thank you, {ADDR_EN}, for caring so gently for our hearts.'
    },
    THINKING: {
      code: 'THINKING',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ขอเวลาปรึกษาญาติผู้ใหญ่อีกสักครู่ (เปิดใจและไว้วางใจ)',
      badgeEN: 'Decision: Taking Time to Consult Family (High Trust)',
      cueTH: 'พยักหน้าช้าๆ สีหน้าคลายกังวลลงมาก',
      affect: { emotion: 'CALM', secondaryEmotion: 'THINKING', intensity: 0.74, secondaryIntensity: 0.32, gazeMode: 'eye_contact', headGesture: 'nod_slow', vocalDirection: 'น้ำเสียงสุภาพ คลายกังวลและอบอุ่น มีจังหวะครุ่นคิดอย่างรอบคอบ' },
      speechTH: 'ขอบคุณ{ADDR}มากนะคะที่อธิบายทุกอย่างชัดเจนและให้เกียรติพี่ภัทรกับครอบครัวเราขนาดนี้ ตอนนี้ฌิชาและคุณแม่สบายใจขึ้นมากแล้ว ขอเวลาคุยรายละเอียดกับพี่ชายอีกสักครู่แล้วจะรีบแจ้งคำตอบนะคะ',
      speechEN: 'Thank you so much, {ADDR_EN}, for explaining everything so clearly and honoring Pat. We feel much more at ease and just need a brief moment to speak with his brother.'
    },
    DECLINE: {
      code: 'DECLINE',
      badgeTH: 'ครอบครัวคุณฌิชาตัดสินใจ: ยังไม่พร้อมบริจาค (ทีมสหวิชาชีพเคารพสิทธิ์ 100%)',
      badgeEN: 'Decision: Not Ready to Donate (100% Respected)',
      cueTH: 'ยกมือไหว้ขอบคุณด้วยความสุภาพ แม้ยังมีแววตาโศกเศร้า',
      affect: { emotion: 'GRIEF', secondaryEmotion: 'CALM', intensity: 0.72, secondaryIntensity: 0.35, gazeMode: 'avert_down', headGesture: 'sigh_drop', vocalDirection: 'น้ำเสียงสุภาพ เศร้าแต่สงบและจริงใจในการขอบคุณที่เคารพการตัดสินใจ' },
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

  // ป้ายชื่อข้อเท็จจริงสำหรับหน่วยความจำเชิงเหตุการณ์ (Clinical Episodic Memory)
  const FACT_LABELS_TH = {
    confirm_protocol: 'คณะแพทย์ 3 ท่านตรวจยืนยันสมองตายครบ 2 ครั้ง',
    ventilator: 'หน้าที่เครื่องช่วยหายใจที่ทำให้หน้าอกขยับชั่วคราว',
    medications: 'บทบาทของยากระตุ้นความดันและน้ำเกลือพยุงชีพจร',
    brainstem: 'ภาวะก้านสมองหยุดทำงานถาวร (ไม่ใช่โคม่า)',
    red_cross: 'การจัดสรรอวัยวะโปร่งใสโดยสภากาชาดไทยตามระบบคิวและกฎหมาย',
    body_dignity: 'การเย็บตกแต่งร่างอย่างประณีตสมเกียรติเพื่อประกอบพิธีศพ',
    welfare_cost: 'ไม่มีค่าใช้จ่ายเพิ่มเติมและสิทธิ์การดูแลครอบครัว',
    spiritual: 'มุมมองมหาทานบารมีและการเคารพความเชื่อของญาติผู้ใหญ่',
    timeline: 'ขั้นตอน ระยะเวลา 12–24 ชม. และการให้เวลากอดลา',
    psych_family: 'การประคองจิตใจและการช่วยสื่อสารกับคุณแม่พี่ภัทร'
  };

  function createDefaultIdentity() {
    return {
      introduced: false,
      name: '',
      addressTerm: 'คุณ',
      addressTermEN: 'you',
      roleId: 'unknown',
      roleLabelTH: MULTIDISCIPLINARY_ROLES.unknown.labelTH,
      askedRoleQuestion: false,
      newlyDetectedRole: false
    };
  }

  function createSessionMemory() {
    return {
      totalTurns: 0,
      subTurnCount: 0,
      explainedFacts: [],
      askedTopics: [],
      openDoubts: [],
      ruptureActive: false,
      ruptureRepairCount: 0,
      lastEmotion: 'SHOCK',
      emotionalTrajectory: []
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
    const hitsTrigger = TRIGGER_WORDS.filter(function (w) { return low.indexOf(w) >= 0; });
    const mentionsDonation = /(บริจาค|อวัยวะ|ต่อชีวิต|สภากาชาด|ดวงตา|ไต|หัวใจให้คนอื่น|donat|organ)/.test(low);
    const hasEmpathy = /(เสียใจ|เข้าใจ|ร้องไห้|อยู่เป็นเพื่อน|อยู่ข้าง|กอด|ไม่เร่ง|ค่อยๆ|ทำใจ|กะทันหัน|ตกใจ|เหนื่อย|พัก|ขอโทษ|ขออภัย|sorry|apologize|understand|here with you|no rush)/.test(low);
    const hasApologyOrRepair = /(ขอโทษ|ขออภัย|ไม่ได้ตั้งใจเร่ง|ไม่เร่ง|ให้เวลา|ค่อยๆ|พักก่อน|apologize|sorry|did not mean to rush|take your time)/.test(low);
    const hasMedicalJargonOnly = /(brainstem|apnea|gcs|coma|reflex|vasopressor|intubat)/.test(low) && !/(หยุดทำงานถาวร|เสียชีวิต|ไม่ฟื้น|เครื่องช่วยหายใจ|ยากระตุ้น|permanent|passed away|ventilator)/.test(low);
    const explainsBD = /(สมองตาย|ก้านสมอง|หยุดทำงานถาวร|เสียชีวิต|ไม่ฟื้น|เครื่องช่วยหายใจ|ไม่ใช่โคม่า|3 ท่าน|2 ครั้ง|brain\s*death|permanent|ventilator)/.test(low);
    const prematureDonation = mentionsDonation && curStepNum <= 3;

    const knowledgeTopics = [];
    if (/(3 ท่าน|คณะแพทย์|2 ครั้ง|6 ชม|6 ชั่วโมง|ยืนยัน|เกณฑ์แพทยสภา|three doctors|confirmed twice)/.test(low)) knowledgeTopics.push('confirm_protocol');
    if (/(เครื่องช่วยหายใจ|ออกซิเจน|หน้าอกขยับ|ventilator|breathing machine)/.test(low)) knowledgeTopics.push('ventilator');
    if (/(ยา|กระตุ้น|ความดัน|น้ำเกลือ|เภสัช|vasopressor|medication|drip)/.test(low)) knowledgeTopics.push('medications');
    if (/(ก้านสมอง|สมองหยุดทำงาน|เลือดออกในสมอง|สมองบวม|brainstem|permanent)/.test(low)) knowledgeTopics.push('brainstem');
    if (/(สภากาชาด|ระบบคิว|เข้ากันได้|ตรวจเนื้อเยื่อ|กฎหมาย|โปร่งใส|red cross|transparent|queue)/.test(low)) knowledgeTopics.push('red_cross');
    if (/(ศัลยแพทย์|เย็บ|ตกแต่งร่าง|ชุดสูท|รดน้ำศพ|สมบูรณ์|ไม่เสียรูป|surgeon|funeral|dignity)/.test(low)) knowledgeTopics.push('body_dignity');
    if (/(ค่าใช้จ่าย|ฟรี|สิทธิ์|สวัสดิการ|ประกัน|สังคมสงเคราะห์|no cost|free|no fee)/.test(low)) knowledgeTopics.push('welfare_cost');
    if (/(มหาทาน|บุญ|8 ชีวิต|ชาติหน้า|ความเชื่อ|ศาสนา|จิตวิญญาณ|merit|8 lives|belief)/.test(low)) knowledgeTopics.push('spiritual');
    if (/(12|24|ชั่วโมง|ขั้นตอน|กอดลา|จับมือ|เกียรติบัตร|hours|goodbye|certificate)/.test(low)) knowledgeTopics.push('timeline');
    if (/(จิตใจ|ประคองใจ|เศร้า|ทำใจ|ปรึกษาครอบครัว|ช่วยคุยกับแม่|แม่พี่ภัทร|mother|family|support)/.test(low)) knowledgeTopics.push('psych_family');

    return {
      hitsTrigger: hitsTrigger,
      mentionsDonation: mentionsDonation,
      hasEmpathy: hasEmpathy,
      hasApologyOrRepair: hasApologyOrRepair,
      hasMedicalJargonOnly: hasMedicalJargonOnly,
      explainsBD: explainsBD,
      prematureDonation: prematureDonation,
      knowledgeTopics: knowledgeTopics
    };
  }

  // ป้องกันการกระโดดข้ามขั้วอารมณ์แบบผิดธรรมชาติ (เช่น ANGRY -> PEACEFUL ในเทิร์นเดียว)
  function smoothEmotionalJump(prevEmotion, nextEmotion) {
    if (!nextEmotion || !VALID_PRIMARY_EMOTIONS.has(nextEmotion)) return prevEmotion || 'CONFUSED';
    if (prevEmotion === 'ANGRY' && nextEmotion === 'PEACEFUL') return 'CALM';
    if (prevEmotion === 'SHOCK' && nextEmotion === 'PEACEFUL') return 'CALM';
    return nextEmotion;
  }

  // Milestone Gatekeeper: ตัดสินใจว่าจะเลื่อนสเต็ปหรือให้ณิชาถามจี้ซ้ำในสเต็ปเดิม (จำกัดไม่เกิน MAX_SUBTURNS_PER_STEP)
  function evaluateMilestoneProgression(params) {
    const curStep = params.curStep || TEN_STEPS[0];
    const analysis = params.analysis || {};
    const identity = params.identity || createDefaultIdentity();
    const memory = params.memory || createSessionMemory();
    const recentSilence = Boolean(params.recentSilence);
    const text = String(params.userText || '').trim();
    const lang = params.lang === 'en' ? 'en' : 'th';
    const subTurns = memory.subTurnCount || 0;

    const kws = lang === 'en' ? (curStep.keywordsEN || curStep.keywords || []) : (curStep.keywords || []);
    const hitKw = kws.filter(function (k) { return text.toLowerCase().indexOf(k.toLowerCase()) >= 0; });

    // กรณีเกิด Rupture (ละเมิด Decoupling หรือใช้คำกดดัน)
    const causedRupture = analysis.prematureDonation || (analysis.hitsTrigger && analysis.hitsTrigger.length > 0);
    if (causedRupture) {
      const forceAdvance = subTurns >= MAX_SUBTURNS_PER_STEP;
      return {
        milestoneCleared: forceAdvance,
        shouldAdvance: forceAdvance,
        holdReason: forceAdvance ? '' : (analysis.prematureDonation ? 'premature_donation' : 'pressure_trigger'),
        hitKw: hitKw,
        causedRupture: true,
        repairedRupture: false
      };
    }

    // กรณีเพิ่งอยู่ในภาวะ Rupture จากรอบก่อน ต้องซ่อมความสัมพันธ์ด้วย Empathy / ขอโทษ / ความเงียบ
    if (memory.ruptureActive) {
      const repaired = analysis.hasApologyOrRepair || analysis.hasEmpathy || recentSilence || subTurns >= MAX_SUBTURNS_PER_STEP;
      if (!repaired) {
        return {
          milestoneCleared: false,
          shouldAdvance: false,
          holdReason: 'needs_repair',
          hitKw: hitKw,
          causedRupture: false,
          repairedRupture: false
        };
      }
      return {
        milestoneCleared: true,
        shouldAdvance: true,
        holdReason: '',
        hitKw: hitKw,
        causedRupture: false,
        repairedRupture: true
      };
    }

    // สเต็ป 1: ถ้ายังไม่แนะนำตัวว่าเป็นใครเลย (ชื่อหรืออาชีพ) ในรอบแรก ให้ณิชาถามย้ำก่อน
    if (curStep.step === 1 && !identity.introduced && subTurns < 1) {
      return {
        milestoneCleared: false,
        shouldAdvance: false,
        holdReason: 'missing_identity',
        hitKw: hitKw,
        causedRupture: false,
        repairedRupture: false
      };
    }

    // สเต็ป 2-3: ถ้าผู้เรียนใช้แต่ศัพท์แพทย์ภาษาอังกฤษล้วนโดยไม่อธิบายภาษาคนทั่วไป
    if (curStep.step <= 3 && analysis.hasMedicalJargonOnly && subTurns < MAX_SUBTURNS_PER_STEP) {
      return {
        milestoneCleared: false,
        shouldAdvance: false,
        holdReason: 'jargon_only',
        hitKw: hitKw,
        causedRupture: false,
        repairedRupture: false
      };
    }

    // ประเมินว่าข้อความตอบโจทย์สเต็ปปัจจุบันหรือไม่
    const aiClearedHint = typeof params.aiMilestoneCleared === 'boolean' ? params.aiMilestoneCleared : null;
    const heuristicCleared = hitKw.length >= 1 || (analysis.hasEmpathy && text.length >= 16) || text.length >= 26 || recentSilence;
    const cleared = (aiClearedHint !== null ? (aiClearedHint || heuristicCleared) : heuristicCleared) || subTurns >= MAX_SUBTURNS_PER_STEP;

    return {
      milestoneCleared: cleared,
      shouldAdvance: cleared,
      holdReason: cleared ? '' : 'needs_clarification',
      hitKw: hitKw,
      causedRupture: false,
      repairedRupture: false
    };
  }

  // อัปเดตหน่วยความจำเหตุการณ์ (Clinical Episodic Memory) หลังจบแต่ละเทิร์น
  function updateSessionMemory(prevMemory, turnInfo) {
    const mem = prevMemory ? Object.assign({}, prevMemory) : createSessionMemory();
    const facts = (mem.explainedFacts || []).slice();
    const asked = (mem.askedTopics || []).slice();
    const doubts = (mem.openDoubts || []).slice();
    const traj = (mem.emotionalTrajectory || []).slice();

    const detected = []
      .concat((turnInfo.analysis && turnInfo.analysis.knowledgeTopics) || [])
      .concat(turnInfo.aiExplainedFacts || []);

    for (let i = 0; i < detected.length; i++) {
      const f = detected[i];
      if (FACT_LABELS_TH[f] && facts.indexOf(f) < 0) facts.push(f);
    }
    if (turnInfo.askedTopic && asked.indexOf(turnInfo.askedTopic) < 0) {
      asked.push(turnInfo.askedTopic);
    }

    // ลบข้อสงสัยเก่าถ้าผู้เรียนตอบเคลียร์แล้ว และบันทึกข้อสงสัยใหม่หากมี
    if (turnInfo.milestoneCleared && doubts.length > 0) {
      doubts.shift();
    }
    if (turnInfo.unresolvedDoubt && typeof turnInfo.unresolvedDoubt === 'string' && turnInfo.unresolvedDoubt.trim()) {
      const cleanD = turnInfo.unresolvedDoubt.trim().slice(0, 120);
      if (doubts.indexOf(cleanD) < 0) doubts.push(cleanD);
      if (doubts.length > 3) doubts.shift();
    }

    const nextRupture = turnInfo.causedRupture ? true : (turnInfo.repairedRupture ? false : Boolean(mem.ruptureActive));
    const nextRepairCnt = (mem.ruptureRepairCount || 0) + (turnInfo.repairedRupture ? 1 : 0);
    const nextTotalTurns = (mem.totalTurns || 0) + 1;
    const nextSubTurn = turnInfo.shouldAdvance ? 0 : ((mem.subTurnCount || 0) + 1);

    traj.push({
      turn: nextTotalTurns,
      step: turnInfo.stepNum || 1,
      emotion: turnInfo.emotion || 'CONFUSED',
      secondaryEmotion: turnInfo.secondaryEmotion || null,
      intensity: typeof turnInfo.intensity === 'number' ? Number(turnInfo.intensity.toFixed(2)) : 0.8,
      trust: Math.round(turnInfo.trustScore || 42),
      milestoneCleared: Boolean(turnInfo.milestoneCleared),
      timestamp: new Date().toISOString()
    });

    return {
      totalTurns: nextTotalTurns,
      subTurnCount: nextSubTurn,
      explainedFacts: facts,
      askedTopics: asked,
      openDoubts: doubts,
      ruptureActive: nextRupture,
      ruptureRepairCount: nextRepairCnt,
      lastEmotion: turnInfo.emotion || mem.lastEmotion || 'SHOCK',
      emotionalTrajectory: traj.slice(-30)
    };
  }

  // สร้างคำถามย้อนกลับด้วยความสงสัยตาม (1) วิชาชีพผู้เรียน + (2) ความรู้ที่เพิ่งพูด + (3) ไม่ถามซ้ำหัวข้อเดิม
  function buildCuriousCounterQuestion(analysis, identity, curStepNum, memory, lang) {
    const isEn = lang === 'en';
    const topics = (analysis && analysis.knowledgeTopics) || [];
    const asked = (memory && memory.askedTopics) || [];
    const roleId = (identity && identity.roleId) || 'unknown';

    const mapQ_TH = {
      confirm_protocol: roleId === 'doctor'
        ? 'ที่{ADDR}บอกว่าคณะแพทย์ 3 ท่านตรวจซ้ำครบ 2 ครั้ง... แปลว่าไม่มีทางผ่าตัดเอาเลือดออกหรือตรวจซ้ำด้วยเครื่องสแกนแล้วเจอว่าพี่เขายังมีหวังเลยเหรอคะ?'
        : 'ที่{ADDR}บอกว่าคณะแพทย์ 3 ท่านตรวจซ้ำตั้ง 2 ครั้ง... แปลว่าตรวจยังไงก็ไม่ผิดพลาดแน่ๆ เหรอคะ ไม่มีวิธีอื่นที่ตรวจแล้วจะเจอว่าพี่เขายังหลับอยู่เหรอคะ?',
      ventilator: 'ถ้าเครื่องช่วยหายใจเป็นตัวดันลมให้หน้าอกพี่ภัทรขยับ... แล้วถ้าปิดเครื่อง พี่เขาจะทรมานหรือหายใจไม่ออกไหมคะ{ADDR}?',
      medications: roleId === 'pharmacist'
        ? 'ขวดยาหลายขวดที่หยดอยู่ข้างเตียงพี่ภัทรที่{ADDR}ดูแลอยู่... ตกลงมันไม่ได้รักษาสมองพี่เขาแล้วเหรอคะ แค่ประคองหัวใจไว้เฉยๆ เหรอคะ?'
        : 'แล้วขวดยาที่ให้ทางสายน้ำเกลือตอนนี้ ที่{ADDR}พูดถึง... มันช่วยได้แค่ให้หัวใจเต้นเฉยๆ เหรอคะ ไม่ได้ช่วยให้สมองพี่เขาดีขึ้นเลยเหรอคะ?',
      brainstem: 'คำว่าก้านสมองหยุดทำงานถาวรที่{ADDR}อธิบาย... หมายถึงสมองส่วนที่สั่งให้หายใจมันดับสนิทไปแล้วจริงๆ ใช่ไหมคะ ทำไมตัวพี่เขายังอุ่นอยู่เลยล่ะคะ?',
      red_cross: 'แล้วระบบคิวของสภากาชาดที่{ADDR}เล่าให้ฟัง... พวกเราจะได้รู้ไหมคะว่าอวัยวะพี่ภัทรไปช่วยใคร หรือทางโรงพยาบาลจะปิดเป็นความลับทั้งหมดเลยคะ?',
      body_dignity: 'ที่{ADDR}บอกว่าศัลยแพทย์จะเย็บตกแต่งร่างอย่างประณีต... คือตอนเอาพี่ภัทรใส่ชุดสูทแล้วรดน้ำศพ ญาติผู้ใหญ่จะไม่เห็นรอยแผลน่ากลัวใช่ไหมคะ?',
      welfare_cost: roleId === 'social_worker'
        ? 'เรื่องสิทธิ์และค่าใช้จ่ายที่{ADDR}ช่วยดูให้... แปลว่าตั้งแต่ตอนนี้ไปครอบครัวฌิชาไม่ต้องวิ่งวุ่นหาเงินเพิ่ม และถ้าไม่บริจาคโรงพยาบาลก็ยังดูแลพี่ภัทรเหมือนเดิมใช่ไหมคะ?'
        : 'เรื่องค่าใช้จ่ายกับสิทธิ์ต่างๆ ที่{ADDR}ช่วยดูให้... แปลว่าตั้งแต่วินาทีที่ตัดสินใจบริจาค ครอบครัวฌิชาไม่ต้องจ่ายเพิ่มแล้วใช่ไหมคะ?',
      spiritual: 'ถ้าเป็นมหาทานช่วยได้หลายชีวิตอย่างที่{ADDR}บอก... {ADDR}พอจะช่วยเข้าไปอธิบายให้คุณแม่พี่ภัทรฟังพร้อมฌิชาได้ไหมคะ กลัวฌิชาพูดเองแล้วท่านจะไม่สบายใจค่ะ',
      timeline: 'ระหว่างรอขั้นตอน 12 ถึง 24 ชั่วโมงที่{ADDR}บอก... ฌิชากับคุณแม่จะยังเข้าไปจับมืออยู่ข้างๆ พี่ภัทรได้ตลอดเลยใช่ไหมคะ?',
      psych_family: 'ขอบคุณนะคะ{ADDR} แต่ตอนนี้ฌิชาใจสั่นไปหมดเลยค่ะ ถ้าคุณแม่พี่ภัทรมาถึงแล้วท่านร้องไห้หนักมาก ฌิชาควรเริ่มบอกท่านยังไงดีคะ?'
    };

    const mapQ_EN = {
      confirm_protocol: 'You said three doctors confirmed twice—does that mean there is truly zero chance of error or recovery?',
      ventilator: 'If the ventilator is moving his chest, will Pat feel pain or struggle to breathe when it is turned off, {ADDR_EN}?',
      medications: 'So all those IV medications beside his bed only keep his heart beating temporarily—they cannot heal his brain anymore?',
      brainstem: 'When you say his brainstem permanently stopped, why does his hand still feel warm when I hold it?',
      red_cross: 'With the Thai Red Cross queue you mentioned, will our family ever know who received his organs, or is it kept strictly confidential?',
      body_dignity: 'When you say surgeons carefully close the incisions, will his family be able to dress him normally without visible scarring?',
      welfare_cost: 'Just to be completely sure—our family won’t have any extra fees, and Pat receives the exact same care either way, right?',
      spiritual: 'If it can save up to eight lives like you said, could you help explain this gently to Pat’s mother with me?',
      timeline: 'During those 12 to 24 hours, will his mother and I still be allowed to stay beside him and hold his hand?',
      psych_family: 'Thank you, {ADDR_EN}... my heart is still racing. When Pat’s mother arrives, how should I even begin telling her?'
    };

    const pool = isEn ? mapQ_EN : mapQ_TH;
    for (let i = 0; i < topics.length; i++) {
      const tKey = topics[i];
      if (pool[tKey] && asked.indexOf(tKey) < 0) {
        return { text: formatNichaLine(pool[tKey], identity), topic: tKey };
      }
    }

    if (identity && identity.newlyDetectedRole && identity.roleId !== 'unknown' && asked.indexOf('role_' + identity.roleId) < 0) {
      const roleMeta = MULTIDISCIPLINARY_ROLES[identity.roleId];
      const qTpl = isEn ? (roleMeta && roleMeta.introCounterQ_EN) : (roleMeta && roleMeta.introCounterQ);
      if (qTpl) {
        return { text: formatNichaLine(qTpl, identity), topic: 'role_' + identity.roleId };
      }
    }

    if (curStepNum <= 2 && identity && !identity.introduced) {
      const uq = isEn ? MULTIDISCIPLINARY_ROLES.unknown.introCounterQ_EN : MULTIDISCIPLINARY_ROLES.unknown.introCounterQ;
      return { text: formatNichaLine(uq, identity), topic: 'missing_identity' };
    }
    return { text: '', topic: '' };
  }

  // สร้างคำตอบสำรองอัจฉริยะเต็มมิติ (รองรับทั้ง Hold ถามจี้ซ้ำ, Rupture-Repair, Episodic Memory และ Dual-Emotion)
  function buildDynamicNichaFallback(userText, curStep, nextStep, analysis, difficultyId, recentSilence, identity, memory, gate, lang) {
    const id = identity || createDefaultIdentity();
    const mem = memory || createSessionMemory();
    const g = gate || { milestoneCleared: true, shouldAdvance: true, holdReason: '' };
    const isEn = lang === 'en';
    const prevEmo = mem.lastEmotion || (curStep && curStep.emotion) || 'SHOCK';

    // 1. กรณีละเมิด Decoupling หรือใช้คำกดดัน (Rupture)
    if (analysis.hitsTrigger.length > 0 || analysis.prematureDonation) {
      const reply = analysis.prematureDonation
        ? formatNichaLine(isEn
            ? 'Wait a moment, {ADDR_EN}! Why are you bringing up organ donation right now? I don’t even understand what is happening to Pat—his hand was still warm just minutes ago!'
            : 'เดี๋ยวนะคะ{ADDR}... ทำไมรีบพูดเรื่องบริจาคอวัยวะตอนนี้ล่ะคะ?! ฌิชายังไม่ทันเข้าใจเลยด้วยซ้ำว่าพี่ภัทรเป็นยังไง เมื่อกี้จับมือพี่เขายังอุ่นอยู่เลยนะคะ... ช่วยอธิบายอาการพี่เขาก่อนได้ไหมคะ?', id)
        : formatNichaLine(isEn
            ? '{ADDR_EN}... what you just said makes me feel pressured. I just lost my husband suddenly—could you please give me a moment to breathe?'
            : '{ADDR}คะ... คำพูดเมื่อกี๊มันทำให้ฌิชารู้สึกเหมือนถูกเร่งรัดเลยค่ะ ฌิชาเพิ่งสูญเสียสามีไปกะทันหันนะคะ ขอเวลาให้ฌิชาหายใจบ้างได้ไหมคะ...', id);
      return {
        reply: reply,
        cue: 'ชะงักตัวถอยเล็กน้อย ขมวดคิ้ว น้ำเสียงสั่นเครือปนตึงเครียด',
        emotion: 'ANGRY',
        secondaryEmotion: 'SHOCK',
        intensity: 0.90,
        secondaryIntensity: 0.32,
        gazeMode: 'stare_intense',
        headGesture: 'shake',
        vocalDirection: isEn
          ? 'Tense, hurt, and defensive voice, trembling slightly while pushing back against feeling rushed.'
          : 'น้ำเสียงตึงเครียด ปวดใจและตั้งรับสูง เสียงสั่นเล็กน้อยเพราะรู้สึกถูกเร่งรัด',
        milestoneCleared: g.milestoneCleared,
        askedTopic: '',
        unresolvedDoubt: 'รู้สึกถูกเร่งรัดและยังไม่เข้าใจอาการพี่ภัทร',
        coachNote: analysis.prematureDonation
          ? 'ละเมิดหลัก Decoupling: ควรช่วยให้ญาติเข้าใจและยอมรับภาวะสมองตายก่อนเปิดเรื่องบริจาค'
          : 'พบถ้อยคำเร่งรัด/กดดัน ควรขอโทษอย่างอ่อนโยนและเปิดพื้นที่ให้ญาติได้พักหายใจ'
      };
    }

    // 2. กรณี Hold เพื่อรอการซ่อมความสัมพันธ์ (Needs Repair)
    if (!g.shouldAdvance && g.holdReason === 'needs_repair') {
      return {
        reply: formatNichaLine(isEn
          ? 'I’m sorry, {ADDR_EN}, I’m still really shaken from earlier. Please slow down and stay with me for a moment—I can’t process being rushed right now.'
          : 'ขอโทษนะคะ{ADDR}... ฌิชายังตกใจและใจสั่นจากเมื่อกี้อยู่เลยค่ะ ขอให้{ADDR}ค่อยๆ คุยกับฌิชาโดยไม่เร่งได้ไหมคะ ตอนนี้ฌิชารับไม่ไหวจริงๆ ค่ะ...', id),
        cue: 'กอดอกแน่น หลบสายตาลงต่ำ พยายามกลั้นน้ำตา',
        emotion: 'ANGRY',
        secondaryEmotion: 'GRIEF',
        intensity: 0.72,
        secondaryIntensity: 0.45,
        gazeMode: 'avert_down',
        headGesture: 'shake_slow',
        vocalDirection: isEn
          ? 'Guarded, tearful, and weary voice asking gently not to be rushed.'
          : 'น้ำเสียงระมัดระวัง อ่อนล้าและสั่นเครือ ขอเวลาให้ใจสงบลงก่อน',
        milestoneCleared: false,
        askedTopic: '',
        unresolvedDoubt: 'ยังต้องการความอ่อนโยนและพื้นที่ปลอดภัยเพื่อซ่อมความไว้วางใจ',
        coachNote: 'แนะนำแสดงความเห็นอกเห็นใจ ขอโทษอย่างจริงใจ หรือกดปุ่ม 🤫 เงียบ 2.5s เพื่อซ่อมความสัมพันธ์'
      };
    }

    // 3. กรณีสเต็ป 1 ผู้เรียนยังไม่แนะนำชื่อหรืออาชีพ (Hold บนสเต็ป 1)
    if (!g.shouldAdvance && g.holdReason === 'missing_identity') {
      return {
        reply: isEn
          ? 'Um... excuse me, before we talk further, who are you? What is your name and which department are you from? The ICU nurse didn’t tell me who would be coming in.'
          : 'เอ่อ... ขอโทษนะคะ แต่ก่อนจะคุยต่อ คุณคือใครคะ ชื่ออะไร แล้วเป็นหมอ เป็นพยาบาล หรือมาจากแผนกไหนเหรอคะ? เมื่อกี้พยาบาลหน้าห้อง ICU ไม่ได้บอกฌิชาเลยว่าจะให้ใครเข้ามาคุยค่ะ...',
        cue: 'มองผู้เรียนอย่างระแวงปนไม่แน่ใจ มือกำกระดาษทิชชู่แน่น',
        emotion: 'SHOCK',
        secondaryEmotion: 'CONFUSED',
        intensity: 0.84,
        secondaryIntensity: 0.40,
        gazeMode: 'eye_contact',
        headGesture: 'tilt',
        vocalDirection: isEn
          ? 'Hesitant, anxious, and slightly guarded voice asking who the clinician is.'
          : 'น้ำเสียงลังเล กังวลและระแวงเล็กน้อย ถามด้วยความไม่แน่ใจว่ากำลังคุยอยู่กับใคร',
        milestoneCleared: false,
        askedTopic: 'missing_identity',
        unresolvedDoubt: 'ยังไม่ทราบชื่อและวิชาชีพของผู้เรียน',
        coachNote: 'เริ่มต้นควรแนะนำชื่อและบทบาทวิชาชีพของตนเองให้ชัดเจนเพื่อสร้างพื้นที่ปลอดภัย'
      };
    }

    // 4. กรณีใช้ศัพท์แพทย์ภาษาอังกฤษล้วนโดยไม่อธิบาย
    if (analysis.hasMedicalJargonOnly && curStep.step <= 3) {
      return {
        reply: formatNichaLine(isEn
          ? '{ADDR_EN}... I don’t understand those medical terms at all. My head is spinning—could you please explain in simple everyday words whether Pat can ever wake up?'
          : '{ADDR}คะ... ศัพท์ภาษาอังกฤษพวกนั้นฌิชาฟังไม่เข้าใจเลยค่ะ หัวมันตื้อไปหมดแล้ว สรุปเป็นภาษาธรรมดาให้ฌิชาฟังได้ไหมคะ ตกลงพี่ภัทรแค่หลับลึกหรือว่าจะไม่ฟื้นแล้วคะ?', id),
        cue: 'ขมวดคิ้ว น้ำตาคลอ ส่ายหน้าช้าๆ อย่างสับสน',
        emotion: 'CONFUSED',
        secondaryEmotion: 'SHOCK',
        intensity: 0.85,
        secondaryIntensity: 0.30,
        gazeMode: 'avert_side',
        headGesture: 'shake_slow',
        vocalDirection: isEn
          ? 'Overwhelmed, confused voice pleading gently for plain everyday words.'
          : 'น้ำเสียงสับสน มึนงงและอัดอั้น ขอร้องให้ช่วยอธิบายเป็นภาษาธรรมดา',
        milestoneCleared: g.milestoneCleared,
        askedTopic: 'jargon_only',
        unresolvedDoubt: 'ไม่เข้าใจศัพท์แพทย์ ต้องการคำอธิบายภาษาธรรมดา',
        coachNote: 'หลีกเลี่ยงศัพท์แพทย์ล้วน ให้แปลเป็นภาษาคนทั่วไปที่เข้าใจง่าย'
      };
    }

    // 5. กรณี Hold เพื่อถามจี้เพิ่มเติมในสเต็ปเดิม (ยังไม่เคลียร์คำถาม)
    if (!g.shouldAdvance && g.holdReason === 'needs_clarification') {
      const cq = buildCuriousCounterQuestion(analysis, id, curStep.step, mem, lang);
      const followReply = cq.text
        ? cq.text
        : formatNichaLine(isEn
            ? 'I’m sorry, {ADDR_EN}, my mind is still so foggy... could you explain a little more clearly about what you just meant?'
            : 'ขอโทษนะคะ{ADDR}... ตอนนี้หัวฌิชาตื้อไปหมดเลย ช่วยอธิบายตรงนี้ให้ฌิชาเข้าใจชัดขึ้นอีกนิดได้ไหมคะ?', id);
      return {
        reply: followReply,
        cue: 'เอียงคอเล็กน้อย ขมวดคิ้วอย่างตั้งใจฟังแต่ยังค้างคาใจ',
        emotion: 'CONFUSED',
        secondaryEmotion: 'THINKING',
        intensity: 0.76,
        secondaryIntensity: 0.36,
        gazeMode: 'avert_side',
        headGesture: 'tilt',
        vocalDirection: isEn
          ? 'Thoughtful yet anxious voice pausing gently to ask for clarification.'
          : 'น้ำเสียงสงสัยและตั้งใจถามย้ำด้วยความกังวลใจ',
        milestoneCleared: false,
        askedTopic: cq.topic,
        unresolvedDoubt: 'ยังต้องการคำอธิบายที่ชัดเจนขึ้นในประเด็นปัจจุบัน',
        coachNote: 'คุณฌิชายังมีข้อสงสัยค้างคาในสเต็ปนี้ ลองตอบคำถามย้อนกลับของเธอให้ตรงจุดค่ะ'
      };
    }

    // 6. กรณีผ่าน Milestone -> สร้างคำตอบเชื่อมโยงความจำ (ไม่ถามซ้ำเรื่องที่อธิบายไปแล้ว) + คำถามย้อนกลับ
    const targetStep = nextStep || curStep;
    const cqObj = buildCuriousCounterQuestion(analysis, id, curStep.step, mem, lang);
    let bridge = '';

    if (g.repairedRupture) {
      bridge = formatNichaLine(isEn
        ? 'Thank you for slowing down and understanding me, {ADDR_EN}... I feel a little safer talking now. '
        : 'ขอบคุณนะคะ{ADDR}ที่ใจเย็นลงแล้วก็เข้าใจฌิชา... ฌิชาค่อยรู้สึกหายใจออกหน่อยค่ะ... ', id);
    } else if (recentSilence && curStep.step >= 3 && curStep.step <= 5) {
      bridge = isEn
        ? 'Thank you for sitting quietly beside me... I can breathe a little easier now. '
        : 'ขอบคุณนะคะที่ยอมนั่งเงียบๆ อยู่เป็นเพื่อน ฌิชาค่อยหายใจออกหน่อยค่ะ... ';
    } else if (cqObj.text) {
      bridge = cqObj.text + ' ';
    } else if (analysis.hasEmpathy) {
      const warmBridges = isEn
        ? ['Thank you for understanding how I feel, {ADDR_EN}... ', 'Hearing you say that makes me feel a little less alone, {ADDR_EN}... ']
        : ['ขอบคุณนะคะ{ADDR}ที่เข้าใจความรู้สึกฌิชา... ', 'ได้ยิน{ADDR}พูดแบบนี้ ฌิชารู้สึกอุ่นใจขึ้นมานิดนึงค่ะ... ', 'ขอบคุณนะคะ{ADDR}ที่ไม่เร่งแล้วก็รับฟังฌิชา... '];
      bridge = formatNichaLine(warmBridges[(curStep.step + userText.length) % warmBridges.length], id);
    } else if (analysis.explainsBD) {
      bridge = formatNichaLine(isEn
        ? 'The way you explained it makes me start to face the truth, {ADDR_EN}... even though it hurts so much. '
        : '{ADDR}อธิบายแบบนี้ ฌิชาพอจะเริ่มเข้าใจความจริงขึ้นมาบ้างแล้วค่ะ... แม้มันจะเจ็บมากก็ตาม... ', id);
    }

    // ตรวจหน่วยความจำ Episodic Memory: หากผู้เรียนเคยอธิบายเรื่องค่าใช้จ่ายไปแล้วก่อนถึงสเต็ป 7 ให้เชื่อมโยงไม่ถามซ้ำ
    let mainStepLine = formatNichaLine(isEn ? (targetStep.relativeLineEN || targetStep.relativeLineTH) : targetStep.relativeLineTH, id);
    if (!isEn && targetStep.step === 7 && (mem.explainedFacts || []).indexOf('welfare_cost') >= 0) {
      mainStepLine = formatNichaLine('เรื่องค่าใช้จ่ายที่{ADDR}ยืนยันไว้ก่อนหน้าฌิชาพอสบายใจขึ้นแล้วค่ะ... แต่ขอถามตรงๆ อีกอย่างนะคะ เราจะมั่นใจได้ยังไงว่าอวัยวะของพี่ภัทรจะไปช่วยคนป่วยที่รอจริงๆ ไม่ใช่เอาไปให้คนมีเส้นสายหรือขายกัน', id);
    } else if (!isEn && targetStep.step === 6 && (mem.explainedFacts || []).indexOf('body_dignity') >= 0) {
      mainStepLine = formatNichaLine('ที่{ADDR}เคยเกริ่นเรื่องการดูแลร่างไว้ ฌิชาจำได้นะคะ... แต่อยากถามย้ำให้ชัวร์อีกนิดว่าตอนแต่งตัวใส่ชุดสูทแล้วรดน้ำศพ จะไม่มีรอยแผลน่ากลัวจนคุณแม่ตกใจใช่ไหมคะ?', id);
    }

    const defAff = targetStep.defaultAffect || { emotion: targetStep.emotion, secondaryEmotion: null, intensity: 0.80, secondaryIntensity: 0.0, gazeMode: 'auto', headGesture: 'none' };
    const finalEmotion = smoothEmotionalJump(prevEmo, defAff.emotion || targetStep.emotion);

    return {
      reply: bridge + mainStepLine,
      cue: targetStep.cueTH,
      emotion: finalEmotion,
      secondaryEmotion: defAff.secondaryEmotion || null,
      intensity: defAff.intensity || 0.80,
      secondaryIntensity: defAff.secondaryIntensity || 0.0,
      gazeMode: defAff.gazeMode || 'auto',
      headGesture: g.repairedRupture ? 'nod_slow' : (defAff.headGesture || 'none'),
      vocalDirection: '',
      milestoneCleared: true,
      askedTopic: cqObj.topic,
      unresolvedDoubt: '',
      coachNote: analysis.hasEmpathy
        ? 'สื่อสารด้วยความเห็นอกเห็นใจและเชื่อมโยงกับความรู้สหวิชาชีพได้ดีค่ะ'
        : 'ตอบประเด็นสำคัญได้ครบถ้วน ลองเสริมการสะท้อนความรู้สึกของคุณฌิชาเพิ่มเติมนะคะ'
    };
  }

  function buildNichaGeminiPrompt(ctx) {
    const id = ctx.identity || createDefaultIdentity();
    const mem = ctx.memory || createSessionMemory();
    const roleMeta = MULTIDISCIPLINARY_ROLES[id.roleId] || MULTIDISCIPLINARY_ROLES.unknown;

    const recentLog = (ctx.history || []).slice(-8).map(function (m) {
      return (m.role === 'user' ? ('ผู้เรียน (' + roleMeta.labelTH + ')') : 'คุณฌิชา') + ': ' + m.text;
    }).join('\n');

    const explainedStr = (mem.explainedFacts && mem.explainedFacts.length)
      ? mem.explainedFacts.map(function (k) { return FACT_LABELS_TH[k] || k; }).join(', ')
      : 'ยังไม่มี';
    const openDoubtsStr = (mem.openDoubts && mem.openDoubts.length)
      ? mem.openDoubts.join(' | ')
      : 'ไม่มี';

    const signalText = ctx.analysis.prematureDonation
      ? 'ละเมิด Decoupling! รีบพูดเรื่องบริจาคเร็วเกินไปก่อนเข้าใจภาวะสมองตาย'
      : (ctx.analysis.hitsTrigger.length > 0
          ? 'ใช้คำกดดัน (' + ctx.analysis.hitsTrigger.join(', ') + ')'
          : (mem.ruptureActive
              ? (ctx.analysis.hasApologyOrRepair || ctx.analysis.hasEmpathy || ctx.recentSilence ? 'กำลังซ่อมความสัมพันธ์อย่างอ่อนโยน' : 'ยังไม่ได้ซ่อมความรู้สึกที่เพิ่งทำให้ณิชาตึงเครียด')
              : (ctx.analysis.hasEmpathy ? 'แสดงความเห็นอกเห็นใจดี' : 'ให้ข้อมูลทั่วไป')));

    const topicsStr = (ctx.analysis.knowledgeTopics && ctx.analysis.knowledgeTopics.length)
      ? ctx.analysis.knowledgeTopics.join(', ')
      : 'ยังไม่ได้ลงรายละเอียดเฉพาะทาง';

    const targetLangRule = ctx.lang === 'en'
      ? 'ตอบเป็นภาษาอังกฤษธรรมชาติ (Natural Empathetic English) 2-3 ประโยค เรียกผู้เรียนว่า "' + id.addressTermEN + '"'
      : 'ตอบเป็นภาษาไทยธรรมชาติ 2-3 ประโยค เรียกผู้เรียนว่า "' + id.addressTerm + '" ทุกครั้ง (ห้ามเรียกผิดอาชีพเด็ดขาด!)';

    const canHold = (mem.subTurnCount || 0) < MAX_SUBTURNS_PER_STEP;
    const nextGoalStep = ctx.nextStep || ctx.curStep;

    return [
      'คุณคือ "คุณฌิชา" (อายุ 29 ปี) ภรรยาของ "คุณภัทร" (อายุ 32 ปี) ในระบบฝึกสื่อสารคลินิกระดับสูง AI Skill Lab โรงพยาบาลราชวิถี',
      '',
      'ข้อมูลสถานการณ์และหน่วยความจำเหตุการณ์ (Clinical Episodic Memory):',
      '- เหตุการณ์: คุณภัทรถูกรถยนต์ชนศีรษะฟาดพื้นขณะข้ามถนนหน้าบริษัท คณะแพทย์ 3 ท่านยืนยันภาวะสมองตายครบ 2 ครั้งแล้ว',
      '- ข้อมูลผู้เรียนสหวิชาชีพ: แนะนำตัวแล้ว=' + (id.introduced ? 'ใช่' : 'ยัง!') + ' | คำเรียก="' + id.addressTerm + '" | อาชีพ=' + roleMeta.labelTH + ' (' + roleMeta.nichaKnowledgeTH + ')',
      '- ข้อเท็จจริงที่ผู้เรียนอธิบายชัดเจนไปแล้ว (ห้ามลืมและห้ามถามซ้ำเหมือนไม่เคยคุย!): ' + explainedStr,
      '- ข้อสงสัยที่ณิชาเพิ่งค้างคาใจจากรอบก่อน: ' + openDoubtsStr,
      '- ระดับความยาก: ' + (ctx.difficultyId === 'hard' ? 'Hard (อารมณ์เข้มข้น ซักถามลึก ไวต่อคำกดดัน)' : 'Normal (โศกเศร้า สับสน เปิดใจเมื่อได้รับความเมตตา)'),
      '- เทิร์นรวม: ' + ((mem.totalTurns || 0) + 1) + ' | สเต็ปปัจจุบัน: ' + ctx.curStep.step + '/10 (รอบย่อยในสเต็ปนี้: ' + (mem.subTurnCount || 0) + '/' + MAX_SUBTURNS_PER_STEP + ')',
      '- อารมณ์ก่อนหน้า: ' + (mem.lastEmotion || 'SHOCK') + ' | ระดับความไว้วางใจ: ' + ctx.trustScore + '/100 | ภาวะตึงเครียดค้างอยู่: ' + (mem.ruptureActive ? 'ใช่' : 'ไม่ใช่') + ' | เพิ่งได้รับความเงียบเยียวยา: ' + (ctx.recentSilence ? 'ใช่' : 'ไม่ใช่'),
      '- องค์ความรู้ที่ผู้เรียนพูดถึงในรอบนี้: ' + topicsStr,
      '- สัญญาณอารมณ์จากคำพูดล่าสุด: ' + signalText,
      '',
      'ประวัติการสนทนาล่าสุด:',
      recentLog,
      'ผู้เรียน (สเต็ป ' + ctx.curStep.step + '): ' + ctx.userText,
      '',
      'กติกาการแสดงบทบาทขั้นสูงสุด:',
      '1. ' + targetLangRule,
      '2. ถ้าผู้เรียนยังไม่แนะนำชื่อหรืออาชีพเลย ฌิชาต้องถามด้วยความสงสัยก่อนว่า "คุณคือใครคะ ชื่ออะไร มาจากแผนกไหนเหรอคะ" และตั้ง milestoneCleared=false',
      '3. ห้ามแค่ตอบรับเฉยๆ! ฌิชาต้อง "หยิบสิ่งที่ผู้เรียนเพิ่งแสดงความรู้หรือพูดมา" มาถามย้อนกลับด้วยความสงสัยจริงแบบคนทั่วไปที่ไม่รู้ (เชื่อมกับอาชีพผู้เรียน) และห้ามถามซ้ำข้อเท็จจริงที่อยู่ในรายการที่อธิบายไปแล้ว',
      '4. ' + (canHold
        ? 'ถ้าผู้เรียนยังตอบไม่เคลียร์ ละเมิด Decoupling หรือใช้ศัพท์แพทย์ล้วน ให้ตั้ง milestoneCleared=false และถามจี้ต่อในประเด็นเดิม แต่ถ้าตอบดีและเคลียร์แล้วให้ตั้ง milestoneCleared=true แล้วค่อยเชื่อมเข้าสู่สเต็ป ' + nextGoalStep.step + ' (' + nextGoalStep.titleTH + ') แนวทาง: "' + formatNichaLine(nextGoalStep.relativeLineTH, id) + '"'
        : 'รอบนี้ครบโควตารอบย่อยแล้ว ให้ตั้ง milestoneCleared=true และเชื่อมโยงอย่างเป็นธรรมชาติเข้าสู่สเต็ป ' + nextGoalStep.step + ' (' + nextGoalStep.titleTH + ') แนวทาง: "' + formatNichaLine(nextGoalStep.relativeLineTH, id) + '"'),
      '5. ห้ามกระโดดอารมณ์จาก ANGRY ไป PEACEFUL ทันทีในรอบเดียว ให้ไล่ระดับผ่าน CALM หรือ GRIEF เสมอ',
      '6. ตอบกลับเป็น JSON เท่านั้นตามโครงสร้างนี้ทุกฟิลด์:',
      '{"reply":"คำพูดคุณฌิชาเท่านั้น (ไม่มีวงเล็บภาษากาย)","cue":"ภาษากายสั้นๆ 1 บรรทัด","emotion":"SHOCK|CONFUSED|GRIEF|ANGRY|CALM|PEACEFUL","secondaryEmotion":"SHOCK|CONFUSED|GRIEF|ANGRY|CALM|PEACEFUL|THINKING|null","intensity":0.82,"gazeMode":"eye_contact|avert_down|avert_side|stare_intense|listening","headGesture":"none|nod|nod_slow|shake|shake_slow|tilt|sigh_drop","vocalDirection":"คำกำกับน้ำเสียงและจังหวะหายใจเฉพาะประโยคนี้ 1 ประโยคสั้นๆ","milestoneCleared":true,"explainedFactsDetected":["ventilator"],"unresolvedDoubt":"ข้อสงสัยที่ยังค้างคาหรือค่าว่าง","trustDelta":6,"coachNote":"คำแนะนำคลินิกสั้นๆ 1 บรรทัด"}'
    ].join('\n');
  }

  function parseNichaAiJson(rawText, prevEmotion) {
    const str = String(rawText || '').trim();
    if (!str) return null;
    const jsonMatch = str.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        const obj = JSON.parse(jsonMatch[0]);
        if (obj && typeof obj.reply === 'string' && obj.reply.trim().length >= 8) {
          const pri = VALID_PRIMARY_EMOTIONS.has(obj.emotion)
            ? smoothEmotionalJump(prevEmotion, obj.emotion)
            : null;
          const sec = (obj.secondaryEmotion && VALID_SECONDARY_EMOTIONS.has(obj.secondaryEmotion) && obj.secondaryEmotion !== pri)
            ? obj.secondaryEmotion
            : null;
          const intensity = typeof obj.intensity === 'number' && Number.isFinite(obj.intensity)
            ? Math.max(0.35, Math.min(1.05, obj.intensity))
            : 0.82;
          const gazeMode = VALID_GAZE_MODES.has(obj.gazeMode) ? obj.gazeMode : 'auto';
          const headGesture = VALID_HEAD_GESTURES.has(obj.headGesture) ? obj.headGesture : 'none';
          const factsDetected = Array.isArray(obj.explainedFactsDetected)
            ? obj.explainedFactsDetected.filter(function (f) { return Boolean(FACT_LABELS_TH[f]); })
            : [];
          const trustDelta = typeof obj.trustDelta === 'number' && Number.isFinite(obj.trustDelta)
            ? Math.max(-18, Math.min(12, Math.round(obj.trustDelta)))
            : null;

          return {
            reply: obj.reply.trim().replace(/^["“]+|["”]+$/g, ''),
            cue: typeof obj.cue === 'string' ? obj.cue.trim() : '',
            emotion: pri,
            secondaryEmotion: sec,
            intensity: intensity,
            secondaryIntensity: sec ? Math.min(0.50, intensity * 0.48) : 0.0,
            gazeMode: gazeMode,
            headGesture: headGesture,
            vocalDirection: typeof obj.vocalDirection === 'string' ? obj.vocalDirection.trim().slice(0, 180) : '',
            milestoneCleared: typeof obj.milestoneCleared === 'boolean' ? obj.milestoneCleared : null,
            explainedFactsDetected: factsDetected,
            unresolvedDoubt: typeof obj.unresolvedDoubt === 'string' ? obj.unresolvedDoubt.trim() : '',
            trustDelta: trustDelta,
            coachNote: typeof obj.coachNote === 'string' ? obj.coachNote.trim().slice(0, 160) : ''
          };
        }
      } catch (_) {}
    }
    if (str.length >= 12 && str.length <= 420 && !str.startsWith('{')) {
      return {
        reply: str.replace(/^["“]+|["”]+$/g, ''),
        cue: '',
        emotion: null,
        secondaryEmotion: null,
        intensity: 0.80,
        secondaryIntensity: 0.0,
        gazeMode: 'auto',
        headGesture: 'none',
        vocalDirection: '',
        milestoneCleared: null,
        explainedFactsDetected: [],
        unresolvedDoubt: '',
        trustDelta: null,
        coachNote: ''
      };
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
    const mem = params.memory || null;
    const coverage = matched.length / 10;
    const clamp = function (v) { return Math.max(40, Math.min(100, Math.round(v))); };
    const silenceBonus = Math.min(12, (params.silenceCount || 0) * 4);
    const repairBonus = mem ? Math.min(8, (mem.ruptureRepairCount || 0) * 4) : 0;
    const factsBonus = mem ? Math.min(8, (mem.explainedFacts || []).length) : 0;
    const triggerPenalty = (params.triggerTotal || 0) * 8;

    const empathy = clamp(54 + coverage * 30 + silenceBonus + repairBonus - triggerPenalty * 0.8 + ((params.trustScore || 50) - 50) * 0.28);
    const clarity = clamp(50 + (matched.indexOf(3) >= 0 ? 18 : 4) + (matched.indexOf(9) >= 0 ? 14 : 4) + coverage * 14 + factsBonus);
    const decoupling = clamp(50 + (matched.indexOf(4) >= 0 ? 20 : 4) + (matched.indexOf(5) >= 0 ? 14 : 4) + silenceBonus * 0.8 + repairBonus * 0.5 - triggerPenalty * 0.6);
    const ethics = clamp(54 + (matched.indexOf(6) >= 0 ? 16 : 4) + (matched.indexOf(8) >= 0 ? 16 : 4) + coverage * 14 - triggerPenalty * 0.5);
    const autonomy = clamp(52 + (matched.indexOf(10) >= 0 ? 20 : 6) + (matched.indexOf(7) >= 0 ? 12 : 4) + coverage * 14 - triggerPenalty);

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
      totalTurns: mem ? mem.totalTurns : userMsgs.length,
      explainedFactsCount: mem ? (mem.explainedFacts || []).length : 0,
      ruptureRepairCount: mem ? (mem.ruptureRepairCount || 0) : 0,
      emotionalTrajectory: mem ? (mem.emotionalTrajectory || []) : [],
      summary: score >= 85
        ? 'ยอดเยี่ยมมากค่ะ! ท่านสื่อสารในบทบาทสหวิชาชีพได้อย่างอบอุ่น แม่นยำ และเป็นธรรมชาติ ครบทั้งการแนะนำตัว ตอบคำถามย้อนกลับเชิงลึกของคุณฌิชา ยึดหลัก Decoupling และเคารพการตัดสินใจของครอบครัวอย่างสมเกียรติ'
        : 'ทำได้ดีมากค่ะ ท่านสามารถประคองจิตใจคุณฌิชาและตอบข้อสงสัยสำคัญได้อย่างใจเย็น การแนะนำตัวพร้อมบทบาทให้ชัดเจนตั้งแต่ต้น เพิ่มจังหวะเว้นความเงียบ 2.5 วินาที และตอบคำถามย้อนกลับของฌิชาให้ตรงจุดจะช่วยยกระดับความไว้วางใจได้มากยิ่งขึ้นค่ะ',
      goldenMoment: longestMsg ? '“' + longestMsg.text + '”' : 'ท่านรับฟังคุณฌิชาอย่างอ่อนโยนและให้เกียรติคุณภัทรในทุกขั้นตอนค่ะ',
      turningPoint: (params.triggerTotal || 0) > 0
        ? 'พบจังหวะที่สร้างแรงกดดันหรือเร่งเปิดประเด็น ' + params.triggerTotal + ' ครั้ง' + (mem && mem.ruptureRepairCount > 0 ? ' (สามารถซ่อมความสัมพันธ์กลับคืนได้ ' + mem.ruptureRepairCount + ' ครั้ง)' : ' แนะนำยึดหลัก Decoupling และใช้ความเงียบเยียวยาเพื่อซ่อมความไว้วางใจค่ะ')
        : ((params.silenceCount || 0) === 0
            ? 'แนะนำทดลองใช้ปุ่ม “🤫 เงียบ 2.5s” ในช่วงที่ฌิชาร้องไห้ (สเต็ป 4) เพื่อให้พื้นที่เยียวยาทางอารมณ์อย่างแท้จริงค่ะ'
            : 'รักษาสมดุลระหว่างความแม่นยำตามบทบาทสหวิชาชีพและความอ่อนโยนได้ดีเยี่ยมค่ะ')
    };
  }

  global.RJCLOUD_SKILLLAB_SCENARIO = {
    version: '2027.77',
    OFFICIAL_CASE: OFFICIAL_CASE,
    EMOTION_META: EMOTION_META,
    MULTIDISCIPLINARY_ROLES: MULTIDISCIPLINARY_ROLES,
    PROP_RESPONSES: PROP_RESPONSES,
    TRIGGER_WORDS: TRIGGER_WORDS,
    TEN_STEPS: TEN_STEPS,
    DECISION_OUTCOMES: DECISION_OUTCOMES,
    RADAR_AXES: RADAR_AXES,
    FACT_LABELS_TH: FACT_LABELS_TH,
    MAX_SUBTURNS_PER_STEP: MAX_SUBTURNS_PER_STEP,
    createDefaultIdentity: createDefaultIdentity,
    createSessionMemory: createSessionMemory,
    formatNichaLine: formatNichaLine,
    extractLearnerIdentity: extractLearnerIdentity,
    analyzeClinicianTurn: analyzeClinicianTurn,
    smoothEmotionalJump: smoothEmotionalJump,
    evaluateMilestoneProgression: evaluateMilestoneProgression,
    updateSessionMemory: updateSessionMemory,
    buildCuriousCounterQuestion: buildCuriousCounterQuestion,
    buildDynamicNichaFallback: buildDynamicNichaFallback,
    buildNichaGeminiPrompt: buildNichaGeminiPrompt,
    parseNichaAiJson: parseNichaAiJson,
    resolveFinalDecision: resolveFinalDecision,
    evaluateFiveAxisDebrief: evaluateFiveAxisDebrief
  };
})(typeof window !== 'undefined' ? window : globalThis);
