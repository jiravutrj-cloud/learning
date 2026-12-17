/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * ORGAN CLOUD 2.0 — AI SKILL LAB 3D ROOM & 24-HOUR BANGKOK ENVIRONMENT MODULE
 * ----------------------------------------------------------------------------
 * File   : skilllab-room-env.js (Modular 3D Split — File 1/2 • v2027.293)
 * Export : window.RJCLOUD_SKILLLAB_ENV
 * Role   : Complete self-contained 3D interior & exterior builder:
 *          1. Procedural 1024px PBR Textures (Oak, Travertine, Rug, Leather, Art,
 *             Official Rajavithi COE Copyright Plaque, Live Digital Clock)
 *          2. Consultation Room (Rajavithi A&E Building), Swivel Leather Chair Rig,
 *             Botanical 3D Fiddle-Leaf Fig Tree, Coffee Table + Steam
 *          3. Victory Monument Panorama, Moving BTS Trains, Roundabout Traffic,
 *             Skywalk, Bus Shelters & Baiyoke II Tower (Adaptive Ultra LOD)
 *          4. Real-Time 24-Hour Bangkok Sky & Lighting Engine (Dawn, Day, Golden
 *             Sunset, Night with Stars, Moon, Glowing Building Windows & Uplights)
 * ============================================================================
 */
(function (global) {
  'use strict';

  const ENV_VERSION = '2027.293';

  function lerpHexColor(cA, cB, t) {
    const a = parseInt(cA.slice(1), 16), b = parseInt(cB.slice(1), 16);
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    const r = Math.round(ar + (br - ar) * t);
    const g = Math.round(ag + (bg - ag) * t);
    const bl = Math.round(ab + (bb - ab) * t);
    return 'rgb(' + r + ',' + g + ',' + bl + ')';
  }

  function buildConsultationRoomAndVista(opts) {
    const THREE = opts.THREE;
    const scene = opts.scene;
    const renderer = opts.renderer;
    const lights = opts.lights; // { hemiLight, sunLight, skyFill, roomFill, rimLight, lampLight, artSpot }
    const maxAniso = opts.maxAniso || 8;
    const isUltraInitial = Boolean(opts.isUltra);

    const treeLeafPivots = [];
    const treeWorldPos = new THREE.Vector3(-1.66, 1.02, -1.36);
    const propTargets = {
      tissuePos: new THREE.Vector3(0.22, 0.60, 0.88),
      coffeePos: new THREE.Vector3(-0.10, 0.58, 0.95),
      waterPos: new THREE.Vector3(-0.10, 0.58, 0.95)
    };
    const chairRig = { group: null, seatGroup: null, stemMesh: null };

    const bkkAnim = {
      btsCurve: null,
      trainA: null, trainAU: 0.15,
      trainB: null, trainBU: 0.72,
      clouds: [],
      beaconMats: [],
      rbCarsMesh: null,
      rbBusesMesh: null,
      rbTaxisMesh: null,
      rbCarData: [],
      rbBusData: [],
      rbTaxiData: [],
      rbCenterX: -36.5,
      rbCenterZ: -3.2,
      rbRoadY: -12.15,
      steam: [],
      clockCtx: null,
      clockTex: null
    };

    const dayNight = {
      skyCtx: null,
      skyTex: null,
      cloudMat: null,
      beamMat: null,
      lampShadeMat: null,
      facadeMats: [],
      baiyokeMat: null,
      btsWinMats: [],
      streetLampMat: null,
      monUplight: null,
      lastAppliedMinuteKey: ''
    };

    // --- 1. Procedural PBR Textures ---
    function makeOakFloorTextures() {
      const w = 1024, h = 1024;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cR = document.createElement('canvas'); cR.width = w; cR.height = h; const rCtx = cR.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#8b6a4b'; ctx.fillRect(0, 0, w, h);
      rCtx.fillStyle = '#7e7e7e'; rCtx.fillRect(0, 0, w, h);
      bCtx.fillStyle = '#888888'; bCtx.fillRect(0, 0, w, h);
      const planks = 10, ph = h / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph, d = ((i * 29) % 26) - 13;
        ctx.fillStyle = 'rgb(' + (136 + d) + ',' + (104 + Math.round(d * 0.7)) + ',' + (74 + Math.round(d * 0.5)) + ')';
        ctx.fillRect(0, y + 1, w, ph - 2);
        const rv = 104 + ((i * 19) % 34);
        rCtx.fillStyle = 'rgb(' + rv + ',' + rv + ',' + rv + ')';
        rCtx.fillRect(0, y + 1, w, ph - 2);
        for (let g = 0; g < 32; g++) {
          const gy = y + 2 + Math.random() * (ph - 4), a = 0.08 + Math.random() * 0.14;
          ctx.fillStyle = g % 2 === 0 ? 'rgba(58,36,20,' + a + ')' : 'rgba(205,172,132,' + (a * 0.7) + ')';
          ctx.fillRect(0, gy, w, 1 + Math.random() * 2.2);
          bCtx.fillStyle = g % 2 === 0 ? 'rgba(95,95,95,0.28)' : 'rgba(170,170,170,0.22)';
          bCtx.fillRect(0, gy, w, 1.5);
        }
        ctx.fillStyle = '#3f2b19'; ctx.fillRect(0, y, w, 2);
        bCtx.fillStyle = '#181818'; bCtx.fillRect(0, y, w, 3);
        rCtx.fillStyle = '#ececec'; rCtx.fillRect(0, y, w, 3);
        const jx = ((i * 397) % (w - 160)) + 80;
        ctx.fillRect(jx, y, 2, ph); bCtx.fillRect(jx, y, 3, ph);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4); map.anisotropy = maxAniso;
      const roughnessMap = new THREE.CanvasTexture(cR); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(4, 4); roughnessMap.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(4, 4); bumpMap.anisotropy = maxAniso;
      return { map: map, roughnessMap: roughnessMap, bumpMap: bumpMap };
    }

    function makeTravertineTextures() {
      const w = 1024, h = 1024;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#cfc4b4'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let i = 0; i < 180; i++) {
        const y = Math.random() * h, th = 2 + Math.random() * 14;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(155,140,122,0.22)' : 'rgba(235,228,216,0.24)'; ctx.fillRect(0, y, w, th);
        bCtx.fillStyle = i % 3 === 0 ? 'rgba(92,92,92,0.26)' : 'rgba(164,164,164,0.22)'; bCtx.fillRect(0, y, w, th * 0.7);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2, 2); bumpMap.anisotropy = maxAniso;
      return { map: map, bumpMap: bumpMap };
    }

    function makeHerringboneRugTextures() {
      const w = 512, h = 512;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#b9ad9d'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        for (let x = 0; x < w; x += 8) {
          const alt = (((x / 8) + (y / 8)) % 2 === 0);
          ctx.fillStyle = alt ? 'rgba(220,210,196,0.38)' : 'rgba(128,116,102,0.34)'; ctx.fillRect(x, y, 7, 4);
          bCtx.fillStyle = alt ? '#b8b8b8' : '#525252'; bCtx.fillRect(x, y, 7, 4);
        }
      }
      ctx.strokeStyle = 'rgba(98,84,70,0.38)'; ctx.lineWidth = 12; ctx.strokeRect(20, 20, w - 40, h - 40);
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 3); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 3); bumpMap.anisotropy = maxAniso;
      return { map: map, bumpMap: bumpMap };
    }

    function makeStitchedLeatherTextures() {
      const w = 512, h = 512;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#5c4234'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4500; i++) {
        const x = Math.random() * w, y = Math.random() * h, r = 1.2 + Math.random() * 2.5, v = Math.random() > 0.5;
        ctx.fillStyle = v ? 'rgba(128,95,76,0.16)' : 'rgba(40,26,18,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        bCtx.fillStyle = v ? 'rgba(210,210,210,0.28)' : 'rgba(58,58,58,0.28)'; bCtx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      for (let sx = 64; sx < w; sx += 128) {
        ctx.fillStyle = 'rgba(34,20,14,0.48)'; ctx.fillRect(sx - 1.5, 0, 3, h);
        bCtx.fillStyle = '#242424'; bCtx.fillRect(sx - 2, 0, 4, h);
        ctx.fillStyle = 'rgba(205,175,142,0.48)';
        for (let sy = 6; sy < h; sy += 18) ctx.fillRect(sx + 6, sy, 2, 9);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2.5, 2.5); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2.5, 2.5); bumpMap.anisotropy = maxAniso;
      return { map: map, bumpMap: bumpMap };
    }

    function makeSereneArtTexture() {
      const c = document.createElement('canvas'); c.width = 512; c.height = 640; const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 512, 640);
      g.addColorStop(0, '#ebe3d5'); g.addColorStop(0.55, '#dfd3c0'); g.addColorStop(1, '#c9b79f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 640);
      const sun = ctx.createRadialGradient(310, 210, 8, 310, 210, 92);
      sun.addColorStop(0, 'rgba(214,174,104,0.85)'); sun.addColorStop(1, 'rgba(214,174,104,0)');
      ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(310, 210, 92, 0, Math.PI * 2); ctx.fill();
      const hill = function (yBase, amp, col) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 640);
        for (let x = 0; x <= 512; x += 16) ctx.lineTo(x, yBase + Math.sin(x * 0.012 + yBase) * amp);
        ctx.lineTo(512, 640); ctx.closePath(); ctx.fill();
      };
      hill(350, 28, 'rgba(132,146,142,0.45)'); hill(425, 34, 'rgba(98,118,114,0.52)'); hill(510, 22, 'rgba(72,88,86,0.65)');
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
      return tex;
    }

    function makeRajavithiCopyrightPlaqueTexture() {
      const w = 1024, h = 640;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, '#fdfcf8'); bg.addColorStop(0.55, '#f6f2e8'); bg.addColorStop(1, '#ede6d6');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 10; ctx.strokeRect(28, 28, w - 56, h - 56);
      ctx.strokeStyle = '#b48a3e'; ctx.lineWidth = 3; ctx.strokeRect(46, 46, w - 92, h - 92);

      ctx.save(); ctx.translate(w / 2, 134);
      ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(15, 118, 110, 0.10)'; ctx.fill();
      ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 3; ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0f766e'; ctx.font = '700 18px "JetBrains Mono", monospace'; ctx.fillText('COE', 0, -6);
      ctx.fillStyle = '#a16207'; ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.fillText('RJ 2.0', 0, 14);
      ctx.restore();

      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0f766e'; ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText('CENTER OF EXCELLENCE IN ORGAN TRANSPLANTATION', w / 2, 224);
      ctx.fillStyle = '#0f172a'; ctx.font = '600 42px Anuphan, Prompt, sans-serif';
      ctx.fillText('ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ', w / 2, 290);
      ctx.fillStyle = '#334155'; ctx.font = '500 32px Anuphan, Prompt, sans-serif';
      ctx.fillText('โรงพยาบาลราชวิถี กรมการแพทย์ กระทรวงสาธารณสุข', w / 2, 348);
      ctx.strokeStyle = 'rgba(180, 138, 62, 0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(190, 402); ctx.lineTo(w - 190, 402); ctx.stroke();
      ctx.fillStyle = '#a16207'; ctx.font = '700 26px "JetBrains Mono", monospace';
      ctx.fillText('ORGAN CLOUD 2.0  •  AI SKILL LAB 9.0', w / 2, 456);
      ctx.fillStyle = '#475569'; ctx.font = '500 21px Anuphan, Prompt, sans-serif';
      ctx.fillText('© 2026–2027 สงวนลิขสิทธิ์ • เพื่อการศึกษาและพัฒนาสมรรถนะบุคลากรทางการแพทย์', w / 2, 514);
      ctx.fillStyle = '#64748b'; ctx.font = '500 17px "JetBrains Mono", monospace';
      ctx.fillText('RAJAVITHI HOSPITAL, THAILAND  •  ALL RIGHTS RESERVED', w / 2, 558);

      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
      return tex;
    }

    function makeLiveClockTexture() {
      const c = document.createElement('canvas'); c.width = 256; c.height = 128;
      const ctx = c.getContext('2d');
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return { tex: tex, ctx: ctx };
    }

    function drawLiveClock(ctx, tex, overrideHour) {
      let hh, mm, subLbl;
      if (typeof overrideHour === 'number' && Number.isFinite(overrideHour)) {
        const norm = ((overrideHour % 24) + 24) % 24;
        const hInt = Math.floor(norm);
        const mInt = Math.floor((norm - hInt) * 60);
        hh = String(hInt).padStart(2, '0');
        mm = String(mInt).padStart(2, '0');
        subLbl = '© RAJAVITHI COE · SIM TIME';
      } else {
        const now = new Date();
        hh = String(now.getHours()).padStart(2, '0');
        mm = String(now.getMinutes()).padStart(2, '0');
        subLbl = '© RAJAVITHI COE · ICU LOUNGE';
      }
      ctx.fillStyle = '#14171d'; ctx.fillRect(0, 0, 256, 128);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.strokeRect(6, 6, 244, 116);
      ctx.fillStyle = '#99f6e4'; ctx.font = 'bold 58px JetBrains Mono, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(hh + ':' + mm, 128, 56);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '600 13.5px Inter, sans-serif';
      ctx.fillText(subLbl, 128, 102);
      tex.needsUpdate = true;
    }

    function createDynamicSkyCanvas() {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
      const ctx = c.getContext('2d');
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      return { tex: tex, ctx: ctx };
    }

    function drawDynamicBangkokSky(ctx, tex, hourFloat) {
      if (!ctx || !tex) return;
      const h = ((hourFloat % 24) + 24) % 24;
      const stops = [
        { hr: 0.0,  c: ['#050a18', '#09142b', '#122140', '#1e2c49', '#25263a', '#161924'] },
        { hr: 5.2,  c: ['#081024', '#162447', '#35395e', '#6f4e63', '#a66d5e', '#2c2938'] },
        { hr: 6.5,  c: ['#2b66b5', '#5a94d6', '#a8c3e3', '#efc69e', '#f5d2a4', '#9e978f'] },
        { hr: 9.0,  c: ['#448ae0', '#75b2ee', '#b5d6f4', '#dceaf7', '#f0eadf', '#b5b8bc'] },
        { hr: 14.5, c: ['#3f86de', '#72afee', '#b2d5f4', '#dbeaf7', '#efe9de', '#b4b7bc'] },
        { hr: 17.5, c: ['#1f4685', '#4c6196', '#b86f6b', '#e8965d', '#f5c07a', '#7c6a64'] },
        { hr: 18.8, c: ['#0d1a38', '#1d2d56', '#4a3d63', '#8c5358', '#523b4a', '#242230'] },
        { hr: 20.0, c: ['#050a18', '#09142b', '#122140', '#1e2c49', '#25263a', '#161924'] },
        { hr: 24.0, c: ['#050a18', '#09142b', '#122140', '#1e2c49', '#25263a', '#161924'] }
      ];
      let k0 = stops[0], k1 = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (h >= stops[i].hr && h <= stops[i + 1].hr) { k0 = stops[i]; k1 = stops[i + 1]; break; }
      }
      const f = k1.hr > k0.hr ? (h - k0.hr) / (k1.hr - k0.hr) : 0;
      const g = ctx.createLinearGradient(0, 0, 0, 512);
      const offsets = [0.00, 0.24, 0.46, 0.64, 0.78, 1.00];
      for (let s = 0; s < offsets.length; s++) {
        g.addColorStop(offsets[s], lerpHexColor(k0.c[s], k1.c[s], f));
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);

      // Solar Glow Arc (05:35 -> 18:45)
      if (h >= 5.6 && h <= 18.7) {
        const dayProg = THREE.MathUtils.clamp((h - 6.0) / 12.2, 0, 1);
        const sunX = 180 + dayProg * 280;
        const sunY = 330 - Math.sin(dayProg * Math.PI) * 185;
        const warmEdge = (h < 7.5 || h > 16.5);
        const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, warmEdge ? 250 : 220);
        sg.addColorStop(0, warmEdge ? 'rgba(255,226,168,0.95)' : 'rgba(255,253,245,0.92)');
        sg.addColorStop(0.32, warmEdge ? 'rgba(255,168,102,0.48)' : 'rgba(255,244,222,0.42)');
        sg.addColorStop(1, 'rgba(255,220,170,0)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, 1024, 512);
      }

      // Night Stars, Moon & Bangkok Skyline Horizon Glow
      const nightAlpha = (h >= 19.3 || h <= 5.0)
        ? 1.0
        : (h > 18.2 && h < 19.3 ? (h - 18.2) / 1.1 : (h > 5.0 && h < 6.0 ? 1.0 - (h - 5.0) : 0.0));
      if (nightAlpha > 0.02) {
        for (let st = 0; st < 110; st++) {
          const sx = ((st * 197 + 43) % 1012) + 6;
          const sy = ((st * 89 + 19) % 235) + 12;
          const sr = (st % 5 === 0) ? 1.8 : 1.05;
          const sa = nightAlpha * (0.42 + ((st * 37) % 10) * 0.055);
          ctx.fillStyle = st % 7 === 0 ? ('rgba(186,230,253,' + sa + ')') : ('rgba(255,252,240,' + sa + ')');
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        }
        const moonX = 275, moonY = 148;
        const mg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 72);
        mg.addColorStop(0, 'rgba(248,250,255,' + (nightAlpha * 0.92) + ')');
        mg.addColorStop(0.28, 'rgba(191,219,254,' + (nightAlpha * 0.42) + ')');
        mg.addColorStop(1, 'rgba(147,197,253,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(moonX, moonY, 72, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,253,242,' + (nightAlpha * 0.95) + ')';
        ctx.beginPath(); ctx.arc(moonX, moonY, 13, 0, Math.PI * 2); ctx.fill();

        const hg = ctx.createLinearGradient(0, 315, 0, 425);
        hg.addColorStop(0, 'rgba(251,191,36,0)');
        hg.addColorStop(0.55, 'rgba(245,158,11,' + (nightAlpha * 0.16) + ')');
        hg.addColorStop(1, 'rgba(24,29,46,0)');
        ctx.fillStyle = hg; ctx.fillRect(0, 315, 1024, 110);
      }

      for (let i = 0; i < 18; i++) {
        const cx = (i * 97) % 1024, cy = 92 + (i * 23) % 145;
        const cg = ctx.createRadialGradient(cx, cy, 6, cx, cy, 92);
        cg.addColorStop(0, nightAlpha > 0.5 ? 'rgba(100,130,175,0.14)' : 'rgba(255,255,255,0.30)');
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg; ctx.fillRect(cx - 95, cy - 26, 190, 52);
      }
      tex.needsUpdate = true;
    }

    function makeMonumentStoneTexture(withPlaques) {
      const w = 512, h = 256;
      const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d');
      ctx.fillStyle = '#d8d2c5'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(135,126,112,0.32)'; ctx.lineWidth = 2;
      for (let y = 0; y < h; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        for (let x = ((y / 28) % 2) * 32; x < w; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 28); ctx.stroke();
        }
      }
      if (withPlaques) {
        for (let p = 0; p < 4; p++) {
          const px = 20 + p * 128;
          ctx.fillStyle = '#ece9e1'; ctx.fillRect(px, 68, 86, 118);
          ctx.strokeStyle = '#9b9589'; ctx.lineWidth = 3; ctx.strokeRect(px, 68, 86, 118);
          ctx.fillStyle = 'rgba(72,76,82,0.55)';
          for (let ln = 0; ln < 11; ln++) ctx.fillRect(px + 8, 80 + ln * 9, 70, 2.5);
        }
      }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping; tex.anisotropy = maxAniso;
      return tex;
    }

    function makeVictoryAreaBuildingTextures(baseHex, glassHex, cols, rows, seed) {
      const w = 512, h = 1024;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cEm = document.createElement('canvas'); cEm.width = w; cEm.height = h; const eCtx = cEm.getContext('2d');
      const cR = document.createElement('canvas'); cR.width = w; cR.height = h; const rCtx = cR.getContext('2d');
      ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
      eCtx.fillStyle = '#000000'; eCtx.fillRect(0, 0, w, h);
      rCtx.fillStyle = '#cccccc'; rCtx.fillRect(0, 0, w, h);
      const cw = w / cols, rh = h / rows;

      for (let r = 0; r < rows; r++) {
        ctx.fillStyle = 'rgba(28,34,42,0.32)'; ctx.fillRect(0, r * rh, w, 4);
        for (let c = 0; c < cols; c++) {
          const hash = Math.abs(Math.sin((c + 1) * 19.3 + (r + 1) * 41.7 + seed * 7.1) * 43758.5453) % 1;
          const x = c * cw + 5, y = r * rh + 8, ww = cw - 10, wh = rh - 16;
          const gg = ctx.createLinearGradient(x, y, x + ww, y + wh);
          gg.addColorStop(0, glassHex); gg.addColorStop(1, '#2a4158');
          ctx.fillStyle = gg; ctx.fillRect(x, y, ww, wh);
          rCtx.fillStyle = '#1e1e1e'; rCtx.fillRect(x, y, ww, wh);
          if (hash > 0.68) {
            const roomCol = (hash * 10) % 2 > 1 ? '#f8e6be' : '#d8ecfa';
            ctx.fillStyle = roomCol; ctx.fillRect(x + 2, y + 2, ww - 4, wh - 4);
            eCtx.fillStyle = roomCol; eCtx.fillRect(x + 2, y + 2, ww - 4, wh - 4);
          }
          ctx.fillStyle = 'rgba(30,36,44,0.45)'; ctx.fillRect(x, y + wh * 0.70, ww, 2);
        }
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
      const emissiveMap = new THREE.CanvasTexture(cEm); emissiveMap.colorSpace = THREE.SRGBColorSpace;
      const roughnessMap = new THREE.CanvasTexture(cR);
      return { map: map, emissiveMap: emissiveMap, roughnessMap: roughnessMap };
    }

    function buildBotanicalTree(brassMat) {
      const grp = new THREE.Group();
      const standMat = new THREE.MeshStandardMaterial({ color: 0x4c3728, roughness: 0.54 });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.010, 10, 32), brassMat);
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.20; grp.add(ring);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.008, 0.34, 10), standMat);
        leg.position.set(Math.cos(a) * 0.195, 0.17, Math.sin(a) * 0.195); leg.castShadow = true; grp.add(leg);
      }
      const pot = new THREE.Mesh(new THREE.LatheGeometry([
        new THREE.Vector2(0, 0.06), new THREE.Vector2(0.145, 0.065), new THREE.Vector2(0.185, 0.19),
        new THREE.Vector2(0.196, 0.36), new THREE.Vector2(0.184, 0.42), new THREE.Vector2(0.170, 0.36)
      ], 28), new THREE.MeshStandardMaterial({ color: 0xded6ca, roughness: 0.54 }));
      pot.castShadow = true; pot.receiveShadow = true; grp.add(pot);
      const soil = new THREE.Mesh(new THREE.CircleGeometry(0.170, 18), new THREE.MeshStandardMaterial({ color: 0x2c2016, roughness: 0.96 }));
      soil.rotation.x = -Math.PI / 2; soil.position.y = 0.388; grp.add(soil);

      const barkMat = new THREE.MeshStandardMaterial({ color: 0x5a4635, roughness: 0.88 });
      const makeBranch = function (pts, r0, r1) {
        const curve = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
        const geo = new THREE.TubeGeometry(curve, 12, (r0 + r1) * 0.5, 7, false);
        const mesh = new THREE.Mesh(geo, barkMat); mesh.castShadow = true; grp.add(mesh);
        return curve;
      };
      const trunkCurve = makeBranch([[0, 0.37, 0], [0.025, 0.65, 0.015], [-0.015, 0.96, -0.02], [0.014, 1.28, 0.01], [0.005, 1.52, 0]], 0.026, 0.010);
      const branches = [
        makeBranch([[0.01, 0.74, 0.01], [0.14, 0.90, 0.11], [0.26, 1.08, 0.18]], 0.013, 0.005),
        makeBranch([[-0.01, 0.86, -0.01], [-0.15, 1.02, 0.09], [-0.27, 1.20, 0.16]], 0.013, 0.005),
        makeBranch([[-0.01, 0.98, -0.02], [-0.12, 1.16, -0.15], [-0.23, 1.36, -0.22]], 0.012, 0.005),
        makeBranch([[0.01, 1.10, 0.00], [0.16, 1.26, -0.10], [0.26, 1.46, -0.17]], 0.012, 0.005),
        makeBranch([[0.01, 1.26, 0.01], [0.04, 1.44, 0.15], [0.07, 1.62, 0.22]], 0.010, 0.004)
      ];

      const makeLeafTex = function (young) {
        const sz = 128, cv = document.createElement('canvas'); cv.width = sz; cv.height = sz; const g = cv.getContext('2d');
        g.beginPath();
        g.moveTo(64, 122); g.bezierCurveTo(88, 114, 96, 86, 88, 66); g.bezierCurveTo(106, 44, 102, 14, 64, 4);
        g.bezierCurveTo(26, 14, 22, 44, 40, 66); g.bezierCurveTo(32, 86, 40, 114, 64, 122); g.closePath();
        g.save(); g.clip();
        const lg = g.createLinearGradient(30, 120, 96, 8);
        lg.addColorStop(0, young ? '#2e5d28' : '#18371c');
        lg.addColorStop(0.6, young ? '#4a8838' : '#28572b');
        lg.addColorStop(1, young ? '#6db04a' : '#3a7237');
        g.fillStyle = lg; g.fillRect(0, 0, sz, sz);
        g.strokeStyle = 'rgba(140,192,102,0.65)'; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(64, 122); g.lineTo(64, 10); g.stroke();
        g.restore();
        const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = maxAniso;
        return tx;
      };

      const leafGeo = new THREE.PlaneGeometry(0.24, 0.34, 4, 6);
      leafGeo.translate(0, 0.17, 0);
      const matureMat = new THREE.MeshPhysicalMaterial({ map: makeLeafTex(false), roughness: 0.36, clearcoat: 0.35, alphaTest: 0.38, side: THREE.DoubleSide });
      const youngMat = new THREE.MeshPhysicalMaterial({ map: makeLeafTex(true), roughness: 0.32, clearcoat: 0.38, alphaTest: 0.38, side: THREE.DoubleSide });

      const addCluster = function (curve, count, startU, seed) {
        const pt = new THREE.Vector3();
        for (let i = 0; i < count; i++) {
          const f = count === 1 ? 1 : i / (count - 1);
          curve.getPointAt(Math.min(0.99, startU + f * (1 - startU)), pt);
          const pv = new THREE.Group(); pv.position.copy(pt);
          const az = (i + seed) * 2.39996, pi = 0.44 + (1 - f) * 0.46, ro = Math.sin(i * 4.1 + seed) * 0.24;
          pv.rotation.set(pi, az, ro, 'YXZ');
          const sc = (f > 0.8 ? 0.64 : (1.0 - f * 0.30)) * (0.92 + ((i * 13 + seed) % 8) * 0.02);
          const lm = new THREE.Mesh(leafGeo, f > 0.78 ? youngMat : matureMat);
          lm.position.y = 0.03 * sc; lm.scale.setScalar(sc); lm.castShadow = true; pv.add(lm);
          pv.userData = { baseX: pi, baseZ: ro, phase: i * 0.75 + seed };
          treeLeafPivots.push(pv); grp.add(pv);
        }
      };
      addCluster(trunkCurve, 10, 0.72, 1);
      branches.forEach(function (c, idx) { addCluster(c, 10, 0.28, 12 + idx * 17); });
      return grp;
    }

    // --- 2. Build Interior Consultation Room ---
    const room = new THREE.Group();
    const windowX = -2.35, floorW = 6.2, floorD = 7.4;

    const oak = makeOakFloorTextures();
    const trav = makeTravertineTextures();
    const rugTex = makeHerringboneRugTextures();
    const leather = makeStitchedLeatherTextures();

    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd2ac6e, roughness: 0.24, metalness: 0.88 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x352e28, roughness: 0.38, metalness: 0.68 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x523c2c, roughness: 0.52, metalness: 0.04 });
    const travMat = new THREE.MeshStandardMaterial({ map: trav.map, bumpMap: trav.bumpMap, bumpScale: 0.008, roughness: 0.56, metalness: 0.02 });
    const closerMat = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.35, metalness: 0.72 });
    const ledWarmMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.18, 0.86) });

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(floorW, floorD),
      new THREE.MeshStandardMaterial({ map: oak.map, roughnessMap: oak.roughnessMap, bumpMap: oak.bumpMap, bumpScale: 0.006, roughness: 0.42, metalness: 0.04 })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.set(windowX + floorW * 0.5, 0, 0.3); floor.receiveShadow = true; room.add(floor);

    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.014, 2.75),
      new THREE.MeshStandardMaterial({ map: rugTex.map, bumpMap: rugTex.bumpMap, bumpScale: 0.012, roughness: 0.94, metalness: 0 })
    );
    rug.position.set(0.18, 0.007, 0.35); rug.receiveShadow = true; room.add(rug);

    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ color: 0xe3dacd, roughness: 0.88 }));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.set(windowX + floorW * 0.5, 3.08, 0.3); room.add(ceiling);

    const soffitMat = new THREE.MeshStandardMaterial({ color: 0xd6ccbe, roughness: 0.85 });
    const soffitBack = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.14, 0.46), soffitMat); soffitBack.position.set(windowX + floorW * 0.5, 3.01, -2.02); room.add(soffitBack);
    const soffitRight = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, floorD), soffitMat); soffitRight.position.set(windowX + floorW - 0.23, 3.01, 0.3); room.add(soffitRight);
    const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 6.2), ledWarmMat); coveLeft.position.set(windowX + 0.32, 3.02, 0.2); room.add(coveLeft);
    const coveBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 0.05), ledWarmMat); coveBack.position.set(0.65, 2.95, -1.78); room.add(coveBack);

    [[-0.85, -1.2], [0.65, -1.2], [2.15, -1.2], [-0.85, 0.6], [0.65, 0.6], [2.15, 0.6]].forEach(function (d) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 10, 20), brassMat);
      ring.rotation.x = Math.PI / 2; ring.position.set(d[0], 3.07, d[1]); room.add(ring);
      const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.058, 16), ledWarmMat);
      bulb.rotation.x = Math.PI / 2; bulb.position.set(d[0], 3.065, d[1]); room.add(bulb);
    });

    const wallMat = new THREE.MeshStandardMaterial({ color: 0x918171, roughness: 0.86, metalness: 0.02 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(floorW, 3.12, 0.14), wallMat); backWall.position.set(windowX + floorW * 0.5, 1.56, -2.25); backWall.receiveShadow = true; room.add(backWall);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.12, floorD), wallMat); rightWall.position.set(windowX + floorW, 1.56, 0.3); rightWall.receiveShadow = true; room.add(rightWall);
    const baseBack = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.10, 0.03), bronzeMat); baseBack.position.set(windowX + floorW * 0.5, 0.05, -2.17); room.add(baseBack);
    const baseRight = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.10, floorD), bronzeMat); baseRight.position.set(windowX + floorW - 0.08, 0.05, 0.3); room.add(baseRight);
    const travPanel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.86, 0.035), travMat); travPanel.position.set(-0.45, 1.48, -2.16); travPanel.receiveShadow = true; room.add(travPanel);

    for (let i = 0; i < 12; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.94, 0.045), walnutMat);
      slat.position.set(-2.12 + i * 0.115, 1.49, -2.155); slat.castShadow = true; slat.receiveShadow = true; room.add(slat);
    }
    const wallLed = new THREE.Mesh(new THREE.BoxGeometry(0.018, 2.84, 0.015), ledWarmMat); wallLed.position.set(-1.33, 1.48, -2.16); room.add(wallLed);

    // Framed Serene Art + Rajavithi COE Copyright Plaque
    const artGrp = new THREE.Group();
    artGrp.add(new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.18, 0.94), brassMat));
    artGrp.add(new THREE.Mesh(new THREE.BoxGeometry(0.050, 1.12, 0.88), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.9 })));
    const artCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.98), new THREE.MeshStandardMaterial({ map: makeSereneArtTexture(), roughness: 0.78 }));
    artCanvas.rotation.y = -Math.PI / 2; artCanvas.position.x = -0.028; artGrp.add(artCanvas);
    artGrp.position.set(windowX + floorW - 0.09, 1.62, -0.35); room.add(artGrp);

    const plaqueGrp = new THREE.Group();
    plaqueGrp.add(new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.45, 0.026), brassMat));
    const plaqueFace = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 0.40), new THREE.MeshStandardMaterial({ map: makeRajavithiCopyrightPlaqueTexture(), roughness: 0.48, metalness: 0.04 }));
    plaqueFace.position.z = 0.0145; plaqueGrp.add(plaqueFace);
    plaqueGrp.position.set(-0.45, 1.66, -2.13); room.add(plaqueGrp);

    // Credenza Console + Vase + Books + Live Clock
    const credGrp = new THREE.Group();
    const credBody = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.68, 0.40), walnutMat); credBody.position.y = 0.48; credBody.castShadow = true; credBody.receiveShadow = true; credGrp.add(credBody);
    const credTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.032, 0.43), travMat); credTop.position.y = 0.836; credTop.receiveShadow = true; credGrp.add(credTop);
    const vase = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0), new THREE.Vector2(0.065, 0.01), new THREE.Vector2(0.09, 0.10), new THREE.Vector2(0.048, 0.22), new THREE.Vector2(0.056, 0.26)
    ], 18), new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.48 }));
    vase.position.set(-0.34, 0.85, 0.02); vase.castShadow = true; credGrp.add(vase);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x6f7c62, roughness: 0.72 });
    for (let s = 0; s < 5; s++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.34 + (s % 3) * 0.06, 6), stemMat);
      st.position.set(-0.34 + (s - 2) * 0.02, 1.12, 0.02 + ((s % 2) - 0.5) * 0.03);
      st.rotation.set((s % 3 - 1) * 0.14, 0, (s - 2) * 0.12); credGrp.add(st);
    }
    const book1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.18), new THREE.MeshStandardMaterial({ color: 0x2d4a4c, roughness: 0.78 }));
    book1.position.set(0.26, 0.868, 0.02); book1.rotation.y = 0.08; credGrp.add(book1);

    const clk = makeLiveClockTexture();
    bkkAnim.clockCtx = clk.ctx; bkkAnim.clockTex = clk.tex;
    drawLiveClock(clk.ctx, clk.tex, null);
    const clockBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.11, 0.045), bronzeMat);
    clockBody.position.set(-0.02, 0.905, -0.02); clockBody.rotation.y = 0.12;
    const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.095), new THREE.MeshBasicMaterial({ map: clk.tex }));
    clockFace.position.z = 0.024; clockBody.add(clockFace); credGrp.add(clockBody);
    credGrp.position.set(-0.45, 0, -1.94); room.add(credGrp);

    // Consultation Door
    const doorGrp = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b3129, roughness: 0.52 });
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.18, 0.06), new THREE.MeshStandardMaterial({ color: 0x8a6d52, roughness: 0.56 }));
    doorLeaf.position.set(0, 1.09, -0.01); doorLeaf.receiveShadow = true; doorGrp.add(doorLeaf);
    [-0.54, 0.54].forEach(function (dx) {
      const df = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.24, 0.16), frameMat); df.position.set(dx, 1.12, 0); doorGrp.add(df);
    });
    const dTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.16), frameMat); dTop.position.set(0, 2.24, 0); doorGrp.add(dTop);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.06), brassMat); handle.position.set(-0.36, 0.98, 0.05); doorGrp.add(handle);
    doorGrp.position.set(1.08, 0, -2.18); room.add(doorGrp);

    // Curtain Wall Window + Pleated Drapes + Dynamic Sunbeam
    const mullMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.36, metalness: 0.65 });
    const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 3.06), new THREE.MeshPhysicalMaterial({ color: 0xedf5ff, roughness: 0.05, clearcoat: 0.8, transparent: true, opacity: 0.08, depthWrite: false }));
    glassPane.rotation.y = Math.PI / 2; glassPane.position.set(windowX, 1.53, 0.3); room.add(glassPane);
    [-2.1, -0.45, 1.2, 2.85].forEach(function (zPos) {
      const vb = new THREE.Mesh(new THREE.BoxGeometry(0.085, 3.08, 0.075), mullMat); vb.position.set(windowX, 1.54, zPos); vb.castShadow = true; room.add(vb);
    });
    [0.04, 1.05, 3.04].forEach(function (yPos) {
      const hb = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 7.0), mullMat); hb.position.set(windowX, yPos, 0.3); room.add(hb);
    });
    const makePleatedDrape = function (w, col, op) {
      const geo = new THREE.PlaneGeometry(w, 2.98, 20, 4);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 26.0) * 0.036);
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.92, transparent: op < 1, opacity: op, side: THREE.DoubleSide }));
      m.rotation.y = Math.PI / 2; return m;
    };
    const sheerDrape = makePleatedDrape(0.95, 0xf6efe4, 0.62); sheerDrape.position.set(windowX + 0.09, 1.53, -1.68); room.add(sheerDrape);
    const linenDrape = makePleatedDrape(0.42, 0x8e7c69, 1.0); linenDrape.position.set(windowX + 0.14, 1.53, -1.96); room.add(linenDrape);

    const beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color(0xfff0d4) }, uOpacity: { value: 0.044 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader:
        'uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;\n' +
        'void main(){\n' +
        '  float s = max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265));\n' +
        '  float edge = pow(s, 1.85);\n' +
        '  float fade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));\n' +
        '  gl_FragColor = vec4(uColor, edge * fade * uOpacity);\n' +
        '}'
    });
    dayNight.beamMat = beamMat;
    const sunBeam = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.3), beamMat);
    sunBeam.position.set(-1.1, 1.55, 0.1); sunBeam.rotation.set(0.18, 0.45, -0.58); room.add(sunBeam);

    // Floor Lamp + Botanical Tree
    const lampGrp = new THREE.Group();
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.032, 24), travMat); lBase.position.y = 0.016; lampGrp.add(lBase);
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 1.62, 14), brassMat); lPole.position.y = 0.82; lampGrp.add(lPole);
    const lShadeMat = new THREE.MeshStandardMaterial({ color: 0xf7e7cc, emissive: new THREE.Color(0xffc985), emissiveIntensity: 0.72, roughness: 0.85, side: THREE.DoubleSide });
    dayNight.lampShadeMat = lShadeMat;
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.32, 28, 1, true), lShadeMat);
    lShade.position.y = 1.66; lampGrp.add(lShade); lampGrp.position.set(2.15, 0, -1.70); room.add(lampGrp);

    const realTree = buildBotanicalTree(brassMat);
    realTree.position.set(treeWorldPos.x, 0, treeWorldPos.z); room.add(realTree);

    // Stitched Leather Swivel Chair
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: leather.map, bumpMap: leather.bumpMap, bumpScale: 0.015, roughness: 0.50, metalness: 0.06 });
    const chairGrp = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.024, 0.038), brassMat);
      leg.position.set(0, 0.026, 0); leg.rotation.y = a; leg.castShadow = true; chairGrp.add(leg);
    }
    const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.0, 20), brassMat);
    stemMesh.position.y = 0.22; stemMesh.scale.y = 0.40; chairGrp.add(stemMesh);
    const seatGrp = new THREE.Group(); seatGrp.position.y = 0.44;
    const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.30, 0.085, 32), leatherMat);
    seatCushion.scale.set(1.06, 1.0, 1.08); seatCushion.position.set(0, -0.0425, 0.02); seatCushion.castShadow = true; seatCushion.receiveShadow = true; seatGrp.add(seatCushion);
    const backMat = leatherMat.clone(); backMat.side = THREE.DoubleSide;
    const backShell = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.33, 0.64, 28, 1, true, Math.PI * 0.62, Math.PI * 0.76), backMat);
    backShell.position.set(0, 0.27, -0.02); backShell.castShadow = true; seatGrp.add(backShell);
    const lumbar = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), leatherMat);
    lumbar.scale.set(1.24, 0.56, 0.40); lumbar.position.set(0, 0.16, -0.22); seatGrp.add(lumbar);
    chairGrp.add(seatGrp); room.add(chairGrp);
    chairRig.group = chairGrp; chairRig.seatGroup = seatGrp; chairRig.stemMesh = stemMesh;

    // Coffee Table + Tissue Box + Coffee Mug + Server + Steam
    const tableGrp = new THREE.Group();
    const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.030, 0.48), travMat); tTop.position.y = 0.485; tTop.castShadow = true; tTop.receiveShadow = true; tableGrp.add(tTop);
    const tShelf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.020, 0.40), walnutMat); tShelf.position.y = 0.18; tableGrp.add(tShelf);
    [[-0.37, -0.20], [0.37, -0.20], [-0.37, 0.20], [0.37, 0.20]].forEach(function (p) {
      const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.48, 12), brassMat); tl.position.set(p[0], 0.24, p[1]); tableGrp.add(tl);
    });
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.012, 24), brassMat); tray.position.set(-0.16, 0.506, 0.02); tableGrp.add(tray);
    const tBox = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.088, 0.115), new THREE.MeshStandardMaterial({ color: 0xe3dcd0, roughness: 0.72 }));
    tBox.position.set(0.20, 0.544, -0.02); tBox.rotation.y = -0.18; tBox.castShadow = true; tableGrp.add(tBox);
    const tPlume = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.085, 10), new THREE.MeshStandardMaterial({ color: 0xfcfcf9, roughness: 0.92, side: THREE.DoubleSide }));
    tPlume.position.set(0.20, 0.618, -0.02); tPlume.rotation.set(0.12, 0.3, 0.24); tableGrp.add(tPlume);

    const ceramicMat = new THREE.MeshPhysicalMaterial({ color: 0xf4eee6, roughness: 0.26, clearcoat: 0.55 });
    const coffeeLiqMat = new THREE.MeshPhysicalMaterial({ color: 0x3a2012, roughness: 0.14, clearcoat: 0.85 });
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.048, 0.010, 22), ceramicMat); saucer.position.set(-0.12, 0.517, 0.05); tableGrp.add(saucer);
    const coffeeMug = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.031, 0.076, 22), ceramicMat); coffeeMug.position.set(-0.12, 0.558, 0.05); coffeeMug.castShadow = true; tableGrp.add(coffeeMug);
    const coffeeTop = new THREE.Mesh(new THREE.CircleGeometry(0.036, 20), coffeeLiqMat); coffeeTop.rotation.x = -Math.PI / 2; coffeeTop.position.set(-0.12, 0.594, 0.05); tableGrp.add(coffeeTop);
    tableGrp.position.set(0.02, 0, 0.90); room.add(tableGrp);

    const steamGeo = new THREE.SphereGeometry(0.018, 8, 6);
    for (let i = 0; i < 4; i++) {
      const sm = new THREE.Mesh(steamGeo, new THREE.MeshBasicMaterial({ color: 0xfff5e8, transparent: true, opacity: 0.16, depthWrite: false }));
      sm.position.set(-0.10, 0.62, 0.95); sm.userData.phase = i * 0.25;
      room.add(sm); bkkAnim.steam.push(sm);
    }

    // --- 3. Exterior Victory Monument & Bangkok Skyline Panorama ---
    const vista = new THREE.Group();
    const vmX = bkkAnim.rbCenterX, vmZ = bkkAnim.rbCenterZ, gndY = -12.5;

    const dynSky = createDynamicSkyCanvas();
    dayNight.skyCtx = dynSky.ctx;
    dayNight.skyTex = dynSky.tex;
    vista.add(new THREE.Mesh(
      new THREE.SphereGeometry(175, 32, 20),
      new THREE.MeshBasicMaterial({ map: dynSky.tex, side: THREE.BackSide, fog: false })
    ));

    const clMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.42, depthWrite: false });
    dayNight.cloudMat = clMat;
    for (let i = 0; i < 9; i++) {
      const cl = new THREE.Group();
      for (let b = 0; b < 4; b++) {
        const pf = new THREE.Mesh(new THREE.SphereGeometry(2.8 + (b % 3) * 1.0, 10, 8), clMat);
        pf.scale.set(2.8, 0.45, 1.15); pf.position.set((b - 1.5) * 2.8, (b % 2) * 0.45, (b % 2) * 0.65); cl.add(pf);
      }
      cl.position.set(-68 - (i % 4) * 14, 16 + (i % 4) * 4.5, -42 + i * 10);
      cl.userData.speed = 0.16 + (i % 3) * 0.07;
      vista.add(cl); bkkAnim.clouds.push(cl);
    }

    const concMat = new THREE.MeshStandardMaterial({ color: 0x9c9890, roughness: 0.86 });
    const asphaltMat = new THREE.MeshStandardMaterial({ color: 0x3b4047, roughness: 0.90 });
    const stoneCreamMat = new THREE.MeshStandardMaterial({ map: makeMonumentStoneTexture(false), roughness: 0.72 });
    const stonePlaqueMat = new THREE.MeshStandardMaterial({ map: makeMonumentStoneTexture(true), roughness: 0.70 });
    const stoneDarkMat = new THREE.MeshStandardMaterial({ color: 0x7d7a72, roughness: 0.78 });
    const statueBronzeMat = new THREE.MeshStandardMaterial({ color: 0x464844, roughness: 0.44, metalness: 0.48 });
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x457c3a, roughness: 0.92 });
    const whiteFenceMat = new THREE.MeshStandardMaterial({ color: 0xedeae2, roughness: 0.56 });
    const darkTrim = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.48, metalness: 0.42 });

    const cityPlane = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.MeshStandardMaterial({ color: 0x5c6064, roughness: 0.95 }));
    cityPlane.rotation.x = -Math.PI / 2; cityPlane.position.set(-60, gndY - 0.12, 0); vista.add(cityPlane);
    const roadRing = new THREE.Mesh(new THREE.RingGeometry(12.2, 21.5, 48), asphaltMat);
    roadRing.rotation.x = -Math.PI / 2; roadRing.position.set(vmX, gndY + 0.02, vmZ); vista.add(roadRing);

    const monGrp = new THREE.Group(); monGrp.position.set(vmX, gndY, vmZ);
    const islandCurb = new THREE.Mesh(new THREE.CylinderGeometry(12.2, 12.4, 0.35, 42), concMat); islandCurb.position.y = 0.175; monGrp.add(islandCurb);
    const lawnDisc = new THREE.Mesh(new THREE.CylinderGeometry(11.6, 11.6, 0.38, 42), grassMat); lawnDisc.position.y = 0.20; monGrp.add(lawnDisc);
    const step1 = new THREE.Mesh(new THREE.CylinderGeometry(9.6, 10.2, 0.55, 32), stoneCreamMat); step1.position.y = 0.65; monGrp.add(step1);
    const lowerDrum = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 6.5, 3.0, 10), stonePlaqueMat); lowerDrum.position.y = 3.55; monGrp.add(lowerDrum);
    const midBase = new THREE.Mesh(new THREE.CylinderGeometry(4.7, 5.4, 1.95, 10), stoneCreamMat); midBase.position.y = 6.32; monGrp.add(midBase);
    const upperPedestal = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.8, 3.2, 10), stoneDarkMat); upperPedestal.position.y = 8.85; monGrp.add(upperPedestal);
    for (let st = 0; st < 5; st++) {
      const sa = (st / 5) * Math.PI * 2 + 0.15;
      const stGrp = new THREE.Group();
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.36, 1.85, 8), statueBronzeMat); torso.position.y = 1.45; stGrp.add(torso);
      const headSt = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), statueBronzeMat); headSt.position.y = 2.55; stGrp.add(headSt);
      stGrp.position.set(Math.cos(sa) * 3.85, 7.25, Math.sin(sa) * 3.85);
      monGrp.add(stGrp);
    }
    const obeliskCore = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 2.15, 19.5, 5), stoneDarkMat); obeliskCore.position.y = 20.1; monGrp.add(obeliskCore);
    for (let r = 0; r < 5; r++) {
      const ra = (r / 5) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.42, 19.2, 1.15), stoneCreamMat);
      rib.position.set(Math.cos(ra) * 1.12, 19.8, Math.sin(ra) * 1.12);
      rib.rotation.y = -ra + Math.PI * 0.5; rib.rotation.x = 0.068; monGrp.add(rib);
    }
    const obeliskTip = new THREE.Mesh(new THREE.ConeGeometry(0.74, 3.2, 5), stoneDarkMat); obeliskTip.position.y = 31.3; monGrp.add(obeliskTip);
    const monUplight = new THREE.PointLight(0xffd28a, 0, 54, 1.4); monUplight.position.set(0, 14, 7.5); monGrp.add(monUplight);
    dayNight.monUplight = monUplight;
    vista.add(monGrp);

    // BTS Viaduct & 2 Moving Trains
    const btsY = gndY + 6.9;
    const btsCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(vmX - 18, btsY, vmZ - 58),
      new THREE.Vector3(vmX - 24, btsY, vmZ - 26),
      new THREE.Vector3(vmX - 24, btsY, vmZ + 2),
      new THREE.Vector3(vmX - 17, btsY, vmZ + 28),
      new THREE.Vector3(vmX - 4, btsY, vmZ + 56)
    ]);
    bkkAnim.btsCurve = btsCurve;
    const btsBeam = new THREE.Mesh(new THREE.TubeGeometry(btsCurve, 44, 1.35, 6, false), concMat);
    btsBeam.scale.set(1.0, 0.42, 1.0); btsBeam.position.y = btsY * (1 - 0.42) - 0.45; vista.add(btsBeam);

    const buildBtsTrain = function () {
      const tr = new THREE.Group();
      const bW = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.30, metalness: 0.18 });
      const sB = new THREE.MeshStandardMaterial({ color: 0x164a8a, roughness: 0.38 });
      const sR = new THREE.MeshStandardMaterial({ color: 0xc93038, roughness: 0.38 });
      const wL = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 0.45, 0.62) });
      dayNight.btsWinMats.push(wL);
      for (let c = 0; c < 4; c++) {
        const car = new THREE.Group();
        const hull = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.48, 3.85), bW); hull.position.y = 0.74; car.add(hull);
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.16, 3.86), sB); b1.position.y = 0.42; car.add(b1);
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 3.86), sR); b2.position.y = 0.56; car.add(b2);
        const wb = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.48, 3.45), wL); wb.position.y = 0.96; car.add(wb);
        car.position.z = (c - 1.5) * 4.05; tr.add(car);
      }
      return tr;
    };
    bkkAnim.trainA = buildBtsTrain(); vista.add(bkkAnim.trainA);
    bkkAnim.trainB = buildBtsTrain(); vista.add(bkkAnim.trainB);

    // Roundabout Cars & Buses
    bkkAnim.rbCarsMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.15, 0.78, 2.35), new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.35, metalness: 0.45 }), 14);
    bkkAnim.rbBusesMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.55, 1.85, 5.20), new THREE.MeshStandardMaterial({ color: 0x1d5fd1, roughness: 0.38, metalness: 0.20 }), 4);
    for (let i = 0; i < 14; i++) bkkAnim.rbCarData.push({ angle: (i / 14) * Math.PI * 2, radius: 14.0 + (i % 3) * 2.1, speed: 0.11 + (i % 4) * 0.025 });
    for (let i = 0; i < 4; i++) bkkAnim.rbBusData.push({ angle: (i / 4) * Math.PI * 2 + 0.4, radius: 19.2, speed: 0.085 + (i % 2) * 0.015 });
    vista.add(bkkAnim.rbCarsMesh); vista.add(bkkAnim.rbBusesMesh);

    // Surrounding Bangkok Towers with Glowing Night Windows
    const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.18) });
    bkkAnim.beaconMats.push(beaconMat);
    const facadePool = [
      makeVictoryAreaBuildingTextures('#dce2e8', '#4f7494', 5, 14, 1),
      makeVictoryAreaBuildingTextures('#cfc8bc', '#3e5d78', 6, 16, 2),
      makeVictoryAreaBuildingTextures('#e2dfd9', '#4a6b8a', 4, 12, 3),
      makeVictoryAreaBuildingTextures('#b8c2cc', '#365068', 5, 18, 4)
    ].map(function (fx) {
      return new THREE.MeshStandardMaterial({
        map: fx.map, emissive: new THREE.Color(1, 0.94, 0.78), emissiveMap: fx.emissiveMap,
        emissiveIntensity: 0.35, roughnessMap: fx.roughnessMap, roughness: 0.46, metalness: 0.22
      });
    });
    dayNight.facadeMats = facadePool;

    [
      { x: -72, z: -26, w: 12, h: 36, d: 11, matIdx: 0, spire: true },
      { x: -76, z: -8,  w: 14, h: 28, d: 12, matIdx: 1 },
      { x: -74, z: 14,  w: 13, h: 38, d: 12, matIdx: 3, spire: true },
      { x: -64, z: 32,  w: 12, h: 30, d: 12, matIdx: 2 },
      { x: -58, z: -38, w: 13, h: 32, d: 11, matIdx: 2 },
      { x: -38, z: -42, w: 14, h: 22, d: 11, matIdx: 1 },
      { x: -34, z: 34,  w: 15, h: 24, d: 12, matIdx: 0 },
      { x: -86, z: 3,   w: 14, h: 44, d: 14, matIdx: 3, spire: true }
    ].forEach(function (t) {
      const bldg = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), facadePool[t.matIdx % facadePool.length]);
      const roofY = gndY + t.h;
      bldg.position.set(t.x, gndY + t.h * 0.5, t.z); vista.add(bldg);
      if (t.spire) {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 7.2, 8), darkTrim); sp.position.set(t.x, roofY + 3.6, t.z); vista.add(sp);
        const bc = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), beaconMat); bc.position.set(t.x, roofY + 7.3, t.z); vista.add(bc);
      }
    });

    // Adaptive Ultra Exterior Details (Skywalk, Street Lamps, Taxis & Baiyoke II)
    const ultraExteriorGroup = new THREE.Group();
    ultraExteriorGroup.visible = isUltraInitial;

    const skywalkY = gndY + 4.85;
    const skywalkDeck = new THREE.Mesh(new THREE.RingGeometry(21.4, 24.4, 42, 1, -Math.PI * 0.65, Math.PI * 1.42), concMat);
    skywalkDeck.rotation.x = -Math.PI / 2; skywalkDeck.position.set(vmX, skywalkY, vmZ); ultraExteriorGroup.add(skywalkDeck);
    const skywalkRoof = new THREE.Mesh(new THREE.RingGeometry(21.7, 24.1, 42, 1, -Math.PI * 0.65, Math.PI * 1.42), new THREE.MeshStandardMaterial({ color: 0xeaf0f6, roughness: 0.42, side: THREE.DoubleSide }));
    skywalkRoof.rotation.x = -Math.PI / 2; skywalkRoof.position.set(vmX, skywalkY + 2.65, vmZ); ultraExteriorGroup.add(skywalkRoof);

    const lampHeadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.65, 1.55, 1.25) });
    dayNight.streetLampMat = lampHeadMat;
    for (let lp = 0; lp < 12; lp++) {
      const la = (lp / 12) * Math.PI * 2;
      const lx = vmX + Math.cos(la) * 12.0, lz = vmZ + Math.sin(la) * 12.0;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 5.4, 6), darkTrim); pole.position.set(lx, gndY + 2.7, lz); ultraExteriorGroup.add(pole);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.22), lampHeadMat); head.position.set(lx + Math.cos(la) * 0.35, gndY + 5.35, lz + Math.sin(la) * 0.35); head.rotation.y = -la; ultraExteriorGroup.add(head);
    }

    bkkAnim.rbTaxisMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.12, 0.82, 2.28), new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.34, metalness: 0.28 }), 8);
    for (let ti = 0; ti < 8; ti++) bkkAnim.rbTaxiData.push({ angle: (ti / 8) * Math.PI * 2 + 0.22, radius: 15.2 + (ti % 2) * 2.4, speed: 0.125 + (ti % 3) * 0.02 });
    ultraExteriorGroup.add(bkkAnim.rbTaxisMesh);

    const baiyokeGrp = new THREE.Group();
    const byTex = makeVictoryAreaBuildingTextures('#c4cdd6', '#3d5872', 6, 22, 19);
    const byMat = new THREE.MeshStandardMaterial({ map: byTex.map, emissive: new THREE.Color(1, 0.94, 0.78), emissiveMap: byTex.emissiveMap, emissiveIntensity: 0.35, roughness: 0.45, metalness: 0.28 });
    dayNight.baiyokeMat = byMat;
    const byTower = new THREE.Mesh(new THREE.BoxGeometry(11.5, 58, 11.5), byMat); byTower.position.y = 29; baiyokeGrp.add(byTower);
    const byDeck = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.2, 3.2, 16), darkTrim); byDeck.position.y = 59.5; baiyokeGrp.add(byDeck);
    const byMast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.52, 14.5, 8), darkTrim); byMast.position.y = 68.0; baiyokeGrp.add(byMast);
    const byBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 8), beaconMat); byBeacon.position.y = 75.3; baiyokeGrp.add(byBeacon);
    baiyokeGrp.position.set(-108, gndY, 18);
    ultraExteriorGroup.add(baiyokeGrp);

    vista.add(ultraExteriorGroup);
    room.add(vista);
    scene.add(room);

    // --- 4. Real-Time 24-Hour Atmosphere Controller ---
    function getEffectiveHourFloat(timeOverrideHour) {
      if (typeof timeOverrideHour === 'number' && Number.isFinite(timeOverrideHour)) {
        return ((timeOverrideHour % 24) + 24) % 24;
      }
      const now = new Date();
      return now.getHours() + now.getMinutes() / 60;
    }

    function applyTimeOfDayAtmosphere(hourFloat) {
      const h = ((hourFloat % 24) + 24) % 24;
      let dayAmt = 0;
      if (h >= 7.5 && h <= 16.5) dayAmt = 1.0;
      else if (h > 5.4 && h < 7.5) dayAmt = (h - 5.4) / 2.1;
      else if (h > 16.5 && h < 19.2) dayAmt = 1.0 - (h - 16.5) / 2.7;
      dayAmt = THREE.MathUtils.clamp(dayAmt, 0, 1);
      const nightAmt = 1.0 - dayAmt;
      const sunriseAmt = Math.max(0, 1.0 - Math.abs(h - 6.4) / 1.35);
      const sunsetAmt = Math.max(0, 1.0 - Math.abs(h - 17.7) / 1.45);
      const goldenAmt = Math.min(1.0, Math.max(sunriseAmt, sunsetAmt));

      drawDynamicBangkokSky(dayNight.skyCtx, dayNight.skyTex, h);

      const bgCol = new THREE.Color().setHex(0x8db8e2).lerp(new THREE.Color(0xc97b5d), goldenAmt * 0.65).lerp(new THREE.Color(0x091326), nightAmt);
      scene.background.copy(bgCol);
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.42 + dayAmt * 0.44;

      const sunProg = THREE.MathUtils.clamp((h - 6.0) / 12.2, 0, 1);
      lights.sunLight.position.set(-5.2, 1.7 + Math.sin(sunProg * Math.PI) * 2.6, 3.2 - sunProg * 2.8);
      lights.sunLight.color.setHex(0xfff1dc).lerp(new THREE.Color(0xff9e5e), goldenAmt * 0.85).lerp(new THREE.Color(0x6b93c9), nightAmt);
      lights.sunLight.intensity = 0.24 + dayAmt * 1.54;

      lights.skyFill.color.setHex(0xd2e7ff).lerp(new THREE.Color(0xffb584), goldenAmt * 0.55).lerp(new THREE.Color(0x3a5480), nightAmt);
      lights.skyFill.intensity = 0.16 + dayAmt * 0.42;

      lights.hemiLight.color.setHex(0xf3f7fc).lerp(new THREE.Color(0xffe0c4), goldenAmt * 0.45).lerp(new THREE.Color(0x3c5070), nightAmt);
      lights.hemiLight.groundColor.setHex(0x5c4c3c).lerp(new THREE.Color(0x2a221c), nightAmt * 0.6);
      lights.hemiLight.intensity = 0.34 + dayAmt * 0.22;

      lights.roomFill.intensity = 0.38 + nightAmt * 0.36;
      lights.rimLight.color.setHex(0xffe4bc).lerp(new THREE.Color(0xffc98a), nightAmt * 0.5);
      lights.rimLight.intensity = 0.52 + nightAmt * 0.28;
      lights.lampLight.intensity = 1.25 + nightAmt * 1.45;
      lights.artSpot.intensity = 0.80 + nightAmt * 0.72;
      renderer.toneMappingExposure = 1.04 - nightAmt * 0.08;

      if (dayNight.lampShadeMat) dayNight.lampShadeMat.emissiveIntensity = 0.55 + nightAmt * 1.15;
      if (dayNight.beamMat) {
        dayNight.beamMat.uniforms.uOpacity.value = Math.max(0, dayAmt * 0.044 + goldenAmt * 0.022);
        dayNight.beamMat.uniforms.uColor.value.setHex(0xfff0d4).lerp(new THREE.Color(0xffb36b), goldenAmt * 0.8);
      }
      if (dayNight.cloudMat) {
        dayNight.cloudMat.color.setHex(0xffffff).lerp(new THREE.Color(0xffbfa0), goldenAmt * 0.65).lerp(new THREE.Color(0x24334d), nightAmt);
        dayNight.cloudMat.opacity = 0.18 + dayAmt * 0.26;
      }
      const bldgEmissive = 0.18 + goldenAmt * 0.75 + nightAmt * 2.15;
      for (let fi = 0; fi < dayNight.facadeMats.length; fi++) dayNight.facadeMats[fi].emissiveIntensity = bldgEmissive;
      if (dayNight.baiyokeMat) dayNight.baiyokeMat.emissiveIntensity = 0.22 + goldenAmt * 0.80 + nightAmt * 2.25;
      for (let bi = 0; bi < dayNight.btsWinMats.length; bi++) {
        dayNight.btsWinMats[bi].color.setRGB(0.32 + nightAmt * 1.25, 0.45 + nightAmt * 1.05, 0.62 + nightAmt * 0.60);
      }
      if (dayNight.streetLampMat) {
        const lpBoost = 0.85 + nightAmt * 2.1;
        dayNight.streetLampMat.color.setRGB(1.4 * lpBoost, 1.22 * lpBoost, 0.88 * lpBoost);
      }
      if (dayNight.monUplight) dayNight.monUplight.intensity = nightAmt * 28.0 + goldenAmt * 6.0;
    }

    const carDum = new THREE.Object3D();
    const tmpBtsPos = new THREE.Vector3(), tmpBtsTan = new THREE.Vector3();

    function updateEnvironment(dt, t, timeOverrideHour) {
      for (let i = 0; i < treeLeafPivots.length; i++) {
        const pv = treeLeafPivots[i];
        pv.rotation.x = pv.userData.baseX + Math.sin(t * 1.15 + pv.userData.phase) * 0.018;
        pv.rotation.z = pv.userData.baseZ + Math.cos(t * 0.92 + pv.userData.phase * 1.3) * 0.015;
      }

      const effHr = getEffectiveHourFloat(timeOverrideHour);
      const curMinKey = typeof timeOverrideHour === 'number'
        ? ('sim_' + timeOverrideHour.toFixed(2))
        : ('real_' + new Date().getHours() + '_' + new Date().getMinutes());
      if (curMinKey !== dayNight.lastAppliedMinuteKey) {
        dayNight.lastAppliedMinuteKey = curMinKey;
        if (bkkAnim.clockCtx && bkkAnim.clockTex) drawLiveClock(bkkAnim.clockCtx, bkkAnim.clockTex, timeOverrideHour);
        applyTimeOfDayAtmosphere(effHr);
      }

      for (let i = 0; i < bkkAnim.steam.length; i++) {
        const st = bkkAnim.steam[i], ph = (t * 0.55 + st.userData.phase) % 1.0;
        st.position.y = 0.64 + ph * 0.14; st.position.x = -0.10 + Math.sin(t * 2 + st.userData.phase) * 0.012;
        st.scale.setScalar(0.75 + ph * 0.9); st.material.opacity = Math.sin(ph * Math.PI) * 0.16;
      }

      if (bkkAnim.btsCurve && bkkAnim.trainA && bkkAnim.trainB) {
        bkkAnim.trainAU = (bkkAnim.trainAU + dt * 0.042) % 1.0;
        bkkAnim.btsCurve.getPointAt(bkkAnim.trainAU, tmpBtsPos);
        bkkAnim.btsCurve.getTangentAt(bkkAnim.trainAU, tmpBtsTan);
        bkkAnim.trainA.position.set(tmpBtsPos.x + 0.72, tmpBtsPos.y + 0.12, tmpBtsPos.z);
        bkkAnim.trainA.rotation.y = Math.atan2(tmpBtsTan.x, tmpBtsTan.z);

        bkkAnim.trainBU = (bkkAnim.trainBU - dt * 0.036 + 1.0) % 1.0;
        bkkAnim.btsCurve.getPointAt(bkkAnim.trainBU, tmpBtsPos);
        bkkAnim.btsCurve.getTangentAt(bkkAnim.trainBU, tmpBtsTan);
        bkkAnim.trainB.position.set(tmpBtsPos.x - 0.72, tmpBtsPos.y + 0.12, tmpBtsPos.z);
        bkkAnim.trainB.rotation.y = Math.atan2(-tmpBtsTan.x, -tmpBtsTan.z);
      }

      if (bkkAnim.rbCarsMesh && bkkAnim.rbCarData.length) {
        for (let i = 0; i < bkkAnim.rbCarData.length; i++) {
          const cd = bkkAnim.rbCarData[i];
          cd.angle = (cd.angle + dt * cd.speed) % (Math.PI * 2);
          carDum.position.set(bkkAnim.rbCenterX + Math.cos(cd.angle) * cd.radius, bkkAnim.rbRoadY, bkkAnim.rbCenterZ + Math.sin(cd.angle) * cd.radius);
          carDum.rotation.set(0, -cd.angle, 0); carDum.scale.set(1, 1, 1); carDum.updateMatrix();
          bkkAnim.rbCarsMesh.setMatrixAt(i, carDum.matrix);
        }
        bkkAnim.rbCarsMesh.instanceMatrix.needsUpdate = true;
      }
      if (bkkAnim.rbBusesMesh && bkkAnim.rbBusData.length) {
        for (let i = 0; i < bkkAnim.rbBusData.length; i++) {
          const bd = bkkAnim.rbBusData[i];
          bd.angle = (bd.angle + dt * bd.speed) % (Math.PI * 2);
          carDum.position.set(bkkAnim.rbCenterX + Math.cos(bd.angle) * bd.radius, bkkAnim.rbRoadY + 0.54, bkkAnim.rbCenterZ + Math.sin(bd.angle) * bd.radius);
          carDum.rotation.set(0, -bd.angle, 0); carDum.scale.set(1, 1, 1); carDum.updateMatrix();
          bkkAnim.rbBusesMesh.setMatrixAt(i, carDum.matrix);
        }
        bkkAnim.rbBusesMesh.instanceMatrix.needsUpdate = true;
      }
      if (ultraExteriorGroup.visible && bkkAnim.rbTaxisMesh && bkkAnim.rbTaxiData.length) {
        for (let i = 0; i < bkkAnim.rbTaxiData.length; i++) {
          const td = bkkAnim.rbTaxiData[i];
          td.angle = (td.angle + dt * td.speed) % (Math.PI * 2);
          carDum.position.set(bkkAnim.rbCenterX + Math.cos(td.angle) * td.radius, bkkAnim.rbRoadY + 0.02, bkkAnim.rbCenterZ + Math.sin(td.angle) * td.radius);
          carDum.rotation.set(0, -td.angle, 0); carDum.scale.set(1, 1, 1); carDum.updateMatrix();
          bkkAnim.rbTaxisMesh.setMatrixAt(i, carDum.matrix);
        }
        bkkAnim.rbTaxisMesh.instanceMatrix.needsUpdate = true;
      }
      for (let i = 0; i < bkkAnim.beaconMats.length; i++) {
        const p = Math.sin(t * 2.8 + i) > 0.1 ? 2.2 : 0.25;
        bkkAnim.beaconMats[i].color.setRGB(p, 0.18 * (p / 2.2), 0.14 * (p / 2.2));
      }
      for (let i = 0; i < bkkAnim.clouds.length; i++) {
        const cl = bkkAnim.clouds[i]; cl.position.z += dt * (cl.userData.speed || 0.2); if (cl.position.z > 62) cl.position.z = -62;
      }
    }

    // Apply initial real-time atmosphere immediately on mount
    applyTimeOfDayAtmosphere(getEffectiveHourFloat(opts.timeOverrideHour));

    return {
      chairRig: chairRig,
      propTargets: propTargets,
      treeWorldPos: treeWorldPos,
      setUltraVisible: function (vis) { ultraExteriorGroup.visible = Boolean(vis); },
      forceRefreshTime: function (overrideHour) {
        dayNight.lastAppliedMinuteKey = '';
        const hNow = getEffectiveHourFloat(overrideHour);
        applyTimeOfDayAtmosphere(hNow);
        if (bkkAnim.clockCtx && bkkAnim.clockTex) drawLiveClock(bkkAnim.clockCtx, bkkAnim.clockTex, overrideHour);
      },
      update: updateEnvironment
    };
  }

  global.RJCLOUD_SKILLLAB_ENV = {
    version: ENV_VERSION,
    buildConsultationRoomAndVista: buildConsultationRoomAndVista
  };
})(typeof window !== 'undefined' ? window : globalThis);
