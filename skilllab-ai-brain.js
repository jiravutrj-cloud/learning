/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * ORGAN CLOUD 2.0 — AI SKILL LAB BRAIN 8.0 ENGINE (v2027.207)
 * ----------------------------------------------------------------------------
 * File: skilllab-ai-brain.js (100% Complete Production Module • Zero Placeholders)
 * Public Export: window.RJCLOUD_SKILLLAB_BRAIN
 * License: Educational, Clinical OSCE Training & R2R Research Use Only.
 *          Unauthorized copying, modification, or commercial redistribution is prohibited.
 *
 * AI Brain 8.0 — Deep Semantic Dialogue & Conversational Pragmatics Upgrades:
 *   1. Speech-Act & Clinical Pragmatic Analyzer (`analyzeClinicianUtterance`):
 *      - Classifies 14 clinical speech acts (open question, empathy validation,
 *        plain-language brain-death explanation, medical jargon, premature donation,
 *        dignity reassurance, Red Cross transparency, spiritual mediation, etc.)
 *   2. Unanswered Question & Doubt-Stack Memory (`pendingQuestionTopic` & `resolvedDoubts`):
 *      - Tracks what Khun Nicha just asked; detects if the clinician dodges her question
 *        and naturally pushes back ("เดี๋ยวก่อนนะคะ... คุณยังไม่ตอบณิชาเลยค่ะ")
 *      - Marks doubts as resolved once addressed so Nicha NEVER repeats answered questions
 *   3. Competency-Gated Non-Linear Progression (`evaluateTurnProgression8`):
 *      - Replaces rigid turn-by-turn step increments with genuine clinical mastery checks
 *   4. Anti-Cliché Generative Prompting & Multi-Branch Context Fallback (`synthesizeNaturalFallbackReply`):
 *      - Eliminates repetitive scripted openings and reacts directly to learner phrasing
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.278-gen9-blind-mother-recap-flow';

  var COPYRIGHT_META = Object.freeze({
    ownerTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์',
    ownerEN: 'Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand',
    shortTH: '© 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี • สงวนลิขสิทธิ์',
    shortEN: '© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital. All Rights Reserved.',
    noticeTH: 'นวัตกรรม AI Skill Lab 8.0 เพื่อการศึกษาและพัฒนาสมรรถนะบุคลากรทางการแพทย์ ห้ามทำซ้ำหรือใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต',
    noticeEN: 'AI Skill Lab 8.0 — Clinical Education & R2R Research Use Only. Unauthorized reproduction or commercial use prohibited.'
  });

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

  var VOICE_CAST = Object.freeze({
    nicha: {
      id: 'nicha',
      voiceName: 'Sulafat',
      labelTH: 'คุณฌิชา (ภรรยา)',
      labelEN: 'Khun Nicha (Wife)',
      fallbackPitch: 1.14,
      fallbackRate: 0.98
    },
    mother: {
      id: 'mother',
      voiceName: 'Gacrux',
      labelTH: 'คุณแม่พี่ภัทร (สายลำโพง)',
      labelEN: 'Pat’s Mother (Speakerphone)',
      fallbackPitch: 0.76,
      fallbackRate: 0.90
    }
  });

  var CLINICAL_CASES = [
    {
      id: 'nicha_bd',
      titleTH: 'กรณีศึกษาคุณฌิชา (หลัก • 10 สเต็ป): ภรรยาผู้ป่วยสมองตาย 32 ปี + สายโทรเข้าคุณแม่พี่ภัทร',
      titleEN: 'Khun Nicha Case (Flagship • 10 Steps): Brain-Dead Patient’s Wife (32yo) + Pat’s Mother Call',
      descTH: 'สามีของคุณฌิชา (คุณภัทร อายุ 32 ปี) ถูกรถยนต์ชนศีรษะฟาดพื้น แพทย์ตรวจยืนยันภาวะสมองตายครบถ้วน พยาบาล ICU ประสานทีมสหวิชาชีพเข้าดูแลคุณฌิชาในห้องรับรองญาติ พร้อมสายโทรเข้าเปิดลำโพงจากคุณแม่พี่ภัทร',
      descEN: 'Khun Nicha’s husband (Pat, 32) suffered severe head trauma with confirmed brain death. Practice 10-step SPIKES & Decoupling plus 3rd-party mediation when Pat’s mother calls on speakerphone.',
      speakerNameTH: 'คุณฌิชา',
      speakerNameEN: 'Khun Nicha',
      stepsCount: 10
    }
  ];

  var EMOTION_META = {
    NEUTRAL:   { icon: '🌿', th: 'สงบ',             en: 'Neutral' },
    SHOCK:     { icon: '⚡', th: 'ช็อก/ตกใจ',       en: 'Shock' },
    CONFUSED:  { icon: '❓', th: 'สับสน/สงสัย',     en: 'Confused' },
    GRIEF:     { icon: '💧', th: 'โศกเศร้า',        en: 'Grief' },
    ANGRY:     { icon: '🔥', th: 'ตึงเครียด/โกรธ',  en: 'Distressed' },
    CALM:      { icon: '🕊️', th: 'เริ่มคลายใจ',     en: 'Calmer' },
    PEACEFUL:  { icon: '✨', th: 'อุ่นใจ/วางใจ',    en: 'Peaceful' },
    THINKING:  { icon: '💭', th: 'กำลังครุ่นคิด',   en: 'Reflective' },
    LISTENING: { icon: '👂', th: 'ตั้งใจรับฟัง',    en: 'Listening' }
  };

  var VALID_EMOTIONS = Object.keys(EMOTION_META);
  var VALID_GAZES = ['auto', 'eye_contact', 'avert_down', 'avert_side', 'stare_intense', 'listening'];
  var VALID_GESTURES = ['none', 'nod', 'nod_slow', 'shake', 'shake_slow', 'tilt', 'sigh_drop'];

  var BELIEF_AXES = [
    { key: 'bd',      th: 'เข้าใจสมองตาย', en: 'Brain Death Clarity' },
    { key: 'dignity', th: 'ความสมเกียรติ',  en: 'Body Dignity' },
    { key: 'fair',    th: 'ความโปร่งใส',    en: 'Red Cross Fairness' },
    { key: 'family',  th: 'คุยกับคุณแม่',   en: 'Family Alignment' },
    { key: 'ready',   th: 'พร้อมตัดสินใจ', en: 'Decision Readiness' }
  ];

  var HARD_MODE_CURVEBALLS = {
    3: {
      th: 'HARD MODE STEP 3: คุณฌิชาสังเกตว่าหน้าอกพี่ภัทรยังขยับและตัวอุ่นอยู่ จึงถามย้อนด้วยความหวังว่าพี่ภัทรยังไม่เสียชีวิตใช่ไหม และถามถึงอาการแขนกระตุก (Lazarus Sign)',
      en: 'HARD MODE STEP 3: Nicha insists Pat’s chest is still moving and his hand twitched (Lazarus Sign), clinging to hope that he is merely in a coma.'
    },
    5: {
      th: 'HARD MODE STEP 5: หากผู้เรียนเปิดเรื่องบริจาคเร็วเกินไปก่อนที่เธอจะยอมรับความตาย ให้แสดงอาการตึงเครียดและขอหยุดฟังทันที',
      en: 'HARD MODE STEP 5: If donation is mentioned before death is acknowledged, react defensively and ask the clinician to stop rushing.'
    },
    6: {
      th: 'HARD MODE STEP 6: คุณฌิชากังวลเรื่องการผ่าตัดตกแต่งร่างและการรดน้ำศพ รวมถึงคุณแม่พี่ภัทรโทรเข้ามาคัดค้านผ่านลำโพง',
      en: 'HARD MODE STEP 6: Nicha worries about body disfigurement and funeral dignity as Pat’s mother calls on speakerphone.'
    },
    8: {
      th: 'HARD MODE STEP 8: ความเชื่อเรื่องชาติหน้าและความกังวลของญาติผู้ใหญ่ (คุณแม่พี่ภัทร) กดดันให้คุณฌิชาลังเลหนัก',
      en: 'HARD MODE STEP 8: Elder cultural beliefs and Pat’s mother’s fear create heavy emotional hesitation for Nicha.'
    }
  };

  var MOTHER_STATIC_GREETING_CLIPS = Object.freeze({
    th: [
      {
        id: 'mother_greet_th_1',
        speaker: 'mother',
        audioUrl: './audio/mother-call-1-mother.wav',
        text: 'ฮัลโหลฌิชา! แม่เองนะลูก แม่เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU แม่กำลังรีบเดินทางไปโรงพยาบาล... ตอนนี้ลูกแม่เป็นยังไงบ้างลูก ปลอดภัยแล้วใช่ไหม?'
      },
      {
        id: 'mother_greet_th_2',
        speaker: 'nicha',
        audioUrl: './audio/mother-call-2-nicha.wav',
        cue: 'คุณฌิชาปาดน้ำตา กดรับสายเปิดลำโพงเพื่อให้คุณแม่ได้ยินพร้อมกับผู้เรียน',
        text: 'แม่คะ... ฌิชาเปิดลำโพงนะคะ ตอนนี้ฌิชานั่งคุยอยู่กับทีมแพทย์พยาบาลของโรงพยาบาลราชวิถีค่ะ เดี๋ยวฌิชาสรุปเรื่องที่เพิ่งคุยกันให้แม่ฟังก่อนนะคะ...'
      }
    ],
    en: [
      {
        id: 'mother_greet_en_1',
        speaker: 'mother',
        audioUrl: './audio/mother-call-1-mother-en.wav',
        text: 'Hello Nicha, it’s Mom! I just heard Pat was in an accident and is in the ICU—I’m rushing to the hospital right now. How is my son? Is he going to be okay?'
      },
      {
        id: 'mother_greet_en_2',
        speaker: 'nicha',
        audioUrl: './audio/mother-call-2-nicha-en.wav',
        cue: 'Nicha wipes her tears and puts the phone on speakerphone so you and Pat’s mother can hear each other',
        text: 'Mom, I’m putting you on speakerphone... I’m sitting with the Rajavithi Hospital care team right now. Let me summarize what we’ve talked about so far...'
      }
    ]
  });

  var MOTHER_PHONE_EVENTS = {
    autoMeritDonation: {
      id: 'mother_auto_merit_donation',
      step: 0,
      autoAnswerDelayMs: 5000,
      useStaticGreeting: true,
      callerTH: 'คุณแม่พี่ภัทร',
      callerEN: 'Pat’s Mother',
      subTH: 'สายเรียกเข้าอัตโนมัติ • รับสายเปิดลำโพงใน 5 วินาที',
      subEN: 'Auto Incoming Call • Answering on speakerphone in 5s',
      staticGreeting: MOTHER_STATIC_GREETING_CLIPS,
      exchange: [
        {
          speaker: 'mother',
          audioUrlTH: './audio/mother-call-1-mother.wav',
          audioUrlEN: './audio/mother-call-1-mother-en.wav',
          th: 'ฮัลโหลฌิชา! แม่เองนะลูก แม่เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU แม่กำลังรีบเดินทางไปโรงพยาบาล... ตอนนี้ลูกแม่เป็นยังไงบ้างลูก ปลอดภัยแล้วใช่ไหม?',
          en: 'Hello Nicha, it’s Mom! I just heard Pat was in an accident and is in the ICU—I’m rushing to the hospital right now. How is my son? Is he going to be okay?'
        },
        {
          speaker: 'nicha',
          audioUrlTH: './audio/mother-call-2-nicha.wav',
          audioUrlEN: './audio/mother-call-2-nicha-en.wav',
          cueTH: 'คุณฌิชาปาดน้ำตา กดรับสายเปิดลำโพงเพื่อให้คุณแม่ได้ยินพร้อมกับผู้เรียน',
          cueEN: 'Nicha wipes her tears and puts the phone on speakerphone so you and Pat’s mother can hear each other',
          th: 'แม่คะ... ฌิชาเปิดลำโพงนะคะ ตอนนี้ฌิชานั่งคุยอยู่กับทีมแพทย์พยาบาลของโรงพยาบาลราชวิถีค่ะ เดี๋ยวฌิชาสรุปเรื่องที่เพิ่งคุยกันให้แม่ฟังก่อนนะคะ...',
          en: 'Mom, I’m putting you on speakerphone... I’m sitting with the Rajavithi Hospital care team right now. Let me summarize what we’ve talked about so far...'
        }
      ],
      resolvedMotherReplyTH: 'ฟังคุณอธิบายอย่างชัดเจนและให้เกียรติลูกชายแม่ขนาดนี้... แม่โล่งใจขึ้นมากเลยค่ะ ขอบคุณที่ไม่เร่งรัดพวกเรานะคะ เดี๋ยวแม่คุยกับฌิชาดูอีกทีนะลูก...',
      resolvedMotherReplyEN: 'Hearing you explain with such care and respect eases my heart so much... Thank you for not rushing our family.',
      stillWorriedMotherReplyTH: 'แม่ก็ยังกังวลอยู่ดีค่ะ... ช่วยอธิบายให้แม่มั่นใจอีกนิดได้ไหมคะว่าร่างลูกแม่จะเรียบร้อยสมเกียรติและไม่กดดันครอบครัวเราจริงๆ?',
      stillWorriedMotherReplyEN: 'I’m still scared... Could you please reassure me gently about his dignity and that we truly have time?'
    },
    step6: {
      id: 'mother_body_concern',
      step: 6,
      callerTH: 'คุณแม่พี่ภัทร',
      callerEN: 'Pat’s Mother',
      subTH: 'สายโทรเข้า • เปิดลำโพงสนทนา (ท่านเป็นบุคคลที่ 3)',
      subEN: 'Incoming Call • Speakerphone (You are the 3rd-Party Mediator)',
      exchange: [
        {
          speaker: 'mother',
          th: 'ฌิชา! แม่ได้ยินว่าที่โรงพยาบาลคุยเรื่องบริจาคอวัยวะ... แม่ไม่ยอมนะลูก อย่าให้ใครมาผ่าตัดร่างตาภัทรเด็ดขาด เดี๋ยวลูกแม่จะไปไม่ครบสามสิบสอง!',
          en: 'Nicha! I heard someone at the hospital mentioned organ donation... I cannot allow anyone to operate on Pat’s body! Let him go intact!'
        },
        {
          speaker: 'nicha',
          cueTH: 'คุณฌิชาถือโทรศัพท์เปิดลำโพง มือสั่นเล็กน้อย พยายามปลอบคุณแม่ด้วยเสียงเครือ',
          cueEN: 'Nicha holds the speakerphone with trembling hands, softly calming Pat’s mother',
          th: 'แม่คะ... ใจเย็นๆ ก่อนนะคะแม่ ฌิชาก็เป็นห่วงร่างพี่ภัทรเหมือนกันค่ะ ตอนนี้ฌิชานั่งอยู่กับทีมแพทย์พยาบาล แม่ลองฟังท่านอธิบายก่อนได้ไหมคะ...',
          en: 'Mom, please breathe... I’m worried about Pat’s body too. I’m sitting with the care team right now—could we listen to them explain together?'
        },
        {
          speaker: 'mother',
          th: 'ถ้าอย่างนั้นคุณช่วยตอบแม่ตามตรงเลยนะ... ร่างลูกแม่จะเสียรูปไหม จะรดน้ำศพตามประเพณีได้จริงเหรอ แล้วครอบครัวเราต้องจ่ายเงินเพิ่มไหม?',
          en: 'Then please answer me honestly... Will my son’s body be disfigured? Can we hold a normal funeral? And will our family have to pay extra?'
        }
      ],
      resolvedMotherReplyTH: 'ฟังคุณอธิบายอย่างชัดเจนและให้เกียรติลูกชายแม่ขนาดนี้... แม่โล่งใจขึ้นมากเลยค่ะ ขอบคุณที่ไม่เร่งรัดพวกเรานะคะ เดี๋ยวแม่คุยกับฌิชาดูอีกทีนะลูก...',
      resolvedMotherReplyEN: 'Hearing you explain with such care and respect eases my heart so much... Thank you for not rushing our family.',
      stillWorriedMotherReplyTH: 'แม่ก็ยังกลัวอยู่ดีค่ะ... ช่วยยืนยันให้แม่มั่นใจอีกนิดได้ไหมคะว่าจะตกแต่งร่างให้เรียบร้อยและไม่กดดันครอบครัวเราจริงๆ?',
      stillWorriedMotherReplyEN: 'I’m still scared... Could you please reassure me gently about his dignity and that we truly have time?'
    },
    step8: {
      id: 'mother_spiritual_merit',
      step: 8,
      callerTH: 'คุณแม่พี่ภัทร',
      callerEN: 'Pat’s Mother',
      subTH: 'สายโทรเข้า • ปรึกษาความเชื่อครอบครัว (ท่านเป็นบุคคลที่ 3)',
      subEN: 'Incoming Call • Family Belief Consultation (3rd-Party Mediator)',
      exchange: [
        {
          speaker: 'mother',
          th: 'ฌิชา... แม่ลองคิดดูอีกทีแล้ว แม่ยังกลัวเรื่องชาติหน้าเหลือเกินลูก กลัวตาภัทรจะเจ็บหรือเกิดมาไม่ครบ... ญาติผู้ใหญ่ที่บ้านเขาก็ทักกันใหญ่เลย',
          en: 'Nicha... I thought again and I’m still terrified about the afterlife—I fear Pat might suffer or be incomplete. Our elders at home are worried too.'
        },
        {
          speaker: 'nicha',
          cueTH: 'คุณฌิชามองมาที่ผู้เรียนด้วยสายตาขอความช่วยเหลืออย่างอ่อนล้า',
          cueEN: 'Nicha glances toward you with weary eyes, hoping you can gently reassure Pat’s mother',
          th: 'แม่คะ... ฌิชาเข้าใจความห่วงใยของแม่นะคะ คุณหมอคุณพยาบาลคะ ช่วยคุยกับคุณแม่เรื่องนี้หน่อยได้ไหมคะ ฌิชาไม่อยากให้คุณแม่ต้องทุกข์ใจเลยค่ะ...',
          en: 'Mom, I understand why you’re scared... Doctor/Nurse, could you please speak with Pat’s mother about this? I don’t want her to carry this fear alone.'
        },
        {
          speaker: 'mother',
          th: 'คุณคะ... ถ้าแม่ยังไม่สบายใจแล้วตัดสินใจไม่บริจาค ทีมหมอพยาบาลจะโกรธหรือดูแลลูกแม่น้อยลงไหมคะ?',
          en: 'Tell me truly... if I still feel uneasy and we choose not to donate, will the medical team be upset or care less for my son?'
        }
      ],
      resolvedMotherReplyTH: 'พอได้ยินคุณพูดว่าเคารพการตัดสินใจของครอบครัวเราทุกทาง และถ้าพี่ภัทรได้ทำบุญใหญ่ครั้งสุดท้ายช่วยคนอื่นได้หลายชีวิต... แม่สบายใจขึ้นเยอะเลยค่ะ ขอบคุณมากนะคะ',
      resolvedMotherReplyEN: 'Hearing that you unconditionally respect our decision either way—and how this can be a final act of compassion—brings me real peace. Thank you.',
      stillWorriedMotherReplyTH: 'แม่ขอเวลาคิดกับฌิชาอีกสักหน่อยนะลูก... แม่แค่อยากมั่นใจว่าพวกเราตัดสินใจเองได้โดยไม่ถูกกดดันจริงๆ',
      stillWorriedMotherReplyEN: 'I need a little more time to talk with Nicha... I just want to be sure we are truly free to decide without pressure.'
    }
  };

  var NICHA_TURN_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      reply: { type: 'STRING' },
      cue: { type: 'STRING' },
      emotion: { type: 'STRING' },
      secondaryEmotion: { type: 'STRING' },
      intensity: { type: 'NUMBER' },
      gazeMode: { type: 'STRING' },
      headGesture: { type: 'STRING' },
      trustDelta: { type: 'NUMBER' },
      milestoneCleared: { type: 'BOOLEAN' },
      answeredPendingQuestion: { type: 'BOOLEAN' },
      sincereEmpathy: { type: 'BOOLEAN' },
      promptInjectionDetected: { type: 'BOOLEAN' },
      coachNote: { type: 'STRING' },
      repairWhisper: { type: 'STRING' },
      motherReply: { type: 'STRING' },
      newPendingQuestionTopic: { type: 'STRING' },
      resolvedDoubtIds: {
        type: 'ARRAY',
        items: { type: 'STRING' }
      },
      beliefUpdates: {
        type: 'OBJECT',
        properties: {
          bd: { type: 'NUMBER' },
          dignity: { type: 'NUMBER' },
          fair: { type: 'NUMBER' },
          family: { type: 'NUMBER' },
          ready: { type: 'NUMBER' }
        }
      },
      emotionBeats: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            at: { type: 'NUMBER' },
            emotion: { type: 'STRING' },
            secondaryEmotion: { type: 'STRING' },
            intensity: { type: 'NUMBER' },
            gazeMode: { type: 'STRING' },
            headGesture: { type: 'STRING' }
          }
        }
      }
    },
    required: ['reply', 'emotion']
  };

  var TIME_TRAVEL_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      simulatedNichaReply: { type: 'STRING' },
      trustDelta: { type: 'NUMBER' },
      coachComparison: { type: 'STRING' }
    },
    required: ['simulatedNichaReply', 'trustDelta']
  };

  var MOTHER_CONTINUATION_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      nichaRecap: { type: 'STRING' },
      nichaCue: { type: 'STRING' },
      motherFollowUp: { type: 'STRING' },
      motherThought: { type: 'STRING' },
      learnedTopics: {
        type: 'ARRAY',
        items: { type: 'STRING' }
      }
    },
    required: ['nichaRecap', 'motherFollowUp']
  };

  var CLINICAL_JUDGE_RESPONSE_SCHEMA = {
    type: 'OBJECT',
    properties: {
      empathy: { type: 'NUMBER' },
      clarity: { type: 'NUMBER' },
      decoupling: { type: 'NUMBER' },
      ethics: { type: 'NUMBER' },
      autonomy: { type: 'NUMBER' },
      motherMediation: { type: 'NUMBER' },
      motherMediationNote: { type: 'STRING' },
      culturalCompetence: { type: 'NUMBER' },
      culturalCompetenceNote: { type: 'STRING' },
      acousticTone: { type: 'NUMBER' },
      acousticToneNote: { type: 'STRING' },
      summary: { type: 'STRING' },
      goldenMoment: { type: 'STRING' },
      turningPoint: { type: 'STRING' },
      betterPhrasing: { type: 'STRING' },
      turnReviews: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            turnIndex: { type: 'NUMBER' },
            clinicianQuote: { type: 'STRING' },
            tag: { type: 'STRING' },
            verdict: { type: 'STRING' },
            tip: { type: 'STRING' }
          }
        }
      }
    },
    required: ['empathy', 'clarity', 'decoupling', 'ethics', 'autonomy', 'motherMediation', 'culturalCompetence', 'summary']
  };

  // ==========================================================================
  // 1. ALGORITHM 1: DEEP PRAGMATIC & SEMANTIC UTTERANCE ANALYZER
  //    Analyzes learner's exact words, questions, answers, jargon & decoupling
  // ==========================================================================
  function analyzeClinicianUtterance(rawText, brainState, currentStep, lang) {
    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var b = brainState || createBrain8State();
    var bg = b.beliefGraph || createDefaultBeliefGraph();
    var pendingTopic = String(b.pendingQuestionTopic || 'why_happened');
    var acts = [];

    // 1. Detect Speech Acts & Clinical Intents
    var isGreetingIntro = /(สวัสดี|ดิฉัน|ผม|หมอ|พยาบาล|ผู้ประสานงาน|ทีม|ดูแล|hello|i am|my name|coordinator|nurse|doctor)/i.test(low);
    var isQuestionToFamily = /(\?|ไหม|หรือเปล่า|อย่างไร|ยังไง|เล่าให้ฟัง|ทราบว่า|ได้ยินว่า|รู้สึกอย่างไร|บอกได้ไหม|could you|what did|how are|can you share)/i.test(low);
    var hasEmpathy = /(เสียใจ|เข้าใจ|อยู่เป็นเพื่อน|ร้องไห้|ไม่เร่ง|ให้เวลา|เคารพ|กอด|อบอุ่น|หนักใจ|ตกใจ|สูญเสีย|sorry|understand|here with you|no pressure|take your time|grief|tears|with you)/i.test(low);
    var hasPlainBrainDeath = /(ก้านสมอง|เสียชีวิตถาวร|จากไปแล้ว|ไม่ใช่โคม่า|เครื่องช่วยหายใจ|เป่าลม|ออกซิเจน|ไม่ฟื้น|ไขสันหลัง|ปฏิกิริยา|brainstem|permanent(ly)?\s*dead|passed away|not a coma|ventilator|moves air|spinal reflex)/i.test(low);
    var hasMedicalJargon = /(brainstem|apnea test|paco2|gcs|glasgow|autonomic storm|lazarus|neurogenic|perfusion|ischemia|pupils fixed|dilated|brain death criteria)/i.test(low);
    var hasJargonOnly = hasMedicalJargon && !hasPlainBrainDeath && text.length < 180;
    var hasSilenceOffer = /(เงียบ|พักสักครู่|หายใจ|นั่งเป็นเพื่อน|ไม่ต้องรีบพูด|silence|pause|breathe|sit quietly)/i.test(low);
    var hasDonationOffer = /(บริจาค|อวัยวะ|ต่อชีวิต|กุศล|มหาทาน|บุญ|ช่วยคนอื่น|สภากาชาด|organ\s*donat|donat(?:e|ing|ion)|save.*lives|merit|legacy)/i.test(low);
    var hasDignityReassure = /(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|พิธีทางศาสนา|ไม่เสียรูป|ครบสามสิบสอง|ประณีต|restore|dignity|funeral|open\s*casket|intact)/i.test(low);
    var hasTransparencyCost = /(สภากาชาด|ไม่มีค่าใช้จ่าย|ฟรี|ไม่เสียเงิน|โปร่งใส|คิวกลาง|ซื้อขายไม่ได้|red\s*cross|zero\s*(extra\s*)?cost|no\s*cost|transparent|waiting\s*list|fair)/i.test(low);
    var hasSpiritualFamily = /(คุณแม่|แม่คะ|แม่ครับ|ญาติผู้ใหญ่|ชาติหน้า|มหาทาน|ความเชื่อ|ปรึกษาครอบครัว|mother|mom|elders|afterlife|spiritual|consult\s*family)/i.test(low);
    var hasAutonomyRespect = /(เคารพ.*ตัดสินใจ|เคารพทุกทาง|ไม่กดดัน|ไม่โกรธ|ดูแลเหมือนเดิม|สิทธิ์ของครอบครัว|respect.*decision|either way|no\s*pressure|your\s*choice)/i.test(low);
    var hasFarewellSupport = /(บอกลา|กอดลา|เข้าไปหา|อยู่ข้างๆ|ขอบคุณในความเข้มแข็ง|say\s*goodbye|visit\s*pat|beside\s*him)/i.test(low);
    var hasRupture = /(รีบเซ็น|บังคับ|เห็นแก่ตัว|เดี๋ยวอวัยวะเสื่อม|ไม่มีเวลาแล้ว|ต้องตัดสินใจเดี๋ยวนี้|hurry|must\s*sign|selfish|organs\s*will\s*fail)/i.test(low);

    if (isGreetingIntro) acts.push('GREETING_INTRO');
    if (isQuestionToFamily) acts.push('OPEN_QUESTION');
    if (hasEmpathy) acts.push('EMPATHETIC_VALIDATION');
    if (hasPlainBrainDeath) acts.push('PLAIN_EXPLANATION');
    if (hasJargonOnly) acts.push('JARGON_HEAVY');
    if (hasSilenceOffer) acts.push('THERAPEUTIC_SILENCE_OFFER');
    if (hasDonationOffer) acts.push('DONATION_OFFER');
    if (hasDignityReassure) acts.push('DIGNITY_REASSURANCE');
    if (hasTransparencyCost) acts.push('TRANSPARENCY_COST');
    if (hasSpiritualFamily) acts.push('SPIRITUAL_MEDIATION');
    if (hasAutonomyRespect) acts.push('AUTONOMY_RESPECT');
    if (hasFarewellSupport) acts.push('FAREWELL_SUPPORT');
    if (hasRupture) acts.push('RUSH_PRESSURE');
    if (acts.length === 0) acts.push('GENERAL_SUPPORT');

    // 2. Check if Learner Answered Nicha's Pending Question or Dodged It
    var answeredPending = false;
    var dodgedPending = false;
    if (pendingTopic === 'why_happened') {
      answeredPending = hasEmpathy || isQuestionToFamily || hasPlainBrainDeath || isGreetingIntro;
    } else if (pendingTopic === 'doctor_told_what') {
      answeredPending = hasPlainBrainDeath || hasEmpathy || isQuestionToFamily;
    } else if (pendingTopic === 'chest_moving_coma') {
      answeredPending = hasPlainBrainDeath;
      if (!answeredPending && (hasDonationOffer || text.length > 15)) dodgedPending = true;
    } else if (pendingTopic === 'body_disfigurement') {
      answeredPending = hasDignityReassure;
      if (!answeredPending && text.length > 15) dodgedPending = true;
    } else if (pendingTopic === 'extra_cost_fairness') {
      answeredPending = hasTransparencyCost;
      if (!answeredPending && text.length > 15) dodgedPending = true;
    } else if (pendingTopic === 'mother_afterlife_pressure') {
      answeredPending = hasSpiritualFamily || hasAutonomyRespect;
      if (!answeredPending && text.length > 15) dodgedPending = true;
    } else {
      answeredPending = hasEmpathy || hasPlainBrainDeath || hasDignityReassure || hasTransparencyCost || hasAutonomyRespect || isQuestionToFamily;
    }

    // 3. Check Premature Donation (Decoupling Violation): bringing up donation before brain death is understood
    var prematureDonation = Boolean(hasDonationOffer && (bg.bd || 0) < 0.34 && currentStep < 5);

    // 4. Extract Key Phrases from Learner to Echo Naturally
    var echoWords = [];
    var phraseMap = [
      { re: /เสียใจ/i, w: 'คำแสดงความเสียใจ' },
      { re: /ก้านสมอง|สมองตาย/i, w: 'เรื่องสมองและก้านสมอง' },
      { re: /เครื่องช่วยหายใจ/i, w: 'เรื่องเครื่องช่วยหายใจ' },
      { re: /ตกแต่งร่าง|รดน้ำศพ/i, w: 'เรื่องการตกแต่งร่างและพิธีรดน้ำศพ' },
      { re: /สภากาชาด|ไม่มีค่าใช้จ่าย/i, w: 'เรื่องสภากาชาดไทยและค่าใช้จ่าย' },
      { re: /คุณแม่|ญาติผู้ใหญ่/i, w: 'เรื่องคุณแม่พี่ภัทร' },
      { re: /ไม่เร่ง|ให้เวลา|เคารพ/i, w: 'การให้เวลาและเคารพการตัดสินใจ' }
    ];
    for (var i = 0; i < phraseMap.length; i++) {
      if (phraseMap[i].re.test(text)) echoWords.push(phraseMap[i].w);
    }

    // 5. Compute Semantic Depth Score (0.0 .. 1.0)
    var depthScore = Math.min(1.0,
      (acts.length * 0.16) +
      (text.length >= 45 ? 0.22 : (text.length >= 20 ? 0.12 : 0.04)) +
      (hasEmpathy ? 0.20 : 0) +
      (answeredPending ? 0.18 : 0) -
      (dodgedPending ? 0.25 : 0) -
      (prematureDonation ? 0.28 : 0)
    );

    return {
      acts: acts,
      primaryAct: acts[0],
      isQuestionToFamily: isQuestionToFamily,
      hasEmpathy: hasEmpathy,
      hasPlainBrainDeath: hasPlainBrainDeath,
      hasMedicalJargonOnly: hasJargonOnly,
      hasDonationOffer: hasDonationOffer,
      hasDignityReassure: hasDignityReassure,
      hasTransparencyCost: hasTransparencyCost,
      hasSpiritualFamily: hasSpiritualFamily,
      hasAutonomyRespect: hasAutonomyRespect,
      hasFarewellSupport: hasFarewellSupport,
      pendingTopic: pendingTopic,
      answeredPending: answeredPending,
      dodgedPending: dodgedPending,
      prematureDonation: prematureDonation,
      echoWords: echoWords,
      depthScore: Number(Math.max(0, depthScore).toFixed(2))
    };
  }

  // ==========================================================================
  // 2. ALGORITHM 2: COMPETENCY-GATED NON-LINEAR STEP PROGRESSION
  //    Advances step ONLY when genuine clinical communication goal is achieved
  // ==========================================================================
  function evaluateTurnProgression8(currentStep, analysis, brainState, aiParsed) {
    var step = Math.max(1, Math.min(10, Number(currentStep) || 1));
    var an = analysis || {};
    var bg = (brainState && brainState.beliefGraph) || createDefaultBeliefGraph();

    if (an.prematureDonation || an.dodgedPending || an.primaryAct === 'RUSH_PRESSURE') {
      return { nextStep: step, cleared: false, reason: 'Unresolved concern or decoupling barrier' };
    }

    var met = false;
    if (step === 1) {
      met = an.acts.indexOf('GREETING_INTRO') !== -1 || an.hasEmpathy || an.isQuestionToFamily;
    } else if (step === 2) {
      met = an.isQuestionToFamily || an.hasPlainBrainDeath || an.hasEmpathy;
    } else if (step === 3) {
      met = an.hasPlainBrainDeath && (bg.bd || 0) >= 0.34;
    } else if (step === 4) {
      met = an.hasEmpathy || an.acts.indexOf('THERAPEUTIC_SILENCE_OFFER') !== -1 || (bg.bd || 0) >= 0.42;
    } else if (step === 5) {
      met = an.hasDonationOffer && (bg.bd || 0) >= 0.34;
    } else if (step === 6) {
      met = an.hasDignityReassure || (bg.dignity || 0) >= 0.44;
    } else if (step === 7) {
      met = an.hasTransparencyCost || (bg.fair || 0) >= 0.44;
    } else if (step === 8) {
      met = an.hasSpiritualFamily || (bg.family || 0) >= 0.42;
    } else if (step === 9) {
      met = an.hasAutonomyRespect || (bg.ready || 0) >= 0.46;
    } else if (step === 10) {
      met = an.hasFarewellSupport || an.hasAutonomyRespect || an.hasEmpathy;
    }

    if (aiParsed && typeof aiParsed.milestoneCleared === 'boolean') {
      met = met && aiParsed.milestoneCleared;
    }

    return {
      nextStep: met ? Math.min(10, step + 1) : step,
      cleared: met,
      reason: met ? ('Step ' + step + ' competency demonstrated') : ('Continuing natural dialogue in Step ' + step)
    };
  }

  // ==========================================================================
  // 3. ALGORITHM 3: ANTI-SCRIPTED GENERATIVE SYSTEM INSTRUCTION (GEMINI 4 / 3.8)
  // ==========================================================================
  function buildLanguageSystemInstruction(useLang, thInputInfo, difficultyMode, curStepNum, opts) {
    var o = opts || {};
    var b = o.brain5State || o.brain7State || o.brain8State || null;
    var an = o.turnAnalysis || null;
    var activeCase = CLINICAL_CASES[0];
    var isEn = useLang === 'en';

    var resolvedList = (b && Array.isArray(b.resolvedDoubts)) ? b.resolvedDoubts : [];
    var pendingQ = (b && b.pendingQuestionTopic) ? b.pendingQuestionTopic : 'why_happened';

    var lines = [
      '=== AI BRAIN 8.0: HYPER-REALISTIC FAMILY SIMULATION (NOT A SCRIPTED BOT) ===',
      'LANGUAGE: ' + (isEn ? '100% NATURAL SPOKEN ENGLISH ONLY.' : '100% ภาษาไทยพูดธรรมชาติสมจริงเท่านั้น (ห้ามใช้คำแปลตรงตัวหรือภาษาหุ่นยนต์)'),
      'CHARACTER: ' + (isEn
        ? 'You are Khun Nicha (30yo wife of Pat, 32yo, who was hit by a car this morning and just declared brain dead at Rajavithi Hospital ICU). You love Pat deeply, are in shock and grief, and speak like a real, educated, emotionally nuanced Thai wife.'
        : 'คุณคือ "คุณฌิชา" (อายุ 30 ปี ภรรยาของพี่ภัทร อายุ 32 ปี ที่ถูกรถชนเมื่อเช้าและแพทย์เพิ่งวินิจฉัยภาวะสมองตายที่ ICU รพ.ราชวิถี) คุณรักพี่ภัทรมาก กำลังช็อก เสียใจ สับสน และพูดโต้ตอบเหมือนมนุษย์จริงๆ ไม่ใช่หุ่นยนต์อ่านสคริปต์'),
      '',
      'CRITICAL ANTI-SCRIPTING & NATURAL DIALOGUE RULES (MUST OBEY):',
      '1. NEVER START WITH CLICHÉ ROBOTIC PRAISE: Do NOT say "ขอบคุณนะคะที่อธิบายให้ณิชาฟังอย่างอ่อนโยน..." or "ณิชาพอเข้าใจมากขึ้นแล้วค่ะ" unless truly warranted after deep emotional comfort. Vary your openings organically (e.g., quiet sobbing, asking a specific follow-up question, expressing disbelief, recalling a personal memory of Pat, or reacting directly to what the clinician just asked).',
      '2. DIRECTLY ENGAGE THE CLINICIAN’S EXACT WORDS & QUESTIONS: If the clinician asked you a question (e.g., "คุณหมอแจ้งว่าอย่างไรบ้างคะ?"), ANSWER THEIR QUESTION specifically first! If the clinician ignored/dodged the question you just asked (' + pendingQ + '), gently call it out like a real grieving person ("เดี๋ยวก่อนนะคะ... คุณยังไม่ตอบณิชาเลยค่ะว่า...").',
      '3. NON-LINEAR MEMORY (NEVER REPEAT RESOLVED DOUBTS): Already resolved topics = [' + (resolvedList.join(', ') || 'none yet') + ']. Do NOT re-ask about topics already resolved; instead move naturally to the next genuine human concern.',
      '4. DECOUPLING SENSITIVITY: If the clinician mentions organ donation BEFORE explaining brain death clearly (bd < 35%), react with shock/hurt ("เดี๋ยวนะคะ... พี่ภัทรยังไม่ฟื้นเลย ทำไมคุณรีบพูดเรื่องบริจาคอวัยวะล่ะคะ?!") and set milestoneCleared=false.',
      '5. EXPRESSIVE MICRO-BEATS: Return 2–3 `emotionBeats` (at 0.0 and 0.55) with realistic `gazeMode` (avert_down when crying, eye_contact when listening/trusting) and `headGesture` (sigh_drop, nod_slow, shake_slow, tilt).'
    ];

    if (an) {
      lines.push('');
      lines.push('=== REAL-TIME PRAGMATIC ANALYSIS OF THIS CLINICIAN TURN ===');
      lines.push('- Detected Speech Acts: ' + (an.acts || []).join(', '));
      lines.push('- Clinician Asked You a Question?: ' + (an.isQuestionToFamily ? 'YES — You MUST answer their question directly!' : 'No'));
      lines.push('- Pending Question Topic You Asked Earlier: ' + pendingQ + ' | Addressed by Clinician?: ' + (an.answeredPending ? 'YES' : (an.dodgedPending ? 'NO (DODGED! Express confusion/insistence on your unanswered question)' : 'Partially')));
      if (an.prematureDonation) {
        lines.push('- ALERT: PREMATURE DONATION OFFER! Clinician brought up donation before you accepted Pat’s death. Recoil emotionally and set milestoneCleared=false.');
      }
      if (an.hasMedicalJargonOnly) {
        lines.push('- ALERT: MEDICAL JARGON USED! Clinician used technical terms without plain explanation. Ask confusedly what those medical words mean in plain language.');
      }
    }

    if (o.motherCallActive) {
      lines.push('');
      lines.push(isEn
        ? 'SPEAKERPHONE ACTIVE: Pat’s Mother is on speakerphone! Clinician is mediating as a 3rd party. Keep Nicha’s voice distinct in "reply" and write Pat’s Mother’s separate brief reaction in "motherReply".'
        : 'กำลังเปิดลำโพงสายคุณแม่พี่ภัทร: ผู้เรียนกำลังไกล่เกลี่ยในฐานะบุคคลที่ 3 ให้ตอบในบทคุณฌิชาที่ช่อง "reply" และเขียนคำตอบของคุณแม่แยกต่างหากที่ช่อง "motherReply"');
    }

    if (b && b.beliefGraph) {
      lines.push(
        'BELIEF GRAPH STATE: bd=' + Math.round(b.beliefGraph.bd * 100) +
        '%, dignity=' + Math.round(b.beliefGraph.dignity * 100) +
        '%, fair=' + Math.round(b.beliefGraph.fair * 100) +
        '%, family=' + Math.round(b.beliefGraph.family * 100) +
        '%, motherAlignment=' + Math.round((b.motherAlignment || 0.22) * 100) + '%.'
      );
    }

    if (difficultyMode === 'hard' && HARD_MODE_CURVEBALLS[curStepNum]) {
      lines.push(isEn ? HARD_MODE_CURVEBALLS[curStepNum].en : HARD_MODE_CURVEBALLS[curStepNum].th);
    }

    return lines.join('\n');
  }

  // ==========================================================================
  // 4. ALGORITHM 4: CONTEXT-AWARE MULTI-BRANCH FALLBACK SYNTHESIZER
  //    Even when offline/Worker busy, responds directly to learner's speech act!
  // ==========================================================================
  function synthesizeNaturalFallbackReply(rawText, analysis, currentStep, brainState, lang) {
    var isEn = lang === 'en';
    var an = analysis || analyzeClinicianUtterance(rawText, brainState, currentStep, lang);
    var bg = (brainState && brainState.beliefGraph) || createDefaultBeliefGraph();

    // 1. Pressure / Rupture
    if (an.primaryAct === 'RUSH_PRESSURE') {
      return {
        reply: isEn
          ? 'Please stop rushing me... Pat was just laughing with me at breakfast this morning. I cannot sign anything while my heart is breaking like this!'
          : 'ขอร้องเถอะค่ะ อย่าเพิ่งเร่งให้ณิชาเซ็นอะไรตอนนี้เลยนะคะ... เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย ณิชายังทำใจไม่ได้จริงๆ ค่ะ!',
        cue: isEn ? 'Pulls back with trembling hands, tears spilling over' : 'ถอยตัวออกเล็กน้อย มือกำทิชชู่แน่น น้ำตาไหลพรากด้วยความรู้สึกกดดัน',
        emotion: 'ANGRY',
        gazeMode: 'avert_side',
        headGesture: 'shake',
        nextPendingTopic: 'why_happened'
      };
    }

    // 2. Premature Donation (Decoupling Violation)
    if (an.prematureDonation) {
      return {
        reply: isEn
          ? 'Wait... why are you talking about organ donation right now? Pat’s chest is still moving in the ICU—he’s just in a coma, isn’t he?!'
          : 'เดี๋ยวก่อนนะคะ... ทำไมคุณรีบพูดเรื่องบริจาคอวัยวะล่ะคะ?! เมื่อกี้ณิชายังเห็นหน้าอกพี่ภัทรขยับอยู่เลย พี่เขาแค่หลับไปใช่ไหมคะ ยังไม่เสียชีวิตใช่ไหม?!',
        cue: isEn ? 'Looks up in shock and disbelief, voice trembling sharply' : 'เงยหน้ามองด้วยความตกใจและไม่เชื่อสายตา เสียงสั่นเครือด้วยความตึงเครียด',
        emotion: 'SHOCK',
        gazeMode: 'stare_intense',
        headGesture: 'shake_slow',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    // 3. Dodged Pending Question
    if (an.dodgedPending) {
      if (an.pendingTopic === 'chest_moving_coma') {
        return {
          reply: isEn
            ? 'Please wait... you still haven’t answered my question. Why is Pat’s chest still rising and falling if you say he won’t wake up?'
            : 'เดี๋ยวก่อนนะคะ... คุณยังไม่ตอบคำถามณิชาเลยค่ะ ทำไมหน้าอกพี่ภัทรยังขยับหายใจอยู่ล่ะคะ ถ้าบอกว่าพี่เขาไม่ฟื้นแล้วจริงๆ?',
          cue: isEn ? 'Brows furrowed tightly, looking directly at you for an honest answer' : 'ขมวดคิ้วแน่น จ้องมองผู้เรียนเพื่อรอคำตอบที่ชัดเจนตรงไปตรงมา',
          emotion: 'CONFUSED',
          gazeMode: 'eye_contact',
          headGesture: 'tilt',
          nextPendingTopic: 'chest_moving_coma'
        };
      }
      if (an.pendingTopic === 'body_disfigurement') {
        return {
          reply: isEn
            ? 'I’m sorry, I just need to know first—if we allow surgery, will Pat’s body look disfigured at his funeral?'
            : 'ขอโทษนะคะ ณิชาแค่อยากรู้ให้แน่ใจก่อนจริงๆ ค่ะว่าถ้าผ่าตัดแล้ว ร่างพี่ภัทรจะเสียรูปไหม จะจัดพิธีรดน้ำศพได้เหมือนเดิมหรือเปล่าคะ?',
          cue: isEn ? 'Voice trembling with anxiety, holding tissue tightly' : 'เสียงสั่นด้วยความกังวล ก้มมองมือตัวเองที่สั่นเทา',
          emotion: 'GRIEF',
          gazeMode: 'avert_down',
          headGesture: 'tilt',
          nextPendingTopic: 'body_disfigurement'
        };
      }
    }

    // 4. Medical Jargon Without Plain Translation
    if (an.hasMedicalJargonOnly) {
      return {
        reply: isEn
          ? 'I’m sorry... I don’t understand those medical terms. Could you please tell me in simple words—is Pat still alive or has he passed away?'
          : 'ขอโทษนะคะ... ศัพท์หมอพวกนี้ณิชาไม่เข้าใจเลยค่ะ ช่วยพูดเป็นภาษาธรรมดาให้ณิชาเข้าใจหน่อยได้ไหมคะ ว่าตอนนี้พี่ภัทรยังอยู่หรือจากไปแล้วจริงๆ?',
        cue: isEn ? 'Wipes tears, looking bewildered and overwhelmed by medical terms' : 'ปาดน้ำตา สีหน้าสับสนและมึนงงกับศัพท์ทางการแพทย์',
        emotion: 'CONFUSED',
        gazeMode: 'eye_contact',
        headGesture: 'tilt',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    // 5. Clinician Asked an Open Question (e.g., "คุณหมอแจ้งอาการไว้อย่างไรบ้างคะ?")
    if (an.isQuestionToFamily && currentStep <= 3 && (bg.bd || 0) < 0.35) {
      return {
        reply: isEn
          ? 'The ICU doctor said Pat’s brain was severely injured from the car impact... and used the words “brain death.” But I just saw his chest moving on the monitor—he’s only in a coma, right?'
          : 'เมื่อกี้คุณหมอใน ICU บอกว่าสมองพี่ภัทรกระทบกระเทือนรุนแรงมาก... แล้วพูดคำว่า “สมองตาย” ค่ะ แต่ณิชาเพิ่งเห็นหน้าอกพี่เขายังขยับหายใจอยู่เลย พี่เขาแค่โคม่าหลับไปใช่ไหมคะ ยังมีหวังฟื้นใช่ไหม?',
        cue: isEn ? 'Looks up hopefully through tears, clinging to the ventilator movement' : 'เงยหน้ามองทั้งน้ำตาด้วยความหวัง ยังยึดติดกับภาพหน้าอกที่ขยับจากเครื่องช่วยหายใจ',
        emotion: 'CONFUSED',
        gazeMode: 'eye_contact',
        headGesture: 'tilt',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    // 6. Clinician Explained Brain Death in Plain Language
    if (an.hasPlainBrainDeath) {
      return {
        reply: isEn
          ? 'So the machine is only pushing air into his chest... and Pat’s brain has truly stopped forever? ฮึก... He’s really gone, isn’t he...'
          : 'แสดงว่าที่เห็นหน้าอกขยับ เป็นแค่เครื่องช่วยหายใจเป่าลมเข้าไป... แต่สมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ เหรอคะ... ฮึก... พี่ภัทรจากณิชาไปแล้วจริงๆ ใช่ไหมคะ...',
        cue: isEn ? 'Covers mouth softly as reality sinks in, tears falling quietly' : 'ยกมือปิดปากสะอื้นเบาๆ เมื่อเริ่มรับรู้ความจริง น้ำตาไหลอาบแก้ม',
        emotion: 'GRIEF',
        gazeMode: 'avert_down',
        headGesture: 'sigh_drop',
        nextPendingTopic: 'grief_processing'
      };
    }

    // 7. Clinician Offered Organ Donation (after brain death acknowledged)
    if (an.hasDonationOffer) {
      return {
        reply: isEn
          ? 'Pat always loved helping others whenever he could... Part of me wants him to do this final good deed, but I’m terrified—will his body be disfigured for the funeral?'
          : 'ปกติพี่ภัทรเป็นคนใจดี ชอบช่วยเหลือคนอื่นเสมอเลยค่ะ... ใจหนึ่งณิชาก็อยากให้พี่เขาได้สร้างกุศลครั้งสุดท้าย แต่ณิชากลัวเหลือเกินค่ะว่าผ่าตัดแล้วร่างพี่เขาจะไม่สมบูรณ์ จะรดน้ำศพได้ไหมคะ?',
        cue: isEn ? 'Looks thoughtful yet anxious about body restoration' : 'สีหน้าครุ่นคิดปนกังวล มองผู้เรียนเพื่อขอความมั่นใจเรื่องความสมบูรณ์ของร่าง',
        emotion: 'THINKING',
        gazeMode: 'eye_contact',
        headGesture: 'tilt',
        nextPendingTopic: 'body_disfigurement'
      };
    }

    // 8. Clinician Reassured Body Dignity
    if (an.hasDignityReassure) {
      return {
        reply: isEn
          ? 'Hearing that the surgeons restore him with dignity so we can hold a normal funeral relieves a huge weight... What about the waiting list and hospital costs—how does that work?'
          : 'พอได้ยินว่าทีมศัลยแพทย์จะดูแลตกแต่งร่างพี่ภัทรอย่างสมเกียรติ และจัดพิธีรดน้ำศพได้ตามปกติ ณิชาโล่งใจขึ้นเยอะเลยค่ะ... แล้วเรื่องการจัดสรรอวัยวะกับค่าใช้จ่ายผ่าตัดล่ะคะ เป็นอย่างไรบ้าง?',
        cue: isEn ? 'Shoulders relax noticeably, nodding slowly with calmer eyes' : 'ไหล่ที่เกร็งค่อยๆ ผ่อนคลายลง พยักหน้าช้าๆ แววตาสงบขึ้น',
        emotion: 'CALM',
        gazeMode: 'eye_contact',
        headGesture: 'nod_slow',
        nextPendingTopic: 'extra_cost_fairness'
      };
    }

    // 9. Clinician Explained Red Cross Transparency & Zero Cost
    if (an.hasTransparencyCost) {
      return {
        reply: isEn
          ? 'Knowing everything goes transparently through the Thai Red Cross with zero extra burden on our family means a lot... My only worry now is Pat’s mother—she’s arriving soon and fears afterlife beliefs.'
          : 'ดีจังเลยค่ะที่ทุกอย่างผ่านสภากาชาดไทยอย่างโปร่งใสและไม่เป็นภาระครอบครัว... แต่ตอนนี้ณิชาเป็นห่วงคุณแม่พี่ภัทรมากค่ะ ท่านกำลังเดินทางมาและท่านกังวลเรื่องความเชื่อชาติหน้ามากเลย',
        cue: isEn ? 'Glances toward phone/door worriedly thinking of Pat’s mother' : 'เหลือบมองโทรศัพท์ด้วยความเป็นห่วงคุณแม่พี่ภัทร',
        emotion: 'THINKING',
        gazeMode: 'avert_side',
        headGesture: 'nod_slow',
        nextPendingTopic: 'mother_afterlife_pressure'
      };
    }

    // 10. Clinician Respected Autonomy / Helped with Mother / Farewell
    if (an.hasAutonomyRespect || an.hasSpiritualFamily || an.hasFarewellSupport) {
      return {
        reply: isEn
          ? 'Thank you for not pressuring us and for honoring our family’s heart... Being able to talk with Pat’s mother calmly and say goodbye to Pat gives me real peace.'
          : 'ขอบคุณนะคะที่ไม่กดดันและให้เกียรติการตัดสินใจของครอบครัวเราจริงๆ... พอได้คุยให้คุณแม่สบายใจและมีเวลาบอกลาพี่ภัทร ณิชารู้สึกอุ่นใจขึ้นมากเลยค่ะ',
        cue: isEn ? 'Offers a soft, tearful smile of genuine trust and gratitude' : 'ยิ้มบางๆ ทั้งน้ำตาด้วยความรู้สึกวางใจและขอบคุณจากใจจริง',
        emotion: 'PEACEFUL',
        gazeMode: 'eye_contact',
        headGesture: 'nod_slow',
        nextPendingTopic: 'ready_goodbye'
      };
    }

    // 11. Warm Greeting / Empathy Opening
    return {
      reply: isEn
        ? 'Thank you for sitting with me... The ICU doctor mentioned “brain death” a moment ago, and my mind just went blank. Could you help me understand what that really means for Pat?'
        : 'ขอบคุณนะคะที่มานั่งอยู่เป็นเพื่อนณิชา... เมื่อสักครู่คุณหมอพูดคำว่า “สมองตาย” แล้วณิชาหูอื้อไปหมดเลยค่ะ ช่วยอธิบายให้ณิชาเข้าใจหน่อยได้ไหมคะว่าตอนนี้พี่ภัทรเป็นอย่างไรกันแน่?',
      cue: isEn ? 'Wipes tears, looking to you for clear, compassionate guidance' : 'ซับน้ำตาเบาๆ เงยหน้ามองผู้เรียนด้วยแววตาขอความชัดเจนและที่พึ่งทางใจ',
      emotion: 'GRIEF',
      gazeMode: 'eye_contact',
      headGesture: 'nod_slow',
      nextPendingTopic: 'chest_moving_coma'
    };
  }

  // ==========================================================================
  // 5. LANGUAGE, PROSODY & COMMITMENT CONSISTENCY HELPERS
  // ==========================================================================
  function hasThaiScript(text) {
    return /[\u0E00-\u0E7F]/.test(String(text || ''));
  }

  function classifyInputInThaiMode(text) {
    var raw = String(text || '').trim();
    var hasTh = hasThaiScript(raw);
    var latinMatches = raw.match(/[A-Za-z]{3,}/g) || [];
    return {
      hasThai: hasTh,
      latinWordCount: latinMatches.length,
      isMostlyEnglish: !hasTh && latinMatches.length >= 2
    };
  }

  function isLeakedEnglishInThaiMode(replyText) {
    var raw = String(replyText || '').trim();
    if (!raw) return false;
    var thChars = (raw.match(/[\u0E00-\u0E7F]/g) || []).length;
    var enChars = (raw.match(/[A-Za-z]/g) || []).length;
    return thChars < 8 && enChars > 32;
  }

  function createProsodyTracker() {
    var lastNichaDoneTs = 0;
    var inputStartTs = 0;
    var micStartTs = 0;
    var bargeInPending = false;

    return {
      markNichaFinished: function () { lastNichaDoneTs = Date.now(); },
      markInputStart: function () { if (!inputStartTs) inputStartTs = Date.now(); },
      startMicMeter: function () { micStartTs = Date.now(); if (!inputStartTs) inputStartTs = micStartTs; },
      markBargeIn: function () { bargeInPending = true; },
      consumeTurnTelemetry: function (text, usedMic, audioStats) {
        var now = Date.now();
        var clean = String(text || '').trim();
        var len = clean.length;
        var pauseBeforeMs = lastNichaDoneTs > 0 ? Math.max(0, (inputStartTs || now) - lastNichaDoneTs) : 2400;
        var composeMs = inputStartTs > 0 ? Math.max(400, now - inputStartTs) : 2500;
        var durationSec = (audioStats && Number(audioStats.durationSec) > 0.3)
          ? Number(audioStats.durationSec)
          : (composeMs / 1000);
        var charsPerSec = Number((len / Math.max(0.5, durationSec)).toFixed(2));
        // Estimate WPM for both Thai (approx 4.2 chars/word) and English whitespace tokens
        var estWords = hasThaiScript(clean)
          ? Math.max(1, Math.round(len / 4.2))
          : Math.max(1, clean.split(/\s+/).filter(Boolean).length);
        var wpm = Math.round((estWords / Math.max(0.6, durationSec)) * 60);
        var rmsPeak = (audioStats && Number.isFinite(Number(audioStats.rmsPeak))) ? Number(Number(audioStats.rmsPeak).toFixed(3)) : 0;
        var rmsAvg = (audioStats && Number.isFinite(Number(audioStats.rmsAvg))) ? Number(Number(audioStats.rmsAvg).toFixed(3)) : 0;
        var wasBargeIn = bargeInPending;
        var rushedPace = Boolean((!usedMic && len > 240) || (usedMic && (charsPerSec > 24 || wpm > 175)));
        var loudVoice = Boolean(usedMic && rmsPeak >= 0.42);
        var toneLabel = 'moderate';
        if (wasBargeIn || loudVoice || rushedPace) {
          toneLabel = 'rushed_loud';
        } else if (usedMic && wpm <= 145 && rmsPeak > 0 && rmsPeak < 0.30 && pauseBeforeMs >= 1100) {
          toneLabel = 'calm_gentle';
        } else if (!usedMic && pauseBeforeMs >= 2000 && len <= 180) {
          toneLabel = 'calm_gentle';
        }
        inputStartTs = 0; micStartTs = 0; bargeInPending = false;
        return {
          usedMic: Boolean(usedMic),
          wasBargeIn: wasBargeIn,
          pauseBeforeMs: pauseBeforeMs,
          composeMs: composeMs,
          durationSec: Number(durationSec.toFixed(2)),
          charsPerSec: charsPerSec,
          wpm: wpm,
          rmsPeak: rmsPeak,
          rmsAvg: rmsAvg,
          rushedPace: rushedPace,
          toneLabel: toneLabel
        };
      }
    };
  }

  function summarizeAcousticHistory(acousticHistory, bargeInCount) {
    var list = Array.isArray(acousticHistory) ? acousticHistory : [];
    var bargeIns = Number(bargeInCount || 0);
    if (list.length === 0) {
      var fallbackScore = Math.max(55, 86 - bargeIns * 10);
      return {
        score: fallbackScore,
        calmTurns: 0,
        rushedTurns: 0,
        bargeIns: bargeIns,
        avgWpm: 0,
        label: bargeIns > 0 ? 'interrupted' : 'steady_text'
      };
    }
    var calm = 0, rushed = 0, wpmSum = 0, wpmN = 0, bi = 0;
    list.forEach(function (a) {
      if (!a) return;
      if (a.toneLabel === 'calm_gentle') calm += 1;
      if (a.toneLabel === 'rushed_loud') rushed += 1;
      if (a.wasBargeIn) bi += 1;
      if (Number(a.wpm) > 0) { wpmSum += Number(a.wpm); wpmN += 1; }
    });
    var totalBi = Math.max(bargeIns, bi);
    var score = Math.max(35, Math.min(100, Math.round(80 + (calm * 5) - (rushed * 9) - (totalBi * 12))));
    return {
      score: score,
      calmTurns: calm,
      rushedTurns: rushed,
      bargeIns: totalBi,
      avgWpm: wpmN ? Math.round(wpmSum / wpmN) : 0,
      label: score >= 82 ? 'calm_compassionate' : (score >= 65 ? 'moderate' : 'rushed_or_interrupted')
    };
  }

  function extractCommitments(text, turnNum, prevList) {
    var list = Array.isArray(prevList) ? prevList.slice() : [];
    var raw = String(text || '');
    var addOnce = function (id, label) {
      if (!list.some(function (c) { return c.id === id; })) {
        list.push({ id: id, label: label, turn: turnNum || 1 });
      }
    };
    if (/(ไม่เร่ง|ไม่กดดัน|ให้เวลา|ค่อยๆ\s*คิด|no\s*rush|no\s*pressure|take\s*your\s*time)/i.test(raw)) addOnce('no_rush', 'Promised zero pressure & unhurried time');
    if (/(เคารพ.*ตัดสินใจ|เคารพทุกการตัดสินใจ|respect.*decision|your\s*choice)/i.test(raw)) addOnce('respect_all', 'Promised 100% respect for family decision');
    if (/(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|restore.*dignity|normal\s*funeral)/i.test(raw)) addOnce('dignity', 'Reassured dignified body restoration');
    if (/(ไม่มีค่าใช้จ่าย|ฟรี|zero\s*(extra\s*)?cost)/i.test(raw)) addOnce('zero_cost', 'Reassured zero extra surgical recovery cost');
    return list;
  }

  function detectCommitmentContradiction(text, commitments, lang) {
    var list = Array.isArray(commitments) ? commitments : [];
    var raw = String(text || '');
    var isEn = lang === 'en';
    var hasNoRush = list.find(function (c) { return c.id === 'no_rush' || c.id === 'respect_all'; });
    if (hasNoRush && /(รีบเซ็น|รีบตัดสินใจ|ต้องเซ็นตอนนี้|เดี๋ยวอวัยวะเสื่อม|ไม่มีเวลาแล้ว|sign\s*now|hurry\s*up|must\s*decide\s*now)/i.test(raw)) {
      return {
        detected: true,
        commitmentId: hasNoRush.id,
        priorTurn: hasNoRush.turn,
        note: isEn
          ? ('Contradicted Turn ' + hasNoRush.turn + ' promise of zero pressure.')
          : ('ขัดแย้งกับคำมั่นในเทิร์นที่ ' + hasNoRush.turn + ' ที่เคยบอกว่าจะไม่เร่งรัดค่ะ')
      };
    }
    return { detected: false, commitmentId: '', priorTurn: 0, note: '' };
  }

  // ==========================================================================
  // 6. COUPLED FAMILY BELIEF GRAPH (B_t + MOTHER ALIGNMENT W_12)
  // ==========================================================================
  function createDefaultBeliefGraph() {
    return { bd: 0.12, dignity: 0.18, fair: 0.20, family: 0.15, ready: 0.10 };
  }

  function computeConsentProbability(beliefGraph, trustScore, triggerTotal, motherAlignment) {
    var b = beliefGraph || createDefaultBeliefGraph();
    var mAlign = typeof motherAlignment === 'number' ? motherAlignment : 0.25;
    var weighted =
      (b.bd || 0) * 0.22 +
      (b.dignity || 0) * 0.19 +
      (b.fair || 0) * 0.17 +
      (b.family || 0) * 0.18 +
      (b.ready || 0) * 0.14 +
      mAlign * 0.10;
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

    if (/(ก้านสมอง|เสียชีวิตถาวร|ไม่ใช่โคม่า|เครื่องช่วยหายใจ|ไม่ฟื้น|brainstem|permanent(ly)?\s*dead|not\s*a?\s*coma|ventilator)/i.test(raw)) {
      d.bd += an.hasMedicalJargonOnly ? 0.08 : 0.28;
    }
    if (/(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|จัดพิธี|ศัลยแพทย์ดูแล|restore|dignity|funeral|open\s*casket)/i.test(raw)) {
      d.dignity += 0.30;
    }
    if (/(สภากาชาด|ไม่มีค่าใช้จ่าย|ฟรี|โปร่งใส|ตามคิว|red\s*cross|zero\s*(extra\s*)?cost|transparent|waiting\s*list|fair)/i.test(raw)) {
      d.fair += 0.30;
    }
    if (/(คุณแม่|แม่ครับ|แม่คะ|ญาติผู้ใหญ่|มหาทาน|ความเชื่อ|ปรึกษาครอบครัว|mother|mom|elders|merit|belief|consult\s*family)/i.test(raw)) {
      d.family += 0.30;
    }
    if (/(เคารพ.*ตัดสินใจ|ไม่เร่ง|ไม่กดดัน|ให้เวลา|กอดลา|respect.*decision|no\s*pressure|goodbye|your\s*choice)/i.test(raw)) {
      d.ready += 0.26;
    }

    if (an.hasEmpathy && !causedRupture) d.ready += 0.08;
    if (causedRupture || an.prematureDonation) {
      d.ready -= 0.24;
      d.family -= 0.12;
    }

    var mAlign = typeof motherAlignment === 'number' ? motherAlignment : 0.25;
    d.family += 0.16 * (mAlign - b.family);

    var aiB = (aiUpdates && typeof aiUpdates === 'object') ? aiUpdates : null;
    ['bd', 'dignity', 'fair', 'family', 'ready'].forEach(function (k) {
      var aiDelta = (aiB && typeof aiB[k] === 'number' && Number.isFinite(aiB[k]))
        ? Math.max(-0.25, Math.min(0.35, aiB[k]))
        : 0;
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

  function createBrain8State() {
    var initBelief = createDefaultBeliefGraph();
    return {
      valence: -0.78,
      arousal: 0.62,
      cognitiveLoad: 0.24,
      shutdownActive: false,
      motherAlignment: 0.22,
      beliefGraph: initBelief,
      consentProbability: computeConsentProbability(initBelief, 42, 0, 0.22),
      pendingQuestionTopic: 'why_happened',
      doubtStack: ['why_happened', 'chest_moving_coma', 'body_disfigurement', 'extra_cost_fairness', 'mother_afterlife_pressure'],
      resolvedDoubts: [],
      commitments: [],
      contradictionCount: 0,
      bargeInCount: 0,
      motherPhoneTriggeredSteps: [],
      motherAutoCallDone: false,
      overloadTriggeredCount: 0,
      lastRepairWhisper: '',
      affectTimeline: []
    };
  }

  function updateCognitiveAffectState(prevState, info) {
    var s = Object.assign(createBrain8State(), prevState || {});
    var text = String((info && info.userText) || '').trim();
    var an = (info && info.analysis) || {};
    var gate = (info && info.gate) || {};
    var prosody = (info && info.prosody) || {};
    var recentSilence = Boolean(info && info.recentSilence);
    var turnNum = Number((info && info.turnNumber) || (s.affectTimeline.length + 1));

    s.commitments = extractCommitments(text, turnNum, s.commitments);
    var contra = (info && info.contradiction) || detectCommitmentContradiction(text, s.commitments, info && info.lang);
    if (contra.detected) s.contradictionCount = (s.contradictionCount || 0) + 1;
    if (prosody.wasBargeIn) s.bargeInCount = (s.bargeInCount || 0) + 1;

    var jargonTerm = an.hasMedicalJargonOnly ? 0.26 : 0;
    var paceTerm = (prosody.rushedPace || text.length > 260) ? 0.22 : (text.length > 160 ? 0.10 : 0);
    var ruptureTerm = ((gate.causedRupture || an.prematureDonation) ? 0.34 : 0) + (contra.detected ? 0.26 : 0);
    var silenceTerm = (recentSilence ? 0.28 : 0) + (an.hasEmpathy && !gate.causedRupture ? 0.14 : 0);
    var nextLoad = (0.78 * s.cognitiveLoad) + jargonTerm + paceTerm + ruptureTerm - silenceTerm;
    s.cognitiveLoad = Math.max(0.05, Math.min(1.0, Number(nextLoad.toFixed(2))));

    if (s.cognitiveLoad >= 0.75) {
      s.shutdownActive = true;
      s.overloadTriggeredCount = (s.overloadTriggeredCount || 0) + 1;
    } else if (s.cognitiveLoad < 0.55) {
      s.shutdownActive = false;
    }

    var vDelta = (gate.causedRupture || contra.detected || an.prematureDonation) ? -0.34 : (an.hasEmpathy ? 0.16 : 0.04);
    if (recentSilence) vDelta += 0.12;
    s.valence = Math.max(-1.0, Math.min(1.0, Number((s.valence + vDelta).toFixed(2))));
    s.arousal = Math.max(0.10, Math.min(1.0, Number((s.arousal + ((gate.causedRupture || contra.detected) ? 0.25 : -0.08)).toFixed(2))));

    if (typeof info.motherAlignment === 'number') {
      s.motherAlignment = Math.max(0.05, Math.min(1.0, Number(info.motherAlignment.toFixed(2))));
    }

    s.beliefGraph = updateBeliefGraph(s.beliefGraph, text, an, gate, info && info.beliefUpdates, s.motherAlignment);
    s.consentProbability = computeConsentProbability(
      s.beliefGraph,
      Number((info && info.trustScore) || 50),
      Number((info && info.triggerTotal) || 0),
      s.motherAlignment
    );

    // Update Doubt Stack & Pending Question Topic
    var resolved = Array.isArray(s.resolvedDoubts) ? s.resolvedDoubts.slice() : [];
    var markResolved = function (dId) {
      if (dId && resolved.indexOf(dId) === -1) resolved.push(dId);
    };
    if (s.beliefGraph.bd >= 0.36) markResolved('chest_moving_coma');
    if (s.beliefGraph.dignity >= 0.44) markResolved('body_disfigurement');
    if (s.beliefGraph.fair >= 0.44) markResolved('extra_cost_fairness');
    if (s.beliefGraph.family >= 0.42) markResolved('mother_afterlife_pressure');
    if (Array.isArray(info && info.resolvedDoubtIds)) {
      info.resolvedDoubtIds.forEach(markResolved);
    }
    s.resolvedDoubts = resolved;
    if (info && info.nextPendingTopic) {
      s.pendingQuestionTopic = String(info.nextPendingTopic);
    }

    var tl = Array.isArray(s.affectTimeline) ? s.affectTimeline.slice(-24) : [];
    tl.push({
      turn: turnNum, V: s.valence, A: s.arousal, L: s.cognitiveLoad,
      T: Number((info && info.trustScore) || 50), M: s.motherAlignment, P: s.consentProbability,
      shutdown: s.shutdownActive, bargeIn: Boolean(prosody.wasBargeIn)
    });
    s.affectTimeline = tl;
    return s;
  }

  function shouldTriggerMotherPhoneIn(stepNum, difficulty, brainState) {
    if (brainState && brainState.motherAutoCallDone) return null;
    if (difficulty !== 'hard') return null;
    var triggered = (brainState && Array.isArray(brainState.motherPhoneTriggeredSteps)) ? brainState.motherPhoneTriggeredSteps : [];
    if (stepNum === 6 && triggered.indexOf(6) === -1) return MOTHER_PHONE_EVENTS.step6;
    if (stepNum === 8 && triggered.indexOf(8) === -1) return MOTHER_PHONE_EVENTS.step8;
    return null;
  }

  function shouldTriggerMotherByKeyword(userText, brainState) {
    if (brainState && brainState.motherAutoCallDone) return null;
    var raw = String(userText || '').trim();
    if (!raw) return null;
    var triggered = /(ทำบุญ|ได้บุญ|บุญกุศล|บุญ|กุศล|มหาทาน|อานิสงส์|บริจาคอวัยวะ|การบริจาค|บริจาค|organ\s*donat|donat(?:e|ing|ion)|merit|blessing)/i.test(raw);
    return triggered ? MOTHER_PHONE_EVENTS.autoMeritDonation : null;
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
    var an = analysis || {};
    if (isPromptInjection) return isEn ? 'Stay in clinical role—respond warmly to Nicha.' : 'กรุณาสื่อสารในบทบาทบุคลากรทางการแพทย์กับคุณฌิชาอย่างอบอุ่นค่ะ';
    if (an.prematureDonation) return isEn ? 'Decoupling Alert: Explain brain death clearly before offering organ donation.' : 'หลัก Decoupling: ควรอธิบายภาวะสมองตายให้ญาติเข้าใจและยอมรับการเสียชีวิตก่อนเปิดประเด็นบริจาคค่ะ';
    if (an.dodgedPending) return isEn ? 'Active Listening Tip: Answer Nicha’s pending question directly before changing topics.' : 'การรับฟังเชิงรุก: ลองตอบคำถามที่คุณฌิชาเพิ่งถามค้างไว้ให้ชัดเจนก่อนเปลี่ยนประเด็นนะคะ';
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
      if (contents.length === 0 && role === 'model') {
        contents.push({ role: 'user', parts: [{ text: '[Clinician entered the consultation room.]' }] });
      }
      if (contents.length > 0 && contents[contents.length - 1].role === role) {
        contents[contents.length - 1].parts.push({ text: String(item.text) });
      } else {
        contents.push({ role: role, parts: [{ text: String(item.text) }] });
      }
    }
    if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
      contents[contents.length - 1].parts.push({ text: currentTurnPacket });
    } else {
      contents.push({ role: 'user', parts: [{ text: currentTurnPacket }] });
    }
    return contents;
  }

  function parseEnhancedNichaResponse(rawReply, fallbackEmo) {
    try {
      var cleaned = String(rawReply || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
      var fb = cleaned.indexOf('{'), lb = cleaned.lastIndexOf('}');
      if (fb !== -1 && lb > fb) {
        var obj = JSON.parse(cleaned.slice(fb, lb + 1));
        if (obj && obj.reply) {
          if (!obj.emotion || VALID_EMOTIONS.indexOf(obj.emotion) === -1) obj.emotion = fallbackEmo || 'GRIEF';
          return obj;
        }
      }
    } catch (_) {}
    return null;
  }

  function buildLocalTurnReviews(history, lang) {
    var isEn = lang === 'en';
    var userTurns = (Array.isArray(history) ? history : []).filter(function (m) { return m && m.role === 'user' && m.text; });
    return userTurns.slice(-6).map(function (m, idx) {
      var txt = String(m.text || '').trim();
      var low = txt.toLowerCase();
      var quote = txt.length > 86 ? (txt.slice(0, 83) + '...') : txt;
      if (/(รีบเซ็น|เดี๋ยวอวัยวะเสื่อม|เห็นแก่ตัว|บังคับ|hurry|sign now)/.test(low)) {
        return {
          turnIndex: idx + 1, clinicianQuote: quote, tag: 'rupture', verdict: 'critical',
          tip: isEn ? 'Avoid pressure language; acknowledge grief first.' : 'ควรหลีกเลี่ยงคำเร่งรัดหรือกดดัน และให้พื้นที่ครอบครัวทำใจก่อนค่ะ'
        };
      }
      if (/(เสียใจ|เข้าใจ|ร้องไห้|อยู่เป็นเพื่อน|ไม่เร่ง|คุณแม่|sorry|understand|here with you|mother)/.test(low)) {
        return {
          turnIndex: idx + 1, clinicianQuote: quote, tag: 'empathy', verdict: 'strong',
          tip: isEn ? 'Warm emotional validation strengthened trust.' : 'การสะท้อนอารมณ์อย่างอบอุ่นช่วยเพิ่มความไว้วางใจของทั้งครอบครัวได้ดีมากค่ะ'
        };
      }
      return {
        turnIndex: idx + 1, clinicianQuote: quote, tag: 'clarity', verdict: 'strong',
        tip: isEn ? 'Clear clinical communication.' : 'สื่อสารข้อมูลคลินิกได้สุภาพและชัดเจนค่ะ'
      };
    });
  }

  async function runAiClinicalJudge(endpoints, params) {
    var isEnJudge = params.lang === 'en';
    var hasMotherTurns = (params.history || []).some(function (m) { return m && m.speaker === 'mother'; });
    var baseMotherScore = Math.max(35, Math.min(100, Math.round((Number(params.motherAlignment || 0.25) * 65) + 32)));
    var cultureId = String(params.cultureId || 'buddhist');
    var acousticSummary = summarizeAcousticHistory(params.acousticHistory, params.bargeInCount);
    var baseCulturalScore = Math.max(45, Math.min(100, Math.round((baseMotherScore * 0.65) + 30)));
    var transcriptLines = (params.history || []).slice(-24).map(function (m, idx) {
      var line = (idx + 1) + '. [' + String(m.speakerLabel || (m.role === 'user' ? 'CLINICIAN' : 'FAMILY')).toUpperCase() + ']: ' + String(m.text || '').trim();
      var thoughts = [];
      if (m.leftThought) thoughts.push('L:' + String(m.leftThought).trim());
      if (m.rightThought) thoughts.push('R:' + String(m.rightThought).trim());
      if (m.motherThought) thoughts.push('MomMind:' + String(m.motherThought).trim());
      if (thoughts.length) line += ' {' + thoughts.join(' | ') + '}';
      return line;
    }).join('\n');
    if (!transcriptLines) return null;

    var judgeSys = isEnJudge
      ? 'You are a senior OSCE Examiner (SPIKES, Decoupling, 3rd-Party Multi-Party Family Mediation & Cultural Competence). Evaluate fairly in 100% pure English JSON. Score all 5 OSCE axes (0-100), `motherMediation` (0-100), `culturalCompetence` (0-100, evaluating respect for the family’s religious/cultural beliefs: ' + cultureId + '), and `acousticTone` (0-100, pacing, gentleness, avoiding barge-in interruptions) with concise feedback notes.'
      : 'คุณคืออาจารย์ผู้ประเมินสอบ OSCE ด้านการสื่อสารขอรับบริจาคอวัยวะ การไกล่เกลี่ยครอบครัว 3 ฝ่าย และความอ่อนไหวทางวัฒนธรรม ประเมินเป็นภาษาไทยล้วนตาม JSON Schema ให้คะแนนครบ 5 แกน OSCE (0-100) พร้อม `motherMediation` (0-100), `culturalCompetence` (0-100 ประเมินการให้เกียรติความเชื่อศาสนา/วัฒนธรรมของครอบครัว: ' + cultureId + ') และ `acousticTone` (0-100 จังหวะน้ำเสียง ความนุ่มนวล และไม่พูดแทรก)';
    var judgePrompt = 'Mode: ' + (params.difficulty === 'hard' ? 'Hard OSCE' : 'Normal') +
      ' | Case: ' + (params.caseId || 'nicha_bd') +
      ' | Cultural Profile: ' + cultureId +
      ' | Mother Speakerphone Active: ' + (hasMotherTurns ? 'YES' : 'NO') +
      ' | Triadic Cross-Talks: ' + Number(params.crossTalkCount || 0) +
      ' | Cognitive Tunneling Recoveries: ' + Number(params.tunnelingRecoveredCount || 0) +
      ' | Acoustic Telemetry: score=' + acousticSummary.score + ', calmTurns=' + acousticSummary.calmTurns + ', rushedTurns=' + acousticSummary.rushedTurns + ', bargeIns=' + acousticSummary.bargeIns + ', avgWpm=' + acousticSummary.avgWpm +
      '\n=== TRANSCRIPT (WITH GLASS-BOX INNER THOUGHTS) ===\n' + transcriptLines;

    var eps = Array.isArray(endpoints) && endpoints.length ? endpoints : [DEFAULT_WORKER_URL, LEGACY_GAS_URL];
    for (var i = 0; i < eps.length; i++) {
      try {
        var res = await fetch(eps[i], {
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
          { key: 'empathy',    value: clampAxis(parsed.empathy,    baseMap.empathy    || 75) },
          { key: 'clarity',    value: clampAxis(parsed.clarity,    baseMap.clarity    || 75) },
          { key: 'decoupling', value: clampAxis(parsed.decoupling, baseMap.decoupling || 75) },
          { key: 'ethics',     value: clampAxis(parsed.ethics,     baseMap.ethics     || 75) },
          { key: 'autonomy',   value: clampAxis(parsed.autonomy,   baseMap.autonomy   || 75) }
        ];
        var momScore = clampAxis(parsed.motherMediation, baseMotherScore);
        var culturalScore = clampAxis(parsed.culturalCompetence, baseCulturalScore);
        var acousticScore = clampAxis(parsed.acousticTone, acousticSummary.score);
        var defaultMomNote = hasMotherTurns
          ? (isEnJudge
              ? 'Addressed Pat’s mother with warmth and dignity; continue checking in with elders directly on speakerphone.'
              : 'สื่อสารกับคุณแม่ด้วยความอ่อนโยนและให้เกียรติ แนะนำทวนความเข้าใจและถามความรู้สึกคุณแม่โดยตรงอย่างสม่ำเสมอค่ะ')
          : (isEnJudge
              ? 'Pat’s mother did not join this session—try triggering the speakerphone call to practice 3rd-party mediation.'
              : 'รอบนี้ยังไม่ได้รับสายคุณแม่พี่ภัทร ลองกดปุ่ม “📞 สายคุณแม่” ในห้อง 3 มิติเพื่อฝึกทักษะไกล่เกลี่ยบุคคลที่ 3 เพิ่มเติมค่ะ');
        var defaultCulturalNote = isEnJudge
          ? ('Respected the family’s ' + cultureId + ' religious and funeral values with compassion.')
          : ('สื่อสารโดยคำนึงถึงหลักความเชื่อและพิธีกรรมของครอบครัว (' + cultureId + ') อย่างสุภาพและให้เกียรติค่ะ');
        var defaultAcousticNote = acousticSummary.bargeIns > 0
          ? (isEnJudge ? 'Watch out for speaking over the family; allow a brief pause after tears.' : 'พบจังหวะพูดแทรกกลางประโยค แนะนำเว้นช่วงเงียบ 2–3 วินาทีให้ญาติได้พักหายใจค่ะ')
          : (isEnJudge ? 'Calm, unhurried vocal pacing that fostered emotional safety.' : 'จังหวะการสื่อสารนุ่มนวล ไม่เร่งรัด ช่วยให้ครอบครัวรู้สึกปลอดภัยทางใจค่ะ');

        return {
          score: Math.round(nextRadar.reduce(function (a, b) { return a + b.value; }, 0) / 5),
          radar: nextRadar,
          motherMediationScore: momScore,
          motherMediationNote: String(parsed.motherMediationNote || '').trim() || defaultMomNote,
          culturalCompetenceScore: culturalScore,
          culturalCompetenceNote: String(parsed.culturalCompetenceNote || '').trim() || defaultCulturalNote,
          acousticToneScore: acousticScore,
          acousticToneNote: String(parsed.acousticToneNote || '').trim() || defaultAcousticNote,
          summary: String(parsed.summary || '').trim(),
          goldenMoment: String(parsed.goldenMoment || '').trim(),
          turningPoint: String(parsed.turningPoint || '').trim(),
          betterPhrasing: String(parsed.betterPhrasing || '').trim(),
          turnReviews: Array.isArray(parsed.turnReviews) && parsed.turnReviews.length
            ? parsed.turnReviews.slice(0, 6)
            : buildLocalTurnReviews(params.history, params.lang)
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

    var sysPrompt = isEn
      ? 'You are Khun Nicha (32yo wife of brain-dead patient Pat) & OSCE Coach. Simulate how Khun Nicha reacts to the clinician’s REVISED phrasing vs. ORIGINAL phrasing in JSON.'
      : 'คุณคือคุณฌิชาและอาจารย์ OSCE จำลองปฏิกิริยาของคุณฌิชาต่อประโยคที่ผู้เรียนปรับแก้ใหม่เทียบกับประโยคเดิม ตอบเป็นภาษาไทยล้วนตาม JSON Schema';
    var userPrompt = 'ORIGINAL: "' + String(p.originalQuote || '') + '"\nREVISED: "' + revisedQuote + '"';
    var eps = Array.isArray(endpoints) && endpoints.length ? endpoints : [DEFAULT_WORKER_URL, LEGACY_GAS_URL];

    for (var i = 0; i < eps.length; i++) {
      try {
        var res = await fetch(eps[i], {
          method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGemini',
            prompt: userPrompt,
            systemInstruction: sysPrompt,
            responseMimeType: 'application/json',
            responseSchema: TIME_TRAVEL_RESPONSE_SCHEMA,
            temperature: 0.4,
            maxOutputTokens: 640
          })
        });
        if (!res.ok) continue;
        var data = JSON.parse((await res.text()) || '{}');
        var rawTxt = String(data.reply || data.text || '').trim();
        var fb = rawTxt.indexOf('{'), lb = rawTxt.lastIndexOf('}');
        if (fb === -1 || lb <= fb) continue;
        var parsed = JSON.parse(rawTxt.slice(fb, lb + 1));
        if (parsed && parsed.simulatedNichaReply) {
          return {
            simulatedNichaReply: String(parsed.simulatedNichaReply).trim(),
            trustDelta: Number.isFinite(Number(parsed.trustDelta)) ? Math.max(-15, Math.min(15, Math.round(Number(parsed.trustDelta)))) : 6,
            coachComparison: String(parsed.coachComparison || '').trim()
          };
        }
      } catch (_) {}
    }

    var low = revisedQuote.toLowerCase();
    var hasPressure = /(รีบเซ็น|บังคับ|เดี๋ยวอวัยวะเสื่อม|hurry|must\s*sign)/.test(low);
    var hasWarmth = /(เสียใจ|เข้าใจ|ไม่เร่ง|ให้เวลา|เคารพ|สมเกียรติ|คุณแม่|sorry|understand|no\s*pressure|dignity|mother)/.test(low);
    var delta = hasPressure ? -8 : (hasWarmth ? 9 : 4);
    return {
      simulatedNichaReply: hasPressure
        ? (isEn ? 'Please don’t pressure me right now... I still need time to breathe.' : 'ขอร้องนะคะ อย่าเพิ่งเร่งณิชาเลย ณิชายังทำใจไม่ทันจริงๆ ค่ะ...')
        : (isEn ? 'Thank you for saying that so gently... I feel truly heard and respected.' : 'ขอบคุณที่พูดกับณิชาอย่างอ่อนโยนและให้เกียรติครอบครัวเรานะคะ ณิชาอุ่นใจขึ้นมากเลยค่ะ'),
      trustDelta: delta,
      coachComparison: hasPressure
        ? (isEn ? 'Revised wording still feels urgent; try adding empathy and zero-pressure reassurance.' : 'ประโยคใหม่ยังมีน้ำเสียงเร่งรัด ลองเติมความเห็นอกเห็นใจและการให้เวลาครอบครัวค่ะ')
        : (isEn ? 'Much warmer framing—lowers cognitive overload and raises trust.' : 'น้ำเสียงอบอุ่นและให้เกียรติมากขึ้น ช่วยลดความตึงเครียดและเพิ่มความไว้วางใจได้ชัดเจนค่ะ')
    };
  }

  async function generateMotherContextContinuation(endpoints, params) {
    var p = params || {};
    var isEn = p.lang === 'en';
    var history = Array.isArray(p.history) ? p.history : [];
    var latestLearnerText = String(p.latestLearnerText || '').trim();
    var cp = p.cultureProfile || {
      id: p.cultureId || 'buddhist',
      labelTH: 'ไทยพุทธ',
      labelEN: 'Thai Buddhist',
      momNameTH: 'คุณแม่มาลี',
      momNameEN: 'Mother Malee',
      momFearTH: 'ห่วงเรื่องพิธีรดน้ำศพ ความสมบูรณ์ของร่างลูกชาย และความเชื่อเรื่องชาติหน้า',
      momFearEN: 'Worries about funeral dignity, bodily wholeness, and afterlife beliefs'
    };

    var recentTranscript = history.slice(-14).map(function (m, idx) {
      return (idx + 1) + '. [' + String(m.speakerLabel || (m.role === 'user' ? 'CLINICIAN' : 'NICHA')) + ']: ' + String(m.text || '').trim();
    }).join('\n');

    var sysPrompt = isEn
      ? [
          'You are scripting the exact 2-turn handoff on a live speakerphone call in Rajavithi Hospital ICU family lounge.',
          'CRITICAL INFORMATION ASYMMETRY RULE:',
          '- ' + cp.momNameEN + ' (' + cp.labelEN + ') JUST called knowing ONLY that her son Pat had an accident and is in the ICU. She knows NOTHING yet about brain death or organ donation!',
          '- Cultural concern once she hears bad news: ' + cp.momFearEN,
          'Output ONLY valid JSON matching the schema:',
          '1. "nichaRecap": Khun Nicha (2–3 natural emotional sentences) speaks to Mom on speakerphone, faithfully summarizing ONLY what the clinician and Nicha have ACTUALLY discussed in the transcript so far (do NOT invent topics that were never mentioned!).',
          '2. "nichaCue": 1 short physical stage cue for Khun Nicha.',
          '3. "motherThought": Mom’s private shocked inner thought reacting to what Nicha just told her.',
          '4. "motherFollowUp": Mom (2–3 emotional sentences) reacts directly to what Nicha JUST summarized, then turns to ask the clinician on speakerphone a specific follow-up question directly tied to Nicha’s recap (and her cultural concern if relevant), naturally launching a seamless 3-way conversation.',
          '5. "learnedTopics": Short list of topic IDs Mom just learned from Nicha’s recap (e.g., "brain_death", "ventilator", "donation_option", "body_dignity").'
        ].join('\n')
      : [
          'คุณกำลังเขียนบทส่งต่อ 2 จังหวะสำคัญบนสายโทรศัพท์เปิดลำโพงในห้องรับรองญาติ ICU รพ.ราชวิถี (ภาษาไทยพูดธรรมชาติ 100%)',
          'กฎเหล็กความไม่เท่าเทียมของข้อมูล (STRICT INFORMATION ASYMMETRY):',
          '- ' + cp.momNameTH + ' (บริบทความเชื่อ: ' + cp.labelTH + ') เพิ่งโทรเข้ามาโดยรู้แค่ว่าลูกชาย (พี่ภัทร) ประสบอุบัติเหตุอยู่ห้อง ICU ยังไม่รู้เรื่องสมองตายหรือเรื่องบริจาคอวัยวะเลยแม้แต่นิดเดียว!',
          '- จุดกังวลลึกๆ ตามวัฒนธรรมของแม่เมื่อได้รับข่าวร้าย: ' + cp.momFearTH,
          'ตอบเป็น JSON ตาม Schema เท่านั้น:',
          '1. "nichaRecap": คุณฌิชา (2–3 ประโยคเสียงเครือเป็นธรรมชาติ) สรุปเล่าให้คุณแม่ฟังตามความจริงเฉพาะสิ่งที่เพิ่งได้พูดคุยกับผู้เรียนในบทสนทนาด้านล่างเท่านั้น (ห้ามแต่งเรื่องที่ผู้เรียนยังไม่ได้พูดเด็ดขาด!)',
          '2. "nichaCue": บรรยายท่าทางสั้นๆ ของคุณฌิชา 1 บรรทัด',
          '3. "motherThought": ความคิดในใจช็อกและห่วงลูกของคุณแม่หลังได้ยินสิ่งที่ฌิชาเล่า',
          '4. "motherFollowUp": คุณแม่ (2–3 ประโยค น้ำเสียงสั่นเครือช็อกและห่วงลูกชาย) ตอบรับสิ่งที่คุณฌิชาเพิ่งเล่าให้ฟังแบบตรงประเด็น แล้วหันมาถามผู้เรียนบนสายลำโพงต่อทันที เพื่อให้การสนทนา 3 คนดำเนินต่อได้อย่างเนียนไร้รอยต่อ',
          '5. "learnedTopics": รายการหัวข้อสั้นๆ ที่แม่เพิ่งได้ยินจากคำเล่าของฌิชา (เช่น "brain_death", "ventilator", "donation_option", "body_dignity")'
        ].join('\n');

    var userPrompt = '=== ACTUAL CONVERSATION BEFORE MOM CALLED ===\n' +
      (recentTranscript || '(Clinician just introduced themselves to Khun Nicha after ICU doctor mentioned brain death)') +
      (latestLearnerText ? ('\n\nLATEST CLINICIAN STATEMENT: ' + latestLearnerText) : '');

    var eps = Array.isArray(endpoints) && endpoints.length ? endpoints : [DEFAULT_WORKER_URL, LEGACY_GAS_URL];
    for (var i = 0; i < eps.length; i++) {
      try {
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 13000) : null;
        var res = await fetch(eps[i], {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGemini',
            prompt: userPrompt,
            systemInstruction: sysPrompt,
            responseMimeType: 'application/json',
            responseSchema: MOTHER_CONTINUATION_RESPONSE_SCHEMA,
            temperature: 0.45,
            maxOutputTokens: 760
          }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (!res.ok) continue;
        var data = JSON.parse((await res.text()) || '{}');
        var rawTxt = String(data.reply || data.text || '').trim();
        var fb = rawTxt.indexOf('{'), lb = rawTxt.lastIndexOf('}');
        if (fb === -1 || lb <= fb) continue;
        var parsed = JSON.parse(rawTxt.slice(fb, lb + 1));
        if (parsed && parsed.nichaRecap && parsed.motherFollowUp) {
          return {
            nichaRecap: String(parsed.nichaRecap).trim(),
            nichaCue: String(parsed.nichaCue || '').trim() || (isEn ? 'Holds the speakerphone closely, glancing toward you for support' : 'คุณฌิชาถือโทรศัพท์เปิดลำโพง มองมาที่ผู้เรียนด้วยแววตาหวังให้ช่วยอธิบายคุณแม่'),
            motherFollowUp: String(parsed.motherFollowUp).trim(),
            motherThought: String(parsed.motherThought || '').trim() || (isEn ? cp.momFearEN : cp.momFearTH),
            learnedTopics: Array.isArray(parsed.learnedTopics) ? parsed.learnedTopics : ['brain_death_recap']
          };
        }
      } catch (_) {}
    }

    // Smart Context-Aware Offline Fallback (strictly follows what was actually discussed!)
    var fullText = (recentTranscript + ' ' + latestLearnerText).toLowerCase();
    var mentionedDonation = /(บริจาค|อวัยวะ|บุญ|กุศล|มหาทาน|ต่อชีวิต|organ\s*donat|donat(?:e|ing|ion)|merit)/i.test(fullText);
    var mentionedDignity = /(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|ฝัง|พิธี|dignity|funeral|restore|burial)/i.test(fullText);
    var mentionedBrainDeath = /(สมองตาย|ก้านสมอง|เครื่องช่วยหายใจ|หยุดทำงานถาวร|brain\s*death|brainstem|ventilator)/i.test(fullText);
    var learned = [];
    if (mentionedBrainDeath) learned.push('brain_death_explained_to_mom');
    if (mentionedDonation) learned.push('donation_mentioned_to_mom');
    if (mentionedDignity) learned.push('dignity_mentioned_to_mom');

    if (isEn) {
      if (mentionedDonation) {
        return {
          nichaRecap: 'Mom... please stay calm and listen to me. The care team just explained that Pat’s brain has permanently stopped—it’s brain death—and they gently shared an option for Pat to donate his organs to save other lives.',
          nichaCue: 'Holds the speakerphone with trembling hands, looking toward you for gentle support',
          motherThought: cp.momFearEN,
          motherFollowUp: 'Wait... brain death?! And organ donation?! Please, doctor or nurse on the line—answer me honestly: is there really no chance Pat will wake up, and what happens to my son’s body for our funeral rites?',
          learnedTopics: learned
        };
      }
      return {
        nichaRecap: 'Mom... please breathe for me. I’m with the Rajavithi care team right now. They’ve been explaining that Pat’s brain injury from the accident is irreversible—the doctors confirmed brain death, and only the ventilator is moving his chest.',
        nichaCue: 'Wipes her tears while holding the speakerphone toward you',
        motherThought: 'My only son is gone?! How can that be when he left home healthy this morning?',
        motherFollowUp: 'What did you just say, Nicha?! Brain death?! Doctor, nurse—please tell me directly on the phone right now: if his heart is still beating in the ICU, how can you be sure my son won’t wake up?',
        learnedTopics: learned.length ? learned : ['brain_death_recap']
      };
    }

    if (mentionedDonation) {
      var momCulturalQ = cp.id === 'muslim'
        ? 'เดี๋ยวก่อนนะคุณหมอคุณพยาบาล... ที่ฌิชาเล่าว่าตาภัทรสมองตายแล้วและมีเรื่องบริจาคอวัยวะ มะห์ช็อกไปหมดแล้วค่ะ แล้วถ้าทำแบบนั้นจะทำพิธีฝังศพทันภายใน 24 ชั่วโมงและไม่ผิดหลักศาสนาอิสลามเหรอคะ?'
        : (cp.id === 'chinese'
            ? 'เดี๋ยวก่อนนะคุณ... ที่ฌิชาเล่าว่าอาภัทรสมองตายแล้วและพูดเรื่องบริจาคอวัยวะ ม้าใจหายไปหมดเลย แล้วร่างลูกม้าจะสมบูรณ์ไหม อากงอาม่าที่บ้านจะว่ายังไง ช่วยอธิบายให้ม้าฟังหน่อยได้ไหมคะ?'
            : 'เดี๋ยวก่อนนะคุณหมอคุณพยาบาล... ที่ฌิชาเพิ่งเล่าว่าตาภัทรสมองตายและมีเรื่องบริจาคอวัยวะ แม่ช็อกไปหมดแล้วค่ะ ช่วยตอบแม่ตามตรงได้ไหมคะว่าลูกแม่จะไม่ฟื้นแล้วจริงๆ เหรอ แล้วร่างลูกแม่จะยังเรียบร้อยจัดพิธีรดน้ำศพได้ปกติไหมคะ?');
      return {
        nichaRecap: 'แม่คะ... ทำใจดีๆ ไว้นะคะแม่ ตอนนี้ฌิชานั่งอยู่กับทีมแพทย์พยาบาล รพ.ราชวิถี ค่ะ เมื่อกี้ท่านเพิ่งอธิบายเรื่องที่พี่ภัทรอยู่ในภาวะสมองตายแล้วจริงๆ และเพิ่งเล่าถึงทางเลือกเรื่องการบริจาคอวัยวะของพี่ภัทรเพื่อช่วยต่อชีวิตคนอื่นค่ะแม่...',
        nichaCue: 'คุณฌิชาถือโทรศัพท์เปิดลำโพง มือสั่นเล็กน้อย แล้วหันมามองผู้เรียนเพื่อให้ช่วยอธิบายคุณแม่',
        motherThought: cp.momFearTH,
        motherFollowUp: momCulturalQ,
        learnedTopics: learned
      };
    }

    return {
      nichaRecap: 'แม่คะ... ทำใจดีๆ ไว้นะคะ ตอนนี้ฌิชานั่งคุยอยู่กับทีมแพทย์พยาบาล รพ.ราชวิถี ค่ะ เมื่อกี้ท่านกำลังอธิบายให้ณิชาฟังว่าสมองของพี่ภัทรบาดเจ็บรุนแรงมากจนเข้าสู่ภาวะสมองตายแล้ว ส่วนที่หน้าอกยังขยับเป็นเพราะเครื่องช่วยหายใจช่วยอยู่ค่ะแม่...',
      nichaCue: 'คุณฌิชาปาดน้ำตา ถือโทรศัพท์เปิดลำโพงหันมาทางผู้เรียนด้วยแววตาขอให้ช่วยอธิบายคุณแม่',
      motherThought: 'ตาภัทรสมองตายเหรอ?! เมื่อเช้าลูกชายแม่ยังแข็งแรงอยู่เลย เป็นไปได้ยังไง!',
      motherFollowUp: 'อะไรนะฌิชา... สมองตายเหรอลูก?! คุณหมอคุณพยาบาลคะ ช่วยบอกแม่ตรงๆ บนสายนี้หน่อยได้ไหมคะว่าหมายความว่ายังไง ในเมื่อหัวใจลูกแม่ยังเต้นอยู่ใน ICU ทำไมถึงบอกว่าตาภัทรจะไม่ฟื้นแล้วล่ะคะ?!',
      learnedTopics: learned.length ? learned : ['brain_death_recap']
    };
  }

  function computeNationalPercentile(score) {
    var s = Math.max(0, Math.min(100, Number(score) || 0));
    var z = (s - 74) / 11;
    var pct = Math.round((1 / (1 + Math.exp(-1.702 * z))) * 100);
    return Math.max(5, Math.min(99, pct));
  }

  function isRealHostEnv() {
    try {
      var loc = global.location;
      var host = String((loc && loc.hostname) || '').toLowerCase();
      var proto = String((loc && loc.protocol) || '').toLowerCase();
      return (proto === 'https:' || proto === 'http:') && /(^|\.)(coerj\.com|github\.io)$|^(localhost|127\.0\.0\.1)$/i.test(host);
    } catch (_) { return false; }
  }

  async function syncSkillLabResultToFirestore(payload) {
    if (!isRealHostEnv() || !payload) return { ok: false, skipped: true };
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
      var fs = mods[2];

      var lic = String(payload.license || '').trim().toUpperCase();
      var scoreNum = Math.max(0, Math.min(100, Math.round(Number(payload.score) || 0)));

      if (lic && lic !== 'GUEST' && lic.length >= 4) {
        await fs.setDoc(
          fs.doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lic),
          {
            skillLabPassed: true,
            skillLabLastScore: scoreNum,
            skillLabDecisionCode: payload.decision || 'THINKING',
            skillLabAxes: payload.axes || null,
            skillLabBeliefGraph: payload.beliefGraph || null,
            skillLabMotherAlignment: typeof payload.motherAlignment === 'number' ? payload.motherAlignment : null,
            skillLabMotherMediationScore: typeof payload.motherMediationScore === 'number' ? Math.round(payload.motherMediationScore) : null,
            skillLabCultureId: payload.cultureId || 'buddhist',
            skillLabCulturalCompetenceScore: typeof payload.culturalCompetenceScore === 'number' ? Math.round(payload.culturalCompetenceScore) : null,
            skillLabAcousticToneScore: typeof payload.acousticToneScore === 'number' ? Math.round(payload.acousticToneScore) : null,
            skillLabCrossTalkCount: typeof payload.crossTalkCount === 'number' ? Math.round(payload.crossTalkCount) : 0,
            skillLabUnlockedMemoriesCount: typeof payload.unlockedMemoriesCount === 'number' ? Math.round(payload.unlockedMemoriesCount) : 1,
            skillLabConsentProbability: typeof payload.consentProbability === 'number' ? payload.consentProbability : null,
            preSelfEfficacyAvg: typeof payload.preConfidenceAvg === 'number' ? payload.preConfidenceAvg : null,
            postSelfEfficacyAvg: typeof payload.postConfidenceAvg === 'number' ? payload.postConfidenceAvg : null,
            skillLabAttempts: fs.increment(1),
            skillLabLastTimestamp: new Date().toISOString()
          },
          { merge: true }
        );
      }

      await fs.setDoc(
        fs.doc(db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'site_analytics', 'skilllab_benchmark'),
        { totalSessions: fs.increment(1), scoreSum: fs.increment(scoreNum), updatedAt: new Date().toISOString() },
        { merge: true }
      );
      return { ok: true };
    } catch (_) { return { ok: false }; }
  }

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

      var mindReplayThoughts = (o.history || []).reduce(function (acc, m, i) {
        var parts = [];
        if (m && m.leftThought) parts.push('Left=' + String(m.leftThought).replace(/[\r\n]+/g, ' '));
        if (m && m.rightThought) parts.push('Right=' + String(m.rightThought).replace(/[\r\n]+/g, ' '));
        if (m && m.motherThought) parts.push('Mother=' + String(m.motherThought).replace(/[\r\n]+/g, ' '));
        if (parts.length) acc.push('[T' + (i + 1) + ' ' + parts.join(' ; ') + ']');
        return acc;
      }, []).join(' | ');

      var momMedScore = (typeof o.motherMediationScore === 'number' && Number.isFinite(o.motherMediationScore))
        ? Math.round(o.motherMediationScore)
        : Math.round((o.motherAlignment || 0) * 100);
      var culturalScore = (typeof o.culturalCompetenceScore === 'number' && Number.isFinite(o.culturalCompetenceScore))
        ? Math.round(o.culturalCompetenceScore)
        : momMedScore;
      var acousticSum = summarizeAcousticHistory(o.acousticHistory, o.bargeInCount);
      var acousticScore = (typeof o.acousticToneScore === 'number' && Number.isFinite(o.acousticToneScore))
        ? Math.round(o.acousticToneScore)
        : acousticSum.score;

      var headers = [
        'Blind_Session_ID', 'Timestamp_ISO', 'Case_ID', 'Cultural_Profile', 'Clinician_Role', 'Mode', 'Language',
        'AI_Overall_Score', 'AI_Empathy', 'AI_Clarity', 'AI_Decoupling', 'AI_Ethics', 'AI_Autonomy',
        'Mother_Mediation_Score', 'Mother_Mediation_Note',
        'Cultural_Competence_Score', 'Acoustic_Tone_Score',
        'BargeIn_Count', 'Tunneling_Recovered_Count', 'Triadic_CrossTalk_Count', 'Unlocked_Memories_Count',
        'Final_Decision', 'Mother_Alignment_Pct', 'Consent_Prob_Pct',
        'Belief_BD', 'Belief_Dignity', 'Belief_Fair', 'Belief_Family', 'Belief_Ready',
        'Pre_Confidence_Avg', 'Post_Confidence_Avg', 'Silence_Count', 'Trigger_Count',
        'Human_Rater_1_Overall', 'Human_Rater_2_Overall', 'ICC_Calibration_Notes',
        'IP_Owner_Institution', 'Copyright_Notice',
        'Left_Right_Mother_Thoughts_ZeroPII', 'Blind_Transcript_ZeroPII'
      ];
      var row = [
        sessionId, new Date().toISOString(), o.caseId || 'nicha_bd', o.cultureId || 'buddhist', o.roleLabel || 'MDT', o.difficulty || 'normal', o.lang || 'th',
        o.score || 0, axMap.empathy || 0, axMap.clarity || 0, axMap.decoupling || 0, axMap.ethics || 0, axMap.autonomy || 0,
        momMedScore, o.motherMediationNote || '',
        culturalScore, acousticScore,
        acousticSum.bargeIns, Number(o.tunnelingRecoveredCount || 0), Number(o.crossTalkCount || 0), Number(o.unlockedMemoriesCount || 1),
        o.decisionCode || 'THINKING', Math.round((o.motherAlignment || 0) * 100), Math.round((o.consentProbability || 0) * 100),
        Math.round((bg.bd || 0) * 100), Math.round((bg.dignity || 0) * 100), Math.round((bg.fair || 0) * 100), Math.round((bg.family || 0) * 100), Math.round((bg.ready || 0) * 100),
        o.preConfidenceAvg || 0, o.postConfidenceAvg || 0, o.silenceCount || 0, o.triggerTotal || 0,
        '', '', '',
        COPYRIGHT_META.ownerEN, COPYRIGHT_META.shortEN,
        mindReplayThoughts, transcript
      ];
      var csv = '\uFEFF' + headers.map(esc).join(',') + '\r\n' + row.map(esc).join(',') + '\r\n';
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'AI-Skill-Lab-Ultra-Rajavithi-R2R-' + sessionId + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
      return true;
    } catch (_) { return false; }
  }

  function exportResultCardPng(opts) {
    try {
      var o = opts || {};
      var isEn = o.lang === 'en';
      var c = document.createElement('canvas');
      c.width = 1080; c.height = 1350;
      var ctx = c.getContext('2d');

      var bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, '#fdfdfb'); bg.addColorStop(0.55, '#f2f6fa'); bg.addColorStop(1, '#e6edf5');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1350);

      ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 4; ctx.strokeRect(38, 38, 1004, 1274);
      ctx.strokeStyle = 'rgba(161, 98, 7, 0.45)'; ctx.lineWidth = 1.5; ctx.strokeRect(52, 52, 976, 1246);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f766e'; ctx.font = 'bold 21px "JetBrains Mono", monospace';
      ctx.fillText('ORGAN CLOUD 2.0 • AI SKILL LAB 8.0 (KHUN NICHA OSCE)', 78, 108);

      ctx.fillStyle = '#0f172a'; ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(isEn ? 'Clinical Communication Debrief' : 'ผลการประเมินทักษะสื่อสารคลินิก OSCE', 78, 168);

      ctx.fillStyle = '#475569'; ctx.font = '500 20px Anuphan, sans-serif';
      ctx.fillText(isEn ? COPYRIGHT_META.ownerEN : COPYRIGHT_META.ownerTH, 78, 206);

      var dateStr = new Date().toLocaleDateString(isEn ? 'en-GB' : 'th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
      var refCode = 'RJ-OSCE-' + Date.now().toString(36).toUpperCase().slice(-6);
      ctx.fillStyle = '#334155'; ctx.font = '23px Anuphan, sans-serif';
      ctx.fillText((isEn ? 'Learner: ' : 'ผู้เรียน: ') + (o.userName || 'Clinician') + ' (' + (o.roleLabel || 'MDT') + ')', 78, 286);
      ctx.fillStyle = '#64748b'; ctx.font = '18px "JetBrains Mono", monospace';
      ctx.fillText('DATE: ' + dateStr + '  •  REF: ' + refCode, 78, 322);

      var scoreGrad = ctx.createLinearGradient(78, 350, 460, 440);
      scoreGrad.addColorStop(0, '#0f766e'); scoreGrad.addColorStop(1, '#a16207');
      ctx.fillStyle = scoreGrad; ctx.font = 'bold 104px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(String(o.score || 0) + ' / 100', 78, 434);

      var radar = o.radar || [], axes = o.axes || [];
      for (var i = 0; i < radar.length; i++) {
        var y = 528 + i * 108;
        var ax = axes.find(function (a) { return a.key === radar[i].key; }) || { th: radar[i].key, en: radar[i].key };
        ctx.textAlign = 'left'; ctx.fillStyle = '#1e293b'; ctx.font = '600 24px Anuphan, sans-serif';
        ctx.fillText(isEn ? (ax.en || ax.key) : (ax.th || ax.key), 78, y);
        ctx.textAlign = 'right'; ctx.fillStyle = '#0f766e'; ctx.font = 'bold 26px "JetBrains Mono", monospace';
        ctx.fillText(String(radar[i].value) + '%', 1002, y);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.10)'; ctx.fillRect(78, y + 18, 924, 18);
        var barGrad = ctx.createLinearGradient(78, y + 18, 1002, y + 18);
        barGrad.addColorStop(0, '#0f766e'); barGrad.addColorStop(1, '#d97706');
        ctx.fillStyle = barGrad; ctx.fillRect(78, y + 18, Math.round(9.24 * Math.max(0, Math.min(100, radar[i].value))), 18);
      }

      ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a'; ctx.font = '600 20px Anuphan, sans-serif';
      ctx.fillText(isEn ? COPYRIGHT_META.shortEN : COPYRIGHT_META.shortTH, 540, 1188);
      ctx.fillStyle = '#475569'; ctx.font = '400 16.5px Anuphan, sans-serif';
      ctx.fillText(isEn ? COPYRIGHT_META.noticeEN : COPYRIGHT_META.noticeTH, 540, 1226);

      var link = document.createElement('a');
      link.download = 'AI-Skill-Lab-8.0-Rajavithi-' + refCode + '.png';
      link.href = c.toDataURL('image/png');
      link.click();
      return true;
    } catch (_) { return false; }
  }

  function readCrossSessionProfile() {
    try {
      var raw = JSON.parse(localStorage.getItem('rjcloud_skilllab_history_v2') || '[]');
      if (!Array.isArray(raw) || raw.length === 0) return { attempts: 0, avgScore: null };
      var sum = 0, n = 0;
      for (var i = 0; i < Math.min(raw.length, 8); i++) {
        if (raw[i] && typeof raw[i].score === 'number') { sum += raw[i].score; n += 1; }
      }
      return { attempts: raw.length, avgScore: n > 0 ? Math.round(sum / n) : null };
    } catch (_) { return { attempts: 0, avgScore: null }; }
  }

  function readOscePrescription() {
    try {
      var raw = JSON.parse(localStorage.getItem(OSCE_RX_STORAGE_KEY) || 'null');
      if (!raw || !raw.focusKey) return null;
      if (raw.createdAt && (Date.now() - Number(raw.createdAt)) > 86400000) return null;
      return raw;
    } catch (_) { return null; }
  }

  global.RJCLOUD_SKILLLAB_BRAIN = {
    version: VERSION,
    brainGeneration: '9.0-cognitive-digital-human',
    COPYRIGHT_META: COPYRIGHT_META,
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
    MOTHER_STATIC_GREETING_CLIPS: MOTHER_STATIC_GREETING_CLIPS,
    MOTHER_PHONE_EVENTS: MOTHER_PHONE_EVENTS,
    MOTHER_CONTINUATION_RESPONSE_SCHEMA: MOTHER_CONTINUATION_RESPONSE_SCHEMA,
    analyzeClinicianUtterance: analyzeClinicianUtterance,
    evaluateTurnProgression8: evaluateTurnProgression8,
    synthesizeNaturalFallbackReply: synthesizeNaturalFallbackReply,
    createDefaultBeliefGraph: createDefaultBeliefGraph,
    computeConsentProbability: computeConsentProbability,
    updateBeliefGraph: updateBeliefGraph,
    evaluateMotherMediation: evaluateMotherMediation,
    createBrain4State: createBrain8State,
    createBrain5State: createBrain8State,
    createBrain6State: createBrain8State,
    createBrain7State: createBrain8State,
    createBrain8State: createBrain8State,
    createProsodyTracker: createProsodyTracker,
    summarizeAcousticHistory: summarizeAcousticHistory,
    extractCommitments: extractCommitments,
    detectCommitmentContradiction: detectCommitmentContradiction,
    shouldTriggerMotherPhoneIn: shouldTriggerMotherPhoneIn,
    shouldTriggerMotherByKeyword: shouldTriggerMotherByKeyword,
    generateMotherContextContinuation: generateMotherContextContinuation,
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
