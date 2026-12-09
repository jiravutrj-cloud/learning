/* ============================================================================
 * organ cloud 2.0 — Core Learning, Central Data Center, PDPA & 24kHz Audio Engine
 * File: learning-core.js (Zero-Build Standalone Module • v2027.102)
 * Public Exports: window.RJCLOUD_CORE (Alias: window.RJLearningCore)
 * ============================================================================ */

(function (global) {
  'use strict';

  // ============================================================================
  // 1. CONFIGURATION & BUILT-IN FALLBACK DEFAULTS
  // ============================================================================
  const STORAGE_KEYS = {
    STATE: 'rjcloud_organ_state_v2027',
    SESSION_BACKUP: 'rjcloud_active_session_v2027',
    USER_V2: 'rjcloud_user_v2',
    USER_LEGACY: 'rjcloud_user',
    GAS_URL: 'rjcloud_gas_url',
    THEME: 'rjcloud_theme_v2',
    LANG: 'rjcloud_lang_v2',
    SKILLLAB_HISTORY: 'rjcloud_skilllab_history_v2',
    SKILLLAB_ACTIVE_LICENSE: 'rjcloud_skilllab_active_license_v2',
    SKILLLAB_GPU_MODE: 'rjcloud_skilllab_gpu_mode_v2'
  };

  const DEFAULT_CLOUDFLARE_GATEWAY_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  const LEGACY_APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';

  const BUILTIN_CONFIG = {
    appName: 'organ cloud',
    themeName: 'organ cloud 2.0',
    edition: 'organ cloud 2.0 • Cloud AI (2027)',
    taglineEN: 'e-Learning Organ Donation Training',
    contactEmail: 'rjcloud.organ@gmail.com',
    appId: 'rjcloud-organ-2027',
    adminEmails: ['rjcloud.organ@gmail.com'],
    learningRules: {
      allowedUserTypes: ['เทียบโอน', 'เรียนต่อเนื่อง', 'เรียนใหม่', 'International'],
      minStudyPercent: 80,
      minPosttestPercent: 80
    },
    theme: {
      name: 'organ cloud 2.0',
      subtitle: 'Cloud AI',
      defaultMode: 'light',
      storageKey: 'rjcloud_theme_v2'
    },
    firebaseConfig: {
      apiKey: 'AIzaSyCpvK0FCVVk9dt0ylHn_VzUStl7540UsbY',
      authDomain: 'rj-cloud-organ.firebaseapp.com',
      projectId: 'rj-cloud-organ',
      storageBucket: 'rj-cloud-organ.firebasestorage.app',
      messagingSenderId: '1030088973707',
      appId: '1:1030088973707:web:8104bb1d90ac6a58f8e38e',
      measurementId: 'G-X5YLDTC6V4'
    },
    gatewayUrl: DEFAULT_CLOUDFLARE_GATEWAY_URL,
    appsScriptUrl: DEFAULT_CLOUDFLARE_GATEWAY_URL,
    legacyAppsScriptUrl: LEGACY_APPS_SCRIPT_URL
  };

  const DEFAULT_CERT_TEMPLATE = (global.DEFAULT_CERT_TEMPLATE && typeof global.DEFAULT_CERT_TEMPLATE === 'object')
    ? global.DEFAULT_CERT_TEMPLATE
    : {
        certPrefix: 'RJC-2027',
        orgTitleTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
        orgTitleEN: 'Center of Excellence in Organ Transplantation, Rajavithi Hospital',
        courseTitleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
        courseTitleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
        subtitleTH: 'ขอมอบประกาศนียบัตรฉบับนี้เพื่อแสดงว่า',
        completionTextTH: 'ได้ผ่านการอบรมและประเมินผลตามเกณฑ์มาตรฐานหลักสูตรประจำปี 2027',
        signerName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
        signerPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
        hoursText: 'ระยะเวลาการเรียนรู้ตามเกณฑ์มาตรฐานวิชาชีพ',
        logoUrl: '',
        signatureUrl: ''
      };

  const DEFAULT_CNEU_CONFIG = {
    providerCode: 'TNC-RJH-2027',
    courseCode: 'CNEU-ODT-2027',
    credits: 6.0,
    minPassPercent: 80
  };

  const DEFAULT_COURSE_CATALOG = [
    {
      id: 'ODT-2027-CORE',
      titleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
      titleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
      edition: '2027',
      lessonCount: 20,
      minStudyPercent: 80,
      minPosttestPercent: 80
    }
  ];

  const CLINICAL_AI_SYSTEM_PREFIX =
    'คุณคือผู้ช่วยพี่เลี้ยง AI คลินิกของระบบ organ cloud 2.0 โรงพยาบาลราชวิถี ให้ข้อมูลทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะอย่างถูกต้องตามมาตรฐานวิชาชีพและหลักจริยธรรม';

  const CLINICAL_DOMAINS = global.CLINICAL_DOMAINS || {};
  const HOSPITAL_MAPPING = global.HOSPITAL_MAPPING || {};
  const FALLBACK_LESSONS = Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [];
  const FALLBACK_QUIZ_RAW = Array.isArray(global.QUIZ_QUESTIONS_RAW) ? global.QUIZ_QUESTIONS_RAW : [];
  const ROLE_ADAPTIVE_PROFILES = global.ROLE_ADAPTIVE_PROFILES || {};
  const CLINICAL_CASE_SIMULATIONS = Array.isArray(global.CLINICAL_CASE_SIMULATIONS) ? global.CLINICAL_CASE_SIMULATIONS : [];
  const SPACED_FLASHCARDS = Array.isArray(global.SPACED_FLASHCARDS) ? global.SPACED_FLASHCARDS : [];
  const PRE_APPROACH_TAGS = global.PRE_APPROACH_TAGS || {};

  const CSAT_RATING_LABELS = [
    { score: 5, labelTH: 'ดีมากที่สุด', labelEN: 'Outstanding' },
    { score: 4, labelTH: 'ดีมาก', labelEN: 'Very Good' },
    { score: 3, labelTH: 'ปานกลาง', labelEN: 'Satisfactory' },
    { score: 2, labelTH: 'ควรปรับปรุง', labelEN: 'Needs Improvement' },
    { score: 1, labelTH: 'ควรปรับปรุงอย่างยิ่ง', labelEN: 'Poor' }
  ];

  const CNEU_EVAL_CRITERIA = [
    'เนื้อหาหลักสูตรมีความทันสมัยและสอดคล้องกับการปฏิบัติงานจริง',
    'สื่อการเรียนรู้และเสียงบรรยายช่วยให้เข้าใจได้ง่ายขึ้น',
    'ห้องฝึกจำลอง 3 มิติ AI Skill Lab ช่วยเพิ่มความมั่นใจในการสื่อสารกับครอบครัวผู้บริจาค',
    'ความสะดวกและความเสถียรในการใช้งานระบบ organ cloud 2.0'
  ];

  const PROFESSION_OPTIONS = [
    'พยาบาลวิชาชีพ (RN)',
    'พยาบาลผู้ประสานงานการรับบริจาคอวัยวะ (TC)',
    'แพทย์ / ศัลยแพทย์',
    'เภสัชกรคลินิก',
    'นักสังคมสงเคราะห์ / นักจิตวิทยา',
    'บุคลากรทางการแพทย์อื่นๆ'
  ];

  const HEALTH_REGIONS = [
    'เขตสุขภาพที่ 1', 'เขตสุขภาพที่ 2', 'เขตสุขภาพที่ 3', 'เขตสุขภาพที่ 4',
    'เขตสุขภาพที่ 5', 'เขตสุขภาพที่ 6', 'เขตสุขภาพที่ 7', 'เขตสุขภาพที่ 8',
    'เขตสุขภาพที่ 9', 'เขตสุขภาพที่ 10', 'เขตสุขภาพที่ 11', 'เขตสุขภาพที่ 12',
    'กรมการแพทย์', 'สำนักการแพทย์ กรุงเทพฯ', 'สำนักอนามัย กรุงเทพฯ', 'อื่นๆ'
  ];

  const POCKET_PHRASES = [
    'ขอแสดงความเสียใจอย่างสุดซึ้งกับครอบครัวด้วยนะคะ',
    'ทีมแพทย์ได้ดูแลอย่างสุดความสามารถแล้วค่ะ',
    'ภาวะสมองตายคือก้านสมองหยุดทำงานอย่างถาวร ไม่ใช่การหลับลึกค่ะ',
    'การบริจาคอวัยวะเป็นทางเลือกแห่งบุญกุศล ครอบครัวตัดสินใจได้เต็มที่โดยไม่เร่งรัดค่ะ'
  ];

  const SUS_QUESTIONS = [
    'ฉันต้องการใช้งานระบบ organ cloud 2.0 นี้ในการทบทวนความรู้คลินิก',
    'ระบบใช้งานง่ายและมีขั้นตอนการเรียนรู้ที่ชัดเจน',
    'ฟีเจอร์เสียงบรรยายและห้องฝึกจำลอง AI ช่วยให้เข้าใจเนื้อหาได้ดีขึ้น'
  ];

  function getResolvedConfig() {
    const ext = (global.RJCLOUD_CONFIG && typeof global.RJCLOUD_CONFIG === 'object') ? global.RJCLOUD_CONFIG : {};
    let storedGas = '';
    try {
      if (global.localStorage) storedGas = String(global.localStorage.getItem(STORAGE_KEYS.GAS_URL) || '').trim();
    } catch (_) {}
    const gw = (storedGas && storedGas.indexOf('script.google.com') === -1)
      ? storedGas
      : (ext.gatewayUrl || ext.appsScriptUrl || BUILTIN_CONFIG.gatewayUrl);
    return Object.assign({}, BUILTIN_CONFIG, ext, {
      gatewayUrl: gw,
      appsScriptUrl: gw,
      legacyAppsScriptUrl: ext.legacyAppsScriptUrl || BUILTIN_CONFIG.legacyAppsScriptUrl
    });
  }

  // ============================================================================
  // 2. INTERNATIONAL LEARNER REFERENCE CODE & PRIVACY-SAFE IDENTITY HELPERS
  //    - สำหรับต่างชาติ: ใช้ Email + OTP (ตัดช่อง Passport และเลขใบประกอบไทยออก 100%)
  //    - ออกเลขรหัสประจำตัวผู้เรียนอัตโนมัติ (INT-2027-XXXXXX) เก็บไว้อ้างอิงได้
  // ============================================================================
  const SAFE_CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // ตัด 0, 1, I, O ป้องกันอ่านสับสน

  function fnv1aHash32(str, seed) {
    let h = (seed >>> 0) || 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  /**
   * สร้างรหัสประจำตัวผู้เรียนสากล (INT-2027-XXXXXX) จากอีเมลอย่างแม่นยำและอ่านง่าย
   * - หากมีรหัส INT-2027-XXXXXX อยู่แล้วจะคงรหัสเดิมไว้
   * - หากเข้าสู่ระบบด้วยอีเมลเดิมบนเครื่องใหม่ จะได้รหัสอ้างอิงเดิมตรงกันเสมอ
   */
  function generateInternationalLearnerCode(email, existingCode) {
    const prev = String(existingCode || '').trim().toUpperCase();
    if (/^INT-2027-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6}$/.test(prev)) {
      return prev;
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) {
      let randChars = '';
      for (let i = 0; i < 6; i++) {
        randChars += SAFE_CODE_ALPHABET[Math.floor(Math.random() * SAFE_CODE_ALPHABET.length)];
      }
      return 'INT-2027-' + randChars;
    }

    const h1 = fnv1aHash32('coerj_int_2027|' + cleanEmail, 2166136261);
    const h2 = fnv1aHash32(cleanEmail + '|organ_cloud_ref', 33554467);
    const combined = [
      h1 & 0x1f,
      (h1 >>> 5) & 0x1f,
      (h1 >>> 10) & 0x1f,
      (h1 >>> 15) & 0x1f,
      h2 & 0x1f,
      (h2 >>> 7) & 0x1f
    ];
    let suffix = '';
    for (let j = 0; j < 6; j++) {
      suffix += SAFE_CODE_ALPHABET[combined[j] % SAFE_CODE_ALPHABET.length];
    }
    return 'INT-2027-' + suffix;
  }

  function isInternationalLearner(user) {
    if (!user || typeof user !== 'object') return false;
    const track = String(user.learnerTrack || '').toLowerCase();
    const region = String(user.region || '').toLowerCase();
    const lic = String(user.license || user.learnerRefCode || '').toUpperCase();
    return (
      track === 'international' ||
      region === 'international' ||
      region === 'overseas' ||
      lic.indexOf('INT-2027-') === 0
    );
  }

  /**
   * คืนค่ารหัสอ้างอิงหลักของผู้เรียน:
   * - ต่างชาติ: คืนค่ารหัส INT-2027-XXXXXX (ออกอัตโนมัติจาก Email)
   * - บุคลากรไทย: คืนค่าเลขใบประกอบวิชาชีพ
   */
  function resolveLearnerReferenceId(user) {
    if (!user || typeof user !== 'object') return '';
    if (isInternationalLearner(user)) {
      return generateInternationalLearnerCode(user.email, user.learnerRefCode || user.license);
    }
    return String(user.license || user.learnerRefCode || user.id || '').trim().toUpperCase();
  }

  function buildOnsiteRegistrationKey(license, email) {
    const cleanLic = String(license || '').trim().toUpperCase();
    if (cleanLic) return cleanLic;
    const cleanEmail = String(email || '').trim().toLowerCase();
    return cleanEmail ? generateInternationalLearnerCode(cleanEmail, '') : '';
  }

  function classifyLearnerForCourse(user) {
    if (!user || typeof user !== 'object') return 'เรียนใหม่';
    if (isInternationalLearner(user)) return 'International';
    const t = String(user.userType || user.type || '').trim();
    return t || 'เรียนใหม่';
  }

  function buildCourseEnrollmentRecord(user, courseId) {
    const refCode = resolveLearnerReferenceId(user);
    return {
      courseId: courseId || 'ODT-2027-CORE',
      learnerRefCode: refCode,
      learnerTrack: isInternationalLearner(user) ? 'international' : 'thai',
      userType: classifyLearnerForCourse(user),
      enrolledAt: new Date().toISOString()
    };
  }

  function buildDefaultOneMinSummary(lesson) {
    if (!lesson) return '';
    const guides = global.LESSON_AI_GUIDES || {};
    const g = guides[lesson.id];
    if (g && Array.isArray(g.keyPoints) && g.keyPoints.length > 0) {
      return g.keyPoints.join(' • ');
    }
    return String(lesson.title || '');
  }

  function resolveLessonDocUrl(lesson) {
    return (lesson && lesson.documentUrl) ? String(lesson.documentUrl).trim() : '';
  }

  function isCneuEligible(user) {
    if (!user || typeof user !== 'object') return false;
    if (isInternationalLearner(user)) return false;
    const prof = String(user.profession || '').toLowerCase();
    return prof.indexOf('พยาบาล') !== -1 || prof.indexOf('tc') !== -1 || Boolean(user.license);
  }

  // ============================================================================
  // 3. EXAM PARSER, DOMAIN DIAGNOSIS & PROGRESS RULES
  // ============================================================================
  function parseRawExams(rawList) {
    const list = Array.isArray(rawList) ? rawList : FALLBACK_QUIZ_RAW;
    const domainMap = Array.isArray(global.QUESTION_DOMAIN_MAP) ? global.QUESTION_DOMAIN_MAP : [];
    return list.map(function (item, idx) {
      if (item && typeof item === 'object' && item.q) return item;
      const parts = String(item || '').split('|');
      return {
        id: idx + 1,
        domain: domainMap[idx] || 'policy_ethics',
        q: (parts[0] || '').trim(),
        options: [parts[1] || '', parts[2] || '', parts[3] || '', parts[4] || ''].map(function (s) { return s.trim(); }),
        answer: Math.max(0, Math.min(3, parseInt(parts[5], 10) || 0))
      };
    }).filter(function (q) { return Boolean(q.q); });
  }

  function normalizeQuestionSets(raw) {
    return parseRawExams(raw);
  }

  function computeDomainDiagnosis(questions, answers) {
    const qs = parseRawExams(questions);
    const ans = Array.isArray(answers) ? answers : [];
    const stats = {};
    qs.forEach(function (q, idx) {
      const dom = q.domain || 'policy_ethics';
      if (!stats[dom]) stats[dom] = { domain: dom, total: 0, correct: 0, percent: 0 };
      stats[dom].total += 1;
      if (Number(ans[idx]) === Number(q.answer)) stats[dom].correct += 1;
    });
    Object.keys(stats).forEach(function (k) {
      stats[k].percent = stats[k].total > 0 ? Math.round((stats[k].correct / stats[k].total) * 100) : 0;
    });
    return stats;
  }

  function parsePosttestPercent(user) {
    if (!user || typeof user !== 'object') return 0;
    const direct = Number(user.posttestPercent || user.posttestScorePercent || 0);
    if (direct > 0) return Math.round(direct);
    const rawScore = Number(user.posttestScore || 0);
    const total = Number(user.posttestTotal || 20) || 20;
    return rawScore > 0 ? Math.round((rawScore / total) * 100) : 0;
  }

  function resolveRoleProfile(user) {
    const profiles = global.ROLE_ADAPTIVE_PROFILES || {};
    if (!user || typeof user !== 'object') return profiles.general || { id: 'general', badgeTH: 'ผู้เรียน' };
    const prof = String(user.profession || '').toLowerCase();
    const dept = String(user.department || '').toLowerCase();
    if (prof.indexOf('tc') !== -1 || prof.indexOf('ประสานงาน') !== -1) {
      return profiles.donor_team || { id: 'donor_team', badgeTH: 'ทีมรับบริจาค / TC' };
    }
    if (/(icu|er|or|วิกฤต|ฉุกเฉิน|ผ่าตัด)/.test(dept) || prof.indexOf('พยาบาล') !== -1 || prof.indexOf('แพทย์') !== -1) {
      return profiles.icu_er_or || { id: 'icu_er_or', badgeTH: 'ทีมคลินิก ICU/ER/OR' };
    }
    return profiles.general || { id: 'general', badgeTH: 'ผู้สนใจศึกษาทั่วไป' };
  }

  /**
   * ผู้เรียนเทียบโอน Onsite และผู้เรียนต่างชาติ (International Track)
   * ได้รับการยกเว้นการล็อกนับชั่วโมงวิดีโอไทย 20 บทโดยอัตโนมัติ
   */
  function isStudyHoursExemptUser(user) {
    if (!user || typeof user !== 'object') return false;
    if (isInternationalLearner(user)) return true;
    const t = String(user.userType || user.type || '').trim();
    return t.indexOf('เทียบโอน') !== -1 || Boolean(user.studyHoursExempt);
  }

  function getTargetHoursForUser(user) {
    if (isStudyHoursExemptUser(user)) return 0;
    const custom = Number(user && user.targetHours);
    if (custom > 0) return custom;
    const t = String((user && (user.userType || user.type)) || '').trim();
    return t.indexOf('ต่อเนื่อง') !== -1 ? 3 : 6;
  }

  function evaluateLearningProgressRules(user) {
    const exempt = isStudyHoursExemptUser(user);
    const targetHours = getTargetHoursForUser(user);
    const targetSec = targetHours * 3600;
    const studySec = Number((user && (user.studyTime || user.studySeconds)) || 0);
    const studyPct = exempt
      ? 100
      : Math.min(100, Math.round(Number(user && user.studyPercent) || (targetSec > 0 ? (studySec / targetSec) * 100 : 0)));
    const postPct = parsePosttestPercent(user);
    const studyPassed = exempt || studyPct >= 80 || Boolean(user && user.studyCompleted);
    const postPassed = Boolean(user && user.posttestPassed) || postPct >= 80;
    const evalDone = Boolean(user && (user.evalDone || user.surveyDone || user.csatSubmitted));
    return {
      isExempt: exempt,
      isInternational: isInternationalLearner(user),
      targetHours: targetHours,
      studyPercent: studyPct,
      studyPassed: studyPassed,
      posttestPercent: postPct,
      posttestPassed: postPassed,
      evalDone: evalDone,
      certificateUnlocked: studyPassed && postPassed && evalDone
    };
  }

  function formatStudyTime(seconds) {
    const sec = Math.max(0, Math.floor(Number(seconds) || 0));
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    if (h > 0) return h + ' ชม. ' + m + ' นาที';
    return m + ' นาที ' + s + ' วิ';
  }

  function formatThaiDate(dateInput) {
    try {
      const d = dateInput ? new Date(dateInput) : new Date();
      return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (_) {
      return '';
    }
  }

  // ============================================================================
  // 4. SESSION SYNC (AUTO-RESUME + PRIVACY-SAFE INTERNATIONAL REFERENCE CODE)
  // ============================================================================
  function sanitizeUserSession(rawUser) {
    if (!rawUser || typeof rawUser !== 'object') return null;
    const u = Object.assign({}, rawUser);

    // คุ้มครองความเป็นส่วนตัว: ลบเลข Passport ออกเสมอ ไม่เก็บใน LocalStorage หรือ Cloud Session
    delete u.passport;
    delete u.passportNo;
    delete u.passportNumber;

    // ตรวจสอบว่าเป็นผู้เรียนต่างชาติหรือไม่ (จากภาษา EN, learnerTrack, หรือไม่มีเลขใบประกอบไทย)
    let activeLang = 'th';
    try {
      if (global.localStorage) activeLang = global.localStorage.getItem(STORAGE_KEYS.LANG) || 'th';
    } catch (_) {}

    const looksInternational =
      isInternationalLearner(u) ||
      (activeLang === 'en' && !String(u.license || '').trim());

    if (looksInternational) {
      const refCode = generateInternationalLearnerCode(u.email, u.learnerRefCode || u.license);
      u.learnerTrack = 'international';
      u.learnerRefCode = refCode;
      u.license = refCode; // ใช้รหัส INT-2027-XXXXXX อ้างอิงแทนเลขใบประกอบไทยทุกจุดในระบบ
      if (!u.region || u.region === 'อื่นๆ') u.region = 'International';
    } else if (u.license) {
      u.learnerTrack = u.learnerTrack || 'thai';
      u.license = String(u.license).trim().toUpperCase();
      if (!u.learnerRefCode) u.learnerRefCode = u.license;
    }

    return u;
  }

  function loadSyncedLearnerSession() {
    try {
      if (!global.localStorage) return null;
      const raw =
        global.localStorage.getItem(STORAGE_KEYS.USER_V2) ||
        global.localStorage.getItem(STORAGE_KEYS.USER_LEGACY) ||
        global.localStorage.getItem(STORAGE_KEYS.SESSION_BACKUP);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const userObj = parsed && parsed.user && typeof parsed.user === 'object' ? parsed.user : parsed;
      return sanitizeUserSession(userObj);
    } catch (_) {
      return null;
    }
  }

  function saveSyncedLearnerSession(userObj) {
    const clean = sanitizeUserSession(userObj);
    if (!clean) return null;
    try {
      if (global.localStorage) {
        const serialized = JSON.stringify(clean);
        global.localStorage.setItem(STORAGE_KEYS.USER_V2, serialized);
        global.localStorage.setItem(STORAGE_KEYS.USER_LEGACY, serialized);
        global.localStorage.setItem(STORAGE_KEYS.SESSION_BACKUP, JSON.stringify({ user: clean, savedAt: Date.now() }));
        if (clean.license) {
          global.localStorage.setItem(STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE, clean.license);
        }
      }
    } catch (_) {}
    return clean;
  }

  function clearSyncedLearnerSession() {
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(STORAGE_KEYS.USER_V2);
        global.localStorage.removeItem(STORAGE_KEYS.USER_LEGACY);
        global.localStorage.removeItem(STORAGE_KEYS.SESSION_BACKUP);
        global.localStorage.removeItem(STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE);
      }
    } catch (_) {}
  }

  function markSkillLabEntryLicense(userOrLicense) {
    try {
      const code = typeof userOrLicense === 'string'
        ? userOrLicense.trim().toUpperCase()
        : resolveLearnerReferenceId(userOrLicense);
      if (code && global.localStorage) {
        global.localStorage.setItem(STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE, code);
      }
    } catch (_) {}
  }

  function setAdminPreviewSkillLabSession() {
    return saveSyncedLearnerSession({
      name: 'ผู้ดูแลระบบ (Admin Live Preview)',
      email: 'rjcloud.organ@gmail.com',
      license: 'ADMIN-PREVIEW',
      userType: 'เทียบโอน',
      profession: 'พยาบาลวิชาชีพ (RN)',
      region: 'กรมการแพทย์',
      hospital: 'รพ.ราชวิถี'
    });
  }

  function computeSelfEfficacyAvg(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    const sum = arr.reduce(function (acc, v) { return acc + (Number(v) || 0); }, 0);
    return Number((sum / arr.length).toFixed(2));
  }

  function normalizeSkillLabHistoryRecord(rec) {
    if (!rec || typeof rec !== 'object') return null;
    return Object.assign({}, rec, {
      score: Math.max(0, Math.min(100, Number(rec.score) || 0)),
      license: String(rec.license || rec.learnerRefCode || '').trim().toUpperCase(),
      email: String(rec.email || '').trim().toLowerCase()
    });
  }

  function readLatestSkillLabHistory(user) {
    try {
      if (!global.localStorage) return null;
      const list = JSON.parse(global.localStorage.getItem(STORAGE_KEYS.SKILLLAB_HISTORY) || '[]');
      if (!Array.isArray(list) || list.length === 0) return null;
      if (!user) return normalizeSkillLabHistoryRecord(list[0]);
      for (let i = 0; i < list.length; i++) {
        if (isSkillLabRecordForUser(list[i], user)) {
          return normalizeSkillLabHistoryRecord(list[i]);
        }
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  function isSkillLabRecordForUser(record, user) {
    if (!record || !user) return false;
    const recLic = String(record.license || record.learnerRefCode || '').trim().toUpperCase();
    const userLic = resolveLearnerReferenceId(user);
    if (recLic && userLic && recLic === userLic) return true;

    const recEmail = String(record.email || '').trim().toLowerCase();
    const userEmail = String(user.email || '').trim().toLowerCase();
    if (recEmail && userEmail && recEmail === userEmail) return true;
    return false;
  }

  function mergeLatestSkillLabIntoUser(user) {
    const clean = sanitizeUserSession(user);
    if (!clean) return null;
    const latest = readLatestSkillLabHistory(clean);
    if (latest) {
      clean.skillLabCompleted = true;
      clean.skillLab = latest;
    }
    return clean;
  }

  // ============================================================================
  // 5. PDPA MASKING & ANONYMIZED TELEMETRY HELPERS
  // ============================================================================
  function maskEmail(email) {
    const s = String(email || '').trim();
    const at = s.indexOf('@');
    if (at <= 1) return s ? '***' + s.slice(Math.max(0, at)) : '';
    return s.slice(0, 2) + '***' + s.slice(at);
  }

  function maskPhone(phone) {
    const d = String(phone || '').replace(/\D+/g, '');
    if (d.length < 4) return '***';
    return d.slice(0, 3) + '-***-' + d.slice(-4);
  }

  function resolveRegionId(regionName) {
    const s = String(regionName || '').trim();
    if (!s) return 'BKK';
    if (/international|overseas/i.test(s)) return 'INTL';
    const m = s.match(/เขตสุขภาพที่\s*(\d{1,2})/);
    if (m) return 'R' + m[1];
    return 'BKK';
  }

  function buildAnonTelemetryId(seed) {
    const h1 = fnv1aHash32(seed, 2166136261).toString(36);
    const h2 = fnv1aHash32(String(seed || '').split('').reverse().join(''), 33554467).toString(36);
    return (h1 + h2).slice(0, 12);
  }

  function buildExecutiveTelemetryPayload(users) {
    const list = Array.isArray(users) ? users : [];
    return {
      totalUsers: list.length,
      internationalUsers: list.filter(isInternationalLearner).length,
      updatedAt: new Date().toISOString()
    };
  }

  // ============================================================================
  // 6. SPEECH TEXT PREP, PCM16 WAV ENCODER & INDEXEDDB AUDIO CACHE
  // ============================================================================
  function prepareNaturalThaiSpeech(text) {
    return String(text || '')
      .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pickNaturalBrowserVoice() {
    return null; // ปิดเสียงหุ่นยนต์เบราว์เซอร์ 100% ใช้เฉพาะเสียงสตูดิโอ 24kHz
  }

  function pcm16ToWavBlob(b64, sampleRate) {
    try {
      let clean = String(b64 || '')
        .replace(/^data:audio\/[^;]+;base64,/i, '')
        .replace(/[\r\n\s]+/g, '')
        .replace(/-/g, '+')
        .replace(/_/g, '/');
      while (clean.length % 4 !== 0) clean += '=';
      const bin = global.atob(clean);
      const raw = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
      if (raw.byteLength < 64) return null;

      if (
        raw[0] === 0x52 && raw[1] === 0x49 && raw[2] === 0x46 && raw[3] === 0x46 &&
        raw[8] === 0x57 && raw[9] === 0x41 && raw[10] === 0x56 && raw[11] === 0x45
      ) {
        return new Blob([raw], { type: 'audio/wav' });
      }

      const sr = sampleRate || 24000;
      const dataLen = raw.byteLength - (raw.byteLength % 2);
      const out = new ArrayBuffer(44 + dataLen);
      const v = new DataView(out);
      const ws = function (o, s) {
        for (let j = 0; j < s.length; j++) v.setUint8(o + j, s.charCodeAt(j));
      };
      ws(0, 'RIFF');
      v.setUint32(4, 36 + dataLen, true);
      ws(8, 'WAVE');
      ws(12, 'fmt ');
      v.setUint32(16, 16, true);
      v.setUint16(20, 1, true);
      v.setUint16(22, 1, true);
      v.setUint32(24, sr, true);
      v.setUint32(28, sr * 2, true);
      v.setUint16(32, 2, true);
      v.setUint16(34, 16, true);
      ws(36, 'data');
      v.setUint32(40, dataLen, true);
      new Uint8Array(out, 44).set(raw.subarray(0, dataLen));
      return new Blob([out], { type: 'audio/wav' });
    } catch (_) {
      return null;
    }
  }

  function openAudioCacheDb() {
    return new Promise(function (resolve) {
      if (!global.indexedDB) return resolve(null);
      try {
        const req = global.indexedDB.open('organ_cloud_core_audio_v1', 1);
        req.onupgradeneeded = function (ev) {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains('tts')) db.createObjectStore('tts');
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function getCachedAudio(key) {
    const db = await openAudioCacheDb();
    if (!db || !key) return null;
    return await new Promise(function (resolve) {
      try {
        const req = db.transaction('tts', 'readonly').objectStore('tts').get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { resolve(null); };
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function setCachedAudio(key, blob) {
    const db = await openAudioCacheDb();
    if (!db || !key || !blob) return;
    try {
      db.transaction('tts', 'readwrite').objectStore('tts').put(blob, key);
    } catch (_) {}
  }

  function detectLessonSummaryId(text, lessonIdOrOpts) {
    if (typeof lessonIdOrOpts === 'number' && lessonIdOrOpts >= 1 && lessonIdOrOpts <= 20) {
      return Math.floor(lessonIdOrOpts);
    }
    if (lessonIdOrOpts && typeof lessonIdOrOpts === 'object' && Number(lessonIdOrOpts.lessonId) >= 1) {
      return Math.floor(Number(lessonIdOrOpts.lessonId));
    }
    const m = String(text || '').match(/บทที่\s*(\d{1,2})\b/);
    if (m) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 20) return n;
    }
    return 0;
  }

  function detectLessonAudioLang() {
    return 'th';
  }

  async function fetchStudioGuideBlob(text, gasUrl, voiceName, lessonIdOrOpts) {
    const cleanText = prepareNaturalThaiSpeech(text);
    const chosenVoice = voiceName || 'Sulafat';
    const cfg = getResolvedConfig();
    const primaryEndpoint = gasUrl || cfg.gatewayUrl || cfg.appsScriptUrl;
    const fallbackEndpoint = cfg.legacyAppsScriptUrl;

    if (!cleanText) throw new Error('ไม่มีข้อความสำหรับสร้างเสียงสตูดิโอ');

    const matchedLessonId = detectLessonSummaryId(text, lessonIdOrOpts);
    if (matchedLessonId >= 1 && matchedLessonId <= 20 && global.location && /^https?:$/i.test(global.location.protocol || '')) {
      try {
        const staticRes = await fetch('./audio/elearn-lesson-' + matchedLessonId + '-th.wav?v=202799');
        if (staticRes && staticRes.ok) {
          const staticBlob = await staticRes.blob();
          if (staticBlob && staticBlob.size > 4800) {
            return staticBlob;
          }
        }
      } catch (_) {}
    }

    if (!primaryEndpoint && !fallbackEndpoint) {
      throw new Error('ไม่พบปลายทางเซิร์ฟเวอร์เสียงสตูดิโอ (Gateway URL)');
    }

    const cacheKey = 'tts24k_' + chosenVoice + '_' + buildAnonTelemetryId(cleanText);
    const cached = await getCachedAudio(cacheKey);
    if (cached instanceof Blob && cached.size > 44) {
      return cached;
    }

    const endpointsToTry = [primaryEndpoint];
    if (fallbackEndpoint && fallbackEndpoint !== primaryEndpoint) {
      endpointsToTry.push(fallbackEndpoint);
    }

    let lastErr = new Error('เชื่อมต่อระบบเสียงสตูดิโอไม่สำเร็จ');

    for (let eIdx = 0; eIdx < endpointsToTry.length; eIdx++) {
      const endpoint = endpointsToTry[eIdx];
      if (!endpoint) continue;

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          redirect: 'follow',
          body: JSON.stringify({
            action: 'callGeminiTTS',
            text: cleanText,
            voiceName: chosenVoice
          })
        });

        if (!res.ok) {
          lastErr = new Error('เชื่อมต่อระบบเสียงสตูดิโอไม่สำเร็จ (HTTP ' + res.status + ')');
          continue;
        }

        const rawText = await res.text();
        let data = {};
        try {
          data = JSON.parse(rawText || '{}');
        } catch (_) {
          lastErr = new Error('ข้อมูลตอบกลับจากเซิร์ฟเวอร์เสียงสตูดิโอไม่ถูกต้อง');
          continue;
        }

        const base64Audio =
          data.audioBase64 ||
          data.audio ||
          data.audioContent ||
          data.pcmBase64 ||
          data.wavBase64 ||
          (data.inlineData && data.inlineData.data) ||
          (data.data && (data.data.audioBase64 || data.data.audio || data.data.audioContent)) ||
          (data.result && (data.result.audioBase64 || data.result.audio)) ||
          (data.candidates &&
            data.candidates[0] &&
            data.candidates[0].content &&
            data.candidates[0].content.parts &&
            data.candidates[0].content.parts[0] &&
            data.candidates[0].content.parts[0].inlineData &&
            data.candidates[0].content.parts[0].inlineData.data);

        if (!base64Audio) {
          lastErr = new Error(data.error || 'ไม่พบข้อมูลเสียงสตูดิโอ 24kHz จากเซิร์ฟเวอร์');
          continue;
        }

        const mimeHint = String(
          data.mimeType ||
            (data.inlineData && data.inlineData.mimeType) ||
            (data.candidates &&
              data.candidates[0] &&
              data.candidates[0].content &&
              data.candidates[0].content.parts &&
              data.candidates[0].content.parts[0] &&
              data.candidates[0].content.parts[0].inlineData &&
              data.candidates[0].content.parts[0].inlineData.mimeType) ||
            ''
        );
        const rateMatch = mimeHint.match(/rate=(\d+)/i);
        const detectedRate = rateMatch ? Number(rateMatch[1]) : 24000;

        const wavBlob = pcm16ToWavBlob(base64Audio, detectedRate || 24000);
        if (!wavBlob || wavBlob.size <= 44) {
          lastErr = new Error('ข้อมูลเสียง 24kHz ที่ได้รับไม่สมบูรณ์ กรุณาลองใหม่อีกครั้ง');
          continue;
        }

        await setCachedAudio(cacheKey, wavBlob);
        return wavBlob;
      } catch (err) {
        lastErr = err instanceof Error ? err : new Error(String(err || 'Network error'));
      }
    }

    throw lastErr;
  }

  // ============================================================================
  // 7. UNIFIED THEME & SMOOTH PAGE TRANSITION HELPERS
  // ============================================================================
  let smoothIsNavigating = false;
  let smoothVeilTimer = null;
  let smoothTransitionsBound = false;

  function resolvePreferredTheme() {
    try {
      const saved = global.localStorage && global.localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === 'dark' ? 'dark' : 'light';
    } catch (_) {
      return 'light';
    }
  }

  function applyPreferredTheme(mode, persist) {
    const next = mode === 'dark' ? 'dark' : 'light';
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('data-theme', next);
    }
    if (persist) {
      try {
        if (global.localStorage) global.localStorage.setItem(STORAGE_KEYS.THEME, next);
      } catch (_) {}
    }
    return next;
  }

  function navigateSmooth(url, title) {
    if (!url || smoothIsNavigating) return;
    smoothIsNavigating = true;
    clearTimeout(smoothVeilTimer);
    if (global.RJCLOUD_TRANSITION && typeof global.RJCLOUD_TRANSITION.navigate === 'function') {
      global.RJCLOUD_TRANSITION.navigate(url, { title: title || 'กำลังเปลี่ยนหน้า...' });
      return;
    }
    smoothVeilTimer = setTimeout(function () {
      try { global.location.href = url; } catch (_) {}
    }, 180);
  }

  function initSmoothTransitions() {
    if (smoothTransitionsBound) return;
    smoothTransitionsBound = true;
  }

  // ============================================================================
  // 8. CLEAN DUPLICATE LESSON PDF LABEL & "(ไทย / EN)" BADGE ON CLASSROOM UI
  // ============================================================================
  let pdfDupCleanerBound = false;
  function cleanDuplicateLessonPdfLabel() {
    if (!global.document || !global.document.body) return;
    const path = String((global.location && global.location.pathname) || '').toLowerCase();
    if (path.indexOf('aiskilllab') !== -1 || path.indexOf('exporter') !== -1) return;

    try {
      const candidates = global.document.querySelectorAll('div, span, p, label, strong');
      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        if (!el || el.dataset.ocCleanedPdf === '1') continue;
        const txt = String(el.textContent || '').replace(/[\u{1F300}-\u{1FAFF}]/gu, '').replace(/\s+/g, ' ').trim();
        if (txt !== 'เอกสารประกอบบทเรียนนี้') continue;

        let row = el.parentElement;
        let targetToHide = el;
        for (let depth = 0; depth < 3 && row; depth++) {
          const rowText = String(row.textContent || '');
          if (rowText.indexOf('เปิดเอกสาร PDF') !== -1) {
            targetToHide.style.display = 'none';
            targetToHide.setAttribute('aria-hidden', 'true');
            targetToHide.dataset.ocCleanedPdf = '1';
            row.style.justifyContent = 'flex-end';
            break;
          }
          targetToHide = row;
          row = row.parentElement;
        }
      }

      const btns = global.document.querySelectorAll('button, a, span');
      for (let j = 0; j < btns.length; j++) {
        const b = btns[j];
        if (!b || b.children.length > 2) continue;
        const raw = String(b.textContent || '');
        if (/\(\s*ไทย\s*\/\s*EN\s*\)/i.test(raw)) {
          const walker = global.document.createTreeWalker(b, 4);
          let node = walker.nextNode();
          while (node) {
            if (/\(\s*ไทย\s*\/\s*EN\s*\)/i.test(node.nodeValue || '')) {
              node.nodeValue = String(node.nodeValue).replace(/\s*\(\s*ไทย\s*\/\s*EN\s*\)/gi, '');
            }
            node = walker.nextNode();
          }
        }
      }
    } catch (_) {}
  }

  function initCleanDuplicatePdfLabel() {
    if (pdfDupCleanerBound || !global.document) return;
    pdfDupCleanerBound = true;
    const run = function () {
      cleanDuplicateLessonPdfLabel();
      if (typeof global.MutationObserver === 'function' && global.document.body) {
        const obs = new global.MutationObserver(function () {
          cleanDuplicateLessonPdfLabel();
        });
        obs.observe(global.document.body, { childList: true, subtree: true });
      }
    };
    if (global.document.body) run();
    else global.document.addEventListener('DOMContentLoaded', run, { once: true });
  }
  initCleanDuplicatePdfLabel();

  // ============================================================================
  // 9. STEP-BY-STEP VOICE MENTOR & AI AUTO-NAVIGATOR
  // ============================================================================
  const MENTOR_GUIDE_STEPS = [
    {
      step: 1,
      fileBase: 'mentor-01-register',
      shortTH: '1. ลงทะเบียน & OTP',
      titleTH: 'ขั้นที่ 1/10: ลงทะเบียน / เข้าสู่ระบบ & ยืนยัน OTP',
      nowTH: 'บุคลากรไทยกรอกข้อมูลวิชาชีพ • ผู้เรียนต่างชาติใช้ Email + OTP ระบบจะออกรหัสเรียนสากล (INT-2027-XXXXXX) ให้อัตโนมัติ (ไม่เก็บเลข Passport)',
      nextTH: 'เมื่อยืนยัน OTP สำเร็จ ระบบจะแสดงรหัสเรียนให้อ้างอิง และเปิดระบบจดจำการเรียนต่อเนื่องอัตโนมัติ',
      textTH: 'สวัสดีค่ะ ยินดีต้อนรับสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ พี่เลี้ยงจะดูแลคุณทีละขั้นตอนตั้งแต่ต้นจนรับใบประกาศนียบัตรเลยนะคะ ขั้นแรกให้เลือกประเภทผู้เรียนของคุณว่าเป็นผู้เรียนใหม่ ผู้เรียนต่อเนื่อง หรือผู้เทียบโอนชั่วโมงอบรมออนไซต์ จากนั้นกรอกชื่อ นามสกุล เลขใบประกอบวิชาชีพ สังกัดโรงพยาบาล กดยอมรับเงื่อนไขพีดีพีเอ และกรอกรหัสโอทีพีที่ส่งไปทางอีเมลเพื่อเข้าสู่ห้องเรียนได้เลยค่ะ'
    },
    {
      step: 2,
      fileBase: 'mentor-02-resume',
      shortTH: '2. ระบบจำเรียนต่อเนื่อง',
      titleTH: 'ขั้นที่ 2/10: ระบบจดจำการเรียนต่อเนื่องอัตโนมัติ (Auto-Resume)',
      nowTH: 'เรียนสะสมเวลาได้อย่างสบายใจ ระบบบันทึกเวลาเรียน ผลสอบ และผลฝึก AI ลงเครื่องและคลาวด์ทันทีทุกความเคลื่อนไหว',
      nextTH: 'หากติดภารกิจสามารถปิดเว็บแล้วกลับมาล็อกอินใหม่ด้วยอีเมลเดิมเพื่อเรียนต่อจุดเดิมได้ทันที (แม้เปลี่ยนเครื่อง)',
      textTH: 'ไม่ต้องกังวลเรื่องเวลาเลยนะคะ เพราะระบบของเรามีตัวช่วยจดจำการเรียนต่อเนื่องอัตโนมัติทั้งในเครื่องและบนคลาวด์ ทุกนาทีที่คุณดูวิดีโอ ผลสอบก่อนเรียน และประวัติการฝึกเอไอ จะถูกบันทึกไว้ทันที หากติดภารกิจขึ้นเวรหรือต้องปิดหน้าเว็บ เมื่อกลับมาเข้าสู่ระบบใหม่ด้วยอีเมลหรือเลขใบประกอบวิชาชีพเดิม ระบบจะพาคุณมาเรียนต่อจากจุดเดิมได้ทันทีแม้จะเปลี่ยนเครื่องจากมือถือไปคอมพิวเตอร์ค่ะ'
    },
    {
      step: 3,
      fileBase: 'mentor-03-pretest',
      shortTH: '3. ทำ Pre-test',
      titleTH: 'ขั้นที่ 3/10: ทำแบบทดสอบก่อนเรียน (Pre-test)',
      nowTH: 'ทำแบบทดสอบก่อนเรียนให้ครบทุกข้อเพื่อวัดพื้นฐาน 4 ด้าน (ไม่มีเกณฑ์ตก ไม่กระทบการรับใบประกาศนียบัตร)',
      nextTH: 'เมื่อส่งคำตอบ Pre-test แล้ว ระบบจะปลดล็อกห้องเรียนทั้ง 20 บทและสร้างแผนทบทวนเฉพาะบุคคลให้ทันที',
      textTH: 'ขั้นต่อไปคือการทำแบบทดสอบก่อนเรียน หรือพรีเทสต์ค่ะ สบายใจได้เลยนะคะ คะแนนก่อนเรียนไม่มีเกณฑ์ตกและไม่กระทบต่อการรับใบประกาศนียบัตร ระบบใช้เพื่อวัดพื้นฐานความรู้ 4 ด้าน เพื่อให้ผู้ช่วยเอไอช่วยสรุปให้คุณเห็นว่าบทเรียนไหนควรเน้นทบทวนเป็นพิเศษ เมื่อส่งคำตอบครบแล้ว ระบบจะปลดล็อกห้องเรียนทั้ง 20 บทให้คุณโดยอัตโนมัติค่ะ'
    },
    {
      step: 4,
      fileBase: 'mentor-04-roadmap',
      shortTH: '4. แถบ 5 ขั้น & เทียบโอน',
      titleTH: 'ขั้นที่ 4/10: ดูแถบความคืบหน้า 5 ขั้นตอน & สิทธิ์ยกเว้นชั่วโมงเรียน',
      nowTH: 'ดูแถบสถานะ 5 ขั้นตอนด้านบน (ผู้เทียบโอน Onsite และผู้เรียนต่างชาติได้รับการยกเว้นเกณฑ์ชั่วโมงดูวิดีโอไทยอัตโนมัติ)',
      nextTH: 'เริ่มศึกษาเนื้อหา 20 บท หรือเข้าฝึกห้องสื่อสาร 3 มิติ AI Skill Lab และทำแบบทดสอบหลังเรียนได้เลย',
      textTH: 'เมื่อเข้ามาในหน้าห้องเรียนหลัก ให้สังเกตแถบนำทาง 5 ขั้นตอนด้านบนนะคะ แถบนี้จะบอกชัดเจนตลอดเวลาว่าตอนนี้คุณอยู่ขั้นไหน และเหลืออีกกี่เปอร์เซ็นต์จึงจะปลดล็อกขั้นถัดไป สำหรับท่านที่เคยเข้าอบรมออนไซต์กับทางศูนย์ฯ และเลือกสิทธิ์เทียบโอน ระบบจะยกเว้นเกณฑ์ชั่วโมงเรียนให้อัตโนมัติ สามารถทบทวนเนื้อหาที่สนใจแล้วเข้าฝึกห้องเอไอและทำแบบทดสอบหลังเรียนได้เลยค่ะ'
    },
    {
      step: 5,
      fileBase: 'mentor-05-lessons',
      shortTH: '5. เรียน 20 บท (≥80%)',
      titleTH: 'ขั้นที่ 5/10: เรียนวิดีโอ 20 บทเรียน สะสมชั่วโมงครบเกณฑ์ 80%',
      nowTH: 'เปิดดูวิดีโอบทเรียน 1–20, เปิดเอกสาร PDF ประกอบ หรือกดฟังเสียงสรุป 1 นาที ระบบนับเวลาเรียนสะสมให้อัตโนมัติ',
      nextTH: 'เมื่อสะสมชั่วโมงเรียนครบ ≥ 80% ให้ไปฝึกห้องสื่อสาร 3 มิติ AI Skill Lab คุณฌิชา เพื่อเตรียมความพร้อมก่อนสอบ',
      textTH: 'ในขั้นการเรียนรู้บทเรียน มีทั้งหมด 20 บทเรียนค่ะ คุณสามารถกดเลือกดูทีละบท เปิดเอกสารพีดีเอฟประกอบ หรือกดฟังเสียงสรุปสาระสำคัญ 1 นาทีเพื่อทบทวนแบบเร่งด่วนได้ ระบบจะนับเวลาเรียนสะสมให้คุณอัตโนมัติในขณะที่เปิดเรียน เป้าหมายของขั้นนี้คือสะสมเวลาเรียนให้ครบอย่างน้อย 80 เปอร์เซ็นต์ เพื่อปลดล็อกการสอบหลังเรียนค่ะ'
    },
    {
      step: 6,
      fileBase: 'mentor-06-ai-tutor',
      shortTH: '6. AI Tutor & การ์ดทบทวน',
      titleTH: 'ขั้นที่ 6/10: ใช้ผู้ช่วย AI Tutor, การ์ดทบทวน และมินิเคสคลินิก',
      nowTH: 'สงสัยเกณฑ์สมองตาย, ยา DDAVP หรืออุณหภูมิขนส่งไต 2–4°C พิมพ์ถาม AI ด้านล่างได้เลย และยังสั่งให้ AI เปิดบทเรียนที่ต้องการให้อัตโนมัติได้ด้วย',
      nextTH: 'เมื่อทบทวนจุดสำคัญแม่นยำแล้ว กดเข้าห้องฝึกจำลอง 3 มิติ AI Skill Lab คุณฌิชา ได้เลย',
      textTH: 'ระหว่างเรียนหากมีข้อสงสัยเรื่องเกณฑ์สมองตาย การดูแลผู้บริจาคในไอซียู หรืออุณหภูมิขนส่งอวัยวะ คุณสามารถพิมพ์ถามผู้ช่วยเอไอติวเตอร์ในหน้าบทเรียนได้ตลอด 24 ชั่วโมง นอกจากนี้ยังมีฟีเจอร์การ์ดทบทวนความจำและมินิเคสจำลองคลินิกให้ลองกดฝึกทบทวนตัวเลขสำคัญก่อนสอบจริง ช่วยให้จำแม่นขึ้นและสอบผ่านได้ง่ายขึ้นเยอะเลยค่ะ'
    },
    {
      step: 7,
      fileBase: 'mentor-07-skilllab',
      shortTH: '7. ฝึก AI Skill Lab 3D',
      titleTH: 'ขั้นที่ 7/10: เข้าฝึกห้องจำลอง 3 มิติ AI Skill Lab คุณฌิชา (10 สเต็ป • ไทย/EN)',
      nowTH: 'เลือก Normal Mode แนะนำชื่อและบทบาทก่อนคุย ใช้ปุ่ม 🤫 เงียบ / 🧻 ทิชชู่ / ☕ กาแฟ (รองรับทั้งไทยและต่างชาติ EN) และยึดหลัก Decoupling',
      nextTH: 'เมื่อฝึกครบ 10 สเต็ปและกด “✅ บันทึกผลฝึกและไปต่อ” ระบบจะพากลับมาทำแบบทดสอบหลังเรียน (Post-test)',
      textTH: 'ก่อนเข้าห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชา พี่เลี้ยงแนะนำให้เริ่มต้นที่โหมดนอร์มอลก่อนนะคะ เพราะจะมีคำใบ้และแถบความไว้วางใจช่วยแนะนำครบทั้ง 10 สเต็ป เมื่อเข้าห้องแล้วให้แนะนำชื่อและบทบาทวิชาชีพของคุณก่อน สามารถพิมพ์หรือกดปุ่มไมค์พูดได้ตามธรรมชาติ อย่าลืมใช้ปุ่มความเงียบเยียวยา ปุ่มยื่นทิชชู่ และปุ่มกาแฟ และยึดหลักดีคัปปลิ้งโดยยังไม่รีบพูดเรื่องบริจาคก่อนคุณฌิชาจะเข้าใจภาวะสมองตายนะคะ'
    },
    {
      step: 8,
      fileBase: 'mentor-08-posttest',
      shortTH: '8. สอบ Post-test (≥80%)',
      titleTH: 'ขั้นที่ 8/10: ทำแบบทดสอบหลังเรียน (Post-test เกณฑ์ผ่าน 80%)',
      nowTH: 'กดเข้าสอบ Post-test ทำคะแนนให้ได้อย่างน้อย 80% (หากยังไม่ถึงเกณฑ์สามารถทบทวนจุดที่พลาดแล้วสอบใหม่ได้จนกว่าจะผ่าน)',
      nextTH: 'เมื่อสอบผ่าน ≥ 80% แล้ว ระบบจะปลดล็อกขั้นที่ 9: แบบประเมินความพึงพอใจ',
      textTH: 'เมื่อสะสมชั่วโมงเรียนครบ 80 เปอร์เซ็นต์ และฝึกห้องเอไอ สกิล แล็บเรียบร้อยแล้ว ปุ่มทำแบบทดสอบหลังเรียน หรือโพสต์เทสต์จะปลดล็อกให้กดเข้าสอบได้ทันทีค่ะ เกณฑ์ผ่านคือ 80 เปอร์เซ็นต์ขึ้นไป แต่ไม่ต้องเครียดนะคะ หากสอบครั้งแรกคะแนนยังไม่ถึงเกณฑ์ ระบบจะสรุปจุดที่ควรทบทวนให้และคุณสามารถกลับไปทบทวนแล้วกดสอบใหม่ได้จนกว่าจะผ่านค่ะ'
    },
    {
      step: 9,
      fileBase: 'mentor-09-eval',
      shortTH: '9. ประเมิน & CNEU',
      titleTH: 'ขั้นที่ 9/10: ทำแบบประเมินความพึงพอใจ และยืนยันข้อมูลรับรอง',
      nowTH: 'ประเมินความพึงพอใจต่อหลักสูตรสั้นๆ (< 1 นาที) เพื่อยืนยันการออกใบประกาศนียบัตร (และบันทึก CNEU สำหรับพยาบาลไทย)',
      nextTH: 'ส่งแบบประเมินปุ๊บ ปุ่มดาวน์โหลดประกาศนียบัตรดิจิทัลพร้อม QR Code จะเปิดให้ทันที!',
      textTH: 'เก่งมากเลยค่ะ คุณสอบผ่านแบบทดสอบหลังเรียนเรียบร้อยแล้ว เหลืออีกเพียงก้าวเดียวก่อนรับใบประกาศนียบัตรนะคะ ขอเชิญทำแบบประเมินความพึงพอใจต่อหลักสูตรสั้นๆ ใช้เวลาไม่ถึง 1 นาที เพื่อช่วยให้ศูนย์ฯ พัฒนาบทเรียนให้ดียิ่งขึ้น และเป็นการยืนยันข้อมูลสำหรับบันทึกหน่วยคะแนนการศึกษาต่อเนื่อง ซีเอ็นอียู ของท่านให้ครบถ้วนค่ะ'
    },
    {
      step: 10,
      fileBase: 'mentor-10-cert',
      shortTH: '10. รับใบประกาศฯ QR',
      titleTH: 'ขั้นที่ 10/10: ตรวจสอบและดาวน์โหลดประกาศนียบัตรดิจิทัลพร้อม QR Code',
      nowTH: 'ตรวจสอบชื่อ–นามสกุล สังกัด และรหัสอ้างอิงบนใบประกาศนียบัตร แล้วกดดาวน์โหลดเก็บไฟล์ความคมชัดสูง',
      nextTH: 'สำเร็จหลักสูตรครบ 100%! สามารถสแกน QR Code บนใบประกาศฯ เพื่อตรวจสอบรับรองได้ตลอดเวลาค่ะ',
      textTH: 'ขอแสดงความยินดีด้วยนะคะ คุณสำเร็จหลักสูตร ออร์แกน คลาวด์ สองจุดศูนย์ ครบทุกขั้นตอนเรียบร้อยแล้วค่ะ กรุณาตรวจสอบการสะกดชื่อ นามสกุล และสังกัดบนใบประกาศนียบัตรให้ถูกต้อง จากนั้นกดปุ่มดาวน์โหลดเพื่อเก็บไฟล์ความคมชัดสูงพร้อมคิวอาร์โค้ดตรวจสอบรับรองได้เลยค่ะ ขอบคุณที่ร่วมเป็นพลังสำคัญในการต่อชีวิตเพื่อนมนุษย์ไปกับศูนย์ความเป็นเลิศทางการแพทย์ โรงพยาบาลราชวิถี นะคะ'
    }
  ];

  const MENTOR_GUIDE_STEPS_EN = [
    { step: 1, shortEN: '1. Sign In & OTP', titleEN: 'Step 1/10: Registration & Email OTP Verification', nowEN: 'Sign in with Email + OTP. International learners receive an automatic Learner Reference ID (INT-2027-XXXXXX) with zero passport storage.', nextEN: 'Once verified, your progress is automatically saved across devices.' },
    { step: 2, shortEN: '2. Auto-Resume', titleEN: 'Step 2/10: Cloud Auto-Resume & Progress Sync', nowEN: 'Your completed modules, AI Skill Lab scores, and exam records sync automatically.', nextEN: 'Return anytime using the same email to resume right where you left off.' },
    { step: 3, shortEN: '3. Pre-Test', titleEN: 'Step 3/10: Pre-Test Diagnostic Assessment', nowEN: 'Complete the baseline Pre-test (no pass/fail penalty) to unlock all 20 clinical modules.', nextEN: 'Submitting the Pre-test unlocks the full classroom immediately.' },
    { step: 4, shortEN: '4. 5-Step Path', titleEN: 'Step 4/10: 5-Step Clinical Roadmap & Self-Paced Track', nowEN: 'Track your milestones at the top bar. International learners enjoy self-paced access to all 20 English briefings.', nextEN: 'Review the 20 clinical modules or launch the 3D AI Skill Lab.' },
    { step: 5, shortEN: '5. 20 Modules', titleEN: 'Step 5/10: 20 Clinical Modules & 24kHz Audio Briefings', nowEN: 'Study the 20 modules with 1-minute English clinical cheat sheets and 24kHz Sulafat studio audio briefings.', nextEN: 'Proceed to Step 3: 3D AI Skill Lab (Nicha Case Study).' },
    { step: 6, shortEN: '6. AI Tutor', titleEN: 'Step 6/10: 24/7 Clinical AI Tutor & Auto-Navigator', nowEN: 'Ask any clinical question or type commands like "Go to Lesson 12" to jump straight to any module.', nextEN: 'Enter the 3D AI Skill Lab once you feel confident with key concepts.' },
    { step: 7, shortEN: '7. 3D Skill Lab', titleEN: 'Step 7/10: 10-Step 3D AI Skill Lab (Nicha Case)', nowEN: 'Practice SPIKES & Decoupling in English with Nicha inside the 3D ICU family consultation lounge.', nextEN: 'Tap "Save & Continue" after completing the session to unlock the Post-test.' },
    { step: 8, shortEN: '8. Post-Test', titleEN: 'Step 8/10: Final Post-Test Certification Exam (≥80%)', nowEN: 'Score 80% or higher on the International Clinical Assessment (retakes allowed if needed).', nextEN: 'Passing ≥80% unlocks Step 9: Course Evaluation & Bilingual Certificate.' },
    { step: 9, shortEN: '9. Evaluation', titleEN: 'Step 9/10: Brief Course Satisfaction Survey (CSAT)', nowEN: 'Complete the 1-minute satisfaction rating to finalize your verified digital credential.', nextEN: 'Your bilingual TH/EN QR Certificate unlocks immediately.' },
    { step: 10, shortEN: '10. QR Certificate', titleEN: 'Step 10/10: Download Bilingual Certificate & Official Letter', nowEN: 'Verify your name and Reference ID, switch between English or Thai editions, and download PNG or Official Letter PDF.', nextEN: 'Congratulations! Scan the QR code anytime to verify authenticity.' }
  ];

  function resolveMentorLang() {
    try {
      const docLang = global.document && global.document.documentElement
        ? String(global.document.documentElement.getAttribute('lang') || '').toLowerCase()
        : '';
      if (docLang === 'en' || docLang === 'th') return docLang;
      const saved = global.localStorage && global.localStorage.getItem(STORAGE_KEYS.LANG);
      if (saved === 'en' || saved === 'th') return saved;
    } catch (_) {}
    return 'th';
  }

  const LESSON_AUTO_KEYWORDS = [
    { id: 1, kw: ['service plan', 'ยุทธศาสตร์', 'เป้าหมาย', 'นโยบาย', 'เซอร์วิสแพลน'] },
    { id: 2, kw: ['ดวงตา', 'กระจกตา', 'eye', 'ศูนย์ดวงตา', '6-8', '6 ถึง 8'] },
    { id: 3, kw: ['จริยธรรม', 'กฎหมาย', '18 ปี', 'autonomy', 'ความลับ', 'บัตรบริจาค'] },
    { id: 4, kw: ['ความสำคัญ', '8 ชีวิต', 'บทบาทบุคลากร', '3 ทีม'] },
    { id: 5, kw: ['จัดสรรอวัยวะ', 'odc', 'สภากาชาด', 'rule of rescue', 'คิวอวัยวะ'] },
    { id: 6, kw: ['เตรียมผู้ป่วยปลูกถ่ายไต', 'hla', 'crossmatch', 'ฟอกเลือด'] },
    { id: 7, kw: ['ประชาสัมพันธ์', 'ชีวิตใหม่', 'ส่งเสริม', 'เชิดชูเกียรติ'] },
    { id: 8, kw: ['กลุ่มงานการพยาบาล', 'สธ', 'กระทรวงสาธารณสุข', 'tc full-time'] },
    { id: 9, kw: ['คัดกรอง', 'identification', 'potential donor', 'ข้อห้าม', 'hiv', 'อายุ 70'] },
    { id: 10, kw: ['บรรจุ', 'ขนส่ง', 'packaging', 'cold chain', '2-4', '2 ถึง 4', 'น้ำแข็ง'] },
    { id: 11, kw: ['family approach', 'สื่อสารกับญาติ', 'decoupling', 'spikes', 'คุยกับญาติ', 'ความเชื่อ'] },
    { id: 12, kw: ['สมองตาย', 'brain death', 'apnea', 'lazarus', 'gcs', '6 ชั่วโมง', 'แพทย์ 3 ท่าน', 'eeg'] },
    { id: 13, kw: ['donor management', 'เบาจืด', 'ddavp', 'desmopressin', 'ecmo', 'ดูแลในไอซียู', 'icu'] },
    { id: 14, kw: ['procurement', 'ผ่าตัดจัดเก็บ', 'หัวใจ 4', 'golden period', 'ตกแต่งร่าง', 'ตกแต่งศพ'] },
    { id: 15, kw: ['หลังผ่าตัด', 'ภาวะสลัดไต', 'ปัสสาวะออกน้อย', 'แผลผ่าตัด'] },
    { id: 16, kw: ['ภาพรวมการปลูกถ่ายไต', 'living donor', 'deceased donor'] },
    { id: 17, kw: ['ยากดภูมิ', 'nsaid', 'สมุนไพร', 'เรื่องยา', 'drug level'] },
    { id: 18, kw: ['โภชนาการ', 'อาหาร', 'เกรปฟรุต', 'ส้มโอ', 'ของดิบ', 'หมักดอง'] },
    { id: 19, kw: ['คลินิกปลูกถ่ายไต', 'เข้ารับบริการ', 'ขึ้นทะเบียนรอรับไต'] },
    { id: 20, kw: ['ระยะต่างๆ', 'วัคซีน', 'เชื้อเป็น', '0 ถึง 3 เดือน', 'ดูแลระยะยาว'] }
  ];

  let mentorAudioEl = null;
  let mentorAudioUrl = null;
  let mentorPlayToken = 0;
  let mentorIsPlaying = false;
  let mentorIsLoading = false;
  let mentorSelectedStep = 1;
  let mentorWidgetBound = false;
  let mentorAiBusy = false;

  function detectCurrentMentorStep() {
    try {
      const user = loadSyncedLearnerSession();

      let activeLessonNum = 0;
      let domViewHint = '';
      if (global.document && global.document.body) {
        const bodyTxt = String(global.document.body.innerText || '');
        const mLesson = bodyTxt.match(/LESSON\s*(\d{1,2})\s*\/\s*20/i);
        if (mLesson) {
          activeLessonNum = Number(mLesson[1]) || 0;
          domViewHint = 'lessons';
        } else if (bodyTxt.indexOf('แบบทดสอบก่อนเรียน') !== -1 && bodyTxt.indexOf('ส่งคำตอบ') !== -1) {
          domViewHint = 'pretest';
        } else if (bodyTxt.indexOf('แบบทดสอบหลังเรียน') !== -1 && bodyTxt.indexOf('ส่งคำตอบ') !== -1) {
          domViewHint = 'posttest';
        } else if (bodyTxt.indexOf('แบบประเมินความพึงพอใจ') !== -1 && bodyTxt.indexOf('CNEU') !== -1) {
          domViewHint = 'eval';
        } else if (bodyTxt.indexOf('ดาวน์โหลดประกาศนียบัตร') !== -1 || bodyTxt.indexOf('ขอมอบประกาศนียบัตร') !== -1) {
          domViewHint = 'cert';
        }
      }

      if (!user || (!user.name && !user.email && !user.license && !user.learnerRefCode && !user.id)) {
        const fallbackStep = domViewHint === 'lessons' ? 5 : 1;
        return {
          step: fallbackStep, loggedIn: false, userName: '', userType: '',
          learnerRefCode: '', isInternational: false, resumeReady: false, activeLessonNum: activeLessonNum
        };
      }

      const userName = String(user.name || user.fullName || '').trim();
      const userType = classifyLearnerForCourse(user);
      const refCode = resolveLearnerReferenceId(user);
      const isIntl = isInternationalLearner(user);
      const hasPretest = Boolean(
        user.pretestDone ||
          user.pretestCompleted ||
          (user.pretestScore !== undefined && user.pretestScore !== null && user.pretestScore !== '')
      );
      const rules = evaluateLearningProgressRules(user);
      const latestSl = readLatestSkillLabHistory(user);
      const hasSkillLab = Boolean(user.skillLabCompleted || latestSl);

      let detectedStep = 5;
      if (domViewHint === 'pretest') detectedStep = 3;
      else if (domViewHint === 'posttest') detectedStep = 8;
      else if (domViewHint === 'eval') detectedStep = 9;
      else if (domViewHint === 'cert') detectedStep = 10;
      else if (domViewHint === 'lessons') detectedStep = 5;
      else if (!hasPretest) detectedStep = 3;
      else if (!rules.studyPassed) detectedStep = rules.studyPercent < 10 ? 4 : 5;
      else if (!hasSkillLab && !rules.posttestPassed) detectedStep = 7;
      else if (!rules.posttestPassed) detectedStep = 8;
      else if (!rules.evalDone) detectedStep = 9;
      else detectedStep = 10;

      return {
        step: detectedStep,
        loggedIn: true,
        userName: userName,
        userType: userType,
        learnerRefCode: refCode,
        isInternational: isIntl,
        resumeReady: true,
        studyPercent: rules.studyPercent,
        activeLessonNum: activeLessonNum
      };
    } catch (_) {
      return {
        step: 1, loggedIn: false, userName: '', userType: '',
        learnerRefCode: '', isInternational: false, resumeReady: false, activeLessonNum: 0
      };
    }
  }

  function stopMentorGuideAudio() {
    mentorPlayToken += 1;
    mentorIsPlaying = false;
    mentorIsLoading = false;
    if (mentorAudioEl) {
      try {
        mentorAudioEl.onended = null;
        mentorAudioEl.onerror = null;
        mentorAudioEl.pause();
        mentorAudioEl.currentTime = 0;
      } catch (_) {}
    }
    if (mentorAudioUrl) {
      try { URL.revokeObjectURL(mentorAudioUrl); } catch (_) {}
      mentorAudioUrl = null;
    }
    refreshMentorWidgetUi();
  }

  async function playMentorGuideAudio(stepNum) {
    const stepObj =
      MENTOR_GUIDE_STEPS.find(function (s) { return s.step === Number(stepNum); }) || MENTOR_GUIDE_STEPS[0];
    mentorSelectedStep = stepObj.step;

    stopMentorGuideAudio();
    const myToken = ++mentorPlayToken;
    mentorIsLoading = true;
    setMentorStatusText('กำลังเตรียมเสียงพี่เลี้ยง 24kHz...', false);
    refreshMentorWidgetUi();

    let audioBlob = null;

    if (global.location && /^https?:$/i.test(global.location.protocol || '')) {
      try {
        const staticUrl = './audio/' + stepObj.fileBase + '-th.wav?v=202799';
        const res = await fetch(staticUrl);
        if (res && res.ok) {
          const b = await res.blob();
          if (b && b.size > 4800) audioBlob = b;
        }
      } catch (_) {}
    }

    if (mentorPlayToken !== myToken) return false;

    if (!audioBlob && typeof fetchStudioGuideBlob === 'function') {
      try {
        audioBlob = await fetchStudioGuideBlob(stepObj.textTH, null, 'Sulafat');
      } catch (_) {
        audioBlob = null;
      }
    }

    if (mentorPlayToken !== myToken) return false;
    mentorIsLoading = false;

    if (!audioBlob || typeof Audio === 'undefined') {
      setMentorStatusText(
        'ยังไม่พบไฟล์เสียง ./audio/' + stepObj.fileBase + '-th.wav (อ่านคู่มือทีละขั้นด้านบนได้เลยค่ะ)',
        true
      );
      refreshMentorWidgetUi();
      return false;
    }

    try {
      if (!mentorAudioEl) {
        mentorAudioEl = new Audio();
        mentorAudioEl.playsInline = true;
      }
      mentorAudioUrl = URL.createObjectURL(audioBlob);
      mentorAudioEl.src = mentorAudioUrl;
      mentorIsPlaying = true;
      setMentorStatusText('🔊 พี่เลี้ยงกำลังอธิบายขั้นตอน (24kHz)...', false);
      refreshMentorWidgetUi();

      return await new Promise(function (resolve) {
        mentorAudioEl.onended = function () {
          if (mentorPlayToken === myToken) {
            mentorIsPlaying = false;
            setMentorStatusText('ฟังจบแล้วค่ะ แตะ “ขั้นถัดไป” เพื่อดูต่อได้เลย', false);
            refreshMentorWidgetUi();
          }
          resolve(true);
        };
        mentorAudioEl.onerror = function () {
          if (mentorPlayToken === myToken) {
            mentorIsPlaying = false;
            setMentorStatusText('ไม่สามารถเล่นไฟล์เสียงนี้ได้ชั่วคราวค่ะ', true);
            refreshMentorWidgetUi();
          }
          resolve(false);
        };
        const p = mentorAudioEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            if (mentorPlayToken === myToken) {
              mentorIsPlaying = false;
              setMentorStatusText('กรุณาแตะปุ่มฟังอีกครั้งเพื่อให้เบราว์เซอร์เล่นเสียงค่ะ', true);
              refreshMentorWidgetUi();
            }
            resolve(false);
          });
        }
      });
    } catch (_) {
      mentorIsPlaying = false;
      refreshMentorWidgetUi();
      return false;
    }
  }

  function navigateClassroomTarget(target) {
    if (!target || !target.type || !global.document) return { ok: false, note: '' };

    if (target.type === 'skilllab') {
      triggerAmbientPulse(7);
      navigateSmooth('./aiskilllab.html', 'กำลังเปิดห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา...');
      return { ok: true, note: 'กำลังพาเข้าสู่ห้องฝึก 3 มิติ AI Skill Lab คุณฌิชาค่ะ' };
    }

    if (target.type === 'lesson') {
      const lid = Math.max(1, Math.min(20, Number(target.lessonId) || 1));
      const padId = lid < 10 ? '0' + lid : String(lid);
      const lessons = Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [];
      const foundLesson = lessons.find(function (l) { return Number(l.id) === lid; });
      const titleSnippet = foundLesson && foundLesson.title ? String(foundLesson.title).slice(0, 14) : '';

      const clickables = Array.prototype.slice.call(global.document.querySelectorAll('button, [role="button"], a'));
      let matchedBtn = null;

      for (let i = 0; i < clickables.length; i++) {
        const el = clickables[i];
        if (!el || el.closest('#ocMentorDrawer')) continue;
        const txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!txt) continue;
        if (titleSnippet && txt.indexOf(titleSnippet) !== -1) {
          matchedBtn = el;
          break;
        }
        const reNum = new RegExp('^0?' + lid + '\\s+\\S');
        if (reNum.test(txt) || txt.indexOf('บทที่ ' + lid + ' ') !== -1 || txt.indexOf(padId + ' ') === 0) {
          matchedBtn = el;
        }
      }

      if (matchedBtn) {
        try {
          matchedBtn.click();
          matchedBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } catch (_) {}
        updateAmbientStage(5, true);
        return {
          ok: true,
          note: '✅ เปลี่ยนไปบทที่ ' + lid + (foundLesson ? ': ' + foundLesson.title : '') + ' ให้เรียบร้อยแล้วค่ะ'
        };
      }

      for (let k = 0; k < clickables.length; k++) {
        const t = String(clickables[k].textContent || '').trim();
        if (!clickables[k].closest('#ocMentorDrawer') && (t.indexOf('บทเรียน') !== -1 || t.indexOf('เข้าสู่บทเรียน') !== -1)) {
          try { clickables[k].click(); } catch (_) {}
          setTimeout(function () { navigateClassroomTarget({ type: 'lesson', lessonId: lid }); }, 320);
          return { ok: true, note: '⏳ กำลังเปิดหน้าบทเรียนและเลือกบทที่ ' + lid + ' ให้ค่ะ' };
        }
      }
      return { ok: false, note: 'ยังไม่พบสารบัญบทเรียนในหน้านี้ (กรุณาเข้าสู่ระบบหรือทำ Pre-test เพื่อปลดล็อก 20 บทก่อนนะคะ)' };
    }

    if (target.type === 'pdf' || target.type === 'summary') {
      const kw = target.type === 'pdf' ? 'เปิดเอกสาร PDF' : 'สรุป 1 นาที';
      const els = global.document.querySelectorAll('a, button');
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el || el.closest('#ocMentorDrawer')) continue;
        if (String(el.textContent || '').indexOf(kw) !== -1) {
          try { el.click(); } catch (_) {}
          triggerAmbientPulse(5);
          return {
            ok: true,
            note: target.type === 'pdf' ? '✅ กำลังเปิดเอกสาร PDF ประกอบบทเรียนนี้ให้ค่ะ' : '✅ เปิดสรุปสาระสำคัญ 1 นาทีให้เรียบร้อยแล้วค่ะ'
          };
        }
      }
      return { ok: false, note: 'บทเรียนนี้ยังไม่มีปุ่ม "' + kw + '" ให้เปิดในหน้านี้ค่ะ' };
    }

    const sectionMap = {
      pretest: { step: 3, kws: ['Pre-test', 'ก่อนเรียน', 'แบบทดสอบก่อนเรียน'], label: 'หน้าแบบทดสอบก่อนเรียน (Pre-test)' },
      lessons: { step: 5, kws: ['บทเรียน', 'ห้องเรียน', '20 บท'], label: 'หน้าบทเรียนออนไลน์ 20 บท' },
      posttest: { step: 8, kws: ['Post-test', 'หลังเรียน', 'แบบทดสอบหลังเรียน'], label: 'หน้าแบบทดสอบหลังเรียน (Post-test)' },
      eval: { step: 9, kws: ['ประเมิน', 'CNEU', 'ความพึงพอใจ'], label: 'หน้าแบบประเมินความพึงพอใจและ CNEU' },
      cert: { step: 10, kws: ['ประกาศนียบัตร', 'ใบประกาศ', 'Certificate'], label: 'หน้าประกาศนียบัตรดิจิทัล' }
    };
    const spec = sectionMap[target.type];
    if (spec) {
      const btns = global.document.querySelectorAll('button, a, [role="tab"]');
      for (let i = 0; i < btns.length; i++) {
        const el = btns[i];
        if (!el || el.closest('#ocMentorDrawer') || el.disabled) continue;
        const txt = String(el.textContent || '').trim();
        for (let j = 0; j < spec.kws.length; j++) {
          if (txt.indexOf(spec.kws[j]) !== -1) {
            try { el.click(); } catch (_) {}
            updateAmbientStage(spec.step, true);
            return { ok: true, note: '✅ พาไปที่ ' + spec.label + ' ให้เรียบร้อยแล้วค่ะ' };
          }
        }
      }
      return { ok: false, note: 'ปุ่มเข้าสู่ ' + spec.label + ' อาจยังไม่ปลดล็อกหรืออยู่ในหน้าถัดไปค่ะ' };
    }

    return { ok: false, note: '' };
  }

  function detectLocalNavIntent(queryText) {
    const q = String(queryText || '').trim();
    const low = q.toLowerCase();
    const wantsGo = /(ไป|เปิด|เปลี่ยน|พาไป|สลับ|ขอเรียน|ดูบท|เข้าห้อง|ทำข้อสอบ|สอบ)/.test(low);

    const mNum = q.match(/(?:บทที่|บทเรียนที่|บท|lesson)\s*(\d{1,2})\b/i);
    if (mNum) {
      const n = Number(mNum[1]);
      if (n >= 1 && n <= 20) return { type: 'lesson', lessonId: n };
    }

    if (/(skill\s*lab|สกิล\s*แล็บ|คุณฌิชา|คุณณิชา|ห้องฝึก\s*3\s*มิติ|ฝึกคุยกับญาติ)/.test(low) && wantsGo) {
      return { type: 'skilllab' };
    }
    if (/(เอกสาร|pdf|สไลด์|ชีท)/.test(low) && wantsGo) {
      return { type: 'pdf' };
    }
    if (/(สรุป\s*1\s*นาที)/.test(low) && wantsGo) {
      return { type: 'summary' };
    }
    if (/(pre-?test|พรีเทสต์|ก่อนเรียน)/.test(low) && wantsGo) {
      return { type: 'pretest' };
    }
    if (/(post-?test|โพสต์เทสต์|หลังเรียน|สอบจบ)/.test(low) && wantsGo) {
      return { type: 'posttest' };
    }
    if (/(ประเมินความพึงพอใจ|แบบประเมิน|cneu)/.test(low) && wantsGo) {
      return { type: 'eval' };
    }
    if (/(ประกาศนียบัตร|ใบประกาศ|certificate)/.test(low) && wantsGo) {
      return { type: 'cert' };
    }

    if (wantsGo) {
      for (let i = 0; i < LESSON_AUTO_KEYWORDS.length; i++) {
        const entry = LESSON_AUTO_KEYWORDS[i];
        for (let j = 0; j < entry.kw.length; j++) {
          if (low.indexOf(entry.kw[j]) !== -1) {
            return { type: 'lesson', lessonId: entry.id };
          }
        }
      }
    }
    return null;
  }

  async function askAiAndNavigate(queryText) {
    const isEn = resolveMentorLang() === 'en';
    const q = String(queryText || '').trim();
    if (!q) {
      return {
        ok: false,
        reply: isEn
          ? 'Please enter a clinical question or module number (1–20).'
          : 'กรุณาพิมพ์คำถามหรือชื่อบทเรียนที่ต้องการได้เลยค่ะ'
      };
    }

    const cfg = getResolvedConfig();
    const endpoints = [cfg.gatewayUrl || cfg.appsScriptUrl, cfg.legacyAppsScriptUrl].filter(Boolean);
    const localIntent = detectLocalNavIntent(q);

    const lessonsCatalog = (Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [])
      .map(function (l) { return l.id + '. ' + l.title; })
      .join('\n');

    const prompt = isEn
      ? ('You are the Clinical AI Mentor for Organ Cloud 2.0 at Rajavithi Hospital. Respond ONLY in clear, polite, accurate clinical English (2–4 concise lines).\n' +
          'Course Modules (1–20):\n' + lessonsCatalog + '\n\n' +
          'Learner query/command: "' + q + '"\n\n' +
          'Rules:\n' +
          '1. Answer concisely and accurately in pure English.\n' +
          '2. If the learner wants to jump to a module or page, append exactly ONE tag on the last line:\n' +
          '   - [[NAV:LESSON:1-20]] | [[NAV:PDF]] | [[NAV:SUMMARY]] | [[NAV:SKILLLAB]] | [[NAV:PRETEST]] | [[NAV:POSTTEST]] | [[NAV:EVAL]] | [[NAV:CERT]]')
      : ('คุณคือผู้ช่วยพี่เลี้ยง AI คลินิกของระบบ organ cloud 2.0 โรงพยาบาลราชวิถี (ตอบเป็นภาษาไทยที่สุภาพ กระชับ ชัดเจน และแม่นยำตามหลักการแพทย์เท่านั้น ห้ามตอบเป็นภาษาอังกฤษ)\n' +
          'รายชื่อบทเรียนทั้ง 20 บทในห้องเรียน:\n' + lessonsCatalog + '\n\n' +
          'คำถามหรือคำสั่งของผู้เรียน: "' + q + '"\n\n' +
          'กติกาการตอบ:\n' +
          '1. ตอบคำถามให้เข้าใจง่ายใน 2–4 บรรทัด\n' +
          '2. หากผู้เรียนต้องการเปลี่ยนบทเรียน หรือคำถามเกี่ยวข้องกับบทเรียนใดโดยตรงและควรเปิดบทนั้นให้ หรือต้องการไปหน้าอื่น ให้ใส่แท็กคำสั่งไว้บรรทัดสุดท้ายเพียง 1 แท็กจากรายการนี้:\n' +
          '   - [[NAV:LESSON:เลขบท 1-20]] (เช่น [[NAV:LESSON:12]])\n' +
          '   - [[NAV:PDF]] (เปิดเอกสาร PDF บทเรียนนี้)\n' +
          '   - [[NAV:SUMMARY]] (เปิดสรุป 1 นาที)\n' +
          '   - [[NAV:SKILLLAB]] (ไปห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา)\n' +
          '   - [[NAV:PRETEST]] | [[NAV:POSTTEST]] | [[NAV:EVAL]] | [[NAV:CERT]]\n' +
          '   (ถ้าเป็นคำถามทั่วไปที่ไม่ต้องเปลี่ยนหน้า ไม่ต้องใส่แท็ก [[NAV:...]])');

    let aiReply = '';
    let aiAction = null;

    for (let i = 0; i < endpoints.length; i++) {
      try {
        const res = await fetch(endpoints[i], {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'callGemini',
            prompt: prompt,
            thinkingLevel: 'low',
            temperature: 0.35,
            maxOutputTokens: 1024
          })
        });
        if (!res.ok) continue;
        const data = JSON.parse((await res.text()) || '{}');
        const raw = String(
          data.reply || data.text ||
          (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] && data.candidates[0].content.parts[0].text) || ''
        ).trim();
        if (raw) {
          const mTag = raw.match(/\[\[NAV:([A-Z]+)(?::(\d{1,2}))?\]\]/i);
          if (mTag) {
            const cmd = String(mTag[1] || '').toUpperCase();
            if (cmd === 'LESSON' && mTag[2]) aiAction = { type: 'lesson', lessonId: Number(mTag[2]) };
            else if (cmd === 'PDF') aiAction = { type: 'pdf' };
            else if (cmd === 'SUMMARY') aiAction = { type: 'summary' };
            else if (cmd === 'SKILLLAB') aiAction = { type: 'skilllab' };
            else if (cmd === 'PRETEST') aiAction = { type: 'pretest' };
            else if (cmd === 'POSTTEST') aiAction = { type: 'posttest' };
            else if (cmd === 'EVAL') aiAction = { type: 'eval' };
            else if (cmd === 'CERT') aiAction = { type: 'cert' };
          }
          aiReply = raw.replace(/\[\[NAV:[^\]]+\]\]/gi, '').trim();
          break;
        }
      } catch (_) {}
    }

    const chosenAction = aiAction || localIntent;
    let navResult = { ok: false, note: '' };
    if (chosenAction) {
      navResult = navigateClassroomTarget(chosenAction);
    }

    if (!aiReply) {
      aiReply = navResult.ok
        ? (isEn ? 'Done! I have navigated to the requested page.' : 'รับทราบค่ะ พี่เลี้ยงดำเนินการเปิดหน้าที่ต้องการให้เรียบร้อยแล้วนะคะ')
        : (isEn
          ? 'Clinical AI is temporarily busy. Please try again or specify a module number (1–20).'
          : 'ขณะนี้ไม่สามารถติดต่อเซิร์ฟเวอร์ AI ชั่วคราว กรุณาลองใหม่อีกครั้ง หรือระบุชื่อ/หมายเลขบทเรียน 1–20 เพื่อให้ระบบสลับหน้าให้ได้ทันทีค่ะ');
    }

    return { ok: true, reply: aiReply, action: chosenAction, navNote: navResult.note };
  }

  function setMentorStatusText(msg, isWarn) {
    const el = global.document && global.document.getElementById('ocMentorAudioStatus');
    if (!el) return;
    el.textContent = String(msg || '');
    el.style.color = isWarn ? '#d9486b' : '';
  }

  function refreshMentorWidgetUi() {
    if (!global.document) return;
    const panel = global.document.getElementById('ocMentorDrawer');
    if (!panel) return;

    const isEn = resolveMentorLang() === 'en';
    const info = detectCurrentMentorStep();
    const stepObj =
      MENTOR_GUIDE_STEPS.find(function (s) { return s.step === mentorSelectedStep; }) || MENTOR_GUIDE_STEPS[0];
    const stepObjEn =
      MENTOR_GUIDE_STEPS_EN.find(function (s) { return s.step === mentorSelectedStep; }) || MENTOR_GUIDE_STEPS_EN[0];

    const fabLabel = global.document.getElementById('ocMentorFabLabel');
    if (fabLabel) fabLabel.textContent = isEn ? 'Mentor & Ask AI' : 'พี่เลี้ยง & ถาม AI';

    const headerTitle = global.document.getElementById('ocMentorHeaderTitle');
    if (headerTitle) headerTitle.textContent = isEn ? '🧭 Clinical Mentor & AI Navigator' : '🧭 พี่เลี้ยงนำทาง & ถาม AI (ภาษาไทย)';

    const aiBoxTitle = global.document.getElementById('ocMentorAiBoxTitle');
    if (aiBoxTitle) aiBoxTitle.textContent = isEn ? '✨ Ask Clinical AI or Jump to Any Module' : '✨ ถาม AI หรือสั่งเปลี่ยนบทเรียน/หน้าเรียนอัตโนมัติ';

    const aiInput = global.document.getElementById('ocMentorAiInput');
    if (aiInput) aiInput.placeholder = isEn ? 'Ask a clinical question or type "Go to Lesson 12"...' : 'ถามความรู้ หรือพิมพ์ เช่น พาไปบทสมองตาย / เปิด PDF...';

    const aiSendBtn = global.document.getElementById('ocMentorAiSendBtn');
    if (aiSendBtn && !mentorAiBusy) aiSendBtn.textContent = isEn ? 'Send' : 'ส่ง';

    const nowLabel = global.document.getElementById('ocMentorNowLabel');
    if (nowLabel) nowLabel.textContent = isEn ? '✅ WHAT TO DO NOW' : '✅ ตอนนี้ต้องทำอะไร';

    const nextLabel = global.document.getElementById('ocMentorNextLabel');
    if (nextLabel) nextLabel.textContent = isEn ? '➡️ NEXT MILESTONE' : '➡️ เสร็จแล้วไปไหนต่อ';

    const syncBadge = global.document.getElementById('ocMentorSyncBadge');
    if (syncBadge) {
      if (info.loggedIn) {
        const refTag = info.learnerRefCode ? (isEn ? ' • ID: ' : ' • รหัสอ้างอิง: ') + info.learnerRefCode : '';
        syncBadge.textContent = (isEn ? '☁️ Current Stage ' : '☁️ ขั้นปัจจุบัน ') + info.step + '/10' +
          (info.activeLessonNum ? (isEn ? ' (Module ' : ' (บทที่ ') + info.activeLessonNum + '/20)' : '') + refTag;
      } else {
        syncBadge.textContent = isEn
          ? '☁️ Cloud Auto-Resume Ready • Starting at Step 1/10'
          : '☁️ ระบบจดจำเรียนต่อเนื่องพร้อมทำงาน • เริ่มที่ขั้น 1/10';
      }
    }

    const titleEl = global.document.getElementById('ocMentorStepTitle');
    const nowEl = global.document.getElementById('ocMentorNowText');
    const nextEl = global.document.getElementById('ocMentorNextText');
    const playBtn = global.document.getElementById('ocMentorPlayBtn');
    const prevBtn = global.document.getElementById('ocMentorPrevBtn');
    const autoBtn = global.document.getElementById('ocMentorAutoBtn');
    const nextStepBtn = global.document.getElementById('ocMentorNextStepBtn');

    if (titleEl) titleEl.textContent = isEn ? stepObjEn.titleEN : stepObj.titleTH;
    if (nowEl) nowEl.textContent = isEn ? stepObjEn.nowEN : stepObj.nowTH;
    if (nextEl) nextEl.textContent = isEn ? stepObjEn.nextEN : stepObj.nextTH;

    if (playBtn) {
      if (mentorIsLoading) {
        playBtn.innerHTML = isEn ? '⏳ Preparing 24kHz Voice...' : '⏳ กำลังเตรียมเสียง 24kHz...';
        playBtn.disabled = true;
      } else if (mentorIsPlaying) {
        playBtn.innerHTML = '<span class="oc-mentor-eq"><span></span><span></span><span></span><span></span></span><span>' +
          (isEn ? 'Stop Mentor Voice' : 'หยุดเสียงพี่เลี้ยง') + '</span>';
        playBtn.disabled = false;
      } else {
        playBtn.innerHTML = '<span>🔊</span><span>' +
          (isEn ? 'Listen to Step Guide (24kHz)' : 'ฟังพี่เลี้ยงอธิบายขั้นนี้ (24kHz ไทย)') + '</span>';
        playBtn.disabled = false;
      }
    }

    if (prevBtn) {
      prevBtn.textContent = isEn ? '« Prev' : '« ขั้นก่อนหน้า';
      prevBtn.disabled = stepObj.step <= 1;
    }
    if (autoBtn) autoBtn.textContent = isEn ? '🎯 My Current Step' : '🎯 ขั้นปัจจุบันของฉัน';
    if (nextStepBtn) {
      nextStepBtn.textContent = isEn ? 'Next »' : 'ขั้นถัดไป »';
      nextStepBtn.disabled = stepObj.step >= 10;
    }

    const railSegments = global.document.querySelectorAll('[data-oc-rail-step]');
    for (let r = 0; r < railSegments.length; r++) {
      const seg = railSegments[r];
      const sNum = Number(seg.getAttribute('data-oc-rail-step'));
      seg.classList.toggle('is-passed', sNum < info.step);
      seg.classList.toggle('is-active', sNum === mentorSelectedStep);
    }

    const quickChips = global.document.querySelectorAll('#ocMentorDrawer [data-oc-ai-quick]');
    const quickSpecs = [
      { th: 'บท 12 สมองตาย', en: 'Lesson 12 Brain Death', qTh: 'พาไปบทที่ 12 การวินิจฉัยสมองตาย', qEn: 'Go to Lesson 12 Brain Death Diagnosis' },
      { th: 'บท 10 บรรจุไต', en: 'Lesson 10 Cold Chain', qTh: 'พาไปบทที่ 10 บรรจุขนส่งไต 2-4 องศา', qEn: 'Go to Lesson 10 Kidney Packaging 2-4°C' },
      { th: 'เปิด PDF', en: 'Open PDF', qTh: 'เปิดเอกสาร PDF บทเรียนนี้', qEn: 'Open PDF slides for this lesson' },
      { th: 'เข้า AI Skill Lab', en: '3D AI Skill Lab', qTh: 'พาไปห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา', qEn: 'Go to 3D AI Skill Lab Nicha' }
    ];
    for (let c = 0; c < quickChips.length && c < quickSpecs.length; c++) {
      quickChips[c].textContent = isEn ? quickSpecs[c].en : quickSpecs[c].th;
      quickChips[c].setAttribute('data-oc-ai-quick', isEn ? quickSpecs[c].qEn : quickSpecs[c].qTh);
    }

    const pills = global.document.querySelectorAll('[data-oc-mentor-step]');
    for (let i = 0; i < pills.length; i++) {
      const btn = pills[i];
      const st = Number(btn.getAttribute('data-oc-mentor-step'));
      const itemTh = MENTOR_GUIDE_STEPS[st - 1];
      const itemEn = MENTOR_GUIDE_STEPS_EN[st - 1];
      if (itemTh && itemEn) btn.textContent = isEn ? itemEn.shortEN : itemTh.shortTH;
      btn.classList.toggle('is-selected', st === mentorSelectedStep);
      btn.classList.toggle('is-current-auto', st === info.step);
    }

    updateAmbientStage(info.step, false);
  }

  function openVoiceMentor(stepNum, focusAiInput) {
    ensureVoiceMentorDom();
    const info = detectCurrentMentorStep();
    mentorSelectedStep =
      typeof stepNum === 'number' && stepNum >= 1 && stepNum <= 10 ? Math.floor(stepNum) : info.step;
    const drawer = global.document.getElementById('ocMentorDrawer');
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    refreshMentorWidgetUi();
    if (focusAiInput) {
      const inp = global.document.getElementById('ocMentorAiInput');
      if (inp) setTimeout(function () { try { inp.focus(); } catch (_) {} }, 180);
    }
  }

  function closeVoiceMentor() {
    stopMentorGuideAudio();
    const drawer = global.document && global.document.getElementById('ocMentorDrawer');
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  function ensureVoiceMentorDom() {
    if (!global.document || !global.document.body) return;

    if (!global.document.getElementById('organ-cloud-mentor-css')) {
      const st = global.document.createElement('style');
      st.id = 'organ-cloud-mentor-css';
      st.textContent = [
        '.oc-mentor-fab {',
        '  position: fixed; left: 16px; bottom: max(18px, env(safe-area-inset-bottom)); z-index: 9400;',
        '  display: inline-flex; align-items: center; gap: 8px; padding: 10px 17px; border-radius: 9999px;',
        '  border: 1px solid rgba(255,255,255,0.68); cursor: pointer; font-family: "Prompt","Anuphan","Inter",sans-serif;',
        '  font-size: 12.5px; font-weight: 700; color: #ffffff;',
        '  background: linear-gradient(135deg, var(--oc-ambient-a, #1d7a71) 0%, var(--oc-ambient-b, #0369a1) 100%);',
        '  box-shadow: 0 12px 30px var(--oc-ambient-shadow, rgba(15, 118, 110, 0.36)), inset 0 1px 0 rgba(255,255,255,0.45);',
        '  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);',
        '  transition: transform 0.22s cubic-bezier(0.22,1,0.36,1), filter 0.2s ease, background 0.8s ease, box-shadow 0.8s ease;',
        '}',
        '.oc-mentor-fab:hover { transform: translateY(-2px) scale(1.015); filter: brightness(1.07); }',
        '.oc-mentor-fab:active { transform: scale(0.96); }',
        '.oc-mentor-dot { width: 8px; height: 8px; border-radius: 999px; background: #ffffff; box-shadow: 0 0 10px rgba(255,255,255,0.95); animation: ocDotBreath 3.2s ease-in-out infinite; }',
        '@keyframes ocDotBreath { 0%,100%{ transform: scale(0.85); opacity: 0.72; } 50%{ transform: scale(1.2); opacity: 1; } }',
        '.oc-mentor-drawer {',
        '  position: fixed; left: 16px; bottom: max(74px, calc(env(safe-area-inset-bottom) + 58px)); z-index: 9450;',
        '  width: min(92vw, 420px); max-height: 82vh; overflow-y: auto; border-radius: 28px; padding: 20px;',
        '  background: linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(232,238,244,0.96) 100%);',
        '  color: #1b2735; border: 1px solid rgba(255,255,255,0.92);',
        '  box-shadow: 0 24px 58px rgba(15, 23, 42, 0.24), 0 0 0 1px var(--oc-ambient-ring, rgba(36,120,112,0.18)), inset 0 1px 0 rgba(255,255,255,0.95);',
        '  backdrop-filter: blur(24px) saturate(165%); -webkit-backdrop-filter: blur(24px) saturate(165%);',
        '  font-family: "Anuphan","Inter",sans-serif; opacity: 0; transform: translateY(16px) scale(0.97); pointer-events: none;',
        '  transition: opacity 0.26s ease, transform 0.28s cubic-bezier(0.22,1,0.36,1);',
        '}',
        'html[data-theme="dark"] .oc-mentor-drawer {',
        '  background: linear-gradient(155deg, rgba(32, 41, 54, 0.93) 0%, rgba(20, 26, 36, 0.96) 100%);',
        '  color: #f1f5f9; border-color: rgba(255,255,255,0.12);',
        '  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.68), 0 0 0 1px var(--oc-ambient-ring, rgba(94,234,212,0.22)), inset 0 1px 0 rgba(255,255,255,0.08);',
        '}',
        '.oc-mentor-drawer.is-open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }',
        '.oc-mentor-rail { display: grid; grid-template-columns: repeat(10, 1fr); gap: 4px; margin-bottom: 12px; }',
        '.oc-mentor-rail-seg { height: 4px; border-radius: 999px; background: rgba(148,163,184,0.26); transition: all 0.25s ease; }',
        '.oc-mentor-rail-seg.is-passed { background: #14b8a6; opacity: 0.65; }',
        '.oc-mentor-rail-seg.is-active { background: linear-gradient(90deg, #14b8a6, #0284c7); box-shadow: 0 0 8px rgba(20,184,166,0.55); transform: scaleY(1.25); }',
        '.oc-mentor-card {',
        '  border-radius: 18px; padding: 12px 14px; background: rgba(255,255,255,0.72);',
        '  border: 1px solid rgba(255,255,255,0.85); box-shadow: 0 4px 14px rgba(15,23,42,0.04);',
        '}',
        'html[data-theme="dark"] .oc-mentor-card { background: rgba(13,20,32,0.58); border-color: rgba(255,255,255,0.08); box-shadow: none; }',
        '.oc-mentor-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 11px; }',
        '.oc-mentor-pill {',
        '  border: 1px solid rgba(148,163,184,0.32); background: rgba(255,255,255,0.45); color: inherit; border-radius: 999px;',
        '  padding: 4px 10px; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: all 0.16s ease;',
        '}',
        'html[data-theme="dark"] .oc-mentor-pill { background: rgba(255,255,255,0.04); }',
        '.oc-mentor-pill.is-current-auto { border-color: var(--oc-ambient-a, #0f766e); color: var(--oc-ambient-a, #0f766e); box-shadow: 0 0 12px var(--oc-ambient-ring, rgba(36,120,112,0.22)); }',
        'html[data-theme="dark"] .oc-mentor-pill.is-current-auto { border-color: #5eead4; color: #5eead4; }',
        '.oc-mentor-pill.is-selected { background: linear-gradient(135deg, var(--oc-ambient-a, #247870), var(--oc-ambient-b, #0369a1)); color: #ffffff !important; border-color: transparent; }',
        '.oc-mentor-btn-main {',
        '  width: 100%; border: none; border-radius: 999px; padding: 11px 16px; font-family: "Prompt","Inter",sans-serif;',
        '  font-size: 12.5px; font-weight: 700; color: #ffffff; cursor: pointer;',
        '  display: inline-flex; align-items: center; justify-content: center; gap: 8px;',
        '  background: linear-gradient(135deg, var(--oc-ambient-a, #247870) 0%, var(--oc-ambient-b, #0369a1) 100%);',
        '  box-shadow: 0 10px 22px -6px rgba(15, 118, 110, 0.42), inset 0 1px 0 rgba(255,255,255,0.35);',
        '  transition: transform 0.16s ease, filter 0.16s ease;',
        '}',
        '.oc-mentor-btn-main:hover:not(:disabled) { filter: brightness(1.06); transform: translateY(-1px); }',
        '.oc-mentor-btn-main:disabled { opacity: 0.55; cursor: not-allowed; }',
        '.oc-mentor-eq { display: inline-flex; align-items: flex-end; gap: 2.5px; height: 13px; }',
        '.oc-mentor-eq span { width: 2.5px; height: 100%; border-radius: 999px; background: #fde68a; animation: ocMentorWave 0.65s ease-in-out infinite; }',
        '.oc-mentor-eq span:nth-child(2) { animation-delay: 0.14s; }',
        '.oc-mentor-eq span:nth-child(3) { animation-delay: 0.28s; }',
        '.oc-mentor-eq span:nth-child(4) { animation-delay: 0.18s; }',
        '@keyframes ocMentorWave { 0%,100%{ transform: scaleY(0.28); } 50%{ transform: scaleY(1); } }',
        '.oc-mentor-btn-sm {',
        '  border: 1px solid rgba(148,163,184,0.36); background: rgba(255,255,255,0.45); color: inherit;',
        '  border-radius: 999px; padding: 5px 12px; font-size: 11px; font-weight: 700; cursor: pointer; transition: all 0.16s ease;',
        '}',
        'html[data-theme="dark"] .oc-mentor-btn-sm { background: rgba(255,255,255,0.05); }',
        '.oc-mentor-btn-sm:hover:not(:disabled) { border-color: var(--oc-ambient-a, #247870); color: var(--oc-ambient-a, #247870); }',
        '.oc-mentor-btn-sm:disabled { opacity: 0.4; cursor: not-allowed; }',
        '.oc-mentor-ai-input {',
        '  flex: 1; min-width: 0; border-radius: 999px; border: 1px solid rgba(148,163,184,0.38);',
        '  padding: 8px 13px; font-size: 12px; background: rgba(255,255,255,0.92); color: #1b2735; outline: none;',
        '}',
        'html[data-theme="dark"] .oc-mentor-ai-input { background: rgba(15,23,42,0.82); color: #f8fafc; border-color: rgba(255,255,255,0.16); }',
        '.oc-mentor-ai-input:focus { border-color: var(--oc-ambient-a, #247870); box-shadow: 0 0 0 2px rgba(20,184,166,0.18); }',
        '.oc-mentor-chip {',
        '  border: 1px solid rgba(36,120,112,0.28); background: rgba(36,120,112,0.09); color: #0f766e;',
        '  border-radius: 999px; padding: 3.5px 10px; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: all 0.16s ease;',
        '}',
        '.oc-mentor-chip:hover { background: rgba(36,120,112,0.18); }',
        'html[data-theme="dark"] .oc-mentor-chip { color: #5eead4; background: rgba(94,234,212,0.12); border-color: rgba(94,234,212,0.28); }'
      ].join('\n');
      global.document.head.appendChild(st);
    }

    if (!global.document.getElementById('ocMentorFab')) {
      const fab = global.document.createElement('button');
      fab.id = 'ocMentorFab';
      fab.type = 'button';
      fab.className = 'oc-mentor-fab';
      fab.setAttribute('aria-label', 'เปิดพี่เลี้ยงนำทางการเรียนและถาม AI');
      fab.innerHTML = '<span class="oc-mentor-dot" aria-hidden="true"></span><span>🧭</span><span id="ocMentorFabLabel">พี่เลี้ยง &amp; ถาม AI</span>';
      fab.addEventListener('click', function () {
        const dr = global.document.getElementById('ocMentorDrawer');
        if (dr && dr.classList.contains('is-open')) closeVoiceMentor();
        else openVoiceMentor();
      });
      global.document.body.appendChild(fab);
    }

    if (!global.document.getElementById('ocMentorDrawer')) {
      const drawer = global.document.createElement('aside');
      drawer.id = 'ocMentorDrawer';
      drawer.className = 'oc-mentor-drawer';
      drawer.setAttribute('aria-hidden', 'true');
      const railHtml = MENTOR_GUIDE_STEPS.map(function (s) {
        return '<span class="oc-mentor-rail-seg" data-oc-rail-step="' + s.step + '"></span>';
      }).join('');
      const pillsHtml = MENTOR_GUIDE_STEPS.map(function (s) {
        return '<button type="button" class="oc-mentor-pill" data-oc-mentor-step="' + s.step + '">' + s.shortTH + '</button>';
      }).join('');

      drawer.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
        '  <div id="ocMentorHeaderTitle" style="font-family:Prompt,Inter,sans-serif;font-weight:800;font-size:14px;">🧭 พี่เลี้ยงนำทาง &amp; ถาม AI (ภาษาไทย)</div>' +
        '  <button id="ocMentorCloseBtn" type="button" class="oc-mentor-btn-sm" aria-label="ปิด">✕</button>' +
        '</div>' +
        '<div id="ocMentorSyncBadge" style="font-size:11px;font-weight:700;color:#0f766e;margin-bottom:8px;">☁️ ระบบจดจำเรียนต่อเนื่องอัตโนมัติ</div>' +
        '<div class="oc-mentor-rail" aria-hidden="true">' + railHtml + '</div>' +
        '<div class="oc-mentor-card" style="margin-bottom:10px;">' +
        '  <div id="ocMentorAiBoxTitle" style="font-size:11px;font-weight:800;color:#0369a1;margin-bottom:6px;">✨ ถาม AI หรือสั่งเปลี่ยนบทเรียน/หน้าเรียนอัตโนมัติ</div>' +
        '  <form id="ocMentorAiForm" style="display:flex;align-items:center;gap:6px;">' +
        '    <input id="ocMentorAiInput" type="text" class="oc-mentor-ai-input" placeholder="ถามความรู้ หรือพิมพ์ เช่น พาไปบทสมองตาย / เปิด PDF..." />' +
        '    <button id="ocMentorAiSendBtn" type="submit" class="oc-mentor-btn-sm" style="background:linear-gradient(135deg,#247870,#0f766e);color:#fff;border-color:transparent;">ส่ง</button>' +
        '  </form>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;">' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="พาไปบทที่ 12 การวินิจฉัยสมองตาย">บท 12 สมองตาย</button>' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="พาไปบทที่ 10 บรรจุขนส่งไต 2-4 องศา">บท 10 บรรจุไต</button>' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="เปิดเอกสาร PDF บทเรียนนี้">เปิด PDF</button>' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="พาไปห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา">เข้า AI Skill Lab</button>' +
        '  </div>' +
        '  <div id="ocMentorAiReply" style="display:none;margin-top:8px;font-size:11.5px;line-height:1.55;padding-top:7px;border-top:1px dashed rgba(148,163,184,0.32);"></div>' +
        '</div>' +
        '<div style="font-family:Prompt,Inter,sans-serif;font-weight:700;font-size:13px;margin-bottom:7px;" id="ocMentorStepTitle"></div>' +
        '<div class="oc-mentor-card" style="margin-bottom:7px;">' +
        '  <div id="ocMentorNowLabel" style="font-size:11px;font-weight:700;color:#0f766e;margin-bottom:3px;">✅ ตอนนี้ต้องทำอะไร</div>' +
        '  <div id="ocMentorNowText" style="font-size:11.8px;line-height:1.52;"></div>' +
        '</div>' +
        '<div class="oc-mentor-card" style="margin-bottom:10px;">' +
        '  <div id="ocMentorNextLabel" style="font-size:11px;font-weight:700;color:#0369a1;margin-bottom:3px;">➡️ เสร็จแล้วไปไหนต่อ</div>' +
        '  <div id="ocMentorNextText" style="font-size:11.8px;line-height:1.52;"></div>' +
        '</div>' +
        '<button id="ocMentorPlayBtn" type="button" class="oc-mentor-btn-main"><span>🔊</span><span>ฟังพี่เลี้ยงอธิบายขั้นนี้ (24kHz ไทย)</span></button>' +
        '<div id="ocMentorAudioStatus" style="font-size:11px;margin-top:6px;min-height:16px;opacity:0.86;"></div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;">' +
        '  <button id="ocMentorPrevBtn" type="button" class="oc-mentor-btn-sm">« ขั้นก่อนหน้า</button>' +
        '  <button id="ocMentorAutoBtn" type="button" class="oc-mentor-btn-sm">🎯 ขั้นปัจจุบันของฉัน</button>' +
        '  <button id="ocMentorNextStepBtn" type="button" class="oc-mentor-btn-sm">ขั้นถัดไป »</button>' +
        '</div>' +
        '<div class="oc-mentor-pills">' + pillsHtml + '</div>';

      global.document.body.appendChild(drawer);

      const closeBtn = global.document.getElementById('ocMentorCloseBtn');
      const playBtn = global.document.getElementById('ocMentorPlayBtn');
      const prevBtn = global.document.getElementById('ocMentorPrevBtn');
      const nextBtn = global.document.getElementById('ocMentorNextStepBtn');
      const autoBtn = global.document.getElementById('ocMentorAutoBtn');
      const aiForm = global.document.getElementById('ocMentorAiForm');
      const aiInput = global.document.getElementById('ocMentorAiInput');
      const aiSendBtn = global.document.getElementById('ocMentorAiSendBtn');
      const aiReplyBox = global.document.getElementById('ocMentorAiReply');

      const submitAiPrompt = async function (text) {
        const clean = String(text || '').trim();
        if (!clean || mentorAiBusy) return;
        mentorAiBusy = true;
        if (aiSendBtn) { aiSendBtn.disabled = true; aiSendBtn.textContent = '...'; }
        if (aiReplyBox) {
          aiReplyBox.style.display = 'block';
          aiReplyBox.innerHTML = '<span style="opacity:0.75;">⏳ ' +
            (resolveMentorLang() === 'en' ? 'Clinical AI is analyzing your request...' : 'พี่เลี้ยง AI กำลังวิเคราะห์คำถามและตรวจสอบหน้าเรียนให้ค่ะ...') +
            '</span>';
        }
        try {
          const res = await askAiAndNavigate(clean);
          if (aiReplyBox) {
            const safeReply = String(res.reply || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>');
            const safeNote = res.navNote
              ? '<div style="margin-top:6px;font-weight:700;color:#0f766e;">' + String(res.navNote).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</div>'
              : '';
            aiReplyBox.innerHTML = safeReply + safeNote;
          }
          if (aiInput) aiInput.value = '';
        } finally {
          mentorAiBusy = false;
          if (aiSendBtn) { aiSendBtn.disabled = false; aiSendBtn.textContent = resolveMentorLang() === 'en' ? 'Send' : 'ส่ง'; }
        }
      };

      if (aiForm) {
        aiForm.addEventListener('submit', function (e) {
          e.preventDefault();
          submitAiPrompt(aiInput ? aiInput.value : '');
        });
      }

      const quickChips = drawer.querySelectorAll('[data-oc-ai-quick]');
      for (let q = 0; q < quickChips.length; q++) {
        quickChips[q].addEventListener('click', function () {
          submitAiPrompt(this.getAttribute('data-oc-ai-quick') || '');
        });
      }

      if (closeBtn) closeBtn.addEventListener('click', closeVoiceMentor);
      if (playBtn) {
        playBtn.addEventListener('click', function () {
          if (mentorIsPlaying) stopMentorGuideAudio();
          else playMentorGuideAudio(mentorSelectedStep);
        });
      }
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          if (mentorSelectedStep > 1) {
            stopMentorGuideAudio();
            mentorSelectedStep -= 1;
            refreshMentorWidgetUi();
          }
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (mentorSelectedStep < 10) {
            stopMentorGuideAudio();
            mentorSelectedStep += 1;
            refreshMentorWidgetUi();
          }
        });
      }
      if (autoBtn) {
        autoBtn.addEventListener('click', function () {
          stopMentorGuideAudio();
          mentorSelectedStep = detectCurrentMentorStep().step;
          refreshMentorWidgetUi();
        });
      }

      const pills = drawer.querySelectorAll('[data-oc-mentor-step]');
      for (let i = 0; i < pills.length; i++) {
        pills[i].addEventListener('click', function () {
          const st = Number(this.getAttribute('data-oc-mentor-step'));
          if (st >= 1 && st <= 10) {
            stopMentorGuideAudio();
            mentorSelectedStep = st;
            refreshMentorWidgetUi();
          }
        });
      }

      global.addEventListener('rjcloud:lang-change', refreshMentorWidgetUi);
      if (typeof global.MutationObserver === 'function' && global.document.documentElement) {
        new global.MutationObserver(refreshMentorWidgetUi).observe(global.document.documentElement, {
          attributes: true,
          attributeFilter: ['lang']
        });
      }
    }
  }

  // ============================================================================
  // 10. MINIMAL AMBIENT STAGE LIGHTING ENGINE
  // ============================================================================
  const AMBIENT_STAGE_PALETTES = {
    register: { a: '#0284c7', b: '#14b8a6', glowA: 'rgba(14, 165, 233, 0.14)', glowB: 'rgba(20, 184, 166, 0.11)', ring: 'rgba(14, 165, 233, 0.24)', shadow: 'rgba(14, 165, 233, 0.30)', label: 'ลงทะเบียน & เตรียมพร้อม' },
    pretest:  { a: '#4f46e5', b: '#0ea5e9', glowA: 'rgba(99, 102, 241, 0.13)', glowB: 'rgba(56, 189, 248, 0.11)', ring: 'rgba(99, 102, 241, 0.24)', shadow: 'rgba(79, 70, 229, 0.30)', label: 'แบบทดสอบก่อนเรียน (Pre-test)' },
    lessons:  { a: '#0f766e', b: '#0369a1', glowA: 'rgba(20, 184, 166, 0.15)', glowB: 'rgba(14, 165, 233, 0.11)', ring: 'rgba(20, 184, 166, 0.24)', shadow: 'rgba(15, 118, 110, 0.32)', label: 'ห้องเรียนออนไลน์ 20 บท' },
    skilllab: { a: '#e11d48', b: '#f59e0b', glowA: 'rgba(244, 63, 94, 0.13)',  glowB: 'rgba(251, 146, 60, 0.10)', ring: 'rgba(244, 63, 94, 0.24)',  shadow: 'rgba(225, 29, 72, 0.30)',  label: 'ห้องฝึก 3 มิติ AI Skill Lab' },
    posttest: { a: '#d97706', b: '#0284c7', glowA: 'rgba(245, 158, 11, 0.14)', glowB: 'rgba(14, 165, 233, 0.10)', ring: 'rgba(245, 158, 11, 0.26)', shadow: 'rgba(217, 119, 6, 0.30)',  label: 'แบบทดสอบหลังเรียน (Post-test)' },
    eval:     { a: '#7c3aed', b: '#14b8a6', glowA: 'rgba(139, 92, 246, 0.13)', glowB: 'rgba(20, 184, 166, 0.11)', ring: 'rgba(139, 92, 246, 0.24)', shadow: 'rgba(124, 58, 237, 0.30)', label: 'ประเมินความพึงพอใจ & CNEU' },
    cert:     { a: '#ca8a04', b: '#10b981', glowA: 'rgba(234, 179, 8, 0.16)',  glowB: 'rgba(16, 185, 129, 0.13)', ring: 'rgba(234, 179, 8, 0.28)',  shadow: 'rgba(16, 185, 129, 0.34)', label: 'สำเร็จหลักสูตร • ประกาศนียบัตร' }
  };

  let ambientInitialized = false;
  let lastAmbientStageKey = '';
  let lastAmbientLessonNum = 0;
  let ambientPulseTimer = null;

  function resolveAmbientKeyByStep(stepNum) {
    const s = Number(stepNum) || 1;
    if (s <= 2) return 'register';
    if (s === 3) return 'pretest';
    if (s <= 6) return 'lessons';
    if (s === 7) return 'skilllab';
    if (s === 8) return 'posttest';
    if (s === 9) return 'eval';
    return 'cert';
  }

  function ensureAmbientDom() {
    if (!global.document || !global.document.body) return;
    if (!global.document.getElementById('organ-cloud-ambient-css')) {
      const style = global.document.createElement('style');
      style.id = 'organ-cloud-ambient-css';
      style.textContent = [
        '.oc-ambient-stage {',
        '  position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;',
        '  transition: opacity 0.9s ease;',
        '}',
        '.oc-ambient-orb {',
        '  position: absolute; border-radius: 9999px; filter: blur(84px); will-change: transform, opacity;',
        '  transition: background 1.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s ease, transform 1.4s ease;',
        '}',
        '.oc-ambient-orb-top {',
        '  top: -120px; left: 50%; width: min(76vw, 760px); height: 260px;',
        '  transform: translate3d(-50%, 0, 0);',
        '  background: radial-gradient(ellipse at center, var(--oc-ambient-glow-a, rgba(20,184,166,0.15)) 0%, transparent 72%);',
        '  animation: ocAmbientDriftA 11s ease-in-out infinite;',
        '}',
        '.oc-ambient-orb-corner {',
        '  bottom: -140px; right: -110px; width: min(64vw, 560px); height: 320px;',
        '  background: radial-gradient(ellipse at center, var(--oc-ambient-glow-b, rgba(14,165,233,0.11)) 0%, transparent 72%);',
        '  animation: ocAmbientDriftB 13s ease-in-out infinite;',
        '}',
        '.oc-ambient-rim {',
        '  position: fixed; top: 0; left: 0; right: 0; height: 2.5px; z-index: 9350; pointer-events: none;',
        '  background: linear-gradient(90deg, transparent 0%, var(--oc-ambient-a, #0f766e) 35%, var(--oc-ambient-b, #0369a1) 65%, transparent 100%);',
        '  opacity: 0.42; transition: background 1.2s ease, opacity 0.55s ease;',
        '}',
        '.oc-ambient-stage.is-pulsing .oc-ambient-orb-top { opacity: 1; transform: translate3d(-50%, 16px, 0) scale(1.12); }',
        '.oc-ambient-rim.is-pulsing { opacity: 0.92; height: 3px; }',
        '@keyframes ocAmbientDriftA {',
        '  0%, 100% { transform: translate3d(-50%, 0, 0) scale(1); opacity: 0.72; }',
        '  50% { transform: translate3d(-47%, 14px, 0) scale(1.07); opacity: 0.96; }',
        '}',
        '@keyframes ocAmbientDriftB {',
        '  0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.65; }',
        '  50% { transform: translate3d(-22px, -14px, 0) scale(1.08); opacity: 0.92; }',
        '}',
        '@media (prefers-reduced-motion: reduce) {',
        '  .oc-ambient-orb-top, .oc-ambient-orb-corner { animation: none !important; }',
        '}'
      ].join('\n');
      global.document.head.appendChild(style);
    }

    if (!global.document.getElementById('ocAmbientStage')) {
      const stage = global.document.createElement('div');
      stage.id = 'ocAmbientStage';
      stage.className = 'oc-ambient-stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.innerHTML =
        '<div class="oc-ambient-orb oc-ambient-orb-top"></div>' +
        '<div class="oc-ambient-orb oc-ambient-orb-corner"></div>';
      global.document.body.insertBefore(stage, global.document.body.firstChild);
    }
    if (!global.document.getElementById('ocAmbientRim')) {
      const rim = global.document.createElement('div');
      rim.id = 'ocAmbientRim';
      rim.className = 'oc-ambient-rim';
      rim.setAttribute('aria-hidden', 'true');
      global.document.body.appendChild(rim);
    }
  }

  function triggerAmbientPulse(stepOverride) {
    if (typeof stepOverride === 'number') {
      updateAmbientStage(stepOverride, false);
    }
    const stage = global.document && global.document.getElementById('ocAmbientStage');
    const rim = global.document && global.document.getElementById('ocAmbientRim');
    if (stage) stage.classList.add('is-pulsing');
    if (rim) rim.classList.add('is-pulsing');
    clearTimeout(ambientPulseTimer);
    ambientPulseTimer = setTimeout(function () {
      if (stage) stage.classList.remove('is-pulsing');
      if (rim) rim.classList.remove('is-pulsing');
    }, 1150);
  }

  function updateAmbientStage(stepNum, forcePulse) {
    if (!global.document || !global.document.documentElement) return;
    const key = resolveAmbientKeyByStep(stepNum);
    const pal = AMBIENT_STAGE_PALETTES[key] || AMBIENT_STAGE_PALETTES.lessons;
    const rootStyle = global.document.documentElement.style;
    rootStyle.setProperty('--oc-ambient-a', pal.a);
    rootStyle.setProperty('--oc-ambient-b', pal.b);
    rootStyle.setProperty('--oc-ambient-glow-a', pal.glowA);
    rootStyle.setProperty('--oc-ambient-glow-b', pal.glowB);
    rootStyle.setProperty('--oc-ambient-ring', pal.ring);
    rootStyle.setProperty('--oc-ambient-shadow', pal.shadow);

    if (forcePulse || (lastAmbientStageKey && lastAmbientStageKey !== key)) {
      triggerAmbientPulse();
    }
    lastAmbientStageKey = key;
  }

  function initAmbientStepGlow() {
    if (ambientInitialized || !global.document) return;
    ambientInitialized = true;
    ensureAmbientDom();

    const syncNow = function () {
      const info = detectCurrentMentorStep();
      const lessonChanged = Boolean(info.activeLessonNum && info.activeLessonNum !== lastAmbientLessonNum);
      lastAmbientLessonNum = info.activeLessonNum || lastAmbientLessonNum;
      updateAmbientStage(info.step, lessonChanged);
    };
    syncNow();

    let debounceTimer = null;
    const scheduleSync = function () {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(syncNow, 260);
    };
    global.addEventListener('storage', scheduleSync);
    global.document.addEventListener('click', scheduleSync, { passive: true });
    if (typeof global.MutationObserver === 'function' && global.document.body) {
      const obs = new global.MutationObserver(scheduleSync);
      obs.observe(global.document.body, { childList: true, subtree: true });
    }
  }

  function initVoiceMentorWidget() {
    if (mentorWidgetBound || !global.document) return;
    const path = String((global.location && global.location.pathname) || '').toLowerCase();
    if (
      path.indexOf('aiskilllab') !== -1 ||
      path.indexOf('admin') !== -1 ||
      path.indexOf('executive') !== -1 ||
      path.indexOf('exporter') !== -1
    ) {
      return;
    }
    mentorWidgetBound = true;
    const mount = function () {
      ensureVoiceMentorDom();
      initAmbientStepGlow();
      mentorSelectedStep = detectCurrentMentorStep().step;
      refreshMentorWidgetUi();
    };
    if (global.document.body) mount();
    else global.document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  initVoiceMentorWidget();

  const api = {
    BUILTIN_CONFIG: BUILTIN_CONFIG,
    getResolvedConfig: getResolvedConfig,
    DEFAULT_CERT_TEMPLATE: DEFAULT_CERT_TEMPLATE,
    DEFAULT_CNEU_CONFIG: DEFAULT_CNEU_CONFIG,
    DEFAULT_COURSE_CATALOG: DEFAULT_COURSE_CATALOG,
    CLINICAL_AI_SYSTEM_PREFIX: CLINICAL_AI_SYSTEM_PREFIX,
    CLINICAL_DOMAINS: CLINICAL_DOMAINS,
    HOSPITAL_MAPPING: HOSPITAL_MAPPING,
    FALLBACK_LESSONS: FALLBACK_LESSONS,
    FALLBACK_QUIZ_RAW: FALLBACK_QUIZ_RAW,
    ROLE_ADAPTIVE_PROFILES: ROLE_ADAPTIVE_PROFILES,
    CLINICAL_CASE_SIMULATIONS: CLINICAL_CASE_SIMULATIONS,
    SPACED_FLASHCARDS: SPACED_FLASHCARDS,
    PRE_APPROACH_TAGS: PRE_APPROACH_TAGS,
    CSAT_RATING_LABELS: CSAT_RATING_LABELS,
    CNEU_EVAL_CRITERIA: CNEU_EVAL_CRITERIA,
    PROFESSION_OPTIONS: PROFESSION_OPTIONS,
    HEALTH_REGIONS: HEALTH_REGIONS,
    POCKET_PHRASES: POCKET_PHRASES,
    SUS_QUESTIONS: SUS_QUESTIONS,

    generateInternationalLearnerCode: generateInternationalLearnerCode,
    isInternationalLearner: isInternationalLearner,
    resolveLearnerReferenceId: resolveLearnerReferenceId,
    buildOnsiteRegistrationKey: buildOnsiteRegistrationKey,
    classifyLearnerForCourse: classifyLearnerForCourse,
    buildCourseEnrollmentRecord: buildCourseEnrollmentRecord,
    buildDefaultOneMinSummary: buildDefaultOneMinSummary,
    resolveLessonDocUrl: resolveLessonDocUrl,
    fetchStudioGuideBlob: fetchStudioGuideBlob,
    isCneuEligible: isCneuEligible,

    parseRawExams: parseRawExams,
    normalizeQuestionSets: normalizeQuestionSets,
    computeDomainDiagnosis: computeDomainDiagnosis,
    parsePosttestPercent: parsePosttestPercent,

    STORAGE_KEYS: STORAGE_KEYS,

    resolveRoleProfile: resolveRoleProfile,
    isStudyHoursExemptUser: isStudyHoursExemptUser,
    getTargetHoursForUser: getTargetHoursForUser,
    evaluateLearningProgressRules: evaluateLearningProgressRules,
    formatStudyTime: formatStudyTime,
    formatThaiDate: formatThaiDate,

    loadSyncedLearnerSession: loadSyncedLearnerSession,
    saveSyncedLearnerSession: saveSyncedLearnerSession,
    clearSyncedLearnerSession: clearSyncedLearnerSession,
    markSkillLabEntryLicense: markSkillLabEntryLicense,
    setAdminPreviewSkillLabSession: setAdminPreviewSkillLabSession,
    computeSelfEfficacyAvg: computeSelfEfficacyAvg,
    normalizeSkillLabHistoryRecord: normalizeSkillLabHistoryRecord,
    readLatestSkillLabHistory: readLatestSkillLabHistory,
    isSkillLabRecordForUser: isSkillLabRecordForUser,
    mergeLatestSkillLabIntoUser: mergeLatestSkillLabIntoUser,

    maskEmail: maskEmail,
    maskPhone: maskPhone,
    resolveRegionId: resolveRegionId,
    buildAnonTelemetryId: buildAnonTelemetryId,
    buildExecutiveTelemetryPayload: buildExecutiveTelemetryPayload,

    prepareNaturalThaiSpeech: prepareNaturalThaiSpeech,
    pickNaturalBrowserVoice: pickNaturalBrowserVoice,
    pcm16ToWavBlob: pcm16ToWavBlob,
    openAudioCacheDb: openAudioCacheDb,
    getCachedAudio: getCachedAudio,
    setCachedAudio: setCachedAudio,

    resolvePreferredTheme: resolvePreferredTheme,
    applyPreferredTheme: applyPreferredTheme,
    navigateSmooth: navigateSmooth,
    initSmoothTransitions: initSmoothTransitions,
    cleanDuplicateLessonPdfLabel: cleanDuplicateLessonPdfLabel,

    MENTOR_GUIDE_STEPS: MENTOR_GUIDE_STEPS,
    detectCurrentMentorStep: detectCurrentMentorStep,
    playMentorGuideAudio: playMentorGuideAudio,
    stopMentorGuideAudio: stopMentorGuideAudio,
    openVoiceMentor: openVoiceMentor,
    closeVoiceMentor: closeVoiceMentor,
    initVoiceMentorWidget: initVoiceMentorWidget,
    askAiAndNavigate: askAiAndNavigate,
    navigateClassroomTarget: navigateClassroomTarget,
    updateAmbientStage: updateAmbientStage,
    triggerAmbientPulse: triggerAmbientPulse
  };

  global.RJCLOUD_CORE = api;
  global.RJLearningCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
