/* ============================================================================
 * organ cloud 2.0 — e-Learning Keynote Launch, Language-First Entry & Cinema Audio
 * File: keynote-launch.js (Drop-in Production Module for learn.coerj.com)
 * Version: 2027.106-apple-ceramic-frameless (Fixed Missing Audio Engine + Instant Unlock)
 * Public Export: window.RJCLOUD_KEYNOTE
 * Fixes in v2027.106:
 *   1. Restored complete Section 2 (Dawn Score 60 BPM + Auto-Ducking + Spatial Chime)
 *      and Section 3 (24kHz Native OS Voice Engine + IDB Cache + Synchronous Unlock)
 *      resolving ReferenceError white screen in v2027.105.
 *   2. Keeps Apple Ceramic Frameless Welcome Overlay + Warm Ivory Thai Button
 *      + Cormorant Garamond Emerald-Gold Wordmark (auto-loads Google Font if missing).
 * ============================================================================ */

(function (global) {
  'use strict';

  var VERSION = '2027.106-apple-ceramic-frameless';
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
  // 2. DAWN SCORE AMBIENT MUSIC (60 BPM WEB AUDIO + AUTO-DUCKING) & CHIME
  // ==========================================================================
  var musicOn = false;
  var musicCtx = null;
  var musicMasterGain = null;
  var musicLoopTimer = null;
  var musicChordIdx = 0;
  var chimeCtx = null;

  var DAWN_CHORDS = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 392.00]  // G6
  ];

  function ensureMusicContext() {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!musicCtx) {
        musicCtx = new AC();
        musicMasterGain = musicCtx.createGain();
        musicMasterGain.gain.setValueAtTime(0.065, musicCtx.currentTime);
        musicMasterGain.connect(musicCtx.destination);
      }
      if (musicCtx.state === 'suspended') {
        musicCtx.resume().catch(function () {});
      }
      return musicCtx;
    } catch (_) {
      return null;
    }
  }

  function setMusicDucked(isDucked) {
    if (!musicCtx || !musicMasterGain) return;
    try {
      var now = musicCtx.currentTime;
      var targetGain = isDucked ? 0.022 : 0.065;
      musicMasterGain.gain.cancelScheduledValues(now);
      musicMasterGain.gain.setTargetAtTime(targetGain, now, 0.28);
    } catch (_) {}
  }

  function playDawnChordStep() {
    if (!musicOn) return;
    var ctx = ensureMusicContext();
    if (!ctx || !musicMasterGain) return;
    try {
      var chord = DAWN_CHORDS[musicChordIdx % DAWN_CHORDS.length];
      musicChordIdx += 1;
      var t0 = ctx.currentTime + 0.02;

      chord.forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var lpf = ctx.createBiquadFilter();
        var env = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t0);

        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(920, t0);

        var startAt = t0 + idx * 0.14;
        env.gain.setValueAtTime(0.0001, startAt);
        env.gain.linearRampToValueAtTime(idx === 0 ? 0.22 : 0.14, startAt + 0.85);
        env.gain.exponentialRampToValueAtTime(0.0001, startAt + 4.4);

        osc.connect(lpf);
        lpf.connect(env);
        env.connect(musicMasterGain);
        osc.start(startAt);
        osc.stop(startAt + 4.55);
      });
    } catch (_) {}
  }

  function startMusic() {
    if (musicOn) return;
    var ctx = ensureMusicContext();
    if (!ctx) return;
    musicOn = true;
    setMusicDucked(voicePlaying || voiceLoading);
    playDawnChordStep();
    clearInterval(musicLoopTimer);
    musicLoopTimer = setInterval(playDawnChordStep, 4000);
    syncHudUi();
  }

  function stopMusic() {
    musicOn = false;
    clearInterval(musicLoopTimer);
    musicLoopTimer = null;
    if (musicCtx && musicMasterGain) {
      try {
        var now = musicCtx.currentTime;
        musicMasterGain.gain.cancelScheduledValues(now);
        musicMasterGain.gain.setTargetAtTime(0.0001, now, 0.12);
      } catch (_) {}
    }
    syncHudUi();
  }

  function playSpatialChime(isEn) {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!chimeCtx) chimeCtx = new AC();
      if (chimeCtx.state === 'suspended') {
        chimeCtx.resume().catch(function () {});
      }
      var t0 = chimeCtx.currentTime + 0.01;
      var notes = isEn ? [523.25, 659.25, 783.99] : [466.16, 587.33, 698.46];
      notes.forEach(function (freq, idx) {
        var osc = chimeCtx.createOscillator();
        var g = chimeCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0 + idx * 0.055);
        g.gain.setValueAtTime(0.0001, t0 + idx * 0.055);
        g.gain.linearRampToValueAtTime(0.05, t0 + idx * 0.055 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + idx * 0.055 + 1.15);
        osc.connect(g);
        g.connect(chimeCtx.destination);
        osc.start(t0 + idx * 0.055);
        osc.stop(t0 + idx * 0.055 + 1.2);
      });
    } catch (_) {}
  }

  // ==========================================================================
  // 3. 24kHz STUDIO AI VOICE ENGINE (SYNC UNLOCK + STATIC AUDIO + WORKER TTS)
  // ==========================================================================
  var nativeVoiceEl = null;
  var nativeVoiceUnlocked = false;
  var blobUrlCache = {};
  var inflightBlobMap = {};
  var missingStaticMap = {};
  var MIN_VALID_WAV_BYTES = 2400;

  try {
    nativeVoiceEl = new Audio();
    nativeVoiceEl.playsInline = true;
    nativeVoiceEl.setAttribute('playsinline', '');
    nativeVoiceEl.preload = 'auto';
    nativeVoiceEl.volume = 0.98;
  } catch (_) {
    nativeVoiceEl = null;
  }

  function unlockNativeVoiceEl() {
    if (!nativeVoiceEl || nativeVoiceUnlocked) return;
    try {
      nativeVoiceEl.muted = true;
      nativeVoiceEl.src = SILENT_UNLOCK_WAV;
      var p = nativeVoiceEl.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          nativeVoiceUnlocked = true;
          try {
            nativeVoiceEl.pause();
            nativeVoiceEl.currentTime = 0;
          } catch (_) {}
          nativeVoiceEl.muted = false;
        }).catch(function () {
          try { nativeVoiceEl.muted = false; } catch (_) {}
        });
      } else {
        nativeVoiceUnlocked = true;
        nativeVoiceEl.muted = false;
      }
    } catch (_) {
      try { nativeVoiceEl.muted = false; } catch (__) {}
    }
  }

  function openAudioIdb() {
    return new Promise(function (resolve) {
      try {
        if (!isRealHost() || !global.indexedDB || !global.location || global.location.origin === 'null') {
          return resolve(null);
        }
        var req = global.indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function (ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE);
          }
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (_) {
        resolve(null);
      }
    });
  }

  function idbGetBlob(key) {
    return openAudioIdb().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var req = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(key);
          req.onsuccess = function () {
            var res = req.result;
            resolve(res instanceof Blob && res.size >= MIN_VALID_WAV_BYTES ? res : null);
          };
          req.onerror = function () { resolve(null); };
        } catch (_) {
          resolve(null);
        }
      });
    });
  }

  function idbPutBlob(key, blob) {
    if (!blob || blob.size < MIN_VALID_WAV_BYTES) return;
    openAudioIdb().then(function (db) {
      if (!db) return;
      try {
        db.transaction(IDB_STORE, 'readwrite').objectStore(IDB_STORE).put(blob, key);
      } catch (_) {}
    });
  }

  function decodeBase64ToBytes(b64) {
    try {
      var clean = String(b64 || '')
        .replace(/^data:audio\/[^;]+;base64,/i, '')
        .replace(/[\r\n\s]+/g, '')
        .replace(/-/g, '+')
        .replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      var bin = global.atob(clean);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    } catch (_) {
      return null;
    }
  }

  function wrapPcm16AsWavBlob(rawBytes, sampleRate) {
    var sr = sampleRate || 24000;
    var dataLen = rawBytes.byteLength - (rawBytes.byteLength % 2);
    var out = new ArrayBuffer(44 + dataLen);
    var v = new DataView(out);
    var ws = function (o, s) {
      for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i));
    };
    ws(0, 'RIFF');
    v.setUint32(4, 36 + dataLen, true);
    ws(8, 'WAVE');
    ws(12, 'fmt ');
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, sr, true);
    v.setUint32(28, sr * 2, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    ws(36, 'data');
    v.setUint32(40, dataLen, true);
    new Uint8Array(out, 44).set(rawBytes.subarray(0, dataLen));
    return new Blob([out], { type: 'audio/wav' });
  }

  function extractBase64Payload(data, depth) {
    if (!data || typeof data !== 'object' || (depth || 0) > 3) return { b64: '', sr: 24000 };
    var directKeys = ['audioBase64', 'audio', 'audioContent', 'base64'];
    for (var i = 0; i < directKeys.length; i++) {
      if (typeof data[directKeys[i]] === 'string' && data[directKeys[i]].length > 64) {
        return { b64: data[directKeys[i]], sr: 24000 };
      }
    }
    var inline = data.inlineData || null;
    if (
      !inline &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      Array.isArray(data.candidates[0].content.parts)
    ) {
      var found = data.candidates[0].content.parts.find(function (p) {
        return p && p.inlineData && typeof p.inlineData.data === 'string';
      });
      if (found) inline = found.inlineData;
    }
    if (inline && typeof inline.data === 'string' && inline.data.length > 64) {
      var m = String(inline.mimeType || '').match(/rate=(\d+)/i);
      return { b64: inline.data, sr: m && m[1] ? parseInt(m[1], 10) || 24000 : 24000 };
    }
    var nested = ['data', 'result', 'payload', 'response'];
    for (var j = 0; j < nested.length; j++) {
      if (data[nested[j]] && typeof data[nested[j]] === 'object') {
        var sub = extractBase64Payload(data[nested[j]], (depth || 0) + 1);
        if (sub.b64) return sub;
      }
    }
    return { b64: '', sr: 24000 };
  }

  function fetchStaticAudioBlob(filename) {
    if (!filename || missingStaticMap[filename] || !isRealHost()) return Promise.resolve(null);
    var url = AUDIO_BASE_DIR + encodeURIComponent(filename) + '?v=' + AUDIO_VER;
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 5000) : null;
    return fetch(url, { cache: 'force-cache', signal: ctrl ? ctrl.signal : undefined })
      .then(function (res) {
        if (tm) clearTimeout(tm);
        if (!res.ok) {
          missingStaticMap[filename] = true;
          return null;
        }
        var ct = String(res.headers.get('content-type') || '').toLowerCase();
        if (ct.indexOf('text/html') !== -1 || ct.indexOf('application/json') !== -1) {
          missingStaticMap[filename] = true;
          return null;
        }
        return res.blob();
      })
      .then(function (blob) {
        return blob && blob.size >= MIN_VALID_WAV_BYTES ? blob : null;
      })
      .catch(function () {
        if (tm) clearTimeout(tm);
        return null;
      });
  }

  function fetchGatewayTtsBlob(seg) {
    var cacheKey = AUDIO_VER + '_' + seg.id;
    return idbGetBlob(cacheKey).then(function (cached) {
      if (cached) return cached;
      var gwPrimary =
        (global.RJCLOUD_CONFIG && (global.RJCLOUD_CONFIG.gatewayUrl || global.RJCLOUD_CONFIG.appsScriptUrl)) ||
        DEFAULT_GATEWAY_URL;
      var endpoints = [gwPrimary, DEFAULT_GATEWAY_URL, LEGACY_GAS_URL].filter(function (u, idx, arr) {
        return Boolean(u) && arr.indexOf(u) === idx;
      });

      var tryNext = function (idx) {
        if (idx >= endpoints.length) return Promise.resolve(null);
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 16000) : null;
        return fetch(endpoints[idx], {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGeminiTTS',
            text: seg.text,
            style: '',
            voiceName: 'Sulafat'
          }),
          signal: ctrl ? ctrl.signal : undefined
        })
          .then(function (res) {
            if (tm) clearTimeout(tm);
            return res.ok ? res.text() : '';
          })
          .then(function (txt) {
            if (!txt) return tryNext(idx + 1);
            var parsed = {};
            try { parsed = JSON.parse(txt); } catch (_) {}
            var payload = extractBase64Payload(parsed, 0);
            if (!payload.b64) return tryNext(idx + 1);
            var raw = decodeBase64ToBytes(payload.b64);
            if (!raw || raw.byteLength < 128) return tryNext(idx + 1);
            var isRiff = raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46;
            var blob = isRiff ? new Blob([raw], { type: 'audio/wav' }) : wrapPcm16AsWavBlob(raw, payload.sr);
            if (blob && blob.size >= MIN_VALID_WAV_BYTES) {
              idbPutBlob(cacheKey, blob);
              return blob;
            }
            return tryNext(idx + 1);
          })
          .catch(function () {
            if (tm) clearTimeout(tm);
            return tryNext(idx + 1);
          });
      };

      return tryNext(0);
    });
  }

  function resolveSegmentBlobUrl(seg) {
    if (!seg) return Promise.resolve('');
    if (blobUrlCache[seg.id]) return Promise.resolve(blobUrlCache[seg.id]);
    if (inflightBlobMap[seg.id]) return inflightBlobMap[seg.id];

    var job = fetchStaticAudioBlob(seg.file)
      .then(function (blob) {
        return blob || fetchGatewayTtsBlob(seg);
      })
      .then(function (blob) {
        if (!blob) return '';
        var url = URL.createObjectURL(blob);
        blobUrlCache[seg.id] = url;
        return url;
      })
      .catch(function () {
        return '';
      })
      .finally(function () {
        delete inflightBlobMap[seg.id];
      });

    inflightBlobMap[seg.id] = job;
    return job;
  }

  function playSingleVoiceUrl(url, token) {
    return new Promise(function (resolve) {
      if (!nativeVoiceEl || !url || voiceSessionToken !== token) return resolve(false);
      var settled = false;
      var guard = null;
      var done = function (ok) {
        if (settled) return;
        settled = true;
        clearTimeout(guard);
        try {
          nativeVoiceEl.onended = null;
          nativeVoiceEl.onerror = null;
        } catch (_) {}
        resolve(ok);
      };
      guard = setTimeout(function () { done(false); }, 65000);
      try {
        nativeVoiceEl.muted = false;
        nativeVoiceEl.volume = 0.98;
        nativeVoiceEl.onended = function () { done(voiceSessionToken === token); };
        nativeVoiceEl.onerror = function () { done(false); };
        nativeVoiceEl.src = url;
        nativeVoiceEl.load();
        var p = nativeVoiceEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () { done(false); });
        }
      } catch (_) {
        done(false);
      }
    });
  }

  function stopVoice() {
    voiceSessionToken += 1;
    voicePlaying = false;
    voiceLoading = false;
    clearTimeout(activeGapTimer);
    activeGapTimer = null;
    if (nativeVoiceEl) {
      try {
        nativeVoiceEl.onended = null;
        nativeVoiceEl.onerror = null;
        nativeVoiceEl.pause();
        nativeVoiceEl.currentTime = 0;
      } catch (_) {}
    }
    setMusicDucked(false);
    syncHudUi();
  }

  function startKeynoteNarration(langOverride) {
    var lang = langOverride === 'en' ? 'en' : langOverride === 'th' ? 'th' : currentLang;
    var segments = KEYNOTE_SEGMENTS_BY_LANG[lang] || KEYNOTE_SEGMENTS_BY_LANG.th;
    if (!segments || !segments.length) return;

    stopVoice();
    unlockNativeVoiceEl();

    var myToken = ++voiceSessionToken;
    voiceLoading = true;
    voicePlaying = false;
    setMusicDucked(true);
    syncHudUi();

    var runStep = function (idx) {
      if (voiceSessionToken !== myToken) return;
      if (idx >= segments.length) {
        voicePlaying = false;
        voiceLoading = false;
        setMusicDucked(false);
        syncHudUi();
        return;
      }
      var seg = segments[idx];
      if (idx + 1 < segments.length) {
        resolveSegmentBlobUrl(segments[idx + 1]).catch(function () {});
      }

      resolveSegmentBlobUrl(seg)
        .then(function (url) {
          if (voiceSessionToken !== myToken) return false;
          if (!url) return false;
          voiceLoading = false;
          voicePlaying = true;
          syncHudUi();
          return playSingleVoiceUrl(url, myToken);
        })
        .then(function (ok) {
          if (voiceSessionToken !== myToken) return;
          if (!ok) {
            voicePlaying = false;
            voiceLoading = false;
            setMusicDucked(false);
            syncHudUi();
            return;
          }
          var gap = Number(seg.gapAfterMs || 0);
          if (idx < segments.length - 1 && gap > 0) {
            activeGapTimer = setTimeout(function () { runStep(idx + 1); }, gap);
          } else {
            runStep(idx + 1);
          }
        })
        .catch(function () {
          if (voiceSessionToken === myToken) {
            voicePlaying = false;
            voiceLoading = false;
            setMusicDucked(false);
            syncHudUi();
          }
        });
    };

    runStep(0);
  }

  function stopAll() {
    stopVoice();
    stopMusic();
  }

  // ==========================================================================
  // 4. STYLES (APPLE CERAMIC FRAMELESS WELCOME + ADAPTIVE DOCK + MENTOR GUARD)
  // ==========================================================================
  function injectStylesOnce() {
    if (!document.getElementById('rj-keynote-cormorant-font')) {
      try {
        var fontLink = document.createElement('link');
        fontLink.id = 'rj-keynote-cormorant-font';
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&display=swap';
        document.head.appendChild(fontLink);
      } catch (_) {}
    }

    if (document.getElementById('rj-keynote-v106-style')) return;
    [
      'rj-keynote-v48-style',
      'rj-keynote-v49-style',
      'rj-keynote-v51-style',
      'rj-keynote-v53-style',
      'rj-keynote-v99-style',
      'rj-keynote-v102-style',
      'rj-keynote-v103-style',
      'rj-keynote-v104-style',
      'rj-keynote-v105-style'
    ].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });
    var st = document.createElement('style');
    st.id = 'rj-keynote-v106-style';
