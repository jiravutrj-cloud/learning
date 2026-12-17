/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — AI Skill Lab Gen 9.0 (Cognitive Digital Human Core)
 * File   : skilllab-cognitive-core.js (v2027.282 • 100% Complete Self-Contained)
 * Export : window.RJCLOUD_COGNITIVE_CORE
 * Role   : Dual-Hemisphere Mind (Khun Nicha) + Independent Mother Agent
 *          - Blind-ICU Opening (Both Nicha & Mom start knowing ONLY Pat is in ICU)
 *          - Clinician Name & Role Recognition (addresses learner naturally once introduced)
 *          - 4 Cultural & Religious Profiles (Buddhist, Muslim, Thai-Chinese, Christian)
 *          - Unlockable Episodic Memories, Cognitive Tunneling, Grief Relapse,
 *            Triadic Cross-Talk, Acoustic Affect & Closed-Loop 70/30 Semantic Sync
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.283-gen9-slow-gentle-voice-pacing';

  var CULTURAL_PROFILES = {
    buddhist: {
      id: 'buddhist',
      labelTH: 'ไทยพุทธ (มาตรฐาน)',
      labelEN: 'Thai Buddhist (Default)',
      momNameTH: 'คุณแม่มาลี (61 ปี)',
      momNameEN: 'Mother Malee (61)',
      momBgTH: 'ข้าราชการครูเกษียณ รักลูกชายคนเดียวมาก ห่วงพิธีรดน้ำศพ ความสมบูรณ์ของร่าง และความเชื่อเรื่องชาติหน้าไม่ครบ 32',
      momBgEN: 'Retired schoolteacher deeply devoted to her only son; worries about funeral dignity and bodily completeness in the next life.',
      momFearTH: 'ห่วงพิธีรดน้ำศพ ความสมบูรณ์ของร่าง และชาติหน้าไม่ครบ 32',
      momFearEN: 'Fears funeral disfigurement and bodily completeness in the next life.',
      momOpeningTH: 'ฮัลโหลฌิชา! แม่เองนะลูก แม่เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU แม่กำลังรีบเดินทางไปโรงพยาบาล... ตอนนี้ลูกแม่เป็นยังไงบ้างลูก ปลอดภัยแล้วใช่ไหม?',
      momOpeningEN: 'Hello Nicha, it’s Mom! I just heard Pat was in an accident and is in the ICU—I’m rushing to the hospital right now. How is my son? Is he going to be okay?',
      reassureRegex: /(รดน้ำศพ|ตกแต่งร่าง|สมเกียรติ|มหาทาน|กุศล|บุญใหญ่|ไม่ครบ\s*32|พิธีทางศาสนา|dignity|funeral|merit|restore)/i
    },
    muslim: {
      id: 'muslim',
      labelTH: 'ไทยมุสลิม (อิสลาม)',
      labelEN: 'Thai Muslim (Islamic)',
      momNameTH: 'มะห์ฮาลีมะห์ (60 ปี)',
      momNameEN: 'Mother Halimah (60)',
      momBgTH: 'คุณแม่ชาวไทยมุสลิม กังวลเรื่องการประกอบพิธีฝังศพ (ญะนาซะห์) ให้เร็วที่สุดภายใน 24 ชม. และความถูกต้องตามหลักศาสนาอิสลาม (ฟัตวา)',
      momBgEN: 'Devout Thai Muslim mother worried about prompt Janazah burial within 24 hours and Islamic Fatwa permissibility.',
      momFearTH: 'กังวลเรื่องต้องประกอบพิธีฝังศพ (ญะนาซะห์) ภายใน 24 ชม. และหลักศาสนาอิสลาม',
      momFearEN: 'Worries about Janazah burial within 24 hours and Islamic Fatwa permissibility.',
      momOpeningTH: 'อัสสลามุอะลัยกุม ฌิชา! มะห์เองนะลูก มะห์เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU มะห์ตกใจมากกำลังรีบไปโรงพยาบาล... ตอนนี้ตาภัทรเป็นยังไงบ้างลูก?',
      momOpeningEN: 'Assalamu Alaikum Nicha, it’s Mom! I just heard Pat had an accident and is in the ICU—I’m rushing over right now. Please tell me how my son is doing!',
      reassureRegex: /(24\s*ชั่วโมง|ฝังศพ|ญะนาซะห์|ฟัตวา|จุฬาราชมนตรี|อัลลอฮ์|หลักอิสลาม|ช่วยชีวิตมนุษย์|janazah|24\s*hours|fatwa|islam|burial)/i
    },
    chinese: {
      id: 'chinese',
      labelTH: 'ไทยเชื้อสายจีน',
      labelEN: 'Thai-Chinese Family',
      momNameTH: 'ม้าเหม่ยหลิง (63 ปี)',
      momNameEN: 'Mother Meiling (63)',
      momBgTH: 'คุณแม่ครอบครัวไทยเชื้อสายจีน ยึดมั่นความกตัญญู การรักษาสรีระที่พ่อแม่ให้มา และต้องปรึกษาญาติผู้ใหญ่ (อากงอาม่า) ก่อนตัดสินใจ',
      momBgEN: 'Thai-Chinese mother valuing filial piety, bodily wholeness, and consensus with senior elders before any decision.',
      momFearTH: 'กังวลเรื่องความกตัญญู การรักษาสรีระ และการปรึกษาอากงอาม่า',
      momFearEN: 'Concerned about filial piety, bodily preservation, and consulting senior elders.',
      momOpeningTH: 'ฮัลโหลฌิชา! ม้าเองนะลูก ม้าเพิ่งรู้ข่าวว่าอาภัทรประสบอุบัติเหตุเข้าห้อง ICU ม้ากำลังนั่งรถรีบไปโรงพยาบาล... ตอนนี้อาภัทรอาการเป็นยังไงบ้างลูก หมอว่ายังไงบ้าง?',
      momOpeningEN: 'Hello Nicha, it’s Mom! I just heard Pat had an accident and is in the ICU—I’m on my way to the hospital. How is Pat doing?',
      reassureRegex: /(กตัญญู|อากง|อาม่า|ญาติผู้ใหญ่|ตกแต่งร่าง|สมเกียรติ|พิธีเคารพศพ|ช่วยชีวิต|filial|elders|family\s*consensus|dignity|restore)/i
    },
    christian: {
      id: 'christian',
      labelTH: 'สากล / คริสต์',
      labelEN: 'International / Christian',
      momNameTH: 'คุณแม่มาเรีย (61 ปี)',
      momNameEN: 'Mother Maria (61)',
      momBgTH: 'คุณแม่คริสต์ชน รักลูกชายมาก กังวลเรื่องความเจ็บปวด พิธีไว้อาลัยเปิดโลง และการส่งมอบความรักเพื่อนมนุษย์ (Gift of Life)',
      momBgEN: 'Christian mother deeply concerned about pain, open-casket memorial dignity, and honoring his compassionate spirit.',
      momFearTH: 'ห่วงความเจ็บปวด พิธีไว้อาลัยเปิดโลง และการเคารพเจตนารมณ์ลูกชาย',
      momFearEN: 'Worries about pain, open-casket memorial dignity, and honoring his wishes.',
      momOpeningTH: 'ฮัลโหลฌิชา แม่เองนะลูก แม่เพิ่งทราบข่าวว่าพี่ภัทรประสบอุบัติเหตุอยู่ห้อง ICU แม่กำลังอธิษฐานและรีบเดินทางไปหา... ตอนนี้พี่ภัทรเป็นยังไงบ้างลูก?',
      momOpeningEN: 'Hello Nicha, it’s Mom! I just heard Pat was in an accident and is in the ICU—I’m praying and rushing to the hospital right now. How is Pat doing?',
      reassureRegex: /(ไม่เจ็บปวด|เปิดโลง|พิธีไว้อาลัย|ความรักเพื่อนมนุษย์|ของขวัญแห่งชีวิต|gift\s*of\s*life|open\s*casket|no\s*pain|memorial|dignity)/i
    }
  };

  var UNLOCKABLE_MEMORIES = [
    {
      id: 'mem_morning_coffee',
      minTrust: 0,
      th: 'เมื่อเช้าพี่ภัทรยังชงกาแฟและยิ้มโบกมือให้ณิชาหน้าประตูบ้านอยู่เลย',
      en: 'Just this morning Pat made coffee and smiled waving goodbye at our front door.'
    },
    {
      id: 'mem_blood_donor_wish',
      minTrust: 64,
      th: 'ครั้งล่าสุดที่ไปบริจาคเลือดด้วยกัน พี่ภัทรเคยพูดว่าถ้าวันหนึ่งไม่อยู่แล้วก็อยากให้ร่างกายช่วยต่อชีวิตคนอื่นได้',
      en: 'At our last blood donation together, Pat once said if he ever passed away, he would want his body to help others live.'
    },
    {
      id: 'mem_mom_pride',
      minTrust: 78,
      th: 'คุณแม่จำได้ว่าพี่ภัทรเป็นลูกชายที่ชอบแบ่งปันและดูแลทุกคนในบ้านมาตั้งแต่เด็ก',
      en: 'Mom remembers how Pat has always been a generous son who loved caring for everyone around him.'
    }
  ];

  function getCulturalProfile(cultureId) {
    return CULTURAL_PROFILES[cultureId] || CULTURAL_PROFILES.buddhist;
  }

  function createMotherAgentState(cultureId) {
    var cp = getCulturalProfile(cultureId);
    return {
      cultureId: cp.id,
      activeOnSpeakerphone: false,
      joinedAtTurn: 0,
      momTrust: 0.24,
      momDignityFear: 0.82,
      momAutonomyFeel: 0.36,
      heardRecapSummary: '',
      learnedTopics: [],
      addressedCount: 0,
      ignoredStreak: 0,
      lastMotherThoughtTH: 'แม่เพิ่งได้ข่าวว่าตาภัทรประสบอุบัติเหตุอยู่ห้อง ICU ขอให้ลูกชายแม่ปลอดภัยด้วยเถอะ!',
      lastMotherThoughtEN: 'I just heard Pat had an accident and is in the ICU—please let my son be safe!'
    };
  }

  function createDualHemisphereState(opts) {
    var o = opts || {};
    var cultureId = (o.cultureId && CULTURAL_PROFILES[o.cultureId]) ? o.cultureId : 'buddhist';
    return {
      cultureId: cultureId,
      clinicianIdentity: {
        introduced: false,
        name: '',
        titleTH: '',
        titleEN: '',
        addressTH: 'คุณ',
        addressEN: 'you'
      },
      leftHemi: {
        causalBrainDeath: 0.05,
        ventilatorLogic: 0.08,
        funeralTimeline: 0.12,
        redCrossFairness: 0.15,
        logicalConsistency: 0.85,
        jargonConfusion: 0.0,
        jargonStreak: 0,
        pendingTopic: 'icu_accident_status',
        resolvedTopics: [],
        lastLeftThoughtTH: 'เจ้าหน้าที่เพิ่งโทรบอกว่าพี่ภัทรประสบอุบัติเหตุอยู่ห้อง ICU ตอนนี้อาการเป็นยังไงบ้าง ปลอดภัยแล้วใช่ไหม?',
        lastLeftThoughtEN: 'Someone just called saying Pat was in an accident in the ICU—is he safe? What is happening?'
      },
      rightHemi: {
        emotionalSafety: 0.28,
        empathyResonance: 0.25,
        positiveImagery: 0.15,
        spatialComfort: 0.35,
        motherEmotionalBond: 0.24,
        activeMemoryAnchor: 'mem_morning_coffee',
        lastRightThoughtTH: 'ใจสั่นไปหมดแล้ว... เมื่อเช้าพี่ภัทรยังยิ้มโบกมือให้ณิชาหน้าประตูอยู่เลย ขอให้พี่ภัทรไม่เป็นอะไรนะ',
        lastRightThoughtEN: 'My heart is racing... Pat was just smiling at the door this morning. Please let him be okay.'
      },
      motherBrain: createMotherAgentState(cultureId),
      unlockedMemories: ['mem_morning_coffee'],
      cognitiveTunnelingActive: false,
      tunnelingRecoveredCount: 0,
      griefRelapseTriggered: false,
      triggerRelapseThisTurn: false,
      triadicAlliance: 'guarded_duo',
      crossTalkCount: 0,
      acousticHistory: [],
      adaptiveCurveball: '',
      turnCount: 0,
      lastIntegratedStyle: 'balanced'
    };
  }

  /**
   * Extracts clinician's self-introduced name and/or professional title (TH & EN)
   * so Khun Nicha and Mother address the learner accurately throughout the session.
   */
  function extractClinicianIdentity(rawText, prevIdentity) {
    var cur = Object.assign({
      introduced: false,
      name: '',
      titleTH: '',
      titleEN: '',
      addressTH: 'คุณ',
      addressEN: 'you'
    }, prevIdentity || {});

    var text = String(rawText || '').trim();
    if (!text) return cur;

    var detectedTitleTH = cur.titleTH;
    var detectedTitleEN = cur.titleEN;
    var detectedName = cur.name;

    if (/(?:ผม|ดิฉัน|ฉัน|หนู|กระผม|เป็น|คือ)?\s*(?:นพ\.|พญ\.|คุณหมอ|หมอ|แพทย์)/i.test(text)) {
      detectedTitleTH = 'คุณหมอ';
      detectedTitleEN = 'Doctor';
    } else if (/(?:ผม|ดิฉัน|ฉัน|หนู|เป็น|คือ)?\s*(?:พว\.|คุณพยาบาล|พยาบาลผู้ประสานงาน|พยาบาล|TC\b)/i.test(text)) {
      detectedTitleTH = 'คุณพยาบาล';
      detectedTitleEN = 'Nurse';
    } else if (/(?:ผู้ประสานงาน|นักสังคมสงเคราะห์|เภสัชกร|เจ้าหน้าที่ประสานงาน)/i.test(text)) {
      detectedTitleTH = 'คุณเจ้าหน้าที่';
      detectedTitleEN = 'Coordinator';
    } else if (/\b(?:dr\.?|doctor|physician)\b/i.test(text)) {
      detectedTitleTH = 'คุณหมอ';
      detectedTitleEN = 'Dr.';
    } else if (/\b(?:nurse|rn\b|transplant\s*coordinator|coordinator)\b/i.test(text)) {
      detectedTitleTH = 'คุณพยาบาล';
      detectedTitleEN = 'Nurse';
    }

    var thNameMatch =
      text.match(/(?:ชื่อ|ดิฉัน|ผม|กระผม|หนู|ฉัน)\s*(?:นพ\.|พญ\.|พว\.|คุณหมอ|หมอ|แพทย์|คุณพยาบาล|พยาบาล)?\s*([ก-๙]{2,18})(?:\s|$|ค่ะ|ครับ|นะ|เป็น|จาก|อยู่)/) ||
      text.match(/(?:นพ\.|พญ\.|พว\.|คุณหมอ|หมอ|พยาบาล)\s*([ก-๙]{2,16})(?:\s|$|ค่ะ|ครับ|นะ|เป็น|จาก|อยู่)/);

    if (thNameMatch && thNameMatch[1]) {
      var candTH = thNameMatch[1].trim();
      var stopWordsTH = /^(เป็น|คือ|อยู่|ดูแล|ประสานงาน|พยาบาล|แพทย์|หมอ|เจ้าหน้าที่|ทีม|ของ|โรงพยาบาล|ราชวิถี|ขอ|อยาก|มา|สวัสดี|ยินดี|เสียใจ|เข้าใจ)$/;
      if (!stopWordsTH.test(candTH)) detectedName = candTH;
    }

    if (!detectedName) {
      var enMatch =
        text.match(/(?:my name is|i am|i'm|this is)\s+(?:dr\.?\s+|doctor\s+|nurse\s+)?([A-Z][a-z]{1,18})/i) ||
        text.match(/\b(?:Dr\.|Nurse)\s+([A-Z][a-z]{1,18})/);
      if (enMatch && enMatch[1]) {
        var candEN = enMatch[1].trim();
        var stopEN = /^(a|an|the|here|sorry|calling|from|with|nurse|doctor|physician|coordinator|very|so)$/i;
        if (!stopEN.test(candEN)) detectedName = candEN;
      }
    }

    if (detectedTitleTH || detectedName) {
      cur.introduced = true;
      cur.titleTH = detectedTitleTH;
      cur.titleEN = detectedTitleEN;
      cur.name = detectedName;

      if (detectedTitleTH && detectedName) {
        cur.addressTH = (detectedTitleTH === 'คุณเจ้าหน้าที่' ? 'คุณ' : detectedTitleTH) + detectedName;
      } else if (detectedTitleTH) {
        cur.addressTH = detectedTitleTH;
      } else if (detectedName) {
        cur.addressTH = 'คุณ' + detectedName;
      }

      if (detectedTitleEN && detectedName) {
        cur.addressEN = detectedTitleEN + ' ' + detectedName;
      } else if (detectedTitleEN) {
        cur.addressEN = detectedTitleEN;
      } else if (detectedName) {
        cur.addressEN = detectedName;
      }
    }
    return cur;
  }

  function recordMotherCallStart(dualState, turnNumber, recapSummary, learnedTopics) {
    var ds = dualState || createDualHemisphereState();
    var m = Object.assign(createMotherAgentState(ds.cultureId), ds.motherBrain || {});
    m.activeOnSpeakerphone = true;
    m.joinedAtTurn = Number(turnNumber || ds.turnCount || 1);
    m.heardRecapSummary = String(recapSummary || '').trim();
    m.learnedTopics = Array.isArray(learnedTopics) ? learnedTopics.slice(0, 8) : ['icu_accident_recap'];
    m.ignoredStreak = 0;
    ds.motherBrain = m;
    return ds;
  }

  function analyzeLeftHemisphere(rawText, dualState) {
    var t = String(rawText || '').trim();
    var prev = (dualState && dualState.leftHemi) ? dualState.leftHemi : createDualHemisphereState().leftHemi;
    var next = Object.assign({}, prev);

    var explainsBrainDeath = /(ก้านสมอง|สมองตายถาวร|สมองหยุดทำงานถาวร|เสียชีวิตถาวร|ไม่ใช่โคม่า|เครื่องช่วยหายใจ|เป่าลม|ไม่ฟื้น|brain\s*death|brainstem|permanent(ly)?\s*dead|ventilator|not\s*a?\s*coma)/i.test(t);
    var explainsDignityAndTime = /(ตกแต่งร่าง|สมเกียรติ|รดน้ำศพ|ฝังศพ|24\s*ชั่วโมง|พิธีทางศาสนา|ไม่เสียรูป|restore|dignity|funeral|janazah|burial|open\s*casket)/i.test(t);
    var explainsFairness = /(สภากาชาด|ไม่มีค่าใช้จ่าย|ฟรี|ไม่เสียเงิน|โปร่งใส|คิวกลาง|red\s*cross|zero\s*cost|no\s*extra\s*cost|transparent|waiting\s*list)/i.test(t);
    var detectsPressure = /(รีบเซ็น|บังคับ|เดี๋ยวอวัยวะเสื่อม|ต้องตัดสินใจเดี๋ยวนี้|ไม่มีเวลาแล้ว|hurry|sign\s*now|must\s*decide|organs\s*will\s*fail)/i.test(t);
    var jargonHeavy = /(apnea\s*test|paco2|gcs\s*3|glasgow|autonomic\s*storm|lazarus|neurogenic|perfusion|ischemia)/i.test(t) && !explainsBrainDeath;
    var asksTeachBack = /(เข้าใจตรงกัน|ทวนให้ฟัง|มีข้อสงสัยตรงไหน|อธิบายช้าๆ|ทีละขั้นตอน|clear\s*so\s*far|any\s*questions|step\s*by\s*step|slow\s*down)/i.test(t);

    if (explainsBrainDeath) {
      next.causalBrainDeath = Math.min(1, Number((next.causalBrainDeath + 0.34).toFixed(2)));
      next.ventilatorLogic = Math.min(1, Number((next.ventilatorLogic + 0.30).toFixed(2)));
      next.jargonConfusion = Math.max(0, Number((next.jargonConfusion - 0.25).toFixed(2)));
      next.jargonStreak = 0;
      next.lastLeftThoughtTH = 'พอเข้าใจแล้วว่าหน้าอกที่ขยับมาจากเครื่องช่วยหายใจ ส่วนสมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ';
      next.lastLeftThoughtEN = 'I see now that the ventilator is moving his chest, while Pat’s brain has stopped permanently.';
    }
    if (explainsDignityAndTime) {
      next.funeralTimeline = Math.min(1, Number((next.funeralTimeline + 0.36).toFixed(2)));
      next.lastLeftThoughtTH = 'โล่งใจเรื่องการตกแต่งร่างและพิธีกรรมทางศาสนาที่จัดได้ตามปกติ';
      next.lastLeftThoughtEN = 'Relieved that his body will be restored with dignity and our funeral rites respected.';
    }
    if (explainsFairness) {
      next.redCrossFairness = Math.min(1, Number((next.redCrossFairness + 0.34).toFixed(2)));
    }
    if (jargonHeavy) {
      next.jargonConfusion = Math.min(1, Number((next.jargonConfusion + 0.32).toFixed(2)));
      next.jargonStreak = (next.jargonStreak || 0) + 1;
      next.lastLeftThoughtTH = 'ศัพท์แพทย์เยอะจัง ณิชาไม่ค่อยเข้าใจเลย อยากให้ช่วยอธิบายเป็นภาษาธรรมดา';
      next.lastLeftThoughtEN = 'Too many medical terms—I need plain words to understand what is happening.';
    }
    if (detectsPressure) {
      next.logicalConsistency = Math.max(0.1, Number((next.logicalConsistency - 0.25).toFixed(2)));
    }

    var score = Math.round(((next.causalBrainDeath + next.ventilatorLogic + next.funeralTimeline + next.redCrossFairness) / 4) * 100);
    return {
      state: next,
      score: Math.max(5, Math.min(100, score)),
      explainsBrainDeath: explainsBrainDeath,
      explainsDignityAndTime: explainsDignityAndTime,
      explainsFairness: explainsFairness,
      detectsPressure: detectsPressure,
      jargonHeavy: jargonHeavy,
      asksTeachBack: asksTeachBack
    };
  }

  function analyzeRightHemisphere(rawText, dualState, opts) {
    var t = String(rawText || '').trim();
    var o = opts || {};
    var prev = (dualState && dualState.rightHemi) ? dualState.rightHemi : createDualHemisphereState().rightHemi;
    var next = Object.assign({}, prev);

    var warmEmpathy = /(เสียใจ|เข้าใจ|ร้องไห้|อยู่เป็นเพื่อน|ไม่เร่ง|ให้เวลา|เคารพ|อบอุ่น|กอด|ค่อยๆ|sorry|understand|here\s*with\s*you|take\s*your\s*time|no\s*rush|gentle)/i.test(t);
    var imageryBridge = /(ต่อชีวิต|ช่วยคนอื่น|ความดี|ความใจดี|ของขวัญ|มหาทาน|legacy|save\s*lives|generous|kindness|gift\s*of\s*life)/i.test(t);
    var openPersonQ = /(พี่ภัทรเป็นคนอย่างไร|นิสัย|ชอบทำอะไร|เล่าเรื่องพี่ภัทร|ความตั้งใจของพี่ภัทร|what\s*was\s*pat\s*like|tell\s*me\s*about\s*pat|his\s*wishes)/i.test(t);
    var harshTone = /(รีบเซ็น|บังคับ|เห็นแก่ตัว|ไม่มีเวลาแล้ว|ต้องทำตาม|hurry|selfish|must\s*sign|no\s*time)/i.test(t);
    var acoustic = o.acoustic || {};

    if (warmEmpathy) {
      next.emotionalSafety = Math.min(1, Number((next.emotionalSafety + 0.22).toFixed(2)));
      next.empathyResonance = Math.min(1, Number((next.empathyResonance + 0.24).toFixed(2)));
      next.lastRightThoughtTH = 'รู้สึกอบอุ่นและปลอดภัยขึ้นที่ท่านรับฟังความเสียใจของณิชาอย่างไม่เร่งรัด';
      next.lastRightThoughtEN = 'I feel safer and genuinely cared for when you listen without rushing me.';
    }
    if (imageryBridge) {
      next.positiveImagery = Math.min(1, Number((next.positiveImagery + 0.24).toFixed(2)));
    }
    if (o.recentSilence) {
      next.emotionalSafety = Math.min(1, Number((next.emotionalSafety + 0.14).toFixed(2)));
      next.spatialComfort = Math.min(1, Number((next.spatialComfort + 0.12).toFixed(2)));
    }
    if (acoustic.toneLabel === 'calm_gentle') {
      next.emotionalSafety = Math.min(1, Number((next.emotionalSafety + 0.10).toFixed(2)));
    } else if (acoustic.toneLabel === 'rushed_loud' || acoustic.wasBargeIn) {
      next.emotionalSafety = Math.max(0.05, Number((next.emotionalSafety - 0.16).toFixed(2)));
      next.lastRightThoughtTH = 'น้ำเสียงดูรีบและกดดันเล็กน้อย ทำให้หัวใจณิชายิ่งเต้นแรงและตื่นกลัว';
      next.lastRightThoughtEN = 'Your voice felt rushed or abrupt, making my chest tighten with anxiety.';
    }
    if (harshTone) {
      next.emotionalSafety = Math.max(0.05, Number((next.emotionalSafety - 0.28).toFixed(2)));
      next.empathyResonance = Math.max(0.05, Number((next.empathyResonance - 0.22).toFixed(2)));
    }

    var score = Math.round(((next.emotionalSafety + next.empathyResonance + next.positiveImagery + next.spatialComfort) / 4) * 100);
    return {
      state: next,
      score: Math.max(5, Math.min(100, score)),
      warmEmpathy: warmEmpathy,
      imageryBridge: imageryBridge,
      openPersonQ: openPersonQ,
      harshTone: harshTone
    };
  }

  function updateMotherBrainTurn(rawText, prevMom, leftRes, rightRes, motherCallActive, cultureId) {
    var cp = getCulturalProfile(cultureId);
    var m = Object.assign(createMotherAgentState(cp.id), prevMom || {});
    if (!motherCallActive) return m;

    var t = String(rawText || '');
    var addressedMom = /(คุณแม่|แม่คะ|แม่ครับ|มะห์|ม้า|ญาติผู้ใหญ่|อากง|อาม่า|mother|mom|ma'am)/i.test(t);
    var culturalReassured = cp.reassureRegex.test(t) || leftRes.explainsDignityAndTime;
    var respectedAutonomy = /(เคารพ.*ตัดสินใจ|ไม่กดดัน|ไม่บังคับ|สิทธิ์ของครอบครัว|ไม่โกรธ|respect.*decision|your\s*choice|no\s*pressure|either\s*way)/i.test(t);

    if (addressedMom) {
      m.addressedCount = (m.addressedCount || 0) + 1;
      m.ignoredStreak = 0;
      m.momAutonomyFeel = Math.min(1, Number((m.momAutonomyFeel + 0.22).toFixed(2)));
      m.momTrust = Math.min(1, Number((m.momTrust + 0.14).toFixed(2)));
    } else {
      m.ignoredStreak = (m.ignoredStreak || 0) + 1;
      if (m.ignoredStreak >= 2) {
        m.momAutonomyFeel = Math.max(0.08, Number((m.momAutonomyFeel - 0.16).toFixed(2)));
      }
    }

    if (culturalReassured) {
      m.momDignityFear = Math.max(0.08, Number((m.momDignityFear - 0.28).toFixed(2)));
      m.momTrust = Math.min(1, Number((m.momTrust + 0.20).toFixed(2)));
      m.lastMotherThoughtTH = 'ได้ยินแบบนี้แม่คลายกังวลเรื่องร่างลูกและพิธีกรรมขึ้นเยอะเลย...';
      m.lastMotherThoughtEN = 'Hearing that eases my fear about my son’s dignity and funeral rites...';
    }
    if (respectedAutonomy) {
      m.momAutonomyFeel = Math.min(1, Number((m.momAutonomyFeel + 0.20).toFixed(2)));
      m.momTrust = Math.min(1, Number((m.momTrust + 0.16).toFixed(2)));
    }
    if (leftRes.detectsPressure || rightRes.harshTone) {
      m.momTrust = Math.max(0.05, Number((m.momTrust - 0.26).toFixed(2)));
      m.momDignityFear = Math.min(1, Number((m.momDignityFear + 0.18).toFixed(2)));
      m.lastMotherThoughtTH = 'ทำไมต้องรีบเร่งกันขนาดนี้ แม่ไม่ยอมให้ใครมากดดันฌิชากับลูกชายแม่เด็ดขาด!';
      m.lastMotherThoughtEN = 'Why are they rushing us?! I won’t let anyone pressure Nicha or my son!';
    }
    return m;
  }

  function processDualHemisphereTurn(rawText, prevDualState, contextOpts) {
    var opts = contextOpts || {};
    var st = prevDualState || createDualHemisphereState({ cultureId: opts.cultureId });
    var cultureId = opts.cultureId || st.cultureId || 'buddhist';
    var nextIdentity = extractClinicianIdentity(rawText, st.clinicianIdentity);
    var leftRes = analyzeLeftHemisphere(rawText, st);
    var rightRes = analyzeRightHemisphere(rawText, st, opts);
    var motherActive = Boolean(opts.motherCallActive);
    var nextMother = updateMotherBrainTurn(rawText, st.motherBrain, leftRes, rightRes, motherActive, cultureId);

    var nextTurn = (st.turnCount || 0) + 1;
    var trustNow = Number(opts.trustScore || 42);
    var cogLoad = Number(opts.cognitiveLoad || 0.25);

    // 1. Unlockable Episodic Memories
    var unlocked = Array.isArray(st.unlockedMemories) ? st.unlockedMemories.slice() : ['mem_morning_coffee'];
    if ((trustNow >= 62 || rightRes.openPersonQ) && unlocked.indexOf('mem_blood_donor_wish') === -1) {
      unlocked.push('mem_blood_donor_wish');
    }
    if (trustNow >= 76 && nextMother.momTrust >= 0.58 && unlocked.indexOf('mem_mom_pride') === -1) {
      unlocked.push('mem_mom_pride');
    }

    // 2. Cognitive Tunneling (Shock overload -> misunderstands 1 detail until clinician does Teach-Back)
    var tunneling = Boolean(st.cognitiveTunnelingActive);
    var tunnelRec = Number(st.tunnelingRecoveredCount || 0);
    if (!tunneling && (cogLoad >= 0.72 || leftRes.jargonStreak >= 2)) {
      tunneling = true;
    } else if (tunneling && (leftRes.asksTeachBack || (leftRes.explainsBrainDeath && rightRes.warmEmpathy))) {
      tunneling = false;
      tunnelRec += 1;
    }

    // 3. Non-Linear Grief Relapse (Bargaining wave around Step 5–7 even when brain death understood)
    var relapseThisTurn = false;
    var relapseDone = Boolean(st.griefRelapseTriggered);
    if (!relapseDone && Number(opts.step || 1) >= 5 && Number(opts.step || 1) <= 7 && leftRes.state.causalBrainDeath >= 0.45 && nextTurn >= 4 && !rightRes.harshTone) {
      relapseThisTurn = true;
      relapseDone = true;
    }

    // 4. Triadic Family Alliance Matrix
    var alliance = 'guarded_duo';
    if (motherActive) {
      if (leftRes.detectsPressure || nextMother.ignoredStreak >= 2) alliance = 'mom_shields_nicha';
      else if (trustNow >= 68 && nextMother.momTrust >= 0.62) alliance = 'aligned_family';
      else if (trustNow >= 62 && nextMother.momTrust < 0.55) alliance = 'nicha_advocates';
    }

    // 5. Acoustic Telemetry History
    var acHist = Array.isArray(st.acousticHistory) ? st.acousticHistory.slice(-18) : [];
    if (opts.acoustic) acHist.push(opts.acoustic);

    // 6. Adaptive Socratic Curveball (PDPA double-blind question for high performers)
    var curveball = '';
    if (trustNow >= 78 && Number(opts.step || 1) >= 7) {
      curveball = 'Ask gently whether the family is allowed to know the identity of the recipient who receives Pat’s heart (testing PDPA double-blind anonymity).';
    }

    var nextState = {
      cultureId: cultureId,
      clinicianIdentity: nextIdentity,
      leftHemi: leftRes.state,
      rightHemi: rightRes.state,
      motherBrain: nextMother,
      unlockedMemories: unlocked,
      cognitiveTunnelingActive: tunneling,
      tunnelingRecoveredCount: tunnelRec,
      griefRelapseTriggered: relapseDone,
      triggerRelapseThisTurn: relapseThisTurn,
      triadicAlliance: alliance,
      crossTalkCount: Number(st.crossTalkCount || 0),
      acousticHistory: acHist,
      adaptiveCurveball: curveball,
      turnCount: nextTurn,
      lastIntegratedStyle: rightRes.warmEmpathy ? 'warm' : (leftRes.jargonHeavy ? 'clinical' : 'balanced')
    };

    var momScore = Math.round(((nextMother.momTrust * 0.45) + ((1 - nextMother.momDignityFear) * 0.30) + (nextMother.momAutonomyFeel * 0.25)) * 100);
    return {
      dualState: nextState,
      left: leftRes,
      right: rightRes,
      leftScore: leftRes.score,
      rightScore: rightRes.score,
      motherScore: Math.max(5, Math.min(100, momScore))
    };
  }

  /**
   * Closed-Loop Hybrid Semantic Reconciliation (70% LLM Semantic + 30% Rule Guard)
   */
  function reconcileSemanticFeedback(dualState, aiParsed, motherCallActive) {
    if (!dualState || !aiParsed || typeof aiParsed !== 'object') return dualState;
    var ds = Object.assign({}, dualState);
    if (typeof aiParsed.empathyDepth === 'number' && Number.isFinite(aiParsed.empathyDepth)) {
      var empNorm = Math.max(0, Math.min(1, aiParsed.empathyDepth / 10));
      ds.rightHemi = Object.assign({}, ds.rightHemi, {
        empathyResonance: Number((ds.rightHemi.empathyResonance * 0.30 + empNorm * 0.70).toFixed(2)),
        emotionalSafety: Number((ds.rightHemi.emotionalSafety * 0.35 + empNorm * 0.65).toFixed(2))
      });
    }
    if (aiParsed.jargonDetected === true) {
      ds.leftHemi = Object.assign({}, ds.leftHemi, {
        jargonConfusion: Math.min(1, Number((ds.leftHemi.jargonConfusion + 0.18).toFixed(2)))
      });
    }
    if (motherCallActive && aiParsed.addressedMomDirectly === true && ds.motherBrain) {
      ds.motherBrain = Object.assign({}, ds.motherBrain, {
        momAutonomyFeel: Math.min(1, Number((ds.motherBrain.momAutonomyFeel + 0.14).toFixed(2))),
        momTrust: Math.min(1, Number((ds.motherBrain.momTrust + 0.10).toFixed(2))),
        ignoredStreak: 0
      });
    }
    if (aiParsed.crossTalkLine) {
      ds.crossTalkCount = (ds.crossTalkCount || 0) + 1;
    }
    return ds;
  }

  function buildDynamicVoiceStyle(emotion, cognitiveLoad, speaker, motherBrain) {
    var emo = String(emotion || 'GRIEF').toUpperCase();
    var load = Number(cognitiveLoad || 0.3);
    if (speaker === 'mother') {
      var fear = (motherBrain && typeof motherBrain.momDignityFear === 'number') ? motherBrain.momDignityFear : 0.75;
      var trust = (motherBrain && typeof motherBrain.momTrust === 'number') ? motherBrain.momTrust : 0.28;
      if (fear >= 0.65) return 'Speak slowly and deliberately with natural emotional pauses; anxious, protective elderly mother speaking on speakerphone with trembling maternal worry';
      if (trust >= 0.65) return 'Speak slowly, warmly, and gently with soft sighs of relief; softened elderly mother feeling calmer and grateful on speakerphone';
      return 'Speak slowly and unhurriedly with thoughtful pauses; gently concerned elderly mother on speakerphone';
    }
    if (emo === 'SHOCK' || load >= 0.72) return 'Speak slowly and hesitantly with shaky breaths and pauses between phrases; young Thai wife overwhelmed in shock';
    if (emo === 'ANGRY') return 'Speak at a measured, emotional pace without rushing; distressed young wife holding back tears, pleading softly';
    if (emo === 'PEACEFUL' || emo === 'CALM') return 'Speak very slowly, softly, and warmly with calm pauses; tearful young wife finding gentle peace and sincere gratitude';
    return 'Speak slowly, softly, and unhurriedly with tender emotional pauses; tearful vulnerable young Thai wife in quiet grief';
  }

  function buildDualHemispherePrompt(lang, dualTelemetry, stepNum, difficulty, motherCallActive, extra) {
    var isEn = lang === 'en';
    var ds = (dualTelemetry && dualTelemetry.dualState) || createDualHemisphereState();
    var cp = getCulturalProfile(ds.cultureId);
    var mBrain = ds.motherBrain || createMotherAgentState(ds.cultureId);
    var ex = extra || {};

    var unlockedText = UNLOCKABLE_MEMORIES.filter(function (m) {
      return (ds.unlockedMemories || []).indexOf(m.id) !== -1;
    }).map(function (m) { return '[' + m.id + '] ' + (isEn ? m.en : m.th); }).join(' | ');

    var cid = ds.clinicianIdentity || { introduced: false, addressTH: 'คุณ', addressEN: 'you' };
    var addrRule = cid.introduced
      ? (isEn
          ? ('CLINICIAN IDENTITY (MANDATORY): The learner introduced themselves as "' + cid.addressEN + '". BOTH Khun Nicha and Mother MUST address them naturally as "' + cid.addressEN + '".')
          : ('ตัวตนของผู้เรียน (สำคัญมาก): ผู้เรียนแนะนำตัวเองแล้วว่าคือ "' + cid.addressTH + '" ทั้งคุณฌิชาและคุณแม่ต้องเรียกแทนตัวผู้เรียนว่า "' + cid.addressTH + '" อย่างเป็นธรรมชาติตลอดการสนทนา'))
      : (isEn
          ? 'CLINICIAN IDENTITY: The learner has NOT introduced their name or role yet. Address them neutrally ("you" / "excuse me")—do NOT guess whether they are a doctor or nurse until they tell you.'
          : 'ตัวตนของผู้เรียน: ผู้เรียนยังไม่ได้แนะนำชื่อหรือตำแหน่ง ให้เรียกกลางๆ ว่า "คุณคะ" ห้ามเดาเองว่าเป็นหมอหรือพยาบาลจนกว่าผู้เรียนจะแนะนำตัวค่ะ');

    var lines = [
      '=== GEN 9.0 COGNITIVE DIGITAL HUMAN: UNIFIED DUAL-AGENT MIND ===',
      'LANGUAGE: ' + (isEn ? '100% Natural Spoken English ONLY.' : '100% ภาษาไทยพูดธรรมชาติสมจริงเท่านั้น (ห้ามใช้ภาษาหุ่นยนต์)'),
      'INITIAL KNOWLEDGE GUARD: At Turn 1, Khun Nicha ONLY knows Pat had a traffic accident and is in the ICU. She does NOT know about brain death or organ donation until the clinician explicitly tells her.',
      addrRule,
      'CULTURAL PROFILE: ' + (isEn ? (cp.labelEN + ' | Mother: ' + cp.momNameEN + ' — ' + cp.momBgEN) : (cp.labelTH + ' | คุณแม่: ' + cp.momNameTH + ' — ' + cp.momBgTH)),
      'CURRENT STEP: ' + Number(stepNum || 1) + '/10 | DIFFICULTY: ' + (difficulty === 'hard' ? 'HARD OSCE' : 'NORMAL'),
      'UNLOCKED EPISODIC MEMORIES: ' + unlockedText,
      'LEFT HEMI (Logic): bd=' + Math.round(ds.leftHemi.causalBrainDeath * 100) + '%, dignity=' + Math.round(ds.leftHemi.funeralTimeline * 100) + '%, jargonConfusion=' + Math.round(ds.leftHemi.jargonConfusion * 100) + '%',
      'RIGHT HEMI (Emotion): safety=' + Math.round(ds.rightHemi.emotionalSafety * 100) + '%, empathy=' + Math.round(ds.rightHemi.empathyResonance * 100) + '%',
      'JSON OUTPUT KEYS: reply, cue, emotion (GRIEF|SHOCK|CONFUSED|ANGRY|CALM|PEACEFUL|THINKING), gazeMode, headGesture, trustDelta (-10..10), leftThought, rightThought, empathyDepth (0..10), jargonDetected (bool), addressedMomDirectly (bool), emotionBeats (array of {at, emotion, gazeMode, headGesture}).'
    ];

    if (ds.cognitiveTunnelingActive) {
      lines.push('ACTIVE COGNITIVE TUNNELING: Shock overload! Briefly misunderstand 1 detail (e.g., ask if machines are being turned off right now) and ask clinician to slow down.');
    }
    if (ds.triggerRelapseThisTurn) {
      lines.push('ACTIVE GRIEF RELAPSE: Express a brief human bargaining wave ("Could we please wait just one more night until tomorrow morning?").');
    }
    if (ds.adaptiveCurveball) {
      lines.push('ADAPTIVE SOCRATIC CURVEBALL: ' + ds.adaptiveCurveball);
    }
    if (ex.contradiction && ex.contradiction.detected) {
      lines.push('COMMITMENT CONTRADICTION DETECTED: Gently point out that earlier they promised not to rush.');
    }
    if (ex.acoustic && (ex.acoustic.wasBargeIn || ex.acoustic.toneLabel === 'rushed_loud')) {
      lines.push('ACOUSTIC ALERT: Clinician spoke abruptly or interrupted—react with brief hesitation.');
    }
    if (motherCallActive) {
      lines.push(
        'SPEAKERPHONE 3-WAY ACTIVE (' + (isEn ? cp.momNameEN : cp.momNameTH) + '): ' +
        'Mother ONLY knows what happened since Turn ' + mBrain.joinedAtTurn + ' + Nicha’s recap (' + (mBrain.heardRecapSummary || 'ICU accident') + '). ' +
        'Triadic Alliance=' + ds.triadicAlliance + ' | momTrust=' + Math.round(mBrain.momTrust * 100) + '% | momDignityFear=' + Math.round(mBrain.momDignityFear * 100) + '%. ' +
        'Include "motherReply" (1–2 sentences) and "motherThought" (private maternal thought). If alliance is nicha_advocates, include a short "crossTalkLine" where Nicha reassures Mom.'
      );
    }

    return lines.join('\n');
  }

  function evaluateDualHemisphereMotherTurn(rawText, dualTelemetry, lang) {
    var isEn = lang === 'en';
    var ds = (dualTelemetry && dualTelemetry.dualState) || createDualHemisphereState();
    var m = ds.motherBrain || createMotherAgentState(ds.cultureId);
    var cp = getCulturalProfile(ds.cultureId);
    var cid = ds.clinicianIdentity || { introduced: false, addressTH: 'คุณ', addressEN: 'you' };
    var callTH = cid.introduced ? cid.addressTH : 'คุณ';
    var callEN = cid.introduced ? cid.addressEN : 'you';

    if (m.momTrust >= 0.60 && m.momDignityFear <= 0.55) {
      return {
        motherThought: isEn ? 'I feel respected and calmer knowing my son will be honored.' : 'พอฟังแบบนี้แม่สบายใจและวางใจขึ้นมากที่ทีมดูแลให้เกียรติลูกชายแม่',
        motherReply: isEn
          ? ('Thank you' + (cid.introduced ? (', ' + callEN) : '') + ', for explaining with such kindness and honoring our beliefs. I feel much calmer talking this over with Nicha.')
          : ('ขอบคุณ' + callTH + 'มากนะคะที่อธิบายให้แม่ฟังอย่างชัดเจนและให้เกียรติความเชื่อของครอบครัวเรา แม่เบาใจขึ้นเยอะเลยค่ะ เดี๋ยวแม่ค่อยๆ คุยกับฌิชานะลูก')
      };
    }

    if (m.ignoredStreak >= 2) {
      return {
        motherThought: isEn ? 'Why isn’t anyone answering me directly? He is my son!' : 'ทำไมไม่ค่อยตอบแม่เลย ตาภัทรก็ลูกชายแม่นะ!',
        motherReply: isEn
          ? ('Excuse me' + (cid.introduced ? (', ' + callEN) : '') + '—I’m Pat’s mother on the phone! Could you please answer me directly about ' + cp.momFearEN)
          : ('เดี๋ยวก่อนนะคะ' + callTH + ' แม่ยังอยู่ในสายนะ ช่วยตอบแม่ตรงๆ หน่อยได้ไหมคะเรื่องที่แม่เป็นห่วง — ' + cp.momFearTH + ' ค่ะ')
      };
    }

    return {
      motherThought: isEn ? cp.momFearEN : cp.momFearTH,
      motherReply: isEn
        ? ('I’m still heartbroken and worried' + (cid.introduced ? (', ' + callEN) : '') + '... Please reassure me honestly about Pat’s dignity and whether we truly have time to decide.')
        : ('แม่ยังใจหายและเป็นห่วงอยู่เลยค่ะ' + callTH + '... ช่วยยืนยันให้แม่มั่นใจอีกนิดได้ไหมคะเรื่องความสมเกียรติและพิธีกรรมของพี่ภัทร')
    };
  }

  function generateAutonomousCrossTalk(dualState, lang) {
    var isEn = lang === 'en';
    var ds = dualState || createDualHemisphereState();
    var cp = getCulturalProfile(ds.cultureId);
    var alliance = ds.triadicAlliance || 'guarded_duo';

    if (alliance === 'nicha_advocates' || alliance === 'aligned_family') {
      return {
        nichaLine: isEn
          ? 'Mom... while we wait a moment, I want you to know the care team really listened to me and promised to honor Pat with complete dignity.'
          : 'แม่คะ... ระหว่างพักหายใจแป๊บหนึ่ง ฌิชาอยากบอกแม่ว่าทีมที่โรงพยาบาลราชวิถีเขาดูแลและให้เกียรติพี่ภัทรมากจริงๆ นะคะแม่',
        motherLine: isEn
          ? 'I hear you, Nicha... I just want to be completely sure before we decide anything together.'
          : 'แม่ได้ยินแล้วลูก... แม่ก็แค่อยากมั่นใจที่สุดก่อนที่เราจะตัดสินใจร่วมกันนะลูก',
        nichaThought: 'อยากช่วยพูดให้คุณแม่คลายความกังวลลงอีกนิด',
        motherThought: isEn ? cp.momFearEN : cp.momFearTH
      };
    }

    return {
      motherLine: isEn
        ? 'Nicha, are you still there, dear? It’s so quiet—are you feeling okay? Don’t let anyone rush you.'
        : 'ฌิชา... ยังอยู่ไหมลูก ทำไมเงียบไปล่ะ ไหวหรือเปล่าลูก อย่าให้ใครมาเร่งเรานะ',
      nichaLine: isEn
        ? 'I’m here, Mom... I’m just trying to catch my breath and process everything.'
        : 'อยู่ค่ะแม่... ฌิชากำลังค่อยๆ ตั้งสติและพักหายใจอยู่ค่ะแม่',
      nichaThought: 'ดีใจที่คุณแม่เป็นห่วงและอยู่เป็นเพื่อนในสาย',
      motherThought: 'เป็นห่วงลูกสะใภ้กลัวจะช็อกจนเป็นลม'
    };
  }

  function synthesizeDualHemisphereFallback(rawText, dualTelemetry, stepNum, lang) {
    var isEn = lang === 'en';
    var ds = (dualTelemetry && dualTelemetry.dualState) || createDualHemisphereState();
    var L = (dualTelemetry && dualTelemetry.left) || { state: ds.leftHemi };
    var R = (dualTelemetry && dualTelemetry.right) || { state: ds.rightHemi };
    var cid = ds.clinicianIdentity || { introduced: false, addressTH: 'คุณ', addressEN: 'you' };
    var callTH = cid.introduced ? cid.addressTH : 'คุณ';
    var callEN = cid.introduced ? cid.addressEN : 'you';

    if (ds.cognitiveTunnelingActive) {
      return {
        leftThought: 'ข้อมูลเยอะเกินไปจนหูอื้อไปหมด... นี่จะถอดเครื่องช่วยหายใจพี่ภัทรเลยเหรอ?',
        rightThought: 'หัวใจเต้นแรงมาก ฟังไม่ทันเลย ขอให้ช่วยอธิบายช้าๆ ทีละอย่างได้ไหม',
        reply: isEn
          ? ('Wait' + (cid.introduced ? (', ' + callEN) : '') + '... my head is spinning and I can’t take it all in. Does that mean you’re turning off Pat’s machines right now? Please slow down and explain one step at a time...')
          : ('เดี๋ยวก่อนนะคะ' + callTH + '... หัวสมองณิชาตื้อไปหมดจนฟังไม่ทันเลยค่ะ นี่หมายความว่าจะถอดเครื่องช่วยหายใจพี่ภัทรเดี๋ยวนี้เลยเหรอคะ? ช่วยอธิบายช้าๆ ทีละขั้นให้ณิชาเข้าใจหน่อยได้ไหมคะ...'),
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
          ? ('I know what the scan showed' + (cid.introduced ? (', ' + callEN) : '') + '... but please, can’t we wait just one more night until tomorrow morning to see if Pat wakes up?')
          : ('ณิชาพอเข้าใจที่' + callTH + 'อธิบายแล้วนะคะ... แต่ขอร้องเถอะค่ะ ขอให้เรารอดูอาการพี่ภัทรถึงพรุ่งนี้เช้าอีกสักคืนเดียวได้ไหมคะ เผื่อมีปาฏิหาริย์...'),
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
          ? ('Please don’t rush me to sign anything right now' + (cid.introduced ? (', ' + callEN) : '') + '... My heart is breaking and I need room to breathe.')
          : ('ขอร้องนะคะ' + callTH + ' อย่าเพิ่งเร่งให้ณิชาเซ็นอะไรตอนนี้เลยค่ะ... ขอเวลาให้ณิชาได้ตั้งสติและหายใจก่อนเถอะนะคะ'),
        cue: isEn ? 'Pulls back defensively, holding tissue tightly' : 'ถอยตัวออกเล็กน้อย มือกำทิชชู่แน่นด้วยความรู้สึกถูกกดดัน',
        emotion: 'ANGRY', gazeMode: 'avert_side', headGesture: 'shake'
      };
    }

    if (L.explainsBrainDeath) {
      return {
        leftThought: L.state.lastLeftThoughtTH,
        rightThought: 'ความจริงค่อยๆ ซึมเข้ามาในใจอย่างเจ็บปวดแต่ชัดเจน',
        reply: isEn
          ? ('So the ventilator is only moving air into his chest, while Pat’s brain has truly stopped forever? ' + (cid.introduced ? ('Thank you, ' + callEN + ', for being honest with me...') : 'It hurts so much, yet thank you for being honest.'))
          : ('แสดงว่าที่หน้าอกยังขยับเป็นแค่เครื่องช่วยหายใจเป่าลมเข้าไป แต่สมองพี่ภัทรหยุดทำงานถาวรแล้วจริงๆ เหรอคะ... ฮึก... ขอบคุณ' + callTH + 'นะคะที่อธิบายความจริงอย่างตรงไปตรงมา'),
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
          : (hasWish ? 'ณิชาเพิ่งนึกขึ้นได้ค่ะว่าตอนบริจาคเลือดครั้งล่าสุด พี่ภัทรเคยบอกว่าถ้าวันหนึ่งไม่อยู่แล้วก็อยากช่วยต่อชีวิตคนอื่นได้... พอรู้ว่าจะดูแลร่างอย่างสมเกียรติ ณิชาเบาใจขึ้นมากค่ะ' : 'พอได้ยิน' + callTH + 'บอกว่าทีมศัลยแพทย์จะดูแลตกแต่งร่างพี่ภัทรอย่างสมเกียรติและจัดพิธีได้ตามหลักศาสนา ณิชาโล่งใจขึ้นมากเลยค่ะ'),
        cue: isEn ? 'Shoulders relax with a tearful, calmer expression' : 'ไหล่ที่เกร็งค่อยๆ ผ่อนคลายลง แววตาสงบขึ้นอย่างเห็นได้ชัด',
        emotion: 'CALM', gazeMode: 'eye_contact', headGesture: 'nod_slow'
      };
    }

    return {
      leftThought: L.state.lastLeftThoughtTH,
      rightThought: R.state.lastRightThoughtTH,
      reply: isEn
        ? ('Thank you' + (cid.introduced ? (', ' + callEN) : '') + ', for coming to speak with me... Just this morning Pat was smiling at home. Please tell me honestly—how is Pat doing in the ICU right now?')
        : ('ขอบคุณ' + callTH + 'นะคะที่ออกมาคุยกับณิชา... เมื่อเช้าพี่ภัทรยังยิ้มโบกมือให้ณิชาอยู่เลย ช่วยบอกณิชาตรงๆ หน่อยได้ไหมคะว่าตอนนี้พี่ภัทรในห้อง ICU อาการเป็นยังไงบ้างคะ?'),
      cue: isEn ? 'Clutches tissue anxiously, waiting for an update on Pat’s condition' : 'กุมทิชชู่แน่นด้วยความกังวล รอฟังอาการของพี่ภัทรจากผู้เรียนอย่างใจจดใจจ่อ',
      emotion: 'GRIEF', gazeMode: 'eye_contact', headGesture: 'tilt'
    };
  }

  global.RJCLOUD_COGNITIVE_CORE = {
    version: VERSION,
    CULTURAL_PROFILES: CULTURAL_PROFILES,
    UNLOCKABLE_MEMORIES: UNLOCKABLE_MEMORIES,
    getCulturalProfile: getCulturalProfile,
    createMotherAgentState: createMotherAgentState,
    createDualHemisphereState: createDualHemisphereState,
    extractClinicianIdentity: extractClinicianIdentity,
    recordMotherCallStart: recordMotherCallStart,
    analyzeLeftHemisphere: analyzeLeftHemisphere,
    analyzeRightHemisphere: analyzeRightHemisphere,
    updateMotherBrainTurn: updateMotherBrainTurn,
    processDualHemisphereTurn: processDualHemisphereTurn,
    reconcileSemanticFeedback: reconcileSemanticFeedback,
    buildDynamicVoiceStyle: buildDynamicVoiceStyle,
    buildDualHemispherePrompt: buildDualHemispherePrompt,
    evaluateDualHemisphereMotherTurn: evaluateDualHemisphereMotherTurn,
    generateAutonomousCrossTalk: generateAutonomousCrossTalk,
    synthesizeDualHemisphereFallback: synthesizeDualHemisphereFallback
  };
})(typeof window !== 'undefined' ? window : globalThis);
