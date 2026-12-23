/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * ORGAN CLOUD 2.0 — AI SKILL LAB 3D CINEMATIC ARCHVIZ & 24H BANGKOK ENVIRONMENT
 * ----------------------------------------------------------------------------
 * File   : skilllab-room-env.js (Full Standalone Build • v2027.369)
 * Export : window.RJCLOUD_SKILLLAB_ENV
 * Role   : Complete Cinematic ArchViz 3D interior & exterior builder (0 MB extra assets):
 *          1. Official Rajavithi Hospital Emblem on Wall Plaque (Live Cloudinary Load)
 *          2. Zero Z-Fighting Travertine & Walnut Slats, Unobstructed Frosted Door Glass,
 *             Borderless Feathered IES Wall-Wash, & Soft Wispy Coffee Steam
 *          3. Organic Beveled Furniture (Pebble Travertine Table, Credenza,
 *             Ceramic Tissue Box, Bouclé Accent Chair, Stitched Leather Swivel Chair)
 *          4. Multi-Depth Bangkok Skyline, Victory Monument, Moving BTS Trains,
 *             Roundabout Traffic & Baiyoke II with 24-Hour Real-Time Lighting Sync
 *          5. Animated Rain-on-Glass Shader (Clear / Rainy Bangkok)
 *          6. 3-Way Hero Angled Smartphone Cradle (Unobstructed Left-Table Placement
 *             with Glowing "คุณแม่มาลี • Speakerphone" Screen & Dual Acoustic Waves)
 * ============================================================================
 */
(function (global) {
  'use strict';

  const ENV_VERSION = '2027.369-threeway-phone-cradle-archviz';
  const RAJAVITHI_LOGO_URL = 'https://res.cloudinary.com/djwclucoz/image/upload/v1796870258/loko-rachw-th-s-chmph_krpflo.png';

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
    const treeWorldPos = new THREE.Vector3(-1.68, 1.02, -1.36);

    // Calibrated world prop anchors matching the uncluttered 3-way coffee table layout
    const propTargets = {
      tissuePos: new THREE.Vector3(0.30, 0.60, 0.80),
      coffeePos: new THREE.Vector3(0.10, 0.58, 1.02),
      waterPos: new THREE.Vector3(0.10, 0.58, 1.02),
      phonePos: new THREE.Vector3(-0.22, 0.585, 0.86)
    };

    const phoneRig = {
      group: null,
      basePos: null,
      baseRotY: 0.42,
      screenMat: null,
      ringMat: null,
      ringMesh: null,
      waveMat: null,
      waveMesh: null,
      tableLight: null,
      callActive: false,
      ringing: false
    };

    const weatherState = {
      mode: opts.initialWeather === 'rain' ? 'rain' : 'clear',
      rainAmount: opts.initialWeather === 'rain' ? 1.0 : 0.0,
      targetRain: opts.initialWeather === 'rain' ? 1.0 : 0.0,
      rainUniforms: null,
      rainGlassMesh: null
    };
    const goboRig = {
      mats: [],
      meshes: []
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
      sheerDrape: null,
      clockCtx: null,
      clockTex: null
    };

    const dayNight = {
      skyCtx: null,
      skyTex: null,
      cloudMat: null,
      beamMats: [],
      lampShadeMat: null,
      iesWashMats: [],
      horizonMistMat: null,
      distantSkylineMat: null,
      facadeMats: [],
      baiyokeMat: null,
      btsWinMats: [],
      streetLampMat: null,
      monUplight: null,
      dayAmt: 1.0,
      goldenAmt: 0.0,
      nightAmt: 0.0,
      baseSunIntensity: 1.72,
      lastAppliedMinuteKey: ''
    };

    // =========================================================================
    // 1. ORGANIC BEVELED GEOMETRY & CONTACT AO / IES / STEAM / GOBO HELPERS
    // =========================================================================
    function createRoundedRectShape(width, depth, radius) {
      const s = new THREE.Shape();
      const hw = width * 0.5, hd = depth * 0.5;
      const r = Math.min(radius, hw * 0.95, hd * 0.95);
      s.moveTo(-hw + r, -hd);
      s.lineTo(hw - r, -hd);
      s.quadraticCurveTo(hw, -hd, hw, -hd + r);
      s.lineTo(hw, hd - r);
      s.quadraticCurveTo(hw, hd, hw - r, hd);
      s.lineTo(-hw + r, hd);
      s.quadraticCurveTo(-hw, hd, -hw, hd - r);
      s.lineTo(-hw, -hd + r);
      s.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
      return s;
    }

    function createBeveledSlabGeo(width, height, depth, cornerRadius, bevelSize) {
      const b = Math.min(bevelSize || 0.012, height * 0.42);
      const coreH = Math.max(0.002, height - b * 2);
      const shape = createRoundedRectShape(Math.max(0.02, width - b * 2), Math.max(0.02, depth - b * 2), cornerRadius || 0.04);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: coreH,
        bevelEnabled: true,
        bevelThickness: b,
        bevelSize: b,
        bevelSegments: 3,
        curveSegments: 10
      });
      geo.rotateX(-Math.PI / 2);
      geo.center();
      geo.computeVertexNormals();
      return geo;
    }

    function makeContactShadowTexture() {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const g = c.getContext('2d');
      const gr = g.createRadialGradient(128, 128, 12, 128, 128, 124);
      gr.addColorStop(0.00, 'rgba(18, 12, 8, 0.58)');
      gr.addColorStop(0.45, 'rgba(18, 12, 8, 0.30)');
      gr.addColorStop(0.78, 'rgba(18, 12, 8, 0.08)');
      gr.addColorStop(1.00, 'rgba(18, 12, 8, 0.00)');
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      return new THREE.CanvasTexture(c);
    }

    function makeLinearAoTexture() {
      const c = document.createElement('canvas'); c.width = 64; c.height = 128;
      const g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, 128);
      gr.addColorStop(0.0, 'rgba(20, 14, 10, 0.36)');
      gr.addColorStop(0.35, 'rgba(20, 14, 10, 0.12)');
      gr.addColorStop(1.0, 'rgba(20, 14, 10, 0.00)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 128);
      return new THREE.CanvasTexture(c);
    }

    function makeIesWallWashTexture() {
      const c = document.createElement('canvas'); c.width = 256; c.height = 512;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 256, 512);

      const upG = g.createRadialGradient(128, 224, 6, 128, 152, 114);
      upG.addColorStop(0.0, 'rgba(255, 226, 178, 0.80)');
      upG.addColorStop(0.45, 'rgba(255, 206, 140, 0.30)');
      upG.addColorStop(0.85, 'rgba(255, 196, 120, 0.05)');
      upG.addColorStop(1.0, 'rgba(255, 196, 120, 0.0)');
      g.fillStyle = upG; g.fillRect(0, 0, 256, 300);

      const dnG = g.createRadialGradient(128, 278, 8, 128, 360, 116);
      dnG.addColorStop(0.0, 'rgba(255, 218, 162, 0.64)');
      dnG.addColorStop(0.48, 'rgba(255, 198, 128, 0.22)');
      dnG.addColorStop(0.85, 'rgba(255, 188, 110, 0.04)');
      dnG.addColorStop(1.0, 'rgba(255, 188, 110, 0.0)');
      g.fillStyle = dnG; g.fillRect(0, 220, 256, 292);

      g.globalCompositeOperation = 'destination-in';
      const edgeMask = g.createRadialGradient(128, 256, 20, 128, 256, 122);
      edgeMask.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
      edgeMask.addColorStop(0.72, 'rgba(255, 255, 255, 0.78)');
      edgeMask.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
      g.save();
      g.translate(128, 256);
      g.scale(1.0, 1.95);
      g.translate(-128, -256);
      g.fillStyle = edgeMask;
      g.fillRect(0, 0, 256, 512);
      g.restore();
      g.globalCompositeOperation = 'source-over';

      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeSoftSteamTexture() {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 128, 128);
      const s1 = g.createRadialGradient(64, 64, 4, 64, 64, 58);
      s1.addColorStop(0.0, 'rgba(255, 248, 238, 0.52)');
      s1.addColorStop(0.45, 'rgba(255, 245, 232, 0.18)');
      s1.addColorStop(1.0, 'rgba(255, 245, 232, 0.0)');
      g.fillStyle = s1;
      g.beginPath(); g.arc(64, 64, 58, 0, Math.PI * 2); g.fill();
      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    function makeFoliageGoboTexture() {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 512, 512);

      const paneGrad = g.createRadialGradient(256, 256, 20, 256, 256, 215);
      paneGrad.addColorStop(0.00, 'rgba(255, 240, 212, 0.65)');
      paneGrad.addColorStop(0.55, 'rgba(255, 224, 178, 0.26)');
      paneGrad.addColorStop(1.00, 'rgba(255, 210, 155, 0.00)');
      g.fillStyle = paneGrad;
      g.fillRect(0, 0, 512, 512);

      g.globalCompositeOperation = 'destination-out';
      g.fillStyle = 'rgba(0, 0, 0, 0.58)';
      g.fillRect(244, 0, 22, 512);
      g.fillRect(0, 238, 512, 20);

      const leaves = [
        [135, 148, 72, 34, -0.45],
        [192, 195, 64, 30, 0.35],
        [108, 272, 78, 36, -0.22],
        [332, 154, 68, 32, 0.52],
        [365, 290, 74, 34, -0.58],
        [278, 355, 66, 30, 0.24],
        [168, 370, 70, 32, 0.42]
      ];
      for (let i = 0; i < leaves.length; i++) {
        const lf = leaves[i];
        g.save();
        g.translate(lf[0], lf[1]);
        g.rotate(lf[4]);
        const lg = g.createRadialGradient(0, 0, 4, 0, 0, lf[2]);
        lg.addColorStop(0.0, 'rgba(0, 0, 0, 0.85)');
        lg.addColorStop(0.65, 'rgba(0, 0, 0, 0.48)');
        lg.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
        g.fillStyle = lg;
        g.scale(1.0, lf[3] / lf[2]);
        g.beginPath();
        g.arc(0, 0, lf[2], 0, Math.PI * 2);
        g.fill();
        g.restore();
      }
      g.globalCompositeOperation = 'source-over';
      const tx = new THREE.CanvasTexture(c);
      tx.colorSpace = THREE.SRGBColorSpace;
      return tx;
    }

    const contactAoTex = makeContactShadowTexture();
    const linearAoTex = makeLinearAoTexture();
    const iesWashTex = makeIesWallWashTexture();
    const softSteamTex = makeSoftSteamTexture();
    const foliageGoboTex = makeFoliageGoboTexture();

    function addContactShadow(parent, x, z, w, d, opacity, yPos) {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ map: contactAoTex, transparent: true, opacity: opacity || 0.55, depthWrite: false })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, yPos !== undefined ? yPos : 0.004, z);
      parent.add(m);
      return m;
    }

    // =========================================================================
    // 2. PROCEDURAL PBR TEXTURES (OAK, VENETIAN PLASTER, TRAVERTINE, LEATHER, BOUCLÉ)
    // =========================================================================
    function makeOakFloorTextures() {
      const w = 1024, h = 1024;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cR = document.createElement('canvas'); cR.width = w; cR.height = h; const rCtx = cR.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#8b6a4b'; ctx.fillRect(0, 0, w, h);
      rCtx.fillStyle = '#787878'; rCtx.fillRect(0, 0, w, h);
      bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      const planks = 8, ph = h / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph, tone = (i % 3) * 7 - 7;
        ctx.fillStyle = 'rgb(' + (138 + tone) + ',' + (104 + tone) + ',' + (74 + tone) + ')';
        ctx.fillRect(0, y, w, ph - 2);
        for (let s = 0; s < 55; s++) {
          const gy = y + Math.random() * (ph - 4);
          ctx.fillStyle = s % 2 === 0 ? 'rgba(66,44,24,0.14)' : 'rgba(196,158,118,0.11)';
          ctx.fillRect(0, gy, w, 1 + Math.random() * 2.5);
          bCtx.fillStyle = s % 2 === 0 ? 'rgba(104,104,104,0.22)' : 'rgba(154,154,154,0.22)';
          bCtx.fillRect(0, gy, w, 1.5);
        }
        ctx.fillStyle = 'rgba(38,24,14,0.52)'; ctx.fillRect(0, y + ph - 2, w, 2);
        bCtx.fillStyle = '#242424'; bCtx.fillRect(0, y + ph - 2, w, 2);
        rCtx.fillStyle = '#d4d4d4'; rCtx.fillRect(0, y + ph - 2, w, 2);
        const jx = ((i * 331 + 170) % (w - 120)) + 60;
        ctx.fillStyle = 'rgba(38,24,14,0.44)'; ctx.fillRect(jx, y, 2, ph);
        bCtx.fillStyle = '#2c2c2c'; bCtx.fillRect(jx, y, 2, ph);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4); map.anisotropy = maxAniso;
      const roughnessMap = new THREE.CanvasTexture(cR); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(4, 4); roughnessMap.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(4, 4); bumpMap.anisotropy = maxAniso;
      return { map: map, roughnessMap: roughnessMap, bumpMap: bumpMap };
    }

    function makeWarmPlasterTextures() {
      const w = 512, h = 512;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      const cR = document.createElement('canvas'); cR.width = w; cR.height = h; const rCtx = cR.getContext('2d');
      ctx.fillStyle = '#a39586'; ctx.fillRect(0, 0, w, h);
      bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      rCtx.fillStyle = '#d4d4d4'; rCtx.fillRect(0, 0, w, h);
      for (let i = 0; i < 110; i++) {
        const x = Math.random() * w, y = Math.random() * h, rad = 28 + Math.random() * 88;
        const light = i % 2 === 0;
        const gr = ctx.createRadialGradient(x, y, 4, x, y, rad);
        gr.addColorStop(0, light ? 'rgba(214,202,188,0.16)' : 'rgba(118,104,90,0.14)');
        gr.addColorStop(1, 'rgba(160,148,134,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();

        const bgr = bCtx.createRadialGradient(x, y, 4, x, y, rad);
        bgr.addColorStop(0, light ? 'rgba(155,155,155,0.22)' : 'rgba(100,100,100,0.22)');
        bgr.addColorStop(1, 'rgba(128,128,128,0)');
        bCtx.fillStyle = bgr; bCtx.beginPath(); bCtx.arc(x, y, rad, 0, Math.PI * 2); bCtx.fill();

        const rgr = rCtx.createRadialGradient(x, y, 4, x, y, rad);
        rgr.addColorStop(0, light ? 'rgba(195,195,195,0.28)' : 'rgba(235,235,235,0.28)');
        rgr.addColorStop(1, 'rgba(212,212,212,0)');
        rCtx.fillStyle = rgr; rCtx.beginPath(); rCtx.arc(x, y, rad, 0, Math.PI * 2); rCtx.fill();
      }
      for (let p = 0; p < 2200; p++) {
        const px = Math.random() * w, py = Math.random() * h;
        ctx.fillStyle = p % 2 === 0 ? 'rgba(255,248,238,0.06)' : 'rgba(72,60,48,0.06)';
        ctx.fillRect(px, py, 2, 2);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 2); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 2);
      const roughnessMap = new THREE.CanvasTexture(cR); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(3, 2);
      return { map: map, bumpMap: bumpMap, roughnessMap: roughnessMap };
    }

    function makeTravertineTextures() {
      const w = 1024, h = 1024;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#d6ccbc'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let i = 0; i < 200; i++) {
        const y = Math.random() * h, th = 2 + Math.random() * 14;
        ctx.fillStyle = i % 3 === 0 ? 'rgba(155,140,122,0.20)' : 'rgba(242,236,226,0.26)'; ctx.fillRect(0, y, w, th);
        bCtx.fillStyle = i % 3 === 0 ? 'rgba(92,92,92,0.24)' : 'rgba(164,164,164,0.20)'; bCtx.fillRect(0, y, w, th * 0.7);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2, 2); bumpMap.anisotropy = maxAniso;
      return { map: map, bumpMap: bumpMap };
    }

    function makeHerringboneRugTextures() {
      const w = 512, h = 512;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#c5baab'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        for (let x = 0; x < w; x += 8) {
          const alt = (((x / 8) + (y / 8)) % 2 === 0);
          ctx.fillStyle = alt ? 'rgba(232,224,212,0.42)' : 'rgba(142,130,116,0.32)'; ctx.fillRect(x, y, 7, 4);
          bCtx.fillStyle = alt ? '#bababa' : '#565656'; bCtx.fillRect(x, y, 7, 4);
        }
      }
      ctx.strokeStyle = 'rgba(108,94,78,0.32)'; ctx.lineWidth = 10; ctx.strokeRect(20, 20, w - 40, h - 40);
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 3); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 3); bumpMap.anisotropy = maxAniso;
      return { map: map, bumpMap: bumpMap };
    }

    function makeStitchedLeatherTextures() {
      const w = 512, h = 512;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#5c4234'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4800; i++) {
        const x = Math.random() * w, y = Math.random() * h, r = 1.2 + Math.random() * 2.4, v = Math.random() > 0.5;
        ctx.fillStyle = v ? 'rgba(132,98,78,0.16)' : 'rgba(38,24,16,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        bCtx.fillStyle = v ? 'rgba(212,212,212,0.28)' : 'rgba(56,56,56,0.28)'; bCtx.beginPath(); bCtx.arc(x, y, r, 0, Math.PI * 2); bCtx.fill();
      }
      for (let sx = 64; sx < w; sx += 128) {
        ctx.fillStyle = 'rgba(34,20,14,0.48)'; ctx.fillRect(sx - 1.5, 0, 3, h);
        bCtx.fillStyle = '#242424'; bCtx.fillRect(sx - 2, 0, 4, h);
        ctx.fillStyle = 'rgba(208,178,144,0.48)';
        for (let sy = 6; sy < h; sy += 18) ctx.fillRect(sx + 6, sy, 2, 9);
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2.5, 2.5); map.anisotropy = maxAniso;
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2.5, 2.5); bumpMap.anisotropy = maxAniso;
      return { map: map, bumpMap: bumpMap };
    }

    function makeBoucleTextures() {
      const w = 256, h = 256;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
      ctx.fillStyle = '#dfd7cb'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
      for (let i = 0; i < 3600; i++) {
        const x = Math.random() * w, y = Math.random() * h, r = 1.0 + Math.random() * 2.2, lt = Math.random() > 0.45;
        ctx.fillStyle = lt ? 'rgba(248,244,236,0.42)' : 'rgba(166,154,138,0.34)';
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        bCtx.fillStyle = lt ? '#dcdcdc' : '#4a4a4a';
        bCtx.beginPath(); bCtx.arc(x, y, r, 0, Math.PI * 2); bCtx.fill();
      }
      const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4);
      const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(4, 4);
      return { map: map, bumpMap: bumpMap };
    }

    function makeSereneArtTexture() {
      const c = document.createElement('canvas'); c.width = 512; c.height = 640; const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 512, 640);
      g.addColorStop(0, '#efe8dc'); g.addColorStop(0.55, '#e2d7c5'); g.addColorStop(1, '#ccbba3');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 640);
      const sun = ctx.createRadialGradient(310, 210, 8, 310, 210, 96);
      sun.addColorStop(0, 'rgba(222,182,110,0.88)'); sun.addColorStop(1, 'rgba(222,182,110,0)');
      ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(310, 210, 96, 0, Math.PI * 2); ctx.fill();
      const hill = function (yBase, amp, col) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 640);
        for (let x = 0; x <= 512; x += 14) ctx.lineTo(x, yBase + Math.sin(x * 0.012 + yBase) * amp + Math.cos(x * 0.028) * (amp * 0.35));
        ctx.lineTo(512, 640); ctx.closePath(); ctx.fill();
      };
      hill(350, 28, 'rgba(132,148,144,0.44)'); hill(425, 34, 'rgba(94,118,114,0.52)'); hill(510, 22, 'rgba(68,86,84,0.66)');
      ctx.strokeStyle = 'rgba(218,180,108,0.68)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(64, 438); ctx.bezierCurveTo(185, 392, 325, 466, 448, 412); ctx.stroke();
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
      return tex;
    }

    function makeWarmMinimalWallArtTexture() {
      const c = document.createElement('canvas'); c.width = 640; c.height = 512;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 640, 512);
      g.addColorStop(0, '#f4efe6'); g.addColorStop(0.55, '#e8dfd2'); g.addColorStop(1, '#d7cab8');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 640, 512);
      ctx.fillStyle = 'rgba(180, 146, 114, 0.36)';
      ctx.beginPath(); ctx.arc(210, 320, 155, Math.PI, 0); ctx.lineTo(365, 512); ctx.lineTo(55, 512); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(104, 128, 124, 0.30)';
      ctx.beginPath(); ctx.arc(430, 290, 128, Math.PI, 0); ctx.lineTo(558, 512); ctx.lineTo(302, 512); ctx.closePath(); ctx.fill();
      const sunG = ctx.createRadialGradient(420, 138, 6, 420, 138, 64);
      sunG.addColorStop(0, 'rgba(212, 175, 104, 0.90)'); sunG.addColorStop(1, 'rgba(212, 175, 104, 0)');
      ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(420, 138, 64, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(168, 132, 74, 0.55)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(72, 340); ctx.bezierCurveTo(220, 298, 410, 372, 568, 322); ctx.stroke();
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
      return tex;
    }

    // High-contrast Mother Malee Speakerphone Screen Texture (Crisp & Readable in 3-Way Camera!)
    function makeSmartphoneScreenTexture() {
      const c = document.createElement('canvas'); c.width = 320; c.height = 640;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 320, 640);
      g.addColorStop(0, '#061a2e'); g.addColorStop(0.50, '#0a3a58'); g.addColorStop(1, '#095c5e');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 640);

      // Dynamic Island notch
      ctx.fillStyle = '#03070f';
      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath(); ctx.roundRect(104, 22, 112, 26, 13); ctx.fill();
      } else {
        ctx.fillRect(104, 22, 112, 26);
      }

      // Live Speakerphone Badge
      ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
      ctx.beginPath(); ctx.arc(160, 200, 74, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(110, 231, 183, 0.88)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(160, 200, 56, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ecfdf5';
      ctx.font = '700 44px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('📞', 160, 202);

      // Caller Name & Speakerphone Indicator
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 32px Anuphan, Inter, sans-serif';
      ctx.fillText('คุณแม่มาลี', 160, 316);
      ctx.fillStyle = '#7dd3fc';
      ctx.font = '600 18px Inter, sans-serif';
      ctx.fillText('SPEAKERPHONE • ON', 160, 354);

      // Equalizer waveform bars
      const bars = [18, 34, 52, 28, 60, 38, 22];
      ctx.fillStyle = '#5eead4';
      for (let i = 0; i < bars.length; i++) {
        const bx = 92 + i * 22;
        const bh = bars[i];
        ctx.fillRect(bx, 424 - bh * 0.5, 10, bh);
      }

      // Bottom Call Controls
      ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(98, 540, 32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0ea5e9'; ctx.beginPath(); ctx.arc(222, 540, 32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = '700 22px Inter, sans-serif';
      ctx.fillText('🔊', 98, 542);
      ctx.fillText('🎙️', 222, 542);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;
      return tex;
    }

    function makeRajavithiCopyrightPlaqueTexture() {
      const w = 1024, h = 640;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;

      function paintPlaque(logoImg) {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#fcfaf5');
        bg.addColorStop(0.55, '#f6f1e6');
        bg.addColorStop(1, '#ede5d5');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 8; ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.strokeStyle = '#b58d3d'; ctx.lineWidth = 3; ctx.strokeRect(40, 40, w - 80, h - 80);

        ctx.save();
        ctx.translate(w * 0.5, 114);
        if (logoImg && logoImg.naturalWidth > 16) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
          ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(181, 141, 61, 0.55)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.arc(0, 0, 48, 0, Math.PI * 2); ctx.clip();
          ctx.drawImage(logoImg, -46, -46, 92, 92);
        } else {
          ctx.fillStyle = 'rgba(236, 72, 153, 0.14)';
          ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#be185d'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.stroke();
          ctx.fillStyle = '#db2777';
          ctx.beginPath();
          ctx.moveTo(0, -22);
          ctx.quadraticCurveTo(18, -4, 0, 22);
          ctx.quadraticCurveTo(-18, -4, 0, -22);
          ctx.fill();
        }
        ctx.restore();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = '#0f766e';
        ctx.font = '600 22px Inter, sans-serif';
        ctx.fillText('CENTER OF EXCELLENCE IN ORGAN TRANSPLANTATION', w * 0.5, 202);

        ctx.fillStyle = '#0f172a';
        ctx.font = '700 36px Anuphan, Sarabun, sans-serif';
        ctx.fillText('ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ', w * 0.5, 270);

        ctx.fillStyle = '#334155';
        ctx.font = '500 26px Anuphan, Sarabun, sans-serif';
        ctx.fillText('โรงพยาบาลราชวิถี กรมการแพทย์ กระทรวงสาธารณสุข', w * 0.5, 328);

        ctx.strokeStyle = 'rgba(181, 141, 61, 0.65)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(190, 380); ctx.lineTo(w - 190, 380); ctx.stroke();

        ctx.fillStyle = '#a16207';
        ctx.font = '600 23px JetBrains Mono, Inter, monospace';
        ctx.fillText('1 DONOR SAVES UP TO 8 LIVES  •  ORGAN CLOUD 2.0', w * 0.5, 438);

        ctx.fillStyle = '#475569';
        ctx.font = '500 19px Inter, Anuphan, sans-serif';
        ctx.fillText('© 2026–2027 Rajavithi Hospital COE • All Rights Reserved', w * 0.5, 504);

        ctx.fillStyle = '#64748b';
        ctx.font = '400 16px Anuphan, sans-serif';
        ctx.fillText('จัดทำเพื่อการศึกษา พัฒนาสมรรถนะบุคลากรทางการแพทย์ และงานวิจัย (Zero-PII)', w * 0.5, 548);

        tex.needsUpdate = true;
      }

      paintPlaque(null);
      try {
        const logoImg = new Image();
        logoImg.crossOrigin = 'anonymous';
        logoImg.onload = function () { paintPlaque(logoImg); };
        logoImg.src = RAJAVITHI_LOGO_URL;
      } catch (_) {}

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
      ctx.fillStyle = '#12161d'; ctx.fillRect(0, 0, 256, 128);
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

    function makeHorizonMistTexture() {
      const c = document.createElement('canvas'); c.width = 64; c.height = 256;
      const g = c.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 0, 256);
      gr.addColorStop(0.00, 'rgba(255,255,255,0.00)');
      gr.addColorStop(0.32, 'rgba(255,255,255,0.28)');
      gr.addColorStop(0.58, 'rgba(255,255,255,0.88)');
      gr.addColorStop(0.84, 'rgba(255,255,255,0.96)');
      gr.addColorStop(1.00, 'rgba(255,255,255,0.98)');
      g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
      return new THREE.CanvasTexture(c);
    }

    function drawDynamicBangkokSky(ctx, tex, hourFloat) {
      if (!ctx || !tex) return;
      const h = ((hourFloat % 24) + 24) % 24;
      const stops = [
        { hr: 0.0,  c: ['#040916', '#09142a', '#132240', '#212e4a', '#2c2c3e', '#1b1f2c'] },
        { hr: 5.2,  c: ['#091228', '#18284e', '#3c4068', '#7d5669', '#b87a66', '#423945'] },
        { hr: 6.5,  c: ['#2b66b5', '#5a94d6', '#a8c3e3', '#f2cca4', '#f8d8ae', '#c8beb2'] },
        { hr: 9.0,  c: ['#458be0', '#79b5ef', '#b8d8f5', '#ddebf7', '#f0ece4', '#d4d8dc'] },
        { hr: 14.5, c: ['#3f86de', '#72afee', '#b2d5f4', '#dbeaf7', '#f1ece3', '#d0d5da'] },
        { hr: 17.5, c: ['#1f4685', '#4e6399', '#be736d', '#ec9a5e', '#f7c580', '#b5927c'] },
        { hr: 18.8, c: ['#0d1a38', '#1d2d56', '#4a3d63', '#8c5358', '#5c414e', '#2a2836'] },
        { hr: 20.0, c: ['#040916', '#09142a', '#132240', '#212e4a', '#2c2c3e', '#1b1f2c'] },
        { hr: 24.0, c: ['#040916', '#09142a', '#132240', '#212e4a', '#2c2c3e', '#1b1f2c'] }
      ];
      let k0 = stops[0], k1 = stops[stops.length - 1];
      for (let i = 0; i < stops.length - 1; i++) {
        if (h >= stops[i].hr && h <= stops[i + 1].hr) { k0 = stops[i]; k1 = stops[i + 1]; break; }
      }
      const f = k1.hr > k0.hr ? (h - k0.hr) / (k1.hr - k0.hr) : 0;
      const g = ctx.createLinearGradient(0, 0, 0, 512);
      const offsets = [0.00, 0.24, 0.46, 0.64, 0.78, 1.00];
      for (let s = 0; s < offsets.length; s++) g.addColorStop(offsets[s], lerpHexColor(k0.c[s], k1.c[s], f));
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 512);

      if (h >= 5.6 && h <= 18.7) {
        const dayProg = THREE.MathUtils.clamp((h - 6.0) / 12.2, 0, 1);
        const sunX = 180 + dayProg * 280;
        const sunY = 330 - Math.sin(dayProg * Math.PI) * 185;
        const warmEdge = (h < 7.5 || h > 16.5);
        const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, warmEdge ? 260 : 230);
        sg.addColorStop(0, warmEdge ? 'rgba(255,228,172,0.95)' : 'rgba(255,253,245,0.92)');
        sg.addColorStop(0.32, warmEdge ? 'rgba(255,170,104,0.48)' : 'rgba(255,244,222,0.40)');
        sg.addColorStop(1, 'rgba(255,220,170,0)');
        ctx.fillStyle = sg; ctx.fillRect(0, 0, 1024, 512);
      }

      const nightAlpha = (h >= 19.3 || h <= 5.0)
        ? 1.0
        : (h > 18.2 && h < 19.3 ? (h - 18.2) / 1.1 : (h > 5.0 && h < 6.0 ? 1.0 - (h - 5.0) : 0.0));
      if (nightAlpha > 0.02) {
        for (let st = 0; st < 120; st++) {
          const sx = ((st * 197 + 43) % 1012) + 6, sy = ((st * 89 + 19) % 235) + 12;
          const sr = (st % 5 === 0) ? 1.8 : 1.05;
          const sa = nightAlpha * (0.42 + ((st * 37) % 10) * 0.055);
          ctx.fillStyle = st % 7 === 0 ? ('rgba(186,230,253,' + sa + ')') : ('rgba(255,252,240,' + sa + ')');
          ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        }
        const moonX = 275, moonY = 148;
        const mg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 72);
        mg.addColorStop(0, 'rgba(248,250,255,' + (nightAlpha * 0.92) + ')');
        mg.addColorStop(0.30, 'rgba(191,219,254,' + (nightAlpha * 0.42) + ')');
        mg.addColorStop(1, 'rgba(147,197,253,0)');
        ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(moonX, moonY, 72, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,253,242,' + (nightAlpha * 0.95) + ')';
        ctx.beginPath(); ctx.arc(moonX, moonY, 13, 0, Math.PI * 2); ctx.fill();

        const hg = ctx.createLinearGradient(0, 315, 0, 425);
        hg.addColorStop(0, 'rgba(251,191,36,0)');
        hg.addColorStop(0.55, 'rgba(245,158,11,' + (nightAlpha * 0.18) + ')');
        hg.addColorStop(1, 'rgba(24,29,46,0)');
        ctx.fillStyle = hg; ctx.fillRect(0, 315, 1024, 110);
      }

      for (let i = 0; i < 20; i++) {
        const cx = (i * 97) % 1024, cy = 92 + (i * 23) % 145;
        const cg = ctx.createRadialGradient(cx, cy, 6, cx, cy, 98);
        cg.addColorStop(0, nightAlpha > 0.5 ? 'rgba(100,130,175,0.14)' : 'rgba(255,255,255,0.34)');
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg; ctx.fillRect(cx - 100, cy - 28, 200, 56);
      }
      tex.needsUpdate = true;
    }

    function makeMonumentStoneTexture(withPlaques) {
      const w = 512, h = 256;
      const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d');
      ctx.fillStyle = '#dcd6c9'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(135,126,112,0.30)'; ctx.lineWidth = 2;
      for (let y = 0; y < h; y += 28) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        for (let x = ((y / 28) % 2) * 32; x < w; x += 64) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 28); ctx.stroke();
        }
      }
      if (withPlaques) {
        for (let p = 0; p < 4; p++) {
          const px = 20 + p * 128;
          ctx.fillStyle = '#eeeae2'; ctx.fillRect(px, 68, 86, 118);
          ctx.strokeStyle = '#9b9589'; ctx.lineWidth = 3; ctx.strokeRect(px, 68, 86, 118);
          ctx.fillStyle = 'rgba(72,76,82,0.52)';
          for (let ln = 0; ln < 11; ln++) ctx.fillRect(px + 8, 80 + ln * 9, 70, 2.5);
        }
      }
      const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping; tex.anisotropy = maxAniso;
      return tex;
    }

    function makeCinematicTowerTextures(baseHex, glassHex, cols, rows, seed) {
      const w = 512, h = 1024;
      const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
      const cEm = document.createElement('canvas'); cEm.width = w; cEm.height = h; const eCtx = cEm.getContext('2d');
      const cR = document.createElement('canvas'); cR.width = w; cR.height = h; const rCtx = cR.getContext('2d');
      ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
      eCtx.fillStyle = '#000000'; eCtx.fillRect(0, 0, w, h);
      rCtx.fillStyle = '#c8c8c8'; rCtx.fillRect(0, 0, w, h);
      const cw = w / cols, rh = h / rows;

      for (let r = 0; r < rows; r++) {
        ctx.fillStyle = 'rgba(26,34,46,0.34)'; ctx.fillRect(0, r * rh, w, 5);
        ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, r * rh + 5, w, 2);
        for (let c = 0; c < cols; c++) {
          const hash = Math.abs(Math.sin((c + 1) * 19.3 + (r + 1) * 41.7 + seed * 7.1) * 43758.5453) % 1;
          const x = c * cw + 4, y = r * rh + 9, ww = cw - 8, wh = rh - 15;
          const gg = ctx.createLinearGradient(x, y, x + ww, y + wh);
          gg.addColorStop(0, glassHex);
          gg.addColorStop(0.5, '#3b5875');
          gg.addColorStop(1, '#24374c');
          ctx.fillStyle = gg; ctx.fillRect(x, y, ww, wh);
          rCtx.fillStyle = '#181818'; rCtx.fillRect(x, y, ww, wh);

          if (hash > 0.66) {
            const roomCol = (hash * 10) % 2 > 1 ? '#fae8c2' : '#dcedfa';
            ctx.fillStyle = roomCol; ctx.fillRect(x + 2, y + 2, ww - 4, wh - 4);
            ctx.fillStyle = 'rgba(30,40,55,0.14)';
            ctx.fillRect(x + 2, y + 2, ww - 4, wh * 0.28);
            eCtx.fillStyle = roomCol; eCtx.fillRect(x + 2, y + 2, ww - 4, wh - 4);
          } else {
            ctx.fillStyle = 'rgba(218,238,255,0.22)';
            ctx.beginPath();
            ctx.moveTo(x + 2, y + 2); ctx.lineTo(x + ww * 0.68, y + 2);
            ctx.lineTo(x + ww * 0.24, y + wh - 2); ctx.lineTo(x + 2, y + wh - 2);
            ctx.closePath(); ctx.fill();
          }
          ctx.fillStyle = 'rgba(22,28,38,0.42)'; ctx.fillRect(x + ww * 0.5, y, 1.5, wh);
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
      ], 28), new THREE.MeshPhysicalMaterial({ color: 0xe6dfd4, roughness: 0.46, clearcoat: 0.25 }));
      pot.castShadow = true; pot.receiveShadow = true; grp.add(pot);
      const soil = new THREE.Mesh(new THREE.CircleGeometry(0.170, 18), new THREE.MeshStandardMaterial({ color: 0x2c2016, roughness: 0.96 }));
      soil.rotation.x = -Math.PI / 2; soil.position.y = 0.388; grp.add(soil);

      const barkMat = new THREE.MeshStandardMaterial({ color: 0x5a4635, roughness: 0.88 });
      const makeBranch = function (pts, r0, r1) {
        const curve = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
        const geo = new THREE.TubeGeometry(curve, 12, (r0 + r1) * 0.5, 8, false);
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
        g.strokeStyle = 'rgba(148,200,108,0.68)'; g.lineWidth = 2.2;
        g.beginPath(); g.moveTo(64, 122); g.lineTo(64, 10); g.stroke();
        g.restore();
        const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = maxAniso;
        return tx;
      };

      const leafGeo = new THREE.PlaneGeometry(0.24, 0.34, 5, 8);
      leafGeo.translate(0, 0.17, 0);
      const lPos = leafGeo.attributes.position;
      for (let i = 0; i < lPos.count; i++) {
        const nx = lPos.getX(i) / 0.12, ny = lPos.getY(i) / 0.34;
        lPos.setZ(i, Math.abs(nx) * 0.020 * Math.sin(ny * Math.PI) + Math.sin(ny * Math.PI * 0.72) * 0.030 - ny * ny * 0.052);
      }
      leafGeo.computeVertexNormals();

      const matureMat = new THREE.MeshPhysicalMaterial({ map: makeLeafTex(false), roughness: 0.34, clearcoat: 0.42, alphaTest: 0.38, side: THREE.DoubleSide });
      const youngMat = new THREE.MeshPhysicalMaterial({ map: makeLeafTex(true), roughness: 0.30, clearcoat: 0.45, alphaTest: 0.38, side: THREE.DoubleSide });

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
      addCluster(trunkCurve, 11, 0.72, 1);
      branches.forEach(function (c, idx) { addCluster(c, 11, 0.28, 12 + idx * 17); });
      return grp;
    }

    // =========================================================================
    // 3. BUILD CINEMATIC ARCHVIZ CONSULTATION ROOM INTERIOR
    // =========================================================================
    const room = new THREE.Group();
    const windowX = -2.35, floorW = 6.2, floorD = 7.4;

    const oak = makeOakFloorTextures();
    const plaster = makeWarmPlasterTextures();
    const trav = makeTravertineTextures();
    const rugTex = makeHerringboneRugTextures();
    const leather = makeStitchedLeatherTextures();
    const boucle = makeBoucleTextures();

    const brassMat = new THREE.MeshPhysicalMaterial({ color: 0xd8b474, roughness: 0.22, metalness: 0.90, clearcoat: 0.25 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x352e28, roughness: 0.36, metalness: 0.68 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x523b2a, roughness: 0.48, metalness: 0.05 });
    const travMat = new THREE.MeshPhysicalMaterial({ map: trav.map, bumpMap: trav.bumpMap, bumpScale: 0.009, roughness: 0.50, clearcoat: 0.14 });
    const wallMat = new THREE.MeshStandardMaterial({
      map: plaster.map, bumpMap: plaster.bumpMap, bumpScale: 0.008, roughnessMap: plaster.roughnessMap,
      roughness: 0.88, metalness: 0.02
    });
    const moldingMat = new THREE.MeshStandardMaterial({ color: 0xb0a292, roughness: 0.72, metalness: 0.02 });
    const boucleMat = new THREE.MeshPhysicalMaterial({
      map: boucle.map, bumpMap: boucle.bumpMap, bumpScale: 0.016, roughness: 0.94,
      sheen: 0.55, sheenRoughness: 0.80, sheenColor: new THREE.Color(0xf7efe4)
    });
    const ledWarmMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.48, 1.22, 0.88) });

    // 3.1 Oak Floor + Soft Rounded Rug + Floor/Wall Corner AO
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(floorW, floorD),
      new THREE.MeshPhysicalMaterial({
        map: oak.map, roughnessMap: oak.roughnessMap, bumpMap: oak.bumpMap, bumpScale: 0.007,
        roughness: 0.38, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.42
      })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.set(windowX + floorW * 0.5, 0, 0.3); floor.receiveShadow = true; room.add(floor);

    const rugGeo = createBeveledSlabGeo(2.92, 0.016, 2.82, 0.12, 0.006);
    const rug = new THREE.Mesh(
      rugGeo,
      new THREE.MeshStandardMaterial({ map: rugTex.map, bumpMap: rugTex.bumpMap, bumpScale: 0.014, roughness: 0.96, metalness: 0 })
    );
    rug.position.set(0.18, 0.008, 0.35); rug.receiveShadow = true; room.add(rug);
    addContactShadow(room, 0.18, 0.35, 3.18, 3.08, 0.34, 0.002);

    const backFloorAo = new THREE.Mesh(new THREE.PlaneGeometry(floorW, 0.42), new THREE.MeshBasicMaterial({ map: linearAoTex, transparent: true, opacity: 0.65, depthWrite: false }));
    backFloorAo.rotation.x = -Math.PI / 2; backFloorAo.position.set(windowX + floorW * 0.5, 0.003, -1.96); room.add(backFloorAo);
    const rightFloorAo = new THREE.Mesh(new THREE.PlaneGeometry(floorD, 0.42), new THREE.MeshBasicMaterial({ map: linearAoTex, transparent: true, opacity: 0.65, depthWrite: false }));
    rightFloorAo.rotation.x = -Math.PI / 2; rightFloorAo.rotation.z = Math.PI / 2; rightFloorAo.position.set(windowX + floorW - 0.28, 0.003, 0.3); room.add(rightFloorAo);

    // 3.2 Coffered Ceiling, Cove LEDs, Brass Downlights & Crown Molding
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ color: 0xe6ded2, roughness: 0.88 }));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.set(windowX + floorW * 0.5, 3.08, 0.3); room.add(ceiling);

    const soffitMat = new THREE.MeshStandardMaterial({ color: 0xdad0c2, roughness: 0.84 });
    const soffitBack = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.14, 0.46), soffitMat); soffitBack.position.set(windowX + floorW * 0.5, 3.01, -2.02); room.add(soffitBack);
    const soffitRight = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, floorD), soffitMat); soffitRight.position.set(windowX + floorW - 0.23, 3.01, 0.3); room.add(soffitRight);
    const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 6.2), ledWarmMat); coveLeft.position.set(windowX + 0.32, 3.02, 0.2); room.add(coveLeft);
    const coveBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 0.05), ledWarmMat); coveBack.position.set(0.65, 2.95, -1.78); room.add(coveBack);

    [[-0.85, -1.2], [0.65, -1.2], [2.15, -1.2], [-0.85, 0.6], [0.65, 0.6], [2.15, 0.6]].forEach(function (d) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 10, 22), brassMat);
      ring.rotation.x = Math.PI / 2; ring.position.set(d[0], 3.07, d[1]); room.add(ring);
      const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.058, 16), ledWarmMat);
      bulb.rotation.x = Math.PI / 2; bulb.position.set(d[0], 3.065, d[1]); room.add(bulb);
    });

    // 3.3 Venetian Plaster Walls + Architectural Wall Molding Frames + Non-Overlapping Walnut Slats
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(floorW, 3.12, 0.14), wallMat); backWall.position.set(windowX + floorW * 0.5, 1.56, -2.25); backWall.receiveShadow = true; room.add(backWall);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.12, floorD), wallMat); rightWall.position.set(windowX + floorW, 1.56, 0.3); rightWall.receiveShadow = true; room.add(rightWall);

    const baseBack = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.11, 0.032), bronzeMat); baseBack.position.set(windowX + floorW * 0.5, 0.055, -2.17); room.add(baseBack);
    const baseRight = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.11, floorD), bronzeMat); baseRight.position.set(windowX + floorW - 0.08, 0.055, 0.3); room.add(baseRight);

    const addWallMoldingRect = function (x, y, z, w, h, rotY) {
      const mg = new THREE.Group();
      const th = 0.028, dp = 0.018;
      const topB = new THREE.Mesh(new THREE.BoxGeometry(w, th, dp), moldingMat); topB.position.y = h * 0.5; mg.add(topB);
      const botB = new THREE.Mesh(new THREE.BoxGeometry(w, th, dp), moldingMat); botB.position.y = -h * 0.5; mg.add(botB);
      const leftB = new THREE.Mesh(new THREE.BoxGeometry(th, h, dp), moldingMat); leftB.position.x = -w * 0.5; mg.add(leftB);
      const rightB = new THREE.Mesh(new THREE.BoxGeometry(th, h, dp), moldingMat); rightB.position.x = w * 0.5; mg.add(rightB);
      mg.position.set(x, y, z); mg.rotation.y = rotY || 0;
      room.add(mg);
    };
    addWallMoldingRect(2.74, 1.84, -2.172, 1.75, 1.38, 0);
    addWallMoldingRect(2.74, 0.58, -2.172, 1.75, 0.72, 0);
    addWallMoldingRect(windowX + floorW - 0.075, 1.62, -0.35, 1.48, 1.65, -Math.PI / 2);

    const backArtGrp = new THREE.Group();
    const backArtFrame = new THREE.Mesh(createBeveledSlabGeo(1.12, 0.88, 0.036, 0.016, 0.006), brassMat);
    backArtFrame.castShadow = true; backArtGrp.add(backArtFrame);
    const backArtMatBoard = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.80, 0.038), new THREE.MeshStandardMaterial({ color: 0xf7f2ea, roughness: 0.88 }));
    backArtGrp.add(backArtMatBoard);
    const backArtCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.68), new THREE.MeshStandardMaterial({ map: makeWarmMinimalWallArtTexture(), roughness: 0.76 }));
    backArtCanvas.position.z = 0.021; backArtGrp.add(backArtCanvas);
    backArtGrp.position.set(2.74, 1.84, -2.148);
    room.add(backArtGrp);

    const travPanel = new THREE.Mesh(createBeveledSlabGeo(1.78, 0.04, 2.86, 0.02, 0.008), travMat);
    travPanel.rotation.x = Math.PI / 2; travPanel.position.set(-0.45, 1.48, -2.16); travPanel.receiveShadow = true; room.add(travPanel);

    for (let i = 0; i < 7; i++) {
      const slat = new THREE.Mesh(createBeveledSlabGeo(0.056, 2.94, 0.046, 0.010, 0.006), walnutMat);
      slat.position.set(-2.14 + i * 0.118, 1.49, -2.155); slat.castShadow = true; slat.receiveShadow = true; room.add(slat);
    }
    const wallLed = new THREE.Mesh(new THREE.BoxGeometry(0.018, 2.84, 0.015), ledWarmMat); wallLed.position.set(-1.355, 1.48, -2.152); room.add(wallLed);

    const artGrp = new THREE.Group();
    const artFrame = new THREE.Mesh(createBeveledSlabGeo(0.05, 1.18, 0.94, 0.018, 0.008), brassMat); artFrame.castShadow = true; artGrp.add(artFrame);
    artGrp.add(new THREE.Mesh(new THREE.BoxGeometry(0.052, 1.10, 0.86), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.9 })));
    const artCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.98), new THREE.MeshStandardMaterial({ map: makeSereneArtTexture(), roughness: 0.78 }));
    artCanvas.rotation.y = -Math.PI / 2; artCanvas.position.x = -0.028; artGrp.add(artCanvas);
    const picLightBar = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.42, 12), brassMat);
    picLightBar.rotation.x = Math.PI / 2; picLightBar.position.set(-0.18, 0.66, 0); artGrp.add(picLightBar);
    artGrp.position.set(windowX + floorW - 0.09, 1.62, -0.35); room.add(artGrp);

    const plaqueGrp = new THREE.Group();
    plaqueGrp.add(new THREE.Mesh(createBeveledSlabGeo(0.74, 0.48, 0.026, 0.016, 0.005), brassMat));
    const plaqueMatBack = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.42),
      new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: 0.65, metalness: 0.02 })
    );
    plaqueMatBack.position.z = 0.0185;
    plaqueGrp.add(plaqueMatBack);
    const plaqueFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.65, 0.40),
      new THREE.MeshStandardMaterial({
        map: makeRajavithiCopyrightPlaqueTexture(),
        roughness: 0.42,
        metalness: 0.04,
        polygonOffset: true,
        polygonOffsetFactor: -1
      })
    );
    plaqueFace.position.z = 0.0205;
    plaqueGrp.add(plaqueFace);
    plaqueGrp.position.set(-0.45, 1.66, -2.13); room.add(plaqueGrp);

    // 3.4 Beveled Walnut Credenza Console + Fluted Vase + Books + Live Clock + Contact AO
    const credGrp = new THREE.Group();
    const credBody = new THREE.Mesh(createBeveledSlabGeo(1.18, 0.66, 0.40, 0.036, 0.012), walnutMat);
    credBody.position.y = 0.48; credBody.castShadow = true; credBody.receiveShadow = true; credGrp.add(credBody);
    const credTop = new THREE.Mesh(createBeveledSlabGeo(1.24, 0.034, 0.44, 0.042, 0.010), travMat);
    credTop.position.y = 0.832; credTop.receiveShadow = true; credGrp.add(credTop);
    for (let d = 0; d < 3; d++) {
      const pull = new THREE.Mesh(new THREE.CapsuleGeometry(0.007, 0.11, 6, 10), brassMat);
      pull.position.set(-0.32 + d * 0.32, 0.56, 0.205); credGrp.add(pull);
    }
    [[-0.48, -0.13], [0.48, -0.13], [-0.48, 0.13], [0.48, 0.13]].forEach(function (p) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.009, 0.16, 12), brassMat);
      leg.position.set(p[0], 0.08, p[1]); credGrp.add(leg);
    });
    const vase = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0), new THREE.Vector2(0.068, 0.01), new THREE.Vector2(0.095, 0.11),
      new THREE.Vector2(0.048, 0.23), new THREE.Vector2(0.058, 0.27)
    ], 24), new THREE.MeshPhysicalMaterial({ color: 0xebe4d8, roughness: 0.38, clearcoat: 0.42 }));
    vase.position.set(-0.44, 0.85, 0.02); vase.castShadow = true; credGrp.add(vase);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x6f7c62, roughness: 0.72 });
    for (let s = 0; s < 5; s++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.34 + (s % 3) * 0.06, 6), stemMat);
      st.position.set(-0.44 + (s - 2) * 0.02, 1.12, 0.02 + ((s % 2) - 0.5) * 0.03);
      st.rotation.set((s % 3 - 1) * 0.14, 0, (s - 2) * 0.12); credGrp.add(st);
    }
    const book1 = new THREE.Mesh(createBeveledSlabGeo(0.24, 0.032, 0.18, 0.012, 0.005), new THREE.MeshStandardMaterial({ color: 0x2d4a4c, roughness: 0.76 }));
    book1.position.set(0.26, 0.866, 0.02); book1.rotation.y = 0.08; credGrp.add(book1);
    const book2 = new THREE.Mesh(createBeveledSlabGeo(0.21, 0.024, 0.16, 0.010, 0.004), new THREE.MeshStandardMaterial({ color: 0xc5b6a0, roughness: 0.80 }));
    book2.position.set(0.27, 0.894, 0.01); book2.rotation.y = -0.10; credGrp.add(book2);

    const clk = makeLiveClockTexture();
    bkkAnim.clockCtx = clk.ctx; bkkAnim.clockTex = clk.tex;
    drawLiveClock(clk.ctx, clk.tex, null);
    const clockBody = new THREE.Mesh(createBeveledSlabGeo(0.23, 0.115, 0.048, 0.016, 0.007), bronzeMat);
    clockBody.position.set(-0.19, 0.905, 0.03); clockBody.rotation.y = 0.16;
    const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.195, 0.092), new THREE.MeshBasicMaterial({ map: clk.tex }));
    clockFace.position.z = 0.025; clockBody.add(clockFace); credGrp.add(clockBody);
    credGrp.position.set(-0.45, 0, -1.94); room.add(credGrp);
    addContactShadow(room, -0.45, -1.94, 1.48, 0.62, 0.72, 0.004);

    // 3.5 Architectural Paneled Consultation Door
    const doorGrp = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b3129, roughness: 0.48 });
    const doorLeafMat = new THREE.MeshPhysicalMaterial({ color: 0x7c5c43, roughness: 0.52, metalness: 0.04, clearcoat: 0.14 });
    const doorInsetMat = new THREE.MeshStandardMaterial({ color: 0x6b4e38, roughness: 0.58 });
    const jambL = new THREE.Mesh(new THREE.BoxGeometry(0.085, 2.34, 0.11), frameMat); jambL.position.set(-0.52, 1.17, 0); doorGrp.add(jambL);
    const jambR = new THREE.Mesh(new THREE.BoxGeometry(0.085, 2.34, 0.11), frameMat); jambR.position.set(0.52, 1.17, 0); doorGrp.add(jambR);
    const headerBar = new THREE.Mesh(new THREE.BoxGeometry(1.13, 0.095, 0.12), frameMat); headerBar.position.set(0, 2.30, 0); doorGrp.add(headerBar);
    const doorLeaf = new THREE.Mesh(createBeveledSlabGeo(0.95, 2.24, 0.052, 0.014, 0.006), doorLeafMat);
    doorLeaf.position.set(0, 1.12, 0.004); doorLeaf.castShadow = true; doorLeaf.receiveShadow = true; doorGrp.add(doorLeaf);
    const panelUpper = new THREE.Mesh(createBeveledSlabGeo(0.54, 0.94, 0.016, 0.014, 0.004), doorInsetMat);
    panelUpper.position.set(0.11, 1.56, 0.032); doorGrp.add(panelUpper);
    const panelLower = new THREE.Mesh(createBeveledSlabGeo(0.54, 0.64, 0.016, 0.014, 0.004), doorInsetMat);
    panelLower.position.set(0.11, 0.58, 0.032); doorGrp.add(panelLower);
    const doorGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.13, 1.62),
      new THREE.MeshPhysicalMaterial({ color: 0xdfe8f0, roughness: 0.24, metalness: 0.05, clearcoat: 0.6, transparent: true, opacity: 0.72 })
    );
    doorGlass.position.set(-0.30, 1.24, 0.035); doorGrp.add(doorGlass);
    const handlePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.012, 16), brassMat);
    handlePlate.rotation.x = Math.PI / 2; handlePlate.position.set(-0.37, 1.02, 0.038); doorGrp.add(handlePlate);
    const handleLever = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.11, 6, 10), brassMat);
    handleLever.rotation.z = Math.PI / 2; handleLever.position.set(-0.31, 1.02, 0.068); doorGrp.add(handleLever);
    const handleNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.036, 10), brassMat);
    handleNeck.rotation.x = Math.PI / 2; handleNeck.position.set(-0.37, 1.02, 0.052); doorGrp.add(handleNeck);
    doorGrp.position.set(1.04, 0, -2.14);
    room.add(doorGrp);

    // 3.6 Architectural Floor Lamp + Borderless Warm Double-Cone IES Wall-Wash Glow
    const lampGrp = new THREE.Group();
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.195, 0.036, 28), travMat);
    lampBase.position.y = 0.018; lampBase.castShadow = true; lampBase.receiveShadow = true; lampGrp.add(lampBase);
    const lampBaseRing = new THREE.Mesh(new THREE.TorusGeometry(0.178, 0.006, 10, 28), brassMat);
    lampBaseRing.rotation.x = Math.PI / 2; lampBaseRing.position.y = 0.036; lampGrp.add(lampBaseRing);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 1.56, 14), brassMat);
    lampPole.position.y = 0.80; lampPole.castShadow = true; lampGrp.add(lampPole);
    const lampShadeMat = new THREE.MeshStandardMaterial({
      color: 0xf7efe2,
      emissive: new THREE.Color(1.0, 0.82, 0.56),
      emissiveIntensity: 0.68,
      roughness: 0.88,
      side: THREE.DoubleSide
    });
    dayNight.lampShadeMat = lampShadeMat;
    const lampShade = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.235, 0.34, 32, 1, true), lampShadeMat);
    lampShade.position.y = 1.66; lampShade.castShadow = true; lampGrp.add(lampShade);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.042, 14, 12), ledWarmMat);
    lampBulb.position.y = 1.62; lampGrp.add(lampBulb);
    lampGrp.position.set(1.88, 0, -1.78);
    room.add(lampGrp);
    addContactShadow(room, 1.88, -1.78, 0.52, 0.52, 0.62, 0.004);

    const iesMat = new THREE.MeshBasicMaterial({
      map: iesWashTex,
      transparent: true,
      opacity: 0.30,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    dayNight.iesWashMats.push(iesMat);
    const iesPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 2.32), iesMat);
    iesPlane.position.set(1.88, 1.62, -2.165);
    room.add(iesPlane);

    // 3.7 Sculpted Bouclé Barrel Accent Chair + Side Table
    const accentChairGrp = new THREE.Group();
    const acApron = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.27, 0.036, 28), walnutMat);
    acApron.position.y = 0.325; acApron.castShadow = true; accentChairGrp.add(acApron);

    const acSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.295, 0.145, 32), boucleMat);
    acSeat.scale.set(1.03, 1.0, 1.03); acSeat.position.y = 0.41; acSeat.castShadow = true; acSeat.receiveShadow = true; accentChairGrp.add(acSeat);

    const acSeatRim = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.046, 12, 32), boucleMat);
    acSeatRim.rotation.x = Math.PI / 2; acSeatRim.scale.set(1.02, 1.02, 0.72); acSeatRim.position.y = 0.455;
    accentChairGrp.add(acSeatRim);

    const barrelShape = new THREE.Shape();
    const bOut = 0.352, bIn = 0.282, a0 = -Math.PI * 0.05, a1 = Math.PI * 1.05;
    barrelShape.absarc(0, 0, bOut, a0, a1, false);
    barrelShape.absarc(0, 0, bIn, a1, a0, true);
    barrelShape.closePath();
    const barrelGeo = new THREE.ExtrudeGeometry(barrelShape, {
      depth: 0.30,
      bevelEnabled: true,
      bevelThickness: 0.034,
      bevelSize: 0.022,
      bevelSegments: 4,
      curveSegments: 28
    });
    barrelGeo.rotateX(-Math.PI / 2);
    barrelGeo.computeVertexNormals();
    const acBarrel = new THREE.Mesh(barrelGeo, boucleMat);
    acBarrel.position.set(0, 0.37, 0.00);
    acBarrel.castShadow = true; acBarrel.receiveShadow = true;
    accentChairGrp.add(acBarrel);

    const pillowMat = new THREE.MeshPhysicalMaterial({
      color: 0xb7a796, roughness: 0.92, sheen: 0.48, sheenRoughness: 0.85, sheenColor: new THREE.Color(0xefe6db)
    });
    const acPillow = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 16), pillowMat);
    acPillow.scale.set(1.38, 0.92, 0.46);
    acPillow.position.set(0.02, 0.56, -0.15);
    acPillow.rotation.set(-0.20, -0.14, 0.06);
    acPillow.castShadow = true; acPillow.receiveShadow = true;
    accentChairGrp.add(acPillow);

    [[-0.20, -0.17], [0.20, -0.17], [-0.20, 0.17], [0.20, 0.17]].forEach(function (p) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.009, 0.33, 12), brassMat);
      leg.position.set(p[0], 0.165, p[1]);
      leg.rotation.set(p[1] > 0 ? -0.07 : 0.07, 0, p[0] > 0 ? 0.07 : -0.07);
      leg.castShadow = true;
      accentChairGrp.add(leg);
    });
    accentChairGrp.position.set(2.46, 0, -0.52);
    accentChairGrp.rotation.y = -0.82;
    room.add(accentChairGrp);
    addContactShadow(room, 2.46, -0.52, 0.88, 0.88, 0.62, 0.004);

    const sideTblGrp = new THREE.Group();
    const stBase = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.155, 0.024, 28), brassMat);
    stBase.position.y = 0.012; stBase.castShadow = true; stBase.receiveShadow = true; sideTblGrp.add(stBase);
    const stStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.49, 16), brassMat);
    stStem.position.y = 0.26; stStem.castShadow = true; sideTblGrp.add(stStem);
    const stTop = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.215, 0.028, 32), travMat);
    stTop.position.y = 0.51; stTop.castShadow = true; stTop.receiveShadow = true; sideTblGrp.add(stTop);
    const stRim = new THREE.Mesh(new THREE.TorusGeometry(0.224, 0.005, 10, 32), brassMat);
    stRim.rotation.x = Math.PI / 2; stRim.position.y = 0.522; sideTblGrp.add(stRim);
    const candleJar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.068, 20), new THREE.MeshPhysicalMaterial({ color: 0xf4eee4, roughness: 0.34, clearcoat: 0.45 }));
    candleJar.position.set(-0.04, 0.558, 0.02); candleJar.castShadow = true; sideTblGrp.add(candleJar);
    const candleFlame = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), ledWarmMat);
    candleFlame.scale.set(0.75, 1.45, 0.75); candleFlame.position.set(-0.04, 0.602, 0.02); sideTblGrp.add(candleFlame);
    sideTblGrp.position.set(2.74, 0, -1.30);
    room.add(sideTblGrp);
    addContactShadow(room, 2.74, -1.30, 0.54, 0.54, 0.52, 0.004);

    // 3.8 Botanical Fiddle-Leaf Fig Tree
    const realTree = buildBotanicalTree(brassMat);
    realTree.position.set(treeWorldPos.x, 0, treeWorldPos.z); room.add(realTree);
    addContactShadow(room, treeWorldPos.x, treeWorldPos.z, 0.68, 0.68, 0.68, 0.004);

    // 3.9 Curtain Wall Window (-X) + Rain-on-Glass Shader + Foliage Gobo + Drapes + Sunbeams
    const mullMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.34, metalness: 0.68 });
    const glassPane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.0, 3.06),
      new THREE.MeshPhysicalMaterial({ color: 0xeaf4ff, roughness: 0.04, metalness: 0.08, clearcoat: 1.0, transparent: true, opacity: 0.09, depthWrite: false })
    );
    glassPane.rotation.y = Math.PI / 2; glassPane.position.set(windowX, 1.53, 0.3); room.add(glassPane);

    const rainUniforms = {
      uTime: { value: 0.0 },
      uRainAmount: { value: weatherState.rainAmount },
      uNightAmt: { value: 0.0 },
      uTint: { value: new THREE.Color(0xdceeff) }
    };
    const rainGlassMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: rainUniforms,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader:
        'uniform float uTime; uniform float uRainAmount; uniform float uNightAmt; uniform vec3 uTint; varying vec2 vUv;\n' +
        'float hash21(vec2 p) {\n' +
        '  p = fract(p * vec2(123.34, 456.21));\n' +
        '  p += dot(p, p + 45.32);\n' +
        '  return fract(p.x * p.y);\n' +
        '}\n' +
        'vec2 rainLayer(vec2 uv, float t, vec2 grid, float spdMul) {\n' +
        '  vec2 st = uv * grid;\n' +
        '  float col = floor(st.x);\n' +
        '  float colRnd = hash21(vec2(col, grid.x));\n' +
        '  st.y += t * (0.28 + colRnd * 0.24) * spdMul + colRnd * 5.7;\n' +
        '  vec2 id = floor(st);\n' +
        '  vec2 f = fract(st) - 0.5;\n' +
        '  float r = hash21(id + col * 0.13);\n' +
        '  float activeCell = step(0.32, r);\n' +
        '  float xPos = (r - 0.5) * 0.52 + sin(st.y * 2.6 + r * 6.28) * 0.12;\n' +
        '  float yPos = sin(t * (0.8 + r * 1.1) + r * 6.28) * 0.24 - 0.06;\n' +
        '  vec2 dv = f - vec2(xPos, yPos);\n' +
        '  dv.x *= 1.55;\n' +
        '  float drop = (1.0 - smoothstep(0.035, 0.155, length(dv))) * activeCell;\n' +
        '  float trailX = 1.0 - smoothstep(0.015, 0.075, abs(f.x - xPos));\n' +
        '  float trailY = smoothstep(yPos, yPos + 0.06, f.y) * (1.0 - smoothstep(yPos + 0.06, 0.49, f.y));\n' +
        '  float beads = (1.0 - smoothstep(0.018, 0.055, length(vec2((f.x - xPos) * 1.5, fract(f.y * 7.0) - 0.5)))) * trailX * trailY * 0.65;\n' +
        '  float trail = (trailX * trailY * 0.26 + beads) * activeCell;\n' +
        '  float glint = (1.0 - smoothstep(0.012, 0.085, length(dv - vec2(0.022, -0.032)))) * drop;\n' +
        '  return vec2(clamp(drop + trail, 0.0, 1.0), glint);\n' +
        '}\n' +
        'void main() {\n' +
        '  if (uRainAmount < 0.005) discard;\n' +
        '  vec2 l1 = rainLayer(vUv, uTime, vec2(26.0, 11.0), 1.00);\n' +
        '  vec2 l2 = rainLayer(vUv + vec2(0.37, 0.19), uTime * 0.85, vec2(44.0, 18.0), 0.72);\n' +
        '  vec2 mGrid = vUv * vec2(84.0, 42.0);\n' +
        '  vec2 mId = floor(mGrid); vec2 mF = fract(mGrid) - 0.5;\n' +
        '  float mRnd = hash21(mId);\n' +
        '  float mistDrop = (1.0 - smoothstep(0.05, 0.18, length(mF - (vec2(mRnd, fract(mRnd * 19.3)) - 0.5) * 0.45))) * step(0.58, mRnd) * 0.34;\n' +
        '  float wetness = clamp(l1.x * 0.85 + l2.x * 0.62 + mistDrop, 0.0, 1.0);\n' +
        '  float spec = clamp(l1.y + l2.y * 0.75 + mistDrop * 0.45, 0.0, 1.0);\n' +
        '  float edgeMist = smoothstep(0.30, 0.55, abs(vUv.y - 0.5)) * 0.16;\n' +
        '  vec3 cityGlintCol = mix(vec3(0.95, 0.98, 1.0), vec3(1.0, 0.86, 0.64), uNightAmt * 0.72);\n' +
        '  vec3 col = mix(uTint * (0.85 - uNightAmt * 0.35), cityGlintCol, clamp(spec * 1.25, 0.0, 1.0));\n' +
        '  float alpha = (wetness * (0.42 + uNightAmt * 0.22) + spec * 0.50 + edgeMist) * uRainAmount;\n' +
        '  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.86));\n' +
        '}'
    });
    const rainGlassMesh = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 3.06), rainGlassMat);
    rainGlassMesh.rotation.y = Math.PI / 2;
    rainGlassMesh.position.set(windowX - 0.008, 1.53, 0.3);
    rainGlassMesh.visible = weatherState.rainAmount > 0.005;
    room.add(rainGlassMesh);
    weatherState.rainUniforms = rainUniforms;
    weatherState.rainGlassMesh = rainGlassMesh;

    const addGoboPatch = function (w, h, pos, rot, baseOp) {
      const mat = new THREE.MeshBasicMaterial({
        map: foliageGoboTex,
        color: 0xfff0d4,
        transparent: true,
        opacity: baseOp,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      mesh.rotation.set(rot[0], rot[1], rot[2]);
      mesh.userData = { baseX: pos[0], baseY: pos[1], baseZ: pos[2], baseRotZ: rot[2], baseOp: baseOp };
      room.add(mesh);
      goboRig.mats.push(mat);
      goboRig.meshes.push(mesh);
    };
    addGoboPatch(2.75, 2.05, [1.58, 1.56, -2.162], [0, 0, 0], 0.14);
    addGoboPatch(2.65, 2.45, [-0.88, 0.019, 0.34], [-Math.PI / 2, 0, 0.22], 0.12);

    [-2.1, -0.45, 1.2, 2.85].forEach(function (zPos) {
      const vb = new THREE.Mesh(new THREE.BoxGeometry(0.082, 3.08, 0.072), mullMat); vb.position.set(windowX, 1.54, zPos); vb.castShadow = true; room.add(vb);
    });
    [0.04, 1.05, 3.04].forEach(function (yPos) {
      const hb = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.062, 7.0), mullMat); hb.position.set(windowX, yPos, 0.3); room.add(hb);
    });

    const windowSill = new THREE.Mesh(createBeveledSlabGeo(0.24, 0.055, 7.1, 0.014, 0.006), travMat);
    windowSill.position.set(windowX + 0.06, 0.028, 0.3); windowSill.receiveShadow = true; room.add(windowSill);
    const extParapet = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.42, 7.6), new THREE.MeshStandardMaterial({ color: 0x353b42, roughness: 0.78, metalness: 0.12 }));
    extParapet.position.set(windowX - 0.16, 0.08, 0.3); room.add(extParapet);

    const makePleatedDrape = function (w, col, op) {
      const geo = new THREE.PlaneGeometry(w, 2.98, 28, 8);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const px = pos.getX(i), py = pos.getY(i);
        pos.setZ(i, Math.sin(px * 24.0) * 0.042 + Math.cos(px * 12.0 + py * 0.8) * 0.012);
      }
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.90, sheen: 0.35, transparent: op < 1, opacity: op, side: THREE.DoubleSide }));
      m.rotation.y = Math.PI / 2; return m;
    };
    const sheerDrape = makePleatedDrape(1.12, 0xf8f2e8, 0.58); sheerDrape.position.set(windowX + 0.09, 1.53, -1.62); room.add(sheerDrape);
    bkkAnim.sheerDrape = sheerDrape;
    const linenDrape = makePleatedDrape(0.46, 0x8e7c69, 1.0); linenDrape.position.set(windowX + 0.14, 1.53, -1.96); linenDrape.castShadow = true; room.add(linenDrape);

    const makeBeamLayer = function (pos, rot, w, h, op) {
      const bm = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        uniforms: { uColor: { value: new THREE.Color(0xfff0d4) }, uOpacity: { value: op } },
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader:
          'uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;\n' +
          'void main(){\n' +
          '  float s = max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265));\n' +
          '  float edge = pow(s, 2.0);\n' +
          '  float fade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));\n' +
          '  gl_FragColor = vec4(uColor, edge * fade * uOpacity);\n' +
          '}'
      });
      dayNight.beamMats.push({ mat: bm, baseOp: op });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), bm);
      mesh.position.set(pos[0], pos[1], pos[2]); mesh.rotation.set(rot[0], rot[1], rot[2]);
      room.add(mesh);
    };
    makeBeamLayer([-1.1, 1.55, 0.1], [0.18, 0.45, -0.58], 2.5, 4.3, 0.042);
    makeBeamLayer([-1.2, 1.48, -0.6], [0.16, 0.42, -0.56], 1.8, 3.8, 0.028);

    // 3.10 Sculpted Stitched Leather Swivel Chair (Auto-Fit under Nicha's hips)
    const leatherMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff, map: leather.map, bumpMap: leather.bumpMap, bumpScale: 0.016,
      roughness: 0.44, metalness: 0.05, clearcoat: 0.18, clearcoatRoughness: 0.48
    });
    const chairGrp = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.56, 6, 10), brassMat);
      leg.rotation.z = Math.PI / 2; leg.rotation.y = a; leg.position.set(0, 0.024, 0); leg.castShadow = true; chairGrp.add(leg);
    }
    const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.0, 22), brassMat);
    stemMesh.position.y = 0.22; stemMesh.scale.y = 0.40; chairGrp.add(stemMesh);
    const seatGrp = new THREE.Group(); seatGrp.position.y = 0.44;
    const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.30, 0.088, 36), leatherMat);
    seatCushion.scale.set(1.06, 1.0, 1.08); seatCushion.position.set(0, -0.044, 0.02); seatCushion.castShadow = true; seatCushion.receiveShadow = true; seatGrp.add(seatCushion);
    const seatPiping = new THREE.Mesh(new THREE.TorusGeometry(0.332, 0.011, 10, 40), new THREE.MeshStandardMaterial({ color: 0x3b271c, roughness: 0.42 }));
    seatPiping.rotation.x = Math.PI / 2; seatPiping.scale.set(1.06, 1.08, 1.0); seatPiping.position.set(0, -0.004, 0.02); seatGrp.add(seatPiping);
    const backMat = leatherMat.clone(); backMat.side = THREE.DoubleSide;
    const backShell = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.33, 0.64, 32, 1, true, Math.PI * 0.62, Math.PI * 0.76), backMat);
    backShell.position.set(0, 0.27, -0.02); backShell.castShadow = true; seatGrp.add(backShell);
    const backTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.358, 0.338, 0.64, 32, 1, true, Math.PI * 0.64, Math.PI * 0.72), walnutMat);
    backTrim.position.set(0, 0.27, -0.024); seatGrp.add(backTrim);
    const lumbar = new THREE.Mesh(new THREE.SphereGeometry(0.22, 22, 16), leatherMat);
    lumbar.scale.set(1.24, 0.56, 0.40); lumbar.position.set(0, 0.16, -0.22); seatGrp.add(lumbar);
    chairGrp.add(seatGrp);
    addContactShadow(chairGrp, 0, 0, 0.92, 0.92, 0.62, 0.018);
    room.add(chairGrp);
    chairRig.group = chairGrp; chairRig.seatGroup = seatGrp; chairRig.stemMesh = stemMesh;

    // 3.11 Organic Rounded-Edge Pebble Coffee Table + Unobstructed 3-Way Speakerphone Layout
    const tableGrp = new THREE.Group();
    const tTop = new THREE.Mesh(createBeveledSlabGeo(0.88, 0.036, 0.52, 0.16, 0.012), travMat);
    tTop.position.y = 0.485; tTop.castShadow = true; tTop.receiveShadow = true; tableGrp.add(tTop);
    const tShelf = new THREE.Mesh(createBeveledSlabGeo(0.76, 0.022, 0.40, 0.12, 0.008), walnutMat);
    tShelf.position.y = 0.18; tShelf.receiveShadow = true; tableGrp.add(tShelf);
    [[-0.32, -0.17], [0.32, -0.17], [-0.32, 0.17], [0.32, 0.17]].forEach(function (p) {
      const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.0085, 0.47, 14), brassMat);
      tl.position.set(p[0], 0.235, p[1]); tl.castShadow = true; tableGrp.add(tl);
    });

    // Brass Coffee Tray positioned cleanly in center-front (clear of phone on left & tissue on right)
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.145, 0.012, 32), brassMat); tray.position.set(0.05, 0.509, 0.09); tray.receiveShadow = true; tableGrp.add(tray);
    const trayRim = new THREE.Mesh(new THREE.TorusGeometry(0.153, 0.006, 10, 32), brassMat); trayRim.rotation.x = Math.PI / 2; trayRim.position.set(0.05, 0.516, 0.09); tableGrp.add(trayRim);

    // Ceramic Tissue Box moved cleanly to right-back so it NEVER blocks the smartphone in 3-Way Two-Shot
    const tBox = new THREE.Mesh(createBeveledSlabGeo(0.205, 0.084, 0.114, 0.024, 0.012), new THREE.MeshPhysicalMaterial({ color: 0xebe4d8, roughness: 0.48, clearcoat: 0.28 }));
    tBox.position.set(0.28, 0.545, -0.10); tBox.rotation.y = -0.22; tBox.castShadow = true; tableGrp.add(tBox);
    const tSlot = new THREE.Mesh(createBeveledSlabGeo(0.082, 0.008, 0.020, 0.008, 0.002), bronzeMat);
    tSlot.position.set(0.28, 0.588, -0.10); tSlot.rotation.y = -0.22; tableGrp.add(tSlot);
    const tPlume = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.082, 12), new THREE.MeshStandardMaterial({ color: 0xfdfcf9, roughness: 0.92, side: THREE.DoubleSide }));
    tPlume.position.set(0.28, 0.616, -0.10); tPlume.rotation.set(0.14, 0.32, 0.22); tableGrp.add(tPlume);

    const ceramicMat = new THREE.MeshPhysicalMaterial({ color: 0xf6f0e8, roughness: 0.22, clearcoat: 0.68, clearcoatRoughness: 0.16 });
    const coffeeLiqMat = new THREE.MeshPhysicalMaterial({ color: 0x3a2012, roughness: 0.12, clearcoat: 0.90 });
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.045, 0.010, 26), ceramicMat); saucer.position.set(0.08, 0.520, 0.12); saucer.castShadow = true; tableGrp.add(saucer);
    const coffeeMug = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.030, 0.072, 24), ceramicMat); coffeeMug.position.set(0.08, 0.558, 0.12); coffeeMug.castShadow = true; tableGrp.add(coffeeMug);
    const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.020, 0.005, 10, 20, Math.PI * 1.15), ceramicMat); mugHandle.position.set(0.116, 0.558, 0.12); mugHandle.rotation.z = -Math.PI * 0.58; tableGrp.add(mugHandle);
    const coffeeTop = new THREE.Mesh(new THREE.CircleGeometry(0.034, 22), coffeeLiqMat); coffeeTop.rotation.x = -Math.PI / 2; coffeeTop.position.set(0.08, 0.592, 0.12); tableGrp.add(coffeeTop);

    const serverGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xe6ddd2, roughness: 0.06, clearcoat: 1.0, transparent: true, opacity: 0.44, side: THREE.DoubleSide });
    const coffeeServer = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0), new THREE.Vector2(0.044, 0.004), new THREE.Vector2(0.048, 0.050),
      new THREE.Vector2(0.032, 0.106), new THREE.Vector2(0.036, 0.122)
    ], 22), serverGlassMat);
    coffeeServer.position.set(-0.02, 0.515, 0.04); coffeeServer.castShadow = true; tableGrp.add(coffeeServer);
    const serverFill = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.044, 0.054, 18), coffeeLiqMat); serverFill.position.set(-0.02, 0.543, 0.04); tableGrp.add(serverFill);
    const serverLid = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.032, 0.012, 18), bronzeMat); serverLid.position.set(-0.02, 0.638, 0.04); tableGrp.add(serverLid);

    // -------------------------------------------------------------------------
    // HERO 3-WAY SPEAKERPHONE ON SLEEK ANGLED BRASS DESK CRADLE
    // Placed on left-mid of table (world: x = -0.22, y = 0.585, z = 0.86)
    // Tilted upward toward the 3-way camera so Mother Malee's screen & glowing
    // speakerphone soundwaves are 100% visible above the bottom HUD dock!
    // -------------------------------------------------------------------------
    const phoneGrp = new THREE.Group();

    // Minimalist brushed-brass cradle base + angled support lip
    const cradleBase = new THREE.Mesh(createBeveledSlabGeo(0.092, 0.010, 0.088, 0.014, 0.0025), brassMat);
    cradleBase.position.set(0, 0.005, 0);
    cradleBase.castShadow = true; cradleBase.receiveShadow = true;
    phoneGrp.add(cradleBase);

    const cradleBackLeg = new THREE.Mesh(createBeveledSlabGeo(0.054, 0.098, 0.008, 0.010, 0.002), brassMat);
    cradleBackLeg.position.set(0, 0.052, -0.022);
    cradleBackLeg.rotation.x = -0.44;
    cradleBackLeg.castShadow = true;
    phoneGrp.add(cradleBackLeg);

    // Tilted Smartphone Assembly (0.088m x 0.174m) facing both camera & Khun Nicha
    const phoneTiltPivot = new THREE.Group();
    phoneTiltPivot.position.set(0, 0.082, 0.006);
    phoneTiltPivot.rotation.x = -0.56; // Tilted ~32 deg back so screen faces camera clearly

    const phoneBodyMat = new THREE.MeshPhysicalMaterial({ color: 0x1d232c, roughness: 0.22, metalness: 0.86, clearcoat: 0.48 });
    const phoneChassis = new THREE.Mesh(createBeveledSlabGeo(0.088, 0.010, 0.174, 0.014, 0.0028), phoneBodyMat);
    phoneChassis.rotation.x = Math.PI / 2;
    phoneChassis.castShadow = true; phoneChassis.receiveShadow = true;
    phoneTiltPivot.add(phoneChassis);

    const phoneBezelRing = new THREE.Mesh(createBeveledSlabGeo(0.091, 0.006, 0.177, 0.015, 0.002), brassMat);
    phoneBezelRing.rotation.x = Math.PI / 2;
    phoneBezelRing.position.z = -0.002;
    phoneTiltPivot.add(phoneBezelRing);

    const phoneScreenTex = makeSmartphoneScreenTexture();
    const phoneScreenMat = new THREE.MeshStandardMaterial({
      map: phoneScreenTex,
      emissive: new THREE.Color(0x5eead4),
      emissiveMap: phoneScreenTex,
      emissiveIntensity: 0.36,
      roughness: 0.08,
      metalness: 0.05
    });
    phoneRig.screenMat = phoneScreenMat;

    const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.079, 0.162), phoneScreenMat);
    phoneScreen.position.z = 0.0058;
    phoneTiltPivot.add(phoneScreen);
    phoneGrp.add(phoneTiltPivot);

    // Glowing Desk Halo Ring around Cradle + Floating Speakerphone Soundwave Ring
    const phoneRingMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    phoneRig.ringMat = phoneRingMat;
    const phoneGlowRing = new THREE.Mesh(new THREE.RingGeometry(0.068, 0.092, 36), phoneRingMat);
    phoneGlowRing.rotation.x = -Math.PI / 2;
    phoneGlowRing.position.y = 0.0035;
    phoneRig.ringMesh = phoneGlowRing;
    phoneGrp.add(phoneGlowRing);

    const phoneWaveMat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    phoneRig.waveMat = phoneWaveMat;
    const phoneWaveRing = new THREE.Mesh(new THREE.RingGeometry(0.085, 0.098, 36), phoneWaveMat);
    phoneWaveRing.rotation.x = -Math.PI / 2;
    phoneWaveRing.position.y = 0.042;
    phoneRig.waveMesh = phoneWaveRing;
    phoneGrp.add(phoneWaveRing);

    const phoneTableLight = new THREE.PointLight(0x38bdf8, 0.0, 1.55, 2.0);
    phoneTableLight.position.set(0, 0.14, 0.05);
    phoneGrp.add(phoneTableLight);
    phoneRig.tableLight = phoneTableLight;

    phoneGrp.position.set(-0.24, 0.503, -0.04); // World: (-0.22, 0.503, 0.86)
    phoneGrp.rotation.y = phoneRig.baseRotY;
    phoneRig.group = phoneGrp;
    phoneRig.basePos = phoneGrp.position.clone();
    tableGrp.add(phoneGrp);

    tableGrp.position.set(0.02, 0, 0.90); room.add(tableGrp);
    addContactShadow(room, 0.02, 0.90, 1.05, 0.68, 0.58, 0.018);

    // Soft Feathered Wispy Coffee Vapor Planes (aligned above moved coffee mug)
    const steamGeo = new THREE.PlaneGeometry(0.088, 0.088);
    for (let i = 0; i < 4; i++) {
      const sm = new THREE.Mesh(
        steamGeo,
        new THREE.MeshBasicMaterial({ map: softSteamTex, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide })
      );
      sm.position.set(0.10, 0.62, 1.02);
      sm.rotation.y = (i * Math.PI) / 4;
      sm.userData.phase = i * 0.25;
      room.add(sm); bkkAnim.steam.push(sm);
    }

    // =========================================================================
    // 4. EXTERIOR VICTORY MONUMENT + ATMOSPHERIC HAZE + MULTI-DEPTH SKYLINE
    // =========================================================================
    const vista = new THREE.Group();
    const vmX = bkkAnim.rbCenterX, vmZ = bkkAnim.rbCenterZ, gndY = -12.5;

    scene.fog = new THREE.FogExp2(0xc4d8ec, 0.0046);

    const dynSky = createDynamicSkyCanvas();
    dayNight.skyCtx = dynSky.ctx;
    dayNight.skyTex = dynSky.tex;
    vista.add(new THREE.Mesh(
      new THREE.SphereGeometry(180, 36, 22),
      new THREE.MeshBasicMaterial({ map: dynSky.tex, side: THREE.BackSide, fog: false })
    ));

    const horizonMistMat = new THREE.MeshBasicMaterial({
      color: 0xdbe7f3,
      alphaMap: makeHorizonMistTexture(),
      transparent: true,
      opacity: 0.92,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    });
    dayNight.horizonMistMat = horizonMistMat;
    const horizonMistCyl = new THREE.Mesh(new THREE.CylinderGeometry(132, 132, 46, 48, 1, true), horizonMistMat);
    horizonMistCyl.position.set(-30, gndY + 12, 0);
    vista.add(horizonMistCyl);

    const distantSkylineMat = new THREE.MeshBasicMaterial({ color: 0x9cb3c9, transparent: true, opacity: 0.68, fog: true });
    dayNight.distantSkylineMat = distantSkylineMat;
    for (let ds = 0; ds < 24; ds++) {
      const ang = -Math.PI * 0.45 + (ds / 23) * Math.PI * 0.90;
      const rad = 114 + (ds % 3) * 10;
      const bw = 9 + (ds % 4) * 3.5;
      const bh = 22 + ((ds * 17) % 34);
      const distTower = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw * 0.8), distantSkylineMat);
      distTower.position.set(vmX - Math.cos(ang) * rad * 0.85, gndY + bh * 0.5, vmZ + Math.sin(ang) * rad);
      vista.add(distTower);
    }

    const clMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.40, depthWrite: false, fog: false });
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
    const darkTrim = new THREE.MeshStandardMaterial({ color: 0x2a3038, roughness: 0.46, metalness: 0.44 });

    const cityPlane = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.MeshStandardMaterial({ color: 0x62676d, roughness: 0.95 }));
    cityPlane.rotation.x = -Math.PI / 2; cityPlane.position.set(-60, gndY - 0.12, 0); vista.add(cityPlane);
    const roadRing = new THREE.Mesh(new THREE.RingGeometry(12.2, 21.5, 48), asphaltMat);
    roadRing.rotation.x = -Math.PI / 2; roadRing.position.set(vmX, gndY + 0.02, vmZ); vista.add(roadRing);

    // Victory Monument Landmark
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

    // BTS Elevated Viaduct & 2 Trains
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
      const bW = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.20 });
      const sB = new THREE.MeshStandardMaterial({ color: 0x164a8a, roughness: 0.36 });
      const sR = new THREE.MeshStandardMaterial({ color: 0xc93038, roughness: 0.36 });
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
    bkkAnim.rbCarsMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.15, 0.78, 2.35), new THREE.MeshStandardMaterial({ color: 0xd8dee6, roughness: 0.32, metalness: 0.48 }), 14);
    bkkAnim.rbBusesMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1.55, 1.85, 5.20), new THREE.MeshStandardMaterial({ color: 0x1d5fd1, roughness: 0.38, metalness: 0.20 }), 4);
    for (let i = 0; i < 14; i++) bkkAnim.rbCarData.push({ angle: (i / 14) * Math.PI * 2, radius: 14.0 + (i % 3) * 2.1, speed: 0.11 + (i % 4) * 0.025 });
    for (let i = 0; i < 4; i++) bkkAnim.rbBusData.push({ angle: (i / 4) * Math.PI * 2 + 0.4, radius: 19.2, speed: 0.085 + (i % 2) * 0.015 });
    vista.add(bkkAnim.rbCarsMesh); vista.add(bkkAnim.rbBusesMesh);

    // Stepped Cinematic Bangkok Towers
    const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.18) });
    bkkAnim.beaconMats.push(beaconMat);
    const facadePool = [
      makeCinematicTowerTextures('#dce4ec', '#557fa3', 5, 14, 1),
      makeCinematicTowerTextures('#d2cbc0', '#446582', 6, 16, 2),
      makeCinematicTowerTextures('#e4e0d8', '#4f7394', 4, 12, 3),
      makeCinematicTowerTextures('#bec9d4', '#3a5772', 5, 18, 4)
    ].map(function (fx) {
      return new THREE.MeshStandardMaterial({
        map: fx.map, emissive: new THREE.Color(1, 0.94, 0.78), emissiveMap: fx.emissiveMap,
        emissiveIntensity: 0.35, roughnessMap: fx.roughnessMap, roughness: 0.40, metalness: 0.28
      });
    });
    dayNight.facadeMats = facadePool;

    [
      { x: -72, z: -26, w: 12, h: 38, d: 11, matIdx: 0, spire: true },
      { x: -76, z: -8,  w: 14, h: 30, d: 12, matIdx: 1 },
      { x: -74, z: 14,  w: 13, h: 42, d: 12, matIdx: 3, spire: true },
      { x: -64, z: 32,  w: 12, h: 32, d: 12, matIdx: 2 },
      { x: -58, z: -38, w: 13, h: 34, d: 11, matIdx: 2 },
      { x: -42, z: -44, w: 14, h: 24, d: 11, matIdx: 1 },
      { x: -38, z: 36,  w: 15, h: 26, d: 12, matIdx: 0 },
      { x: -88, z: 3,   w: 14, h: 48, d: 14, matIdx: 3, spire: true }
    ].forEach(function (t) {
      const fMat = facadePool[t.matIdx % facadePool.length];
      const podiumH = t.h * 0.22;
      const pod = new THREE.Mesh(new THREE.BoxGeometry(t.w * 1.14, podiumH, t.d * 1.14), darkTrim);
      pod.position.set(t.x, gndY + podiumH * 0.5, t.z); vista.add(pod);

      const mainH = t.h * 0.86;
      const bldg = new THREE.Mesh(new THREE.BoxGeometry(t.w, mainH, t.d), fMat);
      bldg.position.set(t.x, gndY + mainH * 0.5, t.z); vista.add(bldg);

      const crownH = t.h * 0.16;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.76, crownH, t.d * 0.76), fMat);
      crown.position.set(t.x, gndY + mainH + crownH * 0.5, t.z); vista.add(crown);

      const roofY = gndY + mainH + crownH;
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.80, 0.75, t.d * 0.80), darkTrim);
      parapet.position.set(t.x, roofY + 0.35, t.z); vista.add(parapet);
      if (t.spire) {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 7.6, 8), darkTrim); sp.position.set(t.x, roofY + 3.8, t.z); vista.add(sp);
        const bc = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), beaconMat); bc.position.set(t.x, roofY + 7.7, t.z); vista.add(bc);
      }
    });

    // Adaptive Ultra Exterior Details (Skywalk, Street Lamps, Taxis & Baiyoke II)
    const ultraExteriorGroup = new THREE.Group();
    ultraExteriorGroup.visible = isUltraInitial;

    const skywalkY = gndY + 4.85;
    const skywalkDeck = new THREE.Mesh(new THREE.RingGeometry(21.4, 24.4, 42, 1, -Math.PI * 0.65, Math.PI * 1.42), concMat);
    skywalkDeck.rotation.x = -Math.PI / 2; skywalkDeck.position.set(vmX, skywalkY, vmZ); ultraExteriorGroup.add(skywalkDeck);
    const skywalkRoof = new THREE.Mesh(new THREE.RingGeometry(21.7, 24.1, 42, 1, -Math.PI * 0.65, Math.PI * 1.42), new THREE.MeshStandardMaterial({ color: 0x7b8591, roughness: 0.62, side: THREE.DoubleSide }));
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
    const byTex = makeCinematicTowerTextures('#c8d1da', '#3f5d78', 6, 22, 19);
    const byMat = new THREE.MeshStandardMaterial({ map: byTex.map, emissive: new THREE.Color(1, 0.94, 0.78), emissiveMap: byTex.emissiveMap, emissiveIntensity: 0.35, roughness: 0.42, metalness: 0.30 });
    dayNight.baiyokeMat = byMat;
    const byTower = new THREE.Mesh(new THREE.BoxGeometry(11.5, 58, 11.5), byMat); byTower.position.y = 29; baiyokeGrp.add(byTower);
    const byDeck = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.2, 3.2, 18), darkTrim); byDeck.position.y = 59.5; baiyokeGrp.add(byDeck);
    const byMast = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.52, 14.5, 8), darkTrim); byMast.position.y = 68.0; baiyokeGrp.add(byMast);
    const byBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 8), beaconMat); byBeacon.position.y = 75.3; baiyokeGrp.add(byBeacon);
    baiyokeGrp.position.set(-108, gndY, 18);
    ultraExteriorGroup.add(baiyokeGrp);

    vista.add(ultraExteriorGroup);
    room.add(vista);
    scene.add(room);

    // =========================================================================
    // 5. REAL-TIME 24-HOUR CINEMATIC SKY, FOG & LIGHTING SYNC
    // =========================================================================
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
      dayNight.dayAmt = dayAmt;
      dayNight.goldenAmt = goldenAmt;
      dayNight.nightAmt = nightAmt;

      drawDynamicBangkokSky(dayNight.skyCtx, dayNight.skyTex, h);

      const bgCol = new THREE.Color().setHex(0x8db8e2).lerp(new THREE.Color(0xc97b5d), goldenAmt * 0.65).lerp(new THREE.Color(0x091326), nightAmt);
      const mistCol = new THREE.Color().setHex(0xdce8f4).lerp(new THREE.Color(0xe6a882), goldenAmt * 0.72).lerp(new THREE.Color(0x162036), nightAmt);
      scene.background.copy(bgCol);
      if (scene.fog) scene.fog.color.copy(mistCol);
      if (dayNight.horizonMistMat) dayNight.horizonMistMat.color.copy(mistCol);
      if (dayNight.distantSkylineMat) {
        dayNight.distantSkylineMat.color.setHex(0x9cb3c9).lerp(new THREE.Color(0x9e7164), goldenAmt * 0.65).lerp(new THREE.Color(0x141d30), nightAmt);
      }
      if ('environmentIntensity' in scene) scene.environmentIntensity = 0.44 + dayAmt * 0.44;

      const sunProg = THREE.MathUtils.clamp((h - 6.0) / 12.2, 0, 1);
      lights.sunLight.position.set(-5.2, 1.7 + Math.sin(sunProg * Math.PI) * 2.6, 3.2 - sunProg * 2.8);
      lights.sunLight.color.setHex(0xfff1dc).lerp(new THREE.Color(0xff9e5e), goldenAmt * 0.85).lerp(new THREE.Color(0x6b93c9), nightAmt);
      dayNight.baseSunIntensity = 0.26 + dayAmt * 1.54;
      lights.sunLight.intensity = dayNight.baseSunIntensity * (1.0 - weatherState.rainAmount * 0.34);
      lights.skyFill.color.setHex(0xd2e7ff).lerp(new THREE.Color(0xffb584), goldenAmt * 0.55).lerp(new THREE.Color(0x3a5480), nightAmt);
      lights.skyFill.intensity = 0.18 + dayAmt * 0.42;

      lights.hemiLight.color.setHex(0xf3f7fc).lerp(new THREE.Color(0xffe0c4), goldenAmt * 0.45).lerp(new THREE.Color(0x3c5070), nightAmt);
      lights.hemiLight.groundColor.setHex(0x5c4c3c).lerp(new THREE.Color(0x2a221c), nightAmt * 0.6);
      lights.hemiLight.intensity = 0.36 + dayAmt * 0.22;

      lights.roomFill.intensity = 0.40 + nightAmt * 0.36;
      lights.rimLight.color.setHex(0xffe4bc).lerp(new THREE.Color(0xffc98a), nightAmt * 0.5);
      lights.rimLight.intensity = 0.52 + nightAmt * 0.28;
      lights.lampLight.intensity = 1.32 + nightAmt * 1.50;
      lights.artSpot.intensity = 0.82 + nightAmt * 0.72;
      renderer.toneMappingExposure = 1.04 - nightAmt * 0.08;

      if (dayNight.lampShadeMat) dayNight.lampShadeMat.emissiveIntensity = 0.58 + nightAmt * 1.18;
      for (let wi = 0; wi < dayNight.iesWashMats.length; wi++) {
        dayNight.iesWashMats[wi].opacity = 0.26 + nightAmt * 0.44 + goldenAmt * 0.12;
      }
      for (let bi = 0; bi < dayNight.beamMats.length; bi++) {
        const bm = dayNight.beamMats[bi];
        bm.mat.uniforms.uOpacity.value = Math.max(0, bm.baseOp * (dayAmt + goldenAmt * 0.55));
        bm.mat.uniforms.uColor.value.setHex(0xfff0d4).lerp(new THREE.Color(0xffb36b), goldenAmt * 0.8);
      }
      if (dayNight.cloudMat) {
        dayNight.cloudMat.color.setHex(0xffffff).lerp(new THREE.Color(0xffbfa0), goldenAmt * 0.65).lerp(new THREE.Color(0x24334d), nightAmt);
        dayNight.cloudMat.opacity = 0.18 + dayAmt * 0.24;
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
      if (bkkAnim.sheerDrape) {
        bkkAnim.sheerDrape.rotation.z = Math.sin(t * 0.85) * 0.012;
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

      // Smooth Rain-on-Glass Weather Transition
      const rainLerp = 1 - Math.exp(-dt * 1.45);
      weatherState.rainAmount += (weatherState.targetRain - weatherState.rainAmount) * rainLerp;
      if (Math.abs(weatherState.targetRain - weatherState.rainAmount) < 0.002) {
        weatherState.rainAmount = weatherState.targetRain;
      }
      if (weatherState.rainGlassMesh && weatherState.rainUniforms) {
        const isRainVis = weatherState.rainAmount > 0.005;
        weatherState.rainGlassMesh.visible = isRainVis;
        if (isRainVis) {
          weatherState.rainUniforms.uTime.value = t;
          weatherState.rainUniforms.uRainAmount.value = weatherState.rainAmount;
          weatherState.rainUniforms.uNightAmt.value = dayNight.nightAmt;
          weatherState.rainUniforms.uTint.value
            .setHex(0xdceeff)
            .lerp(new THREE.Color(0xffc99b), dayNight.goldenAmt * 0.65)
            .lerp(new THREE.Color(0x6486b5), dayNight.nightAmt * 0.80);
        }
      }
      if (scene.fog) {
        scene.fog.density = 0.0046 + weatherState.rainAmount * 0.0024;
      }
      lights.sunLight.intensity = dayNight.baseSunIntensity * (1.0 - weatherState.rainAmount * 0.34);

      // Swaying Foliage Gobo Light Dapples
      if (goboRig.meshes.length) {
        const goboVis = Math.max(0.0, (dayNight.dayAmt * 0.85 + dayNight.goldenAmt * 0.55) * (1.0 - weatherState.rainAmount * 0.72));
        for (let gi = 0; gi < goboRig.meshes.length; gi++) {
          const gm = goboRig.meshes[gi];
          const gmat = goboRig.mats[gi];
          const ud = gm.userData;
          gm.position.x = ud.baseX + Math.sin(t * 0.55 + gi * 1.4) * 0.036;
          gm.position.z = ud.baseZ + Math.cos(t * 0.42 + gi * 1.1) * 0.022;
          gm.rotation.z = ud.baseRotZ + Math.sin(t * 0.48 + gi) * 0.018;
          gmat.opacity = ud.baseOp * goboVis;
          gmat.color.setHex(0xfff1d8).lerp(new THREE.Color(0xffb470), dayNight.goldenAmt * 0.85);
        }
      }

      // Feathered Wispy Coffee Vapor Drift
      for (let i = 0; i < bkkAnim.steam.length; i++) {
        const st = bkkAnim.steam[i], ph = (t * 0.48 + st.userData.phase) % 1.0;
        st.position.y = 0.62 + ph * 0.16;
        st.position.x = 0.10 + Math.sin(t * 1.6 + st.userData.phase * 6.28) * 0.016;
        st.rotation.z = Math.sin(t * 1.1 + i) * 0.35;
        st.scale.setScalar(0.65 + ph * 1.15);
        st.material.opacity = Math.sin(ph * Math.PI) * 0.32;
      }

      // Living Smartphone Vibration, Screen Glow & Dual Speakerphone Soundwave Rings
      if (phoneRig.screenMat) {
        if (phoneRig.ringing) {
          const buzzPhase = t % 1.8;
          const isBuzzing = buzzPhase < 0.58;
          const pulse = 0.5 + 0.5 * Math.sin(t * 9.5);
          const waveProg = (t * 1.65) % 1.0;
          phoneRig.screenMat.emissiveIntensity = 1.15 + pulse * 0.90;
          if (phoneRig.ringMat && phoneRig.ringMesh) {
            phoneRig.ringMat.color.setHex(0x34d399).lerp(new THREE.Color(0x38bdf8), pulse);
            phoneRig.ringMat.opacity = 0.45 + pulse * 0.50;
            phoneRig.ringMesh.scale.setScalar(1.0 + pulse * 0.24);
          }
          if (phoneRig.waveMat && phoneRig.waveMesh) {
            phoneRig.waveMat.color.setHex(0x34d399);
            phoneRig.waveMat.opacity = Math.sin(waveProg * Math.PI) * 0.72;
            phoneRig.waveMesh.scale.setScalar(0.85 + waveProg * 1.45);
            phoneRig.waveMesh.position.y = 0.025 + waveProg * 0.14;
          }
          if (phoneRig.tableLight) {
            phoneRig.tableLight.color.setHex(0x34d399).lerp(new THREE.Color(0x38bdf8), pulse);
            phoneRig.tableLight.intensity = 0.42 + pulse * 0.95 + (isBuzzing ? 0.25 : 0.0);
          }
          if (phoneRig.group && phoneRig.basePos) {
            if (isBuzzing) {
              phoneRig.group.position.x = phoneRig.basePos.x + Math.sin(t * 68.0) * 0.0024;
              phoneRig.group.position.z = phoneRig.basePos.z + Math.cos(t * 59.0) * 0.0020;
              phoneRig.group.rotation.y = phoneRig.baseRotY + Math.sin(t * 52.0) * 0.016;
            } else {
              phoneRig.group.position.copy(phoneRig.basePos);
              phoneRig.group.rotation.y = phoneRig.baseRotY;
            }
          }
        } else if (phoneRig.callActive) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
          const waveProg = (t * 0.95) % 1.0;
          phoneRig.screenMat.emissiveIntensity = 0.92 + pulse * 0.55;
          if (phoneRig.ringMat && phoneRig.ringMesh) {
            phoneRig.ringMat.color.setHex(0x38bdf8);
            phoneRig.ringMat.opacity = 0.34 + pulse * 0.42;
            phoneRig.ringMesh.scale.setScalar(1.0 + pulse * 0.18);
          }
          if (phoneRig.waveMat && phoneRig.waveMesh) {
            phoneRig.waveMat.color.setHex(0x5eead4);
            phoneRig.waveMat.opacity = Math.sin(waveProg * Math.PI) * 0.58;
            phoneRig.waveMesh.scale.setScalar(0.85 + waveProg * 1.25);
            phoneRig.waveMesh.position.y = 0.030 + waveProg * 0.12;
          }
          if (phoneRig.tableLight) {
            phoneRig.tableLight.color.setHex(0x38bdf8);
            phoneRig.tableLight.intensity = 0.34 + pulse * 0.36;
          }
          if (phoneRig.group && phoneRig.basePos) {
            phoneRig.group.position.copy(phoneRig.basePos);
            phoneRig.group.rotation.y = phoneRig.baseRotY;
          }
        } else {
          phoneRig.screenMat.emissiveIntensity = 0.24 + 0.06 * Math.sin(t * 1.6);
          if (phoneRig.ringMat) phoneRig.ringMat.opacity = 0.0;
          if (phoneRig.waveMat) phoneRig.waveMat.opacity = 0.0;
          if (phoneRig.tableLight) phoneRig.tableLight.intensity = 0.0;
          if (phoneRig.group && phoneRig.basePos) {
            phoneRig.group.position.copy(phoneRig.basePos);
            phoneRig.group.rotation.y = phoneRig.baseRotY;
          }
        }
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
      setPhoneCallActive: function (active) { phoneRig.callActive = Boolean(active); },
      setPhoneRinging: function (ringing) { phoneRig.ringing = Boolean(ringing); },
      setWeather: function (mode) {
        weatherState.mode = mode === 'rain' ? 'rain' : 'clear';
        weatherState.targetRain = weatherState.mode === 'rain' ? 1.0 : 0.0;
      },
      getWeather: function () { return weatherState.mode; },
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
