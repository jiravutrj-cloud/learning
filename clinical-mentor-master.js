/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — Nong Nam 3D Living Clinical Co-Pilot (Ultra 8.1)
 * File   : clinical-mentor-master.js (v2027.341 • Complete Full Self-Contained Build)
 * Export : window.RJCLOUD_MENTOR_MASTER (aliases: RJMentorMaster, ClinicalMentorMaster)
 *
 * Features (100% Complete — Zero Truncation, Zero Outer Edge Glow, Zero alert()):
 *   1. True 3D Soft-Body Water Orb (#rjmFab): 360° Yaw/Pitch/Roll spin, somersaults,
 *      Z-sorted 3D internal bubbles, curved 3D face/eye projection, FFT morphing,
 *      5-droplet mitosis, floor ripples & drag/fling bounce physics.
 *   2. Fullscreen Water FX Stage (#rjmFxStage, pointer-events:none): arcing water
 *      spray jets, sliding glass splash droplets, and roaming trail ripples.
 *   3. Autonomous Free-Roaming + Smart Clinical Etiquette (pauses in exams/chat,
 *      edge-only patrol in 3D Skill Lab, 1-click toggle).
 *   4. Full Ultra 8.0 Clinical Suite: Live Hands-Free Voice (24kHz), 10-Step Guide,
 *      Multi-Turn Ask AI (Female Thai persona + Rich Clinical Target Pills + Module
 *      Deep-Links), 3-Q Flash Quiz, ER/ICU DMG Calculator, Live CIT Countdown,
 *      and Zero-PII SBAR Handover Generator.
 * ============================================================================
 */
(function (global) {
  'use strict';

  if (global.__RJ_AI_MASTER_SLIME_V347) return;
  global.__RJ_AI_MASTER_SLIME_V347 = true;
  global.__RJ_AI_MASTER_SLIME_V342 = true;
  global.__RJ_AI_MASTER_SLIME_V341 = true;
  global.__RJ_AI_MASTER_SLIME_V340 = true;
  global.__RJ_AI_MASTER_SLIME_V330 = true;
  global.__RJ_AI_MASTER_SLIME_V273 = true;
  global.__RJ_AI_MASTER_SLIME_V272 = true;

  var VERSION = '2027.347-nong-nam-3d-full-restored';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var POS_STORAGE_KEY = 'rjcloud_slime_pos_v1';
  var ROAM_STORAGE_KEY = 'rjcloud_slime_roam_v1';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var HOST_SIZE = 132;
  var NODE_COUNT = 24;

  // ==========================================================================
  // 1. CLINICAL REFERENCE DATA (10-STEP GUIDE, CIT WINDOWS & FLASH QUIZ)
  // ==========================================================================
  var GUIDE_STEPS = [
    { n: 1, th: 'ลงทะเบียน & ยืนยัน OTP 6 หลัก', en: 'Register & 6-Digit OTP', descTH: 'กรอกชื่อ กลุ่มวิชาชีพ เลขใบอนุญาตฯ และยืนยันตัวตนผ่านอีเมล', descEN: 'Complete profile, profession group, and 6-digit email OTP.' },
    { n: 2, th: 'ทำแบบทดสอบก่อนเรียน (Pre-test)', en: 'Baseline Pre-test', descTH: 'ทำข้อสอบ 40 ข้อ ระบบสุ่มชุดที่ 1–3 และล็อกชุดคู่ KPI ให้อัตโนมัติ', descEN: '40-item paired KPI baseline assessment (Set 1–3).' },
    { n: 3, th: 'ศึกษาบทเรียน 1–10 (กฎหมาย–Cold Chain)', en: 'Modules 1–10 (Law to Cold Chain)', descTH: 'ดูวิดีโอและอ่านสรุปละเอียด 2 ภาษา พร้อมฟังเสียง AI 24kHz', descEN: 'Video lectures, bilingual guides, and 24kHz audio.' },
    { n: 4, th: 'ศึกษาบทเรียน 11–20 (SPIKES–ICU–R2R)', en: 'Modules 11–20 (SPIKES to R2R)', descTH: 'ครอบคลุมการสื่อสารครอบครัว เกณฑ์สมองตาย DMGs และ Zero-PII', descEN: 'Family approach, brain death criteria, ICU DMGs, and PDPA.' },
    { n: 5, th: 'สะสมเวลาเรียนครบ 80% (6 ชม. 24 นาที)', en: 'Reach 80% Study Credit', descTH: 'ระบบนับเวลาอัตโนมัติและซิงก์ขึ้น Cloud ต่อเนื่องไม่หาย', descEN: 'Live wall-clock study tracker synced to Cloud.' },
    { n: 6, th: 'เข้าห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา', en: 'Enter 3D AI Skill Lab', descTH: 'ฝึก SPIKES & Decoupling 10 สเต็ป พร้อมรับสายคุณแม่มาลี', descEN: 'Practice 10-step SPIKES & Decoupling with Khun Nicha & Mother.' },
    { n: 7, th: 'รับผลประเมิน OSCE 5 แกน', en: '5-Axis OSCE Debrief', descTH: 'ทบทวนคะแนน Empathy, Clarity, Decoupling, Ethics, Autonomy', descEN: 'Review 5-axis clinical communication competency scores.' },
    { n: 8, th: 'ติวข้อสอบด่วน 3 ข้อกับน้องน้ำ', en: 'Flash Quiz with Nong Nam', descTH: 'กดแท็บ 🎯 ติว เพื่อทบทวนประเด็นออกสอบพร้อมเฉลยทันที', descEN: 'Use the Quiz tab for instant 3-question rationales.' },
    { n: 9, th: 'สอบ Post-test ให้ผ่าน ≥ 80% (32/40)', en: 'Pass Post-test (≥ 80%)', descTH: 'ทำชุดเดิมคู่ Pre-test เพื่อวัดค่า KPI Learning Gain ได้ไม่จำกัดครั้ง', descEN: 'Paired KPI Post-test with unlimited retakes until ≥ 32/40.' },
    { n: 10, th: 'ประเมิน 5 ดาว & รับใบประกาศฯ QR + A4', en: 'Claim QR Cert & A4 Letter', descTH: 'ดาวน์โหลด PNG และพิมพ์หนังสือรับรองการผ่านการอบรม A4', descEN: 'Download bilingual QR certificate and official A4 letter.' }
  ];

  var CIT_ORGANS = {
    heart:     { th: 'หัวใจ',       en: 'Heart',     minH: 4,   maxH: 6,   temp: '2–4 °C' },
    lungs:     { th: 'ปอด',         en: 'Lungs',     minH: 4,   maxH: 6,   temp: '2–4 °C' },
    intestine: { th: 'ลำไส้เล็ก',   en: 'Intestine', minH: 6,   maxH: 8,   temp: '2–4 °C' },
    liver:     { th: 'ตับ',         en: 'Liver',     minH: 8,   maxH: 12,  temp: '2–4 °C' },
    pancreas:  { th: 'ตับอ่อน',     en: 'Pancreas',  minH: 12,  maxH: 18,  temp: '2–4 °C' },
    kidneys:   { th: 'ไต',          en: 'Kidneys',   minH: 24,  maxH: 36,  temp: '2–4 °C' },
    corneas:   { th: 'กระจกตา',     en: 'Corneas',   minH: 168, maxH: 336, temp: '2–8 °C (Eye Bank)' }
  };

  var FALLBACK_QUIZ = [
    {
      qTH: 'อุณหภูมิมาตรฐานในการบรรจุและขนส่งอวัยวะ (Cold Chain) ควรอยู่ที่ช่วงใด?',
      qEN: 'What is the standard Cold Chain storage temperature for organ transport?',
      optionsTH: ['แช่แข็ง -20 °C ด้วยน้ำแข็งแห้ง', '2–4 °C ในถุงปลอดเชื้อ 3 ชั้นแช่น้ำแข็งบดละลาย', '10–15 °C ในตู้เย็นทั่วไป', 'อุณหภูมิห้อง 25 °C'],
      optionsEN: ['Frozen at -20 °C with dry ice', '2–4 °C in triple sterile bags on melting crushed ice', '10–15 °C in a standard fridge', 'Room temperature 25 °C'],
      answer: 1,
      explainTH: 'ต้องรักษาอุณหภูมิที่ 2–4 °C ในถุงปลอดเชื้อ 3 ชั้น ห้ามใช้น้ำแข็งแห้งหรือสัมผัสน้ำแข็งตรงๆ ค่ะ',
      explainEN: 'Maintain 2–4 °C in triple sterile bags on melting ice; never freeze or use dry ice.'
    },
    {
      qTH: 'หลักการ Decoupling ในการสื่อสารกับครอบครัวผู้ป่วยสมองตายหมายถึงข้อใด?',
      qEN: 'What does Decoupling mean in family organ donation communication?',
      optionsTH: ['แจ้งข่าวสมองตายพร้อมชวนบริจาคในประโยคเดียวกัน', 'แยกช่วงแจ้งข่าวเสียชีวิตออกจากการเสนอทางเลือกบริจาคอวัยวะ', 'ให้ญาติตัดสินใจภายใน 5 นาที', 'ให้แพทย์ทีมผ่าตัดเป็นผู้แจ้งข่าวสมองตาย'],
      optionsEN: ['Request organs in the same sentence as breaking bad news', 'Separate brain-death notification from introducing organ donation', 'Ask relatives to decide within 5 minutes', 'Have the transplant surgeon declare brain death'],
      answer: 1,
      explainTH: 'Decoupling คือให้เวลาครอบครัวรับรู้และยอมรับการจากไปก่อน จึงค่อยเสนอทางเลือกการบริจาคอย่างอ่อนโยนค่ะ',
      explainEN: 'Decoupling gives families time to accept permanent loss before gently offering donation.'
    },
    {
      qTH: 'เป้าหมายความดันโลหิตเฉลี่ย (MAP) ในการดูแลผู้บริจาคอวัยวะสมองตายใน ICU คือข้อใด?',
      qEN: 'What is the recommended Mean Arterial Pressure (MAP) goal for ICU brain-dead donor management?',
      optionsTH: ['MAP < 50 mmHg', 'MAP ≥ 65 mmHg (65–90 mmHg)', 'MAP > 130 mmHg', 'ไม่จำเป็นต้องวัดความดันโลหิต'],
      optionsEN: ['MAP < 50 mmHg', 'MAP ≥ 65 mmHg (65–90 mmHg)', 'MAP > 130 mmHg', 'No blood pressure monitoring needed'],
      answer: 1,
      explainTH: 'ต้องรักษา MAP ≥ 65 mmHg เพื่อรับประกันว่ามีเลือดและออกซิเจนไปหล่อเลี้ยงอวัยวะทุกส่วนเพียงพอค่ะ',
      explainEN: 'Maintaining MAP ≥ 65 mmHg ensures adequate tissue perfusion to preserve transplantable organs.'
    }
  ];

  // ==========================================================================
  // 2. RUNTIME STATE, 3D PHYSICS BUFFERS & AUDIO ANALYSER
  // ==========================================================================
  var state = {
    open: false,
    tab: 'mentor',
    lang: 'th',
    posX: 16,
    posY: 420,
    vx: 0,
    vy: 0,
    dragging: false,
    dragMoved: 0,
    dragSamples: [],
    dragStartX: 0,
    dragStartY: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    moveVelX: 0,
    moveVelY: 0,
    hovering: false,
    mood: 'happy',
    speaking: false,
    listening: false,
    busy: false,
    liveVoiceMode: false,
    roamEnabled: true,
    roamMode: 'idle',
    roamWaitUntil: 0,
    roamTargetX: 16,
    roamTargetY: 420,
    facingDir: 1,
    yaw3d: 0,
    pitch3d: 0,
    roll3d: 0,
    targetYaw3d: 0,
    targetPitch3d: 0,
    spinYawVel: 0,
    flipPitchVel: 0,
    lookX: 0,
    lookY: 0,
    targetLookX: 0,
    targetLookY: 0,
    squish: 0,
    squishVel: 0,
    hopY: 0,
    hopVel: 0,
    meltAmount: 0,
    blush: 0,
    blinking: false,
    blinkTimer: 0,
    mitosisActive: false,
    mitosisPhase: 0,
    mitosisProgress: 0,
    sprayDirX: 1,
    sprayDirY: -1,
    sprayUntil: 0,
    sprayEmitAccum: 0,
    fftLow: 0,
    fftMid: 0,
    fftHigh: 0,
    fftEnergy: 0,
    lastTapTs: 0,
    trickCycle: 0,
    guideStepView: 1,
    messages: [],
    inputDraft: '',
    quizItems: [],
    quizIdx: 0,
    quizScore: 0,
    quizPicked: null,
    calcSex: 'male',
    calcHeightCm: 168,
    calcSbp: 112,
    calcDbp: 68,
    calcUop: 120,
    citOrgan: 'heart',
    citClampTime: '',
    sbarForm: {
      ageSex: 'ผู้ป่วยชาย อายุ 32 ปี (Zero-PII)',
      dx: 'Severe TBI • GCS E1VTM1 (สงสัยภาวะสมองตาย)',
      vitals: 'BP 108/66 (MAP 80), HR 86, UOP 120 mL/hr, Na+ 144',
      request: 'ขอประสานทีม TC ประเมิน Potential Donor และแนวทางดูแล DMGs'
    }
  };

  var nodes = [];
  for (var ni = 0; ni < NODE_COUNT; ni++) nodes.push({ rOff: 0, rVel: 0 });

  var internalBubbles = [];
  for (var bi = 0; bi < 12; bi++) {
    var bAng = (bi / 12) * Math.PI * 2;
    var bRad = 0.24 + (bi % 4) * 0.14;
    internalBubbles.push({
      x3: Math.cos(bAng) * bRad,
      y3: (Math.random() - 0.5) * 1.4,
      z3: Math.sin(bAng) * bRad,
      r: 1.4 + (bi % 3) * 1.15,
      spd: 0.22 + (bi % 4) * 0.08,
      wob: bi * 1.13
    });
  }

  var floorRipples = [];
  var worldRipples = [];
  var screenDrops = [];
  var worldJets = [];
  var fxHadParticles = false;

  var voiceEl = null;
  try { voiceEl = new Audio(); voiceEl.playsInline = true; voiceEl.crossOrigin = 'anonymous'; } catch (_) {}
  var voiceToken = 0;
  var speechRec = null;
  var fftCtx = null;
  var fftAnalyser = null;
  var fftSource = null;
  var fftData = null;
  var sfxCtx = null;
  var miniToastTimer = null;

  // ==========================================================================
  // 3. SAFE HELPERS, CONTEXT READERS & PROCEDURAL WATER SFX (0 KB)
  // ==========================================================================
  function getWorkerUrl() {
    return (global.RJCLOUD_CONFIG && global.RJCLOUD_CONFIG.gatewayUrl) || DEFAULT_WORKER_URL;
  }

  function detectLang() {
    var l = (document.documentElement.getAttribute('lang') || global.__RJ_INIT_LANG || 'th').toLowerCase();
    return l.indexOf('en') === 0 ? 'en' : 'th';
  }

  function isDarkTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function copyTextSafe(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = String(text || '');
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;left:-9999px;';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) { return false; }
  }

  function showMiniToast(msg) {
    var el = document.getElementById('rjmMiniToast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    clearTimeout(miniToastTimer);
    miniToastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2800);
  }

  function getSafeViewport() {
    var vv = global.visualViewport || null;
    return {
      offX: vv ? Math.round(vv.offsetLeft || 0) : 0,
      offY: vv ? Math.round(vv.offsetTop || 0) : 0,
      vw: Math.max(300, Math.round((vv && vv.width) || global.innerWidth || 1024)),
      vh: Math.max(300, Math.round((vv && vv.height) || global.innerHeight || 768))
    };
  }

  function clampSlimePos(x, y) {
    var vp = getSafeViewport();
    var minX = vp.offX + 6;
    var minY = vp.offY + 6;
    var maxX = Math.max(minX, vp.offX + vp.vw - HOST_SIZE - 6);
    var maxY = Math.max(minY, vp.offY + vp.vh - HOST_SIZE - 6);
    return {
      x: Math.max(minX, Math.min(maxX, Number.isFinite(Number(x)) ? Number(x) : minX)),
      y: Math.max(minY, Math.min(maxY, Number.isFinite(Number(y)) ? Number(y) : maxY))
    };
  }

  function saveSlimePosition() {
    try { localStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ x: Math.round(state.posX), y: Math.round(state.posY) })); } catch (_) {}
  }

  function loadInitialPosition() {
    var vp = getSafeViewport();
    var defX = vp.offX + 14;
    var defY = Math.max(vp.offY + 14, vp.offY + vp.vh - HOST_SIZE - 16);
    try {
      var raw = localStorage.getItem(POS_STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Number.isFinite(parsed.x) && Number.isFinite(parsed.y)) {
          var cl = clampSlimePos(parsed.x, parsed.y);
          state.posX = cl.x; state.posY = cl.y;
          return;
        }
      }
    } catch (_) {}
    state.posX = defX;
    state.posY = defY;
  }

  function loadRoamPref() {
    try {
      var saved = localStorage.getItem(ROAM_STORAGE_KEY);
      if (saved === '0') state.roamEnabled = false;
      else if (saved === '1') state.roamEnabled = true;
    } catch (_) {}
  }

  function getLiveAppContext() {
    var inSkillLab = /aiskilllab/i.test(String((global.location && global.location.pathname) || ''));
    var screen = inSkillLab ? 'skilllab' : 'welcome';
    var selectedLessonId = 1;
    try {
      if (global.RJCLOUD_LEARN_APP && typeof global.RJCLOUD_LEARN_APP.getState === 'function') {
        var st = global.RJCLOUD_LEARN_APP.getState();
        if (st) {
          screen = st.screen || screen;
          selectedLessonId = st.selectedLessonId || 1;
        }
      }
    } catch (_) {}
    return { screen: screen, selectedLessonId: selectedLessonId, inSkillLab: inSkillLab };
  }

  function getLearnerSnapshot() {
    var doneCount = 0;
    var currentStep = 1;
    try {
      var u = JSON.parse(localStorage.getItem('rjcloud_user_v2') || 'null');
      if (u && typeof u === 'object') {
        doneCount = Array.isArray(u.completedLessons) ? u.completedLessons.length : 0;
        if (u.certificateClaimed) currentStep = 10;
        else if (u.passed) currentStep = 10;
        else if (u.skillLabPassed) currentStep = 9;
        else if (doneCount >= 16) currentStep = 6;
        else if (doneCount >= 10) currentStep = 4;
        else if (u.pretest && u.pretest !== '-') currentStep = 3;
        else currentStep = 2;
      }
    } catch (_) {}
    return { currentStep: currentStep, doneCount: doneCount };
  }

  function ensureSfxCtx() {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(function () {});
      return sfxCtx;
    } catch (_) { return null; }
  }

  function playWaterBloop(pitchMul) {
    try {
      var ctx = ensureSfxCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + 0.005;
      var osc = ctx.createOscillator(), g = ctx.createGain();
      var base = 420 * (pitchMul || 1.0);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, t0);
      osc.frequency.exponentialRampToValueAtTime(base * 1.65, t0 + 0.085);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.032, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.14);
    } catch (_) {}
  }

  function playVortexSfx() {
    try {
      var ctx = ensureSfxCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + 0.01;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var st = t0 + idx * 0.045;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, st);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.022, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.18);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(st); osc.stop(st + 0.20);
      });
    } catch (_) {}
  }

  function playWaterSpraySfx() {
    try {
      var ctx = ensureSfxCtx();
      if (!ctx) return;
      var bufLen = Math.floor(ctx.sampleRate * 0.24);
      var buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      var ch = buf.getChannelData(0);
      for (var i = 0; i < bufLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.sin((i / bufLen) * Math.PI);
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 1850; bp.Q.value = 1.4;
      var g = ctx.createGain();
      g.gain.value = 0.038;
      src.connect(bp); bp.connect(g); g.connect(ctx.destination);
      src.start();
    } catch (_) {}
  }

  function ensureVoiceFft() {
    if (fftAnalyser || !voiceEl) return;
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      fftCtx = new AC();
      fftAnalyser = fftCtx.createAnalyser();
      fftAnalyser.fftSize = 128;
      fftSource = fftCtx.createMediaElementSource(voiceEl);
      fftSource.connect(fftAnalyser);
      fftAnalyser.connect(fftCtx.destination);
      fftData = new Uint8Array(fftAnalyser.frequencyBinCount);
    } catch (_) { fftAnalyser = null; }
  }

  // ==========================================================================
  // 4. STYLES & DOM MANAGEMENT (ZERO OUTER VIEWPORT EDGE AURA & ZERO LEGACY BTN)
  // ==========================================================================
  var legacyObserverStarted = false;

  function suppressLegacyMentorWidgets() {
    var legacySelectors = [
      '#rjAiMasterOrb', '#rjAiMasterBackdrop',
      '#rjMentorFab', '.rj-mentor-fab',
      '#clinicalMentorFab', '.clinical-mentor-fab',
      '#rjmLauncher', '.rjm-launcher',
      '#rjMentorLauncher', '.rj-mentor-launcher',
      '#aiMentorFab', '#mentorFab', '.ai-mentor-fab',
      '#rjmEdgeAura', '.rjm-edge-aura', '.ai-edge-aura'
    ];
    try {
      document.querySelectorAll(legacySelectors.join(',')).forEach(function (el) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      });
    } catch (_) {}

    // Sweep any leaked floating pill (e.g. "พี่เลี้ยง & ถาม AI" / "AI Master 7.0") injected into body
    var keepIds = {
      appRoot: 1, briefingView: 1, roomView: 1, debriefView: 1,
      prepCountdownOverlay: 1, learnIpModal: 1, appToast: 1, skillToast: 1,
      rjmFxStage: 1, rjmFab: 1, rjmLiquidChat: 1, rjmMiniToast: 1, cosmosCanvas: 1
    };
    var legacyTextRe = /(พี่เลี้ยง\s*[&และ]\s*ถาม\s*AI|พี่เลี้ยง\s*AI|Mentor\s*&\s*Ask\s*AI|AI\s*Master\s*7\.0)/i;
    try {
      var candidates = document.querySelectorAll('body > button, body > div, body > a');
      for (var i = 0; i < candidates.length; i++) {
        var node = candidates[i];
        if (!node || !node.parentNode) continue;
        if (node.id && keepIds[node.id]) continue;
        if (node.classList && node.classList.contains('aurora-stage')) continue;
        var txt = String(node.textContent || '').trim();
        if (txt && txt.length <= 64 && legacyTextRe.test(txt)) {
          node.parentNode.removeChild(node);
        }
      }
    } catch (_) {}
  }

  function startLegacyWidgetGuard() {
    if (legacyObserverStarted || typeof MutationObserver === 'undefined' || !document.body) return;
    legacyObserverStarted = true;
    try {
      var obs = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          if (mutations[i].addedNodes && mutations[i].addedNodes.length > 0) {
            suppressLegacyMentorWidgets();
            break;
          }
        }
      });
      obs.observe(document.body, { childList: true });
    } catch (_) {}
  }

  function injectStyles() {
    var old = document.getElementById('rjmUltraSlimeStyles');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var css = [
      '#rjAiMasterOrb,#rjAiMasterBackdrop,#rjmLauncher,.rjm-launcher,#rjMentorFab,.rj-mentor-fab,#clinicalMentorFab,.clinical-mentor-fab,#rjMentorLauncher,.rj-mentor-launcher,#aiMentorFab,#mentorFab,#rjmEdgeAura,.rjm-edge-aura,.ai-edge-aura{display:none !important;visibility:hidden !important;opacity:0 !important;pointer-events:none !important;}',
      '#rjmFxStage{position:fixed;inset:0;width:100vw;height:100vh;z-index:146;pointer-events:none;background:transparent;display:block;}',
      '#rjmFab{position:fixed;left:12px;top:auto;width:' + HOST_SIZE + 'px;height:' + HOST_SIZE + 'px;padding:0;margin:0;border:none;background:transparent;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;z-index:148;display:flex;align-items:center;justify-content:center;outline:none;}',
      '#rjmFab:active{cursor:grabbing;}',
      '#rjmFab canvas{display:block;width:100%;height:100%;pointer-events:none;}',
      '#rjmLiquidChat{position:fixed;z-index:196;width:min(94vw,430px);max-height:min(82dvh,620px);display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:28px;background:rgba(248,252,255,0.88);backdrop-filter:blur(26px) saturate(200%);-webkit-backdrop-filter:blur(26px) saturate(200%);border:1.5px solid rgba(255,255,255,0.95);box-shadow:0 24px 60px -16px rgba(14,52,88,0.28),inset 0 1.5px 0 #ffffff;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;}',
      'html[data-theme="dark"] #rjmLiquidChat{background:rgba(12,22,38,0.90);border-color:rgba(125,211,252,0.34);color:#f8fafc;box-shadow:0 28px 64px -16px rgba(0,0,0,0.72),inset 0 1px 0 rgba(255,255,255,0.16);}',
      '#rjmLiquidChat.is-hidden{display:none !important;}',
      '.rjm-float-row{display:flex;align-items:center;gap:5px;flex-wrap:wrap;}',
      '.rjm-water-chip{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:30px;padding:4px 10px;border-radius:9999px;border:1px solid rgba(14,116,144,0.20);background:rgba(255,255,255,0.76);color:#0f172a;font-size:11px;font-weight:600;cursor:pointer;transition:all 0.16s ease;white-space:nowrap;}',
      'html[data-theme="dark"] .rjm-water-chip{background:rgba(24,40,62,0.78);border-color:rgba(186,230,253,0.22);color:#e2e8f0;}',
      '.rjm-water-chip:hover{border-color:#0284c7;color:#0284c7;transform:translateY(-1px);}',
      '.rjm-water-chip.is-active{background:linear-gradient(135deg,#0284c7,#14b8a6);border-color:transparent;color:#ffffff !important;}',
      '.rjm-water-chip.is-live-pill{background:linear-gradient(135deg,rgba(2,132,199,0.16),rgba(20,184,166,0.18));border-color:rgba(2,132,199,0.5);color:#0284c7;}',
      'html[data-theme="dark"] .rjm-water-chip.is-live-pill{color:#7dd3fc;}',
      '.rjm-body{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:2px 2px 4px;min-height:220px;max-height:420px;scrollbar-width:thin;}',
      '.rjm-bubble{padding:10px 13px;border-radius:18px;font-size:12.5px;line-height:1.58;white-space:pre-wrap;word-break:break-word;}',
      '.rjm-bubble.is-user{align-self:flex-end;max-width:86%;background:linear-gradient(135deg,#0284c7,#14b8a6);color:#ffffff;}',
      '.rjm-bubble.is-ai{align-self:flex-start;max-width:92%;background:rgba(255,255,255,0.82);border:1px solid rgba(14,116,144,0.16);color:#0f172a;}',
      'html[data-theme="dark"] .rjm-bubble.is-ai{background:rgba(20,34,54,0.84);border-color:rgba(186,230,253,0.18);color:#f1f5f9;}',
      '.rjm-input-bar{display:flex;align-items:center;gap:6px;padding-top:4px;border-top:1px solid rgba(14,116,144,0.14);}',
      '.rjm-input{flex:1;min-width:0;min-height:40px;padding:8px 13px;border-radius:9999px;border:1.25px solid rgba(14,116,144,0.22);background:rgba(255,255,255,0.85);color:#0f172a;font-size:13px;outline:none;}',
      'html[data-theme="dark"] .rjm-input{background:rgba(15,26,44,0.86);border-color:rgba(186,230,253,0.24);color:#f8fafc;}',
      '.rjm-send-btn{width:40px;height:40px;border-radius:9999px;border:none;background:linear-gradient(135deg,#0284c7,#14b8a6);color:#ffffff;font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0;}',
      '.rjm-card-box{border-radius:18px;padding:11px 13px;background:rgba(255,255,255,0.72);border:1px solid rgba(14,116,144,0.16);font-size:12px;line-height:1.55;}',
      'html[data-theme="dark"] .rjm-card-box{background:rgba(20,34,54,0.74);border-color:rgba(186,230,253,0.18);}',
      '.rjm-stat-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:9999px;font-family:"JetBrains Mono",monospace;font-size:10.5px;font-weight:700;background:rgba(2,132,199,0.12);color:#0284c7;border:1px solid rgba(2,132,199,0.28);}',
      'html[data-theme="dark"] .rjm-stat-pill{background:rgba(56,189,248,0.16);color:#7dd3fc;}',
      '#rjmMiniToast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,14px);z-index:210;padding:8px 16px;border-radius:9999px;background:rgba(15,23,42,0.92);color:#e0f2fe;font-size:12px;font-weight:600;box-shadow:0 12px 28px rgba(0,0,0,0.4);opacity:0;pointer-events:none;transition:all 0.22s ease;}',
      '#rjmMiniToast.is-show{opacity:1;transform:translate(-50%,0);}',
      '@media print{#rjmFxStage,#rjmFab,#rjmLiquidChat,#rjmMiniToast{display:none !important;}}'
    ].join('');

    var st = document.createElement('style');
    st.id = 'rjmUltraSlimeStyles';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function applySlimeAndFloatingPositions() {
    var fab = document.getElementById('rjmFab');
    if (fab) {
      fab.style.left = Math.round(state.posX) + 'px';
      fab.style.top = Math.round(state.posY) + 'px';
      fab.style.bottom = 'auto';
    }
    var panel = document.getElementById('rjmLiquidChat');
    if (panel && !panel.classList.contains('is-hidden')) {
      var vp = getSafeViewport();
      var pw = Math.min(vp.vw - 16, 430);
      var ph = Math.min(Math.round(vp.vh * 0.80), 600);
      var prefX = state.posX + HOST_SIZE + 8;
      if (prefX + pw > vp.offX + vp.vw - 8) {
        prefX = state.posX - pw - 8;
      }
      var finalX = Math.max(vp.offX + 8, Math.min(vp.offX + vp.vw - pw - 8, prefX));
      var finalY = Math.max(vp.offY + 12, Math.min(vp.offY + vp.vh - ph - 12, state.posY - ph * 0.65));
      panel.style.left = Math.round(finalX) + 'px';
      panel.style.top = Math.round(finalY) + 'px';
    }
  }

  function enforceSlimeInBounds(shouldSave) {
    var cl = clampSlimePos(state.posX, state.posY);
    state.posX = cl.x;
    state.posY = cl.y;
    applySlimeAndFloatingPositions();
    if (shouldSave) saveSlimePosition();
  }

  // ==========================================================================
  // 5. 3D LIVING PHYSICS, WATER SPRAY, MITOSIS & FULLSCREEN FX
  // ==========================================================================
  function impulseWaterSurface(strength, count, randomPhase) {
    var n = Math.min(NODE_COUNT, count || 6);
    for (var i = 0; i < n; i++) {
      var idx = randomPhase ? Math.floor(Math.random() * NODE_COUNT) : Math.floor((i / n) * NODE_COUNT);
      nodes[idx].rVel += (Math.random() - 0.35) * (strength || 5.0);
    }
    state.squishVel += (strength || 5.0) * 0.45;
  }

  function emitFloorRipple(power) {
    if (floorRipples.length > 6) floorRipples.shift();
    floorRipples.push({ life: 0, power: power || 0.8 });
  }

  function triggerLiquidMitosis() {
    if (state.mitosisActive) return;
    state.mitosisActive = true;
    state.mitosisPhase = 0;
    state.mood = 'mitosis';
    emitFloorRipple(1.0);
    impulseWaterSurface(7.8, 11, false);
    playVortexSfx();
  }

  function rotatePoint3D(x, y, z, yaw, pitch, roll) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var x1 = x * cy + z * sy;
    var z1 = -x * sy + z * cy;
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    var y2 = y * cp - z1 * sp;
    var z2 = y * sp + z1 * cp;
    var cr = Math.cos(roll), sr = Math.sin(roll);
    return { x: x1 * cr - y2 * sr, y: x1 * sr + y2 * cr, z: z2 };
  }

  function spawnWorldRipple(wx, wy, maxR) {
    if (worldRipples.length > 18) worldRipples.shift();
    worldRipples.push({ x: wx, y: wy, life: 0, maxR: maxR || 34 });
  }

  function spawnScreenSplash(wx, wy, count) {
    var n = Math.min(10, count || 4);
    for (var i = 0; i < n; i++) {
      if (screenDrops.length > 36) screenDrops.shift();
      screenDrops.push({
        x: wx + (Math.random() - 0.5) * 44,
        y: wy + (Math.random() - 0.5) * 44,
        r: 2.2 + Math.random() * 4.2,
        vy: 6 + Math.random() * 14,
        life: 1.0
      });
    }
  }

  function emitWaterJetDrops(count) {
    var vp = getSafeViewport();
    var originX = state.posX + HOST_SIZE * 0.5 + state.sprayDirX * 14;
    var originY = state.posY + HOST_SIZE * 0.44 - state.hopY * 8;
    for (var i = 0; i < (count || 3); i++) {
      if (worldJets.length > 120) worldJets.shift();
      var speed = 330 + Math.random() * 210;
      worldJets.push({
        x: Math.max(vp.offX + 4, Math.min(vp.offX + vp.vw - 4, originX)),
        y: Math.max(vp.offY + 4, Math.min(vp.offY + vp.vh - 4, originY)),
        vx: state.sprayDirX * speed + (Math.random() - 0.5) * 95,
        vy: state.sprayDirY * speed + (Math.random() - 0.5) * 65,
        r: 2.2 + Math.random() * 3.8,
        life: 1.0,
        sparkle: Math.random() < 0.25
      });
    }
  }

  function triggerWaterSpray(customDirX) {
    var vp = getSafeViewport();
    var centerX = state.posX + HOST_SIZE * 0.5;
    var autoDir = centerX > (vp.offX + vp.vw * 0.5) ? -1 : 1;
    state.sprayDirX = typeof customDirX === 'number' ? (customDirX >= 0 ? 1 : -1) : autoDir;
    state.facingDir = state.sprayDirX;
    state.sprayDirY = -0.92 - Math.random() * 0.28;
    state.sprayUntil = performance.now() + 950;
    state.targetYaw3d = state.sprayDirX * 0.56;
    state.targetPitch3d = 0.34;
    state.mood = 'excited';
    impulseWaterSurface(7.4, 8, false);
    spawnWorldRipple(centerX, state.posY + HOST_SIZE * 0.80, 44);
    emitWaterJetDrops(10);
    playWaterSpraySfx();
    playWaterBloop(1.24);
  }

  function trigger3DSpin(kind) {
    state.mood = 'excited';
    if (kind === 'somersault') {
      state.flipPitchVel = 15.5;
      state.hopVel = 6.2;
    } else {
      state.spinYawVel = (state.facingDir >= 0 ? 1 : -1) * 16.5;
      state.hopVel = 5.4;
    }
    impulseWaterSurface(8.6, 11, false);
    emitFloorRipple(0.95);
    spawnWorldRipple(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.80, 48);
    playVortexSfx();
  }

  function setRoam(enabled, notify) {
    state.roamEnabled = Boolean(enabled);
    if (!state.roamEnabled) {
      state.roamMode = 'idle';
      state.vx = 0; state.vy = 0;
    } else {
      state.roamWaitUntil = performance.now() + 900;
    }
    try { localStorage.setItem(ROAM_STORAGE_KEY, state.roamEnabled ? '1' : '0'); } catch (_) {}
    if (notify) {
      var isEn = state.lang === 'en';
      showMiniToast(state.roamEnabled
        ? (isEn ? '🐾 Nong Nam 3D Free-Roaming ON!' : '🐾 เปิดโหมดน้องน้ำ 3D วิ่งเล่นอิสระแล้วค่ะ!')
        : (isEn ? '📌 Nong Nam will stay calmly in place.' : '📌 ให้น้องน้ำอยู่นิ่งๆ เรียบร้อยแล้วค่ะ'));
    }
    if (state.open) renderLiquidChat();
  }

  function getRoamPolicy() {
    if (!state.roamEnabled || state.open || state.dragging || state.speaking || state.listening || state.busy || state.liveVoiceMode) {
      return 'paused';
    }
    var liveCtx = getLiveAppContext();
    if (liveCtx.screen === 'pretest' || liveCtx.screen === 'posttest') return 'paused';
    if (liveCtx.inSkillLab) return 'edge';
    return 'free';
  }

  function drawSmoothClosedContour(ctx, pts) {
    var n = pts.length;
    if (n < 3) return;
    ctx.beginPath();
    var m0x = (pts[n - 1].x + pts[0].x) * 0.5;
    var m0y = (pts[n - 1].y + pts[0].y) * 0.5;
    ctx.moveTo(m0x, m0y);
    for (var i = 0; i < n; i++) {
      var next = pts[(i + 1) % n];
      var mx = (pts[i].x + next.x) * 0.5;
      var my = (pts[i].y + next.y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    ctx.closePath();
  }

  function drawDiamondStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function renderWaterSlime(sec, dt) {
    var fab = document.getElementById('rjmFab');
    if (!fab) return;
    var cv = fab.querySelector('canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var targetPx = Math.round(HOST_SIZE * dpr);
    if (cv.width !== targetPx || cv.height !== targetPx) {
      cv.width = targetPx;
      cv.height = targetPx;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, HOST_SIZE, HOST_SIZE);

    var dark = isDarkTheme();
    var activeMood = state.speaking ? 'speaking' : (state.busy ? 'thinking' : (state.listening ? 'curious' : state.mood));
    var cx = HOST_SIZE * 0.5;
    var cy = HOST_SIZE * 0.54 - state.hopY * 9.0 + Math.sin(sec * 2.4) * 2.2;
    var baseR = 32;

    // 1. Expanding Floor Ripples
    for (var ri = floorRipples.length - 1; ri >= 0; ri--) {
      var fr = floorRipples[ri];
      fr.life += dt * 1.4;
      if (fr.life >= 1) { floorRipples.splice(ri, 1); continue; }
      ctx.save();
      ctx.strokeStyle = dark ? '#38bdf8' : '#0284c7';
      ctx.globalAlpha = (1 - fr.life) * 0.45 * fr.power;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, HOST_SIZE * 0.84, 18 + fr.life * 38, (18 + fr.life * 38) * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Soft Contact Shadow under Floating Water Orb
    var shScale = Math.max(0.45, 1.0 - state.hopY * 0.16);
    var shG = ctx.createRadialGradient(cx, HOST_SIZE * 0.84, 2, cx, HOST_SIZE * 0.84, 28 * shScale);
    shG.addColorStop(0, dark ? 'rgba(56,189,248,0.28)' : 'rgba(2,132,199,0.24)');
    shG.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shG;
    ctx.beginPath();
    ctx.ellipse(cx, HOST_SIZE * 0.84, 28 * shScale, 8 * shScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Orbiting Mitosis Droplets (during 5-droplet split trick)
    if (state.mitosisProgress > 0.02) {
      for (var md = 0; md < 5; md++) {
        var ma = (md / 5) * Math.PI * 2 + sec * 3.8;
        var mr = 16 + state.mitosisProgress * 26;
        var mx = cx + Math.cos(ma) * mr;
        var my = cy + Math.sin(ma) * mr * 0.72;
        var dr = (4.5 + Math.sin(sec * 5 + md) * 1.2) * state.mitosisProgress;
        var dg = ctx.createRadialGradient(mx - dr * 0.3, my - dr * 0.3, 0.5, mx, my, dr);
        dg.addColorStop(0, '#ffffff');
        dg.addColorStop(0.5, '#7dd3fc');
        dg.addColorStop(1, '#0284c7');
        ctx.fillStyle = dg;
        ctx.beginPath(); ctx.arc(mx, my, dr, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 4. Compute 24-Node 3D Soft-Body Silhouette
    var isSpraying = performance.now() < state.sprayUntil;
    var coreScale = (1.0 - state.mitosisProgress * 0.52) * (isSpraying ? 1.05 : 1.0);
    var meltX = 1.0 + state.meltAmount * 0.48;
    var meltY = 1.0 - state.meltAmount * 0.52;
    var fftBreath = state.fftLow * 0.095;
    var sqX = (1.0 + Math.sin(sec * 2.5) * 0.042 + state.squish * 0.15 + fftBreath) * meltX * coreScale;
    var sqY = (1.0 - Math.sin(sec * 2.5) * 0.042 - state.squish * 0.15 - fftBreath * 0.5) * meltY * coreScale;

    var pts = [];
    var lookAng = Math.atan2(state.lookY, state.lookX);
    var lookMag = Math.min(1, Math.hypot(state.lookX, state.lookY));
    var moveX = state.dragging ? state.moveVelX : state.vx * 0.05;
    var moveY = state.dragging ? state.moveVelY : state.vy * 0.05;
    var dragAng = Math.atan2(-moveY, -moveX);
    var dragMag = Math.min(18, Math.hypot(moveX, moveY));

    var ear3D = rotatePoint3D(0.88, -0.58, 0.14, state.yaw3d, state.pitch3d, state.roll3d);
    var earAng = Math.atan2(ear3D.y, ear3D.x);
    var earVis = Math.max(0.25, Math.min(1.15, 0.78 + ear3D.z * 0.35));

    for (var i = 0; i < NODE_COUNT; i++) {
      var a = (i / NODE_COUNT) * Math.PI * 2;
      var cosA = Math.cos(a), sinA = Math.sin(a);
      var rx = baseR * (1.13 + (sinA > 0 ? sinA * 0.14 : 0)) * sqX;
      var ry = baseR * (0.95 + (sinA < 0 ? Math.abs(sinA) * 0.08 : 0)) * sqY;

      var earDiff = Math.atan2(Math.sin(a - earAng), Math.cos(a - earAng));
      var earBump = Math.exp(-(earDiff * earDiff) / 0.12) * (1 - state.meltAmount * 0.85) * earVis *
        (baseR * (0.30 + Math.sin(sec * 3.4) * 0.07 + (activeMood === 'excited' || isSpraying ? 0.13 : 0))) * coreScale;

      var dripDiff = Math.atan2(Math.sin(a - (earAng + Math.PI * 0.85)), Math.cos(a - (earAng + Math.PI * 0.85)));
      var dripBump = Math.exp(-(dripDiff * dripDiff) / 0.14) * baseR * (0.11 + Math.sin(sec * 2.1) * 0.04) * coreScale;

      var ptrPull = 0;
      if (state.hovering || lookMag > 0.2) {
        var pDiff = Math.atan2(Math.sin(a - lookAng), Math.cos(a - lookAng));
        ptrPull = Math.exp(-(pDiff * pDiff) / 0.24) * baseR * (state.hovering ? 0.16 : 0.06 * lookMag) * coreScale;
      }

      var dragTail = 0;
      if (dragMag > 1.2) {
        var dDiff = Math.atan2(Math.sin(a - dragAng), Math.cos(a - dragAng));
        dragTail = Math.exp(-(dDiff * dDiff) / 0.28) * (dragMag * 0.62);
      }

      var baseWaveAmp = activeMood === 'speaking' || state.listening || isSpraying ? (0.044 + state.fftMid * 0.11) : (activeMood === 'thinking' ? 0.068 : 0.030);
      var surfWave = (
        Math.sin(a * 3.0 + sec * 4.6) * (0.58 + state.fftLow * 0.6) +
        Math.cos(a * 5.0 - sec * 3.4) * (0.32 + state.fftMid * 0.7) +
        Math.sin(a * 7.0 + sec * 8.2) * (state.fftHigh * 0.45)
      ) * baseR * baseWaveAmp * coreScale;

      pts.push({
        x: cx + cosA * (rx + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08),
        y: cy + sinA * (ry + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08)
      });
    }

    // 5. 3D Liquid-Crystal Body
    ctx.save();
    if (ear3D.z < -0.15 && state.meltAmount < 0.5) {
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx + ear3D.x * baseR * 1.15 * coreScale, cy + ear3D.y * baseR * 0.96 * coreScale, baseR * 0.17 * coreScale, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.shadowColor = dark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(2, 132, 199, 0.48)';
    ctx.shadowBlur = dark ? 24 : 16;
    drawSmoothClosedContour(ctx, pts);
    var lightShiftX = Math.sin(state.yaw3d) * baseR * 0.10;
    var lightShiftY = -Math.sin(state.pitch3d) * baseR * 0.08;
    var bodyGrad = ctx.createRadialGradient(
      cx - baseR * 0.28 + lightShiftX, cy - baseR * 0.36 + lightShiftY, baseR * 0.06,
      cx + baseR * 0.08, cy + baseR * 0.16, baseR * 1.52 * coreScale
    );
    bodyGrad.addColorStop(0.00, 'rgba(244, 254, 255, 0.98)');
    bodyGrad.addColorStop(0.24, 'rgba(147, 224, 255, 0.90)');
    bodyGrad.addColorStop(0.60, 'rgba(14, 165, 233, 0.84)');
    bodyGrad.addColorStop(0.86, 'rgba(3, 105, 161, 0.90)');
    bodyGrad.addColorStop(1.00, 'rgba(12, 74, 110, 0.94)');
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.restore();

    // 6. Clipped Interior: Z-Sorted 3D Bubbles + Parallax Core + Caustics
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    ctx.clip();

    var rotBubbles = [];
    for (var b = 0; b < internalBubbles.length; b++) {
      var bub = internalBubbles[b];
      bub.y3 -= bub.spd * dt * (activeMood === 'thinking' || activeMood === 'speaking' || state.listening || isSpraying ? 2.2 : 1.0);
      if (bub.y3 < -0.92) {
        bub.y3 = 0.92;
        var rt = Math.random() * Math.PI * 2, rr = 0.25 + Math.random() * 0.56;
        bub.x3 = Math.cos(rt) * rr; bub.z3 = Math.sin(rt) * rr;
      }
      var rb = rotatePoint3D(
        bub.x3 + Math.sin(sec * 2.1 + bub.wob) * 0.06,
        bub.y3,
        bub.z3 + Math.cos(sec * 1.9 + bub.wob) * 0.06,
        state.yaw3d, state.pitch3d, state.roll3d
      );
      rotBubbles.push({ x: rb.x, y: rb.y, z: rb.z, r: bub.r });
    }
    rotBubbles.sort(function (a1, a2) { return a1.z - a2.z; });

    var drawBub = function (rbItem) {
      var persp = 1.0 + rbItem.z * 0.26;
      var bx = cx + rbItem.x * baseR * 0.84 * meltX * coreScale;
      var by = cy + rbItem.y * baseR * 0.72 * meltY * coreScale;
      var depthAlpha = Math.max(0.18, Math.min(0.95, 0.56 + rbItem.z * 0.42));
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + depthAlpha.toFixed(2) + ')';
      ctx.fillStyle = 'rgba(224, 249, 255, ' + (depthAlpha * 0.42).toFixed(2) + ')';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(bx, by, Math.max(0.8, rbItem.r * persp * coreScale), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };

    for (var bBack = 0; bBack < rotBubbles.length; bBack++) if (rotBubbles[bBack].z < 0) drawBub(rotBubbles[bBack]);

    var core3D = rotatePoint3D(0, 0.14, -0.18, state.yaw3d, state.pitch3d, state.roll3d);
    var coreX = cx + core3D.x * baseR * 0.45 - state.lookX * baseR * 0.10;
    var coreY = cy + core3D.y * baseR * 0.45 - state.lookY * baseR * 0.08;
    var isMedCore = state.open && (state.tab === 'tools' || state.tab === 'cit');
    var coreRad = baseR * (0.72 + state.fftEnergy * 0.26) * coreScale;
    var innerGrad = ctx.createRadialGradient(coreX, coreY, baseR * 0.05, coreX, coreY, coreRad);
    if (isMedCore) {
      innerGrad.addColorStop(0, 'rgba(45, 212, 191, 0.72)');
      innerGrad.addColorStop(0.55, 'rgba(14, 165, 233, 0.36)');
      innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else if (state.liveVoiceMode || state.speaking || state.listening || isSpraying) {
      innerGrad.addColorStop(0, 'rgba(103, 232, 249, 0.82)');
      innerGrad.addColorStop(0.50, 'rgba(56, 189, 248, 0.44)');
      innerGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    } else {
      innerGrad.addColorStop(0, 'rgba(56, 189, 248, 0.48)');
      innerGrad.addColorStop(0.55, 'rgba(37, 99, 235, 0.34)');
      innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = innerGrad;
    ctx.beginPath(); ctx.ellipse(coreX, coreY, coreRad * meltX, coreRad * 0.80 * meltY, 0, 0, Math.PI * 2); ctx.fill();

    if (isMedCore && state.mitosisProgress < 0.3) {
      ctx.save();
      ctx.strokeStyle = 'rgba(204, 251, 241, 0.88)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      var ecgY = cy + baseR * 0.32;
      for (var ex = -baseR * 0.75; ex <= baseR * 0.75; ex += 2) {
        var u = ((ex / (baseR * 1.5)) + sec * 0.85) % 1.0;
        if (u < 0) u += 1.0;
        var spike = (u > 0.42 && u < 0.46) ? -5.5 : ((u >= 0.46 && u < 0.50) ? 3.2 : ((u >= 0.54 && u < 0.62) ? -1.8 : 0));
        if (ex === -baseR * 0.75) ctx.moveTo(cx + ex, ecgY + spike);
        else ctx.lineTo(cx + ex, ecgY + spike);
      }
      ctx.stroke();
      ctx.restore();
    }

    var caustX = cx + Math.sin(sec * 1.9 + state.yaw3d) * baseR * 0.24;
    var caustY = cy + baseR * 0.46 * meltY;
    var cGrad = ctx.createRadialGradient(caustX, caustY, 1, caustX, caustY, baseR * 0.72 * coreScale);
    cGrad.addColorStop(0.0, 'rgba(236, 254, 255, 0.78)');
    cGrad.addColorStop(0.45, 'rgba(125, 211, 252, 0.34)');
    cGrad.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath(); ctx.ellipse(caustX, caustY, baseR * 0.72 * meltX * coreScale, baseR * 0.24 * coreScale, 0, 0, Math.PI * 2); ctx.fill();

    for (var bFront = 0; bFront < rotBubbles.length; bFront++) if (rotBubbles[bFront].z >= 0) drawBub(rotBubbles[bFront]);

    var specGrad = ctx.createLinearGradient(cx - baseR * 0.4, cy - baseR * 0.65, cx + baseR * 0.3, cy - baseR * 0.15);
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
    specGrad.addColorStop(0.6, 'rgba(240, 253, 255, 0.42)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.ellipse(cx - baseR * 0.20 * meltX * coreScale, cy - baseR * 0.44 * meltY * coreScale, baseR * 0.42 * coreScale, baseR * 0.18 * meltY * coreScale, -0.32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.ellipse(cx + baseR * 0.28 * meltX * coreScale, cy - baseR * 0.46 * meltY * coreScale, baseR * 0.22 * coreScale, baseR * 0.095 * meltY * coreScale, 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 7. Prismatic Glass Rim
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    var prismGrad = ctx.createLinearGradient(
      cx + Math.cos(sec * 0.9 + state.yaw3d) * baseR, cy + Math.sin(sec * 0.9 + state.pitch3d) * baseR,
      cx - Math.cos(sec * 0.9 + state.yaw3d) * baseR, cy - Math.sin(sec * 0.9 + state.pitch3d) * baseR
    );
    prismGrad.addColorStop(0.00, 'rgba(255, 255, 255, 0.98)');
    prismGrad.addColorStop(0.35, 'rgba(125, 211, 252, 0.92)');
    prismGrad.addColorStop(0.68, 'rgba(45, 212, 191, 0.88)');
    prismGrad.addColorStop(1.00, 'rgba(196, 181, 253, 0.85)');
    ctx.strokeStyle = prismGrad;
    ctx.lineWidth = 2.1;
    ctx.stroke();
    ctx.restore();

    // 8. 3D Projected Face (Eyes, Blush & Water-Spray Spout)
    var faceCenter3D = rotatePoint3D(0, -0.02, 0.92, state.yaw3d, state.pitch3d, state.roll3d);
    if (state.mitosisProgress < 0.55 && faceCenter3D.z > 0.06) {
      var faceAlpha = (1.0 - (state.mitosisProgress / 0.55)) * Math.min(1.0, (faceCenter3D.z - 0.06) / 0.34);
      var leftEye3D = rotatePoint3D(-0.36, -0.04, 0.88, state.yaw3d, state.pitch3d, state.roll3d);
      var rightEye3D = rotatePoint3D(0.36, -0.04, 0.88, state.yaw3d, state.pitch3d, state.roll3d);
      var mouth3D = rotatePoint3D(0, 0.22, 0.90, state.yaw3d, state.pitch3d, state.roll3d);

      var projX = function (p) { return cx + p.x * baseR * 0.96 * meltX * coreScale; };
      var projY = function (p) { return cy + p.y * baseR * 0.84 * meltY * coreScale; };
      var faceTiltRad = Math.atan2(projY(rightEye3D) - projY(leftEye3D), Math.max(0.01, projX(rightEye3D) - projX(leftEye3D)));

      ctx.save();
      ctx.globalAlpha = faceAlpha;

      if (state.blush > 0.02 || activeMood === 'love' || state.liveVoiceMode || isSpraying) {
        var blAlpha = Math.max(state.blush, activeMood === 'love' ? 0.65 : (isSpraying || state.liveVoiceMode ? 0.40 : 0));
        ctx.fillStyle = 'rgba(251, 113, 133, ' + (blAlpha * 0.52).toFixed(2) + ')';
        [-0.48, 0.48].forEach(function (bx3) {
          var bp = rotatePoint3D(bx3, 0.14, 0.80, state.yaw3d, state.pitch3d, state.roll3d);
          if (bp.z <= 0.04) return;
          ctx.beginPath();
          ctx.ellipse(projX(bp), projY(bp), baseR * 0.12 * Math.max(0.35, bp.z) * coreScale, baseR * 0.068 * coreScale, faceTiltRad, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.strokeStyle = 'rgba(7, 25, 58, 0.90)';
      ctx.fillStyle = 'rgba(7, 25, 58, 0.88)';
      ctx.lineWidth = Math.max(1.6, baseR * 0.072 * coreScale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      [{ p: leftEye3D, sd: -1 }, { p: rightEye3D, sd: 1 }].forEach(function (es) {
        var ep = es.p, sd = es.sd;
        if (ep.z < 0.05) return;
        ctx.save();
        ctx.globalAlpha = faceAlpha * Math.min(1.0, (ep.z - 0.05) / 0.28);
        ctx.translate(projX(ep), projY(ep));
        ctx.rotate(faceTiltRad);
        ctx.scale(Math.max(0.34, Math.min(1.05, ep.z)), 1.0);

        if (activeMood === 'thinking') {
          ctx.beginPath(); ctx.moveTo(-baseR * 0.14, 0); ctx.lineTo(baseR * 0.14, sd * -baseR * 0.02); ctx.stroke();
        } else if (activeMood === 'excited' || activeMood === 'love' || isSpraying) {
          ctx.beginPath();
          if (sd < 0) { ctx.moveTo(-baseR * 0.11, -baseR * 0.09); ctx.lineTo(baseR * 0.09, 0); ctx.lineTo(-baseR * 0.11, baseR * 0.09); }
          else { ctx.moveTo(baseR * 0.11, -baseR * 0.09); ctx.lineTo(-baseR * 0.09, 0); ctx.lineTo(baseR * 0.11, baseR * 0.09); }
          ctx.stroke();
        } else if (activeMood === 'curious' || state.listening) {
          ctx.beginPath(); ctx.ellipse(0, 0, baseR * 0.09, state.blinking ? baseR * 0.015 : baseR * 0.118, 0, 0, Math.PI * 2); ctx.fill();
          if (!state.blinking) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(-baseR * 0.028, -baseR * 0.04, baseR * 0.032, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(7, 25, 58, 0.88)';
          }
        } else if (activeMood === 'puddle_sleep') {
          ctx.beginPath(); ctx.moveTo(-baseR * 0.13, 0); ctx.quadraticCurveTo(0, baseR * 0.09, baseR * 0.13, 0); ctx.stroke();
        } else {
          var bend = state.blinking ? baseR * 0.02 : (baseR * (0.15 + state.fftMid * 0.05));
          ctx.beginPath(); ctx.moveTo(-baseR * 0.16, baseR * 0.04); ctx.quadraticCurveTo(0, -bend, baseR * 0.16, baseR * 0.04); ctx.stroke();
        }
        ctx.restore();
      });

      if (isSpraying && mouth3D.z > 0.12) {
        ctx.fillStyle = 'rgba(224, 249, 255, 0.92)';
        ctx.strokeStyle = 'rgba(7, 25, 58, 0.85)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(projX(mouth3D), projY(mouth3D), baseR * 0.105 * coreScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function renderFullscreenFx(sec, dt) {
    var cv = document.getElementById('rjmFxStage');
    if (!cv) return;
    var hasAny = worldJets.length > 0 || screenDrops.length > 0 || worldRipples.length > 0;
    if (!hasAny && !fxHadParticles) return;

    var vp = getSafeViewport();
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var w = Math.max(240, global.innerWidth || vp.vw);
    var h = Math.max(240, global.innerHeight || vp.vh);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!hasAny) { fxHadParticles = false; return; }
    fxHadParticles = true;
    var dark = isDarkTheme();

    for (var ri = worldRipples.length - 1; ri >= 0; ri--) {
      var rp = worldRipples[ri];
      rp.life += dt * 1.25;
      if (rp.life >= 1.0) { worldRipples.splice(ri, 1); continue; }
      var rad = 10 + rp.life * rp.maxR;
      ctx.save();
      ctx.strokeStyle = dark ? '#38bdf8' : '#0284c7';
      ctx.globalAlpha = (1 - rp.life) * 0.42;
      ctx.lineWidth = 1.7 * (1 - rp.life * 0.4);
      ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rad, rad * 0.30, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    for (var ji = worldJets.length - 1; ji >= 0; ji--) {
      var jt = worldJets[ji];
      var px = jt.x, py = jt.y;
      jt.vy += 680 * dt; jt.vx *= 0.992;
      jt.x += jt.vx * dt; jt.y += jt.vy * dt; jt.life -= dt * 0.72;
      if (jt.x <= 6 || jt.x >= w - 6 || jt.y >= h - 6) {
        if (Math.random() < 0.42) spawnScreenSplash(Math.max(8, Math.min(w - 8, jt.x)), Math.max(8, Math.min(h - 8, jt.y)), 1);
        worldJets.splice(ji, 1); continue;
      }
      if (jt.life <= 0) { worldJets.splice(ji, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(0.92, jt.life * 1.15);
      ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.86)' : 'rgba(14, 165, 233, 0.76)';
      ctx.lineWidth = Math.max(1.4, jt.r * 1.15 * jt.life);
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(jt.x, jt.y); ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath(); ctx.arc(jt.x, jt.y, Math.max(1.2, jt.r * 0.65 * jt.life), 0, Math.PI * 2); ctx.fill();
      if (jt.sparkle) drawDiamondStar(ctx, jt.x, jt.y, jt.r * 1.3 * jt.life, '#ffffff', jt.life * 0.85);
      ctx.restore();
    }

    for (var di = screenDrops.length - 1; di >= 0; di--) {
      var sd = screenDrops[di];
      sd.y += sd.vy * dt; sd.life -= dt * 0.42;
      if (sd.life <= 0 || sd.y > h + 10) { screenDrops.splice(di, 1); continue; }
      ctx.save();
      ctx.globalAlpha = sd.life * 0.68;
      var dg = ctx.createRadialGradient(sd.x - sd.r * 0.3, sd.y - sd.r * 0.3, 0.5, sd.x, sd.y, sd.r);
      dg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      dg.addColorStop(0.55, 'rgba(56, 189, 248, 0.52)');
      dg.addColorStop(1, 'rgba(2, 132, 199, 0.16)');
      ctx.fillStyle = dg;
      ctx.beginPath(); ctx.ellipse(sd.x, sd.y, sd.r * 0.86, sd.r * 1.14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  // ==========================================================================
  // 6. 24kHz TTS, LIVE VOICE MODE & MULTI-TURN CLINICAL AI
  // ==========================================================================
  function pcmBase64ToWavUrl(b64, sr) {
    try {
      var clean = String(b64 || '').replace(/^data:audio\/[^;]+;base64,/i, '').replace(/[\r\n\s]+/g, '').replace(/-/g, '+').replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      var bin = atob(clean);
      var raw = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      if (raw.length > 44 && raw[0] === 0x52 && raw[1] === 0x49 && raw[8] === 0x57 && raw[9] === 0x41) {
        return URL.createObjectURL(new Blob([raw], { type: 'audio/wav' }));
      }
      var sampleRate = sr || 24000, dataLen = raw.byteLength - (raw.byteLength % 2);
      var buf = new ArrayBuffer(44 + dataLen), dv = new DataView(buf);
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
    if (voiceEl) {
      try { voiceEl.onended = null; voiceEl.onerror = null; voiceEl.pause(); voiceEl.currentTime = 0; } catch (_) {}
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  async function speakText24k(text) {
    var clean = String(text || '').replace(/[*#`]/g, '').trim();
    if (!clean) return;
    stopVoice();
    var myTok = ++voiceToken;
    state.speaking = true;
    ensureVoiceFft();
    if (fftCtx && fftCtx.state === 'suspended') fftCtx.resume().catch(function () {});
    if (voiceEl) { try { voiceEl.src = SILENT_WAV; voiceEl.play().catch(function () {}); } catch (_) {} }

    var wavUrl = '';
    try {
      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', task: 'mentor_fast', fast: true, text: clean.slice(0, 520), voiceName: 'Sulafat' })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64) wavUrl = pcmBase64ToWavUrl(b64, 24000);
      }
    } catch (_) {}

    if (voiceToken !== myTok) return;
    if (wavUrl && voiceEl) {
      await new Promise(function (resolve) {
        voiceEl.onended = resolve;
        voiceEl.onerror = resolve;
        voiceEl.src = wavUrl;
        voiceEl.play().catch(resolve);
      });
    } else if ('speechSynthesis' in global) {
      await new Promise(function (resolve) {
        try {
          var u = new SpeechSynthesisUtterance(clean.slice(0, 320));
          u.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
          u.onend = u.onerror = resolve;
          global.speechSynthesis.speak(u);
        } catch (_) { resolve(); }
      });
    }
    if (voiceToken === myTok) {
      state.speaking = false;
      if (state.liveVoiceMode) startLiveListeningOnce();
    }
  }

  function stopLiveVoice() {
    state.liveVoiceMode = false;
    state.listening = false;
    if (speechRec) {
      try { speechRec.onresult = null; speechRec.onerror = null; speechRec.onend = null; speechRec.stop(); } catch (_) {}
      speechRec = null;
    }
    stopVoice();
    if (state.open) renderLiquidChat();
  }

  function startLiveListeningOnce() {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      state.liveVoiceMode = false;
      showMiniToast(state.lang === 'en' ? 'Speech Recognition unavailable in this browser.' : 'เบราว์เซอร์นี้ยังไม่รองรับไมค์พูดสดค่ะ');
      return;
    }
    if (state.listening || state.speaking || state.busy) return;
    var rec = new SR();
    speechRec = rec;
    rec.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
    rec.interimResults = false;
    rec.onstart = function () { state.listening = true; if (state.open) renderLiquidChat(); };
    rec.onresult = function (ev) {
      var transcript = (ev.results && ev.results[0] && ev.results[0][0]) ? String(ev.results[0][0].transcript || '').trim() : '';
      state.listening = false;
      if (transcript) ask(transcript, true);
    };
    rec.onerror = function () { state.listening = false; if (state.open) renderLiquidChat(); };
    rec.onend = function () { state.listening = false; if (speechRec === rec) speechRec = null; if (state.open) renderLiquidChat(); };
    try { rec.start(); } catch (_) { state.listening = false; }
  }

  function startLiveVoice() {
    if (state.liveVoiceMode) { stopLiveVoice(); return; }
    state.open = true;
    state.tab = 'mentor';
    state.liveVoiceMode = true;
    renderLiquidChat();
    showMiniToast(state.lang === 'en' ? '🎙️ Live Voice ON — ask Nong Nam anything!' : '🎙️ เปิดโหมดคุยสดแล้ว พูดถามน้องน้ำได้เลยค่ะ');
    startLiveListeningOnce();
  }

  async function ask(rawQ, autoSpeak) {
    var q = String(rawQ || '').trim();
    if (!q || state.busy) return;
    var isEn = state.lang === 'en';
    state.open = true;
    state.tab = 'mentor';
    state.messages.push({ role: 'user', text: q });
    state.inputDraft = '';
    state.busy = true;
    state.mood = 'thinking';
    renderLiquidChat();

    var liveCtx = getLiveAppContext();
    var sysPrompt = isEn
      ? ('You are "Nong Nam", a warm FEMALE clinical AI Co-Pilot at the Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand. Current page: ' + liveCtx.screen + ' (Module ' + liveCtx.selectedLessonId + '). Give concise, evidence-based clinical answers (Zero-PII PDPA).')
      : ('คุณคือ "น้องน้ำ" ผู้ช่วย AI หญิงแสนอ่อนโยน ประจำศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ แทนตัวเองว่า "น้องน้ำ" และลงท้าย "ค่ะ/นะคะ" เสมอ (ห้ามใช้ "ครับ" เด็ดขาด) บริบทหน้าจอปัจจุบัน: ' + liveCtx.screen + ' (บทที่ ' + liveCtx.selectedLessonId + ') ตอบกระชับ ถูกต้องตามมาตรฐานแพทยสภาและสภากาชาดไทย (Zero-PII PDPA)');

    var contentsPayload = state.messages.slice(-6).map(function (m) {
      return { role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.text }] };
    });

    var answer = '';
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 9000) : null;
    try {
      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          task: 'mentor_fast',
          fast: true,
          thinkingLevel: 'minimal',
          prompt: q,
          contents: contentsPayload,
          systemInstruction: sysPrompt,
          maxOutputTokens: 420
        }),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        answer = String(d.reply || d.text || '').trim();
        if (!isEn) answer = answer.replace(/นะครับ/g, 'นะคะ').replace(/ครับ/g, 'ค่ะ');
      }
    } catch (_) {}
    finally { if (tm) clearTimeout(tm); }

    if (!answer) {
      answer = isEn
        ? 'Clinical Pearls: Maintain MAP ≥ 65 mmHg, Cold Chain 2–4°C (triple sterile bags), and always practice SPIKES & Decoupling with compassionate silence.'
        : 'สรุปหลักสำคัญค่ะ: คุมความดัน MAP ≥ 65 mmHg, บรรจุอวัยวะที่ 2–4°C (ถุงปลอดเชื้อ 3 ชั้น), และสื่อสารกับครอบครัวด้วยหลัก SPIKES & Decoupling พร้อมเคารพสิทธิ์ญาติเสมอค่ะ';
    }

    var pills = [];
    if (/(map|dmgs|icu|ความดัน|เบาจืด|di|sodium|na)/i.test(q + ' ' + answer)) pills.push('MAP ≥ 65 mmHg', 'Na⁺ < 150', 'UOP 1–3 mL/kg/hr');
    if (/(cold|cit|น้ำแข็ง|บรรจุ|อุณหภูมิ|pack)/i.test(q + ' ' + answer)) pills.push('2–4 °C', '3 Sterile Bags', 'Heart 4–6h', 'Kidney 24–36h');
    if (/(apnea|สมองตาย|brain\s*death|gcs)/i.test(q + ' ' + answer)) pills.push('PaCO₂ ≥ 60', '2 Exams ≥ 6h', 'Temp > 35°C');

    var modMatch = (q + ' ' + answer).match(/(?:บทที่|module)\s*(\d{1,2})/i);
    var linkedMod = modMatch ? Math.max(1, Math.min(20, parseInt(modMatch[1], 10))) : null;

    state.messages.push({ role: 'ai', text: answer, pills: pills, moduleId: linkedMod });
    state.busy = false;
    state.mood = 'happy';
    renderLiquidChat();
    if (autoSpeak || state.liveVoiceMode) speakText24k(answer);
  }

  function startFlashQuiz() {
    var pool = [];
    try {
      var eb = global.RJCLOUD_EXAM_BANK;
      if (eb && Array.isArray(eb.SET_1) && eb.SET_1.length > 5) pool = eb.SET_1.slice();
    } catch (_) {}
    if (pool.length < 3) pool = FALLBACK_QUIZ.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    state.quizItems = pool.slice(0, 3);
    state.quizIdx = 0;
    state.quizScore = 0;
    state.quizPicked = null;
    state.open = true;
    state.tab = 'quiz';
    renderLiquidChat();
  }

  // ==========================================================================
  // 7. LIQUID GLASS CHAT PANEL RENDERER (ALL 6 CLINICAL TABS)
  // ==========================================================================
  function renderTabBody() {
    var isEn = state.lang === 'en';
    var snap = getLearnerSnapshot();

    if (state.tab === 'guide') {
      return '<div class="rjm-body">' +
        '<div class="rjm-card-box" style="border-color:rgba(2,132,199,0.34);">' +
          '<strong>🧭 ' + (isEn ? ('Your Current Milestone: Step ' + snap.currentStep + '/10') : ('ตำแหน่งปัจจุบันของท่าน: ขั้นที่ ' + snap.currentStep + '/10')) + '</strong>' +
          '<div style="font-size:11px;opacity:0.8;margin-top:2px;">' + (isEn ? ('Completed ' + snap.doneCount + '/20 modules') : ('เรียนจบแล้ว ' + snap.doneCount + '/20 บทเรียน')) + '</div>' +
        '</div>' +
        GUIDE_STEPS.map(function (st) {
          var isCur = st.n === snap.currentStep;
          return '<div class="rjm-card-box" style="' + (isCur ? 'border-color:#0284c7;box-shadow:0 0 0 1px rgba(2,132,199,0.3);' : '') + '">' +
            '<div style="font-weight:700;color:' + (isCur ? '#0284c7' : 'inherit') + ';">' + st.n + '. ' + esc(isEn ? st.en : st.th) + (isCur ? ' ✦' : '') + '</div>' +
            '<div style="font-size:11.5px;opacity:0.82;margin-top:2px;">' + esc(isEn ? st.descEN : st.descTH) + '</div>' +
          '</div>';
        }).join('') +
      '</div>';
    }

    if (state.tab === 'quiz') {
      if (!state.quizItems.length) {
        return '<div class="rjm-body" style="justify-content:center;align-items:center;text-align:center;">' +
          '<div class="rjm-card-box" style="width:100%;">' +
            '<div style="font-size:28px;">🎯</div>' +
            '<div style="font-weight:700;margin-top:6px;">' + (isEn ? '3-Question Clinical Flash Quiz' : 'ติวข้อสอบคลินิกด่วน 3 ข้อกับน้องน้ำ') + '</div>' +
            '<div style="font-size:11.5px;opacity:0.8;margin:4px 0 12px;">' + (isEn ? 'Test your readiness before Post-test with instant rationales!' : 'ทบทวนความรู้พร้อมเฉลยละเอียดทันที ตอบถูกน้องน้ำหมุนตัวดีใจให้ด้วยค่ะ!') + '</div>' +
            '<button id="rjmStartQuizBtn" type="button" class="rjm-water-chip is-active" style="padding:8px 18px;">▶ ' + (isEn ? 'Start 3-Q Quiz' : 'เริ่มติวด่วน 3 ข้อ') + '</button>' +
          '</div>' +
        '</div>';
      }
      if (state.quizIdx >= state.quizItems.length) {
        return '<div class="rjm-body" style="justify-content:center;align-items:center;text-align:center;">' +
          '<div class="rjm-card-box" style="width:100%;">' +
            '<div style="font-size:30px;">🏆</div>' +
            '<div style="font-weight:700;font-size:16px;margin-top:4px;">' + state.quizScore + ' / ' + state.quizItems.length + '</div>' +
            '<div style="font-size:12px;opacity:0.85;margin:6px 0 12px;">' + (isEn ? 'Great job! Ready for another round?' : 'เก่งมากเลยค่ะ! ลองสุ่มติวชุดใหม่อีก 3 ข้อไหมคะ?') + '</div>' +
            '<button id="rjmStartQuizBtn" type="button" class="rjm-water-chip is-active" style="padding:8px 18px;">↺ ' + (isEn ? 'New 3 Questions' : 'สุ่มติวใหม่อีก 3 ข้อ') + '</button>' +
          '</div>' +
        '</div>';
      }
      var q = state.quizItems[state.quizIdx];
      var opts = isEn ? q.optionsEN : q.optionsTH;
      var letters = isEn ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];
      return '<div class="rjm-body">' +
        '<div class="rjm-card-box">' +
          '<div style="font-size:10.5px;font-weight:700;color:#0284c7;">QUIZ ' + (state.quizIdx + 1) + ' / ' + state.quizItems.length + '</div>' +
          '<div style="font-weight:600;margin-top:4px;">' + esc(isEn ? q.qEN : q.qTH) + '</div>' +
        '</div>' +
        opts.map(function (op, oi) {
          var answered = state.quizPicked !== null;
          var isRight = oi === q.answer;
          var isSel = oi === state.quizPicked;
          var stStyle = answered
            ? (isRight ? 'background:rgba(16,185,129,0.20);border-color:#059669;' : (isSel ? 'background:rgba(225,29,72,0.16);border-color:#e11d48;' : ''))
            : '';
          return '<button type="button" data-rjm-qopt="' + oi + '" class="rjm-card-box" style="text-align:left;cursor:pointer;' + stStyle + '">' +
            '<strong>' + letters[oi] + '.</strong> ' + esc(op) +
          '</button>';
        }).join('') +
        (state.quizPicked !== null
          ? '<div class="rjm-card-box" style="border-color:#0284c7;">' +
              '<div>💡 ' + esc(isEn ? (q.explainEN || q.explainTH) : (q.explainTH || q.explainEN)) + '</div>' +
              '<button id="rjmNextQuizBtn" type="button" class="rjm-water-chip is-active" style="margin-top:8px;">' + (isEn ? 'Next →' : 'ข้อถัดไป →') + '</button>' +
            '</div>'
          : '') +
      '</div>';
    }

    if (state.tab === 'tools') {
      var hCm = Math.max(120, Math.min(220, Number(state.calcHeightCm) || 168));
      var ibw = Math.max(35, (state.calcSex === 'female' ? 45.5 : 50.0) + 0.91 * (hCm - 152.4));
      var tv6 = Math.round(ibw * 6), tv8 = Math.round(ibw * 8);
      var mapVal = Math.round((Number(state.calcSbp) + 2 * Number(state.calcDbp)) / 3);
      var uopVal = Number(state.calcUop) || 0;
      var diWarn = uopVal > 250;
      return '<div class="rjm-body">' +
        '<div class="rjm-card-box">' +
          '<div style="font-weight:700;color:#0284c7;margin-bottom:6px;">🩺 ICU Donor Management Goals (DMGs)</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
            '<span class="rjm-stat-pill">MAP: ' + mapVal + ' mmHg ' + (mapVal >= 65 ? '✓' : '⚠️') + '</span>' +
            '<span class="rjm-stat-pill">IBW: ' + ibw.toFixed(1) + ' kg</span>' +
            '<span class="rjm-stat-pill">TV 6–8: ' + tv6 + '–' + tv8 + ' mL</span>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;">' +
            '<label>เพศ:<select id="rjmCalcSex" class="rjm-input" style="min-height:32px;padding:4px 8px;width:100%;margin-top:2px;"><option value="male" ' + (state.calcSex === 'male' ? 'selected' : '') + '>ชาย (Male)</option><option value="female" ' + (state.calcSex === 'female' ? 'selected' : '') + '>หญิง (Female)</option></select></label>' +
            '<label>ส่วนสูง (cm):<input id="rjmCalcH" type="number" value="' + hCm + '" class="rjm-input" style="min-height:32px;padding:4px 8px;width:100%;margin-top:2px;" /></label>' +
            '<label>SBP / DBP:<div style="display:flex;gap:4px;margin-top:2px;"><input id="rjmCalcSbp" type="number" value="' + state.calcSbp + '" class="rjm-input" style="min-height:32px;padding:4px 6px;" /><input id="rjmCalcDbp" type="number" value="' + state.calcDbp + '" class="rjm-input" style="min-height:32px;padding:4px 6px;" /></div></label>' +
            '<label>UOP (mL/hr):<input id="rjmCalcUop" type="number" value="' + uopVal + '" class="rjm-input" style="min-height:32px;padding:4px 8px;width:100%;margin-top:2px;" /></label>' +
          '</div>' +
          (diWarn ? '<div style="margin-top:8px;padding:7px 10px;border-radius:12px;background:rgba(225,29,72,0.12);color:#be123c;font-weight:600;font-size:11.5px;">⚠️ UOP &gt; 250 mL/hr: เฝ้าระวัง Central DI ตรวจ Serum Na⁺ &amp; พิจารณา DDAVP / Vasopressin ค่ะ</div>' : '') +
        '</div>' +
      '</div>';
    }

    if (state.tab === 'cit') {
      var curOrg = CIT_ORGANS[state.citOrgan] || CIT_ORGANS.heart;
      var elapsedTxt = isEn ? 'Enter aortic cross-clamp time' : 'ระบุเวลาหนีบหลอดเลือดแดงใหญ่ (Cross-Clamp)';
      if (state.citClampTime) {
        var p = state.citClampTime.split(':');
        if (p.length === 2) {
          var now = new Date();
          var clamp = new Date(now.getFullYear(), now.getMonth(), now.getDate(), parseInt(p[0], 10) || 0, parseInt(p[1], 10) || 0, 0);
          var diffMs = now.getTime() - clamp.getTime();
          if (diffMs < 0) diffMs += 24 * 3600 * 1000;
          var elMin = Math.floor(diffMs / 60000);
          var remMin = curOrg.maxH * 60 - elMin;
          elapsedTxt = (isEn ? 'Elapsed: ' : 'ผ่านไปแล้ว: ') + Math.floor(elMin / 60) + 'h ' + (elMin % 60) + 'm | ' +
            (remMin > 0 ? ((isEn ? 'Remaining: ' : 'เหลือเวลาทอง: ') + Math.floor(remMin / 60) + 'h ' + (remMin % 60) + 'm') : '⚠️ EXCEEDED MAX CIT');
        }
      }
      return '<div class="rjm-body">' +
        '<div class="rjm-card-box space-y-2">' +
          '<div style="font-weight:700;color:#0284c7;">⏱️ Cold Ischemia Time (CIT) • 2–4 °C</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:4px;margin:6px 0;">' +
            Object.keys(CIT_ORGANS).map(function (k) {
              return '<button type="button" data-rjm-cit="' + k + '" class="rjm-water-chip ' + (state.citOrgan === k ? 'is-active' : '') + '">' + esc(isEn ? CIT_ORGANS[k].en : CIT_ORGANS[k].th) + '</button>';
            }).join('') +
          '</div>' +
          '<div style="font-size:12px;"><strong>' + esc(isEn ? curOrg.en : curOrg.th) + ':</strong> ' + (curOrg.maxH >= 48 ? '7–14 วัน' : (curOrg.minH + '–' + curOrg.maxH + ' ชม.')) + ' (' + curOrg.temp + ')</div>' +
          '<label style="display:block;font-size:11px;margin-top:6px;">Cross-Clamp Time: <input id="rjmCitTime" type="time" value="' + esc(state.citClampTime) + '" class="rjm-input" style="min-height:34px;margin-top:3px;width:100%;" /></label>' +
          '<div id="rjmCitReadout" class="rjm-stat-pill" style="margin-top:8px;display:inline-flex;">' + esc(elapsedTxt) + '</div>' +
        '</div>' +
      '</div>';
    }

    if (state.tab === 'sbar') {
      var sf = state.sbarForm;
      var sbarOut = 'S (Situation): ' + sf.ageSex + ' — ' + sf.dx + '\nB (Background): Zero-PII Clinical Handover\nA (Assessment): ' + sf.vitals + '\nR (Recommendation): ' + sf.request;
      return '<div class="rjm-body">' +
        '<div class="rjm-card-box">' +
          '<div style="font-weight:700;color:#0284c7;margin-bottom:6px;">📞 Zero-PII SBAR Handover</div>' +
          '<input id="rjmSb1" class="rjm-input" style="min-height:34px;width:100%;margin-bottom:5px;font-size:12px;" value="' + esc(sf.ageSex) + '" placeholder="อายุ/เพศ (ห้ามใส่ชื่อ-HN)" />' +
          '<input id="rjmSb2" class="rjm-input" style="min-height:34px;width:100%;margin-bottom:5px;font-size:12px;" value="' + esc(sf.dx) + '" placeholder="การวินิจฉัย / GCS" />' +
          '<input id="rjmSb3" class="rjm-input" style="min-height:34px;width:100%;margin-bottom:5px;font-size:12px;" value="' + esc(sf.vitals) + '" placeholder="Vitals / Labs" />' +
          '<input id="rjmSb4" class="rjm-input" style="min-height:34px;width:100%;margin-bottom:6px;font-size:12px;" value="' + esc(sf.request) + '" placeholder="ข้อเสนอ/การประสานงาน" />' +
          '<button id="rjmCopySbarBtn" type="button" class="rjm-water-chip is-active" style="width:100%;">📋 ' + (isEn ? 'Copy Zero-PII SBAR' : 'คัดลอกข้อความ SBAR (Zero-PII)') + '</button>' +
          '<pre style="margin:6px 0 0;font-size:10.5px;white-space:pre-wrap;opacity:0.82;">' + esc(sbarOut) + '</pre>' +
        '</div>' +
      '</div>';
    }

    // Default: Ask AI Tab ('mentor')
    if (state.messages.length === 0) {
      state.messages.push({
        role: 'ai',
        text: isEn
          ? 'Hello! I am Nong Nam 3D — your living clinical Co-Pilot at Rajavithi Hospital COE. Tap 💦 to spray water, 🌀 to spin, or ask me any clinical question!'
          : 'สวัสดีค่ะ น้องน้ำ 3D ยินดีดูแลค่ะ! ลองแตะ 💦 พ่นน้ำเล่น, 🌀 หมุนตัว 3 มิติ, ดับเบิลคลิกที่ตัวน้องน้ำ หรือพิมพ์/กด 🎙️ คุยสดถามความรู้คลินิกได้เลยนะคะ'
      });
    }

    var quickChips = isEn
      ? ['Summarize SPIKES & Decoupling', 'ICU DMG targets (MAP & DI)', 'Cold Chain 2–4°C rules']
      : ['สรุปหลัก SPIKES & Decoupling', 'เป้าหมาย ICU DMGs (MAP & เบาจืด)', 'กฎ Cold Chain 2–4°C & CIT'];

    return '<div id="rjmMsgList" class="rjm-body">' +
      state.messages.map(function (m, idx) {
        var pillsHtml = (m.pills && m.pills.length)
          ? '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;">' + m.pills.map(function (p) { return '<span class="rjm-stat-pill">' + esc(p) + '</span>'; }).join('') + '</div>'
          : '';
        var modHtml = m.moduleId
          ? '<div style="margin-top:6px;"><button type="button" data-rjm-go-mod="' + m.moduleId + '" class="rjm-water-chip">📖 ' + (isEn ? ('Open Module ' + m.moduleId + ' →') : ('เปิดบทที่ ' + m.moduleId + ' →')) + '</button></div>'
          : '';
        var speakBtn = m.role === 'ai'
          ? '<div style="margin-top:6px;"><button type="button" data-rjm-speak-idx="' + idx + '" class="rjm-water-chip" style="min-height:24px;font-size:10px;">🔊 ' + (isEn ? 'Listen 24kHz' : 'ฟังเสียง 24kHz') + '</button></div>'
          : '';
        return '<div class="rjm-bubble ' + (m.role === 'user' ? 'is-user' : 'is-ai') + '">' +
          '<div>' + esc(m.text) + '</div>' + pillsHtml + modHtml + speakBtn +
        '</div>';
      }).join('') +
      (state.busy ? '<div class="rjm-bubble is-ai" style="color:#0284c7;">💧 ' + (isEn ? 'Nong Nam is thinking...' : 'น้องน้ำกำลังเรียบเรียงคำตอบคลินิก...') + '</div>' : '') +
      '<div style="display:flex;flex-wrap:wrap;gap:4px;padding-top:2px;">' +
        quickChips.map(function (q) { return '<button type="button" data-rjm-quick="' + esc(q) + '" class="rjm-water-chip" style="font-size:10.5px;">✦ ' + esc(q) + '</button>'; }).join('') +
      '</div>' +
    '</div>' +
    '<form id="rjmAskForm" class="rjm-input-bar">' +
      '<input id="rjmAskInput" type="text" class="rjm-input" value="' + esc(state.inputDraft) + '" placeholder="' + (state.listening ? (isEn ? 'Listening...' : 'กำลังรับฟังเสียง...') : (isEn ? 'Ask Nong Nam AI (Zero-PII)...' : 'พิมพ์ถามน้องน้ำ AI (ห้ามใส่ข้อมูลระบุตัวตนผู้ป่วย)...')) + '" autocomplete="off" />' +
      '<button type="submit" class="rjm-send-btn" ' + (state.busy ? 'disabled' : '') + '>➤</button>' +
    '</form>';
  }

  function renderLiquidChat() {
    var host = document.getElementById('rjmLiquidChat');
    if (!host) return;
    if (!state.open) { host.classList.add('is-hidden'); return; }
    host.classList.remove('is-hidden');
    var isEn = state.lang === 'en';

    var topPillsHtml =
      '<div class="rjm-float-row" style="justify-content:space-between;flex-wrap:nowrap;">' +
        '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
          '<button id="rjmEnterLiveBtn" type="button" class="rjm-water-chip is-live-pill ' + (state.liveVoiceMode ? 'is-active' : '') + '">🎙️ ' + (state.liveVoiceMode ? (isEn ? 'Live ON' : 'คุยสดอยู่') : (isEn ? 'Live' : 'คุยสด')) + '</button>' +
          '<button type="button" data-rjm-tab="guide" class="rjm-water-chip ' + (state.tab === 'guide' ? 'is-active' : '') + '">🧭 ' + (isEn ? '10 Steps' : 'นำทาง') + '</button>' +
          '<button type="button" data-rjm-tab="mentor" class="rjm-water-chip ' + (state.tab === 'mentor' ? 'is-active' : '') + '">💧 ' + (isEn ? 'Ask AI' : 'ถาม AI') + '</button>' +
          '<button type="button" data-rjm-tab="quiz" class="rjm-water-chip ' + (state.tab === 'quiz' ? 'is-active' : '') + '">🎯 ' + (isEn ? 'Quiz' : 'ติว') + '</button>' +
          '<button type="button" data-rjm-tab="tools" class="rjm-water-chip ' + (state.tab === 'tools' ? 'is-active' : '') + '">🩺 ICU</button>' +
          '<button type="button" data-rjm-tab="cit" class="rjm-water-chip ' + (state.tab === 'cit' ? 'is-active' : '') + '">⏱️ CIT</button>' +
          '<button type="button" data-rjm-tab="sbar" class="rjm-water-chip ' + (state.tab === 'sbar' ? 'is-active' : '') + '">📞 SBAR</button>' +
        '</div>' +
        '<div style="display:flex;gap:4px;flex-shrink:0;">' +
          '<button id="rjmPlaySprayBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;" title="' + (isEn ? 'Playful Water Spray!' : 'พ่นน้ำเล่น!') + '">💦</button>' +
          '<button id="rjmPlaySpinBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;" title="' + (isEn ? '3D Spin!' : 'หมุนตัว 3 มิติ!') + '">🌀</button>' +
          '<button id="rjmRoamToggleBtn" type="button" class="rjm-water-chip ' + (state.roamEnabled ? 'is-active' : '') + '" style="min-height:28px;padding:0 8px;font-size:10px;" title="' + (isEn ? 'Toggle Free-Roaming' : 'เปิด/ปิดโหมดวิ่งเล่นอิสระ') + '">' + (state.roamEnabled ? (isEn ? '🐾 Free' : '🐾 อิสระ') : (isEn ? '📌 Stay' : '📌 นิ่ง')) + '</button>' +
          '<button id="rjmCloseBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;" aria-label="ปิด">✕</button>' +
        '</div>' +
      '</div>';

    host.innerHTML = topPillsHtml + renderTabBody();
    applySlimeAndFloatingPositions();

    host.querySelector('#rjmCloseBtn').addEventListener('click', close);
    host.querySelector('#rjmEnterLiveBtn').addEventListener('click', startLiveVoice);
    host.querySelector('#rjmPlaySprayBtn').addEventListener('click', function () { triggerWaterSpray(); });
    host.querySelector('#rjmPlaySpinBtn').addEventListener('click', function () { trigger3DSpin(Math.random() < 0.5 ? 'somersault' : 'pirouette'); });
    host.querySelector('#rjmRoamToggleBtn').addEventListener('click', function () { setRoam(!state.roamEnabled, true); });

    host.querySelectorAll('[data-rjm-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-rjm-tab');
        renderLiquidChat();
      });
    });

    var askForm = host.querySelector('#rjmAskForm');
    var askInp = host.querySelector('#rjmAskInput');
    if (askInp) askInp.addEventListener('input', function () { state.inputDraft = askInp.value; });
    if (askForm) askForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = askInp ? askInp.value.trim() : '';
      if (v) ask(v, false);
    });

    host.querySelectorAll('[data-rjm-quick]').forEach(function (b) {
      b.addEventListener('click', function () { ask(b.getAttribute('data-rjm-quick'), false); });
    });
    host.querySelectorAll('[data-rjm-speak-idx]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-rjm-speak-idx'), 10);
        if (state.messages[idx]) speakText24k(state.messages[idx].text);
      });
    });
    host.querySelectorAll('[data-rjm-go-mod]').forEach(function (b) {
      b.addEventListener('click', function () {
        var mid = parseInt(b.getAttribute('data-rjm-go-mod'), 10) || 1;
        global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: 'lesson', lessonId: mid } }));
        close();
      });
    });

    var startQ = host.querySelector('#rjmStartQuizBtn');
    if (startQ) startQ.addEventListener('click', startFlashQuiz);
    host.querySelectorAll('[data-rjm-qopt]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (state.quizPicked !== null) return;
        var oi = parseInt(b.getAttribute('data-rjm-qopt'), 10);
        state.quizPicked = oi;
        var q = state.quizItems[state.quizIdx];
        if (q && oi === q.answer) { state.quizScore += 1; trigger3DSpin('pirouette'); }
        renderLiquidChat();
      });
    });
    var nextQ = host.querySelector('#rjmNextQuizBtn');
    if (nextQ) nextQ.addEventListener('click', function () { state.quizIdx += 1; state.quizPicked = null; renderLiquidChat(); });

    var bindCalc = function (id, key, isNum) {
      var el = host.querySelector(id);
      if (el) el.addEventListener('change', function () { state[key] = isNum ? Number(el.value) : el.value; renderLiquidChat(); });
    };
    bindCalc('#rjmCalcSex', 'calcSex', false);
    bindCalc('#rjmCalcH', 'calcHeightCm', true);
    bindCalc('#rjmCalcSbp', 'calcSbp', true);
    bindCalc('#rjmCalcDbp', 'calcDbp', true);
    bindCalc('#rjmCalcUop', 'calcUop', true);

    host.querySelectorAll('[data-rjm-cit]').forEach(function (b) {
      b.addEventListener('click', function () { state.citOrgan = b.getAttribute('data-rjm-cit'); renderLiquidChat(); });
    });
    var citInp = host.querySelector('#rjmCitTime');
    if (citInp) citInp.addEventListener('input', function () { state.citClampTime = citInp.value; renderLiquidChat(); });

    var bindSb = function (id, k) {
      var el = host.querySelector(id);
      if (el) el.addEventListener('input', function () { state.sbarForm[k] = el.value; });
    };
    bindSb('#rjmSb1', 'ageSex'); bindSb('#rjmSb2', 'dx'); bindSb('#rjmSb3', 'vitals'); bindSb('#rjmSb4', 'request');
    var copySb = host.querySelector('#rjmCopySbarBtn');
    if (copySb) copySb.addEventListener('click', function () {
      var sf = state.sbarForm;
      var txt = 'S: ' + sf.ageSex + ' — ' + sf.dx + '\nB: Zero-PII Handover\nA: ' + sf.vitals + '\nR: ' + sf.request;
      if (copyTextSafe(txt)) showMiniToast(isEn ? '✓ Copied Zero-PII SBAR!' : '✓ คัดลอก SBAR (Zero-PII) เรียบร้อยค่ะ');
    });

    var list = host.querySelector('#rjmMsgList');
    if (list) list.scrollTop = list.scrollHeight;
  }

  function open(tab) {
    if (tab) state.tab = tab;
    state.open = true;
    state.roamMode = 'idle';
    state.vx = 0; state.vy = 0;
    playWaterBloop(1.08);
    renderLiquidChat();
  }

  function close() {
    state.open = false;
    stopLiveVoice();
    renderLiquidChat();
  }

  function toggle() {
    if (state.open) close();
    else open();
  }

  function setLang(l) {
    state.lang = l === 'en' ? 'en' : 'th';
    if (state.open) renderLiquidChat();
  }

  // ==========================================================================
  // 8. DOM SETUP, POINTER DRAG/FLING & 60 FPS PHYSICS LOOP
  // ==========================================================================
  function ensureDom() {
    suppressLegacyMentorWidgets();

    if (!document.getElementById('rjmFxStage')) {
      var fxCv = document.createElement('canvas');
      fxCv.id = 'rjmFxStage';
      fxCv.setAttribute('aria-hidden', 'true');
      document.body.appendChild(fxCv);
    }

    if (!document.getElementById('rjmFab')) {
      var fab = document.createElement('button');
      fab.id = 'rjmFab';
      fab.type = 'button';
      fab.className = 'no-print';
      fab.setAttribute('aria-label', 'ผู้ช่วย AI น้องน้ำ 3D');
      fab.setAttribute('title', 'แตะคุยกับน้องน้ำ • ลากโยนเล่น • ดับเบิลคลิกพ่นน้ำ/ตีลังกา 3 มิติ');
      var cv = document.createElement('canvas');
      fab.appendChild(cv);
      document.body.appendChild(fab);

      fab.addEventListener('pointerenter', function () { state.hovering = true; });
      fab.addEventListener('pointerleave', function () { state.hovering = false; });

      fab.addEventListener('pointerdown', function (ev) {
        state.dragging = true;
        state.dragMoved = 0;
        state.roamMode = 'idle';
        state.vx = 0; state.vy = 0;
        state.dragSamples = [{ x: state.posX, y: state.posY, t: performance.now() }];
        state.dragStartX = ev.clientX;
        state.dragStartY = ev.clientY;
        state.dragOffsetX = ev.clientX - state.posX;
        state.dragOffsetY = ev.clientY - state.posY;
        state.mood = 'curious';
        try { fab.setPointerCapture(ev.pointerId); } catch (_) {}
      });

      function onRelease() {
        if (!state.dragging) return;
        state.dragging = false;
        var wasMoved = state.dragMoved > 10;
        enforceSlimeInBounds(true);

        if (wasMoved) {
          var samples = state.dragSamples || [];
          var flingVx = 0, flingVy = 0;
          if (samples.length >= 2) {
            var first = samples[0], last = samples[samples.length - 1];
            var dSec = Math.max(0.016, (last.t - first.t) * 0.001);
            flingVx = (last.x - first.x) / dSec;
            flingVy = (last.y - first.y) / dSec;
          }
          var flingSpeed = Math.hypot(flingVx, flingVy);
          if (flingSpeed > 260 && !state.open) {
            state.vx = Math.max(-920, Math.min(920, flingVx * 0.78));
            state.vy = Math.max(-920, Math.min(920, flingVy * 0.78));
            state.roamMode = 'fling';
            state.roamWaitUntil = performance.now() + 2600;
            state.spinYawVel = (state.vx >= 0 ? 1 : -1) * Math.min(18, flingSpeed * 0.02);
            impulseWaterSurface(8.8, 10, false);
            playWaterBloop(1.22);
          } else {
            saveSlimePosition();
            impulseWaterSurface(8.0, 9, false);
            emitFloorRipple(0.85);
            playWaterBloop(1.12);
          }
          return;
        }

        var now = Date.now();
        if (now - state.lastTapTs < 330) {
          state.lastTapTs = 0;
          var trick = state.trickCycle % 3;
          state.trickCycle += 1;
          if (trick === 0) triggerWaterSpray();
          else if (trick === 1) trigger3DSpin('somersault');
          else triggerLiquidMitosis();
          return;
        }
        state.lastTapTs = now;
        toggle();
      }

      fab.addEventListener('pointerup', onRelease);
      fab.addEventListener('pointercancel', onRelease);
    }

    if (!document.getElementById('rjmLiquidChat')) {
      var panel = document.createElement('div');
      panel.id = 'rjmLiquidChat';
      panel.className = 'no-print is-hidden';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-label', 'ผู้ช่วย AI น้องน้ำ');
      document.body.appendChild(panel);
    }

    if (!document.getElementById('rjmMiniToast')) {
      var toast = document.createElement('div');
      toast.id = 'rjmMiniToast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    global.addEventListener('pointermove', function (ev) {
      if (state.dragging) {
        var vp = getSafeViewport();
        var cx = Math.max(vp.offX, Math.min(vp.offX + vp.vw, ev.clientX));
        var cy = Math.max(vp.offY, Math.min(vp.offY + vp.vh, ev.clientY));
        var nextPos = clampSlimePos(cx - state.dragOffsetX, cy - state.dragOffsetY);
        state.moveVelX = (nextPos.x - state.posX) * 0.9;
        state.moveVelY = (nextPos.y - state.posY) * 0.9;
        state.posX = nextPos.x;
        state.posY = nextPos.y;
        state.dragMoved = Math.hypot(cx - state.dragStartX, cy - state.dragStartY);
        state.dragSamples.push({ x: nextPos.x, y: nextPos.y, t: performance.now() });
        if (state.dragSamples.length > 6) state.dragSamples.shift();
        if (Math.abs(state.moveVelX) > 0.6) state.targetYaw3d = Math.max(-0.75, Math.min(0.75, state.moveVelX * 0.04));
        applySlimeAndFloatingPositions();
        return;
      }
      var sx = state.posX + HOST_SIZE * 0.5;
      var sy = state.posY + HOST_SIZE * 0.5;
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      state.targetLookX = Math.max(-1, Math.min(1, dx / 220));
      state.targetLookY = Math.max(-1, Math.min(1, dy / 220));
    }, { passive: true });

    global.addEventListener('resize', function () { enforceSlimeInBounds(false); }, { passive: true });
    global.addEventListener('rjcloud:lang-change', function (ev) {
      if (ev && ev.detail && ev.detail.lang) setLang(ev.detail.lang);
    });
  }

  function startPhysicsLoop() {
    var prevTs = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      var dt = Math.min(0.04, Math.max(0.001, (now - prevTs) * 0.001));
      prevTs = now;
      var sec = now * 0.001;
      var vp = getSafeViewport();

      // Update real-time Audio FFT bands while speaking
      if (state.speaking && fftAnalyser && fftData) {
        try {
          fftAnalyser.getByteFrequencyData(fftData);
          var lo = 0, mid = 0, hi = 0;
          for (var f = 0; f < fftData.length; f++) {
            var v = fftData[f] / 255;
            if (f < 8) lo += v; else if (f < 22) mid += v; else hi += v;
          }
          state.fftLow += (Math.min(1, lo / 8) - state.fftLow) * 0.3;
          state.fftMid += (Math.min(1, mid / 14) - state.fftMid) * 0.3;
          state.fftHigh += (Math.min(1, hi / 20) - state.fftHigh) * 0.3;
          state.fftEnergy = (state.fftLow + state.fftMid) * 0.5;
        } catch (_) {}
      } else if (state.speaking) {
        state.fftLow = 0.25 + 0.25 * Math.abs(Math.sin(sec * 8.0));
        state.fftMid = 0.30 + 0.30 * Math.abs(Math.sin(sec * 12.5));
        state.fftHigh = 0.15;
        state.fftEnergy = 0.35;
      } else {
        state.fftLow *= 0.88; state.fftMid *= 0.88; state.fftHigh *= 0.88; state.fftEnergy *= 0.88;
      }

      if (now < state.sprayUntil) {
        state.sprayEmitAccum += dt;
        if (state.sprayEmitAccum >= 0.042) { state.sprayEmitAccum = 0; emitWaterJetDrops(3); }
      }

      // Autonomous 3D Roaming & Fling-Bounce Physics
      var roamPolicy = getRoamPolicy();
      var posChanged = false;
      var minX = vp.offX + 10, minY = vp.offY + 12;
      var maxX = Math.max(minX, vp.offX + vp.vw - HOST_SIZE - 10);
      var maxY = Math.max(minY, vp.offY + vp.vh - HOST_SIZE - 12);

      if (state.roamMode === 'fling' && !state.dragging && !state.open) {
        state.posX += state.vx * dt;
        state.posY += state.vy * dt;
        state.vx *= Math.pow(0.24, dt);
        state.vy *= Math.pow(0.24, dt);
        posChanged = true;
        var bounced = false;
        if (state.posX <= minX) { state.posX = minX; state.vx = Math.abs(state.vx) * 0.72; bounced = true; }
        else if (state.posX >= maxX) { state.posX = maxX; state.vx = -Math.abs(state.vx) * 0.72; bounced = true; }
        if (state.posY <= minY) { state.posY = minY; state.vy = Math.abs(state.vy) * 0.72; bounced = true; }
        else if (state.posY >= maxY) { state.posY = maxY; state.vy = -Math.abs(state.vy) * 0.72; bounced = true; }
        if (bounced) {
          impulseWaterSurface(9.0, 10, false);
          spawnScreenSplash(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.5, 5);
          state.spinYawVel = (state.vx >= 0 ? 1 : -1) * 14.0;
          playWaterBloop(1.16);
        }
        if (Math.hypot(state.vx, state.vy) < 18) {
          state.vx = 0; state.vy = 0; state.roamMode = 'idle'; saveSlimePosition();
        }
      } else if (roamPolicy !== 'paused') {
        if (state.roamMode === 'idle') {
          if (now >= state.roamWaitUntil && !state.hovering && !state.mitosisActive && now >= state.sprayUntil) {
            var rollAct = Math.random();
            if (rollAct < 0.18) {
              triggerWaterSpray();
              state.roamWaitUntil = now + 4800 + Math.random() * 4500;
            } else if (rollAct < 0.34) {
              trigger3DSpin(Math.random() < 0.5 ? 'somersault' : 'pirouette');
              state.roamWaitUntil = now + 4200 + Math.random() * 4000;
            } else {
              if (roamPolicy === 'edge') {
                state.roamTargetX = minX + Math.random() * Math.max(40, (maxX - minX) * 0.28);
                state.roamTargetY = maxY - Math.random() * Math.min(70, Math.max(10, (maxY - minY) * 0.14));
              } else {
                var goEdge = Math.random() < 0.55;
                state.roamTargetX = minX + Math.random() * Math.max(20, maxX - minX);
                state.roamTargetY = goEdge
                  ? (maxY - Math.random() * Math.min(130, Math.max(20, (maxY - minY) * 0.28)))
                  : (minY + 64 + Math.random() * Math.max(20, maxY - minY - 84));
              }
              state.roamMode = Math.random() < 0.58 ? 'hop' : 'glide';
              state.mood = 'happy';
            }
          }
        } else if (state.roamMode === 'hop' || state.roamMode === 'glide') {
          var dxT = state.roamTargetX - state.posX, dyT = state.roamTargetY - state.posY;
          var distT = Math.hypot(dxT, dyT);
          if (distT < 14) {
            state.roamMode = 'idle'; state.vx = 0; state.vy = 0;
            state.roamWaitUntil = now + 3800 + Math.random() * 5200;
            if (Math.random() < 0.35) triggerWaterSpray(state.facingDir);
          } else {
            var spd = state.roamMode === 'hop' ? 105 : 138;
            var ux = dxT / distT, uy = dyT / distT;
            state.vx = ux * spd; state.vy = uy * spd;
            state.posX = Math.max(minX, Math.min(maxX, state.posX + state.vx * dt));
            state.posY = Math.max(minY, Math.min(maxY, state.posY + state.vy * dt));
            state.facingDir = state.vx >= 0 ? 1 : -1;
            state.targetYaw3d = state.facingDir * 0.58;
            state.targetPitch3d = Math.max(-0.30, Math.min(0.30, -uy * 0.35));
            posChanged = true;
            if (state.roamMode === 'hop' && state.hopY <= 0.01 && state.hopVel <= 0) {
              state.hopVel = 4.5; state.squishVel = -5.6;
              spawnWorldRipple(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.80, 30);
            } else if (state.roamMode === 'glide' && Math.random() < dt * 8.0 && worldJets.length < 100) {
              worldJets.push({
                x: state.posX + HOST_SIZE * 0.5 - ux * 16, y: state.posY + HOST_SIZE * 0.56 - uy * 12,
                vx: -state.vx * 0.25 + (Math.random() - 0.5) * 30, vy: -20 - Math.random() * 25,
                r: 1.8 + Math.random() * 2.0, life: 0.62, sparkle: Math.random() < 0.35
              });
            }
          }
        }
      } else if (state.roamMode !== 'idle') {
        state.roamMode = 'idle'; state.vx = 0; state.vy = 0;
      }

      if (posChanged) {
        var fabEl = document.getElementById('rjmFab');
        if (fabEl) { fabEl.style.left = Math.round(state.posX) + 'px'; fabEl.style.top = Math.round(state.posY) + 'px'; }
      }

      // Soft-body spring integration
      for (var i = 0; i < NODE_COUNT; i++) {
        nodes[i].rVel += (-nodes[i].rOff * 125 - nodes[i].rVel * 7.5) * dt;
        nodes[i].rOff += nodes[i].rVel * dt;
      }
      state.squishVel += (-state.squish * 135 - state.squishVel * 8.2) * dt;
      state.squish += state.squishVel * dt;
      if (state.hopY > 0 || state.hopVel !== 0) {
        state.hopVel -= 22 * dt;
        state.hopY += state.hopVel * dt;
        if (state.hopY <= 0) { state.hopY = 0; state.hopVel = 0; state.squishVel = 6.2; emitFloorRipple(0.6); }
      }
      if (state.mitosisActive) {
        state.mitosisPhase += dt * 1.1;
        state.mitosisProgress = Math.sin(Math.min(1, state.mitosisPhase) * Math.PI);
        if (state.mitosisPhase >= 1) { state.mitosisActive = false; state.mitosisProgress = 0; state.mood = 'happy'; }
      }

      state.lookX += (state.targetLookX - state.lookX) * 0.10;
      state.lookY += (state.targetLookY - state.lookY) * 0.10;

      if (state.roamMode === 'idle' && !state.dragging && now >= state.sprayUntil) {
        state.targetYaw3d = state.lookX * 0.62;
        state.targetPitch3d = -state.lookY * 0.38;
      }
      if (Math.abs(state.spinYawVel) > 0.08) {
        state.yaw3d += state.spinYawVel * dt;
        state.spinYawVel *= Math.pow(0.14, dt);
      } else {
        state.spinYawVel = 0;
        var normYaw = Math.atan2(Math.sin(state.yaw3d), Math.cos(state.yaw3d));
        state.yaw3d = normYaw + (state.targetYaw3d - normYaw) * Math.min(1, dt * 6.5);
      }
      if (Math.abs(state.flipPitchVel) > 0.08) {
        state.pitch3d += state.flipPitchVel * dt;
        state.flipPitchVel *= Math.pow(0.14, dt);
      } else {
        state.flipPitchVel = 0;
        var normPitch = Math.atan2(Math.sin(state.pitch3d), Math.cos(state.pitch3d));
        state.pitch3d = normPitch + (state.targetPitch3d - normPitch) * Math.min(1, dt * 6.5);
      }
      var targetRoll = Math.max(-0.26, Math.min(0.26, (state.dragging ? state.moveVelX * 0.015 : state.vx * 0.0014)));
      state.roll3d += (targetRoll - state.roll3d) * Math.min(1, dt * 8.0);

      state.blinkTimer += dt;
      if (state.blinkTimer > 3.8) state.blinking = true;
      if (state.blinkTimer > 3.95) { state.blinking = false; state.blinkTimer = 0; }

      renderWaterSlime(sec, dt);
      renderFullscreenFx(sec, dt);
    }
    requestAnimationFrame(tick);
  }

  function boot() {
    try {
      state.lang = detectLang();
      state.guideStepView = getLearnerSnapshot().currentStep;
      loadRoamPref();
      state.roamWaitUntil = performance.now() + 2600;
      injectStyles();
      loadInitialPosition();
      ensureDom();
      startLegacyWidgetGuard();
      enforceSlimeInBounds(false);
      startPhysicsLoop();
      // Remove any late-mounted legacy pill once Nong Nam 3D is live
      setTimeout(suppressLegacyMentorWidgets, 400);
      setTimeout(suppressLegacyMentorWidgets, 1400);
      setTimeout(suppressLegacyMentorWidgets, 3000);
    } catch (err) {
      console.warn('[Nong Nam 3D] boot warning:', err);
    }
  }

  var API = {
    version: VERSION,
    open: open,
    close: close,
    toggle: toggle,
    ask: ask,
    setLang: setLang,
    startLiveVoice: startLiveVoice,
    startFlashQuiz: startFlashQuiz,
    sprayWater: triggerWaterSpray,
    spin3D: trigger3DSpin,
    setRoam: setRoam,
    toggleRoam: function () { setRoam(!state.roamEnabled, true); }
  };
  global.RJCLOUD_MENTOR_MASTER = API;
  global.RJMentorMaster = API;
  global.ClinicalMentorMaster = API;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
