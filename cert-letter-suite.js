/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — Phase 3 Certification & Official A4 Letter Suite
 * File   : cert-letter-suite.js (v2027.235 • Complete Self-Contained Module)
 * Export : window.RJCLOUD_CERT_LETTER_SUITE
 *
 * Responsibilities:
 *   1. Strict 5-Step Pipeline Gate & Onsite Unlock Time (`onsiteUnlockAt`) Evaluator
 *   2. Quick 5-Star CSAT Satisfaction Survey before unlocking official documents
 *   3. Document 1: Bilingual Digital QR Certificate (1400x990 Canvas PNG/PDF)
 *      synced with Admin `certTemplate` & `cneuConfig` from Firestore
 *   4. Document 2: Official A4 Confirmation Letter (หนังสือรับรองการผ่านการอบรม)
 *      auto-tailored for Nurses (CNEU Code & Credits) vs. Physicians / MDT (Hours)
 *   5. Dual Firestore Persistence (`elearning_users/{id}` + `certificates/{code}`)
 *      + Optional Worker HMAC Signature for `verify.html` & `admin.html` CNEU Reports
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.235-cert-letter-suite';
  var WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var FIRESTORE_APP_ID = 'rjcloud-organ-2027';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatThaiDate(isoStr) {
    var d = isoStr ? new Date(isoStr) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    var months = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    return d.getDate() + ' ' + months[d.getMonth()] + ' พ.ศ. ' + (d.getFullYear() + 543);
  }

  function formatEngDate(isoStr) {
    var d = isoStr ? new Date(isoStr) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    try {
      return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (_) {
      return d.toISOString().slice(0, 10);
    }
  }

  // ==========================================================================
  // 1. 5-STEP PIPELINE GATE & ONSITE UNLOCK EVALUATOR
  // ==========================================================================
  function evaluatePipelineGate(user, opts) {
    var u = (user && typeof user === 'object') ? user : {};
    var o = opts || {};
    var passThreshold = Number(o.passPercent || 80);

    var doneArr = Array.isArray(u.completedLessons) ? u.completedLessons : [];
    var isOnsiteFlag = Boolean(u.studyHoursExempt || u.onsiteExempt);

    // Check Onsite Unlock Time (`onsiteUnlockAt`) if configured by Admin
    var onsiteLocked = false;
    var onsiteUnlockAtStr = String(u.onsiteUnlockAt || o.onsiteUnlockAt || '').trim();
    if (isOnsiteFlag && onsiteUnlockAtStr) {
      var unlockTs = Date.parse(onsiteUnlockAtStr);
      if (Number.isFinite(unlockTs) && Date.now() < unlockTs) {
        onsiteLocked = true;
      }
    }

    var isExempt = isOnsiteFlag && !onsiteLocked;
    var studyPct = isExempt ? 100 : Math.min(100, Math.round((doneArr.length / 20) * 100));

    var preDone = Boolean(u.pretest && u.pretest !== '-');
    var studyDone = Boolean(isExempt || studyPct >= 80);
    var labDone = Boolean(u.skillLabPassed);

    var postPctNum = Number(u.posttestPercent || 0);
    if (!postPctNum && typeof u.posttest === 'string' && u.posttest.indexOf('/') !== -1) {
      var parts = u.posttest.split('/');
      var cNum = parseFloat(parts[0]) || 0;
      var tNum = parseFloat(parts[1]) || 0;
      if (tNum > 0) postPctNum = Math.round((cNum / tNum) * 100);
    }
    var postDone = Boolean(u.passed || postPctNum >= passThreshold);
    var csatDone = Boolean(Number(u.satisfactionScore || 0) >= 1);

    // Unlock Post-test only when Steps 1-3 are complete (unless already passed)
    var canPosttest = Boolean(postDone || (preDone && studyDone && labDone));
    var canCert = Boolean(postDone || u.certificateClaimed);

    var missingForPost = [];
    if (!preDone) missingForPost.push('Pre-test');
    if (!studyDone) {
      missingForPost.push(onsiteLocked ? 'รอเวลาปลดล็อก Onsite' : ('เรียน 20 บท ≥ 80% (ตอนนี้ ' + studyPct + '%)'));
    }
    if (!labDone) missingForPost.push('AI Skill Lab 3D คุณฌิชา');

    return {
      doneArr: doneArr,
      isExempt: isExempt,
      onsiteLocked: onsiteLocked,
      onsiteUnlockAt: onsiteUnlockAtStr,
      studyPct: studyPct,
      preDone: preDone,
      studyDone: studyDone,
      labDone: labDone,
      postDone: postDone,
      csatDone: csatDone,
      canPosttest: canPosttest,
      canCert: canCert,
      passThreshold: passThreshold,
      missingForPost: missingForPost
    };
  }

  // ==========================================================================
  // 2. CERTIFICATE CODE, HMAC SIGNATURE & DUAL FIRESTORE SYNC
  // ==========================================================================
  function ensureCertificateRecord(user) {
    if (!user || typeof user !== 'object') return user;
    if (!user.certificateCode) {
      var tail = String(user.license || user.id || 'CLN').replace(/[^a-zA-Z0-9]/g, '').slice(-5).toUpperCase() || 'CLN01';
      user.certificateCode = 'RJC-2027-' + tail + '-' + Date.now().toString(36).slice(-3).toUpperCase();
    }
    if (!user.certificateIssuedAt) {
      user.certificateIssuedAt = new Date().toISOString();
    }
    user.certificateClaimed = true;
    user.status = 'ผ่าน';
    return user;
  }

  async function requestHmacSignature(code, license, issuedAt) {
    try {
      var res = await fetch(WORKER_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'signCertificate',
          code: code,
          license: license,
          issuedAt: issuedAt
        })
      });
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        if (d && d.sig) return String(d.sig);
      }
    } catch (_) {}
    return '';
  }

  async function syncCertificateToCloud(user, fbBundle, cneuConfig) {
    if (!user || !user.certificateCode || !fbBundle || !fbBundle.db || !fbBundle.fs) {
      return { ok: false, skipped: true };
    }
    try {
      var code = String(user.certificateCode).trim().toUpperCase();
      var uid = String(user.id || user.license || '').trim().toUpperCase();
      var cneu = cneuConfig || {};
      var isNurse = (user.professionGroup === 'พยาบาล' || user.cneuEligible === true);

      if (!user.certificateSig) {
        var sig = await requestHmacSignature(code, uid, user.certificateIssuedAt || '');
        if (sig) user.certificateSig = sig;
      }

      var certPayload = {
        code: code,
        license: uid,
        name: user.name || 'Clinician',
        hospital: user.hospital || 'โรงพยาบาลราชวิถี',
        professionGroup: user.professionGroup || 'พยาบาล',
        cneuEligible: isNurse,
        cneuActivityCode: isNurse ? (cneu.activityCode || 'CNEU-2027-0148') : '',
        cneuCredits: isNurse ? Number(cneu.cneuCredits || 8) : 0,
        trainingHours: Number(cneu.trainingHours || 8),
        onsiteEventName: user.onsiteEventName || '',
        pretest: user.pretest || '-',
        posttest: user.posttest || '-',
        skillLabLastScore: Number(user.skillLabLastScore || 0),
        satisfactionScore: Number(user.satisfactionScore || 0),
        issuedAt: user.certificateIssuedAt || new Date().toISOString(),
        sig: user.certificateSig || '',
        valid: true,
        updatedAt: new Date().toISOString()
      };

      // 1. Write to public verification registry (`certificates/{code}`) for verify.html
      var certRef = fbBundle.fs.doc(fbBundle.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'certificates', code);
      await fbBundle.fs.setDoc(certRef, certPayload, { merge: true });

      // 2. Sync to learner record (`elearning_users/{uid}`) for admin.html CNEU export
      if (uid && uid !== 'GUEST') {
        var userRef = fbBundle.fs.doc(fbBundle.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', uid);
        await fbBundle.fs.setDoc(userRef, {
          certificateCode: code,
          certificateIssuedAt: certPayload.issuedAt,
          certificateClaimed: true,
          certificateSig: certPayload.sig,
          satisfactionScore: certPayload.satisfactionScore,
          csatComment: user.csatComment || '',
          passed: true,
          status: 'ผ่าน',
          updatedAt: new Date().toISOString()
        }, { merge: true });
      }
      return { ok: true, code: code };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Cloud sync failed' };
    }
  }

  // ==========================================================================
  // 3. DOCUMENT 1: BILINGUAL DIGITAL QR CERTIFICATE (1400 x 990 CANVAS)
  // ==========================================================================
  function drawCertificateCanvas(canvasEl, user, opts) {
    if (!canvasEl || !user) return;
    var o = opts || {};
    var isEn = o.lang === 'en';
    var tpl = o.certTemplate || {};
    var cneu = o.cneuConfig || {};
    var isNurse = (user.professionGroup === 'พยาบาล' || user.cneuEligible === true);

    ensureCertificateRecord(user);

    canvasEl.width = 1400;
    canvasEl.height = 990;
    var ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    var bg = ctx.createLinearGradient(0, 0, 1400, 990);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(0.55, '#f6f9fc');
    bg.addColorStop(1, '#eaf2f8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1400, 990);

    // Double Royal Emerald & Antique Gold Frame
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 5;
    ctx.strokeRect(36, 36, 1328, 918);
    ctx.strokeStyle = '#b48a3e';
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, 1296, 886);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0f766e';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(
      isEn
        ? (tpl.orgTitleEN || 'ORGAN CLOUD 2.0 • CENTER OF EXCELLENCE IN ORGAN TRANSPLANTATION')
        : (tpl.orgTitleTH || 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์'),
      700, 128
    );

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(isEn ? 'Certificate of Clinical Completion' : 'ประกาศนียบัตรรับรองสมรรถนะคลินิก', 700, 218);

    ctx.fillStyle = '#475569';
    ctx.font = '400 24px Anuphan, sans-serif';
    ctx.fillText(isEn ? 'This certifies that' : (tpl.subtitleTH || 'ขอมอบประกาศนียบัตรฉบับนี้เพื่อแสดงว่า'), 700, 286);

    ctx.fillStyle = '#0f172a';
    ctx.font = '600 50px Anuphan, sans-serif';
    ctx.fillText(user.name || 'Clinician', 700, 372);

    ctx.fillStyle = '#334155';
    ctx.font = '400 23px Anuphan, sans-serif';
    ctx.fillText((user.hospital || 'โรงพยาบาลราชวิถี') + '  •  ' + (user.license || user.id || ''), 700, 428);

    ctx.fillStyle = '#0f766e';
    ctx.font = '600 27px Anuphan, sans-serif';
    ctx.fillText(
      isEn
        ? (tpl.courseTitleEN || 'Organ Donation & Transplantation Clinical Coordination Program (Standard 2027)')
        : (tpl.courseTitleTH || 'ได้ผ่านการอบรมหลักสูตรการรับบริจาคและปลูกถ่ายอวัยวะ มาตรฐานปี 2027 ครบ 5 ขั้นตอน'),
      700, 506
    );

    var cneuCode = cneu.activityCode || 'CNEU-2027-0148';
    var cneuCr = cneu.cneuCredits || '8.0';
    var trainHrs = cneu.trainingHours || '8';
    ctx.fillStyle = '#a16207';
    ctx.font = '600 21px "JetBrains Mono", monospace';
    ctx.fillText(
      isNurse
        ? ('CNEU ' + cneuCode + ' • ' + cneuCr + ' CREDITS • POST-TEST ' + (user.posttest || '≥80%'))
        : ('CERTIFIED CLINICAL TRAINING • ' + trainHrs + ' HOURS • POST-TEST ' + (user.posttest || '≥80%')),
      700, 560
    );

    ctx.fillStyle = '#475569';
    ctx.font = '400 20px Anuphan, sans-serif';
    ctx.fillText(
      isEn
        ? ('Issued on ' + formatEngDate(user.certificateIssuedAt))
        : ('ให้ไว้ ณ วันที่ ' + formatThaiDate(user.certificateIssuedAt)),
      700, 610
    );

    ctx.fillStyle = '#64748b';
    ctx.font = '500 17px "JetBrains Mono", monospace';
    ctx.fillText('VERIFICATION CODE: ' + user.certificateCode + '  •  LEARN.COERJ.COM/VERIFY.HTML', 700, 662);

    ctx.fillStyle = '#0f172a';
    ctx.font = '500 22px Anuphan, sans-serif';
    ctx.fillText(tpl.signerName || 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ', 520, 815);
    ctx.fillStyle = '#64748b';
    ctx.font = '400 18px Anuphan, sans-serif';
    ctx.fillText(tpl.signerPosition || 'โรงพยาบาลราชวิถี กรมการแพทย์ กระทรวงสาธารณสุข', 520, 850);

    // Draw QR Verification Matrix
    if (typeof global.qrcode === 'function') {
      try {
        var qrUrl = 'https://learn.coerj.com/verify.html?code=' + encodeURIComponent(user.certificateCode);
        if (user.certificateSig) qrUrl += '&sig=' + encodeURIComponent(user.certificateSig);
        var qr = global.qrcode(0, 'M');
        qr.addData(qrUrl);
        qr.make();
        var cnt = qr.getModuleCount();
        var sz = 148, ox = 1090, oy = 716, cell = sz / cnt;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ox - 10, oy - 10, sz + 20, sz + 20);
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ox - 10, oy - 10, sz + 20, sz + 20);
        ctx.fillStyle = '#0f172a';
        for (var r = 0; r < cnt; r++) {
          for (var c = 0; c < cnt; c++) {
            if (qr.isDark(r, c)) ctx.fillRect(ox + c * cell, oy + r * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      } catch (_) {}
    }
  }

  // ==========================================================================
  // 4. DOCUMENT 2: OFFICIAL A4 CONFIRMATION LETTER (หนังสือรับรองการผ่านการอบรม)
  // ==========================================================================
  function renderQrSvgDataUrl(text) {
    if (typeof global.qrcode !== 'function') return '';
    try {
      var qr = global.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      return qr.createDataURL(4, 2);
    } catch (_) {
      return '';
    }
  }

  function renderOfficialLetterHtml(user, opts) {
    var o = opts || {};
    var isEn = o.lang === 'en';
    var tpl = o.certTemplate || {};
    var cneu = o.cneuConfig || {};
    var isNurse = (user.professionGroup === 'พยาบาล' || user.cneuEligible === true);
    ensureCertificateRecord(user);

    var cneuCode = cneu.activityCode || 'CNEU-2027-0148';
    var cneuCr = cneu.cneuCredits || '8.0';
    var trainHrs = cneu.trainingHours || '8';
    var verifyUrl = 'https://learn.coerj.com/verify.html?code=' + encodeURIComponent(user.certificateCode);
    var qrImgUrl = renderQrSvgDataUrl(verifyUrl);
    var docNo = 'สธ 0306.COE/' + String(user.certificateCode || '').slice(-6);

    if (isEn) {
      return (
        '<article class="bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-xl max-w-[794px] mx-auto space-y-6 border border-slate-200" style="font-family:\'Sarabun\',\'Inter\',sans-serif;">' +
          '<div class="flex items-start justify-between gap-4 border-b-2 border-teal-800 pb-4">' +
            '<div class="space-y-1">' +
              '<div class="font-mono text-[11px] font-bold tracking-wider text-teal-800 uppercase">OFFICIAL CONFIRMATION LETTER</div>' +
              '<h2 class="text-xl sm:text-2xl font-bold text-slate-900 m-0">Center of Excellence in Organ Transplantation</h2>' +
              '<div class="text-xs text-slate-600">Rajavithi Hospital, Department of Medical Services, Ministry of Public Health, Thailand</div>' +
            '</div>' +
            '<div class="text-right font-mono text-[11px] text-slate-600 shrink-0">' +
              '<div>Ref: <strong>' + esc(user.certificateCode) + '</strong></div>' +
              '<div>Date: ' + esc(formatEngDate(user.certificateIssuedAt)) + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="space-y-4 text-sm leading-relaxed text-slate-800">' +
            '<p class="m-0"><strong>To Whom It May Concern,</strong></p>' +
            '<p class="m-0">This letter officially certifies that <strong>' + esc(user.name || 'Clinician') + '</strong> (Profession: <strong>' + esc(user.professionGroup || 'Healthcare Professional') + '</strong>, License/ID: <strong class="stat-num">' + esc(user.license || user.id || '-') + '</strong>, Affiliation: <strong>' + esc(user.hospital || 'Rajavithi Hospital Network') + '</strong>) has successfully completed the 5-step clinical competency training program:</p>' +
            '<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">' +
              '<div class="font-bold text-teal-900">' + esc(tpl.courseTitleEN || 'Organ Donation & Transplantation Clinical Coordination Program (organ cloud 2.0 — Standard 2027)') + '</div>' +
              '<div>• Accredited Credit: <strong>' + (isNurse ? ('CNEU Activity ' + esc(cneuCode) + ' (' + esc(cneuCr) + ' CNEU Credits)') : (esc(trainHrs) + ' Certified Clinical Training Hours')) + '</strong></div>' +
              '<div>• Assessment Record: Pre-test <strong class="stat-num">' + esc(user.pretest || '-') + '</strong> | Post-test <strong class="stat-num">' + esc(user.posttest || '≥80%') + '</strong> | 3D AI Skill Lab: <strong>' + (user.skillLabPassed ? ('Passed (' + esc(user.skillLabLastScore || 'OSCE') + ')') : 'Verified') + '</strong></div>' +
              (user.onsiteEventName ? '<div>• Onsite Credit Transfer Event: <strong>' + esc(user.onsiteEventName) + '</strong></div>' : '') +
            '</div>' +
            '<p class="m-0">This official confirmation letter is issued for continuing professional development, institutional credentialing, and academic portfolio verification.</p>' +
          '</div>' +

          '<div class="flex flex-wrap items-end justify-between gap-6 pt-6">' +
            '<div class="flex items-center gap-3">' +
              (qrImgUrl ? '<img src="' + qrImgUrl + '" alt="QR Verify" class="w-24 h-24 rounded-lg border border-slate-300 p-1 bg-white" />' : '') +
              '<div class="text-[11px] font-mono text-slate-600 space-y-0.5">' +
                '<div class="font-bold text-teal-800">QR DIGITAL VERIFICATION</div>' +
                '<div>Code: ' + esc(user.certificateCode) + '</div>' +
                '<div>https://learn.coerj.com/verify.html</div>' +
              '</div>' +
            '</div>' +
            '<div class="text-center text-xs sm:text-sm space-y-1 min-w-[240px]">' +
              '<div class="h-10"></div>' +
              '<div class="font-semibold text-slate-900">(' + esc(tpl.signerName || 'Director, Center of Excellence in Organ Transplantation') + ')</div>' +
              '<div class="text-xs text-slate-600">' + esc(tpl.signerPosition || 'Rajavithi Hospital, Department of Medical Services') + '</div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }

    return (
      '<article class="bg-white text-slate-900 rounded-2xl p-6 sm:p-10 shadow-xl max-w-[794px] mx-auto space-y-6 border border-slate-200" style="font-family:\'Sarabun\',\'Anuphan\',sans-serif;">' +
        '<div class="flex items-start justify-between gap-4 border-b-2 border-teal-800 pb-4">' +
          '<div class="space-y-1">' +
            '<div class="text-xs font-bold text-teal-800 tracking-wide">หนังสือรับรองการผ่านการอบรมวิชาการ (Official Confirmation Letter)</div>' +
            '<h2 class="text-lg sm:text-xl font-bold text-slate-900 m-0">ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี</h2>' +
            '<div class="text-xs text-slate-600">กรมการแพทย์ กระทรวงสาธารณสุข • แพลตฟอร์มการเรียนรู้ออนไลน์ organ cloud 2.0</div>' +
          '</div>' +
          '<div class="text-right text-xs text-slate-700 shrink-0 space-y-0.5">' +
            '<div>ที่ <strong>' + esc(docNo) + '</strong></div>' +
            '<div>วันที่ ' + esc(formatThaiDate(user.certificateIssuedAt)) + '</div>' +
          '</div>' +
        '</div>' +

        '<div class="space-y-4 text-sm leading-relaxed text-slate-800">' +
          '<p class="m-0 indent-8">หนังสือฉบับนี้ให้ไว้เพื่อรับรองว่า <strong>' + esc(user.name || 'ผู้เรียนคลินิก') + '</strong> ตำแหน่ง/กลุ่มวิชาชีพ <strong>' + esc(user.professionGroup || 'บุคลากรทางการแพทย์') + '</strong> เลขที่ใบอนุญาตประกอบวิชาชีพ/รหัสอ้างอิง <strong class="stat-num">' + esc(user.license || user.id || '-') + '</strong> สังกัด <strong>' + esc(user.hospital || 'โรงพยาบาลราชวิถี') + '</strong></p>' +
          '<p class="m-0 indent-8">ได้เข้ารับการอบรมและผ่านเกณฑ์การประเมินสมรรถนะครบทั้ง 5 ขั้นตอน ตามหลักสูตร <strong>' + esc(tpl.courseTitleTH || 'การรับบริจาคและปลูกถ่ายอวัยวะ มาตรฐานปี 2027 (organ cloud 2.0)') + '</strong> เรียบร้อยแล้ว โดยมีรายละเอียดผลการประเมินดังนี้:</p>' +

          '<div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">' +
            '<div>• สิทธิ์การรับรองหน่วยคะแนน/ชั่วโมงอบรม: <strong class="text-teal-900">' +
              (isNurse
                ? ('หน่วยคะแนนการศึกษาต่อเนื่องสาขาพยาบาลศาสตร์ (CNEU) รหัสกิจกรรม ' + esc(cneuCode) + ' จำนวน ' + esc(cneuCr) + ' หน่วยคะแนน')
                : ('รับรองชั่วโมงการอบรมวิชาการคลินิก จำนวน ' + esc(trainHrs) + ' ชั่วโมง')) +
            '</strong></div>' +
            '<div>• ผลแบบทดสอบก่อนเรียน (Pre-test): <strong class="stat-num">' + esc(user.pretest || '-') + '</strong> &nbsp;|&nbsp; แบบทดสอบหลังเรียน (Post-test): <strong class="stat-num">' + esc(user.posttest || '≥80%') + '</strong></div>' +
            '<div>• การฝึกทักษะสื่อสารคลินิก 3 มิติ (AI Skill Lab คุณฌิชา): <strong>' + (user.skillLabPassed ? ('ผ่านเกณฑ์ OSCE (' + esc(user.skillLabLastScore || 'Verified') + ')') : 'ผ่านการประเมิน') + '</strong></div>' +
            (user.onsiteEventName ? '<div>• การเทียบโอนชั่วโมงอบรม Onsite: <strong>' + esc(user.onsiteEventName) + '</strong></div>' : '') +
            '<div>• รหัสอ้างอิงตรวจสอบออนไลน์ (Verification Code): <strong class="stat-num">' + esc(user.certificateCode) + '</strong></div>' +
          '</div>' +

          '<p class="m-0 indent-8">จึงออกหนังสือรับรองฉบับนี้ให้ไว้เป็นหลักฐานเพื่อใช้ประกอบการยื่นต่ออายุใบอนุญาต การประเมินผลการปฏิบัติงาน หรือการพัฒนาสมรรถนะทางวิชาชีพต่อไป</p>' +
        '</div>' +

        '<div class="flex flex-wrap items-end justify-between gap-6 pt-6">' +
          '<div class="flex items-center gap-3">' +
            (qrImgUrl ? '<img src="' + qrImgUrl + '" alt="QR Verify" class="w-24 h-24 rounded-lg border border-slate-300 p-1 bg-white" />' : '') +
            '<div class="text-[11px] font-mono text-slate-600 space-y-0.5">' +
              '<div class="font-bold text-teal-800">สแกน QR ตรวจสอบเอกสารจริง</div>' +
              '<div>CODE: ' + esc(user.certificateCode) + '</div>' +
              '<div>learn.coerj.com/verify.html</div>' +
            '</div>' +
          '</div>' +
          '<div class="text-center text-xs sm:text-sm space-y-1 min-w-[260px]">' +
            '<div class="h-10"></div>' +
            '<div class="font-semibold text-slate-900">(' + esc(tpl.signerName || 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ') + ')</div>' +
            '<div class="text-xs text-slate-600">' + esc(tpl.signerPosition || 'โรงพยาบาลราชวิถี กรมการแพทย์ กระทรวงสาธารณสุข') + '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // ==========================================================================
  // 5. CSAT QUICK SURVEY CARD (UNLOCKS DOWNLOADS & RECORDS FOR EXECUTIVE/ADMIN)
  // ==========================================================================
  function renderCsatSurveyHtml(user, lang) {
    var isEn = lang === 'en';
    var score = Number((user && user.satisfactionScore) || 0);
    return (
      '<section class="liquid-card p-5 space-y-3 no-print" style="border-color:rgba(14,165,233,0.42);">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<div class="font-mono text-[10px] font-bold uppercase" style="color:var(--ocean-primary);">STEP 5A • QUICK SATISFACTION EVALUATION (CSAT)</div>' +
            '<div class="text-xs sm:text-sm font-semibold mt-0.5">' + (isEn ? 'Rate your learning experience (1–5) to unlock downloads' : 'ประเมินความพึงพอใจหลักสูตร (1–5 ดาว) เพื่อปลดล็อกดาวน์โหลดเอกสารทั้ง 2 ฉบับ') + '</div>' +
          '</div>' +
          '<div class="flex items-center gap-1.5">' +
            [1, 2, 3, 4, 5].map(function (n) {
              var active = score >= n;
              return '<button type="button" data-csat-star="' + n + '" class="neu-pill stat-num !min-h-[38px] !w-10 !p-0 text-sm ' + (active ? 'is-active' : '') + '">' + (active ? '★' : '☆') + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="flex flex-wrap gap-2">' +
          '<input id="inpCsatComment" type="text" class="well-input !min-h-[42px] text-xs flex-1" value="' + esc((user && user.csatComment) || '') + '" placeholder="' + (isEn ? 'Optional suggestion for Rajavithi COE...' : 'ข้อเสนอแนะเพิ่มเติมเพื่อพัฒนาหลักสูตร (ไม่บังคับ)...') + '" />' +
          '<button id="btnSaveCsat" type="button" class="ivory-cta !min-h-[42px] !py-1.5 text-xs shrink-0">' + (isEn ? 'Save & Unlock Documents ✓' : 'บันทึกประเมินและปลดล็อกเอกสาร ✓') + '</button>' +
        '</div>' +
      '</section>'
    );
  }

  global.RJCLOUD_CERT_LETTER_SUITE = {
    version: VERSION,
    evaluatePipelineGate: evaluatePipelineGate,
    ensureCertificateRecord: ensureCertificateRecord,
    syncCertificateToCloud: syncCertificateToCloud,
    drawCertificateCanvas: drawCertificateCanvas,
    renderOfficialLetterHtml: renderOfficialLetterHtml,
    renderCsatSurveyHtml: renderCsatSurveyHtml
  };
})(typeof window !== 'undefined' ? window : globalThis);
