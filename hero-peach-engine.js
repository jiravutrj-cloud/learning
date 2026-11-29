// ... existing code ...
/* ============================================================================
 * organ cloud 2.0 — Seaward Promontory Peach Sanctuary Dual-Backend GPU Engine
 * File: hero-peach-engine.js (Zero-Build Standalone GitHub Production Module)
 * Version: 2027.35-floating-crystal-palace-webgpu
 * Public Exports: window.RJCLOUD_HERO_PEACH
 *
 * Dual-Backend Architecture (Zero Blank Screen Guarantee):
 * 1. PRIMARY:  Native WebGPU (WGSL Compute Shader 4,096 GPU Particles +
 *              Expanded Basalt Promontory, Monumental Ancient Peach Tree,
 *              8 Sinuous Cliff-Hugging Roots, Analytical Silk Spirit Qi Flow,
 *              Progressive Blossom Bloom, Ultra-HD Floating Thai Crystal
 *              Celestial Palace Above Billowing Clouds with 3 Spire Starlight
 *              Flares & Golden Portal, Left Crescent Moon, Rose Storm Clouds,
 *              Forked Lightning & Shooting Stars)
 * 2. FALLBACK: WebGL2 (GLSL ES 3.0 Identical Shaders if WebGPU is unavailable)
// ... existing code ...
    cachedTreeLayers = { woodCanvas: woodCanvas, blossomCanvas: blossomCanvas, qiBloomCanvas: qiBloomCanvas };
    return cachedTreeLayers;
  }

  // ==========================================================================
  // 2. ULTRA-HD 1536x1536 FLOATING THAI CRYSTAL CELESTIAL PALACE ("วิมานแก้วลอยฟ้า")
  //    Faithfully sculpted after the reference crystalline sanctuary:
  //    - 30+ multi-faceted quartz spires, needles & flanking courtyard stupas
  //    - 3 cascading nested Thai crystal gables with intricate lace filigree
  //    - Deep recessed radiant golden sanctuary archway & mirrored crystal court
  //    - Thick 3D-lit billowing cumulus cloud sea cradling the floating base
  // ==========================================================================
  function buildCrystalPalaceTexture() {
    if (cachedPalaceCanvas) return cachedPalaceCanvas;

    const S = 1536;
    const cv = document.createElement('canvas');
    cv.width = S;
    cv.height = S;
    const c = cv.getContext('2d', { willReadFrequently: true });
    if (!c) return cv;

    let seed = 517460;
    const rng = function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const cx = S * 0.50;
    const baseLine = S * 0.705; // Leaves ample room below for the lush floating cloud sea!

    // Helper: Paint a 3D-lit billowing volumetric cloud puff (shadow belly + mist body + sunlit silver/warm rim)
    function drawCloudPuff(px, py, rx, ry, alpha, warmth) {
      const w = warmth || 0.25;
      // 1. Deep twilight underside shadow
      c.save();
      c.translate(px, py + ry * 0.16);
      c.scale(1, ry / Math.max(1, rx));
      const gSh = c.createRadialGradient(0, rx * 0.12, rx * 0.08, 0, 0, rx);
      gSh.addColorStop(0, 'rgba(34, 44, 68, ' + (alpha * 0.85).toFixed(3) + ')');
      gSh.addColorStop(0.55, 'rgba(48, 60, 88, ' + (alpha * 0.48).toFixed(3) + ')');
      gSh.addColorStop(1, 'rgba(38, 48, 72, 0)');
      c.fillStyle = gSh;
      c.beginPath(); c.arc(0, 0, rx, 0, Math.PI * 2); c.fill();
      c.restore();

      // 2. Sculpted luminous cloud crown catching celestial palace & moonlight
      c.save();
      c.translate(px - rx * 0.06, py - ry * 0.14);
      c.scale(1, (ry * 0.86) / Math.max(1, rx * 0.92));
      const r2 = rx * 0.92;
      const gTop = c.createRadialGradient(-r2 * 0.14, -r2 * 0.26, r2 * 0.05, 0, 0, r2);
      const rCol = Math.round(226 + w * 28);
      const gCol = Math.round(234 + w * 14);
      const bCol = Math.round(248 - w * 22);
      gTop.addColorStop(0, 'rgba(' + rCol + ',' + gCol + ',' + bCol + ',' + (alpha * 0.92).toFixed(3) + ')');
      gTop.addColorStop(0.45, 'rgba(182, 198, 222, ' + (alpha * 0.56).toFixed(3) + ')');
      gTop.addColorStop(0.80, 'rgba(116, 136, 168, ' + (alpha * 0.22).toFixed(3) + ')');
      gTop.addColorStop(1, 'rgba(92, 112, 148, 0)');
      c.fillStyle = gTop;
      c.beginPath(); c.arc(0, 0, r2, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    // 1. Ethereal Celestial Halo & Soft Cloud-Top Horizon Glow behind the Floating Palace
    const backHalo = c.createRadialGradient(cx, S * 0.44, 40, cx, S * 0.46, S * 0.44);
    backHalo.addColorStop(0, 'rgba(232, 246, 255, 0.46)');
    backHalo.addColorStop(0.32, 'rgba(176, 214, 246, 0.24)');
    backHalo.addColorStop(0.65, 'rgba(130, 166, 212, 0.08)');
    backHalo.addColorStop(1, 'rgba(84, 114, 168, 0)');
    c.fillStyle = backHalo;
    c.beginPath(); c.arc(cx, S * 0.46, S * 0.44, 0, Math.PI * 2); c.fill();

    // Subtle warm champagne-gold sky horizon ribbon behind the cloud deck (like reference left horizon)
    const warmBand = c.createRadialGradient(cx, baseLine - 20, 30, cx, baseLine - 10, S * 0.46);
    warmBand.addColorStop(0, 'rgba(255, 242, 214, 0.28)');
    warmBand.addColorStop(0.55, 'rgba(210, 224, 242, 0.12)');
    warmBand.addColorStop(1, 'rgba(140, 170, 210, 0)');
    c.save();
    c.translate(cx, baseLine - 16);
    c.scale(1.2, 0.36);
    c.fillStyle = warmBand;
    c.beginPath(); c.arc(0, 0, S * 0.42, 0, Math.PI * 2); c.fill();
    c.restore();

    // Back Sea of Clouds drifting behind the floating crystal terrace flanks
    for (let i = 0; i < 24; i++) {
      const u = i / 23;
      const px = S * (0.08 + u * 0.84) + (rng() - 0.5) * 44;
      const py = baseLine + 12 + Math.abs(u - 0.5) * 46 + (rng() - 0.5) * 28;
      drawCloudPuff(px, py, 74 + rng() * 64, 34 + rng() * 24, 0.42 + rng() * 0.22, 0.35);
    }

    // Helper: Sculpted Multi-Faceted Thai Crystal Spire with Lacy Tiered Ornamentation & Finial
    function drawOrnateCrystalSpire(x, baseY, halfW, height, tiers, brightness, needleRatio) {
      const tipY = baseY - height;
      const b = brightness || 1.0;
      const nRat = needleRatio !== undefined ? needleRatio : 0.16;

      // Subtle icy diamond glow behind the spire
      const sGlow = c.createRadialGradient(x, baseY - height * 0.52, halfW * 0.2, x, baseY - height * 0.5, height * 0.55);
      sGlow.addColorStop(0, 'rgba(220, 242, 255, ' + (0.16 * b).toFixed(2) + ')');
      sGlow.addColorStop(1, 'rgba(160, 200, 240, 0)');
      c.fillStyle = sGlow;
      c.beginPath(); c.arc(x, baseY - height * 0.5, height * 0.55, 0, Math.PI * 2); c.fill();

      // Main left lit crystal prism facet
      const gL = c.createLinearGradient(x - halfW, baseY, x + halfW * 0.15, tipY);
      gL.addColorStop(0, 'rgba(132, 168, 204, ' + (0.92 * b).toFixed(2) + ')');
      gL.addColorStop(0.38, 'rgba(218, 238, 255, ' + (0.96 * b).toFixed(2) + ')');
      gL.addColorStop(0.78, 'rgba(250, 253, 255, ' + Math.min(1, 0.99 * b).toFixed(2) + ')');
      gL.addColorStop(1, 'rgba(255, 255, 255, 1.0)');
      c.fillStyle = gL;
      c.beginPath();
      c.moveTo(x, tipY);
      c.bezierCurveTo(x - halfW * 0.14, tipY + height * 0.35, x - halfW * 0.48, tipY + height * 0.72, x - halfW, baseY);
      c.lineTo(x, baseY + halfW * 0.16);
      c.closePath();
      c.fill();

      // Main right shaded sapphire-quartz prism facet
      const gR = c.createLinearGradient(x, tipY, x + halfW, baseY);
      gR.addColorStop(0, 'rgba(244, 250, 255, ' + (0.98 * b).toFixed(2) + ')');
      gR.addColorStop(0.32, 'rgba(154, 184, 216, ' + (0.94 * b).toFixed(2) + ')');
      gR.addColorStop(0.72, 'rgba(72, 100, 138, ' + (0.95 * b).toFixed(2) + ')');
      gR.addColorStop(1, 'rgba(34, 52, 82, ' + (0.96 * b).toFixed(2) + ')');
      c.fillStyle = gR;
      c.beginPath();
      c.moveTo(x, tipY);
      c.lineTo(x, baseY + halfW * 0.16);
      c.lineTo(x + halfW, baseY);
      c.bezierCurveTo(x + halfW * 0.48, tipY + height * 0.72, x + halfW * 0.14, tipY + height * 0.35, x, tipY);
      c.closePath();
      c.fill();

      // Secondary translucent inner crystal sub-facets (gives authentic cut-crystal glass depth)
      c.fillStyle = 'rgba(255, 255, 255, ' + (0.34 * b).toFixed(2) + ')';
      c.beginPath();
      c.moveTo(x, tipY + height * 0.08);
      c.lineTo(x - halfW * 0.44, baseY);
      c.lineTo(x - halfW * 0.16, baseY + halfW * 0.08);
      c.closePath();
      c.fill();

      c.fillStyle = 'rgba(24, 38, 66, ' + (0.38 * b).toFixed(2) + ')';
      c.beginPath();
      c.moveTo(x + halfW * 0.04, tipY + height * 0.18);
      c.lineTo(x + halfW * 0.52, baseY);
      c.lineTo(x + halfW * 0.22, baseY + halfW * 0.08);
      c.closePath();
      c.fill();

      // Intricate Thai lacy crystal tiers ("กลีบขนุนและชั้นยอดปราสาทแก้ว")
      for (let ti = 1; ti <= tiers; ti++) {
        const u = ti / (tiers + 1);
        const ty = tipY + height * u;
        const tw = halfW * Math.pow(u, 1.12) * 1.24;
        const flare = Math.max(2.5, tw * 0.28);

        // Dark recessed shadow notch under tier
        c.fillStyle = 'rgba(22, 36, 62, ' + (0.58 * b).toFixed(2) + ')';
        c.beginPath();
        c.moveTo(x - tw * 0.92, ty + flare * 0.75);
        c.lineTo(x, ty - flare * 0.45);
        c.lineTo(x + tw * 0.92, ty + flare * 0.75);
        c.lineTo(x, ty + flare * 1.15);
        c.closePath();
        c.fill();

        // Razor-crisp diamond-white cornice with upturned Thai flame-tips
        c.strokeStyle = 'rgba(255, 255, 255, ' + (0.88 * b).toFixed(2) + ')';
        c.lineWidth = Math.max(1.3, halfW * 0.048);
        c.beginPath();
        c.moveTo(x - tw - flare * 0.24, ty + flare * 0.18);
        c.quadraticCurveTo(x - tw * 0.6, ty + flare * 0.52, x, ty - flare * 0.65);
        c.quadraticCurveTo(x + tw * 0.6, ty + flare * 0.52, x + tw + flare * 0.24, ty + flare * 0.18);
        c.stroke();

        // Delicate crystal bead glints on tier corners
        if (tw > 10) {
          c.fillStyle = 'rgba(255, 255, 255, ' + (0.82 * b).toFixed(2) + ')';
          c.beginPath();
          c.arc(x - tw * 0.98, ty + flare * 0.22, Math.max(1.2, tw * 0.045), 0, Math.PI * 2);
          c.arc(x + tw * 0.98, ty + flare * 0.22, Math.max(1.2, tw * 0.045), 0, Math.PI * 2);
          c.fill();
        }
      }

      // Luminous center crystal spine & fine needle finial reaching upward
      const spineG = c.createLinearGradient(x, tipY - height * nRat, x, baseY);
      spineG.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
      spineG.addColorStop(0.5, 'rgba(240, 249, 255, ' + (0.92 * b).toFixed(2) + ')');
      spineG.addColorStop(1, 'rgba(186, 224, 255, ' + (0.45 * b).toFixed(2) + ')');
      c.strokeStyle = spineG;
      c.lineWidth = Math.max(1.6, halfW * 0.045);
      c.beginPath();
      c.moveTo(x, tipY - height * nRat);
      c.lineTo(x, baseY);
      c.stroke();
    }

    // Helper: Ornate Nested Thai Crystal Gable ("จั่วซ้อนชั้นวิมานแก้วพร้อมใบระกา")
    function drawFiligreeThaiGable(x, peakY, halfW, dropH, layers) {
      for (let l = 0; l < layers; l++) {
        const py = peakY + l * (dropH * 0.17);
        const hw = halfW * (1.0 - l * 0.085);
        const h = dropH * (1.0 - l * 0.09);

        // Deep crystalline indigo-silver vault interior
        const gIn = c.createLinearGradient(x, py, x, py + h);
        gIn.addColorStop(0, l % 2 === 0 ? 'rgba(110, 142, 180, 0.90)' : 'rgba(56, 80, 116, 0.94)');
        gIn.addColorStop(0.55, 'rgba(34, 52, 82, 0.94)');
        gIn.addColorStop(1, 'rgba(20, 32, 56, 0.96)');
        c.fillStyle = gIn;
        c.beginPath();
        c.moveTo(x, py);
        c.lineTo(x + hw, py + h);
        c.lineTo(x - hw, py + h);
        c.closePath();
        c.fill();

        // Fine etched filigree chevron ribs inside the gable face
        c.strokeStyle = 'rgba(218, 238, 255, 0.36)';
        c.lineWidth = 1.2;
        for (let ri = 1; ri <= 3; ri++) {
          const ru = ri / 4;
          c.beginPath();
          c.moveTo(x - hw * ru, py + h * 0.94);
          c.lineTo(x, py + h * (1.0 - ru) * 0.72);
          c.lineTo(x + hw * ru, py + h * 0.94);
          c.stroke();
        }

        // Bold beveled icy-white outer bargeboard (ช่อฟ้า-ใบระกา)
        const rg = c.createLinearGradient(x - hw, py + h, x + hw, py);
        rg.addColorStop(0, '#c6e2ff');
        rg.addColorStop(0.45, '#ffffff');
        rg.addColorStop(0.75, '#e2f1ff');
        rg.addColorStop(1, '#8cb2d8');
        c.strokeStyle = rg;
        c.lineWidth = Math.max(3.2, 7.2 - l * 0.8);
        c.lineJoin = 'miter';
        c.beginPath();
        c.moveTo(x - hw - 10, py + h + 6);
        c.quadraticCurveTo(x - hw * 0.54, py + h * 0.56, x, py);
        c.quadraticCurveTo(x + hw * 0.54, py + h * 0.56, x + hw + 10, py + h + 6);
        c.stroke();

        // Delicate crystalline bairaka lace serrations along the outer gable edges
        if (l < 2) {
          c.strokeStyle = 'rgba(255, 255, 255, 0.85)';
          c.lineWidth = 1.8;
          for (let si = 1; si <= 7; si++) {
            const su = si / 8;
            const lx = x - hw * su;
            const rx = x + hw * su;
            const sy = py + h * su;
            c.beginPath();
            c.moveTo(lx, sy); c.lineTo(lx - 7, sy - 6);
            c.moveTo(rx, sy); c.lineTo(rx + 7, sy - 6);
            c.stroke();
          }
        }
      }

      // Slender crystal Chofa pinnacle rising straight from gable peak
      c.strokeStyle = '#ffffff';
      c.lineWidth = 3.2;
      c.beginPath();
      c.moveTo(x, peakY - dropH * 0.32);
      c.lineTo(x, peakY + 6);
      c.stroke();
    }

    // 2. FLOATING MIRROR-GLASS CRYSTAL COURTYARD TERRACE (PERSPECTIVE STEPPED PLATFORMS)
    const platG = c.createLinearGradient(cx, baseLine - 28, cx, S * 0.90);
    platG.addColorStop(0, 'rgba(210, 232, 250, 0.92)');
    platG.addColorStop(0.32, 'rgba(154, 186, 218, 0.88)');
    platG.addColorStop(0.68, 'rgba(92, 128, 168, 0.82)');
    platG.addColorStop(1, 'rgba(48, 72, 110, 0.15)');
    c.fillStyle = platG;
    c.beginPath();
    c.moveTo(cx - 430, baseLine - 16);
    c.lineTo(cx + 430, baseLine - 16);
    c.lineTo(cx + 680, S * 0.875);
    c.lineTo(cx - 680, S * 0.875);
    c.closePath();
    c.fill();

    // Recessed mirrored water-glass reflecting pools on left & right wings of the terrace
    [-1, 1].forEach(function (side) {
      const poolG = c.createLinearGradient(cx + side * 120, baseLine + 24, cx + side * 380, S * 0.85);
      poolG.addColorStop(0, 'rgba(66, 98, 138, 0.72)');
      poolG.addColorStop(0.5, 'rgba(124, 162, 200, 0.56)');
      poolG.addColorStop(1, 'rgba(48, 74, 112, 0.25)');
      c.fillStyle = poolG;
      c.beginPath();
      c.moveTo(cx + side * 110, baseLine + 26);
      c.lineTo(cx + side * 385, baseLine + 26);
      c.lineTo(cx + side * 560, S * 0.85);
      c.lineTo(cx + side * 170, S * 0.85);
      c.closePath();
      c.fill();
    });

    // Crisp geometric crystal perspective deck lines & stepped tiers
    for (let li = -8; li <= 8; li++) {
      c.strokeStyle = Math.abs(li) <= 1 ? 'rgba(255, 255, 255, 0.65)' : 'rgba(220, 240, 255, 0.34)';
      c.lineWidth = Math.abs(li) <= 1 ? 2.4 : 1.4;
      c.beginPath();
      c.moveTo(cx + li * 52, baseLine - 14);
      c.lineTo(cx + li * 84, S * 0.87);
      c.stroke();
    }
    for (let ri = 0; ri < 9; ri++) {
      const u = ri / 8;
      const yStep = baseLine - 8 + Math.pow(u, 1.18) * (S * 0.175);
      const hw = 435 + u * 235;
      c.strokeStyle = ri % 2 === 0 ? 'rgba(255, 255, 255, 0.52)' : 'rgba(46, 70, 106, 0.55)';
      c.lineWidth = ri % 2 === 0 ? 2.0 : 1.5;
      c.beginPath();
      c.moveTo(cx - hw, yStep);
      c.lineTo(cx + hw, yStep);
      c.stroke();
    }

    // Central Ceremonial Crystal Bridge & Grand Steps
    const bridgeG = c.createLinearGradient(cx, baseLine, cx, S * 0.875);
    bridgeG.addColorStop(0, 'rgba(255, 248, 224, 0.82)');
    bridgeG.addColorStop(0.38, 'rgba(218, 232, 246, 0.78)');
    bridgeG.addColorStop(0.75, 'rgba(176, 200, 228, 0.70)');
    bridgeG.addColorStop(1, 'rgba(128, 156, 192, 0.10)');
    c.fillStyle = bridgeG;
    c.beginPath();
    c.moveTo(cx - 72, baseLine - 6);
    c.lineTo(cx + 72, baseLine - 6);
    c.lineTo(cx + 148, S * 0.875);
    c.lineTo(cx - 148, S * 0.875);
    c.closePath();
    c.fill();

    // Fine stair risers leading up to the golden sanctuary door
    for (let st = 0; st < 10; st++) {
      const sy = baseLine - 4 + st * 9.5;
      const sw = 74 + st * 4.5;
      c.strokeStyle = st % 2 === 0 ? 'rgba(255, 255, 255, 0.65)' : 'rgba(60, 82, 118, 0.48)';
      c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(cx - sw, sy); c.lineTo(cx + sw, sy); c.stroke();
    }

    // 3. DISTANT OUTER WING SPIRES & CRYSTAL CATHEDRAL NEEDLES (SYMMETRICAL MAJESTY)
    drawOrnateCrystalSpire(cx - 465, baseLine + 16, 36, 330, 8, 0.82, 0.22);
    drawOrnateCrystalSpire(cx + 465, baseLine + 16, 36, 330, 8, 0.82, 0.22);
    drawOrnateCrystalSpire(cx - 385, baseLine - 2,  46, 420, 9, 0.88, 0.20);
    drawOrnateCrystalSpire(cx + 385, baseLine - 2,  46, 420, 9, 0.88, 0.20);
    drawOrnateCrystalSpire(cx - 315, baseLine - 16, 50, 495, 10, 0.92, 0.18);
    drawOrnateCrystalSpire(cx + 315, baseLine - 16, 50, 495, 10, 0.92, 0.18);
    drawOrnateCrystalSpire(cx - 252, baseLine - 26, 56, 560, 11, 0.95, 0.16);
    drawOrnateCrystalSpire(cx + 252, baseLine - 26, 56, 560, 11, 0.95, 0.16);

    // Secondary jagged crystal needles tucked between main wings (gives dense gothic-thai silhouette!)
    [-212, -172, -110, -56, 56, 110, 172, 212].forEach(function (ox, idx) {
      const h = 470 + (idx % 3) * 95;
      drawOrnateCrystalSpire(cx + ox, baseLine - 40, 32 + (idx % 2) * 10, h, 9, 0.92, 0.18);
    });

    // 4. TWIN HERO FLANKING SPIRES (Anchored to Shader Starlight Flares at u ≈ 0.408 & 0.592, v ≈ 0.215!)
    //    cx ± 141px -> 768 ± 141 = 627 / 909 -> u = 0.408 / 0.592
    //    Tip at y = 330 -> v = 330/1536 = 0.215
    drawOrnateCrystalSpire(cx - 141, baseLine - 36, 66, 615, 13, 1.0, 0.16);
    drawOrnateCrystalSpire(cx + 141, baseLine - 36, 66, 615, 13, 1.0, 0.16);

    // 5. GRAND CENTRAL PALACE MASSIF & TOWERING MAIN CELESTIAL SPIRE (Tip at v ≈ 0.085!)
    const hallG = c.createLinearGradient(cx - 220, baseLine - 460, cx + 220, baseLine);
    hallG.addColorStop(0, '#d8ecff');
    hallG.addColorStop(0.32, '#96b9de');
    hallG.addColorStop(0.68, '#5373a2');
    hallG.addColorStop(1, '#2b4269');
    c.fillStyle = hallG;
    c.fillRect(cx - 210, baseLine - 440, 420, 440);

    // Towering Main Central Crystal Prang/Spire reaching up to y ≈ 130 (v ≈ 0.085)
    drawOrnateCrystalSpire(cx, baseLine - 240, 128, 600, 16, 1.0, 0.19);

    // Dense Luminous Crystal Colonnade Ribs & Pointed Gallery Arches across the Main Facade
    for (let ci = -11; ci <= 11; ci++) {
      const px = cx + ci * 18;
      c.strokeStyle = ci % 2 === 0 ? 'rgba(244, 251, 255, 0.72)' : 'rgba(30, 48, 78, 0.65)';
      c.lineWidth = ci % 2 === 0 ? 2.4 : 1.8;
      c.beginPath();
      c.moveTo(px, baseLine - 410);
      c.lineTo(px, baseLine);
      c.stroke();
    }

    // 3 CASCADING NESTED THAI CRYSTAL GABLES (Matching the Reference Photo's Signature Crown!)
    drawFiligreeThaiGable(cx, baseLine - 585, 132, 162, 5);
    drawFiligreeThaiGable(cx, baseLine - 425, 162, 188, 6);
    drawFiligreeThaiGable(cx, baseLine - 275, 134, 152, 5);

    // Flanking lower wing gables on left & right of central doorway
    drawFiligreeThaiGable(cx - 178, baseLine - 245, 76, 98, 4);
    drawFiligreeThaiGable(cx + 178, baseLine - 245, 76, 98, 4);

    // Warm Golden Interior Gallery Lantern Lights glowing between crystal pillars
    [-165, -122, -82, 82, 122, 165].forEach(function (ox) {
      const lg = c.createRadialGradient(cx + ox, baseLine - 62, 3, cx + ox, baseLine - 62, 38);
      lg.addColorStop(0, 'rgba(255, 244, 204, 0.96)');
      lg.addColorStop(0.40, 'rgba(253, 198, 114, 0.52)');
      lg.addColorStop(1, 'rgba(245, 158, 11, 0)');
      c.fillStyle = lg;
      c.beginPath(); c.arc(cx + ox, baseLine - 62, 38, 0, Math.PI * 2); c.fill();
    });

    // 6. RADIANT GOLDEN CENTRAL SANCTUARY ARCHWAY PORTAL (WITH RECEDING 3D LIGHT ARCHES!)
    const doorBloom = c.createRadialGradient(cx, baseLine - 72, 10, cx, baseLine - 72, 178);
    doorBloom.addColorStop(0, 'rgba(255, 254, 244, 1.0)');
    doorBloom.addColorStop(0.24, 'rgba(255, 228, 162, 0.88)');
    doorBloom.addColorStop(0.58, 'rgba(245, 174, 96, 0.34)');
    doorBloom.addColorStop(1, 'rgba(245, 158, 11, 0)');
    c.fillStyle = doorBloom;
    c.beginPath(); c.arc(cx, baseLine - 72, 178, 0, Math.PI * 2); c.fill();

    // Recessed concentric Thai pointed archway tunnel
    for (let ai = 0; ai < 5; ai++) {
      const aw = 46 - ai * 6;
      const ah = 164 - ai * 14;
      c.fillStyle = ai === 4 ? '#fffef5' : (ai % 2 === 0 ? 'rgba(253, 214, 138, 0.92)' : 'rgba(255, 238, 196, 0.95)');
      c.beginPath();
      c.moveTo(cx - aw, baseLine + 2);
      c.lineTo(cx - aw, baseLine - ah * 0.68);
      c.quadraticCurveTo(cx - aw * 0.85, baseLine - ah * 0.90, cx, baseLine - ah);
      c.quadraticCurveTo(cx + aw * 0.85, baseLine - ah * 0.90, cx + aw, baseLine - ah * 0.68);
      c.lineTo(cx + aw, baseLine + 2);
      c.closePath();
      c.fill();
      c.strokeStyle = ai === 0 ? '#ffffff' : 'rgba(253, 224, 138, 0.82)';
      c.lineWidth = ai === 0 ? 4.5 : 2.0;
      c.stroke();
    }

    // Golden Light Reflection Beam cascading down the grand steps & mirrored walkway
    const walkRefl = c.createLinearGradient(cx, baseLine, cx, S * 0.875);
    walkRefl.addColorStop(0, 'rgba(255, 244, 196, 0.92)');
    walkRefl.addColorStop(0.32, 'rgba(255, 218, 146, 0.56)');
    walkRefl.addColorStop(0.70, 'rgba(253, 192, 116, 0.24)');
    walkRefl.addColorStop(1, 'rgba(253, 186, 116, 0)');
    c.fillStyle = walkRefl;
    c.beginPath();
    c.moveTo(cx - 38, baseLine);
    c.lineTo(cx + 38, baseLine);
    c.lineTo(cx + 96, S * 0.875);
    c.lineTo(cx - 96, S * 0.875);
    c.closePath();
    c.fill();

    // 7. SYMMETRICAL FOREGROUND COURTYARD CRYSTAL STUPA-PAVILIONS (JEWEL-LIKE DEPTH)
    // Inner courtyard pair flanking the grand stairs
    drawOrnateCrystalSpire(cx - 215, baseLine + 82, 54, 275, 10, 0.98, 0.16);
    drawOrnateCrystalSpire(cx + 215, baseLine + 82, 54, 275, 10, 0.98, 0.16);
    // Mid courtyard pair
    drawOrnateCrystalSpire(cx - 338, baseLine + 112, 48, 235, 9, 0.95, 0.16);
    drawOrnateCrystalSpire(cx + 338, baseLine + 112, 48, 235, 9, 0.95, 0.16);
    // Outer wing sentinel pagodas
    drawOrnateCrystalSpire(cx - 455, baseLine + 94, 42, 220, 8, 0.90, 0.18);
    drawOrnateCrystalSpire(cx + 455, baseLine + 94, 42, 220, 8, 0.90, 0.18);
    // Closest foreground corner crystal shrines
    drawOrnateCrystalSpire(cx - 285, baseLine + 168, 52, 210, 9, 0.96, 0.15);
    drawOrnateCrystalSpire(cx + 285, baseLine + 168, 52, 210, 9, 0.96, 0.15);
    drawOrnateCrystalSpire(cx - 545, baseLine + 140, 38, 195, 8, 0.86, 0.18);
    drawOrnateCrystalSpire(cx + 545, baseLine + 140, 38, 195, 8, 0.86, 0.18);

    // Subtle diamond sparkle glints scattered along crystal edges
    for (let gi = 0; gi < 46; gi++) {
      const gx = cx + (rng() - 0.5) * 860;
      const gy = baseLine - 480 + rng() * 620;
      const gr = 3 + rng() * 6;
      c.strokeStyle = 'rgba(255, 255, 255, ' + (0.45 + rng() * 0.45).toFixed(2) + ')';
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(gx - gr, gy); c.lineTo(gx + gr, gy);
      c.moveTo(gx, gy - gr); c.lineTo(gx, gy + gr);
      c.stroke();
    }

    // 8. THICK VOLUMETRIC 3D-LIT BILLOWING CLOUD SEA CRADLING THE FLOATING PALACE UNDERSIDE!
    //    (Makes it unmistakably FLOAT HIGH IN THE SKY ABOVE THE CLOUDS!)
    for (let i = 0; i < 48; i++) {
      const u = i / 47;
      const px = S * (0.06 + u * 0.88) + (rng() - 0.5) * 58;
      const centerDip = 1.0 - Math.min(1.0, Math.abs(u - 0.5) * 2.2);
      const py = baseLine + 150 + centerDip * 95 + (rng() - 0.5) * 44;
      const rx = 76 + rng() * 88;
      const ry = 40 + rng() * 38;
      drawCloudPuff(px, py, rx, ry, 0.62 + rng() * 0.28, 0.22 + centerDip * 0.26);
    }
    // Front foreground curling cloud banks hugging the left & right floating terrace corners
    for (let i = 0; i < 18; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const px = cx + side * (220 + rng() * 440);
      const py = baseLine + 195 + rng() * 85;
      drawCloudPuff(px, py, 86 + rng() * 72, 42 + rng() * 32, 0.72 + rng() * 0.22, 0.30);
    }

    // Smooth outer radial + bottom feather so the floating cloud island merges seamlessly into the sky
    c.save();
    c.globalCompositeOperation = 'destination-in';
    const mask = c.createRadialGradient(cx, S * 0.50, S * 0.36, cx, S * 0.50, S * 0.495);
    mask.addColorStop(0, 'rgba(0,0,0,1)');
    mask.addColorStop(0.76, 'rgba(0,0,0,0.95)');
    mask.addColorStop(0.92, 'rgba(0,0,0,0.45)');
    mask.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = mask;
    c.fillRect(0, 0, S, S);
    c.restore();

    cachedPalaceCanvas = cv;
    return cv;
  }

  // ==========================================================================
// ... existing code ...
    fn starFlare(delta: vec2<f32>, radius: f32) -> f32 {
      let d = length(delta);
      let core = exp(-d / max(radius * 0.18, 0.0001));
      let rayH = exp(-abs(delta.y) / max(radius * 0.032, 0.0001)) * exp(-abs(delta.x) / max(radius * 2.25, 0.0001));
      let rayV = exp(-abs(delta.x) / max(radius * 0.032, 0.0001)) * exp(-abs(delta.y) / max(radius * 1.85, 0.0001));
      let halo = exp(-d / max(radius * 0.85, 0.0001)) * 0.34;
      return core * 1.35 + (rayH + rayV) * 1.05 + halo;
    }

    @fragment
// ... existing code ...
      // ---- 4. FLOATING CRYSTAL CELESTIAL PALACE ("วิมานแก้วลอยฟ้า") HOVERING HIGH ABOVE THE CLOUDS ----
      let palUvBase = uv + vec2<f32>(ptrX * 0.010, ptrY * 0.005);
      let aspBlend = sstep(0.55, 1.45, aspect);
      let palH = clamp(aspect * 0.42, 0.29, 0.49);
      let palW = palH / max(aspect, 0.40);
      let palCenterX = mix(0.66, 0.78, aspBlend);
      let palFloatY = sin(t * 0.52) * 0.0045;
      // Positioned HIGH IN THE SKY well above the ocean horizon (0.57) & hovering above the cloud deck!
      let palTopY = mix(0.055, 0.012, aspBlend) + palFloatY;
      let palLocal = vec2<f32>(
        (palUvBase.x - (palCenterX - palW * 0.5)) / max(palW, 0.01),
        (palUvBase.y - palTopY) / max(palH, 0.01)
      );

      // Heavenly celestial aura & soft downward light veil beneath the floating cloud-cradled sanctuary
      let palHeart = vec2<f32>(palCenterX, palTopY + palH * 0.48);
      let dPalace = length((palUvBase - palHeart) * vec2<f32>(aspect, 1.15));
      col = col + vec3<f32>(0.62, 0.82, 1.0) * exp(-dPalace * 4.4) * (0.28 + flashAmt * 0.28);
      let underMist = exp(-sq((palUvBase.x - palCenterX) / max(palW * 0.48, 0.05)))
                    * exp(-sq((palUvBase.y - (palTopY + palH * 0.86)) / 0.055));
      col = col + vec3<f32>(0.76, 0.84, 0.96) * underMist * 0.16;

      if (palLocal.x >= 0.0 && palLocal.x <= 1.0 && palLocal.y >= 0.0 && palLocal.y <= 1.0) {
        let pSamp = textureSampleLevel(palaceTex, linSamp, palLocal, 0.0);
        if (pSamp.a > 0.006) {
          let shimmer = 0.95 + 0.10 * sin(t * 1.5 + palLocal.x * 16.0 - palLocal.y * 10.0);
          var pCol = pSamp.rgb * shimmer;
          // Diamond-crystal facet sparkle catching moonlight & distant lightning
          let facetTw = pow(max(0.5 + 0.5 * sin(t * 2.4 + palLocal.x * 48.0 + palLocal.y * 36.0), 0.0001), 10.0);
          pCol = pCol + vec3<f32>(0.88, 0.95, 1.0) * facetTw * 0.22 * sstep(0.72, 0.22, palLocal.y);
          pCol = pCol + vec3<f32>(0.48, 0.72, 1.0) * flashAmt * 0.55;
          // Warm golden living pulse inside the central sanctuary portal
          let dDoor = length((palLocal - vec2<f32>(0.50, 0.65)) * vec2<f32>(1.35, 1.0));
          pCol = pCol + vec3<f32>(1.0, 0.86, 0.54) * exp(-dDoor * 7.2) * (0.36 + 0.18 * sin(t * 1.7));
          col = mix(col, pCol, clamp(pSamp.a * 0.98, 0.0, 1.0));
        }
      }

      // Brilliant Anamorphic 4-Point Starlight Cross-Flares on the 3 Crystal Spires (Exact Match to Reference!)
      let mainSpirePos = vec2<f32>(palCenterX, palTopY + palH * 0.085);
      let leftSpirePos = vec2<f32>(palCenterX - palW * 0.092, palTopY + palH * 0.215);
      let rightSpirePos = vec2<f32>(palCenterX + palW * 0.092, palTopY + palH * 0.215);

      let fMain = starFlare((palUvBase - mainSpirePos) * vec2<f32>(aspect, 1.0), palH * 0.105) * (0.88 + 0.26 * sin(t * 2.0));
      let fLeft = starFlare((palUvBase - leftSpirePos) * vec2<f32>(aspect, 1.0), palH * 0.062) * (0.78 + 0.28 * sin(t * 2.4 + 1.4));
      let fRight = starFlare((palUvBase - rightSpirePos) * vec2<f32>(aspect, 1.0), palH * 0.062) * (0.78 + 0.28 * sin(t * 2.2 + 2.8));
      col = col + vec3<f32>(0.92, 0.97, 1.0) * (fMain * 1.08 + (fLeft + fRight) * 0.72);

      // ---- 5. FULL-HORIZON SEAWARD OCEAN REFLECTING FLOATING PALACE, ROSE CLOUDS & LEFT MOON ----
// ... existing code ...
    float starFlare(vec2 delta, float radius) {
      float d = length(delta);
      float core = exp(-d / max(radius * 0.18, 0.0001));
      float rayH = exp(-abs(delta.y) / max(radius * 0.032, 0.0001)) * exp(-abs(delta.x) / max(radius * 2.25, 0.0001));
      float rayV = exp(-abs(delta.x) / max(radius * 0.032, 0.0001)) * exp(-abs(delta.y) / max(radius * 1.85, 0.0001));
      float halo = exp(-d / max(radius * 0.85, 0.0001)) * 0.34;
      return core * 1.35 + (rayH + rayV) * 1.05 + halo;
    }

    void main() {
// ... existing code ...
      // Floating Crystal Celestial Palace ("วิมานแก้วลอยฟ้า") hovering high above the clouds
      vec2 palUvBase = uv + vec2(ptrX * 0.010, ptrY * 0.005);
      float aspBlend = smoothstep(0.55, 1.45, aspect);
      float palH = clamp(aspect * 0.42, 0.29, 0.49);
      float palW = palH / max(aspect, 0.40);
      float palCenterX = mix(0.66, 0.78, aspBlend);
      float palFloatY = sin(t * 0.52) * 0.0045;
      float palTopY = mix(0.055, 0.012, aspBlend) + palFloatY;
      vec2 palLocal = vec2(
        (palUvBase.x - (palCenterX - palW * 0.5)) / max(palW, 0.01),
        (palUvBase.y - palTopY) / max(palH, 0.01)
      );

      vec2 palHeart = vec2(palCenterX, palTopY + palH * 0.48);
      float dPalace = length((palUvBase - palHeart) * vec2(aspect, 1.15));
      col += vec3(0.62, 0.82, 1.0) * exp(-dPalace * 4.4) * (0.28 + flashAmt * 0.28);
      float underMist = exp(-sq((palUvBase.x - palCenterX) / max(palW * 0.48, 0.05)))
                      * exp(-sq((palUvBase.y - (palTopY + palH * 0.86)) / 0.055));
      col += vec3(0.76, 0.84, 0.96) * underMist * 0.16;

      if (palLocal.x >= 0.0 && palLocal.x <= 1.0 && palLocal.y >= 0.0 && palLocal.y <= 1.0) {
        vec4 pSamp = texture(uPalaceTex, palLocal);
        if (pSamp.a > 0.006) {
          float shimmer = 0.95 + 0.10 * sin(t * 1.5 + palLocal.x * 16.0 - palLocal.y * 10.0);
          vec3 pCol = pSamp.rgb * shimmer;
          float facetTw = pow(max(0.5 + 0.5 * sin(t * 2.4 + palLocal.x * 48.0 + palLocal.y * 36.0), 0.0001), 10.0);
          pCol += vec3(0.88, 0.95, 1.0) * facetTw * 0.22 * smoothstep(0.72, 0.22, palLocal.y);
          pCol += vec3(0.48, 0.72, 1.0) * flashAmt * 0.55;
          float dDoor = length((palLocal - vec2(0.50, 0.65)) * vec2(1.35, 1.0));
          pCol += vec3(1.0, 0.86, 0.54) * exp(-dDoor * 7.2) * (0.36 + 0.18 * sin(t * 1.7));
          col = mix(col, pCol, clamp(pSamp.a * 0.98, 0.0, 1.0));
        }
      }

      vec2 mainSpirePos = vec2(palCenterX, palTopY + palH * 0.085);
      vec2 leftSpirePos = vec2(palCenterX - palW * 0.092, palTopY + palH * 0.215);
      vec2 rightSpirePos = vec2(palCenterX + palW * 0.092, palTopY + palH * 0.215);
      float fMain = starFlare((palUvBase - mainSpirePos) * vec2(aspect, 1.0), palH * 0.105) * (0.88 + 0.26 * sin(t * 2.0));
      float fLeft = starFlare((palUvBase - leftSpirePos) * vec2(aspect, 1.0), palH * 0.062) * (0.78 + 0.28 * sin(t * 2.4 + 1.4));
      float fRight = starFlare((palUvBase - rightSpirePos) * vec2(aspect, 1.0), palH * 0.062) * (0.78 + 0.28 * sin(t * 2.2 + 2.8));
      col += vec3(0.92, 0.97, 1.0) * (fMain * 1.08 + (fLeft + fRight) * 0.72);

      if (uv.y >= horizon) {
// ... existing code ...
  global.RJCLOUD_HERO_PEACH = {
    version: '2027.35-floating-crystal-palace-webgpu',
    mount: mount
  };
})(typeof window !== 'undefined' ? window : globalThis);
