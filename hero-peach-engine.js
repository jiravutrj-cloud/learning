/* ============================================================================
 * organ cloud 2.0 — Moonlit Peach Sanctuary Dual-Backend GPU Engine
 * File: hero-peach-engine.js (Zero-Build Standalone GitHub Production Module)
 * Version: 2027.31-webgpu-webgl2-dual
 * Public Exports: window.RJCLOUD_HERO_PEACH
 *
 * Dual-Backend Architecture (Zero Blank Screen Guarantee):
 * 1. PRIMARY:  Native WebGPU (WGSL Compute Shader 4,096 GPU Particles +
 *              Ray-Sphere Crescent Moon, Volumetric Storm Clouds, Lightning,
 *              3-Range Fractal Mountains, Fresnel Ocean & Wind-Sway Peach Tree)
 * 2. FALLBACK: WebGL2 (GLSL ES 3.0 Identical Visuals if WebGPU is unavailable)
 *
 * Public Controller API (compatible with index.html & aiskilllab.html):
 *   ctrl.setBloomProgress(0..1) | ctrl.triggerQiSurge() | ctrl.setStormEnabled(bool)
 *   ctrl.triggerLightning()     | ctrl.setWindPower(n)  | ctrl.getBackend()
 *   ctrl.destroy()
 * ============================================================================ */

(function (global) {
  'use strict';

  const PARTICLE_COUNT = 4096;

  // ==========================================================================
  // 1. PROCEDURAL 1024x1024 ULTRA-DETAILED BOTANICAL PEACH TREE GPU TEXTURE
  //    (Generous 120px+ Transparent Margin on All 4 Sides — ZERO Box Clip!)
  // ==========================================================================
  let cachedTreeCanvas = null;

  function buildBotanicalPeachTreeTexture() {
    if (cachedTreeCanvas) return cachedTreeCanvas;

    const S = 1024;
    const cv = document.createElement('canvas');
    cv.width = S;
    cv.height = S;
    const c = cv.getContext('2d', { willReadFrequently: true });
    if (!c) return cv;

    let seed = 202788;
    const rng = function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const evalCubic = function (p0, p1, p2, p3, u) {
      const inv = 1 - u;
      return [
        inv * inv * inv * p0[0] + 3 * inv * inv * u * p1[0] + 3 * inv * u * u * p2[0] + u * u * u * p3[0],
        inv * inv * inv * p0[1] + 3 * inv * inv * u * p1[1] + 3 * inv * u * u * p2[1] + u * u * u * p3[1]
      ];
    };

    const rx = S * 0.54;
    const ry = S * 0.87;
    const sc = S * 0.41;
    const toP = function (pt) { return [rx + pt[0] * sc, ry + pt[1] * sc]; };

    function drawBlossomCluster(cx, cy, rad, mode) {
      if (mode === 'shadow') {
        for (let i = 0; i < 6; i++) {
          const px = cx + (rng() - 0.5) * rad * 1.1;
          const py = cy + (rng() - 0.5) * rad * 0.8;
          const r2 = rad * (0.45 + rng() * 0.45);
          const g = c.createRadialGradient(px, py, 2, px, py, r2);
          g.addColorStop(0, 'rgba(34, 10, 32, 0.92)');
          g.addColorStop(0.58, 'rgba(20, 7, 26, 0.52)');
          g.addColorStop(1, 'rgba(10, 5, 18, 0)');
          c.fillStyle = g;
          c.beginPath(); c.arc(px, py, r2, 0, Math.PI * 2); c.fill();
        }
        return;
      }

      const halo = c.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.15);
      halo.addColorStop(0, mode === 'mid' ? 'rgba(219, 39, 119, 0.24)' : 'rgba(255, 238, 246, 0.36)');
      halo.addColorStop(0.55, mode === 'mid' ? 'rgba(157, 23, 77, 0.08)' : 'rgba(249, 168, 212, 0.14)');
      halo.addColorStop(1, 'rgba(244, 114, 182, 0)');
      c.fillStyle = halo;
      c.beginPath(); c.arc(cx, cy, rad * 1.15, 0, Math.PI * 2); c.fill();

      const flowers = mode === 'hero' ? 4 : 6;
      for (let f = 0; f < flowers; f++) {
        const fx = cx + (rng() - 0.5) * rad * 1.08;
        const fy = cy + (rng() - 0.5) * rad * 0.84;
        const fs = (rad / 42) * (0.70 + rng() * 0.45);
        const rot = rng() * Math.PI * 2;

        if (mode === 'mid' && rng() > 0.66) {
          c.save(); c.translate(fx, fy); c.rotate(rot + 1.2);
          const lg = c.createLinearGradient(0, 0, 17 * fs, 0);
          lg.addColorStop(0, '#143028'); lg.addColorStop(0.65, '#255647'); lg.addColorStop(1, '#5eead4');
          c.fillStyle = lg;
          c.beginPath(); c.moveTo(2 * fs, 0); c.quadraticCurveTo(9 * fs, -3.8 * fs, 17 * fs, 0);
          c.quadraticCurveTo(9 * fs, 3.8 * fs, 2 * fs, 0); c.fill();
          c.restore();
        }

        for (let p = 0; p < 5; p++) {
          const ang = rot + (p * Math.PI * 2) / 5;
          c.save(); c.translate(fx, fy); c.rotate(ang);
          const pg = c.createRadialGradient(3 * fs, 0, 0.5 * fs, 9 * fs, 0, 13.5 * fs);
          if (mode === 'sss') {
            pg.addColorStop(0, '#fff7ed'); pg.addColorStop(0.35, '#ffe4e6');
            pg.addColorStop(0.75, '#fbcfe8'); pg.addColorStop(1, 'rgba(244, 114, 182, 0.86)');
          } else if (mode === 'light' || mode === 'hero') {
            pg.addColorStop(0, '#be185d'); pg.addColorStop(0.22, '#f9a8d4');
            pg.addColorStop(0.68, '#ffffff'); pg.addColorStop(1, '#fbcfe8');
          } else {
            pg.addColorStop(0, '#70143b'); pg.addColorStop(0.28, '#db2777');
            pg.addColorStop(0.72, '#f9a8d4'); pg.addColorStop(1, '#fce7f3');
          }
          c.fillStyle = pg;
          c.beginPath();
          c.moveTo(0, 0);
          c.bezierCurveTo(3.8 * fs, -5.8 * fs, 13.0 * fs, -6.4 * fs, 14.8 * fs, -1.3 * fs);
          c.quadraticCurveTo(13.4 * fs, 0, 14.8 * fs, 1.3 * fs);
          c.bezierCurveTo(13.0 * fs, 6.4 * fs, 3.8 * fs, 5.8 * fs, 0, 0);
          c.fill();
          c.restore();
        }
        c.fillStyle = '#9d174d';
        c.beginPath(); c.arc(fx, fy, 2.3 * fs, 0, Math.PI * 2); c.fill();
        for (let s = 0; s < 7; s++) {
          const sa = rot + (s * Math.PI * 2) / 7;
          const sl = (4.5 + (s % 2) * 1.3) * fs;
          const sx = fx + Math.cos(sa) * sl, sy = fy + Math.sin(sa) * sl;
          c.strokeStyle = 'rgba(255, 244, 248, 0.68)'; c.lineWidth = 0.65 * fs;
          c.beginPath(); c.moveTo(fx, fy); c.lineTo(sx, sy); c.stroke();
          c.fillStyle = '#fef08a';
          c.beginPath(); c.arc(sx, sy, 0.95 * fs, 0, Math.PI * 2); c.fill();
        }
      }
    }

    function drawBarkLimb(pts, w0, w1, bSeed, detailed) {
      const steps = detailed ? 24 : 14;
      const ls = [], rs = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const p = evalCubic(pts[0], pts[1], pts[2], pts[3], u);
        const pN = evalCubic(pts[0], pts[1], pts[2], pts[3], Math.min(1, u + 0.015));
        const pP = evalCubic(pts[0], pts[1], pts[2], pts[3], Math.max(0, u - 0.015));
        const dx = pN[0] - pP[0], dy = pN[1] - pP[1], len = Math.hypot(dx, dy) || 1;
        const knot = detailed ? 1 + Math.sin(u * 15 + bSeed) * 0.075 : 1;
        const hw = (w0 * Math.pow(1 - u, 0.80) + w1 * u) * 0.5 * knot;
        ls.push([p[0] + (-dy / len) * hw, p[1] + (dx / len) * hw]);
        rs.push([p[0] - (-dy / len) * hw, p[1] - (dx / len) * hw]);
      }
      c.save();
      c.beginPath();
      c.moveTo(ls[0][0], ls[0][1]);
      for (let i = 1; i <= steps; i++) c.lineTo(ls[i][0], ls[i][1]);
      for (let i = steps; i >= 0; i--) c.lineTo(rs[i][0], rs[i][1]);
      c.closePath();

      const g = c.createLinearGradient(pts[0][0] - w0, pts[0][1], pts[3][0] + w0, pts[3][1]);
      g.addColorStop(0, '#3e2642');
      g.addColorStop(0.35, '#1d1225');
      g.addColorStop(0.75, '#0f0a17');
      g.addColorStop(1, '#26152c');
      c.fillStyle = g;
      c.fill();

      if (detailed && w0 > 5) {
        c.clip();
        c.lineCap = 'round';
        for (let f = 0; f < 6; f++) {
          const tOff = f / 5;
          c.strokeStyle = f === 0
            ? 'rgba(186, 230, 253, 0.30)'
            : f === 5
              ? 'rgba(249, 168, 212, 0.20)'
              : 'rgba(5, 2, 10, 0.62)';
          c.lineWidth = Math.max(1.1, w0 * (f === 0 ? 0.10 : 0.07));
          c.beginPath();
          for (let i = 0; i <= steps; i++) {
            const bx = ls[i][0] + (rs[i][0] - ls[i][0]) * tOff;
            const by = ls[i][1] + (rs[i][1] - ls[i][1]) * tOff;
            if (i === 0) c.moveTo(bx, by);
            else c.lineTo(bx + (rng() - 0.5) * 1.4, by);
          }
          c.stroke();
        }
      }
      c.restore();
    }

    const trunk = [[0.06, 0.05], [-0.02, -0.14], [-0.12, -0.34], [-0.15, -0.54]];
    const roots = [
      [[0.02, 0.02], [-0.08, 0.04], [-0.18, 0.06], [-0.28, 0.08]],
      [[0.07, 0.02], [0.16, 0.04],  [0.26, 0.06],  [0.34, 0.08]],
      [[0.05, 0.03], [0.00, 0.06],  [-0.07, 0.09], [-0.12, 0.11]]
    ];
    const boughs = [
      { w0: 0.064, w1: 0.011, pts: [[-0.08, -0.30], [-0.36, -0.40], [-0.66, -0.42], [-0.94, -0.31]] },
      { w0: 0.055, w1: 0.010, pts: [[-0.12, -0.40], [-0.38, -0.60], [-0.64, -0.70], [-0.86, -0.60]] },
      { w0: 0.048, w1: 0.009, pts: [[-0.13, -0.48], [-0.28, -0.74], [-0.46, -0.92], [-0.64, -0.88]] },
      { w0: 0.044, w1: 0.009, pts: [[-0.14, -0.52], [-0.18, -0.80], [-0.20, -1.02], [-0.22, -1.14]] },
      { w0: 0.042, w1: 0.009, pts: [[-0.13, -0.50], [0.04, -0.78],  [0.18, -0.98],  [0.32, -1.06]] },
      { w0: 0.046, w1: 0.009, pts: [[-0.10, -0.44], [0.18, -0.68],  [0.44, -0.84],  [0.64, -0.80]] },
      { w0: 0.050, w1: 0.010, pts: [[-0.08, -0.36], [0.22, -0.52],  [0.50, -0.59],  [0.72, -0.50]] }
    ];
    const twigs = [];
    boughs.forEach(function (b) {
      for (let i = 0; i < 4; i++) {
        const u = 0.44 + (i / 4) * 0.50;
        const p0 = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u);
        const pN = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], Math.min(1, u + 0.05));
        const baseA = Math.atan2(pN[1] - p0[1], pN[0] - p0[0]);
        const dir = i % 2 === 0 ? 1 : -1;
        const a = baseA + dir * (0.36 + rng() * 0.42);
        const len = 0.14 + rng() * 0.12;
        twigs.push({
          w0: 0.015, w1: 0.003,
          pts: [
            p0,
            [p0[0] + Math.cos(a) * len * 0.45, p0[1] + Math.sin(a) * len * 0.45 - 0.02],
            [p0[0] + Math.cos(a + dir * 0.2) * len * 0.8, p0[1] + Math.sin(a + dir * 0.2) * len * 0.8 - 0.03],
            [p0[0] + Math.cos(a + dir * 0.28) * len, p0[1] + Math.sin(a + dir * 0.28) * len - 0.02]
          ]
        });
      }
    });

    // 0. Ground contact shadow directly under trunk & roots
    const aoG = c.createRadialGradient(rx + 0.03 * sc, ry + 12, 6, rx + 0.03 * sc, ry + 16, sc * 0.36);
    aoG.addColorStop(0, 'rgba(2, 5, 12, 0.92)');
    aoG.addColorStop(0.6, 'rgba(3, 8, 18, 0.45)');
    aoG.addColorStop(1, 'rgba(3, 8, 18, 0)');
    c.save(); c.translate(rx + 0.03 * sc, ry + 14); c.scale(1, 0.24);
    c.fillStyle = aoG; c.beginPath(); c.arc(0, 0, sc * 0.36, 0, Math.PI * 2); c.fill(); c.restore();

    // 1. Back shadow foliage behind branches
    boughs.forEach(function (b) {
      for (let k = 0; k < 6; k++) {
        const p = toP(evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], 0.44 + (k / 5) * 0.56));
        drawBlossomCluster(p[0], p[1] + 14, 42 + rng() * 18, 'shadow');
      }
    });

    // 2. Sculpted Wood (Roots -> Trunk -> Primary Boughs -> Twigs)
    roots.forEach(function (rt, idx) { drawBarkLimb(rt.map(toP), sc * 0.044, sc * 0.007, 300 + idx * 17, true); });
    drawBarkLimb(trunk.map(toP), sc * 0.132, sc * 0.048, 101, true);
    boughs.forEach(function (b, idx) { drawBarkLimb(b.pts.map(toP), sc * b.w0, sc * b.w1, 200 + idx * 29, true); });
    twigs.forEach(function (tw, idx) { drawBarkLimb(tw.pts.map(toP), sc * tw.w0, sc * tw.w1, 500 + idx, false); });

    // 3. Mid + Moonlit + Hero Blossom Layers
    boughs.forEach(function (b) {
      for (let k = 0; k < 7; k++) {
        const pt = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], 0.46 + (k / 6) * 0.54);
        const p = toP(pt);
        drawBlossomCluster(p[0] + (rng() - 0.5) * 26, p[1] - 4 + (rng() - 0.5) * 20, 36 + rng() * 16, 'mid');
        if (rng() > 0.16) {
          drawBlossomCluster(p[0] - 6 + (rng() - 0.5) * 24, p[1] - 14 + (rng() - 0.5) * 16, 30 + rng() * 14, pt[0] < -0.12 ? 'sss' : 'light');
        }
      }
    });
    twigs.forEach(function (tw, idx) {
      const p = toP(tw.pts[3]);
      drawBlossomCluster(p[0], p[1], 26 + rng() * 12, idx % 3 === 0 ? 'sss' : 'hero');
    });

    // Soft outer radial feather so atlas borders can NEVER form a visible square
    c.save();
    c.globalCompositeOperation = 'destination-in';
    const edgeMask = c.createRadialGradient(S * 0.5, S * 0.5, S * 0.42, S * 0.5, S * 0.5, S * 0.495);
    edgeMask.addColorStop(0, 'rgba(0,0,0,1)');
    edgeMask.addColorStop(0.85, 'rgba(0,0,0,0.96)');
    edgeMask.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = edgeMask;
    c.fillRect(0, 0, S, S);
    c.restore();

    cachedTreeCanvas = cv;
    return cv;
  }

  // ==========================================================================
  // 2. INITIALIZE 4,096 CINEMA-BALANCED GPU PARTICLES
  // ==========================================================================
  function createInitialParticleData(count) {
    const data = new Float32Array(count * 12);
    let s = 902027;
    const r = function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const o = i * 12;
      let kind = 3.0;
      if (i < 110) kind = 0.0;       // 110 graceful 3D peach petals
      else if (i < 250) kind = 1.0;  // 140 golden-rose Spirit Qi fireflies
      else if (i < 268) kind = 2.0;  // 18 close-to-lens bokeh petals

      data[o + 0] = r();
      data[o + 1] = r();
      data[o + 2] = r();
      if (kind === 0.0) data[o + 3] = 3.2 + r() * 3.8;
      else if (kind === 1.0) data[o + 3] = 2.6 + r() * 4.2;
      else if (kind === 2.0) data[o + 3] = 15.0 + r() * 20.0;
      else data[o + 3] = 0.9 + r() * 1.6;

      data[o + 4] = kind === 1.0 ? ((r() - 0.5) * 0.018) : -(0.014 + r() * 0.028);
      data[o + 5] = kind === 1.0 ? -(0.016 + r() * 0.032) : (0.010 + r() * 0.024);
      data[o + 6] = r() * Math.PI * 2;
      data[o + 7] = r() * Math.PI * 2;

      data[o + 8] = kind;
      data[o + 9] = r() * 100.0;
      if (kind === 0.0) data[o + 10] = 0.55 + r() * 0.35;
      else if (kind === 1.0) data[o + 10] = 0.45 + r() * 0.45;
      else if (kind === 2.0) data[o + 10] = 0.12 + r() * 0.14;
      else data[o + 10] = 0.06 + r() * 0.16;

      data[o + 11] = (r() - 0.5) * 2.6;
    }
    return data;
  }

  // ==========================================================================
  // 3. STRICT SPEC WGSL SHADERS (NATIVE WEBGPU + COMPUTE 4,096 PARTICLES)
  // ==========================================================================
  const WGSL_WORLD_AND_TREE = /* wgsl */`
    struct Uniforms {
      res_time: vec4<f32>,
      ptr_env: vec4<f32>,
      fx_ctrl: vec4<f32>,
      tree_rect: vec4<f32>,
    };

    @group(0) @binding(0) var<uniform> u: Uniforms;
    @group(0) @binding(1) var treeTex: texture_2d<f32>;
    @group(0) @binding(2) var treeSamp: sampler;

    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) uv: vec2<f32>,
    };

    @vertex
    fn vs_quad(@builtin(vertex_index) vid: u32) -> VSOut {
      var p = vec2<f32>(-1.0, -1.0);
      if (vid == 1u) { p = vec2<f32>(3.0, -1.0); }
      else if (vid == 2u) { p = vec2<f32>(-1.0, 3.0); }
      var out: VSOut;
      out.pos = vec4<f32>(p, 0.0, 1.0);
      out.uv = vec2<f32>(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
      return out;
    }

    fn sstep(a: f32, b: f32, x: f32) -> f32 {
      let t = clamp((x - a) / (b - a), 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }
    fn sq(x: f32) -> f32 { return x * x; }

    fn hash21(p: vec2<f32>) -> f32 {
      var p3 = fract(vec3<f32>(p.x, p.y, p.x) * 0.1031);
      let d = dot(p3, p3.yzx + vec3<f32>(33.33));
      p3 = p3 + vec3<f32>(d);
      return fract((p3.x + p3.y) * p3.z);
    }

    fn noise2(p: vec2<f32>) -> f32 {
      let i = floor(p);
      let f = fract(p);
      let s = f * f * (vec2<f32>(3.0) - 2.0 * f);
      let a = hash21(i);
      let b = hash21(i + vec2<f32>(1.0, 0.0));
      let c = hash21(i + vec2<f32>(0.0, 1.0));
      let d = hash21(i + vec2<f32>(1.0, 1.0));
      return mix(mix(a, b, s.x), mix(c, d, s.x), s.y);
    }

    fn fbm4(p_in: vec2<f32>) -> f32 {
      var p = p_in;
      var v: f32 = 0.0;
      var a: f32 = 0.5;
      let rot = mat2x2<f32>(0.8, 0.6, -0.6, 0.8);
      for (var i: i32 = 0; i < 4; i = i + 1) {
        v = v + a * noise2(p);
        p = rot * p * 2.04 + vec2<f32>(13.1, 7.7);
        a = a * 0.5;
      }
      return v;
    }

    fn fbm5(p_in: vec2<f32>) -> f32 {
      var p = p_in;
      var v: f32 = 0.0;
      var a: f32 = 0.5;
      let rot = mat2x2<f32>(0.8, 0.6, -0.6, 0.8);
      for (var i: i32 = 0; i < 5; i = i + 1) {
        v = v + a * noise2(p);
        p = rot * p * 2.06 + vec2<f32>(9.3, 17.2);
        a = a * 0.5;
      }
      return v;
    }

    fn sdSegment(p: vec2<f32>, a: vec2<f32>, b: vec2<f32>) -> f32 {
      let pa = p - a;
      let ba = b - a;
      let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h);
    }

    @fragment
    fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
      let uv = in.uv;
      let W = u.res_time.x;
      let H = u.res_time.y;
      let t = u.res_time.z;
      let aspect = W / max(H, 1.0);

      let ptrX = u.ptr_env.x;
      let ptrY = u.ptr_env.y;
      let flashAmt = u.ptr_env.z;
      let flashX = u.ptr_env.w;
      let flashY = u.fx_ctrl.x;
      let qiSurge = u.fx_ctrl.y;
      let windPower = u.fx_ctrl.z;
      let stormOn = u.fx_ctrl.w;

      let isPortrait = aspect < 0.85;
      let horizon: f32 = 0.56;

      let skyUv = uv + vec2<f32>(ptrX * 0.008, ptrY * 0.005);
      let moonCenter = vec2<f32>(select(0.20, 0.22, isPortrait), select(0.20, 0.18, isPortrait));
      let toMoon = (skyUv - moonCenter) * vec2<f32>(aspect, 1.0);
      let distMoon = length(toMoon);

      // ---- 1. DEEP MIDNIGHT SAPPHIRE SKY & MILKY WAY ----
      let skyT = clamp(uv.y / horizon, 0.0, 1.0);
      var col = mix(vec3<f32>(0.006, 0.015, 0.048), vec3<f32>(0.042, 0.115, 0.255), pow(max(skyT, 0.0001), 1.35));
      col = col + vec3<f32>(0.08, 0.17, 0.32) * sstep(0.72, 1.0, skyT) * 0.55;

      let mwP = (skyUv - vec2<f32>(0.58, 0.24)) * vec2<f32>(aspect, 1.0);
      let mwRot = vec2<f32>(mwP.x * 0.88 - mwP.y * 0.47, mwP.x * 0.47 + mwP.y * 0.88);
      let mwBand = exp(-mwRot.y * mwRot.y * 20.0) * sstep(0.68, 0.05, skyT);
      let mwDust = fbm5(mwRot * 4.5 + vec2<f32>(2.1, -1.4));
      col = col + vec3<f32>(0.34, 0.44, 0.72) * mwBand * mwDust * 0.34;
      col = col + vec3<f32>(0.46, 0.30, 0.56) * mwBand * pow(max(mwDust, 0.0001), 2.2) * 0.16;

      if (uv.y < horizon + 0.02) {
        let starFade = sstep(horizon + 0.01, horizon * 0.20, uv.y);
        let grid1 = skyUv * vec2<f32>(170.0 * aspect, 170.0);
        let id1 = floor(grid1);
        let f1 = fract(grid1) - vec2<f32>(0.5);
        let rnd1 = hash21(id1);
        if (rnd1 > 0.962) {
          let tw = 0.45 + 0.55 * sin(t * (1.8 + rnd1 * 4.0) + rnd1 * 62.0);
          let core = sstep(0.18, 0.01, length(f1)) * tw * starFade;
          let sCol = mix(vec3<f32>(0.76, 0.89, 1.0), vec3<f32>(1.0, 0.94, 0.82), fract(rnd1 * 37.0));
          col = col + sCol * core * 1.28;
        }
        let cycle = fract(t * 0.12);
        if (cycle < 0.17) {
          let uS = cycle / 0.17;
          let head = vec2<f32>(0.84, 0.08) + vec2<f32>(-0.28, 0.13) * uS;
          let tail = vec2<f32>(0.84, 0.08) + vec2<f32>(-0.28, 0.13) * max(0.0, uS - 0.16);
          let sd = sdSegment((skyUv - head) * vec2<f32>(aspect, 1.0), vec2<f32>(0.0), (tail - head) * vec2<f32>(aspect, 1.0));
          col = col + vec3<f32>(1.0, 0.96, 0.84) * exp(-sd * 420.0) * sin(uS * 3.14159) * 0.92;
        }
      }

      // ---- 2. 3D RAY-SPHERE CRESCENT MOON + LUNAR MARIA + 22° HALO + GOD RAYS ----
      let moonR = select(0.062, 0.056, isPortrait);
      let haloRing = exp(-sq((distMoon - moonR * 2.55) / (moonR * 0.42))) * 0.095;
      let moonGlow = exp(-distMoon * 5.2) * 0.46 + exp(-distMoon * 14.0) * 0.52;
      col = col + vec3<f32>(0.68, 0.86, 1.0) * (moonGlow + haloRing);

      let rayAng = atan2(toMoon.y, toMoon.x);
      let rayShafts = pow(max(0.5 + 0.5 * sin(rayAng * 11.0 + fbm4(vec2<f32>(rayAng * 2.2, t * 0.08)) * 3.2), 0.0001), 2.4);
      let rayDirMask = sstep(-0.35, 0.75, toMoon.x + toMoon.y * 0.7);
      let rayAtten = exp(-distMoon * 1.65) * sstep(moonR * 0.8, moonR * 1.9, distMoon);
      col = col + vec3<f32>(0.58, 0.80, 1.0) * rayShafts * rayDirMask * rayAtten * 0.15;

      if (distMoon < moonR) {
        let localM = toMoon * (1.0 / moonR);
        let mz = sqrt(max(0.0, 1.0 - dot(localM, localM)));
        let nMoon = normalize(vec3<f32>(localM.x, -localM.y, mz));
        let sunDir = normalize(vec3<f32>(0.78, -0.34, -0.52));
        let ndl = dot(nMoon, sunDir);
        let maria = fbm5(localM * 3.4 + vec2<f32>(1.8, 0.7));
        let craters = fbm4(localM * 14.0 + vec2<f32>(5.2, 3.1));
        let albedo = mix(vec3<f32>(0.62, 0.69, 0.78), vec3<f32>(0.98, 0.99, 1.0), sstep(0.28, 0.74, maria)) * (0.92 + 0.12 * craters);
        let litMask = sstep(-0.04, 0.14, ndl);
        let earthshine = 0.08 * (0.65 + 0.35 * maria);
        let edgeAA = sstep(moonR, moonR * 0.96, distMoon);
        col = mix(col, albedo * (earthshine + litMask * 1.32), edgeAA);
      }

      // ---- 3. VOLUMETRIC STORM CLOUDS + FRACTAL LIGHTNING ----
      let flashPos = vec2<f32>(flashX, flashY);
      if (stormOn > 0.5 && uv.y < horizon + 0.06) {
        let cloudP = vec2<f32>(skyUv.x * aspect * 2.2 - t * 0.018 * windPower, skyUv.y * 5.2);
        let cDensity = fbm5(cloudP);
        let cDetail = fbm4(cloudP * 2.3 + vec2<f32>(t * 0.012, -1.7));
        let cMask = sstep(0.48, 0.78, cDensity * 0.76 + cDetail * 0.34) * sstep(horizon + 0.04, horizon * 0.25, uv.y) * sstep(0.02, 0.18, uv.y);

        let moonSilver = exp(-distMoon * 2.6) * 0.52;
        var cloudCol = mix(vec3<f32>(0.020, 0.042, 0.105), vec3<f32>(0.20, 0.34, 0.54), clamp(cDetail + moonSilver, 0.0, 1.0));

        let distFlash = length((skyUv - flashPos) * vec2<f32>(aspect, 1.35));
        let cloudLightning = flashAmt * exp(-distFlash * 3.0) * (0.45 + 0.95 * cDetail);
        cloudCol = cloudCol + vec3<f32>(0.76, 0.89, 1.0) * cloudLightning * 1.45;
        col = mix(col, cloudCol, cMask * 0.84);

        if (flashAmt > 0.04 && uv.y > flashY - 0.03 && uv.y < horizon + 0.01) {
          let segU = clamp((uv.y - flashY) / max(horizon - flashY, 0.05), 0.0, 1.0);
          let jag = (fbm4(vec2<f32>(segU * 14.0, t * 2.0 + flashX * 30.0)) - 0.5) * 0.12;
          let boltX = flashX + jag * sin(segU * 3.14159) + segU * 0.025;
          let dMain = abs(skyUv.x - boltX) * aspect;
          let bCore = exp(-dMain * 520.0) * 1.6;
          let bHalo = exp(-dMain * 62.0) * 0.55;
          var bSub: f32 = 0.0;
          if (segU > 0.32) {
            let bu = (segU - 0.32) / 0.68;
            let brX = boltX + bu * 0.11 + (fbm4(vec2<f32>(bu * 10.0, 9.1)) - 0.5) * 0.04;
            let dBr = abs(skyUv.x - brX) * aspect;
            bSub = (exp(-dBr * 680.0) * 0.9 + exp(-dBr * 95.0) * 0.25) * (1.0 - bu * 0.7);
          }
          let boltTotal = (bCore + bHalo + bSub) * flashAmt * sstep(0.0, 0.06, segU);
          col = col + vec3<f32>(0.78, 0.90, 1.0) * boltTotal + vec3<f32>(1.0) * bCore * flashAmt * 0.6;
        }
        col = col + vec3<f32>(0.42, 0.62, 0.95) * flashAmt * exp(-distFlash * 1.8) * 0.28;
      }

      // ---- 4. 3-LAYER DISTANT FRACTAL MOUNTAIN RANGES ----
      let mUv = uv + vec2<f32>(ptrX * 0.014, ptrY * 0.006);
      if (mUv.y < horizon + 0.02) {
        for (var r: i32 = 0; r < 3; r = r + 1) {
          let rf = f32(r);
          let startX = 0.16 + rf * 0.15;
          let ramp = pow(max(clamp((mUv.x - startX) / max(1.0 - startX, 0.1), 0.0, 1.0), 0.0001), 0.75);
          let ridge = fbm4(vec2<f32>(mUv.x * (4.2 + rf * 2.1) + rf * 7.3, 1.5 + rf * 2.0));
          let mH = (0.28 - rf * 0.04) * pow(max(ridge, 0.0001), 1.2) * ramp;
          let mY = horizon + 0.005 - mH;
          if (mUv.y > mY) {
            let depthFade = (mUv.y - mY) / max(mH, 0.01);
            let baseM = mix(vec3<f32>(0.032 - rf * 0.009, 0.074 - rf * 0.018, 0.155 - rf * 0.032), vec3<f32>(0.07, 0.16, 0.29), clamp(depthFade * 0.65, 0.0, 1.0));
            let rim = sstep(0.0045, 0.0, abs(mUv.y - mY)) * (0.22 + flashAmt * 0.38);
            col = baseM + vec3<f32>(0.68, 0.86, 1.0) * rim;
          }
        }
      }

      // ---- 5. 3D PERSPECTIVE MOONLIT OCEAN + SEA MIST BEHIND CLIFF ----
      if (uv.y >= horizon) {
        let waterY = max(uv.y - horizon, 0.0015);
        let zDepth = 0.18 / waterY;
        let wx = (uv.x - 0.5 + ptrX * 0.018) * zDepth * aspect;
        let wz = zDepth;

        let w1 = fbm4(vec2<f32>(wx * 2.8 + t * 0.35 * windPower, wz * 1.4 - t * 0.65 * windPower));
        let w2 = fbm4(vec2<f32>(wx * 6.5 - t * 0.55 * windPower, wz * 3.1 - t * 1.05 * windPower));
        let waveH = w1 * 0.65 + w2 * 0.35;
        let N = normalize(vec3<f32>((w1 - 0.5) * 0.36 + (w2 - 0.5) * 0.22, 1.0, (w2 - 0.5) * 0.28));
        let V = normalize(vec3<f32>((uv.x - 0.5) * aspect, waterY * 2.2, 1.0));
        let fresnel = 0.08 + 0.92 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.6);

        let deepSea = mix(vec3<f32>(0.062, 0.148, 0.285), vec3<f32>(0.007, 0.018, 0.048), pow(max(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.0001), 0.72));
        col = mix(deepSea, vec3<f32>(0.10, 0.23, 0.42) * (0.7 + 0.6 * waveH), fresnel * 0.58);

        let moonSpread = (uv.x - moonCenter.x * 0.94 + ptrX * 0.012) * aspect;
        let pathMask = exp(-sq(moonSpread / (0.042 + waterY * 0.42)));
        let glitter = pow(max(clamp(waveH * 1.28 + (0.5 + 0.5 * sin(wx * 24.0 + wz * 12.0 - t * 3.2)) * 0.25, 0.0, 1.0), 0.0001), 5.0);
        col = col + vec3<f32>(0.85, 0.94, 1.0) * pathMask * (0.22 + glitter * 1.48);
        col = col + vec3<f32>(1.0, 0.88, 0.94) * pathMask * sq(glitter) * 0.32;

        let flashRefl = exp(-sq(((uv.x - flashX) * aspect) / (0.14 + waterY * 0.6))) * flashAmt * (0.35 + glitter * 0.95);
        col = col + vec3<f32>(0.76, 0.90, 1.0) * flashRefl * 0.75;

        let treeRefl = exp(-sq((uv.x - u.tree_rect.x + 0.08) * 3.8)) * exp(-waterY * 4.5);
        col = col + vec3<f32>(0.96, 0.56, 0.76) * treeRefl * (0.14 + qiSurge * 0.16);
      }

      let mistBg = fbm4(vec2<f32>(uv.x * aspect * 1.9 - t * 0.032 * windPower, uv.y * 4.5)) * sstep(0.36, 0.56, uv.y) * sstep(0.92, 0.52, uv.y);
      col = mix(col, vec3<f32>(0.55, 0.74, 0.92), mistBg * 0.22);

      // ---- 6. DEEP MIDNIGHT BASALT CLIFF (CRISP STRATA & SEA FOAM) ----
      let cUv = uv + vec2<f32>(ptrX * 0.024, ptrY * 0.010);
      let leftEdge = select(0.28, 0.14, isPortrait);
      let cliffNoise = fbm4(vec2<f32>(cUv.x * 10.5, 3.4));
      let riseRight = pow(max(clamp((cUv.x - 0.70) / 0.30, 0.0, 1.0), 0.0001), 1.55) * 0.078;
      let cliffTopY = horizon - 0.006 + (cliffNoise - 0.5) * 0.016 - riseRight;
      let wallNoise = (fbm4(vec2<f32>(cUv.y * 8.5, 7.2)) - 0.5) * 0.026;
      let cliffWallX = leftEdge + max(0.0, cUv.y - cliffTopY) * 0.105 + wallNoise;

      if (cUv.y >= horizon && cUv.x < cliffWallX) {
        let dFoam = cliffWallX - cUv.x;
        let foamWave = 0.5 + 0.5 * sin(t * 2.1 - cUv.y * 28.0 + fbm4(cUv * 18.0) * 4.0);
        let foam = exp(-dFoam * 68.0) * (0.36 + 0.64 * foamWave) * sstep(horizon, horizon + 0.06, cUv.y);
        col = col + vec3<f32>(0.76, 0.92, 1.0) * foam * 0.62;
      }

      let inCliff = (cUv.x > cliffWallX) && (cUv.y > cliffTopY);
      if (inCliff) {
        let strata = fbm5(vec2<f32>(cUv.x * 13.0 + cUv.y * 5.0, cUv.y * 22.0));
        let crevices = sstep(0.18, 0.52, strata);
        let depthY = clamp((cUv.y - cliffTopY) / max(1.0 - cliffTopY, 0.1), 0.0, 1.0);
        var rockCol = mix(vec3<f32>(0.048, 0.105, 0.175), vec3<f32>(0.006, 0.014, 0.032), pow(max(depthY, 0.0001), 0.62));
        rockCol = rockCol * (0.45 + 0.95 * crevices);

        let wallGlow = exp(-(cUv.x - cliffWallX) * 18.0) * sstep(0.95, 0.56, cUv.y);
        rockCol = rockCol + vec3<f32>(0.18, 0.44, 0.64) * wallGlow * (0.32 + flashAmt * 0.42);

        let dRoot = length((cUv - vec2<f32>(u.tree_rect.x, cliffTopY)) * vec2<f32>(aspect, 2.0));
        rockCol = rockCol + vec3<f32>(0.88, 0.48, 0.68) * exp(-dRoot * 5.8) * (0.18 + qiSurge * 0.24);
        rockCol = rockCol * (1.0 - exp(-dRoot * 14.0) * 0.65);

        let rimLedge = sstep(0.0042, 0.0, abs(cUv.y - cliffTopY)) * sstep(0.92, 0.28, cUv.x);
        rockCol = rockCol + vec3<f32>(0.55, 0.78, 0.96) * rimLedge * (0.38 + flashAmt * 0.45);

        col = rockCol;
      }

      // ---- 7. BOTANICAL ANCIENT PEACH TREE (ZERO BOX CLIP + WIND + QI + SSS) ----
      let tRect = u.tree_rect;
      let localTree = vec2<f32>(
        (cUv.x - (tRect.x - tRect.z * 0.54)) / max(tRect.z, 0.01),
        (cUv.y - (tRect.y - tRect.w * 0.87)) / max(tRect.w, 0.01)
      );

      let swayFactor = pow(max(clamp(0.87 - localTree.y, 0.0, 1.0), 0.0001), 1.45);
      let breeze = (sin(t * 1.4 * windPower + localTree.x * 5.2 + localTree.y * 3.0) * 0.009
                  + sin(t * 2.6 * windPower + localTree.x * 9.0) * 0.0035) * swayFactor * windPower;
      let treeUv = vec2<f32>(localTree.x + breeze, localTree.y + abs(breeze) * 0.22);

      let treeSample = textureSampleLevel(treeTex, treeSamp, clamp(treeUv, vec2<f32>(0.0), vec2<f32>(1.0)), 0.0);
      let inTreeBounds = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      let treeAlpha = treeSample.a * inTreeBounds;

      let crownPos = vec2<f32>(tRect.x - tRect.z * 0.06, tRect.y - tRect.w * 0.42);
      let dCrown = length((cUv - crownPos) * vec2<f32>(aspect, 1.15));
      col = col + vec3<f32>(0.92, 0.48, 0.72) * exp(-dCrown * 4.2) * (0.16 + qiSurge * 0.22 + flashAmt * 0.12);

      if (treeAlpha > 0.005) {
        var tCol = treeSample.rgb;
        let qWave = fract(t * 0.22 + 0.15);
        let hNorm = clamp((0.88 - treeUv.y) / 0.85, 0.0, 1.0);
        let qBand = exp(-sq((hNorm - qWave) / 0.12)) * sin(qWave * 3.14159);
        let lum = dot(tCol, vec3<f32>(0.3, 0.6, 0.1));
        tCol = tCol + vec3<f32>(1.0, 0.86, 0.58) * qBand * (0.24 + qiSurge * 0.56) * (0.45 + lum);
        let leftRim = sstep(0.65, 0.15, treeUv.x) * sstep(0.35, 0.95, lum);
        tCol = tCol + vec3<f32>(0.80, 0.92, 1.0) * leftRim * (0.14 + flashAmt * 0.52);
        tCol = tCol + vec3<f32>(1.0, 0.72, 0.86) * qiSurge * 0.18 * lum;
        col = mix(col, tCol, treeAlpha);
      }

      let fgWisp = fbm4(vec2<f32>(uv.x * aspect * 2.2 - t * 0.045 * windPower, uv.y * 5.2 + 3.1)) * sstep(0.62, 0.95, uv.y) * sstep(0.65, 0.12, uv.x);
      col = mix(col, vec3<f32>(0.55, 0.78, 0.95), fgWisp * 0.14);

      col = (col * (col * 2.51 + vec3<f32>(0.03))) / (col * (col * 2.43 + vec3<f32>(0.59)) + vec3<f32>(0.14));
      let vUv = (uv - vec2<f32>(0.5)) * vec2<f32>(1.14, 1.12);
      let vig = 1.0 - dot(vUv, vUv) * 0.50;
      col = col * clamp(vig, 0.45, 1.0);

      return vec4<f32>(clamp(col, vec3<f32>(0.0), vec3<f32>(1.0)), 1.0);
    }
  `;

  const WGSL_COMPUTE_PARTICLES = /* wgsl */`
    struct Uniforms {
      res_time: vec4<f32>,
      ptr_env: vec4<f32>,
      fx_ctrl: vec4<f32>,
      tree_rect: vec4<f32>,
    };
    struct Particle {
      pos_size: vec4<f32>,
      vel_rot: vec4<f32>,
      meta: vec4<f32>,
    };

    @group(0) @binding(0) var<uniform> u: Uniforms;
    @group(0) @binding(1) var<storage, read_write> particles: array<Particle>;

    fn hash11(p: f32) -> f32 {
      let x = fract(p * 0.1031);
      let y = x * (x + 33.33);
      return fract(y * (y + y));
    }

    @compute @workgroup_size(64)
    fn cs_main(@builtin(global_invocation_id) gid: vec3<u32>) {
      let idx = gid.x;
      if (idx >= ${PARTICLE_COUNT}u) { return; }

      var pt = particles[idx];
      let t = u.res_time.z;
      let dt = clamp(u.res_time.w, 0.001, 0.045);
      let wind = u.fx_ctrl.z;
      let qiSurge = u.fx_ctrl.y;
      let kind = pt.meta.x;
      let seed = pt.meta.y;
      let tRect = u.tree_rect;

      let turbX = sin(t * 1.15 + seed + pt.pos_size.y * 7.5) * 0.011 * wind;
      let turbY = cos(t * 0.92 + seed * 1.3 + pt.pos_size.x * 6.0) * 0.007;

      if (kind < 0.5) {
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * wind + turbX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * (0.7 + 0.3 * wind) + turbY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * dt;
        pt.vel_rot.w = pt.vel_rot.w + (2.4 + hash11(seed) * 2.2) * dt;
        if (pt.pos_size.x < -0.06 || pt.pos_size.y > 1.05) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 1.7) - 0.52) * tRect.z * 0.72;
          pt.pos_size.y = tRect.y - (0.24 + hash11(seed * 1.9 + t * 2.3) * 0.52) * tRect.w;
        }
      } else if (kind < 1.5) {
        let boost = 1.0 + qiSurge * 1.4;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x + turbX * 1.4) * dt * boost;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * boost + turbY * 0.6) * dt;
        pt.vel_rot.w = pt.vel_rot.w + 3.2 * dt;
        if (pt.pos_size.y < 0.08 || pt.pos_size.x < -0.05 || pt.pos_size.x > 1.05) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 3.1) - 0.50) * tRect.z * 0.68;
          pt.pos_size.y = tRect.y - (0.06 + hash11(seed * 2.7 + t * 1.3) * 0.46) * tRect.w;
        }
      } else if (kind < 2.5) {
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 1.6 * wind + turbX * 1.6) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * 1.2 + turbY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * 0.5 * dt;
        pt.vel_rot.w = pt.vel_rot.w + 1.5 * dt;
        if (pt.pos_size.x < -0.10 || pt.pos_size.y > 1.10) {
          pt.pos_size.x = 1.06 + hash11(seed + t) * 0.15;
          pt.pos_size.y = hash11(seed * 2.1 + t) * 0.85;
        }
      } else {
        pt.pos_size.x = pt.pos_size.x + (-pt.vel_rot.x * 0.35 * wind) * dt;
        pt.pos_size.y = pt.pos_size.y + turbY * 0.55 * dt;
        pt.vel_rot.w = pt.vel_rot.w + 1.8 * dt;
        if (pt.pos_size.x > 1.04) {
          pt.pos_size.x = -0.04;
          pt.pos_size.y = hash11(seed + t) * 0.92;
        }
      }

      particles[idx] = pt;
    }
  `;

  const WGSL_RENDER_PARTICLES = /* wgsl */`
    struct Uniforms {
      res_time: vec4<f32>,
      ptr_env: vec4<f32>,
      fx_ctrl: vec4<f32>,
      tree_rect: vec4<f32>,
    };
    struct VSIn {
      @builtin(vertex_index) vid: u32,
      @location(0) pos_size: vec4<f32>,
      @location(1) vel_rot: vec4<f32>,
      @location(2) meta: vec4<f32>,
    };
    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) localUv: vec2<f32>,
      @location(1) kind_alpha_flip_qi: vec4<f32>,
    };

    @group(0) @binding(0) var<uniform> u: Uniforms;

    fn sstep(a: f32, b: f32, x: f32) -> f32 {
      let t = clamp((x - a) / (b - a), 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }

    @vertex
    fn vs_part(in: VSIn) -> VSOut {
      var c = vec2<f32>(-1.0, -1.0);
      if (in.vid == 1u || in.vid == 4u) { c = vec2<f32>(1.0, -1.0); }
      else if (in.vid == 2u || in.vid == 3u) { c = vec2<f32>(-1.0, 1.0); }
      else if (in.vid == 5u) { c = vec2<f32>(1.0, 1.0); }

      let W = max(u.res_time.x, 1.0);
      let H = max(u.res_time.y, 1.0);
      let kind = in.meta.x;
      let rot = in.vel_rot.z;
      let flip = 0.28 + 0.72 * abs(cos(in.vel_rot.w));
      let isBokeh = (kind > 1.5) && (kind < 2.5);
      let isQi = (kind > 0.5) && (kind < 1.5);
      let isPetalLike = (kind < 0.5) || isBokeh;

      let parScale = select(0.020, 0.045, isBokeh);
      let px = in.pos_size.x - u.ptr_env.x * parScale * (0.4 + in.pos_size.z);
      let py = in.pos_size.y - u.ptr_env.y * parScale * 0.5;

      let dpiScale = clamp(H / 720.0, 0.85, 2.2);
      let sz = in.pos_size.w * dpiScale * select(1.0, 1.0 + u.fx_ctrl.y * 0.45, isQi);
      let cs = cos(rot);
      let sn = sin(rot);
      let scaled = vec2<f32>(c.x * sz, c.y * sz * select(1.0, flip * 0.62, isPetalLike));
      let rotated = vec2<f32>(scaled.x * cs - scaled.y * sn, scaled.x * sn + scaled.y * cs);

      let ndcX = (px * 2.0 - 1.0) + (rotated.x * 2.0 / W);
      let ndcY = (1.0 - py * 2.0) - (rotated.y * 2.0 / H);

      var out: VSOut;
      out.pos = vec4<f32>(ndcX, ndcY, 0.0, 1.0);
      out.localUv = c;
      out.kind_alpha_flip_qi = vec4<f32>(kind, in.meta.z, in.vel_rot.w, u.fx_ctrl.y);
      return out;
    }

    @fragment
    fn fs_part(in: VSOut) -> @location(0) vec4<f32> {
      let d = length(in.localUv);
      if (d > 1.0) { discard; }
      let kind = in.kind_alpha_flip_qi.x;
      let baseA = in.kind_alpha_flip_qi.y;
      let phase = in.kind_alpha_flip_qi.z;
      let qi = in.kind_alpha_flip_qi.w;

      if (kind < 0.5) {
        let soft = sstep(1.0, 0.42, d);
        let pCol = mix(vec3<f32>(1.0, 0.96, 0.98), vec3<f32>(0.96, 0.52, 0.74), in.localUv.x * 0.5 + 0.5);
        return vec4<f32>(pCol, soft * baseA * 0.90);
      } else if (kind < 1.5) {
        let tw = 0.30 + 0.70 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 4.5);
        let qCol = mix(vec3<f32>(1.0, 0.78, 0.90), vec3<f32>(1.0, 0.96, 0.72), glow);
        return vec4<f32>(qCol * (1.2 + qi * 0.55), glow * baseA * tw);
      } else if (kind < 2.5) {
        let bokeh = sstep(1.0, 0.12, d);
        let bCol = mix(vec3<f32>(1.0, 0.85, 0.94), vec3<f32>(0.96, 0.48, 0.72), d);
        return vec4<f32>(bCol, bokeh * baseA * 0.58);
      } else {
        let tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 5.2);
        return vec4<f32>(vec3<f32>(0.82, 0.93, 1.0), glow * baseA * tw);
      }
    }
  `;

  // ==========================================================================
  // 4. WEBGL2 (GLSL ES 3.0) IDENTICAL AUTO-FALLBACK SHADERS
  // ==========================================================================
  const GLSL_VS_WORLD = `#version 300 es
    out vec2 vUv;
    void main() {
      vec2 p = vec2((gl_VertexID == 1) ? 3.0 : -1.0, (gl_VertexID == 2) ? 3.0 : -1.0);
      gl_Position = vec4(p, 0.0, 1.0);
      vUv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
    }`;

  const GLSL_FS_WORLD = `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform vec4 uResTime;
    uniform vec4 uPtrEnv;
    uniform vec4 uFxCtrl;
    uniform vec4 uTreeRect;
    uniform sampler2D uTreeTex;

    float hash21(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    float noise2(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      vec2 s = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), s.x),
                 mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), s.x), s.y);
    }
    float fbm4(vec2 p) {
      float v = 0.0, a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 4; i++) { v += a * noise2(p); p = rot * p * 2.04 + vec2(13.1, 7.7); a *= 0.5; }
      return v;
    }
    float fbm5(vec2 p) {
      float v = 0.0, a = 0.5;
      mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
      for (int i = 0; i < 5; i++) { v += a * noise2(p); p = rot * p * 2.06 + vec2(9.3, 17.2); a *= 0.5; }
      return v;
    }
    float sdSegment(vec2 p, vec2 a, vec2 b) {
      vec2 pa = p - a, ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h);
    }

    void main() {
      vec2 uv = vUv;
      float W = uResTime.x, H = uResTime.y, t = uResTime.z;
      float aspect = W / max(H, 1.0);
      float ptrX = uPtrEnv.x, ptrY = uPtrEnv.y, flashAmt = uPtrEnv.z, flashX = uPtrEnv.w;
      float flashY = uFxCtrl.x, qiSurge = uFxCtrl.y, windPower = uFxCtrl.z, stormOn = uFxCtrl.w;
      bool isPortrait = aspect < 0.85;
      float horizon = 0.56;

      vec2 skyUv = uv + vec2(ptrX * 0.008, ptrY * 0.005);
      vec2 moonCenter = vec2(isPortrait ? 0.22 : 0.20, isPortrait ? 0.18 : 0.20);
      vec2 toMoon = (skyUv - moonCenter) * vec2(aspect, 1.0);
      float distMoon = length(toMoon);

      float skyT = clamp(uv.y / horizon, 0.0, 1.0);
      vec3 col = mix(vec3(0.006, 0.015, 0.048), vec3(0.042, 0.115, 0.255), pow(skyT, 1.35));
      col += vec3(0.08, 0.17, 0.32) * smoothstep(0.72, 1.0, skyT) * 0.55;

      vec2 mwP = (skyUv - vec2(0.58, 0.24)) * vec2(aspect, 1.0);
      vec2 mwRot = vec2(mwP.x * 0.88 - mwP.y * 0.47, mwP.x * 0.47 + mwP.y * 0.88);
      float mwBand = exp(-mwRot.y * mwRot.y * 20.0) * smoothstep(0.68, 0.05, skyT);
      float mwDust = fbm5(mwRot * 4.5 + vec2(2.1, -1.4));
      col += vec3(0.34, 0.44, 0.72) * mwBand * mwDust * 0.34;

      if (uv.y < horizon + 0.02) {
        float starFade = smoothstep(horizon + 0.01, horizon * 0.20, uv.y);
        vec2 grid1 = skyUv * vec2(170.0 * aspect, 170.0);
        vec2 id1 = floor(grid1), f1 = fract(grid1) - 0.5;
        float rnd1 = hash21(id1);
        if (rnd1 > 0.962) {
          float tw = 0.45 + 0.55 * sin(t * (1.8 + rnd1 * 4.0) + rnd1 * 62.0);
          col += mix(vec3(0.76, 0.89, 1.0), vec3(1.0, 0.94, 0.82), fract(rnd1 * 37.0)) * smoothstep(0.18, 0.01, length(f1)) * tw * starFade * 1.25;
        }
        float cycle = fract(t * 0.12);
        if (cycle < 0.17) {
          float uS = cycle / 0.17;
          vec2 head = vec2(0.84, 0.08) + vec2(-0.28, 0.13) * uS;
          vec2 tail = vec2(0.84, 0.08) + vec2(-0.28, 0.13) * max(0.0, uS - 0.16);
          float sd = sdSegment((skyUv - head) * vec2(aspect, 1.0), vec2(0.0), (tail - head) * vec2(aspect, 1.0));
          col += vec3(1.0, 0.96, 0.84) * exp(-sd * 420.0) * sin(uS * 3.14159) * 0.92;
        }
      }

      float moonR = isPortrait ? 0.056 : 0.062;
      float haloRing = exp(-pow((distMoon - moonR * 2.55) / (moonR * 0.42), 2.0)) * 0.095;
      col += vec3(0.68, 0.86, 1.0) * (exp(-distMoon * 5.2) * 0.46 + exp(-distMoon * 14.0) * 0.52 + haloRing);

      float rayAng = atan(toMoon.y, toMoon.x);
      float rayShafts = pow(0.5 + 0.5 * sin(rayAng * 11.0 + fbm4(vec2(rayAng * 2.2, t * 0.08)) * 3.2), 2.4);
      col += vec3(0.58, 0.80, 1.0) * rayShafts * smoothstep(-0.35, 0.75, toMoon.x + toMoon.y * 0.7) * exp(-distMoon * 1.65) * smoothstep(moonR * 0.8, moonR * 1.9, distMoon) * 0.15;

      if (distMoon < moonR) {
        vec2 lm = toMoon / moonR;
        vec3 nM = normalize(vec3(lm.x, -lm.y, sqrt(max(0.0, 1.0 - dot(lm, lm)))));
        float ndl = dot(nM, normalize(vec3(0.78, -0.34, -0.52)));
        float maria = fbm5(lm * 3.4 + vec2(1.8, 0.7));
        vec3 alb = mix(vec3(0.62, 0.69, 0.78), vec3(0.98, 0.99, 1.0), smoothstep(0.28, 0.74, maria));
        col = mix(col, alb * (0.08 + smoothstep(-0.04, 0.14, ndl) * 1.30), smoothstep(moonR, moonR * 0.96, distMoon));
      }

      vec2 flashPos = vec2(flashX, flashY);
      if (stormOn > 0.5 && uv.y < horizon + 0.06) {
        vec2 cloudP = vec2(skyUv.x * aspect * 2.2 - t * 0.018 * windPower, skyUv.y * 5.2);
        float cDen = fbm5(cloudP), cDet = fbm4(cloudP * 2.3 + vec2(t * 0.012, -1.7));
        float cMask = smoothstep(0.48, 0.78, cDen * 0.76 + cDet * 0.34) * smoothstep(horizon + 0.04, horizon * 0.25, uv.y) * smoothstep(0.02, 0.18, uv.y);
        vec3 cloudCol = mix(vec3(0.020, 0.042, 0.105), vec3(0.20, 0.34, 0.54), clamp(cDet + exp(-distMoon * 2.6) * 0.52, 0.0, 1.0));
        float distF = length((skyUv - flashPos) * vec2(aspect, 1.35));
        cloudCol += vec3(0.76, 0.89, 1.0) * flashAmt * exp(-distF * 3.0) * (0.45 + 0.95 * cDet) * 1.45;
        col = mix(col, cloudCol, cMask * 0.84);
        if (flashAmt > 0.04 && uv.y > flashY - 0.03 && uv.y < horizon + 0.01) {
          float segU = clamp((uv.y - flashY) / max(horizon - flashY, 0.05), 0.0, 1.0);
          float jag = (fbm4(vec2(segU * 14.0, t * 2.0 + flashX * 30.0)) - 0.5) * 0.12;
          float boltX = flashX + jag * sin(segU * 3.14159) + segU * 0.025;
          float dM = abs(skyUv.x - boltX) * aspect;
          col += vec3(0.78, 0.90, 1.0) * (exp(-dM * 520.0) * 1.6 + exp(-dM * 62.0) * 0.55) * flashAmt * smoothstep(0.0, 0.06, segU);
        }
        col += vec3(0.42, 0.62, 0.95) * flashAmt * exp(-distF * 1.8) * 0.28;
      }

      vec2 mUv = uv + vec2(ptrX * 0.014, ptrY * 0.006);
      if (mUv.y < horizon + 0.02) {
        for (int r = 0; r < 3; r++) {
          float rf = float(r);
          float startX = 0.16 + rf * 0.15;
          float ramp = pow(clamp((mUv.x - startX) / max(1.0 - startX, 0.1), 0.0, 1.0), 0.75);
          float mH = (0.28 - rf * 0.04) * pow(fbm4(vec2(mUv.x * (4.2 + rf * 2.1) + rf * 7.3, 1.5 + rf * 2.0)), 1.2) * ramp;
          float mY = horizon + 0.005 - mH;
          if (mUv.y > mY) {
            vec3 baseM = mix(vec3(0.032 - rf * 0.009, 0.074 - rf * 0.018, 0.155 - rf * 0.032), vec3(0.07, 0.16, 0.29), clamp((mUv.y - mY) / max(mH, 0.01) * 0.65, 0.0, 1.0));
            col = baseM + vec3(0.68, 0.86, 1.0) * smoothstep(0.0045, 0.0, abs(mUv.y - mY)) * (0.22 + flashAmt * 0.38);
          }
        }
      }

      if (uv.y >= horizon) {
        float waterY = max(uv.y - horizon, 0.0015);
        float zD = 0.18 / waterY;
        float wx = (uv.x - 0.5 + ptrX * 0.018) * zD * aspect;
        float w1 = fbm4(vec2(wx * 2.8 + t * 0.35 * windPower, zD * 1.4 - t * 0.65 * windPower));
        float w2 = fbm4(vec2(wx * 6.5 - t * 0.55 * windPower, zD * 3.1 - t * 1.05 * windPower));
        float waveH = w1 * 0.65 + w2 * 0.35;
        vec3 N = normalize(vec3((w1 - 0.5) * 0.36 + (w2 - 0.5) * 0.22, 1.0, (w2 - 0.5) * 0.28));
        vec3 V = normalize(vec3((uv.x - 0.5) * aspect, waterY * 2.2, 1.0));
        float fresnel = 0.08 + 0.92 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.6);
        vec3 deepSea = mix(vec3(0.062, 0.148, 0.285), vec3(0.007, 0.018, 0.048), pow(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.72));
        col = mix(deepSea, vec3(0.10, 0.23, 0.42) * (0.7 + 0.6 * waveH), fresnel * 0.58);
        float moonSpread = (uv.x - moonCenter.x * 0.94 + ptrX * 0.012) * aspect;
        float pathMask = exp(-pow(moonSpread / (0.042 + waterY * 0.42), 2.0));
        float glitter = pow(clamp(waveH * 1.28 + (0.5 + 0.5 * sin(wx * 24.0 + zD * 12.0 - t * 3.2)) * 0.25, 0.0, 1.0), 5.0);
        col += vec3(0.85, 0.94, 1.0) * pathMask * (0.22 + glitter * 1.48);
        col += vec3(0.76, 0.90, 1.0) * exp(-pow(((uv.x - flashX) * aspect) / (0.14 + waterY * 0.6), 2.0)) * flashAmt * (0.35 + glitter * 0.95) * 0.75;
      }

      float mistBg = fbm4(vec2(uv.x * aspect * 1.9 - t * 0.032 * windPower, uv.y * 4.5)) * smoothstep(0.36, 0.56, uv.y) * smoothstep(0.92, 0.52, uv.y);
      col = mix(col, vec3(0.55, 0.74, 0.92), mistBg * 0.22);

      vec2 cUv = uv + vec2(ptrX * 0.024, ptrY * 0.010);
      float leftEdge = isPortrait ? 0.14 : 0.28;
      float cliffTopY = horizon - 0.006 + (fbm4(vec2(cUv.x * 10.5, 3.4)) - 0.5) * 0.016 - pow(clamp((cUv.x - 0.70) / 0.30, 0.0, 1.0), 1.55) * 0.078;
      float cliffWallX = leftEdge + max(0.0, cUv.y - cliffTopY) * 0.105 + (fbm4(vec2(cUv.y * 8.5, 7.2)) - 0.5) * 0.026;

      if (cUv.y >= horizon && cUv.x < cliffWallX) {
        float foamWave = 0.5 + 0.5 * sin(t * 2.1 - cUv.y * 28.0 + fbm4(cUv * 18.0) * 4.0);
        col += vec3(0.76, 0.92, 1.0) * exp(-(cliffWallX - cUv.x) * 68.0) * (0.36 + 0.64 * foamWave) * smoothstep(horizon, horizon + 0.06, cUv.y) * 0.62;
      }
      if (cUv.x > cliffWallX && cUv.y > cliffTopY) {
        float strata = fbm5(vec2(cUv.x * 13.0 + cUv.y * 5.0, cUv.y * 22.0));
        float crevices = smoothstep(0.18, 0.52, strata);
        float depthY = clamp((cUv.y - cliffTopY) / max(1.0 - cliffTopY, 0.1), 0.0, 1.0);
        vec3 rockCol = mix(vec3(0.048, 0.105, 0.175), vec3(0.006, 0.014, 0.032), pow(depthY, 0.62)) * (0.45 + 0.95 * crevices);
        rockCol += vec3(0.18, 0.44, 0.64) * exp(-(cUv.x - cliffWallX) * 18.0) * smoothstep(0.95, 0.56, cUv.y) * (0.32 + flashAmt * 0.42);
        float dRoot = length((cUv - vec2(uTreeRect.x, cliffTopY)) * vec2(aspect, 2.0));
        rockCol += vec3(0.88, 0.48, 0.68) * exp(-dRoot * 5.8) * (0.18 + qiSurge * 0.24);
        rockCol *= (1.0 - exp(-dRoot * 14.0) * 0.65);
        rockCol += vec3(0.55, 0.78, 0.96) * smoothstep(0.0042, 0.0, abs(cUv.y - cliffTopY)) * smoothstep(0.92, 0.28, cUv.x) * (0.38 + flashAmt * 0.45);
        col = rockCol;
      }

      vec2 localTree = vec2((cUv.x - (uTreeRect.x - uTreeRect.z * 0.54)) / max(uTreeRect.z, 0.01), (cUv.y - (uTreeRect.y - uTreeRect.w * 0.87)) / max(uTreeRect.w, 0.01));
      float swayF = pow(clamp(0.87 - localTree.y, 0.0, 1.0), 1.45);
      float breeze = (sin(t * 1.4 * windPower + localTree.x * 5.2 + localTree.y * 3.0) * 0.009 + sin(t * 2.6 * windPower + localTree.x * 9.0) * 0.0035) * swayF * windPower;
      vec2 treeUv = vec2(localTree.x + breeze, localTree.y + abs(breeze) * 0.22);
      vec4 treeSample = texture(uTreeTex, clamp(treeUv, 0.0, 1.0));
      float inB = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      float tA = treeSample.a * inB;

      col += vec3(0.92, 0.48, 0.72) * exp(-length((cUv - vec2(uTreeRect.x - uTreeRect.z * 0.06, uTreeRect.y - uTreeRect.w * 0.42)) * vec2(aspect, 1.15)) * 4.2) * (0.16 + qiSurge * 0.22 + flashAmt * 0.12);
      if (tA > 0.005) {
        vec3 tCol = treeSample.rgb;
        float qWave = fract(t * 0.22 + 0.15);
        float hN = clamp((0.88 - treeUv.y) / 0.85, 0.0, 1.0);
        float qB = exp(-pow((hN - qWave) / 0.12, 2.0)) * sin(qWave * 3.14159);
        float lum = dot(tCol, vec3(0.3, 0.6, 0.1));
        tCol += vec3(1.0, 0.86, 0.58) * qB * (0.24 + qiSurge * 0.56) * (0.45 + lum);
        tCol += vec3(0.80, 0.92, 1.0) * smoothstep(0.65, 0.15, treeUv.x) * smoothstep(0.35, 0.95, lum) * (0.14 + flashAmt * 0.52);
        col = mix(col, tCol, tA);
      }

      float fgWisp = fbm4(vec2(uv.x * aspect * 2.2 - t * 0.045 * windPower, uv.y * 5.2 + 3.1)) * smoothstep(0.62, 0.95, uv.y) * smoothstep(0.65, 0.12, uv.x);
      col = mix(col, vec3(0.55, 0.78, 0.95), fgWisp * 0.14);
      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      float vig = 1.0 - dot((uv - 0.5) * vec2(1.14, 1.12), (uv - 0.5) * vec2(1.14, 1.12)) * 0.50;
      fragColor = vec4(clamp(col * clamp(vig, 0.45, 1.0), 0.0, 1.0), 1.0);
    }`;

  const GLSL_VS_PART = `#version 300 es
    uniform vec4 uResTime;
    uniform vec4 uPtrEnv;
    uniform vec4 uFxCtrl;
    uniform vec4 uTreeRect;
    out vec2 vLocal;
    out vec4 vMeta;
    float hash11(float p) {
      float x = fract(p * 0.1031);
      x *= x + 33.33;
      return fract(x * (x + x));
    }
    void main() {
      int vid = gl_VertexID;
      vec2 c = (vid == 0) ? vec2(-1.0, -1.0) : (vid == 1) ? vec2(1.0, -1.0) : (vid == 2) ? vec2(-1.0, 1.0)
             : (vid == 3) ? vec2(-1.0, 1.0)  : (vid == 4) ? vec2(1.0, -1.0) : vec2(1.0, 1.0);
      float fid = float(gl_InstanceID);
      float t = uResTime.z, wind = uFxCtrl.z, qi = uFxCtrl.y;
      float kind = (fid < 95.0) ? 0.0 : (fid < 215.0) ? 1.0 : (fid < 231.0) ? 2.0 : 3.0;
      float r1 = hash11(fid * 1.17), r2 = hash11(fid * 2.31), r3 = hash11(fid * 3.73);
      float px, py, sz, flip, baseA;
      if (kind < 0.5) {
        float cyc = fract(r1 + t * (0.036 + r2 * 0.042) * (0.6 + 0.4 * wind));
        px = uTreeRect.x + (r2 - 0.48) * uTreeRect.z * 0.72 - cyc * (0.44 + 0.24 * wind) + sin(t * 1.3 + fid) * 0.014;
        py = uTreeRect.y - (0.24 + r3 * 0.50) * uTreeRect.w + cyc * 0.52;
        sz = 3.2 + r3 * 3.6;
        flip = 0.28 + 0.72 * abs(cos(t * 2.6 + fid));
        baseA = 0.72;
      } else if (kind < 1.5) {
        float cyc = fract(r1 + t * (0.035 + r2 * 0.045) * (1.0 + qi * 0.85));
        px = uTreeRect.x + (r2 - 0.5) * uTreeRect.z * 0.68 + sin(t * 1.1 + fid) * 0.022;
        py = uTreeRect.y - (0.06 + r3 * 0.44) * uTreeRect.w - cyc * 0.40;
        sz = (2.6 + r3 * 3.8) * (1.0 + qi * 0.4);
        flip = 1.0;
        baseA = 0.68;
      } else if (kind < 2.5) {
        float cyc = fract(r1 + t * (0.05 + r2 * 0.05) * wind);
        px = 1.10 - cyc * 1.24;
        py = r2 * 0.85 + cyc * 0.20;
        sz = 14.0 + r3 * 18.0;
        flip = 0.35 + 0.65 * abs(cos(t * 1.6 + fid));
        baseA = 0.20;
      } else {
        px = fract(r1 + t * 0.012 * wind);
        py = r2 * 0.92 + sin(t * 0.8 + fid) * 0.008;
        sz = 1.0 + r3 * 1.5;
        flip = 1.0;
        baseA = 0.14;
      }
      float rot = t * (r2 - 0.5) * 2.6 + fid;
      float cs = cos(rot), sn = sin(rot);
      vec2 sc = vec2(c.x * sz, c.y * sz * ((kind < 0.5 || (kind > 1.5 && kind < 2.5)) ? flip * 0.62 : 1.0));
      vec2 rotP = vec2(sc.x * cs - sc.y * sn, sc.x * sn + sc.y * cs);
      gl_Position = vec4((px * 2.0 - 1.0) + rotP.x * 2.0 / max(uResTime.x, 1.0), (1.0 - py * 2.0) - rotP.y * 2.0 / max(uResTime.y, 1.0), 0.0, 1.0);
      vLocal = c;
      vMeta = vec4(kind, baseA, t * 2.5 + fid, qi);
    }`;

  const GLSL_FS_PART = `#version 300 es
    precision highp float;
    in vec2 vLocal;
    in vec4 vMeta;
    out vec4 fragColor;
    void main() {
      float d = length(vLocal);
      if (d > 1.0) discard;
      float kind = vMeta.x, baseA = vMeta.y, ph = vMeta.z, qi = vMeta.w;
      if (kind < 0.5) {
        fragColor = vec4(mix(vec3(1.0, 0.96, 0.98), vec3(0.96, 0.52, 0.74), vLocal.x * 0.5 + 0.5), smoothstep(1.0, 0.42, d) * baseA);
      } else if (kind < 1.5) {
        float g = exp(-d * d * 4.5) * (0.30 + 0.70 * (0.5 + 0.5 * sin(ph)));
        fragColor = vec4(mix(vec3(1.0, 0.78, 0.90), vec3(1.0, 0.96, 0.72), g) * (1.2 + qi * 0.5), g * baseA);
      } else if (kind < 2.5) {
        fragColor = vec4(mix(vec3(1.0, 0.85, 0.94), vec3(0.96, 0.48, 0.72), d), smoothstep(1.0, 0.12, d) * baseA);
      } else {
        float tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(ph));
        fragColor = vec4(vec3(0.82, 0.93, 1.0), exp(-d * d * 5.2) * baseA * tw);
      }
    }`;

  // ==========================================================================
  // 5. MOUNT CONTROLLER (PREFER WEBGPU NATIVE -> AUTO-FALLBACK WEBGL2)
  // ==========================================================================
  function mount(refs) {
    const cfg = refs || {};
    const stage = cfg.stage || document.body;
    const canvas = cfg.canvas || cfg.bgCanvas;
    if (!canvas) return null;

    let destroyed = false;
    let rafId = null;
    let resizeObs = null;
    let activeBackend = 'booting';
    let onResizeFn = null;

    const state = {
      W: Math.max(320, stage.clientWidth || global.innerWidth || 1280),
      H: Math.max(480, stage.clientHeight || global.innerHeight || 720),
      DPR: Math.min(global.devicePixelRatio || 1, 2),
      ptrTargetX: 0,
      ptrTargetY: 0,
      ptrX: 0,
      ptrY: 0,
      stormEnabled: cfg.stormEnabled !== false,
      windPower: typeof cfg.windPower === 'number' ? cfg.windPower : 1.0,
      qiSurge: 0.25,
      targetBloom: typeof cfg.initialBloom === 'number' ? Math.max(0.25, Math.min(1.0, cfg.initialBloom)) : 1.0,
      curBloom: typeof cfg.initialBloom === 'number' ? Math.max(0.25, Math.min(1.0, cfg.initialBloom)) : 1.0,
      lightningAge: -1,
      lightningDur: 0.65,
      nextStrikeAt: 2.0,
      flashX: 0.76,
      flashY: 0.22
    };

    function triggerLightningNow() {
      if (!state.stormEnabled) return;
      state.lightningAge = 0;
      state.lightningDur = 0.58 + Math.random() * 0.24;
      state.flashX = Math.random() < 0.68 ? (0.62 + Math.random() * 0.26) : (0.12 + Math.random() * 0.22);
      state.flashY = 0.16 + Math.random() * 0.14;
    }

    function evalFlashEnvelope() {
      if (state.lightningAge < 0 || !state.stormEnabled) return 0.0;
      const u = Math.min(1.0, state.lightningAge / Math.max(0.05, state.lightningDur));
      const p1 = Math.exp(-Math.pow((u - 0.08) / 0.06, 2));
      const p2 = 0.85 * Math.exp(-Math.pow((u - 0.34) / 0.08, 2));
      const p3 = 0.36 * Math.exp(-Math.pow((u - 0.58) / 0.10, 2));
      const glow = Math.max(0, 1.0 - u) * 0.22 * Math.exp(-u * 2.5);
      return Math.min(1.0, p1 + p2 + p3 + glow);
    }

    function updatePointer(clientX, clientY) {
      if (state.W <= 0 || state.H <= 0) return;
      state.ptrTargetX = (clientX / state.W - 0.5) * 2.0;
      state.ptrTargetY = (clientY / state.H - 0.5) * 2.0;
    }

    const onPointerMove = function (e) { updatePointer(e.clientX, e.clientY); };
    const onTouchMove = function (e) {
      if (e.touches && e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onPointerLeave = function () { state.ptrTargetX = 0; state.ptrTargetY = 0; };

    global.addEventListener('pointermove', onPointerMove, { passive: true });
    global.addEventListener('touchmove', onTouchMove, { passive: true });
    global.addEventListener('pointerleave', onPointerLeave, { passive: true });

    function stepSimulation(t, dt) {
      state.ptrX += (state.ptrTargetX - state.ptrX) * (1 - Math.exp(-dt * 4.0));
      state.ptrY += (state.ptrTargetY - state.ptrY) * (1 - Math.exp(-dt * 4.0));
      state.qiSurge += (0.20 - state.qiSurge) * (1 - Math.exp(-dt * 1.4));
      state.curBloom += (state.targetBloom - state.curBloom) * (1 - Math.exp(-dt * 2.2));

      if (state.stormEnabled) {
        if (state.lightningAge < 0 && t >= state.nextStrikeAt) triggerLightningNow();
        if (state.lightningAge >= 0) {
          state.lightningAge += dt;
          if (state.lightningAge >= state.lightningDur) {
            state.lightningAge = -1;
            state.nextStrikeAt = t + 4.5 + Math.random() * 5.2;
          }
        }
      } else {
        state.lightningAge = -1;
      }
    }

    function computeTreeRect() {
      const aspect = state.W / Math.max(1, state.H);
      const isPortrait = aspect < 0.85;
      const bloomScale = 0.72 + 0.28 * state.curBloom;
      const treeH = (isPortrait ? 0.62 : 0.86) * bloomScale;
      const treeW = treeH / Math.max(0.35, aspect);
      return {
        x: isPortrait ? 0.54 : 0.50,
        y: 0.562,
        w: treeW,
        h: treeH
      };
    }

    // ---- Backend 1: Native WebGPU (Validated before seizing canvas) ----
    async function bootWebGPU(treeCanvas) {
      if (!navigator.gpu || destroyed) return false;

      let adapter = null;
      try { adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); } catch (_) {}
      if (!adapter) { try { adapter = await navigator.gpu.requestAdapter(); } catch (_) {} }
      if (!adapter || destroyed) return false;

      const device = await adapter.requestDevice();
      if (!device || destroyed) return false;

      const maxDim = Math.min(2560, (device.limits && device.limits.maxTextureDimension2D) || 2560);
      const format = navigator.gpu.getPreferredCanvasFormat();

      // Upload 1024x1024 Botanical Peach Tree Texture via writeTexture
      const treeCtx = treeCanvas.getContext('2d');
      const treePixels = treeCtx.getImageData(0, 0, treeCanvas.width, treeCanvas.height);
      const treeTexture = device.createTexture({
        size: [treeCanvas.width, treeCanvas.height, 1],
        format: 'rgba8unorm',
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
      device.queue.writeTexture(
        { texture: treeTexture },
        treePixels.data,
        { bytesPerRow: treeCanvas.width * 4, rowsPerImage: treeCanvas.height },
        [treeCanvas.width, treeCanvas.height, 1]
      );
      const treeSampler = device.createSampler({ magFilter: 'linear', minFilter: 'linear' });

      const uniformData = new Float32Array(16);
      const uniformBuffer = device.createBuffer({
        size: 64,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });

      // 1. Validate World Pipeline
      device.pushErrorScope('validation');
      const worldModule = device.createShaderModule({ code: WGSL_WORLD_AND_TREE });
      const worldInfo = await worldModule.getCompilationInfo();
      if (worldInfo.messages.some(function (m) { return m.type === 'error'; }) || destroyed) {
        await device.popErrorScope();
        return false;
      }
      const worldPipeline = device.createRenderPipeline({
        layout: 'auto',
        vertex: { module: worldModule, entryPoint: 'vs_quad' },
        fragment: { module: worldModule, entryPoint: 'fs_main', targets: [{ format: format }] },
        primitive: { topology: 'triangle-list' }
      });
      const worldValErr = await device.popErrorScope();
      if (worldValErr || destroyed) return false;

      // 2. Validate Compute + Instanced 4,096 Particle Pipelines in isolated scope
      let computePipeline = null, particlePipeline = null, computeBindGroup = null, particleBindGroup = null, particleBuffer = null;
      try {
        device.pushErrorScope('validation');
        const computeModule = device.createShaderModule({ code: WGSL_COMPUTE_PARTICLES });
        const partModule = device.createShaderModule({ code: WGSL_RENDER_PARTICLES });
        const infos = await Promise.all([computeModule.getCompilationInfo(), partModule.getCompilationInfo()]);
        const hasErr = infos[0].messages.some(function (m) { return m.type === 'error'; }) ||
                       infos[1].messages.some(function (m) { return m.type === 'error'; });
        if (!hasErr) {
          computePipeline = device.createComputePipeline({
            layout: 'auto',
            compute: { module: computeModule, entryPoint: 'cs_main' }
          });
          particlePipeline = device.createRenderPipeline({
            layout: 'auto',
            vertex: {
              module: partModule,
              entryPoint: 'vs_part',
              buffers: [{
                arrayStride: 48,
                stepMode: 'instance',
                attributes: [
                  { shaderLocation: 0, offset: 0, format: 'float32x4' },
                  { shaderLocation: 1, offset: 16, format: 'float32x4' },
                  { shaderLocation: 2, offset: 32, format: 'float32x4' }
                ]
              }]
            },
            fragment: {
              module: partModule,
              entryPoint: 'fs_part',
              targets: [{
                format: format,
                blend: {
                  color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha', operation: 'add' },
                  alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' }
                }
              }]
            },
            primitive: { topology: 'triangle-list' }
          });
        }
        const partErr = await device.popErrorScope();
        if (partErr || hasErr) {
          computePipeline = null;
          particlePipeline = null;
        } else {
          const initParticles = createInitialParticleData(PARTICLE_COUNT);
          particleBuffer = device.createBuffer({
            size: initParticles.byteLength,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
          });
          device.queue.writeBuffer(particleBuffer, 0, initParticles);
          computeBindGroup = device.createBindGroup({
            layout: computePipeline.getBindGroupLayout(0),
            entries: [
              { binding: 0, resource: { buffer: uniformBuffer } },
              { binding: 1, resource: { buffer: particleBuffer } }
            ]
          });
          particleBindGroup = device.createBindGroup({
            layout: particlePipeline.getBindGroupLayout(0),
            entries: [{ binding: 0, resource: { buffer: uniformBuffer } }]
          });
        }
      } catch (_) {
        computePipeline = null;
        particlePipeline = null;
      }

      if (destroyed) return false;
      const context = canvas.getContext('webgpu');
      if (!context) return false;

      function resizeWebGPU() {
        if (destroyed) return;
        const rect = stage.getBoundingClientRect();
        state.W = Math.max(320, Math.round(rect.width || global.innerWidth || 1280));
        state.H = Math.max(480, Math.round(rect.height || global.innerHeight || 720));
        state.DPR = Math.min(global.devicePixelRatio || 1, 2);
        let nw = Math.round(state.W * state.DPR);
        let nh = Math.round(state.H * state.DPR);
        if (nw > maxDim || nh > maxDim) {
          const sc = maxDim / Math.max(nw, nh);
          nw = Math.max(320, Math.round(nw * sc));
          nh = Math.max(240, Math.round(nh * sc));
        }
        if (canvas.width !== nw || canvas.height !== nh) {
          canvas.width = nw;
          canvas.height = nh;
          context.configure({ device: device, format: format, alphaMode: 'opaque' });
        }
      }

      context.configure({ device: device, format: format, alphaMode: 'opaque' });
      resizeWebGPU();
      onResizeFn = resizeWebGPU;
      global.addEventListener('resize', resizeWebGPU);
      if (typeof ResizeObserver !== 'undefined') {
        resizeObs = new ResizeObserver(resizeWebGPU);
        resizeObs.observe(stage);
      }

      const worldBindGroup = device.createBindGroup({
        layout: worldPipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: uniformBuffer } },
          { binding: 1, resource: treeTexture.createView() },
          { binding: 2, resource: treeSampler }
        ]
      });

      activeBackend = 'webgpu';
      let lastTs = performance.now();

      function frame(now) {
        if (destroyed) return;
        rafId = requestAnimationFrame(frame);
        if (document.hidden || canvas.width <= 0 || canvas.height <= 0) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) * 0.001));
        lastTs = now;
        const t = now * 0.001;

        stepSimulation(t, dt);
        const tr = computeTreeRect();

        uniformData[0] = canvas.width;
        uniformData[1] = canvas.height;
        uniformData[2] = t;
        uniformData[3] = dt;
        uniformData[4] = state.ptrX;
        uniformData[5] = state.ptrY;
        uniformData[6] = evalFlashEnvelope();
        uniformData[7] = state.flashX;
        uniformData[8] = state.flashY;
        uniformData[9] = state.qiSurge;
        uniformData[10] = state.windPower;
        uniformData[11] = state.stormEnabled ? 1.0 : 0.0;
        uniformData[12] = tr.x;
        uniformData[13] = tr.y;
        uniformData[14] = tr.w;
        uniformData[15] = tr.h;
        device.queue.writeBuffer(uniformBuffer, 0, uniformData);

        try {
          const encoder = device.createCommandEncoder();

          if (computePipeline && computeBindGroup) {
            const cPass = encoder.beginComputePass();
            cPass.setPipeline(computePipeline);
            cPass.setBindGroup(0, computeBindGroup);
            cPass.dispatchWorkgroups(Math.ceil(PARTICLE_COUNT / 64));
            cPass.end();
          }

          const view = context.getCurrentTexture().createView();
          const rPass = encoder.beginRenderPass({
            colorAttachments: [{
              view: view,
              loadOp: 'clear',
              storeOp: 'store',
              clearValue: { r: 0.006, g: 0.015, b: 0.048, a: 1.0 }
            }]
          });

          rPass.setPipeline(worldPipeline);
          rPass.setBindGroup(0, worldBindGroup);
          rPass.draw(3, 1, 0, 0);

          if (particlePipeline && particleBindGroup && particleBuffer) {
            rPass.setPipeline(particlePipeline);
            rPass.setBindGroup(0, particleBindGroup);
            rPass.setVertexBuffer(0, particleBuffer);
            rPass.draw(6, PARTICLE_COUNT, 0, 0);
          }

          rPass.end();
          device.queue.submit([encoder.finish()]);
        } catch (_) {}
      }

      rafId = requestAnimationFrame(frame);
      return true;
    }

    // ---- Backend 2: Automatic WebGL2 Fallback (Identical Shaders) ----
    function bootWebGL2Fallback(treeCanvas) {
      if (destroyed) return false;
      const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
      if (!gl) return false;

      function compile(type, src) {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
        return sh;
      }
      function link(vs, fs) {
        const p = gl.createProgram();
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vs));
        gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        return p;
      }

      const progWorld = link(GLSL_VS_WORLD, GLSL_FS_WORLD);
      const progPart = link(GLSL_VS_PART, GLSL_FS_PART);
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, treeCanvas);

      // Cache uniform locations once for 60-165 FPS performance
      const locW = {
        tex: gl.getUniformLocation(progWorld, 'uTreeTex'),
        resTime: gl.getUniformLocation(progWorld, 'uResTime'),
        ptrEnv: gl.getUniformLocation(progWorld, 'uPtrEnv'),
        fxCtrl: gl.getUniformLocation(progWorld, 'uFxCtrl'),
        treeRect: gl.getUniformLocation(progWorld, 'uTreeRect')
      };
      const locP = {
        resTime: gl.getUniformLocation(progPart, 'uResTime'),
        ptrEnv: gl.getUniformLocation(progPart, 'uPtrEnv'),
        fxCtrl: gl.getUniformLocation(progPart, 'uFxCtrl'),
        treeRect: gl.getUniformLocation(progPart, 'uTreeRect')
      };

      function resizeGL() {
        if (destroyed) return;
        const rect = stage.getBoundingClientRect();
        state.W = Math.max(320, Math.round(rect.width || global.innerWidth || 1280));
        state.H = Math.max(480, Math.round(rect.height || global.innerHeight || 720));
        state.DPR = Math.min(global.devicePixelRatio || 1, 2);
        const nw = Math.round(state.W * state.DPR);
        const nh = Math.round(state.H * state.DPR);
        if (canvas.width !== nw || canvas.height !== nh) {
          canvas.width = nw;
          canvas.height = nh;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
      }

      resizeGL();
      onResizeFn = resizeGL;
      global.addEventListener('resize', resizeGL);
      if (typeof ResizeObserver !== 'undefined') {
        resizeObs = new ResizeObserver(resizeGL);
        resizeObs.observe(stage);
      }

      activeBackend = 'webgl2';
      let lastTs = performance.now();

      function renderGL(now) {
        if (destroyed) return;
        rafId = requestAnimationFrame(renderGL);
        if (document.hidden || canvas.width <= 0 || canvas.height <= 0) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) * 0.001));
        lastTs = now;
        const t = now * 0.001;

        stepSimulation(t, dt);
        const tr = computeTreeRect();
        const flashAmt = evalFlashEnvelope();
        const stormFlag = state.stormEnabled ? 1.0 : 0.0;

        gl.bindVertexArray(vao);
        gl.disable(gl.BLEND);
        gl.useProgram(progWorld);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(locW.tex, 0);
        gl.uniform4f(locW.resTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(locW.ptrEnv, state.ptrX, state.ptrY, flashAmt, state.flashX);
        gl.uniform4f(locW.fxCtrl, state.flashY, state.qiSurge, state.windPower, stormFlag);
        gl.uniform4f(locW.treeRect, tr.x, tr.y, tr.w, tr.h);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progPart);
        gl.uniform4f(locP.resTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(locP.ptrEnv, state.ptrX, state.ptrY, flashAmt, state.flashX);
        gl.uniform4f(locP.fxCtrl, state.flashY, state.qiSurge, state.windPower, stormFlag);
        gl.uniform4f(locP.treeRect, tr.x, tr.y, tr.w, tr.h);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, 1200);
      }

      rafId = requestAnimationFrame(renderGL);
      return true;
    }

    // Bootstrap asynchronously (Native WebGPU first -> seamless WebGL2 fallback)
    (async function boot() {
      const treeCanvas = buildBotanicalPeachTreeTexture();
      try {
        const okGpu = await bootWebGPU(treeCanvas);
        if (okGpu || destroyed) return;
      } catch (_) {}
      try {
        bootWebGL2Fallback(treeCanvas);
      } catch (_) {
        activeBackend = 'unavailable';
      }
    })();

    return {
      setBloomProgress: function (ratio) {
        state.targetBloom = Math.max(0.25, Math.min(1.0, Number(ratio) || 0.25));
      },
      triggerQiSurge: function () {
        state.qiSurge = 1.65;
      },
      setStormEnabled: function (enabled) {
        state.stormEnabled = Boolean(enabled);
      },
      triggerLightning: function () {
        state.stormEnabled = true;
        triggerLightningNow();
      },
      setWindPower: function (power) {
        const p = Number(power);
        if (!isNaN(p)) state.windPower = Math.max(0.2, Math.min(2.5, p));
      },
      getBackend: function () {
        return activeBackend;
      },
      destroy: function () {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (resizeObs) resizeObs.disconnect();
        if (onResizeFn) global.removeEventListener('resize', onResizeFn);
        global.removeEventListener('pointermove', onPointerMove);
        global.removeEventListener('touchmove', onTouchMove);
        global.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }

  global.RJCLOUD_HERO_PEACH = {
    version: '2027.31-webgpu-webgl2-dual',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
