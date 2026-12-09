/* ============================================================================
 * organ cloud 2.0 — e-Learning Keynote Launch, Language-First Entry & Cinema Audio
 * File: keynote-launch.js (Drop-in Production Module for learn.coerj.com)
 * Version: 2027.99-bilingual-keynote
 * Public Export: window.RJCLOUD_KEYNOTE
 * Upgrades:
 *   1. Language-First Champagne Frosted Split Capsule (ภาษาไทย | English) with
 *      Liquid-Champagne Sliding Thumb on BOTH Welcome Card & Dawn Peach Hero Stage
 *   2. Global Language Sync (?lang=th|en <-> localStorage rjcloud_lang_v2) +
 *      CustomEvent 'rjcloud:lang-change' for instant classroom localization
 *   3. Single-Language Keynote Narration (TH: 1–3 only | EN: 4–6 only) via
 *      Bit-Transparent Native OS Audio (Zero 24kHz->48kHz WebAudio Crackle/Aliasing)
 *   4. Upgraded 60 BPM Stereo Hall Reverb Cinema Score (Pure-Sine Silk Pad +
 *      Intimate Felt Piano + Vocal-Pocket EQ + Silk Auto-Ducking + Entrance Chime)
 *   5. Auto-hides floating Mentor FAB (#ocMentorFab) while on .hero-dawn-stage
 *      so RAJAVITHI HOSPITAL signature remains 100% crisp and unobstructed
 *   6. Cloudflare Worker Edge Gateway First + Apps Script Fallback + IndexedDB Cache
 * ============================================================================ */

(function (global) {
  'use strict';

  var VERSION = '2027.99-bilingual-keynote';
  if (global.RJCLOUD_KEYNOTE && global.RJCLOUD_KEYNOTE.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, LANGUAGE SYNC & SEPARATED TH / EN KEYNOTE SCRIPTS
  // ==========================================================================
  var LANG_STORAGE_KEY = 'rjcloud_lang_v2';
  var AUDIO_VER = '202799';
  var EDGE_AUDIO_BASE = './audio/';
  var MIN_VALID_AUDIO_BYTES = 4800;
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LEGACY_APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  var SILENT_UNLOCK_WAV =
    'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  function resolveInitialLang() {
    try {
      var params = new URLSearchParams(global.location.search);
      var qLang = String(params.get('lang') || '').toLowerCase();
      if (qLang === 'th' || qLang === 'en') {
        try { global.localStorage.setItem(LANG_STORAGE_KEY, qLang); } catch (_) {}
        return qLang;
      }
      var saved = global.localStorage && global.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
  }

  var currentLang = resolveInitialLang();
  try {
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('lang', currentLang);
    }
  } catch (_) {}

  function resolveGatewayEndpoints() {
    var list = [];
    var pushUnique = function (u) {
      var s = String(u || '').trim();
      if (s && /^https?:\/\//i.test(s) && list.indexOf(s) === -1) list.push(s);
    };
    pushUnique(DEFAULT_WORKER_URL);
    try {
      if (global.RJCLOUD_CONFIG) {
        pushUnique(global.RJCLOUD_CONFIG.gatewayUrl);
        pushUnique(global.RJCLOUD_CONFIG.appsScriptUrl);
      }
      if (global.RJCLOUD_CORE && typeof global.RJCLOUD_CORE.getResolvedConfig === 'function') {
        var cfg = global.RJCLOUD_CORE.getResolvedConfig();
        if (cfg) {
          pushUnique(cfg.gatewayUrl);
          pushUnique(cfg.appsScriptUrl);
          pushUnique(cfg.legacyAppsScriptUrl);
        }
      }
      var savedGas = global.localStorage && global.localStorage.getItem('rjcloud_gas_url');
      pushUnique(savedGas);
    } catch (_) {}
    pushUnique(LEGACY_APPS_SCRIPT_URL);
    return list;
  }

  function isRealHostEnv() {
    try {
      var loc = global.location;
      return (
        (loc.protocol === 'https:' || loc.protocol === 'http:') &&
        loc.origin !== 'null' &&
        !/(googleusercontent|usercontent\.goog|webcontainer|stackblitz|sandbox|srcdoc|blob:)/i.test(loc.href)
      );
    } catch (_) {
      return false;
    }
  }

  var KEYNOTE_SEGMENTS_BY_LANG = {
    th: [
      {
        key: 'kn1_th',
        edgeFile: 'keynote-1',
        lang: 'th',
        voiceName: 'Sulafat',
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน เข้าสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี เพื่อยกระดับทักษะการรับบริจาคและปลูกถ่ายอวัยวะ สู่มาตรฐานปีสองพันยี่สิบเจ็ดค่ะ',
        gapAfterMs: 360
      },
      {
        key: 'kn2_th',
        edgeFile: 'keynote-2',
        lang: 'th',
        voiceName: 'Sulafat',
        text: 'ภายในแพลตฟอร์มประกอบด้วยเส้นทางการเรียนรู้ครบ 5 ขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน บทเรียนออนไลน์พร้อมผู้ช่วยวิชาการเอไอ ระบบเทียบโอนชั่วโมงอบรมออนไซต์อัตโนมัติ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสำหรับตรวจสอบรับรองค่ะ',
        gapAfterMs: 340
      },
      {
        key: 'kn3_th',
        edgeFile: 'keynote-3',
        lang: 'th',
        voiceName: 'Sulafat',
        text: 'พร้อมสัมผัสห้องฝึกสื่อสาร เอไอ สกิล แล็บ 10 สเต็ป กรณีศึกษาคุณฌิชา ภายในห้องรับรองญาติสามมิติ อาคารอุบัติเหตุฉุกเฉิน โรงพยาบาลราชวิถี ด้วยหลักสไปค์และดีคัปปลิ้ง ที่ปกป้องข้อมูลตามมาตรฐานพีดีพีเอร้อยเปอร์เซ็นต์ เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญแตะปุ่มภาษาไทยเพื่อเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ',
        gapAfterMs: 0
      }
    ],
    en: [
      {
        key: 'kn4_en',
        edgeFile: 'keynote-4-en',
        lang: 'en',
        voiceName: 'Sulafat',
        text: 'Welcome to the Organ Cloud 2.0 e-Learning platform by the Center of Excellence in Organ Transplantation, Rajavithi Hospital, elevating clinical excellence in organ donation and transplantation toward the 2027 standard.',
        gapAfterMs: 360
      },
      {
        key: 'kn5_en',
        edgeFile: 'keynote-5-en',
        lang: 'en',
        voiceName: 'Sulafat',
        text: 'Explore our structured clinical learning journey featuring pre-test diagnostics, AI-assisted modules, post-test assessment, and QR-verified digital certificates for multidisciplinary healthcare professionals.',
        gapAfterMs: 340
      },
      {
        key: 'kn6_en',
        edgeFile: 'keynote-6-en',
        lang: 'en',
        voiceName: 'Sulafat',
        text: 'Practice compassionate family communication with Nicha in our ten-step AI Skill Lab inside the 3D family room of the Emergency Building at Rajavithi Hospital, built on SPIKES and decoupling with full privacy protection, because one donor can save up to eight lives. Please tap English to begin. Thank you.',
        gapAfterMs: 0
      }
    ]
  };

  var ALL_KEYNOTE_SEGMENTS = KEYNOTE_SEGMENTS_BY_LANG.th.concat(KEYNOTE_SEGMENTS_BY_LANG.en);

  // ==========================================================================
  // 2. 60 BPM STEREO HALL REVERB CINEMA SCORE + SPATIAL CRYSTAL CHIME
  //    (Pure-Sine Silk Pad + Felt Piano + Vocal-Pocket EQ + Silk Auto-Ducking)
  // ==========================================================================
  var musicAudioCtx = null;
  var musicMasterGain = null;
  var musicDryBus = null;
  var musicReverbSend = null;
  var musicPadBus = null;
  var musicPianoBus = null;
  var musicChimeBus = null;

  var MUSIC_VOL_SPEAKING = 0.095;
  var MUSIC_VOL_IDLE = 0.40;

  var CINEMA_SCORE_BARS = [
    {
      bass: 77.78,
      pad: [155.56, 233.08, 349.23, 392.00, 587.33],
      motif: [
        { beat: 0.0, freq: 466.16, vel: 0.60, dur: 3.4 },
        { beat: 1.5, freq: 698.46, vel: 0.55, dur: 3.0 },
        { beat: 3.0, freq: 783.99, vel: 0.62, dur: 4.2 },
        { beat: 5.5, freq: 587.33, vel: 0.46, dur: 3.2 },
        { beat: 7.0, freq: 466.16, vel: 0.42, dur: 2.6 }
      ]
    },
    {
      bass: 65.41,
      pad: [130.81, 196.00, 293.66, 311.13, 466.16],
      motif: [
        { beat: 0.0, freq: 392.00, vel: 0.56, dur: 3.4 },
        { beat: 1.5, freq: 587.33, vel: 0.54, dur: 3.0 },
        { beat: 3.0, freq: 622.25, vel: 0.60, dur: 4.0 },
        { beat: 5.5, freq: 466.16, vel: 0.44, dur: 3.0 },
        { beat: 7.0, freq: 392.00, vel: 0.40, dur: 2.6 }
      ]
    },
    {
      bass: 103.83,
      pad: [207.65, 311.13, 466.16, 523.25, 783.99],
      motif: [
        { beat: 0.0, freq: 523.25, vel: 0.62, dur: 3.6 },
        { beat: 1.5, freq: 783.99, vel: 0.58, dur: 3.4 },
        { beat: 3.0, freq: 622.25, vel: 0.52, dur: 3.8 },
        { beat: 5.5, freq: 466.16, vel: 0.46, dur: 3.2 },
        { beat: 7.0, freq: 523.25, vel: 0.44, dur: 2.8 }
      ]
    },
    {
      bass: 116.54,
      pad: [233.08, 349.23, 523.25, 587.33, 783.99],
      motif: [
        { beat: 0.0, freq: 587.33, vel: 0.58, dur: 3.6 },
        { beat: 2.0, freq: 523.25, vel: 0.52, dur: 3.2 },
        { beat: 4.0, freq: 392.00, vel: 0.48, dur: 3.8 },
        { beat: 6.0, freq: 349.23, vel: 0.42, dur: 3.2 }
      ]
    }
  ];

  var musicOn = false;
  var musicDucked = false;
  var musicSchedulerTimer = null;
  var nextBarAudioTime = 0;
  var nextBarIndex = 0;
  var activeMusicNodes = new Set();

  function ensureMusicCtx() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!musicAudioCtx) {
      try { musicAudioCtx = new AC({ latencyHint: 'playback' }); }
      catch (_) { try { musicAudioCtx = new AC(); } catch (__) { return null; } }
    }
    if (musicAudioCtx.state === 'suspended') {
      try {
        var p = musicAudioCtx.resume();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      } catch (_) {}
    }
    return musicAudioCtx;
  }

  function createCinemaReverbBuffer(ctx) {
    var sr = ctx.sampleRate || 48000;
    var length = Math.floor(sr * 2.6);
    var preDelay = Math.floor(sr * 0.026);
    var impulse = ctx.createBuffer(2, length, sr);
    for (var ch = 0; ch < 2; ch++) {
      var data = impulse.getChannelData(ch);
      var lp = 0, lp2 = 0;
      for (var i = preDelay; i < length; i++) {
        var n = (i - preDelay) / (length - preDelay);
        var env = Math.pow(1 - n, 2.75);
        var damp = 0.24 - n * 0.16;
        var white = Math.random() * 2 - 1;
        lp += damp * (white - lp);
        lp2 += damp * 0.8 * (lp - lp2);
        data[i] = lp2 * env * 0.92;
      }
    }
    return impulse;
  }

  function ensureCinemaMusicGraph(ctx) {
    if (!ctx) return false;
    if (musicMasterGain) return true;
    try {
      musicMasterGain = ctx.createGain();
      musicMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      var subClean = ctx.createBiquadFilter();
      subClean.type = 'highpass'; subClean.frequency.value = 42; subClean.Q.value = 0.7071;

      var vocalPocket = ctx.createBiquadFilter();
      vocalPocket.type = 'peaking'; vocalPocket.frequency.value = 2400; vocalPocket.Q.value = 0.85; vocalPocket.gain.value = -4.5;

      var silkTop = ctx.createBiquadFilter();
      silkTop.type = 'lowpass'; silkTop.frequency.value = 4800; silkTop.Q.value = 0.65;

      musicMasterGain.connect(subClean);
      subClean.connect(vocalPocket);
      vocalPocket.connect(silkTop);
      silkTop.connect(ctx.destination);

      musicDryBus = ctx.createGain();
      musicDryBus.gain.value = 0.62;
      musicDryBus.connect(musicMasterGain);

      var convolver = ctx.createConvolver();
      convolver.buffer = createCinemaReverbBuffer(ctx);
      var wetGain = ctx.createGain();
      wetGain.gain.value = 0.56;
      musicReverbSend = ctx.createGain();
      musicReverbSend.gain.value = 1.0;
      musicReverbSend.connect(convolver);
      convolver.connect(wetGain);
      wetGain.connect(musicMasterGain);

      var padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass'; padFilter.frequency.value = 780; padFilter.Q.value = 0.5;
      padFilter.connect(musicDryBus);
      padFilter.connect(musicReverbSend);
      musicPadBus = padFilter;

      musicPianoBus = ctx.createGain();
      musicPianoBus.gain.value = 0.92;
      musicPianoBus.connect(musicDryBus);
      musicPianoBus.connect(musicReverbSend);

      musicChimeBus = ctx.createGain();
      musicChimeBus.gain.value = 0.42;
      musicChimeBus.connect(convolver);
      musicChimeBus.connect(ctx.destination);
      return true;
    } catch (_) {
      return false;
    }
  }

  function createSafePanner(ctx, panVal, dest) {
    try {
      if (typeof ctx.createStereoPanner === 'function') {
        var p = ctx.createStereoPanner();
        p.pan.value = Math.max(-0.8, Math.min(0.8, panVal || 0));
        p.connect(dest);
        return p;
      }
    } catch (_) {}
    return dest;
  }

  function playSpatialChime(isEn) {
    var ctx = ensureMusicCtx();
    if (!ctx || !ensureCinemaMusicGraph(ctx)) return;
    var t0 = ctx.currentTime + 0.015;
    var notes = isEn
      ? [
          { f: 155.56, delay: 0.00, amp: 0.12, dur: 2.4, pan: 0.0 },
          { f: 523.25, delay: 0.00, amp: 0.075, dur: 2.3, pan: -0.22 },
          { f: 659.25, delay: 0.055, amp: 0.070, dur: 2.3, pan: 0.18 },
          { f: 783.99, delay: 0.11, amp: 0.075, dur: 2.6, pan: 0.32 }
        ]
      : [
          { f: 155.56, delay: 0.00, amp: 0.13, dur: 2.6, pan: 0.0 },
          { f: 466.16, delay: 0.00, amp: 0.080, dur: 2.4, pan: -0.22 },
          { f: 698.46, delay: 0.055, amp: 0.070, dur: 2.3, pan: 0.18 },
          { f: 783.99, delay: 0.11, amp: 0.075, dur: 2.7, pan: 0.32 }
        ];
    notes.forEach(function (n) {
      try {
        var osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator();
        var g = ctx.createGain(), g2 = ctx.createGain();
        var start = t0 + n.delay;
        osc1.type = 'sine'; osc1.frequency.setValueAtTime(n.f, start);
        osc2.type = 'sine'; osc2.frequency.setValueAtTime(n.f * 2, start);
        g2.gain.setValueAtTime(0.14, start); g2.gain.exponentialRampToValueAtTime(0.001, start + 0.85);
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(n.amp, start + 0.03);
        g.gain.exponentialRampToValueAtTime(n.amp * 0.32, start + 0.6);
        g.gain.exponentialRampToValueAtTime(0.0001, start + n.dur);
        var out = createSafePanner(ctx, n.pan, musicChimeBus);
        osc1.connect(g); osc2.connect(g2); g2.connect(g); g.connect(out);
        osc1.onended = function () {
          try { osc1.disconnect(); osc2.disconnect(); g2.disconnect(); g.disconnect(); if (out !== musicChimeBus) out.disconnect(); } catch (_) {}
        };
        osc1.start(start); osc2.start(start);
        osc1.stop(start + n.dur + 0.08); osc2.stop(start + n.dur + 0.08);
      } catch (_) {}
    });
  }

  function scheduleCinemaPad(ctx, bar, startTime) {
    var dur = 9.4;
    try {
      var sub = ctx.createOscillator(), subEnv = ctx.createGain();
      sub.type = 'sine'; sub.frequency.setValueAtTime(bar.bass, startTime);
      subEnv.gain.setValueAtTime(0.0001, startTime);
      subEnv.gain.linearRampToValueAtTime(0.11, startTime + 2.4);
      subEnv.gain.linearRampToValueAtTime(0.09, startTime + 6.4);
      subEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      sub.connect(subEnv); subEnv.connect(musicPadBus);
      activeMusicNodes.add(sub);
      sub.onended = function () { activeMusicNodes.delete(sub); try { sub.disconnect(); subEnv.disconnect(); } catch (_) {} };
      sub.start(startTime); sub.stop(startTime + dur + 0.08);
    } catch (_) {}

    bar.pad.forEach(function (freq, idx) {
      try {
        var oscL = ctx.createOscillator(), oscR = ctx.createOscillator(), env = ctx.createGain();
        var panPos = ((idx / Math.max(1, bar.pad.length - 1)) - 0.5) * 0.9;
        var out = createSafePanner(ctx, panPos, musicPadBus);
        oscL.type = 'sine'; oscR.type = 'sine';
        oscL.frequency.setValueAtTime(freq, startTime); oscR.frequency.setValueAtTime(freq, startTime);
        oscL.detune.setValueAtTime(-3.5, startTime); oscR.detune.setValueAtTime(3.5, startTime);
        var amp = idx === 0 ? 0.055 : (idx >= 3 ? 0.032 : 0.042);
        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.linearRampToValueAtTime(amp, startTime + 2.8);
        env.gain.linearRampToValueAtTime(amp * 0.88, startTime + 6.2);
        env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
        oscL.connect(env); oscR.connect(env); env.connect(out);
        activeMusicNodes.add(oscL); activeMusicNodes.add(oscR);
        oscL.onended = function () {
          activeMusicNodes.delete(oscL); activeMusicNodes.delete(oscR);
          try { oscL.disconnect(); oscR.disconnect(); env.disconnect(); if (out !== musicPadBus) out.disconnect(); } catch (_) {}
        };
        oscL.start(startTime); oscR.start(startTime);
        oscL.stop(startTime + dur + 0.08); oscR.stop(startTime + dur + 0.08);
      } catch (_) {}
    });
  }

  function scheduleCinemaFeltNote(ctx, note, startTime) {
    try {
      var osc1 = ctx.createOscillator(), osc2 = ctx.createOscillator(), osc3 = ctx.createOscillator();
      var g2 = ctx.createGain(), g3 = ctx.createGain(), bodyFilter = ctx.createBiquadFilter(), env = ctx.createGain();
      osc1.type = 'sine'; osc1.frequency.setValueAtTime(note.freq, startTime);
      osc2.type = 'sine'; osc2.frequency.setValueAtTime(note.freq * 2, startTime);
      osc3.type = 'sine'; osc3.frequency.setValueAtTime(note.freq * 3, startTime);
      g2.gain.setValueAtTime(0.20 * note.vel, startTime); g2.gain.exponentialRampToValueAtTime(0.001, startTime + 1.15);
      g3.gain.setValueAtTime(0.055 * note.vel, startTime); g3.gain.exponentialRampToValueAtTime(0.0008, startTime + 0.42);
      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.setValueAtTime(Math.min(2800, note.freq * 3.8), startTime);
      bodyFilter.frequency.exponentialRampToValueAtTime(Math.max(460, note.freq * 1.35), startTime + 1.9);
      bodyFilter.Q.value = 0.6;
      var peak = 0.12 * note.vel;
      env.gain.setValueAtTime(0.0001, startTime);
      env.gain.linearRampToValueAtTime(peak, startTime + 0.022);
      env.gain.exponentialRampToValueAtTime(peak * 0.45, startTime + 0.55);
      env.gain.exponentialRampToValueAtTime(0.0001, startTime + note.dur);
      var panPos = Math.max(-0.42, Math.min(0.42, (note.freq - 520) / 720));
      var out = createSafePanner(ctx, panPos, musicPianoBus);
      osc1.connect(bodyFilter); osc2.connect(g2); g2.connect(bodyFilter); osc3.connect(g3); g3.connect(bodyFilter);
      bodyFilter.connect(env); env.connect(out);
      activeMusicNodes.add(osc1); activeMusicNodes.add(osc2); activeMusicNodes.add(osc3);
      osc1.onended = function () {
        activeMusicNodes.delete(osc1); activeMusicNodes.delete(osc2); activeMusicNodes.delete(osc3);
        try { osc1.disconnect(); osc2.disconnect(); osc3.disconnect(); g2.disconnect(); g3.disconnect(); bodyFilter.disconnect(); env.disconnect(); if (out !== musicPianoBus) out.disconnect(); } catch (_) {}
      };
      osc1.start(startTime); osc2.start(startTime); osc3.start(startTime);
      osc1.stop(startTime + note.dur + 0.08); osc2.stop(startTime + note.dur + 0.08); osc3.stop(startTime + note.dur + 0.08);
    } catch (_) {}
  }

  function runCinemaLookahead() {
    if (!musicOn || !musicAudioCtx || (global.document && global.document.hidden)) return;
    var ctx = musicAudioCtx;
    while (nextBarAudioTime < ctx.currentTime + 0.55) {
      var bar = CINEMA_SCORE_BARS[nextBarIndex % CINEMA_SCORE_BARS.length];
      scheduleCinemaPad(ctx, bar, nextBarAudioTime);
      for (var i = 0; i < bar.motif.length; i++) {
        scheduleCinemaFeltNote(ctx, bar.motif[i], nextBarAudioTime + bar.motif[i].beat);
      }
      nextBarAudioTime += 8.0;
      nextBarIndex += 1;
    }
  }

  function duckMusic(isSpeaking) {
    musicDucked = Boolean(isSpeaking);
    if (!musicOn || !musicAudioCtx || !musicMasterGain) return;
    try {
      var now = musicAudioCtx.currentTime;
      musicMasterGain.gain.cancelScheduledValues(now);
      musicMasterGain.gain.setTargetAtTime(musicDucked ? MUSIC_VOL_SPEAKING : MUSIC_VOL_IDLE, now, musicDucked ? 0.28 : 0.65);
    } catch (_) {}
  }

  function startMusic() {
    var ctx = ensureMusicCtx();
    if (!ctx || !ensureCinemaMusicGraph(ctx)) return;
    if (musicOn) {
      duckMusic(voicePlaying || voiceLoading);
      syncHudUi();
      return;
    }
    musicOn = true;
    nextBarIndex = 0;
    nextBarAudioTime = ctx.currentTime + 0.14;
    try {
      var now = ctx.currentTime;
      var curVal = Number.isFinite(musicMasterGain.gain.value) ? musicMasterGain.gain.value : 0.0001;
      musicMasterGain.gain.cancelScheduledValues(now);
      musicMasterGain.gain.setValueAtTime(Math.max(0.0001, curVal), now);
      musicMasterGain.gain.linearRampToValueAtTime((voicePlaying || voiceLoading) ? MUSIC_VOL_SPEAKING : MUSIC_VOL_IDLE, now + 1.5);
    } catch (_) {}
    runCinemaLookahead();
    clearInterval(musicSchedulerTimer);
    musicSchedulerTimer = setInterval(runCinemaLookahead, 220);
    syncHudUi();
  }

  function stopMusic() {
    musicOn = false;
    clearInterval(musicSchedulerTimer);
    musicSchedulerTimer = null;
    if (musicAudioCtx && musicMasterGain) {
      try {
        var now = musicAudioCtx.currentTime;
        var curVal = Number.isFinite(musicMasterGain.gain.value) ? musicMasterGain.gain.value : 0.0001;
        musicMasterGain.gain.cancelScheduledValues(now);
        musicMasterGain.gain.setValueAtTime(Math.max(0.0001, curVal), now);
        musicMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.42);
      } catch (_) {}
    }
    setTimeout(function () {
      if (musicOn) return;
      activeMusicNodes.forEach(function (osc) { try { osc.stop(); osc.disconnect(); } catch (_) {} });
      activeMusicNodes.clear();
    }, 480);
    syncHudUi();
  }

  // ==========================================================================
  // 3. BIT-TRANSPARENT NATIVE OS AUDIO VOICE ENGINE (ZERO CRACKLE / ZERO LOW-PASS)
  // ==========================================================================
  var nativeVoiceEl = null;
  var nativeUnlocked = false;
  var voiceSessionId = 0;
  var voicePlaying = false;
  var voiceLoading = false;
  var activeGapTimer = null;
  var edgeMissMap = {};
  var blobUrlCache = {};
  var inflightBlobMap = {};

  try {
    nativeVoiceEl = new Audio();
    nativeVoiceEl.playsInline = true;
    nativeVoiceEl.setAttribute('playsinline', '');
    nativeVoiceEl.preload = 'auto';
    nativeVoiceEl.volume = 0.98;
  } catch (_) {}

  function unlockNativeVoiceEl() {
    if (!nativeVoiceEl || nativeUnlocked) return;
    try {
      nativeVoiceEl.muted = true;
      nativeVoiceEl.src = SILENT_UNLOCK_WAV;
      var p = nativeVoiceEl.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          nativeUnlocked = true;
          try { nativeVoiceEl.pause(); nativeVoiceEl.currentTime = 0; } catch (_) {}
          nativeVoiceEl.muted = false;
        }).catch(function () { nativeVoiceEl.muted = false; });
      } else {
        nativeUnlocked = true;
        nativeVoiceEl.muted = false;
      }
    } catch (_) {
      try { nativeVoiceEl.muted = false; } catch (__) {}
    }
  }

  function openAudioDb() {
    return new Promise(function (resolve) {
      try {
        if (!global.indexedDB || !global.location.origin || global.location.origin === 'null') return resolve(null);
        var req = global.indexedDB.open('coerj_keynote_audio_db_v2', 1);
        req.onupgradeneeded = function (ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains('clips')) db.createObjectStore('clips');
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (_) { resolve(null); }
    });
  }

  async function idbGet(key) {
    var db = await openAudioDb();
    if (!db) return null;
    return await new Promise(function (resolve) {
      try {
        var req = db.transaction('clips', 'readonly').objectStore('clips').get(key);
        req.onsuccess = function () {
          var r = req.result;
          resolve(r instanceof Blob && r.size >= MIN_VALID_AUDIO_BYTES ? r : null);
        };
        req.onerror = function () { resolve(null); };
      } catch (_) { resolve(null); }
    });
  }

  async function idbPut(key, blob) {
    if (!(blob instanceof Blob) || blob.size < MIN_VALID_AUDIO_BYTES) return;
    var db = await openAudioDb();
    if (!db) return;
    try { db.transaction('clips', 'readwrite').objectStore('clips').put(blob, key); } catch (_) {}
  }

  function base64ToWavBlob(b64, sampleRate) {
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
      if (raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46) {
        return new Blob([raw], { type: 'audio/wav' });
      }
      var sr = sampleRate || 24000;
      var dataLen = raw.byteLength - (raw.byteLength % 2);
      var buf = new ArrayBuffer(44 + dataLen);
      var v = new DataView(buf);
      var ws = function (o, s) { for (var j = 0; j < s.length; j++) v.setUint8(o + j, s.charCodeAt(j)); };
      ws(0, 'RIFF'); v.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      ws(36, 'data'); v.setUint32(40, dataLen, true);
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return new Blob([buf], { type: 'audio/wav' });
    } catch (_) { return null; }
  }

  function extractTtsPayload(data, depth) {
    if (!data || typeof data !== 'object' || (depth || 0) > 3) return { b64: '', sampleRate: 24000 };
    var keys = ['audioBase64', 'audio', 'audioContent', 'base64', 'audioUrl', 'data'];
    for (var i = 0; i < keys.length; i++) {
      if (typeof data[keys[i]] === 'string' && data[keys[i]].length > 64) return { b64: data[keys[i]], sampleRate: 24000 };
    }
    var inline = data.inlineData || null;
    if (!inline && data.candidates && data.candidates[0] && data.candidates[0].content && Array.isArray(data.candidates[0].content.parts)) {
      var found = data.candidates[0].content.parts.find(function (p) { return p && p.inlineData && typeof p.inlineData.data === 'string' && p.inlineData.data.length > 64; });
      if (found) inline = found.inlineData;
    }
    if (inline && typeof inline.data === 'string' && inline.data.length > 64) {
      var m = String(inline.mimeType || '').match(/rate=(\d+)/i);
      return { b64: inline.data, sampleRate: m && m[1] ? (parseInt(m[1], 10) || 24000) : 24000 };
    }
    var nested = ['data', 'result', 'payload', 'response'];
    for (var j = 0; j < nested.length; j++) {
      if (data[nested[j]] && typeof data[nested[j]] === 'object') {
        var sub = extractTtsPayload(data[nested[j]], (depth || 0) + 1);
        if (sub.b64) return sub;
      }
    }
    return { b64: '', sampleRate: 24000 };
  }

  async function tryFetchEdgeAudio(seg) {
    if (!seg || !seg.edgeFile || edgeMissMap[seg.edgeFile]) return null;
    var baseDir = isRealHostEnv() ? EDGE_AUDIO_BASE : 'https://learn.coerj.com/audio/';
    var url = baseDir + encodeURIComponent(seg.edgeFile) + '.wav?v=' + AUDIO_VER;
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 3500) : null;
    try {
      var res = await fetch(url, { cache: 'force-cache', signal: ctrl ? ctrl.signal : undefined });
      if (tm) clearTimeout(tm);
      if (!res.ok) { edgeMissMap[seg.edgeFile] = true; return null; }
      var ct = String(res.headers.get('content-type') || '').toLowerCase();
      if (ct.indexOf('text/html') !== -1 || ct.indexOf('application/json') !== -1) { edgeMissMap[seg.edgeFile] = true; return null; }
      var blob = await res.blob();
      if (blob && blob.size >= MIN_VALID_AUDIO_BYTES) return blob;
    } catch (_) {
      if (tm) clearTimeout(tm);
    }
    return null;
  }

  function resolveSegmentBlobUrl(seg) {
    if (!seg) return Promise.resolve('');
    var cacheKey = 'kn_v99_' + seg.key;
    if (blobUrlCache[cacheKey]) return Promise.resolve(blobUrlCache[cacheKey]);
    if (inflightBlobMap[cacheKey]) return inflightBlobMap[cacheKey];

    var job = (async function () {
      try {
        var blob = await tryFetchEdgeAudio(seg);
        if (!blob) blob = await idbGet(cacheKey);
        if (!blob) {
          var endpoints = resolveGatewayEndpoints();
          for (var e = 0; e < endpoints.length; e++) {
            var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
            var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 18000) : null;
            try {
              var res = await fetch(endpoints[e], {
                method: 'POST',
                redirect: 'follow',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({ action: 'callGeminiTTS', text: seg.text, style: '', voiceName: seg.voiceName || 'Sulafat' }),
                signal: ctrl ? ctrl.signal : undefined
              });
              if (tm) clearTimeout(tm);
              if (!res.ok) continue;
              var ex = extractTtsPayload(JSON.parse((await res.text()) || '{}'));
              if (ex.b64) {
                var b = base64ToWavBlob(ex.b64, ex.sampleRate);
                if (b && b.size >= MIN_VALID_AUDIO_BYTES) {
                  blob = b;
                  idbPut(cacheKey, blob);
                  break;
                }
              }
            } catch (_) {
              if (tm) clearTimeout(tm);
            }
          }
        }
        if (blob) {
          var u = URL.createObjectURL(blob);
          blobUrlCache[cacheKey] = u;
          return u;
        }
        return '';
      } finally {
        delete inflightBlobMap[cacheKey];
      }
    })();

    inflightBlobMap[cacheKey] = job;
    return job;
  }

  function stopVoice() {
    voiceSessionId += 1;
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
    duckMusic(false);
    syncHudUi();
  }

  function stopAll() {
    stopVoice();
    stopMusic();
  }

  function playNativeUrl(url, sid) {
    return new Promise(function (resolve) {
      if (!nativeVoiceEl || !url || voiceSessionId !== sid) return resolve(false);
      var done = false;
      var fin = function (ok) { if (!done) { done = true; resolve(ok); } };
      try {
        nativeVoiceEl.muted = false;
        nativeVoiceEl.volume = 0.98;
        nativeVoiceEl.onended = function () { fin(voiceSessionId === sid); };
        nativeVoiceEl.onerror = function () { fin(false); };
        nativeVoiceEl.src = url;
        nativeVoiceEl.load();
        var p = nativeVoiceEl.play();
        if (p && typeof p.catch === 'function') p.catch(function () { fin(false); });
      } catch (_) { fin(false); }
    });
  }

  async function startKeynoteNarration(langOverride) {
    var useLang = (langOverride === 'en' || langOverride === 'th') ? langOverride : currentLang;
    var segs = KEYNOTE_SEGMENTS_BY_LANG[useLang] || KEYNOTE_SEGMENTS_BY_LANG.th;

    stopVoice();
    unlockNativeVoiceEl();
    if (!musicOn) startMusic();

    var sid = ++voiceSessionId;
    voicePlaying = true;
    voiceLoading = true;
    duckMusic(true);
    syncHudUi();

    for (var i = 0; i < segs.length; i++) {
      if (voiceSessionId !== sid) return;
      var seg = segs[i];
      var url = await resolveSegmentBlobUrl(seg);
      if (voiceSessionId !== sid) return;

      if (i + 1 < segs.length) resolveSegmentBlobUrl(segs[i + 1]).catch(function () {});
      if (!url) break;

      voiceLoading = false;
      duckMusic(true);
      syncHudUi();

      var ok = await playNativeUrl(url, sid);
      if (!ok || voiceSessionId !== sid) break;

      if (i < segs.length - 1 && seg.gapAfterMs > 0) {
        await new Promise(function (r) { activeGapTimer = setTimeout(r, seg.gapAfterMs); });
      }
    }

    if (voiceSessionId === sid) {
      voicePlaying = false;
      voiceLoading = false;
      duckMusic(false);
      syncHudUi();
    }
  }

  // ==========================================================================
  // 4. LANGUAGE STATE CONTROLLER & HERO COPY LOCALIZATION
  // ==========================================================================
  var dockEl = null;
  var welcomeOverlayEl = null;
  var btnVoiceEl = null;
  var btnMusicEl = null;
  var dockLangSwitchEl = null;
  var heroLangCapsuleEl = null;
  var origEnterBtnRef = null;
  var welcomeDismissed = false;
  var glideTimerHero = null;
  var glideTimerWelcome = null;

  function broadcastLanguageChange(lang) {
    try { global.localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (_) {}
    try {
      if (global.document && global.document.documentElement) {
        global.document.documentElement.setAttribute('lang', lang);
      }
    } catch (_) {}
    try {
      global.dispatchEvent(new CustomEvent('rjcloud:lang-change', { detail: { lang: lang } }));
    } catch (_) {}
  }

  /**
   * อัปเดตพาดหัวบนฉากต้นดอกท้อ (.hero-dawn-stage) ให้ตรงกับภาษาที่เลือกอย่างนุ่มนวล
   */
  function syncHeroStageCopy(lang) {
    var heroStage = document.querySelector('.hero-dawn-stage');
    if (!heroStage) return;
    var isEn = lang === 'en';
    var nodes = heroStage.querySelectorAll('h1, h2, h3, p, span, div');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.children.length > 0 || el.closest('#rjKeynoteHeroLangCapsule') || el.closest('.hero-lang-capsule')) continue;
      var txt = String(el.textContent || '').trim();
      if (txt === 'ยกระดับทักษะการรับบริจาคและปลูกถ่ายอวัยวะ' || txt === 'Elevating Organ Donation & Transplantation') {
        el.textContent = isEn ? 'Elevating Organ Donation & Transplantation' : 'ยกระดับทักษะการรับบริจาคและปลูกถ่ายอวัยวะ';
      } else if (txt === 'สู่มาตรฐานปี 2027' || txt === 'Toward 2027 Standards') {
        el.textContent = isEn ? 'Toward 2027 Standards' : 'สู่มาตรฐานปี 2027';
      }
    }
  }

  function setLanguage(nextLang, opts) {
    var lang = nextLang === 'en' ? 'en' : 'th';
    var o = opts || {};
    var changed = lang !== currentLang;
    currentLang = lang;
    broadcastLanguageChange(lang);

    // Sync Dock mini switch
    if (dockLangSwitchEl) {
      dockLangSwitchEl.setAttribute('data-lang', lang);
      dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-kn-lang') === lang);
      });
    }

    // Sync Hero Dawn Stage Split Capsule
    if (heroLangCapsuleEl) {
      heroLangCapsuleEl.setAttribute('data-active-lang', lang);
      if (changed) {
        heroLangCapsuleEl.classList.add('is-gliding');
        clearTimeout(glideTimerHero);
        glideTimerHero = setTimeout(function () {
          if (heroLangCapsuleEl) heroLangCapsuleEl.classList.remove('is-gliding');
        }, 480);
      }
      heroLangCapsuleEl.querySelectorAll('.kn-split-btn').forEach(function (b) {
        b.classList.toggle('is-selected', b.getAttribute('data-enter-lang') === lang);
      });
    }

    syncHeroStageCopy(lang);
    syncHudUi();

    // Pre-warm first segment of chosen language
    var pack = KEYNOTE_SEGMENTS_BY_LANG[lang] || KEYNOTE_SEGMENTS_BY_LANG.th;
    if (pack[0]) resolveSegmentBlobUrl(pack[0]).catch(function () {});

    if (changed && (voicePlaying || voiceLoading) && o.syncVoice !== false) {
      startKeynoteNarration(lang);
    }
  }

  // ==========================================================================
  // 5. STYLES (CHAMPAGNE FROSTED SPLIT CAPSULE + MENTOR FAB HERO GUARD)
  // ==========================================================================
  function injectStylesOnce() {
    if (document.getElementById('rj-keynote-v99-style')) return;
    ['rj-keynote-v48-style', 'rj-keynote-v49-style', 'rj-keynote-v51-style', 'rj-keynote-v53-style'].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });
    var st = document.createElement('style');
    st.id = 'rj-keynote-v99-style';
    st.textContent = [
      /* ซ่อนปุ่มลอยพี่เลี้ยง & ถาม AI ชั่วคราวขณะอยู่หน้าต้อนรับต้นดอกท้อ ไม่ให้บัง RAJAVITHI HOSPITAL */
      'body.rj-on-hero-launch #ocMentorFab, body.rj-on-hero-launch #ocMentorDrawer { opacity: 0 !important; pointer-events: none !important; visibility: hidden !important; }',
      '.kn-orig-enter-hidden { display: none !important; }',

      /* Top-Center Frosted Audio & Quick Language Bar */
      '#rjKeynoteDock{position:fixed;left:50%;top:calc(4.45rem + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:35;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(94vw,560px);pointer-events:none;font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .35s ease;}',
      '#rjKeynoteDock.is-hidden{opacity:0;pointer-events:none;}',
      '#rjKeynoteDock .kn-row{display:inline-flex;align-items:center;gap:7px;pointer-events:auto;flex-wrap:wrap;justify-content:center;}',
      '#rjKeynoteDock .kn-btn{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 15px;border-radius:9999px;background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.40);backdrop-filter:blur(20px) saturate(175%);-webkit-backdrop-filter:blur(20px) saturate(175%);box-shadow:0 8px 22px -6px rgba(6,12,28,0.34),inset 0 1px 0 rgba(255,255,255,0.42);color:#ffffff;text-shadow:0 1px 6px rgba(6,12,28,0.58);font-size:11.5px;font-weight:700;cursor:pointer;user-select:none;transition:transform .18s ease,background .2s ease,border-color .2s ease;}',
      '#rjKeynoteDock .kn-btn:hover{transform:translateY(-1px);background:rgba(255,255,255,0.24);border-color:rgba(253,230,138,0.75);}',
      '#rjKeynoteDock .kn-btn.is-on{background:rgba(255,255,255,0.26);border-color:rgba(253,230,138,0.86);}',

      /* Compact Sliding TH | EN Switch in Dock */
      '.kn-mini-lang{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;align-items:center;padding:3px;min-height:36px;min-width:86px;border-radius:9999px;background:rgba(16,20,34,0.46);border:1px solid rgba(253,230,138,0.46);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);user-select:none;}',
      '.kn-mini-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:9999px;background:linear-gradient(180deg,#fffdf8 0%,#f6e9d5 100%);box-shadow:0 4px 12px rgba(0,0,0,0.32);transform:translate3d(0%,0,0);transition:transform .44s cubic-bezier(.22,1,.36,1);pointer-events:none;z-index:1;}',
      '.kn-mini-lang[data-lang="en"] .kn-mini-thumb{transform:translate3d(100%,0,0);}',
      '.kn-mini-opt{position:relative;z-index:2;border:none;background:transparent;padding:4px 9px;font-family:"JetBrains Mono","Prompt",sans-serif;font-size:10.5px;font-weight:700;color:rgba(255,255,255,0.88);cursor:pointer;transition:color .32s ease;}',
      '.kn-mini-opt.is-active{color:#1c1917;}',

      /* Style 1: Champagne Frosted Split Capsule (Liquid-Champagne Sliding Thumb) */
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

      /* Welcome Card Overlay with Champagne Split Capsule */
      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(14,22,44,0.56) 0%,rgba(8,13,28,0.80) 100%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .46s cubic-bezier(.22,1,.36,1),transform .46s cubic-bezier(.22,1,.36,1);}',
      '#rjKeynoteWelcomeOverlay.is-leaving{opacity:0;transform:scale(1.03);pointer-events:none;}',
      '#rjKeynoteWelcomeCard{position:relative;width:min(92vw,470px);border-radius:32px;padding:30px 24px 26px;text-align:center;color:#ffffff;user-select:none;background:linear-gradient(155deg,rgba(255,255,255,0.18) 0%,rgba(255,244,248,0.10) 48%,rgba(16,24,48,0.54) 100%);border:1px solid rgba(253,230,138,0.44);backdrop-filter:blur(26px) saturate(185%);-webkit-backdrop-filter:blur(26px) saturate(185%);box-shadow:0 32px 80px -20px rgba(4,8,24,0.78),inset 0 1px 1px rgba(255,255,255,0.52);}',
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
      btnVoiceEl.textContent = active
        ? (isEn ? '❚❚ Stop AI Voice' : '❚❚ หยุดเสียง AI')
        : (isEn ? '🔊 Listen Keynote (EN)' : '🔊 ฟังแนะนำ e-Learning (ไทย)');
    }
    if (btnMusicEl) {
      btnMusicEl.classList.toggle('is-on', musicOn);
      btnMusicEl.textContent = musicOn
        ? (isEn ? '♪ Dawn Score: On' : '♪ เพลงอรุณรุ่ง: เปิด')
        : (isEn ? '♪ Dawn Score: Off' : '♪ เพลงอรุณรุ่ง: ปิด');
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

  /**
   * แปลงปุ่ม "เข้าสู่ระบบ" เดิมบน .hero-dawn-stage เป็นปุ่มกระจกแชมเปญคู่ (ภาษาไทย | English)
   * โดยซ่อนปุ่ม React เดิมไว้ไม่ให้เกิดปัญหา DOM Reconciliation และสั่งคลิกต่อให้อัตโนมัติหลังเลือกภาษา
   */
  function upgradeHeroEnterButton(heroStage) {
    if (!heroStage) return;
    // หากหน้า index.html มีปุ่มกระจกแชมเปญคู่ (.hero-lang-capsule) ในตัวแล้ว ไม่ต้องสร้างซ้อน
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

        // หน่วงจังหวะเลื่อนแถบแก้วแชมเปญให้สวยงามแล้วเข้าสู่ระบบทันที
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

  function dismissWelcomeCard(shouldPlayAudio, chosenLang) {
    if (welcomeDismissed) return;
    var nextLang = (chosenLang === 'en' || chosenLang === 'th') ? chosenLang : currentLang;
    welcomeDismissed = true;
    if (dockEl) dockEl.classList.remove('is-hidden');

    setLanguage(nextLang, { syncVoice: false });

    if (shouldPlayAudio) {
      unlockNativeVoiceEl();
      playSpatialChime(nextLang === 'en');
      startKeynoteNarration(nextLang);
    }

    if (welcomeOverlayEl) {
      var el = welcomeOverlayEl;
      welcomeOverlayEl = null;
      el.classList.add('is-leaving');
      setTimeout(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, 480);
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
      '<p style="margin:6px 0 16px;font-size:13px;color:rgba(255,255,255,0.92);line-height:1.5;">ระบบอีเลิร์นนิงการรับบริจาคและปลูกถ่ายอวัยวะ<br/>1 Donor Saves 8 Lives • เลือกภาษาเพื่อเริ่มต้น</p>' +
      '<div id="rjWelcomeCapsuleMount" style="display:flex;justify-content:center;"></div>';

    var skipBtn = card.querySelector('#rjKeynoteSkipBtn');
    if (skipBtn) {
      skipBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dismissWelcomeCard(false, currentLang);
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
          setTimeout(function () {
            dismissWelcomeCard(true, chosenLang);
          }, changed ? 240 : 40);
        }
      );
      capMount.appendChild(welcomeCapsule);
    }

    welcomeOverlayEl.appendChild(card);
    document.body.appendChild(welcomeOverlayEl);

    // Pre-warm both TH and EN opening keynote segments quietly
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

    // หากข้ามมาจาก Portal พร้อม ?lang= ให้ข้าม Welcome Overlay ซ้ำซ้อนและเข้าหน้าต้นดอกท้อได้เลย
    var cameFromPortal = false;
    try {
      var p = new URLSearchParams(global.location.search);
      cameFromPortal = Boolean(p.get('lang'));
    } catch (_) {}

    if (!welcomeDismissed) {
      if (cameFromPortal) {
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
