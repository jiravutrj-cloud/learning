/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB 3D GPU ULTRA & TIA ENGINE (v2027.60)
 * ----------------------------------------------------------------------------
 * ไฟล์แยกส่วนสำหรับฉาก 3 มิติ, อนิเมชัน, ลิปซิงค์ และเอฟเฟคอารมณ์ของ "คุณฌิชา"
 * เพื่อลดภาระไฟล์หลัก aiskilllab.html บน GitHub Pages (jiravutrj-cloud)
 *
 * ความสามารถหลัก:
 *   1. โหลดไฟล์ Tia_Nicha_CasualSit_BlackHair_20MB.glb อัตโนมัติจาก Repo
 *      (ตรวจหาทั้ง ./, ./assets/, ./models/ พร้อมแสดง % การโหลด ไม่ต้องแนบไฟล์เอง)
 *   2. ฉากห้องรับรองญาติ ICU ระดับ GPU Ultra (4K/2K Shadows, 16x Aniso, Safe Bloom
 *      + CinemaGrade ก่อน OutputPass ป้องกันจอดำ 100%)
 *   3. ต้นไทรใบสัก 3 มิติสมจริง (ลำต้นแตกกิ่ง CatmullRomCurve3 + 92 ใบโค้งมีเส้นใบ
 *      + กระถางเซรามิกเซาะร่องและกรวดแม่น้ำ ขยับไหวตามลมแอร์เบาๆ)
 *   4. วิวกรุงเทพมหานครภายนอก (แม่น้ำเจ้าพระยา, ทางด่วนมีรถวิ่ง, BTS 2 ขบวน,
 *      วัดเจดีย์ทอง, ตึกระฟ้าเปิดไฟบางห้องสวยสะอาด ไม่มีเงาคน)
 *   5. เก้าอี้หนังแท้ Auto-Fit ด้วย SkinnedMesh.getVertexPosition ไม่กินก้น/สะโพก
 *   6. ระบบลิปซิงค์ 2 ภาษา (TH/EN) 15 VRC Visemes + ARKit ผสานคลื่นเสียงจริงจาก
 *      WebAudio AnalyserNode, สบตาตามกล้อง, เหลือบมองทิชชู่/น้ำอุ่น, ผมหางม้าตามหัว,
 *      ขยาย/หดรูม่านตา, ประกายน้ำตาคลอ และขยับนิ้วมือทั้ง 10 นิ้วตามอารมณ์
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

const DEFAULT_GLB_CANDIDATES = [
  './Tia_Nicha_CasualSit_BlackHair_20MB.glb',
  './assets/Tia_Nicha_CasualSit_BlackHair_20MB.glb',
  './models/Tia_Nicha_CasualSit_BlackHair_20MB.glb'
];

/* ============================================================================
 * 1. 15 VRC VISEMES, ARKIT CO-ARTICULATION & CLINICAL EMOTION PROFILES
 * ============================================================================ */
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

const EMOTION_PROFILES = {
  SHOCK: {
    headPitch: -0.02, headYaw: 0.03, pupilClose: 0.05, tearWet: 0.42, fingerTension: 0.15,
    lampTint: 0xffd5a2,
    morphs: {
      'Eye.shock': 0.44, eyeWideLeft: 0.42, eyeWideRight: 0.42,
      browInnerUp: 0.62, 'Brow.sad.up': 0.22,
      jawOpen: 0.08, mouthFrownLeft: 0.22, mouthFrownRight: 0.22
    }
  },
  CONFUSED: {
    headPitch: 0.02, headYaw: 0.06, pupilClose: 0.18, tearWet: 0.26, fingerTension: 0.09,
    lampTint: 0xffcfa0,
    morphs: {
      browInnerUp: 0.46, browDownLeft: 0.30, browOuterUpRight: 0.34,
      eyeSquintLeft: 0.12, mouthFrownLeft: 0.20
    }
  },
  GRIEF: {
    headPitch: 0.09, headYaw: -0.04, pupilClose: 0.10, tearWet: 0.94, fingerTension: 0.18,
    lampTint: 0xffc694,
    morphs: {
      'Brow.sad.up': 0.76, browInnerUp: 0.72, browDownLeft: 0.14, browDownRight: 0.14,
      eyeSquintLeft: 0.18, eyeSquintRight: 0.18,
      mouthFrownLeft: 0.54, mouthFrownRight: 0.54
    }
  },
  ANGRY: {
    headPitch: -0.04, headYaw: -0.05, pupilClose: 0.38, tearWet: 0.18, fingerTension: 0.24,
    lampTint: 0xffb38a,
    morphs: {
      'Brow.angry': 0.72, browDownLeft: 0.66, browDownRight: 0.66,
      eyeSquintLeft: 0.22, eyeSquintRight: 0.22, noseSneerLeft: 0.20, noseSneerRight: 0.20,
      mouthFrownLeft: 0.44, mouthFrownRight: 0.44, mouthPressLeft: 0.32, mouthPressRight: 0.32
    }
  },
  CALM: {
    headPitch: 0.01, headYaw: 0.01, pupilClose: 0.24, tearWet: 0.22, fingerTension: 0.03,
    lampTint: 0xffd29a,
    morphs: {
      mouthSmileLeft: 0.16, mouthSmileRight: 0.16,
      cheekSquintLeft: 0.06, cheekSquintRight: 0.06
    }
  },
  PEACEFUL: {
    headPitch: 0.02, headYaw: 0.02, pupilClose: 0.20, tearWet: 0.40, fingerTension: 0.0,
    lampTint: 0xffe0b2,
    morphs: {
      mouthSmileLeft: 0.42, mouthSmileRight: 0.42,
      cheekSquintLeft: 0.18, cheekSquintRight: 0.18, browInnerUp: 0.12
    }
  }
};

/* ============================================================================
 * 2. BILINGUAL PHONEME-TO-15-VRC-VISEME PARSER (THAI + ENGLISH MIXED)
 * ============================================================================ */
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
    if (/\s/.test(ch)) {
      if (out.length && out[out.length - 1].viseme !== 'vrc.v_sil') push('vrc.v_sil', 0, 95);
      i++; continue;
    }
    if (/[.,!?…]/.test(ch)) { push('vrc.v_sil', 0, 175); i++; continue; }
    if (IGNORE_TH.has(ch)) { i++; continue; }

    if (LEADING_TH.has(ch) && i + 1 < chars.length && TH_CONS.has(chars[i + 1])) {
      const lv = ch;
      let c1 = chars[i + 1], step = 2, speakC = c1;
      if (c1 === 'ห' && i + 2 < chars.length && 'มนลรวยงญ'.includes(chars[i + 2])) {
        speakC = chars[i + 2]; step = 3;
      }
      while (i + step < chars.length && IGNORE_TH.has(chars[i + step])) step++;
      const cm = mapThaiCons(speakC);
      if (cm && speakC !== 'อ') push(cm.viseme, cm.weight, cm.dur);
      const nx = chars[i + step];
      if (lv === 'เ' && nx === 'ี' && chars[i + step + 1] === 'ย') {
        push('vrc.v_ee', 0.85, 105); push('vrc.v_aa', 0.78, 110); i += step + 2; continue;
      }
      if (lv === 'เ' && nx === 'า') {
        push('vrc.v_aa', 0.84, 100); push('vrc.v_ou', 0.82, 100); i += step + 1; continue;
      }
      if (lv === 'เ') push('vrc.v_ee', 0.86, 130);
      else if (lv === 'แ') push('vrc.v_aa', 0.88, 138);
      else if (lv === 'โ') push('vrc.v_oh', 0.90, 138);
      else { push('vrc.v_aa', 0.84, 96); push('vrc.v_ih', 0.76, 96); }
      i += step; continue;
    }

    if (ch === 'ห' && i + 1 < chars.length && 'มนลรวยงญ'.includes(chars[i + 1])) {
      const m2 = mapThaiCons(chars[i + 1]);
      if (m2) push(m2.viseme, m2.weight, m2.dur);
      i += 2; continue;
    }
    if (ch === 'า' || ch === 'ะ' || ch === 'ั') { push('vrc.v_aa', 0.90, ch === 'า' ? 140 : 105); i++; continue; }
    if (ch === 'ำ') { push('vrc.v_aa', 0.84, 95); push('vrc.v_pp', 0.88, 82); i++; continue; }
    if (ch === 'ี') { push('vrc.v_ee', 0.90, 135); i++; continue; }
    if (ch === 'ิ' || ch === 'ื' || ch === 'ึ') { push('vrc.v_ih', 0.82, 112); i++; continue; }
    if (ch === 'ู' || ch === 'ุ') { push('vrc.v_ou', 0.90, ch === 'ู' ? 145 : 112); i++; continue; }
    if (TH_CONS.has(ch)) {
      const cm = mapThaiCons(ch);
      if (cm) push(cm.viseme, cm.weight, cm.dur);
      i++; continue;
    }

    const pair = ((ch || '') + (chars[i + 1] || '')).toLowerCase();
    if (pair === 'th') { push('vrc.v_th', 0.86, 90); i += 2; continue; }
    if (pair === 'ch' || pair === 'sh') { push('vrc.v_ch', 0.86, 92); i += 2; continue; }
    if (pair === 'ph') { push('vrc.v_ff', 0.88, 88); i += 2; continue; }
    if (pair === 'oo' || pair === 'ou' || pair === 'ow') { push('vrc.v_ou', 0.90, 128); i += 2; continue; }
    if (pair === 'ee' || pair === 'ea') { push('vrc.v_ee', 0.90, 128); i += 2; continue; }

    const lo = ch.toLowerCase();
    if ('mbp'.includes(lo)) push('vrc.v_pp', 0.88, 78);
    else if ('fv'.includes(lo)) push('vrc.v_ff', 0.90, 86);
    else if ('sz'.includes(lo)) push('vrc.v_ss', 0.82, 84);
    else if ('td'.includes(lo)) push('vrc.v_dd', 0.78, 76);
    else if ('nl'.includes(lo)) push('vrc.v_nn', 0.76, 76);
    else if (lo === 'r') push('vrc.v_rr', 0.80, 82);
    else if ('ckgqh'.includes(lo)) push('vrc.v_kk', 0.74, 74);
    else if (lo === 'j') push('vrc.v_ch', 0.82, 82);
    else if (lo === 'a') push('vrc.v_aa', 0.88, 118);
    else if (lo === 'e') push('vrc.v_ee', 0.84, 112);
    else if ('iy'.includes(lo)) push('vrc.v_ih', 0.80, 108);
    else if (lo === 'o') push('vrc.v_oh', 0.88, 122);
    else if ('uw'.includes(lo)) push('vrc.v_ou', 0.88, 120);
    i++;
  }

  push('vrc.v_sil', 0, 160);
  return out;
}

/* ============================================================================
 * 3. PROCEDURAL PBR TEXTURES & REALISTIC BOTANICAL FIDDLE-LEAF FIG TREE
 * ============================================================================ */
function makeOakFloorTextures(maxAniso) {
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
    ctx.fillStyle = `rgb(${136 + d}, ${104 + Math.round(d * 0.7)}, ${74 + Math.round(d * 0.5)})`;
    ctx.fillRect(0, y + 1, w, ph - 2);
    const rv = 104 + ((i * 19) % 34);
    rCtx.fillStyle = `rgb(${rv},${rv},${rv})`; rCtx.fillRect(0, y + 1, w, ph - 2);
    for (let g = 0; g < 34; g++) {
      const gy = y + 2 + Math.random() * (ph - 4);
      ctx.fillStyle = g % 2 === 0 ? 'rgba(58,36,20,0.16)' : 'rgba(205,172,132,0.11)';
      ctx.fillRect(0, gy, w, 1 + Math.random() * 2);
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
  return { map, roughnessMap, bumpMap };
}

function makeTravertineTextures(maxAniso) {
  const w = 512, h = 512;
  const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
  const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
  ctx.fillStyle = '#cfc4b4'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) {
    const y = Math.random() * h, th = 1.5 + Math.random() * 8;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(155,140,122,0.22)' : 'rgba(235,228,216,0.24)'; ctx.fillRect(0, y, w, th);
    bCtx.fillStyle = i % 3 === 0 ? 'rgba(92,92,92,0.26)' : 'rgba(164,164,164,0.22)'; bCtx.fillRect(0, y, w, th * 0.7);
  }
  for (let p = 0; p < 220; p++) {
    const x = Math.random() * w, y = Math.random() * h, rw = 2 + Math.random() * 12;
    ctx.fillStyle = 'rgba(115,102,88,0.20)'; ctx.fillRect(x, y, rw, 1.5);
    bCtx.fillStyle = 'rgba(40,40,40,0.45)'; bCtx.fillRect(x, y, rw, 1.5);
  }
  const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2, 2); map.anisotropy = maxAniso;
  const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2, 2); bumpMap.anisotropy = maxAniso;
  return { map, bumpMap };
}

function makeWovenRugTextures(maxAniso) {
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
  ctx.strokeStyle = 'rgba(98,84,70,0.38)'; ctx.lineWidth = 10; ctx.strokeRect(18, 18, w - 36, h - 36);
  const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(3, 3); map.anisotropy = maxAniso;
  const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(3, 3); bumpMap.anisotropy = maxAniso;
  return { map, bumpMap };
}

function makeLeatherTextures(maxAniso) {
  const w = 512, h = 512;
  const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
  const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
  ctx.fillStyle = '#5c4234'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
  for (let i = 0; i < 5800; i++) {
    const x = Math.random() * w, y = Math.random() * h, r = 1 + Math.random() * 2.6, v = Math.random() > 0.5;
    ctx.fillStyle = v ? 'rgba(128,95,76,0.16)' : 'rgba(40,26,18,0.18)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    bCtx.fillStyle = v ? 'rgba(210,210,210,0.30)' : 'rgba(58,58,58,0.30)'; bCtx.beginPath(); bCtx.arc(x, y, r, 0, Math.PI * 2); bCtx.fill();
  }
  for (let sx = 64; sx < w; sx += 128) {
    ctx.fillStyle = 'rgba(34,20,14,0.45)'; ctx.fillRect(sx - 1, 0, 2, h);
    bCtx.fillStyle = '#242424'; bCtx.fillRect(sx - 2, 0, 4, h);
    ctx.fillStyle = 'rgba(195,165,135,0.42)';
    for (let sy = 4; sy < h; sy += 14) ctx.fillRect(sx + 4, sy, 1.5, 7);
  }
  const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(2.5, 2.5); map.anisotropy = maxAniso;
  const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(2.5, 2.5); bumpMap.anisotropy = maxAniso;
  return { map, bumpMap };
}

function makeSereneArtTexture(maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640; const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 640);
  g.addColorStop(0, '#ebe3d5'); g.addColorStop(0.55, '#dfd3c0'); g.addColorStop(1, '#c9b79f');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 640);
  const sun = ctx.createRadialGradient(310, 210, 8, 310, 210, 92);
  sun.addColorStop(0, 'rgba(214,174,104,0.85)'); sun.addColorStop(0.65, 'rgba(214,174,104,0.22)'); sun.addColorStop(1, 'rgba(214,174,104,0)');
  ctx.fillStyle = sun; ctx.beginPath(); ctx.arc(310, 210, 92, 0, Math.PI * 2); ctx.fill();
  const hill = (yBase, amp, col) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 640);
    for (let x = 0; x <= 512; x += 16) ctx.lineTo(x, yBase + Math.sin(x * 0.012 + yBase) * amp + Math.cos(x * 0.025) * (amp * 0.4));
    ctx.lineTo(512, 640); ctx.closePath(); ctx.fill();
  };
  hill(350, 28, 'rgba(132,146,142,0.45)'); hill(425, 34, 'rgba(98,118,114,0.52)'); hill(510, 22, 'rgba(72,88,86,0.65)');
  ctx.strokeStyle = 'rgba(212,175,105,0.65)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(70, 440); ctx.bezierCurveTo(180, 395, 320, 465, 445, 415); ctx.stroke();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  return tex;
}

function makeLiveClockTexture() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return { tex, ctx };
}

function drawLiveClock(ctx, tex) {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  ctx.fillStyle = '#14171d'; ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.strokeRect(6, 6, 244, 116);
  ctx.fillStyle = '#99f6e4'; ctx.font = 'bold 58px JetBrains Mono, monospace';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`${hh}:${mm}`, 128, 60);
  ctx.fillStyle = '#cbd5e1'; ctx.font = '600 15px Inter, sans-serif'; ctx.fillText('BANGKOK · ICU LOUNGE', 128, 102);
  tex.needsUpdate = true;
}

function makeSignTexture(thText, enText, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 180; const ctx = c.getContext('2d');
  ctx.fillStyle = '#24201c'; ctx.fillRect(0, 0, 512, 180);
  ctx.strokeStyle = '#d4af72'; ctx.lineWidth = 6; ctx.strokeRect(10, 10, 492, 160);
  ctx.fillStyle = '#f8ecd8'; ctx.font = 'bold 46px Prompt, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(thText, 256, 74);
  ctx.fillStyle = '#d4af72'; ctx.font = '600 22px Inter, sans-serif'; ctx.fillText(enText, 256, 128);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  return tex;
}

function makeGoldenSkyTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.00, '#1e3c68'); g.addColorStop(0.28, '#4a73a3'); g.addColorStop(0.50, '#b5a8a0');
  g.addColorStop(0.68, '#f2be85'); g.addColorStop(0.80, '#fad7a2'); g.addColorStop(0.90, '#d8b08a'); g.addColorStop(1.00, '#8a7868');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 512);
  const sunGrad = ctx.createRadialGradient(256, 330, 6, 256, 330, 220);
  sunGrad.addColorStop(0.0, 'rgba(255,252,238,0.98)'); sunGrad.addColorStop(0.18, 'rgba(255,226,170,0.68)');
  sunGrad.addColorStop(0.52, 'rgba(248,188,125,0.22)'); sunGrad.addColorStop(1.0, 'rgba(248,188,125,0.0)');
  ctx.fillStyle = sunGrad; ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 18; i++) {
    const cx = (i * 73) % 1024, cy = 110 + (i * 19) % 140;
    const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 85);
    cg.addColorStop(0, 'rgba(255,235,205,0.16)'); cg.addColorStop(1, 'rgba(255,235,205,0)');
    ctx.fillStyle = cg; ctx.fillRect(cx - 90, cy - 22, 180, 44);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBangkokFacadeTextures(baseHex, glassHex, cols, rows, seed, maxAniso) {
  const w = 512, h = 1024;
  const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
  const cEm = document.createElement('canvas'); cEm.width = w; cEm.height = h; const eCtx = cEm.getContext('2d');
  const cRough = document.createElement('canvas'); cRough.width = w; cRough.height = h; const rCtx = cRough.getContext('2d');
  ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
  eCtx.fillStyle = '#000000'; eCtx.fillRect(0, 0, w, h);
  rCtx.fillStyle = '#cccccc'; rCtx.fillRect(0, 0, w, h);

  const cw = w / cols, rh = h / rows;
  const drawLitRoom = (gCtx, x, y, ww, wh, variant, isEm) => {
    const grad = gCtx.createLinearGradient(x, y, x, y + wh - 2);
    if (variant % 4 === 2) {
      grad.addColorStop(0.0, '#fff7e8'); grad.addColorStop(0.55, '#d9e4ef'); grad.addColorStop(1.0, '#6c7988');
    } else if (variant % 4 === 3) {
      grad.addColorStop(0.0, '#ffe4b5'); grad.addColorStop(0.60, '#c89b68'); grad.addColorStop(1.0, '#5a412d');
    } else {
      grad.addColorStop(0.0, '#fff2d2'); grad.addColorStop(0.52, '#f0c688'); grad.addColorStop(1.0, '#855a39');
    }
    gCtx.fillStyle = grad; gCtx.fillRect(x + 1, y + 1, ww - 2, wh - 2);
    gCtx.fillStyle = '#fffaf0'; gCtx.fillRect(x + ww * 0.36, y + 2, ww * 0.28, 3);
    gCtx.fillStyle = isEm ? 'rgba(62,42,28,0.54)' : 'rgba(48,36,28,0.60)';
    if (variant % 2 === 0) {
      gCtx.fillRect(x + 1, y + 1, ww * 0.14, wh - 2);
      gCtx.fillRect(x + ww - ww * 0.14 - 1, y + 1, ww * 0.14, wh - 2);
    } else {
      gCtx.fillRect(x + 1, y + 1, ww - 2, wh * 0.16);
    }
    gCtx.fillStyle = 'rgba(22,26,32,0.72)';
    gCtx.fillRect(x, y + wh * 0.72, ww, 2);
    gCtx.fillRect(x + ww * 0.5 - 1, y, 2, wh);
  };

  for (let r = 0; r < rows; r++) {
    ctx.fillStyle = 'rgba(18,22,28,0.48)'; ctx.fillRect(0, r * rh, w, 3);
    for (let c = 0; c < cols; c++) {
      const hash = Math.abs(Math.sin((c + 1) * 19.3 + (r + 1) * 41.7 + seed * 7.1) * 43758.5453) % 1;
      const x = c * cw + 5, y = r * rh + 7, ww = cw - 10, wh = rh - 14;
      const gGrad = ctx.createLinearGradient(x, y, x + ww, y + wh);
      gGrad.addColorStop(0, glassHex); gGrad.addColorStop(1, '#101924');
      ctx.fillStyle = gGrad; ctx.fillRect(x, y, ww, wh);
      rCtx.fillStyle = '#202020'; rCtx.fillRect(x, y, ww, wh);
      if (hash > 0.56) {
        const variant = Math.floor((hash * 100) % 4);
        drawLitRoom(ctx, x, y, ww, wh, variant, false);
        drawLitRoom(eCtx, x, y, ww, wh, variant, true);
      } else {
        ctx.fillStyle = 'rgba(210,232,255,0.10)';
        ctx.beginPath(); ctx.moveTo(x + 2, y + 2); ctx.lineTo(x + ww * 0.62, y + 2);
        ctx.lineTo(x + ww * 0.24, y + wh - 2); ctx.lineTo(x + 2, y + wh - 2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(20,24,30,0.58)'; ctx.fillRect(x, y + wh * 0.72, ww, 2);
      }
    }
  }
  const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = maxAniso;
  const emissiveMap = new THREE.CanvasTexture(cEm); emissiveMap.colorSpace = THREE.SRGBColorSpace;
  const roughnessMap = new THREE.CanvasTexture(cRough);
  return { map, emissiveMap, roughnessMap };
}

function makeRiverWaterBump() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256; const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) {
    const x = Math.random() * 256, y = Math.random() * 256, rw = 8 + Math.random() * 26;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(215,215,215,0.32)' : 'rgba(55,55,55,0.32)'; ctx.fillRect(x, y, rw, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 18);
  return tex;
}

function makeBarkTextures(maxAniso) {
  const w = 256, h = 512;
  const cCol = document.createElement('canvas'); cCol.width = w; cCol.height = h; const ctx = cCol.getContext('2d');
  const cB = document.createElement('canvas'); cB.width = w; cB.height = h; const bCtx = cB.getContext('2d');
  ctx.fillStyle = '#5a4635'; ctx.fillRect(0, 0, w, h); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, w, h);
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
  const map = new THREE.CanvasTexture(cCol); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(1.5, 4); map.anisotropy = maxAniso;
  const bumpMap = new THREE.CanvasTexture(cB); bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping; bumpMap.repeat.set(1.5, 4); bumpMap.anisotropy = maxAniso;
  return { map, bumpMap };
}

function makeBotanicalFiddleLeafTextures(isYoung, maxAniso) {
  const sz = 512;
  const cCol = document.createElement('canvas'); cCol.width = sz; cCol.height = sz; const ctx = cCol.getContext('2d');
  const cB = document.createElement('canvas'); cB.width = sz; cB.height = sz; const bCtx = cB.getContext('2d');
  const cR = document.createElement('canvas'); cR.width = sz; cR.height = sz; const rCtx = cR.getContext('2d');
  ctx.clearRect(0, 0, sz, sz); bCtx.fillStyle = '#808080'; bCtx.fillRect(0, 0, sz, sz); rCtx.fillStyle = '#5a5a5a'; rCtx.fillRect(0, 0, sz, sz);

  const traceLeaf = (g) => {
    g.beginPath(); g.moveTo(256, 488);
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

  ctx.save(); traceLeaf(ctx); ctx.clip();
  const lg = ctx.createLinearGradient(120, 480, 380, 30);
  if (isYoung) {
    lg.addColorStop(0.0, '#2e5d28'); lg.addColorStop(0.45, '#468236'); lg.addColorStop(0.85, '#5da142'); lg.addColorStop(1.0, '#72b54d');
  } else {
    lg.addColorStop(0.0, '#18371c'); lg.addColorStop(0.38, '#234c26'); lg.addColorStop(0.76, '#2f6230'); lg.addColorStop(1.0, '#3a7237');
  }
  ctx.fillStyle = lg; ctx.fillRect(0, 0, sz, sz);
  for (let m = 0; m < 42; m++) {
    const mx = 90 + Math.random() * 332, my = 35 + Math.random() * 430, mr = 18 + Math.random() * 48;
    const mg = ctx.createRadialGradient(mx, my, 2, mx, my, mr);
    mg.addColorStop(0, m % 2 === 0 ? 'rgba(130,195,90,0.09)' : 'rgba(10,32,14,0.12)');
    mg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
  }

  const drawVeins = (g, colMain, colLat, wScale) => {
    g.lineCap = 'round';
    const mGrad = g.createLinearGradient(256, 488, 256, 26);
    mGrad.addColorStop(0, colMain); mGrad.addColorStop(1, colLat);
    g.strokeStyle = mGrad; g.lineWidth = 7.5 * wScale;
    g.beginPath(); g.moveTo(256, 492); g.quadraticCurveTo(259, 255, 256, 26); g.stroke();
    [[435, 365, 92, 0.72], [380, 315, 110, 0.85], [322, 248, 125, 0.92], [265, 182, 152, 1.00], [202, 118, 148, 0.95], [140, 74, 118, 0.82], [86, 48, 68, 0.65]]
      .forEach(([y0, y1, span, thick]) => {
        [-1, 1].forEach(side => {
          g.strokeStyle = colLat; g.lineWidth = (3.6 * thick) * wScale;
          g.beginPath(); g.moveTo(256, y0);
          g.bezierCurveTo(256 + side * span * 0.42, y0 - 18, 256 + side * span * 0.85, y1 + 14, 256 + side * span, y1);
          g.stroke();
          g.lineWidth = (1.8 * thick) * wScale;
          g.beginPath(); g.moveTo(256 + side * span * 0.52, (y0 + y1) * 0.5);
          g.quadraticCurveTo(256 + side * span * 0.72, y1 + 22, 256 + side * span * 0.94, y1 + 32);
          g.stroke();
        });
      });
  };
  drawVeins(ctx, isYoung ? '#9ad16d' : '#7eb05b', isYoung ? 'rgba(154,209,109,0.68)' : 'rgba(122,174,88,0.58)', 1.0);
  drawVeins(bCtx, '#ececec', '#c8c8c8', 1.35);
  drawVeins(rCtx, '#b5b5b5', '#929292', 1.2);
  traceLeaf(ctx); ctx.strokeStyle = 'rgba(16, 40, 18, 0.55)'; ctx.lineWidth = 5; ctx.stroke();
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

function buildRealisticFiddleLeafTree(brassMat, maxAniso, leafPivotsOut) {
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

  const potMat = new THREE.MeshStandardMaterial({ color: 0xded6ca, roughness: 0.52, metalness: 0.02 });
  const pot = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0.0, 0.06), new THREE.Vector2(0.145, 0.065), new THREE.Vector2(0.185, 0.19),
    new THREE.Vector2(0.196, 0.36), new THREE.Vector2(0.186, 0.42), new THREE.Vector2(0.172, 0.42),
    new THREE.Vector2(0.168, 0.36)
  ], 36), potMat);
  pot.castShadow = true; pot.receiveShadow = true; grp.add(pot);

  for (let r = 0; r < 28; r++) {
    const a = (r / 28) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.30, 6), potMat);
    rib.position.set(Math.cos(a) * 0.188, 0.25, Math.sin(a) * 0.188); grp.add(rib);
  }

  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.172, 24), new THREE.MeshStandardMaterial({ color: 0x2c2016, roughness: 0.96 }));
  soil.rotation.x = -Math.PI / 2; soil.position.y = 0.388; soil.receiveShadow = true; grp.add(soil);

  const pebColors = [0x8b8278, 0x6f685f, 0xa89f93, 0x524b44];
  for (let p = 0; p < 22; p++) {
    const a = p * 2.399, rr = 0.042 + ((p * 37) % 100) * 0.00115;
    const peb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.012 + (p % 3) * 0.004, 1), new THREE.MeshStandardMaterial({ color: pebColors[p % pebColors.length], roughness: 0.72 }));
    peb.scale.set(1.25, 0.55, 0.95); peb.position.set(Math.cos(a) * rr, 0.392, Math.sin(a) * rr); peb.rotation.set(p, p * 0.7, p * 0.4); grp.add(peb);
  }

  const { map: barkMap, bumpMap: barkBump } = makeBarkTextures(maxAniso);
  const barkMat = new THREE.MeshStandardMaterial({ map: barkMap, bumpMap: barkBump, bumpScale: 0.014, roughness: 0.86 });

  const makeBranch = (pts, rBase, rTip, radialSegs = 10) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
    const tubSegs = 18;
    const geo = new THREE.TubeGeometry(curve, tubSegs, 1.0, radialSegs, false);
    const pos = geo.attributes.position, ctr = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i <= tubSegs; i++) {
      const u = i / tubSegs; curve.getPointAt(u, ctr);
      const rad = rBase * (1 - u) + rTip * u;
      for (let j = 0; j <= radialSegs; j++) {
        const idx = i * (radialSegs + 1) + j;
        v.fromBufferAttribute(pos, idx).sub(ctr).multiplyScalar(rad).add(ctr);
        pos.setXYZ(idx, v.x, v.y, v.z);
      }
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, barkMat); mesh.castShadow = true; mesh.receiveShadow = true; grp.add(mesh);
    return curve;
  };

  const trunkCurve = makeBranch([[0, 0.37, 0], [0.025, 0.62, 0.015], [-0.015, 0.90, -0.020], [0.018, 1.22, 0.012], [0.005, 1.52, 0.002]], 0.027, 0.010, 12);
  const branchCurves = [
    { pts: [[0.012, 0.72, 0.008], [0.14, 0.86, 0.11], [0.27, 1.04, 0.19]], r0: 0.014, r1: 0.005 },
    { pts: [[-0.010, 0.84, -0.014], [-0.15, 1.00, 0.09], [-0.28, 1.18, 0.16]], r0: 0.014, r1: 0.005 },
    { pts: [[-0.008, 0.96, -0.018], [-0.12, 1.14, -0.15], [-0.23, 1.34, -0.24]], r0: 0.013, r1: 0.005 },
    { pts: [[0.014, 1.08, 0.005], [0.16, 1.24, -0.10], [0.28, 1.44, -0.18]], r0: 0.013, r1: 0.005 },
    { pts: [[0.015, 1.24, 0.010], [0.04, 1.42, 0.15], [0.07, 1.62, 0.24]], r0: 0.011, r1: 0.004 },
    { pts: [[0.006, 1.34, 0.004], [-0.10, 1.52, -0.02], [-0.17, 1.72, -0.04]], r0: 0.010, r1: 0.004 }
  ].map(b => makeBranch(b.pts, b.r0, b.r1, 8));

  const leafGeo = createSculpted3DFiddleLeafGeo();
  const matureTex = makeBotanicalFiddleLeafTextures(false, maxAniso);
  const youngTex = makeBotanicalFiddleLeafTextures(true, maxAniso);
  const makeLeafMat = (tex, tint) => new THREE.MeshPhysicalMaterial({
    color: tint, map: tex.map, bumpMap: tex.bumpMap, bumpScale: 0.007, roughnessMap: tex.roughnessMap,
    roughness: 0.34, metalness: 0.02, clearcoat: 0.38, clearcoatRoughness: 0.28, alphaTest: 0.38, side: THREE.DoubleSide
  });
  const leafMats = [makeLeafMat(matureTex, 0xffffff), makeLeafMat(matureTex, 0xebf5e6), makeLeafMat(youngTex, 0xf4ffe8)];
  const petioleGeo = new THREE.CylinderGeometry(0.0020, 0.0028, 0.055, 6); petioleGeo.translate(0, 0.025, 0);
  const petioleMat = new THREE.MeshStandardMaterial({ color: 0x475e32, roughness: 0.72 });

  const addLeaves = (curve, count, u0, u1, sMin, sMax, seed) => {
    const pt = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      const frac = count === 1 ? 1.0 : i / (count - 1);
      curve.getPointAt(Math.min(0.99, u0 + frac * (u1 - u0)), pt);
      const pivot = new THREE.Group(); pivot.position.copy(pt);
      const azim = (i + seed) * 2.39996 + Math.sin(i * 5.7 + seed) * 0.22;
      const pitch = 0.42 + (1.0 - frac) * 0.48 + Math.cos(i * 3.1 + seed) * 0.14;
      const roll = Math.sin(i * 4.3 + seed) * 0.26;
      pivot.rotation.set(pitch, azim, roll, 'YXZ');
      const isTip = frac > 0.80;
      const sc = (isTip ? sMin * 0.85 : (sMax - frac * (sMax - sMin))) * (0.90 + ((i * 19 + seed) % 10) * 0.02);
      const pet = new THREE.Mesh(petioleGeo, petioleMat); pet.scale.setScalar(sc); pivot.add(pet);
      const leaf = new THREE.Mesh(leafGeo, leafMats[isTip ? 2 : ((i + seed) % 2)]);
      leaf.position.y = 0.042 * sc; leaf.scale.set(sc * (0.94 + (i % 3) * 0.06), sc, sc);
      leaf.castShadow = true; leaf.receiveShadow = true; pivot.add(leaf);
      pivot.userData.baseRotX = pitch; pivot.userData.baseRotZ = roll; pivot.userData.phase = i * 0.73 + seed * 1.4;
      leafPivotsOut.push(pivot); grp.add(pivot);
    }
  };
  addLeaves(trunkCurve, 14, 0.72, 1.0, 0.65, 1.05, 1);
  branchCurves.forEach((c, idx) => addLeaves(c, 13, 0.28, 1.0, 0.62, 1.02, 10 + idx * 17));
  return grp;
}

/* ============================================================================
 * 4. MAIN MOUNT FUNCTION — FULL 3D GPU ULTRA STAGE + AUTO-LOAD TIA GLB
 * ============================================================================ */
function mount(container, initOpts = {}) {
  if (!container) {
    return {
      setEmotion: () => {}, setCameraPreset: () => {}, setEyeContact: () => {},
      setQuality: () => {}, triggerProp: () => {}, triggerSilenceRipple: () => {},
      triggerQiSurge: () => {}, triggerTensionPulse: () => {},
      setAudioAnalyser: () => {}, startSpeechLipSync: () => {}, stopSpeechLipSync: () => {},
      loadGlbBuffer: () => {}, destroy: () => {}
    };
  }

  let disposed = false;
  let rafId = null;
  const isMobileGpu = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const onModelStatus = typeof initOpts.onModelStatus === 'function' ? initOpts.onModelStatus : () => {};

  container.innerHTML = '';
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
  const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy() || 8);
  const ultraShadowRes = isMobileGpu ? 2048 : Math.min(4096, renderer.capabilities.maxTextureSize || 2048);

  const initW = Math.max(1, container.clientWidth || window.innerWidth);
  const initH = Math.max(1, container.clientHeight || window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileGpu ? 1.75 : 2.0));
  renderer.setSize(initW, initH);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x28231e);

  // Soft Cinematic PMREM Environment
  const envTex = (() => {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x4a423a);
    const makeCard = (c1, c2, mul) => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256; const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 128); g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(mul, mul, mul), side: THREE.DoubleSide });
    };
    const addScrim = (pos, look, w, h, c1, c2, mul) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), makeCard(c1, c2, mul));
      m.position.set(...pos); m.lookAt(...look); envScene.add(m);
    };
    addScrim([-9.5, 4.0, 2.2], [0, 1, 0], 12, 8.5, '#fff3d6', '#a48868', 1.78);
    addScrim([-3.0, 9.5, 2.0], [0, 0, 0], 13, 10, '#ebf4ff', '#6a7485', 1.28);
    addScrim([8.5, 3.0, 3.2], [0, 1, 0], 10, 8, '#f6e4cc', '#6d5b4a', 1.08);
    addScrim([-4.5, 5.2, -7.8], [0, 1.1, 0], 8.5, 5.2, '#ffe5b8', '#524438', 1.42);
    addScrim([0, -5.5, 1.0], [0, 1, 0], 14, 14, '#846d57', '#3c3127', 0.78);
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const rt = pmrem.fromScene(envScene, 0.05);
    pmrem.dispose();
    return rt.texture;
  })();
  scene.environment = envTex;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.82;

  const camera = new THREE.PerspectiveCamera(34, initW / initH, 0.04, 180);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 0.35;
  controls.maxDistance = 4.6;
  controls.maxPolarAngle = Math.PI * 0.56;

  // 6-Point Golden-Hour Lighting (Sun from Left Curtain Wall -X -> Soft Shadows Right +X)
  scene.add(new THREE.HemisphereLight(0xf6f2ec, 0x5c4c3c, 0.45));

  const sunLight = new THREE.DirectionalLight(0xffebd0, 1.72);
  sunLight.position.set(-5.0, 3.05, 1.85);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(ultraShadowRes, ultraShadowRes);
  sunLight.shadow.camera.near = 0.5; sunLight.shadow.camera.far = 16.0;
  sunLight.shadow.camera.left = -3.8; sunLight.shadow.camera.right = 3.8;
  sunLight.shadow.camera.top = 3.4; sunLight.shadow.camera.bottom = -1.2;
  sunLight.shadow.bias = -0.00025; sunLight.shadow.normalBias = 0.015; sunLight.shadow.radius = 4.6;
  scene.add(sunLight);

  const windowSkyFill = new THREE.DirectionalLight(0xd9e9ff, 0.50); windowSkyFill.position.set(-3.4, 2.3, 2.8); scene.add(windowSkyFill);
  const fillLight = new THREE.DirectionalLight(0xf5e0c6, 0.38); fillLight.position.set(3.2, 1.6, 2.2); scene.add(fillLight);
  const rimLight = new THREE.DirectionalLight(0xffe0b2, 0.58); rimLight.position.set(-1.6, 2.2, -2.6); scene.add(rimLight);
  const lampPoolLight = new THREE.PointLight(0xffc985, 1.45, 6.4, 1.7); lampPoolLight.position.set(2.15, 1.82, -1.68); scene.add(lampPoolLight);
  const artSpotLight = new THREE.PointLight(0xffddb0, 0.85, 3.8, 1.9); artSpotLight.position.set(2.95, 2.15, -0.35); scene.add(artSpotLight);
  const fxAccentLight = new THREE.PointLight(0x99f6e4, 0.0, 4.5, 1.8); fxAccentLight.position.set(0.0, 1.35, 0.65); scene.add(fxAccentLight);

  // Safe Post-Processing (UnsignedByteType + Bloom + CinemaGrade BEFORE OutputPass)
  let composer = null, bloomPass = null, cinemaPass = null, useComposer = false;
  const CinemaGradeShader = {
    uniforms: {
      tDiffuse: { value: null },
      uVignette: { value: 0.21 },
      uSharpness: { value: 0.10 },
      uResolution: { value: new THREE.Vector2(initW, initH) }
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform float uVignette; uniform float uSharpness; uniform vec2 uResolution; varying vec2 vUv;
      void main() {
        vec2 texel = 1.0 / max(uResolution, vec2(1.0));
        vec4 col = texture2D(tDiffuse, vUv);
        vec3 blur = (texture2D(tDiffuse, vUv + vec2(0.0, texel.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, texel.y)).rgb +
                     texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)).rgb) * 0.25;
        vec3 rgb = max(col.rgb + (col.rgb - blur) * uSharpness, vec3(0.0));
        float luma = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
        rgb *= mix(vec3(0.96, 0.98, 1.03), vec3(1.03, 1.00, 0.96), smoothstep(0.14, 0.86, luma));
        rgb = rgb * 0.978 + vec3(0.006, 0.006, 0.008);
        vec2 d = vUv - vec2(0.5);
        rgb *= clamp(1.0 - dot(d, d) * uVignette, 0.76, 1.0);
        gl_FragColor = vec4(rgb, col.a);
      }
    `
  };
  try {
    const rt = new THREE.WebGLRenderTarget(initW, initH, { type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    bloomPass = new UnrealBloomPass(new THREE.Vector2(initW, initH), 0.18, 0.60, 1.06);
    composer.addPass(bloomPass);
    cinemaPass = new ShaderPass(CinemaGradeShader);
    composer.addPass(cinemaPass);
    composer.addPass(new OutputPass());
    useComposer = true;
  } catch (_) { useComposer = false; }

  // ==========================================================================
  // BUILD ULTRA CONSULTATION ROOM + BOTANICAL TREE + PANORAMIC BANGKOK SKYLINE
  // ==========================================================================
  const envAnim = {
    trainA: null, trainB: null, beaconMats: [], clouds: [], steam: [],
    carsFwd: null, carsBwd: null, carsFwdData: [], carsBwdData: [],
    craneArm: null, riverBump: null, clockCtx: null, clockTex: null, lastClockMin: -1,
    leafPivots: []
  };
  const chairRig = { group: null, seatGroup: null, stemMesh: null };
  const propTargets = { tissuePos: new THREE.Vector3(0.22, 0.60, 0.88), waterPos: new THREE.Vector3(-0.10, 0.58, 0.95) };
  const treeWorldPos = new THREE.Vector3(-1.58, 1.02, -1.36);

  (() => {
    const room = new THREE.Group();
    const windowX = -2.35, floorW = 6.2, floorD = 7.4;

    const { map: oakMap, roughnessMap: oakRough, bumpMap: oakBump } = makeOakFloorTextures(maxAniso);
    const { map: travMap, bumpMap: travBump } = makeTravertineTextures(maxAniso);
    const { map: rugMap, bumpMap: rugBump } = makeWovenRugTextures(maxAniso);
    const { map: lMap, bumpMap: lBump } = makeLeatherTextures(maxAniso);

    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd2ac6e, roughness: 0.24, metalness: 0.88 });
    const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x352e28, roughness: 0.38, metalness: 0.68 });
    const walnutMat = new THREE.MeshStandardMaterial({ color: 0x523c2c, roughness: 0.52, metalness: 0.04 });
    const travMat = new THREE.MeshStandardMaterial({ map: travMap, bumpMap: travBump, bumpScale: 0.008, roughness: 0.56, metalness: 0.02 });
    const closerMat = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.35, metalness: 0.72 });
    const ledWarmMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.42, 1.18, 0.86) });

    // Floor & Woven Herringbone Rug
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(floorW, floorD),
      new THREE.MeshStandardMaterial({ map: oakMap, roughnessMap: oakRough, bumpMap: oakBump, bumpScale: 0.006, roughness: 0.42, metalness: 0.04 })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.set(windowX + floorW * 0.5, 0, 0.3); floor.receiveShadow = true; room.add(floor);

    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 0.014, 2.75),
      new THREE.MeshStandardMaterial({ map: rugMap, bumpMap: rugBump, bumpScale: 0.012, roughness: 0.94 })
    );
    rug.position.set(0.18, 0.007, 0.35); rug.receiveShadow = true; room.add(rug);

    // Coffered Ceiling + LED Coves + Brass Downlights + Linear AC Grille
    const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), new THREE.MeshStandardMaterial({ color: 0xe3dacd, roughness: 0.88 }));
    ceiling.rotation.x = Math.PI / 2; ceiling.position.set(windowX + floorW * 0.5, 3.08, 0.3); room.add(ceiling);
    const soffitMat = new THREE.MeshStandardMaterial({ color: 0xd6ccbe, roughness: 0.85 });
    const soffitBack = new THREE.Mesh(new THREE.BoxGeometry(floorW, 0.14, 0.46), soffitMat); soffitBack.position.set(windowX + floorW * 0.5, 3.01, -2.02); room.add(soffitBack);
    const soffitRight = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, floorD), soffitMat); soffitRight.position.set(windowX + floorW - 0.23, 3.01, 0.3); room.add(soffitRight);
    const coveLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 6.2), ledWarmMat); coveLeft.position.set(windowX + 0.32, 3.02, 0.2); room.add(coveLeft);
    const coveBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 0.05), ledWarmMat); coveBack.position.set(0.65, 2.95, -1.78); room.add(coveBack);

    [[-0.85, -1.2], [0.65, -1.2], [2.15, -1.2], [-0.85, 0.6], [0.65, 0.6], [2.15, 0.6]].forEach(([dx, dz]) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.011, 10, 24), brassMat);
      ring.rotation.x = Math.PI / 2; ring.position.set(dx, 3.07, dz); room.add(ring);
      const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.058, 18), ledWarmMat);
      bulb.rotation.x = Math.PI / 2; bulb.position.set(dx, 3.065, dz); room.add(bulb);
    });
    const acSlot = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.02, 0.12), bronzeMat); acSlot.position.set(0.25, 3.07, -1.96); room.add(acSlot);

    // Walls, Baseboards, Travertine Slab, Walnut Acoustic Slats + Wall Art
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

    const artGrp = new THREE.Group();
    const artFrame = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.18, 0.94), brassMat); artFrame.castShadow = true; artGrp.add(artFrame);
    artGrp.add(new THREE.Mesh(new THREE.BoxGeometry(0.050, 1.12, 0.88), new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.9 })));
    const artCanvas = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.98), new THREE.MeshStandardMaterial({ map: makeSereneArtTexture(maxAniso), roughness: 0.78 }));
    artCanvas.rotation.y = -Math.PI / 2; artCanvas.position.x = -0.028; artGrp.add(artCanvas);
    const picArm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.018, 0.44), brassMat); picArm.position.set(-0.12, 0.68, 0); artGrp.add(picArm);
    const picLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.01, 0.38), ledWarmMat); picLed.position.set(-0.20, 0.668, 0); artGrp.add(picLed);
    artGrp.position.set(windowX + floorW - 0.09, 1.62, -0.35); room.add(artGrp);

    // Credenza Cabinet + Live Bangkok Digital Clock + Vase + Books
    const credGrp = new THREE.Group();
    const credBody = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.68, 0.40), walnutMat); credBody.position.y = 0.48; credBody.castShadow = true; credBody.receiveShadow = true; credGrp.add(credBody);
    const credTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.032, 0.43), travMat); credTop.position.y = 0.836; credTop.receiveShadow = true; credGrp.add(credTop);
    for (let d = 0; d < 3; d++) {
      const pull = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 10), brassMat);
      pull.position.set(-0.32 + d * 0.32, 0.56, 0.21); credGrp.add(pull);
    }
    [[-0.50, -0.14], [0.50, -0.14], [-0.50, 0.14], [0.50, 0.14]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.010, 0.14, 12), brassMat);
      leg.position.set(lx, 0.07, lz); credGrp.add(leg);
    });
    const vase = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0, 0), new THREE.Vector2(0.065, 0.01), new THREE.Vector2(0.09, 0.10), new THREE.Vector2(0.048, 0.22), new THREE.Vector2(0.056, 0.26)
    ], 20), new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.48 }));
    vase.position.set(-0.34, 0.85, 0.02); vase.castShadow = true; credGrp.add(vase);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x6f7c62, roughness: 0.72 });
    for (let s = 0; s < 5; s++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.005, 0.34 + (s % 3) * 0.06, 6), stemMat);
      st.position.set(-0.34 + (s - 2) * 0.02, 1.12, 0.02 + ((s % 2) - 0.5) * 0.03);
      st.rotation.set((s % 3 - 1) * 0.14, 0, (s - 2) * 0.12); credGrp.add(st);
    }
    const book1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.18), new THREE.MeshStandardMaterial({ color: 0x2d4a4c, roughness: 0.78 }));
    book1.position.set(0.26, 0.868, 0.02); book1.rotation.y = 0.08; credGrp.add(book1);
    const book2 = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.024, 0.16), new THREE.MeshStandardMaterial({ color: 0xc2b29b, roughness: 0.82 }));
    book2.position.set(0.27, 0.896, 0.01); book2.rotation.y = -0.10; credGrp.add(book2);
    const { tex: clkTex, ctx: clkCtx } = makeLiveClockTexture();
    envAnim.clockCtx = clkCtx; envAnim.clockTex = clkTex; drawLiveClock(clkCtx, clkTex);
    const clockBody = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.11, 0.045), bronzeMat);
    clockBody.position.set(-0.02, 0.905, -0.02); clockBody.rotation.y = 0.12;
    const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.095), new THREE.MeshBasicMaterial({ map: clkTex }));
    clockFace.position.z = 0.024; clockBody.add(clockFace); credGrp.add(clockBody);
    credGrp.position.set(-0.45, 0, -1.94); room.add(credGrp);

    // Door + Exterior Room Sign ("ห้องรับรองญาติ")
    const doorGrp = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x3b3129, roughness: 0.52 });
    const doorWoodMat = new THREE.MeshStandardMaterial({ color: 0x8a6d52, roughness: 0.56 });
    const dL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.24, 0.16), frameMat); dL.position.set(-0.54, 1.12, 0); doorGrp.add(dL);
    const dR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.24, 0.16), frameMat); dR.position.set(0.54, 1.12, 0); doorGrp.add(dR);
    const dT = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.16), frameMat); dT.position.set(0, 2.24, 0); doorGrp.add(dT);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.18, 0.06), doorWoodMat); leaf.position.set(0, 1.09, -0.01); leaf.receiveShadow = true; doorGrp.add(leaf);
    const frost = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 1.48), new THREE.MeshPhysicalMaterial({ color: 0xe6edf5, roughness: 0.30, transmission: 0.25, transparent: true, opacity: 0.84 }));
    frost.position.set(-0.22, 1.18, 0.025); doorGrp.add(frost);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.06), brassMat); handle.position.set(-0.36, 0.98, 0.05); doorGrp.add(handle);
    const closer = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.055, 0.055), closerMat); closer.position.set(0.14, 2.08, 0.05); doorGrp.add(closer);
    const signBack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.17, 0.014), closerMat); signBack.position.set(0.08, 1.56, -0.052);
    const signFace = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.155), new THREE.MeshStandardMaterial({ map: makeSignTexture('ห้องรับรองญาติ', 'FAMILY CONSULTATION ROOM', maxAniso), roughness: 0.35 }));
    signFace.rotation.y = Math.PI; signFace.position.set(0, 0, -0.008); signBack.add(signFace); doorGrp.add(signBack);
    doorGrp.position.set(1.08, 0, -2.18); room.add(doorGrp);

    // Curtain Wall Window (-X) + Pleated Dual Drapes + NaN-Safe Golden Sunbeam
    const mullionMat = new THREE.MeshStandardMaterial({ color: 0x262422, roughness: 0.36, metalness: 0.65 });
    const glassPane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.0, 3.06),
      new THREE.MeshPhysicalMaterial({ color: 0xedf5ff, roughness: 0.05, metalness: 0.05, clearcoat: 0.8, transparent: true, opacity: 0.10, depthWrite: false })
    );
    glassPane.rotation.y = Math.PI / 2; glassPane.position.set(windowX, 1.53, 0.3); room.add(glassPane);
    [-2.1, -0.45, 1.2, 2.85].forEach(zPos => {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.085, 3.08, 0.075), mullionMat); vBar.position.set(windowX, 1.54, zPos); vBar.castShadow = true; room.add(vBar);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.02, 3.08, 0.09), bronzeMat); cap.position.set(windowX + 0.045, 1.54, zPos); room.add(cap);
    });
    [0.04, 1.05, 3.04].forEach(yPos => {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.065, 7.0), mullionMat); hBar.position.set(windowX, yPos, 0.3); room.add(hBar);
    });
    const makeDrape = (w, h, colHex, op) => {
      const geo = new THREE.PlaneGeometry(w, h, 24, 6);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin(pos.getX(i) * 26.0) * 0.036);
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.92, transparent: op < 1, opacity: op, side: THREE.DoubleSide }));
      mesh.rotation.y = Math.PI / 2; return mesh;
    };
    const sheerDrape = makeDrape(0.95, 2.98, 0xf6efe4, 0.62); sheerDrape.position.set(windowX + 0.09, 1.53, -1.68); room.add(sheerDrape);
    const linenDrape = makeDrape(0.42, 2.98, 0x8e7c69, 1.0); linenDrape.position.set(windowX + 0.14, 1.53, -1.96); linenDrape.castShadow = true; room.add(linenDrape);

    const beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: { uColor: { value: new THREE.Color(0xffe1b0) }, uOpacity: { value: 0.050 } },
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
    const sunBeam = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.3), beamMat);
    sunBeam.position.set(-1.1, 1.55, 0.1); sunBeam.rotation.set(0.18, 0.45, -0.58); room.add(sunBeam);

    // Designer Floor Lamp + Realistic Botanical 3D Fiddle-Leaf Fig Tree
    const lampGrp = new THREE.Group();
    const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.032, 28), travMat); lBase.position.y = 0.016; lampGrp.add(lBase);
    const lPole = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 1.62, 16), brassMat); lPole.position.y = 0.82; lPole.castShadow = true; lampGrp.add(lPole);
    const lShade = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 0.32, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xf7e7cc, emissive: new THREE.Color(0xffc985), emissiveIntensity: 0.78, roughness: 0.85, side: THREE.DoubleSide }));
    lShade.position.y = 1.66; lampGrp.add(lShade); lampGrp.position.set(2.15, 0, -1.70); room.add(lampGrp);

    const realTree = buildRealisticFiddleLeafTree(brassMat, maxAniso, envAnim.leafPivots);
    realTree.position.set(treeWorldPos.x, 0, treeWorldPos.z);
    room.add(realTree);

    // Genuine Leather Swivel Chair (Auto-Fit Ready)
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: lMap, bumpMap: lBump, bumpScale: 0.015, roughness: 0.50, metalness: 0.06 });
    const chairGrp = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.024, 0.038), brassMat);
      leg.position.set(0, 0.026, 0); leg.rotation.y = a; leg.castShadow = true; leg.receiveShadow = true; chairGrp.add(leg);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.014, 14), closerMat);
      pad.position.set(Math.cos(a) * 0.27, 0.007, Math.sin(a) * 0.27); chairGrp.add(pad);
      const pad2 = pad.clone(); pad2.position.set(-Math.cos(a) * 0.27, 0.007, -Math.sin(a) * 0.27); chairGrp.add(pad2);
    }
    const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 1.0, 24), brassMat);
    stemMesh.position.y = 0.22; stemMesh.scale.y = 0.40; stemMesh.castShadow = true; chairGrp.add(stemMesh);

    const seatGrp = new THREE.Group(); seatGrp.position.y = 0.44;
    const seatCushion = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.30, 0.085, 36), leatherMat);
    seatCushion.scale.set(1.06, 1.0, 1.08); seatCushion.position.set(0, -0.0425, 0.02); seatCushion.castShadow = true; seatCushion.receiveShadow = true; seatGrp.add(seatCushion);
    const seatPiping = new THREE.Mesh(new THREE.TorusGeometry(0.332, 0.009, 10, 42), new THREE.MeshStandardMaterial({ color: 0x3f2b20, roughness: 0.45 }));
    seatPiping.rotation.x = Math.PI / 2; seatPiping.scale.set(1.06, 1.08, 1.0); seatPiping.position.set(0, -0.005, 0.02); seatGrp.add(seatPiping);
    const backMat = leatherMat.clone(); backMat.side = THREE.DoubleSide;
    const backShell = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.33, 0.64, 32, 1, true, Math.PI * 0.62, Math.PI * 0.76), backMat);
    backShell.position.set(0, 0.27, -0.02); backShell.castShadow = true; backShell.receiveShadow = true; seatGrp.add(backShell);
    const backTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.358, 0.338, 0.64, 32, 1, true, Math.PI * 0.64, Math.PI * 0.72), walnutMat);
    backTrim.position.set(0, 0.27, -0.024); seatGrp.add(backTrim);
    const lumbar = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 18), leatherMat);
    lumbar.scale.set(1.24, 0.56, 0.40); lumbar.position.set(0, 0.16, -0.22); lumbar.castShadow = true; lumbar.receiveShadow = true; seatGrp.add(lumbar);
    chairGrp.add(seatGrp); room.add(chairGrp);
    chairRig.group = chairGrp; chairRig.seatGroup = seatGrp; chairRig.stemMesh = stemMesh;

    // Two-Tier Travertine Coffee Table + Tissue + Warm Water Glass + Carafe + Notepad
    const tableGrp = new THREE.Group();
    const tTop = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.030, 0.48), travMat); tTop.position.y = 0.485; tTop.castShadow = true; tTop.receiveShadow = true; tableGrp.add(tTop);
    const tShelf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.020, 0.40), walnutMat); tShelf.position.y = 0.18; tShelf.receiveShadow = true; tableGrp.add(tShelf);
    [[-0.37, -0.20], [0.37, -0.20], [-0.37, 0.20], [0.37, 0.20]].forEach(([lx, lz]) => {
      const tl = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.48, 14), brassMat); tl.position.set(lx, 0.24, lz); tl.castShadow = true; tableGrp.add(tl);
    });
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.012, 28), brassMat); tray.position.set(-0.16, 0.506, 0.02); tray.receiveShadow = true; tableGrp.add(tray);
    const tBox = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.088, 0.115), new THREE.MeshStandardMaterial({ color: 0xe3dcd0, roughness: 0.72 }));
    tBox.position.set(0.20, 0.544, -0.02); tBox.rotation.y = -0.18; tBox.castShadow = true; tableGrp.add(tBox);
    const tSlot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.006, 0.022), bronzeMat); tSlot.position.set(0.20, 0.589, -0.02); tSlot.rotation.y = -0.18; tableGrp.add(tSlot);
    const tSheet = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.085, 10), new THREE.MeshStandardMaterial({ color: 0xfcfcf9, roughness: 0.92, side: THREE.DoubleSide }));
    tSheet.position.set(0.20, 0.618, -0.02); tSheet.rotation.set(0.12, 0.3, 0.24); tableGrp.add(tSheet);
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xf2f9ff, roughness: 0.06, clearcoat: 1.0, transparent: true, opacity: 0.44, side: THREE.DoubleSide });
    const glassCup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.105, 24, 1, true), glassMat); glassCup.position.set(-0.12, 0.564, 0.05); tableGrp.add(glassCup);
    const waterFill = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.075, 20), new THREE.MeshPhysicalMaterial({ color: 0xdff2ff, roughness: 0.10, transparent: true, opacity: 0.55 }));
    waterFill.position.set(-0.12, 0.548, 0.05); tableGrp.add(waterFill);
    const carafe = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0, 0), new THREE.Vector2(0.046, 0.005), new THREE.Vector2(0.050, 0.09), new THREE.Vector2(0.030, 0.17), new THREE.Vector2(0.034, 0.21)
    ], 22), glassMat);
    carafe.position.set(-0.22, 0.512, -0.03); tableGrp.add(carafe);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.016, 0.30), new THREE.MeshStandardMaterial({ color: 0x263544, roughness: 0.68 }));
    pad.position.set(0.05, 0.198, 0); pad.rotation.y = 0.22; tableGrp.add(pad);
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.14, 8), brassMat);
    pen.rotation.z = Math.PI / 2; pen.rotation.y = 0.38; pen.position.set(0.06, 0.210, 0.02); tableGrp.add(pen);
    tableGrp.position.set(0.02, 0, 0.90); room.add(tableGrp);

    const steamGeo = new THREE.SphereGeometry(0.018, 8, 6);
    for (let i = 0; i < 4; i++) {
      const sm = new THREE.Mesh(steamGeo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, depthWrite: false }));
      sm.position.set(-0.10, 0.64, 0.95); sm.userData.phase = i * 0.25; room.add(sm); envAnim.steam.push(sm);
    }

    // Panoramic Bangkok Vista (Sky, Clouds, River, Park, Temple, Expressway Traffic, Dual BTS, 13+ Towers — NO Silhouettes)
    const bkk = new THREE.Group();
    bkk.add(new THREE.Mesh(new THREE.SphereGeometry(135, 36, 22), new THREE.MeshBasicMaterial({ map: makeGoldenSkyTexture(), side: THREE.BackSide, fog: false })));

    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffe6c7, transparent: true, opacity: 0.32, depthWrite: false });
    for (let i = 0; i < 10; i++) {
      const cl = new THREE.Group();
      for (let b = 0; b < 4; b++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(2.4 + (b % 3) * 0.9, 12, 8), cloudMat);
        puff.scale.set(2.6, 0.48, 1.1); puff.position.set((b - 1.5) * 2.5, (b % 2) * 0.45, (b % 2) * 0.6); cl.add(puff);
      }
      cl.position.set(-55 - (i % 4) * 12, 11 + (i % 4) * 3.8, -34 + i * 7.5);
      cl.userData.speed = 0.18 + (i % 3) * 0.08; bkk.add(cl); envAnim.clouds.push(cl);
    }

    const cityGround = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshStandardMaterial({ color: 0x454d47, roughness: 0.95 }));
    cityGround.rotation.x = -Math.PI / 2; cityGround.position.set(-48, -24, 0); bkk.add(cityGround);

    const riverBump = makeRiverWaterBump(); envAnim.riverBump = riverBump;
    const river = new THREE.Mesh(new THREE.PlaneGeometry(16, 150), new THREE.MeshStandardMaterial({ color: 0x586b74, bumpMap: riverBump, bumpScale: 0.06, roughness: 0.18, metalness: 0.65 }));
    river.rotation.x = -Math.PI / 2; river.rotation.z = 0.16; river.position.set(-64, -23.75, 0); bkk.add(river);

    const park = new THREE.Mesh(new THREE.PlaneGeometry(26, 38), new THREE.MeshStandardMaterial({ color: 0x38613f, roughness: 0.92 }));
    park.rotation.x = -Math.PI / 2; park.position.set(-19, -23.82, -4); bkk.add(park);
    const parkPond = new THREE.Mesh(new THREE.CircleGeometry(5.5, 28), new THREE.MeshStandardMaterial({ color: 0x4d6c75, roughness: 0.16, metalness: 0.55 }));
    parkPond.rotation.x = -Math.PI / 2; parkPond.scale.set(1.2, 1.6, 1); parkPond.position.set(-18, -23.76, -6); bkk.add(parkPond);

    // Instanced Multi-Canopy Outdoor Park Trees (Trunks + Double Layered Foliage)
    const pTrunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.28, 2.2, 7), new THREE.MeshStandardMaterial({ color: 0x4a3829, roughness: 0.92 }), 58);
    const pCrownInst = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.35, 1), new THREE.MeshStandardMaterial({ color: 0x2f5f36, roughness: 0.86 }), 116);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 58; i++) {
      const tx = -9 - ((i * 17.3) % 20), tz = -21 + ((i * 29.7) % 34), s = 0.72 + ((i * 7) % 10) * 0.08;
      dummy.position.set(tx, -23.0, tz); dummy.scale.set(s, s, s); dummy.rotation.set(0, i, 0); dummy.updateMatrix(); pTrunkInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(tx, -21.4 + s * 0.4, tz); dummy.scale.set(s * 1.2, s * 0.78, s * 1.2); dummy.updateMatrix(); pCrownInst.setMatrixAt(i * 2, dummy.matrix);
      dummy.position.set(tx + 0.45 * s, -20.8 + s * 0.4, tz - 0.35 * s); dummy.scale.set(s * 0.85, s * 0.68, s * 0.85); dummy.updateMatrix(); pCrownInst.setMatrixAt(i * 2 + 1, dummy.matrix);
    }
    pTrunkInst.instanceMatrix.needsUpdate = true; pCrownInst.instanceMatrix.needsUpdate = true;
    bkk.add(pTrunkInst); bkk.add(pCrownInst);

    // Thai Temple Complex
    const templeGrp = new THREE.Group();
    const tGold = new THREE.MeshStandardMaterial({ color: 0xebb948, roughness: 0.24, metalness: 0.84 });
    const tRed = new THREE.MeshStandardMaterial({ color: 0x8f2922, roughness: 0.55 });
    const tCream = new THREE.MeshStandardMaterial({ color: 0xe8decb, roughness: 0.76 });
    const tBase = new THREE.Mesh(new THREE.BoxGeometry(6.4, 2.2, 6.4), tCream); tBase.position.y = 1.1; templeGrp.add(tBase);
    const tBell = new THREE.Mesh(new THREE.ConeGeometry(1.9, 6.8, 20), tGold); tBell.position.y = 5.6; templeGrp.add(tBell);
    const tSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.22, 2.2, 10), tGold); tSpire.position.y = 9.6; templeGrp.add(tSpire);
    const hall = new THREE.Mesh(new THREE.BoxGeometry(4.2, 2.6, 7.6), tCream); hall.position.set(6.0, 1.3, -1.5); templeGrp.add(hall);
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(4.8, 2.6, 4), tRed); roof1.rotation.y = Math.PI / 4; roof1.scale.set(0.75, 1.0, 1.45); roof1.position.set(6.0, 3.8, -1.5); templeGrp.add(roof1);
    templeGrp.position.set(-34, -24, 11.5); bkk.add(templeGrp);

    // Expressway + Moving Headlights/Taillights
    const roadX = -11.5, roadY = -12.5;
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x76716a, roughness: 0.88 });
    const hwyDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.7, 130), new THREE.MeshStandardMaterial({ color: 0x2c2f34, roughness: 0.90 }));
    hwyDeck.position.set(roadX, roadY, 0); bkk.add(hwyDeck);
    const hwyGL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.9, 130), concreteMat); hwyGL.position.set(roadX - 3.45, roadY + 0.45, 0); bkk.add(hwyGL);
    const hwyGR = hwyGL.clone(); hwyGR.position.x = roadX + 3.45; bkk.add(hwyGR);

    const carGeo = new THREE.BoxGeometry(0.85, 0.24, 1.65);
    envAnim.carsFwd = new THREE.InstancedMesh(carGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.9, 1.4) }), 18);
    envAnim.carsBwd = new THREE.InstancedMesh(carGeo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.22, 0.16) }), 18);
    for (let i = 0; i < 18; i++) {
      envAnim.carsFwdData.push({ x: roadX - 1.5 + (i % 2) * 1.1, z: -60 + i * 6.8 + (i % 3) * 1.2, sp: 7.5 + (i % 4) * 1.4 });
      envAnim.carsBwdData.push({ x: roadX + 0.8 + (i % 2) * 1.1, z: -60 + i * 6.5 + (i % 3) * 1.5, sp: 8.0 + (i % 3) * 1.6 });
    }
    bkk.add(envAnim.carsFwd); bkk.add(envAnim.carsBwd);

    // 12 High-Rises + Foreground Condo (Clean Lit Rooms, NO Silhouettes)
    const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x22262c, roughness: 0.48, metalness: 0.45 });
    const beaconMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.22, 0.16) });
    envAnim.beaconMats.push(beaconMat);
    const poolGlowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.32, 1.15, 1.32) });

    [
      { x: -38, z: -15, w: 9.5, h: 36, d: 9.5, base: '#3b414a', glass: '#243548', cols: 5, rows: 15, seed: 1, helipad: true },
      { x: -47, z: -2,  w: 11,  h: 44, d: 11,  base: '#4a4642', glass: '#2c3d4f', cols: 6, rows: 18, seed: 2, spire: true },
      { x: -32, z: 7.5, w: 8.2, h: 31, d: 8.2, base: '#3e454e', glass: '#203244', cols: 4, rows: 12, seed: 3, pool: true },
      { x: -53, z: -19, w: 10.5,h: 49, d: 10.5,base: '#343a44', glass: '#1d2d3e', cols: 5, rows: 20, seed: 4, pixel: true },
      { x: -43, z: 17,  w: 9.2, h: 34, d: 9.2, base: '#46413d', glass: '#273646', cols: 5, rows: 14, seed: 5 },
      { x: -62, z: -8,  w: 11,  h: 40, d: 10,  base: '#3d4550', glass: '#233446', cols: 6, rows: 16, seed: 6, crane: true },
      { x: -58, z: 12,  w: 10,  h: 37, d: 10,  base: '#4b453f', glass: '#2a3848', cols: 5, rows: 15, seed: 7, spire: true },
      { x: -35, z: -29, w: 9.5, h: 33, d: 9.5, base: '#39404a', glass: '#213142', cols: 5, rows: 13, seed: 8 },
      { x: -48, z: 29,  w: 10,  h: 36, d: 10,  base: '#434144', glass: '#253545', cols: 5, rows: 14, seed: 10 },
      { x: -72, z: -26, w: 12,  h: 46, d: 12,  base: '#3c434d', glass: '#213040', cols: 6, rows: 18, seed: 11 },
      { x: -74, z: 4,   w: 13,  h: 42, d: 12,  base: '#494542', glass: '#293746', cols: 6, rows: 17, seed: 12 },
      { x: -70, z: 26,  w: 11,  h: 38, d: 11,  base: '#3e444e', glass: '#223242', cols: 5, rows: 15, seed: 13 }
    ].forEach(t => {
      const tex = makeBangkokFacadeTextures(t.base, t.glass, t.cols, t.rows, t.seed, maxAniso);
      const bldg = new THREE.Mesh(
        new THREE.BoxGeometry(t.w, t.h, t.d),
        new THREE.MeshStandardMaterial({ map: tex.map, emissive: new THREE.Color(1, 0.94, 0.85), emissiveMap: tex.emissiveMap, emissiveIntensity: 0.88, roughnessMap: tex.roughnessMap, roughness: 0.42, metalness: 0.28 })
      );
      bldg.position.set(t.x, -24 + t.h * 0.5, t.z); bkk.add(bldg);
      const roofY = -24 + t.h;
      const para = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.25, 0.7, t.d + 0.25), darkTrimMat); para.position.set(t.x, roofY + 0.35, t.z); bkk.add(para);
      if (t.spire) {
        const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.30, 8.2, 10), darkTrimMat); sp.position.set(t.x, roofY + 4.1, t.z); bkk.add(sp);
        const bc = new THREE.Mesh(new THREE.SphereGeometry(0.30, 10, 10), beaconMat); bc.position.set(t.x, roofY + 8.3, t.z); bkk.add(bc);
      }
      if (t.pixel) {
        for (let p = 0; p < 6; p++) {
          const n = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.3, 2.8), darkTrimMat);
          n.position.set(t.x + t.w * 0.45, -7 + p * 4.6, t.z - 2.4 + p * 1.0); bkk.add(n);
        }
        const cr = new THREE.Mesh(new THREE.BoxGeometry(t.w * 0.78, 0.45, t.d * 0.78), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.45, 1.25, 0.92) }));
        cr.position.set(t.x, roofY + 0.9, t.z); bkk.add(cr);
      }
      if (t.pool) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(t.w * 0.55, t.d * 0.72), poolGlowMat);
        pl.rotation.x = -Math.PI / 2; pl.position.set(t.x + t.w * 0.16, roofY + 0.75, t.z); bkk.add(pl);
      }
      if (t.helipad) {
        const hr = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.2, 24), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
        hr.rotation.x = -Math.PI / 2; hr.position.set(t.x + 1.0, roofY + 0.76, t.z - 1.0); bkk.add(hr);
      }
      if (t.crane) {
        const cMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.55, metalness: 0.4 });
        const mast = new THREE.Mesh(new THREE.BoxGeometry(0.55, 8.5, 0.55), cMat); mast.position.set(t.x, roofY + 4.25, t.z); bkk.add(mast);
        const arm = new THREE.Group(); arm.position.set(t.x, roofY + 8.3, t.z);
        const jib = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.45, 0.45), cMat); jib.position.x = 3.2; arm.add(jib);
        bkk.add(arm); envAnim.craneArm = arm;
      }
    });

    // Foreground Luxury Condo across BTS (3D Balconies + Warm/Cool Lit Rooms)
    const condoGrp = new THREE.Group();
    const condoW = 8.4, condoH = 31.5, condoD = 9.4;
    const condoTex = makeBangkokFacadeTextures('#47433e', '#223344', 4, 12, 9, maxAniso);
    const condoBody = new THREE.Mesh(
      new THREE.BoxGeometry(condoW, condoH, condoD),
      new THREE.MeshStandardMaterial({ map: condoTex.map, emissive: new THREE.Color(1, 0.94, 0.84), emissiveMap: condoTex.emissiveMap, emissiveIntensity: 0.86, roughnessMap: condoTex.roughnessMap, roughness: 0.46, metalness: 0.22 })
    );
    condoBody.position.y = condoH * 0.5; condoGrp.add(condoBody);
    const balcMat = new THREE.MeshStandardMaterial({ color: 0x6e6860, roughness: 0.76 });
    const balcGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xd8eaf8, roughness: 0.12, transparent: true, opacity: 0.36 });
    for (let fl = 0; fl < 7; fl++) {
      const by = 14.0 + fl * 2.75;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.16, condoD * 0.94), balcMat); slab.position.set(condoW * 0.5 + 0.34, by, 0); condoGrp.add(slab);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.82, condoD * 0.92), balcGlassMat); rail.position.set(condoW * 0.5 + 0.68, by + 0.48, 0); condoGrp.add(rail);
    }
    const drapeMat = new THREE.MeshBasicMaterial({ color: 0x3b2c22, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
    const roomLightMat = new THREE.MeshBasicMaterial({ color: 0xffdfa8, side: THREE.DoubleSide });
    const roomCoolMat = new THREE.MeshBasicMaterial({ color: 0xdfeeff, side: THREE.DoubleSide });
    [{ y: 24.8, z: -2.2, w: 2.0, h: 1.9, cool: false }, { y: 24.8, z: 2.2, w: 2.0, h: 1.9, cool: false }, { y: 22.05, z: 0.1, w: 2.2, h: 1.9, cool: true }, { y: 27.55, z: -0.2, w: 2.2, h: 1.9, cool: false }]
      .forEach(ap => {
        const apt = new THREE.Group(); apt.position.set(condoW * 0.5 + 0.04, ap.y, ap.z);
        const gb = new THREE.Mesh(new THREE.PlaneGeometry(ap.w, ap.h), ap.cool ? roomCoolMat : roomLightMat); gb.rotation.y = Math.PI / 2; apt.add(gb);
        [-ap.w * 0.42, ap.w * 0.42].forEach(cz => {
          const dr = new THREE.Mesh(new THREE.PlaneGeometry(ap.w * 0.16, ap.h), drapeMat); dr.rotation.y = Math.PI / 2; dr.position.set(0.03, 0, cz); apt.add(dr);
        });
        const ft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, ap.w + 0.08), darkTrimMat); ft.position.set(0.09, ap.h * 0.5, 0); apt.add(ft);
        const fb = ft.clone(); fb.position.y = -ap.h * 0.5; apt.add(fb);
        const mb = new THREE.Mesh(new THREE.BoxGeometry(0.07, ap.h, 0.05), darkTrimMat); mb.position.set(0.09, 0, 0); apt.add(mb);
        condoGrp.add(apt);
      });
    const roofBushMat = new THREE.MeshStandardMaterial({ color: 0x3b6641, roughness: 0.88 });
    for (let i = 0; i < 6; i++) {
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 8), roofBushMat); bush.position.set(2.5, condoH + 0.55, -3.5 + i * 1.4); condoGrp.add(bush);
    }
    condoGrp.position.set(-25.0, -24, -3.4); bkk.add(condoGrp);

    // Dual-Track BTS Viaduct + Station Canopy + 2 Opposing 4-Car Trains
    const btsX = -15.5, btsY = -1.65;
    const viaduct = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.95, 118), concreteMat); viaduct.position.set(btsX, btsY - 0.5, 0); bkk.add(viaduct);
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.62, 118), concreteMat); pL.position.set(btsX - 2.1, btsY + 0.16, 0); bkk.add(pL);
    const pR = pL.clone(); pR.position.x = btsX + 2.1; bkk.add(pR);
    for (let pz = -48; pz <= 48; pz += 12) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(1.3, 22.5, 1.4), concreteMat); pil.position.set(btsX, btsY - 12.0, pz); bkk.add(pil);
    }
    const stnGrp = new THREE.Group();
    const stnRoof = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.28, 18.0), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45, metalness: 0.35 }));
    stnRoof.position.y = 3.2; stnGrp.add(stnRoof);
    const stnLight = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.12, 16.5), ledWarmMat); stnLight.position.y = 3.0; stnGrp.add(stnLight);
    [-8, 0, 8].forEach(sz => {
      const cL = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.2, 10), darkTrimMat); cL.position.set(-2.6, 1.6, sz); stnGrp.add(cL);
      const cR = cL.clone(); cR.position.x = 2.6; stnGrp.add(cR);
    });
    stnGrp.position.set(btsX, btsY, -28); bkk.add(stnGrp);

    const makeBtsTrain = (dirSign) => {
      const tr = new THREE.Group();
      const bW = new THREE.MeshStandardMaterial({ color: 0xebeef2, roughness: 0.32, metalness: 0.18 });
      const sB = new THREE.MeshStandardMaterial({ color: 0x164a8a, roughness: 0.38 });
      const sR = new THREE.MeshStandardMaterial({ color: 0xc93038, roughness: 0.38 });
      const wL = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.38, 1.26, 1.04) });
      const hM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.3, 2.1, 1.6) });
      const tM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.2, 0.15) });
      for (let c = 0; c < 4; c++) {
        const car = new THREE.Group();
        const hull = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.48, 4.35), bW); hull.position.y = 0.74; car.add(hull);
        const s1 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.16, 4.36), sB); s1.position.y = 0.42; car.add(s1);
        const s2 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.08, 4.36), sR); s2.position.y = 0.56; car.add(s2);
        const wb = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.46, 3.85), wL); wb.position.y = 0.96; car.add(wb);
        if (c === 0) { const lg = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.08), dirSign < 0 ? hM : tM); lg.position.set(0, 0.45, -2.20); car.add(lg); }
        if (c === 3) { const lg = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.08), dirSign > 0 ? hM : tM); lg.position.set(0, 0.45, 2.20); car.add(lg); }
        car.position.z = (c - 1.5) * 4.55; tr.add(car);
      }
      return tr;
    };
    envAnim.trainA = makeBtsTrain(-1); envAnim.trainA.position.set(btsX + 0.95, btsY, 24); bkk.add(envAnim.trainA);
    envAnim.trainB = makeBtsTrain(1); envAnim.trainB.position.set(btsX - 0.95, btsY, -36); bkk.add(envAnim.trainB);

    room.add(bkk);
    scene.add(room);
  })();

  // ==========================================================================
  // TIA GLB LOADER, SKIN SSS, AUTO-FIT CHAIR & NATIVE RIG ANIMATION
  // ==========================================================================
  const loader = new GLTFLoader();
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  loader.setDRACOLoader(dracoLoader);

  const sssUniforms = {
    uSssLightDir: { value: new THREE.Vector3(-0.6, 0.5, 0.5).normalize() },
    uSssStrength: { value: 0.46 }
  };

  function attachSafeSkinSSS(physMat) {
    if (physMat.userData.__sssPatched) return;
    physMat.userData.__sssPatched = true;
    physMat.onBeforeCompile = (shader) => {
      shader.uniforms.uSssLightDir = sssUniforms.uSssLightDir;
      shader.uniforms.uSssStrength = sssUniforms.uSssStrength;
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\nuniform vec3 uSssLightDir;\nuniform float uSssStrength;`)
        .replace(
          '#include <lights_fragment_end>',
          `#include <lights_fragment_end>
          if ( uSssStrength > 0.001 ) {
            float sssNdl = dot( geometryNormal, normalize( uSssLightDir ) );
            float sssBand = smoothstep( -0.45, 0.25, sssNdl ) * ( 1.0 - smoothstep( 0.10, 0.72, sssNdl ) );
            float rimBase = clamp( 1.0 - max( 0.0, dot( geometryNormal, geometryViewDir ) ), 0.0001, 1.0 );
            float sssRim = pow( rimBase, 2.5 );
            reflectedLight.directDiffuse += material.diffuseColor * vec3( 0.96, 0.44, 0.36 ) * ( sssBand * 0.24 + sssRim * 0.12 ) * uSssStrength;
          }`
        );
    };
    physMat.customProgramCacheKey = () => 'nicha_prod_sss_v60';
  }

  function classifyRole(matName, meshName) {
    const m = (matName || '').toLowerCase(), o = (meshName || '').toLowerCase(), all = `${m} ${o}`;
    if (m.includes('hed_clr') || m.includes('cornea') || m.includes('eyeclear') || m.includes('eye_clr') || m.includes('lacrim') || m.includes('tear')) return 'cornea';
    if (m.includes('hed_eye') || (m.includes('eye') && !m.includes('brow') && !m.includes('lash'))) return 'eye';
    if (all.includes('lash') || m.includes('hed_las')) return 'lash';
    if (all.includes('brow') || m.includes('hed_brw')) return 'brow';
    if (all.includes('hair') || all.includes('pony')) return 'hair';
    if (all.includes('teeth') || all.includes('tet') || all.includes('tongue')) return 'mouth';
    if (all.includes('tshi') || all.includes('shirt') || all.includes('jean') || all.includes('shoe') || all.includes('tenni') || all.includes('sneak') || all.includes('coat') || all.includes('dress') || all.includes('skirt') || all.includes('cloth')) return 'cloth';
    return 'skin';
  }

  function upgradeMaterial(src, role) {
    const phys = src.isMeshPhysicalMaterial ? src : new THREE.MeshPhysicalMaterial();
    if (!src.isMeshPhysicalMaterial) {
      phys.name = src.name; phys.color.copy(src.color); phys.map = src.map; phys.normalMap = src.normalMap;
      if (src.normalScale) phys.normalScale.copy(src.normalScale);
      phys.roughnessMap = src.roughnessMap; phys.metalnessMap = src.metalnessMap; phys.aoMap = src.aoMap; phys.aoMapIntensity = src.aoMapIntensity;
      phys.emissive.copy(src.emissive); phys.emissiveMap = src.emissiveMap; phys.emissiveIntensity = src.emissiveIntensity;
      phys.alphaMap = src.alphaMap; phys.roughness = src.roughness; phys.metalness = src.metalness;
      phys.transparent = src.transparent; phys.opacity = src.opacity; phys.alphaTest = src.alphaTest;
      phys.side = src.side; phys.depthWrite = src.depthWrite;
    }
    if (phys.map) { phys.map.colorSpace = THREE.SRGBColorSpace; phys.map.anisotropy = Math.min(8, maxAniso); }
    phys.envMapIntensity = 0.78;
    if (role === 'skin') {
      attachSafeSkinSSS(phys); phys.metalness = 0.0; phys.roughness = THREE.MathUtils.clamp(phys.roughness, 0.56, 0.78);
      phys.envMapIntensity = 0.62; phys.specularIntensity = 0.32; phys.sheen = 0.22; phys.sheenRoughness = 0.74; phys.sheenColor = new THREE.Color(0xffd9ce);
    } else if (role === 'cornea') {
      phys.transparent = true; phys.opacity = 0.035; phys.alphaTest = 0; phys.depthWrite = false;
      phys.roughness = 0.02; phys.metalness = 0.0; phys.clearcoat = 1.0; phys.clearcoatRoughness = 0.03;
    } else if (role === 'eye') {
      phys.metalness = 0.0; phys.roughness = Math.min(0.14, phys.roughness);
    } else if (role === 'hair' || role === 'lash' || role === 'brow') {
      phys.side = THREE.DoubleSide; phys.metalness = 0.0; phys.roughness = Math.max(0.46, phys.roughness);
      phys.specularIntensity = role === 'hair' ? 0.34 : 0.20;
      if (phys.map !== null || phys.transparent || phys.alphaTest > 0) { phys.transparent = true; phys.alphaTest = 0.02; phys.depthWrite = false; }
    } else if (role === 'cloth') {
      phys.side = THREE.DoubleSide; if (!phys.metalnessMap) phys.metalness = 0.0; phys.roughness = Math.max(0.68, phys.roughness);
    }
    phys.needsUpdate = true;
    return phys;
  }

  let activeRoot = null, activeMixer = null, activeClip = null;
  let morphMeshes = [], corneaMats = [];
  const tiaRig = {
    head: null, headRestQ: null, headAxes: null,
    ponyRoot: null, ponyRelMat: null, ponyChain: [],
    fingerChains: [], headWorldPos: new THREE.Vector3(0, 1.16, 0.02)
  };

  function disposeModel() {
    if (activeMixer) { activeMixer.stopAllAction(); activeMixer = null; }
    activeClip = null; morphMeshes = []; corneaMats = [];
    tiaRig.head = null; tiaRig.ponyRoot = null; tiaRig.ponyChain = []; tiaRig.fingerChains = [];
    if (!activeRoot) return;
    activeRoot.traverse(o => {
      if (o.isMesh) {
        if (o.geometry) o.geometry.dispose();
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        ms.forEach(m => { if (m && m.dispose) m.dispose(); });
      }
    });
    scene.remove(activeRoot);
    activeRoot = null;
  }

  function computeSkinnedWorldBounds(root) {
    root.updateMatrixWorld(true);
    const box = new THREE.Box3(), vTmp = new THREE.Vector3();
    let cnt = 0;
    root.traverse(obj => {
      if (!obj.isMesh || !obj.visible || !obj.geometry?.attributes?.position) return;
      const pos = obj.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 1200));
      for (let i = 0; i < pos.count; i += step) {
        if (obj.isSkinnedMesh && typeof obj.getVertexPosition === 'function') obj.getVertexPosition(i, vTmp);
        else vTmp.fromBufferAttribute(pos, i);
        vTmp.applyMatrix4(obj.matrixWorld);
        if (Number.isFinite(vTmp.x) && Number.isFinite(vTmp.y) && Number.isFinite(vTmp.z)) { box.expandByPoint(vTmp); cnt++; }
      }
    });
    if (cnt === 0) box.setFromObject(root);
    return box;
  }

  function autoFitChairToNicha(root) {
    if (!root || !chairRig.seatGroup || !chairRig.stemMesh) return;
    root.updateMatrixWorld(true);
    let pelvis = null, head = null;
    root.traverse(o => {
      if (!o.isBone) return;
      const lo = (o.name || '').toLowerCase();
      if (!pelvis && /^(root\.x|c_spine_01\.x|spine_01\.x|pelvis|hips)$/.test(lo)) pelvis = o;
      if (!head && /^(head\.x|def[-_.]head|head)$/.test(lo)) head = o;
    });
    const hipPos = new THREE.Vector3(0, 0.52, 0);
    if (pelvis) pelvis.getWorldPosition(hipPos);
    if (head) head.getWorldPosition(tiaRig.headWorldPos);

    const vTmp = new THREE.Vector3();
    let minSeatY = Infinity, sumX = 0, sumZ = 0, hits = 0;
    root.traverse(obj => {
      if (!obj.isMesh || !obj.visible || !obj.geometry?.attributes?.position) return;
      if (!/(jean|body|whl_by|tia)/i.test(obj.name || '')) return;
      const pos = obj.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 2400));
      for (let i = 0; i < pos.count; i += step) {
        if (obj.isSkinnedMesh && typeof obj.getVertexPosition === 'function') obj.getVertexPosition(i, vTmp);
        else vTmp.fromBufferAttribute(pos, i);
        vTmp.applyMatrix4(obj.matrixWorld);
        const dx = vTmp.x - hipPos.x, dz = vTmp.z - hipPos.z;
        if (dx * dx + dz * dz < 0.048 && vTmp.y > 0.20 && vTmp.y < hipPos.y + 0.05) {
          if (vTmp.y < minSeatY) minSeatY = vTmp.y;
          sumX += vTmp.x; sumZ += vTmp.z; hits++;
        }
      }
    });

    const seatY = Number.isFinite(minSeatY) ? THREE.MathUtils.clamp(minSeatY - 0.008, 0.26, 0.64) : THREE.MathUtils.clamp(hipPos.y - 0.12, 0.34, 0.56);
    const seatX = hits > 8 ? sumX / hits : hipPos.x;
    const seatZ = hits > 8 ? sumZ / hits : hipPos.z;
    chairRig.group.position.set(seatX, 0, seatZ - 0.02);
    chairRig.seatGroup.position.y = seatY;
    const stemH = Math.max(0.10, seatY - 0.10);
    chairRig.stemMesh.scale.y = stemH;
    chairRig.stemMesh.position.y = 0.02 + stemH * 0.5;
  }

  function discoverNativeRig(root) {
    tiaRig.head = null; tiaRig.headRestQ = null; tiaRig.headAxes = null;
    tiaRig.ponyRoot = null; tiaRig.ponyRelMat = null; tiaRig.ponyChain = []; tiaRig.fingerChains = [];
    root.updateMatrixWorld(true);
    const bones = [];
    root.traverse(o => { if (o.isBone) bones.push(o); });
    const findB = (rxs) => {
      for (const rx of rxs) {
        const b = bones.find(bn => rx.test((bn.name || '').toLowerCase()));
        if (b) return b;
      }
      return null;
    };
    tiaRig.head = findB([/^head\.x$/, /^def[-_.]head$/, /^head$/]);
    tiaRig.ponyRoot = findB([/^hair_centerweight$/, /^ponytail_root$/]);
    if (tiaRig.head) {
      tiaRig.headRestQ = tiaRig.head.quaternion.clone();
      const invP = new THREE.Quaternion();
      if (tiaRig.head.parent) tiaRig.head.parent.getWorldQuaternion(invP).invert();
      tiaRig.headAxes = {
        right: new THREE.Vector3(1, 0, 0).applyQuaternion(invP).normalize(),
        up:    new THREE.Vector3(0, 1, 0).applyQuaternion(invP).normalize(),
        fwd:   new THREE.Vector3(0, 0, 1).applyQuaternion(invP).normalize()
      };
      tiaRig.head.getWorldPosition(tiaRig.headWorldPos);
    }
    if (tiaRig.head && tiaRig.ponyRoot) {
      tiaRig.ponyRelMat = new THREE.Matrix4().multiplyMatrices(tiaRig.head.matrixWorld.clone().invert(), tiaRig.ponyRoot.matrixWorld);
    }
    bones.forEach(b => {
      const low = (b.name || '').toLowerCase();
      if (/(spline|pony|bang|strand)/.test(low) && !/(ctrl|wgt|ik|centerweight)/.test(low)) {
        const invP = new THREE.Quaternion(); if (b.parent) b.parent.getWorldQuaternion(invP).invert();
        tiaRig.ponyChain.push({
          bone: b, restQ: b.quaternion.clone(),
          right: new THREE.Vector3(1, 0, 0).applyQuaternion(invP).normalize(),
          fwd:   new THREE.Vector3(0, 0, 1).applyQuaternion(invP).normalize()
        });
      }
      if (/(thumb|index|middle|ring|pinky)/.test(low) && !/(base|ctrl|wgt|ik|ref)/.test(low)) {
        const invP = new THREE.Quaternion(); if (b.parent) b.parent.getWorldQuaternion(invP).invert();
        const isL = /(\.l$|_l$|left)/.test(low);
        tiaRig.fingerChains.push({
          bone: b, restQ: b.quaternion.clone(),
          curlAxis: new THREE.Vector3(isL ? 1 : -1, 0, 0).applyQuaternion(invP).normalize(),
          seg: low.includes('3') ? 3 : (low.includes('2') ? 2 : 1),
          isThumb: low.includes('thumb')
        });
      }
    });
  }

  function loadGlbBuffer(buf, label = 'Tia_Nicha_CasualSit_BlackHair_20MB.glb') {
    if (disposed) return;
    onModelStatus({ state: 'parsing', progress: 98, message: 'กำลังจัดท่านั่งคุณฌิชาและปรับแสงผิว...' });
    loader.parse(buf, '', (gltf) => {
      if (disposed) return;
      try {
        disposeModel();
        const root = gltf.scene;
        const seenMats = new Map();
        root.traverse(obj => {
          if (!obj.isMesh) return;
          const low = (obj.name || '').toLowerCase();
          if (low.includes('bootheel') || low.includes('eye-ref') || low.includes('eyeref') || low.includes('weap_') || low.includes('panty_cover')) {
            obj.visible = false;
          }
          obj.castShadow = true; obj.receiveShadow = true; obj.frustumCulled = false;
          if (obj.morphTargetDictionary && obj.morphTargetInfluences) morphMeshes.push(obj);
          const orig = Array.isArray(obj.material) ? obj.material : [obj.material];
          const next = orig.map(m => {
            if (!m) return m;
            if (seenMats.has(m)) return seenMats.get(m);
            const role = classifyRole(m.name, obj.name);
            const phys = upgradeMaterial(m, role);
            if (role === 'cornea') corneaMats.push(phys);
            seenMats.set(m, phys);
            return phys;
          });
          obj.material = Array.isArray(obj.material) ? next : next[0];
        });

        scene.add(root);
        activeRoot = root;

        if (gltf.animations?.length) {
          activeMixer = new THREE.AnimationMixer(root);
          const sitClip = gltf.animations.find(a => a.name.toLowerCase().includes('sit')) || gltf.animations[0];
          activeClip = activeMixer.clipAction(sitClip);
          activeClip.reset().play();
          activeMixer.update(0.02);
        }

        const skBox = computeSkinnedWorldBounds(root);
        const ctr = new THREE.Vector3(); skBox.getCenter(ctr);
        root.position.set(-ctr.x, -skBox.min.y, -ctr.z);
        root.updateMatrixWorld(true);

        autoFitChairToNicha(root);
        discoverNativeRig(root);
        setCameraPreset(state.camPreset, true);
        onModelStatus({ state: 'ready', progress: 100, message: `พร้อมสนทนากับคุณฌิชา (${label})` });
      } catch (err) {
        onModelStatus({ state: 'error', progress: 0, message: `ไม่สามารถแสดงโมเดล 3 มิติได้: ${err?.message || err}` });
      }
    }, (err) => {
      onModelStatus({ state: 'error', progress: 0, message: `อ่านไฟล์ .GLB ไม่สำเร็จ: ${err?.message || err}` });
    });
  }

  // Automatic Repository GLB Fetcher (Zero manual upload required on GitHub!)
  async function autoFetchHostedModel(customUrls) {
    const urls = Array.isArray(customUrls) && customUrls.length ? customUrls : DEFAULT_GLB_CANDIDATES;
    onModelStatus({ state: 'loading', progress: 5, message: 'กำลังโหลดโมเดล 3 มิติคุณฌิชาอัตโนมัติ...' });

    for (let uIdx = 0; uIdx < urls.length; uIdx++) {
      if (disposed) return;
      const url = urls[uIdx];
      try {
        const res = await fetch(url, { cache: 'force-cache' });
        if (!res.ok) continue;
        const ct = String(res.headers.get('content-type') || '').toLowerCase();
        if (ct.includes('text/html')) continue;

        const total = parseInt(res.headers.get('content-length') || '0', 10) || 20 * 1024 * 1024;
        let buffer = null;

        if (res.body && typeof res.body.getReader === 'function') {
          const reader = res.body.getReader();
          const chunks = [];
          let received = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (disposed) { try { reader.cancel(); } catch (_) {} return; }
            chunks.push(value);
            received += value.byteLength;
            const pct = Math.min(95, Math.max(8, Math.round((received / total) * 95)));
            onModelStatus({ state: 'loading', progress: pct, message: `กำลังโหลดคุณฌิชา 3 มิติ... ${pct}%` });
          }
          const merged = new Uint8Array(received);
          let off = 0;
          for (const c of chunks) { merged.set(c, off); off += c.byteLength; }
          buffer = merged.buffer;
        } else {
          buffer = await res.arrayBuffer();
        }

        // Verify valid binary GLB magic header ('glTF' = 0x46546C67)
        if (buffer && buffer.byteLength > 20 && new DataView(buffer).getUint32(0, true) === 0x46546C67) {
          loadGlbBuffer(buffer, url.split('/').pop());
          return;
        }
      } catch (_) {}
    }

    if (!disposed) {
      onModelStatus({
        state: 'not_found',
        progress: 0,
        message: 'ไม่พบไฟล์ Tia_Nicha_CasualSit_BlackHair_20MB.glb ในโฟลเดอร์เว็บ (ฉาก 3 มิติและเสียงสนทนายังใช้งานได้ปกติ)'
      });
    }
  }

  // ==========================================================================
  // CAMERA PRESETS (FRAMING NICHA ON THE LEFT, ROOM & TREE INSPECTOR)
  // ==========================================================================
  const state = {
    emotion: initOpts.initialEmotion || 'SHOCK',
    camPreset: initOpts.initialCam || 'sit',
    eyeContact: true,
    speaking: false,
    timeline: [],
    playStartMs: 0,
    totalDurMs: 0,
    audioAnalyser: null,
    audioTimeData: null,
    fxPulse: 0,
    fxColor: new THREE.Color(0x99f6e4)
  };

  const sim = {
    weights: {},
    blink: 0, nextBlinkTs: 2.2, doubleBlink: false,
    saccadeX: 0, saccadeY: 0, nextSaccadeTs: 1.8,
    lookPropTarget: null, lookPropEndTs: 0,
    headPitch: 0, headYaw: 0, headRoll: 0,
    prevYaw: 0, prevPitch: 0,
    hairVelX: 0, hairVelZ: 0,
    fingerCur: 0
  };

  let camAnim = null;
  function setCameraPreset(preset, instant = false) {
    state.camPreset = preset;
    const headY = tiaRig.headWorldPos.y || 1.16;
    const w = Math.max(1, container.clientWidth || window.innerWidth);
    const h = Math.max(1, container.clientHeight || window.innerHeight);
    const isPortrait = h > w;
    const shiftX = isPortrait ? 0.14 : 0.34;

    let goalPos, goalTgt;
    if (preset === 'face') {
      goalTgt = new THREE.Vector3(shiftX * 0.45, headY + 0.02, 0.05);
      goalPos = new THREE.Vector3(shiftX * 0.45 + 0.06, headY + 0.04, 0.72);
    } else if (preset === 'tree') {
      goalTgt = new THREE.Vector3(treeWorldPos.x + 0.14, 1.06, treeWorldPos.z);
      goalPos = new THREE.Vector3(treeWorldPos.x + 1.05, 1.24, treeWorldPos.z + (isPortrait ? 1.55 : 1.18));
    } else if (preset === 'room') {
      goalTgt = new THREE.Vector3(shiftX * 0.6, 0.94, -0.15);
      goalPos = new THREE.Vector3(shiftX * 0.6 + 0.95, 1.34, 2.58);
    } else {
      goalTgt = new THREE.Vector3(shiftX, headY - 0.24, 0.08);
      goalPos = new THREE.Vector3(shiftX + 0.16, headY - 0.06, isPortrait ? 1.88 : 1.58);
    }

    if (instant) {
      camera.position.copy(goalPos);
      controls.target.copy(goalTgt);
      controls.update();
      camAnim = null;
    } else {
      camAnim = { goalPos, goalTgt };
    }
  }
  controls.addEventListener('start', () => { camAnim = null; });
  setCameraPreset(state.camPreset, true);

  function setQuality(level) {
    const isUltra = level !== 'high';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isUltra ? (isMobileGpu ? 1.75 : 2.0) : 1.15));
    if (bloomPass) bloomPass.enabled = isUltra;
    if (cinemaPass) cinemaPass.uniforms.uSharpness.value = isUltra ? 0.10 : 0.0;
    onResize();
  }

  function onResize() {
    if (disposed) return;
    const w = Math.max(1, container.clientWidth || window.innerWidth);
    const h = Math.max(1, container.clientHeight || window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (useComposer && composer) {
      composer.setSize(w, h);
      if (bloomPass) bloomPass.resolution.set(w, h);
      if (cinemaPass) cinemaPass.uniforms.uResolution.value.set(w, h);
    }
  }
  window.addEventListener('resize', onResize);

  // ==========================================================================
  // ANIMATION LOOP (TIA NATIVE FACE/BODY/LIP-SYNC + REAL TREE + BANGKOK)
  // ==========================================================================
  const clock = new THREE.Clock();
  const tmpSunDir = new THREE.Vector3();
  const tmpQ = new THREE.Quaternion();
  const tmpMat = new THREE.Matrix4();
  const tmpInvP = new THREE.Matrix4();
  const tmpPos = new THREE.Vector3();
  const tmpScale = new THREE.Vector3();
  const tmpToCam = new THREE.Vector3();
  const carDummy = new THREE.Object3D();
  const lampTargetCol = new THREE.Color(0xffc985);

  function getLiveAudioRms() {
    if (!state.audioAnalyser || !state.audioTimeData) return -1;
    state.audioAnalyser.getByteTimeDomainData(state.audioTimeData);
    let sumSq = 0;
    const d = state.audioTimeData;
    for (let i = 0; i < d.length; i++) {
      const n = (d[i] - 128) / 128;
      sumSq += n * n;
    }
    return Math.min(1.0, Math.sqrt(sumSq / d.length) * 4.2);
  }

  function updateTia(dt, t) {
    if (!activeRoot) return;
    if (activeMixer && activeClip) activeMixer.update(dt);

    const em = EMOTION_PROFILES[state.emotion] || EMOTION_PROFILES.CALM;
    const target = Object.assign({ 'Pupil.close': em.pupilClose ?? 0.2 }, em.morphs);

    // Cornea tear-glisten opacity
    if (corneaMats.length) {
      const targetOp = 0.032 + (em.tearWet ?? 0.2) * 0.055;
      corneaMats.forEach(m => { m.opacity += (targetOp - m.opacity) * Math.min(1, dt * 4); });
    }

    // Natural double-blink
    if (t >= sim.nextBlinkTs) {
      const db = t - sim.nextBlinkTs;
      if (db < 0.065) sim.blink = db / 0.065;
      else if (db < 0.175) sim.blink = 1.0 - (db - 0.065) / 0.11;
      else {
        sim.blink = 0;
        if (!sim.doubleBlink && Math.random() < 0.22) {
          sim.doubleBlink = true; sim.nextBlinkTs = t + 0.16;
        } else {
          sim.doubleBlink = false; sim.nextBlinkTs = t + 2.4 + Math.random() * 2.8;
        }
      }
    }
    if (sim.blink > 0.001) {
      target.eyeBlinkLeft = Math.max(target.eyeBlinkLeft || 0, sim.blink);
      target.eyeBlinkRight = Math.max(target.eyeBlinkRight || 0, sim.blink);
    }

    // Eye Saccades + Camera Gaze or Table Prop Glance
    if (t >= sim.nextSaccadeTs) {
      sim.saccadeX = (Math.random() - 0.5) * 0.14;
      sim.saccadeY = (Math.random() - 0.5) * 0.09;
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

    // Bilingual 15-Viseme Lip-Sync modulated by Real WebAudio RMS when available!
    let speakEnergy = 0;
    if (state.speaking && state.timeline.length > 0) {
      const el = performance.now() - state.playStartMs;
      const rms = getLiveAudioRms();
      if (el >= state.totalDurMs && rms <= 0.03) {
        state.speaking = false;
      } else {
        const clampedEl = Math.min(el, Math.max(1, state.totalDurMs - 1));
        const cur = state.timeline.find(tk => clampedEl >= tk.start && clampedEl < tk.end);
        const rmsMod = rms >= 0 ? (rms < 0.035 ? 0.06 : Math.min(1.15, 0.35 + rms * 0.95)) : 1.0;
        if (cur && cur.viseme !== 'vrc.v_sil') {
          const p = (clampedEl - cur.start) / Math.max(1, cur.dur);
          const env = Math.sin(Math.min(1, p) * Math.PI * 0.85 + 0.15);
          const w = Math.min(1.0, cur.weight * (0.45 + 0.55 * env) * rmsMod);
          target[cur.viseme] = Math.max(target[cur.viseme] || 0, w);
          const meta = VISEME_MAP[cur.viseme];
          if (meta?.arkit) {
            Object.entries(meta.arkit).forEach(([ak, av]) => {
              target[ak] = Math.max(target[ak] || 0, av * w);
            });
          }
          speakEnergy = w;
        }
      }
    }

    const mlr = 1 - Math.exp(-dt * 18.0);
    const keys = new Set([...Object.keys(sim.weights), ...Object.keys(target)]);
    keys.forEach(k => {
      const cur = sim.weights[k] || 0, g = target[k] || 0;
      const n = cur + (g - cur) * mlr;
      if (Math.abs(n) < 1e-4 && g === 0) delete sim.weights[k];
      else sim.weights[k] = n;
    });
    for (let i = 0; i < morphMeshes.length; i++) {
      const mesh = morphMeshes[i], dict = mesh.morphTargetDictionary, inf = mesh.morphTargetInfluences;
      for (const [name, idx] of Object.entries(dict)) inf[idx] = sim.weights[name] || 0;
    }

    // Head Nod + Ponytail World-Space Glue + Hair Secondary Physics
    if (tiaRig.head && tiaRig.headRestQ && tiaRig.headAxes) {
      const nodP = speakEnergy > 0.05 ? Math.sin(t * 4.4) * 0.032 * speakEnergy : Math.sin(t * 1.15) * 0.012;
      const nodY = speakEnergy > 0.05 ? Math.cos(t * 2.4) * 0.028 * speakEnergy : Math.sin(t * 0.52) * 0.016;
      const hlr = 1 - Math.exp(-dt * 5.2);
      sim.headPitch += (((em.headPitch || 0) + aimPitch * 0.34 + nodP) - sim.headPitch) * hlr;
      sim.headYaw   += (((em.headYaw || 0) + aimYaw * 0.38 + nodY) - sim.headYaw) * hlr;
      sim.headRoll  += ((Math.sin(t * 0.44) * 0.018) - sim.headRoll) * hlr;

      tiaRig.head.quaternion.copy(tiaRig.headRestQ);
      tmpQ.setFromAxisAngle(tiaRig.headAxes.right, sim.headPitch); tiaRig.head.quaternion.premultiply(tmpQ);
      tmpQ.setFromAxisAngle(tiaRig.headAxes.up,    sim.headYaw);   tiaRig.head.quaternion.premultiply(tmpQ);
      tmpQ.setFromAxisAngle(tiaRig.headAxes.fwd,   sim.headRoll);  tiaRig.head.quaternion.premultiply(tmpQ);
      tiaRig.head.updateMatrixWorld(true);

      if (tiaRig.ponyRoot && tiaRig.ponyRelMat && tiaRig.ponyRoot.parent) {
        tiaRig.ponyRoot.parent.updateMatrixWorld(true);
        tmpMat.multiplyMatrices(tiaRig.head.matrixWorld, tiaRig.ponyRelMat);
        tmpInvP.copy(tiaRig.ponyRoot.parent.matrixWorld).invert();
        tmpMat.premultiply(tmpInvP).decompose(tmpPos, tmpQ, tmpScale);
        tiaRig.ponyRoot.position.copy(tmpPos);
        tiaRig.ponyRoot.quaternion.copy(tmpQ);
      }

      const yawVel = (sim.headYaw - sim.prevYaw) / Math.max(0.005, dt);
      const pitchVel = (sim.headPitch - sim.prevPitch) / Math.max(0.005, dt);
      sim.prevYaw = sim.headYaw; sim.prevPitch = sim.headPitch;

      if (tiaRig.ponyChain.length) {
        const pl = 1 - Math.exp(-dt * 4.5);
        sim.hairVelZ += (THREE.MathUtils.clamp(-yawVel * 0.055 + Math.sin(t * 1.1) * 0.020, -0.22, 0.22) - sim.hairVelZ) * pl;
        sim.hairVelX += (THREE.MathUtils.clamp(-pitchVel * 0.045 + Math.cos(t * 0.9) * 0.016, -0.18, 0.18) - sim.hairVelX) * pl;
        for (let i = 0; i < tiaRig.ponyChain.length; i++) {
          const p = tiaRig.ponyChain[i], w = 0.55 + (i % 6) * 0.14;
          p.bone.quaternion.copy(p.restQ);
          tmpQ.setFromAxisAngle(p.fwd, sim.hairVelZ * w); p.bone.quaternion.premultiply(tmpQ);
          tmpQ.setFromAxisAngle(p.right, sim.hairVelX * w); p.bone.quaternion.premultiply(tmpQ);
        }
      }
    }

    // Subtle 10-Finger Emotional Tension
    if (tiaRig.fingerChains.length) {
      sim.fingerCur += ((em.fingerTension || 0) - sim.fingerCur) * (1 - Math.exp(-dt * 4.0));
      for (let i = 0; i < tiaRig.fingerChains.length; i++) {
        const f = tiaRig.fingerChains[i];
        const ang = (sim.fingerCur + Math.sin(t * 1.4 + i * 0.45) * 0.015) * (f.isThumb ? 0.4 : (f.seg === 2 ? 1.1 : 0.8));
        f.bone.quaternion.copy(f.restQ);
        if (Math.abs(ang) > 1e-4) {
          tmpQ.setFromAxisAngle(f.curlAxis, ang); f.bone.quaternion.premultiply(tmpQ);
        }
      }
    }
  }

  function updateEnvironment(dt, t) {
    // 1. Botanical Fiddle-Leaf Tree AC breeze sway
    for (let i = 0; i < envAnim.leafPivots.length; i++) {
      const pv = envAnim.leafPivots[i], ph = pv.userData.phase;
      pv.rotation.x = pv.userData.baseRotX + Math.sin(t * 1.12 + ph) * 0.017;
      pv.rotation.z = pv.userData.baseRotZ + Math.cos(t * 0.90 + ph * 1.3) * 0.014;
    }
    // 2. Dual BTS Trains
    if (envAnim.trainA) { envAnim.trainA.position.z -= dt * 5.6; if (envAnim.trainA.position.z < -56) envAnim.trainA.position.z = 56; }
    if (envAnim.trainB) { envAnim.trainB.position.z += dt * 4.8; if (envAnim.trainB.position.z > 56) envAnim.trainB.position.z = -56; }
    // 3. Aviation beacons, clouds, river ripples, tower crane
    for (let i = 0; i < envAnim.beaconMats.length; i++) {
      const pulse = Math.sin(t * 2.8 + i) > 0.1 ? 2.4 : 0.25;
      envAnim.beaconMats[i].color.setRGB(pulse, 0.18 * (pulse / 2.4), 0.14 * (pulse / 2.4));
    }
    for (let i = 0; i < envAnim.clouds.length; i++) {
      const cl = envAnim.clouds[i]; cl.position.z += dt * (cl.userData.speed || 0.22);
      if (cl.position.z > 52) cl.position.z = -52;
    }
    if (envAnim.riverBump) envAnim.riverBump.offset.y = (t * 0.025) % 1.0;
    if (envAnim.craneArm) envAnim.craneArm.rotation.y = Math.sin(t * 0.08) * 0.65;
    // 4. Expressway Traffic
    if (envAnim.carsFwd && envAnim.carsBwd) {
      const roadY = -12.0;
      for (let i = 0; i < envAnim.carsFwdData.length; i++) {
        const cf = envAnim.carsFwdData[i]; cf.z -= dt * cf.sp; if (cf.z < -62) cf.z = 62;
        carDummy.position.set(cf.x, roadY, cf.z); carDummy.updateMatrix(); envAnim.carsFwd.setMatrixAt(i, carDummy.matrix);
        const cb = envAnim.carsBwdData[i]; cb.z += dt * cb.sp; if (cb.z > 62) cb.z = -62;
        carDummy.position.set(cb.x, roadY, cb.z); carDummy.updateMatrix(); envAnim.carsBwd.setMatrixAt(i, carDummy.matrix);
      }
      envAnim.carsFwd.instanceMatrix.needsUpdate = true;
      envAnim.carsBwd.instanceMatrix.needsUpdate = true;
    }
    // 5. Live Bangkok Digital Clock
    if (envAnim.clockCtx && envAnim.clockTex) {
      const mNow = new Date().getMinutes();
      if (mNow !== envAnim.lastClockMin) { envAnim.lastClockMin = mNow; drawLiveClock(envAnim.clockCtx, envAnim.clockTex); }
    }
    // 6. Warm water steam wisps
    for (let i = 0; i < envAnim.steam.length; i++) {
      const w = envAnim.steam[i], ph = (t * 0.55 + w.userData.phase) % 1.0;
      w.position.y = 0.64 + ph * 0.14;
      w.position.x = -0.10 + Math.sin(t * 2.0 + w.userData.phase) * 0.012;
      w.scale.setScalar(0.75 + ph * 0.9);
      w.material.opacity = Math.sin(ph * Math.PI) * 0.16;
    }
    // 7. Subtle Emotional Lamp Tint & Therapeutic FX Light Pulse
    const em = EMOTION_PROFILES[state.emotion] || EMOTION_PROFILES.CALM;
    lampTargetCol.setHex(em.lampTint || 0xffc985);
    lampPoolLight.color.lerp(lampTargetCol, Math.min(1, dt * 1.8));
    if (state.fxPulse > 0.001) {
      state.fxPulse = Math.max(0, state.fxPulse - dt * 0.55);
      fxAccentLight.color.copy(state.fxColor);
      fxAccentLight.intensity = state.fxPulse * 0.85;
    } else {
      fxAccentLight.intensity = 0;
    }
  }

  function animate() {
    if (disposed) return;
    rafId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;

    updateTia(dt, t);
    updateEnvironment(dt, t);

    if (camAnim) {
      const lr = 1 - Math.exp(-dt * 8.0);
      camera.position.lerp(camAnim.goalPos, lr);
      controls.target.lerp(camAnim.goalTgt, lr);
      if (camera.position.distanceTo(camAnim.goalPos) < 0.004) camAnim = null;
    }
    controls.update();

    tmpSunDir.copy(sunLight.position).normalize().transformDirection(camera.matrixWorldInverse);
    sssUniforms.uSssLightDir.value.copy(tmpSunDir);

    if (useComposer && composer) {
      try { composer.render(); }
      catch (_) { useComposer = false; renderer.render(scene, camera); }
    } else {
      renderer.render(scene, camera);
    }
  }

  animate();
  if (initOpts.autoLoadModel !== false) {
    autoFetchHostedModel(initOpts.glbUrls);
  }

  // ==========================================================================
  // PUBLIC CONTROLLER API FOR aiskilllab.html
  // ==========================================================================
  return {
    setEmotion(emoKey) {
      if (EMOTION_PROFILES[emoKey]) state.emotion = emoKey;
    },
    setCameraPreset(preset, instant = false) {
      setCameraPreset(preset, instant);
    },
    setEyeContact(enabled) {
      state.eyeContact = Boolean(enabled);
    },
    setQuality(level) {
      setQuality(level);
    },
    triggerProp(propName) {
      if (propName === 'tissue') {
        sim.lookPropTarget = propTargets.tissuePos;
        sim.lookPropEndTs = clock.elapsedTime + 2.6;
      } else if (propName === 'water') {
        sim.lookPropTarget = propTargets.waterPos;
        sim.lookPropEndTs = clock.elapsedTime + 2.6;
      }
    },
    triggerSilenceRipple() {
      state.fxColor.setHex(0xa5b4fc);
      state.fxPulse = 1.0;
    },
    triggerQiSurge() {
      state.fxColor.setHex(0x99f6e4);
      state.fxPulse = 0.85;
    },
    triggerTensionPulse() {
      state.fxColor.setHex(0xfb7185);
      state.fxPulse = 0.90;
    },
    setAudioAnalyser(analyser) {
      state.audioAnalyser = analyser || null;
      state.audioTimeData = analyser ? new Uint8Array(analyser.fftSize) : null;
    },
    startSpeechLipSync(text, durationMs = 0) {
      const tokens = parseBilingualToVisemes(text);
      let rawTotal = 0;
      for (const tk of tokens) rawTotal += tk.dur;
      const scale = durationMs > 300 && rawTotal > 0 ? (durationMs / rawTotal) : 1.0;
      let cursor = 0;
      state.timeline = tokens.map(tk => {
        const d = Math.max(35, tk.dur * scale);
        const s = cursor; cursor += d;
        return { ...tk, dur: d, start: s, end: cursor };
      });
      state.totalDurMs = cursor;
      state.playStartMs = performance.now();
      state.speaking = true;
    },
    stopSpeechLipSync() {
      state.speaking = false;
      state.timeline = [];
    },
    loadGlbBuffer(buf, name) {
      loadGlbBuffer(buf, name);
    },
    destroy() {
      disposed = true;
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
      disposeModel();
      controls.dispose();
      if (envTex && envTex.dispose) envTex.dispose();
      if (composer && composer.dispose) composer.dispose();
      renderer.dispose();
      container.innerHTML = '';
    }
  };
}

// Register global namespace & notify aiskilllab.html immediately
window.RJCLOUD_SKILLLAB_FX = {
  version: '2027.60',
  mount
};
window.dispatchEvent(new CustomEvent('rj-skilllab-fx-ready'));
