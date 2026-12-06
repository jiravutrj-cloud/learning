```javascript
/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB 3D GPU ULTRA ENGINE (v2027.54)
 * ภายใน: ห้องรับรองให้คำปรึกษาญาติ อาคารทศมินทราธิราช โรงพยาบาลราชวิถี
 * ภายนอก: วิวอนุสาวรีย์ชัยสมรภูมิ (Victory Monument) + สกายวอล์ก + รถไฟฟ้า BTS 2 ขบวน
 * ----------------------------------------------------------------------------
 * โมดูล ES Module สำหรับ aiskilllab.html (Zero-Build GitHub Pages)
 *   1. GPU Ultra PBR Renderer (ACESFilmic, PCFSoftShadow, PMREM Studio IBL,
 *      6-Point Golden-Hour Lighting + Safe Bloom & CinemaGrade Post-Processing)
 *   2. ห้องรับรองอาคารทศมินทราธิราช: พื้นไม้โอ๊ค PBR, ผนังหินทราเวอร์ทีน, ระแนงวอลนัท,
 *      ป้ายอาคาร, เก้าอี้หนังหมุนได้, โต๊ะหิน+ทิชชู่+น้ำอุ่น, โคมไฟ, ต้นไทรใบสัก 92 ใบ
 *   3. วิวอนุสาวรีย์ชัยสมรภูมิ 3 มิติ: แท่นและยอดอนุสาวรีย์ทรงดาบปลายปืน 5 แฉก,
 *      สกายวอล์กวงเวียนอนุสาวรีย์ชัยฯ, รถวิ่งวนรอบวงเวียน, รถไฟฟ้า BTS 2 ขบวน, ตึกใบหยก 2
 *   4. คุณฌิชา 3 มิติ (Procedural Seated Fallback + รองรับโหลด .GLB อัตโนมัติ)
 *      พร้อม 15-Viseme Lip-Sync ซิงค์เสียง 24kHz Sulafat, สีหน้า 6 อารมณ์ และมุมกล้อง 4 มุม
 * ============================================================================
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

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
const VISEME_MAP = Object.fromEntries(VRC_VISEMES.map(v => [v.id, v]));

const EMOTION_AURA = {
  SHOCK:    { headPitch: -0.02, headYaw:  0.03, pupilClose: 0.05, sunTint: 0xffe4c4, morphs: { 'Eye.shock': 0.44, eyeWideLeft: 0.42, eyeWideRight: 0.42, browInnerUp: 0.60, mouthFrownLeft: 0.22, mouthFrownRight: 0.22 } },
  CONFUSED: { headPitch:  0.02, headYaw:  0.06, pupilClose: 0.18, sunTint: 0xdbeafe, morphs: { browInnerUp: 0.46, browDownLeft: 0.30, browOuterUpRight: 0.34, mouthFrownLeft: 0.20 } },
  GRIEF:    { headPitch:  0.09, headYaw: -0.04, pupilClose: 0.10, sunTint: 0xbae6fd, morphs: { 'Brow.sad.up': 0.76, browInnerUp: 0.72, eyeSquintLeft: 0.18, eyeSquintRight: 0.18, mouthFrownLeft: 0.54, mouthFrownRight: 0.54 } },
  ANGRY:    { headPitch: -0.04, headYaw: -0.05, pupilClose: 0.38, sunTint: 0xfecdd3, morphs: { 'Brow.angry': 0.72, browDownLeft: 0.66, browDownRight: 0.66, noseSneerLeft: 0.20, noseSneerRight: 0.20, mouthFrownLeft: 0.44, mouthFrownRight: 0.44 } },
  CALM:     { headPitch:  0.01, headYaw:  0.01, pupilClose: 0.24, sunTint: 0xffebd0, morphs: { mouthSmileLeft: 0.16, mouthSmileRight: 0.16, cheekSquintLeft: 0.06, cheekSquintRight: 0.06 } },
  PEACEFUL: { headPitch:  0.02, headYaw:  0.02, pupilClose: 0.20, sunTint: 0xfff3d6, morphs: { mouthSmileLeft: 0.42, mouthSmileRight: 0.42, cheekSquintLeft: 0.18, cheekSquintRight: 0.18, browInnerUp: 0.12 } }
};

const MOOD_PRESETS = {
  first_light:    { sunIntensity: 1.35, sunColor: 0xffcfa3, skyFill: 0xa5b4fc, lampIntensity: 1.85, exposure: 0.98, fogCol: 0x26293d },
  golden_sunrise: { sunIntensity: 1.82, sunColor: 0xffebd0, skyFill: 0xd9e9ff, lampIntensity: 1.45, exposure: 1.06, fogCol: 0x3b322b },
  spring_morning: { sunIntensity: 2.05, sunColor: 0xfff8eb, skyFill: 0xe0f2fe, lampIntensity: 0.92, exposure: 1.12, fogCol: 0x4b5c6e }
};

// Bilingual Phoneme-to-15-Viseme Engine (Syncs with Studio 24kHz Sulafat Voice)
const LEADING_TH = new Set(['เ', 'แ', 'โ', 'ไ', 'ใ']);
const IGNORE_TH = new Set(['่', '้', '๊', '๋', '์', '็', 'ๆ', 'ฯ']);
const TH_CONS = new Set('กขฃคฅฆงจฉชซฌญฎฏฐฑฒณดตถทธนบปผฝพฟภมยรลวศษสหฬอฮ'.split(''));

function mapThaiCons(ch) {
  if ('มปพผบภ'.includes(ch)) return { viseme: 'vrc.v_pp', weight: 0.90, dur: 82 };
  if ('ฟฝ'.includes(ch))     return { viseme: 'vrc.v_ff', weight: 0.92, dur: 94 };
  if ('ซสศษ'.includes(ch))   return { viseme: 'vrc.v_ss', weight: 0.84, dur: 90 };
  if ('จชฉฌ'.includes(ch))   return { viseme: 'vrc.v_ch', weight: 0.84, dur: 88 };
  if ('ดตทถธฎฏฐฑฒ'.includes(ch)) return { viseme: 'vrc.v_dd', weight: 0.78, dur: 80 };
  if ('นณลฬ'.includes(ch))   return { viseme: 'vrc.v_nn', weight: 0.76, dur: 80 };
  if (ch === 'ร')            return { viseme: 'vrc.v_rr', weight: 0.80, dur: 84 };
  if ('กขฃคฅฆงหฮ'.includes(ch)) return { viseme: 'vrc.v_kk', weight: 0.74, dur: 76 };
  if (ch === 'ว')            return { viseme: 'vrc.v_ou', weight: 0.84, dur: 96 };
  if ('ยญ'.includes(ch))     return { viseme: 'vrc.v_ee', weight: 0.76, dur: 84 };
  if (ch === 'อ')            return { viseme: 'vrc.v_oh', weight: 0.74, dur: 90 };
  return null;
}

function parseBilingualToVisemes(text) {
  const chars = Array.from(String(text || '').trim());
  const out = [];
  let i = 0;
  const push = (viseme, weight, dur) => out.push({ viseme, weight, dur });
  while (i < chars.length) {
    const ch = chars[i];
    if (/\s/.test(ch)) { if (out.length && out[out.length - 1].viseme !== 'vrc.v_sil') push('vrc.v_sil', 0, 90); i++; continue; }
    if (/[.,!?…]/.test(ch)) { push('vrc.v_sil', 0, 165); i++; continue; }
    if (IGNORE_TH.has(ch)) { i++; continue; }
    if (LEADING_TH.has(ch) && i + 1 < chars.length && TH_CONS.has(chars[i + 1])) {
      const lv = ch; let c1 = chars[i + 1], step = 2, speakC = c1;
      if (c1 === 'ห' && i + 2 < chars.length && 'มนลรวยงญ'.includes(chars[i + 2])) { speakC = chars[i + 2]; step = 3; }
      while (i + step < chars.length && IGNORE_TH.has(chars[i + step])) step++;
      const cm = mapThaiCons(speakC); if (cm && speakC !== 'อ') push(cm.viseme, cm.weight, cm.dur);
      if (lv === 'เ') push('vrc.v_ee', 0.86, 126);
      else if (lv === 'แ') push('vrc.v_aa', 0.88, 134);
      else if (lv === 'โ') push('vrc.v_oh', 0.90, 134);
      else { push('vrc.v_aa', 0.84, 92); push('vrc.v_ih', 0.76, 92); }
      i += step; continue;
    }
    if (ch === 'า' || ch === 'ะ' || ch === 'ั') { push('vrc.v_aa', 0.90, ch === 'า' ? 136 : 102); i++; continue; }
    if (ch === 'ี') { push('vrc.v_ee', 0.90, 132); i++; continue; }
    if (ch === 'ิ' || ch === 'ื' || ch === 'ึ') { push('vrc.v_ih', 0.82, 108); i++; continue; }
    if (ch === 'ู' || ch === 'ุ') { push('vrc.v_ou', 0.90, 130); i++; continue; }
    if (TH_CONS.has(ch)) { const cm = mapThaiCons(ch); if (cm) push(cm.viseme, cm.weight, cm.dur); i++; continue; }
    const lo = ch.toLowerCase();
    if ('mbp'.includes(lo)) push('vrc.v_pp', 0.88, 76);
    else if ('fv'.includes(lo)) push('vrc.v_ff', 0.90, 84);
    else if ('sz'.includes(lo)) push('vrc.v_ss', 0.82, 82);
    else if ('td'.includes(lo)) push('vrc.v_dd', 0.78, 74);
    else if ('nl'.includes(lo)) push('vrc.v_nn', 0.76, 74);
    else if (lo === 'r') push('vrc.v_rr', 0.80, 80);
    else if ('ckgqh'.includes(lo)) push('vrc.v_kk', 0.74, 72);
    else if (lo === 'a') push('vrc.v_aa', 0.88, 114);
    else if (lo === 'e') push('vrc.v_ee', 0.84, 108);
    else if ('iy'.includes(lo)) push('vrc.v_ih', 0.80, 104);
    else if (lo === 'o') push('vrc.v_oh', 0.88, 118);
    else if ('uw'.includes(lo)) push('vrc.v_ou', 0.88, 116);
    i++;
  }
  push('vrc.v_sil', 0, 160);
  return out;
}

/**
 * Mount the 3D GPU Ultra Consultation Room (อาคารทศมินทราธิราช รพ.ราชวิถี)
 * + Victory Monument (อนุสาวรีย์ชัยสมรภูมิ) Vista into container.
 */
function mount(container, initOpts = {}) {
  const noop = {
    setBloomProgress: () => {},
    triggerQiSurge: () => {},
    triggerSilenceRipple: () => {},
    triggerEmpathyBurst: () => {},
    triggerTensionPulse: () => {},
    setSpeaking: () => {},
    triggerLipSync: () => {},
    setEmotion: () => {},
    setMood: () => {},
    setAutoCycle: () => {},
    setCameraPreset: () => {},
    lookAtProp: () => {},
    loadGlbFile: async () => false,
    destroy: () => {}
  };
  if (!container) return noop;

  const isMobileGpu = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const initW = Math.max(320, container.clientWidth || window.innerWidth || 1280);
  const initH = Math.max(480, container.clientHeight || window.innerHeight || 720);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch (_) {
    return noop;
  }

  const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);
  const shadowRes = isMobileGpu ? 2048 : Math.min(4096, renderer.capabilities.maxTextureSize || 2048);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileGpu ? 1.75 : 2.0));
  renderer.setSize(initW, initH);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;cursor:grab;';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x28231e);

  // Soft Cinematic Studio IBL Environment (PMREM)
  function createSoftCinematicEnv(r) {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x4a423a);
    const makeGradCard = (c1, c2, mul) => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(mul, mul, mul), side: THREE.DoubleSide });
    };
    const addScrim = (pos, look, w, h, c1, c2, mul) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), makeGradCard(c1, c2, mul));
      m.position.set(...pos); m.lookAt(...look); envScene.add(m);
    };
    addScrim([-9.5, 4.0, 2.2], [0, 1, 0], 12, 8.5, '#fff3d6', '#a48868', 1.82);
    addScrim([-3.0, 9.5, 2.0], [0, 0, 0], 13, 10, '#ebf4ff', '#6a7485', 1.30);
    addScrim([8.5, 3.0, 3.2], [0, 1, 0], 10, 8, '#f6e4cc', '#6d5b4a', 1.12);
    addScrim([-4.5, 5.2, -7.8], [0, 1.1, 0], 8.5, 5.2, '#ffe5b8', '#524438', 1.44);
    addScrim([0, -5.5, 1.0], [0, 1, 0], 14, 14, '#846d57', '#3c3127', 0.80);
    const pmrem = new THREE.PMREMGenerator(r);
    pmrem.compileEquirectangularShader();
    const rt = pmrem.fromScene(envScene, 0.05);
    pmrem.dispose();
    return rt.texture;
  }

  scene.environment = createSoftCinematicEnv(renderer);
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.86;

  const camera = new THREE.PerspectiveCamera(34, initW / Math.max(1, initH), 0.04, 210);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 0.42;
  controls.maxDistance = 4.6;
  controls.maxPolarAngle = Math.PI * 0.56;

  // 6-Point Golden-Hour Lighting (Sun from Victory Monument Curtain Wall -X)
  scene.add(new THREE.HemisphereLight(0xf6f2ec, 0x5c4c3c, 0.48));

  const sunLight = new THREE.DirectionalLight(0xffebd0, 1.82);
  sunLight.position.set(-5.0, 3.05, 1.85);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(shadowRes, shadowRes);
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 16.0;
  sunLight.shadow.camera.left = -3.8;
  sunLight.shadow.camera.right = 3.8;
  sunLight.shadow.camera.top = 3.4;
  sunLight.shadow.camera.bottom = -1.2;
  sunLight.shadow.bias = -0.00025;
  sunLight.shadow.normalBias = 0.015;
  sunLight.shadow.radius = 4.6;
  scene.add(sunLight);

  const windowSkyFill = new THREE.DirectionalLight(0xd9e9ff, 0.52);
  windowSkyFill.position.set(-3.4, 2.3, 2.8);
  scene.add(windowSkyFill);

  const fillLight = new THREE.DirectionalLight(0xf5e0c6, 0.44);
  fillLight.position.set(3.2, 1.6, 2.2);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe0b2, 0.58);
  rimLight.position.set(-1.6, 2.2, -2.6);
  scene.add(rimLight);

  const lampPoolLight = new THREE.PointLight(0xffc985, 1.45, 6.4, 1.7);
  lampPoolLight.position.set(2.15, 1.82, -1.68);
  scene.add(lampPoolLight);

  // Safe Post-Processing Pipeline (Bloom + CinemaGrade + OutputPass)
  let composer = null, bloomPass = null, cinemaPass = null, useComposer = false;
  const CinemaGradeShader = {
    uniforms: {
      tDiffuse: { value: null },
      uVignette: { value: 0.20 },
      uSharpness: { value: 0.11 },
      uTension: { value: 0.0 },
      uResolution: { value: new THREE.Vector2(initW, initH) }
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uVignette; uniform float uSharpness; uniform float uTension; uniform vec2 uResolution; varying vec2 vUv;
      void main() {
        vec2 texel = 1.0 / max(uResolution, vec2(1.0));
        vec4 col = texture2D(tDiffuse, vUv);
        vec3 blur = (texture2D(tDiffuse, vUv + vec2(0.0, texel.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, texel.y)).rgb +
                     texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)).rgb) * 0.25;
        vec3 rgb = max(col.rgb + (col.rgb - blur) * uSharpness, vec3(0.0));
        float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
        rgb *= mix(vec3(0.96, 0.98, 1.03), vec3(1.03, 1.00, 0.96), smoothstep(0.14, 0.86, luma));
        vec2 d = vUv - vec2(0.5);
        float distSq = dot(d, d);
        rgb *= clamp(1.0 - distSq * uVignette, 0.78, 1.0);
        rgb = mix(rgb, rgb * vec3(1.18, 0.86, 0.88), clamp(distSq * 2.2 * uTension, 0.0, 0.35));
        gl_FragColor = vec4(rgb, col.a);
      }
    `
  };
  try {
    const rt = new THREE.WebGLRenderTarget(initW, initH, {
      type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter
    });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(initW, initH), 0.18, 0.60, 1.08);
    composer.addPass(bloomPass);
    cinemaPass = new ShaderPass(CinemaGradeShader);
    composer.addPass(cinemaPass);
    composer.addPass(new OutputPass());
    useComposer = true;
  } catch (_) {
    useComposer = false;
  }

  // ==========================================================================
  // PBR PROCEDURAL TEXTURE GENERATORS (BOTANICAL TREE + ROOM + BANGKOK)
  // ==========================================================================
  const realTreeLeafPivots = [];

  function makeBarkTextures() {
    const w = 256, h = 512;
    const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
    ctx.fillStyle = '#5a4635'; ctx.fillRect(0, 0, w, h);
    bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      const x = Math.random() * w, y = Math.random() * h, ww = 1.5 + Math.random() * 4, hh = 22 + Math.random() * 68;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(42,30,20,0.38)' : 'rgba(130,108,86,0.24)'; ctx.fillRect(x, y, ww, hh);
      bCtx.fillStyle = i % 2 === 0 ? 'rgba(40,40,40,0.55)' : 'rgba(195,195,195,0.45)'; bCtx.fillRect(x, y, ww, hh);
    }
    for (let r = 0; r < 34; r++) {
      const ry = (r / 34) * h + Math.random() * 8;
      ctx.fillStyle = 'rgba(34,24,16,0.34)'; ctx.fillRect(0, ry, w, 2);
      bCtx.fillStyle = '#303030'; bCtx.fillRect(0, ry, w, 3);
    }
    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(1.5, 4.0); map.anisotropy = maxAniso;
    const bumpMap = new THREE.CanvasTexture(cB);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(1.5, 4.0); bumpMap.anisotropy = maxAniso;
    return { map, bumpMap };
  }

  function makeBotanicalFiddleLeafTextures(isYoung = false) {
    const sz = 512;
    const cCol = document.createElement('canvas'); cCol.width = sz; cCol.height = sz; const ctx = cCol.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = sz; cB.height = sz; const bCtx = cB.getContext('2d');
    const cR = document.createElement('canvas'); cR.width = sz; cR.height = sz; const rCtx = cR.getContext('2d');
    ctx.clearRect(0, 0, sz, sz);
    bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, sz, sz);
    rCtx.fillStyle = '#5a5a5a'; rCtx.fillRect(0, 0, sz, sz);

    const traceLeafPath = (g) => {
      g.beginPath();
      g.moveTo(256, 488);
      g.bezierCurveTo(328, 466, 366, 390, 342, 326);
      g.bezierCurveTo(328, 286, 344, 260, 396, 214);
      g.bezierCurveTo(448, 166, 434, 72, 340, 44);
      g.bezierCurveTo(298, 30, 272, 22, 256, 14);
      g.bezierCurveTo(240, 22, 214, 30, 172, 44);
      g.bezierCurveTo(78, 72, 64, 166, 116, 214);
      g.bezierCurveTo(168, 260, 184, 286, 170, 326);
      g.bezierCurveTo(146, 390, 184, 466, 256, 488);
      g.closePath();
    };

    ctx.save();
    traceLeafPath(ctx);
    ctx.clip();
    const lg = ctx.createLinearGradient(120, 480, 380, 30);
    if (isYoung) {
      lg.addColorStop(0.0, '#2e5d28'); lg.addColorStop(0.45, '#468236'); lg.addColorStop(0.85, '#5da142'); lg.addColorStop(1.0, '#72b54d');
    } else {
      lg.addColorStop(0.0, '#18371c'); lg.addColorStop(0.38, '#234c26'); lg.addColorStop(0.76, '#2f6230'); lg.addColorStop(1.0, '#3a7237');
    }
    ctx.fillStyle = lg; ctx.fillRect(0, 0, sz, sz);
    for (let m = 0; m < 45; m++) {
      const mx = 90 + Math.random() * 332, my = 35 + Math.random() * 430, mr = 18 + Math.random() * 48;
      const mg = ctx.createRadialGradient(mx, my, 2, mx, my, mr);
      mg.addColorStop(0, m % 2 === 0 ? 'rgba(130,195,90,0.09)' : 'rgba(10,32,14,0.12)'); mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    }
    const drawVeins = (g, colMain, colLat, wScale) => {
      g.lineCap = 'round';
      const mGrad = g.createLinearGradient(256, 488, 256, 26);
      mGrad.addColorStop(0, colMain); mGrad.addColorStop(1, colLat);
      g.strokeStyle = mGrad; g.lineWidth = 7.5 * wScale;
      g.beginPath(); g.moveTo(256, 492); g.quadraticCurveTo(259, 255, 256, 26); g.stroke();
      const pairs = [[435, 365, 92, 0.72], [380, 315, 110, 0.85], [322, 248, 125, 0.92], [265, 182, 152, 1.00], [202, 118, 148, 0.95], [140, 74, 118, 0.82], [86, 48, 68, 0.65]];
      pairs.forEach(([y0, y1, span, thick]) => {
        [-1, 1].forEach(side => {
          g.strokeStyle = colLat; g.lineWidth = (3.6 * thick) * wScale;
          g.beginPath(); g.moveTo(256, y0);
          g.bezierCurveTo(256 + side * span * 0.42, y0 - 18, 256 + side * span * 0.85, y1 + 14, 256 + side * span, y1); g.stroke();
          g.lineWidth = (1.8 * thick) * wScale;
          g.beginPath(); g.moveTo(256 + side * span * 0.52, (y0 + y1) * 0.5);
          g.quadraticCurveTo(256 + side * span * 0.72, y1 + 22, 256 + side * span * 0.94, y1 + 32); g.stroke();
        });
      });
    };
    drawVeins(ctx, isYoung ? '#9ad16d' : '#7eb05b', isYoung ? 'rgba(154,209,109,0.68)' : 'rgba(122,174,88,0.58)', 1.0);
    drawVeins(bCtx, '#ececec', '#c8c8c8', 1.35);
    drawVeins(rCtx, '#b5b5b5', '#929292', 1.2);
    traceLeafPath(ctx); ctx.strokeStyle = 'rgba(16, 40, 18, 0.55)'; ctx.lineWidth = 5; ctx.stroke();
    ctx.restore();

    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
    const bumpMap = new THREE.CanvasTexture(cB); bumpMap.anisotropy = maxAniso;
    const roughnessMap = new THREE.CanvasTexture(cR); roughnessMap.anisotropy = maxAniso;
    return { map, bumpMap, roughnessMap };
  }

  function createSculpted3DFiddleLeafGeo() {
    const geo = new THREE.PlaneGeometry(0.24, 0.34, 8, 12);
    geo.translate(0, 0.17, 0);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), nx = x / 0.12, ny = y / 0.34;
      const vFold = Math.abs(nx) * 0.022 * Math.sin(ny * Math.PI);
      const arch = Math.sin(ny * Math.PI * 0.72) * 0.032 - (ny * ny) * 0.056;
      const ruffle = Math.sin(ny * 15.0) * (nx * nx) * 0.011;
      const cup = -(nx * nx) * 0.010 * (1.0 - ny * 0.4);
      pos.setZ(i, vFold + arch + ruffle + cup);
    }
    geo.computeVertexNormals();
    return geo;
  }

  function buildRealisticFiddleLeafTree(brassMat) {
    const grp = new THREE.Group();
    const standMat = new THREE.MeshStandardMaterial({ color: 0x4c3728, roughness: 0.54 });
    const standRing = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.010, 12, 36), brassMat);
    standRing.rotation.x = Math.PI / 2; standRing.position.y = 0.20; grp.add(standRing);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.008, 0.34, 12), standMat);
      leg.position.set(Math.cos(a) * 0.195, 0.17, Math.sin(a) * 0.195); leg.castShadow = true; grp.add(leg);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.008, 0.045, 10), brassMat);
      foot.position.set(Math.cos(a) * 0.195, 0.022, Math.sin(a) * 0.195); grp.add(foot);
    }
    const potProfile = [
      new THREE.Vector2(0.0, 0.06), new THREE.Vector2(0.145, 0.065), new THREE.Vector2(0.185, 0.19),
      new THREE.Vector2(0.196, 0.36), new THREE.Vector2(0.186, 0.42), new THREE.Vector2(0.172, 0.42), new THREE.Vector2(0.168, 0.36)
    ];
    const potMat = new THREE.MeshStandardMaterial({ color: 0xded6ca, roughness: 0.52, metalness: 0.02 });
    const pot = new THREE.Mesh(new THREE.LatheGeometry(potProfile, 36), potMat);
    pot.castShadow = true; pot.receiveShadow = true; grp.add(pot);
    for (let r = 0; r < 28; r++) {
      const a = (r / 28) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.30, 6), potMat);
      rib.position.set(Math.cos(a) * 0.188, 0.25, Math.sin(a) * 0.188); grp.add(rib);
    }
    const soil = new THREE.Mesh(new THREE.CircleGeometry(0.172, 24), new THREE.MeshStandardMaterial({ color: 0x2c2016, roughness: 0.96 }));
    soil.rotation.x = -Math.PI / 2; soil.position.y = 0.388; soil.receiveShadow = true; grp.add(soil);
    const pebbleColors = [0x8b8278, 0x6f685f, 0xa89f93, 0x524b44];
    for (let p = 0; p < 22; p++) {
      const a = p * 2.399, rr = 0.042 + ((p * 37) % 100) * 0.00115;
      const peb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.012 + (p % 3) * 0.004, 1), new THREE.MeshStandardMaterial({ color: pebbleColors[p % pebbleColors.length], roughness: 0.72 }));
      peb.scale.set(1.25, 0.55, 0.95); peb.position.set(Math.cos(a) * rr, 0.392, Math.sin(a) * rr); peb.rotation.set(p, p * 0.7, p * 0.4); grp.add(peb);
    }

    const { map: barkMap, bumpMap: barkBump } = makeBarkTextures();
    const barkMat = new THREE.MeshStandardMaterial({ map: barkMap, bumpMap: barkBump, bumpScale: 0.014, roughness: 0.86 });
    const makeTaperedBranch = (pts, rBase, rTip, radialSegs = 10) => {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
      const tubSegs = 18;
      const geo = new THREE.TubeGeometry(curve, tubSegs, 1.0, radialSegs, false);
      const pos = geo.attributes.position, center = new THREE.Vector3(), vert = new THREE.Vector3();
      for (let i = 0; i <= tubSegs; i++) {
        const u = i / tubSegs; curve.getPointAt(u, center);
        const rad = rBase * (1 - u) + rTip * u;
        for (let j = 0; j <= radialSegs; j++) {
          const idx = i * (radialSegs + 1) + j;
          vert.fromBufferAttribute(pos, idx).sub(center).multiplyScalar(rad).add(center);
          pos.setXYZ(idx, vert.x, vert.y, vert.z);
        }
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, barkMat); mesh.castShadow = true; mesh.receiveShadow = true; grp.add(mesh);
      return curve;
    };

    const trunkCurve = makeTaperedBranch([[0, 0.37, 0], [0.025, 0.62, 0.015], [-0.015, 0.90, -0.020], [0.018, 1.22, 0.012], [0.005, 1.52, 0.002]], 0.027, 0.010, 12);
    const branchCurves = [
      { pts: [[0.012, 0.72, 0.008], [0.14, 0.86, 0.11], [0.27, 1.04, 0.19]], r0: 0.014, r1: 0.005 },
      { pts: [[-0.010, 0.84, -0.014], [-0.15, 1.00, 0.09], [-0.28, 1.18, 0.16]], r0: 0.014, r1: 0.005 },
      { pts: [[-0.008, 0.96, -0.018], [-0.12, 1.14, -0.15], [-0.23, 1.34, -0.24]], r0: 0.013, r1: 0.005 },
      { pts: [[0.014, 1.08, 0.005], [0.16, 1.24, -0.10], [0.28, 1.44, -0.18]], r0: 0.013, r1: 0.005 },
      { pts: [[0.015, 1.24, 0.010], [0.04, 1.42, 0.15], [0.07, 1.62, 0.24]], r0: 0.011, r1: 0.004 },
      { pts: [[0.006, 1.34, 0.004], [-0.10, 1.52, -0.02], [-0.17, 1.72, -0.04]], r0: 0.010, r1: 0.004 }
    ].map(b => makeTaperedBranch(b.pts, b.r0, b.r1, 8));

    const leafGeo = createSculpted3DFiddleLeafGeo();
    const matureTex = makeBotanicalFiddleLeafTextures(false);
    const youngTex  = makeBotanicalFiddleLeafTextures(true);
    const makeLeafMat = (tex, tintHex) => new THREE.MeshPhysicalMaterial({
      color: tintHex, map: tex.map, bumpMap: tex.bumpMap, bumpScale: 0.007,
      roughnessMap: tex.roughnessMap, roughness: 0.34, metalness: 0.02,
      clearcoat: 0.38, clearcoatRoughness: 0.28, alphaTest: 0.38, side: THREE.DoubleSide
    });
    const leafMats = [makeLeafMat(matureTex, 0xffffff), makeLeafMat(matureTex, 0xebf5e6), makeLeafMat(youngTex, 0xf4ffe8)];
    const petioleGeo = new THREE.CylinderGeometry(0.0020, 0.0028, 0.055, 6); petioleGeo.translate(0, 0.025, 0);
    const petioleMat = new THREE.MeshStandardMaterial({ color: 0x475e32, roughness: 0.72 });

    const addLeafClusterAlongCurve = (curve, count, startU, endU, sizeMin, sizeMax, seedOffset) => {
      const pt = new THREE.Vector3();
      for (let i = 0; i < count; i++) {
        const frac = count === 1 ? 1.0 : i / (count - 1);
        curve.getPointAt(Math.min(0.99, startU + frac * (endU - startU)), pt);
        const pivot = new THREE.Group(); pivot.position.copy(pt);
        const azim = (i + seedOffset) * 2.39996 + (Math.sin(i * 5.7 + seedOffset) * 0.22);
        const pitch = 0.42 + (1.0 - frac) * 0.48 + Math.cos(i * 3.1 + seedOffset) * 0.14;
        const roll = Math.sin(i * 4.3 + seedOffset) * 0.26;
        pivot.rotation.set(pitch, azim, roll, 'YXZ');
        const isTipYoung = frac > 0.80;
        const sc = (isTipYoung ? sizeMin * 0.85 : (sizeMax - frac * (sizeMax - sizeMin))) * (0.90 + ((i * 19 + seedOffset) % 10) * 0.02);
        const petiole = new THREE.Mesh(petioleGeo, petioleMat); petiole.scale.setScalar(sc); pivot.add(petiole);
        const leafMesh = new THREE.Mesh(leafGeo, leafMats[isTipYoung ? 2 : ((i + seedOffset) % 2)]);
        leafMesh.position.y = 0.042 * sc; leafMesh.scale.set(sc * (0.94 + (i % 3) * 0.06), sc, sc);
        leafMesh.castShadow = true; leafMesh.receiveShadow = true; pivot.add(leafMesh);
        pivot.userData.baseRotX = pitch; pivot.userData.baseRotZ = roll; pivot.userData.phase = (i * 0.73 + seedOffset * 1.4);
        realTreeLeafPivots.push(pivot); grp.add(pivot);
      }
    };

    addLeafClusterAlongCurve(trunkCurve, 14, 0.72, 1.0, 0.65, 1.05, 1);
    branchCurves.forEach((c, idx) => addLeafClusterAlongCurve(c, 13, 0.28, 1.0, 0.62, 1.02, 10 + idx * 17));
    return grp;
  }

  function makeOakFloorTextures() {
    const w = 1024, h = 1024;
    const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
    const cR = document.createElement('canvas'); cR.width = w; cR.height = h; const rCtx = cR.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
    ctx.fillStyle = '#8b6a4b'; ctx.fillRect(0, 0, w, h); rCtx.fillStyle = '#7e7e7e'; rCtx.fillRect(0, 0, w, h); bCtx.fillStyle = '#888888'; bCtx.fillRect(0, 0, w, h);
    const planks = 10, ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const y = i * ph, d = ((i * 29) % 26) - 13;
      ctx.fillStyle = `rgb(${136 + d}, ${104 + Math.round(d * 0.7)}, ${74 + Math.round(d * 0.5)})`; ctx.fillRect(0, y + 1, w, ph - 2);
      const rv = 104 + ((i * 19) % 34); rCtx.fillStyle = `rgb(${rv},${rv},${rv})`; rCtx.fillRect(0, y + 1, w, ph - 2);
      for (let g = 0; g < 32; g++) {
        const gy = y + 2 + Math.random() * (ph - 4);
        ctx.fillStyle = g % 2 === 0 ? 'rgba(58,36,20,0.16)' : 'rgba(205,172,132,0.10)'; ctx.fillRect(0, gy, w, 1.5);
        bCtx.fillStyle = g % 2 === 0 ? 'rgba(95,95,95,0.28)' : 'rgba(170,170,170,0.22)'; bCtx.fillRect(0, gy, w, 1.5);
      }
      ctx.fillStyle = '#3f2b19'; ctx.fillRect(0, y, w, 2); bCtx.fillStyle = '#181818'; bCtx.fillRect(0, y, w, 3);
      const jx = ((i * 397) % (w - 160)) + 80; ctx.fillRect(jx, y, 2, ph); bCtx.fillRect(jx, y, 3, ph);
    }
    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(4, 4); map.anisotropy = maxAniso;
    const roughnessMap = new THREE.CanvasTexture(cR); roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping; roughnessMap.repeat.set(4, 4); roughnessMap.anisotropy = maxAniso;
    const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(4, 4); bumpMap.anisotropy = maxAniso;
    return { map, roughnessMap, bumpMap };
  }

  function makeTravertineTextures() {
    const w = 512, h = 512;
    const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
    ctx.fillStyle = '#cfc4b4'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
    for (let i = 0; i < 120; i++) {
      const y = Math.random() * h, th = 1.5 + Math.random() * 8;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(155,140,122,0.22)' : 'rgba(235,228,216,0.24)'; ctx.fillRect(0, y, w, th);
      bCtx.fillStyle = i % 3 === 0 ? 'rgba(92,92,92,0.26)' : 'rgba(164,164,164,0.22)'; bCtx.fillRect(0, y, w, th * 0.7);
    }
    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = maxAniso;
    const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2, 2); bumpMap.anisotropy = maxAniso;
    return { map, bumpMap };
  }

  function makeWovenRugTextures() {
    const w = 512, h = 512;
    const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
    ctx.fillStyle = '#b9ad9d'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 6) {
      for (let x = 0; x < w; x += 6) {
        const alt = ((x / 6) + (y / 6)) % 2 === 0;
        ctx.fillStyle = alt ? 'rgba(220,210,196,0.38)' : 'rgba(128,116,102,0.34)'; ctx.fillRect(x, y, 5, 3);
        bCtx.fillStyle = alt ? '#b8b8b8' : '#525252'; bCtx.fillRect(x, y, 5, 3);
      }
    }
    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 3); map.anisotropy = maxAniso;
    const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 3); bumpMap.anisotropy = maxAniso;
    return { map, bumpMap };
  }

  function makeLeatherTextures() {
    const w = 512, h = 512;
    const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
    const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
    ctx.fillStyle = '#5c4234'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * w, y = Math.random() * h, r = 1 + Math.random() * 2.4, v = Math.random() > 0.5;
      ctx.fillStyle = v ? 'rgba(128,95,76,0.16)' : 'rgba(40,26,18,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      bCtx.fillStyle = v ? 'rgba(210,210,210,0.30)' : 'rgba(58,58,58,0.30)'; bCtx.beginPath(); bCtx.arc(x, y, r, 0, Math.PI * 2); bCtx.fill();
    }
    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2.5, 2.5); map.anisotropy = maxAniso;
    const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2.5, 2.5); bumpMap.anisotropy = maxAniso;
    return { map, bumpMap };
  }

  function makeHospitalPlaqueTexture() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 192; const ctx = c.getContext('2d');
    ctx.fillStyle = '#25211e'; ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = '#d2ac6e'; ctx.lineWidth = 6; ctx.strokeRect(10, 10, 492, 172);
    ctx.fillStyle = '#e8d2a6'; ctx.textAlign = 'center';
    ctx.font = '700 22px "Prompt", sans-serif';
    ctx.fillText('อาคารทศมินทราธิราช • โรงพยาบาลราชวิถี', 256, 76);
    ctx.fillStyle = '#99f6e4'; ctx.font = '600 16px "Anuphan", sans-serif';
    ctx.fillText('ห้องให้คำปรึกษาครอบครัว • ศูนย์ความเป็นเลิศด้านปลูกถ่ายอวัยวะ', 256, 114);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '500 13px "Inter", sans-serif';
    ctx.fillText('THOTSAMINTHRATHIRAT BUILDING • RAJAVITHI HOSPITAL', 256, 148);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    return tex;
  }

  function makeGoldenSkyTexture() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.00, '#1e3c68'); g.addColorStop(0.30, '#4a73a3'); g.addColorStop(0.54, '#b5a8a0');
    g.addColorStop(0.70, '#f2be85'); g.addColorStop(0.82, '#fad7a2'); g.addColorStop(1.00, '#8a7868');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 512);
    const sg = ctx.createRadialGradient(256, 330, 6, 256, 330, 220);
    sg.addColorStop(0, 'rgba(255,252,238,0.98)'); sg.addColorStop(0.22, 'rgba(255,226,170,0.65)'); sg.addColorStop(1, 'rgba(248,188,125,0)');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, 1024, 512);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeBangkokFacadeTextures(baseHex, glassHex, cols, rows, seed) {
    const w = 512, h = 1024;
    const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
    const cEm = document.createElement('canvas'); cEm.width = w; cEm.height = h; const eCtx = cEm.getContext('2d');
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h); eCtx.fillStyle = '#000000'; eCtx.fillRect(0, 0, w, h);
    const cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hash = Math.abs(Math.sin((c + 1) * 19.3 + (r + 1) * 41.7 + seed * 7.1) * 43758.5453) % 1;
        const x = c * cw + 5, y = r * rh + 7, ww = cw - 10, wh = rh - 14;
        ctx.fillStyle = glassHex; ctx.fillRect(x, y, ww, wh);
        if (hash > 0.54) {
          const warm = ((hash * 100) % 4) < 3;
          const col = warm ? '#f7d092' : '#d5e6f7';
          ctx.fillStyle = col; ctx.fillRect(x + 1, y + 1, ww - 2, wh - 2);
          eCtx.fillStyle = col; eCtx.fillRect(x + 1, y + 1, ww - 2, wh - 2);
        }
      }
    }
    const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
    const emissiveMap = new THREE.CanvasTexture(cEm); emissiveMap.colorSpace = THREE.SRGBColorSpace;
    return { map, emissiveMap };
  }

  // ==========================================================================
  // 3D VICTORY MONUMENT (อนุสาวรีย์ชัยสมรภูมิ) + ROUNDABOUT + SKYWALK + TRAFFIC
  // ==========================================================================
  const roundaboutCars = [];
  let baiyokeBeaconMesh = null;

  function buildVictoryMonument3D(parentGroup) {
    const vm = new THREE.Group();
    // Positioned directly outside the Thotsaminthrathirat Building curtain wall window
    const vmX = -26.5, vmZ = -2.2, groundY = -23.9;
    vm.position.set(vmX, groundY, vmZ);

    const concreteMat = new THREE.MeshStandardMaterial({ color: 0xc8c0b4, roughness: 0.72, metalness: 0.05 });
    const stoneDarkMat = new THREE.MeshStandardMaterial({ color: 0x625d58, roughness: 0.80 });
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x3b6e42, roughness: 0.90 });
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x2d3138, roughness: 0.88 });
    const skywalkMat = new THREE.MeshStandardMaterial({ color: 0xd6d9de, roughness: 0.45, metalness: 0.18 });
    const warmGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.28, 0.86) });

    // 1. Wide Asphalt Roundabout Ring Road
    const roadDisk = new THREE.Mesh(new THREE.RingGeometry(7.2, 13.8, 48), roadMat);
    roadDisk.rotation.x = -Math.PI / 2; roadDisk.position.y = 0.06; vm.add(roadDisk);

    // 4 Radiating Avenues (Ratchawithi, Phaya Thai, Phahonyothin, Din Daeng)
    [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach(ang => {
      const ave = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 28), roadMat);
      ave.rotation.x = -Math.PI / 2; ave.rotation.z = ang;
      ave.position.set(Math.sin(ang) * 24, 0.05, Math.cos(ang) * 24);
      vm.add(ave);
    });

    // 2. Central Green Island & Stepped Circular Stone Podium
    const island = new THREE.Mesh(new THREE.CylinderGeometry(7.3, 7.6, 0.45, 40), grassMat);
    island.position.y = 0.22; vm.add(island);
    const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.8, 1.3, 24), stoneDarkMat);
    tier1.position.y = 1.05; vm.add(tier1);
    const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.3, 1.6, 16), concreteMat);
    tier2.position.y = 2.45; vm.add(tier2);
    const tier3 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 2.2, 10), concreteMat);
    tier3.position.y = 4.3; vm.add(tier3);

    // Warm Golden Uplight Collar illuminating the Victory Monument Obelisk
    const uplightRing = new THREE.Mesh(new THREE.TorusGeometry(2.9, 0.16, 10, 32), warmGlowMat);
    uplightRing.rotation.x = Math.PI / 2; uplightRing.position.y = 5.35; vm.add(uplightRing);

    // 3. Iconic 5-Bayonet Fluted Central Obelisk Spire (~27m tall in scale)
    const centralShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 1.75, 25.5, 10), concreteMat);
    centralShaft.position.y = 18.0; vm.add(centralShaft);

    // 5 Bayonet Fins around the shaft
    for (let f = 0; f < 5; f++) {
      const a = (f / 5) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.55, 22.0, 1.35), concreteMat);
      fin.position.set(Math.cos(a) * 1.15, 16.5, Math.sin(a) * 1.15);
      fin.rotation.y = -a;
      vm.add(fin);
      // 5 Bronze Heroic Statues around base
      const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 2.1, 8), new THREE.MeshStandardMaterial({ color: 0x3a322a, roughness: 0.45, metalness: 0.65 }));
      statue.position.set(Math.cos(a) * 3.15, 4.3, Math.sin(a) * 3.15);
      vm.add(statue);
    }
    // Crown Tip
    const spireTip = new THREE.Mesh(new THREE.ConeGeometry(0.74, 3.6, 5), concreteMat);
    spireTip.position.y = 32.5; vm.add(spireTip);

    // 4. Iconic Elevated Circular Victory Monument Skywalk Ring (สกายวอล์กวงเวียน)
    const skywalkY = 6.2;
    const walkDeck = new THREE.Mesh(new THREE.TorusGeometry(13.6, 0.85, 10, 56), skywalkMat);
    walkDeck.rotation.x = Math.PI / 2; walkDeck.scale.set(1, 1, 0.42); walkDeck.position.y = skywalkY; vm.add(walkDeck);

    const walkLightStrip = new THREE.Mesh(new THREE.TorusGeometry(13.6, 0.14, 8, 56), warmGlowMat);
    walkLightStrip.rotation.x = Math.PI / 2; walkLightStrip.position.y = skywalkY + 0.55; vm.add(walkLightStrip);

    // Skywalk Support Pillars
    for (let p = 0; p < 12; p++) {
      const a = (p / 12) * Math.PI * 2;
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, skywalkY, 10), stoneDarkMat);
      pil.position.set(Math.cos(a) * 13.6, skywalkY * 0.5, Math.sin(a) * 13.6);
      vm.add(pil);
    }

    // 5. Animated Roundabout Traffic (Headlights & Taillights circling the Monument)
    const headMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.5, 1.1) });
    const tailMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.25, 0.25) });
    for (let c = 0; c < 18; c++) {
      const laneR = 8.8 + (c % 3) * 1.45;
      const car = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.55, 1.7), new THREE.MeshStandardMaterial({ color: c % 2 === 0 ? 0xd4d8de : 0x3b495e, roughness: 0.4 }));
      body.position.y = 0.35; car.add(body);
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 0.12), headMat); hl.position.set(0, 0.32, 0.88); car.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.18, 0.12), tailMat); tl.position.set(0, 0.32, -0.88); car.add(tl);
      vm.add(car);
      roundaboutCars.push({ mesh: car, radius: laneR, angle: (c / 18) * Math.PI * 2, speed: 0.28 + (c % 3) * 0.09 });
    }

    parentGroup.add(vm);
  }

  // ==========================================================================
  // PROCEDURAL SEATED NICHA FIGURE (FALLBACK UNTIL USER LOADS OPTIONAL .GLB)
  // ==========================================================================
  function buildProceduralNichaFigure() {
    const g = new THREE.Group();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xefc9ae, roughness: 0.56 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1c161d, roughness: 0.44 });
    const cardiganMat = new THREE.MeshStandardMaterial({ color: 0xb4c2d0, roughness: 0.82 });
    const blouseMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.78 });
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0x2c3547, roughness: 0.84 });

    // Lower Seated Pelvis & Thighs resting naturally on chair seat (y = 0.44)
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.16, 0.14, 20), skirtMat);
    pelvis.position.set(0, 0.48, 0.02); pelvis.castShadow = true; g.add(pelvis);
    [-0.085, 0.085].forEach(lx => {
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.28, 8, 14), skirtMat);
      thigh.rotation.x = Math.PI / 2 - 0.08; thigh.position.set(lx, 0.48, 0.20); thigh.castShadow = true; g.add(thigh);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.34, 8, 12), skinMat);
      shin.position.set(lx, 0.23, 0.34); shin.castShadow = true; g.add(shin);
    });

    // Breathing Upper Torso Pivot
    const torsoPivot = new THREE.Group();
    torsoPivot.position.set(0, 0.54, 0.0);
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.12, 0.38, 22), cardiganMat);
    torso.scale.set(1.18, 1.0, 0.78); torso.position.y = 0.19; torso.castShadow = true; torsoPivot.add(torso);
    const vNeck = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.16, 12), blouseMat);
    vNeck.rotation.x = Math.PI; vNeck.position.set(0, 0.31, 0.088); torsoPivot.add(vNeck);

    // Arms resting gently on lap clutching tissue
    [-1, 1].forEach(s => {
      const uArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.22, 8, 12), cardiganMat);
      uArm.position.set(s * 0.175, 0.24, 0.04); uArm.rotation.set(0.32, 0, s * 0.14); uArm.castShadow = true; torsoPivot.add(uArm);
      const fArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.20, 8, 12), cardiganMat);
      fArm.position.set(s * 0.11, 0.08, 0.16); fArm.rotation.set(1.22, 0, -s * 0.52); torsoPivot.add(fArm);
    });
    // White tissue in hands
    const tissue = new THREE.Mesh(new THREE.DodecahedronGeometry(0.036, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 }));
    tissue.position.set(0, 0.04, 0.24); torsoPivot.add(tissue);

    // Neck & Expressive Head Pivot
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.10, 16), skinMat);
    neck.position.set(0, 0.41, 0.01); torsoPivot.add(neck);

    const headPivot = new THREE.Group();
    headPivot.position.set(0, 0.53, 0.02);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.102, 26, 22), skinMat);
    head.scale.set(0.92, 1.08, 0.96); head.castShadow = true; headPivot.add(head);

    // Sculpted Hair Crown & Long Back Hair
    const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.109, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
    hairTop.position.set(0, 0.012, -0.008); hairTop.castShadow = true; headPivot.add(hairTop);
    const hairBack = new THREE.Mesh(new THREE.CapsuleGeometry(0.092, 0.24, 10, 18), hairMat);
    hairBack.scale.set(1.12, 1.0, 0.72); hairBack.position.set(0, -0.10, -0.052); hairBack.castShadow = true; headPivot.add(hairBack);

    // Eyes & Speaking Mouth
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x221818, roughness: 0.15 });
    [-0.034, 0.034].forEach(ex => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 10), eyeMat);
      eye.position.set(ex, 0.006, 0.090); headPivot.add(eye);
    });
    const mouthMesh = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 8), new THREE.MeshStandardMaterial({ color: 0xb25b63, roughness: 0.45 }));
    mouthMesh.scale.set(1.25, 0.35, 0.5); mouthMesh.position.set(0, -0.042, 0.090); headPivot.add(mouthMesh);

    torsoPivot.add(headPivot);
    g.add(torsoPivot);
    return { root: g, torsoPivot, headPivot, mouthMesh };
  }

  // ==========================================================================
  // BUILD CONSULTATION ROOM (อาคารทศมินทราธิราช) + VICTORY MONUMENT VISTA
  // ==========================================================================
  const btsState = { trainA: null, trainB: null };
  const chairRig = { group: null, seatGroup: null, stemMesh: null };
  const propTargets = { tissuePos: new THREE.Vector3(0.22, 0.60, 0.88), waterPos: new THREE.Vector3(-0.10, 0.58, 0.95) };
  const treeWorldPos = new THREE.Vector3(-1.42, 1.02, -1.18);
  let sunBeamMat = null;

  function buildThotsaminRoomAndVictoryVista() {
    const room = new THREE.Group();
    const windowX = -2.35, floorW = 6.2, floorD = 7.4;

    const { map: oakMap, roughnessMap: oakRough, bumpMap: oakBump } = makeOakFloorTextures();
    const { map: travMap, bumpMap: travBump } = makeTravertineTextures();
    const { map: rugMap, bumpMap: rugBump } = makeWovenRugTextures();
    const { map: lMap, bumpMap: lBump } = makeLeatherTextures();

    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd2ac6e, roughness: 0.24, metalness: 0.88 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x523c2c, roughness: 0.52, metalness: 0.04 });
    const travMat = new THREE.MeshStandardMaterial({ map: travMap, bumpMap: travBump, bumpScale: 0.008, roughness: 0.56, metalness: 0.02 });
    const ledWarmMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.18, 0.86) });

    // Floor & Woven Rug
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ map: oakMap, roughnessMap: oakRough, bumpMap: oakBump, bumpScale: 0.006, roughness: 0.42, metalness: 0.04 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(windowX + floorW * 0.5, 0, 0.3); floor.receiveShadow = true; room.add(floor);

    const rug = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.014, 2.75), new THREE.MeshStandardMaterial({ map: rugMap, bumpMap: rugBump, bumpScale: 0.012, roughness: 0.94 }));
    rug.position.set(0.18, 0.007, 0.35); rug.receiveShadow = true; room.add(rug);

    // Ceiling & Warm Cove LED
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ color: 0xe3dacd, roughness: 0.88 }));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.set(windowX + floorW * 0.5, 3.08, 0.3); room.add(ceiling);
    const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 6.2), ledWarmMat);
    coveLeft.position.set(windowX + 0.32, 3.02, 0.2); room.add(coveLeft);

    // Walls + Travertine Feature Panel + Walnut Acoustic Slats + Thotsaminthrathirat Plaque
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x918171, roughness: 0.86 });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(floorW, 3.12, 0.14), wallMat);
    backWall.position.set(windowX + floorW * 0.5, 1.56, -2.25); backWall.receiveShadow = true; room.add(backWall);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.12, floorD), wallMat);
    rightWall.position.set(windowX + floorW, 1.56, 0.3); rightWall.receiveShadow = true; room.add(rightWall);

    const travPanel = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.86, 0.035), travMat);
    travPanel.position.set(-0.35, 1.48, -2.16); travPanel.receiveShadow = true; room.add(travPanel);

    const plaque = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.40, 0.02), new THREE.MeshStandardMaterial({ map: makeHospitalPlaqueTexture(), roughness: 0.35, metalness: 0.22 }));
    plaque.position.set(-0.35, 2.12, -2.13); room.add(plaque);

    for (let i = 0; i < 12; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.055, 2.94, 0.045), walnutMat);
      slat.position.set(-2.12 + i * 0.115, 1.49, -2.155); slat.castShadow = true; slat.receiveShadow = true; room.add(slat);
    }

    // Floor-to-Ceiling Curtain Wall Window (-X) + Golden Sunbeam Shader
    const mullionMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.36, metalness: 0.65 });
    const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 3.06), new THREE.MeshPhysicalMaterial({ color: 0xedf5ff, roughness: 0.05, clearcoat: 0.8, transparent: true, opacity: 0.09, depthWrite: false }));
    glassPane.rotation.y = Math.PI / 2; glassPane.position.set(windowX, 1.53, 0.3); room.add(glassPane);
    [-2.1, -0.45, 1.2, 2.85].forEach(zPos => {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.085, 3.08, 0.075), mullionMat);
      vBar.position.set(windowX, 1.54, zPos); vBar.castShadow = true; room.add(vBar);
    });
    [0.04, 1.05, 3.04].forEach(yPos => {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 7.0), mullionMat);
      hBar.position.set(windowX, yPos, 0.3); room.add(hBar);
    });

    sunBeamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color(0xffe1b0) }, uOpacity: { value: 0.052 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
        void main(){
          float s = max(0.0001, sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265));
          float edge = pow(s, 1.85);
          float fade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.35, 1.0, vUv.y));
          gl_FragColor = vec4(uColor, edge * fade * uOpacity);
        }
      `
    });
    const sunBeam = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.3), sunBeamMat);
    sunBeam.position.set(-1.1, 1.55, 0.1); sunBeam.rotation.set(0.18, 0.45, -0.58); room.add(sunBeam);

    // Realistic 3D Fiddle-Leaf Fig Tree (92 Sculpted Leaves)
    const realTree = buildRealisticFiddleLeafTree(brassMat);
    realTree.position.set(treeWorldPos.x, 0, treeWorldPos.z);
    room.add(realTree);

    // Genuine Leather Swivel Chair
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: lMap, bumpMap: lBump, bumpScale: 0.015, roughness: 0.50, metalness: 0.06 });
    const chairGrp = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.024, 0.038), brassMat);
      leg.position.set(0, 0.026, 0); leg.rotation.y = (i * Math.PI) / 4; leg.castShadow = true; chairGrp.add(leg);
    }
    const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.0, 24), brassMat);
    stemMesh.position.y = 0.22; stemMesh.scale.y = 0.40; stemMesh.castShadow = true; chairGrp.add(stemMesh);
    const seatGrp = new THREE.Group(); seatGrp.position.y = 0.44;
    const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.30, 0.085, 36), leatherMat);
    seatCushion.scale.set(1.06, 1.0, 1.08); seatCushion.position.set(0, -0.0425, 0.02); seatCushion.castShadow = true; seatCushion.receiveShadow = true; seatGrp.add(seatCushion);
    const backMat = leatherMat.clone(); backMat.side = THREE.DoubleSide;
    const backShell = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.33, 0.64, 32, 1, true, Math.PI * 0.62, Math.PI * 0.76), backMat);
    backShell.position.set(0, 0.27, -0.02); backShell.castShadow = true; seatGrp.add(backShell);
    chairGrp.add(seatGrp); room.add(chairGrp);
    chairRig.group = chairGrp; chairRig.seatGroup = seatGrp; chairRig.stemMesh = stemMesh;

    // Travertine Coffee Table + Tissue Box + Warm Water Glass
    const tableGrp = new THREE.Group();
    const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.030, 0.48), travMat);
    tTop.position.y = 0.485; tTop.castShadow = true; tTop.receiveShadow = true; tableGrp.add(tTop);
    [[-0.37, -0.20], [0.37, -0.20], [-0.37, 0.20], [0.37, 0.20]].forEach(([lx, lz]) => {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.48, 14), brassMat);
      l.position.set(lx, 0.24, lz); l.castShadow = true; tableGrp.add(l);
    });
    const tBox = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.088, 0.115), new THREE.MeshStandardMaterial({ color: 0xe3dcd0, roughness: 0.72 }));
    tBox.position.set(0.20, 0.544, -0.02); tBox.rotation.y = -0.18; tBox.castShadow = true; tableGrp.add(tBox);
    const tSheet = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.085, 10), new THREE.MeshStandardMaterial({ color: 0xfcfcf9, roughness: 0.92, side: THREE.DoubleSide }));
    tSheet.position.set(0.20, 0.618, -0.02); tSheet.rotation.set(0.12, 0.3, 0.24); tableGrp.add(tSheet);
    const glassCup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.105, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xf2f9ff, roughness: 0.06, clearcoat: 1.0, transparent: true, opacity: 0.44, side: THREE.DoubleSide }));
    glassCup.position.set(-0.12, 0.564, 0.05); tableGrp.add(glassCup);
    tableGrp.position.set(0.02, 0, 0.90); room.add(tableGrp);

    // Warm Floor Lamp
    const lampGrp = new THREE.Group();
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 1.62, 16), brassMat); lPole.position.y = 0.82; lampGrp.add(lPole);
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.32, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf7e7cc, emissive: new THREE.Color(0xffc985), emissiveIntensity: 0.78, roughness: 0.85, side: THREE.DoubleSide }));
    lShade.position.y = 1.66; lampGrp.add(lShade); lampGrp.position.set(2.15, 0, -1.70); room.add(lampGrp);

    // OUTSIDE: BANGKOK SKY + VICTORY MONUMENT + BTS SKYTRAINS + DISTANT BAIYOKE II
    const bkk = new THREE.Group();
    bkk.add(new THREE.Mesh(new THREE.SphereGeometry(155, 36, 22), new THREE.MeshBasicMaterial({ map: makeGoldenSkyTexture(), side: THREE.BackSide, fog: false })));
    const cityGround = new THREE.Mesh(new THREE.PlaneGeometry(190, 190), new THREE.MeshStandardMaterial({ color: 0x3f4642, roughness: 0.95 }));
    cityGround.rotation.x = -Math.PI / 2; cityGround.position.set(-54, -24, 0); bkk.add(cityGround);

    // Santiphap Park Greenery near Victory Monument
    const park = new THREE.Mesh(new THREE.PlaneGeometry(24, 32), new THREE.MeshStandardMaterial({ color: 0x355c3c, roughness: 0.92 }));
    park.rotation.x = -Math.PI / 2; park.position.set(-38, -23.82, 20); bkk.add(park);

    const pTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.28, 2.2, 7), new THREE.MeshStandardMaterial({ color: 0x4a3829, roughness: 0.92 }), 40);
    const pCrownInst = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.35, 1), new THREE.MeshStandardMaterial({ color: 0x2f5f36, roughness: 0.86 }), 80);
    const dum = new THREE.Object3D();
    for (let i = 0; i < 40; i++) {
      const tx = -28 - ((i * 13.7) % 20), tz = 8 + ((i * 19.3) % 26), s = 0.75 + ((i * 7) % 10) * 0.08;
      dum.position.set(tx, -23.0, tz); dum.scale.set(s, s, s); dum.rotation.set(0, i, 0); dum.updateMatrix(); pTrunkInst.setMatrixAt(i, dum.matrix);
      dum.position.set(tx, -21.4 + s * 0.4, tz); dum.scale.set(s * 1.2, s * 0.78, s * 1.2); dum.updateMatrix(); pCrownInst.setMatrixAt(i * 2, dum.matrix);
      dum.position.set(tx + 0.45 * s, -20.8 + s * 0.4, tz - 0.35 * s); dum.scale.set(s * 0.85, s * 0.68, s * 0.85); dum.updateMatrix(); pCrownInst.setMatrixAt(i * 2 + 1, dum.matrix);
    }
    pTrunkInst.instanceMatrix.needsUpdate = true; pCrownInst.instanceMatrix.needsUpdate = true;
    bkk.add(pTrunkInst); bkk.add(pCrownInst);

    // 3D Victory Monument Centerpiece!
    buildVictoryMonument3D(bkk);

    // Surrounding Ratchawithi / Phaya Thai / Din Daeng Skyline Towers
    [
      { x: -56, z: -24, w: 10.5, h: 42, d: 10.5, seed: 1 },
      { x: -64, z: -4,  w: 11.5, h: 48, d: 11.5, seed: 2 },
      { x: -48, z: 22,  w: 9.2,  h: 35, d: 9.2,  seed: 3 },
      { x: -60, z: 14,  w: 10.0, h: 40, d: 10.0, seed: 5 },
      { x: -52, z: -38, w: 9.5,  h: 36, d: 9.5,  seed: 6 },
      { x: -72, z: -18, w: 12.0, h: 52, d: 11.0, seed: 4 }
    ].forEach(t => {
      const tex = makeBangkokFacadeTextures('#3f454e', '#223344', 5, 14, t.seed);
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(t.w, t.h, t.d),
        new THREE.MeshStandardMaterial({ map: tex.map, emissive: new THREE.Color(1, 0.94, 0.84), emissiveMap: tex.emissiveMap, emissiveIntensity: 0.86, roughness: 0.44, metalness: 0.26 })
      );
      bldg.position.set(t.x, -24 + t.h * 0.5, t.z); bkk.add(bldg);
    });

    // Distant Baiyoke Tower II with Blinking Red Aviation Beacon
    const baiyoke = new THREE.Group();
    const bTex = makeBangkokFacadeTextures('#464d59', '#25384b', 6, 18, 9);
    const bMat = new THREE.MeshStandardMaterial({ map: bTex.map, emissive: new THREE.Color(1, 0.92, 0.80), emissiveMap: bTex.emissiveMap, emissiveIntensity: 0.90, roughness: 0.42 });
    const bLow = new THREE.Mesh(new THREE.BoxGeometry(10, 46, 10), bMat); bLow.position.y = 23; baiyoke.add(bLow);
    const bTop = new THREE.Mesh(new THREE.BoxGeometry(7.2, 16, 7.2), bMat); bTop.position.y = 54; baiyoke.add(bTop);
    const bSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.45, 14, 8), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7 })); bSpire.position.y = 69; baiyoke.add(bSpire);
    baiyokeBeaconMesh = new THREE.Mesh(new THREE.SphereGeometry(0.65, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.25, 0.25) }));
    baiyokeBeaconMesh.position.y = 76; baiyoke.add(baiyokeBeaconMesh);
    baiyoke.position.set(-78, -24, 16); bkk.add(baiyoke);

    // Dual BTS Viaduct & 2 Skytrains (Victory Monument BTS Line)
    const btsX = -15.8, btsY = -1.85;
    const concMat = new THREE.MeshStandardMaterial({ color: 0x76716a, roughness: 0.88 });
    const via = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.95, 130), concMat); via.position.set(btsX, btsY - 0.5, 0); bkk.add(via);
    const makeTrain = () => {
      const tr = new THREE.Group();
      const wMat = new THREE.MeshStandardMaterial({ color: 0xebeef2, roughness: 0.34 });
      const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 1.24, 1.02) });
      for (let c = 0; c < 4; c++) {
        const car = new THREE.Group();
        const h = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.48, 4.35), wMat); h.position.y = 0.74; car.add(h);
        const wb = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.46, 3.85), winMat); wb.position.y = 0.96; car.add(wb);
        car.position.z = (c - 1.5) * 4.55; tr.add(car);
      }
      return tr;
    };
    btsState.trainA = makeTrain(); btsState.trainA.position.set(btsX + 0.95, btsY, 22); bkk.add(btsState.trainA);
    btsState.trainB = makeTrain(); btsState.trainB.position.set(btsX - 0.95, btsY, -34); bkk.add(btsState.trainB);

    room.add(bkk);
    scene.add(room);
  }

  buildThotsaminRoomAndVictoryVista();

  // Mount Procedural Seated Nicha immediately (hidden automatically if user loads a .GLB)
  const procNicha = buildProceduralNichaFigure();
  scene.add(procNicha.root);

  // ==========================================================================
  // OPTIONAL .GLB LOADER (AUTO-FITS CHAIR + 15-VISEME LIP-SYNC + HEAD TRACKING)
  // ==========================================================================
  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  loader.setDRACOLoader(draco);

  let activeRoot = null, activeMixer = null, activeClip = null, morphMeshes = [];
  const tiaRig = { head: null, headRestQ: null, headAxes: null, ponyRoot: null, ponyRelMat: null, headWorldPos: new THREE.Vector3(0, 1.12, 0.02) };

  function loadGlbBuffer(buf) {
    return new Promise((resolve) => {
      loader.parse(buf, '', (gltf) => {
        if (activeMixer) { activeMixer.stopAllAction(); activeMixer = null; }
        if (activeRoot) scene.remove(activeRoot);
        morphMeshes = [];
        const root = gltf.scene;
        root.traverse(obj => {
          if (!obj.isMesh) return;
          const low = (obj.name || '').toLowerCase();
          if (low.includes('bootheel') || low.includes('eye-ref') || low.includes('panty_cover') || low.includes('weap_')) obj.visible = false;
          obj.castShadow = true; obj.receiveShadow = true; obj.frustumCulled = false;
          if (obj.morphTargetDictionary && obj.morphTargetInfluences) morphMeshes.push(obj);
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach(m => {
            if (!m) return;
            if (m.map) { m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = maxAniso; }
            const ml = (m.name || '').toLowerCase();
            if (ml.includes('hed_clr') || ml.includes('cornea')) { m.transparent = true; m.opacity = 0.035; m.depthWrite = false; }
            else if (ml.includes('hair') || ml.includes('lash') || ml.includes('brow')) { m.side = THREE.DoubleSide; m.metalness = 0; m.transparent = true; m.alphaTest = 0.02; m.depthWrite = false; }
          });
        });
        procNicha.root.visible = false;
        scene.add(root); activeRoot = root;
        if (gltf.animations?.length) {
          activeMixer = new THREE.AnimationMixer(root);
          const clip = gltf.animations.find(a => a.name.toLowerCase().includes('sit')) || gltf.animations[0];
          activeClip = activeMixer.clipAction(clip); activeClip.reset().play(); activeMixer.update(0.02);
        }
        root.updateMatrixWorld(true);
        const box = new THREE.Box3(), vTmp = new THREE.Vector3();
        root.traverse(obj => {
          if (!obj.isMesh || !obj.visible || !obj.geometry?.attributes?.position) return;
          const pos = obj.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 1000));
          for (let i = 0; i < pos.count; i += step) {
            if (obj.isSkinnedMesh && obj.getVertexPosition) obj.getVertexPosition(i, vTmp); else vTmp.fromBufferAttribute(pos, i);
            vTmp.applyMatrix4(obj.matrixWorld);
            if (Number.isFinite(vTmp.y)) box.expandByPoint(vTmp);
          }
        });
        const ctr = new THREE.Vector3(); box.getCenter(ctr);
        root.position.set(-ctr.x, -box.min.y, -ctr.z);
        root.updateMatrixWorld(true);

        let pelvis = null, head = null, pony = null;
        root.traverse(o => {
          if (!o.isBone) return;
          const lo = (o.name || '').toLowerCase();
          if (!pelvis && /^(root\.x|c_spine_01\.x|spine_01\.x|pelvis|hips)$/.test(lo)) pelvis = o;
          if (!head && /^(head\.x|def[-_.]head|head)$/.test(lo)) head = o;
          if (!pony && /^(hair_centerweight|ponytail_root)$/.test(lo)) pony = o;
        });
        const hipPos = new THREE.Vector3(0, 0.52, 0);
        if (pelvis) pelvis.getWorldPosition(hipPos);
        if (head) {
          head.getWorldPosition(tiaRig.headWorldPos);
          tiaRig.head = head; tiaRig.headRestQ = head.quaternion.clone();
          const invP = new THREE.Quaternion(); if (head.parent) head.parent.getWorldQuaternion(invP).invert();
          tiaRig.headAxes = { right: new THREE.Vector3(1, 0, 0).applyQuaternion(invP).normalize(), up: new THREE.Vector3(0, 1, 0).applyQuaternion(invP).normalize() };
          if (pony) { tiaRig.ponyRoot = pony; tiaRig.ponyRelMat = new THREE.Matrix4().multiplyMatrices(head.matrixWorld.clone().invert(), pony.matrixWorld); }
        }
        const seatY = THREE.MathUtils.clamp(hipPos.y - 0.08, 0.28, 0.60);
        chairRig.group.position.set(hipPos.x, 0, hipPos.z - 0.02);
        chairRig.seatGroup.position.y = seatY;
        const stemH = Math.max(0.10, seatY - 0.10);
        chairRig.stemMesh.scale.y = stemH; chairRig.stemMesh.position.y = 0.02 + stemH * 0.5;
        setCameraPreset('sit', false);
        resolve(true);
      }, () => resolve(false));
    });
  }

  // ==========================================================================
  // CAMERA PRESETS (SIT / FACE / BOTANICAL TREE / VICTORY MONUMENT VISTA)
  // ==========================================================================
  let camAnim = null;
  function setCameraPreset(preset, instant = false) {
    const headY = tiaRig.headWorldPos.y || 1.12;
    const isPortrait = (container.clientHeight || window.innerHeight) > (container.clientWidth || window.innerWidth);
    let goalPos, goalTgt;

    if (preset === 'tree') {
      goalTgt = new THREE.Vector3(treeWorldPos.x + 0.14, 1.06, treeWorldPos.z);
      goalPos = new THREE.Vector3(treeWorldPos.x + 1.08, 1.24, treeWorldPos.z + (isPortrait ? 1.55 : 1.18));
    } else if (preset === 'face') {
      goalTgt = new THREE.Vector3(0.0, headY - 0.04, 0.05);
      goalPos = new THREE.Vector3(0.08, headY + 0.02, isPortrait ? 0.92 : 0.76);
    } else if (preset === 'room' || preset === 'monument') {
      // Wide angle framing Nicha + Consultation Room + Victory Monument right outside window
      goalTgt = new THREE.Vector3(-0.75, 0.92, -0.25);
      goalPos = new THREE.Vector3(1.65, 1.38, isPortrait ? 2.55 : 2.15);
    } else {
      // Default 'sit': frames Nicha slightly above the bottom HUD + Victory Monument visible through window
      goalTgt = new THREE.Vector3(-0.18, headY - 0.24, 0.06);
      goalPos = new THREE.Vector3(0.42, headY - 0.04, isPortrait ? 2.05 : 1.68);
    }

    if (instant) {
      camera.position.copy(goalPos); controls.target.copy(goalTgt); controls.update(); camAnim = null;
    } else {
      camAnim = { goalPos, goalTgt };
    }
  }
  controls.addEventListener('start', () => { camAnim = null; });

  // ==========================================================================
  // RUNTIME SIMULATION STATE & ANIMATION LOOP
  // ==========================================================================
  let disposed = false, rafId = null;
  let currentEmotion = initOpts.initialEmotion || 'SHOCK';
  let desiredMood = initOpts.initialMood || 'golden_sunrise';
  let autoCycle = initOpts.autoCycle !== false;
  let isSpeaking = false;
  let timeline = [], playStartMs = 0, totalDurMs = 0;
  let tensionPulse = 0, qiSurge = 0, silencePulse = 0;

  const sim = { weights: {}, blink: 0, nextBlinkTs: 2.2, headPitch: 0, headYaw: 0, lookPropEnd: 0, lookPropYaw: 0 };
  const clock = new THREE.Clock();
  const tmpQ = new THREE.Quaternion(), tmpMat = new THREE.Matrix4(), tmpInvP = new THREE.Matrix4(), tmpPos = new THREE.Vector3(), tmpSc = new THREE.Vector3();

  function onResize() {
    if (disposed) return;
    const w = Math.max(320, container.clientWidth || window.innerWidth);
    const h = Math.max(480, container.clientHeight || window.innerHeight);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (useComposer && composer) {
      composer.setSize(w, h);
      if (bloomPass) bloomPass.resolution.set(w, h);
      if (cinemaPass) cinemaPass.uniforms.uResolution.value.set(w, h);
    }
  }
  window.addEventListener('resize', onResize);

  const moodKeys = ['first_light', 'golden_sunrise', 'spring_morning'];
  const targetSunCol = new THREE.Color(0xffebd0);
  const targetFillCol = new THREE.Color(0xd9e9ff);

  function animate() {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;

    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    tensionPulse = Math.max(0, tensionPulse - dt * 0.65);
    qiSurge = Math.max(0, qiSurge - dt * 0.52);
    silencePulse = Math.max(0, silencePulse - dt * 0.45);

    // 1. Mood Lighting Smooth Transition
    const activeMoodKey = autoCycle ? moodKeys[Math.floor((t / 18) % 3)] : (MOOD_PRESETS[desiredMood] ? desiredMood : 'golden_sunrise');
    const mp = MOOD_PRESETS[activeMoodKey];
    const em = EMOTION_AURA[currentEmotion] || EMOTION_AURA.CALM;
    targetSunCol.setHex(mp.sunColor).lerp(new THREE.Color(em.sunTint), 0.22);
    targetFillCol.setHex(mp.skyFill);
    sunLight.color.lerp(targetSunCol, dt * 1.8);
    sunLight.intensity += ((mp.sunIntensity + qiSurge * 0.48) - sunLight.intensity) * (1 - Math.exp(-dt * 2.5));
    windowSkyFill.color.lerp(targetFillCol, dt * 1.8);
    lampPoolLight.intensity += (mp.lampIntensity - lampPoolLight.intensity) * (1 - Math.exp(-dt * 2.0));
    renderer.toneMappingExposure += ((mp.exposure + qiSurge * 0.06 - silencePulse * 0.04) - renderer.toneMappingExposure) * (1 - Math.exp(-dt * 2.5));
    if (sunBeamMat) sunBeamMat.uniforms.uOpacity.value = 0.048 + qiSurge * 0.055;
    if (cinemaPass) cinemaPass.uniforms.uTension.value = tensionPulse;

    // 2. Botanical Fiddle-Leaf Fig Gentle AC Breeze (92 Leaves)
    for (let i = 0; i < realTreeLeafPivots.length; i++) {
      const pv = realTreeLeafPivots[i], ph = pv.userData.phase;
      pv.rotation.x = pv.userData.baseRotX + Math.sin(t * 1.15 + ph) * 0.018;
      pv.rotation.z = pv.userData.baseRotZ + Math.cos(t * 0.92 + ph * 1.3) * 0.015;
    }

    // 3. Dual BTS Skytrains & Victory Monument Roundabout Traffic + Baiyoke Beacon
    if (btsState.trainA) { btsState.trainA.position.z -= dt * 5.6; if (btsState.trainA.position.z < -60) btsState.trainA.position.z = 60; }
    if (btsState.trainB) { btsState.trainB.position.z += dt * 4.8; if (btsState.trainB.position.z > 60) btsState.trainB.position.z = -60; }
    for (let i = 0; i < roundaboutCars.length; i++) {
      const rc = roundaboutCars[i];
      rc.angle += rc.speed * dt;
      rc.mesh.position.set(Math.cos(rc.angle) * rc.radius, 0.08, Math.sin(rc.angle) * rc.radius);
      rc.mesh.rotation.y = -rc.angle;
    }
    if (baiyokeBeaconMesh) {
      const pulse = 0.4 + 0.6 * Math.sin(t * 3.0);
      baiyokeBeaconMesh.scale.setScalar(0.8 + pulse * 0.4);
    }

    // 4. Compute Speaking Energy (from Viseme Timeline or active 24kHz Voice)
    let speakEnergy = 0;
    const targetMorphs = Object.assign({ 'Pupil.close': em.pupilClose ?? 0.2 }, em.morphs);
    if (isSpeaking) {
      if (timeline.length > 0) {
        const el = performance.now() - playStartMs;
        const cur = timeline.find(tk => el >= tk.start && el < tk.end);
        if (cur && cur.viseme !== 'vrc.v_sil') {
          const p = (el - cur.start) / Math.max(1, cur.dur);
          const w = cur.weight * (0.45 + 0.55 * Math.sin(Math.min(1, p) * Math.PI * 0.85 + 0.15));
          targetMorphs[cur.viseme] = Math.max(targetMorphs[cur.viseme] || 0, w);
          const meta = VISEME_MAP[cur.viseme];
          if (meta?.arkit) Object.entries(meta.arkit).forEach(([ak, av]) => { targetMorphs[ak] = Math.max(targetMorphs[ak] || 0, av * w); });
          speakEnergy = w;
        } else {
          speakEnergy = 0.22 + 0.20 * Math.abs(Math.sin(t * 9.5));
        }
      } else {
        speakEnergy = 0.28 + 0.32 * Math.abs(Math.sin(t * 10.2));
        targetMorphs.jawOpen = speakEnergy * 0.42;
      }
    }

    const propYawBias = t < sim.lookPropEnd ? sim.lookPropYaw : 0;
    const gP = (em.headPitch || 0) + (t < sim.lookPropEnd ? 0.16 : 0) + (speakEnergy > 0.05 ? Math.sin(t * 4.4) * 0.03 * speakEnergy : Math.sin(t * 1.1) * 0.012);
    const gY = (em.headYaw || 0) + propYawBias + (speakEnergy > 0.05 ? Math.cos(t * 2.4) * 0.028 * speakEnergy : Math.sin(t * 0.5) * 0.016);
    sim.headPitch += (gP - sim.headPitch) * (1 - Math.exp(-dt * 5.0));
    sim.headYaw += (gY - sim.headYaw) * (1 - Math.exp(-dt * 5.0));

    // 5A. Animate Procedural Nicha if no .GLB loaded
    if (procNicha.root.visible) {
      procNicha.torsoPivot.position.y = 0.54 + Math.sin(t * 1.6) * 0.004;
      procNicha.headPivot.rotation.set(sim.headPitch, sim.headYaw, 0);
      procNicha.mouthMesh.scale.y = 0.32 + speakEnergy * 0.95;
    }

    // 5B. Animate Loaded .GLB (Blink, 15-Viseme Lip-Sync, Emotion Morphs & Head Tracking)
    if (activeRoot) {
      if (activeMixer && activeClip) activeMixer.update(dt);
      if (t >= sim.nextBlinkTs) {
        const db = t - sim.nextBlinkTs;
        if (db < 0.065) sim.blink = db / 0.065;
        else if (db < 0.175) sim.blink = 1.0 - (db - 0.065) / 0.11;
        else { sim.blink = 0; sim.nextBlinkTs = t + 2.4 + Math.random() * 2.8; }
      }
      if (sim.blink > 0.001) { targetMorphs.eyeBlinkLeft = sim.blink; targetMorphs.eyeBlinkRight = sim.blink; }

      const mlr = 1 - Math.exp(-dt * 18.0);
      const keys = new Set([...Object.keys(sim.weights), ...Object.keys(targetMorphs)]);
      keys.forEach(k => {
        const n = (sim.weights[k] || 0) + ((targetMorphs[k] || 0) - (sim.weights[k] || 0)) * mlr;
        if (Math.abs(n) < 1e-4 && !targetMorphs[k]) delete sim.weights[k]; else sim.weights[k] = n;
      });
      for (let i = 0; i < morphMeshes.length; i++) {
        const m = morphMeshes[i];
        for (const [name, idx] of Object.entries(m.morphTargetDictionary)) m.morphTargetInfluences[idx] = sim.weights[name] || 0;
      }
      if (tiaRig.head && tiaRig.headRestQ && tiaRig.headAxes) {
        tiaRig.head.quaternion.copy(tiaRig.headRestQ);
        tmpQ.setFromAxisAngle(tiaRig.headAxes.right, sim.headPitch); tiaRig.head.quaternion.premultiply(tmpQ);
        tmpQ.setFromAxisAngle(tiaRig.headAxes.up, sim.headYaw); tiaRig.head.quaternion.premultiply(tmpQ);
        tiaRig.head.updateMatrixWorld(true);
        if (tiaRig.ponyRoot && tiaRig.ponyRelMat && tiaRig.ponyRoot.parent) {
          tiaRig.ponyRoot.parent.updateMatrixWorld(true);
          tmpMat.multiplyMatrices(tiaRig.head.matrixWorld, tiaRig.ponyRelMat);
          tmpInvP.copy(tiaRig.ponyRoot.parent.matrixWorld).invert();
          tmpMat.premultiply(tmpInvP).decompose(tmpPos, tmpQ, tmpSc);
          tiaRig.ponyRoot.position.copy(tmpPos); tiaRig.ponyRoot.quaternion.copy(tmpQ);
        }
      }
    }

    if (camAnim) {
      const lr = 1 - Math.exp(-dt * 7.5);
      camera.position.lerp(camAnim.goalPos, lr);
      controls.target.lerp(camAnim.goalTgt, lr);
      if (camera.position.distanceTo(camAnim.goalPos) < 0.005) camAnim = null;
    }
    controls.update();

    if (useComposer && composer) {
      try { composer.render(); } catch (_) { useComposer = false; renderer.render(scene, camera); }
    } else {
      renderer.render(scene, camera);
    }
  }

  setCameraPreset('sit', true);
  animate();

  return {
    setBloomProgress: () => {},
    triggerQiSurge: () => { qiSurge = 1.0; },
    triggerSilenceRipple: () => { silencePulse = 1.0; qiSurge = 0.55; },
    triggerEmpathyBurst: () => { qiSurge = 1.0; },
    triggerTensionPulse: () => { tensionPulse = 1.0; },
    setSpeaking: (active) => { isSpeaking = Boolean(active); },
    triggerLipSync: (text) => {
      const toks = parseBilingualToVisemes(text);
      let c = 0;
      timeline = toks.map(tk => { const s = c; c += tk.dur; return { ...tk, start: s, end: c }; });
      totalDurMs = c;
      playStartMs = performance.now();
    },
    setEmotion: (emoKey) => {
      if (EMOTION_AURA[emoKey]) {
        currentEmotion = emoKey;
        if (emoKey === 'ANGRY' || emoKey === 'SHOCK') tensionPulse = 0.65;
        if (emoKey === 'PEACEFUL') qiSurge = 1.0;
      }
    },
    setMood: (moodKey) => { autoCycle = false; desiredMood = moodKey || 'golden_sunrise'; },
    setAutoCycle: (enabled) => { autoCycle = Boolean(enabled); },
    setCameraPreset: (preset) => { setCameraPreset(preset, false); },
    lookAtProp: (propName) => {
      sim.lookPropEnd = clock.elapsedTime + 2.4;
      sim.lookPropYaw = propName === 'tissue' ? -0.26 : 0.22;
      qiSurge = Math.max(qiSurge, 0.45);
    },
    loadGlbFile: async (file) => {
      if (!file) return false;
      try { return await loadGlbBuffer(await file.arrayBuffer()); } catch (_) { return false; }
    },
    destroy: () => {
      disposed = true;
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
      try { controls.dispose(); } catch (_) {}
      try { renderer.dispose(); } catch (_) {}
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    }
  };
}

window.RJCLOUD_SKILLLAB_FX = {
  version: '2027.54-thotsamin-victory-3d-ultra',
  mount,
  EMOTION_AURA
};
```
