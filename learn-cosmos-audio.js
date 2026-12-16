/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-cosmos-audio.js (Modular Set A — File 2/5 • FULL v2027.246)
 * Export : window.RJCLOUD_LEARN_COSMOS_AUDIO
 * Role   : Complete, zero-truncation Media & Interaction Module:
 *          1) WebGPU Ultra 32K -> WebGL2 4K -> 2D Eco Cosmos Backdrop Engine
 *          2) 24kHz Voice Engine (Keynote Welcome + Full Detailed Multi-Chunk Lesson Audio)
 *          3) 60fps Ocean-Blue Pointer/Touch Text Spotlight (#06b6d4 -> #0284c7 -> #0d9488)
 *             with silky fade-in/fade-out back to native color on mouseleave / touchend
 *          4) Ultra-Smooth 2-Layer GPU-Composited Ocean-Blue Ambient Tap Ripple
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.246-cosmos-audio-ocean-text-60fps';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_UNLOCK_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  var FALLBACK_KEYNOTE_SCRIPTS = {
    th: [
      {
        file: 'keynote-1.wav',
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน สู่สถาบันเรียนรู้ออนไลน์ ออร์แกน คลาวด์ สองจุดศูนย์ โดยศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ค่ะ... พื้นที่เรียนรู้มาตรฐานปี 2027 ครบห้าขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน ยี่สิบบทเรียนคลินิกพร้อมวิดีโอและบทสรุปอย่างละเอียดสองภาษา ระบบเทียบโอนชั่วโมงอบรมออนไซต์ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสองภาษา โดยพยาบาลวิชาชีพจะได้รับหน่วยคะแนนซีเอ็นอียูค่ะ'
      },
      {
        file: 'keynote-2.wav',
        text: 'ในรุ่นอัปเดตล่าสุด ท่านจะได้พบกับสองนวัตกรรมปัญญาประดิษฐ์ที่เชื่อมโยงกันอย่างสมบูรณ์ค่ะ... หนึ่งคือ พี่เลี้ยง เอไอ มาสเตอร์ อัลตรา เจ็ดจุดศูนย์ ที่มุมล่างซ้าย พร้อมคู่มือหน้างานอีอาร์และไอซียู นาฬิกานับถอยหลังซีไอที เครื่องคิดเลขสัญญาณชีพ และโหมดซ้อมโทรส่งเวรเอสบาร์สามเทิร์นค่ะ... และสองคือ ห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชาสิบสเต็ป พร้อมสายโทรเข้าเปิดลำโพงจากคุณแม่พี่ภัทร เพื่อฝึกทักษะสไปค์และดีคัปปลิ้งเสมือนจริงที่สุดค่ะ'
      },
      {
        file: 'keynote-3.wav',
        text: 'ทั้งนี้ หลักสูตรออนไลน์ ห้องฝึกสามมิติ เอไอ สกิล แล็บ ตัวละครคุณฌิชา ระบบเอไอ มาสเตอร์ อัลตรา และสื่อการสอนทั้งหมด เป็นลิขสิทธิ์ของศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ เพื่อการศึกษา พัฒนาสมรรถนะบุคลากร และงานวิจัยอาร์ทูอาร์เท่านั้น ขอสงวนสิทธิ์ห้ามคัดลอก ดัดแปลง หรือนำไปใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต... เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญแตะปุ่มเข้าสู่ระบบเพื่อเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        file: 'keynote-4-en.wav',
        text: 'Welcome, healthcare professionals, to the Organ Cloud 2.0 e-Learning Academy by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, Thailand. Our 2027 clinical pathway guides you through five seamless steps—from baseline Pre-test, twenty video modules with comprehensive bilingual clinical study guides, and Onsite credit transfer, to your Post-test and QR-verified digital certificate.'
      },
      {
        file: 'keynote-5-en.wav',
        text: 'This update unites two clinical AI breakthroughs. Tap AI Master Ultra 7.0 at the bottom left for your twenty-module clinical tutor, ER and ICU bedside calculators, CIT countdowns, and three-turn SBAR referral drills. Then step into the 3D AI Skill Lab—featuring the ten-step Khun Nicha SPIKES and Decoupling case along with a live speakerphone call from Pat’s mother for realistic family mediation.'
      },
      {
        file: 'keynote-6-en.wav',
        text: 'Please note that this e-Learning curriculum, the 3D AI Skill Lab, Khun Nicha character assets, and AI Master Ultra 7.0 are copyrighted intellectual property of the Center of Excellence in Organ Transplantation, Rajavithi Hospital, authorized strictly for medical education and research. Because one donor can save up to eight lives, please tap Sign In to begin. Thank you.'
      }
    ]
  };

  // ==========================================================================
  // 1. COSMOS BACKDROP ENGINE (WEBGL2 4K -> 2D ECO BOKEH GALAXY)
  // ==========================================================================
  function createCosmicEngine(opts) {
    var o = opts || {};
    var canvas = document.getElementById('cosmosCanvas');
    if (!canvas) return null;

    var getIsDark = typeof o.getIsDark === 'function' ? o.getIsDark : function () {
      return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
    };
    var onTierLabel = typeof o.onTierLabel === 'function' ? o.onTierLabel : function () {};

    var activeCleanup = null;
    var enginePaused = false;
    var gpuPref = 'auto';
    var warpTarget = 0, warpSmooth = 0;
    var mouseX = 0, mouseY = 0, smoothMx = 0, smoothMy = 0;

    global.addEventListener('pointermove', function (e) {
      if (enginePaused) return;
      mouseX = (e.clientX / (global.innerWidth || 1) - 0.5) * 2;
      mouseY = (e.clientY / (global.innerHeight || 1) - 0.5) * 2;
    }, { passive: true });

    function updateGpuPill(label) {
      onTierLabel(label);
      var el = document.getElementById('gpuTierLabel');
      if (el) el.textContent = label;
    }

    function buildStarSeedBuffer(count) {
      var arr = new Float32Array(count * 8);
      for (var i = 0; i < count; i++) {
        var arm = i % 3;
        var r = Math.pow(Math.random(), 0.62) * 1.45 + 0.04;
        var angle = arm * 2.094395 + r * 3.1 + (Math.random() - 0.5) * 1.35;
        var z = (Math.random() - 0.5) * 2.4;
        var size = (0.004 + Math.pow(Math.random(), 2.4) * 0.015) * (1.25 - r * 0.35);
        var speed = 0.045 + (1.0 / (r + 0.35)) * 0.04;
        arr[i * 8 + 0] = r;
        arr[i * 8 + 1] = angle;
        arr[i * 8 + 2] = z;
        arr[i * 8 + 3] = size;
        arr[i * 8 + 4] = speed;
        arr[i * 8 + 5] = (arm + Math.random() * 0.85) % 3.0;
        arr[i * 8 + 6] = Math.random() * 6.2831;
        arr[i * 8 + 7] = 0.35 + Math.random() * 0.65;
      }
      return arr;
    }

    function start2DEco(starCount) {
      var count = starCount || 320;
      var ctx = canvas.getContext('2d');
      if (!ctx) return function () {};
      var seeds = buildStarSeedBuffer(count);
      var raf = 0, alive = true, last = performance.now();

      function frame(now) {
        if (!alive) return;
        raf = requestAnimationFrame(frame);
        if (enginePaused || document.hidden) { last = now; return; }
        var dt = Math.min(0.05, (now - last) * 0.001);
        last = now;
        warpSmooth += (warpTarget - warpSmooth) * Math.min(1, dt * 6);
        smoothMx += (mouseX - smoothMx) * Math.min(1, dt * 4);
        smoothMy += (mouseY - smoothMy) * Math.min(1, dt * 4);

        var dpr = Math.min(global.devicePixelRatio || 1, 1.75);
        var w = global.innerWidth || 1024;
        var h = global.innerHeight || 768;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        var t = now * 0.001;
        var cx = w * 0.5 + smoothMx * 24;
        var cy = h * 0.48 + smoothMy * 18;
        var sc = Math.min(w, h) * 0.55;
        var dark = getIsDark();
        var cols = dark ? ['125,211,252', '192,132,252', '244,114,182'] : ['56,189,248', '99,102,241', '168,85,247'];

        for (var i = 0; i < count; i++) {
          var k = i * 8;
          var r = seeds[k];
          var ang = seeds[k + 1] + t * seeds[k + 4] * (1 + warpSmooth * 4);
          var z = ((seeds[k + 2] - t * (0.06 + warpSmooth * 1.4) + 1.2) % 2.4 + 2.4) % 2.4 - 1.2;
          var persp = 1.4 / (1.8 + z);
          var px = cx + Math.cos(ang) * r * sc * persp;
          var py = cy + Math.sin(ang) * r * sc * 0.72 * persp;
          if (px < -20 || px > w + 20 || py < -20 || py > h + 20) continue;
          var rad = Math.max(1.2, seeds[k + 3] * sc * 0.36 * persp);
          var alpha = seeds[k + 7] * (0.45 + 0.45 * Math.sin(t * 1.8 + seeds[k + 6])) * (dark ? 0.55 : 0.36);
          var rgb = cols[Math.floor(seeds[k + 5]) % 3];
          var g = ctx.createRadialGradient(px, py, 0, px, py, rad * 2.4);
          g.addColorStop(0, 'rgba(' + rgb + ',' + alpha.toFixed(2) + ')');
          g.addColorStop(1, 'rgba(' + rgb + ',0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, rad * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(frame);
      updateGpuPill('🛡️ Eco Retina 2D');
      return function () { alive = false; cancelAnimationFrame(raf); };
    }

    function startWebGL2(starCount) {
      var count = starCount || 4096;
      var gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true });
      if (!gl) return start2DEco(320);

      var vsSrc = '#version 300 es\n' +
        'layout(location=0) in vec2 aCorner; layout(location=1) in vec4 aSeedA; layout(location=2) in vec4 aSeedB;\n' +
        'uniform float uTime; uniform float uWarp; uniform float uAspect; uniform float uDark; uniform vec2 uMouse;\n' +
        'out vec2 vUv; out vec4 vCol;\n' +
        'void main(){\n' +
        '  float r = aSeedA.x; float ang = aSeedA.y + uTime * aSeedB.x * (1.0 + uWarp * 4.5);\n' +
        '  float z = mod(aSeedA.z - uTime * (0.05 + uWarp * 1.5) + 1.2, 2.4) - 1.2;\n' +
        '  float persp = 1.35 / (1.85 + z);\n' +
        '  vec2 center = vec2(cos(ang) * r * persp / uAspect, sin(ang) * r * 0.72 * persp) + uMouse * (0.06 * persp);\n' +
        '  float sz = aSeedA.w * persp * (1.0 + uWarp * 0.5);\n' +
        '  vec2 pos = center + vec2(aCorner.x * sz / uAspect, aCorner.y * sz);\n' +
        '  vUv = aCorner;\n' +
        '  float tw = 0.55 + 0.45 * sin(uTime * 1.9 + aSeedB.z);\n' +
        '  vec3 c1 = uDark > 0.5 ? vec3(0.49, 0.83, 0.99) : vec3(0.22, 0.74, 0.97);\n' +
        '  vec3 c2 = uDark > 0.5 ? vec3(0.75, 0.52, 0.99) : vec3(0.39, 0.40, 0.95);\n' +
        '  vec3 c3 = uDark > 0.5 ? vec3(0.96, 0.45, 0.71) : vec3(0.66, 0.33, 0.97);\n' +
        '  vec3 rgb = aSeedB.y < 1.0 ? mix(c1, c2, aSeedB.y) : (aSeedB.y < 2.0 ? mix(c2, c3, aSeedB.y - 1.0) : mix(c3, c1, aSeedB.y - 2.0));\n' +
        '  vCol = vec4(rgb, aSeedB.w * tw * (uDark > 0.5 ? 0.58 : 0.40));\n' +
        '  gl_Position = vec4(pos, 0.0, 1.0);\n' +
        '}';
      var fsSrc = '#version 300 es\n' +
        'precision highp float; in vec2 vUv; in vec4 vCol; out vec4 fragColor;\n' +
        'void main(){ float d2 = dot(vUv, vUv); if(d2 > 1.0) discard;\n' +
        '  float bokeh = exp(-d2 * 4.4) * 0.72 + exp(-d2 * 1.5) * 0.28;\n' +
        '  float a = bokeh * vCol.a; fragColor = vec4(vCol.rgb * a, a); }';

      function mk(type, src) {
        var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
        return s;
      }
      var vs = mk(gl.VERTEX_SHADER, vsSrc), fs = mk(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return start2DEco(320);
      var prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return start2DEco(320);

      var seeds = buildStarSeedBuffer(count);
      var quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]);
      var vao = gl.createVertexArray(); gl.bindVertexArray(vao);
      var qBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qBuf); gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
      var sBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sBuf); gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribDivisor(1, 1);
      gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16); gl.vertexAttribDivisor(2, 1);

      var uTime = gl.getUniformLocation(prog, 'uTime');
      var uWarp = gl.getUniformLocation(prog, 'uWarp');
      var uAspect = gl.getUniformLocation(prog, 'uAspect');
      var uDark = gl.getUniformLocation(prog, 'uDark');
      var uMouse = gl.getUniformLocation(prog, 'uMouse');

      var raf = 0, alive = true, last = performance.now();
      function frame(now) {
        if (!alive) return;
        raf = requestAnimationFrame(frame);
        if (enginePaused || document.hidden) { last = now; return; }
        var dt = Math.min(0.05, (now - last) * 0.001); last = now;
        warpSmooth += (warpTarget - warpSmooth) * Math.min(1, dt * 6);
        smoothMx += (mouseX - smoothMx) * Math.min(1, dt * 4);
        smoothMy += (mouseY - smoothMy) * Math.min(1, dt * 4);

        var dpr = Math.min(global.devicePixelRatio || 1, 1.75);
        var w = global.innerWidth || 1024, h = global.innerHeight || 768;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(prog);
        gl.uniform1f(uTime, now * 0.001); gl.uniform1f(uWarp, warpSmooth);
        gl.uniform1f(uAspect, w / Math.max(1, h)); gl.uniform1f(uDark, getIsDark() ? 1.0 : 0.0);
        gl.uniform2f(uMouse, smoothMx, -smoothMy);
        gl.bindVertexArray(vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, count);
      }
      raf = requestAnimationFrame(frame);
      updateGpuPill('✨ WebGL2 Smooth • 4K');
      return function () { alive = false; cancelAnimationFrame(raf); };
    }

    function bootTier(pref) {
      if (typeof activeCleanup === 'function') { try { activeCleanup(); } catch (_) {} activeCleanup = null; }
      var reduced = Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
      var mode = pref === 'auto' ? (reduced ? 'eco' : 'high') : pref;
      activeCleanup = mode === 'eco' ? start2DEco(320) : startWebGL2(mode === 'ultra' ? 8192 : 4096);
    }

    bootTier(gpuPref);

    return {
      setPaused: function (p) { enginePaused = Boolean(p); },
      triggerWarp: function () { warpTarget = 1.0; setTimeout(function () { warpTarget = 0.0; }, 1100); },
      cycleTier: function () {
        var order = ['auto', 'ultra', 'high', 'eco'];
        gpuPref = order[(order.indexOf(gpuPref) + 1) % order.length];
        bootTier(gpuPref);
      }
    };
  }

  // ==========================================================================
  // 2. 24kHz VOICE ENGINE (WELCOME KEYNOTE + DETAILED MULTI-CHUNK LESSON AUDIO)
  // ==========================================================================
  function createAudioEngine(opts) {
    var o = opts || {};
    var workerUrl = o.workerUrl || DEFAULT_WORKER_URL;
    var getLang = typeof o.getLang === 'function' ? o.getLang : function () { return 'th'; };
    var showToast = typeof o.showToast === 'function' ? o.showToast : function () {};
    var audioVer = global.__RJ_KEYNOTE_AUDIO_VER || '2027246';

    var voiceAudioEl = null;
    try { voiceAudioEl = new Audio(); voiceAudioEl.playsInline = true; } catch (_) {}
    var voiceToken = 0;
    var preloadedUrls = {};
    var st = { keynotePlaying: false, lessonVoicePlaying: false, lessonVoiceChunkInfo: '' };

    function isAnyVoiceActive() { return Boolean(st.keynotePlaying || st.lessonVoicePlaying); }

    function syncHeaderVoiceUi() {
      var active = isAnyVoiceActive();
      var isEn = getLang() === 'en';
      document.body.classList.toggle('is-ai-speaking', active);
      var btn = document.getElementById('btnHeaderKeynoteVoice');
      if (btn) {
        btn.classList.toggle('is-playing', active);
        var lbl = btn.querySelector('[data-hv-lbl]');
        if (lbl) lbl.textContent = active ? (isEn ? 'Stop AI Voice' : 'หยุดเสียง AI') : (isEn ? 'Welcome AI' : 'เสียงแนะนำ AI');
      }
      var lBtn = document.getElementById('btnLessonVoice');
      if (lBtn) {
        lBtn.classList.toggle('is-playing', st.lessonVoicePlaying);
        var lLbl = lBtn.querySelector('[data-lv-lbl]');
        if (lLbl) {
          lLbl.textContent = st.lessonVoicePlaying
            ? (isEn ? ('Stop Detailed Audio ' + st.lessonVoiceChunkInfo) : ('หยุดเสียงบรรยายละเอียด ' + st.lessonVoiceChunkInfo))
            : (isEn ? 'Listen: Full Detailed Lesson Guide (AI 24kHz)' : 'ฟังเสียงบรรยายสรุปบทเรียนอย่างละเอียด (AI 24kHz)');
        }
      }
    }

    function stopAllVoices() {
      voiceToken += 1;
      st.keynotePlaying = false;
      st.lessonVoicePlaying = false;
      st.lessonVoiceChunkInfo = '';
      if (voiceAudioEl) {
        try { voiceAudioEl.onended = null; voiceAudioEl.onerror = null; voiceAudioEl.pause(); voiceAudioEl.currentTime = 0; } catch (_) {}
      }
      if ('speechSynthesis' in global) { try { global.speechSynthesis.cancel(); } catch (_) {} }
      syncHeaderVoiceUi();
    }

    function pcmBase64ToWavUrl(b64, sr) {
      try {
        var clean = String(b64 || '').replace(/^data:audio\/[^;]+;base64,/i, '').replace(/[\r\n\s]+/g, '').replace(/-/g, '+').replace(/_/g, '/');
        while (clean.length % 4 !== 0) clean += '=';
        var bin = atob(clean);
        var raw = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
        if (raw.length > 44 && raw[0] === 0x52 && raw[1] === 0x49 && raw[8] === 0x57 && raw[9] === 0x41) {
          return URL.createObjectURL(new Blob([raw], { type: 'audio/wav' }));
        }
        var sampleRate = sr || 24000, dataLen = raw.byteLength - (raw.byteLength % 2);
        var buf = new ArrayBuffer(44 + dataLen), dv = new DataView(buf);
        var ws = function (off, str) { for (var j = 0; j < str.length; j++) dv.setUint8(off + j, str.charCodeAt(j)); };
        ws(0, 'RIFF'); dv.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
        dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
        dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 2, true);
        dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
        ws(36, 'data'); dv.setUint32(40, dataLen, true);
        new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
        return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
      } catch (_) { return ''; }
    }

    function fetchStaticOrWorkerAudioUrl(staticFile, text, bypassCache) {
      var cacheKey = staticFile || ('tts_' + String(text || '').slice(0, 48));
      if (preloadedUrls[cacheKey]) return Promise.resolve(preloadedUrls[cacheKey]);
      var tryStatic = (staticFile && global.__RJ_IS_REAL_HOST)
        ? fetch('./audio/' + encodeURIComponent(staticFile) + '?v=' + audioVer, { cache: 'no-cache' })
            .then(function (r) {
              if (!r.ok || String(r.headers.get('content-type') || '').toLowerCase().indexOf('text/html') !== -1) return '';
              return r.blob().then(function (b) {
                if (!b || b.size < 2000) return '';
                var u = URL.createObjectURL(b); preloadedUrls[cacheKey] = u; return u;
              });
            }).catch(function () { return ''; })
        : Promise.resolve('');

      return tryStatic.then(function (url) {
        if (url || !text) return url;
        return fetch(workerUrl, {
          method: 'POST', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'callGeminiTTS', text: text, voiceName: 'Sulafat', bypassCache: Boolean(bypassCache) })
        }).then(function (res) { return res.ok ? res.text() : ''; })
          .then(function (txt) {
            if (!txt) return '';
            var d = JSON.parse(txt);
            var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
            if (!b64) return '';
            var u = pcmBase64ToWavUrl(b64, 24000);
            if (u) preloadedUrls[cacheKey] = u;
            return u;
          }).catch(function () { return ''; });
      });
    }

    function playAudioUrlPromise(url, myTok) {
      return new Promise(function (resolve) {
        if (!voiceAudioEl || !url || voiceToken !== myTok) { resolve(false); return; }
        voiceAudioEl.onended = function () { resolve(voiceToken === myTok); };
        voiceAudioEl.onerror = function () { resolve(false); };
        voiceAudioEl.src = url;
        voiceAudioEl.play().catch(function () { resolve(false); });
      });
    }

    function splitNarrationIntoChunks(fullText, maxLen) {
      var clean = String(fullText || '').replace(/\s+/g, ' ').trim();
      if (!clean) return [];
      var limit = maxLen || 380, chunks = [], remaining = clean;
      while (remaining.length > limit) {
        var cut = remaining.lastIndexOf('...', limit);
        if (cut < 120) cut = remaining.lastIndexOf('. ', limit);
        if (cut < 120) cut = remaining.lastIndexOf(' ', limit);
        if (cut < 120) cut = limit;
        chunks.push(remaining.slice(0, cut + 1).trim());
        remaining = remaining.slice(cut + 1).trim();
      }
      if (remaining) chunks.push(remaining);
      return chunks;
    }

    function buildDetailedLessonScript(mod, isEn) {
      if (!mod) return '';
      if (isEn && mod.narrationEN) return mod.narrationEN;
      if (!isEn && mod.narrationTH) return mod.narrationTH;
      var parts = [isEn ? ('Module ' + mod.id + ': ' + (mod.en || mod.th) + '.') : ('สรุปบทเรียนอย่างละเอียด บทที่ ' + mod.id + ' เรื่อง ' + (mod.th || mod.en) + ' ค่ะ...')];
      if (isEn ? mod.overviewEN : mod.overviewTH) parts.push(isEn ? mod.overviewEN : mod.overviewTH);
      var pts = isEn ? (mod.keyPointsEN || []) : (mod.keyPointsTH || []);
      if (pts.length > 0) parts.push((isEn ? 'Key clinical concepts: ' : 'ประเด็นสำคัญจากบทเรียน ได้แก่... ') + pts.join(isEn ? '. ' : '... '));
      if (isEn ? mod.bedsideActionEN : mod.bedsideActionTH) parts.push((isEn ? 'Bedside practice: ' : 'แนวทางปฏิบัติหน้างาน... ') + (isEn ? mod.bedsideActionEN : mod.bedsideActionTH));
      return parts.join(' ');
    }

    async function triggerKeynoteVoiceSync(lang, forceStart) {
      if (st.keynotePlaying && !forceStart) {
        stopAllVoices();
        showToast(getLang() === 'en' ? 'Stopped welcome audio.' : 'หยุดเสียงแนะนำแล้วค่ะ');
        return;
      }
      stopAllVoices();
      var myTok = ++voiceToken;
      st.keynotePlaying = true;
      syncHeaderVoiceUi();
      if (voiceAudioEl) { try { voiceAudioEl.src = SILENT_UNLOCK_WAV; voiceAudioEl.play().catch(function () {}); } catch (_) {} }
      var list = lang === 'en' ? FALLBACK_KEYNOTE_SCRIPTS.en : FALLBACK_KEYNOTE_SCRIPTS.th;
      showToast(lang === 'en' ? '🔊 Playing 24kHz Academy Welcome...' : '🔊 กำลังเล่นเสียงต้อนรับสถาบัน 24kHz...');
      for (var i = 0; i < list.length; i++) {
        if (voiceToken !== myTok) return;
        var url = await fetchStaticOrWorkerAudioUrl(list[i].file, list[i].text, true);
        if (voiceToken !== myTok) return;
        if (i + 1 < list.length) fetchStaticOrWorkerAudioUrl(list[i + 1].file, list[i + 1].text, true).catch(function () {});
        if (!url || !(await playAudioUrlPromise(url, myTok))) break;
      }
      if (voiceToken === myTok) { st.keynotePlaying = false; syncHeaderVoiceUi(); }
    }

    async function playDetailedLessonVoice(mod, lang) {
      if (!mod) return;
      if (st.lessonVoicePlaying) { stopAllVoices(); return; }
      stopAllVoices();
      var myTok = ++voiceToken;
      st.lessonVoicePlaying = true;
      var isEn = (lang || getLang()) === 'en';
      var padId = String(mod.id).padStart(2, '0');
      var staticLessonFile = 'lesson-' + padId + (isEn ? '-en.wav' : '-th.wav');
      if (voiceAudioEl) { try { voiceAudioEl.src = SILENT_UNLOCK_WAV; voiceAudioEl.play().catch(function () {}); } catch (_) {} }
      showToast(isEn ? ('🔊 Playing Full Detailed Audio — Module ' + mod.id) : ('🔊 กำลังเล่นเสียงบรรยายละเอียด บทที่ ' + mod.id + ' (24kHz AI)...'));
      syncHeaderVoiceUi();

      var staticUrl = await fetchStaticOrWorkerAudioUrl(staticLessonFile, '', false);
      if (voiceToken !== myTok) return;
      if (staticUrl) {
        await playAudioUrlPromise(staticUrl, myTok);
        if (voiceToken === myTok) { st.lessonVoicePlaying = false; st.lessonVoiceChunkInfo = ''; syncHeaderVoiceUi(); }
        return;
      }

      var chunks = splitNarrationIntoChunks(buildDetailedLessonScript(mod, isEn), 390);
      for (var i = 0; i < chunks.length; i++) {
        if (voiceToken !== myTok) return;
        st.lessonVoiceChunkInfo = '(' + (i + 1) + '/' + chunks.length + ')';
        syncHeaderVoiceUi();
        var chunkUrl = await fetchStaticOrWorkerAudioUrl('', chunks[i], false);
        if (voiceToken !== myTok) return;
        if (i + 1 < chunks.length) fetchStaticOrWorkerAudioUrl('', chunks[i + 1], false).catch(function () {});
        if (!chunkUrl || !(await playAudioUrlPromise(chunkUrl, myTok))) break;
      }
      if (voiceToken === myTok) { st.lessonVoicePlaying = false; st.lessonVoiceChunkInfo = ''; syncHeaderVoiceUi(); }
    }

    return {
      isAnyVoiceActive: isAnyVoiceActive,
      syncHeaderVoiceUi: syncHeaderVoiceUi,
      stopAllVoices: stopAllVoices,
      triggerKeynoteVoiceSync: triggerKeynoteVoiceSync,
      playDetailedLessonVoice: playDetailedLessonVoice,
      getState: function () { return Object.assign({}, st); }
    };
  }

  // ==========================================================================
  // 3. 60fps OCEAN-BLUE POINTER & TOUCH TEXT SPOTLIGHT (#06b6d4 -> #0284c7 -> #0d9488)
  //    Smooth inertia tracking + smooth fade-out back to native color on exit/lift
  // ==========================================================================
  var rippleInstalled = false;
  var textTrackerInstalled = false;

  function installOceanTextTracker() {
    if (textTrackerInstalled || typeof document === 'undefined') return;
    textTrackerInstalled = true;

    var TRACK_SEL = 'h1, h2, h3, p, li, .exam-q-text, .exam-opt-text, .mod-list-btn > span:first-child';
    var activeNodes = new Map();
    var currentEl = null;
    var rafId = 0;

    function resolveTextTarget(rawTarget) {
      if (!rawTarget || !rawTarget.closest) return null;
      var node = rawTarget.closest(TRACK_SEL);
      if (!node) {
        var btn = rawTarget.closest('.mod-list-btn, .exam-opt-btn');
        if (btn) node = btn.querySelector('.exam-opt-text, span:first-child');
      }
      if (!node) return null;
      if (node.classList.contains('serif-emerald-gold') || node.classList.contains('ai-intel-title')) return null;
      return node;
    }

    function tickSpotlight() {
      rafId = 0;
      var needsNext = false;

      activeNodes.forEach(function (entry, node) {
        if (!node || !node.isConnected) {
          activeNodes.delete(node);
          return;
        }
        var lerpA = entry.targetAlpha > entry.alpha ? 0.28 : 0.14;
        entry.alpha += (entry.targetAlpha - entry.alpha) * lerpA;
        entry.x += (entry.targetX - entry.x) * 0.45;
        entry.y += (entry.targetY - entry.y) * 0.45;

        if (entry.targetAlpha === 0 && entry.alpha < 0.015) {
          node.classList.remove('is-ocean-lit');
          node.style.removeProperty('--tx');
          node.style.removeProperty('--ty');
          node.style.removeProperty('--oa1');
          node.style.removeProperty('--oa2');
          node.style.removeProperty('--oa3');
          node.style.removeProperty('--ocean-base');
          activeNodes.delete(node);
          return;
        }

        var a = Math.max(0, Math.min(1, entry.alpha));
        node.style.setProperty('--tx', entry.x.toFixed(1) + 'px');
        node.style.setProperty('--ty', entry.y.toFixed(1) + 'px');
        node.style.setProperty('--oa1', a.toFixed(3));
        node.style.setProperty('--oa2', (a * 0.96).toFixed(3));
        node.style.setProperty('--oa3', (a * 0.86).toFixed(3));

        if (
          Math.abs(entry.targetAlpha - entry.alpha) > 0.008 ||
          Math.abs(entry.targetX - entry.x) > 0.4 ||
          Math.abs(entry.targetY - entry.y) > 0.4
        ) {
          needsNext = true;
        }
      });

      if (needsNext) rafId = requestAnimationFrame(tickSpotlight);
    }

    function ensureLoop() {
      if (!rafId) rafId = requestAnimationFrame(tickSpotlight);
    }

    function fadeAllOut() {
      currentEl = null;
      activeNodes.forEach(function (entry) { entry.targetAlpha = 0; });
      if (activeNodes.size > 0) ensureLoop();
    }

    function activateAt(clientX, clientY, rawTarget) {
      var node = resolveTextTarget(rawTarget);
      if (currentEl && currentEl !== node) {
        var prev = activeNodes.get(currentEl);
        if (prev) prev.targetAlpha = 0;
      }
      currentEl = node;

      if (!node) {
        if (activeNodes.size > 0) ensureLoop();
        return;
      }

      var rect = node.getBoundingClientRect();
      var lx = clientX - rect.left;
      var ly = clientY - rect.top;
      var entry = activeNodes.get(node);

      if (!entry) {
        var baseCol = '';
        try { baseCol = global.getComputedStyle(node).color; } catch (_) {}
        if (baseCol && baseCol !== 'rgba(0, 0, 0, 0)' && baseCol !== 'transparent') {
          node.style.setProperty('--ocean-base', baseCol);
        }
        node.style.setProperty('--tx', lx.toFixed(1) + 'px');
        node.style.setProperty('--ty', ly.toFixed(1) + 'px');
        node.style.setProperty('--oa1', '0');
        node.style.setProperty('--oa2', '0');
        node.style.setProperty('--oa3', '0');
        node.classList.add('is-ocean-lit');
        entry = { x: lx, y: ly, targetX: lx, targetY: ly, alpha: 0, targetAlpha: 1 };
        activeNodes.set(node, entry);
      } else {
        entry.targetX = lx;
        entry.targetY = ly;
        entry.targetAlpha = 1;
      }
      ensureLoop();
    }

    // Desktop Mouse & Pen tracking (60fps smooth follow)
    document.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'touch') return;
      activateAt(ev.clientX, ev.clientY, ev.target);
    }, { passive: true });

    document.addEventListener('pointerdown', function (ev) {
      activateAt(ev.clientX, ev.clientY, ev.target);
    }, { passive: true });

    // Mobile Finger touch & drag tracking
    document.addEventListener('touchstart', function (ev) {
      if (!ev.touches || !ev.touches[0]) return;
      var t = ev.touches[0];
      activateAt(t.clientX, t.clientY, document.elementFromPoint(t.clientX, t.clientY));
    }, { passive: true });

    document.addEventListener('touchmove', function (ev) {
      if (!ev.touches || !ev.touches[0]) return;
      var t = ev.touches[0];
      activateAt(t.clientX, t.clientY, document.elementFromPoint(t.clientX, t.clientY));
    }, { passive: true });

    // Smooth fade-out back to normal color on lift / mouse leave / window blur
    document.addEventListener('touchend', fadeAllOut, { passive: true });
    document.addEventListener('touchcancel', fadeAllOut, { passive: true });
    document.addEventListener('pointerleave', fadeAllOut, { passive: true });
    global.addEventListener('blur', fadeAllOut, { passive: true });
  }

  // ==========================================================================
  // 4. ULTRA-SMOOTH 2-LAYER OCEAN-BLUE AMBIENT TAP RIPPLE
  // ==========================================================================
  function installOceanTapRipple() {
    installOceanTextTracker();
    if (rippleInstalled || typeof document === 'undefined') return;
    rippleInstalled = true;
    document.addEventListener('pointerdown', function (ev) {
      try {
        var target = ev.target && ev.target.closest
          ? ev.target.closest('.ivory-cta, .ai-prism-cta, .neu-pill, .voice-pill, .exam-opt-btn, .mod-list-btn, .admin-footer-link')
          : null;
        if (!target || target.disabled) return;
        var rect = target.getBoundingClientRect();
        var relX = ev.clientX - rect.left;
        var relY = ev.clientY - rect.top;

        var wash = document.createElement('span');
        wash.className = 'ocean-ripple-wash';
        wash.style.setProperty('--rx', Math.round((relX / Math.max(1, rect.width)) * 100) + '%');
        wash.style.setProperty('--ry', Math.round((relY / Math.max(1, rect.height)) * 100) + '%');
        target.appendChild(wash);

        var core = document.createElement('span');
        core.className = 'ocean-ripple-core';
        var sz = Math.max(rect.width, rect.height) * 0.72;
        core.style.width = sz + 'px';
        core.style.height = sz + 'px';
        core.style.left = relX + 'px';
        core.style.top = relY + 'px';
        target.appendChild(core);

        setTimeout(function () {
          if (core.parentNode) core.parentNode.removeChild(core);
          if (wash.parentNode) wash.parentNode.removeChild(wash);
        }, 740);
      } catch (_) {}
    }, { passive: true });
  }

  global.RJCLOUD_LEARN_COSMOS_AUDIO = {
    version: VERSION,
    FALLBACK_KEYNOTE_SCRIPTS: FALLBACK_KEYNOTE_SCRIPTS,
    createCosmicEngine: createCosmicEngine,
    createAudioEngine: createAudioEngine,
    installOceanTapRipple: installOceanTapRipple,
    installOceanTextTracker: installOceanTextTracker
  };
})(typeof window !== 'undefined' ? window : globalThis);
