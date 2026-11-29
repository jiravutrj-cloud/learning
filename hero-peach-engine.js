/* ============================================================================
 * organ cloud 2.0 — Seaward Promontory Peach Sanctuary Dual-Backend GPU Engine
 * File: hero-peach-engine.js (Zero-Build Standalone GitHub Production Module)
 * Version: 2027.34-crystal-palace-peach-webgpu
 * Public Exports: window.RJCLOUD_HERO_PEACH
 *
 * Dual-Backend Architecture (Zero Blank Screen Guarantee):
 * 1. PRIMARY:  Native WebGPU (WGSL Compute Shader 4,096 GPU Particles +
 *              Expanded Basalt Promontory, Monumental Ancient Peach Tree,
 *              8 Sinuous Cliff-Hugging Roots, Analytical Silk Spirit Qi Flow,
 *              Progressive Blossom Bloom, Ethereal Crystal Celestial Palace
 *              with Spire Starlight Flares & Golden Portal, Left Crescent Moon,
 *              Rose Storm Clouds, Forked Lightning & Shooting Stars)
 * 2. FALLBACK: WebGL2 (GLSL ES 3.0 Identical Shaders if WebGPU is unavailable)
 *
 * Public Controller API (compatible with index.html & aiskilllab.html):
 *   ctrl.setBloomProgress(0..1) | ctrl.triggerQiSurge() | ctrl.setStormEnabled(bool)
 *   ctrl.triggerLightning()     | ctrl.setWindPower(n)  | ctrl.resetBloom()
 *   ctrl.getBackend()           | ctrl.destroy()
 * ============================================================================ */

(function (global) {
  'use strict';

  const PARTICLE_COUNT = 4096;

  // ==========================================================================
  // 1. PROCEDURAL 1024x1024 LAYERED PEACH TREE ATLASES (CACHED ONCE PER SESSION)
  //    - woodCanvas:    8 Sinuous Cliff-Hugging Roots + Grand Trunk + 9 Boughs + Twigs + Buds
  //    - blossomCanvas: Monumental Lush 5-Petal Botanical Peach Blossoms & Leaves
  //    - qiBloomCanvas: R = Blossom Bloom Order [0..1]
  //                     G = Ultra-Smooth Analytical Spline Qi Vein Mask [0..1]
  //                     B = Continuous Qi Travel Distance [0..1]
  // ==========================================================================
  let cachedTreeLayers = null;
  let cachedPalaceCanvas = null;

  function buildLayeredPeachTreeTextures() {
    if (cachedTreeLayers) return cachedTreeLayers;

    const S = 1024;
    const woodCanvas = document.createElement('canvas');
    woodCanvas.width = S; woodCanvas.height = S;
    const wc = woodCanvas.getContext('2d', { willReadFrequently: true });

    const blossomCanvas = document.createElement('canvas');
    blossomCanvas.width = S; blossomCanvas.height = S;
    const bc = blossomCanvas.getContext('2d', { willReadFrequently: true });

    const qiBloomCanvas = document.createElement('canvas');
    qiBloomCanvas.width = S; qiBloomCanvas.height = S;
    const qc = qiBloomCanvas.getContext('2d', { willReadFrequently: true });

    if (!wc || !bc || !qc) {
      return { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
    }

    let seed = 202799;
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

    const rx = S * 0.50;
    const ry = S * 0.77;
    const sc = S * 0.395;
    const toP = function (pt) { return [rx + pt[0] * sc, ry + pt[1] * sc]; };

    // Continuous analytical segment-distance ribbon -> ZERO dots, 100% liquid silk Qi
    const qiMaskData = new Float32Array(S * S);
    const qiDistData = new Float32Array(S * S);
    const bloomOrdData = new Float32Array(S * S);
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
      const ord = Math.max(0.05, Math.min(0.98, orderVal));
      for (let y = minY; y <= maxY; y++) {
        const dy = y - cy;
        for (let x = minX; x <= maxX; x++) {
          const dx = x - cx;
          if (dx * dx + dy * dy <= rPad * rPad) {
            const idx = y * S + x;
            if (ord < bloomOrdData[idx]) bloomOrdData[idx] = ord;
          }
        }
      }
    }

    function drawBarkLimb(pts, w0, w1, bSeed, detailed, isRoot) {
      const steps = detailed ? 24 : 14;
      const ls = [], rs = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const p = evalCubic(pts[0], pts[1], pts[2], pts[3], u);
        const pN = evalCubic(pts[0], pts[1], pts[2], pts[3], Math.min(1, u + 0.015));
        const pP = evalCubic(pts[0], pts[1], pts[2], pts[3], Math.max(0, u - 0.015));
        const dx = pN[0] - pP[0], dy = pN[1] - pP[1], len = Math.hypot(dx, dy) || 1;
        const knot = detailed ? 1 + Math.sin(u * 15 + bSeed) * 0.08 : 1;
        const hw = (w0 * Math.pow(1 - u, 0.78) + w1 * u) * 0.5 * knot;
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
        g.addColorStop(0, '#3a2238');
        g.addColorStop(0.45, '#1c1022');
        g.addColorStop(1, '#100816');
      } else {
        g.addColorStop(0, '#442646');
        g.addColorStop(0.38, '#201327');
        g.addColorStop(0.75, '#120a1a');
        g.addColorStop(1, '#2d1834');
      }
      wc.fillStyle = g;
      wc.fill();

      if (detailed && w0 > 4.5) {
        wc.clip();
        wc.lineCap = 'round';
        for (let f = 0; f < 5; f++) {
          const tOff = f / 4;
          wc.strokeStyle = f === 0
            ? (isRoot ? 'rgba(218, 174, 194, 0.24)' : 'rgba(202, 232, 255, 0.24)')
            : f === 4
              ? 'rgba(248, 180, 206, 0.16)'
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

    function drawWoodBud(cx, cy, ang, sz) {
      wc.save();
      wc.translate(cx, cy);
      wc.rotate(ang);
      const g = wc.createLinearGradient(-sz, 0, sz, 0);
      g.addColorStop(0, '#5a1b3c');
      g.addColorStop(0.55, '#db2777');
      g.addColorStop(1, '#fbcfe8');
      wc.fillStyle = g;
      wc.beginPath();
      wc.ellipse(0, 0, sz, sz * 0.56, 0, 0, Math.PI * 2);
      wc.fill();
      wc.restore();
    }

    function drawBlossomCluster(cx, cy, rad, mode, bloomOrder) {
      stampBloomOrderDisc(cx, cy, rad, bloomOrder);
      if (mode === 'shadow') {
        for (let i = 0; i < 6; i++) {
          const px = cx + (rng() - 0.5) * rad * 1.1;
          const py = cy + (rng() - 0.5) * rad * 0.8;
          const r2 = rad * (0.45 + rng() * 0.45);
          const g = bc.createRadialGradient(px, py, 2, px, py, r2);
          g.addColorStop(0, 'rgba(38, 10, 34, 0.90)');
          g.addColorStop(0.58, 'rgba(22, 8, 28, 0.48)');
          g.addColorStop(1, 'rgba(10, 5, 18, 0)');
          bc.fillStyle = g;
          bc.beginPath(); bc.arc(px, py, r2, 0, Math.PI * 2); bc.fill();
        }
        return;
      }

      const halo = bc.createRadialGradient(cx, cy, 4, cx, cy, rad * 1.18);
      halo.addColorStop(0, mode === 'mid' ? 'rgba(219, 39, 119, 0.28)' : 'rgba(255, 240, 248, 0.42)');
      halo.addColorStop(0.55, mode === 'mid' ? 'rgba(157, 23, 77, 0.10)' : 'rgba(249, 168, 212, 0.18)');
      halo.addColorStop(1, 'rgba(244, 114, 182, 0)');
      bc.fillStyle = halo;
      bc.beginPath(); bc.arc(cx, cy, rad * 1.18, 0, Math.PI * 2); bc.fill();

      const flowers = mode === 'hero' ? 5 : 7;
      for (let f = 0; f < flowers; f++) {
        const fx = cx + (rng() - 0.5) * rad * 1.12;
        const fy = cy + (rng() - 0.5) * rad * 0.88;
        const fs = (rad / 40) * (0.76 + rng() * 0.46);
        const rot = rng() * Math.PI * 2;

        if (mode === 'mid' && rng() > 0.66) {
          bc.save(); bc.translate(fx, fy); bc.rotate(rot + 1.2);
          const lg = bc.createLinearGradient(0, 0, 17 * fs, 0);
          lg.addColorStop(0, '#143028'); lg.addColorStop(0.65, '#255647'); lg.addColorStop(1, '#5eead4');
          bc.fillStyle = lg;
          bc.beginPath(); bc.moveTo(2 * fs, 0); bc.quadraticCurveTo(9 * fs, -3.8 * fs, 17 * fs, 0);
          bc.quadraticCurveTo(9 * fs, 3.8 * fs, 2 * fs, 0); bc.fill();
          bc.restore();
        }

        for (let p = 0; p < 5; p++) {
          const ang = rot + (p * Math.PI * 2) / 5;
          bc.save(); bc.translate(fx, fy); bc.rotate(ang);
          const pg = bc.createRadialGradient(3 * fs, 0, 0.5 * fs, 9 * fs, 0, 13.5 * fs);
          if (mode === 'sss') {
            pg.addColorStop(0, '#fff7ed'); pg.addColorStop(0.35, '#ffe4e6');
            pg.addColorStop(0.75, '#fbcfe8'); pg.addColorStop(1, 'rgba(244, 114, 182, 0.88)');
          } else if (mode === 'light' || mode === 'hero') {
            pg.addColorStop(0, '#be185d'); pg.addColorStop(0.22, '#f9a8d4');
            pg.addColorStop(0.68, '#ffffff'); pg.addColorStop(1, '#fbcfe8');
          } else {
            pg.addColorStop(0, '#70143b'); pg.addColorStop(0.28, '#db2777');
            pg.addColorStop(0.72, '#f9a8d4'); pg.addColorStop(1, '#fce7f3');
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
          const sx = fx + Math.cos(sa) * sl, sy = fy + Math.sin(sa) * sl;
          bc.strokeStyle = 'rgba(255, 244, 248, 0.72)'; bc.lineWidth = 0.65 * fs;
          bc.beginPath(); bc.moveTo(fx, fy); bc.lineTo(sx, sy); bc.stroke();
          bc.fillStyle = '#fef08a';
          bc.beginPath(); bc.arc(sx, sy, 0.95 * fs, 0, Math.PI * 2); bc.fill();
        }
      }
    }

    // 1. Trunk & 8 Sinuous Cliff-Hugging Curving Roots (grounded on broad basalt headland)
    const trunk = [[0.03, 0.04], [-0.01, -0.15], [-0.08, -0.36], [-0.09, -0.58]];
    const curvingRoots = [
      { w0: 0.068, w1: 0.009, pts: [[ 0.00, 0.00], [-0.11, 0.04], [-0.22, 0.14], [-0.34, 0.29]] },
      { w0: 0.052, w1: 0.008, pts: [[-0.02, 0.02], [-0.16, 0.09], [-0.28, 0.13], [-0.38, 0.23]] },
      { w0: 0.048, w1: 0.007, pts: [[ 0.01, 0.03], [-0.07, 0.12], [-0.14, 0.23], [-0.22, 0.36]] },
      { w0: 0.058, w1: 0.008, pts: [[ 0.02, 0.03], [-0.03, 0.15], [ 0.03, 0.26], [-0.04, 0.39]] },
      { w0: 0.052, w1: 0.008, pts: [[ 0.04, 0.03], [ 0.10, 0.14], [ 0.07, 0.25], [ 0.16, 0.38]] },
      { w0: 0.066, w1: 0.009, pts: [[ 0.05, 0.01], [ 0.16, 0.05], [ 0.26, 0.15], [ 0.38, 0.30]] },
      { w0: 0.050, w1: 0.008, pts: [[ 0.06, 0.02], [ 0.19, 0.09], [ 0.31, 0.14], [ 0.42, 0.24]] },
      { w0: 0.044, w1: 0.007, pts: [[ 0.04, 0.03], [ 0.13, 0.11], [ 0.21, 0.22], [ 0.29, 0.35]] }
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

    // 9 Grand Sweeping Boughs creating a monumental, majestic ancient peach crown
    const boughs = [
      { w0: 0.068, w1: 0.012, pts: [[-0.05, -0.28], [-0.38, -0.34], [-0.72, -0.34], [-1.02, -0.22]] },
      { w0: 0.064, w1: 0.011, pts: [[-0.07, -0.36], [-0.40, -0.52], [-0.72, -0.58], [-1.00, -0.46]] },
      { w0: 0.056, w1: 0.010, pts: [[-0.08, -0.44], [-0.36, -0.70], [-0.64, -0.84], [-0.88, -0.74]] },
      { w0: 0.050, w1: 0.009, pts: [[-0.09, -0.52], [-0.24, -0.84], [-0.44, -1.04], [-0.62, -1.00]] },
      { w0: 0.048, w1: 0.009, pts: [[-0.09, -0.56], [-0.10, -0.88], [-0.12, -1.12], [-0.14, -1.28]] },
      { w0: 0.047, w1: 0.009, pts: [[-0.07, -0.54], [ 0.12, -0.86], [ 0.28, -1.08], [ 0.44, -1.18]] },
      { w0: 0.052, w1: 0.010, pts: [[-0.04, -0.48], [ 0.28, -0.74], [ 0.56, -0.92], [ 0.80, -0.84]] },
      { w0: 0.058, w1: 0.010, pts: [[-0.02, -0.38], [ 0.32, -0.56], [ 0.64, -0.62], [ 0.92, -0.50]] },
      { w0: 0.060, w1: 0.011, pts: [[ 0.00, -0.30], [ 0.34, -0.38], [ 0.66, -0.38], [ 0.94, -0.26]] }
    ];

    const twigs = [];
    boughs.forEach(function (b) {
      for (let i = 0; i < 4; i++) {
        const u = 0.36 + (i / 4) * 0.58;
        const p0 = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u);
        const pN = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], Math.min(1, u + 0.05));
        const baseA = Math.atan2(pN[1] - p0[1], pN[0] - p0[0]);
        const dir = i % 2 === 0 ? 1 : -1;
        const a = baseA + dir * (0.36 + rng() * 0.42);
        const len = 0.14 + rng() * 0.12;
        twigs.push({
          w0: 0.015, w1: 0.003, uParent: u,
          pts: [
            p0,
            [p0[0] + Math.cos(a) * len * 0.45, p0[1] + Math.sin(a) * len * 0.45 - 0.02],
            [p0[0] + Math.cos(a + dir * 0.2) * len * 0.8, p0[1] + Math.sin(a + dir * 0.2) * len * 0.8 - 0.03],
            [p0[0] + Math.cos(a + dir * 0.28) * len, p0[1] + Math.sin(a + dir * 0.28) * len - 0.02]
          ]
        });
      }
    });

    // Ground contact AO shadow directly under trunk collar & curving roots
    const aoG = wc.createRadialGradient(rx + 0.02 * sc, ry + 26, 8, rx + 0.02 * sc, ry + 34, sc * 0.56);
    aoG.addColorStop(0, 'rgba(3, 2, 8, 0.92)');
    aoG.addColorStop(0.55, 'rgba(6, 4, 14, 0.44)');
    aoG.addColorStop(1, 'rgba(6, 4, 14, 0)');
    wc.save(); wc.translate(rx + 0.02 * sc, ry + 30); wc.scale(1, 0.34);
    wc.fillStyle = aoG; wc.beginPath(); wc.arc(0, 0, sc * 0.56, 0, Math.PI * 2); wc.fill(); wc.restore();

    // Draw Curving Roots & Stamp Continuous Ultra-Smooth Qi Flow (Root tips = 0.00 -> Trunk = 0.25)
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

    // Draw Trunk & Stamp Continuous Qi Flow (dist 0.22 -> 0.52)
    const trunkSp = trunk.map(toP);
    drawBarkLimb(trunkSp, sc * 0.152, sc * 0.058, 101, true, false);
    stampQiPath(trunkSp, sc * 0.12, sc * 0.060, 0.22, 0.52, 72);

    // Draw 9 Boughs & Twigs & Stamp Continuous Qi Flow (dist 0.46 -> 0.99)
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
      drawWoodBud(sp[3][0], sp[3][1], rng() * Math.PI * 2, 4.4 + rng() * 2.5);
      drawWoodBud(sp[2][0], sp[2][1], rng() * Math.PI * 2, 3.6 + rng() * 2.0);
    });

    // Paint Richer Monumental Botanical Blossoms into blossomCanvas
    boughs.forEach(function (b) {
      for (let k = 0; k < 7; k++) {
        const u = 0.34 + (k / 6) * 0.66;
        const p = toP(evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u));
        drawBlossomCluster(p[0], p[1] + 12, 46 + rng() * 20, 'shadow', 0.08 + u * 0.72);
      }
    });
    boughs.forEach(function (b) {
      for (let k = 0; k < 8; k++) {
        const u = 0.38 + (k / 7) * 0.62;
        const pt = evalCubic(b.pts[0], b.pts[1], b.pts[2], b.pts[3], u);
        const p = toP(pt);
        const order = 0.08 + u * 0.78 + (rng() - 0.5) * 0.08;
        drawBlossomCluster(p[0] + (rng() - 0.5) * 28, p[1] - 4 + (rng() - 0.5) * 22, 40 + rng() * 18, 'mid', order);
        if (rng() > 0.12) {
          drawBlossomCluster(p[0] - 6 + (rng() - 0.5) * 26, p[1] - 14 + (rng() - 0.5) * 18, 34 + rng() * 15, pt[0] < -0.10 ? 'sss' : 'light', order + 0.06);
        }
      }
    });
    twigs.forEach(function (tw, idx) {
      const p = toP(tw.pts[3]);
      drawBlossomCluster(p[0], p[1], 30 + rng() * 13, idx % 3 === 0 ? 'sss' : 'hero', 0.24 + tw.uParent * 0.68);
    });

    // Soft outer radial feather on both wood and blossom canvases
    [wc, bc].forEach(function (ctx2d) {
      ctx2d.save();
      ctx2d.globalCompositeOperation = 'destination-in';
      const edgeMask = ctx2d.createRadialGradient(S * 0.5, S * 0.5, S * 0.44, S * 0.5, S * 0.5, S * 0.498);
      edgeMask.addColorStop(0, 'rgba(0,0,0,1)');
      edgeMask.addColorStop(0.88, 'rgba(0,0,0,0.96)');
      edgeMask.addColorStop(1, 'rgba(0,0,0,0)');
      ctx2d.fillStyle = edgeMask;
      ctx2d.fillRect(0, 0, S, S);
      ctx2d.restore();
    });

    // Encode qiBloomCanvas: R = bloom order, G = smooth Qi vein mask, B = Qi travel distance
    const qImg = qc.createImageData(S, S);
    const qd = qImg.data;
    for (let i = 0; i < S * S; i++) {
      const o = i * 4;
      qd[o + 0] = Math.round(Math.max(0, Math.min(1, bloomOrdData[i])) * 255);
      qd[o + 1] = Math.round(Math.max(0, Math.min(1, qiMaskData[i])) * 255);
      qd[o + 2] = Math.round(Math.max(0, Math.min(1, qiDistData[i])) * 255);
      qd[o + 3] = 255;
    }
    qc.putImageData(qImg, 0, 0);

    cachedTreeLayers = { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
    return cachedTreeLayers;
  }

  // ==========================================================================
  // 2. ETHEREAL 1024x1024 THAI CRYSTAL CELESTIAL PALACE ("วิมานแก้ว") TEXTURE
  //    Inspired by the reference crystalline sanctuary:
  //    - Towering multi-tiered Thai crystal spires & diamond-faceted gables
  //    - Warm radiant golden inner sanctuary portal & mirrored courtyard steps
  //    - Luminous cloud sea base seamlessly feathered (ZERO rectangular clipping)
  // ==========================================================================
  function buildCrystalPalaceTexture() {
    if (cachedPalaceCanvas) return cachedPalaceCanvas;

    const S = 1024;
    const cv = document.createElement('canvas');
    cv.width = S;
    cv.height = S;
    const c = cv.getContext('2d', { willReadFrequently: true });
    if (!c) return cv;

    let seed = 517460;
    const rng = function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const cx = S * 0.50;
    const baseLine = S * 0.78;

    // 1. Soft Ethereal Atmospheric Halo behind the Crystal Palace
    const backHalo = c.createRadialGradient(cx, S * 0.52, 30, cx, S * 0.54, S * 0.44);
    backHalo.addColorStop(0, 'rgba(220, 240, 255, 0.42)');
    backHalo.addColorStop(0.35, 'rgba(165, 206, 242, 0.20)');
    backHalo.addColorStop(0.70, 'rgba(130, 165, 215, 0.06)');
    backHalo.addColorStop(1, 'rgba(90, 120, 180, 0)');
    c.fillStyle = backHalo;
    c.beginPath(); c.arc(cx, S * 0.54, S * 0.44, 0, Math.PI * 2); c.fill();

    // Helper: Draw a shimmering faceted Thai Crystal Spire ("ยอดปราสาทแก้ว")
    function drawCrystalSpire(x, baseY, halfW, height, tiers, brightness) {
      const tipY = baseY - height;
      const b = brightness || 1.0;

      // Left icy-pearl facet (moonlit side)
      const gLeft = c.createLinearGradient(x - halfW, baseY, x, tipY);
      gLeft.addColorStop(0, 'rgba(110, 148, 186, ' + (0.86 * b).toFixed(2) + ')');
      gLeft.addColorStop(0.45, 'rgba(214, 236, 255, ' + (0.94 * b).toFixed(2) + ')');
      gLeft.addColorStop(1, 'rgba(255, 255, 255, ' + Math.min(1, 0.98 * b).toFixed(2) + ')');
      c.fillStyle = gLeft;
      c.beginPath();
      c.moveTo(x, tipY);
      c.quadraticCurveTo(x - halfW * 0.28, baseY - height * 0.36, x - halfW, baseY);
      c.lineTo(x, baseY + halfW * 0.14);
      c.closePath();
      c.fill();

      // Right crystal-shadow facet (deep sapphire-silver contrast)
      const gRight = c.createLinearGradient(x, tipY, x + halfW, baseY);
      gRight.addColorStop(0, 'rgba(244, 250, 255, ' + (0.96 * b).toFixed(2) + ')');
      gRight.addColorStop(0.48, 'rgba(126, 158, 194, ' + (0.90 * b).toFixed(2) + ')');
      gRight.addColorStop(1, 'rgba(54, 78, 114, ' + (0.92 * b).toFixed(2) + ')');
      c.fillStyle = gRight;
      c.beginPath();
      c.moveTo(x, tipY);
      c.lineTo(x, baseY + halfW * 0.14);
      c.lineTo(x + halfW, baseY);
      c.quadraticCurveTo(x + halfW * 0.28, baseY - height * 0.36, x, tipY);
      c.closePath();
      c.fill();

      // Stacked ornamental Thai tiers & crystal cornices along the spire
      for (let ti = 1; ti <= tiers; ti++) {
        const u = ti / (tiers + 1);
        const ty = tipY + height * u;
        const tw = halfW * Math.pow(u, 1.08) * 1.18;
        c.strokeStyle = 'rgba(255, 255, 255, ' + (0.65 * b).toFixed(2) + ')';
        c.lineWidth = Math.max(1.2, halfW * 0.055);
        c.beginPath();
        c.moveTo(x - tw, ty + tw * 0.18);
        c.lineTo(x, ty - tw * 0.28);
        c.lineTo(x + tw, ty + tw * 0.18);
        c.stroke();

        // Subtle shadow crease under each tier
        c.strokeStyle = 'rgba(32, 52, 84, ' + (0.48 * b).toFixed(2) + ')';
        c.lineWidth = Math.max(1.0, halfW * 0.04);
        c.beginPath();
        c.moveTo(x - tw * 0.92, ty + tw * 0.26);
        c.lineTo(x, ty - tw * 0.16);
        c.lineTo(x + tw * 0.92, ty + tw * 0.26);
        c.stroke();
      }

      // Razor-sharp silver-white crystal spine highlight & slender needle finial
      c.strokeStyle = 'rgba(255, 255, 255, ' + (0.92 * b).toFixed(2) + ')';
      c.lineWidth = Math.max(1.4, halfW * 0.045);
      c.beginPath();
      c.moveTo(x, tipY - height * 0.16);
      c.lineTo(x, baseY);
      c.stroke();
    }

    // Helper: Draw intricate layered Thai Gable Facade ("จั่วซ้อนชั้นวิมานแก้ว")
    function drawLayeredThaiGable(x, peakY, halfW, dropH, layers) {
      for (let l = 0; l < layers; l++) {
        const py = peakY + l * (dropH * 0.22);
        const hw = halfW * (1.0 - l * 0.10);
        const h = dropH * (1.0 - l * 0.12);

        // Dark crystal recess inside gable
        c.fillStyle = l === layers - 1 ? 'rgba(38, 56, 86, 0.92)' : 'rgba(64, 92, 130, 0.85)';
        c.beginPath();
        c.moveTo(x, py);
        c.lineTo(x + hw, py + h);
        c.lineTo(x - hw, py + h);
        c.closePath();
        c.fill();

        // Bright beveled crystalline roof bargeboards (ช่อฟ้า-ใบระกา)
        const rg = c.createLinearGradient(x - hw, py + h, x + hw, py);
        rg.addColorStop(0, '#cfe6ff');
        rg.addColorStop(0.5, '#ffffff');
        rg.addColorStop(1, '#94b8db');
        c.strokeStyle = rg;
        c.lineWidth = Math.max(2.6, 5.5 - l * 0.7);
        c.lineJoin = 'miter';
        c.beginPath();
        c.moveTo(x - hw - 4, py + h + 4);
        c.lineTo(x, py);
        c.lineTo(x + hw + 4, py + h + 4);
        c.stroke();
      }
    }

    // 2. Mirrored Crystal Courtyard Platform & Perspective Water-Glass Terrace
    const platG = c.createLinearGradient(cx, baseLine - 40, cx, S * 0.94);
    platG.addColorStop(0, 'rgba(182, 214, 242, 0.85)');
    platG.addColorStop(0.45, 'rgba(116, 152, 192, 0.72)');
    platG.addColorStop(1, 'rgba(64, 96, 138, 0.0)');
    c.fillStyle = platG;
    c.beginPath();
    c.moveTo(cx - 260, baseLine - 18);
    c.lineTo(cx + 260, baseLine - 18);
    c.lineTo(cx + 420, S * 0.93);
    c.lineTo(cx - 420, S * 0.93);
    c.closePath();
    c.fill();

    // Subtle geometric crystalline perspective lines on the terrace floor
    c.strokeStyle = 'rgba(230, 244, 255, 0.42)';
    c.lineWidth = 1.4;
    for (let li = -5; li <= 5; li++) {
      c.beginPath();
      c.moveTo(cx + li * 42, baseLine - 14);
      c.lineTo(cx + li * 74, S * 0.92);
      c.stroke();
    }
    for (let ri = 0; ri < 6; ri++) {
      const yStep = baseLine + ri * 24;
      const hw = 250 + ri * 26;
      c.strokeStyle = 'rgba(255, 255, 255, ' + (0.36 - ri * 0.05).toFixed(2) + ')';
      c.beginPath();
      c.moveTo(cx - hw, yStep);
      c.lineTo(cx + hw, yStep);
      c.stroke();
    }

    // 3. Distant Outer Wing Spires (Symmetrical Silhouette)
    drawCrystalSpire(cx - 295, baseLine + 12, 26, 210, 6, 0.78);
    drawCrystalSpire(cx + 295, baseLine + 12, 26, 210, 6, 0.78);
    drawCrystalSpire(cx - 220, baseLine - 4, 34, 290, 7, 0.86);
    drawCrystalSpire(cx + 220, baseLine - 4, 34, 290, 7, 0.86);
    drawCrystalSpire(cx - 155, baseLine - 14, 42, 370, 8, 0.92);
    drawCrystalSpire(cx + 155, baseLine - 14, 42, 370, 8, 0.92);

    // 4. Twin Tall Hero Flanking Spires (with Star Flares in Shader!)
    drawCrystalSpire(cx - 96, baseLine - 22, 48, 490, 10, 0.98);
    drawCrystalSpire(cx + 96, baseLine - 22, 48, 490, 10, 0.98);

    // 5. Grand Central Palace Body & Towering Main Celestial Spire
    const bodyG = c.createLinearGradient(cx - 130, baseLine - 340, cx + 130, baseLine);
    bodyG.addColorStop(0, '#c8e0f6');
    bodyG.addColorStop(0.35, '#8caed4');
    bodyG.addColorStop(0.7, '#4f6e9c');
    bodyG.addColorStop(1, '#314970');
    c.fillStyle = bodyG;
    c.fillRect(cx - 125, baseLine - 310, 250, 310);

    // Main Central Spire towering to y ≈ 118
    drawCrystalSpire(cx, baseLine - 170, 82, 495, 13, 1.0);

    // Vertical luminous crystal colonnade ribs along main facade
    for (let ci = -7; ci <= 7; ci++) {
      const px = cx + ci * 16;
      c.strokeStyle = ci % 2 === 0 ? 'rgba(240, 250, 255, 0.65)' : 'rgba(42, 66, 104, 0.55)';
      c.lineWidth = ci % 2 === 0 ? 2.0 : 1.5;
      c.beginPath();
      c.moveTo(px, baseLine - 280);
      c.lineTo(px, baseLine);
      c.stroke();
    }

    // Layered Thai Crystalline Gables ("หน้าบันซ้อนชั้น")
    drawLayeredThaiGable(cx, baseLine - 345, 96, 108, 4);
    drawLayeredThaiGable(cx, baseLine - 228, 80, 92, 4);

    // Warm Golden Interior Sanctuary Lights in Side Alcoves
    [-76, -48, 48, 76].forEach(function (ox) {
      const wg = c.createRadialGradient(cx + ox, baseLine - 52, 2, cx + ox, baseLine - 52, 26);
      wg.addColorStop(0, 'rgba(255, 240, 195, 0.92)');
      wg.addColorStop(0.45, 'rgba(253, 196, 112, 0.45)');
      wg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      c.fillStyle = wg;
      c.beginPath(); c.arc(cx + ox, baseLine - 52, 26, 0, Math.PI * 2); c.fill();
    });

    // 6. Radiant Golden Central Sanctuary Portal ("ซุ้มประตูแสงทองวิมานแก้ว")
    const doorG = c.createRadialGradient(cx, baseLine - 56, 6, cx, baseLine - 56, 115);
    doorG.addColorStop(0, 'rgba(255, 253, 240, 1.0)');
    doorG.addColorStop(0.28, 'rgba(255, 224, 150, 0.82)');
    doorG.addColorStop(0.62, 'rgba(245, 168, 96, 0.32)');
    doorG.addColorStop(1, 'rgba(245, 158, 11, 0)');
    c.fillStyle = doorG;
    c.beginPath(); c.arc(cx, baseLine - 56, 115, 0, Math.PI * 2); c.fill();

    // Pointed Thai Archway Door Frame
    c.fillStyle = '#fffbeb';
    c.beginPath();
    c.moveTo(cx - 24, baseLine + 2);
    c.lineTo(cx - 24, baseLine - 82);
    c.quadraticCurveTo(cx - 20, baseLine - 110, cx, baseLine - 124);
    c.quadraticCurveTo(cx + 20, baseLine - 110, cx + 24, baseLine - 82);
    c.lineTo(cx + 24, baseLine + 2);
    c.closePath();
    c.fill();
    c.strokeStyle = '#fde68a';
    c.lineWidth = 3.2;
    c.stroke();

    // Golden Reflection Strip cascading down the mirrored courtyard walkway
    const walkG = c.createLinearGradient(cx, baseLine, cx, S * 0.93);
    walkG.addColorStop(0, 'rgba(255, 236, 178, 0.88)');
    walkG.addColorStop(0.45, 'rgba(253, 206, 134, 0.45)');
    walkG.addColorStop(1, 'rgba(253, 186, 116, 0)');
    c.fillStyle = walkG;
    c.beginPath();
    c.moveTo(cx - 24, baseLine);
    c.lineTo(cx + 24, baseLine);
    c.lineTo(cx + 58, S * 0.93);
    c.lineTo(cx - 58, S * 0.93);
    c.closePath();
    c.fill();

    // 7. Foreground Flanking Crystal Stupas / Pavilions (Matching Reference Courtyard Symmetry)
    drawCrystalSpire(cx - 156, baseLine + 44, 34, 175, 7, 0.94);
    drawCrystalSpire(cx + 156, baseLine + 44, 34, 175, 7, 0.94);
    drawCrystalSpire(cx - 245, baseLine + 62, 28, 145, 6, 0.88);
    drawCrystalSpire(cx + 245, baseLine + 62, 28, 145, 6, 0.88);

    // 8. Luminous Sea of Ethereal Clouds Cradling the Palace Base
    for (let i = 0; i < 42; i++) {
      const u = i / 41;
      const px = S * (0.14 + u * 0.72) + (rng() - 0.5) * 48;
      const arch = Math.abs(u - 0.5) * 2.0;
      const py = baseLine + 52 + (1.0 - arch) * 34 + (rng() - 0.5) * 36;
      const rx = 56 + rng() * 64;
      const ry = 26 + rng() * 26;
      const cg = c.createRadialGradient(px, py - ry * 0.25, 4, px, py, rx);
      cg.addColorStop(0, 'rgba(238, 246, 255, ' + (0.28 + rng() * 0.16).toFixed(2) + ')');
      cg.addColorStop(0.55, 'rgba(182, 198, 224, 0.14)');
      cg.addColorStop(1, 'rgba(130, 150, 188, 0)');
      c.save();
      c.translate(px, py);
      c.scale(1, ry / rx);
      c.fillStyle = cg;
      c.beginPath(); c.arc(0, 0, rx, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // Soft outer radial feather so atlas borders NEVER create a visible box
    c.save();
    c.globalCompositeOperation = 'destination-in';
    const mask = c.createRadialGradient(cx, S * 0.52, S * 0.36, cx, S * 0.52, S * 0.495);
    mask.addColorStop(0, 'rgba(0,0,0,1)');
    mask.addColorStop(0.80, 'rgba(0,0,0,0.92)');
    mask.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = mask;
    c.fillRect(0, 0, S, S);
    c.restore();

    cachedPalaceCanvas = cv;
    return cv;
  }

  // ==========================================================================
  // 3. INITIALIZE 4,096 CINEMA-BALANCED GPU PARTICLES
  //    - 240 graceful wind-swept heart-notched 3D peach petals
  //    - 170 rising golden-rose Spirit Qi fireflies
  //    - 28 soft foreground bokeh petals
  //    - 3,658 ultra-delicate atmospheric stardust motes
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
      if (i < 240) kind = 0.0;
      else if (i < 410) kind = 1.0;
      else if (i < 438) kind = 2.0;

      if (kind === 0.0) {
        const driftU = r();
        data[o + 0] = 0.56 + (r() - 0.5) * 0.28 - driftU * 0.58;
        data[o + 1] = 0.34 + (r() - 0.5) * 0.22 + driftU * 0.56;
        data[o + 2] = r();
        data[o + 3] = 5.4 + r() * 5.8;
      } else if (kind === 1.0) {
        data[o + 0] = 0.50 + (r() - 0.5) * 0.36;
        data[o + 1] = 0.32 + r() * 0.44;
        data[o + 2] = r();
        data[o + 3] = 3.2 + r() * 4.6;
      } else if (kind === 2.0) {
        data[o + 0] = r();
        data[o + 1] = r();
        data[o + 2] = r();
        data[o + 3] = 18.0 + r() * 24.0;
      } else {
        data[o + 0] = r();
        data[o + 1] = r();
        data[o + 2] = r();
        data[o + 3] = 1.0 + r() * 1.6;
      }

      data[o + 4] = kind === 1.0 ? ((r() - 0.5) * 0.016) : -(0.036 + r() * 0.056);
      data[o + 5] = kind === 1.0 ? -(0.022 + r() * 0.040) : (0.022 + r() * 0.038);
      data[o + 6] = r() * Math.PI * 2;
      data[o + 7] = r() * Math.PI * 2;

      data[o + 8] = kind;
      data[o + 9] = r() * 100.0;
      if (kind === 0.0) data[o + 10] = 0.72 + r() * 0.26;
      else if (kind === 1.0) data[o + 10] = 0.54 + r() * 0.42;
      else if (kind === 2.0) data[o + 10] = 0.16 + r() * 0.16;
      else data[o + 10] = 0.06 + r() * 0.14;

      data[o + 11] = (r() - 0.5) * 3.4;
    }
    return data;
  }

  // ==========================================================================
  // 4. STRICT SPEC WGSL SHADERS (NATIVE WEBGPU + COMPUTE 4,096 PARTICLES)
  // ==========================================================================
  const WGSL_WORLD_AND_TREE = /* wgsl */`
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
    @group(0) @binding(4) var palaceTex: texture_2d<f32>;
    @group(0) @binding(5) var linSamp: sampler;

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

    fn starFlare(delta: vec2<f32>, radius: f32) -> f32 {
      let d = length(delta);
      let core = exp(-d / max(radius * 0.22, 0.0001));
      let rayH = exp(-abs(delta.y) / max(radius * 0.045, 0.0001)) * exp(-abs(delta.x) / max(radius * 1.65, 0.0001));
      let rayV = exp(-abs(delta.x) / max(radius * 0.045, 0.0001)) * exp(-abs(delta.y) / max(radius * 1.45, 0.0001));
      return core * 1.25 + (rayH + rayV) * 0.92;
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

      let curBloom = clamp(u.bloom_ctrl.x, 0.0, 1.0);
      let qiPulse = u.bloom_ctrl.y;

      let isPortrait = aspect < 0.85;
      let horizon: f32 = 0.57;

      let skyUv = uv + vec2<f32>(ptrX * 0.007, ptrY * 0.004);
      let moonCenter = vec2<f32>(select(0.18, 0.20, isPortrait), select(0.19, 0.17, isPortrait));
      let toMoon = (skyUv - moonCenter) * vec2<f32>(aspect, 1.0);
      let distMoon = length(toMoon);

      // ---- 1. MOODY STORMY ROSE-TWILIGHT SKY + STARS + SHOOTING STARS ----
      let skyT = clamp(uv.y / horizon, 0.0, 1.0);
      var col = mix(vec3<f32>(0.014, 0.012, 0.028), vec3<f32>(0.105, 0.068, 0.095), pow(max(skyT, 0.0001), 1.05));
      col = col + vec3<f32>(0.24, 0.13, 0.17) * sstep(0.58, 1.0, skyT) * exp(-sq((uv.x - 0.50) * 1.5)) * 0.72;

      if (uv.y < horizon + 0.02) {
        let starFade = sstep(horizon + 0.01, horizon * 0.16, uv.y);
        let grid1 = skyUv * vec2<f32>(165.0 * aspect, 165.0);
        let id1 = floor(grid1);
        let f1 = fract(grid1) - vec2<f32>(0.5);
        let rnd1 = hash21(id1);
        if (rnd1 > 0.958) {
          let tw = 0.45 + 0.55 * sin(t * (1.8 + rnd1 * 4.0) + rnd1 * 62.0);
          let core = sstep(0.18, 0.01, length(f1)) * tw * starFade;
          let sCol = mix(vec3<f32>(0.80, 0.90, 1.0), vec3<f32>(1.0, 0.93, 0.85), fract(rnd1 * 37.0));
          col = col + sCol * core * 1.25;
        }
        let cyc1 = fract(t * 0.13);
        if (cyc1 < 0.18) {
          let uS = cyc1 / 0.18;
          let head = vec2<f32>(0.86, 0.07) + vec2<f32>(-0.30, 0.14) * uS;
          let tail = vec2<f32>(0.86, 0.07) + vec2<f32>(-0.30, 0.14) * max(0.0, uS - 0.16);
          let sd = sdSegment((skyUv - head) * vec2<f32>(aspect, 1.0), vec2<f32>(0.0), (tail - head) * vec2<f32>(aspect, 1.0));
          col = col + vec3<f32>(1.0, 0.96, 0.88) * exp(-sd * 420.0) * sin(uS * 3.14159) * 1.05;
        }
        let cyc2 = fract(t * 0.095 + 0.48);
        if (cyc2 < 0.16) {
          let uS = cyc2 / 0.16;
          let head = vec2<f32>(0.56, 0.05) + vec2<f32>(-0.24, 0.12) * uS;
          let tail = vec2<f32>(0.56, 0.05) + vec2<f32>(-0.24, 0.12) * max(0.0, uS - 0.15);
          let sd = sdSegment((skyUv - head) * vec2<f32>(aspect, 1.0), vec2<f32>(0.0), (tail - head) * vec2<f32>(aspect, 1.0));
          col = col + vec3<f32>(0.85, 0.94, 1.0) * exp(-sd * 440.0) * sin(uS * 3.14159) * 0.92;
        }
      }

      // ---- 2. 3D RAY-SPHERE CRESCENT MOON ON THE LEFT SKY ----
      let moonR = select(0.058, 0.052, isPortrait);
      let haloRing = exp(-sq((distMoon - moonR * 2.55) / (moonR * 0.44))) * 0.09;
      let moonGlow = exp(-distMoon * 5.2) * 0.45 + exp(-distMoon * 14.0) * 0.50;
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

      // ---- 3. PERSPECTIVE VOLUMETRIC ROSE-LIT STORM CLOUDS + FORKED LIGHTNING ----
      let flashPos = vec2<f32>(flashX, flashY);
      if (stormOn > 0.5 && uv.y < horizon + 0.04) {
        let skyElev = max(horizon - uv.y, 0.02);
        let cloudZ = 0.34 / (skyElev + 0.08);
        let cloudX = (skyUv.x - 0.5) * aspect * cloudZ;
        let cP = vec2<f32>(cloudX * 0.72 - t * 0.045 * windPower, cloudZ * 0.65 + t * 0.025 * windPower);
        let cDen = fbm5(cP);
        let cDet = fbm4(cP * 2.15 + vec2<f32>(t * 0.02, -2.4));
        let density = cDen * 0.68 + cDet * 0.32;

        let moonClear = sstep(moonR * 1.3, moonR * 4.2, distMoon);
        let horSoft = sstep(horizon + 0.02, horizon - 0.07, uv.y);

        let riftMask = sstep(0.30, 0.56, 1.0 - density) * horSoft;
        let riftCenter = exp(-sq((skyUv.x - 0.48) * 1.45)) * 0.88 + 0.22;
        col = col + vec3<f32>(0.68, 0.38, 0.45) * riftMask * riftCenter * 0.78;

        let cMask = sstep(0.40, 0.74, density) * horSoft * mix(0.24, 1.0, moonClear);
        let roseEdge = sstep(0.64, 0.38, density) * riftCenter;
        let moonRim = exp(-distMoon * 2.8) * 0.55;
        var cloudCol = mix(vec3<f32>(0.026, 0.019, 0.032), vec3<f32>(0.15, 0.10, 0.13), cDet);
        cloudCol = cloudCol + vec3<f32>(0.58, 0.34, 0.40) * roseEdge * 0.62;
        cloudCol = cloudCol + vec3<f32>(0.36, 0.54, 0.78) * moonRim * 0.55;

        let distFlash = length((skyUv - flashPos) * vec2<f32>(aspect, 1.35));
        let cloudLightning = flashAmt * exp(-distFlash * 2.8) * (0.45 + 0.95 * cDet);
        cloudCol = cloudCol + vec3<f32>(0.80, 0.90, 1.0) * cloudLightning * 1.55;
        col = mix(col, cloudCol, cMask * 0.88);

        if (flashAmt > 0.04 && uv.y > flashY - 0.03 && uv.y < horizon + 0.01) {
          let segU = clamp((uv.y - flashY) / max(horizon - flashY, 0.05), 0.0, 1.0);
          let jag = (fbm4(vec2<f32>(segU * 14.0, t * 2.0 + flashX * 30.0)) - 0.5) * 0.11;
          let boltX = flashX + jag * sin(segU * 3.14159) + segU * 0.02;
          let dMain = abs(skyUv.x - boltX) * aspect;
          let bCore = exp(-dMain * 520.0) * 1.65;
          let bHalo = exp(-dMain * 62.0) * 0.55;
          var bSub: f32 = 0.0;
          if (segU > 0.32) {
            let bu = (segU - 0.32) / 0.68;
            let brX = boltX + bu * 0.10 + (fbm4(vec2<f32>(bu * 10.0, 9.1)) - 0.5) * 0.04;
            let dBr = abs(skyUv.x - brX) * aspect;
            bSub = (exp(-dBr * 680.0) * 0.9 + exp(-dBr * 95.0) * 0.25) * (1.0 - bu * 0.7);
          }
          let boltTotal = (bCore + bHalo + bSub) * flashAmt * sstep(0.0, 0.06, segU);
          col = col + vec3<f32>(0.80, 0.91, 1.0) * boltTotal + vec3<f32>(1.0) * bCore * flashAmt * 0.6;
        }
        col = col + vec3<f32>(0.45, 0.65, 0.98) * flashAmt * exp(-distFlash * 1.8) * 0.28;
      }

      // ---- 4. ETHEREAL CRYSTAL CELESTIAL PALACE ("วิมานแก้ว") RISING ABOVE HORIZON CLOUDS ----
      let palUvBase = uv + vec2<f32>(ptrX * 0.011, ptrY * 0.005);
      let palCenterX = select(0.79, 0.77, isPortrait);
      let palH = select(0.50, 0.42, isPortrait);
      let palW = palH / max(aspect, 0.48);
      let palBaseY = horizon + 0.055;
      let palLocal = vec2<f32>(
        (palUvBase.x - (palCenterX - palW * 0.5)) / max(palW, 0.01),
        (palUvBase.y - (palBaseY - palH * 0.86)) / max(palH, 0.01)
      );

      // Soft divine horizon glow enveloping the Crystal Palace
      let dPalace = length((palUvBase - vec2<f32>(palCenterX, horizon - palH * 0.34)) * vec2<f32>(aspect, 1.0));
      col = col + vec3<f32>(0.58, 0.78, 1.0) * exp(-dPalace * 4.5) * (0.22 + flashAmt * 0.25);

      if (palLocal.x >= 0.0 && palLocal.x <= 1.0 && palLocal.y >= 0.0 && palLocal.y <= 1.0) {
        let pSamp = textureSampleLevel(palaceTex, linSamp, palLocal, 0.0);
        if (pSamp.a > 0.008) {
          let shimmer = 0.94 + 0.12 * sin(t * 1.6 + palLocal.x * 12.0 - palLocal.y * 8.0);
          var pCol = pSamp.rgb * shimmer;
          // Catch moonlit cool crystal sheen & storm lightning across crystal facets
          pCol = pCol + vec3<f32>(0.45, 0.68, 0.96) * flashAmt * 0.55;
          // Subtle warm golden heartbeat pulse inside the sanctuary archway
          let dDoor = length((palLocal - vec2<f32>(0.50, 0.72)) * vec2<f32>(1.3, 1.0));
          pCol = pCol + vec3<f32>(1.0, 0.84, 0.52) * exp(-dDoor * 6.5) * (0.32 + 0.16 * sin(t * 1.8));
          col = mix(col, pCol, clamp(pSamp.a * 0.96, 0.0, 1.0));
        }
      }

      // Live Twinkling 4-Point Celestial Starlight Cross-Flares on the 3 Crystal Spires!
      let mainSpirePos = vec2<f32>(palCenterX, palBaseY - palH * 0.86 + palH * 0.105);
      let leftSpirePos = vec2<f32>(palCenterX - palW * 0.094, palBaseY - palH * 0.86 + palH * 0.265);
      let rightSpirePos = vec2<f32>(palCenterX + palW * 0.094, palBaseY - palH * 0.86 + palH * 0.265);

      let fMain = starFlare((palUvBase - mainSpirePos) * vec2<f32>(aspect, 1.0), select(0.050, 0.042, isPortrait)) * (0.85 + 0.30 * sin(t * 2.1));
      let fLeft = starFlare((palUvBase - leftSpirePos) * vec2<f32>(aspect, 1.0), select(0.030, 0.025, isPortrait)) * (0.75 + 0.30 * sin(t * 2.5 + 1.4));
      let fRight = starFlare((palUvBase - rightSpirePos) * vec2<f32>(aspect, 1.0), select(0.030, 0.025, isPortrait)) * (0.75 + 0.30 * sin(t * 2.3 + 2.8));
      col = col + vec3<f32>(0.90, 0.96, 1.0) * (fMain * 0.95 + (fLeft + fRight) * 0.65);

      // ---- 5. FULL-HORIZON SEAWARD OCEAN REFLECTING CRYSTAL PALACE, ROSE CLOUDS & LEFT MOON ----
      if (uv.y >= horizon) {
        let waterY = max(uv.y - horizon, 0.0015);
        let zDepth = 0.22 / waterY;
        let wx = (uv.x - 0.5 + ptrX * 0.016) * zDepth * aspect;
        let wz = zDepth;

        let w1 = fbm4(vec2<f32>(wx * 2.4 + t * 0.22 * windPower, wz * 1.55 - t * 0.68 * windPower));
        let w2 = fbm4(vec2<f32>(wx * 5.8 - t * 0.38 * windPower, wz * 3.2 - t * 1.12 * windPower));
        let waveH = w1 * 0.62 + w2 * 0.38;
        let N = normalize(vec3<f32>((w1 - 0.5) * 0.34 + (w2 - 0.5) * 0.20, 1.0, (w2 - 0.5) * 0.32));
        let V = normalize(vec3<f32>((uv.x - 0.5) * aspect, waterY * 2.2, 1.0));
        let fresnel = 0.08 + 0.92 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.6);

        let deepSea = mix(vec3<f32>(0.085, 0.056, 0.082), vec3<f32>(0.010, 0.012, 0.026), pow(max(clamp(waterY / (1.0 - horizon), 0.0, 1.0), 0.0001), 0.65));
        let skyBounce = vec3<f32>(0.24, 0.15, 0.20) * (0.65 + 0.65 * waveH);
        col = mix(deepSea, skyBounce, fresnel * 0.68);

        let centerSpread = (uv.x - 0.50 + ptrX * 0.010) * aspect;
        let roseBand = exp(-sq(centerSpread / (0.14 + waterY * 0.72)));
        let glitter = pow(max(clamp(waveH * 1.26 + (0.5 + 0.5 * sin(wx * 20.0 + wz * 14.0 - t * 3.0)) * 0.25, 0.0, 1.0), 0.0001), 4.6);
        col = col + vec3<f32>(0.84, 0.54, 0.64) * roseBand * (0.20 + glitter * 1.15);

        let moonSpread = (uv.x - moonCenter.x * 0.96 + ptrX * 0.012) * aspect;
        let moonPath = exp(-sq(moonSpread / (0.045 + waterY * 0.38)));
        col = col + vec3<f32>(0.84, 0.93, 1.0) * moonPath * (0.22 + glitter * 1.42);

        // Shimmering Golden-Silver Crystal Palace reflection cascading across the ocean
        let palSpread = (uv.x - palCenterX + ptrX * 0.011) * aspect;
        let palPath = exp(-sq(palSpread / (0.055 + waterY * 0.42)));
        col = col + mix(vec3<f32>(0.76, 0.90, 1.0), vec3<f32>(1.0, 0.88, 0.62), exp(-waterY * 5.0)) * palPath * (0.28 + glitter * 1.25);

        let flashRefl = exp(-sq(((uv.x - flashX) * aspect) / (0.14 + waterY * 0.6))) * flashAmt * (0.35 + glitter * 0.95);
        col = col + vec3<f32>(0.78, 0.90, 1.0) * flashRefl * 0.75;
      }

      let horMist = exp(-abs(uv.y - horizon) * 26.0) * 0.22;
      col = mix(col, vec3<f32>(0.36, 0.24, 0.30), horMist);

      // ---- 6. BROAD EXPANDED BASALT PROMONTORY (WIDE ROCK PLATEAU GROUNDING ALL CURVING ROOTS) ----
      let cUv = uv + vec2<f32>(ptrX * 0.022, ptrY * 0.008);
      let tipY: f32 = 0.632;
      let depthT = clamp((cUv.y - tipY) / max(1.0 - tipY, 0.01), 0.0, 1.0);
      let rockCenterX = select(0.46, 0.46, isPortrait) + (fbm4(vec2<f32>(cUv.y * 4.5, 2.3)) - 0.5) * 0.016;
      let baseHalfW = mix(select(0.210, 0.305, isPortrait), select(0.445, 0.650, isPortrait), pow(max(depthT, 0.0001), 0.88));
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
        let bloomGlow = 0.16 + curBloom * 0.26 + qiSurge * 0.30;
        rockCol = rockCol + vec3<f32>(0.96, 0.56, 0.74) * exp(-dRoot * 4.2) * bloomGlow;
        rockCol = rockCol * (1.0 - exp(-dRoot * 9.5) * 0.72);

        let edgeSpray = exp(min(distRock, 0.0) * 38.0) * 0.14;
        rockCol = rockCol + vec3<f32>(0.68, 0.60, 0.66) * edgeSpray;

        col = mix(col, rockCol, rockMask);
      }

      // ---- 7. MONUMENTAL ANCIENT PEACH TREE: GROUNDED CURVING ROOTS + ULTRA-SMOOTH SILK QI + PROGRESSIVE BLOOM ----
      let tRect = u.tree_rect;
      let localTree = vec2<f32>(
        (cUv.x - (tRect.x - tRect.z * 0.50)) / max(tRect.z, 0.01),
        (cUv.y - (tRect.y - tRect.w * 0.77)) / max(tRect.w, 0.01)
      );

      let swayFactor = pow(max(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 0.0001), 1.55);
      let breeze = (sin(t * 1.45 * windPower + localTree.x * 5.2 + localTree.y * 3.0) * 0.0095
                  + sin(t * 2.7 * windPower + localTree.x * 9.2) * 0.0038) * swayFactor * windPower;
      let treeUv = vec2<f32>(localTree.x + breeze, localTree.y + abs(breeze) * 0.20);
      let inTreeBounds = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      let safeTreeUv = clamp(treeUv, vec2<f32>(0.0), vec2<f32>(1.0));

      let woodSamp = textureSampleLevel(woodTex, linSamp, safeTreeUv, 0.0);
      let blosSamp = textureSampleLevel(blossomTex, linSamp, safeTreeUv, 0.0);
      let qiMap = textureSampleLevel(qiBloomTex, linSamp, safeTreeUv, 0.0);

      let crownPos = vec2<f32>(tRect.x, tRect.y - tRect.w * 0.38);
      let dCrown = length((cUv - crownPos) * vec2<f32>(aspect, 1.15));
      col = col + vec3<f32>(0.94, 0.48, 0.72) * exp(-dCrown * 4.2) * (0.06 + curBloom * 0.20 + qiSurge * 0.22 + flashAmt * 0.12);

      let isLowerRoot = sstep(0.79, 0.86, treeUv.y);
      let rootRockClamp = mix(1.0, rockMask, isLowerRoot);
      let woodA = woodSamp.a * inTreeBounds * rootRockClamp;
      let qiVein = sstep(0.08, 0.92, qiMap.g) * inTreeBounds * rootRockClamp;
      let qiDist = qiMap.b;

      // Ultra-smooth liquid silk Qi ribbons rising smoothly from curving roots to boughs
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

      // B. Progressive Blossoms waking up & unfurling smoothly as Spirit Qi fills the tree
      let bloomOrd = qiMap.r;
      let blossomVis = sstep(bloomOrd - 0.15, bloomOrd + 0.04, curBloom * 1.14);
      let freshSpark = exp(-sq((curBloom * 1.14 - bloomOrd) / 0.095)) * sstep(0.03, 0.18, curBloom) * sstep(0.99, 0.82, curBloom);
      let blosA = blosSamp.a * inTreeBounds * blossomVis;

      if (blosA > 0.004) {
        var bCol = blosSamp.rgb;
        let bLum = dot(bCol, vec3<f32>(0.3, 0.6, 0.1));
        let leftMoonCatch = sstep(0.66, 0.16, treeUv.x) * sstep(0.32, 0.92, bLum);
        bCol = bCol + vec3<f32>(0.82, 0.92, 1.0) * leftMoonCatch * (0.16 + flashAmt * 0.55);
        bCol = bCol + vec3<f32>(1.0, 0.88, 0.62) * freshSpark * (0.75 + qiSurge * 0.5);
        bCol = bCol + vec3<f32>(1.0, 0.76, 0.88) * qiSurge * 0.18 * bLum;
        col = mix(col, bCol, blosA);
      }

      col = (col * (col * 2.51 + vec3<f32>(0.03))) / (col * (col * 2.43 + vec3<f32>(0.59)) + vec3<f32>(0.14));
      let vUv = (uv - vec2<f32>(0.5)) * vec2<f32>(1.14, 1.10);
      let vig = 1.0 - dot(vUv, vUv) * 0.44;
      col = col * clamp(vig, 0.48, 1.0);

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

      let gust = 0.85 + 0.35 * sin(t * 0.85 + pt.pos_size.y * 4.5);
      let turbX = sin(t * 1.25 + seed + pt.pos_size.y * 7.5) * 0.015 * wind;
      let turbY = cos(t * 0.95 + seed * 1.3 + pt.pos_size.x * 6.0) * 0.008;

      if (kind < 0.5) {
        let wFactor = 0.48 + 0.72 * wind;
        let flutterX = sin(t * (1.8 + hash11(seed) * 1.4) + seed + pt.pos_size.y * 9.0) * 0.022 * wFactor;
        let liftY = cos(t * (1.3 + hash11(seed + 3.0) * 1.1) + seed * 1.7 + pt.pos_size.x * 7.5) * 0.015 * wFactor;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * wFactor * gust + flutterX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * (0.62 + 0.38 * wind) + liftY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * (0.75 + 0.45 * wind) * dt;
        pt.vel_rot.w = pt.vel_rot.w + (2.8 + hash11(seed) * 2.6) * dt;
        if (pt.pos_size.x < -0.06 || pt.pos_size.y > 1.05 || pt.pos_size.y < -0.06) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 1.7) - 0.46) * tRect.z * 0.76;
          pt.pos_size.y = tRect.y - (0.24 + hash11(seed * 1.9 + t * 2.3) * 0.54) * tRect.w;
        }
      } else if (kind < 1.5) {
        let boost = 1.0 + qiSurge * 1.35;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x + turbX * 1.1) * dt * boost;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * boost + turbY * 0.5) * dt;
        pt.vel_rot.w = pt.vel_rot.w + 3.2 * dt;
        if (pt.pos_size.y < 0.12 || pt.pos_size.x < -0.05 || pt.pos_size.x > 1.05) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 3.1) - 0.50) * tRect.z * 0.58;
          pt.pos_size.y = tRect.y + (0.04 - hash11(seed * 2.7 + t * 1.3) * 0.44) * tRect.w;
        }
      } else if (kind < 2.5) {
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 1.6 * wind * gust + turbX * 1.6) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * 1.2 + turbY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * 0.5 * dt;
        pt.vel_rot.w = pt.vel_rot.w + 1.5 * dt;
        if (pt.pos_size.x < -0.10 || pt.pos_size.y > 1.10) {
          pt.pos_size.x = 1.06 + hash11(seed + t) * 0.15;
          pt.pos_size.y = hash11(seed * 2.1 + t) * 0.85;
        }
      } else {
        pt.pos_size.x = pt.pos_size.x + (-pt.vel_rot.x * 0.30 * wind) * dt;
        pt.pos_size.y = pt.pos_size.y + turbY * 0.50 * dt;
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
      let flip = 0.30 + 0.70 * abs(cos(in.vel_rot.w));
      let isBokeh = (kind > 1.5) && (kind < 2.5);
      let isQi = (kind > 0.5) && (kind < 1.5);
      let isPetalLike = (kind < 0.5) || isBokeh;

      let parScale = select(0.020, 0.045, isBokeh);
      let px = in.pos_size.x - u.ptr_env.x * parScale * (0.4 + in.pos_size.z);
      let py = in.pos_size.y - u.ptr_env.y * parScale * 0.5;

      let dpiScale = clamp(H / 540.0, 1.05, 2.75);
      let sz = in.pos_size.w * dpiScale * select(1.0, 1.0 + u.fx_ctrl.y * 0.45, isQi);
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
      out.kind_alpha_flip_qi = vec4<f32>(kind, in.meta.z * bloomPetalGate, in.vel_rot.w, u.fx_ctrl.y);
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
      if (baseA < 0.005) { discard; }

      if (kind < 0.5) {
        let q = vec2<f32>(p.x, abs(p.y) - max(0.0, p.x - 0.22) * 0.44);
        let pd = length(vec2<f32>(q.x * 0.90, q.y * 1.24));
        if (pd > 0.95) { discard; }
        let soft = sstep(0.95, 0.42, pd);
        let grad = clamp(p.x * 0.58 + 0.54, 0.0, 1.0);
        let pCol = mix(vec3<f32>(0.96, 0.48, 0.72), vec3<f32>(1.0, 0.97, 0.99), grad) * (1.06 + 0.14 * sin(phase));
        return vec4<f32>(pCol, soft * baseA * 0.95);
      } else if (kind < 1.5) {
        let tw = 0.30 + 0.70 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 4.5);
        let qCol = mix(vec3<f32>(1.0, 0.76, 0.88), vec3<f32>(1.0, 0.96, 0.72), glow);
        return vec4<f32>(qCol * (1.25 + qi * 0.55), glow * baseA * tw);
      } else if (kind < 2.5) {
        let bokeh = sstep(1.0, 0.12, d);
        let bCol = mix(vec3<f32>(1.0, 0.85, 0.94), vec3<f32>(0.96, 0.48, 0.72), d);
        return vec4<f32>(bCol, bokeh * baseA * 0.55);
      } else {
        let tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(phase));
        let glow = exp(-d * d * 5.2);
        return vec4<f32>(vec3<f32>(0.92, 0.88, 0.96), glow * baseA * tw);
      }
    }
  `;

  // ==========================================================================
  // 5. WEBGL2 (GLSL ES 3.0) IDENTICAL AUTO-FALLBACK SHADERS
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
    uniform sampler2D uPalaceTex;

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
    float starFlare(vec2 delta, float radius) {
      float d = length(delta);
      float core = exp(-d / max(radius * 0.22, 0.0001));
      float rayH = exp(-abs(delta.y) / max(radius * 0.045, 0.0001)) * exp(-abs(delta.x) / max(radius * 1.65, 0.0001));
      float rayV = exp(-abs(delta.x) / max(radius * 0.045, 0.0001)) * exp(-abs(delta.y) / max(radius * 1.45, 0.0001));
      return core * 1.25 + (rayH + rayV) * 0.92;
    }

    void main() {
      vec2 uv = vUv;
      float W = uResTime.x, H = uResTime.y, t = uResTime.z;
      float aspect = W / max(H, 1.0);
      float ptrX = uPtrEnv.x, ptrY = uPtrEnv.y, flashAmt = uPtrEnv.z, flashX = uPtrEnv.w;
      float flashY = uFxCtrl.x, qiSurge = uFxCtrl.y, windPower = uFxCtrl.z, stormOn = uFxCtrl.w;
      float curBloom = clamp(uBloomCtrl.x, 0.0, 1.0), qiPulse = uBloomCtrl.y;
      bool isPortrait = aspect < 0.85;
      float horizon = 0.57;

      vec2 skyUv = uv + vec2(ptrX * 0.007, ptrY * 0.004);
      vec2 moonCenter = vec2(isPortrait ? 0.20 : 0.18, isPortrait ? 0.17 : 0.19);
      vec2 toMoon = (skyUv - moonCenter) * vec2(aspect, 1.0);
      float distMoon = length(toMoon);

      float skyT = clamp(uv.y / horizon, 0.0, 1.0);
      vec3 col = mix(vec3(0.014, 0.012, 0.028), vec3(0.105, 0.068, 0.095), pow(max(skyT, 0.0001), 1.05));
      col += vec3(0.24, 0.13, 0.17) * smoothstep(0.58, 1.0, skyT) * exp(-sq((uv.x - 0.50) * 1.5)) * 0.72;

      if (uv.y < horizon + 0.02) {
        float starFade = smoothstep(horizon + 0.01, horizon * 0.16, uv.y);
        vec2 g1 = skyUv * vec2(165.0 * aspect, 165.0);
        float r1 = hash21(floor(g1));
        if (r1 > 0.958) {
          float tw = 0.45 + 0.55 * sin(t * (1.8 + r1 * 4.0) + r1 * 62.0);
          col += mix(vec3(0.80, 0.90, 1.0), vec3(1.0, 0.93, 0.85), fract(r1 * 37.0)) * smoothstep(0.18, 0.01, length(fract(g1) - 0.5)) * tw * starFade * 1.25;
        }
        float c1 = fract(t * 0.13);
        if (c1 < 0.18) {
          float uS = c1 / 0.18;
          vec2 hd = vec2(0.86, 0.07) + vec2(-0.30, 0.14) * uS;
          vec2 tl = vec2(0.86, 0.07) + vec2(-0.30, 0.14) * max(0.0, uS - 0.16);
          col += vec3(1.0, 0.96, 0.88) * exp(-sdSegment((skyUv - hd) * vec2(aspect, 1.0), vec2(0.0), (tl - hd) * vec2(aspect, 1.0)) * 420.0) * sin(uS * 3.14159) * 1.05;
        }
        float c2 = fract(t * 0.095 + 0.48);
        if (c2 < 0.16) {
          float uS = c2 / 0.16;
          vec2 hd = vec2(0.56, 0.05) + vec2(-0.24, 0.12) * uS;
          vec2 tl = vec2(0.56, 0.05) + vec2(-0.24, 0.12) * max(0.0, uS - 0.15);
          col += vec3(0.85, 0.94, 1.0) * exp(-sdSegment((skyUv - hd) * vec2(aspect, 1.0), vec2(0.0), (tl - hd) * vec2(aspect, 1.0)) * 440.0) * sin(uS * 3.14159) * 0.92;
        }
      }

      float moonR = isPortrait ? 0.052 : 0.058;
      col += vec3(0.76, 0.86, 1.0) * (exp(-distMoon * 5.2) * 0.45 + exp(-distMoon * 14.0) * 0.50 + exp(-sq((distMoon - moonR * 2.55) / (moonR * 0.44))) * 0.09);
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
        float skyElev = max(horizon - uv.y, 0.02);
        float cloudZ = 0.34 / (skyElev + 0.08);
        vec2 cP = vec2((skyUv.x - 0.5) * aspect * cloudZ * 0.72 - t * 0.045 * windPower, cloudZ * 0.65 + t * 0.025 * windPower);
        float cDen = fbm5(cP), cDet = fbm4(cP * 2.15 + vec2(t * 0.02, -2.4));
        float den = cDen * 0.68 + cDet * 0.32;
        float horSoft = smoothstep(horizon + 0.02, horizon - 0.07, uv.y);
        float rCtr = exp(-sq((skyUv.x - 0.48) * 1.45)) * 0.88 + 0.22;
        col += vec3(0.68, 0.38, 0.45) * smoothstep(0.30, 0.56, 1.0 - den) * horSoft * rCtr * 0.78;
        float cMask = smoothstep(0.40, 0.74, den) * horSoft * mix(0.24, 1.0, smoothstep(moonR * 1.3, moonR * 4.2, distMoon));
        vec3 cCol = mix(vec3(0.026, 0.019, 0.032), vec3(0.15, 0.10, 0.13), cDet) + vec3(0.58, 0.34, 0.40) * smoothstep(0.64, 0.38, den) * rCtr * 0.62 + vec3(0.36, 0.54, 0.78) * exp(-distMoon * 2.8) * 0.30;
        float dF = length((skyUv - flashPos) * vec2(aspect, 1.35));
        cCol += vec3(0.80, 0.90, 1.0) * flashAmt * exp(-dF * 2.8) * (0.45 + 0.95 * cDet) * 1.55;
        col = mix(col, cCol, cMask * 0.88);
        if (flashAmt > 0.04 && uv.y > flashY - 0.03 && uv.y < horizon + 0.01) {
          float segU = clamp((uv.y - flashY) / max(horizon - flashY, 0.05), 0.0, 1.0);
          float boltX = flashX + (fbm4(vec2(segU * 14.0, t * 2.0 + flashX * 30.0)) - 0.5) * 0.11 * sin(segU * 3.14159) + segU * 0.02;
          float dM = abs(skyUv.x - boltX) * aspect;
          col += vec3(0.80, 0.91, 1.0) * (exp(-dM * 520.0) * 1.65 + exp(-dM * 62.0) * 0.55) * flashAmt * smoothstep(0.0, 0.06, segU);
        }
        col += vec3(0.45, 0.65, 0.98) * flashAmt * exp(-dF * 1.8) * 0.28;
      }

      // Ethereal Crystal Celestial Palace ("วิมานแก้ว") rising above horizon clouds
      vec2 palUvBase = uv + vec2(ptrX * 0.011, ptrY * 0.005);
      float palCenterX = isPortrait ? 0.77 : 0.79;
      float palH = isPortrait ? 0.42 : 0.50;
      float palW = palH / max(aspect, 0.48);
      float palBaseY = horizon + 0.055;
      vec2 palLocal = vec2(
        (palUvBase.x - (palCenterX - palW * 0.5)) / max(palW, 0.01),
        (palUvBase.y - (palBaseY - palH * 0.86)) / max(palH, 0.01)
      );

      float dPalace = length((palUvBase - vec2(palCenterX, horizon - palH * 0.34)) * vec2(aspect, 1.0));
      col += vec3(0.58, 0.78, 1.0) * exp(-dPalace * 4.5) * (0.22 + flashAmt * 0.25);

      if (palLocal.x >= 0.0 && palLocal.x <= 1.0 && palLocal.y >= 0.0 && palLocal.y <= 1.0) {
        vec4 pSamp = texture(uPalaceTex, palLocal);
        if (pSamp.a > 0.008) {
          float shimmer = 0.94 + 0.12 * sin(t * 1.6 + palLocal.x * 12.0 - palLocal.y * 8.0);
          vec3 pCol = pSamp.rgb * shimmer + vec3(0.45, 0.68, 0.96) * flashAmt * 0.55;
          float dDoor = length((palLocal - vec2(0.50, 0.72)) * vec2(1.3, 1.0));
          pCol += vec3(1.0, 0.84, 0.52) * exp(-dDoor * 6.5) * (0.32 + 0.16 * sin(t * 1.8));
          col = mix(col, pCol, clamp(pSamp.a * 0.96, 0.0, 1.0));
        }
      }

      vec2 mainSpirePos = vec2(palCenterX, palBaseY - palH * 0.86 + palH * 0.105);
      vec2 leftSpirePos = vec2(palCenterX - palW * 0.094, palBaseY - palH * 0.86 + palH * 0.265);
      vec2 rightSpirePos = vec2(palCenterX + palW * 0.094, palBaseY - palH * 0.86 + palH * 0.265);
      float fMain = starFlare((palUvBase - mainSpirePos) * vec2(aspect, 1.0), isPortrait ? 0.042 : 0.050) * (0.85 + 0.30 * sin(t * 2.1));
      float fLeft = starFlare((palUvBase - leftSpirePos) * vec2(aspect, 1.0), isPortrait ? 0.025 : 0.030) * (0.75 + 0.30 * sin(t * 2.5 + 1.4));
      float fRight = starFlare((palUvBase - rightSpirePos) * vec2(aspect, 1.0), isPortrait ? 0.025 : 0.030) * (0.75 + 0.30 * sin(t * 2.3 + 2.8));
      col += vec3(0.90, 0.96, 1.0) * (fMain * 0.95 + (fLeft + fRight) * 0.65);

      if (uv.y >= horizon) {
        float wY = max(uv.y - horizon, 0.0015), zD = 0.22 / wY;
        float wx = (uv.x - 0.5 + ptrX * 0.016) * zD * aspect;
        float w1 = fbm4(vec2(wx * 2.4 + t * 0.22 * windPower, zD * 1.55 - t * 0.68 * windPower));
        float w2 = fbm4(vec2(wx * 5.8 - t * 0.38 * windPower, zD * 3.2 - t * 1.12 * windPower));
        float wH = w1 * 0.62 + w2 * 0.38;
        vec3 N = normalize(vec3((w1 - 0.5) * 0.34 + (w2 - 0.5) * 0.20, 1.0, (w2 - 0.5) * 0.32));
        vec3 V = normalize(vec3((uv.x - 0.5) * aspect, wY * 2.2, 1.0));
        float fr = 0.08 + 0.92 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.6);
        vec3 deepSea = mix(vec3(0.085, 0.056, 0.082), vec3(0.010, 0.012, 0.026), pow(clamp(wY / (1.0 - horizon), 0.0, 1.0), 0.65));
        col = mix(deepSea, vec3(0.24, 0.15, 0.20) * (0.65 + 0.65 * wH), fr * 0.68);
        float glit = pow(clamp(wH * 1.26 + (0.5 + 0.5 * sin(wx * 20.0 + zD * 14.0 - t * 3.0)) * 0.25, 0.0, 1.0), 4.6);
        col += vec3(0.84, 0.54, 0.64) * exp(-sq(((uv.x - 0.50 + ptrX * 0.010) * aspect) / (0.14 + wY * 0.72))) * (0.20 + glit * 1.15);
        col += vec3(0.84, 0.93, 1.0) * exp(-sq(((uv.x - moonCenter.x * 0.96 + ptrX * 0.012) * aspect) / (0.045 + wY * 0.38))) * (0.22 + glit * 1.42);
        col += mix(vec3(0.76, 0.90, 1.0), vec3(1.0, 0.88, 0.62), exp(-wY * 5.0)) * exp(-sq(((uv.x - palCenterX + ptrX * 0.011) * aspect) / (0.055 + wY * 0.42))) * (0.28 + glit * 1.25);
        col += vec3(0.78, 0.90, 1.0) * exp(-sq(((uv.x - flashX) * aspect) / (0.14 + wY * 0.6))) * flashAmt * (0.35 + glit * 0.95) * 0.75;
      }
      col = mix(col, vec3(0.36, 0.24, 0.30), exp(-abs(uv.y - horizon) * 26.0) * 0.22);

      // Broad Expanded Basalt Promontory grounding all curving roots
      vec2 cUv = uv + vec2(ptrX * 0.022, ptrY * 0.008);
      float tipY = 0.632;
      float depthT = clamp((cUv.y - tipY) / max(1.0 - tipY, 0.01), 0.0, 1.0);
      float rockCenterX = 0.46 + (fbm4(vec2(cUv.y * 4.5, 2.3)) - 0.5) * 0.016;
      float baseHalfW = mix(isPortrait ? 0.305 : 0.210, isPortrait ? 0.650 : 0.445, pow(max(depthT, 0.0001), 0.88));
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
        rockCol += vec3(0.96, 0.56, 0.74) * exp(-dRoot * 4.2) * (0.16 + curBloom * 0.26 + qiSurge * 0.30);
        rockCol *= (1.0 - exp(-dRoot * 9.5) * 0.72);
        rockCol += vec3(0.68, 0.60, 0.66) * exp(min(distRock, 0.0) * 38.0) * 0.14;
        col = mix(col, rockCol, rockMask);
      }

      // Monumental Ancient Peach Tree: Grounded Curving Roots + Silk Spirit Qi + Progressive Blossoms
      vec2 localTree = vec2((cUv.x - (uTreeRect.x - uTreeRect.z * 0.50)) / max(uTreeRect.z, 0.01), (cUv.y - (uTreeRect.y - uTreeRect.w * 0.77)) / max(uTreeRect.w, 0.01));
      float swayF = pow(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 1.55);
      float breeze = (sin(t * 1.45 * windPower + localTree.x * 5.2 + localTree.y * 3.0) * 0.0095 + sin(t * 2.7 * windPower + localTree.x * 9.2) * 0.0038) * swayF * windPower;
      vec2 treeUv = vec2(localTree.x + breeze, localTree.y + abs(breeze) * 0.20);
      float inB = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      vec2 safeTreeUv = clamp(treeUv, 0.0, 1.0);

      vec4 woodSamp = texture(uWoodTex, safeTreeUv);
      vec4 blosSamp = texture(uBlossomTex, safeTreeUv);
      vec4 qiMap = texture(uQiBloomTex, safeTreeUv);

      col += vec3(0.94, 0.48, 0.72) * exp(-length((cUv - vec2(uTreeRect.x, uTreeRect.y - uTreeRect.w * 0.38)) * vec2(aspect, 1.15)) * 4.2) * (0.06 + curBloom * 0.20 + qiSurge * 0.22 + flashAmt * 0.12);

      float isLowerRoot = smoothstep(0.79, 0.86, treeUv.y);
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

      float bloomOrd = qiMap.r;
      float blosVis = smoothstep(bloomOrd - 0.15, bloomOrd + 0.04, curBloom * 1.14);
      float freshSpark = exp(-sq((curBloom * 1.14 - bloomOrd) / 0.095)) * smoothstep(0.03, 0.18, curBloom) * smoothstep(0.99, 0.82, curBloom);
      float blosA = blosSamp.a * inB * blosVis;
      if (blosA > 0.004) {
        vec3 bCol = blosSamp.rgb;
        float bLum = dot(bCol, vec3(0.3, 0.6, 0.1));
        bCol += vec3(0.82, 0.92, 1.0) * smoothstep(0.66, 0.16, treeUv.x) * smoothstep(0.32, 0.92, bLum) * (0.16 + flashAmt * 0.55);
        bCol += vec3(1.0, 0.88, 0.62) * freshSpark * (0.75 + qiSurge * 0.5);
        bCol += vec3(1.0, 0.76, 0.88) * qiSurge * 0.18 * bLum;
        col = mix(col, bCol, blosA);
      }

      col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
      float vig = 1.0 - dot((uv - 0.5) * vec2(1.14, 1.10), (uv - 0.5) * vec2(1.14, 1.10)) * 0.44;
      fragColor = vec4(clamp(col * clamp(vig, 0.48, 1.0), 0.0, 1.0), 1.0);
    }`;

  const GLSL_VS_PART = `#version 300 es
    uniform vec4 uResTime;
    uniform vec4 uPtrEnv;
    uniform vec4 uFxCtrl;
    uniform vec4 uTreeRect;
    uniform vec4 uBloomCtrl;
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
      float t = uResTime.z, wind = uFxCtrl.z, qi = uFxCtrl.y, curBloom = uBloomCtrl.x;
      float kind = (fid < 220.0) ? 0.0 : (fid < 380.0) ? 1.0 : (fid < 406.0) ? 2.0 : 3.0;
      float r1 = hash11(fid * 1.17), r2 = hash11(fid * 2.31), r3 = hash11(fid * 3.73);
      float dpiScale = clamp(uResTime.y / 540.0, 1.05, 2.75);
      float px, py, sz, flip, baseA;
      if (kind < 0.5) {
        float wF = 0.48 + 0.72 * wind;
        float cyc = fract(r1 + t * (0.048 + r2 * 0.052) * wF);
        px = uTreeRect.x + (r2 - 0.46) * uTreeRect.z * 0.76 - cyc * (0.54 + 0.34 * wind) + sin(t * 1.65 + fid + cyc * 6.0) * 0.022;
        py = uTreeRect.y - (0.24 + r3 * 0.54) * uTreeRect.w + cyc * 0.58 + cos(t * 1.3 + fid) * 0.012;
        sz = (5.4 + r3 * 5.6) * dpiScale;
        flip = 0.30 + 0.70 * abs(cos(t * 2.8 + fid));
        baseA = 0.86 * (0.25 + 0.75 * smoothstep(0.12, 0.72, curBloom));
      } else if (kind < 1.5) {
        float cyc = fract(r1 + t * (0.038 + r2 * 0.046) * (1.0 + qi * 0.85));
        px = uTreeRect.x + (r2 - 0.5) * uTreeRect.z * 0.58 + sin(t * 1.1 + fid) * 0.022;
        py = uTreeRect.y + (0.04 - r3 * 0.42) * uTreeRect.w - cyc * 0.40;
        sz = (3.0 + r3 * 4.2) * dpiScale * (1.0 + qi * 0.42);
        flip = 1.0;
        baseA = 0.76;
      } else if (kind < 2.5) {
        float cyc = fract(r1 + t * (0.055 + r2 * 0.055) * wind);
        px = 1.10 - cyc * 1.24;
        py = r2 * 0.85 + cyc * 0.22;
        sz = (18.0 + r3 * 22.0) * dpiScale;
        flip = 0.35 + 0.65 * abs(cos(t * 1.6 + fid));
        baseA = 0.24 * (0.25 + 0.75 * smoothstep(0.12, 0.72, curBloom));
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
    }`;

  const GLSL_FS_PART = `#version 300 es
    precision highp float;
    in vec2 vLocal;
    in vec4 vMeta;
    out vec4 fragColor;
    void main() {
      vec2 p = vLocal;
      float d = length(p);
      if (d > 1.0) discard;
      float kind = vMeta.x, baseA = vMeta.y, ph = vMeta.z, qi = vMeta.w;
      if (baseA < 0.005) discard;
      if (kind < 0.5) {
        vec2 q = vec2(p.x, abs(p.y) - max(0.0, p.x - 0.22) * 0.44);
        float pd = length(vec2(q.x * 0.90, q.y * 1.24));
        if (pd > 0.95) discard;
        vec3 pCol = mix(vec3(0.96, 0.48, 0.72), vec3(1.0, 0.97, 0.99), clamp(p.x * 0.58 + 0.54, 0.0, 1.0)) * (1.06 + 0.14 * sin(ph));
        fragColor = vec4(pCol, smoothstep(0.95, 0.42, pd) * baseA * 0.95);
      } else if (kind < 1.5) {
        float g = exp(-d * d * 4.5) * (0.30 + 0.70 * (0.5 + 0.5 * sin(ph)));
        fragColor = vec4(mix(vec3(1.0, 0.76, 0.88), vec3(1.0, 0.96, 0.72), g) * (1.25 + qi * 0.5), g * baseA);
      } else if (kind < 2.5) {
        fragColor = vec4(mix(vec3(1.0, 0.85, 0.94), vec3(0.96, 0.48, 0.72), d), smoothstep(1.0, 0.12, d) * baseA);
      } else {
        float tw = 0.25 + 0.75 * (0.5 + 0.5 * sin(ph));
        fragColor = vec4(vec3(0.92, 0.88, 0.96), exp(-d * d * 5.2) * baseA * tw);
      }
    }`;

  // ==========================================================================
  // 6. MOUNT CONTROLLER (PREFER WEBGPU NATIVE -> AUTO-FALLBACK WEBGL2)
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

    const hasManualBloom = typeof cfg.initialBloom === 'number';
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
      qiSurge: 0.42,
      manualBloomControl: hasManualBloom,
      targetBloom: hasManualBloom ? Math.max(0.05, Math.min(1.0, cfg.initialBloom)) : 0.16,
      curBloom: hasManualBloom ? Math.max(0.05, Math.min(1.0, cfg.initialBloom)) : 0.14,
      qiPulsePhase: 0.0,
      lightningAge: -1,
      lightningDur: 0.65,
      nextStrikeAt: 2.2,
      flashX: 0.76,
      flashY: 0.18
    };

    function triggerLightningNow() {
      if (!state.stormEnabled) return;
      state.lightningAge = 0;
      state.lightningDur = 0.58 + Math.random() * 0.24;
      state.flashX = Math.random() < 0.62 ? (0.64 + Math.random() * 0.24) : (0.12 + Math.random() * 0.22);
      state.flashY = 0.15 + Math.random() * 0.14;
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
      state.ptrX += (state.ptrTargetX - state.ptrX) * (1 - Math.exp(-dt * 3.8));
      state.ptrY += (state.ptrTargetY - state.ptrY) * (1 - Math.exp(-dt * 3.8));
      state.qiSurge += (0.28 - state.qiSurge) * (1 - Math.exp(-dt * 1.25));

      // Ultra-smooth liquid Qi wave flowing continuously from curving roots -> trunk -> boughs
      const prevPulse = state.qiPulsePhase;
      state.qiPulsePhase = (state.qiPulsePhase + dt * (0.20 + state.qiSurge * 0.11)) % 1.0;

      // On Landing Hero (auto mode), Qi waves naturally wake the blossoms until 100% full bloom!
      if (!state.manualBloomControl && state.targetBloom < 1.0) {
        if (state.qiPulsePhase > 0.34 && state.qiPulsePhase < 0.96) {
          state.targetBloom = Math.min(1.0, state.targetBloom + dt * (0.092 + state.qiSurge * 0.12));
        }
        if (state.qiPulsePhase < prevPulse) {
          state.targetBloom = Math.min(1.0, state.targetBloom + 0.05);
        }
      }
      state.curBloom += (state.targetBloom - state.curBloom) * (1 - Math.exp(-dt * 2.2));

      if (state.stormEnabled) {
        if (state.lightningAge < 0 && t >= state.nextStrikeAt) triggerLightningNow();
        if (state.lightningAge >= 0) {
          state.lightningAge += dt;
          if (state.lightningAge >= state.lightningDur) {
            state.lightningAge = -1;
            state.nextStrikeAt = t + 4.8 + Math.random() * 5.4;
          }
        }
      } else {
        state.lightningAge = -1;
      }
    }

    function computeTreeRect() {
      const aspect = state.W / Math.max(1, state.H);
      const isPortrait = aspect < 0.85;
      // Monumental, grand ancient peach tree towering majestically above the basalt headland
      const treeH = isPortrait ? 0.68 : 0.90;
      const treeW = treeH / Math.max(0.35, aspect);
      return { x: 0.46, y: 0.712, w: treeW, h: treeH };
    }

    // ---- Backend 1: Native WebGPU (Validated before seizing canvas) ----
    async function bootWebGPU(treeLayers, palaceCanvas) {
      if (!navigator.gpu || destroyed) return false;

      let adapter = null;
      try { adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); } catch (_) {}
      if (!adapter) { try { adapter = await navigator.gpu.requestAdapter(); } catch (_) {} }
      if (!adapter || destroyed) return false;

      const device = await adapter.requestDevice();
      if (!device || destroyed) return false;

      const maxDim = Math.min(2560, (device.limits && device.limits.maxTextureDimension2D) || 2560);
      const format = navigator.gpu.getPreferredCanvasFormat();

      function uploadCanvasTex(srcCanvas) {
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

      const woodTexture = uploadCanvasTex(treeLayers.woodCanvas);
      const blossomTexture = uploadCanvasTex(treeLayers.blossomCanvas);
      const qiBloomTexture = uploadCanvasTex(treeLayers.qiBloomCanvas);
      const palaceTexture = uploadCanvasTex(palaceCanvas);
      const linSampler = device.createSampler({ magFilter: 'linear', minFilter: 'linear' });

      const uniformData = new Float32Array(20);
      const uniformBuffer = device.createBuffer({
        size: 80,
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
          { binding: 1, resource: woodTexture.createView() },
          { binding: 2, resource: blossomTexture.createView() },
          { binding: 3, resource: qiBloomTexture.createView() },
          { binding: 4, resource: palaceTexture.createView() },
          { binding: 5, resource: linSampler }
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
              clearValue: { r: 0.014, g: 0.012, b: 0.028, a: 1.0 }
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

    // ---- Backend 2: Automatic WebGL2 Fallback (Identical Seaward Shaders) ----
    function bootWebGL2Fallback(treeLayers, palaceCanvas) {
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
      function makeTex(imgCanvas) {
        const t = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgCanvas);
        return t;
      }

      const progWorld = link(GLSL_VS_WORLD, GLSL_FS_WORLD);
      const progPart = link(GLSL_VS_PART, GLSL_FS_PART);
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);

      const texWood = makeTex(treeLayers.woodCanvas);
      const texBlos = makeTex(treeLayers.blossomCanvas);
      const texQi = makeTex(treeLayers.qiBloomCanvas);
      const texPalace = makeTex(palaceCanvas);

      const locW = {
        wood: gl.getUniformLocation(progWorld, 'uWoodTex'),
        blos: gl.getUniformLocation(progWorld, 'uBlossomTex'),
        qi: gl.getUniformLocation(progWorld, 'uQiBloomTex'),
        palace: gl.getUniformLocation(progWorld, 'uPalaceTex'),
        resTime: gl.getUniformLocation(progWorld, 'uResTime'),
        ptrEnv: gl.getUniformLocation(progWorld, 'uPtrEnv'),
        fxCtrl: gl.getUniformLocation(progWorld, 'uFxCtrl'),
        treeRect: gl.getUniformLocation(progWorld, 'uTreeRect'),
        bloomCtrl: gl.getUniformLocation(progWorld, 'uBloomCtrl')
      };
      const locP = {
        resTime: gl.getUniformLocation(progPart, 'uResTime'),
        ptrEnv: gl.getUniformLocation(progPart, 'uPtrEnv'),
        fxCtrl: gl.getUniformLocation(progPart, 'uFxCtrl'),
        treeRect: gl.getUniformLocation(progPart, 'uTreeRect'),
        bloomCtrl: gl.getUniformLocation(progPart, 'uBloomCtrl')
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
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texWood); gl.uniform1i(locW.wood, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texBlos); gl.uniform1i(locW.blos, 1);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, texQi); gl.uniform1i(locW.qi, 2);
        gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, texPalace); gl.uniform1i(locW.palace, 3);
        gl.uniform4f(locW.resTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(locW.ptrEnv, state.ptrX, state.ptrY, flashAmt, state.flashX);
        gl.uniform4f(locW.fxCtrl, state.flashY, state.qiSurge, state.windPower, stormFlag);
        gl.uniform4f(locW.treeRect, tr.x, tr.y, tr.w, tr.h);
        gl.uniform4f(locW.bloomCtrl, state.curBloom, state.qiPulsePhase, 0.0, 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(progPart);
        gl.uniform4f(locP.resTime, canvas.width, canvas.height, t, dt);
        gl.uniform4f(locP.ptrEnv, state.ptrX, state.ptrY, flashAmt, state.flashX);
        gl.uniform4f(locP.fxCtrl, state.flashY, state.qiSurge, state.windPower, stormFlag);
        gl.uniform4f(locP.treeRect, tr.x, tr.y, tr.w, tr.h);
        gl.uniform4f(locP.bloomCtrl, state.curBloom, state.qiPulsePhase, 0.0, 0.0);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, 1600);
      }

      rafId = requestAnimationFrame(renderGL);
      return true;
    }

    // Bootstrap asynchronously (Native WebGPU first -> seamless WebGL2 fallback)
    (async function boot() {
      try {
        const treeLayers = buildLayeredPeachTreeTextures();
        const palaceCanvas = buildCrystalPalaceTexture();
        try {
          const okGpu = await bootWebGPU(treeLayers, palaceCanvas);
          if (okGpu || destroyed) return;
        } catch (gpuErr) {
          console.warn('WebGPU fallback to WebGL2:', gpuErr);
        }
        try {
          const okGl = bootWebGL2Fallback(treeLayers, palaceCanvas);
          if (!okGl) activeBackend = 'unavailable';
        } catch (glErr) {
          console.warn('WebGL2 boot failed:', glErr);
          activeBackend = 'unavailable';
        }
      } catch (bootErr) {
        console.warn('hero-peach-engine texture build failed:', bootErr);
        activeBackend = 'unavailable';
      }
    })();

    return {
      setBloomProgress: function (ratio) {
        state.manualBloomControl = true;
        state.targetBloom = Math.max(0.05, Math.min(1.0, Number(ratio) || 0.05));
      },
      resetBloom: function () {
        state.manualBloomControl = false;
        state.curBloom = 0.04;
        state.targetBloom = 0.06;
        state.qiPulsePhase = 0.0;
        state.qiSurge = 0.85;
      },
      triggerQiSurge: function () {
        state.qiSurge = 1.65;
        state.qiPulsePhase = 0.02;
        if (!state.manualBloomControl) {
          state.targetBloom = Math.min(1.0, state.targetBloom + 0.18);
        }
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
    version: '2027.34-crystal-palace-peach-webgpu',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
