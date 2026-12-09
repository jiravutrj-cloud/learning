/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB 24kHz STUDIO AUDIO ENGINE (v2027.99)
 * ----------------------------------------------------------------------------
 * 1. Strict Studio AI Voice Only (Sulafat 24kHz TH/EN) — ปิดเสียงหุ่นยนต์เบราว์เซอร์ 100%
 * 2. Cloudflare Worker First Enforcement:
 *    - จัดลำดับให้ Cloudflare Worker (organ-cloud-api.jiravut-rj.workers.dev) เป็นอันดับ 1 เสมอ
 *      แม้เครื่องมือถือจะเคยบันทึก URL เก่า (script.google.com) ค้างไว้ใน localStorage
 *    - ตรวจจับ HTTP 429 / โควต้าเต็ม แม้ Google Apps Script จะห่อส่งกลับมาในสถานะ HTTP 200
 *    - แสดงสรุปสาเหตุ Error แยกชัดเจนทั้ง Cloudflare Worker และ Apps Script สำรอง
 * 3. Gemini 3.8 TTS Schema + 3-Tier Direct Backup Key Failover
 * 4. Static 24kHz Edge Audio Fallback (./audio/skilllab-step-*.wav, skilllab-prop-*.wav)
 * 5. Broadcast Vocal Chain + Air Shelf 9.5kHz + Zero-Hang <audio> WAV Fallback + 60 FPS Lip-Sync
 * ============================================================================
 */
(function (global) {
  'use strict';

  var EDGE_AUDIO_BASE = './audio/';
  var EDGE_AUDIO_VER = '202799';
  var MIN_AUDIO_BYTES = 4800;
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_GAS_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  // ถอด gemini-2.5-flash-preview-tts ออกก่อนปลดระวาง 18 ธ.ค. 2026
  var DIRECT_TTS_MODELS = [
    'gemini-3.8-flash-tts',
    'gemini-3.8-flash-lite-tts'
  ];
  var SILENT_UNLOCK_WAV =
    'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  var EMOTION_VOCAL_STYLES = {
    NEUTRAL: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงวัยทำงานที่สุภาพ นิ่ง และเป็นธรรมชาติ',
    SHOCK: 'พูดภาษาไทยด้วยน้ำเสียงภรรยาสาวที่กำลังช็อก ตกใจ เสียงสั่นเครือและหายใจไม่ทั่วท้องอย่างสมจริง',
    GRIEF: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่โศกเศร้า สะอื้นเบาๆ อ่อนล้า เปราะบางและสะเทือนใจอย่างเป็นธรรมชาติ',
    CONFUSED: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่สับสน กังวล และตั้งคำถามอย่างจริงจังด้วยความห่วงใยสามี',
    ANGRY: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่ตึงเครียด ปวดใจ และตั้งรับเพื่อปกป้องศักดิ์ศรีของสามีอย่างสมจริง',
    CALM: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่เริ่มสงบ ผ่อนคลาย อบอุ่น และตั้งใจรับฟังด้วยความไว้วางใจ',
    PEACEFUL: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่สงบ อ่อนโยน ซาบซึ้ง และเปี่ยมด้วยความเข้าใจอย่างลึกซึ้ง',
    THINKING: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่กำลังครุ่นคิด ชะลอจังหวะเล็กน้อยและถามด้วยความสงสัยอย่างสุภาพ',
    LISTENING: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่อ่อนโยนและตั้งใจรับฟังอย่างสงบ'
  };

  var EMOTION_VOCAL_STYLES_EN = {
    NEUTRAL: 'Speak in natural English as a calm young Thai woman.',
    SHOCK: 'Speak in natural English as a shocked, trembling young Thai woman struggling to process sudden tragic news.',
    GRIEF: 'Speak in natural English as a heartbroken young Thai woman with a fragile, softly tearful and grieving voice.',
    CONFUSED: 'Speak in natural English as an anxious, confused young Thai woman urgently asking about her husband with worry.',
    ANGRY: 'Speak in natural English as a tense, defensive young Thai woman trying to protect her husband’s dignity.',
    CALM: 'Speak in natural English as a calmer, warm young Thai woman listening thoughtfully with growing trust.',
    PEACEFUL: 'Speak in natural English as a gentle, deeply grateful young Thai woman speaking with quiet peace.',
    THINKING: 'Speak in natural English as a thoughtful young Thai woman pausing gently to ask a sincere question.',
    LISTENING: 'Speak in natural English as an attentive, gentle young Thai woman.'
  };

  function cancelBrowserRobotSpeech() {
    try {
      if (global.speechSynthesis && typeof global.speechSynthesis.cancel === 'function') {
        global.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  function isRealWebHost() {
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

  function isWorkerEndpoint(url) {
    var s = String(url || '').toLowerCase();
    return s.indexOf('workers.dev') !== -1 || s.indexOf('api.coerj.com') !== -1;
  }

  function isAppsScriptEndpoint(url) {
    return String(url || '').toLowerCase().indexOf('script.google.com') !== -1;
  }

  function resolveVocalStyle(opts) {
    var o = opts || {};
    var lang = o.lang === 'en' ? 'en' : 'th';
    var emo = o.emotion || 'CALM';
    if (typeof o.style === 'string' && o.style.trim()) {
      return o.style.trim();
    }
    var baseMap = lang === 'en' ? EMOTION_VOCAL_STYLES_EN : EMOTION_VOCAL_STYLES;
    var baseStyle = baseMap[emo] || baseMap.CALM;
    var dir = typeof o.vocalDirection === 'string' ? o.vocalDirection.trim() : '';
    var intensity = typeof o.intensity === 'number' ? o.intensity : null;

    var intensityHint = '';
    if (intensity !== null) {
      if (lang === 'en') {
        if (intensity >= 0.85) intensityHint = ' Deliver with deeply felt emotional intensity.';
        else if (intensity <= 0.45) intensityHint = ' Keep the emotional tone subtle and restrained.';
      } else {
        if (intensity >= 0.85) intensityHint = ' ถ่ายทอดอารมณ์อย่างเข้มข้นสะเทือนใจแต่ยังฟังชัดเจน';
        else if (intensity <= 0.45) intensityHint = ' ถ่ายทอดอารมณ์อย่างนุ่มนวลและเก็บความรู้สึกไว้พอประมาณ';
      }
    }

    if (dir) {
      if (lang === 'en') {
        return 'Speak in natural English as a young Thai woman (Nicha). ' + dir + intensityHint;
      }
      return 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิง (คุณฌิชา): ' + dir + intensityHint;
    }
    return baseStyle + intensityHint;
  }

  function detectAudioMime(raw) {
    if (!raw || raw.length < 12) return '';
    if (
      raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46 &&
      raw[8] === 0x57 && raw[9] === 0x41 && raw[10] === 0x56 && raw[11] === 0x45
    ) {
      return 'audio/wav';
    }
    if ((raw[0] === 0x49 && raw[1] === 0x44 && raw[2] === 0x33) || (raw[0] === 0xff && (raw[1] & 0xe0) === 0xe0)) {
      return 'audio/mpeg';
    }
    if (raw[0] === 0x4f && raw[1] === 0x67 && raw[2] === 0x67 && raw[3] === 0x53) return 'audio/ogg';
    if (raw[4] === 0x66 && raw[5] === 0x74 && raw[6] === 0x79 && raw[7] === 0x70) return 'audio/mp4';
    return '';
  }

  function pcm16ToBlob(b64, sampleRate) {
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
      var cMime = detectAudioMime(raw);
      if (cMime) return new Blob([raw], { type: cMime });
      var sr = sampleRate || 24000;
      var dataLen = raw.byteLength - (raw.byteLength % 2);
      var buf = new ArrayBuffer(44 + dataLen);
      var v = new DataView(buf);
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
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return new Blob([buf], { type: 'audio/wav' });
    } catch (_) {
      return null;
    }
  }

  function encodeAudioBufferToWavBlob(audioBuf) {
    if (!audioBuf) return null;
    try {
      var samples = audioBuf.getChannelData(0);
      var sr = audioBuf.sampleRate || 24000;
      var dataLen = samples.length * 2;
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
      for (var i = 0; i < samples.length; i++) {
        var s = Math.max(-1, Math.min(1, samples[i]));
        v.setInt16(44 + i * 2, s < 0 ? Math.round(s * 32768) : Math.round(s * 32767), true);
      }
      return new Blob([out], { type: 'audio/wav' });
    } catch (_) {
      return null;
    }
  }

  function extractTtsPayload(data, depth) {
    var d = depth || 0;
    if (!data || typeof data !== 'object' || d > 3) return { b64: '', sampleRate: 24000, err: '' };
    var errMsg = data.error
      ? String(typeof data.error === 'object' ? (data.error.message || JSON.stringify(data.error)) : data.error)
      : '';
    var directKeys = ['audioBase64', 'audio', 'audioContent', 'base64', 'audioUrl', 'data'];
    for (var i = 0; i < directKeys.length; i++) {
      var val = data[directKeys[i]];
      if (typeof val === 'string' && val.length > 64) return { b64: val, sampleRate: 24000, err: '' };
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
        return p && p.inlineData && typeof p.inlineData.data === 'string' && p.inlineData.data.length > 64;
      });
      if (found) inline = found.inlineData;
    }
    if (inline && typeof inline.data === 'string' && inline.data.length > 64) {
      var m = String(inline.mimeType || '').match(/rate=(\d+)/i);
      return { b64: inline.data, sampleRate: m && m[1] ? (parseInt(m[1], 10) || 24000) : 24000, err: '' };
    }
    var nested = ['data', 'result', 'payload', 'response'];
    for (var j = 0; j < nested.length; j++) {
      var child = data[nested[j]];
      if (child && typeof child === 'object') {
        var sub = extractTtsPayload(child, d + 1);
        if (sub.b64) return sub;
      }
    }
    return { b64: '', sampleRate: 24000, err: errMsg };
  }

  function hashTextKey(str) {
    var h = 2166136261;
    var s = String(str || '');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  /**
   * บังคับลำดับปลายทางให้ Cloudflare Worker ขึ้นเป็นอันดับ 1 เสมอ
   * แก้ปัญหามือถือ/เครื่องเก่าที่เคยบันทึก script.google.com ค้างไว้ใน localStorage
   */
  function resolveEndpointChain(gasUrl, defaultGasUrl) {
    var workerList = [];
    var otherList = [];
    var gasList = [];

    var pushUnique = function (u) {
      var clean = String(u || '').trim();
      if (!clean || !/^https?:\/\//i.test(clean)) return;
      if (isWorkerEndpoint(clean)) {
        if (workerList.indexOf(clean) === -1) workerList.push(clean);
      } else if (isAppsScriptEndpoint(clean)) {
        if (gasList.indexOf(clean) === -1) gasList.push(clean);
      } else {
        if (otherList.indexOf(clean) === -1) otherList.push(clean);
      }
    };

    pushUnique(gasUrl);
    pushUnique(defaultGasUrl);
    try {
      if (global.localStorage) {
        pushUnique(global.localStorage.getItem('rjcloud_gas_url'));
      }
    } catch (_) {}
    try {
      var core = global.RJCLOUD_CORE || global.RJLearningCore;
      if (core && typeof core.getResolvedConfig === 'function') {
        var cfg = core.getResolvedConfig();
        pushUnique(cfg.gatewayUrl);
        pushUnique(cfg.appsScriptUrl);
        pushUnique(cfg.legacyAppsScriptUrl);
      }
    } catch (_) {}
    pushUnique(DEFAULT_WORKER_URL);
    pushUnique(LEGACY_GAS_URL);

    return workerList.concat(otherList, gasList);
  }

  function sleepMs(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  // ตรวจจับทั้ง 429 จริง และ 429 ที่ Google Apps Script ห่อกลับมาใน HTTP 200
  function isRateLimitError(httpStatus, errText) {
    if (httpStatus === 429) return true;
    var s = String(errText || '').toLowerCase();
    return (
      s.indexOf('429') !== -1 ||
      s.indexOf('resource_exhausted') !== -1 ||
      s.indexOf('too many requests') !== -1 ||
      s.indexOf('quota') !== -1
    );
  }

  function isDailyQuotaError(errText) {
    var s = String(errText || '').toLowerCase();
    return (
      s.indexOf('per day') !== -1 ||
      s.indexOf('perday') !== -1 ||
      s.indexOf('daily') !== -1 ||
      s.indexOf('limit: 0') !== -1 ||
      s.indexOf('exceeded your current quota') !== -1 ||
      s.indexOf('check your plan') !== -1 ||
      s.indexOf('quota exceeded for metric') !== -1
    );
  }

  function createEngine(defaultGasUrl) {
    var ctx = null;
    var voiceIn = null;
    var analyser = null;
    var rmsFloatBuf = null;
    var rmsByteBuf = null;
    var activeSrc = null;

    var fallbackAudioEl = null;
    var fallbackObjUrl = null;
    var fallbackActiveBuf = null;

    var isPlayingActive = false;
    var isLoadingActive = false;
    var edgeMissMap = {};
    var lastError = '';
    var lastStatus = '';
    var lastModel = '';
    var lastCacheStatus = '';
    var fetchAbortSeq = 0;
    var memCache = new Map();
    var bufCache = new Map();
    var inflight = new Map();
    var bufToBlobMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
    var gestureUnlockBound = false;

    function ensureFallbackAudioEl() {
      if (!fallbackAudioEl && typeof Audio !== 'undefined') {
        try {
          var el = new Audio();
          el.playsInline = true;
          el.setAttribute('playsinline', '');
          el.preload = 'auto';
          fallbackAudioEl = el;
        } catch (_) {}
      }
      return fallbackAudioEl;
    }

    function ensureGraph() {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        var lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -14;
        lim.knee.value = 16;
        lim.ratio.value = 3.5;
        lim.attack.value = 0.008;
        lim.release.value = 0.22;
        lim.connect(ctx.destination);

        var hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 85;
        var warm = ctx.createBiquadFilter();
        warm.type = 'lowshelf';
        warm.frequency.value = 220;
        warm.gain.value = 1.8;
        var pres = ctx.createBiquadFilter();
        pres.type = 'peaking';
        pres.frequency.value = 3200;
        pres.Q.value = 1.0;
        pres.gain.value = 2.4;
        var air = ctx.createBiquadFilter();
        air.type = 'highshelf';
        air.frequency.value = 9500;
        air.gain.value = 2.0;
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.knee.value = 14;
        comp.ratio.value = 2.8;
        comp.attack.value = 0.006;
        comp.release.value = 0.16;
        var gain = ctx.createGain();
        gain.gain.value = 1.14;

        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.22;
        rmsFloatBuf = new Float32Array(analyser.fftSize);
        rmsByteBuf = new Uint8Array(analyser.fftSize);

        hp.connect(warm);
        warm.connect(pres);
        pres.connect(air);
        air.connect(comp);
        comp.connect(gain);
        gain.connect(analyser);
        analyser.connect(lim);
        voiceIn = hp;
      }
      if (ctx.state === 'suspended') {
        try {
          ctx.resume();
        } catch (_) {}
      }

      var el = ensureFallbackAudioEl();
      if (el && el.paused && !el.src) {
        try {
          el.muted = true;
          el.src = SILENT_UNLOCK_WAV;
          var p = el.play();
          if (p && typeof p.then === 'function') {
            p.then(function () {
              try {
                el.pause();
                el.currentTime = 0;
                el.removeAttribute('src');
              } catch (_) {}
              el.muted = false;
            }).catch(function () {
              el.muted = false;
            });
          } else {
            el.muted = false;
          }
        } catch (_) {}
      }
      return ctx;
    }

    function bindAutoGestureUnlock() {
      if (gestureUnlockBound || !global.addEventListener) return;
      gestureUnlockBound = true;
      var onFirstInteract = function () {
        ensureGraph();
        if (ctx && ctx.state === 'running') {
          try {
            global.removeEventListener('pointerdown', onFirstInteract);
            global.removeEventListener('touchstart', onFirstInteract);
            global.removeEventListener('keydown', onFirstInteract);
          } catch (_) {}
        }
      };
      try {
        global.addEventListener('pointerdown', onFirstInteract, { passive: true });
        global.addEventListener('touchstart', onFirstInteract, { passive: true });
        global.addEventListener('keydown', onFirstInteract, { passive: true });
      } catch (_) {}
    }
    bindAutoGestureUnlock();

    function getLiveVoiceLevel() {
      if (!isPlayingActive) return -1;

      if (activeSrc && analyser) {
        try {
          var sumSq = 0;
          if (typeof analyser.getFloatTimeDomainData === 'function' && rmsFloatBuf) {
            analyser.getFloatTimeDomainData(rmsFloatBuf);
            for (var i = 0; i < rmsFloatBuf.length; i++) {
              var s = rmsFloatBuf[i];
              sumSq += s * s;
            }
            return Math.min(1.0, Math.sqrt(sumSq / rmsFloatBuf.length));
          }
          if (rmsByteBuf) {
            analyser.getByteTimeDomainData(rmsByteBuf);
            for (var j = 0; j < rmsByteBuf.length; j++) {
              var sb = (rmsByteBuf[j] - 128) / 128;
              sumSq += sb * sb;
            }
            return Math.min(1.0, Math.sqrt(sumSq / rmsByteBuf.length));
          }
        } catch (_) {}
      }

      if (fallbackAudioEl && fallbackActiveBuf && !fallbackAudioEl.paused) {
        try {
          var ch = fallbackActiveBuf.getChannelData(0);
          var sr = fallbackActiveBuf.sampleRate || 24000;
          var idx = Math.floor((fallbackAudioEl.currentTime || 0) * sr);
          var win = 256;
          if (idx >= 0 && idx < ch.length) {
            var sq = 0;
            var cnt = 0;
            for (var k = idx; k < idx + win && k < ch.length; k++) {
              var sv = ch[k];
              sq += sv * sv;
              cnt += 1;
            }
            if (cnt > 0) return Math.min(1.0, Math.sqrt(sq / cnt));
          }
        } catch (_) {}
      }
      return -1;
    }

    function openDb() {
      return new Promise(function (resolve) {
        try {
          if (!global.indexedDB || !global.location.origin || global.location.origin === 'null') {
            resolve(null);
            return;
          }
        } catch (_) {
          resolve(null);
          return;
        }
        var done = false;
        var fin = function (v) {
          if (!done) {
            done = true;
            resolve(v);
          }
        };
        var tm = setTimeout(function () {
          fin(null);
        }, 450);
        try {
          var req = global.indexedDB.open('coerj_skilllab_audio_db', 1);
          req.onupgradeneeded = function (ev) {
            var db = ev.target.result;
            if (!db.objectStoreNames.contains('clips')) db.createObjectStore('clips');
          };
          req.onsuccess = function () {
            clearTimeout(tm);
            fin(req.result);
          };
          req.onerror = function () {
            clearTimeout(tm);
            fin(null);
          };
          req.onblocked = function () {
            clearTimeout(tm);
            fin(null);
          };
        } catch (_) {
          clearTimeout(tm);
          fin(null);
        }
      });
    }

    async function idbGet(key) {
      if (memCache.has(key)) return memCache.get(key);
      var db = await openDb();
      if (!db) return null;
      return new Promise(function (resolve) {
        var done = false;
        var fin = function (v) {
          if (!done) {
            done = true;
            resolve(v);
          }
        };
        var tm = setTimeout(function () {
          fin(null);
        }, 450);
        try {
          var tx = db.transaction('clips', 'readonly');
          var req = tx.objectStore('clips').get(key);
          req.onsuccess = function () {
            clearTimeout(tm);
            var b = req.result;
            if (b instanceof Blob && b.size >= MIN_AUDIO_BYTES) {
              memCache.set(key, b);
              fin(b);
            } else {
              fin(null);
            }
          };
          req.onerror = function () {
            clearTimeout(tm);
            fin(null);
          };
        } catch (_) {
          clearTimeout(tm);
          fin(null);
        }
      });
    }

    function idbPut(key, blob) {
      if (!blob || blob.size < MIN_AUDIO_BYTES) return;
      memCache.set(key, blob);
      openDb().then(function (db) {
        if (!db) return;
        try {
          db.transaction('clips', 'readwrite').objectStore('clips').put(blob, key);
        } catch (_) {}
      });
    }

    async function tryFetchEdge(edgeFile, lang) {
      if (!edgeFile || !isRealWebHost()) return null;
      var suffix = lang === 'en' && !/-en$/i.test(edgeFile) ? '-en' : '';
      var candidates = suffix ? [edgeFile + suffix, edgeFile] : [edgeFile];
      for (var i = 0; i < candidates.length; i++) {
        var name = candidates[i];
        if (edgeMissMap[name]) continue;
        var url = EDGE_AUDIO_BASE + name + '.wav?v=' + EDGE_AUDIO_VER;
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl
          ? setTimeout(function () {
              try {
                ctrl.abort();
              } catch (_) {}
            }, 3800)
          : null;
        try {
          var res = await fetch(url, { signal: ctrl ? ctrl.signal : undefined });
          if (tm) clearTimeout(tm);
          if (res.ok) {
            var blob = await res.blob();
            if (blob && blob.size >= MIN_AUDIO_BYTES) return blob;
          }
          edgeMissMap[name] = true;
        } catch (_) {
          if (tm) clearTimeout(tm);
        }
      }
      return null;
    }

    async function decodeAndTrim(blob, cacheKey) {
      if (cacheKey && bufCache.has(cacheKey)) return bufCache.get(cacheKey);
      var c = ensureGraph();
      if (!c || !blob) return null;
      try {
        var ab = await blob.arrayBuffer();
        if (!ab || ab.byteLength < 64) return null;
        var decoded = null;

        // ถอดรหัส PCM16 WAV โดยตรงก่อน (รองรับ Safari/iOS ได้เสถียรกว่า)
        try {
          var v = new DataView(ab);
          if (ab.byteLength > 44 && v.getUint32(0, false) === 0x52494646 && v.getUint32(8, false) === 0x57415645) {
            var off = 12, ch = 1, sr = 24000, bps = 16, fmt = 1, dOff = -1, dSz = 0;
            while (off + 8 <= ab.byteLength) {
              var cid = v.getUint32(off, false);
              var csz = v.getUint32(off + 4, true);
              if (cid === 0x666d7420) {
                fmt = v.getUint16(off + 8, true);
                ch = Math.max(1, v.getUint16(off + 10, true));
                sr = Math.max(8000, v.getUint32(off + 12, true));
                bps = v.getUint16(off + 22, true);
              } else if (cid === 0x64617461) {
                dOff = off + 8;
                var rem = ab.byteLength - dOff;
                dSz = csz === 0 || csz === 0xffffffff ? rem : Math.min(csz, rem);
                break;
              }
              off += 8 + csz + (csz % 2);
            }
            if (fmt === 1 && bps === 16 && dOff >= 0 && dSz >= 4) {
              var frames = Math.floor(dSz / (ch * 2));
              var rawBuf = c.createBuffer(ch, frames, sr);
              for (var ci = 0; ci < ch; ci++) {
                var outCh = rawBuf.getChannelData(ci);
                for (var fi = 0; fi < frames; fi++) {
                  var smp = v.getInt16(dOff + fi * ch * 2 + ci * 2, true);
                  outCh[fi] = smp < 0 ? smp / 32768 : smp / 32767;
                }
              }
              decoded = rawBuf;
            }
          }
        } catch (_) {}

        if (!decoded) {
          decoded = await new Promise(function (resolve) {
            try {
              var p = c.decodeAudioData(ab.slice(0), function (d) { resolve(d); }, function () { resolve(null); });
              if (p && typeof p.then === 'function') p.then(resolve).catch(function () { resolve(null); });
            } catch (_) {
              resolve(null);
            }
          });
        }
        if (!decoded || decoded.duration < 0.1) return null;

        // ตัดช่วงเงียบหัว-ท้ายเบาๆ พร้อม fade-in/out กันเสียงคลิก
        var srOut = decoded.sampleRate || 24000;
        var srcData = decoded.getChannelData(0);
        var st = 0;
        while (st < srcData.length && Math.abs(srcData[st]) < 0.005) st++;
        var en = srcData.length - 1;
        while (en > st && Math.abs(srcData[en]) < 0.005) en--;
        var safeSt = Math.max(0, st - Math.floor(srOut * 0.025));
        var safeEn = Math.min(srcData.length - 1, en + Math.floor(srOut * 0.055));
        var finalBuf = decoded;
        if (safeEn - safeSt + 1 >= Math.floor(srOut * 0.25)) {
          var len = safeEn - safeSt + 1;
          finalBuf = c.createBuffer(1, len, srOut);
          var dst = finalBuf.getChannelData(0);
          var fade = Math.min(Math.floor(srOut * 0.012), Math.floor(len * 0.1));
          for (var i = 0; i < len; i++) {
            var val = srcData[safeSt + i];
            if (i < fade) val *= i / fade;
            else if (i >= len - fade) val *= (len - 1 - i) / fade;
            dst[i] = val;
          }
        }

        if (bufToBlobMap) {
          try { bufToBlobMap.set(finalBuf, blob); } catch (_) {}
        }
        if (cacheKey) bufCache.set(cacheKey, finalBuf);
        return finalBuf;
      } catch (_) {
        return null;
      }
    }

    async function requestDirectGeminiOnce(apiKeyRaw, cleanText, voiceName, style) {
      var keyList = String(apiKeyRaw || '')
        .split(/[\s,;]+/)
        .map(function (k) { return k.trim(); })
        .filter(function (k) { return k.length >= 16; });
      if (keyList.length === 0) {
        return { ok: false, status: 400, err: 'No valid Backup API Key', dailyExhausted: false };
      }

      var lastErr = 'Direct Gemini failed';
      var lastHttp = 0;
      var dailyFlag = false;
      var startK = keyList.length > 1 ? Math.floor(Math.random() * keyList.length) : 0;

      for (var mIdx = 0; mIdx < DIRECT_TTS_MODELS.length; mIdx++) {
        var model = DIRECT_TTS_MODELS[mIdx];
        var isGemini38 = /^gemini-3\./i.test(model);
        var url =
          'https://generativelanguage.googleapis.com/v1beta/models/' +
          encodeURIComponent(model) +
          ':generateContent';

        var part = { text: cleanText };
        if (isGemini38 && style) {
          part.speech_metadata = { style: style };
        }

        var buildPayload = function (usePart) {
          return {
            contents: [{ role: 'user', parts: [usePart] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName || 'Sulafat' } }
              }
            }
          };
        };

        for (var kOff = 0; kOff < keyList.length; kOff++) {
          var kIdx = (startK + kOff) % keyList.length;
          var apiKey = keyList[kIdx];
          var slotTag = keyList.length > 1 ? ('Key ' + (kIdx + 1) + '/' + keyList.length) : 'BackupKey';

          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var tm = ctrl
            ? setTimeout(function () {
                try { ctrl.abort(); } catch (_) {}
              }, 20000)
            : null;

          try {
            var res = await fetch(url, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
              },
              body: JSON.stringify(buildPayload(part)),
              signal: ctrl ? ctrl.signal : undefined
            });
            if (tm) clearTimeout(tm);

            if (!res.ok && res.status === 400 && isGemini38 && style) {
              res = await fetch(url, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'x-goog-api-key': apiKey
                },
                body: JSON.stringify(buildPayload({ text: cleanText }))
              });
            }

            lastHttp = res.status;
            var txt = await res.text();
            var data = {};
            try { data = JSON.parse(txt || '{}'); } catch (_) {}
            var ex = extractTtsPayload(data);

            if (res.ok && ex.b64) {
              var blob = pcm16ToBlob(ex.b64, ex.sampleRate);
              if (blob && blob.size >= MIN_AUDIO_BYTES) {
                return {
                  ok: true,
                  blob: blob,
                  status: res.status,
                  model: model + ' • ' + slotTag,
                  cacheStatus: 'DIRECT',
                  source: 'Direct Backup Key'
                };
              }
            }

            var errDetail = ex.err || 'Direct HTTP ' + res.status;
            lastErr = model + ' (' + slotTag + '): HTTP ' + res.status + (ex.err ? ' (' + ex.err.slice(0, 72) + ')' : '');
            if (isRateLimitError(res.status, errDetail) && isDailyQuotaError(errDetail)) {
              dailyFlag = true;
            }
            if (res.status === 404 || res.status === 400) break;
          } catch (e) {
            if (tm) clearTimeout(tm);
            lastErr = model + ' (' + slotTag + '): ' + (e && e.name === 'AbortError' ? 'Timeout' : 'Network/CORS');
          }
        }
      }

      return {
        ok: false,
        status: lastHttp,
        err: lastErr,
        dailyExhausted: dailyFlag
      };
    }

    async function requestGatewayOnce(endpoint, bodyPayload) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = ctrl
        ? setTimeout(function () {
            try {
              ctrl.abort();
            } catch (_) {}
          }, 20000)
        : null;
      try {
        var res = await fetch(endpoint, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(bodyPayload),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        var hdrModel = (res.headers && res.headers.get && res.headers.get('X-Gemini-Model')) || '';
        var hdrCache = (res.headers && res.headers.get && res.headers.get('X-Edge-Cache')) || '';
        var hdrSlot = (res.headers && res.headers.get && res.headers.get('X-Key-Slot')) || '';
        var txt = await res.text();
        var data = {};
        try {
          data = JSON.parse(txt || '{}');
        } catch (_) {}
        var ex = extractTtsPayload(data);
        var resolvedModel = String(hdrModel || data.model || '').trim();
        var resolvedSlot = String(hdrSlot || data.keySlot || '').trim();
        if (res.ok && ex.b64) {
          var blob = pcm16ToBlob(ex.b64, ex.sampleRate);
          if (blob && blob.size >= MIN_AUDIO_BYTES) {
            return {
              ok: true,
              blob: blob,
              status: res.status,
              model: resolvedModel || '24kHz Studio TTS',
              keySlot: resolvedSlot,
              cacheStatus: hdrCache || 'MISS'
            };
          }
        }
        var rawErr = ex.err || (data && data.message) || '';
        var rateLimited = isRateLimitError(res.status, rawErr);
        var dailyOut = rateLimited && isDailyQuotaError(rawErr);
        var effectiveStatus = rateLimited ? 429 : res.status;
        return {
          ok: false,
          status: effectiveStatus,
          model: resolvedModel,
          keySlot: resolvedSlot,
          err: 'HTTP ' + effectiveStatus + (rawErr ? ' (' + String(rawErr).slice(0, 95) + ')' : ''),
          rateLimited: rateLimited,
          dailyExhausted: dailyOut
        };
      } catch (e) {
        if (tm) clearTimeout(tm);
        return {
          ok: false,
          status: 0,
          model: '',
          keySlot: '',
          err: e && e.name === 'AbortError' ? 'Timeout (20s)' : 'Network / CORS',
          rateLimited: false,
          dailyExhausted: false
        };
      }
    }

    function fetchClip(text, opts, gasUrl) {
      cancelBrowserRobotSpeech();
      var cleanText = String(text || '').trim();
      if (!cleanText) return Promise.resolve(null);
      var o = opts || {};
      var lang = o.lang === 'en' ? 'en' : 'th';
      var voiceName = o.voiceName || 'Sulafat';
      var useStyle = o.useStylePrompt === true && o.cleanTextOnly !== true;
      var style = useStyle ? resolveVocalStyle(o) : '';
      var styleHash = style ? '_' + hashTextKey(style).slice(0, 5) : '';
      var cacheKey = 'nicha_v8_' + lang + '_' + (o.cacheTag || hashTextKey(cleanText) + styleHash);
      if (memCache.has(cacheKey)) {
        lastModel = 'RAM Cache (24kHz)';
        lastCacheStatus = 'HIT';
        return Promise.resolve(memCache.get(cacheKey));
      }
      if (inflight.has(cacheKey)) return inflight.get(cacheKey);

      var mySeq = fetchAbortSeq;
      var notify = function (msg) {
        lastStatus = msg;
        if (typeof o.onStatus === 'function') {
          try {
            o.onStatus(msg);
          } catch (_) {}
        }
      };

      var job = (async function () {
        isLoadingActive = true;
        var errNotes = [];
        try {
          // 1. ดึงไฟล์เสียง 24kHz สำเร็จรูปจากโฟลเดอร์ ./audio/ ใน GitHub ก่อนเสมอ (0.05 วิ • 0 บาท)
          var primaryEdgeName = o.edgeFile || o.fallbackEdgeFile || '';
          if (primaryEdgeName) {
            notify('กำลังเปิดไฟล์เสียงคุณฌิชาจากคลัง ./audio/...');
            var edge = await tryFetchEdge(primaryEdgeName, lang);
            if (edge) {
              memCache.set(cacheKey, edge);
              lastError = '';
              lastModel = 'GitHub Static WAV (./audio/)';
              lastCacheStatus = 'LOCAL';
              return edge;
            }
          }

          if (o.fallbackEdgeFile && o.fallbackEdgeFile !== primaryEdgeName) {
            var edgeFb = await tryFetchEdge(o.fallbackEdgeFile, lang);
            if (edgeFb) {
              memCache.set(cacheKey, edgeFb);
              lastError = '';
              lastModel = 'GitHub Static WAV (./audio/)';
              lastCacheStatus = 'LOCAL';
              return edgeFb;
            }
          }

          // โหมด Static-Only (ไม่สร้างเสียงสด 100%): หยุดทันที ไม่ยิง API Live TTS
          if (o.staticOnly === true) {
            var expectedSuffix = lang === 'en' && primaryEdgeName && !/-en$/i.test(primaryEdgeName) ? '-en' : '';
            var expectedFile = primaryEdgeName ? (primaryEdgeName + expectedSuffix + '.wav') : 'skilllab-step-1.wav';
            lastError = isRealWebHost()
              ? ('ยังไม่พบไฟล์ ./audio/' + expectedFile + ' ใน GitHub (โหมดใช้ไฟล์เสียงสำเร็จรูปเท่านั้น)')
              : ('โหมดทดสอบ Canvas: อัปโหลดไฟล์ ./audio/' + expectedFile + ' ขึ้น GitHub เพื่อเล่นเสียงทันที');
            return null;
          }

          var cached = await idbGet(cacheKey);
          if (cached) {
            lastError = '';
            lastModel = 'IndexedDB Cache (24kHz)';
            lastCacheStatus = 'HIT';
            return cached;
          }

          // 2. Backup Direct Key (ถ้าตั้งค่าไว้ใน ⚙️)
          var backupKey = '';
          try {
            backupKey = String(o.directApiKey || (global.localStorage && global.localStorage.getItem('rjcloud_tts_direct_key')) || '').trim();
          } catch (_) {}
          if (backupKey) {
            notify('กำลังสร้างเสียง 24kHz ผ่าน Backup API Key (Gemini 3.8)...');
            var directRes = await requestDirectGeminiOnce(backupKey, cleanText, voiceName, style);
            if (directRes.ok && directRes.blob) {
              lastError = '';
              lastModel = directRes.model || 'gemini-3.8-flash-tts';
              lastCacheStatus = 'DIRECT';
              idbPut(cacheKey, directRes.blob);
              return directRes.blob;
            }
            errNotes.push('BackupKey: ' + (directRes.err || 'failed'));
          }

          // 3. ลำดับเกตเวย์: Cloudflare Worker อันดับ 1 เสมอ -> Apps Script สำรอง
          var endpoints = resolveEndpointChain(gasUrl, defaultGasUrl);
          if (endpoints.length === 0) {
            lastError = 'ยังไม่ได้ตั้งค่า Gateway URL';
            return null;
          }

          var deadEndpoints = {};
          var retryDelays = [0, 7000, 14000];

          for (var round = 0; round < retryDelays.length; round++) {
            if (fetchAbortSeq !== mySeq) return null;
            if (retryDelays[round] > 0) {
              var remainSec = Math.round(retryDelays[round] / 1000);
              while (remainSec > 0) {
                if (fetchAbortSeq !== mySeq) return null;
                notify('ติดโควต้า 429 ชั่วคราว • รอคิวเสียง AI (' + remainSec + ' วิ)...');
                await sleepMs(1000);
                remainSec -= 1;
              }
            }

            var payload = {
              action: 'callGeminiTTS',
              text: cleanText,
              style: round === 0 ? style : '',
              voiceName: voiceName
            };

            var anyRpmLimit = false;
            var anyTransient = false;
            var activeCount = 0;

            for (var ei = 0; ei < endpoints.length; ei++) {
              if (fetchAbortSeq !== mySeq) return null;
              var ep = endpoints[ei];
              if (deadEndpoints[ep]) continue;
              activeCount += 1;

              var epLabel = isWorkerEndpoint(ep) ? 'Cloudflare Worker' : 'Apps Script สำรอง';
              notify('กำลังโหลดเสียง 24kHz (' + epLabel + ')...');

              var res = await requestGatewayOnce(ep, payload);
              if (res.ok && res.blob) {
                lastError = '';
                lastModel = (res.model || epLabel) + (res.keySlot ? ' • ' + res.keySlot : '');
                lastCacheStatus = res.cacheStatus || 'MISS';
                idbPut(cacheKey, res.blob);
                return res.blob;
              }

              var note = epLabel + ': ' + (res.err || 'TTS failed');
              if (errNotes.indexOf(note) === -1) errNotes.push(note);

              if (res.dailyExhausted) {
                deadEndpoints[ep] = true;
                continue;
              }
              if (res.rateLimited) {
                anyRpmLimit = true;
              } else if (res.status === 503 || res.status === 504 || res.status === 0) {
                anyTransient = true;
              } else if (res.status === 400 || res.status === 401 || res.status === 403 || res.status === 404) {
                deadEndpoints[ep] = true;
              }
            }

            if (activeCount === 0 || (!anyRpmLimit && !anyTransient)) {
              break;
            }
          }

          // 4. หาก API สร้างสดไม่สำเร็จ (เช่น โควต้าเต็ม) ให้ลองดึงไฟล์เสียง 24kHz สำรองจาก ./audio/ (ไม่ใช้เสียงหุ่นยนต์)
          if (o.fallbackEdgeFile && o.fallbackEdgeFile !== o.edgeFile) {
            var fbEdge = await tryFetchEdge(o.fallbackEdgeFile, lang);
            if (fbEdge) {
              lastError = '';
              lastModel = 'Edge Static Fallback (24kHz)';
              lastCacheStatus = 'LOCAL';
              return fbEdge;
            }
          }

          lastError = errNotes.join(' | ') || 'ไม่สามารถโหลดเสียง AI 24kHz ได้';
          return null;
        } finally {
          isLoadingActive = false;
          inflight.delete(cacheKey);
        }
      })();

      inflight.set(cacheKey, job);
      return job;
    }

    async function testGateway(gasUrl) {
      var report = [];

      var backupKey = '';
      try {
        backupKey = String((global.localStorage && global.localStorage.getItem('rjcloud_tts_direct_key')) || '').trim();
      } catch (_) {}
      if (backupKey) {
        var tKey = Date.now();
        var rk = await requestDirectGeminiOnce(backupKey, 'สวัสดีค่ะ', 'Sulafat', '');
        report.push({
          name: 'Backup Direct Key',
          ok: rk.ok,
          status: rk.status,
          model: rk.model || '',
          ms: ((Date.now() - tKey) / 1000).toFixed(1) + 's',
          detail: rk.ok ? ('ปกติ • ' + (rk.model || '24kHz WAV')) : (rk.err || 'ล้มเหลว')
        });
      }

      var endpoints = resolveEndpointChain(gasUrl, defaultGasUrl);
      for (var i = 0; i < endpoints.length; i++) {
        var ep = endpoints[i];
        var name = isWorkerEndpoint(ep) ? 'Cloudflare Worker' : 'Apps Script';
        var t0 = Date.now();
        var r = await requestGatewayOnce(ep, {
          action: 'callGeminiTTS',
          text: 'สวัสดีค่ะ',
          style: '',
          voiceName: 'Sulafat'
        });
        var dt = ((Date.now() - t0) / 1000).toFixed(1) + 's';
        var okDetail =
          'ปกติ • ' +
          (r.model || '24kHz WAV') +
          (r.keySlot ? ' (' + r.keySlot + ')' : '') +
          (r.cacheStatus === 'HIT' ? ' [Edge HIT]' : '');
        report.push({
          name: name,
          ok: r.ok,
          status: r.status,
          model: r.model || '',
          keySlot: r.keySlot || '',
          cacheStatus: r.cacheStatus || '',
          ms: dt,
          detail: r.ok ? okDetail : (r.err || 'ล้มเหลว')
        });
        if (r.ok) break;
      }
      return report;
    }

    async function testKeyPool(gasUrl, checkTts) {
      var endpoints = resolveEndpointChain(gasUrl, defaultGasUrl);
      var workerEp = endpoints.find(isWorkerEndpoint) || DEFAULT_WORKER_URL;
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = ctrl
        ? setTimeout(function () {
            try { ctrl.abort(); } catch (_) {}
          }, 22000)
        : null;
      try {
        var res = await fetch(workerEp, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'testKeyPool', checkTts: Boolean(checkTts) }),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        var data = JSON.parse((await res.text()) || '{}');
        if (data && Array.isArray(data.results)) {
          return data;
        }
        return { ok: false, keyPoolSize: 0, healthyCount: 0, results: [], error: data.error || 'Worker เวอร์ชันเดิมยังไม่รองรับ testKeyPool (กรุณา Deploy v2027.99)' };
      } catch (e) {
        if (tm) clearTimeout(tm);
        return { ok: false, keyPoolSize: 0, healthyCount: 0, results: [], error: (e && e.message) || 'เชื่อมต่อ Worker ไม่สำเร็จ' };
      }
    }

    function stopActive() {
      fetchAbortSeq += 1;
      cancelBrowserRobotSpeech();
      isPlayingActive = false;
      fallbackActiveBuf = null;
      if (activeSrc) {
        try {
          activeSrc.onended = null;
          activeSrc.stop();
          activeSrc.disconnect();
        } catch (_) {}
        activeSrc = null;
      }
      if (fallbackAudioEl) {
        try {
          fallbackAudioEl.onended = null;
          fallbackAudioEl.onerror = null;
          fallbackAudioEl.pause();
          fallbackAudioEl.currentTime = 0;
        } catch (_) {}
      }
      if (fallbackObjUrl) {
        try {
          URL.revokeObjectURL(fallbackObjUrl);
        } catch (_) {}
        fallbackObjUrl = null;
      }
    }

    function playViaHtmlAudioFallback(blob, audioBuf) {
      var el = ensureFallbackAudioEl();
      if (!el || !blob) return Promise.resolve(false);
      stopActive();
      return new Promise(function (resolve) {
        try {
          var url = URL.createObjectURL(blob);
          fallbackObjUrl = url;
          fallbackActiveBuf = audioBuf || null;
          el.muted = false;
          el.src = url;
          isPlayingActive = true;

          var done = false;
          var finish = function (ok) {
            if (done) return;
            done = true;
            isPlayingActive = false;
            fallbackActiveBuf = null;
            if (fallbackObjUrl === url) {
              try {
                URL.revokeObjectURL(url);
              } catch (_) {}
              fallbackObjUrl = null;
            }
            resolve(ok);
          };

          var maxMs = audioBuf && audioBuf.duration ? Math.ceil(audioBuf.duration * 1000) + 1800 : 45000;
          var guard = setTimeout(function () {
            finish(true);
          }, maxMs);

          el.onended = function () {
            clearTimeout(guard);
            finish(true);
          };
          el.onerror = function () {
            clearTimeout(guard);
            finish(false);
          };

          try {
            el.load();
          } catch (_) {}
          var p = el.play();
          if (p && typeof p.catch === 'function') {
            p.catch(function () {
              clearTimeout(guard);
              finish(false);
            });
          }
        } catch (_) {
          isPlayingActive = false;
          fallbackActiveBuf = null;
          resolve(false);
        }
      });
    }

    async function playBuffer(buf) {
      cancelBrowserRobotSpeech();
      var c = ensureGraph();
      if (!buf) return false;

      if (c && c.state !== 'running') {
        await new Promise(function (resolve) {
          var done = false;
          var fin = function () {
            if (!done) {
              done = true;
              resolve();
            }
          };
          var tm = setTimeout(fin, 450);
          try {
            var p = c.resume();
            if (p && typeof p.then === 'function') {
              p.then(function () {
                clearTimeout(tm);
                fin();
              }).catch(function () {
                clearTimeout(tm);
                fin();
              });
            } else {
              clearTimeout(tm);
              fin();
            }
          } catch (_) {
            clearTimeout(tm);
            fin();
          }
        });
      }

      if (!c || !voiceIn || c.state !== 'running') {
        var fallbackBlob = (bufToBlobMap && bufToBlobMap.get(buf)) || encodeAudioBufferToWavBlob(buf);
        if (fallbackBlob) {
          return playViaHtmlAudioFallback(fallbackBlob, buf);
        }
        return false;
      }

      stopActive();
      return new Promise(function (resolve) {
        try {
          var src = c.createBufferSource();
          src.buffer = buf;
          src.connect(voiceIn);
          activeSrc = src;
          isPlayingActive = true;
          var done = false;
          var finish = function () {
            if (done) return;
            done = true;
            if (activeSrc === src) {
              activeSrc = null;
              isPlayingActive = false;
            }
            resolve(true);
          };
          var guard = setTimeout(finish, Math.ceil(buf.duration * 1000) + 1200);
          src.onended = function () {
            clearTimeout(guard);
            finish();
          };
          src.start(0);
        } catch (_) {
          isPlayingActive = false;
          resolve(false);
        }
      });
    }

    async function speakStrictStudio(text, opts, gasUrl) {
      cancelBrowserRobotSpeech();
      var o = opts || {};
      var blob = await fetchClip(text, o, gasUrl);
      if (!blob) return { ok: false, error: lastError || 'Studio audio unavailable' };
      var buf = await decodeAndTrim(blob, o.cacheTag || hashTextKey(text));
      if (buf) {
        var played = await playBuffer(buf);
        return { ok: played, durationSec: buf.duration, error: played ? '' : 'Playback blocked' };
      }
      var playedDirect = await playViaHtmlAudioFallback(blob, null);
      return { ok: playedDirect, durationSec: 0, error: playedDirect ? '' : 'Playback blocked' };
    }

    return {
      unlock: ensureGraph,
      fetchClip: fetchClip,
      decodeAndTrim: decodeAndTrim,
      playBuffer: playBuffer,
      playBlobFallback: playViaHtmlAudioFallback,
      speakStrictStudio: speakStrictStudio,
      testGateway: testGateway,
      testKeyPool: testKeyPool,
      stopActive: stopActive,
      getLiveVoiceLevel: getLiveVoiceLevel,
      isPlaying: function () {
        return isPlayingActive;
      },
      isLoading: function () {
        return isLoadingActive;
      },
      getLastStatus: function () {
        return lastStatus;
      },
      getLastError: function () {
        return lastError;
      },
      getLastModel: function () {
        return lastModel;
      },
      getLastCacheStatus: function () {
        return lastCacheStatus;
      }
    };
  }

  global.RJCLOUD_SKILLLAB_AUDIO = {
    version: '2027.101',
    MIN_AUDIO_BYTES: MIN_AUDIO_BYTES,
    DIRECT_TTS_MODELS: DIRECT_TTS_MODELS,
    EMOTION_VOCAL_STYLES: EMOTION_VOCAL_STYLES,
    EMOTION_VOCAL_STYLES_EN: EMOTION_VOCAL_STYLES_EN,
    resolveVocalStyle: resolveVocalStyle,
    hashTextKey: hashTextKey,
    cancelBrowserRobotSpeech: cancelBrowserRobotSpeech,
    createEngine: createEngine
  };
})(typeof window !== 'undefined' ? window : globalThis);
