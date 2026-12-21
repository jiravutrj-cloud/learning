/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project : organ cloud 2.0 — Nong Nam 3D Living Clinical Mentor (Brain 9.0)
 * File    : clinical-mentor-master.js (Full Standalone 100% Build • v2027.356)
 * Export  : window.RJCLOUD_MENTOR_MASTER / window.RJMentorMaster
 * Features:
 *   1. Auto-Disabled inside aiskilllab.html & ?embed=card (Zero interference)
 *   2. See-Through Crystal Liquid-Glass 3D Water Droplet (Fresnel Rim + Bubbles
 *      + Reactive Spring Physics + 360° Spin Splash + Light/Dark Adaptive Eyes)
 *   3. Ultra-Clear Frosted Glass Chat & Tools Modal (#rjmLiquidChat)
 *   4. Brain 9.0: Gemini Helium Fast Chat + Google Search Grounding Toggle +
 *      Internal 20-Module RAG + 24kHz Sulafat TTS + 10-Step Guide + Flash Quiz
 *      + Bedside ICU Calculator (MAP / Na+ DI / 8-Organ CIT Golden Windows)
 * ============================================================================
 */
(function (global) {
  'use strict';

  // 1. Do NOT mount inside Khun Nicha's 3D AI Skill Lab or card embed mode
  try {
    var curPath = String((global.location && global.location.pathname) || '').toLowerCase();
    var curSearch = String((global.location && global.location.search) || '').toLowerCase();
    if (/aiskilllab/i.test(curPath) || /embed=card/i.test(curSearch)) {
      return;
    }
  } catch (_) {}

  // Singleton guard (also notifies index.html watchdog to remove fallback orb)
  if (global.__RJ_AI_MASTER_SLIME_V357) return;
  global.__RJ_AI_MASTER_SLIME_V357 = true;
  global.__RJ_AI_MASTER_SLIME_V356 = true;
  global.__RJ_AI_MASTER_SLIME_V355 = true;
  global.__RJ_AI_MASTER_SLIME_V354 = true;
  global.__RJ_AI_MASTER_SLIME_V353 = true;
  global.__RJ_AI_MASTER_SLIME_V347 = true;
  global.__RJ_AI_MASTER_SLIME_V342 = true;
  global.__RJ_AI_MASTER_SLIME_V341 = true;
  global.__RJ_AI_MASTER_SLIME_V340 = true;
  global.__RJ_AI_MASTER_SLIME_V330 = true;
  global.__RJ_AI_MASTER_SLIME_V273 = true;
  global.__RJ_AI_MASTER_SLIME_V272 = true;

  var VERSION = '2027.357-nong-nam-3d-clear-glass';
  var WORKER_URL = (global.RJCLOUD_CONFIG && global.RJCLOUD_CONFIG.gatewayUrl)
    ? String(global.RJCLOUD_CONFIG.gatewayUrl).replace(/\/+$/, '')
    : 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  // Built-in high-yield clinical flash quiz bank (fallback if external bank is not loaded)
  var BUILTIN_QUIZ = [
    {
      qTH: 'อุณหภูมิมาตรฐานของระบบ Cold Chain ในการขนส่งอวัยวะบริจาคคือเท่าใด?',
      qEN: 'What is the standard Cold Chain temperature range for organ transport?',
      optsTH: ['0°C ด้วยน้ำแข็งแห้ง', '2–4°C ด้วยน้ำแข็งเกล็ดละลาย (ไม่สัมผัสอวัยวะตรง)', '8–12°C ในตู้เย็นทั่วไป', '15–18°C ที่อุณหภูมิห้องผ่าตัด'],
      optsEN: ['0°C with dry ice', '2–4°C with melting crushed ice (no direct ice contact)', '8–12°C in standard fridge', '15–18°C ambient OR temp'],
      ans: 1,
      expTH: 'มาตรฐาน Cold Chain คือ 2–4°C โดยบรรจุถุงปลอดเชื้อ 3 ชั้น ห้ามใช้น้ำแข็งแห้งหรือให้อวัยวะสัมผัสน้ำแข็งโดยตรงเพื่อป้องกัน Freeze Injury ค่ะ',
      expEN: 'Standard Cold Chain is 2–4°C with triple sterile bagging; dry ice or direct ice contact causes severe freeze injury.'
    },
    {
      qTH: 'ระยะเวลาทอง Cold Ischemia Time (CIT) ของหัวใจและปอดอยู่ที่กี่ชั่วโมง?',
      qEN: 'What is the golden Cold Ischemia Time (CIT) window for heart and lungs?',
      optsTH: ['1–2 ชั่วโมง', '4–6 ชั่วโมง', '12–18 ชั่วโมง', '24–36 ชั่วโมง'],
      optsEN: ['1–2 hours', '4–6 hours', '12–18 hours', '24–36 hours'],
      ans: 1,
      expTH: 'หัวใจและปอดทนต่อภาวะขาดเลือดเย็นได้สั้นที่สุดคือ 4–6 ชั่วโมง จึงต้องจัดเก็บเป็นลำดับแรกเสมอค่ะ',
      expEN: 'Heart and lungs have the shortest CIT tolerance at 4–6 hours and are always retrieved first.'
    },
    {
      qTH: 'หลักการ Decoupling ในการเจรจาขอรับบริจาคอวัยวะ (SPIKES) หมายถึงอะไร?',
      qEN: 'What does Decoupling mean in SPIKES family approach?',
      optsTH: ['การแจ้งข่าวสมองตายพร้อมชวนบริจาคในประโยคเดียวกัน', 'การแยกช่วงแจ้งข่าวการเสียชีวิตออกจากช่วงเปิดทางเลือกการบริจาค', 'การให้ญาติตัดสินใจภายใน 10 นาที', 'การให้ทีมผ่าตัดมาแจ้งข่าวสมองตายเอง'],
      optsEN: ['Announcing brain death and asking for donation in one sentence', 'Separating death notification from the organ donation conversation', 'Requiring a decision within 10 minutes', 'Having the transplant surgeon declare brain death'],
      ans: 1,
      expTH: 'Decoupling คือการให้เวลาและความเงียบเยียวยาจนครอบครัวรับรู้การจากไปก่อน แล้วจึงค่อยเปิดทางเลือกการบริจาคอย่างให้เกียรติค่ะ',
      expEN: 'Decoupling gives families time and compassionate silence to acknowledge death before gently introducing organ donation.'
    },
    {
      qTH: 'เป้าหมายความดันเฉลี่ย (MAP) ในการดูแลผู้บริจาคอวัยวะสมองตายใน ICU (DMGs) คือเท่าใด?',
      qEN: 'What is the target Mean Arterial Pressure (MAP) for ICU Donor Management Goals?',
      optsTH: ['40–50 mmHg', '60–100 mmHg (อย่างน้อย ≥ 65 mmHg)', '120–140 mmHg', 'ไม่จำเป็นต้องคุมความดัน'],
      optsEN: ['40–50 mmHg', '60–100 mmHg (typically ≥ 65 mmHg)', '120–140 mmHg', 'No blood pressure target'],
      ans: 1,
      expTH: 'ต้องคุม MAP ให้อยู่ที่ 60–100 mmHg (หน้างานนิยม ≥ 65 mmHg) เพื่อรักษาเลือดไปเลี้ยงไต ตับ และหัวใจอย่างเพียงพอค่ะ',
      expEN: 'Maintaining MAP 60–100 mmHg (≥ 65 mmHg) preserves vital organ perfusion prior to retrieval.'
    },
    {
      qTH: 'การเจาะเลือดวัดระดับยากดภูมิคุ้มกัน Tacrolimus (C0 Trough Level) ต้องทำเวลาใด?',
      qEN: 'When should Tacrolimus C0 trough blood levels be drawn?',
      optsTH: ['หลังทานยามื้อเช้า 2 ชั่วโมง', 'ก่อนทานยามื้อเช้าทันที', 'เวลาใดก็ได้ตลอดวัน', 'หลังอาหารกลางวัน'],
      optsEN: ['2 hours after morning dose', 'Immediately BEFORE taking the morning dose', 'Anytime during the day', 'After lunch'],
      ans: 1,
      expTH: 'ต้องเจาะวัดระดับยา C0 Trough ก่อนทานยามื้อเช้าเสมอ เพื่อให้ได้ค่าต่ำสุดที่แม่นยำในการปรับขนาดยาค่ะ',
      expEN: 'C0 trough levels must always be drawn right before the morning dose for accurate therapeutic monitoring.'
    },
    {
      qTH: 'หากผู้บริจาคสมองตายมีปัสสาวะออก > 250 mL/hr และค่า Sodium พุ่งสูง (> 150 mEq/L) ควรนึกถึงภาวะใด?',
      qEN: 'Polyuria > 250 mL/hr with rising serum Sodium (> 150 mEq/L) in a brain-dead donor indicates what condition?',
      optsTH: ['ภาวะเบาจืดส่วนกลาง (Central Diabetes Insipidus)', 'ภาวะไตวายเฉียบพลันระยะไม่มีปัสสาวะ', 'ภาวะน้ำเกินในปอด', 'ภาวะน้ำตาลต่ำเฉียบพลัน'],
      optsEN: ['Central Diabetes Insipidus (DI)', 'Anuric acute kidney injury', 'Pulmonary edema', 'Acute hypoglycemia'],
      ans: 0,
      expTH: 'ภาวะสมองตายทำให้ขาดฮอร์โมน ADH เกิด Central DI ต้องรีบให้ DDAVP หรือ Vasopressin และคุม Sodium < 155 เพื่อไม่ให้ตับเสียหายค่ะ',
      expEN: 'Loss of pituitary ADH causes Central DI; treat promptly with DDAVP/vasopressin and keep Na+ < 155 to protect the donor liver.'
    }
  ];

  var ORGAN_CIT_TABLE = [
    { icon: '❤️', th: 'หัวใจ', en: 'Heart', cit: '4–6 hrs', temp: '2–4°C' },
    { icon: '🫁', th: 'ปอด 2 ข้าง', en: 'Lungs', cit: '4–6 hrs', temp: '2–4°C' },
    { icon: '🌀', th: 'ลำไส้เล็ก', en: 'Intestine', cit: '6–8 hrs', temp: '2–4°C' },
    { icon: '🤎', th: 'ตับ', en: 'Liver', cit: '8–12 hrs', temp: '2–4°C' },
    { icon: '🧬', th: 'ตับอ่อน', en: 'Pancreas', cit: '12–18 hrs', temp: '2–4°C' },
    { icon: '🫘', th: 'ไต 2 ข้าง', en: 'Kidneys', cit: '24–36 hrs', temp: '2–4°C' },
    { icon: '👁️', th: 'กระจกตา', en: 'Corneas', cit: '7–14 days', temp: '2–8°C' },
    { icon: '✨', th: 'เนื้อเยื่อ/ลิ้นหัวใจ', en: 'Tissues', cit: 'Up to 5 yrs', temp: '-196°C' }
  ];

  // ==========================================================================
  // 2. RUNTIME STATE
  // ==========================================================================
  var HOST_SIZE = 96;
  var state = {
    open: false,
    tab: 'chat', // 'chat' | 'guide' | 'quiz' | 'icu'
    searchWeb: false,
    busy: false,
    speaking: false,
    listening: false,
    messages: [],
    inputDraft: '',
    quizIdx: 0,
    quizPicked: -1,
    quizScore: 0,
    quizTotal: 0,
    icuSbp: 105,
    icuDbp: 65,
    icuNa: 146,
    icuWt: 60,
    // 3D Water Droplet Physics & Expression State
    posX: 20,
    posY: 0,
    velX: 0,
    velY: 0,
    dragging: false,
    dragDist: 0,
    pointerX: 0,
    pointerY: 0,
    hopY: 0,
    hopVel: 0,
    spinAngle: 0,
    spinVel: 0,
    squish: 0,
    blinkTimer: 2.8,
    blinkVal: 0,
    happyUntil: 0,
    splashUntil: 0,
    droplets: [],
    nodes: []
  };

  // Initialize 18 spring-physics surface nodes around the crystal water droplet
  for (var ni = 0; ni < 18; ni++) {
    state.nodes.push({ rOff: 0, rVel: 0 });
  }

  var audioEl = null;
  try { audioEl = new Audio(); audioEl.playsInline = true; } catch (_) {}
  var speechRec = null;
  var voiceToken = 0;
  var whisperTimer = null;
  var miniToastTimer = null;
  var lastFrameTs = 0;

  // ==========================================================================
  // 3. HELPERS (LANGUAGE, THEME, HTML ESCAPE, RAG CONTEXT)
  // ==========================================================================
  function getLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th';
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showMiniToast(msg) {
    var el = document.getElementById('rjmMiniToast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    clearTimeout(miniToastTimer);
    miniToastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2500);
  }

  function getSavedUser() {
    try {
      if (global.RJCLOUD_LEARN_AUTH_CLOUD && typeof global.RJCLOUD_LEARN_AUTH_CLOUD.getSavedUser === 'function') {
        return global.RJCLOUD_LEARN_AUTH_CLOUD.getSavedUser();
      }
      return JSON.parse(localStorage.getItem('rjcloud_user_v2') || 'null');
    } catch (_) {
      return null;
    }
  }

  function buildInternalRagSnippet(query) {
    var snippets = [];
    try {
      var curApp = global.RJCLOUD_LEARN_APP && typeof global.RJCLOUD_LEARN_APP.getState === 'function'
        ? global.RJCLOUD_LEARN_APP.getState()
        : null;
      if (curApp) {
        snippets.push('Current Screen: ' + curApp.screen + ' | Active Module #' + (curApp.selectedLessonId || 1));
      }
      var curr = global.RJCLOUD_CURRICULUM_20;
      var mods = curr && (curr.MODULES_20 || curr.modules || (typeof curr.getModules === 'function' ? curr.getModules() : null));
      if (Array.isArray(mods) && mods.length) {
        var qLow = String(query || '').toLowerCase();
        var scored = mods.map(function (m) {
          var hay = ((m.th || '') + ' ' + (m.en || '') + ' ' + (m.overviewTH || '') + ' ' + (m.overviewEN || '') + ' ' + (m.examFocusTH || '')).toLowerCase();
          var pts = 0;
          if (curApp && m.id === curApp.selectedLessonId) pts += 2;
          qLow.split(/[\s,?.!]+/).forEach(function (w) {
            if (w.length >= 2 && hay.indexOf(w) !== -1) pts += 3;
          });
          return { m: m, pts: pts };
        }).sort(function (a, b) { return b.pts - a.pts; });

        scored.slice(0, 2).forEach(function (s) {
          if (s.pts > 0) {
            var m = s.m;
            snippets.push('Module ' + m.id + ' (' + (m.th || m.en) + '): ' + String(m.overviewTH || m.overviewEN || '').slice(0, 260) + ' ' + String(m.examFocusTH || '').slice(0, 140));
          }
        });
      }
    } catch (_) {}
    return snippets.join('\n');
  }

  // ==========================================================================
  // 4. INJECT CLEAR FROSTED LIQUID GLASS STYLESHEET
  // ==========================================================================
  function injectStyles() {
    if (document.getElementById('rjmCrystalStyles')) return;
    var style = document.createElement('style');
    style.id = 'rjmCrystalStyles';
    style.textContent = [
      /* Hide legacy fallback launchers when native Nong Nam 3D is active */
      '#rjAiMasterOrb, #rjAiMasterBackdrop, #rjmLauncher, .rjm-launcher, #rjMentorFab, .rj-mentor-fab, #clinicalMentorFab, .clinical-mentor-fab { display: none !important; }',

      /* Floating Transparent 3D Crystal Droplet Host */
      '#rjmFab {',
      '  position: fixed; left: 0; top: 0; width: ' + HOST_SIZE + 'px; height: ' + HOST_SIZE + 'px;',
      '  z-index: 148; cursor: grab; user-select: none; touch-action: none;',
      '  background: transparent; border: none; padding: 0; outline: none;',
      '  will-change: transform;',
      '}',
      '#rjmFab:active { cursor: grabbing; }',
      '#rjmFab canvas { display: block; width: 100%; height: 100%; pointer-events: none; }',

      /* Clear Frosted Glass Whisper Bubble */
      '#rjmWhisper {',
      '  position: fixed; z-index: 147; max-width: min(74vw, 248px);',
      '  padding: 8px 13px; border-radius: 18px;',
      '  background: linear-gradient(145deg, rgba(255,255,255,0.44) 0%, rgba(224,242,254,0.28) 100%);',
      '  backdrop-filter: blur(22px) saturate(200%); -webkit-backdrop-filter: blur(22px) saturate(200%);',
      '  border: 1px solid rgba(255,255,255,0.72);',
      '  box-shadow: 0 12px 28px -10px rgba(2,132,199,0.28), inset 0 1px 0 rgba(255,255,255,0.88);',
      '  color: #0f172a; font-size: 11.5px; font-weight: 600; line-height: 1.42;',
      '  cursor: pointer; opacity: 0; pointer-events: none; transform: translateY(6px);',
      '  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22,1,0.36,1);',
      '}',
      'html[data-theme="dark"] #rjmWhisper {',
      '  background: linear-gradient(145deg, rgba(15,32,56,0.42) 0%, rgba(10,22,40,0.30) 100%);',
      '  border-color: rgba(186,230,253,0.34); color: #f0f9ff;',
      '  box-shadow: 0 14px 32px -10px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.22);',
      '}',
      '#rjmWhisper.is-show { opacity: 1; pointer-events: auto; transform: translateY(0); }',

      /* Ultra-Clear Frosted Glass Modal Backdrop & Panel */
      '#rjmBackdrop {',
      '  position: fixed; inset: 0; z-index: 196; display: flex;',
      '  align-items: flex-end; justify-content: flex-start; padding: 14px;',
      '  background: rgba(6, 14, 28, 0.20);',
      '  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);',
      '  opacity: 0; pointer-events: none; transition: opacity 0.24s ease;',
      '}',
      '@media (min-width: 640px) { #rjmBackdrop { padding: 22px; } }',
      '#rjmBackdrop.is-open { opacity: 1; pointer-events: auto; }',

      '#rjmLiquidChat {',
      '  width: min(94vw, 430px); height: min(82dvh, 620px);',
      '  display: flex; flex-direction: column; overflow: hidden;',
      '  border-radius: 28px;',
      '  background: linear-gradient(155deg, rgba(255,255,255,0.38) 0%, rgba(235,248,255,0.22) 100%);',
      '  backdrop-filter: blur(26px) saturate(210%); -webkit-backdrop-filter: blur(26px) saturate(210%);',
      '  border: 1.5px solid rgba(255,255,255,0.74);',
      '  box-shadow: 0 28px 64px -18px rgba(14,52,88,0.28), inset 0 1.5px 0 rgba(255,255,255,0.92), inset 0 -1px 0 rgba(14,165,233,0.14);',
      '  color: #0f172a;',
      '  transform: translateY(18px) scale(0.97);',
      '  transition: transform 0.30s cubic-bezier(0.22,1,0.36,1);',
      '}',
      '#rjmBackdrop.is-open #rjmLiquidChat { transform: translateY(0) scale(1); }',
      'html[data-theme="dark"] #rjmLiquidChat {',
      '  background: linear-gradient(155deg, rgba(16,32,54,0.42) 0%, rgba(8,18,34,0.30) 100%);',
      '  border-color: rgba(186,230,253,0.32);',
      '  box-shadow: 0 30px 68px -18px rgba(0,0,0,0.68), inset 0 1.5px 0 rgba(255,255,255,0.22);',
      '  color: #f8fafc;',
      '}',

      '.rjm-head {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 8px;',
      '  padding: 13px 15px 10px;',
      '  border-bottom: 1px solid rgba(255,255,255,0.42);',
      '  background: rgba(255,255,255,0.18);',
      '}',
      'html[data-theme="dark"] .rjm-head { border-bottom-color: rgba(186,230,253,0.16); background: rgba(255,255,255,0.04); }',

      '.rjm-tabs {',
      '  display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;',
      '  padding: 8px 12px;',
      '  border-bottom: 1px solid rgba(255,255,255,0.34);',
      '}',
      'html[data-theme="dark"] .rjm-tabs { border-bottom-color: rgba(186,230,253,0.14); }',

      '.rjm-tab-btn {',
      '  min-height: 32px; padding: 5px 6px; border-radius: 9999px;',
      '  border: 1px solid rgba(255,255,255,0.52);',
      '  background: rgba(255,255,255,0.26);',
      '  color: #0f172a; font-size: 11px; font-weight: 600; cursor: pointer;',
      '  transition: all 0.18s ease; white-space: nowrap;',
      '}',
      'html[data-theme="dark"] .rjm-tab-btn {',
      '  background: rgba(255,255,255,0.08); border-color: rgba(186,230,253,0.22); color: #e2e8f0;',
      '}',
      '.rjm-tab-btn.is-active {',
      '  background: linear-gradient(135deg, rgba(2,132,199,0.88), rgba(20,184,166,0.88));',
      '  border-color: rgba(255,255,255,0.75); color: #ffffff;',
      '  box-shadow: 0 6px 16px -4px rgba(2,132,199,0.42);',
      '}',

      '.rjm-body {',
      '  flex: 1; overflow-y: auto; padding: 12px 14px; display: flex; flex-direction: column; gap: 9px;',
      '}',

      /* Clear Frosted Glass Message Bubbles & Cards */
      '.rjm-bubble {',
      '  padding: 10px 13px; border-radius: 18px; font-size: 12.5px; line-height: 1.56;',
      '  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);',
      '  word-break: break-word;',
      '}',
      '.rjm-bubble.is-ai {',
      '  margin-right: 22px;',
      '  background: rgba(255,255,255,0.46);',
      '  border: 1px solid rgba(255,255,255,0.78);',
      '  color: #0f172a;',
      '  box-shadow: 0 6px 18px -10px rgba(14,52,88,0.18), inset 0 1px 0 rgba(255,255,255,0.85);',
      '}',
      'html[data-theme="dark"] .rjm-bubble.is-ai {',
      '  background: rgba(255,255,255,0.10);',
      '  border-color: rgba(186,230,253,0.24);',
      '  color: #f1f5f9;',
      '  box-shadow: inset 0 1px 0 rgba(255,255,255,0.14);',
      '}',
      '.rjm-bubble.is-user {',
      '  margin-left: 28px;',
      '  background: linear-gradient(135deg, rgba(2,132,199,0.82), rgba(13,148,136,0.82));',
      '  border: 1px solid rgba(186,230,253,0.58);',
      '  color: #ffffff;',
      '}',

      '.rjm-glass-box {',
      '  padding: 11px 13px; border-radius: 18px;',
      '  background: rgba(255,255,255,0.36);',
      '  border: 1px solid rgba(255,255,255,0.68);',
      '  box-shadow: inset 0 1px 0 rgba(255,255,255,0.80);',
      '}',
      'html[data-theme="dark"] .rjm-glass-box {',
      '  background: rgba(255,255,255,0.08);',
      '  border-color: rgba(186,230,253,0.20);',
      '}',

      '.rjm-foot {',
      '  padding: 10px 12px 12px; display: flex; flex-direction: column; gap: 7px;',
      '  border-top: 1px solid rgba(255,255,255,0.42);',
      '  background: rgba(255,255,255,0.16);',
      '}',
      'html[data-theme="dark"] .rjm-foot { border-top-color: rgba(186,230,253,0.16); background: rgba(255,255,255,0.04); }',

      '.rjm-input {',
      '  flex: 1; min-width: 0; min-height: 38px; padding: 7px 13px; border-radius: 9999px;',
      '  background: rgba(255,255,255,0.46);',
      '  border: 1px solid rgba(255,255,255,0.78);',
      '  color: #0f172a; font-size: 13px; outline: none;',
      '}',
      'html[data-theme="dark"] .rjm-input {',
      '  background: rgba(255,255,255,0.10); border-color: rgba(186,230,253,0.28); color: #f8fafc;',
      '}',
      '.rjm-input::placeholder { color: rgba(51,65,85,0.72); }',
      'html[data-theme="dark"] .rjm-input::placeholder { color: rgba(203,213,225,0.68); }',

      '.rjm-pill {',
      '  display: inline-flex; align-items: center; justify-content: center; gap: 5px;',
      '  min-height: 30px; padding: 4px 11px; border-radius: 9999px;',
      '  background: rgba(255,255,255,0.36); border: 1px solid rgba(255,255,255,0.68);',
      '  color: #0f172a; font-size: 11px; font-weight: 600; cursor: pointer;',
      '  transition: all 0.16s ease;',
      '}',
      'html[data-theme="dark"] .rjm-pill {',
      '  background: rgba(255,255,255,0.10); border-color: rgba(186,230,253,0.26); color: #e2e8f0;',
      '}',
      '.rjm-pill.is-active {',
      '  background: linear-gradient(135deg, #0284c7, #0d9488); border-color: rgba(186,230,253,0.78); color: #ffffff;',
      '}',
      '.rjm-pill.is-mic-live {',
      '  background: #e11d48; border-color: #fda4af; color: #ffffff;',
      '}',

      '#rjmMiniToast {',
      '  position: fixed; left: 50%; bottom: 26px; transform: translate(-50%, 14px);',
      '  z-index: 210; padding: 8px 16px; border-radius: 9999px;',
      '  background: rgba(15,23,42,0.88); color: #7dd3fc;',
      '  border: 1px solid rgba(56,189,248,0.45); font-size: 12px; font-weight: 600;',
      '  opacity: 0; pointer-events: none; transition: all 0.22s ease;',
      '}',
      '#rjmMiniToast.is-show { opacity: 1; transform: translate(-50%, 0); }',

      '@media print { #rjmFab, #rjmWhisper, #rjmBackdrop, #rjmMiniToast { display: none !important; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ==========================================================================
  // 5. 3D SEE-THROUGH CRYSTAL WATER DROPLET RENDERER (CANVAS 60 FPS)
  // ==========================================================================
  function triggerWaterSplashTrick() {
    state.hopVel = 0.92;
    state.spinVel = 12.5;
    state.happyUntil = performance.now() + 2600;
    state.splashUntil = performance.now() + 1400;
    for (var i = 0; i < state.nodes.length; i++) {
      state.nodes[i].rVel += (Math.random() - 0.5) * 4.2;
    }
    state.droplets = [];
    for (var d = 0; d < 6; d++) {
      var ang = (d / 6) * Math.PI * 2;
      state.droplets.push({ ang: ang, r: 16, vr: 24 + Math.random() * 14, sz: 3.2 + Math.random() * 2.2, life: 1.0 });
    }
  }

  function renderWaterSlime(ctx, now) {
    var t = (now || 0) * 0.001;
    var dt = lastFrameTs ? Math.min(0.05, (now - lastFrameTs) * 0.001) : 0.016;
    lastFrameTs = now;

    // 1. Update Spring Physics, Blink & Spin
    state.hopY += state.hopVel * dt * 3.8;
    state.hopVel -= 3.2 * dt;
    if (state.hopY < 0) {
      if (state.hopVel < -0.25) state.squish = Math.min(0.24, Math.abs(state.hopVel) * 0.16);
      state.hopY = 0;
      state.hopVel = 0;
    }
    state.squish *= Math.exp(-dt * 9.5);
    state.spinAngle += state.spinVel * dt;
    state.spinVel *= Math.exp(-dt * 4.5);

    state.blinkTimer -= dt;
    if (state.blinkTimer <= 0) {
      state.blinkVal = 1.0;
      state.blinkTimer = 2.6 + Math.random() * 3.0;
    }
    state.blinkVal *= Math.exp(-dt * 14.0);

    for (var ni = 0; ni < state.nodes.length; ni++) {
      var nd = state.nodes[ni];
      nd.rVel += (-nd.rOff * 28.0 - nd.rVel * 5.2) * dt;
      nd.rOff += nd.rVel * dt;
    }

    var dark = isDarkTheme();
    var w = HOST_SIZE, h = HOST_SIZE;
    ctx.clearRect(0, 0, w, h);

    var cx = w * 0.5;
    var bob = Math.sin(t * 2.6) * 2.4;
    var cy = h * 0.50 - state.hopY * 14 + bob;
    var baseR = 29;
    var rx = baseR * (1.06 + state.squish * 0.55);
    var ry = baseR * (0.98 - state.squish * 0.45);

    // 2. Soft Contact Shadow under Floating Crystal Water Orb
    var shScale = Math.max(0.45, 1.0 - state.hopY * 0.18);
    var shG = ctx.createRadialGradient(cx, HOST_SIZE * 0.85, 2, cx, HOST_SIZE * 0.85, 27 * shScale);
    shG.addColorStop(0, dark ? 'rgba(56,189,248,0.30)' : 'rgba(2,132,199,0.22)');
    shG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shG;
    ctx.beginPath();
    ctx.ellipse(cx, HOST_SIZE * 0.85, 27 * shScale, 7.5 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Orbiting Crystal Splash Droplets (during 360° spin trick)
    for (var di = state.droplets.length - 1; di >= 0; di--) {
      var dr = state.droplets[di];
      dr.ang += dt * 3.8;
      dr.r += dr.vr * dt;
      dr.vr *= Math.exp(-dt * 3.5);
      dr.life -= dt * 0.85;
      if (dr.life <= 0) { state.droplets.splice(di, 1); continue; }
      var dx = cx + Math.cos(dr.ang) * dr.r;
      var dy = cy + Math.sin(dr.ang) * dr.r * 0.78;
      ctx.save();
      ctx.globalAlpha = Math.max(0, dr.life);
      ctx.fillStyle = 'rgba(186,230,253,0.48)';
      ctx.strokeStyle = 'rgba(255,255,255,0.88)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(dx, dy, dr.sz, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 4. Organic Droplet Contour Path (pointed teardrop crown + soft liquid waves)
    var pts = [];
    var nCount = state.nodes.length;
    for (var i = 0; i < nCount; i++) {
      var a = (i / nCount) * Math.PI * 2;
      var cosA = Math.cos(a), sinA = Math.sin(a);
      var crownBump = sinA < -0.55 ? Math.pow((-sinA - 0.55) / 0.45, 2) * 7.5 : 0;
      var surfWave = Math.sin(a * 3 + t * 3.1) * 1.15 + Math.cos(a * 2 - t * 2.3) * 0.85;
      var rMod = state.nodes[i].rOff * baseR * 0.08;
      pts.push({
        x: cx + cosA * (rx + surfWave + rMod),
        y: cy + sinA * (ry + crownBump + surfWave + rMod)
      });
    }

    function traceContour() {
      ctx.beginPath();
      var firstMidX = (pts[nCount - 1].x + pts[0].x) * 0.5;
      var firstMidY = (pts[nCount - 1].y + pts[0].y) * 0.5;
      ctx.moveTo(firstMidX, firstMidY);
      for (var k = 0; k < nCount; k++) {
        var cur = pts[k];
        var nxt = pts[(k + 1) % nCount];
        ctx.quadraticCurveTo(cur.x, cur.y, (cur.x + nxt.x) * 0.5, (cur.y + nxt.y) * 0.5);
      }
      ctx.closePath();
    }

    // 5. See-Through Transparent Fresnel Liquid-Crystal Water Body
    ctx.save();
    traceContour();

    // Transparent center -> luminous cyan/sky Fresnel rim refraction
    var bodyGrad = ctx.createRadialGradient(cx - 5, cy - 6, 4, cx, cy, baseR * 1.18);
    if (dark) {
      bodyGrad.addColorStop(0.00, 'rgba(224, 249, 255, 0.06)');
      bodyGrad.addColorStop(0.54, 'rgba(56, 189, 248, 0.16)');
      bodyGrad.addColorStop(0.84, 'rgba(34, 211, 238, 0.36)');
      bodyGrad.addColorStop(1.00, 'rgba(186, 230, 253, 0.62)');
    } else {
      bodyGrad.addColorStop(0.00, 'rgba(255, 255, 255, 0.08)');
      bodyGrad.addColorStop(0.54, 'rgba(14, 165, 233, 0.14)');
      bodyGrad.addColorStop(0.84, 'rgba(2, 132, 199, 0.30)');
      bodyGrad.addColorStop(1.00, 'rgba(255, 255, 255, 0.72)');
    }
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Crisp outer glass refraction rim
    ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.72)' : 'rgba(255, 255, 255, 0.90)';
    ctx.lineWidth = 1.65;
    ctx.stroke();

    // Inner secondary ocean-teal caustic rim
    ctx.clip();
    var caustG = ctx.createRadialGradient(cx, cy + 16, 2, cx, cy + 18, 22);
    caustG.addColorStop(0, dark ? 'rgba(94, 234, 212, 0.42)' : 'rgba(6, 182, 212, 0.32)');
    caustG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = caustG;
    ctx.fillRect(cx - 32, cy - 32, 64, 64);

    // Floating internal micro-bubbles inside the see-through water droplet
    for (var bi = 0; bi < 4; bi++) {
      var bx = cx + Math.sin(t * (1.2 + bi * 0.4) + bi * 1.9) * 14;
      var by = cy + 12 - (((t * (7 + bi * 2) + bi * 11) % 34));
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.beginPath();
      ctx.arc(bx, by, 1.4 + (bi % 2) * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Specular curved glass highlight (top-left)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.beginPath();
    ctx.ellipse(cx - 10, cy - 11, 6.2, 3.0, -0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(cx - 15, cy - 5, 1.7, 0, Math.PI * 2);
    ctx.fill();

    // 6. Expressive Face (Adaptive contrast for Light & Dark Themes)
    var spinX = Math.sin(state.spinAngle) * 12;
    var faceVisible = Math.cos(state.spinAngle) > -0.15;
    if (faceVisible) {
      var lookX = Math.max(-3.5, Math.min(3.5, (state.pointerX - (state.posX + HOST_SIZE * 0.5)) * 0.014)) + spinX;
      var lookY = Math.max(-2.5, Math.min(2.5, (state.pointerY - (state.posY + HOST_SIZE * 0.5)) * 0.012));
      var fx = cx + lookX;
      var fy = cy + 2 + lookY;
      var isHappy = now < state.happyUntil || state.speaking;
      var eyeColor = dark ? '#e0f2fe' : '#0c4a6e';

      // Rosy soft cheeks
      ctx.fillStyle = dark ? 'rgba(251,113,133,0.34)' : 'rgba(244,114,182,0.32)';
      ctx.beginPath();
      ctx.ellipse(fx - 12.5, fy + 4.5, 4.2, 2.3, 0, 0, Math.PI * 2);
      ctx.ellipse(fx + 12.5, fy + 4.5, 4.2, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eyes (blinking or smiling arcs when happy)
      ctx.strokeStyle = eyeColor;
      ctx.fillStyle = eyeColor;
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      [-8.2, 8.2].forEach(function (exOff) {
        var ex = fx + exOff;
        if (isHappy) {
          ctx.beginPath();
          ctx.arc(ex, fy + 0.5, 3.6, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
        } else if (state.blinkVal > 0.42) {
          ctx.beginPath();
          ctx.moveTo(ex - 3.4, fy);
          ctx.lineTo(ex + 3.4, fy);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.ellipse(ex, fy, 3.0, 3.8, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex - 1.0, fy - 1.3, 1.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = eyeColor;
        }
      });

      // Gentle smile or speaking mouth
      ctx.beginPath();
      if (state.speaking) {
        var mouthOpen = 2.2 + Math.abs(Math.sin(t * 14)) * 2.8;
        ctx.fillStyle = dark ? '#38bdf8' : '#0284c7';
        ctx.ellipse(fx, fy + 6.5, 3.2, mouthOpen, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = eyeColor;
        ctx.lineWidth = 1.75;
        ctx.arc(fx, fy + 4.2, 3.8, 0.22 * Math.PI, 0.78 * Math.PI);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ==========================================================================
  // 6. 24kHz TTS VOICE & MICROPHONE SUPPORT
  // ==========================================================================
  function pcmToWavUrl(b64, sr) {
    try {
      var clean = String(b64 || '')
        .replace(/^data:audio\/[^;]+;base64,/i, '')
        .replace(/[\r\n\s]+/g, '')
        .replace(/-/g, '+').replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      var bin = atob(clean);
      var raw = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      if (raw.length > 44 && raw[0] === 0x52 && raw[1] === 0x49 && raw[8] === 0x57 && raw[9] === 0x41) {
        return URL.createObjectURL(new Blob([raw], { type: 'audio/wav' }));
      }
      var sampleRate = sr || 24000;
      var dataLen = raw.byteLength - (raw.byteLength % 2);
      var buf = new ArrayBuffer(44 + dataLen);
      var dv = new DataView(buf);
      var ws = function (o, s) { for (var j = 0; j < s.length; j++) dv.setUint8(o + j, s.charCodeAt(j)); };
      ws(0, 'RIFF'); dv.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 2, true);
      dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      ws(36, 'data'); dv.setUint32(40, dataLen, true);
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    } catch (_) { return ''; }
  }

  function stopVoice() {
    voiceToken += 1;
    state.speaking = false;
    if (audioEl) {
      try { audioEl.onended = null; audioEl.onerror = null; audioEl.pause(); audioEl.currentTime = 0; } catch (_) {}
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  async function speakText(text) {
    var clean = String(text || '').trim().slice(0, 420);
    if (!clean) return;
    stopVoice();
    var tok = ++voiceToken;
    state.speaking = true;
    if (audioEl) { try { audioEl.src = SILENT_WAV; audioEl.play().catch(function () {}); } catch (_) {} }

    var wavUrl = '';
    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGeminiTTS',
          task: 'mentor_fast',
          fast: true,
          text: clean,
          voiceName: 'Sulafat'
        })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64) wavUrl = pcmToWavUrl(b64, 24000);
      }
    } catch (_) {}

    if (voiceToken !== tok) return;
    if (wavUrl && audioEl) {
      await new Promise(function (resolve) {
        audioEl.onended = resolve;
        audioEl.onerror = resolve;
        audioEl.src = wavUrl;
        audioEl.play().catch(resolve);
      });
    } else if ('speechSynthesis' in global) {
      await new Promise(function (resolve) {
        try {
          var u = new SpeechSynthesisUtterance(clean);
          u.lang = getLang() === 'en' ? 'en-US' : 'th-TH';
          u.onend = u.onerror = resolve;
          global.speechSynthesis.speak(u);
        } catch (_) { resolve(); }
      });
    }
    if (voiceToken === tok) state.speaking = false;
  }

  // ==========================================================================
  // 7. BRAIN 9.0 CHAT ENGINE (GEMINI HELIUM + OPTIONAL GOOGLE SEARCH GROUNDING)
  // ==========================================================================
  async function sendQuestion(rawText) {
    var q = String(rawText || '').trim();
    if (!q || state.busy) return;
    stopVoice();

    state.messages.push({ role: 'user', text: q });
    state.inputDraft = '';
    state.busy = true;
    renderModalContent();

    var isEn = getLang() === 'en';
    var ragCtx = buildInternalRagSnippet(q);
    var sysPrompt = (isEn
      ? 'You are Nong Nam, a warm, crystal-clear female AI clinical mentor at the Center of Excellence in Organ Transplantation, Rajavithi Hospital (organ cloud 2.0). Answer concisely, accurately, and kindly based on Thai Red Cross & MOPH standards. Never request or store patient PII.'
      : 'คุณคือ "น้องน้ำ" ผู้ช่วย AI หญิงแสนอบอุ่น ประจำศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี (organ cloud 2.0) ตอบคำถามคลินิก บทเรียน 20 บท Cold Chain 2–4°C และหลัก SPIKES อย่างแม่นยำ กระชับ สุภาพ ลงท้ายด้วย ค่ะ/นะคะ และยึดหลัก Zero-PII เสมอ') +
      (ragCtx ? ('\n\n[Internal e-Learning Context]\n' + ragCtx) : '');

    var contents = state.messages.slice(-8).map(function (m) {
      return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] };
    });

    var reply = '';
    var sources = [];
    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          task: state.searchWeb ? 'mentor_search' : 'mentor_fast',
          fast: !state.searchWeb,
          enableSearch: Boolean(state.searchWeb),
          thinkingLevel: state.searchWeb ? 'low' : 'minimal',
          contents: contents,
          systemInstruction: sysPrompt,
          maxOutputTokens: 640
        })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        reply = String(d.reply || d.text || '').trim();
        if (Array.isArray(d.sources)) sources = d.sources;
      }
    } catch (_) {}

    if (!reply) {
      reply = isEn
        ? 'I could not reach the AI server just now. Key reminders: MAP ≥ 65 mmHg, Cold Chain 2–4°C, Heart/Lungs CIT 4–6h, Kidneys 24–36h, and SPIKES Decoupling.'
        : 'เชื่อมต่อเซิร์ฟเวอร์ AI ชั่วคราวไม่ได้ค่ะ ขอฝากจุดเน้นสำคัญไว้ก่อนนะคะ: MAP ≥ 65 mmHg, Cold Chain 2–4°C, หัวใจ/ปอด 4–6 ชม., ไต 24–36 ชม. และหลัก SPIKES & Decoupling ค่ะ';
    }

    state.messages.push({ role: 'ai', text: reply, sources: sources });
    state.busy = false;
    state.happyUntil = performance.now() + 2400;
    renderModalContent();
  }

  // ==========================================================================
  // 8. RENDER CLEAR FROSTED GLASS MODAL (4 TABS: CHAT / GUIDE / QUIZ / ICU)
  // ==========================================================================
  function renderModalContent() {
    var chatEl = document.getElementById('rjmLiquidChat');
    if (!chatEl) return;
    var isEn = getLang() === 'en';
    var u = getSavedUser();

    if (state.messages.length === 0) {
      state.messages.push({
        role: 'ai',
        text: isEn
          ? 'Hello! I am Nong Nam 3D AI. Ask me about the 20 clinical modules, Cold Chain 2–4°C, SPIKES, or switch tabs for Flash Quizzes and ICU Calculators.'
          : 'สวัสดีค่ะ น้องน้ำ 3D พร้อมช่วยดูแลตลอดการเรียนค่ะ ถามเรื่อง 20 บทเรียน, Cold Chain 2–4°C, SPIKES หรือสลับแท็บไปติวควิซและคำนวณค่า ICU ได้เลยนะคะ 💧'
      });
    }

    var bodyHtml = '';

    if (state.tab === 'chat') {
      bodyHtml = state.messages.map(function (m, idx) {
        var isUser = m.role === 'user';
        var srcHtml = (!isUser && Array.isArray(m.sources) && m.sources.length)
          ? '<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">' +
              m.sources.slice(0, 3).map(function (s) {
                return '<a href="' + esc(s.uri) + '" target="_blank" rel="noopener noreferrer" class="rjm-pill" style="text-decoration:none;font-size:10px;">🔗 ' + esc(String(s.title || 'Source').slice(0, 26)) + '</a>';
              }).join('') +
            '</div>'
          : '';
        return '<div class="rjm-bubble ' + (isUser ? 'is-user' : 'is-ai') + '">' +
          '<div>' + esc(m.text).replace(/\n/g, '<br/>') + '</div>' +
          srcHtml +
          (!isUser
            ? '<div style="margin-top:5px;text-align:right;"><button type="button" data-rjm-speak="' + idx + '" class="rjm-pill" style="min-height:24px;padding:2px 8px;font-size:10px;">🔊 ' + (isEn ? 'Listen' : 'ฟังเสียง') + '</button></div>'
            : '') +
        '</div>';
      }).join('') +
      (state.busy
        ? '<div class="rjm-bubble is-ai" style="font-size:11.5px;">💧 ' + (state.searchWeb
            ? (isEn ? 'Searching live medical references...' : 'น้องน้ำกำลังค้นข้อมูลวิชาการล่าสุดให้ค่ะ...')
            : (isEn ? 'Nong Nam (Gemini Helium) is replying...' : 'น้องน้ำ (Gemini Helium) กำลังพิมพ์คำตอบให้ค่ะ...')) + '</div>'
        : '');
    } else if (state.tab === 'guide') {
      var doneMods = (u && Array.isArray(u.completedLessons)) ? u.completedLessons.length : 0;
      var steps = [
        { k: 'pretest',   ok: Boolean(u && u.pretest && u.pretest !== '-'), th: '1. ทำแบบทดสอบก่อนเรียน (Pre-test 40 ข้อ)', en: '1. Complete Baseline Pre-test (40 Q)' },
        { k: 'lesson',    ok: doneMods >= 16, th: '2. ศึกษาบทเรียนคลินิก 20 บท (' + doneMods + '/20)', en: '2. Study 20 Clinical Modules (' + doneMods + '/20)' },
        { k: 'skilllab',  ok: Boolean(u && u.skillLabPassed), th: '3. ฝึกสื่อสาร 3 มิติ คุณฌิชา (AI Skill Lab)', en: '3. Practice 3D Khun Nicha AI Skill Lab' },
        { k: 'posttest',  ok: Boolean(u && u.passed), th: '4. สอบ Post-test ผ่านเกณฑ์ ≥ 80% (32/40)', en: '4. Pass Post-test ≥ 80% (32/40)' },
        { k: 'certificate', ok: Boolean(u && u.certificateClaimed), th: '5. รับใบประกาศฯ QR & หนังสือรับรอง A4', en: '5. Claim QR Certificate & A4 Letter' }
      ];
      bodyHtml =
        '<div class="rjm-glass-box" style="font-size:12px;">' +
          '<strong>🧭 ' + (isEn ? '5-Step Learning Pathway' : 'เส้นทางการเรียนรู้ครบ 5 ขั้นตอน') + '</strong>' +
          '<div style="font-size:11px;opacity:0.8;margin-top:2px;">' + (isEn ? 'Tap any step to jump there immediately.' : 'แตะที่ขั้นตอนที่ต้องการเพื่อน้องน้ำพาไปทันทีค่ะ') + '</div>' +
        '</div>' +
        steps.map(function (st) {
          return '<button type="button" data-rjm-nav="' + st.k + '" class="rjm-glass-box" style="display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;cursor:pointer;color:inherit;font-size:12px;font-weight:600;">' +
            '<span>' + esc(isEn ? st.en : st.th) + '</span>' +
            '<span style="color:' + (st.ok ? '#10b981' : '#0284c7') + ';">' + (st.ok ? '✓' : '→') + '</span>' +
          '</button>';
        }).join('');
    } else if (state.tab === 'quiz') {
      var qItem = BUILTIN_QUIZ[state.quizIdx % BUILTIN_QUIZ.length];
      var opts = isEn ? qItem.optsEN : qItem.optsTH;
      var answered = state.quizPicked >= 0;
      bodyHtml =
        '<div class="rjm-glass-box" style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;">' +
          '<span>⚡ ' + (isEn ? ('Flash Quiz #' + (state.quizIdx + 1)) : ('ติวควิซข้อที่ ' + (state.quizIdx + 1))) + '</span>' +
          '<span>' + (isEn ? 'Score: ' : 'คะแนน: ') + state.quizScore + '/' + state.quizTotal + '</span>' +
        '</div>' +
        '<div class="rjm-glass-box" style="font-size:12.5px;font-weight:600;line-height:1.5;">' + esc(isEn ? qItem.qEN : qItem.qTH) + '</div>' +
        opts.map(function (op, oi) {
          var bg = '';
          if (answered) {
            if (oi === qItem.ans) bg = 'background:rgba(16,185,129,0.28);border-color:#10b981;';
            else if (oi === state.quizPicked) bg = 'background:rgba(225,29,72,0.24);border-color:#e11d48;';
          }
          return '<button type="button" data-rjm-qopt="' + oi + '" class="rjm-glass-box" style="text-align:left;cursor:pointer;color:inherit;font-size:12px;' + bg + '">' + esc(op) + '</button>';
        }).join('') +
        (answered
          ? '<div class="rjm-glass-box" style="font-size:11.5px;line-height:1.5;">💡 ' + esc(isEn ? qItem.expEN : qItem.expTH) + '</div>' +
            '<button type="button" id="rjmQuizNext" class="rjm-pill is-active" style="min-height:36px;">' + (isEn ? 'Next Question →' : 'ข้อถัดไป →') + '</button>'
          : '');
    } else {
      var mapVal = Math.round((Number(state.icuSbp) + 2 * Number(state.icuDbp)) / 3);
      var mapOk = mapVal >= 65 && mapVal <= 100;
      var naVal = Number(state.icuNa) || 140;
      var fwDeficit = naVal > 140 ? ((0.6 * (Number(state.icuWt) || 60)) * ((naVal / 140) - 1)).toFixed(2) : '0.00';
      bodyHtml =
        '<div class="rjm-glass-box" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">' +
          '<strong>💓 ' + (isEn ? 'Donor MAP Calculator (Target ≥ 65 mmHg)' : 'คำนวณ MAP ผู้บริจาคใน ICU (เป้า ≥ 65 mmHg)') + '</strong>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
            '<label style="font-size:11px;">SBP <input id="rjmSbp" type="number" class="rjm-input" style="width:100%;margin-top:3px;" value="' + state.icuSbp + '" /></label>' +
            '<label style="font-size:11px;">DBP <input id="rjmDbp" type="number" class="rjm-input" style="width:100%;margin-top:3px;" value="' + state.icuDbp + '" /></label>' +
          '</div>' +
          '<div style="font-weight:700;color:' + (mapOk ? '#059669' : '#e11d48') + ';">MAP = ' + mapVal + ' mmHg (' + (mapOk ? (isEn ? 'On DMG Target ✓' : 'อยู่ในเกณฑ์ DMG ✓') : (isEn ? 'Adjust fluids/vasopressor' : 'ควรปรับสารน้ำ/ยากระตุ้นความดัน')) + ')</div>' +
        '</div>' +
        '<div class="rjm-glass-box" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">' +
          '<strong>🧪 ' + (isEn ? 'Central DI Free Water Deficit (Na+ < 155)' : 'คำนวณ Free Water Deficit (คุม Na+ < 155)') + '</strong>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
            '<label style="font-size:11px;">Serum Na+ <input id="rjmNa" type="number" class="rjm-input" style="width:100%;margin-top:3px;" value="' + state.icuNa + '" /></label>' +
            '<label style="font-size:11px;">Weight (kg) <input id="rjmWt" type="number" class="rjm-input" style="width:100%;margin-top:3px;" value="' + state.icuWt + '" /></label>' +
          '</div>' +
          '<div style="font-weight:700;color:' + (naVal < 155 ? '#0284c7' : '#e11d48') + ';">Deficit ≈ ' + fwDeficit + ' L ' + (naVal >= 155 ? (isEn ? '⚠️ High liver risk!' : '⚠️ เสี่ยงต่อตับผู้บริจาค!') : '✓') + '</div>' +
        '</div>' +
        '<div class="rjm-glass-box" style="font-size:11.5px;">' +
          '<strong>❄️ ' + (isEn ? '8-Organ Cold Ischemia Time (CIT)' : 'เวลาทอง Cold Ischemia Time (8 อวัยวะ)') + '</strong>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;">' +
            ORGAN_CIT_TABLE.map(function (o) {
              return '<div style="padding:4px 7px;border-radius:10px;background:rgba(255,255,255,0.22);font-size:10.5px;">' + o.icon + ' ' + esc(isEn ? o.en : o.th) + ': <strong>' + o.cit + '</strong></div>';
            }).join('') +
          '</div>' +
        '</div>';
    }

    var footHtml = state.tab === 'chat'
      ? '<div class="rjm-foot">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">' +
            '<button id="rjmToggleSearch" type="button" class="rjm-pill ' + (state.searchWeb ? 'is-active' : '') + '">🌐 ' + (isEn ? (state.searchWeb ? 'Google Search: ON' : 'Google Search: OFF') : (state.searchWeb ? 'ค้นเว็บสด: เปิด' : 'ค้นเว็บสด: ปิด')) + '</button>' +
            '<div style="display:flex;gap:5px;">' +
              '<button id="rjmQuickCit" type="button" class="rjm-pill">❄️ CIT 8 อวัยวะ</button>' +
              '<button id="rjmQuickSpikes" type="button" class="rjm-pill">💬 SPIKES</button>' +
            '</div>' +
          '</div>' +
          '<form id="rjmChatForm" style="display:flex;align-items:center;gap:6px;">' +
            '<button id="rjmMicBtn" type="button" class="rjm-pill ' + (state.listening ? 'is-mic-live' : '') + '" style="min-height:38px;width:38px;padding:0;" aria-label="ไมค์เสียง">🎙️</button>' +
            '<input id="rjmChatInput" type="text" class="rjm-input" value="' + esc(state.inputDraft) + '" placeholder="' + (isEn ? 'Ask Nong Nam AI...' : 'พิมพ์ถามน้องน้ำได้เลยค่ะ...') + '" autocomplete="off" />' +
            '<button type="submit" class="rjm-pill is-active" style="min-height:38px;padding:0 14px;" ' + (state.busy ? 'disabled' : '') + '>➤</button>' +
          '</form>' +
        '</div>'
      : '';

    chatEl.innerHTML =
      '<div class="rjm-head">' +
        '<div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
          '<span style="font-size:18px;">💧</span>' +
          '<div style="min-width:0;">' +
            '<div style="font-size:13px;font-weight:700;line-height:1.2;">' + (isEn ? 'Nong Nam 3D AI' : 'น้องน้ำ 3D ผู้ช่วย AI') + '</div>' +
            '<div style="font-size:10px;opacity:0.78;font-family:monospace;">BRAIN 9.0 • GEMINI HELIUM</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button id="rjmSpinBtn" type="button" class="rjm-pill" title="เล่นท่าหมุน 360°">✨</button>' +
          '<button id="rjmCloseBtn" type="button" class="rjm-pill" style="width:32px;padding:0;">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="rjm-tabs">' +
        '<button type="button" data-rjm-tab="chat" class="rjm-tab-btn ' + (state.tab === 'chat' ? 'is-active' : '') + '">💬 ' + (isEn ? 'Chat' : 'ถาม AI') + '</button>' +
        '<button type="button" data-rjm-tab="guide" class="rjm-tab-btn ' + (state.tab === 'guide' ? 'is-active' : '') + '">🧭 ' + (isEn ? 'Guide' : 'นำทาง') + '</button>' +
        '<button type="button" data-rjm-tab="quiz" class="rjm-tab-btn ' + (state.tab === 'quiz' ? 'is-active' : '') + '">⚡ ' + (isEn ? 'Quiz' : 'ควิซ') + '</button>' +
        '<button type="button" data-rjm-tab="icu" class="rjm-tab-btn ' + (state.tab === 'icu' ? 'is-active' : '') + '">🩺 ICU</button>' +
      '</div>' +
      '<div id="rjmBodyScroll" class="rjm-body">' + bodyHtml + '</div>' +
      footHtml;

    // Bind modal interactions
    chatEl.querySelector('#rjmCloseBtn').addEventListener('click', closeModal);
    chatEl.querySelector('#rjmSpinBtn').addEventListener('click', function () {
      triggerWaterSplashTrick();
      showMiniToast(isEn ? '💧 Nong Nam crystal spin!' : '💧 น้องน้ำหมุนตัวคริสตัลให้ดูค่ะ!');
    });
    chatEl.querySelectorAll('[data-rjm-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-rjm-tab');
        renderModalContent();
      });
    });

    if (state.tab === 'chat') {
      var scrollBox = chatEl.querySelector('#rjmBodyScroll');
      if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

      chatEl.querySelectorAll('[data-rjm-speak]').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = parseInt(b.getAttribute('data-rjm-speak'), 10);
          if (state.messages[idx]) speakText(state.messages[idx].text);
        });
      });

      var srchBtn = chatEl.querySelector('#rjmToggleSearch');
      if (srchBtn) srchBtn.addEventListener('click', function () {
        state.searchWeb = !state.searchWeb;
        renderModalContent();
      });

      var qCit = chatEl.querySelector('#rjmQuickCit');
      if (qCit) qCit.addEventListener('click', function () {
        sendQuestion(isEn ? 'Summarize Cold Ischemia Time (CIT) for all 8 organs.' : 'ช่วยสรุปเวลาทอง CIT ของอวัยวะทั้ง 8 ชนิดแบบจำง่ายค่ะ');
      });
      var qSpk = chatEl.querySelector('#rjmQuickSpikes');
      if (qSpk) qSpk.addEventListener('click', function () {
        sendQuestion(isEn ? 'Explain SPIKES and Decoupling in organ donation.' : 'อธิบายหลัก SPIKES และ Decoupling แบบสั้นกระชับค่ะ');
      });

      var micBtn = chatEl.querySelector('#rjmMicBtn');
      if (micBtn) micBtn.addEventListener('click', toggleMicInput);

      var inp = chatEl.querySelector('#rjmChatInput');
      if (inp) inp.addEventListener('input', function () { state.inputDraft = inp.value; });

      var form = chatEl.querySelector('#rjmChatForm');
      if (form) form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var v = inp ? inp.value.trim() : '';
        if (v) sendQuestion(v);
      });
    } else if (state.tab === 'guide') {
      chatEl.querySelectorAll('[data-rjm-nav]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-rjm-nav');
          closeModal();
          if (act === 'skilllab') {
            global.location.href = './aiskilllab.html?lang=' + encodeURIComponent(getLang());
          } else {
            global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: act, lessonId: 1 } }));
          }
        });
      });
    } else if (state.tab === 'quiz') {
      chatEl.querySelectorAll('[data-rjm-qopt]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (state.quizPicked >= 0) return;
          var pick = parseInt(b.getAttribute('data-rjm-qopt'), 10);
          var qItem = BUILTIN_QUIZ[state.quizIdx % BUILTIN_QUIZ.length];
          state.quizPicked = pick;
          state.quizTotal += 1;
          if (pick === qItem.ans) {
            state.quizScore += 1;
            triggerWaterSplashTrick();
          }
          renderModalContent();
        });
      });
      var nextBtn = chatEl.querySelector('#rjmQuizNext');
      if (nextBtn) nextBtn.addEventListener('click', function () {
        state.quizIdx = (state.quizIdx + 1) % BUILTIN_QUIZ.length;
        state.quizPicked = -1;
        renderModalContent();
      });
    } else {
      var bindNum = function (sel, key) {
        var el = chatEl.querySelector(sel);
        if (el) el.addEventListener('change', function () { state[key] = Number(el.value) || state[key]; renderModalContent(); });
      };
      bindNum('#rjmSbp', 'icuSbp');
      bindNum('#rjmDbp', 'icuDbp');
      bindNum('#rjmNa', 'icuNa');
      bindNum('#rjmWt', 'icuWt');
    }
  }

  function toggleMicInput() {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      showMiniToast(getLang() === 'en' ? 'Mic unavailable in this browser.' : 'เบราว์เซอร์นี้ไม่รองรับไมค์เสียงค่ะ');
      return;
    }
    if (state.listening && speechRec) {
      try { speechRec.stop(); } catch (_) {}
      state.listening = false;
      renderModalContent();
      return;
    }
    stopVoice();
    var rec = new SR();
    speechRec = rec;
    rec.lang = getLang() === 'en' ? 'en-US' : 'th-TH';
    rec.interimResults = false;
    rec.onstart = function () { state.listening = true; renderModalContent(); };
    rec.onresult = function (ev) {
      var txt = (ev.results && ev.results[0] && ev.results[0][0]) ? String(ev.results[0][0].transcript || '').trim() : '';
      state.listening = false;
      renderModalContent();
      if (txt) sendQuestion(txt);
    };
    rec.onerror = rec.onend = function () { state.listening = false; renderModalContent(); };
    try { rec.start(); } catch (_) { state.listening = false; renderModalContent(); }
  }

  function openModal(tabName) {
    if (tabName && ['chat', 'guide', 'quiz', 'icu'].indexOf(tabName) !== -1) state.tab = tabName;
    state.open = true;
    hideWhisper();
    var bd = document.getElementById('rjmBackdrop');
    if (bd) bd.classList.add('is-open');
    renderModalContent();
  }

  function closeModal() {
    state.open = false;
    stopVoice();
    var bd = document.getElementById('rjmBackdrop');
    if (bd) bd.classList.remove('is-open');
  }

  function showWhisper(msg) {
    var el = document.getElementById('rjmWhisper');
    if (!el || state.open) return;
    el.textContent = msg;
    positionWhisper();
    el.classList.add('is-show');
    clearTimeout(whisperTimer);
    whisperTimer = setTimeout(hideWhisper, 5200);
  }

  function hideWhisper() {
    var el = document.getElementById('rjmWhisper');
    if (el) el.classList.remove('is-show');
  }

  function clampFabPosition() {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    state.posX = Math.max(8, Math.min(vw - HOST_SIZE - 8, state.posX));
    state.posY = Math.max(58, Math.min(vh - HOST_SIZE - 12, state.posY));
  }

  function applyFabTransform() {
    var fab = document.getElementById('rjmFab');
    if (fab) fab.style.transform = 'translate3d(' + Math.round(state.posX) + 'px,' + Math.round(state.posY) + 'px,0)';
    positionWhisper();
  }

  function positionWhisper() {
    var wh = document.getElementById('rjmWhisper');
    if (!wh) return;
    var vw = global.innerWidth || 1024;
    var onRight = state.posX > vw * 0.55;
    wh.style.top = Math.max(12, Math.round(state.posY - 12)) + 'px';
    if (onRight) {
      wh.style.left = Math.max(12, Math.round(state.posX - 240)) + 'px';
    } else {
      wh.style.left = Math.min(vw - 252, Math.round(state.posX + HOST_SIZE - 6)) + 'px';
    }
  }

  // ==========================================================================
  // 9. MOUNT DOM, DRAG PHYSICS & ANIMATION LOOP
  // ==========================================================================
  function purgeLegacyMentorLaunchers() {
    try {
      var legacyIds = ['rjAiMasterOrb', 'rjAiMasterBackdrop', 'rjmLauncher', 'rjMentorFab', 'clinicalMentorFab', 'rjMentorLauncher'];
      for (var i = 0; i < legacyIds.length; i++) {
        var elById = document.getElementById(legacyIds[i]);
        if (elById && elById.parentNode) elById.parentNode.removeChild(elById);
      }
      // Sweep any legacy floating pill injected by learning-core.js ("พี่เลี้ยง & ถาม AI")
      var candidates = document.querySelectorAll('body > button, body > a, body > div');
      for (var j = 0; j < candidates.length; j++) {
        var node = candidates[j];
        if (!node || !node.id && node.id !== '') continue;
        if (node.id === 'appRoot' || node.id === 'rjmFab' || node.id === 'rjmWhisper' || node.id === 'rjmBackdrop' || node.id === 'rjmMiniToast' || node.id === 'appToast' || node.id === 'learnIpModal') continue;
        var txt = String(node.textContent || '').trim();
        if (txt.length > 0 && txt.length <= 42 && /(พี่เลี้ยง\s*&\s*ถาม\s*AI|พี่เลี้ยง\s*AI|Mentor\s*&\s*Ask\s*AI)/i.test(txt)) {
          var cs = global.getComputedStyle ? global.getComputedStyle(node) : null;
          if (!cs || cs.position === 'fixed' || cs.position === 'sticky') {
            node.style.setProperty('display', 'none', 'important');
            node.setAttribute('aria-hidden', 'true');
          }
        }
      }
    } catch (_) {}
  }

  function mountNongNam() {
    if (document.getElementById('rjmFab')) return;
    injectStyles();
    purgeLegacyMentorLaunchers();

    // Watch for late-injected legacy mentor pills and keep them hidden automatically
    try {
      if (typeof MutationObserver === 'function' && document.body) {
        var legacyObs = new MutationObserver(function () { purgeLegacyMentorLaunchers(); });
        legacyObs.observe(document.body, { childList: true, subtree: false });
      }
      global.addEventListener('load', purgeLegacyMentorLaunchers);
      setTimeout(purgeLegacyMentorLaunchers, 1200);
      setTimeout(purgeLegacyMentorLaunchers, 3000);
    } catch (_) {}

    state.posX = 14;
    state.posY = Math.max(120, (global.innerHeight || 768) - HOST_SIZE - 22);
    clampFabPosition();

    // 1. Floating 3D Transparent Crystal Droplet Button
    var fab = document.createElement('button');
    fab.id = 'rjmFab';
    fab.className = 'rjm-fab no-print';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'เปิดผู้ช่วย AI น้องน้ำ 3D');
    var cv = document.createElement('canvas');
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    cv.width = HOST_SIZE * dpr;
    cv.height = HOST_SIZE * dpr;
    fab.appendChild(cv);
    document.body.appendChild(fab);

    // 2. Clear Glass Whisper Bubble
    var wh = document.createElement('div');
    wh.id = 'rjmWhisper';
    wh.className = 'no-print';
    wh.addEventListener('click', function () { openModal('chat'); });
    document.body.appendChild(wh);

    // 3. Clear Frosted Glass Chat Modal
    var bd = document.createElement('div');
    bd.id = 'rjmBackdrop';
    bd.className = 'rjm-backdrop no-print';
    bd.innerHTML = '<div id="rjmLiquidChat" role="dialog" aria-modal="true" aria-label="น้องน้ำ AI"></div>';
    bd.addEventListener('click', function (ev) { if (ev.target === bd) closeModal(); });
    document.body.appendChild(bd);

    // 4. Mini Toast
    var mt = document.createElement('div');
    mt.id = 'rjmMiniToast';
    mt.className = 'no-print';
    document.body.appendChild(mt);

    // Drag & Tap Logic (Short tap opens chat, double-tap spins, drag repositions smoothly)
    var lastTapTs = 0;
    fab.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      state.dragging = true;
      state.dragDist = 0;
      var sx = ev.clientX, sy = ev.clientY;
      var ox = state.posX, oy = state.posY;
      try { fab.setPointerCapture(ev.pointerId); } catch (_) {}

      var onMove = function (mv) {
        if (!state.dragging) return;
        var dx = mv.clientX - sx, dy = mv.clientY - sy;
        state.dragDist = Math.hypot(dx, dy);
        state.posX = ox + dx;
        state.posY = oy + dy;
        clampFabPosition();
        applyFabTransform();
        state.squish = Math.min(0.18, state.dragDist * 0.002);
      };
      var onUp = function () {
        state.dragging = false;
        global.removeEventListener('pointermove', onMove);
        global.removeEventListener('pointerup', onUp);
        global.removeEventListener('pointercancel', onUp);
        if (state.dragDist < 9) {
          var now = performance.now();
          if (now - lastTapTs < 340) {
            triggerWaterSplashTrick();
          } else {
            triggerWaterSplashTrick();
            openModal();
          }
          lastTapTs = now;
        }
      };
      global.addEventListener('pointermove', onMove);
      global.addEventListener('pointerup', onUp);
      global.addEventListener('pointercancel', onUp);
    });

    global.addEventListener('pointermove', function (ev) {
      state.pointerX = ev.clientX;
      state.pointerY = ev.clientY;
    }, { passive: true });

    global.addEventListener('resize', function () {
      clampFabPosition();
      applyFabTransform();
    }, { passive: true });

    global.addEventListener('rjcloud:lang-change', function () {
      if (state.open) renderModalContent();
    });

    applyFabTransform();

    // Start 60 FPS Crystal Water Droplet Animation Loop
    var ctx = cv.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var tick = function (now) {
        requestAnimationFrame(tick);
        if (document.hidden) return;
        try { renderWaterSlime(ctx, now); } catch (_) {}
      };
      requestAnimationFrame(tick);
    }

    // Friendly greeting whisper 3.2 seconds after load
    setTimeout(function () {
      if (!state.open) {
        showWhisper(getLang() === 'en'
          ? '💧 Hi! Tap me anytime for AI Q&A, quizzes, or ICU calculators.'
          : '💧 สวัสดีค่ะ แตะน้องน้ำเพื่อถาม AI, ติวควิซ หรือคำนวณค่า ICU ได้ทุกเมื่อนะคะ');
      }
    }, 3200);
  }

  // Expose Public API for learn-screens.js & external hooks
  var api = {
    version: VERSION,
    open: openModal,
    close: closeModal,
    toggle: function () { if (state.open) closeModal(); else openModal(); },
    ask: function (q) { openModal('chat'); sendQuestion(q); },
    spin: triggerWaterSplashTrick
  };
  global.RJCLOUD_MENTOR_MASTER = api;
  global.RJMentorMaster = api;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountNongNam);
  else mountNongNam();
})(typeof window !== 'undefined' ? window : globalThis);
