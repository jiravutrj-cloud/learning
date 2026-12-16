/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-cosmos-audio.js (Modular Set A — File 2/5 • v2027.240)
 * Export : window.RJCLOUD_LEARN_COSMOS_AUDIO
 * Role   : Faithfully extracted from index.html (v2027.219):
 *          1) WebGPU Ultra 32,768 -> WebGL2 4K -> 2D Eco Cosmos Backdrop Engine
 *          2) 24kHz Voice Engine (Keynote Welcome + Full Detailed Multi-Chunk Lesson Audio)
 *          3) Ultra-Smooth 2-Layer GPU-Composited Ocean-Blue Ambient Tap Ripple
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.240-cosmos-audio';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var SILENT_UNLOCK_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  var FALLBACK_KEYNOTE_SCRIPTS = {
    th: [
      {
        file: 'keynote-1.wav',
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน สู่สถาบันเรียนรู้ออนไลน์ ออร์แกน คลาวด์ สองจุดศูนย์ โดยศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ค่ะ... พื้นที่เรียนรู้มาตรฐานปี 2027 ครบห้าขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน ยี่สิบบทเรียนคลินิกพร้อมวิดีโอและบทสรุปอย่างละเอียดสองภาษา ระบบเทียบโอนชั่วโมงอบรมออนไซต์ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสองภาษา โดยพยาบาลวิชาชีพจะได้รับหน่วยคะแนนซีเอ็นอียูค่ะ'
      },
      {
        file: 'keynote-2.wav',
        text: 'ในรุ่นอัปเดตล่าสุด ท่านจะได้พบกับสองนวัตกรรมปัญญาประดิษฐ์ที่เชื่อมโยงกันอย่างสมบูรณ์ค่ะ... หนึ่งคือ พี่เลี้ยง เอไอ มาสเตอร์ อัลตรา เจ็ดจุดศูนย์ ที่มุมล่างซ้าย พร้อมคู่มือหน้างานอีอาร์และไอซียู นาฬิกานับถอยหลังซีไอที เครื่องคิดเลขสัญญาณชีพ และโหมดซ้อมโทรส่งเวรเอสบาร์สามเทิร์นค่ะ... และสองคือ ห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชาสิบสเต็ป พร้อมสายโทรเข้าเปิดลำโพงจากคุณแม่พี่ภัทร เพื่อฝึกทักษะสไปค์และดีคัปปลิ้งเสมือนจริงที่สุดค่ะ'
      },
      {
        file: 'keynote-3.wav',
        text: 'ทั้งนี้ หลักสูตรออนไลน์ ห้องฝึกสามมิติ เอไอ สกิล แล็บ ตัวละครคุณฌิชา ระบบเอไอ มาสเตอร์ อัลตรา และสื่อการสอนทั้งหมด เป็นลิขสิทธิ์ของศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์ เพื่อการศึกษา พัฒนาสมรรถนะบุคลากร และงานวิจัยอาร์ทูอาร์เท่านั้น ขอสงวนสิทธิ์ห้ามคัดลอก ดัดแปลง หรือนำไปใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต... เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญแตะปุ่มเข้าสู่ระบบเพื่อเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        file: 'keynote-4-en.wav',
        text: 'Welcome, healthcare professionals, to the Organ Cloud 2.0 e-Learning Academy by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, Thailand. Our 2027 clinical pathway guides you through five seamless steps—from baseline Pre-test, twenty video modules with comprehensive bilingual clinical study guides, and Onsite credit transfer, to your Post-test and QR-verified digital certificate.'
      },
      {
        file: 'keynote-5-en.wav',
        text: 'This update unites two clinical AI breakthroughs. Tap AI Master Ultra 7.0 at the bottom left for your twenty-module clinical tutor, ER and ICU bedside calculators, CIT countdowns, and three-turn SBAR referral drills. Then step into the 3D AI Skill Lab—featuring the ten-step Khun Nicha SPIKES and Decoupling case along with a live speakerphone call from Pat’s mother for realistic family mediation.'
      },
      {
        file: 'keynote-6-en.wav',
        text: 'Please note that this e-Learning curriculum, the 3D AI Skill Lab, Khun Nicha character assets, and AI Master Ultra 7.0 are copyrighted intellectual property of the Center of Excellence in Organ Transplantation, Rajavithi Hospital, authorized strictly for medical education and research. Because one donor can save up to eight lives, please tap Sign In to begin. Thank you.'
      }
    ]
  };

  // ==========================================================================
  // 3. ULTRA-SMOOTH 2-LAYER OCEAN-BLUE AMBIENT TAP RIPPLE + TEXT POINTER GLOW
  // ==========================================================================
  var rippleInstalled = false;
  var textTrackerInstalled = false;

  function installOceanTextTracker() {
    if (textTrackerInstalled || typeof document === 'undefined') return;
    textTrackerInstalled = true;

    var TRACK_SEL = 'h1, h2, h3, p, li, .mod-list-btn > span:first-child, .exam-opt-btn > span:first-child';
    var activeEl = null;
    var clearTimer = null;
    var rafPending = false;
    var lastX = 0, lastY = 0, lastTarget = null;

    function clearLit() {
      if (activeEl) {
        activeEl.classList.remove('is-ocean-lit');
        activeEl = null;
      }
    }

    function applyLit() {
      rafPending = false;
      var node = lastTarget && lastTarget.closest ? lastTarget.closest(TRACK_SEL) : null;
      if (!node || node.classList.contains('serif-emerald-gold') || node.classList.contains('ai-intel-title')) {
        clearLit();
        return;
      }
      if (activeEl && activeEl !== node) {
        activeEl.classList.remove('is-ocean-lit');
      }
      activeEl = node;
      var rect = node.getBoundingClientRect();
      node.style.setProperty('--tx', (lastX - rect.left).toFixed(1) + 'px');
      node.style.setProperty('--ty', (lastY - rect.top).toFixed(1) + 'px');
      node.classList.add('is-ocean-lit');
    }

    function scheduleTrack(clientX, clientY, target, autoFadeMs) {
      lastX = clientX;
      lastY = clientY;
      lastTarget = target;
      clearTimeout(clearTimer);
      if (autoFadeMs > 0) {
        clearTimer = setTimeout(clearLit, autoFadeMs);
      }
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(applyLit);
      }
    }

    // Desktop Mouse & Pen tracking
    document.addEventListener('pointermove', function (ev) {
      if (ev.pointerType === 'touch') return;
      scheduleTrack(ev.clientX, ev.clientY, ev.target, 0);
    }, { passive: true });

    document.addEventListener('pointerdown', function (ev) {
      scheduleTrack(ev.clientX, ev.clientY, ev.target, ev.pointerType === 'touch' ? 900 : 0);
    }, { passive: true });

    // Mobile Finger Slide tracking
    document.addEventListener('touchmove', function (ev) {
      if (!ev.touches || !ev.touches[0]) return;
      var t = ev.touches[0];
      var hit = document.elementFromPoint(t.clientX, t.clientY);
      if (hit) scheduleTrack(t.clientX, t.clientY, hit, 750);
    }, { passive: true });

    document.addEventListener('pointerleave', clearLit, { passive: true });
    document.addEventListener('touchend', function () {
      clearTimeout(clearTimer);
      clearTimer = setTimeout(clearLit, 500);
    }, { passive: true });
  }

  function installOceanTapRipple() {
    installOceanTextTracker();
    if (rippleInstalled || typeof document === 'undefined') return;
    rippleInstalled = true;
    document.addEventListener('pointerdown', function (ev) {
      try {
        var target = ev.target && ev.target.closest
          ? ev.target.closest('.ivory-cta, .ai-prism-cta, .neu-pill, .voice-pill, .exam-opt-btn, .mod-list-btn, .mobile-dock-btn, .admin-footer-link')
          : null;
        if (!target || target.disabled) return;
        var rect = target.getBoundingClientRect();
        var relX = ev.clientX - rect.left;
        var relY = ev.clientY - rect.top;

        var wash = document.createElement('span');
        wash.className = 'ocean-ripple-wash';
        wash.style.setProperty('--rx', Math.round((relX / Math.max(1, rect.width)) * 100) + '%');
        wash.style.setProperty('--ry', Math.round((relY / Math.max(1, rect.height)) * 100) + '%');
        target.appendChild(wash);

        var core = document.createElement('span');
        core.className = 'ocean-ripple-core';
        var sz = Math.max(rect.width, rect.height) * 0.72;
        core.style.width = sz + 'px';
        core.style.height = sz + 'px';
        core.style.left = relX + 'px';
        core.style.top = relY + 'px';
        target.appendChild(core);

        setTimeout(function () {
          if (core.parentNode) core.parentNode.removeChild(core);
          if (wash.parentNode) wash.parentNode.removeChild(wash);
        }, 740);
      } catch (_) {}
    }, { passive: true });
  }

  global.RJCLOUD_LEARN_COSMOS_AUDIO = {
    version: VERSION,
    FALLBACK_KEYNOTE_SCRIPTS: FALLBACK_KEYNOTE_SCRIPTS,
    createCosmicEngine: createCosmicEngine,
    createAudioEngine: createAudioEngine,
    installOceanTapRipple: installOceanTapRipple,
    installOceanTextTracker: installOceanTextTracker
  };
})(typeof window !== 'undefined' ? window : globalThis);
