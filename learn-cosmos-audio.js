/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-cosmos-audio.js (Modular Set A — File 2/5 • FULL v2027.260)
 * Export : window.RJCLOUD_LEARN_COSMOS_AUDIO
 * Role   : Complete, zero-truncation Media & Interaction Module:
 *          1) Native WebGPU (WGSL) 2-Pass Volumetric Spiral Galaxy Engine (65K–100K
 *             Instanced Stars + Per-Pixel FBM Nebula Disk + 4-Point Diamond Flares
 *             + Pointer Gravity Swirl + Hyper-Warp) with Dual-Pass WebGL Fallback
 *          2) 24kHz Voice Engine (Updated Welcome AI Script — No CNEU Mention
 *             + Full Detailed Lesson Narration)
 *          3) 60fps Ocean-Blue Pointer/Touch Text Spotlight (#06b6d4 -> #0284c7 -> #0d9488)
 *          4) Ultra-Smooth 2-Layer Ocean-Blue Tap Ripple & Crystal UI/Transition Sound FX
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.260-webgpu-volumetric-galaxy-ultra';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_UNLOCK_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  // Updated Welcome AI Skill Lab / e-Learning Scripts (No CNEU credit mention)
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
  // 1. NATIVE WEBGPU (WGSL) + DUAL-PASS WEBGL VOLUMETRIC SPIRAL GALAXY ENGINE
  //    Pass 1: Per-Pixel 3D Tilted Volumetric FBM Spiral Nebula & Golden Core
  //    Pass 2: 65K–100K 3D Stars + 4-Point Diamond Lens-Flare Stars + Gravity Swirl
  // ==========================================================================
  function createCosmicEngine(opts) {
    var o = opts || {};
    var cv = document.getElementById('cosmosCanvas');
    if (!cv) return null;

    var isMobile = typeof global.innerWidth === 'number' && global.innerWidth < 768;
    var tiers = [
      { id: 'auto',  gpuCount: isMobile ? 28000 : 65000, glCount: isMobile ? 16000 : 38000, tag: isMobile ? '28K' : '65K' },
      { id: 'ultra', gpuCount: isMobile ? 48000 : 100000, glCount: isMobile ? 26000 : 58000, tag: isMobile ? '48K ULTRA' : '100K ULTRA' },
      { id: 'eco',   gpuCount: 18000, glCount: 12000, tag: '18K ECO' }
    ];
    var tierIdx = 0;
    var paused = false;
    var warpBoost = 0;
    var targetTiltX = 0, targetTiltY = 0, tiltX = 0, tiltY = 0;
    var mouseNdcX = 0, mouseNdcY = 0, mouseActive = 0;
    var activeBackend = null; // { setTier, destroy }

    function getIsDark() {
      return typeof o.getIsDark === 'function'
        ? Boolean(o.getIsDark())
        : (document.documentElement.getAttribute('data-theme') === 'dark');
    }

    function notifyTierLabel(prefix) {
      var lblText = prefix + ' • ' + tiers[tierIdx].tag;
      if (typeof o.onTierLabel === 'function') o.onTierLabel(lblText);
      var lbl = document.getElementById('gpuTierLabel');
      if (lbl) lbl.textContent = lblText;
    }

    global.addEventListener('pointermove', function (ev) {
      if (paused) return;
      var w = Math.max(1, global.innerWidth || 1024);
      var h = Math.max(1, global.innerHeight || 768);
      var nx = (ev.clientX / w) * 2.0 - 1.0;
      var ny = 1.0 - (ev.clientY / h) * 2.0;
      mouseNdcX = nx;
      mouseNdcY = ny;
      mouseActive = 1.0;
      targetTiltX = nx * 0.16;
      targetTiltY = -ny * 0.13;
    }, { passive: true });

    global.addEventListener('pointerleave', function () {
      mouseActive = 0.0;
    }, { passive: true });

    // Shared 3D Logarithmic Spiral Galaxy Star & H-II Knot Generator
    // Packs into 8 floats per star: [x, y, z, size, r, g, b, kind + seedFrac]
    // kind: 0 = crisp star, 1 = 4-point diamond lens-flare hero star, 2 = soft H-II nebula knot
    function buildPackedGalaxyBuffer(count, darkMode) {
      var buf = new Float32Array(count * 8);

      // Rich jewel pigments tuned for luminous Pearl White (zero muddy gray)
      var palLight = [
        [0.01, 0.34, 0.72], // Deep Ocean Sapphire
        [0.01, 0.56, 0.70], // Luminous Cyan-Teal
        [0.24, 0.22, 0.82], // Royal Indigo
        [0.48, 0.16, 0.78], // Amethyst Nebula
        [0.78, 0.14, 0.48], // Rose-Magenta H-II
        [0.84, 0.48, 0.05], // Radiant Gold Core
        [0.02, 0.48, 0.54]  // Emerald Abyss
      ];
      // High-dynamic-range celestial starlight for Deep Space Dark Mode
      var palDark = [
        [0.44, 0.84, 1.00], // Blue Giant
        [0.14, 0.90, 0.96], // Electric Cyan
        [0.64, 0.70, 1.00], // Starlight Indigo
        [0.80, 0.48, 1.00], // Nebula Violet
        [1.00, 0.50, 0.76], // H-II Pink-Rose
        [1.00, 0.86, 0.48], // Warm Golden Bulge
        [0.36, 0.96, 0.84]  // Mint Starlight
      ];
      var pal = darkMode ? palDark : palLight;
      var arms = 4;

      for (var i = 0; i < count; i++) {
        var o8 = i * 8;
        var roll = Math.random();
        var isCore = roll < 0.19;
        var isHero = !isCore && roll >= 0.19 && roll < 0.225; // 3.5% Diamond 4-Point Flare Stars
        var isKnot = !isCore && !isHero && (i % 11 === 0);   // Luminous H-II Nebula Knots
        var isHalo = !isCore && !isHero && !isKnot && roll > 0.89;

        var x, y, z, sz, cPick, kind;

        if (isCore) {
          // Compact glowing golden-sapphire galactic bulge + inner bar
          var cr = Math.pow(Math.random(), 2.15) * 0.56;
          var ca = Math.random() * Math.PI * 2;
          var barStretch = 1.0 + 0.35 * Math.cos(ca * 2.0);
          x = Math.cos(ca) * cr * barStretch;
          z = Math.sin(ca) * cr;
          y = (Math.random() - 0.5) * 0.20 * (1.0 - cr * 1.15);
          cPick = pal[Math.random() < 0.62 ? 5 : (Math.random() < 0.5 ? 0 : 1)];
          kind = (i % 14 === 0) ? 2 : (Math.random() < 0.08 ? 1 : 0);
          sz = kind === 2 ? (0.18 + Math.random() * 0.24) : (kind === 1 ? (0.065 + Math.random() * 0.065) : (0.015 + Math.random() * 0.028));
        } else if (isHalo) {
          var hr = 1.25 + Math.random() * 2.4;
          var th = Math.random() * Math.PI * 2;
          var ph = Math.acos(2.0 * Math.random() - 1.0);
          x = hr * Math.sin(ph) * Math.cos(th);
          y = hr * Math.cos(ph) * 0.68;
          z = hr * Math.sin(ph) * Math.sin(th);
          cPick = pal[i % pal.length];
          kind = Math.random() < 0.05 ? 1 : 0;
          sz = kind === 1 ? (0.055 + Math.random() * 0.045) : (0.012 + Math.random() * 0.020);
        } else {
          // 4 sweeping logarithmic spiral arms with organic density wave clustering
          var armIdx = i % arms;
          var armAngle = (armIdx / arms) * Math.PI * 2;
          var r = 0.20 + Math.pow(Math.random(), 0.76) * 2.38;
          var spin = r * 2.95;
          var spreadBase = isKnot ? 0.16 : (isHero ? 0.20 : 0.30);
          var spread = spreadBase * (0.48 + r * 0.36);
          var gauss = ((Math.random() + Math.random() + Math.random()) / 3.0 - 0.5) * 2.35;
          var ang = armAngle + spin + gauss * spread;
          x = Math.cos(ang) * r + (Math.random() - 0.5) * 0.05;
          z = Math.sin(ang) * r + (Math.random() - 0.5) * 0.05;
          y = (Math.random() - 0.5) * (0.14 / (0.35 + r * 0.72));

          // Color gradient: Golden-cyan near core -> Sapphire/Amethyst/Rose along outer spiral arms
          if (r < 0.72 && Math.random() < 0.45) cPick = pal[5];
          else if (isKnot && Math.random() < 0.55) cPick = pal[armIdx % 2 === 0 ? 4 : 3];
          else cPick = pal[(armIdx + (r > 1.35 && Math.random() < 0.45 ? 3 : 0)) % pal.length];

          kind = isHero ? 1 : (isKnot ? 2 : 0);
          sz = isKnot
            ? ((0.16 + Math.random() * 0.24) * (1.12 - r * 0.16))
            : (isHero
                ? ((0.068 + Math.random() * 0.068) * (1.10 - r * 0.15))
                : ((0.013 + Math.random() * 0.026) * (1.18 - r * 0.18)));
        }

        buf[o8]     = x;
        buf[o8 + 1] = y;
        buf[o8 + 2] = z;
        buf[o8 + 3] = sz;
        buf[o8 + 4] = cPick[0];
        buf[o8 + 5] = cPick[1];
        buf[o8 + 6] = cPick[2];
        buf[o8 + 7] = kind + Math.random() * 0.999; // integer = kind, fract = twinkle seed
      }
      return buf;
    }

    // ========================================================================
    // ENGINE A: NATIVE WEBGPU (WGSL) — VOLUMETRIC FBM NEBULA + 100K INSTANCED STARS
    // ========================================================================
    async function tryStartWebGPU() {
      if (!navigator || !navigator.gpu) return false;
      var adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
      if (!adapter) return false;
      var device = await adapter.requestDevice();
      if (!device) return false;
      var context = cv.getContext('webgpu');
      if (!context) return false;

      var format = navigator.gpu.getPreferredCanvasFormat ? navigator.gpu.getPreferredCanvasFormat() : 'bgra8unorm';
      context.configure({ device: device, format: format, alphaMode: 'premultiplied' });

      // Pass 1 WGSL: Per-Pixel 3D Tilted Volumetric FBM Spiral Nebula & Luminous Core
      var nebulaWgsl = [
        'struct Uniforms {',
        '  timeWarpAspectDpr : vec4<f32>,',
        '  tiltDarkMouse     : vec4<f32>,',
        '  mouseRes          : vec4<f32>,',
        '};',
        '@group(0) @binding(0) var<uniform> u : Uniforms;',
        '',
        'struct VsOut {',
        '  @builtin(position) pos : vec4<f32>,',
        '  @location(0) uv : vec2<f32>,',
        '};',
        '',
        '@vertex fn vsMain(@builtin(vertex_index) vid : u32) -> VsOut {',
        '  var p = array<vec2<f32>, 3>(vec2<f32>(-1.0, -1.0), vec2<f32>(3.0, -1.0), vec2<f32>(-1.0, 3.0));',
        '  var out : VsOut;',
        '  out.pos = vec4<f32>(p[vid], 0.0, 1.0);',
        '  out.uv = p[vid];',
        '  return out;',
        '}',
        '',
        'fn hash21(p : vec2<f32>) -> f32 {',
        '  var q = fract(p * vec2<f32>(123.34, 456.21));',
        '  q += dot(q, q + 45.32);',
        '  return fract(q.x * q.y);',
        '}',
        'fn noise2(p : vec2<f32>) -> f32 {',
        '  let i = floor(p);',
        '  let f = fract(p);',
        '  let s = f * f * (3.0 - 2.0 * f);',
        '  let a = hash21(i);',
        '  let b = hash21(i + vec2<f32>(1.0, 0.0));',
        '  let c = hash21(i + vec2<f32>(0.0, 1.0));',
        '  let d = hash21(i + vec2<f32>(1.0, 1.0));',
        '  return mix(mix(a, b, s.x), mix(c, d, s.x), s.y);',
        '}',
        'fn fbm(pIn : vec2<f32>) -> f32 {',
        '  var p = pIn;',
        '  var v = 0.0;',
        '  var amp = 0.5;',
        '  let rot = mat2x2<f32>(0.80, -0.60, 0.60, 0.80);',
        '  for (var i = 0; i < 4; i = i + 1) {',
        '    v += amp * noise2(p);',
        '    p = rot * p * 2.03 + vec2<f32>(1.7, 9.2);',
        '    amp *= 0.5;',
        '  }',
        '  return v;',
        '}',
        '',
        '@fragment fn fsMain(in : VsOut) -> @location(0) vec4<f32> {',
        '  let t = u.timeWarpAspectDpr.x;',
        '  let warp = u.timeWarpAspectDpr.y;',
        '  let aspect = u.timeWarpAspectDpr.z;',
        '  let isDark = u.tiltDarkMouse.z;',
        '  let tilt = u.tiltDarkMouse.xy;',
        '',
        '  // Map screen coords into tilted 3D galactic plane coordinates',
        '  var p = vec2<f32>(in.uv.x * aspect * 0.76, in.uv.y);',
        '  // Diagonal cosmic roll (-14 deg)',
        '  let cr = cos(0.24); let sr = sin(0.24);',
        '  p = vec2<f32>(p.x * cr - p.y * sr, p.x * sr + p.y * cr);',
        '  // Perspective inclination squash',
        '  p.y = p.y * (1.72 - tilt.y * 0.55) - tilt.y * 0.14;',
        '  p.x = p.x - tilt.x * 0.18;',
        '  p *= (1.0 - warp * 0.25);',
        '',
        '  let r = length(p);',
        '  let theta = atan2(p.y, p.x) - t * 0.085 - warp * 1.15;',
        '  let spiralPhase = theta * 4.0 - r * 6.2;',
        '  let armWave = 0.5 + 0.5 * cos(spiralPhase);',
        '  let armSharp = pow(armWave, 2.35);',
        '',
        '  // Swirling FBM clouds along spiral coordinates',
        '  let sw = vec2<f32>(cos(theta - r * 1.45), sin(theta - r * 1.45)) * r;',
        '  let cloud1 = fbm(sw * 2.4 + vec2<f32>(t * 0.04, -t * 0.03));',
        '  let cloud2 = fbm(sw * 4.8 - vec2<f32>(t * 0.05, t * 0.04));',
        '  let dustLane = smoothstep(0.32, 0.72, cloud2);',
        '',
        '  let diskMask = exp(-r * 1.05) * smoothstep(2.15, 0.28, r);',
        '  let nebula = diskMask * (0.32 + 0.85 * armSharp) * (0.45 + 0.75 * cloud1) * (0.72 + 0.28 * dustLane);',
        '  let coreGlow = exp(-r * r * 9.5);',
        '  let innerRing = exp(-pow((r - 0.36) * 6.5, 2.0)) * (0.65 + 0.35 * sin(theta * 2.0 + t * 0.4));',
        '',
        '  var colCore : vec3<f32>;',
        '  var colCyan : vec3<f32>;',
        '  var colViolet : vec3<f32>;',
        '  var colRose : vec3<f32>;',
        '  var alpha = 0.0;',
        '  if (isDark > 0.5) {',
        '    colCore   = vec3<f32>(1.00, 0.88, 0.58);',
        '    colCyan   = vec3<f32>(0.10, 0.78, 0.96);',
        '    colViolet = vec3<f32>(0.54, 0.34, 0.96);',
        '    colRose   = vec3<f32>(0.96, 0.36, 0.66);',
        '    alpha = clamp(nebula * 0.58 + coreGlow * 0.72 + innerRing * 0.28, 0.0, 0.88);',
        '  } else {',
        '    colCore   = vec3<f32>(0.92, 0.56, 0.08);',
        '    colCyan   = vec3<f32>(0.02, 0.54, 0.78);',
        '    colViolet = vec3<f32>(0.36, 0.22, 0.78);',
        '    colRose   = vec3<f32>(0.78, 0.18, 0.52);',
        '    alpha = clamp(nebula * 0.28 + coreGlow * 0.34 + innerRing * 0.14, 0.0, 0.44);',
        '  }',
        '  let armMix = mix(colCyan, colViolet, smoothstep(0.25, 1.35, r));',
        '  let nebCol = mix(armMix, colRose, smoothstep(0.55, 0.85, cloud2) * 0.55);',
        '  var col = mix(nebCol, colCore, clamp(coreGlow * 0.92 + innerRing * 0.38, 0.0, 1.0));',
        '  return vec4<f32>(col * alpha, alpha);',
        '}'
      ].join('\n');

      // Pass 2 WGSL: 100K Instanced Quad Stars + 4-Point Diamond Lens Flares + Gravity Swirl
      var starsWgsl = [
        'struct Uniforms {',
        '  timeWarpAspectDpr : vec4<f32>,',
        '  tiltDarkMouse     : vec4<f32>,',
        '  mouseRes          : vec4<f32>,',
        '};',
        'struct Star {',
        '  p0 : vec4<f32>,', // x, y, z, size
        '  p1 : vec4<f32>,', // r, g, b, kind + seedFrac
        '};',
        '@group(0) @binding(0) var<uniform> u : Uniforms;',
        '@group(0) @binding(1) var<storage, read> stars : array<Star>;',
        '',
        'struct VsOut {',
        '  @builtin(position) pos : vec4<f32>,',
        '  @location(0) localUv : vec2<f32>,',
        '  @location(1) color   : vec3<f32>,',
        '  @location(2) alpha   : f32,',
        '  @location(3) kind    : f32,',
        '};',
        '',
        '@vertex fn vsMain(@builtin(vertex_index) vid : u32, @builtin(instance_index) iid : u32) -> VsOut {',
        '  let st = stars[iid];',
        '  let t = u.timeWarpAspectDpr.x;',
        '  let warp = u.timeWarpAspectDpr.y;',
        '  let aspect = u.timeWarpAspectDpr.z;',
        '  let tilt = u.tiltDarkMouse.xy;',
        '  let mActive = u.tiltDarkMouse.w;',
        '  let mPos = u.mouseRes.xy;',
        '',
        '  let kind = floor(st.p1.w);',
        '  let seed = fract(st.p1.w) * 6.28318;',
        '  let baseP = st.p0.xyz;',
        '  let r = length(baseP.xz);',
        '  let ang = t * (0.078 + 0.145 / (0.38 + r)) + warp * 1.75;',
        '  let cs = cos(ang); let sn = sin(ang);',
        '  var p = vec3<f32>(baseP.x * cs - baseP.z * sn, baseP.y, baseP.x * sn + baseP.z * cs);',
        '',
        '  // Galactic inclination + diagonal cosmic roll + pointer tilt',
        '  let tx = 0.72 + tilt.y; let cx = cos(tx); let sx = sin(tx);',
        '  p = vec3<f32>(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);',
        '  let ty = tilt.x; let cy = cos(ty); let sy = sin(ty);',
        '  p = vec3<f32>(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);',
        '  let tz = -0.24; let cz = cos(tz); let sz = sin(tz);',
        '  p = vec3<f32>(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);',
        '',
        '  let camZ = 2.75 - warp * 0.95;',
        '  let dz = max(0.42, camZ - p.z);',
        '  let scale = 1.98 / dz;',
        '  let xScale = select(1.0 / max(0.62, aspect), 1.0 / (aspect * 0.76), aspect > 1.0);',
        '  var ndc = vec2<f32>(p.x * scale * xScale, p.y * scale);',
        '',
        '  // Interactive Pointer Gravitational Swirl (gently bends stars near cursor)',
        '  var gravBoost = 0.0;',
        '  if (mActive > 0.5) {',
        '    let dVec = ndc - mPos;',
        '    let d2 = dot(dVec, dVec);',
        '    let gForce = exp(-d2 * 9.0) * 0.055;',
        '    let perp = vec2<f32>(-dVec.y, dVec.x);',
        '    ndc += (dVec * 0.35 + perp * 0.85) * gForce;',
        '    gravBoost = gForce * 6.5;',
        '  }',
        '',
        '  var corners = array<vec2<f32>, 6>(',
        '    vec2<f32>(-1.0, -1.0), vec2<f32>(1.0, -1.0), vec2<f32>(-1.0, 1.0),',
        '    vec2<f32>(-1.0,  1.0), vec2<f32>(1.0, -1.0), vec2<f32>( 1.0, 1.0)',
        '  );',
        '  let q = corners[vid];',
        '  let twinkle = 0.74 + 0.26 * sin(t * 2.4 + seed);',
        '  let rad = st.p0.w * scale * (1.0 + warp * 0.45 + gravBoost * 0.25);',
        '  // Subtle radial streak stretch during hyper-warp',
        '  var offset = vec2<f32>(q.x * rad / max(0.6, aspect), q.y * rad);',
        '  if (warp > 0.02 && kind < 1.5) {',
        '    let dir = normalize(ndc + vec2<f32>(0.0001, 0.0001));',
        '    offset += dir * (dot(q, dir) * warp * rad * 2.6);',
        '  }',
        '',
        '  var out : VsOut;',
        '  out.pos = vec4<f32>(ndc + offset, 0.0, 1.0);',
        '  out.localUv = q;',
        '  out.color = st.p1.rgb;',
        '  out.kind = kind;',
        '  out.alpha = clamp((1.38 - dz * 0.26) * twinkle + gravBoost * 0.30, 0.16, 1.0);',
        '  return out;',
        '}',
        '',
        '@fragment fn fsMain(in : VsOut) -> @location(0) vec4<f32> {',
        '  let uv = in.localUv;',
        '  let d = length(uv);',
        '  if (d > 1.0) { discard; }',
        '  let isDark = u.tiltDarkMouse.z;',
        '  var col = in.color;',
        '  var a = 0.0;',
        '',
        '  if (in.kind > 1.5) {',
        '    // Soft H-II volumetric nebula knot',
        '    let soft = pow(max(0.0, 1.0 - d), 2.4);',
        '    a = soft * in.alpha * select(0.11, 0.18, isDark > 0.5);',
        '  } else if (in.kind > 0.5) {',
        '    // 4-Point Diamond Diffraction-Spike Hero Star',
        '    let core = exp(-d * d * 18.0);',
        '    let halo = pow(max(0.0, 1.0 - d), 2.6) * 0.55;',
        '    let spX = exp(-abs(uv.y) * 26.0) * pow(max(0.0, 1.0 - abs(uv.x)), 1.6);',
        '    let spY = exp(-abs(uv.x) * 26.0) * pow(max(0.0, 1.0 - abs(uv.y)), 1.6);',
        '    let shape = clamp(core + halo + (spX + spY) * 0.72, 0.0, 1.0);',
        '    if (isDark > 0.5) {',
        '      col = mix(col, vec3<f32>(1.0), core * 0.85);',
        '      a = shape * in.alpha;',
        '    } else {',
        '      col = mix(col, vec3<f32>(0.02, 0.22, 0.52), core * 0.25);',
        '      a = shape * in.alpha * 0.88;',
        '    }',
        '  } else {',
        '    // Crisp jewel spiral star',
        '    let star = pow(max(0.0, 1.0 - d), 1.85);',
        '    if (isDark > 0.5) {',
        '      col = mix(col, vec3<f32>(1.0), pow(max(0.0, 1.0 - d), 3.4) * 0.65);',
        '      a = star * in.alpha * 0.92;',
        '    } else {',
        '      a = star * in.alpha * 0.76;',
        '    }',
        '  }',
        '  return vec4<f32>(col * a, a);',
        '}'
      ].join('\n');

      var nebMod = device.createShaderModule({ code: nebulaWgsl });
      var starMod = device.createShaderModule({ code: starsWgsl });

      var premulBlend = {
        color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
        alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' }
      };
      var additiveBlend = {
        color: { srcFactor: 'one', dstFactor: 'one', operation: 'add' },
        alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' }
      };

      var nebPipe = device.createRenderPipeline({
        layout: 'auto',
        vertex: { module: nebMod, entryPoint: 'vsMain' },
        fragment: { module: nebMod, entryPoint: 'fsMain', targets: [{ format: format, blend: premulBlend }] },
        primitive: { topology: 'triangle-list' }
      });

      var starPipeLight = device.createRenderPipeline({
        layout: 'auto',
        vertex: { module: starMod, entryPoint: 'vsMain' },
        fragment: { module: starMod, entryPoint: 'fsMain', targets: [{ format: format, blend: premulBlend }] },
        primitive: { topology: 'triangle-list' }
      });

      var starPipeDark = device.createRenderPipeline({
        layout: 'auto',
        vertex: { module: starMod, entryPoint: 'vsMain' },
        fragment: { module: starMod, entryPoint: 'fsMain', targets: [{ format: format, blend: additiveBlend }] },
        primitive: { topology: 'triangle-list' }
      });

      var uniformBuf = device.createBuffer({
        size: 48, // 3 x vec4<f32>
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });
      var uniformData = new Float32Array(12);

      var nebBindGroup = device.createBindGroup({
        layout: nebPipe.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: uniformBuf } }]
      });

      var starBuf = null;
      var starBindGroupLight = null;
      var starBindGroupDark = null;
      var starCount = 0;
      var lastDark = getIsDark();

      function uploadStars(tIdx, darkFlag) {
        if (starBuf) { try { starBuf.destroy(); } catch (_) {} }
        starCount = tiers[tIdx].gpuCount;
        var packed = buildPackedGalaxyBuffer(starCount, darkFlag);
        starBuf = device.createBuffer({
          size: packed.byteLength,
          usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
        });
        device.queue.writeBuffer(starBuf, 0, packed);
        starBindGroupLight = device.createBindGroup({
          layout: starPipeLight.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: { buffer: uniformBuf } },
            { binding: 1, resource: { buffer: starBuf } }
          ]
        });
        starBindGroupDark = device.createBindGroup({
          layout: starPipeDark.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: { buffer: uniformBuf } },
            { binding: 1, resource: { buffer: starBuf } }
          ]
        });
        notifyTierLabel('⚡ WEBGPU GALAXY');
      }

      uploadStars(tierIdx, lastDark);

      function renderWebGPU(now) {
        requestAnimationFrame(renderWebGPU);
        if (paused || document.hidden) return;
        var curDark = getIsDark();
        if (curDark !== lastDark) {
          lastDark = curDark;
          uploadStars(tierIdx, curDark);
        }

        var dpr = Math.min(global.devicePixelRatio || 1, 2);
        var w = global.innerWidth || 1024;
        var h = global.innerHeight || 768;
        var rw = Math.max(1, Math.round(w * dpr));
        var rh = Math.max(1, Math.round(h * dpr));
        if (cv.width !== rw || cv.height !== rh) { cv.width = rw; cv.height = rh; }

        tiltX += (targetTiltX - tiltX) * 0.05;
        tiltY += (targetTiltY - tiltY) * 0.05;
        warpBoost *= 0.93;

        uniformData[0] = (now || 0) * 0.001;
        uniformData[1] = warpBoost;
        uniformData[2] = w / Math.max(1, h);
        uniformData[3] = dpr;
        uniformData[4] = tiltX;
        uniformData[5] = tiltY;
        uniformData[6] = curDark ? 1.0 : 0.0;
        uniformData[7] = mouseActive;
        uniformData[8] = mouseNdcX;
        uniformData[9] = mouseNdcY;
        uniformData[10] = rw;
        uniformData[11] = rh;
        device.queue.writeBuffer(uniformBuf, 0, uniformData);

        try {
          var encoder = device.createCommandEncoder();
          var view = context.getCurrentTexture().createView();
          var pass = encoder.beginRenderPass({
            colorAttachments: [{
              view: view,
              clearValue: { r: 0, g: 0, b: 0, a: 0 },
              loadOp: 'clear',
              storeOp: 'store'
            }]
          });
          // Pass 1: Per-Pixel Volumetric Spiral Nebula Disk
          pass.setPipeline(nebPipe);
          pass.setBindGroup(0, nebBindGroup);
          pass.draw(3, 1, 0, 0);

          // Pass 2: 65K–100K Instanced Quad Stars + Diamond Lens Flares
          if (curDark) {
            pass.setPipeline(starPipeDark);
            pass.setBindGroup(0, starBindGroupDark);
          } else {
            pass.setPipeline(starPipeLight);
            pass.setBindGroup(0, starBindGroupLight);
          }
          pass.draw(6, starCount, 0, 0);
          pass.end();
          device.queue.submit([encoder.finish()]);
        } catch (_) {}
      }
      requestAnimationFrame(renderWebGPU);

      activeBackend = {
        setTier: function (idx) { uploadStars(idx, getIsDark()); }
      };
      return true;
    }

    // ========================================================================
    // ENGINE B: DUAL-PASS WEBGL GPU FALLBACK (SAME VOLUMETRIC FBM NEBULA + FLARES)
    // ========================================================================
    function startWebGLFallback() {
      var gl = null;
      try {
        gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' })
          || cv.getContext('experimental-webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
      } catch (_) { gl = null; }
      if (!gl) return false;

      function compileShader(type, src) {
        var sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
      }
      function linkProgram(vsSrc, fsSrc) {
        var vs = compileShader(gl.VERTEX_SHADER, vsSrc);
        var fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
        if (!vs || !fs) return null;
        var p = gl.createProgram();
        gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
        return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
      }

      // Pass 1 GLSL: Fullscreen Volumetric FBM Spiral Nebula Disk
      var nebProg = linkProgram(
        [
          'attribute vec2 aQuad;',
          'varying vec2 vUv;',
          'void main() { vUv = aQuad; gl_Position = vec4(aQuad, 0.0, 1.0); }'
        ].join('\n'),
        [
          'precision mediump float;',
          'uniform float uTime, uWarp, uAspect, uIsDark;',
          'uniform vec2 uTilt;',
          'varying vec2 vUv;',
          'float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
          'float noise2(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 s=f*f*(3.0-2.0*f); return mix(mix(hash21(i),hash21(i+vec2(1,0)),s.x), mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),s.x), s.y); }',
          'float fbm(vec2 p){ float v=0.0, amp=0.5; mat2 rot=mat2(0.8,-0.6,0.6,0.8); for(int i=0;i<4;i++){ v+=amp*noise2(p); p=rot*p*2.03+vec2(1.7,9.2); amp*=0.5; } return v; }',
          'void main(){',
          '  vec2 p = vec2(vUv.x * uAspect * 0.76, vUv.y);',
          '  float cr = cos(0.24), sr = sin(0.24);',
          '  p = vec2(p.x * cr - p.y * sr, p.x * sr + p.y * cr);',
          '  p.y = p.y * (1.72 - uTilt.y * 0.55) - uTilt.y * 0.14;',
          '  p.x -= uTilt.x * 0.18;',
          '  p *= (1.0 - uWarp * 0.25);',
          '  float r = length(p);',
          '  float theta = atan(p.y, p.x) - uTime * 0.085 - uWarp * 1.15;',
          '  float armWave = 0.5 + 0.5 * cos(theta * 4.0 - r * 6.2);',
          '  float armSharp = pow(armWave, 2.35);',
          '  vec2 sw = vec2(cos(theta - r * 1.45), sin(theta - r * 1.45)) * r;',
          '  float c1 = fbm(sw * 2.4 + vec2(uTime * 0.04, -uTime * 0.03));',
          '  float c2 = fbm(sw * 4.8 - vec2(uTime * 0.05, uTime * 0.04));',
          '  float disk = exp(-r * 1.05) * smoothstep(2.15, 0.28, r);',
          '  float neb = disk * (0.32 + 0.85 * armSharp) * (0.45 + 0.75 * c1) * (0.72 + 0.28 * smoothstep(0.32, 0.72, c2));',
          '  float core = exp(-r * r * 9.5);',
          '  float ring = exp(-pow((r - 0.36) * 6.5, 2.0)) * (0.65 + 0.35 * sin(theta * 2.0 + uTime * 0.4));',
          '  vec3 colCore = uIsDark > 0.5 ? vec3(1.0, 0.88, 0.58) : vec3(0.92, 0.56, 0.08);',
          '  vec3 colCyan = uIsDark > 0.5 ? vec3(0.10, 0.78, 0.96) : vec3(0.02, 0.54, 0.78);',
          '  vec3 colVio  = uIsDark > 0.5 ? vec3(0.54, 0.34, 0.96) : vec3(0.36, 0.22, 0.78);',
          '  vec3 colRose = uIsDark > 0.5 ? vec3(0.96, 0.36, 0.66) : vec3(0.78, 0.18, 0.52);',
          '  float a = uIsDark > 0.5 ? clamp(neb*0.58 + core*0.72 + ring*0.28, 0.0, 0.88) : clamp(neb*0.28 + core*0.34 + ring*0.14, 0.0, 0.44);',
          '  vec3 nebCol = mix(mix(colCyan, colVio, smoothstep(0.25, 1.35, r)), colRose, smoothstep(0.55, 0.85, c2) * 0.55);',
          '  vec3 col = mix(nebCol, colCore, clamp(core * 0.92 + ring * 0.38, 0.0, 1.0));',
          '  gl_FragColor = vec4(col * a, a);',
          '}'
        ].join('\n')
      );

      // Pass 2 GLSL: 3D Stars + 4-Point Diamond Lens Flares + Gravity Swirl
      var starProg = linkProgram(
        [
          'attribute vec4 aP0;', // x, y, z, size
          'attribute vec4 aP1;', // r, g, b, kind+seedFrac
          'uniform float uTime, uWarp, uAspect, uDpr, uMouseActive;',
          'uniform vec2 uTilt, uMouse;',
          'varying vec3 vColor;',
          'varying float vAlpha, vKind;',
          'void main(){',
          '  float kind = floor(aP1.w);',
          '  float seed = fract(aP1.w) * 6.28318;',
          '  float r = length(aP0.xz);',
          '  float ang = uTime * (0.078 + 0.145 / (0.38 + r)) + uWarp * 1.75;',
          '  float cs = cos(ang), sn = sin(ang);',
          '  vec3 p = vec3(aP0.x * cs - aP0.z * sn, aP0.y, aP0.x * sn + aP0.z * cs);',
          '  float tx = 0.72 + uTilt.y, cx = cos(tx), sx = sin(tx);',
          '  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);',
          '  float ty = uTilt.x, cy = cos(ty), sy = sin(ty);',
          '  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);',
          '  float tz = -0.24, cz = cos(tz), sz = sin(tz);',
          '  p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);',
          '  float camZ = 2.75 - uWarp * 0.95;',
          '  float dz = max(0.42, camZ - p.z);',
          '  float scale = 1.98 / dz;',
          '  float xScale = uAspect > 1.0 ? (1.0 / (uAspect * 0.76)) : (1.0 / max(0.62, uAspect));',
          '  vec2 ndc = vec2(p.x * scale * xScale, p.y * scale);',
          '  float gravBoost = 0.0;',
          '  if (uMouseActive > 0.5) {',
          '    vec2 dVec = ndc - uMouse;',
          '    float gForce = exp(-dot(dVec, dVec) * 9.0) * 0.055;',
          '    ndc += (dVec * 0.35 + vec2(-dVec.y, dVec.x) * 0.85) * gForce;',
          '    gravBoost = gForce * 6.5;',
          '  }',
          '  gl_Position = vec4(ndc, 0.0, 1.0);',
          '  float twinkle = 0.74 + 0.26 * sin(uTime * 2.4 + seed);',
          '  float pxSz = aP0.w * 290.0 * scale * uDpr * (1.0 + uWarp * 0.45);',
          '  gl_PointSize = clamp(pxSz, 1.8, kind > 1.5 ? 60.0 : (kind > 0.5 ? 28.0 : 12.0));',
          '  vColor = aP1.rgb;',
          '  vKind = kind;',
          '  vAlpha = clamp((1.38 - dz * 0.26) * twinkle + gravBoost * 0.30, 0.16, 1.0);',
          '}'
        ].join('\n'),
        [
          'precision mediump float;',
          'uniform float uIsDark;',
          'varying vec3 vColor;',
          'varying float vAlpha, vKind;',
          'void main(){',
          '  vec2 uv = (gl_PointCoord - vec2(0.5)) * 2.0;',
          '  float d = length(uv);',
          '  if (d > 1.0) discard;',
          '  vec3 col = vColor;',
          '  float a = 0.0;',
          '  if (vKind > 1.5) {',
          '    a = pow(max(0.0, 1.0 - d), 2.4) * vAlpha * (uIsDark > 0.5 ? 0.16 : 0.10);',
          '  } else if (vKind > 0.5) {',
          '    float core = exp(-d * d * 18.0);',
          '    float halo = pow(max(0.0, 1.0 - d), 2.6) * 0.55;',
          '    float sp = exp(-abs(uv.y)*24.0)*pow(max(0.0,1.0-abs(uv.x)),1.6) + exp(-abs(uv.x)*24.0)*pow(max(0.0,1.0-abs(uv.y)),1.6);',
          '    float sh = clamp(core + halo + sp * 0.72, 0.0, 1.0);',
          '    if (uIsDark > 0.5) { col = mix(col, vec3(1.0), core * 0.85); a = sh * vAlpha; }',
          '    else { col = mix(col, vec3(0.02, 0.22, 0.52), core * 0.25); a = sh * vAlpha * 0.88; }',
          '  } else {',
          '    float st = pow(max(0.0, 1.0 - d), 1.85);',
          '    if (uIsDark > 0.5) { col = mix(col, vec3(1.0), pow(max(0.0, 1.0 - d), 3.4) * 0.65); a = st * vAlpha * 0.92; }',
          '    else { a = st * vAlpha * 0.76; }',
          '  }',
          '  gl_FragColor = vec4(col * a, a);',
          '}'
        ].join('\n')
      );

      if (!nebProg || !starProg) return false;

      var quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

      var starBuf = gl.createBuffer();
      var starCount = 0;
      var lastDark = getIsDark();

      function uploadGL(tIdx, darkFlag) {
        starCount = tiers[tIdx].glCount;
        var packed = buildPackedGalaxyBuffer(starCount, darkFlag);
        gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
        gl.bufferData(gl.ARRAY_BUFFER, packed, gl.STATIC_DRAW);
        notifyTierLabel('✦ GPU GALAXY 3D');
      }
      uploadGL(tierIdx, lastDark);

      var nLoc = {
        aQuad: gl.getAttribLocation(nebProg, 'aQuad'),
        uTime: gl.getUniformLocation(nebProg, 'uTime'),
        uWarp: gl.getUniformLocation(nebProg, 'uWarp'),
        uAspect: gl.getUniformLocation(nebProg, 'uAspect'),
        uIsDark: gl.getUniformLocation(nebProg, 'uIsDark'),
        uTilt: gl.getUniformLocation(nebProg, 'uTilt')
      };
      var sLoc = {
        aP0: gl.getAttribLocation(starProg, 'aP0'),
        aP1: gl.getAttribLocation(starProg, 'aP1'),
        uTime: gl.getUniformLocation(starProg, 'uTime'),
        uWarp: gl.getUniformLocation(starProg, 'uWarp'),
        uAspect: gl.getUniformLocation(starProg, 'uAspect'),
        uDpr: gl.getUniformLocation(starProg, 'uDpr'),
        uIsDark: gl.getUniformLocation(starProg, 'uIsDark'),
        uTilt: gl.getUniformLocation(starProg, 'uTilt'),
        uMouse: gl.getUniformLocation(starProg, 'uMouse'),
        uMouseActive: gl.getUniformLocation(starProg, 'uMouseActive')
      };

      function drawGL(now) {
        requestAnimationFrame(drawGL);
        if (paused || document.hidden) return;
        var curDark = getIsDark();
        if (curDark !== lastDark) { lastDark = curDark; uploadGL(tierIdx, curDark); }

        var dpr = Math.min(global.devicePixelRatio || 1, 2);
        var w = global.innerWidth || 1024, h = global.innerHeight || 768;
        var rw = Math.round(w * dpr), rh = Math.round(h * dpr);
        if (cv.width !== rw || cv.height !== rh) { cv.width = rw; cv.height = rh; }
        gl.viewport(0, 0, rw, rh);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);

        tiltX += (targetTiltX - tiltX) * 0.05;
        tiltY += (targetTiltY - tiltY) * 0.05;
        warpBoost *= 0.93;
        var t = (now || 0) * 0.001;
        var asp = w / Math.max(1, h);

        // Pass 1: Volumetric Spiral Nebula Disk
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(nebProg);
        gl.uniform1f(nLoc.uTime, t);
        gl.uniform1f(nLoc.uWarp, warpBoost);
        gl.uniform1f(nLoc.uAspect, asp);
        gl.uniform1f(nLoc.uIsDark, curDark ? 1.0 : 0.0);
        gl.uniform2f(nLoc.uTilt, tiltX, tiltY);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(nLoc.aQuad);
        gl.vertexAttribPointer(nLoc.aQuad, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.disableVertexAttribArray(nLoc.aQuad);

        // Pass 2: 3D Stars + 4-Point Diamond Flares + Gravity Swirl
        if (curDark) gl.blendFunc(gl.ONE, gl.ONE);
        else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(starProg);
        gl.uniform1f(sLoc.uTime, t);
        gl.uniform1f(sLoc.uWarp, warpBoost);
        gl.uniform1f(sLoc.uAspect, asp);
        gl.uniform1f(sLoc.uDpr, dpr);
        gl.uniform1f(sLoc.uIsDark, curDark ? 1.0 : 0.0);
        gl.uniform2f(sLoc.uTilt, tiltX, tiltY);
        gl.uniform2f(sLoc.uMouse, mouseNdcX, mouseNdcY);
        gl.uniform1f(sLoc.uMouseActive, mouseActive);
        gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
        gl.enableVertexAttribArray(sLoc.aP0);
        gl.vertexAttribPointer(sLoc.aP0, 4, gl.FLOAT, false, 32, 0);
        gl.enableVertexAttribArray(sLoc.aP1);
        gl.vertexAttribPointer(sLoc.aP1, 4, gl.FLOAT, false, 32, 16);
        gl.drawArrays(gl.POINTS, 0, starCount);
      }
      requestAnimationFrame(drawGL);

      activeBackend = {
        setTier: function (idx) { uploadGL(idx, getIsDark()); }
      };
      return true;
    }

    // Boot Native WebGPU first, seamlessly fall back to Dual-Pass WebGL GPU if unavailable
    tryStartWebGPU().then(function (ok) {
      if (!ok) startWebGLFallback();
    }).catch(function () {
      startWebGLFallback();
    });

    return {
      setPaused: function (p) { paused = Boolean(p); },
      triggerWarp: function () { warpBoost = 1.0; },
      cycleTier: function () {
        tierIdx = (tierIdx + 1) % tiers.length;
        if (activeBackend && typeof activeBackend.setTier === 'function') {
          activeBackend.setTier(tierIdx);
        }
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
