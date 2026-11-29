// ... existing code ...
 * organ cloud 2.0 — New Beginning Dawn Peach Sanctuary Dual-Backend GPU Engine
 * File: hero-peach-engine.js (Zero-Build Standalone GitHub Production Module)
 * Version: 2027.39-embedded-roots-ultrasmooth-dawn-webgpu
 * Public Exports: window.RJCLOUD_HERO_PEACH
// ... existing code ...
      const g = wc.createLinearGradient(pts[0][0] - w0, pts[0][1], pts[3][0] + w0, pts[3][1]);
      if (isRoot) {
        g.addColorStop(0, '#36222c');
        g.addColorStop(0.45, '#20151e');
        g.addColorStop(0.82, '#110c14');
        g.addColorStop(1, 'rgba(14, 10, 16, 0.25)');
      } else {
        g.addColorStop(0, '#5a3a44');
        g.addColorStop(0.38, '#32202d');
        g.addColorStop(0.75, '#1d131e');
        g.addColorStop(1, '#3b2434');
      }
      wc.fillStyle = g;
      wc.fill();

      if (detailed && w0 > 4.5) {
        wc.clip();
        wc.lineCap = 'round';
        for (let f = 0; f < 5; f++) {
          const tOff = f / 4;
          wc.strokeStyle = f === 0
            ? (isRoot ? 'rgba(220, 188, 174, 0.16)' : 'rgba(255, 224, 196, 0.28)')
            : f === 4
              ? (isRoot ? 'rgba(180, 140, 152, 0.10)' : 'rgba(251, 196, 214, 0.18)')
              : 'rgba(10, 6, 12, 0.42)';
          wc.lineWidth = Math.max(1.0, w0 * (f === 0 ? 0.12 : 0.08));
          wc.beginPath();
          for (let i = 0; i <= steps; i++) {
            const bx = ls[i][0] + (rs[i][0] - ls[i][0]) * tOff;
            const by = ls[i][1] + (rs[i][1] - ls[i][1]) * tOff;
            if (i === 0) wc.moveTo(bx, by);
            else wc.lineTo(bx + (rng() - 0.5) * 1.4, by);
          }
          wc.stroke();
        }
      }
      wc.restore();
    }
// ... existing code ...
    const trunk = [[0.02, 0.04], [-0.01, -0.15], [-0.07, -0.37], [-0.08, -0.59]];
    // Ground-hugging gnarled buttress roots arching smoothly into soil crevices & sinking underground
    const curvingRoots = [
      { w0: 0.070, w1: 0.012, pts: [[ 0.00, -0.01], [-0.10, 0.03], [-0.21, 0.09], [-0.30, 0.17]] },
      { w0: 0.056, w1: 0.010, pts: [[-0.02,  0.01], [-0.15, 0.06], [-0.26, 0.09], [-0.34, 0.14]] },
      { w0: 0.052, w1: 0.010, pts: [[ 0.01,  0.01], [-0.06, 0.08], [-0.13, 0.14], [-0.19, 0.21]] },
      { w0: 0.064, w1: 0.011, pts: [[ 0.02,  0.01], [-0.02, 0.09], [ 0.02, 0.16], [-0.03, 0.23]] },
      { w0: 0.058, w1: 0.010, pts: [[ 0.04,  0.01], [ 0.09, 0.09], [ 0.07, 0.16], [ 0.14, 0.22]] },
      { w0: 0.068, w1: 0.012, pts: [[ 0.05, -0.01], [ 0.15, 0.03], [ 0.24, 0.09], [ 0.33, 0.17]] },
      { w0: 0.054, w1: 0.010, pts: [[ 0.06,  0.01], [ 0.18, 0.06], [ 0.29, 0.09], [ 0.37, 0.14]] },
      { w0: 0.048, w1: 0.009, pts: [[ 0.04,  0.02], [ 0.12, 0.08], [ 0.19, 0.14], [ 0.25, 0.20]] }
    ];

    const rootTendrils = curvingRoots.map(function (rt, idx) {
      const mid = evalCubic(rt.pts[0], rt.pts[1], rt.pts[2], rt.pts[3], 0.54);
      const dirX = rt.pts[3][0] >= 0 ? 1 : -1;
      const offA = (idx % 2 === 0 ? 0.04 : -0.035) * dirX;
      return {
        w0: rt.w0 * 0.36,
        w1: 0.005,
        pts: [
          mid,
          [mid[0] + dirX * 0.03, mid[1] + 0.03],
          [mid[0] + dirX * 0.05 + offA, mid[1] + 0.06],
          [mid[0] + dirX * 0.08 + offA, mid[1] + 0.09]
        ]
      };
    });
// ... existing code ...
    // Deep soil bed & contact AO shadow under trunk collar & buried root flare
    const aoG = wc.createRadialGradient(rx + 0.02 * sc, ry + 24, 10, rx + 0.02 * sc, ry + 30, sc * 0.48);
    aoG.addColorStop(0, 'rgba(12, 11, 16, 0.94)');
    aoG.addColorStop(0.52, 'rgba(18, 16, 22, 0.62)');
    aoG.addColorStop(0.82, 'rgba(20, 18, 26, 0.22)');
    aoG.addColorStop(1, 'rgba(20, 18, 26, 0)');
    wc.save();
    wc.translate(rx + 0.02 * sc, ry + 26);
    wc.scale(1, 0.38);
    wc.fillStyle = aoG;
    wc.beginPath(); wc.arc(0, 0, sc * 0.48, 0, Math.PI * 2); wc.fill();
    wc.restore();

    // Draw Wood & Stamp Continuous Analytical Silk Qi Paths
    rootTendrils.forEach(function (rt, idx) {
      const sp = rt.pts.map(toP);
      drawBarkLimb(sp, sc * rt.w0, sc * rt.w1, 410 + idx * 13, false, true);
      stampQiPath([sp[3], sp[2], sp[1], sp[0]], sc * rt.w1 * 1.1, sc * rt.w0 * 0.72, 0.0, 0.14, 48);
    });
    curvingRoots.forEach(function (rt, idx) {
      const sp = rt.pts.map(toP);
      drawBarkLimb(sp, sc * rt.w0, sc * rt.w1, 300 + idx * 19, true, true);
      stampQiPath([sp[3], sp[2], sp[1], sp[0]], sc * rt.w1 * 1.15, sc * rt.w0 * 0.72, 0.02, 0.25, 64);
    });

    // Overlapping dark earth clumps, soil fissures & moss mounds burying the root tips into the cliff!
    curvingRoots.forEach(function (rt) {
      const tip = toP(rt.pts[3]);
      const mid = toP(evalCubic(rt.pts[0], rt.pts[1], rt.pts[2], rt.pts[3], 0.74));
      // Softly erase extreme root tips into the soil so they visually plunge underground
      wc.save();
      wc.globalCompositeOperation = 'destination-out';
      const sinkG = wc.createRadialGradient(tip[0], tip[1] + 6, 4, tip[0], tip[1] + 4, 34 + rng() * 14);
      sinkG.addColorStop(0, 'rgba(0,0,0,0.96)');
      sinkG.addColorStop(0.55, 'rgba(0,0,0,0.58)');
      sinkG.addColorStop(1, 'rgba(0,0,0,0)');
      wc.fillStyle = sinkG;
      wc.beginPath(); wc.arc(tip[0], tip[1] + 4, 34 + rng() * 14, 0, Math.PI * 2); wc.fill();
      wc.restore();

      // Overlap earthy soil & damp moss mounds directly over the entry sockets where roots dive into earth
      const moundR = 20 + rng() * 14;
      const mg = wc.createRadialGradient(mid[0], mid[1] + 10, 2, mid[0], mid[1] + 10, moundR);
      mg.addColorStop(0, 'rgba(28, 24, 30, 0.88)');
      mg.addColorStop(0.48, 'rgba(34, 44, 36, 0.56)');
      mg.addColorStop(1, 'rgba(28, 26, 34, 0)');
      wc.save();
      wc.translate(mid[0], mid[1] + 10);
      wc.scale(1.35, 0.52);
      wc.fillStyle = mg;
      wc.beginPath(); wc.arc(0, 0, moundR, 0, Math.PI * 2); wc.fill();
      wc.restore();
    });

    // Embedded moss tufts & dark soil pebbles nestled right around the trunk base collar
    for (let m = 0; m < 18; m++) {
      const mx = rx + (rng() - 0.5) * sc * 0.58;
      const my = ry + 14 + rng() * sc * 0.16;
      const mr = 8 + rng() * 14;
      const mossG = wc.createRadialGradient(mx, my, 1, mx, my, mr);
      if (m % 3 === 0) {
        mossG.addColorStop(0, 'rgba(42, 68, 52, 0.72)');
        mossG.addColorStop(0.6, 'rgba(26, 44, 36, 0.36)');
        mossG.addColorStop(1, 'rgba(20, 32, 28, 0)');
      } else {
        mossG.addColorStop(0, 'rgba(22, 20, 26, 0.82)');
        mossG.addColorStop(0.55, 'rgba(36, 32, 40, 0.42)');
        mossG.addColorStop(1, 'rgba(24, 22, 30, 0)');
      }
      wc.save();
      wc.translate(mx, my);
      wc.scale(1.45, 0.55);
      wc.fillStyle = mossG;
      wc.beginPath(); wc.arc(0, 0, mr, 0, Math.PI * 2); wc.fill();
      wc.restore();
    }

    const trunkSp = trunk.map(toP);
// ... existing code ...
        // Soft blossom & golden Qi light spilling around the grounded curving roots
        let dRoot = length((cUv - vec2<f32>(u.tree_rect.x, u.tree_rect.y + 0.02)) * vec2<f32>(aspect, 1.85));
        // Rich dark earthy soil & damp moss pocket right beneath the tree so roots sink naturally into earth!
        let soilNoise = fbm4(cUv * 18.0 + vec2<f32>(3.1, 7.4));
        let soilBed = exp(-sq(dRoot * 3.1)) * (0.65 + 0.35 * soilNoise);
        let soilMoss = mix(vec3<f32>(0.026, 0.022, 0.028), vec3<f32>(0.048, 0.072, 0.056), sstep(0.42, 0.78, soilNoise));
        rockCol = mix(rockCol, soilMoss, clamp(soilBed * 0.82, 0.0, 0.84));

        let bloomGlow = 0.14 + curBloom * 0.24 + qiSurge * 0.26;
        rockCol = rockCol + vec3<f32>(1.0, 0.74, 0.80) * exp(-dRoot * 4.2) * bloomGlow;
        rockCol = rockCol * (1.0 - exp(-dRoot * 7.8) * 0.64);

        let edgeSpray = exp(min(distRock, 0.0) * 38.0) * 0.18;
        rockCol = rockCol + vec3<f32>(0.92, 0.88, 0.86) * edgeSpray;

        col = mix(col, rockCol, rockMask);
      }

      // ---- 6. MONUMENTAL 9-BOUGH SPRING PEACH TREE: EMBEDDED ROOTS + LIQUID-SILK QI + SUNLIT BLOOM ----
      let tRect = u.tree_rect;
      let localTree = vec2<f32>(
        (cUv.x - (tRect.x - tRect.z * 0.50)) / max(tRect.z, 0.01),
        (cUv.y - (tRect.y - tRect.w * 0.77)) / max(tRect.w, 0.01)
      );

      let swayFactor = pow(max(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 0.0001), 1.55);
      let breeze = (sin(t * 1.35 * windPower + localTree.x * 5.0 + localTree.y * 3.0) * 0.009
                  + sin(t * 2.5 * windPower + localTree.x * 9.0) * 0.0035) * swayFactor * windPower;
      let treeUv = vec2<f32>(localTree.x + breeze, localTree.y + abs(breeze) * 0.18);
      let inTreeBounds = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      let safeTreeUv = clamp(treeUv, vec2<f32>(0.0), vec2<f32>(1.0));

      let woodSamp = textureSampleLevel(woodTex, linSamp, safeTreeUv, 0.0);
      let blosSamp = textureSampleLevel(blossomTex, linSamp, safeTreeUv, 0.0);
      let qiMap = textureSampleLevel(qiBloomTex, linSamp, safeTreeUv, 0.0);

      let crownPos = vec2<f32>(tRect.x, tRect.y - tRect.w * 0.40);
      let dCrown = length((cUv - crownPos) * vec2<f32>(aspect, 1.15));
      col = col + mix(vec3<f32>(1.0, 0.72, 0.80), sunCoreTint, 0.45) * exp(-dCrown * 3.8) * (0.08 + curBloom * 0.18 + qiSurge * 0.22);

      // Progressive earth-burial mask: roots physically sink underneath cliff soil & crevices as y goes down!
      let isLowerRoot = sstep(0.77, 0.86, treeUv.y);
      let rootRockClamp = mix(1.0, rockMask, isLowerRoot);
      let earthCover = fbm4(cUv * 26.0 + vec2<f32>(5.4, 2.1));
      let rootSinkMask = sstep(0.905, 0.795 + (earthCover - 0.5) * 0.055, treeUv.y);
      let woodA = woodSamp.a * inTreeBounds * rootRockClamp * rootSinkMask;
      let rootQiTame = mix(0.28, 1.0, sstep(0.84, 0.68, treeUv.y));
      let qiVein = sstep(0.08, 0.92, qiMap.g) * inTreeBounds * rootRockClamp * rootSinkMask * rootQiTame;
      let qiDist = qiMap.b;

      let rel1 = qiPulse - qiDist;
      let w1Head = exp(-sq(rel1 / 0.085));
      let w1Tail = exp(-max(rel1, 0.0) * 4.8) * sstep(-0.07, 0.02, rel1);
      let wave1 = (w1Head * 0.85 + w1Tail * 0.68) * sin(clamp(qiPulse, 0.0, 1.0) * 3.14159);

      let qP2 = fract(qiPulse + 0.5);
      let rel2 = qP2 - qiDist;
      let w2Head = exp(-sq(rel2 / 0.095));
      let w2Tail = exp(-max(rel2, 0.0) * 4.4) * sstep(-0.08, 0.02, rel2);
      let wave2 = (w2Head * 0.58 + w2Tail * 0.46) * sin(qP2 * 3.14159);

      let livingShimmer = (0.14 + 0.08 * sin(t * 1.9 - qiDist * 10.0)) * (0.35 + curBloom * 0.65);
      let qiEnergy = qiVein * (wave1 + wave2 + livingShimmer) * (0.76 + qiSurge * 1.18);

      if (woodA > 0.004) {
        var wCol = woodSamp.rgb * (1.02 + 0.14 * wSpring);
        // Darken & earth-tint root bark right where it enters the soil so it never looks floating!
        let soilEmbed = sstep(0.76, 0.87, treeUv.y);
        wCol = mix(wCol, wCol * vec3<f32>(0.54, 0.50, 0.54) + vec3<f32>(0.015, 0.018, 0.014), soilEmbed * 0.72);
        let wLum = dot(wCol, vec3<f32>(0.3, 0.6, 0.1));
        let sunRim = sstep(0.64, 0.12, treeUv.x) * (0.45 + wLum) * (1.0 - soilEmbed * 0.75);
        wCol = wCol + sunCoreTint * sunRim * (0.26 + 0.14 * wGold);
        let qiCol = mix(vec3<f32>(1.0, 0.72, 0.82), vec3<f32>(1.0, 0.96, 0.72), clamp(qiEnergy * 1.15, 0.0, 1.0));
        wCol = wCol + qiCol * qiEnergy * 1.05;
        col = mix(col, wCol, woodA);
      }
      col = col + vec3<f32>(1.0, 0.86, 0.74) * qiEnergy * 0.15;
// ... existing code ...
      if (kind < 0.5) {
        let wFactor = 0.24 + 0.34 * wind;
        let flutterX = sin(t * (0.82 + hash11(seed) * 0.55) + seed + pt.pos_size.y * 6.5) * 0.014 * wFactor;
        let liftY = cos(t * (0.62 + hash11(seed + 3.0) * 0.45) + seed * 1.7 + pt.pos_size.x * 5.5) * 0.010 * wFactor;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * wFactor * gust + flutterX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * (0.34 + 0.22 * wind) + liftY) * dt;
        pt.pos_size.z = pt.pos_size.z - (0.020 + hash11(seed * 1.3) * 0.026) * wFactor * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * (0.36 + 0.20 * wind) * dt;
        pt.vel_rot.w = pt.vel_rot.w + (1.15 + hash11(seed) * 1.05) * dt;
        if (pt.pos_size.x > 1.08 || pt.pos_size.y > 1.08 || pt.pos_size.y < -0.08 || pt.pos_size.z < 0.32) {
          if (hash11(seed + t * 0.9) < 0.72) {
            pt.pos_size.x = tRect.x + (hash11(seed + t * 1.7) - 0.52) * tRect.z * 0.80;
            pt.pos_size.y = tRect.y - (0.22 + hash11(seed * 1.9 + t * 2.3) * 0.58) * tRect.w;
          } else {
            pt.pos_size.x = -0.05;
            pt.pos_size.y = 0.12 + hash11(seed * 2.7 + t) * 0.68;
          }
          pt.pos_size.z = 0.84 + hash11(seed * 3.1 + t) * 0.30;
        }
      } else if (kind < 1.5) {
        let boost = 1.0 + qiSurge * 1.15;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 0.65 + turbX * 0.85) * dt * boost;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * 0.72 * boost + turbY * 0.45) * dt;
        pt.vel_rot.w = pt.vel_rot.w + 2.2 * dt;
        if (pt.pos_size.y < 0.08 || pt.pos_size.x < -0.05 || pt.pos_size.x > 1.05) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 3.1) - 0.50) * tRect.z * 0.72;
          pt.pos_size.y = tRect.y + (0.04 - hash11(seed * 2.7 + t * 1.3) * 0.48) * tRect.w;
        }
      } else if (kind < 2.5) {
        let wF = 0.34 + 0.32 * wind;
        let zSpeed = (0.058 + hash11(seed * 1.43) * 0.062) * wF;
        let swirlX = sin(t * (0.76 + hash11(seed) * 0.48) + seed * 1.9) * 0.016 * wF;
        let swirlY = cos(t * (0.58 + hash11(seed + 4.1) * 0.42) + seed * 1.4) * 0.012 * wF;
        pt.pos_size.z = pt.pos_size.z - zSpeed * dt;
        pt.pos_size.x = pt.pos_size.x + (pt.vel_rot.x * 0.28 * wF * gust + swirlX) * dt;
        pt.pos_size.y = pt.pos_size.y + (pt.vel_rot.y * 0.28 * wF + swirlY) * dt;
        pt.vel_rot.z = pt.vel_rot.z + pt.meta.w * 0.34 * dt;
        pt.vel_rot.w = pt.vel_rot.w + (1.05 + hash11(seed) * 0.92) * dt;
        if (pt.pos_size.z < 0.055) {
          pt.pos_size.x = tRect.x + (hash11(seed + t * 2.1) - 0.50) * tRect.z * 0.68;
          pt.pos_size.y = tRect.y - (0.24 + hash11(seed * 1.7 + t * 1.9) * 0.52) * tRect.w;
          pt.pos_size.z = 0.96 + hash11(seed * 2.9 + t) * 0.18;
        }
      } else {
// ... existing code ...
        float dRoot = length((cUv - vec2(uTreeRect.x, uTreeRect.y + 0.02)) * vec2(aspect, 1.85));
        float soilNoise = fbm4(cUv * 18.0 + vec2(3.1, 7.4));
        float soilBed = exp(-sq(dRoot * 3.1)) * (0.65 + 0.35 * soilNoise);
        vec3 soilMoss = mix(vec3(0.026, 0.022, 0.028), vec3(0.048, 0.072, 0.056), smoothstep(0.42, 0.78, soilNoise));
        rockCol = mix(rockCol, soilMoss, clamp(soilBed * 0.82, 0.0, 0.84));
        rockCol += vec3(1.0, 0.74, 0.80) * exp(-dRoot * 4.2) * (0.14 + curBloom * 0.24 + qiSurge * 0.26);
        rockCol *= (1.0 - exp(-dRoot * 7.8) * 0.64);
        rockCol += vec3(0.92, 0.88, 0.86) * exp(min(distRock, 0.0) * 38.0) * 0.18;
        col = mix(col, rockCol, rockMask);
      }

      vec2 localTree = vec2((cUv.x - (uTreeRect.x - uTreeRect.z * 0.50)) / max(uTreeRect.z, 0.01), (cUv.y - (uTreeRect.y - uTreeRect.w * 0.77)) / max(uTreeRect.w, 0.01));
      float swayF = pow(clamp((0.77 - localTree.y) / 0.77, 0.0, 1.0), 1.55);
      float breeze = (sin(t * 1.35 * windPower + localTree.x * 5.0 + localTree.y * 3.0) * 0.009 + sin(t * 2.5 * windPower + localTree.x * 9.0) * 0.0035) * swayF * windPower;
      vec2 treeUv = vec2(localTree.x + breeze, localTree.y + abs(breeze) * 0.18);
      float inB = step(0.0, treeUv.x) * step(treeUv.x, 1.0) * step(0.0, treeUv.y) * step(treeUv.y, 1.0);
      vec2 safeTreeUv = clamp(treeUv, 0.0, 1.0);

      vec4 woodSamp = texture(uWoodTex, safeTreeUv);
      vec4 blosSamp = texture(uBlossomTex, safeTreeUv);
      vec4 qiMap = texture(uQiBloomTex, safeTreeUv);

      col += mix(vec3(1.0, 0.72, 0.80), sunTint, 0.45) * exp(-length((cUv - vec2(uTreeRect.x, uTreeRect.y - uTreeRect.w * 0.40)) * vec2(aspect, 1.15)) * 3.8) * (0.08 + curBloom * 0.18 + qiSurge * 0.22);

      float isLowerRoot = smoothstep(0.77, 0.86, treeUv.y);
      float rootRockClamp = mix(1.0, rockMask, isLowerRoot);
      float earthCover = fbm4(cUv * 26.0 + vec2(5.4, 2.1));
      float rootSinkMask = smoothstep(0.905, 0.795 + (earthCover - 0.5) * 0.055, treeUv.y);
      float woodA = woodSamp.a * inB * rootRockClamp * rootSinkMask;
      float rootQiTame = mix(0.28, 1.0, smoothstep(0.84, 0.68, treeUv.y));
      float qiVein = smoothstep(0.08, 0.92, qiMap.g) * inB * rootRockClamp * rootSinkMask * rootQiTame;
      float qiDist = qiMap.b;

      float rel1 = qiPulse - qiDist;
      float wave1 = (exp(-sq(rel1 / 0.085)) * 0.85 + exp(-max(rel1, 0.0) * 4.8) * smoothstep(-0.07, 0.02, rel1) * 0.68) * sin(clamp(qiPulse, 0.0, 1.0) * 3.14159);
      float qP2 = fract(qiPulse + 0.5);
      float rel2 = qP2 - qiDist;
      float wave2 = (exp(-sq(rel2 / 0.095)) * 0.58 + exp(-max(rel2, 0.0) * 4.4) * smoothstep(-0.08, 0.02, rel2) * 0.46) * sin(qP2 * 3.14159);
      float livingShimmer = (0.14 + 0.08 * sin(t * 1.9 - qiDist * 10.0)) * (0.35 + curBloom * 0.65);
      float qiEnergy = qiVein * (wave1 + wave2 + livingShimmer) * (0.76 + qiSurge * 1.18);

      if (woodA > 0.004) {
        vec3 wCol = woodSamp.rgb * (1.02 + 0.14 * wSpring);
        float soilEmbed = smoothstep(0.76, 0.87, treeUv.y);
        wCol = mix(wCol, wCol * vec3(0.54, 0.50, 0.54) + vec3(0.015, 0.018, 0.014), soilEmbed * 0.72);
        float wLum = dot(wCol, vec3(0.3, 0.6, 0.1));
        wCol += sunTint * smoothstep(0.64, 0.12, treeUv.x) * (0.45 + wLum) * (1.0 - soilEmbed * 0.75) * (0.26 + 0.14 * wGold);
        wCol += mix(vec3(1.0, 0.72, 0.82), vec3(1.0, 0.96, 0.72), clamp(qiEnergy * 1.15, 0.0, 1.0)) * qiEnergy * 1.05;
        col = mix(col, wCol, woodA);
      }
      col += vec3(1.0, 0.86, 0.74) * qiEnergy * 0.15;
// ... existing code ...
      if (kind < 0.5) {
        float wF = 0.24 + 0.34 * wind;
        float cyc = fract(r1 + t * (0.022 + r2 * 0.024) * wF);
        zDepth = mix(1.08, 0.38, cyc);
        float nearT = clamp((1.16 - zDepth) / 0.82, 0.0, 1.0);
        float startX = (r4 < 0.72) ? (uTreeRect.x + (r2 - 0.52) * uTreeRect.z * 0.80) : -0.05;
        float startY = (r4 < 0.72) ? (uTreeRect.y - (0.22 + r3 * 0.58) * uTreeRect.w) : (0.12 + r3 * 0.68);
        px = startX + cyc * (0.58 + 0.32 * wind) + sin(t * 0.78 + fid + cyc * 4.5) * 0.018 - uPtrWind.x * (0.014 + 0.030 * nearT);
        py = startY + cyc * 0.52 + cos(t * 0.60 + fid) * 0.011 - uPtrWind.y * (0.008 + 0.016 * nearT);
        sz = (5.2 + r3 * 5.4) * dpiScale * (0.72 + 1.15 * nearT);
        flip = 0.28 + 0.72 * abs(cos(t * 1.25 + fid));
        float zFade = smoothstep(1.12, 0.96, zDepth) * smoothstep(0.36, 0.44, zDepth);
        blurAmt = smoothstep(0.48, 0.36, zDepth) * 0.32;
        baseA = 0.88 * zFade * (0.28 + 0.72 * smoothstep(0.10, 0.68, curBloom));
      } else if (kind < 1.5) {
        float cyc = fract(r1 + t * (0.026 + r2 * 0.030) * (1.0 + qi * 0.75));
        px = uTreeRect.x + (r2 - 0.5) * uTreeRect.z * 0.68 + sin(t * 0.75 + fid) * 0.018;
        py = uTreeRect.y + (0.04 - r3 * 0.46) * uTreeRect.w - cyc * 0.40;
        sz = (3.0 + r3 * 4.2) * dpiScale * (1.0 + qi * 0.40);
        flip = 1.0; baseA = 0.78;
      } else if (kind < 2.5) {
        float wF = 0.34 + 0.32 * wind;
        float cyc = fract(r1 + t * (0.058 + r2 * 0.062) * wF);
        zDepth = mix(1.08, 0.06, cyc);
        float persp = 1.0 / max(zDepth, 0.11);
        vec2 worldP = vec2(
          uTreeRect.x + (r2 - 0.50) * uTreeRect.z * 0.68 + cyc * ((r4 - 0.38) * 0.36 * wF) + sin(t * 0.76 + fid) * 0.018,
          uTreeRect.y - (0.24 + r3 * 0.52) * uTreeRect.w + cyc * (0.10 + (r3 - 0.35) * 0.20) + cos(t * 0.58 + fid) * 0.014
        );
        vec2 pivot = vec2(0.50, 0.44);
        vec2 proj = pivot + (worldP - pivot) * (0.62 + 0.52 * persp);
        px = proj.x - uPtrWind.x * 0.036 * persp;
        py = proj.y - uPtrWind.y * 0.022 * persp;
        sz = (6.4 + r3 * 5.2) * dpiScale * (0.68 + 0.82 * persp);
        flip = 0.28 + 0.72 * abs(cos(t * 1.12 + fid));
        float zFade = smoothstep(1.10, 0.86, zDepth) * smoothstep(0.06, 0.16, zDepth);
        blurAmt = smoothstep(0.46, 0.11, zDepth);
        baseA = 0.94 * zFade * (0.28 + 0.72 * smoothstep(0.10, 0.68, curBloom));
      } else {
        px = fract(r1 + t * 0.009 * wind);
        py = r2 * 0.92 + sin(t * 0.55 + fid) * 0.008;
        sz = (1.0 + r3 * 1.5) * dpiScale;
        flip = 1.0; baseA = 0.14;
      }
      float rot = t * (r2 - 0.5) * 1.45 * (0.65 + 0.28 * wind) + fid;
// ... existing code ...
  global.RJCLOUD_HERO_PEACH = {
    version: '2027.39-embedded-roots-ultrasmooth-dawn-webgpu',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
