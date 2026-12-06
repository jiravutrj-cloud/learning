/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AI SKILL LAB FX & EMOTIONAL ATMOSPHERE ENGINE (v2027.52)
 * ----------------------------------------------------------------------------
 * เอนจินฉากบรรยากาศและเอฟเฟกต์อารมณ์แยกส่วนสำหรับ aiskilllab.html
 * (ลบต้นดอกท้อ, หน้าผา และกลีบดอกท้อออกทั้งหมด — คงความลื่นไหล 60fps เบาเครื่อง)
 *
 * ความสามารถหลัก:
 *   1. Clean Dawn Horizon Atmosphere: ท้องฟ้าอรุณรุ่ง 3 บรรยากาศ (แสงแรก / ทองคำ / ฟ้าใส)
 *      หมุนเวียนอัลตร้าสมูทและค่อยๆ สว่างอบอุ่นขึ้นตามความคืบหน้า 1 -> 10 สเต็ป
 *   2. Emotional Atmosphere Aura: เปลี่ยนโทนแสงบรรยากาศตามอารมณ์ของคุณฌิชา
 *      (SHOCK / CONFUSED / GRIEF / ANGRY / CALM / PEACEFUL) + แสงหายใจตามเสียงพูด
 *   3. Therapeutic Silence Ripple: วงคลื่นแสงเยียวยาแผ่ขยายเมื่อกดปุ่ม “เงียบ 2.5s”
 *   4. Empathy Light Sparkles & Tension Pulse: ละอองแสงอบอุ่นและสัญญาณความตึงเครียด
 * ============================================================================
 */
(function (global) {
  'use strict';

  const EMOTION_AURA = {
    SHOCK:    { r: 251, g: 191, b: 36,  alpha: 0.16, speedMul: 1.15 },
    CONFUSED: { r: 129, g: 140, b: 248, alpha: 0.16, speedMul: 1.00 },
    GRIEF:    { r: 56,  g: 189, b: 248, alpha: 0.20, speedMul: 0.78 },
    ANGRY:    { r: 244, g: 63,  b: 94,  alpha: 0.22, speedMul: 1.35 },
    CALM:     { r: 45,  g: 212, b: 191, alpha: 0.17, speedMul: 0.90 },
    PEACEFUL: { r: 110, g: 231, b: 183, alpha: 0.22, speedMul: 0.82 }
  };

  const DAWN_MOODS = [
    {
      key: 'first_light',
      top: [16, 28, 60],
      mid: [76, 62, 102],
      hor: [212, 146, 152],
      low: [14, 22, 42],
      sunY: 0.44
    },
    {
      key: 'golden_sunrise',
      top: [24, 42, 82],
      mid: [122, 88, 92],
      hor: [244, 188, 130],
      low: [18, 28, 48],
      sunY: 0.36
    },
    {
      key: 'spring_morning',
      top: [32, 84, 150],
      mid: [94, 152, 202],
      hor: [224, 214, 212],
      low: [18, 44, 72],
      sunY: 0.28
    }
  ];

  function quintic(x) {
    const c = Math.max(0, Math.min(1, x));
    return c * c * c * (c * (c * 6 - 15) + 10);
  }

  function lerpColor(a, b, s) {
    return [
      Math.round(a[0] + (b[0] - a[0]) * s),
      Math.round(a[1] + (b[1] - a[1]) * s),
      Math.round(a[2] + (b[2] - a[2]) * s)
    ];
  }

  function rgbStr(c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a === undefined ? 1 : a) + ')';
  }

  /**
   * ติดตั้งระบบฉากบรรยากาศอรุณรุ่งและเอฟเฟกต์อารมณ์ลงในคอนเทนเนอร์ (ไม่มีต้นดอกท้อ)
   * @param {HTMLElement} container
   * @param {Object} initOpts
   */
  function mount(container, initOpts) {
    if (!container) {
      return {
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
    }

    const opts = initOpts || {};
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:2;';
    container.innerHTML = '';
    container.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return {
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
    }

    const reducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

    let disposed = false;
    let rafId = null;

    let desiredProgress = typeof opts.initialBloom === 'number' ? opts.initialBloom : 0.06;
    let curProgress = desiredProgress;
    let desiredAutoCycle = opts.autoCycle !== false;
    let desiredMood = opts.initialMood || 'first_light';
    let currentEmotion = opts.initialEmotion || 'SHOCK';

    let ptrTargetX = 0, ptrTargetY = 0, ptrX = 0, ptrY = 0;
    let auraCurrent = Object.assign({}, EMOTION_AURA[currentEmotion] || EMOTION_AURA.SHOCK);
    let tensionPulse = 0;
    let warmthSurge = 0;
    let isSpeaking = false;
    let speakGlow = 0;
    let cycleTime = 0;

    const ripples = [];
    const sparkles = [];

    // Soft floating atmospheric light motes (clean clinical ambient light — zero petals)
    const moteCount = reducedMotion ? 10 : (isMobile ? 22 : 38);
    const motes = Array.from({ length: moteCount }, function () {
      return {
        x: Math.random(),
        y: Math.random(),
        r: 1.0 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.009,
        vy: -(0.005 + Math.random() * 0.012),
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

    function spawnEmpathySparkles(count, rgb) {
      for (let i = 0; i < count; i++) {
        sparkles.push({
          x: W * (0.28 + Math.random() * 0.44),
          y: H * (0.48 + Math.random() * 0.28),
          vx: (Math.random() - 0.5) * 28,
          vy: -(34 + Math.random() * 52),
          size: 2.6 + Math.random() * 3.8,
          age: 0,
          dur: 1.6 + Math.random() * 1.4,
          ph: Math.random() * Math.PI * 2,
          rgb: rgb || '253, 224, 138'
        });
      }
    }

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

      const targetAura = EMOTION_AURA[currentEmotion] || EMOTION_AURA.CALM;
      const aLr = 1 - Math.exp(-dt * 2.4);
      auraCurrent.r += (targetAura.r - auraCurrent.r) * aLr;
      auraCurrent.g += (targetAura.g - auraCurrent.g) * aLr;
      auraCurrent.b += (targetAura.b - auraCurrent.b) * aLr;
      auraCurrent.alpha += (targetAura.alpha - auraCurrent.alpha) * aLr;
      auraCurrent.speedMul += (targetAura.speedMul - auraCurrent.speedMul) * aLr;

      tensionPulse = Math.max(0, tensionPulse - dt * 0.65);
      warmthSurge = Math.max(0, warmthSurge - dt * 0.55);
      speakGlow += ((isSpeaking ? 1 : 0) - speakGlow) * (1 - Math.exp(-dt * 4.5));

      // 1. Dawn Sky Atmosphere Backdrop (smooth 3-mood progression without cliff/tree)
      let m0 = DAWN_MOODS[0], m1 = DAWN_MOODS[0], s = 0;
      if (desiredAutoCycle) {
        const segDur = 11.5;
        cycleTime = (cycleTime + dt) % (segDur * 3);
        const ph = cycleTime / segDur;
        const i0 = Math.floor(ph) % 3;
        const i1 = (i0 + 1) % 3;
        s = quintic((ph - Math.floor(ph) - 0.18) / 0.76);
        m0 = DAWN_MOODS[i0];
        m1 = DAWN_MOODS[i1];
      } else {
        const picked = DAWN_MOODS.find(function (m) { return m.key === desiredMood; }) || DAWN_MOODS[0];
        m0 = picked;
        m1 = picked;
        s = 0;
      }

      const horizonY = H * 0.60;
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0.0, rgbStr(lerpColor(m0.top, m1.top, s)));
      sky.addColorStop(0.42, rgbStr(lerpColor(m0.mid, m1.mid, s)));
      sky.addColorStop(0.64, rgbStr(lerpColor(m0.hor, m1.hor, s)));
      sky.addColorStop(1.0, rgbStr(lerpColor(m0.low, m1.low, s)));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 2. Soft Rising Horizon Light Orb (grows clearer as progress goes 6% -> 100%)
      const sunX = W * (0.50 - ptrX * 0.035);
      const sunY = H * (m0.sunY + (m1.sunY - m0.sunY) * s - curProgress * 0.08 - ptrY * 0.02);
      const sunBaseR = Math.min(W, H) * (0.20 + curProgress * 0.14);
      const sunGrad = ctx.createRadialGradient(sunX, sunY, sunBaseR * 0.05, sunX, sunY, sunBaseR * 1.9);
      sunGrad.addColorStop(0, 'rgba(255, 250, 236, ' + (0.24 + curProgress * 0.24 + warmthSurge * 0.18).toFixed(3) + ')');
      sunGrad.addColorStop(0.38, 'rgba(253, 214, 178, ' + (0.14 + curProgress * 0.12).toFixed(3) + ')');
      sunGrad.addColorStop(1, 'rgba(253, 186, 174, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, W, H);

      // 3. Soft Flowing Aurora Ribbons (serene atmospheric light waves)
      if (!reducedMotion) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const ribbons = [
          { yBase: H * 0.34, amp: 24, freq: 0.0042, spd: 0.34, col: 'rgba(' + Math.round(auraCurrent.r) + ',' + Math.round(auraCurrent.g) + ',' + Math.round(auraCurrent.b) + ', 0.14)' },
          { yBase: H * 0.52, amp: 20, freq: 0.0052, spd: -0.28, col: 'rgba(94, 234, 212, ' + (0.08 + curProgress * 0.07).toFixed(3) + ')' }
        ];
        const stepX = isMobile ? 48 : 28;
        for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
          const rb = ribbons[rIdx];
          const rg = ctx.createLinearGradient(0, rb.yBase - 60, 0, rb.yBase + 80);
          rg.addColorStop(0, 'rgba(0,0,0,0)');
          rg.addColorStop(0.45, rb.col);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.moveTo(0, H);
          for (let x = 0; x <= W; x += stepX) {
            ctx.lineTo(x, rb.yBase + Math.sin(x * rb.freq + t * rb.spd + rIdx * 2.2) * rb.amp);
          }
          ctx.lineTo(W, H);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // 4. Emotional Atmosphere Halo (responds to Nicha's emotion & 24kHz voice)
      const voiceMod = speakGlow * (0.05 + 0.04 * Math.sin(t * 6.5));
      const breath = 0.86 + 0.14 * Math.sin(t * (1.2 * auraCurrent.speedMul));
      const haloR = Math.max(W, H) * 0.58;
      const haloG = ctx.createRadialGradient(W * 0.5, H * 0.38, haloR * 0.06, W * 0.5, H * 0.38, haloR);
      const aVal = Math.min(0.44, auraCurrent.alpha * breath + tensionPulse * 0.16 + voiceMod).toFixed(3);
      haloG.addColorStop(0, 'rgba(' + Math.round(auraCurrent.r) + ',' + Math.round(auraCurrent.g) + ',' + Math.round(auraCurrent.b) + ',' + aVal + ')');
      haloG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = haloG;
      ctx.fillRect(0, 0, W, H);

      // Subtle Calm Horizon Reflection Band
      const refG = ctx.createLinearGradient(0, horizonY - 12, 0, horizonY + 80);
      refG.addColorStop(0, 'rgba(255, 245, 232, ' + (0.06 + curProgress * 0.06).toFixed(3) + ')');
      refG.addColorStop(1, 'rgba(10, 16, 30, 0)');
      ctx.fillStyle = refG;
      ctx.fillRect(0, horizonY - 12, W, 92);

      // 5. Gentle Floating Ambient Light Motes
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reducedMotion) {
          m.x += (m.vx + Math.sin(t * 0.6 + m.ph) * 0.004) * dt * auraCurrent.speedMul;
          m.y += m.vy * dt * auraCurrent.speedMul;
          if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
          if (m.x < -0.04) m.x = 1.04;
          if (m.x > 1.04) m.x = -0.04;
        }
        const tw = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * 1.8 + m.ph));
        const mx = (m.x - ptrX * 0.015) * W;
        const my = (m.y - ptrY * 0.012) * H;
        ctx.fillStyle = 'rgba(255, 250, 238, ' + (tw * (0.28 + curProgress * 0.24)).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 6. Therapeutic Silence Ripples (Expanding calm rings on "เงียบ 2.5s")
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.age += dt;
        if (rp.age >= rp.dur) {
          ripples.splice(i, 1);
          continue;
        }
        const pr = rp.age / rp.dur;
        const ease = 1 - Math.pow(1 - pr, 3);
        const rad = (Math.min(W, H) * 0.05) + ease * (Math.min(W, H) * 0.50);
        const alpha = (1 - pr) * (1 - pr) * 0.56;
        ctx.save();
        ctx.strokeStyle = 'rgba(' + rp.color + ',' + alpha.toFixed(3) + ')';
        ctx.lineWidth = Math.max(1.2, 4.2 * (1 - pr));
        ctx.beginPath();
        ctx.arc(W * 0.5, H * 0.40, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 7. Empathy Sparkles (Rising golden-teal orbs on heartfelt TC responses)
      if (sparkles.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = sparkles.length - 1; i >= 0; i--) {
          const sp = sparkles[i];
          sp.age += dt;
          if (sp.age >= sp.dur) {
            sparkles.splice(i, 1);
            continue;
          }
          sp.x += (sp.vx + Math.sin(t * 3.0 + sp.ph) * 14) * dt;
          sp.y += sp.vy * dt;
          const pr = sp.age / sp.dur;
          const alpha = Math.sin(pr * Math.PI) * 0.90;
          const sz = sp.size * (0.6 + 0.5 * Math.sin(pr * Math.PI));
          const sg = ctx.createRadialGradient(sp.x, sp.y, 0.5, sp.x, sp.y, sz * 2.6);
          sg.addColorStop(0, 'rgba(255,252,232,' + alpha.toFixed(3) + ')');
          sg.addColorStop(0.45, 'rgba(' + sp.rgb + ',' + (alpha * 0.65).toFixed(3) + ')');
          sg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sz * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    rafId = requestAnimationFrame(tick);

    return {
      setBloomProgress: function (ratio) {
        desiredProgress = Math.max(0.05, Math.min(1, Number(ratio) || 0.05));
      },
      triggerQiSurge: function () {
        warmthSurge = 1.0;
        spawnEmpathySparkles(18, '253, 224, 138');
      },
      triggerSilenceRipple: function () {
        ripples.push({ age: 0, dur: 2.6, color: '165, 180, 252' });
        setTimeout(function () {
          if (!disposed) ripples.push({ age: 0, dur: 2.4, color: '94, 234, 212' });
        }, 480);
        spawnEmpathySparkles(12, '94, 234, 212');
      },
      triggerEmpathyBurst: function () {
        warmthSurge = 1.0;
        spawnEmpathySparkles(26, '251, 182, 206');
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
          if (emoKey === 'ANGRY' || emoKey === 'SHOCK') tensionPulse = 0.85;
          if (emoKey === 'PEACEFUL') spawnEmpathySparkles(22, '110, 231, 183');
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
    version: '2027.52-clean-atmosphere',
    mount: mount,
    EMOTION_AURA: EMOTION_AURA
  };
})(typeof window !== 'undefined' ? window : globalThis);
