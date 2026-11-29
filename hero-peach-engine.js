/* ============================================================================
 * organ cloud 2.0 — True 3D Moonlit Promontory & Peach Sanctuary Engine
 * File: hero-peach-engine.js (Zero-Build Standalone Production Module)
 * Version: 2027.30-true3d-webgpu
 * Public Exports: window.RJCLOUD_HERO_PEACH
 *
 * Pure Native WebGPU Only (WGSL + Depth24Plus True 3D):
 * - มุมกล้องนิ่งละมุน (ไม่หมุน 360°) มองตรงตามสันผาหินบะซอลต์ยื่นออกสู่ทะเล
 * - ต้นดอกท้อโบราณ 3 มิติแท้ตรงปลายหน้าผา + รากเกาะหิน + ดอกท้อ 5 กลีบ 3 มิติ + แสงปราณ
 * - นกกระเรียนมงกุฎแดง 3 มิติ 5 ตัว (ปีก 3D Airfoil + ขนปลายปีกแยกซี่ข้างละ 6 เส้น)
 * - ดวงจันทร์เสี้ยว 3 มิติทางซ้าย + เมฆพายุแสงกุหลาบ + ฟ้าแลบ + ดาวตก + ฟองคลื่นซัดผา
 * - จูนพิเศษสำหรับ Apple GPU บน iPhone (60–120 FPS ProMotion) และ Desktop
 *
 * Public Controller API (ใช้ร่วมกันทั้ง index.html และ aiskilllab.html):
 *   ctrl.setBloomProgress(0..1) | ctrl.triggerQiSurge() | ctrl.setStormEnabled(bool)
 *   ctrl.triggerLightning()     | ctrl.destroy()
 * ============================================================================ */

(function (global) {
  'use strict';

  const CRANE_COUNT = 5;
  const PARTICLE_COUNT = 1000;

  // ==========================================================================
  // 1. DETERMINISTIC MATH, 3D VECTOR, NOISE & WEBGPU MATRIX HELPERS
  // ==========================================================================
  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function hash2D(ix, iz) {
    let n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function noise2D(x, z) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const fx = x - ix, fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uz = fz * fz * (3 - 2 * fz);
    const a = hash2D(ix, iz);
    const b = hash2D(ix + 1, iz);
    const c = hash2D(ix, iz + 1);
    const d = hash2D(ix + 1, iz + 1);
    return (a * (1 - ux) + b * ux) * (1 - uz) + (c * (1 - ux) + d * ux) * uz;
  }

  function fbm2(x, z, octaves) {
    let v = 0, a = 0.5, f = 1, norm = 0;
    for (let i = 0; i < octaves; i++) {
      v += noise2D(x * f, z * f) * a;
      norm += a;
      a *= 0.5;
      f *= 2.05;
    }
    return v / Math.max(norm, 0.0001);
  }

  function vec3Sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vec3Cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }
  function vec3Dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vec3Norm(a) {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }

  function evalCubic3(p0, p1, p2, p3, u) {
    const inv = 1 - u, inv2 = inv * inv, u2 = u * u;
    return [
      inv2 * inv * p0[0] + 3 * inv2 * u * p1[0] + 3 * inv * u2 * p2[0] + u2 * u * p3[0],
      inv2 * inv * p0[1] + 3 * inv2 * u * p1[1] + 3 * inv * u2 * p2[1] + u2 * u * p3[1],
      inv2 * inv * p0[2] + 3 * inv2 * u * p1[2] + 3 * inv * u2 * p2[2] + u2 * u * p3[2]
    ];
  }

  function mat4PerspectiveWebGPU(fovy, aspect, near, far) {
    const f = 1.0 / Math.tan(fovy * 0.5);
    const nf = 1.0 / (near - far);
    const out = new Float32Array(16);
    out[0] = f / Math.max(aspect, 0.2);
    out[5] = f;
    out[10] = far * nf;
    out[11] = -1.0;
    out[14] = far * near * nf;
    return out;
  }

  function mat4LookAt(eye, target, up) {
    const z = vec3Norm(vec3Sub(eye, target));
    const x = vec3Norm(vec3Cross(up, z));
    const y = vec3Cross(z, x);
    const out = new Float32Array(16);
    out[0] = x[0]; out[4] = x[1]; out[8]  = x[2]; out[12] = -vec3Dot(x, eye);
    out[1] = y[0]; out[5] = y[1]; out[9]  = y[2]; out[13] = -vec3Dot(y, eye);
    out[2] = z[0]; out[6] = z[1]; out[10] = z[2]; out[14] = -vec3Dot(z, eye);
    out[3] = 0;    out[7] = 0;    out[11] = 0;    out[15] = 1;
    return { mat: out, right: x, up: y, fwd: [-z[0], -z[1], -z[2]] };
  }

  function mat4Mul(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  // ==========================================================================
  // 2. TRUE 3D GEOMETRY BUILDERS
  //    A) Basalt Cliff Promontory  B) Ancient Peach Tree + 2,600+ 3D Blossoms
  //    C) Single 3D 5-Petal Cup    D) Red-Crowned 3D Crane  E) 3D Ocean Grid
  // ==========================================================================

  // A. Jagged Volcanic Basalt Promontory jutting straight into the ocean
  function buildCliffMesh() {
    const segX = 52, segZ = 76;
    const pos = [];
    const indices = [];

    function promontoryHalfWidth(z) {
      const t = Math.max(0, Math.min(1, (z + 3.4) / 16.4));
      const baseW = 1.65 + Math.pow(t, 1.35) * 4.25;
      const jag = (fbm2(z * 0.45 + 3.1, 7.4, 3) - 0.5) * 0.85;
      return Math.max(0.85, baseW + jag);
    }

    function cliffHeight(x, z) {
      const hw = promontoryHalfWidth(z);
      const edgeNoise = (fbm2(x * 0.55 + 2.3, z * 0.55 + 5.7, 4) - 0.5) * 0.65;
      const tipZ = -3.25 + (fbm2(x * 0.65 + 4.0, 2.2, 3) - 0.5) * 0.75;
      const distSide = (Math.abs(x) - (hw + edgeNoise)) / 1.15;
      const distTip = (tipZ - z) / 1.15;
      const edgeField = Math.max(distSide, distTip);

      const mask = 1.0 / (1.0 + Math.exp(edgeField * 4.4));
      const rawRock = fbm2(x * 0.52 + 8.1, z * 0.42 + 4.3, 4);
      const stepped = (Math.floor(rawRock * 5.2) / 5.2) * 0.55 + rawRock * 0.45;
      const fineFracture = (fbm2(x * 1.9 + 1.5, z * 1.9 + 6.2, 3) - 0.5) * 0.24;
      const spineArch = Math.exp(-x * x * 0.14) * 0.52;
      const tipSlope = 1.0 - Math.max(0, Math.min(1, (-z + 0.5) / 5.0)) * 0.12;

      // Natural stone anchor pad at the far promontory tip (0.0, -2.0)
      const rootDist = Math.hypot(x - 0.0, z + 2.0);
      const rootPad = Math.exp(-rootDist * rootDist * 0.36);

      let y = -1.65 + mask * (3.15 * tipSlope + stepped * 1.15 + spineArch + fineFracture);
      y = y * (1.0 - rootPad * 0.58) + 2.24 * (rootPad * 0.58);
      return y;
    }

    const gridPos = [];
    for (let iz = 0; iz <= segZ; iz++) {
      const z = -5.6 + (iz / segZ) * 19.6;
      for (let ix = 0; ix <= segX; ix++) {
        const sx = (ix / segX - 0.5) * 2.0;
        const x = Math.sign(sx) * Math.pow(Math.abs(sx), 1.35) * 9.2;
        gridPos.push([x, cliffHeight(x, z), z]);
      }
    }

    const stride = segX + 1;
    const eps = 0.12;
    for (let iz = 0; iz <= segZ; iz++) {
      for (let ix = 0; ix <= segX; ix++) {
        const p = gridPos[iz * stride + ix];
        const hx = cliffHeight(p[0] + eps, p[2]) - cliffHeight(p[0] - eps, p[2]);
        const hz = cliffHeight(p[0], p[2] + eps) - cliffHeight(p[0], p[2] - eps);
        const n = vec3Norm([-hx, 2 * eps, -hz]);
        pos.push(
          p[0], p[1], p[2], 0.0,
          n[0], n[1], n[2], 0.0,
          p[0] * 0.25, p[2] * 0.25, 0.0, Math.max(0, Math.min(1, (p[1] + 0.4) / 3.6))
        );
      }
    }

    for (let iz = 0; iz < segZ; iz++) {
      for (let ix = 0; ix < segX; ix++) {
        const i0 = iz * stride + ix;
        const i1 = i0 + 1;
        const i2 = i0 + stride;
        const i3 = i2 + 1;
        indices.push(i0, i2, i1, i1, i2, i3);
      }
    }

    return {
      verts: new Float32Array(pos),
      indices: new Uint32Array(indices),
      cliffHeight: cliffHeight
    };
  }

  // B. Ancient Peach Blossom Tree anchored at the promontory tip (0.0, -2.0)
  function buildTreeAndBlossoms(cliffHeight) {
    const rng = createRng(202799);
    const woodVerts = [];
    const woodIndices = [];
    const blossomInstances = [];

    const rootX = 0.0, rootZ = -2.0;
    const rootY = cliffHeight(rootX, rootZ) - 0.14;

    function addTube(pts, r0, r1, segsU, segsR, prog0, prog1, twistAmp) {
      const baseIdx = woodVerts.length / 12;
      let prevRight = [1, 0, 0];
      for (let i = 0; i <= segsU; i++) {
        const u = i / segsU;
        const p = evalCubic3(pts[0], pts[1], pts[2], pts[3], u);
        const pN = evalCubic3(pts[0], pts[1], pts[2], pts[3], Math.min(1, u + 0.02));
        const pP = evalCubic3(pts[0], pts[1], pts[2], pts[3], Math.max(0, u - 0.02));
        const tan = vec3Norm(vec3Sub(pN, pP));
        const ref = Math.abs(tan[1]) > 0.92 ? [1, 0, 0] : [0, 1, 0];
        let right = vec3Norm(vec3Cross(tan, ref));
        if (i > 0 && vec3Dot(right, prevRight) < 0) {
          right = [-right[0], -right[1], -right[2]];
        }
        prevRight = right;
        const binorm = vec3Cross(right, tan);
        const knot = 1.0 + Math.sin(u * 13.0 + twistAmp * 5.0) * 0.075 * twistAmp;
        const rad = (r0 * Math.pow(1 - u, 0.78) + r1 * u) * knot;
        const bProg = prog0 + (prog1 - prog0) * u;

        for (let j = 0; j <= segsR; j++) {
          const v = j / segsR;
          const ang = v * Math.PI * 2;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const ridges = 1.0 + Math.sin(ang * 5.0 + u * 8.0) * 0.06 * twistAmp;
          const nx = right[0] * ca + binorm[0] * sa;
          const ny = right[1] * ca + binorm[1] * sa;
          const nz = right[2] * ca + binorm[2] * sa;
          woodVerts.push(
            p[0] + nx * rad * ridges, p[1] + ny * rad * ridges, p[2] + nz * rad * ridges, bProg,
            nx, ny, nz, 0.0,
            v * 2.0, u * 4.0, 1.0, bProg
          );
        }
      }
      const stride = segsR + 1;
      for (let i = 0; i < segsU; i++) {
        for (let j = 0; j < segsR; j++) {
          const a = baseIdx + i * stride + j;
          const b = a + 1;
          const c = a + stride;
          const d = c + 1;
          woodIndices.push(a, c, b, b, c, d);
        }
      }
    }

    function spawnBlossomCloud(cx, cy, cz, radius, count, branchProg) {
      for (let k = 0; k < count; k++) {
        const th = rng() * Math.PI * 2;
        const ph = Math.acos(2 * rng() - 1);
        const rr = Math.pow(rng(), 0.45) * radius;
        const dx = Math.sin(ph) * Math.cos(th);
        const dy = Math.cos(ph) * 0.64;
        const dz = Math.sin(ph) * Math.sin(th);
        const px = cx + dx * rr;
        const py = cy + dy * rr;
        const pz = cz + dz * rr;
        const nOut = vec3Norm([
          dx + (rng() - 0.5) * 0.35,
          Math.abs(dy) * 0.55 + 0.38,
          dz + 0.28 + (rng() - 0.5) * 0.35
        ]);
        const isLeaf = rng() > 0.87 ? 1.0 : 0.0;
        const sc = isLeaf > 0.5 ? (0.14 + rng() * 0.10) : (0.16 + rng() * 0.17);
        const windW = Math.max(0.15, Math.min(1.0, (py - rootY) / 5.4));
        const bloomOrder = Math.max(0.02, Math.min(0.98, branchProg * 0.65 + rng() * 0.35));
        blossomInstances.push(
          px, py, pz, sc,
          nOut[0], nOut[1], nOut[2], rng() * Math.PI * 2,
          bloomOrder, rng(), isLeaf, windW
        );
      }
    }

    // 1. Gnarled Main Trunk arching slightly toward the moonlit left sky (-X)
    const trunkPts = [
      [rootX + 0.18, rootY - 0.14, rootZ + 0.06],
      [rootX - 0.10, rootY + 0.92, rootZ - 0.08],
      [rootX - 0.46, rootY + 1.92, rootZ + 0.06],
      [rootX - 0.52, rootY + 2.72, rootZ - 0.02]
    ];
    addTube(trunkPts, 0.46, 0.20, 18, 10, 0.0, 0.38, 1.0);

    // 2. 6 Exposed Cliff-Gripping 3D Roots hugging the promontory tip stones
    for (let r = 0; r < 6; r++) {
      const ang = (r / 6) * Math.PI * 2 + 0.28;
      const len = 1.15 + rng() * 0.65;
      const p0 = [rootX + 0.12 + Math.cos(ang) * 0.20, rootY + 0.22, rootZ + Math.sin(ang) * 0.20];
      const p1x = rootX + Math.cos(ang) * len * 0.45, p1z = rootZ + Math.sin(ang) * len * 0.45;
      const p2x = rootX + Math.cos(ang) * len * 0.78, p2z = rootZ + Math.sin(ang) * len * 0.78;
      const p3x = rootX + Math.cos(ang) * len,        p3z = rootZ + Math.sin(ang) * len;
      addTube([
        p0,
        [p1x, cliffHeight(p1x, p1z) + 0.10, p1z],
        [p2x, cliffHeight(p2x, p2z) + 0.02, p2z],
        [p3x, cliffHeight(p3x, p3z) - 0.10, p3z]
      ], 0.18, 0.026, 10, 6, 0.0, 0.05, 0.8);
    }

    // 3. 7 Wide-Spreading Boughs framing the stormy rose-lit horizon & left crescent moon
    const boughSpecs = [
      { t0: 0.56, r0: 0.20, r1: 0.048, mid: [-1.65, 0.78, 0.30],  arch: [-2.85, 1.18, 0.38],  dir: [-3.55, 0.92, 0.42] },
      { t0: 0.70, r0: 0.18, r1: 0.044, mid: [-1.32, 1.32, -0.58], arch: [-2.35, 2.18, -0.98], dir: [-2.95, 2.02, -1.25] },
      { t0: 0.84, r0: 0.17, r1: 0.042, mid: [-0.74, 1.65, 0.72],  arch: [-1.35, 2.68, 1.25],  dir: [-1.72, 2.85, 1.48] },
      { t0: 0.98, r0: 0.16, r1: 0.040, mid: [-0.14, 1.85, -0.26], arch: [-0.20, 2.95, -0.32], dir: [-0.18, 3.25, -0.35] },
      { t0: 0.95, r0: 0.16, r1: 0.040, mid: [0.76, 1.68, -0.65],  arch: [1.32, 2.75, -1.10],  dir: [1.65, 2.92, -1.32] },
      { t0: 0.80, r0: 0.18, r1: 0.044, mid: [1.22, 1.28, 0.48],   arch: [2.22, 2.08, 0.85],   dir: [2.85, 2.08, 1.05] },
      { t0: 0.65, r0: 0.19, r1: 0.046, mid: [1.38, 0.82, -0.18],  arch: [2.48, 1.30, -0.38],  dir: [3.25, 1.12, -0.45] }
    ];

    boughSpecs.forEach(function (bs) {
      const base = evalCubic3(trunkPts[0], trunkPts[1], trunkPts[2], trunkPts[3], bs.t0);
      const pts = [
        base,
        [base[0] + bs.mid[0],  base[1] + bs.mid[1],  base[2] + bs.mid[2]],
        [base[0] + bs.arch[0], base[1] + bs.arch[1], base[2] + bs.arch[2]],
        [base[0] + bs.dir[0],  base[1] + bs.dir[1],  base[2] + bs.dir[2]]
      ];
      addTube(pts, bs.r0, bs.r1, 14, 7, 0.35, 0.78, 0.7);

      for (let sub = 0; sub < 5; sub++) {
        const u = 0.38 + (sub / 5) * 0.56;
        const s0 = evalCubic3(pts[0], pts[1], pts[2], pts[3], u);
        const sN = evalCubic3(pts[0], pts[1], pts[2], pts[3], Math.min(1, u + 0.05));
        const dir = vec3Norm(vec3Sub(sN, s0));
        const side = sub % 2 === 0 ? 1 : -1;
        const perp = vec3Norm(vec3Cross(dir, [0, 1, 0]));
        const len = 1.0 + rng() * 0.8;
        const lift = 0.40 + rng() * 0.55;
        const s1 = [s0[0] + (dir[0] * 0.5 + perp[0] * side * 0.45) * len * 0.45, s0[1] + lift * 0.45, s0[2] + (dir[2] * 0.5 + perp[2] * side * 0.45) * len * 0.45];
        const s2 = [s0[0] + (dir[0] * 0.6 + perp[0] * side * 0.68) * len * 0.80, s0[1] + lift * 0.85, s0[2] + (dir[2] * 0.6 + perp[2] * side * 0.68) * len * 0.80];
        const s3 = [s0[0] + (dir[0] * 0.65 + perp[0] * side * 0.80) * len,       s0[1] + lift * 0.90, s0[2] + (dir[2] * 0.65 + perp[2] * side * 0.80) * len];
        addTube([s0, s1, s2, s3], bs.r1 * 1.15, 0.015, 8, 5, 0.70, 0.98, 0.35);

        spawnBlossomCloud(s2[0], s2[1] + 0.14, s2[2], 0.82, 24, 0.72);
        spawnBlossomCloud(s3[0], s3[1] + 0.18, s3[2], 1.00, 38, 0.92);
      }

      const tip = pts[3];
      spawnBlossomCloud(tip[0], tip[1] + 0.22, tip[2], 1.18, 44, 0.88);
    });

    return {
      woodVerts: new Float32Array(woodVerts),
      woodIndices: new Uint32Array(woodIndices),
      blossomData: new Float32Array(blossomInstances),
      blossomCount: blossomInstances.length / 12
    };
  }

  // C. True 3D 5-Petal Cupped Peach Blossom Mesh with Golden Stamen Crown
  function buildSingle3DBlossomMesh() {
    const verts = [], indices = [];
    function pushTri(a, b, c, rA, rB, rC, partType) {
      const n = vec3Norm(vec3Cross(vec3Sub(b, a), vec3Sub(c, a)));
      const base = verts.length / 8;
      verts.push(
        a[0], a[1], a[2], rA, n[0], n[1], n[2], partType,
        b[0], b[1], b[2], rB, n[0], n[1], n[2], partType,
        c[0], c[1], c[2], rC, n[0], n[1], n[2], partType
      );
      indices.push(base, base + 1, base + 2);
    }

    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), rx = -sa, rz = ca;
      const p0  = [ca * 0.08, 0.00, sa * 0.08];
      const pML = [ca * 0.54 + rx * 0.34, 0.16, sa * 0.54 + rz * 0.34];
      const pMR = [ca * 0.54 - rx * 0.34, 0.16, sa * 0.54 - rz * 0.34];
      const pTL = [ca * 0.96 + rx * 0.18, 0.30, sa * 0.96 + rz * 0.18];
      const pTC = [ca * 0.90,             0.27, sa * 0.90];
      const pTR = [ca * 0.96 - rx * 0.18, 0.30, sa * 0.96 - rz * 0.18];
      pushTri(p0, pML, pMR, 0.05, 0.55, 0.55, 0.0);
      pushTri(pML, pTL, pTC, 0.55, 0.98, 0.92, 0.0);
      pushTri(pML, pTC, pMR, 0.55, 0.92, 0.55, 0.0);
      pushTri(pMR, pTC, pTR, 0.55, 0.92, 0.98, 0.0);
    }
    const apex = [0, 0.24, 0];
    for (let s = 0; s < 5; s++) {
      const a0 = (s / 5) * Math.PI * 2, a1 = ((s + 1) / 5) * Math.PI * 2;
      pushTri(
        [Math.cos(a0) * 0.19, 0.06, Math.sin(a0) * 0.19],
        [Math.cos(a1) * 0.19, 0.06, Math.sin(a1) * 0.19],
        apex, 0, 0, 0, 1.0
      );
    }
    return { verts: new Float32Array(verts), indices: new Uint32Array(indices) };
  }

  // D. High-Detail Sculpted 3D Red-Crowned Crane (Grus japonensis)
  //    - Volumetric 3D Airfoil Wings + 6 Splayed Black Primary Feathers per Wing
  //    - Red Crown, Black Neck Stripe, Glossy Eyes, Golden Beak, Tail Plume & Trailing Legs
  function build3DCraneMesh() {
    const verts = [], indices = [];

    function pushTri(a, b, c, wingFlag, partId, spanA, spanB, spanC, side, uvA, uvB, uvC) {
      const n = vec3Norm(vec3Cross(vec3Sub(b, a), vec3Sub(c, a)));
      const base = verts.length / 12;
      const add = function (p, sp, uv) {
        verts.push(p[0], p[1], p[2], sp, n[0], n[1], n[2], side, wingFlag, partId, uv[0], uv[1]);
      };
      add(a, spanA, uvA);
      add(b, spanB, uvB);
      add(c, spanC, uvC);
      indices.push(base, base + 1, base + 2);
    }

    function addSculptedTube(stations, segsR, sideTag) {
      const base = verts.length / 12;
      const segsU = stations.length - 1;
      for (let i = 0; i <= segsU; i++) {
        const st = stations[i], p = st.p;
        const pN = stations[Math.min(segsU, i + 1)].p;
        const pP = stations[Math.max(0, i - 1)].p;
        const tan = vec3Norm(vec3Sub(pN, pP));
        const right = vec3Norm(vec3Cross([0, 1, 0], tan));
        const up = vec3Cross(tan, right);
        const uCoord = i / Math.max(1, segsU);
        for (let j = 0; j <= segsR; j++) {
          const vCoord = j / segsR;
          const ang = vCoord * Math.PI * 2;
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const rx = st.rx;
          const ry = sa < 0 ? st.ry * 1.12 : st.ry;
          let part = st.part;
          if (st.hasCrown && sa > 0.42 && Math.abs(ca) < 0.72) part = 2.0;
          else if (st.hasNeckStripe && sa < 0.25) part = 4.0;
          verts.push(
            p[0] + right[0] * ca * rx + up[0] * sa * ry,
            p[1] + right[1] * ca * rx + up[1] * sa * ry,
            p[2] + right[2] * ca * rx + up[2] * sa * ry,
            0.0,
            right[0] * ca + up[0] * sa, right[1] * ca + up[1] * sa, right[2] * ca + up[2] * sa, sideTag || 0.0,
            0.0, part, uCoord, vCoord
          );
        }
      }
      const stride = segsR + 1;
      for (let i = 0; i < segsU; i++) {
        for (let j = 0; j < segsR; j++) {
          const a = base + i * stride + j, b = a + 1, c = a + stride, d = c + 1;
          indices.push(a, b, c, b, d, c);
        }
      }
    }

    // 1. Sculpted Torso, S-Neck, Red-Crowned Head & Slender Beak
    addSculptedTube([
      { p: [0, 0.00, -0.84], rx: 0.025, ry: 0.015, part: 1.0 },
      { p: [0, 0.02, -0.62], rx: 0.095, ry: 0.075, part: 1.0 },
      { p: [0, 0.04, -0.38], rx: 0.165, ry: 0.140, part: 0.0 },
      { p: [0, 0.03, -0.10], rx: 0.225, ry: 0.195, part: 0.0 },
      { p: [0, 0.02,  0.18], rx: 0.215, ry: 0.185, part: 0.0 },
      { p: [0, 0.04,  0.42], rx: 0.140, ry: 0.125, part: 0.0 },
      { p: [0, 0.07,  0.64], rx: 0.072, ry: 0.068, part: 0.0, hasNeckStripe: true },
      { p: [0, 0.11,  0.86], rx: 0.056, ry: 0.055, part: 0.0, hasNeckStripe: true },
      { p: [0, 0.16,  1.06], rx: 0.054, ry: 0.054, part: 0.0, hasNeckStripe: true },
      { p: [0, 0.18,  1.18], rx: 0.074, ry: 0.076, part: 0.0, hasCrown: true },
      { p: [0, 0.17,  1.28], rx: 0.064, ry: 0.064, part: 0.0, hasCrown: true },
      { p: [0, 0.15,  1.36], rx: 0.034, ry: 0.036, part: 3.0 },
      { p: [0, 0.14,  1.54], rx: 0.020, ry: 0.022, part: 3.0 },
      { p: [0, 0.13,  1.72], rx: 0.006, ry: 0.007, part: 3.0 }
    ], 12, 0.0);

    // 2. Glossy Dark Eyes
    [-1, 1].forEach(function (side) {
      const ex = side * 0.058, ey = 0.182, ez = 1.245, er = 0.017;
      addSculptedTube([
        { p: [ex, ey, ez - er], rx: 0.003, ry: 0.003, part: 5.0 },
        { p: [ex, ey, ez],      rx: er,    ry: er,    part: 5.0 },
        { p: [ex, ey, ez + er], rx: 0.003, ry: 0.003, part: 5.0 }
      ], 6, side);
    });

    // 3. Arched Dark Bustle Tail Plume
    for (let tIdx = -2; tIdx <= 2; tIdx++) {
      const fanX = tIdx * 0.048;
      const archH = 0.10 - Math.abs(tIdx) * 0.022;
      const p0 = [fanX * 0.5, 0.04, -0.52];
      const p1 = [fanX * 1.15 - 0.03, 0.04 + archH, -0.96];
      const p2 = [fanX * 1.15 + 0.03, 0.04 + archH, -0.96];
      const p3 = [fanX * 1.45, -0.02, -1.24];
      pushTri(p0, p1, p2, 0.0, 1.0, 0, 0, 0, 0, [0.5, 0], [0, 0.6], [1, 0.6]);
      pushTri(p1, p3, p2, 0.0, 1.0, 0, 0, 0, 0, [0, 0.6], [0.5, 1.0], [1, 0.6]);
    }

    // 4. Trailing Slender Legs
    [-0.072, 0.072].forEach(function (lx) {
      addSculptedTube([
        { p: [lx, -0.06, -0.35], rx: 0.024, ry: 0.024, part: 3.0 },
        { p: [lx * 1.04, -0.09, -0.95], rx: 0.015, ry: 0.015, part: 3.0 },
        { p: [lx * 1.08, -0.10, -1.62], rx: 0.010, ry: 0.010, part: 3.0 }
      ], 6, Math.sign(lx));
    });

    // 5. True 3D Volumetric Airfoil Wings + 6 Splayed Black Primary Feathers per Side
    [-1, 1].forEach(function (side) {
      const spanSegs = 12;
      const chordPts = [0.0, 0.25, 0.58, 1.0];
      const wingGridTop = [];
      const wingGridBot = [];

      for (let i = 0; i <= spanSegs; i++) {
        const s = i / spanSegs;
        const x = side * (0.14 + s * 1.56);
        const leadZ = 0.44 + Math.sin(s * Math.PI * 0.78) * 0.16 - s * s * 0.34;
        const chord = 0.94 * (1.0 - s * 0.48) + Math.sin(s * Math.PI) * 0.14;
        const trailZ = leadZ - chord;
        const camber = 0.11 * Math.sin(s * Math.PI * 0.92) + 0.04;
        const thick = 0.055 * (1.0 - s * 0.78);
        const rowT = [], rowB = [];
        for (let j = 0; j < chordPts.length; j++) {
          const c = chordPts[j];
          const z = leadZ + (trailZ - leadZ) * c;
          const arch = Math.sin(c * Math.PI) * camber;
          const tHalf = Math.sin(Math.pow(c, 0.65) * Math.PI) * thick;
          rowT.push([x, 0.07 + arch + tHalf, z]);
          rowB.push([x, 0.07 + arch - tHalf * 0.6, z]);
        }
        wingGridTop.push(rowT);
        wingGridBot.push(rowB);
      }

      for (let i = 0; i < spanSegs; i++) {
        const s0 = i / spanSegs, s1 = (i + 1) / spanSegs;
        for (let j = 0; j < chordPts.length - 1; j++) {
          const c0 = chordPts[j], c1 = chordPts[j + 1];
          const isBlackTrail = c1 >= 0.95 && s1 > 0.24 ? 1.0 : 0.0;
          const t00 = wingGridTop[i][j],     t10 = wingGridTop[i + 1][j];
          const t01 = wingGridTop[i][j + 1], t11 = wingGridTop[i + 1][j + 1];
          const b00 = wingGridBot[i][j],     b10 = wingGridBot[i + 1][j];
          const b01 = wingGridBot[i][j + 1], b11 = wingGridBot[i + 1][j + 1];

          pushTri(t00, t10, t11, 1.0, isBlackTrail, s0, s1, s1, side, [s0, c0], [s1, c0], [s1, c1]);
          pushTri(t00, t11, t01, 1.0, isBlackTrail, s0, s1, s0, side, [s0, c0], [s1, c1], [s0, c1]);
          pushTri(b00, b11, b10, 1.0, isBlackTrail, s0, s1, s1, side, [s0, c0], [s1, c1], [s1, c0]);
          pushTri(b00, b01, b11, 1.0, isBlackTrail, s0, s0, s1, side, [s0, c0], [s0, c1], [s1, c1]);
        }
      }

      // 6 Individual Splayed Black Primary Flight Feathers at Each Wingtip
      for (let f = 0; f < 6; f++) {
        const fu = f / 5;
        const rootX = side * (1.58 - fu * 0.16);
        const rootZ = 0.24 - fu * 0.42;
        const rootY = 0.09 - fu * 0.025;
        const fLen = 0.56 - fu * 0.12;
        const sweepZ = 0.05 - fu * 0.26;
        const fLift = 0.08 - fu * 0.05;
        const fWidth = 0.044;

        const rA = [rootX, rootY, rootZ + fWidth * 0.5];
        const rB = [rootX, rootY, rootZ - fWidth * 0.5];
        const mA = [rootX + side * fLen * 0.55, rootY + fLift * 0.55, rootZ + sweepZ * 0.5 + fWidth * 0.36];
        const mB = [rootX + side * fLen * 0.55, rootY + fLift * 0.55, rootZ + sweepZ * 0.5 - fWidth * 0.36];
        const tip = [rootX + side * fLen, rootY + fLift, rootZ + sweepZ];

        pushTri(rA, mA, mB, 1.0, 1.0, 0.92, 0.98, 0.98, side, [0.92, 0.85], [0.98, 0.92], [0.98, 1.0]);
        pushTri(rA, mB, rB, 1.0, 1.0, 0.92, 0.98, 0.92, side, [0.92, 0.85], [0.98, 1.0],  [0.92, 1.0]);
        pushTri(mA, tip, mB, 1.0, 1.0, 0.98, 1.05, 0.98, side, [0.98, 0.92], [1.0, 0.96], [0.98, 1.0]);
      }
    });

    return { verts: new Float32Array(verts), indices: new Uint32Array(indices) };
  }

  // E. Radial Wave-Displaced 3D Ocean Mesh
  function buildOceanMesh() {
    const rings = 48, segs = 72;
    const verts = [], indices = [];
    for (let r = 0; r <= rings; r++) {
      const rf = r / rings;
      const rad = 0.8 + Math.pow(rf, 2.25) * 165.0;
      for (let s = 0; s <= segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        verts.push(Math.cos(a) * rad, 0.0, Math.sin(a) * rad + 2.0, rf);
      }
    }
    const st = segs + 1;
    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segs; s++) {
        const i0 = r * st + s, i1 = i0 + 1, i2 = i0 + st, i3 = i2 + 1;
        indices.push(i0, i2, i1, i1, i2, i3);
      }
    }
    return { verts: new Float32Array(verts), indices: new Uint32Array(indices) };
  }

  // ==========================================================================
  // 3. STRICT SPEC-COMPLIANT WGSL SHADERS (PURE WEBGPU)
  // ==========================================================================
  const WGSL_COMMON = /* wgsl */`
    struct Uniforms {
      viewProj: mat4x4<f32>,
      camPos_time: vec4<f32>,
      camRight_aspect: vec4<f32>,
      camUp_tanFov: vec4<f32>,
      camFwd_resH: vec4<f32>,
      moonDir_flash: vec4<f32>,
      fx_ctrl: vec4<f32>,
    };
    @group(0) @binding(0) var<uniform> u: Uniforms;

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
      return mix(
        mix(hash21(i), hash21(i + vec2<f32>(1.0, 0.0)), s.x),
        mix(hash21(i + vec2<f32>(0.0, 1.0)), hash21(i + vec2<f32>(1.0, 1.0)), s.x),
        s.y
      );
    }
    fn fbm4(p_in: vec2<f32>) -> f32 {
      var p = p_in;
      var v: f32 = 0.0;
      var a: f32 = 0.5;
      let rot = mat2x2<f32>(0.8, 0.6, -0.6, 0.8);
      for (var i: i32 = 0; i < 4; i = i + 1) {
        v = v + a * noise2(p);
        p = rot * p * 2.04 + vec2<f32>(11.3, 7.9);
        a = a * 0.5;
      }
      return v;
    }
    fn aces(x: vec3<f32>) -> vec3<f32> {
      return clamp((x * (x * 2.51 + vec3<f32>(0.03))) / (x * (x * 2.43 + vec3<f32>(0.59)) + vec3<f32>(0.14)), vec3<f32>(0.0), vec3<f32>(1.0));
    }
  `;

  // 3.1 Stormy Rose-Lit Sky Dome (Left Crescent Moon + Storm Clouds + Lightning + Shooting Stars)
  const WGSL_SKY = WGSL_COMMON + /* wgsl */`
    struct SkyOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) ndc: vec2<f32>,
    };
    @vertex
    fn vs_sky(@builtin(vertex_index) vid: u32) -> SkyOut {
      var p = vec2<f32>(-1.0, -1.0);
      if (vid == 1u) { p = vec2<f32>(3.0, -1.0); }
      else if (vid == 2u) { p = vec2<f32>(-1.0, 3.0); }
      var out: SkyOut;
      out.pos = vec4<f32>(p, 0.9999, 1.0);
      out.ndc = p;
      return out;
    }
    fn sdSeg2(p: vec2<f32>, a: vec2<f32>, b: vec2<f32>) -> f32 {
      let pa = p - a;
      let ba = b - a;
      let h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h);
    }

    @fragment
    fn fs_sky(in: SkyOut) -> @location(0) vec4<f32> {
      let t = u.camPos_time.w;
      let aspect = u.camRight_aspect.w;
      let tanF = u.camUp_tanFov.w;
      let dir = normalize(
        u.camFwd_resH.xyz +
        u.camRight_aspect.xyz * (in.ndc.x * aspect * tanF) +
        u.camUp_tanFov.xyz * (in.ndc.y * tanF)
      );
      let moonDir = normalize(u.moonDir_flash.xyz);
      let flashAmt = u.moonDir_flash.w;
      let stormOn = u.fx_ctrl.z;
      let flashYaw = u.fx_ctrl.w;

      let elev = clamp(dir.y, 0.0, 1.0);
      var col = mix(vec3<f32>(0.115, 0.082, 0.118), vec3<f32>(0.010, 0.016, 0.044), pow(max(elev, 0.0001), 0.52));
      let horizonRose = exp(-abs(dir.y - 0.02) * 8.5) * (0.55 + 0.45 * clamp(-dir.z, 0.0, 1.0));
      col = col + vec3<f32>(0.24, 0.14, 0.18) * horizonRose * 0.72;

      let az = atan2(dir.x, dir.z);

      // Starfield & 2 Staggered Shooting Stars
      if (dir.y > 0.04) {
        let sGrid = vec2<f32>(az * 46.0, asin(clamp(dir.y, -1.0, 1.0)) * 46.0);
        let sId = floor(sGrid);
        let sF = fract(sGrid) - vec2<f32>(0.5);
        let rnd = hash21(sId);
        if (rnd > 0.948) {
          let tw = 0.45 + 0.55 * sin(t * (1.8 + rnd * 3.5) + rnd * 50.0);
          let st = sstep(0.22, 0.02, length(sF)) * tw * sstep(0.05, 0.24, dir.y);
          col = col + mix(vec3<f32>(0.78, 0.90, 1.0), vec3<f32>(1.0, 0.92, 0.86), fract(rnd * 29.0)) * st * 1.45;
        }
        let skyP = vec2<f32>(in.ndc.x * aspect, in.ndc.y);
        let cyc1 = fract(t * 0.14);
        if (cyc1 < 0.20) {
          let us = cyc1 / 0.20;
          let head = vec2<f32>(0.68, 0.76) + vec2<f32>(-0.62, -0.34) * us;
          let tail = vec2<f32>(0.68, 0.76) + vec2<f32>(-0.62, -0.34) * max(0.0, us - 0.18);
          col = col + vec3<f32>(1.0, 0.95, 0.88) * exp(-sdSeg2(skyP, head, tail) * 230.0) * sin(us * 3.14159) * 1.35;
        }
        let cyc2 = fract(t * 0.11 + 0.52);
        if (cyc2 < 0.18) {
          let us = cyc2 / 0.18;
          let head = vec2<f32>(0.18, 0.88) + vec2<f32>(-0.52, -0.28) * us;
          let tail = vec2<f32>(0.18, 0.88) + vec2<f32>(-0.52, -0.28) * max(0.0, us - 0.16);
          col = col + vec3<f32>(0.84, 0.94, 1.0) * exp(-sdSeg2(skyP, head, tail) * 240.0) * sin(us * 3.14159) * 1.15;
        }
      }

      // 3D Crescent Moon on Left Sky with Lunar Maria & 22° Halo
      let mDot = dot(dir, moonDir);
      let mAng = acos(clamp(mDot, -1.0, 1.0));
      let moonRad: f32 = 0.068;
      let halo = exp(-sq((mAng - moonRad * 2.65) / (moonRad * 0.44))) * 0.10;
      col = col + vec3<f32>(0.72, 0.86, 1.0) * (exp(-mAng * 4.8) * 0.48 + exp(-mAng * 14.0) * 0.56 + halo);

      if (mAng < moonRad) {
        let mRight = normalize(cross(vec3<f32>(0.0, 1.0, 0.0), moonDir));
        let mUp = cross(moonDir, mRight);
        let localM = vec2<f32>(dot(dir - moonDir * mDot, mRight), dot(dir - moonDir * mDot, mUp)) * (1.0 / moonRad);
        let mz = sqrt(max(0.0, 1.0 - dot(localM, localM)));
        let nM = normalize(vec3<f32>(localM.x, localM.y, mz));
        let ndl = dot(nM, normalize(vec3<f32>(0.76, 0.30, -0.56)));
        let maria = fbm4(localM * 3.6 + vec2<f32>(1.6, 0.9));
        let alb = mix(vec3<f32>(0.64, 0.70, 0.80), vec3<f32>(1.0, 0.99, 0.97), sstep(0.28, 0.72, maria));
        let lit = 0.09 + sstep(-0.04, 0.14, ndl) * 1.42;
        col = mix(col, alb * lit, sstep(moonRad, moonRad * 0.94, mAng));
      }

      // Perspective Volumetric Storm Clouds with Dusty-Rose Rifts + Forked Lightning
      if (dir.y > 0.005 && stormOn > 0.5) {
        let cloudPlane = dir.xz / max(dir.y + 0.11, 0.11);
        let cBase = fbm4(cloudPlane * 0.78 + vec2<f32>(-t * 0.022, t * 0.015));
        let cDetail = fbm4(cloudPlane * 1.85 + vec2<f32>(-t * 0.036, t * 0.024));
        let cloudDensity = cBase * 0.68 + cDetail * 0.32;

        let moonClear = sstep(0.11, 0.34, mAng);
        let horizonFade = sstep(0.005, 0.085, dir.y);
        let riftGlow = sstep(0.32, 0.56, 1.0 - cloudDensity) * sstep(0.75, 0.08, dir.y);
        let riftCenter = exp(-sq((dir.x + 0.05) * 1.35)) * 0.85 + 0.25;
        col = col + vec3<f32>(0.64, 0.38, 0.44) * riftGlow * riftCenter * horizonFade * 0.82;

        let cMask = sstep(0.40, 0.74, cloudDensity) * horizonFade * mix(0.28, 1.0, moonClear);
        let moonRim = exp(-mAng * 2.5) * 0.55;
        let roseRim = sstep(0.62, 0.38, cloudDensity) * riftCenter * 0.55;
        var cloudCol = mix(vec3<f32>(0.026, 0.022, 0.038), vec3<f32>(0.15, 0.11, 0.14), cDetail);
        cloudCol = cloudCol + vec3<f32>(0.54, 0.32, 0.38) * roseRim * 0.65;
        cloudCol = cloudCol + vec3<f32>(0.36, 0.54, 0.76) * moonRim * 0.55;

        let dAz = abs(atan2(sin(az - flashYaw), cos(az - flashYaw)));
        let cloudFlash = flashAmt * exp(-dAz * 3.0) * (0.45 + 0.95 * cDetail);
        cloudCol = cloudCol + vec3<f32>(0.82, 0.91, 1.0) * cloudFlash * 1.65;
        col = mix(col, cloudCol, cMask * 0.88);

        if (flashAmt > 0.05 && dir.y > 0.008 && dir.y < 0.36 && dAz < 0.28) {
          let jag = (fbm4(vec2<f32>(dir.y * 28.0, flashYaw * 10.0)) - 0.5) * 0.095;
          let bDist = abs(atan2(sin(az - (flashYaw + jag)), cos(az - (flashYaw + jag))));
          let bolt = (exp(-bDist * 400.0) * 1.9 + exp(-bDist * 48.0) * 0.48) * flashAmt;
          col = col + vec3<f32>(0.84, 0.93, 1.0) * bolt;
        }
      }

      return vec4<f32>(aces(col), 1.0);
    }
  `;

  // 3.2 True 3D Basalt Cliff Promontory & Ancient Peach Tree Wood
  const WGSL_SOLID = WGSL_COMMON + /* wgsl */`
    struct VSIn {
      @location(0) pos_prog: vec4<f32>,
      @location(1) norm_pad: vec4<f32>,
      @location(2) uv_kind_h: vec4<f32>,
    };
    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) wPos: vec3<f32>,
      @location(1) wNorm: vec3<f32>,
      @location(2) uv_kind_h: vec4<f32>,
    };

    @vertex
    fn vs_solid(in: VSIn) -> VSOut {
      let t = u.camPos_time.w;
      let kind = in.uv_kind_h.z;
      let bProg = in.pos_prog.w;
      var p = in.pos_prog.xyz;
      if (kind > 0.5) {
        let sway = pow(max(bProg, 0.0001), 1.65) * 0.14;
        p.x = p.x + sin(t * 1.35 + p.y * 0.55 + p.z * 0.4) * sway;
        p.z = p.z + cos(t * 1.05 + p.x * 0.55) * sway * 0.65;
      }
      var out: VSOut;
      out.pos = u.viewProj * vec4<f32>(p, 1.0);
      out.wPos = p;
      out.wNorm = normalize(in.norm_pad.xyz);
      out.uv_kind_h = in.uv_kind_h;
      return out;
    }

    @fragment
    fn fs_solid(in: VSOut) -> @location(0) vec4<f32> {
      let t = u.camPos_time.w;
      let N = normalize(in.wNorm);
      let V = normalize(u.camPos_time.xyz - in.wPos);
      let L = normalize(u.moonDir_flash.xyz);
      let flashAmt = u.moonDir_flash.w;
      let qiSurge = u.fx_ctrl.x;
      let kind = in.uv_kind_h.z;
      let bProg = in.uv_kind_h.w;

      let ndl = max(dot(N, L), 0.0);
      let rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.2);
      var col = vec3<f32>(0.0);

      if (kind < 0.5) {
        let strata = fbm4(vec2<f32>(in.wPos.x * 1.15 + in.wPos.y * 1.6, in.wPos.z * 1.05 - in.wPos.y * 1.2));
        let cracks = sstep(0.22, 0.62, strata);
        let rockBase = mix(vec3<f32>(0.028, 0.024, 0.036), vec3<f32>(0.105, 0.088, 0.108), cracks);
        let wet = sstep(1.35, 0.08, in.wPos.y);
        let albedo = mix(rockBase, rockBase * 0.48, wet);

        let topSheen = pow(max(N.y, 0.0), 2.4);
        let Hsky = normalize(normalize(vec3<f32>(0.0, 0.62, -0.78)) + V);
        let roseSpec = pow(max(dot(N, Hsky), 0.0), mix(16.0, 42.0, wet)) * (0.28 + wet * 0.45);
        let moonSpec = pow(max(dot(reflect(-L, N), V), 0.0), 28.0) * (0.18 + wet * 0.45);

        let dTree = length(in.wPos - vec3<f32>(0.0, 4.4, -2.0));
        let peachBounce = vec3<f32>(0.98, 0.52, 0.74) * exp(-dTree * 0.25) * (0.34 + qiSurge * 0.28);
        let aoRoot = 1.0 - exp(-length(in.wPos.xz - vec2<f32>(0.0, -2.0)) * 1.35) * 0.52;

        col = albedo * (vec3<f32>(0.62, 0.76, 0.96) * (ndl * 0.78 + 0.12) + vec3<f32>(0.38, 0.24, 0.28) * topSheen) * aoRoot
            + peachBounce * (0.35 + 0.65 * max(N.y, 0.0))
            + vec3<f32>(0.88, 0.62, 0.68) * roseSpec
            + vec3<f32>(0.76, 0.88, 1.0) * (moonSpec + rim * (0.24 + flashAmt * 0.68));
      } else {
        let barkNoise = fbm4(vec2<f32>(in.uv_kind_h.x * 4.5, in.uv_kind_h.y * 2.2));
        let barkBase = mix(vec3<f32>(0.085, 0.048, 0.092), vec3<f32>(0.24, 0.15, 0.21), barkNoise);
        let keyLight = vec3<f32>(0.72, 0.86, 1.0) * (ndl * 0.92 + 0.18);
        let canopyBounce = vec3<f32>(0.96, 0.54, 0.74) * (0.16 + 0.24 * bProg);
        col = barkBase * keyLight + barkBase * canopyBounce + vec3<f32>(0.78, 0.90, 1.0) * rim * (0.32 + flashAmt * 0.78);

        let qWave = fract(t * 0.24);
        let qBand = exp(-sq((bProg - qWave) / 0.10)) * sin(qWave * 3.14159);
        let veinMask = sstep(0.45, 0.76, barkNoise);
        col = col + vec3<f32>(1.0, 0.82, 0.52) * qBand * veinMask * (0.58 + qiSurge * 1.38);
      }

      let distCam = length(u.camPos_time.xyz - in.wPos);
      let fog = 1.0 - exp(-distCam * 0.012);
      col = mix(col, vec3<f32>(0.095, 0.072, 0.105), clamp(fog, 0.0, 0.55));
      return vec4<f32>(aces(col), 1.0);
    }
  `;

  // 3.3 True 3D Instanced 5-Petal Blossoms & Leaves (with Progressive Bloom Support)
  const WGSL_BLOSSOMS = WGSL_COMMON + /* wgsl */`
    struct VSIn {
      @location(0) local_rad: vec4<f32>,
      @location(1) local_norm_part: vec4<f32>,
      @location(2) inst_pos_sc: vec4<f32>,
      @location(3) inst_norm_rot: vec4<f32>,
      @location(4) inst_meta: vec4<f32>,
    };
    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) wPos: vec3<f32>,
      @location(1) wNorm: vec3<f32>,
      @location(2) petal_part_leaf_seed: vec4<f32>,
      @location(3) bloomVis: f32,
    };

    @vertex
    fn vs_blossom(in: VSIn) -> VSOut {
      let t = u.camPos_time.w;
      let bloomOrder = in.inst_meta.x;
      let seed = in.inst_meta.y;
      let isLeaf = in.inst_meta.z;
      let windW = in.inst_meta.w;
      let bloomProg = u.fx_ctrl.y;

      // Smooth per-blossom progressive opening (0.06 -> 1.0 for AI Skill Lab, 1.0 on Landing)
      let vis = sstep(bloomOrder * 0.84, bloomOrder * 0.84 + 0.16, bloomProg);
      let sc = in.inst_pos_sc.w * vis;

      let up = normalize(in.inst_norm_rot.xyz);
      let refV = select(vec3<f32>(0.0, 1.0, 0.0), vec3<f32>(1.0, 0.0, 0.0), abs(up.y) > 0.92);
      let right0 = normalize(cross(refV, up));
      let fwd0 = cross(up, right0);

      let spin = in.inst_norm_rot.w + sin(t * 1.6 + seed * 18.0) * 0.16 * windW;
      let cs = cos(spin);
      let sn = sin(spin);
      let right = right0 * cs + fwd0 * sn;
      let fwd = fwd0 * cs - right0 * sn;

      var lp = in.local_rad.xyz * sc;
      if (isLeaf > 0.5) {
        lp = vec3<f32>(lp.x * 1.55, lp.y * 0.35, lp.z * 0.42);
      }

      var center = in.inst_pos_sc.xyz;
      let sway = pow(max(windW, 0.0001), 1.45) * 0.18;
      center.x = center.x + sin(t * 1.35 + center.y * 0.55 + center.z * 0.4) * sway;
      center.z = center.z + cos(t * 1.05 + center.x * 0.55) * sway * 0.65;

      let wPos = center + right * lp.x + up * lp.y + fwd * lp.z;
      let ln = in.local_norm_part.xyz;
      let wNorm = normalize(right * ln.x + up * ln.y + fwd * ln.z);

      var out: VSOut;
      out.pos = u.viewProj * vec4<f32>(wPos, 1.0);
      out.wPos = wPos;
      out.wNorm = wNorm;
      out.petal_part_leaf_seed = vec4<f32>(in.local_rad.w, in.local_norm_part.w, isLeaf, seed);
      out.bloomVis = vis;
      return out;
    }

    @fragment
    fn fs_blossom(in: VSOut) -> @location(0) vec4<f32> {
      if (in.bloomVis < 0.02) { discard; }
      let t = u.camPos_time.w;
      let N = normalize(in.wNorm);
      let V = normalize(u.camPos_time.xyz - in.wPos);
      let L = normalize(u.moonDir_flash.xyz);
      let flashAmt = u.moonDir_flash.w;
      let qiSurge = u.fx_ctrl.x;

      let rad = in.petal_part_leaf_seed.x;
      let part = in.petal_part_leaf_seed.y;
      let isLeaf = in.petal_part_leaf_seed.z;
      let seed = in.petal_part_leaf_seed.w;

      let ndl = max(dot(N, L), 0.0);
      let backLit = pow(max(dot(-L, V), 0.0), 2.5) * 0.55 + max(dot(-N, L), 0.0) * 0.45;
      let rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 2.6);

      var col = vec3<f32>(0.0);
      if (isLeaf > 0.5) {
        let leafAlb = mix(vec3<f32>(0.06, 0.24, 0.20), vec3<f32>(0.24, 0.56, 0.44), rad);
        col = leafAlb * (0.45 + ndl * 0.95) + vec3<f32>(0.28, 0.68, 0.52) * backLit * 0.35;
      } else if (part > 0.5) {
        col = vec3<f32>(1.0, 0.92, 0.52) * (1.05 + qiSurge * 0.65);
      } else {
        let deepRose = vec3<f32>(0.76, 0.16, 0.42);
        let softPink = mix(vec3<f32>(0.98, 0.62, 0.78), vec3<f32>(1.0, 0.76, 0.86), seed);
        let pearlTip = vec3<f32>(1.0, 0.96, 0.98);
        let petalAlb = mix(mix(deepRose, softPink, sstep(0.06, 0.52, rad)), pearlTip, sstep(0.54, 0.98, rad));

        let keyL = vec3<f32>(0.92, 0.95, 1.0) * (0.48 + ndl * 0.95);
        let sssGlow = vec3<f32>(1.0, 0.62, 0.80) * backLit * (0.58 + qiSurge * 0.48);
        let moonRim = vec3<f32>(0.84, 0.93, 1.0) * rim * (0.28 + flashAmt * 0.85);
        let qiWave = 0.5 + 0.5 * sin(t * 1.4 - in.wPos.y * 0.8 + seed * 6.0);
        let qiGlow = vec3<f32>(1.0, 0.84, 0.66) * qiSurge * 0.24 * qiWave;

        col = petalAlb * keyL + sssGlow + moonRim + qiGlow;
      }
      return vec4<f32>(aces(col), 1.0);
    }
  `;

  // 3.4 Articulated 3D Red-Crowned Cranes (Flap & Glide + Dual-Joint Wing Camber)
  const WGSL_CRANES = WGSL_COMMON + /* wgsl */`
    struct VSIn {
      @location(0) pos_span: vec4<f32>,
      @location(1) norm_side: vec4<f32>,
      @location(2) wing_part_uv: vec4<f32>,
      @location(3) c_pos_sc: vec4<f32>,
      @location(4) c_fwd_flap: vec4<f32>,
      @location(5) c_right_bank: vec4<f32>,
    };
    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) wPos: vec3<f32>,
      @location(1) wNorm: vec3<f32>,
      @location(2) part_span_uv: vec4<f32>,
    };

    @vertex
    fn vs_crane(in: VSIn) -> VSOut {
      var lp = in.pos_span.xyz;
      var ln = in.norm_side.xyz;
      let span = in.pos_span.w;
      let side = in.norm_side.w;
      let wingFlag = in.wing_part_uv.x;
      let flapPhase = in.c_fwd_flap.w;

      if (wingFlag > 0.5) {
        // Realistic graceful Flap-and-Glide cycle
        let glideEnv = mix(0.28, 1.0, sstep(-0.35, 0.45, sin(flapPhase * 0.24)));
        let innerA = sin(flapPhase) * 0.40 * glideEnv;
        let outerA = sin(flapPhase - 0.85) * 0.48 * glideEnv;
        let innerSpan = min(span, 0.48);
        let outerSpan = max(0.0, span - 0.48);
        let liftY = sin(innerA) * innerSpan * 0.88 + sin(innerA + outerA) * outerSpan * 1.10;
        let tuckX = -side * (1.0 - cos(innerA)) * innerSpan * 0.30;
        let flexZ = cos(flapPhase - 0.5) * outerSpan * 0.14 * glideEnv;
        lp = vec3<f32>(lp.x + tuckX, lp.y + liftY, lp.z + flexZ);
        let slopeAng = (innerA + outerA * sstep(0.35, 0.9, span)) * side;
        let csN = cos(slopeAng);
        let snN = sin(slopeAng);
        ln = normalize(vec3<f32>(ln.x * csN - ln.y * snN, ln.x * snN + ln.y * csN, ln.z));
      } else {
        lp.y = lp.y - sin(flapPhase) * 0.032;
      }

      let fwd = normalize(in.c_fwd_flap.xyz);
      let right0 = normalize(in.c_right_bank.xyz);
      let up0 = cross(fwd, right0);
      let bank = in.c_right_bank.w;
      let cb = cos(bank);
      let sb = sin(bank);
      let right = right0 * cb + up0 * sb;
      let up = up0 * cb - right0 * sb;

      let sc = in.c_pos_sc.w;
      let wPos = in.c_pos_sc.xyz + (right * lp.x + up * lp.y + fwd * lp.z) * sc;
      let wNorm = normalize(right * ln.x + up * ln.y + fwd * ln.z);

      var out: VSOut;
      out.pos = u.viewProj * vec4<f32>(wPos, 1.0);
      out.wPos = wPos;
      out.wNorm = wNorm;
      out.part_span_uv = vec4<f32>(in.wing_part_uv.y, span, in.wing_part_uv.z, in.wing_part_uv.w);
      return out;
    }

    @fragment
    fn fs_crane(in: VSOut) -> @location(0) vec4<f32> {
      let N = normalize(in.wNorm);
      let V = normalize(u.camPos_time.xyz - in.wPos);
      let L = normalize(u.moonDir_flash.xyz);
      let flashAmt = u.moonDir_flash.w;
      let part = in.part_span_uv.x;
      let span = in.part_span_uv.y;
      let uv = in.part_span_uv.zw;

      let ndl = max(dot(N, L), 0.0);
      let rim = pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 2.5);
      let featherLines = 0.90 + 0.10 * sin(uv.x * 54.0 + uv.y * 8.0);

      var col = vec3<f32>(0.0);
      if (part < 0.5) {
        let whiteAlb = vec3<f32>(0.97, 0.98, 1.0) * featherLines;
        col = whiteAlb * (0.58 + ndl * 0.92) + vec3<f32>(0.84, 0.93, 1.0) * rim * (0.55 + flashAmt * 0.72);
      } else if (part < 1.5) {
        let darkAlb = vec3<f32>(0.06, 0.08, 0.12) * featherLines;
        col = darkAlb * (0.50 + ndl * 0.90) + vec3<f32>(0.55, 0.70, 0.88) * rim * (0.38 + span * 0.25);
      } else if (part < 2.5) {
        col = vec3<f32>(0.92, 0.16, 0.22) * (0.70 + ndl * 0.80) + vec3<f32>(1.0, 0.55, 0.55) * rim * 0.35;
      } else if (part < 3.5) {
        col = vec3<f32>(0.88, 0.74, 0.44) * (0.62 + ndl * 0.80);
      } else if (part < 4.5) {
        col = vec3<f32>(0.05, 0.06, 0.09) * (0.45 + ndl * 0.75) + vec3<f32>(0.45, 0.62, 0.82) * rim * 0.28;
      } else {
        col = vec3<f32>(0.02, 0.02, 0.03) + vec3<f32>(1.0) * pow(max(dot(reflect(-L, N), V), 0.0), 32.0);
      }
      return vec4<f32>(aces(col), 1.0);
    }
  `;

  // 3.5 True 3D Wave-Displaced Stormy Ocean + Crashing White Surf Along Both Flanks
  const WGSL_OCEAN = WGSL_COMMON + /* wgsl */`
    struct VSIn { @location(0) pos_r: vec4<f32>, };
    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) wPos: vec3<f32>,
      @location(1) radialT: f32,
    };

    @vertex
    fn vs_ocean(in: VSIn) -> VSOut {
      let t = u.camPos_time.w;
      var p = in.pos_r.xyz;
      let damp = 1.0 - sstep(0.65, 1.0, in.pos_r.w);
      p.y = (sin(p.x * 0.42 + t * 1.25) * 0.15 + cos(p.z * 0.46 - t * 1.45) * 0.13 + sin((p.x + p.z) * 0.65 - t * 1.8) * 0.08) * damp;
      var out: VSOut;
      out.pos = u.viewProj * vec4<f32>(p, 1.0);
      out.wPos = p;
      out.radialT = in.pos_r.w;
      return out;
    }

    @fragment
    fn fs_ocean(in: VSOut) -> @location(0) vec4<f32> {
      let t = u.camPos_time.w;
      let V = normalize(u.camPos_time.xyz - in.wPos);
      let L = normalize(u.moonDir_flash.xyz);
      let flashAmt = u.moonDir_flash.w;
      let qiSurge = u.fx_ctrl.x;

      let w1 = fbm4(in.wPos.xz * 0.30 + vec2<f32>(t * 0.24, -t * 0.36));
      let w2 = fbm4(in.wPos.xz * 0.78 + vec2<f32>(-t * 0.40, t * 0.30));
      let N = normalize(vec3<f32>((w1 - 0.5) * 0.36 + (w2 - 0.5) * 0.24, 1.0, (w2 - 0.5) * 0.36 - (w1 - 0.5) * 0.18));

      let fresnel = 0.07 + 0.93 * pow(max(1.0 - max(dot(N, V), 0.0), 0.0001), 3.8);
      let deepWater = vec3<f32>(0.018, 0.022, 0.044);
      let skyRefl = mix(vec3<f32>(0.085, 0.072, 0.112), vec3<f32>(0.24, 0.16, 0.20), fresnel * 0.75);
      var col = mix(deepWater, skyRefl, fresnel * 0.86);

      // Center-horizon rose storm-cloud sheen
      let Hcenter = normalize(normalize(vec3<f32>(0.0, 0.22, -0.97)) + V);
      col = col + vec3<f32>(0.76, 0.48, 0.56) * pow(max(dot(N, Hcenter), 0.0), 22.0) * 0.65;

      // Left Crescent Moon silver glitter path
      let Hmoon = normalize(L + V);
      let specBroad = pow(max(dot(N, Hmoon), 0.0), 36.0) * 0.68;
      let specSharp = pow(max(dot(N, Hmoon), 0.0), 210.0) * 2.35;
      col = col + vec3<f32>(0.84, 0.93, 1.0) * (specBroad + specSharp + flashAmt * 0.38 * fresnel);

      // Soft peach-blossom reflection on water around the cliff tip
      let dTreeTip = length(in.wPos.xz - vec2<f32>(0.0, -2.0));
      col = col + vec3<f32>(0.96, 0.54, 0.76) * exp(-dTreeTip * 0.14) * (0.16 + qiSurge * 0.18) * (0.4 + 0.6 * w2);

      // Crashing white lacy surf wrapping along both flanks & tip of the basalt promontory
      let tZ = clamp((in.wPos.z + 3.4) / 16.4, 0.0, 1.0);
      let hw = 1.65 + pow(max(tZ, 0.0001), 1.35) * 4.25;
      let shoreDist = max(abs(in.wPos.x) - hw, -3.35 - in.wPos.z);
      let foamNoise = fbm4(in.wPos.xz * 1.15 + vec2<f32>(t * 0.35, -t * 0.55));
      let surfWave = 0.5 + 0.5 * sin(t * 2.4 - shoreDist * 2.6 + foamNoise * 5.2);
      let foamBand = exp(-sq(max(shoreDist - 0.15, 0.0) / 1.45)) * sstep(-0.85, 0.10, shoreDist) * sstep(14.0, -4.5, in.wPos.z + 1.0);
      let lacyFoam = foamBand * sstep(0.32, 0.76, foamNoise * 0.65 + surfWave * 0.55);
      col = mix(col, vec3<f32>(0.90, 0.84, 0.88), clamp(lacyFoam * 0.82, 0.0, 0.85));

      col = mix(col, vec3<f32>(0.115, 0.082, 0.115), sstep(0.60, 0.98, in.radialT));
      return vec4<f32>(aces(col), 1.0);
    }
  `;

  // 3.6 3D Tumbling Petals + Golden Qi Fireflies + Crane Silver Stardust Trails
  const WGSL_PARTICLES = WGSL_COMMON + /* wgsl */`
    struct VSIn {
      @builtin(vertex_index) vid: u32,
      @location(0) p_pos_sz: vec4<f32>,
      @location(1) p_meta: vec4<f32>,
    };
    struct VSOut {
      @builtin(position) pos: vec4<f32>,
      @location(0) localUv: vec2<f32>,
      @location(1) meta: vec4<f32>,
    };

    @vertex
    fn vs_part(in: VSIn) -> VSOut {
      var c = vec2<f32>(-1.0, -1.0);
      if (in.vid == 1u || in.vid == 4u) { c = vec2<f32>(1.0, -1.0); }
      else if (in.vid == 2u || in.vid == 3u) { c = vec2<f32>(-1.0, 1.0); }
      else if (in.vid == 5u) { c = vec2<f32>(1.0, 1.0); }

      let kind = in.p_meta.x;
      let rot = in.p_meta.z;
      let flip = 0.28 + 0.72 * abs(cos(in.p_meta.w));
      let cs = cos(rot);
      let sn = sin(rot);
      let sz = in.p_pos_sz.w;
      let sc = vec2<f32>(c.x * sz, c.y * sz * select(1.0, flip * 0.58, kind < 0.5));
      let rC = vec2<f32>(sc.x * cs - sc.y * sn, sc.x * sn + sc.y * cs);
      let wPos = in.p_pos_sz.xyz + u.camRight_aspect.xyz * rC.x + u.camUp_tanFov.xyz * rC.y;

      var out: VSOut;
      out.pos = u.viewProj * vec4<f32>(wPos, 1.0);
      out.localUv = c;
      out.meta = in.p_meta;
      return out;
    }

    @fragment
    fn fs_part(in: VSOut) -> @location(0) vec4<f32> {
      let d = length(in.localUv);
      if (d > 1.0) { discard; }
      let kind = in.meta.x;
      let alpha = in.meta.y;
      if (kind < 0.5) {
        let pCol = mix(vec3<f32>(1.0, 0.96, 0.98), vec3<f32>(0.96, 0.52, 0.74), in.localUv.x * 0.5 + 0.5);
        return vec4<f32>(pCol, sstep(1.0, 0.35, d) * alpha);
      } else if (kind < 1.5) {
        let g = exp(-d * d * 4.5);
        return vec4<f32>(mix(vec3<f32>(1.0, 0.76, 0.88), vec3<f32>(1.0, 0.96, 0.70), g) * 1.4, g * alpha);
      } else {
        let g = exp(-d * d * 4.2);
        return vec4<f32>(vec3<f32>(0.84, 0.94, 1.0) * 1.35, g * alpha);
      }
    }
  `;

  // ==========================================================================
  // 4. MOUNT PURE WEBGPU ENGINE (ZERO FALLBACK, STRICT VALIDATION)
  // ==========================================================================
  function mount(refs) {
    const cfg = refs || {};
    const stage = cfg.stage || document.body;
    const canvas = cfg.canvas || cfg.bgCanvas;
    if (!canvas) return null;

    let destroyed = false;
    let rafId = null;
    let resizeObs = null;

    // Runtime Interactive State (Exposed via Controller API)
    const fx = {
      qiSurge: 0.28,
      targetBloom: typeof cfg.initialBloom === 'number' ? Math.max(0.05, Math.min(1, cfg.initialBloom)) : 1.0,
      curBloom: typeof cfg.initialBloom === 'number' ? Math.max(0.05, Math.min(1, cfg.initialBloom)) : 1.0,
      stormEnabled: cfg.stormEnabled !== false,
      lightningAge: -1,
      lightningDur: 0.62,
      nextStrikeAt: 2.2,
      flashYaw: 2.80,
      ptrX: 0,
      ptrY: 0,
      ptrTargetX: 0,
      ptrTargetY: 0
    };

    function triggerLightning() {
      if (!fx.stormEnabled) return;
      fx.lightningAge = 0;
      fx.lightningDur = 0.56 + Math.random() * 0.24;
      fx.flashYaw = Math.random() < 0.65
        ? (2.55 + Math.random() * 0.42)
        : (-2.55 - Math.random() * 0.42);
    }

    function evalFlash() {
      if (fx.lightningAge < 0 || !fx.stormEnabled) return 0.0;
      const u = Math.min(1, fx.lightningAge / Math.max(0.05, fx.lightningDur));
      const p1 = Math.exp(-Math.pow((u - 0.08) / 0.06, 2));
      const p2 = 0.84 * Math.exp(-Math.pow((u - 0.34) / 0.08, 2));
      return Math.min(1, p1 + p2 + Math.max(0, 1 - u) * 0.22 * Math.exp(-u * 2.6));
    }

    // Gentle Pointer & Touch Depth Parallax (Never spins!)
    const onPointerMove = function (e) {
      const w = global.innerWidth || 1280, h = global.innerHeight || 720;
      fx.ptrTargetX = (e.clientX / w - 0.5) * 2.0;
      fx.ptrTargetY = (e.clientY / h - 0.5) * 2.0;
    };
    const onTouchMove = function (e) {
      if (!e.touches || !e.touches[0]) return;
      const w = global.innerWidth || 1280, h = global.innerHeight || 720;
      fx.ptrTargetX = (e.touches[0].clientX / w - 0.5) * 2.0;
      fx.ptrTargetY = (e.touches[0].clientY / h - 0.5) * 2.0;
    };
    const onPointerLeave = function () { fx.ptrTargetX = 0; fx.ptrTargetY = 0; };

    global.addEventListener('pointermove', onPointerMove, { passive: true });
    global.addEventListener('touchmove', onTouchMove, { passive: true });
    global.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Crane & 3D Particle Simulation State
    const craneConfigs = [
      { cx:  0.8, cz: -14.5, radX: 11.5, radZ: 6.2, yBase: 9.2,  yAmp: 0.85, speed: 0.16, phase: 0.35, scale: 0.86, wingSpd: 4.1 },
      { cx: -1.4, cz: -17.0, radX: 13.0, radZ: 7.0, yBase: 10.6, yAmp: 0.90, speed: 0.14, phase: 1.05, scale: 0.78, wingSpd: 4.4 },
      { cx:  1.8, cz: -11.5, radX: 8.6,  radZ: 5.2, yBase: 7.9,  yAmp: 0.68, speed: 0.18, phase: 2.55, scale: 0.74, wingSpd: 4.6 },
      { cx: -2.2, cz: -21.0, radX: 15.5, radZ: 7.5, yBase: 11.8, yAmp: 1.05, speed: 0.12, phase: 3.95, scale: 0.82, wingSpd: 3.9 },
      { cx:  0.4, cz: -13.0, radX: 9.8,  radZ: 5.8, yBase: 8.6,  yAmp: 0.72, speed: 0.17, phase: 5.15, scale: 0.70, wingSpd: 4.7 }
    ];
    const craneInstData = new Float32Array(CRANE_COUNT * 12);
    const cranePos = Array.from({ length: CRANE_COUNT }, function () { return [0, 9, -14]; });

    function updateCranes(t) {
      for (let i = 0; i < CRANE_COUNT; i++) {
        const c = craneConfigs[i];
        const a = t * c.speed + c.phase;
        const evalP = function (ang) {
          return [c.cx + Math.cos(ang) * c.radX, c.yBase + Math.sin(ang * 2.0 + i) * c.yAmp, c.cz + Math.sin(ang) * c.radZ];
        };
        const p = evalP(a), pN = evalP(a + 0.04), pP = evalP(a - 0.04);
        const fwd = vec3Norm(vec3Sub(pN, p));
        const prevFwd = vec3Norm(vec3Sub(p, pP));
        const right = vec3Norm(vec3Cross([0, 1, 0], fwd));
        const bank = Math.max(-0.46, Math.min(0.46, vec3Dot(vec3Sub(fwd, prevFwd), right) * 18.0));
        cranePos[i] = p;
        const o = i * 12;
        craneInstData[o + 0] = p[0]; craneInstData[o + 1] = p[1]; craneInstData[o + 2] = p[2]; craneInstData[o + 3] = c.scale;
        craneInstData[o + 4] = fwd[0]; craneInstData[o + 5] = fwd[1]; craneInstData[o + 6] = fwd[2]; craneInstData[o + 7] = t * c.wingSpd + i * 1.4;
        craneInstData[o + 8] = right[0]; craneInstData[o + 9] = right[1]; craneInstData[o + 10] = right[2]; craneInstData[o + 11] = bank;
      }
    }

    const pRng = createRng(772027);
    const particleState = Array.from({ length: PARTICLE_COUNT }, function (_, i) {
      const kind = i < 220 ? 0 : (i < 460 ? 1 : 2);
      return {
        kind: kind,
        craneIdx: i % CRANE_COUNT,
        x: (pRng() - 0.5) * 9.5,
        y: 3.2 + pRng() * 5.8,
        z: -2.0 + (pRng() - 0.5) * 8.5,
        vx: kind === 0 ? -(0.48 + pRng() * 0.72) : (pRng() - 0.5) * 0.22,
        vy: kind === 0 ? -(0.22 + pRng() * 0.34) : (kind === 1 ? (0.32 + pRng() * 0.50) : (pRng() - 0.5) * 0.08),
        vz: (pRng() - 0.35) * 0.45,
        size: kind === 0 ? (0.058 + pRng() * 0.055) : (kind === 1 ? (0.052 + pRng() * 0.058) : (0.044 + pRng() * 0.048)),
        rot: pRng() * Math.PI * 2,
        vr: (pRng() - 0.5) * 3.0,
        ph: pRng() * Math.PI * 2,
        life: pRng(),
        maxLife: kind === 2 ? (0.85 + pRng() * 1.25) : (3.6 + pRng() * 4.8)
      };
    });
    const particleInstData = new Float32Array(PARTICLE_COUNT * 8);

    function updateParticles(t, dt) {
      const qiBoost = 1.0 + fx.qiSurge * 1.3;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particleState[i];
        p.life += dt / p.maxLife;
        if (p.life >= 1.0 || p.y < 0.15) {
          p.life = 0;
          if (p.kind === 2) {
            const cp = cranePos[p.craneIdx];
            p.x = cp[0] + (Math.random() - 0.5) * 0.42;
            p.y = cp[1] + (Math.random() - 0.5) * 0.22;
            p.z = cp[2] + (Math.random() - 0.5) * 0.42;
          } else if (p.kind === 1) {
            const a = Math.random() * Math.PI * 2, r = 0.5 + Math.random() * 3.8;
            p.x = Math.cos(a) * r; p.y = 2.4 + Math.random() * 2.2; p.z = -2.0 + Math.sin(a) * r;
          } else {
            const a = Math.random() * Math.PI * 2, r = 0.4 + Math.random() * 3.9;
            p.x = Math.cos(a) * r - 0.1; p.y = 4.6 + Math.random() * 3.2; p.z = -2.0 + Math.sin(a) * r;
          }
        }
        if (p.kind === 0) {
          p.x += (p.vx + Math.sin(t * 1.4 + p.ph) * 0.25) * dt;
          p.y += (p.vy + Math.cos(t * 1.1 + p.ph) * 0.10) * dt;
          p.z += (p.vz + Math.cos(t * 1.2 + p.ph) * 0.20) * dt;
          p.rot += p.vr * dt;
        } else if (p.kind === 1) {
          p.x += Math.sin(t * 1.1 + p.ph) * 0.32 * dt;
          p.y += p.vy * qiBoost * dt;
          p.z += Math.cos(t * 0.9 + p.ph) * 0.32 * dt;
        } else {
          p.x += p.vx * 0.18 * dt;
          p.y += p.vy * dt;
          p.z += p.vz * 0.18 * dt;
        }
        const env = Math.sin(Math.min(1, Math.max(0, p.life)) * Math.PI);
        const o = i * 8;
        particleInstData[o + 0] = p.x;
        particleInstData[o + 1] = p.y;
        particleInstData[o + 2] = p.z;
        particleInstData[o + 3] = p.size * (p.kind === 2 ? (1.1 - p.life * 0.7) : (0.7 + 0.3 * env));
        particleInstData[o + 4] = p.kind;
        particleInstData[o + 5] = env * (p.kind === 2 ? 0.62 : 0.88) * (p.kind === 0 ? fx.curBloom : 1.0);
        particleInstData[o + 6] = p.rot;
        particleInstData[o + 7] = t * 2.8 + p.ph;
      }
    }

    // Async Pure WebGPU Boot Pipeline
    (async function bootPureWebGPU() {
      try {
        if (!navigator.gpu) return;
        let adapter = null;
        try { adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }); } catch (_) {}
        if (!adapter) { try { adapter = await navigator.gpu.requestAdapter(); } catch (_) {} }
        if (!adapter || destroyed) return;

        const device = await adapter.requestDevice();
        if (!device || destroyed) return;

        const format = navigator.gpu.getPreferredCanvasFormat();
        const maxDim = Math.min(2560, (device.limits && device.limits.maxTextureDimension2D) || 2560);

        // Compile & validate all 6 WGSL shaders cleanly before seizing the canvas
        device.pushErrorScope('validation');
        const mSky     = device.createShaderModule({ code: WGSL_SKY });
        const mSolid   = device.createShaderModule({ code: WGSL_SOLID });
        const mBlossom = device.createShaderModule({ code: WGSL_BLOSSOMS });
        const mCrane   = device.createShaderModule({ code: WGSL_CRANES });
        const mOcean   = device.createShaderModule({ code: WGSL_OCEAN });
        const mPart    = device.createShaderModule({ code: WGSL_PARTICLES });

        const infos = await Promise.all([
          mSky.getCompilationInfo(),
          mSolid.getCompilationInfo(),
          mBlossom.getCompilationInfo(),
          mCrane.getCompilationInfo(),
          mOcean.getCompilationInfo(),
          mPart.getCompilationInfo()
        ]);
        const hasCompileErr = infos.some(function (inf) {
          return inf.messages.some(function (m) { return m.type === 'error'; });
        });
        if (hasCompileErr || destroyed) {
          await device.popErrorScope();
          return;
        }

        const bgl = device.createBindGroupLayout({
          entries: [{
            binding: 0,
            visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            buffer: { type: 'uniform' }
          }]
        });
        const pLayout = device.createPipelineLayout({ bindGroupLayouts: [bgl] });

        const pipeSky = device.createRenderPipeline({
          layout: pLayout,
          vertex: { module: mSky, entryPoint: 'vs_sky' },
          fragment: { module: mSky, entryPoint: 'fs_sky', targets: [{ format: format }] },
          primitive: { topology: 'triangle-list' },
          depthStencil: { format: 'depth24plus', depthWriteEnabled: false, depthCompare: 'less-equal' }
        });

        const pipeSolid = device.createRenderPipeline({
          layout: pLayout,
          vertex: {
            module: mSolid,
            entryPoint: 'vs_solid',
            buffers: [{
              arrayStride: 48,
              stepMode: 'vertex',
              attributes: [
                { shaderLocation: 0, offset: 0,  format: 'float32x4' },
                { shaderLocation: 1, offset: 16, format: 'float32x4' },
                { shaderLocation: 2, offset: 32, format: 'float32x4' }
              ]
            }]
          },
          fragment: { module: mSolid, entryPoint: 'fs_solid', targets: [{ format: format }] },
          primitive: { topology: 'triangle-list', cullMode: 'none' },
          depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' }
        });

        const pipeBlossom = device.createRenderPipeline({
          layout: pLayout,
          vertex: {
            module: mBlossom,
            entryPoint: 'vs_blossom',
            buffers: [
              {
                arrayStride: 32,
                stepMode: 'vertex',
                attributes: [
                  { shaderLocation: 0, offset: 0,  format: 'float32x4' },
                  { shaderLocation: 1, offset: 16, format: 'float32x4' }
                ]
              },
              {
                arrayStride: 48,
                stepMode: 'instance',
                attributes: [
                  { shaderLocation: 2, offset: 0,  format: 'float32x4' },
                  { shaderLocation: 3, offset: 16, format: 'float32x4' },
                  { shaderLocation: 4, offset: 32, format: 'float32x4' }
                ]
              }
            ]
          },
          fragment: { module: mBlossom, entryPoint: 'fs_blossom', targets: [{ format: format }] },
          primitive: { topology: 'triangle-list', cullMode: 'none' },
          depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' }
        });

        const pipeCrane = device.createRenderPipeline({
          layout: pLayout,
          vertex: {
            module: mCrane,
            entryPoint: 'vs_crane',
            buffers: [
              {
                arrayStride: 48,
                stepMode: 'vertex',
                attributes: [
                  { shaderLocation: 0, offset: 0,  format: 'float32x4' },
                  { shaderLocation: 1, offset: 16, format: 'float32x4' },
                  { shaderLocation: 2, offset: 32, format: 'float32x4' }
                ]
              },
              {
                arrayStride: 48,
                stepMode: 'instance',
                attributes: [
                  { shaderLocation: 3, offset: 0,  format: 'float32x4' },
                  { shaderLocation: 4, offset: 16, format: 'float32x4' },
                  { shaderLocation: 5, offset: 32, format: 'float32x4' }
                ]
              }
            ]
          },
          fragment: { module: mCrane, entryPoint: 'fs_crane', targets: [{ format: format }] },
          primitive: { topology: 'triangle-list', cullMode: 'none' },
          depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' }
        });

        const pipeOcean = device.createRenderPipeline({
          layout: pLayout,
          vertex: {
            module: mOcean,
            entryPoint: 'vs_ocean',
            buffers: [{
              arrayStride: 16,
              stepMode: 'vertex',
              attributes: [{ shaderLocation: 0, offset: 0, format: 'float32x4' }]
            }]
          },
          fragment: { module: mOcean, entryPoint: 'fs_ocean', targets: [{ format: format }] },
          primitive: { topology: 'triangle-list', cullMode: 'none' },
          depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' }
        });

        const pipePart = device.createRenderPipeline({
          layout: pLayout,
          vertex: {
            module: mPart,
            entryPoint: 'vs_part',
            buffers: [{
              arrayStride: 32,
              stepMode: 'instance',
              attributes: [
                { shaderLocation: 0, offset: 0,  format: 'float32x4' },
                { shaderLocation: 1, offset: 16, format: 'float32x4' }
              ]
            }]
          },
          fragment: {
            module: mPart,
            entryPoint: 'fs_part',
            targets: [{
              format: format,
              blend: {
                color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha', operation: 'add' },
                alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' }
              }
            }]
          },
          primitive: { topology: 'triangle-list' },
          depthStencil: { format: 'depth24plus', depthWriteEnabled: false, depthCompare: 'less' }
        });

        const valErr = await device.popErrorScope();
        if (valErr || destroyed) return;

        // Build 3D World Geometry & Upload GPU Buffers
        const cliffMesh   = buildCliffMesh();
        const treeData    = buildTreeAndBlossoms(cliffMesh.cliffHeight);
        const blossomMesh = buildSingle3DBlossomMesh();
        const craneMesh   = build3DCraneMesh();
        const oceanMesh   = buildOceanMesh();

        function makeGpuBuf(typedArr, usage) {
          const byteLen = Math.ceil(typedArr.byteLength / 4) * 4;
          const b = device.createBuffer({ size: byteLen, usage: usage | GPUBufferUsage.COPY_DST });
          device.queue.writeBuffer(b, 0, typedArr);
          return b;
        }

        const uBuf = device.createBuffer({ size: 160, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
        const bindGroup = device.createBindGroup({ layout: bgl, entries: [{ binding: 0, resource: { buffer: uBuf } }] });

        const cliffVB = makeGpuBuf(cliffMesh.verts, GPUBufferUsage.VERTEX);
        const cliffIB = makeGpuBuf(cliffMesh.indices, GPUBufferUsage.INDEX);
        const woodVB  = makeGpuBuf(treeData.woodVerts, GPUBufferUsage.VERTEX);
        const woodIB  = makeGpuBuf(treeData.woodIndices, GPUBufferUsage.INDEX);
        const blosVB  = makeGpuBuf(blossomMesh.verts, GPUBufferUsage.VERTEX);
        const blosIB  = makeGpuBuf(blossomMesh.indices, GPUBufferUsage.INDEX);
        const blosIns = makeGpuBuf(treeData.blossomData, GPUBufferUsage.VERTEX);
        const crnVB   = makeGpuBuf(craneMesh.verts, GPUBufferUsage.VERTEX);
        const crnIB   = makeGpuBuf(craneMesh.indices, GPUBufferUsage.INDEX);
        const crnIns  = device.createBuffer({ size: craneInstData.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });
        const ocnVB   = makeGpuBuf(oceanMesh.verts, GPUBufferUsage.VERTEX);
        const ocnIB   = makeGpuBuf(oceanMesh.indices, GPUBufferUsage.INDEX);
        const prtIns  = device.createBuffer({ size: particleInstData.byteLength, usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST });

        // Configure WebGPU Canvas Context & Depth Texture
        const context = canvas.getContext('webgpu');
        if (!context || destroyed) return;

        let depthTex = null;
        function syncCanvasSize() {
          if (destroyed) return;
          const rect = stage.getBoundingClientRect();
          const cssW = Math.max(320, Math.round(rect.width || global.innerWidth || 1280));
          const cssH = Math.max(480, Math.round(rect.height || global.innerHeight || 720));
          const dpr = Math.min(global.devicePixelRatio || 1, 2);
          let nw = Math.round(cssW * dpr);
          let nh = Math.round(cssH * dpr);
          if (nw > maxDim || nh > maxDim) {
            const sc = maxDim / Math.max(nw, nh);
            nw = Math.max(320, Math.round(nw * sc));
            nh = Math.max(240, Math.round(nh * sc));
          }
          if (canvas.width !== nw || canvas.height !== nh || !depthTex) {
            canvas.width = nw;
            canvas.height = nh;
            context.configure({ device: device, format: format, alphaMode: 'opaque' });
            if (depthTex) { try { depthTex.destroy(); } catch (_) {} }
            depthTex = device.createTexture({
              size: [nw, nh, 1],
              format: 'depth24plus',
              usage: GPUTextureUsage.RENDER_ATTACHMENT
            });
          }
        }
        syncCanvasSize();
        if (typeof ResizeObserver !== 'undefined') {
          resizeObs = new ResizeObserver(syncCanvasSize);
          resizeObs.observe(stage);
        }
        global.addEventListener('resize', syncCanvasSize);

        // Fixed Living-Painting Camera Uniforms (Crescent Moon clearly on Upper-Left Sky)
        const uniformFloats = new Float32Array(40);
        const moonDir = vec3Norm([-0.50, 0.31, -0.81]);
        let lastTs = performance.now();

        function renderFrame(now) {
          if (destroyed) return;
          rafId = requestAnimationFrame(renderFrame);
          if (document.hidden || !depthTex || canvas.width <= 0 || canvas.height <= 0) return;

          const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) * 0.001));
          lastTs = now;
          const t = now * 0.001;

          // Smooth fx damping & natural storm cadence
          fx.qiSurge += (0.24 - fx.qiSurge) * (1 - Math.exp(-dt * 1.4));
          fx.curBloom += (fx.targetBloom - fx.curBloom) * (1 - Math.exp(-dt * 2.2));
          fx.ptrX += (fx.ptrTargetX - fx.ptrX) * (1 - Math.exp(-dt * 3.2));
          fx.ptrY += (fx.ptrTargetY - fx.ptrY) * (1 - Math.exp(-dt * 3.2));

          if (fx.stormEnabled) {
            if (fx.lightningAge < 0 && t >= fx.nextStrikeAt) triggerLightning();
            if (fx.lightningAge >= 0) {
              fx.lightningAge += dt;
              if (fx.lightningAge >= fx.lightningDur) {
                fx.lightningAge = -1;
                fx.nextStrikeAt = t + 4.8 + Math.random() * 5.4;
              }
            }
          } else {
            fx.lightningAge = -1;
          }

          updateCranes(t);
          updateParticles(t, dt);

          const aspect = canvas.width / Math.max(canvas.height, 1);
          const isPortrait = aspect < 0.85;

          // Framing adapted automatically for iPhone portrait & Desktop landscape
          const baseEye = [0.0, isPortrait ? 5.15 : 4.65, isPortrait ? 14.2 : 11.4];
          const target  = [0.0, isPortrait ? 4.90 : 4.65, -2.2];
          const parX = fx.ptrX * 0.52 + Math.sin(t * 0.24) * 0.14;
          const parY = -fx.ptrY * 0.26 + Math.sin(t * 0.18) * 0.08;
          const eye = [baseEye[0] + parX, Math.max(2.0, baseEye[1] + parY), baseEye[2]];

          const fovy = (isPortrait ? 58 : 48) * (Math.PI / 180);
          const proj = mat4PerspectiveWebGPU(fovy, aspect, 0.2, 260.0);
          const viewObj = mat4LookAt(eye, target, [0, 1, 0]);
          const vp = mat4Mul(proj, viewObj.mat);

          uniformFloats.set(vp, 0);
          uniformFloats[16] = eye[0];           uniformFloats[17] = eye[1];           uniformFloats[18] = eye[2];           uniformFloats[19] = t;
          uniformFloats[20] = viewObj.right[0]; uniformFloats[21] = viewObj.right[1]; uniformFloats[22] = viewObj.right[2]; uniformFloats[23] = aspect;
          uniformFloats[24] = viewObj.up[0];    uniformFloats[25] = viewObj.up[1];    uniformFloats[26] = viewObj.up[2];    uniformFloats[27] = Math.tan(fovy * 0.5);
          uniformFloats[28] = viewObj.fwd[0];   uniformFloats[29] = viewObj.fwd[1];   uniformFloats[30] = viewObj.fwd[2];   uniformFloats[31] = canvas.height;
          uniformFloats[32] = moonDir[0];       uniformFloats[33] = moonDir[1];       uniformFloats[34] = moonDir[2];       uniformFloats[35] = evalFlash();
          uniformFloats[36] = fx.qiSurge;       uniformFloats[37] = fx.curBloom;      uniformFloats[38] = fx.stormEnabled ? 1.0 : 0.0; uniformFloats[39] = fx.flashYaw;

          device.queue.writeBuffer(uBuf, 0, uniformFloats);
          device.queue.writeBuffer(crnIns, 0, craneInstData);
          device.queue.writeBuffer(prtIns, 0, particleInstData);

          try {
            const encoder = device.createCommandEncoder();
            const pass = encoder.beginRenderPass({
              colorAttachments: [{
                view: context.getCurrentTexture().createView(),
                loadOp: 'clear',
                storeOp: 'store',
                clearValue: { r: 0.010, g: 0.016, b: 0.044, a: 1.0 }
              }],
              depthStencilAttachment: {
                view: depthTex.createView(),
                depthClearValue: 1.0,
                depthLoadOp: 'clear',
                depthStoreOp: 'store'
              }
            });

            // 1. Stormy Sky Dome + Left Crescent Moon + Shooting Stars + Lightning
            pass.setPipeline(pipeSky);
            pass.setBindGroup(0, bindGroup);
            pass.draw(3, 1, 0, 0);

            // 2. 3D Wave-Displaced Ocean + Crashing White Surf along Promontory
            pass.setPipeline(pipeOcean);
            pass.setBindGroup(0, bindGroup);
            pass.setVertexBuffer(0, ocnVB);
            pass.setIndexBuffer(ocnIB, 'uint32');
            pass.drawIndexed(oceanMesh.indices.length, 1, 0, 0, 0);

            // 3. 3D Basalt Cliff Promontory + Ancient Peach Tree Trunk/Roots/Branches
            pass.setPipeline(pipeSolid);
            pass.setBindGroup(0, bindGroup);
            pass.setVertexBuffer(0, cliffVB);
            pass.setIndexBuffer(cliffIB, 'uint32');
            pass.drawIndexed(cliffMesh.indices.length, 1, 0, 0, 0);
            pass.setVertexBuffer(0, woodVB);
            pass.setIndexBuffer(woodIB, 'uint32');
            pass.drawIndexed(treeData.woodIndices.length, 1, 0, 0, 0);

            // 4. Instanced True 3D 5-Petal Peach Blossoms & Leaves
            pass.setPipeline(pipeBlossom);
            pass.setBindGroup(0, bindGroup);
            pass.setVertexBuffer(0, blosVB);
            pass.setVertexBuffer(1, blosIns);
            pass.setIndexBuffer(blosIB, 'uint32');
            pass.drawIndexed(blossomMesh.indices.length, treeData.blossomCount, 0, 0, 0);

            // 5. 5 Articulated 3D Red-Crowned Cranes
            pass.setPipeline(pipeCrane);
            pass.setBindGroup(0, bindGroup);
            pass.setVertexBuffer(0, crnVB);
            pass.setVertexBuffer(1, crnIns);
            pass.setIndexBuffer(crnIB, 'uint32');
            pass.drawIndexed(craneMesh.indices.length, CRANE_COUNT, 0, 0, 0);

            // 6. 3D Tumbling Petals + Golden Qi Fireflies + Crane Silver Stardust Trails
            pass.setPipeline(pipePart);
            pass.setBindGroup(0, bindGroup);
            pass.setVertexBuffer(0, prtIns);
            pass.draw(6, PARTICLE_COUNT, 0, 0);

            pass.end();
            device.queue.submit([encoder.finish()]);
          } catch (_) {}
        }

        rafId = requestAnimationFrame(renderFrame);
      } catch (_) {}
    })();

    return {
      setBloomProgress: function (ratio) {
        fx.targetBloom = Math.max(0.05, Math.min(1.0, Number(ratio) || 0.05));
      },
      triggerQiSurge: function () {
        fx.qiSurge = 1.65;
      },
      setStormEnabled: function (enabled) {
        fx.stormEnabled = Boolean(enabled);
      },
      triggerLightning: function () {
        fx.stormEnabled = true;
        triggerLightning();
      },
      destroy: function () {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (resizeObs) resizeObs.disconnect();
        global.removeEventListener('pointermove', onPointerMove);
        global.removeEventListener('touchmove', onTouchMove);
        global.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }

  global.RJCLOUD_HERO_PEACH = {
    version: '2027.30-true3d-webgpu',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
