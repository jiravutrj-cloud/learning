```javascript
/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB SCENE ENGINE (v2027.53)
 * ฉากคุณฌิชา นั่งอยู่ในห้องให้คำปรึกษาญาติผู้ป่วย • นอกหน้าต่างเป็นวิวกรุงเทพมหานคร
 * ----------------------------------------------------------------------------
 * สร้างใหม่ทั้งหมดสำหรับ aiskilllab.html (ไม่มีต้นดอกท้อ ไม่มีกลีบดอกไม้)
 *
 * องค์ประกอบฉากและแอนิเมชันเรียลไทม์ (60fps Responsive ทั้งมือถือและ PC):
 *   1. นอกห้อง (Panoramic Bangkok Skyline View):
 *      - ท้องฟ้ากรุงเทพฯ 3 ช่วงเวลา (เช้ามืด / แสงทองยามเย็น / ฟ้าใสยามเช้า + ออโต้)
 *      - แลนด์มาร์กกรุงเทพฯ: อนุสาวรีย์ชัยสมรภูมิ, ตึกใบหยก 2, ตึกมหานคร, แนวตึกสูง,
 *        รางรถไฟฟ้า BTS พร้อมขบวนรถไฟฟ้าวิ่งผ่าน และแสงไฟเมืองระยิบระยับ
 *   2. ภายในห้องให้คำปรึกษา (Hospital Family Consultation Room):
 *      - หน้าต่างกระจกบานใหญ่พร้อมม่านโปร่งพริ้วไหวเบาๆ และแสงแดดส่องเข้ามาในห้อง
 *      - โต๊ะไม้ให้คำปรึกษาด้านหน้า พร้อมกล่องกระดาษทิชชู่และแก้วน้ำ
 *   3. คุณฌิชา (Nicha — Animated Character with 6 Live Emotional States):
 *      - เปลี่ยนสีหน้า คิ้ว ดวงตา หยดน้ำตา ท่าทางไหล่ การถือทิชชู่ และจังหวะหายใจ
 *        ตามอารมณ์ทั้ง 6 แบบ (SHOCK / CONFUSED / GRIEF / ANGRY / CALM / PEACEFUL)
 *      - กะพริบตาธรรมชาติ, ขยับปากพร้อมออร่าเสียงเบาๆ เมื่อเสียง AI 24kHz พูด
 *   4. Interactive Clinical FX:
 *      - Therapeutic Silence Ripple (วงคลื่นสงบเมื่อกดปุ่ม “เงียบ 2.5s”)
 *      - Warm Sunlight Empathy Surge (ลำแสงอบอุ่นส่องผ่านหน้าต่างเมื่อสื่อสารดี)
 *      - Subtle Tension Vignette (สัญญาณความตึงเครียดเมื่อพบคำต้องห้าม)
 * ============================================================================
 */
(function (global) {
  'use strict';

  const EMOTION_AURA = {
    SHOCK:    { r: 251, g: 191, b: 36,  alpha: 0.14, breathRate: 2.15, browTilt:  0.45, eyeOpen: 1.15, mouthCurve: -0.35, headDrop: 0.05, tears: 0.25, tissueUp: 0.55 },
    CONFUSED: { r: 129, g: 140, b: 248, alpha: 0.14, breathRate: 1.55, browTilt:  0.22, eyeOpen: 1.02, mouthCurve: -0.20, headDrop: 0.02, tears: 0.15, tissueUp: 0.18 },
    GRIEF:    { r: 56,  g: 189, b: 248, alpha: 0.18, breathRate: 1.30, browTilt:  0.80, eyeOpen: 0.62, mouthCurve: -0.68, headDrop: 0.38, tears: 1.00, tissueUp: 0.92 },
    ANGRY:    { r: 244, g: 63,  b: 94,  alpha: 0.18, breathRate: 2.25, browTilt: -0.68, eyeOpen: 0.92, mouthCurve: -0.45, headDrop: -0.05, tears: 0.10, tissueUp: 0.08 },
    CALM:     { r: 45,  g: 212, b: 191, alpha: 0.14, breathRate: 1.10, browTilt:  0.04, eyeOpen: 0.96, mouthCurve:  0.12, headDrop: 0.00, tears: 0.05, tissueUp: 0.05 },
    PEACEFUL: { r: 110, g: 231, b: 183, alpha: 0.18, breathRate: 0.95, browTilt: -0.04, eyeOpen: 0.92, mouthCurve:  0.55, headDrop: -0.02, tears: 0.00, tissueUp: 0.00 }
  };

  // Bangkok Sky Palettes (3 Authentic Bangkok Atmosphere Moods)
  const BANGKOK_MOODS = [
    {
      key: 'first_light',
      skyTop: [18, 30, 62],
      skyMid: [66, 62, 108],
      skyHor: [228, 152, 146],
      cityFar: [38, 44, 74],
      cityMid: [25, 32, 56],
      cityNear: [18, 24, 42],
      lightsAlpha: 0.88,
      sunCol: [255, 226, 186],
      sunY: 0.44,
      roomWall: [34, 40, 56],
      roomWarmth: 0.28
    },
    {
      key: 'golden_sunrise',
      skyTop: [34, 52, 92],
      skyMid: [148, 96, 98],
      skyHor: [252, 192, 126],
      cityFar: [64, 58, 86],
      cityMid: [42, 42, 66],
      cityNear: [28, 30, 48],
      lightsAlpha: 0.56,
      sunCol: [255, 232, 170],
      sunY: 0.36,
      roomWall: [46, 44, 56],
      roomWarmth: 0.52
    },
    {
      key: 'spring_morning',
      skyTop: [54, 118, 188],
      skyMid: [130, 184, 228],
      skyHor: [236, 238, 242],
      cityFar: [110, 134, 162],
      cityMid: [76, 98, 126],
      cityNear: [52, 70, 96],
      lightsAlpha: 0.14,
      sunCol: [255, 250, 232],
      sunY: 0.25,
      roomWall: [54, 62, 76],
      roomWarmth: 0.64
    }
  ];

  function quintic(x) {
    const c = Math.max(0, Math.min(1, x));
    return c * c * c * (c * (c * 6 - 15) + 10);
  }

  function lerp(a, b, s) {
    return a + (b - a) * s;
  }

  function lerpColor(a, b, s) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * s),
      Math.round(a[1] + (b[1] - a[1]) * s),
      Math.round(a[2] + (b[2] - a[2]) * s)
    ];
  }

  function rgb(c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a === undefined ? 1 : a) + ')';
  }

  // Deterministic pseudo-random generator so skyline & building windows never jitter
  function createSeededRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  // Pre-generate Bangkok Cityscape Architectural Data (Normalized 0..1)
  function buildBangkokSkylineData() {
    const rng = createSeededRng(20270808);
    const farTowers = [];
    for (let i = 0; i < 26; i++) {
      const x = -0.06 + (i / 25) * 1.12 + (rng() - 0.5) * 0.025;
      const w = 0.028 + rng() * 0.042;
      const h = 0.10 + rng() * 0.22;
      farTowers.push({ x: x, w: w, h: h, hasSpire: rng() > 0.72, slant: rng() > 0.8 ? (rng() - 0.5) * 0.02 : 0 });
    }

    const nearBuildings = [];
    for (let i = 0; i < 18; i++) {
      const x = -0.04 + (i / 17) * 1.08 + (rng() - 0.5) * 0.02;
      const w = 0.042 + rng() * 0.058;
      const h = 0.08 + rng() * 0.18;
      const cols = Math.max(2, Math.floor(w * 90));
      const rows = Math.max(3, Math.floor(h * 55));
      const winMask = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          winMask.push({
            lit: rng() > 0.42,
            warm: rng() > 0.28,
            ph: rng() * Math.PI * 2
          });
        }
      }
      nearBuildings.push({ x: x, w: w, h: h, cols: cols, rows: rows, winMask: winMask });
    }

    const clouds = Array.from({ length: 7 }, function (_, idx) {
      return {
        x: idx / 6.5,
        y: 0.14 + rng() * 0.26,
        w: 0.16 + rng() * 0.18,
        h: 0.03 + rng() * 0.035,
        spd: 0.0035 + rng() * 0.0045
      };
    });

    const trafficBokeh = Array.from({ length: 28 }, function () {
      return {
        x: rng(),
        yOff: rng() * 0.028,
        spd: (rng() > 0.5 ? 1 : -1) * (0.018 + rng() * 0.032),
        isRed: rng() > 0.5,
        r: 1.4 + rng() * 2.1
      };
    });

    return { farTowers: farTowers, nearBuildings: nearBuildings, clouds: clouds, trafficBokeh: trafficBokeh };
  }

  /**
   * ติดตั้งฉากคุณฌิชาในห้องให้คำปรึกษาพร้อมวิวกรุงเทพมหานครลงในคอนเทนเนอร์
   * @param {HTMLElement} container
   * @param {Object} initOpts
   */
  function mount(container, initOpts) {
    const noopCtrl = {
      setBloomProgress: function () {},
      triggerQiSurge: function () {},
      triggerSilenceRipple: function () {},
      triggerEmpathyBurst: function () {},
      triggerTensionPulse: function () {},
      setSpeaking: function () {},
      setEmotion: function () {},
      setMood: function () {},
      setAutoCycle: function () {},
      destroy: function () {}
    };
    if (!container) return noopCtrl;

    const opts = initOpts || {};
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:2;';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return noopCtrl;

    const reducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    const skyline = buildBangkokSkylineData();

    let disposed = false;
    let rafId = null;

    let desiredProgress = typeof opts.initialBloom === 'number' ? opts.initialBloom : 0.10;
    let curProgress = desiredProgress;
    let desiredAutoCycle = opts.autoCycle !== false;
    let desiredMood = opts.initialMood || 'first_light';
    let currentEmotion = opts.initialEmotion || 'SHOCK';

    let ptrTargetX = 0, ptrTargetY = 0, ptrX = 0, ptrY = 0;
    let emoCur = Object.assign({}, EMOTION_AURA[currentEmotion] || EMOTION_AURA.SHOCK);

    let tensionPulse = 0;
    let sunbeamSurge = 0;
    let isSpeaking = false;
    let speakLevel = 0;
    let cycleTime = 0;

    // Natural eye-blink state
    let blinkTimer = 2.8;
    let blinkVal = 0;

    // Teardrop animation state (active during GRIEF / SHOCK)
    const tearDrops = [
      { y: 0, side: -1, speed: 0.28 },
      { y: 0.55, side: 1, speed: 0.24 }
    ];

    // BTS Skytrain gliding across Bangkok elevated track
    let btsPos = -0.25;
    let btsDir = 1;

    // Interactive FX queues
    const ripples = [];
    const motes = Array.from({ length: reducedMotion ? 8 : (isMobile ? 16 : 28) }, function () {
      return {
        x: Math.random(),
        y: Math.random() * 0.72,
        r: 0.9 + Math.random() * 1.9,
        vx: 0.004 + Math.random() * 0.008,
        vy: -(0.003 + Math.random() * 0.007),
        ph: Math.random() * Math.PI * 2
      };
    });

    let W = window.innerWidth || 1280;
    let H = window.innerHeight || 720;

    function resize() {
      W = Math.max(320, container.clientWidth || window.innerWidth || 1280);
      H = Math.max(480, container.clientHeight || window.innerHeight || 720);
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const onPtr = function (e) {
      ptrTargetX = (e.clientX / Math.max(1, W) - 0.5) * 2;
      ptrTargetY = (e.clientY / Math.max(1, H) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPtr, { passive: true });

    // =========================================================================
    // LAYER 1: PANORAMIC BANGKOK CITY VIEW OUTSIDE THE HOSPITAL WINDOW
    // =========================================================================
    function drawBangkokOutside(winX, winY, winW, winH, m0, m1, s, t, dt) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(winX, winY, winW, winH);
      ctx.clip();

      const px = -ptrX * 16;
      const py = -ptrY * 7;

      // 1A. Sky Gradient
      const skyTop = lerpColor(m0.skyTop, m1.skyTop, s);
      const skyMid = lerpColor(m0.skyMid, m1.skyMid, s);
      const skyHor = lerpColor(m0.skyHor, m1.skyHor, s);
      const skyG = ctx.createLinearGradient(0, winY, 0, winY + winH);
      skyG.addColorStop(0.0, rgb(skyTop));
      skyG.addColorStop(0.55, rgb(skyMid));
      skyG.addColorStop(1.0, rgb(skyHor));
      ctx.fillStyle = skyG;
      ctx.fillRect(winX, winY, winW, winH);

      // 1B. Soft Sun / Bangkok Horizon Glow
      const sunCol = lerpColor(m0.sunCol, m1.sunCol, s);
      const sunX = winX + winW * 0.72 + px * 0.35;
      const sunY = winY + winH * (lerp(m0.sunY, m1.sunY, s) - curProgress * 0.05) + py * 0.35;
      const sunR = Math.max(winW, winH) * 0.36;
      const sg = ctx.createRadialGradient(sunX, sunY, sunR * 0.03, sunX, sunY, sunR);
      sg.addColorStop(0, rgb(sunCol, 0.72 + sunbeamSurge * 0.20));
      sg.addColorStop(0.32, rgb(sunCol, 0.26));
      sg.addColorStop(1, rgb(sunCol, 0));
      ctx.fillStyle = sg;
      ctx.fillRect(winX, winY, winW, winH);

      // 1C. Soft Drifting Clouds
      ctx.fillStyle = rgb(sunCol, 0.16);
      for (let i = 0; i < skyline.clouds.length; i++) {
        const cl = skyline.clouds[i];
        if (!reducedMotion) {
          cl.x += cl.spd * dt;
          if (cl.x > 1.2) cl.x = -0.25;
        }
        const cx = winX + cl.x * winW + px * 0.4;
        const cy = winY + cl.y * winH + py * 0.3;
        ctx.beginPath();
        ctx.ellipse(cx, cy, cl.w * winW * 0.5, cl.h * winH, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      const horY = winY + winH * 0.88 + py * 0.5;
      const cityFar = lerpColor(m0.cityFar, m1.cityFar, s);
      const cityMid = lerpColor(m0.cityMid, m1.cityMid, s);
      const cityNear = lerpColor(m0.cityNear, m1.cityNear, s);
      const lightsA = lerp(m0.lightsAlpha, m1.lightsAlpha, s);

      // 1D. Far Bangkok Skyline + Iconic Landmarks (Baiyoke II & MahaNakhon)
      ctx.fillStyle = rgb(cityFar, 0.92);
      for (let i = 0; i < skyline.farTowers.length; i++) {
        const b = skyline.farTowers[i];
        const bx = winX + b.x * winW + px * 0.55;
        const bw = b.w * winW;
        const bh = b.h * winH;
        ctx.fillRect(bx, horY - bh, bw, bh + 30);
        if (b.hasSpire) {
          ctx.fillRect(bx + bw * 0.46, horY - bh - 18, Math.max(1.5, bw * 0.08), 18);
        }
      }

      // Landmark 1: Baiyoke Tower II (ตึกใบหยก 2 — Left-Center Horizon)
      {
        const bx = winX + winW * 0.24 + px * 0.6;
        const bw = Math.max(22, winW * 0.042);
        const bh = winH * 0.44;
        ctx.fillStyle = rgb(cityMid, 0.95);
        ctx.fillRect(bx - bw * 0.5, horY - bh * 0.65, bw, bh * 0.65 + 20);
        ctx.fillRect(bx - bw * 0.38, horY - bh * 0.88, bw * 0.76, bh * 0.25);
        ctx.fillRect(bx - bw * 0.24, horY - bh, bw * 0.48, bh * 0.14);
        // Tall radio spire with red aviation beacon
        ctx.fillRect(bx - 1.5, horY - bh - winH * 0.10, 3, winH * 0.10);
        const blinkBeacon = 0.45 + 0.55 * Math.sin(t * 2.8);
        ctx.fillStyle = 'rgba(248, 113, 113, ' + (blinkBeacon * Math.max(0.35, lightsA)).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(bx, horY - bh - winH * 0.10, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Landmark 2: MahaNakhon Tower (ตึกมหานคร — Right Horizon with Pixelated Ribbon)
      {
        const mx = winX + winW * 0.78 + px * 0.6;
        const mw = Math.max(24, winW * 0.046);
        const mh = winH * 0.48;
        ctx.fillStyle = rgb(cityMid, 0.94);
        ctx.fillRect(mx - mw * 0.5, horY - mh, mw, mh + 20);
        // Signature pixelated spiral cutout glowing with sky/light
        ctx.fillStyle = rgb(skyHor, 0.65);
        for (let step = 0; step < 7; step++) {
          const sy = horY - mh * (0.26 + step * 0.095);
          const sx = mx - mw * 0.5 + (step % 2 === 0 ? 0 : mw * 0.52);
          ctx.fillRect(sx, sy, mw * 0.38, mh * 0.055);
        }
      }

      // Landmark 3: Victory Monument (อนุสาวรีย์ชัยสมรภูมิ — Iconic Rajavithi View, Left-Midground)
      {
        const vx = winX + winW * 0.14 + px * 0.78;
        const vy = horY + 4;
        const vh = winH * 0.28;
        ctx.fillStyle = rgb(cityNear, 0.96);
        // Monument tapered obelisk shaft
        ctx.beginPath();
        ctx.moveTo(vx - 11, vy);
        ctx.lineTo(vx - 6, vy - vh * 0.85);
        ctx.lineTo(vx, vy - vh);
        ctx.lineTo(vx + 6, vy - vh * 0.85);
        ctx.lineTo(vx + 11, vy);
        ctx.closePath();
        ctx.fill();
        // Roundabout pedestrian skywalk ring silhouette
        ctx.fillRect(vx - 34, vy - 10, 68, 12);
        if (lightsA > 0.18) {
          ctx.fillStyle = 'rgba(253, 224, 138, ' + (lightsA * 0.55).toFixed(2) + ')';
          ctx.fillRect(vx - 30, vy - 6, 60, 2);
        }
      }

      // 1E. Near Bangkok Towers with Twinkling City Window Lights
      for (let i = 0; i < skyline.nearBuildings.length; i++) {
        const nb = skyline.nearBuildings[i];
        const bx = winX + nb.x * winW + px * 0.85;
        const bw = nb.w * winW;
        const bh = nb.h * winH;
        const by = horY - bh + 8;

        ctx.fillStyle = rgb(cityNear, 0.98);
        ctx.fillRect(bx, by, bw, bh + 40);

        if (lightsA > 0.08) {
          const padX = bw * 0.12;
          const padY = bh * 0.10;
          const cellW = (bw - padX * 2) / nb.cols;
          const cellH = (bh - padY * 2) / nb.rows;
          let idx = 0;
          for (let r = 0; r < nb.rows; r++) {
            for (let c = 0; c < nb.cols; c++) {
              const wm = nb.winMask[idx++];
              if (!wm || !wm.lit) continue;
              const tw = 0.78 + 0.22 * Math.sin(t * 0.9 + wm.ph);
              ctx.fillStyle = wm.warm
                ? 'rgba(255, 228, 168, ' + (lightsA * tw * 0.78).toFixed(2) + ')'
                : 'rgba(186, 230, 253, ' + (lightsA * tw * 0.64).toFixed(2) + ')';
              ctx.fillRect(
                bx + padX + c * cellW + cellW * 0.2,
                by + padY + r * cellH + cellH * 0.22,
                Math.max(1.5, cellW * 0.56),
                Math.max(1.5, cellH * 0.45)
              );
            }
          }
        }
      }

      // 1F. Elevated BTS Skytrain Viaduct + Gliding BTS Train (Victory Monument Line)
      const trackY = horY - winH * 0.045;
      ctx.fillStyle = rgb(cityNear, 0.96);
      ctx.fillRect(winX - 10, trackY, winW + 20, 6);
      // Support pillars
      for (let p = 0; p < 12; p++) {
        ctx.fillRect(winX + (p / 11) * winW + px * 0.9, trackY + 6, 5, 36);
      }

      if (!reducedMotion) {
        btsPos += btsDir * 0.055 * dt;
        if (btsPos > 1.28) { btsPos = 1.28; btsDir = -1; }
        else if (btsPos < -0.28) { btsPos = -0.28; btsDir = 1; }
      }
      const trainW = Math.max(58, winW * 0.105);
      const trainX = winX + btsPos * winW;
      ctx.fillStyle = 'rgba(241, 245, 249, 0.88)';
      ctx.fillRect(trainX, trackY - 6, trainW, 5.5);
      // Iconic Bangkok BTS blue-red stripe & glowing passenger windows
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.fillRect(trainX, trackY - 2, trainW, 1.5);
      ctx.fillStyle = 'rgba(254, 240, 138, 0.92)';
      for (let wIdx = 0; wIdx < 6; wIdx++) {
        ctx.fillRect(trainX + 4 + wIdx * (trainW / 6.3), trackY - 4.8, trainW / 9.5, 2.2);
      }

      // 1G. Warm Bangkok Avenue Traffic Bokeh below the horizon
      if (lightsA > 0.14) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < skyline.trafficBokeh.length; i++) {
          const tb = skyline.trafficBokeh[i];
          if (!reducedMotion) {
            tb.x = (tb.x + tb.spd * dt + 1) % 1;
          }
          const tx = winX + tb.x * winW;
          const ty = horY + 6 + tb.yOff * winH;
          ctx.fillStyle = tb.isRed
            ? 'rgba(251, 113, 133, ' + (lightsA * 0.55).toFixed(2) + ')'
            : 'rgba(254, 240, 138, ' + (lightsA * 0.62).toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(tx, ty, tb.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 1H. Atmospheric Haze & Subtle Window Glass Reflection
      const hazeG = ctx.createLinearGradient(0, horY - winH * 0.25, 0, winY + winH);
      hazeG.addColorStop(0, rgb(skyHor, 0));
      hazeG.addColorStop(0.65, rgb(skyHor, 0.16));
      hazeG.addColorStop(1, rgb(cityNear, 0.45));
      ctx.fillStyle = hazeG;
      ctx.fillRect(winX, winY, winW, winH);

      // Subtle diagonal glass reflection streak
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.beginPath();
      ctx.moveTo(winX + winW * 0.12, winY);
      ctx.lineTo(winX + winW * 0.26, winY);
      ctx.lineTo(winX + winW * 0.08, winY + winH);
      ctx.lineTo(winX - winW * 0.04, winY + winH);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // =========================================================================
    // LAYER 2: HOSPITAL FAMILY CONSULTATION ROOM ARCHITECTURE & CURTAINS
    // =========================================================================
    function drawConsultationRoom(winX, winY, winW, winH, m0, m1, s, t) {
      const wallCol = lerpColor(m0.roomWall, m1.roomWall, s);
      const wallDark = [Math.max(10, wallCol[0] - 18), Math.max(12, wallCol[1] - 18), Math.max(18, wallCol[2] - 18)];

      // Left, Right, Top & Bottom interior room walls framing the panoramic Bangkok window
      const wallG = ctx.createLinearGradient(0, 0, 0, H);
      wallG.addColorStop(0, rgb(wallCol));
      wallG.addColorStop(0.65, rgb(wallDark));
      wallG.addColorStop(1, 'rgb(12, 16, 26)');
      ctx.fillStyle = wallG;

      // Top soffit
      ctx.fillRect(0, 0, W, winY);
      // Left wall
      ctx.fillRect(0, winY, winX, H - winY);
      // Right wall
      ctx.fillRect(winX + winW, winY, W - (winX + winW), H - winY);
      // Lower wall below windowsill
      ctx.fillRect(winX, winY + winH, winW, H - (winY + winH));

      // Sleek Aluminum Hospital Window Mullions & Sill
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
      ctx.lineWidth = 3;
      ctx.strokeRect(winX, winY, winW, winH);

      // Vertical architectural window dividers (left & right panes)
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.58)';
      ctx.lineWidth = Math.max(4, W * 0.0045);
      const paneL = winX + winW * 0.28;
      const paneR = winX + winW * 0.72;
      ctx.beginPath();
      ctx.moveTo(paneL, winY); ctx.lineTo(paneL, winY + winH);
      ctx.moveTo(paneR, winY); ctx.lineTo(paneR, winY + winH);
      ctx.stroke();

      // Subtle windowsill highlight
      ctx.fillStyle = 'rgba(241, 245, 249, 0.16)';
      ctx.fillRect(winX - 4, winY + winH - 2, winW + 8, 5);

      // Soft Sheer Consultation Room Curtains (Gently swaying on left & right window edges)
      const curtainSway = reducedMotion ? 0 : Math.sin(t * 0.75) * 4.5;
      const curW = Math.min(82, winW * 0.12);
      // Left curtain
      const cGradL = ctx.createLinearGradient(winX, 0, winX + curW, 0);
      cGradL.addColorStop(0, 'rgba(241, 245, 249, 0.34)');
      cGradL.addColorStop(0.55, 'rgba(226, 232, 240, 0.18)');
      cGradL.addColorStop(1, 'rgba(226, 232, 240, 0.02)');
      ctx.fillStyle = cGradL;
      ctx.beginPath();
      ctx.moveTo(winX, winY);
      ctx.lineTo(winX + curW, winY);
      ctx.quadraticCurveTo(winX + curW * 0.78 + curtainSway, winY + winH * 0.52, winX + curW * 0.92 + curtainSway * 1.2, winY + winH);
      ctx.lineTo(winX, winY + winH);
      ctx.closePath();
      ctx.fill();

      // Right curtain
      const cGradR = ctx.createLinearGradient(winX + winW, 0, winX + winW - curW, 0);
      cGradR.addColorStop(0, 'rgba(241, 245, 249, 0.34)');
      cGradR.addColorStop(0.55, 'rgba(226, 232, 240, 0.18)');
      cGradR.addColorStop(1, 'rgba(226, 232, 240, 0.02)');
      ctx.fillStyle = cGradR;
      ctx.beginPath();
      ctx.moveTo(winX + winW, winY);
      ctx.lineTo(winX + winW - curW, winY);
      ctx.quadraticCurveTo(winX + winW - curW * 0.78 - curtainSway, winY + winH * 0.52, winX + winW - curW * 0.92 - curtainSway * 1.2, winY + winH);
      ctx.lineTo(winX + winW, winY + winH);
      ctx.closePath();
      ctx.fill();

      // Warm Recessed Ceiling Downlight Soft Cone inside the Consultation Room
      const lampG = ctx.createRadialGradient(W * 0.5, winY * 0.4, 8, W * 0.5, H * 0.36, Math.max(W, H) * 0.48);
      lampG.addColorStop(0, 'rgba(255, 244, 218, 0.16)');
      lampG.addColorStop(0.5, 'rgba(255, 236, 200, 0.05)');
      lampG.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = lampG;
      ctx.fillRect(0, 0, W, H);

      // Warm Sunlight Beam entering from Bangkok Window on Empathy / Progress
      const beamAlpha = 0.06 + curProgress * 0.10 + sunbeamSurge * 0.18;
      const beamG = ctx.createLinearGradient(winX + winW * 0.74, winY, W * 0.38, H * 0.78);
      beamG.addColorStop(0, 'rgba(255, 242, 208, ' + beamAlpha.toFixed(3) + ')');
      beamG.addColorStop(1, 'rgba(255, 242, 208, 0)');
      ctx.fillStyle = beamG;
      ctx.beginPath();
      ctx.moveTo(winX + winW * 0.52, winY);
      ctx.lineTo(winX + winW * 0.94, winY);
      ctx.lineTo(W * 0.62, H * 0.85);
      ctx.lineTo(W * 0.22, H * 0.85);
      ctx.closePath();
      ctx.fill();
    }

    // =========================================================================
    // LAYER 3: คุณฌิชา (NICHA — SITTING AT TABLE FACING TC NURSE)
    // Positioned cleanly in upper-center so the bottom Chat HUD NEVER hides her!
    // =========================================================================
    function drawNichaCharacter(cx, baseY, scale, t, dt, m0, m1, s) {
      const breathPhase = Math.sin(t * emoCur.breathRate);
      const breathY = reducedMotion ? 0 : breathPhase * 2.6 * scale;
      const sobShake = (currentEmotion === 'GRIEF' && !reducedMotion)
        ? Math.sin(t * 7.2) * 0.9 * emoCur.tears * scale
        : 0;
      const headTilt = emoCur.headDrop * 0.08 + (currentEmotion === 'CONFUSED' ? 0.06 : 0);
      const headDropPx = emoCur.headDrop * 12 * scale;
      const rimCol = lerpColor(m0.sunCol, m1.sunCol, s);

      ctx.save();
      ctx.translate(cx + ptrX * 6 + sobShake, baseY + ptrY * 3);

      // Subtle Emotional Halo Behind Nicha's Silhouette (responds to emotion & voice)
      const voicePulse = speakLevel * (0.08 + 0.05 * Math.sin(t * 7.0));
      const auraR = 148 * scale;
      const auraG = ctx.createRadialGradient(0, -110 * scale, 16 * scale, 0, -110 * scale, auraR);
      auraG.addColorStop(0, 'rgba(' + Math.round(emoCur.r) + ',' + Math.round(emoCur.g) + ',' + Math.round(emoCur.b) + ',' + Math.min(0.40, emoCur.alpha + voicePulse).toFixed(3) + ')');
      auraG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = auraG;
      ctx.beginPath();
      ctx.arc(0, -110 * scale, auraR, 0, Math.PI * 2);
      ctx.fill();

      // 3A. Chair Backrest behind Nicha
      ctx.fillStyle = '#252c3d';
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-78 * scale, -118 * scale, 156 * scale, 128 * scale, 26 * scale);
      ctx.fill();
      ctx.stroke();

      // 3B. Back Hair Layer (Long dark warm-espresso hair draping over shoulders)
      ctx.fillStyle = '#18141c';
      ctx.beginPath();
      ctx.moveTo(-48 * scale, -148 * scale + headDropPx);
      ctx.bezierCurveTo(-64 * scale, -104 * scale, -66 * scale, -44 * scale, -54 * scale, -8 * scale);
      ctx.lineTo(54 * scale, -8 * scale);
      ctx.bezierCurveTo(66 * scale, -44 * scale, 64 * scale, -104 * scale, 48 * scale, -148 * scale + headDropPx);
      ctx.closePath();
      ctx.fill();

      // 3C. Shoulders & Modest Soft Cardigan / Blouse (moves with breathing)
      ctx.save();
      ctx.translate(0, breathY);

      // Cardigan Torso (Soft warm dove-cream / muted sage cardigan)
      const shirtG = ctx.createLinearGradient(-70 * scale, -72 * scale, 70 * scale, 24 * scale);
      shirtG.addColorStop(0, '#cfd8e3');
      shirtG.addColorStop(0.55, '#a8b7c9');
      shirtG.addColorStop(1, '#7c8ca1');
      ctx.fillStyle = shirtG;
      ctx.beginPath();
      ctx.moveTo(-88 * scale, 26 * scale);
      ctx.bezierCurveTo(-84 * scale, -46 * scale, -66 * scale, -76 * scale, -26 * scale, -86 * scale);
      ctx.lineTo(26 * scale, -86 * scale);
      ctx.bezierCurveTo(66 * scale, -76 * scale, 84 * scale, -46 * scale, 88 * scale, 26 * scale);
      ctx.closePath();
      ctx.fill();

      // Warm Bangkok window rim light on right shoulder
      ctx.strokeStyle = rgb(rimCol, 0.42);
      ctx.lineWidth = 2.4 * scale;
      ctx.beginPath();
      ctx.moveTo(26 * scale, -85 * scale);
      ctx.bezierCurveTo(64 * scale, -75 * scale, 81 * scale, -46 * scale, 85 * scale, 20 * scale);
      ctx.stroke();

      // Inner V-neck soft ivory blouse
      ctx.fillStyle = '#eef2f6';
      ctx.beginPath();
      ctx.moveTo(-22 * scale, -86 * scale);
      ctx.lineTo(0, -34 * scale);
      ctx.lineTo(22 * scale, -86 * scale);
      ctx.closePath();
      ctx.fill();

      // Neck with soft natural chin shadow
      ctx.fillStyle = '#e7bfa6';
      ctx.beginPath();
      ctx.roundRect(-15 * scale, -110 * scale, 30 * scale, 32 * scale, 10 * scale);
      ctx.fill();
      ctx.fillStyle = 'rgba(130, 74, 54, 0.22)';
      ctx.beginPath();
      ctx.ellipse(0, -104 * scale, 16 * scale, 8 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // 3D. Head & Expressive Face (tilts & lowers subtly with grief/empathy)
      ctx.save();
      ctx.translate(0, -138 * scale + breathY * 0.65 + headDropPx);
      ctx.rotate(headTilt);

      // Ears
      ctx.fillStyle = '#e8c1a8';
      ctx.beginPath();
      ctx.ellipse(-38 * scale, 4 * scale, 6.5 * scale, 11 * scale, -0.1, 0, Math.PI * 2);
      ctx.ellipse(38 * scale, 4 * scale, 6.5 * scale, 11 * scale, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Face Oval with Warm Soft Skin Shading
      const skinG = ctx.createRadialGradient(8 * scale, -8 * scale, 8 * scale, 0, 2 * scale, 52 * scale);
      skinG.addColorStop(0, '#f7d8c2');
      skinG.addColorStop(0.68, '#ecc4aa');
      skinG.addColorStop(1, '#d7a588');
      ctx.fillStyle = skinG;
      ctx.beginPath();
      ctx.moveTo(0, -48 * scale);
      ctx.bezierCurveTo(34 * scale, -48 * scale, 40 * scale, -14 * scale, 36 * scale, 12 * scale);
      ctx.bezierCurveTo(32 * scale, 34 * scale, 14 * scale, 46 * scale, 0, 47 * scale);
      ctx.bezierCurveTo(-14 * scale, 46 * scale, -32 * scale, 34 * scale, -36 * scale, 12 * scale);
      ctx.bezierCurveTo(-40 * scale, -14 * scale, -34 * scale, -48 * scale, 0, -48 * scale);
      ctx.closePath();
      ctx.fill();

      // Soft warm cheek flush (stronger when crying/emotional)
      const blushA = 0.14 + emoCur.tears * 0.14;
      ctx.fillStyle = 'rgba(225, 112, 128, ' + blushA.toFixed(2) + ')';
      ctx.beginPath();
      ctx.ellipse(-20 * scale, 12 * scale, 10 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
      ctx.ellipse(20 * scale, 12 * scale, 10 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eyes (with natural blinking & emotion openness)
      const effOpen = Math.max(0.06, emoCur.eyeOpen * (1 - blinkVal));
      [-1, 1].forEach(function (side) {
        const ex = side * 16 * scale;
        const ey = -2 * scale;
        const ew = 8.5 * scale;
        const eh = 5.4 * scale * effOpen;

        // Sclera
        ctx.fillStyle = '#fffaf7';
        ctx.beginPath();
        ctx.ellipse(ex, ey, ew, eh, 0, 0, Math.PI * 2);
        ctx.fill();

        if (effOpen > 0.22) {
          // Dark warm brown iris
          ctx.fillStyle = '#2c1e1b';
          ctx.beginPath();
          ctx.arc(ex, ey + 0.4 * scale, Math.min(4.6 * scale, eh * 0.92), 0, Math.PI * 2);
          ctx.fill();
          // Lifelike eye catchlight (extra glistening when tearful)
          ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.78 + emoCur.tears * 0.22).toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(ex + 1.6 * scale, ey - 1.3 * scale, (1.4 + emoCur.tears * 0.5) * scale, 0, Math.PI * 2);
          ctx.fill();
        }

        // Upper eyelash contour
        ctx.strokeStyle = '#241918';
        ctx.lineWidth = 1.9 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex - ew, ey + 0.5 * scale);
        ctx.quadraticCurveTo(ex, ey - eh * 1.45, ex + ew, ey + 0.5 * scale);
        ctx.stroke();

        // Expressive Eyebrows (inner raised on grief/shock, furrowed on angry)
        const innerOff = -emoCur.browTilt * 5.2 * scale;
        const outerOff = emoCur.browTilt * 2.2 * scale;
        ctx.strokeStyle = '#261c1a';
        ctx.lineWidth = 2.1 * scale;
        ctx.beginPath();
        ctx.moveTo(ex - side * 8 * scale, ey - 11.5 * scale + innerOff);
        ctx.quadraticCurveTo(ex, ey - 14.5 * scale + innerOff * 0.35, ex + side * 9 * scale, ey - 10.5 * scale + outerOff);
        ctx.stroke();
      });

      // Gentle animated teardrops when GRIEF or SHOCK
      if (emoCur.tears > 0.28) {
        for (let i = 0; i < tearDrops.length; i++) {
          const td = tearDrops[i];
          if (!reducedMotion) {
            td.y = (td.y + td.speed * dt) % 1.0;
          }
          const tx = td.side * 15 * scale;
          const ty = 4 * scale + td.y * 24 * scale;
          const tAlpha = Math.sin(td.y * Math.PI) * emoCur.tears * 0.78;
          ctx.fillStyle = 'rgba(224, 242, 254, ' + tAlpha.toFixed(2) + ')';
          ctx.beginPath();
          ctx.ellipse(tx, ty, 1.8 * scale, 3.2 * scale, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Delicate Nose Bridge & Shadow
      ctx.strokeStyle = 'rgba(165, 112, 86, 0.55)';
      ctx.lineWidth = 1.5 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 2 * scale);
      ctx.quadraticCurveTo(2.4 * scale, 11 * scale, -1 * scale, 13.5 * scale);
      ctx.stroke();

      // Expressive Mouth + Subtle Real-Time Voice Lip-Sync when speaking
      const talkOpen = speakLevel * (2.2 + 3.4 * Math.abs(Math.sin(t * 11.5)));
      const my = 24.5 * scale;
      const mw = 9.5 * scale;
      const curve = emoCur.mouthCurve * 5.2 * scale;

      if (talkOpen > 0.6) {
        ctx.fillStyle = '#9e4d55';
        ctx.beginPath();
        ctx.ellipse(0, my, mw * 0.72, Math.min(5.2 * scale, talkOpen * scale), 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#a8535b';
      ctx.lineWidth = 2.0 * scale;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-mw, my - curve * 0.25);
      ctx.quadraticCurveTo(0, my + curve + talkOpen * 0.4 * scale, mw, my - curve * 0.25);
      ctx.stroke();

      // Front Hair Crown & Soft Side-Parted Framing Strands
      ctx.fillStyle = '#1b1620';
      ctx.beginPath();
      ctx.moveTo(-42 * scale, 2 * scale);
      ctx.bezierCurveTo(-46 * scale, -44 * scale, -22 * scale, -60 * scale, 2 * scale, -58 * scale);
      ctx.bezierCurveTo(28 * scale, -60 * scale, 48 * scale, -42 * scale, 42 * scale, 4 * scale);
      ctx.bezierCurveTo(38 * scale, -20 * scale, 24 * scale, -34 * scale, 6 * scale, -36 * scale);
      ctx.bezierCurveTo(-10 * scale, -32 * scale, -28 * scale, -22 * scale, -42 * scale, 2 * scale);
      ctx.closePath();
      ctx.fill();

      // Soft warm window rim highlight on hair crown
      ctx.strokeStyle = rgb(rimCol, 0.34);
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(8 * scale, -56 * scale);
      ctx.bezierCurveTo(28 * scale, -54 * scale, 42 * scale, -36 * scale, 42 * scale, -12 * scale);
      ctx.stroke();

      ctx.restore(); // End Head

      // 3E. Hand Holding Soft White Tissue (rises toward cheek/chest during GRIEF or SHOCK)
      if (emoCur.tissueUp > 0.14) {
        const lift = emoCur.tissueUp;
        const hx = 28 * scale;
        const hy = lerp(10 * scale, -78 * scale + headDropPx, lift) + breathY;
        ctx.save();
        ctx.globalAlpha = Math.min(1, lift * 1.4);
        // White crumpled tissue
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(hx - 14 * scale, hy - 6 * scale);
        ctx.quadraticCurveTo(hx - 4 * scale, hy - 18 * scale, hx + 12 * scale, hy - 10 * scale);
        ctx.quadraticCurveTo(hx + 16 * scale, hy + 4 * scale, hx + 2 * scale, hy + 8 * scale);
        ctx.closePath();
        ctx.fill();
        // Gentle hand holding tissue
        ctx.fillStyle = '#ebc3a9';
        ctx.beginPath();
        ctx.ellipse(hx + 4 * scale, hy + 6 * scale, 11 * scale, 8 * scale, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3F. Subtle Speaking Audio Ring Indicator near Nicha when her 24kHz voice speaks
      if (speakLevel > 0.04) {
        const spR = (54 + 6 * Math.sin(t * 7.5)) * scale;
        ctx.strokeStyle = 'rgba(94, 234, 212, ' + (speakLevel * 0.32).toFixed(3) + ')';
        ctx.lineWidth = 1.8 * scale;
        ctx.beginPath();
        ctx.arc(0, -138 * scale + headDropPx, spR, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }

    // =========================================================================
    // LAYER 4: FOREGROUND CONSULTATION TABLE, TISSUE BOX & WATER GLASS
    // =========================================================================
    function drawForegroundTable(tableY, scale) {
      // Warm Oak Tabletop Surface
      const tblG = ctx.createLinearGradient(0, tableY, 0, H);
      tblG.addColorStop(0, '#5a4337');
      tblG.addColorStop(0.14, '#423027');
      tblG.addColorStop(1, '#141118');
      ctx.fillStyle = tblG;
      ctx.fillRect(0, tableY, W, H - tableY);

      // Subtle beveled top edge sheen
      ctx.fillStyle = 'rgba(255, 240, 224, 0.16)';
      ctx.fillRect(0, tableY, W, 2.5);

      // White Hospital Tissue Box (Left side of consultation table)
      const tbX = W * 0.18 + ptrX * 9;
      const tbY = tableY - 22 * scale;
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(tbX, tbY, 64 * scale, 30 * scale, 5 * scale);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(tbX + 4 * scale, tbY + 18 * scale, 56 * scale, 10 * scale);
      // Pulled tissue peak
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(tbX + 20 * scale, tbY);
      ctx.quadraticCurveTo(tbX + 32 * scale, tbY - 20 * scale, tbX + 44 * scale, tbY);
      ctx.closePath();
      ctx.fill();

      // Glass of Drinking Water (Right side of consultation table)
      const glX = W * 0.78 + ptrX * 9;
      const glY = tableY - 24 * scale;
      ctx.fillStyle = 'rgba(186, 230, 253, 0.24)';
      ctx.strokeStyle = 'rgba(241, 245, 249, 0.42)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(glX - 11 * scale, glY);
      ctx.lineTo(glX + 11 * scale, glY);
      ctx.lineTo(glX + 8.5 * scale, glY + 30 * scale);
      ctx.lineTo(glX - 8.5 * scale, glY + 30 * scale);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Water level
      ctx.fillStyle = 'rgba(125, 211, 252, 0.32)';
      ctx.fillRect(glX - 8.5 * scale, glY + 10 * scale, 17 * scale, 18 * scale);
    }

    // =========================================================================
    // MAIN 60FPS ANIMATION LOOP
    // =========================================================================
    let lastTs = performance.now();
    let smoothDt = 1 / 60;

    function tick(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      if (document.hidden || W <= 0 || H <= 0) {
        lastTs = now;
        return;
      }

      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTs) * 0.001));
      lastTs = now;
      smoothDt += (rawDt - smoothDt) * 0.16;
      const dt = smoothDt;
      const t = now * 0.001;

      curProgress += (desiredProgress - curProgress) * (1 - Math.exp(-dt * 1.8));
      ptrX += (ptrTargetX - ptrX) * (1 - Math.exp(-dt * 2.5));
      ptrY += (ptrTargetY - ptrY) * (1 - Math.exp(-dt * 2.5));

      // Smoothly interpolate all emotion character parameters
      const targetEmo = EMOTION_AURA[currentEmotion] || EMOTION_AURA.CALM;
      const eLr = 1 - Math.exp(-dt * 3.0);
      Object.keys(targetEmo).forEach(function (k) {
        emoCur[k] += (targetEmo[k] - emoCur[k]) * eLr;
      });

      tensionPulse = Math.max(0, tensionPulse - dt * 0.65);
      sunbeamSurge = Math.max(0, sunbeamSurge - dt * 0.50);
      speakLevel += ((isSpeaking ? 1 : 0) - speakLevel) * (1 - Math.exp(-dt * 5.2));

      // Natural eye blink timer
      if (!reducedMotion) {
        blinkTimer -= dt;
        if (blinkTimer <= 0) {
          blinkVal = Math.min(1, blinkVal + dt * 11.5);
          if (blinkVal >= 1) blinkTimer = 3.2 + Math.random() * 2.6;
        } else if (blinkVal > 0) {
          blinkVal = Math.max(0, blinkVal - dt * 9.5);
        }
      }

      // Compute active Bangkok sky mood transition
      let m0 = BANGKOK_MOODS[0], m1 = BANGKOK_MOODS[0], s = 0;
      if (desiredAutoCycle) {
        const segDur = 14.0;
        cycleTime = (cycleTime + dt) % (segDur * 3);
        const ph = cycleTime / segDur;
        const i0 = Math.floor(ph) % 3;
        const i1 = (i0 + 1) % 3;
        s = quintic((ph - Math.floor(ph) - 0.18) / 0.76);
        m0 = BANGKOK_MOODS[i0];
        m1 = BANGKOK_MOODS[i1];
      } else {
        const picked = BANGKOK_MOODS.find(function (m) { return m.key === desiredMood; }) || BANGKOK_MOODS[0];
        m0 = picked;
        m1 = picked;
        s = 0;
      }

      // Responsive Framing: Keep Nicha & Bangkok Skyline in Clear Upper-Center Above Chat HUD
      const isPortrait = H > W;
      const winX = W * (isPortrait ? 0.06 : 0.08);
      const winY = H * 0.075;
      const winW = W * (isPortrait ? 0.88 : 0.84);
      const winH = H * (isPortrait ? 0.49 : 0.56);
      const tableY = winY + winH - H * 0.02;
      const charScale = Math.max(0.72, Math.min(1.22, Math.min(W / 620, H / 640)));

      // Draw Scene Back-to-Front
      drawBangkokOutside(winX, winY, winW, winH, m0, m1, s, t, dt);
      drawConsultationRoom(winX, winY, winW, winH, m0, m1, s, t);
      drawNichaCharacter(W * 0.50, tableY + 6 * charScale, charScale, t, dt, m0, m1, s);
      drawForegroundTable(tableY, charScale);

      // Gentle Sunbeam Dust Motes inside the Room
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reducedMotion) {
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          if (m.y < 0.05) { m.y = 0.72; m.x = Math.random(); }
          if (m.x > 1.04) m.x = -0.04;
        }
        const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.6 + m.ph));
        ctx.fillStyle = 'rgba(255, 248, 228, ' + (tw * (0.20 + curProgress * 0.22 + sunbeamSurge * 0.25)).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(m.x * W, m.y * H, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Therapeutic Silence Ripples (Calm healing rings radiating from consultation room center)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.age += dt;
        if (rp.age >= rp.dur) {
          ripples.splice(i, 1);
          continue;
        }
        const pr = rp.age / rp.dur;
        const ease = 1 - Math.pow(1 - pr, 3);
        const rad = (Math.min(W, H) * 0.04) + ease * (Math.min(W, H) * 0.44);
        const alpha = (1 - pr) * (1 - pr) * 0.55;
        ctx.save();
        ctx.strokeStyle = 'rgba(' + rp.color + ',' + alpha.toFixed(3) + ')';
        ctx.lineWidth = Math.max(1.2, 3.8 * (1 - pr));
        ctx.beginPath();
        ctx.arc(W * 0.5, tableY - 120 * charScale, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Subtle Rose Tension Border Pulse when trigger words / premature donation detected
      if (tensionPulse > 0.02) {
        const tv = ctx.createRadialGradient(W * 0.5, H * 0.42, Math.min(W, H) * 0.28, W * 0.5, H * 0.42, Math.max(W, H) * 0.72);
        tv.addColorStop(0, 'rgba(244, 63, 94, 0)');
        tv.addColorStop(1, 'rgba(244, 63, 94, ' + (tensionPulse * 0.30).toFixed(3) + ')');
        ctx.fillStyle = tv;
        ctx.fillRect(0, 0, W, H);
      }
    }

    rafId = requestAnimationFrame(tick);

    return {
      setBloomProgress: function (ratio) {
        desiredProgress = Math.max(0.05, Math.min(1, Number(ratio) || 0.05));
      },
      triggerQiSurge: function () {
        sunbeamSurge = 1.0;
      },
      triggerSilenceRipple: function () {
        ripples.push({ age: 0, dur: 2.6, color: '165, 180, 252' });
        setTimeout(function () {
          if (!disposed) ripples.push({ age: 0, dur: 2.4, color: '94, 234, 212' });
        }, 480);
      },
      triggerEmpathyBurst: function () {
        sunbeamSurge = 1.0;
        ripples.push({ age: 0, dur: 2.2, color: '253, 230, 138' });
      },
      triggerTensionPulse: function () {
        tensionPulse = 1.0;
        ripples.push({ age: 0, dur: 1.8, color: '244, 63, 94' });
      },
      setSpeaking: function (active) {
        isSpeaking = Boolean(active);
      },
      setEmotion: function (emoKey) {
        if (EMOTION_AURA[emoKey]) {
          currentEmotion = emoKey;
          if (emoKey === 'ANGRY' || emoKey === 'SHOCK') tensionPulse = 0.75;
          if (emoKey === 'PEACEFUL') sunbeamSurge = 1.0;
        }
      },
      setMood: function (moodKey) {
        desiredAutoCycle = false;
        desiredMood = moodKey || 'first_light';
      },
      setAutoCycle: function (enabled) {
        desiredAutoCycle = Boolean(enabled);
      },
      destroy: function () {
        disposed = true;
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPtr);
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }

  global.RJCLOUD_SKILLLAB_FX = {
    version: '2027.53-bangkok-room-nicha',
    mount: mount,
    EMOTION_AURA: EMOTION_AURA
  };
})(typeof window !== 'undefined' ? window : globalThis);
```
