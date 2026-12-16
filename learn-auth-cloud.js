/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy & AI Skill Lab (learn.coerj.com)
 * File   : learn-auth-cloud.js (Modular Set A — File 3/5 • v2027.240)
 * Export : window.RJCLOUD_LEARN_AUTH_CLOUD
 * Role   : Unified Auth, Strict 6-Digit OTP Gateway, Firestore Sync & New System Bridges:
 *          1) Safe Dynamic Firebase v11.6.1 Compat Loader (Zero ES-import SyntaxError)
 *          2) Live Worker /health + Firestore Diagnostics & Worker -> GAS OTP Failover
 *          3) TH (License) & EN (Email Zero-Passport) Eligibility Verification
 *          4) Cloud Sync: Lessons, LiveConfig, Exams (40-Q Bank), certTemplate & cneuConfig
 *          5) Strict 5-Step Pipeline Gate (Pre -> 20 Mods/Onsite Unlock -> Skill Lab -> Post -> CSAT/Cert/Letter)
 *          6) Dual-CDN Lazy QR Generator & Dual-Collection Sync (elearning_users + certificates)
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.240-auth-cloud';
  var WORKER_URL = 'https://organ-cloud-api.jiravut-rj.workers.dev';
  var GAS_OTP_URL = 'https://script.google.com/macros/s/AKfycbwuN8MeZhhhomEhpkfXtpoTP341cugDqw1DbQPK_6NSHun2pGZCE0Kfc3eH4YYJ6aWQIg/exec';
  var FIRESTORE_APP_ID = 'rjcloud-organ-2027';
  var FIRESTORE_CONFIG = {
    apiKey: 'AIzaSyCpvK0FCVVk9dt0ylHn_VzUStl7540UsbY',
    authDomain: 'rj-cloud-organ.firebaseapp.com',
    projectId: 'rj-cloud-organ',
    storageBucket: 'rj-cloud-organ.firebasestorage.app',
    messagingSenderId: '1030088973707',
    appId: '1:1030088973707:web:8104bb1d90ac6a58f8e38e'
  };

  var USER_STORAGE_KEY = 'rjcloud_user_v2';
  var LEGACY_STATE_KEY = 'rjcloud_organ_state_v2027';
  var SKILLLAB_HIST_KEY = 'rjcloud_skilllab_history_v2';

  var WORK_AREAS = [
    'พยาบาลผู้ประสานงานรับบริจาคอวัยวะ (TC)',
    'หอผู้ป่วยวิกฤต (ICU / CCU / NICU)',
    'งานอุบัติเหตุและฉุกเฉิน (ER)',
    'ห้องผ่าตัด / วิสัญญี (OR / Anesthesia)',
    'หอผู้ป่วยปลูกถ่ายอวัยวะ / อายุรกรรม / ศัลยกรรม',
    'ธนาคารดวงตา / จักษุกรรม',
    'บริหาร / วิชาการ / พัฒนาคุณภาพ',
    'อื่นๆ (ระบุเอง)'
  ];

  // Compact offline titles (Full detailed guides load automatically from learning-curriculum-20.js)
  var COMPACT_MODULE_TITLES = [
    ['ยุทธศาสตร์และเป้าหมายการพัฒนาระบบบริการสุขภาพ (Service Plan)', 'National Health Service Plan Strategy & Executive Leadership'],
    ['แนวทางการประเมินผู้เสียชีวิตเพื่อบริจาคดวงตาและการจัดเก็บดวงตา', 'Deceased Donor Evaluation & Coordination for Eye Donation'],
    ['จริยธรรม กฎหมายที่เกี่ยวข้องกับการรับบริจาคอวัยวะ และข้อบังคับแพทยสภา', 'Bioethics, Organ Donation Law & Thai Medical Council Regulations'],
    ['ความสำคัญของการบริจาคและปลูกถ่ายอวัยวะ และบทบาทของบุคลากรสหวิชาชีพ', 'Clinical Impact of Organ Transplantation & Multidisciplinary Roles'],
    ['การประสานงานเมื่อมีผู้บริจาคอวัยวะสมองตาย และหลักเกณฑ์การจัดสรรอวัยวะ', 'Brain-Dead Donor Coordination & Thai Red Cross Allocation Criteria'],
    ['การเตรียมผู้ป่วยเพื่อเข้ารับการปลูกถ่ายไต และการดูแลหลังการปลูกถ่ายไต', 'Pre- & Post-Kidney Transplant Recipient Preparation & Nursing Care'],
    ['การจัดกิจกรรมส่งเสริมและประชาสัมพันธ์ชีวิตใหม่หลังการปลูกถ่ายอวัยวะ', 'Public Advocacy, Myth-Busting & Donor Family Recognition'],
    ['กลุ่มงานการพยาบาลรับบริจาค ปลูกถ่ายอวัยวะและเนื้อเยื่อ', 'Transplant Nursing Governance, KPIs & Staff Well-Being'],
    ['Identification of Potential Organ Donors and Assessment', 'Potential Donor Identification & Organ-Specific Assessment'],
    ['Organ Packaging and Transportation สำหรับ รพ. Donor', 'Organ Packaging & Cold-Chain Transportation (2–4°C)'],
    ['Family Approach (SPIKES & Decoupling)', 'Compassionate Family Approach: SPIKES & Decoupling'],
    ['การวินิจฉัยภาวะสมองตายตามเกณฑ์แพทยสภา & Apnea Test', 'Brain Death Diagnosis Criteria & Safe Apnea Testing'],
    ['การดูแลผู้บริจาคอวัยวะภาวะสมองตายใน ICU (Donor Management Goals)', 'Intensive Care Donor Management Goals (DMGs)'],
    ['เวลาทอง Cold Ischemia Time (CIT) และน้ำยาถนอมอวัยวะ UW/HTK', 'Cold Ischemia Time (CIT) & Hypothermic Organ Preservation'],
    ['กระบวนการผ่าตัดจัดเก็บอวัยวะหลายระบบและการตกแต่งร่างอย่างสมเกียรติ', 'Multi-Organ Surgical Procurement & Dignified Body Restoration'],
    ['การใช้ยากดภูมิคุ้มกันและการเฝ้าระวังภาวะปฏิเสธอวัยวะ', 'Immunosuppressive Therapy & Acute Rejection Surveillance'],
    ['การป้องกันการติดเชื้อและโภชนาการหลังการปลูกถ่ายอวัยวะ', 'Post-Transplant Infection Prevention & Safe Nutrition'],
    ['ธนาคารดวงตาและการจัดเก็บเนื้อเยื่อ (ลิ้นหัวใจ กระดูก ผิวหนัง)', 'Eye Banking & Human Tissue Recovery (Valves, Bone, Skin)'],
    ['ระบบคัดกรองผู้บริจาคเชิงรุก NOED ตัวชี้วัดคุณภาพ และ PDPA', 'Proactive Donor Screening (NOED), Quality Audits & Zero-PII PDPA'],
    ['การทำงานร่วมกันของทีมสหวิชาชีพ (MDT) และนวัตกรรมวิจัย R2R 2027', 'Multidisciplinary Team Excellence, SBAR & R2R Innovation 2027']
  ];

  var COMPACT_FALLBACK_EXAM = [
    { id: 'Q01', set: 'pre', mod: 1, moduleId: 1, bloomLevel: 'Analyze', competencyDomain: 'Service Plan & Health Systems', reference: 'MOPH Service Plan / WHO GODT', qTH: 'ผู้บริจาคอวัยวะสมองตาย 1 ท่านสามารถช่วยต่อชีวิตใหม่จากอวัยวะสำคัญได้สูงสุดกี่ชีวิต?', qEN: 'Up to how many lives can one deceased organ donor save?', optsTH: ['2 ชีวิต', '5 ชีวิต', '8 ชีวิต', '12 ชีวิต'], optsEN: ['2 lives', '5 lives', '8 lives', '12 lives'], ans: 2, answer: 2, explainTH: '1 ผู้บริจาคสมองตายช่วยต่อชีวิตใหม่จากอวัยวะภายในได้สูงสุด 8 ชีวิต + ดวงตาและเนื้อเยื่ออีกหลายสิบราย', explainEN: 'One deceased organ donor saves up to 8 lives via vital organs plus sight and tissues.' },
    { id: 'Q05', set: 'pre', mod: 5, moduleId: 5, bloomLevel: 'Apply', competencyDomain: 'Brain Death Coordination', reference: 'Thai Medical Council Criteria', qTH: 'การจัดสรรอวัยวะในประเทศไทยอยู่ภายใต้หน่วยงานใด?', qEN: 'Which organization allocates deceased-donor organs in Thailand?', optsTH: ['ศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', 'โรงพยาบาลเอกชน', 'ตัวแทนจัดหางาน', 'ครอบครัวเลือกเอง'], optsEN: ['Thai Red Cross Organ Donation Center', 'Private hospitals', 'Private brokers', 'Direct family choice'], ans: 0, answer: 0, explainTH: 'จัดสรรอวัยวะทุกชิ้นอย่างโปร่งใส 100% ผ่านศูนย์รับบริจาคอวัยวะ สภากาชาดไทย', explainEN: 'All organ allocation in Thailand is transparently managed by the Thai Red Cross Organ Donation Center.' },
    { id: 'Q10', set: 'pre', mod: 10, moduleId: 10, bloomLevel: 'Apply', competencyDomain: 'Organ Packaging & Cold Chain', reference: 'OPTN/UNOS Policy 16', qTH: 'อุณหภูมิ Cold Chain มาตรฐานในการเก็บรักษาและขนส่งอวัยวะคือเท่าใด?', qEN: 'What is the standard Cold-Chain storage temperature for organs?', optsTH: ['-18°C น้ำแข็งแห้ง', '2–4°C ในน้ำแข็งบดละลาย (ห้ามใช้น้ำแข็งแห้ง)', '20°C อุณหภูมิห้อง', '37°C'], optsEN: ['-18°C dry ice', '2–4°C melting crushed ice (never dry ice)', '20°C room temp', '37°C'], ans: 1, answer: 1, explainTH: 'คุมอุณหภูมิ 2–4°C ด้วยน้ำแข็งบดละลาย ห้ามใช้น้ำแข็งแห้งหรือสัมผัสน้ำแข็งตรงเด็ดขาด', explainEN: 'Maintain 2–4°C using melting crushed ice; dry ice causes freezing injury.' },
    { id: 'Q11', set: 'pre', mod: 11, moduleId: 11, bloomLevel: 'Apply', competencyDomain: 'Family Approach & SPIKES', reference: 'SPIKES & Decoupling Protocol', qTH: 'ข้อใดคือความหมายของหลักการ "Decoupling"?', qEN: 'What is the core principle of "Decoupling"?', optsTH: ['ขอบริจาคทันทีตอนแจ้งข่าวสมองตาย', 'แยกช่วงแจ้งข่าวสมองตายออกจากการเปิดประเด็นบริจาคอวัยวะ', 'ให้ญาติเซ็นยินยอมก่อนพบแพทย์', 'แจ้งข่าวทางโทรศัพท์'], optsEN: ['Ask during death notification', 'Separate brain death notification from donation discussion', 'Ask before diagnosis', 'Notify by phone'], ans: 1, answer: 1, explainTH: 'แยกช่วงแจ้งข่าวสมองตายออกจากการเสนอทางเลือกบริจาคอวัยวะเพื่อให้ครอบครัวรับรู้ความสูญเสียก่อน', explainEN: 'Decoupling separates brain-death disclosure from the donation offer.' }
  ];

  var fbBundlePromise = null;
  var qrLibPromise = null;

  // ==========================================================================
  // 1. SAFE DYNAMIC SCRIPT LOADER, FIREBASE COMPAT ADAPTER & LAZY QR GENERATOR
  // ==========================================================================
  function loadExternalScriptOnce(url) {
    return new Promise(function (resolve, reject) {
      if (typeof document === 'undefined') { reject(new Error('No document')); return; }
      if (document.querySelector('script[data-rj-dyn="' + url + '"]')) { resolve(); return; }
      var s = document.createElement('script');
      s.src = url;
      s.async = false;
      s.setAttribute('data-rj-dyn', url);
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Failed to load ' + url)); };
      document.head.appendChild(s);
    });
  }

  /**
   * Load Firebase v11.6.1 Compat UMD dynamically on real hosts (no ES `import()`
   * syntax errors in strict sandboxes) and return a unified `{ db, fs, auth }`
   * adapter compatible with learning-exam-bank.js & cert-letter-suite.js.
   */
  function ensureFirebaseBundle() {
    if (!global.__RJ_IS_REAL_HOST) return Promise.resolve(null);
    if (fbBundlePromise) return fbBundlePromise;
    var base = 'https://www.gstatic.com/firebasejs/11.6.1/';
    fbBundlePromise = loadExternalScriptOnce(base + 'firebase-app-compat.js')
      .then(function () { return loadExternalScriptOnce(base + 'firebase-auth-compat.js'); })
      .then(function () { return loadExternalScriptOnce(base + 'firebase-firestore-compat.js'); })
      .then(function () {
        var fb = global.firebase;
        if (!fb) return null;
        var app = (fb.apps && fb.apps.length > 0) ? fb.app() : fb.initializeApp(FIRESTORE_CONFIG);
        var auth = fb.auth(app);
        var authReady = auth.currentUser ? Promise.resolve() : auth.signInAnonymously().catch(function () {});
        return authReady.then(function () {
          var db = fb.firestore(app);
          var fsAdapter = {
            doc: function (dbInst) {
              var segs = Array.prototype.slice.call(arguments, 1).join('/');
              return dbInst.doc(segs);
            },
            collection: function (dbInst) {
              var segs = Array.prototype.slice.call(arguments, 1).join('/');
              return dbInst.collection(segs);
            },
            where: function (field, op, val) {
              return { __where: true, field: field, op: op, val: val };
            },
            query: function (colRef) {
              var q = colRef;
              for (var i = 1; i < arguments.length; i++) {
                var clause = arguments[i];
                if (clause && clause.__where) q = q.where(clause.field, clause.op, clause.val);
              }
              return q;
            },
            getDoc: function (ref) {
              return ref.get().then(function (snap) {
                return {
                  exists: function () { return Boolean(snap && snap.exists); },
                  data: function () { return snap ? snap.data() : undefined; }
                };
              });
            },
            getDocs: function (qRef) {
              return qRef.get().then(function (snap) {
                var docs = (snap && Array.isArray(snap.docs)) ? snap.docs : [];
                return { empty: docs.length === 0, docs: docs };
              });
            },
            setDoc: function (ref, data, opts) {
              return ref.set(data, opts || {});
            }
          };
          return { db: db, fs: fsAdapter, auth: auth };
        });
      })
      .catch(function () {
        fbBundlePromise = null;
        return null;
      });
    return fbBundlePromise;
  }

  /**
   * Dual-CDN Lazy QR Code Generator (loaded on-demand when opening Step 5).
   */
  function ensureQrGenerator() {
    if (typeof global.qrcode === 'function') return Promise.resolve(true);
    if (qrLibPromise) return qrLibPromise;
    qrLibPromise = loadExternalScriptOnce('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js')
      .then(function () { return typeof global.qrcode === 'function'; })
      .catch(function () {
        return loadExternalScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js')
          .then(function () { return typeof global.qrcode === 'function'; })
          .catch(function () { return false; });
      });
    return qrLibPromise;
  }

  // ==========================================================================
  // 2. USER SESSION PERSISTENCE, ID DERIVATION & 5-STEP PIPELINE GATE
  // ==========================================================================
  function deriveIntlIdFromEmail(email) {
    var clean = String(email || '').trim().toLowerCase();
    var hash = Math.abs(clean.split('').reduce(function (a, c) { return ((a << 5) - a) + c.charCodeAt(0); }, 0));
    return 'INT-2027-' + hash.toString(36).toUpperCase().slice(0, 6);
  }

  function syncSkillLabFromLocalHistory(user) {
    if (!user || typeof user !== 'object') return user;
    try {
      var hist = JSON.parse(localStorage.getItem(SKILLLAB_HIST_KEY) || '[]');
      if (Array.isArray(hist) && hist.length > 0) {
        user.skillLabPassed = true;
        user.skillLabLastScore = Math.max(Number(user.skillLabLastScore || 0), Number(hist[0].score || 85));
      }
    } catch (_) {}
    return user;
  }

  function getSavedUser() {
    try {
      var raw = localStorage.getItem(USER_STORAGE_KEY) || localStorage.getItem(LEGACY_STATE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      var u = (parsed && parsed.user) ? parsed.user : parsed;
      if (u && (u.license || u.name || u.id)) {
        if (!Array.isArray(u.completedLessons)) u.completedLessons = [];
        return syncSkillLabFromLocalHistory(u);
      }
    } catch (_) {}
    return null;
  }

  function saveUserLocalAndCloud(u, pushCloud) {
    if (!u || typeof u !== 'object') return;
    try {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(u));
      localStorage.setItem(LEGACY_STATE_KEY, JSON.stringify({ user: u, savedAt: Date.now() }));
    } catch (_) {}
    if (pushCloud !== false && global.__RJ_IS_REAL_HOST) {
      var lic = String(u.license || u.id || '').trim().toUpperCase();
      if (lic && lic !== 'GUEST') {
        ensureFirebaseBundle().then(function (fb) {
          if (!fb) return;
          var ref = fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lic);
          fb.fs.setDoc(ref, Object.assign({}, u, { id: lic, license: lic, updatedAt: new Date().toISOString() }), { merge: true }).catch(function () {});
        }).catch(function () {});
      }
    }
  }

  function clearSavedUser() {
    try {
      localStorage.removeItem(USER_STORAGE_KEY);
      localStorage.removeItem(LEGACY_STATE_KEY);
    } catch (_) {}
  }

  // ==========================================================================
  // 3. CURRICULUM, 40-QUESTION EXAM BANK & 5-STEP GATE RESOLVERS
  // ==========================================================================
  function getMergedModules(remoteLessons) {
    var cur = global.RJCLOUD_CURRICULUM_20;
    var ext = remoteLessons || (Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : null);
    if (cur && typeof cur.mergeModules === 'function' && Array.isArray(cur.CURRICULUM_20) && cur.CURRICULUM_20.length >= 20) {
      return cur.mergeModules(ext);
    }
    var extMap = {};
    if (Array.isArray(ext)) {
      ext.forEach(function (item, idx) { if (item) extMap[Number(item.id || (idx + 1))] = item; });
    }
    return COMPACT_MODULE_TITLES.map(function (pair, idx) {
      var n = idx + 1;
      var ov = extMap[n] || {};
      return {
        id: n,
        unit: 'Unit ' + n,
        min: Number(ov.min || ov.durationMin || 24),
        th: String(ov.title || ov.th || '').trim() || pair[0],
        en: String(ov.titleEN || ov.en || '').trim() || pair[1],
        speakerTH: ov.speakerTH || '',
        speakerEN: ov.speakerEN || '',
        videoId: ov.videoId || '',
        videoUrl: ov.videoUrl || '',
        documentUrl: ov.documentUrl || ov.pdfUrl || '',
        overviewTH: 'สรุปสาระสำคัญบทเรียนที่ ' + n + ': ' + pair[0] + ' (เมื่อรันบน learn.coerj.com ระบบจะโหลดวิดีโอ สไลด์ PDF และบทสรุปละเอียดครบทุกจุดจาก learning-curriculum-20.js อัตโนมัติ)',
        overviewEN: 'Clinical overview for Module ' + n + ': ' + pair[1] + ' (Full video, PDF slides, and deep clinical study guides load automatically from learning-curriculum-20.js).',
        keyPointsTH: ['ยึดมาตรฐานสากลและข้อบังคับแพทยสภาไทย', 'ประสานงานทีมสหวิชาชีพ (MDT) และพยาบาลผู้ประสานงาน (TC)', 'คุ้มครองข้อมูลผู้ป่วยตามมาตรฐาน Zero-PII PDPA'],
        keyPointsEN: ['Follow international & Thai Medical Council clinical standards', 'Coordinate seamlessly across ER, ICU, OR, and TC teams', 'Enforce strict Zero-PII PDPA patient privacy'],
        bedsideActionTH: 'ทบทวนแนวทางปฏิบัติและ Checklist ประจำหอผู้ป่วยร่วมกับทีมสหวิชาชีพ',
        bedsideActionEN: 'Review bedside checklists and execute structured SBAR handovers.',
        examFocusTH: 'เชื่อมโยงตรงกับคลังข้อสอบมาตรฐานแพทย์–พยาบาล 40 ข้อ (learning-exam-bank.js)',
        examFocusEN: 'Aligned directly with the 40-question clinical board exam bank.'
      };
    });
  }

  function resolveVideoEmbed(mod) {
    var cur = global.RJCLOUD_CURRICULUM_20;
    if (cur && typeof cur.resolveVideoEmbedUrl === 'function') return cur.resolveVideoEmbedUrl(mod);
    var raw = String((mod && (mod.videoUrl || mod.videoId)) || '').trim();
    if (!raw) return '';
    var yt = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/i);
    if (yt && yt[1]) return 'https://www.youtube.com/embed/' + yt[1];
    var gd = raw.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (gd && gd[1]) return 'https://drive.google.com/file/d/' + gd[1] + '/preview';
    return /^https?:\/\//i.test(raw) ? raw : ('https://drive.google.com/file/d/' + encodeURIComponent(raw) + '/preview');
  }

  function normalizeExamItem(item, idx) {
    var src = (item && typeof item === 'object') ? item : {};
    var rawTH = (Array.isArray(src.optionsTH) && src.optionsTH.length) ? src.optionsTH : (Array.isArray(src.optsTH) ? src.optsTH : ['', '', '', '']);
    var rawEN = (Array.isArray(src.optionsEN) && src.optionsEN.length) ? src.optionsEN : (Array.isArray(src.optsEN) ? src.optsEN : rawTH);
    var optsTH = rawTH.map(function (x) { return String(x || ''); }).slice(0, 4);
    var optsEN = rawEN.map(function (x) { return String(x || ''); }).slice(0, 4);
    while (optsTH.length < 4) optsTH.push('');
    while (optsEN.length < 4) optsEN.push('');
    var modNum = Math.max(1, Math.min(20, parseInt(src.moduleId || src.mod || ((idx % 20) + 1), 10) || 1));
    var ansIdx = Math.max(0, Math.min(3, parseInt(src.answer !== undefined ? src.answer : (src.ans || 0), 10) || 0));
    return {
      id: String(src.id || ('Q' + String(idx + 1).padStart(2, '0'))),
      set: String(src.set || (idx < 20 ? 'pre' : 'post')).toLowerCase(),
      active: src.active !== false,
      mod: modNum, moduleId: modNum,
      bloomLevel: String(src.bloomLevel || 'Apply'),
      competencyDomain: String(src.competencyDomain || 'Clinical Transplantation'),
      reference: String(src.reference || 'Rajavithi COE / Thai Red Cross'),
      qTH: String(src.qTH || src.questionTH || ''),
      qEN: String(src.qEN || src.questionEN || src.qTH || ''),
      optsTH: optsTH, optionsTH: optsTH,
      optsEN: optsEN, optionsEN: optsEN,
      ans: ansIdx, answer: ansIdx,
      explainTH: String(src.explainTH || src.expTH || ''),
      explainEN: String(src.explainEN || src.expEN || src.explainTH || '')
    };
  }

  function getExamPassPercent(remoteExamConfig) {
    var eb = global.RJCLOUD_EXAM_BANK;
    if (eb) {
      if (typeof eb.getConfig === 'function') {
        var c = eb.getConfig();
        if (c && Number.isFinite(Number(c.passPercent))) return Number(c.passPercent);
      }
      if (Number.isFinite(Number(eb.DEFAULT_PASS_PERCENT))) return Number(eb.DEFAULT_PASS_PERCENT);
    }
    if (remoteExamConfig && Number.isFinite(Number(remoteExamConfig.passPercent))) {
      return Number(remoteExamConfig.passPercent);
    }
    return 80;
  }

  function getExamBank(examType, remoteExamConfig) {
    var isPost = examType === 'posttest' || examType === 'post';
    var eb = global.RJCLOUD_EXAM_BANK;
    if (eb) {
      var live = typeof eb.getQuestionsForPhase === 'function'
        ? eb.getQuestionsForPhase(isPost ? 'post' : 'pre')
        : (typeof eb.getQuestionsFor === 'function' ? eb.getQuestionsFor(isPost ? 'posttest' : 'pretest') : null);
      if (Array.isArray(live) && live.length > 0) return live.map(normalizeExamItem);
    }
    if (remoteExamConfig && Array.isArray(remoteExamConfig.questions) && remoteExamConfig.questions.length > 0) {
      var active = remoteExamConfig.questions.map(normalizeExamItem).filter(function (q) { return q.active !== false; });
      if (remoteExamConfig.mode === 'all_40') return active;
      var target = isPost ? 'post' : 'pre';
      var sub = active.filter(function (q) { return q.set === target || q.set === 'both'; });
      return sub.length > 0 ? sub : active;
    }
    return COMPACT_FALLBACK_EXAM.map(normalizeExamItem);
  }

  function getUserProgressMeta(user, opts) {
    var o = opts || {};
    var u = syncSkillLabFromLocalHistory(user || {});
    var passThreshold = getExamPassPercent(o.remoteExamConfig);
    var suite = global.RJCLOUD_CERT_LETTER_SUITE;
    if (suite && typeof suite.evaluatePipelineGate === 'function') {
      return suite.evaluatePipelineGate(u, {
        passPercent: passThreshold,
        onsiteUnlockAt: (o.liveConfig && o.liveConfig.onsiteUnlockAt) || ''
      });
    }
    var doneArr = Array.isArray(u.completedLessons) ? u.completedLessons : [];
    var isOnsiteFlag = Boolean(u.isExemptHours || u.studyHoursExempt || u.onsiteExempt || u.userType === 'เทียบโอน');
    var onsiteUnlockAt = String(u.onsiteUnlockAt || (o.liveConfig && o.liveConfig.onsiteUnlockAt) || '').trim();
    var onsiteLocked = Boolean(isOnsiteFlag && onsiteUnlockAt && Number.isFinite(Date.parse(onsiteUnlockAt)) && Date.now() < Date.parse(onsiteUnlockAt));
    var isExempt = isOnsiteFlag && !onsiteLocked;
    var studyPct = isExempt ? 100 : Math.min(100, Math.round((doneArr.length / 20) * 100));
    var preDone = Boolean(u.pretest && u.pretest !== '-');
    var studyDone = Boolean(isExempt || studyPct >= 80 || (o.liveConfig && o.liveConfig.allowPosttest));
    var labDone = Boolean(u.skillLabPassed);
    var postPctNum = Number(u.posttestPercent || 0);
    if (!postPctNum && typeof u.posttest === 'string' && u.posttest.indexOf('/') !== -1) {
      var parts = u.posttest.split('/');
      if (parseFloat(parts[1]) > 0) postPctNum = Math.round((parseFloat(parts[0]) / parseFloat(parts[1])) * 100);
    }
    var postDone = Boolean(u.passed || postPctNum >= passThreshold);
    var csatDone = Boolean(Number(u.satisfactionScore || 0) >= 1);
    var canPosttest = Boolean(postDone || (preDone && studyDone && labDone));
    var missing = [];
    if (!preDone) missing.push('Pre-test');
    if (!studyDone) missing.push(onsiteLocked ? 'รอเวลาปลดล็อก Onsite' : ('เรียน 20 บท ≥ 80% (' + studyPct + '%)'));
    if (!labDone) missing.push('AI Skill Lab 3D คุณฌิชา');
    return {
      doneArr: doneArr, isExempt: isExempt, onsiteLocked: onsiteLocked, onsiteUnlockAt: onsiteUnlockAt,
      studyPct: studyPct, preDone: preDone, studyDone: studyDone, labDone: labDone,
      postDone: postDone, csatDone: csatDone, canPosttest: canPosttest,
      canCert: Boolean(postDone || u.certificateClaimed), passThreshold: passThreshold, missingForPost: missing
    };
  }

  // ==========================================================================
  // 4. CLOUD CONFIG PULL, ELIGIBILITY VERIFICATION & STRICT 6-DIGIT OTP GATEWAY
  // ==========================================================================
  function fetchWithTimeout(url, opts, timeoutMs) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tm = ctrl ? setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, timeoutMs || 10000) : null;
    var merged = Object.assign({}, opts || {}, ctrl ? { signal: ctrl.signal } : {});
    return fetch(url, merged).finally(function () { if (tm) clearTimeout(tm); });
  }

  function generateSecure6DigitOtp() {
    try {
      if (global.crypto && typeof global.crypto.getRandomValues === 'function') {
        var arr = new Uint32Array(1);
        global.crypto.getRandomValues(arr);
        return String(100000 + (arr[0] % 900000));
      }
    } catch (_) {}
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  async function checkSystemConnections() {
    var t0 = performance.now();
    var workerOk = false, workerVer = '', workerMs = 0, detail = '';
    try {
      var res = await fetchWithTimeout(WORKER_URL + '/health', { method: 'GET', cache: 'no-store' }, 7000);
      workerMs = Math.round(performance.now() - t0);
      if (res.ok) {
        var d = JSON.parse((await res.text()) || '{}');
        workerOk = Boolean(d && (d.status === 'ok' || d.ok === true));
        workerVer = String(d.version || '');
        detail = workerOk ? ('Worker v' + (workerVer || 'OK') + ' • ' + workerMs + 'ms') : 'Worker response invalid';
      } else {
        detail = 'Worker HTTP ' + res.status;
      }
    } catch (err) {
      workerMs = Math.round(performance.now() - t0);
      detail = (err && err.name === 'AbortError') ? 'Worker timeout' : 'ไม่สามารถเชื่อมต่อ Worker ได้';
    }

    var fsOk = false;
    if (global.__RJ_IS_REAL_HOST) {
      try {
        var fb = await ensureFirebaseBundle();
        fsOk = Boolean(fb && fb.db);
      } catch (_) { fsOk = false; }
    }

    return {
      checking: false, checked: true,
      workerOk: workerOk, workerMs: workerMs, workerVer: workerVer,
      firestoreOk: global.__RJ_IS_REAL_HOST ? fsOk : null, detail: detail
    };
  }

  async function pullCloudConfigAndUser(currentUser) {
    var result = { remoteLessons: null, liveConfig: null, certTemplate: null, cneuConfig: null, remoteExamConfig: null, mergedUser: null };
    if (!global.__RJ_IS_REAL_HOST) return result;
    var fb = await ensureFirebaseBundle();
    if (!fb) return result;

    try {
      var cSnap = await fb.fs.getDoc(fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_config', 'content'));
      if (cSnap.exists() && Array.isArray((cSnap.data() || {}).lessons) && cSnap.data().lessons.length > 0) {
        result.remoteLessons = cSnap.data().lessons;
      }
    } catch (_) {}

    try {
      var sSnap = await fb.fs.getDoc(fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_config', 'settings'));
      if (sSnap.exists()) {
        var sd = sSnap.data() || {};
        if (sd.liveConfig) result.liveConfig = sd.liveConfig;
        if (sd.certTemplate) result.certTemplate = sd.certTemplate;
        if (sd.cneuConfig) result.cneuConfig = sd.cneuConfig;
      }
    } catch (_) {}

    try {
      var eSnap = await fb.fs.getDoc(fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_config', 'exams'));
      if (eSnap.exists()) {
        result.remoteExamConfig = eSnap.data() || {};
        if (global.RJCLOUD_EXAM_BANK && typeof global.RJCLOUD_EXAM_BANK.applyRemoteData === 'function') {
          global.RJCLOUD_EXAM_BANK.applyRemoteData(result.remoteExamConfig);
        }
      }
    } catch (_) {}

    if (currentUser && (currentUser.license || currentUser.id)) {
      var lic = String(currentUser.license || currentUser.id).trim().toUpperCase();
      if (lic && lic !== 'GUEST') {
        try {
          var uSnap = await fb.fs.getDoc(fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lic));
          if (uSnap.exists()) {
            var merged = Object.assign({}, currentUser, uSnap.data());
            if (!Array.isArray(merged.completedLessons)) merged.completedLessons = currentUser.completedLessons || [];
            result.mergedUser = syncSkillLabFromLocalHistory(merged);
            saveUserLocalAndCloud(result.mergedUser, false);
          }
        } catch (_) {}
      }
    }
    return result;
  }

  async function lookupEligibleUser(params) {
    var p = params || {};
    var isEn = p.lang === 'en';
    var val = String(p.rawCredential || '').trim();
    var isEmail = val.indexOf('@') !== -1;
    var lookupId = (isEn || isEmail) ? deriveIntlIdFromEmail(val) : val.replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase();
    var foundUser = null;

    var localU = getSavedUser();
    if (localU) {
      var matchLocal = (isEn || isEmail)
        ? (String(localU.email || '').trim().toLowerCase() === val.toLowerCase() || String(localU.license || '').toUpperCase() === lookupId)
        : (String(localU.license || '').replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase() === lookupId);
      if (matchLocal) foundUser = localU;
    }

    if (!foundUser && global.__RJ_IS_REAL_HOST) {
      try {
        var fb = await ensureFirebaseBundle();
        if (fb) {
          var snap = await fb.fs.getDoc(fb.fs.doc(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users', lookupId));
          if (snap.exists()) {
            foundUser = Object.assign({ completedLessons: [] }, snap.data());
          } else if (isEn || isEmail) {
            var qSnap = await fb.fs.getDocs(fb.fs.query(
              fb.fs.collection(fb.db, 'artifacts', FIRESTORE_APP_ID, 'public', 'data', 'elearning_users'),
              fb.fs.where('email', '==', val.toLowerCase())
            ));
            if (!qSnap.empty) foundUser = Object.assign({ completedLessons: [] }, qSnap.docs[0].data());
          }
        }
      } catch (_) {}
    }

    // Preview sandbox demo user (only outside production domains)
    if (!foundUser && !global.__RJ_IS_REAL_HOST && (lookupId === '4511128901' || val.toLowerCase().indexOf('rajavithi') !== -1)) {
      foundUser = {
        id: lookupId, license: lookupId,
        name: isEn ? 'Kanyarat Wattanakul, RN' : 'พว.กัญญารัตน์ วัฒนากูล',
        professionGroup: 'พยาบาล', cneuEligible: true, hospital: 'โรงพยาบาลราชวิถี',
        email: isEmail ? val.toLowerCase() : 'kanyarat.rn@rajavithi.go.th',
        completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], progress: 80,
        pretest: '18/20', skillLabPassed: true, skillLabLastScore: 92, posttest: '-', status: 'กำลังเรียน'
      };
    }

    return { foundUser: foundUser ? syncSkillLabFromLocalHistory(foundUser) : null, lookupId: lookupId };
  }

  async function dispatchOtpAction(actionName, payloadObj) {
    var endpoints = [
      { name: 'Cloudflare Worker', url: WORKER_URL },
      { name: 'Google Apps Script', url: GAS_OTP_URL }
    ];
    var lastErr = '';
    for (var i = 0; i < endpoints.length; i++) {
      try {
        var res = await fetchWithTimeout(endpoints[i].url, {
          method: 'POST', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(Object.assign({ action: actionName }, payloadObj))
        }, 13000);
        var rawText = await res.text();
        var parsed = {};
        try { parsed = JSON.parse(rawText || '{}'); } catch (_) { parsed = { raw: rawText }; }
        if (res.ok && parsed && (parsed.status === 'success' || parsed.ok === true || parsed.sent === true || parsed.valid === true || parsed.verified === true)) {
          return { ok: true, channel: endpoints[i].name, data: parsed };
        }
        if (parsed && (parsed.valid === false || parsed.verified === false)) {
          return { ok: false, explicitReject: true, channel: endpoints[i].name, error: parsed.error || parsed.message || 'Invalid OTP', data: parsed };
        }
        lastErr = (parsed && (parsed.error || parsed.message)) || ('HTTP ' + res.status + ' (' + endpoints[i].name + ')');
      } catch (err) {
        lastErr = ((err && err.name === 'AbortError') ? 'Timeout' : (err && err.message) || 'Network error') + ' (' + endpoints[i].name + ')';
      }
    }
    return { ok: false, explicitReject: false, channel: '', error: lastErr || 'OTP gateway unreachable' };
  }

  async function sendOtpEmail(params) {
    var p = params || {};
    var code6 = generateSecure6DigitOtp();
    var res = await dispatchOtpAction('sendOtp', {
      email: String(p.email || '').trim().toLowerCase(),
      name: String(p.name || '').trim(),
      license: String(p.license || '').trim().toUpperCase(),
      otp: code6,
      lang: p.lang || 'th'
    });
    if (res.ok) {
      var serverCode = (res.data && res.data.otp && /^\d{6}$/.test(String(res.data.otp))) ? String(res.data.otp) : code6;
      return { ok: true, channel: res.channel, expectedCode: serverCode, expiresAt: Date.now() + 300000 };
    }
    if (!global.__RJ_IS_REAL_HOST) {
      return { ok: true, demoMode: true, channel: 'Preview Sandbox', expectedCode: '202788', expiresAt: Date.now() + 300000 };
    }
    return { ok: false, error: res.error || 'OTP delivery failed' };
  }

  async function verifyOtpCode(params) {
    var p = params || {};
    var entered = String(p.entered || '').replace(/\D/g, '').trim();
    if (!/^\d{6}$/.test(entered)) return { ok: false, reason: 'format' };
    if (p.expiresAt > 0 && Date.now() > p.expiresAt) return { ok: false, reason: 'expired' };

    if (global.__RJ_IS_REAL_HOST) {
      var serverCheck = await dispatchOtpAction('verifyOtp', {
        email: String(p.email || '').trim().toLowerCase(),
        otp: entered
      });
      if (serverCheck.ok) return { ok: true, via: serverCheck.channel };
      if (serverCheck.explicitReject) return { ok: false, reason: 'rejected' };
    }

    if (p.expectedCode && entered === p.expectedCode) return { ok: true, via: 'local-match' };
    return { ok: false, reason: 'mismatch' };
  }

  async function publishCertificateAndCsat(user, cneuConfig) {
    saveUserLocalAndCloud(user, true);
    if (!global.__RJ_IS_REAL_HOST) return { ok: true, localOnly: true };
    var fb = await ensureFirebaseBundle();
    var suite = global.RJCLOUD_CERT_LETTER_SUITE;
    if (fb && suite && typeof suite.syncCertificateToCloud === 'function') {
      return await suite.syncCertificateToCloud(user, fb, cneuConfig);
    }
    return { ok: false, skipped: true };
  }

  global.RJCLOUD_LEARN_AUTH_CLOUD = {
    version: VERSION,
    WORKER_URL: WORKER_URL,
    WORK_AREAS: WORK_AREAS,
    deriveIntlIdFromEmail: deriveIntlIdFromEmail,
    ensureFirebaseBundle: ensureFirebaseBundle,
    ensureQrGenerator: ensureQrGenerator,
    getSavedUser: getSavedUser,
    saveUserLocalAndCloud: saveUserLocalAndCloud,
    clearSavedUser: clearSavedUser,
    syncSkillLabFromLocalHistory: syncSkillLabFromLocalHistory,
    getMergedModules: getMergedModules,
    resolveVideoEmbed: resolveVideoEmbed,
    getExamPassPercent: getExamPassPercent,
    getExamBank: getExamBank,
    getUserProgressMeta: getUserProgressMeta,
    checkSystemConnections: checkSystemConnections,
    pullCloudConfigAndUser: pullCloudConfigAndUser,
    lookupEligibleUser: lookupEligibleUser,
    sendOtpEmail: sendOtpEmail,
    verifyOtpCode: verifyOtpCode,
    publishCertificateAndCsat: publishCertificateAndCsat
  };
})(typeof window !== 'undefined' ? window : globalThis);
