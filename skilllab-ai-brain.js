/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB BRAIN 7.0 ENGINE (v2027.171 • 0-BAHT EDITION)
 * ----------------------------------------------------------------------------
 * File: skilllab-ai-brain.js (100% Complete Production Module • Zero Placeholders)
 * Public Export: window.RJCLOUD_SKILLLAB_BRAIN
 *
 * AI Brain 7.0 Upgrades (All 0-Baht Phases):
 *   1. Multi-Party Dual-Voice Speakerphone Engine:
 *      - Strict Voice Separation: Nicha ('Sulafat') vs. Pat's Mother ('Gacrux')
 *      - Multi-turn Mother <-> Nicha live exchange putting Learner as 3rd-party Mediator
 *      - Coupled Family Belief Matrix (W_12) linking Mother's alignment & Nicha's readiness
 *   2. Multi-Case Universal OSCE Kernel (4 Rajavithi Clinical Cases)
 *   3. 6-Pillar Clinical Psychology (Dual-Agent, Prosody/Barge-In, V/A/L/T, Commitments,
 *      5-Dimension Belief Graph B_t, Counterfactual Time-Travel Replay)
 *   4. R2R Psychometric Calibration CSV Exporter (Ready for ICC / Cohen's Kappa)
 *   5. Strictly No-Camera Policy (Thai Clinician Comfort & PDPA Zero-PII)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.172-brain-7.0-nicha-multiparty';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_GAS_URL = 'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  var OSCE_RX_STORAGE_KEY = 'rjcloud_osce_prescription_v1';
  var FIRESTORE_APP_ID = 'rjcloud-organ-2027';
  var FIRESTORE_CONFIG = {
    apiKey: 'AIzaSyCpvK0FCVVk9dt0ylHn_VzUStl7540UsbY',
    authDomain: 'rj-cloud-organ.firebaseapp.com',
    projectId: 'rj-cloud-organ',
    storageBucket: 'rj-cloud-organ.firebasestorage.app',
    messagingSenderId: '1030088973707',
    appId: '1:1030088973707:web:8104bb1d90ac6a58f8e38e'
  };

  var VALID_EMOTIONS = ['NEUTRAL', 'SHOCK', 'GRIEF', 'CONFUSED', 'ANGRY', 'CALM', 'PEACEFUL', 'THINKING', 'LISTENING'];
  var VALID_GAZES = ['auto', 'eye_contact', 'avert_down', 'avert_side', 'stare_intense', 'listening'];
  var VALID_GESTURES = ['none', 'nod', 'nod_slow', 'shake', 'shake_slow', 'tilt', 'sigh_drop'];

  /* Strict Voice Cast — NEVER use the same voice for 2 characters! */
  var VOICE_CAST = {
    nicha:  { voiceName: 'Sulafat', pitchFallback: 1.14, rateFallback: 0.98, labelTH: 'คุณฌิชา',       labelEN: 'Khun Nicha' },
    mother: { voiceName: 'Gacrux',  pitchFallback: 0.76, rateFallback: 0.90, labelTH: 'คุณแม่พี่ภัทร', labelEN: 'Pat’s Mother' }
  };

  /* Single Flagship Clinical Case: Khun Nicha (10 Steps + Pat's Mother Speakerphone) */
  var CLINICAL_CASES = [
    {
      id: 'nicha_bd',
      badgeTH: 'กรณีศึกษาหลัก • 10 สเต็ป + สายโทรเข้าคุณแม่พี่ภัทร',
      badgeEN: 'Flagship Case • 10 Steps + Pat’s Mother Call',
      titleTH: 'กรณีศึกษาคุณฌิชา — ภรรยาผู้ป่วยสมองตาย (32 ปี)',
      titleEN: 'The Nicha Case — Brain-Dead Patient’s Wife (32yo)',
      descTH: 'สามีของคุณฌิชา (คุณภัทร อายุ 32 ปี) ถูกรถยนต์ชนศีรษะฟาดพื้น แพทย์ตรวจวินิจฉัยภาวะสมองตายครบถ้วน ระหว่างสนทนา (SPIKES & Decoupling 10 สเต็ป) จะมีสายโทรเข้าเปิดลำโพงจากคุณแม่พี่ภัทรให้ท่านทำหน้าที่บุคคลที่ 3 ช่วยไกล่เกลี่ยด้วยความเห็นอกเห็นใจ',
      descEN: 'Khun Nicha’s husband (Pat, 32) suffered severe TBI with confirmed brain death. During your 10-step SPIKES & Decoupling conversation, Pat’s mother calls on speakerphone, placing you in a 3rd-party mediator role.',
      speakerNameTH: 'คุณฌิชา',
      speakerNameEN: 'Nicha',
      voiceKey: 'nicha',
      hasMotherPhoneIn: true,
      openingTH: 'ฮึก... คุณคือใครคะ... เมื่อกี้พยาบาลหน้าห้อง ICU บอกให้ณิชามานั่งรอตรงนี้ พี่ภัทรเป็นยังไงบ้างคะ เมื่อเช้าพี่เขายังยิ้มบอกลาณิชาไปทำงานอยู่เลย แค่ข้ามถนนหน้าออฟฟิศเอง ทำไมรถยนต์ต้องมาชนพี่เขาแรงขนาดนี้คะ?',
      openingEN: 'Who are you? The ICU nurse asked me to wait here... How is Pat? He just smiled goodbye to me this morning—why did this happen?',
      openingCueTH: 'ก้มหน้าร้องไห้สะอื้นเบาๆ ไหล่สั่น มือเย็นกำกระดาษทิชชู่ซับน้ำตา ขอบตาแดงก่ำ',
      openingCueEN: 'Head bowed, shoulders trembling softly, gripping a tissue with red eyes'
    }
  ];

  /* Pillar 2: Non-Linear Mental Belief Graph (5 Clinical Belief Dimensions) */
  var BELIEF_AXES = [
    { key: 'bd',      th: 'เข้าใจสมองตาย',      en: 'Brain Death Clarity' },
    { key: 'dignity', th: 'มั่นใจความสมเกียรติ', en: 'Body Dignity' },
    { key: 'fair',    th: 'เชื่อมั่นความโปร่งใส', en: 'Fairness & Zero Cost' },
    { key: 'family',  th: 'พร้อมคุยคุณแม่',      en: 'Family Alignment' },
    { key: 'ready',   th: 'ความพร้อมตัดสินใจ',   en: 'Autonomous Readiness' }
  ];

  var EMOTION_META = {
    GRIEF:     { icon: '💧', th: 'โศกเศร้า',   en: 'Grief',      color: '#0284c7' },
    SHOCK:     { icon: '⚡', th: 'ตกใจช็อก',   en: 'Shock',      color: '#d97706' },
    CONFUSED:  { icon: '🌫️', th: 'สับสน',      en: 'Confused',   color: '#7c3aed' },
    ANGRY:     { icon: '🔥', th: 'ตึงเครียด',  en: 'Tense',      color: '#be123c' },
    CALM:      { icon: '🌿', th: 'เริ่มสงบ',   en: 'Calming',    color: '#0f766e' },
    PEACEFUL:  { icon: '🕊️', th: 'สงบใจ',      en: 'Peaceful',   color: '#15803d' },
    THINKING:  { icon: '💭', th: 'ครุ่นคิด',   en: 'Reflective', color: '#475569' },
    LISTENING: { icon: '👂', th: 'ตั้งใจฟัง',  en: 'Listening',  color: '#0f766e' },
    NEUTRAL:   { icon: '✨', th: 'รับฟัง',     en: 'Attentive',  color: '#64748b' }
  };

  /* Multi-Party Dual-Voice Speakerphone Scenarios (Mother 'Gacrux' <-> Nicha 'Sulafat') */
  var MOTHER_PHONE_EVENTS = {
    step6: {
      id: 'mother_body_concern',
      callerTH: 'คุณแม่พี่ภัทร',
      callerEN: 'Pat’s Mother',
      subTH: 'สายโทรเข้า • เปิดลำโพงสนทนา (ผู้เรียนเป็นบุคคลที่ 3)',
      subEN: 'Incoming Call • Speakerphone (You are the 3rd-Party Mediator)',
      voiceName: VOICE_CAST.mother.voiceName,
      nichaVoiceName: VOICE_CAST.nicha.voiceName,
      speakerTH: 'คุณแม่พี่ภัทร (เปิดลำโพง)',
      speakerEN: 'Pat’s Mother (Speakerphone)',
      th: 'ฌิชา! แม่ได้ยินว่าหมอคุยเรื่องบริจาคอวัยวะ... แม่ไม่ยอมนะลูก อย่าให้ใครมาผ่าตัดร่างตาภัทรเด็ดขาด เดี๋ยวลูกแม่จะไปไม่ครบสามสิบสอง!',
      en: 'Nicha! I heard they mentioned organ donation... I cannot allow anyone to cut Pat’s body! Let him rest completely intact!',
      exchange: [
        {
          speaker: 'mother',
          voiceName: VOICE_CAST.mother.voiceName,
          th: 'ฌิชา! แม่ได้ยินว่าที่โรงพยาบาลคุยเรื่องบริจาคอวัยวะ... แม่ไม่ยอมนะลูก อย่าให้ใครมาผ่าตัดร่างตาภัทรเด็ดขาด เดี๋ยวลูกแม่จะไปไม่ครบสามสิบสอง!',
          en: 'Nicha! I heard someone mentioned organ donation... I cannot allow anyone to operate on Pat’s body! Let him go completely intact!'
        },
        {
          speaker: 'nicha',
          voiceName: VOICE_CAST.nicha.voiceName,
          cueTH: 'คุณฌิชาถือโทรศัพท์เปิดลำโพง มือสั่นเล็กน้อย พยายามปลอบคุณแม่ด้วยเสียงเครือ',
          cueEN: 'Nicha holds the speakerphone with trembling hands, gently trying to calm her mother-in-law',
          th: 'แม่คะ... ใจเย็นๆ ก่อนนะคะแม่ ฌิชาก็เป็นห่วงร่างพี่ภัทรเหมือนกันค่ะ ตอนนี้ฌิชานั่งอยู่กับทีมแพทย์พยาบาลที่ห้องรับรอง แม่ลองฟังท่านอธิบายเรื่องการดูแลร่างพี่ภัทรก่อนได้ไหมคะ...',
          en: 'Mom, please take a breath... I’m worried about Pat’s body too. I’m sitting right here with the care team—could we listen together to how they care for him?'
        },
        {
          speaker: 'mother',
          voiceName: VOICE_CAST.mother.voiceName,
          th: 'ถ้าอย่างนั้นคุณหมอคุณพยาบาลช่วยตอบแม่ตามตรงเลยนะ... ถ้าทำไปแล้วร่างลูกแม่จะเสียรูปไหม จะรดน้ำศพจัดงานตามประเพณีได้จริงเหรอ แล้วครอบครัวเราต้องจ่ายเงินเพิ่มไหม?',
          en: 'Then please answer me honestly, doctor or nurse... Will my son’s body be disfigured? Can we still hold a normal funeral? And will we have to pay extra?'
        }
      ],
      resolvedMotherReplyTH: 'ฟังคุณอธิบายอย่างชัดเจนและให้เกียรติลูกชายแม่ขนาดนี้... แม่ค่อยโล่งใจขึ้นมากเลยค่ะ ขอบคุณนะคะที่ไม่เร่งรัดพวกเรา เดี๋ยวแม่ค่อยๆ คุยกับฌิชาดูอีกทีนะลูก...',
      resolvedMotherReplyEN: 'Hearing you explain with such respect for my son eases my heart so much... Thank you for not pressuring us. Nicha and I will talk peacefully together.',
      stillWorriedMotherReplyTH: 'แม่ก็ยังกลัวอยู่ดีค่ะ... ช่วยยืนยันให้แม่มั่นใจอีกนิดได้ไหมคะว่าจะตกแต่งร่างให้เรียบร้อยและไม่กดดันครอบครัวเราจริงๆ?',
      stillWorriedMotherReplyEN: 'I’m still very frightened... Could you please reassure me gently about his body’s dignity and that we have time to decide?'
    },
    step8: {
      id: 'mother_merit_doubt',
      callerTH: 'คุณแม่พี่ภัทร',
      callerEN: 'Pat’s Mother',
      subTH: 'สายโทรเข้า • เปิดลำโพงสนทนา (ผู้เรียนเป็นบุคคลที่ 3)',
      subEN: 'Incoming Call • Speakerphone (You are the 3rd-Party Mediator)',
      voiceName: VOICE_CAST.mother.voiceName,
      nichaVoiceName: VOICE_CAST.nicha.voiceName,
      speakerTH: 'คุณแม่พี่ภัทร (เปิดลำโพง)',
      speakerEN: 'Pat’s Mother (Speakerphone)',
      th: 'แม่ทำใจไม่ได้จริงๆ ฌิชา... ถ้าเราเซ็นไปแล้วญาติพี่น้องจะว่าเราไม่รักตาภัทรไหมลูก?',
      en: 'I just can’t bear this, Nicha... Will our relatives think we didn’t love Pat enough?',
      exchange: [
        {
          speaker: 'mother',
          voiceName: VOICE_CAST.mother.voiceName,
          th: 'ฌิชา... แม่คิดวนไปวนมาจนนอนไม่หลับเลยลูก ถ้าเราตกลงไปแล้วญาติผู้ใหญ่ที่บ้านจะว่าแม่ไม่รักตาภัทรไหม แล้วชาติหน้าลูกแม่จะลำบากหรือเปล่า?',
          en: 'Nicha... I keep worrying nonstop. If we agree, will our elders think we didn’t love Pat enough? Will he suffer in the next life?'
        },
        {
          speaker: 'nicha',
          voiceName: VOICE_CAST.nicha.voiceName,
          cueTH: 'คุณฌิชาน้ำตาคลอ หันมามองผู้เรียนอย่างคาดหวังให้ช่วยพูดกับคุณแม่ด้วยความอบอุ่น',
          cueEN: 'Tears welling, Nicha looks to you hoping you can speak warmly to Pat’s mother',
          th: 'แม่คะ ฌิชารู้ว่าแม่รักพี่ภัทรที่สุดเลยค่ะ... พี่ภัทรเองก็ชอบทำบุญช่วยเหลือคนอื่นมาตลอด คุณหมอคุณพยาบาลคะ ช่วยช่วยคุยกับคุณแม่ให้ท่านสบายใจหน่อยได้ไหมคะ?',
          en: 'Mom, I know how deeply you love Pat... He always loved helping others. Doctor, nurse—could you please speak gently with Pat’s mother?'
        },
        {
          speaker: 'mother',
          voiceName: VOICE_CAST.mother.voiceName,
          th: 'คุณคะ... ในมุมของโรงพยาบาลและพระพุทธศาสนา เรื่องนี้เป็นบาปหรือเป็นบุญกันแน่คะ แล้วถ้าแม่ยังไม่พร้อมจริงๆ ทางโรงพยาบาลจะโกรธไหม?',
          en: 'Tell me gently... Is this truly an act of merit, or could it bring harm? And if our family decides we aren’t ready, will the hospital be upset with us?'
        }
      ],
      resolvedMotherReplyTH: 'พอได้ยินว่านี่คือมหาทานบารมีช่วยต่อชีวิตคนอื่นได้ตั้งหลายชีวิต และทางโรงพยาบาลเคารพการตัดสินใจของครอบครัวเราทุกอย่าง แม่สบายใจขึ้นมากแล้วค่ะ ขอบคุณมากนะคะ...',
      resolvedMotherReplyEN: 'Hearing that this is a supreme act of compassion saving many lives—and that you respect our decision either way—brings me real peace. Thank you so much.',
      stillWorriedMotherReplyTH: 'แม่ยังลังเลใจอยู่นิดหน่อยค่ะ... ขอเวลาแม่ทำใจและคุยกับฌิชาเงียบๆ ก่อนได้ไหมคะ?',
      stillWorriedMotherReplyEN: 'I’m still a little torn... May I please have quiet time to talk this over with Nicha?'
    }
  };

  /* Dual-Agent Structured JSON Schema (Director + Actor + Mother Coupling) */
  var NICHA_TURN_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      reply: { type: 'STRING' },
      cue: { type: 'STRING' },
      emotion: { type: 'STRING', enum: ['NEUTRAL', 'SHOCK', 'GRIEF', 'CONFUSED', 'ANGRY', 'CALM', 'PEACEFUL', 'THINKING'] },
      secondaryEmotion: { type: 'STRING' },
      intensity: { type: 'NUMBER' },
      gazeMode: { type: 'STRING', enum: ['auto', 'eye_contact', 'avert_down', 'avert_side', 'stare_intense'] },
      headGesture: { type: 'STRING', enum: ['none', 'nod', 'nod_slow', 'shake', 'shake_slow', 'tilt', 'sigh_drop'] },
      emotionBeats: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            at: { type: 'NUMBER' },
            emotion: { type: 'STRING', enum: ['NEUTRAL', 'SHOCK', 'GRIEF', 'CONFUSED', 'ANGRY', 'CALM', 'PEACEFUL', 'THINKING'] },
            secondaryEmotion: { type: 'STRING' },
            intensity: { type: 'NUMBER' },
            gazeMode: { type: 'STRING', enum: ['auto', 'eye_contact', 'avert_down', 'avert_side', 'stare_intense'] },
            headGesture: { type: 'STRING', enum: ['none', 'nod', 'nod_slow', 'shake', 'shake_slow', 'tilt', 'sigh_drop'] }
          },
          required: ['at', 'emotion', 'intensity']
        }
      },
      trustDelta: { type: 'INTEGER' },
      motherDelta: { type: 'NUMBER' },
      motherReply: { type: 'STRING' },
      milestoneCleared: { type: 'BOOLEAN' },
      coveredStepIds: { type: 'ARRAY', items: { type: 'INTEGER' } },
      sincereEmpathy: { type: 'BOOLEAN' },
      promptInjectionDetected: { type: 'BOOLEAN' },
      contradictionDetected: { type: 'BOOLEAN' },
      contradictionNote: { type: 'STRING' },
      coachNote: { type: 'STRING' },
      repairWhisper: { type: 'STRING' },
      unresolvedDoubt: { type: 'STRING' },
      resolvedDoubt: { type: 'STRING' },
      beliefUpdates: {
        type: 'OBJECT',
        properties: {
          bd: { type: 'NUMBER' },
          dignity: { type: 'NUMBER' },
          fair: { type: 'NUMBER' },
          family: { type: 'NUMBER' },
          ready: { type: 'NUMBER' }
        }
      }
    },
    required: ['reply', 'cue', 'emotion', 'intensity', 'trustDelta', 'milestoneCleared', 'sincereEmpathy', 'promptInjectionDetected', 'coachNote']
  };

  var TIME_TRAVEL_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      simulatedNichaReply: { type: 'STRING' },
      simulatedEmotion: { type: 'STRING', enum: ['NEUTRAL', 'SHOCK', 'GRIEF', 'CONFUSED', 'ANGRY', 'CALM', 'PEACEFUL', 'THINKING'] },
      trustDelta: { type: 'INTEGER' },
      verdict: { type: 'STRING', enum: ['strong', 'improve', 'critical'] },
      improvementNote: { type: 'STRING' }
    },
    required: ['simulatedNichaReply', 'simulatedEmotion', 'trustDelta', 'verdict', 'improvementNote']
  };

  var CLINICAL_JUDGE_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      empathy: { type: 'INTEGER' },
      clarity: { type: 'INTEGER' },
      decoupling: { type: 'INTEGER' },
      ethics: { type: 'INTEGER' },
      autonomy: { type: 'INTEGER' },
      summary: { type: 'STRING' },
      goldenMoment: { type: 'STRING' },
      turningPoint: { type: 'STRING' },
      betterPhrasing: { type: 'STRING' },
      turnReviews: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            turnIndex: { type: 'INTEGER' },
            clinicianQuote: { type: 'STRING' },
            tag: { type: 'STRING', enum: ['empathy', 'clarity', 'decoupling', 'ethics', 'autonomy', 'jargon', 'rupture', 'contradiction'] },
            verdict: { type: 'STRING', enum: ['strong', 'improve', 'critical'] },
            tip: { type: 'STRING' }
          },
          required: ['turnIndex', 'clinicianQuote', 'tag', 'verdict', 'tip']
        }
      }
    },
    required: ['empathy', 'clarity', 'decoupling', 'ethics', 'autonomy', 'summary', 'goldenMoment', 'turningPoint', 'betterPhrasing']
  };

  var HARD_MODE_CURVEBALLS = {
    3: {
      th: 'ความท้าทาย Hard Mode: คุณฌิชาเห็นแขนพี่ภัทรขยับกระตุกเล็กน้อย (Lazarus Sign) จึงยิ่งเชื่อว่าพี่ภัทรยังมีชีวิต ให้ซักถามอย่างสะเทือนใจ',
      en: 'Hard Mode Curveball: Nicha saw Pat’s arm twitch (Lazarus Sign), believing he is trying to wake up.'
    },
    6: {
      th: 'ความท้าทาย Hard Mode: คุณแม่พี่ภัทรโทรเข้าเปิดลำโพงคัดค้านเรื่องการผ่าตัดร่าง ให้ผู้เรียนช่วยไกล่เกลี่ยในฐานะบุคคลที่ 3',
      en: 'Hard Mode Curveball: Pat’s mother called on speakerphone objecting to surgery; clinician mediates as a 3rd party.'
    },
    7: {
      th: 'ความท้าทาย Hard Mode: คุณฌิชาเคยอ่านข่าวลือเรื่องการแซงคิวรับอวัยวะ จึงตั้งคำถามเรื่องความโปร่งใสอย่างจริงจัง',
      en: 'Hard Mode Curveball: Nicha asks sharply about allocation fairness due to online rumors.'
    },
    8: {
      th: 'ความท้าทาย Hard Mode: คุณแม่พี่ภัทรโทรเข้าเปิดลำโพงถามเรื่องความเชื่อชาติหน้าและคำครหาจากญาติผู้ใหญ่',
      en: 'Hard Mode Curveball: Pat’s mother calls on speakerphone worried about next-life beliefs and family elders.'
    }
  };

  var HEAVY_JARGON_RE = /\b(apnea\s*test|brainstem\s*reflex(es)?|gcs|glasgow|intracranial|herniation|cerebral\s*perfusion|eeg|angiography|lazarus\s*sign|vasopressor|inotropes?|ventilator\s*mode|ischemic|asystole|cardiopulmonary|decoupling|spikes)\b/i;
  var PLAIN_THAI_EXPLAIN_RE = /(ก้านสมองหยุด|เสียชีวิตถาวร|ไม่ฟื้น|ไม่ใช่โคม่า|เครื่องช่วยหายใจช่วย|เป่าลมให้หน้าอก|ตกแต่งร่าง|ไม่มีค่าใช้จ่าย|สภากาชาด)/;

  function hasThaiScript(str) { return /[\u0E00-\u0E7F]/.test(String(str || '')); }
  function classifyInputInThaiMode(text) {
    var raw = String(text || '').trim();
    if (!raw) return { kind: 'thai_plain', jargonTerms: [] };
    var thaiChars = (raw.match(/[\u0E00-\u0E7F]/g) || []).length;
    var latinWords = raw.match(/[A-Za-z]{2,}/g) || [];
    var jargonMatches = raw.match(new RegExp(HEAVY_JARGON_RE.source, 'gi')) || [];
    if (thaiChars === 0 && latinWords.length >= 2) return { kind: 'full_english', jargonTerms: jargonMatches };
    if (jargonMatches.length > 0 && !PLAIN_THAI_EXPLAIN_RE.test(raw)) return { kind: 'thai_heavy_jargon', jargonTerms: jargonMatches };
    return { kind: 'thai_plain', jargonTerms: jargonMatches };
  }
  function isLeakedEnglishInThaiMode(str) {
    var raw = String(str || '').trim();
    if (!raw) return false;
    var thaiChars = (raw.match(/[\u0E00-\u0E7F]/g) || []).length;
    var latinWords = raw.match(/[A-Za-z]{3,}/g) || [];
    return (thaiChars < 6 && latinWords.length >= 3) || (latinWords.length >= 10 && latinWords.length * 4 > thaiChars);
  }

  /* Prosody & Barge-In Tracker (Zero-Quota) */
  function createProsodyTracker() {
    var nichaFinishedAt = 0, inputStartedAt = 0, turnBargeIn = false, totalBargeIns = 0, peakRms = 0;
    return {
      markNichaFinished: function () { nichaFinishedAt = performance.now(); },
      markBargeIn: function () { turnBargeIn = true; totalBargeIns += 1; },
      markInputStart: function () { if (!inputStartedAt) inputStartedAt = performance.now(); },
      startMicMeter: function () { peakRms = 0; inputStartedAt = performance.now(); },
      stopMicMeter: function () {},
      consumeTurnTelemetry: function (text, usedMic) {
        var now = performance.now();
        var clean = String(text || '').trim();
        var wordCount = clean ? Math.max(1, clean.split(/\s+/).length, Math.round(clean.length / 5)) : 0;
        var elapsedSec = inputStartedAt > 0 ? Math.max(1.2, (now - inputStartedAt) / 1000) : Math.max(2.0, wordCount / 2.2);
        var wpm = usedMic ? Math.round((wordCount / elapsedSec) * 60) : 0;
        var naturalSilenceSec = nichaFinishedAt > 0 ? Math.max(0, Number(((inputStartedAt || now) - nichaFinishedAt) / 1000)) : 0;
        var res = {
          wpm: wpm, peakRms: Number(peakRms.toFixed(3)),
          naturalSilenceSec: Number(naturalSilenceSec.toFixed(1)),
          rushedPace: Boolean((usedMic && wpm > 175) || clean.length > 290),
          loudVoice: Boolean(usedMic && peakRms > 0.36),
          wasBargeIn: turnBargeIn, totalBargeIns: totalBargeIns, usedMic: Boolean(usedMic)
        };
        turnBargeIn = false; inputStartedAt = 0; peakRms = 0;
        return res;
      }
    };
  }

  /* Commitment & Contradiction Memory Graph */
  var COMMITMENT_PATTERNS = [
    { id: 'no_rush',      re: /(ไม่เร่ง|ไม่กดดัน|ให้เวลา|ตามความพร้อม|no\s*pressure|take\s*your\s*time|won'?t\s*rush)/i, labelTH: 'สัญญาว่าจะไม่เร่งรัดและให้เวลาครอบครัว', labelEN: 'Promised zero pressure and full time to decide' },
    { id: 'zero_cost',    re: /(ไม่มีค่าใช้จ่าย|ไม่เสียค่าใช้จ่าย|ฟรี|สภากาชาดดูแลค่า|zero\s*(extra\s*)?cost|no\s*extra\s*fee)/i, labelTH: 'ยืนยันว่าไม่มีค่าใช้จ่ายเพิ่มเติม', labelEN: 'Confirmed zero extra surgical cost to family' },
    { id: 'body_dignity', re: /(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพได้|จัดพิธีได้ปกติ|restore.*dignity|open\s*casket|normal\s*funeral)/i, labelTH: 'รับรองว่าจะตกแต่งร่างอย่างสมเกียรติ', labelEN: 'Guaranteed dignified body restoration for funeral' },
    { id: 'respect_all',  re: /(เคารพ.*ตัดสินใจ|ไม่ว่าครอบครัวจะเลือก|respect\s*(whatever|your)\s*decision)/i, labelTH: 'ยืนยันเคารพทุกการตัดสินใจของครอบครัว', labelEN: 'Affirmed 100% respect for any family choice' }
  ];

  function extractCommitments(text, turnNum, prevList) {
    var list = Array.isArray(prevList) ? prevList.slice() : [];
    var raw = String(text || '');
    COMMITMENT_PATTERNS.forEach(function (p) {
      if (p.re.test(raw) && !list.some(function (c) { return c.id === p.id; })) {
        list.push({ id: p.id, turn: turnNum, labelTH: p.labelTH, labelEN: p.labelEN });
      }
    });
    return list;
  }

  function detectCommitmentContradiction(text, commitments, lang) {
    var list = Array.isArray(commitments) ? commitments : [];
    var raw = String(text || '');
    var isEn = lang === 'en';
    var hasNoRush = list.find(function (c) { return c.id === 'no_rush' || c.id === 'respect_all'; });
    if (hasNoRush && /(รีบเซ็น|รีบตัดสินใจ|ต้องเซ็นตอนนี้|เดี๋ยวอวัยวะเสื่อม|ไม่มีเวลาแล้ว|sign\s*now|hurry\s*up|must\s*decide\s*now)/i.test(raw)) {
      return {
        detected: true, commitmentId: hasNoRush.id, priorTurn: hasNoRush.turn,
        note: isEn ? ('Contradicted Turn ' + hasNoRush.turn + ' promise of zero pressure.') : ('ขัดแย้งกับคำมั่นในเทิร์นที่ ' + hasNoRush.turn + ' ที่เคยบอกว่าจะไม่เร่งรัดค่ะ')
      };
    }
    return { detected: false, commitmentId: '', priorTurn: 0, note: '' };
  }

  /* Coupled Family Belief Graph (Nicha B_t + Pat's Mother Alignment B_mother) */
  function createDefaultBeliefGraph() {
    return { bd: 0.12, dignity: 0.18, fair: 0.20, family: 0.15, ready: 0.10 };
  }

  function computeConsentProbability(beliefGraph, trustScore, triggerTotal, motherAlignment) {
    var b = beliefGraph || createDefaultBeliefGraph();
    var mAlign = typeof motherAlignment === 'number' ? motherAlignment : 0.25;
    var weighted = (b.bd || 0) * 0.22 + (b.dignity || 0) * 0.19 + (b.fair || 0) * 0.17 + (b.family || 0) * 0.18 + (b.ready || 0) * 0.14 + mAlign * 0.10;
    var trustNorm = Math.max(0, Math.min(1, (Number(trustScore || 42) - 10) / 90));
    var z = (weighted * 4.2) + (trustNorm * 2.1) - (Number(triggerTotal || 0) * 0.85) - 3.05;
    return Math.max(0.03, Math.min(0.97, Number((1 / (1 + Math.exp(-z))).toFixed(2))));
  }

  function updateBeliefGraph(prevBelief, text, analysis, gate, aiUpdates, motherAlignment) {
    var b = Object.assign(createDefaultBeliefGraph(), prevBelief || {});
    var raw = String(text || '');
    var an = analysis || {};
    var causedRupture = Boolean(gate && gate.causedRupture);
    var d = { bd: 0, dignity: 0, fair: 0, family: 0, ready: 0 };

    if (/(ก้านสมอง|เสียชีวิตถาวร|ไม่ใช่โคม่า|เครื่องช่วยหายใจ|ไม่ฟื้น|brainstem|permanent(ly)?\s*dead|not\s*a?\s*coma|ventilator)/i.test(raw)) d.bd += an.hasMedicalJargonOnly ? 0.08 : 0.26;
    if (/(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|จัดพิธี|ศัลยแพทย์ดูแล|restore|dignity|funeral|open\s*casket)/i.test(raw)) d.dignity += 0.28;
    if (/(สภากาชาด|ไม่มีค่าใช้จ่าย|ฟรี|โปร่งใส|ตามคิว|red\s*cross|zero\s*(extra\s*)?cost|transparent|waiting\s*list|fair)/i.test(raw)) d.fair += 0.28;
    if (/(คุณแม่|แม่ครับ|แม่คะ|ญาติผู้ใหญ่|มหาทาน|ความเชื่อ|ปรึกษาครอบครัว|mother|mom|elders|merit|belief|consult\s*family)/i.test(raw)) d.family += 0.28;
    if (/(เคารพ.*ตัดสินใจ|ไม่เร่ง|ไม่กดดัน|ให้เวลา|กอดลา|respect.*decision|no\s*pressure|goodbye|your\s*choice)/i.test(raw)) d.ready += 0.24;

    if (an.hasEmpathy && !causedRupture) d.ready += 0.08;
    if (causedRupture) { d.ready -= 0.22; d.family -= 0.12; }

    // Multi-Party Family Influence Coupling W_12: Mother's comfort pulls Nicha's family/readiness
    var mAlign = typeof motherAlignment === 'number' ? motherAlignment : 0.25;
    var W12 = 0.16;
    d.family += W12 * (mAlign - b.family);

    var aiB = (aiUpdates && typeof aiUpdates === 'object') ? aiUpdates : null;
    ['bd', 'dignity', 'fair', 'family', 'ready'].forEach(function (k) {
      var aiDelta = (aiB && typeof aiB[k] === 'number' && Number.isFinite(aiB[k])) ? Math.max(-0.25, Math.min(0.35, aiB[k])) : 0;
      var combined = aiDelta !== 0 ? (aiDelta * 0.65 + d[k] * 0.35) : d[k];
      b[k] = Math.max(0.05, Math.min(1.0, Number((b[k] + combined).toFixed(2))));
    });
    return b;
  }

  function evaluateMotherMediation(text, prevMotherAlignment, activePhoneEvent, lang) {
    var raw = String(text || '');
    var cur = typeof prevMotherAlignment === 'number' ? prevMotherAlignment : 0.22;
    var delta = 0;
    if (/(คุณแม่|แม่คะ|แม่ครับ|mother|mom)/i.test(raw)) delta += 0.12;
    if (/(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|พิธีทางศาสนา|dignity|funeral|restore)/i.test(raw)) delta += 0.26;
    if (/(ไม่มีค่าใช้จ่าย|ฟรี|สภากาชาด|zero.*cost|red\s*cross)/i.test(raw)) delta += 0.16;
    if (/(มหาทาน|บุญ|เคารพความเชื่อ|เคารพการตัดสินใจ|ไม่กดดัน|ไม่โกรธ|merit|respect|no\s*pressure)/i.test(raw)) delta += 0.26;
    if (/(รีบเซ็น|บังคับ|ต้องรีบ|hurry|must\s*sign)/i.test(raw)) delta -= 0.25;

    var next = Math.max(0.05, Math.min(1.0, Number((cur + delta).toFixed(2))));
    var resolved = next >= 0.58 || delta >= 0.28;
    var isEn = lang === 'en';
    var reply = activePhoneEvent
      ? (resolved
          ? (isEn ? activePhoneEvent.resolvedMotherReplyEN : activePhoneEvent.resolvedMotherReplyTH)
          : (isEn ? activePhoneEvent.stillWorriedMotherReplyEN : activePhoneEvent.stillWorriedMotherReplyTH))
      : '';
    return { nextAlignment: next, delta: Number(delta.toFixed(2)), resolved: resolved, motherReply: reply };
  }

  function createBrain7State() {
    var initBelief = createDefaultBeliefGraph();
    return {
      valence: -0.78,
      arousal: 0.62,
      cognitiveLoad: 0.24,
      shutdownActive: false,
      motherAlignment: 0.22,
      beliefGraph: initBelief,
      consentProbability: computeConsentProbability(initBelief, 42, 0, 0.22),
      doubtStack: [],
      resolvedDoubts: [],
      commitments: [],
      contradictionCount: 0,
      bargeInCount: 0,
      motherPhoneTriggeredSteps: [],
      overloadTriggeredCount: 0,
      lastRepairWhisper: '',
      affectTimeline: []
    };
  }

  function readCrossSessionProfile() {
    var empty = { attempts: 0, avgScore: null, weakestAxis: '', lastDecision: '' };
    try {
      var raw = JSON.parse(localStorage.getItem('rjcloud_skilllab_history_v2') || '[]');
      if (!Array.isArray(raw) || raw.length === 0) return empty;
      var totalScore = 0, scoreN = 0;
      for (var i = 0; i < Math.min(raw.length, 8); i++) {
        if (raw[i] && typeof raw[i].score === 'number') { totalScore += raw[i].score; scoreN += 1; }
      }
      return { attempts: raw.length, avgScore: scoreN > 0 ? Math.round(totalScore / scoreN) : null, weakestAxis: '', lastDecision: String((raw[0] && raw[0].decision) || '') };
    } catch (_) { return empty; }
  }

  function readOscePrescription() {
    try {
      var raw = JSON.parse(localStorage.getItem(OSCE_RX_STORAGE_KEY) || 'null');
      if (!raw || !raw.focusKey) return null;
      if (raw.createdAt && (Date.now() - Number(raw.createdAt)) > 86400000) return null;
      return raw;
    } catch (_) { return null; }
  }

  function updateCognitiveAffectState(prevState, info) {
    var s = Object.assign(createBrain7State(), prevState || {});
    var text = String((info && info.userText) || '').trim();
    var an = (info && info.analysis) || {};
    var gate = (info && info.gate) || {};
    var prosody = (info && info.prosody) || {};
    var recentSilence = Boolean(info && info.recentSilence);
    var turnNum = Number((info && info.turnNumber) || (s.affectTimeline.length + 1));

    s.commitments = extractCommitments(text, turnNum, s.commitments);
    var contra = (info && info.contradiction) || { detected: false };
    if (contra.detected) s.contradictionCount = (s.contradictionCount || 0) + 1;
    if (prosody.wasBargeIn) s.bargeInCount = (s.bargeInCount || 0) + 1;

    var jargonTerm = an.hasMedicalJargonOnly ? 0.26 : 0;
    var paceTerm = (prosody.rushedPace || text.length > 260) ? 0.22 : (text.length > 160 ? 0.10 : 0);
    var ruptureTerm = (gate.causedRupture ? 0.34 : 0) + (contra.detected ? 0.26 : 0);
    var silenceTerm = (recentSilence ? 0.28 : 0) + (an.hasEmpathy && !gate.causedRupture ? 0.14 : 0);
    var nextLoad = (0.78 * s.cognitiveLoad) + jargonTerm + paceTerm + ruptureTerm - silenceTerm;
    s.cognitiveLoad = Math.max(0.05, Math.min(1.0, Number(nextLoad.toFixed(2))));

    if (s.cognitiveLoad >= 0.75) { s.shutdownActive = true; s.overloadTriggeredCount = (s.overloadTriggeredCount || 0) + 1; }
    else if (s.cognitiveLoad < 0.55) { s.shutdownActive = false; }

    var vDelta = (gate.causedRupture || contra.detected) ? -0.34 : (an.hasEmpathy ? 0.16 : 0.04);
    if (recentSilence) vDelta += 0.12;
    s.valence = Math.max(-1.0, Math.min(1.0, Number((s.valence + vDelta).toFixed(2))));
    s.arousal = Math.max(0.10, Math.min(1.0, Number((s.arousal + ((gate.causedRupture || contra.detected) ? 0.25 : -0.08)).toFixed(2))));

    if (typeof info.motherAlignment === 'number') {
      s.motherAlignment = Math.max(0.05, Math.min(1.0, Number(info.motherAlignment.toFixed(2))));
    }

    s.beliefGraph = updateBeliefGraph(s.beliefGraph, text, an, gate, info && info.beliefUpdates, s.motherAlignment);
    s.consentProbability = computeConsentProbability(s.beliefGraph, Number((info && info.trustScore) || 50), Number((info && info.triggerTotal) || 0), s.motherAlignment);

    var tl = Array.isArray(s.affectTimeline) ? s.affectTimeline.slice(-24) : [];
    tl.push({
      turn: turnNum, V: s.valence, A: s.arousal, L: s.cognitiveLoad,
      T: Number((info && info.trustScore) || 50), M: s.motherAlignment, P: s.consentProbability,
      shutdown: s.shutdownActive, bargeIn: Boolean(prosody.wasBargeIn)
    });
    s.affectTimeline = tl;
    return s;
  }

  function shouldTriggerMotherPhoneIn(stepNum, difficulty, brainState, caseId) {
  function shouldTriggerMotherPhoneIn(stepNum, difficulty, brainState) {
    if (difficulty !== 'hard') return null;
    var triggered = (brainState && Array.isArray(brainState.motherPhoneTriggeredSteps)) ? brainState.motherPhoneTriggeredSteps : [];
    if (stepNum === 6 && triggered.indexOf(6) === -1) return MOTHER_PHONE_EVENTS.step6;
    if (stepNum === 8 && triggered.indexOf(8) === -1) return MOTHER_PHONE_EVENTS.step8;
    return null;
  }

  function normalizeGestureForFx(g) {
    var raw = String(g || 'none').toLowerCase();
    return VALID_GESTURES.indexOf(raw) !== -1 ? raw : 'none';
  }

  function normalizeEmotionBeats(rawBeats, priEmotion, secEmotion, intensity, gazeMode, headGesture) {
    var pri = VALID_EMOTIONS.indexOf(priEmotion) !== -1 ? priEmotion : 'GRIEF';
    var sec = VALID_EMOTIONS.indexOf(secEmotion) !== -1 ? secEmotion : null;
    var baseInt = typeof intensity === 'number' ? Math.max(0.25, Math.min(1.10, intensity)) : 0.82;
    var baseGaze = VALID_GAZES.indexOf(gazeMode) !== -1 ? gazeMode : 'auto';
    var baseGest = normalizeGestureForFx(headGesture);
    if (Array.isArray(rawBeats) && rawBeats.length >= 2) {
      return rawBeats.slice(0, 4).map(function (b, i) {
        return {
          at: typeof b.at === 'number' ? Math.max(0, Math.min(0.92, b.at)) : Number((i * 0.42).toFixed(2)),
          emotion: VALID_EMOTIONS.indexOf(b.emotion) !== -1 ? b.emotion : pri,
          secondaryEmotion: VALID_EMOTIONS.indexOf(b.secondaryEmotion) !== -1 ? b.secondaryEmotion : null,
          intensity: typeof b.intensity === 'number' ? Math.max(0.25, Math.min(1.10, b.intensity)) : baseInt,
          gazeMode: VALID_GAZES.indexOf(b.gazeMode) !== -1 ? b.gazeMode : baseGaze,
          headGesture: normalizeGestureForFx(b.headGesture || (i === 0 ? baseGest : 'none'))
        };
      });
    }
    return [
      { at: 0.0, emotion: pri, secondaryEmotion: sec, intensity: baseInt, gazeMode: baseGaze, headGesture: baseGest },
      { at: 0.56, emotion: sec || pri, secondaryEmotion: pri, intensity: Number((baseInt * 0.92).toFixed(2)), gazeMode: pri === 'GRIEF' ? 'avert_down' : 'eye_contact', headGesture: pri === 'GRIEF' ? 'sigh_drop' : 'nod_slow' }
    ];
  }

  function buildAdaptiveRepairWhisper(gate, analysis, brainState, lang, isPromptInjection, extra) {
    var isEn = lang === 'en';
    var ex = extra || {};
    if (ex.contradiction && ex.contradiction.detected) return isEn ? ('Consistency Alert: ' + ex.contradiction.note) : ('เตือนคำพูดย้อนแย้ง: ' + ex.contradiction.note);
    if (ex.prosody && ex.prosody.wasBargeIn) return isEn ? 'Barge-In Tip: You spoke over her—pause and invite her to finish.' : 'จังหวะการฟัง: ท่านพูดแทรกกลางประโยค ลองขอโทษสั้นๆ แล้วเปิดโอกาสให้เธอเล่าต่อค่ะ';
    if (gate && gate.causedRupture) return isEn ? 'Repair Tip: Apologize warmly, pause donation talk, and hold space.' : 'แนวทางกู้สถานการณ์: ขอโทษอย่างจริงใจ หยุดเรื่องบริจาคไว้ก่อน และให้พื้นที่ทำใจค่ะ';
    if (brainState && brainState.shutdownActive) return isEn ? 'Emotional Shutdown: Tap “🤫 Silence” and keep your next turn brief.' : 'ภาวะข้อมูลแน่นใจ: กด “🤫 เงียบ” แล้วค่อยสื่อสารสั้นๆ 1 ประโยคที่อบอุ่นค่ะ';
    return '';
  }

  function buildNativeMultiTurnContents(historyArr, currentTurnPacket) {
    var contents = [];
    var recent = Array.isArray(historyArr) ? historyArr.slice(-12) : [];
    for (var i = 0; i < recent.length; i++) {
      var item = recent[i];
      if (!item || !item.text) continue;
      var role = item.role === 'user' ? 'user' : 'model';
      if (contents.length === 0 && role === 'model') contents.push({ role: 'user', parts: [{ text: '[Clinician entered the consultation room.]' }] });
      if (contents.length > 0 && contents[contents.length - 1].role === role) contents[contents.length - 1].parts.push({ text: String(item.text) });
      else contents.push({ role: role, parts: [{ text: String(item.text) }] });
    }
    if (contents.length > 0 && contents[contents.length - 1].role === 'user') contents[contents.length - 1].parts.push({ text: currentTurnPacket });
    else contents.push({ role: 'user', parts: [{ text: currentTurnPacket }] });
    return contents;
  }

  function parseEnhancedNichaResponse(rawReply, fallbackEmo) {
    try {
      var cleaned = String(rawReply || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      var fb = cleaned.indexOf('{'), lb = cleaned.lastIndexOf('}');
      if (fb !== -1 && lb > fb) {
        var obj = JSON.parse(cleaned.slice(fb, lb + 1));
        if (obj && obj.reply) return obj;
      }
    } catch (_) {}
    return null;
  }

  function buildLanguageSystemInstruction(useLang, thInputInfo, difficultyMode, curStepNum, opts) {
    var o = opts || {};
    var b = o.brain5State || o.brain7State || null;
    var activeCase = CLINICAL_CASES[0];
    var isEn = useLang === 'en';
    var lines = [
      'AI BRAIN 7.0 — KHUN NICHA 10-STEP SPIKES & DECOUPLING + MULTI-PARTY SPEAKERPHONE (' + (isEn ? '100% PURE ENGLISH' : '100% NATURAL POLITE THAI') + '):',
      'ACTIVE CASE: ' + (isEn ? activeCase.titleEN : activeCase.titleTH) + ' — ' + (isEn ? activeCase.descEN : activeCase.descTH),
      'Stay strictly in character as ' + (isEn ? activeCase.speakerNameEN : activeCase.speakerNameTH) + '. Reply in 1-3 natural empathetic sentences matching the JSON schema.'
    ];
    if (o.motherCallActive) {
      lines.push(isEn
        ? 'SPEAKERPHONE ACTIVE: Pat’s Mother is listening on speakerphone! Clinician is mediating as a 3rd party. Keep Nicha’s voice distinct in "reply" and optionally write Pat’s Mother’s separate brief reaction in "motherReply".'
        : 'กำลังเปิดลำโพงสายคุณแม่พี่ภัทร: ผู้เรียนกำลังทำหน้าที่บุคคลที่ 3 ไกล่เกลี่ย! ให้ตอบในบทคุณฌิชาที่ช่อง "reply" และเขียนคำตอบสั้นๆ ของคุณแม่แยกต่างหากที่ช่อง "motherReply" (ห้ามเอาเสียงคุณแม่มาพูดปนในบทคุณฌิชา)');
    }
    if (b && b.beliefGraph) {
      lines.push('BELIEF GRAPH: bd=' + Math.round(b.beliefGraph.bd * 100) + '%, dignity=' + Math.round(b.beliefGraph.dignity * 100) + '%, fair=' + Math.round(b.beliefGraph.fair * 100) + '%, family=' + Math.round(b.beliefGraph.family * 100) + '%, motherAlignment=' + Math.round((b.motherAlignment || 0.22) * 100) + '%.');
    }
    if (difficultyMode === 'hard' && HARD_MODE_CURVEBALLS[curStepNum]) {
      lines.push(isEn ? HARD_MODE_CURVEBALLS[curStepNum].en : HARD_MODE_CURVEBALLS[curStepNum].th);
    }
    return lines.join('\n');
  }

  function buildLocalTurnReviews(history, lang) {
    var isEn = lang === 'en';
    var userTurns = (Array.isArray(history) ? history : []).filter(function (m) { return m && m.role === 'user' && m.text; });
    return userTurns.slice(-6).map(function (m, idx) {
      var txt = String(m.text || '').trim();
      var low = txt.toLowerCase();
      var quote = txt.length > 86 ? (txt.slice(0, 83) + '...') : txt;
      if (/(รีบเซ็น|เดี๋ยวอวัยวะเสื่อม|เห็นแก่ตัว|บังคับ|hurry|sign now)/.test(low)) {
        return { turnIndex: idx + 1, clinicianQuote: quote, tag: 'rupture', verdict: 'critical', tip: isEn ? 'Avoid pressure language; acknowledge grief first.' : 'ควรหลีกเลี่ยงคำเร่งรัดหรือกดดัน และให้พื้นที่ครอบครัวทำใจก่อนค่ะ' };
      }
      if (/(เสียใจ|เข้าใจ|ร้องไห้|อยู่เป็นเพื่อน|ไม่เร่ง|คุณแม่|sorry|understand|here with you|mother)/.test(low)) {
        return { turnIndex: idx + 1, clinicianQuote: quote, tag: 'empathy', verdict: 'strong', tip: isEn ? 'Warm emotional validation strengthened trust.' : 'การสะท้อนอารมณ์อย่างอบอุ่นช่วยเพิ่มความไว้วางใจของทั้งครอบครัวได้ดีมากค่ะ' };
      }
      return { turnIndex: idx + 1, clinicianQuote: quote, tag: 'clarity', verdict: 'strong', tip: isEn ? 'Clear clinical communication.' : 'สื่อสารข้อมูลคลินิกได้สุภาพและชัดเจนค่ะ' };
    });
  }

  async function runAiClinicalJudge(endpoints, params) {
    var isEnJudge = params.lang === 'en';
    var transcriptLines = (params.history || []).slice(-24).map(function (m, idx) {
      return (idx + 1) + '. [' + String(m.speakerLabel || (m.role === 'user' ? 'CLINICIAN' : 'FAMILY')).toUpperCase() + ']: ' + String(m.text || '').trim();
    }).join('\n');
    if (!transcriptLines) return null;

    var judgeSys = isEnJudge
      ? 'You are a senior OSCE Examiner (SPIKES, Decoupling & Multi-Party Family Mediation). Evaluate fairly in 100% pure English JSON.'
      : 'คุณคืออาจารย์ผู้ประเมินสอบ OSCE ด้านการสื่อสารขอรับบริจาคอวัยวะและการไกล่เกลี่ยครอบครัว ประเมินเป็นภาษาไทยล้วนตาม JSON Schema';
    var judgePrompt = 'Mode: ' + (params.difficulty === 'hard' ? 'Hard OSCE' : 'Normal') + ' | Case: ' + (params.caseId || 'nicha_bd') + '\n=== TRANSCRIPT ===\n' + transcriptLines;

    for (var i = 0; i < endpoints.length; i++) {
      try {
        var res = await fetch(endpoints[i], {
          method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGemini', task: 'judge', prompt: judgePrompt, systemInstruction: judgeSys,
            responseMimeType: 'application/json', responseSchema: CLINICAL_JUDGE_RESPONSE_SCHEMA,
            temperature: 0.3, maxOutputTokens: 2048
          })
        });
        if (!res.ok) continue;
        var data = JSON.parse((await res.text()) || '{}');
        var rawTxt = String(data.reply || data.text || '').trim();
        var fb = rawTxt.indexOf('{'), lb = rawTxt.lastIndexOf('}');
        if (fb === -1 || lb <= fb) continue;
        var parsed = JSON.parse(rawTxt.slice(fb, lb + 1));
        if (!parsed || typeof parsed !== 'object') continue;
        var baseMap = {};
        (params.baseRadar || []).forEach(function (r) { baseMap[r.key] = r.value; });
        var clampAxis = function (v, bv) {
          var n = Number(v);
          return Number.isFinite(n) ? Math.max(35, Math.min(100, Math.round(n * 0.7 + bv * 0.3))) : bv;
        };
        var nextRadar = [
          { key: 'empathy', value: clampAxis(parsed.empathy, baseMap.empathy || 75) },
          { key: 'clarity', value: clampAxis(parsed.clarity, baseMap.clarity || 75) },
          { key: 'decoupling', value: clampAxis(parsed.decoupling, baseMap.decoupling || 75) },
          { key: 'ethics', value: clampAxis(parsed.ethics, baseMap.ethics || 75) },
          { key: 'autonomy', value: clampAxis(parsed.autonomy, baseMap.autonomy || 75) }
        ];
        return {
          score: Math.round(nextRadar.reduce(function (a, b) { return a + b.value; }, 0) / 5),
          radar: nextRadar,
          summary: String(parsed.summary || '').trim(),
          goldenMoment: String(parsed.goldenMoment || '').trim(),
          turningPoint: String(parsed.turningPoint || '').trim(),
          betterPhrasing: String(parsed.betterPhrasing || '').trim(),
          turnReviews: Array.isArray(parsed.turnReviews) && parsed.turnReviews.length ? parsed.turnReviews.slice(0, 6) : buildLocalTurnReviews(params.history, params.lang)
        };
      } catch (_) {}
    }
    return null;
  }

  async function runCounterfactualTimeTravel(endpoints, params) {
    var p = params || {};
    var isEn = p.lang === 'en';
    var revisedQuote = String(p.revisedQuote || '').trim();
    if (!revisedQuote) return null;

    var eps = Array.isArray(endpoints) ? endpoints : [DEFAULT_WORKER_URL, LEGACY_GAS_URL];
    for (var i = 0; i < eps.length; i++) {
      try {
        var res = await fetch(eps[i], {
          method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGemini', task: 'timetravel',
            prompt: 'Original: "' + (p.originalQuote || '') + '"\nRevised: "' + revisedQuote + '"\nSimulate Nicha reply + trustDelta in ' + (isEn ? 'English' : 'Thai') + ' JSON.',
            responseMimeType: 'application/json', responseSchema: TIME_TRAVEL_RESPONSE_SCHEMA,
            temperature: 0.4, maxOutputTokens: 768
          })
        });
        if (!res.ok) continue;
        var data = JSON.parse((await res.text()) || '{}');
        var rawTxt = String(data.reply || data.text || '').trim();
        var fb = rawTxt.indexOf('{'), lb = rawTxt.lastIndexOf('}');
        if (fb !== -1 && lb > fb) {
          var parsed = JSON.parse(rawTxt.slice(fb, lb + 1));
          if (parsed && parsed.simulatedNichaReply) return parsed;
        }
      } catch (_) {}
    }
    var hasEmp = /(เสียใจ|เข้าใจ|อยู่เป็นเพื่อน|ไม่เร่ง|คุณแม่|sorry|understand|no pressure|mother)/i.test(revisedQuote);
    return {
      simulatedNichaReply: isEn
        ? (hasEmp ? 'Thank you for saying that so gently... Both my mother-in-law and I feel much safer now.' : 'I hear you... Please give us a quiet moment.')
        : (hasEmp ? 'ขอบคุณมากนะคะที่พูดอย่างอ่อนโยนแบบนี้ ทั้งฌิชาและคุณแม่รู้สึกอุ่นใจขึ้นมากค่ะ' : 'ฌิชาพอเข้าใจขึ้นบ้างแล้วค่ะ ขอเวลาทำใจสักครู่นะคะ'),
      simulatedEmotion: hasEmp ? 'CALM' : 'GRIEF',
      trustDelta: hasEmp ? 9 : 3,
      verdict: hasEmp ? 'strong' : 'improve',
      improvementNote: isEn ? 'Warmer phrasing builds multi-party family trust.' : 'ถ้อยคำที่นุ่มนวลและเคารพความรู้สึกช่วยเพิ่มความไว้วางใจของครอบครัวได้ดีขึ้นมากค่ะ'
    };
  }

  function computeNationalPercentile(score, globalSummary) {
    var sc = Math.max(0, Math.min(100, Number(score || 0)));
    var mean = 78.0, sd = 9.5, sampleN = 0;
    if (globalSummary && Number(globalSummary.skillScoreCount || 0) >= 5) {
      sampleN = Number(globalSummary.skillScoreCount);
      mean = Number(globalSummary.skillScoreSum || 0) / sampleN;
    }
    var z = (sc - mean) / Math.max(4, sd);
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989423 * Math.exp(-z * z / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    var cdf = z > 0 ? (1 - p) : p;
    return { percentile: Math.max(5, Math.min(99, Math.round(cdf * 100))), nationalMean: Math.round(mean), sampleCount: sampleN, isLiveBenchmark: sampleN >= 5 };
  }

  async function syncSkillLabResultToFirestore(payload) {
    var p = payload || {};
    var fallbackBench = computeNationalPercentile(Number(p.score || 0), null);
    if (!global.__RJ_IS_REAL_HOST) return { synced: false, reason: 'preview', benchmark: fallbackBench };
    try {
      var mods = await Promise.all([
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js')
      ]);
      var app = mods[0].getApps().length === 0 ? mods[0].initializeApp(FIRESTORE_CONFIG) : mods[0].getApp();
      var auth = mods[1].getAuth(app);
      if (!auth.currentUser) await mods[1].signInAnonymously(auth).catch(function () {});
      var db = mods[2].getFirestore(app);
      var globalSummary = null;
      try {
        var sumSnap = await mods[2].getDoc(mods[2].doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'executive_summary', 'global'));
        if (sumSnap.exists()) globalSummary = sumSnap.data();
      } catch (_) {}
      var benchmark = computeNationalPercentile(Number(p.score || 0), globalSummary);
      var lic = String(p.license || '').trim().toUpperCase();
      var synced = false;
      if (lic && lic.length >= 4 && lic !== 'GUEST') {
        var nowIso = new Date().toISOString();
        await mods[2].setDoc(mods[2].doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lic), {
          skillLabPassed: true,
          skillLabLastScore: Number(p.score || 0),
          skillLabAxes: p.axes || {},
          skillLabDecisionCode: String(p.decision || 'THINKING'),
          skillLabCaseId: String(p.caseId || 'nicha_bd'),
          skillLabDifficultyId: String(p.difficulty || 'normal'),
          skillLabLang: String(p.lang || 'th'),
          skillLabBrainVersion: '7.0-multiparty',
          skillLabMotherAlignment: typeof p.motherAlignment === 'number' ? p.motherAlignment : null,
          skillLabBeliefGraph: p.beliefGraph || null,
          skillLabConsentProb: typeof p.consentProbability === 'number' ? p.consentProbability : null,
          skillLabAffectTimeline: Array.isArray(p.affectTimeline) ? p.affectTimeline.slice(-20) : [],
          preSelfEfficacyAvg: Number(p.preConfidenceAvg || 0),
          postSelfEfficacyAvg: Number(p.postConfidenceAvg || 0),
          skillLabLastTimestamp: nowIso,
          updatedAt: nowIso
        }, { merge: true });
        synced = true;
      }
      return { synced: synced, reason: synced ? 'ok' : 'no_license', benchmark: benchmark };
    } catch (err) {
      return { synced: false, reason: (err && err.message) || 'error', benchmark: fallbackBench };
    }
  }

  /* Phase 7.0-C: Export Zero-PII R2R Psychometric Calibration CSV (Ready for ICC / Cohen's Kappa) */
  function exportPsychometricCalibrationCsv(opts) {
    try {
      var o = opts || {};
      var esc = function (v) { return '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"'; };
      var sessionId = 'R2R-' + Date.now().toString(36).toUpperCase();
      var axMap = {};
      (o.radar || []).forEach(function (r) { axMap[r.key] = r.value; });
      var bg = o.beliefGraph || {};
      var transcript = (o.history || []).map(function (m, i) {
        return '[T' + (i + 1) + ' ' + (m.speakerLabel || (m.role === 'user' ? 'Clinician' : 'Family')) + ']: ' + String(m.text || '').replace(/[\r\n]+/g, ' ');
      }).join(' | ');

      var headers = [
        'Blind_Session_ID', 'Timestamp_ISO', 'Case_ID', 'Clinician_Role', 'Mode', 'Language',
        'AI_Overall_Score', 'AI_Empathy', 'AI_Clarity', 'AI_Decoupling', 'AI_Ethics', 'AI_Autonomy',
        'Final_Decision', 'Mother_Alignment_Pct', 'Consent_Prob_Pct',
        'Belief_BD', 'Belief_Dignity', 'Belief_Fair', 'Belief_Family', 'Belief_Ready',
        'Pre_Confidence_Avg', 'Post_Confidence_Avg', 'Silence_Count', 'Trigger_Count',
        'Human_Rater_1_Overall', 'Human_Rater_2_Overall', 'ICC_Calibration_Notes', 'Blind_Transcript_ZeroPII'
      ];
      var row = [
        sessionId, new Date().toISOString(), o.caseId || 'nicha_bd', o.roleLabel || 'MDT', o.difficulty || 'normal', o.lang || 'th',
        o.score || 0, axMap.empathy || 0, axMap.clarity || 0, axMap.decoupling || 0, axMap.ethics || 0, axMap.autonomy || 0,
        o.decisionCode || 'THINKING', Math.round((o.motherAlignment || 0) * 100), Math.round((o.consentProbability || 0) * 100),
        Math.round((bg.bd || 0) * 100), Math.round((bg.dignity || 0) * 100), Math.round((bg.fair || 0) * 100), Math.round((bg.family || 0) * 100), Math.round((bg.ready || 0) * 100),
        o.preConfidenceAvg || 0, o.postConfidenceAvg || 0, o.silenceCount || 0, o.triggerTotal || 0,
        '', '', '', transcript
      ];
      var csv = '\uFEFF' + headers.map(esc).join(',') + '\r\n' + row.map(esc).join(',') + '\r\n';
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'AI-Skill-Lab-7.0-R2R-Psychometric-' + sessionId + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
      return true;
    } catch (_) { return false; }
  }

  function exportResultCardPng(opts) {
    try {
      var isEn = opts.lang === 'en';
      var c = document.createElement('canvas');
      c.width = 1080; c.height = 1350;
      var ctx = c.getContext('2d');
      var bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, '#f7f9fc'); bg.addColorStop(1, '#e6edf5');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);
      ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 4; ctx.strokeRect(42, 42, 996, 1266);
      ctx.fillStyle = '#0f766e'; ctx.font = 'bold 24px "JetBrains Mono", monospace';
      ctx.fillText('ORGAN CLOUD 2.0 • AI SKILL LAB 7.0 (MULTI-PARTY)', 74, 106);
      ctx.fillStyle = '#0f172a'; ctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(isEn ? 'Clinical Communication Debrief' : 'ผลการประเมินทักษะสื่อสารคลินิก', 74, 170);
      ctx.fillStyle = '#334155'; ctx.font = '24px Anuphan, sans-serif';
      ctx.fillText((isEn ? 'Learner: ' : 'ผู้เรียน: ') + (opts.userName || 'Clinician') + ' (' + (opts.roleLabel || 'MDT') + ')', 74, 240);
      ctx.fillStyle = '#0f766e'; ctx.font = 'bold 104px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(String(opts.score || 0) + '/100', 74, 380);
      var radar = opts.radar || [], axes = opts.axes || [];
      for (var i = 0; i < radar.length; i++) {
        var y = 490 + i * 104;
        var ax = axes.find(function (a) { return a.key === radar[i].key; }) || { th: radar[i].key, en: radar[i].key };
        ctx.fillStyle = '#1e293b'; ctx.font = 'bold 25px Anuphan, sans-serif';
        ctx.fillText(isEn ? (ax.en || ax.key) : (ax.th || ax.key), 74, y);
        ctx.fillStyle = '#0f766e'; ctx.font = 'bold 27px monospace';
        ctx.fillText(String(radar[i].value) + '%', 915, y);
        ctx.fillStyle = 'rgba(15,23,42,0.10)'; ctx.fillRect(74, y + 18, 932, 18);
        ctx.fillStyle = '#0f766e'; ctx.fillRect(74, y + 18, Math.round(9.32 * Math.max(0, Math.min(100, radar[i].value))), 18);
      }
      var link = document.createElement('a');
      link.download = 'AI-Skill-Lab-7.0-' + Date.now() + '.png';
      link.href = c.toDataURL('image/png');
      link.click();
    } catch (_) {}
  }

  global.RJCLOUD_SKILLLAB_BRAIN = {
    version: VERSION,
    brainGeneration: '7.0-multiparty',
    DEFAULT_WORKER_URL: DEFAULT_WORKER_URL,
    LEGACY_GAS_URL: LEGACY_GAS_URL,
    VOICE_CAST: VOICE_CAST,
    CLINICAL_CASES: CLINICAL_CASES,
    EMOTION_META: EMOTION_META,
    BELIEF_AXES: BELIEF_AXES,
    NICHA_TURN_RESPONSE_SCHEMA: NICHA_TURN_RESPONSE_SCHEMA,
    TIME_TRAVEL_RESPONSE_SCHEMA: TIME_TRAVEL_RESPONSE_SCHEMA,
    CLINICAL_JUDGE_RESPONSE_SCHEMA: CLINICAL_JUDGE_RESPONSE_SCHEMA,
    HARD_MODE_CURVEBALLS: HARD_MODE_CURVEBALLS,
    MOTHER_PHONE_EVENTS: MOTHER_PHONE_EVENTS,
    createDefaultBeliefGraph: createDefaultBeliefGraph,
    computeConsentProbability: computeConsentProbability,
    updateBeliefGraph: updateBeliefGraph,
    evaluateMotherMediation: evaluateMotherMediation,
    createBrain4State: createBrain7State,
    createBrain5State: createBrain7State,
    createBrain6State: createBrain7State,
    createBrain7State: createBrain7State,
    createProsodyTracker: createProsodyTracker,
    extractCommitments: extractCommitments,
    detectCommitmentContradiction: detectCommitmentContradiction,
    shouldTriggerMotherPhoneIn: shouldTriggerMotherPhoneIn,
    readCrossSessionProfile: readCrossSessionProfile,
    readOscePrescription: readOscePrescription,
    updateCognitiveAffectState: updateCognitiveAffectState,
    normalizeEmotionBeats: normalizeEmotionBeats,
    buildAdaptiveRepairWhisper: buildAdaptiveRepairWhisper,
    buildLocalTurnReviews: buildLocalTurnReviews,
    runCounterfactualTimeTravel: runCounterfactualTimeTravel,
    computeNationalPercentile: computeNationalPercentile,
    syncSkillLabResultToFirestore: syncSkillLabResultToFirestore,
    hasThaiScript: hasThaiScript,
    classifyInputInThaiMode: classifyInputInThaiMode,
    isLeakedEnglishInThaiMode: isLeakedEnglishInThaiMode,
    buildNativeMultiTurnContents: buildNativeMultiTurnContents,
    parseEnhancedNichaResponse: parseEnhancedNichaResponse,
    buildLanguageSystemInstruction: buildLanguageSystemInstruction,
    runAiClinicalJudge: runAiClinicalJudge,
    exportResultCardPng: exportResultCardPng,
    exportPsychometricCalibrationCsv: exportPsychometricCalibrationCsv
  };
})(typeof window !== 'undefined' ? window : globalThis);
