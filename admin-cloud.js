/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — Admin Mission Control (learn.coerj.com/admin.html)
 * File   : admin-cloud.js (Modular Set Admin — File 3/5 • v2027.243)
 * Export : window.RJCLOUD_ADMIN_CLOUD
 * Role   : Production Firebase Admin Auth, 6-Channel Firestore Subscriptions,
 *          Settings/Content/40-Q Exam Bank Persistence, Learner & Onsite Sync,
 *          Cloudflare Worker Health Check, 1-Read Zero-PII Summary Builder,
 *          and Admin Live Preview Session Controller.
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.243-admin-cloud';
  var fbApi = null;
  var fbApp = null;
  var fbAuth = null;
  var fbDb = null;

  function H() {
    return global.RJCLOUD_ADMIN_HELPERS || {};
  }

  function getConfig() {
    var helpers = H();
    return helpers.CONFIG || {
      appId: 'rjcloud-organ-2027',
      contactEmail: 'rjcloud.organ@gmail.com',
      adminEmails: ['rjcloud.organ@gmail.com'],
      gatewayUrl: 'https://organ-cloud-api.jiravut-rj.workers.dev'
    };
  }

  function getAppId() {
    return getConfig().appId || 'rjcloud-organ-2027';
  }

  function dataDoc() {
    if (!fbDb || !fbApi || typeof fbApi.doc !== 'function') return null;
    var segs = [fbDb, 'artifacts', getAppId(), 'public', 'data'];
    for (var i = 0; i < arguments.length; i++) segs.push(arguments[i]);
    return fbApi.doc.apply(null, segs);
  }

  function dataCollection(colName) {
    if (!fbDb || !fbApi || typeof fbApi.collection !== 'function') return null;
    return fbApi.collection(fbDb, 'artifacts', getAppId(), 'public', 'data', colName);
  }

  // ==========================================================================
  // 1. FIREBASE SDK BINDING & ADMIN AUTHENTICATION (PRODUCTION ONLY)
  // ==========================================================================
  function bindFirebase(sdkMap) {
    if (!sdkMap || typeof sdkMap !== 'object') return { ready: false };
    fbApi = sdkMap;
    var cfg = getConfig();
    var fbCfg = cfg.firebaseConfig || {};
    if (!fbCfg.apiKey || !fbCfg.projectId) {
      return { ready: false, error: 'Firebase configuration missing' };
    }
    try {
      fbApp = fbApi.getApps().length === 0 ? fbApi.initializeApp(fbCfg) : fbApi.getApp();
      fbAuth = fbApi.getAuth(fbApp);
      fbDb = fbApi.getFirestore(fbApp);
      return { ready: true, app: fbApp, auth: fbAuth, db: fbDb };
    } catch (err) {
      return { ready: false, error: (err && err.message) || 'Firebase init failed' };
    }
  }

  function getFirebaseState() {
    return {
      ready: Boolean(fbApp && fbAuth && fbDb),
      app: fbApp,
      auth: fbAuth,
      db: fbDb,
      fs: fbApi ? {
        doc: fbApi.doc,
        getDoc: fbApi.getDoc,
        setDoc: fbApi.setDoc,
        deleteDoc: fbApi.deleteDoc,
        onSnapshot: fbApi.onSnapshot,
        collection: fbApi.collection
      } : null
    };
  }

  function isAllowedAdminEmail(email) {
    var cfg = getConfig();
    var allowed = (cfg.adminEmails || [cfg.contactEmail || 'rjcloud.organ@gmail.com']).map(function (x) {
      return String(x || '').trim().toLowerCase();
    });
    return allowed.indexOf(String(email || '').trim().toLowerCase()) !== -1;
  }

  function watchAdminAuth(onSessionChange) {
    if (!fbAuth || !fbApi || typeof fbApi.onAuthStateChanged !== 'function') {
      return function () {};
    }
    return fbApi.onAuthStateChanged(fbAuth, function (fbUser) {
      if (fbUser && fbUser.email && isAllowedAdminEmail(fbUser.email)) {
        if (typeof onSessionChange === 'function') onSessionChange({ email: fbUser.email });
      }
    });
  }

  async function signInAdmin(email, password) {
    if (!fbAuth || !fbApi || typeof fbApi.signInWithEmailAndPassword !== 'function') {
      return { ok: false, error: 'ไม่พบการเชื่อมต่อฐานข้อมูล Firebase กรุณาตรวจสอบอินเทอร์เน็ตค่ะ' };
    }
    var cleanEmail = String(email || '').trim();
    if (!isAllowedAdminEmail(cleanEmail)) {
      return {
        ok: false,
        error: 'อนุญาตเฉพาะบัญชีผู้ดูแลระบบ (' + (getConfig().contactEmail || 'rjcloud.organ@gmail.com') + ') เท่านั้นค่ะ'
      };
    }
    try {
      await fbApi.signInWithEmailAndPassword(fbAuth, cleanEmail, String(password || ''));
      return { ok: true, session: { email: cleanEmail } };
    } catch (_) {
      return { ok: false, error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบใน Firebase Auth ค่ะ' };
    }
  }

  function signOutAdmin() {
    if (fbAuth && fbApi && typeof fbApi.signOut === 'function') {
      fbApi.signOut(fbAuth).catch(function () {});
    }
  }

  // ==========================================================================
  // 2. LIVE 6-CHANNEL FIRESTORE SUBSCRIPTIONS
  // ==========================================================================
  function subscribeAllAdminData(handlers) {
    var h = handlers || {};
    var helpers = H();
    if (!fbDb || !fbApi || typeof fbApi.onSnapshot !== 'function') {
      return function () {};
    }

    var unsubs = [];

    // 1) Learners Collection
    try {
      unsubs.push(fbApi.onSnapshot(dataCollection('elearning_users'), function (snap) {
        var arr = [];
        snap.forEach(function (d) { arr.push(Object.assign({ id: d.id }, d.data())); });
        if (typeof h.onUsers === 'function') h.onUsers(arr);
      }, function (err) { console.warn('Users snapshot error:', err); }));
    } catch (_) {}

    // 2) Onsite Registrations Collection
    try {
      unsubs.push(fbApi.onSnapshot(dataCollection('onsite_registrations'), function (snap) {
        var arr = [];
        snap.forEach(function (d) { arr.push(Object.assign({ id: d.id }, d.data())); });
        if (typeof h.onOnsite === 'function') h.onOnsite(arr);
      }, function (err) { console.warn('Onsite snapshot warning:', err); }));
    } catch (_) {}

    // 3) System Settings (Live, Cert, CNEU, Weekly Focus, Course Catalog, Onsite Config, Gateways)
    try {
      unsubs.push(fbApi.onSnapshot(dataDoc('elearning_config', 'settings'), function (snap) {
        if (!snap.exists()) return;
        if (typeof h.onSettings === 'function') h.onSettings(snap.data() || {});
      }, function (err) { console.warn('Settings snapshot error:', err); }));
    } catch (_) {}

    // 4) Lessons & Legacy Question Sets
    try {
      unsubs.push(fbApi.onSnapshot(dataDoc('elearning_config', 'content'), function (snap) {
        if (!snap.exists()) return;
        if (typeof h.onContent === 'function') h.onContent(snap.data() || {});
      }, function (err) { console.warn('Content snapshot error:', err); }));
    } catch (_) {}

    // 5) AI Master Ultra 7.0 Misconception & SBAR Telemetry (Zero-PII)
    try {
      unsubs.push(fbApi.onSnapshot(dataDoc('site_analytics', 'mentor_misconceptions'), function (snap) {
        if (snap.exists() && typeof h.onMisconceptions === 'function') {
          h.onMisconceptions(snap.data() || {});
        }
      }, function () {}));
    } catch (_) {}

    // 6) 40-Question Bilingual Exam Bank (Unified KPI Mode)
    try {
      unsubs.push(fbApi.onSnapshot(dataDoc('elearning_config', 'exams'), function (snap) {
        if (snap.exists()) {
          var data = snap.data() || {};
          var normItem = helpers.normalizeExamBankItem || function (x) { return x; };
          var qs = (Array.isArray(data.questions) && data.questions.length > 0)
            ? data.questions.map(normItem)
            : (helpers.extractDefaultExamBankQuestions ? helpers.extractDefaultExamBankQuestions() : []);
          if (typeof h.onExams === 'function') h.onExams({ fromCloud: true, data: data, questions: qs });
        } else if (typeof h.onExams === 'function') {
          var defQs = helpers.extractDefaultExamBankQuestions ? helpers.extractDefaultExamBankQuestions() : [];
          h.onExams({ fromCloud: false, data: {}, questions: defQs });
        }
      }, function (err) { console.warn('Exams snapshot warning:', err); }));
    } catch (_) {}

    return function unsubscribeAll() {
      unsubs.forEach(function (fn) { try { if (typeof fn === 'function') fn(); } catch (_) {} });
    };
  }

  // ==========================================================================
  // 3. PERSISTENCE ACTIONS (SETTINGS, CONTENT, 40-Q KPI EXAM BANK, USERS)
  // ==========================================================================
  async function saveSettings(patchObj) {
    if (!fbDb || !fbApi) return { ok: false, error: 'ไม่พบการเชื่อมต่อ Firestore ค่ะ' };
    try {
      await fbApi.setDoc(dataDoc('elearning_config', 'settings'), patchObj || {}, { merge: true });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Save settings failed' };
    }
  }

  async function saveContent(nextContent) {
    if (!fbDb || !fbApi) return { ok: false, error: 'ไม่พบการเชื่อมต่อ Firestore ค่ะ' };
    try {
      var setsMap = {};
      ((nextContent && nextContent.questionSets) || []).forEach(function (arr, idx) {
        setsMap[String(idx)] = arr;
      });
      await fbApi.setDoc(dataDoc('elearning_config', 'content'), {
        lessons: (nextContent && nextContent.lessons) || [],
        questionSets: setsMap
      }, { merge: true });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Save content failed' };
    }
  }

  async function saveExamBank(nextBank, adminEmail) {
    var helpers = H();
    var normItem = helpers.normalizeExamBankItem || function (x) { return x; };
    var minPass = helpers.MIN_POSTTEST_PERCENT || 80;
    var normalizedQuestions = (Array.isArray(nextBank && nextBank.questions) ? nextBank.questions : []).map(normItem);
    var payload = {
      mode: (nextBank && nextBank.mode) || 'all_40',
      passPercent: Math.max(50, Math.min(100, Number((nextBank && nextBank.passPercent) || minPass))),
      questions: normalizedQuestions,
      totalCount: normalizedQuestions.length,
      preCount: normalizedQuestions.length,
      postCount: normalizedQuestions.length,
      updatedAt: new Date().toISOString(),
      updatedBy: adminEmail || getConfig().contactEmail || 'Admin'
    };
    if (!fbDb || !fbApi) return { ok: false, payload: payload, error: 'ไม่พบการเชื่อมต่อ Firestore ค่ะ' };
    try {
      await fbApi.setDoc(dataDoc('elearning_config', 'exams'), payload, { merge: true });
      return { ok: true, payload: payload };
    } catch (err) {
      return { ok: false, payload: payload, error: (err && err.message) || 'Save exam bank failed' };
    }
  }

  async function upsertUser(uid, userObj) {
    if (!fbDb || !fbApi || !uid) return { ok: false, error: 'Firestore unavailable' };
    try {
      await fbApi.setDoc(dataDoc('elearning_users', String(uid).trim()), userObj, { merge: true });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Update user failed' };
    }
  }

  async function deleteUserDoc(uid) {
    if (!fbDb || !fbApi || !uid) return { ok: false };
    try {
      await fbApi.deleteDoc(dataDoc('elearning_users', String(uid).trim()));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Delete user failed' };
    }
  }

  // ==========================================================================
  // 4. ONSITE BATCH SYNC & NO-SHOW REVOKE / RESTORE
  // ==========================================================================
  async function batchSyncOnsiteToLearners(activeList, onsiteConfig, cneuConfig) {
    if (!fbDb || !fbApi) return { ok: false, count: 0, error: 'Firestore unavailable' };
    var helpers = H();
    var okCount = 0;
    try {
      for (var i = 0; i < activeList.length; i++) {
        var r = activeList[i];
        var lic = String((r && r.license) || '').trim().toUpperCase();
        if (!lic) continue;
        var prof = helpers.resolveProfessionGroupSafe ? helpers.resolveProfessionGroupSafe(r) : (r.professionGroup || 'พยาบาล');
        var isNurse = prof === 'พยาบาล';
        var targetCid = r.targetCourseId || (onsiteConfig && onsiteConfig.targetCourseId) || 'organ_donation_core';
        await fbApi.setDoc(dataDoc('elearning_users', lic), {
          id: lic,
          license: lic,
          activeCourseId: targetCid,
          name: r.name,
          email: r.email || '',
          phone: r.phone || '',
          position: r.position || prof,
          professionGroup: prof,
          cneuEligible: isNurse,
          trainingHours: String((cneuConfig && cneuConfig.trainingHours) || '8'),
          cneuActivityCode: isNurse ? ((cneuConfig && cneuConfig.activityCode) || '') : '',
          cneuCredits: isNurse ? ((cneuConfig && cneuConfig.cneuCredits) || '') : '',
          department: r.region || 'กรมการแพทย์',
          hospital: r.hospital || '',
          province: r.province || '',
          userType: 'เทียบโอน',
          classificationCode: 'CREDIT_TRANSFER',
          studyHoursExempt: true,
          isExemptHours: true,
          progress: 100,
          hoursStatusLabel: 'เทียบโอน (ยกเว้นชั่วโมง 100%)',
          hoursActivityName: r.eventName || (onsiteConfig && onsiteConfig.activityTitle) || '',
          hoursActivityDate: r.eventDate || (onsiteConfig && onsiteConfig.eventDate) || '',
          hoursActivityVenue: (onsiteConfig && onsiteConfig.venueAndOrganizer) || '',
          onsiteEventId: r.eventId || (onsiteConfig && onsiteConfig.eventId) || '',
          onsiteUnlockAt: (onsiteConfig && onsiteConfig.unlockAt) || '',
          onsiteForceUnlocked: Boolean(onsiteConfig && onsiteConfig.forceUnlocked)
        }, { merge: true });
        okCount += 1;
      }
      return { ok: true, count: okCount };
    } catch (err) {
      return { ok: false, count: okCount, error: (err && err.message) || 'Batch sync failed' };
    }
  }

  async function toggleOnsiteRevokeDoc(reg, nextCancelled, onsiteConfig) {
    if (!fbDb || !fbApi) return { ok: false, error: 'Firestore unavailable' };
    var docKey = String((reg && (reg.id || reg.license)) || '').trim();
    var lic = String((reg && (reg.license || reg.id)) || '').trim().toUpperCase();
    try {
      await fbApi.setDoc(dataDoc('onsite_registrations', docKey), {
        revoked: nextCancelled,
        cancelled: nextCancelled,
        status: nextCancelled ? 'cancelled' : 'confirmed'
      }, { merge: true });
      await fbApi.setDoc(
        dataDoc('elearning_users', lic),
        nextCancelled
          ? {
              studyHoursExempt: false,
              isExemptHours: false,
              userType: 'เรียนใหม่',
              classificationCode: 'NEW_LEARNER',
              hoursStatusLabel: 'กำลังสะสมชั่วโมง',
              progress: 0
            }
          : {
              studyHoursExempt: true,
              isExemptHours: true,
              userType: 'เทียบโอน',
              classificationCode: 'CREDIT_TRANSFER',
              progress: 100,
              hoursStatusLabel: 'เทียบโอน (ยกเว้นชั่วโมง 100%)',
              hoursActivityName: reg.eventName || (onsiteConfig && onsiteConfig.activityTitle) || '',
              onsiteUnlockAt: (onsiteConfig && onsiteConfig.unlockAt) || '',
              onsiteForceUnlocked: Boolean(onsiteConfig && onsiteConfig.forceUnlocked)
            },
        { merge: true }
      );
      return { ok: true };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Update onsite revoke failed' };
    }
  }

  // ==========================================================================
  // 5. CLOUDFLARE WORKER HEALTH CHECK & 1-READ ZERO-PII EXECUTIVE SUMMARY
  // ==========================================================================
  async function checkWorkerHealth(gatewayUrl, appsScriptUrl) {
    var helpers = H();
    var rawUrl = String(gatewayUrl || helpers.DEFAULT_WORKER_URL || 'https://organ-cloud-api.jiravut-rj.workers.dev').trim().replace(/\/+$/, '');
    var gasReady = Boolean(String(appsScriptUrl || '').trim().indexOf('https://script.google.com/') === 0);
    var t0 = performance.now();
    try {
      var res = await fetch(rawUrl + '/health', { method: 'GET', cache: 'no-store' }).catch(function () { return null; });
      if (!res || !res.ok) res = await fetch(rawUrl, { method: 'GET', cache: 'no-store' });
      var latencyMs = Math.round(performance.now() - t0);
      var data = await res.json();
      return Object.assign({
        ok: Boolean(res.ok && (data.status === 'ok' || data.ok === true)),
        latencyMs: latencyMs,
        gasReady: gasReady
      }, data);
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Network error', gasReady: gasReady };
    }
  }

  async function rebuildExecutiveSummary(usersList) {
    if (!fbDb || !fbApi) return { ok: false, error: 'Firestore unavailable' };
    var helpers = H();
    var list = Array.isArray(usersList) ? usersList : [];
    var axesMeta = helpers.SKILLLAB_AXIS_META || [];
    try {
      var summary = {
        totalUsers: list.length, passedUsers: 0, labUsers: 0,
        csatSum: 0, csatCount: 0, skillScoreSum: 0, skillScoreCount: 0,
        motherMedSum: 0, motherMedCount: 0,
        susSum: 0, susCount: 0, preEffSum: 0, preEffCount: 0, postEffSum: 0, postEffCount: 0,
        kpiGainSum: 0, kpiGainCount: 0,
        decision_CONSENT: 0, decision_THINKING: 0, decision_DECLINE: 0,
        axis_empathy_sum: 0, axis_empathy_count: 0,
        axis_clarity_sum: 0, axis_clarity_count: 0,
        axis_decoupling_sum: 0, axis_decoupling_count: 0,
        axis_ethics_sum: 0, axis_ethics_count: 0,
        axis_autonomy_sum: 0, axis_autonomy_count: 0,
        skillLabVersion: 'v2027.262',
        updatedAt: new Date().toISOString()
      };

      list.forEach(function (u) {
        var rId = helpers.resolveRegionId ? helpers.resolveRegionId(u.department) : 'OTHER';
        summary['region_' + rId] = (summary['region_' + rId] || 0) + 1;
        if (helpers.parsePosttestPassed && helpers.parsePosttestPassed(u)) {
          summary.passedUsers += 1;
          summary['region_' + rId + '_passed'] = (summary['region_' + rId + '_passed'] || 0) + 1;
        }
        if (typeof u.kpiGainPercent === 'number' && Number.isFinite(u.kpiGainPercent)) {
          summary.kpiGainSum += u.kpiGainPercent;
          summary.kpiGainCount += 1;
        }
        var lab = helpers.resolveSkillLabSnapshot ? helpers.resolveSkillLabSnapshot(u) : null;
        if (lab && lab.passed) summary.labUsers += 1;
        if (lab && lab.displayScore !== null && lab.displayScore !== undefined) {
          summary.skillScoreSum += lab.displayScore;
          summary.skillScoreCount += 1;
        }
        var momMedNum = Number(u.skillLabMotherMediationScore);
        if (u.skillLabMotherMediationScore !== undefined && u.skillLabMotherMediationScore !== null && Number.isFinite(momMedNum) && momMedNum > 0) {
          summary.motherMedSum += momMedNum;
          summary.motherMedCount += 1;
        }
        if (lab && lab.decisionCode && summary['decision_' + lab.decisionCode] !== undefined) {
          summary['decision_' + lab.decisionCode] += 1;
        }
        if (lab && lab.axes) {
          axesMeta.forEach(function (ax) {
            var val = lab.axes[ax.key];
            if (typeof val === 'number' && Number.isFinite(val)) {
              summary['axis_' + ax.key + '_sum'] += val;
              summary['axis_' + ax.key + '_count'] += 1;
            }
          });
        }
        var csatVal = helpers.resolveUserSatisfactionAvg ? helpers.resolveUserSatisfactionAvg(u) : null;
        if (csatVal !== null) { summary.csatSum += csatVal; summary.csatCount += 1; }
        if (typeof u.susScore === 'number' && u.susScore >= 0) { summary.susSum += u.susScore; summary.susCount += 1; }
        if (lab && lab.preEff !== null) { summary.preEffSum += lab.preEff; summary.preEffCount += 1; }
        if (lab && lab.postEff !== null) { summary.postEffSum += lab.postEff; summary.postEffCount += 1; }
      });

      await fbApi.setDoc(dataDoc('executive_summary', 'global'), summary);
      return { ok: true, summary: summary };
    } catch (err) {
      return { ok: false, error: (err && err.message) || 'Rebuild summary failed' };
    }
  }

  // ==========================================================================
  // 6. ADMIN LIVE PREVIEW SESSION CONTROLLER (CROSS-PAGE INSPECTION)
  // ==========================================================================
  function isAdminPreviewSessionActive() {
    try {
      var parsed = JSON.parse(localStorage.getItem('rjcloud_organ_state_v2027') || 'null');
      return Boolean(parsed && parsed.user && parsed.user.isAdminPreviewSession);
    } catch (_) { return false; }
  }

  function setAdminPreviewSession(enable, opts) {
    var o = opts || {};
    var CORE = global.RJCLOUD_CORE || global.RJLearningCore || {};
    var KEYS = ['rjcloud_organ_state_v2027', 'rjcloud_user_v2', 'rjcloud_user', 'rjcloud_skilllab_active_license_v2'];

    if (!enable) {
      if (typeof CORE.clearSyncedLearnerSession === 'function') CORE.clearSyncedLearnerSession();
      KEYS.forEach(function (k) { try { localStorage.removeItem(k); } catch (_) {} });
      try { sessionStorage.removeItem('rjcloud_active_session_v2027'); } catch (_) {}
      return false;
    }

    var mockAdminLearner = {
      id: 'ADMIN-PREVIEW',
      license: 'ADMIN-PREVIEW',
      isAdminPreviewSession: true,
      isSandboxPreview: true,
      courseId: o.courseId || 'organ_donation_core',
      activeCourseId: o.courseId || 'organ_donation_core',
      name: 'ผู้ดูแลระบบ (Admin Live Preview)',
      nameEN: 'Admin Inspector, RN',
      professionGroup: 'พยาบาล',
      cneuEligible: true,
      position: 'ผู้ดูแลระบบ organ cloud 2.0',
      department: 'เขตสุขภาพที่ 13 (กรุงเทพมหานคร)',
      hospital: 'โรงพยาบาลราชวิถี',
      email: o.email || getConfig().contactEmail || 'rjcloud.organ@gmail.com',
      userType: 'เทียบโอน',
      classificationCode: 'CREDIT_TRANSFER',
      studyHoursExempt: true,
      isExemptHours: true,
      completedLessons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      progress: 100,
      pretest: '36/40',
      pretestPercent: 90,
      posttest: '39/40',
      posttestPercent: 98,
      kpiGainPercent: 8,
      passed: true,
      status: 'ผ่าน',
      skillLabPassed: true,
      skillLabLastScore: 94,
      skillLabBestScore: 94,
      skillLabAttempts: 1,
      skillLabHistory: [],
      satisfactionScore: 5,
      certificateClaimed: true,
      certificateCode: 'RJC-2027-ADMIN',
      certificateIssuedAt: new Date().toISOString()
    };

    var gwUrl = o.gatewayUrl || getConfig().gatewayUrl || '';
    if (typeof CORE.saveSyncedLearnerSession === 'function') {
      CORE.saveSyncedLearnerSession(mockAdminLearner, gwUrl);
    } else {
      var payload = JSON.stringify({ user: mockAdminLearner, savedAt: Date.now() });
      var flatPayload = JSON.stringify(mockAdminLearner);
      try { localStorage.setItem('rjcloud_organ_state_v2027', payload); } catch (_) {}
      try { sessionStorage.setItem('rjcloud_active_session_v2027', payload); } catch (_) {}
      try { localStorage.setItem('rjcloud_user_v2', flatPayload); } catch (_) {}
      try { localStorage.setItem('rjcloud_user', flatPayload); } catch (_) {}
      try { if (gwUrl) localStorage.setItem('rjcloud_gas_url', gwUrl); } catch (_) {}
    }
    try {
      localStorage.setItem('rjcloud_skilllab_active_license_v2', JSON.stringify({
        license: 'ADMIN-PREVIEW', enteredAt: Date.now(), isAdminPreview: true
      }));
    } catch (_) {}
    return true;
  }

  global.RJCLOUD_ADMIN_CLOUD = {
    version: VERSION,
    bindFirebase: bindFirebase,
    getFirebaseState: getFirebaseState,
    isAllowedAdminEmail: isAllowedAdminEmail,
    watchAdminAuth: watchAdminAuth,
    signInAdmin: signInAdmin,
    signOutAdmin: signOutAdmin,
    subscribeAllAdminData: subscribeAllAdminData,
    saveSettings: saveSettings,
    saveContent: saveContent,
    saveExamBank: saveExamBank,
    upsertUser: upsertUser,
    deleteUserDoc: deleteUserDoc,
    batchSyncOnsiteToLearners: batchSyncOnsiteToLearners,
    toggleOnsiteRevokeDoc: toggleOnsiteRevokeDoc,
    checkWorkerHealth: checkWorkerHealth,
    rebuildExecutiveSummary: rebuildExecutiveSummary,
    isAdminPreviewSessionActive: isAdminPreviewSessionActive,
    setAdminPreviewSession: setAdminPreviewSession
  };
})(typeof window !== 'undefined' ? window : globalThis);
