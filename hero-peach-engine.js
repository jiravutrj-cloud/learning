/* ============================================================================
 * organ cloud 2.0 — Seaward Promontory Peach Sanctuary Dual-Backend GPU Engine
 * File: hero-peach-engine.js (Zero-Build Standalone GitHub Production Module)
 * Version: 2027.37-monumental-peach-3d-petals-webgpu
 * Public Exports: window.RJCLOUD_HERO_PEACH
 *
 * Dual-Backend Architecture (Zero Blank Screen Guarantee):
 * 1. PRIMARY:  Native WebGPU (WGSL Compute Shader 4,096 GPU Particles +
 *              Expanded Basalt Promontory, Monumental 9-Bough Ancient Peach Tree,
 *              8 Sinuous Cliff-Hugging Roots, Analytical Liquid-Silk Spirit Qi,
 *              Progressive Blossom Bloom, Heart-Notched Wind-Blown Petals,
 *              Left Crescent Moon, Rose-Lit Storm Clouds, Forked Lightning &
 *              Shooting Stars — Clean Horizon, No Crystal Palace, No Cranes)
 * 2. FALLBACK: WebGL2 (GLSL ES 3.0 Identical Visuals if WebGPU is unavailable)
 * ============================================================================ */

(function (global) {
  'use strict';

  const PARTICLE_COUNT = 4096;
  let cachedTreeLayers = null;

  // ==========================================================================
  // 1. PROCEDURAL 1024x1024 MONUMENTAL 9-BOUGH PEACH TREE + CURVING ROOTS +
  //    ANALYTICAL SILK SPIRIT QI & PROGRESSIVE BLOOM TEXTURE ATLASES
  // ==========================================================================
  function buildTreeLayers() {
    if (cachedTreeLayers) return cachedTreeLayers;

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
      cachedTreeLayers = { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
      return cachedTreeLayers;
    }

    let seed = 202736;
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

    // Continuous float buffers for analytical liquid-silk Qi veins & progressive bloom map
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
            if (clampedOrd < bloomOrdData[idx]) {
              bloomOrdData[idx] = clampedOrd;
            }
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
        g.addColorStop(0, '#301d35');
        g.addColorStop(0.45, '#191022');
        g.addColorStop(1, '#0d0814');
      } else {
        g.addColorStop(0, '#442848');
        g.addColorStop(0.38, '#21142b');
        g.addColorStop(0.75, '#110a1a');
        g.addColorStop(1, '#2b1833');
      }
      wc.fillStyle = g;
      wc.fill();

      if (detailed && w0 > 4.5) {
        wc.clip();
        wc.lineCap = 'round';
        for (let f = 0; f < 5; f++) {
          const tOff = f / 4;
          wc.strokeStyle = f === 0
            ? (isRoot ? 'rgba(218, 174, 194, 0.24)' : 'rgba(202, 232, 255, 0.26)')
            : f === 4
              ? 'rgba(248, 180, 206, 0.18)'
              : 'rgba(6, 3, 12, 0.34)';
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
      bg.addColorStop(0, '#fbcfe8');
      bg.addColorStop(0.6, '#db2777');
      bg.addColorStop(1, '#581c43');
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
          g.addColorStop(0, 'rgba(40, 12, 36, 0.90)');
          g.addColorStop(0.58, 'rgba(22, 8, 28, 0.50)');
          g.addColorStop(1, 'rgba(10, 5, 18, 0)');
          bc.fillStyle = g;
          bc.beginPath(); bc.arc(px, py, r2, 0, Math.PI * 2); bc.fill();
        }
        return;
      }

      const halo = bc.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.18);
      halo.addColorStop(0, mode === 'mid' ? 'rgba(219, 39, 119, 0.26)' : 'rgba(255, 240, 248, 0.40)');
      halo.addColorStop(0.55, mode === 'mid' ? 'rgba(157, 23, 77, 0.09)' : 'rgba(249, 168, 212, 0.16)');
      halo.addColorStop(1, 'rgba(244, 114, 182, 0)');
      bc.fillStyle = halo;
      bc.beginPath(); bc.arc(cx, cy, rad * 1.18, 0, Math.PI * 2); bc.fill();

      const flowers = mode === 'hero' ? 4 : 6;
      for (let f = 0; f < flowers; f++) {
        const fx = cx + (rng() - 0.5) * rad * 1.08;
        const fy = cy + (rng() - 0.5) * rad * 0.86;
        const fs = (rad / 40) * (0.72 + rng() * 0.44);
        const rot = rng() * Math.PI * 2;

        if (mode === 'mid' && rng() > 0.64) {
          bc.save(); bc.translate(fx, fy); bc.rotate(rot + 1.2);
          const lg = bc.createLinearGradient(0, 0, 17 * fs, 0);
          lg.addColorStop(0, '#143028');
          lg.addColorStop(0.65, '#255647');
          lg.addColorStop(1, '#5eead4');
          bc.fillStyle = lg;
          bc.beginPath();
          bc.moveTo(2 * fs, 0);
          bc.quadraticCurveTo(9 * fs, -3.8 * fs, 17 * fs, 0);
          bc.quadraticCurveTo(9 * fs, 3.8 * fs, 2 * fs, 0);
          bc.fill();
          bc.restore();
        }

        for (let p = 0; p < 5; p++) {
          const ang = rot + (p * Math.PI * 2) / 5;
          bc.save(); bc.translate(fx, fy); bc.rotate(ang);
          const pg = bc.createRadialGradient(3 * fs, 0, 0.5 * fs, 9 * fs, 0, 13.5 * fs);
          if (mode === 'sss') {
            pg.addColorStop(0, '#fff7ed');
            pg.addColorStop(0.35, '#ffe4e6');
            pg.addColorStop(0.75, '#fbcfe8');
            pg.addColorStop(1, 'rgba(244, 114, 182, 0.88)');
          } else if (mode === 'light' || mode === 'hero') {
            pg.addColorStop(0, '#be185d');
            pg.addColorStop(0.22, '#f9a8d4');
            pg.addColorStop(0.68, '#ffffff');
            pg.addColorStop(1, '#fbcfe8');
          } else {
            pg.addColorStop(0, '#70143b');
            pg.addColorStop(0.28, '#db2777');
            pg.addColorStop(0.72, '#f9a8d4');
            pg.addColorStop(1, '#fce7f3');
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

        bc.fillStyle = '#9d174d';
        bc.beginPath(); bc.arc(fx, fy, 2.3 * fs, 0, Math.PI * 2); bc.fill();
        for (let s = 0; s < 7; s++) {
          const sa = rot + (s * Math.PI * 2) / 7;
          const sl = (4.5 + (s % 2) * 1.3) * fs;
          const sx = fx + Math.cos(sa) * sl;
          const sy = fy + Math.sin(sa) * sl;
          bc.strokeStyle = 'rgba(255, 244, 248, 0.70)';
          bc.lineWidth = 0.65 * fs;
          bc.beginPath(); bc.moveTo(fx, fy); bc.lineTo(sx, sy); bc.stroke();
          bc.fillStyle = '#fef08a';
          bc.beginPath(); bc.arc(sx, sy, 0.95 * fs, 0, Math.PI * 2); bc.fill();
        }
      }
    }

    // --- A. GRAND ANCIENT TRUNK & 8 SINUOUS CLIFF-HUGGING CURVING ROOTS ---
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

    // --- B. 9 MAJESTIC WIDE-SPREADING PRIMARY BOUGHS (MONUMENTAL CROWN) ---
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

    // Ground contact AO shadow directly beneath trunk collar & curving roots
    const aoG = wc.createRadialGradient(rx + 0.02 * sc, ry + 26, 8, rx + 0.02 * sc, ry + 34, sc * 0.56);
    aoG.addColorStop(0, 'rgba(3, 2, 8, 0.92)');
    aoG.addColorStop(0.55, 'rgba(6, 4, 14, 0.44)');
    aoG.addColorStop(1, 'rgba(6, 4, 14, 0)');
    wc.save();
    wc.translate(rx + 0.02 * sc, ry + 30);
    wc.scale(1, 0.34);
    wc.fillStyle = aoG;
    wc.beginPath(); wc.arc(0, 0, sc * 0.56, 0, Math.PI * 2); wc.fill();
    wc.restore();

    // Paint Roots + Trunk + 9 Boughs + Twigs & Stamp Analytical Liquid-Silk Qi Paths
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

    // Paint Lush 3-Layer Progressive Blossoms (Back Shadow -> Mid Rose + Leaves -> Moonlit/SSS Hero Crown)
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

    // Bake analytical Qi & Bloom float arrays into RGBA8 qiBloomCanvas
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

    // Soft outer radial feather so texture borders can NEVER clip visibly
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

    cachedTreeLayers = { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
    return cachedTreeLayers;
  }

  // ==========================================================================
  // 2. INITIALIZE 4,096 CINEMA-BALANCED GPU PARTICLES
  //    - 260 sweeping mid-air heart-notched 3D peach petals (with Z-depth)
  //    - 180 rising golden-rose Spirit Qi embers around curving roots & crown
  //    - 72 HERO 3D "Fly-Out-of-Screen" close-pass petals soaring past lens!
  //    - 3,584 delicate atmospheric moonlit dust motes
  // ==========================================================================
  function createInitialParticleData(count) {
    const data = new Float32Array(count * 12);
    let s = 902037;
    const r = function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const o = i * 12;
      let kind = 3.0;
      if (i < 260) kind = 0.0;
      else if (i < 440) kind = 1.0;
      else if (i < 512) kind = 2.0;

      if (kind === 0.0) {
        data[o + 0] = r();
        data[o + 1] = r();
        data[o + 2] = 0.42 + r() * 0.66;
        data[o + 3] = 5.4 + r() * 5.6;
      } else if (kind === 1.0) {
        data[o + 0] = 0.50 + (r() - 0.5) * 0.40;
        data[o + 1] = 0.30 + r() * 0.46;
        data[o + 2] = r();
        data[o + 3] = 3.2 + r() * 4.6;
      } else if (kind === 2.0) {
        // Hero 3D "Fly-Out-of-Screen" petals seeded continuously along 3D depth Z [0.08..1.08]
        data[o + 0] = 0.50 + (r() - 0.5) * 0.56;
        data[o + 1] = 0.42 + (r() - 0.5) * 0.36;
        data[o + 2] = 0.08 + r() * 1.00;
        data[o + 3] = 6.6 + r() * 5.4;
      } else {
        data[o + 0] = r();
        data[o + 1] = r();
        data[o + 2] = r();
        data[o + 3] = 1.0 + r() * 1.6;
      }

      data[o + 4] = kind === 1.0
        ? ((r() - 0.5) * 0.016)
        : (kind === 2.0 ? ((r() - 0.42) * 0.15) : -(0.038 + r() * 0.058));
      data[o + 5] = kind === 1.0
        ? -(0.022 + r() * 0.040)
        : (kind === 2.0 ? (0.018 + (r() - 0.35) * 0.075) : (0.020 + r() * 0.038));
      data[o + 6] = r() * Math.PI * 2;
      data[o + 7] = r() * Math.PI * 2;

      data[o + 8] = kind;
      data[o + 9] = r() * 100.0;
      if (kind === 0.0) data[o + 10] = 0.74 + r() * 0.24;
      else if (kind === 1.0) data[o + 10] = 0.54 + r() * 0.42;
      else if (kind === 2.0) data[o + 10] = 0.90 + r() * 0.10;
      else data[o + 10] = 0.06 + r() * 0.14;

      data[o + 11] = (r() - 0.5) * 3.4;
    }
    return data;
  }

  // ==========================================================================
  // 3. NATIVE WEBGPU SHADERS (STRICT WGSL — CLEAN HORIZON, NO PALACE, NO CRANES)
  // ==========================================================================
  const WGSL_WORLD = /* wgsl */`
    struct Uniforms {
      res_time: vec4<f32>,
      ptr_env: vec4<f32>,
      fx_ctrl: vec4<f32>,
      tree_rect: vec4<f32>,
      bloom_ctrl: vec4<f32>,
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

      let curBloom = u.bloom_ctrl.x;
      let qiPulse = u.bloom_ctrl.y;

      let isPortrait = aspect < 0.85;
      let horizon: f32 = 0.57;

      let skyUv = uv + vec2<f32>(ptrX * 0.008, ptrY * 0.004);
      let moonCenter = vec2<f32>(select(0.18, 0.21, isPortrait), select(0.18, 0.17, isPortrait));
      let toMoon = (skyUv - moonCenter) * vec2<f32>(aspect, 1.0);
      let distMoon = length(toMoon);

      // ---- 1. MOODY ROSE-TWILIGHT NIGHT SKY & STARFIELD + 2 SHOOTING STARS ----
      let skyT = clamp(uv.y / horizon, 0.0, 1.0);
      var col = mix(vec3<f32>(0.014, 0.012, 0.032), vec3<f32>(0.135, 0.088, 0.125), pow(max(skyT, 0.0001), 1.32));
      let horRose = exp(-sq((uv.y - horizon) / 0.11)) * (0.45 + 0.55 * exp(-sq((uv.x - 0.50) * 1.9)));
      col = col + vec3<f32>(0.42, 0.22, 0.28) * horRose * 0.65;

      if (uv.y < horizon + 0.02) {
        let starFade = sstep(horizon + 0.01, horizon * 0.16, uv.y);
        let grid1 = skyUv * vec2<f32>(165.0 * aspect, 165.0);
        let id1 = floor(grid1);
        let f1 = fract(grid1) - vec2<f32>(0.5);
        let rnd1 = hash21(id1);
        if (rnd1 > 0.960) {
          let tw = 0.45 + 0.55 * sin(t * (1.8 + rnd1 * 4.0) + rnd1 * 62.0);
          let core = sstep(0.19, 0.01, length(f1)) * tw * starFade;
          let sCol = mix(vec3<f32>(0.78, 0.90, 1.0), vec3<f32>(1.0, 0.93, 0.85), fract(rnd1 * 37.0));
          col = col + sCol * core * 1.25;
        }

        // Shooting Star 1
        let cyc1 = fract(t * 0.13);
        if (cyc1 < 0.18) {
          let uS = cyc1 / 0.18;
          let head = vec2<f32>(0.86, 0.07) + vec2<f32>(-0.30, 0.14) * uS;
          let tail = vec2<f32>(0.86, 0.07) + vec2<f32>(-0.30, 0.14) * max(0.0, uS - 0.16);
          let sd = sdSegment((skyUv - head) * vec2<f32>(aspect, 1.0), vec2<f32>(0.0), (tail - head) * vec2<f32>(aspect, 1.0));
          col = col + vec3<f32>(1.0, 0.96, 0.88) * exp(-sd * 400.0) * sin(uS * 3.14159) * 1.15;
        }
        // Shooting Star 2
        let cyc2 = fract(t * 0.10 + 0.48);
        if (cyc2 < 0.16) {
          let uS = cyc2 / 0.16;
          let head = vec2<f32>(0.56, 0.05) + vec2<f32>(-0.24, 0.12) * uS;
          let tail = vec2<f32>(0.56, 0.05) + vec2<f32>(-0.24, 0.12) * max(0.0, uS - 0.15);
          let sd = sdSegment((skyUv - head) * vec2<f32>(aspect, 1.0), vec2<f32>(0.0), (tail - head) * vec2<f32>(aspect, 1.0));
          col = col + vec3<f32>(0.84, 0.94, 1.0) * exp(-sd * 420.0) * sin(uS * 3.14159) * 0.95;
        }
      }

      // ---- 2. LEFT 3D RAY-SPHERE CRESCENT MOON (HARMONIOUS EARTHSHINE + 22° HALO) ----
      let moonR = select(0.058, 0.050, isPortrait);
      let haloRing = exp(-sq((distMoon - moonR * 2.55) / (moonR * 0.44))) * 0.085;
      let moonGlow = exp(-distMoon * 5.0) * 0.42 + exp(-distMoon * 13.5) * 0.48;
      col = col + vec3<f32>(0.76, 0.86, 1.0) * (moonGlow + haloRing);

      if (distMoon < moonR) {
        let localM = toMoon * (1.0 / moonR);
        let mz = sqrt(max(0.0, 1.0 - dot(localM, localM)));
        let nMoon = normalize(vec3<f32>(localM.x, -localM.y, mz));
        let sunDir = normalize(vec3<f32>(0.76, -0.34, -0.54));
        let ndl = dot(nMoon, sunDir);
        let maria = fbm5(localM * 3.4 + vec2<f32>(1.8, 0.7));
        let craters = fbm4(localM * 14.0 + vec2<f32>(5.2, 3.1));
        let albedo = mix(vec3<f32>(0.68, 0.73, 0.82), vec3<f32>(1.0, 0.99, 1.0), sstep(0.28, 0.74, maria)) * (0.92 + 0.12 * craters);
        let litMask = sstep(-0.04, 0.14, ndl);
        let darkSide = mix(col * 0.78, albedo * vec3<f32>(0.20, 0.22, 0.30), 0.34);
        let moonFinal = mix(darkSide, albedo * 1.38, litMask);
        col = mix(col, moonFinal, sstep(moonR, moonR * 0.95, distMoon));
      }

      // ---- 3. DRAMATIC PERSPECTIVE ROSE-LIT STORM CLOUDS + FORKED LIGHTNING ----
      let flashPos = vec2<f32>(flashX, flashY);
      if (stormOn > 0.5 && uv.y < horizon + 0.04) {
        let skyDepth = max(horizon - uv.y + 0.06, 0.06);
        let cPersp = vec2<f32>((skyUv.x - 0.5) * aspect / skyDepth * 0.56 - t * 0.020 * windPower, 0.85 / skyDepth + t * 0.015 * windPower);
        let cBase = fbm5(cPersp * 1.15);
        let cDetail = fbm4(cPersp * 2.55 + vec2<f32>(t * 0.014, -1.6));
        let cDen = cBase * 0.68 + cDetail * 0.32;

        let moonClear = sstep(moonR * 1.45, moonR * 4.4, distMoon);
        let horFade = sstep(horizon + 0.03, horizon - 0.08, uv.y);

        // Luminous dusty-rose / peach rifts glowing between dramatic storm clouds
        let riftMask = sstep(0.32, 0.58, 1.0 - cDen) * horFade * (0.45 + 0.55 * exp(-sq((skyUv.x - 0.48) * 1.65)));
        col = col + vec3<f32>(0.78, 0.44, 0.52) * riftMask * 0.74;

        let cMask = sstep(0.38, 0.76, cDen) * horFade * mix(0.24, 1.0, moonClear);
        let roseRim = sstep(0.62, 0.38, cDen) * 0.62;
        let moonSilver = exp(-distMoon * 2.6) * 0.48;
        var cloudCol = mix(vec3<f32>(0.022, 0.018, 0.034), vec3<f32>(0.155, 0.105, 0.135), cDetail);
        cloudCol = cloudCol + vec3<f32>(0.62, 0.35, 0.42) * roseRim * 0.58;
        cloudCol = cloudCol + vec3<f32>(0.42, 0.58, 0.80) * moonSilver * 0.45;

        let distFlash = length((skyUv - flashPos) * vec2<f32>(aspect, 1.35));
        let cloudLightning = flashAmt * exp(-distFlash * 2.8) * (0.48 + 0.95 * cDetail);
        cloudCol = cloudCol + vec3<f32>(0.84, 0.91, 1.0) * cloudLightning * 1.55;
        col = mix(col, cloudCol, cMask * 0.88);

        if (flashAmt > 0.04 && uv.y > flashY - 0.03 && uv.y < horizon + 0.01) {
          let segU = clamp((uv.y - flashY) / max(horizon - flashY, 0.05), 0.0, 1.0);
          let jag = (fbm4(vec2<f32>(segU * 14.0, t * 2.0 + flashX * 30.0)) - 0.5) * 0.12;
          let boltX = flashX + jag * sin(segU * 3.14159) + segU * 0.025;
          let dMain = abs(skyUv.x - boltX) * aspect;
          let bCore = exp(-dMain * 520.0) * 1.65;
          let bHalo = exp(-dMain * 60.0) * 0.56;
          var bSub: f32 = 0.0;
          if (segU > 0.30) {
            let bu = (segU - 0.30) / 0.70;
            let brX = boltX + bu * 0.10 + (fbm4(vec2<f32>(bu * 10.0, 9.1)) - 0.5) * 0.04;
            let dBr = abs(skyUv.x - brX) * aspect;
            bSub = (exp(-dBr * 680.0) * 0.92 + exp(-dBr * 95.0) * 0.25) * (1.0 - bu * 0.7);
          }
          let boltTotal = (bCore + bHalo + bSub) * flashAmt * sstep(0.0, 0.06, segU);
          col = col + vec3<f32>(0.82, 0.91, 1.0) * boltTotal + vec3<f32>(1.0) * bCore * flashAmt * 0.65;
        }
        col = col + vec3<f32>(0.44, 0.62, 0.96) * flashAmt * exp(-distFlash * 1.8) * 0.26;
      }

      // ---- 4. FULL-HORIZON SEAWARD OCEAN REFLECTING ROSE CLOUDS & LEFT CRESCENT MOON ----
      if (uv.y >= horizon) {
        let waterY = max(uv.y - horizon, 0.0015);
        let zDepth = 0.20 / waterY;
        let wx = (uv.x - 0.5 + ptrX * 0.018) * zDepth * aspect;
        let wz = zDepth;

        let w1 = fbm4(vec2<f32>(wx * 2.4 + t * 0.28 * windPower, wz * 1.3 - t * 0.68 * windPower));
        let w2 = fbm4(vec2<f32>(wx * 5.8 - t * 0.45 * windPower, wz * 2.9 - t * 1.05 * windPower));
        let waveH = w1 * 0.62 + w2 * 0.38;
        let N = normalize(vec3<f32>((w1 - 0.5) * 0.38 + (w2 - 0.5) * 0.24, 1.0, (w2 - 0.5) * 0.30));
        let V = normalize(vec3<f32>((uv.x - 0.5) * aspect, waterY * 2.1, 1.0));
        let fresnel = 0.08 + 0.92 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.4);

        let deepSea = mix(vec3<f32>(0.082, 0.056, 0.088), vec3<f32>(0.012, 0.013, 0.028), pow(max(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.0001), 0.68));
        col = mix(deepSea, vec3<f32>(0.18, 0.12, 0.16) * (0.65 + 0.7 * waveH), fresnel * 0.62);

        // Center-horizon rose cloud reflection sheen
        let centerPath = exp(-sq(((uv.x - 0.50) * aspect) / (0.12 + waterY * 0.72)));
        let glitter = pow(max(clamp(waveH * 1.24 + (0.5 + 0.5 * sin(wx * 20.0 + wz * 11.0 - t * 3.0)) * 0.25, 0.0, 1.0), 0.0001), 4.6);
        col = col + vec3<f32>(0.76, 0.46, 0.54) * centerPath * (0.24 + glitter * 1.10);

        // Silver-blue reflection from left Crescent Moon
        let moonSpread = (uv.x - moonCenter.x * 0.95 + ptrX * 0.012) * aspect;
        let moonPath = exp(-sq(moonSpread / (0.045 + waterY * 0.42)));
        col = col + vec3<f32>(0.84, 0.92, 1.0) * moonPath * (0.18 + glitter * 1.35);

        let flashRefl = exp(-sq(((uv.x - flashX) * aspect) / (0.14 + waterY * 0.6))) * flashAmt * (0.35 + glitter * 0.95);
        col = col + vec3<f32>(0.78, 0.90, 1.0) * flashRefl * 0.75;

        let treeRefl = exp(-sq((uv.x - u.tree_rect.x) * 4.2)) * exp(-waterY * 4.8);
        col = col + vec3<f32>(0.96, 0.54, 0.74) * treeRefl * (0.08 + curBloom * 0.16 + qiSurge * 0.16);
      }

      // Soft horizon sea mist blending sky and ocean seamlessly
      let horMist = exp(-sq((uv.y - horizon) / 0.055)) * fbm4(vec2<f32>(uv.x * aspect * 2.2 - t * 0.026 * windPower, uv.y * 5.0));
      col = mix(col, vec3<f32>(0.34, 0.24, 0.30), horMist * 0.24);

      // ---- 5. BROAD EXPANDED BASALT PROMONTORY (WIDE ROCK PLATEAU GROUNDING ALL 8 CURVING ROOTS!) ----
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

      // Crashing White-Rose Surf along BOTH flanks of the wide basalt headland
      if (cUv.y >= horizon && distRock > -0.010) {
        let foamBand = exp(-max(distRock, 0.0) * select(20.0, 14.0, isPortrait)) * sstep(tipY - 0.03, tipY + 0.06, cUv.y);
        let foamN1 = fbm5(vec2<f32>(cUv.x * 16.0 * aspect, cUv.y * 22.0 - t * 0.85 * windPower));
        let foamN2 = fbm4(vec2<f32>(cUv.x * 32.0 * aspect + t * 0.45, cUv.y * 34.0 + t * 0.4));
        let surfPulse = 0.55 + 0.45 * sin(t * 2.2 - distRock * 34.0 + foamN1 * 4.5);
        let lacy = sstep(0.30, 0.72, foamN1 * 0.65 + foamN2 * 0.45) * foamBand * surfPulse;
        let foamCol = mix(vec3<f32>(0.88, 0.78, 0.82), vec3<f32>(0.98, 0.94, 0.96), foamN2);
        col = mix(col, foamCol, clamp(lacy * 0.86, 0.0, 0.88));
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
        var rockCol = mix(vec3<f32>(0.018, 0.013, 0.024), vec3<f32>(0.088, 0.062, 0.076), terraces * 0.82 + microGrain * 0.18);
        rockCol = rockCol * (0.36 + 0.84 * cracks) * (0.44 + 0.66 * topSpine);

        let wetGlint = pow(max(terraces * cracks, 0.0001), 2.3) * topSpine * (0.65 + 0.45 * (1.0 - depthT));
        rockCol = rockCol + vec3<f32>(0.76, 0.48, 0.56) * wetGlint * 0.64;

        let leftFlank = sstep(0.15, -0.88, xNorm) * (1.0 - topSpine * 0.5);
        rockCol = rockCol + vec3<f32>(0.42, 0.56, 0.78) * leftFlank * (0.22 + flashAmt * 0.55);

        let dRoot = length((cUv - vec2<f32>(u.tree_rect.x, u.tree_rect.y + 0.02)) * vec2<f32>(aspect, 1.85));
        let bloomGlow = 0.16 + curBloom * 0.28 + qiSurge * 0.30;
        rockCol = rockCol + vec3<f32>(0.96, 0.56, 0.74) * exp(-dRoot * 4.2) * bloomGlow;
        rockCol = rockCol * (1.0 - exp(-dRoot * 9.5) * 0.72);

        let edgeSpray = exp(min(distRock, 0.0) * 38.0) * 0.14;
        rockCol = rockCol + vec3<f32>(0.68, 0.60, 0.66) * edgeSpray;

        col = mix(col, rockCol, rockMask);
      }

      // ---- 6. MONUMENTAL 9-BOUGH ANCIENT PEACH TREE: GROUNDED ROOTS + SILK QI + PROGRESSIVE BLOOM ----
      let tRect = u.tree_rect;
      let localTree = vec2<f32>(
        (cUv.x - (tRect.x - tRect.z * 0.50)) / max(tRect.z, 0.01),
        (cUv.y - (tRect.y - tRect.w * 0.77)) / max(tRect.w, 0.01)
      );

      // Roots (localTree.y >= 0.77) stay 100% locked onto solid basalt; upper crown sways gently with wind
      let swayFactor = pow(max(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 0.0001), 1.55);
      let breeze = (sin(t * 1.45 * windPower + localTree.x * 5.2 + localTree.y * 3.0) * 0.0095
                  + sin(t * 2.7 * windPower + localTree.x * 9.2) * 0.0038) * swayFactor * windPower;
      let treeUv = vec2<f32>(localTree.x + breeze, localTree.y + abs(breeze) * 0.20);
      let inTreeBounds = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      let safeTreeUv = clamp(treeUv, vec2<f32>(0.0), vec2<f32>(1.0));

      let woodSamp = textureSampleLevel(woodTex, linSamp, safeTreeUv, 0.0);
      let blosSamp = textureSampleLevel(blossomTex, linSamp, safeTreeUv, 0.0);
      let qiMap = textureSampleLevel(qiBloomTex, linSamp, safeTreeUv, 0.0);

      let crownPos = vec2<f32>(tRect.x, tRect.y - tRect.w * 0.40);
      let dCrown = length((cUv - crownPos) * vec2<f32>(aspect, 1.15));
      col = col + vec3<f32>(0.94, 0.48, 0.72) * exp(-dCrown * 3.8) * (0.08 + curBloom * 0.22 + qiSurge * 0.24 + flashAmt * 0.12);

      // A. Wood + Curving Roots + Analytical Ultra-Smooth Liquid-Silk Spirit Qi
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
      let qiEnergy = qiVein * (wave1 + wave2 + livingShimmer) * (0.78 + qiSurge * 1.20);

      if (woodA > 0.004) {
        var wCol = woodSamp.rgb;
        let wLum = dot(wCol, vec3<f32>(0.3, 0.6, 0.1));
        let leftRim = sstep(0.62, 0.14, treeUv.x) * (0.4 + wLum);
        wCol = wCol + vec3<f32>(0.80, 0.90, 1.0) * leftRim * (0.14 + flashAmt * 0.52);
        let qiCol = mix(vec3<f32>(0.98, 0.54, 0.78), vec3<f32>(1.0, 0.95, 0.72), clamp(qiEnergy * 1.15, 0.0, 1.0));
        wCol = wCol + qiCol * qiEnergy * 1.25;
        col = mix(col, wCol, woodA);
      }
      col = col + vec3<f32>(1.0, 0.72, 0.84) * qiEnergy * 0.18;

      // B. Progressive Blossoms Awakened by Spirit Qi (0% -> 100% Lush Canopy)
      let bloomOrder = qiMap.r;
      let bloomFront = curBloom * 1.18 - 0.04;
      let openFactor = sstep(bloomOrder - 0.16, bloomOrder + 0.08, bloomFront);
      let freshlyOpening = exp(-sq((bloomFront - bloomOrder) / 0.11)) * sstep(0.02, 0.20, curBloom) * sstep(0.99, 0.88, curBloom);
      let blosA = blosSamp.a * inTreeBounds * openFactor;

      if (blosA > 0.004) {
        var bCol = blosSamp.rgb;
        let bLum = dot(bCol, vec3<f32>(0.3, 0.6, 0.1));
        let leftRim = sstep(0.66, 0.14, treeUv.x) * sstep(0.30, 0.95, bLum);
        bCol = bCol + vec3<f32>(0.84, 0.92, 1.0) * leftRim * (0.16 + flashAmt * 0.55);
        bCol = bCol + vec3<f32>(1.0, 0.88, 0.64) * freshlyOpening * 0.92;
        bCol = bCol + vec3<f32>(1.0, 0.78, 0.90) * qiSurge * 0.22 * bLum;
        col = mix(col, bCol, blosA);
      }

      // Cinematic ACES Filmic Tone Mapping + Optical Vignette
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
      bloom_ctrl: vec4<f32>,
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

      let gust = 0.85 + 0.35 * sin(t * 0.65 + pt.pos_size.y * 3.0);
      let turbX = sin(t * 1.15 + seed + pt.pos_size.y * 7.5) * 0.014 * wind;
      let turbY = cos(t * 0.92 + seed * 1.3 + pt.pos_size.x * 6.0) * 0.008;

      if (kind < 0.5) {
        let wFactor = 0.48 + 0.72 * wind;
        let flutterX = sin(t * (1.8 + hash11(seed) * 1.4) + seed + pt.pos_size.y * 9.0) * 0.022 * wFactor;
        let liftY = cos(t * (1.3 + hash11(seed + 3.0) * 1.1) + seed * 1.7 + pt.pos_size.x * 7.5) * 0.015 * wFactor;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * wFactor * gust + flutterX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * (0.62 + 0.38 * wind) + liftY) * dt;
        pt.pos_size.z = pt.pos_size.z - (0.045 + hash11(seed * 1.3) * 0.055) * wFactor * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * (0.75 + 0.45 * wind) * dt;
        pt.vel_rot.w = pt.vel_rot.w + (2.8 + hash11(seed) * 2.6) * dt;
        if (pt.pos_size.x < -0.08 || pt.pos_size.y > 1.06 || pt.pos_size.y < -0.06 || pt.pos_size.z < 0.32) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 1.7) - 0.46) * tRect.z * 0.80;
          pt.pos_size.y = tRect.y - (0.24 + hash11(seed * 1.9 + t * 2.3) * 0.56) * tRect.w;
          pt.pos_size.z = 0.84 + hash11(seed * 3.1 + t) * 0.28;
        }
      } else if (kind < 1.5) {
        let boost = 1.0 + qiSurge * 1.35;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x + turbX * 1.3) * dt * boost;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * boost + turbY * 0.6) * dt;
        pt.vel_rot.w = pt.vel_rot.w + 3.2 * dt;
        if (pt.pos_size.y < 0.08 || pt.pos_size.x < -0.05 || pt.pos_size.x > 1.05) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 3.1) - 0.50) * tRect.z * 0.68;
          pt.pos_size.y = tRect.y + (0.04 - hash11(seed * 2.7 + t * 1.3) * 0.48) * tRect.w;
        }
      } else if (kind < 2.5) {
        // HERO 3D "FLY-OUT-OF-SCREEN" PETALS: Detach from crown & soar straight toward the viewer's lens!
        let wF = 0.62 + 0.56 * wind;
        let zSpeed = (0.15 + hash11(seed * 1.43) * 0.16) * wF;
        let swirlX = sin(t * (1.6 + hash11(seed) * 1.1) + seed * 1.9) * 0.028 * wF;
        let swirlY = cos(t * (1.2 + hash11(seed + 4.1) * 0.9) + seed * 1.4) * 0.020 * wF;
        pt.pos_size.z = pt.pos_size.z - zSpeed * dt;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 0.55 * wF * gust + swirlX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * 0.55 * wF + swirlY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * 0.72 * dt;
        pt.vel_rot.w = pt.vel_rot.w + (2.4 + hash11(seed) * 2.0) * dt;
        if (pt.pos_size.z < 0.055) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 2.1) - 0.50) * tRect.z * 0.70;
          pt.pos_size.y = tRect.y - (0.24 + hash11(seed * 1.7 + t * 1.9) * 0.52) * tRect.w;
          pt.pos_size.z = 0.96 + hash11(seed * 2.9 + t) * 0.18;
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
      bloom_ctrl: vec4<f32>,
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
      let dpiScale = clamp(H / 540.0, 1.05, 2.75);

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
        let proj = pivot + (vec2<f32>(px, py) - pivot) * (0.62 + 0.54 * persp);
        px = proj.x - u.ptr_env.x * 0.036 * persp;
        py = proj.y - u.ptr_env.y * 0.022 * persp;
        sz = in.pos_size.w * dpiScale * (0.68 + 0.85 * persp);
        zFade = sstep(1.12, 0.86, z) * sstep(0.06, 0.16, z);
        blurAmt = sstep(0.46, 0.11, z);
      } else if (kind < 0.5) {
        let z = clamp(zDepth, 0.34, 1.16);
        let nearT = clamp((1.16 - z) / 0.82, 0.0, 1.0);
        px = px - u.ptr_env.x * (0.014 + 0.030 * nearT);
        py = py - u.ptr_env.y * (0.008 + 0.016 * nearT);
        sz = in.pos_size.w * dpiScale * (0.72 + 1.15 * nearT);
        zFade = sstep(1.15, 0.96, z) * sstep(0.34, 0.42, z);
        blurAmt = sstep(0.48, 0.34, z) * 0.32;
      } else {
        px = px - u.ptr_env.x * 0.020 * (0.4 + zDepth);
        py = py - u.ptr_env.y * 0.010;
        sz = in.pos_size.w * dpiScale * select(1.0, 1.0 + u.fx_ctrl.y * 0.45, isQi);
      }

      let cs = cos(rot);
      let sn = sin(rot);
      let scaled = vec2<f32>(c.x * sz, c.y * sz * select(1.0, flip * 0.76, isPetalLike));
      let rotated = vec2<f32>(scaled.x * cs - scaled.y * sn, scaled.x * sn + scaled.y * cs);

      let ndcX = (px * 2.0 - 1.0) + (rotated.x * 2.0 / W);
      let ndcY = (1.0 - py * 2.0) - (rotated.y * 2.0 / H);

      let bloomPetalGate = select(1.0, 0.25 + 0.75 * sstep(0.12, 0.72, u.bloom_ctrl.x), isPetalLike);

      var out: VSOut;
      out.pos = vec4<f32>(ndcX, ndcY, 0.0, 1.0);
      out.localUv = c;
      out.kind_alpha_flip_qi = vec4<f32>(kind, in.meta.z * bloomPetalGate * zFade, in.vel_rot.w, u.fx_ctrl.y);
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
        let pCol = mix(vec3<f32>(0.96, 0.48, 0.72), vec3<f32>(1.0, 0.97, 0.99), grad)
                 + vec3<f32>(1.0, 0.90, 0.82) * (vein + blurAmt * 0.14);
        let alphaScale = mix(0.95, 0.68, blurAmt);
        return vec4<f32>(pCol * (1.06 + 0.14 * sin(phase)), soft * baseA * alphaScale);
      } else if (kind < 1.5) {
        let tw = 0.30 + 0.70 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 4.5);
        let qCol = mix(vec3<f32>(1.0, 0.78, 0.90), vec3<f32>(1.0, 0.96, 0.72), glow);
        return vec4<f32>(qCol * (1.2 + qi * 0.55), glow * baseA * tw);
      } else {
        let tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 5.2);
        return vec4<f32>(vec3<f32>(0.82, 0.93, 1.0), glow * baseA * tw);
      }
    }
  `;

  // ==========================================================================
  // 4. WEBGL2 FALLBACK SHADERS (GLSL ES 3.0 — IDENTICAL VISUALS)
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
    uniform vec4 uBloomCtrl;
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
      float curBloom = uBloomCtrl.x, qiPulse = uBloomCtrl.y;
      bool isPortrait = aspect < 0.85;
      float horizon = 0.57;

      vec2 skyUv = uv + vec2(ptrX * 0.008, ptrY * 0.004);
      vec2 moonCenter = vec2(isPortrait ? 0.21 : 0.18, isPortrait ? 0.17 : 0.18);
      vec2 toMoon = (skyUv - moonCenter) * vec2(aspect, 1.0);
      float distMoon = length(toMoon);

      float skyT = clamp(uv.y / horizon, 0.0, 1.0);
      vec3 col = mix(vec3(0.014, 0.012, 0.032), vec3(0.135, 0.088, 0.125), pow(max(skyT, 0.0001), 1.32));
      float horRose = exp(-sq((uv.y - horizon) / 0.11)) * (0.45 + 0.55 * exp(-sq((uv.x - 0.50) * 1.9)));
      col += vec3(0.42, 0.22, 0.28) * horRose * 0.65;

      if (uv.y < horizon + 0.02) {
        float starFade = smoothstep(horizon + 0.01, horizon * 0.16, uv.y);
        vec2 grid1 = skyUv * vec2(165.0 * aspect, 165.0);
        vec2 id1 = floor(grid1), f1 = fract(grid1) - 0.5;
        float rnd1 = hash21(id1);
        if (rnd1 > 0.960) {
          float tw = 0.45 + 0.55 * sin(t * (1.8 + rnd1 * 4.0) + rnd1 * 62.0);
          col += mix(vec3(0.78, 0.90, 1.0), vec3(1.0, 0.93, 0.85), fract(rnd1 * 37.0)) * smoothstep(0.19, 0.01, length(f1)) * tw * starFade * 1.25;
        }
        float cyc1 = fract(t * 0.13);
        if (cyc1 < 0.18) {
          float uS = cyc1 / 0.18;
          vec2 head = vec2(0.86, 0.07) + vec2(-0.30, 0.14) * uS;
          vec2 tail = vec2(0.86, 0.07) + vec2(-0.30, 0.14) * max(0.0, uS - 0.16);
          float sd = sdSegment((skyUv - head) * vec2(aspect, 1.0), vec2(0.0), (tail - head) * vec2(aspect, 1.0));
          col += vec3(1.0, 0.96, 0.88) * exp(-sd * 400.0) * sin(uS * 3.14159) * 1.15;
        }
        float cyc2 = fract(t * 0.10 + 0.48);
        if (cyc2 < 0.16) {
          float uS = cyc2 / 0.16;
          vec2 head = vec2(0.56, 0.05) + vec2(-0.24, 0.12) * uS;
          vec2 tail = vec2(0.56, 0.05) + vec2(-0.24, 0.12) * max(0.0, uS - 0.15);
          float sd = sdSegment((skyUv - head) * vec2(aspect, 1.0), vec2(0.0), (tail - head) * vec2(aspect, 1.0));
          col += vec3(0.84, 0.94, 1.0) * exp(-sd * 420.0) * sin(uS * 3.14159) * 0.95;
        }
      }

      float moonR = isPortrait ? 0.050 : 0.058;
      float haloRing = exp(-sq((distMoon - moonR * 2.55) / (moonR * 0.44))) * 0.085;
      col += vec3(0.76, 0.86, 1.0) * (exp(-distMoon * 5.0) * 0.42 + exp(-distMoon * 13.5) * 0.48 + haloRing);

      if (distMoon < moonR) {
        vec2 lm = toMoon / moonR;
        vec3 nM = normalize(vec3(lm.x, -lm.y, sqrt(max(0.0, 1.0 - dot(lm, lm)))));
        float ndl = dot(nM, normalize(vec3(0.76, -0.34, -0.54)));
        float maria = fbm5(lm * 3.4 + vec2(1.8, 0.7));
        vec3 alb = mix(vec3(0.68, 0.73, 0.82), vec3(1.0, 0.99, 1.0), smoothstep(0.28, 0.74, maria));
        float litMask = smoothstep(-0.04, 0.14, ndl);
        vec3 darkSide = mix(col * 0.78, alb * vec3(0.20, 0.22, 0.30), 0.34);
        col = mix(col, mix(darkSide, alb * 1.38, litMask), smoothstep(moonR, moonR * 0.95, distMoon));
      }

      vec2 flashPos = vec2(flashX, flashY);
      if (stormOn > 0.5 && uv.y < horizon + 0.04) {
        float skyDepth = max(horizon - uv.y + 0.06, 0.06);
        vec2 cPersp = vec2((skyUv.x - 0.5) * aspect / skyDepth * 0.56 - t * 0.020 * windPower, 0.85 / skyDepth + t * 0.015 * windPower);
        float cBase = fbm5(cPersp * 1.15);
        float cDetail = fbm4(cPersp * 2.55 + vec2(t * 0.014, -1.6));
        float cDen = cBase * 0.68 + cDetail * 0.32;
        float moonClear = smoothstep(moonR * 1.45, moonR * 4.4, distMoon);
        float horFade = smoothstep(horizon + 0.03, horizon - 0.08, uv.y);

        float riftMask = smoothstep(0.32, 0.58, 1.0 - cDen) * horFade * (0.45 + 0.55 * exp(-sq((skyUv.x - 0.48) * 1.65)));
        col += vec3(0.78, 0.44, 0.52) * riftMask * 0.74;

        float cMask = smoothstep(0.38, 0.76, cDen) * horFade * mix(0.24, 1.0, moonClear);
        vec3 cloudCol = mix(vec3(0.022, 0.018, 0.034), vec3(0.155, 0.105, 0.135), cDetail);
        cloudCol += vec3(0.62, 0.35, 0.42) * smoothstep(0.62, 0.38, cDen) * 0.36;
        cloudCol += vec3(0.42, 0.58, 0.80) * exp(-distMoon * 2.6) * 0.22;
        float distF = length((skyUv - flashPos) * vec2(aspect, 1.35));
        cloudCol += vec3(0.84, 0.91, 1.0) * flashAmt * exp(-distF * 2.8) * (0.48 + 0.95 * cDetail) * 1.55;
        col = mix(col, cloudCol, cMask * 0.88);

        if (flashAmt > 0.04 && uv.y > flashY - 0.03 && uv.y < horizon + 0.01) {
          float segU = clamp((uv.y - flashY) / max(horizon - flashY, 0.05), 0.0, 1.0);
          float jag = (fbm4(vec2(segU * 14.0, t * 2.0 + flashX * 30.0)) - 0.5) * 0.12;
          float boltX = flashX + jag * sin(segU * 3.14159) + segU * 0.025;
          float dM = abs(skyUv.x - boltX) * aspect;
          col += vec3(0.82, 0.91, 1.0) * (exp(-dM * 520.0) * 1.65 + exp(-dM * 60.0) * 0.56) * flashAmt * smoothstep(0.0, 0.06, segU);
        }
        col += vec3(0.44, 0.62, 0.96) * flashAmt * exp(-distF * 1.8) * 0.26;
      }

      if (uv.y >= horizon) {
        float waterY = max(uv.y - horizon, 0.0015);
        float zD = 0.20 / waterY;
        float wx = (uv.x - 0.5 + ptrX * 0.018) * zD * aspect;
        float w1 = fbm4(vec2(wx * 2.4 + t * 0.28 * windPower, zD * 1.3 - t * 0.68 * windPower));
        float w2 = fbm4(vec2(wx * 5.8 - t * 0.45 * windPower, zD * 2.9 - t * 1.05 * windPower));
        float waveH = w1 * 0.62 + w2 * 0.38;
        vec3 N = normalize(vec3((w1 - 0.5) * 0.38 + (w2 - 0.5) * 0.24, 1.0, (w2 - 0.5) * 0.30));
        vec3 V = normalize(vec3((uv.x - 0.5) * aspect, waterY * 2.1, 1.0));
        float fresnel = 0.08 + 0.92 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.4);
        vec3 deepSea = mix(vec3(0.082, 0.056, 0.088), vec3(0.012, 0.013, 0.028), pow(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.68));
        col = mix(deepSea, vec3(0.18, 0.12, 0.16) * (0.65 + 0.7 * waveH), fresnel * 0.62);

        float centerPath = exp(-sq(((uv.x - 0.50) * aspect) / (0.12 + waterY * 0.72)));
        float glitter = pow(clamp(waveH * 1.24 + (0.5 + 0.5 * sin(wx * 20.0 + zD * 11.0 - t * 3.0)) * 0.25, 0.0, 1.0), 4.6);
        col += vec3(0.76, 0.46, 0.54) * centerPath * (0.24 + glitter * 1.10);
        float moonPath = exp(-sq(((uv.x - moonCenter.x * 0.95 + ptrX * 0.012) * aspect) / (0.045 + waterY * 0.42)));
        col += vec3(0.84, 0.92, 1.0) * moonPath * (0.18 + glitter * 1.35);
        col += vec3(0.78, 0.90, 1.0) * exp(-sq(((uv.x - flashX) * aspect) / (0.14 + waterY * 0.6))) * flashAmt * (0.35 + glitter * 0.95) * 0.75;
        col += vec3(0.96, 0.54, 0.74) * exp(-sq((uv.x - uTreeRect.x) * 4.2)) * exp(-waterY * 4.8) * (0.08 + curBloom * 0.16 + qiSurge * 0.16);
      }

      float horMist = exp(-sq((uv.y - horizon) / 0.055)) * fbm4(vec2(uv.x * aspect * 2.2 - t * 0.026 * windPower, uv.y * 5.0));
      col = mix(col, vec3(0.34, 0.24, 0.30), horMist * 0.24);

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
        float foamN1 = fbm5(vec2(cUv.x * 16.0 * aspect, cUv.y * 22.0 - t * 0.85 * windPower));
        float foamN2 = fbm4(vec2(cUv.x * 32.0 * aspect + t * 0.45, cUv.y * 34.0 + t * 0.4));
        float surfPulse = 0.55 + 0.45 * sin(t * 2.2 - distRock * 34.0 + foamN1 * 4.5);
        float lacy = smoothstep(0.30, 0.72, foamN1 * 0.65 + foamN2 * 0.45) * foamBand * surfPulse;
        col = mix(col, mix(vec3(0.88, 0.78, 0.82), vec3(0.98, 0.94, 0.96), foamN2), clamp(lacy * 0.86, 0.0, 0.88));
      }

      if (distRock <= 0.006) {
        float xNorm = clamp((cUv.x - rockCenterX) / max(halfW, 0.01), -1.0, 1.0);
        float perspZ = 1.0 / max(depthT + 0.24, 0.24);
        vec2 rockCoord = vec2(xNorm * 4.8, perspZ * 3.8);
        float blocks = fbm5(rockCoord);
        float terraces = floor(blocks * 6.5) / 6.5 * 0.56 + blocks * 0.44;
        float cracks = smoothstep(0.14, 0.48, fbm4(rockCoord * 2.6 + vec2(4.2, 1.9)));
        float microGrain = fbm4(rockCoord * 7.2 + vec2(1.3, 6.4));
        float topSpine = smoothstep(0.96, 0.30, abs(xNorm));
        vec3 rockCol = mix(vec3(0.018, 0.013, 0.024), vec3(0.088, 0.062, 0.076), terraces * 0.82 + microGrain * 0.18) * (0.36 + 0.84 * cracks) * (0.44 + 0.66 * topSpine);
        float wetGlint = pow(max(terraces * cracks, 0.0001), 2.3) * topSpine * (0.65 + 0.45 * (1.0 - depthT));
        rockCol += vec3(0.76, 0.48, 0.56) * wetGlint * 0.64;
        rockCol += vec3(0.42, 0.56, 0.78) * smoothstep(0.15, -0.88, xNorm) * (1.0 - topSpine * 0.5) * (0.22 + flashAmt * 0.55);
        float dRoot = length((cUv - vec2(uTreeRect.x, uTreeRect.y + 0.02)) * vec2(aspect, 1.85));
        rockCol += vec3(0.96, 0.56, 0.74) * exp(-dRoot * 4.2) * (0.16 + curBloom * 0.28 + qiSurge * 0.30);
        rockCol *= (1.0 - exp(-dRoot * 9.5) * 0.72);
        rockCol += vec3(0.68, 0.60, 0.66) * exp(min(distRock, 0.0) * 38.0) * 0.14;
        col = mix(col, rockCol, rockMask);
      }

      vec2 localTree = vec2((cUv.x - (uTreeRect.x - uTreeRect.z * 0.50)) / max(uTreeRect.z, 0.01), (cUv.y - (uTreeRect.y - uTreeRect.w * 0.77)) / max(uTreeRect.w, 0.01));
      float swayF = pow(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 1.55);
      float breeze = (sin(t * 1.45 * windPower + localTree.x * 5.2 + localTree.y * 3.0) * 0.0095 + sin(t * 2.7 * windPower + localTree.x * 9.2) * 0.0038) * swayF * windPower;
      vec2 treeUv = vec2(localTree.x + breeze, localTree.y + abs(breeze) * 0.20);
      float inB = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      vec2 safeTreeUv = clamp(treeUv, 0.0, 1.0);

      vec4 woodSamp = texture(uWoodTex, safeTreeUv);
      vec4 blosSamp = texture(uBlossomTex, safeTreeUv);
      vec4 qiMap = texture(uQiBloomTex, safeTreeUv);

      col += vec3(0.94, 0.48, 0.72) * exp(-length((cUv - vec2(uTreeRect.x, uTreeRect.y - uTreeRect.w * 0.40)) * vec2(aspect, 1.15)) * 3.8) * (0.08 + curBloom * 0.22 + qiSurge * 0.24 + flashAmt * 0.12);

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
      float qiEnergy = qiVein * (wave1 + wave2 + livingShimmer) * (0.78 + qiSurge * 1.20);

      if (woodA > 0.004) {
        vec3 wCol = woodSamp.rgb;
        float wLum = dot(wCol, vec3(0.3, 0.6, 0.1));
        wCol += vec3(0.80, 0.90, 1.0) * smoothstep(0.62, 0.14, treeUv.x) * (0.4 + wLum) * (0.14 + flashAmt * 0.52);
        vec3 qiCol = mix(vec3(0.98, 0.54, 0.78), vec3(1.0, 0.95, 0.72), clamp(qiEnergy * 1.15, 0.0, 1.0));
        wCol += qiCol * qiEnergy * 1.25;
        col = mix(col, wCol, woodA);
      }
      col += vec3(1.0, 0.72, 0.84) * qiEnergy * 0.18;

      float bloomOrder = qiMap.r;
      float bloomFront = curBloom * 1.18 - 0.04;
      float openFactor = smoothstep(bloomOrder - 0.16, bloomOrder + 0.08, bloomFront);
      float freshlyOpening = exp(-sq((bloomFront - bloomOrder) / 0.11)) * smoothstep(0.02, 0.20, curBloom) * smoothstep(0.99, 0.88, curBloom);
      float blosA = blosSamp.a * inB * openFactor;

      if (blosA > 0.004) {
        vec3 bCol = blosSamp.rgb;
        float bLum = dot(bCol, vec3(0.3, 0.6, 0.1));
        bCol += vec3(0.84, 0.92, 1.0) * smoothstep(0.66, 0.14, treeUv.x) * smoothstep(0.30, 0.95, bLum) * (0.16 + flashAmt * 0.55);
        bCol += vec3(1.0, 0.88, 0.64) * freshlyOpening * 0.92;
        bCol += vec3(1.0, 0.78, 0.90) * qiSurge * 0.22 * bLum;
        col = mix(col, bCol, blosA);
      }

      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      float vig = 1.0 - dot((uv - 0.5) * vec2(1.14, 1.12), (uv - 0.5) * vec2(1.14, 1.12)) * 0.50;
      fragColor = vec4(clamp(col * clamp(vig, 0.45, 1.0), 0.0, 1.0), 1.0);
    }`;

  const GLSL_VS_PART = `#version 300 es
    uniform vec4 uResTime;
    uniform vec4 uPtrEnv;
    uniform vec4 uFxCtrl;
    uniform vec4 uTreeRect;
    uniform vec4 uBloomCtrl;
    out vec2 vLocal;
    out vec4 vMeta;
    out vec2 vDepthBlur;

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
      float t = uResTime.z, wind = uFxCtrl.z, qi = uFxCtrl.y, curBloom = uBloomCtrl.x;
      float kind = (fid < 240.0) ? 0.0 : (fid < 410.0) ? 1.0 : (fid < 482.0) ? 2.0 : 3.0;
      float r1 = hash11(fid * 1.17), r2 = hash11(fid * 2.31), r3 = hash11(fid * 3.73), r4 = hash11(fid * 5.19);
      float dpiScale = clamp(uResTime.y / 540.0, 1.05, 2.75);
      float px, py, sz, flip, baseA;
      float zDepth = 1.0, blurAmt = 0.0;

      if (kind < 0.5) {
        float wF = 0.48 + 0.72 * wind;
        float cyc = fract(r1 + t * (0.048 + r2 * 0.052) * wF);
        zDepth = mix(1.08, 0.38, cyc);
        float nearT = clamp((1.16 - zDepth) / 0.82, 0.0, 1.0);
        px = uTreeRect.x + (r2 - 0.46) * uTreeRect.z * 0.80 - cyc * (0.54 + 0.34 * wind) + sin(t * 1.65 + fid + cyc * 6.0) * 0.022 - uPtrEnv.x * (0.014 + 0.030 * nearT);
        py = uTreeRect.y - (0.24 + r3 * 0.56) * uTreeRect.w + cyc * 0.58 + cos(t * 1.3 + fid) * 0.012 - uPtrEnv.y * (0.008 + 0.016 * nearT);
        sz = (5.4 + r3 * 5.6) * dpiScale * (0.72 + 1.15 * nearT);
        flip = 0.28 + 0.72 * abs(cos(t * 2.8 + fid));
        float zFade = smoothstep(1.12, 0.96, zDepth) * smoothstep(0.36, 0.44, zDepth);
        blurAmt = smoothstep(0.48, 0.36, zDepth) * 0.32;
        baseA = 0.88 * zFade * (0.25 + 0.75 * smoothstep(0.12, 0.72, curBloom));
      } else if (kind < 1.5) {
        float cyc = fract(r1 + t * (0.038 + r2 * 0.046) * (1.0 + qi * 0.85));
        px = uTreeRect.x + (r2 - 0.5) * uTreeRect.z * 0.62 + sin(t * 1.1 + fid) * 0.022;
        py = uTreeRect.y + (0.04 - r3 * 0.46) * uTreeRect.w - cyc * 0.40;
        sz = (3.0 + r3 * 4.2) * dpiScale * (1.0 + qi * 0.42);
        flip = 1.0;
        baseA = 0.76;
      } else if (kind < 2.5) {
        float wF = 0.62 + 0.56 * wind;
        float cyc = fract(r1 + t * (0.14 + r2 * 0.14) * wF);
        zDepth = mix(1.08, 0.06, cyc);
        float persp = 1.0 / max(zDepth, 0.11);
        vec2 worldP = vec2(
          uTreeRect.x + (r2 - 0.50) * uTreeRect.z * 0.70 + cyc * ((r4 - 0.42) * 0.44 * wF) + sin(t * 1.6 + fid) * 0.024,
          uTreeRect.y - (0.24 + r3 * 0.52) * uTreeRect.w + cyc * (0.12 + (r3 - 0.35) * 0.24) + cos(t * 1.2 + fid) * 0.018
        );
        vec2 pivot = vec2(0.50, 0.44);
        vec2 proj = pivot + (worldP - pivot) * (0.62 + 0.54 * persp);
        px = proj.x - uPtrEnv.x * 0.036 * persp;
        py = proj.y - uPtrEnv.y * 0.022 * persp;
        sz = (6.6 + r3 * 5.4) * dpiScale * (0.68 + 0.85 * persp);
        flip = 0.28 + 0.72 * abs(cos(t * 2.4 + fid));
        float zFade = smoothstep(1.10, 0.86, zDepth) * smoothstep(0.06, 0.16, zDepth);
        blurAmt = smoothstep(0.46, 0.11, zDepth);
        baseA = 0.94 * zFade * (0.25 + 0.75 * smoothstep(0.12, 0.72, curBloom));
      } else {
        px = fract(r1 + t * 0.012 * wind);
        py = r2 * 0.92 + sin(t * 0.8 + fid) * 0.008;
        sz = (1.0 + r3 * 1.5) * dpiScale;
        flip = 1.0;
        baseA = 0.13;
      }
      float rot = t * (r2 - 0.5) * 3.2 * (0.75 + 0.35 * wind) + fid;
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
        vec3 pCol = mix(vec3(0.96, 0.48, 0.72), vec3(1.0, 0.97, 0.99), clamp(p.x * 0.58 + 0.54, 0.0, 1.0))
                  + vec3(1.0, 0.90, 0.82) * (vein + blurAmt * 0.14);
        fragColor = vec4(pCol * (1.06 + 0.14 * sin(ph)), soft * baseA * mix(0.95, 0.68, blurAmt));
      } else if (kind < 1.5) {
        float g = exp(-d * d * 4.5) * (0.30 + 0.70 * (0.5 + 0.5 * sin(ph)));
        fragColor = vec4(mix(vec3(1.0, 0.78, 0.90), vec3(1.0, 0.96, 0.72), g) * (1.2 + qi * 0.5), g * baseA);
      } else {
        float tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(ph));
        fragColor = vec4(vec3(0.82, 0.93, 1.0), exp(-d * d * 5.2) * baseA * tw);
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
      stormEnabled: o.stormEnabled !== false,
      windPower: 1.0,
      qiSurge: 0.30,
      curBloom: hasManualBloom ? Math.max(0.05, Math.min(1.0, o.initialBloom)) : 0.20,
      targetBloom: hasManualBloom ? Math.max(0.05, Math.min(1.0, o.initialBloom)) : 1.0,
      autoBloom: !hasManualBloom,
      qiPulsePhase: 0.08,
      lightningAge: -1,
      lightningDur: 0.62,
      nextStrikeAt: 2.2,
      flashX: 0.76,
      flashY: 0.20
    };

    function triggerLightningNow() {
      state.lightningAge = 0;
      state.lightningDur = 0.56 + Math.random() * 0.24;
      state.flashX = Math.random() < 0.65 ? (0.62 + Math.random() * 0.26) : (0.14 + Math.random() * 0.24);
      state.flashY = 0.14 + Math.random() * 0.14;
    }

    function evalFlashEnvelope() {
      if (state.lightningAge < 0 || !state.stormEnabled) return 0.0;
      const u = Math.min(1.0, state.lightningAge / Math.max(0.05, state.lightningDur));
      const p1 = Math.exp(-Math.pow((u - 0.08) / 0.06, 2));
      const p2 = 0.85 * Math.exp(-Math.pow((u - 0.34) / 0.08, 2));
      const p3 = 0.35 * Math.exp(-Math.pow((u - 0.58) / 0.10, 2));
      const glow = Math.max(0, 1.0 - u) * 0.22 * Math.exp(-u * 2.5);
      return Math.min(1.0, p1 + p2 + p3 + glow);
    }

    function computeTreeRect() {
      const aspect = state.W / Math.max(1, state.H);
      const isPortrait = aspect < 0.85;
      // Monumental ancient peach tree anchored solidly onto the broad basalt promontory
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
        state.curBloom = Math.min(1.0, state.curBloom + dt * (0.095 + state.qiSurge * 0.04));
      } else {
        state.curBloom += (state.targetBloom - state.curBloom) * (1 - Math.exp(-dt * 2.2));
      }

      if (state.stormEnabled) {
        if (state.lightningAge < 0 && t >= state.nextStrikeAt) triggerLightningNow();
        if (state.lightningAge >= 0) {
          state.lightningAge += dt;
          if (state.lightningAge >= state.lightningDur) {
            state.lightningAge = -1;
            state.nextStrikeAt = t + 4.8 + Math.random() * 5.2;
          }
        }
      } else {
        state.lightningAge = -1;
      }
    }

    // Gentle living-painting parallax listeners (never 360° spin)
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

      const uniformData = new Float32Array(20);
      const uniformBuffer = device.createBuffer({
        size: 80,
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

      // Optional GPU Compute + Instanced 4,096 Particles (isolated scope)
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
        uniformData[16] = state.curBloom;
        uniformData[17] = state.qiPulsePhase;
        uniformData[18] = 0.0;
        uniformData[19] = 0.0;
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
              clearValue: { r: 0.014, g: 0.012, b: 0.032, a: 1.0 }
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
      const uWPtrEnv = gl.getUniformLocation(progWorld, 'uPtrEnv');
      const uWFxCtrl = gl.getUniformLocation(progWorld, 'uFxCtrl');
      const uWTreeRect = gl.getUniformLocation(progWorld, 'uTreeRect');
      const uWBloomCtrl = gl.getUniformLocation(progWorld, 'uBloomCtrl');
      const uWWood = gl.getUniformLocation(progWorld, 'uWoodTex');
      const uWBlos = gl.getUniformLocation(progWorld, 'uBlossomTex');
      const uWQi = gl.getUniformLocation(progWorld, 'uQiBloomTex');

      const uPResTime = gl.getUniformLocation(progPart, 'uResTime');
      const uPPtrEnv = gl.getUniformLocation(progPart, 'uPtrEnv');
      const uPFxCtrl = gl.getUniformLocation(progPart, 'uFxCtrl');
      const uPTreeRect = gl.getUniformLocation(progPart, 'uTreeRect');
      const uPBloomCtrl = gl.getUniformLocation(progPart, 'uBloomCtrl');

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
        const flashAmt = evalFlashEnvelope();
        const stormF = state.stormEnabled ? 1.0 : 0.0;

        gl.disable(gl.BLEND);
        gl.useProgram(progWorld);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tWood); gl.uniform1i(uWWood, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tBlos); gl.uniform1i(uWBlos, 1);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tQi); gl.uniform1i(uWQi, 2);
        gl.uniform4f(uWResTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(uWPtrEnv, state.ptrX, state.ptrY, flashAmt, state.flashX);
        gl.uniform4f(uWFxCtrl, state.flashY, state.qiSurge, state.windPower, stormF);
        gl.uniform4f(uWTreeRect, tr.x, tr.y, tr.w, tr.h);
        gl.uniform4f(uWBloomCtrl, state.curBloom, state.qiPulsePhase, 0.0, 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progPart);
        gl.uniform4f(uPResTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(uPPtrEnv, state.ptrX, state.ptrY, flashAmt, state.flashX);
        gl.uniform4f(uPFxCtrl, state.flashY, state.qiSurge, state.windPower, stormF);
        gl.uniform4f(uPTreeRect, tr.x, tr.y, tr.w, tr.h);
        gl.uniform4f(uPBloomCtrl, state.curBloom, state.qiPulsePhase, 0.0, 0.0);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, 1200);
      }

      state.rafId = requestAnimationFrame(renderGL);
      return true;
    }

    (async function boot() {
      try {
        const layers = buildTreeLayers();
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
      setStormEnabled: function (enabled) {
        state.stormEnabled = Boolean(enabled);
      },
      triggerLightning: function () {
        state.stormEnabled = true;
        triggerLightningNow();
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
    version: '2027.37-monumental-peach-3d-petals-webgpu',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
