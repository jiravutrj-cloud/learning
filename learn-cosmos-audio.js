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

  var VERSION = '2027.345-edm-apple-keynote-world';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_UNLOCK_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  // Fresh Energetic Apple Keynote World Scripts for e-Learning Academy (TH 3 + EN 3)
  var FALLBACK_KEYNOTE_SCRIPTS = {
    th: [
      {
        file: 'keynote-edm-1-th.wav',
        bypassCache: true,
        style: 'Energetic, inspiring, warm Thai female Apple Keynote host, crisp studio 24kHz clarity, uplifting modern rhythm',
        text: 'สวัสดีค่ะ... ยินดีต้อนรับสู่มิติใหม่ของการเรียนรู้ทางการแพทย์... ออร์แกน คลาวด์ สองจุดศูนย์ อีเลิร์นนิง อะคาเดมี... โดยศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถีค่ะ... พื้นที่เรียนรู้มาตรฐานปี 2027 ที่ออกแบบให้ครบทั้งห้าขั้นตอน ตั้งแต่พรีเทสต์ ยี่สิบบทเรียนคลินิกพร้อมสรุปละเอียดสองภาษา โพสต์เทสต์ จนถึงใบประกาศนียบัตรคิวอาร์และหนังสือรับรองเอสี่ค่ะ'
      },
      {
        file: 'keynote-edm-2-th.wav',
        bypassCache: true,
        style: 'Dynamic, confident, enthusiastic Thai female keynote presenter showcasing next-generation 3D AI innovation',
        text: 'พร้อมสัมผัสสองนวัตกรรมเอไอที่ทำให้การเรียนสนุกและสมจริงกว่าที่เคยค่ะ... หนึ่งคือ น้องน้ำ สามมิติ ผู้ช่วยเอไอมีชีวิตที่คอยนำทางครบสิบขั้น ตอบคำถามคลินิก ติวควิซ และช่วยคำนวณค่าหน้างานไอซียู... และสองคือ ห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ ระดับภาพยนตร์ พบคุณฌิชาสิบสเต็ป พร้อมสายโทรเข้าเปิดลำโพงจากคุณแม่มาลี ให้คุณฝึกทักษะสไปค์และดีคัปปลิ้งได้เหมือนอยู่หน้างานจริงค่ะ'
      },
      {
        file: 'keynote-edm-3-th.wav',
        bypassCache: true,
        style: 'Heartfelt, luminous, uplifting Thai female Apple Keynote finale narrator delivering an inspiring One More Thing close',
        text: 'ขอขอบพระคุณคณาจารย์และผู้ทรงคุณวุฒิจากทุกสถาบันเครือข่ายทั่วประเทศ ที่ร่วมถ่ายทอดองค์ความรู้ในทั้งยี่สิบบทเรียน โดยลิขสิทธิ์เนื้อหาการบรรยายแต่ละบทเป็นของวิทยากรและต้นสังกัดค่ะ... ส่วนแพลตฟอร์ม ห้องฝึกสามมิติ และผู้ช่วยเอไอน้องน้ำ เป็นทรัพย์สินทางปัญญาของโรงพยาบาลราชวิถีเพื่อการศึกษาและสาธารณประโยชน์... และสิ่งสำคัญที่สุด... เพราะหนึ่งผู้ให้ สามารถต่อลมหายใจใหม่ได้ถึงแปดชีวิต... พร้อมแล้ว เริ่มต้นการเดินทางไปด้วยกันเลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        file: 'keynote-edm-1-en.wav',
        bypassCache: true,
        style: 'Energetic, inspiring, modern English female Apple Keynote host, crisp studio 24kHz clarity, uplifting pacing',
        text: 'Hello... and welcome to the next generation of clinical education... Organ Cloud 2.0 e-Learning Academy, by the Center of Excellence in Organ Transplantation, Rajavithi Hospital... Our 2027 pathway unites five seamless steps—from baseline Pre-test and twenty bilingual modules to your Post-test, QR-verified digital certificate, and official confirmation letter.'
      },
      {
        file: 'keynote-edm-2-en.wav',
        bypassCache: true,
        style: 'Dynamic, confident English female keynote presenter revealing 3D AI breakthroughs',
        text: 'Experience two living AI breakthroughs designed to elevate every shift... First, Nong Nam 3D, your interactive clinical co-pilot for ten-step guidance, flash quizzes, ICU calculators, and live CIT timers... And second, our cinematic 3D AI Skill Lab—featuring the ten-step Khun Nicha case and a live speakerphone call from Mother Malee to master SPIKES and Decoupling.'
      },
      {
        file: 'keynote-edm-3-en.wav',
        bypassCache: true,
        style: 'Luminous, heartfelt, uplifting English female keynote finale narrator delivering a warm One More Thing close',
        text: 'With deep gratitude to our distinguished partner faculty nationwide whose lecture copyrights remain with their respective speakers and institutions... while the Organ Cloud 2.0 platform, 3D AI Skill Lab, and Nong Nam AI are proud intellectual property of Rajavithi Hospital for non-commercial medical education... And one more thing... Because one donor can save up to eight lives... let’s begin your journey. Thank you.'
      }
    ]
  };

  // ==========================================================================
  // 1. 3D SPIRAL GALAXY ENGINE (WEBGL GPU 32K STARS + NEBULA ARMS + 2D FALLBACK)
  // ==========================================================================
  function createCosmicEngine(opts) {
    var o = opts || {};
    var cv = document.getElementById('cosmosCanvas');
    if (!cv) return null;

    var isMobile = typeof global.innerWidth === 'number' && global.innerWidth < 768;
    var tiers = [
      { id: 'auto',  glCount: isMobile ? 12000 : 22000, c2dCount: isMobile ? 900 : 1600, label: isMobile ? '✦ GALAXY 3D • 12K' : '✦ GALAXY 3D • 22K' },
      { id: 'ultra', glCount: isMobile ? 20000 : 32000, c2dCount: isMobile ? 1300 : 2400, label: '✦ GALAXY 3D • 32K ULTRA' },
      { id: 'eco',   glCount: 7000,                     c2dCount: 600,                    label: '✦ GALAXY 3D • 7K ECO' }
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

    global.addEventListener('pointermove', function (ev) {
      if (paused) return;
      var w = Math.max(1, global.innerWidth || 1024);
      var h = Math.max(1, global.innerHeight || 768);
      targetTiltX = ((ev.clientX / w) - 0.5) * 0.26;
      targetTiltY = ((ev.clientY / h) - 0.5) * 0.20;
    }, { passive: true });

    // Generate authentic 3D logarithmic spiral galaxy: Glowing Bulge + 4 Nebula Arms + Crisp Stars
    function buildGalaxyData(count, darkMode) {
      var pos  = new Float32Array(count * 3);
      var col  = new Float32Array(count * 3);
      var sz   = new Float32Array(count);
      var sd   = new Float32Array(count);
      var kind = new Float32Array(count); // 0.0 = crisp star, 1.0 = soft nebula cloud

      // Deep jewel-tone pigments for Pearl-White Light Mode (high contrast, zero white wash-out)
      var palLight = [
        [0.01, 0.36, 0.68], // Deep Ocean Sapphire
        [0.02, 0.54, 0.66], // Vivid Teal Cyan
        [0.24, 0.22, 0.78], // Royal Indigo
        [0.44, 0.16, 0.76], // Nebula Amethyst
        [0.74, 0.14, 0.46], // Galactic Rose
        [0.80, 0.46, 0.04], // Golden Bulge
        [0.04, 0.48, 0.52]  // Emerald Abyss
      ];
      // Luminous starlight for Deep Space Dark Mode
      var palDark = [
        [0.42, 0.82, 1.00], // Bright Sky
        [0.14, 0.86, 0.94], // Electric Cyan
        [0.62, 0.68, 1.00], // Starlight Indigo
        [0.78, 0.48, 1.00], // Nebula Violet
        [0.98, 0.52, 0.74], // Nebula Rose
        [1.00, 0.88, 0.52], // Warm Gold Core
        [0.34, 0.94, 0.84]  // Bio Mint
      ];
      var pal = darkMode ? palDark : palLight;
      var arms = 4;

      for (var i = 0; i < count; i++) {
        var isNebula = (i % 9 === 0);
        var roll = Math.random();
        var isCore = roll < 0.18;
        var isHalo = !isCore && !isNebula && roll > 0.88;
        var r, angle, x, y, z, cPick;

        if (isCore) {
          // Dense swirling galactic core
          r = Math.pow(Math.random(), 1.9) * 0.48;
          angle = Math.random() * Math.PI * 2;
          x = Math.cos(angle) * r;
          z = Math.sin(angle) * r;
          y = (Math.random() - 0.5) * 0.20 * (1.0 - r * 1.1);
          cPick = pal[Math.random() < 0.52 ? 5 : 0];
          kind[i] = isNebula ? 1.0 : 0.0;
          sz[i] = isNebula ? (24.0 + Math.random() * 28.0) : (2.2 + Math.random() * 4.4);
        } else if (isHalo) {
          // Outer deep-space background stars
          var hr = 1.05 + Math.random() * 2.15;
          var theta = Math.random() * Math.PI * 2;
          var phi = Math.acos(2 * Math.random() - 1);
          x = hr * Math.sin(phi) * Math.cos(theta);
          y = hr * Math.cos(phi) * 0.62;
          z = hr * Math.sin(phi) * Math.sin(theta);
          cPick = pal[i % pal.length];
          kind[i] = 0.0;
          sz[i] = 1.6 + Math.random() * 2.8;
        } else {
          // Wide sweeping logarithmic 4-arm spiral disk
          r = 0.16 + Math.pow(Math.random(), 0.74) * 2.15;
          var armIdx = i % arms;
          var armAngle = (armIdx / arms) * Math.PI * 2;
          var spin = r * 2.85; // Tight unmistakable spiral curvature
          var spread = (isNebula ? 0.22 : 0.34) * (0.55 + r * 0.36);
          var gauss = ((Math.random() + Math.random() + Math.random()) / 3.0 - 0.5) * 2.2;
          angle = armAngle + spin + gauss * spread;
          x = Math.cos(angle) * r + (Math.random() - 0.5) * 0.08;
          z = Math.sin(angle) * r + (Math.random() - 0.5) * 0.08;
          y = (Math.random() - 0.5) * (0.16 / (0.35 + r * 0.65));
          cPick = pal[(armIdx + (r > 1.25 && Math.random() < 0.45 ? 3 : 0)) % pal.length];
          kind[i] = isNebula ? 1.0 : 0.0;
          sz[i] = isNebula
            ? ((20.0 + Math.random() * 30.0) * (1.15 - r * 0.22))
            : ((1.8 + Math.random() * 4.2) * (1.18 - r * 0.22));
        }

        pos[i * 3]     = x;
        pos[i * 3 + 1] = y;
        pos[i * 3 + 2] = z;
        col[i * 3]     = cPick[0];
        col[i * 3 + 1] = cPick[1];
        col[i * 3 + 2] = cPick[2];
        sd[i]          = Math.random() * 6.28318;
      }
      return { pos: pos, col: col, sz: sz, sd: sd, kind: kind, count: count };
    }

    // Attempt GPU WebGL Spiral Galaxy first (Explicit premultipliedAlpha: true)
    var gl = null;
    try {
      gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' })
        || cv.getContext('experimental-webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
    } catch (_) { gl = null; }

    if (gl) {
      var vsSrc = [
        'attribute vec3 aPos;',
        'attribute vec3 aColor;',
        'attribute float aSize;',
        'attribute float aSeed;',
        'attribute float aKind;',
        'uniform float uTime;',
        'uniform float uWarp;',
        'uniform float uAspect;',
        'uniform float uDpr;',
        'uniform vec2 uTilt;',
        'varying vec3 vColor;',
        'varying float vAlpha;',
        'varying float vKind;',
        'void main() {',
        '  float r = length(aPos.xz);',
        '  float ang = uTime * (0.075 + 0.14 / (0.40 + r)) + uWarp * 1.55;',
        '  float cs = cos(ang), sn = sin(ang);',
        '  vec3 p = vec3(aPos.x * cs - aPos.z * sn, aPos.y, aPos.x * sn + aPos.z * cs);',
        '  // Galactic inclination (~42 deg) + diagonal roll (~14 deg) + subtle pointer tilt',
        '  float tx = 0.72 + uTilt.y;',
        '  float ty = uTilt.x;',
        '  float tz = -0.24;',
        '  float cx = cos(tx), sx = sin(tx);',
        '  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);',
        '  float cy = cos(ty), sy = sin(ty);',
        '  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);',
        '  float cz = cos(tz), sz = sin(tz);',
        '  p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);',
        '  float camZ = 2.75 - uWarp * 0.90;',
        '  float dz = max(0.45, camZ - p.z);',
        '  float scale = 1.95 / dz;',
        '  float xScale = uAspect > 1.0 ? (1.0 / (uAspect * 0.76)) : (1.0 / max(0.62, uAspect));',
        '  gl_Position = vec4(p.x * scale * xScale, p.y * scale, p.z * 0.20, 1.0);',
        '  float twinkle = 0.76 + 0.24 * sin(uTime * 2.1 + aSeed);',
        '  float maxPt = aKind > 0.5 ? 58.0 : 14.0;',
        '  gl_PointSize = clamp(aSize * scale * uDpr * (1.0 + uWarp * 0.45), 1.5, maxPt);',
        '  vColor = aColor;',
        '  vKind = aKind;',
        '  vAlpha = clamp((1.42 - dz * 0.28) * twinkle, 0.20, 1.0);',
        '}'
      ].join('\n');

      // Premultiplied-alpha fragment shader: prevents white wash-out on Light Pearl background!
      var fsSrc = [
        'precision mediump float;',
        'uniform float uIsDark;',
        'varying vec3 vColor;',
        'varying float vAlpha;',
        'varying float vKind;',
        'void main() {',
        '  vec2 uv = gl_PointCoord - vec2(0.5);',
        '  float d = length(uv);',
        '  if (d > 0.5) discard;',
        '  float core = smoothstep(0.5, 0.03, d);',
        '  float a = 0.0;',
        '  vec3 col = vColor;',
        '  if (vKind > 0.5) {',
        '    // Soft swirling galactic nebula dust',
        '    float neb = pow(core, 2.2);',
        '    a = neb * vAlpha * (uIsDark > 0.5 ? 0.14 : 0.085);',
        '  } else {',
        '    // Crisp jewel-like spiral stars',
        '    float star = pow(core, 1.55);',
        '    if (uIsDark > 0.5) {',
        '      col = mix(vColor, vec3(1.0), pow(core, 3.2) * 0.65);',
        '      a = star * vAlpha * 0.92;',
        '    } else {',
        '      // Keep rich jewel saturation on Pearl-White (no white core bleaching)',
        '      a = star * vAlpha * 0.76;',
        '    }',
        '  }',
        '  gl_FragColor = vec4(col * a, a);',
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
        var aPos    = gl.getAttribLocation(prog, 'aPos');
        var aColor  = gl.getAttribLocation(prog, 'aColor');
        var aSize   = gl.getAttribLocation(prog, 'aSize');
        var aSeed   = gl.getAttribLocation(prog, 'aSeed');
        var aKind   = gl.getAttribLocation(prog, 'aKind');
        var uTime   = gl.getUniformLocation(prog, 'uTime');
        var uWarp   = gl.getUniformLocation(prog, 'uWarp');
        var uAspect = gl.getUniformLocation(prog, 'uAspect');
        var uDpr    = gl.getUniformLocation(prog, 'uDpr');
        var uTilt   = gl.getUniformLocation(prog, 'uTilt');
        var uIsDark = gl.getUniformLocation(prog, 'uIsDark');

        var bufPos  = gl.createBuffer();
        var bufCol  = gl.createBuffer();
        var bufSz   = gl.createBuffer();
        var bufSd   = gl.createBuffer();
        var bufKind = gl.createBuffer();
        var starCount = 0;
        var lastDarkState = getIsDark();

        function uploadTier(tIdx, darkFlag) {
          var gData = buildGalaxyData(tiers[tIdx].glCount, darkFlag);
          starCount = gData.count;
          gl.bindBuffer(gl.ARRAY_BUFFER, bufPos);  gl.bufferData(gl.ARRAY_BUFFER, gData.pos,  gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufCol);  gl.bufferData(gl.ARRAY_BUFFER, gData.col,  gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSz);   gl.bufferData(gl.ARRAY_BUFFER, gData.sz,   gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSd);   gl.bufferData(gl.ARRAY_BUFFER, gData.sd,   gl.STATIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufKind); gl.bufferData(gl.ARRAY_BUFFER, gData.kind, gl.STATIC_DRAW);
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
          // Premultiplied blending: ONE, ONE for dark glowing stars | ONE, ONE_MINUS_SRC_ALPHA for crisp jewel stars on light pearl
          if (curDark) gl.blendFunc(gl.ONE, gl.ONE);
          else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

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

          gl.bindBuffer(gl.ARRAY_BUFFER, bufPos);  gl.enableVertexAttribArray(aPos);   gl.vertexAttribPointer(aPos,   3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufCol);  gl.enableVertexAttribArray(aColor); gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSz);   gl.enableVertexAttribArray(aSize);  gl.vertexAttribPointer(aSize,  1, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufSd);   gl.enableVertexAttribArray(aSeed);  gl.vertexAttribPointer(aSeed,  1, gl.FLOAT, false, 0, 0);
          gl.bindBuffer(gl.ARRAY_BUFFER, bufKind); gl.enableVertexAttribArray(aKind);  gl.vertexAttribPointer(aKind,  1, gl.FLOAT, false, 0, 0);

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
    var pal2dLight = ['#0369a1', '#0891b2', '#0f766e', '#4338ca', '#7c3aed', '#b45309', '#be185d'];
    var pal2dDark  = ['#7dd3fc', '#22d3ee', '#5eead4', '#a5b4fc', '#c084fc', '#fde68a', '#ffffff'];

    function seed2d(cnt) {
      stars2d = [];
      for (var i = 0; i < cnt; i++) {
        var arm = i % 4;
        var r = 0.05 + Math.pow(Math.random(), 0.78) * 1.28;
        stars2d.push({
          r: r,
          a: (arm / 4) * Math.PI * 2 + r * 3.25 + (Math.random() - 0.5) * (0.30 + r * 0.24),
          y: (Math.random() - 0.5) * 0.14,
          rad: 1.0 + Math.random() * 2.8,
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
      var cx = w * 0.5, cy = h * 0.5, sc = Math.max(w, h) * 0.48;

      var coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, sc * 0.65);
      coreGrad.addColorStop(0, isDark ? 'rgba(56,189,248,0.26)' : 'rgba(2,132,199,0.16)');
      coreGrad.addColorStop(0.45, isDark ? 'rgba(139,92,246,0.12)' : 'rgba(99,102,241,0.08)');
      coreGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath(); ctx.arc(cx, cy, sc * 0.65, 0, Math.PI * 2); ctx.fill();

      for (var i = 0; i < stars2d.length; i++) {
        var s = stars2d[i];
        var ang = s.a + t * (0.09 + 0.10 / (0.35 + s.r)) + warpBoost * 1.4;
        var gx = Math.cos(ang) * s.r;
        var gz = Math.sin(ang) * s.r;
        var py = cy + (gz * 0.52 + s.y) * sc;
        var px = cx + gx * sc;
        var persp = 1.0 + gz * 0.25;
        var twinkle = 0.74 + 0.26 * Math.sin(t * 2.1 + s.tw);
        ctx.fillStyle = pal[s.cIdx];
        ctx.globalAlpha = Math.max(0.18, Math.min(isDark ? 0.88 : 0.72, (0.82 - s.r * 0.28) * twinkle));
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.8, s.rad * persp), 0, Math.PI * 2);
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
    var audioVer = global.__RJ_KEYNOTE_AUDIO_VER || '2027345';
    var audioEl = null;
    try { audioEl = new Audio(); audioEl.playsInline = true; } catch (_) {}

    var voiceToken = 0;
    var keynotePlaying = false;
    var lessonVoicePlaying = false;
    var lessonVoiceChunkInfo = '';
    var preloadedUrls = {};

    // ========================================================================
    // EDM APPLE KEYNOTE WORLD SYNTH (TONE.JS 124 BPM + AUTO-DUCKING)
    // ========================================================================
    var edmRig = null;
    var edmMasterGain = null;
    var edmSeqId = null;
    var edmStep = 0;
    var edmBar = 0;
    var edmActive = false;
    var edmOutroTimer = null;

    var EDM_CHORDS = [
      { pad: ['C3', 'G3', 'B3', 'D4', 'E4'], bass: 'C2', bassHi: 'C3' },
      { pad: ['B2', 'G3', 'A3', 'D4', 'G4'], bass: 'B1', bassHi: 'B2' },
      { pad: ['A2', 'E3', 'G3', 'B3', 'C4'], bass: 'A1', bassHi: 'A2' },
      { pad: ['F2', 'C3', 'E3', 'G3', 'A3'], bass: 'F1', bassHi: 'F2' }
    ];
    var EDM_ARP_NOTES = ['C5', 'D5', 'E5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'G6'];
    var EDM_ARP_PAT_A = [0, 2, 3, null, 5, 3, 2, null, 6, 5, 3, null, 7, 6, 5, 3];
    var EDM_ARP_PAT_B = [3, 5, 6, null, 8, 6, 5, 3, 7, null, 6, 5, 3, 2, 5, null];

    function ensureEdmKeynoteSynth() {
      if (edmRig) return true;
      if (typeof Tone === 'undefined') return false;
      try {
        edmMasterGain = new Tone.Gain(0.001).toDestination();
        var limiter = new Tone.Limiter(-1.2).connect(edmMasterGain);
        var reverb = new Tone.JCReverb({ roomSize: 0.56, wet: 0.28 }).connect(limiter);
        var delay = new Tone.PingPongDelay({ delayTime: '8n.', feedback: 0.28, wet: 0.24 }).connect(reverb);

        // Bright Apple Glass Pluck Arpeggio
        var pluck = new Tone.PolySynth(Tone.FMSynth, {
          maxPolyphony: 8, harmonicity: 2.0, modulationIndex: 2.2,
          oscillator: { type: 'sine' }, modulation: { type: 'triangle' },
          envelope: { attack: 0.004, decay: 0.22, sustain: 0.02, release: 0.28 }
        }).connect(delay);

        // Uplifting Progressive EDM Supersaw Pad
        var padFilter = new Tone.Filter({ frequency: 1900, type: 'lowpass', Q: 1.1 }).connect(reverb);
        var pad = new Tone.PolySynth(Tone.Synth, {
          maxPolyphony: 6, oscillator: { type: 'fatsawtooth', count: 3, spread: 24 },
          envelope: { attack: 0.14, decay: 0.36, sustain: 0.52, release: 0.85 }
        }).connect(padFilter);

        // Punchy Rolling EDM Synth Bass
        var bass = new Tone.MonoSynth({
          oscillator: { type: 'sawtooth' },
          filter: { type: 'lowpass', Q: 2.0 },
          filterEnvelope: { attack: 0.005, decay: 0.14, sustain: 0.20, baseFrequency: 110, octaves: 2.6 },
          envelope: { attack: 0.006, decay: 0.18, sustain: 0.42, release: 0.14 }
        }).connect(limiter);

        // 4-on-the-Floor Punchy EDM Kick
        var kick = new Tone.MembraneSynth({
          pitchDecay: 0.042, octaves: 5.4, oscillator: { type: 'sine' },
          envelope: { attack: 0.002, decay: 0.24, sustain: 0.01, release: 0.12 }
        }).connect(limiter);

        // Crisp EDM Clap on Beats 2 & 4
        var clapFilter = new Tone.Filter({ frequency: 1650, type: 'bandpass', Q: 1.2 }).connect(reverb);
        var clap = new Tone.NoiseSynth({
          noise: { type: 'pink' },
          envelope: { attack: 0.002, decay: 0.12, sustain: 0, release: 0.06 }
        }).connect(clapFilter);

        // Driving 16th Off-Beat Hi-Hat
        var hatFilter = new Tone.Filter({ frequency: 8200, type: 'highpass' }).connect(limiter);
        var hat = new Tone.NoiseSynth({
          noise: { type: 'white' },
          envelope: { attack: 0.001, decay: 0.042, sustain: 0, release: 0.02 }
        }).connect(hatFilter);

        edmRig = { pluck: pluck, pad: pad, bass: bass, kick: kick, clap: clap, hat: hat };
        return true;
      } catch (_) {
        edmRig = null;
        return false;
      }
    }

    function duckEdmKeynote(vol, rampSec) {
      if (!edmMasterGain || !edmActive) return;
      try {
        edmMasterGain.gain.rampTo(Math.max(0.001, Number(vol) || 0.12), rampSec || 0.35);
      } catch (_) {}
    }

    async function startEdmKeynoteBgm(initialVol) {
      if (typeof Tone === 'undefined') return;
      clearTimeout(edmOutroTimer);
      try {
        await Tone.start();
        if (!ensureEdmKeynoteSynth()) return;

        Tone.Transport.bpm.value = 124;
        if (edmSeqId === null) {
          edmStep = 0;
          edmBar = 0;
          edmSeqId = Tone.Transport.scheduleRepeat(function (time) {
            var s = edmStep;
            var b = edmBar;
            var ch = EDM_CHORDS[b % EDM_CHORDS.length];
            var isAltBar = (b % 2 === 1);

            // Euphoric Supersaw Chord Swell (pumping feel on beat 1 and beat 3)
            if (s === 0 || s === 8) {
              edmRig.pad.triggerAttackRelease(ch.pad, '2n', time, s === 0 ? 0.22 : 0.17);
            }
            // Rolling Progressive EDM Bassline (octave bounce on off-beats)
            if (s === 0 || s === 3 || s === 6 || s === 8 || s === 11 || s === 14) {
              var bNote = (s === 3 || s === 11) ? ch.bassHi : ch.bass;
              edmRig.bass.triggerAttackRelease(bNote, '16n', time, s % 4 === 0 ? 0.62 : 0.46);
            }
            // Bright Apple Glass Pluck Arpeggio
            var arpPat = isAltBar ? EDM_ARP_PAT_B : EDM_ARP_PAT_A;
            var deg = arpPat[s];
            if (deg !== null && EDM_ARP_NOTES[deg]) {
              edmRig.pluck.triggerAttackRelease(EDM_ARP_NOTES[deg], '16n', time, s % 4 === 0 ? 0.60 : 0.44);
            }
            // 4-on-the-Floor Kick
            if (s % 4 === 0) {
              edmRig.kick.triggerAttackRelease('C1', '8n', time, 0.72);
            }
            // Crisp Club Clap on beats 2 & 4
            if (s === 4 || s === 12) {
              edmRig.clap.triggerAttackRelease('16n', time, 0.48);
            }
            // Energetic Off-Beat Hi-Hat
            if (s % 2 === 1 || s === 14) {
              edmRig.hat.triggerAttackRelease('32n', time, (s === 2 || s === 6 || s === 10 || s === 14) ? 0.28 : 0.14);
            }

            edmStep = (s + 1) % 16;
            if (edmStep === 0) edmBar += 1;
          }, '16n');
        }
        if (Tone.Transport.state !== 'started') Tone.Transport.start('+0.04');
        edmActive = true;
        duckEdmKeynote(initialVol !== undefined ? initialVol : 0.28, 0.45);
      } catch (_) {}
    }

    function stopEdmKeynoteBgm() {
      clearTimeout(edmOutroTimer);
      edmActive = false;
      try {
        if (edmMasterGain) edmMasterGain.gain.rampTo(0.0001, 0.22);
        if (typeof Tone !== 'undefined') {
          if (edmSeqId !== null) { Tone.Transport.clear(edmSeqId); edmSeqId = null; }
          Tone.Transport.stop();
          Tone.Transport.position = 0;
        }
      } catch (_) {}
    }

    function getLang() {
      return typeof o.getLang === 'function' ? o.getLang() : (document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'th');
    }

    function syncHeaderVoiceUi() {
      var active = Boolean(keynotePlaying || lessonVoicePlaying || edmActive);
      document.body.classList.toggle('is-ai-speaking', active);
      var isEn = getLang() === 'en';
      var hBtn = document.getElementById('btnHeaderKeynoteVoice');
      if (hBtn) {
        hBtn.classList.toggle('is-playing', Boolean(keynotePlaying || edmActive));
        var lbl = hBtn.querySelector('[data-hv-lbl]');
        if (lbl) lbl.textContent = (keynotePlaying || edmActive) ? (isEn ? 'Stop Keynote' : 'หยุดเสียง Keynote') : (isEn ? 'Keynote EDM' : 'เสียง Keynote EDM');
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
      stopEdmKeynoteBgm();
      syncHeaderVoiceUi();
    }

    async function fetchVoiceClipUrl(clip) {
      var file = clip && clip.file ? String(clip.file) : '';
      var text = clip && clip.text ? String(clip.text).trim() : '';
      var style = clip && clip.style ? String(clip.style).trim() : '';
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
            style: style,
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
      if (edmActive) duckEdmKeynote(0.11, 0.30);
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
      if ((keynotePlaying || edmActive) && !forcePlay) { stopAllVoices(); return; }
      stopAllVoices();
      if (audioEl) { try { audioEl.src = SILENT_UNLOCK_WAV; audioEl.play().catch(function () {}); } catch (_) {} }
      var myTok = ++voiceToken;
      keynotePlaying = true;
      startEdmKeynoteBgm(0.16);
      syncHeaderVoiceUi();

      var useLang = lang === 'en' ? 'en' : 'th';
      var scripts = useLang === 'en' ? FALLBACK_KEYNOTE_SCRIPTS.en : FALLBACK_KEYNOTE_SCRIPTS.th;
      for (var i = 0; i < scripts.length; i++) {
        if (voiceToken !== myTok) return;
        if (i + 1 < scripts.length) fetchVoiceClipUrl(scripts[i + 1]).catch(function () {});
        await playClipOrSpeech(scripts[i], useLang, myTok);
        if (voiceToken !== myTok) return;
        if (i < scripts.length - 1) {
          duckEdmKeynote(0.26, 0.28);
          await new Promise(function (r) { setTimeout(r, 420); });
        }
      }
      if (voiceToken === myTok) {
        keynotePlaying = false;
        if (edmActive) {
          duckEdmKeynote(0.32, 0.45);
          edmOutroTimer = setTimeout(function () {
            if (voiceToken === myTok && !keynotePlaying) {
              stopEdmKeynoteBgm();
              syncHeaderVoiceUi();
            }
          }, 3200);
        }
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
