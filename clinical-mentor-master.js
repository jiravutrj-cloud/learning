// ... existing code ...
 *
 * Project: organ cloud 2.0 — Nong Nam AI Ultra 8.0 (Living 3D Clinical Co-Pilot)
 * File   : clinical-mentor-master.js (v2027.340 • True 3D Spin, Fullscreen Water Spray & Free-Roaming)
 * Export : window.RJCLOUD_MENTOR_MASTER (aliases: RJMentorMaster, ClinicalMentorMaster)
 *
 * Ultra 8.0 + 3D Living Companion Upgrade:
 *   1. True 3D Soft-Body Orb (Yaw/Pitch/Roll 360° spin, somersault flip, 3D Z-sorted
 *      bubbles, 3D curved eye projection that wraps around the crystal sphere & FFT morph).
 *   2. Fullscreen Water FX Stage (`#rjmFxStage` pointer-events:none): arcing water jets
 *      sprayed across the screen, sliding glass splash droplets, and roaming trail ripples.
 *   3. Autonomous Free-Roaming + Fling & Bounce Physics: bouncy hops, smooth liquid glides,
 *      edge-only etiquette in 3D Skill Lab, auto-pause during exams/chat, & 1-click toggle.
 *   4. All Ultra 8.0 capabilities intact (Live Voice 24kHz, Rich Clinical Cards, 3-Q Quiz,
 *      Multi-Turn Context Memory, 100% Female Thai Persona & Worker Fast-Track routing).
 * ============================================================================
 */
(function (global) {
  'use strict';

  if (global.__RJ_AI_MASTER_SLIME_V340) return;
  global.__RJ_AI_MASTER_SLIME_V340 = true;
  global.__RJ_AI_MASTER_SLIME_V330 = true;
  global.__RJ_AI_MASTER_SLIME_V273 = true;
  global.__RJ_AI_MASTER_SLIME_V272 = true;

  var VERSION = '2027.340-nong-nam-3d-living-companion';
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var POS_STORAGE_KEY = 'rjcloud_slime_pos_v1';
  var ROAM_STORAGE_KEY = 'rjcloud_slime_roam_v1';
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
  var HOST_SIZE = 132;
  var NODE_COUNT = 24;
// ... existing code ...
    blush: 0,
    mitosisActive: false,
    mitosisPhase: 0,
    mitosisProgress: 0,
    blinkTimer: 0,
    blinking: false,
    sleepBubblePhase: 0,
    fftLow: 0,
    fftMid: 0,
    fftHigh: 0,
    fftEnergy: 0,
    // 3D Living Companion Kinematics, Water Spray & Autonomous Roaming
    roamEnabled: true,
    roamMode: 'idle', // 'idle' | 'hop' | 'glide' | 'fling'
    roamTargetX: 12,
    roamTargetY: 420,
    roamWaitUntil: 0,
    vx: 0,
    vy: 0,
    facingDir: 1,
    yaw3d: 0,
    targetYaw3d: 0,
    pitch3d: 0,
    targetPitch3d: 0,
    roll3d: 0,
    spinYawVel: 0,
    flipPitchVel: 0,
    sprayUntil: 0,
    sprayDirX: 1,
    sprayDirY: -0.95,
    sprayEmitAccum: 0,
    trickCycle: 0,
    dragSamples: [],
    calcSex: 'male',
// ... existing code ...
  var nodes = [];
  for (var ni = 0; ni < NODE_COUNT; ni++) nodes.push({ rOff: 0, rVel: 0 });

  var internalBubbles = [];
  for (var bi = 0; bi < 12; bi++) {
    var bTheta = Math.random() * Math.PI * 2;
    var bRad = 0.25 + Math.random() * 0.56;
    internalBubbles.push({
      x3: Math.cos(bTheta) * bRad,
      y3: (Math.random() - 0.5) * 1.15,
      z3: Math.sin(bTheta) * bRad,
      r: 1.15 + Math.random() * 2.35,
      spd: 0.24 + Math.random() * 0.36,
      wob: Math.random() * Math.PI * 2
    });
  }

  var sparkles = [];
// ... existing code ...
  var waterBeads = [];
  var floorRipples = [];
  var worldJets = [];
  var screenDrops = [];
  var worldRipples = [];
  var fxHadParticles = false;
  var dripPhase = 0;
// ... existing code ...
  function playSageChimeSfx() {
    try {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var t0 = ctx.currentTime + 0.005;
      [880, 1318.5].forEach(function (hz, idx) {
        var osc = ctx.createOscillator(), g = ctx.createGain();
        var st = t0 + idx * 0.055;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(hz, st);
        g.gain.setValueAtTime(0.0001, st);
        g.gain.linearRampToValueAtTime(0.016, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.28);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(st); osc.stop(st + 0.30);
      });
    } catch (_) {}
  }

  function playWaterSpraySfx() {
    try {
      var ctx = getSfxCtx();
      if (!ctx) return;
      var len = Math.floor(ctx.sampleRate * 0.34);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
      }
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1250, ctx.currentTime);
      bp.frequency.exponentialRampToValueAtTime(3400, ctx.currentTime + 0.28);
      bp.Q.value = 1.6;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.032, ctx.currentTime + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.34);
      src.connect(bp); bp.connect(g); g.connect(ctx.destination);
      src.start();
    } catch (_) {}
  }

  // Real-Time WebAudio FFT Binding for 3D Liquid Surface Morphing
// ... existing code ...
  function injectStyles() {
    var old = document.getElementById('rjmUltraSlimeStyles');
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var css = [
      '#rjmFxStage{position:fixed;inset:0;width:100vw;height:100vh;z-index:146;pointer-events:none;background:transparent;display:block;}',
      '#rjmFab{position:fixed;left:10px;top:auto;width:' + HOST_SIZE + 'px;height:' + HOST_SIZE + 'px;padding:0;margin:0;border:none;background:transparent;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;z-index:148;display:flex;align-items:center;justify-content:center;outline:none;transition:transform 0.34s cubic-bezier(0.22,1,0.36,1);}',
      '#rjmFab:active{cursor:grabbing;}',
// ... existing code ...
      '#rjmMiniToast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,14px);z-index:210;padding:8px 16px;border-radius:9999px;background:rgba(15,23,42,0.92);color:#e0f2fe;font-size:12px;font-weight:600;box-shadow:0 12px 28px rgba(0,0,0,0.4);opacity:0;pointer-events:none;transition:all 0.22s ease;}',
      '#rjmMiniToast.is-show{opacity:1;transform:translate(-50%,0);}',
      '@media print{#rjmFxStage,#rjmFab,#rjmWhisper,#rjmLiquidChat,#rjmEdgeAura,#rjmMiniToast{display:none !important;}}'
    ].join('');

    var st = document.createElement('style');
// ... existing code ...
  function triggerLiquidMitosis() {
    if (state.mitosisActive) return;
    state.mitosisActive = true;
    state.mitosisPhase = 0;
    state.mood = 'mitosis';
    emitFloorRipple(1.0);
    impulseWaterSurface(7.8, 11, false);
    playVortexSfx();
  }

  // True 3D Euler Rotation Helper (Yaw Y -> Pitch X -> Roll Z)
  function rotatePoint3D(x, y, z, yaw, pitch, roll) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var x1 = x * cy + z * sy;
    var z1 = -x * sy + z * cy;
    var cp = Math.cos(pitch), sp = Math.sin(pitch);
    var y2 = y * cp - z1 * sp;
    var z2 = y * sp + z1 * cp;
    var cr = Math.cos(roll), sr = Math.sin(roll);
    return {
      x: x1 * cr - y2 * sr,
      y: x1 * sr + y2 * cr,
      z: z2
    };
  }

  function spawnWorldRipple(wx, wy, maxR) {
    if (worldRipples.length > 18) worldRipples.shift();
    worldRipples.push({ x: wx, y: wy, life: 0, maxR: maxR || 34 });
  }

  function spawnScreenSplash(wx, wy, count) {
    var n = Math.min(10, count || 4);
    for (var i = 0; i < n; i++) {
      if (screenDrops.length > 36) screenDrops.shift();
      screenDrops.push({
        x: wx + (Math.random() - 0.5) * 44,
        y: wy + (Math.random() - 0.5) * 44,
        r: 2.2 + Math.random() * 4.2,
        vy: 6 + Math.random() * 14,
        life: 1.0
      });
    }
  }

  function emitWaterJetDrops(count) {
    var vp = getSafeViewport();
    var originX = state.posX + HOST_SIZE * 0.5 + state.sprayDirX * 14;
    var originY = state.posY + HOST_SIZE * 0.44 - state.hopY * 8;
    for (var i = 0; i < (count || 3); i++) {
      if (worldJets.length > 120) worldJets.shift();
      var spreadX = (Math.random() - 0.5) * 95;
      var spreadY = (Math.random() - 0.5) * 65;
      var speed = 330 + Math.random() * 210;
      worldJets.push({
        x: Math.max(vp.offX + 4, Math.min(vp.offX + vp.vw - 4, originX)),
        y: Math.max(vp.offY + 4, Math.min(vp.offY + vp.vh - 4, originY)),
        vx: state.sprayDirX * speed + spreadX,
        vy: state.sprayDirY * speed + spreadY,
        r: 2.2 + Math.random() * 3.8,
        life: 1.0,
        sparkle: Math.random() < 0.25
      });
    }
  }

  function triggerWaterSpray(customDirX) {
    var vp = getSafeViewport();
    var centerX = state.posX + HOST_SIZE * 0.5;
    var autoDir = centerX > (vp.offX + vp.vw * 0.5) ? -1 : 1;
    state.sprayDirX = typeof customDirX === 'number' ? (customDirX >= 0 ? 1 : -1) : autoDir;
    state.facingDir = state.sprayDirX;
    state.sprayDirY = -0.92 - Math.random() * 0.28;
    state.sprayUntil = performance.now() + 950;
    state.targetYaw3d = state.sprayDirX * 0.56;
    state.targetPitch3d = 0.34;
    state.mood = 'excited';
    impulseWaterSurface(7.4, 8, false);
    spawnWorldRipple(centerX, state.posY + HOST_SIZE * 0.80, 44);
    emitWaterJetDrops(10);
    playWaterSpraySfx();
    playWaterBloop(1.24);
  }

  function trigger3DSpin(kind) {
    state.mood = 'excited';
    if (kind === 'somersault') {
      state.flipPitchVel = 15.5;
      state.hopVel = 6.2;
    } else {
      state.spinYawVel = (state.facingDir >= 0 ? 1 : -1) * 16.5;
      state.hopVel = 5.4;
    }
    impulseWaterSurface(8.6, 11, false);
    emitFloorRipple(0.95);
    spawnWorldRipple(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.80, 48);
    playVortexSfx();
  }

  function loadRoamPref() {
    try {
      var saved = localStorage.getItem(ROAM_STORAGE_KEY);
      if (saved === '0' || saved === 'false') { state.roamEnabled = false; return; }
      if (saved === '1' || saved === 'true') { state.roamEnabled = true; return; }
    } catch (_) {}
    state.roamEnabled = true;
  }

  function setRoam(enabled, notify) {
    state.roamEnabled = Boolean(enabled);
    if (!state.roamEnabled) {
      state.roamMode = 'idle';
      state.vx = 0; state.vy = 0;
    } else {
      state.roamWaitUntil = performance.now() + 900;
    }
    try { localStorage.setItem(ROAM_STORAGE_KEY, state.roamEnabled ? '1' : '0'); } catch (_) {}
    if (notify) {
      var isEn = state.lang === 'en';
      showMiniToast(state.roamEnabled
        ? (isEn ? '🐾 Nong Nam 3D Free-Roaming ON!' : '🐾 เปิดโหมดน้องน้ำ 3D วิ่งเล่นอิสระแล้วค่ะ!')
        : (isEn ? '📌 Nong Nam will stay calmly in place.' : '📌 ให้น้องน้ำอยู่นิ่งๆ เรียบร้อยแล้วค่ะ'));
    }
    if (state.open) renderLiquidChat();
  }

  function getRoamPolicy() {
    if (!state.roamEnabled || state.open || state.dragging || state.speaking || state.listening || state.busy || state.liveVoiceMode) {
      return 'paused';
    }
    var liveCtx = getLiveAppContext();
    if (liveCtx.screen === 'pretest' || liveCtx.screen === 'posttest') return 'paused';
    if (liveCtx.inSkillLab) return 'edge';
    return 'free';
  }

  function renderFullscreenFx(sec, dt) {
    var cv = document.getElementById('rjmFxStage');
    if (!cv) return;
    var hasAny = worldJets.length > 0 || screenDrops.length > 0 || worldRipples.length > 0;
    if (!hasAny && !fxHadParticles) return;

    var vp = getSafeViewport();
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    var w = Math.max(240, global.innerWidth || vp.vw);
    var h = Math.max(240, global.innerHeight || vp.vh);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!hasAny) {
      fxHadParticles = false;
      return;
    }
    fxHadParticles = true;
    var dark = isDarkTheme();

    // 1. Expanding Water Trail Ripples across the viewport
    for (var ri = worldRipples.length - 1; ri >= 0; ri--) {
      var rp = worldRipples[ri];
      rp.life += dt * 1.25;
      if (rp.life >= 1.0) { worldRipples.splice(ri, 1); continue; }
      var rad = 10 + rp.life * rp.maxR;
      ctx.save();
      ctx.strokeStyle = dark ? '#38bdf8' : '#0284c7';
      ctx.globalAlpha = (1 - rp.life) * 0.42;
      ctx.lineWidth = 1.7 * (1 - rp.life * 0.4);
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rad, rad * 0.30, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Arcing Playful Water Jets sprayed from Nong Nam 3D
    for (var ji = worldJets.length - 1; ji >= 0; ji--) {
      var jt = worldJets[ji];
      var prevX = jt.x, prevY = jt.y;
      jt.vy += 680 * dt;
      jt.vx *= 0.992;
      jt.x += jt.vx * dt;
      jt.y += jt.vy * dt;
      jt.life -= dt * 0.72;

      if (jt.x <= 6 || jt.x >= w - 6 || jt.y >= h - 6) {
        if (Math.random() < 0.42) spawnScreenSplash(Math.max(8, Math.min(w - 8, jt.x)), Math.max(8, Math.min(h - 8, jt.y)), 1);
        worldJets.splice(ji, 1);
        continue;
      }
      if (jt.life <= 0) { worldJets.splice(ji, 1); continue; }

      ctx.save();
      ctx.globalAlpha = Math.min(0.92, jt.life * 1.15);
      // Motion-stretched glistening water streak
      ctx.strokeStyle = dark ? 'rgba(125, 211, 252, 0.86)' : 'rgba(14, 165, 233, 0.76)';
      ctx.lineWidth = Math.max(1.4, jt.r * 1.15 * jt.life);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(jt.x, jt.y);
      ctx.stroke();

      ctx.fillStyle = '#e0f2fe';
      ctx.beginPath();
      ctx.arc(jt.x, jt.y, Math.max(1.2, jt.r * 0.65 * jt.life), 0, Math.PI * 2);
      ctx.fill();
      if (jt.sparkle) {
        drawDiamondStar(ctx, jt.x, jt.y, jt.r * 1.3 * jt.life, '#ffffff', jt.life * 0.85);
      }
      ctx.restore();
    }

    // 3. Translucent Screen Droplets sliding gently down the glass
    for (var di = screenDrops.length - 1; di >= 0; di--) {
      var sd = screenDrops[di];
      sd.y += sd.vy * dt;
      sd.life -= dt * 0.42;
      if (sd.life <= 0 || sd.y > h + 10) { screenDrops.splice(di, 1); continue; }
      ctx.save();
      ctx.globalAlpha = sd.life * 0.68;
      var dg = ctx.createRadialGradient(sd.x - sd.r * 0.3, sd.y - sd.r * 0.3, 0.5, sd.x, sd.y, sd.r);
      dg.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      dg.addColorStop(0.55, 'rgba(56, 189, 248, 0.52)');
      dg.addColorStop(1, 'rgba(2, 132, 199, 0.16)');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.ellipse(sd.x, sd.y, sd.r * 0.86, sd.r * 1.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();
    }
  }
// ... existing code ...
    // 5. Compute 24-Node Soft-Body Silhouette with Real-Time FFT Audio Harmonics & 3D Ear Projections
    var isSpraying = performance.now() < state.sprayUntil;
    var coreScale = (1.0 - state.mitosisProgress * 0.56) * (isSpraying ? 1.05 : 1.0);
    var meltX = 1.0 + state.meltAmount * 0.50;
    var meltY = 1.0 - state.meltAmount * 0.54;
    var fftBreath = state.fftLow * 0.095;
    var sqX = (1.0 + Math.sin(sec * 2.5) * 0.042 + state.squish * 0.15 + fftBreath) * meltX * coreScale;
    var sqY = (1.0 - Math.sin(sec * 2.5) * 0.042 - state.squish * 0.15 - fftBreath * 0.5) * meltY * coreScale;

    var pts = [];
    var lookAng = Math.atan2(state.lookY, state.lookX);
    var lookMag = Math.min(1, Math.hypot(state.lookX, state.lookY));
    var moveX = state.dragging ? state.moveVelX : state.vx * 0.05;
    var moveY = state.dragging ? state.moveVelY : state.vy * 0.05;
    var dragAng = Math.atan2(-moveY, -moveX);
    var dragMag = Math.min(18, Math.hypot(moveX, moveY));

    // Project 3D Liquid Ear & Droplet Crest so silhouette subtly rotates in 360°
    var ear3D = rotatePoint3D(0.88, -0.58, 0.14, state.yaw3d, state.pitch3d, state.roll3d);
    var earAng = Math.atan2(ear3D.y, ear3D.x);
    var earVis = Math.max(0.25, Math.min(1.15, 0.78 + ear3D.z * 0.35));

    for (var i = 0; i < NODE_COUNT; i++) {
      var a = (i / NODE_COUNT) * Math.PI * 2;
      var cosA = Math.cos(a), sinA = Math.sin(a);
      var rx = baseR * (1.13 + (sinA > 0 ? sinA * 0.14 : 0)) * sqX;
      var ry = baseR * (0.95 + (sinA < 0 ? Math.abs(sinA) * 0.08 : 0)) * sqY;

      var earDiff = Math.atan2(Math.sin(a - earAng), Math.cos(a - earAng));
      var earBump = Math.exp(-(earDiff * earDiff) / 0.12) * (1 - state.meltAmount * 0.85) * earVis *
        (baseR * (0.30 + Math.sin(sec * 3.4) * 0.07 + (activeMood === 'excited' || activeMood === 'love' || isSpraying ? 0.13 : 0))) * coreScale;

      var dripDiff = Math.atan2(Math.sin(a - (earAng + Math.PI * 0.85)), Math.cos(a - (earAng + Math.PI * 0.85)));
      var dripBump = Math.exp(-(dripDiff * dripDiff) / 0.14) * baseR * (0.11 + Math.sin(sec * 2.1) * 0.04) * coreScale;

      var ptrPull = 0;
      if (state.hovering || lookMag > 0.2) {
        var pDiff = Math.atan2(Math.sin(a - lookAng), Math.cos(a - lookAng));
        ptrPull = Math.exp(-(pDiff * pDiff) / 0.24) * baseR * (state.hovering ? 0.16 : 0.06 * lookMag) * coreScale;
      }

      var dragTail = 0;
      if (dragMag > 1.2) {
        var dDiff = Math.atan2(Math.sin(a - dragAng), Math.cos(a - dragAng));
        dragTail = Math.exp(-(dDiff * dDiff) / 0.28) * (dragMag * 0.62);
      }

      // Multi-band FFT liquid surface ripple
      var baseWaveAmp = activeMood === 'speaking' || state.listening || isSpraying ? (0.044 + state.fftMid * 0.11) : (activeMood === 'thinking' ? 0.068 : 0.030);
      var surfWave = (
        Math.sin(a * 3.0 + sec * 4.6) * (0.58 + state.fftLow * 0.6) +
        Math.cos(a * 5.0 - sec * 3.4) * (0.32 + state.fftMid * 0.7) +
        Math.sin(a * 7.0 + sec * 8.2) * (state.fftHigh * 0.45)
      ) * baseR * baseWaveAmp * coreScale;

      pts.push({
        x: cx + cosA * (rx + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08),
        y: cy + sinA * (ry + earBump + dripBump + ptrPull + dragTail + surfWave + nodes[i].rOff * baseR * 0.08)
      });
    }

    // 6. 3D Liquid-Crystal Body with Multi-Layer Glass Refraction & 3D Depth Shading
    ctx.save();
    if (Math.abs(state.spinAngle) > 0.005) {
      ctx.translate(cx, cy); ctx.rotate(state.spinAngle); ctx.translate(-cx, -cy);
    }

    // Draw back-hemisphere 3D floating water-ear bead when rotated behind sphere
    if (ear3D.z < -0.15 && state.meltAmount < 0.5) {
      var backEarX = cx + ear3D.x * baseR * 1.15 * coreScale;
      var backEarY = cy + ear3D.y * baseR * 0.96 * coreScale;
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(backEarX, backEarY, baseR * 0.17 * coreScale, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Outer ambient chromatic halo
    ctx.save();
    ctx.shadowColor = dark ? 'rgba(56, 189, 248, 0.85)' : 'rgba(2, 132, 199, 0.48)';
    ctx.shadowBlur = dark ? 26 : 18;
    drawSmoothClosedContour(ctx, pts);

    var lightShiftX = Math.sin(state.yaw3d) * baseR * 0.10;
    var lightShiftY = -Math.sin(state.pitch3d) * baseR * 0.08;
    var bodyGrad = ctx.createRadialGradient(
      cx - baseR * 0.28 + lightShiftX, cy - baseR * 0.36 + lightShiftY, baseR * 0.06,
      cx + baseR * 0.08, cy + baseR * 0.16, baseR * 1.52 * coreScale
    );
    if (state.open && state.tab === 'quiz') {
      bodyGrad.addColorStop(0.00, 'rgba(248, 254, 255, 0.98)');
      bodyGrad.addColorStop(0.28, 'rgba(125, 211, 252, 0.92)');
      bodyGrad.addColorStop(0.66, 'rgba(14, 165, 233, 0.86)');
      bodyGrad.addColorStop(1.00, 'rgba(13, 148, 136, 0.92)');
    } else {
      bodyGrad.addColorStop(0.00, 'rgba(244, 254, 255, 0.98)');
      bodyGrad.addColorStop(0.24, 'rgba(147, 224, 255, 0.90)');
      bodyGrad.addColorStop(0.60, 'rgba(14, 165, 233, 0.84)');
      bodyGrad.addColorStop(0.86, 'rgba(3, 105, 161, 0.90)');
      bodyGrad.addColorStop(1.00, 'rgba(12, 74, 110, 0.94)');
    }
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.restore();

    // 7. Clipped 3D Interior: Z-Sorted 3D Bubbles + Parallax Bio-Core + Caustic Lens
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    ctx.clip();

    // Compute rotated 3D positions for internal bubbles (true 3D spin inside the glass orb!)
    var rotBubbles = [];
    for (var b = 0; b < internalBubbles.length; b++) {
      var bub = internalBubbles[b];
      bub.y3 -= bub.spd * dt * (activeMood === 'thinking' || activeMood === 'speaking' || state.listening || isSpraying ? 2.2 : 1.0);
      if (bub.y3 < -0.92) {
        bub.y3 = 0.92;
        var rt = Math.random() * Math.PI * 2, rr = 0.25 + Math.random() * 0.56;
        bub.x3 = Math.cos(rt) * rr; bub.z3 = Math.sin(rt) * rr;
      }
      var rb = rotatePoint3D(
        bub.x3 + Math.sin(sec * 2.1 + bub.wob) * 0.06,
        bub.y3,
        bub.z3 + Math.cos(sec * 1.9 + bub.wob) * 0.06,
        state.yaw3d, state.pitch3d, state.roll3d
      );
      rotBubbles.push({ x: rb.x, y: rb.y, z: rb.z, r: bub.r });
    }
    rotBubbles.sort(function (a1, a2) { return a1.z - a2.z; });

    var drawBubbleItem = function (rbItem) {
      var persp = 1.0 + rbItem.z * 0.26;
      var bx = cx + rbItem.x * baseR * 0.84 * meltX * coreScale;
      var by = cy + rbItem.y * baseR * 0.72 * meltY * coreScale;
      var depthAlpha = Math.max(0.18, Math.min(0.95, 0.56 + rbItem.z * 0.42));
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + depthAlpha.toFixed(2) + ')';
      ctx.fillStyle = 'rgba(224, 249, 255, ' + (depthAlpha * 0.42).toFixed(2) + ')';
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(bx, by, Math.max(0.8, rbItem.r * persp * coreScale), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };

    // 7a. Back-hemisphere 3D bubbles (behind inner bio-core)
    for (var bBack = 0; bBack < rotBubbles.length; bBack++) {
      if (rotBubbles[bBack].z < 0) drawBubbleItem(rotBubbles[bBack]);
    }

    // 7b. Parallax Inner 3D Bio-Core
    var core3D = rotatePoint3D(0, 0.14, -0.18, state.yaw3d, state.pitch3d, state.roll3d);
    var coreX = cx + core3D.x * baseR * 0.45 - state.lookX * baseR * 0.10;
    var coreY = cy + core3D.y * baseR * 0.45 - state.lookY * baseR * 0.08;
    var isMedCore = state.open && (state.tab === 'tools' || state.tab === 'cit');
    var coreRad = baseR * (0.72 + state.fftEnergy * 0.26) * coreScale;
    var innerGrad = ctx.createRadialGradient(coreX, coreY, baseR * 0.05, coreX, coreY, coreRad);
    if (isMedCore) {
      innerGrad.addColorStop(0, 'rgba(45, 212, 191, 0.72)');
      innerGrad.addColorStop(0.55, 'rgba(14, 165, 233, 0.36)');
      innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    } else if (state.liveVoiceMode || state.speaking || state.listening || isSpraying) {
      innerGrad.addColorStop(0, 'rgba(103, 232, 249, 0.82)');
      innerGrad.addColorStop(0.50, 'rgba(56, 189, 248, 0.44)');
      innerGrad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    } else {
      innerGrad.addColorStop(0, 'rgba(56, 189, 248, 0.48)');
      innerGrad.addColorStop(0.55, 'rgba(37, 99, 235, 0.34)');
      innerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    }
    ctx.fillStyle = innerGrad;
    ctx.beginPath(); ctx.ellipse(coreX, coreY, coreRad * meltX, coreRad * 0.80 * meltY, 0, 0, Math.PI * 2); ctx.fill();

    // 7c. Contextual Live Mini ECG Pulse in ER/ICU or CIT tab
    if (isMedCore && state.mitosisProgress < 0.3) {
      ctx.save();
      ctx.strokeStyle = 'rgba(204, 251, 241, 0.88)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      var ecgY = cy + baseR * 0.32;
      for (var ex = -baseR * 0.75; ex <= baseR * 0.75; ex += 2) {
        var u = ((ex / (baseR * 1.5)) + sec * 0.85) % 1.0;
        if (u < 0) u += 1.0;
        var spike = 0;
        if (u > 0.42 && u < 0.46) spike = -5.5;
        else if (u >= 0.46 && u < 0.50) spike = 3.2;
        else if (u >= 0.54 && u < 0.62) spike = -1.8;
        if (ex === -baseR * 0.75) ctx.moveTo(cx + ex, ecgY + spike);
        else ctx.lineTo(cx + ex, ecgY + spike);
      }
      ctx.stroke();
      ctx.restore();
    }

    // 7d. Lower Refracted Glass Caustic Crescent
    var caustX = cx + Math.sin(sec * 1.9 + state.yaw3d) * baseR * 0.24;
    var caustY = cy + baseR * 0.46 * meltY;
    var cGrad = ctx.createRadialGradient(caustX, caustY, 1, caustX, caustY, baseR * 0.72 * coreScale);
    cGrad.addColorStop(0.0, 'rgba(236, 254, 255, 0.78)');
    cGrad.addColorStop(0.45, 'rgba(125, 211, 252, 0.34)');
    cGrad.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath(); ctx.ellipse(caustX, caustY, baseR * 0.72 * meltX * coreScale, baseR * 0.24 * coreScale, 0, 0, Math.PI * 2); ctx.fill();

    // 7e. Front-hemisphere 3D bubbles (in front of inner bio-core)
    for (var bFront = 0; bFront < rotBubbles.length; bFront++) {
      if (rotBubbles[bFront].z >= 0) drawBubbleItem(rotBubbles[bFront]);
    }

    // 7f. Dual Specular Glass Highlights
    var specGrad = ctx.createLinearGradient(cx - baseR * 0.4, cy - baseR * 0.65, cx + baseR * 0.3, cy - baseR * 0.15);
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
    specGrad.addColorStop(0.6, 'rgba(240, 253, 255, 0.42)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.ellipse(cx - baseR * 0.20 * meltX * coreScale, cy - baseR * 0.44 * meltY * coreScale, baseR * 0.42 * coreScale, baseR * 0.18 * meltY * coreScale, -0.32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.ellipse(cx + baseR * 0.28 * meltX * coreScale, cy - baseR * 0.46 * meltY * coreScale, baseR * 0.22 * coreScale, baseR * 0.095 * meltY * coreScale, 0.36, 0, Math.PI * 2);
    ctx.fill();

    if (state.meltAmount < 0.5 && ear3D.z >= -0.1) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.beginPath();
      ctx.ellipse(cx + ear3D.x * baseR * 1.06 * coreScale, cy + ear3D.y * baseR * 0.86 * coreScale, baseR * 0.09 * coreScale, baseR * 0.055 * coreScale, -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 8. Prismatic Chromatic Dispersion Rim Outline (3D Glass Edge)
    ctx.save();
    drawSmoothClosedContour(ctx, pts);
    var prismGrad = ctx.createLinearGradient(
      cx + Math.cos(sec * 0.9 + state.yaw3d) * baseR, cy + Math.sin(sec * 0.9 + state.pitch3d) * baseR,
      cx - Math.cos(sec * 0.9 + state.yaw3d) * baseR, cy - Math.sin(sec * 0.9 + state.pitch3d) * baseR
    );
    prismGrad.addColorStop(0.00, 'rgba(255, 255, 255, 0.98)');
    prismGrad.addColorStop(0.35, 'rgba(125, 211, 252, 0.92)');
    prismGrad.addColorStop(0.68, 'rgba(45, 212, 191, 0.88)');
    prismGrad.addColorStop(1.00, 'rgba(196, 181, 253, 0.85)');
    ctx.strokeStyle = prismGrad;
    ctx.lineWidth = 2.1;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.35)';
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.restore();

    // 9. True 3D Projected Face (Eyes, Blush & Cute Water-Spray Pout wrap around 3D orb!)
    var faceCenter3D = rotatePoint3D(0, -0.02, 0.92, state.yaw3d, state.pitch3d, state.roll3d);
    if (state.mitosisProgress < 0.55 && faceCenter3D.z > 0.06) {
      var faceDepthAlpha = Math.min(1.0, (faceCenter3D.z - 0.06) / 0.34);
      var faceAlpha = (1.0 - (state.mitosisProgress / 0.55)) * faceDepthAlpha;
      var leftEye3D = rotatePoint3D(-0.36, -0.04, 0.88, state.yaw3d, state.pitch3d, state.roll3d);
      var rightEye3D = rotatePoint3D(0.36, -0.04, 0.88, state.yaw3d, state.pitch3d, state.roll3d);
      var mouth3D = rotatePoint3D(0, 0.22, 0.90, state.yaw3d, state.pitch3d, state.roll3d);

      var projX = function (p) { return cx + p.x * baseR * 0.96 * meltX * coreScale; };
      var projY = function (p) { return cy + p.y * baseR * 0.84 * meltY * coreScale; };
      var faceTiltRad = Math.atan2(projY(rightEye3D) - projY(leftEye3D), Math.max(0.01, projX(rightEye3D) - projX(leftEye3D)));

      ctx.save();
      ctx.globalAlpha = faceAlpha;

      // Soft Blush projected onto 3D cheeks
      if (state.blush > 0.02 || activeMood === 'love' || state.liveVoiceMode || isSpraying) {
        var blAlpha = Math.max(state.blush, activeMood === 'love' ? 0.65 : (isSpraying || state.liveVoiceMode ? 0.40 : 0));
        ctx.fillStyle = 'rgba(251, 113, 133, ' + (blAlpha * 0.52).toFixed(2) + ')';
        [-0.48, 0.48].forEach(function (bx3) {
          var bp = rotatePoint3D(bx3, 0.14, 0.80, state.yaw3d, state.pitch3d, state.roll3d);
          if (bp.z <= 0.04) return;
          ctx.beginPath();
          ctx.ellipse(projX(bp), projY(bp), baseR * 0.12 * Math.max(0.35, bp.z) * coreScale, baseR * 0.068 * coreScale, faceTiltRad, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.strokeStyle = 'rgba(7, 25, 58, 0.90)';
      ctx.fillStyle = 'rgba(7, 25, 58, 0.88)';
      ctx.lineWidth = Math.max(1.6, baseR * 0.072 * coreScale);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      var eyeSpecs = [
        { p: leftEye3D, sd: -1 },
        { p: rightEye3D, sd: 1 }
      ];

      for (var ei = 0; ei < eyeSpecs.length; ei++) {
        var ep = eyeSpecs[ei].p;
        var sd = eyeSpecs[ei].sd;
        if (ep.z < 0.05) continue;
        var ex = projX(ep), ey = projY(ep);
        var foreshortenX = Math.max(0.34, Math.min(1.05, ep.z));
        var eyeAlpha = Math.min(1.0, (ep.z - 0.05) / 0.28);

        ctx.save();
        ctx.globalAlpha = faceAlpha * eyeAlpha;
        ctx.translate(ex, ey);
        ctx.rotate(faceTiltRad);
        ctx.scale(foreshortenX, 1.0);

        if (activeMood === 'thinking') {
          ctx.beginPath(); ctx.moveTo(-baseR * 0.14, 0); ctx.lineTo(baseR * 0.14, sd * -baseR * 0.02); ctx.stroke();
        } else if (activeMood === 'excited' || activeMood === 'love' || isSpraying) {
          ctx.beginPath();
          if (sd < 0) {
            ctx.moveTo(-baseR * 0.11, -baseR * 0.09); ctx.lineTo(baseR * 0.09, 0); ctx.lineTo(-baseR * 0.11, baseR * 0.09);
          } else {
            ctx.moveTo(baseR * 0.11, -baseR * 0.09); ctx.lineTo(-baseR * 0.09, 0); ctx.lineTo(baseR * 0.11, baseR * 0.09);
          }
          ctx.stroke();
        } else if (activeMood === 'curious' || state.listening) {
          ctx.beginPath(); ctx.ellipse(0, 0, baseR * 0.09, state.blinking ? baseR * 0.015 : baseR * 0.118, 0, 0, Math.PI * 2); ctx.fill();
          if (!state.blinking) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath(); ctx.arc(-baseR * 0.028, -baseR * 0.04, baseR * 0.032, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = 'rgba(7, 25, 58, 0.88)';
          }
        } else if (activeMood === 'puddle_sleep') {
          ctx.beginPath(); ctx.moveTo(-baseR * 0.13, 0); ctx.quadraticCurveTo(0, baseR * 0.09, baseR * 0.13, 0); ctx.stroke();
        } else {
          var bend = state.blinking ? baseR * 0.02 : (baseR * (0.15 + state.fftMid * 0.05));
          ctx.beginPath(); ctx.moveTo(-baseR * 0.16, baseR * 0.04); ctx.quadraticCurveTo(0, -bend, baseR * 0.16, baseR * 0.04); ctx.stroke();
          ctx.lineWidth = Math.max(0.95, baseR * 0.038);
          ctx.beginPath(); ctx.moveTo(-sd * baseR * 0.09, baseR * 0.07); ctx.lineTo(-sd * baseR * 0.16, baseR * 0.12); ctx.stroke();
          ctx.lineWidth = Math.max(1.6, baseR * 0.072 * coreScale);
        }
        ctx.restore();
      }

      // Cute 'o' water spout mouth when spraying water jet!
      if (isSpraying && mouth3D.z > 0.12) {
        var mx = projX(mouth3D), my = projY(mouth3D);
        ctx.fillStyle = 'rgba(224, 249, 255, 0.92)';
        ctx.strokeStyle = 'rgba(7, 25, 58, 0.85)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(mx, my, baseR * 0.105 * coreScale, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }

      if (activeMood === 'puddle_sleep') {
        state.sleepBubblePhase = (state.sleepBubblePhase + dt * 0.55) % 1.0;
        var sbSc = state.sleepBubblePhase < 0.82 ? (0.35 + (state.sleepBubblePhase / 0.82) * 0.65) : 0;
        if (sbSc > 0) {
          var sbr = baseR * 0.21 * sbSc;
          ctx.fillStyle = 'rgba(224, 249, 255, 0.58)';
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
          ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.arc(projX(faceCenter3D) + baseR * 0.35, projY(faceCenter3D) - baseR * 0.10 - sbr * 0.8, sbr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
      ctx.restore();
    }
    ctx.restore();
// ... existing code ...
    try {
      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'callGeminiTTS', task: 'mentor_fast', fast: true, text: clean.slice(0, 520), voiceName: 'Sulafat' })
      });
      if (res.ok) {
// ... existing code ...
      var res = await fetch(getWorkerUrl(), {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'callGemini',
          task: 'mentor_fast',
          fast: true,
          thinkingLevel: 'minimal',
          prompt: promptWithMemory,
          contents: contentsPayload,
          systemInstruction: sysPrompt,
          maxOutputTokens: 440
        }),
        signal: ctrl ? ctrl.signal : undefined
      });
// ... existing code ...
    var topPillsHtml =
      '<div class="rjm-float-row" style="justify-content:space-between;flex-wrap:nowrap;">' +
        '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
          '<button id="rjmEnterLiveBtn" type="button" class="rjm-water-chip is-live-pill">🎙️ ' + (isEn ? 'Live' : 'คุยสด') + '</button>' +
          '<button type="button" data-rjm-tab="guide" class="rjm-water-chip ' + (state.tab === 'guide' ? 'is-active' : '') + '">🧭 ' + (isEn ? '10 Steps' : 'นำทาง') + '</button>' +
          '<button type="button" data-rjm-tab="mentor" class="rjm-water-chip ' + (state.tab === 'mentor' ? 'is-active' : '') + '">💧 ' + (isEn ? 'Ask AI' : 'ถาม AI') + '</button>' +
          '<button type="button" data-rjm-tab="quiz" class="rjm-water-chip ' + (state.tab === 'quiz' ? 'is-active' : '') + '">🎯 ' + (isEn ? 'Quiz' : 'ติว') + '</button>' +
          '<button type="button" data-rjm-tab="tools" class="rjm-water-chip ' + (state.tab === 'tools' ? 'is-active' : '') + '">🩺 ICU</button>' +
          '<button type="button" data-rjm-tab="cit" class="rjm-water-chip ' + (state.tab === 'cit' ? 'is-active' : '') + '">⏱️ CIT</button>' +
          '<button type="button" data-rjm-tab="sbar" class="rjm-water-chip ' + (state.tab === 'sbar' ? 'is-active' : '') + '">📞 SBAR</button>' +
        '</div>' +
        '<div style="display:flex;gap:4px;flex-shrink:0;">' +
          '<button id="rjmPlaySprayBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;" title="' + (isEn ? 'Playful Water Spray!' : 'พ่นน้ำเล่น!') + '">💦</button>' +
          '<button id="rjmPlaySpinBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;" title="' + (isEn ? '3D Somersault Spin!' : 'หมุนตัว 3 มิติ!') + '">🌀</button>' +
          '<button id="rjmRoamToggleBtn" type="button" class="rjm-water-chip ' + (state.roamEnabled ? 'is-active' : '') + '" style="min-height:28px;padding:0 8px;font-size:10px;" title="' + (isEn ? 'Toggle Free-Roaming across screen' : 'เปิด/ปิดโหมดน้องน้ำวิ่งเล่นอิสระทั่วจอ') + '">' + (state.roamEnabled ? (isEn ? '🐾 Free' : '🐾 อิสระ') : (isEn ? '📌 Stay' : '📌 นิ่ง')) + '</button>' +
          '<button id="rjmCloseBtn" type="button" class="rjm-water-chip" style="width:28px;min-height:28px;padding:0;" aria-label="ปิด">✕</button>' +
        '</div>' +
      '</div>';
// ... existing code ...
    host.querySelector('#rjmCloseBtn').addEventListener('click', close);
    var enterLive = host.querySelector('#rjmEnterLiveBtn');
    if (enterLive) enterLive.addEventListener('click', startLiveVoice);
    var playSpray = host.querySelector('#rjmPlaySprayBtn');
    if (playSpray) playSpray.addEventListener('click', function () { triggerWaterSpray(); });
    var playSpin = host.querySelector('#rjmPlaySpinBtn');
    if (playSpin) playSpin.addEventListener('click', function () { trigger3DSpin(Math.random() < 0.5 ? 'somersault' : 'pirouette'); });
    var roamTog = host.querySelector('#rjmRoamToggleBtn');
    if (roamTog) roamTog.addEventListener('click', function () { setRoam(!state.roamEnabled, true); });
// ... existing code ...
  function ensureDom() {
    suppressLegacyMentorWidgets();

    if (!document.getElementById('rjmFxStage')) {
      var fxCv = document.createElement('canvas');
      fxCv.id = 'rjmFxStage';
      fxCv.setAttribute('aria-hidden', 'true');
      document.body.appendChild(fxCv);
    }
    if (!document.getElementById('rjmEdgeAura')) {
      var aura = document.createElement('div');
// ... existing code ...
    global.addEventListener('pointermove', function (ev) {
      if (state.dragging) {
        var vp = getSafeViewport();
        var clampedPtrX = Math.max(vp.offX, Math.min(vp.offX + vp.vw, ev.clientX));
        var clampedPtrY = Math.max(vp.offY, Math.min(vp.offY + vp.vh, ev.clientY));
        var nextPos = clampSlimePos(clampedPtrX - state.dragOffsetX, clampedPtrY - state.dragOffsetY);
        state.moveVelX = (nextPos.x - state.posX) * 0.9;
        state.moveVelY = (nextPos.y - state.posY) * 0.9;
        state.posX = nextPos.x; state.posY = nextPos.y;
        state.dragMoved = Math.hypot(clampedPtrX - state.dragStartX, clampedPtrY - state.dragStartY);
        var nowMs = performance.now();
        state.dragSamples.push({ x: nextPos.x, y: nextPos.y, t: nowMs });
        if (state.dragSamples.length > 6) state.dragSamples.shift();
        if (Math.abs(state.moveVelX) > 0.6) state.targetYaw3d = Math.max(-0.75, Math.min(0.75, state.moveVelX * 0.04));
        applySlimeAndFloatingPositions();
        return;
      }

      var sx = state.posX + HOST_SIZE * 0.5;
      var sy = state.posY + HOST_SIZE * 0.5;
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      var dist = Math.hypot(dx, dy);
      state.targetLookX = Math.max(-1, Math.min(1, dx / 220));
      state.targetLookY = Math.max(-1, Math.min(1, dy / 220));
      if (dist < 150 && !state.aiOverrideMood && state.mood === 'puddle_sleep') {
        state.mood = 'curious';
        impulseWaterSurface(5.2, 4, false);
      } else if (dist < 130 && !state.aiOverrideMood && state.mood === 'happy') {
        state.mood = 'curious';
      }
    }, { passive: true });
// ... existing code ...
    fab.addEventListener('pointerdown', function (ev) {
      state.dragging = true; state.dragMoved = 0;
      state.roamMode = 'idle'; state.vx = 0; state.vy = 0;
      state.dragSamples = [{ x: state.posX, y: state.posY, t: performance.now() }];
      state.dragStartX = ev.clientX; state.dragStartY = ev.clientY;
      state.dragOffsetX = ev.clientX - state.posX; state.dragOffsetY = ev.clientY - state.posY;
      state.mood = 'curious';
      try { fab.setPointerCapture(ev.pointerId); } catch (_) {}
    });

    function onRelease() {
      if (!state.dragging) return;
      state.dragging = false;
      var wasMoved = state.dragMoved > 10;
      enforceSlimeInBounds(true);

      if (wasMoved) {
        // Check flick velocity for playful Fling & Bounce physics!
        var samples = state.dragSamples || [];
        var flingVx = 0, flingVy = 0;
        if (samples.length >= 2) {
          var first = samples[0], last = samples[samples.length - 1];
          var dSec = Math.max(0.016, (last.t - first.t) * 0.001);
          flingVx = (last.x - first.x) / dSec;
          flingVy = (last.y - first.y) / dSec;
        }
        var flingSpeed = Math.hypot(flingVx, flingVy);
        if (flingSpeed > 260 && !state.open) {
          state.vx = Math.max(-920, Math.min(920, flingVx * 0.78));
          state.vy = Math.max(-920, Math.min(920, flingVy * 0.78));
          state.roamMode = 'fling';
          state.roamWaitUntil = performance.now() + 2600;
          state.spinYawVel = (state.vx >= 0 ? 1 : -1) * Math.min(18, flingSpeed * 0.02);
          impulseWaterSurface(8.8, 10, false);
          playWaterBloop(1.22);
        } else {
          saveSlimePosition();
          impulseWaterSurface(8.0, 9, false); emitFloorRipple(0.85); playWaterBloop(1.12);
        }
        return;
      }

      var now = Date.now();
      if (now - state.lastTapTs < 330) {
        state.lastTapTs = 0;
        var trick = state.trickCycle % 3;
        state.trickCycle += 1;
        if (trick === 0) triggerWaterSpray();
        else if (trick === 1) trigger3DSpin('somersault');
        else triggerLiquidMitosis();
        return;
      }
      state.lastTapTs = now;
      toggle();
    }
// ... existing code ...
  function startPhysicsLoop() {
    var prevTs = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden) return;
      var dt = Math.min(0.04, Math.max(0.001, (now - prevTs) * 0.001));
      prevTs = now;
      var sec = now * 0.001;
      var vp = getSafeViewport();

      // Continuous Water Spray Emission while spraying
      if (now < state.sprayUntil) {
        state.sprayEmitAccum += dt;
        if (state.sprayEmitAccum >= 0.042) {
          state.sprayEmitAccum = 0;
          emitWaterJetDrops(3);
        }
      }

      // Autonomous 3D Living Pet Free-Roaming & Fling-Bounce Physics
      var roamPolicy = getRoamPolicy();
      var posChanged = false;
      var minX = vp.offX + 10;
      var minY = vp.offY + 12;
      var maxX = Math.max(minX, vp.offX + vp.vw - HOST_SIZE - 10);
      var maxY = Math.max(minY, vp.offY + vp.vh - HOST_SIZE - 12);

      if (state.roamMode === 'fling' && !state.dragging && !state.open) {
        state.posX += state.vx * dt;
        state.posY += state.vy * dt;
        state.vx *= Math.pow(0.24, dt);
        state.vy *= Math.pow(0.24, dt);
        posChanged = true;

        var bounced = false;
        if (state.posX <= minX) { state.posX = minX; state.vx = Math.abs(state.vx) * 0.72; bounced = true; }
        else if (state.posX >= maxX) { state.posX = maxX; state.vx = -Math.abs(state.vx) * 0.72; bounced = true; }
        if (state.posY <= minY) { state.posY = minY; state.vy = Math.abs(state.vy) * 0.72; bounced = true; }
        else if (state.posY >= maxY) { state.posY = maxY; state.vy = -Math.abs(state.vy) * 0.72; bounced = true; }

        if (bounced) {
          impulseWaterSurface(9.0, 10, false);
          spawnScreenSplash(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.5, 5);
          state.spinYawVel = (state.vx >= 0 ? 1 : -1) * 14.0;
          playWaterBloop(1.16);
        }
        if (Math.hypot(state.vx, state.vy) < 18) {
          state.vx = 0; state.vy = 0;
          state.roamMode = 'idle';
          saveSlimePosition();
        }
      } else if (roamPolicy !== 'paused') {
        if (state.roamMode === 'idle') {
          if (now >= state.roamWaitUntil && !state.hovering && !state.mitosisActive && now >= state.sprayUntil) {
            var rollAct = Math.random();
            if (rollAct < 0.18) {
              // Playful spontaneous water spray!
              triggerWaterSpray();
              state.roamWaitUntil = now + 4800 + Math.random() * 4500;
            } else if (rollAct < 0.34) {
              // Playful spontaneous 3D spin / somersault!
              trigger3DSpin(Math.random() < 0.5 ? 'somersault' : 'pirouette');
              state.roamWaitUntil = now + 4200 + Math.random() * 4000;
            } else {
              // Pick a new destination across the screen (or polite bottom edge in Skill Lab)
              if (roamPolicy === 'edge') {
                state.roamTargetX = minX + Math.random() * Math.max(40, (maxX - minX) * 0.28);
                state.roamTargetY = maxY - Math.random() * Math.min(70, Math.max(10, (maxY - minY) * 0.14));
              } else {
                var goEdge = Math.random() < 0.55;
                state.roamTargetX = minX + Math.random() * Math.max(20, maxX - minX);
                state.roamTargetY = goEdge
                  ? (maxY - Math.random() * Math.min(130, Math.max(20, (maxY - minY) * 0.28)))
                  : (minY + 64 + Math.random() * Math.max(20, maxY - minY - 84));
              }
              state.roamMode = Math.random() < 0.58 ? 'hop' : 'glide';
              state.mood = 'happy';
            }
          }
        } else if (state.roamMode === 'hop' || state.roamMode === 'glide') {
          var dxT = state.roamTargetX - state.posX;
          var dyT = state.roamTargetY - state.posY;
          var distT = Math.hypot(dxT, dyT);
          if (distT < 14) {
            state.roamMode = 'idle';
            state.vx = 0; state.vy = 0;
            state.roamWaitUntil = now + 3800 + Math.random() * 5200;
            if (Math.random() < 0.35) triggerWaterSpray(state.facingDir);
          } else {
            var moveSpd = state.roamMode === 'hop' ? 105 : 138;
            var ux = dxT / distT, uy = dyT / distT;
            state.vx = ux * moveSpd;
            state.vy = uy * moveSpd;
            state.posX = Math.max(minX, Math.min(maxX, state.posX + state.vx * dt));
            state.posY = Math.max(minY, Math.min(maxY, state.posY + state.vy * dt));
            state.facingDir = state.vx >= 0 ? 1 : -1;
            state.targetYaw3d = state.facingDir * 0.58;
            state.targetPitch3d = Math.max(-0.30, Math.min(0.30, -uy * 0.35));
            posChanged = true;

            if (state.roamMode === 'hop' && state.hopY <= 0.01 && state.hopVel <= 0) {
              state.hopVel = 4.5;
              state.squishVel = -5.6;
              spawnWorldRipple(state.posX + HOST_SIZE * 0.5, state.posY + HOST_SIZE * 0.80, 30);
            } else if (state.roamMode === 'glide' && Math.random() < dt * 8.0) {
              if (worldJets.length < 100) {
                worldJets.push({
                  x: state.posX + HOST_SIZE * 0.5 - ux * 16,
                  y: state.posY + HOST_SIZE * 0.56 - uy * 12,
                  vx: -state.vx * 0.25 + (Math.random() - 0.5) * 30,
                  vy: -20 - Math.random() * 25,
                  r: 1.8 + Math.random() * 2.0,
                  life: 0.62,
                  sparkle: Math.random() < 0.35
                });
              }
            }
          }
        }
      } else if (state.roamMode !== 'idle') {
        state.roamMode = 'idle';
        state.vx = 0; state.vy = 0;
      }

      if (posChanged) {
        var fabEl = document.getElementById('rjmFab');
        if (fabEl) {
          fabEl.style.left = Math.round(state.posX) + 'px';
          fabEl.style.top = Math.round(state.posY) + 'px';
        }
      }

      if (!state.aiOverrideMood && !state.hovering && !state.dragging && !state.mitosisActive && !state.liveVoiceMode && now >= state.sprayUntil && sec >= state.nextAutoMoodAt) {
        var pool = ['happy', 'curious', 'puddle_sleep', 'excited', 'mitosis', 'happy'];
        var nextM = pool[Math.floor(Math.random() * pool.length)];
        state.nextAutoMoodAt = sec + 5.2 + Math.random() * 4.5;
        if (nextM === 'mitosis') triggerLiquidMitosis();
        else {
          state.mood = nextM;
          if (nextM === 'excited') trigger3DSpin('pirouette');
          else if (nextM === 'curious') { state.targetLookX = (Math.random() - 0.5) * 1.4; state.targetLookY = -0.35; }
        }
      }
// ... existing code ...
      state.lookX += (state.targetLookX - state.lookX) * 0.10;
      state.lookY += (state.targetLookY - state.lookY) * 0.10;

      // Smooth 3D Yaw / Pitch / Roll Integration (Supports Full 360° Spin & Somersaults!)
      if (state.roamMode === 'idle' && !state.dragging && now >= state.sprayUntil) {
        state.targetYaw3d = state.lookX * 0.62;
        state.targetPitch3d = -state.lookY * 0.38;
      }
      if (Math.abs(state.spinYawVel) > 0.08) {
        state.yaw3d += state.spinYawVel * dt;
        state.spinYawVel *= Math.pow(0.14, dt);
      } else {
        state.spinYawVel = 0;
        var normYaw = Math.atan2(Math.sin(state.yaw3d), Math.cos(state.yaw3d));
        state.yaw3d = normYaw + (state.targetYaw3d - normYaw) * Math.min(1, dt * 6.5);
      }
      if (Math.abs(state.flipPitchVel) > 0.08) {
        state.pitch3d += state.flipPitchVel * dt;
        state.flipPitchVel *= Math.pow(0.14, dt);
      } else {
        state.flipPitchVel = 0;
        var normPitch = Math.atan2(Math.sin(state.pitch3d), Math.cos(state.pitch3d));
        state.pitch3d = normPitch + (state.targetPitch3d - normPitch) * Math.min(1, dt * 6.5);
      }
      var targetRoll = Math.max(-0.26, Math.min(0.26, (state.dragging ? state.moveVelX * 0.015 : state.vx * 0.0014)));
      state.roll3d += (targetRoll - state.roll3d) * Math.min(1, dt * 8.0);

      state.squishVel += (-state.squish * 135 - state.squishVel * 8.2) * dt;
// ... existing code ...
      state.blinkTimer += dt;
      if (state.blinkTimer > 3.8) state.blinking = true;
      if (state.blinkTimer > 3.95) { state.blinking = false; state.blinkTimer = 0; }

      renderWaterSlime(sec, dt);
      renderFullscreenFx(sec, dt);
    }
    requestAnimationFrame(tick);
  }
// ... existing code ...
  function boot() {
    try {
      state.lang = detectLang();
      state.guideStepView = getLearnerSnapshot().currentStep;
      loadRoamPref();
      state.roamWaitUntil = performance.now() + 2800;
      injectStyles();
      loadInitialPosition();
      ensureDom();
      enforceSlimeInBounds(true);
      startPhysicsLoop();
// ... existing code ...
  var API = {
    version: VERSION,
    open: open,
    close: close,
    toggle: toggle,
    ask: ask,
    setLang: setLang,
    startLiveVoice: startLiveVoice,
    startFlashQuiz: startFlashQuiz,
    sprayWater: triggerWaterSpray,
    spin3D: trigger3DSpin,
    setRoam: setRoam,
    toggleRoam: function () { setRoam(!state.roamEnabled, true); }
  };
  global.RJCLOUD_MENTOR_MASTER = API;
  global.RJMentorMaster = API;
  global.ClinicalMentorMaster = API;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
