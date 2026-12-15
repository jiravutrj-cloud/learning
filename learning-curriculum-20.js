/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — e-Learning Academy (learn.coerj.com)
 * File: learning-curriculum-20.js (File 2/3 • v2027.209 • Complete 20-Module Bilingual Guide)
 * Public Export: window.RJCLOUD_CURRICULUM_20
 *
 * Capabilities:
 *   1. Comprehensive 20-Module Clinical Study Guides (Thai & English 100%)
 *      - Detailed Overview, 4 Deep Key Learning Points, Bedside Practice, Exam Focus
 *   2. Full Detailed AI 24kHz Narration Scripts (TH & EN — replaces 1-minute summary)
 *   3. Safe Non-Destructive Merger (`mergeModules`) preserving real videoId / videoUrl /
 *      documentUrl from data.js & Firestore admin config
 *   4. Delegates Pre-test & Post-test 40-Question Bank to `./learning-exam-bank.js`
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.210-curriculum-20-modular-exam-link';

  // ==========================================================================
  // 1. COMPREHENSIVE 20 CLINICAL MODULES (THAI & ENGLISH + DETAILED AI SCRIPTS)
  // ==========================================================================
  // 2. EXAM BANK DELEGATION (40 QUESTIONS MOVED TO learning-exam-bank.js)
  // ==========================================================================
  function getExamBank(examType) {
    if (global.RJCLOUD_EXAM_BANK && typeof global.RJCLOUD_EXAM_BANK.getQuestionsFor === 'function') {
      return global.RJCLOUD_EXAM_BANK.getQuestionsFor(examType || 'pretest');
    }
    return [];
  }

  // ==========================================================================
  // 3. NON-DESTRUCTIVE MERGER & VIDEO URL RESOLVER
  // ==========================================================================
  function resolveVideoEmbedUrl(mod) {
    var raw = String((mod && (mod.videoUrl || mod.videoId)) || '').trim();
    if (!raw) return '';
    var ytWatch = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/i);
    if (ytWatch && ytWatch[1]) return 'https://www.youtube.com/embed/' + ytWatch[1];
    var gdMatch = raw.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (gdMatch && gdMatch[1]) return 'https://drive.google.com/file/d/' + gdMatch[1] + '/preview';
    if (/^https?:\/\//i.test(raw)) return raw;
    return 'https://drive.google.com/file/d/' + encodeURIComponent(raw) + '/preview';
  }

  /**
   * Merge our rich 20-module bilingual guides with live videoId / videoUrl / documentUrl
   * loaded from data.js (window.INITIAL_LESSONS) or Firestore (elearning_config/content).
   * @param {Array|null} externalLessons
   * @returns {Array}
   */
  function mergeModules(externalLessons) {
    var extMap = {};
    if (Array.isArray(externalLessons)) {
      externalLessons.forEach(function (item, idx) {
        if (!item) return;
        var idNum = Number(item.id || (idx + 1));
        extMap[idNum] = item;
      });
    }

    return CURRICULUM_20.map(function (base) {
      var ext = extMap[base.id] || {};
      var realTitleTH = String(ext.title || ext.th || '').trim();
      var realTitleEN = String(ext.titleEN || ext.en || '').trim();
      return Object.assign({}, base, {
        th: realTitleTH || base.th,
        en: realTitleEN || base.en,
        min: Number(ext.min || ext.durationMin || base.min),
        videoId: ext.videoId || base.videoId || '',
        videoUrl: ext.videoUrl || base.videoUrl || '',
        documentUrl: ext.documentUrl || ext.pdfUrl || base.documentUrl || '',
        speakerTH: ext.speakerTH || base.speakerTH,
        speakerEN: ext.speakerEN || base.speakerEN
      });
    });
  }

  function getLessonById(id, externalLessons) {
    var list = mergeModules(externalLessons);
    var num = Number(id) || 1;
    return list.find(function (m) { return m.id === num; }) || list[0];
  }

  function getStudioAudioClips() {
    var clips = [];
    CURRICULUM_20.forEach(function (m) {
      var pad = String(m.id).padStart(2, '0');
      clips.push({
        id: 'lesson_' + pad + '_th',
        lessonId: m.id,
        filename: 'lesson-' + pad + '-th.wav',
        lang: 'TH',
        voiceName: 'Sulafat',
        partLabel: 'บทที่ ' + pad + ' (TH) • ' + m.th.slice(0, 44),
        badgeColor: '#0f766e',
        styleHint: 'Warm, articulate Thai female clinical lecturer delivering a clear, thorough lesson summary',
        text: m.narrationTH
      });
      clips.push({
        id: 'lesson_' + pad + '_en',
        lessonId: m.id,
        filename: 'lesson-' + pad + '-en.wav',
        lang: 'EN',
        voiceName: 'Sulafat',
        partLabel: 'Mod ' + pad + ' (EN) • ' + m.en.slice(0, 44),
        badgeColor: '#0369a1',
        styleHint: 'Clear, authoritative English female medical educator delivering a comprehensive clinical summary',
        text: m.narrationEN
      });
    });
    return clips;
  }

  global.RJCLOUD_CURRICULUM_20 = {
    version: VERSION,
    CURRICULUM_20: CURRICULUM_20,
    get EXAM_BANK_20() { return getExamBank('pretest'); },
    getExamBank: getExamBank,
    mergeModules: mergeModules,
    getLessonById: getLessonById,
    resolveVideoEmbedUrl: resolveVideoEmbedUrl,
    getStudioAudioClips: getStudioAudioClips
  };
})(typeof window !== 'undefined' ? window : globalThis);
