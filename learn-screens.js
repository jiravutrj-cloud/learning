/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-screens.js (Modular Set A — File 4/5 • v2027.240)
 * Export : window.RJCLOUD_LEARN_APP
 * Role   : Faithfully preserves 100% of original index.html (v2027.219) visual layout
 *          and wires all new modules:
 *          - learn-cosmos-audio.js  (WebGPU 32K Cosmos + 24kHz Voice + Ocean Tap Ripple)
 *          - learn-auth-cloud.js    (Firebase Compat, OTP 6-digit, Cloud Config & 5-Step Gate)
 *          - learning-exam-bank.js  (40-Question Board Bank + Rationale Review)
 *          - cert-letter-suite.js   (CSAT 5-Star + Bilingual QR Cert + Official A4 Letter)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.309-learn-screens-cards-moph-otp';

  function getAuth() { return global.RJCLOUD_LEARN_AUTH_CLOUD || null; }
  function getMedia() { return global.RJCLOUD_LEARN_COSMOS_AUDIO || null; }
  function getCertSuite() { return global.RJCLOUD_CERT_LETTER_SUITE || null; }
  function getMophDir() { return global.RJCLOUD_MOPH_HOSPITALS || null; }

  // Empty initial registration form (zero pre-filled values or placeholder guides)
  function createBlankRegForm() {
    return {
      name: '',
      professionGroup: '',
      license: '',
      country: '',
      region: '',
      hospital: '',
      hospitalCustom: '',
      province: '',
      workAreaCustom: '',
      phone: '',
      email: ''
    };
  }

  function isValidEmailFormat(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim().toLowerCase());
  }

  // Deterministic auto-issued Learner ID for international clinicians (matches auth module when available)
  function deriveIntlIdSafe(email) {
    var clean = String(email || '').trim().toLowerCase();
    if (!isValidEmailFormat(clean)) return '';
    var auth = getAuth();
    if (auth && typeof auth.deriveIntlIdFromEmail === 'function') {
      try {
        var authId = String(auth.deriveIntlIdFromEmail(clean) || '').trim();
        if (authId) return authId;
      } catch (_) {}
    }
    var hash = 0;
    for (var i = 0; i < clean.length; i++) {
      hash = ((hash << 5) - hash) + clean.charCodeAt(i);
      hash |= 0;
    }
    return 'INT-2027-' + Math.abs(hash).toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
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
    } catch (_) {
      return false;
    }
  }

  var state = {
    screen: 'gate', // 'gate' | 'welcome' | 'login' | 'register' | 'classroom' | 'pretest' | 'posttest' | 'exam_result' | 'certificate'
    lang: global.__RJ_INIT_LANG === 'en' ? 'en' : 'th',
    isDark: (document.documentElement.getAttribute('data-theme') || 'light') === 'dark',
    user: null,
    selectedLessonId: 1,
    remoteLessons: null,
    liveConfig: null,
    certTemplate: null,
    cneuConfig: null,
    remoteExamConfig: null,
    certDocTab: 'cert', // 'cert' | 'letter'
    loginInput: '',
    loginBusy: false,
    regMode: global.__RJ_INIT_LANG === 'en' ? 'intl' : 'thai',
    regForm: createBlankRegForm(),
    otpSent: false,
    otpCodeInput: '',
    otpBusy: false,
    otpVerifyBusy: false,
    otpExpectedCode: '',
    otpExpiresAt: 0,
    otpResendSec: 0,
    otpStatusMsg: '',
    otpStatusError: false,
    conn: { checking: false, checked: false, workerOk: null, workerMs: 0, firestoreOk: null, detail: '' },
    examAnswers: {},
    examResult: null,
    examReviewFilter: 'all',
    examUnansweredAlert: [],
    gpuActiveLabel: '⚡ Auto Cosmos'
  };

  var cosmosEngine = null;
  var audioEngine = null;
  var otpResendTimer = null;
  var toastTimer = null;
  var booted = false;

  // Live Study-Time Tracker (Counts continuously even when watching video in a new tab & across logout/re-login)
  var STUDY_SESSION_KEY = 'rjcloud_live_study_tick_v1';
  var REQUIRED_STUDY_SECONDS = Math.round(8 * 3600 * 0.80); // 80% of 8 hours = 6h 24m (23,040 sec)
  var studyTickerId = null;
  var studyLastTickTs = 0;
  var studyUnsyncedSec = 0;

  function formatStudyHms(totalSec) {
    var sec = Math.max(0, Math.floor(Number(totalSec) || 0));
    var hh = Math.floor(sec / 3600);
    var mm = Math.floor((sec % 3600) / 60);
    var ss = sec % 60;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }

  function flushLiveStudyElapsed(pushCloudNow) {
    if (!state.user || state.screen !== 'classroom') return;
    var now = Date.now();
    var lastTs = studyLastTickTs;
    try {
      var savedTs = Number(localStorage.getItem(STUDY_SESSION_KEY) || 0);
      if (savedTs > 0 && (!lastTs || savedTs < lastTs)) lastTs = savedTs;
    } catch (_) {}

    if (lastTs > 0 && now > lastTs) {
      // Credit elapsed wall-clock time (including when learner opened video in a new tab/page, capped at 45 min per single away gap)
      var deltaSec = Math.min(2700, Math.max(0, Math.floor((now - lastTs) / 1000)));
      if (deltaSec > 0) {
        state.user.studySeconds = Math.max(0, Number(state.user.studySeconds || 0)) + deltaSec;
        studyUnsyncedSec += deltaSec;
        var auth = getAuth();
        var shouldPushCloud = Boolean(pushCloudNow || studyUnsyncedSec >= 30);
        if (shouldPushCloud) studyUnsyncedSec = 0;
        if (auth) auth.saveUserLocalAndCloud(state.user, shouldPushCloud);
      }
    }
    studyLastTickTs = now;
    try { localStorage.setItem(STUDY_SESSION_KEY, String(now)); } catch (_) {}

    // Update live timer UI in place without interrupting video iframe playback
    var clockEl = document.getElementById('liveStudyClockVal');
    if (clockEl) clockEl.textContent = formatStudyHms(state.user.studySeconds || 0);
    var pctEl = document.getElementById('liveStudyTimePct');
    if (pctEl) {
      var timePct = Math.min(100, Math.round(((state.user.studySeconds || 0) / REQUIRED_STUDY_SECONDS) * 100));
      pctEl.textContent = timePct + '%';
    }
  }

  function syncLiveStudyTimer() {
    if (state.screen === 'classroom' && state.user) {
      if (!studyLastTickTs) {
        studyLastTickTs = Date.now();
        try { localStorage.setItem(STUDY_SESSION_KEY, String(studyLastTickTs)); } catch (_) {}
      }
      if (!studyTickerId) {
        studyTickerId = setInterval(function () {
          if (state.screen !== 'classroom' || !state.user) return;
          flushLiveStudyElapsed(false);
        }, 1000);
      }
    } else {
      if (studyTickerId) { clearInterval(studyTickerId); studyTickerId = null; }
      studyLastTickTs = 0;
    }
  }

  // ==========================================================================
  // 1. UI HELPERS, THEME, LANGUAGE & COPYRIGHT MODAL
  // ==========================================================================
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    try {
      var el = document.getElementById('appToast');
      var tx = document.getElementById('appToastText');
      if (!el || !tx) return;
      tx.textContent = String(msg || '');
      el.classList.add('is-show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { el.classList.remove('is-show'); }, 3200);
    } catch (_) {}
  }

  function getAdminHref() {
    return './admin.html?lang=' + encodeURIComponent(state.lang) + '&theme=' + encodeURIComponent(state.isDark ? 'dark' : 'light');
  }

  function syncBackdropMode() {
    var isLanding = (state.screen === 'gate' || state.screen === 'welcome');
    document.body.classList.toggle('is-calm-mode', !isLanding);
    if (cosmosEngine && typeof cosmosEngine.setPaused === 'function') {
      cosmosEngine.setPaused(!isLanding);
    }
  }

  function stopVoices() {
    if (audioEngine && typeof audioEngine.stopAllVoices === 'function') audioEngine.stopAllVoices();
  }

  function toggleTheme() {
    state.isDark = !state.isDark;
    var mode = state.isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', mode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.isDark ? '#0c121a' : '#f2f6fa');
    try { localStorage.setItem('rjcloud_theme_v3', mode); localStorage.setItem('rjcloud_theme_v2', mode); } catch (_) {}
    renderApp();
  }

  function setLanguage(nextLang) {
    var lang = nextLang === 'en' ? 'en' : 'th';
    if (lang === state.lang) return;
    stopVoices();
    state.lang = lang;
    // Keep registration mode synchronized with active language toggle
    state.regMode = lang === 'en' ? 'intl' : 'thai';
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('rjcloud_lang_v2', lang); } catch (_) {}
    try { global.dispatchEvent(new CustomEvent('rjcloud:lang-change', { detail: { lang: lang } })); } catch (_) {}
    renderApp();
  }

  function openLearnIpModal() {
    var modal = document.getElementById('learnIpModal');
    if (!modal) return;
    var isEn = state.lang === 'en';
    modal.classList.remove('hidden');
    modal.innerHTML =
      '<div class="learn-ip-card space-y-4">' +
        '<div class="flex items-start justify-between gap-3">' +
          '<div>' +
            '<div class="font-mono text-[10px] uppercase tracking-wider" style="color:var(--teal);">INTELLECTUAL PROPERTY &amp; COPYRIGHT NOTICE</div>' +
            '<h2 class="serif-emerald-gold text-3xl leading-tight m-0 mt-0.5">' + (isEn ? 'Copyright &amp; Usage Terms' : 'ลิขสิทธิ์และข้อกำหนดการใช้งาน') + '</h2>' +
          '</div>' +
          '<button id="btnCloseLearnIp" type="button" class="neu-pill !min-h-[34px] !w-9 !p-0 text-sm" aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="editorial-block space-y-2 text-xs sm:text-sm leading-relaxed" style="border-left-color:var(--teal);color:var(--sub);">' +
          '<p class="m-0 font-semibold" style="color:var(--text);">' +
            (isEn
              ? '© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital • All Rights Reserved'
              : '© 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ • สงวนลิขสิทธิ์') +
          '</p>' +
          '<p class="m-0">' +
            (isEn
              ? 'This e-Learning Academy (20 clinical modules, bilingual study guides, 40-question exam bank, QR certificate & A4 confirmation letter), AI Master Ultra 7.0, and 3D AI Skill Lab are the exclusive intellectual property of the Center of Excellence in Organ Transplantation, Rajavithi Hospital.'
              : 'หลักสูตรเรียนรู้ออนไลน์ (20 บทเรียนคลินิก บทสรุปละเอียดสองภาษา คลังข้อสอบ 40 ข้อ ใบประกาศนียบัตร QR และหนังสือรับรอง A4), ระบบ AI Master Ultra 7.0 และห้องฝึก 3 มิติ AI Skill Lab เป็นทรัพย์สินทางปัญญาของศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์') +
          '</p>' +
        '</div>' +
        '<div class="pt-1 text-right">' +
          '<button id="btnOkLearnIp" type="button" class="ivory-cta !min-h-[40px] !py-1.5 text-xs">' + (isEn ? 'Understood' : 'รับทราบและปิดหน้าต่าง') + '</button>' +
        '</div>' +
      '</div>';
    var closeFn = function () { modal.classList.add('hidden'); };
    document.getElementById('btnCloseLearnIp').addEventListener('click', closeFn);
    document.getElementById('btnOkLearnIp').addEventListener('click', closeFn);
    modal.onclick = function (ev) { if (ev.target === modal) closeFn(); };
  }

  // ==========================================================================
  // 2. SHARED CHROME (EXACT v2027.219 ORBITAL SVG, HEADER & FOOTER)
  // ==========================================================================
  function renderOrbitalRingsSvg() {
    var strokeCol = state.isDark ? 'rgba(148, 163, 184, 0.30)' : 'rgba(15, 118, 110, 0.24)';
    var strokeGold = state.isDark ? 'rgba(253, 230, 138, 0.26)' : 'rgba(180, 138, 62, 0.28)';
    return (
      '<svg class="ai-orbit-svg" viewBox="0 0 560 320" fill="none" aria-hidden="true">' +
        '<g class="ai-orbit-ring-1"><ellipse cx="280" cy="160" rx="236" ry="74" transform="rotate(-18 280 160)" stroke="' + strokeGold + '" stroke-width="1.15" /><circle cx="496" cy="96" r="4.2" fill="#d97706" /></g>' +
        '<g class="ai-orbit-ring-2"><ellipse cx="280" cy="160" rx="224" ry="72" transform="rotate(24 280 160)" stroke="' + strokeCol + '" stroke-width="1.15" /><circle cx="348" cy="128" r="3.8" fill="#0284c7" /></g>' +
        '<g class="ai-orbit-ring-3"><ellipse cx="280" cy="160" rx="186" ry="64" transform="rotate(84 280 160)" stroke="' + strokeCol + '" stroke-width="1.0" /><circle cx="280" cy="34" r="3.2" fill="#a855f7" /></g>' +
      '</svg>'
    );
  }

  function renderCopyrightAndAdminFooter() {
    var isEn = state.lang === 'en';
    var showAdminLink = state.screen === 'welcome';
    return (
      '<footer class="w-full pt-4 mt-2 border-t text-center space-y-2.5 no-print" style="border-color:var(--hairline);">' +
        '<div class="text-[11px] font-medium" style="color:var(--sub);">' +
          (isEn
            ? '© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital • All Rights Reserved'
            : '© 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ • สงวนลิขสิทธิ์') +
        '</div>' +
        '<div>' +
          '<button id="btnLearnIpNotice" type="button" class="bg-transparent border-0 text-[11px] font-medium underline cursor-pointer" style="color:var(--teal);">' +
            (isEn ? '© Intellectual Property &amp; Terms of Use' : '© รายละเอียดลิขสิทธิ์และข้อกำหนดการใช้งาน') +
          '</button>' +
        '</div>' +
        (showAdminLink
          ? '<div class="pt-0.5">' +
              '<a href="' + esc(getAdminHref()) + '" class="admin-footer-link">' +
                '<span>🛡️</span>' +
                '<span>' + (isEn ? 'For Administrators (Admin): Open Admin Portal ↗' : 'สำหรับผู้ดูแลระบบ (Admin): เข้าสู่หน้าจัดการระบบ Admin Portal ↗') + '</span>' +
              '</a>' +
            '</div>'
          : '') +
      '</footer>'
    );
  }

  function renderGlassHeader(opts) {
    var o = opts || {};
    var isEn = state.lang === 'en';
    var showGpuBadge = (state.screen === 'welcome');
    var showWelcomeVoice = (state.screen === 'welcome' || state.screen === 'login' || state.screen === 'register');
    var voiceActive = audioEngine ? audioEngine.isAnyVoiceActive() : false;
    return (
      '<header class="no-print sticky top-2.5 z-40 px-3 sm:px-6 pt-2">' +
        '<nav class="glass-nav max-w-5xl mx-auto rounded-full px-3 sm:px-5 py-2 flex items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2 min-w-0">' +
            (o.showBack
              ? '<button id="btnNavBack" type="button" class="neu-pill !min-h-[34px] !px-3 text-xs">← ' + (isEn ? 'Back' : 'ย้อนกลับ') + '</button>'
              : '<a href="https://www.coerj.com/website.html?lang=' + state.lang + '" class="neu-pill !min-h-[34px] !px-3 text-xs">🌐 coerj.com</a>') +
            (showGpuBadge
              ? '<button id="btnGpuTier" type="button" class="neu-pill !min-h-[32px] !px-2.5 font-mono text-[10px] hidden md:inline-flex" title="คลิกสลับระดับกราฟิกจักรวาล"><span id="gpuTierLabel">' + esc(state.gpuActiveLabel) + '</span></button>'
              : '') +
          '</div>' +
          '<div class="flex items-center gap-1.5 sm:gap-2 shrink-0">' +
            (showWelcomeVoice
              ? '<button id="btnHeaderKeynoteVoice" type="button" class="voice-pill ' + (voiceActive ? 'is-playing' : '') + '">' +
                  '<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
                  '<span data-hv-lbl="1" class="hidden sm:inline">' + (voiceActive ? (isEn ? 'Stop AI Voice' : 'หยุดเสียง AI') : (isEn ? 'Welcome AI' : 'เสียงแนะนำ AI')) + '</span>' +
                '</button>'
              : '') +
            '<div class="web-lang-switch" data-lang="' + state.lang + '">' +
              '<span class="web-lang-thumb" aria-hidden="true"></span>' +
              '<button type="button" data-set-lang="th" class="web-lang-opt ' + (state.lang === 'th' ? 'is-active' : '') + '">TH</button>' +
              '<button type="button" data-set-lang="en" class="web-lang-opt ' + (state.lang === 'en' ? 'is-active' : '') + '">EN</button>' +
            '</div>' +
            '<button id="btnThemeSwitch" type="button" class="sparkle-switch" aria-label="สลับโหมดสว่างหรือมืด">' +
              '<span class="sw-thumb" aria-hidden="true"><span class="sw-icon-sun">☀</span><span class="sw-icon-moon">☾</span></span>' +
            '</button>' +
          '</div>' +
        '</nav>' +
      '</header>'
    );
  }

  function renderConnectionStatusBar() {
    var isEn = state.lang === 'en';
    var c = state.conn || {};
    var dotColor = '#94a3b8';
    var statusText = '';

    if (c.checking) {
      dotColor = '#f59e0b';
      statusText = isEn ? 'Checking OTP & Cloud connection...' : 'กำลังตรวจสอบการเชื่อมต่อระบบส่ง OTP 6 หลัก...';
    } else if (!c.checked) {
      dotColor = '#94a3b8';
      statusText = isEn ? 'OTP & Cloud status pending' : 'รอตรวจสอบสถานะระบบส่ง OTP 6 หลัก';
    } else if (c.workerOk) {
      dotColor = '#10b981';
      statusText = isEn
        ? ('OTP Gateway Connected (' + (c.workerMs || 0) + ' ms)' + (c.firestoreOk === false ? ' • Cloud Standby' : ' • Cloud Live'))
        : ('เชื่อมต่อระบบส่ง OTP สำเร็จ (' + (c.workerMs || 0) + ' ms)' + (c.firestoreOk === false ? ' • Cloud สำรอง' : ' • Cloud ปกติ'));
    } else {
      dotColor = '#f59e0b';
      statusText = isEn
        ? 'Primary OTP busy — Apps Script failover active'
        : 'ระบบ OTP หลักขัดข้องชั่วคราว — สลับใช้ Apps Script สำรองอัตโนมัติ';
    }

    return (
      '<div class="otp-conn-badge">' +
        '<div class="flex items-center gap-2 min-w-0">' +
          '<span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:' + dotColor + ';box-shadow:0 0 8px ' + dotColor + ';"></span>' +
          '<span class="truncate font-medium" style="color:var(--sub);">' + esc(statusText) + '</span>' +
        '</div>' +
        '<button id="btnCheckConn" type="button" class="neu-pill !min-h-[28px] !px-2.5 text-[10.5px] shrink-0" ' + (c.checking ? 'disabled' : '') + '>' +
          (c.checking ? '⏳' : '↻') + ' ' + (isEn ? 'Test OTP' : 'ตรวจการเชื่อมต่อ') +
        '</button>' +
      '</div>'
    );
  }

  function renderWelcomeScreen() {
    var isEn = state.lang === 'en';
    var stepLabels = isEn
      ? ['1. Pre-test', '2. 20 Modules', '3. Khun Nicha 3D', '4. Post-test', '5. Cert & Letter']
      : ['1. Pre-test', '2. 20 บทเรียน', '3. คุณฌิชา 3D', '4. Post-test', '5. ใบประกาศฯ/รับรอง'];
    return (
      renderGlassHeader({ showBack: false }) +
      '<section class="screen-enter flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-8 text-center">' +
        '<div class="w-full max-w-2xl flex flex-col items-center gap-5">' +
          '<div class="ai-hero-stage w-full">' +
            renderOrbitalRingsSvg() +
            '<div class="relative z-10 font-mono text-[10px] sm:text-[11px] tracking-[0.24em] uppercase mb-2" style="color:var(--teal);">INTERACTIVE CLINICAL SIMULATION • LEARN.COERJ.COM</div>' +
            '<h1 class="ai-intel-title text-4xl sm:text-6xl leading-none m-0">AI SKILL LAB</h1>' +
            '<p class="relative z-10 text-xs sm:text-sm font-medium mt-3 mb-4 max-w-xl" style="color:var(--sub);">' +
              (isEn
                ? '20 Clinical Modules • 3D Khun Nicha 10-Step Simulation • Bilingual QR Certificate & A4 Letter'
                : '20 บทเรียนคลินิก • ห้องฝึก 3 มิติคุณฌิชา 10 สเต็ป • ใบประกาศฯ QR & หนังสือรับรอง A4') +
            '</p>' +
            '<div class="ai-ambient-bar"></div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-2">' +
            stepLabels.map(function (lbl) { return '<span class="liquid-step-pill">' + esc(lbl) + '</span>'; }).join('') +
          '</div>' +
          '<div class="w-full max-w-md liquid-card p-5 sm:p-6 text-center">' +
            '<button id="btnGoLoginCheck" type="button" class="ivory-cta w-full py-4 text-base font-semibold tracking-wide">' +
              (isEn ? 'Sign In →' : 'เข้าสู่ระบบ →') +
            '</button>' +
          '</div>' +
          '<div class="font-mono text-[9.5px] tracking-[0.16em] uppercase pt-1" style="color:var(--muted);">1 DONOR SAVES UP TO 8 LIVES • RAJAVITHI HOSPITAL • STANDARD 2027</div>' +
          renderCopyrightAndAdminFooter() +
        '</div>' +
      '</section>'
    );
  }

  function renderLoginCheckScreen() {
    var isEn = state.lang === 'en';
    var auth = getAuth();
    var savedU = auth ? auth.getSavedUser() : null;
    return (
      renderGlassHeader({ showBack: true }) +
      '<main class="screen-enter flex-1 flex flex-col items-center justify-center max-w-lg w-full mx-auto px-4 py-8 space-y-6">' +
        '<div class="text-center space-y-1.5">' +
          '<div class="font-mono text-[10px] uppercase tracking-[0.18em]" style="color:var(--teal);">' +
            (isEn ? 'CLINICIAN ELIGIBILITY VERIFICATION • INTERNATIONAL (EN)' : 'ตรวจสอบสิทธิ์บุคลากรทางการแพทย์ • ภาษาไทย (TH)') +
          '</div>' +
          '<h1 class="serif-emerald-gold text-4xl sm:text-5xl leading-none m-0">' + (isEn ? 'Sign In' : 'เข้าสู่ระบบ') + '</h1>' +
          '<p class="text-xs sm:text-sm m-0" style="color:var(--sub);">' +
            (isEn
              ? 'Enter your E-mail or auto-issued Learner ID (INT-2027-...) to resume studying.'
              : 'กรอกเลขที่ใบอนุญาตประกอบวิชาชีพเพื่อตรวจสอบสิทธิ์เข้าห้องเรียน หรือลงทะเบียนผู้เรียนใหม่ค่ะ') +
          '</p>' +
        '</div>' +
        '<form id="loginCheckForm" class="w-full liquid-card p-6 sm:p-7 space-y-4">' +
          renderConnectionStatusBar() +
          '<div class="space-y-1.5">' +
            '<label for="inpLoginCred" class="block text-xs font-semibold" style="color:var(--sub);">' +
              (isEn ? 'E-mail or Learner ID *' : 'เลขที่ใบอนุญาตประกอบวิชาชีพ / รหัสบุคลากร *') +
            '</label>' +
            '<input id="inpLoginCred" required type="text" class="well-input text-sm font-mono" value="' + esc(state.loginInput) + '" autocomplete="off" />' +
          '</div>' +
          '<button id="btnSubmitLoginCheck" type="submit" class="ivory-cta w-full py-3.5 text-sm" ' + (state.loginBusy ? 'disabled' : '') + '>' +
            (state.loginBusy ? (isEn ? '⏳ Checking eligibility...' : '⏳ กำลังตรวจสอบสิทธิ์ในระบบ...') : (isEn ? 'Verify & Sign In →' : 'ตรวจสอบสิทธิ์และเข้าสู่ระบบ →')) +
          '</button>' +
          (savedU
            ? '<div class="pt-2 border-t text-center space-y-2" style="border-color:var(--hairline);">' +
                '<div class="text-[11px]" style="color:var(--muted);">' + (isEn ? 'Recent session on this device:' : 'บัญชีที่เคยเข้าสู่ระบบบนอุปกรณ์นี้:') + '</div>' +
                '<button id="btnResumeLocalSaved" type="button" class="neu-pill w-full !min-h-[42px] text-xs" style="color:var(--teal);">🎓 ' + esc(savedU.name) + ' (' + esc(savedU.license || savedU.email || '') + ') →</button>' +
              '</div>'
            : '') +
          '<div class="pt-1 flex items-center justify-between text-xs" style="color:var(--muted);">' +
            '<button id="btnGoNewRegister" type="button" class="bg-transparent border-0 underline cursor-pointer text-xs font-medium" style="color:var(--teal);">' + (isEn ? 'New clinician? Register here' : 'ยังไม่เคยลงทะเบียน? สมัครเรียนใหม่') + '</button>' +
            '<button id="btnSwapLoginLang" type="button" class="bg-transparent border-0 underline cursor-pointer text-xs" style="color:var(--muted);">' + (isEn ? 'ใช้เลขใบอนุญาต (TH)' : 'Use Email (EN)') + '</button>' +
          '</div>' +
        '</form>' +
        renderCopyrightAndAdminFooter() +
      '</main>'
    );
  }

  function renderRegisterScreen() {
    var isEn = state.lang === 'en';
    var isIntl = state.regMode === 'intl' || isEn;
    var f = state.regForm;
    var moph = getMophDir();
    var otherVal = (moph && moph.OTHER_VALUE) ? moph.OTHER_VALUE : '__OTHER__';

    // Selectable Profession Group Cards (TH & EN)
    var profCards = [
      {
        val: 'พยาบาล',
        icon: '🩺',
        titleTH: 'พยาบาลวิชาชีพ / TC',
        subTH: 'ได้รับหน่วยคะแนน CNEU',
        titleEN: 'Registered Nurse / TC',
        subEN: 'CNEU Credits Track'
      },
      {
        val: 'แพทย์',
        icon: '⚕️',
        titleTH: 'แพทย์',
        subTH: 'รับรอง 8 ชม. วิชาการ',
        titleEN: 'Physician',
        subEN: '8 Clinical Hours'
      },
      {
        val: 'บุคลากรสหวิชาชีพ',
        icon: '🤝',
        titleTH: 'บุคลากรสหวิชาชีพ',
        subTH: 'MDT • รับรอง 8 ชม.',
        titleEN: 'Multidisciplinary Team',
        subEN: 'MDT • 8 Hours'
      }
    ];

    var profCardsHtml =
      '<div class="sm:col-span-2 space-y-1.5">' +
        '<label class="block font-medium" style="color:var(--sub);">' + (isEn ? 'Profession Group *' : 'กลุ่มวิชาชีพ *') + '</label>' +
        '<div class="prof-card-grid" role="radiogroup" aria-label="' + (isEn ? 'Profession Group' : 'กลุ่มวิชาชีพ') + '">' +
          profCards.map(function (c) {
            var sel = f.professionGroup === c.val;
            return '<button type="button" role="radio" aria-checked="' + (sel ? 'true' : 'false') + '" data-pick-prof="' + esc(c.val) + '" class="prof-card-btn ' + (sel ? 'is-selected' : '') + '">' +
              '<span class="prof-card-check" aria-hidden="true">✓</span>' +
              '<span class="text-lg leading-none">' + c.icon + '</span>' +
              '<div class="mt-1 space-y-0.5">' +
                '<div class="text-xs sm:text-[13px] font-semibold leading-snug">' + esc(isEn ? c.titleEN : c.titleTH) + '</div>' +
                '<div class="text-[10.5px] leading-tight" style="color:var(--muted);">' + esc(isEn ? c.subEN : c.subTH) + '</div>' +
              '</div>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';

    // Thai Hospital & Province cascading options from thailand-hospitals-moph.js (Regions 1–12 & Bangkok)
    var regionOptionsHtml = '<option value="">-- เลือกเขตสุขภาพ --</option>';
    var hospitalOptionsHtml = '<option value="">-- เลือกโรงพยาบาล / หน่วยงาน --</option>';
    var allProvinces = (moph && Array.isArray(moph.ALL_PROVINCES)) ? moph.ALL_PROVINCES : ['กรุงเทพมหานคร'];

    if (moph && Array.isArray(moph.REGIONS)) {
      moph.REGIONS.forEach(function (reg) {
        var displayLbl = reg.id === 'R13'
          ? 'กรุงเทพมหานคร (กรมการแพทย์ / สำนักการแพทย์ / ศบส. 1–69)'
          : reg.label;
        regionOptionsHtml += '<option value="' + esc(reg.id) + '" ' + (f.region === reg.id ? 'selected' : '') + '>' + esc(displayLbl) + '</option>';
      });

      if (f.region) {
        var groups = moph.getGroupsForRegion(f.region) || [];
        groups.forEach(function (grp) {
          hospitalOptionsHtml += '<optgroup label="' + esc(grp.groupLabel) + '">';
          (grp.items || []).forEach(function (it) {
            hospitalOptionsHtml += '<option value="' + esc(it.name) + '" ' + (f.hospital === it.name ? 'selected' : '') + '>' + esc(it.name) + '</option>';
          });
          hospitalOptionsHtml += '</optgroup>';
        });
        hospitalOptionsHtml += '<optgroup label="หน่วยงานอื่นๆ">' +
          '<option value="' + esc(otherVal) + '" ' + (f.hospital === otherVal ? 'selected' : '') + '>อื่นๆ (ระบุชื่อโรงพยาบาล / หน่วยงานเอง)</option>' +
        '</optgroup>';
      }
    }

    var isOtherHosp = f.hospital === otherVal;
    var autoIntlId = isIntl ? deriveIntlIdSafe(f.email) : '';

    var formFieldsHtml = isIntl
      ? (
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">Full Name (with Title) *</label>' +
            '<input id="inpName" required type="text" class="well-input text-sm" value="' + esc(f.name) + '" autocomplete="off" /></div>' +
          profCardsHtml +
          '<div><label class="block font-medium mb-1" style="color:var(--sub);">Country *</label>' +
            '<input id="inpCountry" required type="text" class="well-input text-sm" value="' + esc(f.country) + '" autocomplete="off" /></div>' +
          '<div><label class="block font-medium mb-1" style="color:var(--sub);">Hospital / Institution *</label>' +
            '<input id="inpHospitalIntl" required type="text" class="well-input text-sm" value="' + esc(f.hospital) + '" autocomplete="off" /></div>' +
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">Clinical Department *</label>' +
            '<input id="inpWorkAreaText" required type="text" class="well-input text-sm" value="' + esc(f.workAreaCustom) + '" autocomplete="off" /></div>' +
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">E-mail *</label>' +
            '<input id="inpEmailIntl" required type="email" class="well-input text-sm" value="' + esc(f.email) + '" autocomplete="off" /></div>' +
          '<div id="autoIntlIdWrap" class="sm:col-span-2 ' + (autoIntlId ? '' : 'hidden') + '">' +
            '<div class="auto-id-box">' +
              '<div class="space-y-0.5">' +
                '<div class="font-mono text-[10px] font-bold uppercase tracking-wider" style="color:var(--ocean-primary);">AUTO-ISSUED LEARNER ID (SAVE FOR NEXT LOGIN)</div>' +
                '<div id="autoIntlIdVal" class="stat-num text-base font-bold" style="color:var(--text);">' + esc(autoIntlId) + '</div>' +
              '</div>' +
              '<button id="btnCopyAutoId" type="button" class="neu-pill !min-h-[34px] !px-3.5 text-xs">📋 Copy ID</button>' +
            '</div>' +
          '</div>'
        )
      : (
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">คำนำหน้า ชื่อ–นามสกุล *</label>' +
            '<input id="inpName" required type="text" class="well-input text-sm" value="' + esc(f.name) + '" autocomplete="off" /></div>' +
          profCardsHtml +
          '<div><label class="block font-medium mb-1" style="color:var(--sub);">เลขที่ใบอนุญาตประกอบวิชาชีพ *</label>' +
            '<input id="inpLicense" required type="text" class="well-input text-sm font-mono" value="' + esc(f.license) + '" autocomplete="off" /></div>' +
          '<div><label class="block font-medium mb-1" style="color:var(--sub);">ปฏิบัติงานด้าน / หอผู้ป่วย *</label>' +
            '<input id="inpWorkAreaText" required type="text" class="well-input text-sm" value="' + esc(f.workAreaCustom) + '" autocomplete="off" /></div>' +
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">เขตสุขภาพ (1–12 และกรุงเทพฯ) *</label>' +
            (moph
              ? '<select id="inpRegion" required class="well-input text-sm">' + regionOptionsHtml + '</select>'
              : '<input id="inpRegionText" required type="text" class="well-input text-sm" value="' + esc(f.region) + '" autocomplete="off" />') +
          '</div>' +
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">โรงพยาบาล / หน่วยงาน *</label>' +
            (moph
              ? '<select id="inpHospitalSelect" required class="well-input text-sm" ' + (!f.region ? 'disabled style="opacity:0.65;"' : '') + '>' + hospitalOptionsHtml + '</select>'
              : '<input id="inpHospitalCustom" required type="text" class="well-input text-sm" value="' + esc(f.hospitalCustom) + '" autocomplete="off" />') +
          '</div>' +
          (moph && isOtherHosp
            ? '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">ระบุชื่อโรงพยาบาล / หน่วยงาน *</label>' +
                '<input id="inpHospitalCustom" required type="text" class="well-input text-sm" value="' + esc(f.hospitalCustom) + '" autocomplete="off" /></div>'
            : '') +
          '<div class="sm:col-span-2"><label class="block font-medium mb-1" style="color:var(--sub);">จังหวัด ' + (isOtherHosp || !moph ? '*' : '(ระบุให้อัตโนมัติ)') + '</label>' +
            (moph && isOtherHosp
              ? '<select id="inpProvinceSelect" required class="well-input text-sm"><option value="">-- เลือกจังหวัด --</option>' +
                  allProvinces.map(function (pv) { return '<option value="' + esc(pv) + '" ' + (f.province === pv ? 'selected' : '') + '>' + esc(pv) + '</option>'; }).join('') +
                '</select>'
              : '<input id="inpProvince" ' + (moph ? 'readonly' : 'required') + ' type="text" class="well-input text-sm font-medium" value="' + esc(f.province) + '" ' + (moph ? 'style="opacity:0.92;cursor:default;"' : '') + ' autocomplete="off" />') +
          '</div>' +
          '<div><label class="block font-medium mb-1" style="color:var(--sub);">เบอร์โทรศัพท์ *</label>' +
            '<input id="inpPhone" required type="tel" class="well-input text-sm font-mono" value="' + esc(f.phone) + '" autocomplete="off" /></div>' +
          '<div><label class="block font-medium mb-1" style="color:var(--sub);">อีเมลสำหรับรับรหัส OTP 6 หลัก *</label>' +
            '<input id="inpEmail" required type="email" class="well-input text-sm" value="' + esc(f.email) + '" autocomplete="off" /></div>'
        );

    return (
      renderGlassHeader({ showBack: true }) +
      '<main class="screen-enter max-w-2xl w-full mx-auto px-4 py-6 space-y-5 pb-16">' +
        '<div class="text-center space-y-1">' +
          '<div class="font-mono text-[10px] uppercase tracking-widest" style="color:var(--teal);">CLINICIAN REGISTRATION • 6-DIGIT OTP VERIFICATION</div>' +
          '<h1 class="serif-emerald-gold text-4xl sm:text-5xl leading-none m-0">' + (isEn ? 'Create Clinician Profile' : 'ลงทะเบียนบุคลากรทางการแพทย์') + '</h1>' +
        '</div>' +
        '<form id="regFormEl" class="liquid-card p-5 sm:p-7 space-y-4">' +
          renderConnectionStatusBar() +
          '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">' +
            formFieldsHtml +
          '</div>' +
          (state.otpStatusMsg ? '<div class="text-xs font-medium px-3.5 py-2.5 rounded-2xl" style="background:' + (state.otpStatusError ? 'rgba(190,18,60,0.10)' : 'rgba(15,118,110,0.10)') + ';color:' + (state.otpStatusError ? 'var(--rose)' : 'var(--teal)') + ';">' + esc(state.otpStatusMsg) + '</div>' : '') +
          (state.otpSent
            ? '<div class="editorial-block space-y-2.5 pt-1" style="border-left-color:var(--teal);">' +
                '<div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium" style="color:var(--teal);">' +
                  '<span>' + (isEn ? ('Enter 6-digit OTP sent to ' + esc(f.email)) : ('กรอกรหัส OTP 6 หลักที่ส่งไปยัง ' + esc(f.email))) + '</span>' +
                  '<button id="btnResendOtp" type="button" class="bg-transparent border-0 text-[11px] underline cursor-pointer font-semibold" style="color:var(--sky);" ' + (state.otpResendSec > 0 || state.otpBusy ? 'disabled' : '') + '>' + (state.otpResendSec > 0 ? (isEn ? ('Resend (' + state.otpResendSec + 's)') : ('ส่งรหัสใหม่ (' + state.otpResendSec + ' วิ)')) : (isEn ? 'Resend OTP' : 'ส่งรหัส OTP ใหม่')) + '</button>' +
                '</div>' +
                '<div class="flex gap-2">' +
                  '<input id="inpOtpCode" type="text" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" class="well-input font-mono text-center tracking-[0.35em] text-base" value="' + esc(state.otpCodeInput) + '" autocomplete="one-time-code" />' +
                  '<button id="btnVerifyOtp" type="button" class="ivory-cta shrink-0 text-xs sm:text-sm" ' + (state.otpVerifyBusy ? 'disabled' : '') + '>' + (state.otpVerifyBusy ? (isEn ? '⏳ Verifying...' : '⏳ กำลังตรวจ...') : (isEn ? 'Verify 6-Digit OTP →' : 'ยืนยัน OTP 6 หลัก →')) + '</button>' +
                '</div>' +
              '</div>'
            : '<div class="flex flex-wrap gap-2.5 pt-2"><button type="submit" id="btnSendOtp" class="ivory-cta flex-1 text-xs sm:text-sm" ' + (state.otpBusy ? 'disabled' : '') + '>' + (state.otpBusy ? (isEn ? '⏳ Sending 6-Digit OTP...' : '⏳ กำลังส่งรหัส OTP 6 หลัก...') : (isEn ? 'Send 6-Digit OTP to Email →' : 'ส่งรหัส OTP 6 หลักทางอีเมล →')) + '</button></div>') +
        '</form>' +
        renderCopyrightAndAdminFooter() +
      '</main>'
    );
  }

  // ==========================================================================
  // 4. SCREEN 3: CALM PEARL CLASSROOM (20 MODULES + DETAILED GUIDE + 24kHz AUDIO)
  // ==========================================================================
  function renderClassroomScreen() {
    var isEn = state.lang === 'en';
    var auth = getAuth();
    var u = state.user || (auth ? auth.getSavedUser() : null) || { name: 'ผู้เรียนคลินิก', license: 'GUEST', completedLessons: [] };
    var meta = auth.getUserProgressMeta(u, { liveConfig: state.liveConfig, remoteExamConfig: state.remoteExamConfig });
    var mods = auth.getMergedModules(state.remoteLessons);
    var activeMod = mods.find(function (m) { return m.id === state.selectedLessonId; }) || mods[0];
    var isModDone = meta.doneArr.indexOf(activeMod.id) !== -1;
    var embedUrl = auth.resolveVideoEmbed(activeMod);
    var passPct = auth.getExamPassPercent(state.remoteExamConfig);
    var aState = audioEngine && typeof audioEngine.getState === 'function' ? audioEngine.getState() : {};
    var isLessonPlaying = Boolean(aState.lessonVoicePlaying);
    var chunkInfo = aState.lessonVoiceChunkInfo || '';

    var overviewTxt = isEn ? (activeMod.overviewEN || activeMod.summaryEN || '') : (activeMod.overviewTH || activeMod.summaryTH || '');
    var speakerTxt = isEn ? (activeMod.speakerEN || '') : (activeMod.speakerTH || '');
    var keyPts = isEn ? (activeMod.keyPointsEN || []) : (activeMod.keyPointsTH || []);
    var bedsideTxt = isEn ? (activeMod.bedsideActionEN || '') : (activeMod.bedsideActionTH || '');
    var examTxt = isEn ? (activeMod.examFocusEN || '') : (activeMod.examFocusTH || '');

    var steps = [
      { n: 1, label: 'Pre-test', done: meta.preDone, locked: false, act: 'pretest' },
      { n: 2, label: meta.isExempt ? (isEn ? 'Onsite 100%' : 'เทียบโอน 100%') : (isEn ? ('20 Mods ' + meta.studyPct + '%') : ('บทเรียน ' + meta.studyPct + '%')), done: meta.studyDone, locked: false, act: 'classroom' },
      { n: 3, label: isEn ? '3D Skill Lab' : 'AI Skill Lab', done: meta.labDone, locked: false, act: 'skilllab' },
      { n: 4, label: 'Post-test ≥' + passPct + '%', done: meta.postDone, locked: !meta.canPosttest, act: 'posttest' },
      { n: 5, label: isEn ? 'Cert & Letter' : 'ใบประกาศฯ/รับรอง', done: meta.canCert, locked: !meta.canCert, act: 'certificate' }
    ];

    return (
      renderGlassHeader({ showBack: false }) +
      '<main class="screen-enter max-w-5xl w-full mx-auto px-4 py-5 space-y-5 pb-16">' +
        (state.liveConfig && state.liveConfig.status === 'live'
          ? '<div class="liquid-card p-4 flex flex-wrap items-center justify-between gap-3" style="border-color:rgba(190,18,60,0.4);">' +
              '<div class="text-xs sm:text-sm"><strong style="color:var(--rose);">🔴 LIVE ON AIR:</strong> ' + esc(state.liveConfig.topic || 'การบรรยายพิเศษ organ cloud 2.0') + '</div>' +
              (state.liveConfig.url ? '<a href="' + esc(state.liveConfig.url) + '" target="_blank" rel="noopener noreferrer" class="ivory-cta !min-h-[36px] !py-1.5 text-xs">รับชมถ่ายทอดสด ↗</a>' : '') +
            '</div>'
          : '') +

        '<section class="liquid-card p-5 space-y-4">' +
          '<div class="flex flex-wrap items-center justify-between gap-3">' +
            '<div>' +
              '<div class="text-[11px] font-semibold uppercase" style="color:var(--ocean-primary);">' + esc(u.professionGroup || 'MDT') + ' • <span class="stat-num">' + esc(u.license || 'GUEST') + '</span> • ' + esc(u.hospital || 'โรงพยาบาลราชวิถี') + '</div>' +
              '<h1 class="font-display text-xl sm:text-2xl font-semibold m-0 mt-0.5">' + esc(u.name || 'ผู้เรียนคลินิก') + '</h1>' +
            '</div>' +
            '<div class="flex flex-wrap gap-2">' +
              '<button id="btnOpenAiMaster" type="button" class="neu-pill !min-h-[40px] text-xs font-semibold" style="color:var(--ocean-primary);">💧 ' + (isEn ? 'Nong Nam AI' : 'ผู้ช่วย AI น้องน้ำ') + '</button>' +
              '<a href="./aiskilllab.html?lang=' + state.lang + '" class="ivory-cta !min-h-[40px] !py-1.5 text-xs">🎭 ' + (isEn ? '3D AI Skill Lab' : 'เข้าห้องฝึก 3 มิติ คุณฌิชา') + '</a>' +
              '<button id="btnLogoutLearner" type="button" class="neu-pill !min-h-[40px] text-xs font-semibold" style="color:var(--rose);border-color:rgba(190,18,60,0.28);">🚪 ' + (isEn ? 'Sign Out' : 'ออกจากระบบ') + '</button>' +
            '</div>' +
          '</div>' +

          // Live Study Hours Accumulator Bar (Reassures learners that time is always counted & saved to Cloud)
          '<div class="study-section-box !p-3.5 flex flex-wrap items-center justify-between gap-2.5">' +
            '<div class="flex items-center gap-2.5 min-w-0">' +
              '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>' +
              '<div class="min-w-0">' +
                '<div class="text-xs font-semibold flex flex-wrap items-center gap-1.5">' +
                  '<span>⏱️ ' + (isEn ? 'Live Study Time Accumulated:' : 'เวลาเรียนสะสมสด:') + '</span>' +
                  '<strong id="liveStudyClockVal" class="stat-num text-sm" style="color:var(--ocean-primary);">' + formatStudyHms(u.studySeconds || 0) + '</strong>' +
                  '<span class="text-[11px] font-mono" style="color:var(--muted);">/ 06:24:00 (<span id="liveStudyTimePct">' + Math.min(100, Math.round(((u.studySeconds || 0) / REQUIRED_STUDY_SECONDS) * 100)) + '%</span>)</span>' +
                '</div>' +
                '<div class="text-[10.5px] leading-snug mt-0.5" style="color:var(--muted);">' +
                  (isEn
                    ? '✓ Auto-counts even when opening video in a new tab & syncs to Cloud (preserved across sign-out/re-login).'
                    : '✓ นับเวลาต่อเนื่องอัตโนมัติแม้กดเปิดวิดีโอไปหน้า/แท็บใหม่ และบันทึกขึ้น Cloud เสมอ (ออกจากระบบเข้าใหม่เวลาไม่หายค่ะ)') +
                '</div>' +
              '</div>' +
            '</div>' +
            (meta.isExempt
              ? '<span class="neu-pill !min-h-[30px] !px-3 text-[11px] is-active">✓ ' + (isEn ? 'Onsite 100% Credit' : 'เทียบโอน Onsite 100%') + '</span>'
              : '<span class="font-mono text-[10.5px] font-semibold px-2.5 py-1 rounded-full" style="background:var(--well);color:var(--ocean-teal);">● AUTO-SAVING CLOUD</span>') +
          '</div>' +

          '<div class="grid grid-cols-2 sm:grid-cols-5 gap-2">' +
            steps.map(function (st) {
              return '<button type="button" data-step-go="' + st.act + '" class="neu-pill !min-h-[44px] text-[11.5px] justify-between px-3 ' + (st.done ? 'is-active' : '') + '" style="' + (st.locked ? 'opacity:0.65;' : '') + '">' +
                '<span><span class="stat-num">' + st.n + '.</span> ' + esc(st.label) + '</span><span>' + (st.done ? '✓' : (st.locked ? '🔒' : '→')) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<section class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">' +
          '<div id="classroomVideoAnchor" class="lg:col-span-7 liquid-card p-5 space-y-4">' +
            '<div class="space-y-1.5">' +
              '<div class="text-[11px] font-semibold uppercase" style="color:var(--ocean-primary);">' + esc(activeMod.unit || ('Module ' + activeMod.id)) + ' • <span class="stat-num">' + activeMod.min + '</span> MIN</div>' +
              '<h2 class="font-display text-lg sm:text-xl font-semibold m-0 leading-snug"><span class="stat-num">' + activeMod.id + '.</span> ' + esc(isEn ? (activeMod.en || activeMod.th) : (activeMod.th || activeMod.en)) + '</h2>' +
              (speakerTxt ? '<div class="text-xs font-medium" style="color:var(--muted);">🎙️ ' + esc(speakerTxt) + '</div>' : '') +
            '</div>' +

            '<div>' +
              '<button id="btnLessonVoice" type="button" class="voice-pill !min-h-[42px] text-xs ' + (isLessonPlaying ? 'is-playing' : '') + '">' +
                '<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
                '<span data-lv-lbl="1">' +
                  (isLessonPlaying
                    ? (isEn ? ('Stop Detailed Audio ' + chunkInfo) : ('หยุดเสียงบรรยายละเอียด ' + chunkInfo))
                    : (isEn ? 'Listen: Full Detailed Lesson Guide (AI 24kHz)' : 'ฟังเสียงบรรยายสรุปบทเรียนอย่างละเอียด (AI 24kHz)')) +
                '</span>' +
              '</button>' +
            '</div>' +

            (embedUrl
              ? '<div class="space-y-2">' +
                  '<div class="w-full aspect-video rounded-2xl overflow-hidden bg-slate-950">' +
                    '<iframe src="' + esc(embedUrl) + '" class="w-full h-full border-0" allow="autoplay; fullscreen" allowfullscreen title="Module Video"></iframe>' +
                  '</div>' +
                  '<div class="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px]" style="color:var(--muted);">' +
                    '<span>⏱️ ' + (isEn ? 'Watching in a new tab keeps counting your study time automatically.' : 'หากกดขยายวิดีโอไปเปิดแท็บใหม่ ระบบยังคงนับเวลาเรียนสะสมให้ต่อเนื่องค่ะ') + '</span>' +
                    '<a id="btnPopoutVideoSafe" href="' + esc(embedUrl) + '" target="_blank" rel="noopener noreferrer" class="font-semibold underline" style="color:var(--ocean-primary);">↗ ' + (isEn ? 'Open Video Fullscreen' : 'เปิดวิดีโอเต็มจอแท็บใหม่') + '</a>' +
                  '</div>' +
                '</div>'
              : '') +

            '<div class="space-y-3 pt-1">' +
              (overviewTxt
                ? '<div class="study-section-box space-y-1.5">' +
                    '<div class="text-[10.5px] uppercase font-semibold tracking-wider" style="color:var(--ocean-primary);">📖 ' + (isEn ? 'COMPREHENSIVE LESSON OVERVIEW' : 'สรุปภาพรวมและสาระสำคัญจากวิดีโอบทเรียน') + '</div>' +
                    '<p class="text-xs sm:text-sm leading-relaxed m-0" style="color:var(--text);">' + esc(overviewTxt) + '</p>' +
                  '</div>'
                : '') +
              (keyPts.length > 0
                ? '<div class="study-section-box space-y-2">' +
                    '<div class="text-[10.5px] uppercase font-semibold tracking-wider" style="color:var(--ocean-primary);">✦ ' + (isEn ? 'KEY CLINICAL LEARNING POINTS' : 'ประเด็นความรู้เจาะลึกที่ต้องเข้าใจ') + '</div>' +
                    '<ul class="m-0 pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed" style="color:var(--sub);">' +
                      keyPts.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') +
                    '</ul>' +
                  '</div>'
                : '') +
              (bedsideTxt
                ? '<div class="study-section-box space-y-1">' +
                    '<div class="text-[10.5px] uppercase font-semibold tracking-wider" style="color:var(--ocean-teal);">🩺 ' + (isEn ? 'BEDSIDE &amp; CLINICAL APPLICATION' : 'แนวทางนำไปประยุกต์ใช้ปฏิบัติงานจริงหน้างาน') + '</div>' +
                    '<p class="text-xs sm:text-sm leading-relaxed m-0" style="color:var(--sub);">' + esc(bedsideTxt) + '</p>' +
                  '</div>'
                : '') +
              (examTxt
                ? '<div class="study-section-box space-y-1" style="border-color:rgba(161,98,7,0.30);">' +
                    '<div class="text-[10.5px] uppercase font-semibold tracking-wider" style="color:var(--gold);">🎯 ' + (isEn ? 'POST-TEST &amp; OSCE FOCUS' : 'จุดเน้นสำคัญออกข้อสอบ Post-test &amp; OSCE') + '</div>' +
                    '<p class="text-xs sm:text-sm leading-relaxed m-0 font-medium" style="color:var(--text);">' + esc(examTxt) + '</p>' +
                  '</div>'
                : '') +
            '</div>' +

            '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t" style="border-color:var(--hairline);">' +
              '<div class="flex flex-wrap gap-2">' +
                (activeMod.documentUrl
                  ? '<a href="' + esc(activeMod.documentUrl) + '" target="_blank" rel="noopener noreferrer" class="neu-pill text-xs">📄 ' + (isEn ? 'Open PDF' : 'เปิดสไลด์ PDF') + ' ↗</a>'
                  : '') +
                '<button id="btnToggleModDone" type="button" class="ivory-cta !min-h-[44px] !py-1.5 text-xs">' +
                  (isModDone ? (isEn ? '✓ Completed (Undo)' : '✓ เรียนจบบทนี้แล้ว') : (isEn ? 'Mark Module Complete ✓' : 'บันทึกว่าเรียนจบบทนี้ ✓')) +
                '</button>' +
              '</div>' +
              '<div class="flex gap-1.5">' +
                '<button id="btnPrevMod" type="button" class="neu-pill !min-h-[40px] text-xs" ' + (activeMod.id <= 1 ? 'disabled' : '') + '>«</button>' +
                '<button id="btnNextMod" type="button" class="neu-pill !min-h-[40px] text-xs" ' + (activeMod.id >= mods.length ? 'disabled' : '') + '>»</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div id="classroomModulesAnchor" class="lg:col-span-5 liquid-card p-4 space-y-2 max-h-[680px] overflow-y-auto">' +
            '<div class="flex items-center justify-between px-1 pb-1">' +
              '<span class="text-[11px] font-semibold uppercase" style="color:var(--ocean-primary);">20 CLINICAL MODULES</span>' +
              '<span class="stat-num text-[12px]" style="color:var(--ocean-primary);">' + meta.doneArr.length + '/20 (' + meta.studyPct + '%)</span>' +
            '</div>' +
            mods.map(function (m) {
              var done = meta.doneArr.indexOf(m.id) !== -1;
              var isSel = m.id === activeMod.id;
              return '<button type="button" data-pick-mod="' + m.id + '" class="mod-list-btn w-full text-left px-3.5 py-2.5 rounded-2xl text-xs flex items-center justify-between gap-2 cursor-pointer ' + (isSel ? 'is-selected' : '') + '">' +
                '<span class="truncate"><strong class="stat-num mr-2" style="color:var(--ocean-primary);">' + String(m.id).padStart(2, '0') + '</strong>' + esc(isEn ? (m.en || m.th) : (m.th || m.en)) + '</span>' +
                '<span class="stat-num text-[11px] shrink-0" style="color:' + (done ? 'var(--ocean-primary)' : 'var(--muted)') + ';">' + (done ? '✓' : (m.min + 'm')) + '</span>' +
              '</button>';
            }).join('') +
          '</div>' +
        '</section>' +
        renderCopyrightAndAdminFooter() +
      '</main>'
    );
  }

  // ==========================================================================
  // 5. SCREEN 4: UNIFIED 40-QUESTION KPI EXAM & CLINICAL RATIONALE RESULT
  // ==========================================================================
  function getExamOptionInlineStyle(isPicked) {
    if (isPicked) {
      return 'background:linear-gradient(135deg,rgba(14,165,233,0.16) 0%,rgba(20,184,166,0.18) 100%);border:1.5px solid rgba(14,165,233,0.72);box-shadow:0 0 0 1.5px rgba(14,165,233,0.42),0 8px 22px -6px rgba(14,184,166,0.28);';
    }
    return '';
  }

  function getExamJumpBtnStyle(isAns, isMis) {
    if (isMis) return 'border-color:rgba(190,18,60,0.65);background:rgba(190,18,60,0.14);color:var(--rose,#be123c);';
    if (isAns) return 'border-color:var(--ocean-border);background:var(--ocean-tint);color:var(--ocean-primary);';
    return '';
  }

  function renderExamScreen(examType) {
    var isPost = examType === 'posttest';
    var isEn = state.lang === 'en';
    var auth = getAuth();
    var bank = auth.getExamBank(examType, state.remoteExamConfig);
    var passPct = auth.getExamPassPercent(state.remoteExamConfig);
    var answeredCnt = 0;
    for (var k = 0; k < bank.length; k++) {
      if (state.examAnswers[k] !== undefined) answeredCnt += 1;
    }
    var progressPct = Math.round((answeredCnt / Math.max(1, bank.length)) * 100);
    var letters = isEn ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];
    var missingArr = Array.isArray(state.examUnansweredAlert) ? state.examUnansweredAlert : [];

    return (
      renderGlassHeader({ showBack: true }) +
      '<main class="screen-enter max-w-3xl w-full mx-auto px-4 py-6 space-y-5 pb-20">' +
        '<div class="text-center space-y-1">' +
          '<div class="text-[10.5px] font-semibold uppercase tracking-widest" style="color:var(--ocean-primary,#0284c7);">' +
            (isPost
              ? ('STEP 4 • POST-TEST (≥ ' + passPct + '%) • ' + bank.length + ' ' + (isEn ? 'QUESTIONS' : 'ข้อ'))
              : ('STEP 1 • PRE-TEST • ' + bank.length + ' ' + (isEn ? 'QUESTIONS' : 'ข้อ'))) +
          '</div>' +
          '<h1 class="serif-emerald-gold text-3xl sm:text-5xl leading-tight m-0">' + (isPost ? (isEn ? 'Post-Test Assessment' : 'แบบทดสอบหลังเรียน (Post-test)') : (isEn ? 'Pre-Test Assessment' : 'แบบทดสอบก่อนเรียน (Pre-test)')) + '</h1>' +
          '<p class="text-xs sm:text-sm m-0" style="color:var(--sub,#334155);">' +
            (isEn
              ? ('Answered <span id="examAnsweredCnt" class="stat-num">' + answeredCnt + '</span> / <span class="stat-num">' + bank.length + '</span> questions')
              : ('ตอบแล้ว <span id="examAnsweredCnt" class="stat-num">' + answeredCnt + '</span> / <span class="stat-num">' + bank.length + '</span> ข้อ')) +
          '</p>' +
        '</div>' +

        '<section class="liquid-card p-4 space-y-3">' +
          '<div class="h-2 rounded-full overflow-hidden" style="background:var(--well);"><div id="examProgressBar" class="h-full rounded-full transition-all duration-300" style="width:' + progressPct + '%;background:linear-gradient(90deg,#0284c7,#06b6d4,#14b8a6);"></div></div>' +
          '<div id="examJumpGrid" class="flex flex-wrap gap-1.5 justify-center">' +
            bank.map(function (_, idx) {
              var isAns = state.examAnswers[idx] !== undefined;
              var isMis = missingArr.indexOf(idx) !== -1;
              return '<button id="examJump_' + idx + '" type="button" data-exam-jump="' + idx + '" class="neu-pill stat-num !min-h-[30px] !w-9 !p-0 text-[11px]" style="' + getExamJumpBtnStyle(isAns, isMis) + '">' + String(idx + 1).padStart(2, '0') + '</button>';
            }).join('') +
          '</div>' +
        '</section>' +

        '<div id="examQuestionsWrap" class="space-y-4">' +
          bank.map(function (item, idx) {
            var opts = isEn ? item.optionsEN : item.optionsTH;
            var picked = state.examAnswers[idx];
            var isMis = missingArr.indexOf(idx) !== -1;
            return '<article id="examCard_' + idx + '" class="liquid-card p-5 space-y-3" style="' + (isMis ? 'border-color:rgba(190,18,60,0.65);' : '') + '">' +
              '<div class="exam-q-text text-sm sm:text-[15px] font-medium leading-relaxed"><strong class="stat-num mr-1.5" style="color:var(--ocean-primary,#0284c7);">' + (idx + 1) + '.</strong>' + esc(isEn ? item.qEN : item.qTH) + '</div>' +
              '<div class="space-y-2">' +
                opts.map(function (op, oi) {
                  var isPicked = picked === oi;
                  return '<button type="button" data-exam-pick="' + idx + ':' + oi + '" aria-pressed="' + (isPicked ? 'true' : 'false') + '" class="exam-opt-btn w-full text-left px-4 py-3 rounded-2xl text-xs sm:text-sm flex items-start justify-between gap-2 ' + (isPicked ? 'is-selected' : '') + '" style="' + getExamOptionInlineStyle(isPicked) + '">' +
                    '<span class="exam-opt-text leading-relaxed"><strong class="stat-num mr-2" style="color:var(--ocean-primary,#0284c7);">' + (letters[oi] || 'A') + '.</strong>' + esc(op) + '</span>' +
                    '<span data-pick-check="1" class="stat-num font-bold shrink-0" style="color:var(--ocean-primary,#0284c7);">' + (isPicked ? '✓' : '') + '</span>' +
                  '</button>';
                }).join('') +
              '</div>' +
            '</article>';
          }).join('') +
        '</div>' +

        '<button id="btnSubmitExam" type="button" class="ivory-cta w-full py-4 text-sm sm:text-base">✅ ' + (isPost ? (isEn ? 'Submit Post-Test & Grade →' : 'ส่งคำตอบ Post-test และตรวจเฉลยคลินิก →') : (isEn ? 'Submit Pre-Test →' : 'ส่งคำตอบ Pre-test →')) + '</button>' +
      '</main>'
    );
  }

  function updateExamChoiceUi(root, qi, optIdx, totalCount) {
    var card = root.querySelector('#examCard_' + qi);
    if (card) {
      card.style.borderColor = '';
      card.querySelectorAll('[data-exam-pick]').forEach(function (btn) {
        var parts = String(btn.getAttribute('data-exam-pick') || '').split(':');
        var oi = parseInt(parts[1], 10);
        var isPicked = oi === optIdx;
        btn.classList.toggle('is-selected', isPicked);
        btn.setAttribute('aria-pressed', isPicked ? 'true' : 'false');
        btn.setAttribute('style', getExamOptionInlineStyle(isPicked));
        var chk = btn.querySelector('[data-pick-check]');
        if (chk) chk.textContent = isPicked ? '✓' : '';
      });
    }

    var jumpBtn = root.querySelector('#examJump_' + qi);
    if (jumpBtn) {
      jumpBtn.setAttribute('style', getExamJumpBtnStyle(true, false));
    }

    var answeredCnt = 0;
    for (var k = 0; k < totalCount; k++) {
      if (state.examAnswers[k] !== undefined) answeredCnt += 1;
    }
    var pctDone = Math.round((answeredCnt / Math.max(1, totalCount)) * 100);
    var cntEl = root.querySelector('#examAnsweredCnt');
    if (cntEl) cntEl.textContent = String(answeredCnt);
    var barEl = root.querySelector('#examProgressBar');
    if (barEl) barEl.style.width = pctDone + '%';
  }

  function renderExamResultScreen() {
    var res = state.examResult;
    if (!res) return renderClassroomScreen();
    var isEn = state.lang === 'en';
    var isPost = res.examType === 'posttest';
    var letters = isEn ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];
    var items = Array.isArray(res.itemResults) ? res.itemResults : [];
    var shown = state.examReviewFilter === 'wrong' ? items.filter(function (it) { return !it.isCorrect; }) : items;
    var domKeys = Object.keys(res.domainBreakdown || {});
    var prePct = (state.user && Number.isFinite(Number(state.user.pretestPercent))) ? Number(state.user.pretestPercent) : null;
    var kpiGain = (isPost && prePct !== null) ? (res.pct - prePct) : null;

    return (
      renderGlassHeader({ showBack: true }) +
      '<main class="screen-enter max-w-4xl w-full mx-auto px-4 py-6 space-y-5 pb-20">' +
        '<section class="liquid-card p-6 text-center space-y-3">' +
          '<div class="inline-flex px-3.5 py-1 rounded-full font-mono text-[10.5px] font-bold uppercase" style="background:' + (isPost ? (res.passed ? 'rgba(5,150,105,0.14)' : 'rgba(190,18,60,0.14)') : 'var(--ocean-tint)') + ';color:' + (isPost ? (res.passed ? '#059669' : 'var(--rose,#be123c)') : 'var(--ocean-primary,#0284c7)') + ';">' +
            (isPost ? (res.passed ? '✓ PASSED' : '↺ REVIEW & RETAKE') : '✓ PRE-TEST RECORDED') +
          '</div>' +
          '<h1 class="serif-emerald-gold stat-num text-5xl sm:text-6xl leading-none m-0">' + res.pct + '%</h1>' +
          '<p class="text-sm m-0" style="color:var(--sub);">' +
            (isEn ? 'Score: ' : 'คะแนนที่ได้ ') + '<strong class="stat-num">' + res.scoreStr + '</strong>' +
            (isPost ? (' (' + (isEn ? 'Pass ≥ ' : 'เกณฑ์ผ่าน ≥ ') + res.passPercent + '%)') : '') +
          '</p>' +
          (kpiGain !== null
            ? '<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold stat-num" style="background:var(--ocean-tint);border:1px solid var(--ocean-border);color:var(--ocean-primary);">' +
                '📈 KPI Learning Gain: Pre ' + prePct + '% → Post ' + res.pct + '% (' + (kpiGain >= 0 ? '+' : '') + kpiGain + '%)' +
              '</div>'
            : '') +
          '<div class="flex flex-wrap items-center justify-center gap-2.5 pt-2">' +
            (isPost && res.passed
              ? '<button id="btnResultNextStep" type="button" class="ai-prism-cta">🏆 ' + (isEn ? 'Claim QR Certificate & A4 Letter →' : 'รับใบประกาศนียบัตร QR และหนังสือรับรอง A4 →') + '</button>'
              : '<button id="btnResultNextStep" type="button" class="ivory-cta">📚 ' + (isEn ? 'Continue to Classroom →' : 'เข้าสู่ห้องเรียน 20 บทเรียน →') + '</button>') +
            (isPost && !res.passed ? '<button id="btnRetakePosttest" type="button" class="neu-pill !min-h-[46px] px-5 text-xs" style="color:var(--ocean-primary);">↺ ' + (isEn ? 'Retake Post-Test' : 'สอบ Post-test ใหม่') + '</button>' : '') +
          '</div>' +
        '</section>' +

        (domKeys.length ? '<section class="liquid-card p-5 space-y-3"><div class="text-xs font-semibold uppercase" style="color:var(--ocean-primary,#0284c7);">📊 ' + (isEn ? 'COMPETENCY DOMAINS' : 'ผลคะแนนแยกตามโดเมนสมรรถนะ') + '</div><div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' + domKeys.map(function (dom) { var d = res.domainBreakdown[dom], dp = Math.round((d.correct / Math.max(1, d.total)) * 100); return '<div class="study-section-box space-y-1"><div class="flex justify-between text-xs font-medium"><span class="truncate">' + esc(dom) + '</span><strong class="stat-num">' + dp + '%</strong></div><div class="h-1.5 rounded-full overflow-hidden" style="background:rgba(15,23,42,0.08);"><div class="h-full rounded-full" style="width:' + dp + '%;background:linear-gradient(90deg,#0284c7,#14b8a6);"></div></div></div>'; }).join('') + '</div></section>' : '') +

        '<section class="liquid-card p-5 space-y-3">' +
          '<div class="flex flex-wrap items-center justify-between gap-2"><div class="text-xs font-semibold uppercase" style="color:var(--ocean-primary,#0284c7);">📖 ' + (isEn ? 'CLINICAL RATIONALES &amp; REFERENCES' : 'เฉลยเหตุผลทางคลินิกและแหล่งอ้างอิงสากล') + '</div><div class="flex gap-1.5"><button type="button" data-rev-filter="all" class="neu-pill !min-h-[30px] text-[11px] ' + (state.examReviewFilter === 'all' ? 'is-active' : '') + '">All (' + items.length + ')</button><button type="button" data-rev-filter="wrong" class="neu-pill !min-h-[30px] text-[11px] ' + (state.examReviewFilter === 'wrong' ? 'is-active' : '') + '">Missed (' + (items.length - res.correct) + ')</button></div></div>' +
          shown.map(function (it) {
            var opts = isEn ? (it.optionsEN || []) : (it.optionsTH || []);
            return '<article class="study-section-box space-y-1.5 text-xs"><div class="flex justify-between"><span class="stat-num font-bold" style="color:' + (it.isCorrect ? '#059669' : 'var(--rose,#be123c)') + ';">' + (it.isCorrect ? '✓ ถูก' : '✕ ผิด') + ' • ข้อที่ ' + (it.index + 1) + '</span><button type="button" data-review-mod="' + it.moduleId + '" class="neu-pill !min-h-[26px] !px-2.5 text-[10.5px]">' + (isEn ? ('Review Lesson ' + it.moduleId + ' ↗') : ('ทบทวนบทที่ ' + it.moduleId + ' ↗')) + '</button></div><div class="font-medium">' + esc(isEn ? it.qEN : it.qTH) + '</div><div style="color:var(--ocean-primary,#0284c7);"><strong>' + (isEn ? 'Answer: ' : 'เฉลย: ') + '</strong>' + (letters[it.answer] || '') + '. ' + esc(opts[it.answer] || '') + '</div><div style="color:var(--sub);">💡 ' + esc(isEn ? (it.explainEN || it.explainTH) : (it.explainTH || it.explainEN)) + '</div>' + (it.reference ? '<div class="font-mono text-[10px]" style="color:var(--muted);">Ref: ' + esc(it.reference) + '</div>' : '') + '</article>';
          }).join('') +
        '</section>' +
      '</main>'
    );
  }

  // ==========================================================================
  // 6. SCREEN 5: CSAT 5-STAR + QR DIGITAL CERTIFICATE & OFFICIAL A4 LETTER
  // ==========================================================================
  function drawCertificateNow() {
    var cv = document.getElementById('certCanvasEl');
    if (!cv || !state.user) return;
    var suite = getCertSuite();
    if (suite && typeof suite.drawCertificateCanvas === 'function') {
      suite.drawCertificateCanvas(cv, state.user, { lang: state.lang, certTemplate: state.certTemplate, cneuConfig: state.cneuConfig });
      return;
    }
    cv.width = 1400; cv.height = 990;
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#f8fafd'; ctx.fillRect(0, 0, 1400, 990);
    ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 5; ctx.strokeRect(36, 36, 1328, 918);
    ctx.textAlign = 'center'; ctx.fillStyle = '#0f172a'; ctx.font = '600 50px sans-serif';
    ctx.fillText(state.user.name || 'Clinician', 700, 380);
  }

  function renderCertificateScreen() {
    var isEn = state.lang === 'en';
    var auth = getAuth();
    var suite = getCertSuite();
    var u = state.user || (auth ? auth.getSavedUser() : null) || { name: 'ผู้เรียนคลินิก', license: 'GUEST', professionGroup: 'พยาบาล' };
    state.user = u;
    if (suite && typeof suite.ensureCertificateRecord === 'function') suite.ensureCertificateRecord(u);
    else if (!u.certificateCode) { u.certificateCode = 'RJC-2027-' + Date.now().toString(36).slice(-5).toUpperCase(); u.certificateClaimed = true; u.certificateIssuedAt = new Date().toISOString(); }

    var csatDone = Number(u.satisfactionScore || 0) >= 1;
    var csatHtml = (suite && typeof suite.renderCsatSurveyHtml === 'function')
      ? suite.renderCsatSurveyHtml(u, state.lang)
      : ('<section class="liquid-card p-5 space-y-3 no-print"><div class="flex flex-wrap items-center justify-between gap-2"><div class="text-xs sm:text-sm font-semibold">' + (isEn ? 'Rate 1–5 to unlock documents' : 'ประเมินความพึงพอใจ (1–5 ดาว) เพื่อปลดล็อกเอกสาร') + '</div><div class="flex gap-1.5">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-csat-star="' + n + '" class="neu-pill stat-num !min-h-[38px] !w-10 !p-0 ' + (Number(u.satisfactionScore || 0) >= n ? 'is-active' : '') + '">' + (Number(u.satisfactionScore || 0) >= n ? '★' : '☆') + '</button>'; }).join('') + '</div></div><div class="flex gap-2"><input id="inpCsatComment" type="text" class="well-input !min-h-[42px] text-xs flex-1" value="' + esc(u.csatComment || '') + '" placeholder="' + (isEn ? 'Optional feedback...' : 'ข้อเสนอแนะเพิ่มเติม...') + '" /><button id="btnSaveCsat" type="button" class="ivory-cta !min-h-[42px] !py-1.5 text-xs shrink-0">' + (isEn ? 'Save & Unlock ✓' : 'บันทึกและปลดล็อก ✓') + '</button></div></section>');

    var letterHtml = (suite && typeof suite.renderOfficialLetterHtml === 'function')
      ? suite.renderOfficialLetterHtml(u, { lang: state.lang, certTemplate: state.certTemplate, cneuConfig: state.cneuConfig })
      : ('<article class="bg-white text-slate-900 rounded-2xl p-8 max-w-[794px] mx-auto space-y-4 border border-slate-200"><h2 class="text-xl font-bold text-teal-800 m-0">' + (isEn ? 'Official Confirmation Letter (A4)' : 'หนังสือรับรองการผ่านการอบรม (A4)') + '</h2><p class="text-sm">ขอรับรองว่า <strong>' + esc(u.name) + '</strong> (' + esc(u.license || '') + ') ได้ผ่านการอบรมครบ 5 ขั้นตอน • รหัสตรวจสอบ: <strong class="stat-num">' + esc(u.certificateCode) + '</strong></p></article>');

    return (
      renderGlassHeader({ showBack: true }) +
      '<main class="screen-enter max-w-4xl w-full mx-auto px-4 py-6 space-y-5 pb-20">' +
        '<div class="flex flex-wrap items-center justify-between gap-2 no-print">' +
          '<div>' +
            '<div class="font-mono text-[10px] uppercase" style="color:var(--teal);">STEP 5 • BILINGUAL QR CERTIFICATE &amp; OFFICIAL A4 LETTER</div>' +
            '<h1 class="serif-emerald-gold text-3xl sm:text-4xl leading-none m-0">' + (isEn ? 'Certificate &amp; Confirmation Letter' : 'ใบประกาศนียบัตร &amp; หนังสือรับรอง A4') + '</h1>' +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button id="btnTabCert" type="button" class="neu-pill text-xs ' + (state.certDocTab === 'cert' ? 'is-active' : '') + '">🏆 ' + (isEn ? '1. QR Certificate' : '1. ใบประกาศนียบัตร') + '</button>' +
            '<button id="btnTabLetter" type="button" class="neu-pill text-xs ' + (state.certDocTab === 'letter' ? 'is-active' : '') + '">📄 ' + (isEn ? '2. A4 Letter' : '2. หนังสือรับรอง A4') + '</button>' +
          '</div>' +
        '</div>' +
        (!csatDone ? csatHtml : '') +
        '<div class="flex flex-wrap items-center justify-end gap-2 no-print">' +
          (state.certDocTab === 'cert' ? '<button id="btnDownloadCertPng" type="button" class="ivory-cta !min-h-[40px] !py-1.5 text-xs" ' + (!csatDone ? 'disabled' : '') + '>⬇ ' + (isEn ? 'Download PNG' : 'ดาวน์โหลดไฟล์ PNG') + '</button>' : '') +
          '<button id="btnPrintCert" type="button" class="neu-pill text-xs font-semibold" style="color:var(--ocean-primary);" ' + (!csatDone ? 'disabled' : '') + '>🖨️ ' + (isEn ? 'Print / Save PDF' : 'พิมพ์ / บันทึก PDF') + '</button>' +
        '</div>' +
        (state.certDocTab === 'cert'
          ? '<div class="liquid-card p-3 sm:p-4"><canvas id="certCanvasEl" class="w-full h-auto rounded-2xl block"></canvas></div>'
          : '<div class="liquid-card p-3 sm:p-5">' + letterHtml + '</div>') +
      '</main>'
    );
  }

  // ==========================================================================
  // 7. ASYNC ACTIONS (CLOUD SYNC, LOGIN CHECK, OTP & RENDER LOOP)
  // ==========================================================================
  async function syncCloudNow() {
    var auth = getAuth();
    if (!auth) return;
    var res = await auth.pullCloudConfigAndUser(state.user);
    if (res.remoteLessons) state.remoteLessons = res.remoteLessons;
    if (res.liveConfig) state.liveConfig = res.liveConfig;
    if (res.certTemplate) state.certTemplate = res.certTemplate;
    if (res.cneuConfig) state.cneuConfig = res.cneuConfig;
    if (res.remoteExamConfig) state.remoteExamConfig = res.remoteExamConfig;
    if (res.mergedUser) state.user = res.mergedUser;
    if (['classroom', 'pretest', 'posttest', 'certificate'].indexOf(state.screen) !== -1) renderApp();
  }

  async function runConnectionCheck(showFeedback) {
    var auth = getAuth();
    if (state.conn.checking) return;
    state.conn.checking = true;
    if (state.screen === 'login' || state.screen === 'register') renderApp();

    var nextConn = { checking: false, checked: true, workerOk: false, workerMs: 0, firestoreOk: null, detail: '' };
    if (auth && typeof auth.checkSystemConnections === 'function') {
      try {
        var r = await auth.checkSystemConnections();
        if (r && typeof r === 'object') {
          nextConn = Object.assign(nextConn, r, { checking: false, checked: true });
        }
      } catch (_) {}
    } else {
      var gwUrl = ((global.RJCLOUD_CONFIG && global.RJCLOUD_CONFIG.gatewayUrl) || 'https://organ-cloud-api.jiravut-rj.workers.dev').replace(/\/+$/, '');
      var t0 = performance.now();
      try {
        var res = await fetch(gwUrl + '/health', { method: 'GET', cache: 'no-store' });
        nextConn.workerMs = Math.round(performance.now() - t0);
        nextConn.workerOk = Boolean(res && res.ok);
      } catch (_) {
        nextConn.workerOk = false;
      }
    }

    state.conn = nextConn;
    if (showFeedback) {
      showToast(state.conn.workerOk
        ? (state.lang === 'en' ? ('✓ OTP Gateway connected (' + (state.conn.workerMs || 0) + ' ms)') : ('✓ เชื่อมต่อระบบส่ง OTP สำเร็จ (' + (state.conn.workerMs || 0) + ' ms)'))
        : (state.lang === 'en' ? '⚠️ Worker unavailable — Apps Script failover ready.' : '⚠️ Worker หลักขัดข้องชั่วคราว — สลับใช้ Apps Script สำรองอัตโนมัติค่ะ'));
    }
    if (state.screen === 'login' || state.screen === 'register') renderApp();
  }

  function startOtpResendCountdown() {
    clearInterval(otpResendTimer);
    state.otpResendSec = 60;
    otpResendTimer = setInterval(function () {
      state.otpResendSec = Math.max(0, state.otpResendSec - 1);
      var btn = document.getElementById('btnResendOtp');
      if (btn) {
        btn.disabled = state.otpResendSec > 0 || state.otpBusy;
        btn.textContent = state.otpResendSec > 0
          ? (state.lang === 'en' ? ('Resend (' + state.otpResendSec + 's)') : ('ส่งรหัสใหม่ (' + state.otpResendSec + ' วิ)'))
          : (state.lang === 'en' ? 'Resend OTP' : 'ส่งรหัส OTP ใหม่');
      }
      if (state.otpResendSec <= 0) clearInterval(otpResendTimer);
    }, 1000);
  }

  var lastRenderedScreen = '';

  function renderApp() {
    syncBackdropMode();
    if (lastRenderedScreen && lastRenderedScreen !== state.screen) {
      var media = getMedia();
      if (media && typeof media.playPageTransitionSound === 'function') {
        media.playPageTransitionSound();
      }
    }
    lastRenderedScreen = state.screen;
    var root = document.getElementById('appRoot');
    if (!root) return;

    if (state.screen === 'gate') root.innerHTML = renderWelcomeGateScreen();
    else if (state.screen === 'welcome') root.innerHTML = renderWelcomeScreen();
    else if (state.screen === 'login') root.innerHTML = renderLoginCheckScreen();
    else if (state.screen === 'register') root.innerHTML = renderRegisterScreen();
    else if (state.screen === 'classroom') root.innerHTML = renderClassroomScreen();
    else if (state.screen === 'pretest') root.innerHTML = renderExamScreen('pretest');
    else if (state.screen === 'posttest') root.innerHTML = renderExamScreen('posttest');
    else if (state.screen === 'exam_result') root.innerHTML = renderExamResultScreen();
    else if (state.screen === 'certificate') root.innerHTML = renderCertificateScreen();

    bindEvents(root);
    syncLiveStudyTimer();
    if (audioEngine) audioEngine.syncHeaderVoiceUi();

    if (state.screen === 'certificate') {
      drawCertificateNow();
      var auth = getAuth();
      if (auth) {
        auth.ensureQrGenerator().then(function (ok) {
          if (ok && state.screen === 'certificate') {
            if (state.certDocTab === 'cert') drawCertificateNow();
            else renderApp();
          }
        });
      }
    }
    if ((state.screen === 'login' || state.screen === 'register') && !state.conn.checked && !state.conn.checking) {
      runConnectionCheck(false);
    }
  }

  // ==========================================================================
  // 8. EVENT BINDINGS
  // ==========================================================================
  function bindEvents(root) {
    var isEn = state.lang === 'en';
    var auth = getAuth();

    root.querySelectorAll('[data-set-lang]').forEach(function (b) { b.addEventListener('click', function () { setLanguage(b.getAttribute('data-set-lang')); }); });
    var tBtn = root.querySelector('#btnThemeSwitch'); if (tBtn) tBtn.addEventListener('click', toggleTheme);
    var gpuBtn = root.querySelector('#btnGpuTier'); if (gpuBtn) gpuBtn.addEventListener('click', function () { if (cosmosEngine) cosmosEngine.cycleTier(); });
    var hvBtn = root.querySelector('#btnHeaderKeynoteVoice'); if (hvBtn) hvBtn.addEventListener('click', function () { if (audioEngine) audioEngine.triggerKeynoteVoiceSync(state.lang, false); });
    var ipBtn = root.querySelector('#btnLearnIpNotice'); if (ipBtn) ipBtn.addEventListener('click', openLearnIpModal);
    var connBtn = root.querySelector('#btnCheckConn'); if (connBtn) connBtn.addEventListener('click', function () { runConnectionCheck(true); });
    var backBtn = root.querySelector('#btnNavBack');
    if (backBtn) backBtn.addEventListener('click', function () {
      if (state.screen === 'register') state.screen = 'login';
      else if (state.screen === 'login') state.screen = 'welcome';
      else state.screen = state.user ? 'classroom' : 'welcome';
      renderApp();
    });

    if (state.screen === 'gate') {
      var ev = root.querySelector('#btnGateEnterVoice');
      if (ev) ev.addEventListener('click', function () { if (cosmosEngine) cosmosEngine.triggerWarp(); state.screen = 'welcome'; renderApp(); if (audioEngine) audioEngine.triggerKeynoteVoiceSync(state.lang, true); });
      var es = root.querySelector('#btnGateEnterSilent');
      if (es) es.addEventListener('click', function () { if (cosmosEngine) cosmosEngine.triggerWarp(); state.screen = 'welcome'; renderApp(); });
      return;
    }

    if (state.screen === 'welcome') {
      var lb = root.querySelector('#btnGoLoginCheck');
      if (lb) lb.addEventListener('click', function () { stopVoices(); state.screen = 'login'; renderApp(); });
      return;
    }

    if (state.screen === 'login') {
      var ci = root.querySelector('#inpLoginCred'); if (ci) ci.addEventListener('input', function () { state.loginInput = ci.value; });
      var lf = root.querySelector('#loginCheckForm');
      if (lf) lf.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        var val = String(state.loginInput || '').trim();
        if (!val) { showToast(isEn ? 'Please enter your email.' : 'กรุณากรอกเลขที่ใบอนุญาตค่ะ'); return; }
        state.loginBusy = true; renderApp();
        var res = await auth.lookupEligibleUser({ rawCredential: val, lang: state.lang });
        state.loginBusy = false;
        if (res.foundUser) {
          state.user = res.foundUser;
          auth.saveUserLocalAndCloud(res.foundUser, false);
          syncCloudNow();
          var m = auth.getUserProgressMeta(res.foundUser, { liveConfig: state.liveConfig, remoteExamConfig: state.remoteExamConfig });
          state.screen = m.preDone ? 'classroom' : 'pretest';
          state.examAnswers = {};
          showToast(isEn ? ('Welcome back, ' + res.foundUser.name) : ('ตรวจสอบสิทธิ์ผ่าน ยินดีต้อนรับค่ะ ' + res.foundUser.name));
        } else {
          state.regMode = isEn ? 'intl' : 'thai';
          state.regForm = createBlankRegForm();
          if (isEn) state.regForm.email = val; else state.regForm.license = res.lookupId;
          state.otpSent = false; state.otpStatusMsg = ''; state.screen = 'register';
          showToast(isEn ? 'New clinician — please complete registration.' : 'ยังไม่พบเลขที่ใบอนุญาตนี้ในระบบ กรุณาลงทะเบียนครั้งแรกค่ะ');
        }
        renderApp();
      });
      var rl = root.querySelector('#btnResumeLocalSaved');
      if (rl) rl.addEventListener('click', function () { var u = auth.getSavedUser(); if (u) { state.user = u; state.screen = 'classroom'; syncCloudNow(); renderApp(); } });
      var gn = root.querySelector('#btnGoNewRegister');
      if (gn) gn.addEventListener('click', function () {
        state.regMode = isEn ? 'intl' : 'thai';
        state.regForm = createBlankRegForm();
        state.otpSent = false;
        state.otpStatusMsg = '';
        state.screen = 'register';
        renderApp();
      });
      var sw = root.querySelector('#btnSwapLoginLang');
      if (sw) sw.addEventListener('click', function () { state.loginInput = ''; setLanguage(isEn ? 'th' : 'en'); });
      return;
    }

    if (state.screen === 'register') {
      var moph = getMophDir();
      var otherVal = (moph && moph.OTHER_VALUE) ? moph.OTHER_VALUE : '__OTHER__';
      var isIntlMode = state.regMode === 'intl' || isEn;

      var bv = function (id, k) {
        var el = root.querySelector('#' + id);
        if (el) el.addEventListener('input', function () { state.regForm[k] = el.value; });
      };
      bv('inpName', 'name');
      bv('inpLicense', 'license');
      bv('inpCountry', 'country');
      bv('inpHospitalIntl', 'hospital');
      bv('inpHospitalCustom', 'hospitalCustom');
      bv('inpWorkAreaText', 'workAreaCustom');
      bv('inpRegionText', 'region');
      bv('inpProvince', 'province');
      bv('inpPhone', 'phone');
      bv('inpEmail', 'email');

      // Live auto-issue Learner ID when International clinician enters E-mail (in-place DOM update)
      var emIntlEl = root.querySelector('#inpEmailIntl');
      if (emIntlEl) {
        emIntlEl.addEventListener('input', function () {
          state.regForm.email = emIntlEl.value;
          var newId = deriveIntlIdSafe(emIntlEl.value);
          var wrap = root.querySelector('#autoIntlIdWrap');
          var valEl = root.querySelector('#autoIntlIdVal');
          if (wrap && valEl) {
            if (newId) {
              valEl.textContent = newId;
              wrap.classList.remove('hidden');
            } else {
              valEl.textContent = '';
              wrap.classList.add('hidden');
            }
          }
        });
      }

      var copyIdBtn = root.querySelector('#btnCopyAutoId');
      if (copyIdBtn) {
        copyIdBtn.addEventListener('click', function () {
          var liveId = deriveIntlIdSafe(state.regForm.email);
          if (!liveId) return;
          copyTextSafe(liveId);
          showToast('✓ Copied Learner ID: ' + liveId);
        });
      }

      // Profession Group Cards Selection (in-place highlight update)
      root.querySelectorAll('[data-pick-prof]').forEach(function (cardBtn) {
        cardBtn.addEventListener('click', function () {
          var picked = cardBtn.getAttribute('data-pick-prof') || '';
          state.regForm.professionGroup = picked;
          root.querySelectorAll('[data-pick-prof]').forEach(function (b) {
            var act = b.getAttribute('data-pick-prof') === picked;
            b.classList.toggle('is-selected', act);
            b.setAttribute('aria-checked', act ? 'true' : 'false');
          });
        });
      });

      // Health Region 1–12 & Bangkok Dropdown
      var regSel = root.querySelector('#inpRegion');
      if (regSel) {
        regSel.addEventListener('change', function () {
          state.regForm.region = regSel.value;
          state.regForm.hospital = '';
          state.regForm.hospitalCustom = '';
          state.regForm.province = regSel.value === 'R13' ? 'กรุงเทพมหานคร' : '';
          renderApp();
        });
      }

      // Hospital Dropdown -> Auto-Fill Province immediately from thailand-hospitals-moph.js
      var hospSel = root.querySelector('#inpHospitalSelect');
      if (hospSel) {
        hospSel.addEventListener('change', function () {
          var hv = hospSel.value;
          state.regForm.hospital = hv;
          if (!hv) {
            state.regForm.hospitalCustom = '';
            state.regForm.province = state.regForm.region === 'R13' ? 'กรุงเทพมหานคร' : '';
          } else if (hv === otherVal) {
            state.regForm.province = state.regForm.region === 'R13' ? 'กรุงเทพมหานคร' : '';
          } else {
            state.regForm.hospitalCustom = '';
            var autoProv = (moph && typeof moph.findProvinceByHospital === 'function')
              ? moph.findProvinceByHospital(hv, state.regForm.region)
              : '';
            state.regForm.province = autoProv || (state.regForm.region === 'R13' ? 'กรุงเทพมหานคร' : '');
          }
          renderApp();
        });
      }

      var provSel = root.querySelector('#inpProvinceSelect');
      if (provSel) {
        provSel.addEventListener('change', function () { state.regForm.province = provSel.value; });
      }

      function resolveRegHospitalName(fObj) {
        if (isIntlMode) return String(fObj.hospital || '').trim();
        if (!moph) return String(fObj.hospitalCustom || fObj.hospital || '').trim();
        return fObj.hospital === otherVal
          ? String(fObj.hospitalCustom || '').trim()
          : String(fObj.hospital || '').trim();
      }

      function resolveRegRegionLabel(fObj) {
        if (isIntlMode) return String(fObj.country || '').trim();
        if (moph && typeof moph.getRegionByLabel === 'function' && fObj.region) {
          var rObj = moph.getRegionByLabel(fObj.region);
          if (rObj && rObj.label) return rObj.label;
        }
        return String(fObj.region || '').trim();
      }

      var sendOtpFlow = async function () {
        var f = state.regForm;
        var name = String(f.name || '').trim();
        var email = String(f.email || '').trim().toLowerCase();
        var prof = String(f.professionGroup || '').trim();
        var workArea = String(f.workAreaCustom || '').trim();
        var hospName = resolveRegHospitalName(f);

        if (!prof) {
          showToast(isEn ? 'Please select your profession group.' : 'กรุณากดเลือกกลุ่มวิชาชีพค่ะ');
          return;
        }
        if (!name || !workArea || !hospName || !isValidEmailFormat(email)) {
          showToast(isEn ? 'Please fill in all required fields and a valid E-mail.' : 'กรุณากรอกข้อมูลที่จำเป็นและอีเมลให้ครบถ้วนถูกต้องค่ะ');
          return;
        }

        if (isIntlMode) {
          if (!String(f.country || '').trim()) {
            showToast('Please enter your country.');
            return;
          }
        } else {
          if (!String(f.license || '').trim() || !String(f.region || '').trim() || !String(f.province || '').trim() || !String(f.phone || '').trim()) {
            showToast('กรุณากรอกเลขที่ใบอนุญาต เขตสุขภาพ โรงพยาบาล จังหวัด และเบอร์โทรศัพท์ให้ครบถ้วนค่ะ');
            return;
          }
        }

        var assignedLic = isIntlMode
          ? deriveIntlIdSafe(email)
          : String(f.license || '').replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase();

        state.otpBusy = true;
        state.otpStatusMsg = '';
        state.otpStatusError = false;
        renderApp();

        var r = await auth.sendOtpEmail({ email: email, name: name, license: assignedLic, lang: state.lang });
        state.otpBusy = false;
        if (r.ok) {
          state.otpSent = true;
          state.otpExpectedCode = r.expectedCode;
          state.otpExpiresAt = r.expiresAt;
          state.otpCodeInput = '';
          state.otpStatusError = false;
          state.otpStatusMsg = r.demoMode
            ? (isEn
                ? ('Preview Demo OTP: 202788 • Auto-issued ID: ' + assignedLic)
                : ('โหมดพรีวิวทดสอบ: ใช้รหัส OTP 202788 ค่ะ'))
            : (isEn
                ? ('✓ 6-digit OTP sent to ' + email + ' via ' + r.channel + ' • Learner ID: ' + assignedLic)
                : ('✓ ส่งรหัส OTP 6 หลักไปยัง ' + email + ' ผ่าน ' + r.channel + ' แล้วค่ะ (อายุ 5 นาที)'));
          startOtpResendCountdown();
          showToast(isEn ? ('✓ 6-digit OTP sent. ID: ' + assignedLic) : '✓ ส่งรหัส OTP 6 หลักแล้วค่ะ');
        } else {
          state.otpSent = false;
          state.otpStatusError = true;
          state.otpStatusMsg = isEn ? ('⚠️ Failed: ' + r.error) : ('⚠️ ส่ง OTP ไม่สำเร็จ (' + r.error + ')');
        }
        renderApp();
      };

      var fe = root.querySelector('#regFormEl'); if (fe) fe.addEventListener('submit', function (ev) { ev.preventDefault(); sendOtpFlow(); });
      var rb = root.querySelector('#btnResendOtp'); if (rb) rb.addEventListener('click', function () { if (state.otpResendSec <= 0 && !state.otpBusy) sendOtpFlow(); });
      var oi = root.querySelector('#inpOtpCode'); if (oi) oi.addEventListener('input', function () { oi.value = oi.value.replace(/\D/g, '').slice(0, 6); state.otpCodeInput = oi.value; });
      var vb = root.querySelector('#btnVerifyOtp');
      if (vb) vb.addEventListener('click', async function () {
        state.otpVerifyBusy = true; renderApp();
        var vr = await auth.verifyOtpCode({ email: state.regForm.email, entered: state.otpCodeInput, expectedCode: state.otpExpectedCode, expiresAt: state.otpExpiresAt });
        state.otpVerifyBusy = false;
        if (!vr.ok) {
          state.otpStatusError = true;
          state.otpStatusMsg = vr.reason === 'expired' ? (isEn ? '⚠️ OTP expired. Please resend.' : '⚠️ รหัส OTP หมดอายุ กรุณากดส่งใหม่ค่ะ') : (isEn ? '✕ Incorrect 6-digit OTP.' : '✕ รหัส OTP 6 หลักไม่ถูกต้องค่ะ');
          renderApp(); return;
        }
        clearInterval(otpResendTimer);
        var f = state.regForm;
        var cleanEmail = String(f.email || '').trim().toLowerCase();
        var cleanLic = isIntlMode
          ? deriveIntlIdSafe(cleanEmail)
          : (String(f.license || '').replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase() || ('RJ-' + Date.now().toString(36).slice(-5).toUpperCase()));
        var regLabel = resolveRegRegionLabel(f);
        var hospName = resolveRegHospitalName(f);
        var provName = isIntlMode ? String(f.country || '').trim() : String(f.province || '').trim();
        var prof = f.professionGroup || 'พยาบาล';

        var u = {
          id: cleanLic,
          license: cleanLic,
          name: String(f.name || '').trim() || 'ผู้เรียนคลินิก',
          professionGroup: prof,
          cneuEligible: prof === 'พยาบาล',
          country: isIntlMode ? String(f.country || '').trim() : 'Thailand',
          region: regLabel,
          department: regLabel,
          hospital: hospName,
          province: provName,
          workArea: String(f.workAreaCustom || '').trim(),
          phone: isIntlMode ? '' : String(f.phone || '').trim(),
          email: cleanEmail,
          completedLessons: [],
          studySeconds: 0,
          pretest: '-',
          posttest: '-',
          status: 'กำลังเรียน',
          createdAt: new Date().toISOString()
        };
        state.user = u;
        auth.saveUserLocalAndCloud(u, true);
        syncCloudNow();
        state.otpSent = false;
        state.screen = 'pretest';
        state.examAnswers = {};
        showToast(isEn
          ? ('✓ Registered! Your Learner ID is ' + cleanLic + ' — starting Pre-test.')
          : '✓ ลงทะเบียนและยืนยัน OTP สำเร็จ เริ่มทำ Pre-test ได้เลยค่ะ');
        renderApp();
      });
      return;
    }

    if (state.screen === 'classroom') {
      var mods = auth.getMergedModules(state.remoteLessons);
      var activeMod = mods.find(function (m) { return m.id === state.selectedLessonId; }) || mods[0];
      root.querySelectorAll('[data-step-go]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-step-go');
          var m = auth.getUserProgressMeta(state.user, { liveConfig: state.liveConfig, remoteExamConfig: state.remoteExamConfig });
          if (act === 'skilllab') { flushLiveStudyElapsed(true); global.location.href = './aiskilllab.html?lang=' + state.lang; return; }
          if (act === 'pretest') { flushLiveStudyElapsed(true); state.examAnswers = {}; state.examUnansweredAlert = []; state.screen = 'pretest'; renderApp(); return; }
          if (act === 'posttest') {
            if (!m.canPosttest) { showToast(isEn ? ('Complete first: ' + m.missingForPost.join(', ')) : ('กรุณาทำขั้นตอนก่อนหน้าให้ครบก่อนสอบ Post-test: ' + m.missingForPost.join(' + '))); return; }
            flushLiveStudyElapsed(true); state.examAnswers = {}; state.examUnansweredAlert = []; state.screen = 'posttest'; renderApp(); return;
          }
          if (act === 'certificate') {
            if (!m.canCert) { showToast(isEn ? ('Pass Post-test ≥ ' + m.passThreshold + '% first.') : ('กรุณาสอบ Post-test ให้ผ่าน ≥ ' + m.passThreshold + '% ก่อนรับเอกสารค่ะ')); return; }
            flushLiveStudyElapsed(true); state.screen = 'certificate'; renderApp();
          }
        });
      });
      root.querySelectorAll('[data-pick-mod]').forEach(function (b) { b.addEventListener('click', function () { stopVoices(); state.selectedLessonId = parseInt(b.getAttribute('data-pick-mod'), 10) || 1; renderApp(); }); });
      var bV = root.querySelector('#btnLessonVoice'); if (bV) bV.addEventListener('click', function () { if (audioEngine) audioEngine.playDetailedLessonVoice(activeMod, state.lang); });
      var bD = root.querySelector('#btnToggleModDone');
      if (bD && state.user) bD.addEventListener('click', function () {
        var arr = Array.isArray(state.user.completedLessons) ? state.user.completedLessons.slice() : [];
        var idx = arr.indexOf(activeMod.id); if (idx === -1) arr.push(activeMod.id); else arr.splice(idx, 1);
        state.user.completedLessons = arr; state.user.progress = Math.min(100, Math.round((arr.length / 20) * 100));
        auth.saveUserLocalAndCloud(state.user, true);
        showToast(idx === -1 ? ('✓ บันทึกจบบทที่ ' + activeMod.id + ' แล้วค่ะ') : ('ยกเลิกสถานะบทที่ ' + activeMod.id));
        renderApp();
      });
      var bP = root.querySelector('#btnPrevMod'); if (bP) bP.addEventListener('click', function () { stopVoices(); state.selectedLessonId = Math.max(1, activeMod.id - 1); renderApp(); });
      var bN = root.querySelector('#btnNextMod'); if (bN) bN.addEventListener('click', function () { stopVoices(); state.selectedLessonId = Math.min(mods.length, activeMod.id + 1); renderApp(); });
      var bAi = root.querySelector('#btnOpenAiMaster');
      if (bAi) bAi.addEventListener('click', function () {
        if (global.RJCLOUD_MENTOR_MASTER && typeof global.RJCLOUD_MENTOR_MASTER.open === 'function') {
          global.RJCLOUD_MENTOR_MASTER.open('guide');
        } else {
          showToast(isEn ? 'Loading Nong Nam AI Assistant...' : 'กำลังเปิดผู้ช่วย AI น้องน้ำ ค่ะ');
        }
      });
      var logoutFn = function () {
        flushLiveStudyElapsed(true);
        if (studyTickerId) { clearInterval(studyTickerId); studyTickerId = null; }
        stopVoices(); clearInterval(otpResendTimer); state.user = null; state.loginInput = ''; state.otpSent = false; auth.clearSavedUser(); state.screen = 'welcome';
        showToast(isEn ? 'Signed out. Your study hours are safely saved in the Cloud.' : 'ออกจากระบบแล้วค่ะ เวลาเรียนสะสมของท่านถูกบันทึกไว้บน Cloud เรียบร้อย');
        renderApp();
      };
      var bL = root.querySelector('#btnLogoutLearner'); if (bL) bL.addEventListener('click', logoutFn);
      var bPop = root.querySelector('#btnPopoutVideoSafe');
      if (bPop) bPop.addEventListener('click', function () {
        flushLiveStudyElapsed(true);
        showToast(isEn ? '⏱️ Opening video in new tab — study timer continues automatically!' : '⏱️ เปิดวิดีโอแท็บใหม่แล้วค่ะ ระบบยังคงนับเวลาเรียนสะสมให้ต่อเนื่องเมื่อกลับมาหน้านี้');
      });
      return;
    }

    if (state.screen === 'pretest' || state.screen === 'posttest') {
      var isPost = state.screen === 'posttest';
      var bank = auth.getExamBank(state.screen, state.remoteExamConfig);
      var passPct = auth.getExamPassPercent(state.remoteExamConfig);

      var jumpGrid = root.querySelector('#examJumpGrid');
      if (jumpGrid) {
        jumpGrid.addEventListener('click', function (ev) {
          var b = ev.target && ev.target.closest ? ev.target.closest('[data-exam-jump]') : null;
          if (!b) return;
          var c = document.getElementById('examCard_' + b.getAttribute('data-exam-jump'));
          if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }

      // Reliable event delegation + instant in-place UI update (zero DOM wipe / zero scroll jump)
      var qWrap = root.querySelector('#examQuestionsWrap');
      if (qWrap) {
        qWrap.addEventListener('click', function (ev) {
          var b = ev.target && ev.target.closest ? ev.target.closest('[data-exam-pick]') : null;
          if (!b) return;
          var p = String(b.getAttribute('data-exam-pick') || '').split(':');
          var qi = parseInt(p[0], 10);
          var oi = parseInt(p[1], 10);
          if (isNaN(qi) || isNaN(oi)) return;
          state.examAnswers[qi] = oi;
          state.examUnansweredAlert = (state.examUnansweredAlert || []).filter(function (n) { return n !== qi; });
          updateExamChoiceUi(root, qi, oi, bank.length);
        });
      }

      var subBtn = root.querySelector('#btnSubmitExam');
      if (subBtn) subBtn.addEventListener('click', function () {
        var missing = []; for (var i = 0; i < bank.length; i++) if (state.examAnswers[i] === undefined) missing.push(i);
        if (missing.length > 0) {
          state.examUnansweredAlert = missing;
          showToast(isEn ? ('Please answer all ' + missing.length + ' remaining questions.') : ('กรุณาตอบให้ครบทุกข้อ (เหลือ ' + missing.length + ' ข้อ) ค่ะ'));
          renderApp();
          setTimeout(function () { var fc = document.getElementById('examCard_' + missing[0]); if (fc) fc.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
          return;
        }
        var graded = (global.RJCLOUD_EXAM_BANK && typeof global.RJCLOUD_EXAM_BANK.gradeSubmission === 'function')
          ? global.RJCLOUD_EXAM_BANK.gradeSubmission(bank, state.examAnswers, passPct)
          : (function () {
              var c = 0, domBreak = {};
              var items = bank.map(function (q, idx) {
                var picked = Number(state.examAnswers[idx]), ok = picked === q.answer;
                if (ok) c += 1;
                var dom = q.competencyDomain || 'Clinical Transplantation';
                if (!domBreak[dom]) domBreak[dom] = { correct: 0, total: 0 };
                domBreak[dom].total += 1; if (ok) domBreak[dom].correct += 1;
                return Object.assign({}, q, { index: idx, chosen: picked, isCorrect: ok });
              });
              var p = Math.round((c / Math.max(1, bank.length)) * 100);
              return { correct: c, total: bank.length, pct: p, passPercent: passPct, passed: p >= passPct, scoreStr: c + '/' + bank.length, domainBreakdown: domBreak, itemResults: items };
            })();
        if (!state.user) state.user = auth.getSavedUser() || { name: 'ผู้เรียนคลินิก', license: 'GUEST', completedLessons: [] };
        if (isPost) {
          state.user.posttest = graded.scoreStr;
          state.user.posttestPercent = graded.pct;
          if (Number.isFinite(Number(state.user.pretestPercent))) {
            state.user.kpiGainPercent = graded.pct - Number(state.user.pretestPercent);
          }
          if (graded.passed) { state.user.passed = true; state.user.status = 'ผ่าน'; }
        } else {
          state.user.pretest = graded.scoreStr;
          state.user.pretestPercent = graded.pct;
        }
        auth.saveUserLocalAndCloud(state.user, true);
        state.examResult = Object.assign({ examType: state.screen, passPercent: passPct }, graded);
        state.examReviewFilter = 'all'; state.screen = 'exam_result'; renderApp();
      });
      return;
    }

    if (state.screen === 'exam_result') {
      var ro = state.examResult;
      root.querySelectorAll('[data-rev-filter]').forEach(function (b) { b.addEventListener('click', function () { state.examReviewFilter = b.getAttribute('data-rev-filter'); renderApp(); }); });
      root.querySelectorAll('[data-review-mod]').forEach(function (b) { b.addEventListener('click', function () { state.selectedLessonId = parseInt(b.getAttribute('data-review-mod'), 10) || 1; state.screen = 'classroom'; renderApp(); }); });
      var nb = root.querySelector('#btnResultNextStep'); if (nb) nb.addEventListener('click', function () { state.screen = (ro && ro.examType === 'posttest' && ro.passed) ? 'certificate' : 'classroom'; renderApp(); });
      var rt = root.querySelector('#btnRetakePosttest'); if (rt) rt.addEventListener('click', function () { state.examAnswers = {}; state.screen = 'posttest'; renderApp(); });
      return;
    }

    if (state.screen === 'certificate') {
      var tc = root.querySelector('#btnTabCert'); if (tc) tc.addEventListener('click', function () { state.certDocTab = 'cert'; renderApp(); });
      var tl = root.querySelector('#btnTabLetter'); if (tl) tl.addEventListener('click', function () { state.certDocTab = 'letter'; renderApp(); });
      root.querySelectorAll('[data-csat-star]').forEach(function (b) {
        b.addEventListener('click', function () { if (state.user) { state.user.satisfactionScore = parseInt(b.getAttribute('data-csat-star'), 10) || 5; renderApp(); } });
      });
      var sc = root.querySelector('#btnSaveCsat');
      if (sc && state.user) sc.addEventListener('click', function () {
        if (!state.user.satisfactionScore) state.user.satisfactionScore = 5;
        var cm = root.querySelector('#inpCsatComment');
        state.user.csatComment = cm ? cm.value.trim() : '';
        auth.publishCertificateAndCsat(state.user, state.cneuConfig);
        showToast(isEn ? '✓ Evaluation saved! Documents unlocked.' : '✓ บันทึกประเมินและปลดล็อกเอกสารทั้ง 2 ฉบับเรียบร้อยค่ะ');
        renderApp();
      });
      var dl = root.querySelector('#btnDownloadCertPng');
      if (dl) dl.addEventListener('click', function () {
        var cv = document.getElementById('certCanvasEl'); if (!cv) return;
        var a = document.createElement('a'); a.download = 'Certificate-Rajavithi-' + ((state.user && state.user.certificateCode) || '2027') + '.png'; a.href = cv.toDataURL('image/png'); a.click();
        showToast('⬇ ดาวน์โหลดใบประกาศนียบัตร PNG เรียบร้อยค่ะ');
      });
      var pr = root.querySelector('#btnPrintCert'); if (pr) pr.addEventListener('click', function () { global.print(); });
    }
  }

  // ==========================================================================
  // 9. BOOTSTRAP
  // ==========================================================================
  function boot() {
    if (booted) return;
    booted = true;
    var auth = getAuth();
    var media = getMedia();

    if (media) {
      audioEngine = media.createAudioEngine({
        workerUrl: auth ? auth.WORKER_URL : undefined,
        getLang: function () { return state.lang; },
        showToast: showToast
      });
      media.installOceanTapRipple();
    }

    try {
      var qp = new URLSearchParams(global.location.search);
      var ret = String(qp.get('return') || '').toLowerCase();
      var saved = auth ? auth.getSavedUser() : null;
      if (saved) {
        state.user = saved;
        if (ret === 'dashboard' || ret === 'classroom') state.screen = 'classroom';
        else if (ret === 'posttest') { state.examAnswers = {}; state.screen = 'posttest'; }
        else if (ret === 'certificate') state.screen = 'certificate';
        syncCloudNow();
      }
    } catch (_) {}

    // Persist & credit live study hours reliably when learner switches to video tab or returns
    document.addEventListener('visibilitychange', function () {
      if (state.screen !== 'classroom' || !state.user) return;
      if (document.hidden) flushLiveStudyElapsed(true);
      else flushLiveStudyElapsed(false);
    });
    global.addEventListener('focus', function () {
      if (state.screen === 'classroom' && state.user) flushLiveStudyElapsed(false);
    });
    global.addEventListener('pagehide', function () {
      if (state.screen === 'classroom' && state.user) flushLiveStudyElapsed(true);
    });

    global.addEventListener('rjcloud:mentor-navigate', function (ev) {
      var d = (ev && ev.detail) || {};
      if (!state.user && auth) state.user = auth.getSavedUser();
      if (d.action === 'lesson') { state.selectedLessonId = Math.max(1, Math.min(20, parseInt(d.lessonId, 10) || 1)); state.screen = 'classroom'; renderApp(); }
      else if (d.action === 'pretest' || d.action === 'posttest') { state.examAnswers = {}; state.screen = d.action; renderApp(); }
      else if (d.action === 'certificate') { state.screen = 'certificate'; renderApp(); }
    });

    try { renderApp(); }
    catch (err) {
      var root = document.getElementById('appRoot');
      if (root) root.innerHTML = '<div class="p-8 text-center text-sm text-rose-700">ไม่สามารถเริ่มระบบได้: ' + esc(err && err.message) + '</div>';
    }

    if (media && typeof media.createCosmicEngine === 'function') {
      try {
        cosmosEngine = media.createCosmicEngine({
          getIsDark: function () { return state.isDark; },
          onTierLabel: function (lbl) { state.gpuActiveLabel = lbl; }
        });
        syncBackdropMode();
      } catch (_) {}
    }
  }

  global.RJCLOUD_LEARN_APP = { version: VERSION, boot: boot, renderApp: renderApp, getState: function () { return state; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
