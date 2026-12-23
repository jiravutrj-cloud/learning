/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project : organ cloud 2.0 — Nong Nam 3D Living Crystal AI Companion
 * File    : clinical-mentor-master.js (100% Full Standalone Build • v2027.361)
 * Export  : window.RJCLOUD_MENTOR_MASTER / window.RJMentorMaster
 * Features:
 *   1. Disabled automatically inside aiskilllab.html (Khun Nicha 3D Room)
 *   2. Permanently purges legacy "AI Master" / "Mentor & Ask AI" / "พี่เลี้ยง & ถาม AI"
 *      floating buttons in BOTH TH & EN modes (including TH/EN re-renders),
 *      while keeping Nong Nam 3D Crystal Companion 100% intact
 *   3. See-Through 3D Crystal Water Droplet Body + Clear Frosted Glass Chat UI
 *   4. Autonomous Free-Roaming & Auto Cinema Animations across the whole screen
 *   5. Polite Auto-Pause whenever the user is typing + Header 🐾 Toggle Button
 *   6. Gemini Helium Clinical AI Chat (+ Optional Web Search & 24kHz TTS),
 *      10-Step Navigator, Clinical Flash Quiz & Bedside ICU Calculators
 * ============================================================================
 */
(function (global) {
  'use strict';

  // 1. Exclude Khun Nicha's 3D Skill Lab Room (aiskilllab.html)
  try {
    var pathLow = String((global.location && global.location.pathname) || '').toLowerCase();
    if (
      pathLow.indexOf('aiskilllab') !== -1 ||
      (typeof document !== 'undefined' && (document.getElementById('roomView') || document.getElementById('stage3dHost')))
    ) {
      return;
    }
  } catch (_) {}

  // 2. Singleton Guard (Notifies index.html watchdog to hide fallback orb)
  if (global.__RJ_AI_MASTER_SLIME_V361) return;
  global.__RJ_AI_MASTER_SLIME_V361 = true;
  global.__RJ_AI_MASTER_SLIME_V360 = true;
  global.__RJ_AI_MASTER_SLIME_V359 = true;
  global.__RJ_AI_MASTER_SLIME_V358 = true;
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
  global.__RJ_AI_MASTER_SLIME_V272 = true;

  var VERSION = '2027.361-nong-nam-3d-bilingual-purge';
  var WORKER_URL = (global.RJCLOUD_CONFIG && global.RJCLOUD_CONFIG.gatewayUrl)
    ? String(global.RJCLOUD_CONFIG.gatewayUrl).replace(/\/+$/, '')
    : 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var HOST_SIZE = 94;

  // ==========================================================================
  // 3. KNOWLEDGE DATA: 10-STEP GUIDE & CLINICAL FLASH QUIZZES
  // ==========================================================================
  var GUIDE_STEPS = [
    { n: 1, th: 'เข้าสู่ระบบ / ยืนยัน OTP 6 หลัก', en: 'Sign In / 6-Digit OTP', act: null },
    { n: 2, th: 'ทำแบบทดสอบก่อนเรียน (Pre-test 40 ข้อ)', en: 'Take 40-Q Pre-test', act: 'pretest' },
    { n: 3, th: 'ศึกษาบทที่ 1–5: Service Plan, ดวงตา, กฎหมาย', en: 'Modules 1–5: Strategy & Ethics', act: 'lesson', lessonId: 1 },
    { n: 4, th: 'ศึกษาบทที่ 6–10: ปลูกถ่ายไต, NOED, Cold Chain', en: 'Modules 6–10: Kidney & Cold Chain', act: 'lesson', lessonId: 10 },
    { n: 5, th: 'ศึกษาบทที่ 11–13: SPIKES, สมองตาย, ICU DMGs', en: 'Modules 11–13: SPIKES & ICU DMGs', act: 'lesson', lessonId: 11 },
    { n: 6, th: 'ศึกษาบทที่ 14–16: เวลาทอง CIT & ยากดภูมิฯ', en: 'Modules 14–16: CIT & Immunosuppression', act: 'lesson', lessonId: 14 },
    { n: 7, th: 'ศึกษาบทที่ 17–20: โภชนาการ, เนื้อเยื่อ, SBAR', en: 'Modules 17–20: Infection & SBAR', act: 'lesson', lessonId: 17 },
    { n: 8, th: 'ฝึกสื่อสาร 3 มิติ คุณฌิชา (AI Skill Lab)', en: '3D AI Skill Lab (Khun Nicha)', act: 'skilllab' },
    { n: 9, th: 'ทำแบบทดสอบหลังเรียน Post-test (ผ่าน ≥ 80%)', en: 'Pass Post-test (≥ 80%)', act: 'posttest' },
    { n: 10, th: 'รับใบประกาศนียบัตร QR & หนังสือรับรอง A4', en: 'Claim QR Cert & A4 Letter', act: 'certificate' }
  ];

  var QUIZ_BANK = [
    {
      qTH: 'อุณหภูมิมาตรฐาน Cold Chain ในการเก็บรักษาและขนส่งอวัยวะคือเท่าใด?',
      qEN: 'What is the standard Cold Chain temperature for organ transport?',
      optsTH: ['0 °C (น้ำแข็งแห้ง)', '2–4 °C (น้ำแข็งบดละลาย)', '8–12 °C', '15–20 °C'],
      optsEN: ['0 °C (Dry ice)', '2–4 °C (Melting crushed ice)', '8–12 °C', '15–20 °C'],
      ans: 1,
      expTH: 'มาตรฐานคือ 2–4 °C ด้วยน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งหรือสัมผัสน้ำแข็งโดยตรงเพราะเซลล์จะตายจากความเย็นจัดค่ะ',
      expEN: 'Standard Cold Chain is 2–4 °C using melting crushed ice only—never dry ice or direct ice contact.'
    },
    {
      qTH: 'เวลาทอง Cold Ischemia Time (CIT) ของหัวใจและปอดโดยทั่วไปคือช่วงใด?',
      qEN: 'What is the typical Cold Ischemia Time (CIT) window for Heart & Lungs?',
      optsTH: ['1–2 ชั่วโมง', '4–6 ชั่วโมง', '12–18 ชั่วโมง', '24–36 ชั่วโมง'],
      optsEN: ['1–2 hours', '4–6 hours', '12–18 hours', '24–36 hours'],
      ans: 1,
      expTH: 'หัวใจและปอดมี CIT สั้นที่สุดคือ 4–6 ชม. ส่วนตับ 8–12 ชม. และไต 24–36 ชม. ค่ะ',
      expEN: 'Heart & lungs have the shortest CIT at 4–6 hours (Liver 8–12h, Kidneys 24–36h).'
    },
    {
      qTH: 'หลัก Decoupling ในการเจรจาขอรับบริจาคอวัยวะ (SPIKES) หมายถึงอะไร?',
      qEN: 'What does "Decoupling" mean in SPIKES family approach?',
      optsTH: ['รีบแจ้งเรื่องบริจาคทันทีที่แจ้งข่าวร้าย', 'แยกช่วงแจ้งภาวะสมองตายออกจากการเปิดทางเลือกบริจาค พร้อมเว้นความเงียบเยียวยา', 'ให้ญาติเซ็นยินยอมก่อนตรวจสมองตาย', 'ลดจำนวนแพทย์ในห้องสนทนา'],
      optsEN: ['Mention donation immediately with bad news', 'Separate brain-death notification from donation option with compassionate silence', 'Obtain consent before brain-death testing', 'Avoid discussing brain death'],
      ans: 1,
      expTH: 'Decoupling คือการแยกช่วงแจ้งข่าวการเสียชีวิตออกจากการเสนอทางเลือกบริจาค เพื่อให้ญาติได้ยอมรับความสูญเสียก่อนค่ะ',
      expEN: 'Decoupling separates death notification from the donation request so families can process grief first.'
    },
    {
      qTH: 'การเจาะเลือดวัดระดับยากดภูมิคุ้มกัน Tacrolimus (C0 Trough Level) ต้องเจาะเมื่อใด?',
      qEN: 'When should Tacrolimus (C0 trough level) blood be drawn?',
      optsTH: ['หลังกินยามื้อเช้า 2 ชั่วโมง', 'ก่อนกินยามื้อเช้าเสมอ', 'หลังอาหารกลางวัน', 'เวลาใดก็ได้'],
      optsEN: ['2 hours after morning dose', 'Strictly BEFORE the morning dose', 'After lunch', 'Any time of day'],
      ans: 1,
      expTH: 'ต้องเจาะวัด C0 Trough Level ก่อนรับประทานยามื้อเช้าเสมอ และหลีกเลี่ยงเกรปฟรุต/ส้มโอเพราะรบกวน CYP3A4 ค่ะ',
      expEN: 'Always draw C0 trough blood BEFORE the morning dose and avoid grapefruit/pomelo (CYP3A4).'
    },
    {
      qTH: 'เป้าหมายความดันเฉลี่ย (MAP) ในการดูแลผู้บริจาคสมองตายใน ICU (DMGs) คือเท่าใด?',
      qEN: 'What is the target MAP in ICU Donor Management Goals (DMGs)?',
      optsTH: ['≥ 45 mmHg', '60–100 mmHg (เป้าหมายหลัก ≥ 65 mmHg)', '120–150 mmHg', 'ต่ำกว่า 55 mmHg'],
      optsEN: ['≥ 45 mmHg', '60–100 mmHg (Core target ≥ 65 mmHg)', '120–150 mmHg', 'Below 55 mmHg'],
      ans: 1,
      expTH: 'ประคอง MAP ที่ 60–100 mmHg (≥ 65 mmHg) ควบคู่กับการคุมเบาจืด (DI) และอุณหภูมิ 36–37.5 °C ค่ะ',
      expEN: 'Maintain MAP 60–100 mmHg (≥ 65 mmHg) alongside DI control and normothermia.'
    }
  ];

  // ==========================================================================
  // 4. RUNTIME STATE & PHYSICS MEMORY
  // ==========================================================================
  var state = {
    open: false,
    activeTab: 'chat', // 'chat' | 'guide' | 'quiz' | 'icu'
    busy: false,
    speaking: false,
    webSearch: false,
    chatInput: '',
    messages: [],
    quizIdx: 0,
    quizPicked: -1,
    quizScore: 0,
    // ICU Calc State
    calcSbp: '105',
    calcDbp: '65',
    calcHeightCm: '165',
    calcSex: 'female',
    citStartTs: 0,
    citRunning: false,

    // 3D Crystal Water Droplet Physics & Free-Roam State
    posX: 16,
    posY: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    flinging: false,
    dragDist: 0,
    pointerX: 0,
    pointerY: 0,
    hopY: 0,
    hopVel: 0,
    spinAngle: 0,
    spinVel: 0,
    tiltAngle: 0,
    squish: 0,
    squishX: 0,
    blinkTimer: 2.6,
    blinkVal: 0,
    happyUntil: 0,
    splashUntil: 0,
    lastUserTypingTs: 0,
    politePausedNotified: false,

    // Autonomous Playful Roaming & Automatic Cinema Animations
    roamEnabled: true,
    roamMoving: false,
    roamTimer: 4.0,
    roamTargetX: 180,
    roamTargetY: 320,
    roamHopCooldown: 0,

    // Mist-to-Crystal Coalescence & Mist Teleport Dash
    coalescing: false,
    coalesceMode: 'in', // 'in' | 'teleport'
    coalesceProg: 1.0,
    coalesceBurstDone: true,
    coalesceFromX: 60,
    coalesceFromY: 400,
    coalesceToX: 60,
    coalesceToY: 400,
    coalesceParticles: [],

    // 3D Through-Screen Jets, Clinging Glass Drops, Wet Trails & Splash Particles
    screenJets3D: [],
    glassDrops: [],
    glassTrails: [],
    droplets: [],
    fxParticles: [],
    nodes: [],
    bubbles: []
  };

  // Initialize 18 Spring-Physics Surface Nodes & 5 Internal Micro-Bubbles
  for (var nIdx = 0; nIdx < 18; nIdx++) {
    state.nodes.push({ rOff: 0, rVel: 0 });
  }
  for (var bIdx = 0; bIdx < 5; bIdx++) {
    state.bubbles.push({
      ang: (bIdx / 5) * Math.PI * 2,
      rad: 6 + (bIdx % 3) * 5.5,
      size: 1.4 + (bIdx % 3) * 0.85,
      speed: 0.7 + bIdx * 0.22
    });
  }

  var lastFrameTs = 0;
  var whisperTimer = null;
  var miniToastTimer = null;
  var tapTimer = null;
  var voiceAudio = null;
  var voiceToken = 0;
  var citInterval = null;
  var purgeRafScheduled = false;
  try { voiceAudio = new Audio(); voiceAudio.playsInline = true; } catch (_) {}

  // ==========================================================================
  // 5. CORE HELPERS (LANGUAGE, THEME, TYPING GUARD & BILINGUAL LEGACY PURGE)
  // ==========================================================================
  function getLang() {
    try {
      return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th';
    } catch (_) {
      return 'th';
    }
  }

  function isDarkTheme() {
    try {
      return document.documentElement.getAttribute('data-theme') === 'dark';
    } catch (_) {
      return false;
    }
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function isUserTypingNow() {
    var now = performance.now();
    if (state.lastUserTypingTs > 0 && (now - state.lastUserTypingTs) < 3800) return true;
    var ae = document.activeElement;
    if (!ae) return false;
    var tag = String(ae.tagName || '').toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(ae.isContentEditable);
  }

  function showMiniToast(msg) {
    var el = document.getElementById('rjmMiniToast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    clearTimeout(miniToastTimer);
    miniToastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2800);
  }

  function showWhisper(msg, durMs) {
    var wEl = document.getElementById('rjmWhisper');
    if (!wEl || state.open || state.dragging || state.flinging) return;
    wEl.textContent = String(msg || '');
    positionWhisperNearFab();
    wEl.classList.add('is-show');
    clearTimeout(whisperTimer);
    whisperTimer = setTimeout(function () { wEl.classList.remove('is-show'); }, durMs || 4200);
  }

  function hideWhisper() {
    var wEl = document.getElementById('rjmWhisper');
    if (wEl) wEl.classList.remove('is-show');
    clearTimeout(whisperTimer);
  }

  function clampFabPosition() {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    state.posX = Math.max(6, Math.min(Math.max(8, vw - HOST_SIZE - 6), state.posX));
    state.posY = Math.max(52, Math.min(Math.max(60, vh - HOST_SIZE - 8), state.posY));
  }

  function positionWhisperNearFab() {
    var wEl = document.getElementById('rjmWhisper');
    if (!wEl) return;
    var vw = global.innerWidth || 1024;
    var isRightSide = state.posX > vw * 0.52;
    var wx = isRightSide ? Math.max(12, state.posX - 246) : Math.min(vw - 260, state.posX + HOST_SIZE - 4);
    var wy = Math.max(62, state.posY - 8);
    wEl.style.left = Math.round(wx) + 'px';
    wEl.style.top = Math.round(wy) + 'px';
  }

  function applyFabTransform() {
    var fab = document.getElementById('rjmFab');
    if (!fab) return;
    fab.style.transform = 'translate3d(' + state.posX.toFixed(1) + 'px, ' + state.posY.toFixed(1) + 'px, 0)';
    var wEl = document.getElementById('rjmWhisper');
    if (wEl && wEl.classList.contains('is-show')) positionWhisperNearFab();
  }

  // Strictly protect Nong Nam 3D elements from ever being hidden
  function isNongNamElement(nd) {
    if (!nd || nd.nodeType !== 1) return true;
    var id = nd.id || '';
    if (
      id === 'rjmFab' ||
      id === 'rjmLiquidChat' ||
      id === 'rjmWhisper' ||
      id === 'rjmFxStage' ||
      id === 'rjmBackdrop' ||
      id === 'rjmMiniToast' ||
      id === 'appRoot'
    ) {
      return true;
    }
    if (nd.closest && (nd.closest('#rjmLiquidChat') || nd.closest('#rjmFab'))) {
      return true;
    }
    var fab = document.getElementById('rjmFab');
    if (fab && nd.contains && nd.contains(fab)) return true;
    return false;
  }

  // Permanently hide/remove legacy "AI Master" / "Mentor & Ask AI" / "พี่เลี้ยง & ถาม AI"
  // buttons in BOTH TH & EN modes (including inside #appRoot after TH/EN switch)
  var LEGACY_MENTOR_BTN_RE = /(พี่เลี้ยง\s*(&|และ)?\s*ถาม\s*AI|mentor\s*(&|and)?\s*ask\s*ai|^\s*(?:✨|🤖|💬|💧|🟣|🔵|●)?\s*ai\s*master\s*$)/i;

  function hideLegacyNode(el) {
    if (!el || isNongNamElement(el)) return;
    el.style.setProperty('display', 'none', 'important');
    el.style.setProperty('visibility', 'hidden', 'important');
    el.style.setProperty('opacity', '0', 'important');
    el.style.setProperty('pointer-events', 'none', 'important');
    el.setAttribute('aria-hidden', 'true');
  }

  function purgeLegacyMentorButtons() {
    try {
      // 1. Known legacy launcher IDs
      var badIds = [
        'rjAiMasterOrb',
        'rjAiMasterBackdrop',
        'rjmLauncher',
        'rjMentorFab',
        'clinicalMentorFab',
        'rjMentorLauncher',
        'rjmEdgeAura',
        'aiMasterBtn',
        'aiMasterFab',
        'mentorAskAiBtn'
      ];
      for (var i = 0; i < badIds.length; i++) {
        var el = document.getElementById(badIds[i]);
        if (el) hideLegacyNode(el);
      }

      // 2. Bilingual TH/EN text & aria-label sweep (also catches buttons inside #appRoot)
      var nodes = document.querySelectorAll('button, a, [role="button"], div');
      for (var j = 0; j < nodes.length; j++) {
        var nd = nodes[j];
        if (!nd || isNongNamElement(nd)) continue;
        // Skip structural wrapper containers so real page UI is never affected
        if (nd.children && nd.children.length > 6) continue;

        var txt = String(nd.textContent || '').replace(/\s+/g, ' ').trim();
        var aria = String(nd.getAttribute('aria-label') || nd.getAttribute('title') || '').trim();

        var matchTxt = txt.length > 0 && txt.length < 44 && LEGACY_MENTOR_BTN_RE.test(txt);
        var matchAria = aria.length > 0 && aria.length < 60 && LEGACY_MENTOR_BTN_RE.test(aria);

        if (matchTxt || matchAria) {
          hideLegacyNode(nd);
        }
      }
    } catch (_) {}
  }

  function schedulePurgeLegacyButtons() {
    if (purgeRafScheduled) return;
    purgeRafScheduled = true;
    requestAnimationFrame(function () {
      purgeRafScheduled = false;
      purgeLegacyMentorButtons();
    });
  }

  // ==========================================================================
  // 6. INJECT CLEAR FROSTED GLASS STYLES (TRANSPARENT DROPLET + GLASS MODAL)
  // ==========================================================================
  function injectStyles() {
    if (document.getElementById('rjmCrystalStyles')) return;
    var style = document.createElement('style');
    style.id = 'rjmCrystalStyles';
    style.textContent = [
      /* Pre-paint suppression for legacy AI Master / Mentor buttons (Nong Nam #rjmFab stays active) */
      '#rjAiMasterOrb, #rjAiMasterBackdrop, #rjmLauncher, #rjMentorFab, #clinicalMentorFab, #rjMentorLauncher, #rjmEdgeAura, #aiMasterBtn, #aiMasterFab, #mentorAskAiBtn {',
      '  display: none !important; visibility: hidden !important; opacity: 0 !important; pointer-events: none !important;',
      '}',

      '#rjmFab {',
      '  position: fixed; left: 0; top: 0; width: ' + HOST_SIZE + 'px; height: ' + HOST_SIZE + 'px;',
      '  z-index: 148; cursor: grab; user-select: none; touch-action: none;',
      '  background: transparent; border: none; padding: 0; outline: none;',
      '  will-change: transform;',
      '}',
      '#rjmFab:active { cursor: grabbing; }',
      '#rjmFab canvas { display: block; width: 100%; height: 100%; pointer-events: none; }',

      '#rjmFxStage {',
      '  position: fixed; inset: 0; width: 100vw; height: 100vh;',
      '  z-index: 152; pointer-events: none; display: block;',
      '}',

      /* Clear Frosted Glass Whisper Bubble */
      '#rjmWhisper {',
      '  position: fixed; z-index: 147; max-width: 252px; padding: 9px 13px;',
      '  border-radius: 18px; font-size: 11.5px; line-height: 1.45; font-weight: 500;',
      '  color: #0f172a; background: rgba(255, 255, 255, 0.34);',
      '  backdrop-filter: blur(22px) saturate(210%); -webkit-backdrop-filter: blur(22px) saturate(210%);',
      '  border: 1px solid rgba(255, 255, 255, 0.72);',
      '  box-shadow: 0 12px 28px -10px rgba(2, 132, 199, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.88);',
      '  opacity: 0; transform: translateY(6px) scale(0.95); pointer-events: none;',
      '  transition: opacity 0.26s ease, transform 0.28s cubic-bezier(0.22,1,0.36,1);',
      '}',
      'html[data-theme="dark"] #rjmWhisper {',
      '  color: #f0f9ff; background: rgba(12, 24, 42, 0.36);',
      '  border-color: rgba(186, 230, 253, 0.34);',
      '  box-shadow: 0 14px 32px -10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.22);',
      '}',
      '#rjmWhisper.is-show { opacity: 1; transform: translateY(0) scale(1); }',

      /* Clear Frosted Glass Chat Modal */
      '#rjmBackdrop {',
      '  position: fixed; inset: 0; z-index: 194; display: none;',
      '  background: rgba(8, 16, 30, 0.14); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);',
      '}',
      '#rjmBackdrop.is-open { display: block; }',

      '#rjmLiquidChat {',
      '  position: fixed; left: 16px; bottom: 18px; z-index: 196;',
      '  width: min(94vw, 412px); height: min(80dvh, 610px);',
      '  display: none; flex-direction: column; border-radius: 28px; overflow: hidden;',
      '  background: linear-gradient(155deg, rgba(255,255,255,0.34) 0%, rgba(236,248,255,0.22) 100%);',
      '  backdrop-filter: blur(26px) saturate(215%); -webkit-backdrop-filter: blur(26px) saturate(215%);',
      '  border: 1.25px solid rgba(255, 255, 255, 0.76);',
      '  box-shadow: 0 28px 64px -16px rgba(14, 52, 88, 0.28), inset 0 1.5px 0 rgba(255, 255, 255, 0.92);',
      '  color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Anuphan", sans-serif;',
      '}',
      'html[data-theme="dark"] #rjmLiquidChat {',
      '  background: linear-gradient(155deg, rgba(14, 28, 48, 0.42) 0%, rgba(8, 18, 34, 0.28) 100%);',
      '  border-color: rgba(186, 230, 253, 0.32);',
      '  box-shadow: 0 28px 64px -14px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.20);',
      '  color: #f8fafc;',
      '}',
      '#rjmLiquidChat.is-open { display: flex; animation: rjmPopIn 0.28s cubic-bezier(0.22,1,0.36,1) both; }',
      '@keyframes rjmPopIn { from { opacity: 0; transform: translateY(16px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }',

      '.rjm-head {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 8px;',
      '  padding: 12px 14px; border-bottom: 1px solid rgba(255,255,255,0.42);',
      '  background: rgba(255, 255, 255, 0.16);',
      '}',
      'html[data-theme="dark"] .rjm-head { border-bottom-color: rgba(186,230,253,0.16); background: rgba(255,255,255,0.04); }',

      '.rjm-tabs {',
      '  display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;',
      '  padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.32);',
      '}',
      'html[data-theme="dark"] .rjm-tabs { border-bottom-color: rgba(186,230,253,0.12); }',

      '.rjm-pill {',
      '  display: inline-flex; align-items: center; justify-content: center; gap: 4px;',
      '  min-height: 31px; padding: 4px 10px; border-radius: 9999px; font-size: 11px; font-weight: 600;',
      '  background: rgba(255, 255, 255, 0.32); border: 1px solid rgba(255, 255, 255, 0.68);',
      '  color: inherit; cursor: pointer; touch-action: manipulation; transition: all 0.18s ease;',
      '}',
      'html[data-theme="dark"] .rjm-pill { background: rgba(255, 255, 255, 0.08); border-color: rgba(186, 230, 253, 0.24); }',
      '.rjm-pill:hover { border-color: #0284c7; transform: translateY(-1px); }',
      '.rjm-pill.is-active {',
      '  background: linear-gradient(135deg, rgba(2,132,199,0.88), rgba(20,184,166,0.88));',
      '  color: #ffffff !important; border-color: rgba(255,255,255,0.75);',
      '  box-shadow: 0 6px 16px -4px rgba(2, 132, 199, 0.45);',
      '}',

      '.rjm-body { flex: 1; overflow-y: auto; padding: 12px 13px; display: flex; flex-direction: column; gap: 8px; }',

      '.rjm-msg {',
      '  padding: 10px 13px; border-radius: 18px; font-size: 12.5px; line-height: 1.52; max-width: 88%;',
      '  word-break: break-word;',
      '}',
      '.rjm-msg.ai {',
      '  align-self: flex-start;',
      '  background: rgba(255, 255, 255, 0.42); border: 1px solid rgba(255, 255, 255, 0.76);',
      '  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);',
      '}',
      'html[data-theme="dark"] .rjm-msg.ai { background: rgba(15, 32, 54, 0.44); border-color: rgba(186, 230, 253, 0.24); }',
      '.rjm-msg.user {',
      '  align-self: flex-end; color: #ffffff;',
      '  background: linear-gradient(135deg, rgba(2,132,199,0.86), rgba(13,148,136,0.86));',
      '  border: 1px solid rgba(186, 230, 253, 0.55);',
      '}',

      '.rjm-foot {',
      '  padding: 10px 12px; border-top: 1px solid rgba(255,255,255,0.38);',
      '  background: rgba(255, 255, 255, 0.14); display: flex; flex-direction: column; gap: 6px;',
      '}',
      'html[data-theme="dark"] .rjm-foot { border-top-color: rgba(186,230,253,0.14); background: rgba(255,255,255,0.03); }',

      '.rjm-input {',
      '  flex: 1; min-width: 0; min-height: 38px; padding: 7px 12px; border-radius: 9999px;',
      '  background: rgba(255, 255, 255, 0.44); border: 1px solid rgba(255, 255, 255, 0.78);',
      '  color: inherit; font-size: 13px; outline: none;',
      '}',
      'html[data-theme="dark"] .rjm-input { background: rgba(10, 22, 38, 0.48); border-color: rgba(186, 230, 253, 0.26); }',
      '.rjm-input:focus { border-color: #0284c7; }',

      '.rjm-card {',
      '  padding: 10px 12px; border-radius: 16px;',
      '  background: rgba(255, 255, 255, 0.36); border: 1px solid rgba(255, 255, 255, 0.72);',
      '  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);',
      '}',
      'html[data-theme="dark"] .rjm-card { background: rgba(16, 32, 54, 0.38); border-color: rgba(186, 230, 253, 0.22); }',

      '#rjmMiniToast {',
      '  position: fixed; bottom: 20px; left: 50%; transform: translate(-50%, 16px); z-index: 210;',
      '  padding: 8px 16px; border-radius: 9999px; font-size: 12px; font-weight: 600;',
      '  background: rgba(15, 23, 42, 0.84); color: #e0f2fe;',
      '  backdrop-filter: blur(18px); border: 1px solid rgba(125, 211, 252, 0.45);',
      '  opacity: 0; pointer-events: none; transition: opacity 0.22s ease, transform 0.24s ease;',
      '}',
      '#rjmMiniToast.is-show { opacity: 1; transform: translate(-50%, 0); }',

      '@media (max-width: 640px) {',
      '  #rjmLiquidChat { left: 3vw; bottom: 12px; width: 94vw; height: 78dvh; }',
      '  .rjm-input { font-size: 16px; }',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  // ==========================================================================
  // 7. CINEMA WATER FX ENGINE (MIST COALESCENCE, MIST TELEPORT, 3D SCREEN SPRAY)
  // ==========================================================================
  function jiggleSurfaceNodes(power) {
    var p = Number(power) || 4.0;
    for (var i = 0; i < state.nodes.length; i++) {
      state.nodes[i].rVel += (Math.random() - 0.5) * p;
    }
  }

  function triggerMistCoalescence() {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    state.coalescing = true;
    state.coalesceMode = 'in';
    state.coalesceProg = 0.001;
    state.coalesceBurstDone = false;
    state.coalesceParticles = [];
    state.roamMoving = false;
    state.roamTimer = 4.4;
    hideWhisper();

    var maxRad = Math.min(460, Math.max(200, Math.hypot(vw, vh) * 0.34));
    for (var i = 0; i < 92; i++) {
      var ang = Math.random() * Math.PI * 2;
      var dist = 68 + Math.pow(Math.random(), 0.72) * maxRad;
      var isRibbon = i % 5 === 0;
      state.coalesceParticles.push({
        angle: ang,
        startRadius: dist,
        spinSpeed: (isRibbon ? 3.2 : 2.1) + Math.random() * 2.4,
        delay: Math.random() * 0.22,
        size: isRibbon ? (2.2 + Math.random() * 2.4) : (1.5 + Math.random() * 3.3),
        isRibbon: isRibbon,
        twinklePh: Math.random() * Math.PI * 2,
        arcSide: (Math.random() - 0.5) * 2
      });
    }
  }

  function triggerMistTeleportDash(destX, destY) {
    state.coalescing = true;
    state.coalesceMode = 'teleport';
    state.coalesceProg = 0.001;
    state.coalesceBurstDone = false;
    state.coalesceFromX = state.posX + HOST_SIZE * 0.5;
    state.coalesceFromY = state.posY + HOST_SIZE * 0.5;
    state.coalesceToX = destX + HOST_SIZE * 0.5;
    state.coalesceToY = destY + HOST_SIZE * 0.5;
    state.roamTargetX = destX;
    state.roamTargetY = destY;
    state.roamMoving = false;
    state.coalesceParticles = [];
    hideWhisper();

    spawnScreenWaterSpray(state.coalesceFromX, state.coalesceFromY, 'spin', 0, -1);

    for (var i = 0; i < 76; i++) {
      var isRibbon = i % 4 === 0;
      state.coalesceParticles.push({
        angle: (i / 76) * Math.PI * 2 + Math.random() * 0.3,
        startRadius: 16 + Math.random() * 58,
        spinSpeed: 2.2 + Math.random() * 2.5,
        delay: Math.random() * 0.16,
        size: isRibbon ? (2.1 + Math.random() * 2.1) : (1.6 + Math.random() * 2.8),
        isRibbon: isRibbon,
        twinklePh: Math.random() * Math.PI * 2,
        arcSide: (Math.random() - 0.5) * 140
      });
    }
  }

  function spawnGlassImpactDrop(x, y, radius) {
    var r = Math.max(4.5, Math.min(20, radius || (7 + Math.random() * 9)));
    state.glassDrops.push({
      x: x,
      y: y,
      r: r,
      vy: 0,
      clingTime: 0.45 + Math.random() * 1.15,
      slideSpeed: 22 + r * 3.8 + Math.random() * 26,
      wobblePh: Math.random() * Math.PI * 2,
      life: 4.2 + Math.random() * 2.4,
      maxLife: 6.5,
      trailAccum: 0,
      impactFlash: 1.0
    });
    state.fxParticles.push({
      kind: 'ring', x: x, y: y, vx: 0, vy: 0, r: r * 0.85, life: 0.36, maxLife: 0.36
    });
    for (var s = 0; s < 4; s++) {
      var sa = (s / 4) * Math.PI * 2 + Math.random() * 0.8;
      var sr = r * (1.2 + Math.random() * 1.05);
      state.glassTrails.push({
        x: x + Math.cos(sa) * sr,
        y: y + Math.sin(sa) * sr,
        r: 1.4 + Math.random() * 1.8,
        life: 2.2 + Math.random() * 1.5,
        maxLife: 3.7
      });
    }
    if (state.glassDrops.length > 32) {
      state.glassDrops.splice(0, state.glassDrops.length - 32);
    }
  }

  function triggerThroughScreenSpray(jetCount) {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var ox = state.posX + HOST_SIZE * 0.5;
    var oy = state.posY + HOST_SIZE * 0.44;
    var count = jetCount || 22;

    state.coalescing = false;
    state.coalesceProg = 1.0;
    state.hopVel = 1.12;
    state.spinVel = 13.5;
    state.squish = 0.24;
    state.happyUntil = performance.now() + 2800;
    state.splashUntil = performance.now() + 1600;
    jiggleSurfaceNodes(6.2);

    spawnScreenWaterSpray(ox, oy, 'fountain', 0, -1);

    for (var i = 0; i < count; i++) {
      var targetX = vw * (0.08 + Math.random() * 0.84);
      var targetY = vh * (0.08 + Math.random() * 0.78);
      var willStick = i < Math.min(15, Math.round(count * 0.65));
      state.screenJets3D.push({
        ox: ox + (Math.random() - 0.5) * 14,
        oy: oy + (Math.random() - 0.5) * 14,
        tx: targetX,
        ty: targetY,
        z: 0.02,
        vz: 1.55 + Math.random() * 1.35,
        arcLift: 36 + Math.random() * 88,
        baseR: 2.2 + Math.random() * 3.0,
        delay: Math.random() * 0.22,
        willStick: willStick,
        prevX: ox,
        prevY: oy
      });
    }
  }

  function spawnScreenWaterSpray(originX, originY, mode, nx, ny) {
    var count = mode === 'spin' ? 26 : (mode === 'fountain' ? 18 : 14);
    for (var i = 0; i < count; i++) {
      var vx = 0, vy = 0, sz = 2.5 + Math.random() * 3.1;
      if (mode === 'fountain') {
        vx = (Math.random() - 0.5) * 280;
        vy = -(250 + Math.random() * 230);
      } else if (mode === 'spin') {
        var ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
        var spd = 170 + Math.random() * 235;
        vx = Math.cos(ang) * spd;
        vy = Math.sin(ang) * spd - 85;
      } else {
        var baseAng = Math.atan2(ny || -0.6, nx || 0);
        var bAng = baseAng + (Math.random() - 0.5) * 1.45;
        var bSpd = 125 + Math.random() * 225;
        vx = Math.cos(bAng) * bSpd;
        vy = Math.sin(bAng) * bSpd - 55;
      }
      state.fxParticles.push({
        kind: i % 4 === 0 ? 'sparkle' : 'drop',
        x: originX + (Math.random() - 0.5) * 12,
        y: originY + (Math.random() - 0.5) * 12,
        vx: vx, vy: vy, r: sz,
        life: 0.72 + Math.random() * 0.52,
        maxLife: 1.24
      });
    }
    state.fxParticles.push({
      kind: 'ring', x: originX, y: originY, vx: 0, vy: 0, r: 14, life: 0.46, maxLife: 0.46
    });
    if (state.fxParticles.length > 160) {
      state.fxParticles.splice(0, state.fxParticles.length - 160);
    }
  }

  function triggerWaterSplashTrick(sprayMode) {
    if (sprayMode === 'screen3d') {
      triggerThroughScreenSpray(24);
      return;
    }
    state.coalescing = false;
    state.coalesceProg = 1.0;
    state.hopVel = 1.05;
    state.spinVel = 13.5;
    state.happyUntil = performance.now() + 2600;
    state.splashUntil = performance.now() + 1400;
    jiggleSurfaceNodes(5.2);
    state.droplets = [];
    for (var d = 0; d < 6; d++) {
      var ang = (d / 6) * Math.PI * 2;
      state.droplets.push({ ang: ang, r: 16, vr: 26 + Math.random() * 14, sz: 3.0 + Math.random() * 2.2, life: 1.0 });
    }
    spawnScreenWaterSpray(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.42, sprayMode || 'spin', 0, -1);
  }

  function renderFxStage(fxCtx, dt, now) {
    if (!fxCtx) return;
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var cv = fxCtx.canvas;
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var rw = Math.round(vw * dpr), rh = Math.round(vh * dpr);
    if (cv.width !== rw || cv.height !== rh) {
      cv.width = rw;
      cv.height = rh;
    }

    var hasAnyFx = state.coalescing ||
      state.fxParticles.length > 0 ||
      state.screenJets3D.length > 0 ||
      state.glassDrops.length > 0 ||
      state.glassTrails.length > 0;

    if (!hasAnyFx) {
      if (cv.dataset.dirty === '1') {
        fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        fxCtx.clearRect(0, 0, vw, vh);
        cv.dataset.dirty = '0';
      }
      return;
    }

    cv.dataset.dirty = '1';
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fxCtx.clearRect(0, 0, vw, vh);

    var dark = isDarkTheme();
    var tSec = (now || 0) * 0.001;

    // LAYER 1: SWIRLING MIST-TO-CRYSTAL COALESCENCE & MIST TELEPORT DASH
    if (state.coalescing) {
      var rate = state.coalesceMode === 'teleport' ? 0.58 : 0.48;
      state.coalesceProg = Math.min(1.0, state.coalesceProg + dt * rate);
      var pAll = state.coalesceProg;

      if (state.coalesceMode === 'teleport') {
        if (pAll >= 0.45 && state.posX !== state.roamTargetX) {
          state.posX = state.roamTargetX;
          state.posY = state.roamTargetY;
          clampFabPosition();
          applyFabTransform();
        }
        var tSmooth = pAll < 0.5 ? (2 * pAll * pAll) : (1 - Math.pow(-2 * pAll + 2, 2) / 2);
        var coreX = state.coalesceFromX + (state.coalesceToX - state.coalesceFromX) * tSmooth;
        var coreY = state.coalesceFromY + (state.coalesceToY - state.coalesceFromY) * tSmooth - Math.sin(pAll * Math.PI) * 54;

        var tHalo = Math.sin(pAll * Math.PI) * 0.55;
        if (tHalo > 0.01) {
          var thg = fxCtx.createRadialGradient(coreX, coreY, 2, coreX, coreY, 52);
          thg.addColorStop(0, dark ? 'rgba(224,242,254,' + tHalo.toFixed(3) + ')' : 'rgba(14,165,233,' + (tHalo * 0.7).toFixed(3) + ')');
          thg.addColorStop(1, 'rgba(56,189,248,0)');
          fxCtx.fillStyle = thg;
          fxCtx.beginPath(); fxCtx.arc(coreX, coreY, 52, 0, Math.PI * 2); fxCtx.fill();
        }

        for (var ti0 = 0; ti0 < state.coalesceParticles.length; ti0++) {
          var tp = state.coalesceParticles[ti0];
          var spreadEnv = Math.sin(pAll * Math.PI);
          var angT = tp.angle + pAll * tp.spinSpeed * 2.6;
          var radT = tp.startRadius * spreadEnv;
          var pxT = coreX + Math.cos(angT) * radT;
          var pyT = coreY + Math.sin(angT) * radT + tp.arcSide * spreadEnv * 0.18;

          fxCtx.save();
          fxCtx.globalAlpha = Math.max(0, Math.min(1, spreadEnv * 1.15));
          if (tp.isRibbon) {
            var ppx = pxT - Math.cos(angT) * 14;
            var ppy = pyT - Math.sin(angT) * 14;
            var lgT = fxCtx.createLinearGradient(pxT, pyT, ppx, ppy);
            lgT.addColorStop(0, dark ? '#f0f9ff' : '#0284c7');
            lgT.addColorStop(1, 'rgba(56,189,248,0)');
            fxCtx.strokeStyle = lgT;
            fxCtx.lineWidth = tp.size;
            fxCtx.lineCap = 'round';
            fxCtx.beginPath(); fxCtx.moveTo(ppx, ppy); fxCtx.lineTo(pxT, pyT); fxCtx.stroke();
          } else {
            fxCtx.fillStyle = dark ? 'rgba(186,230,253,0.90)' : 'rgba(14,165,233,0.75)';
            fxCtx.beginPath(); fxCtx.arc(pxT, pyT, tp.size, 0, Math.PI * 2); fxCtx.fill();
          }
          fxCtx.restore();
        }

        if (pAll >= 0.76 && !state.coalesceBurstDone) {
          state.coalesceBurstDone = true;
          state.hopVel = 0.92;
          state.spinVel = 8.5;
          state.squish = 0.22;
          state.happyUntil = performance.now() + 2400;
          jiggleSurfaceNodes(5.8);
          spawnScreenWaterSpray(state.coalesceToX, state.coalesceToY, 'fountain', 0, -1);
        }
      } else {
        var targetX = state.posX + HOST_SIZE * 0.5;
        var targetY = state.posY + HOST_SIZE * 0.5;
        var haloAlpha = Math.sin(pAll * Math.PI) * 0.65;
        if (haloAlpha > 0.01) {
          var hRad = 22 + pAll * 58;
          var hg = fxCtx.createRadialGradient(targetX, targetY, 2, targetX, targetY, hRad);
          hg.addColorStop(0, dark ? 'rgba(224,242,254,' + (haloAlpha * 0.95).toFixed(3) + ')' : 'rgba(14,165,233,' + (haloAlpha * 0.65).toFixed(3) + ')');
          hg.addColorStop(0.55, dark ? 'rgba(56,189,248,' + (haloAlpha * 0.42).toFixed(3) + ')' : 'rgba(56,189,248,' + (haloAlpha * 0.26).toFixed(3) + ')');
          hg.addColorStop(1, 'rgba(56,189,248,0)');
          fxCtx.fillStyle = hg;
          fxCtx.beginPath(); fxCtx.arc(targetX, targetY, hRad, 0, Math.PI * 2); fxCtx.fill();
        }

        for (var ci = 0; ci < state.coalesceParticles.length; ci++) {
          var cp = state.coalesceParticles[ci];
          var lp = Math.max(0, Math.min(1, (pAll - cp.delay) / Math.max(0.15, 0.86 - cp.delay)));
          if (lp <= 0 || lp >= 1) continue;

          var easeIn = 1 - Math.pow(1 - lp, 2.4);
          var rad = cp.startRadius * (1 - easeIn);
          var ang = cp.angle + easeIn * cp.spinSpeed * 2.4;
          var px = targetX + Math.cos(ang) * rad;
          var py = targetY + Math.sin(ang) * rad;
          var fade = Math.sin(lp * Math.PI);
          var tw = 0.65 + 0.35 * Math.sin(tSec * 9.0 + cp.twinklePh);

          fxCtx.save();
          fxCtx.globalAlpha = Math.min(1, fade * tw * (cp.isRibbon ? 0.86 : 0.95));
          if (cp.isRibbon) {
            var prevRad = rad + 18 * (1 - lp) + 6;
            var prevAng = ang - 0.16;
            var rx0 = targetX + Math.cos(prevAng) * prevRad;
            var ry0 = targetY + Math.sin(prevAng) * prevRad;
            var lg = fxCtx.createLinearGradient(px, py, rx0, ry0);
            lg.addColorStop(0, dark ? '#f0f9ff' : '#0284c7');
            lg.addColorStop(0.5, '#38bdf8');
            lg.addColorStop(1, 'rgba(56,189,248,0)');
            fxCtx.strokeStyle = lg;
            fxCtx.lineWidth = cp.size;
            fxCtx.lineCap = 'round';
            fxCtx.beginPath(); fxCtx.moveTo(rx0, ry0); fxCtx.lineTo(px, py); fxCtx.stroke();
          } else {
            var dr = cp.size * (0.55 + (1 - lp) * 0.7);
            fxCtx.fillStyle = dark ? 'rgba(186,230,253,0.88)' : 'rgba(14,165,233,0.72)';
            fxCtx.beginPath(); fxCtx.arc(px, py, dr, 0, Math.PI * 2); fxCtx.fill();
            fxCtx.fillStyle = '#ffffff';
            fxCtx.beginPath(); fxCtx.arc(px - dr * 0.25, py - dr * 0.25, dr * 0.35, 0, Math.PI * 2); fxCtx.fill();
          }
          fxCtx.restore();
        }

        if (pAll >= 0.72 && !state.coalesceBurstDone) {
          state.coalesceBurstDone = true;
          state.hopVel = 1.05;
          state.spinVel = 9.5;
          state.squish = 0.22;
          state.happyUntil = performance.now() + 2600;
          jiggleSurfaceNodes(6.8);
          spawnScreenWaterSpray(targetX, targetY, 'spin', 0, -1);
        }
      }

      if (pAll >= 1.0) {
        state.coalescing = false;
        state.coalesceParticles = [];
      }
    }

    // LAYER 2: 2D WATER SPLASHES, WALL BOUNCES & RIPPLE RINGS
    for (var i = state.fxParticles.length - 1; i >= 0; i--) {
      var p = state.fxParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        state.fxParticles.splice(i, 1);
        continue;
      }
      var alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      if (p.kind === 'ring') {
        p.r += dt * 145;
        fxCtx.save();
        fxCtx.globalAlpha = alpha * 0.65;
        fxCtx.strokeStyle = dark ? '#7dd3fc' : '#0284c7';
        fxCtx.lineWidth = 2.0;
        fxCtx.beginPath(); fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); fxCtx.stroke();
        fxCtx.restore();
        continue;
      }

      p.vy += 680 * dt;
      p.vx *= Math.pow(0.96, dt * 12);
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.y > vh - 6 && p.vy > 0) {
        p.y = vh - 6;
        p.vy = -p.vy * 0.38;
        p.vx *= 0.72;
      }

      fxCtx.save();
      fxCtx.globalAlpha = alpha;
      if (p.kind === 'sparkle') {
        fxCtx.fillStyle = dark ? '#e0f2fe' : '#0ea5e9';
        fxCtx.beginPath(); fxCtx.arc(p.x, p.y, p.r * 0.78, 0, Math.PI * 2); fxCtx.fill();
      } else {
        var angP = Math.atan2(p.vy, p.vx);
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(angP);
        fxCtx.fillStyle = dark ? 'rgba(125,211,252,0.52)' : 'rgba(14,165,233,0.40)';
        fxCtx.strokeStyle = 'rgba(255,255,255,0.88)';
        fxCtx.lineWidth = 1.0;
        fxCtx.beginPath();
        fxCtx.ellipse(0, 0, p.r * 1.48, p.r * 0.88, 0, 0, Math.PI * 2);
        fxCtx.fill();
        fxCtx.stroke();
      }
      fxCtx.restore();
    }

    // LAYER 3: 3D PERSPECTIVE WATER JETS FLYING THROUGH THE SCREEN
    for (var j = state.screenJets3D.length - 1; j >= 0; j--) {
      var jet = state.screenJets3D[j];
      if (jet.delay > 0) { jet.delay -= dt; continue; }
      jet.z += jet.vz * dt;
      if (jet.z >= 1.0) {
        if (jet.willStick) spawnGlassImpactDrop(jet.tx, jet.ty, jet.baseR * 3.1);
        state.screenJets3D.splice(j, 1);
        continue;
      }

      var z = jet.z;
      var persp = 1.0 / Math.max(0.18, 1.08 - z * 0.90);
      var jx = jet.ox + (jet.tx - jet.ox) * Math.pow(z, 0.86);
      var jy = jet.oy + (jet.ty - jet.oy) * Math.pow(z, 0.86) - Math.sin(z * Math.PI) * jet.arcLift;
      var jr = Math.min(26, jet.baseR * (0.55 + persp * 0.72));

      fxCtx.save();
      var tg = fxCtx.createLinearGradient(jx, jy, jet.prevX, jet.prevY);
      tg.addColorStop(0, dark ? 'rgba(224,242,254,0.88)' : 'rgba(56,189,248,0.75)');
      tg.addColorStop(1, 'rgba(56,189,248,0)');
      fxCtx.strokeStyle = tg;
      fxCtx.lineWidth = Math.max(2, jr * 1.05);
      fxCtx.lineCap = 'round';
      fxCtx.beginPath(); fxCtx.moveTo(jet.prevX, jet.prevY); fxCtx.lineTo(jx, jy); fxCtx.stroke();

      var jg = fxCtx.createRadialGradient(jx - jr * 0.3, jy - jr * 0.3, jr * 0.08, jx, jy, jr);
      jg.addColorStop(0, 'rgba(255,255,255,0.94)');
      jg.addColorStop(0.45, dark ? 'rgba(125,211,252,0.58)' : 'rgba(56,189,248,0.46)');
      jg.addColorStop(1, 'rgba(2,132,199,0.06)');
      fxCtx.fillStyle = jg;
      fxCtx.beginPath(); fxCtx.arc(jx, jy, jr, 0, Math.PI * 2); fxCtx.fill();
      fxCtx.restore();

      jet.prevX = jx;
      jet.prevY = jy;
    }

    // LAYER 4: WET MICRO-TRAILS & REFRACTIVE GLASS WATER DROPS SLIDING DOWN
    for (var ti = state.glassTrails.length - 1; ti >= 0; ti--) {
      var tr = state.glassTrails[ti];
      tr.life -= dt;
      if (tr.life <= 0) { state.glassTrails.splice(ti, 1); continue; }
      var ta = Math.min(1, tr.life / tr.maxLife);
      fxCtx.save();
      fxCtx.globalAlpha = ta * 0.62;
      fxCtx.fillStyle = dark ? 'rgba(186,230,253,0.42)' : 'rgba(14,165,233,0.28)';
      fxCtx.strokeStyle = 'rgba(255,255,255,0.75)';
      fxCtx.lineWidth = 0.7;
      fxCtx.beginPath(); fxCtx.arc(tr.x, tr.y, tr.r, 0, Math.PI * 2); fxCtx.fill(); fxCtx.stroke();
      fxCtx.restore();
    }

    for (var gi = state.glassDrops.length - 1; gi >= 0; gi--) {
      var gd = state.glassDrops[gi];
      gd.life -= dt;
      gd.impactFlash = Math.max(0, gd.impactFlash - dt * 3.5);
      if (gd.life <= 0 || gd.y - gd.r > vh + 24) {
        state.glassDrops.splice(gi, 1);
        continue;
      }

      if (gd.clingTime > 0) {
        gd.clingTime -= dt;
      } else {
        gd.vy += (gd.slideSpeed - gd.vy) * Math.min(1, dt * 1.8);
        var stepY = gd.vy * dt;
        gd.y += stepY;
        gd.x += Math.sin(tSec * 4.2 + gd.wobblePh) * 6.5 * dt;
        gd.trailAccum += stepY;
        if (gd.trailAccum > Math.max(9, gd.r * 1.35)) {
          gd.trailAccum = 0;
          state.glassTrails.push({
            x: gd.x + (Math.random() - 0.5) * 2.5,
            y: gd.y - gd.r * 0.85,
            r: Math.max(1.2, gd.r * 0.22),
            life: 2.2, maxLife: 2.2
          });
          if (state.glassTrails.length > 95) state.glassTrails.shift();
        }
      }

      var ga = Math.min(1, gd.life / 1.4);
      var stretchY = 1.0 + Math.min(0.45, gd.vy * 0.0045);
      var stretchX = 1.0 / Math.sqrt(stretchY);
      var gr = gd.r * (1.0 + gd.impactFlash * 0.22);

      fxCtx.save();
      fxCtx.globalAlpha = ga;
      fxCtx.translate(gd.x, gd.y);
      fxCtx.scale(stretchX, stretchY);

      fxCtx.fillStyle = dark ? 'rgba(2,6,23,0.42)' : 'rgba(15,23,42,0.16)';
      fxCtx.beginPath(); fxCtx.arc(1.5, 2.8, gr * 0.96, 0, Math.PI * 2); fxCtx.fill();

      var domeG = fxCtx.createRadialGradient(0, gr * 0.35, gr * 0.08, 0, 0, gr);
      domeG.addColorStop(0.0, dark ? 'rgba(125,211,252,0.44)' : 'rgba(224,242,254,0.52)');
      domeG.addColorStop(0.55, dark ? 'rgba(14,165,233,0.12)' : 'rgba(56,189,248,0.10)');
      domeG.addColorStop(0.88, dark ? 'rgba(186,230,253,0.34)' : 'rgba(2,132,199,0.22)');
      domeG.addColorStop(1.0, 'rgba(255,255,255,0.68)');
      fxCtx.fillStyle = domeG;
      fxCtx.beginPath(); fxCtx.arc(0, 0, gr, 0, Math.PI * 2); fxCtx.fill();

      fxCtx.strokeStyle = dark ? 'rgba(224,242,254,0.72)' : 'rgba(255,255,255,0.92)';
      fxCtx.lineWidth = 1.1;
      fxCtx.stroke();

      fxCtx.fillStyle = 'rgba(255,255,255,0.92)';
      fxCtx.beginPath();
      fxCtx.ellipse(-gr * 0.32, -gr * 0.34, gr * 0.28, gr * 0.15, -0.58, 0, Math.PI * 2);
      fxCtx.fill();

      fxCtx.strokeStyle = dark ? 'rgba(125,211,252,0.78)' : 'rgba(255,255,255,0.85)';
      fxCtx.lineWidth = 1.4;
      fxCtx.beginPath();
      fxCtx.arc(0, 0, gr * 0.72, 0.22 * Math.PI, 0.78 * Math.PI);
      fxCtx.stroke();

      fxCtx.restore();
    }
  }

  // ==========================================================================
  // 8. AUTONOMOUS FREE-ROAMING, POLITE TYPING PAUSE & 4-WALL FLING BOUNCE
  // ==========================================================================
  function pickRandomScreenSpot() {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var minX = 12, maxX = Math.max(20, vw - HOST_SIZE - 12);
    var minY = 66, maxY = Math.max(80, vh - HOST_SIZE - 18);
    var tx = minX + Math.random() * (maxX - minX);
    var ty = minY + Math.random() * (maxY - minY);
    if (Math.hypot(tx - state.posX, ty - state.posY) < 140 && (maxX - minX) > 220) {
      tx = state.posX > vw * 0.5 ? (minX + Math.random() * (vw * 0.35)) : (vw * 0.55 + Math.random() * Math.max(40, maxX - vw * 0.55));
    }
    return { x: Math.max(minX, Math.min(maxX, tx)), y: Math.max(minY, Math.min(maxY, ty)) };
  }

  function updatePlayfulMovement(dt) {
    if (state.coalescing) return;

    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var minX = 6, maxX = Math.max(8, vw - HOST_SIZE - 6);
    var minY = 52, maxY = Math.max(60, vh - HOST_SIZE - 8);

    // 1. User Fling & 4-Wall Elastic Ricochet Physics
    if (state.flinging && !state.dragging) {
      state.vy += 960 * dt;
      state.posX += state.vx * dt;
      state.posY += state.vy * dt;
      state.vx *= Math.pow(0.92, dt * 8);
      state.vy *= Math.pow(0.96, dt * 8);
      state.tiltAngle = Math.max(-0.42, Math.min(0.42, state.vx * 0.00042));

      var bounced = false;
      var impactSpeed = Math.hypot(state.vx, state.vy);
      if (state.posX <= minX) {
        state.posX = minX;
        if (state.vx < -40) {
          state.vx = -state.vx * 0.78;
          state.squishX = Math.min(0.32, Math.abs(state.vx) * 0.00045);
          state.spinVel = -state.spinVel * 0.72;
          jiggleSurfaceNodes(5.6);
          spawnScreenWaterSpray(minX + 18, state.posY + HOST_SIZE * 0.5, 'bounce', 1, -0.2);
          bounced = true;
        } else { state.vx = 0; }
      } else if (state.posX >= maxX) {
        state.posX = maxX;
        if (state.vx > 40) {
          state.vx = -state.vx * 0.78;
          state.squishX = Math.min(0.32, Math.abs(state.vx) * 0.00045);
          state.spinVel = -state.spinVel * 0.72;
          jiggleSurfaceNodes(5.6);
          spawnScreenWaterSpray(maxX + HOST_SIZE - 18, state.posY + HOST_SIZE * 0.5, 'bounce', -1, -0.2);
          bounced = true;
        } else { state.vx = 0; }
      }

      if (state.posY <= minY) {
        state.posY = minY;
        if (state.vy < -40) {
          state.vy = -state.vy * 0.72;
          state.squish = Math.min(0.30, Math.abs(state.vy) * 0.00042);
          jiggleSurfaceNodes(5.2);
          spawnScreenWaterSpray(state.posX + HOST_SIZE * 0.5, minY + 18, 'bounce', 0, 1);
          bounced = true;
        } else { state.vy = 0; }
      } else if (state.posY >= maxY) {
        state.posY = maxY;
        if (state.vy > 110) {
          state.vy = -state.vy * 0.68;
          state.vx *= 0.88;
          state.squish = Math.min(0.34, Math.abs(state.vy) * 0.00045);
          jiggleSurfaceNodes(5.4);
          spawnScreenWaterSpray(state.posX + HOST_SIZE * 0.5, maxY + HOST_SIZE - 14, 'bounce', 0, -1);
          bounced = true;
        } else {
          state.vy = 0;
          state.vx *= Math.pow(0.42, dt * 6);
        }
      }

      if (bounced) {
        state.happyUntil = performance.now() + 1800;
        if (impactSpeed > 520) {
          spawnGlassImpactDrop(
            Math.max(40, Math.min(vw - 40, state.posX + (Math.random() - 0.5) * 180)),
            Math.max(60, Math.min(vh - 60, state.posY + (Math.random() - 0.5) * 160)),
            7 + Math.random() * 6
          );
        }
      }
      applyFabTransform();

      if (Math.hypot(state.vx, state.vy) < 42 && state.posY >= maxY - 3) {
        state.flinging = false;
        state.vx = 0;
        state.vy = 0;
        state.roamTimer = 2.6 + Math.random() * 2.4;
      }
      return;
    }

    // 2. Polite Pause Whenever User Is Typing or Chat Modal Is Open
    var typingNow = isUserTypingNow();
    if (typingNow || state.open || !state.roamEnabled) {
      if (state.roamMoving) state.roamMoving = false;
      state.tiltAngle *= Math.exp(-dt * 8.0);
      return;
    }

    // 3. Autonomous Free-Roaming & Self-Triggered Cinema Animations across the whole screen
    if (!state.dragging) {
      state.roamHopCooldown = Math.max(0, state.roamHopCooldown - dt);
      if (state.roamMoving) {
        var dx = state.roamTargetX - state.posX;
        var dy = state.roamTargetY - state.posY;
        var dist = Math.hypot(dx, dy);
        if (dist < 10) {
          state.roamMoving = false;
          state.roamTimer = 2.8 + Math.random() * 3.4;
          state.tiltAngle *= 0.8;
          var arriveRoll = Math.random();
          if (arriveRoll < 0.30) {
            triggerThroughScreenSpray(15);
          } else if (arriveRoll < 0.62) {
            triggerWaterSplashTrick('fountain');
          } else if (arriveRoll < 0.82) {
            triggerWaterSplashTrick('spin');
          }
        } else {
          var speed = Math.min(195, Math.max(92, dist * 1.18));
          state.posX += (dx / dist) * speed * dt;
          state.posY += (dy / dist) * speed * dt;
          state.tiltAngle += (Math.max(-0.26, Math.min(0.26, (dx / dist) * 0.22)) - state.tiltAngle) * Math.min(1, dt * 8);
          if (state.hopY <= 0.01 && state.roamHopCooldown <= 0) {
            state.hopVel = 0.74 + Math.random() * 0.26;
            state.roamHopCooldown = 0.52;
            jiggleSurfaceNodes(2.4);
          }
          clampFabPosition();
          applyFabTransform();
        }
      } else {
        state.roamTimer -= dt;
        state.tiltAngle *= Math.exp(-dt * 6.0);
        if (state.roamTimer <= 0) {
          var roll = Math.random();
          if (roll < 0.46) {
            var spot = pickRandomScreenSpot();
            state.roamTargetX = spot.x;
            state.roamTargetY = spot.y;
            state.roamMoving = true;
          } else if (roll < 0.66) {
            triggerThroughScreenSpray(18);
            state.roamTimer = 4.2 + Math.random() * 3.4;
          } else if (roll < 0.82) {
            var teleSpot = pickRandomScreenSpot();
            triggerMistTeleportDash(teleSpot.x, teleSpot.y);
            state.roamTimer = 3.8 + Math.random() * 3.2;
          } else if (roll < 0.92) {
            triggerWaterSplashTrick('spin');
            state.roamTimer = 3.2 + Math.random() * 2.6;
          } else {
            state.hopVel = 0.85;
            state.happyUntil = performance.now() + 2000;
            jiggleSurfaceNodes(3.5);
            var tipsTH = [
              '💧 1 ผู้บริจาค ช่วยต่อชีวิตใหม่ได้ถึง 8 ชีวิตค่ะ',
              '❄️ Cold Chain มาตรฐาน 2–4 °C ห้ามใช้น้ำแข็งแห้งนะคะ',
              '🐾 แตะ 2 ครั้งให้หนูพ่นน้ำทะลุจอ หรือจับเหวี่ยงเล่นได้ค่ะ!'
            ];
            var tipsEN = [
              '💧 1 Donor can save up to 8 lives!',
              '❄️ Standard Cold Chain is 2–4 °C with melting crushed ice.',
              '🐾 Double-tap me to splash the screen, or tap for AI Q&A!'
            ];
            var pool = getLang() === 'en' ? tipsEN : tipsTH;
            showWhisper(pool[Math.floor(Math.random() * pool.length)], 3600);
            state.roamTimer = 4.2 + Math.random() * 3.0;
          }
        }
      }
    }
  }

  // ==========================================================================
  // 9. SEE-THROUGH 3D CRYSTAL WATER DROPLET CANVAS RENDERER
  // ==========================================================================
  function renderWaterSlime(ctx, fxCtx, now) {
    var t = (now || 0) * 0.001;
    var dt = lastFrameTs ? Math.min(0.05, (now - lastFrameTs) * 0.001) : 0.016;
    lastFrameTs = now;

    updatePlayfulMovement(dt);
    renderFxStage(fxCtx, dt, now);

    state.hopY += state.hopVel * dt * 3.8;
    state.hopVel -= 3.2 * dt;
    if (state.hopY < 0) {
      if (state.hopVel < -0.25) state.squish = Math.min(0.26, Math.abs(state.hopVel) * 0.17);
      state.hopY = 0;
      state.hopVel = 0;
    }
    state.squish *= Math.exp(-dt * 9.0);
    state.squishX *= Math.exp(-dt * 9.0);
    state.spinAngle += state.spinVel * dt;
    state.spinVel *= Math.exp(-dt * 4.2);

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

    var cVis = 1.0;
    var cScale = 1.0;
    if (state.coalescing) {
      if (state.coalesceMode === 'teleport') {
        if (state.coalesceProg < 0.22) {
          cVis = 1.0 - (state.coalesceProg / 0.22);
          cScale = 0.55 + cVis * 0.45;
        } else if (state.coalesceProg > 0.72) {
          var rIn = (state.coalesceProg - 0.72) / 0.28;
          cVis = rIn;
          cScale = rIn + Math.sin(rIn * Math.PI) * 0.16;
        } else {
          return;
        }
      } else {
        var cRaw = Math.max(0, Math.min(1, (state.coalesceProg - 0.52) / 0.48));
        if (cRaw <= 0.01) return;
        cVis = 1 - Math.pow(1 - cRaw, 3);
        cScale = cVis + Math.sin(cRaw * Math.PI) * 0.16;
      }
    }

    var cx = w * 0.5;
    var bob = (state.flinging || state.dragging) ? 0 : Math.sin(t * 2.6) * 2.4;
    var cy = h * 0.50 - state.hopY * 14 + bob;
    var baseR = 29;
    var rx = baseR * (1.06 + state.squish * 0.58 - state.squishX * 0.52);
    var ry = baseR * (0.98 - state.squish * 0.46 + state.squishX * 0.50);

    ctx.save();
    ctx.globalAlpha = Math.min(1, cVis * 1.15);
    ctx.translate(cx, cy);
    ctx.scale(cScale, cScale);
    ctx.translate(-cx, -cy);

    // Contact Shadow
    var shScale = Math.max(0.45, 1.0 - state.hopY * 0.18);
    var shG = ctx.createRadialGradient(cx, HOST_SIZE * 0.85, 2, cx, HOST_SIZE * 0.85, 27 * shScale);
    shG.addColorStop(0, dark ? 'rgba(56,189,248,0.30)' : 'rgba(2,132,199,0.22)');
    shG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shG;
    ctx.beginPath();
    ctx.ellipse(cx, HOST_SIZE * 0.85, 27 * shScale, 7.5 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Orbiting Crystal Splash Droplets
    for (var d = state.droplets.length - 1; d >= 0; d--) {
      var dr = state.droplets[d];
      dr.r += dr.vr * dt;
      dr.ang += dt * 4.2;
      dr.life -= dt * 1.05;
      if (dr.life <= 0) { state.droplets.splice(d, 1); continue; }
      var dx = cx + Math.cos(dr.ang) * dr.r;
      var dy = cy + Math.sin(dr.ang) * dr.r * 0.78;
      ctx.save();
      ctx.globalAlpha = Math.max(0, dr.life);
      ctx.fillStyle = dark ? 'rgba(125,211,252,0.75)' : 'rgba(14,165,233,0.55)';
      ctx.strokeStyle = 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(dx, dy, dr.sz, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Organic Teardrop Crystal Water Contour
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(state.tiltAngle);
    ctx.translate(-cx, -cy);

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
      for (var k = 0; k < pts.length; k++) {
        var cur = pts[k];
        var nxt = pts[(k + 1) % pts.length];
        var mx = (cur.x + nxt.x) * 0.5;
        var my = (cur.y + nxt.y) * 0.5;
        if (k === 0) {
          var prev = pts[pts.length - 1];
          ctx.moveTo((prev.x + cur.x) * 0.5, (prev.y + cur.y) * 0.5);
        }
        ctx.quadraticCurveTo(cur.x, cur.y, mx, my);
      }
      ctx.closePath();
    }

    traceContour();
    var bodyG = ctx.createRadialGradient(cx - 7, cy - 9, 3, cx, cy, baseR * 1.28);
    if (dark) {
      bodyG.addColorStop(0.00, 'rgba(224, 242, 254, 0.14)');
      bodyG.addColorStop(0.55, 'rgba(56, 189, 248, 0.08)');
      bodyG.addColorStop(0.84, 'rgba(14, 165, 233, 0.28)');
      bodyG.addColorStop(1.00, 'rgba(186, 230, 253, 0.62)');
    } else {
      bodyG.addColorStop(0.00, 'rgba(255, 255, 255, 0.24)');
      bodyG.addColorStop(0.55, 'rgba(56, 189, 248, 0.09)');
      bodyG.addColorStop(0.84, 'rgba(2, 132, 199, 0.22)');
      bodyG.addColorStop(1.00, 'rgba(255, 255, 255, 0.78)');
    }
    ctx.fillStyle = bodyG;
    ctx.fill();

    ctx.save();
    traceContour();
    ctx.clip();

    var causticG = ctx.createRadialGradient(cx, cy + ry * 0.65, 2, cx, cy + ry * 0.65, rx * 0.85);
    causticG.addColorStop(0, dark ? 'rgba(94, 234, 212, 0.45)' : 'rgba(56, 189, 248, 0.34)');
    causticG.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = causticG;
    ctx.fillRect(cx - rx - 10, cy - ry - 10, (rx + 10) * 2, (ry + 10) * 2);

    for (var bi = 0; bi < state.bubbles.length; bi++) {
      var bb = state.bubbles[bi];
      var bAng = bb.ang + t * bb.speed + state.spinAngle * 0.4;
      var bx = cx + Math.cos(bAng) * bb.rad;
      var by = cy + Math.sin(bAng * 1.15) * (bb.rad * 0.85);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.56)';
      ctx.beginPath(); ctx.arc(bx, by, bb.size, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    traceContour();
    ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.74)' : 'rgba(2, 132, 199, 0.46)';
    ctx.lineWidth = 1.65;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    ctx.beginPath();
    ctx.ellipse(cx - 10, cy - 12, 7.2, 3.6, -0.58, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.beginPath();
    ctx.arc(cx - 16, cy - 4, 2.0, 0, Math.PI * 2);
    ctx.fill();

    // Expressive Face
    var spinCos = Math.cos(state.spinAngle);
    if (spinCos > -0.15) {
      var faceOffX = Math.sin(state.spinAngle) * 10;
      if (state.roamMoving) {
        faceOffX += Math.max(-5, Math.min(5, (state.roamTargetX - state.posX) * 0.03));
      } else if (state.pointerX > 0) {
        var relX = state.pointerX - (state.posX + HOST_SIZE * 0.5);
        faceOffX += Math.max(-4.5, Math.min(4.5, relX * 0.014));
      }
      var fx = cx + faceOffX;
      var fy = cy + 3;
      var eyeColor = dark ? '#e0f2fe' : '#0c4a6e';
      var isHappy = performance.now() < state.happyUntil || state.flinging;

      ctx.save();
      ctx.globalAlpha *= Math.min(1, (spinCos + 0.15) * 1.15);

      ctx.fillStyle = dark ? 'rgba(244, 114, 182, 0.32)' : 'rgba(244, 114, 182, 0.28)';
      ctx.beginPath();
      ctx.ellipse(fx - 12, fy + 4.5, 4.2, 2.4, 0, 0, Math.PI * 2);
      ctx.ellipse(fx + 12, fy + 4.5, 4.2, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = eyeColor;
      ctx.fillStyle = eyeColor;
      ctx.lineCap = 'round';
      if (isHappy) {
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.arc(fx - 7.5, fy + 1.5, 3.6, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(fx + 7.5, fy + 1.5, 3.6, Math.PI * 1.12, Math.PI * 1.88);
        ctx.stroke();
      } else {
        var eyeH = Math.max(0.7, 3.6 * (1 - state.blinkVal));
        ctx.beginPath();
        ctx.ellipse(fx - 7.5, fy, 3.1, eyeH, 0, 0, Math.PI * 2);
        ctx.ellipse(fx + 7.5, fy, 3.1, eyeH, 0, 0, Math.PI * 2);
        ctx.fill();
        if (eyeH > 2.0) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(fx - 8.5, fy - 1.2, 1.15, 0, Math.PI * 2);
          ctx.arc(fx + 6.5, fy - 1.2, 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }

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
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  }

  // ==========================================================================
  // 10. GEMINI HELIUM CLINICAL AI CHAT & 24kHz TTS VOICE ENGINE
  // ==========================================================================
  function pcmBase64ToWavUrl(b64, sr) {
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
    if (voiceAudio) {
      try { voiceAudio.onended = null; voiceAudio.onerror = null; voiceAudio.pause(); voiceAudio.currentTime = 0; } catch (_) {}
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  async function speakText(text) {
    var clean = String(text || '').trim();
    if (!clean) return;
    stopVoice();
    var myTok = ++voiceToken;
    state.speaking = true;
    if (voiceAudio) { try { voiceAudio.src = SILENT_WAV; voiceAudio.play().catch(function () {}); } catch (_) {} }

    var wavUrl = '';
    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGeminiTTS',
          task: 'mentor_fast',
          fast: true,
          text: clean.slice(0, 420),
          style: 'Warm, cheerful young Thai female clinical nursing mentor',
          voiceName: 'Sulafat'
        })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64) wavUrl = pcmBase64ToWavUrl(b64, 24000);
      }
    } catch (_) {}

    if (voiceToken !== myTok) return;
    if (wavUrl && voiceAudio) {
      await new Promise(function (resolve) {
        voiceAudio.onended = resolve;
        voiceAudio.onerror = resolve;
        voiceAudio.src = wavUrl;
        voiceAudio.play().catch(resolve);
      });
    } else if ('speechSynthesis' in global) {
      await new Promise(function (resolve) {
        try {
          var u = new SpeechSynthesisUtterance(clean.slice(0, 280));
          u.lang = getLang() === 'en' ? 'en-US' : 'th-TH';
          u.onend = u.onerror = resolve;
          global.speechSynthesis.speak(u);
        } catch (_) { resolve(); }
      });
    }
    if (voiceToken === myTok) state.speaking = false;
  }

  async function sendQuestion(rawQ) {
    var q = String(rawQ || '').trim();
    if (!q || state.busy) return;
    state.messages.push({ role: 'user', text: q });
    state.chatInput = '';
    state.busy = true;
    renderModalContent();

    var isEn = getLang() === 'en';
    var sysPrompt = isEn
      ? 'You are Nong Nam (น้องน้ำ), a warm, concise clinical AI co-pilot for Rajavithi Hospital Organ Transplantation COE (organ cloud 2.0). Answer accurately about organ donation, Brain Death, ICU DMGs, Cold Chain 2–4°C, CIT, and SPIKES & Decoupling. Never ask for or output patient PII.'
      : 'คุณคือ "น้องน้ำ" ผู้ช่วย AI หญิงประจำศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ รพ.ราชวิถี (organ cloud 2.0) ตอบกระชับ ชัดเจน สุภาพ ลงท้ายค่ะ/นะคะ เชี่ยวชาญเรื่องสมองตาย, ICU DMGs, Cold Chain 2–4°C, เวลาทอง CIT, ยากดภูมิคุ้มกัน และ SPIKES & Decoupling และยึดหลัก Zero-PII';

    var reply = '';
    var sources = [];
    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          task: state.webSearch ? 'mentor_search' : 'mentor_fast',
          fast: !state.webSearch,
          enableSearch: Boolean(state.webSearch),
          prompt: q,
          systemInstruction: sysPrompt,
          maxOutputTokens: 700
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
        ? 'Could not reach the cloud server momentarily. Key clinical reminders: Cold Chain 2–4°C (crushed melting ice), MAP ≥ 65 mmHg for ICU DMGs, Heart/Lungs CIT 4–6h, Kidneys CIT 24–36h, and always apply SPIKES Decoupling.'
        : 'เชื่อมต่อเซิร์ฟเวอร์ชั่วคราวไม่ได้ค่ะ ขอสรุปหลักสำคัญให้ก่อนนะคะ: Cold Chain 2–4°C (น้ำแข็งบดละลาย ห้ามน้ำแข็งแห้ง), ICU DMGs คุม MAP ≥ 65 mmHg, CIT หัวใจ/ปอด 4–6 ชม. ไต 24–36 ชม. และหลัก SPIKES & Decoupling ค่ะ';
    }

    state.messages.push({ role: 'ai', text: reply, sources: sources });
    state.busy = false;
    state.happyUntil = performance.now() + 1800;
    renderModalContent();
  }

  // ==========================================================================
  // 11. CLEAR FROSTED GLASS MODAL UI (CHAT / 10-STEP / QUIZ / ICU CALC)
  // ==========================================================================
  function openModal(tabName) {
    if (tabName) state.activeTab = tabName;
    state.open = true;
    state.roamMoving = false;
    hideWhisper();
    var isEn = getLang() === 'en';
    if (state.messages.length === 0) {
      state.messages.push({
        role: 'ai',
        text: isEn
          ? 'Hi! I am Nong Nam 3D. Ask me about any of the 20 modules, Cold Chain 2–4°C, CIT, or SPIKES—or tap 🐾 above to toggle my screen roaming!'
          : 'สวัสดีค่ะ น้องน้ำ 3D พร้อมช่วยตอบคำถามทั้ง 20 บทเรียน, Cold Chain 2–4°C, เวลาทอง CIT และ SPIKES ค่ะ (กดปุ่ม 🐾 ด้านบนเพื่อเปิด–ปิดโหมดน้องน้ำวิ่งเล่นทั่วจอได้ตลอดเวลานะคะ)'
      });
    }
    var bd = document.getElementById('rjmBackdrop');
    var chat = document.getElementById('rjmLiquidChat');
    if (bd) bd.classList.add('is-open');
    if (chat) chat.classList.add('is-open');
    renderModalContent();
  }

  function closeModal() {
    state.open = false;
    stopVoice();
    var bd = document.getElementById('rjmBackdrop');
    var chat = document.getElementById('rjmLiquidChat');
    if (bd) bd.classList.remove('is-open');
    if (chat) chat.classList.remove('is-open');
    state.roamTimer = 2.8 + Math.random() * 2.2;
  }

  function formatDurationMMSS(ms) {
    var sec = Math.max(0, Math.floor(ms / 1000));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function renderModalContent() {
    var chatEl = document.getElementById('rjmLiquidChat');
    if (!chatEl || !state.open) return;
    var isEn = getLang() === 'en';

    var bodyHtml = '';
    var footHtml = '';

    if (state.activeTab === 'chat') {
      bodyHtml = state.messages.map(function (m, idx) {
        var isUser = m.role === 'user';
        var srcHtml = (!isUser && Array.isArray(m.sources) && m.sources.length > 0)
          ? '<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">' + m.sources.slice(0, 3).map(function (s) {
              return '<a href="' + esc(s.uri) + '" target="_blank" rel="noopener noreferrer" style="font-size:10px;text-decoration:underline;color:#0284c7;">🔗 ' + esc(s.title) + '</a>';
            }).join('') + '</div>'
          : '';
        return '<div class="rjm-msg ' + (isUser ? 'user' : 'ai') + '">' +
          '<div>' + esc(m.text).replace(/\n/g, '<br/>') + '</div>' +
          srcHtml +
          (!isUser ? '<div style="margin-top:5px;text-align:right;"><button type="button" data-rjm-speak="' + idx + '" class="rjm-pill" style="min-height:22px;padding:1px 8px;font-size:10px;">🔊</button></div>' : '') +
        '</div>';
      }).join('') +
      (state.busy ? '<div class="rjm-msg ai" style="opacity:0.8;">💧 ' + (isEn ? 'Nong Nam is thinking...' : 'น้องน้ำกำลังคิดคำตอบให้ค่ะ...') + '</div>' : '');

      footHtml =
        '<div class="rjm-foot">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
            '<button id="rjmSearchToggle" type="button" class="rjm-pill ' + (state.webSearch ? 'is-active' : '') + '" style="min-height:26px;font-size:10.5px;">🌐 ' + (isEn ? 'Web Search' : 'ค้นเว็บวิชาการ') + '</button>' +
            '<span style="font-size:10px;opacity:0.75;">' + (state.roamEnabled ? (isEn ? '🐾 Roaming ON' : '🐾 โหมดวิ่งเล่นเปิดอยู่') : (isEn ? '🐾 Roaming OFF' : '🐾 ปิดโหมดวิ่งเล่น')) + '</span>' +
          '</div>' +
          '<form id="rjmChatForm" style="display:flex;align-items:center;gap:6px;">' +
            '<input id="rjmChatInput" type="text" class="rjm-input" value="' + esc(state.chatInput) + '" placeholder="' + (isEn ? 'Ask clinical Q&A, CIT, SPIKES...' : 'พิมพ์คำถามคลินิก, CIT, SPIKES...') + '" autocomplete="off" />' +
            '<button type="submit" class="rjm-pill is-active" style="min-height:38px;padding:0 14px;" ' + (state.busy ? 'disabled' : '') + '>➤</button>' +
          '</form>' +
        '</div>';
    } else if (state.activeTab === 'guide') {
      bodyHtml = '<div style="font-size:11.5px;opacity:0.85;margin-bottom:2px;">' +
        (isEn ? 'Tap any step below to jump directly inside the academy:' : 'แตะขั้นตอนด้านล่างเพื่อข้ามไปยังบทเรียนหรือแบบทดสอบได้ทันทีค่ะ:') +
        '</div>' +
        GUIDE_STEPS.map(function (st) {
          return '<button type="button" data-rjm-nav="' + esc(st.act || '') + '" data-rjm-lid="' + (st.lessonId || 1) + '" class="rjm-card" style="text-align:left;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;color:inherit;font-size:12px;font-weight:500;">' +
            '<span><strong style="color:#0284c7;margin-right:6px;">' + String(st.n).padStart(2, '0') + '.</strong>' + esc(isEn ? st.en : st.th) + '</span>' +
            '<span style="opacity:0.7;">' + (st.act ? '→' : '✓') + '</span>' +
          '</button>';
        }).join('');
    } else if (state.activeTab === 'quiz') {
      var q = QUIZ_BANK[state.quizIdx % QUIZ_BANK.length];
      var opts = isEn ? q.optsEN : q.optsTH;
      bodyHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:#0284c7;">' +
            '<span>🧠 QUIZ ' + (state.quizIdx + 1) + '/' + QUIZ_BANK.length + '</span>' +
            '<span>Score: ' + state.quizScore + '</span>' +
          '</div>' +
          '<div style="font-size:13px;font-weight:600;line-height:1.45;">' + esc(isEn ? q.qEN : q.qTH) + '</div>' +
          opts.map(function (op, oi) {
            var picked = state.quizPicked !== -1;
            var isRight = oi === q.ans;
            var isSel = oi === state.quizPicked;
            var bg = '';
            if (picked && isRight) bg = 'background:rgba(16,185,129,0.28);border-color:#10b981;';
            else if (picked && isSel && !isRight) bg = 'background:rgba(225,29,72,0.26);border-color:#e11d48;';
            return '<button type="button" data-rjm-quiz-opt="' + oi + '" class="rjm-pill" style="justify-content:flex-start;text-align:left;border-radius:14px;padding:8px 11px;min-height:36px;' + bg + '">' + esc(op) + '</button>';
          }).join('') +
          (state.quizPicked !== -1
            ? '<div style="font-size:11.5px;line-height:1.45;padding:8px 10px;border-radius:12px;background:rgba(2,132,199,0.14);">💡 ' + esc(isEn ? q.expEN : q.expTH) + '</div>' +
              '<button id="rjmNextQuizBtn" type="button" class="rjm-pill is-active">' + (isEn ? 'Next Question →' : 'ข้อถัดไป →') + '</button>'
            : '') +
        '</div>';
    } else {
      var sbp = Number(state.calcSbp) || 0;
      var dbp = Number(state.calcDbp) || 0;
      var mapVal = (sbp > 0 && dbp > 0) ? Math.round((sbp + 2 * dbp) / 3) : 0;
      var hCm = Number(state.calcHeightCm) || 165;
      var ibw = state.calcSex === 'male' ? (50 + 0.91 * (hCm - 152.4)) : (45.5 + 0.91 * (hCm - 152.4));
      ibw = Math.max(30, ibw);
      var tvLo = Math.round(ibw * 6), tvHi = Math.round(ibw * 8);
      var citElapsed = state.citStartTs > 0 ? (Date.now() - state.citStartTs) : 0;

      bodyHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">' +
          '<div style="font-weight:700;color:#0284c7;">💓 MAP Calculator (ICU DMG ≥ 65 mmHg)</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<input id="rjmSbp" type="number" class="rjm-input" value="' + esc(state.calcSbp) + '" placeholder="SBP" />' +
            '<input id="rjmDbp" type="number" class="rjm-input" value="' + esc(state.calcDbp) + '" placeholder="DBP" />' +
          '</div>' +
          '<div>MAP = <strong style="font-size:15px;color:' + (mapVal >= 65 ? '#059669' : '#e11d48') + ';">' + mapVal + ' mmHg</strong> ' + (mapVal >= 65 ? '✓ Target Met' : '⚠ Below 65') + '</div>' +
        '</div>' +
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">' +
          '<div style="font-weight:700;color:#0284c7;">🫁 Lung-Protective TV (6–8 mL/kg IBW)</div>' +
          '<div style="display:flex;gap:6px;align-items:center;">' +
            '<input id="rjmHcm" type="number" class="rjm-input" value="' + esc(state.calcHeightCm) + '" placeholder="Height cm" />' +
            '<button id="rjmSexBtn" type="button" class="rjm-pill">' + (state.calcSex === 'male' ? '♂ Male' : '♀ Female') + '</button>' +
          '</div>' +
          '<div>IBW: <strong>' + ibw.toFixed(1) + ' kg</strong> → TV: <strong style="color:#0284c7;">' + tvLo + '–' + tvHi + ' mL</strong></div>' +
        '</div>' +
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">' +
          '<div style="font-weight:700;color:#0284c7;">⏱️ Cold Ischemia Time (CIT) Stopwatch</div>' +
          '<div id="rjmCitReadout" style="font-family:monospace;font-size:18px;font-weight:700;">' + formatDurationMMSS(citElapsed) + '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button id="rjmCitToggle" type="button" class="rjm-pill is-active" style="flex:1;">' + (state.citRunning ? '⏸ Pause' : '▶ Start Cross-Clamp') + '</button>' +
            '<button id="rjmCitReset" type="button" class="rjm-pill">↺</button>' +
          '</div>' +
        '</div>';
    }

    chatEl.innerHTML =
      '<div class="rjm-head">' +
        '<div style="display:flex;align-items:center;gap:8px;min-width:0;">' +
          '<span style="font-size:18px;">💧</span>' +
          '<div style="min-width:0;">' +
            '<div style="font-size:13px;font-weight:700;line-height:1.2;">' + (isEn ? 'Nong Nam 3D AI' : 'น้องน้ำ 3D AI พี่เลี้ยงคลินิก') + '</div>' +
            '<div style="font-size:10px;opacity:0.75;">Gemini Helium • Zero-PII</div>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:5px;flex-shrink:0;">' +
          '<button id="rjmCoalesceBtn" type="button" class="rjm-pill" title="เล่นแอนิเมชันละอองน้ำรวมร่าง">✨</button>' +
          '<button id="rjmRoamBtn" type="button" class="rjm-pill ' + (state.roamEnabled ? 'is-active' : '') + '" title="เปิด/ปิดโหมดวิ่งเล่นซุกซนทั่วจอ">🐾</button>' +
          '<button id="rjmSpinBtn" type="button" class="rjm-pill" title="พ่นน้ำทะลุจอ + เกาะกระจก 3D">💦</button>' +
          '<button id="rjmCloseBtn" type="button" class="rjm-pill" style="width:31px;padding:0;">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="rjm-tabs">' +
        '<button type="button" data-rjm-tab="chat" class="rjm-pill ' + (state.activeTab === 'chat' ? 'is-active' : '') + '">💬 ' + (isEn ? 'Ask' : 'ถาม AI') + '</button>' +
        '<button type="button" data-rjm-tab="guide" class="rjm-pill ' + (state.activeTab === 'guide' ? 'is-active' : '') + '">🧭 ' + (isEn ? '10 Steps' : '10 ขั้น') + '</button>' +
        '<button type="button" data-rjm-tab="quiz" class="rjm-pill ' + (state.activeTab === 'quiz' ? 'is-active' : '') + '">🧠 ' + (isEn ? 'Quiz' : 'ควิซ') + '</button>' +
        '<button type="button" data-rjm-tab="icu" class="rjm-pill ' + (state.activeTab === 'icu' ? 'is-active' : '') + '">🩺 ICU</button>' +
      '</div>' +
      '<div id="rjmBodyScroll" class="rjm-body">' + bodyHtml + '</div>' +
      footHtml;

    chatEl.querySelector('#rjmCloseBtn').addEventListener('click', closeModal);
    chatEl.querySelector('#rjmCoalesceBtn').addEventListener('click', function () {
      closeModal();
      setTimeout(function () {
        triggerMistCoalescence();
        showMiniToast(isEn ? '✨ Mist coalescing into Nong Nam!' : '✨ ละอองน้ำกำลังรวมตัวเป็นน้องน้ำค่ะ!');
      }, 120);
    });
    chatEl.querySelector('#rjmRoamBtn').addEventListener('click', function () {
      state.roamEnabled = !state.roamEnabled;
      if (!state.roamEnabled) state.roamMoving = false;
      else state.roamTimer = 1.6;
      renderModalContent();
      showMiniToast(state.roamEnabled
        ? (isEn ? '🐾 Free-roaming ON! Nong Nam will explore & play automatically.' : '🐾 เปิดโหมดน้องน้ำเที่ยวเล่นทั่วหน้าจอแล้วค่ะ (หยุดให้อัตโนมัติตอนพิมพ์นะคะ)')
        : (isEn ? '🐾 Free-roaming paused.' : '🐾 ปิดโหมดวิ่งเล่นชั่วคราวแล้วค่ะ (กด 🐾 เพื่อเปิดใหม่ได้ตลอดเวลา)'));
    });
    chatEl.querySelector('#rjmSpinBtn').addEventListener('click', function () {
      triggerThroughScreenSpray(26);
      showMiniToast(isEn ? '💦 3D Through-Screen Water Splash!' : '💦 น้องน้ำพ่นน้ำทะลุจอให้ดูค่ะ!');
    });

    chatEl.querySelectorAll('[data-rjm-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.activeTab = b.getAttribute('data-rjm-tab');
        renderModalContent();
      });
    });

    var scrollEl = chatEl.querySelector('#rjmBodyScroll');
    if (state.activeTab === 'chat') {
      if (scrollEl) scrollEl.scrollTop = scrollEl.scrollHeight;
      var sBtn = chatEl.querySelector('#rjmSearchToggle');
      if (sBtn) sBtn.addEventListener('click', function () {
        state.webSearch = !state.webSearch;
        renderModalContent();
      });
      var inp = chatEl.querySelector('#rjmChatInput');
      if (inp) inp.addEventListener('input', function () { state.chatInput = inp.value; });
      var form = chatEl.querySelector('#rjmChatForm');
      if (form) form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var v = inp ? inp.value.trim() : '';
        if (v) sendQuestion(v);
      });
      chatEl.querySelectorAll('[data-rjm-speak]').forEach(function (b) {
        b.addEventListener('click', function () {
          var idx = parseInt(b.getAttribute('data-rjm-speak'), 10);
          var msgObj = state.messages[idx];
          if (msgObj) speakText(msgObj.text);
        });
      });
    } else if (state.activeTab === 'guide') {
      chatEl.querySelectorAll('[data-rjm-nav]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-rjm-nav');
          var lid = parseInt(b.getAttribute('data-rjm-lid'), 10) || 1;
          if (!act) return;
          closeModal();
          if (act === 'skilllab') {
            global.location.href = './aiskilllab.html?lang=' + encodeURIComponent(getLang());
          } else {
            global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: act, lessonId: lid } }));
          }
        });
      });
    } else if (state.activeTab === 'quiz') {
      chatEl.querySelectorAll('[data-rjm-quiz-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (state.quizPicked !== -1) return;
          var pick = parseInt(b.getAttribute('data-rjm-quiz-opt'), 10);
          var q = QUIZ_BANK[state.quizIdx % QUIZ_BANK.length];
          state.quizPicked = pick;
          if (pick === q.ans) {
            state.quizScore += 1;
            triggerWaterSplashTrick('fountain');
          }
          renderModalContent();
        });
      });
      var nq = chatEl.querySelector('#rjmNextQuizBtn');
      if (nq) nq.addEventListener('click', function () {
        state.quizIdx = (state.quizIdx + 1) % QUIZ_BANK.length;
        state.quizPicked = -1;
        renderModalContent();
      });
    } else if (state.activeTab === 'icu') {
      var sbpI = chatEl.querySelector('#rjmSbp');
      var dbpI = chatEl.querySelector('#rjmDbp');
      var hI = chatEl.querySelector('#rjmHcm');
      var sexB = chatEl.querySelector('#rjmSexBtn');
      if (sbpI) sbpI.addEventListener('input', function () { state.calcSbp = sbpI.value; renderModalContent(); });
      if (dbpI) dbpI.addEventListener('input', function () { state.calcDbp = dbpI.value; renderModalContent(); });
      if (hI) hI.addEventListener('input', function () { state.calcHeightCm = hI.value; renderModalContent(); });
      if (sexB) sexB.addEventListener('click', function () {
        state.calcSex = state.calcSex === 'male' ? 'female' : 'male';
        renderModalContent();
      });
      var ct = chatEl.querySelector('#rjmCitToggle');
      var cr = chatEl.querySelector('#rjmCitReset');
      if (ct) ct.addEventListener('click', function () {
        state.citRunning = !state.citRunning;
        if (state.citRunning) {
          if (!state.citStartTs) state.citStartTs = Date.now();
          clearInterval(citInterval);
          citInterval = setInterval(function () {
            var rd = document.getElementById('rjmCitReadout');
            if (rd && state.citRunning) rd.textContent = formatDurationMMSS(Date.now() - state.citStartTs);
          }, 1000);
        } else {
          clearInterval(citInterval);
        }
        renderModalContent();
      });
      if (cr) cr.addEventListener('click', function () {
        state.citRunning = false;
        state.citStartTs = 0;
        clearInterval(citInterval);
        renderModalContent();
      });
    }
  }

  // ==========================================================================
  // 12. DOM MOUNTING, CONTINUOUS BILINGUAL PURGE WATCHER & DRAG-FLING PHYSICS
  // ==========================================================================
  function mountNongNam() {
    if (!document.body || document.getElementById('rjmFab')) return;
    injectStyles();
    purgeLegacyMentorButtons();

    // Continuous lightweight DOM & TH/EN language watcher:
    // Re-purges any re-rendered "Mentor & Ask AI" / "พี่เลี้ยง & ถาม AI" / "AI Master" button
    // even after toggling TH <-> EN or navigating views later in the session.
    try {
      var bodyObs = new MutationObserver(function () {
        schedulePurgeLegacyButtons();
      });
      bodyObs.observe(document.body, { childList: true, subtree: true });

      var langObs = new MutationObserver(function () {
        schedulePurgeLegacyButtons();
        if (state.open) renderModalContent();
      });
      langObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    } catch (_) {}

    global.addEventListener('pointermove', function (ev) {
      state.pointerX = ev.clientX;
      state.pointerY = ev.clientY;
    }, { passive: true });

    var markTyping = function () {
      state.lastUserTypingTs = performance.now();
      if (state.roamMoving) state.roamMoving = false;
    };
    document.addEventListener('keydown', markTyping, true);
    document.addEventListener('input', markTyping, true);

    // Initial Corner Position
    state.posX = 16;
    state.posY = Math.max(120, (global.innerHeight || 768) - HOST_SIZE - 22);
    clampFabPosition();

    // 0. Fullscreen Non-Blocking Cinema Water FX Canvas
    var fxCv = document.createElement('canvas');
    fxCv.id = 'rjmFxStage';
    fxCv.className = 'no-print';
    document.body.appendChild(fxCv);

    // 1. Floating Transparent 3D Crystal Water Droplet Button (Nong Nam 3D)
    var fab = document.createElement('button');
    fab.id = 'rjmFab';
    fab.type = 'button';
    fab.className = 'no-print';
    fab.setAttribute('aria-label', 'น้องน้ำ 3D AI ผู้ช่วยคลินิก (แตะคุย แตะ 2 ครั้งพ่นน้ำทะลุจอ หรือจับลากเหวี่ยง)');
    var cv = document.createElement('canvas');
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    cv.width = Math.round(HOST_SIZE * dpr);
    cv.height = Math.round(HOST_SIZE * dpr);
    fab.appendChild(cv);
    document.body.appendChild(fab);
    applyFabTransform();

    // 2. Clear Frosted Glass Whisper Bubble
    var whisper = document.createElement('div');
    whisper.id = 'rjmWhisper';
    whisper.className = 'no-print';
    document.body.appendChild(whisper);

    // 3. Clear Frosted Glass Backdrop & Chat Modal
    var bd = document.createElement('div');
    bd.id = 'rjmBackdrop';
    bd.className = 'no-print';
    bd.addEventListener('click', closeModal);
    document.body.appendChild(bd);

    var chat = document.createElement('aside');
    chat.id = 'rjmLiquidChat';
    chat.className = 'no-print';
    chat.setAttribute('role', 'dialog');
    chat.setAttribute('aria-label', 'หน้าต่างแชทผู้ช่วย AI น้องน้ำ');
    document.body.appendChild(chat);

    // 4. Mini Toast
    var mt = document.createElement('div');
    mt.id = 'rjmMiniToast';
    mt.className = 'no-print';
    document.body.appendChild(mt);

    // 5. Drag, Fling-Bounce, Single-Tap Chat & Double-Tap 3D Screen Spray
    var lastTapTs = 0;
    fab.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      state.dragging = true;
      state.flinging = false;
      state.roamMoving = false;
      state.coalescing = false;
      state.coalesceProg = 1.0;
      state.vx = 0;
      state.vy = 0;
      state.dragDist = 0;
      hideWhisper();

      var sx = ev.clientX, sy = ev.clientY;
      var ox = state.posX, oy = state.posY;
      var velSamples = [{ x: sx, y: sy, t: performance.now() }];
      jiggleSurfaceNodes(3.2);
      try { fab.setPointerCapture(ev.pointerId); } catch (_) {}

      var onMove = function (mv) {
        if (!state.dragging) return;
        var now = performance.now();
        var dx = mv.clientX - sx, dy = mv.clientY - sy;
        state.dragDist = Math.hypot(dx, dy);
        var prevX = state.posX, prevY = state.posY;
        state.posX = ox + dx;
        state.posY = oy + dy;
        clampFabPosition();
        applyFabTransform();

        var stepDx = state.posX - prevX, stepDy = state.posY - prevY;
        state.tiltAngle = Math.max(-0.38, Math.min(0.38, stepDx * 0.025));
        state.squish = Math.min(0.22, Math.abs(stepDy) * 0.012);
        state.squishX = Math.min(0.22, Math.abs(stepDx) * 0.012);

        velSamples.push({ x: mv.clientX, y: mv.clientY, t: now });
        if (velSamples.length > 6) velSamples.shift();
      };

      var onUp = function () {
        state.dragging = false;
        global.removeEventListener('pointermove', onMove);
        global.removeEventListener('pointerup', onUp);
        global.removeEventListener('pointercancel', onUp);

        if (state.dragDist < 9) {
          var now = performance.now();
          if (now - lastTapTs < 300) {
            clearTimeout(tapTimer);
            lastTapTs = 0;
            triggerThroughScreenSpray(26);
          } else {
            lastTapTs = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(function () {
              triggerWaterSplashTrick('fountain');
              openModal();
            }, 220);
          }
        } else {
          var first = velSamples[0];
          var last = velSamples[velSamples.length - 1];
          var dtMs = Math.max(16, (last && first) ? (last.t - first.t) : 32);
          var rawVx = (last && first) ? ((last.x - first.x) / dtMs) * 1000 : 0;
          var rawVy = (last && first) ? ((last.y - first.y) / dtMs) * 1000 : 0;
          state.vx = Math.max(-1650, Math.min(1650, rawVx));
          state.vy = Math.max(-1650, Math.min(1650, rawVy));

          if (Math.hypot(state.vx, state.vy) > 110) {
            state.flinging = true;
            state.spinVel = Math.max(-16, Math.min(16, state.vx * 0.014));
            state.happyUntil = performance.now() + 2400;
            spawnScreenWaterSpray(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.5, 'fountain', 0, -1);
          } else {
            state.hopVel = 0.65;
            state.roamTimer = 2.6;
          }
        }
      };

      global.addEventListener('pointermove', onMove);
      global.addEventListener('pointerup', onUp);
      global.addEventListener('pointercancel', onUp);
    });

    global.addEventListener('resize', function () {
      clampFabPosition();
      applyFabTransform();
    }, { passive: true });

    // Start 60 FPS Render Loop
    var ctx = cv.getContext('2d');
    var fxCtx = fxCv.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var tick = function (now) {
        requestAnimationFrame(tick);
        if (document.hidden) return;
        try { renderWaterSlime(ctx, fxCtx, now); } catch (_) {}
      };
      requestAnimationFrame(tick);
    }

    // Cinema Entrance: Swirling Mist Coalesces into 3D Nong Nam -> Playful Screen Splash!
    setTimeout(function () {
      purgeLegacyMentorButtons();
      triggerMistCoalescence();
    }, 360);

    setTimeout(function () {
      if (!state.open && !state.coalescing && !isUserTypingNow()) {
        triggerThroughScreenSpray(16);
        showWhisper(getLang() === 'en'
          ? '💧 Hi! I explore freely across your screen—double-tap to splash, drag to fling, or tap for AI Q&A!'
          : '💧 สวัสดีค่ะ น้องน้ำเที่ยวเล่นได้ทั่วจอเลย แตะ 2 ครั้งพ่นน้ำทะลุจอ จับเหวี่ยงเด้ง หรือแตะคุย AI ได้นะคะ!', 4600);
      }
    }, 3200);
  }

  // Expose Public API
  var api = {
    version: VERSION,
    open: openModal,
    close: closeModal,
    toggle: function () { if (state.open) closeModal(); else openModal(); },
    ask: function (q) { openModal('chat'); sendQuestion(q); },
    coalesce: triggerMistCoalescence,
    spray3d: function () { triggerThroughScreenSpray(26); },
    spin: function () { triggerWaterSplashTrick('spin'); },
    spray: function () { triggerWaterSplashTrick('fountain'); },
    setRoaming: function (enabled) {
      state.roamEnabled = Boolean(enabled);
      if (!state.roamEnabled) state.roamMoving = false;
      else state.roamTimer = 1.4;
    }
  };
  global.RJCLOUD_MENTOR_MASTER = api;
  global.RJMentorMaster = api;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountNongNam);
  } else {
    mountNongNam();
  }
})(typeof window !== 'undefined' ? window : globalThis);
