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

  var VERSION = '2027.320-international-ip-faculty-attribution';

  function getAuth() { return global.RJCLOUD_LEARN_AUTH_CLOUD || null; }
  function getMedia() { return global.RJCLOUD_LEARN_COSMOS_AUDIO || null; }
  function getCertSuite() { return global.RJCLOUD_CERT_LETTER_SUITE || null; }
  function getMophDir() { return global.RJCLOUD_MOPH_HOSPITALS || null; }
  function getExamBankMod() { return global.RJCLOUD_EXAM_BANK || null; }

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

  /**
   * Resolves the learner's paired KPI Exam Set (1, 2, or 3).
   * Randomly assigns 1–3 on first Pre-test, saves immediately to user + Cloud,
   * and strictly reuses the same set on Post-test for accurate KPI Learning Gain.
   */
  function getPairedExamPayload(examType) {
    var auth = getAuth();
    var eb = getExamBankMod();
    var u = state.user || (auth ? auth.getSavedUser() : null);
    if (eb && typeof eb.assignOrGetUserExamSet === 'function') {
      var prevSet = u ? Number(u.examSetId || 0) : 0;
      var assignedSet = eb.assignOrGetUserExamSet(u);
      if (u && assignedSet !== prevSet) {
        state.user = u;
        if (auth && typeof auth.saveUserLocalAndCloud === 'function') {
          auth.saveUserLocalAndCloud(u, true);
        }
      }
      return {
        setId: assignedSet,
        bank: eb.getQuestionsForSet(assignedSet)
      };
    }
    var fallbackBank = auth ? auth.getExamBank(examType, state.remoteExamConfig) : [];
    return { setId: 1, bank: fallbackBank };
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
    conn: {
      checking: false,
      checked: false,
      workerOk: null,
      workerMs: 0,
      appsScriptReady: false,
      firestoreOk: null,
      authOk: false,
      mophOk: false,
      curriculumOk: false,
      examOk: false,
      detail: ''
    },
    examAnswers: {},
    examResult: null,
    examReviewFilter: 'all',
    examUnansweredAlert: [],
    pretestCountdownEndTs: 0,
    gpuActiveLabel: '⚡ Auto Cosmos'
  };

  var cosmosEngine = null;
  var audioEngine = null;
  var otpResendTimer = null;
  var pretestCountdownRafId = 0;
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
            '<div class="font-mono text-[10px] uppercase tracking-wider" style="color:var(--teal);">INTELLECTUAL PROPERTY, ACADEMIC ATTRIBUTION &amp; TERMS OF USE</div>' +
            '<h2 class="serif-emerald-gold text-3xl leading-tight m-0 mt-0.5">' + (isEn ? 'Copyright, Faculty Credits &amp; Terms' : 'ลิขสิทธิ์ กิตติกรรมประกาศ และข้อกำหนดการใช้งาน') + '</h2>' +
          '</div>' +
          '<button id="btnCloseLearnIp" type="button" class="neu-pill !min-h-[34px] !w-9 !p-0 text-sm" aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="editorial-block space-y-2 text-xs sm:text-sm leading-relaxed" style="border-left-color:var(--teal);color:var(--sub);">' +
          '<p class="m-0 font-semibold" style="color:var(--text);">' +
            (isEn
              ? '1. Platform, AI &amp; 3D Simulation Intellectual Property'
              : '1. ทรัพย์สินทางปัญญาด้านแพลตฟอร์มและเทคโนโลยี AI / 3 มิติ') +
          '</p>' +
          '<p class="m-0">' +
            (isEn
              ? '© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital, Department of Medical Services, Thailand. The organ cloud 2.0 platform, 3D AI Skill Lab (Khun Nicha), Nong Nam AI Assistant (AI Master Ultra 7.0), and bilingual QR certification system are the proprietary intellectual property of Rajavithi Hospital COE.'
              : '© 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ — แพลตฟอร์มการเรียนรู้ออนไลน์ organ cloud 2.0, ห้องฝึกสื่อสารคลินิก 3 มิติ AI Skill Lab (คุณฌิชา), ระบบผู้ช่วย AI น้องน้ำ (AI Master Ultra 7.0) และระบบออกใบประกาศนียบัตรดิจิทัล QR เป็นทรัพย์สินทางปัญญาของศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์') +
          '</p>' +
        '</div>' +
        '<div class="editorial-block space-y-2 text-xs sm:text-sm leading-relaxed" style="border-left-color:var(--gold);color:var(--sub);">' +
          '<p class="m-0 font-semibold" style="color:var(--text);">' +
            (isEn
              ? '2. Academic Attribution &amp; Multi-Institutional Faculty Credit (20 Modules)'
              : '2. กิตติกรรมประกาศและลิขสิทธิ์เนื้อหาวิชาการ (20 บทเรียนคลินิก)') +
          '</p>' +
          '<p class="m-0">' +
            (isEn
              ? 'The 20 clinical modules, lecture videos, and educational materials represent a collaborative national effort contributed by distinguished faculty, specialists, and healthcare educators across multiple partner institutions (including the Ministry of Public Health Service Plan network, Thai Red Cross Organ Donation Center, and partner hospitals nationwide). Copyright of each lecture remains with its respective speakers and affiliated institutions, published with deep gratitude strictly for non-commercial medical education and professional capacity building.'
              : 'เนื้อหาวิชาการและวิดีโอบรรยายทั้ง 20 บทเรียน เกิดจากความร่วมมือและองค์ความรู้ของคณาจารย์ แพทย์ พยาบาล และผู้ทรงคุณวุฒิจากหลากหลายสถาบันทั่วประเทศ (อาทิ เครือข่าย Service Plan สาขารับบริจาคและปลูกถ่ายอวัยวะ กระทรวงสาธารณสุข, ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย และโรงพยาบาลเครือข่าย) โดยลิขสิทธิ์ของเนื้อหาการบรรยายแต่ละบทเรียนยังคงเป็นของวิทยากรและหน่วยงานต้นสังกัด นำมาเผยแพร่ด้วยความขอบพระคุณเพื่อการศึกษา พัฒนาสมรรถนะบุคลากรทางการแพทย์ และสาธารณประโยชน์โดยไม่แสวงหากำไร (Non-Commercial Educational Use Only)') +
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
            (isEn ? '© Copyright, Faculty Credits &amp; Terms of Use' : '© ลิขสิทธิ์ กิตติกรรมประกาศวิทยากร และข้อกำหนดการใช้งาน') +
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
      statusText = isEn ? 'Checking Learning System & OTP connection...' : 'กำลังตรวจสอบการเชื่อมต่อระบบเรียนและส่ง OTP 6 หลัก...';
    } else if (!c.checked) {
      dotColor = '#94a3b8';
      statusText = isEn ? 'Learning System & OTP check pending' : 'รอตรวจสอบสถานะระบบเรียนและ OTP 6 หลัก';
    } else if (c.workerOk && c.authOk) {
      dotColor = '#10b981';
      statusText = isEn
        ? ('OTP & Learning Cloud Ready (' + (c.workerMs || 0) + ' ms)')
        : ('เชื่อมต่อระบบเรียนและส่ง OTP สำเร็จ (' + (c.workerMs || 0) + ' ms)');
    } else if (c.appsScriptReady) {
      dotColor = '#f59e0b';
      statusText = isEn
        ? 'Primary Worker standby — Apps Script OTP failover active'
        : 'Worker หลักพักชั่วคราว — พร้อมสลับใช้ Apps Script ส่ง OTP อัตโนมัติ';
    } else {
      dotColor = '#be123c';
      statusText = isEn
        ? 'Unable to reach OTP Gateway — check internet connection'
        : 'ติดต่อระบบส่ง OTP ไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วกดลองใหม่ค่ะ';
    }

    var pillStyle = function (ok, warn) {
      if (ok === true) return 'background:rgba(16,185,129,0.12);color:#047857;border:1px solid rgba(16,185,129,0.32);';
      if (warn) return 'background:rgba(245,158,11,0.14);color:#b45309;border:1px solid rgba(245,158,11,0.34);';
      return 'background:rgba(148,163,184,0.14);color:var(--muted);border:1px solid var(--border-soft);';
    };

    var otpBadge = c.checking
      ? (isEn ? '⏳ OTP...' : '⏳ OTP...')
      : (c.workerOk ? ('✓ OTP Worker (' + (c.workerMs || 0) + 'ms)') : (c.appsScriptReady ? '⚡ OTP Backup Ready' : '✕ OTP Offline'));
    var cloudBadge = c.checking
      ? (isEn ? '⏳ Cloud...' : '⏳ Cloud...')
      : (c.authOk ? (c.firestoreOk === false ? '⚡ Auth + Local Sync' : '✓ Cloud Auth & DB') : '✕ Auth Missing');
    var modBadge = (c.mophOk && c.curriculumOk && c.examOk)
      ? (isEn ? '✓ 13 Regions • 20 Mods • 40 Q' : '✓ รพ.13เขต • 20บท • 40ข้อ')
      : (c.mophOk ? (isEn ? '✓ 13-Region Directory' : '✓ รายชื่อ รพ. 13 เขต') : (isEn ? '⚠️ Reload Modules' : '⚠️ รอโหลดโมดูล'));

    return (
      '<div class="otp-conn-badge flex-col !items-stretch gap-2">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex items-center gap-2 min-w-0">' +
            '<span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:' + dotColor + ';box-shadow:0 0 8px ' + dotColor + ';"></span>' +
            '<span class="truncate font-semibold text-[11.5px]" style="color:var(--sub);">' + esc(statusText) + '</span>' +
          '</div>' +
          '<button id="btnCheckConn" type="button" class="neu-pill !min-h-[28px] !px-2.5 text-[10.5px] shrink-0" ' + (c.checking ? 'disabled' : '') + '>' +
            (c.checking ? '⏳' : '↻') + ' ' + (isEn ? 'Check System' : 'ตรวจระบบ & OTP') +
          '</button>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">' +
          '<span class="px-2 py-0.5 rounded-full" style="' + pillStyle(c.workerOk, !c.workerOk && c.appsScriptReady) + '">' + esc(otpBadge) + '</span>' +
          '<span class="px-2 py-0.5 rounded-full" style="' + pillStyle(c.authOk && c.firestoreOk !== false, c.authOk && c.firestoreOk === false) + '">' + esc(cloudBadge) + '</span>' +
          '<span class="px-2 py-0.5 rounded-full" style="' + pillStyle(c.mophOk && c.curriculumOk && c.examOk, c.mophOk) + '">' + esc(modBadge) + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  function renderWelcomeGateScreen() {
    var isEn = state.lang === 'en';
    return (
      '<section class="screen-enter flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-8 text-center">' +
        '<div class="w-full max-w-xl flex flex-col items-center gap-4">' +
          '<div class="w-full flex items-center justify-between gap-2 px-1">' +
            '<button id="btnGpuTier" type="button" class="neu-pill !min-h-[34px] !px-3 font-mono text-[10.5px]" title="คลิกสลับระดับกราฟิกจักรวาล">' +
              '<span id="gpuTierLabel">' + esc(state.gpuActiveLabel) + '</span>' +
            '</button>' +
            '<div class="flex items-center gap-2">' +
              '<div class="web-lang-switch" data-lang="' + state.lang + '">' +
                '<span class="web-lang-thumb" aria-hidden="true"></span>' +
                '<button type="button" data-set-lang="th" class="web-lang-opt ' + (state.lang === 'th' ? 'is-active' : '') + '">TH</button>' +
                '<button type="button" data-set-lang="en" class="web-lang-opt ' + (state.lang === 'en' ? 'is-active' : '') + '">EN</button>' +
              '</div>' +
              '<button id="btnThemeSwitch" type="button" class="sparkle-switch" aria-label="สลับโหมดสว่างหรือมืด">' +
                '<span class="sw-thumb" aria-hidden="true"><span class="sw-icon-sun">☀</span><span class="sw-icon-moon">☾</span></span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="w-full liquid-card p-6 sm:p-9 space-y-5 overflow-hidden">' +
            '<div class="ai-hero-stage w-full !py-2">' +
              renderOrbitalRingsSvg() +
              '<div class="relative z-10 font-mono text-[10.5px] font-semibold tracking-[0.26em] uppercase mb-2" style="color:var(--teal);">ORGAN CLOUD 2.0</div>' +
              '<h1 class="ai-intel-title text-4xl sm:text-6xl leading-none m-0">WELCOME</h1>' +
              '<p class="relative z-10 text-xs sm:text-sm font-medium mt-3 mb-4 max-w-md leading-relaxed" style="color:var(--sub);">' +
                (isEn
                  ? 'Center of Excellence in Organ Transplantation • Rajavithi Hospital'
                  : 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์') +
              '</p>' +
              '<div class="ai-ambient-bar"></div>' +
            '</div>' +
            '<div class="relative z-10 space-y-3 pt-1">' +
              '<button id="btnGateEnterVoice" type="button" class="ai-prism-cta w-full !rounded-full text-xs sm:text-sm">' +
                '<span>✦</span>' +
                '<span>' + (isEn ? 'Enter with Automatic AI Welcome Voice (24kHz) →' : 'แตะเข้าสู่ระบบพร้อมเสียง AI ต้อนรับอัตโนมัติ (24kHz) →') + '</span>' +
              '</button>' +
              '<div>' +
                '<button id="btnGateEnterSilent" type="button" class="bg-transparent border-0 text-xs font-medium underline cursor-pointer" style="color:var(--muted);">' +
                  (isEn ? 'Enter without audio' : 'เข้าสู่ระบบแบบปิดเสียง') +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          renderCopyrightAndAdminFooter() +
        '</div>' +
      '</section>'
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
    var payload = getPairedExamPayload(examType);
    var bank = payload.bank;
    var setId = payload.setId;
    var passPct = auth ? auth.getExamPassPercent(state.remoteExamConfig) : 80;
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
        '<div class="text-center space-y-1.5">' +
          '<div class="text-[10.5px] font-semibold uppercase tracking-widest" style="color:var(--ocean-primary,#0284c7);">' +
            (isPost
              ? ('STEP 4 • POST-TEST (≥ ' + passPct + '%) • ' + bank.length + ' ' + (isEn ? 'QUESTIONS' : 'ข้อ'))
              : ('STEP 1 • PRE-TEST • ' + bank.length + ' ' + (isEn ? 'QUESTIONS' : 'ข้อ'))) +
          '</div>' +
          '<h1 class="serif-emerald-gold text-3xl sm:text-5xl leading-tight m-0">' + (isPost ? (isEn ? 'Post-Test Assessment' : 'แบบทดสอบหลังเรียน (Post-test)') : (isEn ? 'Pre-Test Assessment' : 'แบบทดสอบก่อนเรียน (Pre-test)')) + '</h1>' +
          '<div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full font-mono text-[10.5px] font-semibold" style="background:var(--ocean-tint);border:1px solid var(--ocean-border);color:var(--ocean-primary);">' +
            (isEn
              ? ('🎯 Exam Set ' + setId + ' / 3 • KPI Paired Set')
              : ('🎯 แบบทดสอบชุดที่ ' + setId + ' / 3 • ' + (isPost ? 'ชุดเดียวกับ Pre-test เพื่อวัดค่า KPI' : 'สุ่มชุดอัตโนมัติ (บันทึกคู่ KPI)'))) +
          '</div>' +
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

  function cancelPretestCountdown() {
    if (pretestCountdownRafId) {
      cancelAnimationFrame(pretestCountdownRafId);
      pretestCountdownRafId = 0;
    }
  }

  function parseUserPretestPercent(userObj) {
    if (!userObj) return null;
    if (userObj.pretestPercent !== undefined && userObj.pretestPercent !== null && userObj.pretestPercent !== '' && Number.isFinite(Number(userObj.pretestPercent))) {
      return Number(userObj.pretestPercent);
    }
    var m = String(userObj.pretest || '').match(/^(\d+)\s*\/\s*(\d+)$/);
    if (m && Number(m[2]) > 0) {
      return Math.round((Number(m[1]) / Number(m[2])) * 100);
    }
    return null;
  }

  function startPretestAutoRedirectLoop() {
    cancelPretestCountdown();
    var totalMs = 5000;
    if (!state.pretestCountdownEndTs) state.pretestCountdownEndTs = Date.now() + totalMs;
    var circ = 2 * Math.PI * 52;

    function tickCountdown() {
      if (state.screen !== 'exam_result' || !state.examResult || state.examResult.examType !== 'pretest') {
        cancelPretestCountdown();
        return;
      }
      var remMs = Math.max(0, state.pretestCountdownEndTs - Date.now());
      var secText = (remMs / 1000).toFixed(2);
      var pctLeft = Math.max(0, Math.min(1, remMs / totalMs));

      var numEl = document.getElementById('pretestCdNum');
      if (numEl) numEl.textContent = secText;
      var inlineEl = document.getElementById('pretestCdSec');
      if (inlineEl) inlineEl.textContent = secText;
      var arcEl = document.getElementById('pretestCdRingArc');
      if (arcEl) arcEl.style.strokeDashoffset = (circ * (1 - pctLeft)).toFixed(2);
      var barEl = document.getElementById('pretestCdBar');
      if (barEl) barEl.style.width = (pctLeft * 100).toFixed(1) + '%';

      if (remMs <= 0) {
        cancelPretestCountdown();
        state.pretestCountdownEndTs = 0;
        state.screen = 'classroom';
        renderApp();
        return;
      }
      pretestCountdownRafId = requestAnimationFrame(tickCountdown);
    }

    pretestCountdownRafId = requestAnimationFrame(tickCountdown);
  }

  function renderExamResultScreen() {
    var res = state.examResult;
    if (!res) return renderClassroomScreen();
    var isEn = state.lang === 'en';
    var isPost = res.examType === 'posttest';
    var letters = isEn ? ['A', 'B', 'C', 'D'] : ['ก', 'ข', 'ค', 'ง'];
    var items = Array.isArray(res.itemResults) ? res.itemResults : [];
    var wrongCount = Math.max(0, items.length - (res.correct || 0));
    var shown = state.examReviewFilter === 'wrong'
      ? items.filter(function (it) { return !it.isCorrect; })
      : (state.examReviewFilter === 'correct'
          ? items.filter(function (it) { return it.isCorrect; })
          : items);
    var prePct = parseUserPretestPercent(state.user);
    var kpiGain = (isPost && prePct !== null) ? (res.pct - prePct) : null;
    var assignedSetNum = res.setId || (state.user && state.user.examSetId) || 1;
    var totalQ = res.total || items.length || 40;
    var passPct = res.passPercent || 80;
    var passMinScore = Math.ceil(totalQ * (passPct / 100)); // 32/40 for 80%
    var isPassed = Boolean(res.passed && (res.correct || 0) >= passMinScore);
    var attemptNum = Math.max(1, Number((state.user && state.user.posttestAttempts) || 1));

    // Pre-test: Clean KPI Baseline Card + 5.00s Auto-Countdown into Classroom (No domain breakdown / No answer spoiler)
    if (!isPost) {
      var circ = (2 * Math.PI * 52).toFixed(2);
      var initRem = state.pretestCountdownEndTs ? Math.max(0, (state.pretestCountdownEndTs - Date.now()) / 1000) : 5.00;
      var initSec = initRem.toFixed(2);
      return (
        renderGlassHeader({ showBack: true }) +
        '<main class="screen-enter flex-1 flex flex-col items-center justify-center max-w-lg w-full mx-auto px-4 py-8 pb-20">' +
          '<section class="liquid-card w-full p-6 sm:p-8 text-center space-y-5">' +
            '<div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-mono text-[10.5px] font-bold uppercase" style="background:var(--ocean-tint);color:var(--ocean-primary,#0284c7);border:1px solid var(--ocean-border);">✓ PRE-TEST SET ' + assignedSetNum + ' RECORDED • KPI BASELINE</div>' +
            '<div class="space-y-1">' +
              '<h1 class="serif-emerald-gold stat-num text-5xl sm:text-6xl leading-none m-0">' + res.pct + '%</h1>' +
              '<p class="text-sm font-medium m-0" style="color:var(--sub);">' + (isEn ? 'Baseline Score: ' : 'คะแนนก่อนเรียน ') + '<strong class="stat-num">' + res.scoreStr + '</strong></p>' +
            '</div>' +

            '<div class="study-section-box text-xs leading-relaxed" style="color:var(--sub);">' +
              (isEn
                ? ('Your Pre-test (Set ' + assignedSetNum + ') has been saved to your profile. Your Post-test will automatically use <strong>Set ' + assignedSetNum + '</strong> to measure your true <strong>KPI Learning Gain</strong>.')
                : ('ระบบบันทึกคะแนน Pre-test และรหัสข้อสอบ <strong>ชุดที่ ' + assignedSetNum + '</strong> ไว้เรียบร้อยแล้วค่ะ เมื่อทำ Post-test ระบบจะใช้ข้อสอบ <strong>ชุดที่ ' + assignedSetNum + '</strong> ชุดเดิมเพื่อวัดค่า <strong>KPI Learning Gain</strong> อย่างแม่นยำ')) +
            '</div>' +

            '<div class="flex flex-col items-center gap-3 pt-1">' +
              '<div class="relative w-32 h-32 flex items-center justify-center">' +
                '<svg width="128" height="128" viewBox="0 0 120 120" class="-rotate-90">' +
                  '<defs><linearGradient id="preCdGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#0284c7" /><stop offset="55%" stop-color="#06b6d4" /><stop offset="100%" stop-color="#14b8a6" /></linearGradient></defs>' +
                  '<circle cx="60" cy="60" r="52" stroke="rgba(14,116,144,0.16)" stroke-width="6.5" fill="none" />' +
                  '<circle id="pretestCdRingArc" cx="60" cy="60" r="52" stroke="url(#preCdGrad)" stroke-width="6.5" stroke-linecap="round" fill="none" stroke-dasharray="' + circ + '" stroke-dashoffset="0" />' +
                '</svg>' +
                '<div class="absolute inset-0 flex flex-col items-center justify-center">' +
                  '<div id="pretestCdNum" class="stat-num text-3xl font-bold leading-none" style="color:var(--ocean-primary,#0284c7);">' + initSec + '</div>' +
                  '<div class="font-mono text-[9.5px] uppercase mt-1" style="color:var(--muted);">' + (isEn ? 'SEC' : 'วินาที') + '</div>' +
                '</div>' +
              '</div>' +

              '<div class="w-full max-w-xs space-y-1.5">' +
                '<div class="h-1.5 rounded-full overflow-hidden" style="background:var(--well);"><div id="pretestCdBar" class="h-full rounded-full" style="width:100%;background:linear-gradient(90deg,#0284c7,#06b6d4,#14b8a6);"></div></div>' +
                '<p class="text-xs font-medium m-0" style="color:var(--sub);">' +
                  (isEn
                    ? ('Entering the 20-Module Classroom automatically in <strong id="pretestCdSec" class="stat-num" style="color:var(--ocean-primary);">' + initSec + '</strong>s')
                    : ('กำลังนำเข้าสู่ห้องเรียน 20 บทเรียนอัตโนมัติใน <strong id="pretestCdSec" class="stat-num" style="color:var(--ocean-primary);">' + initSec + '</strong> วินาที')) +
                '</p>' +
              '</div>' +
            '</div>' +

            '<div class="pt-1">' +
              '<button id="btnResultNextStep" type="button" class="ivory-cta w-full">📚 ' + (isEn ? 'Enter 20-Module Classroom Now →' : 'เข้าสู่ห้องเรียน 20 บทเรียนทันที →') + '</button>' +
            '</div>' +
          '</section>' +
        '</main>'
      );
    }

    // Post-test: Score + Pass/Fail (>= 32/40) + Unlimited Retake + Direct Certificate Entry + Full 40-Q Answer Key
    return (
      renderGlassHeader({ showBack: true }) +
      '<main class="screen-enter max-w-4xl w-full mx-auto px-4 py-6 space-y-5 pb-20">' +
        '<section class="liquid-card p-6 sm:p-7 text-center space-y-3.5">' +
          '<div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full font-mono text-[10.5px] font-bold uppercase" style="background:' + (isPassed ? 'rgba(5,150,105,0.14)' : 'rgba(190,18,60,0.14)') + ';color:' + (isPassed ? '#059669' : 'var(--rose,#be123c)') + ';">' +
            (isPassed
              ? ('🎉 PASSED • SET ' + assignedSetNum + ' • ATTEMPT #' + attemptNum)
              : ('↺ BELOW ' + passMinScore + '/' + totalQ + ' • SET ' + assignedSetNum + ' • ATTEMPT #' + attemptNum)) +
          '</div>' +
          '<h1 class="serif-emerald-gold stat-num text-5xl sm:text-6xl leading-none m-0">' + res.pct + '%</h1>' +
          '<p class="text-sm sm:text-base font-medium m-0" style="color:var(--sub);">' +
            (isEn ? 'Post-Test Score: ' : 'คะแนน Post-test ที่ได้ ') +
            '<strong class="stat-num" style="color:' + (isPassed ? '#059669' : 'var(--rose,#be123c)') + ';">' + res.scoreStr + '</strong>' +
            ' (' + (isEn ? ('Pass threshold: ≥ ' + passMinScore + '/' + totalQ + ' or ' + passPct + '%') : ('เกณฑ์ผ่าน ≥ ' + passMinScore + '/' + totalQ + ' ข้อ หรือ ' + passPct + '%')) + ')' +
          '</p>' +
          (kpiGain !== null
            ? '<div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold stat-num" style="background:var(--ocean-tint);border:1px solid var(--ocean-border);color:var(--ocean-primary);">' +
                '📈 KPI Learning Gain (Set ' + assignedSetNum + '): Pre ' + prePct + '% → Post ' + res.pct + '% (' + (kpiGain >= 0 ? '+' : '') + kpiGain + '%)' +
              '</div>'
            : '') +
          '<div class="study-section-box max-w-2xl mx-auto text-xs sm:text-sm leading-relaxed" style="color:var(--sub);border-color:' + (isPassed ? 'rgba(5,150,105,0.34)' : 'rgba(190,18,60,0.30)') + ';">' +
            (isPassed
              ? (isEn
                  ? ('Congratulations! You achieved <strong>' + res.scoreStr + '</strong> (≥ ' + passMinScore + '/' + totalQ + '). Review the full answer key below or proceed directly to claim your QR Digital Certificate and Official A4 Confirmation Letter.')
                  : ('ยินดีด้วยค่ะ! ท่านทำคะแนนผ่านเกณฑ์ <strong>' + res.scoreStr + ' ข้อ</strong> (≥ ' + passMinScore + '/' + totalQ + ' ข้อ) สามารถทบทวนเฉลยด้านล่าง หรือกดเข้าสู่ขั้นตอนรับใบประกาศนียบัตร QR และหนังสือรับรอง A4 ได้ทันทีค่ะ'))
              : (isEn
                  ? ('You scored <strong>' + res.scoreStr + '</strong>, which is below the passing mark of <strong>' + passMinScore + '/' + totalQ + ' (' + passPct + '%)</strong>. Review the correct answers and rationales below, then retake the Post-test as many times as needed until you pass!')
                  : ('ท่านทำได้ <strong>' + res.scoreStr + ' ข้อ</strong> ซึ่งยังไม่ถึงเกณฑ์ผ่าน <strong>' + passMinScore + '/' + totalQ + ' ข้อ (' + passPct + '%)</strong> กรุณาศึกษาเฉลยคำตอบทั้ง ' + totalQ + ' ข้อด้านล่าง แล้วกดทำ Post-test ใหม่ได้ไม่จำกัดครั้งจนกว่าจะผ่านค่ะ'))) +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-center gap-2.5 pt-1">' +
            (isPassed
              ? '<button id="btnResultNextStep" type="button" class="ai-prism-cta">🏆 ' + (isEn ? 'Claim QR Certificate & A4 Letter →' : 'เข้าสู่การรับใบประกาศนียบัตร & หนังสือรับรอง A4 →') + '</button>' +
                '<button id="btnBackClassroomFromResult" type="button" class="neu-pill !min-h-[46px] px-5 text-xs">📚 ' + (isEn ? 'Back to Classroom' : 'กลับห้องเรียน') + '</button>'
              : '<button id="btnRetakePosttest" type="button" class="ivory-cta">↺ ' + (isEn ? ('Retake Post-Test (Pass ≥ ' + passMinScore + '/' + totalQ + ') →') : ('ทำ Post-test ใหม่อีกครั้ง (จนกว่าจะผ่าน ≥ ' + passMinScore + '/' + totalQ + ') →')) + '</button>' +
                '<button id="btnResultNextStep" type="button" class="neu-pill !min-h-[46px] px-5 text-xs">📚 ' + (isEn ? 'Review Modules in Classroom' : 'กลับห้องเรียนทบทวนบทเรียน') + '</button>') +
          '</div>' +
        '</section>' +

        '<section class="liquid-card p-5 space-y-3.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<div class="text-xs sm:text-sm font-semibold uppercase" style="color:var(--ocean-primary,#0284c7);">📖 ' +
              (isEn
                ? ('FULL ANSWER KEY &amp; CLINICAL RATIONALES (SET ' + assignedSetNum + ')')
                : ('เฉลยคำตอบ Post-test ครบทั้ง ' + items.length + ' ข้อ พร้อมคำอธิบาย (ชุดที่ ' + assignedSetNum + ')')) +
            '</div>' +
            '<div class="flex flex-wrap gap-1.5">' +
              '<button type="button" data-rev-filter="all" class="neu-pill !min-h-[30px] text-[11px] ' + (state.examReviewFilter === 'all' ? 'is-active' : '') + '">' + (isEn ? 'All' : 'ทั้งหมด') + ' (' + items.length + ')</button>' +
              '<button type="button" data-rev-filter="wrong" class="neu-pill !min-h-[30px] text-[11px] ' + (state.examReviewFilter === 'wrong' ? 'is-active' : '') + '">' + (isEn ? 'Missed' : 'ข้อที่ผิด') + ' (' + wrongCount + ')</button>' +
              '<button type="button" data-rev-filter="correct" class="neu-pill !min-h-[30px] text-[11px] ' + (state.examReviewFilter === 'correct' ? 'is-active' : '') + '">' + (isEn ? 'Correct' : 'ข้อที่ถูก') + ' (' + (res.correct || 0) + ')</button>' +
            '</div>' +
          '</div>' +
          (shown.length === 0
            ? '<div class="study-section-box text-center text-xs py-6" style="color:var(--muted);">' + (isEn ? 'No questions in this filter.' : 'ไม่มีข้อสอบในหมวดตัวกรองนี้ค่ะ') + '</div>'
            : shown.map(function (it) {
                var opts = isEn ? (it.optionsEN || []) : (it.optionsTH || []);
                var hasPicked = typeof it.picked === 'number' && it.picked >= 0 && it.picked < opts.length;
                var pickedTxt = hasPicked ? ((letters[it.picked] || '') + '. ' + opts[it.picked]) : (isEn ? 'Not answered' : 'ไม่ได้ตอบ');
                var ansTxt = (letters[it.answer] || '') + '. ' + (opts[it.answer] || '');
                return '<article class="study-section-box space-y-2 text-xs sm:text-[13px]" style="border-color:' + (it.isCorrect ? 'rgba(5,150,105,0.28)' : 'rgba(190,18,60,0.34)') + ';">' +
                  '<div class="flex flex-wrap items-center justify-between gap-2">' +
                    '<span class="stat-num font-bold" style="color:' + (it.isCorrect ? '#059669' : 'var(--rose,#be123c)') + ';">' +
                      (it.isCorrect ? (isEn ? '✓ Correct' : '✓ ตอบถูก') : (isEn ? '✕ Incorrect' : '✕ ตอบผิด')) +
                      ' • ' + (isEn ? ('Q' + (it.index + 1)) : ('ข้อที่ ' + (it.index + 1))) +
                    '</span>' +
                    '<button type="button" data-review-mod="' + it.moduleId + '" class="neu-pill !min-h-[26px] !px-2.5 text-[10.5px]">' +
                      (isEn ? ('Review Lesson ' + it.moduleId + ' ↗') : ('ทบทวนบทที่ ' + it.moduleId + ' ↗')) +
                    '</button>' +
                  '</div>' +
                  '<div class="font-semibold leading-relaxed" style="color:var(--text);">' + esc(isEn ? it.qEN : it.qTH) + '</div>' +
                  '<div class="px-3 py-1.5 rounded-xl" style="background:' + (it.isCorrect ? 'rgba(5,150,105,0.10)' : 'rgba(190,18,60,0.09)') + ';color:' + (it.isCorrect ? '#047857' : 'var(--rose,#be123c)') + ';">' +
                    '<strong>' + (isEn ? 'Your Answer: ' : 'คำตอบที่ท่านเลือก: ') + '</strong>' + esc(pickedTxt) +
                  '</div>' +
                  '<div class="px-3 py-1.5 rounded-xl" style="background:rgba(2,132,199,0.10);color:var(--ocean-primary,#0284c7);">' +
                    '<strong>' + (isEn ? 'Correct Answer: ' : 'เฉลยคำตอบที่ถูกต้อง: ') + '</strong>' + esc(ansTxt) +
                  '</div>' +
                  '<div class="leading-relaxed" style="color:var(--sub);">💡 <strong>' + (isEn ? 'Explanation: ' : 'คำอธิบาย: ') + '</strong>' + esc(isEn ? (it.explainEN || it.explainTH) : (it.explainTH || it.explainEN)) + '</div>' +
                '</article>';
              }).join('')) +
          '<div class="pt-3 border-t flex flex-wrap items-center justify-center gap-2.5" style="border-color:var(--hairline);">' +
            (isPassed
              ? '<button id="btnResultNextStepBottom" type="button" class="ai-prism-cta w-full sm:w-auto">🏆 ' + (isEn ? 'Proceed to QR Certificate & A4 Letter →' : 'เข้าสู่การรับใบประกาศนียบัตร & หนังสือรับรอง A4 →') + '</button>'
              : '<button id="btnRetakePosttestBottom" type="button" class="ivory-cta w-full sm:w-auto">↺ ' + (isEn ? ('Retake Post-Test Now (Need ≥ ' + passMinScore + '/' + totalQ + ') →') : ('ทำ Post-test ใหม่อีกครั้งตอนนี้ (เกณฑ์ผ่าน ≥ ' + passMinScore + '/' + totalQ + ') →')) + '</button>') +
          '</div>' +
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

    var cfg = global.RJCLOUD_CONFIG || {};
    var gwUrl = String((auth && auth.WORKER_URL) || cfg.gatewayUrl || 'https://organ-cloud-api.jiravut-rj.workers.dev').replace(/\/+$/, '');
    var appsUrl = String((auth && auth.APPS_SCRIPT_URL) || cfg.appsScriptUrl || '').trim();

    var nextConn = {
      checking: false,
      checked: true,
      workerOk: false,
      workerMs: 0,
      appsScriptReady: /^https:\/\/script\.google\.com\//i.test(appsUrl),
      firestoreOk: null,
      authOk: Boolean(auth && typeof auth.sendOtpEmail === 'function'),
      mophOk: Boolean(getMophDir() && Array.isArray(getMophDir().REGIONS) && getMophDir().REGIONS.length >= 13),
      curriculumOk: Boolean(global.RJCLOUD_CURRICULUM_20),
      examOk: Boolean(global.RJCLOUD_EXAM_BANK),
      detail: ''
    };

    // 1. Check via learn-auth-cloud.js if available
    if (auth && typeof auth.checkSystemConnections === 'function') {
      try {
        var r = await auth.checkSystemConnections();
        if (r && typeof r === 'object') {
          if (typeof r.workerOk === 'boolean') nextConn.workerOk = r.workerOk;
          if (Number(r.workerMs) > 0) nextConn.workerMs = Math.round(Number(r.workerMs));
          if (typeof r.firestoreOk === 'boolean') nextConn.firestoreOk = r.firestoreOk;
          if (r.detail) nextConn.detail = String(r.detail);
        }
      } catch (_) {}
    }

    // 2. Direct CORS-Safe Worker Probe (POST text/plain first, then /health) if not yet confirmed
    if (!nextConn.workerOk) {
      var t0 = performance.now();
      try {
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 6500) : null;
        var postRes = await fetch(gwUrl, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'ping' }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (postRes && (postRes.ok || postRes.status === 400)) {
          nextConn.workerOk = true;
          nextConn.workerMs = Math.max(1, Math.round(performance.now() - t0));
        }
      } catch (_) {}
    }

    if (!nextConn.workerOk) {
      var t1 = performance.now();
      try {
        var hRes = await fetch(gwUrl + '/health', { method: 'GET', cache: 'no-store' });
        if (hRes && hRes.ok) {
          nextConn.workerOk = true;
          nextConn.workerMs = Math.max(1, Math.round(performance.now() - t1));
        }
      } catch (_) {}
    }

    // 3. Verify Firestore Reachability flag
    if (nextConn.firestoreOk === null) {
      nextConn.firestoreOk = Boolean(nextConn.authOk && global.__RJ_IS_REAL_HOST);
    }

    state.conn = nextConn;
    if (showFeedback) {
      showToast(state.conn.workerOk
        ? (state.lang === 'en'
            ? ('✓ Learning Cloud & OTP connected (' + (state.conn.workerMs || 0) + ' ms)')
            : ('✓ เชื่อมต่อระบบเรียนและ OTP สำเร็จ (' + (state.conn.workerMs || 0) + ' ms)'))
        : (state.conn.appsScriptReady
            ? (state.lang === 'en' ? '⚡ Primary Worker busy — Apps Script OTP failover ready.' : '⚡ Worker หลักไม่ตอบสนอง — พร้อมส่ง OTP ผ่าน Apps Script สำรองค่ะ')
            : (state.lang === 'en' ? '⚠️ OTP Gateway unreachable.' : '⚠️ ติดต่อระบบส่ง OTP ไม่ได้ กรุณาตรวจสอบเครือข่ายค่ะ')));
    }
    if (state.screen === 'login' || state.screen === 'register') renderApp();
  }

  // Build official bilingual Rajavithi OTP email body for generic sendEmail/sendMail endpoints
  function buildOtpEmailContent(p, otpCode) {
    var isEn = (p && p.lang ? p.lang : state.lang) === 'en';
    var learnerName = String((p && p.name) || (isEn ? 'Clinician' : 'บุคลากรทางการแพทย์')).trim();
    var learnerId = String((p && p.license) || '').trim();
    var subject = isEn
      ? ('[organ cloud 2.0] Your 6-Digit Verification OTP: ' + otpCode)
      : ('[organ cloud 2.0] รหัสยืนยันตัวตน OTP 6 หลัก: ' + otpCode + ' — รพ.ราชวิถี');
    var plainBody = isEn
      ? ('Dear ' + learnerName + ',\n\nYour 6-digit verification OTP for organ cloud 2.0 (Rajavithi Hospital) is: ' + otpCode + '\nValid for 5 minutes.' + (learnerId ? ('\nYour Learner ID for future sign-in: ' + learnerId) : '') + '\n\nCenter of Excellence in Organ Transplantation, Rajavithi Hospital')
      : ('เรียน ' + learnerName + '\n\nรหัสยืนยันตัวตน (OTP 6 หลัก) สำหรับลงทะเบียน organ cloud 2.0 คือ: ' + otpCode + '\n(รหัสมีอายุใช้งาน 5 นาที)\n\nศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์');
    var htmlBody =
      '<div style="font-family:-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;max-width:520px;margin:0 auto;padding:24px;border-radius:18px;border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;">' +
        '<div style="font-size:11px;font-weight:700;letter-spacing:0.14em;color:#0284c7;text-transform:uppercase;">ORGAN CLOUD 2.0 • RAJAVITHI HOSPITAL COE</div>' +
        '<h2 style="margin:8px 0 12px;font-size:20px;color:#0f172a;">' + (isEn ? 'Clinician Verification Code (OTP)' : 'รหัสยืนยันตัวตนบุคลากรทางการแพทย์ (OTP)') + '</h2>' +
        '<p style="margin:0 0 14px;font-size:14px;color:#334155;">' + (isEn ? ('Hello ' + esc(learnerName) + ',') : ('เรียน ' + esc(learnerName))) + '</p>' +
        '<div style="text-align:center;padding:18px;border-radius:14px;background:#ffffff;border:1.5px solid #0284c7;margin:14px 0;">' +
          '<div style="font-size:11px;color:#64748b;margin-bottom:4px;">' + (isEn ? '6-DIGIT OTP (VALID FOR 5 MINUTES)' : 'รหัส OTP 6 หลัก (มีอายุใช้งาน 5 นาที)') + '</div>' +
          '<div style="font-size:34px;font-weight:700;letter-spacing:0.28em;color:#0284c7;font-family:monospace;">' + otpCode + '</div>' +
        '</div>' +
        (isEn && learnerId
          ? '<p style="margin:10px 0;font-size:13px;color:#0f766e;"><strong>Auto-Issued Learner ID (save for future login):</strong> <span style="font-family:monospace;">' + esc(learnerId) + '</span></p>'
          : '') +
        '<p style="margin:14px 0 0;font-size:11px;color:#64748b;">© 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital</p>' +
      '</div>';
    return { subject: subject, body: plainBody, htmlBody: htmlBody };
  }

  // Resilient Multi-Action OTP Sender (Tries learn-auth-cloud -> Worker -> Apps Script across supported action names)
  async function sendOtpResilient(payload) {
    var auth = getAuth();
    var p = payload || {};
    var authErr = '';

    // 1. Try primary learn-auth-cloud.js method first
    if (auth && typeof auth.sendOtpEmail === 'function') {
      try {
        var res = await auth.sendOtpEmail(p);
        if (res && res.ok) return res;
        authErr = (res && res.error) ? String(res.error) : '';
      } catch (eAuth) {
        authErr = (eAuth && eAuth.message) ? String(eAuth.message) : '';
      }
    }

    // 2. Preview / non-host sandbox demo fallback
    if (!global.__RJ_IS_REAL_HOST) {
      return {
        ok: true,
        demoMode: true,
        channel: 'Preview Sandbox',
        expectedCode: '202788',
        expiresAt: Date.now() + 5 * 60 * 1000
      };
    }

    var cfg = global.RJCLOUD_CONFIG || {};
    var otpCode = String(Math.floor(100000 + Math.random() * 900000));
    var mail = buildOtpEmailContent(p, otpCode);
    var gwUrl = String((auth && auth.WORKER_URL) || cfg.gatewayUrl || 'https://organ-cloud-api.jiravut-rj.workers.dev').trim();
    var gasUrl = String((auth && auth.APPS_SCRIPT_URL) || cfg.appsScriptUrl || '').trim();

    var targets = [];
    if (gwUrl) {
      var gwActions = ['sendOTP', 'sendEmailOtp', 'sendEmailOTP', 'sendOtpEmail', 'requestOTP', 'requestOtp', 'sendEmail', 'sendMail'];
      // Only retry lowercase sendOtp on Worker if auth module didn't already reject it
      if (!/sendOtp/i.test(authErr)) gwActions.unshift('sendOtp');
      targets.push({ name: 'Cloudflare Worker', url: gwUrl, actions: gwActions });
    }
    if (gasUrl) {
      targets.push({
        name: 'Apps Script',
        url: gasUrl,
        actions: ['sendOtp', 'sendOTP', 'sendEmailOtp', 'sendEmailOTP', 'sendOtpEmail', 'requestOTP', 'sendEmail', 'sendMail']
      });
    }

    var lastErr = authErr || 'Network unavailable';
    for (var i = 0; i < targets.length; i++) {
      var tgt = targets[i];
      for (var j = 0; j < tgt.actions.length; j++) {
        var actName = tgt.actions[j];
        try {
          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 9000) : null;
          var resp = await fetch(tgt.url, {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: actName,
              email: p.email,
              to: p.email,
              recipient: p.email,
              name: p.name,
              license: p.license,
              lang: p.lang || state.lang,
              otp: otpCode,
              code: otpCode,
              otpCode: otpCode,
              subject: mail.subject,
              body: mail.body,
              message: mail.body,
              htmlBody: mail.htmlBody
            }),
            signal: ctrl ? ctrl.signal : undefined
          });
          if (tm) clearTimeout(tm);
          var txt = await resp.text();
          var data = {};
          try { data = JSON.parse(txt || '{}'); } catch (_) {}

          var isSuccess = Boolean(
            resp.ok && (
              data.ok === true ||
              data.success === true ||
              data.sent === true ||
              data.status === 'ok' ||
              data.status === 'success'
            )
          );
          if (isSuccess) {
            return {
              ok: true,
              demoMode: false,
              channel: tgt.name + ' (' + actName + ')',
              expectedCode: String(data.otp || data.code || data.otpCode || otpCode),
              expiresAt: Date.now() + 5 * 60 * 1000
            };
          }

          var errStr = String(data.error || data.message || (!resp.ok ? ('HTTP ' + resp.status) : '')).trim();
          if (errStr) lastErr = errStr;
          // If server rejects with unsupported action, continue cleanly to next candidate action
          var isUnsupportedAction = /(ไม่พบคำสั่ง|unsupported|unknown\s*action|invalid\s*action|not\s*found)/i.test(errStr);
          if (!isUnsupportedAction && errStr) {
            // Real email/quota error from a valid handler -> stop trying other actions on same host and try backup host
            break;
          }
        } catch (eNet) {
          lastErr = (eNet && eNet.message) ? String(eNet.message) : lastErr;
          break; // Network/CORS failure on this host -> jump straight to next host
        }
      }
    }
    return { ok: false, error: lastErr };
  }

  async function verifyOtpResilient(params) {
    var auth = getAuth();
    var p = params || {};
    var entered = String(p.entered || '').replace(/\D/g, '').trim();
    if (entered.length !== 6) return { ok: false, reason: 'invalid' };
    if (p.expiresAt && Date.now() > Number(p.expiresAt)) return { ok: false, reason: 'expired' };

    // 1. Direct match against confirmed expectedCode (from client-generated or echoed OTP)
    if (p.expectedCode && entered === String(p.expectedCode)) {
      return { ok: true };
    }

    // 2. Try primary learn-auth-cloud verification
    if (auth && typeof auth.verifyOtpCode === 'function') {
      try {
        var vr = await auth.verifyOtpCode(p);
        if (vr && vr.ok === true) return vr;
      } catch (_) {}
    }

    // 3. Try server-side verifyOTP / verifyOtp on Worker & Apps Script
    if (global.__RJ_IS_REAL_HOST) {
      var cfg = global.RJCLOUD_CONFIG || {};
      var urls = [
        String((auth && auth.WORKER_URL) || cfg.gatewayUrl || '').trim(),
        String((auth && auth.APPS_SCRIPT_URL) || cfg.appsScriptUrl || '').trim()
      ].filter(Boolean);
      var vActions = ['verifyOTP', 'verifyOtp'];
      for (var i = 0; i < urls.length; i++) {
        for (var j = 0; j < vActions.length; j++) {
          try {
            var resp = await fetch(urls[i], {
              method: 'POST',
              redirect: 'follow',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({ action: vActions[j], email: p.email, otp: entered, code: entered })
            });
            if (!resp.ok) continue;
            var d = JSON.parse((await resp.text()) || '{}');
            if (d && (d.ok === true || d.valid === true || d.verified === true)) return { ok: true };
          } catch (_) {}
        }
      }
    }
    return { ok: false, reason: 'mismatch' };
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
    cancelPretestCountdown();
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

    if (state.screen === 'exam_result' && state.examResult && state.examResult.examType === 'pretest') {
      startPretestAutoRedirectLoop();
    }

    if (state.screen === 'certificate') {
      requestAnimationFrame(drawCertificateNow);
    }
  }

  // ==========================================================================
  // 8. COMPLETE EVENT BINDINGS FOR ALL 9 SCREENS
  // ==========================================================================
  function bindEvents(root) {
    var auth = getAuth();
    var suite = getCertSuite();
    var moph = getMophDir();
    var isEn = state.lang === 'en';

    // Shared header & footer controls
    var backBtn = root.querySelector('#btnNavBack');
    if (backBtn) backBtn.addEventListener('click', function () {
      cancelPretestCountdown();
      state.pretestCountdownEndTs = 0;
      if (state.screen === 'register') state.screen = 'login';
      else if (state.screen === 'login') state.screen = 'welcome';
      else state.screen = state.user ? 'classroom' : 'welcome';
      renderApp();
    });

    var themeBtn = root.querySelector('#btnThemeSwitch');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    root.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLanguage(b.getAttribute('data-set-lang')); });
    });

    var gpuBtn = root.querySelector('#btnGpuTier');
    if (gpuBtn) gpuBtn.addEventListener('click', function () {
      if (cosmosEngine && typeof cosmosEngine.cycleTier === 'function') cosmosEngine.cycleTier();
    });

    var hdrVoice = root.querySelector('#btnHeaderKeynoteVoice');
    if (hdrVoice) hdrVoice.addEventListener('click', function () {
      if (audioEngine && typeof audioEngine.triggerKeynoteVoiceSync === 'function') {
        audioEngine.triggerKeynoteVoiceSync(state.lang, false);
      }
    });

    var ipBtn = root.querySelector('#btnLearnIpNotice');
    if (ipBtn) ipBtn.addEventListener('click', openLearnIpModal);

    // 1) GATE SCREEN
    if (state.screen === 'gate') {
      var enterV = root.querySelector('#btnGateEnterVoice');
      if (enterV) enterV.addEventListener('click', function () {
        if (cosmosEngine && typeof cosmosEngine.triggerWarp === 'function') cosmosEngine.triggerWarp();
        state.screen = 'welcome';
        renderApp();
        if (audioEngine && typeof audioEngine.triggerKeynoteVoiceSync === 'function') {
          audioEngine.triggerKeynoteVoiceSync(state.lang, true);
        }
      });
      var enterS = root.querySelector('#btnGateEnterSilent');
      if (enterS) enterS.addEventListener('click', function () {
        stopVoices();
        if (cosmosEngine && typeof cosmosEngine.triggerWarp === 'function') cosmosEngine.triggerWarp();
        state.screen = 'welcome';
        renderApp();
      });
      return;
    }

    // 2) WELCOME SCREEN
    if (state.screen === 'welcome') {
      var goLogin = root.querySelector('#btnGoLoginCheck');
      if (goLogin) goLogin.addEventListener('click', function () {
        stopVoices();
        state.screen = 'login';
        renderApp();
        if (!state.conn.checked) runConnectionCheck(false);
      });
      return;
    }

    // 3) LOGIN CHECK SCREEN
    if (state.screen === 'login') {
      var chkBtn = root.querySelector('#btnCheckConn');
      if (chkBtn) chkBtn.addEventListener('click', function () { runConnectionCheck(true); });

      var credInp = root.querySelector('#inpLoginCred');
      if (credInp) credInp.addEventListener('input', function () { state.loginInput = credInp.value; });

      var resumeBtn = root.querySelector('#btnResumeLocalSaved');
      if (resumeBtn) resumeBtn.addEventListener('click', function () {
        var saved = auth ? auth.getSavedUser() : null;
        if (!saved) return;
        state.user = saved;
        var hasPre = Boolean(saved.pretest && saved.pretest !== '-');
        state.screen = hasPre ? 'classroom' : 'pretest';
        state.examAnswers = {};
        renderApp();
        syncCloudNow();
      });

      var newRegBtn = root.querySelector('#btnGoNewRegister');
      if (newRegBtn) newRegBtn.addEventListener('click', function () {
        state.regMode = isEn ? 'intl' : 'thai';
        state.regForm = createBlankRegForm();
        state.otpSent = false;
        state.otpCodeInput = '';
        state.otpStatusMsg = '';
        state.otpStatusError = false;
        state.screen = 'register';
        renderApp();
        if (!state.conn.checked) runConnectionCheck(false);
      });

      var swapBtn = root.querySelector('#btnSwapLoginLang');
      if (swapBtn) swapBtn.addEventListener('click', function () {
        setLanguage(isEn ? 'th' : 'en');
      });

      var loginForm = root.querySelector('#loginCheckForm');
      if (loginForm) loginForm.addEventListener('submit', async function (ev) {
        ev.preventDefault();
        var raw = String(state.loginInput || (credInp ? credInp.value : '')).trim();
        if (!raw) {
          showToast(isEn ? 'Please enter your E-mail or Learner ID.' : 'กรุณากรอกเลขที่ใบอนุญาตประกอบวิชาชีพค่ะ');
          return;
        }
        state.loginBusy = true;
        renderApp();
        var found = null;
        try {
          if (auth && typeof auth.lookupUserByCredential === 'function') {
            found = await auth.lookupUserByCredential(raw);
          } else if (auth) {
            var localU = auth.getSavedUser();
            if (localU && (String(localU.license || '').toUpperCase() === raw.toUpperCase() || String(localU.email || '').toLowerCase() === raw.toLowerCase())) {
              found = localU;
            }
          }
        } catch (_) {}
        state.loginBusy = false;

        if (found) {
          state.user = found;
          if (auth) auth.saveUserLocalAndCloud(found, false);
          var preOk = Boolean(found.pretest && found.pretest !== '-');
          state.screen = preOk ? 'classroom' : 'pretest';
          state.examAnswers = {};
          showToast(isEn ? ('Welcome back, ' + (found.name || 'Clinician')) : ('ยินดีต้อนรับกลับค่ะ คุณ' + (found.name || 'ผู้เรียน')));
          renderApp();
          syncCloudNow();
        } else {
          state.regMode = isEn ? 'intl' : 'thai';
          state.regForm = createBlankRegForm();
          if (isValidEmailFormat(raw)) state.regForm.email = raw;
          else state.regForm.license = raw;
          state.otpSent = false;
          state.otpCodeInput = '';
          state.otpStatusMsg = isEn
            ? 'No existing profile found — please complete your clinician registration below.'
            : 'ยังไม่พบข้อมูลลงทะเบียนเดิม กรุณากรอกข้อมูลเพื่อลงทะเบียนและรับรหัส OTP 6 หลักค่ะ';
          state.otpStatusError = false;
          state.screen = 'register';
          renderApp();
        }
      });
      return;
    }

    // 4) REGISTER & 6-DIGIT OTP SCREEN
    if (state.screen === 'register') {
      var chkR = root.querySelector('#btnCheckConn');
      if (chkR) chkR.addEventListener('click', function () { runConnectionCheck(true); });

      var f = state.regForm;
      var otherVal = (moph && moph.OTHER_VALUE) ? moph.OTHER_VALUE : '__OTHER__';

      root.querySelectorAll('[data-pick-prof]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          f.professionGroup = btn.getAttribute('data-pick-prof') || '';
          renderApp();
        });
      });

      var bindText = function (sel, key) {
        var inp = root.querySelector(sel);
        if (inp) inp.addEventListener('input', function () { f[key] = inp.value; });
      };
      bindText('#inpName', 'name');
      bindText('#inpLicense', 'license');
      bindText('#inpCountry', 'country');
      bindText('#inpHospitalIntl', 'hospital');
      bindText('#inpHospitalCustom', 'hospitalCustom');
      bindText('#inpWorkAreaText', 'workAreaCustom');
      bindText('#inpPhone', 'phone');
      bindText('#inpEmail', 'email');
      bindText('#inpRegionText', 'region');
      bindText('#inpProvince', 'province');

      var emailIntl = root.querySelector('#inpEmailIntl');
      if (emailIntl) emailIntl.addEventListener('input', function () {
        f.email = emailIntl.value;
        var autoId = deriveIntlIdSafe(f.email);
        var wrap = root.querySelector('#autoIntlIdWrap');
        var valEl = root.querySelector('#autoIntlIdVal');
        if (wrap) wrap.classList.toggle('hidden', !autoId);
        if (valEl) valEl.textContent = autoId;
      });

      var copyAutoBtn = root.querySelector('#btnCopyAutoId');
      if (copyAutoBtn) copyAutoBtn.addEventListener('click', function () {
        var idVal = deriveIntlIdSafe(f.email);
        if (idVal && copyTextSafe(idVal)) showToast('✓ Copied Learner ID: ' + idVal);
      });

      var regSel = root.querySelector('#inpRegion');
      if (regSel) regSel.addEventListener('change', function () {
        f.region = regSel.value;
        f.hospital = '';
        f.hospitalCustom = '';
        f.province = f.region === 'R13' ? 'กรุงเทพมหานคร' : '';
        renderApp();
      });

      var hospSel = root.querySelector('#inpHospitalSelect');
      if (hospSel) hospSel.addEventListener('change', function () {
        f.hospital = hospSel.value;
        if (f.hospital && f.hospital !== otherVal && moph && typeof moph.findProvinceByHospital === 'function') {
          f.province = moph.findProvinceByHospital(f.hospital, f.region) || (f.region === 'R13' ? 'กรุงเทพมหานคร' : '');
        } else if (f.hospital === otherVal) {
          f.province = f.region === 'R13' ? 'กรุงเทพมหานคร' : '';
        }
        renderApp();
      });

      var provSel = root.querySelector('#inpProvinceSelect');
      if (provSel) provSel.addEventListener('change', function () { f.province = provSel.value; });

      var otpInp = root.querySelector('#inpOtpCode');
      if (otpInp) otpInp.addEventListener('input', function () {
        state.otpCodeInput = otpInp.value.replace(/\D/g, '').slice(0, 6);
        otpInp.value = state.otpCodeInput;
      });

      async function doSendOtp() {
        var isIntl = state.regMode === 'intl' || isEn;
        if (!f.professionGroup) {
          state.otpStatusMsg = isEn ? 'Please select your profession group.' : 'กรุณาเลือกกลุ่มวิชาชีพของท่านก่อนค่ะ';
          state.otpStatusError = true;
          renderApp();
          return;
        }
        if (!isValidEmailFormat(f.email)) {
          state.otpStatusMsg = isEn ? 'Please enter a valid email address.' : 'กรุณากรอกอีเมลให้ถูกต้องก่อนรับรหัส OTP ค่ะ';
          state.otpStatusError = true;
          renderApp();
          return;
        }
        var finalLicense = isIntl ? deriveIntlIdSafe(f.email) : String(f.license || '').trim().toUpperCase();
        state.otpBusy = true;
        state.otpStatusMsg = '';
        state.otpStatusError = false;
        renderApp();

        var sent = await sendOtpResilient({
          email: String(f.email || '').trim().toLowerCase(),
          name: String(f.name || '').trim(),
          license: finalLicense,
          lang: state.lang
        });
        state.otpBusy = false;

        if (sent && sent.ok) {
          state.otpSent = true;
          state.otpExpectedCode = String(sent.expectedCode || '');
          state.otpExpiresAt = sent.expiresAt || (Date.now() + 5 * 60 * 1000);
          state.otpStatusError = false;
          state.otpStatusMsg = sent.demoMode
            ? (isEn ? 'Preview Sandbox OTP: 202788' : 'โหมดพรีวิว — รหัส OTP ทดสอบคือ 202788 ค่ะ')
            : (isEn ? ('✓ 6-digit OTP sent via ' + (sent.channel || 'Email') + '. Please check your inbox.') : ('✓ ส่งรหัส OTP 6 หลักไปยังอีเมลของท่านเรียบร้อยแล้วค่ะ (ตรวจสอบกล่องจดหมายหรือ Spam)'));
          startOtpResendCountdown();
        } else {
          state.otpStatusError = true;
          state.otpStatusMsg = (isEn ? '⚠️ Failed to send OTP: ' : '⚠️ ส่ง OTP ไม่สำเร็จ: ') + String((sent && sent.error) || 'Network error');
        }
        renderApp();
      }

      var regFormEl = root.querySelector('#regFormEl');
      if (regFormEl) regFormEl.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!state.otpSent) doSendOtp();
      });

      var resendBtn = root.querySelector('#btnResendOtp');
      if (resendBtn) resendBtn.addEventListener('click', doSendOtp);

      var verifyBtn = root.querySelector('#btnVerifyOtp');
      if (verifyBtn) verifyBtn.addEventListener('click', async function () {
        var code = String(state.otpCodeInput || '').replace(/\D/g, '').trim();
        if (code.length !== 6) {
          state.otpStatusError = true;
          state.otpStatusMsg = isEn ? 'Please enter the 6-digit OTP code.' : 'กรุณากรอกรหัส OTP ให้ครบ 6 หลักค่ะ';
          renderApp();
          return;
        }
        state.otpVerifyBusy = true;
        renderApp();

        var vr = await verifyOtpResilient({
          email: String(f.email || '').trim().toLowerCase(),
          entered: code,
          expectedCode: state.otpExpectedCode,
          expiresAt: state.otpExpiresAt
        });
        state.otpVerifyBusy = false;

        if (!vr || !vr.ok) {
          state.otpStatusError = true;
          state.otpStatusMsg = (vr && vr.reason === 'expired')
            ? (isEn ? 'OTP expired. Please request a new code.' : 'รหัส OTP หมดอายุแล้ว กรุณากดส่งรหัสใหม่ค่ะ')
            : (isEn ? 'Incorrect 6-digit OTP code.' : 'รหัส OTP 6 หลักไม่ถูกต้อง กรุณาตรวจสอบอีกครั้งค่ะ');
          renderApp();
          return;
        }

        var isIntl = state.regMode === 'intl' || isEn;
        var finalHosp = (!isIntl && f.hospital === otherVal) ? String(f.hospitalCustom || '').trim() : String(f.hospital || '').trim();
        var finalLic = isIntl ? deriveIntlIdSafe(f.email) : String(f.license || '').trim().toUpperCase();
        var eb = getExamBankMod();
        var newUser = {
          name: String(f.name || '').trim(),
          professionGroup: f.professionGroup,
          license: finalLic,
          country: isIntl ? String(f.country || '').trim() : 'Thailand',
          region: isIntl ? 'INTL' : String(f.region || 'R13'),
          hospital: finalHosp || 'โรงพยาบาลราชวิถี',
          province: isIntl ? String(f.country || '').trim() : String(f.province || 'กรุงเทพมหานคร'),
          workArea: String(f.workAreaCustom || '').trim(),
          phone: String(f.phone || '').trim(),
          email: String(f.email || '').trim().toLowerCase(),
          completedLessons: [],
          studySeconds: 0,
          pretest: '-',
          posttest: '-',
          createdAt: new Date().toISOString()
        };
        if (eb && typeof eb.assignOrGetUserExamSet === 'function') {
          eb.assignOrGetUserExamSet(newUser);
        }
        state.user = newUser;
        if (auth) auth.saveUserLocalAndCloud(newUser, true);
        clearInterval(otpResendTimer);
        state.examAnswers = {};
        state.examUnansweredAlert = [];
        state.screen = 'pretest';
        showToast(isEn ? '✓ Registration verified! Starting Pre-test...' : '✓ ยืนยันตัวตนสำเร็จ! กำลังเข้าสู่แบบทดสอบก่อนเรียน (Pre-test)...');
        renderApp();
      });
      return;
    }

    // 5) CLASSROOM SCREEN
    if (state.screen === 'classroom') {
      var aiBtn = root.querySelector('#btnOpenAiMaster');
      if (aiBtn) aiBtn.addEventListener('click', function () {
        var api = global.RJCLOUD_MENTOR_MASTER || global.RJMentorMaster;
        if (api && typeof api.open === 'function') api.open('guide');
      });

      var logoutBtn = root.querySelector('#btnLogoutLearner');
      if (logoutBtn) logoutBtn.addEventListener('click', function () {
        flushLiveStudyElapsed(true);
        stopVoices();
        if (auth && typeof auth.clearSavedUser === 'function') auth.clearSavedUser();
        else { try { localStorage.removeItem('rjcloud_user_v2'); } catch (_) {} }
        state.user = null;
        state.screen = 'welcome';
        showToast(isEn ? 'Signed out cleanly.' : 'ออกจากระบบเรียบร้อยแล้วค่ะ (เวลาเรียนถูกบันทึกบน Cloud แล้ว)');
        renderApp();
      });

      var popBtn = root.querySelector('#btnPopoutVideoSafe');
      if (popBtn) popBtn.addEventListener('click', function () { flushLiveStudyElapsed(true); });

      root.querySelectorAll('[data-step-go]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-step-go');
          var meta = auth.getUserProgressMeta(state.user, { liveConfig: state.liveConfig, remoteExamConfig: state.remoteExamConfig });
          if (act === 'skilllab') {
            flushLiveStudyElapsed(true);
            global.location.href = './aiskilllab.html?lang=' + encodeURIComponent(state.lang);
            return;
          }
          if (act === 'posttest' && !meta.canPosttest) {
            showToast(isEn ? 'Complete at least 80% of the 20 modules to unlock Post-test.' : 'กรุณาศึกษาบทเรียนครบอย่างน้อย 80% เพื่อปลดล็อก Post-test ค่ะ');
            return;
          }
          if (act === 'certificate' && !meta.canCert) {
            showToast(isEn ? 'Pass the Post-test (≥80%) to unlock your QR Certificate & A4 Letter.' : 'กรุณาทำ Post-test ให้ผ่านเกณฑ์เพื่อปลดล็อกใบประกาศฯ และหนังสือรับรอง A4 ค่ะ');
            return;
          }
          if (act === 'pretest' || act === 'posttest') {
            flushLiveStudyElapsed(true);
            stopVoices();
            state.examAnswers = {};
            state.examUnansweredAlert = [];
            state.screen = act;
            renderApp();
          } else if (act === 'certificate') {
            flushLiveStudyElapsed(true);
            stopVoices();
            state.screen = 'certificate';
            renderApp();
          }
        });
      });

      var mods = auth ? auth.getMergedModules(state.remoteLessons) : [];
      var activeMod = mods.find(function (m) { return m.id === state.selectedLessonId; }) || mods[0];

      var lesVoice = root.querySelector('#btnLessonVoice');
      if (lesVoice && activeMod) lesVoice.addEventListener('click', function () {
        if (audioEngine && typeof audioEngine.playDetailedLessonVoice === 'function') {
          audioEngine.playDetailedLessonVoice(activeMod, state.lang);
        }
      });

      var togDone = root.querySelector('#btnToggleModDone');
      if (togDone && activeMod) togDone.addEventListener('click', function () {
        if (!state.user) return;
        var arr = Array.isArray(state.user.completedLessons) ? state.user.completedLessons.slice() : [];
        var idx = arr.indexOf(activeMod.id);
        if (idx === -1) arr.push(activeMod.id);
        else arr.splice(idx, 1);
        state.user.completedLessons = arr;
        flushLiveStudyElapsed(true);
        if (auth) auth.saveUserLocalAndCloud(state.user, true);
        renderApp();
      });

      var prevM = root.querySelector('#btnPrevMod');
      if (prevM) prevM.addEventListener('click', function () {
        if (state.selectedLessonId > 1) { stopVoices(); state.selectedLessonId -= 1; renderApp(); }
      });

      var nextM = root.querySelector('#btnNextMod');
      if (nextM) nextM.addEventListener('click', function () {
        if (state.selectedLessonId < mods.length) { stopVoices(); state.selectedLessonId += 1; renderApp(); }
      });

      root.querySelectorAll('[data-pick-mod]').forEach(function (b) {
        b.addEventListener('click', function () {
          stopVoices();
          state.selectedLessonId = parseInt(b.getAttribute('data-pick-mod'), 10) || 1;
          renderApp();
        });
      });
      return;
    }

    // 6) PRE-TEST & POST-TEST EXAM SCREEN (PAIRED KPI SET 1–3)
    if (state.screen === 'pretest' || state.screen === 'posttest') {
      var isPost = state.screen === 'posttest';
      var payload = getPairedExamPayload(state.screen);
      var bank = payload.bank;
      var assignedSetId = payload.setId;
      var passPct = auth ? auth.getExamPassPercent(state.remoteExamConfig) : 80;

      root.querySelectorAll('[data-exam-pick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var parts = String(btn.getAttribute('data-exam-pick') || '').split(':');
          var qi = parseInt(parts[0], 10);
          var oi = parseInt(parts[1], 10);
          if (!Number.isFinite(qi) || !Number.isFinite(oi)) return;
          state.examAnswers[qi] = oi;
          var mIdx = state.examUnansweredAlert.indexOf(qi);
          if (mIdx !== -1) state.examUnansweredAlert.splice(mIdx, 1);
          updateExamChoiceUi(root, qi, oi, bank.length);
        });
      });

      root.querySelectorAll('[data-exam-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var qi = parseInt(btn.getAttribute('data-exam-jump'), 10);
          var card = root.querySelector('#examCard_' + qi);
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });

      var subBtn = root.querySelector('#btnSubmitExam');
      if (subBtn) subBtn.addEventListener('click', function () {
        var missing = [];
        for (var i = 0; i < bank.length; i++) {
          if (state.examAnswers[i] === undefined) missing.push(i);
        }
        if (missing.length > 0) {
          state.examUnansweredAlert = missing;
          showToast(isEn
            ? ('Please answer ' + missing.length + ' remaining question(s) (starting at #' + (missing[0] + 1) + ').')
            : ('ยังตอบไม่ครบอีก ' + missing.length + ' ข้อ (เริ่มที่ข้อที่ ' + (missing[0] + 1) + ') ค่ะ'));
          renderApp();
          var firstCard = document.getElementById('examCard_' + missing[0]);
          if (firstCard) firstCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }

        var eb = getExamBankMod();
        var graded = (eb && typeof eb.gradeExam === 'function')
          ? eb.gradeExam(state.screen, state.examAnswers, bank, passPct)
          : auth.gradeExam(state.screen, state.examAnswers, bank, passPct);

        // Enforce exact 32/40 (>= 80%) pass rule on Post-test
        var minCorrectRequired = Math.ceil((graded.total || bank.length || 40) * (passPct / 100));
        graded.passed = Boolean((graded.correct || 0) >= minCorrectRequired && graded.pct >= passPct);

        if (!state.user) state.user = (auth ? auth.getSavedUser() : null) || { name: 'ผู้เรียนคลินิก', license: 'GUEST', completedLessons: [] };
        state.user.examSetId = assignedSetId;

        if (isPost) {
          state.user.posttest = graded.scoreStr;
          state.user.posttestPercent = graded.pct;
          state.user.posttestSetId = assignedSetId;
          state.user.posttestAttempts = Number(state.user.posttestAttempts || 0) + 1;
          var preBasePct = parseUserPretestPercent(state.user);
          if (preBasePct !== null) {
            state.user.pretestPercent = preBasePct;
            state.user.kpiGainPercent = graded.pct - preBasePct;
          }
          if (graded.passed) {
            state.user.passed = true;
            state.user.status = 'ผ่าน';
            state.user.passedAt = state.user.passedAt || new Date().toISOString();
          }
          state.pretestCountdownEndTs = 0;
        } else {
          state.user.pretest = graded.scoreStr;
          state.user.pretestPercent = graded.pct;
          state.user.pretestSetId = assignedSetId;
          state.pretestCountdownEndTs = Date.now() + 5000;
        }

        if (auth) auth.saveUserLocalAndCloud(state.user, true);
        state.examResult = Object.assign({ examType: state.screen, setId: assignedSetId, passPercent: passPct, minCorrectRequired: minCorrectRequired }, graded);
        state.examReviewFilter = 'all';
        state.screen = 'exam_result';
        renderApp();
        try { global.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {}
      });
      return;
    }

    // 7) EXAM RESULT SCREEN
    if (state.screen === 'exam_result') {
      var ro = state.examResult;
      var goNextFromResult = function () {
        cancelPretestCountdown();
        state.pretestCountdownEndTs = 0;
        state.screen = (ro && ro.examType === 'posttest' && ro.passed) ? 'certificate' : 'classroom';
        renderApp();
        try { global.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {}
      };
      var retakePostFromResult = function () {
        cancelPretestCountdown();
        state.pretestCountdownEndTs = 0;
        state.examAnswers = {};
        state.examUnansweredAlert = [];
        state.screen = 'posttest';
        renderApp();
        try { global.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {}
      };

      root.querySelectorAll('[data-rev-filter]').forEach(function (b) {
        b.addEventListener('click', function () { state.examReviewFilter = b.getAttribute('data-rev-filter'); renderApp(); });
      });
      root.querySelectorAll('[data-review-mod]').forEach(function (b) {
        b.addEventListener('click', function () {
          cancelPretestCountdown();
          state.pretestCountdownEndTs = 0;
          state.selectedLessonId = parseInt(b.getAttribute('data-review-mod'), 10) || 1;
          state.screen = 'classroom';
          renderApp();
        });
      });

      var nb = root.querySelector('#btnResultNextStep');
      if (nb) nb.addEventListener('click', goNextFromResult);
      var nbBot = root.querySelector('#btnResultNextStepBottom');
      if (nbBot) nbBot.addEventListener('click', goNextFromResult);

      var backClassBtn = root.querySelector('#btnBackClassroomFromResult');
      if (backClassBtn) backClassBtn.addEventListener('click', function () {
        cancelPretestCountdown();
        state.pretestCountdownEndTs = 0;
        state.screen = 'classroom';
        renderApp();
      });

      var rt = root.querySelector('#btnRetakePosttest');
      if (rt) rt.addEventListener('click', retakePostFromResult);
      var rtBot = root.querySelector('#btnRetakePosttestBottom');
      if (rtBot) rtBot.addEventListener('click', retakePostFromResult);
      return;
    }

    // 7) EXAM RESULT SCREEN
    if (state.screen === 'exam_result') {
      var ro = state.examResult;
      root.querySelectorAll('[data-rev-filter]').forEach(function (b) {
        b.addEventListener('click', function () { state.examReviewFilter = b.getAttribute('data-rev-filter'); renderApp(); });
      });
      root.querySelectorAll('[data-review-mod]').forEach(function (b) {
        b.addEventListener('click', function () {
          cancelPretestCountdown();
          state.pretestCountdownEndTs = 0;
          state.selectedLessonId = parseInt(b.getAttribute('data-review-mod'), 10) || 1;
          state.screen = 'classroom';
          renderApp();
        });
      });
      var nb = root.querySelector('#btnResultNextStep');
      if (nb) nb.addEventListener('click', function () {
        cancelPretestCountdown();
        state.pretestCountdownEndTs = 0;
        state.screen = (ro && ro.examType === 'posttest' && ro.passed) ? 'certificate' : 'classroom';
        renderApp();
      });
      var rt = root.querySelector('#btnRetakePosttest');
      if (rt) rt.addEventListener('click', function () {
        cancelPretestCountdown();
        state.pretestCountdownEndTs = 0;
        state.examAnswers = {};
        state.examUnansweredAlert = [];
        state.screen = 'posttest';
        renderApp();
      });
      return;
    }

    // 8) CERTIFICATE & OFFICIAL A4 LETTER SCREEN
    if (state.screen === 'certificate') {
      var tCert = root.querySelector('#btnTabCert');
      var tLet = root.querySelector('#btnTabLetter');
      if (tCert) tCert.addEventListener('click', function () { state.certDocTab = 'cert'; renderApp(); });
      if (tLet) tLet.addEventListener('click', function () { state.certDocTab = 'letter'; renderApp(); });

      root.querySelectorAll('[data-csat-star]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (!state.user) return;
          state.user.satisfactionScore = parseInt(b.getAttribute('data-csat-star'), 10) || 5;
          renderApp();
        });
      });

      var csatInp = root.querySelector('#inpCsatComment');
      if (csatInp) csatInp.addEventListener('input', function () {
        if (state.user) state.user.csatComment = csatInp.value;
      });

      var saveCsat = root.querySelector('#btnSaveCsat');
      if (saveCsat) saveCsat.addEventListener('click', function () {
        if (!state.user) return;
        if (!state.user.satisfactionScore) state.user.satisfactionScore = 5;
        state.user.csatSavedAt = new Date().toISOString();
        if (auth) auth.saveUserLocalAndCloud(state.user, true);
        showToast(isEn ? '✓ Evaluation saved! Documents unlocked.' : '✓ บันทึกผลประเมินแล้ว ปลดล็อกใบประกาศฯ และหนังสือรับรอง A4 เรียบร้อยค่ะ');
        renderApp();
      });

      var dlPng = root.querySelector('#btnDownloadCertPng');
      if (dlPng) dlPng.addEventListener('click', function () {
        var cv = document.getElementById('certCanvasEl');
        if (!cv) return;
        if (suite && typeof suite.downloadCertificatePng === 'function') {
          suite.downloadCertificatePng(cv, state.user);
        } else {
          var a = document.createElement('a');
          a.download = 'organ-cloud-certificate-' + (state.user && state.user.certificateCode ? state.user.certificateCode : '2027') + '.png';
          a.href = cv.toDataURL('image/png');
          a.click();
        }
      });

      var prBtn = root.querySelector('#btnPrintCert');
      if (prBtn) prBtn.addEventListener('click', function () { global.print(); });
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
