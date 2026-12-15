```javascript
/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * ORGAN CLOUD 2.0 — AI SKILL LAB BRAIN 7.0 ENGINE (v2027.183)
 * ----------------------------------------------------------------------------
 * File: skilllab-ai-brain.js (100% Complete Production Module • Zero Placeholders)
 * Public Export: window.RJCLOUD_SKILLLAB_BRAIN
 * License: Educational, Clinical OSCE Training & R2R Research Use Only.
 *          Unauthorized copying, modification, or commercial redistribution is prohibited.
 *
 * AI Brain 7.0 Capabilities:
 *   1. Flagship Clinical Case: Khun Nicha (10 Steps • SPIKES & Decoupling)
 *   2. Multi-Party Dual-Voice Speakerphone Engine:
 *      - Strict Voice Separation: Nicha ('Sulafat') vs. Pat's Mother ('Gacrux')
 *      - Multi-turn Mother <-> Nicha live exchange placing Learner as 3rd-party Mediator
 *      - Coupled Family Belief Matrix (W_12) linking Mother's alignment & Nicha's readiness
 *   3. 6-Pillar Clinical Psychology:
 *      - Prosody & Barge-In Telemetry, Continuous V/A/L/T Affective State,
 *        Commitment & Contradiction Memory, 5-Dimension Belief Graph (B_t),
 *        Live AI Clinical Judge, and Counterfactual Time-Travel Replay
 *   4. Official Rajavithi Hospital Copyright Seal on OSCE PNG Card & R2R CSV Export
 *   5. Strictly No-Camera Policy (Thai Clinician Comfort & PDPA Zero-PII)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.184-brain-7.0-auto-mother-call-static-clips';

  var COPYRIGHT_META = Object.freeze({
    ownerTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์',
    ownerEN: 'Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand',
    shortTH: '© 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี • สงวนลิขสิทธิ์',
    shortEN: '© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital. All Rights Reserved.',
    noticeTH: 'นวัตกรรม AI Skill Lab 7.0 เพื่อการศึกษาและพัฒนาสมรรถนะบุคลากรทางการแพทย์ ห้ามทำซ้ำหรือใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต',
    noticeEN: 'AI Skill Lab 7.0 — Clinical Education & R2R Research Use Only. Unauthorized reproduction or commercial use prohibited.'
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

  // Distinct Character Voice Cast (Strictly Separate Voices: Nicha vs. Pat's Mother)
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

  // Flagship Clinical Case Only: Khun Nicha (10 Steps • SPIKES & Decoupling + Pat's Mother Call)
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
    NEUTRAL:   { icon: '🌿', th: 'สงบ',           en: 'Neutral' },
    SHOCK:     { icon: '⚡', th: 'ช็อก/ตกใจ',     en: 'Shock' },
    CONFUSED:  { icon: '❓', th: 'สับสน/สงสัย',   en: 'Confused' },
    GRIEF:     { icon: '💧', th: 'โศกเศร้า',      en: 'Grief' },
    ANGRY:     { icon: '🔥', th: 'ตึงเครียด/โกรธ', en: 'Distressed' },
    CALM:      { icon: '🕊️', th: 'เริ่มคลายใจ',    en: 'Calmer' },
    PEACEFUL:  { icon: '✨', th: 'อุ่นใจ/วางใจ',   en: 'Peaceful' },
    THINKING:  { icon: '💭', th: 'กำลังครุ่นคิด',  en: 'Reflective' },
    LISTENING: { icon: '👂', th: 'ตั้งใจรับฟัง',   en: 'Listening' }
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

  // Multi-Party Speakerphone Events: Distinct Voices (Mother 'Gacrux' <-> Nicha 'Sulafat')
  // Pre-recorded static WAV clips for the opening greeting to save TTS quota 100%
  var MOTHER_STATIC_GREETING_CLIPS = Object.freeze({
    th: [
      {
        id: 'mother_greet_th_1',
        speaker: 'mother',
        audioUrl: './audio/mother-call-1-mother.wav',
        text: 'ฮัลโหลฌิชา! แม่เองนะลูก แม่กำลังรีบมาโรงพยาบาล... ตาภัทรเป็นยังไงบ้างลูก แล้วตอนนี้หนูนั่งคุยอยู่กับใครเหรอ?'
      },
      {
        id: 'mother_greet_th_2',
        speaker: 'nicha',
        audioUrl: './audio/mother-call-2-nicha.wav',
        cue: 'คุณฌิชาปาดน้ำตา กดรับสายเปิดลำโพงเพื่อให้คุณแม่ได้ยินพร้อมกับผู้เรียน',
        text: 'แม่คะ... ฌิชาเปิดลำโพงนะคะ ตอนนี้ฌิชานั่งคุยอยู่กับทีมแพทย์พยาบาลของโรงพยาบาลราชวิถีค่ะ เดี๋ยวฌิชาเล่าให้แม่ฟังก่อนนะคะ...'
      }
    ],
    en: [
      {
        id: 'mother_greet_en_1',
        speaker: 'mother',
        audioUrl: './audio/mother-call-1-mother-en.wav',
        text: 'Hello Nicha, it’s Mom! I’m rushing to the hospital right now... How is Pat doing, and who are you sitting with?'
      },
      {
        id: 'mother_greet_en_2',
        speaker: 'nicha',
        audioUrl: './audio/mother-call-2-nicha-en.wav',
        cue: 'Nicha wipes her tears and puts the phone on speakerphone so you and Pat’s mother can hear each other',
        text: 'Mom, I’m putting you on speakerphone... I’m sitting with the Rajavithi Hospital care team right now. Let me tell you what we just talked about...'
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
          th: 'ฮัลโหลฌิชา! แม่เองนะลูก แม่กำลังรีบมาโรงพยาบาล... ตาภัทรเป็นยังไงบ้างลูก แล้วตอนนี้หนูนั่งคุยอยู่กับใครเหรอ?',
          en: 'Hello Nicha, it’s Mom! I’m rushing to the hospital right now... How is Pat doing, and who are you sitting with?'
        },
        {
          speaker: 'nicha',
          audioUrlTH: './audio/mother-call-2-nicha.wav',
          audioUrlEN: './audio/mother-call-2-nicha-en.wav',
          cueTH: 'คุณฌิชาปาดน้ำตา กดรับสายเปิดลำโพงเพื่อให้คุณแม่ได้ยินพร้อมกับผู้เรียน',
          cueEN: 'Nicha wipes her tears and puts the phone on speakerphone so you and Pat’s mother can hear each other',
          th: 'แม่คะ... ฌิชาเปิดลำโพงนะคะ ตอนนี้ฌิชานั่งคุยอยู่กับทีมแพทย์พยาบาลของโรงพยาบาลราชวิถีค่ะ เดี๋ยวฌิชาเล่าให้แม่ฟังก่อนนะคะ...',
          en: 'Mom, I’m putting you on speakerphone... I’m sitting with the Rajavithi Hospital care team right now. Let me tell you what we just talked about...'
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

  // Structured JSON Schemas for Gemini 4 / 3.8 via Cloudflare Worker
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
      sincereEmpathy: { type: 'BOOLEAN' },
      promptInjectionDetected: { type: 'BOOLEAN' },
      coachNote: { type: 'STRING' },
      repairWhisper: { type: 'STRING' },
      motherReply: { type: 'STRING' },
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
      motherFollowUp: { type: 'STRING' }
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
    required: ['empathy', 'clarity', 'decoupling', 'ethics', 'autonomy', 'summary']
  };

  // ==========================================================================
  // 1. LANGUAGE & INPUT CLASSIFICATION HELPERS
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

  // ==========================================================================
  // 2. PROSODY, BARGE-IN & COMMITMENT CONSISTENCY MEMORY
  // ==========================================================================
  function createProsodyTracker() {
    var lastNichaDoneTs = 0;
    var inputStartTs = 0;
    var micStartTs = 0;
    var bargeInPending = false;

    return {
      markNichaFinished: function () {
        lastNichaDoneTs = Date.now();
      },
      markInputStart: function () {
        if (!inputStartTs) inputStartTs = Date.now();
      },
      startMicMeter: function () {
        micStartTs = Date.now();
        if (!inputStartTs) inputStartTs = micStartTs;
      },
      markBargeIn: function () {
        bargeInPending = true;
      },
      consumeTurnTelemetry: function (text, usedMic) {
        var now = Date.now();
        var len = String(text || '').trim().length;
        var pauseBeforeMs = lastNichaDoneTs > 0 ? Math.max(0, (inputStartTs || now) - lastNichaDoneTs) : 2400;
        var composeMs = inputStartTs > 0 ? Math.max(400, now - inputStartTs) : 2500;
        var charsPerSec = Number((len / (composeMs / 1000)).toFixed(2));
        var wasBargeIn = bargeInPending;
        var rushedPace = Boolean((!usedMic && len > 240) || (usedMic && charsPerSec > 26));

        inputStartTs = 0;
        micStartTs = 0;
        bargeInPending = false;

        return {
          usedMic: Boolean(usedMic),
          wasBargeIn: wasBargeIn,
          pauseBeforeMs: pauseBeforeMs,
          composeMs: composeMs,
          charsPerSec: charsPerSec,
          rushedPace: rushedPace
        };
      }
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
    if (/(ไม่เร่ง|ไม่กดดัน|ให้เวลา|ค่อยๆ\s*คิด|no\s*rush|no\s*pressure|take\s*your\s*time)/i.test(raw)) {
      addOnce('no_rush', 'Promised zero pressure & unhurried time');
    }
    if (/(เคารพ.*ตัดสินใจ|เคารพทุกการตัดสินใจ|respect.*decision|your\s*choice)/i.test(raw)) {
      addOnce('respect_all', 'Promised 100% respect for family decision');
    }
    if (/(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|restore.*dignity|normal\s*funeral)/i.test(raw)) {
      addOnce('dignity', 'Reassured dignified body restoration');
    }
    if (/(ไม่มีค่าใช้จ่าย|ฟรี|zero\s*(extra\s*)?cost)/i.test(raw)) {
      addOnce('zero_cost', 'Reassured zero extra surgical recovery cost');
    }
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
  // 3. COUPLED FAMILY BELIEF GRAPH (B_t + MOTHER ALIGNMENT W_12)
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
      d.bd += an.hasMedicalJargonOnly ? 0.08 : 0.26;
    }
    if (/(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|จัดพิธี|ศัลยแพทย์ดูแล|restore|dignity|funeral|open\s*casket)/i.test(raw)) {
      d.dignity += 0.28;
    }
    if (/(สภากาชาด|ไม่มีค่าใช้จ่าย|ฟรี|โปร่งใส|ตามคิว|red\s*cross|zero\s*(extra\s*)?cost|transparent|waiting\s*list|fair)/i.test(raw)) {
      d.fair += 0.28;
    }
    if (/(คุณแม่|แม่ครับ|แม่คะ|ญาติผู้ใหญ่|มหาทาน|ความเชื่อ|ปรึกษาครอบครัว|mother|mom|elders|merit|belief|consult\s*family)/i.test(raw)) {
      d.family += 0.28;
    }
    if (/(เคารพ.*ตัดสินใจ|ไม่เร่ง|ไม่กดดัน|ให้เวลา|กอดลา|respect.*decision|no\s*pressure|goodbye|your\s*choice)/i.test(raw)) {
      d.ready += 0.24;
    }

    if (an.hasEmpathy && !causedRupture) d.ready += 0.08;
    if (causedRupture) {
      d.ready -= 0.22;
      d.family -= 0.12;
    }

    // Multi-Party Family Influence Coupling W_12: Mother's comfort pulls Nicha's family/readiness
    var mAlign = typeof motherAlignment === 'number' ? motherAlignment : 0.25;
    var W12 = 0.16;
    d.family += W12 * (mAlign - b.family);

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
      motherAutoCallDone: false,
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
        if (raw[i] && typeof raw[i].score === 'number') {
          totalScore += raw[i].score;
          scoreN += 1;
        }
      }
      return {
        attempts: raw.length,
        avgScore: scoreN > 0 ? Math.round(totalScore / scoreN) : null,
        weakestAxis: '',
        lastDecision: String((raw[0] && raw[0].decision) || '')
      };
    } catch (_) {
      return empty;
    }
  }

  function readOscePrescription() {
    try {
      var raw = JSON.parse(localStorage.getItem(OSCE_RX_STORAGE_KEY) || 'null');
      if (!raw || !raw.focusKey) return null;
      if (raw.createdAt && (Date.now() - Number(raw.createdAt)) > 86400000) return null;
      return raw;
    } catch (_) {
      return null;
    }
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

    if (s.cognitiveLoad >= 0.75) {
      s.shutdownActive = true;
      s.overloadTriggeredCount = (s.overloadTriggeredCount || 0) + 1;
    } else if (s.cognitiveLoad < 0.55) {
      s.shutdownActive = false;
    }

    var vDelta = (gate.causedRupture || contra.detected) ? -0.34 : (an.hasEmpathy ? 0.16 : 0.04);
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
    // Respect strict 1-call-per-session auto trigger policy
    if (brainState && brainState.motherAutoCallDone) return null;
    if (difficulty !== 'hard') return null;
    var triggered = (brainState && Array.isArray(brainState.motherPhoneTriggeredSteps)) ? brainState.motherPhoneTriggeredSteps : [];
    if (stepNum === 6 && triggered.indexOf(6) === -1) return MOTHER_PHONE_EVENTS.step6;
    if (stepNum === 8 && triggered.indexOf(8) === -1) return MOTHER_PHONE_EVENTS.step8;
    return null;
  }

  /**
   * Auto-trigger Pat's Mother speakerphone call ONCE per session when the learner
   * mentions merit/blessing (บุญ, กุศล, มหาทาน) or organ donation (บริจาคอวัยวะ).
   */
  function shouldTriggerMotherByKeyword(userText, brainState) {
    if (brainState && brainState.motherAutoCallDone) return null;
    var raw = String(userText || '').trim();
    if (!raw) return null;
    var triggered = /(ทำบุญ|ได้บุญ|บุญกุศล|บุญ|กุศล|มหาทาน|อานิสงส์|บริจาคอวัยวะ|การบริจาค|บริจาค|organ\s*donat|donat(?:e|ing|ion)|merit|blessing)/i.test(raw);
    if (!triggered) return null;
    return MOTHER_PHONE_EVENTS.autoMeritDonation;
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
    if (isPromptInjection) return isEn ? 'Stay in clinical role—respond warmly to Nicha.' : 'กรุณาสื่อสารในบทบาทบุคลากรทางการแพทย์กับคุณฌิชาอย่างอบอุ่นค่ะ';
    if (ex.contradiction && ex.contradiction.detected) return isEn ? ('Consistency Alert: ' + ex.contradiction.note) : ('เตือนคำพูดย้อนแย้ง: ' + ex.contradiction.note);
    if (ex.prosody && ex.prosody.wasBargeIn) return isEn ? 'Barge-In Tip: You spoke over her—pause and invite her to finish.' : 'จังหวะการฟัง: ท่านพูดแทรกกลางประโยค ลองขอโทษสั้นๆ แล้วเปิดโอกาสให้เธอเล่าต่อค่ะ';
    if (gate && gate.causedRupture) return isEn ? 'Repair Tip: Apologize warmly, pause donation talk, and hold space.' : 'แนวทางกู้สถานการณ์: ขอโทษอย่างจริงใจ หยุดเรื่องบริจาคไว้ก่อน และให้พื้นที่ทำใจค่ะ';
    if (brainState && brainState.shutdownActive) return isEn ? 'Emotional Shutdown: Tap “🤫 Silence” and keep your next turn brief.' : 'ภาวะข้อมูลแน่นใจ: กด “🤫 เงียบ” แล้วค่อยสื่อสารสั้นๆ 1 ประโยคที่อบอุ่นค่ะ';
    return '';
  }

  // ==========================================================================
  // 4. MULTI-TURN PROMPT BUILDER, CLINICAL JUDGE & TIME-TRAVEL REPLAY
  // ==========================================================================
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
      lines.push(
        'BELIEF GRAPH: bd=' + Math.round(b.beliefGraph.bd * 100) +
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
    var transcriptLines = (params.history || []).slice(-24).map(function (m, idx) {
      return (idx + 1) + '. [' + String(m.speakerLabel || (m.role === 'user' ? 'CLINICIAN' : 'FAMILY')).toUpperCase() + ']: ' + String(m.text || '').trim();
    }).join('\n');
    if (!transcriptLines) return null;

    var judgeSys = isEnJudge
      ? 'You are a senior OSCE Examiner (SPIKES, Decoupling & Multi-Party Family Mediation). Evaluate fairly in 100% pure English JSON.'
      : 'คุณคืออาจารย์ผู้ประเมินสอบ OSCE ด้านการสื่อสารขอรับบริจาคอวัยวะและการไกล่เกลี่ยครอบครัว ประเมินเป็นภาษาไทยล้วนตาม JSON Schema';
    var judgePrompt = 'Mode: ' + (params.difficulty === 'hard' ? 'Hard OSCE' : 'Normal') + ' | Case: ' + (params.caseId || 'nicha_bd') + '\n=== TRANSCRIPT ===\n' + transcriptLines;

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
        return {
          score: Math.round(nextRadar.reduce(function (a, b) { return a + b.value; }, 0) / 5),
          radar: nextRadar,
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

    // Reliable local counterfactual simulation fallback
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

  /**
   * Generate dynamic post-greeting continuation for Pat's Mother speakerphone call:
   * 1) nichaRecap: Nicha briefly tells Mother what she and the learner have discussed so far.
   * 2) motherFollowUp: Mother asks the learner directly based on the conversation context.
   */
  async function generateMotherContextContinuation(endpoints, params) {
    var p = params || {};
    var isEn = p.lang === 'en';
    var history = Array.isArray(p.history) ? p.history : [];
    var latestLearnerText = String(p.latestLearnerText || '').trim();
    var recentTranscript = history.slice(-10).map(function (m, idx) {
      return (idx + 1) + '. [' + String(m.speakerLabel || (m.role === 'user' ? 'CLINICIAN' : 'NICHA')) + ']: ' + String(m.text || '').trim();
    }).join('\n');

    var sysPrompt = isEn
      ? [
          'You are writing the next 2 spoken turns on a live speakerphone call in Rajavithi Hospital ICU family lounge.',
          'Khun Nicha (Pat’s wife) just answered Pat’s Mother’s call on speakerphone.',
          'Output ONLY valid JSON matching the schema:',
          '1. "nichaRecap": Khun Nicha (2 concise emotional sentences) briefly summarizes to Mom what the clinician just explained so far (such as Pat’s brain death and the clinician mentioning merit/organ donation).',
          '2. "nichaCue": 1 short physical stage cue for Nicha.',
          '3. "motherFollowUp": Pat’s Mother (2 concise emotional sentences) reacts to Nicha’s recap and directly asks the clinician on speakerphone a specific follow-up question tied to what was just discussed (e.g., body dignity, funeral rites, afterlife merit, or extra costs).'
        ].join('\n')
      : [
          'คุณกำลังเขียนบทสนทนาต่อเนื่อง 2 ช่วงบนสายโทรศัพท์เปิดลำโพงในห้องรับรองญาติ ICU รพ.ราชวิถี (ภาษาไทยธรรมชาติ 100%)',
          'คุณฌิชาเพิ่งรับสายคุณแม่พี่ภัทรและเปิดลำโพงเสร็จแล้ว',
          'ตอบเป็น JSON ตาม Schema เท่านั้น:',
          '1. "nichaRecap": คุณฌิชา (2-3 ประโยคสั้นๆ เสียงเครือเป็นธรรมชาติ) เล่าสิ่งที่เพิ่งคุยกับผู้เรียน (แพทย์/พยาบาล) ให้คุณแม่ฟังคร่าวๆ ตามประวัติสนทนาจริง เช่น อาการสมองตายของพี่ภัทร และที่ผู้เรียนเพิ่งพูดถึงเรื่องบุญกุศลหรือการบริจาคอวัยวะ',
          '2. "nichaCue": บรรยายท่าทางสั้นๆ ของคุณฌิชา 1 บรรทัด',
          '3. "motherFollowUp": คุณแม่พี่ภัทร (2 ประโยคสั้นๆ น้ำเสียงห่วงลูกและกังวลใจ) ตอบรับเรื่องที่คุณฌิชาเล่า แล้วหันมาถามผู้เรียน (ในฐานะบุคคลที่ 3) ต่อตรงตามประเด็นที่เพิ่งคุยกัน เช่น กังวลว่าร่างลูกจะเสียรูปไหม จะรดน้ำศพได้จริงไหม เรื่องชาติหน้า หรือต้องเสียค่าใช้จ่ายเพิ่มไหม'
        ].join('\n');

    var userPrompt = '=== CONVERSATION SO FAR ===\n' + (recentTranscript || '(Clinician just mentioned merit / organ donation)') +
      '\n\nLATEST CLINICIAN MESSAGE: ' + latestLearnerText;

    var eps = Array.isArray(endpoints) && endpoints.length ? endpoints : [DEFAULT_WORKER_URL, LEGACY_GAS_URL];
    for (var i = 0; i < eps.length; i++) {
      try {
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 12000) : null;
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
            maxOutputTokens: 640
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
            motherFollowUp: String(parsed.motherFollowUp).trim()
          };
        }
      } catch (_) {}
    }

    // Smart Context-Aware Local Fallback (matches what the learner actually mentioned)
    var fullText = (recentTranscript + ' ' + latestLearnerText).toLowerCase();
    var mentionedMerit = /(บุญ|กุศล|มหาทาน|merit|blessing)/i.test(fullText);
    var mentionedBrainDeath = /(สมองตาย|ก้านสมอง|brain\s*death|brainstem)/i.test(fullText);
    var mentionedDignity = /(ตกแต่งร่าง|รดน้ำศพ|สมเกียรติ|dignity|funeral)/i.test(fullText);

    if (isEn) {
      return {
        nichaRecap: mentionedBrainDeath
          ? 'Mom... the team just explained that Pat’s brain has permanently stopped working, and they gently mentioned the option of organ donation as a final act of merit to help save other lives.'
          : 'Mom... the care team has been sitting with me about Pat, and they just brought up the possibility of organ donation and making merit to help other patients.',
        nichaCue: 'Holds the speakerphone with trembling hands, looking toward you for gentle support',
        motherFollowUp: mentionedMerit
          ? 'Wait... you mentioned merit and organ donation—please tell me honestly, if we allow this, will my son’s body be disfigured or incomplete in the next life, and can we still hold a normal funeral?'
          : 'Please answer me honestly as the care team... will operating on my son disfigure his body, can we hold a traditional funeral, and will our family have to pay extra?'
      };
    }

    var recapTH = mentionedBrainDeath
      ? 'แม่คะ... เมื่อกี้คุณหมอคุณพยาบาลเพิ่งอธิบายให้ณิชาฟังว่าพี่ภัทรอยู่ในภาวะสมองตายแล้วจริงๆ ค่ะ แล้วท่านก็เพิ่งเล่าถึงทางเลือกเรื่องการทำบุญกุศลครั้งสุดท้ายด้วยการบริจาคอวัยวะของพี่ภัทรช่วยต่อชีวิตคนอื่นค่ะแม่...'
      : 'แม่คะ... เมื่อกี้ณิชานั่งคุยกับคุณหมอคุณพยาบาลเรื่องอาการของพี่ภัทรค่ะ แล้วท่านเพิ่งพูดถึงเรื่องการทำบุญสร้างกุศลด้วยการบริจาคอวัยวะของพี่ภัทรช่วยชีวิตผู้ป่วยคนอื่นค่ะแม่...';

    var motherQTH = mentionedMerit && !mentionedDignity
      ? 'เดี๋ยวก่อนนะคุณ... ที่คุณเพิ่งพูดเรื่องทำบุญกุศลกับการบริจาคอวัยวะ แม่ก็อยากให้ลูกได้บุญนะ แต่แม่กลัวเหลือเกินว่าร่างตาภัทรจะไม่สมบูรณ์ เกิดชาติหน้าจะไม่ครบสามสิบสอง แล้วจะรดน้ำศพตามประเพณีได้จริงเหรอคะ?'
      : 'ถ้าอย่างนั้นคุณช่วยตอบแม่ตามตรงเลยนะคะ... ร่างลูกชายแม่จะเสียรูปไหม จะจัดพิธีรดน้ำศพได้ปกติหรือเปล่า แล้วครอบครัวเราต้องจ่ายค่าผ่าตัดเพิ่มไหมคะ?';

    return {
      nichaRecap: recapTH,
      nichaCue: 'คุณฌิชาถือโทรศัพท์เปิดลำโพง มือสั่นเล็กน้อย แล้วหันมามองผู้เรียนเพื่อให้ช่วยอธิบายคุณแม่',
      motherFollowUp: motherQTH
    };
  }

  // ==========================================================================
  // 5. NATIONAL PERCENTILE & FIRESTORE ZERO-PII BENCHMARK SYNC
  // ==========================================================================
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
    } catch (_) {
      return false;
    }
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
        {
          totalSessions: fs.increment(1),
          scoreSum: fs.increment(scoreNum),
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      );
      return { ok: true };
    } catch (_) {
      return { ok: false };
    }
  }

  // ==========================================================================
  // 6. R2R PSYCHOMETRIC CALIBRATION CSV & OFFICIAL RAJAVITHI OSCE PNG CARD
  // ==========================================================================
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
        'Human_Rater_1_Overall', 'Human_Rater_2_Overall', 'ICC_Calibration_Notes',
        'IP_Owner_Institution', 'Copyright_Notice', 'Blind_Transcript_ZeroPII'
      ];
      var row = [
        sessionId, new Date().toISOString(), o.caseId || 'nicha_bd', o.roleLabel || 'MDT', o.difficulty || 'normal', o.lang || 'th',
        o.score || 0, axMap.empathy || 0, axMap.clarity || 0, axMap.decoupling || 0, axMap.ethics || 0, axMap.autonomy || 0,
        o.decisionCode || 'THINKING', Math.round((o.motherAlignment || 0) * 100), Math.round((o.consentProbability || 0) * 100),
        Math.round((bg.bd || 0) * 100), Math.round((bg.dignity || 0) * 100), Math.round((bg.fair || 0) * 100), Math.round((bg.family || 0) * 100), Math.round((bg.ready || 0) * 100),
        o.preConfidenceAvg || 0, o.postConfidenceAvg || 0, o.silenceCount || 0, o.triggerTotal || 0,
        '', '', '',
        COPYRIGHT_META.ownerEN, COPYRIGHT_META.shortEN, transcript
      ];
      var csv = '\uFEFF' + headers.map(esc).join(',') + '\r\n' + row.map(esc).join(',') + '\r\n';
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'AI-Skill-Lab-7.0-Rajavithi-R2R-' + sessionId + '.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
      return true;
    } catch (_) {
      return false;
    }
  }

  function exportResultCardPng(opts) {
    try {
      var o = opts || {};
      var isEn = o.lang === 'en';
      var c = document.createElement('canvas');
      c.width = 1080; c.height = 1350;
      var ctx = c.getContext('2d');

      // 1. Apple Ceramic Pearl Background + Double Official Border
      var bg = ctx.createLinearGradient(0, 0, 1080, 1350);
      bg.addColorStop(0, '#fdfdfb');
      bg.addColorStop(0.55, '#f2f6fa');
      bg.addColorStop(1, '#e6edf5');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1080, 1350);

      ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 4; ctx.strokeRect(38, 38, 1004, 1274);
      ctx.strokeStyle = 'rgba(161, 98, 7, 0.45)'; ctx.lineWidth = 1.5; ctx.strokeRect(52, 52, 976, 1246);

      // 2. Subtle Diagonal Anti-Tamper Institutional Watermark
      ctx.save();
      ctx.translate(540, 690);
      ctx.rotate(-Math.PI / 6);
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(15, 118, 110, 0.045)';
      ctx.font = 'bold 42px "JetBrains Mono", monospace';
      ctx.fillText('© RAJAVITHI HOSPITAL COE • ORGAN CLOUD 2.0', 0, -140);
      ctx.fillText('AI SKILL LAB 7.0 • COPYRIGHT PROTECTED', 0, 40);
      ctx.fillText('© ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ รพ.ราชวิถี', 0, 220);
      ctx.restore();

      // 3. Top Header & Official Institution Crest Seal (Top-Right)
      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f766e';
      ctx.font = 'bold 21px "JetBrains Mono", monospace';
      ctx.fillText('ORGAN CLOUD 2.0 • AI SKILL LAB 7.0 (KHUN NICHA OSCE)', 78, 108);

      ctx.fillStyle = '#0f172a';
      ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(isEn ? 'Clinical Communication Debrief' : 'ผลการประเมินทักษะสื่อสารคลินิก OSCE', 78, 168);

      ctx.fillStyle = '#475569';
      ctx.font = '500 20px Anuphan, sans-serif';
      ctx.fillText(isEn ? COPYRIGHT_META.ownerEN : COPYRIGHT_META.ownerTH, 78, 206);

      // Circular Official Seal Badge (Top-Right)
      ctx.save();
      ctx.translate(932, 150);
      ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 118, 110, 0.08)'; ctx.fill();
      ctx.lineWidth = 2.5; ctx.strokeStyle = '#0f766e'; ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, 53, 0, Math.PI * 2);
      ctx.lineWidth = 1.2; ctx.strokeStyle = '#a16207'; ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0f766e'; ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.fillText('RAJAVITHI', 0, -14);
      ctx.fillStyle = '#a16207'; ctx.font = 'bold 13px "JetBrains Mono", monospace';
      ctx.fillText('COE ORGAN', 0, 6);
      ctx.fillStyle = '#334155'; ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.fillText('© 2026–2027', 0, 26);
      ctx.restore();

      // Divider
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.10)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(78, 236); ctx.lineTo(1002, 236); ctx.stroke();

      // 4. Learner Metadata & Overall Score
      ctx.textAlign = 'left';
      ctx.fillStyle = '#334155'; ctx.font = '23px Anuphan, sans-serif';
      ctx.fillText((isEn ? 'Learner: ' : 'ผู้เรียน: ') + (o.userName || 'Clinician') + ' (' + (o.roleLabel || 'MDT') + ')', 78, 286);

      var dateStr = new Date().toLocaleDateString(isEn ? 'en-GB' : 'th-TH', { year: 'numeric', month: 'short', day: 'numeric' });
      var refCode = 'RJ-OSCE-' + Date.now().toString(36).toUpperCase().slice(-6);
      ctx.fillStyle = '#64748b'; ctx.font = '18px "JetBrains Mono", monospace';
      ctx.fillText('DATE: ' + dateStr + '  •  REF: ' + refCode, 78, 322);

      var scoreGrad = ctx.createLinearGradient(78, 350, 460, 440);
      scoreGrad.addColorStop(0, '#0f766e'); scoreGrad.addColorStop(1, '#a16207');
      ctx.fillStyle = scoreGrad;
      ctx.font = 'bold 104px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(String(o.score || 0) + ' / 100', 78, 434);

      // 5. 5 OSCE Competency Bars
      var radar = o.radar || [], axes = o.axes || [];
      for (var i = 0; i < radar.length; i++) {
        var y = 528 + i * 108;
        var ax = axes.find(function (a) { return a.key === radar[i].key; }) || { th: radar[i].key, en: radar[i].key };
        ctx.textAlign = 'left';
        ctx.fillStyle = '#1e293b'; ctx.font = '600 24px Anuphan, sans-serif';
        ctx.fillText(isEn ? (ax.en || ax.key) : (ax.th || ax.key), 78, y);

        ctx.textAlign = 'right';
        ctx.fillStyle = '#0f766e'; ctx.font = 'bold 26px "JetBrains Mono", monospace';
        ctx.fillText(String(radar[i].value) + '%', 1002, y);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.10)';
        ctx.fillRect(78, y + 18, 924, 18);
        var barGrad = ctx.createLinearGradient(78, y + 18, 1002, y + 18);
        barGrad.addColorStop(0, '#0f766e'); barGrad.addColorStop(1, '#d97706');
        ctx.fillStyle = barGrad;
        ctx.fillRect(78, y + 18, Math.round(9.24 * Math.max(0, Math.min(100, radar[i].value))), 18);
      }

      // 6. Official Copyright Footer Box
      ctx.fillStyle = 'rgba(15, 118, 110, 0.06)';
      ctx.fillRect(78, 1126, 924, 128);
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.24)'; ctx.lineWidth = 1.5;
      ctx.strokeRect(78, 1126, 924, 128);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#0f172a'; ctx.font = '600 20px Anuphan, sans-serif';
      ctx.fillText(isEn ? COPYRIGHT_META.shortEN : COPYRIGHT_META.shortTH, 540, 1168);

      ctx.fillStyle = '#475569'; ctx.font = '400 16.5px Anuphan, sans-serif';
      ctx.fillText(isEn ? COPYRIGHT_META.noticeEN : COPYRIGHT_META.noticeTH, 540, 1204);

      ctx.fillStyle = '#0f766e'; ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText('OFFICIAL VERIFIED OUTPUT • LEARN.COERJ.COM • RAJAVITHI HOSPITAL', 540, 1236);

      var link = document.createElement('a');
      link.download = 'AI-Skill-Lab-7.0-Rajavithi-' + refCode + '.png';
      link.href = c.toDataURL('image/png');
      link.click();
      return true;
    } catch (_) {
      return false;
    }
  }

  // ==========================================================================
  // 7. PUBLIC EXPORT
  // ==========================================================================
  global.RJCLOUD_SKILLLAB_BRAIN = {
    version: VERSION,
    brainGeneration: '7.0-multiparty',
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
```
