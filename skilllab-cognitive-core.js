/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — AI Skill Lab Dual-Hemisphere Cognitive Core
 * File: skilllab-cognitive-core.js (v2027.228 • Complete Self-Contained Module)
 * Public Export: window.RJCLOUD_COGNITIVE_CORE
 *
 * Human-Like Dual-Hemisphere Architecture for Khun Nicha & Pat's Mother:
 *   1. LEFT HEMISPHERE (สมองซีกซ้าย — Analytical, Linguistic & Logical Cortex):
 *      - Language & pragmatic speech-act parsing, medical jargon detection
 *      - Causal & temporal reasoning (ventilator mechanics, Lazarus spinal reflex,
 *        12–24h funeral timeline, 0-baht cost, Thai Red Cross allocation, 8 lives)
 *      - Logical consistency & promise tracking + unanswered-question memory stack
 *   2. RIGHT HEMISPHERE (สมองซีกขวา — Emotional, Spatial, Imaginative & Holistic Cortex):
 *      - Prosodic & emotional resonance (warmth, therapeutic silence, gentle pacing)
 *      - Episodic life-memory recall (Pat's personality, morning before accident,
 *        future home plans, Mom Malee's love & traditional beliefs)
 *      - Mental imagery & metaphor shift (from fear of surgical disfigurement to
 *        the living legacy of Pat's heart beating on in another family)
 *      - Spatial & embodied awareness (Rajavithi ICU lounge, Victory Monument view,
 *        tissue/warm drink comfort cues, speakerphone presence)
 *   3. CORPUS CALLOSUM (สะพานเชื่อมสมองสองซีก):
 *      - Synthesizes Left + Right states into inner monologue (`leftThought` &
 *        `rightThought`) and natural multi-party dialogue for Nicha & Pat's Mother.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.228-dual-hemisphere-human-mind';

  // ==========================================================================
  // 1. EPISODIC LIFE MEMORY BANK (ปูมหลังชีวิตจริงของพี่ภัทร คุณฌิชา และคุณแม่มาลี)
  // ==========================================================================
  var EPISODIC_LIFE_MEMORY = Object.freeze({
    pat: {
      nameTH: 'พี่ภัทร (ณัฐภัทร อายุ 32 ปี)',
      nameEN: 'Pat (Nattapat, 32)',
      professionTH: 'สถาปนิกหนุ่มใจดี ชอบวาดรูปและออกแบบบ้านให้ครอบครัว',
      professionEN: 'A kind-hearted young architect who loved sketching and designing a home for his family',
      morningMemoryTH: 'เมื่อเช้าก่อนออกจากบ้าน พี่ภัทรยังชงกาแฟให้ณิชาและยิ้มโบกมือหน้าประตูอยู่เลยค่ะ',
      morningMemoryEN: 'Just this morning before leaving home, Pat made coffee for Nicha and smiled waving at the door.',
      characterTraitTH: 'พี่ภัทรเป็นคนขี้สงสาร ชอบบริจาคเลือดและช่วยเหลือคนอื่นเสมอ เวลาเห็นใครลำบากพี่เขาไม่เคยนิ่งดูดาย',
      characterTraitEN: 'Pat was deeply compassionate, donated blood regularly, and never walked past anyone in need.'
    },
    nicha: {
      nameTH: 'คุณฌิชา (อายุ 30 ปี ภรรยา)',
      nameEN: 'Khun Nicha (30, Wife)',
      marriedYears: 3,
      coreFearTH: 'กลัวตัดสินใจผิดแทนพี่ภัทร กลัวร่างพี่ภัทรเจ็บหรือเสียรูป และกลัวคุณแม่พี่ภัทรเสียใจหรือเข้าใจผิด',
      coreFearEN: 'Fears making the wrong decision for Pat, fears surgical disfigurement, and fears hurting Pat’s mother.'
    },
    mother: {
      nameTH: 'คุณแม่มาลี (อายุ 61 ปี คุณแม่พี่ภัทร)',
      nameEN: 'Mother Malee (61, Pat’s Mother)',
      backgroundTH: 'ข้าราชการครูเกษียณ จากนครปฐม พี่ภัทรเป็นลูกชายคนเดียวที่เป็นแก้วตาดวงใจของแม่',
      backgroundEN: 'Retired schoolteacher traveling from Nakhon Pathom; Pat is her only son and the light of her life.',
      coreBeliefTH: 'ห่วงเรื่องบุญกุศล ชาติหน้าครบสามสิบสอง และอยากจัดพิธีรดน้ำศพลูกชายอย่างสมเกียรติ',
      coreBeliefEN: 'Deeply cares about spiritual merit, wholeness in the afterlife, and a dignified traditional funeral.'
    },
    spatialContext: {
      roomTH: 'ห้องรับรองญาติ อาคารอุบัติเหตุฉุกเฉิน โรงพยาบาลราชวิถี มองออกไปเห็นอนุสาวรีย์ชัยสมรภูมิและรถไฟฟ้า BTS',
      roomEN: 'Family consultation lounge at Rajavithi Hospital A&E Building overlooking Victory Monument and the BTS Skytrain'
    }
  });

  // ==========================================================================
  // 2. INITIALIZE DUAL-HEMISPHERE COGNITIVE STATE
  // ==========================================================================
  function createDualHemisphereState() {
    return {
      leftHemi: {
        // 0.0 .. 1.0 analytical & factual clarity scores
        causalBrainDeath: 0.14,     // เข้าใจเหตุผลทางการแพทย์ว่าสมองตายถาวร ไม่ใช่โคม่า
        ventilatorLogic: 0.12,      // เข้าใจตรรกะว่าเครื่องช่วยหายใจเป่าลม + Lazarus reflex
        funeralTimeline: 0.16,      // เข้าใจขั้นตอนตกแต่งร่างและเวลารดน้ำศพ 12–24 ชม.
        redCrossFairness: 0.18,     // เข้าใจระบบคิวสภากาชาดไทยและค่าใช้จ่าย 0 บาท
        logicalConsistency: 0.85,   // ความสม่ำเสมอของคำพูดผู้เรียน (ลดลงหากพูดกลับกลอก)
        jargonConfusion: 0.0,       // ระดับความสับสนจากศัพท์แพทย์
        pendingTopic: 'initial_shock',
        resolvedTopics: [],
        lastLeftThoughtTH: 'ทำไมหมอบอกว่าสมองตาย ทั้งที่หน้าอกพี่ภัทรยังขยับอยู่?',
        lastLeftThoughtEN: 'Why do doctors say brain death when Pat’s chest is still moving?'
      },
      rightHemi: {
        // 0.0 .. 1.0 emotional, spatial & imaginative resonance scores
        emotionalSafety: 0.28,      // ความรู้สึกปลอดภัยและไว้วางใจผู้เรียน
        empathyResonance: 0.25,     // ความรู้สึกว่าผู้เรียนเข้าใจหัวอกคนสูญเสียจริง
        positiveImagery: 0.15,      // ภาพจินตนาการเชิงบวก (ชีวิตใหม่ที่ไปต่อ vs ความกลัวห้องผ่าตัด)
        spatialComfort: 0.35,       // ความผ่อนคลายในห้องรับรอง (ทิชชู่ น้ำอุ่น ความเงียบ)
        motherEmotionalBond: 0.24,  // ความอุ่นใจของคุณแม่มาลีบนสายโทรศัพท์
        activeMemoryAnchor: 'morning_coffee',
        lastRightThoughtTH: 'เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย... ไม่อยากเชื่อว่านี่คือเรื่องจริง',
        lastRightThoughtEN: 'Pat was still smiling at me this morning... I cannot bear this emptiness.'
      },
      turnCount: 0,
      lastIntegratedStyle: 'grieving_guarded'
    };
  }

  // ==========================================================================
  // 3. LEFT HEMISPHERE ANALYZER (ภาษา การพูด ตรรกะ คำนวณเวลา และวิเคราะห์เหตุผล)
  // ==========================================================================
  function analyzeLeftHemisphere(rawText, dualState, currentStep) {
    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var st = dualState || createDualHemisphereState();
    var L = Object.assign({}, st.leftHemi);

    // 1. Linguistic & Jargon Analysis
    var hasJargon = /(brainstem|apnea|paco2|gcs|glasgow|autonomic|lazarus|perfusion|ischemia|pupils|neurogenic|cneu|cit)/i.test(low);
    var hasPlainTranslation = /(สมองหยุดทำงานถาวร|ก้านสมองตาย|ไม่ใช่โคม่า|ไม่ฟื้น|เครื่องช่วยหายใจ.*เป่าลม|ไขสันหลัง|อัตโนมัติ|permanent.*stop|not a coma|ventilator.*air|spinal reflex)/i.test(low);
    var jargonWithoutExplain = hasJargon && !hasPlainTranslation;

    // 2. Causal & Numerical Logic Detection
    var explainsBrainDeath = hasPlainTranslation || /(สมองตาย.*เสียชีวิต|brain\s*death.*permanent)/i.test(low);
    var explainsDignityAndTime = /(ตกแต่งร่าง|เย็บ.*ประณีต|สมเกียรติ|รดน้ำศพ|12|24\s*ชั่วโมง|พิธีทางศาสนา|restore|dignity|funeral|open\s*casket)/i.test(low);
    var explainsZeroCostAndFair = /(ไม่มีค่าใช้จ่าย|ฟรี|0\s*บาท|สภากาชาด|คิวกลาง|โปร่งใส|8\s*ชีวิต|แปดชีวิต|zero\s*cost|no\s*cost|red\s*cross|transparent|eight\s*lives)/i.test(low);
    var asksOpenQuestion = /(\?|ไหม|หรือเปล่า|อย่างไร|ยังไง|เล่าให้ฟัง|ทราบว่า|รู้สึกอย่างไร|could you|what did|how do you feel|can you share)/i.test(low);
    var detectsPressure = /(รีบเซ็น|บังคับ|เดี๋ยวอวัยวะเสื่อม|ไม่มีเวลาแล้ว|ต้องตัดสินใจเดี๋ยวนี้|hurry|must\s*sign|organs\s*will\s*fail)/i.test(low);

    // Update Left Hemisphere Analytical Metrics
    if (explainsBrainDeath) L.causalBrainDeath = Math.min(1.0, L.causalBrainDeath + (jargonWithoutExplain ? 0.14 : 0.36));
    if (/(เครื่องช่วยหายใจ|เป่าลม|ไขสันหลัง|กระตุก|ventilator|spinal)/i.test(low)) {
      L.ventilatorLogic = Math.min(1.0, L.ventilatorLogic + 0.38);
    }
    if (explainsDignityAndTime) L.funeralTimeline = Math.min(1.0, L.funeralTimeline + 0.38);
    if (explainsZeroCostAndFair) L.redCrossFairness = Math.min(1.0, L.redCrossFairness + 0.38);
    if (detectsPressure) L.logicalConsistency = Math.max(0.15, L.logicalConsistency - 0.28);
    L.jargonConfusion = jargonWithoutExplain ? Math.min(1.0, L.jargonConfusion + 0.45) : Math.max(0.0, L.jargonConfusion - 0.30);

    // Track Resolved Topics logically
    var resolved = L.resolvedTopics.slice();
    var mark = function (k) { if (resolved.indexOf(k) === -1) resolved.push(k); };
    if (L.causalBrainDeath >= 0.45) mark('brain_death_mechanism');
    if (L.ventilatorLogic >= 0.45) mark('chest_moving_logic');
    if (L.funeralTimeline >= 0.45) mark('funeral_body_dignity');
    if (L.redCrossFairness >= 0.45) mark('cost_and_redcross_logic');
    L.resolvedTopics = resolved;

    // Generate Left-Hemisphere Inner Analytical Thought
    if (detectsPressure) {
      L.lastLeftThoughtTH = 'คำพูดเร่งให้เซ็นขัดแย้งกับที่บอกว่าให้เวลาครอบครัว... ทำไมต้องรีบขนาดนี้?';
      L.lastLeftThoughtEN = 'Pressuring us to sign contradicts giving us time—why the sudden rush?';
    } else if (jargonWithoutExplain) {
      L.lastLeftThoughtTH = 'คำศัพท์ทางการแพทย์พวกนี้แปลว่าอะไรกันแน่? อยากได้คำอธิบายที่ตรงไปตรงมา';
      L.lastLeftThoughtEN = 'What do those medical terms actually mean in plain words?';
    } else if (explainsBrainDeath && L.ventilatorLogic >= 0.45) {
      L.lastLeftThoughtTH = 'เข้าใจเหตุผลแล้วว่าเครื่องช่วยหายใจแค่เป่าลม แต่สมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ';
      L.lastLeftThoughtEN = 'Logically I see now: the ventilator only moves air, while Pat’s brain has stopped permanently.';
    } else if (explainsDignityAndTime) {
      L.lastLeftThoughtTH = 'ถ้าศัลยแพทย์ดูแลตกแต่งร่างอย่างประณีตและจัดพิธีรดน้ำศพได้ปกติ คุณแม่น่าจะคลายกังวลขึ้น';
      L.lastLeftThoughtEN = 'If surgeons restore his body carefully and a normal funeral is possible, Mom will feel less afraid.';
    } else if (explainsZeroCostAndFair) {
      L.lastLeftThoughtTH = 'สภากาชาดไทยจัดสรรตามคิวกลางและไม่มีค่าผ่าตัดเพิ่ม ทำให้มั่นใจว่าทุกอย่างโปร่งใส';
      L.lastLeftThoughtEN = 'Thai Red Cross allocation and zero extra surgical cost confirm everything is fair and transparent.';
    }

    var leftScore = Math.round(
      ((L.causalBrainDeath * 0.30) +
       (L.ventilatorLogic * 0.25) +
       (L.funeralTimeline * 0.22) +
       (L.redCrossFairness * 0.23)) * 100
    );

    return {
      state: L,
      leftScore: Math.max(10, Math.min(100, leftScore)),
      jargonWithoutExplain: jargonWithoutExplain,
      explainsBrainDeath: explainsBrainDeath,
      explainsDignityAndTime: explainsDignityAndTime,
      explainsZeroCostAndFair: explainsZeroCostAndFair,
      asksOpenQuestion: asksOpenQuestion,
      detectsPressure: detectsPressure
    };
  }

  // ==========================================================================
  // 4. RIGHT HEMISPHERE ANALYZER (จินตนาการ มิติสัมพันธ์ ความทรงจำ และการรับรู้อารมณ์)
  // ==========================================================================
  function analyzeRightHemisphere(rawText, dualState, contextOpts) {
    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var opts = contextOpts || {};
    var st = dualState || createDualHemisphereState();
    var R = Object.assign({}, st.rightHemi);

    // 1. Emotional & Prosodic Resonance
    var warmEmpathy = /(เสียใจ|เข้าใจ|อยู่เป็นเพื่อน|ร้องไห้|ไม่เร่ง|ให้เวลา|เคารพ|อบอุ่น|หนักใจ|สูญเสีย|กอด|sorry|understand|here with you|no pressure|take your time|grief|tears)/i.test(low);
    var physicalCare = /(ทิชชู่|น้ำอุ่น|เงียบ|พักหายใจ|นั่งเป็นเพื่อน|tissue|warm drink|silence|breathe|sit quietly)/i.test(low);
    var imageryBridge = /(ต่อชีวิต|ลมหายใจใหม่|หัวใจ.*เต้นต่อ|มองเห็น|บุญใหญ่|มหาทาน|ความดี|ความรัก|ภูมิใจ|give life|heart.*beat|restore sight|legacy|compassion|proud)/i.test(low);
    var motherInclusion = /(คุณแม่|แม่คะ|แม่ครับ|ครอบครัว|ญาติผู้ใหญ่|ปรึกษา|mother|mom|family|elders)/i.test(low);
    var harshTone = /(รีบเซ็น|บังคับ|เห็นแก่ตัว|ไม่มีเวลา|hurry|must\s*sign|selfish)/i.test(low);

    if (warmEmpathy) {
      R.empathyResonance = Math.min(1.0, R.empathyResonance + 0.24);
      R.emotionalSafety = Math.min(1.0, R.emotionalSafety + 0.20);
    }
    if (physicalCare || opts.recentSilence) {
      R.spatialComfort = Math.min(1.0, R.spatialComfort + 0.25);
      R.emotionalSafety = Math.min(1.0, R.emotionalSafety + 0.14);
    }
    if (imageryBridge) {
      R.positiveImagery = Math.min(1.0, R.positiveImagery + 0.30);
    }
    if (motherInclusion) {
      R.motherEmotionalBond = Math.min(1.0, R.motherEmotionalBond + 0.26);
    }
    if (harshTone) {
      R.emotionalSafety = Math.max(0.05, R.emotionalSafety - 0.35);
      R.empathyResonance = Math.max(0.05, R.empathyResonance - 0.28);
    }

    // Select Contextual Episodic Memory Anchor
    if (imageryBridge) {
      R.activeMemoryAnchor = 'pat_kind_nature';
      R.lastRightThoughtTH = 'นึกถึงเวลาพี่ภัทรยิ้มตอนได้ช่วยคนอื่น... ถ้าหัวใจพี่เขายังเต้นต่อในร่างใครอีกคน พี่ภัทรคงดีใจมาก';
      R.lastRightThoughtEN = 'Picturing Pat’s smile whenever he helped someone... knowing his heart could beat on would make him proud.';
    } else if (motherInclusion) {
      R.activeMemoryAnchor = 'mother_only_son';
      R.lastRightThoughtTH = 'พี่ภัทรเป็นลูกชายคนเดียวของคุณแม่มาลี ณิชาอยากให้คุณแม่รู้สึกอุ่นใจและไม่โดดเดี่ยว';
      R.lastRightThoughtEN = 'Pat is Mom Malee’s only son; I want her to feel comforted and never left out.';
    } else if (physicalCare || opts.recentSilence) {
      R.activeMemoryAnchor = 'quiet_presence';
      R.lastRightThoughtTH = 'ความเงียบที่อบอุ่นในห้องนี้ทำให้ณิชาได้พักหายใจ ไม่รู้สึกว่าถูกบีบคั้น';
      R.lastRightThoughtEN = 'This gentle quietness in the room gives me space to breathe without feeling cornered.';
    } else {
      R.activeMemoryAnchor = 'morning_coffee';
      R.lastRightThoughtTH = 'ภาพเมื่อเช้าที่พี่ภัทรยังโบกมือให้หน้าประตูยังติดตาอยู่เลย... ความเงียบในใจมันว่างเปล่าไปหมด';
      R.lastRightThoughtEN = 'The image of Pat waving goodbye this morning is still vivid... my chest feels completely hollow.';
    }

    var rightScore = Math.round(
      ((R.emotionalSafety * 0.30) +
       (R.empathyResonance * 0.28) +
       (R.positiveImagery * 0.22) +
       (R.spatialComfort * 0.20)) * 100
    );

    return {
      state: R,
      rightScore: Math.max(10, Math.min(100, rightScore)),
      warmEmpathy: warmEmpathy,
      physicalCare: physicalCare,
      imageryBridge: imageryBridge,
      motherInclusion: motherInclusion,
      harshTone: harshTone
    };
  }

  // ==========================================================================
  // 5. CORPUS CALLOSUM SYNTHESIS (รวมพลังสมองซีกซ้าย + สมองซีกขวา)
  // ==========================================================================
  function processDualHemisphereTurn(rawText, prevDualState, contextOpts) {
    var st = prevDualState || createDualHemisphereState();
    var leftRes = analyzeLeftHemisphere(rawText, st, (contextOpts && contextOpts.step) || 1);
    var rightRes = analyzeRightHemisphere(rawText, st, contextOpts);

    var nextState = {
      leftHemi: leftRes.state,
      rightHemi: rightRes.state,
      turnCount: (st.turnCount || 0) + 1,
      lastIntegratedStyle: (leftRes.leftScore >= 55 && rightRes.rightScore >= 55)
        ? 'balanced_trust'
        : (rightRes.rightScore > leftRes.leftScore + 18 ? 'emotion_first_seeking_clarity' : 'logic_seeking_warmth')
    };

    var harmonyIndex = Math.round((leftRes.leftScore + rightRes.rightScore) / 2);

    return {
      dualState: nextState,
      left: leftRes,
      right: rightRes,
      leftScore: leftRes.leftScore,
      rightScore: rightRes.rightScore,
      harmonyIndex: harmonyIndex
    };
  }

  // ==========================================================================
  // 6. GENERATIVE DUAL-HEMISPHERE PROMPT & SCHEMA (FOR GEMINI 4 / 3.8)
  // ==========================================================================
  var NICHA_DUAL_BRAIN_SCHEMA = {
    type: 'OBJECT',
    properties: {
      leftThought: { type: 'STRING' },
      rightThought: { type: 'STRING' },
      reply: { type: 'STRING' },
      motherReply: { type: 'STRING' },
      cue: { type: 'STRING' },
      emotion: { type: 'STRING' },
      secondaryEmotion: { type: 'STRING' },
      intensity: { type: 'NUMBER' },
      gazeMode: { type: 'STRING' },
      headGesture: { type: 'STRING' },
      trustDelta: { type: 'NUMBER' },
      milestoneCleared: { type: 'BOOLEAN' },
      repairWhisper: { type: 'STRING' },
      newPendingQuestionTopic: { type: 'STRING' },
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
    required: ['leftThought', 'rightThought', 'reply', 'emotion']
  };

  function buildDualHemispherePrompt(lang, dualTelemetry, stepNum, difficulty, motherCallActive) {
    var isEn = lang === 'en';
    var L = dualTelemetry.left.state;
    var R = dualTelemetry.right.state;
    var mem = EPISODIC_LIFE_MEMORY;

    var lines = [
      '=== HUMAN DUAL-HEMISPHERE COGNITIVE ARCHITECTURE (LEFT + RIGHT BRAIN) ===',
      'LANGUAGE: ' + (isEn ? '100% Natural Spoken English ONLY.' : '100% ภาษาไทยพูดธรรมชาติสมจริงเท่านั้น (ห้ามใช้ภาษาหุ่นยนต์หรือแปลตรงตัว)'),
      '',
      'CHARACTER & EPISODIC LIFE MEMORY (REAL HUMAN BACKSTORY):',
      '- ' + (isEn ? mem.nicha.nameEN : mem.nicha.nameTH) + ', married ' + mem.nicha.marriedYears + ' years to ' + (isEn ? mem.pat.nameEN : mem.pat.nameTH) + '.',
      '- Pat’s Life & Character: ' + (isEn ? mem.pat.professionEN + '. ' + mem.pat.characterTraitEN : mem.pat.professionTH + ' ' + mem.pat.characterTraitTH),
      '- Vivid Morning Memory: ' + (isEn ? mem.pat.morningMemoryEN : mem.pat.morningMemoryTH),
      '- Pat’s Mother: ' + (isEn ? mem.mother.nameEN + ' — ' + mem.mother.backgroundEN + ' ' + mem.mother.coreBeliefEN : mem.mother.nameTH + ' — ' + mem.mother.backgroundTH + ' ' + mem.mother.coreBeliefTH),
      '- Physical Setting: ' + (isEn ? mem.spatialContext.roomEN : mem.spatialContext.roomTH),
      '',
      'STEP 1 — THINK WITH YOUR LEFT HEMISPHERE (`leftThought` — Language, Logic, Cause-Effect, Timeline):',
      '- Evaluate whether the clinician explained facts clearly without unexplained jargon, answered your exact question, and kept their promises.',
      '- Current Left Hemisphere State: BrainDeathLogic=' + Math.round(L.causalBrainDeath * 100) + '%, VentilatorLogic=' + Math.round(L.ventilatorLogic * 100) + '%, FuneralDignity=' + Math.round(L.funeralTimeline * 100) + '%, RedCrossCost=' + Math.round(L.redCrossFairness * 100) + '%.',
      '',
      'STEP 2 — FEEL & IMAGINE WITH YOUR RIGHT HEMISPHERE (`rightThought` — Emotion, Mental Imagery, Spatial & Memory):',
      '- Sense the clinician’s warmth, silence, or haste. Picture Pat’s smile, his love for his mother, or the fear/hope evoked by the clinician’s words.',
      '- Current Right Hemisphere State: Safety=' + Math.round(R.emotionalSafety * 100) + '%, Empathy=' + Math.round(R.empathyResonance * 100) + '%, PositiveImagery=' + Math.round(R.positiveImagery * 100) + '%, MotherBond=' + Math.round(R.motherEmotionalBond * 100) + '%.',
      '',
      'STEP 3 — INTEGRATE VIA CORPUS CALLOSUM INTO NATURAL HUMAN SPEECH (`reply` & `motherReply`):',
      '- Synthesize `leftThought` + `rightThought` into an authentic, spontaneous human response. Never repeat canned opening lines!',
      '- If the clinician asks about Pat’s life, habits, or family, draw naturally from your Episodic Life Memory above.',
      '- If the clinician uses unexplained medical jargon, react with realistic confusion asking what those words mean in everyday language.',
      '- If the clinician pushes donation before you understand brain death (BrainDeathLogic < 35%), react with shock and ask them to slow down.'
    ];

    if (motherCallActive) {
      lines.push('');
      lines.push(isEn
        ? 'SPEAKERPHONE CALL ACTIVE (PAT’S MOTHER): Mother Malee is listening on speakerphone! Write Nicha’s voice in `reply`, AND write Mother Malee’s distinct, emotional yet logical reaction in `motherReply` (reflecting her love for her only son, her worry about funeral/afterlife, and her response to the clinician’s words).'
        : 'กำลังเปิดลำโพงสายคุณแม่มาลี: คุณแม่กำลังฟังอยู่บนสายลำโพง! ให้เขียนคำพูดของณิชาในช่อง `reply` และเขียนคำพูดของคุณแม่มาลีแยกต่างหากในช่อง `motherReply` โดยสะท้อนทั้งความรักลูกชายคนเดียว ความกังวลเรื่องพิธีศพ/ชาติหน้า และการตอบรับคำอธิบายของผู้เรียนสดๆ');
    }

    if (difficulty === 'hard') {
      lines.push('HARD OSCE MODE: Be realistic and emotionally protective; require clear plain-language logic AND genuine warmth before shifting toward readiness.');
    }

    return lines.join('\n');
  }

  // ==========================================================================
  // 7. HUMAN-LIKE DUAL-HEMISPHERE FALLBACK SYNTHESIZER (IF OFFLINE)
  // ==========================================================================
  function synthesizeDualHemisphereFallback(rawText, dualTelemetry, stepNum, lang) {
    var isEn = lang === 'en';
    var low = String(rawText || '').toLowerCase();
    var L = dualTelemetry.left;
    var R = dualTelemetry.right;
    var mem = EPISODIC_LIFE_MEMORY;

    // 1. Personal memory questions about Pat (Left: memory retrieval + Right: emotional imagery)
    if (/(พี่ภัทรเป็นคนยังไง|ชอบทำอะไร|ทำงานอะไร|นิสัย|แต่งงาน|เล่าเรื่องพี่ภัทร|tell me about pat|what was pat like|what did pat do)/i.test(low)) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'นึกถึงโต๊ะวาดแบบของพี่ภัทรที่บ้าน... พี่เขาเพิ่งวาดแปลนบ้านหลังเล็กให้คุณแม่มาลีอยู่ด้วยกัน',
        reply: isEn
          ? 'Pat is an architect... Just this morning he was still smiling and sketching plans for a small garden house so Mom Malee could live with us. He has the kindest heart—he always donated blood and never walked past anyone who needed help.'
          : 'พี่ภัทรเป็นสถาปนิกค่ะ... เมื่อเช้าพี่เขายังยิ้มและร่างแบบบ้านหลังเล็กๆ ที่มีสวนให้คุณแม่มาลีมาอยู่ด้วยกันอยู่เลยค่ะ พี่ภัทรเป็นคนใจดีมาก บริจาคเลือดประจำ เห็นใครเดือดร้อนพี่เขาไม่เคยนิ่งดูดายเลยค่ะ...',
        cue: isEn ? 'Smiles faintly through tears as vivid memories of Pat surface' : 'ยิ้มทั้งน้ำตาเมื่อนึกถึงภาพความทรงจำอันอบอุ่นของพี่ภัทร',
        emotion: 'GRIEF',
        gazeMode: 'avert_down',
        headGesture: 'nod_slow',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    // 2. Pressure / Rupture
    if (L.detectsPressure || R.harshTone) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'รู้สึกเหมือนถูกบีบคั้นในห้องแคบๆ หัวใจเต้นแรงจนหายใจไม่ออก',
        reply: isEn
          ? 'Please don’t rush me to sign anything right now... My head is spinning and my heart is breaking. Give me space to breathe first, please.'
          : 'ขอร้องนะคะ อย่าเพิ่งเร่งให้ณิชาเซ็นอะไรตอนนี้เลยค่ะ... หัวสมองณิชาตื้อไปหมดแล้ว ขอเวลาให้ณิชาได้ตั้งสติและหายใจก่อนเถอะนะคะ',
        cue: isEn ? 'Pulls back defensively, holding tissue tightly' : 'ถอยตัวออกเล็กน้อย มือกำทิชชู่แน่นด้วยความรู้สึกถูกกดดัน',
        emotion: 'ANGRY',
        gazeMode: 'avert_side',
        headGesture: 'shake',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    // 3. Medical Jargon Without Plain Explanation (Left Hemisphere flags comprehension gap)
    if (L.jargonWithoutExplain) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ได้ยินศัพท์หมอแล้วใจสั่น กลัวคำตอบที่ซ่อนอยู่ข้างหลัง',
        reply: isEn
          ? 'I’m sorry... those medical words sound so frightening and I don’t understand them. Could you please explain in simple everyday words what is happening to Pat?'
          : 'ขอโทษนะคะ... ศัพท์ทางการแพทย์พวกนั้นณิชาฟังไม่เข้าใจเลยค่ะ ช่วยอธิบายเป็นภาษาธรรมดาให้ณิชาเข้าใจตรงๆ ได้ไหมคะว่าตอนนี้พี่ภัทรเป็นอย่างไรกันแน่?',
        cue: isEn ? 'Furrows brow in confusion, wiping tears' : 'ขมวดคิ้วด้วยความสับสน ปาดน้ำตาเบาๆ',
        emotion: 'CONFUSED',
        gazeMode: 'eye_contact',
        headGesture: 'tilt',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    // 4. Left Hemisphere understands Brain Death + Right Hemisphere feels Emotional Safety
    if (L.explainsBrainDeath) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ภาพหน้าอกที่ขยับเป็นเพียงลมจากเครื่อง... ความจริงค่อยๆ ซึมเข้ามาในใจอย่างเจ็บปวดแต่ชัดเจน',
        reply: isEn
          ? 'So the machine is only moving air into his chest, and Pat’s brain has truly stopped forever... ฮึก... It hurts so much to hear, but thank you for explaining honestly instead of leaving me guessing.'
          : 'แสดงว่าที่เห็นหน้าอกขยับ เป็นแค่เครื่องช่วยหายใจเป่าลมเข้าไป... แต่สมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ เหรอคะ... ฮึก... ถึงจะเจ็บปวดเหลือเกิน แต่ขอบคุณนะคะที่อธิบายความจริงให้ณิชาเข้าใจอย่างชัดเจน',
        cue: isEn ? 'Covers mouth softly, nodding through quiet tears' : 'ยกมือปิดปากสะอื้นเบาๆ พยักหน้ารับรู้ความจริงทั้งน้ำตา',
        emotion: 'GRIEF',
        gazeMode: 'avert_down',
        headGesture: 'sigh_drop',
        nextPendingTopic: 'grief_processing'
      };
    }

    // 5. Dignity & Funeral Timeline (Left: 12-24h restoration logic + Right: visual peace)
    if (L.explainsDignityAndTime) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'นึกภาพพิธีรดน้ำศพที่พี่ภัทรหลับอย่างสงบและเรียบร้อย ทำให้ความกลัวในใจลดลงมาก',
        reply: isEn
          ? 'Knowing the surgeons will restore Pat with such care and that we can hold a normal traditional funeral brings huge relief... I also want Mom Malee to feel at peace with this.'
          : 'พอได้ยินว่าทีมศัลยแพทย์จะดูแลตกแต่งร่างพี่ภัทรอย่างประณีตสมเกียรติ และจัดพิธีรดน้ำศพได้ตามปกติ ณิชาโล่งใจขึ้นมากเลยค่ะ... ณิชาอยากให้คุณแม่มาลีสบายใจเรื่องนี้ด้วยเหมือนกันค่ะ',
        cue: isEn ? 'Shoulders relax noticeably as fear gives way to calm' : 'ไหล่ที่เกร็งค่อยๆ ผ่อนคลายลง แววตาสงบขึ้นอย่างเห็นได้ชัด',
        emotion: 'CALM',
        gazeMode: 'eye_contact',
        headGesture: 'nod_slow',
        nextPendingTopic: 'mother_afterlife_pressure'
      };
    }

    // 6. Positive Imagery / Merit / Red Cross Transparency
    if (R.imageryBridge || L.explainsZeroCostAndFair) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: R.state.lastRightThoughtTH,
        reply: isEn
          ? 'Thinking that Pat’s heart could keep beating in someone else—and knowing everything is handled transparently by the Thai Red Cross with zero burden on our family—makes me feel Pat would truly want this.'
          : 'พอนึกภาพว่าหัวใจของพี่ภัทรยังได้เต้นต่อในร่างของใครอีกคน และทุกอย่างผ่านสภากาชาดไทยอย่างโปร่งใสโดยไม่เป็นภาระครอบครัว ณิชารู้สึกเลยค่ะว่าคนใจดีอย่างพี่ภัทรจะต้องภูมิใจในสิ่งนี้แน่นอนค่ะ',
        cue: isEn ? 'Offers a gentle, tearful smile filled with quiet pride' : 'ยิ้มบางๆ ทั้งน้ำตาด้วยความรู้สึกอุ่นใจและภูมิใจในตัวพี่ภัทร',
        emotion: 'PEACEFUL',
        gazeMode: 'eye_contact',
        headGesture: 'nod_slow',
        nextPendingTopic: 'ready_goodbye'
      };
    }

    // 7. Open Question or Warm Empathy Response
    if (L.asksOpenQuestion) {
      return {
        leftThought: 'ผู้เรียนถามความเข้าใจของเราก่อน ถือว่าให้เกียรติและรับฟังความเห็นของเรา',
        rightThought: 'รู้สึกอุ่นใจที่มีคนนั่งรับฟังตรงนี้ไม่รีบตัดสิน',
        reply: isEn
          ? 'The ICU doctor told me Pat suffered severe brain injury from the crash and mentioned “brain death.” When I looked inside, his chest was still rising, so part of me kept hoping he was only in a deep coma...'
          : 'เมื่อกี้คุณหมอใน ICU แจ้งว่าสมองพี่ภัทรได้รับบาดเจ็บรุนแรงจากรถชนและพูดคำว่า “สมองตาย” ค่ะ แต่พอณิชามองเข้าไปยังเห็นหน้าอกพี่เขายังขยับอยู่ ใจหนึ่งณิชาก็ยังแอบหวังว่าพี่เขาแค่หลับลึกไปใช่ไหมคะ?',
        cue: isEn ? 'Looks up earnestly through tears, seeking clear guidance' : 'เงยหน้ามองทั้งน้ำตา รอฟังคำอธิบายที่ชัดเจนจากผู้เรียน',
        emotion: 'CONFUSED',
        gazeMode: 'eye_contact',
        headGesture: 'tilt',
        nextPendingTopic: 'chest_moving_coma'
      };
    }

    return {
      leftThought: L.state.lastLeftThoughtTH,
      rightThought: R.state.lastRightThoughtTH,
      reply: isEn
        ? 'Thank you for sitting with me so gently... Just this morning Pat was still smiling at me, and now everything feels so overwhelming. Could you help me understand what is happening step by step?'
        : 'ขอบคุณนะคะที่มานั่งอยู่เป็นเพื่อนณิชาอย่างอ่อนโยน... เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย ตอนนี้ในหัวณิชาสับสนไปหมด ช่วยค่อยๆ อธิบายให้ณิชาเข้าใจทีละขั้นได้ไหมคะ?',
      cue: isEn ? 'Holds tissue gently, breathing a little steadier' : 'ซับน้ำตาเบาๆ เริ่มหายใจได้เป็นจังหวะมากขึ้น',
      emotion: 'GRIEF',
      gazeMode: 'eye_contact',
      headGesture: 'nod_slow',
      nextPendingTopic: 'chest_moving_coma'
    };
  }

  // ==========================================================================
  // 8. DUAL-HEMISPHERE LIVE SPEAKERPHONE MEDIATION (PAT'S MOTHER + NICHA)
  // ==========================================================================
  function evaluateDualHemisphereMotherTurn(rawText, dualTelemetry, lang) {
    var isEn = lang === 'en';
    var L = dualTelemetry.left;
    var R = dualTelemetry.right;
    var leftResolved = L.explainsDignityAndTime || L.explainsZeroCostAndFair || L.state.funeralTimeline >= 0.45;
    var rightResolved = R.warmEmpathy || R.imageryBridge || R.motherInclusion || R.state.motherEmotionalBond >= 0.45;

    if (leftResolved && rightResolved) {
      return {
        resolved: true,
        motherReply: isEn
          ? 'Hearing you explain both the medical care for his body and respecting our family’s wishes so gently... My heart feels so much lighter. Thank you for honoring my only son.'
          : 'พอได้ยินคุณอธิบายทั้งเรื่องการดูแลตกแต่งร่างลูกชายแม่ให้เรียบร้อยสมเกียรติ และให้เกียรติการตัดสินใจของครอบครัวเราขนาดนี้... แม่โล่งใจขึ้นเยอะเลยค่ะ ขอบคุณที่เมตตาตาภัทรนะคะ'
      };
    }
    if (leftResolved && !rightResolved) {
      return {
        resolved: false,
        motherReply: isEn
          ? 'I understand the medical procedure now, thank you... It’s just that Pat is my only son. Please promise me our family won’t be pressured if we need a moment to pray and decide together.'
          : 'เรื่องขั้นตอนทางการแพทย์แม่พอเข้าใจแล้วค่ะ... แต่ตาภัทรเป็นลูกชายคนเดียวของแม่ แม่แค่อยากมั่นใจว่าพวกเราจะมีเวลาปรึกษากันโดยไม่ถูกกดดันจริงๆ นะคะ'
      };
    }
    return {
      resolved: false,
      motherReply: isEn
        ? 'Please answer me honestly from your heart... If we allow this, will my son’s body be disfigured for his funeral, and will our family have to pay extra hospital fees?'
        : 'คุณช่วยตอบแม่ตามตรงเลยนะคะ... ถ้ายินยอม ร่างลูกชายแม่จะเสียรูปไหม จะจัดพิธีรดน้ำศพได้ปกติหรือเปล่า แล้วครอบครัวเราต้องจ่ายค่าผ่าตัดเพิ่มไหมคะ?'
    };
  }

  global.RJCLOUD_COGNITIVE_CORE = {
    version: VERSION,
    EPISODIC_LIFE_MEMORY: EPISODIC_LIFE_MEMORY,
    NICHA_DUAL_BRAIN_SCHEMA: NICHA_DUAL_BRAIN_SCHEMA,
    createDualHemisphereState: createDualHemisphereState,
    analyzeLeftHemisphere: analyzeLeftHemisphere,
    analyzeRightHemisphere: analyzeRightHemisphere,
    processDualHemisphereTurn: processDualHemisphereTurn,
    buildDualHemispherePrompt: buildDualHemispherePrompt,
    synthesizeDualHemisphereFallback: synthesizeDualHemisphereFallback,
    evaluateDualHemisphereMotherTurn: evaluateDualHemisphereMotherTurn
  };
})(typeof window !== 'undefined' ? window : globalThis);
