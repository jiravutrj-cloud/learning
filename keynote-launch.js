/* ============================================================================
 * organ cloud 2.0 — e-Learning Keynote Launch, Language-First Entry & Cinema Audio
 * File: keynote-launch.js (Drop-in Production Module for learn.coerj.com)
 * Version: 2027.104-spatial-glass-keynote (Always Welcome Card + Instant Audio Unlock)
 * Public Export: window.RJCLOUD_KEYNOTE
 * Fixes in v2027.104:
 *   1. Always mounts Welcome Card Overlay (#rjKeynoteWelcomeOverlay) on .hero-dawn-stage
 *      even when arriving from coerj.com 4-card portal (?lang=th|en), guaranteeing a
 *      fresh user gesture on learn.coerj.com so AI Keynote Voice ALWAYS auto-plays.
 *   2. Unlocks Native OS Audio & WebAudio synchronously inside the tap/click event
 *      (eliminating iOS Safari / Android Chrome setTimeout autoplay blocks).
 *   3. Retains Mobile Single-Row Pill Dock fix (v2027.103) and Mentor FAB guard.
 * ============================================================================ */

(function (global) {
  'use strict';

  var VERSION = '2027.105-apple-ceramic-frameless';
  if (global.RJCLOUD_KEYNOTE && global.RJCLOUD_KEYNOTE.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, BILINGUAL KEYNOTE SCRIPT & GLOBAL LANGUAGE SYNC
  // ==========================================================================
  var AUDIO_BASE_DIR = './audio/';
  var AUDIO_VER = '202799';
  var DEFAULT_GATEWAY_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_GAS_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  var LANG_STORAGE_KEY = 'rjcloud_lang_v2';
  var IDB_NAME = 'rjcloud_keynote_audio_v2';
  var IDB_STORE = 'wav_blobs';
  var SILENT_UNLOCK_WAV =
    'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  var KEYNOTE_SEGMENTS_BY_LANG = {
    th: [
      {
        id: 'kn_1',
        lang: 'th',
        file: 'keynote-1.wav',
        gapAfterMs: 320,
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน เข้าสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี เพื่อยกระดับทักษะการรับบริจาคและปลูกถ่ายอวัยวะ สู่มาตรฐานปีสองพันยี่สิบเจ็ดค่ะ'
      },
      {
        id: 'kn_2',
        lang: 'th',
        file: 'keynote-2.wav',
        gapAfterMs: 300,
        text: 'ภายในแพลตฟอร์ม ประกอบด้วยเส้นทางการเรียนรู้ครบ 5 ขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน บทเรียนออนไลน์พร้อมผู้ช่วยวิชาการเอไอ ระบบเทียบโอนชั่วโมงอบรมออนไซต์อัตโนมัติ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสำหรับตรวจสอบรับรองค่ะ'
      },
      {
        id: 'kn_3',
        lang: 'th',
        file: 'keynote-3.wav',
        gapAfterMs: 0,
        text: 'พร้อมสัมผัสห้องฝึกสื่อสาร เอไอ สกิล แล็บ 10 สเต็ป กรณีศึกษาคุณฌิชา ภายในห้องรับรองญาติสามมิติ อาคารอุบัติเหตุฉุกเฉิน โรงพยาบาลราชวิถี ด้วยหลักสไปค์และดีคัปปลิ้ง ที่ปกป้องข้อมูลตามมาตรฐานพีดีพีเอร้อยเปอร์เซ็นต์ เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญแตะปุ่มภาษาไทยเพื่อเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        id: 'kn_4',
        lang: 'en',
        file: 'keynote-4-en.wav',
        gapAfterMs: 320,
        text: 'Welcome, healthcare professionals, to Organ Cloud 2.0, the e-Learning platform by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, elevating clinical excellence in organ donation and transplantation toward the 2027 standard.'
      },
      {
        id: 'kn_5',
        lang: 'en',
        file: 'keynote-5-en.wav',
        gapAfterMs: 300,
        text: 'Explore our structured clinical learning journey featuring pre-test diagnostics, AI-assisted clinical briefings, post-test assessment, and QR-verified bilingual digital certificates designed for multidisciplinary healthcare professionals worldwide.'
      },
      {
        id: 'kn_6',
        lang: 'en',
        file: 'keynote-6-en.wav',
        gapAfterMs: 0,
        text: 'Experience our interactive ten-step 3D AI Skill Lab featuring the Nicha case inside a simulated family consultation room, built on SPIKES and Decoupling principles with full privacy protection. Because one donor can save up to eight lives, please tap English to begin your journey. Thank you.'
      }
    ]
  };

  var ALL_KEYNOTE_SEGMENTS = KEYNOTE_SEGMENTS_BY_LANG.th.concat(KEYNOTE_SEGMENTS_BY_LANG.en);

  function isRealHost() {
    if (typeof global.__RJ_IS_REAL_HOST === 'boolean') return global.__RJ_IS_REAL_HOST;
    try {
      var loc = global.location;
      return Boolean(
        loc &&
          (loc.protocol === 'https:' || loc.protocol === 'http:') &&
          loc.origin !== 'null' &&
          !/(googleusercontent|usercontent\.goog|webcontainer|stackblitz|sandbox|srcdoc|blob:)/i.test(loc.href)
      );
    } catch (_) {
      return false;
    }
  }

  function detectInitialLang() {
    try {
      var p = new URLSearchParams(global.location.search);
      var qLang = String(p.get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'th') {
        if (global.localStorage) global.localStorage.setItem(LANG_STORAGE_KEY, qLang);
        return qLang;
      }
      if (global.__RJ_INIT_LANG === 'en' || global.__RJ_INIT_LANG === 'th') {
        return global.__RJ_INIT_LANG;
      }
      var saved = global.localStorage && global.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
  }

  var currentLang = detectInitialLang();
  var welcomeDismissed = false;
  var voicePlaying = false;
  var voiceLoading = false;
  var voiceSessionToken = 0;
  var activeGapTimer = null;

  var dockEl = null;
  var btnVoiceEl = null;
  var btnMusicEl = null;
  var dockLangSwitchEl = null;
  var welcomeOverlayEl = null;
  var heroLangCapsuleEl = null;
  var origEnterBtnRef = null;
  var glideTimerHero = null;
  var glideTimerWelcome = null;

  function syncHeroStageCopy(lang) {
    var heroStage = document.querySelector('.hero-dawn-stage');
    if (!heroStage) return;

    var capsules = heroStage.querySelectorAll('.hero-lang-capsule, #rjKeynoteHeroLangCapsule');
    for (var i = 0; i < capsules.length; i++) {
      var cap = capsules[i];
      cap.setAttribute('data-lang', lang);
      cap.setAttribute('data-active-lang', lang);
      var btns = cap.querySelectorAll('.hero-lang-btn, .kn-split-btn');
      for (var j = 0; j < btns.length; j++) {
        var b = btns[j];
        var bLang = b.getAttribute('data-enter-lang') || (j === 0 ? 'th' : 'en');
        b.classList.toggle('is-selected', bLang === lang);
      }
    }
  }

  function setLanguage(nextLang, opts) {
    var lang = nextLang === 'en' ? 'en' : 'th';
    var o = opts || {};
    var changed = lang !== currentLang;
    currentLang = lang;

    try {
      if (document.documentElement) document.documentElement.setAttribute('lang', lang);
      if (global.localStorage) global.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {}

    if (dockLangSwitchEl) {
      dockLangSwitchEl.setAttribute('data-lang', lang);
      dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-kn-lang') === lang);
      });
    }

    syncHeroStageCopy(lang);
    syncHudUi();

    try {
      global.dispatchEvent(new CustomEvent('rjcloud:lang-change', { detail: { lang: lang } }));
    } catch (_) {}

    if (changed && o.syncVoice !== false && (voicePlaying || voiceLoading)) {
      startKeynoteNarration(lang);
    }
  }

  // ==========================================================================
  // 4. STYLES (APPLE CERAMIC FRAMELESS WELCOME + ADAPTIVE DOCK + MENTOR GUARD)
  // ==========================================================================
  function injectStylesOnce() {
    if (document.getElementById('rj-keynote-v105-style')) return;
    [
      'rj-keynote-v48-style',
      'rj-keynote-v49-style',
      'rj-keynote-v51-style',
      'rj-keynote-v53-style',
      'rj-keynote-v99-style',
      'rj-keynote-v102-style',
      'rj-keynote-v103-style',
      'rj-keynote-v104-style'
    ].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });
    var st = document.createElement('style');
    st.id = 'rj-keynote-v105-style';
    st.textContent = [
      'body.rj-on-hero-launch #ocMentorFab, body.rj-on-hero-launch #ocMentorDrawer { opacity: 0 !important; pointer-events: none !important; visibility: hidden !important; }',
      '.kn-orig-enter-hidden { display: none !important; }',

      /* Top Floating Audio Control Dock (Adaptive Apple Ceramic Light / Obsidian Dark) */
      '#rjKeynoteDock{position:fixed;left:50%;top:calc(4.15rem + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:35;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(95vw,580px);pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;transition:opacity .35s ease;}',
      '#rjKeynoteDock.is-hidden{opacity:0;pointer-events:none;}',
      '#rjKeynoteDock .kn-row{display:inline-flex;align-items:center;gap:6px;pointer-events:auto;flex-wrap:nowrap;justify-content:center;max-width:100%;padding:4px 6px;border-radius:9999px;background:rgba(255,255,255,0.78);border:1px solid rgba(255,255,255,0.96);backdrop-filter:blur(22px) saturate(175%);-webkit-backdrop-filter:blur(22px) saturate(175%);box-shadow:0 12px 30px -10px rgba(15,23,42,0.16),inset 0 1px 0 #ffffff;}',
      'html[data-theme="dark"] #rjKeynoteDock .kn-row{background:rgba(10,16,30,0.62);border-color:rgba(255,255,255,0.18);box-shadow:0 14px 36px -10px rgba(4,8,20,0.62),inset 0 1px 0 rgba(255,255,255,0.20);}',
      '#rjKeynoteDock .kn-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 13px;border-radius:9999px;white-space:nowrap;flex-shrink:0;background:rgba(233,239,245,0.85);border:1px solid rgba(255,255,255,0.92);color:#1e293b;font-size:11.5px;font-weight:600;line-height:1.15;cursor:pointer;user-select:none;transition:transform .18s cubic-bezier(.22,1,.36,1),background .2s ease,border-color .2s ease,box-shadow .2s ease,color .2s ease;}',
      '#rjKeynoteDock .kn-btn:hover{transform:translateY(-1px);background:#ffffff;color:#0f766e;border-color:rgba(15,118,110,0.28);}',
      '#rjKeynoteDock .kn-btn.is-on{background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);border-color:#ffffff;color:#1c1917;box-shadow:0 6px 14px -6px rgba(133,77,14,0.26),inset 0 1px 0 #ffffff;}',
      'html[data-theme="dark"] #rjKeynoteDock .kn-btn{background:rgba(255,255,255,0.10);border-color:rgba(255,255,255,0.20);color:#ffffff;text-shadow:0 1px 6px rgba(6,12,28,0.58);}',
      'html[data-theme="dark"] #rjKeynoteDock .kn-btn:hover{background:rgba(255,255,255,0.20);border-color:rgba(94,234,212,0.62);color:#ffffff;}',
      'html[data-theme="dark"] #rjKeynoteDock .kn-btn.is-on{background:linear-gradient(135deg,rgba(20,184,166,0.34),rgba(253,230,138,0.22));border-color:rgba(253,230,138,0.84);color:#ffffff;box-shadow:0 0 18px rgba(253,230,138,0.24),inset 0 1px 0 rgba(255,255,255,0.40);}',
      '#rjKeynoteDock .kn-lbl-short{display:none;}',
      '.kn-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px;}',
      '.kn-eq span{width:2.5px;height:100%;border-radius:999px;background:linear-gradient(180deg,#14b8a6,#b45309);animation:knEqBounce .68s ease-in-out infinite;transform-origin:bottom;}',
      'html[data-theme="dark"] .kn-eq span{background:linear-gradient(180deg,#fde68a,#5eead4);}',
      '.kn-eq span:nth-child(2){animation-delay:.15s;}',
      '.kn-eq span:nth-child(3){animation-delay:.30s;}',
      '@keyframes knEqBounce{0%,100%{transform:scaleY(.28);}50%{transform:scaleY(1);}}',

      '.kn-mini-lang{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;align-items:center;padding:3px;min-height:34px;min-width:80px;flex-shrink:0;border-radius:9999px;background:#e5ebf2;border:1px solid rgba(255,255,255,0.95);box-shadow:inset 3px 3px 6px #c6cfd9,inset -3px -3px 6px #ffffff;user-select:none;}',
      'html[data-theme="dark"] .kn-mini-lang{background:rgba(10,14,26,0.68);border-color:rgba(255,255,255,0.18);box-shadow:inset 3px 3px 8px #04070e;}',
      '.kn-mini-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:9999px;background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);box-shadow:0 4px 10px rgba(133,77,14,0.22),inset 0 1px 0 #ffffff;transform:translate3d(0%,0,0);transition:transform .44s cubic-bezier(.22,1,.36,1),background .3s ease;pointer-events:none;z-index:1;}',
      '.kn-mini-lang[data-lang="en"] .kn-mini-thumb{transform:translate3d(100%,0,0);background:linear-gradient(145deg,#1d1d1f 0%,#0f172a 100%);box-shadow:0 4px 12px rgba(15,23,42,0.34);}',
      '.kn-mini-opt{position:relative;z-index:2;border:none;background:transparent;padding:4px 9px;font-family:"SF Mono","JetBrains Mono",monospace;font-size:10.5px;font-weight:700;color:#64748b;cursor:pointer;transition:color .32s ease;}',
      'html[data-theme="dark"] .kn-mini-opt{color:rgba(226,232,240,0.82);}',
      '.kn-mini-opt[data-kn-lang="th"].is-active{color:#1c1917;}',
      '.kn-mini-opt[data-kn-lang="en"].is-active{color:#ffffff;}',

      '@media (max-width: 639px){',
        '#rjKeynoteDock{top:calc(4.05rem + env(safe-area-inset-top,0px));max-width:96vw;}',
        '#rjKeynoteDock .kn-row{gap:5px;padding:4px 5px;}',
        '#rjKeynoteDock .kn-btn{min-height:32px;padding:4px 10px;font-size:10.5px;gap:4px;}',
        '#rjKeynoteDock .kn-lbl-full{display:none;}',
        '#rjKeynoteDock .kn-lbl-short{display:inline;}',
        '.kn-mini-lang{min-height:32px;min-width:68px;padding:2.5px;}',
        '.kn-mini-thumb{top:2.5px;bottom:2.5px;left:2.5px;width:calc(50% - 2.5px);}',
        '.kn-mini-opt{padding:3px 7px;font-size:10px;}',
      '}',
      '@media (max-width: 340px){',
        '#rjKeynoteDock .kn-row{flex-wrap:wrap;border-radius:20px;padding:6px;}',
      '}',

      /* Apple Ceramic Recessed Language Capsule (Warm Ivory Thai Button) */
      '.kn-split-wrap{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;margin:4px auto 2px;}',
      '.kn-split-hint{font-family:"SF Mono","JetBrains Mono","Anuphan",monospace;font-size:9.5px;letter-spacing:.20em;text-transform:uppercase;color:#64748b;}',
      'html[data-theme="dark"] .kn-split-hint{color:rgba(203,213,225,0.78);}',
      '.kn-split-capsule{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:stretch;width:min(88vw,356px);border-radius:9999px;padding:5px;background:#e5ebf2;border:1px solid rgba(255,255,255,0.96);box-shadow:inset 6px 6px 12px #c6cfd9,inset -6px -6px 12px #ffffff;overflow:hidden;}',
      'html[data-theme="dark"] .kn-split-capsule{background:#0d1422;border-color:rgba(255,255,255,0.14);box-shadow:inset 6px 6px 14px #04070e,inset -5px -5px 12px #182338;}',
      '.kn-split-capsule::before{content:"";position:absolute;inset:0;width:42%;z-index:3;background:linear-gradient(105deg,transparent 0%,rgba(255,255,255,0.34) 50%,transparent 100%);transform:translateX(-140%);animation:knLuxurySheen 5.5s cubic-bezier(.35,0,.2,1) infinite;pointer-events:none;}',
      '@keyframes knLuxurySheen{0%,28%{transform:translateX(-140%);}64%,100%{transform:translateX(350%);}}',
      '.kn-split-thumb{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:9999px;background:linear-gradient(145deg,#1d1d1f 0%,#0f172a 100%);box-shadow:0 10px 20px -6px rgba(15,23,42,0.42);transform:translate3d(0%,0,0);will-change:transform,box-shadow,background;pointer-events:none;z-index:1;transition:transform .50s cubic-bezier(.22,1,.36,1),box-shadow .38s ease,background .35s ease;}',
      '.kn-split-capsule[data-active-lang="th"] .kn-split-thumb{background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);border:1px solid rgba(255,255,255,0.96);box-shadow:0 8px 18px -6px rgba(133,77,14,0.24),0 4px 10px -2px rgba(15,23,42,0.08),inset 0 1.5px 0 #ffffff;}',
      '.kn-split-capsule[data-active-lang="en"] .kn-split-thumb{transform:translate3d(100%,0,0);}',
      '.kn-split-capsule.is-gliding .kn-split-thumb{box-shadow:0 10px 26px -4px rgba(133,77,14,0.34),0 0 24px rgba(253,230,138,0.42),inset 0 1.5px 0 #ffffff;}',
      '.kn-split-divider{display:none;}',
      '.kn-split-btn{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:56px;padding:8px 14px;border:none;border-radius:9999px;background:transparent;color:#475569;cursor:pointer;touch-action:manipulation;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter","Anuphan",sans-serif;transition:color .34s ease,transform .22s ease;}',
      'html[data-theme="dark"] .kn-split-btn{color:#cbd5e1;}',
      '.kn-split-btn:hover:not(.is-selected){color:#0f172a;}',
      'html[data-theme="dark"] .kn-split-btn:hover:not(.is-selected){color:#ffffff;}',
      '.kn-split-btn:active{transform:scale(0.97);}',
      '.kn-split-btn.is-selected{color:#ffffff !important;}',
      '.kn-split-main{font-size:15px;font-weight:500;line-height:1.2;color:inherit;}',
      '.kn-split-sub{font-size:9px;letter-spacing:.13em;text-transform:uppercase;opacity:.78;font-family:"SF Mono","JetBrains Mono",monospace;font-weight:500;transition:color .34s ease,opacity .34s ease;}',
      '.kn-split-btn.is-selected .kn-split-sub{color:#5eead4 !important;opacity:.96;}',
      '.kn-split-btn[data-enter-lang="th"].is-selected{color:#1c1917 !important;}',
      '.kn-split-btn[data-enter-lang="th"].is-selected .kn-split-sub{color:#854d0e !important;opacity:.96;}',

      /* ======================================================================
       * APPLE CERAMIC FRAMELESS WELCOME OVERLAY (NO BOX • OPEN-AIR PEARL)
       * ====================================================================== */
      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:24px 18px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;color:#1d1d1f;background:radial-gradient(ellipse 66% 52% at 50% 42%,rgba(255,255,255,0.95) 0%,transparent 62%),radial-gradient(ellipse 58% 48% at 14% 16%,rgba(45,212,191,0.20) 0%,transparent 56%),radial-gradient(ellipse 56% 48% at 86% 82%,rgba(251,191,36,0.17) 0%,transparent 56%),radial-gradient(ellipse 46% 42% at 78% 16%,rgba(251,113,133,0.12) 0%,transparent 58%),linear-gradient(160deg,#f7f9fc 0%,#e9eff5 54%,#eef2f7 100%);transition:opacity .50s cubic-bezier(.22,1,.36,1),transform .54s cubic-bezier(.22,1,.36,1);}',
      'html[data-theme="dark"] #rjKeynoteWelcomeOverlay{color:#f8fafc;background:radial-gradient(ellipse 64% 52% at 50% 42%,rgba(20,32,54,0.85) 0%,transparent 64%),radial-gradient(ellipse 58% 48% at 14% 16%,rgba(45,212,191,0.18) 0%,transparent 56%),radial-gradient(ellipse 56% 48% at 86% 82%,rgba(251,191,36,0.14) 0%,transparent 56%),linear-gradient(160deg,#070b14 0%,#0d1526 54%,#060912 100%);}',
      '#rjKeynoteWelcomeOverlay.is-leaving{opacity:0;transform:scale(1.04);pointer-events:none;}',

      '.kw-aurora-stage{position:absolute;inset:0;z-index:1;pointer-events:none;overflow:hidden;}',
      '.kw-orb{position:absolute;border-radius:9999px;filter:blur(64px);will-change:transform;}',
      '.kw-orb-1{width:46vw;height:46vw;max-width:560px;max-height:560px;top:-12%;left:-8%;background:radial-gradient(circle,rgba(45,212,191,0.24) 0%,transparent 70%);animation:kwOrbDrift 15s ease-in-out infinite alternate;}',
      '.kw-orb-2{width:44vw;height:44vw;max-width:520px;max-height:520px;bottom:-14%;right:-10%;background:radial-gradient(circle,rgba(253,230,138,0.24) 0%,transparent 70%);animation:kwOrbDrift 18s ease-in-out -4s infinite alternate-reverse;}',
      '.kw-orb-3{width:36vw;height:36vw;max-width:440px;max-height:440px;top:38%;left:58%;background:radial-gradient(circle,rgba(244,114,182,0.16) 0%,transparent 70%);animation:kwOrbDrift 20s ease-in-out -8s infinite alternate;}',
      '@keyframes kwOrbDrift{0%{transform:translate3d(0,0,0) scale(1);}100%{transform:translate3d(28px,-24px,0) scale(1.08);}}',

      /* Frameless Center Vessel (Zero Card Border / Zero Box Background) */
      '#rjKeynoteWelcomeCard{position:relative;z-index:4;width:min(94vw,640px);padding:20px 14px;background:transparent;border:none;box-shadow:none;text-align:center;user-select:none;display:flex;flex-direction:column;align-items:center;gap:16px;}',

      /* Specular Pointer-Tracking Glass Edge Rim */
      '.kw-specular{--mx:50%;--my:50%;--ptr-o:0;position:relative;overflow:hidden;}',
      '.kw-specular::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:10;background:radial-gradient(200px circle at var(--mx) var(--my),rgba(255,255,255,0.95) 0%,rgba(94,234,212,0.86) 28%,rgba(253,230,138,0.64) 55%,transparent 100%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;opacity:var(--ptr-o);transition:opacity .28s ease;}',

      /* Top Ceramic Recessed Org Pill */
      '.kw-org-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:9999px;font-family:"SF Mono","JetBrains Mono",monospace;font-size:10px;letter-spacing:.15em;text-transform:uppercase;background:#e9eff5;border:1px solid #ffffff;color:#0f766e;box-shadow:inset 3px 3px 7px #cdd5e0,inset -3px -3px 7px #ffffff;}',
      'html[data-theme="dark"] .kw-org-pill{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.16);box-shadow:none;color:#5eead4;}',

      /* Rotating Luminous Rajavithi Emblem Crest */
      '.kw-crest{position:relative;width:82px;height:82px;display:flex;align-items:center;justify-content:center;margin:2px 0;flex-shrink:0;}',
      '.kw-crest-outer{position:absolute;inset:-10px;border-radius:9999px;border:1px solid rgba(15,118,110,0.22);animation:kwCrestPulse 3.6s ease-in-out infinite;}',
      'html[data-theme="dark"] .kw-crest-outer{border-color:rgba(253,230,138,0.32);}',
      '.kw-crest-spin{position:absolute;inset:-4px;border-radius:9999px;background:conic-gradient(from 0deg,transparent 0%,rgba(94,234,212,0.78) 25%,rgba(253,230,138,0.84) 50%,rgba(251,113,133,0.58) 75%,transparent 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 1.5px),#000 calc(100% - 1px));mask:radial-gradient(farthest-side,transparent calc(100% - 1.5px),#000 calc(100% - 1px));animation:kwCrestSpin 9s linear infinite;}',
      '.kw-crest-disc{position:relative;z-index:2;width:72px;height:72px;border-radius:9999px;padding:9px;background:linear-gradient(145deg,#ffffff 0%,#f1f5f9 100%);box-shadow:7px 7px 16px #cbd4df,-7px -7px 16px #ffffff;display:flex;align-items:center;justify-content:center;}',
      'html[data-theme="dark"] .kw-crest-disc{background:linear-gradient(145deg,#ffffff 0%,#e2e8f0 100%);box-shadow:0 14px 30px -8px rgba(0,0,0,0.65),inset 0 1px 0 #ffffff;}',
      '@keyframes kwCrestPulse{0%,100%{transform:scale(0.96);opacity:0.44;}50%{transform:scale(1.06);opacity:0.90;}}',
      '@keyframes kwCrestSpin{to{transform:rotate(360deg);}}',

      /* Editorial Ceramic Wordmark & Copy */
      '#rjKeynoteWelcomeCard .kw-word{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(64px,13vw,106px);font-weight:500;line-height:0.9;letter-spacing:-0.02em;margin:0;background:linear-gradient(110deg,#0f172a 0%,#0f766e 48%,#a16207 95%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 12px 26px rgba(15,118,110,0.12));}',
      'html[data-theme="dark"] #rjKeynoteWelcomeCard .kw-word{background:linear-gradient(102deg,#ffffff 0%,#fffbeb 32%,#fde68a 58%,#fbcfe8 82%,#ffffff 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 8px 24px rgba(4,10,26,0.52));}',
      '.kw-sub-en{margin:6px 0 0;font-family:"SF Mono","JetBrains Mono",monospace;font-size:clamp(9.5px,1.8vw,11px);letter-spacing:.22em;text-transform:uppercase;color:#0f766e;font-weight:500;}',
      'html[data-theme="dark"] .kw-sub-en{color:#fde68a;}',
      '.kw-sub-th{margin:6px 0 0;font-size:clamp(13.5px,2.2vw,15px);color:#334155;line-height:1.58;max-width:440px;font-weight:300;}',
      'html[data-theme="dark"] .kw-sub-th{color:rgba(241,245,249,0.90);}',

      /* Mission Ribbon Pill */
      '.kw-mission-pill{display:inline-flex;align-items:center;gap:8px;padding:7px 18px;border-radius:9999px;font-size:12px;font-weight:500;background:rgba(255,255,255,0.78);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(15,118,110,0.22);color:#0f766e;box-shadow:0 8px 20px -10px rgba(15,23,42,0.12);}',
      'html[data-theme="dark"] .kw-mission-pill{background:rgba(45,212,191,0.14);border-color:rgba(94,234,212,0.30);color:#ccfbf1;}',

      /* Bottom-Right Floating Ceramic Skip Pill */
      '.kw-skip{position:fixed;bottom:calc(20px + env(safe-area-inset-bottom,0px));right:20px;z-index:8;display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:9999px;background:rgba(255,255,255,0.80);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(15,23,42,0.10);color:#475569;font-size:11.5px;font-weight:500;box-shadow:0 8px 20px -8px rgba(15,23,42,0.14);cursor:pointer;transition:all .22s ease;}',
      '.kw-skip:hover{background:#ffffff;color:#0f172a;transform:translateX(2px);}',
      'html[data-theme="dark"] .kw-skip{background:rgba(255,255,255,0.10);border-color:rgba(255,255,255,0.22);color:rgba(241,245,249,0.88);}',
      'html[data-theme="dark"] .kw-skip:hover{background:rgba(255,255,255,0.20);color:#ffffff;}',

      /* Equalizer Audio Readiness Hint */
      '.kw-audio-hint{display:inline-flex;align-items:center;gap:7px;font-size:11px;color:#64748b;margin-top:2px;}',
      'html[data-theme="dark"] .kw-audio-hint{color:rgba(203,213,225,0.80);}',
      '.kw-eq-bars{display:inline-flex;align-items:flex-end;gap:2px;height:11px;}',
      '.kw-eq-bars span{width:2.2px;border-radius:999px;background:#14b8a6;animation:kwEqPulse 1.1s ease-in-out infinite;}',
      '.kw-eq-bars span:nth-child(1){height:5px;animation-delay:0s;}',
      '.kw-eq-bars span:nth-child(2){height:11px;animation-delay:.22s;}',
      '.kw-eq-bars span:nth-child(3){height:7px;animation-delay:.44s;}',
      '@keyframes kwEqPulse{0%,100%{transform:scaleY(.45);opacity:.65;}50%{transform:scaleY(1);opacity:1;}}',

      '@media (prefers-reduced-motion: reduce){.kw-orb,.kw-crest-outer,.kw-crest-spin,.kn-split-capsule::before,.kw-eq-bars span{animation:none !important;}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function syncHudUi() {
    var isEn = currentLang === 'en';
    if (btnVoiceEl) {
      var active = voicePlaying || voiceLoading;
      btnVoiceEl.classList.toggle('is-on', active);
      btnVoiceEl.innerHTML = active
        ? '<span class="kn-eq" aria-hidden="true"><span></span><span></span><span></span></span>' +
            '<span class="kn-lbl-full">' + (isEn ? 'Stop AI Voice' : 'หยุดเสียง AI') + '</span>' +
            '<span class="kn-lbl-short">' + (isEn ? 'Stop' : 'หยุดเสียง') + '</span>'
        : '<span>🔊</span>' +
            '<span class="kn-lbl-full">' + (isEn ? 'Listen Keynote (EN)' : 'ฟังแนะนำ e-Learning (ไทย)') + '</span>' +
            '<span class="kn-lbl-short">' + (isEn ? 'AI Voice' : 'เสียง AI') + '</span>';
    }
    if (btnMusicEl) {
      btnMusicEl.classList.toggle('is-on', musicOn);
      btnMusicEl.innerHTML = musicOn
        ? '<span class="kn-lbl-full">' + (isEn ? '♪ Dawn Score: On' : '♪ เพลงอรุณรุ่ง: เปิด') + '</span>' +
            '<span class="kn-lbl-short">' + (isEn ? '♪ Score: On' : '♪ เพลง: เปิด') + '</span>'
        : '<span class="kn-lbl-full">' + (isEn ? '♪ Dawn Score: Off' : '♪ เพลงอรุณรุ่ง: ปิด') + '</span>' +
            '<span class="kn-lbl-short">' + (isEn ? '♪ Score: Off' : '♪ เพลง: ปิด') + '</span>';
    }
  }

  function buildChampagneSplitCapsule(id, activeLang, subTH, subEN, onChoose) {
    var cap = document.createElement('div');
    cap.id = id;
    cap.className = 'kn-split-capsule';
    cap.setAttribute('data-active-lang', activeLang);
    cap.setAttribute('role', 'group');
    cap.setAttribute('aria-label', 'เลือกภาษาไทยหรืออังกฤษ');

    cap.innerHTML =
      '<span class="kn-split-thumb" aria-hidden="true"></span>' +
      '<span class="kn-split-divider" aria-hidden="true"></span>' +
      '<button type="button" data-enter-lang="th" class="kn-split-btn' + (activeLang === 'th' ? ' is-selected' : '') + '">' +
        '<span class="kn-split-main">ภาษาไทย</span>' +
        '<span class="kn-split-sub">' + subTH + '</span>' +
      '</button>' +
      '<button type="button" data-enter-lang="en" class="kn-split-btn' + (activeLang === 'en' ? ' is-selected' : '') + '">' +
        '<span class="kn-split-main">English</span>' +
        '<span class="kn-split-sub">' + subEN + '</span>' +
      '</button>';

    cap.querySelectorAll('.kn-split-btn').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var chosen = btn.getAttribute('data-enter-lang') === 'en' ? 'en' : 'th';
        onChoose(chosen, cap);
      });
    });
    return cap;
  }

  function upgradeHeroEnterButton(heroStage) {
    if (!heroStage) return;
    if (heroStage.querySelector('.hero-lang-capsule')) {
      syncHeroStageCopy(currentLang);
      return;
    }
    if (heroLangCapsuleEl && heroStage.contains(heroLangCapsuleEl)) {
      syncHeroStageCopy(currentLang);
      return;
    }

    var buttons = heroStage.querySelectorAll('button');
    var targetBtn = null;
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      if (!b || b.closest('#rjKeynoteHeroLangCapsule')) continue;
      var txt = String(b.textContent || '').trim();
      if (txt === 'เข้าสู่ระบบ' || txt === 'Sign In' || txt === 'Enter System' || txt.indexOf('เข้าสู่ระบบ') !== -1) {
        targetBtn = b;
        break;
      }
    }
    if (!targetBtn || !targetBtn.parentNode) return;

    origEnterBtnRef = targetBtn;
    targetBtn.classList.add('kn-orig-enter-hidden');

    var wrap = document.createElement('div');
    wrap.className = 'kn-split-wrap';
    wrap.innerHTML = '<div class="kn-split-hint">SELECT LANGUAGE • เลือกภาษาเพื่อเข้าสู่ระบบ</div>';

    var capsule = buildChampagneSplitCapsule(
      'rjKeynoteHeroLangCapsule',
      currentLang,
      'เข้าสู่ระบบ',
      'Sign In',
      function (chosenLang, capEl) {
        var changed = chosenLang !== currentLang;
        playSpatialChime(chosenLang === 'en');
        capEl.setAttribute('data-active-lang', chosenLang);
        if (changed) {
          capEl.classList.add('is-gliding');
          clearTimeout(glideTimerHero);
          glideTimerHero = setTimeout(function () { capEl.classList.remove('is-gliding'); }, 480);
        }
        setLanguage(chosenLang, { syncVoice: false });

        setTimeout(function () {
          stopAll();
          if (origEnterBtnRef && typeof origEnterBtnRef.click === 'function') {
            origEnterBtnRef.click();
          }
        }, changed ? 290 : 120);
      }
    );

    heroLangCapsuleEl = capsule;
    wrap.appendChild(capsule);
    targetBtn.parentNode.insertBefore(wrap, targetBtn.nextSibling);
    syncHeroStageCopy(currentLang);
  }

  function dismissWelcomeCard(shouldPlayAudio, chosenLang, fadeDelayMs) {
    if (welcomeDismissed) return;
    var nextLang = (chosenLang === 'en' || chosenLang === 'th') ? chosenLang : currentLang;
    welcomeDismissed = true;
    if (dockEl) dockEl.classList.remove('is-hidden');

    setLanguage(nextLang, { syncVoice: false });

    // ปลดล็อกเสียงและเริ่มเล่นทันทีภายใน Synchronous Click Gesture เพื่อไม่ให้ iOS/Chrome บล็อก Autoplay
    if (shouldPlayAudio) {
      unlockNativeVoiceEl();
      playSpatialChime(nextLang === 'en');
      startMusic();
      startKeynoteNarration(nextLang);
    }

    var removeOverlay = function () {
      if (welcomeOverlayEl) {
        var el = welcomeOverlayEl;
        welcomeOverlayEl = null;
        el.classList.add('is-leaving');
        setTimeout(function () {
          if (el && el.parentNode) el.parentNode.removeChild(el);
        }, 460);
      }
    };

    if (fadeDelayMs && fadeDelayMs > 0) {
      setTimeout(removeOverlay, fadeDelayMs);
    } else {
      removeOverlay();
    }
  }

  function mountWelcomeCardOverlay() {
    if (welcomeDismissed || welcomeOverlayEl) return;
    welcomeOverlayEl = document.createElement('div');
    welcomeOverlayEl.id = 'rjKeynoteWelcomeOverlay';
    welcomeOverlayEl.setAttribute('role', 'dialog');
    welcomeOverlayEl.setAttribute('aria-modal', 'true');
    welcomeOverlayEl.setAttribute('aria-label', 'ต้อนรับสู่ e-Learning organ cloud 2.0');

    var auroraLayer = document.createElement('div');
    auroraLayer.className = 'kw-aurora-stage';
    auroraLayer.setAttribute('aria-hidden', 'true');
    auroraLayer.innerHTML =
      '<div class="kw-orb kw-orb-1"></div>' +
      '<div class="kw-orb kw-orb-2"></div>' +
      '<div class="kw-orb kw-orb-3"></div>';
    welcomeOverlayEl.appendChild(auroraLayer);

    var skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.id = 'rjKeynoteSkipBtn';
    skipBtn.className = 'kw-skip kw-specular';
    skipBtn.innerHTML = '<span>ข้าม (ปิดเสียง)</span><span aria-hidden="true">→</span>';
    skipBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      dismissWelcomeCard(false, currentLang, 0);
    });
    welcomeOverlayEl.appendChild(skipBtn);

    var fallbackCrestSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fce7f3"/><path d="M32 14c4 7 10 9 14 15-4 6-10 10-14 19-4-9-10-13-14-19 4-6 10-8 14-15z" fill="#ec4899"/><circle cx="32" cy="30" r="5" fill="#fff1f2"/></svg>'
    );

    var card = document.createElement('div');
    card.id = 'rjKeynoteWelcomeCard';
    card.innerHTML =
      '<div class="kw-org-pill kw-specular">' +
        '<span style="width:7px;height:7px;border-radius:9999px;background:#34d399;box-shadow:0 0 8px #34d399;"></span>' +
        '<span>ORGAN CLOUD 2.0 • E-LEARNING</span>' +
      '</div>' +
      '<div class="kw-crest">' +
        '<span class="kw-crest-outer" aria-hidden="true"></span>' +
        '<span class="kw-crest-spin" aria-hidden="true"></span>' +
        '<div class="kw-crest-disc">' +
          '<img id="rjWelcomeCrestImg" src="https://res.cloudinary.com/djwclucoz/image/upload/v1796870258/loko-rachw-th-s-chmph_krpflo.png" alt="Rajavithi Hospital Emblem" style="width:100%;height:100%;object-fit:contain;" referrerpolicy="no-referrer" />' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div class="kw-word">welcome</div>' +
        '<p class="kw-sub-en">RAJAVITHI HOSPITAL • STANDARD 2027</p>' +
        '<p class="kw-sub-th">ระบบอีเลิร์นนิงการรับบริจาคและปลูกถ่ายอวัยวะ<br/>ศูนย์ความเป็นเลิศทางการแพทย์ โรงพยาบาลราชวิถี</p>' +
      '</div>' +
      '<div class="kw-mission-pill kw-specular">' +
        '<span>✦</span>' +
        '<span>1 ผู้ให้ = ต่อชีวิตใหม่ได้ถึง 8 ชีวิต • 1 Donor Saves 8 Lives</span>' +
      '</div>' +
      '<div class="kn-split-wrap">' +
        '<span class="kn-split-hint">SELECT LANGUAGE • เลือกภาษาเพื่อเข้าสู่ระบบ</span>' +
        '<div id="rjWelcomeCapsuleMount" style="display:flex;justify-content:center;"></div>' +
        '<div class="kw-audio-hint">' +
          '<span class="kw-eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
          '<span>แตะเลือกภาษาเพื่อเปิดเสียง AI อัตโนมัติ (24kHz)</span>' +
        '</div>' +
      '</div>';

    var crestImg = card.querySelector('#rjWelcomeCrestImg');
    if (crestImg) {
      crestImg.addEventListener('error', function () {
        if (crestImg.dataset.fbApplied !== '1') {
          crestImg.dataset.fbApplied = '1';
          crestImg.src = fallbackCrestSvg;
        }
      });
    }

    var capMount = card.querySelector('#rjWelcomeCapsuleMount');
    if (capMount) {
      var welcomeCapsule = buildChampagneSplitCapsule(
        'rjWelcomeLangCapsule',
        currentLang,
        'เสียง AI ไทย 24kHz',
        'English Audio 24kHz',
        function (chosenLang, capEl) {
          var changed = chosenLang !== currentLang;
          capEl.setAttribute('data-active-lang', chosenLang);
          if (changed) {
            capEl.classList.add('is-gliding');
            clearTimeout(glideTimerWelcome);
            glideTimerWelcome = setTimeout(function () { capEl.classList.remove('is-gliding'); }, 450);
          }
          capEl.querySelectorAll('.kn-split-btn').forEach(function (b) {
            b.classList.toggle('is-selected', b.getAttribute('data-enter-lang') === chosenLang);
          });
          // สั่งปลดล็อกและเริ่มเสียง AI ทันทีใน Click Event (ไม่หน่วงด้วย setTimeout) เพื่อป้องกันเบราว์เซอร์บล็อกเสียง
          dismissWelcomeCard(true, chosenLang, changed ? 220 : 40);
        }
      );
      welcomeCapsule.classList.add('kw-specular');
      capMount.appendChild(welcomeCapsule);
    }

    welcomeOverlayEl.appendChild(card);
    document.body.appendChild(welcomeOverlayEl);

    // แสงสะท้อนขอบกระจกตามปลายเมาส์ (Desktop Pointer-Tracking Specular Rim)
    var isTouch = Boolean(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);
    if (!isTouch) {
      welcomeOverlayEl.querySelectorAll('.kw-specular').forEach(function (el) {
        el.addEventListener('pointerenter', function () { el.style.setProperty('--ptr-o', '1'); }, { passive: true });
        el.addEventListener('pointermove', function (ev) {
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          el.style.setProperty('--mx', (((ev.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          el.style.setProperty('--my', (((ev.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
          el.style.setProperty('--ptr-o', '1');
        }, { passive: true });
        el.addEventListener('pointerleave', function () { el.style.setProperty('--ptr-o', '0'); }, { passive: true });
      });
    }

    // พรีโหลดคลิปเสียงแรกทั้งภาษาไทยและอังกฤษไว้ล่วงหน้าเพื่อให้เสียงดังทันทีหลังแตะ
    resolveSegmentBlobUrl(KEYNOTE_SEGMENTS_BY_LANG.th[0]).catch(function () {});
    resolveSegmentBlobUrl(KEYNOTE_SEGMENTS_BY_LANG.en[0]).catch(function () {});
  }

  function mountDockIfNeeded() {
    var heroStage = document.querySelector('.hero-dawn-stage');
    if (!heroStage) {
      if (document.body) document.body.classList.remove('rj-on-hero-launch');
      heroLangCapsuleEl = null;
      origEnterBtnRef = null;
      if (welcomeOverlayEl) {
        welcomeOverlayEl.remove();
        welcomeOverlayEl = null;
      }
      if (dockEl) {
        stopAll();
        dockEl.remove();
        dockEl = null;
      }
      return;
    }

    injectStylesOnce();
    if (document.body) document.body.classList.add('rj-on-hero-launch');
    upgradeHeroEnterButton(heroStage);

    if (dockEl && document.body.contains(dockEl)) return;

    dockEl = document.createElement('div');
    dockEl.id = 'rjKeynoteDock';
    if (!welcomeDismissed) dockEl.classList.add('is-hidden');
    dockEl.setAttribute('aria-label', 'ตัวควบคุมเสียงบรรยาย AI เพลงบรรเลง และภาษา');

    var row = document.createElement('div');
    row.className = 'kn-row';

    btnVoiceEl = document.createElement('button');
    btnVoiceEl.type = 'button';
    btnVoiceEl.className = 'kn-btn';
    btnVoiceEl.addEventListener('click', function () {
      if (voicePlaying || voiceLoading) stopVoice();
      else startKeynoteNarration(currentLang);
    });

    btnMusicEl = document.createElement('button');
    btnMusicEl.type = 'button';
    btnMusicEl.className = 'kn-btn';
    btnMusicEl.addEventListener('click', function () {
      if (musicOn) stopMusic();
      else startMusic();
    });

    dockLangSwitchEl = document.createElement('div');
    dockLangSwitchEl.className = 'kn-mini-lang';
    dockLangSwitchEl.setAttribute('data-lang', currentLang);
    dockLangSwitchEl.setAttribute('role', 'group');
    dockLangSwitchEl.setAttribute('aria-label', 'สลับภาษาไทยหรืออังกฤษ');
    dockLangSwitchEl.innerHTML =
      '<span class="kn-mini-thumb" aria-hidden="true"></span>' +
      '<button type="button" data-kn-lang="th" class="kn-mini-opt' + (currentLang === 'th' ? ' is-active' : '') + '">TH</button>' +
      '<button type="button" data-kn-lang="en" class="kn-mini-opt' + (currentLang === 'en' ? ' is-active' : '') + '">EN</button>';
    dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextL = btn.getAttribute('data-kn-lang');
        if (nextL === currentLang) return;
        playSpatialChime(nextL === 'en');
        setLanguage(nextL, { syncVoice: true });
      });
    });

    row.appendChild(btnVoiceEl);
    row.appendChild(btnMusicEl);
    row.appendChild(dockLangSwitchEl);
    dockEl.appendChild(row);
    document.body.appendChild(dockEl);
    syncHudUi();

    // แสดงการ์ด Welcome เสมอแม้กดมาจากหน้า 4 การ์ด (coerj.com/?lang=th|en) เพื่อปลดล็อกเสียง AI อัตโนมัติ
    // ยกเว้นกรณีมี ?skipWelcome=1 หรือ ?return=... จากหน้า AI Skill Lab
    var shouldSkipWelcome = false;
    try {
      var p = new URLSearchParams(global.location.search);
      shouldSkipWelcome = p.get('skipWelcome') === '1' || Boolean(p.get('return'));
    } catch (_) {}

    if (!welcomeDismissed) {
      if (shouldSkipWelcome) {
        welcomeDismissed = true;
        if (dockEl) dockEl.classList.remove('is-hidden');
        resolveSegmentBlobUrl((KEYNOTE_SEGMENTS_BY_LANG[currentLang] || KEYNOTE_SEGMENTS_BY_LANG.th)[0]).catch(function () {});
      } else {
        mountWelcomeCardOverlay();
      }
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAll();
  });

  var obsTimer = null;
  function scheduleStageCheck() {
    clearTimeout(obsTimer);
    obsTimer = setTimeout(mountDockIfNeeded, 110);
  }

  function bootKeynoteModule() {
    mountDockIfNeeded();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var mo = new MutationObserver(scheduleStageCheck);
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootKeynoteModule);
  } else {
    bootKeynoteModule();
  }

  global.RJCLOUD_KEYNOTE = {
    version: VERSION,
    segments: ALL_KEYNOTE_SEGMENTS,
    segmentsByLang: KEYNOTE_SEGMENTS_BY_LANG,
    getLang: function () { return currentLang; },
    setLang: function (lang) { setLanguage(lang, { syncVoice: true }); },
    start: startKeynoteNarration,
    stop: stopAll,
    stopVoice: stopVoice,
    startMusic: startMusic,
    stopMusic: stopMusic
  };
})(typeof window !== 'undefined' ? window : globalThis);
