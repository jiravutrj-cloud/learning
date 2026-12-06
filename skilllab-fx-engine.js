```javascript
/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB 3D CONSULTATION ROOM ENGINE (v2027.62)
 * ----------------------------------------------------------------------------
 * แทนที่ฉากต้นดอกท้อเดิมทั้งหมดด้วยฉาก 3 มิติเต็มรูปแบบ:
 *   1. ห้องรับรองญาติ ICU ระดับ GPU Ultra (พื้นไม้โอ๊ค, พรมทอ, ผนังหินทราเวอร์ทีน,
 *      ระแนงไม้วอลนัท, ป้ายห้องรับรองญาติ, โต๊ะหิน+ทิชชู่+น้ำอุ่น, เก้าอี้หนัง Auto-Fit)
 *   2. ต้นไทรใบสัก 3 มิติสมจริง (ลำต้นแตกกิ่ง CatmullRomCurve3 + ใบโค้งมีเส้นใบขยับตามลมแอร์)
 *   3. วิวกรุงเทพมหานครภายนอก (ท้องฟ้า Golden Hour, แม่น้ำเจ้าพระยา, สวนสาธารณะ,
 *      วัดไทย, ทางด่วนมีไฟรถวิ่งสวนกัน, ตึกระฟ้าเปิดไฟบางห้องไร้เงาคน และ BTS 2 ขบวน)
 *   4. โหลดโมเดลคุณฌิชาอัตโนมัติ (./Tia_Nicha_CasualSit_BlackHair_20MB.glb)
 *      พร้อมระบบลิปซิงค์ 15 VRC Visemes, สีหน้า 6 อารมณ์, กะพริบตา, สบตา และซิงก์ผมหางม้า
 * ============================================================================
 */
(function (global) {
  'use strict';

  const AUTO_GLB_CANDIDATES = [
    './Tia_Nicha_CasualSit_BlackHair_20MB.glb',
    './assets/Tia_Nicha_CasualSit_BlackHair_20MB.glb',
    './models/Tia_Nicha_CasualSit_BlackHair_20MB.glb'
  ];

  const VRC_VISEMES = [
    { id: 'vrc.v_sil', arkit: {} },
    { id: 'vrc.v_pp',  arkit: { mouthClose: 0.42, mouthPressLeft: 0.30, mouthPressRight: 0.30 } },
    { id: 'vrc.v_ff',  arkit: { mouthRollLower: 0.25, mouthUpperUpLeft: 0.14, mouthUpperUpRight: 0.14 } },
    { id: 'vrc.v_th',  arkit: { jawOpen: 0.12, tongueOut: 0.14 } },
    { id: 'vrc.v_dd',  arkit: { jawOpen: 0.15 } },
    { id: 'vrc.v_kk',  arkit: { jawOpen: 0.18 } },
    { id: 'vrc.v_ch',  arkit: { mouthFunnel: 0.26, jawOpen: 0.12 } },
    { id: 'vrc.v_ss',  arkit: { mouthStretchLeft: 0.20, mouthStretchRight: 0.20, jawOpen: 0.08 } },
    { id: 'vrc.v_nn',  arkit: { jawOpen: 0.12 } },
    { id: 'vrc.v_rr',  arkit: { mouthFunnel: 0.22, jawOpen: 0.14 } },
    { id: 'vrc.v_aa',  arkit: { jawOpen: 0.40 } },
    { id: 'vrc.v_ee',  arkit: { mouthStretchLeft: 0.26, mouthStretchRight: 0.26, jawOpen: 0.14 } },
    { id: 'vrc.v_ih',  arkit: { jawOpen: 0.14, mouthStretchLeft: 0.12, mouthStretchRight: 0.12 } },
    { id: 'vrc.v_oh',  arkit: { mouthFunnel: 0.46, jawOpen: 0.28 } },
    { id: 'vrc.v_ou',  arkit: { mouthPucker: 0.62, mouthFunnel: 0.24, jawOpen: 0.12 } }
  ];
  const VISEME_MAP = Object.fromEntries(VRC_VISEMES.map(function (v) { return [v.id, v]; }));

  const EMOTIONS = {
    SHOCK:    { headPitch: -0.02, headYaw: 0.03, pupilClose: 0.04, tearWet: 0.40, fingerTension: 0.14, morphs: { 'Eye.shock': 0.44, eyeWideLeft: 0.42, eyeWideRight: 0.42, browInnerUp: 0.60, 'Brow.sad.up': 0.22, jawOpen: 0.08, mouthFrownLeft: 0.22, mouthFrownRight: 0.22 } },
    CONFUSED: { headPitch: 0.02,  headYaw: 0.06, pupilClose: 0.18, tearWet: 0.22, fingerTension: 0.08, morphs: { browInnerUp: 0.46, browDownLeft: 0.30, browOuterUpRight: 0.34, eyeSquintLeft: 0.12, mouthFrownLeft: 0.20 } },
    GRIEF:    { headPitch: 0.09,  headYaw: -0.04, pupilClose: 0.10, tearWet: 0.92, fingerTension: 0.18, morphs: { 'Brow.sad.up': 0.76, browInnerUp: 0.72, browDownLeft: 0.14, browDownRight: 0.14, eyeSquintLeft: 0.18, eyeSquintRight: 0.18, mouthFrownLeft: 0.54, mouthFrownRight: 0.54 } },
    ANGRY:    { headPitch: -0.04, headYaw: -0.05, pupilClose: 0.38, tearWet: 0.18, fingerTension: 0.24, morphs: { 'Brow.angry': 0.72, browDownLeft: 0.66, browDownRight: 0.66, eyeSquintLeft: 0.22, eyeSquintRight: 0.22, noseSneerLeft: 0.20, noseSneerRight: 0.20, mouthFrownLeft: 0.44, mouthFrownRight: 0.44, mouthPressLeft: 0.32, mouthPressRight: 0.32 } },
    CALM:     { headPitch: 0.01,  headYaw: 0.01, pupilClose: 0.24, tearWet: 0.20, fingerTension: 0.02, morphs: { mouthSmileLeft: 0.16, mouthSmileRight: 0.16, cheekSquintLeft: 0.06, cheekSquintRight: 0.06 } },
    PEACEFUL: { headPitch: 0.02,  headYaw: 0.02, pupilClose: 0.20, tearWet: 0.38, fingerTension: 0.00, morphs: { mouthSmileLeft: 0.42, mouthSmileRight: 0.42, cheekSquintLeft: 0.18, cheekSquintRight: 0.18, browInnerUp: 0.12 } }
  };

  // Bilingual Phoneme-to-Viseme Parser (TH + EN)
  const LEADING_TH = new Set(['เ', 'แ', 'โ', 'ไ', 'ใ']);
  const IGNORE_TH = new Set(['่', '้', '๊', '๋', '์', '็', 'ๆ', 'ฯ']);
  const TH_CONS = new Set('กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ'.split(''));

  function mapThaiCons(ch) {
    if ('มปพผบภ'.includes(ch)) return { viseme: 'vrc.v_pp', weight: 0.90, dur: 82 };
    if ('ฟฝ'.includes(ch)) return { viseme: 'vrc.v_ff', weight: 0.92, dur: 94 };
    if ('ซสศษ'.includes(ch)) return { viseme: 'vrc.v_ss', weight: 0.84, dur: 90 };
    if ('จชฉฌ'.includes(ch)) return { viseme: 'vrc.v_ch', weight: 0.84, dur: 88 };
    if ('ดตทถธฎฏฐฑฒ'.includes(ch)) return { viseme: 'vrc.v_dd', weight: 0.78, dur: 80 };
    if ('นณลฬ'.includes(ch)) return { viseme: 'vrc.v_nn', weight: 0.76, dur: 80 };
    if (ch === 'ร') return { viseme: 'vrc.v_rr', weight: 0.80, dur: 84 };
    if ('กขฃคฅฆงหฮ'.includes(ch)) return { viseme: 'vrc.v_kk', weight: 0.74, dur: 76 };
    if (ch === 'ว') return { viseme: 'vrc.v_ou', weight: 0.84, dur: 96 };
    if ('ยญ'.includes(ch)) return { viseme: 'vrc.v_ee', weight: 0.76, dur: 84 };
    if (ch === 'อ') return { viseme: 'vrc.v_oh', weight: 0.74, dur: 90 };
    return null;
  }

  function parseTextToVisemes(text) {
    const chars = Array.from(String(text || '').trim());
    const out = [];
    let i = 0;
    const push = function (viseme, weight, dur) { out.push({ viseme: viseme, weight: weight, dur: dur }); };
    while (i < chars.length) {
      const ch = chars[i];
      if (/\s/.test(ch)) { if (out.length && out[out.length - 1].viseme !== 'vrc.v_sil') push('vrc.v_sil', 0, 90); i++; continue; }
      if (/[.,!?…]/.test(ch)) { push('vrc.v_sil', 0, 170); i++; continue; }
      if (IGNORE_TH.has(ch)) { i++; continue; }
      if (LEADING_TH.has(ch) && i + 1 < chars.length && TH_CONS.has(chars[i + 1])) {
        const lv = ch; let c1 = chars[i + 1], step = 2, speakC = c1;
        if (c1 === 'ห' && i + 2 < chars.length && 'มนลรวยงญ'.includes(chars[i + 2])) { speakC = chars[i + 2]; step = 3; }
        while (i + step < chars.length && IGNORE_TH.has(chars[i + step])) step++;
        const cm = mapThaiCons(speakC); if (cm && speakC !== 'อ') push(cm.viseme, cm.weight, cm.dur);
        if (lv === 'เ') push('vrc.v_ee', 0.86, 128);
        else if (lv === 'แ') push('vrc.v_aa', 0.88, 136);
        else if (lv === 'โ') push('vrc.v_oh', 0.90, 136);
        else { push('vrc.v_aa', 0.84, 96); push('vrc.v_ih', 0.76, 96); }
        i += step; continue;
      }
      if (ch === 'า' || ch === 'ะ' || ch === 'ั') { push('vrc.v_aa', 0.90, ch === 'า' ? 136 : 102); i++; continue; }
      if (ch === 'ำ') { push('vrc.v_aa', 0.84, 92); push('vrc.v_pp', 0.88, 82); i++; continue; }
      if (ch === 'ี') { push('vrc.v_ee', 0.90, 132); i++; continue; }
      if (ch === 'ิ' || ch === 'ื' || ch === 'ึ') { push('vrc.v_ih', 0.82, 110); i++; continue; }
      if (ch === 'ู' || ch === 'ุ') { push('vrc.v_ou', 0.90, 130); i++; continue; }
      if (TH_CONS.has(ch)) { const cm = mapThaiCons(ch); if (cm) push(cm.viseme, cm.weight, cm.dur); i++; continue; }
      const lo = ch.toLowerCase();
      if ('mbp'.includes(lo)) push('vrc.v_pp', 0.88, 78);
      else if ('fv'.includes(lo)) push('vrc.v_ff', 0.90, 86);
      else if ('sz'.includes(lo)) push('vrc.v_ss', 0.82, 84);
      else if ('td'.includes(lo)) push('vrc.v_dd', 0.78, 76);
      else if ('nl'.includes(lo)) push('vrc.v_nn', 0.76, 76);
      else if (lo === 'r') push('vrc.v_rr', 0.80, 82);
      else if ('ckgqh'.includes(lo)) push('vrc.v_kk', 0.74, 74);
      else if (lo === 'a') push('vrc.v_aa', 0.88, 118);
      else if (lo === 'e') push('vrc.v_ee', 0.84, 112);
      else if ('iy'.includes(lo)) push('vrc.v_ih', 0.80, 108);
      else if (lo === 'o') push('vrc.v_oh', 0.88, 122);
      else if ('uw'.includes(lo)) push('vrc.v_ou', 0.88, 120);
      i++;
    }
    push('vrc.v_sil', 0, 150);
    return out;
  }

  let threeDepsPromise = null;
  function loadThreeDeps() {
    if (!threeDepsPromise) {
      const importBundle = function (useDirectCdn) {
        const base = useDirectCdn ? 'https://cdn.jsdelivr.net/npm/three@0.165.0' : '';
        return Promise.all([
          import(useDirectCdn ? base + '/build/three.module.js' : 'three'),
          import(useDirectCdn ? base + '/examples/jsm/controls/OrbitControls.js' : 'three/addons/controls/OrbitControls.js'),
          import(useDirectCdn ? base + '/examples/jsm/loaders/GLTFLoader.js' : 'three/addons/loaders/GLTFLoader.js'),
          import(useDirectCdn ? base + '/examples/jsm/loaders/DRACOLoader.js' : 'three/addons/loaders/DRACOLoader.js')
        ]);
      };
      threeDepsPromise = importBundle(false).catch(function () {
        return importBundle(true);
      }).then(function (mods) {
        return {
          THREE: mods[0],
          OrbitControls: mods[1].OrbitControls,
          GLTFLoader: mods[2].GLTFLoader,
          DRACOLoader: mods[3].DRACOLoader
        };
      });
    }
    return threeDepsPromise;
  }

  function mount(container, initOpts) {
    const opts = initOpts || {};
    let disposed = false;
    let rafId = null;

    const state = {
      emotion: opts.initialEmotion || 'SHOCK',
      speaking: false,
      camPreset: opts.initialCam || 'sit',
      timeline: [],
      playStartMs: 0,
      totalDurMs: 0,
      eyeContact: true
    };

    const apiRef = {
      setCameraPreset: null,
      loadGlbBuffer: null,
      lookAtProp: null,
      cleanup: null
    };

    if (!container) {
      return {
        setBloomProgress: function () {}, triggerQiSurge: function () {},
        triggerSilenceRipple: function () {}, triggerEmpathyBurst: function () {},
        triggerTensionPulse: function () {}, setSpeaking: function () {},
        triggerSpeech: function () {}, setEmotion: function () {},
        setCameraPreset: function () {}, lookAtProp: function () {},
        loadGlbFile: function () {}, setMood: function () {},
        setAutoCycle: function () {}, destroy: function () {}
      };
    }

    container.innerHTML = '';

    loadThreeDeps().then(function (deps) {
      if (disposed) return;
      const THREE = deps.THREE;
      const OrbitControls = deps.OrbitControls;
      const GLTFLoader = deps.GLTFLoader;
      const DRACOLoader = deps.DRACOLoader;

      const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
      const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);
      const shadowRes = isMobile ? 2048 : Math.min(4096, renderer.capabilities.maxTextureSize || 2048);

      const getSize = function () {
        return {
          w: Math.max(320, container.clientWidth || window.innerWidth || 1280),
          h: Math.max(320, container.clientHeight || window.innerHeight || 720)
        };
      };
      const sz0 = getSize();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2.0));
      renderer.setSize(sz0.w, sz0.h);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x28231e);

      // Soft Cinematic Golden-Hour PMREM Environment
      (function setupEnv() {
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x4a423a);
        const addScrim = function (pos, look, w, h, c1, c2, mul) {
          const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128;
          const g = cv.getContext('2d');
          const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
          gr.addColorStop(0, c1); gr.addColorStop(1, c2);
          g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
          const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx, color: new THREE.Color(mul, mul, mul), side: THREE.DoubleSide }));
          m.position.set(pos[0], pos[1], pos[2]); m.lookAt(look[0], look[1], look[2]);
          envScene.add(m);
        };
        addScrim([-9.5, 4.0, 2.2], [0, 1, 0], 12, 8.5, '#fff3d6', '#a48868', 1.80);
        addScrim([-3.0, 9.5, 2.0], [0, 0, 0], 13, 10, '#ebf4ff', '#6a7485', 1.28);
        addScrim([8.5, 3.0, 3.2], [0, 1, 0], 10, 8, '#f6e4cc', '#6d5b4a', 1.10);
        addScrim([-4.5, 5.2, -7.8], [0, 1.1, 0], 8.5, 5.2, '#ffe5b8', '#524438', 1.40);
        addScrim([0, -5.5, 1.0], [0, 1, 0], 14, 14, '#846d57', '#3c3127', 0.78);
        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();
        scene.environment = pmrem.fromScene(envScene, 0.05).texture;
        if ('environmentIntensity' in scene) scene.environmentIntensity = 0.82;
        pmrem.dispose();
      })();

      const camera = new THREE.PerspectiveCamera(34, sz0.w / sz0.h, 0.04, 180);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.minDistance = 0.35;
      controls.maxDistance = 4.6;
      controls.maxPolarAngle = Math.PI * 0.56;

      // 6-Point Golden-Hour Lighting (Left Curtain Wall -X -> Right +X)
      scene.add(new THREE.HemisphereLight(0xf6f2ec, 0x5c4c3c, 0.46));
      const sunLight = new THREE.DirectionalLight(0xffebd0, 1.72);
      sunLight.position.set(-5.0, 3.05, 1.85);
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(shadowRes, shadowRes);
      sunLight.shadow.camera.near = 0.5; sunLight.shadow.camera.far = 16.0;
      sunLight.shadow.camera.left = -3.8; sunLight.shadow.camera.right = 3.8;
      sunLight.shadow.camera.top = 3.4; sunLight.shadow.camera.bottom = -1.2;
      sunLight.shadow.bias = -0.00025; sunLight.shadow.normalBias = 0.015; sunLight.shadow.radius = 4.5;
      scene.add(sunLight);

      const skyFill = new THREE.DirectionalLight(0xd9e9ff, 0.50); skyFill.position.set(-3.4, 2.3, 2.8); scene.add(skyFill);
      const roomFill = new THREE.DirectionalLight(0xf5e0c6, 0.40); roomFill.position.set(3.2, 1.6, 2.2); scene.add(roomFill);
      const rimLight = new THREE.DirectionalLight(0xffe0b2, 0.56); rimLight.position.set(-1.6, 2.2, -2.6); scene.add(rimLight);
      const lampLight = new THREE.PointLight(0xffc985, 1.4, 6.4, 1.7); lampLight.position.set(2.15, 1.82, -1.68); scene.add(lampLight);

      // =====================================================================
      // PROCEDURAL PBR TEXTURES (OAK, TRAVERTINE, RUG, LEATHER, SIGN, SKY, BKK)
      // =====================================================================
      function makeOakTex() {
        const w = 512, h = 512;
        const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d');
        const b = document.createElement('canvas'); b.width = w; b.height = h; const bCtx = b.getContext('2d');
        ctx.fillStyle = '#8b6a4b'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#888'; bCtx.fillRect(0, 0, w, h);
        const ph = h / 8;
        for (let i = 0; i < 8; i++) {
          const y = i * ph, d = ((i * 23) % 24) - 12;
          ctx.fillStyle = 'rgb(' + (136 + d) + ',' + (104 + Math.round(d * 0.7)) + ',' + (74 + Math.round(d * 0.5)) + ')';
          ctx.fillRect(0, y + 1, w, ph - 2);
          for (let g = 0; g < 18; g++) {
            const gy = y + 2 + Math.random() * (ph - 4);
            ctx.fillStyle = g % 2 === 0 ? 'rgba(58,36,20,0.16)' : 'rgba(205,172,132,0.10)';
            ctx.fillRect(0, gy, w, 1.5);
          }
          ctx.fillStyle = '#3f2b19'; ctx.fillRect(0, y, w, 2);
          bCtx.fillStyle = '#202020'; bCtx.fillRect(0, y, w, 2);
        }
        const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4); map.anisotropy = maxAniso;
        const bumpMap = new THREE.CanvasTexture(b); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(4, 4); bumpMap.anisotropy = maxAniso;
        return { map: map, bumpMap: bumpMap };
      }

      function makeTravTex() {
        const w = 512, h = 512;
        const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d');
        ctx.fillStyle = '#cfc4b4'; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 110; i++) {
          ctx.fillStyle = i % 3 === 0 ? 'rgba(155,140,122,0.22)' : 'rgba(235,228,216,0.24)';
          ctx.fillRect(0, Math.random() * h, w, 1.5 + Math.random() * 7);
        }
        const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = maxAniso;
        return map;
      }

      function makeRugTex() {
        const w = 256, h = 256;
        const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d');
        ctx.fillStyle = '#b9ad9d'; ctx.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 6) {
          for (let x = 0; x < w; x += 6) {
            ctx.fillStyle = (((x / 6) + (y / 6)) % 2 === 0) ? 'rgba(220,210,196,0.38)' : 'rgba(128,116,102,0.34)';
            ctx.fillRect(x, y, 5, 3);
          }
        }
        const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4); map.anisotropy = maxAniso;
        return map;
      }

      function makeLeatherTex() {
        const w = 256, h = 256;
        const c = document.createElement('canvas'); c.width = w; c.height = h; const ctx = c.getContext('2d');
        const b = document.createElement('canvas'); b.width = w; b.height = h; const bCtx = b.getContext('2d');
        ctx.fillStyle = '#5c4234'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
        for (let i = 0; i < 2400; i++) {
          const x = Math.random() * w, y = Math.random() * h, r = 1 + Math.random() * 2;
          const v = Math.random() > 0.5;
          ctx.fillStyle = v ? 'rgba(128,95,76,0.16)' : 'rgba(40,26,18,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          bCtx.fillStyle = v ? 'rgba(210,210,210,0.30)' : 'rgba(58,58,58,0.30)'; bCtx.beginPath(); bCtx.arc(x, y, r, 0, Math.PI * 2); bCtx.fill();
        }
        const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2.5, 2.5);
        const bumpMap = new THREE.CanvasTexture(b); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2.5, 2.5);
        return { map: map, bumpMap: bumpMap };
      }

      function makeSignTex(thText, enText) {
        const c = document.createElement('canvas'); c.width = 512; c.height = 180; const ctx = c.getContext('2d');
        ctx.fillStyle = '#24201c'; ctx.fillRect(0, 0, 512, 180);
        ctx.strokeStyle = '#d4af72'; ctx.lineWidth = 6; ctx.strokeRect(10, 10, 492, 160);
        ctx.fillStyle = '#f8ecd8'; ctx.font = 'bold 46px Prompt, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(thText, 256, 74);
        ctx.fillStyle = '#d4af72'; ctx.font = '600 22px Inter, sans-serif';
        ctx.fillText(enText, 256, 128);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
        return tex;
      }

      function makeSkyTex() {
        const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, 0, 512);
        g.addColorStop(0.00, '#1e3c68'); g.addColorStop(0.28, '#4a73a3'); g.addColorStop(0.52, '#b5a8a0');
        g.addColorStop(0.68, '#f2be85'); g.addColorStop(0.80, '#fad7a2'); g.addColorStop(1.00, '#8a7868');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 512);
        const sg = ctx.createRadialGradient(256, 330, 6, 256, 330, 220);
        sg.addColorStop(0, 'rgba(255,252,238,0.98)'); sg.addColorStop(0.20, 'rgba(255,226,170,0.68)'); sg.addColorStop(1, 'rgba(248,188,125,0)');
        ctx.fillStyle = sg; ctx.fillRect(0, 0, 1024, 512);
        const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      }

      function makeFacadeTex(baseHex, glassHex, cols, rows, seed) {
        const w = 512, h = 1024;
        const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
        const cEm = document.createElement('canvas'); cEm.width = w; cEm.height = h; const eCtx = cEm.getContext('2d');
        ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h); eCtx.fillStyle = '#000'; eCtx.fillRect(0, 0, w, h);
        const cw = w / cols, rh = h / rows;
        for (let r = 0; r < rows; r++) {
          ctx.fillStyle = 'rgba(18,22,28,0.45)'; ctx.fillRect(0, r * rh, w, 3);
          for (let c = 0; c < cols; c++) {
            const hash = Math.abs(Math.sin((c + 1) * 19.3 + (r + 1) * 41.7 + seed * 7.1) * 43758.5453) % 1;
            const x = c * cw + 5, y = r * rh + 7, ww = cw - 10, wh = rh - 14;
            ctx.fillStyle = glassHex; ctx.fillRect(x, y, ww, wh);
            if (hash > 0.56) {
              const warm = ((hash * 100) % 4) < 3;
              const col = warm ? '#f4cd8e' : '#d5e5f5';
              ctx.fillStyle = col; ctx.fillRect(x + 1, y + 1, ww - 2, wh - 2);
              eCtx.fillStyle = col; eCtx.fillRect(x + 1, y + 1, ww - 2, wh - 2);
              // Clean curtains & window mullions (zero human silhouettes)
              ctx.fillStyle = 'rgba(42,32,26,0.52)';
              ctx.fillRect(x + 1, y + 1, ww * 0.14, wh - 2); ctx.fillRect(x + ww - ww * 0.14 - 1, y + 1, ww * 0.14, wh - 2);
              eCtx.fillStyle = 'rgba(42,32,26,0.52)';
              eCtx.fillRect(x + 1, y + 1, ww * 0.14, wh - 2); eCtx.fillRect(x + ww - ww * 0.14 - 1, y + 1, ww * 0.14, wh - 2);
              ctx.fillStyle = 'rgba(22,26,32,0.68)'; ctx.fillRect(x, y + wh * 0.72, ww, 2);
            }
          }
        }
        const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
        const emissiveMap = new THREE.CanvasTexture(cEm); emissiveMap.colorSpace = THREE.SRGBColorSpace;
        return { map: map, emissiveMap: emissiveMap };
      }

      function makeRiverBump() {
        const c = document.createElement('canvas'); c.width = 256; c.height = 256; const ctx = c.getContext('2d');
        ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 480; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(215,215,215,0.32)' : 'rgba(55,55,55,0.32)';
          ctx.fillRect(Math.random() * 256, Math.random() * 256, 8 + Math.random() * 24, 2);
        }
        const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 18);
        return tex;
      }

      // =====================================================================
      // REALISTIC BOTANICAL FIDDLE-LEAF FIG TREE (ต้นไทรใบสักจริง 3 มิติ)
      // =====================================================================
      const treeLeafPivots = [];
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
        ], 32), new THREE.MeshStandardMaterial({ color: 0xded6ca, roughness: 0.54 }));
        pot.castShadow = true; pot.receiveShadow = true; grp.add(pot);

        const soil = new THREE.Mesh(new THREE.CircleGeometry(0.170, 20), new THREE.MeshStandardMaterial({ color: 0x2c2016, roughness: 0.96 }));
        soil.rotation.x = -Math.PI / 2; soil.position.y = 0.388; grp.add(soil);

        const barkMat = new THREE.MeshStandardMaterial({ color: 0x5a4635, roughness: 0.88 });
        const makeBranch = function (pts, r0, r1) {
          const curve = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
          const segs = 14, radSegs = 8;
          const geo = new THREE.TubeGeometry(curve, segs, 1.0, radSegs, false);
          const pos = geo.attributes.position, cPt = new THREE.Vector3(), v = new THREE.Vector3();
          for (let i = 0; i <= segs; i++) {
            const u = i / segs; curve.getPointAt(u, cPt);
            const r = r0 * (1 - u) + r1 * u;
            for (let j = 0; j <= radSegs; j++) {
              const idx = i * (radSegs + 1) + j;
              v.fromBufferAttribute(pos, idx).sub(cPt).multiplyScalar(r).add(cPt);
              pos.setXYZ(idx, v.x, v.y, v.z);
            }
          }
          geo.computeVertexNormals();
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

        // Leaf Texture (Fiddle-Leaf Silhouette + Veins)
        const makeLeafTex = function (young) {
          const sz = 256, cv = document.createElement('canvas'); cv.width = sz; cv.height = sz; const g = cv.getContext('2d');
          g.beginPath();
          g.moveTo(128, 244);
          g.bezierCurveTo(164, 232, 183, 195, 171, 163);
          g.bezierCurveTo(164, 143, 172, 130, 198, 107);
          g.bezierCurveTo(224, 83, 217, 36, 170, 22);
          g.bezierCurveTo(149, 15, 136, 11, 128, 7);
          g.bezierCurveTo(120, 11, 107, 15, 86, 22);
          g.bezierCurveTo(39, 36, 32, 83, 58, 107);
          g.bezierCurveTo(84, 130, 92, 143, 85, 163);
          g.bezierCurveTo(73, 195, 92, 232, 128, 244);
          g.closePath();
          g.save(); g.clip();
          const lg = g.createLinearGradient(60, 240, 190, 15);
          lg.addColorStop(0, young ? '#2e5d28' : '#18371c');
          lg.addColorStop(0.6, young ? '#4a8838' : '#28572b');
          lg.addColorStop(1, young ? '#6db04a' : '#3a7237');
          g.fillStyle = lg; g.fillRect(0, 0, sz, sz);
          g.strokeStyle = young ? 'rgba(154,209,109,0.72)' : 'rgba(122,174,88,0.62)';
          g.lineWidth = 3.5; g.beginPath(); g.moveTo(128, 246); g.lineTo(128, 16); g.stroke();
          g.lineWidth = 1.8;
          [[212, 180, 46], [182, 148, 56], [150, 114, 68], [116, 76, 74], [82, 46, 56]].forEach(function (p) {
            [-1, 1].forEach(function (s) {
              g.beginPath(); g.moveTo(128, p[0]);
              g.quadraticCurveTo(128 + s * p[2] * 0.6, p[0] - 8, 128 + s * p[2], p[1]);
              g.stroke();
            });
          });
          g.restore();
          const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = maxAniso;
          return tx;
        };

        // Sculpted 3D V-fold arched leaf geometry
        const leafGeo = new THREE.PlaneGeometry(0.24, 0.34, 6, 10);
        leafGeo.translate(0, 0.17, 0);
        const lPos = leafGeo.attributes.position;
        for (let i = 0; i < lPos.count; i++) {
          const nx = lPos.getX(i) / 0.12, ny = lPos.getY(i) / 0.34;
          const z = Math.abs(nx) * 0.022 * Math.sin(ny * Math.PI) + Math.sin(ny * Math.PI * 0.72) * 0.032 - ny * ny * 0.056 + Math.sin(ny * 14) * nx * nx * 0.01;
          lPos.setZ(i, z);
        }
        leafGeo.computeVertexNormals();

        const matureMat = new THREE.MeshPhysicalMaterial({ map: makeLeafTex(false), roughness: 0.36, clearcoat: 0.35, alphaTest: 0.38, side: THREE.DoubleSide });
        const youngMat = new THREE.MeshPhysicalMaterial({ map: makeLeafTex(true), roughness: 0.32, clearcoat: 0.38, alphaTest: 0.38, side: THREE.DoubleSide });
        const petGeo = new THREE.CylinderGeometry(0.002, 0.0028, 0.05, 5); petGeo.translate(0, 0.025, 0);
        const petMat = new THREE.MeshStandardMaterial({ color: 0x475e32, roughness: 0.72 });

        const addCluster = function (curve, count, startU, seed) {
          const pt = new THREE.Vector3();
          for (let i = 0; i < count; i++) {
            const f = count === 1 ? 1 : i / (count - 1);
            curve.getPointAt(Math.min(0.99, startU + f * (1 - startU)), pt);
            const pv = new THREE.Group(); pv.position.copy(pt);
            const az = (i + seed) * 2.39996, pi = 0.44 + (1 - f) * 0.46, ro = Math.sin(i * 4.1 + seed) * 0.24;
            pv.rotation.set(pi, az, ro, 'YXZ');
            const sc = (f > 0.8 ? 0.64 : (1.0 - f * 0.30)) * (0.92 + ((i * 13 + seed) % 8) * 0.02);
            const pet = new THREE.Mesh(petGeo, petMat); pet.scale.setScalar(sc); pv.add(pet);
            const lm = new THREE.Mesh(leafGeo, f > 0.78 ? youngMat : matureMat);
            lm.position.y = 0.04 * sc; lm.scale.setScalar(sc); lm.castShadow = true; pv.add(lm);
            pv.userData = { baseX: pi, baseZ: ro, phase: i * 0.75 + seed };
            treeLeafPivots.push(pv); grp.add(pv);
          }
        };
        addCluster(trunkCurve, 12, 0.72, 1);
        branches.forEach(function (c, idx) { addCluster(c, 12, 0.30, 12 + idx * 17); });
        return grp;
      }

      // =====================================================================
      // BUILD CONSULTATION ROOM + BANGKOK PANORAMIC SKYLINE
      // =====================================================================
      const bkkAnim = { trainA: null, trainB: null, clouds: [], beaconMats: [], carsFwd: null, carsBwd: null, carsFwdD: [], carsBwdD: [], riverBump: null, steam: [] };
      const chairRig = { group: null, seatGroup: null, stemMesh: null };
      const propTargets = { tissuePos: new THREE.Vector3(0.22, 0.60, 0.88), waterPos: new THREE.Vector3(-0.10, 0.58, 0.95) };
      const treeWorldPos = new THREE.Vector3(-1.46, 1.02, -1.24);

      (function buildRoomAndBangkok() {
        const room = new THREE.Group();
        const windowX = -2.35, floorW = 6.2, floorD = 7.4;

        const oak = makeOakTex();
        const travMap = makeTravTex();
        const rugMap = makeRugTex();
        const leather = makeLeatherTex();

        const brassMat = new THREE.MeshStandardMaterial({ color: 0xd2ac6e, roughness: 0.24, metalness: 0.88 });
        const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x352e28, roughness: 0.38, metalness: 0.68 });
        const walnutMat = new THREE.MeshStandardMaterial({ color: 0x523c2c, roughness: 0.52, metalness: 0.04 });
        const travMat = new THREE.MeshStandardMaterial({ map: travMap, roughness: 0.56, metalness: 0.02 });
        const ledWarm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.40, 1.18, 0.86) });

        // Floor & Woven Rug
        const floor = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ map: oak.map, bumpMap: oak.bumpMap, bumpScale: 0.005, roughness: 0.44 }));
        floor.rotation.x = -Math.PI / 2; floor.position.set(windowX + floorW * 0.5, 0, 0.3); floor.receiveShadow = true; room.add(floor);
        const rug = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.014, 2.75), new THREE.MeshStandardMaterial({ map: rugMap, roughness: 0.94 }));
        rug.position.set(0.18, 0.007, 0.35); rug.receiveShadow = true; room.add(rug);

        // Coffered Ceiling & Downlights
        const ceil = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ color: 0xe3dacd, roughness: 0.88 }));
        ceil.rotation.x = Math.PI / 2; ceil.position.set(windowX + floorW * 0.5, 3.08, 0.3); room.add(ceil);
        const coveL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 6.2), ledWarm);
        coveL.position.set(windowX + 0.32, 3.02, 0.2); room.add(coveL);

        // Walls, Travertine Slab, Walnut Slats & Consultation Room Door
        const wallMat = new THREE.MeshStandardMaterial({ color: 0x918171, roughness: 0.86 });
        const backWall = new THREE.Mesh(new THREE.BoxGeometry(floorW, 3.12, 0.14), wallMat);
        backWall.position.set(windowX + floorW * 0.5, 1.56, -2.25); backWall.receiveShadow = true; room.add(backWall);
        const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.12, floorD), wallMat);
        rightWall.position.set(windowX + floorW, 1.56, 0.3); rightWall.receiveShadow = true; room.add(rightWall);

        const travPanel = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.86, 0.035), travMat);
        travPanel.position.set(-0.45, 1.48, -2.16); travPanel.receiveShadow = true; room.add(travPanel);
        for (let i = 0; i < 12; i++) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.94, 0.045), walnutMat);
          slat.position.set(-2.12 + i * 0.115, 1.49, -2.155); slat.castShadow = true; room.add(slat);
        }

        // Consultation Door + Sign ("ห้องรับรองญาติ")
        const doorGrp = new THREE.Group();
        const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b3129, roughness: 0.52 });
        const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.18, 0.06), new THREE.MeshStandardMaterial({ color: 0x8a6d52, roughness: 0.56 }));
        doorLeaf.position.set(0, 1.09, -0.01); doorGrp.add(doorLeaf);
        [-0.54, 0.54].forEach(function (dx) {
          const f = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.24, 0.16), frameMat); f.position.set(dx, 1.12, 0); doorGrp.add(f);
        });
        const fTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.16), frameMat); fTop.position.set(0, 2.24, 0); doorGrp.add(fTop);
        const fGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 1.48), new THREE.MeshPhysicalMaterial({ color: 0xe6edf5, roughness: 0.30, transparent: true, opacity: 0.84 }));
        fGlass.position.set(-0.22, 1.18, 0.025); doorGrp.add(fGlass);
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.06), brassMat); handle.position.set(-0.36, 0.98, 0.05); doorGrp.add(handle);
        const signFace = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.155), new THREE.MeshStandardMaterial({ map: makeSignTex('ห้องรับรองญาติ', 'FAMILY CONSULTATION ROOM'), roughness: 0.35 }));
        signFace.position.set(0.08, 1.56, 0.032); doorGrp.add(signFace);
        doorGrp.position.set(1.08, 0, -2.18); room.add(doorGrp);

        // Curtain Wall Window (-X) + Pleated Drapes + Safe Golden Sunbeam
        const mullMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.36, metalness: 0.65 });
        const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 3.06), new THREE.MeshPhysicalMaterial({ color: 0xedf5ff, roughness: 0.05, clearcoat: 0.8, transparent: true, opacity: 0.10, depthWrite: false }));
        glassPane.rotation.y = Math.PI / 2; glassPane.position.set(windowX, 1.53, 0.3); room.add(glassPane);
        [-2.1, -0.45, 1.2, 2.85].forEach(function (zPos) {
          const vb = new THREE.Mesh(new THREE.BoxGeometry(0.085, 3.08, 0.075), mullMat); vb.position.set(windowX, 1.54, zPos); vb.castShadow = true; room.add(vb);
        });
        [0.04, 1.05, 3.04].forEach(function (yPos) {
          const hb = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 7.0), mullMat); hb.position.set(windowX, yPos, 0.3); room.add(hb);
        });
        const makeDrape = function (w, col, op) {
          const geo = new THREE.PlaneGeometry(w, 2.98, 20, 4);
          const pos = geo.attributes.position;
          for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 26.0) * 0.036);
          geo.computeVertexNormals();
          const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: col, roughness: 0.92, transparent: op < 1, opacity: op, side: THREE.DoubleSide }));
          m.rotation.y = Math.PI / 2; return m;
        };
        const dSheer = makeDrape(0.95, 0xf6efe4, 0.60); dSheer.position.set(windowX + 0.09, 1.53, -1.68); room.add(dSheer);
        const dLinen = makeDrape(0.42, 0x8e7c69, 1.0); dLinen.position.set(windowX + 0.14, 1.53, -1.96); room.add(dLinen);

        // Realistic Botanical Fiddle-Leaf Tree
        const realTree = buildBotanicalTree(brassMat);
        realTree.position.set(treeWorldPos.x, 0, treeWorldPos.z);
        room.add(realTree);

        // Brass Floor Lamp
        const lampGrp = new THREE.Group();
        const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 1.62, 14), brassMat); lPole.position.y = 0.82; lampGrp.add(lPole);
        const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.32, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xf7e7cc, emissive: new THREE.Color(0xffc985), emissiveIntensity: 0.78, roughness: 0.85, side: THREE.DoubleSide }));
        lShade.position.y = 1.66; lampGrp.add(lShade); lampGrp.position.set(2.15, 0, -1.70); room.add(lampGrp);

        // Genuine Leather Swivel Chair (Auto-Fit under Nicha's SkinnedMesh hips)
        const lMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: leather.map, bumpMap: leather.bumpMap, bumpScale: 0.015, roughness: 0.50, metalness: 0.06 });
        const chairGrp = new THREE.Group();
        for (let i = 0; i < 4; i++) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.024, 0.038), brassMat);
          leg.position.set(0, 0.026, 0); leg.rotation.y = (i * Math.PI) / 4; leg.castShadow = true; chairGrp.add(leg);
        }
        const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.0, 20), brassMat);
        stemMesh.position.y = 0.22; stemMesh.scale.y = 0.40; stemMesh.castShadow = true; chairGrp.add(stemMesh);
        const seatGrp = new THREE.Group(); seatGrp.position.y = 0.44;
        const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.30, 0.085, 32), lMat);
        seatCushion.scale.set(1.06, 1.0, 1.08); seatCushion.position.set(0, -0.0425, 0.02); seatCushion.castShadow = true; seatCushion.receiveShadow = true; seatGrp.add(seatCushion);
        const backMat = lMat.clone(); backMat.side = THREE.DoubleSide;
        const backShell = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.33, 0.64, 28, 1, true, Math.PI * 0.62, Math.PI * 0.76), backMat);
        backShell.position.set(0, 0.27, -0.02); backShell.castShadow = true; seatGrp.add(backShell);
        const backTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.358, 0.338, 0.64, 28, 1, true, Math.PI * 0.64, Math.PI * 0.72), walnutMat);
        backTrim.position.set(0, 0.27, -0.024); seatGrp.add(backTrim);
        chairGrp.add(seatGrp); room.add(chairGrp);
        chairRig.group = chairGrp; chairRig.seatGroup = seatGrp; chairRig.stemMesh = stemMesh;

        // Travertine Coffee Table + Tissue Box + Warm Water Glass
        const tableGrp = new THREE.Group();
        const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.030, 0.48), travMat); tTop.position.y = 0.485; tTop.castShadow = true; tTop.receiveShadow = true; tableGrp.add(tTop);
        const tShelf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.020, 0.40), walnutMat); tShelf.position.y = 0.18; tableGrp.add(tShelf);
        [[-0.37, -0.20], [0.37, -0.20], [-0.37, 0.20], [0.37, 0.20]].forEach(function (p) {
          const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.48, 12), brassMat); tl.position.set(p[0], 0.24, p[1]); tableGrp.add(tl);
        });
        const tBox = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.088, 0.115), new THREE.MeshStandardMaterial({ color: 0xe3dcd0, roughness: 0.72 }));
        tBox.position.set(0.20, 0.544, -0.02); tBox.rotation.y = -0.18; tBox.castShadow = true; tableGrp.add(tBox);
        const tPlume = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.085, 10), new THREE.MeshStandardMaterial({ color: 0xfcfcf9, roughness: 0.92, side: THREE.DoubleSide }));
        tPlume.position.set(0.20, 0.618, -0.02); tPlume.rotation.set(0.12, 0.3, 0.24); tableGrp.add(tPlume);
        const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xf2f9ff, roughness: 0.06, clearcoat: 1.0, transparent: true, opacity: 0.44, side: THREE.DoubleSide });
        const glassCup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.105, 20, 1, true), glassMat);
        glassCup.position.set(-0.12, 0.564, 0.05); tableGrp.add(glassCup);
        tableGrp.position.set(0.02, 0, 0.90); room.add(tableGrp);

        const steamGeo = new THREE.SphereGeometry(0.018, 8, 6);
        for (let i = 0; i < 4; i++) {
          const sm = new THREE.Mesh(steamGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false }));
          sm.position.set(-0.10, 0.64, 0.95); sm.userData.phase = i * 0.25;
          room.add(sm); bkkAnim.steam.push(sm);
        }

        // PANORAMIC BANGKOK VISTA OUTSIDE (-X)
        const bkk = new THREE.Group();
        bkk.add(new THREE.Mesh(new THREE.SphereGeometry(135, 32, 20), new THREE.MeshBasicMaterial({ map: makeSkyTex(), side: THREE.BackSide, fog: false })));

        // Golden-Hour Clouds
        const clMat = new THREE.MeshBasicMaterial({ color: 0xffe6c7, transparent: true, opacity: 0.30, depthWrite: false });
        for (let i = 0; i < 8; i++) {
          const cl = new THREE.Group();
          for (let b = 0; b < 3; b++) {
            const pf = new THREE.Mesh(new THREE.SphereGeometry(2.5 + (b % 2) * 0.9, 10, 8), clMat);
            pf.scale.set(2.5, 0.46, 1.1); pf.position.set((b - 1) * 2.4, (b % 2) * 0.4, 0); cl.add(pf);
          }
          cl.position.set(-56 - (i % 3) * 12, 12 + (i % 4) * 3.5, -34 + i * 9);
          cl.userData.speed = 0.18 + (i % 3) * 0.08;
          bkk.add(cl); bkkAnim.clouds.push(cl);
        }

        // Ground, Chao Phraya River & Park Trees
        const cityGround = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ color: 0x454d47, roughness: 0.95 }));
        cityGround.rotation.x = -Math.PI / 2; cityGround.position.set(-48, -24, 0); bkk.add(cityGround);

        const rBump = makeRiverBump(); bkkAnim.riverBump = rBump;
        const river = new THREE.Mesh(new THREE.PlaneGeometry(16, 150), new THREE.MeshStandardMaterial({ color: 0x586b74, bumpMap: rBump, bumpScale: 0.06, roughness: 0.18, metalness: 0.65 }));
        river.rotation.x = -Math.PI / 2; river.rotation.z = 0.16; river.position.set(-64, -23.75, 0); bkk.add(river);

        const park = new THREE.Mesh(new THREE.PlaneGeometry(26, 38), new THREE.MeshStandardMaterial({ color: 0x38613f, roughness: 0.92 }));
        park.rotation.x = -Math.PI / 2; park.position.set(-19, -23.82, -4); bkk.add(park);

        const treeInst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1.4, 1), new THREE.MeshStandardMaterial({ color: 0x2f5a35, roughness: 0.88 }), 55);
        const dum = new THREE.Object3D();
        for (let i = 0; i < 55; i++) {
          const s = 0.7 + ((i * 7) % 10) * 0.10;
          dum.position.set(-9 - ((i * 17.3) % 20), -22.9 + s * 0.3, -21 + ((i * 29.7) % 34));
          dum.scale.set(s * 1.15, s * 0.85, s * 1.15); dum.rotation.y = i; dum.updateMatrix();
          treeInst.setMatrixAt(i, dum.matrix);
        }
        treeInst.instanceMatrix.needsUpdate = true; bkk.add(treeInst);

        // Thai Golden Chedi Temple
        const tGrp = new THREE.Group();
        const tGold = new THREE.MeshStandardMaterial({ color: 0xebb948, roughness: 0.24, metalness: 0.84 });
        const tBase = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.2, 6.4), new THREE.MeshStandardMaterial({ color: 0xe8decb, roughness: 0.76 })); tBase.position.y = 1.1; tGrp.add(tBase);
        const tBell = new THREE.Mesh(new THREE.ConeGeometry(1.9, 6.8, 18), tGold); tBell.position.y = 5.6; tGrp.add(tBell);
        tGrp.position.set(-34, -24, 11.5); bkk.add(tGrp);

        // Elevated Expressway + Moving Headlights/Taillights
        const roadX = -11.5, roadY = -12.5;
        const concMat = new THREE.MeshStandardMaterial({ color: 0x76716a, roughness: 0.88 });
        const hwy = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.7, 130), new THREE.MeshStandardMaterial({ color: 0x2c2f34, roughness: 0.90 }));
        hwy.position.set(roadX, roadY, 0); bkk.add(hwy);
        const carGeo = new THREE.BoxGeometry(0.85, 0.24, 1.65);
        bkkAnim.carsFwd = new THREE.InstancedMesh(carGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.85, 1.4) }), 16);
        bkkAnim.carsBwd = new THREE.InstancedMesh(carGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 0.22, 0.16) }), 16);
        for (let i = 0; i < 16; i++) {
          bkkAnim.carsFwdD.push({ x: roadX - 1.5 + (i % 2) * 1.1, z: -60 + i * 7.5, sp: 7.6 + (i % 4) * 1.3 });
          bkkAnim.carsBwdD.push({ x: roadX + 0.8 + (i % 2) * 1.1, z: -60 + i * 7.2, sp: 8.0 + (i % 3) * 1.5 });
        }
        bkk.add(bkkAnim.carsFwd); bkk.add(bkkAnim.carsBwd);

        // Bangkok High-Rises + Foreground Condo (Lit Windows Only, Zero Silhouettes)
        const darkTrim = new THREE.MeshStandardMaterial({ color: 0x22262c, roughness: 0.48, metalness: 0.45 });
        const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.22, 0.16) });
        bkkAnim.beaconMats.push(beaconMat);
        [
          { x: -25.5, z: -3.4, w: 8.4, h: 31.5, d: 9.4, base: '#47433e', glass: '#223344', cols: 4, rows: 12, seed: 9 },
          { x: -38, z: -15, w: 9.5, h: 36, d: 9.5, base: '#3b414a', glass: '#243548', cols: 5, rows: 15, seed: 1 },
          { x: -47, z: -2,  w: 11,  h: 44, d: 11,  base: '#4a4642', glass: '#2c3d4f', cols: 6, rows: 18, seed: 2, spire: true },
          { x: -32, z: 7.5, w: 8.2, h: 31, d: 8.2, base: '#3e454e', glass: '#203244', cols: 4, rows: 12, seed: 3 },
          { x: -53, z: -19, w: 10.5,h: 49, d: 10.5,base: '#343a44', glass: '#1d2d3e', cols: 5, rows: 20, seed: 4 },
          { x: -43, z: 17,  w: 9.2, h: 34, d: 9.2, base: '#46413d', glass: '#273646', cols: 5, rows: 14, seed: 5 },
          { x: -62, z: -8,  w: 11,  h: 40, d: 10,  base: '#3d4550', glass: '#233446', cols: 6, rows: 16, seed: 6, spire: true },
          { x: -58, z: 12,  w: 10,  h: 37, d: 10,  base: '#4b453f', glass: '#2a3848', cols: 5, rows: 15, seed: 7 },
          { x: -35, z: -29, w: 9.5, h: 33, d: 9.5, base: '#39404a', glass: '#213142', cols: 5, rows: 13, seed: 8 },
          { x: -72, z: 2,   w: 13,  h: 44, d: 12,  base: '#494542', glass: '#293746', cols: 6, rows: 17, seed: 12 }
        ].forEach(function (t) {
          const fx = makeFacadeTex(t.base, t.glass, t.cols, t.rows, t.seed);
          const bldg = new THREE.Mesh(
            new THREE.BoxGeometry(t.w, t.h, t.d),
            new THREE.MeshStandardMaterial({ map: fx.map, emissive: new THREE.Color(1, 0.94, 0.85), emissiveMap: fx.emissiveMap, emissiveIntensity: 0.88, roughness: 0.44, metalness: 0.26 })
          );
          bldg.position.set(t.x, -24 + t.h * 0.5, t.z); bkk.add(bldg);
          if (t.spire) {
            const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 7.5, 8), darkTrim); sp.position.set(t.x, -24 + t.h + 3.75, t.z); bkk.add(sp);
            const bc = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), beaconMat); bc.position.set(t.x, -24 + t.h + 7.6, t.z); bkk.add(bc);
          }
        });

        // Dual-Track BTS Skytrain Viaduct + 2 Opposing 4-Car Trains
        const btsX = -15.5, btsY = -1.65;
        const viaduct = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.95, 118), concMat); viaduct.position.set(btsX, btsY - 0.5, 0); bkk.add(viaduct);
        for (let pz = -48; pz <= 48; pz += 12) {
          const pil = new THREE.Mesh(new THREE.BoxGeometry(1.3, 22.5, 1.4), concMat); pil.position.set(btsX, btsY - 12, pz); bkk.add(pil);
        }
        const buildTrain = function () {
          const tr = new THREE.Group();
          const bW = new THREE.MeshStandardMaterial({ color: 0xebeef2, roughness: 0.32 });
          const sB = new THREE.MeshStandardMaterial({ color: 0x164a8a, roughness: 0.38 });
          const sR = new THREE.MeshStandardMaterial({ color: 0xc93038, roughness: 0.38 });
          const wL = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 1.24, 1.02) });
          for (let c = 0; c < 4; c++) {
            const car = new THREE.Group();
            const h = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.48, 4.35), bW); h.position.y = 0.74; car.add(h);
            const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.16, 4.36), sB); b1.position.y = 0.42; car.add(b1);
            const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 4.36), sR); b2.position.y = 0.56; car.add(b2);
            const wb = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.46, 3.85), wL); wb.position.y = 0.96; car.add(wb);
            car.position.z = (c - 1.5) * 4.55; tr.add(car);
          }
          return tr;
        };
        bkkAnim.trainA = buildTrain(); bkkAnim.trainA.position.set(btsX + 0.95, btsY, 24); bkk.add(bkkAnim.trainA);
        bkkAnim.trainB = buildTrain(); bkkAnim.trainB.position.set(btsX - 0.95, btsY, -36); bkk.add(bkkAnim.trainB);

        room.add(bkk);
        scene.add(room);
      })();

      // =====================================================================
      // NICHA .GLB LOADER (AUTO-LOAD FROM REPO + SAFE SSS + SKINNED SEAT FIT)
      // =====================================================================
      const loader = new GLTFLoader();
      const draco = new DRACOLoader();
      draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
      loader.setDRACOLoader(draco);

      const sssUniforms = {
        uSssLightDir: { value: new THREE.Vector3(-0.6, 0.5, 0.5).normalize() },
        uSssStrength: { value: 0.46 }
      };

      function attachSafeSSS(phys) {
        if (phys.userData.__sssPatched) return;
        phys.userData.__sssPatched = true;
        phys.onBeforeCompile = function (shader) {
          shader.uniforms.uSssLightDir = sssUniforms.uSssLightDir;
          shader.uniforms.uSssStrength = sssUniforms.uSssStrength;
          shader.fragmentShader = shader.fragmentShader
            .replace('#include <common>', '#include <common>\nuniform vec3 uSssLightDir;\nuniform float uSssStrength;')
            .replace('#include <lights_fragment_end>',
              '#include <lights_fragment_end>\n' +
              'if (uSssStrength > 0.001) {\n' +
              '  float sssNdl = dot(geometryNormal, normalize(uSssLightDir));\n' +
              '  float sssBand = smoothstep(-0.45, 0.25, sssNdl) * (1.0 - smoothstep(0.10, 0.72, sssNdl));\n' +
              '  float rimBase = clamp(1.0 - max(0.0, dot(geometryNormal, geometryViewDir)), 0.0001, 1.0);\n' +
              '  reflectedLight.directDiffuse += material.diffuseColor * vec3(0.96, 0.44, 0.36) * (sssBand * 0.24 + pow(rimBase, 2.5) * 0.12) * uSssStrength;\n' +
              '}');
        };
        phys.customProgramCacheKey = function () { return 'nicha_fx_sss_v1'; };
      }

      let activeRoot = null, activeMixer = null, activeClip = null;
      let morphMeshes = [], corneaMats = [];
      const tiaRig = {
        head: null, headRestQ: null, headAxes: null,
        ponyRoot: null, ponyRelMat: null, ponyChain: [],
        fingerChains: [], headWorldPos: new THREE.Vector3(0, 1.16, 0.02)
      };

      const sim = {
        weights: {}, blink: 0, nextBlinkTs: 2.2, doubleBlink: false,
        saccadeX: 0, saccadeY: 0, nextSaccadeTs: 1.8,
        lookPropTarget: null, lookPropEndTs: 0,
        headPitch: 0, headYaw: 0, headRoll: 0,
        prevYaw: 0, prevPitch: 0, hairVelX: 0, hairVelZ: 0, fingerCur: 0
      };

      let camAnim = null;
      function setCameraPreset(preset, instant) {
        state.camPreset = preset || 'sit';
        const headY = tiaRig.headWorldPos.y || 1.16;
        const s = getSize();
        const isPortrait = s.h > s.w;
        const shiftX = isPortrait ? 0.06 : 0.26;
        let goalPos, goalTgt;

        if (state.camPreset === 'tree') {
          goalTgt = new THREE.Vector3(treeWorldPos.x + 0.14, 1.06, treeWorldPos.z);
          goalPos = new THREE.Vector3(treeWorldPos.x + 1.05, 1.24, treeWorldPos.z + (isPortrait ? 1.50 : 1.15));
        } else if (state.camPreset === 'face') {
          goalTgt = new THREE.Vector3(shiftX * 0.35, headY + 0.02, 0.05);
          goalPos = new THREE.Vector3(shiftX * 0.35 + 0.05, headY + 0.04, 0.72);
        } else if (state.camPreset === 'room') {
          goalTgt = new THREE.Vector3(-0.20, 0.96, -0.25);
          goalPos = new THREE.Vector3(1.18, 1.36, 2.45);
        } else {
          goalTgt = new THREE.Vector3(shiftX, headY - 0.22, 0.08);
          goalPos = new THREE.Vector3(shiftX + 0.14, headY - 0.05, isPortrait ? 1.82 : 1.56);
        }

        if (instant) {
          camera.position.copy(goalPos); controls.target.copy(goalTgt); controls.update(); camAnim = null;
        } else {
          camAnim = { goalPos: goalPos, goalTgt: goalTgt };
        }
      }
      apiRef.setCameraPreset = setCameraPreset;
      controls.addEventListener('start', function () { camAnim = null; });

      function loadGlbBuffer(buf) {
        if (disposed || !buf) return;
        loader.parse(buf, '', function (gltf) {
          if (disposed) return;
          if (activeMixer) { activeMixer.stopAllAction(); activeMixer = null; }
          if (activeRoot) scene.remove(activeRoot);
          morphMeshes = []; corneaMats = [];
          tiaRig.head = null; tiaRig.ponyRoot = null; tiaRig.ponyChain = []; tiaRig.fingerChains = [];

          const root = gltf.scene;
          const seenMats = new Map();
          root.traverse(function (obj) {
            if (!obj.isMesh) return;
            const low = (obj.name || '').toLowerCase();
            if (low.includes('bootheel') || low.includes('eye-ref') || low.includes('eyeref') || low.includes('weap_') || low.includes('panty_cover')) obj.visible = false;
            obj.castShadow = true; obj.receiveShadow = true; obj.frustumCulled = false;
            if (obj.morphTargetDictionary && obj.morphTargetInfluences) morphMeshes.push(obj);

            const orig = Array.isArray(obj.material) ? obj.material : [obj.material];
            const next = orig.map(function (m) {
              if (!m) return m;
              if (seenMats.has(m)) return seenMats.get(m);
              const ml = (m.name || '').toLowerCase(), ol = low, all = ml + ' ' + ol;
              const phys = m.isMeshPhysicalMaterial ? m : new THREE.MeshPhysicalMaterial();
              if (!m.isMeshPhysicalMaterial) {
                phys.name = m.name; phys.color.copy(m.color); phys.map = m.map; phys.normalMap = m.normalMap;
                if (m.normalScale) phys.normalScale.copy(m.normalScale);
                phys.roughnessMap = m.roughnessMap; phys.metalnessMap = m.metalnessMap; phys.aoMap = m.aoMap;
                phys.alphaMap = m.alphaMap; phys.roughness = m.roughness; phys.metalness = m.metalness;
                phys.transparent = m.transparent; phys.opacity = m.opacity; phys.alphaTest = m.alphaTest;
                phys.side = m.side; phys.depthWrite = m.depthWrite;
              }
              if (phys.map) { phys.map.colorSpace = THREE.SRGBColorSpace; phys.map.anisotropy = Math.min(8, maxAniso); }
              phys.envMapIntensity = 0.78;
              if (ml.includes('hed_clr') || ml.includes('cornea') || ml.includes('eyeclear') || ml.includes('tear')) {
                phys.transparent = true; phys.opacity = 0.035; phys.alphaTest = 0; phys.depthWrite = false;
                phys.roughness = 0.02; phys.metalness = 0; phys.clearcoat = 1; corneaMats.push(phys);
              } else if (ml.includes('hed_eye') || (ml.includes('eye') && !ml.includes('brow') && !ml.includes('lash'))) {
                phys.metalness = 0; phys.roughness = Math.min(0.14, phys.roughness);
              } else if (all.includes('hair') || all.includes('pony') || all.includes('lash') || ml.includes('hed_las') || all.includes('brow') || ml.includes('hed_brw')) {
                phys.side = THREE.DoubleSide; phys.metalness = 0; phys.roughness = Math.max(0.46, phys.roughness);
                if (phys.map || phys.transparent || phys.alphaTest > 0) { phys.transparent = true; phys.alphaTest = 0.02; phys.depthWrite = false; }
              } else if (/(tshi|shirt|jean|shoe|tenni|sneak|coat|dress|skirt|cloth)/.test(all)) {
                phys.side = THREE.DoubleSide; if (!phys.metalnessMap) phys.metalness = 0; phys.roughness = Math.max(0.68, phys.roughness);
              } else if (!/(teeth|tet|tongue)/.test(all)) {
                attachSafeSSS(phys); phys.metalness = 0; phys.roughness = THREE.MathUtils.clamp(phys.roughness, 0.56, 0.78);
                phys.envMapIntensity = 0.62; phys.specularIntensity = 0.32; phys.sheen = 0.22; phys.sheenRoughness = 0.74; phys.sheenColor = new THREE.Color(0xffd9ce);
              }
              phys.needsUpdate = true; seenMats.set(m, phys); return phys;
            });
            obj.material = Array.isArray(obj.material) ? next : next[0];
          });

          scene.add(root); activeRoot = root;
          if (gltf.animations && gltf.animations.length > 0) {
            activeMixer = new THREE.AnimationMixer(root);
            const clip = gltf.animations.find(function (a) { return a.name.toLowerCase().includes('sit'); }) || gltf.animations[0];
            activeClip = activeMixer.clipAction(clip); activeClip.reset().play(); activeMixer.update(0.02);
          }

          // Ground feet & Auto-Fit Leather Chair beneath SkinnedMesh Hips (Zero Seat Clipping!)
          root.updateMatrixWorld(true);
          const box = new THREE.Box3(), vTmp = new THREE.Vector3();
          root.traverse(function (obj) {
            if (!obj.isMesh || !obj.visible || !obj.geometry || !obj.geometry.attributes.position) return;
            const pos = obj.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 1200));
            for (let i = 0; i < pos.count; i += step) {
              if (obj.isSkinnedMesh && obj.getVertexPosition) obj.getVertexPosition(i, vTmp); else vTmp.fromBufferAttribute(pos, i);
              vTmp.applyMatrix4(obj.matrixWorld);
              if (Number.isFinite(vTmp.y)) box.expandByPoint(vTmp);
            }
          });
          const ctr = new THREE.Vector3(); box.getCenter(ctr);
          root.position.set(-ctr.x, -box.min.y, -ctr.z);
          root.updateMatrixWorld(true);

          let pelvis = null;
          const bones = [];
          root.traverse(function (o) {
            if (!o.isBone) return;
            bones.push(o);
            const lo = (o.name || '').toLowerCase();
            if (!pelvis && /^(root\.x|c_spine_01\.x|spine_01\.x|pelvis|hips)$/.test(lo)) pelvis = o;
            if (!tiaRig.head && /^(head\.x|def[-_.]head|head)$/.test(lo)) tiaRig.head = o;
            if (!tiaRig.ponyRoot && /^(hair_centerweight|ponytail_root)$/.test(lo)) tiaRig.ponyRoot = o;
          });

          const hipPos = new THREE.Vector3(0, 0.52, 0);
          if (pelvis) pelvis.getWorldPosition(hipPos);
          if (tiaRig.head) {
            tiaRig.head.getWorldPosition(tiaRig.headWorldPos);
            tiaRig.headRestQ = tiaRig.head.quaternion.clone();
            const invP = new THREE.Quaternion();
            if (tiaRig.head.parent) tiaRig.head.parent.getWorldQuaternion(invP).invert();
            tiaRig.headAxes = {
              right: new THREE.Vector3(1, 0, 0).applyQuaternion(invP).normalize(),
              up: new THREE.Vector3(0, 1, 0).applyQuaternion(invP).normalize(),
              fwd: new THREE.Vector3(0, 0, 1).applyQuaternion(invP).normalize()
            };
            if (tiaRig.ponyRoot) {
              tiaRig.ponyRelMat = new THREE.Matrix4().multiplyMatrices(tiaRig.head.matrixWorld.clone().invert(), tiaRig.ponyRoot.matrixWorld);
            }
          }

          bones.forEach(function (b) {
            const lo = (b.name || '').toLowerCase();
            const invP = new THREE.Quaternion();
            if (b.parent) b.parent.getWorldQuaternion(invP).invert();
            if (/(spline|pony|bang|strand)/.test(lo) && !/(ctrl|wgt|ik|centerweight)/.test(lo)) {
              tiaRig.ponyChain.push({ bone: b, restQ: b.quaternion.clone(), right: new THREE.Vector3(1, 0, 0).applyQuaternion(invP).normalize(), fwd: new THREE.Vector3(0, 0, 1).applyQuaternion(invP).normalize() });
            } else if (/(thumb|index|middle|ring|pinky)/.test(lo) && !/(base|ctrl|wgt|ik|ref)/.test(lo)) {
              const isL = /(\.l$|_l$|left)/.test(lo);
              tiaRig.fingerChains.push({ bone: b, restQ: b.quaternion.clone(), curlAxis: new THREE.Vector3(isL ? 1 : -1, 0, 0).applyQuaternion(invP).normalize(), seg: lo.includes('3') ? 3 : (lo.includes('2') ? 2 : 1), isThumb: lo.includes('thumb') });
            }
          });

          // Exact SkinnedMesh underside seat measurement
          let minSeatY = Infinity, sumX = 0, sumZ = 0, hits = 0;
          root.traverse(function (obj) {
            if (!obj.isMesh || !obj.visible || !obj.geometry || !obj.geometry.attributes.position) return;
            if (!/(jean|body|whl_by|tia)/i.test(obj.name || '')) return;
            const pos = obj.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 2200));
            for (let i = 0; i < pos.count; i += step) {
              if (obj.isSkinnedMesh && obj.getVertexPosition) obj.getVertexPosition(i, vTmp); else vTmp.fromBufferAttribute(pos, i);
              vTmp.applyMatrix4(obj.matrixWorld);
              const dx = vTmp.x - hipPos.x, dz = vTmp.z - hipPos.z;
              if (dx * dx + dz * dz < 0.048 && vTmp.y > 0.20 && vTmp.y < hipPos.y + 0.05) {
                if (vTmp.y < minSeatY) minSeatY = vTmp.y;
                sumX += vTmp.x; sumZ += vTmp.z; hits++;
              }
            }
          });
          const seatY = Number.isFinite(minSeatY) ? THREE.MathUtils.clamp(minSeatY - 0.008, 0.26, 0.64) : 0.44;
          const seatX = hits > 8 ? (sumX / hits) : hipPos.x;
          const seatZ = hits > 8 ? (sumZ / hits) : hipPos.z;
          chairRig.group.position.set(seatX, 0, seatZ - 0.02);
          chairRig.seatGroup.position.y = seatY;
          const stemH = Math.max(0.10, seatY - 0.10);
          chairRig.stemMesh.scale.y = stemH; chairRig.stemMesh.position.y = 0.02 + stemH * 0.5;

          setCameraPreset(state.camPreset, true);
          if (typeof opts.onModelLoaded === 'function') opts.onModelLoaded(true);
        }, function (err) {
          console.warn('GLB parse error:', err);
        });
      }
      apiRef.loadGlbBuffer = loadGlbBuffer;
      apiRef.lookAtProp = function (propKey) {
        sim.lookPropTarget = propKey === 'water' ? propTargets.waterPos : propTargets.tissuePos;
        sim.lookPropEndTs = clock.elapsedTime + 2.5;
      };

      // Automatic GLB Loader (zero manual upload needed when file is hosted in GitHub Repo!)
      (async function autoFetchNichaGlb() {
        const list = opts.glbUrl ? [opts.glbUrl].concat(AUTO_GLB_CANDIDATES) : AUTO_GLB_CANDIDATES;
        for (let i = 0; i < list.length; i++) {
          if (disposed) return;
          try {
            const res = await fetch(list[i], { cache: 'force-cache' });
            if (!res.ok) continue;
            const ct = String(res.headers.get('content-type') || '').toLowerCase();
            if (ct.includes('text/html')) continue;
            const buf = await res.arrayBuffer();
            if (buf.byteLength > 100 && new DataView(buf).getUint32(0, true) === 0x46546C67) {
              loadGlbBuffer(buf);
              return;
            }
          } catch (_) {}
        }
      })();

      // =====================================================================
      // MAIN 60 FPS RENDER LOOP (NICHA LIVING FACE/BODY + BANGKOK ENVIRONMENT)
      // =====================================================================
      const clock = new THREE.Clock();
      const tmpSun = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), tmpMat = new THREE.Matrix4();
      const tmpInvP = new THREE.Matrix4(), tmpPos = new THREE.Vector3(), tmpSc = new THREE.Vector3();
      const tmpToCam = new THREE.Vector3(), carDum = new THREE.Object3D();

      function onResize() {
        if (disposed) return;
        const s = getSize();
        camera.aspect = s.w / s.h; camera.updateProjectionMatrix(); renderer.setSize(s.w, s.h);
      }
      window.addEventListener('resize', onResize);

      setCameraPreset(state.camPreset, true);

      function tick() {
        if (disposed) return;
        rafId = requestAnimationFrame(tick);
        if (document.hidden) return;
        const dt = Math.min(0.05, clock.getDelta());
        const t = clock.elapsedTime;

        // 1. Botanical Tree AC Breeze Sway
        for (let i = 0; i < treeLeafPivots.length; i++) {
          const pv = treeLeafPivots[i];
          pv.rotation.x = pv.userData.baseX + Math.sin(t * 1.15 + pv.userData.phase) * 0.018;
          pv.rotation.z = pv.userData.baseZ + Math.cos(t * 0.92 + pv.userData.phase * 1.3) * 0.015;
        }

        // 2. Bangkok Skyline Motion (Dual BTS, Expressway Traffic, River, Clouds, Beacons, Warm Water Steam)
        if (bkkAnim.trainA) { bkkAnim.trainA.position.z -= dt * 5.6; if (bkkAnim.trainA.position.z < -56) bkkAnim.trainA.position.z = 56; }
        if (bkkAnim.trainB) { bkkAnim.trainB.position.z += dt * 4.8; if (bkkAnim.trainB.position.z > 56) bkkAnim.trainB.position.z = -56; }
        if (bkkAnim.riverBump) bkkAnim.riverBump.offset.y = (t * 0.025) % 1.0;
        for (let i = 0; i < bkkAnim.beaconMats.length; i++) {
          const p = Math.sin(t * 2.8 + i) > 0.1 ? 2.4 : 0.25;
          bkkAnim.beaconMats[i].color.setRGB(p, 0.18 * (p / 2.4), 0.14 * (p / 2.4));
        }
        for (let i = 0; i < bkkAnim.clouds.length; i++) {
          const cl = bkkAnim.clouds[i]; cl.position.z += dt * (cl.userData.speed || 0.2); if (cl.position.z > 52) cl.position.z = -52;
        }
        if (bkkAnim.carsFwd && bkkAnim.carsBwd) {
          for (let i = 0; i < bkkAnim.carsFwdD.length; i++) {
            const cf = bkkAnim.carsFwdD[i]; cf.z -= dt * cf.sp; if (cf.z < -62) cf.z = 62;
            carDum.position.set(cf.x, -12.0, cf.z); carDum.updateMatrix(); bkkAnim.carsFwd.setMatrixAt(i, carDum.matrix);
            const cb = bkkAnim.carsBwdD[i]; cb.z += dt * cb.sp; if (cb.z > 62) cb.z = -62;
            carDum.position.set(cb.x, -12.0, cb.z); carDum.updateMatrix(); bkkAnim.carsBwd.setMatrixAt(i, carDum.matrix);
          }
          bkkAnim.carsFwd.instanceMatrix.needsUpdate = true; bkkAnim.carsBwd.instanceMatrix.needsUpdate = true;
        }
        for (let i = 0; i < bkkAnim.steam.length; i++) {
          const st = bkkAnim.steam[i], ph = (t * 0.55 + st.userData.phase) % 1.0;
          st.position.y = 0.64 + ph * 0.14; st.position.x = -0.10 + Math.sin(t * 2 + st.userData.phase) * 0.012;
          st.scale.setScalar(0.75 + ph * 0.9); st.material.opacity = Math.sin(ph * Math.PI) * 0.16;
        }

        // 3. Living Nicha (6 Emotions, 15 VRC Lip-Sync, Blink, Gaze, Head + Ponytail Sync, Fingers)
        if (activeRoot) {
          if (activeMixer && activeClip) activeMixer.update(dt);
          const em = EMOTIONS[state.emotion] || EMOTIONS.CALM;
          const target = Object.assign({ 'Pupil.close': em.pupilClose !== undefined ? em.pupilClose : 0.2 }, em.morphs);

          if (corneaMats.length) {
            const targetOp = 0.032 + (em.tearWet || 0.15) * 0.055;
            corneaMats.forEach(function (m) { m.opacity += (targetOp - m.opacity) * Math.min(1, dt * 4); });
          }

          if (t >= sim.nextBlinkTs) {
            const db = t - sim.nextBlinkTs;
            if (db < 0.065) sim.blink = db / 0.065;
            else if (db < 0.175) sim.blink = 1.0 - (db - 0.065) / 0.11;
            else {
              sim.blink = 0;
              if (!sim.doubleBlink && Math.random() < 0.22) { sim.doubleBlink = true; sim.nextBlinkTs = t + 0.16; }
              else { sim.doubleBlink = false; sim.nextBlinkTs = t + 2.4 + Math.random() * 2.8; }
            }
          }
          if (sim.blink > 0.001) { target.eyeBlinkLeft = Math.max(target.eyeBlinkLeft || 0, sim.blink); target.eyeBlinkRight = Math.max(target.eyeBlinkRight || 0, sim.blink); }

          if (t >= sim.nextSaccadeTs) {
            sim.saccadeX = (Math.random() - 0.5) * 0.14; sim.saccadeY = (Math.random() - 0.5) * 0.09;
            sim.nextSaccadeTs = t + 1.5 + Math.random() * 2.2;
          }

          let aimYaw = 0, aimPitch = 0;
          if (sim.lookPropTarget && t < sim.lookPropEndTs) {
            tmpToCam.copy(sim.lookPropTarget).sub(tiaRig.headWorldPos);
            aimYaw = THREE.MathUtils.clamp(Math.atan2(tmpToCam.x, Math.max(0.2, tmpToCam.z)), -0.45, 0.45);
            aimPitch = THREE.MathUtils.clamp(-Math.atan2(tmpToCam.y, Math.hypot(tmpToCam.x, tmpToCam.z)), -0.35, 0.42);
          } else if (state.eyeContact) {
            tmpToCam.copy(camera.position).sub(tiaRig.headWorldPos);
            aimYaw = THREE.MathUtils.clamp(Math.atan2(tmpToCam.x, Math.max(0.25, tmpToCam.z)), -0.48, 0.48);
            aimPitch = THREE.MathUtils.clamp(-Math.atan2(tmpToCam.y, Math.hypot(tmpToCam.x, tmpToCam.z)), -0.24, 0.26);
          }
          const eyeX = THREE.MathUtils.clamp(aimYaw * 0.85 + sim.saccadeX, -0.65, 0.65);
          const eyeY = THREE.MathUtils.clamp(-aimPitch * 0.90 + sim.saccadeY, -0.55, 0.45);
          if (eyeX > 0.02) { target.eyeLookOutLeft = eyeX * 0.55; target.eyeLookInRight = eyeX * 0.55; }
          else if (eyeX < -0.02) { target.eyeLookInLeft = -eyeX * 0.55; target.eyeLookOutRight = -eyeX * 0.55; }
          if (eyeY > 0.02) { target.eyeLookUpLeft = eyeY * 0.50; target.eyeLookUpRight = eyeY * 0.50; }
          else if (eyeY < -0.02) { target.eyeLookDownLeft = -eyeY * 0.55; target.eyeLookDownRight = -eyeY * 0.55; }

          // 15 VRC Visemes Lip-Sync (from timeline or audio speaking fallback)
          let speakEnergy = 0;
          if (state.speaking) {
            const el = performance.now() - state.playStartMs;
            if (state.timeline.length > 0 && el < state.totalDurMs) {
              const cur = state.timeline.find(function (tk) { return el >= tk.start && el < tk.end; });
              if (cur && cur.viseme !== 'vrc.v_sil') {
                const p = (el - cur.start) / Math.max(1, cur.dur);
                const w = cur.weight * (0.45 + 0.55 * Math.sin(Math.min(1, p) * Math.PI * 0.85 + 0.15));
                target[cur.viseme] = Math.max(target[cur.viseme] || 0, w);
                const meta = VISEME_MAP[cur.viseme];
                if (meta && meta.arkit) {
                  Object.entries(meta.arkit).forEach(function (kv) { target[kv[0]] = Math.max(target[kv[0]] || 0, kv[1] * w); });
                }
                speakEnergy = w;
              }
            } else {
              const s1 = Math.max(0, Math.sin(t * 10.5) * Math.cos(t * 4.2));
              const s2 = Math.max(0, Math.sin(t * 7.8 + 1.2));
              target['vrc.v_aa'] = Math.max(target['vrc.v_aa'] || 0, s1 * 0.62);
              target['vrc.v_oh'] = Math.max(target['vrc.v_oh'] || 0, s2 * 0.36);
              target.jawOpen = Math.max(target.jawOpen || 0, s1 * 0.38 + s2 * 0.16);
              speakEnergy = s1 * 0.7;
            }
          }

          const mlr = 1 - Math.exp(-dt * 18.0);
          const keys = new Set(Object.keys(sim.weights).concat(Object.keys(target)));
          keys.forEach(function (k) {
            const n = (sim.weights[k] || 0) + ((target[k] || 0) - (sim.weights[k] || 0)) * mlr;
            if (Math.abs(n) < 1e-4 && !target[k]) delete sim.weights[k]; else sim.weights[k] = n;
          });
          for (let i = 0; i < morphMeshes.length; i++) {
            const mesh = morphMeshes[i], dict = mesh.morphTargetDictionary, inf = mesh.morphTargetInfluences;
            for (const name in dict) { inf[dict[name]] = sim.weights[name] || 0; }
          }

          if (tiaRig.head && tiaRig.headRestQ && tiaRig.headAxes) {
            const nodP = speakEnergy > 0.05 ? Math.sin(t * 4.4) * 0.032 * speakEnergy : Math.sin(t * 1.15) * 0.012;
            const nodY = speakEnergy > 0.05 ? Math.cos(t * 2.4) * 0.028 * speakEnergy : Math.sin(t * 0.52) * 0.016;
            const hlr = 1 - Math.exp(-dt * 5.2);
            sim.headPitch += (((em.headPitch || 0) + aimPitch * 0.34 + nodP) - sim.headPitch) * hlr;
            sim.headYaw += (((em.headYaw || 0) + aimYaw * 0.38 + nodY) - sim.headYaw) * hlr;
            sim.headRoll += ((Math.sin(t * 0.44) * 0.018) - sim.headRoll) * hlr;

            tiaRig.head.quaternion.copy(tiaRig.headRestQ);
            tmpQ.setFromAxisAngle(tiaRig.headAxes.right, sim.headPitch); tiaRig.head.quaternion.premultiply(tmpQ);
            tmpQ.setFromAxisAngle(tiaRig.headAxes.up, sim.headYaw); tiaRig.head.quaternion.premultiply(tmpQ);
            tmpQ.setFromAxisAngle(tiaRig.headAxes.fwd, sim.headRoll); tiaRig.head.quaternion.premultiply(tmpQ);
            tiaRig.head.updateMatrixWorld(true);

            if (tiaRig.ponyRoot && tiaRig.ponyRelMat && tiaRig.ponyRoot.parent) {
              tiaRig.ponyRoot.parent.updateMatrixWorld(true);
              tmpMat.multiplyMatrices(tiaRig.head.matrixWorld, tiaRig.ponyRelMat);
              tmpInvP.copy(tiaRig.ponyRoot.parent.matrixWorld).invert();
              tmpMat.premultiply(tmpInvP).decompose(tmpPos, tmpQ, tmpSc);
              tiaRig.ponyRoot.position.copy(tmpPos); tiaRig.ponyRoot.quaternion.copy(tmpQ);
            }

            const yVel = (sim.headYaw - sim.prevYaw) / Math.max(0.005, dt);
            const pVel = (sim.headPitch - sim.prevPitch) / Math.max(0.005, dt);
            sim.prevYaw = sim.headYaw; sim.prevPitch = sim.headPitch;
            if (tiaRig.ponyChain.length) {
              const pl = 1 - Math.exp(-dt * 4.5);
              sim.hairVelZ += (THREE.MathUtils.clamp(-yVel * 0.055 + Math.sin(t * 1.1) * 0.02, -0.22, 0.22) - sim.hairVelZ) * pl;
              sim.hairVelX += (THREE.MathUtils.clamp(-pVel * 0.045 + Math.cos(t * 0.9) * 0.016, -0.18, 0.18) - sim.hairVelX) * pl;
              for (let i = 0; i < tiaRig.ponyChain.length; i++) {
                const p = tiaRig.ponyChain[i], w = 0.55 + (i % 6) * 0.14;
                p.bone.quaternion.copy(p.restQ);
                tmpQ.setFromAxisAngle(p.fwd, sim.hairVelZ * w); p.bone.quaternion.premultiply(tmpQ);
                tmpQ.setFromAxisAngle(p.right, sim.hairVelX * w); p.bone.quaternion.premultiply(tmpQ);
              }
            }
          }

          if (tiaRig.fingerChains.length) {
            sim.fingerCur += ((em.fingerTension || 0) - sim.fingerCur) * (1 - Math.exp(-dt * 4.0));
            for (let i = 0; i < tiaRig.fingerChains.length; i++) {
              const f = tiaRig.fingerChains[i];
              const ang = (sim.fingerCur + Math.sin(t * 1.4 + i * 0.45) * 0.016) * (f.isThumb ? 0.4 : (f.seg === 2 ? 1.1 : 0.8));
              f.bone.quaternion.copy(f.restQ);
              if (Math.abs(ang) > 1e-4) { tmpQ.setFromAxisAngle(f.curlAxis, ang); f.bone.quaternion.premultiply(tmpQ); }
            }
          }
        }

        if (camAnim) {
          const lr = 1 - Math.exp(-dt * 8.0);
          camera.position.lerp(camAnim.goalPos, lr);
          controls.target.lerp(camAnim.goalTgt, lr);
          if (camera.position.distanceTo(camAnim.goalPos) < 0.004) camAnim = null;
        }
        controls.update();

        tmpSun.copy(sunLight.position).normalize().transformDirection(camera.matrixWorldInverse);
        sssUniforms.uSssLightDir.value.copy(tmpSun);
        renderer.render(scene, camera);
      }

      rafId = requestAnimationFrame(tick);

      apiRef.cleanup = function () {
        window.removeEventListener('resize', onResize);
        if (rafId) cancelAnimationFrame(rafId);
        if (activeMixer) activeMixer.stopAllAction();
        try { draco.dispose(); } catch (_) {}
        controls.dispose();
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      };
    }).catch(function (err) {
      console.error('SkillLab 3D Engine failed to load Three.js:', err);
    });

    return {
      setEmotion: function (emoKey) {
        if (EMOTIONS[emoKey]) state.emotion = emoKey;
      },
      setSpeaking: function (active) {
        state.speaking = Boolean(active);
      },
      triggerSpeech: function (text) {
        const toks = parseTextToVisemes(text);
        let cur = 0;
        state.timeline = toks.map(function (tk) {
          const s = cur; cur += tk.dur;
          return { viseme: tk.viseme, weight: tk.weight, dur: tk.dur, start: s, end: cur };
        });
        state.totalDurMs = cur;
        state.playStartMs = performance.now();
        state.speaking = true;
      },
      setCameraPreset: function (preset) {
        state.camPreset = preset || 'sit';
        if (apiRef.setCameraPreset) apiRef.setCameraPreset(state.camPreset, false);
      },
      lookAtProp: function (propKey) {
        if (apiRef.lookAtProp) apiRef.lookAtProp(propKey);
      },
      loadGlbFile: function (file) {
        if (!file || typeof file.arrayBuffer !== 'function') return;
        file.arrayBuffer().then(function (buf) {
          if (apiRef.loadGlbBuffer) apiRef.loadGlbBuffer(buf);
        }).catch(function () {});
      },
      // Compatibility no-ops so aiskilllab.html calls never break
      setBloomProgress: function () {},
      triggerQiSurge: function () {},
      triggerSilenceRipple: function () {},
      triggerEmpathyBurst: function () {},
      triggerTensionPulse: function () {},
      setMood: function () {},
      setAutoCycle: function () {},
      destroy: function () {
        disposed = true;
        if (apiRef.cleanup) apiRef.cleanup();
      }
    };
  }

  global.RJCLOUD_SKILLLAB_FX = {
    version: '2027.62',
    mode: 'consultation-room-bangkok-3d',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
```
