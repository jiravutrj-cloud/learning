/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — AI Skill Lab Cognitive Core GEN 9.0
 * File   : skilllab-cognitive-core.js (Gen 9.0 Upgrade — File 1/3 • v2027.277)
 * Export : window.RJCLOUD_COGNITIVE_CORE
 *
 * Gen 9.0 Cognitive Digital Human Upgrades:
 *   1. Cultural & Religious Mind Profiles (`CULTURAL_PROFILES`):
 *      - Thai Buddhist (default), Thai Muslim (24h burial & Islamic Fatwa),
 *        Thai-Chinese (filial piety & elders), International/Christian (Gift of Life).
 *   2. Unlockable Episodic Memory Graph (`UNLOCKABLE_MEMORIES`):
 *      - Deep memories of Pat unlock progressively as Trust & Open Questions rise.
 *   3. Non-Linear Grief, Cognitive Tunneling & Emotional Relapse:
 *      - High cognitive load (>= 0.72) triggers temporary tunneling misconceptions
 *        requiring Teach-Back; nearing consent can trigger realistic bargaining relapse.
 *   4. Triadic Family Alliance & Live Cross-Talk (`generateAutonomousCrossTalk`):
 *      - Models 3-way alliance (Clinician <-> Nicha <-> Mother Malee); Nicha advocates
 *        for the clinician when trusting, or Mother shields Nicha when sidelined.
 *   5. Acoustic Affect Sensing Integration (`acoustic` telemetry):
 *      - Feeds real-time mic loudness/pace/barge-in directly into Right Hemisphere safety.
 *   6. Closed-Loop Hybrid Semantic Reconciliation (`reconcileSemanticFeedback`):
 *      - Blends 70% LLM semantic scoring + 30% deterministic guard after each turn.
 *   7. Adaptive Socratic Difficulty:
 *      - Dynamically injects jargon pushback, elder attention cues, or advanced
 *        PDPA double-blind ethics curveballs based on live clinician performance.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.278-gen9-blind-mother-call';

  // ==========================================================================
  // 1. MULTI-CULTURAL & RELIGIOUS MIND PROFILES (ALL 13 HEALTH REGIONS)
  // ==========================================================================
  var CULTURAL_PROFILES = Object.freeze({
    buddhist: {
      id: 'buddhist',
      labelTH: 'ไทยพุทธ (มาตรฐาน)',
      labelEN: 'Thai Buddhist (Default)',
      momNameTH: 'คุณแม่มาลี (อายุ 61 ปี)',
      momNameEN: 'Mother Malee (61)',
      momBgTH: 'ข้าราชการครูเกษียณ จากนครปฐม พี่ภัทรเป็นลูกชายคนเดียวที่เป็นแก้วตาดวงใจของแม่',
      momBgEN: 'Retired schoolteacher from Nakhon Pathom; Pat is her only son.',
      momFearTH: 'ห่วงเรื่องพิธีรดน้ำศพ ชาติหน้าไม่ครบ 32 และต้องการมีส่วนร่วมตัดสินใจในฐานะแม่',
      momFearEN: 'Fears bodily incompleteness in the next life, wants a dignified traditional funeral, and seeks maternal respect.',
      reassureRegex: /(มหาทาน|บุญ|กุศล|ชาติหน้า|รดน้ำศพ|ครบสามสิบสอง|ศาสนา|merit|afterlife|blessing|funeral)/i,
      momOpeningTH: 'ฮัลโหลฌิชา! แม่เองนะลูก แม่เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU แม่กำลังรีบเดินทางไปโรงพยาบาล... ตอนนี้ลูกแม่เป็นยังไงบ้างลูก ปลอดภัยแล้วใช่ไหม?',
      momOpeningEN: 'Hello Nicha, it’s Mom! I just heard Pat was in an accident and is in the ICU—I’m rushing to the hospital right now. How is my son? Is he going to be okay?'
    },
    muslim: {
      id: 'muslim',
      labelTH: 'ไทยมุสลิม (อิสลาม)',
      labelEN: 'Thai Muslim (Islamic)',
      momNameTH: 'มะห์ฮาลีมะห์ (อายุ 60 ปี)',
      momNameEN: 'Mother Halimah (60)',
      momBgTH: 'คุณแม่ชาวไทยมุสลิมจากภาคใต้ เคร่งครัดในหลักศาสนาและรักลูกชายคนเดียวมาก',
      momBgEN: 'Devout Thai Muslim mother deeply committed to Islamic funeral rites for her only son.',
      momFearTH: 'กังวลมากเรื่องต้องประกอบพิธีอาบน้ำศพและฝังศพ (ญะนาซะห์) ให้เร็วที่สุดภายใน 24 ชั่วโมง และกังวลว่าขัดหลักศาสนาอิสลามหรือไม่',
      momFearEN: 'Deeply worried about timely Janazah burial within 24 hours and whether donation aligns with Islamic jurisprudence (Fatwa).',
      reassureRegex: /(24\s*ชั่วโมง|ฝัง|ญะนาซะห์|อิสลาม|ฟัตวา|จุฬาราชมนตรี|อัลลอฮ์|ช่วยชีวิตมนุษย์|sharia|fatwa|janazah|burial|24\s*hours|islam)/i,
      momOpeningTH: 'อัสสลามุอะลัยกุม ฌิชา! มะห์เองนะลูก มะห์เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU มะห์ตกใจมากกำลังรีบไปโรงพยาบาล... ตอนนี้ตาภัทรเป็นยังไงบ้างลูก?',
      momOpeningEN: 'Assalamu Alaikum Nicha, it’s Mom! I just heard Pat had an accident and is in the ICU—I’m rushing over right now. Please tell me how my son is doing!'
    },
    chinese: {
      id: 'chinese',
      labelTH: 'ไทยเชื้อสายจีน',
      labelEN: 'Thai-Chinese Family',
      momNameTH: 'ม้าเหม่ยหลิง (อายุ 63 ปี)',
      momNameEN: 'Mother Meiling (63)',
      momBgTH: 'คุณแม่ครอบครัวไทยเชื้อสายจีน ยึดมั่นเรื่องความกตัญญูและการปรึกษาอากงอาม่าและญาติผู้ใหญ่',
      momBgEN: 'Traditional Thai-Chinese mother who values filial piety and consulting senior family elders.',
      momFearTH: 'กังวลเรื่องความกตัญญู ร่างกายที่พ่อแม่ให้มาต้องสมบูรณ์ และเกรงใจอากงอาม่าที่บ้านหากตัดสินใจโดยไม่ปรึกษา',
      momFearEN: 'Concerned about filial piety, preserving the body received from parents, and consulting senior elders before deciding.',
      reassureRegex: /(กตัญญู|อากง|อาม่า|ญาติผู้ใหญ่|บรรพบุรุษ|ปรึกษาครอบครัว|เกียรติยศ|filial|elders|ancestors|family\s*council|honor)/i,
      momOpeningTH: 'ฮัลโหลฌิชา! ม้าเองนะลูก ม้าเพิ่งรู้ข่าวว่าอาภัทรประสบอุบัติเหตุเข้าห้อง ICU ม้ากำลังนั่งรถรีบไปโรงพยาบาล... ตอนนี้อาภัทรอาการเป็นยังไงบ้างลูก หมอว่ายังไงบ้าง?',
      momOpeningEN: 'Hello Nicha, it’s Mom! I just heard Pat had an accident and is in the ICU—I’m on my way to the hospital. How is Pat doing? What did the doctors say?'
    },
    christian: {
      id: 'christian',
      labelTH: 'สากล / คริสต์ (Gift of Life)',
      labelEN: 'International / Christian',
      momNameTH: 'คุณแม่มาเรีย (อายุ 61 ปี)',
      momNameEN: 'Mother Maria (61)',
      momBgTH: 'คุณแม่ที่เปี่ยมความรักและความศรัทธา ต้องการให้ลูกชายจากไปอย่างสงบสมเกียรติและตรงตามเจตนารมณ์ของลูก',
      momBgEN: 'Faithful, loving mother seeking peace, open-casket dignity, and honoring her son’s true wishes.',
      momFearTH: 'กังวลเรื่องความเจ็บปวดของลูก พิธีไว้อาลัยแบบเปิดโลง และการเคารพเจตนารมณ์สุดท้ายของลูกชาย',
      momFearEN: 'Worries whether Pat feels pain, whether an open-casket memorial is possible, and honoring his personal wishes.',
      reassureRegex: /(ความรัก|พระเจ้า|ของขวัญแห่งชีวิต|เปิดโลง|ไม่เจ็บปวด|เจตนารมณ์|gift\s*of\s*life|love|faith|open\s*casket|no\s*pain|wishes)/i,
      momOpeningTH: 'ฮัลโหลฌิชา แม่เองนะลูก แม่เพิ่งทราบข่าวว่าพี่ภัทรประสบอุบัติเหตุอยู่ห้อง ICU แม่กำลังอธิษฐานและรีบเดินทางไปหา... ตอนนี้พี่ภัทรเป็นยังไงบ้างลูก?',
      momOpeningEN: 'Hello Nicha, it’s Mom! I just heard Pat was in an accident and is in the ICU—I’m praying and rushing to the hospital right now. How is Pat doing?'
    }
  });

  // ==========================================================================
  // 2. UNLOCKABLE EPISODIC MEMORY GRAPH (PROGRESSIVE TRUST-GATED BACKSTORY)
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
    spatialContext: {
      roomTH: 'ห้องรับรองญาติ อาคารอุบัติเหตุฉุกเฉิน โรงพยาบาลราชวิถี มองออกไปเห็นอนุสาวรีย์ชัยสมรภูมิและรถไฟฟ้า BTS',
      roomEN: 'Family consultation lounge at Rajavithi Hospital A&E Building overlooking Victory Monument and the BTS Skytrain'
    }
  });

  var UNLOCKABLE_MEMORIES = Object.freeze([
    {
      id: 'mem_morning_coffee',
      minTrust: 0,
      requiresOpenQ: false,
      th: 'เมื่อเช้าพี่ภัทรยังชงกาแฟให้ณิชาและยิ้มโบกมือหน้าประตูอยู่เลยค่ะ',
      en: 'Just this morning Pat made coffee for me and waved goodbye at the door.'
    },
    {
      id: 'mem_garden_house',
      minTrust: 58,
      requiresOpenQ: true,
      th: 'พี่ภัทรเพิ่งร่างแบบบ้านสวนหลังเล็กๆ ตั้งใจจะให้คุณแม่มาอยู่ด้วยกันปีหน้า... พี่เขาเป็นคนใจดีมากค่ะ',
      en: 'Pat had just sketched a small garden house so his mother could move in with us next year—he had the kindest heart.'
    },
    {
      id: 'mem_blood_donor_wish',
      minTrust: 70,
      requiresOpenQ: false,
      th: 'ณิชาเพิ่งนึกขึ้นได้... ตอนไปบริจาคเลือดครั้งล่าสุด พี่ภัทรเคยพูดว่าถ้าวันหนึ่งไม่อยู่แล้ว ก็อยากให้ร่างกายช่วยต่อชีวิตคนอื่นได้',
      en: 'I just remembered... at his last blood donation, Pat actually said that if anything ever happened to him, he’d want his body to help others live.'
    },
    {
      id: 'mem_mother_pride',
      minTrust: 80,
      requiresMomTrust: 0.62,
      th: 'คุณแม่นึกถึงตอนพี่ภัทรยังเด็กที่ชอบแบ่งขนมให้เพื่อนเสมอ และรู้สึกภูมิใจหากลูกชายได้ทำทานอันยิ่งใหญ่ครั้งสุดท้าย',
      en: 'Mom recalls how Pat always shared with others since childhood, feeling quiet pride if his final act saves lives.'
    }
  ]);

  function getCulturalProfile(profileId) {
    return CULTURAL_PROFILES[profileId] || CULTURAL_PROFILES.buddhist;
  }

  // ==========================================================================
  // 3. STATE FACTORIES (DUAL-HEMISPHERE + MOTHER AGENT + TRIADIC GEN 9.0)
  // ==========================================================================
  function createMotherAgentState(cultureId) {
    var cp = getCulturalProfile(cultureId);
    return {
      cultureId: cp.id,
      callStartedAtTurn: -1,
      momTrust: 0.24,          // ความเชื่อใจทีมแพทย์พยาบาล (0..1)
      momDignityFear: 0.84,    // ความกลัวร่างลูกเสียรูป/ขัดหลักความเชื่อ (0..1)
      momAutonomyFeel: 0.35,   // ความรู้สึกว่าได้รับเกียรติและมีสิทธิ์ร่วมตัดสินใจ (0..1)
      ignoredTurns: 0,
      knownTopics: [],
      heardTranscript: [],
      lastMotherThoughtTH: cp.momFearTH,
      lastMotherThoughtEN: cp.momFearEN
    };
  }

  function createDualHemisphereState(opts) {
    var o = opts || {};
    var cultureId = (o.cultureId && CULTURAL_PROFILES[o.cultureId]) ? o.cultureId : 'buddhist';
    return {
      cultureId: cultureId,
      leftHemi: {
        causalBrainDeath: 0.14,
        ventilatorLogic: 0.12,
        funeralTimeline: 0.16,
        redCrossFairness: 0.18,
        logicalConsistency: 0.85,
        jargonConfusion: 0.0,
        jargonStreak: 0,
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
        activeMemoryAnchor: 'mem_morning_coffee',
        lastRightThoughtTH: 'เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย... ไม่อยากเชื่อว่านี่คือเรื่องจริง',
        lastRightThoughtEN: 'Pat was still smiling at me this morning... I cannot bear this emptiness.'
      },
      motherBrain: createMotherAgentState(cultureId),
      // Gen 9.0 Cognitive Digital Human Extensions
      unlockedMemories: ['mem_morning_coffee'],
      cognitiveTunnelingActive: false,
      tunnelingRecoveredCount: 0,
      griefRelapseTriggered: false,
      triadicAlliance: 'guarded_duo', // 'guarded_duo' | 'nicha_advocates' | 'mom_shields_nicha' | 'aligned_family'
      crossTalkCount: 0,
      acousticHistory: [],
      adaptiveCurveball: '',
      turnCount: 0,
      lastIntegratedStyle: 'balanced'
    };
  }

  function recordMotherCallStart(dualState, turnNumber, recapSummary, learnedTopics) {
    var st = dualState || createDualHemisphereState();
    if (!st.motherBrain) st.motherBrain = createMotherAgentState(st.cultureId);
    if (st.motherBrain.callStartedAtTurn < 0) {
      st.motherBrain.callStartedAtTurn = Number(turnNumber || st.turnCount || 1);
    }
    if (recapSummary) {
      st.motherBrain.heardTranscript.push('[Nicha Recap]: ' + String(recapSummary).slice(0, 320));
    }
    if (Array.isArray(learnedTopics) && learnedTopics.length) {
      learnedTopics.forEach(function (tp) {
        var clean = String(tp || '').trim();
        if (clean && st.motherBrain.knownTopics.indexOf(clean) === -1) {
          st.motherBrain.knownTopics.push(clean);
        }
      });
    }
    return st;
  }

  // ==========================================================================
  // 4. LEFT & RIGHT HEMISPHERE ANALYZERS + ACOUSTIC AFFECT SENSING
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
    var explainsDignityAndTime = /(ตกแต่งร่าง|เย็บ.*ประณีต|สมเกียรติ|รดน้ำศพ|12|24\s*ชั่วโมง|พิธีทางศาสนา|ฝัง|restore|dignity|funeral|open\s*casket|burial)/i.test(low);
    var explainsZeroCostAndFair = /(ไม่มีค่าใช้จ่าย|ฟรี|0\s*บาท|สภากาชาด|คิวกลาง|โปร่งใส|8\s*ชีวิต|แปดชีวิต|ความลับ|ไม่เปิดเผยชื่อ|zero\s*cost|no\s*cost|red\s*cross|transparent|eight\s*lives|anonymous|confidential)/i.test(low);
    var asksOpenQuestion = /(\?|ไหม|หรือเปล่า|อย่างไร|ยังไง|เล่าให้ฟัง|ทราบว่า|รู้สึกอย่างไร|ทวน|เข้าใจตรงกัน|could you|what did|how do you feel|can you share|in your own words)/i.test(low);
    var usesTeachBack = /(ขออนุญาตทวน|เข้าใจตรงกัน|สรุปสั้นๆ|ทีละขั้น|ค่อยๆ\s*ฟัง|let me check|one step at a time|in simple words|teach.?back)/i.test(low);
    var detectsPressure = /(รีบเซ็น|บังคับ|เดี๋ยวอวัยวะเสื่อม|ไม่มีเวลาแล้ว|ต้องตัดสินใจเดี๋ยวนี้|hurry|must\s*sign|organs\s*will\s*fail)/i.test(low);

    if (explainsBrainDeath) L.causalBrainDeath = Math.min(1.0, L.causalBrainDeath + (jargonWithoutExplain ? 0.14 : 0.36));
    if (/(เครื่องช่วยหายใจ|เป่าลม|ไขสันหลัง|กระตุก|ventilator|spinal)/i.test(low)) L.ventilatorLogic = Math.min(1.0, L.ventilatorLogic + 0.38);
    if (explainsDignityAndTime) L.funeralTimeline = Math.min(1.0, L.funeralTimeline + 0.38);
    if (explainsZeroCostAndFair) L.redCrossFairness = Math.min(1.0, L.redCrossFairness + 0.38);
    if (detectsPressure) L.logicalConsistency = Math.max(0.15, L.logicalConsistency - 0.28);

    if (jargonWithoutExplain) {
      L.jargonConfusion = Math.min(1.0, L.jargonConfusion + 0.42);
      L.jargonStreak = (L.jargonStreak || 0) + 1;
    } else {
      L.jargonConfusion = Math.max(0.0, L.jargonConfusion - 0.32);
      L.jargonStreak = 0;
    }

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
      L.lastLeftThoughtTH = 'ถ้าศัลยแพทย์ดูแลตกแต่งร่างอย่างประณีตและจัดพิธีได้ตามหลักศาสนา คุณแม่น่าจะคลายกังวลขึ้น';
      L.lastLeftThoughtEN = 'If surgeons restore his body carefully for our religious funeral rites, Mom will feel relieved.';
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
      usesTeachBack: usesTeachBack,
      detectsPressure: detectsPressure
    };
  }

  function analyzeRightHemisphere(rawText, dualState, contextOpts) {
    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var opts = contextOpts || {};
    var st = dualState || createDualHemisphereState();
    var R = Object.assign({}, st.rightHemi);
    var ac = opts.acoustic || null; // { toneLabel, rmsPeak, wpm, wasBargeIn }

    var warmEmpathy = /(เสียใจ|เข้าใจ|อยู่เป็นเพื่อน|ร้องไห้|ไม่เร่ง|ให้เวลา|เคารพ|อบอุ่น|หนักใจ|สูญเสีย|กอด|sorry|understand|here with you|no pressure|take your time|grief|tears)/i.test(low);
    var physicalCare = /(ทิชชู่|น้ำอุ่น|เงียบ|พักหายใจ|นั่งเป็นเพื่อน|tissue|warm drink|silence|breathe|sit quietly)/i.test(low);
    var imageryBridge = /(ต่อชีวิต|ลมหายใจใหม่|หัวใจ.*เต้นต่อ|มองเห็น|บุญใหญ่|มหาทาน|ความดี|ความรัก|ภูมิใจ|give life|heart.*beat|restore sight|legacy|compassion|proud)/i.test(low);
    var motherInclusion = /(คุณแม่|แม่คะ|แม่ครับ|มะห์|ม้า|ครอบครัว|ญาติผู้ใหญ่|ปรึกษา|mother|mom|family|elders)/i.test(low);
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

    // Gen 9.0 Acoustic Affect Sensing modulation (real voice pace, volume & barge-in!)
    if (ac) {
      if (ac.wasBargeIn) {
        R.emotionalSafety = Math.max(0.05, R.emotionalSafety - 0.18);
      }
      if (ac.toneLabel === 'rushed_loud') {
        R.emotionalSafety = Math.max(0.05, R.emotionalSafety - 0.15);
        R.spatialComfort = Math.max(0.08, R.spatialComfort - 0.14);
      } else if (ac.toneLabel === 'calm_gentle') {
        R.emotionalSafety = Math.min(1.0, R.emotionalSafety + 0.10);
        R.spatialComfort = Math.min(1.0, R.spatialComfort + 0.10);
      }
    }

    if (ac && ac.wasBargeIn) {
      R.lastRightThoughtTH = 'เพิ่งถูกพูดแทรกกลางประโยค... รู้สึกตกใจและเกรงใจจนไม่กล้าเล่าต่อ';
      R.lastRightThoughtEN = 'I was just interrupted mid-sentence... feeling startled and hesitant to keep sharing.';
    } else if (ac && ac.toneLabel === 'rushed_loud') {
      R.lastRightThoughtTH = 'น้ำเสียงที่เร็วและดังทำให้ใจเต้นแรงและรู้สึกเหมือนถูกเร่งอยู่ลึกๆ';
      R.lastRightThoughtEN = 'The fast, intense tone makes my heart race and feel subtly pressured.';
    } else if (imageryBridge) {
      R.activeMemoryAnchor = 'mem_blood_donor_wish';
      R.lastRightThoughtTH = 'นึกถึงเวลาพี่ภัทรยิ้มตอนได้ช่วยคนอื่น... ถ้าหัวใจพี่เขายังเต้นต่อในร่างใครอีกคน พี่ภัทรคงดีใจมาก';
      R.lastRightThoughtEN = 'Picturing Pat’s smile whenever he helped someone... knowing his heart could beat on would make him proud.';
    } else if (motherInclusion) {
      R.activeMemoryAnchor = 'mem_garden_house';
      R.lastRightThoughtTH = 'พี่ภัทรเป็นลูกชายคนเดียวของคุณแม่ ณิชาอยากให้คุณแม่รู้สึกอุ่นใจและไม่โดดเดี่ยว';
      R.lastRightThoughtEN = 'Pat is Mom’s only son; I want her to feel comforted and never left out.';
    } else if (physicalCare || opts.recentSilence) {
      R.lastRightThoughtTH = 'ความเงียบที่อบอุ่นในห้องนี้ทำให้ณิชาได้พักหายใจ ไม่รู้สึกว่าถูกบีบคั้น';
      R.lastRightThoughtEN = 'This gentle quietness in the room gives me space to breathe without feeling cornered.';
    } else {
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
  // 5. INDEPENDENT MOTHER AGENT (CULTURAL ENGINE + INFORMATION ASYMMETRY)
  // ==========================================================================
  function updateMotherBrainTurn(rawText, prevMother, leftRes, rightRes, motherCallActive, cultureId) {
    var cp = getCulturalProfile(cultureId || (prevMother && prevMother.cultureId));
    var M = Object.assign(createMotherAgentState(cp.id), prevMother || {});
    M.cultureId = cp.id;
    if (!motherCallActive) return M;

    var text = String(rawText || '').trim();
    var low = text.toLowerCase();
    var addressedMom = /(คุณแม่|แม่คะ|แม่ครับ|แม่มาลี|มะห์|ม้า|mother|mom|ma'am)/i.test(low);
    var respectsAutonomy = /(เคารพ.*ตัดสินใจ|เคารพทุกทาง|ไม่กดดัน|ไม่โกรธ|สิทธิ์ของครอบครัว|respect.*decision|either way|no pressure)/i.test(low);
    var culturalReassured = cp.reassureRegex.test(low);

    var heard = (M.heardTranscript || []).slice(-6);
    heard.push('[Clinician]: ' + text.slice(0, 180));
    M.heardTranscript = heard;

    var known = (M.knownTopics || []).slice();
    var addKnown = function (k) { if (known.indexOf(k) === -1) known.push(k); };
    if (leftRes.explainsBrainDeath) addKnown('brain_death_explained_to_mom');
    if (leftRes.explainsDignityAndTime) addKnown('dignity_and_funeral_explained');
    if (leftRes.explainsZeroCostAndFair) addKnown('redcross_zero_cost_explained');
    if (culturalReassured) addKnown('cultural_faith_reassured_' + cp.id);
    M.knownTopics = known;

    if (addressedMom) {
      M.ignoredTurns = 0;
      M.momAutonomyFeel = Math.min(1.0, Number((M.momAutonomyFeel + 0.22).toFixed(2)));
      M.momTrust = Math.min(1.0, Number((M.momTrust + 0.14).toFixed(2)));
    } else {
      M.ignoredTurns = (M.ignoredTurns || 0) + 1;
      M.momAutonomyFeel = Math.max(0.08, Number((M.momAutonomyFeel - 0.14).toFixed(2)));
    }

    if (leftRes.explainsDignityAndTime) {
      M.momDignityFear = Math.max(0.08, Number((M.momDignityFear - 0.28).toFixed(2)));
      M.momTrust = Math.min(1.0, Number((M.momTrust + 0.16).toFixed(2)));
    }
    if (leftRes.explainsZeroCostAndFair) {
      M.momTrust = Math.min(1.0, Number((M.momTrust + 0.14).toFixed(2)));
    }
    if (respectsAutonomy || culturalReassured) {
      M.momAutonomyFeel = Math.min(1.0, Number((M.momAutonomyFeel + 0.20).toFixed(2)));
      M.momDignityFear = Math.max(0.08, Number((M.momDignityFear - 0.18).toFixed(2)));
    }
    if (leftRes.detectsPressure || rightRes.harshTone) {
      M.momTrust = Math.max(0.05, Number((M.momTrust - 0.30).toFixed(2)));
      M.momAutonomyFeel = Math.max(0.05, Number((M.momAutonomyFeel - 0.28).toFixed(2)));
      M.momDignityFear = Math.min(1.0, Number((M.momDignityFear + 0.15).toFixed(2)));
    }

    if (leftRes.detectsPressure || rightRes.harshTone) {
      M.lastMotherThoughtTH = 'ทำไมต้องรีบเร่งกันขนาดนี้ แม่ยังไม่ทันเห็นหน้าลูกเลย แม่ไม่ยอมเด็ดขาด!';
      M.lastMotherThoughtEN = 'Why are they rushing us before I even reach my son? I will not allow this!';
    } else if (M.ignoredTurns >= 2) {
      M.lastMotherThoughtTH = 'เหมือนเขาคุยกันแต่กับฌิชา ไม่ค่อยหันมาถามความรู้สึกคนเป็นแม่อย่างเราเลย...';
      M.lastMotherThoughtEN = 'They keep talking only to Nicha without asking how his mother feels...';
    } else if (M.momDignityFear <= 0.42 && M.momTrust >= 0.55) {
      M.lastMotherThoughtTH = 'หมอพยาบาลพูดจาให้เกียรติแม่และเข้าใจหลักความเชื่อครอบครัวเรา แม่เบาใจขึ้นเยอะเลย';
      M.lastMotherThoughtEN = 'They spoke with genuine respect for our faith and family dignity—my heart feels much lighter.';
    } else {
      M.lastMotherThoughtTH = cp.momFearTH;
      M.lastMotherThoughtEN = cp.momFearEN;
    }

    return M;
  }

  // ==========================================================================
  // 6. GEN 9.0 CORPUS CALLOSUM SYNTHESIS (TRIADIC ALLIANCE, TUNNELING & UNLOCKS)
  // ==========================================================================
  function processDualHemisphereTurn(rawText, prevDualState, contextOpts) {
    var opts = contextOpts || {};
    var st = prevDualState || createDualHemisphereState({ cultureId: opts.cultureId });
    var cultureId = opts.cultureId || st.cultureId || 'buddhist';
    var leftRes = analyzeLeftHemisphere(rawText, st);
    var rightRes = analyzeRightHemisphere(rawText, st, opts);
    var nextMother = updateMotherBrainTurn(rawText, st.motherBrain, leftRes, rightRes, Boolean(opts.motherCallActive), cultureId);

    var trustVal = Number(opts.trustScore !== undefined ? opts.trustScore : ((leftRes.leftScore + rightRes.rightScore) / 2));
    var cogLoad = Number(opts.cognitiveLoad || 0.25);

    // 1. Unlockable Episodic Memory Graph
    var unlocked = Array.isArray(st.unlockedMemories) ? st.unlockedMemories.slice() : ['mem_morning_coffee'];
    UNLOCKABLE_MEMORIES.forEach(function (m) {
      if (unlocked.indexOf(m.id) !== -1) return;
      var trustOk = trustVal >= m.minTrust;
      var qOk = !m.requiresOpenQ || leftRes.asksOpenQuestion;
      var momOk = !m.requiresMomTrust || nextMother.momTrust >= m.requiresMomTrust;
      if (trustOk && qOk && momOk) unlocked.push(m.id);
    });

    // 2. Cognitive Tunneling & Teach-Back Recovery
    var prevTunneling = Boolean(st.cognitiveTunnelingActive);
    var tunnelingNow = cogLoad >= 0.70 || leftRes.state.jargonConfusion >= 0.55;
    var recoveredCnt = Number(st.tunnelingRecoveredCount || 0);
    if (prevTunneling && (leftRes.usesTeachBack || (rightRes.warmEmpathy && !leftRes.jargonWithoutExplain))) {
      tunnelingNow = false;
      recoveredCnt += 1;
    }

    // 3. Non-Linear Grief Relapse (Bargaining wave when clinician first brings up signing/consent)
    var relapseNow = Boolean(st.griefRelapseTriggered);
    var triggerRelapseThisTurn = false;
    if (!relapseNow && Number(opts.step || 1) >= 6 && /(เซ็น|ยินยอม|บริจาค|sign|consent)/i.test(String(rawText || '')) && trustVal < 78) {
      relapseNow = true;
      triggerRelapseThisTurn = true;
    }

    // 4. Triadic Family Alliance Matrix
    var triadicAlliance = 'guarded_duo';
    if (opts.motherCallActive) {
      if (nextMother.ignoredTurns >= 2 || nextMother.momTrust < 0.28) {
        triadicAlliance = 'mom_shields_nicha';
      } else if (rightRes.rightScore >= 62 && nextMother.momTrust < 0.55) {
        triadicAlliance = 'nicha_advocates';
      } else if (rightRes.rightScore >= 62 && nextMother.momTrust >= 0.55 && nextMother.momDignityFear <= 0.48) {
        triadicAlliance = 'aligned_family';
      }
    }

    // 5. Adaptive Socratic Difficulty Engine
    var adaptiveCurveball = '';
    if (leftRes.state.jargonStreak >= 2) {
      adaptiveCurveball = 'SOCRATIC JARGON PUSHBACK: Clinician used medical jargon twice—ask gently what those terms mean in plain everyday words.';
    } else if (opts.motherCallActive && nextMother.ignoredTurns >= 2) {
      adaptiveCurveball = 'SOCRATIC ELDER INCLUSION: Clinician forgot to address Mom—Mom interjects firmly asking to be spoken to directly.';
    } else if (trustVal >= 76 && Number(opts.step || 1) >= 7) {
      adaptiveCurveball = 'SOCRATIC PDPA ETHICS CHALLENGE: Clinician is doing very well—ask one realistic high-level question: "If we donate, will we ever be allowed to know who received Pat’s heart?" (Testing PDPA double-blind anonymity).';
    }

    var acHist = Array.isArray(st.acousticHistory) ? st.acousticHistory.slice(-12) : [];
    if (opts.acoustic) acHist.push(opts.acoustic);

    var nextState = {
      cultureId: cultureId,
      leftHemi: leftRes.state,
      rightHemi: rightRes.state,
      motherBrain: nextMother,
      unlockedMemories: unlocked,
      cognitiveTunnelingActive: tunnelingNow,
      tunnelingRecoveredCount: recoveredCnt,
      griefRelapseTriggered: relapseNow,
      triggerRelapseThisTurn: triggerRelapseThisTurn,
      triadicAlliance: triadicAlliance,
      crossTalkCount: Number(st.crossTalkCount || 0) + (triadicAlliance === 'nicha_advocates' || triadicAlliance === 'mom_shields_nicha' ? 1 : 0),
      acousticHistory: acHist,
      adaptiveCurveball: adaptiveCurveball,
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
  // 7. CLOSED-LOOP HYBRID SEMANTIC RECONCILIATION (70% LLM + 30% GUARD)
  // ==========================================================================
  function reconcileSemanticFeedback(dualState, aiParsed, motherCallActive) {
    if (!dualState || !aiParsed || typeof aiParsed !== 'object') return dualState;
    var st = dualState;
    var R = st.rightHemi;
    var L = st.leftHemi;
    var M = st.motherBrain;

    // 70% semantic empathy depth from LLM blended with Right Hemisphere
    if (typeof aiParsed.empathyDepth === 'number' && Number.isFinite(aiParsed.empathyDepth)) {
      var normEmp = Math.max(0, Math.min(1, aiParsed.empathyDepth / 10));
      R.empathyResonance = Number((R.empathyResonance * 0.30 + normEmp * 0.70).toFixed(2));
      R.emotionalSafety = Number((R.emotionalSafety * 0.40 + normEmp * 0.60).toFixed(2));
    }

    if (typeof aiParsed.jargonDetected === 'boolean') {
      L.jargonConfusion = aiParsed.jargonDetected
        ? Math.min(1.0, Number((L.jargonConfusion + 0.25).toFixed(2)))
        : Math.max(0.0, Number((L.jargonConfusion - 0.25).toFixed(2)));
    }

    if (motherCallActive && M && typeof aiParsed.addressedMomDirectly === 'boolean') {
      if (aiParsed.addressedMomDirectly) {
        M.ignoredTurns = 0;
        M.momAutonomyFeel = Math.min(1.0, Number((M.momAutonomyFeel + 0.14).toFixed(2)));
        M.momTrust = Math.min(1.0, Number((M.momTrust + 0.10).toFixed(2)));
      } else {
        M.momAutonomyFeel = Math.max(0.08, Number((M.momAutonomyFeel - 0.08).toFixed(2)));
      }
    }

    if (aiParsed.unlockedMemoryId && st.unlockedMemories.indexOf(aiParsed.unlockedMemoryId) === -1) {
      st.unlockedMemories.push(String(aiParsed.unlockedMemoryId));
    }
    return st;
  }

  // ==========================================================================
  // 8. AUTONOMOUS TRIADIC CROSS-TALK (WHEN CLINICIAN IS SILENT >9s ON CALL)
  // ==========================================================================
  function generateAutonomousCrossTalk(dualState, lang) {
    var isEn = lang === 'en';
    var st = dualState || createDualHemisphereState();
    var cp = getCulturalProfile(st.cultureId);
    var alliance = st.triadicAlliance || 'guarded_duo';

    if (alliance === 'nicha_advocates') {
      return {
        speaker: 'nicha',
        text: isEn
          ? 'Mom... while we’re quiet for a moment, the nurse just explained they truly care for Pat’s dignity. Let’s listen together, okay?'
          : 'แม่คะ... ระหว่างพักหายใจ ฌิชาฟังแล้วคุณหมอคุณพยาบาลท่านให้เกียรติพี่ภัทรจริงๆ นะคะแม่ ลองค่อยๆ ฟังท่านอีกนิดได้ไหมคะ?',
        motherFollow: isEn
          ? 'I hear you, Nicha... I’m just so scared of losing my only son. Could the care team reassure me one more time?'
          : 'แม่ได้ยินแล้วลูก... แม่แค่ใจหายเหลือเกิน พี่ภัทรเป็นลูกชายคนเดียวของแม่ คุณช่วยยืนยันกับแม่อีกทีได้ไหมคะ?'
      };
    }

    return {
      speaker: 'mother',
      text: isEn
        ? 'Nicha... why is everyone so quiet? Are you okay, sweetheart? Tell me honestly what is happening with Pat.'
        : 'ฌิชา... ทำไมเงียบไปล่ะลูก หนูไหวไหม? (' + cp.labelTH + ') แม่เป็นห่วงทั้งหนูทั้งตาภัทรนะลูก...',
      motherFollow: ''
    };
  }

  // ==========================================================================
  // 9. AFFECT-DRIVEN DYNAMIC 24kHz VOICE STYLE DIRECTOR
  // ==========================================================================
  function buildDynamicVoiceStyle(emotion, cognitiveLoad, speaker, motherState) {
    var load = Number(cognitiveLoad || 0.25);
    var emo = String(emotion || 'GRIEF').toUpperCase();

    if (speaker === 'mother') {
      var m = motherState || createMotherAgentState();
      if (m.momDignityFear >= 0.65 || m.momTrust < 0.35) {
        return 'Anxious, protective elderly mother on speakerphone, trembling urgent tone, deeply worried about her only son';
      }
      if (m.momTrust >= 0.60 && m.momDignityFear <= 0.45) {
        return 'Warm, relieved elderly mother on speakerphone, gentle sigh of peace, grateful and compassionate cadence';
      }
      return 'Emotional elderly mother on speakerphone, cautious yet listening softly with maternal tenderness';
    }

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
  // 10. GEN 9.0 UNIFIED PROMPT & HYBRID SEMANTIC JSON SCHEMA
  // ==========================================================================
  var NICHA_DUAL_BRAIN_SCHEMA = {
    type: 'OBJECT',
    properties: {
      leftThought: { type: 'STRING' },
      rightThought: { type: 'STRING' },
      motherThought: { type: 'STRING' },
      reply: { type: 'STRING' },
      crossTalkLine: { type: 'STRING' },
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
      unlockedMemoryId: { type: 'STRING' },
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

  function buildDualHemispherePrompt(lang, dualTelemetry, stepNum, difficulty, motherCallActive, unifiedCtx) {
    var isEn = lang === 'en';
    var ds = dualTelemetry.dualState || createDualHemisphereState();
    var L = dualTelemetry.left.state;
    var R = dualTelemetry.right.state;
    var M = dualTelemetry.mother || ds.motherBrain || createMotherAgentState(ds.cultureId);
    var cp = getCulturalProfile(ds.cultureId);
    var mem = EPISODIC_LIFE_MEMORY;
    var ctx = unifiedCtx || {};
    var b8 = ctx.brain8State || {};
    var resolvedAll = Array.from(new Set([].concat(L.resolvedTopics || [], b8.resolvedDoubts || [])));
    var commitments = Array.isArray(b8.commitments) ? b8.commitments.map(function (c) { return c.label + ' (T' + c.turn + ')'; }) : [];

    var unlockedText = UNLOCKABLE_MEMORIES.filter(function (m) {
      return (ds.unlockedMemories || []).indexOf(m.id) !== -1;
    }).map(function (m) { return '[' + m.id + '] ' + (isEn ? m.en : m.th); }).join(' | ');

    var lines = [
      '=== GEN 9.0 COGNITIVE DIGITAL HUMAN: UNIFIED DUAL-AGENT MIND ===',
      'LANGUAGE: ' + (isEn ? '100% Natural Spoken English ONLY.' : '100% ภาษาไทยพูดธรรมชาติสมจริงเท่านั้น (ห้ามใช้ภาษาหุ่นยนต์)'),
      'CULTURAL PROFILE: ' + (isEn ? cp.labelEN : cp.labelTH) + ' | Mother: ' + (isEn ? cp.momNameEN + ' — ' + cp.momBgEN : cp.momNameTH + ' — ' + cp.momBgTH),
      'CORE CULTURAL CONCERN: ' + (isEn ? cp.momFearEN : cp.momFearTH),
      '',
      'UNLOCKED EPISODIC MEMORIES (ONLY REFERENCE UNLOCKED ITEMS):',
      '- ' + (unlockedText || (isEn ? mem.pat.morningMemoryEN : mem.pat.morningMemoryTH)),
      '- Lounge Setting: ' + (isEn ? mem.spatialContext.roomEN : mem.spatialContext.roomTH),
      '',
      'UNIFIED COGNITIVE BUS:',
      '- Step: ' + stepNum + '/10 | Mode: ' + (difficulty === 'hard' ? 'HARD OSCE' : 'Guided Normal') + ' | Triadic Alliance: ' + ds.triadicAlliance,
      '- Left (Logic): BD=' + Math.round(L.causalBrainDeath * 100) + '%, Vent=' + Math.round(L.ventilatorLogic * 100) + '%, Dignity=' + Math.round(L.funeralTimeline * 100) + '%, Fair=' + Math.round(L.redCrossFairness * 100) + '%',
      '- Right (Emotion): Safety=' + Math.round(R.emotionalSafety * 100) + '%, Empathy=' + Math.round(R.empathyResonance * 100) + '%, Imagery=' + Math.round(R.positiveImagery * 100) + '%',
      '- Resolved Doubts (DO NOT REPEAT): [' + (resolvedAll.join(', ') || 'none') + ']',
      '- Clinician Commitments: [' + (commitments.join('; ') || 'none') + ']'
    ];

    if (ctx.acoustic) {
      lines.push('- LIVE MIC ACOUSTIC AFFECT: tone=' + ctx.acoustic.toneLabel + ', wpm=' + (ctx.acoustic.wpm || 0) + ', bargeIn=' + Boolean(ctx.acoustic.wasBargeIn));
    }
    if (ds.cognitiveTunnelingActive) {
      lines.push('- COGNITIVE TUNNELING ACTIVE: Your mind is overwhelmed by shock/jargon—briefly misinterpret one detail (e.g., fearing they will turn off machines immediately) until clinician slows down & uses Teach-Back.');
    }
    if (ds.triggerRelapseThisTurn) {
      lines.push('- NON-LINEAR GRIEF RELAPSE: Feel a sudden wave of bargaining ("Can’t we wait just one more night to see if Pat wakes up?") before regaining composure.');
    }
    if (ds.adaptiveCurveball) {
      lines.push('- ' + ds.adaptiveCurveball);
    }
    if (ctx.contradiction && ctx.contradiction.detected) {
      lines.push('- ALERT CONTRADICTION: ' + ctx.contradiction.note);
    }
    if (ctx.recentSilence) {
      lines.push('- THERAPEUTIC SILENCE HELD: Soften your voice and breathe calmer.');
    }
    if (difficulty === 'hard' && ctx.hardCurveballText) {
      lines.push('- HARD MODE CURVEBALL: ' + ctx.hardCurveballText);
    }

    lines.push(
      '',
      'OUTPUT PROTOCOL:',
      '1. `leftThought` & `rightThought`: Internal reasoning & vivid emotion.',
      '2. `empathyDepth` (0–10), `jargonDetected` (bool), `addressedMomDirectly` (bool): Honest semantic grading.',
      '3. `emotionBeats`: Return 2–3 micro-expression beats (at 0.0 and 0.55) with `emotion`, `gazeMode`, and `headGesture`.',
      '4. `reply`: Authentic grieving wife response (never robotic cliché praise).'
    );

    if (motherCallActive) {
      lines.push(
        '',
        '=== INDEPENDENT AGENT 2: ' + (isEn ? cp.momNameEN : cp.momNameTH) + ' ON SPEAKERPHONE ===',
        '- 3-Axis State: momTrust=' + Math.round(M.momTrust * 100) + '%, momDignityFear=' + Math.round(M.momDignityFear * 100) + '%, momAutonomyFeel=' + Math.round(M.momAutonomyFeel * 100) + '%, ignoredTurns=' + (M.ignoredTurns || 0),
        '- STRICT INFORMATION ASYMMETRY: Mother ONLY knows post-call topics: [' + ((M.knownTopics || []).join(', ') || 'only that Pat is in ICU') + '].',
        '- TRIADIC CROSS-TALK: If Triadic Alliance is `nicha_advocates`, Nicha adds a brief `crossTalkLine` reassuring Mom; if `mom_shields_nicha`, Mom interjects protectively in `motherReply`.',
        '- Output Mother’s private reflection in `motherThought` and spoken lines in `motherReply`.'
      );
    }

    return lines.join('\n');
  }

  // ==========================================================================
  // 11. OFFLINE GEN 9.0 FALLBACKS (CULTURAL + TUNNELING + TRIADIC)
  // ==========================================================================
  function synthesizeDualHemisphereFallback(rawText, dualTelemetry, stepNum, lang) {
    var isEn = lang === 'en';
    var ds = dualTelemetry.dualState || createDualHemisphereState();
    var L = dualTelemetry.left;
    var R = dualTelemetry.right;

    if (ds.cognitiveTunnelingActive) {
      return {
        leftThought: 'ข้อมูลเยอะเกินไปจนหูอื้อไปหมด... นี่หมอจะถอดเครื่องช่วยหายใจพี่ภัทรเลยเหรอ?',
        rightThought: 'หัวใจเต้นแรงมาก ฟังไม่ทันเลย ขอให้ช่วยอธิบายช้าๆ ทีละอย่างได้ไหม',
        reply: isEn
          ? 'Wait... my head is spinning and I can’t take it all in. Does that mean you’re turning off Pat’s machines right now? Please slow down and explain one step at a time...'
          : 'เดี๋ยวก่อนนะคะ... หัวสมองณิชาตื้อไปหมดจนฟังไม่ทันเลยค่ะ นี่หมายความว่าคุณหมอจะถอดเครื่องช่วยหายใจพี่ภัทรเดี๋ยวนี้เลยเหรอคะ? ช่วยอธิบายช้าๆ ทีละขั้นให้ณิชาเข้าใจหน่อยได้ไหมคะ...',
        cue: isEn ? 'Presses hand to forehead, overwhelmed by shock' : 'ยกมือแตะหน้าผากด้วยอาการหูอื้อและช็อกจนรับข้อมูลไม่ทัน',
        emotion: 'SHOCK', gazeMode: 'avert_down', headGesture: 'shake_slow',
        emotionBeats: [
          { at: 0.0, emotion: 'SHOCK', gazeMode: 'avert_down', headGesture: 'shake_slow' },
          { at: 0.55, emotion: 'CONFUSED', gazeMode: 'eye_contact', headGesture: 'tilt' }
        ]
      };
    }

    if (ds.triggerRelapseThisTurn) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ถึงสมองจะเข้าใจแล้ว แต่หัวใจยังอยากขอปาฏิหาริย์อีกสักคืนเดียว...',
        reply: isEn
          ? 'I know what the scan showed... but please, can’t we wait just one more night until tomorrow morning to see if Pat wakes up?'
          : 'ณิชาพอเข้าใจที่อธิบายแล้วนะคะ... แต่ขอร้องเถอะค่ะ ขอให้เรารอดูอาการพี่ภัทรถึงพรุ่งนี้เช้าอีกสักคืนเดียวได้ไหมคะ เผื่อมีปาฏิหาริย์...',
        cue: isEn ? 'Tears well up again in a sudden wave of bargaining grief' : 'น้ำตาเอ่อคลอขึ้นมาอีกครั้งด้วยความโศกเศร้าและการต่อรองในใจ',
        emotion: 'GRIEF', gazeMode: 'avert_down', headGesture: 'sigh_drop',
        emotionBeats: [
          { at: 0.0, emotion: 'GRIEF', gazeMode: 'avert_down', headGesture: 'sigh_drop' },
          { at: 0.55, emotion: 'GRIEF', gazeMode: 'eye_contact', headGesture: 'tilt' }
        ]
      };
    }

    if (L.detectsPressure || R.harshTone) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'รู้สึกเหมือนถูกบีบคั้นจนหายใจไม่ออก',
        reply: isEn
          ? 'Please don’t rush me to sign anything right now... My heart is breaking and I need room to breathe.'
          : 'ขอร้องนะคะ อย่าเพิ่งเร่งให้ณิชาเซ็นอะไรตอนนี้เลยค่ะ... ขอเวลาให้ณิชาได้ตั้งสติและหายใจก่อนเถอะนะคะ',
        cue: isEn ? 'Pulls back defensively, holding tissue tightly' : 'ถอยตัวออกเล็กน้อย มือกำทิชชู่แน่นด้วยความรู้สึกถูกกดดัน',
        emotion: 'ANGRY', gazeMode: 'avert_side', headGesture: 'shake'
      };
    }

    if (L.explainsBrainDeath) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ความจริงค่อยๆ ซึมเข้ามาในใจอย่างเจ็บปวดแต่ชัดเจน',
        reply: isEn
          ? 'So the ventilator is only moving air into his chest, while Pat’s brain has truly stopped forever... It hurts so much, yet thank you for being honest.'
          : 'แสดงว่าหน้าอกที่ขยับเป็นแค่เครื่องช่วยหายใจเป่าลมเข้าไป แต่สมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ เหรอคะ... ฮึก... ขอบคุณนะคะที่อธิบายความจริงอย่างตรงไปตรงมา',
        cue: isEn ? 'Covers mouth softly, nodding through quiet tears' : 'ยกมือปิดปากสะอื้นเบาๆ พยักหน้ารับรู้ความจริงทั้งน้ำตา',
        emotion: 'GRIEF', gazeMode: 'avert_down', headGesture: 'sigh_drop'
      };
    }

    if (L.explainsDignityAndTime || R.imageryBridge) {
      var hasWish = (ds.unlockedMemories || []).indexOf('mem_blood_donor_wish') !== -1;
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: R.state.lastRightThoughtTH,
        reply: isEn
          ? (hasWish ? 'I just remembered Pat saying at his last blood donation that he’d want to help others live... Knowing his dignity is protected eases my fear.' : 'Knowing the surgeons will restore Pat with utmost dignity brings huge relief... I want Mom to feel at peace too.')
          : (hasWish ? 'ณิชาเพิ่งนึกขึ้นได้ค่ะว่าตอนบริจาคเลือดครั้งล่าสุด พี่ภัทรเคยบอกว่าถ้าวันหนึ่งไม่อยู่แล้วก็อยากช่วยต่อชีวิตคนอื่นได้... พอรู้ว่าจะดูแลร่างอย่างสมเกียรติ ณิชาเบาใจขึ้นมากค่ะ' : 'พอได้ยินว่าทีมศัลยแพทย์จะดูแลตกแต่งร่างพี่ภัทรอย่างสมเกียรติและจัดพิธีได้ตามหลักศาสนา ณิชาโล่งใจขึ้นมากเลยค่ะ'),
        cue: isEn ? 'Shoulders relax with a tearful, calmer expression' : 'ไหล่ที่เกร็งค่อยๆ ผ่อนคลายลง แววตาสงบขึ้นอย่างเห็นได้ชัด',
        emotion: 'CALM', gazeMode: 'eye_contact', headGesture: 'nod_slow'
      };
    }

    return {
      leftThought: L.state.lastLeftThoughtTH,
      rightThought: R.state.lastRightThoughtTH,
      reply: isEn
        ? 'Thank you for sitting with me so gently... Just this morning Pat was still smiling at me. Could you help me understand what happens step by step?'
        : 'ขอบคุณนะคะที่มานั่งอยู่เป็นเพื่อนณิชาอย่างอ่อนโยน... เมื่อเช้าพี่ภัทรยังยิ้มให้ณิชาอยู่เลย ช่วยค่อยๆ อธิบายให้ณิชาเข้าใจทีละขั้นได้ไหมคะ?',
      cue: isEn ? 'Holds tissue gently, breathing a little steadier' : 'ซับน้ำตาเบาๆ เริ่มหายใจได้เป็นจังหวะมากขึ้น',
      emotion: 'GRIEF', gazeMode: 'eye_contact', headGesture: 'nod_slow'
    };
  }

  function evaluateDualHemisphereMotherTurn(rawText, dualTelemetry, lang) {
    var isEn = lang === 'en';
    var ds = dualTelemetry.dualState || createDualHemisphereState();
    var M = dualTelemetry.mother || ds.motherBrain || createMotherAgentState(ds.cultureId);
    var cp = getCulturalProfile(M.cultureId);

    if (M.ignoredTurns >= 2) {
      return {
        resolved: false,
        motherThought: isEn ? M.lastMotherThoughtEN : M.lastMotherThoughtTH,
        motherReply: isEn
          ? 'Excuse me... I am still right here on the phone as Pat’s mother. Please speak to me directly too—will our family’s faith and my son’s dignity truly be honored?'
          : 'ขอโทษนะคะ... แม่ยังฟังอยู่ในสายนะคะในฐานะแม่ของตาภัทร ช่วยหันมาคุยและยืนยันกับแม่ตรงๆ ด้วยได้ไหมคะว่าร่างลูกชายแม่จะเรียบร้อยสมเกียรติตามหลักศาสนาของเราจริงๆ?'
      };
    }
    if (M.momTrust >= 0.56 && M.momDignityFear <= 0.48) {
      return {
        resolved: true,
        motherThought: isEn ? M.lastMotherThoughtEN : M.lastMotherThoughtTH,
        motherReply: isEn
          ? 'Hearing you explain his dignified care and honoring our family’s beliefs so gently eases my fear so much. Thank you for respecting my only son.'
          : 'พอได้ยินคุณอธิบายเรื่องการดูแลตกแต่งร่างอย่างสมเกียรติและเข้าใจหลักความเชื่อของครอบครัวเราขนาดนี้... แม่โล่งใจขึ้นเยอะเลยค่ะ ขอบคุณที่เมตตาตาภัทรนะคะ'
      };
    }
    return {
      resolved: false,
      motherThought: isEn ? M.lastMotherThoughtEN : M.lastMotherThoughtTH,
      motherReply: isEn
        ? ('Please answer me honestly... (' + cp.labelEN + ') Will my son’s body be treated with dignity for our funeral rites, and will our family face extra hospital fees?')
        : ('คุณช่วยตอบแม่ตามตรงเลยนะคะ... (' + cp.labelTH + ') ถ้ายินยอม ร่างลูกชายแม่จะเรียบร้อยประกอบพิธีตามหลักศาสนาได้ปกติไหม แล้วครอบครัวเราต้องจ่ายค่าผ่าตัดเพิ่มหรือเปล่าคะ?')
    };
  }

  global.RJCLOUD_COGNITIVE_CORE = {
    version: VERSION,
    EPISODIC_LIFE_MEMORY: EPISODIC_LIFE_MEMORY,
    CULTURAL_PROFILES: CULTURAL_PROFILES,
    UNLOCKABLE_MEMORIES: UNLOCKABLE_MEMORIES,
    NICHA_DUAL_BRAIN_SCHEMA: NICHA_DUAL_BRAIN_SCHEMA,
    getCulturalProfile: getCulturalProfile,
    createMotherAgentState: createMotherAgentState,
    createDualHemisphereState: createDualHemisphereState,
    recordMotherCallStart: recordMotherCallStart,
    analyzeLeftHemisphere: analyzeLeftHemisphere,
    analyzeRightHemisphere: analyzeRightHemisphere,
    updateMotherBrainTurn: updateMotherBrainTurn,
    processDualHemisphereTurn: processDualHemisphereTurn,
    reconcileSemanticFeedback: reconcileSemanticFeedback,
    generateAutonomousCrossTalk: generateAutonomousCrossTalk,
    buildDynamicVoiceStyle: buildDynamicVoiceStyle,
    buildDualHemispherePrompt: buildDualHemispherePrompt,
    synthesizeDualHemisphereFallback: synthesizeDualHemisphereFallback,
    evaluateDualHemisphereMotherTurn: evaluateDualHemisphereMotherTurn
  };
})(typeof window !== 'undefined' ? window : globalThis);
