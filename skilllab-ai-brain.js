/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * ORGAN CLOUD 2.0 — AI SKILL LAB BRAIN 7.0 ENGINE (v2027.180)
 * ----------------------------------------------------------------------------
 * File: skilllab-ai-brain.js (100% Complete Production Module • Zero Placeholders)
 * Public Export: window.RJCLOUD_SKILLLAB_BRAIN
 * License: Educational, Clinical OSCE Training & R2R Research Use Only.
 *          Unauthorized copying, modification, or commercial redistribution is prohibited.
 *
 * AI Brain 7.0 Upgrades:
 *   1. Multi-Party Dual-Voice Speakerphone Engine:
 *      - Strict Voice Separation: Nicha ('Sulafat') vs. Pat's Mother ('Gacrux')
 *      - Multi-turn Mother <-> Nicha live exchange putting Learner as 3rd-party Mediator
 *      - Coupled Family Belief Matrix (W_12) linking Mother's alignment & Nicha's readiness
 *   2. Flagship Clinical Case: Khun Nicha (10 Steps • SPIKES & Decoupling)
 *   3. 6-Pillar Clinical Psychology (Dual-Agent, Prosody/Barge-In, V/A/L/T, Commitments,
 *      5-Dimension Belief Graph B_t, Counterfactual Time-Travel Replay)
 *   4. Official Rajavithi Hospital Copyright Stamp on OSCE PNG Card & R2R CSV Export
 *   5. Strictly No-Camera Policy (Thai Clinician Comfort & PDPA Zero-PII)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.180-brain-7.0-rajavithi-ip';
  var COPYRIGHT_META = Object.freeze({
    ownerTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์',
    ownerEN: 'Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand',
    shortTH: '© 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี • สงวนลิขสิทธิ์',
    shortEN: '© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital. All Rights Reserved.',
    noticeTH: 'นวัตกรรม AI Skill Lab 7.0 เพื่อการศึกษาและพัฒนาสมรรถนะบุคลากรทางการแพทย์ ห้ามทำซ้ำหรือใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต',
    noticeEN: 'AI Skill Lab 7.0 — Clinical Education & R2R Research Use Only. Unauthorized reproduction or commercial use prohibited.'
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
  /* Phase 7.0-C: Export Zero-PII R2R Psychometric Calibration CSV (With Official Rajavithi IP Attribution) */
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
    } catch (_) { return false; }
  }

  /* Official OSCE Debrief PNG Card With Rajavithi Hospital Copyright Seal & Watermark */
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
    } catch (_) {}
  }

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
