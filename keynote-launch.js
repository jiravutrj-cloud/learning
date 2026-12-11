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

  var VERSION = '2027.104-spatial-glass-keynote';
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
  // 2. BIT-TRANSPARENT NATIVE OS VOICE + INDEXEDDB + EDGE TTS FALLBACK
  // ==========================================================================
  var nativeVoiceEl = null;
  var voiceUnlocked = false;
  try {
    nativeVoiceEl = new Audio();
    nativeVoiceEl.playsInline = true;
    nativeVoiceEl.setAttribute('playsinline', '');
    nativeVoiceEl.preload = 'auto';
    nativeVoiceEl.volume = 0.98;
  } catch (_) {}

  var blobUrlCache = {};
  var blobPromiseCache = {};

  function unlockNativeVoiceEl() {
    if (!nativeVoiceEl || voiceUnlocked) return;
    try {
      nativeVoiceEl.muted = true;
      nativeVoiceEl.src = SILENT_UNLOCK_WAV;
      var p = nativeVoiceEl.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          voiceUnlocked = true;
          try {
            nativeVoiceEl.pause();
            nativeVoiceEl.currentTime = 0;
          } catch (_) {}
          nativeVoiceEl.muted = false;
        }).catch(function () {
          nativeVoiceEl.muted = false;
        });
      } else {
        voiceUnlocked = true;
        nativeVoiceEl.muted = false;
      }
    } catch (_) {
      try { nativeVoiceEl.muted = false; } catch (__) {}
    }
  }

  function openKeynoteIdb() {
    return new Promise(function (resolve) {
      try {
        if (!global.indexedDB || !global.location.origin || global.location.origin === 'null') {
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

  async function idbGetBlob(key) {
    var db = await openKeynoteIdb();
    if (!db || !key) return null;
    return new Promise(function (resolve) {
      try {
        var req = db.transaction(IDB_STORE, 'readonly').objectStore(IDB_STORE).get(key);
        req.onsuccess = function () {
          var b = req.result;
          resolve(b instanceof Blob && b.size > 4800 ? b : null);
        };
        req.onerror = function () { resolve(null); };
      } catch (_) {
        resolve(null);
      }
    });
  }

  function idbPutBlob(key, blob) {
    if (!key || !(blob instanceof Blob) || blob.size <= 4800) return;
    openKeynoteIdb().then(function (db) {
      if (!db) return;
      try {
        db.transaction(IDB_STORE, 'readwrite').objectStore(IDB_STORE).put(blob, key);
      } catch (_) {}
    });
  }

  function pcm16Base64ToWavBlob(b64, sampleRate) {
    try {
      var clean = String(b64 || '')
        .replace(/^data:audio\/[^;]+;base64,/i, '')
        .replace(/[\r\n\s]+/g, '')
        .replace(/-/g, '+')
        .replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      var bin = global.atob(clean);
      var raw = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      if (raw.byteLength < 64) return null;
      if (
        raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46 &&
        raw[8] === 0x57 && raw[9] === 0x41 && raw[10] === 0x56 && raw[11] === 0x45
      ) {
        return new Blob([raw], { type: 'audio/wav' });
      }
      var sr = sampleRate || 24000;
      var dataLen = raw.byteLength - (raw.byteLength % 2);
      var out = new ArrayBuffer(44 + dataLen);
      var v = new DataView(out);
      var ws = function (o, s) {
        for (var j = 0; j < s.length; j++) v.setUint8(o + j, s.charCodeAt(j));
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
      new Uint8Array(out, 44).set(raw.subarray(0, dataLen));
      return new Blob([out], { type: 'audio/wav' });
    } catch (_) {
      return null;
    }
  }

  function resolveSegmentBlobUrl(seg) {
    if (!seg || !seg.id) return Promise.resolve('');
    if (blobUrlCache[seg.id]) return Promise.resolve(blobUrlCache[seg.id]);
    if (blobPromiseCache[seg.id]) return blobPromiseCache[seg.id];

    blobPromiseCache[seg.id] = (async function () {
      var staticCandidates = isRealHost()
        ? [AUDIO_BASE_DIR + encodeURIComponent(seg.file) + '?v=' + AUDIO_VER]
        : ['https://learn.coerj.com/audio/' + encodeURIComponent(seg.file) + '?v=' + AUDIO_VER];

      for (var s = 0; s < staticCandidates.length; s++) {
        try {
          var res = await fetch(staticCandidates[s], { cache: 'force-cache' });
          if (res && res.ok) {
            var ctype = String(res.headers.get('content-type') || '');
            if (ctype.indexOf('text/html') === -1) {
              var b = await res.blob();
              if (b && b.size > 4800) {
                var u = URL.createObjectURL(b);
                blobUrlCache[seg.id] = u;
                return u;
              }
            }
          }
        } catch (_) {}
      }

      var cached = await idbGetBlob(seg.id);
      if (cached) {
        var cachedUrl = URL.createObjectURL(cached);
        blobUrlCache[seg.id] = cachedUrl;
        return cachedUrl;
      }

      var endpoints = [DEFAULT_GATEWAY_URL, LEGACY_GAS_URL];
      for (var e = 0; e < endpoints.length; e++) {
        try {
          var gwRes = await fetch(endpoints[e], {
            method: 'POST',
            redirect: 'follow',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'callGeminiTTS',
              text: seg.text,
              style: '',
              voiceName: 'Sulafat'
            })
          });
          if (!gwRes || !gwRes.ok) continue;
          var data = JSON.parse((await gwRes.text()) || '{}');
          var b64 = (data.inlineData && data.inlineData.data) || data.audioBase64 || data.audio || '';
          if (b64) {
            var wavBlob = pcm16Base64ToWavBlob(b64, 24000);
            if (wavBlob && wavBlob.size > 4800) {
              idbPutBlob(seg.id, wavBlob);
              var genUrl = URL.createObjectURL(wavBlob);
              blobUrlCache[seg.id] = genUrl;
              return genUrl;
            }
          }
        } catch (_) {}
      }

      delete blobPromiseCache[seg.id];
      return '';
    })();

    return blobPromiseCache[seg.id];
  }

  function playUrlOnNativeAudio(url, myToken) {
    return new Promise(function (resolve) {
      if (!nativeVoiceEl || !url || voiceSessionToken !== myToken) return resolve(false);
      var settled = false;
      var finish = function (ok) {
        if (settled) return;
        settled = true;
        try {
          nativeVoiceEl.onplaying = null;
          nativeVoiceEl.onended = null;
          nativeVoiceEl.onerror = null;
        } catch (_) {}
        resolve(ok);
      };

      try {
        nativeVoiceEl.muted = false;
        nativeVoiceEl.volume = 0.98;
        nativeVoiceEl.onplaying = function () {
          if (voiceSessionToken === myToken) {
            voiceLoading = false;
            setMusicDucked(true);
            syncHudUi();
          }
        };
        nativeVoiceEl.onended = function () {
          finish(voiceSessionToken === myToken);
        };
        nativeVoiceEl.onerror = function () {
          finish(false);
        };
        nativeVoiceEl.src = url;
        nativeVoiceEl.load();
        var p = nativeVoiceEl.play();
        if (p && typeof p.then === 'function') {
          p.then(function () {
            if (voiceSessionToken === myToken) {
              voiceLoading = false;
              syncHudUi();
            }
          }).catch(function () {
            finish(false);
          });
        }
      } catch (_) {
        finish(false);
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
        nativeVoiceEl.onplaying = null;
        nativeVoiceEl.onended = null;
        nativeVoiceEl.onerror = null;
        nativeVoiceEl.pause();
        nativeVoiceEl.currentTime = 0;
      } catch (_) {}
    }
    setMusicDucked(false);
    syncHudUi();
  }

  async function startKeynoteNarration(langOverride) {
    var langLock = langOverride === 'en' ? 'en' : (langOverride === 'th' ? 'th' : currentLang);
    var playlist = KEYNOTE_SEGMENTS_BY_LANG[langLock] || KEYNOTE_SEGMENTS_BY_LANG.th;

    stopVoice();
    unlockNativeVoiceEl();
    var myToken = ++voiceSessionToken;
    voicePlaying = true;
    voiceLoading = true;
    setMusicDucked(true);
    syncHudUi();

    for (var i = 0; i < playlist.length; i++) {
      if (voiceSessionToken !== myToken) return;
      var seg = playlist[i];
      if (i + 1 < playlist.length) {
        resolveSegmentBlobUrl(playlist[i + 1]).catch(function () {});
      }

      var url = await resolveSegmentBlobUrl(seg);
      if (voiceSessionToken !== myToken) return;
      if (!url) continue;

      var ok = await playUrlOnNativeAudio(url, myToken);
      if (voiceSessionToken !== myToken) return;
      if (!ok) break;

      if (i < playlist.length - 1 && seg.gapAfterMs > 0) {
        await new Promise(function (r) {
          activeGapTimer = setTimeout(r, seg.gapAfterMs);
        });
      }
    }

    if (voiceSessionToken === myToken) {
      voicePlaying = false;
      voiceLoading = false;
      setMusicDucked(false);
      syncHudUi();
    }
  }

  // ==========================================================================
  // 3. 60 BPM STEREO HALL REVERB CINEMA SCORE & SPATIAL CRYSTAL CHIME
  // ==========================================================================
  var musicCtx = null;
  var musicMaster = null;
  var musicPadBus = null;
  var musicPianoBus = null;
  var musicChimeBus = null;
  var musicOn = false;
  var musicTimer = null;
  var nextBarTime = 0;
  var barCursor = 0;
  var activeOscNodes = new Set();

  var VOL_MUSIC_IDLE = 0.36;
  var VOL_MUSIC_DUCKED = 0.085;

  var DAWN_CHORD_BARS = [
    {
      bass: 77.78,
      pad: [155.56, 233.08, 349.23, 392.00, 587.33],
      notes: [
        { b: 0.0, f: 466.16, v: 0.58, d: 3.4 },
        { b: 1.5, f: 698.46, v: 0.54, d: 3.0 },
        { b: 3.0, f: 783.99, v: 0.62, d: 4.0 },
        { b: 5.5, f: 587.33, v: 0.46, d: 3.0 }
      ]
    },
    {
      bass: 65.41,
      pad: [130.81, 196.00, 293.66, 311.13, 466.16],
      notes: [
        { b: 0.0, f: 392.00, v: 0.55, d: 3.4 },
        { b: 1.5, f: 587.33, v: 0.52, d: 3.0 },
        { b: 3.0, f: 622.25, v: 0.60, d: 4.0 },
        { b: 5.5, f: 466.16, v: 0.44, d: 3.0 }
      ]
    },
    {
      bass: 103.83,
      pad: [207.65, 311.13, 466.16, 523.25, 783.99],
      notes: [
        { b: 0.0, f: 523.25, v: 0.60, d: 3.6 },
        { b: 1.5, f: 783.99, v: 0.56, d: 3.4 },
        { b: 3.0, f: 622.25, v: 0.50, d: 3.8 },
        { b: 5.5, f: 523.25, v: 0.45, d: 2.8 }
      ]
    },
    {
      bass: 116.54,
      pad: [233.08, 349.23, 523.25, 587.33, 783.99],
      notes: [
        { b: 0.0, f: 587.33, v: 0.58, d: 3.6 },
        { b: 2.0, f: 523.25, v: 0.52, d: 3.2 },
        { b: 4.0, f: 392.00, v: 0.48, d: 3.8 },
        { b: 6.0, f: 349.23, v: 0.42, d: 3.0 }
      ]
    }
  ];

  function ensureCinemaGraph() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!musicCtx) {
      try {
        musicCtx = new AC({ latencyHint: 'playback' });
      } catch (_) {
        try { musicCtx = new AC(); } catch (__) { return null; }
      }
    }
    if (musicCtx.state === 'suspended') {
      try { musicCtx.resume().catch(function () {}); } catch (_) {}
    }
    if (musicMaster) return musicCtx;

    try {
      musicMaster = musicCtx.createGain();
      musicMaster.gain.setValueAtTime(0.0001, musicCtx.currentTime);

      var pocket = musicCtx.createBiquadFilter();
      pocket.type = 'peaking';
      pocket.frequency.value = 2400;
      pocket.Q.value = 0.85;
      pocket.gain.value = -4.5;

      var silkLp = musicCtx.createBiquadFilter();
      silkLp.type = 'lowpass';
      silkLp.frequency.value = 4600;

      musicMaster.connect(pocket);
      pocket.connect(silkLp);
      silkLp.connect(musicCtx.destination);

      var sr = musicCtx.sampleRate || 48000;
      var irLen = Math.floor(sr * 2.6);
      var irBuf = musicCtx.createBuffer(2, irLen, sr);
      for (var c = 0; c < 2; c++) {
        var ch = irBuf.getChannelData(c);
        var lp = 0;
        for (var i = 0; i < irLen; i++) {
          var env = Math.pow(1 - i / irLen, 2.7);
          lp += 0.22 * ((Math.random() * 2 - 1) - lp);
          ch[i] = lp * env * 0.9;
        }
      }
      var conv = musicCtx.createConvolver();
      conv.buffer = irBuf;
      var wet = musicCtx.createGain();
      wet.gain.value = 0.54;
      conv.connect(wet);
      wet.connect(musicMaster);

      var dry = musicCtx.createGain();
      dry.gain.value = 0.62;
      dry.connect(musicMaster);

      var padLp = musicCtx.createBiquadFilter();
      padLp.type = 'lowpass';
      padLp.frequency.value = 760;
      padLp.connect(dry);
      padLp.connect(conv);
      musicPadBus = padLp;

      musicPianoBus = musicCtx.createGain();
      musicPianoBus.gain.value = 0.9;
      musicPianoBus.connect(dry);
      musicPianoBus.connect(conv);

      musicChimeBus = musicCtx.createGain();
      musicChimeBus.gain.value = 0.42;
      musicChimeBus.connect(conv);
      musicChimeBus.connect(musicCtx.destination);

      return musicCtx;
    } catch (_) {
      return null;
    }
  }

  function playSpatialChime(isEn) {
    var ctx = ensureCinemaGraph();
    if (!ctx || !musicChimeBus) return;
    var t0 = ctx.currentTime + 0.015;
    var seq = isEn
      ? [
          { f: 523.25, d: 0.0, a: 0.08 },
          { f: 659.25, d: 0.055, a: 0.075 },
          { f: 783.99, d: 0.11, a: 0.08 }
        ]
      : [
          { f: 466.16, d: 0.0, a: 0.085 },
          { f: 698.46, d: 0.055, a: 0.075 },
          { f: 783.99, d: 0.11, a: 0.08 }
        ];
    seq.forEach(function (n) {
      try {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        var st = t0 + n.d;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, st);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(n.a, st + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 1.8);
        osc.connect(g);
        g.connect(musicChimeBus);
        osc.onended = function () {
          try { osc.disconnect(); g.disconnect(); } catch (_) {}
        };
        osc.start(st);
        osc.stop(st + 1.85);
      } catch (_) {}
    });
  }

  function scheduleBar(ctx, bar, t0) {
    var dur = 9.2;
    bar.pad.forEach(function (freq, idx) {
      try {
        var osc = ctx.createOscillator();
        var env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        osc.detune.setValueAtTime(idx % 2 === 0 ? -3 : 3, t0);
        var amp = idx === 0 ? 0.055 : 0.038;
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(amp, t0 + 2.6);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(env);
        env.connect(musicPadBus);
        activeOscNodes.add(osc);
        osc.onended = function () {
          activeOscNodes.delete(osc);
          try { osc.disconnect(); env.disconnect(); } catch (_) {}
        };
        osc.start(t0);
        osc.stop(t0 + dur + 0.05);
      } catch (_) {}
    });

    bar.notes.forEach(function (nt) {
      try {
        var osc = ctx.createOscillator();
        var env = ctx.createGain();
        var st = t0 + nt.b;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(nt.f, st);
        env.gain.setValueAtTime(0.0001, st);
        env.gain.linearRampToValueAtTime(0.11 * nt.v, st + 0.02);
        env.gain.exponentialRampToValueAtTime(0.0001, st + nt.d);
        osc.connect(env);
        env.connect(musicPianoBus);
        activeOscNodes.add(osc);
        osc.onended = function () {
          activeOscNodes.delete(osc);
          try { osc.disconnect(); env.disconnect(); } catch (_) {}
        };
        osc.start(st);
        osc.stop(st + nt.d + 0.05);
      } catch (_) {}
    });
  }

  function tickMusicScheduler() {
    if (!musicOn || !musicCtx || document.hidden) return;
    while (nextBarTime < musicCtx.currentTime + 0.5) {
      scheduleBar(musicCtx, DAWN_CHORD_BARS[barCursor % DAWN_CHORD_BARS.length], nextBarTime);
      nextBarTime += 8.0;
      barCursor += 1;
    }
  }

  function setMusicDucked(shouldDuck) {
    if (!musicOn || !musicCtx || !musicMaster) return;
    try {
      var now = musicCtx.currentTime;
      musicMaster.gain.cancelScheduledValues(now);
      musicMaster.gain.setTargetAtTime(shouldDuck ? VOL_MUSIC_DUCKED : VOL_MUSIC_IDLE, now, shouldDuck ? 0.25 : 0.6);
    } catch (_) {}
  }

  function startMusic() {
    var ctx = ensureCinemaGraph();
    if (!ctx || !musicMaster) return;
    if (musicOn) {
      setMusicDucked(voicePlaying || voiceLoading);
      syncHudUi();
      return;
    }
    musicOn = true;
    barCursor = 0;
    nextBarTime = ctx.currentTime + 0.12;
    try {
      var now = ctx.currentTime;
      musicMaster.gain.cancelScheduledValues(now);
      musicMaster.gain.setValueAtTime(0.0001, now);
      musicMaster.gain.linearRampToValueAtTime(
        (voicePlaying || voiceLoading) ? VOL_MUSIC_DUCKED : VOL_MUSIC_IDLE,
        now + 1.4
      );
    } catch (_) {}
    tickMusicScheduler();
    clearInterval(musicTimer);
    musicTimer = setInterval(tickMusicScheduler, 220);
    syncHudUi();
  }

  function stopMusic() {
    musicOn = false;
    clearInterval(musicTimer);
    musicTimer = null;
    if (musicCtx && musicMaster) {
      try {
        var now = musicCtx.currentTime;
        musicMaster.gain.cancelScheduledValues(now);
        musicMaster.gain.linearRampToValueAtTime(0.0001, now + 0.4);
      } catch (_) {}
    }
    setTimeout(function () {
      if (musicOn) return;
      activeOscNodes.forEach(function (osc) {
        try { osc.stop(); osc.disconnect(); } catch (_) {}
      });
      activeOscNodes.clear();
    }, 460);
    syncHudUi();
  }

  function stopAll() {
    stopVoice();
    stopMusic();
  }

  // ==========================================================================
  // 4. STYLES (VISIONOS SPATIAL GLASS + CHAMPAGNE CAPSULE + MENTOR FAB GUARD)
  // ==========================================================================
  function injectStylesOnce() {
    if (document.getElementById('rj-keynote-v104-style')) return;
    ['rj-keynote-v48-style', 'rj-keynote-v49-style', 'rj-keynote-v51-style', 'rj-keynote-v53-style', 'rj-keynote-v99-style', 'rj-keynote-v102-style', 'rj-keynote-v103-style'].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });
    var st = document.createElement('style');
    st.id = 'rj-keynote-v104-style';
    st.textContent = [
      'body.rj-on-hero-launch #ocMentorFab, body.rj-on-hero-launch #ocMentorDrawer { opacity: 0 !important; pointer-events: none !important; visibility: hidden !important; }',
      '.kn-orig-enter-hidden { display: none !important; }',

      '#rjKeynoteDock{position:fixed;left:50%;top:calc(4.15rem + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:35;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(95vw,580px);pointer-events:none;font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .35s ease;}',
      '#rjKeynoteDock.is-hidden{opacity:0;pointer-events:none;}',
      '#rjKeynoteDock .kn-row{display:inline-flex;align-items:center;gap:6px;pointer-events:auto;flex-wrap:nowrap;justify-content:center;max-width:100%;padding:4px 6px;border-radius:9999px;background:rgba(10,16,30,0.46);border:1px solid rgba(255,255,255,0.20);backdrop-filter:blur(22px) saturate(175%);-webkit-backdrop-filter:blur(22px) saturate(175%);box-shadow:0 14px 36px -10px rgba(4,8,20,0.56),inset 0 1px 0 rgba(255,255,255,0.22);}',
      '#rjKeynoteDock .kn-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:5px 13px;border-radius:9999px;white-space:nowrap;flex-shrink:0;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.24);color:#ffffff;text-shadow:0 1px 6px rgba(6,12,28,0.58);font-size:11.5px;font-weight:700;line-height:1.15;cursor:pointer;user-select:none;transition:transform .18s cubic-bezier(.22,1,.36,1),background .2s ease,border-color .2s ease,box-shadow .2s ease;}',
      '#rjKeynoteDock .kn-btn:hover{transform:translateY(-1px);background:rgba(255,255,255,0.20);border-color:rgba(253,230,138,0.75);}',
      '#rjKeynoteDock .kn-btn.is-on{background:linear-gradient(135deg,rgba(20,184,166,0.34),rgba(253,230,138,0.22));border-color:rgba(253,230,138,0.88);box-shadow:0 0 18px rgba(253,230,138,0.28),inset 0 1px 0 rgba(255,255,255,0.42);}',
      '#rjKeynoteDock .kn-lbl-short{display:none;}',
      '.kn-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px;}',
      '.kn-eq span{width:2.5px;height:100%;border-radius:999px;background:linear-gradient(180deg,#fde68a,#5eead4);animation:knEqBounce .68s ease-in-out infinite;transform-origin:bottom;}',
      '.kn-eq span:nth-child(2){animation-delay:.15s;}',
      '.kn-eq span:nth-child(3){animation-delay:.30s;}',
      '@keyframes knEqBounce{0%,100%{transform:scaleY(.28);}50%{transform:scaleY(1);}}',

      '.kn-mini-lang{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;align-items:center;padding:3px;min-height:34px;min-width:80px;flex-shrink:0;border-radius:9999px;background:rgba(10,14,26,0.58);border:1px solid rgba(253,230,138,0.46);user-select:none;}',
      '.kn-mini-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:9999px;background:linear-gradient(180deg,#fffdf8 0%,#f6e9d5 100%);box-shadow:0 4px 12px rgba(0,0,0,0.32);transform:translate3d(0%,0,0);transition:transform .44s cubic-bezier(.22,1,.36,1);pointer-events:none;z-index:1;}',
      '.kn-mini-lang[data-lang="en"] .kn-mini-thumb{transform:translate3d(100%,0,0);}',
      '.kn-mini-opt{position:relative;z-index:2;border:none;background:transparent;padding:4px 9px;font-family:"JetBrains Mono","Prompt",sans-serif;font-size:10.5px;font-weight:700;color:rgba(255,255,255,0.88);cursor:pointer;transition:color .32s ease;}',
      '.kn-mini-opt.is-active{color:#1c1917;}',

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

      '.kn-split-wrap{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;margin:4px auto 2px;}',
      '.kn-split-hint{font-family:"JetBrains Mono","Anuphan",sans-serif;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:rgba(254,243,199,0.88);text-shadow:0 1px 8px rgba(8,10,18,0.82);}',
      '.kn-split-capsule{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:stretch;width:min(92vw,336px);border-radius:9999px;padding:4px;background:linear-gradient(135deg,rgba(255,250,242,0.22) 0%,rgba(26,22,36,0.52) 50%,rgba(255,244,224,0.16) 100%);backdrop-filter:blur(22px) saturate(165%);-webkit-backdrop-filter:blur(22px) saturate(165%);border:1px solid rgba(253,230,138,0.58);box-shadow:0 18px 40px -12px rgba(8,8,16,0.72),0 0 28px -4px rgba(253,230,138,0.26),inset 0 1px 0 rgba(255,255,255,0.55),inset 0 -1px 0 rgba(253,230,138,0.22);overflow:hidden;}',
      '.kn-split-capsule::after{content:"";position:absolute;inset:0;width:45%;z-index:3;background:linear-gradient(105deg,transparent 0%,rgba(255,250,230,0.26) 50%,transparent 100%);transform:translateX(-140%);animation:knLuxurySheen 5.2s cubic-bezier(.35,0,.2,1) infinite;pointer-events:none;}',
      '@keyframes knLuxurySheen{0%,24%{transform:translateX(-140%);}62%,100%{transform:translateX(340%);}}',
      '.kn-split-thumb{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:9999px;background:linear-gradient(180deg,rgba(255,253,248,0.98) 0%,rgba(248,237,220,0.94) 100%);box-shadow:0 8px 22px -4px rgba(10,8,16,0.46),0 0 22px -2px rgba(253,230,138,0.44),inset 0 1.5px 0 #ffffff,inset 0 -1px 2px rgba(180,132,62,0.18);transform:translate3d(0%,0,0);will-change:transform,box-shadow;pointer-events:none;z-index:1;transition:transform .52s cubic-bezier(.22,1,.36,1),box-shadow .42s cubic-bezier(.22,1,.36,1);}',
      '.kn-split-capsule[data-active-lang="en"] .kn-split-thumb{transform:translate3d(100%,0,0);}',
      '.kn-split-capsule.is-gliding .kn-split-thumb{box-shadow:0 10px 26px -4px rgba(10,8,16,0.56),0 0 32px 2px rgba(254,240,138,0.62),inset 0 1.5px 0 #ffffff;}',
      '.kn-split-divider{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:26px;width:1px;z-index:0;pointer-events:none;background:linear-gradient(180deg,transparent 0%,rgba(253,230,138,0.60) 50%,transparent 100%);transition:opacity .28s ease;}',
      '.kn-split-capsule.is-gliding .kn-split-divider{opacity:0.10;}',
      '.kn-split-btn{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:54px;padding:8px 14px;border:none;border-radius:9999px;background:transparent;color:rgba(255,255,255,0.94);cursor:pointer;touch-action:manipulation;font-family:"Prompt","Anuphan",sans-serif;transition:color .40s cubic-bezier(.22,1,.36,1),transform .30s cubic-bezier(.22,1,.36,1);}',
      '.kn-split-btn:hover:not(.is-selected){color:#fffbeb;}',
      '.kn-split-btn:active{transform:scale(0.965);}',
      '.kn-split-btn.is-selected{color:#1c1917 !important;transform:scale(1.015);}',
      '.kn-split-main{font-size:15px;font-weight:700;line-height:1.2;color:inherit;}',
      '.kn-split-sub{font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.78;font-family:"JetBrains Mono","Anuphan",sans-serif;font-weight:600;transition:color .40s ease,opacity .36s ease;}',
      '.kn-split-btn.is-selected .kn-split-sub{color:#854d0e !important;opacity:.98;}',

      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(14,22,44,0.56) 0%,rgba(8,13,28,0.82) 100%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .46s cubic-bezier(.22,1,.36,1),transform .46s cubic-bezier(.22,1,.36,1);}',
      '#rjKeynoteWelcomeOverlay.is-leaving{opacity:0;transform:scale(1.03);pointer-events:none;}',
      '#rjKeynoteWelcomeCard{position:relative;width:min(92vw,470px);border-radius:32px;padding:30px 24px 26px;text-align:center;color:#ffffff;user-select:none;background:linear-gradient(155deg,rgba(255,255,255,0.18) 0%,rgba(255,244,248,0.10) 48%,rgba(16,24,48,0.56) 100%);border:1px solid rgba(253,230,138,0.48);backdrop-filter:blur(26px) saturate(185%);-webkit-backdrop-filter:blur(26px) saturate(185%);box-shadow:0 32px 80px -20px rgba(4,8,24,0.78),inset 0 1px 1px rgba(255,255,255,0.52);}',
      '#rjKeynoteWelcomeCard .kw-word{font-size:clamp(44px,9vw,60px);font-weight:500;line-height:1;letter-spacing:-0.025em;margin:8px 0 6px;background:linear-gradient(100deg,#ffffff 0%,#fffbeb 32%,#fde68a 58%,#fbcfe8 82%,#ffffff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 20px rgba(8,12,32,0.55));}',
      '#rjKeynoteWelcomeCard .kw-skip{position:absolute;top:14px;right:16px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);border-radius:9999px;color:rgba(255,255,255,0.86);font-size:11px;font-weight:600;padding:4px 12px;cursor:pointer;}',
      '#rjKeynoteWelcomeCard .kw-skip:hover{background:rgba(255,255,255,0.24);color:#ffffff;}'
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

    var card = document.createElement('div');
    card.id = 'rjKeynoteWelcomeCard';
    card.innerHTML =
      '<button type="button" class="kw-skip" id="rjKeynoteSkipBtn">ข้าม (ปิดเสียง)</button>' +
      '<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:9999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.28);font-family:JetBrains Mono,monospace;font-size:10px;letter-spacing:.08em;color:#fef3c7;">' +
        '<span style="width:7px;height:7px;border-radius:9999px;background:#6ee7b7;box-shadow:0 0 8px #6ee7b7;"></span>' +
        '<span>ORGAN CLOUD 2.0 • E-LEARNING</span>' +
      '</div>' +
      '<div style="font-size:38px;margin-top:12px;filter:drop-shadow(0 4px 14px rgba(251,182,206,0.65));">🌸</div>' +
      '<div class="kw-word">welcome</div>' +
      '<p style="margin:4px 0 0;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:#fef3c7;font-weight:600;">RAJAVITHI HOSPITAL • STANDARD 2027</p>' +
      '<p style="margin:6px 0 16px;font-size:13px;color:rgba(255,255,255,0.92);line-height:1.5;">ระบบอีเลิร์นนิงการรับบริจาคและปลูกถ่ายอวัยวะ<br/>1 Donor Saves 8 Lives • แตะเลือกภาษาเพื่อเปิดเสียง AI อัตโนมัติ</p>' +
      '<div id="rjWelcomeCapsuleMount" style="display:flex;justify-content:center;"></div>';

    var skipBtn = card.querySelector('#rjKeynoteSkipBtn');
    if (skipBtn) {
      skipBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dismissWelcomeCard(false, currentLang, 0);
      });
    }

    var capMount = card.querySelector('#rjWelcomeCapsuleMount');
    if (capMount) {
      var welcomeCapsule = buildChampagneSplitCapsule(
        'rjWelcomeLangCapsule',
        currentLang,
        'เสียง AI ไทย',
        'English Audio',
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
      capMount.appendChild(welcomeCapsule);
    }

    welcomeOverlayEl.appendChild(card);
    document.body.appendChild(welcomeOverlayEl);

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
