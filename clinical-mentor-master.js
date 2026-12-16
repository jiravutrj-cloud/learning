/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — AI Master Ultra 7.0 (Apple Intelligence Edition)
 * File   : clinical-mentor-master.js (v2027.270 • Complete Production Module)
 * Export : window.RJCLOUD_MENTOR_MASTER (aliases: RJMentorMaster, ClinicalMentorMaster)
 *
 * Highlights:
 *   1. Apple Intelligence Visual Language:
 *      - Prismatic Plasma Ring Floating Launcher (Bottom-Left, z-index 145)
 *      - Full-Viewport Apple Intelligence Edge Glow while thinking or speaking
 *      - Adaptive Frosted Liquid Glass Sheet (Light Pearl & Deep Obsidian)
 *   2. Ultra 7.0 Clinical Co-Pilot (4 Integrated Tabs):
 *      - Tab 1 (AI Mentor): Context-aware 2-way bilingual tutor + Voice Mic + 24kHz TTS
 *      - Tab 2 (ER/ICU)   : IBW Lung-Protective Vt (6–8 mL/kg) & Brain Death Checklist
 *      - Tab 3 (CIT Timer): Live Cross-Clamp Cold Ischemia Time Multi-Organ Countdown
 *      - Tab 4 (SBAR)     : Zero-PII SBAR Referral Composer + 1-Click Copy & AI Audit
 *   3. Two-Way Ecosystem Event Bridges:
 *      - Listens: `rjcloud:lang-change`, `rjcloud:anatomy-context`, `rjcloud:skilllab-context`
 *      - Emits  : `rjcloud:anatomy-command`, `rjcloud:mentor-navigate`
 * ============================================================================
 */
(function (global) {
  'use strict';

  if (global.__RJ_AI_MASTER_ULTRA_7_LOADED) return;
  global.__RJ_AI_MASTER_ULTRA_7_LOADED = true;

  var VERSION = '2027.270-apple-intelligence-ultra-7';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  var CIT_ORGANS = [
    { id: 'heart',     icon: '❤️', th: 'หัวใจ / ปอด',  en: 'Heart / Lungs',  minH: 4,  maxH: 6 },
    { id: 'intestine', icon: '🩹', th: 'ลำไส้เล็ก',    en: 'Small Intestine', minH: 6,  maxH: 8 },
    { id: 'liver',     icon: '🫀', th: 'ตับ',          en: 'Liver',          minH: 8,  maxH: 12 },
    { id: 'pancreas',  icon: '🧬', th: 'ตับอ่อน',      en: 'Pancreas',       minH: 12, maxH: 18 },
    { id: 'kidneys',   icon: '🫘', th: 'ไต 2 ข้าง',    en: 'Kidneys',        minH: 24, maxH: 36 }
  ];

  var BD_PREREQS = [
    { id: 'cause', th: 'ทราบสาเหตุสมองเสียหายถาวร (CT/MRI ยืนยัน)', en: 'Known irreversible brain injury (CT/MRI confirmed)' },
    { id: 'temp',  th: 'อุณหภูมิกาย ≥ 35–36°C (ไม่มี Hypothermia)', en: 'Core temperature ≥ 35–36°C (no hypothermia)' },
    { id: 'bp',    th: 'ความดันโลหิต SBP ≥ 90–100 mmHg / MAP ≥ 65', en: 'SBP ≥ 90–100 mmHg / MAP ≥ 65 mmHg' },
    { id: 'drugs', th: 'ปลอดฤทธิ์ยากดประสาทและยาหย่อนกล้ามเนื้อ', en: 'Absence of sedatives & neuromuscular blockers' },
    { id: 'apnea', th: 'Apnea Test: PaCO₂ ≥ 60 mmHg (2 ครั้งห่างกัน ≥ 6 ชม.)', en: 'Apnea Test: PaCO₂ ≥ 60 mmHg (2 exams ≥ 6h apart)' }
  ];

  var state = {
    open: false,
    tab: 'mentor', // 'mentor' | 'tools' | 'cit' | 'sbar'
    lang: (document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th'),
    busy: false,
    speaking: false,
    listening: false,
    history: [],
    anatomyCtx: null,
    skillLabCtx: null,
    // ER/ICU Calculator State
    calcSex: 'male',
    calcHeight: 168,
    calcUrine: 180,
    calcNa: 144,
    bdChecks: {},
    // CIT Timer State
    citStartTs: 0,
    citRunning: false,
    // SBAR Zero-PII Composer State
    sbar: {
      ageSex: 'ชาย 32 ปี',
      dx: 'Severe TBI (Subarachnoid Hemorrhage)',
      gcs: 'GCS E1V1M1 (3T), Pupils 5mm fixed',
      abo: 'O+',
      vitals: 'BP 110/68 (MAP 82), NE 0.08 mcg/kg/min, Temp 36.6°C',
      labs: 'Cr 0.9, Na 146, UO 150 mL/hr, Serology pending'
    }
  };

  var voiceAudio = null;
  var voiceToken = 0;
  var speechRec = null;
  var citInterval = null;
  var toastTimer = null;

  try { voiceAudio = new Audio(); voiceAudio.playsInline = true; } catch (_) {}

  function getWorkerUrl() {
    var cfg = global.RJCLOUD_CONFIG || {};
    return String(cfg.gatewayUrl || DEFAULT_WORKER_URL).replace(/\/+$/, '');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function detectLang() {
    try {
      var docLang = String(document.documentElement.getAttribute('lang') || '').toLowerCase();
      if (docLang === 'en' || docLang === 'th') return docLang;
      var saved = String(localStorage.getItem('rjcloud_lang_v2') || '').toLowerCase();
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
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

  function showMiniToast(msg) {
    var el = document.getElementById('rjmMiniToast');
    if (!el) return;
    el.textContent = String(msg || '');
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 2600);
  }

  // ==========================================================================
  // 1. INJECT APPLE INTELLIGENCE STYLES (SELF-CONTAINED, LIGHT & DARK ADAPTIVE)
  // ==========================================================================
  function injectStyles() {
    if (document.getElementById('rjmAppleIntelStyles')) return;
    var st = document.createElement('style');
    st.id = 'rjmAppleIntelStyles';
    st.textContent = [
      '@property --rjm-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }',
      '@keyframes rjmSpin { to { --rjm-angle: 360deg; } }',
      '@keyframes rjmRotateFallback { to { transform: rotate(360deg); } }',
      '@keyframes rjmBreathe { 0%,100% { transform: scale(1); opacity: 0.85; } 50% { transform: scale(1.12); opacity: 1; } }',
      '@keyframes rjmEdgePulse { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }',
      '@keyframes rjmSheetIn { from { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.96); } to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); } }',

      /* Full-Viewport Apple Intelligence Rainbow Perimeter Aura */
      '#rjmEdgeAura {',
      '  position: fixed; inset: 0; z-index: 192; pointer-events: none; opacity: 0; padding: 5px;',
      '  background: linear-gradient(120deg, #ff2d55, #af52de, #5856d6, #007aff, #06b6d4, #30d158, #ff9500, #ff2d55);',
      '  background-size: 320% 320%;',
      '  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);',
      '  -webkit-mask-composite: xor; mask-composite: exclude;',
      '  filter: drop-shadow(0 0 20px rgba(175, 82, 222, 0.55));',
      '  transition: opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1);',
      '}',
      'body.rjm-ai-active #rjmEdgeAura { opacity: 0.96; animation: rjmEdgePulse 3.6s ease infinite; }',

      /* Apple Intelligence Floating Orb Launcher (Bottom-Left) */
      '#rjmFab {',
      '  position: fixed; left: max(16px, env(safe-area-inset-left, 16px)); bottom: max(18px, env(safe-area-inset-bottom, 18px));',
      '  z-index: 145; display: inline-flex; align-items: center; gap: 10px; padding: 7px 16px 7px 8px;',
      '  border-radius: 9999px; border: none; cursor: pointer; outline: none; touch-action: manipulation;',
      '  background: rgba(255, 255, 255, 0.84); color: #0f172a;',
      '  backdrop-filter: blur(26px) saturate(210%); -webkit-backdrop-filter: blur(26px) saturate(210%);',
      '  box-shadow: 0 16px 38px -10px rgba(15, 23, 42, 0.24), 0 0 28px -4px rgba(175, 82, 222, 0.30), inset 0 1.5px 0 rgba(255, 255, 255, 0.96);',
      '  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Thonburi", "Inter", "Anuphan", sans-serif;',
      '  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease;',
      '}',
      'html[data-theme="dark"] #rjmFab {',
      '  background: rgba(15, 23, 42, 0.78); color: #f8fafc;',
      '  box-shadow: 0 18px 42px -10px rgba(0, 0, 0, 0.72), 0 0 32px -4px rgba(56, 189, 248, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.20);',
      '}',
      '#rjmFab::before {',
      '  content: ""; position: absolute; inset: -1.75px; border-radius: inherit; padding: 1.75px; pointer-events: none;',
      '  background: conic-gradient(from var(--rjm-angle), #ff2d55, #af52de, #5856d6, #007aff, #06b6d4, #30d158, #ff9500, #ff2d55);',
      '  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);',
      '  -webkit-mask-composite: xor; mask-composite: exclude;',
      '  animation: rjmSpin 4.5s linear infinite;',
      '}',
      '#rjmFab:hover { transform: translateY(-2.5px) scale(1.03); box-shadow: 0 20px 44px -10px rgba(175, 82, 222, 0.42), 0 0 36px -2px rgba(56, 189, 248, 0.45); }',
      '#rjmFab:active { transform: scale(0.96); }',

      /* Inner Glowing Plasma Orb inside the Button */
      '.rjm-orb-core {',
      '  position: relative; width: 34px; height: 34px; border-radius: 9999px; flex-shrink: 0;',
      '  display: inline-flex; align-items: center; justify-content: center; overflow: hidden;',
      '  background: radial-gradient(circle at 30% 30%, #ffffff 0%, #7dd3fc 32%, #af52de 68%, #ff2d55 100%);',
      '  box-shadow: 0 0 16px rgba(175, 82, 222, 0.58), inset 0 1px 4px rgba(255, 255, 255, 0.92);',
      '}',
      '.rjm-orb-swirl {',
      '  position: absolute; inset: -4px; border-radius: 9999px;',
      '  background: conic-gradient(from 0deg, rgba(255,45,85,0.65), rgba(175,82,222,0.75), rgba(0,122,255,0.85), rgba(48,209,88,0.65), rgba(255,149,0,0.70), rgba(255,45,85,0.65));',
      '  filter: blur(3px); animation: rjmRotateFallback 5s linear infinite;',
      '}',
      '.rjm-orb-spark { position: relative; z-index: 2; color: #ffffff; font-size: 15px; text-shadow: 0 0 10px rgba(255,255,255,0.95); animation: rjmBreathe 2.6s ease-in-out infinite; }',

      '.rjm-fab-title { font-size: 12.5px; font-weight: 700; letter-spacing: -0.015em; background: linear-gradient(96deg, #007aff, #af52de, #ff2d55); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; color: transparent; }',
      'html[data-theme="dark"] .rjm-fab-title { background: linear-gradient(96deg, #7dd3fc, #e879f9, #fda4af); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }',
      '.rjm-fab-sub { font-size: 9.5px; font-weight: 600; opacity: 0.72; letter-spacing: 0.02em; }',

      /* Modal Backdrop & Apple Intelligence Floating Glass Sheet */
      '#rjmModal {',
      '  position: fixed; inset: 0; z-index: 196; display: flex; align-items: flex-end; justify-content: flex-start;',
      '  padding: 14px; background: rgba(6, 10, 22, 0.44); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);',
      '}',
      '#rjmModal.hidden { display: none !important; }',
      '@media (min-width: 640px) { #rjmModal { padding: 22px; } }',

      '.rjm-sheet {',
      '  position: relative; width: min(95vw, 456px); height: min(86vh, 680px); display: flex; flex-direction: column;',
      '  border-radius: 30px; overflow: hidden; color: #0f172a;',
      '  background: linear-gradient(160deg, rgba(255, 255, 255, 0.92) 0%, rgba(242, 248, 255, 0.86) 100%);',
      '  backdrop-filter: blur(32px) saturate(210%); -webkit-backdrop-filter: blur(32px) saturate(210%);',
      '  box-shadow: 0 32px 72px -16px rgba(15, 23, 42, 0.36), 0 0 0 1.5px rgba(255, 255, 255, 0.90), 0 0 38px -6px rgba(175, 82, 222, 0.28);',
      '  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Thonburi", "Inter", "Anuphan", sans-serif;',
      '  animation: rjmSheetIn 0.30s cubic-bezier(0.22, 1, 0.36, 1) both;',
      '}',
      'html[data-theme="dark"] .rjm-sheet {',
      '  color: #f8fafc;',
      '  background: linear-gradient(160deg, rgba(16, 24, 42, 0.92) 0%, rgba(9, 15, 28, 0.88) 100%);',
      '  box-shadow: 0 34px 78px -14px rgba(0, 0, 0, 0.80), 0 0 0 1.25px rgba(186, 230, 253, 0.20), 0 0 42px -6px rgba(56, 189, 248, 0.34);',
      '}',

      /* Top Prismatic Intelligence Bar inside Sheet */
      '.rjm-prism-strip { height: 3.5px; width: 100%; background: linear-gradient(90deg, #ff2d55, #af52de, #5856d6, #007aff, #06b6d4, #30d158, #ff9500); background-size: 240% 100%; animation: rjmEdgePulse 5s ease infinite; flex-shrink: 0; }',

      '.rjm-tab-rail { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 4px; border-radius: 16px; background: rgba(148, 163, 184, 0.16); }',
      '.rjm-tab-btn { border: none; border-radius: 12px; padding: 7px 4px; font-size: 11px; font-weight: 600; cursor: pointer; background: transparent; color: inherit; opacity: 0.72; transition: all 0.2s ease; }',
      '.rjm-tab-btn.is-active { opacity: 1; background: rgba(255, 255, 255, 0.92); color: #0284c7; box-shadow: 0 4px 12px -4px rgba(15, 23, 42, 0.14); }',
      'html[data-theme="dark"] .rjm-tab-btn.is-active { background: rgba(30, 48, 76, 0.92); color: #38bdf8; }',

      '.rjm-pill { border: 1px solid rgba(148, 163, 184, 0.28); border-radius: 9999px; padding: 5px 11px; font-size: 11px; font-weight: 600; cursor: pointer; background: rgba(255, 255, 255, 0.65); color: inherit; transition: all 0.16s ease; }',
      'html[data-theme="dark"] .rjm-pill { background: rgba(30, 41, 59, 0.70); border-color: rgba(186, 230, 253, 0.18); }',
      '.rjm-pill:hover { border-color: #06b6d4; color: #0284c7; }',
      'html[data-theme="dark"] .rjm-pill:hover { color: #38bdf8; }',

      '.rjm-cta { border: none; border-radius: 14px; padding: 9px 15px; font-size: 12px; font-weight: 600; cursor: pointer; color: #ffffff; background: linear-gradient(135deg, #007aff, #af52de); box-shadow: 0 8px 20px -6px rgba(175, 82, 222, 0.52); transition: transform 0.15s ease, filter 0.15s ease; }',
      '.rjm-cta:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.06); }',
      '.rjm-cta:disabled { opacity: 0.45; cursor: not-allowed; }',

      '.rjm-input { width: 100%; border-radius: 14px; padding: 9px 12px; font-size: 12.5px; color: inherit; background: rgba(255, 255, 255, 0.72); border: 1px solid rgba(148, 163, 184, 0.34); outline: none; }',
      'html[data-theme="dark"] .rjm-input { background: rgba(15, 23, 42, 0.72); border-color: rgba(186, 230, 253, 0.20); }',
      '.rjm-input:focus { border-color: #af52de; box-shadow: 0 0 0 2px rgba(175, 82, 222, 0.22); }',

      '.rjm-card-box { border-radius: 18px; padding: 12px 13px; background: rgba(255, 255, 255, 0.62); border: 1px solid rgba(148, 163, 184, 0.24); }',
      'html[data-theme="dark"] .rjm-card-box { background: rgba(20, 32, 52, 0.62); border-color: rgba(186, 230, 253, 0.16); }',

      '#rjmMiniToast { position: absolute; bottom: 70px; left: 50%; transform: translate(-50%, 10px); padding: 7px 14px; border-radius: 9999px; font-size: 11px; font-weight: 600; background: #0f172a; color: #f8fafc; opacity: 0; pointer-events: none; transition: all 0.2s ease; z-index: 20; white-space: nowrap; }',
      '#rjmMiniToast.is-show { opacity: 1; transform: translate(-50%, 0); }',

      '@media print { #rjmFab, #rjmModal, #rjmEdgeAura { display: none !important; } }'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 2. 24kHz TTS VOICE & MICROPHONE INPUT
  // ==========================================================================
  function stopVoice() {
    voiceToken += 1;
    state.speaking = false;
    syncEdgeAura();
    if (voiceAudio) {
      try { voiceAudio.onended = null; voiceAudio.onerror = null; voiceAudio.pause(); voiceAudio.currentTime = 0; } catch (_) {}
    }
    if ('speechSynthesis' in global) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function syncEdgeAura() {
    document.body.classList.toggle('rjm-ai-active', Boolean(state.busy || state.speaking || state.listening));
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
      await new Promise(function (res) {
        voiceAudio.onended = res; voiceAudio.onerror = res;
        voiceAudio.src = url; voiceAudio.play().catch(res);
      });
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
    if (voiceToken === myTok) { state.speaking = false; syncEdgeAura(); }
  }

  function toggleVoiceMic() {
    var isEn = state.lang === 'en';
    if (state.listening) {
      if (speechRec) { try { speechRec.stop(); } catch (_) {} }
      state.listening = false; syncEdgeAura(); renderSheet(); return;
    }
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      showMiniToast(isEn ? 'Voice input not supported in this browser.' : 'เบราว์เซอร์นี้ยังไม่รองรับไมค์เสียงค่ะ');
      return;
    }
    stopVoice();
    speechRec = new SR();
    speechRec.lang = isEn ? 'en-US' : 'th-TH';
    speechRec.interimResults = false;
    speechRec.onstart = function () { state.listening = true; syncEdgeAura(); renderSheet(); };
    speechRec.onresult = function (ev) {
      var transcript = (ev.results && ev.results[0] && ev.results[0][0]) ? ev.results[0][0].transcript : '';
      state.listening = false; syncEdgeAura();
      if (transcript.trim()) askMentor(transcript.trim());
      else renderSheet();
    };
    speechRec.onerror = speechRec.onend = function () { state.listening = false; syncEdgeAura(); renderSheet(); };
    try { speechRec.start(); } catch (_) {}
  }

  // ==========================================================================
  // 3. ULTRA 7.0 AI MENTOR ENGINE + TWO-WAY COMMAND DISPATCHER
  // ==========================================================================
  function detectAndDispatchEcosystemCommand(question) {
    var low = String(question || '').toLowerCase();
    // Website 3D Anatomy Commands
    if (/(หมุนด้านหลัง|ดูไตด้านหลัง|rotate back|back view)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'rotateBack' } }));
    } else if (/(ผ่าตัดขวาง|mri|slice)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'setSliceMode', value: 'axial' } }));
    } else if (/(แช่เย็น|4\s*องศา|cold\s*chain)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'setThermalMode', value: 'cold' } }));
    } else if (/(คืนชีพ|37\s*องศา|reperfus)/i.test(low)) {
      global.dispatchEvent(new CustomEvent('rjcloud:anatomy-command', { detail: { command: 'setThermalMode', value: 'reperfuse' } }));
    }
    // e-Learning Classroom Navigation Commands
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
    syncEdgeAura();
    renderSheet();

    detectAndDispatchEcosystemCommand(q);

    var ctxNote = '';
    if (state.anatomyCtx) {
      ctxNote += ' [User is inspecting 3D organ: ' + (state.anatomyCtx.organEN || state.anatomyCtx.organTH || '') + ']';
    }
    if (state.skillLabCtx) {
      ctxNote += ' [User is in 3D AI Skill Lab Step ' + state.skillLabCtx.step + '/10, Emotion: ' + state.skillLabCtx.emotion + ']';
    }

    var reply = '';
    try {
      var sysPrompt = isEn
        ? 'You are AI Master Ultra 7.0 (Apple Intelligence clinical co-pilot) at the Center of Excellence in Organ Transplantation, Rajavithi Hospital, Thailand. Answer concisely (3–5 clear bullet points), evidence-based (Thai Medical Council Brain Death Criteria, KDIGO, UNOS ICU DMGs, Cold Chain 2–4°C, SPIKES & Decoupling), strictly Zero-PII.' + ctxNote
        : 'คุณคือพี่เลี้ยงคลินิก AI Master Ultra 7.0 ประจำศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ ตอบภาษาไทยสุภาพ กระชับ ชัดเจนเป็นข้อๆ อ้างอิงมาตรฐานแพทยสภา สภากาชาดไทย ICU DMGs, Cold Chain 2–4°C และหลัก SPIKES & Decoupling (ห้ามขอข้อมูลส่วนบุคคลผู้ป่วย Zero-PII)' + ctxNote;

      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          prompt: q,
          systemInstruction: sysPrompt,
          temperature: 0.35,
          maxOutputTokens: 780
        })
      });
      if (res.ok) {
        var data = JSON.parse((await res.text()) || '{}');
        reply = String(data.reply || data.text || '').trim();
      }
    } catch (_) {}

    if (!reply) {
      var low = q.toLowerCase();
      if (/(สมองตาย|apnea|brain\s*death|lazarus)/i.test(low)) {
        reply = isEn
          ? '• Prerequisites: Irreversible etiology, Temp ≥ 35–36°C, SBP ≥ 90–100 mmHg, zero sedatives/paralytics.\n• Exam: Deep coma, absent all brainstem reflexes, Apnea Test PaCO₂ ≥ 60 mmHg.\n• Thai Medical Council: ≥ 3 independent physicians across 2 exams ≥ 6 hours apart.'
          : '• เงื่อนไขก่อนตรวจ: ทราบสาเหตุถาวร, อุณหภูมิ ≥ 35–36°C, SBP ≥ 90–100 mmHg, ปลอดยากดประสาท/หย่อนกล้ามเนื้อ\n• การตรวจ: ไม่พบรีเฟล็กซ์ก้านสมองทุกข้อ + Apnea Test (PaCO₂ ≥ 60 mmHg)\n• เกณฑ์แพทยสภา: คณะแพทย์อิสระ ≥ 3 ท่าน ยืนยัน 2 ครั้งห่างกัน ≥ 6 ชม. (Lazarus Sign เป็นรีเฟล็กซ์ไขสันหลัง ไม่ขัดแย้งสมองตายค่ะ)';
      } else if (/(dmg|icu|เบาจืด|na\+|di\b)/i.test(low)) {
        reply = isEn
          ? '• ICU DMGs: MAP ≥ 65 mmHg, Temp 36–37.5°C, Urine 0.5–3 mL/kg/hr, Na⁺ 135–150 mEq/L, Vt 6–8 mL/kg IBW.\n• Central DI (>200–300 mL/hr, Sp.Gr <1.005): Give DDAVP 1–4 mcg IV or Vasopressin infusion + hypotonic fluid.'
          : '• เป้าหมาย ICU DMGs: MAP ≥ 65 mmHg, อุณหภูมิ 36–37.5°C, ปัสสาวะ 0.5–3 mL/kg/hr, Na⁺ 135–150 mEq/L, Vt 6–8 mL/kg IBW\n• ภาวะเบาจืด (Central DI): ปัสสาวะ > 200–300 mL/hr + Sp.Gr < 1.005 ให้รีบให้ DDAVP/Vasopressin ร่วมกับสารน้ำ Hypotonic ค่ะ';
      } else if (/(cit|cold|น้ำแข็ง|อุณหภูมิ)/i.test(low)) {
        reply = isEn
          ? '• Cold Chain: Triple sterile barrier in UW/HTK surrounded by melting crushed ice at 2–4°C (never dry ice).\n• CIT Windows: Heart/Lungs 4–6h | Liver 8–12h | Pancreas 12–18h | Kidneys 24–36h | Corneas 7–14d.'
          : '• Cold Chain มาตรฐาน: ถุงปลอดเชื้อ 3 ชั้น แช่น้ำยา UW/HTK ในน้ำแข็งบดละลาย 2–4°C (ห้ามใช้น้ำแข็งแห้ง)\n• เวลาทอง CIT: หัวใจ–ปอด 4–6 ชม. | ตับ 8–12 ชม. | ตับอ่อน 12–18 ชม. | ไต 24–36 ชม. | กระจกตา 7–14 วันค่ะ';
      } else {
        reply = isEn
          ? '• SPIKES & Decoupling: Separate brain-death notification from organ donation discussion.\n• Reassure dignified body restoration, zero extra cost, transparent Thai Red Cross allocation, and unconditional respect for family autonomy.'
          : '• หลัก SPIKES & Decoupling: แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคเสมอ ใช้ความเงียบเยียวยา อธิบายด้วยภาษาคนทั่วไป\n• ยืนยันการตกแต่งร่างสมเกียรติ ไม่มีค่าผ่าตัดเพิ่ม สภากาชาดไทยจัดสรรโปร่งใส และเคารพการตัดสินใจของครอบครัวทุกทางค่ะ';
      }
    }

    state.history.push({ role: 'ai', text: reply });
    state.busy = false;
    syncEdgeAura();
    renderSheet();
  }

  // ==========================================================================
  // 4. DOM MOUNTING & RENDERING (LAUNCHER + 4-TAB ULTRA SHEET)
  // ==========================================================================
  function ensureDomContainers() {
    // Remove any temporary fallback orb from index.html so there is NEVER a duplicate button
    var oldFallback = document.getElementById('rjAiMasterOrb');
    if (oldFallback && oldFallback.parentNode) oldFallback.parentNode.removeChild(oldFallback);

    if (!document.getElementById('rjmEdgeAura')) {
      var aura = document.createElement('div');
      aura.id = 'rjmEdgeAura';
      aura.setAttribute('aria-hidden', 'true');
      document.body.appendChild(aura);
    }

    if (!document.getElementById('rjmFab')) {
      var fab = document.createElement('button');
      fab.id = 'rjmFab';
      fab.type = 'button';
      fab.setAttribute('aria-label', 'เปิดผู้ช่วยอัจฉริยะ AI Master Ultra 7.0');
      fab.innerHTML =
        '<span class="rjm-orb-core" aria-hidden="true">' +
          '<span class="rjm-orb-swirl"></span>' +
          '<span class="rjm-orb-spark">✦</span>' +
        '</span>' +
        '<span style="display:flex;flex-direction:column;align-items:flex-start;line-height:1.15;">' +
          '<span class="rjm-fab-title">AI Master 7.0</span>' +
          '<span id="rjmFabSub" class="rjm-fab-sub">Apple Intelligence</span>' +
        '</span>';
      fab.addEventListener('click', function () { toggle(); });
      document.body.appendChild(fab);
    }

    if (!document.getElementById('rjmModal')) {
      var modal = document.createElement('div');
      modal.id = 'rjmModal';
      modal.className = 'hidden';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'AI Master Ultra 7.0');
      modal.addEventListener('click', function (ev) { if (ev.target === modal) close(); });
      document.body.appendChild(modal);
    }
  }

  function renderCitBody(isEn) {
    var elapsedSec = state.citStartTs ? Math.max(0, Math.floor((Date.now() - state.citStartTs) / 1000)) : 0;
    var hrs = Math.floor(elapsedSec / 3600);
    var mins = Math.floor((elapsedSec % 3600) / 60);
    var secs = elapsedSec % 60;
    var clockStr = String(hrs).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    var elapsedH = elapsedSec / 3600;

    return (
      '<div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;flex:1;">' +
        '<div class="rjm-card-box" style="text-align:center;">' +
          '<div style="font-size:10px;font-weight:700;letter-spacing:0.12em;opacity:0.7;">COLD ISCHEMIA TIME (2–4°C MELTING CRUSHED ICE)</div>' +
          '<div id="rjmCitClock" style="font-family:monospace;font-size:32px;font-weight:700;margin:4px 0;color:#0284c7;">' + clockStr + '</div>' +
          '<div style="display:flex;justify-content:center;gap:8px;margin-top:6px;">' +
            '<button id="rjmCitToggle" type="button" class="rjm-cta">' + (state.citRunning ? (isEn ? '⏸ Pause Clamp Timer' : '⏸ หยุดชั่วคราว') : (isEn ? '▶ Start Cross-Clamp' : '▶ เริ่มจับเวลา Cross-Clamp')) + '</button>' +
            '<button id="rjmCitReset" type="button" class="rjm-pill">↺ Reset</button>' +
          '</div>' +
        '</div>' +
        CIT_ORGANS.map(function (o) {
          var pct = Math.min(100, Math.round((elapsedH / o.maxH) * 100));
          var col = elapsedH >= o.maxH ? '#e11d48' : (elapsedH >= o.minH ? '#d97706' : '#059669');
          return '<div class="rjm-card-box" style="padding:9px 12px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;margin-bottom:4px;">' +
              '<span>' + o.icon + ' ' + esc(isEn ? o.en : o.th) + '</span>' +
              '<span style="font-family:monospace;color:' + col + ';">' + o.minH + '–' + o.maxH + 'h</span>' +
            '</div>' +
            '<div style="height:6px;border-radius:999px;background:rgba(148,163,184,0.25);overflow:hidden;">' +
              '<div style="height:100%;width:' + pct + '%;background:' + col + ';border-radius:999px;transition:width 0.3s ease;"></div>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</div>'
    );
  }

  function renderToolsBody(isEn) {
    var hCm = Number(state.calcHeight) || 168;
    var ibw = Math.max(35, (state.calcSex === 'male' ? 50 : 45.5) + 0.91 * (hCm - 152.4));
    var vt6 = Math.round(ibw * 6);
    var vt8 = Math.round(ibw * 8);
    var diRisk = Number(state.calcUrine) >= 250 || Number(state.calcNa) >= 150;

    return (
      '<div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;flex:1;">' +
        '<div class="rjm-card-box" style="display:flex;flex-direction:column;gap:8px;">' +
          '<div style="font-size:11px;font-weight:700;color:#0284c7;">🫁 ' + (isEn ? 'ICU DMGs & IBW Tidal Volume (6–8 mL/kg)' : 'คำนวณ ICU DMGs & Lung-Protective Vt (6–8 mL/kg)') + '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
            '<select id="rjmSex" class="rjm-input"><option value="male" ' + (state.calcSex === 'male' ? 'selected' : '') + '>' + (isEn ? 'Male' : 'ชาย') + '</option><option value="female" ' + (state.calcSex === 'female' ? 'selected' : '') + '>' + (isEn ? 'Female' : 'หญิง') + '</option></select>' +
            '<input id="rjmHeight" type="number" min="130" max="210" class="rjm-input" value="' + hCm + '" placeholder="Height (cm)" />' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:11px;">' +
            '<label>Urine (mL/hr)<input id="rjmUrine" type="number" class="rjm-input" value="' + state.calcUrine + '" /></label>' +
            '<label>Serum Na⁺ (mEq/L)<input id="rjmNa" type="number" class="rjm-input" value="' + state.calcNa + '" /></label>' +
          '</div>' +
          '<div style="padding:9px 11px;border-radius:12px;background:rgba(2,132,199,0.12);font-size:12px;line-height:1.5;">' +
            '<div>IBW: <strong>' + ibw.toFixed(1) + ' kg</strong> • Target Vt: <strong>' + vt6 + '–' + vt8 + ' mL</strong> (PEEP 8–10)</div>' +
            '<div style="color:' + (diRisk ? '#e11d48' : '#059669') + ';font-weight:700;margin-top:2px;">' +
              (diRisk
                ? (isEn ? '⚠️ Central DI Alert! Consider DDAVP 1–4 mcg IV / Vasopressin + Hypotonic fluid.' : '⚠️ เตือนภาวะเบาจืด Central DI! พิจารณา DDAVP / Vasopressin + สารน้ำ Hypotonic')
                : (isEn ? '✓ Within DMG Targets (MAP ≥ 65, Temp 36–37.5°C, Na⁺ < 150)' : '✓ อยู่ในเป้าหมาย DMGs (MAP ≥ 65, Temp 36–37.5°C, Na⁺ < 150)')) +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="rjm-card-box" style="display:flex;flex-direction:column;gap:6px;">' +
          '<div style="font-size:11px;font-weight:700;color:#af52de;">🧠 ' + (isEn ? 'Brain Death & Apnea Test Checklist' : 'เช็กลิสต์เกณฑ์วินิจฉัยสมองตาย & Apnea Test') + '</div>' +
          BD_PREREQS.map(function (b) {
            var ck = Boolean(state.bdChecks[b.id]);
            return '<label style="display:flex;align-items:flex-start;gap:8px;font-size:11.5px;cursor:pointer;">' +
              '<input type="checkbox" data-rjm-bd="' + b.id + '" ' + (ck ? 'checked' : '') + ' style="margin-top:3px;accent-color:#af52de;" />' +
              '<span style="' + (ck ? 'text-decoration:line-through;opacity:0.65;' : '') + '">' + esc(isEn ? b.en : b.th) + '</span>' +
            '</label>';
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function renderSbarBody(isEn) {
    var sb = state.sbar;
    var compiled =
      '[ZERO-PII SBAR REFERRAL — ORGAN CLOUD 2.0]\n' +
      'S (Situation): ' + sb.ageSex + ' • ' + sb.dx + '\n' +
      'B (Background): ' + sb.gcs + ' • ABO: ' + sb.abo + '\n' +
      'A (Assessment): ' + sb.vitals + ' | ' + sb.labs + '\n' +
      'R (Recommendation): ขอประสานทีมผู้ประสานงาน (TC) ประเมิน Potential Donor และวางแผนดูแล DMGs';

    return (
      '<div style="padding:12px 14px;display:flex;flex-direction:column;gap:8px;overflow-y:auto;flex:1;font-size:11.5px;">' +
        '<div style="font-size:10.5px;font-weight:700;color:#059669;">🛡️ ZERO-PII SBAR COMPOSER (ห้ามกรอกชื่อหรือเลข HN ผู้ป่วย)</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
          '<input data-sbar="ageSex" class="rjm-input" value="' + esc(sb.ageSex) + '" placeholder="อายุ / เพศ" />' +
          '<input data-sbar="abo" class="rjm-input" value="' + esc(sb.abo) + '" placeholder="หมู่เลือด ABO" />' +
        '</div>' +
        '<input data-sbar="dx" class="rjm-input" value="' + esc(sb.dx) + '" placeholder="Diagnosis" />' +
        '<input data-sbar="gcs" class="rjm-input" value="' + esc(sb.gcs) + '" placeholder="GCS & Brainstem Reflex" />' +
        '<input data-sbar="vitals" class="rjm-input" value="' + esc(sb.vitals) + '" placeholder="MAP, Vasopressors, Temp" />' +
        '<input data-sbar="labs" class="rjm-input" value="' + esc(sb.labs) + '" placeholder="Cr, Na+, Urine Output, Serology" />' +
        '<pre style="margin:2px 0 0;padding:9px;border-radius:12px;font-size:10.5px;white-space:pre-wrap;background:rgba(148,163,184,0.14);">' + esc(compiled) + '</pre>' +
        '<div style="display:flex;gap:8px;">' +
          '<button id="rjmCopySbar" type="button" class="rjm-pill" style="flex:1;">📋 ' + (isEn ? 'Copy SBAR' : 'คัดลอก SBAR') + '</button>' +
          '<button id="rjmAuditSbar" type="button" class="rjm-cta" style="flex:1;">✦ ' + (isEn ? 'AI SBAR Check' : 'ให้ AI ตรวจ SBAR') + '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMentorBody(isEn) {
    if (state.history.length === 0) {
      state.history.push({
        role: 'ai',
        text: isEn
          ? 'Hello! I am AI Master Ultra 7.0 (Apple Intelligence Co-Pilot) for Rajavithi Hospital Organ Cloud 2.0. Ask clinical questions, use Voice Mic, or switch tabs for ICU DMGs, CIT Timer, and Zero-PII SBAR.'
          : 'สวัสดีค่ะ พี่เลี้ยง AI Master Ultra 7.0 (Apple Intelligence) ประจำ รพ.ราชวิถี พร้อมดูแลค่ะ ถามได้ทุกเรื่องคลินิก กดไมค์พูด หรือสลับแท็บใช้เครื่องคำนวณ ICU DMGs, นาฬิกา CIT และสร้าง SBAR ได้ทันทีค่ะ'
      });
    }

    var chips = isEn
      ? ['Brain Death & Apnea Test', 'ICU DMGs & Central DI', 'Cold Chain 2–4°C & CIT', 'SPIKES & Decoupling']
      : ['เกณฑ์สมองตาย & Apnea Test', 'เป้าหมาย ICU DMGs & เบาจืด', 'Cold Chain 2–4°C & เวลาทอง CIT', 'หลัก SPIKES & Decoupling'];

    return (
      '<div style="padding:8px 14px 6px;display:flex;gap:6px;overflow-x:auto;border-bottom:1px solid rgba(148,163,184,0.18);flex-shrink:0;">' +
        chips.map(function (c) {
          return '<button type="button" data-rjm-chip="' + esc(c) + '" class="rjm-pill" style="white-space:nowrap;">' + esc(c) + '</button>';
        }).join('') +
      '</div>' +
      '<div id="rjmChatScroll" style="flex:1;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;">' +
        state.history.map(function (m, idx) {
          var isU = m.role === 'user';
          return '<div style="display:flex;flex-direction:column;align-items:' + (isU ? 'flex-end' : 'flex-start') + ';gap:3px;">' +
            '<div style="max-width:88%;padding:10px 13px;border-radius:18px;font-size:12.5px;line-height:1.55;white-space:pre-wrap;' +
              (isU
                ? 'background:linear-gradient(135deg,#007aff,#af52de);color:#ffffff;'
                : 'background:rgba(148,163,184,0.16);border:1px solid rgba(148,163,184,0.22);') + '">' +
              esc(m.text) +
            '</div>' +
            (!isU ? '<button type="button" data-rjm-speak="' + idx + '" style="border:none;background:transparent;font-size:10.5px;cursor:pointer;color:#0284c7;padding:0 4px;">🔊 ' + (isEn ? 'Listen 24kHz' : 'ฟังเสียง 24kHz') + '</button>' : '') +
          '</div>';
        }).join('') +
        (state.busy ? '<div style="font-size:11.5px;font-weight:600;color:#af52de;padding:4px;">✦ AI Master Ultra 7.0 กำลังวิเคราะห์คำตอบคลินิก...</div>' : '') +
      '</div>' +
      '<form id="rjmMentorForm" style="padding:10px 12px;border-top:1px solid rgba(148,163,184,0.20);display:flex;gap:7px;align-items:center;flex-shrink:0;">' +
        '<button id="rjmMicBtn" type="button" class="rjm-pill" style="min-width:40px;height:40px;padding:0;' + (state.listening ? 'background:#e11d48;color:#fff;border-color:#fda4af;' : '') + '" title="พูดด้วยเสียง">🎙️</button>' +
        '<input id="rjmChatInp" type="text" class="rjm-input" placeholder="' + (isEn ? 'Ask AI Master Ultra 7.0...' : 'ถามพี่เลี้ยง AI Master Ultra 7.0...') + '" autocomplete="off" />' +
        '<button type="submit" class="rjm-cta" style="height:40px;padding:0 15px;" ' + (state.busy ? 'disabled' : '') + '>➤</button>' +
      '</form>'
    );
  }

  function renderSheet() {
    var modal = document.getElementById('rjmModal');
    if (!modal || !state.open) return;
    var isEn = state.lang === 'en';
    var fabSub = document.getElementById('rjmFabSub');
    if (fabSub) fabSub.textContent = isEn ? 'Apple Intelligence' : 'พี่เลี้ยงอัจฉริยะ';

    var bodyHtml = state.tab === 'tools' ? renderToolsBody(isEn)
      : (state.tab === 'cit' ? renderCitBody(isEn)
      : (state.tab === 'sbar' ? renderSbarBody(isEn) : renderMentorBody(isEn)));

    modal.innerHTML =
      '<div class="rjm-sheet">' +
        '<div class="rjm-prism-strip"></div>' +
        '<div style="padding:12px 14px 10px;border-bottom:1px solid rgba(148,163,184,0.18);display:flex;flex-direction:column;gap:9px;flex-shrink:0;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<div style="display:flex;align-items:center;gap:9px;">' +
              '<span class="rjm-orb-core" style="width:30px;height:30px;"><span class="rjm-orb-swirl"></span><span class="rjm-orb-spark" style="font-size:13px;">✦</span></span>' +
              '<div>' +
                '<div class="rjm-fab-title" style="font-size:14px;">AI Master Ultra 7.0</div>' +
                '<div style="font-size:10px;opacity:0.68;">' + (isEn ? 'Rajavithi COE • Apple Intelligence Co-Pilot' : 'รพ.ราชวิถี • ผู้ช่วยคลินิกอัจฉริยะ Zero-PII') + '</div>' +
              '</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:6px;">' +
              (state.speaking ? '<button id="rjmStopVoiceBtn" type="button" class="rjm-pill" style="color:#e11d48;">■</button>' : '') +
              '<button id="rjmCloseBtn" type="button" class="rjm-pill" style="width:32px;height:32px;padding:0;">✕</button>' +
            '</div>' +
          '</div>' +
          '<div class="rjm-tab-rail">' +
            '<button type="button" data-rjm-tab="mentor" class="rjm-tab-btn ' + (state.tab === 'mentor' ? 'is-active' : '') + '">✦ Mentor</button>' +
            '<button type="button" data-rjm-tab="tools" class="rjm-tab-btn ' + (state.tab === 'tools' ? 'is-active' : '') + '">🩺 ER/ICU</button>' +
            '<button type="button" data-rjm-tab="cit" class="rjm-tab-btn ' + (state.tab === 'cit' ? 'is-active' : '') + '">⏱️ CIT</button>' +
            '<button type="button" data-rjm-tab="sbar" class="rjm-tab-btn ' + (state.tab === 'sbar' ? 'is-active' : '') + '">📞 SBAR</button>' +
          '</div>' +
        '</div>' +
        bodyHtml +
        '<div id="rjmMiniToast"></div>' +
      '</div>';

    // Bind Header & Tabs
    modal.querySelector('#rjmCloseBtn').addEventListener('click', close);
    var stopV = modal.querySelector('#rjmStopVoiceBtn');
    if (stopV) stopV.addEventListener('click', function () { stopVoice(); renderSheet(); });
    modal.querySelectorAll('[data-rjm-tab]').forEach(function (b) {
      b.addEventListener('click', function () { state.tab = b.getAttribute('data-rjm-tab'); renderSheet(); });
    });

    // Bind Tab-Specific Events
    if (state.tab === 'mentor') {
      var scrollEl = modal.querySelector('#rjmChatScroll');
      if (scrollEl) scrollEl.scrollTop = scrollEl.scrollHeight;
      modal.querySelectorAll('[data-rjm-chip]').forEach(function (b) {
        b.addEventListener('click', function () { askMentor(b.getAttribute('data-rjm-chip')); });
      });
      modal.querySelectorAll('[data-rjm-speak]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = state.history[parseInt(b.getAttribute('data-rjm-speak'), 10)];
          if (item && item.text) speakText24k(item.text);
        });
      });
      var micBtn = modal.querySelector('#rjmMicBtn');
      if (micBtn) micBtn.addEventListener('click', toggleVoiceMic);
      var form = modal.querySelector('#rjmMentorForm');
      if (form) form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var inp = modal.querySelector('#rjmChatInp');
        var v = inp ? inp.value.trim() : '';
        if (v) { inp.value = ''; askMentor(v); }
      });
    } else if (state.tab === 'tools') {
      var sx = modal.querySelector('#rjmSex'), ht = modal.querySelector('#rjmHeight');
      var uo = modal.querySelector('#rjmUrine'), na = modal.querySelector('#rjmNa');
      if (sx) sx.addEventListener('change', function () { state.calcSex = sx.value; renderSheet(); });
      if (ht) ht.addEventListener('change', function () { state.calcHeight = Number(ht.value) || 168; renderSheet(); });
      if (uo) uo.addEventListener('change', function () { state.calcUrine = Number(uo.value) || 0; renderSheet(); });
      if (na) na.addEventListener('change', function () { state.calcNa = Number(na.value) || 140; renderSheet(); });
      modal.querySelectorAll('[data-rjm-bd]').forEach(function (c) {
        c.addEventListener('change', function () { state.bdChecks[c.getAttribute('data-rjm-bd')] = c.checked; renderSheet(); });
      });
    } else if (state.tab === 'cit') {
      var tog = modal.querySelector('#rjmCitToggle'), rst = modal.querySelector('#rjmCitReset');
      if (tog) tog.addEventListener('click', function () {
        if (state.citRunning) {
          state.citRunning = false; clearInterval(citInterval);
        } else {
          if (!state.citStartTs) state.citStartTs = Date.now();
          state.citRunning = true;
          clearInterval(citInterval);
          citInterval = setInterval(function () { if (state.open && state.tab === 'cit') renderSheet(); }, 1000);
        }
        renderSheet();
      });
      if (rst) rst.addEventListener('click', function () {
        state.citRunning = false; state.citStartTs = 0; clearInterval(citInterval); renderSheet();
      });
    } else if (state.tab === 'sbar') {
      modal.querySelectorAll('[data-sbar]').forEach(function (inp) {
        inp.addEventListener('input', function () { state.sbar[inp.getAttribute('data-sbar')] = inp.value; });
      });
      var cp = modal.querySelector('#rjmCopySbar');
      if (cp) cp.addEventListener('click', function () {
        var pre = modal.querySelector('pre');
        copyTextSafe(pre ? pre.textContent : '');
        showMiniToast(isEn ? '✓ Zero-PII SBAR copied!' : '✓ คัดลอก SBAR (Zero-PII) เรียบร้อยค่ะ');
      });
      var au = modal.querySelector('#rjmAuditSbar');
      if (au) au.addEventListener('click', function () {
        var pre = modal.querySelector('pre');
        askMentor((isEn ? 'Review this Zero-PII SBAR referral and suggest any missing critical items:\n' : 'ช่วยตรวจความครบถ้วนของรายงาน SBAR นี้และแนะนำข้อมูลคลินิกที่ควรเพิ่มก่อนโทรแจ้งทีม TC:\n') + (pre ? pre.textContent : ''));
      });
    }
  }

  // ==========================================================================
  // 5. PUBLIC API & GLOBAL EVENT LISTENERS
  // ==========================================================================
  function open(tabName) {
    ensureDomContainers();
    state.lang = detectLang();
    if (tabName && ['mentor', 'tools', 'cit', 'sbar'].indexOf(tabName) !== -1) state.tab = tabName;
    state.open = true;
    var modal = document.getElementById('rjmModal');
    if (modal) modal.classList.remove('hidden');
    renderSheet();
  }

  function close() {
    state.open = false;
    stopVoice();
    var modal = document.getElementById('rjmModal');
    if (modal) modal.classList.add('hidden');
  }

  function toggle() {
    if (state.open) close();
    else open(state.tab);
  }

  function ask(question) {
    open('mentor');
    askMentor(question);
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'th';
    var sub = document.getElementById('rjmFabSub');
    if (sub) sub.textContent = state.lang === 'en' ? 'Apple Intelligence' : 'พี่เลี้ยงอัจฉริยะ';
    if (state.open) renderSheet();
  }

  function boot() {
    state.lang = detectLang();
    injectStyles();
    ensureDomContainers();
    setLang(state.lang);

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
  }

  var API = {
    version: VERSION,
    open: open,
    close: close,
    toggle: toggle,
    ask: ask,
    setLang: setLang
  };

  global.RJCLOUD_MENTOR_MASTER = API;
  global.RJMentorMaster = API;
  global.ClinicalMentorMaster = API;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
