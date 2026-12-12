/* ============================================================================
 * organ cloud 2.0 — e-Learning Welcome Auto-Speak Gate & 24kHz Keynote Engine
 * File: keynote-launch.js (Complete Production Module for learn.coerj.com)
 * Version: 2027.109-centered-welcome-and-dock
 * Public Export: window.RJCLOUD_KEYNOTE
 * Highlights:
 *   1. Fixes .rjkn-skip-btn fixed bottom-right glass pill so Welcome is 100% centered.
 *   2. Restores Voice Play/Stop toggle listener on #rjknDockVoice.
 *   3. Compact bottom-right non-blocking audio dock (auto-collapsed on mobile).
 *   4. Apple Ceramic Frameless Welcome Gate with Synchronous 24kHz Auto-Speak.
 * ============================================================================ */

(function (global) {
  'use strict';

  var VERSION = '2027.111-top-collapsible-dock';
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
  var RAJAVITHI_LOGO_URL =
    'https://res.cloudinary.com/djwclucoz/image/upload/v1796870258/loko-rachw-th-s-chmph_krpflo.png';
  var FALLBACK_LOGO_SVG =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#fce7f3"/><path d="M32 14c4 7 10 9 14 15-4 6-10 10-14 19-4-9-10-13-14-19 4-6 10-8 14-15z" fill="#ec4899"/><circle cx="32" cy="30" r="5" fill="#fff1f2"/></svg>'
    );

  var KEYNOTE_SEGMENTS_BY_LANG = {
    th: [
      {
        id: 'kn_1',
        lang: 'th',
        file: 'keynote-1.wav',
        gapAfterMs: 280,
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน เข้าสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี เพื่อยกระดับทักษะการรับบริจาคและปลูกถ่ายอวัยวะ สู่มาตรฐานปีสองพันยี่สิบเจ็ดค่ะ'
      },
      {
        id: 'kn_2',
        lang: 'th',
        file: 'keynote-2.wav',
        gapAfterMs: 260,
        text: 'ภายในแพลตฟอร์ม ประกอบด้วยเส้นทางการเรียนรู้ครบ 5 ขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน บทเรียนออนไลน์พร้อมผู้ช่วยวิชาการเอไอ ระบบเทียบโอนชั่วโมงอบรมออนไซต์อัตโนมัติ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสำหรับตรวจสอบรับรองค่ะ'
      },
      {
        id: 'kn_3',
        lang: 'th',
        file: 'keynote-3.wav',
        gapAfterMs: 0,
        text: 'พร้อมสัมผัสห้องฝึกสื่อสาร เอไอ สกิล แล็บ 10 สเต็ป กรณีศึกษาคุณฌิชา ภายในห้องรับรองญาติสามมิติ อาคารอุบัติเหตุฉุกเฉิน โรงพยาบาลราชวิถี ด้วยหลักสไปค์และดีคัปปลิ้ง ที่ปกป้องข้อมูลตามมาตรฐานพีดีพีเอร้อยเปอร์เซ็นต์ เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        id: 'kn_4',
        lang: 'en',
        file: 'keynote-4-en.wav',
        gapAfterMs: 280,
        text: 'Welcome, healthcare professionals, to Organ Cloud 2.0, the e-Learning platform by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, elevating clinical excellence in organ donation and transplantation toward the 2027 standard.'
      },
      {
        id: 'kn_5',
        lang: 'en',
        file: 'keynote-5-en.wav',
        gapAfterMs: 260,
        text: 'Explore our structured clinical learning journey featuring pre-test diagnostics, AI-assisted clinical briefings, post-test assessment, and QR-verified bilingual digital certificates designed for multidisciplinary healthcare professionals worldwide.'
      },
      {
        id: 'kn_6',
        lang: 'en',
        file: 'keynote-6-en.wav',
        gapAfterMs: 0,
        text: 'Experience our interactive ten-step 3D AI Skill Lab featuring the Nicha case inside a simulated family consultation room, built on SPIKES and Decoupling principles with full privacy protection. Because one donor can save up to eight lives, welcome aboard and enjoy your learning journey. Thank you.'
      }
    ]
  };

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

  function shouldSkipWelcomeOnReturn() {
    try {
      var p = new URLSearchParams(global.location.search);
      var ret = String(p.get('return') || '').toLowerCase();
      if (ret === 'posttest' || ret === 'dashboard' || ret === 'certificate') return true;
      if (p.get('skipWelcome') === '1') return true;
    } catch (_) {}
    return false;
  }

  var currentLang = detectInitialLang();
  var welcomeOpen = false;
  var voicePlaying = false;
  var voiceLoading = false;
  var voiceSessionToken = 0;
  var activeGapTimer = null;

  var welcomeOverlayEl = null;
  var dockEl = null;
  var btnSummaryEl = null;
  var btnVoiceEl = null;
  var btnMusicEl = null;
  var btnDockCollapseEl = null;
  var dockLangSwitchEl = null;
  var dockCollapsed = true;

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
        musicMasterGain.gain.setValueAtTime(0.058, musicCtx.currentTime);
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
      var targetGain = isDucked ? 0.018 : 0.058;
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
        lpf.frequency.setValueAtTime(880, t0);

        var startAt = t0 + idx * 0.14;
        env.gain.setValueAtTime(0.0001, startAt);
        env.gain.linearRampToValueAtTime(idx === 0 ? 0.20 : 0.13, startAt + 0.85);
        env.gain.exponentialRampToValueAtTime(0.0001, startAt + 4.35);

        osc.connect(lpf);
        lpf.connect(env);
        env.connect(musicMasterGain);
        osc.start(startAt);
        osc.stop(startAt + 4.5);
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
      if (chimeCtx.state === 'suspended') chimeCtx.resume().catch(function () {});
      var t0 = chimeCtx.currentTime + 0.01;
      var notes = isEn ? [523.25, 659.25, 783.99] : [466.16, 587.33, 698.46];
      notes.forEach(function (freq, idx) {
        var osc = chimeCtx.createOscillator();
        var g = chimeCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0 + idx * 0.055);
        g.gain.setValueAtTime(0.0001, t0 + idx * 0.055);
        g.gain.linearRampToValueAtTime(0.048, t0 + idx * 0.055 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + idx * 0.055 + 1.15);
        osc.connect(g);
        g.connect(chimeCtx.destination);
        osc.start(t0 + idx * 0.055);
        osc.stop(t0 + idx * 0.055 + 1.2);
      });
    } catch (_) {}
  }

  // ==========================================================================
  // 3. 24kHz STUDIO AI VOICE ENGINE (SYNCHRONOUS GESTURE UNLOCK + PRELOAD)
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

  function unlockNativeVoiceSynchronously() {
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
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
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
      try { db.transaction(IDB_STORE, 'readwrite').objectStore(IDB_STORE).put(blob, key); } catch (_) {}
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
      .then(function (blob) { return blob || fetchGatewayTtsBlob(seg); })
      .then(function (blob) {
        if (!blob) return '';
        var url = URL.createObjectURL(blob);
        blobUrlCache[seg.id] = url;
        return url;
      })
      .catch(function () { return ''; })
      .finally(function () { delete inflightBlobMap[seg.id]; });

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
    var lang = langOverride === 'en' ? 'en' : (langOverride === 'th' ? 'th' : currentLang);
    var segments = KEYNOTE_SEGMENTS_BY_LANG[lang] || KEYNOTE_SEGMENTS_BY_LANG.th;
    if (!segments || !segments.length) return;

    stopVoice();
    var myToken = ++voiceSessionToken;
    setMusicDucked(true);

    if (segments.length > 1) {
      resolveSegmentBlobUrl(segments[1]).catch(function () {});
    }

    var runStep = function (idx, immediateUrl) {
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

      var onStepDone = function (ok) {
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
          activeGapTimer = setTimeout(function () { runStep(idx + 1, ''); }, gap);
        } else {
          runStep(idx + 1, '');
        }
      };

      if (immediateUrl) {
        voiceLoading = false;
        voicePlaying = true;
        nativeVoiceUnlocked = true;
        syncHudUi();
        playSingleVoiceUrl(immediateUrl, myToken).then(onStepDone).catch(function () { onStepDone(false); });
        return;
      }

      voiceLoading = true;
      voicePlaying = false;
      syncHudUi();

      resolveSegmentBlobUrl(seg)
        .then(function (url) {
          if (voiceSessionToken !== myToken) return false;
          if (!url) return false;
          voiceLoading = false;
          voicePlaying = true;
          syncHudUi();
          return playSingleVoiceUrl(url, myToken);
        })
        .then(onStepDone)
        .catch(function () { onStepDone(false); });
    };

    var firstCachedUrl = blobUrlCache[segments[0].id] || '';
    if (firstCachedUrl) {
      runStep(0, firstCachedUrl);
    } else {
      unlockNativeVoiceSynchronously();
      runStep(0, '');
    }
  }

  function stopAll() {
    stopVoice();
    stopMusic();
  }

  // ==========================================================================
  // 4. LANGUAGE SYNC & HUD STATE UPDATER
  // ==========================================================================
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

    syncWelcomeOverlayCopy();
    syncHudUi();

    try {
      global.dispatchEvent(new CustomEvent('rjcloud:lang-change', { detail: { lang: lang } }));
    } catch (_) {}

    if (changed && o.syncVoice !== false && (voicePlaying || voiceLoading)) {
      startKeynoteNarration(lang);
    }
  }

  function syncHudUi() {
    var isEn = currentLang === 'en';
    var isAudioActive = voicePlaying || voiceLoading || musicOn;

    if (btnSummaryEl) {
      btnSummaryEl.classList.toggle('is-active', isAudioActive);
      btnSummaryEl.setAttribute('aria-expanded', dockCollapsed ? 'false' : 'true');
      var sumLbl = btnSummaryEl.querySelector('[data-kn-sum-label]');
      if (sumLbl) {
        if (voiceLoading) sumLbl.textContent = isEn ? 'Loading...' : 'เตรียมเสียง...';
        else if (voicePlaying) sumLbl.textContent = isEn ? 'AI Playing' : 'กำลังพูด';
        else if (musicOn) sumLbl.textContent = isEn ? 'Music On' : 'เพลงเปิดอยู่';
        else sumLbl.textContent = isEn ? 'Audio' : 'เสียง & ภาษา';
      }
      var sumLang = btnSummaryEl.querySelector('[data-kn-sum-lang]');
      if (sumLang) sumLang.textContent = currentLang.toUpperCase();
    }

    if (btnVoiceEl) {
      btnVoiceEl.classList.toggle('is-active', voicePlaying || voiceLoading);
      btnVoiceEl.setAttribute('aria-pressed', voicePlaying || voiceLoading ? 'true' : 'false');
      var vLabel = btnVoiceEl.querySelector('[data-kn-vlabel]');
      if (vLabel) {
        if (voiceLoading) vLabel.textContent = isEn ? 'Loading...' : 'เตรียมเสียง...';
        else if (voicePlaying) vLabel.textContent = isEn ? 'Stop AI' : 'หยุด AI';
        else vLabel.textContent = isEn ? 'AI Voice' : 'เสียง AI';
      }
    }
    if (btnMusicEl) {
      btnMusicEl.classList.toggle('is-active', musicOn);
      btnMusicEl.setAttribute('aria-pressed', musicOn ? 'true' : 'false');
      var mLabel = btnMusicEl.querySelector('[data-kn-mlabel]');
      if (mLabel) mLabel.textContent = isEn ? (musicOn ? 'Music On' : 'Music') : (musicOn ? 'เพลงเปิด' : 'เพลง');
    }
    if (dockEl) {
      dockEl.classList.toggle('is-visible', !welcomeOpen);
      dockEl.classList.toggle('is-collapsed', dockCollapsed);
    }
    if (btnDockCollapseEl) {
      btnDockCollapseEl.setAttribute('title', isEn ? 'Collapse menu' : 'พับเก็บแถบด้านบน');
    }
  }

  function syncWelcomeOverlayCopy() {
    if (!welcomeOverlayEl) return;
    var isEn = currentLang === 'en';
    var ctaMain = welcomeOverlayEl.querySelector('[data-kn-enter-main]');
    var ctaSub = welcomeOverlayEl.querySelector('[data-kn-enter-sub]');
    var skipEl = welcomeOverlayEl.querySelector('[data-kn-skip-label]');
    var hintEl = welcomeOverlayEl.querySelector('[data-kn-hint-label]');
    var badgeEl = welcomeOverlayEl.querySelector('[data-kn-mission-label]');
    if (ctaMain) ctaMain.textContent = isEn ? 'Sign In' : 'เข้าสู่ระบบ';
    if (ctaSub) ctaSub.textContent = isEn ? 'AUTO-START 24KHZ AI WELCOME' : 'เปิดเสียง AI แนะนำอัตโนมัติ 24kHz';
    if (skipEl) skipEl.textContent = isEn ? 'Skip (Mute)' : 'ข้าม (ปิดเสียง)';
    if (hintEl) hintEl.textContent = isEn
      ? 'Tap Sign In to unlock automatic 24kHz AI Keynote narration'
      : 'แตะ “เข้าสู่ระบบ” เพื่อเปิดม่านเข้าเรียนพร้อมเสียง AI แนะนำอัตโนมัติ (24kHz)';
    if (badgeEl) badgeEl.textContent = isEn
      ? 'e-Learning • 1 Donor Saves Up to 8 Lives'
      : 'e-Learning • 1 ผู้ให้ = ต่อชีวิตใหม่ได้ถึง 8 ชีวิต';
  }

  // ==========================================================================
  // 5. STYLES — APPLE CERAMIC FRAMELESS WELCOME + FLOATING MINI KEYNOTE DOCK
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

    if (document.getElementById('rj-keynote-v111-style')) return;
    [
      'rj-keynote-v48-style', 'rj-keynote-v49-style', 'rj-keynote-v51-style',
      'rj-keynote-v53-style', 'rj-keynote-v99-style', 'rj-keynote-v102-style',
      'rj-keynote-v103-style', 'rj-keynote-v104-style', 'rj-keynote-v105-style',
      'rj-keynote-v106-style', 'rj-keynote-v107-style', 'rj-keynote-v108-style',
      'rj-keynote-v109-style', 'rj-keynote-v110-style'
    ].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });

    var st = document.createElement('style');
    st.id = 'rj-keynote-v111-style';
    st.textContent = [
      /* Apple Ceramic Frameless Fullscreen Welcome Gate — 100% Mobile-First Flex Column */
      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;width:100%;height:100dvh;min-height:100svh;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(20px + env(safe-area-inset-top,0px)) 16px calc(24px + env(safe-area-inset-bottom,0px));overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;isolation:isolate;background:radial-gradient(ellipse 66% 52% at 50% 42%,rgba(255,255,255,0.96) 0%,transparent 62%),radial-gradient(ellipse 58% 48% at 14% 16%,rgba(45,212,191,0.20) 0%,transparent 56%),radial-gradient(ellipse 56% 48% at 86% 82%,rgba(251,191,36,0.18) 0%,transparent 56%),radial-gradient(ellipse 46% 42% at 78% 16%,rgba(251,113,133,0.12) 0%,transparent 58%),linear-gradient(160deg,#f7f9fc 0%,#e9eff5 54%,#eef2f7 100%);color:#1d1d1f;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;transition:opacity 0.52s cubic-bezier(0.22,1,0.36,1),transform 0.56s cubic-bezier(0.22,1,0.36,1);}',
      'html[data-theme="dark"] #rjKeynoteWelcomeOverlay{background:radial-gradient(ellipse 64% 52% at 50% 42%,rgba(20,32,54,0.88) 0%,transparent 64%),radial-gradient(ellipse 58% 48% at 14% 16%,rgba(45,212,191,0.18) 0%,transparent 56%),radial-gradient(ellipse 56% 48% at 86% 82%,rgba(251,191,36,0.14) 0%,transparent 56%),linear-gradient(160deg,#070b14 0%,#0d1526 54%,#060912 100%);color:#f8fafc;}',
      '#rjKeynoteWelcomeOverlay.is-closing{opacity:0;transform:scale(1.04);pointer-events:none;}',
      '#rjKeynoteWelcomeOverlay.is-hidden{display:none!important;}',

      /* 3D Aurora Orbs */
      '.rjkn-orb{position:fixed;border-radius:9999px;filter:blur(64px);pointer-events:none;z-index:0;animation:rjknOrbFloat 14s ease-in-out infinite alternate;}',
      '.rjkn-orb-a{top:-12%;left:-8%;width:46vw;height:46vw;max-width:520px;max-height:520px;background:radial-gradient(circle,rgba(45,212,191,0.24) 0%,transparent 70%);}',
      '.rjkn-orb-b{bottom:-14%;right:-8%;width:44vw;height:44vw;max-width:500px;max-height:500px;background:radial-gradient(circle,rgba(251,191,36,0.20) 0%,transparent 70%);animation-delay:-5s;animation-direction:alternate-reverse;}',
      '.rjkn-orb-c{top:34%;left:60%;width:34vw;height:34vw;max-width:400px;max-height:400px;background:radial-gradient(circle,rgba(56,189,248,0.16) 0%,transparent 70%);animation-delay:-9s;}',
      '@keyframes rjknOrbFloat{0%{transform:translate3d(0,0,0) scale(1);}100%{transform:translate3d(26px,-22px,0) scale(1.08);}}',

      /* Frameless Center Vessel (100% Symmetrical on All Mobile & Desktop Screens) */
      '.rjkn-vessel{position:relative;z-index:2;width:100%;max-width:460px;margin:auto;padding:8px 4px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px;}',
      '.rjkn-org-pill{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:6px 14px;border-radius:9999px;max-width:100%;font-family:"SF Mono","JetBrains Mono",monospace;font-size:clamp(8.5px,2.4vw,10px);letter-spacing:0.10em;text-transform:uppercase;white-space:nowrap;background:#e9eff5;border:1px solid #ffffff;color:#0f766e;box-shadow:inset 3px 3px 7px #cdd5e0,inset -3px -3px 7px #ffffff;}',
      'html[data-theme="dark"] .rjkn-org-pill{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.16);box-shadow:none;color:#5eead4;}',
      '.rjkn-dot{width:7px;height:7px;border-radius:9999px;background:#34d399;box-shadow:0 0 8px #34d399;flex-shrink:0;}',

      /* Centered Thumb-Friendly Skip Button (Never Shifts Layout Horizontally!) */
      '.rjkn-skip-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:40px;padding:8px 18px;margin-top:2px;border-radius:9999px;font-size:12px;font-weight:500;white-space:nowrap;cursor:pointer;touch-action:manipulation;background:rgba(255,255,255,0.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(15,23,42,0.10);color:#475569;box-shadow:0 6px 16px -8px rgba(15,23,42,0.12);transition:transform 0.18s ease,background 0.2s ease,color 0.2s ease;}',
      '.rjkn-skip-btn:hover{background:#ffffff;color:#0f172a;transform:translateY(-1px);}',
      '.rjkn-skip-btn:active{transform:scale(0.96);}',
      'html[data-theme="dark"] .rjkn-skip-btn{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.18);color:rgba(241,245,249,0.88);}',

      /* Rotating Emblem Crest */
      '.rjkn-crest{position:relative;width:78px;height:78px;display:flex;align-items:center;justify-content:center;margin:2px 0;}',
      '.rjkn-crest-outer{position:absolute;inset:-9px;border-radius:9999px;border:1px solid rgba(15,118,110,0.22);animation:rjknPulse 3.6s ease-in-out infinite;}',
      'html[data-theme="dark"] .rjkn-crest-outer{border-color:rgba(253,230,138,0.32);}',
      '.rjkn-crest-spin{position:absolute;inset:-4px;border-radius:9999px;background:conic-gradient(from 0deg,transparent 0%,rgba(94,234,212,0.78) 25%,rgba(253,230,138,0.84) 50%,rgba(251,113,133,0.58) 75%,transparent 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 1.5px),#000 calc(100% - 1px));mask:radial-gradient(farthest-side,transparent calc(100% - 1.5px),#000 calc(100% - 1px));animation:rjknSpin 9s linear infinite;}',
      '.rjkn-crest-disc{position:relative;z-index:2;width:68px;height:68px;border-radius:9999px;padding:8px;background:linear-gradient(145deg,#ffffff 0%,#f1f5f9 100%);box-shadow:7px 7px 16px #cbd4df,-7px -7px 16px #ffffff;display:flex;align-items:center;justify-content:center;}',
      'html[data-theme="dark"] .rjkn-crest-disc{box-shadow:0 14px 30px -8px rgba(0,0,0,0.65),inset 0 1px 0 #ffffff;}',
      '.rjkn-crest-disc img{width:100%;height:100%;object-fit:contain;display:block;}',
      '@keyframes rjknPulse{0%,100%{transform:scale(0.96);opacity:0.44;}50%{transform:scale(1.06);opacity:0.90;}}',
      '@keyframes rjknSpin{to{transform:rotate(360deg);}}',

      /* Cormorant Garamond Emerald-to-Gold Welcome + Flowing AI SKILL LAB */
      '.rjkn-welcome-word{font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(56px,14vw,98px);line-height:0.88;font-weight:500;letter-spacing:-0.02em;margin:0;background:linear-gradient(110deg,#0f172a 0%,#0f766e 48%,#a16207 95%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 10px 24px rgba(15,118,110,0.14));}',
      'html[data-theme="dark"] .rjkn-welcome-word{background:linear-gradient(102deg,#ffffff 0%,#fffbeb 32%,#fde68a 58%,#5eead4 84%,#ffffff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}',
      '.rjkn-lab-sub{font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Inter",sans-serif;font-size:clamp(17px,4.5vw,28px);font-weight:400;letter-spacing:0.22em;padding-left:0.22em;text-transform:uppercase;margin:6px 0 0;background:linear-gradient(90deg,#0f766e 0%,#0284c7 20%,#7c3aed 40%,#e11d48 60%,#d97706 80%,#0f766e 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rjknFlow 7.5s linear infinite;}',
      'html[data-theme="dark"] .rjkn-lab-sub{background:linear-gradient(90deg,#2dd4bf 0%,#38bdf8 20%,#a78bfa 40%,#fb7185 60%,#fbbf24 80%,#2dd4bf 100%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;}',
      '.rjkn-line{width:min(76vw,320px);height:3px;border-radius:9999px;margin:8px auto 0;background:linear-gradient(90deg,#14b8a6 0%,#38bdf8 25%,#a78bfa 50%,#fb7185 75%,#fbbf24 100%);background-size:300% 100%;animation:rjknFlow 7.5s linear infinite;opacity:0.82;}',
      '@keyframes rjknFlow{0%{background-position:0% 50%;}100%{background-position:300% 50%;}}',

      '.rjkn-mission-pill{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 16px;border-radius:9999px;max-width:100%;font-size:clamp(11px,3.1vw,12.5px);font-weight:500;line-height:1.35;background:rgba(255,255,255,0.82);border:1px solid rgba(15,118,110,0.22);color:#0f766e;box-shadow:0 8px 20px -10px rgba(15,23,42,0.12);}',
      'html[data-theme="dark"] .rjkn-mission-pill{background:rgba(45,212,191,0.14);border-color:rgba(94,234,212,0.30);color:#ccfbf1;}',

      /* Single Warm Ivory Ceramic "เข้าสู่ระบบ" CTA Button */
      '.rjkn-enter-wrap{padding:6px;border-radius:9999px;background:#e5ebf2;border:1px solid rgba(255,255,255,0.96);box-shadow:inset 6px 6px 12px #c6cfd9,inset -6px -6px 12px #ffffff;width:min(88vw,320px);}',
      'html[data-theme="dark"] .rjkn-enter-wrap{background:#0d1422;border-color:rgba(255,255,255,0.14);box-shadow:inset 6px 6px 14px #04070e,inset -5px -5px 12px #182338;}',
      '.rjkn-enter-btn{position:relative;overflow:hidden;width:100%;min-height:58px;padding:10px 22px;border-radius:9999px;border:1px solid rgba(255,255,255,0.98);background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);color:#1c1917;box-shadow:0 10px 22px -6px rgba(133,77,14,0.28),0 4px 10px -2px rgba(15,23,42,0.08),inset 0 1.5px 0 #ffffff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;cursor:pointer;touch-action:manipulation;transition:transform 0.18s ease,filter 0.18s ease,box-shadow 0.18s ease;}',
      '.rjkn-enter-btn:hover{transform:translateY(-1.5px);filter:brightness(1.02);box-shadow:0 14px 26px -6px rgba(133,77,14,0.34),inset 0 1.5px 0 #ffffff;}',
      '.rjkn-enter-btn:active{transform:scale(0.97);}',
      '.rjkn-enter-btn::before{content:"";position:absolute;inset:0;width:44%;background:linear-gradient(105deg,transparent 0%,rgba(255,255,255,0.55) 50%,transparent 100%);transform:translateX(-140%);animation:rjknSweep 4.8s ease-in-out infinite;pointer-events:none;}',
      '@keyframes rjknSweep{0%,30%{transform:translateX(-140%);}68%,100%{transform:translateX(340%);}}',
      '.rjkn-enter-main{font-size:17px;font-weight:600;letter-spacing:-0.01em;color:#1c1917;}',
      '.rjkn-enter-sub{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9px;letter-spacing:0.12em;text-transform:uppercase;color:#854d0e;}',

      '.rjkn-hint{display:inline-flex;align-items:center;justify-content:center;gap:7px;max-width:300px;line-height:1.45;font-size:11px;color:#64748b;text-align:center;}',
      'html[data-theme="dark"] .rjkn-hint{color:rgba(203,213,225,0.82);}',
      '.rjkn-eq{display:inline-flex;align-items:flex-end;gap:2px;height:11px;flex-shrink:0;}',
      '.rjkn-eq span{width:2.2px;border-radius:999px;background:#0f766e;animation:rjknEq 1.05s ease-in-out infinite;}',
      'html[data-theme="dark"] .rjkn-eq span{background:#5eead4;}',
      '.rjkn-eq span:nth-child(1){height:5px;animation-delay:0s;}',
      '.rjkn-eq span:nth-child(2){height:11px;animation-delay:0.2s;}',
      '.rjkn-eq span:nth-child(3){height:7px;animation-delay:0.4s;}',
      '@keyframes rjknEq{0%,100%{transform:scaleY(0.42);opacity:0.65;}50%{transform:scaleY(1);opacity:1;}}',

      /* Top-Center Collapsible Audio & Language Pill (Dynamic Island Style • Zero Bottom Clutter) */
      '#rjKeynoteDock{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;z-index:2147482000;display:inline-flex;align-items:center;justify-content:center;max-width:95vw;padding:4px 6px;border-radius:9999px;background:rgba(255,255,255,0.88);backdrop-filter:blur(22px) saturate(185%);-webkit-backdrop-filter:blur(22px) saturate(185%);border:1px solid rgba(255,255,255,0.96);box-shadow:0 10px 26px -10px rgba(15,23,42,0.18),inset 0 1px 0 #ffffff;opacity:0;transform:translate3d(-50%,-14px,0);pointer-events:none;transition:opacity 0.28s ease,transform 0.32s cubic-bezier(0.22,1,0.36,1),padding 0.24s ease;}',
      'html[data-theme="dark"] #rjKeynoteDock{background:rgba(14,20,34,0.90);border-color:rgba(255,255,255,0.16);box-shadow:0 14px 34px -10px rgba(0,0,0,0.72);}',
      '#rjKeynoteDock.is-visible{opacity:1;transform:translate3d(-50%,0,0);pointer-events:auto;}',
      '#rjKeynoteDock.is-collapsed .rjkn-dock-panel{display:none!important;}',
      '#rjKeynoteDock:not(.is-collapsed) .rjkn-dock-summary{display:none!important;}',
      '.rjkn-dock-summary{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:9999px;border:none;background:transparent;color:#334155;font-size:11px;font-weight:500;cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:color 0.18s ease;}',
      'html[data-theme="dark"] .rjkn-dock-summary{color:#e2e8f0;}',
      '.rjkn-dock-summary.is-active{color:#0f766e;}',
      'html[data-theme="dark"] .rjkn-dock-summary.is-active{color:#5eead4;}',
      '.rjkn-sum-dot{width:6px;height:6px;border-radius:9999px;background:#94a3b8;flex-shrink:0;transition:background 0.2s ease,box-shadow 0.2s ease;}',
      '.rjkn-dock-summary.is-active .rjkn-sum-dot{background:#10b981;box-shadow:0 0 8px #34d399;animation:rjknPulse 1.6s ease-in-out infinite;}',
      '.rjkn-sum-lang{font-family:"SF Mono","JetBrains Mono",monospace;font-size:9.5px;padding:1.5px 6px;border-radius:9999px;background:rgba(15,118,110,0.12);color:#0f766e;}',
      'html[data-theme="dark"] .rjkn-sum-lang{background:rgba(94,234,212,0.16);color:#5eead4;}',
      '.rjkn-dock-panel{display:inline-flex;align-items:center;gap:4px;flex-wrap:nowrap;}',
      '.rjkn-dock-btn{display:inline-flex;align-items:center;gap:4px;padding:5px 9px;border-radius:9999px;border:none;background:transparent;color:#334155;font-size:11px;font-weight:500;cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:background 0.2s ease,color 0.2s ease;}',
      'html[data-theme="dark"] .rjkn-dock-btn{color:#cbd5e1;}',
      '.rjkn-dock-btn:hover{background:rgba(15,118,110,0.08);color:#0f766e;}',
      '.rjkn-dock-btn.is-active{background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);color:#1c1917;box-shadow:0 4px 10px -4px rgba(133,77,14,0.28);}',
      'html[data-theme="dark"] .rjkn-dock-btn.is-active{background:rgba(45,212,191,0.22);color:#5eead4;}',
      '.rjkn-dock-collapse{width:28px;height:28px;padding:0;border-radius:9999px;border:none;background:rgba(15,23,42,0.06);color:#64748b;font-size:11px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;touch-action:manipulation;transition:background 0.2s ease,color 0.2s ease;}',
      'html[data-theme="dark"] .rjkn-dock-collapse{background:rgba(255,255,255,0.10);color:#cbd5e1;}',
      '.rjkn-dock-collapse:hover{background:rgba(15,118,110,0.14);color:#0f766e;}',
      '.rjkn-dock-lang{display:inline-flex;align-items:center;gap:2px;padding:2px;border-radius:9999px;background:rgba(15,23,42,0.06);}',
      'html[data-theme="dark"] .rjkn-dock-lang{background:rgba(255,255,255,0.08);}',
      '.rjkn-dock-lang button{border:none;background:transparent;padding:4px 7px;border-radius:9999px;font-family:"SF Mono","JetBrains Mono",monospace;font-size:10px;color:#64748b;cursor:pointer;}',
      '.rjkn-dock-lang button.is-active{background:#0f766e;color:#ffffff;}',
      '@media (max-width:640px){#rjKeynoteDock{top:calc(6px + env(safe-area-inset-top,0px));padding:3px 5px;}.rjkn-dock-btn{padding:5px 8px;font-size:10.5px;}}',
      '@media (prefers-reduced-motion:reduce){.rjkn-orb,.rjkn-crest-outer,.rjkn-crest-spin,.rjkn-lab-sub,.rjkn-line,.rjkn-enter-btn::before,.rjkn-eq span,.rjkn-sum-dot{animation:none!important;}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  // ==========================================================================
  // 6. DOM BUILDERS (WELCOME GATE + MINI KEYNOTE AUDIO DOCK)
  // ==========================================================================
  function dismissWelcome(shouldAutoSpeak) {
    if (!welcomeOverlayEl) return;
    welcomeOpen = false;

    if (shouldAutoSpeak) {
      playSpatialChime(currentLang === 'en');
      startKeynoteNarration(currentLang);
    } else {
      stopAll();
    }

    welcomeOverlayEl.classList.add('is-closing');
    syncHudUi();
    setTimeout(function () {
      if (welcomeOverlayEl && !welcomeOpen) {
        welcomeOverlayEl.classList.add('is-hidden');
        welcomeOverlayEl.classList.remove('is-closing');
      }
    }, 540);
  }

  function openWelcome() {
    if (!welcomeOverlayEl) buildWelcomeOverlay();
    if (!welcomeOverlayEl) return;
    welcomeOpen = true;
    welcomeOverlayEl.classList.remove('is-hidden', 'is-closing');
    syncWelcomeOverlayCopy();
    syncHudUi();
  }

  function buildWelcomeOverlay() {
    if (document.getElementById('rjKeynoteWelcomeOverlay')) {
      welcomeOverlayEl = document.getElementById('rjKeynoteWelcomeOverlay');
      return;
    }

    var el = document.createElement('div');
    el.id = 'rjKeynoteWelcomeOverlay';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'ยินดีต้อนรับสู่ organ cloud 2.0 e-Learning');

    el.innerHTML =
      '<div class="rjkn-orb rjkn-orb-a" aria-hidden="true"></div>' +
      '<div class="rjkn-orb rjkn-orb-b" aria-hidden="true"></div>' +
      '<div class="rjkn-orb rjkn-orb-c" aria-hidden="true"></div>' +
      '<div class="rjkn-vessel">' +
        '<div class="rjkn-org-pill"><span class="rjkn-dot"></span><span>ORGAN CLOUD 2.0 • RAJAVITHI HOSPITAL</span></div>' +
        '<div class="rjkn-crest">' +
          '<span class="rjkn-crest-outer" aria-hidden="true"></span>' +
          '<span class="rjkn-crest-spin" aria-hidden="true"></span>' +
          '<div class="rjkn-crest-disc"><img id="rjknEmblemImg" src="' + RAJAVITHI_LOGO_URL + '" alt="Rajavithi Hospital" referrerpolicy="no-referrer" /></div>' +
        '</div>' +
        '<div>' +
          '<h1 class="rjkn-welcome-word">welcome</h1>' +
          '<div class="rjkn-lab-sub">AI SKILL LAB</div>' +
          '<div class="rjkn-line" aria-hidden="true"></div>' +
        '</div>' +
        '<div class="rjkn-mission-pill"><span>✦</span><span data-kn-mission-label>e-Learning • 1 ผู้ให้ = ต่อชีวิตใหม่ได้ถึง 8 ชีวิต</span></div>' +
        '<div class="rjkn-enter-wrap">' +
          '<button type="button" id="rjknEnterBtn" class="rjkn-enter-btn">' +
            '<span class="rjkn-enter-main" data-kn-enter-main>เข้าสู่ระบบ</span>' +
            '<span class="rjkn-enter-sub" data-kn-enter-sub>เปิดเสียง AI แนะนำอัตโนมัติ 24kHz</span>' +
          '</button>' +
        '</div>' +
        '<div class="rjkn-hint">' +
          '<span class="rjkn-eq" aria-hidden="true"><span></span><span></span><span></span></span>' +
          '<span data-kn-hint-label>แตะ “เข้าสู่ระบบ” เพื่อเปิดม่านเข้าเรียนพร้อมเสียง AI แนะนำอัตโนมัติ (24kHz)</span>' +
        '</div>' +
        '<button type="button" id="rjknSkipBtn" class="rjkn-skip-btn"><span data-kn-skip-label>ข้าม (ปิดเสียง)</span><span aria-hidden="true">→</span></button>' +
      '</div>';

    document.body.appendChild(el);
    welcomeOverlayEl = el;

    var img = el.querySelector('#rjknEmblemImg');
    if (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fb !== '1') {
          img.dataset.fb = '1';
          img.src = FALLBACK_LOGO_SVG;
        }
      });
    }

    var enterBtn = el.querySelector('#rjknEnterBtn');
    if (enterBtn) {
      enterBtn.addEventListener('click', function () {
        dismissWelcome(true);
      });
    }

    var skipBtn = el.querySelector('#rjknSkipBtn');
    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        dismissWelcome(false);
      });
    }

    syncWelcomeOverlayCopy();
  }

  function buildAudioDock() {
    if (document.getElementById('rjKeynoteDock')) {
      dockEl = document.getElementById('rjKeynoteDock');
      return;
    }

    var dock = document.createElement('div');
    dock.id = 'rjKeynoteDock';
    dock.className = 'is-collapsed';
    dock.setAttribute('aria-label', 'แผงควบคุมเสียง AI และภาษา (พับเก็บได้ด้านบน)');
    dock.innerHTML =
      '<button type="button" id="rjknDockSummary" class="rjkn-dock-summary" aria-expanded="false">' +
        '<span class="rjkn-sum-dot" aria-hidden="true"></span>' +
        '<span>🔊</span>' +
        '<span data-kn-sum-label>เสียง &amp; ภาษา</span>' +
        '<span class="rjkn-sum-lang" data-kn-sum-lang>' + currentLang.toUpperCase() + '</span>' +
        '<span aria-hidden="true" style="font-size:10px;opacity:0.7;">▾</span>' +
      '</button>' +
      '<div class="rjkn-dock-panel">' +
        '<button type="button" id="rjknDockVoice" class="rjkn-dock-btn" aria-pressed="false">' +
          '<span>🔊</span><span data-kn-vlabel>เสียง AI</span>' +
        '</button>' +
        '<button type="button" id="rjknDockMusic" class="rjkn-dock-btn" aria-pressed="false">' +
          '<span>🎵</span><span data-kn-mlabel>เพลง</span>' +
        '</button>' +
        '<div id="rjknDockLang" class="rjkn-dock-lang" data-lang="' + currentLang + '">' +
          '<button type="button" data-kn-lang="th" class="' + (currentLang === 'th' ? 'is-active' : '') + '">TH</button>' +
          '<button type="button" data-kn-lang="en" class="' + (currentLang === 'en' ? 'is-active' : '') + '">EN</button>' +
        '</div>' +
        '<button type="button" id="rjknDockCollapse" class="rjkn-dock-collapse" aria-label="พับเก็บแถบควบคุม">▴</button>' +
      '</div>';

    document.body.appendChild(dock);
    dockEl = dock;
    btnSummaryEl = dock.querySelector('#rjknDockSummary');
    btnVoiceEl = dock.querySelector('#rjknDockVoice');
    btnMusicEl = dock.querySelector('#rjknDockMusic');
    btnDockCollapseEl = dock.querySelector('#rjknDockCollapse');
    dockLangSwitchEl = dock.querySelector('#rjknDockLang');

    if (btnSummaryEl) {
      btnSummaryEl.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dockCollapsed = false;
        syncHudUi();
      });
    }

    if (btnDockCollapseEl) {
      btnDockCollapseEl.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dockCollapsed = true;
        syncHudUi();
      });
    }

    if (btnVoiceEl) {
      btnVoiceEl.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (voicePlaying || voiceLoading) stopVoice();
        else startKeynoteNarration(currentLang);
      });
    }

    if (btnMusicEl) {
      btnMusicEl.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (musicOn) stopMusic();
        else startMusic();
      });
    }

    if (dockLangSwitchEl) {
      dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          setLanguage(b.getAttribute('data-kn-lang') === 'en' ? 'en' : 'th', { syncVoice: true });
        });
      });
    }

    // Auto-collapse cleanly when tapping anywhere outside the top pill
    document.addEventListener('click', function (ev) {
      if (!dockCollapsed && dockEl && ev.target && !dockEl.contains(ev.target)) {
        dockCollapsed = true;
        syncHudUi();
      }
    });
  }

    if (btnDockToggleEl) {
      btnDockToggleEl.addEventListener('click', function () {
        dockCollapsed = !dockCollapsed;
        syncHudUi();
      });
    }

    if (btnMusicEl) {
      btnMusicEl.addEventListener('click', function () {
        if (musicOn) stopMusic();
        else startMusic();
      });
    }

    if (dockLangSwitchEl) {
      dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (b) {
        b.addEventListener('click', function () {
          setLanguage(b.getAttribute('data-kn-lang') === 'en' ? 'en' : 'th', { syncVoice: true });
        });
      });
    }
  }

  // ==========================================================================
  // 7. BOOTSTRAP & PUBLIC API EXPORT
  // ==========================================================================
  function preloadOpeningClips() {
    var curSegs = KEYNOTE_SEGMENTS_BY_LANG[currentLang] || KEYNOTE_SEGMENTS_BY_LANG.th;
    if (curSegs && curSegs[0]) resolveSegmentBlobUrl(curSegs[0]).catch(function () {});
  }

  function bootKeynoteModule() {
    try {
      injectStylesOnce();
      buildAudioDock();
      buildWelcomeOverlay();
      preloadOpeningClips();

      if (shouldSkipWelcomeOnReturn()) {
        welcomeOpen = false;
        if (welcomeOverlayEl) welcomeOverlayEl.classList.add('is-hidden');
      } else {
        welcomeOpen = true;
        if (welcomeOverlayEl) welcomeOverlayEl.classList.remove('is-hidden');
      }
      syncHudUi();

      global.addEventListener('rjcloud:lang-change', function (ev) {
        var nl = ev && ev.detail && ev.detail.lang;
        if ((nl === 'en' || nl === 'th') && nl !== currentLang) {
          currentLang = nl;
          if (dockLangSwitchEl) {
            dockLangSwitchEl.setAttribute('data-lang', nl);
            dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (b) {
              b.classList.toggle('is-active', b.getAttribute('data-kn-lang') === nl);
            });
          }
          syncWelcomeOverlayCopy();
          syncHudUi();
        }
      });

      document.addEventListener('visibilitychange', function () {
        if (document.hidden && (voicePlaying || musicOn)) {
          stopAll();
        }
      });
    } catch (err) {
      console.warn('RJCLOUD_KEYNOTE boot warning:', err);
    }
  }

  global.RJCLOUD_KEYNOTE = {
    version: VERSION,
    openWelcome: openWelcome,
    dismissWelcome: dismissWelcome,
    startNarration: startKeynoteNarration,
    stopVoice: stopVoice,
    startMusic: startMusic,
    stopMusic: stopMusic,
    stopAll: stopAll,
    setLanguage: setLanguage,
    getLanguage: function () { return currentLang; },
    isSpeaking: function () { return voicePlaying; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootKeynoteModule, { once: true });
  } else {
    bootKeynoteModule();
  }
})(typeof window !== 'undefined' ? window : globalThis);
