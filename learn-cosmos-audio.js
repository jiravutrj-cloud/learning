/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-cosmos-audio.js (Modular Set A — File 2/5 • v2027.240)
 * Export : window.RJCLOUD_LEARN_COSMOS_AUDIO
 * Role   : Faithfully extracted from index.html (v2027.219):
 *          1) WebGPU Ultra 32,768 -> WebGL2 4K -> 2D Eco Cosmos Backdrop Engine
 *          2) 24kHz Voice Engine (Keynote Welcome + Full Detailed Multi-Chunk Lesson Audio)
 *          3) Ultra-Smooth 2-Layer GPU-Composited Ocean-Blue Ambient Tap Ripple
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.240-cosmos-audio';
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
  // 1. WEBGPU ULTRA 32,768 -> WEBGL2 4K -> 2D ECO COSMOS ENGINE
  // ==========================================================================
  function createCosmicEngine(opts) {
    var cfg = opts || {};
    var canvas = cfg.canvas || (typeof document !== 'undefined' ? document.getElementById('cosmosCanvas') : null);
    if (!canvas) return null;

    var getIsDark = typeof cfg.getIsDark === 'function'
      ? cfg.getIsDark
      : function () { return (document.documentElement.getAttribute('data-theme') || 'light') === 'dark'; };
    var onTierLabel = typeof cfg.onTierLabel === 'function' ? cfg.onTierLabel : function () {};

    var gpuPref = cfg.initialPref || 'auto';
    var activeLabel = '⚡ Auto Cosmos';
    var activeCleanup = null;
    var enginePaused = false;
    var warpTarget = 0, warpSmooth = 0;
    var mouseX = 0, mouseY = 0, smoothMx = 0, smoothMy = 0;

    global.addEventListener('pointermove', function (e) {
      if (enginePaused) return;
      mouseX = (e.clientX / (global.innerWidth || 1) - 0.5) * 2;
      mouseY = (e.clientY / (global.innerHeight || 1) - 0.5) * 2;
    }, { passive: true });

    function updateGpuPill(label) {
      activeLabel = label;
      try {
        var el = document.getElementById('gpuTierLabel');
        if (el) el.textContent = label;
        onTierLabel(label);
      } catch (_) {}
    }

    function detectAutoTier() {
      var reduced = Boolean(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
      var mem = Number((navigator && navigator.deviceMemory) || 0);
      var cores = Number((navigator && navigator.hardwareConcurrency) || 4);
      var isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test((navigator && navigator.userAgent) || '');
      if (reduced || (mem > 0 && mem <= 2) || cores <= 2) return 'eco';
      if (navigator && navigator.gpu && (!isMobile || mem >= 6 || cores >= 6)) return 'ultra';
      return 'high';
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
        var huePick = (arm + Math.random() * 0.85) % 3.0;
        arr[i * 8 + 0] = r;
        arr[i * 8 + 1] = angle;
        arr[i * 8 + 2] = z;
        arr[i * 8 + 3] = size;
        arr[i * 8 + 4] = speed;
        arr[i * 8 + 5] = huePick;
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
        var isDark = Boolean(getIsDark());
        var cols = isDark
          ? ['125,211,252', '192,132,252', '244,114,182']
          : ['56,189,248', '99,102,241', '168,85,247'];

        for (var i = 0; i < count; i++) {
          var o = i * 8;
          var r = seeds[o];
          var ang = seeds[o + 1] + t * seeds[o + 4] * (1 + warpSmooth * 4);
          var z = ((seeds[o + 2] - t * (0.06 + warpSmooth * 1.4) + 1.2) % 2.4 + 2.4) % 2.4 - 1.2;
          var persp = 1.4 / (1.8 + z);
          var px = cx + Math.cos(ang) * r * sc * persp;
          var py = cy + Math.sin(ang) * r * sc * 0.72 * persp;
          if (px < -20 || px > w + 20 || py < -20 || py > h + 20) continue;
          var rad = Math.max(1.2, seeds[o + 3] * sc * 0.36 * persp);
          var alpha = seeds[o + 7] * (0.45 + 0.45 * Math.sin(t * 1.8 + seeds[o + 6])) * (isDark ? 0.55 : 0.36);
          var rgb = cols[Math.floor(seeds[o + 5]) % 3];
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
      var gl = null;
      try { gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true }); } catch (_) {}
      if (!gl) return start2DEco(320);

      var vsSrc = '#version 300 es\n' +
        'layout(location=0) in vec2 aCorner;\n' +
        'layout(location=1) in vec4 aSeedA;\n' +
        'layout(location=2) in vec4 aSeedB;\n' +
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
        '  float al = aSeedB.w * tw * (uDark > 0.5 ? 0.58 : 0.40);\n' +
        '  vCol = vec4(rgb, al);\n' +
        '  gl_Position = vec4(pos, 0.0, 1.0);\n' +
        '}';

      var fsSrc = '#version 300 es\n' +
        'precision highp float; in vec2 vUv; in vec4 vCol; out vec4 fragColor;\n' +
        'void main(){\n' +
        '  float d2 = dot(vUv, vUv); if(d2 > 1.0) discard;\n' +
        '  float bokeh = exp(-d2 * 4.4) * 0.72 + exp(-d2 * 1.5) * 0.28;\n' +
        '  float a = bokeh * vCol.a;\n' +
        '  fragColor = vec4(vCol.rgb * a, a);\n' +
        '}';

      function makeShader(type, src) {
        var s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
        return s;
      }
      var vs = makeShader(gl.VERTEX_SHADER, vsSrc);
      var fs = makeShader(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return start2DEco(320);
      var prog = gl.createProgram();
      gl.attachShader(prog, vs); gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return start2DEco(320);

      var seeds = buildStarSeedBuffer(count);
      var quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]);
      var vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      var qBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, qBuf); gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);

      var sBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, sBuf); gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribDivisor(1, 1);
      gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 32, 16); gl.vertexAttribDivisor(2, 1);

      var uTime = gl.getUniformLocation(prog, 'uTime');
      var uWarp = gl.getUniformLocation(prog, 'uWarp');
      var uAspect = gl.getUniformLocation(prog, 'uAspect');
      var uDark = gl.getUniformLocation(prog, 'uDark');
      var uMouse = gl.getUniformLocation(prog, 'uMouse');

      var raf = 0, alive = true, last = performance.now(), frames = 0, acc = 0, checked = false;
      function frame(now) {
        if (!alive) return;
        raf = requestAnimationFrame(frame);
        if (enginePaused || document.hidden) { last = now; return; }
        var dt = Math.min(0.05, (now - last) * 0.001);
        last = now;
        if (!checked && now > 3000) {
          acc += dt; frames += 1;
          if (frames >= 60) {
            checked = true;
            if ((frames / Math.max(0.1, acc)) < 25 && gpuPref === 'auto') {
              alive = false; cancelAnimationFrame(raf);
              activeCleanup = start2DEco(320);
              return;
            }
          }
        }
        warpSmooth += (warpTarget - warpSmooth) * Math.min(1, dt * 6);
        smoothMx += (mouseX - smoothMx) * Math.min(1, dt * 4);
        smoothMy += (mouseY - smoothMy) * Math.min(1, dt * 4);

        var dpr = Math.min(global.devicePixelRatio || 1, 1.75);
        var w = global.innerWidth || 1024;
        var h = global.innerHeight || 768;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        gl.useProgram(prog);
        gl.uniform1f(uTime, now * 0.001);
        gl.uniform1f(uWarp, warpSmooth);
        gl.uniform1f(uAspect, w / Math.max(1, h));
        gl.uniform1f(uDark, getIsDark() ? 1.0 : 0.0);
        gl.uniform2f(uMouse, smoothMx, -smoothMy);
        gl.bindVertexArray(vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, count);
      }
      raf = requestAnimationFrame(frame);
      updateGpuPill('✨ WebGL2 Smooth • 4K');
      return function () { alive = false; cancelAnimationFrame(raf); };
    }

    async function startWebGPUUltra(starCount) {
      var count = starCount || 32768;
      if (!navigator || !navigator.gpu) return startWebGL2(4096);
      try {
        var adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
        if (!adapter) return startWebGL2(4096);
        var device = await adapter.requestDevice();
        var ctx = canvas.getContext('webgpu');
        if (!ctx) return startWebGL2(4096);
        var format = navigator.gpu.getPreferredCanvasFormat();
        ctx.configure({ device: device, format: format, alphaMode: 'premultiplied' });

        var wgslCode =
          'struct Params { time: f32, warp: f32, aspect: f32, isDark: f32, mx: f32, my: f32, count: f32, pad: f32 };\n' +
          'struct Star { seedA: vec4<f32>, seedB: vec4<f32> };\n' +
          'struct OutStar { posSize: vec4<f32>, colAlpha: vec4<f32> };\n' +
          '@group(0) @binding(0) var<uniform> p: Params;\n' +
          '@group(0) @binding(1) var<storage, read> seeds: array<Star>;\n' +
          '@group(0) @binding(2) var<storage, read_write> outStars: array<OutStar>;\n' +
          '@compute @workgroup_size(64)\n' +
          'fn cs_main(@builtin(global_invocation_id) gid: vec3<u32>) {\n' +
          '  let idx = gid.x; if (idx >= u32(p.count)) { return; }\n' +
          '  let s = seeds[idx];\n' +
          '  let r = s.seedA.x;\n' +
          '  let ang = s.seedA.y + p.time * s.seedB.x * (1.0 + p.warp * 4.5);\n' +
          '  let zRaw = s.seedA.z - p.time * (0.045 + p.warp * 1.45) + 1.2;\n' +
          '  let z = zRaw - floor(zRaw / 2.4) * 2.4 - 1.2;\n' +
          '  let persp = 1.35 / (1.85 + z);\n' +
          '  let center = vec2<f32>(cos(ang) * r * persp / p.aspect, sin(ang) * r * 0.72 * persp) + vec2<f32>(p.mx, p.my) * (0.065 * persp);\n' +
          '  let sz = s.seedA.w * persp * (1.0 + p.warp * 0.45);\n' +
          '  let tw = 0.55 + 0.45 * sin(p.time * 1.85 + s.seedB.z);\n' +
          '  let c1 = select(vec3<f32>(0.22, 0.74, 0.97), vec3<f32>(0.49, 0.83, 0.99), p.isDark > 0.5);\n' +
          '  let c2 = select(vec3<f32>(0.39, 0.40, 0.95), vec3<f32>(0.75, 0.52, 0.99), p.isDark > 0.5);\n' +
          '  let c3 = select(vec3<f32>(0.66, 0.33, 0.97), vec3<f32>(0.96, 0.45, 0.71), p.isDark > 0.5);\n' +
          '  let h = s.seedB.y;\n' +
          '  let rgb = select(mix(c3, c1, h - 2.0), select(mix(c2, c3, h - 1.0), mix(c1, c2, h), h < 1.0), h < 2.0);\n' +
          '  let al = s.seedB.w * tw * select(0.28, 0.44, p.isDark > 0.5);\n' +
          '  outStars[idx].posSize = vec4<f32>(center, sz, 1.0);\n' +
          '  outStars[idx].colAlpha = vec4<f32>(rgb, al);\n' +
          '}\n' +
          'struct VIn { @location(0) corner: vec2<f32>, @location(1) posSize: vec4<f32>, @location(2) colAlpha: vec4<f32> };\n' +
          'struct VOut { @builtin(position) clip: vec4<f32>, @location(0) uv: vec2<f32>, @location(1) col: vec4<f32> };\n' +
          '@vertex fn vs_main(in: VIn) -> VOut {\n' +
          '  var o: VOut;\n' +
          '  let pos = in.posSize.xy + vec2<f32>(in.corner.x * in.posSize.z / p.aspect, in.corner.y * in.posSize.z);\n' +
          '  o.clip = vec4<f32>(pos, 0.0, 1.0); o.uv = in.corner; o.col = in.colAlpha; return o;\n' +
          '}\n' +
          '@fragment fn fs_main(in: VOut) -> @location(0) vec4<f32> {\n' +
          '  let d2 = dot(in.uv, in.uv); if (d2 > 1.0) { discard; }\n' +
          '  let bokeh = exp(-d2 * 4.5) * 0.72 + exp(-d2 * 1.5) * 0.28;\n' +
          '  let a = bokeh * in.col.a;\n' +
          '  return vec4<f32>(in.col.rgb * a, a);\n' +
          '}';

        var mod = device.createShaderModule({ code: wgslCode });
        var seeds = buildStarSeedBuffer(count);
        var quad = new Float32Array([-1, -1, 1, -1, -1, 1, 1, -1, 1, 1, -1, 1]);

        var ubo = device.createBuffer({ size: 32, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        var uboArr = new Float32Array(8);
        var seedBuf = device.createBuffer({ size: seeds.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST });
        device.queue.writeBuffer(seedBuf, 0, seeds);
        var outBuf = device.createBuffer({ size: count * 32, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX });
        var quadBuf = device.createBuffer({ size: quad.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
        device.queue.writeBuffer(quadBuf, 0, quad);

        var csBgl = device.createBindGroupLayout({
          entries: [
            { binding: 0, visibility: GPUShaderStage.COMPUTE | GPUShaderStage.VERTEX, buffer: { type: 'uniform' } },
            { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'read-only-storage' } },
            { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } }
          ]
        });
        var csPipe = device.createComputePipeline({
          layout: device.createPipelineLayout({ bindGroupLayouts: [csBgl] }),
          compute: { module: mod, entryPoint: 'cs_main' }
        });
        var csBg = device.createBindGroup({
          layout: csBgl,
          entries: [
            { binding: 0, resource: { buffer: ubo } },
            { binding: 1, resource: { buffer: seedBuf } },
            { binding: 2, resource: { buffer: outBuf } }
          ]
        });

        var renBgl = device.createBindGroupLayout({
          entries: [{ binding: 0, visibility: GPUShaderStage.VERTEX, buffer: { type: 'uniform' } }]
        });
        var renBg = device.createBindGroup({ layout: renBgl, entries: [{ binding: 0, resource: { buffer: ubo } }] });
        var renPipe = device.createRenderPipeline({
          layout: device.createPipelineLayout({ bindGroupLayouts: [renBgl] }),
          vertex: {
            module: mod,
            entryPoint: 'vs_main',
            buffers: [
              { arrayStride: 8, stepMode: 'vertex', attributes: [{ shaderLocation: 0, offset: 0, format: 'float32x2' }] },
              {
                arrayStride: 32, stepMode: 'instance',
                attributes: [
                  { shaderLocation: 1, offset: 0, format: 'float32x4' },
                  { shaderLocation: 2, offset: 16, format: 'float32x4' }
                ]
              }
            ]
          },
          fragment: {
            module: mod,
            entryPoint: 'fs_main',
            targets: [{
              format: format,
              blend: {
                color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
                alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' }
              }
            }]
          },
          primitive: { topology: 'triangle-list' }
        });

        var raf = 0, alive = true, last = performance.now(), frames = 0, acc = 0, checked = false;
        function frame(now) {
          if (!alive) return;
          raf = requestAnimationFrame(frame);
          if (enginePaused || document.hidden) { last = now; return; }
          var dt = Math.min(0.05, (now - last) * 0.001);
          last = now;

          if (!checked && now > 3200) {
            acc += dt; frames += 1;
            if (frames >= 60) {
              checked = true;
              if ((frames / Math.max(0.1, acc)) < 26 && gpuPref === 'auto') {
                alive = false; cancelAnimationFrame(raf);
                activeCleanup = startWebGL2(4096);
                return;
              }
            }
          }

          warpSmooth += (warpTarget - warpSmooth) * Math.min(1, dt * 6);
          smoothMx += (mouseX - smoothMx) * Math.min(1, dt * 4);
          smoothMy += (mouseY - smoothMy) * Math.min(1, dt * 4);

          var dpr = Math.min(global.devicePixelRatio || 1, 2.0);
          var w = global.innerWidth || 1024;
          var h = global.innerHeight || 768;
          if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
          }

          uboArr[0] = now * 0.001;
          uboArr[1] = warpSmooth;
          uboArr[2] = w / Math.max(1, h);
          uboArr[3] = getIsDark() ? 1.0 : 0.0;
          uboArr[4] = smoothMx;
          uboArr[5] = -smoothMy;
          uboArr[6] = count;
          device.queue.writeBuffer(ubo, 0, uboArr);

          var enc = device.createCommandEncoder();
          var cp = enc.beginComputePass();
          cp.setPipeline(csPipe); cp.setBindGroup(0, csBg);
          cp.dispatchWorkgroups(Math.ceil(count / 64));
          cp.end();

          var rp = enc.beginRenderPass({
            colorAttachments: [{
              view: ctx.getCurrentTexture().createView(),
              clearValue: { r: 0, g: 0, b: 0, a: 0 },
              loadOp: 'clear', storeOp: 'store'
            }]
          });
          rp.setPipeline(renPipe); rp.setBindGroup(0, renBg);
          rp.setVertexBuffer(0, quadBuf); rp.setVertexBuffer(1, outBuf);
          rp.draw(6, count);
          rp.end();
          device.queue.submit([enc.finish()]);
        }
        raf = requestAnimationFrame(frame);
        updateGpuPill('⚡ WebGPU Ultra • 32K');
        return function () { alive = false; cancelAnimationFrame(raf); };
      } catch (_) {
        return startWebGL2(4096);
      }
    }

    async function bootTier(pref) {
      if (typeof activeCleanup === 'function') { try { activeCleanup(); } catch (_) {} activeCleanup = null; }
      var mode = pref === 'auto' ? detectAutoTier() : pref;
      if (mode === 'ultra') activeCleanup = await startWebGPUUltra(32768);
      else if (mode === 'high') activeCleanup = startWebGL2(4096);
      else activeCleanup = start2DEco(320);
    }

    bootTier(gpuPref);

    return {
      getLabel: function () { return activeLabel; },
      setPaused: function (p) { enginePaused = Boolean(p); },
      triggerWarp: function () {
        warpTarget = 1.0;
        setTimeout(function () { warpTarget = 0.0; }, 1100);
      },
      cycleTier: function () {
        var order = ['auto', 'ultra', 'high', 'eco'];
        gpuPref = order[(order.indexOf(gpuPref) + 1) % order.length];
        bootTier(gpuPref);
      }
    };
  }

  // ==========================================================================
  // 2. 24kHz VOICE ENGINE (KEYNOTE + FULL DETAILED MULTI-CHUNK LESSON AUDIO)
  // ==========================================================================
  function createAudioEngine(opts) {
    var cfg = opts || {};
    var workerUrl = cfg.workerUrl || DEFAULT_WORKER_URL;
    var audioVer = cfg.audioVer || global.__RJ_KEYNOTE_AUDIO_VER || '2027240';
    var getLang = typeof cfg.getLang === 'function' ? cfg.getLang : function () { return 'th'; };
    var showToast = typeof cfg.showToast === 'function' ? cfg.showToast : function () {};
    var onStateChange = typeof cfg.onStateChange === 'function' ? cfg.onStateChange : function () {};

    var voiceAudioEl = null;
    try { voiceAudioEl = new Audio(); voiceAudioEl.playsInline = true; } catch (_) {}

    var voiceToken = 0;
    var preloadedUrls = {};
    var st = {
      keynotePlaying: false,
      lessonVoicePlaying: false,
      lessonVoiceChunkInfo: ''
    };

    function isAnyVoiceActive() {
      return Boolean(st.keynotePlaying || st.lessonVoicePlaying);
    }

    function syncHeaderVoiceUi() {
      var active = isAnyVoiceActive();
      var lang = getLang();
      try {
        document.body.classList.toggle('is-ai-speaking', active);
        var btn = document.getElementById('btnHeaderKeynoteVoice');
        if (btn) {
          btn.classList.toggle('is-playing', active);
          var lbl = btn.querySelector('[data-hv-lbl]');
          if (lbl) {
            lbl.textContent = active
              ? (lang === 'en' ? 'Stop AI Voice' : 'หยุดเสียง AI')
              : (lang === 'en' ? 'Welcome AI' : 'เสียงแนะนำ AI');
          }
        }
        var lBtn = document.getElementById('btnLessonVoice');
        if (lBtn) {
          lBtn.classList.toggle('is-playing', st.lessonVoicePlaying);
          var lLbl = lBtn.querySelector('[data-lv-lbl]');
          if (lLbl) {
            lLbl.textContent = st.lessonVoicePlaying
              ? (lang === 'en' ? ('Stop Detailed Audio ' + st.lessonVoiceChunkInfo) : ('หยุดเสียงบรรยายละเอียด ' + st.lessonVoiceChunkInfo))
              : (lang === 'en' ? 'Listen: Full Detailed Lesson Guide (AI 24kHz)' : 'ฟังเสียงบรรยายสรุปบทเรียนอย่างละเอียด (AI 24kHz)');
          }
        }
      } catch (_) {}
      onStateChange(Object.assign({}, st, { active: active }));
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
        var sampleRate = sr || 24000;
        var dataLen = raw.byteLength - (raw.byteLength % 2);
        var buf = new ArrayBuffer(44 + dataLen);
        var dv = new DataView(buf);
        var ws = function (o, s) { for (var j = 0; j < s.length; j++) dv.setUint8(o + j, s.charCodeAt(j)); };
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
                var u = URL.createObjectURL(b);
                preloadedUrls[cacheKey] = u;
                return u;
              });
            }).catch(function () { return ''; })
        : Promise.resolve('');

      return tryStatic.then(function (url) {
        if (url) return url;
        if (!text) return '';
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
      var limit = maxLen || 380;
      var chunks = [];
      var remaining = clean;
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
      var parts = [];
      parts.push(isEn ? ('Module ' + mod.id + ': ' + (mod.en || mod.th) + '.') : ('สรุปบทเรียนอย่างละเอียด บทที่ ' + mod.id + ' เรื่อง ' + (mod.th || mod.en) + ' ค่ะ...'));
      if (isEn ? mod.overviewEN : mod.overviewTH) parts.push(isEn ? mod.overviewEN : mod.overviewTH);
      var pts = isEn ? (mod.keyPointsEN || []) : (mod.keyPointsTH || []);
      if (pts.length > 0) parts.push((isEn ? 'Key clinical concepts: ' : 'ประเด็นสำคัญจากบทเรียน ได้แก่... ') + pts.join(isEn ? '. ' : '... '));
      if (isEn ? mod.bedsideActionEN : mod.bedsideActionTH) parts.push((isEn ? 'Bedside clinical practice: ' : 'แนวทางปฏิบัติหน้างาน... ') + (isEn ? mod.bedsideActionEN : mod.bedsideActionTH));
      if (isEn ? mod.examFocusEN : mod.examFocusTH) parts.push((isEn ? 'Key exam point: ' : 'จุดเน้นสำคัญสำหรับแบบทดสอบ... ') + (isEn ? mod.examFocusEN : mod.examFocusTH));
      return parts.join(' ');
    }

    async function triggerKeynoteVoiceSync(lang, forceStart) {
      var curLang = lang || getLang();
      if (st.keynotePlaying && !forceStart) {
        stopAllVoices();
        showToast(curLang === 'en' ? 'Stopped welcome audio.' : 'หยุดเสียงแนะนำแล้วค่ะ');
        return;
      }
      stopAllVoices();
      var myTok = ++voiceToken;
      st.keynotePlaying = true;
      syncHeaderVoiceUi();

      if (voiceAudioEl) { try { voiceAudioEl.src = SILENT_UNLOCK_WAV; voiceAudioEl.play().catch(function () {}); } catch (_) {} }

      var list = curLang === 'en' ? FALLBACK_KEYNOTE_SCRIPTS.en : FALLBACK_KEYNOTE_SCRIPTS.th;
      showToast(curLang === 'en' ? '🔊 Playing 24kHz Academy Welcome...' : '🔊 กำลังเล่นเสียงต้อนรับสถาบัน 24kHz...');

      for (var i = 0; i < list.length; i++) {
        if (voiceToken !== myTok) return;
        var url = await fetchStaticOrWorkerAudioUrl(list[i].file, list[i].text, true);
        if (voiceToken !== myTok) return;
        if (i + 1 < list.length) fetchStaticOrWorkerAudioUrl(list[i + 1].file, list[i + 1].text, true).catch(function () {});
        if (!url || !(await playAudioUrlPromise(url, myTok))) break;
      }
      if (voiceToken === myTok) {
        st.keynotePlaying = false;
        syncHeaderVoiceUi();
      }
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

      var fullScript = buildDetailedLessonScript(mod, isEn);
      var chunks = splitNarrationIntoChunks(fullScript, 390);
      for (var i = 0; i < chunks.length; i++) {
        if (voiceToken !== myTok) return;
        st.lessonVoiceChunkInfo = '(' + (i + 1) + '/' + chunks.length + ')';
        syncHeaderVoiceUi();
        var chunkUrl = await fetchStaticOrWorkerAudioUrl('', chunks[i], false);
        if (voiceToken !== myTok) return;
        if (i + 1 < chunks.length) fetchStaticOrWorkerAudioUrl('', chunks[i + 1], false).catch(function () {});
        if (!chunkUrl || !(await playAudioUrlPromise(chunkUrl, myTok))) break;
      }
      if (voiceToken === myTok) {
        st.lessonVoicePlaying = false;
        st.lessonVoiceChunkInfo = '';
        syncHeaderVoiceUi();
      }
    }

    return {
      isAnyVoiceActive: isAnyVoiceActive,
      getState: function () { return Object.assign({}, st); },
      syncHeaderVoiceUi: syncHeaderVoiceUi,
      stopAllVoices: stopAllVoices,
      triggerKeynoteVoiceSync: triggerKeynoteVoiceSync,
      playDetailedLessonVoice: playDetailedLessonVoice
    };
  }

  // ==========================================================================
  // 3. ULTRA-SMOOTH 2-LAYER OCEAN-BLUE AMBIENT TAP RIPPLE (0ms POINTERDOWN)
  // ==========================================================================
  var rippleInstalled = false;
  function installOceanTapRipple() {
    if (rippleInstalled || typeof document === 'undefined') return;
    rippleInstalled = true;
    document.addEventListener('pointerdown', function (ev) {
      try {
        var target = ev.target && ev.target.closest
          ? ev.target.closest('.ivory-cta, .ai-prism-cta, .neu-pill, .voice-pill, .exam-opt-btn, .mod-list-btn, .mobile-dock-btn, .admin-footer-link')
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
    installOceanTapRipple: installOceanTapRipple
  };
})(typeof window !== 'undefined' ? window : globalThis);
