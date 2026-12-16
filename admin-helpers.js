/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — Admin Mission Control (learn.coerj.com/admin.html)
 * File   : admin-helpers.js (Modular Set Admin — File 2/5 • v2027.243)
 * Export : window.RJCLOUD_ADMIN_HELPERS
 * Role   : Constants, defaults, CNEU profession resolvers, 5-step & AI Skill Lab
 *          telemetry, 40-question KPI exam normalizer, QR PNG generator, CSV/R2R
 *          exporters, and 404-free Live Multi-Page Inspector links.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.243-admin-helpers';
  var CORE = global.RJCLOUD_CORE || global.RJLearningCore || {};
  var CERT = global.RJCLOUD_CERT || {};

  // ==========================================================================
  // 1. PRODUCTION CONFIG & DEFAULT TEMPLATES
  // ==========================================================================
  var DEFAULT_WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var BUILTIN_CONFIG = {
    appName: 'organ cloud',
    appId: 'rjcloud-organ-2027',
    contactEmail: 'rjcloud.organ@gmail.com',
    adminEmails: ['rjcloud.organ@gmail.com'],
    theme: { defaultMode: 'light', storageKey: 'rjcloud_theme_v2' },
    learningRules: { minStudyPercent: 80, minPosttestPercent: 80 },
    firebaseConfig: {
      apiKey: 'AIzaSyCpvK0FCVVk9dt0ylHn_VzUStl7540UsbY',
      authDomain: 'rj-cloud-organ.firebaseapp.com',
      projectId: 'rj-cloud-organ',
      storageBucket: 'rj-cloud-organ.firebasestorage.app',
      messagingSenderId: '1030088973707',
      appId: '1:1030088973707:web:8104bb1d90ac6a58f8e38e',
      measurementId: 'G-X5YLDTC6V4'
    },
    gatewayUrl: DEFAULT_WORKER_URL,
    appsScriptUrl: 'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec'
  };

  function getResolvedAdminConfig() {
    if (typeof CORE.getResolvedConfig === 'function') return CORE.getResolvedConfig();
    var ext = global.RJCLOUD_CONFIG || {};
    return Object.assign({}, BUILTIN_CONFIG, ext, {
      theme: Object.assign({}, BUILTIN_CONFIG.theme, ext.theme || {}, { defaultMode: 'light', storageKey: 'rjcloud_theme_v2' }),
      learningRules: Object.assign({}, BUILTIN_CONFIG.learningRules, ext.learningRules || {}),
      firebaseConfig: (ext.firebaseConfig && ext.firebaseConfig.apiKey) ? ext.firebaseConfig : BUILTIN_CONFIG.firebaseConfig,
      gatewayUrl: ext.gatewayUrl || BUILTIN_CONFIG.gatewayUrl,
      appsScriptUrl: ext.appsScriptUrl || BUILTIN_CONFIG.appsScriptUrl
    });
  }

  var CONFIG = getResolvedAdminConfig();
  var THEME_KEY = (CONFIG.theme && CONFIG.theme.storageKey) || 'rjcloud_theme_v2';
  var MIN_STUDY_PERCENT = Number((CONFIG.learningRules && CONFIG.learningRules.minStudyPercent) || 80);
  var MIN_POSTTEST_PERCENT = Number((CONFIG.learningRules && CONFIG.learningRules.minPosttestPercent) || 80);
  var DEFAULT_ONLINE_COURSE_NAME = 'หลักสูตรออนไลน์การรับบริจาคและปลูกถ่ายอวัยวะ (organ cloud 2.0)';
  var PROFESSION_LIST = ['พยาบาล', 'แพทย์', 'บุคลากรสหวิชาชีพ'];

  var SKILLLAB_AXIS_META = [
    { key: 'empathy', labelTH: 'ความเห็นอกเห็นใจ (Empathy)', shortTH: 'Empathy' },
    { key: 'clarity', labelTH: 'ความชัดเจนทางคลินิก (Clarity)', shortTH: 'Clarity' },
    { key: 'decoupling', labelTH: 'การแยกประเด็น (Decoupling)', shortTH: 'Decoupling' },
    { key: 'ethics', labelTH: 'จริยธรรมวิชาชีพ (Ethics)', shortTH: 'Ethics' },
    { key: 'autonomy', labelTH: 'เคารพการตัดสินใจญาติ (Autonomy)', shortTH: 'Autonomy' }
  ];

  var DEFAULT_COURSE_CATALOG = (Array.isArray(CORE.DEFAULT_COURSE_CATALOG) && CORE.DEFAULT_COURSE_CATALOG.length > 0)
    ? CORE.DEFAULT_COURSE_CATALOG
    : [
        {
          id: 'organ_donation_core', code: 'ODC-CORE-2027',
          titleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
          titleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
          subtitleTH: 'มาตรฐานศูนย์ความเป็นเลิศทางการแพทย์ โรงพยาบาลราชวิถี',
          trainingHours: 8, cneuCredits: '8.0', active: true
        },
        {
          id: 'kidney_transplant_surgery', code: 'KTS-SURG-2027',
          titleTH: 'หลักสูตรการผ่าตัดปลูกถ่ายไตและการดูแลผู้ป่วยระยะผ่าตัด',
          titleEN: 'Kidney Transplantation Surgery & Perioperative Care Program',
          subtitleTH: 'สำหรับทีมศัลยกรรม อายุรกรรมโรคไต และพยาบาลห้องผ่าตัด/ICU',
          trainingHours: 8, cneuCredits: '8.0', active: true
        }
      ];

  var DEFAULT_CERT_TEMPLATE = global.DEFAULT_CERT_TEMPLATE || CORE.DEFAULT_CERT_TEMPLATE || {
    certPrefix: 'RJC-2027',
    orgTitleTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ',
    orgTitleEN: 'organ cloud 2.0 • Clinical Organ Donation & Transplantation Network',
    courseTitleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
    courseTitleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
    subtitleTH: 'ขอมอบประกาศนียบัตรฉบับนี้เพื่อแสดงว่า',
    completionTextTH: 'ได้ผ่านการอบรมและประเมินผลตามเกณฑ์มาตรฐานหลักสูตรประจำปี 2027',
    signerName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
    signerPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ',
    logoUrl: '', signatureUrl: ''
  };

  var DEFAULT_CNEU_CONFIG = CORE.DEFAULT_CNEU_CONFIG || {
    logoUrl: '',
    orgName: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
    courseName: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ (organ cloud 2.0)',
    activityCode: 'CNEU-2027-0148',
    batchLabel: 'รุ่นที่ 1 ประจำปีงบประมาณ 2570',
    cneuCredits: '8.0', trainingHours: '8', cmeActivityCode: '', cmeCredits: '',
    dateRange: '1 – 31 มกราคม 2570',
    criteriaText: 'ยืนยันตัวตน OTP + ผ่านเกณฑ์ชั่วโมงอบรม + AI Skill Lab + Post-test ≥ 80%',
    reporterName: 'พว.ผู้ประสานงานโครงการ (ศูนย์รับบริจาคอวัยวะ)',
    reporterPosition: 'ผู้ประสานงานโครงการ',
    approverName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
    approverPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ'
  };

  function buildDefaultOnsiteUnlockLocal() {
    var d = new Date();
    d.setHours(16, 0, 0, 0);
    var pad = function (n) { return String(n).padStart(2, '0'); };
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  var DEFAULT_ONSITE_CONFIG = {
    eventId: 'ONSITE-2570-01',
    targetCourseId: 'organ_donation_core',
    activityTitle: 'การอบรมเชิงปฏิบัติการการรับบริจาคและปลูกถ่ายอวัยวะ รุ่นที่ 1/2570',
    eventDate: '15 มกราคม 2570',
    venueAndOrganizer: 'ห้องประชุมพิบูลสงคราม โรงพยาบาลราชวิถี (ศูนย์ความเป็นเลิศทางการแพทย์ฯ)',
    unlockAtLocal: buildDefaultOnsiteUnlockLocal(),
    unlockAt: new Date(buildDefaultOnsiteUnlockLocal()).toISOString(),
    forceUnlocked: false,
    registrationOpen: true
  };

  var DEFAULT_LIVE_CONFIG = {
    status: 'offline', hours: 8, allowPosttest: false,
    topic: 'การบรรยายพิเศษด้านการรับบริจาคและปลูกถ่ายอวัยวะ 2027',
    url: '', documentUrl: ''
  };

  var DEFAULT_WEEKLY_FOCUS = {
    active: false, domain: 'braindeath', moduleId: 11,
    titleTH: 'ทบทวนเกณฑ์ Apnea Test & Lazarus Sign (บทที่ 11)',
    titleEN: 'Weekly Focus: Apnea Test & Lazarus Sign (Module 11)',
    messageTH: 'เน้นย้ำเกณฑ์อุณหภูมิ ≥ 35°C, PaCO₂ ≥ 60 mmHg และการอธิบาย Lazarus Sign ให้ญาติเข้าใจง่ายค่ะ',
    messageEN: 'Key check: Core temp ≥ 35°C, PaCO₂ ≥ 60 mmHg, and plain-language explanation of Lazarus Sign.',
    updatedAt: ''
  };

  var MISCONCEPTION_DOMAINS = [
    { key: 'braindeath', mod: 11, label: 'สมองตาย & ICU DMGs (บท 11–12)', presetTitleTH: 'จุดเน้นสัปดาห์นี้: เกณฑ์สมองตาย Apnea Test & ICU DMGs (บทที่ 11–12)', presetTitleEN: 'Weekly Focus: Brain Death Apnea Test & ICU DMGs (Mod 11–12)', presetMsgTH: 'เน้นย้ำเกณฑ์อุณหภูมิ ≥ 35°C, PaCO₂ ≥ 60 mmHg, การดูแลภาวะเบาจืด (DDAVP) และอธิบาย Lazarus Sign ค่ะ', presetMsgEN: 'Focus on Core Temp ≥ 35°C, PaCO₂ ≥ 60 mmHg, Diabetes Insipidus (DDAVP), and Lazarus Sign clarity.' },
    { key: 'spikes', mod: 9, label: 'สื่อสาร SPIKES & Decoupling (บท 8–10)', presetTitleTH: 'จุดเน้นสัปดาห์นี้: หลัก SPIKES, Decoupling และความเงียบเยียวยา (บทที่ 8–10)', presetTitleEN: 'Weekly Focus: SPIKES, Decoupling & Therapeutic Silence (Mod 8–10)', presetMsgTH: 'แยกช่วงแจ้งข่าวสมองตายจากการขอบริจาคเสมอ ให้เวลาครอบครัว และหลีกเลี่ยงคำพูดเร่งรัดค่ะ', presetMsgEN: 'Separate brain death notification from donation approach, hold silence, and avoid pressure.' },
    { key: 'transplant', mod: 14, label: 'Cold Chain & CIT (บท 14–18)', presetTitleTH: 'จุดเน้นสัปดาห์นี้: มาตรฐาน Cold Chain 2–4°C และระยะเวลาทอง CIT (บทที่ 14)', presetTitleEN: 'Weekly Focus: 2–4°C Cold Chain & CIT Golden Windows (Mod 14)', presetMsgTH: 'เก็บรักษาที่ 2–4°C ในน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้ง) และจับเวลาหัวใจ 4–6 ชม. / ไต 24–36 ชม. ค่ะ', presetMsgEN: 'Store at 2–4°C in melting crushed ice (never dry ice); monitor Heart 4–6h and Kidney 24–36h CIT.' },
    { key: 'policy', mod: 2, label: 'จริยธรรม & สภากาชาดไทย (บท 1–2)', presetTitleTH: 'จุดเน้นสัปดาห์นี้: จริยธรรมการจัดสรรสภากาชาดไทย & Zero-Cost (บทที่ 2)', presetTitleEN: 'Weekly Focus: Thai Red Cross Fairness & Zero Extra Cost (Mod 2)', presetMsgTH: 'ยืนยันความโปร่งใสภายใต้สภากาชาดไทย ครอบครัวไม่มีค่าผ่าตัดจัดเก็บอวัยวะเพิ่ม และเคร่งครัด PDPA ค่ะ', presetMsgEN: 'Reassure transparent Thai Red Cross allocation, zero extra recovery cost, and PDPA compliance.' }
  ];

  // ==========================================================================
  // 2. PROFESSION, CNEU & 5-STEP LEARNER TELEMETRY HELPERS
  // ==========================================================================
  function resolveProfessionGroupSafe(u) {
    if (typeof CERT.resolveProfessionGroup === 'function') return CERT.resolveProfessionGroup(u);
    var explicit = String((u && u.professionGroup) || '').trim();
    if (explicit === 'พยาบาล' || explicit === 'แพทย์' || explicit === 'บุคลากรสหวิชาชีพ') return explicit;
    var txt = String((u && u.name) || '') + ' ' + String((u && u.position) || '');
    if (/(นพ\.|พญ\.|แพทย์|หมอ|doctor|\bm\.?d\.?\b)/i.test(txt) && !/(พยาบาล|ผู้ช่วยแพทย์)/i.test(txt)) return 'แพทย์';
    if (/(พว\.|พยาบาล|nurse|\brn\b)/i.test(txt)) return 'พยาบาล';
    return 'บุคลากรสหวิชาชีพ';
  }

  function isNurseCneuUser(u) {
    if (typeof CERT.isNurseCneuEligible === 'function') return CERT.isNurseCneuEligible(u);
    if (u && typeof u.cneuEligible === 'boolean') return u.cneuEligible;
    return resolveProfessionGroupSafe(u) === 'พยาบาล';
  }

  function resolveCreditLineForAdmin(u, cneuCfg) {
    if (typeof CERT.getCertificateCreditMeta === 'function') {
      return CERT.getCertificateCreditMeta(u, cneuCfg, cneuCfg).lineTextTH;
    }
    var prof = resolveProfessionGroupSafe(u);
    var hrs = String((cneuCfg && cneuCfg.trainingHours) || '8');
    if (isNurseCneuUser(u)) {
      return 'CNEU ' + ((cneuCfg && cneuCfg.activityCode) || '-') + ' (' + ((cneuCfg && cneuCfg.cneuCredits) || '-') + ' หน่วยคะแนน)';
    }
    if (prof === 'แพทย์') {
      if (cneuCfg && (cneuCfg.cmeActivityCode || cneuCfg.cmeCredits)) {
        return 'CME ' + (cneuCfg.cmeActivityCode || '-') + ' (' + (cneuCfg.cmeCredits || '-') + ' หน่วยคะแนน)';
      }
      return hrs + ' ชม. ฝึกอบรมวิชาการทางการแพทย์';
    }
    return hrs + ' ชม. พัฒนาสมรรถนะวิชาชีพ';
  }

  function getUserLicense(u) {
    return String((u && (u.license || u.learnerRefCode || u.id)) || '-').trim();
  }

  function parsePosttestScorePct(posttestStr) {
    var m = String(posttestStr || '').match(/(\d+)\s*\/\s*(\d+)/);
    return m ? Math.round((Number(m[1]) / (Number(m[2]) || 40)) * 100) : 0;
  }

  function parsePosttestPassed(u) {
    if (!u) return false;
    return Boolean(
      u.status === 'ผ่าน' ||
      u.passed === true ||
      Number(u.posttestPercent || 0) >= MIN_POSTTEST_PERCENT ||
      parsePosttestScorePct(u.posttest) >= MIN_POSTTEST_PERCENT
    );
  }

  function isHoursExemptUser(u) {
    return Boolean(
      u && (u.studyHoursExempt || u.isExemptHours || u.userType === 'เทียบโอน' || u.userType === 'สอบเทียบโอน Onsite' || u.classificationCode === 'CREDIT_TRANSFER')
    );
  }

  function resolveUserStudyProgressPct(u) {
    if (!u) return 0;
    if (isHoursExemptUser(u)) return 100;
    if (typeof u.progress === 'number' && u.progress > 0) return Math.min(100, Math.round(u.progress));
    if (Array.isArray(u.completedLessons) && u.completedLessons.length > 0) {
      return Math.min(100, Math.round((u.completedLessons.length / 20) * 100));
    }
    var sec = Number(u.studySeconds || 0);
    if (sec > 0) {
      var req = Math.max(60, Math.round(Number(u.trainingHours || 8) * 3600 * (MIN_STUDY_PERCENT / 100)));
      return Math.min(100, Math.round((sec / req) * 100));
    }
    return 0;
  }

  function resolveUserSatisfactionAvg(u) {
    if (!u) return null;
    if (typeof u.satisfactionScore === 'number' && u.satisfactionScore > 0) return Number(u.satisfactionScore);
    if (u.evaluation && u.evaluation.ratings && typeof u.evaluation.ratings === 'object') {
      var vals = Object.values(u.evaluation.ratings).map(Number).filter(function (n) { return Number.isFinite(n) && n > 0; });
      if (vals.length > 0) return Number((vals.reduce(function (a, b) { return a + b; }, 0) / vals.length).toFixed(2));
    }
    return null;
  }

  function resolveSkillLabSnapshot(u) {
    if (!u) return null;
    var latest = (u.skillLabLatest && typeof u.skillLabLatest === 'object') ? u.skillLabLatest : null;
    var hist = Array.isArray(u.skillLabHistory) ? u.skillLabHistory : [];
    var lastHist = hist.length > 0 ? hist[hist.length - 1] : null;
    var rawAxes = u.skillLabAxes || (latest && latest.axes) || u.skillLabLatestRadar || null;
    var axes = {};
    var hasAnyAxis = false;
    SKILLLAB_AXIS_META.forEach(function (ax) {
      var rawVal = rawAxes ? rawAxes[ax.key] : undefined;
      var num = Number(rawVal);
      if (rawVal !== undefined && rawVal !== null && rawVal !== '' && Number.isFinite(num)) {
        axes[ax.key] = num;
        hasAnyAxis = true;
      }
    });

    var lastScoreRaw = u.skillLabLastScore !== undefined ? u.skillLabLastScore : (latest && latest.score !== undefined ? latest.score : (lastHist && typeof lastHist.score === 'number' ? lastHist.score : null));
    var lastScore = (lastScoreRaw !== null && lastScoreRaw !== undefined && Number.isFinite(Number(lastScoreRaw))) ? Math.round(Number(lastScoreRaw)) : null;
    var bestScoreRaw = typeof u.skillLabBestScore === 'number' ? u.skillLabBestScore : (lastScore !== null ? lastScore : (hist.length > 0 ? Math.max.apply(null, hist.map(function (h) { return Number(h.score || 0); })) : null));
    var bestScore = (bestScoreRaw !== null && bestScoreRaw !== undefined && Number.isFinite(Number(bestScoreRaw))) ? Math.round(Number(bestScoreRaw)) : null;
    var preEffRaw = u.preSelfEfficacyAvg !== undefined ? u.preSelfEfficacyAvg : (latest ? latest.preSelfEfficacyAvg : null);
    var postEffRaw = u.postSelfEfficacyAvg !== undefined ? u.postSelfEfficacyAvg : (latest ? latest.postSelfEfficacyAvg : null);
    var preEff = (preEffRaw !== null && preEffRaw !== undefined && Number(preEffRaw) > 0) ? Number(preEffRaw) : null;
    var postEff = (postEffRaw !== null && postEffRaw !== undefined && Number(postEffRaw) > 0) ? Number(postEffRaw) : null;
    var decisionRaw = String(u.skillLabDecisionCode || (latest && latest.decisionCode) || (lastHist && lastHist.decisionCode) || '').trim().toUpperCase();
    var decisionCode = ['CONSENT', 'THINKING', 'DECLINE'].indexOf(decisionRaw) !== -1 ? decisionRaw : '';

    return {
      passed: Boolean(u.skillLabPassed || latest || hist.length > 0 || lastScore !== null),
      attempts: Number(u.skillLabAttempts || (latest ? 1 : hist.length)),
      lastScore: lastScore,
      bestScore: bestScore,
      displayScore: lastScore !== null ? lastScore : bestScore,
      axes: hasAnyAxis ? axes : null,
      decisionCode: decisionCode,
      learnerRoleId: String(u.skillLabLearnerRoleId || (latest && latest.learnerRoleId) || '').trim(),
      learnerRoleLabel: String(u.skillLabLearnerRoleLabel || (latest && latest.learnerRoleLabel) || '').trim(),
      caseId: String(u.skillLabCaseId || (latest && latest.caseId) || (lastHist && lastHist.caseId) || ''),
      difficultyId: String(u.skillLabDifficultyId || (latest && latest.difficultyId) || (lastHist && lastHist.difficultyId) || ''),
      lang: String(u.skillLabLang || (latest && latest.lang) || 'th'),
      silenceCount: Number(u.skillLabSilenceCount !== undefined ? u.skillLabSilenceCount : ((latest && latest.silenceCount) || 0)),
      triggerTotal: Number(u.skillLabTriggerTotal !== undefined ? u.skillLabTriggerTotal : ((latest && latest.triggerTotal) || 0)),
      preEff: preEff, postEff: postEff,
      timestamp: u.skillLabLastTimestamp || (latest && latest.timestamp) || ''
    };
  }

  function resolveClassificationBadge(u) {
    if (isHoursExemptUser(u)) return { label: 'เทียบโอน', cls: 'bg-[var(--neu-bg)] shadow-[var(--shadow-pressed-sm)] border-[var(--neu-teal-soft)] text-accent-adaptive' };
    if (u && (u.userType === 'เรียนต่อเนื่อง' || u.userType === 'กลับเข้าเรียนต่อ' || u.classificationCode === 'CONTINUING')) {
      return { label: 'เรียนต่อเนื่อง', cls: 'bg-[var(--neu-bg)] shadow-[var(--shadow-pressed-sm)] border-[var(--neu-border)] text-prism-adaptive' };
    }
    return { label: 'เรียนใหม่', cls: 'bg-[var(--neu-bg)] shadow-[var(--shadow-pressed-sm)] border-[var(--neu-rose-soft)] text-rose-adaptive' };
  }

  function resolveLearnerStatusInfo(u) {
    if (!u) return { statusLabel: 'ลงทะเบียนแล้ว', hoursLabel: 'กำลังสะสมชั่วโมง', activityName: '', isExempt: false };
    var exempt = isHoursExemptUser(u);
    var pct = resolveUserStudyProgressPct(u);
    var studyEnough = exempt || pct >= MIN_STUDY_PERCENT;
    var lab = resolveSkillLabSnapshot(u);
    var labDone = Boolean(lab && lab.passed);
    var labScore = Number((lab && lab.displayScore) || 0);
    var passed = parsePosttestPassed(u) || Boolean(u.certificateCode);
    var hasPre = Boolean(u.pretest && u.pretest !== '-');
    var activityName = exempt ? (u.hoursActivityName || 'กิจกรรมอบรม Onsite ที่ยืนยันแล้ว') : (studyEnough ? (u.hoursActivityName || DEFAULT_ONLINE_COURSE_NAME) : '');
    var hoursLabel = exempt ? 'เทียบโอน (ยกเว้นชั่วโมง 100%)' : (studyEnough ? 'ชั่วโมงครบ' : ('กำลังสะสมชั่วโมง (' + pct + '%)'));
    var statusLabel = 'ลงทะเบียนแล้ว';
    if (passed && labScore >= 85) statusLabel = 'ผู้เชี่ยวชาญคลินิก';
    else if (passed) statusLabel = 'สำเร็จหลักสูตร';
    else if (labDone && studyEnough) statusLabel = 'พร้อมสอบ Post-test';
    else if (labDone) statusLabel = 'ผ่าน AI Skill Lab (รอ VDO)';
    else if (exempt) statusLabel = 'เทียบโอน (รอ AI Skill Lab)';
    else if (studyEnough) statusLabel = 'ชั่วโมง VDO ครบ (รอ AI Lab)';
    else if (hasPre || pct > 0) statusLabel = 'กำลังสะสมชั่วโมง';
    return { statusLabel: statusLabel, hoursLabel: hoursLabel, activityName: activityName, isExempt: exempt };
  }

  function getUserFiveStepStatus(u) {
    var pct = resolveUserStudyProgressPct(u);
    var lab = resolveSkillLabSnapshot(u);
    return {
      step1Pre: Boolean(u && u.pretest && u.pretest !== '-'),
      step2Hours: isHoursExemptUser(u) || pct >= MIN_STUDY_PERCENT,
      step3Lab: Boolean(lab && lab.passed),
      step4Post: parsePosttestPassed(u),
      step5Cert: Boolean(u && (u.certificateClaimed || u.certificateCode)),
      progressPct: pct,
      bestLab: lab ? lab.displayScore : null,
      lastLab: lab ? lab.lastScore : null,
      labAttempts: lab ? lab.attempts : 0,
      labDecision: (lab && lab.decisionCode) || ''
    };
  }

  function resolveRegionId(department) {
    if (typeof CORE.resolveRegionId === 'function') return CORE.resolveRegionId(department);
    var d = String(department || '').trim();
    if (d.indexOf('เขตสุขภาพที่') === 0) {
      var num = d.replace(/[^0-9]/g, '');
      if (num && Number(num) >= 1 && Number(num) <= 12) return 'R' + num;
    }
    if (['กรมการแพทย์', 'สำนักการแพทย์ กรุงเทพฯ', 'สำนักอนามัย กรุงเทพฯ', 'กรุงเทพมหานคร'].some(function (k) { return d.indexOf(k) !== -1; })) return 'BKK';
    return 'OTHER';
  }

  // ==========================================================================
  // 3. DATE, CLIPBOARD, QR CODE PNG & CSV/R2R EXPORTERS
  // ==========================================================================
  function formatThaiDateTimeFull(isoStr) {
    if (!isoStr) return '-';
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return '-';
      return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }) + ' เวลา ' + d.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + ' น.';
    } catch (_) { return '-'; }
  }

  function isoToLocalInputValue(isoStr) {
    if (!isoStr) return buildDefaultOnsiteUnlockLocal();
    try {
      var d = new Date(isoStr);
      if (isNaN(d.getTime())) return buildDefaultOnsiteUnlockLocal();
      var pad = function (n) { return String(n).padStart(2, '0'); };
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
    } catch (_) { return buildDefaultOnsiteUnlockLocal(); }
  }

  function resolveOnsitePublicUrl() {
    try {
      var loc = global.location;
      if (loc && (loc.protocol === 'https:' || loc.protocol === 'http:') && !/(usercontent|sandbox|srcdoc)/i.test(loc.hostname)) {
        return new URL('./onsite.html', loc.href).toString();
      }
    } catch (_) {}
    return 'https://learn.coerj.com/onsite.html';
  }

  function copyTextSafe(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = String(text || '');
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      if (ok) return true;
    } catch (_) {}
    return false;
  }

  function drawQrToCanvas(ctx, url, x, y, size, darkHex) {
    if (!ctx || !url || typeof global.qrcode !== 'function') return false;
    try {
      var qr = global.qrcode(0, 'M');
      qr.addData(String(url));
      qr.make();
      var count = qr.getModuleCount();
      var cell = size / count;
      ctx.fillStyle = darkHex || '#0f172a';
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
    } catch (_) { return false; }
  }

  function downloadOnsiteQrPng(opts) {
    var o = opts || {};
    var url = o.url, onsiteCfg = o.onsiteCfg || {}, mode = o.mode || 'poster';
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    if (!ctx) return false;
    var safeEventId = String(onsiteCfg.eventId || 'ONSITE').replace(/[^a-zA-Z0-9_-]/g, '');

    if (mode === 'raw') {
      canvas.width = 900; canvas.height = 900;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 900, 900);
      if (!drawQrToCanvas(ctx, url, 70, 70, 760, '#0f172a')) return false;
    } else {
      canvas.width = 1000; canvas.height = 1240;
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 1000, 1240);
      ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 6; ctx.strokeRect(28, 28, 944, 1184);
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.strokeRect(42, 42, 916, 1156);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#047857'; ctx.font = '700 22px "Prompt", sans-serif';
      ctx.fillText('สแกน QR CODE เพื่อลงทะเบียนอบรม ONSITE', 500, 104);
      ctx.fillStyle = '#0f172a'; ctx.font = '700 28px "Prompt", sans-serif';
      ctx.fillText(String(onsiteCfg.activityTitle || 'ลงทะเบียนอบรม Onsite (organ cloud 2.0)'), 500, 162, 860);
      ctx.fillStyle = '#475569'; ctx.font = '600 21px "Sarabun", sans-serif';
      ctx.fillText('วันที่จัดกิจกรรม: ' + (onsiteCfg.eventDate || '-'), 500, 234, 860);
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 3;
      ctx.fillRect(136, 250, 728, 728); ctx.strokeRect(136, 250, 728, 728);
      if (!drawQrToCanvas(ctx, url, 160, 274, 680, '#0f172a')) return false;
      ctx.fillStyle = '#0f172a'; ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(url, 500, 1042, 860);
      ctx.fillStyle = '#0369a1'; ctx.font = '600 20px "Sarabun", sans-serif';
      ctx.fillText('เปิดสิทธิ์เข้า organ cloud 2.0: ' + formatThaiDateTimeFull(onsiteCfg.unlockAt), 500, 1094, 860);
      ctx.fillStyle = '#64748b'; ctx.font = '600 18px "Prompt", sans-serif';
      ctx.fillText('ORGAN TRANSPLANTATION CENTER OF RAJAVITHI HOSPITAL', 500, 1148, 860);
    }
    try {
      var a = document.createElement('a');
      a.href = canvas.toDataURL('image/png', 1.0);
      a.download = mode === 'raw' ? ('QR_Onsite_Raw_' + safeEventId + '.png') : ('QR_Onsite_Poster_' + safeEventId + '.png');
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      return true;
    } catch (_) { return false; }
  }

  function escapeCsvCell(val) {
    var s = (val === null || val === undefined) ? '' : String(val);
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function triggerCsvDownload(filename, headers, rows) {
    var csv = '\ufeff' + [headers.map(escapeCsvCell).join(',')].concat(rows).join('\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function exportLearnersCsv(usersList) {
    var headers = [
      'ชื่อ-สกุล', 'กลุ่มวิชาชีพ', 'สิทธิ์ CNEU', 'เลขใบประกอบวิชาชีพ', 'อีเมล', 'เบอร์โทร',
      'ตำแหน่ง', 'สังกัด', 'หน่วยงาน/โรงพยาบาล', 'ประเภทผู้เรียน', 'สถานะปัจจุบัน', 'สถานะชั่วโมงอบรม',
      'กิจกรรมอ้างอิงชั่วโมง', 'สถานะสอบ', 'Pretest', 'Posttest', 'KPI Gain (%)', 'ความคืบหน้า (%)',
      'AI Skill Lab Score', 'จำนวนครั้ง AI Lab', 'ผลตัดสินใจ AI Lab', 'CSAT เฉลี่ย', 'รหัสประกาศนียบัตร'
    ];
    var rows = (usersList || []).map(function (u) {
      var st = getUserFiveStepStatus(u), lab = resolveSkillLabSnapshot(u), info = resolveLearnerStatusInfo(u);
      var prof = resolveProfessionGroupSafe(u), cls = resolveClassificationBadge(u), csatVal = resolveUserSatisfactionAvg(u);
      return [
        u.name, prof, isNurseCneuUser(u) ? 'ใช่ (พยาบาล)' : 'ไม่ใช่', getUserLicense(u), u.email, u.phone,
        u.position, u.department, u.hospital, cls.label, info.statusLabel, info.hoursLabel,
        info.activityName || '-', parsePosttestPassed(u) ? 'ผ่าน' : (u.status || 'กำลังเรียน'),
        u.pretest || '-', u.posttest || '-', u.kpiGainPercent !== undefined ? u.kpiGainPercent : '-', st.progressPct,
        (lab && lab.displayScore !== null) ? lab.displayScore : '-', (lab && lab.attempts) || 0, (lab && lab.decisionCode) || '-',
        csatVal !== null ? csatVal : '-', u.certificateCode || '-'
      ].map(escapeCsvCell).join(',');
    });
    triggerCsvDownload('organ_cloud_learners_' + new Date().toISOString().split('T')[0] + '.csv', headers, rows);
    return rows.length;
  }

  function exportR2rBlindCsv(usersList) {
    var headers = [
      'Blind_Case_ID', 'Case_ID', 'Difficulty', 'Lang', 'Learner_Role', 'AI_SkillLab_Score', 'Attempts', 'Decision',
      'Axis_Empathy', 'Axis_Clarity', 'Axis_Decoupling', 'Axis_Ethics', 'Axis_Autonomy',
      'Pre_SelfEfficacy', 'Post_SelfEfficacy', 'Delta_SelfEfficacy', 'Pretest', 'Posttest', 'KPI_Gain_Pct'
    ];
    var rows = [], caseNo = 0;
    (usersList || []).forEach(function (u) {
      var lab = resolveSkillLabSnapshot(u);
      if (!lab || !lab.passed) return;
      caseNo += 1;
      var delta = (lab.preEff !== null && lab.postEff !== null) ? Number((lab.postEff - lab.preEff).toFixed(2)) : '-';
      rows.push([
        'CASE-' + String(caseNo).padStart(3, '0'), lab.caseId || 'nicha_v2027', lab.difficultyId || 'standard', lab.lang || 'th',
        lab.learnerRoleLabel || resolveProfessionGroupSafe(u), lab.displayScore !== null ? lab.displayScore : '-', lab.attempts || 1, lab.decisionCode || '-',
        (lab.axes && lab.axes.empathy !== undefined) ? lab.axes.empathy : '-',
        (lab.axes && lab.axes.clarity !== undefined) ? lab.axes.clarity : '-',
        (lab.axes && lab.axes.decoupling !== undefined) ? lab.axes.decoupling : '-',
        (lab.axes && lab.axes.ethics !== undefined) ? lab.axes.ethics : '-',
        (lab.axes && lab.axes.autonomy !== undefined) ? lab.axes.autonomy : '-',
        lab.preEff !== null ? lab.preEff : '-', lab.postEff !== null ? lab.postEff : '-', delta,
        u.pretest || '-', u.posttest || '-', u.kpiGainPercent !== undefined ? u.kpiGainPercent : '-'
      ].map(escapeCsvCell).join(','));
    });
    if (rows.length > 0) triggerCsvDownload('organ_cloud_R2R_SkillLab_' + new Date().toISOString().split('T')[0] + '.csv', headers, rows);
    return rows.length;
  }

  // ==========================================================================
  // 4. EXAM BANK 40-QUESTION KPI HELPERS & 404-FREE INSPECTOR LINKS
  // ==========================================================================
  function parseRawExams(raw) {
    if (typeof CORE.parseRawExams === 'function') return CORE.parseRawExams(raw);
    return (Array.isArray(raw) ? raw : []).map(function (str, idx) {
      var parts = String(str).split('|').map(function (s) { return s.trim(); });
      return {
        id: idx + 1, domain: 'policy_ethics',
        question: (parts[0] || '').replace(/^[0-9]+\.\s*/, ''),
        options: parts.slice(1, Math.max(2, parts.length - 1)),
        answer: parseInt((parts[parts.length - 1] || '0').replace(/[^0-9]/g, ''), 10) || 0
      };
    });
  }

  function normalizeQuestionSets(rawSets) {
    if (!rawSets) return [parseRawExams(global.QUIZ_QUESTIONS_RAW || [])];
    if (Array.isArray(rawSets)) return rawSets;
    if (typeof rawSets === 'object') {
      return Object.keys(rawSets).sort(function (a, b) { return Number(a) - Number(b); }).map(function (k) { return Array.isArray(rawSets[k]) ? rawSets[k] : []; });
    }
    return [parseRawExams(global.QUIZ_QUESTIONS_RAW || [])];
  }

  function normalizeExamBankItem(q, idx) {
    var src = q || {};
    var rawOptTH = (Array.isArray(src.optionsTH) && src.optionsTH.length > 0) ? src.optionsTH : (Array.isArray(src.optsTH) && src.optsTH.length > 0 ? src.optsTH : (Array.isArray(src.options) ? src.options : ['', '', '', '']));
    var optTH = rawOptTH.map(function (x) { return String(x || ''); }).slice(0, 4);
    while (optTH.length < 4) optTH.push('');
    var rawOptEN = (Array.isArray(src.optionsEN) && src.optionsEN.length > 0) ? src.optionsEN : (Array.isArray(src.optsEN) && src.optsEN.length > 0 ? src.optsEN : ['', '', '', '']);
    var optEN = rawOptEN.map(function (x) { return String(x || ''); }).slice(0, 4);
    while (optEN.length < 4) optEN.push('');
    var rawSet = String(src.set || src.phase || (idx < 20 ? 'pre' : 'post')).toLowerCase();
    return {
      id: String(src.id || ('Q' + String(idx + 1).padStart(2, '0'))),
      set: rawSet.indexOf('post') !== -1 ? 'post' : 'pre',
      moduleId: Math.max(1, Math.min(20, Number(src.moduleId || src.mod || ((idx % 20) + 1)) || 1)),
      qTH: String(src.qTH || src.questionTH || src.question || ''),
      qEN: String(src.qEN || src.questionEN || ''),
      optionsTH: optTH, optionsEN: optEN,
      answer: Math.max(0, Math.min(3, Number(src.answer !== undefined ? src.answer : (src.ans || 0)) || 0)),
      explainTH: String(src.explainTH || src.expTH || ''),
      explainEN: String(src.explainEN || src.expEN || ''),
      reference: String(src.reference || '')
    };
  }

  function extractDefaultExamBankQuestions() {
    var eb = global.RJCLOUD_EXAM_BANK || global.EXAM_BANK_40 || {};
    var raw = [];
    if (typeof eb.getAllQuestions === 'function') raw = eb.getAllQuestions();
    else if (Array.isArray(eb.DEFAULT_EXAM_BANK)) raw = eb.DEFAULT_EXAM_BANK;
    else if (Array.isArray(eb)) raw = eb;
    return (Array.isArray(raw) ? raw : []).map(normalizeExamBankItem);
  }

  /**
   * 404-Free Live Multi-Page Inspector Links:
   * - Fixed old `./learning-index.html` (404) -> `./index.html` (Modular v2027.241)
   * - Removed missing `./welcome-audio-studio.html` (404) from broken preview menu
   */
  function getInspectorLinks() {
    return [
      { id: 'elearn_home', group: 'e-Learning (learn.coerj.com)', title: 'หน้าแรกสถาบัน e-Learning (index.html)', desc: 'หน้า Welcome Gate + ฉาก Cosmos 32K + 20 บทเรียนสรุปละเอียด + ข้อสอบ KPI 40 ข้อ + OTP 6 หลัก', url: './index.html', icon: 'Sparkles' },
      { id: 'elearn_dash', group: 'e-Learning (learn.coerj.com)', title: 'ห้องเรียนหลัก 20 บทเรียน (Classroom)', desc: 'ตรวจหน้าบทเรียน, เสียงบรรยาย 24kHz, แบบทดสอบ 40 ข้อ, ใบประกาศฯ QR และหนังสือรับรอง A4', url: './index.html?return=dashboard', icon: 'BookOpen', requiresSession: true },
      { id: 'elearn_lab', group: 'e-Learning (learn.coerj.com)', title: 'ห้องฝึก AI Skill Lab 8.0 (คุณฌิชา 3 มิติ)', desc: 'กรณีศึกษาคุณฌิชา + สมองซีกซ้าย/ขวา + สายคุณแม่พี่ภัทร + รายงาน OSCE 5 แกน', url: './aiskilllab.html', icon: 'HeartPulse', requiresSession: true },
      { id: 'elearn_onsite', group: 'e-Learning (learn.coerj.com)', title: 'ศูนย์ลงทะเบียน Onsite', desc: 'ลงทะเบียนรวมศูนย์ + บัตร Digital Onsite Pass + QR เข้าสอบ', url: './onsite.html', icon: 'ClipboardList' },
      { id: 'elearn_onsite_org', group: 'e-Learning (learn.coerj.com)', title: 'คลังรายชื่อ Onsite & ใบเซ็นชื่อ A4', desc: 'ตรวจรายชื่อย้อนหลังทุกรุ่นและสตูดิโอพิมพ์ใบเซ็นชื่อ PDF', url: './onsite.html?mode=organizer', icon: 'Printer' },
      { id: 'elearn_verify', group: 'e-Learning (learn.coerj.com)', title: 'ตรวจสอบใบประกาศฯ QR', desc: 'หน้าตรวจสอบความถูกต้องประกาศนียบัตรดิจิทัลสาธารณะ', url: './verify.html', icon: 'QrCode' },
      { id: 'elearn_exec', group: 'e-Learning (learn.coerj.com)', title: 'Dashboard ผู้บริหาร 13 เขต', desc: 'สถิติภาพรวม 13 เขตสุขภาพแบบ Zero-PII + Eco 1-Read', url: './executive.html', icon: 'BarChart3' },
      { id: 'web_portal', group: 'Website Portal (coerj.com)', title: 'ประตูพอร์ทัล Bento 3 การ์ด', desc: 'หน้าแรก www.coerj.com พร้อมการ์ด Welcome 3D + เสียง AI ต้อนรับ 2 ภาษา', url: 'https://www.coerj.com/', icon: 'LayoutGrid' },
      { id: 'web_beta', group: 'Website Portal (coerj.com)', title: 'เว็บหลัก organ cloud 2.0', desc: 'Vita-Lumina 3D Anatomy 7.0 ครบ 8 อวัยวะ + สถิติสภากาชาดไทย + NOED + MDT 2027', url: 'https://www.coerj.com/website.html', icon: 'Globe' }
    ];
  }

  global.RJCLOUD_ADMIN_HELPERS = {
    version: VERSION,
    CONFIG: CONFIG,
    DEFAULT_WORKER_URL: DEFAULT_WORKER_URL,
    THEME_KEY: THEME_KEY,
    MIN_STUDY_PERCENT: MIN_STUDY_PERCENT,
    MIN_POSTTEST_PERCENT: MIN_POSTTEST_PERCENT,
    DEFAULT_ONLINE_COURSE_NAME: DEFAULT_ONLINE_COURSE_NAME,
    PROFESSION_LIST: PROFESSION_LIST,
    SKILLLAB_AXIS_META: SKILLLAB_AXIS_META,
    DEFAULT_COURSE_CATALOG: DEFAULT_COURSE_CATALOG,
    DEFAULT_CERT_TEMPLATE: DEFAULT_CERT_TEMPLATE,
    DEFAULT_CNEU_CONFIG: DEFAULT_CNEU_CONFIG,
    DEFAULT_ONSITE_CONFIG: DEFAULT_ONSITE_CONFIG,
    DEFAULT_LIVE_CONFIG: DEFAULT_LIVE_CONFIG,
    DEFAULT_WEEKLY_FOCUS: DEFAULT_WEEKLY_FOCUS,
    MISCONCEPTION_DOMAINS: MISCONCEPTION_DOMAINS,
    buildDefaultOnsiteUnlockLocal: buildDefaultOnsiteUnlockLocal,
    resolveProfessionGroupSafe: resolveProfessionGroupSafe,
    isNurseCneuUser: isNurseCneuUser,
    resolveCreditLineForAdmin: resolveCreditLineForAdmin,
    getUserLicense: getUserLicense,
    parsePosttestScorePct: parsePosttestScorePct,
    parsePosttestPassed: parsePosttestPassed,
    isHoursExemptUser: isHoursExemptUser,
    resolveUserStudyProgressPct: resolveUserStudyProgressPct,
    resolveUserSatisfactionAvg: resolveUserSatisfactionAvg,
    resolveSkillLabSnapshot: resolveSkillLabSnapshot,
    resolveClassificationBadge: resolveClassificationBadge,
    resolveLearnerStatusInfo: resolveLearnerStatusInfo,
    getUserFiveStepStatus: getUserFiveStepStatus,
    resolveRegionId: resolveRegionId,
    formatThaiDateTimeFull: formatThaiDateTimeFull,
    isoToLocalInputValue: isoToLocalInputValue,
    resolveOnsitePublicUrl: resolveOnsitePublicUrl,
    copyTextSafe: copyTextSafe,
    drawQrToCanvas: drawQrToCanvas,
    downloadOnsiteQrPng: downloadOnsiteQrPng,
    escapeCsvCell: escapeCsvCell,
    triggerCsvDownload: triggerCsvDownload,
    exportLearnersCsv: exportLearnersCsv,
    exportR2rBlindCsv: exportR2rBlindCsv,
    parseRawExams: parseRawExams,
    normalizeQuestionSets: normalizeQuestionSets,
    normalizeExamBankItem: normalizeExamBankItem,
    extractDefaultExamBankQuestions: extractDefaultExamBankQuestions,
    getInspectorLinks: getInspectorLinks
  };
})(typeof window !== 'undefined' ? window : globalThis);
