/* ============================================================================
 * organ cloud 2.0 — New Beginning Dawn Peach Sanctuary Dual-Backend GPU Engine
 * File: hero-peach-engine.js (Zero-Build Standalone GitHub Production Module)
 * Version: 2027.38-new-beginning-dawn-3d-petals-webgpu
 * Public Exports: window.RJCLOUD_HERO_PEACH
 *
 * Dual-Backend Architecture (Zero Blank Screen Guarantee):
 * 1. PRIMARY:  Native WebGPU (WGSL Compute Shader 4,096 GPU Particles +
 *              3-Mood C2 Quintic Ultra-Smooth Dawn Cycle:
 *              Rose Dawn -> Golden Sunrise -> Fresh Spring -> Rose Dawn,
 *              Volumetric Crepuscular Sunbeams, Broad Morning-Dew Basalt
 *              Promontory, Monumental 9-Bough Spring Peach Tree, 8 Curving
 *              Cliff-Hugging Roots, Analytical Liquid-Silk Spirit Qi,
 *              Progressive Blossom Bloom & 3D Fly-Out-of-Screen Petals)
 * 2. FALLBACK: WebGL2 (GLSL ES 3.0 Identical Dawn Visuals if WebGPU unavailable)
 * ============================================================================ */

(function (global) {
  'use strict';

  const PARTICLE_COUNT = 4096;
  let cachedDawnTreeLayers = null;

  const MOOD_ORDER = ['first_light', 'golden_sunrise', 'spring_morning'];
  const MOOD_PRESETS = {
    first_light: {
      weights: [1.0, 0.0, 0.0],
      sunPos: [0.22, 0.44],
      rays: 0.85,
      mist: 0.85
    },
    golden_sunrise: {
      weights: [0.0, 1.0, 0.0],
      sunPos: [0.24, 0.36],
      rays: 1.15,
      mist: 0.72
    },
    spring_morning: {
      weights: [0.0, 0.0, 1.0],
      sunPos: [0.20, 0.26],
      rays: 0.70,
      mist: 0.55
    }
  };

  // ==========================================================================
  // 1. PROCEDURAL 1024x1024 SPRING DAWN 9-BOUGH PEACH TREE + 8 CURVING ROOTS
  //    + ANALYTICAL LIQUID-SILK SPIRIT QI & PROGRESSIVE BLOOM TEXTURE ATLASES
  // ==========================================================================
  function buildDawnTreeLayers() {
    if (cachedDawnTreeLayers) return cachedDawnTreeLayers;

    const S = 1024;
    const woodCanvas = document.createElement('canvas');
    woodCanvas.width = S;
    woodCanvas.height = S;
    const wc = woodCanvas.getContext('2d', { willReadFrequently: true });

    const blossomCanvas = document.createElement('canvas');
    blossomCanvas.width = S;
    blossomCanvas.height = S;
    const bc = blossomCanvas.getContext('2d', { willReadFrequently: true });

    const qiBloomCanvas = document.createElement('canvas');
    qiBloomCanvas.width = S;
    qiBloomCanvas.height = S;
    const qc = qiBloomCanvas.getContext('2d', { willReadFrequently: true });

    if (!wc || !bc || !qc) {
      cachedDawnTreeLayers = { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
      return cachedDawnTreeLayers;
    }

    let seed = 202791;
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

    // Anchor trunk collar comfortably inside texture with wide margins on all sides (zero clipping)
    const rx = S * 0.50;
    const ry = S * 0.77;
    const sc = S * 0.43;
    const toP = function (pt) {
      return [rx + pt[0] * sc, ry + pt[1] * sc];
    };

    // Continuous float buffers for analytical liquid-silk Qi veins & progressive bloom order
    const qiMaskData = new Float32Array(S * S);   // Green: Qi vein cross-section intensity [0..1]
    const qiDistData = new Float32Array(S * S);   // Blue:  Qi travel distance from roots to twig tips [0..1]
    const bloomOrdData = new Float32Array(S * S); // Red:   Blossom bloom order [0..1]
    bloomOrdData.fill(1.0);

    function stampQiPath(ptsScreen, wStart, wEnd, distStart, distEnd, steps) {
      const segs = Math.max(48, steps || 64);
      let prev = evalCubic(ptsScreen[0], ptsScreen[1], ptsScreen[2], ptsScreen[3], 0);
      for (let i = 1; i <= segs; i++) {
        const u0 = (i - 1) / segs;
        const u1 = i / segs;
        const cur = evalCubic(ptsScreen[0], ptsScreen[1], ptsScreen[2], ptsScreen[3], u1);
        const dxS = cur[0] - prev[0];
        const dyS = cur[1] - prev[1];
        const segLenSq = Math.max(0.0001, dxS * dxS + dyS * dyS);
        const r0 = Math.max(2.6, (wStart * (1 - u0) + wEnd * u0) * 0.56);
        const r1 = Math.max(2.6, (wStart * (1 - u1) + wEnd * u1) * 0.56);
        const rMax = Math.max(r0, r1) + 2.0;

        const minX = Math.max(0, Math.floor(Math.min(prev[0], cur[0]) - rMax));
        const maxX = Math.min(S - 1, Math.ceil(Math.max(prev[0], cur[0]) + rMax));
        const minY = Math.max(0, Math.floor(Math.min(prev[1], cur[1]) - rMax));
        const maxY = Math.min(S - 1, Math.ceil(Math.max(prev[1], cur[1]) + rMax));

        for (let y = minY; y <= maxY; y++) {
          const py = y - prev[1];
          for (let x = minX; x <= maxX; x++) {
            const px = x - prev[0];
            const h = Math.max(0.0, Math.min(1.0, (px * dxS + py * dyS) / segLenSq));
            const cx = px - dxS * h;
            const cy = py - dyS * h;
            const localRad = r0 + (r1 - r0) * h;
            const dd = Math.sqrt(cx * cx + cy * cy) / localRad;
            if (dd < 1.0) {
              const tInv = 1.0 - dd;
              const strength = tInv * tInv * (3.0 - 2.0 * tInv);
              const idx = y * S + x;
              if (strength > qiMaskData[idx]) {
                qiMaskData[idx] = strength;
                const uExact = u0 + (u1 - u0) * h;
                qiDistData[idx] = distStart + (distEnd - distStart) * uExact;
              }
            }
          }
        }
        prev = cur;
      }
    }

    function stampBloomOrderDisc(cx, cy, rad, orderVal) {
      const rPad = rad * 1.15;
      const minX = Math.max(0, Math.floor(cx - rPad));
      const maxX = Math.min(S - 1, Math.ceil(cx + rPad));
      const minY = Math.max(0, Math.floor(cy - rPad));
      const maxY = Math.min(S - 1, Math.ceil(cy + rPad));
      const clampedOrd = Math.max(0.02, Math.min(0.96, orderVal));
      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          if (dx * dx + dy * dy <= rPad * rPad) {
            const idx = y * S + x;
            if (clampedOrd < bloomOrdData[idx]) bloomOrdData[idx] = clampedOrd;
          }
        }
      }
    }

    function drawBarkLimb(pts, w0, w1, bSeed, detailed, isRoot) {
      const steps = detailed ? 24 : 14;
      const ls = [];
      const rs = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const p = evalCubic(pts[0], pts[1], pts[2], pts[3], u);
        const pN = evalCubic(pts[0], pts[1], pts[2], pts[3], Math.min(1, u + 0.015));
        const pP = evalCubic(pts[0], pts[1], pts[2], pts[3], Math.max(0, u - 0.015));
        const dx = pN[0] - pP[0];
        const dy = pN[1] - pP[1];
        const len = Math.hypot(dx, dy) || 1;
        const knot = detailed ? 1 + Math.sin(u * 15 + bSeed) * 0.075 : 1;
        const hw = (w0 * Math.pow(1 - u, 0.80) + w1 * u) * 0.5 * knot;
        ls.push([p[0] + (-dy / len) * hw, p[1] + (dx / len) * hw]);
        rs.push([p[0] - (-dy / len) * hw, p[1] - (dx / len) * hw]);
      }

      wc.save();
      wc.beginPath();
      wc.moveTo(ls[0][0], ls[0][1]);
      for (let i = 1; i <= steps; i++) wc.lineTo(ls[i][0], ls[i][1]);
      for (let i = steps; i >= 0; i--) wc.lineTo(rs[i][0], rs[i][1]);
      wc.closePath();

      const g = wc.createLinearGradient(pts[0][0] - w0, pts[0][1], pts[3][0] + w0, pts[3][1]);
      if (isRoot) {
        g.addColorStop(0, '#3e2934');
        g.addColorStop(0.5, '#251924');
        g.addColorStop(1, '#140e18');
      } else {
        g.addColorStop(0, '#5a3a44');
        g.addColorStop(0.38, '#32202d');
        g.addColorStop(0.75, '#1d131e');
        g.addColorStop(1, '#3b2434');
      }
      wc.fillStyle = g;
      wc.fill();

      if (detailed && w0 > 4.5) {
        wc.clip();
        wc.lineCap = 'round';
        for (let f = 0; f < 5; f++) {
          const tOff = f / 4;
          wc.strokeStyle = f === 0
            ? 'rgba(255, 224, 196, 0.28)'
            : f === 4
              ? 'rgba(251, 196, 214, 0.18)'
              : 'rgba(12, 6, 14, 0.34)';
          wc.lineWidth = Math.max(1.0, w0 * (f === 0 ? 0.12 : 0.08));
          wc.beginPath();
          for (let i = 0; i <= steps; i++) {
            const bx = ls[i][0] + (rs[i][0] - ls[i][0]) * tOff;
            const by = ls[i][1] + (rs[i][1] - ls[i][1]) * tOff;
            if (i === 0) wc.moveTo(bx, by);
            else wc.lineTo(bx + (rng() - 0.5) * 1.4, by);
          }
          wc.stroke();
        }
      }
      wc.restore();
    }

    function drawWoodBud(bx, by, rot, rad) {
      wc.save();
      wc.translate(bx, by);
      wc.rotate(rot);
      const bg = wc.createRadialGradient(rad * 0.25, 0, 0.5, 0, 0, rad);
      bg.addColorStop(0, '#fff1f5');
      bg.addColorStop(0.6, '#f472b6');
      bg.addColorStop(1, '#831843');
      wc.fillStyle = bg;
      wc.beginPath();
      wc.ellipse(0, 0, rad, rad * 0.62, 0, 0, Math.PI * 2);
      wc.fill();
      wc.restore();
    }

    function drawBlossomCluster(cx, cy, rad, mode, bloomOrder) {
      stampBloomOrderDisc(cx, cy, rad, bloomOrder);

      if (mode === 'shadow') {
        for (let i = 0; i < 6; i++) {
          const px = cx + (rng() - 0.5) * rad * 1.1;
          const py = cy + (rng() - 0.5) * rad * 0.82;
          const r2 = rad * (0.45 + rng() * 0.45);
          const g = bc.createRadialGradient(px, py, 2, px, py, r2);
          g.addColorStop(0, 'rgba(92, 32, 66, 0.82)');
          g.addColorStop(0.58, 'rgba(56, 20, 48, 0.42)');
          g.addColorStop(1, 'rgba(24, 12, 30, 0)');
          bc.fillStyle = g;
          bc.beginPath(); bc.arc(px, py, r2, 0, Math.PI * 2); bc.fill();
        }
        return;
      }

      const halo = bc.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.18);
      halo.addColorStop(0, mode === 'mid' ? 'rgba(244, 114, 182, 0.24)' : 'rgba(255, 246, 242, 0.44)');
      halo.addColorStop(0.55, mode === 'mid' ? 'rgba(219, 39, 119, 0.08)' : 'rgba(253, 212, 224, 0.16)');
      halo.addColorStop(1, 'rgba(244, 114, 182, 0)');
      bc.fillStyle = halo;
      bc.beginPath(); bc.arc(cx, cy, rad * 1.18, 0, Math.PI * 2); bc.fill();

      const flowers = mode === 'hero' ? 4 : 6;
      for (let f = 0; f < flowers; f++) {
        const fx = cx + (rng() - 0.5) * rad * 1.08;
        const fy = cy + (rng() - 0.5) * rad * 0.86;
        const fs = (rad / 40) * (0.72 + rng() * 0.44);
        const rot = rng() * Math.PI * 2;

        // Fresh emerald-jade spring leaves symbolizing rebirth & new growth
        if (mode === 'mid' && rng() > 0.56) {
          bc.save(); bc.translate(fx, fy); bc.rotate(rot + 1.2);
          const lg = bc.createLinearGradient(0, 0, 18 * fs, 0);
          lg.addColorStop(0, '#166534');
          lg.addColorStop(0.58, '#22c55e');
          lg.addColorStop(1, '#a7f3d0');
          bc.fillStyle = lg;
          bc.beginPath();
          bc.moveTo(2 * fs, 0);
          bc.quadraticCurveTo(9.5 * fs, -4.0 * fs, 18 * fs, 0);
          bc.quadraticCurveTo(9.5 * fs, 4.0 * fs, 2 * fs, 0);
          bc.fill();
          bc.restore();
        }

        for (let p = 0; p < 5; p++) {
          const ang = rot + (p * Math.PI * 2) / 5;
          bc.save(); bc.translate(fx, fy); bc.rotate(ang);
          const pg = bc.createRadialGradient(3 * fs, 0, 0.5 * fs, 9 * fs, 0, 13.5 * fs);
          if (mode === 'sss') {
            pg.addColorStop(0, '#fffbeb');
            pg.addColorStop(0.32, '#ffe4e6');
            pg.addColorStop(0.74, '#fbcfe8');
            pg.addColorStop(1, 'rgba(251, 146, 188, 0.88)');
          } else if (mode === 'light' || mode === 'hero') {
            pg.addColorStop(0, '#db2777');
            pg.addColorStop(0.22, '#fbcfe8');
            pg.addColorStop(0.68, '#ffffff');
            pg.addColorStop(1, '#fce7f3');
          } else {
            pg.addColorStop(0, '#9d174d');
            pg.addColorStop(0.28, '#ec4899');
            pg.addColorStop(0.72, '#fbcfe8');
            pg.addColorStop(1, '#fff1f5');
          }
          bc.fillStyle = pg;
          bc.beginPath();
          bc.moveTo(0, 0);
          bc.bezierCurveTo(3.8 * fs, -5.8 * fs, 13.0 * fs, -6.4 * fs, 14.8 * fs, -1.3 * fs);
          bc.quadraticCurveTo(13.4 * fs, 0, 14.8 * fs, 1.3 * fs);
          bc.bezierCurveTo(13.0 * fs, 6.4 * fs, 3.8 * fs, 5.8 * fs, 0, 0);
          bc.fill();
          bc.restore();
        }

        bc.fillStyle = '#be185d';
        bc.beginPath(); bc.arc(fx, fy, 2.3 * fs, 0, Math.PI * 2); bc.fill();
        for (let s = 0; s < 7; s++) {
          const sa = rot + (s * Math.PI * 2) / 7;
          const sl = (4.5 + (s % 2) * 1.3) * fs;
          const sx = fx + Math.cos(sa) * sl;
          const sy = fy + Math.sin(sa) * sl;
          bc.strokeStyle = 'rgba(255, 250, 245, 0.78)';
          bc.lineWidth = 0.65 * fs;
          bc.beginPath(); bc.moveTo(fx, fy); bc.lineTo(sx, sy); bc.stroke();
          bc.fillStyle = '#fde047';
          bc.beginPath(); bc.arc(sx, sy, 0.95 * fs, 0, Math.PI * 2); bc.fill();
        }
      }
    }

    const trunk = [[0.02, 0.04], [-0.01, -0.15], [-0.07, -0.37], [-0.08, -0.59]];
    const curvingRoots = [
      { w0: 0.072, w1: 0.010, pts: [[ 0.00, 0.00], [-0.11, 0.04], [-0.22, 0.14], [-0.34, 0.29]] },
      { w0: 0.056, w1: 0.009, pts: [[-0.02, 0.02], [-0.16, 0.09], [-0.28, 0.13], [-0.38, 0.23]] },
      { w0: 0.050, w1: 0.008, pts: [[ 0.01, 0.03], [-0.07, 0.12], [-0.14, 0.23], [-0.22, 0.36]] },
      { w0: 0.062, w1: 0.009, pts: [[ 0.02, 0.03], [-0.03, 0.15], [ 0.03, 0.26], [-0.04, 0.39]] },
      { w0: 0.056, w1: 0.009, pts: [[ 0.04, 0.03], [ 0.10, 0.14], [ 0.07, 0.25], [ 0.16, 0.38]] },
      { w0: 0.070, w1: 0.010, pts: [[ 0.05, 0.01], [ 0.16, 0.05], [ 0.26, 0.15], [ 0.38, 0.30]] },
      { w0: 0.054, w1: 0.009, pts: [[ 0.06, 0.02], [ 0.19, 0.09], [ 0.31, 0.14], [ 0.42, 0.24]] },
      { w0: 0.046, w1: 0.008, pts: [[ 0.04, 0.03], [ 0.13, 0.11], [ 0.21, 0.22], [ 0.29, 0.35]] }
    ];

    const rootTendrils = curvingRoots.map(function (rt, idx) {
      const mid = evalCubic(rt.pts[0], rt.pts[1], rt.pts[2], rt.pts[3], 0.56);
      const dirX = rt.pts[3][0] >= 0 ? 1 : -1;
      const offA = (idx % 2 === 0 ? 0.06 : -0.05) * dirX;
      return {
        w0: rt.w0 * 0.38,
        w1: 0.004,
        pts: [
          mid,
          [mid[0] + dirX * 0.04, mid[1] + 0.05],
          [mid[0] + dirX * 0.07 + offA, mid[1] + 0.10],
          [mid[0] + dirX * 0.11 + offA, mid[1] + 0.14]
        ]
      };
    });

    const boughs = [
      { w0: 0.068, w1: 0.012, pts: [[-0.04, -0.32], [-0.34, -0.40], [-0.66, -0.39], [-0.94, -0.28]] },
      { w0: 0.062, w1: 0.011, pts: [[-0.06, -0.40], [-0.36, -0.58], [-0.65, -0.66], [-0.90, -0.56]] },
      { w0: 0.056, w1: 0.010, pts: [[-0.07, -0.48], [-0.30, -0.74], [-0.54, -0.92], [-0.74, -0.88]] },
      { w0: 0.052, w1: 0.010, pts: [[-0.08, -0.54], [-0.20, -0.84], [-0.32, -1.06], [-0.42, -1.16]] },
      { w0: 0.050, w1: 0.010, pts: [[-0.08, -0.57], [-0.04, -0.88], [ 0.00, -1.12], [ 0.02, -1.24]] },
      { w0: 0.052, w1: 0.010, pts: [[-0.07, -0.54], [ 0.12, -0.84], [ 0.28, -1.06], [ 0.42, -1.14]] },
      { w0: 0.056, w1: 0.010, pts: [[-0.06, -0.48], [ 0.24, -0.74], [ 0.50, -0.90], [ 0.72, -0.84]] },
      { w0: 0.060, w1: 0.011, pts: [[-0.05, -0.40], [ 0.30, -0.58], [ 0.60, -0.66], [ 0.86, -0.54]] },
      { w0: 0.064, w1: 0.012, pts: [[-0.03, -0.32], [ 0.30, -0.40], [ 0.62, -0.40], [ 0.90, -0.27]] }
    ];

    const twigs = [];
    boughs.forEach(function (b) {
      for (let i = 0; i < 4; i++) {
        const u = 0.42 + (i / 4) * 0.52;
        const p0 = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u);
        const pN = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], Math.min(1, u + 0.05));
        const baseA = Math.atan2(pN[1] - p0[1], pN[0] - p0[0]);
        const dir = i % 2 === 0 ? 1 : -1;
        const a = baseA + dir * (0.34 + rng() * 0.40);
        const len = 0.14 + rng() * 0.12;
        twigs.push({
          uParent: u,
          w0: 0.016,
          w1: 0.0035,
          pts: [
            p0,
            [p0[0] + Math.cos(a) * len * 0.45, p0[1] + Math.sin(a) * len * 0.45 - 0.02],
            [p0[0] + Math.cos(a + dir * 0.20) * len * 0.80, p0[1] + Math.sin(a + dir * 0.20) * len * 0.80 - 0.03],
            [p0[0] + Math.cos(a + dir * 0.28) * len, p0[1] + Math.sin(a + dir * 0.28) * len - 0.02]
          ]
        });
      }
    });

    // Ground contact AO shadow directly under trunk collar & curving roots
    const aoG = wc.createRadialGradient(rx + 0.02 * sc, ry + 26, 8, rx + 0.02 * sc, ry + 34, sc * 0.56);
    aoG.addColorStop(0, 'rgba(8, 10, 20, 0.86)');
    aoG.addColorStop(0.55, 'rgba(12, 14, 28, 0.38)');
    aoG.addColorStop(1, 'rgba(12, 14, 28, 0)');
    wc.save();
    wc.translate(rx + 0.02 * sc, ry + 30);
    wc.scale(1, 0.34);
    wc.fillStyle = aoG;
    wc.beginPath(); wc.arc(0, 0, sc * 0.56, 0, Math.PI * 2); wc.fill();
    wc.restore();

    // Draw Wood & Stamp Continuous Analytical Silk Qi Paths
    rootTendrils.forEach(function (rt, idx) {
      const sp = rt.pts.map(toP);
      drawBarkLimb(sp, sc * rt.w0, sc * rt.w1, 410 + idx * 13, false, true);
      stampQiPath([sp[3], sp[2], sp[1], sp[0]], sc * rt.w1 * 1.5, sc * rt.w0 * 0.95, 0.0, 0.14, 48);
    });
    curvingRoots.forEach(function (rt, idx) {
      const sp = rt.pts.map(toP);
      drawBarkLimb(sp, sc * rt.w0, sc * rt.w1, 300 + idx * 19, true, true);
      stampQiPath([sp[3], sp[2], sp[1], sp[0]], sc * rt.w1 * 1.6, sc * rt.w0 * 0.92, 0.02, 0.25, 64);
    });

    const trunkSp = trunk.map(toP);
    drawBarkLimb(trunkSp, sc * 0.146, sc * 0.056, 101, true, false);
    stampQiPath(trunkSp, sc * 0.115, sc * 0.058, 0.22, 0.52, 72);

    boughs.forEach(function (b, idx) {
      const sp = b.pts.map(toP);
      drawBarkLimb(sp, sc * b.w0, sc * b.w1, 200 + idx * 29, true, false);
      stampQiPath(sp, sc * b.w0 * 0.92, sc * b.w1 * 1.35, 0.46, 0.94, 72);
    });

    twigs.forEach(function (tw, idx) {
      const sp = tw.pts.map(toP);
      drawBarkLimb(sp, sc * tw.w0, sc * tw.w1, 500 + idx, false, false);
      const startD = 0.48 + tw.uParent * 0.42;
      stampQiPath(sp, sc * tw.w0 * 1.3, sc * tw.w1 * 1.7, startD, Math.min(0.99, startD + 0.14), 40);
      drawWoodBud(sp[3][0], sp[3][1], rng() * Math.PI * 2, 4.4 + rng() * 2.4);
      drawWoodBud(sp[2][0], sp[2][1], rng() * Math.PI * 2, 3.6 + rng() * 2.0);
    });

    // Paint Lush 3-Layer Progressive Spring Blossoms
    boughs.forEach(function (b) {
      for (let k = 0; k < 6; k++) {
        const u = 0.42 + (k / 5) * 0.58;
        const p = toP(evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u));
        const ord = 0.08 + u * 0.72 + (rng() - 0.5) * 0.12;
        drawBlossomCluster(p[0], p[1] + 12, 46 + rng() * 18, 'shadow', ord);
      }
    });
    boughs.forEach(function (b) {
      for (let k = 0; k < 7; k++) {
        const u = 0.44 + (k / 6) * 0.56;
        const pt = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u);
        const p = toP(pt);
        const ord = 0.06 + u * 0.76 + (rng() - 0.5) * 0.10;
        drawBlossomCluster(p[0] + (rng() - 0.5) * 28, p[1] - 4 + (rng() - 0.5) * 20, 40 + rng() * 18, 'mid', ord);
        if (rng() > 0.14) {
          drawBlossomCluster(
            p[0] - 6 + (rng() - 0.5) * 24,
            p[1] - 14 + (rng() - 0.5) * 16,
            34 + rng() * 15,
            pt[0] < -0.10 ? 'sss' : 'light',
            Math.min(0.95, ord + 0.08)
          );
        }
      }
    });
    twigs.forEach(function (tw, idx) {
      const p = toP(tw.pts[3]);
      const ord = 0.22 + tw.uParent * 0.68 + (rng() - 0.5) * 0.08;
      drawBlossomCluster(p[0], p[1], 30 + rng() * 14, idx % 3 === 0 ? 'sss' : 'hero', ord);
    });

    // Pack analytical Qi & Bloom float maps into RGBA8 qiBloomCanvas
    const qImg = qc.createImageData(S, S);
    const qBytes = qImg.data;
    for (let i = 0; i < S * S; i++) {
      const o = i * 4;
      qBytes[o + 0] = Math.round(Math.max(0, Math.min(1, bloomOrdData[i])) * 255);
      qBytes[o + 1] = Math.round(Math.max(0, Math.min(1, qiMaskData[i])) * 255);
      qBytes[o + 2] = Math.round(Math.max(0, Math.min(1, qiDistData[i])) * 255);
      qBytes[o + 3] = 255;
    }
    qc.putImageData(qImg, 0, 0);

    [wc, bc].forEach(function (tCtx) {
      tCtx.save();
      tCtx.globalCompositeOperation = 'destination-in';
      const edgeMask = tCtx.createRadialGradient(S * 0.5, S * 0.5, S * 0.43, S * 0.5, S * 0.5, S * 0.498);
      edgeMask.addColorStop(0, 'rgba(0,0,0,1)');
      edgeMask.addColorStop(0.86, 'rgba(0,0,0,0.96)');
      edgeMask.addColorStop(1, 'rgba(0,0,0,0)');
      tCtx.fillStyle = edgeMask;
      tCtx.fillRect(0, 0, S, S);
      tCtx.restore();
    });

    cachedDawnTreeLayers = { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
    return cachedDawnTreeLayers;
  }

  // ==========================================================================
  // 2. INITIALIZE 4,096 3D FLY-OUT-OF-SCREEN PETALS & SUNLIT MORNING DEW MOTES
  // ==========================================================================
  function createInitialParticleData(count) {
    const data = new Float32Array(count * 12);
    let s = 202791;
    const r = function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const o = i * 12;
      let kind = 3.0;
      if (i < 260) kind = 0.0;       // 260 sweeping mid-air heart-notched spring petals
      else if (i < 440) kind = 1.0;  // 180 rising golden-pearl morning Qi & dew motes
      else if (i < 512) kind = 2.0;  // 72 Hero 3D "Fly-Out-of-Screen" close-pass petals

      if (kind === 0.0) {
        data[o + 0] = r();
        data[o + 1] = r();
        data[o + 2] = 0.42 + r() * 0.66;
        data[o + 3] = 5.2 + r() * 5.4;
      } else if (kind === 1.0) {
        data[o + 0] = 0.50 + (r() - 0.5) * 0.48;
        data[o + 1] = 0.26 + r() * 0.54;
        data[o + 2] = r();
        data[o + 3] = 3.0 + r() * 4.4;
      } else if (kind === 2.0) {
        data[o + 0] = 0.50 + (r() - 0.5) * 0.56;
        data[o + 1] = 0.42 + (r() - 0.5) * 0.36;
        data[o + 2] = 0.09 + r() * 0.99;
        data[o + 3] = 6.4 + r() * 5.2;
      } else {
        data[o + 0] = r();
        data[o + 1] = r();
        data[o + 2] = r();
        data[o + 3] = 1.0 + r() * 1.5;
      }

      data[o + 4] = kind === 1.0
        ? ((r() - 0.35) * 0.018)
        : (kind === 2.0 ? ((r() - 0.38) * 0.14) : (0.042 + r() * 0.068));
      data[o + 5] = kind === 1.0
        ? -(0.022 + r() * 0.038)
        : (kind === 2.0 ? (0.018 + (r() - 0.35) * 0.075) : (0.018 + r() * 0.038));
      data[o + 6] = r() * Math.PI * 2;
      data[o + 7] = r() * Math.PI * 2;

      data[o + 8] = kind;
      data[o + 9] = r() * 100.0;
      if (kind === 0.0) data[o + 10] = 0.76 + r() * 0.22;
      else if (kind === 1.0) data[o + 10] = 0.55 + r() * 0.40;
      else if (kind === 2.0) data[o + 10] = 0.88 + r() * 0.12;
      else data[o + 10] = 0.08 + r() * 0.16;

      data[o + 11] = (r() - 0.5) * 3.4;
    }
    return data;
  }

  // ==========================================================================
  // 3. NATIVE WEBGPU SHADERS (DAWN OF A NEW BEGINNING — STRICT SPEC WGSL)
  // ==========================================================================
  const WGSL_WORLD = /* wgsl */`
    struct Uniforms {
      res_time: vec4<f32>,
      ptr_wind: vec4<f32>,
      tree_rect: vec4<f32>,
      bloom_sun: vec4<f32>,
      mood_w: vec4<f32>,
      extra: vec4<f32>,
    };

    @group(0) @binding(0) var<uniform> u: Uniforms;
    @group(0) @binding(1) var woodTex: texture_2d<f32>;
    @group(0) @binding(2) var blossomTex: texture_2d<f32>;
    @group(0) @binding(3) var qiBloomTex: texture_2d<f32>;
    @group(0) @binding(4) var linSamp: sampler;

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

    @fragment
    fn fs_main(in: VSOut) -> @location(0) vec4<f32> {
      let uv = in.uv;
      let W = u.res_time.x;
      let H = u.res_time.y;
      let t = u.res_time.z;
      let aspect = W / max(H, 1.0);

      let ptrX = u.ptr_wind.x;
      let ptrY = u.ptr_wind.y;
      let windPower = u.ptr_wind.z;
      let qiSurge = u.ptr_wind.w;

      let curBloom = u.bloom_sun.x;
      let qiPulse = u.bloom_sun.y;
      let sunX = u.bloom_sun.z;
      let sunY = u.bloom_sun.w;

      let wFirst = u.mood_w.x;
      let wGold = u.mood_w.y;
      let wSpring = u.mood_w.z;
      let rayGain = u.mood_w.w;
      let mistGain = u.extra.x;

      let isPortrait = aspect < 0.85;
      let horizon: f32 = 0.57;

      let skyUv = uv + vec2<f32>(ptrX * 0.008, ptrY * 0.004);
      let sunCenter = vec2<f32>(sunX, sunY);
      let toSun = (skyUv - sunCenter) * vec2<f32>(aspect, 1.0);
      let distSun = length(toSun);

      // ---- 1. RADIANT NEW-BEGINNING SKY PALETTES (BLENDED SMOOTHLY BETWEEN 3 MOODS) ----
      let zenithCol =
          vec3<f32>(0.085, 0.145, 0.300) * wFirst +
          vec3<f32>(0.120, 0.195, 0.365) * wGold +
          vec3<f32>(0.155, 0.385, 0.680) * wSpring;

      let midSkyCol =
          vec3<f32>(0.420, 0.320, 0.460) * wFirst +
          vec3<f32>(0.580, 0.400, 0.360) * wGold +
          vec3<f32>(0.460, 0.690, 0.880) * wSpring;

      let horCol =
          vec3<f32>(0.980, 0.720, 0.680) * wFirst +
          vec3<f32>(1.100, 0.780, 0.500) * wGold +
          vec3<f32>(0.950, 0.880, 0.840) * wSpring;

      let sunCoreTint =
          vec3<f32>(1.000, 0.900, 0.800) * wFirst +
          vec3<f32>(1.050, 0.920, 0.660) * wGold +
          vec3<f32>(1.000, 0.980, 0.920) * wSpring;

      let skyT = clamp(uv.y / horizon, 0.0, 1.0);
      var col = mix(zenithCol, midSkyCol, sstep(0.0, 0.62, skyT));
      col = mix(col, horCol, pow(sstep(0.32, 1.0, skyT), 1.45));

      // Delicate fading morning stars near zenith during Rose Dawn
      if (wFirst > 0.08 && uv.y < horizon * 0.48) {
        let starFade = sstep(horizon * 0.45, 0.02, uv.y) * wFirst;
        let grid1 = skyUv * vec2<f32>(155.0 * aspect, 155.0);
        let id1 = floor(grid1);
        let f1 = fract(grid1) - vec2<f32>(0.5);
        let rnd1 = hash21(id1);
        if (rnd1 > 0.972) {
          let tw = 0.4 + 0.6 * sin(t * (1.8 + rnd1 * 3.0) + rnd1 * 50.0);
          col = col + vec3<f32>(1.0, 0.96, 0.92) * sstep(0.18, 0.02, length(f1)) * tw * starFade * 0.72;
        }
      }

      // ---- 2. RISING DAWN SUN + VOLUMETRIC CREPUSCULAR GOD RAYS ----
      let sunR = select(0.044, 0.038, isPortrait);
      let sunBloom = exp(-distSun * 2.4) * 0.56 + exp(-distSun * 7.8) * 0.72;
      let sunDisc = sstep(sunR * 1.12, sunR * 0.65, distSun);
      col = col + sunCoreTint * sunBloom * (0.85 + 0.25 * wGold);
      col = mix(col, vec3<f32>(1.35, 1.28, 1.15), sunDisc * 0.92);

      let rayAng = atan2(toSun.y, toSun.x);
      let rayN = fbm4(vec2<f32>(rayAng * 2.8, t * 0.05));
      let rayBeams = pow(max(0.5 + 0.5 * sin(rayAng * 12.0 + rayN * 3.6), 0.0001), 2.8);
      let rayAtten = exp(-distSun * 1.15) * sstep(sunR * 0.6, sunR * 2.2, distSun) * sstep(horizon + 0.16, horizon - 0.15, uv.y);
      col = col + sunCoreTint * rayBeams * rayAtten * 0.34 * rayGain;

      // ---- 3. WISPY SUNLIT MORNING CLOUDS ----
      if (uv.y < horizon + 0.03) {
        let skyDepth = max(horizon - uv.y + 0.08, 0.08);
        let cPersp = vec2<f32>((skyUv.x - 0.5) * aspect / skyDepth * 0.42 + t * 0.012 * windPower, 0.68 / skyDepth - t * 0.006 * windPower);
        let cBase = fbm5(cPersp * 1.05);
        let cDet = fbm4(cPersp * 2.4 + vec2<f32>(t * 0.008, 1.4));
        let cDen = cBase * 0.66 + cDet * 0.34;
        let horFade = sstep(horizon + 0.02, horizon - 0.06, uv.y) * sstep(0.02, 0.16, uv.y);

        let cMask = sstep(0.47, 0.78, cDen) * horFade * (0.64 - 0.14 * wSpring);
        let sunProximity = exp(-distSun * 1.85);

        let cloudShade =
            vec3<f32>(0.36, 0.32, 0.48) * wFirst +
            vec3<f32>(0.48, 0.36, 0.40) * wGold +
            vec3<f32>(0.70, 0.80, 0.92) * wSpring;
        let cloudLit =
            vec3<f32>(1.04, 0.84, 0.82) * wFirst +
            vec3<f32>(1.15, 0.92, 0.72) * wGold +
            vec3<f32>(1.04, 1.02, 1.00) * wSpring;

        let silverLining = sstep(0.74, 0.48, cDen) * (0.45 + 0.75 * sunProximity);
        var cloudCol = mix(cloudShade, cloudLit, clamp(cDet * 0.65 + sunProximity * 0.55, 0.0, 1.0));
        cloudCol = cloudCol + sunCoreTint * silverLining * 0.52;
        col = mix(col, cloudCol, cMask * 0.80);
      }

      // ---- 4. SERENE SUNLIT MORNING OCEAN ----
      if (uv.y >= horizon) {
        let waterY = max(uv.y - horizon, 0.0015);
        let zDepth = 0.20 / waterY;
        let wx = (uv.x - 0.5 + ptrX * 0.016) * zDepth * aspect;
        let wz = zDepth;

        let w1 = fbm4(vec2<f32>(wx * 2.2 - t * 0.22 * windPower, wz * 1.2 - t * 0.52 * windPower));
        let w2 = fbm4(vec2<f32>(wx * 5.2 + t * 0.36 * windPower, wz * 2.6 - t * 0.84 * windPower));
        let waveH = w1 * 0.62 + w2 * 0.38;
        let N = normalize(vec3<f32>((w1 - 0.5) * 0.32 + (w2 - 0.5) * 0.20, 1.0, (w2 - 0.5) * 0.26));
        let V = normalize(vec3<f32>((uv.x - 0.5) * aspect, waterY * 2.1, 1.0));
        let fresnel = 0.10 + 0.90 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.2);

        let seaFar =
            vec3<f32>(0.36, 0.38, 0.52) * wFirst +
            vec3<f32>(0.44, 0.38, 0.42) * wGold +
            vec3<f32>(0.34, 0.58, 0.74) * wSpring;
        let seaNear =
            vec3<f32>(0.08, 0.14, 0.24) * wFirst +
            vec3<f32>(0.10, 0.16, 0.24) * wGold +
            vec3<f32>(0.08, 0.26, 0.38) * wSpring;

        let deepSea = mix(seaFar, seaNear, pow(max(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.0001), 0.65));
        col = mix(deepSea, horCol * (0.62 + 0.48 * waveH), fresnel * 0.68);

        let sunSpread = (uv.x - sunCenter.x + ptrX * 0.012) * aspect;
        let sunPath = exp(-sq(sunSpread / (0.055 + waterY * 0.46)));
        let glitter = pow(max(clamp(waveH * 1.24 + (0.5 + 0.5 * sin(wx * 20.0 + wz * 11.0 - t * 2.8)) * 0.26, 0.0, 1.0), 0.0001), 4.2);
        col = col + sunCoreTint * sunPath * (0.34 + glitter * 1.55);

        let treeRefl = exp(-sq((uv.x - u.tree_rect.x) * 4.0)) * exp(-waterY * 4.5);
        col = col + vec3<f32>(1.0, 0.72, 0.84) * treeRefl * (0.10 + curBloom * 0.18 + qiSurge * 0.14);
      }

      let horMist = exp(-sq((uv.y - horizon) / 0.068)) * (0.55 + 0.45 * fbm4(vec2<f32>(uv.x * aspect * 1.8 + t * 0.020 * windPower, uv.y * 4.2)));
      let mistCol = mix(horCol, vec3<f32>(1.0, 0.96, 0.94), 0.45);
      col = mix(col, mistCol, horMist * 0.38 * mistGain);

      // ---- 5. BROAD MORNING-DEW BASALT PROMONTORY (GROUNDING ALL 8 CURVING ROOTS) ----
      let cUv = uv + vec2<f32>(ptrX * 0.022, ptrY * 0.008);
      let tipY: f32 = 0.630;
      let depthT = clamp((cUv.y - tipY) / max(1.0 - tipY, 0.01), 0.0, 1.0);
      let rockCenterX = 0.50 + (fbm4(vec2<f32>(cUv.y * 4.5, 2.3)) - 0.5) * 0.016;
      let baseHalfW = mix(select(0.205, 0.305, isPortrait), select(0.440, 0.640, isPortrait), pow(max(depthT, 0.0001), 0.88));
      let sideJag = (fbm4(vec2<f32>(cUv.y * 13.0, select(4.1, 8.7, cUv.x > rockCenterX))) - 0.5) * (0.036 + depthT * 0.046);
      let halfW = baseHalfW + sideJag;

      let tipNoise = (fbm4(vec2<f32>(cUv.x * 22.0, 1.7)) - 0.5) * 0.016;
      let edgeCurve = sq((cUv.x - rockCenterX) / max(baseHalfW, 0.08)) * 0.038;
      let effTipY = tipY + tipNoise + edgeCurve;

      let distFromSide = abs(cUv.x - rockCenterX) - halfW;
      let distFromTip = effTipY - cUv.y;
      let distRock = max(distFromSide, distFromTip);
      let rockMask = sstep(0.006, -0.006, distRock);

      if (cUv.y >= horizon && distRock > -0.010) {
        let foamBand = exp(-max(distRock, 0.0) * select(20.0, 14.0, isPortrait)) * sstep(tipY - 0.03, tipY + 0.06, cUv.y);
        let foamN1 = fbm5(vec2<f32>(cUv.x * 16.0 * aspect, cUv.y * 22.0 - t * 0.72 * windPower));
        let foamN2 = fbm4(vec2<f32>(cUv.x * 32.0 * aspect + t * 0.38, cUv.y * 34.0 + t * 0.32));
        let surfPulse = 0.55 + 0.45 * sin(t * 2.0 - distRock * 32.0 + foamN1 * 4.2);
        let lacy = sstep(0.30, 0.72, foamN1 * 0.65 + foamN2 * 0.45) * foamBand * surfPulse;
        let foamCol = mix(vec3<f32>(0.96, 0.93, 0.92), vec3<f32>(1.0, 0.99, 0.97), foamN2);
        col = mix(col, foamCol, clamp(lacy * 0.85, 0.0, 0.88));
      }

      if (distRock <= 0.006) {
        let xNorm = clamp((cUv.x - rockCenterX) / max(halfW, 0.01), -1.0, 1.0);
        let perspZ = 1.0 / max(depthT + 0.24, 0.24);
        let rockCoord = vec2<f32>(xNorm * 4.8, perspZ * 3.8);
        let blocks = fbm5(rockCoord);
        let terraces = floor(blocks * 6.5) / 6.5 * 0.56 + blocks * 0.44;
        let cracks = sstep(0.14, 0.48, fbm4(rockCoord * 2.6 + vec2<f32>(4.2, 1.9)));
        let microGrain = fbm4(rockCoord * 7.2 + vec2<f32>(1.3, 6.4));

        let topSpine = sstep(0.96, 0.30, abs(xNorm));
        let rDark = mix(vec3<f32>(0.042, 0.046, 0.072), vec3<f32>(0.058, 0.068, 0.095), wSpring);
        let rLight = mix(vec3<f32>(0.185, 0.165, 0.190), vec3<f32>(0.215, 0.235, 0.265), wSpring);
        var rockCol = mix(rDark, rLight, terraces * 0.80 + microGrain * 0.20);
        rockCol = rockCol * (0.42 + 0.78 * cracks) * (0.48 + 0.62 * topSpine);

        let wetGlint = pow(max(terraces * cracks, 0.0001), 2.2) * topSpine * (0.65 + 0.45 * (1.0 - depthT));
        rockCol = rockCol + sunCoreTint * wetGlint * 0.58;

        let leftFlank = sstep(0.18, -0.88, xNorm) * (1.0 - topSpine * 0.45);
        rockCol = rockCol + sunCoreTint * leftFlank * (0.34 + 0.16 * wGold);

        let dRoot = length((cUv - vec2<f32>(u.tree_rect.x, u.tree_rect.y + 0.02)) * vec2<f32>(aspect, 1.85));
        let bloomGlow = 0.14 + curBloom * 0.24 + qiSurge * 0.26;
        rockCol = rockCol + vec3<f32>(1.0, 0.74, 0.80) * exp(-dRoot * 4.2) * bloomGlow;
        rockCol = rockCol * (1.0 - exp(-dRoot * 9.5) * 0.56);

        let edgeSpray = exp(min(distRock, 0.0) * 38.0) * 0.18;
        rockCol = rockCol + vec3<f32>(0.92, 0.88, 0.86) * edgeSpray;

        col = mix(col, rockCol, rockMask);
      }

      // ---- 6. MONUMENTAL 9-BOUGH SPRING PEACH TREE: ROOTS + LIQUID-SILK QI + SUNLIT BLOOM ----
      let tRect = u.tree_rect;
      let localTree = vec2<f32>(
        (cUv.x - (tRect.x - tRect.z * 0.50)) / max(tRect.z, 0.01),
        (cUv.y - (tRect.y - tRect.w * 0.77)) / max(tRect.w, 0.01)
      );

      let swayFactor = pow(max(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 0.0001), 1.55);
      let breeze = (sin(t * 1.35 * windPower + localTree.x * 5.0 + localTree.y * 3.0) * 0.009
                  + sin(t * 2.5 * windPower + localTree.x * 9.0) * 0.0035) * swayFactor * windPower;
      let treeUv = vec2<f32>(localTree.x + breeze, localTree.y + abs(breeze) * 0.18);
      let inTreeBounds = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      let safeTreeUv = clamp(treeUv, vec2<f32>(0.0), vec2<f32>(1.0));

      let woodSamp = textureSampleLevel(woodTex, linSamp, safeTreeUv, 0.0);
      let blosSamp = textureSampleLevel(blossomTex, linSamp, safeTreeUv, 0.0);
      let qiMap = textureSampleLevel(qiBloomTex, linSamp, safeTreeUv, 0.0);

      let crownPos = vec2<f32>(tRect.x, tRect.y - tRect.w * 0.40);
      let dCrown = length((cUv - crownPos) * vec2<f32>(aspect, 1.15));
      col = col + mix(vec3<f32>(1.0, 0.72, 0.80), sunCoreTint, 0.45) * exp(-dCrown * 3.8) * (0.08 + curBloom * 0.18 + qiSurge * 0.22);

      let isLowerRoot = sstep(0.78, 0.85, treeUv.y);
      let rootRockClamp = mix(1.0, rockMask, isLowerRoot);
      let woodA = woodSamp.a * inTreeBounds * rootRockClamp;
      let qiVein = sstep(0.08, 0.92, qiMap.g) * inTreeBounds * rootRockClamp;
      let qiDist = qiMap.b;

      let rel1 = qiPulse - qiDist;
      let w1Head = exp(-sq(rel1 / 0.085));
      let w1Tail = exp(-max(rel1, 0.0) * 4.8) * sstep(-0.07, 0.02, rel1);
      let wave1 = (w1Head * 0.85 + w1Tail * 0.68) * sin(clamp(qiPulse, 0.0, 1.0) * 3.14159);

      let qP2 = fract(qiPulse + 0.5);
      let rel2 = qP2 - qiDist;
      let w2Head = exp(-sq(rel2 / 0.095));
      let w2Tail = exp(-max(rel2, 0.0) * 4.4) * sstep(-0.08, 0.02, rel2);
      let wave2 = (w2Head * 0.58 + w2Tail * 0.46) * sin(qP2 * 3.14159);

      let livingShimmer = (0.14 + 0.08 * sin(t * 1.9 - qiDist * 10.0)) * (0.35 + curBloom * 0.65);
      let qiEnergy = qiVein * (wave1 + wave2 + livingShimmer) * (0.76 + qiSurge * 1.18);

      if (woodA > 0.004) {
        var wCol = woodSamp.rgb * (1.05 + 0.18 * wSpring);
        let wLum = dot(wCol, vec3<f32>(0.3, 0.6, 0.1));
        let sunRim = sstep(0.64, 0.12, treeUv.x) * (0.45 + wLum);
        wCol = wCol + sunCoreTint * sunRim * (0.28 + 0.14 * wGold);
        let qiCol = mix(vec3<f32>(1.0, 0.72, 0.82), vec3<f32>(1.0, 0.96, 0.72), clamp(qiEnergy * 1.15, 0.0, 1.0));
        wCol = wCol + qiCol * qiEnergy * 1.15;
        col = mix(col, wCol, woodA);
      }
      col = col + vec3<f32>(1.0, 0.86, 0.74) * qiEnergy * 0.16;

      let bloomOrder = qiMap.r;
      let bloomFront = curBloom * 1.18 - 0.04;
      let openFactor = sstep(bloomOrder - 0.16, bloomOrder + 0.08, bloomFront);
      let freshlyOpening = exp(-sq((bloomFront - bloomOrder) / 0.11)) * sstep(0.02, 0.20, curBloom) * sstep(0.99, 0.88, curBloom);
      let blosA = blosSamp.a * inTreeBounds * openFactor;

      if (blosA > 0.004) {
        var bCol = blosSamp.rgb * (1.02 + 0.12 * wSpring);
        let bLum = dot(bCol, vec3<f32>(0.3, 0.6, 0.1));
        let sssSide = sstep(0.76, 0.14, treeUv.x) * sstep(0.24, 0.95, bLum);
        bCol = bCol + sunCoreTint * sssSide * (0.26 + 0.18 * wGold);
        bCol = bCol + vec3<f32>(1.0, 0.92, 0.70) * freshlyOpening * 0.88;
        bCol = bCol + vec3<f32>(1.0, 0.84, 0.90) * qiSurge * 0.20 * bLum;
        col = mix(col, bCol, blosA);
      }

      col = col + sunCoreTint * exp(-distSun * 2.2) * 0.08;
      col = (col * (col * 2.51 + vec3<f32>(0.03))) / (col * (col * 2.43 + vec3<f32>(0.59)) + vec3<f32>(0.14));

      let vUv = (uv - vec2<f32>(0.5)) * vec2<f32>(1.08, 1.08);
      let vig = 1.0 - dot(vUv, vUv) * 0.26;
      col = col * clamp(vig, 0.68, 1.0);

      return vec4<f32>(clamp(col, vec3<f32>(0.0), vec3<f32>(1.0)), 1.0);
    }
  `;

  const WGSL_COMPUTE_PARTICLES = /* wgsl */`
    struct Uniforms {
      res_time: vec4<f32>,
      ptr_wind: vec4<f32>,
      tree_rect: vec4<f32>,
      bloom_sun: vec4<f32>,
      mood_w: vec4<f32>,
      extra: vec4<f32>,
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
      let wind = u.ptr_wind.z;
      let qiSurge = u.ptr_wind.w;
      let kind = pt.meta.x;
      let seed = pt.meta.y;
      let tRect = u.tree_rect;

      let gust = 0.85 + 0.35 * sin(t * 0.62 + pt.pos_size.y * 3.0);
      let turbX = sin(t * 1.1 + seed + pt.pos_size.y * 7.2) * 0.013 * wind;
      let turbY = cos(t * 0.88 + seed * 1.3 + pt.pos_size.x * 6.0) * 0.008;

      if (kind < 0.5) {
        let wFactor = 0.48 + 0.72 * wind;
        let flutterX = sin(t * (1.7 + hash11(seed) * 1.3) + seed + pt.pos_size.y * 8.5) * 0.024 * wFactor;
        let liftY = cos(t * (1.25 + hash11(seed + 3.0) * 1.0) + seed * 1.7 + pt.pos_size.x * 7.0) * 0.016 * wFactor;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * wFactor * gust + flutterX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * (0.60 + 0.36 * wind) + liftY) * dt;
        pt.pos_size.z = pt.pos_size.z - (0.045 + hash11(seed * 1.3) * 0.055) * wFactor * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * (0.75 + 0.42 * wind) * dt;
        pt.vel_rot.w = pt.vel_rot.w + (2.6 + hash11(seed) * 2.4) * dt;
        if (pt.pos_size.x > 1.08 || pt.pos_size.y > 1.08 || pt.pos_size.y < -0.08 || pt.pos_size.z < 0.32) {
          if (hash11(seed + t * 0.9) < 0.72) {
            pt.pos_size.x = tRect.x + (hash11(seed + t * 1.7) - 0.52) * tRect.z * 0.80;
            pt.pos_size.y = tRect.y - (0.22 + hash11(seed * 1.9 + t * 2.3) * 0.58) * tRect.w;
          } else {
            pt.pos_size.x = -0.05;
            pt.pos_size.y = 0.12 + hash11(seed * 2.7 + t) * 0.68;
          }
          pt.pos_size.z = 0.84 + hash11(seed * 3.1 + t) * 0.30;
        }
      } else if (kind < 1.5) {
        let boost = 1.0 + qiSurge * 1.30;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x + turbX * 1.2) * dt * boost;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * boost + turbY * 0.6) * dt;
        pt.vel_rot.w = pt.vel_rot.w + 3.0 * dt;
        if (pt.pos_size.y < 0.08 || pt.pos_size.x < -0.05 || pt.pos_size.x > 1.05) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 3.1) - 0.50) * tRect.z * 0.72;
          pt.pos_size.y = tRect.y + (0.04 - hash11(seed * 2.7 + t * 1.3) * 0.48) * tRect.w;
        }
      } else if (kind < 2.5) {
        let wF = 0.62 + 0.56 * wind;
        let zSpeed = (0.14 + hash11(seed * 1.43) * 0.15) * wF;
        let swirlX = sin(t * (1.6 + hash11(seed) * 1.1) + seed * 1.9) * 0.028 * wF;
        let swirlY = cos(t * (1.2 + hash11(seed + 4.1) * 0.9) + seed * 1.4) * 0.020 * wF;
        pt.pos_size.z = pt.pos_size.z - zSpeed * dt;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 0.55 * wF * gust + swirlX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * 0.55 * wF + swirlY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * 0.72 * dt;
        pt.vel_rot.w = pt.vel_rot.w + (2.3 + hash11(seed) * 2.0) * dt;
        if (pt.pos_size.z < 0.055) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 2.1) - 0.50) * tRect.z * 0.68;
          pt.pos_size.y = tRect.y - (0.24 + hash11(seed * 1.7 + t * 1.9) * 0.52) * tRect.w;
          pt.pos_size.z = 0.96 + hash11(seed * 2.9 + t) * 0.18;
        }
      } else {
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 0.30 * wind) * dt;
        pt.pos_size.y = pt.pos_size.y + turbY * 0.50 * dt;
        pt.vel_rot.w = pt.vel_rot.w + 1.6 * dt;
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
      ptr_wind: vec4<f32>,
      tree_rect: vec4<f32>,
      bloom_sun: vec4<f32>,
      mood_w: vec4<f32>,
      extra: vec4<f32>,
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
      @location(2) depth_blur: vec2<f32>,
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
      let isFlyOut = (kind > 1.5) && (kind < 2.5);
      let isQi = (kind > 0.5) && (kind < 1.5);
      let isPetalLike = (kind < 0.5) || isFlyOut;
      let dpiScale = clamp(H / 540.0, 1.05, 2.70);

      var px = in.pos_size.x;
      var py = in.pos_size.y;
      var sz = in.pos_size.w * dpiScale;
      var zFade: f32 = 1.0;
      var blurAmt: f32 = 0.0;
      let zDepth = in.pos_size.z;

      if (isFlyOut) {
        let z = clamp(zDepth, 0.06, 1.15);
        let persp = 1.0 / max(z, 0.11);
        let pivot = vec2<f32>(0.50, 0.44);
        let proj = pivot + (vec2<f32>(px, py) - pivot) * (0.62 + 0.52 * persp);
        px = proj.x - u.ptr_wind.x * 0.036 * persp;
        py = proj.y - u.ptr_wind.y * 0.022 * persp;
        sz = in.pos_size.w * dpiScale * (0.68 + 0.82 * persp);
        zFade = sstep(1.12, 0.86, z) * sstep(0.06, 0.16, z);
        blurAmt = sstep(0.46, 0.11, z);
      } else if (kind < 0.5) {
        let z = clamp(zDepth, 0.34, 1.16);
        let nearT = clamp((1.16 - z) / 0.82, 0.0, 1.0);
        px = px - u.ptr_wind.x * (0.014 + 0.030 * nearT);
        py = py - u.ptr_wind.y * (0.008 + 0.016 * nearT);
        sz = in.pos_size.w * dpiScale * (0.72 + 1.15 * nearT);
        zFade = sstep(1.15, 0.96, z) * sstep(0.34, 0.42, z);
        blurAmt = sstep(0.48, 0.34, z) * 0.32;
      } else {
        px = px - u.ptr_wind.x * 0.018 * (0.4 + zDepth);
        py = py - u.ptr_wind.y * 0.010;
        sz = in.pos_size.w * dpiScale * select(1.0, 1.0 + u.ptr_wind.w * 0.42, isQi);
      }

      let cs = cos(rot);
      let sn = sin(rot);
      let scaled = vec2<f32>(c.x * sz, c.y * sz * select(1.0, flip * 0.76, isPetalLike));
      let rotated = vec2<f32>(scaled.x * cs - scaled.y * sn, scaled.x * sn + scaled.y * cs);

      let ndcX = (px * 2.0 - 1.0) + (rotated.x * 2.0 / W);
      let ndcY = (1.0 - py * 2.0) - (rotated.y * 2.0 / H);
      let bloomPetalGate = select(1.0, 0.28 + 0.72 * sstep(0.10, 0.68, u.bloom_sun.x), isPetalLike);

      var out: VSOut;
      out.pos = vec4<f32>(ndcX, ndcY, 0.0, 1.0);
      out.localUv = c;
      out.kind_alpha_flip_qi = vec4<f32>(kind, in.meta.z * bloomPetalGate * zFade, in.vel_rot.w, u.ptr_wind.w);
      out.depth_blur = vec2<f32>(zDepth, blurAmt);
      return out;
    }

    @fragment
    fn fs_part(in: VSOut) -> @location(0) vec4<f32> {
      let p = in.localUv;
      let d = length(p);
      if (d > 1.0) { discard; }
      let kind = in.kind_alpha_flip_qi.x;
      let baseA = in.kind_alpha_flip_qi.y;
      let phase = in.kind_alpha_flip_qi.z;
      let qi = in.kind_alpha_flip_qi.w;
      let blurAmt = in.depth_blur.y;
      if (baseA < 0.005) { discard; }

      if (kind < 0.5 || (kind > 1.5 && kind < 2.5)) {
        let q = vec2<f32>(p.x, abs(p.y) - max(0.0, p.x - 0.22) * 0.44);
        let pd = length(vec2<f32>(q.x * 0.88, q.y * 1.22));
        if (pd > 0.98) { discard; }
        let innerEdge = mix(0.46, 0.08, blurAmt);
        let soft = sstep(0.98, innerEdge, pd);
        let grad = clamp(p.x * 0.58 + 0.54, 0.0, 1.0);
        let vein = exp(-abs(p.y) * 9.0) * (1.0 - blurAmt * 0.72) * 0.14;
        let pCol = mix(vec3<f32>(0.98, 0.52, 0.74), vec3<f32>(1.0, 0.98, 0.96), grad)
                 + vec3<f32>(1.0, 0.92, 0.76) * (vein + blurAmt * 0.16);
        let alphaScale = mix(0.95, 0.70, blurAmt);
        return vec4<f32>(pCol * (1.06 + 0.12 * sin(phase)), soft * baseA * alphaScale);
      } else if (kind < 1.5) {
        let tw = 0.35 + 0.65 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 4.2);
        let qCol = mix(vec3<f32>(1.0, 0.88, 0.72), vec3<f32>(1.0, 0.98, 0.88), glow);
        return vec4<f32>(qCol * (1.15 + qi * 0.45), glow * baseA * tw);
      } else {
        let tw = 0.30 + 0.70 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 5.0);
        return vec4<f32>(vec3<f32>(1.0, 0.97, 0.90), glow * baseA * tw);
      }
    }
  `;

  // ==========================================================================
  // 4. WEBGL2 AUTO-FALLBACK SHADERS (GLSL ES 3.0 — IDENTICAL DAWN VISUALS)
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
    uniform vec4 uPtrWind;
    uniform vec4 uTreeRect;
    uniform vec4 uBloomSun;
    uniform vec4 uMoodW;
    uniform vec4 uExtra;
    uniform sampler2D uWoodTex;
    uniform sampler2D uBlossomTex;
    uniform sampler2D uQiBloomTex;

    float sq(float x) { return x * x; }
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

    void main() {
      vec2 uv = vUv;
      float W = uResTime.x, H = uResTime.y, t = uResTime.z;
      float aspect = W / max(H, 1.0);
      float ptrX = uPtrWind.x, ptrY = uPtrWind.y, windPower = uPtrWind.z, qiSurge = uPtrWind.w;
      float curBloom = uBloomSun.x, qiPulse = uBloomSun.y, sunX = uBloomSun.z, sunY = uBloomSun.w;
      float wFirst = uMoodW.x, wGold = uMoodW.y, wSpring = uMoodW.z, rayGain = uMoodW.w;
      float mistGain = uExtra.x;
      bool isPortrait = aspect < 0.85;
      float horizon = 0.57;

      vec2 skyUv = uv + vec2(ptrX * 0.008, ptrY * 0.004);
      vec2 sunCenter = vec2(sunX, sunY);
      vec2 toSun = (skyUv - sunCenter) * vec2(aspect, 1.0);
      float distSun = length(toSun);

      vec3 zenithCol = vec3(0.085, 0.145, 0.300) * wFirst + vec3(0.120, 0.195, 0.365) * wGold + vec3(0.155, 0.385, 0.680) * wSpring;
      vec3 midSkyCol = vec3(0.420, 0.320, 0.460) * wFirst + vec3(0.580, 0.400, 0.360) * wGold + vec3(0.460, 0.690, 0.880) * wSpring;
      vec3 horCol    = vec3(0.980, 0.720, 0.680) * wFirst + vec3(1.100, 0.780, 0.500) * wGold + vec3(0.950, 0.880, 0.840) * wSpring;
      vec3 sunTint   = vec3(1.000, 0.900, 0.800) * wFirst + vec3(1.050, 0.920, 0.660) * wGold + vec3(1.000, 0.980, 0.920) * wSpring;

      float skyT = clamp(uv.y / horizon, 0.0, 1.0);
      vec3 col = mix(zenithCol, midSkyCol, smoothstep(0.0, 0.62, skyT));
      col = mix(col, horCol, pow(smoothstep(0.32, 1.0, skyT), 1.45));

      if (wFirst > 0.08 && uv.y < horizon * 0.48) {
        float starFade = smoothstep(horizon * 0.45, 0.02, uv.y) * wFirst;
        vec2 g1 = skyUv * vec2(155.0 * aspect, 155.0);
        float r1 = hash21(floor(g1));
        if (r1 > 0.972) {
          float tw = 0.4 + 0.6 * sin(t * (1.8 + r1 * 3.0) + r1 * 50.0);
          col += vec3(1.0, 0.96, 0.92) * smoothstep(0.18, 0.02, length(fract(g1) - 0.5)) * tw * starFade * 0.72;
        }
      }

      float sunR = isPortrait ? 0.038 : 0.044;
      col += sunTint * (exp(-distSun * 2.4) * 0.56 + exp(-distSun * 7.8) * 0.72) * (0.85 + 0.25 * wGold);
      col = mix(col, vec3(1.35, 1.28, 1.15), smoothstep(sunR * 1.12, sunR * 0.65, distSun) * 0.92);

      float rayAng = atan(toSun.y, toSun.x);
      float rayBeams = pow(max(0.5 + 0.5 * sin(rayAng * 12.0 + fbm4(vec2(rayAng * 2.8, t * 0.05)) * 3.6), 0.0001), 2.8);
      float rayAtten = exp(-distSun * 1.15) * smoothstep(sunR * 0.6, sunR * 2.2, distSun) * smoothstep(horizon + 0.16, horizon - 0.15, uv.y);
      col += sunTint * rayBeams * rayAtten * 0.34 * rayGain;

      if (uv.y < horizon + 0.03) {
        float skyD = max(horizon - uv.y + 0.08, 0.08);
        vec2 cP = vec2((skyUv.x - 0.5) * aspect / skyD * 0.42 + t * 0.012 * windPower, 0.68 / skyD - t * 0.006 * windPower);
        float cB = fbm5(cP * 1.05), cD = fbm4(cP * 2.4 + vec2(t * 0.008, 1.4));
        float cDen = cB * 0.66 + cD * 0.34;
        float horFade = smoothstep(horizon + 0.02, horizon - 0.06, uv.y) * smoothstep(0.02, 0.16, uv.y);
        float cMask = smoothstep(0.47, 0.78, cDen) * horFade * (0.64 - 0.14 * wSpring);
        float sunProx = exp(-distSun * 1.85);
        vec3 cShade = vec3(0.36, 0.32, 0.48) * wFirst + vec3(0.48, 0.36, 0.40) * wGold + vec3(0.70, 0.80, 0.92) * wSpring;
        vec3 cLit   = vec3(1.04, 0.84, 0.82) * wFirst + vec3(1.15, 0.92, 0.72) * wGold + vec3(1.04, 1.02, 1.00) * wSpring;
        vec3 cloudCol = mix(cShade, cLit, clamp(cD * 0.65 + sunProx * 0.55, 0.0, 1.0)) + sunTint * smoothstep(0.74, 0.48, cDen) * (0.45 + 0.75 * sunProx) * 0.52;
        col = mix(col, cloudCol, cMask * 0.80);
      }

      if (uv.y >= horizon) {
        float waterY = max(uv.y - horizon, 0.0015);
        float zD = 0.20 / waterY;
        float wx = (uv.x - 0.5 + ptrX * 0.016) * zD * aspect;
        float w1 = fbm4(vec2(wx * 2.2 - t * 0.22 * windPower, zD * 1.2 - t * 0.52 * windPower));
        float w2 = fbm4(vec2(wx * 5.2 + t * 0.36 * windPower, zD * 2.6 - t * 0.84 * windPower));
        float waveH = w1 * 0.62 + w2 * 0.38;
        vec3 N = normalize(vec3((w1 - 0.5) * 0.32 + (w2 - 0.5) * 0.20, 1.0, (w2 - 0.5) * 0.26));
        vec3 V = normalize(vec3((uv.x - 0.5) * aspect, waterY * 2.1, 1.0));
        float fresnel = 0.10 + 0.90 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.2);
        vec3 seaFar  = vec3(0.36, 0.38, 0.52) * wFirst + vec3(0.44, 0.38, 0.42) * wGold + vec3(0.34, 0.58, 0.74) * wSpring;
        vec3 seaNear = vec3(0.08, 0.14, 0.24) * wFirst + vec3(0.10, 0.16, 0.24) * wGold + vec3(0.08, 0.26, 0.38) * wSpring;
        vec3 deepSea = mix(seaFar, seaNear, pow(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.65));
        col = mix(deepSea, horCol * (0.62 + 0.48 * waveH), fresnel * 0.68);
        float sunPath = exp(-sq(((uv.x - sunCenter.x + ptrX * 0.012) * aspect) / (0.055 + waterY * 0.46)));
        float glitter = pow(clamp(waveH * 1.24 + (0.5 + 0.5 * sin(wx * 20.0 + zD * 11.0 - t * 2.8)) * 0.26, 0.0, 1.0), 4.2);
        col += sunTint * sunPath * (0.34 + glitter * 1.55);
        col += vec3(1.0, 0.72, 0.84) * exp(-sq((uv.x - uTreeRect.x) * 4.0)) * exp(-waterY * 4.5) * (0.10 + curBloom * 0.18 + qiSurge * 0.14);
      }

      float horMist = exp(-sq((uv.y - horizon) / 0.068)) * (0.55 + 0.45 * fbm4(vec2(uv.x * aspect * 1.8 + t * 0.020 * windPower, uv.y * 4.2)));
      col = mix(col, mix(horCol, vec3(1.0, 0.96, 0.94), 0.45), horMist * 0.38 * mistGain);

      vec2 cUv = uv + vec2(ptrX * 0.022, ptrY * 0.008);
      float tipY = 0.630;
      float depthT = clamp((cUv.y - tipY) / max(1.0 - tipY, 0.01), 0.0, 1.0);
      float rockCenterX = 0.50 + (fbm4(vec2(cUv.y * 4.5, 2.3)) - 0.5) * 0.016;
      float baseHalfW = mix(isPortrait ? 0.305 : 0.205, isPortrait ? 0.640 : 0.440, pow(max(depthT, 0.0001), 0.88));
      float sideJag = (fbm4(vec2(cUv.y * 13.0, (cUv.x > rockCenterX) ? 8.7 : 4.1)) - 0.5) * (0.036 + depthT * 0.046);
      float halfW = baseHalfW + sideJag;
      float effTipY = tipY + (fbm4(vec2(cUv.x * 22.0, 1.7)) - 0.5) * 0.016 + sq((cUv.x - rockCenterX) / max(baseHalfW, 0.08)) * 0.038;
      float distRock = max(abs(cUv.x - rockCenterX) - halfW, effTipY - cUv.y);
      float rockMask = smoothstep(0.006, -0.006, distRock);

      if (cUv.y >= horizon && distRock > -0.010) {
        float foamBand = exp(-max(distRock, 0.0) * (isPortrait ? 14.0 : 20.0)) * smoothstep(tipY - 0.03, tipY + 0.06, cUv.y);
        float fN1 = fbm5(vec2(cUv.x * 16.0 * aspect, cUv.y * 22.0 - t * 0.72 * windPower));
        float fN2 = fbm4(vec2(cUv.x * 32.0 * aspect + t * 0.38, cUv.y * 34.0 + t * 0.32));
        float lacy = smoothstep(0.30, 0.72, fN1 * 0.65 + fN2 * 0.45) * foamBand * (0.55 + 0.45 * sin(t * 2.0 - distRock * 32.0 + fN1 * 4.2));
        col = mix(col, mix(vec3(0.96, 0.93, 0.92), vec3(1.0, 0.99, 0.97), fN2), clamp(lacy * 0.85, 0.0, 0.88));
      }
      if (distRock <= 0.006) {
        float xNorm = clamp((cUv.x - rockCenterX) / max(halfW, 0.01), -1.0, 1.0);
        float perspZ = 1.0 / max(depthT + 0.24, 0.24);
        vec2 rockCoord = vec2(xNorm * 4.8, perspZ * 3.8);
        float blocks = fbm5(rockCoord);
        float terraces = floor(blocks * 6.5) / 6.5 * 0.56 + blocks * 0.44;
        float cracks = smoothstep(0.14, 0.48, fbm4(rockCoord * 2.6 + vec2(4.2, 1.9)));
        float microG = fbm4(rockCoord * 7.2 + vec2(1.3, 6.4));
        float topSpine = smoothstep(0.96, 0.30, abs(xNorm));
        vec3 rDark = mix(vec3(0.042, 0.046, 0.072), vec3(0.058, 0.068, 0.095), wSpring);
        vec3 rLight = mix(vec3(0.185, 0.165, 0.190), vec3(0.215, 0.235, 0.265), wSpring);
        vec3 rockCol = mix(rDark, rLight, terraces * 0.80 + microG * 0.20) * (0.42 + 0.78 * cracks) * (0.48 + 0.62 * topSpine);
        rockCol += sunTint * pow(max(terraces * cracks, 0.0001), 2.2) * topSpine * (0.65 + 0.45 * (1.0 - depthT)) * 0.58;
        rockCol += sunTint * smoothstep(0.18, -0.88, xNorm) * (1.0 - topSpine * 0.45) * (0.34 + 0.16 * wGold);
        float dRoot = length((cUv - vec2(uTreeRect.x, uTreeRect.y + 0.02)) * vec2(aspect, 1.85));
        rockCol += vec3(1.0, 0.74, 0.80) * exp(-dRoot * 4.2) * (0.14 + curBloom * 0.24 + qiSurge * 0.26);
        rockCol *= (1.0 - exp(-dRoot * 9.5) * 0.56);
        rockCol += vec3(0.92, 0.88, 0.86) * exp(min(distRock, 0.0) * 38.0) * 0.18;
        col = mix(col, rockCol, rockMask);
      }

      vec2 localTree = vec2((cUv.x - (uTreeRect.x - uTreeRect.z * 0.50)) / max(uTreeRect.z, 0.01), (cUv.y - (uTreeRect.y - uTreeRect.w * 0.77)) / max(uTreeRect.w, 0.01));
      float swayF = pow(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 1.55);
      float breeze = (sin(t * 1.35 * windPower + localTree.x * 5.0 + localTree.y * 3.0) * 0.009 + sin(t * 2.5 * windPower + localTree.x * 9.0) * 0.0035) * swayF * windPower;
      vec2 treeUv = vec2(localTree.x + breeze, localTree.y + abs(breeze) * 0.18);
      float inB = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      vec2 safeTreeUv = clamp(treeUv, 0.0, 1.0);

      vec4 woodSamp = texture(uWoodTex, safeTreeUv);
      vec4 blosSamp = texture(uBlossomTex, safeTreeUv);
      vec4 qiMap = texture(uQiBloomTex, safeTreeUv);

      col += mix(vec3(1.0, 0.72, 0.80), sunTint, 0.45) * exp(-length((cUv - vec2(uTreeRect.x, uTreeRect.y - uTreeRect.w * 0.40)) * vec2(aspect, 1.15)) * 3.8) * (0.08 + curBloom * 0.18 + qiSurge * 0.22);

      float isLowerRoot = smoothstep(0.78, 0.85, treeUv.y);
      float rootRockClamp = mix(1.0, rockMask, isLowerRoot);
      float woodA = woodSamp.a * inB * rootRockClamp;
      float qiVein = smoothstep(0.08, 0.92, qiMap.g) * inB * rootRockClamp;
      float qiDist = qiMap.b;

      float rel1 = qiPulse - qiDist;
      float wave1 = (exp(-sq(rel1 / 0.085)) * 0.85 + exp(-max(rel1, 0.0) * 4.8) * smoothstep(-0.07, 0.02, rel1) * 0.68) * sin(clamp(qiPulse, 0.0, 1.0) * 3.14159);
      float qP2 = fract(qiPulse + 0.5);
      float rel2 = qP2 - qiDist;
      float wave2 = (exp(-sq(rel2 / 0.095)) * 0.58 + exp(-max(rel2, 0.0) * 4.4) * smoothstep(-0.08, 0.02, rel2) * 0.46) * sin(qP2 * 3.14159);
      float livingShimmer = (0.14 + 0.08 * sin(t * 1.9 - qiDist * 10.0)) * (0.35 + curBloom * 0.65);
      float qiEnergy = qiVein * (wave1 + wave2 + livingShimmer) * (0.76 + qiSurge * 1.18);

      if (woodA > 0.004) {
        vec3 wCol = woodSamp.rgb * (1.05 + 0.18 * wSpring);
        float wLum = dot(wCol, vec3(0.3, 0.6, 0.1));
        wCol += sunTint * smoothstep(0.64, 0.12, treeUv.x) * (0.45 + wLum) * (0.28 + 0.14 * wGold);
        wCol += mix(vec3(1.0, 0.72, 0.82), vec3(1.0, 0.96, 0.72), clamp(qiEnergy * 1.15, 0.0, 1.0)) * qiEnergy * 1.15;
        col = mix(col, wCol, woodA);
      }
      col += vec3(1.0, 0.86, 0.74) * qiEnergy * 0.16;

      float bloomOrder = qiMap.r;
      float bloomFront = curBloom * 1.18 - 0.04;
      float openFactor = smoothstep(bloomOrder - 0.16, bloomOrder + 0.08, bloomFront);
      float freshlyOpening = exp(-sq((bloomFront - bloomOrder) / 0.11)) * smoothstep(0.02, 0.20, curBloom) * smoothstep(0.99, 0.88, curBloom);
      float blosA = blosSamp.a * inB * openFactor;

      if (blosA > 0.004) {
        vec3 bCol = blosSamp.rgb * (1.02 + 0.12 * wSpring);
        float bLum = dot(bCol, vec3(0.3, 0.6, 0.1));
        bCol += sunTint * smoothstep(0.76, 0.14, treeUv.x) * smoothstep(0.24, 0.95, bLum) * (0.26 + 0.18 * wGold);
        bCol += vec3(1.0, 0.92, 0.70) * freshlyOpening * 0.88;
        bCol += vec3(1.0, 0.84, 0.90) * qiSurge * 0.20 * bLum;
        col = mix(col, bCol, blosA);
      }

      col += sunTint * exp(-distSun * 2.2) * 0.08;
      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      float vig = 1.0 - dot((uv - 0.5) * 1.08, (uv - 0.5) * 1.08) * 0.26;
      fragColor = vec4(clamp(col * clamp(vig, 0.68, 1.0), 0.0, 1.0), 1.0);
    }`;

  const GLSL_VS_PART = `#version 300 es
    uniform vec4 uResTime;
    uniform vec4 uPtrWind;
    uniform vec4 uTreeRect;
    uniform vec4 uBloomSun;
    out vec2 vLocal;
    out vec4 vMeta;
    out vec2 vDepthBlur;
    float hash11(float p) { float x = fract(p * 0.1031); x *= x + 33.33; return fract(x * (x + x)); }
    void main() {
      int vid = gl_VertexID;
      vec2 c = (vid == 0) ? vec2(-1.0, -1.0) : (vid == 1) ? vec2(1.0, -1.0) : (vid == 2) ? vec2(-1.0, 1.0)
             : (vid == 3) ? vec2(-1.0, 1.0)  : (vid == 4) ? vec2(1.0, -1.0) : vec2(1.0, 1.0);
      float fid = float(gl_InstanceID);
      float t = uResTime.z, wind = uPtrWind.z, qi = uPtrWind.w, curBloom = uBloomSun.x;
      float kind = (fid < 240.0) ? 0.0 : (fid < 410.0) ? 1.0 : (fid < 482.0) ? 2.0 : 3.0;
      float r1 = hash11(fid * 1.17), r2 = hash11(fid * 2.31), r3 = hash11(fid * 3.73), r4 = hash11(fid * 5.19);
      float dpiScale = clamp(uResTime.y / 540.0, 1.05, 2.70);
      float px, py, sz, flip, baseA;
      float zDepth = 1.0, blurAmt = 0.0;

      if (kind < 0.5) {
        float wF = 0.48 + 0.72 * wind;
        float cyc = fract(r1 + t * (0.044 + r2 * 0.048) * wF);
        zDepth = mix(1.08, 0.38, cyc);
        float nearT = clamp((1.16 - zDepth) / 0.82, 0.0, 1.0);
        float startX = (r4 < 0.72) ? (uTreeRect.x + (r2 - 0.52) * uTreeRect.z * 0.80) : -0.05;
        float startY = (r4 < 0.72) ? (uTreeRect.y - (0.22 + r3 * 0.58) * uTreeRect.w) : (0.12 + r3 * 0.68);
        px = startX + cyc * (0.64 + 0.38 * wind) + sin(t * 1.6 + fid + cyc * 6.0) * 0.024 - uPtrWind.x * (0.014 + 0.030 * nearT);
        py = startY + cyc * 0.56 + cos(t * 1.2 + fid) * 0.014 - uPtrWind.y * (0.008 + 0.016 * nearT);
        sz = (5.2 + r3 * 5.4) * dpiScale * (0.72 + 1.15 * nearT);
        flip = 0.28 + 0.72 * abs(cos(t * 2.6 + fid));
        float zFade = smoothstep(1.12, 0.96, zDepth) * smoothstep(0.36, 0.44, zDepth);
        blurAmt = smoothstep(0.48, 0.36, zDepth) * 0.32;
        baseA = 0.88 * zFade * (0.28 + 0.72 * smoothstep(0.10, 0.68, curBloom));
      } else if (kind < 1.5) {
        float cyc = fract(r1 + t * (0.036 + r2 * 0.044) * (1.0 + qi * 0.85));
        px = uTreeRect.x + (r2 - 0.5) * uTreeRect.z * 0.68 + sin(t * 1.1 + fid) * 0.022;
        py = uTreeRect.y + (0.04 - r3 * 0.46) * uTreeRect.w - cyc * 0.40;
        sz = (3.0 + r3 * 4.2) * dpiScale * (1.0 + qi * 0.40);
        flip = 1.0; baseA = 0.78;
      } else if (kind < 2.5) {
        float wF = 0.62 + 0.56 * wind;
        float cyc = fract(r1 + t * (0.14 + r2 * 0.14) * wF);
        zDepth = mix(1.08, 0.06, cyc);
        float persp = 1.0 / max(zDepth, 0.11);
        vec2 worldP = vec2(
          uTreeRect.x + (r2 - 0.50) * uTreeRect.z * 0.68 + cyc * ((r4 - 0.38) * 0.42 * wF) + sin(t * 1.6 + fid) * 0.024,
          uTreeRect.y - (0.24 + r3 * 0.52) * uTreeRect.w + cyc * (0.12 + (r3 - 0.35) * 0.24) + cos(t * 1.2 + fid) * 0.018
        );
        vec2 pivot = vec2(0.50, 0.44);
        vec2 proj = pivot + (worldP - pivot) * (0.62 + 0.52 * persp);
        px = proj.x - uPtrWind.x * 0.036 * persp;
        py = proj.y - uPtrWind.y * 0.022 * persp;
        sz = (6.4 + r3 * 5.2) * dpiScale * (0.68 + 0.82 * persp);
        flip = 0.28 + 0.72 * abs(cos(t * 2.3 + fid));
        float zFade = smoothstep(1.10, 0.86, zDepth) * smoothstep(0.06, 0.16, zDepth);
        blurAmt = smoothstep(0.46, 0.11, zDepth);
        baseA = 0.94 * zFade * (0.28 + 0.72 * smoothstep(0.10, 0.68, curBloom));
      } else {
        px = fract(r1 + t * 0.012 * wind);
        py = r2 * 0.92 + sin(t * 0.8 + fid) * 0.008;
        sz = (1.0 + r3 * 1.5) * dpiScale;
        flip = 1.0; baseA = 0.14;
      }
      float rot = t * (r2 - 0.5) * 3.0 * (0.75 + 0.35 * wind) + fid;
      float cs = cos(rot), sn = sin(rot);
      vec2 sc = vec2(c.x * sz, c.y * sz * ((kind < 0.5 || (kind > 1.5 && kind < 2.5)) ? flip * 0.76 : 1.0));
      vec2 rotP = vec2(sc.x * cs - sc.y * sn, sc.x * sn + sc.y * cs);
      gl_Position = vec4((px * 2.0 - 1.0) + rotP.x * 2.0 / max(uResTime.x, 1.0), (1.0 - py * 2.0) - rotP.y * 2.0 / max(uResTime.y, 1.0), 0.0, 1.0);
      vLocal = c;
      vMeta = vec4(kind, baseA, t * 2.5 + fid, qi);
      vDepthBlur = vec2(zDepth, blurAmt);
    }`;

  const GLSL_FS_PART = `#version 300 es
    precision highp float;
    in vec2 vLocal;
    in vec4 vMeta;
    in vec2 vDepthBlur;
    out vec4 fragColor;
    void main() {
      vec2 p = vLocal;
      float d = length(p);
      if (d > 1.0) discard;
      float kind = vMeta.x, baseA = vMeta.y, ph = vMeta.z, qi = vMeta.w;
      float blurAmt = vDepthBlur.y;
      if (baseA < 0.005) discard;
      if (kind < 0.5 || (kind > 1.5 && kind < 2.5)) {
        vec2 q = vec2(p.x, abs(p.y) - max(0.0, p.x - 0.22) * 0.44);
        float pd = length(vec2(q.x * 0.88, q.y * 1.22));
        if (pd > 0.98) discard;
        float innerEdge = mix(0.46, 0.08, blurAmt);
        float soft = smoothstep(0.98, innerEdge, pd);
        float vein = exp(-abs(p.y) * 9.0) * (1.0 - blurAmt * 0.72) * 0.14;
        vec3 pCol = mix(vec3(0.98, 0.52, 0.74), vec3(1.0, 0.98, 0.96), clamp(p.x * 0.58 + 0.54, 0.0, 1.0))
                  + vec3(1.0, 0.92, 0.76) * (vein + blurAmt * 0.16);
        fragColor = vec4(pCol * (1.06 + 0.12 * sin(ph)), soft * baseA * mix(0.95, 0.70, blurAmt));
      } else if (kind < 1.5) {
        float g = exp(-d * d * 4.2) * (0.35 + 0.65 * (0.5 + 0.5 * sin(ph)));
        fragColor = vec4(mix(vec3(1.0, 0.88, 0.72), vec3(1.0, 0.98, 0.88), g) * (1.15 + qi * 0.45), g * baseA);
      } else {
        float tw = 0.30 + 0.70 * (0.5 + 0.5 * sin(ph));
        fragColor = vec4(vec3(1.0, 0.97, 0.90), exp(-d * d * 5.0) * baseA * tw);
      }
    }`;

  // ==========================================================================
  // 5. DUAL-BACKEND MOUNT CONTROLLER (WEBGPU PRIMARY -> WEBGL2 AUTO-FALLBACK)
  // ==========================================================================
  function mount(opts) {
    const o = opts || {};
    const stage = o.stage || document.body;
    const canvas = o.canvas || o.bgCanvas;
    if (!canvas) {
      return {
        setBloomProgress: function () {},
        triggerQiSurge: function () {},
        setStormEnabled: function () {},
        triggerLightning: function () {},
        setMood: function () {},
        setAutoCycle: function () {},
        destroy: function () {}
      };
    }

    const hasManualBloom = typeof o.initialBloom === 'number';
    const state = {
      disposed: false,
      rafId: null,
      W: Math.max(320, stage.clientWidth || window.innerWidth || 1280),
      H: Math.max(480, stage.clientHeight || window.innerHeight || 720),
      DPR: Math.min(window.devicePixelRatio || 1, 2),
      ptrTargetX: 0,
      ptrTargetY: 0,
      ptrX: 0,
      ptrY: 0,
      windPower: typeof o.windPower === 'number' ? o.windPower : 0.9,
      qiSurge: 0.35,
      curBloom: hasManualBloom ? Math.max(0.05, Math.min(1.0, o.initialBloom)) : 0.28,
      targetBloom: hasManualBloom ? Math.max(0.05, Math.min(1.0, o.initialBloom)) : 1.0,
      autoBloom: !hasManualBloom,
      qiPulsePhase: 0.08,
      autoCycle: o.autoCycle !== false,
      cycleTime: 0.0,
      activeMood: (o.mood && MOOD_PRESETS[o.mood]) ? o.mood : 'first_light',
      wFirst: 1.0,
      wGold: 0.0,
      wSpring: 0.0,
      sunX: 0.22,
      sunY: 0.44,
      rays: 0.85,
      mist: 0.85
    };

    function computeTreeRect() {
      const aspect = state.W / Math.max(1, state.H);
      const isPortrait = aspect < 0.85;
      const treeH = isPortrait ? 0.64 : 0.84;
      const treeW = treeH / Math.max(0.36, aspect);
      return { x: 0.50, y: 0.715, w: treeW, h: treeH };
    }

    function stepSimulation(t, dt) {
      state.ptrX += (state.ptrTargetX - state.ptrX) * (1 - Math.exp(-dt * 3.8));
      state.ptrY += (state.ptrTargetY - state.ptrY) * (1 - Math.exp(-dt * 3.8));
      state.qiSurge += (0.28 - state.qiSurge) * (1 - Math.exp(-dt * 1.25));
      state.qiPulsePhase = (state.qiPulsePhase + dt * (0.20 + state.qiSurge * 0.10)) % 1.0;

      if (state.autoBloom && state.curBloom < 1.0) {
        state.curBloom = Math.min(1.0, state.curBloom + dt * (0.088 + state.qiSurge * 0.04));
      } else {
        state.curBloom += (state.targetBloom - state.curBloom) * (1 - Math.exp(-dt * 2.2));
      }

      // Ultra-smooth C2 Quintic Cycling across Rose Dawn -> Golden Sunrise -> Fresh Spring -> Rose Dawn
      let tW0 = 1.0, tW1 = 0.0, tW2 = 0.0;
      let tSunX = 0.22, tSunY = 0.44, tRays = 0.85, tMist = 0.85;

      if (state.autoCycle) {
        const segDur = 10.5;
        state.cycleTime = (state.cycleTime + dt) % (segDur * 3.0);
        const phase = state.cycleTime / segDur;
        const idx0 = Math.floor(phase) % 3;
        const idx1 = (idx0 + 1) % 3;
        const frac = phase - Math.floor(phase);

        const u = Math.max(0.0, Math.min(1.0, (frac - 0.18) / 0.76));
        const s = u * u * u * (u * (u * 6.0 - 15.0) + 10.0);

        const p0 = MOOD_PRESETS[MOOD_ORDER[idx0]];
        const p1 = MOOD_PRESETS[MOOD_ORDER[idx1]];
        tW0 = p0.weights[0] * (1.0 - s) + p1.weights[0] * s;
        tW1 = p0.weights[1] * (1.0 - s) + p1.weights[1] * s;
        tW2 = p0.weights[2] * (1.0 - s) + p1.weights[2] * s;
        tSunX = p0.sunPos[0] * (1.0 - s) + p1.sunPos[0] * s;
        tSunY = p0.sunPos[1] * (1.0 - s) + p1.sunPos[1] * s;
        tRays = p0.rays * (1.0 - s) + p1.rays * s;
        tMist = p0.mist * (1.0 - s) + p1.mist * s;
      } else {
        const preset = MOOD_PRESETS[state.activeMood] || MOOD_PRESETS.first_light;
        tW0 = preset.weights[0];
        tW1 = preset.weights[1];
        tW2 = preset.weights[2];
        tSunX = preset.sunPos[0];
        tSunY = preset.sunPos[1];
        tRays = preset.rays;
        tMist = preset.mist;
      }

      const mEase = 1 - Math.exp(-dt * 2.2);
      state.wFirst += (tW0 - state.wFirst) * mEase;
      state.wGold += (tW1 - state.wGold) * mEase;
      state.wSpring += (tW2 - state.wSpring) * mEase;
      state.sunX += (tSunX - state.sunX) * mEase;
      state.sunY += (tSunY - state.sunY) * mEase;
      state.rays += (tRays - state.rays) * mEase;
      state.mist += (tMist - state.mist) * mEase;
    }

    const onPointerMove = function (e) {
      if (state.W <= 0 || state.H <= 0) return;
      state.ptrTargetX = (e.clientX / state.W - 0.5) * 2.0;
      state.ptrTargetY = (e.clientY / state.H - 0.5) * 2.0;
    };
    const onTouchMove = function (e) {
      if (e.touches && e.touches[0] && state.W > 0 && state.H > 0) {
        state.ptrTargetX = (e.touches[0].clientX / state.W - 0.5) * 2.0;
        state.ptrTargetY = (e.touches[0].clientY / state.H - 0.5) * 2.0;
      }
    };
    const onPointerLeave = function () {
      state.ptrTargetX = 0;
      state.ptrTargetY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let resizeHandler = null;
    let ro = null;

    function uploadCanvasToWebGPU(device, srcCanvas) {
      const ctx2d = srcCanvas.getContext('2d');
      const pixels = ctx2d.getImageData(0, 0, srcCanvas.width, srcCanvas.height);
      const tex = device.createTexture({
        size: [srcCanvas.width, srcCanvas.height, 1],
        format: 'rgba8unorm',
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
      });
      device.queue.writeTexture(
        { texture: tex },
        pixels.data,
        { bytesPerRow: srcCanvas.width * 4, rowsPerImage: srcCanvas.height },
        [srcCanvas.width, srcCanvas.height, 1]
      );
      return tex;
    }

    async function bootWebGPU(layers) {
      if (!navigator.gpu) return false;
      let adapter = null;
      try { adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); } catch (_) {}
      if (!adapter) { try { adapter = await navigator.gpu.requestAdapter(); } catch (_) {} }
      if (!adapter || state.disposed) return false;

      const device = await adapter.requestDevice();
      if (!device || state.disposed) return false;

      const maxDim = Math.min(2560, (device.limits && device.limits.maxTextureDimension2D) || 2560);
      const format = navigator.gpu.getPreferredCanvasFormat();

      resizeHandler = function () {
        if (state.disposed) return;
        const r = stage.getBoundingClientRect ? stage.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
        state.W = Math.max(320, Math.round(r.width || window.innerWidth || 1280));
        state.H = Math.max(480, Math.round(r.height || window.innerHeight || 720));
        state.DPR = Math.min(window.devicePixelRatio || 1, 2);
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
        }
      };

      const woodTex = uploadCanvasToWebGPU(device, layers.woodCanvas);
      const blossomTex = uploadCanvasToWebGPU(device, layers.blossomCanvas);
      const qiBloomTex = uploadCanvasToWebGPU(device, layers.qiBloomCanvas);
      const linSamp = device.createSampler({ magFilter: 'linear', minFilter: 'linear' });

      const uniformData = new Float32Array(24);
      const uniformBuffer = device.createBuffer({
        size: 96,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
      });

      device.pushErrorScope('validation');
      const worldModule = device.createShaderModule({ code: WGSL_WORLD });
      const worldInfo = await worldModule.getCompilationInfo();
      for (let i = 0; i < worldInfo.messages.length; i++) {
        if (worldInfo.messages[i].type === 'error') {
          await device.popErrorScope();
          return false;
        }
      }
      const worldPipeline = device.createRenderPipeline({
        layout: 'auto',
        vertex: { module: worldModule, entryPoint: 'vs_quad' },
        fragment: { module: worldModule, entryPoint: 'fs_main', targets: [{ format: format }] },
        primitive: { topology: 'triangle-list' }
      });
      const worldErr = await device.popErrorScope();
      if (worldErr || state.disposed) return false;

      let computePipeline = null;
      let particlePipeline = null;
      let computeBindGroup = null;
      let particleBindGroup = null;
      let particleBuffer = null;
      try {
        device.pushErrorScope('validation');
        const cMod = device.createShaderModule({ code: WGSL_COMPUTE_PARTICLES });
        const pMod = device.createShaderModule({ code: WGSL_RENDER_PARTICLES });
        const infos = await Promise.all([cMod.getCompilationInfo(), pMod.getCompilationInfo()]);
        const hasErr = infos[0].messages.some(function (m) { return m.type === 'error'; }) ||
                       infos[1].messages.some(function (m) { return m.type === 'error'; });
        if (!hasErr) {
          computePipeline = device.createComputePipeline({
            layout: 'auto',
            compute: { module: cMod, entryPoint: 'cs_main' }
          });
          particlePipeline = device.createRenderPipeline({
            layout: 'auto',
            vertex: {
              module: pMod,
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
              module: pMod,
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
        const pErr = await device.popErrorScope();
        if (pErr || hasErr) {
          computePipeline = null;
          particlePipeline = null;
        } else {
          const initP = createInitialParticleData(PARTICLE_COUNT);
          particleBuffer = device.createBuffer({
            size: initP.byteLength,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
          });
          device.queue.writeBuffer(particleBuffer, 0, initP);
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

      resizeHandler();
      const context = canvas.getContext('webgpu');
      if (!context || state.disposed) return false;
      context.configure({ device: device, format: format, alphaMode: 'premultiplied' });

      const worldBindGroup = device.createBindGroup({
        layout: worldPipeline.getBindGroupLayout(0),
        entries: [
          { binding: 0, resource: { buffer: uniformBuffer } },
          { binding: 1, resource: woodTex.createView() },
          { binding: 2, resource: blossomTex.createView() },
          { binding: 3, resource: qiBloomTex.createView() },
          { binding: 4, resource: linSamp }
        ]
      });

      window.addEventListener('resize', resizeHandler);
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(resizeHandler);
        ro.observe(stage);
      }

      let lastTs = performance.now();
      function frame(now) {
        if (state.disposed) return;
        state.rafId = requestAnimationFrame(frame);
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
        uniformData[6] = state.windPower;
        uniformData[7] = state.qiSurge;
        uniformData[8] = tr.x;
        uniformData[9] = tr.y;
        uniformData[10] = tr.w;
        uniformData[11] = tr.h;
        uniformData[12] = state.curBloom;
        uniformData[13] = state.qiPulsePhase;
        uniformData[14] = state.sunX;
        uniformData[15] = state.sunY;
        uniformData[16] = state.wFirst;
        uniformData[17] = state.wGold;
        uniformData[18] = state.wSpring;
        uniformData[19] = state.rays;
        uniformData[20] = state.mist;
        uniformData[21] = 0.0;
        uniformData[22] = 0.0;
        uniformData[23] = 0.0;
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
              clearValue: { r: 0.08, g: 0.14, b: 0.28, a: 1.0 }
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

      state.rafId = requestAnimationFrame(frame);
      return true;
    }

    function bootWebGL2(layers) {
      const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
      if (!gl || state.disposed) return false;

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

      function uploadGLTex(unit, srcCanvas) {
        const tex = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, srcCanvas);
        return tex;
      }

      const tWood = uploadGLTex(0, layers.woodCanvas);
      const tBlos = uploadGLTex(1, layers.blossomCanvas);
      const tQi = uploadGLTex(2, layers.qiBloomCanvas);

      const uWResTime = gl.getUniformLocation(progWorld, 'uResTime');
      const uWPtrWind = gl.getUniformLocation(progWorld, 'uPtrWind');
      const uWTreeRect = gl.getUniformLocation(progWorld, 'uTreeRect');
      const uWBloomSun = gl.getUniformLocation(progWorld, 'uBloomSun');
      const uWMoodW = gl.getUniformLocation(progWorld, 'uMoodW');
      const uWExtra = gl.getUniformLocation(progWorld, 'uExtra');
      const uWWood = gl.getUniformLocation(progWorld, 'uWoodTex');
      const uWBlos = gl.getUniformLocation(progWorld, 'uBlossomTex');
      const uWQi = gl.getUniformLocation(progWorld, 'uQiBloomTex');

      const uPResTime = gl.getUniformLocation(progPart, 'uResTime');
      const uPPtrWind = gl.getUniformLocation(progPart, 'uPtrWind');
      const uPTreeRect = gl.getUniformLocation(progPart, 'uTreeRect');
      const uPBloomSun = gl.getUniformLocation(progPart, 'uBloomSun');

      resizeHandler = function () {
        if (state.disposed) return;
        const r = stage.getBoundingClientRect ? stage.getBoundingClientRect() : { width: window.innerWidth, height: window.innerHeight };
        state.W = Math.max(320, Math.round(r.width || window.innerWidth || 1280));
        state.H = Math.max(480, Math.round(r.height || window.innerHeight || 720));
        state.DPR = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(state.W * state.DPR);
        canvas.height = Math.round(state.H * state.DPR);
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      resizeHandler();
      window.addEventListener('resize', resizeHandler);
      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(resizeHandler);
        ro.observe(stage);
      }

      let lastTs = performance.now();
      function renderGL(now) {
        if (state.disposed) return;
        state.rafId = requestAnimationFrame(renderGL);
        if (document.hidden || canvas.width <= 0 || canvas.height <= 0) return;

        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) * 0.001));
        lastTs = now;
        const t = now * 0.001;
        stepSimulation(t, dt);

        const tr = computeTreeRect();

        gl.disable(gl.BLEND);
        gl.useProgram(progWorld);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tWood); gl.uniform1i(uWWood, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tBlos); gl.uniform1i(uWBlos, 1);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tQi); gl.uniform1i(uWQi, 2);
        gl.uniform4f(uWResTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(uWPtrWind, state.ptrX, state.ptrY, state.windPower, state.qiSurge);
        gl.uniform4f(uWTreeRect, tr.x, tr.y, tr.w, tr.h);
        gl.uniform4f(uWBloomSun, state.curBloom, state.qiPulsePhase, state.sunX, state.sunY);
        gl.uniform4f(uWMoodW, state.wFirst, state.wGold, state.wSpring, state.rays);
        gl.uniform4f(uWExtra, state.mist, 0.0, 0.0, 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progPart);
        gl.uniform4f(uPResTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(uPPtrWind, state.ptrX, state.ptrY, state.windPower, state.qiSurge);
        gl.uniform4f(uPTreeRect, tr.x, tr.y, tr.w, tr.h);
        gl.uniform4f(uPBloomSun, state.curBloom, state.qiPulsePhase, state.sunX, state.sunY);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, 1400);
      }

      state.rafId = requestAnimationFrame(renderGL);
      return true;
    }

    (async function boot() {
      try {
        const layers = buildDawnTreeLayers();
        if (state.disposed) return;
        try {
          const okGpu = await bootWebGPU(layers);
          if (okGpu || state.disposed) return;
        } catch (_) {}
        try {
          bootWebGL2(layers);
        } catch (_) {}
      } catch (err) {
        console.warn('RJCLOUD_HERO_PEACH boot warning:', err);
      }
    })();

    return {
      setBloomProgress: function (ratio) {
        state.autoBloom = false;
        state.targetBloom = Math.max(0.05, Math.min(1.0, Number(ratio) || 0.05));
      },
      triggerQiSurge: function () {
        state.qiSurge = 1.65;
      },
      setStormEnabled: function () {},
      triggerLightning: function () {
        state.qiSurge = 1.45;
      },
      setMood: function (moodKey) {
        if (MOOD_PRESETS[moodKey]) {
          state.autoCycle = false;
          state.activeMood = moodKey;
        }
      },
      setAutoCycle: function (enabled) {
        state.autoCycle = Boolean(enabled);
      },
      destroy: function () {
        state.disposed = true;
        if (state.rafId) cancelAnimationFrame(state.rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('pointerleave', onPointerLeave);
        if (resizeHandler) window.removeEventListener('resize', resizeHandler);
        if (ro) {
          try { ro.disconnect(); } catch (_) {}
        }
      }
    };
  }

  global.RJCLOUD_HERO_PEACH = {
    version: '2027.38-new-beginning-dawn-3d-petals-webgpu',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
