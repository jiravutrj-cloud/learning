/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — AI Master Ultra 7.0 (Frameless Living Water Slime)
 * File   : clinical-mentor-master.js (Production Module 1/7 • v2027.272)
 * Export : window.RJCLOUD_MENTOR_MASTER (aliases: RJMentorMaster, ClinicalMentorMaster)
 *
 * Production Upgrades (v2027.272):
 *   1. Pure Crystal Water Slime (Frameless Mascot):
 *      - Removed rainbow caustic ribbon & mouth oval; pure aqua-crystal caustics
 *        with iconic expressive eyes, internal bubbles, Great Sage mandala,
 *        puddle sleep melt, petting hearts & double-tap 5-orb Liquid Mitosis.
 *   2. Free 2D Screen Dragging (Mouse & Touch) + Position Memory:
 *      - Drag the slime anywhere on screen so it never blocks controls; stretches
 *        with fluid velocity inertia and persists coordinates in localStorage.
 *   3. Frameless Liquid-Bubble Chat & Ultra 7.0 Co-Pilot:
 *      - Zero heavy modal box or screen-blocking backdrop! Floating translucent
 *        water-droplet bubbles & crisp high-contrast text anchored dynamically
 *        beside the slime (auto-flips left/right & top/bottom within viewport).
 *      - Complete 4-Mode Ultra 7.0 Suite: Mentor (24kHz TTS + Mic), ER/ICU DMGs,
 *        Live CIT Countdown, and Zero-PII SBAR Composer.
 * ============================================================================
 */
(function (global) {
  'use strict';

  if (global.__RJ_AI_MASTER_SLIME_V272) return;
  global.__RJ_AI_MASTER_SLIME_V272 = true;

  var VERSION = '2027.272-frameless-water-slime-ultra';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var POS_STORAGE_KEY = 'rjcloud_slime_pos_v1';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var HOST_SIZE = 124; // Compact frameless floating water slime canvas size (CSS px)
  var NODE_COUNT = 24;

  var CIT_ORGANS = [
    { id: 'heart',     icon: '❤️', th: 'หัวใจ / ปอด', en: 'Heart / Lungs',   minH: 4,  maxH: 6 },
    { id: 'intestine', icon: '🩹', th: 'ลำไส้เล็ก',   en: 'Small Intestine', minH: 6,  maxH: 8 },
    { id: 'liver',     icon: '🫀', th: 'ตับ',         en: 'Liver',           minH: 8,  maxH: 12 },
    { id: 'pancreas',  icon: '🧬', th: 'ตับอ่อน',     en: 'Pancreas',        minH: 12, maxH: 18 },
    { id: 'kidneys',   icon: '🫘', th: 'ไต 2 ข้าง',   en: 'Kidneys',         minH: 24, maxH: 36 }
  ];

  var BD_PREREQS = [
    { id: 'cause', th: 'ทราบสาเหตุสมองเสียหายถาวร (CT/MRI ยืนยัน)', en: 'Known irreversible brain injury (CT/MRI)' },
    { id: 'temp',  th: 'อุณหภูมิกาย ≥ 35–36°C (ไม่มี Hypothermia)', en: 'Core temperature ≥ 35–36°C' },
    { id: 'bp',    th: 'ความดัน SBP ≥ 90–100 mmHg / MAP ≥ 65',      en: 'SBP ≥ 90–100 / MAP ≥ 65 mmHg' },
    { id: 'drugs', th: 'ปลอดยากดประสาทและยาหย่อนกล้ามเนื้อ',        en: 'Cleared of sedatives & paralytics' },
    { id: 'apnea', th: 'Apnea Test: PaCO₂ ≥ 60 (2 ครั้งห่าง ≥ 6 ชม.)', en: 'Apnea Test PaCO₂ ≥ 60 (2 exams ≥ 6h)' }
  ];

  // ==========================================================================
  // 1. UNIFIED APPLICATION & SOFT-BODY FLUID PHYSICS STATE
  // ==========================================================================
  var nodes = [];
  for (var n = 0; n < NODE_COUNT; n++) nodes.push({ rOff: 0, rVel: 0 });

  var internalBubbles = [];
  for (var ib = 0; ib < 8; ib++) {
    internalBubbles.push({
      ox: (Math.random() - 0.5) * 1.1,
      oy: (Math.random() - 0.5) * 1.1,
      r: 1.2 + Math.random() * 2.2,
      spd: 0.24 + Math.random() * 0.34,
      wob: Math.random() * Math.PI * 2
    });
  }

  var sparkles = [];
  for (var sp = 0; sp < 6; sp++) {
    sparkles.push({
      angle: (sp / 6) * Math.PI * 2,
      dist: 0.34 + (sp % 3) * 0.045,
      size: 3.6 + (sp % 3) * 1.9,
      speed: (0.44 + sp * 0.08) * (sp % 2 === 0 ? 1 : -1),
      phase: sp * 1.18
    });
  }

  var waterBeads = [];
  var floorRipples = [];
  var dripPhase = 0;

  var state = {
    open: false,
    tab: 'mentor', // 'mentor' | 'tools' | 'cit' | 'sbar'
    lang: 'th',
    busy: false,
    speaking: false,
    listening: false,
    soundOn: true,
    history: [],
    anatomyCtx: null,
    skillLabCtx: null,
    // Position on viewport (movable anywhere!)
    posX: 10,
    posY: 10,
    // Living Water Slime Physics & Autonomous Emotion
    mood: 'happy', // 'happy' | 'curious' | 'puddle_sleep' | 'excited' | 'love' | 'mitosis'
    aiOverrideMood: null, // 'thinking' | 'speaking' | null
    nextAutoMoodAt: 5.5,
    squish: 0, squishVel: 0,
    hopY: 0, hopVel: 0,
    meltAmount: 0,
    spinAngle: 0, spinVel: 0,
    blush: 0,
    mitosisActive: false,
    mitosisPhase: 0,
    mitosisProgress: 0,
    // Drag-to-move fluid inertia
    dragging: false,
    dragMoved: 0,
    dragOffsetX: 0,
    dragOffsetY: 0,
    dragStartX: 0,
    dragStartY: 0,
    moveVelX: 0,
    moveVelY: 0,
    petScore: 0,
    lastPetX: 0,
    lastTapTs: 0,
    lookX: 0, lookY: 0,
    targetLookX: 0, targetLookY: 0,
    hovering: false,
    blinkTimer: 0,
    blinking: false,
    sleepBubblePhase: 0,
    // ER/ICU Calculator State
    calcSex: 'male',
    calcHeight: 168,
    calcUrine: 180,
    calcNa: 144,
    bdChecks: {},
    // CIT Timer State
    citStartTs: 0,
    citRunning: false,
    // SBAR Zero-PII State
    sbar: {
      ageSex: 'ชาย 32 ปี',
      dx: 'Severe TBI (SAH)',
      gcs: 'GCS E1V1M1 (3T), Pupils 5mm fixed',
      abo: 'O+',
      vitals: 'BP 110/68 (MAP 82), NE 0.08, Temp 36.6°C',
      labs: 'Cr 0.9, Na 146, UO 150 mL/hr, Serology pending'
    }
  };

  var voiceAudio = null;
  var voiceToken = 0;
  var speechRec = null;
  var citInterval = null;
  var sfxCtx = null;
  var toastTimer = null;
  var whisperTimer = null;

  try { voiceAudio = new Audio(); voiceAudio.playsInline = true; } catch (_) {}

  function getWorkerUrl() {
    var cfg = global.RJCLOUD_CONFIG || {};
    return String(cfg.gatewayUrl || DEFAULT_WORKER_URL).replace(/\/+$/, '');
  }

  function isDarkTheme() {
    try { return document.documentElement.getAttribute('data-theme') === 'dark'; }
    catch (_) { return false; }
  }

  function detectLang() {
    try {
      var dl = String(document.documentElement.getAttribute('lang') || '').toLowerCase();
      if (dl === 'en' || dl === 'th') return dl;
      var sv = String(localStorage.getItem('rjcloud_lang_v2') || '').toLowerCase();
      if (sv === 'en' || sv === 'th') return sv;
    } catch (_) {}
    return 'th';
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
      ta.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  // ==========================================================================
  // 2. CRYSTAL WATER SOUND FX (BLOOP, VORTEX SPLIT & SAGE CHIME)
  // ==========================================================================
  function getSfxCtx() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!sfxCtx) sfxCtx = new AC();
    if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(function () {});
    return sfxCtx;
  }

  function playWaterBloop(pitch) {
    if (!state.soundOn) return;
    try {
      var ctx = getSfxCtx(); if (!ctx) return;
      var t0 = ctx.currentTime + 0.004;
      var m = Number(pitch) || 1.0;
      var osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320 * m, t0);
      osc.frequency.exponentialRampToValueAtTime(840 * m, t0 + 0.08);
      osc.frequency.exponentialRampToValueAtTime(560 * m, t0 + 0.14);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.032, t0 + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.155);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 0.165);
    } catch (_) {}
  }

  function playVortexSfx() {
    if (!state.soundOn) return;
    try {
      var ctx = getSfxCtx(); if (!ctx) return;
      var t0 = ctx.currentTime + 0.005;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var st = t0 + idx * 0.045;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, st);
        osc.frequency.exponentialRampToValueAtTime(hz * 1.1, st + 0.13);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.022, st + 0.014);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.17);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(st); osc.stop(st + 0.19);
      });
    } catch (_) {}
  }

  function playSageChimeSfx() {
    if (!state.soundOn) return;
    try {
      var ctx = getSfxCtx(); if (!ctx) return;
      var t0 = ctx.currentTime + 0.005;
      [880, 1318.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var st = t0 + idx * 0.055;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(hz, st);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.018, st + 0.018);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.30);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(st); osc.stop(st + 0.32);
      });
    } catch (_) {}
  }

  // ==========================================================================
  // 3. FRAMELESS LIQUID-BUBBLE & SLIME CSS (ZERO BOXES, CRYSTAL-CLEAR TEXT)
  // ==========================================================================
  function injectStyles() {
    if (document.getElementById('rjmSlimeUltraStyles')) return;
    var st = document.createElement('style');
    st.id = 'rjmSlimeUltraStyles';
    st.textContent = [
      '@keyframes rjmWaterAuraFlow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }',
      '@keyframes rjmDropRise { from { opacity: 0; transform: translate3d(0, 12px, 0) scale(0.94); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }',

      /* Subtle Aqua Edge Aura when AI is thinking / speaking / listening */
      '#rjmEdgeAura {',
      '  position: fixed; inset: 0; z-index: 190; pointer-events: none; opacity: 0; padding: 4px;',
      '  background: linear-gradient(120deg, #0284c7, #38bdf8, #06b6d4, #2dd4bf, #38bdf8, #0284c7);',
      '  background-size: 300% 300%;',
      '  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);',
      '  -webkit-mask-composite: xor; mask-composite: exclude;',
      '  filter: drop-shadow(0 0 18px rgba(56, 189, 248, 0.56));',
      '  transition: opacity 0.38s ease;',
      '}',
      'body.rjm-ai-active #rjmEdgeAura { opacity: 0.92; animation: rjmWaterAuraFlow 3.2s ease infinite; }',

      /* Frameless Draggable Water Slime Host (ZERO button frame or border) */
      '#rjmFab {',
      '  position: fixed; left: 10px; top: 10px; z-index: 148;',
      '  width: ' + HOST_SIZE + 'px; height: ' + HOST_SIZE + 'px;',
      '  padding: 0; margin: 0; border: none; background: transparent;',
      '  display: flex; align-items: center; justify-content: center;',
      '  cursor: grab; touch-action: none; user-select: none; outline: none;',
      '  -webkit-tap-highlight-color: transparent;',
      '}',
      '#rjmFab:active { cursor: grabbing; }',
      '#rjmSlimeCanvas { width: 100%; height: 100%; display: block; background: transparent; pointer-events: none; }',

      /* Floating Water Whisper Bubble */
      '#rjmWhisper {',
      '  position: fixed; z-index: 147; max-width: min(62vw, 240px); padding: 7px 14px;',
      '  border-radius: 20px 20px 20px 6px; pointer-events: none; opacity: 0;',
      '  background: linear-gradient(145deg, rgba(240, 251, 255, 0.86) 0%, rgba(214, 241, 255, 0.72) 100%);',
      '  backdrop-filter: blur(22px) saturate(210%); -webkit-backdrop-filter: blur(22px) saturate(210%);',
      '  border: 1.25px solid rgba(255, 255, 255, 0.94);',
      '  box-shadow: 0 12px 28px -8px rgba(2, 132, 199, 0.28), inset 0 1.5px 0 rgba(255, 255, 255, 0.98);',
      '  color: #082f49; font-size: 11.5px; font-weight: 600; line-height: 1.4;',
      '  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Thonburi", "Inter", "Anuphan", sans-serif;',
      '  transform: translateY(6px) scale(0.95); transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22,1,0.36,1);',
      '}',
      'html[data-theme="dark"] #rjmWhisper {',
      '  background: linear-gradient(145deg, rgba(14, 42, 74, 0.84) 0%, rgba(7, 26, 48, 0.76) 100%);',
      '  border-color: rgba(125, 211, 252, 0.36); color: #f0f9ff;',
      '  box-shadow: 0 14px 32px -8px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(186, 230, 253, 0.28);',
      '}',
      '#rjmWhisper.is-show { opacity: 1; transform: translateY(0) scale(1); }',

      /* ======================================================================
       * FRAMELESS LIQUID CHAT OVERLAY (NO OUTER CONTAINER BOX / NO DIM BACKDROP)
       * ====================================================================== */
      '#rjmLiquidChat {',
      '  position: fixed; z-index: 194; width: min(92vw, 392px); max-height: min(68dvh, 520px);',
      '  display: flex; flex-direction: column; gap: 8px;',
      '  background: transparent; border: none; box-shadow: none; pointer-events: none;',
      '  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Thonburi", "Inter", "Anuphan", sans-serif;',
      '}',
      '#rjmLiquidChat.hidden { display: none !important; }',

      /* Floating Water-Drop Header Pills (No bar background) */
      '.rjm-float-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; pointer-events: auto; }',
      '.rjm-water-chip {',
      '  display: inline-flex; align-items: center; justify-content: center; gap: 5px;',
      '  min-height: 32px; padding: 5px 12px; border-radius: 9999px; cursor: pointer;',
      '  background: linear-gradient(145deg, rgba(245, 252, 255, 0.86) 0%, rgba(214, 242, 255, 0.72) 100%);',
      '  backdrop-filter: blur(22px) saturate(210%); -webkit-backdrop-filter: blur(22px) saturate(210%);',
      '  border: 1.25px solid rgba(255, 255, 255, 0.94);',
      '  box-shadow: 0 8px 20px -6px rgba(2, 132, 199, 0.26), inset 0 1.5px 0 rgba(255, 255, 255, 0.98);',
      '  color: #0c4a6e; font-size: 11px; font-weight: 700; transition: transform 0.16s ease, border-color 0.2s ease, box-shadow 0.2s ease;',
      '}',
      'html[data-theme="dark"] .rjm-water-chip {',
      '  background: linear-gradient(145deg, rgba(16, 46, 80, 0.82) 0%, rgba(8, 28, 52, 0.72) 100%);',
      '  border-color: rgba(125, 211, 252, 0.34); color: #e0f2fe;',
      '  box-shadow: 0 10px 24px -6px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(186, 230, 253, 0.26);',
      '}',
      '.rjm-water-chip:hover { transform: translateY(-1.5px); border-color: #38bdf8; }',
      '.rjm-water-chip.is-active {',
      '  background: linear-gradient(135deg, rgba(2, 132, 199, 0.92) 0%, rgba(6, 182, 212, 0.90) 100%);',
      '  border-color: rgba(224, 242, 254, 0.92); color: #ffffff !important;',
      '  box-shadow: 0 10px 22px -6px rgba(2, 132, 199, 0.55), inset 0 1.5px 0 rgba(255, 255, 255, 0.55);',
      '}',

      /* Scrollable Frameless Floating Water Bubbles Feed */
      '.rjm-stream {',
      '  flex: 1; min-height: 110px; max-height: min(44dvh, 330px); overflow-y: auto; overflow-x: hidden;',
      '  display: flex; flex-direction: column; gap: 9px; padding: 4px 2px;',
      '  pointer-events: auto; scrollbar-width: none;',
      '}',
      '.rjm-stream::-webkit-scrollbar { display: none; }',

      /* Crisp Refractive Water-Droplet Message Bubble */
      '.rjm-water-msg {',
      '  position: relative; max-width: 90%; padding: 11px 15px; font-size: 13px; line-height: 1.58;',
      '  font-weight: 500; white-space: pre-wrap; word-break: break-word;',
      '  backdrop-filter: blur(24px) saturate(215%); -webkit-backdrop-filter: blur(24px) saturate(215%);',
      '  animation: rjmDropRise 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;',
      '}',
      '.rjm-water-msg::after {',
      '  content: ""; position: absolute; top: 3px; left: 16px; right: 24px; height: 2px; border-radius: 999px;',
      '  background: linear-gradient(90deg, rgba(255,255,255,0.82), rgba(255,255,255,0.12)); pointer-events: none;',
      '}',
      '.rjm-msg-ai {',
      '  align-self: flex-start; border-radius: 22px 22px 22px 6px;',
      '  background: linear-gradient(150deg, rgba(245, 252, 255, 0.88) 0%, rgba(212, 240, 255, 0.74) 100%);',
      '  border: 1.25px solid rgba(255, 255, 255, 0.96);',
      '  box-shadow: 0 12px 28px -10px rgba(2, 132, 199, 0.28), inset 0 1.5px 0 rgba(255, 255, 255, 0.98), inset 0 -2px 8px rgba(14, 165, 233, 0.14);',
      '  color: #082f49; text-shadow: 0 1px 0 rgba(255, 255, 255, 0.65);',
      '}',
      'html[data-theme="dark"] .rjm-msg-ai {',
      '  background: linear-gradient(150deg, rgba(14, 44, 78, 0.84) 0%, rgba(7, 26, 48, 0.76) 100%);',
      '  border-color: rgba(125, 211, 252, 0.38);',
      '  box-shadow: 0 14px 32px -10px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(186, 230, 253, 0.30), inset 0 -3px 10px rgba(56, 189, 248, 0.14);',
      '  color: #f0f9ff; text-shadow: 0 1px 2px rgba(2, 6, 23, 0.55);',
      '}',
      '.rjm-msg-user {',
      '  align-self: flex-end; border-radius: 22px 22px 6px 22px;',
      '  background: linear-gradient(135deg, rgba(2, 132, 199, 0.90) 0%, rgba(13, 148, 136, 0.88) 100%);',
      '  border: 1.25px solid rgba(224, 242, 254, 0.75);',
      '  box-shadow: 0 12px 26px -8px rgba(2, 132, 199, 0.45), inset 0 1.5px 0 rgba(255, 255, 255, 0.55);',
      '  color: #ffffff; text-shadow: 0 1px 2px rgba(2, 44, 72, 0.35);',
      '}',

      /* Floating Translucent Water Input Capsule */
      '.rjm-water-input-bar {',
      '  pointer-events: auto; display: flex; align-items: center; gap: 6px; padding: 5px 6px 5px 12px;',
      '  border-radius: 9999px;',
      '  background: linear-gradient(145deg, rgba(248, 253, 255, 0.90) 0%, rgba(224, 245, 255, 0.78) 100%);',
      '  backdrop-filter: blur(24px) saturate(215%); -webkit-backdrop-filter: blur(24px) saturate(215%);',
      '  border: 1.35px solid rgba(255, 255, 255, 0.96);',
      '  box-shadow: 0 14px 32px -8px rgba(2, 132, 199, 0.30), inset 0 1.5px 0 rgba(255, 255, 255, 0.98);',
      '}',
      'html[data-theme="dark"] .rjm-water-input-bar {',
      '  background: linear-gradient(145deg, rgba(16, 44, 76, 0.88) 0%, rgba(8, 26, 48, 0.80) 100%);',
      '  border-color: rgba(125, 211, 252, 0.40);',
      '  box-shadow: 0 16px 36px -8px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(186, 230, 253, 0.28);',
      '}',
      '.rjm-water-inp {',
      '  flex: 1; min-width: 0; border: none; background: transparent; outline: none;',
      '  color: #082f49; font-size: 13px; font-weight: 500; padding: 6px 4px;',
      '}',
      'html[data-theme="dark"] .rjm-water-inp { color: #f8fafc; }',
      '.rjm-water-inp::placeholder { color: #475569; }',
      'html[data-theme="dark"] .rjm-water-inp::placeholder { color: #94a3b8; }',

      '.rjm-water-send {',
      '  width: 36px; height: 36px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.65);',
      '  background: linear-gradient(135deg, #0284c7, #06b6d4, #14b8a6); color: #ffffff;',
      '  display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0;',
      '  box-shadow: 0 6px 16px -4px rgba(2, 132, 199, 0.55); transition: transform 0.15s ease;',
      '}',
      '.rjm-water-send:hover:not(:disabled) { transform: scale(1.06); }',
      '.rjm-water-send:disabled { opacity: 0.45; cursor: not-allowed; }',

      /* Frameless Floating Tool Cards (ER/ICU, CIT, SBAR) */
      '.rjm-water-card {',
      '  pointer-events: auto; border-radius: 22px; padding: 12px 14px;',
      '  background: linear-gradient(150deg, rgba(246, 252, 255, 0.88) 0%, rgba(218, 243, 255, 0.76) 100%);',
      '  backdrop-filter: blur(24px) saturate(215%); -webkit-backdrop-filter: blur(24px) saturate(215%);',
      '  border: 1.25px solid rgba(255, 255, 255, 0.95); color: #082f49;',
      '  box-shadow: 0 14px 32px -10px rgba(2, 132, 199, 0.28), inset 0 1.5px 0 rgba(255, 255, 255, 0.98);',
      '  animation: rjmDropRise 0.26s cubic-bezier(0.22, 1, 0.36, 1) both;',
      '}',
      'html[data-theme="dark"] .rjm-water-card {',
      '  background: linear-gradient(150deg, rgba(14, 42, 74, 0.86) 0%, rgba(7, 25, 48, 0.78) 100%);',
      '  border-color: rgba(125, 211, 252, 0.36); color: #f0f9ff;',
      '  box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(186, 230, 253, 0.26);',
      '}',
      '.rjm-mini-field {',
      '  width: 100%; border-radius: 12px; padding: 7px 10px; font-size: 12px; outline: none;',
      '  background: rgba(255, 255, 255, 0.78); border: 1px solid rgba(2, 132, 199, 0.28); color: #082f49;',
      '}',
      'html[data-theme="dark"] .rjm-mini-field { background: rgba(8, 22, 42, 0.76); border-color: rgba(125, 211, 252, 0.28); color: #f0f9ff; }',

      '#rjmMiniToast {',
      '  position: fixed; bottom: 22px; left: 50%; transform: translate(-50%, 14px); z-index: 210;',
      '  padding: 8px 16px; border-radius: 9999px; font-size: 11.5px; font-weight: 700;',
      '  background: linear-gradient(135deg, rgba(2, 132, 199, 0.94), rgba(13, 148, 136, 0.92)); color: #ffffff;',
      '  box-shadow: 0 10px 24px -6px rgba(2, 132, 199, 0.50); opacity: 0; pointer-events: none; transition: all 0.22s ease;',
      '}',
      '#rjmMiniToast.is-show { opacity: 1; transform: translate(-50%, 0); }',

      '@media print { #rjmFab, #rjmWhisper, #rjmLiquidChat, #rjmEdgeAura, #rjmMiniToast { display: none !important; } }'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 4. POSITIONING ENGINE (DRAG ANYWHERE + SMART AUTO-ANCHOR CHAT BUBBLES)
  // ==========================================================================
  function clampSlimePos(x, y) {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var margin = 4;
    var maxX = Math.max(margin, vw - HOST_SIZE - margin);
    var maxY = Math.max(margin, vh - HOST_SIZE - margin);
    return {
      x: Math.max(margin, Math.min(maxX, Math.round(x))),
      y: Math.max(margin, Math.min(maxY, Math.round(y)))
    };
  }

  function loadInitialPosition() {
    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var defX = 8;
    var defY = Math.max(8, vh - HOST_SIZE - 8);
    try {
      var raw = localStorage.getItem(POS_STORAGE_KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) {
          var cl = clampSlimePos(p.x, p.y);
          state.posX = cl.x;
          state.posY = cl.y;
          return;
        }
      }
    } catch (_) {}
    var clDef = clampSlimePos(defX, defY);
    state.posX = clDef.x;
    state.posY = clDef.y;
  }

  function saveSlimePosition() {
    try { localStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ x: state.posX, y: state.posY })); } catch (_) {}
  }

  function applySlimeAndFloatingPositions() {
    var fab = document.getElementById('rjmFab');
    if (fab) {
      fab.style.left = state.posX + 'px';
      fab.style.top = state.posY + 'px';
    }

    var vw = global.innerWidth || 1024;
    var vh = global.innerHeight || 768;
    var centerX = state.posX + HOST_SIZE * 0.5;
    var centerY = state.posY + HOST_SIZE * 0.5;
    var onRightHalf = centerX > vw * 0.5;
    var onTopHalf = centerY < vh * 0.45;

    // Smart Whisper Bubble positioning (never clips off-screen)
    var wh = document.getElementById('rjmWhisper');
    if (wh) {
      var whW = Math.min(vw * 0.62, 240);
      var whLeft = onRightHalf
        ? Math.max(10, state.posX - whW + 8)
        : Math.min(vw - whW - 10, state.posX + HOST_SIZE - 10);
      var whTop = Math.max(12, Math.min(vh - 58, state.posY + 26));
      wh.style.left = Math.round(whLeft) + 'px';
      wh.style.top = Math.round(whTop) + 'px';
      wh.style.borderRadius = onRightHalf ? '20px 20px 6px 20px' : '20px 20px 20px 6px';
    }

    // Smart Frameless Liquid Chat positioning anchored beside/above/below the slime
    var chat = document.getElementById('rjmLiquidChat');
    if (chat) {
      var chatW = Math.min(vw * 0.92, 392);
      var chatLeft = onRightHalf
        ? Math.max(12, Math.min(vw - chatW - 12, state.posX + HOST_SIZE - chatW))
        : Math.max(12, Math.min(vw - chatW - 12, state.posX));
      chat.style.left = Math.round(chatLeft) + 'px';

      if (onTopHalf) {
        chat.style.bottom = 'auto';
        chat.style.top = Math.min(vh - 220, state.posY + HOST_SIZE - 4) + 'px';
      } else {
        chat.style.top = 'auto';
        var bottomDist = Math.max(14, (vh - state.posY) + 2);
        chat.style.bottom = Math.min(vh - 180, bottomDist) + 'px';
      }
    }
  }

  // ==========================================================================
  // 5. WATER SLIME PHYSICS & RENDERER (PURE CRYSTAL WATER, NO RAINBOW/MOUTH)
  // ==========================================================================
  function showWhisper(text, ms) {
    var el = document.getElementById('rjmWhisper');
    if (!el || state.open) return;
    applySlimeAndFloatingPositions();
    el.textContent = text;
    el.classList.add('is-show');
    clearTimeout(whisperTimer);
    whisperTimer = setTimeout(function () { el.classList.remove('is-show'); }, ms || 2800);
  }

  function hideWhisper() {
    var el = document.getElementById('rjmWhisper');
    if (el) el.classList.remove('is-show');
  }

  function showMiniToast(msg) {
    var el = document.getElementById('rjmMiniToast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2500);
  }

  function emitFloorRipple(strength) {
    floorRipples.push({ life: 0, maxR: 1.5 + (strength || 0.5) * 0.65 });
  }

  function emitHeartParticles(count) {
    var n = count || 4;
    for (var i = 0; i < n; i++) {
      waterBeads.push({
        x: 0.5 + (Math.random() - 0.5) * 0.24,
        y: 0.44 + (Math.random() - 0.5) * 0.12,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -(1.2 + Math.random() * 1.3),
        r: 4.2 + Math.random() * 2.2,
        life: 1.0,
        kind: 'heart',
        gravity: -0.35
      });
    }
  }

  function impulseWaterSurface(strength, countDrops, withSpin) {
    state.squishVel = -(strength || 8.5);
    state.hopVel = Math.min(5.8, (strength || 8.5) * 0.52);
    if (withSpin) state.spinVel = 12.0;
    for (var i = 0; i < NODE_COUNT; i++) {
      nodes[i].rVel += (Math.random() - 0.5) * (strength || 8.5) * 0.50;
    }
    var n = countDrops || 8;
    for (var k = 0; k < n; k++) {
      var a = -Math.PI * 0.12 - Math.random() * Math.PI * 0.76;
      var sp = 1.5 + Math.random() * 2.9;
      waterBeads.push({
        x: 0.5 + (Math.random() - 0.5) * 0.20,
        y: 0.52 + (Math.random() - 0.5) * 0.12,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 0.85,
        r: 1.8 + Math.random() * 3.2,
        life: 1.0,
        kind: k % 3 === 0 ? 'star' : 'drop',
        gravity: 6.0
      });
    }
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

  function drawDiamondStar(ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.17, y - r * 0.17, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.17, y + r * 0.17, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.17, y + r * 0.17, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.17, y - r * 0.17, x, y - r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawWaterHeart(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.fillStyle = '#fb7185';
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 7;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.35);
    ctx.bezierCurveTo(-r * 0.9, -r * 0.35, -r * 0.45, -r * 1.1, 0, -r * 0.4);
    ctx.bezierCurveTo(r * 0.45, -r * 1.1, r * 0.9, -r * 0.35, 0, r * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawSmoothClosedContour(ctx, pts) {
    var len = pts.length;
    ctx.beginPath();
    ctx.moveTo((pts[len - 1].x + pts[0].x) * 0.5, (pts[len - 1].y + pts[0].y) * 0.5);
    for (var i = 0; i < len; i++) {
      var p0 = pts[i], p1 = pts[(i + 1) % len];
      ctx.quadraticCurveTo(p0.x, p0.y, (p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5);
    }
    ctx.closePath();
  }

  function drawGreatSageMandala(ctx, cx, cy, baseR, sec, dark) {
    ctx.save();
    ctx.translate(cx, cy);
    var ringCol = dark ? 'rgba(56, 189, 248, 0.82)' : 'rgba(2, 132, 199, 0.72)';
    var subCol = dark ? 'rgba(45, 212, 191, 0.78)' : 'rgba(13, 148, 136, 0.64)';

    ctx.save();
    ctx.rotate(sec * 0.95);
    ctx.strokeStyle = ringCol;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([9, 5, 2, 5]);
    ctx.beginPath(); ctx.arc(0, 0, baseR * 1.66, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = subCol;
    ctx.lineWidth = 1.1;
    for (var tri = 0; tri < 2; tri++) {
      ctx.beginPath();
      for (var v = 0; v < 3; v++) {
        var a = (v / 3) * Math.PI * 2 + (tri * Math.PI / 3);
        var vx = Math.cos(a) * baseR * 1.54, vy = Math.sin(a) * baseR * 1.54;
        if (v === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.rotate(-sec * 1.7);
    ctx.strokeStyle = dark ? 'rgba(186, 230, 253, 0.74)' : 'rgba(2, 132, 199, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(0, 0, baseR * 1.32, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function renderWaterSlime(sec, dt) {
    var cv = document.getElementById('rjmSlimeCanvas');
    if (!cv) return;
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var w = HOST_SIZE, h = HOST_SIZE;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    var activeMood = state.aiOverrideMood || state.mood;
    var dark = isDarkTheme();
    var baseR = w * 0.232;
    var floorY = h * 0.80;

    var cx = w * 0.5 + state.lookX * (w * 0.024);
    var breathY = Math.sin(sec * (activeMood === 'puddle_sleep' ? 1.3 : 2.6)) * (h * 0.019) * (1 - state.meltAmount * 0.7);
    var meltDropY = state.meltAmount * baseR * 0.44;
    var cy = h * 0.55 + breathY + meltDropY - state.hopY * (h * 0.060) + state.squish * (h * 0.038);

    // 1. Expanding Floor Ripple Rings
    for (var rIdx = floorRipples.length - 1; rIdx >= 0; rIdx--) {
      var fr = floorRipples[rIdx];
      fr.life += dt * 1.45;
      if (fr.life >= 1.0) { floorRipples.splice(rIdx, 1); continue; }
      var radX = baseR * (0.75 + fr.life * fr.maxR);
      ctx.save();
      ctx.strokeStyle = dark ? '#38bdf8' : '#0284c7';
      ctx.globalAlpha = (1 - fr.life) * 0.58;
      ctx.lineWidth = 1.8 * (1 - fr.life * 0.45);
      ctx.beginPath(); ctx.ellipse(w * 0.5, floorY, radX, radX * 0.27, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    // 2. Soft Translucent Floor Shadow
    if (!state.dragging) {
      var shSc = Math.max(0.55, (1.0 - state.hopY * 0.14) * (1.0 + state.meltAmount * 0.36));
      ctx.save();
      var shGrad = ctx.createRadialGradient(cx, floorY, 2, cx, floorY, baseR * 1.2 * shSc);
      shGrad.addColorStop(0, dark ? 'rgba(56, 189, 248, 0.34)' : 'rgba(2, 132, 199, 0.24)');
      shGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');
      ctx.fillStyle = shGrad;
      ctx.beginPath(); ctx.ellipse(cx, floorY, baseR * 1.14 * shSc, baseR * 0.25 * shSc, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 3. Thinking Mandala OR Speaking Acoustic Ripples & Floating Water-Bead Crown
    if (activeMood === 'thinking') {
      drawGreatSageMandala(ctx, cx, cy, baseR, sec, dark);
    } else if (activeMood === 'speaking') {
      for (var rg = 0; rg < 3; rg++) {
        var ph = (sec * 1.3 + rg * 0.33) % 1.0;
        ctx.save();
        ctx.strokeStyle = dark ? '#38bdf8' : '#0284c7';
        ctx.globalAlpha = (1.0 - ph) * 0.62;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx, cy, baseR * (1.04 + ph * 0.82), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      for (var cr = 0; cr < 5; cr++) {
        var ca = -Math.PI * 0.8 + (cr / 4) * Math.PI * 0.6;
        var crx = cx + Math.cos(ca) * baseR * 1.14;
        var cry = cy + Math.sin(ca) * baseR * 1.14 - Math.abs(Math.sin(sec * 8 + cr)) * 4.5;
        ctx.save();
        ctx.fillStyle = dark ? '#7dd3fc' : '#0ea5e9';
        ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 7;
        ctx.beginPath(); ctx.arc(crx, cry, 2.7, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // 4. Liquid Mitosis Vortex (5 Orbiting Water Orbs)
    if (state.mitosisProgress > 0.02) {
      var mp = state.mitosisProgress;
      var orbDist = baseR * 1.24 * mp;
      ctx.save();
      ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.55)' : 'rgba(14, 165, 233, 0.52)';
      ctx.lineWidth = Math.max(1.4, baseR * 0.20 * (1 - mp * 0.55));
      ctx.beginPath();
      for (var o = 0; o < 5; o++) {
        var oa = (o / 5) * Math.PI * 2 + sec * 5.2;
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(oa) * orbDist, cy + Math.sin(oa) * orbDist * 0.78);
      }
      ctx.stroke();
      for (var o2 = 0; o2 < 5; o2++) {
        var oa2 = (o2 / 5) * Math.PI * 2 + sec * 5.2;
        var ox2 = cx + Math.cos(oa2) * orbDist, oy2 = cy + Math.sin(oa2) * orbDist * 0.78;
        var orad = baseR * (0.27 + 0.15 * mp);
        var og = ctx.createRadialGradient(ox2 - orad * 0.3, oy2 - orad * 0.3, 1, ox2, oy2, orad);
        og.addColorStop(0, 'rgba(240, 253, 255, 0.96)');
        og.addColorStop(0.5, 'rgba(56, 189, 248, 0.88)');
        og.addColorStop(1, 'rgba(2, 132, 199, 0.92)');
        ctx.fillStyle = og;
        ctx.beginPath(); ctx.arc(ox2, oy2, orad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 1.3; ctx.stroke();
      }
      ctx.restore();
    }

    // 5. Compute 24-Node Soft-Body Liquid Silhouette (with Drag Velocity Stretch!)
    var coreScale = 1.0 - state.mitosisProgress * 0.56;
    var meltX = 1.0 + state.meltAmount * 0.50;
    var meltY = 1.0 - state.meltAmount * 0.54;
    var sqX = (1.0 + Math.sin(sec * 2.6) * 0.044 + state.squish * 0.15) * meltX * coreScale;
    var sqY = (1.0 - Math.sin(sec * 2.6) * 0.044 - state.squish * 0.15) * meltY * coreScale;

    var pts = [];
    var lookAng = Math.atan2(state.lookY, state.lookX);
    var lookMag = Math.min(1, Math.hypot(state.lookX, state.lookY));
    var dragAng = Math.atan2(-state.moveVelY, -state.moveVelX);
    var dragMag = Math.min(18, Math.hypot(state.moveVelX, state.moveVelY));

    for (var i = 0; i < NODE_COUNT; i++) {
      var a = (i / NODE_COUNT) * Math.PI * 2;
      var cosA = Math.cos(a), sinA = Math.sin(a);
      var rx = baseR * (1.12 + (sinA > 0 ? sinA * 0.15 : 0)) * sqX;
      var ry = baseR * (0.94 + (sinA < 0 ? Math.abs(sinA) * 0.08 : 0)) * sqY;

      var earDiff = Math.atan2(Math.sin(a - (-0.42)), Math.cos(a - (-0.42)));
      var earBump = Math.exp(-(earDiff * earDiff) / 0.11) * (1 - state.meltAmount * 0.85) *
        (baseR * (0.35 + Math.sin(sec * 3.4) * 0.08 + (activeMood === 'excited' || activeMood === 'love' ? 0.15 : 0))) * coreScale;

      var dripDiff = Math.atan2(Math.sin(a - 2.25), Math.cos(a - 2.25));
      var dripBump = Math.exp(-(dripDiff * dripDiff) / 0.12) * baseR * (0.13 + Math.sin(sec * 2.1) * 0.05) * coreScale;

      var ptrPull = 0;
      if (state.hovering || lookMag > 0.2) {
        var pDiff = Math.atan2(Math.sin(a - lookAng), Math.cos(a - lookAng));
        ptrPull = Math.exp(-(pDiff * pDiff) / 0.24) * baseR * (state.hovering ? 0.18 : 0.07 * lookMag) * coreScale;
      }

      // Trailing water tail while dragging the slime across screen!
      var dragTail = 0;
      if (dragMag > 1.2) {
        var dDiff = Math.atan2(Math.sin(a - dragAng), Math.cos(a - dragAng));
        dragTail = Math.exp(-(dDiff * dDiff) / 0.28) * (dragMag * 0.65);
      }

      var waveAmp = activeMood === 'speaking' ? 0.090 : (activeMood === 'thinking' ? 0.072 : 0.035);
      var surfWave = (Math.sin(a * 3.0 + sec * 4.5) * 0.6 + Math.cos(a * 5.0 - sec * 3.2) * 0.4) * baseR * waveAmp * coreScale;

      pts.push({
        x: cx + cosA * (rx + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08),
        y: cy + sinA * (ry + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08)
      });
    }

    // 6. Draw Pure Translucent Crystal Water Body (NO rainbow ribbon!)
    ctx.save();
    if (Math.abs(state.spinAngle) > 0.005) {
      ctx.translate(cx, cy); ctx.rotate(state.spinAngle); ctx.translate(-cx, -cy);
    }

    ctx.save();
    ctx.shadowColor = dark ? 'rgba(56, 189, 248, 0.78)' : 'rgba(2, 132, 199, 0.42)';
    ctx.shadowBlur = dark ? 24 : 16;
    drawSmoothClosedContour(ctx, pts);

    var bodyGrad = ctx.createRadialGradient(
      cx - baseR * 0.22, cy - baseR * 0.34, baseR * 0.10,
      cx + baseR * 0.06, cy + baseR * 0.15, baseR * 1.50 * coreScale
    );
    bodyGrad.addColorStop(0.00, 'rgba(240, 253, 255, 0.96)');
    bodyGrad.addColorStop(0.28, 'rgba(125, 211, 252, 0.90)');
    bodyGrad.addColorStop(0.65, 'rgba(14, 165, 233, 0.85)');
    bodyGrad.addColorStop(1.00, 'rgba(3, 105, 161, 0.92)');
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.restore();

    // 7. Clipped Pure Crystal Water Core, Clean Aqua Caustic & Rising Micro-Bubbles
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    ctx.clip();

    var innerGrad = ctx.createRadialGradient(cx, cy + baseR * 0.16, baseR * 0.08, cx, cy + baseR * 0.22, baseR * 0.94 * coreScale);
    innerGrad.addColorStop(0, 'rgba(37, 99, 235, 0.40)');
    innerGrad.addColorStop(0.68, 'rgba(14, 116, 144, 0.18)');
    innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = innerGrad;
    ctx.beginPath(); ctx.ellipse(cx, cy + baseR * 0.18, baseR * 0.84 * meltX * coreScale, baseR * 0.66 * meltY * coreScale, 0, 0, Math.PI * 2); ctx.fill();

    // Clean Aqua-White Water Caustic Shimmer (pure crystal water — zero rainbow colors)
    var caustX = cx + Math.sin(sec * 2.0) * baseR * 0.24;
    var caustY = cy + baseR * 0.40 * meltY;
    var cGrad = ctx.createRadialGradient(caustX, caustY, 1, caustX, caustY, baseR * 0.62 * coreScale);
    cGrad.addColorStop(0.0, 'rgba(224, 249, 255, 0.52)');
    cGrad.addColorStop(0.55, 'rgba(125, 211, 252, 0.22)');
    cGrad.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath(); ctx.ellipse(caustX, caustY, baseR * 0.64 * meltX * coreScale, baseR * 0.22 * coreScale, 0, 0, Math.PI * 2); ctx.fill();

    // Internal Rising Crystal Bubbles
    for (var b = 0; b < internalBubbles.length; b++) {
      var bub = internalBubbles[b];
      bub.oy -= bub.spd * dt * (activeMood === 'thinking' || activeMood === 'speaking' ? 2.1 : 1.0);
      if (bub.oy < -0.95) { bub.oy = 0.92; bub.ox = (Math.random() - 0.5) * 1.1; }
      var bx = cx + (bub.ox + Math.sin(sec * 2.2 + bub.wob) * 0.11) * baseR * 0.70 * meltX * coreScale;
      var by = cy + bub.oy * baseR * 0.66 * meltY * coreScale;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.76)';
      ctx.fillStyle = 'rgba(224, 249, 255, 0.34)';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(bx, by, bub.r * coreScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Glossy Dome Specular Highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.90)';
    ctx.beginPath();
    ctx.ellipse(cx + baseR * 0.25 * meltX * coreScale, cy - baseR * 0.45 * meltY * coreScale, baseR * 0.31 * coreScale, baseR * 0.135 * meltY * coreScale, 0.34, 0, Math.PI * 2);
    ctx.fill();

    if (state.meltAmount < 0.5) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.84)';
      ctx.beginPath();
      ctx.ellipse(cx + baseR * 0.96 * coreScale, cy - baseR * 0.43 * coreScale, baseR * 0.095 * coreScale, baseR * 0.06 * coreScale, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 8. Crisp Luminous Water-Film Rim Outline
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    ctx.strokeStyle = dark ? 'rgba(224, 242, 254, 0.90)' : 'rgba(255, 255, 255, 0.98)';
    ctx.lineWidth = 1.9;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.38)';
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();

    // 9. Iconic Rimuru Eyes-Only Expressions (Zero Mouth Oval!)
    if (state.mitosisProgress < 0.55) {
      var faceAlpha = 1.0 - (state.mitosisProgress / 0.55);
      var fx = cx + state.lookX * (baseR * 0.15) * coreScale;
      var fy = cy - baseR * 0.02 * meltY + state.lookY * (baseR * 0.08);
      var eyeSpread = baseR * 0.34 * coreScale;
      ctx.save();
      ctx.globalAlpha = faceAlpha;

      if (state.blush > 0.02 || activeMood === 'love') {
        var blAlpha = Math.max(state.blush, activeMood === 'love' ? 0.62 : 0);
        ctx.fillStyle = 'rgba(251, 113, 133, ' + (blAlpha * 0.50).toFixed(2) + ')';
        [-1, 1].forEach(function (sd) {
          ctx.beginPath();
          ctx.ellipse(fx + sd * eyeSpread * 1.18, fy + baseR * 0.15 * coreScale, baseR * 0.13 * coreScale, baseR * 0.07 * coreScale, 0, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.strokeStyle = 'rgba(7, 25, 58, 0.88)';
      ctx.fillStyle = 'rgba(7, 25, 58, 0.86)';
      ctx.lineWidth = Math.max(1.6, baseR * 0.074 * coreScale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (activeMood === 'thinking') {
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.moveTo(ex - baseR * 0.14, fy); ctx.lineTo(ex + baseR * 0.14, fy + sd * -baseR * 0.02); ctx.stroke();
        });
      } else if (activeMood === 'excited' || activeMood === 'love') {
        ctx.beginPath();
        ctx.moveTo(fx - eyeSpread - baseR * 0.11, fy - baseR * 0.09);
        ctx.lineTo(fx - eyeSpread + baseR * 0.09, fy);
        ctx.lineTo(fx - eyeSpread - baseR * 0.11, fy + baseR * 0.09);
        ctx.moveTo(fx + eyeSpread + baseR * 0.11, fy - baseR * 0.09);
        ctx.lineTo(fx + eyeSpread - baseR * 0.09, fy);
        ctx.lineTo(fx + eyeSpread + baseR * 0.11, fy + baseR * 0.09);
        ctx.stroke();
      } else if (activeMood === 'curious') {
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.ellipse(ex, fy, baseR * 0.088, state.blinking ? baseR * 0.015 : baseR * 0.116, 0, 0, Math.PI * 2); ctx.fill();
          if (!state.blinking) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(ex - baseR * 0.026, fy - baseR * 0.038, baseR * 0.030, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(7, 25, 58, 0.86)';
          }
        });
      } else if (activeMood === 'puddle_sleep') {
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.moveTo(ex - baseR * 0.13, fy); ctx.quadraticCurveTo(ex, fy + baseR * 0.09, ex + baseR * 0.13, fy); ctx.stroke();
        });
        state.sleepBubblePhase = (state.sleepBubblePhase + dt * 0.55) % 1.0;
        var sbSc = state.sleepBubblePhase < 0.82 ? (0.35 + (state.sleepBubblePhase / 0.82) * 0.65) : 0;
        if (sbSc > 0) {
          var sbr = baseR * 0.21 * sbSc;
          ctx.fillStyle = 'rgba(224, 249, 255, 0.56)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.arc(fx + baseR * 0.35, fy - baseR * 0.10 - sbr * 0.8, sbr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      } else {
        // Happy / Speaking Curved Smile Eyes (^ ^)
        var bend = state.blinking ? baseR * 0.02 : baseR * 0.15;
        [-1, 1].forEach(function (sd) {
          var ex = fx + sd * eyeSpread;
          ctx.beginPath(); ctx.moveTo(ex - baseR * 0.16, fy + baseR * 0.04); ctx.quadraticCurveTo(ex, fy - bend, ex + baseR * 0.16, fy + baseR * 0.04); ctx.stroke();
          ctx.lineWidth = Math.max(0.95, baseR * 0.038);
          ctx.beginPath(); ctx.moveTo(ex - sd * baseR * 0.09, fy + baseR * 0.07); ctx.lineTo(ex - sd * baseR * 0.16, fy + baseR * 0.12); ctx.stroke();
          ctx.lineWidth = Math.max(1.6, baseR * 0.074 * coreScale);
        });
      }
      ctx.restore();
    }
    ctx.restore(); // End spin

    // 10. Falling Organic Droplet
    dripPhase = (dripPhase + dt * 0.42) % 1.0;
    if (dripPhase > 0.18 && dripPhase < 0.86 && state.meltAmount < 0.4 && !state.dragging) {
      var dy = cy + baseR * (0.94 + (dripPhase - 0.18) * 0.46);
      var dr = baseR * 0.105 * (1.0 - (dripPhase - 0.18) * 0.65);
      ctx.save();
      ctx.globalAlpha = Math.sin(((dripPhase - 0.18) / 0.68) * Math.PI) * 0.86;
      ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(cx - baseR * 0.40, dy, Math.max(1.3, dr), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // 11. Orbiting Diamond Sparkles
    for (var sIdx = 0; sIdx < sparkles.length; sIdx++) {
      var sp = sparkles[sIdx];
      var ang = sp.angle + sec * sp.speed * (activeMood === 'thinking' ? 2.2 : 1.0);
      var sx = cx + Math.cos(ang) * (w * sp.dist);
      var sy = cy + Math.sin(ang) * (h * sp.dist * 0.86);
      var tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(sec * 2.8 + sp.phase), 2.0);
      drawDiamondStar(ctx, sx, sy, sp.size * (0.72 + tw * 0.38), dark ? '#e0f2fe' : '#0284c7', tw * 0.84);
    }

    // 12. Splash Drops, Stars & Petting Hearts
    for (var bIdx = waterBeads.length - 1; bIdx >= 0; bIdx--) {
      var bd = waterBeads[bIdx];
      bd.x += bd.vx * dt * 0.22;
      bd.y += bd.vy * dt * 0.22;
      bd.vy += (bd.gravity !== undefined ? bd.gravity : 6.0) * dt;
      bd.life -= dt * (bd.kind === 'heart' ? 0.95 : 1.38);
      if (bd.life <= 0) { waterBeads.splice(bIdx, 1); continue; }
      var bx = bd.x * w, by = bd.y * h;
      if (bd.kind === 'heart') drawWaterHeart(ctx, bx, by, bd.r * (0.7 + bd.life * 0.4), bd.life);
      else if (bd.kind === 'star') drawDiamondStar(ctx, bx, by, bd.r * 1.6 * bd.life, '#ffffff', bd.life);
      else {
        ctx.save();
        ctx.globalAlpha = bd.life * 0.88;
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(bx, by, bd.r * bd.life, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(bx - bd.r * 0.25, by - bd.r * 0.25, bd.r * 0.34 * bd.life, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
  }

  // ==========================================================================
  // 6. 24kHz VOICE TTS, MICROPHONE & ULTRA 7.0 AI MENTOR ENGINE
  // ==========================================================================
  function syncEdgeAura() {
    document.body.classList.toggle('rjm-ai-active', Boolean(state.busy || state.speaking || state.listening));
  }

  function stopVoice() {
    voiceToken += 1;
    state.speaking = false;
    if (state.aiOverrideMood === 'speaking') state.aiOverrideMood = null;
    syncEdgeAura();
    if (voiceAudio) { try { voiceAudio.onended = null; voiceAudio.onerror = null; voiceAudio.pause(); voiceAudio.currentTime = 0; } catch (_) {} }
    if ('speechSynthesis' in global) { try { global.speechSynthesis.cancel(); } catch (_) {} }
  }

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

  async function speakText24k(text) {
    var clean = String(text || '').replace(/[*#`_]/g, '').trim();
    if (!clean) return;
    stopVoice();
    if (voiceAudio) { try { voiceAudio.src = SILENT_WAV; voiceAudio.play().catch(function () {}); } catch (_) {} }
    var myTok = ++voiceToken;
    state.speaking = true;
    state.aiOverrideMood = 'speaking';
    syncEdgeAura();

    var url = '';
    try {
      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', text: clean.slice(0, 480), voiceName: 'Sulafat' })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
        if (b64) url = pcmBase64ToWavUrl(b64, 24000);
      }
    } catch (_) {}

    if (voiceToken !== myTok) return;
    if (url && voiceAudio) {
      await new Promise(function (res) { voiceAudio.onended = res; voiceAudio.onerror = res; voiceAudio.src = url; voiceAudio.play().catch(res); });
    } else if ('speechSynthesis' in global) {
      await new Promise(function (res) {
        try {
          var u = new SpeechSynthesisUtterance(clean.slice(0, 420));
          u.lang = state.lang === 'en' ? 'en-US' : 'th-TH';
          u.onend = u.onerror = res;
          global.speechSynthesis.speak(u);
        } catch (_) { res(); }
      });
    }
    if (voiceToken === myTok) {
      state.speaking = false;
      state.aiOverrideMood = null;
      syncEdgeAura();
    }
  }

  function toggleVoiceMic() {
    var isEn = state.lang === 'en';
    if (state.listening) {
      if (speechRec) { try { speechRec.stop(); } catch (_) {} }
      state.listening = false; syncEdgeAura(); renderLiquidChat(); return;
    }
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) { showMiniToast(isEn ? 'Voice input not supported here.' : 'เบราว์เซอร์นี้ยังไม่รองรับไมค์เสียงค่ะ'); return; }
    stopVoice();
    speechRec = new SR();
    speechRec.lang = isEn ? 'en-US' : 'th-TH';
    speechRec.interimResults = false;
    speechRec.onstart = function () { state.listening = true; state.mood = 'curious'; syncEdgeAura(); renderLiquidChat(); };
    speechRec.onresult = function (ev) {
      var transcript = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : '';
      state.listening = false; syncEdgeAura();
      if (transcript.trim()) askMentor(transcript.trim());
      else renderLiquidChat();
    };
    speechRec.onerror = speechRec.onend = function () { state.listening = false; syncEdgeAura(); renderLiquidChat(); };
    try { speechRec.start(); } catch (_) {}
  }

  function detectEcosystemCommand(q) {
    var low = String(q || '').toLowerCase();
    if (/(หมุนด้านหลัง|ดูไตด้านหลัง|rotate back|back view)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'rotateBack' } }));
    } else if (/(ผ่าตัดขวาง|mri|slice)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'setSliceMode', value: 'axial' } }));
    } else if (/(แช่เย็น|4\s*องศา|cold\s*chain)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'setThermalMode', value: 'cold' } }));
    } else if (/(คืนชีพ|37\s*องศา|reperfus)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'setThermalMode', value: 'reperfuse' } }));
    }
    var modMatch = low.match(/(?:บทที่|module\s*)(\d{1,2})/i);
    if (modMatch && /(ไปบท|เปิดบท|open module|go to module)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:mentor-navigate', { detail: { action: 'lesson', lessonId: parseInt(modMatch[1], 10) } }));
    }
  }

  async function askMentor(questionText) {
    var q = String(questionText || '').trim();
    if (!q || state.busy) return;
    var isEn = state.lang === 'en';
    state.tab = 'mentor';
    state.history.push({ role: 'user', text: q });
    state.busy = true;
    state.aiOverrideMood = 'thinking';
    syncEdgeAura();
    impulseWaterSurface(7.5, 8, false);
    emitFloorRipple(0.8);
    playSageChimeSfx();
    renderLiquidChat();

    detectEcosystemCommand(q);

    var ctxNote = '';
    if (state.anatomyCtx) ctxNote += ' [3D Organ: ' + (state.anatomyCtx.organEN || state.anatomyCtx.organTH || '') + ']';
    if (state.skillLabCtx) ctxNote += ' [AI Skill Lab Step ' + state.skillLabCtx.step + '/10]';

    var reply = '';
    try {
      var sysPrompt = isEn
        ? 'You are AI Master Ultra 7.0 clinical mentor at Rajavithi Hospital Organ Transplantation COE, Thailand. Reply concisely (3–4 bullet points), evidence-based (Thai Medical Council, KDIGO, UNOS DMGs, Cold Chain 2–4°C, SPIKES & Decoupling), strictly Zero-PII.' + ctxNote
        : 'คุณคือพี่เลี้ยงคลินิก AI Master Ultra 7.0 ประจำศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี ตอบภาษาไทยสุภาพ กระชับ ชัดเจนเป็นข้อๆ อ้างอิงมาตรฐานแพทยสภา สภากาชาดไทย ICU DMGs, Cold Chain 2–4°C และหลัก SPIKES & Decoupling (Zero-PII)' + ctxNote;

      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGemini', prompt: q, systemInstruction: sysPrompt, temperature: 0.35, maxOutputTokens: 760 })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        reply = String(d.reply || d.text || '').trim();
      }
    } catch (_) {}

    if (!reply) {
      var low = q.toLowerCase();
      if (/(สมองตาย|apnea|brain\s*death|lazarus)/i.test(low)) {
        reply = isEn
          ? '• Prerequisites: Known irreversible etiology, Temp ≥ 35–36°C, SBP ≥ 90–100 mmHg, zero sedatives/paralytics.\n• Exam: Absent all brainstem reflexes + Apnea Test (PaCO₂ ≥ 60 mmHg) across 2 independent exams ≥ 6h apart.'
          : '• เงื่อนไขสมองตาย: ทราบสาเหตุถาวร, อุณหภูมิ ≥ 35–36°C, SBP ≥ 90–100 mmHg, ปลอดยากดประสาท/หย่อนกล้ามเนื้อ\n• Apnea Test: PaCO₂ ≥ 60 mmHg ยืนยัน 2 ครั้งห่างกัน ≥ 6 ชม. โดยคณะแพทย์อิสระ ≥ 3 ท่านค่ะ';
      } else if (/(dmg|icu|เบาจืด|na\+|di\b)/i.test(low)) {
        reply = isEn
          ? '• ICU DMGs: MAP ≥ 65 mmHg, Temp 36–37.5°C, Urine 0.5–3 mL/kg/hr, Na⁺ 135–150 mEq/L, Vt 6–8 mL/kg IBW.\n• Central DI (>200–300 mL/hr, Sp.Gr <1.005): Give DDAVP / Vasopressin + hypotonic fluid.'
          : '• เป้าหมาย ICU DMGs: MAP ≥ 65 mmHg, อุณหภูมิ 36–37.5°C, ปัสสาวะ 0.5–3 mL/kg/hr, Na⁺ 135–150 mEq/L, Vt 6–8 mL/kg IBW\n• หากพบเบาจืด Central DI ให้รีบให้ DDAVP / Vasopressin ร่วมกับสารน้ำ Hypotonic ค่ะ';
      } else if (/(cit|cold|น้ำแข็ง|อุณหภูมิ)/i.test(low)) {
        reply = isEn
          ? '• Cold Chain: Triple sterile barrier in UW/HTK + melting crushed ice 2–4°C (never dry ice).\n• CIT: Heart/Lungs 4–6h | Liver 8–12h | Pancreas 12–18h | Kidneys 24–36h | Corneas 7–14d.'
          : '• Cold Chain: ถุงปลอดเชื้อ 3 ชั้น แช่ UW/HTK ในน้ำแข็งบดละลาย 2–4°C (ห้ามใช้น้ำแข็งแห้ง)\n• เวลาทอง CIT: หัวใจ–ปอด 4–6 ชม. | ตับ 8–12 ชม. | ตับอ่อน 12–18 ชม. | ไต 24–36 ชม. ค่ะ';
      } else {
        reply = isEn
          ? '• SPIKES & Decoupling: Separate brain-death notification from organ donation discussion.\n• Reassure dignified restoration, zero extra cost, transparent Red Cross allocation & full respect for family autonomy.'
          : '• หลัก SPIKES & Decoupling: แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคเสมอ ใช้ความเงียบเยียวยา ยืนยันการตกแต่งร่างสมเกียรติ ไม่มีค่าผ่าตัดเพิ่ม และเคารพการตัดสินใจของครอบครัวทุกทางค่ะ';
      }
    }

    state.history.push({ role: 'ai', text: reply });
    state.busy = false;
    state.aiOverrideMood = 'speaking';
    syncEdgeAura();
    impulseWaterSurface(8.8, 10, false);
    emitFloorRipple(0.85);
    playWaterBloop(1.08);
    renderLiquidChat();

    setTimeout(function () {
      if (!state.speaking && !state.busy) {
        state.aiOverrideMood = null;
        state.mood = 'happy';
        syncEdgeAura();
      }
    }, 3000);
  }

  // ==========================================================================
  // 7. FRAMELESS LIQUID-BUBBLE UI RENDERER (4 ULTRA MODES)
  // ==========================================================================
  function renderLiquidChat() {
    var host = document.getElementById('rjmLiquidChat');
    if (!host || !state.open) return;
    applySlimeAndFloatingPositions();
    var isEn = state.lang === 'en';

    var topPillsHtml =
      '<div class="rjm-float-row" style="justify-content:space-between;">' +
        '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
          '<button type="button" data-rjm-tab="mentor" class="rjm-water-chip ' + (state.tab === 'mentor' ? 'is-active' : '') + '">💧 Mentor</button>' +
          '<button type="button" data-rjm-tab="tools" class="rjm-water-chip ' + (state.tab === 'tools' ? 'is-active' : '') + '">🩺 ER/ICU</button>' +
          '<button type="button" data-rjm-tab="cit" class="rjm-water-chip ' + (state.tab === 'cit' ? 'is-active' : '') + '">⏱️ CIT</button>' +
          '<button type="button" data-rjm-tab="sbar" class="rjm-water-chip ' + (state.tab === 'sbar' ? 'is-active' : '') + '">📞 SBAR</button>' +
        '</div>' +
        '<button id="rjmCloseBtn" type="button" class="rjm-water-chip" style="width:32px;padding:0;" aria-label="ปิด">✕</button>' +
      '</div>';

    var bodyHtml = '';

    if (state.tab === 'mentor') {
      if (state.history.length === 0) {
        state.history.push({
          role: 'ai',
          text: isEn
            ? 'Hi! I’m AI Master Ultra 7.0 💧 Ask me anything about Brain Death, ICU DMGs, Cold Chain CIT, or SPIKES — and feel free to drag me anywhere on screen!'
            : 'สวัสดีค่ะ น้องน้ำ AI Master Ultra 7.0 พร้อมดูแลแล้วนะคะ 💧 ถามเรื่องสมองตาย ICU DMGs เวลาทอง CIT หรือ SPIKES ได้เลย และลากย้ายน้องไปวางตรงไหนของจอก็ได้ค่ะ'
        });
      }
      var chips = isEn
        ? ['Brain Death & Apnea', 'ICU DMGs & DI', 'Cold Chain CIT', 'SPIKES']
        : ['เกณฑ์สมองตาย', 'ICU DMGs', 'Cold Chain CIT', 'SPIKES'];

      bodyHtml =
        '<div id="rjmChatStream" class="rjm-stream">' +
          state.history.map(function (m, idx) {
            var isU = m.role === 'user';
            return '<div style="display:flex;flex-direction:column;align-items:' + (isU ? 'flex-end' : 'flex-start') + ';gap:3px;">' +
              '<div class="rjm-water-msg ' + (isU ? 'rjm-msg-user' : 'rjm-msg-ai') + '">' + esc(m.text) + '</div>' +
              (!isU
                ? '<button type="button" data-rjm-speak="' + idx + '" class="rjm-water-chip" style="min-height:24px;padding:2px 9px;font-size:10px;">🔊 ' + (isEn ? '24kHz' : 'ฟัง 24kHz') + '</button>'
                : '') +
            '</div>';
          }).join('') +
          (state.busy ? '<div class="rjm-water-msg rjm-msg-ai" style="font-size:12px;">🔮 ' + (isEn ? 'Great Sage analyzing...' : 'กำลังวิเคราะห์ข้อมูลคลินิก...') + '</div>' : '') +
        '</div>' +
        '<div class="rjm-float-row" style="overflow-x:auto;flex-wrap:nowrap;">' +
          chips.map(function (c) {
            return '<button type="button" data-rjm-chip="' + esc(c) + '" class="rjm-water-chip" style="min-height:28px;padding:3px 10px;font-size:10.5px;white-space:nowrap;">' + esc(c) + '</button>';
          }).join('') +
        '</div>' +
        '<form id="rjmLiquidForm" class="rjm-water-input-bar">' +
          '<button id="rjmMicBtn" type="button" class="rjm-water-chip" style="min-height:32px;width:32px;padding:0;' + (state.listening ? 'background:#e11d48;color:#fff;border-color:#fda4af;' : '') + '" title="พูดด้วยเสียง">🎙️</button>' +
          '<input id="rjmLiquidInp" type="text" class="rjm-water-inp" placeholder="' + (isEn ? 'Ask AI Master Ultra 7.0...' : 'พิมพ์ถามน้องน้ำ AI Master...') + '" autocomplete="off" />' +
          '<button type="submit" class="rjm-water-send" ' + (state.busy ? 'disabled' : '') + '>➤</button>' +
        '</form>';
    } else if (state.tab === 'tools') {
      var hCm = Number(state.calcHeight) || 168;
      var ibw = Math.max(35, (state.calcSex === 'male' ? 50 : 45.5) + 0.91 * (hCm - 152.4));
      var diRisk = Number(state.calcUrine) >= 250 || Number(state.calcNa) >= 150;
      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:7px;">' +
            '<div style="font-size:11.5px;font-weight:700;">🫁 ' + (isEn ? 'ICU DMGs & IBW Tidal Volume' : 'คำนวณ ICU DMGs & IBW Vt (6–8 mL/kg)') + '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
              '<select id="rjmSex" class="rjm-mini-field"><option value="male" ' + (state.calcSex === 'male' ? 'selected' : '') + '>' + (isEn ? 'Male' : 'ชาย') + '</option><option value="female" ' + (state.calcSex === 'female' ? 'selected' : '') + '>' + (isEn ? 'Female' : 'หญิง') + '</option></select>' +
              '<input id="rjmHeight" type="number" class="rjm-mini-field" value="' + hCm + '" placeholder="Height cm" />' +
            '</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:10.5px;">' +
              '<label>UO (mL/hr)<input id="rjmUrine" type="number" class="rjm-mini-field" value="' + state.calcUrine + '" /></label>' +
              '<label>Na⁺ (mEq/L)<input id="rjmNa" type="number" class="rjm-mini-field" value="' + state.calcNa + '" /></label>' +
            '</div>' +
            '<div style="font-size:12px;line-height:1.45;padding:7px 9px;border-radius:12px;background:rgba(2,132,199,0.14);">' +
              'IBW: <strong>' + ibw.toFixed(1) + ' kg</strong> • Vt: <strong>' + Math.round(ibw * 6) + '–' + Math.round(ibw * 8) + ' mL</strong><br/>' +
              '<strong style="color:' + (diRisk ? '#e11d48' : '#059669') + ';">' + (diRisk ? '⚠️ เตือน Central DI! พิจารณา DDAVP / Vasopressin' : '✓ อยู่ในเกณฑ์ DMGs (MAP ≥ 65, Na⁺ < 150)') + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:5px;">' +
            '<div style="font-size:11.5px;font-weight:700;">🧠 ' + (isEn ? 'Brain Death Checklist' : 'เช็กลิสต์เกณฑ์สมองตาย & Apnea Test') + '</div>' +
            BD_PREREQS.map(function (b) {
              var ck = Boolean(state.bdChecks[b.id]);
              return '<label style="display:flex;align-items:flex-start;gap:7px;font-size:11.5px;cursor:pointer;">' +
                '<input type="checkbox" data-rjm-bd="' + b.id + '" ' + (ck ? 'checked' : '') + ' style="margin-top:2px;accent-color:#0284c7;" />' +
                '<span style="' + (ck ? 'text-decoration:line-through;opacity:0.65;' : '') + '">' + esc(isEn ? b.en : b.th) + '</span></label>';
            }).join('') +
          '</div>' +
        '</div>';
    } else if (state.tab === 'cit') {
      var elSec = state.citStartTs ? Math.max(0, Math.floor((Date.now() - state.citStartTs) / 1000)) : 0;
      var elH = elSec / 3600;
      var clk = String(Math.floor(elSec / 3600)).padStart(2, '0') + ':' + String(Math.floor((elSec % 3600) / 60)).padStart(2, '0') + ':' + String(elSec % 60).padStart(2, '0');
      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="text-align:center;">' +
            '<div style="font-size:10px;font-weight:700;opacity:0.75;">COLD ISCHEMIA TIME (2–4°C)</div>' +
            '<div style="font-family:monospace;font-size:28px;font-weight:700;margin:4px 0;">' + clk + '</div>' +
            '<div style="display:flex;justify-content:center;gap:8px;">' +
              '<button id="rjmCitToggle" type="button" class="rjm-water-chip is-active">' + (state.citRunning ? '⏸ หยุด' : '▶ เริ่ม Cross-Clamp') + '</button>' +
              '<button id="rjmCitReset" type="button" class="rjm-water-chip">↺ Reset</button>' +
            '</div>' +
          '</div>' +
          CIT_ORGANS.map(function (o) {
            var pct = Math.min(100, Math.round((elH / o.maxH) * 100));
            var col = elH >= o.maxH ? '#e11d48' : (elH >= o.minH ? '#d97706' : '#059669');
            return '<div class="rjm-water-card" style="padding:8px 12px;">' +
              '<div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;margin-bottom:4px;"><span>' + o.icon + ' ' + esc(isEn ? o.en : o.th) + '</span><span style="font-family:monospace;color:' + col + ';">' + o.minH + '–' + o.maxH + 'h</span></div>' +
              '<div style="height:5px;border-radius:999px;background:rgba(148,163,184,0.28);overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:' + col + ';"></div></div>' +
            '</div>';
          }).join('') +
        '</div>';
    } else if (state.tab === 'sbar') {
      var sb = state.sbar;
      var compiled = '[ZERO-PII SBAR — ORGAN CLOUD 2.0]\nS: ' + sb.ageSex + ' • ' + sb.dx + '\nB: ' + sb.gcs + ' • ABO: ' + sb.abo + '\nA: ' + sb.vitals + ' | ' + sb.labs + '\nR: ประสานทีม TC ประเมิน Potential Donor & DMGs';
      bodyHtml =
        '<div class="rjm-stream">' +
          '<div class="rjm-water-card" style="display:flex;flex-direction:column;gap:6px;">' +
            '<div style="font-size:10.5px;font-weight:700;">🛡️ ZERO-PII SBAR (ห้ามกรอกชื่อหรือ HN ผู้ป่วย)</div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;"><input data-sbar="ageSex" class="rjm-mini-field" value="' + esc(sb.ageSex) + '" /><input data-sbar="abo" class="rjm-mini-field" value="' + esc(sb.abo) + '" /></div>' +
            '<input data-sbar="dx" class="rjm-mini-field" value="' + esc(sb.dx) + '" />' +
            '<input data-sbar="gcs" class="rjm-mini-field" value="' + esc(sb.gcs) + '" />' +
            '<input data-sbar="vitals" class="rjm-mini-field" value="' + esc(sb.vitals) + '" />' +
            '<input data-sbar="labs" class="rjm-mini-field" value="' + esc(sb.labs) + '" />' +
            '<pre style="margin:2px 0;padding:8px;border-radius:10px;font-size:10.5px;white-space:pre-wrap;background:rgba(2,132,199,0.12);">' + esc(compiled) + '</pre>' +
            '<div style="display:flex;gap:6px;"><button id="rjmCopySbar" type="button" class="rjm-water-chip" style="flex:1;">📋 คัดลอก SBAR</button><button id="rjmAuditSbar" type="button" class="rjm-water-chip is-active" style="flex:1;">✦ ให้ AI ตรวจ</button></div>' +
          '</div>' +
        '</div>';
    }

    host.innerHTML = topPillsHtml + bodyHtml;

    host.querySelector('#rjmCloseBtn').addEventListener('click', close);
    host.querySelectorAll('[data-rjm-tab]').forEach(function (b) {
      b.addEventListener('click', function () { state.tab = b.getAttribute('data-rjm-tab'); playWaterBloop(1.05); renderLiquidChat(); });
    });

    if (state.tab === 'mentor') {
      var stream = host.querySelector('#rjmChatStream');
      if (stream) stream.scrollTop = stream.scrollHeight;
      host.querySelectorAll('[data-rjm-chip]').forEach(function (b) {
        b.addEventListener('click', function () { askMentor(b.getAttribute('data-rjm-chip')); });
      });
      host.querySelectorAll('[data-rjm-speak]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = state.history[parseInt(b.getAttribute('data-rjm-speak'), 10)];
          if (item && item.text) speakText24k(item.text);
        });
      });
      var micBtn = host.querySelector('#rjmMicBtn');
      if (micBtn) micBtn.addEventListener('click', toggleVoiceMic);
      var form = host.querySelector('#rjmLiquidForm');
      if (form) form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var inp = host.querySelector('#rjmLiquidInp');
        var v = inp ? inp.value.trim() : '';
        if (v) { inp.value = ''; askMentor(v); }
      });
    } else if (state.tab === 'tools') {
      var sx = host.querySelector('#rjmSex'), ht = host.querySelector('#rjmHeight'), uo = host.querySelector('#rjmUrine'), na = host.querySelector('#rjmNa');
      if (sx) sx.addEventListener('change', function () { state.calcSex = sx.value; renderLiquidChat(); });
      if (ht) ht.addEventListener('change', function () { state.calcHeight = Number(ht.value) || 168; renderLiquidChat(); });
      if (uo) uo.addEventListener('change', function () { state.calcUrine = Number(uo.value) || 0; renderLiquidChat(); });
      if (na) na.addEventListener('change', function () { state.calcNa = Number(na.value) || 140; renderLiquidChat(); });
      host.querySelectorAll('[data-rjm-bd]').forEach(function (c) {
        c.addEventListener('change', function () { state.bdChecks[c.getAttribute('data-rjm-bd')] = c.checked; renderLiquidChat(); });
      });
    } else if (state.tab === 'cit') {
      var tog = host.querySelector('#rjmCitToggle'), rst = host.querySelector('#rjmCitReset');
      if (tog) tog.addEventListener('click', function () {
        if (state.citRunning) { state.citRunning = false; clearInterval(citInterval); }
        else {
          if (!state.citStartTs) state.citStartTs = Date.now();
          state.citRunning = true; clearInterval(citInterval);
          citInterval = setInterval(function () { if (state.open && state.tab === 'cit') renderLiquidChat(); }, 1000);
        }
        renderLiquidChat();
      });
      if (rst) rst.addEventListener('click', function () { state.citRunning = false; state.citStartTs = 0; clearInterval(citInterval); renderLiquidChat(); });
    } else if (state.tab === 'sbar') {
      host.querySelectorAll('[data-sbar]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbar[inp.getAttribute('data-sbar')] = inp.value; });
      });
      var cp = host.querySelector('#rjmCopySbar'), au = host.querySelector('#rjmAuditSbar');
      if (cp) cp.addEventListener('click', function () {
        var pre = host.querySelector('pre');
        copyTextSafe(pre ? pre.textContent : '');
        showMiniToast(isEn ? '✓ Zero-PII SBAR copied!' : '✓ คัดลอก SBAR (Zero-PII) เรียบร้อยค่ะ');
      });
      if (au) au.addEventListener('click', function () {
        var pre = host.querySelector('pre');
        askMentor((isEn ? 'Review this Zero-PII SBAR:\n' : 'ช่วยตรวจความครบถ้วนของ SBAR นี้:\n') + (pre ? pre.textContent : ''));
      });
    }
  }

  // ==========================================================================
  // 8. DOM MOUNT, FREE 2D DRAG INTERACTION & ANIMATION LOOP
  // ==========================================================================
  function ensureDom() {
    var oldFallback = document.getElementById('rjAiMasterOrb');
    if (oldFallback && oldFallback.parentNode) oldFallback.parentNode.removeChild(oldFallback);

    if (!document.getElementById('rjmEdgeAura')) {
      var aura = document.createElement('div');
      aura.id = 'rjmEdgeAura'; aura.setAttribute('aria-hidden', 'true');
      document.body.appendChild(aura);
    }

    if (!document.getElementById('rjmWhisper')) {
      var wh = document.createElement('div');
      wh.id = 'rjmWhisper'; wh.setAttribute('aria-live', 'polite');
      document.body.appendChild(wh);
    }

    if (!document.getElementById('rjmLiquidChat')) {
      var chat = document.createElement('section');
      chat.id = 'rjmLiquidChat'; chat.className = 'hidden';
      chat.setAttribute('role', 'dialog'); chat.setAttribute('aria-label', 'AI Master Ultra 7.0');
      document.body.appendChild(chat);
    }

    if (!document.getElementById('rjmMiniToast')) {
      var ts = document.createElement('div');
      ts.id = 'rjmMiniToast'; ts.setAttribute('role', 'status');
      document.body.appendChild(ts);
    }

    if (!document.getElementById('rjmFab')) {
      var fab = document.createElement('button');
      fab.id = 'rjmFab'; fab.type = 'button';
      fab.setAttribute('aria-label', 'เปิดผู้ช่วยคลินิก AI Master Ultra 7.0 (ลากย้ายได้ทั่วหน้าจอ)');
      fab.innerHTML = '<canvas id="rjmSlimeCanvas" width="248" height="248"></canvas>';
      document.body.appendChild(fab);
      wireSlimeInteractions(fab);
    }
  }

  function wireSlimeInteractions(fab) {
    // Global gaze tracking + Free 2D dragging anywhere on viewport
    global.addEventListener('pointermove', function (ev) {
      if (state.dragging) {
        var nextPos = clampSlimePos(ev.clientX - state.dragOffsetX, ev.clientY - state.dragOffsetY);
        var stepX = nextPos.x - state.posX;
        var stepY = nextPos.y - state.posY;
        state.moveVelX = stepX * 0.9;
        state.moveVelY = stepY * 0.9;
        state.posX = nextPos.x;
        state.posY = nextPos.y;
        state.dragMoved = Math.hypot(ev.clientX - state.dragStartX, ev.clientY - state.dragStartY);
        applySlimeAndFloatingPositions();
        return;
      }

      var sx = state.posX + HOST_SIZE * 0.5;
      var sy = state.posY + HOST_SIZE * 0.5;
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      var dist = Math.hypot(dx, dy);
      state.targetLookX = Math.max(-1, Math.min(1, dx / 220));
      state.targetLookY = Math.max(-1, Math.min(1, dy / 220));
      if (dist < 150 && !state.aiOverrideMood && state.mood === 'puddle_sleep') {
        state.mood = 'curious';
        impulseWaterSurface(5.2, 4, false);
      } else if (dist < 130 && !state.aiOverrideMood && state.mood === 'happy') {
        state.mood = 'curious';
      }
    }, { passive: true });

    // Gentle petting rub detection (without dragging)
    fab.addEventListener('pointermove', function (ev) {
      if (state.dragging || state.aiOverrideMood) return;
      var rub = Math.abs(ev.clientX - state.lastPetX);
      state.lastPetX = ev.clientX;
      if (rub > 2 && rub < 32) {
        state.petScore += rub * 0.04;
        if (state.petScore > 1.8) {
          state.petScore = 0;
          state.mood = 'love';
          state.blush = 1.0;
          impulseWaterSurface(5.5, 5, false);
          emitHeartParticles(4);
          playWaterBloop(1.30);
          setTimeout(function () { if (!state.aiOverrideMood && state.mood === 'love') state.mood = 'happy'; }, 2400);
        }
      }
    }, { passive: true });

    fab.addEventListener('pointerenter', function () {
      state.hovering = true;
      if (!state.aiOverrideMood && state.mood === 'puddle_sleep') state.mood = 'happy';
      impulseWaterSurface(4.8, 4, false);
    });
    fab.addEventListener('pointerleave', function () { state.hovering = false; });

    fab.addEventListener('pointerdown', function (ev) {
      state.dragging = true;
      state.dragMoved = 0;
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

      if (wasMoved) {
        saveSlimePosition();
        impulseWaterSurface(8.0, 9, false);
        emitFloorRipple(0.85);
        playWaterBloop(1.12);
        return;
      }

      var now = Date.now();
      if (now - state.lastTapTs < 330) {
        state.lastTapTs = 0;
        triggerLiquidMitosis();
        return;
      }
      state.lastTapTs = now;
      toggle();
    }

    fab.addEventListener('pointerup', onRelease);
    fab.addEventListener('pointercancel', onRelease);

    global.addEventListener('resize', function () {
      var cl = clampSlimePos(state.posX, state.posY);
      state.posX = cl.x; state.posY = cl.y;
      applySlimeAndFloatingPositions();
    }, { passive: true });
  }

  function startPhysicsLoop() {
    var prevTs = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      var dt = Math.min(0.04, Math.max(0.001, (now - prevTs) * 0.001));
      prevTs = now;
      var sec = now * 0.001;

      if (!state.aiOverrideMood && !state.hovering && !state.dragging && !state.mitosisActive && sec >= state.nextAutoMoodAt) {
        var pool = ['happy', 'curious', 'puddle_sleep', 'excited', 'mitosis', 'happy'];
        var nextM = pool[Math.floor(Math.random() * pool.length)];
        state.nextAutoMoodAt = sec + 5.2 + Math.random() * 4.5;
        if (nextM === 'mitosis') triggerLiquidMitosis();
        else {
          state.mood = nextM;
          if (nextM === 'excited') impulseWaterSurface(8.4, 9, true);
          else if (nextM === 'curious') { state.targetLookX = (Math.random() - 0.5) * 1.4; state.targetLookY = -0.35; }
        }
      }

      if (state.mitosisActive) {
        state.mitosisPhase += dt * 0.46;
        if (state.mitosisPhase >= 1.0) {
          state.mitosisActive = false; state.mitosisProgress = 0; state.mood = 'happy';
          impulseWaterSurface(8.5, 9, false); emitFloorRipple(0.9);
        } else {
          state.mitosisProgress = Math.sin(state.mitosisPhase * Math.PI);
        }
      }

      var targetMelt = ((state.aiOverrideMood || state.mood) === 'puddle_sleep' && !state.dragging) ? 1.0 : 0.0;
      state.meltAmount += (targetMelt - state.meltAmount) * 0.06;
      state.moveVelX *= 0.84;
      state.moveVelY *= 0.84;
      state.blush *= 0.985;

      if (Math.abs(state.spinVel) > 0.04 || Math.abs(state.spinAngle) > 0.02) {
        state.spinAngle += state.spinVel * dt;
        state.spinVel *= 0.90;
        if (Math.abs(state.spinVel) < 0.25) {
          var snap = Math.round(state.spinAngle / (Math.PI * 2)) * Math.PI * 2;
          state.spinAngle += (snap - state.spinAngle) * 0.18;
          if (Math.abs(snap - state.spinAngle) < 0.01) { state.spinAngle = 0; state.spinVel = 0; }
        }
      }

      state.lookX += (state.targetLookX - state.lookX) * 0.10;
      state.lookY += (state.targetLookY - state.lookY) * 0.10;

      state.squishVel += (-state.squish * 135 - state.squishVel * 8.2) * dt;
      state.squish += state.squishVel * dt;

      state.hopVel -= 24.0 * dt;
      state.hopY += state.hopVel * dt;
      if (state.hopY < 0) {
        if (state.hopVel < -1.5) {
          state.squishVel += 5.4;
          emitFloorRipple(Math.min(1.0, Math.abs(state.hopVel) / 6.0));
        }
        state.hopY = 0; state.hopVel = 0;
      }

      for (var i = 0; i < NODE_COUNT; i++) {
        var prevN = nodes[(i - 1 + NODE_COUNT) % NODE_COUNT];
        var nextN = nodes[(i + 1) % NODE_COUNT];
        var nf = (prevN.rOff + nextN.rOff - 2 * nodes[i].rOff) * 44;
        nodes[i].rVel += (-nodes[i].rOff * 95 + nf - nodes[i].rVel * 6.2) * dt;
      }
      for (var j = 0; j < NODE_COUNT; j++) nodes[j].rOff += nodes[j].rVel * dt;

      state.blinkTimer += dt;
      if (state.blinkTimer > 3.8) state.blinking = true;
      if (state.blinkTimer > 3.95) { state.blinking = false; state.blinkTimer = 0; }

      renderWaterSlime(sec, dt);
    }
    requestAnimationFrame(tick);
  }

  // ==========================================================================
  // 9. PUBLIC API & ECOSYSTEM EVENT BRIDGES
  // ==========================================================================
  function open(tabName) {
    ensureDom();
    state.lang = detectLang();
    if (tabName && ['mentor', 'tools', 'cit', 'sbar'].indexOf(tabName) !== -1) state.tab = tabName;
    state.open = true;
    hideWhisper();
    state.mood = 'excited';
    impulseWaterSurface(9.2, 10, false);
    emitFloorRipple(0.85);
    playWaterBloop(1.16);
    var chat = document.getElementById('rjmLiquidChat');
    if (chat) chat.classList.remove('hidden');
    renderLiquidChat();
    setTimeout(function () { if (!state.aiOverrideMood) state.mood = 'happy'; }, 900);
  }

  function close() {
    state.open = false;
    stopVoice();
    playWaterBloop(0.90);
    var chat = document.getElementById('rjmLiquidChat');
    if (chat) chat.classList.add('hidden');
  }

  function toggle() {
    if (state.open) close();
    else open(state.tab);
  }

  function ask(q) {
    open('mentor');
    askMentor(q);
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'th';
    if (state.open) renderLiquidChat();
  }

  function boot() {
    state.lang = detectLang();
    injectStyles();
    loadInitialPosition();
    ensureDom();
    applySlimeAndFloatingPositions();
    startPhysicsLoop();

    global.addEventListener('rjcloud:lang-change', function (ev) {
      if (ev && ev.detail && ev.detail.lang) setLang(ev.detail.lang);
    });
    global.addEventListener('rjcloud:anatomy-context', function (ev) {
      state.anatomyCtx = (ev && ev.detail) || null;
    });
    global.addEventListener('rjcloud:skilllab-context', function (ev) {
      state.skillLabCtx = (ev && ev.detail) || null;
      if (ev && ev.detail && ev.detail.lang) setLang(ev.detail.lang);
    });

    setTimeout(function () {
      impulseWaterSurface(6.5, 7, false);
      emitFloorRipple(0.75);
      showWhisper(state.lang === 'en' ? 'Hi! Drag me anywhere or tap to chat 💧' : 'สวัสดีค่ะ! ลากย้ายน้องไปตรงไหนก็ได้ หรือแตะเพื่อคุยนะคะ 💧', 3400);
    }, 1100);
  }

  var API = { version: VERSION, open: open, close: close, toggle: toggle, ask: ask, setLang: setLang };
  global.RJCLOUD_MENTOR_MASTER = API;
  global.RJMentorMaster = API;
  global.ClinicalMentorMaster = API;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
