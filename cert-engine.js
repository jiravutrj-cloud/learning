/* ============================================================================
 * organ cloud 2.0 — Official Bilingual Certificate, Verification Letter & Real QR Engine
 * File: cert-engine.js (Zero-Build Standalone Module • v2027.99 Bilingual Edition)
 * Public Export: window.RJCLOUD_CERT
 *
 * อัปเกรดใน v2027.99 (Step 6):
 * 1. รองรับ 2 ภาษาเต็มรูปแบบ (TH / EN) ทั้งใบประกาศนียบัตร (1600×1131 A4 Landscape)
 *    และหนังสือรับรองการสำเร็จการอบรม (A4 Portrait Modal + Print/PDF ไร้ Popup Block)
 * 2. รองรับผู้เรียนต่างชาติ (International Track): แสดงรหัสประจำตัวผู้เรียนอัตโนมัติ
 *    (INT-2027-XXXXXX) พร้อมประเทศและสังกัด — คุ้มครองความเป็นส่วนตัว 100% ไม่เก็บ/ไม่พิมพ์เลข Passport
 * 3. คงดีไซน์ organ cloud 2.0 (Cloud Daylight Pearl + Teal #247870 + Rose #d9486b
 *    + Metallic Gold #c5a059 + Guilloché Watermark + Organ Cloud 2.0 Seal + Real QR)
 * 4. คงสิทธิ์ข้อมูลพยาบาล (cneuEligible) สำหรับระบบรายงานหลังบ้าน admin.html ครบ 100%
 *    และไม่เปิดเผย Email/Phone/Passport ในทะเบียนสาธารณะ certificates/{code}
 * ============================================================================ */

(function (global) {
  'use strict';

  var SHOW_PUBLIC_CNEU = false;
  var LANG_STORAGE_KEY = 'rjcloud_lang_v2';

  var FALLBACK_TEMPLATE = {
    certPrefix: 'RJC-2027',
    cneuActivityCode: '',
    cneuCredits: '',
    cmeActivityCode: '',
    cmeCredits: '',
    trainingHours: '8',
    orgTitleTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
    orgTitleEN: 'Center of Excellence in Organ Transplantation, Rajavithi Hospital',
    orgSubEN: 'ORGAN CLOUD 2.0  •  DEPARTMENT OF MEDICAL SERVICES, THAILAND',
    courseTitleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
    courseTitleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
    subtitleTH: 'ขอมอบประกาศนียบัตรฉบับนี้เพื่อแสดงว่า',
    subtitleEN: 'This is to proudly certify that',
    completionTextTH: 'ได้ผ่านการอบรมและประเมินผลตามเกณฑ์มาตรฐานหลักสูตรประจำปี 2027',
    completionTextEN: 'has successfully completed the clinical training and competency assessment of',
    signerName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
    signerNameEN: 'Director, Center of Excellence in Organ Transplantation',
    signerPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
    signerPositionEN: 'Rajavithi Hospital, Department of Medical Services, Thailand',
    hoursText: 'ระยะเวลาการเรียนรู้ตามเกณฑ์มาตรฐานวิชาชีพ',
    logoUrl: '',
    signatureUrl: ''
  };

  // ============================================================================
  // 1. LANGUAGE, INTERNATIONAL IDENTITY & PROFESSION RESOLVERS
  // ============================================================================

  function resolveCertLang(explicitLang, tplInput) {
    var raw = String(explicitLang || (tplInput && tplInput.certLang) || '').trim().toLowerCase();
    if (raw === 'en' || raw === 'th') return raw;
    try {
      var saved = global.localStorage && global.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
  }

  function isInternationalLearner(userObj) {
    var u = userObj || {};
    if (global.RJCLOUD_CORE && typeof global.RJCLOUD_CORE.isInternationalLearner === 'function') {
      return global.RJCLOUD_CORE.isInternationalLearner(u);
    }
    var track = String(u.learnerTrack || '').toLowerCase();
    var dept = String(u.department || '').toLowerCase();
    var code = String(u.learnerRefCode || u.license || u.id || '').toUpperCase();
    return (
      track === 'international' ||
      dept === 'international' ||
      code.indexOf('INT-2027-') === 0
    );
  }

  function resolveReferenceId(userObj) {
    var u = userObj || {};
    if (global.RJCLOUD_CORE && typeof global.RJCLOUD_CORE.resolveLearnerReferenceId === 'function') {
      var fromCore = global.RJCLOUD_CORE.resolveLearnerReferenceId(u);
      if (fromCore) return fromCore;
    }
    return String(u.learnerRefCode || u.license || u.id || '').trim().toUpperCase();
  }

  function resolveProfessionGroup(userObj) {
    var u = userObj || {};
    var explicit = String(u.professionGroup || '').trim();
    if (explicit === 'พยาบาล' || explicit === 'แพทย์' || explicit === 'บุคลากรสหวิชาชีพ') {
      return explicit;
    }
    var combined = (String(u.name || '') + ' ' + String(u.position || '')).trim();
    if (
      /(นพ\.|พญ\.|แพทย์|ศ\.นพ\.|รศ\.นพ\.|ผศ\.นพ\.|หมอ|doctor|physician|surgeon|\bm\.?d\.?\b)/i.test(combined) &&
      !/(พยาบาล|ผู้ช่วยแพทย์)/i.test(combined)
    ) {
      return 'แพทย์';
    }
    if (/(พว\.|พยาบาล|nurse|coordinator|\brn\b)/i.test(combined)) {
      return 'พยาบาล';
    }
    return 'บุคลากรสหวิชาชีพ';
  }

  function isNurseCneuEligible(userObj) {
    var u = userObj || {};
    if (isInternationalLearner(u)) return false;
    if (typeof u.cneuEligible === 'boolean') return u.cneuEligible;
    return resolveProfessionGroup(u) === 'พยาบาล';
  }

  function getCertificateCreditMeta(userObj, tplInput, cneuInput, options) {
    var u = userObj || {};
    var tpl = tplInput || {};
    var cneu = cneuInput || {};
    var opts = options && typeof options === 'object' ? options : {};
    var professionGroup = resolveProfessionGroup(u);
    var isIntl = isInternationalLearner(u);
    var isNurseCneu = isNurseCneuEligible(u);

    var trainingHours =
      String(cneu.trainingHours || tpl.trainingHours || u.trainingHours || FALLBACK_TEMPLATE.trainingHours).trim() ||
      '8';

    var rawCneuCode = String(cneu.activityCode || tpl.cneuActivityCode || u.cneuActivityCode || '').trim();
    var rawCneuCredits = String(cneu.cneuCredits || tpl.cneuCredits || u.cneuCredits || '').trim();
    var rawCmeCode = String(cneu.cmeActivityCode || tpl.cmeActivityCode || u.cmeActivityCode || '').trim();
    var rawCmeCredits = String(cneu.cmeCredits || tpl.cmeCredits || u.cmeCredits || '').trim();

    if (isIntl) {
      return {
        professionGroup: professionGroup,
        isInternational: true,
        isNurseCneu: false,
        creditType: 'INTERNATIONAL',
        badgeLabel: 'International Track • Verified',
        badgeLabelTH: 'หลักสูตรมาตรฐานสากล (International Clinical Track)',
        badgeLabelEN: 'International Clinical Track • Verified Digital Credential',
        letterHeadingTH: 'หนังสือรับรองการสำเร็จการอบรมหลักสูตรสากล (International Track)',
        letterHeadingEN: 'OFFICIAL CERTIFICATE OF TRAINING VERIFICATION',
        licenseLabelTH: 'รหัสประจำตัวผู้เรียนสากล',
        licenseLabelEN: 'Learner Reference ID',
        lineTextTH: 'รับรองผ่านเกณฑ์สมรรถนะคลินิกระดับสากล (International Track) และห้องฝึก 3 มิติ AI Skill Lab',
        lineTextEN: 'International Clinical Track  •  3D AI Skill Lab & Clinical Competency Verified (' + trainingHours + ' Hrs)',
        trainingHours: trainingHours,
        cneuActivityCode: '',
        cneuCredits: '',
        cmeActivityCode: '',
        cmeCredits: ''
      };
    }

    var suppressPublicCneu =
      Boolean(opts.hidePublicCneu) &&
      !(SHOW_PUBLIC_CNEU || tpl.showPublicCneu === true || cneu.showPublicCneu === true);

    if (isNurseCneu && !suppressPublicCneu) {
      var hasCneu = Boolean(rawCneuCode || rawCneuCredits);
      var lineTextTH = hasCneu
        ? [
            rawCneuCode ? 'รหัสกิจกรรม CNEU: ' + rawCneuCode : '',
            rawCneuCredits ? 'จำนวน ' + rawCneuCredits + ' หน่วยคะแนน' : ''
          ]
            .filter(Boolean)
            .join('   •   ')
        : 'รับรองระยะเวลาการฝึกอบรมมาตรฐานวิชาชีพ จำนวน ' + trainingHours + ' ชั่วโมง';

      return {
        professionGroup: 'พยาบาล',
        isInternational: false,
        isNurseCneu: true,
        creditType: hasCneu ? 'CNEU' : 'HOURS',
        badgeLabel: hasCneu ? 'CNEU • ' + (rawCneuCredits || trainingHours) + ' หน่วยคะแนน' : trainingHours + ' ชม. มาตรฐานวิชาชีพ',
        badgeLabelTH: hasCneu
          ? 'หน่วยคะแนนการศึกษาต่อเนื่อง (CNEU • สภาการพยาบาล)'
          : 'การรับรองระยะเวลาการฝึกอบรมมาตรฐานวิชาชีพ',
        badgeLabelEN: 'Certified ' + trainingHours + ' Continuing Nursing Training Hours',
        letterHeadingTH: hasCneu
          ? 'หนังสือรับรองการสำเร็จการอบรมและหน่วยคะแนนการศึกษาต่อเนื่อง (CNEU)'
          : 'หนังสือรับรองการสำเร็จการอบรมมาตรฐานวิชาชีพ',
        letterHeadingEN: 'OFFICIAL CERTIFICATE OF TRAINING VERIFICATION',
        licenseLabelTH: 'เลขที่ใบอนุญาตประกอบวิชาชีพการพยาบาล',
        licenseLabelEN: 'Nursing License No.',
        lineTextTH: lineTextTH,
        lineTextEN: 'Certified ' + trainingHours + ' Professional Training Hours  •  Verified Digital Credential',
        trainingHours: trainingHours,
        cneuActivityCode: rawCneuCode,
        cneuCredits: rawCneuCredits,
        cmeActivityCode: '',
        cmeCredits: ''
      };
    }

    if (professionGroup === 'แพทย์') {
      var hasCme = Boolean(rawCmeCode || rawCmeCredits);
      return {
        professionGroup: 'แพทย์',
        isInternational: false,
        isNurseCneu: false,
        creditType: hasCme ? 'CME' : 'HOURS',
        badgeLabel: hasCme ? 'CME • ' + rawCmeCredits + ' หน่วยคะแนน' : trainingHours + ' ชม. ฝึกอบรมวิชาการ',
        badgeLabelTH: hasCme ? 'หน่วยคะแนนการศึกษาต่อเนื่องแพทย์ (CME)' : 'การรับรองชั่วโมงการฝึกอบรมวิชาการทางการแพทย์',
        badgeLabelEN: 'Certified ' + trainingHours + ' Medical Training Hours',
        letterHeadingTH: 'หนังสือรับรองการสำเร็จการอบรมและชั่วโมงการฝึกอบรมวิชาการ',
        letterHeadingEN: 'OFFICIAL CERTIFICATE OF MEDICAL TRAINING VERIFICATION',
        licenseLabelTH: 'เลขที่ใบอนุญาตประกอบวิชาชีพเวชกรรม',
        licenseLabelEN: 'Medical License No.',
        lineTextTH: hasCme
          ? [rawCmeCode ? 'รหัสกิจกรรม CME: ' + rawCmeCode : '', rawCmeCredits ? 'จำนวน ' + rawCmeCredits + ' หน่วยคะแนน' : ''].filter(Boolean).join('   •   ')
          : 'รับรองระยะเวลาการฝึกอบรมวิชาการทางการแพทย์ จำนวน ' + trainingHours + ' ชั่วโมง',
        lineTextEN: 'Certified ' + trainingHours + ' Clinical Medical Training Hours  •  Verified Digital Credential',
        trainingHours: trainingHours,
        cneuActivityCode: '',
        cneuCredits: '',
        cmeActivityCode: rawCmeCode,
        cmeCredits: rawCmeCredits
      };
    }

    return {
      professionGroup: professionGroup,
      isInternational: false,
      isNurseCneu: false,
      creditType: 'HOURS',
      badgeLabel: trainingHours + ' ชม. มาตรฐานวิชาชีพ',
      badgeLabelTH: 'การรับรองชั่วโมงการฝึกอบรมมาตรฐานวิชาชีพทางการแพทย์',
      badgeLabelEN: 'Certified ' + trainingHours + ' Professional Training Hours',
      letterHeadingTH: 'หนังสือรับรองการสำเร็จการอบรมมาตรฐานวิชาชีพ',
      letterHeadingEN: 'OFFICIAL CERTIFICATE OF TRAINING VERIFICATION',
      licenseLabelTH: professionGroup === 'พยาบาล' ? 'เลขที่ใบอนุญาตประกอบวิชาชีพการพยาบาล' : 'เลขที่ใบอนุญาตวิชาชีพ / รหัสประจำตัวบุคลากร',
      licenseLabelEN: professionGroup === 'พยาบาล' ? 'Professional License No.' : 'Professional ID',
      lineTextTH: 'รับรองระยะเวลาการฝึกอบรมมาตรฐานวิชาชีพ จำนวน ' + trainingHours + ' ชั่วโมง',
      lineTextEN: 'Certified ' + trainingHours + ' Professional Training Hours  •  Verified Digital Credential',
      trainingHours: trainingHours,
      cneuActivityCode: '',
      cneuCredits: '',
      cmeActivityCode: '',
      cmeCredits: ''
    };
  }

  // ============================================================================
  // 2. SAFE IMAGE LOADER, FONT READY GUARD, VERIFY URL & DATE FORMATTERS
  // ============================================================================

  function loadImageSafe(url) {
    return new Promise(function (resolve) {
      if (!url) return resolve(null);
      try {
        var img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = function () { resolve(img); };
        img.onerror = function () { resolve(null); };
        img.src = String(url).trim();
      } catch (_) {
        resolve(null);
      }
    });
  }

  function waitFontsReadySafe(timeoutMs) {
    var limit = timeoutMs || 1500;
    if (!global.document || !global.document.fonts || !global.document.fonts.ready) {
      return Promise.resolve();
    }
    return Promise.race([
      global.document.fonts.ready.catch(function () {}),
      new Promise(function (resolve) { setTimeout(resolve, limit); })
    ]);
  }

  function formatDateByLang(isoStr, lang) {
    var isEn = lang === 'en';
    try {
      var d = isoStr ? new Date(isoStr) : new Date();
      if (isNaN(d.getTime())) return '-';
      if (isEn) {
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
      }
      if (global.RJCLOUD_CORE && typeof global.RJCLOUD_CORE.formatThaiDate === 'function') {
        return global.RJCLOUD_CORE.formatThaiDate(isoStr);
      }
      return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (_) {
      return '-';
    }
  }

  function buildVerifyUrl(certificateCode, certPrefix, lang) {
    var code = certificateCode || ((certPrefix || 'RJC-2027') + '-DEMO01');
    var langQuery = (lang === 'en' || lang === 'th') ? ('&lang=' + encodeURIComponent(lang)) : '';
    try {
      var loc = global.location;
      var isRealHost =
        loc &&
        (loc.protocol === 'https:' || loc.protocol === 'http:') &&
        loc.origin !== 'null' &&
        !/(googleusercontent|webcontainer|stackblitz|sandbox|srcdoc|blob:)/i.test(loc.href);
      if (isRealHost) {
        var base = loc.href.split('?')[0].split('#')[0].replace(/[^/]*\.html$/i, '');
        var normalizedBase = base.endsWith('/') ? base : base + '/';
        return normalizedBase + 'verify.html?code=' + encodeURIComponent(code) + langQuery;
      }
    } catch (_) {}
    return 'https://learn.coerj.com/verify.html?code=' + encodeURIComponent(code) + langQuery;
  }

  // ============================================================================
  // 3. PIXEL-PERFECT REAL QR CODE CANVAS RENDERER & VECTOR BRAND ART
  // ============================================================================

  function traceRoundedRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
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
    var fillHex = darkColor || '#1f2b38';

    try {
      if (typeof global.qrcode === 'function') {
        var qr = global.qrcode(0, 'M');
        qr.addData(String(urlText));
        qr.make();
        var count = qr.getModuleCount();
        var cell = size / count;
        ctx.fillStyle = fillHex;
        for (var r = 0; r < count; r++) {
          var py = Math.floor(y + r * cell);
          var ph = Math.ceil(y + (r + 1) * cell) - py;
          for (var c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              var px = Math.floor(x + c * cell);
              var pw = Math.ceil(x + (c + 1) * cell) - px;
              ctx.fillRect(px, py, pw, ph);
            }
          }
        }
        return true;
      }
    } catch (err) {
      console.warn('qrcode-generator draw warning:', err);
    }

    var fallbackUrl =
      'https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=1&data=' +
      encodeURIComponent(String(urlText));
    var qrImg = await loadImageSafe(fallbackUrl);
    if (qrImg) {
      ctx.drawImage(qrImg, x, y, size, size);
      return true;
    }
    return false;
  }

  function buildQrDataUrl(urlText) {
    try {
      var c = global.document.createElement('canvas');
      c.width = 160;
      c.height = 160;
      var ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 160, 160);
      if (typeof global.qrcode === 'function') {
        var qr = global.qrcode(0, 'M');
        qr.addData(String(urlText));
        qr.make();
        var cnt = qr.getModuleCount();
        var pad = 10;
        var cell = (160 - pad * 2) / cnt;
        ctx.fillStyle = '#1f2b38';
        for (var r = 0; r < cnt; r++) {
          for (var col = 0; col < cnt; col++) {
            if (qr.isDark(r, col)) {
              ctx.fillRect(Math.floor(pad + col * cell), Math.floor(pad + r * cell), Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
        return c.toDataURL('image/png');
      }
    } catch (_) {}
    return 'https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=1&data=' + encodeURIComponent(String(urlText || ''));
  }

  function drawOrganCloudCrest(ctx, cx, cy, r) {
    ctx.save();
    ctx.shadowColor = 'rgba(31, 43, 56, 0.10)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#f5f8fb';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    var ringGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ringGrad.addColorStop(0, '#247870');
    ringGrad.addColorStop(0.5, '#c5a059');
    ringGrad.addColorStop(1, '#d9486b');
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(36, 120, 112, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx.stroke();

    for (var i = 0; i < 5; i++) {
      var ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      var px = cx + Math.cos(ang) * (r * 0.34);
      var py = cy + Math.sin(ang) * (r * 0.34);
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

  function drawGuillocheWatermark(ctx, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(36, 120, 112, 0.042)';
    ctx.lineWidth = 1.25;
    for (var i = 0; i < 24; i++) {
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

  function drawOfficialSealMedallion(ctx, cx, cy, r) {
    ctx.save();
    ctx.shadowColor = 'rgba(36, 120, 112, 0.18)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;

    var grad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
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
  // 4. BILINGUAL ORGAN CLOUD 2.0 CERTIFICATE RENDERER (1600×1131 • TH / EN)
  // ============================================================================

  async function drawMinimalistCertificate(canvas, tplInput, userObj, verifyUrl, certLangOverride) {
    if (!canvas) return false;
    var tpl = Object.assign(
      {},
      FALLBACK_TEMPLATE,
      global.RJCLOUD_CORE && global.RJCLOUD_CORE.DEFAULT_CERT_TEMPLATE
        ? global.RJCLOUD_CORE.DEFAULT_CERT_TEMPLATE
        : {},
      tplInput || {}
    );
    var u = userObj || {};
    var certLang = resolveCertLang(certLangOverride, tpl);
    var isEn = certLang === 'en';
    var isIntl = isInternationalLearner(u);
    var refId = resolveReferenceId(u);
    var allowPublicCneu = Boolean(SHOW_PUBLIC_CNEU || tpl.showPublicCneu === true);
    var creditMeta = getCertificateCreditMeta(u, tpl, tpl, { hidePublicCneu: !allowPublicCneu });

    var W = 1600;
    var H = 1131;
    var SAFE_TEXT_W = W - 260;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return false;

    var results = await Promise.all([
      waitFontsReadySafe(1500),
      loadImageSafe(tpl.logoUrl),
      loadImageSafe(tpl.signatureUrl)
    ]);
    var logoImg = results[1];
    var sigImg = results[2];

    // 1. พื้นหลัง Soft Cloud Daylight Pearl
    var bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#ffffff');
    bgGrad.addColorStop(0.52, '#f9fbfd');
    bgGrad.addColorStop(1, '#f1f5f9');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. ออร่าหมอกเมฆ Teal & Rose
    var tlAura = ctx.createRadialGradient(120, 90, 20, 120, 90, 560);
    tlAura.addColorStop(0, 'rgba(36, 120, 112, 0.11)');
    tlAura.addColorStop(0.55, 'rgba(94, 234, 212, 0.045)');
    tlAura.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = tlAura;
    ctx.fillRect(0, 0, W, H);

    var brAura = ctx.createRadialGradient(W - 140, H - 100, 20, W - 140, H - 100, 580);
    brAura.addColorStop(0, 'rgba(217, 72, 107, 0.095)');
    brAura.addColorStop(0.5, 'rgba(197, 160, 89, 0.055)');
    brAura.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = brAura;
    ctx.fillRect(0, 0, W, H);

    // 3. ลายน้ำ Guilloché
    drawGuillocheWatermark(ctx, W / 2, H / 2 - 20);

    // 4. กรอบพื้นกระดาษยกนูนและเส้นขอบ Teal–Gold–Rose
    ctx.save();
    ctx.shadowColor = 'rgba(31, 43, 56, 0.08)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    traceRoundedRect(ctx, 36, 36, W - 72, H - 72, 26);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    ctx.fill();
    ctx.restore();

    var frameGrad = ctx.createLinearGradient(36, 36, W - 36, H - 36);
    frameGrad.addColorStop(0, '#247870');
    frameGrad.addColorStop(0.32, '#5eead4');
    frameGrad.addColorStop(0.55, '#c5a059');
    frameGrad.addColorStop(0.82, '#d9486b');
    frameGrad.addColorStop(1, '#247870');
    traceRoundedRect(ctx, 36, 36, W - 72, H - 72, 26);
    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    traceRoundedRect(ctx, 52, 52, W - 104, H - 104, 18);
    ctx.strokeStyle = 'rgba(197, 160, 89, 0.48)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    var cLen = 34;
    var inset = 68;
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

    // 5. ส่วนหัว: โลโก้หรือตรา organ cloud 2.0 + ชื่อศูนย์ฯ ตามภาษาที่เลือก
    var topY = 186;
    if (logoImg) {
      var maxH = 74;
      var drawW = Math.min(340, maxH * (logoImg.width / (logoImg.height || 1)));
      var drawH = drawW / (logoImg.width / (logoImg.height || 1));
      ctx.drawImage(logoImg, W / 2 - drawW / 2, 74 + (maxH - drawH) / 2, drawW, drawH);
    } else {
      drawOrganCloudCrest(ctx, W / 2, 114, 34);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#247870';
    ctx.font = '700 14.5px "JetBrains Mono", monospace';
    ctx.fillText('ORGAN CLOUD 2.0   •   RAJAVITHI HOSPITAL   •   STANDARD 2027', W / 2, topY, SAFE_TEXT_W);

    ctx.fillStyle = '#1f2b38';
    ctx.font = isEn ? '700 23px "Inter", "Prompt", sans-serif' : '700 24px "Prompt", sans-serif';
    ctx.fillText(
      isEn ? (tpl.orgTitleEN || FALLBACK_TEMPLATE.orgTitleEN) : (tpl.orgTitleTH || FALLBACK_TEMPLATE.orgTitleTH),
      W / 2, topY + 38, SAFE_TEXT_W
    );

    ctx.fillStyle = '#64768a';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(
      isEn ? (tpl.orgSubEN || FALLBACK_TEMPLATE.orgSubEN) : (tpl.orgTitleEN || FALLBACK_TEMPLATE.orgTitleEN),
      W / 2, topY + 66, SAFE_TEXT_W
    );

    // 6. หัวเรื่องประกาศนียบัตร (TH / EN)
    ctx.fillStyle = '#c5a059';
    ctx.font = '700 15px "JetBrains Mono", monospace';
    ctx.fillText(
      isEn ? 'O F F I C I A L   D I G I T A L   C R E D E N T I A L' : 'C E R T I F I C A T E   O F   C O M P L E T I O N',
      W / 2, topY + 114, SAFE_TEXT_W
    );

    ctx.fillStyle = '#1f2b38';
    ctx.font = isEn ? '800 46px "Inter", "Prompt", sans-serif' : '800 54px "Prompt", sans-serif';
    ctx.fillText(isEn ? 'CERTIFICATE OF COMPLETION' : 'ประกาศนียบัตร', W / 2, topY + 176, SAFE_TEXT_W);

    var titleBar = ctx.createLinearGradient(W / 2 - 110, 0, W / 2 + 110, 0);
    titleBar.addColorStop(0, 'rgba(36, 120, 112, 0)');
    titleBar.addColorStop(0.25, '#247870');
    titleBar.addColorStop(0.55, '#c5a059');
    titleBar.addColorStop(0.8, '#d9486b');
    titleBar.addColorStop(1, 'rgba(217, 72, 107, 0)');
    ctx.fillStyle = titleBar;
    ctx.fillRect(W / 2 - 110, topY + 194, 220, 2.5);

    ctx.fillStyle = '#47586b';
    ctx.font = isEn ? '500 22px "Inter", sans-serif' : '500 22px "Sarabun", sans-serif';
    ctx.fillText(
      isEn ? (tpl.subtitleEN || FALLBACK_TEMPLATE.subtitleEN) : (tpl.subtitleTH || FALLBACK_TEMPLATE.subtitleTH),
      W / 2, topY + 234, SAFE_TEXT_W
    );

    // 7. ชื่อผู้สำเร็จการอบรม + แคปซูลรหัสอ้างอิง (เลขใบประกอบฯ หรือ INT-2027-XXXXXX ไม่มีเลข Passport)
    var primaryName = isEn
      ? (u.nameEN || u.name || 'Program Graduate')
      : (u.name || u.nameEN || 'ผู้สำเร็จการอบรม');
    ctx.fillStyle = '#141920';
    ctx.font = '800 52px "Prompt", "Inter", sans-serif';
    ctx.fillText(primaryName, W / 2, topY + 308, SAFE_TEXT_W);

    var nextY = topY + 332;
    if (!isEn && u.nameEN && u.nameEN !== u.name) {
      ctx.fillStyle = '#47586b';
      ctx.font = '600 22px "Inter", "Prompt", sans-serif';
      ctx.fillText(u.nameEN, W / 2, topY + 344, SAFE_TEXT_W);
      nextY = topY + 368;
    }

    var idPrefix = isEn
      ? (isIntl ? 'Learner Reference ID: ' : 'License / ID: ')
      : (isIntl ? 'รหัสประจำตัวผู้เรียน ' : 'เลขที่ใบอนุญาตฯ ');
    var orgName = u.hospital || (isEn ? 'Rajavithi Hospital' : 'โรงพยาบาลราชวิถี');
    var countrySuffix = (isEn && isIntl && u.country && u.country !== 'Thailand') ? (' (' + u.country + ')') : '';
    var orgMeta = [refId ? (idPrefix + refId) : '', orgName + countrySuffix].filter(Boolean).join('   •   ');

    if (orgMeta) {
      ctx.font = isEn ? '600 18.5px "Inter", sans-serif' : '600 19px "Sarabun", sans-serif';
      var pillTextW = Math.min(SAFE_TEXT_W - 60, ctx.measureText(orgMeta).width);
      var pillW = pillTextW + 52;
      var pillH = 38;
      var pillX = W / 2 - pillW / 2;
      var pillY = nextY;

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

    // 8. ข้อความรับรอง, ชื่อหลักสูตร และแคปซูลมาตรฐานรับรอง
    ctx.fillStyle = '#47586b';
    ctx.font = isEn ? '500 21px "Inter", sans-serif' : '500 22px "Sarabun", sans-serif';
    ctx.fillText(
      isEn ? (tpl.completionTextEN || FALLBACK_TEMPLATE.completionTextEN) : (tpl.completionTextTH || FALLBACK_TEMPLATE.completionTextTH),
      W / 2, nextY, SAFE_TEXT_W
    );

    ctx.fillStyle = '#247870';
    ctx.font = isEn ? '700 27px "Inter", "Prompt", sans-serif' : '700 28px "Prompt", sans-serif';
    ctx.fillText(
      isEn ? (tpl.courseTitleEN || FALLBACK_TEMPLATE.courseTitleEN) : (tpl.courseTitleTH || FALLBACK_TEMPLATE.courseTitleTH),
      W / 2, nextY + 46, SAFE_TEXT_W
    );

    if (!isEn && tpl.courseTitleEN) {
      ctx.fillStyle = '#64768a';
      ctx.font = '500 17px "Inter", "Prompt", sans-serif';
      ctx.fillText(tpl.courseTitleEN, W / 2, nextY + 78, SAFE_TEXT_W);
    }

    var creditLine = isEn ? creditMeta.lineTextEN : creditMeta.lineTextTH;
    var dateY = nextY + 124;
    if (creditLine) {
      ctx.font = isEn ? '700 17.5px "Inter", sans-serif' : '700 18.5px "Prompt", sans-serif';
      var cTextW = Math.min(SAFE_TEXT_W - 60, ctx.measureText(creditLine).width);
      var cPillW = cTextW + 54;
      var cPillH = 38;
      var cPillX = W / 2 - cPillW / 2;
      var cPillY = nextY + (isEn ? 78 : 96);

      traceRoundedRect(ctx, cPillX, cPillY, cPillW, cPillH, 19);
      ctx.fillStyle = 'rgba(36, 120, 112, 0.09)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(36, 120, 112, 0.34)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.fillStyle = '#1b615a';
      ctx.fillText(creditLine, W / 2, cPillY + 25, cPillW - 28);
      dateY = cPillY + 66;
    }

    ctx.fillStyle = '#47586b';
    ctx.font = isEn ? '500 18.5px "Inter", sans-serif' : '500 18.5px "Sarabun", sans-serif';
    ctx.fillText(
      (isEn ? 'Issued on ' : 'ให้ไว้ ณ วันที่ ') + formatDateByLang(u.certificateIssuedAt, certLang),
      W / 2, dateY, SAFE_TEXT_W
    );

    // 9. โซนล่าง 3 คอลัมน์: ซ้าย (รหัสอ้างอิง) • กลาง (ลายเซ็น + ตรา 2.0) • ขวา (QR จริง)
    var sigBaseY = H - 182;

    if (sigImg) {
      var maxSigH = 68;
      var sigW = Math.min(240, maxSigH * (sigImg.width / (sigImg.height || 1)));
      var sigH = sigW / (sigImg.width / (sigImg.height || 1));
      ctx.drawImage(sigImg, W / 2 - sigW / 2, sigBaseY - sigH - 8, sigW, sigH);
    }

    var sigLineGrad = ctx.createLinearGradient(W / 2 - 165, 0, W / 2 + 165, 0);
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
    ctx.font = isEn ? '700 20px "Inter", "Prompt", sans-serif' : '700 22px "Prompt", sans-serif';
    ctx.fillText(
      isEn ? (tpl.signerNameEN || FALLBACK_TEMPLATE.signerNameEN) : (tpl.signerName || FALLBACK_TEMPLATE.signerName),
      W / 2, sigBaseY + 36, 560
    );

    ctx.fillStyle = '#64768a';
    ctx.font = isEn ? '500 16.5px "Inter", sans-serif' : '500 17.5px "Sarabun", sans-serif';
    ctx.fillText(
      isEn ? (tpl.signerPositionEN || FALLBACK_TEMPLATE.signerPositionEN) : (tpl.signerPosition || FALLBACK_TEMPLATE.signerPosition),
      W / 2, sigBaseY + 66, 600
    );

    drawOfficialSealMedallion(ctx, W / 2 + 258, sigBaseY + 6, 46);

    var certCode = u.certificateCode || ((tpl.certPrefix || 'RJC-2027') + '-DEMO01');
    var accentBar = ctx.createLinearGradient(0, H - 190, 0, H - 104);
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
    ctx.font = isEn ? '500 13.5px "Inter", sans-serif' : '500 14.5px "Sarabun", sans-serif';
    ctx.fillText(
      isEn ? 'Verify authenticity via QR at learn.coerj.com' : 'ตรวจสอบความถูกต้องผ่าน QR Code ที่ learn.coerj.com',
      116, H - 116, 400
    );

    // 9D. กรอบ QR Code จริง (แนบ ?code=...&lang=th|en)
    var qrSize = 132;
    var qrX = W - 104 - qrSize;
    var qrY = H - 122 - qrSize;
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

    var resolvedVerifyUrl = verifyUrl || buildVerifyUrl(certCode, tpl.certPrefix, certLang);
    await drawRealQrOnCanvas(ctx, resolvedVerifyUrl, qrX, qrY, qrSize, '#1f2b38');

    ctx.textAlign = 'center';
    ctx.fillStyle = '#247870';
    ctx.font = '700 11.5px "JetBrains Mono", monospace';
    ctx.fillText('SCAN TO VERIFY', qrX + qrSize / 2, qrY + qrSize + 30);
    ctx.textAlign = 'left';

    return true;
  }

  /**
   * Wrapper สำหรับ index.html (รองรับ 4–7 พารามิเตอร์ พร้อม certLang = 'th' | 'en')
   */
  async function drawCertificate(canvas, tplInput, userObj, cneuCfgOrUrl, courseObj, verifyUrl, certLang) {
    var resolvedVerifyUrl = verifyUrl;
    var cneuCfg = {};
    var course = {};
    if (typeof cneuCfgOrUrl === 'string') {
      resolvedVerifyUrl = cneuCfgOrUrl;
    } else {
      cneuCfg = cneuCfgOrUrl && typeof cneuCfgOrUrl === 'object' ? cneuCfgOrUrl : {};
      course = courseObj && typeof courseObj === 'object' ? courseObj : {};
    }

    var chosenLang = resolveCertLang(certLang, tplInput);
    var mergedTpl = Object.assign({}, tplInput || {}, {
      certLang: chosenLang,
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

    return drawMinimalistCertificate(canvas, mergedTpl, userObj, resolvedVerifyUrl, chosenLang);
  }

  // ============================================================================
  // 5. BILINGUAL OFFICIAL CERTIFICATION LETTER MODAL (A4 PORTRAIT • TH / EN)
  //    สลับภาษาหนังสือรับรองได้ทันที + พิมพ์/บันทึกเป็น PDF โดยไม่ติด Popup Blocker
  // ============================================================================

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function injectLetterModalStyles() {
    if (!global.document || global.document.getElementById('rj-cert-letter-style')) return;
    var st = global.document.createElement('style');
    st.id = 'rj-cert-letter-style';
    st.textContent = [
      '#rjCertLetterModal { position: fixed; inset: 0; z-index: 9900; background: radial-gradient(circle at 50% 20%, rgba(19, 42, 54, 0.86) 0%, rgba(9, 14, 24, 0.92) 100%); backdrop-filter: blur(16px) saturate(150%); -webkit-backdrop-filter: blur(16px) saturate(150%); display: flex; flex-direction: column; align-items: center; overflow-y: auto; padding: 20px 14px 44px; font-family: "Sarabun", "Inter", sans-serif; animation: rjLtFadeIn 0.26s cubic-bezier(0.22,1,0.36,1) both; }',
      '@keyframes rjLtFadeIn { from { opacity: 0; transform: scale(0.985); } to { opacity: 1; transform: scale(1); } }',
      '#rjCertLetterBar { position: sticky; top: 0; z-index: 20; width: min(100%, 794px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 16px; background: rgba(15, 23, 38, 0.78); backdrop-filter: blur(22px) saturate(170%); -webkit-backdrop-filter: blur(22px) saturate(170%); border: 1px solid rgba(255, 255, 255, 0.16); padding: 10px 16px; border-radius: 999px; box-shadow: 0 18px 42px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.18); }',
      '.rj-lt-seg { display: inline-flex; align-items: center; gap: 4px; padding: 3px; border-radius: 999px; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.12); }',
      '.rj-lt-btn { border: 1px solid rgba(255, 255, 255, 0.18); background: rgba(255, 255, 255, 0.08); color: #f8fafc; border-radius: 999px; padding: 7px 14px; font-family: "Prompt", "Inter", sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; transition: transform 0.16s ease, background 0.18s ease, border-color 0.18s ease; }',
      '.rj-lt-btn:hover { background: rgba(255, 255, 255, 0.18); transform: translateY(-1px); }',
      '.rj-lt-btn:active { transform: scale(0.96); }',
      '.rj-lt-btn.is-teal { background: linear-gradient(135deg, #14b8a6 0%, #0284c7 100%); color: #ffffff; border-color: rgba(255, 255, 255, 0.25); box-shadow: 0 6px 18px rgba(20, 184, 166, 0.36); }',
      '.rj-lt-btn.is-active { background: linear-gradient(180deg, #fffdf8 0%, #f5ead6 100%); color: #1c1917; border-color: rgba(253, 230, 138, 0.8); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.28); }',
      '#rjCertLetterSheet { width: min(100%, 794px); min-height: 980px; background: linear-gradient(180deg, #ffffff 0%, #fbfdff 100%); color: #1e293b; border-radius: 22px; padding: 50px 54px; box-shadow: 0 32px 72px rgba(0, 0, 0, 0.56), 0 0 0 1px rgba(197, 160, 89, 0.28); position: relative; overflow: hidden; border-top: 6px solid #247870; }',
      '#rjCertLetterSheet::before { content: ""; position: absolute; inset: 12px; border: 1px solid rgba(197, 160, 89, 0.26); border-radius: 14px; pointer-events: none; }',
      '#rjCertLetterSheet::after { content: "ORGAN CLOUD 2.0 • VERIFIED"; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-24deg); font-family: "JetBrains Mono", monospace; font-size: 42px; font-weight: 800; letter-spacing: 0.16em; color: rgba(36, 120, 112, 0.035); white-space: nowrap; pointer-events: none; }',
      '@media (max-width: 640px) { #rjCertLetterSheet { padding: 28px 22px; min-height: auto; border-radius: 16px; } #rjCertLetterBar { border-radius: 22px; } }',
      '@media print { body.rj-printing-letter > *:not(#rjCertLetterModal) { display: none !important; } body.rj-printing-letter #rjCertLetterModal { position: static !important; background: #ffffff !important; padding: 0 !important; display: block !important; overflow: visible !important; } body.rj-printing-letter #rjCertLetterBar { display: none !important; } body.rj-printing-letter #rjCertLetterSheet { box-shadow: none !important; border-radius: 0 !important; width: 100% !important; max-width: 100% !important; padding: 24px 30px !important; } }'
    ].join('\n');
    global.document.head.appendChild(st);
  }

  function renderLetterSheetHtml(params) {
    var u = params.user || {};
    var tpl = Object.assign({}, FALLBACK_TEMPLATE, params.tpl || {});
    var course = params.course || {};
    var lang = params.lang === 'en' ? 'en' : 'th';
    var isEn = lang === 'en';
    var isIntl = isInternationalLearner(u);
    var refId = resolveReferenceId(u);
    var creditMeta = getCertificateCreditMeta(u, tpl, params.cneu || {}, { hidePublicCneu: !SHOW_PUBLIC_CNEU });
    var certCode = u.certificateCode || ((tpl.certPrefix || 'RJC-2027') + '-DEMO01');
    var verifyUrl = params.verifyUrl || buildVerifyUrl(certCode, tpl.certPrefix, lang);
    var qrSrc = buildQrDataUrl(verifyUrl);
    var issuedDate = formatDateByLang(u.certificateIssuedAt, lang);

    var displayName = isEn ? (u.nameEN || u.name || 'Program Graduate') : (u.name || u.nameEN || 'ผู้สำเร็จการอบรม');
    var orgLine = u.hospital || (isEn ? 'Rajavithi Hospital' : 'โรงพยาบาลราชวิถี');
    var countryLine = (isIntl && u.country) ? (' • ' + u.country) : '';
    var courseTitle = isEn
      ? (course.titleEN || tpl.courseTitleEN || FALLBACK_TEMPLATE.courseTitleEN)
      : (course.titleTH || tpl.courseTitleTH || FALLBACK_TEMPLATE.courseTitleTH);
    var hoursStr = creditMeta.trainingHours || '8';

    return (
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;border-bottom:2px solid #e2e8f0;padding-bottom:18px;margin-bottom:26px;">' +
        '<div>' +
          '<div style="font-family:JetBrains Mono,monospace;font-size:11px;font-weight:700;color:#247870;letter-spacing:0.08em;">ORGAN CLOUD 2.0 • RAJAVITHI HOSPITAL</div>' +
          '<div style="font-family:Prompt,Inter,sans-serif;font-size:17px;font-weight:800;color:#0f172a;margin-top:4px;">' +
            escapeHtml(isEn ? (tpl.orgTitleEN || FALLBACK_TEMPLATE.orgTitleEN) : (tpl.orgTitleTH || FALLBACK_TEMPLATE.orgTitleTH)) +
          '</div>' +
          '<div style="font-size:12px;color:#64748b;margin-top:2px;">' +
            escapeHtml(isEn ? 'Department of Medical Services, Ministry of Public Health, Thailand' : 'กรมการแพทย์ กระทรวงสาธารณสุข • มาตรฐานปี 2027') +
          '</div>' +
        '</div>' +
        '<div style="text-align:right;font-family:JetBrains Mono,monospace;font-size:11px;color:#475569;flex-shrink:0;">' +
          '<div><strong>REF:</strong> ' + escapeHtml(certCode) + '</div>' +
          '<div style="margin-top:4px;"><strong>' + (isEn ? 'DATE:' : 'วันที่:') + '</strong> ' + escapeHtml(issuedDate) + '</div>' +
        '</div>' +
      '</div>' +

      '<div style="text-align:center;margin-bottom:28px;">' +
        '<h1 style="font-family:Prompt,Inter,sans-serif;font-size:21px;font-weight:800;color:#1e293b;margin:0;">' +
          escapeHtml(isEn ? creditMeta.letterHeadingEN : creditMeta.letterHeadingTH) +
        '</h1>' +
        '<div style="width:90px;height:3px;background:linear-gradient(90deg,#247870,#c5a059,#d9486b);margin:10px auto 0;border-radius:99px;"></div>' +
      '</div>' +

      '<div style="font-size:15px;line-height:1.85;color:#1e293b;space-y:14px;">' +
        '<p style="margin:0 0 16px;">' +
          (isEn
            ? 'This letter officially certifies that the individual named below has successfully fulfilled all clinical training, simulation, and assessment requirements prescribed by the Center of Excellence in Organ Transplantation, Rajavithi Hospital:'
            : 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี ขอรับรองว่าผู้มีรายชื่อดังต่อไปนี้ ได้สำเร็จการอบรมและผ่านเกณฑ์การประเมินสมรรถนะครบถ้วนตามมาตรฐานหลักสูตร:') +
        '</p>' +

        '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:14px;padding:18px 22px;margin:18px 0;font-size:14px;line-height:1.8;">' +
          '<div><strong>' + (isEn ? 'Full Name:' : 'ชื่อ–นามสกุล:') + '</strong> ' + escapeHtml(displayName) + '</div>' +
          '<div><strong>' + escapeHtml(isEn ? creditMeta.licenseLabelEN : creditMeta.licenseLabelTH) + ':</strong> <span style="font-family:JetBrains Mono,monospace;color:#0f766e;font-weight:700;">' + escapeHtml(refId || '-') + '</span></div>' +
          '<div><strong>' + (isEn ? 'Affiliation:' : 'สังกัด / หน่วยงาน:') + '</strong> ' + escapeHtml(orgLine + countryLine) + '</div>' +
          '<div><strong>' + (isEn ? 'Program:' : 'หลักสูตร:') + '</strong> ' + escapeHtml(courseTitle) + '</div>' +
          '<div><strong>' + (isEn ? 'Credential Details:' : 'การรับรอง:') + '</strong> ' + escapeHtml(isEn ? creditMeta.lineTextEN : creditMeta.lineTextTH) + '</div>' +
          '<div><strong>' + (isEn ? 'Assessment Status:' : 'ผลการประเมิน:') + '</strong> ' + escapeHtml(u.posttest || (isEn ? 'Passed (≥ 80%)' : 'ผ่านเกณฑ์มาตรฐาน (≥ 80%)')) +
            (typeof u.skillLabLastScore === 'number' ? ('  •  AI Skill Lab: ' + u.skillLabLastScore + '/100') : '') + '</div>' +
        '</div>' +

        '<p style="margin:16px 0 28px;">' +
          (isEn
            ? ('This official digital verification letter is issued for professional portfolio, academic credit reference, and institutional verification purposes (' + hoursStr + ' training hours). Authenticity may be confirmed online at any time by scanning the QR Code below.')
            : ('หนังสือรับรองฉบับนี้ให้ไว้เพื่อเป็นหลักฐานแสดงการสำเร็จการฝึกอบรมและพัฒนาสมรรถนะวิชาชีพ (จำนวน ' + hoursStr + ' ชั่วโมง) สามารถตรวจสอบความถูกต้องของเอกสารผ่านระบบออนไลน์ได้ตลอดเวลาโดยสแกน QR Code ด้านล่าง')) +
        '</p>' +
      '</div>' +

      '<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-top:42px;padding-top:20px;border-top:1px dashed #cbd5e1;">' +
        '<div style="text-align:center;">' +
          '<img src="' + qrSrc + '" alt="Verification QR" style="width:104px;height:104px;border:1px solid #cbd5e1;border-radius:10px;padding:4px;background:#fff;" />' +
          '<div style="font-family:JetBrains Mono,monospace;font-size:9.5px;color:#247870;font-weight:700;margin-top:4px;">VERIFY AT LEARN.COERJ.COM</div>' +
        '</div>' +
        '<div style="text-align:center;min-width:250px;">' +
          (tpl.signatureUrl ? ('<img src="' + escapeHtml(tpl.signatureUrl) + '" alt="Signature" style="max-height:54px;margin:0 auto 6px;display:block;" />') : '<div style="height:44px;"></div>') +
          '<div style="border-top:1.5px solid #94a3b8;padding-top:8px;font-family:Prompt,Inter,sans-serif;font-size:14px;font-weight:700;color:#0f172a;">' +
            escapeHtml(isEn ? (tpl.signerNameEN || FALLBACK_TEMPLATE.signerNameEN) : (tpl.signerName || FALLBACK_TEMPLATE.signerName)) +
          '</div>' +
          '<div style="font-size:12px;color:#64748b;margin-top:2px;">' +
            escapeHtml(isEn ? (tpl.signerPositionEN || FALLBACK_TEMPLATE.signerPositionEN) : (tpl.signerPosition || FALLBACK_TEMPLATE.signerPosition)) +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /**
   * เปิดหน้าต่างหนังสือรับรองการสำเร็จการอบรม A4 แบบ 2 ภาษา (สลับ TH | EN และสั่งพิมพ์/บันทึก PDF ได้ทันที)
   */
  function openCertificationLetter(userObj, tplInput, cneuInput, courseObj, initialLang) {
    if (!global.document || !global.document.body) return;
    injectLetterModalStyles();

    var existing = global.document.getElementById('rjCertLetterModal');
    if (existing) existing.remove();

    var currentLang = resolveCertLang(initialLang, tplInput);
    var modal = global.document.createElement('div');
    modal.id = 'rjCertLetterModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');

    var bar = global.document.createElement('div');
    bar.id = 'rjCertLetterBar';

    var sheet = global.document.createElement('article');
    sheet.id = 'rjCertLetterSheet';

    function closeModal() {
      global.document.body.classList.remove('rj-printing-letter');
      if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
    }

    function renderAll() {
      var isEn = currentLang === 'en';
      bar.innerHTML =
        '<div class="rj-lt-seg">' +
          '<button type="button" data-lt-lang="th" class="rj-lt-btn' + (currentLang === 'th' ? ' is-active' : '') + '">🇹🇭 ภาษาไทย</button>' +
          '<button type="button" data-lt-lang="en" class="rj-lt-btn' + (currentLang === 'en' ? ' is-active' : '') + '">🇬🇧 English</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span style="font-family:JetBrains Mono,monospace;font-size:10px;color:#5eead4;padding:4px 10px;border-radius:999px;background:rgba(20,184,166,0.14);border:1px solid rgba(94,234,212,0.28);">✓ VERIFIED A4</span>' +
          '<button type="button" id="rjLtPrintBtn" class="rj-lt-btn is-teal">' + (isEn ? '🖨️ Print / Save PDF' : '🖨️ พิมพ์ / บันทึก PDF') + '</button>' +
          '<button type="button" id="rjLtCloseBtn" class="rj-lt-btn">' + (isEn ? '✕ Close' : '✕ ปิด') + '</button>' +
        '</div>';

      sheet.innerHTML = renderLetterSheetHtml({
        user: userObj,
        tpl: tplInput,
        cneu: cneuInput,
        course: courseObj,
        lang: currentLang
      });

      bar.querySelectorAll('[data-lt-lang]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentLang = btn.getAttribute('data-lt-lang') === 'en' ? 'en' : 'th';
          renderAll();
        });
      });
      var printBtn = bar.querySelector('#rjLtPrintBtn');
      if (printBtn) {
        printBtn.addEventListener('click', function () {
          global.document.body.classList.add('rj-printing-letter');
          var done = function () { global.document.body.classList.remove('rj-printing-letter'); };
          global.addEventListener('afterprint', done, { once: true });
          setTimeout(function () {
            try { global.print(); } finally { setTimeout(done, 1500); }
          }, 120);
        });
      }
      var closeBtn = bar.querySelector('#rjLtCloseBtn');
      if (closeBtn) closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) closeModal();
    });

    modal.appendChild(bar);
    modal.appendChild(sheet);
    global.document.body.appendChild(modal);
    renderAll();
  }

  // ============================================================================
  // 6. PROFESSION-AWARE & PDPA-SAFE PUBLIC REGISTRY PAYLOAD (ZERO PASSPORT/EMAIL)
  // ============================================================================

  function buildPublicCertPayload(params) {
    var p = params || {};
    var u = p.user || {};
    var tpl = Object.assign({}, FALLBACK_TEMPLATE, p.certTemplate || {});
    var cneu = p.cneuConfig || {};
    var allowPublicCneu = Boolean(SHOW_PUBLIC_CNEU || tpl.showPublicCneu === true || cneu.showPublicCneu === true);
    var creditMeta = getCertificateCreditMeta(u, tpl, cneu, { hidePublicCneu: !allowPublicCneu });
    var isNurseReal = isNurseCneuEligible(u);
    var isIntl = isInternationalLearner(u);
    var refId = resolveReferenceId(u);

    return {
      code: p.code,
      name: p.finalName || u.name || 'ผู้สำเร็จการอบรม',
      nameEN: p.nameEN || u.nameEN || '',
      license: refId || p.license || u.license || u.id || '',
      learnerRefCode: refId,
      learnerTrack: isIntl ? 'international' : 'thai',
      country: isIntl ? (u.country || 'International') : 'Thailand',
      position: u.position || 'บุคลากรทางการแพทย์',
      professionGroup: creditMeta.professionGroup,
      cneuEligible: isNurseReal,
      creditType: creditMeta.creditType,
      creditLabelTH: creditMeta.lineTextTH,
      creditLabelEN: creditMeta.lineTextEN,
      trainingHours: creditMeta.trainingHours,
      hospital: p.finalHospital || u.hospital || '',
      department: isIntl ? 'International' : (u.department || ''),
      province: u.province || '',
      courseTitleTH: tpl.courseTitleTH,
      courseTitleEN: tpl.courseTitleEN || '',
      orgTitleTH: tpl.orgTitleTH,
      orgTitleEN: tpl.orgTitleEN || FALLBACK_TEMPLATE.orgTitleEN,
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
  // 7. PNG / PDF EXPORTERS & LEGACY PRINT COMPATIBILITY
  // ============================================================================

  function downloadCanvasAsPng(canvas, code, lang) {
    if (!canvas) return false;
    try {
      var suffix = lang ? ('_' + String(lang).toUpperCase()) : '';
      var a = global.document.createElement('a');
      a.href = canvas.toDataURL('image/png', 1.0);
      a.download = 'Certificate' + suffix + '_' + (code || 'organcloud') + '.png';
      global.document.body.appendChild(a);
      a.click();
      global.document.body.removeChild(a);
      return true;
    } catch (err) {
      console.warn('PNG export error:', err);
      return false;
    }
  }

  function downloadCanvasAsPdf(canvas, code, lang) {
    if (!canvas) return { ok: false, format: 'none' };
    try {
      var jsPDFCtor = global.jspdf && global.jspdf.jsPDF;
      if (!jsPDFCtor) {
        var pngOk = downloadCanvasAsPng(canvas, code, lang);
        return { ok: pngOk, format: 'png' };
      }
      var suffix = lang ? ('_' + String(lang).toUpperCase()) : '';
      var pdf = new jsPDFCtor({ orientation: 'landscape', unit: 'mm', format: 'a4' });
      var imgData = canvas.toDataURL('image/png', 1.0);
      pdf.addImage(imgData, 'PNG', 0, 0, 297, 210);
      pdf.save('Certificate' + suffix + '_' + (code || 'organcloud') + '.pdf');
      return { ok: true, format: 'pdf' };
    } catch (err) {
      console.warn('PDF export fallback to PNG:', err);
      var ok = downloadCanvasAsPng(canvas, code, lang);
      return { ok: ok, format: 'png' };
    }
  }

  function printIndividualCneuLetter() {
    if (!global.document || !global.document.body) return;
    var cleaned = false;
    var cleanup = function () {
      if (cleaned) return;
      cleaned = true;
      global.document.body.classList.remove('printing-cneu-letter');
    };
    global.document.body.classList.add('printing-cneu-letter');
    try { global.addEventListener('afterprint', cleanup, { once: true }); } catch (_) {}
    setTimeout(function () {
      try { global.print(); } finally { setTimeout(cleanup, 1500); }
    }, 150);
  }

  global.RJCLOUD_CERT = {
    version: '2027.102-luxury-bilingual',
    SHOW_PUBLIC_CNEU: SHOW_PUBLIC_CNEU,
    resolveCertLang: resolveCertLang,
    isInternationalLearner: isInternationalLearner,
    resolveReferenceId: resolveReferenceId,
    resolveProfessionGroup: resolveProfessionGroup,
    isNurseCneuEligible: isNurseCneuEligible,
    getCertificateCreditMeta: getCertificateCreditMeta,
    loadImageSafe: loadImageSafe,
    waitFontsReadySafe: waitFontsReadySafe,
    formatDateByLang: formatDateByLang,
    buildVerifyUrl: buildVerifyUrl,
    drawRealQrOnCanvas: drawRealQrOnCanvas,
    drawMinimalistCertificate: drawMinimalistCertificate,
    drawCertificate: drawCertificate,
    openCertificationLetter: openCertificationLetter,
    buildPublicCertPayload: buildPublicCertPayload,
    downloadCanvasAsPng: downloadCanvasAsPng,
    downloadCanvasAsPdf: downloadCanvasAsPdf,
    printIndividualCneuLetter: printIndividualCneuLetter
  };
})(typeof window !== 'undefined' ? window : globalThis);
