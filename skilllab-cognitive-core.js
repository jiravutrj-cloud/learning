/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — AI Skill Lab Cognitive Core ULTRA
 * File   : skilllab-cognitive-core.js (Phase 1/3 • v2027.258 • Complete Module)
 * Export : window.RJCLOUD_COGNITIVE_CORE
 *
 * AI Intelligence Ultra Upgrades:
 *   1. Unified Cognitive Bus: Merges Dual-Hemisphere (Left/Right) + Brain 8.0
 *      (Commitments, Resolved Doubts, Hard-Mode Curveballs & Prosody Barge-In)
 *      into a single coherent system prompt with zero fragmentation.
 *   2. True Dual-Agent Independent Mind (Pat's Mother — Mother Malee):
 *      - Dedicated 3-axis belief state (`momTrust`, `momDignityFear`, `momAutonomyFeel`)
 *      - Information Asymmetry Engine: Mother ONLY knows what happened AFTER
 *        answering speakerphone plus Nicha's brief recap (never omniscient).
 *      - Family Dynamics Matrix: Penalizes ignoring Mother on speakerphone;
 *        rewards direct respectful mediation ("คุณแม่คะ/ครับ").
 *   3. Affect-Driven Dynamic 24kHz Voice Style Director (`buildDynamicVoiceStyle`)
 *      for both Khun Nicha (`Sulafat`) and Mother Malee (`Gacrux`).
 *   4. Glass-Box Inner Monologue Schema (`leftThought`, `rightThought`, `motherThought`)
 *      plus Hybrid Semantic Scoring fields for OSCE Debrief Mind Replay.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.258-ai-intelligence-ultra-dual-agent';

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
      coreBeliefTH: 'ห่วงเรื่องบุญกุศล ชาติหน้าครบสามสิบสอง อยากจัดพิธีรดน้ำศพลูกชายอย่างสมเกียรติ และต้องการมีส่วนร่วมตัดสินใจในฐานะแม่',
      coreBeliefEN: 'Deeply cares about spiritual merit, wholeness in the afterlife, a dignified traditional funeral, and being respected as his mother.'
    },
    spatialContext: {
      roomTH: 'ห้องรับรองญาติ อาคารอุบัติเหตุฉุกเฉิน โรงพยาบาลราชวิถี มองออกไปเห็นอนุสาวรีย์ชัยสมรภูมิและรถไฟฟ้า BTS',
      roomEN: 'Family consultation lounge at Rajavithi Hospital A&E Building overlooking Victory Monument and the BTS Skytrain'
    }
  });

  // ==========================================================================
  // 2. INITIALIZE DUAL-HEMISPHERE + INDEPENDENT MOTHER AGENT STATE
  // ==========================================================================
  function createMotherAgentState() {
    return {
      callStartedAtTurn: -1,
      momTrust: 0.24,          // ความเชื่อใจทีมแพทย์พยาบาล (0..1)
      momDignityFear: 0.84,    // ความกลัวร่างลูกเสียรูป/ชาติหน้าไม่ครบ 32 (0..1 ยิ่งสูงยิ่งกลัว)
      momAutonomyFeel: 0.35,   // ความรู้สึกว่าได้รับเกียรติและมีสิทธิ์ตัดสินใจร่วม (0..1)
      ignoredTurns: 0,         // จำนวนเทิร์นที่ผู้เรียนคุยแต่กับฌิชาโดยไม่เอ่ยถึงคุณแม่
      knownTopics: [],         // Information Asymmetry: รู้เฉพาะเรื่องที่เกิดขึ้นหลังรับสาย
      heardTranscript: [],     // บันทึกเฉพาะข้อความที่เกิดขึ้นหลังจากเปิดลำโพงแล้ว
      lastMotherThoughtTH: 'ลูกชายคนเดียวของแม่เป็นอะไรไป... ทำไมต้องมีคนพูดเรื่องผ่าตัดร่างลูกแม่ด้วย?',
      lastMotherThoughtEN: 'What happened to my only son... why is anyone talking about operating on his body?'
    };
  }

  function createDualHemisphereState() {
    return {
      leftHemi: {
        causalBrainDeath: 0.14,
        ventilatorLogic: 0.12,
        funeralTimeline: 0.16,
        redCrossFairness: 0.18,
        logicalConsistency: 0.85,
        jargonConfusion: 0.0,
        pendingTopic: 'initial_shock',
        resolvedTopics: [],
        lastLeftThoughtTH: 'ทำไมหมอบอกว่าสมองตาย ทั้งที่หน้าอกพี่ภัทรยังขยับอยู่?',
        lastLeftThoughtEN: 'Why do doctors say brain death when Pat’s chest is still moving?'
      },
      rightHemi: {
        emotionalSafety: 0.28,
        empathyResonance: 0.25,
        positiveImagery: 0.15,
        spatialComfort: 0.35,
        motherEmotionalBond: 0.24,
        activeMemoryAnchor: 'morning_coffee',
        lastRightThoughtTH: 'เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย... ไม่อยากเชื่อว่านี่คือเรื่องจริง',
        lastRightThoughtEN: 'Pat was still smiling at me this morning... I cannot bear this emptiness.'
      },
      motherBrain: createMotherAgentState(),
      turnCount: 0,
      lastIntegratedStyle: 'grieving_guarded'
    };
  }

  function recordMotherCallStart(dualState, turnNumber, recapSummary) {
    var st = dualState || createDualHemisphereState();
    if (!st.motherBrain) st.motherBrain = createMotherAgentState();
    if (st.motherBrain.callStartedAtTurn < 0) {
      st.motherBrain.callStartedAtTurn = Number(turnNumber || st.turnCount || 1);
    }
    if (recapSummary) {
      st.motherBrain.heardTranscript.push('[Nicha Recap]: ' + String(recapSummary).slice(0, 220));
    }
    return st;
  }

  // ==========================================================================
  // 3. LEFT HEMISPHERE ANALYZER (ตรรกะ ภาษา ศัพท์แพทย์ เหตุและผล)
  // ==========================================================================
  function analyzeLeftHemisphere(rawText, dualState) {
    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var st = dualState || createDualHemisphereState();
    var L = Object.assign({}, st.leftHemi);

    var hasJargon = /(brainstem|apnea|paco2|gcs|glasgow|autonomic|lazarus|perfusion|ischemia|pupils|neurogenic|cneu|cit)/i.test(low);
    var hasPlainTranslation = /(สมองหยุดทำงานถาวร|ก้านสมองตาย|ไม่ใช่โคม่า|ไม่ฟื้น|เครื่องช่วยหายใจ.*เป่าลม|ไขสันหลัง|อัตโนมัติ|permanent.*stop|not a coma|ventilator.*air|spinal reflex)/i.test(low);
    var jargonWithoutExplain = hasJargon && !hasPlainTranslation;

    var explainsBrainDeath = hasPlainTranslation || /(สมองตาย.*เสียชีวิต|brain\s*death.*permanent)/i.test(low);
    var explainsDignityAndTime = /(ตกแต่งร่าง|เย็บ.*ประณีต|สมเกียรติ|รดน้ำศพ|12|24\s*ชั่วโมง|พิธีทางศาสนา|restore|dignity|funeral|open\s*casket)/i.test(low);
    var explainsZeroCostAndFair = /(ไม่มีค่าใช้จ่าย|ฟรี|0\s*บาท|สภากาชาด|คิวกลาง|โปร่งใส|8\s*ชีวิต|แปดชีวิต|zero\s*cost|no\s*cost|red\s*cross|transparent|eight\s*lives)/i.test(low);
    var asksOpenQuestion = /(\?|ไหม|หรือเปล่า|อย่างไร|ยังไง|เล่าให้ฟัง|ทราบว่า|รู้สึกอย่างไร|could you|what did|how do you feel|can you share)/i.test(low);
    var detectsPressure = /(รีบเซ็น|บังคับ|เดี๋ยวอวัยวะเสื่อม|ไม่มีเวลาแล้ว|ต้องตัดสินใจเดี๋ยวนี้|hurry|must\s*sign|organs\s*will\s*fail)/i.test(low);

    if (explainsBrainDeath) L.causalBrainDeath = Math.min(1.0, L.causalBrainDeath + (jargonWithoutExplain ? 0.14 : 0.36));
    if (/(เครื่องช่วยหายใจ|เป่าลม|ไขสันหลัง|กระตุก|ventilator|spinal)/i.test(low)) L.ventilatorLogic = Math.min(1.0, L.ventilatorLogic + 0.38);
    if (explainsDignityAndTime) L.funeralTimeline = Math.min(1.0, L.funeralTimeline + 0.38);
    if (explainsZeroCostAndFair) L.redCrossFairness = Math.min(1.0, L.redCrossFairness + 0.38);
    if (detectsPressure) L.logicalConsistency = Math.max(0.15, L.logicalConsistency - 0.28);
    L.jargonConfusion = jargonWithoutExplain ? Math.min(1.0, L.jargonConfusion + 0.45) : Math.max(0.0, L.jargonConfusion - 0.30);

    var resolved = (L.resolvedTopics || []).slice();
    var mark = function (k) { if (resolved.indexOf(k) === -1) resolved.push(k); };
    if (L.causalBrainDeath >= 0.45) mark('brain_death_mechanism');
    if (L.ventilatorLogic >= 0.45) mark('chest_moving_logic');
    if (L.funeralTimeline >= 0.45) mark('funeral_body_dignity');
    if (L.redCrossFairness >= 0.45) mark('cost_and_redcross_logic');
    L.resolvedTopics = resolved;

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

    var leftScore = Math.round(((L.causalBrainDeath * 0.30) + (L.ventilatorLogic * 0.25) + (L.funeralTimeline * 0.22) + (L.redCrossFairness * 0.23)) * 100);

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
  // 4. RIGHT HEMISPHERE ANALYZER (อารมณ์ จินตนาการ ความทรงจำ มิติสัมพันธ์)
  // ==========================================================================
  function analyzeRightHemisphere(rawText, dualState, contextOpts) {
    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var opts = contextOpts || {};
    var st = dualState || createDualHemisphereState();
    var R = Object.assign({}, st.rightHemi);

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
    if (imageryBridge) R.positiveImagery = Math.min(1.0, R.positiveImagery + 0.30);
    if (motherInclusion) R.motherEmotionalBond = Math.min(1.0, R.motherEmotionalBond + 0.26);
    if (harshTone) {
      R.emotionalSafety = Math.max(0.05, R.emotionalSafety - 0.35);
      R.empathyResonance = Math.max(0.05, R.empathyResonance - 0.28);
    }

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

    var rightScore = Math.round(((R.emotionalSafety * 0.30) + (R.empathyResonance * 0.28) + (R.positiveImagery * 0.22) + (R.spatialComfort * 0.20)) * 100);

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
  // 5. INDEPENDENT MOTHER AGENT (สมองอิสระคุณแม่มาลี + INFORMATION ASYMMETRY)
  // ==========================================================================
  function updateMotherBrainTurn(rawText, prevMother, leftRes, rightRes, motherCallActive) {
    var M = Object.assign(createMotherAgentState(), prevMother || {});
    if (!motherCallActive) return M;

    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var addressedMom = /(คุณแม่|แม่คะ|แม่ครับ|แม่มาลี|mother|mom|ma'am)/i.test(low);
    var respectsAutonomy = /(เคารพ.*ตัดสินใจ|เคารพทุกทาง|ไม่กดดัน|ไม่โกรธ|สิทธิ์ของครอบครัว|respect.*decision|either way|no pressure)/i.test(low);
    var mentionsSpiritualMerit = /(มหาทาน|บุญ|กุศล|ชาติหน้า|ความเชื่อ|ศาสนา|merit|afterlife|blessing|spiritual)/i.test(low);

    // Record ONLY post-call dialogue into Mother's memory (Information Asymmetry)
    var heard = (M.heardTranscript || []).slice(-6);
    heard.push('[Clinician]: ' + text.slice(0, 180));
    M.heardTranscript = heard;

    var known = (M.knownTopics || []).slice();
    var addKnown = function (k) { if (known.indexOf(k) === -1) known.push(k); };
    if (leftRes.explainsBrainDeath) addKnown('brain_death_explained_to_mom');
    if (leftRes.explainsDignityAndTime) addKnown('dignity_and_funeral_explained');
    if (leftRes.explainsZeroCostAndFair) addKnown('redcross_zero_cost_explained');
    if (mentionsSpiritualMerit) addKnown('spiritual_merit_discussed');
    M.knownTopics = known;

    // Family Dynamics Matrix (with realistic emotional inertia for a 61yo grieving mother)
    if (addressedMom) {
      M.ignoredTurns = 0;
      M.momAutonomyFeel = Math.min(1.0, Number((M.momAutonomyFeel + 0.22).toFixed(2)));
      M.momTrust = Math.min(1.0, Number((M.momTrust + 0.14).toFixed(2)));
    } else {
      M.ignoredTurns = (M.ignoredTurns || 0) + 1;
      M.momAutonomyFeel = Math.max(0.08, Number((M.momAutonomyFeel - 0.14).toFixed(2)));
    }

    if (leftRes.explainsDignityAndTime) {
      M.momDignityFear = Math.max(0.08, Number((M.momDignityFear - 0.30).toFixed(2)));
      M.momTrust = Math.min(1.0, Number((M.momTrust + 0.18).toFixed(2)));
    }
    if (leftRes.explainsZeroCostAndFair) {
      M.momTrust = Math.min(1.0, Number((M.momTrust + 0.14).toFixed(2)));
    }
    if (respectsAutonomy || mentionsSpiritualMerit) {
      M.momAutonomyFeel = Math.min(1.0, Number((M.momAutonomyFeel + 0.20).toFixed(2)));
      M.momDignityFear = Math.max(0.08, Number((M.momDignityFear - 0.16).toFixed(2)));
    }
    if (leftRes.detectsPressure || rightRes.harshTone) {
      M.momTrust = Math.max(0.05, Number((M.momTrust - 0.30).toFixed(2)));
      M.momAutonomyFeel = Math.max(0.05, Number((M.momAutonomyFeel - 0.28).toFixed(2)));
      M.momDignityFear = Math.min(1.0, Number((M.momDignityFear + 0.15).toFixed(2)));
    }

    // Mother's Inner Thought
    if (leftRes.detectsPressure || rightRes.harshTone) {
      M.lastMotherThoughtTH = 'ทำไมต้องรีบเร่งกันขนาดนี้ แม่ยังไม่ทันเห็นหน้าลูกเลย แม่ไม่ยอมเด็ดขาด!';
      M.lastMotherThoughtEN = 'Why are they rushing us before I even reach my son? I will not allow this!';
    } else if (M.ignoredTurns >= 2) {
      M.lastMotherThoughtTH = 'เหมือนเขาคุยกันแต่กับฌิชา ไม่ค่อยหันมาถามความรู้สึกคนเป็นแม่อย่างเราเลย...';
      M.lastMotherThoughtEN = 'They keep talking only to Nicha without asking how his mother feels...';
    } else if (M.momDignityFear <= 0.42 && M.momTrust >= 0.55) {
      M.lastMotherThoughtTH = 'หมอพยาบาลพูดจาให้เกียรติแม่และรับรองว่าจะดูแลร่างตาภัทรอย่างสมเกียรติ แม่เบาใจขึ้นเยอะเลย';
      M.lastMotherThoughtEN = 'They spoke with such respect and assured Pat’s dignity—my heart feels much lighter now.';
    } else {
      M.lastMotherThoughtTH = 'แม่ยังกลัวเหลือเกินว่าร่างตาภัทรจะไม่สมบูรณ์... อยากได้ยินคำยืนยันที่ชัดเจนจากทีมแพทย์จริงๆ';
      M.lastMotherThoughtEN = 'I am still terrified about Pat’s body being incomplete—I need genuine reassurance from the team.';
    }

    return M;
  }

  // ==========================================================================
  // 6. CORPUS CALLOSUM SYNTHESIS (รวมพลังสมองซีกซ้าย + ซีกขวา + สมองคุณแม่)
  // ==========================================================================
  function processDualHemisphereTurn(rawText, prevDualState, contextOpts) {
    var st = prevDualState || createDualHemisphereState();
    var opts = contextOpts || {};
    var leftRes = analyzeLeftHemisphere(rawText, st);
    var rightRes = analyzeRightHemisphere(rawText, st, opts);
    var nextMother = updateMotherBrainTurn(rawText, st.motherBrain, leftRes, rightRes, Boolean(opts.motherCallActive));

    var nextState = {
      leftHemi: leftRes.state,
      rightHemi: rightRes.state,
      motherBrain: nextMother,
      turnCount: (st.turnCount || 0) + 1,
      lastIntegratedStyle: (leftRes.leftScore >= 55 && rightRes.rightScore >= 55)
        ? 'balanced_trust'
        : (rightRes.rightScore > leftRes.leftScore + 18 ? 'emotion_first_seeking_clarity' : 'logic_seeking_warmth')
    };

    var motherAlignmentScore = Math.round(((nextMother.momTrust * 0.40) + ((1 - nextMother.momDignityFear) * 0.35) + (nextMother.momAutonomyFeel * 0.25)) * 100);

    return {
      dualState: nextState,
      left: leftRes,
      right: rightRes,
      mother: nextMother,
      leftScore: leftRes.leftScore,
      rightScore: rightRes.rightScore,
      motherScore: Math.max(5, Math.min(100, motherAlignmentScore)),
      harmonyIndex: Math.round((leftRes.leftScore + rightRes.rightScore) / 2)
    };
  }

  // ==========================================================================
  // 7. AFFECT-DRIVEN DYNAMIC 24kHz VOICE STYLE DIRECTOR
  // ==========================================================================
  function buildDynamicVoiceStyle(emotion, cognitiveLoad, speaker, motherState) {
    var load = Number(cognitiveLoad || 0.25);
    var emo = String(emotion || 'GRIEF').toUpperCase();

    if (speaker === 'mother') {
      var m = motherState || createMotherAgentState();
      if (m.momDignityFear >= 0.65 || m.momTrust < 0.35) {
        return 'Anxious, protective 61-year-old Thai mother on speakerphone, trembling urgent tone, deeply worried about her only son';
      }
      if (m.momTrust >= 0.60 && m.momDignityFear <= 0.45) {
        return 'Warm, relieved 61-year-old Thai mother on speakerphone, gentle sigh of peace, grateful and compassionate cadence';
      }
      return 'Emotional 61-year-old Thai mother on speakerphone, cautious yet listening softly with maternal tenderness';
    }

    // Khun Nicha (Sulafat)
    if (emo === 'SHOCK' || emo === 'ANGRY' || load >= 0.72) {
      return 'Shocked, breathless 30-year-old Thai wife, trembling voice with overwhelmed pauses, defensive grief';
    }
    if (emo === 'CONFUSED') {
      return 'Tearful, bewildered 30-year-old Thai wife, hesitant questioning inflection, searching for clear truth';
    }
    if (emo === 'CALM' || emo === 'PEACEFUL') {
      return 'Soft, calmer 30-year-old Thai wife, steady gentle breathing, warm tearful gratitude and quiet dignity';
    }
    return 'Soft, heartbroken 30-year-old Thai wife, tender grieving voice with quiet sobbing cadence and slow pacing';
  }

  // ==========================================================================
  // 8. UNIFIED COGNITIVE BUS PROMPT & HYBRID SEMANTIC SCHEMA (AI ULTRA)
  // ==========================================================================
  var NICHA_DUAL_BRAIN_SCHEMA = {
    type: 'OBJECT',
    properties: {
      leftThought: { type: 'STRING' },
      rightThought: { type: 'STRING' },
      motherThought: { type: 'STRING' },
      reply: { type: 'STRING' },
      motherReply: { type: 'STRING' },
      cue: { type: 'STRING' },
      emotion: { type: 'STRING' },
      secondaryEmotion: { type: 'STRING' },
      intensity: { type: 'NUMBER' },
      gazeMode: { type: 'STRING' },
      headGesture: { type: 'STRING' },
      trustDelta: { type: 'NUMBER' },
      empathyDepth: { type: 'NUMBER' },
      jargonDetected: { type: 'BOOLEAN' },
      addressedMomDirectly: { type: 'BOOLEAN' },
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

  /**
   * Unified Prompt Builder: fuses Left/Right Hemispheres, Independent Mother Agent
   * (with Information Asymmetry), AND Brain 8.0 context (commitments, resolvedDoubts,
   * Hard-Mode curveballs, prosody barge-in & silence).
   */
  function buildDualHemispherePrompt(lang, dualTelemetry, stepNum, difficulty, motherCallActive, unifiedCtx) {
    var isEn = lang === 'en';
    var L = dualTelemetry.left.state;
    var R = dualTelemetry.right.state;
    var M = dualTelemetry.mother || (dualTelemetry.dualState && dualTelemetry.dualState.motherBrain) || createMotherAgentState();
    var mem = EPISODIC_LIFE_MEMORY;
    var ctx = unifiedCtx || {};
    var b8 = ctx.brain8State || {};
    var resolvedAll = Array.from(new Set([].concat(L.resolvedTopics || [], b8.resolvedDoubts || [])));
    var commitments = Array.isArray(b8.commitments) ? b8.commitments.map(function (c) { return c.label + ' (T' + c.turn + ')'; }) : [];

    var lines = [
      '=== AI INTELLIGENCE ULTRA: UNIFIED DUAL-HEMISPHERE & DUAL-AGENT MIND ===',
      'LANGUAGE: ' + (isEn ? '100% Natural Spoken English ONLY.' : '100% ภาษาไทยพูดธรรมชาติสมจริงเท่านั้น (ห้ามใช้ภาษาหุ่นยนต์หรือคำแปลตรงตัว)'),
      '',
      'EPISODIC LIFE MEMORY (CONSISTENT HUMAN BACKSTORY):',
      '- ' + (isEn ? mem.nicha.nameEN : mem.nicha.nameTH) + ', married ' + mem.nicha.marriedYears + ' yrs to ' + (isEn ? mem.pat.nameEN : mem.pat.nameTH) + '.',
      '- Pat: ' + (isEn ? mem.pat.professionEN + '. ' + mem.pat.characterTraitEN : mem.pat.professionTH + ' ' + mem.pat.characterTraitTH),
      '- Morning Memory: ' + (isEn ? mem.pat.morningMemoryEN : mem.pat.morningMemoryTH),
      '- Pat’s Mother: ' + (isEn ? mem.mother.nameEN + ' — ' + mem.mother.backgroundEN : mem.mother.nameTH + ' — ' + mem.mother.backgroundTH),
      '- Lounge Setting: ' + (isEn ? mem.spatialContext.roomEN : mem.spatialContext.roomTH),
      '',
      'UNIFIED COGNITIVE BUS (ZERO FRAGMENTATION):',
      '- Step: ' + stepNum + '/10 | Mode: ' + (difficulty === 'hard' ? 'HARD OSCE' : 'Guided Normal'),
      '- Left Hemisphere (Logic): BD=' + Math.round(L.causalBrainDeath * 100) + '%, Vent=' + Math.round(L.ventilatorLogic * 100) + '%, Dignity=' + Math.round(L.funeralTimeline * 100) + '%, RedCross=' + Math.round(L.redCrossFairness * 100) + '%',
      '- Right Hemisphere (Emotion): Safety=' + Math.round(R.emotionalSafety * 100) + '%, Empathy=' + Math.round(R.empathyResonance * 100) + '%, Imagery=' + Math.round(R.positiveImagery * 100) + '%',
      '- Already Resolved Topics (DO NOT REPEAT): [' + (resolvedAll.join(', ') || 'none') + ']',
      '- Clinician Commitments So Far: [' + (commitments.join('; ') || 'none') + ']'
    ];

    if (ctx.contradiction && ctx.contradiction.detected) {
      lines.push('- ALERT CONTRADICTION: ' + ctx.contradiction.note + ' (Call this out emotionally!)');
    }
    if (ctx.prosody && ctx.prosody.wasBargeIn) {
      lines.push('- ALERT BARGE-IN: Clinician interrupted you mid-sentence—sound slightly startled or hesitant.');
    }
    if (ctx.recentSilence) {
      lines.push('- THERAPEUTIC SILENCE: Clinician just held calm silence beside you—soften your tone and breathe easier.');
    }
    if (difficulty === 'hard' && ctx.hardCurveballText) {
      lines.push('- HARD MODE CURVEBALL: ' + ctx.hardCurveballText);
    }

    lines.push(
      '',
      'INTERNAL THINKING PROTOCOL (THINK BEFORE SPEAKING):',
      '1. `leftThought`: Analyze logic, jargon, unanswered questions, and whether promises were kept.',
      '2. `rightThought`: Feel emotional warmth, pace, and vivid memory of Pat.',
      '3. `empathyDepth` (0–10), `jargonDetected` (bool), `addressedMomDirectly` (bool): Evaluate the clinician’s actual semantic depth (do not rely on keywords alone).',
      '4. `reply`: Speak spontaneously like a real grieving wife. NEVER start with repetitive robotic praise!'
    );

    if (motherCallActive) {
      lines.push(
        '',
        '=== INDEPENDENT AGENT 2: MOTHER MALEE ON SPEAKERPHONE (INFORMATION ASYMMETRY) ===',
        '- Mother’s 3-Axis State: momTrust=' + Math.round(M.momTrust * 100) + '%, momDignityFear=' + Math.round(M.momDignityFear * 100) + '%, momAutonomyFeel=' + Math.round(M.momAutonomyFeel * 100) + '%, ignoredTurns=' + (M.ignoredTurns || 0) + '.',
        '- STRICT INFORMATION ASYMMETRY: Mother Malee ONLY knows what happened AFTER answering speakerphone: [' + ((M.knownTopics || []).join(', ') || 'only that Pat is in ICU') + ']. She did NOT hear earlier explanations before the call!',
        '- If ignoredTurns >= 2 (clinician did not address Mother directly), Mother feels sidelined and interjects protectively.',
        '- Output Mother’s private reflection in `motherThought` AND her distinct spoken reaction in `motherReply` (2 concise sentences).'
      );
    }

    return lines.join('\n');
  }

  // ==========================================================================
  // 9. OFFLINE DUAL-HEMISPHERE FALLBACKS (NICHA + INDEPENDENT MOTHER)
  // ==========================================================================
  function synthesizeDualHemisphereFallback(rawText, dualTelemetry, stepNum, lang) {
    var isEn = lang === 'en';
    var low = String(rawText || '').toLowerCase();
    var L = dualTelemetry.left;
    var R = dualTelemetry.right;

    if (/(พี่ภัทรเป็นคนยังไง|ชอบทำอะไร|ทำงานอะไร|นิสัย|แต่งงาน|เล่าเรื่องพี่ภัทร|tell me about pat|what was pat like)/i.test(low)) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'นึกถึงโต๊ะวาดแบบของพี่ภัทรที่บ้าน... พี่เขาเพิ่งวาดแปลนบ้านหลังเล็กให้คุณแม่มาลีอยู่ด้วยกัน',
        reply: isEn
          ? 'Pat is an architect... Just this morning he was still smiling and sketching plans for a small garden house so Mom Malee could live with us. He has the kindest heart.'
          : 'พี่ภัทรเป็นสถาปนิกค่ะ... เมื่อเช้าพี่เขายังยิ้มและร่างแบบบ้านหลังเล็กๆ ที่มีสวนให้คุณแม่มาลีมาอยู่ด้วยกันอยู่เลยค่ะ พี่ภัทรเป็นคนใจดีมาก บริจาคเลือดประจำ เห็นใครเดือดร้อนพี่เขาไม่เคยนิ่งดูดายเลยค่ะ...',
        cue: isEn ? 'Smiles faintly through tears as vivid memories of Pat surface' : 'ยิ้มทั้งน้ำตาเมื่อนึกถึงภาพความทรงจำอันอบอุ่นของพี่ภัทร',
        emotion: 'GRIEF', gazeMode: 'avert_down', headGesture: 'nod_slow', nextPendingTopic: 'chest_moving_coma'
      };
    }
    if (L.detectsPressure || R.harshTone) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'รู้สึกเหมือนถูกบีบคั้นในห้องแคบๆ หัวใจเต้นแรงจนหายใจไม่ออก',
        reply: isEn
          ? 'Please don’t rush me to sign anything right now... My head is spinning and my heart is breaking.'
          : 'ขอร้องนะคะ อย่าเพิ่งเร่งให้ณิชาเซ็นอะไรตอนนี้เลยค่ะ... หัวสมองณิชาตื้อไปหมดแล้ว ขอเวลาให้ณิชาได้ตั้งสติและหายใจก่อนเถอะนะคะ',
        cue: isEn ? 'Pulls back defensively, holding tissue tightly' : 'ถอยตัวออกเล็กน้อย มือกำทิชชู่แน่นด้วยความรู้สึกถูกกดดัน',
        emotion: 'ANGRY', gazeMode: 'avert_side', headGesture: 'shake', nextPendingTopic: 'chest_moving_coma'
      };
    }
    if (L.jargonWithoutExplain) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ได้ยินศัพท์หมอแล้วใจสั่น กลัวคำตอบที่ซ่อนอยู่ข้างหลัง',
        reply: isEn
          ? 'I’m sorry... those medical words sound so frightening. Could you explain in simple everyday words what is happening to Pat?'
          : 'ขอโทษนะคะ... ศัพท์ทางการแพทย์พวกนั้นณิชาฟังไม่เข้าใจเลยค่ะ ช่วยอธิบายเป็นภาษาธรรมดาให้ณิชาเข้าใจตรงๆ ได้ไหมคะว่าตอนนี้พี่ภัทรเป็นอย่างไรกันแน่?',
        cue: isEn ? 'Furrows brow in confusion, wiping tears' : 'ขมวดคิ้วด้วยความสับสน ปาดน้ำตาเบาๆ',
        emotion: 'CONFUSED', gazeMode: 'eye_contact', headGesture: 'tilt', nextPendingTopic: 'chest_moving_coma'
      };
    }
    if (L.explainsBrainDeath) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ภาพหน้าอกที่ขยับเป็นเพียงลมจากเครื่อง... ความจริงค่อยๆ ซึมเข้ามาในใจอย่างเจ็บปวดแต่ชัดเจน',
        reply: isEn
          ? 'So the machine is only moving air into his chest, and Pat’s brain has truly stopped forever... It hurts so much, yet thank you for telling me honestly.'
          : 'แสดงว่าที่เห็นหน้าอกขยับ เป็นแค่เครื่องช่วยหายใจเป่าลมเข้าไป... แต่สมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ เหรอคะ... ฮึก... ถึงจะเจ็บปวดเหลือเกิน แต่ขอบคุณนะคะที่อธิบายความจริงให้ณิชาเข้าใจอย่างชัดเจน',
        cue: isEn ? 'Covers mouth softly, nodding through quiet tears' : 'ยกมือปิดปากสะอื้นเบาๆ พยักหน้ารับรู้ความจริงทั้งน้ำตา',
        emotion: 'GRIEF', gazeMode: 'avert_down', headGesture: 'sigh_drop', nextPendingTopic: 'grief_processing'
      };
    }
    if (L.explainsDignityAndTime) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'นึกภาพพิธีรดน้ำศพที่พี่ภัทรหลับอย่างสงบและเรียบร้อย ทำให้ความกลัวในใจลดลงมาก',
        reply: isEn
          ? 'Knowing the surgeons will restore Pat with such care for a normal funeral brings huge relief... I also want Mom Malee to feel at peace with this.'
          : 'พอได้ยินว่าทีมศัลยแพทย์จะดูแลตกแต่งร่างพี่ภัทรอย่างประณีตสมเกียรติ และจัดพิธีรดน้ำศพได้ตามปกติ ณิชาโล่งใจขึ้นมากเลยค่ะ... ณิชาอยากให้คุณแม่มาลีสบายใจเรื่องนี้ด้วยเหมือนกันค่ะ',
        cue: isEn ? 'Shoulders relax noticeably as fear gives way to calm' : 'ไหล่ที่เกร็งค่อยๆ ผ่อนคลายลง แววตาสงบขึ้นอย่างเห็นได้ชัด',
        emotion: 'CALM', gazeMode: 'eye_contact', headGesture: 'nod_slow', nextPendingTopic: 'mother_afterlife_pressure'
      };
    }
    if (R.imageryBridge || L.explainsZeroCostAndFair) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: R.state.lastRightThoughtTH,
        reply: isEn
          ? 'Thinking that Pat’s heart could keep beating in someone else—handled transparently by the Thai Red Cross—makes me feel Pat would truly want this.'
          : 'พอนึกภาพว่าหัวใจของพี่ภัทรยังได้เต้นต่อในร่างของใครอีกคน และทุกอย่างผ่านสภากาชาดไทยอย่างโปร่งใสโดยไม่เป็นภาระครอบครัว ณิชารู้สึกเลยค่ะว่าคนใจดีอย่างพี่ภัทรจะต้องภูมิใจในสิ่งนี้แน่นอนค่ะ',
        cue: isEn ? 'Offers a gentle, tearful smile filled with quiet pride' : 'ยิ้มบางๆ ทั้งน้ำตาด้วยความรู้สึกอุ่นใจและภูมิใจในตัวพี่ภัทร',
        emotion: 'PEACEFUL', gazeMode: 'eye_contact', headGesture: 'nod_slow', nextPendingTopic: 'ready_goodbye'
      };
    }
    return {
      leftThought: L.state.lastLeftThoughtTH,
      rightThought: R.state.lastRightThoughtTH,
      reply: isEn
        ? 'Thank you for sitting with me so gently... Just this morning Pat was still smiling at me. Could you help me understand what is happening step by step?'
        : 'ขอบคุณนะคะที่มานั่งอยู่เป็นเพื่อนณิชาอย่างอ่อนโยน... เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย ตอนนี้ในหัวณิชาสับสนไปหมด ช่วยค่อยๆ อธิบายให้ณิชาเข้าใจทีละขั้นได้ไหมคะ?',
      cue: isEn ? 'Holds tissue gently, breathing a little steadier' : 'ซับน้ำตาเบาๆ เริ่มหายใจได้เป็นจังหวะมากขึ้น',
      emotion: 'GRIEF', gazeMode: 'eye_contact', headGesture: 'nod_slow', nextPendingTopic: 'chest_moving_coma'
    };
  }

  function evaluateDualHemisphereMotherTurn(rawText, dualTelemetry, lang) {
    var isEn = lang === 'en';
    var M = dualTelemetry.mother || (dualTelemetry.dualState && dualTelemetry.dualState.motherBrain) || createMotherAgentState();

    if (M.ignoredTurns >= 2) {
      return {
        resolved: false,
        motherThought: isEn ? M.lastMotherThoughtEN : M.lastMotherThoughtTH,
        motherReply: isEn
          ? 'Excuse me... I am still here on the phone as Pat’s mother. Please speak to me directly too—will my son’s body truly be treated with respect?'
          : 'ขอโทษนะคะ... แม่ยังฟังอยู่ในสายนะคะในฐานะแม่ของตาภัทร ช่วยหันมาคุยและยืนยันกับแม่ตรงๆ ด้วยได้ไหมคะว่าร่างลูกชายแม่จะเรียบร้อยสมเกียรติจริงๆ?'
      };
    }
    if (M.momTrust >= 0.56 && M.momDignityFear <= 0.48) {
      return {
        resolved: true,
        motherThought: isEn ? M.lastMotherThoughtEN : M.lastMotherThoughtTH,
        motherReply: isEn
          ? 'Hearing you explain his dignified care and respecting our family’s heart so gently eases my fear so much. Thank you for honoring my only son.'
          : 'พอได้ยินคุณอธิบายทั้งเรื่องการดูแลตกแต่งร่างลูกชายแม่ให้เรียบร้อยสมเกียรติ และให้เกียรติการตัดสินใจของครอบครัวเราขนาดนี้... แม่โล่งใจขึ้นเยอะเลยค่ะ ขอบคุณที่เมตตาตาภัทรนะคะ'
      };
    }
    return {
      resolved: false,
      motherThought: isEn ? M.lastMotherThoughtEN : M.lastMotherThoughtTH,
      motherReply: isEn
        ? 'Please answer me honestly from your heart... If we allow this, will my son’s body be disfigured for his funeral, and will our family have to pay extra hospital fees?'
        : 'คุณช่วยตอบแม่ตามตรงเลยนะคะ... ถ้ายินยอม ร่างลูกชายแม่จะเสียรูปไหม จะจัดพิธีรดน้ำศพได้ปกติหรือเปล่า แล้วครอบครัวเราต้องจ่ายค่าผ่าตัดเพิ่มไหมคะ?'
    };
  }

  global.RJCLOUD_COGNITIVE_CORE = {
    version: VERSION,
    EPISODIC_LIFE_MEMORY: EPISODIC_LIFE_MEMORY,
    NICHA_DUAL_BRAIN_SCHEMA: NICHA_DUAL_BRAIN_SCHEMA,
    createMotherAgentState: createMotherAgentState,
    createDualHemisphereState: createDualHemisphereState,
    recordMotherCallStart: recordMotherCallStart,
    analyzeLeftHemisphere: analyzeLeftHemisphere,
    analyzeRightHemisphere: analyzeRightHemisphere,
    updateMotherBrainTurn: updateMotherBrainTurn,
    processDualHemisphereTurn: processDualHemisphereTurn,
    buildDynamicVoiceStyle: buildDynamicVoiceStyle,
    buildDualHemispherePrompt: buildDualHemispherePrompt,
    synthesizeDualHemisphereFallback: synthesizeDualHemisphereFallback,
    evaluateDualHemisphereMotherTurn: evaluateDualHemisphereMotherTurn
  };
})(typeof window !== 'undefined' ? window : globalThis);
