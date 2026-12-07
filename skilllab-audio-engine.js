/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB 24kHz STUDIO AUDIO ENGINE (v2027.94)
 * ----------------------------------------------------------------------------
 * 1. Strict Studio AI Voice Only (Sulafat 24kHz TH/EN) — ปิดเสียงหุ่นยนต์เบราว์เซอร์ 100%
 * 2. Patient AI Loader & Dual-Gateway Auto-Failover:
 *    - ลำดับความเร็วสูงสุด: ./audio/*.wav (Edge) -> IndexedDB Cache ->
 *      Cloudflare Worker Edge Gateway -> Google Apps Script (สำรองอัตโนมัติ)
 *    - ขยาย Timeout เป็น 32 วิ/รอบ และรอคูลดาวน์อัตโนมัติเมื่อเจอ HTTP 429
 *      เพื่อให้รอจน AI โหลดเสียงจริงเสร็จแล้วค่อยพูดอย่างสมบูรณ์ที่สุด
 * 3. Zero-Hang Autoplay & Mobile Unlock + <audio> WAV Fallback:
 *    - ปลดล็อก WebAudio อัตโนมัติตั้งแต่การแตะหน้าจอครั้งแรก พร้อมตัวกันค้าง 450ms
 *    - หาก AudioContext ถูกเบราว์เซอร์พักระหว่างรอโหลด จะสลับเล่นไฟล์ WAV 24kHz
 *      ผ่าน <audio playsinline> พร้อมคำนวณระดับเสียง RMS จาก PCM โดยตรงให้ลิปซิงค์ 60 FPS ยังทำงานเป๊ะ
 * 4. Real-Time Audio RMS Envelope (getLiveVoiceLevel) สำหรับขับลิปซิงค์คุณฌิชา 3 มิติ
 * ============================================================================
 */
(function (global) {
  'use strict';

  var EDGE_AUDIO_BASE = './audio/';
  var EDGE_AUDIO_VER = '202794';
  var MIN_AUDIO_BYTES = 4800;
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_GAS_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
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

  // สั่งยกเลิกเสียงหุ่นยนต์ของเบราว์เซอร์ทุกครั้ง เพื่อคงคุณภาพเสียงสตูดิโอ 24kHz เท่านั้น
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

  function resolveEndpointChain(gasUrl, defaultGasUrl) {
    var list = [];
    var pushUnique = function (u) {
      var clean = String(u || '').trim();
      if (clean && /^https?:\/\//i.test(clean) && list.indexOf(clean) === -1) {
        list.push(clean);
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
    return list;
  }

  function sleepMs(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  function createEngine(defaultGasUrl) {
    var ctx = null;
    var voiceIn = null;
    var analyser = null;
    var rmsFloatBuf = null;
    var rmsByteBuf = null;
    var activeSrc = null;

    // สำรองเล่นไฟล์ 24kHz WAV ผ่าน <audio> กรณี WebAudio AudioContext ถูกเบราว์เซอร์พักระหว่างรอโหลด AI
    var fallbackAudioEl = null;
    var fallbackObjUrl = null;
    var fallbackActiveBuf = null;

    var isPlayingActive = false;
    var isLoadingActive = false;
    var edgeMissCount = 0;
    var lastError = '';
    var lastStatus = '';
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
        pres.gain.value = 2.6;
        var comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18;
        comp.knee.value = 14;
        comp.ratio.value = 2.8;
        comp.attack.value = 0.006;
        comp.release.value = 0.16;
        var gain = ctx.createGain();
        gain.gain.value = 1.12;

        // Real-Time AnalyserNode ในสายเสียงจริง (60 FPS Lip-Sync)
        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.22;
        rmsFloatBuf = new Float32Array(analyser.fftSize);
        rmsByteBuf = new Uint8Array(analyser.fftSize);

        hp.connect(warm);
        warm.connect(pres);
        pres.connect(comp);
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

      // ปลดล็อก <audio> element ไปพร้อมกันในจังหวะผู้ใช้แตะหน้าจอ (รองรับ Safari / iOS)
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

    // ผูกตัวปลดล็อกเสียงอัตโนมัติตั้งแต่การคลิกหรือแตะหน้าจอครั้งแรก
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

    // คืนค่าระดับความดังเสียง RMS แบบเรียลไทม์ (0.00 - 1.00) ทั้งโหมด WebAudio และโหมด <audio> WAV Fallback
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

      // คำนวณ RMS จาก PCM จริงของ AudioBuffer ตามเวลาปัจจุบันของ <audio> (ลิปซิงค์ตรงจังหวะเสียงพูด 100%)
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
        }, 420);
        try {
          var req = db.transaction('clips', 'readonly').objectStore('clips').get(key);
          req.onsuccess = function () {
            clearTimeout(tm);
            var b = req.result instanceof Blob && req.result.size >= MIN_AUDIO_BYTES ? req.result : null;
            if (b) memCache.set(key, b);
            fin(b);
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

    async function idbPut(key, blob) {
      if (!(blob instanceof Blob) || blob.size < MIN_AUDIO_BYTES) return;
      memCache.set(key, blob);
      var db = await openDb();
      if (!db) return;
      try {
        db.transaction('clips', 'readwrite').objectStore('clips').put(blob, key);
      } catch (_) {}
    }

    // โหลดไฟล์เสียงที่สร้างไว้ล่วงหน้าในโฟลเดอร์ ./audio/ (รองรับทั้งไฟล์ไทยและไฟล์ -en.wav)
    async function tryFetchEdge(edgeFile, lang) {
      if (!isRealWebHost() || !edgeFile || edgeMissCount >= 4) return null;
      var cleanEdge = String(edgeFile).replace(/\.(wav|mp3)$/i, '').trim();
      var candidates = [];
      if (lang === 'en' && !/-en$/i.test(cleanEdge)) {
        candidates.push(cleanEdge + '-en');
      }
      candidates.push(cleanEdge);

      var exts = ['.wav', '.mp3'];
      for (var ci = 0; ci < candidates.length; ci++) {
        for (var ei = 0; ei < exts.length; ei++) {
          var url = EDGE_AUDIO_BASE + candidates[ci] + exts[ei] + '?v=' + EDGE_AUDIO_VER;
          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var tm = ctrl
            ? setTimeout(function () {
                try {
                  ctrl.abort();
                } catch (_) {}
              }, 3200)
            : null;
          try {
            var res = await fetch(url, { cache: 'default', signal: ctrl ? ctrl.signal : undefined });
            if (tm) clearTimeout(tm);
            if (!res.ok || String(res.headers.get('content-type') || '').toLowerCase().indexOf('text/html') !== -1) {
              continue;
            }
            var blob = await res.blob();
            if (blob && blob.size >= MIN_AUDIO_BYTES) {
              edgeMissCount = 0;
              return blob;
            }
          } catch (_) {
            if (tm) clearTimeout(tm);
          }
        }
      }
      edgeMissCount += 1;
      return null;
    }

    // เรียก API สังเคราะห์เสียง 24kHz จาก 1 ปลายทาง (Timeout 32 วิ เพื่อให้รอจน AI สร้างเสร็จจริง)
    async function requestGatewayOnce(endpoint, bodyPayload) {
      var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var tm = ctrl
        ? setTimeout(function () {
            try {
              ctrl.abort();
            } catch (_) {}
          }, 32000)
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
        var txt = await res.text();
        var data = {};
        try {
          data = JSON.parse(txt || '{}');
        } catch (_) {}
        var ex = extractTtsPayload(data);
        if (res.ok && ex.b64) {
          var blob = pcm16ToBlob(ex.b64, ex.sampleRate);
          if (blob && blob.size >= MIN_AUDIO_BYTES) {
            return { ok: true, blob: blob, status: res.status };
          }
        }
        return {
          ok: false,
          status: res.status,
          err: ex.err || 'Gateway HTTP ' + res.status
        };
      } catch (e) {
        if (tm) clearTimeout(tm);
        return {
          ok: false,
          status: 0,
          err: e && e.name === 'AbortError' ? 'Timeout' : 'Network'
        };
      }
    }

    /**
     * ดึงไฟล์เสียง AI 24kHz แบบอดทน (รอจนโหลดเสร็จจริง ไม่ยอมแพ้ง่ายและไม่ตกไปเสียงหุ่นยนต์)
     * - ลำดับ: RAM Cache -> Edge ./audio/ -> IndexedDB -> Cloudflare Worker -> Apps Script สำรอง
     * - หากติด 429 (ลิมิตต่อนาที) จะสลับปลายทางสำรองก่อน แล้วพักคูลดาวน์ 6s -> 12s -> 18s อัตโนมัติ
     */
    function fetchClip(text, opts, gasUrl) {
      cancelBrowserRobotSpeech();
      var cleanText = String(text || '').trim();
      if (!cleanText) return Promise.resolve(null);
      var o = opts || {};
      var lang = o.lang === 'en' ? 'en' : 'th';
      var style = resolveVocalStyle(o);
      var styleHash = o.vocalDirection ? '_' + hashTextKey(style).slice(0, 5) : '';
      var cacheKey = 'nicha_v5_' + lang + '_' + (o.cacheTag || hashTextKey(cleanText) + styleHash);
      if (memCache.has(cacheKey)) return Promise.resolve(memCache.get(cacheKey));
      if (inflight.has(cacheKey)) return inflight.get(cacheKey);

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
        try {
          if (o.edgeFile) {
            notify('กำลังโหลดเสียงสตูดิโอ...');
            var edge = await tryFetchEdge(o.edgeFile, lang);
            if (edge) {
              memCache.set(cacheKey, edge);
              lastError = '';
              return edge;
            }
          }

          var cached = await idbGet(cacheKey);
          if (cached) {
            lastError = '';
            return cached;
          }

          var endpoints = resolveEndpointChain(gasUrl, defaultGasUrl);
          if (endpoints.length === 0) {
            lastError = 'No TTS gateway configured';
            return null;
          }

          // รอบที่ 0: ยิงทันทีด้วยเสียงสื่ออารมณ์ | รอบที่ 1–3: พักคูลดาวน์กรณี 429 และใช้บทพูดล้วน Clean Text
          var retryDelays = [0, 5500, 11000, 16000];
          for (var round = 0; round < retryDelays.length; round++) {
            if (retryDelays[round] > 0) {
              notify('กำลังรอคิวเสียง AI คุณฌิชา (' + Math.round(retryDelays[round] / 1000) + ' วิ)...');
              await sleepMs(retryDelays[round]);
            }

            var useCleanTextOnly = round >= 1 || o.cleanTextOnly === true;
            var payload = {
              action: 'callGeminiTTS',
              text: cleanText,
              style: useCleanTextOnly ? '' : style,
              voiceName: o.voiceName || 'Sulafat'
            };

            var hitRateLimit = false;
            for (var ei = 0; ei < endpoints.length; ei++) {
              notify(
                round === 0
                  ? 'กำลังสร้างเสียง AI คุณฌิชา 24kHz...'
                  : 'กำลังลองเชื่อมต่อเสียง AI อีกรอบ...'
              );
              var res = await requestGatewayOnce(endpoints[ei], payload);
              if (res.ok && res.blob) {
                lastError = '';
                idbPut(cacheKey, res.blob);
                return res.blob;
              }
              lastError = res.err || 'TTS failed';
              if (res.status === 429) hitRateLimit = true;

              // หากส่งพร้อม style แล้วติด 400 ให้ลองส่งเฉพาะบทพูดล้วนทันทีบนปลายทางเดิม
              if (res.status === 400 && payload.style) {
                var cleanRetry = await requestGatewayOnce(endpoints[ei], {
                  action: 'callGeminiTTS',
                  text: cleanText,
                  style: '',
                  voiceName: o.voiceName || 'Sulafat'
                });
                if (cleanRetry.ok && cleanRetry.blob) {
                  lastError = '';
                  idbPut(cacheKey, cleanRetry.blob);
                  return cleanRetry.blob;
                }
              }
            }

            // หากไม่ใช่ 429/503/Timeout/Network และลองครบ 2 รอบแล้ว ให้หยุดรอ
            if (!hitRateLimit && round >= 1 && lastError.indexOf('Timeout') === -1 && lastError.indexOf('Network') === -1) {
              break;
            }
          }
          return null;
        } finally {
          isLoadingActive = false;
          inflight.delete(cacheKey);
        }
      })();

      inflight.set(cacheKey, job);
      return job;
    }

    async function decodeAndTrim(blob, cacheKey) {
      if (cacheKey && bufCache.has(cacheKey)) return bufCache.get(cacheKey);
      var c = ensureGraph();
      if (!c || !blob || blob.size < MIN_AUDIO_BYTES) return null;
      try {
        var ab = await blob.arrayBuffer();
        var v = new DataView(ab);
        var buf = null;
        if (ab.byteLength > 44 && v.getUint32(0, false) === 0x52494646 && v.getUint32(8, false) === 0x57415645) {
          var off = 12, ch = 1, sr = 24000, bps = 16, fmt = 1, dOff = -1, dSz = 0;
          while (off + 8 <= ab.byteLength) {
            var id = v.getUint32(off, false);
            var sz = v.getUint32(off + 4, true);
            if (id === 0x666d7420) {
              fmt = v.getUint16(off + 8, true);
              ch = Math.max(1, v.getUint16(off + 10, true));
              sr = Math.max(8000, v.getUint32(off + 12, true));
              bps = v.getUint16(off + 22, true);
            } else if (id === 0x64617461) {
              dOff = off + 8;
              var rem = ab.byteLength - dOff;
              dSz = sz === 0 || sz === 0xffffffff ? rem : Math.min(sz, rem);
              break;
            }
            off += 8 + sz + (sz % 2);
          }
          if (fmt === 1 && bps === 16 && dOff >= 0 && dSz >= 4) {
            var frames = Math.floor(dSz / (ch * 2));
            buf = c.createBuffer(ch, frames, sr);
            for (var ci = 0; ci < ch; ci++) {
              var out = buf.getChannelData(ci);
              for (var i = 0; i < frames; i++) {
                var s = v.getInt16(dOff + i * ch * 2 + ci * 2, true);
                out[i] = s < 0 ? s / 32768 : s / 32767;
              }
            }
          }
        }
        if (!buf) {
          buf = await new Promise(function (resolve) {
            try {
              var p = c.decodeAudioData(
                ab.slice(0),
                function (d) {
                  resolve(d);
                },
                function () {
                  resolve(null);
                }
              );
              if (p && typeof p.then === 'function') {
                p.then(resolve).catch(function () {
                  resolve(null);
                });
              }
            } catch (_) {
              resolve(null);
            }
          });
        }
        if (!buf || buf.duration < 0.2) return null;

        var ch0 = buf.getChannelData(0);
        var bufSr = buf.sampleRate;
        var st = 0;
        var en = ch0.length - 1;
        while (st < ch0.length && Math.abs(ch0[st]) < 0.0055) st++;
        while (en > st && Math.abs(ch0[en]) < 0.0055) en--;
        var safeSt = Math.max(0, st - Math.floor(bufSr * 0.025));
        var safeEn = Math.min(ch0.length - 1, en + Math.floor(bufSr * 0.05));
        var nLen = safeEn - safeSt + 1;
        if (nLen > Math.floor(bufSr * 0.25) && nLen < ch0.length - Math.floor(bufSr * 0.08)) {
          var tr = c.createBuffer(buf.numberOfChannels, nLen, bufSr);
          var fLen = Math.min(Math.floor(bufSr * 0.01), Math.floor(nLen * 0.15));
          for (var cIdx = 0; cIdx < buf.numberOfChannels; cIdx++) {
            var srcArr = buf.getChannelData(cIdx);
            var dstArr = tr.getChannelData(cIdx);
            for (var k = 0; k < nLen; k++) {
              var val = srcArr[safeSt + k];
              if (k < fLen) val *= k / fLen;
              else if (k >= nLen - fLen) val *= (nLen - 1 - k) / fLen;
              dstArr[k] = val;
            }
          }
          buf = tr;
        }
        if (bufToBlobMap) bufToBlobMap.set(buf, blob);
        if (cacheKey) bufCache.set(cacheKey, buf);
        return buf;
      } catch (_) {
        return null;
      }
    }

    function stopActive() {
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

      // พยายามปลุก AudioContext โดยมีตัวกันค้าง 450ms (ป้องกัน iOS/Chrome ค้างตลอดกาล)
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

      // หาก WebAudio ถูกเบราว์เซอร์พักไว้ ให้เล่นไฟล์ 24kHz WAV เดิมผ่าน <audio> แทน (ไม่ใช้เสียงหุ่นยนต์!)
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

    /**
     * โหมดมาตรฐานใหม่: รอจน AI โหลดเสียง 24kHz เสร็จสมบูรณ์ก่อนแล้วค่อยเล่น (ห้ามใช้เสียงหุ่นยนต์เบราว์เซอร์)
     */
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
      }
    };
  }

  global.RJCLOUD_SKILLLAB_AUDIO = {
    version: '2027.94',
    MIN_AUDIO_BYTES: MIN_AUDIO_BYTES,
    EMOTION_VOCAL_STYLES: EMOTION_VOCAL_STYLES,
    EMOTION_VOCAL_STYLES_EN: EMOTION_VOCAL_STYLES_EN,
    resolveVocalStyle: resolveVocalStyle,
    hashTextKey: hashTextKey,
    cancelBrowserRobotSpeech: cancelBrowserRobotSpeech,
    createEngine: createEngine
  };
})(typeof window !== 'undefined' ? window : globalThis);
