/* ============================================================================
 * organ cloud 2.0 — Core Learning, Central Data Center, PDPA & 24kHz Audio Engine
 * File: learning-core.js (Zero-Build Standalone Module • v2027.93 Cloudflare Edge)
 * Public Exports: window.RJCLOUD_CORE (Alias: window.RJLearningCore)
 * ============================================================================ */

(function (global) {
  'use strict';

  // ============================================================================
  // 1. CONFIGURATION & BUILT-IN FALLBACK DEFAULTS
  // ============================================================================
  const STORAGE_KEYS = {
    STATE: 'rjcloud_organ_state_v2027',
    SESSION_BACKUP: 'rjcloud_active_session_v2027',
    USER_V2: 'rjcloud_user_v2',
    USER_LEGACY: 'rjcloud_user',
    GAS_URL: 'rjcloud_gas_url',
    THEME: 'rjcloud_theme_v2',
    SKILLLAB_HISTORY: 'rjcloud_skilllab_history_v2',
    SKILLLAB_ACTIVE_LICENSE: 'rjcloud_skilllab_active_license_v2',
    SKILLLAB_GPU_MODE: 'rjcloud_skilllab_gpu_mode_v2'
  };

  const DEFAULT_CLOUDFLARE_GATEWAY_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  const LEGACY_APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';

  const BUILTIN_CONFIG = {
    appName: 'organ cloud',
    themeName: 'organ cloud 2.0',
    edition: 'organ cloud 2.0 • Cloud AI (2027)',
    taglineEN: 'e-Learning Organ Donation Training',
    contactEmail: 'rjcloud.organ@gmail.com',
    appId: 'rjcloud-organ-2027',
    adminEmails: ['rjcloud.organ@gmail.com'],
    learningRules: {
      allowedUserTypes: ['เทียบโอน', 'เรียนต่อเนื่อง', 'เรียนใหม่'],
      minStudyPercent: 80,
      minPosttestPercent: 80
    },
    theme: {
      name: 'organ cloud 2.0',
      subtitle: 'Cloud AI',
      defaultMode: 'light',
      storageKey: 'rjcloud_theme_v2'
    },
    firebaseConfig: {
      apiKey: 'AIzaSyCpvK0FCVVk9dt0ylHn_VzUStl7540UsbY',
      authDomain: 'rj-cloud-organ.firebaseapp.com',
      projectId: 'rj-cloud-organ',
      storageBucket: 'rj-cloud-organ.firebasestorage.app',
      messagingSenderId: '1030088973707',
      appId: '1:1030088973707:web:8104bb1d90ac6a58f8e38e',
      measurementId: 'G-X5YLDTC6V4'
    },
    // ใช้ Cloudflare Worker Edge Gateway เป็นเส้นทางหลัก (พร้อมเก็บ Apps Script เดิมเป็นตัวสำรอง)
    gatewayUrl: DEFAULT_CLOUDFLARE_GATEWAY_URL,
    appsScriptUrl: DEFAULT_CLOUDFLARE_GATEWAY_URL,
    legacyAppsScriptUrl: LEGACY_APPS_SCRIPT_URL
  };

  /**
   * ตรวจหาหมายเลขบทเรียน 1–20 จากพารามิเตอร์หรือข้อความสรุป (รองรับทั้งไทยและอังกฤษ)
   * เพื่อดึงไฟล์เสียงสำเร็จรูป ./audio/elearn-lesson-{id}-(th|en).wav ก่อนยิง API
   */
  function detectLessonSummaryId(rawText, explicitIdOrOpts) {
    if (typeof explicitIdOrOpts === 'number' && explicitIdOrOpts >= 1 && explicitIdOrOpts <= 20) {
      return Math.floor(explicitIdOrOpts);
    }
    if (explicitIdOrOpts && typeof explicitIdOrOpts === 'object' && explicitIdOrOpts.lessonId) {
      const n = Number(explicitIdOrOpts.lessonId);
      if (n >= 1 && n <= 20) return Math.floor(n);
    }
    const text = String(rawText || '');
    const mNum = text.match(/(?:บทที่|Lesson)\s*(\d{1,2})\b/i);
    if (mNum) {
      const n = Number(mNum[1]);
      if (n >= 1 && n <= 20) return n;
    }
    const lessons = Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [];
    for (let i = 0; i < lessons.length; i++) {
      const title = String((lessons[i] && lessons[i].title) || '').trim();
      if (title && title.length >= 6 && text.indexOf(title) !== -1) {
        return Number(lessons[i].id);
      }
    }
    return 0;
  }

  /**
   * ตรวจสอบภาษาของเสียงสรุปบทเรียน (th / en) จากตัวเลือกหรือเนื้อหาข้อความ
   */
  function detectLessonAudioLang(rawText, explicitIdOrOpts) {
    if (explicitIdOrOpts && typeof explicitIdOrOpts === 'object' && explicitIdOrOpts.lang) {
      return String(explicitIdOrOpts.lang).toLowerCase() === 'en' ? 'en' : 'th';
    }
    const text = String(rawText || '');
    const thaiChars = (text.match(/[\u0E00-\u0E7F]/g) || []).length;
    const latinChars = (text.match(/[A-Za-z]/g) || []).length;
    if (latinChars >= 24 && thaiChars < 6) return 'en';
    return 'th';
  }

  /**
   * สร้างหรือดึงไฟล์เสียง AI สตูดิโอ 24kHz เท่านั้น:
   * 1) เช็กไฟล์สำเร็จรูปใน GitHub (./audio/elearn-lesson-{1..20}-(th|en).wav) ก่อน (0.04 วิ • 0 บาท)
   * 2) เช็กแคช IndexedDB ในเครื่อง
   * 3) สลับเรียก Cloudflare Worker Edge Gateway หลัก -> Apps Script สำรอง
   * กฎเหล็ก: ห้ามตกกลับไปใช้ window.speechSynthesis ของเบราว์เซอร์โดยเด็ดขาด
   */
  async function fetchStudioGuideBlob(text, gasUrl, voiceName, lessonIdOrOpts) {
    const cleanText = prepareNaturalThaiSpeech(text);
    const chosenVoice = voiceName || 'Sulafat';
    const cfg = getResolvedConfig();
    const primaryEndpoint = gasUrl || cfg.gatewayUrl || cfg.appsScriptUrl;
    const fallbackEndpoint = cfg.legacyAppsScriptUrl;

    if (!cleanText) throw new Error('ไม่มีข้อความสำหรับสร้างเสียงสตูดิโอ');

    // ด่านที่ 1: ดึงไฟล์เสียงสรุปบทเรียนสำเร็จรูป 1–20 (ไทย/อังกฤษ) จากโฟลเดอร์ ./audio/ ใน GitHub ก่อน (ฟรี 0 บาท)
    const matchedLessonId = detectLessonSummaryId(text, lessonIdOrOpts);
    const audioLang = detectLessonAudioLang(text, lessonIdOrOpts);
    if (matchedLessonId >= 1 && matchedLessonId <= 20 && global.location && /^https?:$/i.test(global.location.protocol || '')) {
      try {
        const staticRes = await fetch('./audio/elearn-lesson-' + matchedLessonId + '-' + audioLang + '.wav?v=202799');
        if (staticRes && staticRes.ok) {
          const staticBlob = await staticRes.blob();
          if (staticBlob && staticBlob.size > 4800) {
            return staticBlob;
          }
        }
      } catch (_) {}
    }

    if (!primaryEndpoint && !fallbackEndpoint) {
      throw new Error('ไม่พบปลายทางเซิร์ฟเวอร์เสียงสตูดิโอ (Gateway URL)');
    }

    const cacheKey = 'tts24k_' + chosenVoice + '_' + buildAnonTelemetryId(cleanText);
    const cached = await getCachedAudio(cacheKey);
    if (cached instanceof Blob && cached.size > 44) {
      return cached;
    }

    const endpointsToTry = [primaryEndpoint];
    if (fallbackEndpoint && fallbackEndpoint !== primaryEndpoint) {
      endpointsToTry.push(fallbackEndpoint);
    }

    let lastErr = new Error('เชื่อมต่อระบบเสียงสตูดิโอไม่สำเร็จ');

    for (let eIdx = 0; eIdx < endpointsToTry.length; eIdx++) {
      const endpoint = endpointsToTry[eIdx];
      if (!endpoint) continue;

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({
            action: 'callGeminiTTS',
            text: cleanText,
            voiceName: chosenVoice
          })
        });

        if (!res.ok) {
          lastErr = new Error('เชื่อมต่อระบบเสียงสตูดิโอไม่สำเร็จ (HTTP ' + res.status + ')');
          continue;
        }

        const rawText = await res.text();
        let data = {};
        try {
          data = JSON.parse(rawText || '{}');
        } catch (_) {
          lastErr = new Error('ข้อมูลตอบกลับจากเซิร์ฟเวอร์เสียงสตูดิโอไม่ถูกต้อง');
          continue;
        }

        const base64Audio =
          data.audioBase64 ||
          data.audio ||
          data.audioContent ||
          data.pcmBase64 ||
          data.wavBase64 ||
          (data.inlineData && data.inlineData.data) ||
          (data.data && (data.data.audioBase64 || data.data.audio || data.data.audioContent)) ||
          (data.result && (data.result.audioBase64 || data.result.audio)) ||
          (data.candidates &&
            data.candidates[0] &&
            data.candidates[0].content &&
            data.candidates[0].content.parts &&
            data.candidates[0].content.parts[0] &&
            data.candidates[0].content.parts[0].inlineData &&
            data.candidates[0].content.parts[0].inlineData.data);

        if (!base64Audio) {
          lastErr = new Error(data.error || 'ไม่พบข้อมูลเสียงสตูดิโอ 24kHz จากเซิร์ฟเวอร์');
          continue;
        }

        const mimeHint = String(
          data.mimeType ||
            (data.inlineData && data.inlineData.mimeType) ||
            (data.candidates &&
              data.candidates[0] &&
              data.candidates[0].content &&
              data.candidates[0].content.parts &&
              data.candidates[0].content.parts[0] &&
              data.candidates[0].content.parts[0].inlineData &&
              data.candidates[0].content.parts[0].inlineData.mimeType) ||
            ''
        );
        const rateMatch = mimeHint.match(/rate=(\d+)/i);
        const detectedRate = rateMatch ? Number(rateMatch[1]) : 24000;

        const wavBlob = pcm16ToWavBlob(base64Audio, detectedRate || 24000);
        if (!wavBlob || wavBlob.size <= 44) {
          lastErr = new Error('ข้อมูลเสียง 24kHz ที่ได้รับไม่สมบูรณ์ กรุณาลองใหม่อีกครั้ง');
          continue;
        }

        await setCachedAudio(cacheKey, wavBlob);
        return wavBlob;
      } catch (err) {
        lastErr = err instanceof Error ? err : new Error(String(err || 'Network error'));
      }
    }

    throw lastErr;
  }

  // ============================================================================
  // 8. UNIFIED SOFT DAYLIGHT THEME & ULTRA-SMOOTH PAGE TRANSITION ENGINE
  // ============================================================================
  const UNIFIED_THEME_KEY = 'rjcloud_theme_v2';
  let smoothVeilTimer = null;
  let smoothIsNavigating = false;
  let smoothTransitionsBound = false;

  /**
   * อ่านค่าธีมมาตรฐาน (ค่าเริ่มต้น = ธีมสว่าง 'light' เว้นแต่ผู้ใช้กดสลับเป็น 'dark' เอง)
   */
  function resolvePreferredTheme() {
    try {
      const saved = global.localStorage && global.localStorage.getItem(UNIFIED_THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch (_) {
      return 'light';
    }
  }

  /**
   * ใช้ธีมสว่าง/มืดทันทีพร้อมซิงค์คีย์กลางทั้งระบบ organ cloud 2.0
   */
  function applyPreferredTheme(mode, persist) {
    const nextMode = mode === 'dark' ? 'dark' : 'light';
    try {
      if (global.document && global.document.documentElement) {
        global.document.documentElement.setAttribute('data-theme', nextMode);
      }
      const meta = global.document && global.document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', nextMode === 'dark' ? '#1c222b' : '#e6ebf0');
      if (persist && global.localStorage) {
        global.localStorage.setItem(UNIFIED_THEME_KEY, nextMode);
        global.localStorage.setItem('rjcloud_theme', nextMode);
      }
    } catch (_) {}
    return nextMode;
  }

  /**
   * สร้างสไตล์และองค์ประกอบม่านเปลี่ยนหน้าแบบอัลตร้าสมูทกลาง (ใช้ร่วมกันทุกหน้าใน e-Learning)
   */
  function ensureSmoothVeilDom() {
    if (!global.document || !global.document.body) return null;

    if (!global.document.getElementById('organ-cloud-smooth-transition-css')) {
      const style = global.document.createElement('style');
      style.id = 'organ-cloud-smooth-transition-css';
      style.textContent = [
        '.oc-transition-veil {',
        '  position: fixed; inset: 0; z-index: 99990;',
        '  display: flex; flex-direction: column; align-items: center; justify-content: center;',
        '  gap: 14px; padding: 24px; pointer-events: none; opacity: 0; visibility: hidden;',
        '  background: radial-gradient(ellipse 72% 58% at 50% 44%, rgba(36, 120, 112, 0.12) 0%, rgba(217, 72, 107, 0.07) 38%, rgba(230, 235, 240, 0.98) 78%), #e6ebf0;',
        '  backdrop-filter: blur(24px) saturate(140%); -webkit-backdrop-filter: blur(24px) saturate(140%);',
        '  transition: opacity 0.58s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.58s ease;',
        '}',
        'html[data-theme="dark"] .oc-transition-veil {',
        '  background: radial-gradient(ellipse 72% 58% at 50% 44%, rgba(94, 234, 212, 0.14) 0%, rgba(253, 164, 175, 0.08) 38%, rgba(28, 34, 43, 0.98) 78%), #1c222b;',
        '}',
        '.oc-transition-veil.is-active { opacity: 1; visibility: visible; pointer-events: auto; }',
        '.oc-transition-core {',
        '  display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center;',
        '  transform: translate3d(0, 10px, 0) scale(0.95); opacity: 0;',
        '  transition: transform 0.56s cubic-bezier(0.16, 1, 0.3, 1) 0.05s, opacity 0.48s ease 0.05s;',
        '}',
        '.oc-transition-veil.is-active .oc-transition-core { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }',
        '.oc-transition-orb {',
        '  width: 48px; height: 48px; border-radius: 9999px;',
        '  border: 2.5px solid rgba(36, 120, 112, 0.20); border-top-color: #247870; border-right-color: #d9486b;',
        '  box-shadow: 0 0 22px rgba(36, 120, 112, 0.20); animation: ocVeilSpin 0.86s linear infinite;',
        '}',
        'html[data-theme="dark"] .oc-transition-orb {',
        '  border-color: rgba(94, 234, 212, 0.22); border-top-color: #5eead4; border-right-color: #fda4af;',
        '  box-shadow: 0 0 24px rgba(94, 234, 212, 0.24);',
        '}',
        '.oc-transition-brand {',
        '  font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 10.5px; font-weight: 700;',
        '  letter-spacing: 0.22em; text-transform: uppercase; color: #247870;',
        '}',
        'html[data-theme="dark"] .oc-transition-brand { color: #5eead4; }',
        '.oc-transition-label {',
        '  font-family: "Prompt", "Anuphan", -apple-system, sans-serif; font-size: 14px; font-weight: 700;',
        '  color: #1f2b38; margin: 0;',
        '}',
        'html[data-theme="dark"] .oc-transition-label { color: #f4f7fb; }',
        '@keyframes ocVeilSpin { to { transform: rotate(360deg); } }'
      ].join('\n');
      global.document.head.appendChild(style);
    }

    let veil = global.document.getElementById('organCloudTransitionVeil');
    if (!veil) {
      veil = global.document.createElement('div');
      veil.id = 'organCloudTransitionVeil';
      veil.className = 'oc-transition-veil';
      veil.setAttribute('aria-live', 'polite');
      veil.setAttribute('aria-hidden', 'true');
      veil.innerHTML =
        '<div class="oc-transition-core">' +
        '  <div class="oc-transition-orb" aria-hidden="true"></div>' +
        '  <span class="oc-transition-brand">ORGAN CLOUD 2.0</span>' +
        '  <p id="organCloudTransitionLabel" class="oc-transition-label">กำลังเข้าสู่หน้าถัดไปอย่างนุ่มนวล...</p>' +
        '</div>';
      global.document.body.appendChild(veil);
    }
    return veil;
  }

  function hideSmoothVeil() {
    clearTimeout(smoothVeilTimer);
    smoothIsNavigating = false;
    const veil = global.document && global.document.getElementById('organCloudTransitionVeil');
    if (veil) {
      veil.classList.remove('is-active');
      veil.setAttribute('aria-hidden', 'true');
    }
  }

  /**
   * เปลี่ยนหน้าแบบอัลตร้าสมูทด้วยม่าน organ cloud 2.0 (ใช้ได้ทั้งลิงก์และปุ่ม React)
   */
  function navigateSmooth(targetUrl, statusText, openInNewTab) {
    if (!targetUrl) return;
    const reduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const veil = !reduced ? ensureSmoothVeilDom() : null;

    if (!veil || smoothIsNavigating) {
      if (openInNewTab) global.open(targetUrl, '_blank', 'noopener,noreferrer');
      else global.location.href = targetUrl;
      return;
    }

    smoothIsNavigating = true;
    const labelEl = global.document.getElementById('organCloudTransitionLabel');
    if (labelEl) {
      labelEl.textContent = statusText || 'กำลังเข้าสู่หน้าถัดไปอย่างนุ่มนวล...';
    }
    veil.classList.add('is-active');
    veil.setAttribute('aria-hidden', 'false');

    clearTimeout(smoothVeilTimer);
    smoothVeilTimer = setTimeout(function () {
      if (openInNewTab) {
        global.open(targetUrl, '_blank', 'noopener,noreferrer');
        setTimeout(hideSmoothVeil, 360);
      } else {
        global.location.href = targetUrl;
      }
    }, 520);
  }

  /**
   * ผูกตัวจับการคลิกลิงก์ข้ามหน้าและคืนสถานะเมื่อกดย้อนกลับ (pageshow) อัตโนมัติ
   */
  function initSmoothTransitions() {
    if (smoothTransitionsBound || !global.document) return;
    smoothTransitionsBound = true;

    const bindDom = function () {
      ensureSmoothVeilDom();
      hideSmoothVeil();
    };
    if (global.document.body) bindDom();
    else global.document.addEventListener('DOMContentLoaded', bindDom, { once: true });

    global.addEventListener('pageshow', hideSmoothVeil);
    global.document.addEventListener('visibilitychange', function () {
      if (!global.document.hidden && smoothIsNavigating) {
        setTimeout(hideSmoothVeil, 220);
      }
    });

    global.document.addEventListener('click', function (e) {
      const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!link || smoothIsNavigating) return;
      if (link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;
      const href = link.getAttribute('href') || '';
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      e.preventDefault();
      const openBlank = link.getAttribute('target') === '_blank';
      const txt = (link.textContent || '').replace(/\s+/g, ' ').replace(/[↗→←]/g, '').trim();
      navigateSmooth(href, txt ? 'กำลังเปิด ' + txt + '...' : 'กำลังเข้าสู่หน้าถัดไปอย่างนุ่มนวล...', openBlank);
    });
  }

  /**
   * ซ่อนข้อความซ้ำ "เอกสารประกอบบทเรียนนี้" ในแถบเดียวกับปุ่ม "เปิดเอกสาร PDF" บนหน้าบทเรียนอัตโนมัติ
   * และจัดวางปุ่ม "เปิดเอกสาร PDF ↗" ให้ชิดขวาอย่างเรียบร้อย
   */
  let pdfDupCleanerBound = false;
  function cleanDuplicateLessonPdfLabel() {
    if (!global.document || !global.document.body) return;
    try {
      const candidates = global.document.querySelectorAll('div, span, p, label, strong');
      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        if (!el || el.children.length > 2) continue;
        const txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt !== 'เอกสารประกอบบทเรียนนี้') continue;
        const row = el.parentElement;
        if (!row) continue;
        const rowText = String(row.textContent || '');
        if (rowText.indexOf('เปิดเอกสาร PDF') !== -1) {
          el.style.display = 'none';
          el.setAttribute('aria-hidden', 'true');
          row.style.justifyContent = 'flex-end';
        }
      }
    } catch (_) {}
  }

  function initCleanDuplicatePdfLabel() {
    if (pdfDupCleanerBound || !global.document) return;
    pdfDupCleanerBound = true;
    const run = function () {
      cleanDuplicateLessonPdfLabel();
      if (typeof global.MutationObserver === 'function' && global.document.body) {
        const obs = new global.MutationObserver(function () {
          cleanDuplicateLessonPdfLabel();
        });
        obs.observe(global.document.body, { childList: true, subtree: true });
      }
    };
    if (global.document.body) run();
    else global.document.addEventListener('DOMContentLoaded', run, { once: true });
  }
  initCleanDuplicatePdfLabel();

  // ============================================================================
  // 9. STEP-BY-STEP VOICE MENTOR GUIDE (พี่เลี้ยงนำทาง 10 ขั้นตอน ไทย–อังกฤษ)
  //    - ตรวจจับสถานะผู้เรียนอัตโนมัติ (ลงทะเบียน -> จบรับประกาศนียบัตร)
  //    - แสดง "ตอนนี้ต้องทำอะไร" + "เสร็จแล้วไปไหนต่อ" + สถานะ Auto-Resume
  //    - เล่นเสียงพี่เลี้ยง 24kHz จาก ./audio/mentor-01..10-(th|en).wav ก่อน (0.04 วิ • 0฿)
  //      และสลับใช้ Cloudflare Worker 24kHz TTS อัตโนมัติหากยังไม่ได้อัปโหลดไฟล์
  // ============================================================================
  const MENTOR_GUIDE_STEPS = [
    {
      step: 1,
      fileBase: 'mentor-01-register',
      shortTH: '1. ลงทะเบียน & OTP',
      shortEN: '1. Register & OTP',
      titleTH: 'ขั้นที่ 1/10: ลงทะเบียน / เข้าสู่ระบบ & ยืนยัน OTP',
      titleEN: 'Step 1/10: Registration, Login & OTP Verification',
      nowTH: 'เลือกประเภทผู้เรียน (เรียนใหม่ / เรียนต่อเนื่อง / เทียบโอน Onsite) กรอกชื่อ–นามสกุล เลขใบประกอบวิชาชีพ สังกัด รพ. ยอมรับ PDPA และยืนยันรหัส OTP ทางอีเมล',
      nowEN: 'Choose your learner type (New / Continuing / Onsite Transfer), enter your name, license number, hospital, accept PDPA, and verify your email OTP.',
      nextTH: 'เมื่อยืนยัน OTP สำเร็จ ระบบจะพาเข้าสู่ห้องเรียนและเปิดระบบจดจำการเรียนต่อเนื่องให้อัตโนมัติ',
      nextEN: 'Once OTP is verified, you enter the classroom with automatic progress saving enabled.',
      textTH: 'สวัสดีค่ะ ยินดีต้อนรับสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ พี่เลี้ยงจะดูแลคุณทีละขั้นตอนตั้งแต่ต้นจนรับใบประกาศนียบัตรเลยนะคะ ขั้นแรกให้เลือกประเภทผู้เรียนของคุณว่าเป็นผู้เรียนใหม่ ผู้เรียนต่อเนื่อง หรือผู้เทียบโอนชั่วโมงอบรมออนไซต์ จากนั้นกรอกชื่อ นามสกุล เลขใบประกอบวิชาชีพ สังกัดโรงพยาบาล กดยอมรับเงื่อนไขพีดีพีเอ และกรอกรหัสโอทีพีที่ส่งไปทางอีเมลเพื่อเข้าสู่ห้องเรียนได้เลยค่ะ',
      textEN: 'Welcome to organ cloud two point zero! I am your learning mentor and will guide you step by step from registration all the way to your certificate. First, choose your learner type—New Learner, Continuing Learner, or Onsite Credit Transfer—then fill in your full name, professional license number, hospital affiliation, accept the PDPA privacy notice, and verify your email OTP code to enter.'
    },
    {
      step: 2,
      fileBase: 'mentor-02-resume',
      shortTH: '2. ระบบจำเรียนต่อเนื่อง',
      shortEN: '2. Auto-Resume Sync',
      titleTH: 'ขั้นที่ 2/10: ระบบจดจำการเรียนต่อเนื่องอัตโนมัติ (Auto-Resume)',
      titleEN: 'Step 2/10: Automatic Progress Save & Cross-Device Resume',
      nowTH: 'เรียนสะสมเวลาได้อย่างสบายใจ ระบบบันทึกเวลาเรียน ผลสอบ และผลฝึก AI ลงเครื่องและคลาวด์ทันทีทุกความเคลื่อนไหว',
      nowEN: 'Learn at your own pace. Study minutes, quiz scores, and AI Skill Lab progress sync automatically to your device and cloud.',
      nextTH: 'หากติดขึ้นเวรสามารถปิดเว็บแล้วกลับมาล็อกอินใหม่ด้วยอีเมล/เลขใบประกอบเดิมเพื่อเรียนต่อจุดเดิมได้ทันที (แม้เปลี่ยนเครื่อง)',
      nextEN: 'Need to leave for a shift? Sign back in anytime—even on another device—and resume right where you left off.',
      textTH: 'ไม่ต้องกังวลเรื่องเวลาเลยนะคะ เพราะระบบของเรามีตัวช่วยจดจำการเรียนต่อเนื่องอัตโนมัติทั้งในเครื่องและบนคลาวด์ ทุกนาทีที่คุณดูวิดีโอ ผลสอบก่อนเรียน และประวัติการฝึกเอไอ จะถูกบันทึกไว้ทันที หากติดภารกิจขึ้นเวรหรือต้องปิดหน้าเว็บ เมื่อกลับมาเข้าสู่ระบบใหม่ด้วยอีเมลหรือเลขใบประกอบวิชาชีพเดิม ระบบจะพาคุณมาเรียนต่อจากจุดเดิมได้ทันทีแม้จะเปลี่ยนเครื่องจากมือถือไปคอมพิวเตอร์ค่ะ',
      textEN: 'Do not worry about finishing everything in one sitting. Our platform automatically saves your study minutes, quiz results, and AI Skill Lab progress both on your device and in the cloud. If you have a clinical shift and need to close the page, simply sign back in later—even on a different device—and you will resume right where you left off.'
    },
    {
      step: 3,
      fileBase: 'mentor-03-pretest',
      shortTH: '3. ทำ Pre-test',
      shortEN: '3. Pre-Test',
      titleTH: 'ขั้นที่ 3/10: ทำแบบทดสอบก่อนเรียน (Pre-test)',
      titleEN: 'Step 3/10: Completing the Pre-Test to Unlock Lessons',
      nowTH: 'ทำแบบทดสอบก่อนเรียนให้ครบทุกข้อเพื่อวัดพื้นฐาน 4 ด้าน (ไม่มีเกณฑ์ตก ไม่กระทบการรับใบประกาศนียบัตร)',
      nowEN: 'Complete the baseline Pre-Test across 4 clinical domains (no failing grade; does not affect certification).',
      nextTH: 'เมื่อส่งคำตอบ Pre-test แล้ว ระบบจะปลดล็อกบทเรียนทั้ง 20 บทและสร้างแผนทบทวนเฉพาะบุคคลให้ทันที',
      nextEN: 'Submitting the Pre-Test automatically unlocks all 20 modules and generates your personalized study roadmap.',
      textTH: 'ขั้นต่อไปคือการทำแบบทดสอบก่อนเรียน หรือพรีเทสต์ค่ะ สบายใจได้เลยนะคะ คะแนนก่อนเรียนไม่มีเกณฑ์ตกและไม่กระทบต่อการรับใบประกาศนียบัตร ระบบใช้เพื่อวัดพื้นฐานความรู้ 4 ด้าน เพื่อให้ผู้ช่วยเอไอช่วยสรุปให้คุณเห็นว่าบทเรียนไหนควรเน้นทบทวนเป็นพิเศษ เมื่อส่งคำตอบครบแล้ว ระบบจะปลดล็อกห้องเรียนทั้ง 20 บทให้คุณโดยอัตโนมัติค่ะ',
      textEN: 'Your next step is the Pre-Test assessment. Please relax—there is no failing score here and it does not affect your certificate. It simply measures your baseline across four clinical domains so our AI can highlight which lessons will help you most. Once submitted, all twenty learning modules unlock automatically.'
    },
    {
      step: 4,
      fileBase: 'mentor-04-roadmap',
      shortTH: '4. แถบ 5 ขั้น & เทียบโอน',
      shortEN: '4. 5-Step Bar & Credit',
      titleTH: 'ขั้นที่ 4/10: ดูแถบความคืบหน้า 5 ขั้นตอน & สิทธิ์เทียบโอน Onsite',
      titleEN: 'Step 4/10: Reading Your 5-Step Progress Bar & Onsite Credit Transfer',
      nowTH: 'ดูแถบสถานะ 5 ขั้นตอนด้านบนเพื่อเช็ก % ความคืบหน้า (ผู้เทียบโอน Onsite ได้รับการยกเว้นเกณฑ์ชั่วโมงเรียนอัตโนมัติ)',
      nowEN: 'Check the top 5-step progress bar to track unlocks. Onsite Credit Transfer learners have study-hour minimums waived automatically.',
      nextTH: 'เริ่มเข้าสู่บทเรียน 20 บท (หรือสำหรับผู้เทียบโอน สามารถเลือกทบทวนแล้วไปห้อง AI Skill Lab และ Post-test ได้เลย)',
      nextEN: 'Start the 20 lessons—or for Onsite Credit Transfer, review key topics and head to AI Skill Lab and Post-Test.',
      textTH: 'เมื่อเข้ามาในหน้าห้องเรียนหลัก ให้สังเกตแถบนำทาง 5 ขั้นตอนด้านบนนะคะ แถบนี้จะบอกชัดเจนตลอดเวลาว่าตอนนี้คุณอยู่ขั้นไหน และเหลืออีกกี่เปอร์เซ็นต์จึงจะปลดล็อกขั้นถัดไป สำหรับท่านที่เคยเข้าอบรมออนไซต์กับทางศูนย์ฯ และเลือกสิทธิ์เทียบโอน ระบบจะยกเว้นเกณฑ์ชั่วโมงเรียนให้อัตโนมัติ สามารถทบทวนเนื้อหาที่สนใจแล้วเข้าฝึกห้องเอไอและทำแบบทดสอบหลังเรียนได้เลยค่ะ',
      textEN: 'Inside your main classroom, check the five-step progress bar at the top—it always shows where you are and what unlocks next. If you previously attended our onsite workshop and registered under Onsite Credit Transfer, your required study hours are automatically waived so you can review key modules and proceed directly to the AI Skill Lab and Post-Test.'
    },
    {
      step: 5,
      fileBase: 'mentor-05-lessons',
      shortTH: '5. เรียน 20 บท (≥80%)',
      shortEN: '5. 20 Lessons (≥80%)',
      titleTH: 'ขั้นที่ 5/10: เรียนวิดีโอ 20 บทเรียน สะสมชั่วโมงครบเกณฑ์ 80%',
      titleEN: 'Step 5/10: Studying 20 Lessons to Reach the 80% Time Goal',
      nowTH: 'เปิดดูวิดีโอบทเรียน 1–20, เปิดเอกสาร PDF ประกอบ หรือกดฟังเสียงสรุป 1 นาที ระบบนับเวลาเรียนสะสมให้อัตโนมัติ',
      nowEN: 'Watch videos 1–20, open attached PDFs, or listen to 1-minute summaries while study time tracks automatically.',
      nextTH: 'เมื่อสะสมชั่วโมงเรียนครบ ≥ 80% ให้ไปฝึกห้องสื่อสาร 3 มิติ AI Skill Lab คุณฌิชา เพื่อเตรียมความพร้อมก่อนสอบ',
      nextEN: 'Once your study time reaches ≥ 80%, enter the 3D AI Skill Lab (Nicha case) before taking the Post-Test.',
      textTH: 'ในขั้นการเรียนรู้บทเรียน มีทั้งหมด 20 บทเรียนค่ะ คุณสามารถกดเลือกดูทีละบท เปิดเอกสารพีดีเอฟประกอบ หรือกดฟังเสียงสรุปสาระสำคัญ 1 นาทีเพื่อทบทวนแบบเร่งด่วนได้ ระบบจะนับเวลาเรียนสะสมให้คุณอัตโนมัติในขณะที่เปิดเรียน เป้าหมายของขั้นนี้คือสะสมเวลาเรียนให้ครบอย่างน้อย 80 เปอร์เซ็นต์ เพื่อปลดล็อกการสอบหลังเรียนค่ะ',
      textEN: 'In the Lessons section, you have twenty structured clinical modules. Watch each video, open the attached PDF handout, or listen to the one-minute audio summary for quick review. Your study time is tracked automatically while you learn. Reach at least eighty percent of the required study hours to unlock the Post-Test.'
    },
    {
      step: 6,
      fileBase: 'mentor-06-ai-tutor',
      shortTH: '6. AI Tutor & การ์ดทบทวน',
      shortEN: '6. AI Tutor & Flashcards',
      titleTH: 'ขั้นที่ 6/10: ใช้ผู้ช่วย AI Tutor, การ์ดทบทวน และมินิเคสคลินิก',
      titleEN: 'Step 6/10: Using AI Tutor, Smart Flashcards & Mini Cases',
      nowTH: 'สงสัยเกณฑ์สมองตาย, ยา DDAVP หรืออุณหภูมิขนส่งไต 2–4°C พิมพ์ถาม AI Tutor หรือกดเล่น Flashcards & มินิเคสคลินิกได้เลย',
      nowEN: 'Ask the 24/7 AI Tutor any clinical question, or practice critical numbers with Smart Flashcards and Mini Cases.',
      nextTH: 'เมื่อทบทวนจุดสำคัญแม่นยำแล้ว กดเข้าห้องฝึกจำลอง 3 มิติ AI Skill Lab คุณฌิชา ได้เลย',
      nextEN: 'Once key concepts feel solid, step into the 3D AI Skill Lab to practice family communication.',
      textTH: 'ระหว่างเรียนหากมีข้อสงสัยเรื่องเกณฑ์สมองตาย การดูแลผู้บริจาคในไอซียู หรืออุณหภูมิขนส่งอวัยวะ คุณสามารถพิมพ์ถามผู้ช่วยเอไอติวเตอร์ในหน้าบทเรียนได้ตลอด 24 ชั่วโมง นอกจากนี้ยังมีฟีเจอร์การ์ดทบทวนความจำและมินิเคสจำลองคลินิกให้ลองกดฝึกทบทวนตัวเลขสำคัญก่อนสอบจริง ช่วยให้จำแม่นขึ้นและสอบผ่านได้ง่ายขึ้นเยอะเลยค่ะ',
      textEN: 'Whenever you have a question about brain death criteria, ICU donor management, or cold-chain transport temperatures, ask our 24-hour AI Tutor right inside the lesson. You can also practice with Smart Flashcards and interactive Clinical Mini Cases to lock in critical numbers before taking the Post-Test.'
    },
    {
      step: 7,
      fileBase: 'mentor-07-skilllab',
      shortTH: '7. ฝึก AI Skill Lab 3D',
      shortEN: '7. 3D AI Skill Lab',
      titleTH: 'ขั้นที่ 7/10: เข้าฝึกห้องจำลอง 3 มิติ AI Skill Lab คุณฌิชา (10 สเต็ป)',
      titleEN: 'Step 7/10: Practicing in the 3D AI Skill Lab (Nicha 10-Step Case)',
      nowTH: 'เลือก Normal Mode แนะนำชื่อและบทบาทก่อนคุย ใช้ปุ่ม 🤫 เงียบ / 🧻 ทิชชู่ / ☕ กาแฟ และยึดหลัก Decoupling ไม่รีบเปิดเรื่องบริจาค',
      nowEN: 'Start with Normal Mode, introduce your name & role first, use Silence/Tissue/Coffee props, and follow Decoupling.',
      nextTH: 'เมื่อฝึกครบ 10 สเต็ปและกด “✅ บันทึกผลฝึกและไปต่อ” ระบบจะพากลับมาทำแบบทดสอบหลังเรียน (Post-test)',
      nextEN: 'Finish all 10 steps and click “Save & Continue” to return directly to the Post-Test.',
      textTH: 'ก่อนเข้าห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชา พี่เลี้ยงแนะนำให้เริ่มต้นที่โหมดนอร์มอลก่อนนะคะ เพราะจะมีคำใบ้และแถบความไว้วางใจช่วยแนะนำครบทั้ง 10 สเต็ป เมื่อเข้าห้องแล้วให้แนะนำชื่อและบทบาทวิชาชีพของคุณก่อน สามารถพิมพ์หรือกดปุ่มไมค์พูดได้ตามธรรมชาติ อย่าลืมใช้ปุ่มความเงียบเยียวยา ปุ่มยื่นทิชชู่ และปุ่มกาแฟ และยึดหลักดีคัปปลิ้งโดยยังไม่รีบพูดเรื่องบริจาคก่อนคุณฌิชาจะเข้าใจภาวะสมองตายนะคะ',
      textEN: 'Before entering the 3D AI Skill Lab for the Nicha case, start with Normal Mode so you can see helpful coaching hints and the live Trust gauge across all ten steps. Begin by introducing your name and clinical role using text or the microphone. Remember to use Therapeutic Silence, Tissues, and Coffee, and follow Decoupling by never rushing organ donation before Nicha understands brain death.'
    },
    {
      step: 8,
      fileBase: 'mentor-08-posttest',
      shortTH: '8. สอบ Post-test (≥80%)',
      shortEN: '8. Post-Test (≥80%)',
      titleTH: 'ขั้นที่ 8/10: ทำแบบทดสอบหลังเรียน (Post-test เกณฑ์ผ่าน 80%)',
      titleEN: 'Step 8/10: Taking the Post-Test (80% Passing Score)',
      nowTH: 'กดเข้าสอบ Post-test ทำคะแนนให้ได้อย่างน้อย 80% (หากยังไม่ถึงเกณฑ์สามารถทบทวนจุดที่พลาดแล้วสอบใหม่ได้จนกว่าจะผ่าน)',
      nowEN: 'Take the Post-Test and score at least 80%. You can review highlighted topics and retake it until you pass.',
      nextTH: 'เมื่อสอบผ่าน ≥ 80% แล้ว ระบบจะปลดล็อกขั้นที่ 9: แบบประเมินความพึงพอใจและยืนยัน CNEU',
      nextEN: 'Passing with ≥ 80% unlocks Step 9: the brief Course Evaluation and CNEU confirmation.',
      textTH: 'เมื่อสะสมชั่วโมงเรียนครบ 80 เปอร์เซ็นต์ และฝึกห้องเอไอ สกิล แล็บเรียบร้อยแล้ว ปุ่มทำแบบทดสอบหลังเรียน หรือโพสต์เทสต์จะปลดล็อกให้กดเข้าสอบได้ทันทีค่ะ เกณฑ์ผ่านคือ 80 เปอร์เซ็นต์ขึ้นไป แต่ไม่ต้องเครียดนะคะ หากสอบครั้งแรกคะแนนยังไม่ถึงเกณฑ์ ระบบจะสรุปจุดที่ควรทบทวนให้และคุณสามารถกลับไปทบทวนแล้วกดสอบใหม่ได้จนกว่าจะผ่านค่ะ',
      textEN: 'Once you reach eighty percent study time and complete the AI Skill Lab, the Post-Test unlocks automatically. You need at least eighty percent to pass. Don’t worry if your first attempt falls short—the system highlights the exact topics to review, and you can retake the exam until you succeed.'
    },
    {
      step: 9,
      fileBase: 'mentor-09-eval',
      shortTH: '9. ประเมิน & CNEU',
      shortEN: '9. Survey & CNEU',
      titleTH: 'ขั้นที่ 9/10: ทำแบบประเมินความพึงพอใจ และยืนยันหน่วยคะแนน CNEU',
      titleEN: 'Step 9/10: Course Evaluation & CNEU Credit Confirmation',
      nowTH: 'ประเมินความพึงพอใจต่อหลักสูตรสั้นๆ (< 1 นาที) และตรวจสอบข้อมูลวิชาชีพสำหรับบันทึกหน่วยคะแนน CNEU',
      nowEN: 'Submit the quick satisfaction survey (under 1 minute) to finalize your CNEU continuing education credit record.',
      nextTH: 'ส่งแบบประเมินปุ๊บ ปุ่มดาวน์โหลดประกาศนียบัตรดิจิทัลพร้อม QR Code จะเปิดให้ทันที!',
      nextEN: 'Submitting the survey immediately unlocks your QR-verified digital certificate!',
      textTH: 'เก่งมากเลยค่ะ คุณสอบผ่านแบบทดสอบหลังเรียนเรียบร้อยแล้ว เหลืออีกเพียงก้าวเดียวก่อนรับใบประกาศนียบัตรนะคะ ขอเชิญทำแบบประเมินความพึงพอใจต่อหลักสูตรสั้นๆ ใช้เวลาไม่ถึง 1 นาที เพื่อช่วยให้ศูนย์ฯ พัฒนาบทเรียนให้ดียิ่งขึ้น และเป็นการยืนยันข้อมูลสำหรับบันทึกหน่วยคะแนนการศึกษาต่อเนื่อง ซีเอ็นอียู ของท่านให้ครบถ้วนค่ะ',
      textEN: 'Well done—you have passed the Post-Test! Only one quick step remains before receiving your certificate. Please complete the brief course satisfaction survey, which takes less than a minute. Your feedback improves our training and confirms your continuing education CNEU credit record.'
    },
    {
      step: 10,
      fileBase: 'mentor-10-cert',
      shortTH: '10. รับใบประกาศฯ QR',
      shortEN: '10. QR Certificate',
      titleTH: 'ขั้นที่ 10/10: ตรวจสอบและดาวน์โหลดประกาศนียบัตรดิจิทัลพร้อม QR Code',
      titleEN: 'Step 10/10: Downloading Your QR-Verified Digital Certificate',
      nowTH: 'ตรวจสอบความถูกต้องของชื่อ–นามสกุลและโรงพยาบาลบนใบประกาศนียบัตร แล้วกดดาวน์โหลดเก็บไฟล์ความคมชัดสูง',
      nowEN: 'Verify your name and hospital spelling on the certificate, then tap Download to save your high-resolution copy.',
      nextTH: 'สำเร็จหลักสูตรครบ 100%! สามารถแชร์หรือสแกน QR Code บนใบประกาศฯ เพื่อตรวจสอบรับรองได้ตลอดเวลาค่ะ',
      nextEN: '100% Complete! Your certificate’s QR code can be scanned anytime for official verification.',
      textTH: 'ขอแสดงความยินดีด้วยนะคะ คุณสำเร็จหลักสูตร ออร์แกน คลาวด์ สองจุดศูนย์ ครบทุกขั้นตอนเรียบร้อยแล้วค่ะ กรุณาตรวจสอบการสะกดชื่อ นามสกุล และสังกัดบนใบประกาศนียบัตรให้ถูกต้อง จากนั้นกดปุ่มดาวน์โหลดเพื่อเก็บไฟล์ความคมชัดสูงพร้อมคิวอาร์โค้ดตรวจสอบรับรองได้เลยค่ะ ขอบคุณที่ร่วมเป็นพลังสำคัญในการต่อชีวิตเพื่อนมนุษย์ไปกับศูนย์ความเป็นเลิศทางการแพทย์ โรงพยาบาลราชวิถี นะคะ',
      textEN: 'Congratulations! You have successfully completed the entire organ cloud two point zero program. Please double-check the spelling of your name and hospital on your digital certificate, then tap Download to save your high-resolution QR-verified copy. Thank you for joining Rajavithi Hospital’s Center of Excellence in giving the gift of new life.'
    }
  ];

  let mentorAudioEl = null;
  let mentorAudioUrl = null;
  let mentorPlayToken = 0;
  let mentorIsPlaying = false;
  let mentorIsLoading = false;
  let mentorCurrentLang = 'th';
  let mentorSelectedStep = 1;
  let mentorWidgetBound = false;

  /**
   * ตรวจจับขั้นตอนปัจจุบันของผู้เรียนอัตโนมัติจาก Session ในเครื่อง (Auto-Resume) + หน้าจอปัจจุบัน
   */
  function detectCurrentMentorStep() {
    try {
      let user = null;
      if (global.localStorage) {
        const raw =
          global.localStorage.getItem(STORAGE_KEYS.USER_V2) ||
          global.localStorage.getItem(STORAGE_KEYS.USER_LEGACY) ||
          global.localStorage.getItem(STORAGE_KEYS.SESSION_BACKUP);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            user = parsed.user && typeof parsed.user === 'object' ? parsed.user : parsed;
          }
        }
      }

      if (!user || (!user.name && !user.email && !user.license && !user.id)) {
        return { step: 1, loggedIn: false, userName: '', userType: '', resumeReady: false };
      }

      const userName = String(user.name || user.fullName || '').trim();
      const userType = String(user.userType || user.type || '').trim();
      const hasPretest = Boolean(
        user.pretestDone ||
          user.pretestCompleted ||
          (user.pretestScore !== undefined && user.pretestScore !== null && user.pretestScore !== '')
      );
      const isExempt = userType.indexOf('เทียบโอน') !== -1;

      const studyPctRaw = Number(user.studyPercent || user.progressPercent || 0);
      const studySec = Number(user.studyTime || user.studySeconds || 0);
      const targetSec = Number(user.targetHours || 0) > 0 ? Number(user.targetHours) * 3600 : 0;
      const calcPct = studyPctRaw > 0 ? studyPctRaw : (targetSec > 0 ? Math.min(100, (studySec / targetSec) * 100) : 0);
      const studyPassed = isExempt || calcPct >= 80 || Boolean(user.studyCompleted);

      const postPct = Number(user.posttestPercent || user.posttestScorePercent || 0);
      const postPassed = Boolean(user.posttestPassed) || postPct >= 80;
      const evalDone = Boolean(user.evalDone || user.surveyDone || user.csatSubmitted || user.evaluationCompleted);

      let hasSkillLab = Boolean(user.skillLabCompleted || (user.skillLab && user.skillLab.score > 0));
      if (!hasSkillLab && global.localStorage) {
        try {
          const hist = JSON.parse(global.localStorage.getItem(STORAGE_KEYS.SKILLLAB_HISTORY) || '[]');
          if (Array.isArray(hist) && hist.length > 0) hasSkillLab = true;
        } catch (_) {}
      }

      let detectedStep = 5;
      if (!hasPretest) detectedStep = 3;
      else if (!studyPassed) detectedStep = calcPct < 10 ? 4 : 5;
      else if (!hasSkillLab && !postPassed) detectedStep = 7;
      else if (!postPassed) detectedStep = 8;
      else if (!evalDone) detectedStep = 9;
      else detectedStep = 10;

      return {
        step: detectedStep,
        loggedIn: true,
        userName: userName,
        userType: userType,
        resumeReady: true,
        studyPercent: Math.round(calcPct)
      };
    } catch (_) {
      return { step: 1, loggedIn: false, userName: '', userType: '', resumeReady: false };
    }
  }

  function stopMentorGuideAudio() {
    mentorPlayToken += 1;
    mentorIsPlaying = false;
    mentorIsLoading = false;
    if (mentorAudioEl) {
      try {
        mentorAudioEl.onended = null;
        mentorAudioEl.onerror = null;
        mentorAudioEl.pause();
        mentorAudioEl.currentTime = 0;
      } catch (_) {}
    }
    if (mentorAudioUrl) {
      try {
        URL.revokeObjectURL(mentorAudioUrl);
      } catch (_) {}
      mentorAudioUrl = null;
    }
    refreshMentorWidgetUi();
  }

  /**
   * เล่นเสียงพี่เลี้ยง 24kHz (ดึง ./audio/mentor-XX-...-(th|en).wav จาก GitHub ก่อน -> สลับ Worker TTS สำรอง)
   * กฎเหล็ก: ไม่ตกกลับไปใช้เสียงหุ่นยนต์ window.speechSynthesis โดยเด็ดขาด
   */
  async function playMentorGuideAudio(stepNum, langCode) {
    const stepObj =
      MENTOR_GUIDE_STEPS.find(function (s) {
        return s.step === Number(stepNum);
      }) || MENTOR_GUIDE_STEPS[0];
    const useLang = (langCode || mentorCurrentLang) === 'en' ? 'en' : 'th';
    mentorSelectedStep = stepObj.step;
    mentorCurrentLang = useLang;

    stopMentorGuideAudio();
    const myToken = ++mentorPlayToken;
    mentorIsLoading = true;
    setMentorStatusText(
      useLang === 'en' ? 'Loading 24kHz Mentor voice...' : 'กำลังเตรียมเสียงพี่เลี้ยง 24kHz...',
      false
    );
    refreshMentorWidgetUi();

    let audioBlob = null;

    // ด่านที่ 1: ดึงไฟล์เสียง 24kHz สำเร็จรูปในโฟลเดอร์ ./audio/ ของ GitHub (0.04 วิ • 0 บาท)
    if (global.location && /^https?:$/i.test(global.location.protocol || '')) {
      try {
        const staticUrl = './audio/' + stepObj.fileBase + '-' + useLang + '.wav?v=202799';
        const res = await fetch(staticUrl);
        if (res && res.ok) {
          const b = await res.blob();
          if (b && b.size > 4800) audioBlob = b;
        }
      } catch (_) {}
    }

    if (mentorPlayToken !== myToken) return false;

    // ด่านที่ 2: หากยังไม่ได้อัปไฟล์ลง ./audio/ ให้เรียก fetchStudioGuideBlob (IndexedDB + Cloudflare Worker 24kHz)
    if (!audioBlob && typeof fetchStudioGuideBlob === 'function') {
      try {
        const script = useLang === 'en' ? stepObj.textEN : stepObj.textTH;
        audioBlob = await fetchStudioGuideBlob(script, null, 'Sulafat', { lang: useLang });
      } catch (_) {
        audioBlob = null;
      }
    }

    if (mentorPlayToken !== myToken) return false;
    mentorIsLoading = false;

    if (!audioBlob || typeof Audio === 'undefined') {
      setMentorStatusText(
        useLang === 'en'
          ? 'Audio file ./audio/' + stepObj.fileBase + '-en.wav not found yet (you can read the step guide above).'
          : 'ยังไม่พบไฟล์เสียง ./audio/' + stepObj.fileBase + '-th.wav (อ่านคู่มือทีละขั้นด้านบนได้เลยค่ะ)',
        true
      );
      refreshMentorWidgetUi();
      return false;
    }

    try {
      if (!mentorAudioEl) {
        mentorAudioEl = new Audio();
        mentorAudioEl.playsInline = true;
      }
      mentorAudioUrl = URL.createObjectURL(audioBlob);
      mentorAudioEl.src = mentorAudioUrl;
      mentorIsPlaying = true;
      setMentorStatusText(
        useLang === 'en' ? '🔊 Playing 24kHz Mentor guidance...' : '🔊 พี่เลี้ยงกำลังอธิบายขั้นตอน (24kHz)...',
        false
      );
      refreshMentorWidgetUi();

      return await new Promise(function (resolve) {
        mentorAudioEl.onended = function () {
          if (mentorPlayToken === myToken) {
            mentorIsPlaying = false;
            setMentorStatusText(
              useLang === 'en' ? 'Finished — tap Next Step anytime.' : 'ฟังจบแล้วค่ะ แตะ “ขั้นถัดไป” เพื่อดูต่อได้เลย',
              false
            );
            refreshMentorWidgetUi();
          }
          resolve(true);
        };
        mentorAudioEl.onerror = function () {
          if (mentorPlayToken === myToken) {
            mentorIsPlaying = false;
            setMentorStatusText(
              useLang === 'en' ? 'Unable to play audio clip.' : 'ไม่สามารถเล่นไฟล์เสียงนี้ได้ชั่วคราวค่ะ',
              true
            );
            refreshMentorWidgetUi();
          }
          resolve(false);
        };
        const p = mentorAudioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            if (mentorPlayToken === myToken) {
              mentorIsPlaying = false;
              setMentorStatusText(
                useLang === 'en' ? 'Tap Play again to allow audio playback.' : 'กรุณาแตะปุ่มฟังอีกครั้งเพื่อให้เบราว์เซอร์เล่นเสียงค่ะ',
                true
              );
              refreshMentorWidgetUi();
            }
            resolve(false);
          });
        }
      });
    } catch (_) {
      mentorIsPlaying = false;
      refreshMentorWidgetUi();
      return false;
    }
  }

  function setMentorStatusText(msg, isWarn) {
    const el = global.document && global.document.getElementById('ocMentorAudioStatus');
    if (!el) return;
    el.textContent = String(msg || '');
    el.style.color = isWarn ? '#d9486b' : '';
  }

  function refreshMentorWidgetUi() {
    if (!global.document) return;
    const panel = global.document.getElementById('ocMentorDrawer');
    if (!panel) return;

    const info = detectCurrentMentorStep();
    const stepObj =
      MENTOR_GUIDE_STEPS.find(function (s) {
        return s.step === mentorSelectedStep;
      }) || MENTOR_GUIDE_STEPS[0];
    const isEn = mentorCurrentLang === 'en';

    const syncBadge = global.document.getElementById('ocMentorSyncBadge');
    if (syncBadge) {
      if (info.loggedIn) {
        syncBadge.textContent = isEn
          ? '☁️ Auto-Resume Active • Suggested: Step ' + info.step + '/10'
          : '☁️ จำการเรียนต่อเนื่องอัตโนมัติ • แนะนำขั้นที่ ' + info.step + '/10';
      } else {
        syncBadge.textContent = isEn
          ? '☁️ Auto-Resume Enabled Upon Login • Step 1/10'
          : '☁️ ระบบจดจำเรียนต่อเนื่องพร้อมทำงาน • เริ่มที่ขั้น 1/10';
      }
    }

    const titleEl = global.document.getElementById('ocMentorStepTitle');
    const nowEl = global.document.getElementById('ocMentorNowText');
    const nextEl = global.document.getElementById('ocMentorNextText');
    const nowLbl = global.document.getElementById('ocMentorNowLabel');
    const nextLbl = global.document.getElementById('ocMentorNextLabel');
    const playBtn = global.document.getElementById('ocMentorPlayBtn');
    const langBtn = global.document.getElementById('ocMentorLangBtn');
    const prevBtn = global.document.getElementById('ocMentorPrevBtn');
    const nextStepBtn = global.document.getElementById('ocMentorNextStepBtn');
    const fabLbl = global.document.getElementById('ocMentorFabLabel');

    if (titleEl) titleEl.textContent = isEn ? stepObj.titleEN : stepObj.titleTH;
    if (nowLbl) nowLbl.textContent = isEn ? '✅ What to do now' : '✅ ตอนนี้ต้องทำอะไร';
    if (nextLbl) nextLbl.textContent = isEn ? '➡️ Where to go next' : '➡️ เสร็จแล้วไปไหนต่อ';
    if (nowEl) nowEl.textContent = isEn ? stepObj.nowEN : stepObj.nowTH;
    if (nextEl) nextEl.textContent = isEn ? stepObj.nextEN : stepObj.nextTH;
    if (langBtn) langBtn.textContent = isEn ? '🌐 EN ➔ ไทย' : '🌐 ไทย ➔ EN';
    if (fabLbl) fabLbl.textContent = isEn ? 'Mentor Guide' : 'พี่เลี้ยงนำทาง';

    if (playBtn) {
      if (mentorIsLoading) {
        playBtn.textContent = isEn ? '⏳ Loading Voice...' : '⏳ กำลังเตรียมเสียง...';
        playBtn.disabled = true;
      } else if (mentorIsPlaying) {
        playBtn.textContent = isEn ? '■ Stop Voice' : '■ หยุดเสียงพี่เลี้ยง';
        playBtn.disabled = false;
      } else {
        playBtn.textContent = isEn ? '🔊 Listen to Mentor (24kHz)' : '🔊 ฟังพี่เลี้ยงอธิบายขั้นนี้ (24kHz)';
        playBtn.disabled = false;
      }
    }

    if (prevBtn) {
      prevBtn.disabled = stepObj.step <= 1;
      prevBtn.textContent = isEn ? '« Prev' : '« ขั้นก่อนหน้า';
    }
    if (nextStepBtn) {
      nextStepBtn.disabled = stepObj.step >= 10;
      nextStepBtn.textContent = isEn ? 'Next »' : 'ขั้นถัดไป »';
    }

    const pills = global.document.querySelectorAll('[data-oc-mentor-step]');
    for (let i = 0; i < pills.length; i++) {
      const btn = pills[i];
      const st = Number(btn.getAttribute('data-oc-mentor-step'));
      const item = MENTOR_GUIDE_STEPS[st - 1];
      if (item) btn.textContent = isEn ? item.shortEN : item.shortTH;
      btn.classList.toggle('is-selected', st === mentorSelectedStep);
      btn.classList.toggle('is-current-auto', st === info.step);
    }
  }

  function openVoiceMentor(stepNum) {
    ensureVoiceMentorDom();
    const info = detectCurrentMentorStep();
    mentorSelectedStep =
      typeof stepNum === 'number' && stepNum >= 1 && stepNum <= 10 ? Math.floor(stepNum) : info.step;
    const drawer = global.document.getElementById('ocMentorDrawer');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    refreshMentorWidgetUi();
  }

  function closeVoiceMentor() {
    stopMentorGuideAudio();
    const drawer = global.document && global.document.getElementById('ocMentorDrawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  function ensureVoiceMentorDom() {
    if (!global.document || !global.document.body) return;

    if (!global.document.getElementById('organ-cloud-mentor-css')) {
      const st = global.document.createElement('style');
      st.id = 'organ-cloud-mentor-css';
      st.textContent = [
        '.oc-mentor-fab {',
        '  position: fixed; left: 16px; bottom: max(18px, env(safe-area-inset-bottom)); z-index: 9400;',
        '  display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 9999px;',
        '  border: 1px solid rgba(255,255,255,0.78); cursor: pointer; font-family: "Prompt","Anuphan",sans-serif;',
        '  font-size: 12.5px; font-weight: 700; color: #ffffff;',
        '  background: linear-gradient(135deg, #247870 0%, #0369a1 100%);',
        '  box-shadow: 0 10px 24px rgba(15, 118, 110, 0.34); transition: transform 0.2s ease, filter 0.2s ease;',
        '}',
        '.oc-mentor-fab:hover { transform: translateY(-2px); filter: brightness(1.07); }',
        '.oc-mentor-fab:active { transform: scale(0.96); }',
        '.oc-mentor-dot { width: 8px; height: 8px; border-radius: 999px; background: #5eead4; box-shadow: 0 0 8px #5eead4; }',
        '.oc-mentor-drawer {',
        '  position: fixed; left: 16px; bottom: max(72px, calc(env(safe-area-inset-bottom) + 56px)); z-index: 9450;',
        '  width: min(92vw, 390px); max-height: 78vh; overflow-y: auto; border-radius: 26px; padding: 18px;',
        '  background: rgba(236, 240, 244, 0.97); color: #1b2735; border: 1px solid rgba(255,255,255,0.88);',
        '  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.24); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);',
        '  font-family: "Anuphan","Inter",sans-serif; opacity: 0; transform: translateY(14px) scale(0.97); pointer-events: none;',
        '  transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22,1,0.36,1);',
        '}',
        'html[data-theme="dark"] .oc-mentor-drawer {',
        '  background: rgba(26, 33, 44, 0.96); color: #f1f5f9; border-color: rgba(255,255,255,0.12);',
        '  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.58);',
        '}',
        '.oc-mentor-drawer.is-open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }',
        '.oc-mentor-card {',
        '  border-radius: 16px; padding: 11px 13px; background: rgba(255,255,255,0.72); border: 1px solid rgba(148,163,184,0.22);',
        '}',
        'html[data-theme="dark"] .oc-mentor-card { background: rgba(15,23,42,0.55); border-color: rgba(255,255,255,0.08); }',
        '.oc-mentor-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }',
        '.oc-mentor-pill {',
        '  border: 1px solid rgba(148,163,184,0.32); background: transparent; color: inherit; border-radius: 999px;',
        '  padding: 4px 9px; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: all 0.16s ease;',
        '}',
        '.oc-mentor-pill.is-current-auto { border-color: #0f766e; color: #0f766e; }',
        'html[data-theme="dark"] .oc-mentor-pill.is-current-auto { border-color: #5eead4; color: #5eead4; }',
        '.oc-mentor-pill.is-selected { background: #247870; color: #ffffff !important; border-color: #247870; }',
        '.oc-mentor-btn-main {',
        '  width: 100%; border: none; border-radius: 999px; padding: 10px 14px; font-family: "Prompt",sans-serif;',
        '  font-size: 12.5px; font-weight: 700; color: #ffffff; cursor: pointer;',
        '  background: linear-gradient(135deg, #247870 0%, #0369a1 100%);',
        '}',
        '.oc-mentor-btn-main:disabled { opacity: 0.55; cursor: not-allowed; }',
        '.oc-mentor-btn-sm {',
        '  border: 1px solid rgba(148,163,184,0.35); background: transparent; color: inherit;',
        '  border-radius: 999px; padding: 5px 11px; font-size: 11px; font-weight: 700; cursor: pointer;',
        '}',
        '.oc-mentor-btn-sm:disabled { opacity: 0.4; cursor: not-allowed; }'
      ].join('\n');
      global.document.head.appendChild(st);
    }

    if (!global.document.getElementById('ocMentorFab')) {
      const fab = global.document.createElement('button');
      fab.id = 'ocMentorFab';
      fab.type = 'button';
      fab.className = 'oc-mentor-fab';
      fab.setAttribute('aria-label', 'เปิดพี่เลี้ยงนำทางการเรียน');
      fab.innerHTML = '<span class="oc-mentor-dot" aria-hidden="true"></span><span>🧭</span><span id="ocMentorFabLabel">พี่เลี้ยงนำทาง</span>';
      fab.addEventListener('click', function () {
        const dr = global.document.getElementById('ocMentorDrawer');
        if (dr && dr.classList.contains('is-open')) closeVoiceMentor();
        else openVoiceMentor();
      });
      global.document.body.appendChild(fab);
    }

    if (!global.document.getElementById('ocMentorDrawer')) {
      const drawer = global.document.createElement('aside');
      drawer.id = 'ocMentorDrawer';
      drawer.className = 'oc-mentor-drawer';
      drawer.setAttribute('aria-hidden', 'true');
      const pillsHtml = MENTOR_GUIDE_STEPS.map(function (s) {
        return '<button type="button" class="oc-mentor-pill" data-oc-mentor-step="' + s.step + '">' + s.shortTH + '</button>';
      }).join('');

      drawer.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
        '  <div style="font-family:Prompt,sans-serif;font-weight:800;font-size:14px;">🧭 พี่เลี้ยงนำทางการเรียน (10 ขั้น)</div>' +
        '  <div style="display:flex;align-items:center;gap:6px;">' +
        '    <button id="ocMentorLangBtn" type="button" class="oc-mentor-btn-sm">🌐 ไทย ➔ EN</button>' +
        '    <button id="ocMentorCloseBtn" type="button" class="oc-mentor-btn-sm" aria-label="ปิด">✕</button>' +
        '  </div>' +
        '</div>' +
        '<div id="ocMentorSyncBadge" style="font-size:11px;font-weight:700;color:#247870;margin-bottom:10px;">☁️ ระบบจดจำเรียนต่อเนื่องอัตโนมัติ</div>' +
        '<div style="font-family:Prompt,sans-serif;font-weight:700;font-size:13.5px;margin-bottom:8px;" id="ocMentorStepTitle"></div>' +
        '<div class="oc-mentor-card" style="margin-bottom:8px;">' +
        '  <div id="ocMentorNowLabel" style="font-size:11px;font-weight:700;color:#247870;margin-bottom:3px;">✅ ตอนนี้ต้องทำอะไร</div>' +
        '  <div id="ocMentorNowText" style="font-size:12px;line-height:1.55;"></div>' +
        '</div>' +
        '<div class="oc-mentor-card" style="margin-bottom:10px;">' +
        '  <div id="ocMentorNextLabel" style="font-size:11px;font-weight:700;color:#0369a1;margin-bottom:3px;">➡️ เสร็จแล้วไปไหนต่อ</div>' +
        '  <div id="ocMentorNextText" style="font-size:12px;line-height:1.55;"></div>' +
        '</div>' +
        '<button id="ocMentorPlayBtn" type="button" class="oc-mentor-btn-main">🔊 ฟังพี่เลี้ยงอธิบายขั้นนี้ (24kHz)</button>' +
        '<div id="ocMentorAudioStatus" style="font-size:11px;margin-top:6px;min-height:16px;opacity:0.86;"></div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;">' +
        '  <button id="ocMentorPrevBtn" type="button" class="oc-mentor-btn-sm">« ขั้นก่อนหน้า</button>' +
        '  <button id="ocMentorAutoBtn" type="button" class="oc-mentor-btn-sm">🎯 ขั้นปัจจุบันของฉัน</button>' +
        '  <button id="ocMentorNextStepBtn" type="button" class="oc-mentor-btn-sm">ขั้นถัดไป »</button>' +
        '</div>' +
        '<div class="oc-mentor-pills">' + pillsHtml + '</div>';

      global.document.body.appendChild(drawer);

      const closeBtn = global.document.getElementById('ocMentorCloseBtn');
      const langBtn = global.document.getElementById('ocMentorLangBtn');
      const playBtn = global.document.getElementById('ocMentorPlayBtn');
      const prevBtn = global.document.getElementById('ocMentorPrevBtn');
      const nextBtn = global.document.getElementById('ocMentorNextStepBtn');
      const autoBtn = global.document.getElementById('ocMentorAutoBtn');

      if (closeBtn) closeBtn.addEventListener('click', closeVoiceMentor);
      if (langBtn) {
        langBtn.addEventListener('click', function () {
          stopMentorGuideAudio();
          mentorCurrentLang = mentorCurrentLang === 'en' ? 'th' : 'en';
          refreshMentorWidgetUi();
        });
      }
      if (playBtn) {
        playBtn.addEventListener('click', function () {
          if (mentorIsPlaying) stopMentorGuideAudio();
          else playMentorGuideAudio(mentorSelectedStep, mentorCurrentLang);
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          if (mentorSelectedStep > 1) {
            stopMentorGuideAudio();
            mentorSelectedStep -= 1;
            refreshMentorWidgetUi();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (mentorSelectedStep < 10) {
            stopMentorGuideAudio();
            mentorSelectedStep += 1;
            refreshMentorWidgetUi();
          }
        });
      }
      if (autoBtn) {
        autoBtn.addEventListener('click', function () {
          stopMentorGuideAudio();
          mentorSelectedStep = detectCurrentMentorStep().step;
          refreshMentorWidgetUi();
        });
      }

      const pills = drawer.querySelectorAll('[data-oc-mentor-step]');
      for (let i = 0; i < pills.length; i++) {
        pills[i].addEventListener('click', function () {
          const st = Number(this.getAttribute('data-oc-mentor-step'));
          if (st >= 1 && st <= 10) {
            stopMentorGuideAudio();
            mentorSelectedStep = st;
            refreshMentorWidgetUi();
          }
        });
      }
    }
  }

  /**
   * เปิดใช้งานปุ่มลอย "🧭 พี่เลี้ยงนำทาง" อัตโนมัติบนหน้าห้องเรียนผู้เรียน (ยกเว้นห้อง 3D, หลังบ้าน และหน้า Exporter)
   */
  function initVoiceMentorWidget() {
    if (mentorWidgetBound || !global.document) return;
    const path = String((global.location && global.location.pathname) || '').toLowerCase();
    if (
      path.indexOf('aiskilllab') !== -1 ||
      path.indexOf('admin') !== -1 ||
      path.indexOf('executive') !== -1 ||
      path.indexOf('exporter') !== -1
    ) {
      return;
    }
    mentorWidgetBound = true;
    const mount = function () {
      ensureVoiceMentorDom();
      mentorSelectedStep = detectCurrentMentorStep().step;
      refreshMentorWidgetUi();
    };
    if (global.document.body) mount();
    else global.document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  initVoiceMentorWidget();

  // เผยแพร่ API กลางที่ window.RJCLOUD_CORE พร้อม Alias window.RJLearningCore
  const api = {
    BUILTIN_CONFIG: BUILTIN_CONFIG,
    getResolvedConfig: getResolvedConfig,
    DEFAULT_CERT_TEMPLATE: DEFAULT_CERT_TEMPLATE,
    DEFAULT_CNEU_CONFIG: DEFAULT_CNEU_CONFIG,
    DEFAULT_COURSE_CATALOG: DEFAULT_COURSE_CATALOG,
    CLINICAL_AI_SYSTEM_PREFIX: CLINICAL_AI_SYSTEM_PREFIX,
    CLINICAL_DOMAINS: CLINICAL_DOMAINS,
    HOSPITAL_MAPPING: HOSPITAL_MAPPING,
    FALLBACK_LESSONS: FALLBACK_LESSONS,
    FALLBACK_QUIZ_RAW: FALLBACK_QUIZ_RAW,
    ROLE_ADAPTIVE_PROFILES: ROLE_ADAPTIVE_PROFILES,
    CLINICAL_CASE_SIMULATIONS: CLINICAL_CASE_SIMULATIONS,
    SPACED_FLASHCARDS: SPACED_FLASHCARDS,
    PRE_APPROACH_TAGS: PRE_APPROACH_TAGS,
    CSAT_RATING_LABELS: CSAT_RATING_LABELS,
    CNEU_EVAL_CRITERIA: CNEU_EVAL_CRITERIA,
    PROFESSION_OPTIONS: PROFESSION_OPTIONS,
    HEALTH_REGIONS: HEALTH_REGIONS,
    POCKET_PHRASES: POCKET_PHRASES,
    SUS_QUESTIONS: SUS_QUESTIONS,

    buildOnsiteRegistrationKey: buildOnsiteRegistrationKey,
    classifyLearnerForCourse: classifyLearnerForCourse,
    buildCourseEnrollmentRecord: buildCourseEnrollmentRecord,
    buildDefaultOneMinSummary: buildDefaultOneMinSummary,
    resolveLessonDocUrl: resolveLessonDocUrl,
    fetchStudioGuideBlob: fetchStudioGuideBlob,
    isCneuEligible: isCneuEligible,

    parseRawExams: parseRawExams,
    normalizeQuestionSets: normalizeQuestionSets,
    computeDomainDiagnosis: computeDomainDiagnosis,
    parsePosttestPercent: parsePosttestPercent,

    STORAGE_KEYS: STORAGE_KEYS,

    resolveRoleProfile: resolveRoleProfile,
    isStudyHoursExemptUser: isStudyHoursExemptUser,
    getTargetHoursForUser: getTargetHoursForUser,
    evaluateLearningProgressRules: evaluateLearningProgressRules,
    formatStudyTime: formatStudyTime,
    formatThaiDate: formatThaiDate,

    loadSyncedLearnerSession: loadSyncedLearnerSession,
    saveSyncedLearnerSession: saveSyncedLearnerSession,
    clearSyncedLearnerSession: clearSyncedLearnerSession,
    markSkillLabEntryLicense: markSkillLabEntryLicense,
    setAdminPreviewSkillLabSession: setAdminPreviewSkillLabSession,
    computeSelfEfficacyAvg: computeSelfEfficacyAvg,
    normalizeSkillLabHistoryRecord: normalizeSkillLabHistoryRecord,
    readLatestSkillLabHistory: readLatestSkillLabHistory,
    isSkillLabRecordForUser: isSkillLabRecordForUser,
    mergeLatestSkillLabIntoUser: mergeLatestSkillLabIntoUser,

    maskEmail: maskEmail,
    maskPhone: maskPhone,
    resolveRegionId: resolveRegionId,
    buildAnonTelemetryId: buildAnonTelemetryId,
    buildExecutiveTelemetryPayload: buildExecutiveTelemetryPayload,

    prepareNaturalThaiSpeech: prepareNaturalThaiSpeech,
    pickNaturalBrowserVoice: pickNaturalBrowserVoice,
    pcm16ToWavBlob: pcm16ToWavBlob,
    openAudioCacheDb: openAudioCacheDb,
    getCachedAudio: getCachedAudio,
    setCachedAudio: setCachedAudio,

    resolvePreferredTheme: resolvePreferredTheme,
    applyPreferredTheme: applyPreferredTheme,
    navigateSmooth: navigateSmooth,
    initSmoothTransitions: initSmoothTransitions,
    cleanDuplicateLessonPdfLabel: cleanDuplicateLessonPdfLabel,

    MENTOR_GUIDE_STEPS: MENTOR_GUIDE_STEPS,
    detectCurrentMentorStep: detectCurrentMentorStep,
    playMentorGuideAudio: playMentorGuideAudio,
    stopMentorGuideAudio: stopMentorGuideAudio,
    openVoiceMentor: openVoiceMentor,
    closeVoiceMentor: closeVoiceMentor,
    initVoiceMentorWidget: initVoiceMentorWidget
  };

  global.RJCLOUD_CORE = api;
  global.RJLearningCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
