/* ============================================================================
 * organ cloud 2.0 — e-Learning Keynote Launch Audio & Dawn Symphony Module
 * File: keynote-launch.js (Drop-in Production Module for learn.coerj.com)
 * Version: 2027.48-bilingual-studio-24khz
 * Public Export: window.RJCLOUD_KEYNOTE
 * Fixes:
 *   1. Locks Studio 24kHz Female Voice ("Sulafat") across all 6 segments (1/6..6/6)
 *   2. Bilingual Flow: Thai (1/6..3/6 ending with "ขอบคุณค่ะ") -> English (4/6..6/6)
 *   3. Eliminates silent drop after 1/6 via WebAudio AudioBufferSourceNode on
 *      unlocked AudioContext + Quota-Safe Single-Lookahead + Backoff Retries
 *   4. Hybrid Edge Audio (./audio/keynote-1..6.wav -> 0.05s) + IndexedDB/RAM + Live TTS
 *   5. Binary PCM16/WAV Magic-Byte Guard + Auto Silence Trim + Vocal EQ + Sidechain Ducking
 *   6. Auto-mounts cleanly on .hero-dawn-stage & auto-stops when entering Auth/Dashboard
 * ============================================================================ */

(function (global) {
  'use strict';

  if (global.RJCLOUD_KEYNOTE && global.RJCLOUD_KEYNOTE.version === '2027.51-welcome-card-studio') {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION & 6-SEGMENT BILINGUAL KEYNOTE SCRIPT (3 TH + 3 EN)
  // ==========================================================================
  const DEFAULT_APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  const EDGE_AUDIO_BASE = './audio/';
  const MIN_VALID_AUDIO_BYTES = 4800;

  function resolveAppsScriptUrl() {
    try {
      if (global.RJCLOUD_CONFIG && global.RJCLOUD_CONFIG.appsScriptUrl) {
        return global.RJCLOUD_CONFIG.appsScriptUrl;
      }
      if (global.RJCLOUD_CORE && typeof global.RJCLOUD_CORE.getResolvedConfig === 'function') {
        const cfg = global.RJCLOUD_CORE.getResolvedConfig();
        if (cfg && cfg.appsScriptUrl) return cfg.appsScriptUrl;
      }
    } catch (_) {}
    return DEFAULT_APPS_SCRIPT_URL;
  }

  function isRealHostEnv() {
    try {
      const loc = global.location;
      return (
        (loc.protocol === 'https:' || loc.protocol === 'http:') &&
        loc.origin !== 'null' &&
        !/(googleusercontent|usercontent\.goog|webcontainer|stackblitz|sandbox|srcdoc|blob:)/i.test(loc.href)
      );
    } catch (_) {
      return false;
    }
  }

  const KEYNOTE_SEGMENTS = [
    {
      key: 'kn1_th',
      edgeFile: 'keynote-1',
      lang: 'th',
      voiceName: 'Sulafat',
      style: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่อบอุ่น สง่างาม นุ่มนวล คมชัดระดับสตูดิโอ เหมือนพิธีกรเปิดตัวนวัตกรรมทางการแพทย์',
      caption: '1/6 • ยินดีต้อนรับสู่ระบบอีเลิร์นนิง organ cloud 2.0 โรงพยาบาลราชวิถี สู่มาตรฐานปี 2027',
      text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน เข้าสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี เพื่อยกระดับทักษะการรับบริจาคและปลูกถ่ายอวัยวะ สู่มาตรฐานปีสองพันยี่สิบเจ็ดค่ะ',
      gapAfterMs: 70
    },
    {
      key: 'kn2_th',
      edgeFile: 'keynote-2',
      lang: 'th',
      voiceName: 'Sulafat',
      style: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่อบอุ่น ชัดถ้อยชัดคำ น่าเชื่อถือระดับสตูดิโอ',
      caption: '2/6 • ห้องเรียน 5 ขั้นตอน เทียบโอน Onsite อัตโนมัติ พร้อมประกาศนียบัตร QR และหน่วยคะแนน CNEU',
      text: 'ภายในแพลตฟอร์มประกอบด้วยเส้นทางการเรียนรู้ครบ 5 ขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน บทเรียนออนไลน์พร้อมผู้ช่วยวิชาการเอไอ ระบบเทียบโอนชั่วโมงอบรมออนไซต์อัตโนมัติ และใบประกาศนียบัตรดิจิทัลคิวอาร์ พร้อมสิทธิ์หน่วยคะแนนการศึกษาต่อเนื่อง ซีเอ็นอียู สำหรับพยาบาลวิชาชีพค่ะ',
      gapAfterMs: 70
    },
    {
      key: 'kn3_th',
      edgeFile: 'keynote-3',
      lang: 'th',
      voiceName: 'Sulafat',
      style: 'พูดภาษาไทยด้วยน้ำเสียงผู้หญิงที่อบอุ่น ซาบซึ้ง เปี่ยมด้วยเมตตาแห่งการให้ชีวิต ระดับสตูดิโอ',
      caption: '3/6 • ห้องฝึกสื่อสาร AI Skill Lab 10 สเต็ป หลัก SPIKES & Decoupling เพราะ 1 ผู้ให้ = 8 ชีวิตใหม่ ขอบคุณค่ะ',
      text: 'พร้อมสัมผัสห้องฝึกสื่อสาร เอไอ สกิล แล็บ 10 สเต็ป ด้วยหลักสไปค์และดีคัปปลิ้ง บนฉากต้นดอกท้ออรุณรุ่ง ที่ปกป้องข้อมูลเสียงตามมาตรฐานพีดีพีเอร้อยเปอร์เซ็นต์ เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญแตะปุ่มเข้าสู่ระบบเพื่อเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ',
      gapAfterMs: 150
    },
    {
      key: 'kn4_en',
      edgeFile: 'keynote-4-en',
      lang: 'en',
      voiceName: 'Sulafat',
      style: 'Speak in warm, graceful, studio-clear international female English like a prestigious medical academy host.',
      caption: '4/6 • [EN] Welcome to Organ Cloud 2.0 e-Learning by Rajavithi Hospital toward the 2027 standard.',
      text: 'Welcome to the Organ Cloud 2.0 e-Learning platform by the Center of Excellence in Organ Transplantation, Rajavithi Hospital, elevating clinical excellence in organ donation and transplantation toward the 2027 standard.',
      gapAfterMs: 55
    },
    {
      key: 'kn5_en',
      edgeFile: 'keynote-5-en',
      lang: 'en',
      voiceName: 'Sulafat',
      style: 'Speak in warm, clear, informative international female English at broadcast quality.',
      caption: '5/6 • [EN] 5-step clinical journey, automated Onsite credit transfer, QR certificates, and CNEU for nurses.',
      text: 'Explore our structured five-step clinical learning journey featuring pre-test diagnostics, AI-assisted modules, automated onsite hour transfer, QR-verified digital certificates, and CNEU credits for registered nurses.',
      gapAfterMs: 55
    },
    {
      key: 'kn6_en',
      edgeFile: 'keynote-6-en',
      lang: 'en',
      voiceName: 'Sulafat',
      style: 'Speak in warm, heartfelt, compassionate international female English.',
      caption: '6/6 • [EN] 10-step AI Skill Lab (SPIKES & Decoupling • 100% PDPA) — 1 donor saves up to 8 lives. Thank you.',
      text: 'Practice compassionate family communication in our ten-step AI Skill Lab built on SPIKES and decoupling under the blooming dawn peach tree with full PDPA privacy protection, because one donor can save up to eight lives. Please tap Enter System to begin. Thank you.',
      gapAfterMs: 0
    }
  ];

  // ==========================================================================
  // 2. WEBAUDIO STUDIO MASTERING GRAPH + GRAND DAWN SYMPHONY (SIDECHAIN DUCKING)
  // ==========================================================================
  let audioCtx = null;
  let masterComp = null;
  let musicGain = null;
  let musicFilter = null;
  let musicVocalCarve = null;
  let musicReverb = null;
  let voiceIn = null;
  let voiceGain = null;

  let musicOn = false;
  let musicDucked = false;
  let musicTimer = null;
  let barIdx = 0;

  let voiceSessionId = 0;
  let voicePlaying = false;
  let voiceLoading = false;
  let activeVoiceSrc = null;
  let edgeMissCount = 0;
  let lastTtsError = '';

  const memAudioCache = new Map();
  const decodedBufCache = new Map();
  const inflightMap = new Map();

  function ensureAudioGraph() {
    const AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();

      // Master Broadcast Limiter
      masterComp = audioCtx.createDynamicsCompressor();
      masterComp.threshold.value = -14;
      masterComp.knee.value = 16;
      masterComp.ratio.value = 3.5;
      masterComp.attack.value = 0.008;
      masterComp.release.value = 0.22;
      masterComp.connect(audioCtx.destination);

      // Dawn Symphony Music Bus + Sidechain Vocal Carve (2.4kHz)
      musicFilter = audioCtx.createBiquadFilter();
      musicFilter.type = 'lowpass';
      musicFilter.frequency.value = 3600;

      musicVocalCarve = audioCtx.createBiquadFilter();
      musicVocalCarve.type = 'peaking';
      musicVocalCarve.frequency.value = 2400;
      musicVocalCarve.Q.value = 1.1;
      musicVocalCarve.gain.value = 0;

      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0.0001;

      // Concert Hall Impulse Response
      const sr = audioCtx.sampleRate;
      const irLen = Math.floor(sr * 1.45);
      const irBuf = audioCtx.createBuffer(2, irLen, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = irBuf.getChannelData(ch);
        for (let i = 0; i < irLen; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 2.65) * 0.38;
        }
      }
      musicReverb = audioCtx.createConvolver();
      musicReverb.buffer = irBuf;
      const wetGain = audioCtx.createGain();
      wetGain.gain.value = 0.32;

      musicFilter.connect(musicVocalCarve);
      musicVocalCarve.connect(musicGain);
      musicVocalCarve.connect(musicReverb);
      musicReverb.connect(wetGain);
      wetGain.connect(musicGain);
      musicGain.connect(masterComp);

      // Studio Vocal Mastering Chain (85Hz HPF -> 220Hz Warmth -> 3.2kHz Presence -> Leveler)
      const hp = audioCtx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 85;

      const warm = audioCtx.createBiquadFilter();
      warm.type = 'lowshelf';
      warm.frequency.value = 220;
      warm.gain.value = 1.8;

      const pres = audioCtx.createBiquadFilter();
      pres.type = 'peaking';
      pres.frequency.value = 3200;
      pres.Q.value = 1.0;
      pres.gain.value = 2.6;

      const vComp = audioCtx.createDynamicsCompressor();
      vComp.threshold.value = -18;
      vComp.knee.value = 14;
      vComp.ratio.value = 2.8;
      vComp.attack.value = 0.006;
      vComp.release.value = 0.16;

      voiceGain = audioCtx.createGain();
      voiceGain.gain.value = 1.14;

      hp.connect(warm);
      warm.connect(pres);
      pres.connect(vComp);
      vComp.connect(voiceGain);
      voiceGain.connect(masterComp);
      voiceIn = hp;
    }
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  // Timeout-safe AudioContext resume (prevents infinite hang when browser blocks autoplay)
  function safeResumeAudioCtx(ctx, timeoutMs) {
    if (!ctx || ctx.state === 'running') return Promise.resolve(true);
    return new Promise(function (resolve) {
      let settled = false;
      const fin = function (ok) { if (!settled) { settled = true; resolve(ok); } };
      const tm = setTimeout(function () { fin(ctx.state === 'running'); }, timeoutMs || 280);
      try {
        const p = ctx.resume();
        if (p && typeof p.then === 'function') {
          p.then(function () { clearTimeout(tm); fin(ctx.state === 'running'); })
           .catch(function () { clearTimeout(tm); fin(false); });
        } else {
          clearTimeout(tm);
          fin(ctx.state === 'running');
        }
      } catch (_) {
        clearTimeout(tm);
        fin(false);
      }
    });
  }

  function playTone(freq, startT, dur, type, vol, detuneCents) {
    if (!audioCtx || !musicFilter) return;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, startT);
    if (detuneCents) osc.detune.setValueAtTime(detuneCents, startT);
    g.gain.setValueAtTime(0.0001, startT);
    g.gain.linearRampToValueAtTime(vol, startT + Math.min(0.30, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, startT + dur);
    osc.connect(g);
    g.connect(musicFilter);
    osc.start(startT);
    osc.stop(startT + dur + 0.05);
  }

  const SYMPHONY_BARS = [
    { bass: 174.61, pad: [261.63, 329.63, 392.00, 440.00], arp: [523.25, 659.25, 783.99, 659.25], mel: [880.00, 783.99] },
    { bass: 130.81, pad: [261.63, 329.63, 392.00, 493.88], arp: [523.25, 587.33, 659.25, 783.99], mel: [659.25, 783.99] },
    { bass: 146.83, pad: [220.00, 261.63, 329.63, 392.00], arp: [440.00, 523.25, 659.25, 587.33], mel: [659.25, 587.33] },
    { bass: 196.00, pad: [246.94, 293.66, 392.00, 440.00], arp: [493.88, 587.33, 783.99, 659.25], mel: [587.33, 523.25] }
  ];

  function scheduleSymphonyBar() {
    if (!musicOn || !audioCtx) return;
    const bar = SYMPHONY_BARS[barIdx % SYMPHONY_BARS.length];
    barIdx += 1;
    const t0 = audioCtx.currentTime + 0.04;
    const dur = 3.8;
    playTone(bar.bass, t0, dur, 'triangle', 0.13, 0);
    playTone(bar.bass * 0.5, t0, dur, 'sine', 0.10, 0);
    bar.pad.forEach(function (f, idx) {
      playTone(f, t0, dur, 'sawtooth', 0.020, idx % 2 === 0 ? -6 : 6);
      playTone(f, t0, dur, 'sine', 0.038, idx % 2 === 0 ? 4 : -4);
    });
    bar.arp.forEach(function (f, i) {
      playTone(f, t0 + i * (dur / 4), 1.45, 'triangle', 0.048, 0);
    });
    bar.mel.forEach(function (f, i) {
      playTone(f, t0 + i * (dur / 2) + 0.25, 1.9, 'sine', 0.052, 2);
    });
  }

  function duckMusic(isSpeaking) {
    musicDucked = Boolean(isSpeaking);
    if (!audioCtx || !musicGain || !musicOn) return;
    const now = audioCtx.currentTime;
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setTargetAtTime(musicDucked ? 0.155 : 0.40, now, 0.28);
    if (musicFilter) {
      musicFilter.frequency.cancelScheduledValues(now);
      musicFilter.frequency.setTargetAtTime(musicDucked ? 1450 : 3600, now, 0.28);
    }
    if (musicVocalCarve) {
      musicVocalCarve.gain.cancelScheduledValues(now);
      musicVocalCarve.gain.setTargetAtTime(musicDucked ? -7.0 : 0.0, now, 0.24);
    }
  }

  function startMusic() {
    const ctx = ensureAudioGraph();
    if (!ctx) return;
    if (musicOn) {
      duckMusic(voicePlaying && !voiceLoading);
      syncHudUi();
      return;
    }
    musicOn = true;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
      playTone(f, now + 0.02 + i * 0.085, 2.2, 'triangle', 0.075 - i * 0.01, (i - 2) * 3);
    });
    musicGain.gain.cancelScheduledValues(now);
    musicGain.gain.setTargetAtTime(musicDucked ? 0.155 : 0.40, now, 0.35);
    scheduleSymphonyBar();
    clearInterval(musicTimer);
    musicTimer = setInterval(scheduleSymphonyBar, 3780);
    syncHudUi();
  }

  function stopMusic() {
    musicOn = false;
    clearInterval(musicTimer);
    musicTimer = null;
    if (audioCtx && musicGain) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setTargetAtTime(0.0001, now, 0.18);
    }
    syncHudUi();
  }

  // ==========================================================================
  // 3. HYBRID EDGE AUDIO + INDEXEDDB + QUOTA-SAFE DUAL-ENGINE STUDIO 24kHz TTS
  // ==========================================================================
  function openAudioDb() {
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
      let done = false;
      const fin = function (v) { if (!done) { done = true; resolve(v); } };
      const tm = setTimeout(function () { fin(null); }, 420);
      try {
        const req = indexedDB.open('coerj_keynote_audio_db', 1);
        req.onupgradeneeded = function (ev) {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains('clips')) db.createObjectStore('clips');
        };
        req.onsuccess = function () { clearTimeout(tm); fin(req.result); };
        req.onerror = function () { clearTimeout(tm); fin(null); };
        req.onblocked = function () { clearTimeout(tm); fin(null); };
      } catch (_) {
        clearTimeout(tm);
        fin(null);
      }
    });
  }

  async function idbGet(key) {
    if (memAudioCache.has(key)) return memAudioCache.get(key);
    const db = await openAudioDb();
    if (!db) return null;
    return new Promise(function (resolve) {
      let done = false;
      const fin = function (v) { if (!done) { done = true; resolve(v); } };
      const tm = setTimeout(function () { fin(null); }, 380);
      try {
        const req = db.transaction('clips', 'readonly').objectStore('clips').get(key);
        req.onsuccess = function () {
          clearTimeout(tm);
          const b = req.result instanceof Blob && req.result.size >= MIN_VALID_AUDIO_BYTES ? req.result : null;
          if (b) memAudioCache.set(key, b);
          fin(b);
        };
        req.onerror = function () { clearTimeout(tm); fin(null); };
      } catch (_) {
        clearTimeout(tm);
        fin(null);
      }
    });
  }

  async function idbPut(key, blob) {
    if (!(blob instanceof Blob) || blob.size < MIN_VALID_AUDIO_BYTES) return;
    memAudioCache.set(key, blob);
    const db = await openAudioDb();
    if (!db) return;
    try {
      db.transaction('clips', 'readwrite').objectStore('clips').put(blob, key);
    } catch (_) {}
  }

  function detectAudioMime(raw) {
    if (!raw || raw.length < 12) return '';
    if (raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46 &&
        raw[8] === 0x57 && raw[9] === 0x41 && raw[10] === 0x56 && raw[11] === 0x45) return 'audio/wav';
    if ((raw[0] === 0x49 && raw[1] === 0x44 && raw[2] === 0x33) ||
        (raw[0] === 0xFF && (raw[1] & 0xE0) === 0xE0)) return 'audio/mpeg';
    if (raw[0] === 0x4F && raw[1] === 0x67 && raw[2] === 0x67 && raw[3] === 0x53) return 'audio/ogg';
    if (raw[4] === 0x66 && raw[5] === 0x74 && raw[6] === 0x79 && raw[7] === 0x70) return 'audio/mp4';
    return '';
  }

  function base64ToWavBlob(b64, sampleRate) {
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

  function extractTtsPayload(data, depth) {
    if (!data || typeof data !== 'object' || (depth || 0) > 3) return { b64: '', sampleRate: 24000, err: '' };
    const errMsg = data.error ? String(typeof data.error === 'object' ? (data.error.message || JSON.stringify(data.error)) : data.error) : '';
    const keys = ['audioBase64', 'audio', 'audioContent', 'base64', 'audioUrl', 'data'];
    for (let i = 0; i < keys.length; i++) {
      const val = data[keys[i]];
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
        const sub = extractTtsPayload(child, (depth || 0) + 1);
        if (sub.b64) return sub;
      }
    }
    return { b64: '', sampleRate: 24000, err: errMsg };
  }

  async function tryFetchEdgeAudio(seg) {
    if (!isRealHostEnv() || !seg || !seg.edgeFile || edgeMissCount >= 2) return null;
    const exts = ['.wav', '.mp3'];
    for (let i = 0; i < exts.length; i++) {
      const url = EDGE_AUDIO_BASE + seg.edgeFile + exts[i] + '?v=202751';
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 2600) : null;
      try {
        const res = await fetch(url, { cache: 'default', signal: ctrl ? ctrl.signal : undefined });
        if (tm) clearTimeout(tm);
        if (!res.ok) continue;
        if (String(res.headers.get('content-type') || '').toLowerCase().indexOf('text/html') !== -1) continue;
        const blob = await res.blob();
        if (blob && blob.size >= MIN_VALID_AUDIO_BYTES) {
          edgeMissCount = 0;
          return blob;
        }
      } catch (_) {
        if (tm) clearTimeout(tm);
      }
    }
    edgeMissCount += 1;
    return null;
  }

  async function requestGeminiDirect(seg) {
    const apiKey = '';
    const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=' + apiKey;
    const promptText = seg.style ? (seg.style + ': ' + seg.text) : seg.text;
    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: seg.voiceName || 'Sulafat' } }
        }
      },
      model: 'gemini-2.5-flash-preview-tts'
    };
    const delays = [0, 1400];
    for (let i = 0; i < delays.length; i++) {
      if (delays[i] > 0) await new Promise(function (r) { setTimeout(r, delays[i]); });
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 15000) : null;
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: ctrl ? ctrl.signal : undefined
        });
        if (tm) clearTimeout(tm);
        if (!res.ok) {
          lastTtsError = 'Gemini TTS HTTP ' + res.status;
          if (res.status === 400 || res.status === 401 || res.status === 403 || res.status === 404) break;
          continue;
        }
        const extracted = extractTtsPayload(await res.json());
        if (!extracted.b64) { if (extracted.err) lastTtsError = extracted.err; continue; }
        const blob = base64ToWavBlob(extracted.b64, extracted.sampleRate);
        if (blob && blob.size >= MIN_VALID_AUDIO_BYTES) {
          lastTtsError = '';
          return blob;
        }
      } catch (e) {
        if (tm) clearTimeout(tm);
        lastTtsError = e && e.name === 'AbortError' ? 'หมดเวลาเชื่อมต่อ' : 'เชื่อมต่อไม่ได้';
      }
    }
    return null;
  }

  function fetchStudioClip(seg) {
    if (!seg || !seg.text) return Promise.resolve(null);
    const cacheKey = 'kn_v48_' + seg.key;
    if (memAudioCache.has(cacheKey)) return Promise.resolve(memAudioCache.get(cacheKey));
    if (inflightMap.has(cacheKey)) return inflightMap.get(cacheKey);

    const job = (async function () {
      try {
        // 1. Pre-Rendered Edge Audio (./audio/keynote-1..6.wav -> 0.05s)
        const edge = await tryFetchEdgeAudio(seg);
        if (edge) {
          memAudioCache.set(cacheKey, edge);
          return edge;
        }

        // 2. IndexedDB / RAM Cache
        const cached = await idbGet(cacheKey);
        if (cached) return cached;

        // 3. Direct Gemini TTS in Sandbox Preview
        if (!isRealHostEnv()) {
          const direct = await requestGeminiDirect(seg);
          if (direct) {
            idbPut(cacheKey, direct);
            return direct;
          }
        }

        // 4. Apps Script Studio Proxy with Fast Failover (Always Locks Sulafat Female!)
        const gasUrl = resolveAppsScriptUrl();
        const attempts = [
          { d: 0,   body: { action: 'callGeminiTTS', text: seg.text, style: seg.style, voiceName: 'Sulafat' } },
          { d: 750, body: { action: 'callGeminiTTS', text: seg.text, voiceName: 'Sulafat' } }
        ];
        for (let a = 0; a < attempts.length; a++) {
          if (attempts[a].d > 0) await new Promise(function (r) { setTimeout(r, attempts[a].d); });
          const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 11000) : null;
          try {
            const res = await fetch(gasUrl, {
              method: 'POST',
              redirect: 'follow',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify(attempts[a].body),
              signal: ctrl ? ctrl.signal : undefined
            });
            if (tm) clearTimeout(tm);
            if (!res.ok) {
              lastTtsError = 'Apps Script HTTP ' + res.status;
              continue;
            }
            const extracted = extractTtsPayload(JSON.parse((await res.text()) || '{}'));
            if (extracted.b64) {
              const blob = base64ToWavBlob(extracted.b64, extracted.sampleRate);
              if (blob && blob.size >= MIN_VALID_AUDIO_BYTES) {
                lastTtsError = '';
                idbPut(cacheKey, blob);
                return blob;
              }
            } else if (extracted.err) {
              lastTtsError = extracted.err;
            }
          } catch (e) {
            if (tm) clearTimeout(tm);
            lastTtsError = e && e.name === 'AbortError' ? 'Apps Script Timeout' : 'เชื่อมต่อ Apps Script ไม่สำเร็จ';
          }
        }
        return null;
      } finally {
        inflightMap.delete(cacheKey);
      }
    })();

    inflightMap.set(cacheKey, job);
    return job;
  }

  async function decodeAndTrimBuffer(blob, cacheKey) {
    if (cacheKey && decodedBufCache.has(cacheKey)) return decodedBufCache.get(cacheKey);
    const ctx = ensureAudioGraph();
    if (!ctx || !blob || blob.size < MIN_VALID_AUDIO_BYTES) return null;
    try {
      const ab = await blob.arrayBuffer();
      const v = new DataView(ab);
      let buf = null;

      if (ab.byteLength > 44 && v.getUint32(0, false) === 0x52494646 && v.getUint32(8, false) === 0x57415645) {
        let off = 12, ch = 1, sr = 24000, bps = 16, fmt = 1, dOff = -1, dSz = 0;
        while (off + 8 <= ab.byteLength) {
          const id = v.getUint32(off, false);
          const sz = v.getUint32(off + 4, true);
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
          buf = ctx.createBuffer(ch, frames, sr);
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
            const p = ctx.decodeAudioData(ab.slice(0), function (d) { resolve(d); }, function () { resolve(null); });
            if (p && typeof p.then === 'function') p.then(resolve).catch(function () { resolve(null); });
          } catch (_) {
            resolve(null);
          }
        });
      }
      if (!buf || buf.duration < 0.25) return null;

      // Auto Silence Trim with 10ms Click-Free Fade
      const ch0 = buf.getChannelData(0);
      const sr = buf.sampleRate;
      let st = 0, en = ch0.length - 1;
      while (st < ch0.length && Math.abs(ch0[st]) < 0.0055) st++;
      while (en > st && Math.abs(ch0[en]) < 0.0055) en--;
      const safeSt = Math.max(0, st - Math.floor(sr * 0.025));
      const safeEn = Math.min(ch0.length - 1, en + Math.floor(sr * 0.05));
      const nLen = safeEn - safeSt + 1;
      if (nLen > Math.floor(sr * 0.25) && nLen < ch0.length - Math.floor(sr * 0.08)) {
        const tr = ctx.createBuffer(buf.numberOfChannels, nLen, sr);
        const fLen = Math.min(Math.floor(sr * 0.01), Math.floor(nLen * 0.15));
        for (let ci = 0; ci < buf.numberOfChannels; ci++) {
          const src = buf.getChannelData(ci);
          const dst = tr.getChannelData(ci);
          for (let i = 0; i < nLen; i++) {
            let val = src[safeSt + i];
            if (i < fLen) val *= (i / fLen);
            else if (i >= nLen - fLen) val *= ((nLen - 1 - i) / fLen);
            dst[i] = val;
          }
        }
        buf = tr;
      }

      if (cacheKey) decodedBufCache.set(cacheKey, buf);
      return buf;
    } catch (_) {
      return null;
    }
  }

  function stopVoice() {
    voiceSessionId += 1;
    voicePlaying = false;
    voiceLoading = false;
    if (activeVoiceSrc) {
      try {
        activeVoiceSrc.onended = null;
        activeVoiceSrc.stop();
        activeVoiceSrc.disconnect();
      } catch (_) {}
      activeVoiceSrc = null;
    }
    duckMusic(false);
    setStatusCaption('', '');
    syncHudUi();
  }

  function stopAll() {
    stopVoice();
    stopMusic();
  }

  async function startKeynoteNarration() {
    ensureAudioGraph();
    stopVoice();
    if (!musicOn) startMusic();

    const sid = ++voiceSessionId;
    voicePlaying = true;
    voiceLoading = true;
    lastTtsError = '';
    const total = KEYNOTE_SEGMENTS.length;
    setStatusCaption('⏳ กำลังเตรียมเสียง AI Keynote 24kHz (1/' + total + ')...', KEYNOTE_SEGMENTS[0].caption);
    syncHudUi();

    const ensureIdx = function (idx) {
      if (idx < 0 || idx >= total) return Promise.resolve(null);
      const seg = KEYNOTE_SEGMENTS[idx];
      const key = 'kn_v48_' + seg.key;
      return fetchStudioClip(seg).then(function (blob) {
        if (blob && audioCtx) decodeAndTrimBuffer(blob, key).catch(function () {});
        return blob;
      });
    };

    let playedCount = 0;
    let consecutiveMiss = 0;
    for (let i = 0; i < total; i++) {
      if (voiceSessionId !== sid) return;
      const seg = KEYNOTE_SEGMENTS[i];
      const key = 'kn_v48_' + seg.key;
      const isEn = seg.lang === 'en';

      if (!memAudioCache.has(key)) {
        voiceLoading = true;
        setStatusCaption(
          '⏳ กำลังโหลดเสียง ' + (isEn ? 'English' : 'ภาษาไทย') + ' (' + (i + 1) + '/' + total + ')...',
          seg.caption
        );
        syncHudUi();
      }

      const blob = await ensureIdx(i);
      if (voiceSessionId !== sid) return;
      if (!blob) {
        consecutiveMiss += 1;
        if (consecutiveMiss >= 2) break;
        await new Promise(function (r) { setTimeout(r, 600); });
        continue;
      }
      consecutiveMiss = 0;

      // Quota-Safe Single Lookahead: Pre-fetch ONLY the very next segment while current plays!
      if (i + 1 < total) {
        setTimeout(function () {
          if (voiceSessionId === sid) ensureIdx(i + 1);
        }, 750);
      }

      const buf = await decodeAndTrimBuffer(blob, key);
      if (!buf || voiceSessionId !== sid) continue;

      const isRunning = await safeResumeAudioCtx(audioCtx, 320);
      if (!isRunning || voiceSessionId !== sid) {
        voicePlaying = false;
        voiceLoading = false;
        autoStartPending = true;
        setStatusCaption('✨ แตะปุ่มด้านบนเพื่อเริ่มเสียงบรรยาย AI (ไทย / EN)', seg.caption);
        syncHudUi();
        return;
      }

      voiceLoading = false;
      duckMusic(true);
      setStatusCaption(
        (isEn ? '🔊 English Keynote' : '🔊 AI บรรยายไทย') + ' (' + (i + 1) + '/' + total + ')',
        seg.caption
      );
      syncHudUi();

      await new Promise(function (resolve) {
        try {
          const src = audioCtx.createBufferSource();
          src.buffer = buf;
          src.connect(voiceIn);
          activeVoiceSrc = src;
          const guard = setTimeout(function () {
            if (activeVoiceSrc === src) activeVoiceSrc = null;
            resolve();
          }, Math.ceil(buf.duration * 1000) + 1100);
          src.onended = function () {
            clearTimeout(guard);
            if (activeVoiceSrc === src) activeVoiceSrc = null;
            resolve();
          };
          src.start(0);
          playedCount += 1;
        } catch (_) {
          resolve();
        }
      });

      if (voiceSessionId !== sid) return;
      if (i < total - 1 && seg.gapAfterMs > 0) {
        await new Promise(function (r) { setTimeout(r, seg.gapAfterMs); });
      }
    }

    if (voiceSessionId === sid) {
      voicePlaying = false;
      voiceLoading = false;
      duckMusic(false);
      if (playedCount === 0) {
        setStatusCaption(
          '⚠️ เสียง AI ไม่ตอบสนองชั่วคราว' + (lastTtsError ? ' (' + lastTtsError + ')' : '') + ' • แตะปุ่มเพื่อลองใหม่',
          ''
        );
      } else {
        setStatusCaption('', '');
      }
      syncHudUi();
    }
  }

  // ==========================================================================
  // 4. NON-INTRUSIVE FLOATING FROSTED-GLASS KEYNOTE BAR ON .hero-dawn-stage
  // ==========================================================================
  // 4. WELCOME CARD OVERLAY (TAP-TO-UNLOCK) + FROSTED-GLASS KEYNOTE BAR
  // ==========================================================================
  let dockEl = null;
  let welcomeOverlayEl = null;
  let btnVoiceEl = null;
  let btnMusicEl = null;
  let statusWrapEl = null;
  let statusTitleEl = null;
  let statusCapEl = null;
  let welcomeDismissed = false;
  let autoStartPending = false;
  let userManuallyStopped = false;

  function injectStylesOnce() {
    if (document.getElementById('rj-keynote-v51-style')) return;
    ['rj-keynote-v48-style', 'rj-keynote-v49-style'].forEach(function (id) {
      const old = document.getElementById(id);
      if (old) old.remove();
    });
    const st = document.createElement('style');
    st.id = 'rj-keynote-v51-style';
    st.textContent =
      '#rjKeynoteDock{position:fixed;left:50%;top:calc(4.55rem + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:35;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(94vw,560px);pointer-events:none;font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .35s ease;}' +
      '#rjKeynoteDock.is-hidden{opacity:0;pointer-events:none;}' +
      '#rjKeynoteDock .kn-row{display:inline-flex;align-items:center;gap:8px;pointer-events:auto;flex-wrap:wrap;justify-content:center;}' +
      '#rjKeynoteDock .kn-btn{display:inline-flex;align-items:center;gap:6px;min-height:38px;padding:6px 16px;border-radius:9999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.36);backdrop-filter:blur(20px) saturate(180%);-webkit-backdrop-filter:blur(20px) saturate(180%);box-shadow:0 8px 24px -6px rgba(6,12,28,0.34),inset 0 1px 0 rgba(255,255,255,0.38);color:#ffffff;text-shadow:0 1px 6px rgba(6,12,28,0.58);font-size:12px;font-weight:700;cursor:pointer;user-select:none;transition:transform .18s ease,background .2s ease,border-color .2s ease,box-shadow .2s ease;}' +
      '#rjKeynoteDock .kn-btn:hover{transform:translateY(-1px);background:rgba(255,255,255,0.24);border-color:rgba(255,255,255,0.68);box-shadow:0 12px 28px -6px rgba(6,12,28,0.42),inset 0 1px 0 rgba(255,255,255,0.55);}' +
      '#rjKeynoteDock .kn-btn.is-on{background:rgba(255,255,255,0.25);border-color:rgba(255,255,255,0.82);box-shadow:0 10px 30px -6px rgba(6,12,28,0.44),0 0 18px rgba(255,255,255,0.26),inset 0 1px 1px rgba(255,255,255,0.62);color:#ffffff;}' +
      '#rjKeynoteDock .kn-status{pointer-events:auto;padding:9px 18px;border-radius:20px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.34);backdrop-filter:blur(22px) saturate(180%);-webkit-backdrop-filter:blur(22px) saturate(180%);color:#ffffff;text-shadow:0 1px 8px rgba(6,12,28,0.65);text-align:center;font-size:11.5px;line-height:1.45;box-shadow:0 12px 32px -8px rgba(6,12,28,0.38),inset 0 1px 0 rgba(255,255,255,0.38);cursor:pointer;}' +
      '#rjKeynoteDock .kn-status.hidden{display:none;}' +
      '#rjKeynoteDock .kn-cap{margin:3px 0 0;font-size:11px;font-weight:400;color:rgba(255,255,255,0.92);}' +
      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(14,22,44,0.48) 0%,rgba(8,13,28,0.72) 100%);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .48s cubic-bezier(.22,1,.36,1),transform .48s cubic-bezier(.22,1,.36,1);}' +
      '#rjKeynoteWelcomeOverlay.is-leaving{opacity:0;transform:scale(1.04);pointer-events:none;}' +
      '#rjKeynoteWelcomeCard{position:relative;width:min(92vw,470px);border-radius:32px;padding:30px 26px 26px;text-align:center;color:#ffffff;cursor:pointer;user-select:none;background:linear-gradient(155deg,rgba(255,255,255,0.18) 0%,rgba(255,244,248,0.10) 48%,rgba(16,24,48,0.46) 100%);border:1px solid rgba(255,255,255,0.42);backdrop-filter:blur(26px) saturate(185%);-webkit-backdrop-filter:blur(26px) saturate(185%);box-shadow:0 32px 80px -20px rgba(4,8,24,0.75),inset 0 1px 1px rgba(255,255,255,0.52);transition:transform .24s cubic-bezier(.22,1,.36,1),border-color .24s ease,box-shadow .24s ease;}' +
      '#rjKeynoteWelcomeCard:hover{transform:translateY(-3px) scale(1.012);border-color:rgba(255,255,255,0.75);box-shadow:0 38px 90px -18px rgba(4,8,24,0.82),0 0 28px rgba(253,230,138,0.22),inset 0 1px 1px rgba(255,255,255,0.68);}' +
      '#rjKeynoteWelcomeCard .kw-word{font-size:clamp(44px,9vw,60px);font-weight:400;line-height:1;letter-spacing:-0.025em;margin:8px 0 6px;background:linear-gradient(100deg,#ffffff 0%,#fffbeb 32%,#fde68a 58%,#fbcfe8 82%,#ffffff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 20px rgba(8,12,32,0.55));}' +
      '#rjKeynoteWelcomeCard .kw-cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin-top:18px;padding:11px 22px;border-radius:9999px;background:rgba(255,255,255,0.22);border:1px solid rgba(255,255,255,0.58);color:#ffffff;font-size:13px;font-weight:700;text-shadow:0 1px 6px rgba(6,12,28,0.55);box-shadow:0 10px 26px -6px rgba(4,8,24,0.50),inset 0 1px 0 rgba(255,255,255,0.55);animation:kwPulse 2.5s ease-in-out infinite;}' +
      '#rjKeynoteWelcomeCard .kw-skip{position:absolute;top:14px;right:16px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);border-radius:9999px;color:rgba(255,255,255,0.86);font-size:11px;font-weight:600;padding:4px 12px;cursor:pointer;}' +
      '#rjKeynoteWelcomeCard .kw-skip:hover{background:rgba(255,255,255,0.24);color:#ffffff;}' +
      '@keyframes kwPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,255,255,0.34),0 10px 26px -6px rgba(4,8,24,0.50);}50%{box-shadow:0 0 0 8px rgba(255,255,255,0),0 12px 30px -6px rgba(251,182,206,0.42);}}';
    document.head.appendChild(st);
  }

  function setStatusCaption(titleTxt, capTxt) {
    if (!statusWrapEl) return;
    const show = Boolean(titleTxt || capTxt);
    statusWrapEl.classList.toggle('hidden', !show);
    if (statusTitleEl) statusTitleEl.textContent = titleTxt || '';
    if (statusCapEl) {
      statusCapEl.textContent = capTxt || '';
      statusCapEl.style.display = capTxt ? 'block' : 'none';
    }
  }

  function syncHudUi() {
    if (btnVoiceEl) {
      const active = voicePlaying || voiceLoading;
      btnVoiceEl.classList.toggle('is-on', active);
      btnVoiceEl.textContent = active ? '❚❚ หยุดเสียง AI (6 ช่วง)' : '🔊 ฟังแนะนำ e-Learning (ไทย / EN)';
    }
    if (btnMusicEl) {
      btnMusicEl.classList.toggle('is-on', musicOn);
      btnMusicEl.textContent = musicOn ? '♪ เพลงอรุณรุ่ง: เปิด' : '♪ เพลงอรุณรุ่ง: ปิด';
    }
  }

  function dismissWelcomeCard(shouldPlayAudio) {
    if (welcomeDismissed) return;
    welcomeDismissed = true;
    autoStartPending = false;
    if (dockEl) dockEl.classList.remove('is-hidden');

    if (shouldPlayAudio) {
      userManuallyStopped = false;
      // Synchronously unlock WebAudio inside tap gesture (100% Chrome / Safari / iPhone compliant)
      ensureAudioGraph();
      startKeynoteNarration();
    } else {
      userManuallyStopped = true;
    }

    if (welcomeOverlayEl) {
      const el = welcomeOverlayEl;
      welcomeOverlayEl = null;
      el.classList.add('is-leaving');
      setTimeout(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, 500);
    }
  }

  function mountWelcomeCardOverlay() {
    if (welcomeDismissed || welcomeOverlayEl) return;
    welcomeOverlayEl = document.createElement('div');
    welcomeOverlayEl.id = 'rjKeynoteWelcomeOverlay';
    welcomeOverlayEl.setAttribute('role', 'dialog');
    welcomeOverlayEl.setAttribute('aria-modal', 'true');
    welcomeOverlayEl.setAttribute('aria-label', 'ต้อนรับสู่ e-Learning organ cloud 2.0');

    const card = document.createElement('div');
    card.id = 'rjKeynoteWelcomeCard';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.innerHTML =
      '<button type="button" class="kw-skip" id="rjKeynoteSkipBtn">ข้าม (ปิดเสียง)</button>' +
      '<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:9999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.28);font-family:JetBrains Mono,monospace;font-size:10px;letter-spacing:.08em;color:#fef3c7;">' +
        '<span style="width:7px;height:7px;border-radius:9999px;background:#6ee7b7;box-shadow:0 0 8px #6ee7b7;"></span>' +
        '<span>ORGAN CLOUD 2.0 • E-LEARNING</span>' +
      '</div>' +
      '<div style="font-size:38px;margin-top:12px;filter:drop-shadow(0 4px 14px rgba(251,182,206,0.65));">🌸</div>' +
      '<div class="kw-word">welcome</div>' +
      '<p style="margin:4px 0 0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#fef3c7;font-weight:600;">RAJAVITHI HOSPITAL • STANDARD 2027</p>' +
      '<p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.90);line-height:1.5;">ระบบอีเลิร์นนิงการรับบริจาคและปลูกถ่ายอวัยวะ<br/>1 ชีวิตของผู้ให้ • ต่อลมหายใจได้ถึง 8 ชีวิต</p>' +
      '<div class="kw-cta"><span>🔊</span><span>แตะเพื่อเริ่มต้น • เสียง AI (ไทย / EN)</span></div>';

    card.addEventListener('click', function (ev) {
      if (ev && ev.target && ev.target.id === 'rjKeynoteSkipBtn') {
        ev.stopPropagation();
        dismissWelcomeCard(false);
        return;
      }
      dismissWelcomeCard(true);
    });
    card.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        dismissWelcomeCard(true);
      }
    });

    welcomeOverlayEl.appendChild(card);
    document.body.appendChild(welcomeOverlayEl);

    // Pre-warm Edge ./audio/keynote-1.wav quietly in background while Welcome Card is shown
    tryFetchEdgeAudio(KEYNOTE_SEGMENTS[0]).then(function (b) {
      if (b) memAudioCache.set('kn_v48_' + KEYNOTE_SEGMENTS[0].key, b);
    }).catch(function () {});
  }

  function mountDockIfNeeded() {
    const heroStage = document.querySelector('.hero-dawn-stage');
    if (!heroStage) {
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
    if (dockEl && document.body.contains(dockEl)) return;

    injectStylesOnce();
    dockEl = document.createElement('div');
    dockEl.id = 'rjKeynoteDock';
    if (!welcomeDismissed) dockEl.classList.add('is-hidden');
    dockEl.setAttribute('aria-label', 'ตัวควบคุมเสียงบรรยาย AI และเพลงบรรเลง e-Learning');

    const row = document.createElement('div');
    row.className = 'kn-row';

    btnVoiceEl = document.createElement('button');
    btnVoiceEl.type = 'button';
    btnVoiceEl.className = 'kn-btn';
    btnVoiceEl.addEventListener('click', function () {
      autoStartPending = false;
      if (voicePlaying || voiceLoading) {
        userManuallyStopped = true;
        stopVoice();
      } else {
        userManuallyStopped = false;
        startKeynoteNarration();
      }
    });

    btnMusicEl = document.createElement('button');
    btnMusicEl.type = 'button';
    btnMusicEl.className = 'kn-btn';
    btnMusicEl.addEventListener('click', function () {
      autoStartPending = false;
      if (musicOn) {
        userManuallyStopped = true;
        stopMusic();
      } else {
        startMusic();
      }
    });

    statusWrapEl = document.createElement('div');
    statusWrapEl.className = 'kn-status hidden';
    statusWrapEl.addEventListener('click', function () {
      if (autoStartPending || (!voicePlaying && !voiceLoading)) {
        autoStartPending = false;
        userManuallyStopped = false;
        startKeynoteNarration();
      }
    });
    statusTitleEl = document.createElement('div');
    statusTitleEl.style.fontWeight = '700';
    statusCapEl = document.createElement('p');
    statusCapEl.className = 'kn-cap';
    statusWrapEl.appendChild(statusTitleEl);
    statusWrapEl.appendChild(statusCapEl);

    row.appendChild(btnVoiceEl);
    row.appendChild(btnMusicEl);
    dockEl.appendChild(row);
    dockEl.appendChild(statusWrapEl);
    document.body.appendChild(dockEl);
    syncHudUi();

    // Show tap-to-unlock Welcome Card on Hero Dawn Stage (guaranteed 100% audio unlock!)
    if (!welcomeDismissed) {
      mountWelcomeCardOverlay();
    }
  }

  // Watch React transitions between Hero Dawn Stage <-> Auth / Dashboard
  let obsTimer = null;
  function scheduleStageCheck() {
    clearTimeout(obsTimer);
    obsTimer = setTimeout(mountDockIfNeeded, 120);
  }

  function bootKeynoteModule() {
    mountDockIfNeeded();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      const mo = new MutationObserver(scheduleStageCheck);
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootKeynoteModule);
  } else {
    bootKeynoteModule();
  }

  global.RJCLOUD_KEYNOTE = {
    version: '2027.51-welcome-card-studio',
    segments: KEYNOTE_SEGMENTS,
    start: startKeynoteNarration,
    stop: stopAll,
    stopVoice: stopVoice,
    startMusic: startMusic,
    stopMusic: stopMusic
  };
})(typeof window !== 'undefined' ? window : globalThis);
