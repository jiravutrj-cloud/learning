/* ============================================================================
 * organ cloud 2.0 — Core Learning, Central Data Center, PDPA & 24kHz Audio Engine
 * File: learning-core.js (Zero-Build Standalone Module • v2027.93 Cloudflare Edge)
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
      allowedUserTypes: ['เทียบโอน', 'เรียนต่อเนื่อง', 'เรียนใหม่'],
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
    // ใช้ Cloudflare Worker Edge Gateway เป็นเส้นทางหลัก (พร้อมเก็บ Apps Script เดิมเป็นตัวสำรอง)
    gatewayUrl: DEFAULT_CLOUDFLARE_GATEWAY_URL,
    appsScriptUrl: DEFAULT_CLOUDFLARE_GATEWAY_URL,
    legacyAppsScriptUrl: LEGACY_APPS_SCRIPT_URL
  };

  /**
   * หน้าห้องเรียน e-Learning ใช้เสียงสรุปบทเรียนภาษาไทย 100% (คงสองภาษาเฉพาะห้อง AI Skill Lab)
   */
  function detectLessonAudioLang() {
    return 'th';
  }

  /**
   * สร้างหรือดึงไฟล์เสียง AI สตูดิโอ 24kHz เท่านั้น (หน้าห้องเรียนใช้ภาษาไทยล้วน):
   * 1) เช็กไฟล์สำเร็จรูปใน GitHub (./audio/elearn-lesson-{1..20}-th.wav) ก่อน (0.04 วิ • 0 บาท)
   * 2) เช็กแคช IndexedDB ในเครื่อง
   * 3) สลับเรียก Cloudflare Worker Edge Gateway หลัก -> Apps Script สำรอง
   * กฎเหล็ก: ห้ามตกกลับไปใช้ window.speechSynthesis ของเบราว์เซอร์โดยเด็ดขาด
   */
  async function fetchStudioGuideBlob(text, gasUrl, voiceName, lessonIdOrOpts) {
    const cleanText = prepareNaturalThaiSpeech(text);
    const chosenVoice = voiceName || 'Sulafat';
    const cfg = getResolvedConfig();
    const primaryEndpoint = gasUrl || cfg.gatewayUrl || cfg.appsScriptUrl;
    const fallbackEndpoint = cfg.legacyAppsScriptUrl;

    if (!cleanText) throw new Error('ไม่มีข้อความสำหรับสร้างเสียงสตูดิโอ');

    // ด่านที่ 1: ดึงไฟล์เสียงสรุปบทเรียนภาษาไทยสำเร็จรูป 1–20 จากโฟลเดอร์ ./audio/ ใน GitHub ก่อน (ฟรี 0 บาท)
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
  // 8. UNIFIED SOFT DAYLIGHT THEME & ULTRA-SMOOTH PAGE TRANSITION ENGINE
  // ============================================================================
  const UNIFIED_THEME_KEY = 'rjcloud_theme_v2';
  let smoothVeilTimer = null;
  let smoothIsNavigating = false;
  let smoothTransitionsBound = false;

  /**
   * ซ่อนข้อความซ้ำ "เอกสารประกอบบทเรียนนี้" ในแถบเดียวกับปุ่ม "เปิดเอกสาร PDF" (รองรับกรณีมีไอคอน SVG)
   * และตัดป้าย "(ไทย / EN)" หรือตัวเลือกภาษา EN ออกจากหน้าห้องเรียนให้เหลือภาษาไทย 100%
   */
  let pdfDupCleanerBound = false;
  function cleanDuplicateLessonPdfLabel() {
    if (!global.document || !global.document.body) return;
    const path = String((global.location && global.location.pathname) || '').toLowerCase();
    if (path.indexOf('aiskilllab') !== -1 || path.indexOf('exporter') !== -1) return;

    try {
      // 1) ซ่อนข้อความซ้ำ "เอกสารประกอบบทเรียนนี้" ข้างปุ่ม "เปิดเอกสาร PDF"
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

      // 2) ลบข้อความ "(ไทย / EN)" ออกจากปุ่มฟังสรุปบทเรียนในหน้าห้องเรียน ให้เป็นภาษาไทยชัดเจน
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
  // 9. STEP-BY-STEP VOICE MENTOR & AI AUTO-NAVIGATOR (พี่เลี้ยง 10 ขั้น + ถาม AI เปลี่ยนหน้าอัตโนมัติ • ภาษาไทยล้วน)
  //    - หน้าห้องเรียนใช้ภาษาไทย 100% (ตัดเสียงและตัวเลือก EN ออก ยกเว้น AI Skill Lab)
  //    - ตรวจจับสถานะผู้เรียนอัตโนมัติ (ลงทะเบียน -> จบรับประกาศนียบัตร)
  //    - เล่นเสียงพี่เลี้ยง 24kHz จาก ./audio/mentor-01..10-th.wav ก่อน (0.04 วิ • 0฿)
  //    - เชื่อมต่อถาม AI (Cloudflare Worker Gemini) พร้อมสั่งเปลี่ยนบทเรียน/หน้าเรียนอัตโนมัติ
  // ============================================================================
  const MENTOR_GUIDE_STEPS = [
    {
      step: 1,
      fileBase: 'mentor-01-register',
      shortTH: '1. ลงทะเบียน & OTP',
      titleTH: 'ขั้นที่ 1/10: ลงทะเบียน / เข้าสู่ระบบ & ยืนยัน OTP',
      nowTH: 'เลือกประเภทผู้เรียน (เรียนใหม่ / เรียนต่อเนื่อง / เทียบโอน Onsite) กรอกชื่อ–นามสกุล เลขใบประกอบวิชาชีพ สังกัด รพ. ยอมรับ PDPA และยืนยันรหัส OTP ทางอีเมล',
      nextTH: 'เมื่อยืนยัน OTP สำเร็จ ระบบจะพาเข้าสู่ห้องเรียนและเปิดระบบจดจำการเรียนต่อเนื่องให้อัตโนมัติ',
      textTH: 'สวัสดีค่ะ ยินดีต้อนรับสู่ระบบอีเลิร์นนิง ออร์แกน คลาวด์ สองจุดศูนย์ พี่เลี้ยงจะดูแลคุณทีละขั้นตอนตั้งแต่ต้นจนรับใบประกาศนียบัตรเลยนะคะ ขั้นแรกให้เลือกประเภทผู้เรียนของคุณว่าเป็นผู้เรียนใหม่ ผู้เรียนต่อเนื่อง หรือผู้เทียบโอนชั่วโมงอบรมออนไซต์ จากนั้นกรอกชื่อ นามสกุล เลขใบประกอบวิชาชีพ สังกัดโรงพยาบาล กดยอมรับเงื่อนไขพีดีพีเอ และกรอกรหัสโอทีพีที่ส่งไปทางอีเมลเพื่อเข้าสู่ห้องเรียนได้เลยค่ะ'
    },
    {
      step: 2,
      fileBase: 'mentor-02-resume',
      shortTH: '2. ระบบจำเรียนต่อเนื่อง',
      titleTH: 'ขั้นที่ 2/10: ระบบจดจำการเรียนต่อเนื่องอัตโนมัติ (Auto-Resume)',
      nowTH: 'เรียนสะสมเวลาได้อย่างสบายใจ ระบบบันทึกเวลาเรียน ผลสอบ และผลฝึก AI ลงเครื่องและคลาวด์ทันทีทุกความเคลื่อนไหว',
      nextTH: 'หากติดขึ้นเวรสามารถปิดเว็บแล้วกลับมาล็อกอินใหม่ด้วยอีเมล/เลขใบประกอบเดิมเพื่อเรียนต่อจุดเดิมได้ทันที (แม้เปลี่ยนเครื่อง)',
      textTH: 'ไม่ต้องกังวลเรื่องเวลาเลยนะคะ เพราะระบบของเรามีตัวช่วยจดจำการเรียนต่อเนื่องอัตโนมัติทั้งในเครื่องและบนคลาวด์ ทุกนาทีที่คุณดูวิดีโอ ผลสอบก่อนเรียน และประวัติการฝึกเอไอ จะถูกบันทึกไว้ทันที หากติดภารกิจขึ้นเวรหรือต้องปิดหน้าเว็บ เมื่อกลับมาเข้าสู่ระบบใหม่ด้วยอีเมลหรือเลขใบประกอบวิชาชีพเดิม ระบบจะพาคุณมาเรียนต่อจากจุดเดิมได้ทันทีแม้จะเปลี่ยนเครื่องจากมือถือไปคอมพิวเตอร์ค่ะ'
    },
    {
      step: 3,
      fileBase: 'mentor-03-pretest',
      shortTH: '3. ทำ Pre-test',
      titleTH: 'ขั้นที่ 3/10: ทำแบบทดสอบก่อนเรียน (Pre-test)',
      nowTH: 'ทำแบบทดสอบก่อนเรียนให้ครบทุกข้อเพื่อวัดพื้นฐาน 4 ด้าน (ไม่มีเกณฑ์ตก ไม่กระทบการรับใบประกาศนียบัตร)',
      nextTH: 'เมื่อส่งคำตอบ Pre-test แล้ว ระบบจะปลดล็อกบทเรียนทั้ง 20 บทและสร้างแผนทบทวนเฉพาะบุคคลให้ทันที',
      textTH: 'ขั้นต่อไปคือการทำแบบทดสอบก่อนเรียน หรือพรีเทสต์ค่ะ สบายใจได้เลยนะคะ คะแนนก่อนเรียนไม่มีเกณฑ์ตกและไม่กระทบต่อการรับใบประกาศนียบัตร ระบบใช้เพื่อวัดพื้นฐานความรู้ 4 ด้าน เพื่อให้ผู้ช่วยเอไอช่วยสรุปให้คุณเห็นว่าบทเรียนไหนควรเน้นทบทวนเป็นพิเศษ เมื่อส่งคำตอบครบแล้ว ระบบจะปลดล็อกห้องเรียนทั้ง 20 บทให้คุณโดยอัตโนมัติค่ะ'
    },
    {
      step: 4,
      fileBase: 'mentor-04-roadmap',
      shortTH: '4. แถบ 5 ขั้น & เทียบโอน',
      titleTH: 'ขั้นที่ 4/10: ดูแถบความคืบหน้า 5 ขั้นตอน & สิทธิ์เทียบโอน Onsite',
      nowTH: 'ดูแถบสถานะ 5 ขั้นตอนด้านบนเพื่อเช็ก % ความคืบหน้า (ผู้เทียบโอน Onsite ได้รับการยกเว้นเกณฑ์ชั่วโมงเรียนอัตโนมัติ)',
      nextTH: 'เริ่มเข้าสู่บทเรียน 20 บท (หรือสำหรับผู้เทียบโอน สามารถเลือกทบทวนแล้วไปห้อง AI Skill Lab และ Post-test ได้เลย)',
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
      nowTH: 'เลือก Normal Mode แนะนำชื่อและบทบาทก่อนคุย ใช้ปุ่ม 🤫 เงียบ / 🧻 ทิชชู่ / ☕ กาแฟ (รองรับฝึกคุยทั้งญาติไทยและต่างชาติ EN) และยึดหลัก Decoupling',
      nextTH: 'เมื่อฝึกครบ 10 สเต็ปและกด “✅ บันทึกผลฝึกและไปต่อ” ระบบจะพากลับมาทำแบบทดสอบหลังเรียน (Post-test)',
      textTH: 'ก่อนเข้าห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชา พี่เลี้ยงแนะนำให้เริ่มต้นที่โหมดนอร์มอลก่อนนะคะ เพราะจะมีคำใบ้และแถบความไว้วางใจช่วยแนะนำครบทั้ง 10 สเต็ป เมื่อเข้าห้องแล้วให้แนะนำชื่อและบทบาทวิชาชีพของคุณก่อน สามารถพิมพ์หรือกดปุ่มไมค์พูดได้ตามธรรมชาติ อย่าลืมใช้ปุ่มความเงียบเยียวยา ปุ่มยื่นทิชชู่ และปุ่มกาแฟ และยึดหลักดีคัปปลิ้งโดยยังไม่รีบพูดเรื่องบริจาคก่อนคุณฌิชาจะเข้าใจภาวะสมองตายนะคะ'
    },
    {
      step: 8,
      fileBase: 'mentor-08-posttest',
      shortTH: '8. สอบ Post-test (≥80%)',
      titleTH: 'ขั้นที่ 8/10: ทำแบบทดสอบหลังเรียน (Post-test เกณฑ์ผ่าน 80%)',
      nowTH: 'กดเข้าสอบ Post-test ทำคะแนนให้ได้อย่างน้อย 80% (หากยังไม่ถึงเกณฑ์สามารถทบทวนจุดที่พลาดแล้วสอบใหม่ได้จนกว่าจะผ่าน)',
      nextTH: 'เมื่อสอบผ่าน ≥ 80% แล้ว ระบบจะปลดล็อกขั้นที่ 9: แบบประเมินความพึงพอใจและยืนยัน CNEU',
      textTH: 'เมื่อสะสมชั่วโมงเรียนครบ 80 เปอร์เซ็นต์ และฝึกห้องเอไอ สกิล แล็บเรียบร้อยแล้ว ปุ่มทำแบบทดสอบหลังเรียน หรือโพสต์เทสต์จะปลดล็อกให้กดเข้าสอบได้ทันทีค่ะ เกณฑ์ผ่านคือ 80 เปอร์เซ็นต์ขึ้นไป แต่ไม่ต้องเครียดนะคะ หากสอบครั้งแรกคะแนนยังไม่ถึงเกณฑ์ ระบบจะสรุปจุดที่ควรทบทวนให้และคุณสามารถกลับไปทบทวนแล้วกดสอบใหม่ได้จนกว่าจะผ่านค่ะ'
    },
    {
      step: 9,
      fileBase: 'mentor-09-eval',
      shortTH: '9. ประเมิน & CNEU',
      titleTH: 'ขั้นที่ 9/10: ทำแบบประเมินความพึงพอใจ และยืนยันหน่วยคะแนน CNEU',
      nowTH: 'ประเมินความพึงพอใจต่อหลักสูตรสั้นๆ (< 1 นาที) และตรวจสอบข้อมูลวิชาชีพสำหรับบันทึกหน่วยคะแนน CNEU',
      nextTH: 'ส่งแบบประเมินปุ๊บ ปุ่มดาวน์โหลดประกาศนียบัตรดิจิทัลพร้อม QR Code จะเปิดให้ทันที!',
      textTH: 'เก่งมากเลยค่ะ คุณสอบผ่านแบบทดสอบหลังเรียนเรียบร้อยแล้ว เหลืออีกเพียงก้าวเดียวก่อนรับใบประกาศนียบัตรนะคะ ขอเชิญทำแบบประเมินความพึงพอใจต่อหลักสูตรสั้นๆ ใช้เวลาไม่ถึง 1 นาที เพื่อช่วยให้ศูนย์ฯ พัฒนาบทเรียนให้ดียิ่งขึ้น และเป็นการยืนยันข้อมูลสำหรับบันทึกหน่วยคะแนนการศึกษาต่อเนื่อง ซีเอ็นอียู ของท่านให้ครบถ้วนค่ะ'
    },
    {
      step: 10,
      fileBase: 'mentor-10-cert',
      shortTH: '10. รับใบประกาศฯ QR',
      titleTH: 'ขั้นที่ 10/10: ตรวจสอบและดาวน์โหลดประกาศนียบัตรดิจิทัลพร้อม QR Code',
      nowTH: 'ตรวจสอบความถูกต้องของชื่อ–นามสกุลและโรงพยาบาลบนใบประกาศนียบัตร แล้วกดดาวน์โหลดเก็บไฟล์ความคมชัดสูง',
      nextTH: 'สำเร็จหลักสูตรครบ 100%! สามารถแชร์หรือสแกน QR Code บนใบประกาศฯ เพื่อตรวจสอบรับรองได้ตลอดเวลาค่ะ',
      textTH: 'ขอแสดงความยินดีด้วยนะคะ คุณสำเร็จหลักสูตร ออร์แกน คลาวด์ สองจุดศูนย์ ครบทุกขั้นตอนเรียบร้อยแล้วค่ะ กรุณาตรวจสอบการสะกดชื่อ นามสกุล และสังกัดบนใบประกาศนียบัตรให้ถูกต้อง จากนั้นกดปุ่มดาวน์โหลดเพื่อเก็บไฟล์ความคมชัดสูงพร้อมคิวอาร์โค้ดตรวจสอบรับรองได้เลยค่ะ ขอบคุณที่ร่วมเป็นพลังสำคัญในการต่อชีวิตเพื่อนมนุษย์ไปกับศูนย์ความเป็นเลิศทางการแพทย์ โรงพยาบาลราชวิถี นะคะ'
    }
  ];

  // คลังคำสำคัญสำหรับ AI เปลี่ยนบทเรียน 1–20 และหน้าเรียนให้อัตโนมัติ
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

  /**
   * ตรวจจับขั้นตอนปัจจุบันของผู้เรียนอัตโนมัติ (ผสาน Session Auto-Resume + หน้าจอ DOM ปัจจุบัน)
   */
  function detectCurrentMentorStep() {
    try {
      let user = null;
      if (global.localStorage) {
        const raw =
          global.localStorage.getItem(STORAGE_KEYS.USER_V2) ||
          global.localStorage.getItem(STORAGE_KEYS.USER_LEGACY) ||
          global.localStorage.getItem(STORAGE_KEYS.SESSION_BACKUP);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            user = parsed.user && typeof parsed.user === 'object' ? parsed.user : parsed;
          }
        }
      }

      // เช็กสัญญาณจากหน้าจอจริง (เช่น กำลังเปิดหน้าบทเรียน, Pre-test, Post-test, ประเมิน หรือประกาศนียบัตรอยู่หรือไม่)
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

      if (!user || (!user.name && !user.email && !user.license && !user.id)) {
        const fallbackStep = domViewHint === 'lessons' ? 5 : 1;
        return { step: fallbackStep, loggedIn: false, userName: '', userType: '', resumeReady: false, activeLessonNum: activeLessonNum };
      }

      const userName = String(user.name || user.fullName || '').trim();
      const userType = String(user.userType || user.type || '').trim();
      const hasPretest = Boolean(
        user.pretestDone ||
          user.pretestCompleted ||
          (user.pretestScore !== undefined && user.pretestScore !== null && user.pretestScore !== '')
      );
      const isExempt = userType.indexOf('เทียบโอน') !== -1;

      const studyPctRaw = Number(user.studyPercent || user.progressPercent || 0);
      const studySec = Number(user.studyTime || user.studySeconds || 0);
      const targetSec = Number(user.targetHours || 0) > 0 ? Number(user.targetHours) * 3600 : 0;
      const calcPct = studyPctRaw > 0 ? studyPctRaw : (targetSec > 0 ? Math.min(100, (studySec / targetSec) * 100) : 0);
      const studyPassed = isExempt || calcPct >= 80 || Boolean(user.studyCompleted);

      const postPct = Number(user.posttestPercent || user.posttestScorePercent || 0);
      const postPassed = Boolean(user.posttestPassed) || postPct >= 80;
      const evalDone = Boolean(user.evalDone || user.surveyDone || user.csatSubmitted || user.evaluationCompleted);

      let hasSkillLab = Boolean(user.skillLabCompleted || (user.skillLab && user.skillLab.score > 0));
      if (!hasSkillLab && global.localStorage) {
        try {
          const hist = JSON.parse(global.localStorage.getItem(STORAGE_KEYS.SKILLLAB_HISTORY) || '[]');
          if (Array.isArray(hist) && hist.length > 0) hasSkillLab = true;
        } catch (_) {}
      }

      let detectedStep = 5;
      if (domViewHint === 'pretest') detectedStep = 3;
      else if (domViewHint === 'posttest') detectedStep = 8;
      else if (domViewHint === 'eval') detectedStep = 9;
      else if (domViewHint === 'cert') detectedStep = 10;
      else if (domViewHint === 'lessons') detectedStep = 5;
      else if (!hasPretest) detectedStep = 3;
      else if (!studyPassed) detectedStep = calcPct < 10 ? 4 : 5;
      else if (!hasSkillLab && !postPassed) detectedStep = 7;
      else if (!postPassed) detectedStep = 8;
      else if (!evalDone) detectedStep = 9;
      else detectedStep = 10;

      return {
        step: detectedStep,
        loggedIn: true,
        userName: userName,
        userType: userType,
        resumeReady: true,
        studyPercent: Math.round(calcPct),
        activeLessonNum: activeLessonNum
      };
    } catch (_) {
      return { step: 1, loggedIn: false, userName: '', userType: '', resumeReady: false, activeLessonNum: 0 };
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
      try {
        URL.revokeObjectURL(mentorAudioUrl);
      } catch (_) {}
      mentorAudioUrl = null;
    }
    refreshMentorWidgetUi();
  }

  /**
   * เล่นเสียงพี่เลี้ยง 24kHz ภาษาไทยล้วน (ดึง ./audio/mentor-01..10-th.wav จาก GitHub ก่อน -> สลับ Worker TTS สำรอง)
   * กฎเหล็ก: ไม่ตกกลับไปใช้เสียงหุ่นยนต์ window.speechSynthesis โดยเด็ดขาด
   */
  async function playMentorGuideAudio(stepNum) {
    const stepObj =
      MENTOR_GUIDE_STEPS.find(function (s) {
        return s.step === Number(stepNum);
      }) || MENTOR_GUIDE_STEPS[0];
    mentorSelectedStep = stepObj.step;

    stopMentorGuideAudio();
    const myToken = ++mentorPlayToken;
    mentorIsLoading = true;
    setMentorStatusText('กำลังเตรียมเสียงพี่เลี้ยง 24kHz...', false);
    refreshMentorWidgetUi();

    let audioBlob = null;

    // ด่านที่ 1: ดึงไฟล์เสียง 24kHz ภาษาไทยจากโฟลเดอร์ ./audio/ ของ GitHub (0.04 วิ • 0 บาท)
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

    // ด่านที่ 2: หากยังไม่ได้อัปไฟล์ลง ./audio/ ให้เรียก fetchStudioGuideBlob (IndexedDB + Cloudflare Worker 24kHz)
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

  /**
   * สั่งเปลี่ยนบทเรียน (1–20) หรือเปลี่ยนหน้าเรียนในห้องเรียน e-Learning อัตโนมัติ (DOM Action Bridge)
   * รองรับ target:
   * - { type: 'lesson', lessonId: 1..20 }
   * - { type: 'pdf' }
   * - { type: 'summary' }
   * - { type: 'skilllab' }
   * - { type: 'pretest' | 'lessons' | 'posttest' | 'eval' | 'cert' }
   */
  function navigateClassroomTarget(target) {
    if (!target || !target.type || !global.document) return { ok: false, note: '' };

    // 1. เข้าห้องฝึกจำลอง 3 มิติ AI Skill Lab
    if (target.type === 'skilllab') {
      triggerAmbientPulse(7);
      navigateSmooth('./aiskilllab.html', 'กำลังเปิดห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา...');
      return { ok: true, note: 'กำลังพาเข้าสู่ห้องฝึก 3 มิติ AI Skill Lab คุณฌิชาค่ะ' };
    }

    // 2. สลับไปบทเรียนที่ระบุ (1–20) ในสารบัญบทเรียนอัตโนมัติ
    if (target.type === 'lesson') {
      const lid = Math.max(1, Math.min(20, Number(target.lessonId) || 1));
      const padId = lid < 10 ? '0' + lid : String(lid);
      const lessons = Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [];
      const foundLesson = lessons.find(function (l) { return Number(l.id) === lid; });
      const titleSnippet = foundLesson && foundLesson.title ? String(foundLesson.title).slice(0, 14) : '';

      // คลิกแท็บบทเรียนก่อนหากไม่ได้อยู่หน้าบทเรียน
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

      // ถ้ายังไม่เห็นสารบัญ ให้ลองกดแท็บ "บทเรียน" ก่อนแล้วค่อยคลิกซ้ำ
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

    // 3. เปิดเอกสาร PDF บทเรียนปัจจุบัน หรือ กดปุ่มสรุป 1 นาที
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

    // 4. เปลี่ยนไปยังหน้า/ขั้นตอนหลัก (Pre-test / บทเรียน / Post-test / ประเมิน / ใบประกาศฯ)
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

  /**
   * วิเคราะห์คำสั่งเปลี่ยนหน้า/บทเรียนเบื้องต้นในเครื่อง (ทำงานไว 0ms และช่วยเสริม AI)
   */
  function detectLocalNavIntent(queryText) {
    const q = String(queryText || '').trim();
    const low = q.toLowerCase();
    const wantsGo = /(ไป|เปิด|เปลี่ยน|พาไป|สลับ|ขอเรียน|ดูบท|เข้าห้อง|ทำข้อสอบ|สอบ)/.test(low);

    // ระบุหมายเลขบทเรียนตรงๆ เช่น "บทที่ 12" หรือ "บท 10"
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

    // ค้นหาจากคำสำคัญหัวข้อ 20 บทเรียนเมื่อผู้เรียนสั่งให้เปิด/พาไป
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

  /**
   * ถาม AI วิชาการคลินิกผ่าน Cloudflare Worker พร้อมสั่งเปลี่ยนหน้าเรียน/บทเรียนให้ผู้เรียนอัตโนมัติ
   */
  async function askAiAndNavigate(queryText) {
    const q = String(queryText || '').trim();
    if (!q) return { ok: false, reply: 'กรุณาพิมพ์คำถามหรือชื่อบทเรียนที่ต้องการได้เลยค่ะ' };

    const cfg = getResolvedConfig();
    const endpoints = [cfg.gatewayUrl || cfg.appsScriptUrl, cfg.legacyAppsScriptUrl].filter(Boolean);
    const localIntent = detectLocalNavIntent(q);

    const lessonsCatalog = (Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [])
      .map(function (l) { return l.id + '. ' + l.title; })
      .join('\n');

    const prompt =
      'คุณคือผู้ช่วยพี่เลี้ยง AI คลินิกของระบบ organ cloud 2.0 โรงพยาบาลราชวิถี (ตอบเป็นภาษาไทยที่สุภาพ กระชับ ชัดเจน และแม่นยำตามหลักการแพทย์เท่านั้น ห้ามตอบเป็นภาษาอังกฤษ)\n' +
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
      '   (ถ้าเป็นคำถามทั่วไปที่ไม่ต้องเปลี่ยนหน้า ไม่ต้องใส่แท็ก [[NAV:...]])';

    let aiReply = '';
    let aiAction = null;

    for (let i = 0; i < endpoints.length; i++) {
      try {
        const res = await fetch(endpoints[i], {
          method: 'POST',
          redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'callGemini', prompt: prompt, temperature: 0.35, maxOutputTokens: 420 })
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
        ? 'รับทราบค่ะ พี่เลี้ยงดำเนินการเปิดหน้าที่ต้องการให้เรียบร้อยแล้วนะคะ'
        : 'ขณะนี้ไม่สามารถติดต่อเซิร์ฟเวอร์ AI ชั่วคราว กรุณาลองใหม่อีกครั้ง หรือระบุชื่อ/หมายเลขบทเรียน 1–20 เพื่อให้ระบบสลับหน้าให้ได้ทันทีค่ะ';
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

    const info = detectCurrentMentorStep();
    const stepObj =
      MENTOR_GUIDE_STEPS.find(function (s) {
        return s.step === mentorSelectedStep;
      }) || MENTOR_GUIDE_STEPS[0];

    const syncBadge = global.document.getElementById('ocMentorSyncBadge');
    if (syncBadge) {
      if (info.loggedIn) {
        syncBadge.textContent = '☁️ จำการเรียนต่อเนื่องอัตโนมัติ • ขั้นปัจจุบัน ' + info.step + '/10' +
          (info.activeLessonNum ? ' (บทที่ ' + info.activeLessonNum + '/20)' : '');
      } else {
        syncBadge.textContent = '☁️ ระบบจดจำเรียนต่อเนื่องพร้อมทำงาน • เริ่มที่ขั้น 1/10';
      }
    }

    const titleEl = global.document.getElementById('ocMentorStepTitle');
    const nowEl = global.document.getElementById('ocMentorNowText');
    const nextEl = global.document.getElementById('ocMentorNextText');
    const playBtn = global.document.getElementById('ocMentorPlayBtn');
    const prevBtn = global.document.getElementById('ocMentorPrevBtn');
    const nextStepBtn = global.document.getElementById('ocMentorNextStepBtn');

    if (titleEl) titleEl.textContent = stepObj.titleTH;
    if (nowEl) nowEl.textContent = stepObj.nowTH;
    if (nextEl) nextEl.textContent = stepObj.nextTH;

    if (playBtn) {
      if (mentorIsLoading) {
        playBtn.textContent = '⏳ กำลังเตรียมเสียง 24kHz...';
        playBtn.disabled = true;
      } else if (mentorIsPlaying) {
        playBtn.textContent = '■ หยุดเสียงพี่เลี้ยง';
        playBtn.disabled = false;
      } else {
        playBtn.textContent = '🔊 ฟังพี่เลี้ยงอธิบายขั้นนี้ (24kHz ไทย)';
        playBtn.disabled = false;
      }
    }

    if (prevBtn) prevBtn.disabled = stepObj.step <= 1;
    if (nextStepBtn) nextStepBtn.disabled = stepObj.step >= 10;

    const pills = global.document.querySelectorAll('[data-oc-mentor-step]');
    for (let i = 0; i < pills.length; i++) {
      const btn = pills[i];
      const st = Number(btn.getAttribute('data-oc-mentor-step'));
      const item = MENTOR_GUIDE_STEPS[st - 1];
      if (item) btn.textContent = item.shortTH;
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
        '  display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 9999px;',
        '  border: 1px solid rgba(255,255,255,0.78); cursor: pointer; font-family: "Prompt","Anuphan",sans-serif;',
        '  font-size: 12.5px; font-weight: 700; color: #ffffff;',
        '  background: linear-gradient(135deg, var(--oc-ambient-a, #247870) 0%, var(--oc-ambient-b, #0369a1) 100%);',
        '  box-shadow: 0 10px 26px var(--oc-ambient-shadow, rgba(15, 118, 110, 0.34)); transition: transform 0.2s ease, filter 0.2s ease, background 0.8s ease, box-shadow 0.8s ease;',
        '}',
        '.oc-mentor-fab:hover { transform: translateY(-2px); filter: brightness(1.07); }',
        '.oc-mentor-fab:active { transform: scale(0.96); }',
        '.oc-mentor-dot { width: 8px; height: 8px; border-radius: 999px; background: #ffffff; box-shadow: 0 0 10px rgba(255,255,255,0.92); animation: ocDotBreath 3.2s ease-in-out infinite; }',
        '@keyframes ocDotBreath { 0%,100%{ transform: scale(0.85); opacity: 0.72; } 50%{ transform: scale(1.2); opacity: 1; } }',
        '.oc-mentor-drawer {',
        '  position: fixed; left: 16px; bottom: max(72px, calc(env(safe-area-inset-bottom) + 56px)); z-index: 9450;',
        '  width: min(92vw, 405px); max-height: 82vh; overflow-y: auto; border-radius: 26px; padding: 18px;',
        '  background: rgba(236, 240, 244, 0.97); color: #1b2735; border: 1px solid rgba(255,255,255,0.88);',
        '  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.24), 0 0 0 1px var(--oc-ambient-ring, rgba(36,120,112,0.16)); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);',
        '  font-family: "Anuphan","Inter",sans-serif; opacity: 0; transform: translateY(14px) scale(0.97); pointer-events: none;',
        '  transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22,1,0.36,1);',
        '}',
        'html[data-theme="dark"] .oc-mentor-drawer {',
        '  background: rgba(26, 33, 44, 0.96); color: #f1f5f9; border-color: rgba(255,255,255,0.12);',
        '  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.58), 0 0 0 1px var(--oc-ambient-ring, rgba(94,234,212,0.2));',
        '}',
        '.oc-mentor-drawer.is-open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }',
        '.oc-mentor-card {',
        '  border-radius: 16px; padding: 11px 13px; background: rgba(255,255,255,0.74); border: 1px solid rgba(148,163,184,0.22);',
        '}',
        'html[data-theme="dark"] .oc-mentor-card { background: rgba(15,23,42,0.55); border-color: rgba(255,255,255,0.08); }',
        '.oc-mentor-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }',
        '.oc-mentor-pill {',
        '  border: 1px solid rgba(148,163,184,0.32); background: transparent; color: inherit; border-radius: 999px;',
        '  padding: 4px 9px; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: all 0.16s ease;',
        '}',
        '.oc-mentor-pill.is-current-auto { border-color: var(--oc-ambient-a, #0f766e); color: var(--oc-ambient-a, #0f766e); box-shadow: 0 0 12px var(--oc-ambient-ring, rgba(36,120,112,0.22)); }',
        'html[data-theme="dark"] .oc-mentor-pill.is-current-auto { border-color: #5eead4; color: #5eead4; }',
        '.oc-mentor-pill.is-selected { background: var(--oc-ambient-a, #247870); color: #ffffff !important; border-color: var(--oc-ambient-a, #247870); }',
        '.oc-mentor-btn-main {',
        '  width: 100%; border: none; border-radius: 999px; padding: 10px 14px; font-family: "Prompt",sans-serif;',
        '  font-size: 12.5px; font-weight: 700; color: #ffffff; cursor: pointer;',
        '  background: linear-gradient(135deg, var(--oc-ambient-a, #247870) 0%, var(--oc-ambient-b, #0369a1) 100%);',
        '}',
        '.oc-mentor-btn-main:disabled { opacity: 0.55; cursor: not-allowed; }',
        '.oc-mentor-btn-sm {',
        '  border: 1px solid rgba(148,163,184,0.35); background: transparent; color: inherit;',
        '  border-radius: 999px; padding: 5px 11px; font-size: 11px; font-weight: 700; cursor: pointer;',
        '}',
        '.oc-mentor-btn-sm:disabled { opacity: 0.4; cursor: not-allowed; }',
        '.oc-mentor-ai-input {',
        '  flex: 1; min-width: 0; border-radius: 999px; border: 1px solid rgba(148,163,184,0.36);',
        '  padding: 7px 12px; font-size: 12px; background: rgba(255,255,255,0.86); color: #1b2735; outline: none;',
        '}',
        'html[data-theme="dark"] .oc-mentor-ai-input { background: rgba(15,23,42,0.76); color: #f8fafc; border-color: rgba(255,255,255,0.16); }',
        '.oc-mentor-ai-input:focus { border-color: var(--oc-ambient-a, #247870); }',
        '.oc-mentor-chip {',
        '  border: 1px solid rgba(36,120,112,0.28); background: rgba(36,120,112,0.08); color: #0f766e;',
        '  border-radius: 999px; padding: 3px 9px; font-size: 10.5px; font-weight: 600; cursor: pointer;',
        '}',
        'html[data-theme="dark"] .oc-mentor-chip { color: #5eead4; background: rgba(94,234,212,0.10); border-color: rgba(94,234,212,0.25); }'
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
      const pillsHtml = MENTOR_GUIDE_STEPS.map(function (s) {
        return '<button type="button" class="oc-mentor-pill" data-oc-mentor-step="' + s.step + '">' + s.shortTH + '</button>';
      }).join('');

      drawer.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
        '  <div style="font-family:Prompt,sans-serif;font-weight:800;font-size:14px;">🧭 พี่เลี้ยงนำทาง &amp; ถาม AI (ภาษาไทย)</div>' +
        '  <button id="ocMentorCloseBtn" type="button" class="oc-mentor-btn-sm" aria-label="ปิด">✕</button>' +
        '</div>' +
        '<div id="ocMentorSyncBadge" style="font-size:11px;font-weight:700;color:#247870;margin-bottom:9px;">☁️ ระบบจดจำเรียนต่อเนื่องอัตโนมัติ</div>' +
        '<div class="oc-mentor-card" style="margin-bottom:10px;">' +
        '  <div style="font-size:11px;font-weight:800;color:#0369a1;margin-bottom:6px;">✨ ถาม AI หรือสั่งเปลี่ยนบทเรียน/หน้าเรียนอัตโนมัติ</div>' +
        '  <form id="ocMentorAiForm" style="display:flex;align-items:center;gap:6px;">' +
        '    <input id="ocMentorAiInput" type="text" class="oc-mentor-ai-input" placeholder="ถามความรู้ หรือพิมพ์ เช่น พาไปบทสมองตาย / เปิด PDF..." />' +
        '    <button id="ocMentorAiSendBtn" type="submit" class="oc-mentor-btn-sm" style="background:#247870;color:#fff;border-color:#247870;">ส่ง</button>' +
        '  </form>' +
        '  <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:7px;">' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="พาไปบทที่ 12 การวินิจฉัยสมองตาย">บท 12 สมองตาย</button>' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="พาไปบทที่ 10 บรรจุขนส่งไต 2-4 องศา">บท 10 บรรจุไต</button>' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="เปิดเอกสาร PDF บทเรียนนี้">เปิด PDF</button>' +
        '    <button type="button" class="oc-mentor-chip" data-oc-ai-quick="พาไปห้องฝึก 3 มิติ AI Skill Lab คุณฌิชา">เข้า AI Skill Lab</button>' +
        '  </div>' +
        '  <div id="ocMentorAiReply" style="display:none;margin-top:8px;font-size:11.5px;line-height:1.55;padding-top:7px;border-top:1px dashed rgba(148,163,184,0.32);"></div>' +
        '</div>' +
        '<div style="font-family:Prompt,sans-serif;font-weight:700;font-size:13px;margin-bottom:7px;" id="ocMentorStepTitle"></div>' +
        '<div class="oc-mentor-card" style="margin-bottom:7px;">' +
        '  <div style="font-size:11px;font-weight:700;color:#247870;margin-bottom:3px;">✅ ตอนนี้ต้องทำอะไร</div>' +
        '  <div id="ocMentorNowText" style="font-size:11.8px;line-height:1.52;"></div>' +
        '</div>' +
        '<div class="oc-mentor-card" style="margin-bottom:9px;">' +
        '  <div style="font-size:11px;font-weight:700;color:#0369a1;margin-bottom:3px;">➡️ เสร็จแล้วไปไหนต่อ</div>' +
        '  <div id="ocMentorNextText" style="font-size:11.8px;line-height:1.52;"></div>' +
        '</div>' +
        '<button id="ocMentorPlayBtn" type="button" class="oc-mentor-btn-main">🔊 ฟังพี่เลี้ยงอธิบายขั้นนี้ (24kHz ไทย)</button>' +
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
          aiReplyBox.innerHTML = '<span style="opacity:0.75;">⏳ พี่เลี้ยง AI กำลังวิเคราะห์คำถามและตรวจสอบหน้าเรียนให้ค่ะ...</span>';
        }
        try {
          const res = await askAiAndNavigate(clean);
          if (aiReplyBox) {
            const safeReply = String(res.reply || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br/>');
            const safeNote = res.navNote
              ? '<div style="margin-top:6px;font-weight:700;color:#247870;">' + String(res.navNote).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</div>'
              : '';
            aiReplyBox.innerHTML = safeReply + safeNote;
          }
          if (aiInput) aiInput.value = '';
        } finally {
          mentorAiBusy = false;
          if (aiSendBtn) { aiSendBtn.disabled = false; aiSendBtn.textContent = 'ส่ง'; }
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
    }
  }

  // ============================================================================
  // 10. MINIMAL AMBIENT STAGE LIGHTING ENGINE (แสงแอมเบี้ยนแบบมินิมอลตามขั้นตอนอัตโนมัติ)
  //     - ปรับโทนแสงนุ่มนวลอัตโนมัติตามขั้นตอนที่ผู้เรียนอยู่ (ขั้น 1–10)
  //     - รองรับทั้งโหมดสว่าง Soft Daylight และโหมดมืด Midnight Slate
  //     - เปล่งประกายแสงเบาๆ เมื่อผู้เรียนเปลี่ยนบทเรียนหรือก้าวสู่ขั้นตอนใหม่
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

    // ตรวจจับการเปลี่ยนขั้นตอนหรือเปลี่ยนบทเรียนแบบมินิมอลอัตโนมัติ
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

  /**
   * เปิดใช้งานปุ่มลอย "🧭 พี่เลี้ยง & ถาม AI" และแสงแอมเบี้ยนแบบมินิมอลอัตโนมัติบนหน้าห้องเรียนผู้เรียน
   * (ยกเว้นห้อง 3D AI Skill Lab, หลังบ้าน Admin, Executive และหน้า Exporter)
   */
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

  // เผยแพร่ API กลางที่ window.RJCLOUD_CORE พร้อม Alias window.RJLearningCore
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
