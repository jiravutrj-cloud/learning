/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB 24kHz STUDIO AUDIO ENGINE (v2027.77)
 * ----------------------------------------------------------------------------
 * 1. เสียงพากย์ผู้หญิง 24kHz (Sulafat) รองรับทั้งภาษาไทย (TH) และภาษาอังกฤษ (EN)
 * 2. Dynamic Prosody Direction: รองรับคำกำกับน้ำเสียงเฉพาะประโยค (vocalDirection)
 *    และระดับความเข้มอารมณ์ (intensity) จากสมอง AI คุณฌิชาโดยตรง
 * 3. Real-Time Audio RMS Envelope (AnalyserNode -> getLiveVoiceLevel):
 *    ส่งสัญญาณความดังเสียงจริงทุกเฟรม (60 FPS) ให้ skilllab-fx-engine.js
 *    ขับลิปซิงค์แบบ Hybrid (ปิด-เปิดปากตรงจังหวะหายใจและสะอื้นเป๊ะ)
 * 4. แคช IndexedDB + Edge Audio + PCM16/WAV Decoder + Auto Silence Trim
 * ============================================================================
 */
(function (global) {
  'use strict';

  const EDGE_AUDIO_BASE = './audio/';
  const MIN_AUDIO_BYTES = 4800;

  const EMOTION_VOCAL_STYLES = {
    NEUTRAL:   'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงวัยทำงานที่สุภาพ นิ่ง และเป็นธรรมชาติ',
    SHOCK:     'พูดภาษาไทยด้วยน้ำเสียงภรรยาสาวที่กำลังช็อก ตกใจ เสียงสั่นเครือและหายใจไม่ทั่วท้องอย่างสมจริง',
    GRIEF:     'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่โศกเศร้า สะอื้นเบาๆ อ่อนล้า เปราะบางและสะเทือนใจอย่างเป็นธรรมชาติ',
    CONFUSED:  'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่สับสน กังวล และตั้งคำถามอย่างจริงจังด้วยความห่วงใยสามี',
    ANGRY:     'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่ตึงเครียด ปวดใจ และตั้งรับเพื่อปกป้องศักดิ์ศรีของสามีอย่างสมจริง',
    CALM:      'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่เริ่มสงบ ผ่อนคลาย อบอุ่น และตั้งใจรับฟังด้วยความไว้วางใจ',
    PEACEFUL:  'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่สงบ อ่อนโยน ซาบซึ้ง และเปี่ยมด้วยความเข้าใจอย่างลึกซึ้ง',
    THINKING:  'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่กำลังครุ่นคิด ชะลอจังหวะเล็กน้อยและถามด้วยความสงสัยอย่างสุภาพ',
    LISTENING: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่อ่อนโยนและตั้งใจรับฟังอย่างสงบ'
  };

  const EMOTION_VOCAL_STYLES_EN = {
    NEUTRAL:   'Speak in natural English as a calm young Thai woman.',
    SHOCK:     'Speak in natural English as a shocked, trembling young Thai woman struggling to process sudden tragic news.',
    GRIEF:     'Speak in natural English as a heartbroken young Thai woman with a fragile, softly tearful and grieving voice.',
    CONFUSED:  'Speak in natural English as an anxious, confused young Thai woman urgently asking about her husband with worry.',
    ANGRY:     'Speak in natural English as a tense, defensive young Thai woman trying to protect her husband’s dignity.',
    CALM:      'Speak in natural English as a calmer, warm young Thai woman listening thoughtfully with growing trust.',
    PEACEFUL:  'Speak in natural English as a gentle, deeply grateful young Thai woman speaking with quiet peace.',
    THINKING:  'Speak in natural English as a thoughtful young Thai woman pausing gently to ask a sincere question.',
    LISTENING: 'Speak in natural English as an attentive, gentle young Thai woman.'
  };

  function resolveVocalStyle(opts) {
    const o = opts || {};
    const lang = o.lang === 'en' ? 'en' : 'th';
    const emo = o.emotion || 'CALM';
    if (typeof o.style === 'string' && o.style.trim()) {
      return o.style.trim();
    }
    const baseMap = lang === 'en' ? EMOTION_VOCAL_STYLES_EN : EMOTION_VOCAL_STYLES;
    const baseStyle = baseMap[emo] || baseMap.CALM;
    const dir = typeof o.vocalDirection === 'string' ? o.vocalDirection.trim() : '';
    const intensity = typeof o.intensity === 'number' ? o.intensity : null;

    let intensityHint = '';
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
    if (raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46 &&
        raw[8] === 0x57 && raw[9] === 0x41 && raw[10] === 0x56 && raw[11] === 0x45) return 'audio/wav';
    if ((raw[0] === 0x49 && raw[1] === 0x44 && raw[2] === 0x33) || (raw[0] === 0xFF && (raw[1] & 0xE0) === 0xE0)) return 'audio/mpeg';
    if (raw[0] === 0x4F && raw[1] === 0x67 && raw[2] === 0x67 && raw[3] === 0x53) return 'audio/ogg';
    if (raw[4] === 0x66 && raw[5] === 0x74 && raw[6] === 0x79 && raw[7] === 0x70) return 'audio/mp4';
    return '';
  }

  function pcm16ToBlob(b64, sampleRate) {
    try {
      let clean = String(b64 || '')
        .replace(/^data:audio\/[^;]+;base64,/i, '')
        .replace(/[\r\n\s]+/g, '')
        .replace(/-/g, '+')
        .replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      const bin = global.atob(clean);
      const raw = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      if (raw.byteLength < 64) return null;
      const cMime = detectAudioMime(raw);
      if (cMime) return new Blob([raw], { type: cMime });
      const sr = sampleRate || 24000;
      const dataLen = raw.byteLength - (raw.byteLength % 2);
      const buf = new ArrayBuffer(44 + dataLen);
      const v = new DataView(buf);
      const ws = function (o, s) { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
      ws(0, 'RIFF'); v.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true);
      v.setUint16(32, 2, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, dataLen, true);
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return new Blob([buf], { type: 'audio/wav' });
    } catch (_) {
      return null;
    }
  }

  function extractTtsPayload(data, depth) {
    const d = depth || 0;
    if (!data || typeof data !== 'object' || d > 3) return { b64: '', sampleRate: 24000, err: '' };
    const errMsg = data.error
      ? String(typeof data.error === 'object' ? (data.error.message || JSON.stringify(data.error)) : data.error)
      : '';
    const directKeys = ['audioBase64', 'audio', 'audioContent', 'base64', 'audioUrl', 'data'];
    for (let i = 0; i < directKeys.length; i++) {
      const val = data[directKeys[i]];
      if (typeof val === 'string' && val.length > 64) return { b64: val, sampleRate: 24000, err: '' };
    }
    let inline = data.inlineData || null;
    if (!inline && data.candidates && data.candidates[0] && data.candidates[0].content && Array.isArray(data.candidates[0].content.parts)) {
      const found = data.candidates[0].content.parts.find(function (p) {
        return p && p.inlineData && typeof p.inlineData.data === 'string' && p.inlineData.data.length > 64;
      });
      if (found) inline = found.inlineData;
    }
    if (inline && typeof inline.data === 'string' && inline.data.length > 64) {
      const m = String(inline.mimeType || '').match(/rate=(\d+)/i);
      return { b64: inline.data, sampleRate: m && m[1] ? (parseInt(m[1], 10) || 24000) : 24000, err: '' };
    }
    const nested = ['data', 'result', 'payload', 'response'];
    for (let j = 0; j < nested.length; j++) {
      const child = data[nested[j]];
      if (child && typeof child === 'object') {
        const sub = extractTtsPayload(child, d + 1);
        if (sub.b64) return sub;
      }
    }
    return { b64: '', sampleRate: 24000, err: errMsg };
  }

  function hashTextKey(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }

  function createEngine(defaultGasUrl) {
    let ctx = null;
    let voiceIn = null;
    let analyser = null;
    let rmsFloatBuf = null;
    let rmsByteBuf = null;
    let activeSrc = null;
    let isPlayingActive = false;
    let edgeMissCount = 0;
    let lastError = '';
    const memCache = new Map();
    const bufCache = new Map();
    const inflight = new Map();

    function ensureGraph() {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        const lim = ctx.createDynamicsCompressor();
        lim.threshold.value = -14; lim.knee.value = 16; lim.ratio.value = 3.5; lim.attack.value = 0.008; lim.release.value = 0.22;
        lim.connect(ctx.destination);

        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 85;
        const warm = ctx.createBiquadFilter(); warm.type = 'lowshelf'; warm.frequency.value = 220; warm.gain.value = 1.8;
        const pres = ctx.createBiquadFilter(); pres.type = 'peaking'; pres.frequency.value = 3200; pres.Q.value = 1.0; pres.gain.value = 2.6;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 14; comp.ratio.value = 2.8; comp.attack.value = 0.006; comp.release.value = 0.16;
        const gain = ctx.createGain(); gain.gain.value = 1.12;

        // Real-Time AnalyserNode ในสายเสียงจริง (รองรับทั้ง Chrome/Safari/iOS เพื่อไม่ให้เงียบ)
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
      if (ctx.state === 'suspended') { try { ctx.resume(); } catch (_) {} }
      return ctx;
    }

    // คืนค่าระดับความดังเสียง RMS แบบเรียลไทม์ (0.00 - 1.00) เมื่อเล่นเสียง 24kHz อยู่ หรือ -1 เมื่อไม่ได้เล่นผ่าน WebAudio
    function getLiveVoiceLevel() {
      if (!isPlayingActive || !analyser) return -1;
      try {
        let sumSq = 0;
        if (typeof analyser.getFloatTimeDomainData === 'function' && rmsFloatBuf) {
          analyser.getFloatTimeDomainData(rmsFloatBuf);
          for (let i = 0; i < rmsFloatBuf.length; i++) {
            const s = rmsFloatBuf[i];
            sumSq += s * s;
          }
          return Math.min(1.0, Math.sqrt(sumSq / rmsFloatBuf.length));
        }
        if (rmsByteBuf) {
          analyser.getByteTimeDomainData(rmsByteBuf);
          for (let i = 0; i < rmsByteBuf.length; i++) {
            const s = (rmsByteBuf[i] - 128) / 128;
            sumSq += s * s;
          }
          return Math.min(1.0, Math.sqrt(sumSq / rmsByteBuf.length));
        }
      } catch (_) {}
      return -1;
    }

    function openDb() {
      return new Promise(function (resolve) {
        try {
          if (!global.indexedDB || !global.location.origin || global.location.origin === 'null') { resolve(null); return; }
        } catch (_) { resolve(null); return; }
        let done = false;
        const fin = function (v) { if (!done) { done = true; resolve(v); } };
        const tm = setTimeout(function () { fin(null); }, 400);
        try {
          const req = global.indexedDB.open('coerj_skilllab_audio_db', 1);
          req.onupgradeneeded = function (ev) {
            const db = ev.target.result;
            if (!db.objectStoreNames.contains('clips')) db.createObjectStore('clips');
          };
          req.onsuccess = function () { clearTimeout(tm); fin(req.result); };
          req.onerror = function () { clearTimeout(tm); fin(null); };
          req.onblocked = function () { clearTimeout(tm); fin(null); };
        } catch (_) { clearTimeout(tm); fin(null); }
      });
    }

    async function idbGet(key) {
      if (memCache.has(key)) return memCache.get(key);
      const db = await openDb();
      if (!db) return null;
      return new Promise(function (resolve) {
        let done = false;
        const fin = function (v) { if (!done) { done = true; resolve(v); } };
        const tm = setTimeout(function () { fin(null); }, 380);
        try {
          const req = db.transaction('clips', 'readonly').objectStore('clips').get(key);
          req.onsuccess = function () {
            clearTimeout(tm);
            const b = req.result instanceof Blob && req.result.size >= MIN_AUDIO_BYTES ? req.result : null;
            if (b) memCache.set(key, b);
            fin(b);
          };
          req.onerror = function () { clearTimeout(tm); fin(null); };
        } catch (_) { clearTimeout(tm); fin(null); }
      });
    }

    async function idbPut(key, blob) {
      if (!(blob instanceof Blob) || blob.size < MIN_AUDIO_BYTES) return;
      memCache.set(key, blob);
      const db = await openDb();
      if (!db) return;
      try { db.transaction('clips', 'readwrite').objectStore('clips').put(blob, key); } catch (_) {}
    }

    async function tryFetchEdge(edgeFile) {
      if (!global.__RJ_IS_REAL_HOST || !edgeFile || edgeMissCount >= 2) return null;
      const exts = ['.wav', '.mp3'];
      for (let i = 0; i < exts.length; i++) {
        const url = EDGE_AUDIO_BASE + edgeFile + exts[i] + '?v=202777';
        const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 2200) : null;
        try {
          const res = await fetch(url, { cache: 'force-cache', signal: ctrl ? ctrl.signal : undefined });
          if (tm) clearTimeout(tm);
          if (!res.ok || String(res.headers.get('content-type') || '').toLowerCase().includes('text/html')) continue;
          const blob = await res.blob();
          if (blob && blob.size >= MIN_AUDIO_BYTES) { edgeMissCount = 0; return blob; }
        } catch (_) { if (tm) clearTimeout(tm); }
      }
      edgeMissCount += 1;
      return null;
    }

    function fetchClip(text, opts, gasUrl) {
      const cleanText = String(text || '').trim();
      if (!cleanText) return Promise.resolve(null);
      const o = opts || {};
      const style = resolveVocalStyle(o);
      const styleHash = o.vocalDirection ? ('_' + hashTextKey(style).slice(0, 5)) : '';
      const cacheKey = 'nicha_v4_' + (o.cacheTag || (hashTextKey(cleanText) + styleHash));
      if (memCache.has(cacheKey)) return Promise.resolve(memCache.get(cacheKey));
      if (inflight.has(cacheKey)) return inflight.get(cacheKey);

      const job = (async function () {
        try {
          if (o.edgeFile) {
            const edge = await tryFetchEdge(o.edgeFile);
            if (edge) { memCache.set(cacheKey, edge); return edge; }
          }
          const cached = await idbGet(cacheKey);
          if (cached) return cached;

          const endpoint = gasUrl || defaultGasUrl;
          if (!endpoint) return null;

          const attempts = [
            { d: 0, body: { action: 'callGeminiTTS', text: cleanText, style: style, voiceName: 'Sulafat' } },
            { d: 850, body: { action: 'callGeminiTTS', text: cleanText, voiceName: 'Sulafat' } }
          ];
          for (let i = 0; i < attempts.length; i++) {
            const att = attempts[i];
            if (att.d > 0) await new Promise(function (r) { setTimeout(r, att.d); });
            const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
            const tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 16000) : null;
            try {
              const res = await fetch(endpoint, {
                method: 'POST', redirect: 'follow',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(att.body),
                signal: ctrl ? ctrl.signal : undefined
              });
              if (tm) clearTimeout(tm);
              if (!res.ok) { lastError = 'GAS HTTP ' + res.status; continue; }
              const ex = extractTtsPayload(JSON.parse((await res.text()) || '{}'));
              if (ex.b64) {
                const blob = pcm16ToBlob(ex.b64, ex.sampleRate);
                if (blob && blob.size >= MIN_AUDIO_BYTES) { lastError = ''; idbPut(cacheKey, blob); return blob; }
              } else if (ex.err) {
                lastError = ex.err;
              }
            } catch (e) {
              if (tm) clearTimeout(tm);
              lastError = e && e.name === 'AbortError' ? 'Timeout' : 'Network';
            }
          }
          return null;
        } finally {
          inflight.delete(cacheKey);
        }
      })();
      inflight.set(cacheKey, job);
      return job;
    }

    async function decodeAndTrim(blob, cacheKey) {
      if (cacheKey && bufCache.has(cacheKey)) return bufCache.get(cacheKey);
      const c = ensureGraph();
      if (!c || !blob || blob.size < MIN_AUDIO_BYTES) return null;
      try {
        const ab = await blob.arrayBuffer();
        const v = new DataView(ab);
        let buf = null;
        if (ab.byteLength > 44 && v.getUint32(0, false) === 0x52494646 && v.getUint32(8, false) === 0x57415645) {
          let off = 12, ch = 1, sr = 24000, bps = 16, fmt = 1, dOff = -1, dSz = 0;
          while (off + 8 <= ab.byteLength) {
            const id = v.getUint32(off, false), sz = v.getUint32(off + 4, true);
            if (id === 0x666D7420) {
              fmt = v.getUint16(off + 8, true);
              ch = Math.max(1, v.getUint16(off + 10, true));
              sr = Math.max(8000, v.getUint32(off + 12, true));
              bps = v.getUint16(off + 22, true);
            } else if (id === 0x64617461) {
              dOff = off + 8;
              const rem = ab.byteLength - dOff;
              dSz = (sz === 0 || sz === 0xFFFFFFFF) ? rem : Math.min(sz, rem);
              break;
            }
            off += 8 + sz + (sz % 2);
          }
          if (fmt === 1 && bps === 16 && dOff >= 0 && dSz >= 4) {
            const frames = Math.floor(dSz / (ch * 2));
            buf = c.createBuffer(ch, frames, sr);
            for (let ci = 0; ci < ch; ci++) {
              const out = buf.getChannelData(ci);
              for (let i = 0; i < frames; i++) {
                const s = v.getInt16(dOff + i * ch * 2 + ci * 2, true);
                out[i] = s < 0 ? s / 32768 : s / 32767;
              }
            }
          }
        }
        if (!buf) {
          buf = await new Promise(function (resolve) {
            try {
              const p = c.decodeAudioData(ab.slice(0), function (d) { resolve(d); }, function () { resolve(null); });
              if (p && typeof p.then === 'function') p.then(resolve).catch(function () { resolve(null); });
            } catch (_) { resolve(null); }
          });
        }
        if (!buf || buf.duration < 0.25) return null;

        const ch0 = buf.getChannelData(0), sr = buf.sampleRate;
        let st = 0, en = ch0.length - 1;
        while (st < ch0.length && Math.abs(ch0[st]) < 0.0055) st++;
        while (en > st && Math.abs(ch0[en]) < 0.0055) en--;
        const safeSt = Math.max(0, st - Math.floor(sr * 0.025));
        const safeEn = Math.min(ch0.length - 1, en + Math.floor(sr * 0.05));
        const nLen = safeEn - safeSt + 1;
        if (nLen > Math.floor(sr * 0.25) && nLen < ch0.length - Math.floor(sr * 0.08)) {
          const tr = c.createBuffer(buf.numberOfChannels, nLen, sr);
          const fLen = Math.min(Math.floor(sr * 0.01), Math.floor(nLen * 0.15));
          for (let ci = 0; ci < buf.numberOfChannels; ci++) {
            const src = buf.getChannelData(ci), dst = tr.getChannelData(ci);
            for (let i = 0; i < nLen; i++) {
              let val = src[safeSt + i];
              if (i < fLen) val *= (i / fLen);
              else if (i >= nLen - fLen) val *= ((nLen - 1 - i) / fLen);
              dst[i] = val;
            }
          }
          buf = tr;
        }
        if (cacheKey) bufCache.set(cacheKey, buf);
        return buf;
      } catch (_) {
        return null;
      }
    }

    function stopActive() {
      isPlayingActive = false;
      if (activeSrc) {
        try { activeSrc.onended = null; activeSrc.stop(); activeSrc.disconnect(); } catch (_) {}
        activeSrc = null;
      }
    }

    async function playBuffer(buf) {
      const c = ensureGraph();
      if (!c || !voiceIn || !buf) return false;
      if (c.state !== 'running') { try { await c.resume(); } catch (_) {} }
      stopActive();
      return new Promise(function (resolve) {
        try {
          const src = c.createBufferSource();
          src.buffer = buf;
          src.connect(voiceIn);
          activeSrc = src;
          isPlayingActive = true;
          const finish = function () {
            if (activeSrc === src) {
              activeSrc = null;
              isPlayingActive = false;
            }
            resolve(true);
          };
          const guard = setTimeout(finish, Math.ceil(buf.duration * 1000) + 1000);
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

    return {
      unlock: ensureGraph,
      fetchClip: fetchClip,
      decodeAndTrim: decodeAndTrim,
      playBuffer: playBuffer,
      stopActive: stopActive,
      getLiveVoiceLevel: getLiveVoiceLevel,
      isPlaying: function () { return isPlayingActive; },
      getLastError: function () { return lastError; }
    };
  }

  global.RJCLOUD_SKILLLAB_AUDIO = {
    version: '2027.77',
    MIN_AUDIO_BYTES: MIN_AUDIO_BYTES,
    EMOTION_VOCAL_STYLES: EMOTION_VOCAL_STYLES,
    EMOTION_VOCAL_STYLES_EN: EMOTION_VOCAL_STYLES_EN,
    resolveVocalStyle: resolveVocalStyle,
    hashTextKey: hashTextKey,
    createEngine: createEngine
  };
})(typeof window !== 'undefined' ? window : globalThis);
