/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — E-LEARNING KEYNOTE VOICE & AMBIENT MODULE (v2027.112)
 * ----------------------------------------------------------------------------
 * File: keynote-launch.js (100% Complete Production Module • Zero Placeholders)
 * Host: learn.coerj.com
 * Public Export: window.RJCLOUD_KEYNOTE
 *
 * Key Features:
 *   1. Bilingual 24kHz Keynote Narration introducing AI Master Ultra & AI Brain 6.0
 *      - Static GitHub Audio (./audio/keynote-1..3.wav & keynote-4-en..6-en.wav)
 *      - Automatic Cloudflare Worker TTS Fallback (organ-cloud-api • Sulafat 24kHz)
 *   2. Synchronous Click-Gesture Audio Unlock (iOS Safari / Android Chrome Safe)
 *   3. Procedural 60 BPM Dawn Ambient Music (Web Audio API + Stereo Hall Reverb)
 *      with Automatic Ducking whenever AI Narration is speaking
 *   4. Collapsible Top-Center Audio Pill (#rjKeynoteDock) — Stop AI / Music / TH-EN
 *      (Zero bottom obstruction on mobile; auto-collapses when tapping outside)
 *   5. Seamless Integration with learning-index.html Inline Sign-In Gate Card
 *      (window.__RJ_INLINE_SIGNIN_GATE === true) and global rjcloud:lang-change
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.112-ai-master-ultra-audio';
  if (global.RJCLOUD_KEYNOTE && global.RJCLOUD_KEYNOTE.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, BILINGUAL KEYNOTE SCRIPT & GLOBAL LANGUAGE SYNC
  // ==========================================================================
  var AUDIO_BASE_DIR = './audio/';
  var AUDIO_VER = '2027112';
  var WORKER_TTS_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var LANG_STORAGE_KEY = 'rjcloud_lang_v2';
  var SILENT_UNLOCK_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var MIN_AUDIO_BYTES = 2400;

  var KEYNOTE_SEGMENTS_BY_LANG = {
    th: [
      {
        id: 'kn_1',
        lang: 'th',
        file: 'keynote-1.wav',
        gapAfterMs: 260,
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน สู่สถาบันเรียนรู้ออนไลน์ ออร์แกน คลาวด์ สองจุดศูนย์ โดยศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถีค่ะ พื้นที่เรียนรู้ครบห้าขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน ยี่สิบบทเรียนคลินิก ระบบเทียบโอนชั่วโมงอบรมออนไซต์ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสองภาษาค่ะ'
      },
      {
        id: 'kn_2',
        lang: 'th',
        file: 'keynote-2.wav',
        gapAfterMs: 260,
        text: 'และขอแนะนำผู้ช่วยส่วนตัวคนใหม่ล่าสุด พี่เลี้ยง เอไอ มาสเตอร์ อัลตรา อาจารย์พี่เลี้ยงคลินิกอัจฉริยะ ที่จะจดจำความก้าวหน้าและอยู่เคียงข้างท่านตลอดสิบขั้นตอนจนเรียนจบหลักสูตรค่ะ เพียงแตะปุ่ม พี่เลี้ยง เอไอ มุมล่างซ้าย ท่านสามารถพิมพ์หรือกดไมค์พูดถามได้ทุกข้อสงสัยจากเนื้อหาจริงทั้งยี่สิบบทเรียน พร้อมวิเคราะห์จุดอ่อนเฉพาะบุคคล พาวาร์ปเปิดบทเรียนสำคัญได้ทันที และมีโหมดติวข้อสอบด่วน แฟลช ควิซ ช่วยเตรียมความพร้อมให้ท่านสอบผ่านเกณฑ์แปดสิบเปอร์เซ็นต์อย่างมั่นใจค่ะ'
      },
      {
        id: 'kn_3',
        lang: 'th',
        file: 'keynote-3.wav',
        gapAfterMs: 0,
        text: 'พร้อมสัมผัสห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชา ขับเคลื่อนด้วย เอไอ เบรน หกจุดศูนย์ อัลติเมท เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        id: 'kn_4',
        lang: 'en',
        file: 'keynote-4-en.wav',
        gapAfterMs: 260,
        text: 'Welcome, healthcare professionals, to the Organ Cloud 2.0 e-Learning Academy by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, offering a streamlined five-step clinical pathway across twenty modules and QR-verified bilingual digital certificates.'
      },
      {
        id: 'kn_5',
        lang: 'en',
        file: 'keynote-5-en.wav',
        gapAfterMs: 260,
        text: 'Meet your new personal clinical mentor, AI Master Ultra, built to remember your progress and guide you across all ten stages through graduation. Simply tap AI Master at the bottom left to type or speak any clinical question grounded in all twenty modules, receive personalized weakness coaching, jump straight to key lessons, and practice with Flash Quizzes to pass your Post-test with confidence.'
      },
      {
        id: 'kn_6',
        lang: 'en',
        file: 'keynote-6-en.wav',
        gapAfterMs: 0,
        text: 'And experience our interactive 3D AI Skill Lab powered by AI Brain 6.0 Ultimate. Because one donor can save up to eight lives, welcome aboard. Thank you.'
      }
    ]
  };

  // ==========================================================================
  // 2. INTERNAL STATE & HOST DETECTION
  // ==========================================================================
  function detectInitialLang() {
    try {
      var qp = new URLSearchParams(global.location.search);
      var qL = String(qp.get('lang') || '').toLowerCase();
      if (qL === 'en' || qL === 'th') return qL;
      var attr = String(document.documentElement.getAttribute('lang') || '').toLowerCase();
      if (attr === 'en' || attr === 'th') return attr;
      var saved = String(localStorage.getItem(LANG_STORAGE_KEY) || '').toLowerCase();
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
  }

  var state = {
    lang: detectInitialLang(),
    voicePlaying: false,
    musicPlaying: false,
    welcomeDismissed: Boolean(global.__RJ_INLINE_SIGNIN_GATE),
    voiceToken: 0
  };

  var dockEl = null;
  var welcomeEl = null;
  var dockCollapsed = true;

  var nativeAudio = null;
  var audioUnlocked = false;
  var gapTimer = null;
  var clipUrlCache = {};
  var missingStatic = {};

  try {
    nativeAudio = new Audio();
    nativeAudio.playsInline = true;
    nativeAudio.setAttribute('playsinline', '');
    nativeAudio.preload = 'auto';
    nativeAudio.volume = 0.98;
  } catch (_) {}

  // ==========================================================================
  // 3. PROCEDURAL 60 BPM DAWN AMBIENT MUSIC ENGINE (STEREO HALL + DUCKING)
  // ==========================================================================
  var musicCtx = null;
  var musicMaster = null;
  var musicReverb = null;
  var musicTimer = null;
  var musicChordIdx = 0;

  var AMBIENT_CHORDS = [
    [261.63, 329.63, 392.00, 493.88], // Cmaj7
    [220.00, 261.63, 329.63, 392.00], // Am7
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [196.00, 246.94, 293.66, 392.00]  // G6
  ];

  function createHallImpulse(ac, durSec, decay) {
    var sr = ac.sampleRate;
    var len = Math.floor(sr * durSec);
    var buf = ac.createBuffer(2, len, sr);
    for (var ch = 0; ch < 2; ch++) {
      var data = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
    }
    return buf;
  }

  function ensureMusicCtx() {
    try {
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      if (!musicCtx) {
        musicCtx = new AC();
        musicMaster = musicCtx.createGain();
        musicMaster.gain.setValueAtTime(0.0001, musicCtx.currentTime);
        musicMaster.connect(musicCtx.destination);

        musicReverb = musicCtx.createConvolver();
        musicReverb.buffer = createHallImpulse(musicCtx, 2.2, 2.8);
        var wet = musicCtx.createGain();
        wet.gain.setValueAtTime(0.42, musicCtx.currentTime);
        musicReverb.connect(wet);
        wet.connect(musicMaster);
      }
      if (musicCtx.state === 'suspended') {
        musicCtx.resume().catch(function () {});
      }
      return musicCtx;
    } catch (_) {
      return null;
    }
  }

  function updateMusicDucking() {
    if (!musicCtx || !musicMaster) return;
    try {
      var target = !state.musicPlaying ? 0.0001 : (state.voicePlaying ? 0.045 : 0.14);
      musicMaster.gain.setTargetAtTime(target, musicCtx.currentTime, 0.25);
    } catch (_) {}
  }

  function triggerAmbientChord() {
    if (!state.musicPlaying) return;
    var ac = ensureMusicCtx();
    if (!ac || !musicMaster) return;
    var chord = AMBIENT_CHORDS[musicChordIdx % AMBIENT_CHORDS.length];
    musicChordIdx += 1;
    var t0 = ac.currentTime + 0.02;

    for (var i = 0; i < chord.length; i++) {
      try {
        var osc = ac.createOscillator();
        var lpf = ac.createBiquadFilter();
        var env = ac.createGain();
        osc.type = i === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(chord[i], t0);
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(920, t0);

        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(i === 0 ? 0.14 : 0.09, t0 + 1.15);
        env.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.2);

        osc.connect(lpf);
        lpf.connect(env);
        env.connect(musicMaster);
        if (musicReverb) env.connect(musicReverb);

        osc.start(t0 + i * 0.08);
        osc.stop(t0 + 4.35);
      } catch (_) {}
    }
  }

  function startMusic() {
    if (state.musicPlaying) return;
    var ac = ensureMusicCtx();
    if (!ac) return;
    state.musicPlaying = true;
    updateMusicDucking();
    triggerAmbientChord();
    clearInterval(musicTimer);
    musicTimer = setInterval(triggerAmbientChord, 4000);
    syncHudUi();
  }

  function stopMusic() {
    state.musicPlaying = false;
    clearInterval(musicTimer);
    musicTimer = null;
    updateMusicDucking();
    syncHudUi();
  }

  function toggleMusic() {
    if (state.musicPlaying) stopMusic();
    else startMusic();
  }

  // ==========================================================================
  // 4. 24kHz STUDIO VOICE ENGINE (STATIC WAV + WORKER FALLBACK)
  // ==========================================================================
  function unlockVoiceSync() {
    if (!nativeAudio || audioUnlocked) return;
    try {
      nativeAudio.muted = true;
      nativeAudio.src = SILENT_UNLOCK_WAV;
      var p = nativeAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          audioUnlocked = true;
          try { nativeAudio.pause(); nativeAudio.currentTime = 0; } catch (_) {}
          nativeAudio.muted = false;
        }).catch(function () {
          try { nativeAudio.muted = false; } catch (_) {}
        });
      } else {
        audioUnlocked = true;
        nativeAudio.muted = false;
      }
    } catch (_) {
      try { nativeAudio.muted = false; } catch (__) {}
    }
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
      if (raw[0] === 0x52 && raw[1] === 0x49 && raw[8] === 0x57 && raw[9] === 0x41) {
        return new Blob([raw], { type: 'audio/wav' });
      }
      var sr = sampleRate || 24000;
      var dataLen = raw.byteLength - (raw.byteLength % 2);
      var buf = new ArrayBuffer(44 + dataLen);
      var dv = new DataView(buf);
      var ws = function (o, s) { for (var j = 0; j < s.length; j++) dv.setUint8(o + j, s.charCodeAt(j)); };
      ws(0, 'RIFF'); dv.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true);
      dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      ws(36, 'data'); dv.setUint32(40, dataLen, true);
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return new Blob([buf], { type: 'audio/wav' });
    } catch (_) {
      return null;
    }
  }

  async function resolveSegmentUrl(seg) {
    if (!seg) return '';
    if (clipUrlCache[seg.id]) return clipUrlCache[seg.id];

    // 1. Try Static GitHub 24kHz WAV first (./audio/keynote-*.wav)
    if (seg.file && !missingStatic[seg.file]) {
      var staticUrl = AUDIO_BASE_DIR + encodeURIComponent(seg.file) + '?v=' + AUDIO_VER;
      try {
        var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
        var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 4500) : null;
        var res = await fetch(staticUrl, { cache: 'force-cache', signal: ctrl ? ctrl.signal : undefined });
        if (tm) clearTimeout(tm);
        if (res.ok) {
          var ct = String(res.headers.get('content-type') || '').toLowerCase();
          if (ct.indexOf('text/html') === -1 && ct.indexOf('application/json') === -1) {
            var blob = await res.blob();
            if (blob && blob.size >= MIN_AUDIO_BYTES) {
              var objUrl = URL.createObjectURL(blob);
              clipUrlCache[seg.id] = objUrl;
              return objUrl;
            }
          }
        }
        missingStatic[seg.file] = true;
      } catch (_) {
        missingStatic[seg.file] = true;
      }
    }

    // 2. Fallback to Cloudflare Worker 24kHz TTS (Sulafat)
    try {
      var wCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var wTm = wCtrl ? setTimeout(function () { try { wCtrl.abort(); } catch (_) {} }, 15000) : null;
      var wRes = await fetch(WORKER_TTS_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', text: seg.text, voiceName: 'Sulafat' }),
        signal: wCtrl ? wCtrl.signal : undefined
      });
      if (wTm) clearTimeout(wTm);
      if (wRes.ok) {
        var parsed = JSON.parse((await wRes.text()) || '{}');
        var b64 = (parsed.inlineData && parsed.inlineData.data) || parsed.audioBase64 || parsed.audio || '';
        if (b64) {
          var wavBlob = base64ToWavBlob(b64, 24000);
          if (wavBlob && wavBlob.size >= MIN_AUDIO_BYTES) {
            var wUrl = URL.createObjectURL(wavBlob);
            clipUrlCache[seg.id] = wUrl;
            return wUrl;
          }
        }
      }
    } catch (_) {}

    return '';
  }

  function playUrlOnce(url, token) {
    return new Promise(function (resolve) {
      if (!nativeAudio || !url || state.voiceToken !== token) return resolve(false);
      var settled = false;
      var guard = null;
      var done = function (ok) {
        if (settled) return;
        settled = true;
        clearTimeout(guard);
        try { nativeAudio.onended = null; nativeAudio.onerror = null; } catch (_) {}
        resolve(ok);
      };
      guard = setTimeout(function () { done(false); }, 65000);
      try {
        nativeAudio.muted = false;
        nativeAudio.volume = 0.98;
        nativeAudio.onended = function () { done(state.voiceToken === token); };
        nativeAudio.onerror = function () { done(false); };
        nativeAudio.src = url;
        nativeAudio.load();
        var p = nativeAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () { done(false); });
        }
      } catch (_) {
        done(false);
      }
    });
  }

  function stopNarration() {
    state.voiceToken += 1;
    state.voicePlaying = false;
    clearTimeout(gapTimer);
    gapTimer = null;
    if (nativeAudio) {
      try {
        nativeAudio.onended = null;
        nativeAudio.onerror = null;
        nativeAudio.pause();
        nativeAudio.currentTime = 0;
      } catch (_) {}
    }
    updateMusicDucking();
    syncHudUi();
  }

  async function startNarration(langOverride) {
    var useLang = langOverride === 'en' ? 'en' : (langOverride === 'th' ? 'th' : state.lang);
    var segs = KEYNOTE_SEGMENTS_BY_LANG[useLang] || KEYNOTE_SEGMENTS_BY_LANG.th;

    stopNarration();
    unlockVoiceSync();

    var myToken = ++state.voiceToken;
    state.voicePlaying = true;
    updateMusicDucking();
    syncHudUi();

    for (var i = 0; i < segs.length; i++) {
      if (state.voiceToken !== myToken) return false;
      if (i + 1 < segs.length) resolveSegmentUrl(segs[i + 1]).catch(function () {});
      var url = await resolveSegmentUrl(segs[i]);
      if (state.voiceToken !== myToken) return false;
      if (!url) break;
      var ok = await playUrlOnce(url, myToken);
      if (!ok || state.voiceToken !== myToken) break;
      if (i < segs.length - 1 && segs[i].gapAfterMs > 0) {
        await new Promise(function (r) { gapTimer = setTimeout(r, segs[i].gapAfterMs); });
      }
    }

    if (state.voiceToken === myToken) {
      state.voicePlaying = false;
      updateMusicDucking();
      syncHudUi();
    }
    return true;
  }

  // ==========================================================================
  // 5. LANGUAGE SYNC & WELCOME OVERLAY DISMISSAL
  // ==========================================================================
  function setLanguage(nextLang, opts) {
    var lang = nextLang === 'en' ? 'en' : 'th';
    var o = opts || {};
    var changed = lang !== state.lang;
    var wasPlaying = state.voicePlaying;
    state.lang = lang;

    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (_) {}
    try { document.documentElement.setAttribute('lang', lang); } catch (_) {}

    if (o.broadcast !== false) {
      try {
        global.dispatchEvent(new CustomEvent('rjcloud:lang-change', { detail: { lang: lang, source: 'keynote' } }));
      } catch (_) {}
    }

    syncHudUi();

    if (changed && wasPlaying && o.syncVoice !== false) {
      startNarration(lang);
    }
  }

  function dismissWelcome(withVoice) {
    state.welcomeDismissed = true;
    if (welcomeEl) {
      welcomeEl.classList.add('is-leaving');
      setTimeout(function () {
        if (welcomeEl) welcomeEl.style.display = 'none';
      }, 360);
    }
    if (withVoice) {
      unlockVoiceSync();
      startNarration(state.lang);
    } else {
      stopNarration();
    }
    syncHudUi();
  }

  // ==========================================================================
  // 6. COLLAPSIBLE TOP-CENTER AUDIO PILL (#rjKeynoteDock) & STYLES
  // ==========================================================================
  function injectStyles() {
    if (document.getElementById('rj-keynote-v112-style')) return;
    var st = document.createElement('style');
    st.id = 'rj-keynote-v112-style';
    st.textContent = [
      '#rjKeynoteDock{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:120;display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:9999px;background:rgba(255,255,255,0.88);backdrop-filter:blur(22px) saturate(185%);-webkit-backdrop-filter:blur(22px) saturate(185%);border:1px solid rgba(255,255,255,0.96);box-shadow:0 12px 28px -10px rgba(15,23,42,0.18),inset 0 1px 0 #ffffff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Inter","Anuphan",sans-serif;font-size:11.5px;color:#1d1d1f;max-width:94vw;transition:all 0.24s cubic-bezier(0.22,1,0.36,1);}',
      'html[data-theme="dark"] #rjKeynoteDock{background:rgba(15,22,36,0.90);border-color:rgba(255,255,255,0.16);box-shadow:0 14px 32px -10px rgba(0,0,0,0.68);color:#f8fafc;}',
      '#rjKeynoteDock.is-collapsed .rjkn-expanded{display:none!important;}',
      '#rjKeynoteDock:not(.is-collapsed) .rjkn-collapsed-btn{display:none!important;}',

      '.rjkn-collapsed-btn{display:inline-flex;align-items:center;gap:6px;border:none;background:transparent;color:inherit;padding:3px 6px;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;touch-action:manipulation;}',
      '.rjkn-live-dot{width:7px;height:7px;border-radius:9999px;background:#94a3b8;flex-shrink:0;transition:background 0.2s ease,box-shadow 0.2s ease;}',
      '.rjkn-live-dot.is-live{background:#10b981;box-shadow:0 0 8px #34d399;animation:rjknPulse 1.5s infinite;}',
      '@keyframes rjknPulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.55;transform:scale(0.84);}}',

      '.rjkn-expanded{display:inline-flex;align-items:center;gap:5px;flex-wrap:nowrap;}',
      '.rjkn-pill-btn{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:9999px;border:1px solid rgba(15,23,42,0.08);background:rgba(241,245,249,0.88);color:#1e293b;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;touch-action:manipulation;transition:all 0.16s ease;}',
      'html[data-theme="dark"] .rjkn-pill-btn{background:rgba(255,255,255,0.09);border-color:rgba(255,255,255,0.14);color:#e2e8f0;}',
      '.rjkn-pill-btn.is-active{background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);border-color:rgba(161,98,7,0.30);color:#854d0e;}',
      'html[data-theme="dark"] .rjkn-pill-btn.is-active{background:rgba(20,184,166,0.22);border-color:rgba(94,234,212,0.42);color:#5eead4;}',

      '.rjkn-lang-wrap{display:inline-flex;align-items:center;padding:2px;border-radius:9999px;background:rgba(15,23,42,0.07);}',
      'html[data-theme="dark"] .rjkn-lang-wrap{background:rgba(255,255,255,0.10);}',
      '.rjkn-lang-opt{border:none;background:transparent;padding:3px 8px;border-radius:9999px;font-family:"JetBrains Mono",monospace;font-size:10px;font-weight:700;color:#64748b;cursor:pointer;}',
      '.rjkn-lang-opt.is-active{background:#0f766e;color:#ffffff;}',
      'html[data-theme="dark"] .rjkn-lang-opt.is-active{background:#5eead4;color:#0f172a;}',

      '.rjkn-fold-btn{width:26px;height:26px;border-radius:9999px;border:none;background:rgba(15,23,42,0.06);color:#475569;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;}',
      'html[data-theme="dark"] .rjkn-fold-btn{background:rgba(255,255,255,0.10);color:#cbd5e1;}',

      /* Fallback Standalone Welcome Overlay (Hidden automatically when inline gate is active) */
      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;z-index:160;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 18px;text-align:center;background:linear-gradient(160deg,#f7f9fc 0%,#e7edf4 100%);color:#1d1d1f;transition:opacity 0.35s ease,transform 0.35s ease;}',
      'html[data-theme="dark"] #rjKeynoteWelcomeOverlay{background:linear-gradient(160deg,#070b14 0%,#0d1526 100%);color:#f8fafc;}',
      '#rjKeynoteWelcomeOverlay.is-leaving{opacity:0;transform:scale(1.03);pointer-events:none;}',
      '.rjkn-gate-card{width:100%;max-width:380px;display:flex;flex-direction:column;align-items:center;gap:14px;}',
      '.rjkn-enter-btn{width:100%;min-height:56px;padding:10px 22px;border-radius:9999px;border:1px solid #ffffff;background:linear-gradient(180deg,#fffdf7 0%,#fbf0df 100%);color:#1c1917;font-size:15px;font-weight:600;cursor:pointer;box-shadow:0 12px 26px -8px rgba(133,77,14,0.28);}',
      '.rjkn-skip-btn{border:none;background:transparent;color:#64748b;font-size:12px;font-weight:500;cursor:pointer;padding:6px 14px;}',
      '@media print{#rjKeynoteDock,#rjKeynoteWelcomeOverlay{display:none!important;}}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function syncHudUi() {
    if (!dockEl) return;
    var isEn = state.lang === 'en';
    dockEl.classList.toggle('is-collapsed', dockCollapsed);

    var dot = dockEl.querySelector('#rjknLiveDot');
    if (dot) dot.classList.toggle('is-live', state.voicePlaying || state.musicPlaying);

    var summaryLbl = dockEl.querySelector('#rjknCollapsedLbl');
    if (summaryLbl) {
      if (state.voicePlaying) {
        summaryLbl.textContent = isEn ? '🔊 AI Speaking • EN ▾' : '🔊 กำลังพูด • TH ▾';
      } else if (state.musicPlaying) {
        summaryLbl.textContent = isEn ? '🎵 Music • EN ▾' : '🎵 เพลงเปิดอยู่ • TH ▾';
      } else {
        summaryLbl.textContent = isEn ? '🔊 AI Audio • EN ▾' : '🔊 เสียง AI • TH ▾';
      }
    }

    var voiceBtn = dockEl.querySelector('#rjknDockVoice');
    if (voiceBtn) {
      voiceBtn.classList.toggle('is-active', state.voicePlaying);
      voiceBtn.textContent = state.voicePlaying
        ? (isEn ? '■ Stop AI' : '■ หยุด AI')
        : (isEn ? '🔊 AI Voice' : '🔊 เสียง AI');
    }

    var musicBtn = dockEl.querySelector('#rjknDockMusic');
    if (musicBtn) {
      musicBtn.classList.toggle('is-active', state.musicPlaying);
      musicBtn.textContent = state.musicPlaying
        ? (isEn ? '🎵 On' : '🎵 ปิดเพลง')
        : (isEn ? '🎵 Music' : '🎵 เพลง');
    }

    dockEl.querySelectorAll('[data-kn-lang]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-kn-lang') === state.lang);
    });
  }

  function buildAudioDock() {
    if (document.getElementById('rjKeynoteDock')) {
      dockEl = document.getElementById('rjKeynoteDock');
      syncHudUi();
      return;
    }

    dockEl = document.createElement('div');
    dockEl.id = 'rjKeynoteDock';
    dockEl.className = 'is-collapsed';
    dockEl.setAttribute('data-no-sfx', 'true');
    dockEl.innerHTML =
      '<button type="button" id="rjknExpandBtn" class="rjkn-collapsed-btn" aria-label="Expand Audio Controls">' +
        '<span id="rjknLiveDot" class="rjkn-live-dot"></span>' +
        '<span id="rjknCollapsedLbl">🔊 เสียง AI • TH ▾</span>' +
      '</button>' +
      '<div class="rjkn-expanded">' +
        '<button type="button" id="rjknDockVoice" class="rjkn-pill-btn">🔊 เสียง AI</button>' +
        '<button type="button" id="rjknDockMusic" class="rjkn-pill-btn">🎵 เพลง</button>' +
        '<div class="rjkn-lang-wrap" role="group" aria-label="Keynote Audio Language">' +
          '<button type="button" data-kn-lang="th" class="rjkn-lang-opt">TH</button>' +
          '<button type="button" data-kn-lang="en" class="rjkn-lang-opt">EN</button>' +
        '</div>' +
        '<button type="button" id="rjknCollapseBtn" class="rjkn-fold-btn" aria-label="Collapse">▴</button>' +
      '</div>';

    document.body.appendChild(dockEl);

    var expandBtn = dockEl.querySelector('#rjknExpandBtn');
    var collapseBtn = dockEl.querySelector('#rjknCollapseBtn');
    var voiceBtn = dockEl.querySelector('#rjknDockVoice');
    var musicBtn = dockEl.querySelector('#rjknDockMusic');

    if (expandBtn) {
      expandBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dockCollapsed = false;
        syncHudUi();
      });
    }
    if (collapseBtn) {
      collapseBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dockCollapsed = true;
        syncHudUi();
      });
    }
    if (voiceBtn) {
      voiceBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (state.voicePlaying) stopNarration();
        else startNarration(state.lang);
      });
    }
    if (musicBtn) {
      musicBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        toggleMusic();
      });
    }
    dockEl.querySelectorAll('[data-kn-lang]').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var nl = btn.getAttribute('data-kn-lang') === 'en' ? 'en' : 'th';
        setLanguage(nl, { broadcast: true, syncVoice: true });
      });
    });

    // Auto-collapse cleanly when tapping anywhere outside the top pill
    document.addEventListener('click', function (ev) {
      if (!dockCollapsed && dockEl && ev.target && !dockEl.contains(ev.target)) {
        dockCollapsed = true;
        syncHudUi();
      }
    });

    syncHudUi();
  }

  function buildFallbackWelcomeIfNeeded() {
    if (global.__RJ_INLINE_SIGNIN_GATE || state.welcomeDismissed) return;
    if (document.getElementById('rjKeynoteWelcomeOverlay')) return;
    try {
      var qp = new URLSearchParams(global.location.search);
      if (qp.get('skipWelcome') === '1' || qp.get('return')) {
        state.welcomeDismissed = true;
        return;
      }
    } catch (_) {}

    var isEn = state.lang === 'en';
    welcomeEl = document.createElement('div');
    welcomeEl.id = 'rjKeynoteWelcomeOverlay';
    welcomeEl.setAttribute('data-no-sfx', 'true');
    welcomeEl.innerHTML =
      '<div class="rjkn-gate-card">' +
        '<div style="font-family:monospace;font-size:10px;letter-spacing:0.16em;color:#0f766e;">● ORGAN CLOUD 2.0 • RAJAVITHI HOSPITAL</div>' +
        '<div style="font-family:Georgia,serif;font-size:52px;line-height:0.95;color:#0f766e;">welcome</div>' +
        '<div style="font-size:13px;opacity:0.8;">' + (isEn ? 'e-Learning Academy & AI Master Ultra' : 'สถาบันเรียนรู้ออนไลน์ & พี่เลี้ยง AI Master Ultra') + '</div>' +
        '<button type="button" id="rjknEnterBtn" class="rjkn-enter-btn">' + (isEn ? 'Sign In (Auto 24kHz AI Voice)' : 'เข้าสู่ระบบ (เปิดเสียง AI อัตโนมัติ)') + '</button>' +
        '<button type="button" id="rjknSkipBtn" class="rjkn-skip-btn">' + (isEn ? 'Skip (Mute) →' : 'ข้าม (ปิดเสียง) →') + '</button>' +
      '</div>';

    document.body.appendChild(welcomeEl);
    var enterBtn = welcomeEl.querySelector('#rjknEnterBtn');
    var skipBtn = welcomeEl.querySelector('#rjknSkipBtn');
    if (enterBtn) enterBtn.addEventListener('click', function () { dismissWelcome(true); });
    if (skipBtn) skipBtn.addEventListener('click', function () { dismissWelcome(false); });
  }

  // ==========================================================================
  // 7. BOOTSTRAP & PUBLIC API EXPORT
  // ==========================================================================
  function bootstrap() {
    try {
      injectStyles();
      buildAudioDock();
      buildFallbackWelcomeIfNeeded();

      // Preload first segment of active language silently
      var firstSeg = (KEYNOTE_SEGMENTS_BY_LANG[state.lang] || KEYNOTE_SEGMENTS_BY_LANG.th)[0];
      if (firstSeg) resolveSegmentUrl(firstSeg).catch(function () {});

      // Sync language when toggled from React UI or Clinical Mentor
      global.addEventListener('rjcloud:lang-change', function (ev) {
        var detail = (ev && ev.detail) || {};
        if (detail.source === 'keynote') return;
        if (detail.lang === 'en' || detail.lang === 'th') {
          setLanguage(detail.lang, { broadcast: false, syncVoice: true });
        }
      });

      // Pause voice cleanly when tab becomes hidden
      document.addEventListener('visibilitychange', function () {
        if (document.hidden && state.voicePlaying) {
          stopNarration();
        }
      });
    } catch (err) {
      console.warn('keynote-launch boot warning:', err);
    }
  }

  global.RJCLOUD_KEYNOTE = {
    version: VERSION,
    startNarration: startNarration,
    stopNarration: stopNarration,
    startMusic: startMusic,
    stopMusic: stopMusic,
    toggleMusic: toggleMusic,
    setLanguage: setLanguage,
    dismissWelcome: dismissWelcome,
    getState: function () {
      return {
        version: VERSION,
        lang: state.lang,
        voicePlaying: state.voicePlaying,
        musicPlaying: state.musicPlaying,
        welcomeDismissed: state.welcomeDismissed
      };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})(typeof window !== 'undefined' ? window : globalThis);
