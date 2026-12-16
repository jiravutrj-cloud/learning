/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-cosmos-audio.js (Modular Set A — File 2/5 • FULL v2027.256)
 * Export : window.RJCLOUD_LEARN_COSMOS_AUDIO
 * Role   : Complete, zero-truncation Media & Interaction Module:
 *          1) WebGPU / 2D Cosmos Backdrop Engine (Landing Screens)
 *          2) 24kHz Voice Engine (Updated Welcome AI Script — No CNEU Mention
 *             + Full Detailed Lesson Narration)
 *          3) 60fps Ocean-Blue Pointer/Touch Text Spotlight (#06b6d4 -> #0284c7 -> #0d9488)
 *          4) Ultra-Smooth 2-Layer Ocean-Blue Tap Ripple & Crystal UI/Transition Sound FX
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.258-webgl-spiral-galaxy-restored';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_UNLOCK_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  // Updated Welcome AI Skill Lab / e-Learning Scripts (No CNEU credit mention)
  // Uses `keynote-1-v2.wav` so stale GitHub `audio/keynote-1.wav` is bypassed automatically.
  var FALLBACK_KEYNOTE_SCRIPTS = {
    th: [
      {
        file: 'keynote-1-v2.wav',
        bypassCache: true,
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน สู่สถาบันเรียนรู้ออนไลน์ ออร์แกน คลาวด์ สองจุดศูนย์ โดยศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ค่ะ... พื้นที่เรียนรู้มาตรฐานปี 2027 ครบห้าขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน ยี่สิบบทเรียนคลินิกพร้อมวิดีโอและบทสรุปอย่างละเอียดสองภาษา ระบบเทียบโอนชั่วโมงอบรมออนไซต์ จนถึงแบบทดสอบหลังเรียน ใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสองภาษา และหนังสือรับรองการผ่านการอบรมค่ะ'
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
        text: 'Welcome, healthcare professionals, to the Organ Cloud 2.0 e-Learning Academy by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, Thailand. Our 2027 clinical pathway guides you through five seamless steps—from baseline Pre-test, twenty video modules with comprehensive bilingual clinical study guides, and Onsite credit transfer, to your Post-test, QR-verified digital certificate, and official confirmation letter.'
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
  // 1. 3D SPIRAL GALAXY ENGINE (WEBGL GPU 32K STARS + 2D SPIRAL FALLBACK)
  // ==========================================================================
  function createCosmicEngine(opts) {
    var o = opts || {};
    var cv = document.getElementById('cosmosCanvas');
    if (!cv) return null;

    var isMobile = typeof global.innerWidth === 'number' && global.innerWidth < 768;
    var tiers = [
      { id: 'auto',  glCount: isMobile ? 12000 : 20000, c2dCount: isMobile ? 750 : 1300, label: isMobile ? '✦ GALAXY 3D • 12K' : '✦ GALAXY 3D • 20K' },
      { id: 'ultra', glCount: isMobile ? 20000 : 32000, c2dCount: isMobile ? 1100 : 2000, label: '✦ GALAXY 3D • 32K ULTRA' },
      { id: 'eco',   glCount: 6000,                     c2dCount: 520,                    label: '✦ GALAXY 3D • 6K ECO' }
    ];
    var tierIdx = 0;
    var paused = false;
    var warpBoost = 0;
    var targetTiltX = 0, targetTiltY = 0, tiltX = 0, tiltY = 0;

    function getIsDark() {
      return typeof o.getIsDark === 'function'
        ? Boolean(o.getIsDark())
        : (document.documentElement.getAttribute('data-theme') === 'dark');
    }

    // Gentle parallax tilt following pointer
    global.addEventListener('pointermove', function (ev) {
      if (paused) return;
      var w = Math.max(1, global.innerWidth || 1024);
      var h = Math.max(1, global.innerHeight || 768);
      targetTiltX = ((ev.clientX / w) - 0.5) * 0.28;
      targetTiltY = ((ev.clientY / h) - 0.5) * 0.22;
    }, { passive: true });

    // Helper: generate realistic multi-arm 3D spiral galaxy geometry
    function buildGalaxyData(count, darkMode) {
      var pos = new Float32Array(count * 3);
      var col = new Float32Array(count * 3);
      var sz  = new Float32Array(count);
      var sd  = new Float32Array(count);

      // Jewel-tone saturated galaxy palette for Light Mode vs Luminous Starlight for Dark Mode
      var palLight = [
        [0.01, 0.52, 0.78], // Ocean Sky
        [0.02, 0.71, 0.83], // Cyan
        [0.05, 0.58, 0.53], // Emerald Teal
        [0.31, 0.27, 0.90], // Indigo Sapphire
        [0.49, 0.23, 0.93], // Amethyst Violet
        [0.85, 0.47, 0.02], // Warm Gold Core
        [0.86, 0.15, 0.47]  // Rose Nebula
      ];
      var palDark = [
        [0.49, 0.83, 0.99], // Bright Sky
        [0.13, 0.83, 0.93], // Electric Cyan
        [0.37, 0.92, 0.83], // Mint Teal
        [0.65, 0.71, 0.99], // Periwinkle
        [0.75, 0.52, 0.99], // Lavender Glow
        [0.99, 0.90, 0.54], // Gold Starlight
        [1.00, 1.00, 1.00]  // Pure White Core
      ];
      var pal = darkMode ? palDark : palLight;
      var arms = 4;

      for (var i = 0; i < count; i++) {
        var isHalo = Math.random() < 0.18;
        var isCore = !isHalo && Math.random() < 0.20;
        var r, angle, y, x, z, cPick;

        if (isCore) {
          // Dense glowing galactic bulge
          r = Math.pow(Math.random(), 1.8) * 0.34;
          angle = Math.random() * Math.PI * 2;
          x = Math.cos(angle) * r;
          z = Math.sin(angle) * r;
          y = (Math.random() - 0.5) * 0.16 * (1.0 - r * 1.6);
          cPick = pal[Math.random() < 0.55 ? 5 : 0];
          sz[i] = 1.8 + Math.random() * 4.2;
        } else if (isHalo) {
          // Deep outer starfield halo
          var hr = 0.65 + Math.random() * 1.45;
          var theta = Math.random() * Math.PI * 2;
          var phi = Math.acos(2 * Math.random() - 1);
          x = hr * Math.sin(phi) * Math.cos(theta);
          y = hr * Math.cos(phi) * 0.65;
          z = hr * Math.sin(phi) * Math.sin(theta);
          cPick = pal[i % pal.length];
          sz[i] = 1.2 + Math.random() * 2.6;
        } else {
          // Logarithmic 4-arm swirling spiral disk
          r = 0.12 + Math.pow(Math.random(), 0.78) * 1.42;
          var armIdx = i % arms;
          var armAngle = (armIdx / arms) * Math.PI * 2;
          var spin = r * 3.15;
          var scatter = (Math.random() - 0.5) * (0.28 + r * 0.28);
          angle = armAngle + spin + scatter;
          x = Math.cos(angle) * r + (Math.random() - 0.5) * 0.08 * r;
          z = Math.sin(angle) * r + (Math.random() - 0.5) * 0.08 * r;
          y = (Math.random() - 0.5) * (0.14 / (0.35 + r));
          cPick = pal[(armIdx + (Math.random() < 0.25 ? 4 : 0)) % pal.length];
          sz[i] = (1.5 + Math.random() * 3.8) * (1.18 - r * 0.28);
        }

        pos[i * 3]     = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        col[i * 3]     = cPick[0];
        col[i * 3 + 1] = cPick[1];
        col[i * 3 + 2] = cPick[2];
        sd[i]          = Math.random() * 6.28318;
      }
      return { pos: pos, col: col, sz: sz, sd: sd, count: count };
    }

    // Attempt GPU WebGL Spiral Galaxy first
    var gl = null;
    try {
      gl = cv.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' })
        || cv.getContext('experimental-webgl', { alpha: true, antialias: true });
    } catch (_) { gl = null; }

    if (gl) {
      var vsSrc = [
        'attribute vec3 aPos;',
        'attribute vec3 aColor;',
        'attribute float aSize;',
        'attribute float aSeed;',
        'uniform float uTime;',
        'uniform float uWarp;',
        'uniform float uAspect;',
        'uniform float uDpr;',
        'uniform vec2 uTilt;',
        'varying vec3 vColor;',
        'varying float vAlpha;',
        'void main() {',
        '  float r = length(aPos.xz);',
        '  float ang = uTime * (0.085 + 0.12 / (0.35 + r)) + uWarp * 1.45;',
        '  float cs = cos(ang), sn = sin(ang);',
        '  vec3 p = vec3(aPos.x * cs - aPos.z * sn, aPos.y, aPos.x * sn + aPos.z * cs);',
        '  // Galactic inclination tilt (~34 deg) + subtle pointer parallax',
        '  float tx = 0.56 + uTilt.y;',
        '  float ty = uTilt.x;',
        '  float cx = cos(tx), sx = sin(tx);',
        '  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);',
        '  float cy = cos(ty), sy = sin(ty);',
        '  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);',
        '  // Camera perspective projection',
        '  float camZ = 2.45 - uWarp * 0.75;',
        '  float dz = max(0.35, camZ - p.z);',
        '  float scale = 1.38 / dz;',
        '  gl_Position = vec4((p.x * scale) / uAspect, p.y * scale, (p.z * 0.25), 1.0);',
        '  float twinkle = 0.74 + 0.26 * sin(uTime * 2.2 + aSeed);',
        '  gl_PointSize = clamp(aSize * scale * uDpr * (1.0 + uWarp * 0.55), 1.2, 22.0);',
        '  vColor = aColor;',
        '  vAlpha = clamp((1.35 - dz * 0.34) * twinkle, 0.14, 0.95);',
        '}'
      ].join('\n');

      var fsSrc = [
        'precision mediump float;',
        'uniform float uIsDark;',
        'varying vec3 vColor;',
        'varying float vAlpha;',
        'void main() {',
        '  vec2 uv = gl_PointCoord - vec2(0.5);',
        '  float d = length(uv);',
        '  if (d > 0.5) discard;',
        '  float core = smoothstep(0.5, 0.04, d);',
        '  float glow = pow(core, 1.85);',
        '  vec3 finalCol = mix(vColor, vec3(1.0), pow(core, 4.0) * (uIsDark > 0.5 ? 0.65 : 0.35));',
        '  float a = glow * vAlpha * (uIsDark > 0.5 ? 0.92 : 0.72);',
        '  gl_FragColor = vec4(finalCol, a);',
        '}'
      ].join('\n');

      function compileShader(type, src) {
        var sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
      }

      var vs = compileShader(gl.VERTEX_SHADER, vsSrc);
      var fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
      var prog = null;
      if (vs && fs) {
        prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
      }

      if (prog) {
        gl.useProgram(prog);
        var aPos   = gl.getAttribLocation(prog, 'aPos');
        var aColor = gl.getAttribLocation(prog, 'aColor');
        var aSize  = gl.getAttribLocation(prog, 'aSize');
        var aSeed  = gl.getAttribLocation(prog, 'aSeed');
        var uTime   = gl.getUniformLocation(prog, 'uTime');
        var uWarp   = gl.getUniformLocation(prog, 'uWarp');
        var uAspect = gl.getUniformLocation(prog, 'uAspect');
        var uDpr    = gl.getUniformLocation(prog, 'uDpr');
        var uTilt   = gl.getUniformLocation(prog, 'uTilt');
        var uIsDark = gl.getUniformLocation(prog, 'uIsDark');

        var bufPos = gl.createBuffer();
        var bufCol = gl.createBuffer();
        var bufSz  = gl.createBuffer();
        var bufSd  = gl.createBuffer();
        var starCount = 0;
        var lastDarkState = getIsDark();

        function uploadTier(tIdx, darkFlag) {
          var gData = buildGalaxyData(tiers[tIdx].glCount, darkFlag);
          starCount = gData.count;
          gl.bindBuffer(gl.ARRAY_BUFFER, bufPos); gl.bufferData(gl.ARRAY_BUFFER, gData.pos, gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufCol); gl.bufferData(gl.ARRAY_BUFFER, gData.col, gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSz);  gl.bufferData(gl.ARRAY_BUFFER, gData.sz,  gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSd);  gl.bufferData(gl.ARRAY_BUFFER, gData.sd,  gl.STATIC_DRAW);
          if (typeof o.onTierLabel === 'function') o.onTierLabel(tiers[tIdx].label);
        }

        uploadTier(tierIdx, lastDarkState);

        function drawGL(now) {
          requestAnimationFrame(drawGL);
          if (paused || document.hidden) return;
          var curDark = getIsDark();
          if (curDark !== lastDarkState) {
            lastDarkState = curDark;
            uploadTier(tierIdx, curDark);
          }

          var dpr = Math.min(global.devicePixelRatio || 1, 2);
          var w = global.innerWidth || 1024;
          var h = global.innerHeight || 768;
          var rw = Math.round(w * dpr), rh = Math.round(h * dpr);
          if (cv.width !== rw || cv.height !== rh) { cv.width = rw; cv.height = rh; }
          gl.viewport(0, 0, rw, rh);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.enable(gl.BLEND);
          if (curDark) gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
          else gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

          tiltX += (targetTiltX - tiltX) * 0.05;
          tiltY += (targetTiltY - tiltY) * 0.05;
          warpBoost *= 0.93;

          gl.useProgram(prog);
          gl.uniform1f(uTime, (now || 0) * 0.001);
          gl.uniform1f(uWarp, warpBoost);
          gl.uniform1f(uAspect, w / Math.max(1, h));
          gl.uniform1f(uDpr, dpr);
          gl.uniform2f(uTilt, tiltX, tiltY);
          gl.uniform1f(uIsDark, curDark ? 1.0 : 0.0);

          gl.bindBuffer(gl.ARRAY_BUFFER, bufPos); gl.enableVertexAttribArray(aPos);   gl.vertexAttribPointer(aPos,   3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufCol); gl.enableVertexAttribArray(aColor); gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSz);  gl.enableVertexAttribArray(aSize);  gl.vertexAttribPointer(aSize,  1, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSd);  gl.enableVertexAttribArray(aSeed);  gl.vertexAttribPointer(aSeed,  1, gl.FLOAT, false, 0, 0);

          gl.drawArrays(gl.POINTS, 0, starCount);
        }
        requestAnimationFrame(drawGL);

        return {
          setPaused: function (p) { paused = Boolean(p); },
          triggerWarp: function () { warpBoost = 1.0; },
          cycleTier: function () {
            tierIdx = (tierIdx + 1) % tiers.length;
            uploadTier(tierIdx, getIsDark());
            var lbl = document.getElementById('gpuTierLabel');
            if (lbl) lbl.textContent = tiers[tierIdx].label;
          }
        };
      }
    }

    // Graceful 2D Spiral Galaxy Fallback (if WebGL is unavailable)
    var ctx = cv.getContext('2d');
    if (!ctx) return null;
    var stars2d = [];
    var pal2dLight = ['#0284c7', '#06b6d4', '#0d9488', '#4f46e5', '#7c3aed', '#d97706', '#db2777'];
    var pal2dDark  = ['#7dd3fc', '#22d3ee', '#5eead4', '#a5b4fc', '#c084fc', '#fde68a', '#ffffff'];

    function seed2d(cnt) {
      stars2d = [];
      for (var i = 0; i < cnt; i++) {
        var arm = i % 4;
        var r = 0.06 + Math.pow(Math.random(), 0.82) * 1.15;
        stars2d.push({
          r: r,
          a: (arm / 4) * Math.PI * 2 + r * 3.1 + (Math.random() - 0.5) * (0.34 + r * 0.25),
          y: (Math.random() - 0.5) * 0.14,
          rad: 0.9 + Math.random() * 2.5,
          cIdx: (arm + (Math.random() < 0.3 ? 4 : 0)) % pal2dLight.length,
          tw: Math.random() * Math.PI * 2
        });
      }
    }
    seed2d(tiers[0].c2dCount);
    if (typeof o.onTierLabel === 'function') o.onTierLabel(tiers[0].label);

    function draw2d(now) {
      requestAnimationFrame(draw2d);
      if (paused || document.hidden) return;
      var dpr = Math.min(global.devicePixelRatio || 1, 2);
      var w = global.innerWidth || 1024, h = global.innerHeight || 768;
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
        cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var t = (now || 0) * 0.001;
      warpBoost *= 0.93;
      var isDark = getIsDark();
      var pal = isDark ? pal2dDark : pal2dLight;
      var cx = w * 0.5, cy = h * 0.5, sc = Math.min(w, h) * 0.58;

      // Soft Galactic Nebula Core Glow
      var coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, sc * 0.72);
      coreGrad.addColorStop(0, isDark ? 'rgba(56,189,248,0.22)' : 'rgba(6,182,212,0.14)');
      coreGrad.addColorStop(0.45, isDark ? 'rgba(139,92,246,0.10)' : 'rgba(99,102,241,0.07)');
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath(); ctx.arc(cx, cy, sc * 0.72, 0, Math.PI * 2); ctx.fill();

      for (var i = 0; i < stars2d.length; i++) {
        var s = stars2d[i];
        var ang = s.a + t * (0.09 + 0.10 / (0.35 + s.r)) + warpBoost * 1.4;
        var gx = Math.cos(ang) * s.r;
        var gz = Math.sin(ang) * s.r;
        var py = cy + (gz * 0.54 + s.y) * sc;
        var px = cx + gx * sc;
        var persp = 1.0 + gz * 0.25;
        var twinkle = 0.72 + 0.28 * Math.sin(t * 2.1 + s.tw);
        ctx.fillStyle = pal[s.cIdx];
        ctx.globalAlpha = Math.max(0.12, Math.min(isDark ? 0.85 : 0.62, (0.78 - s.r * 0.32) * twinkle));
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.7, s.rad * persp), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(draw2d);

    return {
      setPaused: function (p) { paused = Boolean(p); },
      triggerWarp: function () { warpBoost = 1.0; },
      cycleTier: function () {
        tierIdx = (tierIdx + 1) % tiers.length;
        seed2d(tiers[tierIdx].c2dCount);
        if (typeof o.onTierLabel === 'function') o.onTierLabel(tiers[tierIdx].label);
        var lbl = document.getElementById('gpuTierLabel');
        if (lbl) lbl.textContent = tiers[tierIdx].label;
      }
    };
  }

  // ==========================================================================
  // 2. 24kHz VOICE ENGINE (WELCOME KEYNOTE + DETAILED LESSON NARRATION)
  // ==========================================================================
  function pcmBase64ToWavUrl(b64, sr) {
    try {
      var clean = String(b64 || '')
        .replace(/^data:audio\/[^;]+;base64,/i, '')
        .replace(/[\r\n\s]+/g, '')
        .replace(/-/g, '+')
        .replace(/_/g, '/');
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
      var ws = function (off, str) { for (var j = 0; j < str.length; j++) dv.setUint8(off + j, str.charCodeAt(j)); };
      ws(0, 'RIFF'); dv.setUint32(4, 36 + dataLen, true); ws(8, 'WAVE'); ws(12, 'fmt ');
      dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
      dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 2, true);
      dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
      ws(36, 'data'); dv.setUint32(40, dataLen, true);
      new Uint8Array(buf, 44).set(raw.subarray(0, dataLen));
      return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
    } catch (_) {
      return '';
    }
  }

  function createAudioEngine(opts) {
    var o = opts || {};
    var workerUrl = o.workerUrl || DEFAULT_WORKER_URL;
    var audioVer = global.__RJ_KEYNOTE_AUDIO_VER || '2027256';
    var audioEl = null;
    try { audioEl = new Audio(); audioEl.playsInline = true; } catch (_) {}

    var voiceToken = 0;
    var keynotePlaying = false;
    var lessonVoicePlaying = false;
    var lessonVoiceChunkInfo = '';
    var preloadedUrls = {};

    function getLang() {
      return typeof o.getLang === 'function' ? o.getLang() : (document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th');
    }

    function syncHeaderVoiceUi() {
      var active = Boolean(keynotePlaying || lessonVoicePlaying);
      document.body.classList.toggle('is-ai-speaking', active);
      var isEn = getLang() === 'en';
      var hBtn = document.getElementById('btnHeaderKeynoteVoice');
      if (hBtn) {
        hBtn.classList.toggle('is-playing', keynotePlaying);
        var lbl = hBtn.querySelector('[data-hv-lbl]');
        if (lbl) lbl.textContent = keynotePlaying ? (isEn ? 'Stop AI Voice' : 'หยุดเสียง AI') : (isEn ? 'Welcome AI' : 'เสียงแนะนำ AI');
      }
      var lBtn = document.getElementById('btnLessonVoice');
      if (lBtn) {
        lBtn.classList.toggle('is-playing', lessonVoicePlaying);
        var ll = lBtn.querySelector('[data-lv-lbl]');
        if (ll) {
          ll.textContent = lessonVoicePlaying
            ? (isEn ? ('Stop Detailed Audio ' + lessonVoiceChunkInfo) : ('หยุดเสียงบรรยายละเอียด ' + lessonVoiceChunkInfo))
            : (isEn ? 'Listen: Full Detailed Lesson Guide (AI 24kHz)' : 'ฟังเสียงบรรยายสรุปบทเรียนอย่างละเอียด (AI 24kHz)');
        }
      }
    }

    function stopAllVoices() {
      voiceToken += 1;
      keynotePlaying = false;
      lessonVoicePlaying = false;
      lessonVoiceChunkInfo = '';
      if (audioEl) {
        try { audioEl.onended = null; audioEl.onerror = null; audioEl.pause(); audioEl.currentTime = 0; } catch (_) {}
      }
      if ('speechSynthesis' in global) {
        try { global.speechSynthesis.cancel(); } catch (_) {}
      }
      syncHeaderVoiceUi();
    }

    async function fetchVoiceClipUrl(clip) {
      var file = clip && clip.file ? String(clip.file) : '';
      var text = clip && clip.text ? String(clip.text).trim() : '';
      var key = file || ('tts_' + text.slice(0, 48));
      if (preloadedUrls[key]) return preloadedUrls[key];

      if (file && global.__RJ_IS_REAL_HOST) {
        try {
          var r = await fetch('./audio/' + encodeURIComponent(file) + '?v=' + encodeURIComponent(audioVer), { cache: 'no-cache' });
          if (r.ok && String(r.headers.get('content-type') || '').toLowerCase().indexOf('text/html') === -1) {
            var b = await r.blob();
            if (b && b.size > 2000) {
              var staticUrl = URL.createObjectURL(b);
              preloadedUrls[key] = staticUrl;
              return staticUrl;
            }
          }
        } catch (_) {}
      }

      if (!text) return '';
      try {
        var res = await fetch(workerUrl, {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGeminiTTS',
            text: text,
            voiceName: 'Sulafat',
            bypassCache: Boolean(clip && clip.bypassCache)
          })
        });
        if (res.ok) {
          var d = JSON.parse((await res.text()) || '{}');
          var b64 = (d.inlineData && d.inlineData.data) || d.audioBase64 || '';
          if (b64) {
            var wav = pcmBase64ToWavUrl(b64, 24000);
            if (wav) { preloadedUrls[key] = wav; return wav; }
          }
        }
      } catch (_) {}
      return '';
    }

    async function playClipOrSpeech(clip, lang, myTok) {
      var url = await fetchVoiceClipUrl(clip);
      if (voiceToken !== myTok) return;
      if (url && audioEl) {
        await new Promise(function (resolve) {
          audioEl.onended = resolve;
          audioEl.onerror = resolve;
          audioEl.src = url;
          audioEl.play().catch(resolve);
        });
      } else if ('speechSynthesis' in global && clip && clip.text) {
        await new Promise(function (resolve) {
          try {
            var u = new SpeechSynthesisUtterance(clip.text);
            u.lang = lang === 'en' ? 'en-US' : 'th-TH';
            u.onend = u.onerror = resolve;
            global.speechSynthesis.speak(u);
          } catch (_) { resolve(); }
        });
      }
    }

    async function triggerKeynoteVoiceSync(lang, forcePlay) {
      if (keynotePlaying && !forcePlay) { stopAllVoices(); return; }
      stopAllVoices();
      if (audioEl) { try { audioEl.src = SILENT_UNLOCK_WAV; audioEl.play().catch(function () {}); } catch (_) {} }
      var myTok = ++voiceToken;
      keynotePlaying = true;
      syncHeaderVoiceUi();

      var useLang = lang === 'en' ? 'en' : 'th';
      var scripts = useLang === 'en' ? FALLBACK_KEYNOTE_SCRIPTS.en : FALLBACK_KEYNOTE_SCRIPTS.th;
      for (var i = 0; i < scripts.length; i++) {
        if (voiceToken !== myTok) return;
        await playClipOrSpeech(scripts[i], useLang, myTok);
      }
      if (voiceToken === myTok) {
        keynotePlaying = false;
        syncHeaderVoiceUi();
      }
    }

    async function playDetailedLessonVoice(mod, lang) {
      if (!mod) return;
      if (lessonVoicePlaying) { stopAllVoices(); return; }
      stopAllVoices();
      if (audioEl) { try { audioEl.src = SILENT_UNLOCK_WAV; audioEl.play().catch(function () {}); } catch (_) {} }
      var isEn = (lang || getLang()) === 'en';
      var pad = String(mod.id || 1).padStart(2, '0');
      var fullNarration = isEn
        ? (mod.narrationEN || ('Module ' + mod.id + ': ' + (mod.en || mod.th) + '. ' + (mod.overviewEN || '')))
        : (mod.narrationTH || ('บทเรียนที่ ' + mod.id + ' ' + (mod.th || mod.en) + ' ค่ะ ' + (mod.overviewTH || '')));
      var myTok = ++voiceToken;
      lessonVoicePlaying = true;
      lessonVoiceChunkInfo = '(' + pad + ')';
      syncHeaderVoiceUi();

      await playClipOrSpeech({ file: 'lesson-' + pad + '-' + (isEn ? 'en' : 'th') + '.wav', text: fullNarration }, isEn ? 'en' : 'th', myTok);
      if (voiceToken === myTok) {
        lessonVoicePlaying = false;
        lessonVoiceChunkInfo = '';
        syncHeaderVoiceUi();
      }
    }

    return {
      stopAllVoices: stopAllVoices,
      syncHeaderVoiceUi: syncHeaderVoiceUi,
      triggerKeynoteVoiceSync: triggerKeynoteVoiceSync,
      playDetailedLessonVoice: playDetailedLessonVoice,
      isAnyVoiceActive: function () { return Boolean(keynotePlaying || lessonVoicePlaying); },
      getState: function () {
        return {
          keynotePlaying: keynotePlaying,
          lessonVoicePlaying: lessonVoicePlaying,
          lessonVoiceChunkInfo: lessonVoiceChunkInfo
        };
      }
    };
  }

  // ==========================================================================
  // 3. 60FPS OCEAN-BLUE POINTER / TOUCH TEXT SPOTLIGHT (#06b6d4 -> #0284c7 -> #0d9488)
  // ==========================================================================
  var oceanTrackerInstalled = false;
  var rippleInstalled = false;

  function installOceanTextTracker() {
    if (oceanTrackerInstalled || typeof document === 'undefined') return;
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    oceanTrackerInstalled = true;

    var SELECTOR = 'h1:not(.ai-intel-title):not(.serif-emerald-gold), h2:not(.serif-emerald-gold), h3, .study-section-box p, .study-section-box li, .mod-list-btn > span:first-child, .exam-q-text, .exam-opt-text';
    var activeMap = new Map();
    var currentEl = null;
    var rafId = 0;

    function ensureBaseColor(el) {
      if (!el.dataset.oceanBase) {
        try {
          var col = global.getComputedStyle(el).color;
          if (col && col !== 'rgba(0, 0, 0, 0)' && col !== 'transparent') {
            el.dataset.oceanBase = col;
            el.style.setProperty('--ocean-base', col);
          }
        } catch (_) {}
      }
    }

    function tick() {
      rafId = 0;
      var anyAlive = false;
      activeMap.forEach(function (entry, el) {
        if (!el || !el.isConnected) { activeMap.delete(el); return; }
        entry.x += (entry.tx - entry.x) * 0.28;
        entry.y += (entry.ty - entry.y) * 0.28;
        entry.alpha += (entry.targetAlpha - entry.alpha) * (entry.targetAlpha > entry.alpha ? 0.22 : 0.12);

        if (entry.alpha < 0.01 && entry.targetAlpha === 0) {
          el.classList.remove('is-ocean-lit');
          el.style.removeProperty('--oa1');
          el.style.removeProperty('--oa2');
          el.style.removeProperty('--oa3');
          el.style.removeProperty('--ocean-base');
          delete el.dataset.oceanBase;
          activeMap.delete(el);
          return;
        }
        anyAlive = true;
        el.style.setProperty('--tx', entry.x.toFixed(1) + 'px');
        el.style.setProperty('--ty', entry.y.toFixed(1) + 'px');
        el.style.setProperty('--oa1', Math.min(1, entry.alpha * 1.0).toFixed(3));
        el.style.setProperty('--oa2', Math.min(1, entry.alpha * 0.94).toFixed(3));
        el.style.setProperty('--oa3', Math.min(1, entry.alpha * 0.78).toFixed(3));
      });
      if (anyAlive) rafId = requestAnimationFrame(tick);
    }

    function wake() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function focusAtPoint(clientX, clientY) {
      var hit = document.elementFromPoint(clientX, clientY);
      var target = hit && hit.closest ? hit.closest(SELECTOR) : null;
      if (currentEl && currentEl !== target && activeMap.has(currentEl)) {
        activeMap.get(currentEl).targetAlpha = 0;
      }
      currentEl = target;
      if (target) {
        var r = target.getBoundingClientRect();
        var lx = clientX - r.left;
        var ly = clientY - r.top;
        ensureBaseColor(target);
        target.classList.add('is-ocean-lit');
        if (!activeMap.has(target)) {
          activeMap.set(target, { x: lx, y: ly, tx: lx, ty: ly, alpha: 0.05, targetAlpha: 1 });
        } else {
          var ent = activeMap.get(target);
          ent.tx = lx;
          ent.ty = ly;
          ent.targetAlpha = 1;
        }
      }
      if (activeMap.size > 0) wake();
    }

    function fadeAll() {
      currentEl = null;
      activeMap.forEach(function (entry) { entry.targetAlpha = 0; });
      if (activeMap.size > 0) wake();
    }

    document.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'mouse' || ev.pointerType === 'pen') focusAtPoint(ev.clientX, ev.clientY);
    }, { passive: true });
    document.addEventListener('pointerleave', fadeAll, { passive: true });
    global.addEventListener('blur', fadeAll, { passive: true });
    document.addEventListener('touchstart', function (ev) {
      if (ev.touches && ev.touches[0]) focusAtPoint(ev.touches[0].clientX, ev.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchmove', function (ev) {
      if (ev.touches && ev.touches[0]) focusAtPoint(ev.touches[0].clientX, ev.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('touchend', fadeAll, { passive: true });
    document.addEventListener('touchcancel', fadeAll, { passive: true });
  }

  // ==========================================================================
  // 4. ULTRA-SMOOTH 2-LAYER OCEAN-BLUE TAP RIPPLE + TACTILE SOUND FX
  // ==========================================================================
  var uiSfxCtx = null;

  function playUiTapSound(freq) {
    try {
      var fx = global.RJCLOUD_SOUND_FX || global.RJKeynoteSoundFX;
      if (fx && typeof fx.playTap === 'function') { fx.playTap(); return; }
      if (fx && typeof fx.playClick === 'function') { fx.playClick(); return; }
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!uiSfxCtx) uiSfxCtx = new AC();
      if (uiSfxCtx.state === 'suspended') uiSfxCtx.resume().catch(function () {});
      var t0 = uiSfxCtx.currentTime + 0.004;
      var osc = uiSfxCtx.createOscillator();
      var g = uiSfxCtx.createGain();
      var f0 = Number(freq) || 640;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, t0);
      osc.frequency.exponentialRampToValueAtTime(f0 * 1.24, t0 + 0.065);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.028, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.11);
      osc.connect(g);
      g.connect(uiSfxCtx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.12);
    } catch (_) {}
  }

  function playPageTransitionSound() {
    try {
      var fx = global.RJCLOUD_SOUND_FX || global.RJKeynoteSoundFX;
      if (fx && typeof fx.playTransition === 'function') { fx.playTransition(); return; }
      if (fx && typeof fx.playWhoosh === 'function') { fx.playWhoosh(); return; }
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!uiSfxCtx) uiSfxCtx = new AC();
      if (uiSfxCtx.state === 'suspended') uiSfxCtx.resume().catch(function () {});
      var baseT = uiSfxCtx.currentTime + 0.006;
      [523.25, 783.99].forEach(function (hz, idx) {
        var osc = uiSfxCtx.createOscillator();
        var g = uiSfxCtx.createGain();
        var st = baseT + idx * 0.055;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, st);
        osc.frequency.exponentialRampToValueAtTime(hz * 1.04, st + 0.14);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.022 : 0.018, st + 0.016);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.22);
        osc.connect(g);
        g.connect(uiSfxCtx.destination);
        osc.start(st);
        osc.stop(st + 0.24);
      });
    } catch (_) {}
  }

  function installOceanTapRipple() {
    installOceanTextTracker();
    if (rippleInstalled || typeof document === 'undefined') return;
    rippleInstalled = true;
    document.addEventListener('pointerdown', function (ev) {
      try {
        var target = ev.target && ev.target.closest
          ? ev.target.closest('.ivory-cta, .ai-prism-cta, .neu-pill, .voice-pill, .exam-opt-btn, .mod-list-btn, .admin-footer-link, .web-lang-opt, .sparkle-switch')
          : null;
        if (!target || target.disabled) return;
        playUiTapSound(target.classList.contains('ivory-cta') || target.classList.contains('ai-prism-cta') ? 720 : 620);
        if (target.classList.contains('web-lang-opt') || target.classList.contains('sparkle-switch')) return;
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
    playUiTapSound: playUiTapSound,
    playPageTransitionSound: playPageTransitionSound,
    installOceanTapRipple: installOceanTapRipple,
    installOceanTextTracker: installOceanTextTracker
  };
})(typeof window !== 'undefined' ? window : globalThis);
