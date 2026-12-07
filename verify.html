/* ============================================================================
 * organ cloud 2.0 — Official Certificate, Real QR Code & Profession-Aware Engine
 * File: cert-engine.js (Zero-Build Standalone Module • v2027.93 organ cloud 2.0 Theme)
 * Public Export: window.RJCLOUD_CERT
 *
 * นโยบายความเท่าเทียมและดีไซน์มาตรฐาน organ cloud 2.0:
 * 1. ดีไซน์ประกาศนียบัตรธีม organ cloud 2.0 (Cloud Daylight Pearl + Teal #247870
 *    + Rose #d9486b + Luxury Metallic Gold #c5a059 + Guilloché Watermark + Real QR)
 * 2. ปิดการพิมพ์ข้อความ CNEU บนหน้าใบประกาศฯ สาธารณะเป็นค่าเริ่มต้น (SHOW_PUBLIC_CNEU = false)
 *    โดยคงข้อมูลสิทธิ์พยาบาล (cneuEligible) และรายงานคัดกรองหลังบ้านใน admin.html ครบ 100%
 * 3. รองรับทั้ง drawMinimalistCertificate (admin.html / verify.html) และ drawCertificate (index.html)
 * 4. คุ้มครอง PDPA 100%: ไม่เก็บอีเมลและเบอร์โทรศัพท์ในทะเบียนสาธารณะ certificates/{code}
 * ============================================================================ */

(function (global) {
  'use strict';

  // ปิดการแสดงข้อความ CNEU บนใบประกาศนียบัตรหน้าบ้านเป็นค่าเริ่มต้น (สามารถเปิดได้ในอนาคตผ่าน showPublicCneu: true)
  const SHOW_PUBLIC_CNEU = false;

  const FALLBACK_TEMPLATE = {
    certPrefix: 'RJC-2027',
    cneuActivityCode: '',
    cneuCredits: '',
    cmeActivityCode: '',
    cmeCredits: '',
    trainingHours: '8',
    orgTitleTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
    orgTitleEN: 'ORGAN CLOUD 2.0  •  CENTER OF EXCELLENCE IN ORGAN TRANSPLANTATION',
    courseTitleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
    courseTitleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
    subtitleTH: 'ขอมอบประกาศนียบัตรฉบับนี้เพื่อแสดงว่า',
    completionTextTH: 'ได้ผ่านการอบรมและประเมินผลตามเกณฑ์มาตรฐานหลักสูตรประจำปี 2027',
    signerName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
    signerPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
    hoursText: 'ระยะเวลาการเรียนรู้ตามเกณฑ์มาตรฐานวิชาชีพ',
    logoUrl: '',
    signatureUrl: ''
  };

  // ============================================================================
  // 1. PROFESSION & CNEU ELIGIBILITY RESOLVERS (BACKWARD-COMPATIBLE)
  // ============================================================================

  /**
   * วิเคราะห์กลุ่มวิชาชีพของผู้เรียนเป็น 3 กลุ่มมาตรฐาน: 'พยาบาล' | 'แพทย์' | 'บุคลากรสหวิชาชีพ'
   */
  function resolveProfessionGroup(userObj) {
    const u = userObj || {};
    const explicit = String(u.professionGroup || '').trim();
    if (explicit === 'พยาบาล' || explicit === 'แพทย์' || explicit === 'บุคลากรสหวิชาชีพ') {
      return explicit;
    }

    const combined = (String(u.name || '') + ' ' + String(u.position || '')).trim();
    const lower = combined.toLowerCase();

    if (
      /(นพ\.|พญ\.|แพทย์|ศ\.นพ\.|รศ\.นพ\.|ผศ\.นพ\.|หมอ|doctor|physician|\bm\.?d\.?\b)/i.test(combined) &&
      !/(พยาบาล|ผู้ช่วยแพทย์)/i.test(combined)
    ) {
      return 'แพทย์';
    }

    if (/(พว\.|พยาบาล|nurse|\brn\b)/i.test(combined)) {
      return 'พยาบาล';
    }

    if (/(ภก\.|ภญ\.|ทนพ\.|ทพ\.|ทพญ\.|เภสัช|เทคนิคการแพทย์|สังคมสงเคราะห์|นักวิชาการ|รังสี|กายภาพ|เจ้าหน้าที่)/i.test(lower)) {
      return 'บุคลากรสหวิชาชีพ';
    }

    return 'บุคลากรสหวิชาชีพ';
  }

  /**
   * ตรวจสอบสิทธิ์การรับหน่วยคะแนน CNEU (เฉพาะพยาบาลวิชาชีพเท่านั้น สำหรับระบบหลังบ้าน)
   */
  function isNurseCneuEligible(userObj) {
    const u = userObj || {};
    if (typeof u.cneuEligible === 'boolean') {
      return u.cneuEligible;
    }
    return resolveProfessionGroup(u) === 'พยาบาล';
  }

  /**
   * สร้างข้อมูลหน่วยคะแนน/ชั่วโมงอบรมและข้อความรับรองตามกลุ่มวิชาชีพ
   * หมายเหตุ: หากส่ง options.hidePublicCneu === true หรือไม่ได้เปิด showPublicCneu
   * ตัววาดใบประกาศฯ หน้าบ้านจะแสดงเป็นการรับรองชั่วโมงอบรมมาตรฐานวิชาชีพโดยไม่แสดงคำว่า CNEU
   */
  function getCertificateCreditMeta(userObj, tplInput, cneuInput, options) {
    const u = userObj || {};
    const tpl = tplInput || {};
    const cneu = cneuInput || {};
    const opts = options && typeof options === 'object' ? options : {};
    const professionGroup = resolveProfessionGroup(u);
    const isNurseCneu = isNurseCneuEligible(u);

    const trainingHours =
      String(cneu.trainingHours || tpl.trainingHours || u.trainingHours || FALLBACK_TEMPLATE.trainingHours).trim() ||
      '8';

    const rawCneuCode = String(cneu.activityCode || tpl.cneuActivityCode || u.cneuActivityCode || '').trim();
    const rawCneuCredits = String(cneu.cneuCredits || tpl.cneuCredits || u.cneuCredits || '').trim();
    const rawCmeCode = String(cneu.cmeActivityCode || tpl.cmeActivityCode || u.cmeActivityCode || '').trim();
    const rawCmeCredits = String(cneu.cmeCredits || tpl.cmeCredits || u.cmeCredits || '').trim();

    const suppressPublicCneu = Boolean(opts.hidePublicCneu) && !(SHOW_PUBLIC_CNEU || tpl.showPublicCneu === true || cneu.showPublicCneu === true);

    if (isNurseCneu && !suppressPublicCneu) {
      const hasCneu = Boolean(rawCneuCode || rawCneuCredits);
      const lineTextTH = hasCneu
        ? [
            rawCneuCode ? 'รหัสกิจกรรม CNEU: ' + rawCneuCode : '',
            rawCneuCredits ? 'จำนวน ' + rawCneuCredits + ' หน่วยคะแนน' : ''
          ]
            .filter(Boolean)
            .join('   •   ')
        : 'รับรองระยะเวลาการฝึกอบรมมาตรฐานวิชาชีพ จำนวน ' + trainingHours + ' ชั่วโมง';

      return {
        professionGroup: 'พยาบาล',
        isNurseCneu: true,
        creditType: hasCneu ? 'CNEU' : 'HOURS',
        badgeLabel: hasCneu ? 'CNEU • ' + (rawCneuCredits || trainingHours) + ' หน่วยคะแนน' : trainingHours + ' ชม. มาตรฐานวิชาชีพ',
        badgeLabelTH: hasCneu
          ? 'หน่วยคะแนนการศึกษาต่อเนื่อง (CNEU • สภาการพยาบาล)'
          : 'การรับรองระยะเวลาการฝึกอบรมมาตรฐานวิชาชีพ',
        letterHeadingTH: hasCneu
          ? 'หนังสือรับรองการสำเร็จการอบรมและหน่วยคะแนนการศึกษาต่อเนื่อง (CNEU)'
          : 'หนังสือรับรองการสำเร็จการอบรมมาตรฐานวิชาชีพ',
        licenseLabelTH: 'เลขที่ใบอนุญาตประกอบวิชาชีพการพยาบาล',
        lineTextTH: lineTextTH,
        trainingHours: trainingHours,
        cneuActivityCode: rawCneuCode,
        cneuCredits: rawCneuCredits,
        cmeActivityCode: '',
        cmeCredits: ''
      };
    }

    if (professionGroup === 'แพทย์') {
      const hasCme = Boolean(rawCmeCode || rawCmeCredits);
      const lineTextTH = hasCme
        ? [
            rawCmeCode ? 'รหัสกิจกรรม CME: ' + rawCmeCode : '',
            rawCmeCredits ? 'จำนวน ' + rawCmeCredits + ' หน่วยคะแนน' : ''
          ]
            .filter(Boolean)
            .join('   •   ')
        : 'รับรองระยะเวลาการฝึกอบรมวิชาการทางการแพทย์ จำนวน ' + trainingHours + ' ชั่วโมง';

      return {
        professionGroup: 'แพทย์',
        isNurseCneu: false,
        creditType: hasCme ? 'CME' : 'HOURS',
        badgeLabel: hasCme ? 'CME • ' + rawCmeCredits + ' หน่วยคะแนน' : trainingHours + ' ชม. ฝึกอบรมวิชาการ',
        badgeLabelTH: hasCme ? 'หน่วยคะแนนการศึกษาต่อเนื่องแพทย์ (CME)' : 'การรับรองชั่วโมงการฝึกอบรมวิชาการทางการแพทย์',
        letterHeadingTH: 'หนังสือรับรองการสำเร็จการอบรมและชั่วโมงการฝึกอบรมวิชาการ',
        licenseLabelTH: 'เลขที่ใบอนุญาตประกอบวิชาชีพเวชกรรม',
        lineTextTH: lineTextTH,
        trainingHours: trainingHours,
        cneuActivityCode: '',
        cneuCredits: '',
        cmeActivityCode: rawCmeCode,
        cmeCredits: rawCmeCredits
      };
    }

    if (professionGroup === 'พยาบาล') {
      return {
        professionGroup: 'พยาบาล',
        isNurseCneu: false,
        creditType: 'HOURS',
        badgeLabel: trainingHours + ' ชม. มาตรฐานวิชาชีพ',
        badgeLabelTH: 'การรับรองชั่วโมงการฝึกอบรมมาตรฐานวิชาชีพการพยาบาล',
        letterHeadingTH: 'หนังสือรับรองการสำเร็จการอบรมมาตรฐานวิชาชีพ',
        licenseLabelTH: 'เลขที่ใบอนุญาตประกอบวิชาชีพการพยาบาล',
        lineTextTH: 'รับรองระยะเวลาการฝึกอบรมมาตรฐานวิชาชีพ จำนวน ' + trainingHours + ' ชั่วโมง',
        trainingHours: trainingHours,
        cneuActivityCode: '',
        cneuCredits: '',
        cmeActivityCode: '',
        cmeCredits: ''
      };
    }

    return {
      professionGroup: 'บุคลากรสหวิชาชีพ',
      isNurseCneu: false,
      creditType: 'HOURS',
      badgeLabel: trainingHours + ' ชม. พัฒนาสมรรถนะ',
      badgeLabelTH: 'การรับรองชั่วโมงการพัฒนาสมรรถนะบุคลากรทางการแพทย์',
      letterHeadingTH: 'หนังสือรับรองการสำเร็จการอบรมและชั่วโมงพัฒนาบุคลากร',
      licenseLabelTH: 'เลขที่ใบอนุญาตวิชาชีพ / รหัสประจำตัวบุคลากร',
      lineTextTH: 'รับรองระยะเวลาการพัฒนาสมรรถนะวิชาชีพ จำนวน ' + trainingHours + ' ชั่วโมง',
      trainingHours: trainingHours,
      cneuActivityCode: '',
      cneuCredits: '',
      cmeActivityCode: '',
      cmeCredits: ''
    };
  }

  // ============================================================================
  // 2. SAFE IMAGE LOADER, FONT READY GUARD, VERIFY URL & THAI DATE FORMATTER
  // ============================================================================

  function loadImageSafe(url) {
    return new Promise(function (resolve) {
      if (!url) return resolve(null);
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function () {
          resolve(img);
        };
        img.onerror = function () {
          resolve(null);
        };
        img.src = String(url).trim();
      } catch (_) {
        resolve(null);
      }
    });
  }

  function waitFontsReadySafe(timeoutMs) {
    const limit = timeoutMs || 1500;
    if (!global.document || !global.document.fonts || !global.document.fonts.ready) {
      return Promise.resolve();
    }
    return Promise.race([
      global.document.fonts.ready.catch(function () {}),
      new Promise(function (resolve) {
        setTimeout(resolve, limit);
      })
    ]);
  }

  function formatThaiDateSafe(isoStr) {
    if (global.RJCLOUD_CORE && typeof global.RJCLOUD_CORE.formatThaiDate === 'function') {
      return global.RJCLOUD_CORE.formatThaiDate(isoStr);
    }
    try {
      const d = isoStr ? new Date(isoStr) : new Date();
      if (isNaN(d.getTime())) return '-';
      return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (_) {
      return '-';
    }
  }

  function buildVerifyUrl(certificateCode, certPrefix) {
    const code = certificateCode || ((certPrefix || 'RJC-2027') + '-DEMO01');
    try {
      const loc = global.location;
      const isRealHost =
        loc &&
        (loc.protocol === 'https:' || loc.protocol === 'http:') &&
        loc.origin !== 'null' &&
        !/(googleusercontent|webcontainer|stackblitz|sandbox|srcdoc|blob:)/i.test(loc.href);
      if (isRealHost) {
        const base = loc.href
          .split('?')[0]
          .split('#')[0]
          .replace(/[^/]*\.html$/i, '');
        const normalizedBase = base.endsWith('/') ? base : base + '/';
        return normalizedBase + 'verify.html?code=' + encodeURIComponent(code);
      }
    } catch (_) {}
    return 'https://learn.coerj.com/verify.html?code=' + encodeURIComponent(code);
  }

  // ============================================================================
  // 3. PIXEL-PERFECT REAL QR CODE CANVAS RENDERER + VECTOR HELPER SHAPES
  // ============================================================================

  function traceRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  async function drawRealQrOnCanvas(ctx, urlText, x, y, size, darkColor) {
    if (!ctx || !urlText) return false;
    const fillHex = darkColor || '#1f2b38';

    try {
      if (typeof global.qrcode === 'function') {
        const qr = global.qrcode(0, 'M');
        qr.addData(String(urlText));
        qr.make();
        const count = qr.getModuleCount();
        const cell = size / count;
        ctx.fillStyle = fillHex;
        for (let r = 0; r < count; r++) {
          const py = Math.floor(y + r * cell);
          const ph = Math.ceil(y + (r + 1) * cell) - py;
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              const px = Math.floor(x + c * cell);
              const pw = Math.ceil(x + (c + 1) * cell) - px;
              ctx.fillRect(px, py, pw, ph);
            }
          }
        }
        return true;
      }
    } catch (err) {
      console.warn('qrcode-generator draw warning:', err);
    }

    const fallbackUrl =
      'https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=1&data=' +
      encodeURIComponent(String(urlText));
    const qrImg = await loadImageSafe(fallbackUrl);
    if (qrImg) {
      ctx.drawImage(qrImg, x, y, size, size);
      return true;
    }
    return false;
  }

  /**
   * วาดตราสัญลักษณ์ organ cloud 2.0 เวกเตอร์คมชัดระดับ Retina บน Canvas
   */
  function drawOrganCloudCrest(ctx, cx, cy, r) {
    ctx.save();
    // Neumorphic soft pearl medallion
    ctx.shadowColor = 'rgba(31, 43, 56, 0.10)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#f5f8fb';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    const ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ringGrad.addColorStop(0, '#247870');
    ringGrad.addColorStop(0.5, '#c5a059');
    ringGrad.addColorStop(1, '#d9486b');
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Inner subtle ring
    ctx.strokeStyle = 'rgba(36, 120, 112, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx.stroke();

    // Stylized 5-petal blossom / life-cloud symbol in Teal & Rose
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const px = cx + Math.cos(ang) * (r * 0.34);
      const py = cy + Math.sin(ang) * (r * 0.34);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(36, 120, 112, 0.85)' : 'rgba(217, 72, 107, 0.72)';
      ctx.beginPath();
      ctx.ellipse(px, py, r * 0.16, r * 0.25, ang + Math.PI / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c5a059';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * วาดลวดลาย Guilloché Watermark จางๆ กลางใบประกาศฯ เพิ่มมิติป้องกันการปลอมแปลง
   */
  function drawGuillocheWatermark(ctx, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(36, 120, 112, 0.042)';
    ctx.lineWidth = 1.25;
    for (let i = 0; i < 24; i++) {
      ctx.rotate((Math.PI * 2) / 24);
      ctx.beginPath();
      ctx.ellipse(0, -135, 68, 175, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.055)';
    ctx.beginPath();
    ctx.arc(0, 0, 210, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 232, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  /**
   * วาดตรารับรองดิจิทัลโลหะทอง-เทอร์ควอยซ์ (Official Seal Medallion) ข้างลายเซ็น
   */
  function drawOfficialSealMedallion(ctx, cx, cy, r) {
    ctx.save();
    // Outer soft shadow
    ctx.shadowColor = 'rgba(36, 120, 112, 0.18)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;

    const grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    grad.addColorStop(0, '#247870');
    grad.addColorStop(0.45, '#1b615a');
    grad.addColorStop(0.85, '#c5a059');
    grad.addColorStop(1, '#d9486b');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(cx, cy, r - 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#c5a059';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, r - 10.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#247870';
    ctx.textAlign = 'center';
    ctx.font = '800 11px "JetBrains Mono", monospace';
    ctx.fillText('ORGAN CLOUD', cx, cy - 8);
    ctx.fillStyle = '#d9486b';
    ctx.font = '800 16px "JetBrains Mono", monospace';
    ctx.fillText('2.0', cx, cy + 10);
    ctx.fillStyle = '#64768a';
    ctx.font = '700 8.5px "JetBrains Mono", monospace';
    ctx.fillText('VERIFIED 2027', cx, cy + 24);
    ctx.restore();
  }

  // ============================================================================
  // 4. ORGAN CLOUD 2.0 CERTIFICATE CANVAS RENDERER (1600x1131 • A4 LANDSCAPE)
  // ============================================================================

  /**
   * วาดใบประกาศนียบัตรโฉมใหม่ ธีม organ cloud 2.0 (1600x1131 px • A4 Landscape)
   * รองรับการพิมพ์ความละเอียดสูงและหน้าจอ Retina คมชัดทุกตัวอักษร
   */
  async function drawMinimalistCertificate(canvas, tplInput, userObj, verifyUrl) {
    if (!canvas) return false;
    const tpl = Object.assign(
      {},
      FALLBACK_TEMPLATE,
      global.RJCLOUD_CORE && global.RJCLOUD_CORE.DEFAULT_CERT_TEMPLATE
        ? global.RJCLOUD_CORE.DEFAULT_CERT_TEMPLATE
        : {},
      tplInput || {}
    );
    const u = userObj || {};
    const allowPublicCneu = Boolean(SHOW_PUBLIC_CNEU || tpl.showPublicCneu === true);
    const creditMeta = getCertificateCreditMeta(u, tpl, tpl, { hidePublicCneu: !allowPublicCneu });

    const W = 1600;
    const H = 1131;
    const SAFE_TEXT_W = W - 260;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const results = await Promise.all([
      waitFontsReadySafe(1500),
      loadImageSafe(tpl.logoUrl),
      loadImageSafe(tpl.signatureUrl)
    ]);
    const logoImg = results[1];
    const sigImg = results[2];

    // 1. พื้นหลัง Soft Cloud Daylight Pearl (สะอาด โปร่ง พิมพ์ A4 สวยคม)
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#ffffff');
    bgGrad.addColorStop(0.52, '#f9fbfd');
    bgGrad.addColorStop(1, '#f1f5f9');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. แสงออร่าหมอกเมฆ organ cloud 2.0 มุมบนซ้าย (Teal) และมุมล่างขวา (Rose)
    const tlAura = ctx.createRadialGradient(120, 90, 20, 120, 90, 560);
    tlAura.addColorStop(0, 'rgba(36, 120, 112, 0.11)');
    tlAura.addColorStop(0.55, 'rgba(94, 234, 212, 0.045)');
    tlAura.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = tlAura;
    ctx.fillRect(0, 0, W, H);

    const brAura = ctx.createRadialGradient(W - 140, H - 100, 20, W - 140, H - 100, 580);
    brAura.addColorStop(0, 'rgba(217, 72, 107, 0.095)');
    brAura.addColorStop(0.5, 'rgba(197, 160, 89, 0.055)');
    brAura.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = brAura;
    ctx.fillRect(0, 0, W, H);

    // 3. ลายน้ำ Guilloché กลางใบประกาศฯ
    drawGuillocheWatermark(ctx, W / 2, H / 2 - 20);

    // 4. กรอบพื้นกระดาษยกนูนสไตล์ Neumorphic Soft Card + เส้นกรอบ 2 ชั้น (Teal–Gold–Rose)
    ctx.save();
    ctx.shadowColor = 'rgba(31, 43, 56, 0.08)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    traceRoundedRect(ctx, 36, 36, W - 72, H - 72, 26);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    ctx.fill();
    ctx.restore();

    // Outer brand gradient frame
    const frameGrad = ctx.createLinearGradient(36, 36, W - 36, H - 36);
    frameGrad.addColorStop(0, '#247870');
    frameGrad.addColorStop(0.32, '#5eead4');
    frameGrad.addColorStop(0.55, '#c5a059');
    frameGrad.addColorStop(0.82, '#d9486b');
    frameGrad.addColorStop(1, '#247870');
    traceRoundedRect(ctx, 36, 36, W - 72, H - 72, 26);
    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Inner hairline metallic gold frame
    traceRoundedRect(ctx, 52, 52, W - 104, H - 104, 18);
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.48)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Architectural corner accents (Teal & Gold)
    const cLen = 34;
    const inset = 68;
    [
      [inset, inset, 1, 1, '#247870'],
      [W - inset, inset, -1, 1, '#c5a059'],
      [inset, H - inset, 1, -1, '#c5a059'],
      [W - inset, H - inset, -1, -1, '#d9486b']
    ].forEach(function (pt) {
      ctx.strokeStyle = pt[4];
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(pt[0] + pt[2] * cLen, pt[1]);
      ctx.lineTo(pt[0], pt[1]);
      ctx.lineTo(pt[0], pt[1] + pt[3] * cLen);
      ctx.stroke();
    });

    // 5. ส่วนหัว: โลโก้หน่วยงาน หรือ ตราสัญลักษณ์ organ cloud 2.0 + แถบแบรนด์
    let topY = 178;
    if (logoImg) {
      const maxH = 74;
      const drawW = Math.min(340, maxH * (logoImg.width / (logoImg.height || 1)));
      const drawH = drawW / (logoImg.width / (logoImg.height || 1));
      ctx.drawImage(logoImg, W / 2 - drawW / 2, 74 + (maxH - drawH) / 2, drawW, drawH);
      topY = 186;
    } else {
      drawOrganCloudCrest(ctx, W / 2, 114, 34);
      topY = 186;
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#247870';
    ctx.font = '700 14.5px "JetBrains Mono", monospace';
    ctx.fillText('ORGAN CLOUD 2.0   •   RAJAVITHI HOSPITAL', W / 2, topY, SAFE_TEXT_W);

    ctx.fillStyle = '#1f2b38';
    ctx.font = '700 24px "Prompt", sans-serif';
    ctx.fillText(tpl.orgTitleTH || FALLBACK_TEMPLATE.orgTitleTH, W / 2, topY + 38, SAFE_TEXT_W);

    ctx.fillStyle = '#64768a';
    ctx.font = '500 13.5px "JetBrains Mono", monospace';
    ctx.fillText(tpl.orgTitleEN || FALLBACK_TEMPLATE.orgTitleEN, W / 2, topY + 66, SAFE_TEXT_W);

    // 6. หัวเรื่องประกาศนียบัตร
    ctx.fillStyle = '#c5a059';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText('C E R T I F I C A T E   O F   C O M P L E T I O N', W / 2, topY + 114, SAFE_TEXT_W);

    ctx.fillStyle = '#1f2b38';
    ctx.font = '800 54px "Prompt", sans-serif';
    ctx.fillText('ประกาศนียบัตร', W / 2, topY + 178, SAFE_TEXT_W);

    // Delicate Teal–Gold–Rose bar under title
    const titleBar = ctx.createLinearGradient(W / 2 - 110, 0, W / 2 + 110, 0);
    titleBar.addColorStop(0, 'rgba(36, 120, 112, 0)');
    titleBar.addColorStop(0.25, '#247870');
    titleBar.addColorStop(0.55, '#c5a059');
    titleBar.addColorStop(0.8, '#d9486b');
    titleBar.addColorStop(1, 'rgba(217, 72, 107, 0)');
    ctx.fillStyle = titleBar;
    ctx.fillRect(W / 2 - 110, topY + 194, 220, 2.5);

    ctx.fillStyle = '#47586b';
    ctx.font = '500 22px "Sarabun", sans-serif';
    ctx.fillText(tpl.subtitleTH || FALLBACK_TEMPLATE.subtitleTH, W / 2, topY + 234, SAFE_TEXT_W);

    // 7. ชื่อผู้สำเร็จการอบรม + แคปซูลหน่วยงาน/เลขใบอนุญาตสไตล์ organ cloud 2.0
    ctx.fillStyle = '#141920';
    ctx.font = '800 54px "Prompt", sans-serif';
    ctx.fillText(u.name || 'ผู้สำเร็จการอบรม', W / 2, topY + 308, SAFE_TEXT_W);

    let nextY = topY + 332;
    if (u.nameEN) {
      ctx.fillStyle = '#47586b';
      ctx.font = '600 23px "Inter", "Prompt", sans-serif';
      ctx.fillText(u.nameEN, W / 2, topY + 344, SAFE_TEXT_W);
      nextY = topY + 368;
    }

    const orgMeta = [u.license ? 'เลขที่ใบอนุญาตฯ ' + u.license : '', u.hospital || 'โรงพยาบาลราชวิถี']
      .filter(Boolean)
      .join('   •   ');
    if (orgMeta) {
      ctx.font = '600 19px "Sarabun", sans-serif';
      const pillTextW = Math.min(SAFE_TEXT_W - 60, ctx.measureText(orgMeta).width);
      const pillW = pillTextW + 52;
      const pillH = 38;
      const pillX = W / 2 - pillW / 2;
      const pillY = nextY;

      traceRoundedRect(ctx, pillX, pillY, pillW, pillH, 19);
      ctx.fillStyle = '#eef3f7';
      ctx.fill();
      ctx.strokeStyle = 'rgba(36, 120, 112, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = '#47586b';
      ctx.fillText(orgMeta, W / 2, pillY + 25, pillW - 28);
      nextY = pillY + 68;
    } else {
      nextY += 24;
    }

    // 8. ข้อความรับรอง ชื่อหลักสูตร และแคปซูลชั่วโมงการฝึกอบรมมาตรฐานวิชาชีพ
    ctx.fillStyle = '#47586b';
    ctx.font = '500 22px "Sarabun", sans-serif';
    ctx.fillText(tpl.completionTextTH || FALLBACK_TEMPLATE.completionTextTH, W / 2, nextY, SAFE_TEXT_W);

    ctx.fillStyle = '#247870';
    ctx.font = '700 28px "Prompt", sans-serif';
    ctx.fillText(tpl.courseTitleTH || FALLBACK_TEMPLATE.courseTitleTH, W / 2, nextY + 46, SAFE_TEXT_W);

    ctx.fillStyle = '#64768a';
    ctx.font = '500 17.5px "Inter", "Prompt", sans-serif';
    ctx.fillText(tpl.courseTitleEN || FALLBACK_TEMPLATE.courseTitleEN, W / 2, nextY + 78, SAFE_TEXT_W);

    let dateY = nextY + 124;
    if (creditMeta.lineTextTH) {
      ctx.font = '700 18.5px "Prompt", sans-serif';
      const cTextW = Math.min(SAFE_TEXT_W - 60, ctx.measureText(creditMeta.lineTextTH).width);
      const cPillW = cTextW + 54;
      const cPillH = 38;
      const cPillX = W / 2 - cPillW / 2;
      const cPillY = nextY + 96;

      traceRoundedRect(ctx, cPillX, cPillY, cPillW, cPillH, 19);
      ctx.fillStyle = creditMeta.isNurseCneu ? 'rgba(36, 120, 112, 0.11)' : 'rgba(36, 120, 112, 0.085)';
      ctx.fill();
      ctx.strokeStyle = creditMeta.isNurseCneu ? 'rgba(36, 120, 112, 0.42)' : 'rgba(36, 120, 112, 0.30)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.fillStyle = '#1b615a';
      ctx.fillText(creditMeta.lineTextTH, W / 2, cPillY + 25, cPillW - 28);
      dateY = cPillY + 68;
    }

    ctx.fillStyle = '#47586b';
    ctx.font = '500 18.5px "Sarabun", sans-serif';
    ctx.fillText('ให้ไว้ ณ วันที่ ' + formatThaiDateSafe(u.certificateIssuedAt), W / 2, dateY, SAFE_TEXT_W);

    // 9. โซนล่าง 3 คอลัมน์: ซ้าย (รหัสอ้างอิง) • กลาง (ลายเซ็น + ตราประทับ 2.0) • ขวา (QR Code จริง)
    const sigBaseY = H - 182;

    // 9A. ลายเซ็นกึ่งกลาง
    if (sigImg) {
      const maxSigH = 68;
      const sigW = Math.min(240, maxSigH * (sigImg.width / (sigImg.height || 1)));
      const sigH = sigW / (sigImg.width / (sigImg.height || 1));
      ctx.drawImage(sigImg, W / 2 - sigW / 2, sigBaseY - sigH - 8, sigW, sigH);
    }
    const sigLineGrad = ctx.createLinearGradient(W / 2 - 165, 0, W / 2 + 165, 0);
    sigLineGrad.addColorStop(0, 'rgba(36, 120, 112, 0.18)');
    sigLineGrad.addColorStop(0.5, '#c5a059');
    sigLineGrad.addColorStop(1, 'rgba(217, 72, 107, 0.18)');
    ctx.strokeStyle = sigLineGrad;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 165, sigBaseY);
    ctx.lineTo(W / 2 + 165, sigBaseY);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1f2b38';
    ctx.font = '700 22px "Prompt", sans-serif';
    ctx.fillText(tpl.signerName || FALLBACK_TEMPLATE.signerName, W / 2, sigBaseY + 36, 540);

    ctx.fillStyle = '#64768a';
    ctx.font = '500 17.5px "Sarabun", sans-serif';
    ctx.fillText(tpl.signerPosition || FALLBACK_TEMPLATE.signerPosition, W / 2, sigBaseY + 66, 580);

    // 9B. ตรารับรองดิจิทัล organ cloud 2.0 (เยื้องขวาของลายเซ็น)
    drawOfficialSealMedallion(ctx, W / 2 + 258, sigBaseY + 6, 46);

    // 9C. รหัสอ้างอิงประกาศนียบัตร (มุมซ้ายล่าง)
    const certCode = u.certificateCode || ((tpl.certPrefix || 'RJC-2027') + '-DEMO01');
    const accentBar = ctx.createLinearGradient(0, H - 190, 0, H - 104);
    accentBar.addColorStop(0, '#247870');
    accentBar.addColorStop(0.55, '#c5a059');
    accentBar.addColorStop(1, '#d9486b');
    ctx.fillStyle = accentBar;
    traceRoundedRect(ctx, 98, H - 190, 4, 82, 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#247870';
    ctx.font = '700 12.5px "JetBrains Mono", monospace';
    ctx.fillText('CERTIFICATE NO.', 116, H - 172);
    ctx.fillStyle = '#1f2b38';
    ctx.font = '700 19px "JetBrains Mono", monospace';
    ctx.fillText(certCode, 116, H - 144, 360);
    ctx.fillStyle = '#64768a';
    ctx.font = '500 14.5px "Sarabun", sans-serif';
    ctx.fillText('ตรวจสอบความถูกต้องผ่าน QR Code ที่ learn.coerj.com', 116, H - 116, 400);

    // 9D. กรอบ QR Code จริงสไตล์ Neumorphic Cloud (มุมขวาล่าง)
    const qrSize = 132;
    const qrX = W - 104 - qrSize;
    const qrY = H - 122 - qrSize;
    ctx.save();
    ctx.shadowColor = 'rgba(31, 43, 56, 0.10)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 4;
    traceRoundedRect(ctx, qrX - 12, qrY - 12, qrSize + 24, qrSize + 24, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    traceRoundedRect(ctx, qrX - 12, qrY - 12, qrSize + 24, qrSize + 24, 16);
    ctx.strokeStyle = 'rgba(36, 120, 112, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const resolvedVerifyUrl = verifyUrl || buildVerifyUrl(certCode, tpl.certPrefix);
    await drawRealQrOnCanvas(ctx, resolvedVerifyUrl, qrX, qrY, qrSize, '#1f2b38');

    ctx.textAlign = 'center';
    ctx.fillStyle = '#247870';
    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillText('SCAN TO VERIFY', qrX + qrSize / 2, qrY + qrSize + 30);
    ctx.textAlign = 'left';

    return true;
  }

  /**
   * Wrapper สำหรับ index.html (รองรับพารามิเตอร์ 4 หรือ 6 ตัว: canvas, tpl, userObj, cneuCfg, courseObj, verifyUrl)
   * เพื่อให้หน้าผู้เรียนใช้ดีไซน์ organ cloud 2.0 รุ่นล่าสุดโดยอัตโนมัติ
   */
  async function drawCertificate(canvas, tplInput, userObj, cneuCfgOrUrl, courseObj, verifyUrl) {
    let resolvedVerifyUrl = verifyUrl;
    let cneuCfg = {};
    let course = {};
    if (typeof cneuCfgOrUrl === 'string') {
      resolvedVerifyUrl = cneuCfgOrUrl;
    } else {
      cneuCfg = cneuCfgOrUrl && typeof cneuCfgOrUrl === 'object' ? cneuCfgOrUrl : {};
      course = courseObj && typeof courseObj === 'object' ? courseObj : {};
    }

    const mergedTpl = Object.assign({}, tplInput || {}, {
      courseTitleTH: (course && course.titleTH) || (tplInput && tplInput.courseTitleTH) || FALLBACK_TEMPLATE.courseTitleTH,
      courseTitleEN: (course && course.titleEN) || (tplInput && tplInput.courseTitleEN) || FALLBACK_TEMPLATE.courseTitleEN,
      trainingHours: String(
        (course && course.trainingHours) ||
          (cneuCfg && cneuCfg.trainingHours) ||
          (tplInput && tplInput.trainingHours) ||
          FALLBACK_TEMPLATE.trainingHours
      ),
      cneuActivityCode: (cneuCfg && cneuCfg.activityCode) || (tplInput && tplInput.cneuActivityCode) || '',
      cneuCredits: (course && course.cneuCredits) || (cneuCfg && cneuCfg.cneuCredits) || (tplInput && tplInput.cneuCredits) || '',
      cmeActivityCode: (cneuCfg && cneuCfg.cmeActivityCode) || (tplInput && tplInput.cmeActivityCode) || '',
      cmeCredits: (cneuCfg && cneuCfg.cmeCredits) || (tplInput && tplInput.cmeCredits) || '',
      showPublicCneu: Boolean(
        SHOW_PUBLIC_CNEU ||
          (cneuCfg && cneuCfg.showPublicCneu === true) ||
          (tplInput && tplInput.showPublicCneu === true)
      )
    });

    return drawMinimalistCertificate(canvas, mergedTpl, userObj, resolvedVerifyUrl);
  }

  // ============================================================================
  // 5. PROFESSION-AWARE PUBLIC CERTIFICATE REGISTRY PAYLOAD BUILDER (PDPA-SAFE)
  // ============================================================================

  function buildPublicCertPayload(params) {
    const p = params || {};
    const u = p.user || {};
    const tpl = Object.assign({}, FALLBACK_TEMPLATE, p.certTemplate || {});
    const cneu = p.cneuConfig || {};
    const allowPublicCneu = Boolean(SHOW_PUBLIC_CNEU || tpl.showPublicCneu === true || cneu.showPublicCneu === true);
    const creditMeta = getCertificateCreditMeta(u, tpl, cneu, { hidePublicCneu: !allowPublicCneu });
    const isNurseReal = isNurseCneuEligible(u);

    return {
      code: p.code,
      name: p.finalName || u.name || 'ผู้สำเร็จการอบรม',
      nameEN: p.nameEN || u.nameEN || '',
      license: p.license || u.license || u.id || '',
      position: u.position || 'บุคลากรทางการแพทย์',
      professionGroup: creditMeta.professionGroup,
      cneuEligible: isNurseReal,
      creditType: creditMeta.creditType,
      creditLabelTH: creditMeta.lineTextTH,
      trainingHours: creditMeta.trainingHours,
      hospital: p.finalHospital || u.hospital || '',
      department: u.department || '',
      province: u.province || '',
      courseTitleTH: tpl.courseTitleTH,
      courseTitleEN: tpl.courseTitleEN || '',
      orgTitleTH: tpl.orgTitleTH,
      signerName: tpl.signerName,
      signerPosition: tpl.signerPosition,
      posttestScore: u.posttest || 'ผ่านเกณฑ์มาตรฐาน (≥ 80%)',
      skillLabBestScore:
        typeof u.skillLabLastScore === 'number'
          ? u.skillLabLastScore
          : typeof u.skillLabBestScore === 'number'
            ? u.skillLabBestScore
            : null,
      cneuActivityCode: allowPublicCneu && isNurseReal ? creditMeta.cneuActivityCode : '',
      cneuCredits: allowPublicCneu && isNurseReal ? creditMeta.cneuCredits : '',
      cmeActivityCode: creditMeta.creditType === 'CME' ? creditMeta.cmeActivityCode : '',
      cmeCredits: creditMeta.creditType === 'CME' ? creditMeta.cmeCredits : '',
      issuedAt: p.issuedAt || new Date().toISOString(),
      status: 'valid'
    };
  }

  // ============================================================================
  // 6. PNG / PDF EXPORTERS & INDIVIDUAL A4 CERTIFICATION LETTER PRINT CONTROLLER
  // ============================================================================

  function downloadCanvasAsPng(canvas, code) {
    if (!canvas) return false;
    try {
      const a = global.document.createElement('a');
      a.href = canvas.toDataURL('image/png', 1.0);
      a.download = 'Certificate_' + (code || 'organcloud') + '.png';
      global.document.body.appendChild(a);
      a.click();
      global.document.body.removeChild(a);
      return true;
    } catch (err) {
      console.warn('PNG export error:', err);
      return false;
    }
  }

  function downloadCanvasAsPdf(canvas, code) {
    if (!canvas) return { ok: false, format: 'none' };
    try {
      const jsPDFCtor = global.jspdf && global.jspdf.jsPDF;
      if (!jsPDFCtor) {
        const pngOk = downloadCanvasAsPng(canvas, code);
        return { ok: pngOk, format: 'png' };
      }
      const pdf = new jsPDFCtor({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      const imgData = canvas.toDataURL('image/png', 1.0);
      pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
      pdf.save('Certificate_' + (code || 'organcloud') + '.pdf');
      return { ok: true, format: 'pdf' };
    } catch (err) {
      console.warn('PDF export fallback to PNG:', err);
      const pngOk = downloadCanvasAsPng(canvas, code);
      return { ok: pngOk, format: 'png' };
    }
  }

  function printIndividualCneuLetter() {
    if (!global.document || !global.document.body) return;
    let cleaned = false;
    const cleanup = function () {
      if (cleaned) return;
      cleaned = true;
      global.document.body.classList.remove('printing-cneu-letter');
    };

    global.document.body.classList.add('printing-cneu-letter');
    try {
      global.addEventListener('afterprint', cleanup, { once: true });
    } catch (_) {}

    setTimeout(function () {
      try {
        global.print();
      } finally {
        setTimeout(cleanup, 1500);
      }
    }, 150);
  }

  // ============================================================================
  // 7. EXPORT PUBLIC API TO window.RJCLOUD_CERT
  // ============================================================================
  global.RJCLOUD_CERT = {
    SHOW_PUBLIC_CNEU: SHOW_PUBLIC_CNEU,
    resolveProfessionGroup: resolveProfessionGroup,
    isNurseCneuEligible: isNurseCneuEligible,
    getCertificateCreditMeta: getCertificateCreditMeta,
    loadImageSafe: loadImageSafe,
    waitFontsReadySafe: waitFontsReadySafe,
    buildVerifyUrl: buildVerifyUrl,
    drawRealQrOnCanvas: drawRealQrOnCanvas,
    drawMinimalistCertificate: drawMinimalistCertificate,
    drawCertificate: drawCertificate,
    buildPublicCertPayload: buildPublicCertPayload,
    downloadCanvasAsPng: downloadCanvasAsPng,
    downloadCanvasAsPdf: downloadCanvasAsPdf,
    printIndividualCneuLetter: printIndividualCneuLetter
  };
})(window);
