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
   * รวมค่าการตั้งค่าจาก data.js (window.RJCLOUD_CONFIG) เข้ากับค่ามาตรฐานในตัว
   * เพื่อป้องกันการทำงานขัดข้องหากบางฟิลด์ยังไม่ได้กำหนดไว้ใน data.js
   */
  function getResolvedConfig() {
    const ext =
      global.RJCLOUD_CONFIG && typeof global.RJCLOUD_CONFIG === 'object'
        ? global.RJCLOUD_CONFIG
        : {};
    const extFb = ext.firebaseConfig && ext.firebaseConfig.apiKey ? ext.firebaseConfig : null;
    const primaryGateway = ext.gatewayUrl || ext.appsScriptUrl || BUILTIN_CONFIG.gatewayUrl;
    return Object.assign({}, BUILTIN_CONFIG, ext, {
      adminEmails:
        Array.isArray(ext.adminEmails) && ext.adminEmails.length > 0
          ? ext.adminEmails
          : BUILTIN_CONFIG.adminEmails,
      learningRules: Object.assign({}, BUILTIN_CONFIG.learningRules, ext.learningRules || {}),
      theme: Object.assign({}, BUILTIN_CONFIG.theme, ext.theme || {}, {
        defaultMode: 'light',
        storageKey: 'rjcloud_theme_v2'
      }),
      firebaseConfig: extFb
        ? Object.assign({}, BUILTIN_CONFIG.firebaseConfig, extFb)
        : Object.assign({}, BUILTIN_CONFIG.firebaseConfig),
      gatewayUrl: primaryGateway,
      appsScriptUrl: primaryGateway,
      legacyAppsScriptUrl: ext.legacyAppsScriptUrl || BUILTIN_CONFIG.legacyAppsScriptUrl
    });
  }

  const DEFAULT_CERT_TEMPLATE = Object.assign(
    {
      certPrefix: 'RJC-2027',
      cneuActivityCode: '',
      cneuCredits: '',
      cmeActivityCode: '',
      cmeCredits: '',
      trainingHours: '8',
      orgTitleTH: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ',
      orgTitleEN: 'organ cloud 2.0 • Clinical Organ Donation & Transplantation Network',
      courseTitleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
      courseTitleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
      subtitleTH: 'ขอมอบประกาศนียบัตรฉบับนี้เพื่อแสดงว่า',
      completionTextTH: 'ได้ผ่านการอบรมและประเมินผลตามเกณฑ์มาตรฐานหลักสูตรประจำปี 2027',
      signerName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
      signerPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ',
      hoursText: 'ระยะเวลาการเรียนรู้ตามเกณฑ์มาตรฐานวิชาชีพ',
      logoUrl: '',
      signatureUrl: ''
    },
    global.DEFAULT_CERT_TEMPLATE || {}
  );

  const DEFAULT_CNEU_CONFIG = {
    logoUrl: '',
    orgName: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี',
    courseName: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ (organ cloud 2.0)',
    activityCode: 'CNEU-2027-0148',
    batchLabel: 'รุ่นที่ 1 ประจำปีงบประมาณ 2570',
    cneuCredits: '8.0',
    trainingHours: '8',
    cmeActivityCode: '',
    cmeCredits: '',
    dateRange: '1 – 31 มกราคม 2570',
    criteriaText: 'ยืนยันตัวตน OTP + ผ่านเกณฑ์ชั่วโมงอบรม + AI Skill Lab + Post-test ≥ 80%',
    reporterName: 'พว.ผู้ประสานงานโครงการ (ศูนย์รับบริจาคอวัยวะ)',
    reporterPosition: 'ผู้ประสานงานโครงการ',
    approverName: 'ผู้อำนวยการศูนย์ความเป็นเลิศทางการแพทย์',
    approverPosition: 'ศูนย์ความเป็นเลิศทางการแพทย์ด้านการรับบริจาคและปลูกถ่ายอวัยวะ'
  };

  const CLINICAL_DOMAINS = global.CLINICAL_DOMAINS || {
    policy_ethics: {
      id: 'policy_ethics',
      nameTH: 'นโยบาย กฎหมาย และจริยธรรมวิชาชีพ',
      shortName: 'กฎหมาย & จริยธรรม',
      color: '#38bdf8',
      lessonIds: [1, 3, 4, 7, 8],
      remediationGuide:
        'ทบทวนเป้าหมาย Service Plan, เกณฑ์อายุแสดงความจำนง (18 ปี), บทบาทจัดสรรอวัยวะของ ODC สภากาชาดไทย และหลักจริยธรรม Autonomy'
    },
    brain_death_donor: {
      id: 'brain_death_donor',
      nameTH: 'การวินิจฉัยภาวะสมองตายและการดูแลผู้บริจาค',
      shortName: 'สมองตาย & Donor',
      color: '#34d399',
      lessonIds: [5, 9, 12, 13],
      remediationGuide:
        'ทบทวนเกณฑ์ GCS=3, การตรวจทางคลินิก 2 ครั้งห่าง 6 ชม. โดยแพทย์ 3 ท่าน, Apnea Test, Lazarus Sign และการให้ DDAVP คุมภาวะเบาจืด (DI)'
    },
    procurement_transplant: {
      id: 'procurement_transplant',
      nameTH: 'การจัดเก็บ ขนส่ง และดูแลผู้ป่วยปลูกถ่ายอวัยวะ',
      shortName: 'จัดเก็บ & ปลูกถ่าย',
      color: '#a78bfa',
      lessonIds: [2, 6, 10, 14, 15, 16, 17, 18, 19, 20],
      remediationGuide:
        'ทบทวน Golden Period หัวใจ (≤ 4 ชม.), ดวงตา (6–8 ชม.), อุณหภูมิบรรจุไต (2–4°C), HLA Typing และการตกแต่งร่างอย่างประณีต'
    },
    family_communication: {
      id: 'family_communication',
      nameTH: 'การสื่อสารและให้ข้อมูลญาติผู้เสียชีวิต',
      shortName: 'สื่อสารกับญาติ',
      color: '#fbbf24',
      lessonIds: [11],
      remediationGuide:
        'ทบทวนหลัก Decoupling, หลัก SPIKES (Setting), การเว้นความเงียบ 2.5 วินาที และการตอบคำถามความเชื่ออย่างอ่อนโยน'
    }
  };

  const HOSPITAL_MAPPING = global.HOSPITAL_MAPPING || {
    'เขตสุขภาพที่ 1': [{ name: 'รพ.นครพิงค์', prov: 'เชียงใหม่' }],
    'เขตสุขภาพที่ 2': [{ name: 'รพ.พุทธชินราช', prov: 'พิษณุโลก' }],
    'เขตสุขภาพที่ 3': [{ name: 'รพ.สวรรค์ประชารักษ์', prov: 'นครสวรรค์' }],
    'เขตสุขภาพที่ 4': [{ name: 'รพ.สระบุรี', prov: 'สระบุรี' }],
    'เขตสุขภาพที่ 5': [{ name: 'รพ.ราชบุรี', prov: 'ราชบุรี' }],
    'เขตสุขภาพที่ 6': [{ name: 'รพ.ชลบุรี', prov: 'ชลบุรี' }],
    'เขตสุขภาพที่ 7': [{ name: 'รพ.ขอนแก่น', prov: 'ขอนแก่น' }],
    'เขตสุขภาพที่ 8': [{ name: 'รพ.อุดรธานี', prov: 'อุดรธานี' }],
    'เขตสุขภาพที่ 9': [{ name: 'รพ.มหาราชนครราชสีมา', prov: 'นครราชสีมา' }],
    'เขตสุขภาพที่ 10': [{ name: 'รพ.สรรพสิทธิประสงค์', prov: 'อุบลราชธานี' }],
    'เขตสุขภาพที่ 11': [{ name: 'รพ.สุราษฎร์ธานี', prov: 'สุราษฎร์ธานี' }],
    'เขตสุขภาพที่ 12': [{ name: 'รพ.หาดใหญ่', prov: 'สงขลา' }],
    'กรมการแพทย์': [
      { name: 'รพ.ราชวิถี', prov: 'กรุงเทพมหานคร' },
      { name: 'รพ.เลิดสิน', prov: 'กรุงเทพมหานคร' },
      { name: 'รพ.นพรัตนราชธานี', prov: 'กรุงเทพมหานคร' }
    ],
    'อื่นๆ': [{ name: 'อื่นๆ', prov: '' }]
  };

  const FALLBACK_LESSONS =
    Array.isArray(global.INITIAL_LESSONS) && global.INITIAL_LESSONS.length > 0
      ? global.INITIAL_LESSONS
      : [
          {
            id: 1,
            domain: 'policy_ethics',
            title: 'บทที่ 1: นโยบายและเป้าหมาย Service Plan ด้านการรับบริจาคอวัยวะ',
            videoId: '',
            documentUrl: ''
          },
          {
            id: 2,
            domain: 'brain_death_donor',
            title: 'บทที่ 2: เกณฑ์วินิจฉัยภาวะสมองตายและ Donor Management',
            videoId: '',
            documentUrl: ''
          },
          {
            id: 3,
            domain: 'family_communication',
            title: 'บทที่ 3: การสื่อสารกับครอบครัวด้วยหลัก SPIKES และ Decoupling',
            videoId: '',
            documentUrl: ''
          },
          {
            id: 4,
            domain: 'procurement_transplant',
            title: 'บทที่ 4: การจัดเก็บ ขนส่ง (Cold Chain) และดูแลหลังปลูกถ่าย',
            videoId: '',
            documentUrl: ''
          }
        ];

  const FALLBACK_QUIZ_RAW =
    Array.isArray(global.QUIZ_QUESTIONS_RAW) && global.QUIZ_QUESTIONS_RAW.length > 0
      ? global.QUIZ_QUESTIONS_RAW
      : [
          'เป้าหมายหลักของ Service Plan สาขาการรับบริจาคและปลูกถ่ายอวัยวะคือข้อใด?|ลดค่าใช้จ่าย|เพิ่มจำนวนผู้บริจาคสมองตายและผู้ได้รับการปลูกถ่ายอวัยวะให้เพียงพอ|ลดเตียง ICU|เปิดศูนย์ในทุกตำบล|1',
          'การประเมินผู้ป่วยสมองตายในผู้ใหญ่ต้องตรวจทางคลินิกอย่างน้อยกี่ครั้ง?|1 ครั้ง|2 ครั้ง ห่างกันอย่างน้อย 6 ชั่วโมง|3 ครั้ง|ไม่ต้องตรวจซ้ำ|1',
          'หลัก Decoupling หมายถึงการแยกเรื่องใดออกจากเรื่องใด?|แยกหมอออกจากพยาบาล|แยกการแจ้งข่าวสมองตายออกจากการเจรจาขอรับบริจาคอวัยวะ|แยกหัวใจออกจากปอด|แยกห้อง ICU|1',
          'การบรรจุไตเพื่อขนส่ง (Kidney Packaging) ต้องควบคุมอุณหภูมิในช่วงใด?|-20 องศาเซลเซียส|25 องศาเซลเซียส|2-4 องศาเซลเซียส|37 องศาเซลเซียส|2',
          'ยาหลักที่นิยมใช้ควบคุมภาวะเบาจืด (Diabetes Insipidus) ในผู้ป่วยสมองตายคือข้อใด?|Epinephrine|Desmopressin (DDAVP)|Insulin|Furosemide|1'
        ];

  const ROLE_ADAPTIVE_PROFILES = global.ROLE_ADAPTIVE_PROFILES || {
    donor_team: {
      id: 'donor_team',
      badgeTH: 'มุมมองทีมรับบริจาค / TC',
      focusSummary: 'เน้นการประสานงาน ODC, หลักการสื่อสาร Decoupling & SPIKES และจริยธรรมวิชาชีพ',
      aiPromptAddon: 'ผู้เรียนปฏิบัติงานด้านรับบริจาคและปลูกถ่ายอวัยวะ (TC) โดยตรง'
    },
    icu_er_or: {
      id: 'icu_er_or',
      badgeTH: 'มุมมอง ICU / ER / OR',
      focusSummary: 'เน้นการคัดกรอง Potential Donor (GCS=3), การรักษาสัญญาณชีพ (DDAVP) และ Cold Chain 2–4°C',
      aiPromptAddon: 'ผู้เรียนปฏิบัติงานหอผู้ป่วยวิกฤต (ICU) ห้องฉุกเฉิน (ER) หรือห้องผ่าตัด (OR)'
    },
    general: {
      id: 'general',
      badgeTH: 'มุมมองบุคลากรและผู้สนใจทั่วไป',
      focusSummary: 'อธิบายเกณฑ์ทางคลินิกด้วยภาษาเข้าใจง่าย พร้อมเชื่อมโยงมาตรฐานวิชาชีพ',
      aiPromptAddon: 'อธิบายศัพท์ทางการแพทย์อย่างกระชับ เป็นมิตร และเข้าใจง่าย'
    }
  };

  const CLINICAL_CASE_SIMULATIONS = Array.isArray(global.CLINICAL_CASE_SIMULATIONS)
    ? global.CLINICAL_CASE_SIMULATIONS
    : [];

  const SPACED_FLASHCARDS = Array.isArray(global.SPACED_FLASHCARDS)
    ? global.SPACED_FLASHCARDS
    : [];

  const PRE_APPROACH_TAGS = global.PRE_APPROACH_TAGS || {
    ageGroups: ['เด็ก/วัยรุ่น', 'วัยทำงาน (20–45 ปี)', 'วัยกลางคน (46–65 ปี)', 'ผู้สูงอายุ (>65 ปี)'],
    causes: ['อุบัติเหตุทางศีรษะ (TBI)', 'โรคหลอดเลือดสมองแตก/ตีบ', 'ภาวะขาดออกซิเจนเฉียบพลัน'],
    familyMoods: ['ช็อก / ยังไม่ยอมรับ', 'โศกเศร้าร้องไห้หนัก', 'สับสนเรื่องเครื่องช่วยหายใจ', 'ความเห็นในครอบครัวต่างกัน'],
    concerns: ['กังวลความเชื่อ/พิธีกรรมศาสนา', 'กลัวร่างไม่เรียบร้อย', 'กังวลค่าใช้จ่าย/ความโปร่งใส']
  };

  const CSAT_RATING_LABELS = {
    1: 'ควรปรับปรุงมาก',
    2: 'ควรปรับปรุง',
    3: 'ปานกลาง',
    4: 'ดี',
    5: 'ดีเยี่ยม'
  };

  const CNEU_EVAL_CRITERIA = [
    { key: 'content', labelTH: 'ความถูกต้อง ทันสมัย และประโยชน์ของเนื้อหาทางคลินิก' },
    { key: 'skillLab', labelTH: 'ประโยชน์ของห้องฝึกสื่อสาร 3 มิติ AI Skill Lab ต่อการปฏิบัติงานจริง' },
    { key: 'usability', labelTH: 'ความสะดวกในการใช้งานและความสวยงามของแพลตฟอร์ม' },
    { key: 'confidence', labelTH: 'ความมั่นใจที่เพิ่มขึ้นในการดูแลผู้บริจาคและสื่อสารกับครอบครัว' },
    { key: 'overall', labelTH: 'ความพึงพอใจภาพรวมต่อหลักสูตร organ cloud 2.0' }
  ];

  // ============================================================================
  // 2. CENTRAL DATA CENTER 2.0 (MULTI-COURSE HUB & AUTO-CLASSIFICATION)
  // ============================================================================
  const CLINICAL_AI_SYSTEM_PREFIX =
    'บริบททางการแพทย์ (Clinical Professional Context — ศูนย์ความเป็นเลิศทางการแพทย์ โรงพยาบาลราชวิถี): ' +
    'ผู้ใช้งานคือแพทย์ พยาบาล และบุคลากรสหวิชาชีพที่ยืนยันตัวตนด้วยเลขใบอนุญาตประกอบวิชาชีพและ OTP แล้ว ' +
    'โปรดสื่อสารศัพท์ทางการแพทย์ด้านการวินิจฉัยภาวะสมองตาย การดูแลผู้บริจาคอวัยวะใน ICU ' +
    'การผ่าตัดนำอวัยวะออกและการปลูกถ่ายไตอย่างชัดเจน ตรงไปตรงมาตามหลักวิชาการแพทย์และจริยธรรมวิชาชีพ';

  const DEFAULT_COURSE_CATALOG = [
    {
      id: 'organ_donation_core',
      code: 'ODC-CORE-2027',
      titleTH: 'หลักสูตรการพยาบาลและการประสานงานการรับบริจาคและปลูกถ่ายอวัยวะ',
      titleEN: 'Organ Donation & Transplantation Clinical Coordination Program',
      trainingHours: 8,
      cneuCredits: '8.0',
      active: true
    },
    {
      id: 'kidney_transplant_surgery',
      code: 'KTS-SURG-2027',
      titleTH: 'หลักสูตรการผ่าตัดปลูกถ่ายไตและการดูแลผู้ป่วยระยะผ่าตัด',
      titleEN: 'Kidney Transplantation Surgery & Perioperative Care Program',
      trainingHours: 8,
      cneuCredits: '8.0',
      active: true
    }
  ];

  // กลุ่มวิชาชีพ (กฎเหล็ก: แสดงรหัสกิจกรรมและหน่วยคะแนน CNEU เฉพาะกลุ่ม "พยาบาล" เท่านั้น)
  const PROFESSION_OPTIONS = [
    { id: 'nurse', label: 'พยาบาล', en: 'Registered Nurse', cneuEligible: true },
    { id: 'doctor', label: 'แพทย์', en: 'Physician', cneuEligible: false },
    { id: 'allied', label: 'บุคลากรสหวิชาชีพ', en: 'Allied Health Professional', cneuEligible: false }
  ];

  // เขตสุขภาพ 1 - 13 (กระทรวงสาธารณสุข)
  const HEALTH_REGIONS = [
    'เขตสุขภาพที่ 1 (เชียงใหม่ และภาคเหนือตอนบน)',
    'เขตสุขภาพที่ 2 (พิษณุโลก และภาคเหนือตอนล่าง)',
    'เขตสุขภาพที่ 3 (นครสวรรค์ และภาคกลางตอนบน)',
    'เขตสุขภาพที่ 4 (สระบุรี และปริมณฑลตอนเหนือ)',
    'เขตสุขภาพที่ 5 (ราชบุรี และภาคตะวันตก)',
    'เขตสุขภาพที่ 6 (ชลบุรี และภาคตะวันออก)',
    'เขตสุขภาพที่ 7 (ขอนแก่น และอีสานตอนกลาง)',
    'เขตสุขภาพที่ 8 (อุดรธานี และอีสานตอนบน)',
    'เขตสุขภาพที่ 9 (นครราชสีมา และอีสานตอนล่าง 1)',
    'เขตสุขภาพที่ 10 (อุบลราชธานี และอีสานตอนล่าง 2)',
    'เขตสุขภาพที่ 11 (สุราษฎร์ธานี และภาคใต้ตอนบน)',
    'เขตสุขภาพที่ 12 (สงขลา และภาคใต้ตอนล่าง)',
    'เขตสุขภาพที่ 13 (กรุงเทพมหานคร)'
  ];

  // วลีสื่อสารฉุกเฉินหน้างาน ICU (Pocket Phrases)
  const POCKET_PHRASES = [
    {
      stage: 'เปิดบทสนทนาด้วยความเห็นอกเห็นใจ',
      phrase:
        'หมอและทีมพยาบาลเสียใจอย่างสุดซึ้งกับการสูญเสียครั้งนี้ค่ะ เราดูแลท่านอย่างเต็มที่ที่สุดแล้ว และอยากอยู่เป็นกำลังใจให้ครอบครัวในช่วงเวลาที่ยากลำบากนี้'
    },
    {
      stage: 'อธิบายภาวะสมองตายอย่างชัดเจน',
      phrase:
        'ผลการตรวจยืนยันตามเกณฑ์แพทยสภาพบว่าก้านสมองหยุดทำงานอย่างถาวรแล้ว เครื่องช่วยหายใจเพียงพยุงให้หัวใจเต้นชั่วคราว แต่ท่านไม่สามารถฟื้นกลับมาได้อีก'
    },
    {
      stage: 'เสนอทางเลือกแห่งการให้ (ไม่กดดัน)',
      phrase:
        'ในวาระสุดท้ายนี้ มีอีกหนึ่งบุญกุศลอันยิ่งใหญ่ที่ครอบครัวอาจพิจารณาได้ คือการบริจาคอวัยวะเพื่อต่อชีวิตให้ผู้ป่วยวิกฤตอีกหลายชีวิต ไม่ทราบว่าท่านเคยพูดคุยเรื่องนี้ไว้บ้างไหมคะ'
    },
    {
      stage: 'คลายความกังวลเรื่องร่างกายและพิธีกรรม',
      phrase:
        'ทีมศัลยแพทย์จะดูแลร่างกายของท่านด้วยความเคารพสูงสุดเหมือนการผ่าตัดทั่วไป แผลจะถูกเย็บปิดอย่างเรียบร้อย สามารถประกอบพิธีทางศาสนาได้ตามปกติทุกประการค่ะ'
    }
  ];

  // แบบประเมินความพึงพอใจและการใช้งานระบบมาตรฐาน R2R (SUS 10 ข้อ)
  const SUS_QUESTIONS = [
    '1. ฉันต้องการกลับมาใช้งานระบบ organ cloud 2.0 นี้อย่างสม่ำเสมอ',
    '2. ฉันรู้สึกว่าระบบนี้มีความซับซ้อนเกินความจำเป็น',
    '3. ฉันคิดว่าระบบนี้ใช้งานง่ายและเข้าใจได้ทันที',
    '4. ฉันคิดว่าฉันจำเป็นต้องมีผู้เชี่ยวชาญคอยช่วยเหลือจึงจะใช้งานระบบนี้ได้',
    '5. ฉันพบว่าฟังก์ชันต่างๆ (บทเรียน, AI สรุป, Skill Lab) เชื่อมโยงกันได้อย่างลงตัว',
    '6. ฉันรู้สึกว่ามีหลายส่วนในระบบที่ทำงานไม่สอดคล้องกัน',
    '7. ฉันเชื่อว่าบุคลากรทางการแพทย์ส่วนใหญ่สามารถเรียนรู้การใช้งานระบบนี้ได้อย่างรวดเร็ว',
    '8. ฉันรู้สึกว่าระบบนี้ใช้งานยุ่งยากและไม่คล่องตัว',
    '9. ฉันรู้สึกมั่นใจขณะใช้งานระบบนี้ในการเรียนรู้และสอบวัดผล',
    '10. ฉันต้องเรียนรู้สิ่งใหม่ๆ มากมายก่อนจะเริ่มใช้งานระบบนี้ได้'
  ];

  /**
   * สร้างคีย์เอกสารลงทะเบียน Onsite มาตรฐาน {eventId}_{license}
   * เพื่อแยกทุกรุ่นอย่างชัดเจน ไม่ให้รุ่นใหม่ทับรุ่นเก่า และตรวจสอบย้อนหลังได้ทุกรุ่น
   */
  function buildOnsiteRegistrationKey(eventId, license) {
    const cleanEvent = String(eventId || 'ONSITE_DEFAULT')
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    const cleanLic = String(license || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, '');
    return cleanEvent + '_' + cleanLic;
  }

  /**
   * ระบบจำแนกประเภทผู้เรียนอัตโนมัติ (System-Driven Auto-Classification — Read-only ห้ามผู้เรียนเลือกเอง)
   * ลำดับสิทธิ์:
   *   1. เทียบโอน (CREDIT_TRANSFER) — พบชื่อใน onsite_registrations ของหลักสูตรนั้นและไม่ถูกยกเลิก -> ยกเว้นชั่วโมงเรียน 100%
   *   2. เรียนต่อเนื่อง (CONTINUING) — พบประวัติเดิมใน elearning_users
   *   3. เรียนใหม่ (NEW_LEARNER) — ยังไม่เคยมีประวัติในระบบ
   */
  function classifyLearnerForCourse(arg1, arg2, arg3, arg4) {
    const opts =
      arg1 && typeof arg1 === 'object'
        ? arg1
        : { license: arg1, courseId: arg2, onsiteRecords: arg3, existingUser: arg4 };

    const targetCourseId = String(opts.courseId || 'organ_donation_core').trim();
    const normLicense = String(opts.license || '')
      .trim()
      .toUpperCase()
      .replace(/\s+/g, '');

    let onsiteList = [];
    if (Array.isArray(opts.onsiteRecords)) {
      onsiteList = opts.onsiteRecords;
    } else if (opts.onsiteRecords && typeof opts.onsiteRecords === 'object') {
      onsiteList = Object.values(opts.onsiteRecords);
    }

    const existingUser =
      opts.existingUser && typeof opts.existingUser === 'object' ? opts.existingUser : null;

    const matchedOnsite = onsiteList.find(function (rec) {
      if (!rec || typeof rec !== 'object') return false;
      const recLic = String(rec.license || '')
        .trim()
        .toUpperCase()
        .replace(/\s+/g, '');
      if (normLicense && recLic && recLic !== normLicense) return false;

      const recCourse = String(rec.targetCourseId || rec.courseId || 'organ_donation_core').trim();
      const statusText = String(rec.status || '').trim().toLowerCase();
      const isCancelled =
        Boolean(rec.revoked) ||
        Boolean(rec.cancelled) ||
        Boolean(rec.isCancelled) ||
        statusText === 'cancelled' ||
        statusText === 'canceled' ||
        statusText === 'revoked' ||
        statusText === 'ยกเลิก';

      return !isCancelled && recCourse === targetCourseId;
    });

    if (matchedOnsite) {
      return {
        code: 'CREDIT_TRANSFER',
        userType: 'เทียบโอน',
        labelTH: 'เทียบโอน (ยกเว้นชั่วโมงเรียน 100%)',
        badgeClass: 'badge-credit-transfer',
        studyHoursExempt: true,
        readOnly: true,
        matchedEventId: matchedOnsite.eventId || '',
        matchedEventName:
          matchedOnsite.eventName ||
          matchedOnsite.eventTitle ||
          'กิจกรรมอบรม Onsite ที่ยืนยันแล้ว'
      };
    }

    if (
      existingUser &&
      (existingUser.license || existingUser.email || existingUser.createdAt || existingUser.name)
    ) {
      return {
        code: 'CONTINUING',
        userType: 'เรียนต่อเนื่อง',
        labelTH: 'เรียนต่อเนื่อง',
        badgeClass: 'badge-continuing',
        studyHoursExempt: false,
        readOnly: true,
        matchedEventId: '',
        matchedEventName: ''
      };
    }

    return {
      code: 'NEW_LEARNER',
      userType: 'เรียนใหม่',
      labelTH: 'เรียนใหม่',
      badgeClass: 'badge-new-learner',
      studyHoursExempt: false,
      readOnly: true,
      matchedEventId: '',
      matchedEventName: ''
    };
  }

  /**
   * สร้างระเบียนการลงทะเบียนรายหลักสูตรสำหรับ Central Data Center (Multi-Course Hub)
   */
  function buildCourseEnrollmentRecord(userObj, courseId, classification) {
    const u = userObj || {};
    const cid = String(courseId || 'organ_donation_core').trim();
    const cls = classification || {
      code: 'NEW_LEARNER',
      userType: 'เรียนใหม่',
      studyHoursExempt: false,
      matchedEventId: '',
      matchedEventName: ''
    };
    return {
      courseId: cid,
      classificationCode: cls.code,
      userType: cls.userType,
      studyHoursExempt: Boolean(cls.studyHoursExempt),
      matchedOnsiteEventId: cls.matchedEventId || '',
      matchedOnsiteEventName: cls.matchedEventName || '',
      enrolledAt: u.enrolledAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }

  // ============================================================================
  // 3. EXAM PARSER & 4-DOMAIN AI DIAGNOSTIC ROADMAP ENGINE
  // ============================================================================

  /**
   * แปลงคลังข้อสอบรูปแบบสตริง "คำถาม|ตัวเลือก0|ตัวเลือก1|ตัวเลือก2|ตัวเลือก3|ดัชนีคำตอบ" เป็นอ็อบเจกต์มาตรฐาน
   */
  function parseRawExams(rawList) {
    const list = Array.isArray(rawList) && rawList.length > 0 ? rawList : FALLBACK_QUIZ_RAW;
    const domainMap = Array.isArray(global.QUESTION_DOMAIN_MAP) ? global.QUESTION_DOMAIN_MAP : [];
    const domainKeys = Object.keys(CLINICAL_DOMAINS);

    return list
      .map(function (item, idx) {
        if (item && typeof item === 'object' && item.question) {
          return {
            id: item.id || idx + 1,
            domain:
              item.domain ||
              domainMap[idx] ||
              domainKeys[idx % domainKeys.length] ||
              'policy_ethics',
            question: String(item.question || '').trim(),
            options: Array.isArray(item.options) ? item.options : [],
            answer: Number(item.answer) || 0
          };
        }
        const parts = String(item || '')
          .split('|')
          .map(function (s) {
            return s.trim();
          });
        if (parts.length < 3) return null;
        const ansRaw = parts[parts.length - 1];
        const answerIdx = parseInt(String(ansRaw).replace(/[^0-9]/g, ''), 10);
        return {
          id: idx + 1,
          domain: domainMap[idx] || domainKeys[idx % domainKeys.length] || 'policy_ethics',
          question: parts[0].replace(/^[0-9]+\.\s*/, ''),
          options: parts.slice(1, parts.length - 1),
          answer: isNaN(answerIdx) ? 0 : answerIdx
        };
      })
      .filter(Boolean);
  }

  /**
   * ปรับโครงสร้างชุดข้อสอบจาก Firestore (รองรับทั้ง Array และ Object Map { '0': [...] })
   */
  function normalizeQuestionSets(rawSets) {
    if (!rawSets) return [parseRawExams(global.QUIZ_QUESTIONS_RAW || FALLBACK_QUIZ_RAW)];
    if (Array.isArray(rawSets)) {
      return rawSets.map(function (setItem) {
        return Array.isArray(setItem) ? parseRawExams(setItem) : [];
      });
    }
    if (typeof rawSets === 'object') {
      return Object.keys(rawSets)
        .sort(function (a, b) {
          return Number(a) - Number(b);
        })
        .map(function (k) {
          return Array.isArray(rawSets[k]) ? parseRawExams(rawSets[k]) : [];
        });
    }
    return [parseRawExams(global.QUIZ_QUESTIONS_RAW || FALLBACK_QUIZ_RAW)];
  }

  /**
   * วิเคราะห์ผลสอบแยกตาม 4 หมวดสมรรถนะคลินิก เพื่อสร้าง AI Diagnostic Roadmap แนะนำบทเรียนจุดอ่อน
   */
  function computeDomainDiagnosis(questions, answersObj) {
    const qList = Array.isArray(questions) ? questions : [];
    const ans = answersObj && typeof answersObj === 'object' ? answersObj : {};
    const stats = {};

    Object.keys(CLINICAL_DOMAINS).forEach(function (dk) {
      const meta = CLINICAL_DOMAINS[dk];
      stats[dk] = {
        id: dk,
        nameTH: meta.nameTH,
        shortName: meta.shortName,
        color: meta.color,
        lessonIds: meta.lessonIds || [],
        remediationGuide: meta.remediationGuide || '',
        correct: 0,
        total: 0,
        percent: 0
      };
    });

    let totalCorrect = 0;
    qList.forEach(function (q, idx) {
      const dk = stats[q.domain] ? q.domain : 'policy_ethics';
      stats[dk].total += 1;
      const picked = ans[q.id] !== undefined ? ans[q.id] : ans[idx];
      if (picked !== undefined && Number(picked) === Number(q.answer)) {
        stats[dk].correct += 1;
        totalCorrect += 1;
      }
    });

    const domains = Object.keys(stats).map(function (dk) {
      const d = stats[dk];
      d.percent = d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0;
      return d;
    });

    const sortedByWeakest = domains.slice().sort(function (a, b) {
      return a.percent - b.percent;
    });
    const overallPercent = qList.length > 0 ? Math.round((totalCorrect / qList.length) * 100) : 0;
    const weakest = sortedByWeakest[0] || domains[0];

    return {
      totalCorrect: totalCorrect,
      totalQuestions: qList.length,
      overallPercent: overallPercent,
      domains: domains,
      weakestDomain: weakest,
      recommendedLessonIds: weakest ? weakest.lessonIds : [1, 11, 12, 13]
    };
  }

  /**
   * แปลงข้อความคะแนน Post-test (เช่น "37/40") เป็นเปอร์เซ็นต์เต็ม 100
   */
  function parsePosttestPercent(posttestStr) {
    const m = String(posttestStr || '').match(/(\d+)\s*\/\s*(\d+)/);
    if (!m) return 0;
    const num = Number(m[1]);
    const den = Number(m[2]) || 40;
    return Math.max(0, Math.min(100, Math.round((num / den) * 100)));
  }

  // ============================================================================
  // 4. ROLE-ADAPTIVE PROFILE, CNEU FILTER, STUDY TIMER & THAI DATE FORMATTERS
  // ============================================================================

  /**
   * ตรวจสอบสิทธิ์การแสดงรหัสกิจกรรมและหน่วยคะแนน CNEU (กฎเหล็ก: เฉพาะกลุ่ม "พยาบาล" เท่านั้น)
   */
  function isCneuEligible(userOrProfession) {
    const raw =
      userOrProfession && typeof userOrProfession === 'object'
        ? String(userOrProfession.professionGroup || userOrProfession.profession || userOrProfession.position || '')
        : String(userOrProfession || '');
    const normalized = raw.trim().toLowerCase();
    return normalized === 'nurse' || normalized.includes('พยาบาล') || normalized.includes('registered nurse');
  }

  /**
   * ระบุโปรไฟล์บทบาททางคลินิกของผู้เรียนเพื่อปรับคำแนะนำ AI Tutor ให้ตรงหน้างาน
   */
  function resolveRoleProfile(userObj) {
    const u = userObj || {};
    const txt = (
      String(u.position || '') +
      ' ' +
      String(u.department || '') +
      ' ' +
      String(u.name || '')
    ).toLowerCase();
    if (/(tc|transplant|coordinator|รับบริจาค|ปลูกถ่าย|ประสานงาน)/.test(txt)) {
      return ROLE_ADAPTIVE_PROFILES.donor_team;
    }
    if (/(icu|er|or|วิกฤต|ฉุกเฉิน|ผ่าตัด|หอผู้ป่วย|พยาบาล|แพทย์)/.test(txt)) {
      return ROLE_ADAPTIVE_PROFILES.icu_er_or;
    }
    return ROLE_ADAPTIVE_PROFILES.general;
  }

  /**
   * ตรวจสอบว่าผู้เรียนอยู่ในกลุ่มยกเว้นชั่วโมงเรียน VDO (เทียบโอน Onsite) หรือไม่
   */
  function isStudyHoursExemptUser(userObj) {
    const u = userObj || {};
    return Boolean(
      u.studyHoursExempt ||
        u.isExemptHours ||
        u.userType === 'เทียบโอน' ||
        u.userType === 'สอบเทียบโอน Onsite' ||
        u.classificationCode === 'CREDIT_TRANSFER'
    );
  }

  /**
   * คำนวณจำนวนชั่วโมงเรียนเป้าหมายของผู้เรียน
   * กฎเหล็ก: ยกเว้นชั่วโมงเรียน VDO 100% (0 ชม.) เฉพาะกลุ่ม "เทียบโอน" (CREDIT_TRANSFER / studyHoursExempt / isExemptHours) เท่านั้น
   * แต่ทุกกลุ่มยังคงต้องผ่าน AI Skill Lab (v2027.93) ก่อนปลดล็อก Post-test
   */
  function getTargetHoursForUser(userObj, defaultHours) {
    const u = userObj || {};
    if (isStudyHoursExemptUser(u)) {
      return 0;
    }
    const hrs = Number(defaultHours || u.trainingHours || 8);
    return isNaN(hrs) || hrs <= 0 ? 8 : hrs;
  }

  /**
   * ประเมินเงื่อนไขลำดับการเรียนรู้กลางทั้งระบบ organ cloud 2.0 + AI Skill Lab v2027.93
   * - ผู้เรียนใหม่ / เรียนต่อเนื่อง: ต้องทำ Pre-test ก่อน -> เลือกทำสะสมชั่วโมง VDO หรือ AI Skill Lab ก่อนก็ได้ -> ครบทั้งคู่จึงปลดล็อก Post-test
   * - เทียบโอน Onsite: ยกเว้นชั่วโมง VDO 100% แต่บังคับผ่าน AI Skill Lab ก่อนปลดล็อก Post-test
   * - AI Skill Lab: เข้าฝึกซ้ำได้ไม่จำกัด โดยบันทึกผลครั้งล่าสุดไว้เสมอ
   */
  function evaluateLearningProgressRules(userObj, opts) {
    const u = userObj || {};
    const cfg = getResolvedConfig();
    const o = opts && typeof opts === 'object' ? opts : {};
    const minStudyPct = Number(o.minStudyPercent || (cfg.learningRules && cfg.learningRules.minStudyPercent) || 80);
    const minPostPct = Number(o.minPosttestPercent || (cfg.learningRules && cfg.learningRules.minPosttestPercent) || 80);
    const trainingHours = Number(o.trainingHours || u.trainingHours || 8);
    const requiredStudySeconds = Math.max(60, Math.round(trainingHours * 3600 * (minStudyPct / 100)));

    const isExempt = isStudyHoursExemptUser(u);
    const studySeconds = Math.max(0, Number(o.studySeconds !== undefined ? o.studySeconds : u.studySeconds || 0));
    const studyProgressPercent = isExempt
      ? 100
      : Math.min(100, Math.round((studySeconds / Math.max(1, requiredStudySeconds)) * 100));

    const preDone = Boolean(u.pretest && u.pretest !== '-');
    const hoursDone = isExempt || studyProgressPercent >= minStudyPct;
    const labDone = Boolean(u.skillLabPassed);
    const postPercent =
      typeof u.posttestPercent === 'number'
        ? u.posttestPercent
        : parsePosttestPercent(u.posttest);
    const postDone = Boolean(u.passed || u.status === 'ผ่าน' || postPercent >= minPostPct);
    const certDone = Boolean(u.certificateCode && postDone);

    const canAccumulateHours = !isExempt && preDone;
    const canEnterSkillLab = isExempt || preDone;
    const canTakePosttest = isExempt ? hoursDone && labDone : preDone && hoursDone && labDone;

    return {
      isExempt: isExempt,
      minStudyPercent: minStudyPct,
      minPosttestPercent: minPostPct,
      requiredStudySeconds: requiredStudySeconds,
      studySeconds: studySeconds,
      studyProgressPercent: studyProgressPercent,
      preDone: preDone,
      hoursDone: hoursDone,
      labDone: labDone,
      postDone: postDone,
      certDone: certDone,
      canAccumulateHours: canAccumulateHours,
      canEnterSkillLab: canEnterSkillLab,
      canTakePosttest: canTakePosttest
    };
  }

  /**
   * แปลงจำนวนวินาทีเรียนสะสมเป็นข้อความภาษาไทยอ่านง่าย
   */
  function formatStudyTime(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds || 0)));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return h + ' ชม. ' + m + ' นาที';
    if (m > 0) return m + ' นาที ' + String(s).padStart(2, '0') + ' วิ';
    return s + ' วินาที';
  }

  /**
   * แปลงวันที่ ISO เป็นรูปแบบภาษาไทยเต็ม (พ.ศ.)
   */
  function formatThaiDate(isoStr) {
    try {
      const d = isoStr ? new Date(isoStr) : new Date();
      if (isNaN(d.getTime())) return '-';
      return d.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (_) {
      return '-';
    }
  }

  // ============================================================================
  // 5. PDPA PRIVACY MASKING (PRE-OTP) & ZERO-PII EXECUTIVE TELEMETRY BUILDER
  // ============================================================================

  /**
   * ปกปิดบางส่วนของอีเมลก่อนยืนยัน OTP เพื่อคุ้มครองข้อมูลส่วนบุคคลตาม PDPA
   */
  function maskEmail(email) {
    const str = String(email || '').trim();
    const parts = str.split('@');
    if (parts.length !== 2 || !parts[0]) return '***@***';
    const local = parts[0];
    const keep = local.length <= 2 ? 1 : 2;
    return local.slice(0, keep) + '***@' + parts[1];
  }

  /**
   * ปกปิดบางส่วนของเบอร์โทรศัพท์ก่อนยืนยัน OTP ตาม PDPA
   */
  function maskPhone(phone) {
    const digits = String(phone || '').replace(/[^0-9]/g, '');
    if (digits.length < 6) return '***';
    return digits.slice(0, 3) + '-***-' + digits.slice(-4);
  }

  /**
   * แปลงชื่อสังกัด/เขตสุขภาพเป็นรหัสแผนที่ 13 เขตสุขภาพ (R1–R12, BKK, OTHER)
   */
  function resolveRegionId(department) {
    const d = String(department || '').trim();
    if (!d) return 'OTHER';
    if (
      d.includes('เขตสุขภาพที่ 13') ||
      ['กรมการแพทย์', 'สำนักการแพทย์', 'สำนักอนามัย', 'กรุงเทพมหานคร', 'รพ.ราชวิถี'].some(
        function (k) {
          return d.includes(k);
        }
      )
    ) {
      return 'BKK';
    }
    const m = d.match(/เขตสุขภาพที่\s*(\d+)/);
    if (m) {
      const num = Number(m[1]);
      if (num >= 1 && num <= 12) return 'R' + num;
    }
    return 'OTHER';
  }

  /**
   * สร้างรหัสเอกสาร Telemetry แบบไม่ระบุตัวตน (One-Way FNV-1a Hash • Zero-PII)
   */
  function buildAnonTelemetryId(seedStr) {
    const input = 'rjcloud_pdpa_salt_2027::' + String(seedStr || 'anon');
    let hash = 2166136261;
    for (let i = 0; i < input.length; i++) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return 'ANON_' + (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
  }

  // ============================================================================
  // 5B. UNIFIED LEARNER SESSION SYNC & AI SKILL LAB v2027.93 DATA BRIDGE
  // ============================================================================

  /**
   * คำนวณค่าเฉลี่ย Self-Efficacy (รองรับทั้งตัวเลข, อาเรย์ และอ็อบเจกต์คะแนนรายข้อ)
   */
  function computeSelfEfficacyAvg(val) {
    if (typeof val === 'number' && isFinite(val)) return Number(val.toFixed(2));
    let nums = [];
    if (Array.isArray(val)) {
      nums = val.map(Number).filter(function (n) {
        return isFinite(n);
      });
    } else if (val && typeof val === 'object') {
      nums = Object.keys(val)
        .map(function (k) {
          return Number(val[k]);
        })
        .filter(function (n) {
          return isFinite(n);
        });
    }
    if (nums.length === 0) return null;
    const avg =
      nums.reduce(function (acc, n) {
        return acc + n;
      }, 0) / nums.length;
    return Number(avg.toFixed(2));
  }

  /**
   * โหลดโปรไฟล์ผู้เรียนแบบซิงค์ข้ามหน้า (rjcloud_organ_state_v2027 <-> rjcloud_user_v2 / rjcloud_user)
   */
  function loadSyncedLearnerSession() {
    const pairs = [
      { store: global.localStorage, key: STORAGE_KEYS.STATE },
      { store: global.sessionStorage, key: STORAGE_KEYS.SESSION_BACKUP }
    ];
    for (let i = 0; i < pairs.length; i++) {
      try {
        if (!pairs[i].store) continue;
        const parsed = JSON.parse(pairs[i].store.getItem(pairs[i].key) || 'null');
        if (parsed && parsed.user && (parsed.user.id || parsed.user.license)) {
          const lic = String(parsed.user.license || parsed.user.id).trim().toUpperCase();
          return Object.assign({}, parsed.user, { id: parsed.user.id || lic, license: lic });
        }
      } catch (_) {}
    }
    const flatKeys = [STORAGE_KEYS.USER_V2, STORAGE_KEYS.USER_LEGACY];
    for (let j = 0; j < flatKeys.length; j++) {
      try {
        if (!global.localStorage) continue;
        const parsed = JSON.parse(global.localStorage.getItem(flatKeys[j]) || 'null');
        const candidate = parsed && parsed.user ? parsed.user : parsed;
        if (candidate && (candidate.id || candidate.license)) {
          const lic = String(candidate.license || candidate.id).trim().toUpperCase();
          return Object.assign({}, candidate, { id: candidate.id || lic, license: lic });
        }
      } catch (_) {}
    }
    return null;
  }

  /**
   * บันทึกและซิงค์โปรไฟล์ผู้เรียนลงทุกคีย์ของระบบหลักและ AI Skill Lab v2027.93 พร้อมกัน
   */
  function saveSyncedLearnerSession(userObj, gasUrl) {
    if (!userObj || (!userObj.id && !userObj.license)) return null;
    const lic = String(userObj.license || userObj.id).trim().toUpperCase();
    const normalized = Object.assign({}, userObj, { id: userObj.id || lic, license: lic });
    const wrapped = JSON.stringify({ user: normalized, savedAt: Date.now() });
    const flat = JSON.stringify(normalized);
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEYS.STATE, wrapped);
        global.localStorage.setItem(STORAGE_KEYS.USER_V2, flat);
        global.localStorage.setItem(STORAGE_KEYS.USER_LEGACY, flat);
        if (gasUrl) global.localStorage.setItem(STORAGE_KEYS.GAS_URL, String(gasUrl));
      }
    } catch (_) {}
    try {
      if (global.sessionStorage) {
        global.sessionStorage.setItem(STORAGE_KEYS.SESSION_BACKUP, wrapped);
      }
    } catch (_) {}
    return normalized;
  }

  /**
   * ล้างเซสชันผู้เรียนทุกคีย์อย่างสะอาดเมื่อออกจากระบบ (ป้องกันข้อมูลค้างบน Shared Ward PC)
   */
  function clearSyncedLearnerSession() {
    try {
      if (global.localStorage) {
        global.localStorage.removeItem(STORAGE_KEYS.STATE);
        global.localStorage.removeItem(STORAGE_KEYS.USER_V2);
        global.localStorage.removeItem(STORAGE_KEYS.USER_LEGACY);
        global.localStorage.removeItem(STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE);
      }
    } catch (_) {}
    try {
      if (global.sessionStorage) {
        global.sessionStorage.removeItem(STORAGE_KEYS.SESSION_BACKUP);
      }
    } catch (_) {}
  }

  /**
   * ผูกเลขใบอนุญาตผู้เรียนก่อนเปิดเข้าห้องฝึก AI Skill Lab (กันผลสลับคนบนเครื่องส่วนกลาง)
   */
  function markSkillLabEntryLicense(license, gasUrl) {
    const lic = String(license || '').trim().toUpperCase();
    try {
      if (global.localStorage) {
        if (lic) {
          global.localStorage.setItem(
            STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE,
            JSON.stringify({ license: lic, enteredAt: Date.now() })
          );
        }
        if (gasUrl) global.localStorage.setItem(STORAGE_KEYS.GAS_URL, String(gasUrl));
      }
    } catch (_) {}
  }

  /**
   * ซิงค์เซสชันโหมด Admin Preview ให้เปิดทดสอบ aiskilllab.html (v2027.93) ได้ทันทีโดยไม่ทับเซสชันผู้เรียนจริง
   */
  function setAdminPreviewSkillLabSession(adminProfile, gasUrl) {
    const p = adminProfile && typeof adminProfile === 'object' ? adminProfile : {};
    const cfg = getResolvedConfig();
    const previewUser = {
      id: String(p.license || p.id || 'ADMIN-PREVIEW-2027').trim().toUpperCase(),
      license: String(p.license || p.id || 'ADMIN-PREVIEW-2027').trim().toUpperCase(),
      name: p.name || 'ผู้ดูแลระบบ (Admin Preview)',
      nameEN: p.nameEN || 'Admin Preview',
      professionGroup: p.professionGroup || 'พยาบาล',
      position: p.position || 'ผู้ดูแลระบบ organ cloud 2.0',
      hospital: p.hospital || 'โรงพยาบาลราชวิถี',
      department: p.department || 'เขตสุขภาพที่ 13 (กรุงเทพมหานคร)',
      email: p.email || cfg.contactEmail,
      userType: 'Admin Preview',
      isAdminPreview: true
    };
    const flat = JSON.stringify(previewUser);
    try {
      if (global.localStorage) {
        global.localStorage.setItem(STORAGE_KEYS.USER_V2, flat);
        global.localStorage.setItem(STORAGE_KEYS.USER_LEGACY, flat);
        global.localStorage.setItem(
          STORAGE_KEYS.GAS_URL,
          String(gasUrl || cfg.gatewayUrl || cfg.appsScriptUrl)
        );
        global.localStorage.setItem(
          STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE,
          JSON.stringify({ license: previewUser.license, enteredAt: Date.now(), isAdminPreview: true })
        );
      }
    } catch (_) {}
    return previewUser;
  }

  /**
   * แปลงและตรวจความสมบูรณ์ของผลฝึก AI Skill Lab v2027.93 จาก localStorage['rjcloud_skilllab_history_v2'][0]
   */
  function normalizeSkillLabHistoryRecord(rec) {
    if (!rec || typeof rec !== 'object') return null;
    const rawScore = rec.score;
    const axisSource =
      (rawScore && typeof rawScore === 'object' && (rawScore.axes || rawScore.rubric || rawScore)) ||
      rec.axes ||
      rec.rubric ||
      rec;

    const pickNum = function () {
      for (let i = 0; i < arguments.length; i++) {
        const v = arguments[i];
        if (v !== undefined && v !== null && v !== '') {
          const n = Number(v);
          if (isFinite(n)) return Math.round(n * 100) / 100;
        }
      }
      return null;
    };

    const axes = {
      empathy: pickNum(axisSource && axisSource.empathy, rec.empathy),
      clarity: pickNum(axisSource && axisSource.clarity, rec.clarity),
      decoupling: pickNum(axisSource && axisSource.decoupling, rec.decoupling),
      ethics: pickNum(axisSource && axisSource.ethics, rec.ethics),
      autonomy: pickNum(axisSource && axisSource.autonomy, rec.autonomy)
    };

    const validAxes = Object.keys(axes)
      .map(function (k) {
        return axes[k];
      })
      .filter(function (v) {
        return typeof v === 'number' && isFinite(v);
      });

    let totalScore = pickNum(
      typeof rawScore === 'number' ? rawScore : null,
      rawScore && rawScore.total,
      rawScore && rawScore.overall,
      rawScore && rawScore.score,
      rawScore && rawScore.totalScore,
      rec.totalScore,
      rec.overallScore
    );

    if (totalScore === null && validAxes.length > 0) {
      const sum = validAxes.reduce(function (a, b) {
        return a + b;
      }, 0);
      totalScore = validAxes.every(function (v) {
        return v <= 20;
      })
        ? Math.round(sum)
        : Math.round(sum / validAxes.length);
    }
    if (totalScore !== null) {
      totalScore = Math.max(0, Math.min(100, Math.round(totalScore)));
    }

    const preSelfEfficacyAvg = computeSelfEfficacyAvg(
      rec.preSelfEfficacyAvg !== undefined
        ? rec.preSelfEfficacyAvg
        : rec.preEff !== undefined
          ? rec.preEff
          : rec.preSelfEfficacy
    );
    const postSelfEfficacyAvg = computeSelfEfficacyAvg(
      rec.postSelfEfficacyAvg !== undefined
        ? rec.postSelfEfficacyAvg
        : rec.postEff !== undefined
          ? rec.postEff
          : rec.postSelfEfficacy
    );

    const tsRaw =
      rec.timestamp !== undefined
        ? rec.timestamp
        : rec.completedAt !== undefined
          ? rec.completedAt
          : rec.savedAt || '';
    const tsKey = tsRaw ? String(tsRaw) : '';
    const tsMs = typeof tsRaw === 'number' ? tsRaw : tsRaw ? Date.parse(String(tsRaw)) : NaN;
    const decisionRaw = String(rec.decisionCode || rec.decision || '')
      .trim()
      .toUpperCase();
    const trajRaw = rec.emotionalTrajectory || rec.emotionTrajectory || rec.emotions || [];

    return {
      caseId: String(rec.caseId || 'nicha_v2027_93'),
      difficultyId: String(rec.difficultyId || 'standard'),
      lang: String(rec.lang || 'th'),
      score: totalScore,
      axes: axes,
      learnerRoleId: String(rec.learnerRoleId || '').trim(),
      learnerRoleLabel: String(rec.learnerRoleLabel || '').trim(),
      decisionCode: decisionRaw || 'THINKING',
      silenceCount: isFinite(Number(rec.silenceCount)) ? Number(rec.silenceCount) : 0,
      triggerTotal: isFinite(Number(rec.triggerTotal)) ? Number(rec.triggerTotal) : 0,
      preEff: rec.preEff !== undefined ? rec.preEff : null,
      postEff: rec.postEff !== undefined ? rec.postEff : null,
      preSelfEfficacyAvg: preSelfEfficacyAvg,
      postSelfEfficacyAvg: postSelfEfficacyAvg,
      emotionalTrajectory: Array.isArray(trajRaw) ? trajRaw.slice(0, 60) : [],
      license: String(rec.license || rec.userLicense || rec.userId || '')
        .trim()
        .toUpperCase(),
      timestamp: tsKey,
      timestampMs: isFinite(tsMs) ? tsMs : 0
    };
  }

  /**
   * อ่านผลฝึกล่าสุดจาก localStorage['rjcloud_skilllab_history_v2'][0]
   */
  function readLatestSkillLabHistory() {
    try {
      if (!global.localStorage) return null;
      const raw = JSON.parse(global.localStorage.getItem(STORAGE_KEYS.SKILLLAB_HISTORY) || '[]');
      if (!Array.isArray(raw) || raw.length === 0) return null;
      return normalizeSkillLabHistoryRecord(raw[0]);
    } catch (_) {
      return null;
    }
  }

  /**
   * ตรวจสอบว่าผลฝึก AI Skill Lab ล่าสุดเป็นของผู้เรียนที่ล็อกอินอยู่จริงหรือไม่ (ป้องกันสลับคนบน Shared Ward PC)
   */
  function isSkillLabRecordForUser(rec, userObj, isReturnFlow) {
    if (!rec || !userObj) return false;
    const curLic = String(userObj.license || userObj.id || '')
      .trim()
      .toUpperCase();
    if (!curLic) return false;
    if (rec.license) return rec.license === curLic;
    try {
      if (global.localStorage) {
        const marker = JSON.parse(
          global.localStorage.getItem(STORAGE_KEYS.SKILLLAB_ACTIVE_LICENSE) || 'null'
        );
        if (marker && marker.license) {
          if (String(marker.license).trim().toUpperCase() !== curLic) return false;
          if (rec.timestampMs && marker.enteredAt && rec.timestampMs < Number(marker.enteredAt) - 10000) {
            return false;
          }
          return true;
        }
      }
    } catch (_) {}
    if (isReturnFlow) {
      if (!rec.timestampMs) return true;
      return Math.abs(Date.now() - rec.timestampMs) <= 6 * 3600 * 1000;
    }
    return false;
  }

  /**
   * รวมผลฝึก AI Skill Lab v2027.93 ครั้งล่าสุดเข้ากับข้อมูลผู้เรียน (บันทึกครั้งล่าสุดเสมอ และไม่รีเซ็ต Post-test/ใบประกาศฯ เดิม)
   */
  function mergeLatestSkillLabIntoUser(userObj, rawOrNormalizedRec) {
    const u = userObj && typeof userObj === 'object' ? userObj : {};
    const rec =
      rawOrNormalizedRec && rawOrNormalizedRec.axes && rawOrNormalizedRec.timestampMs !== undefined
        ? rawOrNormalizedRec
        : normalizeSkillLabHistoryRecord(rawOrNormalizedRec);
    if (!rec) return u;

    const prevTs = String(u.skillLabLastTimestamp || '');
    const isNewAttempt = !rec.timestamp || rec.timestamp !== prevTs;
    const nextAttempts = isNewAttempt
      ? Number(u.skillLabAttempts || 0) + 1
      : Math.max(1, Number(u.skillLabAttempts || 1));
    const scoreNum = rec.score;
    const nextBest =
      typeof scoreNum === 'number'
        ? Math.max(Number(u.skillLabBestScore || 0), scoreNum)
        : u.skillLabBestScore !== undefined
          ? u.skillLabBestScore
          : null;

    const cleanTimestamp = rec.timestamp || new Date().toISOString();
    return Object.assign({}, u, {
      skillLabPassed: true,
      skillLabVersion: 'v2027.93',
      skillLabAttempts: nextAttempts,
      skillLabLastTimestamp: cleanTimestamp,
      skillLabLastScore: scoreNum,
      skillLabBestScore: nextBest,
      skillLabCaseId: rec.caseId,
      skillLabDifficultyId: rec.difficultyId,
      skillLabLang: rec.lang,
      skillLabAxes: rec.axes,
      skillLabLatestRadar: rec.axes,
      skillLabLearnerRoleId: rec.learnerRoleId,
      skillLabLearnerRoleLabel: rec.learnerRoleLabel,
      skillLabDecisionCode: rec.decisionCode,
      skillLabSilenceCount: rec.silenceCount,
      skillLabTriggerTotal: rec.triggerTotal,
      preSelfEfficacyAvg: rec.preSelfEfficacyAvg,
      postSelfEfficacyAvg: rec.postSelfEfficacyAvg,
      emotionalTrajectory: rec.emotionalTrajectory,
      skillLabLatest: {
        caseId: rec.caseId,
        difficultyId: rec.difficultyId,
        lang: rec.lang,
        score: scoreNum,
        axes: rec.axes,
        learnerRoleId: rec.learnerRoleId,
        learnerRoleLabel: rec.learnerRoleLabel,
        decisionCode: rec.decisionCode,
        silenceCount: rec.silenceCount,
        triggerTotal: rec.triggerTotal,
        preEff: rec.preEff,
        postEff: rec.postEff,
        preSelfEfficacyAvg: rec.preSelfEfficacyAvg,
        postSelfEfficacyAvg: rec.postSelfEfficacyAvg,
        emotionalTrajectory: rec.emotionalTrajectory,
        timestamp: cleanTimestamp
      },
      updatedAt: new Date().toISOString()
    });
  }

  /**
   * สร้างก้อนข้อมูลสถิติสำหรับ Dashboard ผู้บริหาร 13 เขต และ Admin 2.0 (Zero-PII ตัดชื่อ อีเมล เบอร์โทร เลขใบอนุญาตออก 100%)
   */
  function buildExecutiveTelemetryPayload(userObj) {
    const u = userObj || {};
    const hist = Array.isArray(u.skillLabHistory) ? u.skillLabHistory : [];
    const latestHist = hist.length > 0 ? hist[hist.length - 1] : null;
    const latestV2 = u.skillLabLatest && typeof u.skillLabLatest === 'object' ? u.skillLabLatest : null;

    let axes = null;
    if (u.skillLabAxes && typeof u.skillLabAxes === 'object') {
      axes = u.skillLabAxes;
    } else if (latestV2 && latestV2.axes && typeof latestV2.axes === 'object') {
      axes = latestV2.axes;
    }

    let radar = null;
    if (axes) {
      radar = Object.assign({}, axes);
    } else if (u.skillLabLatestRadar && typeof u.skillLabLatestRadar === 'object') {
      radar = u.skillLabLatestRadar;
    } else if (latestHist && Array.isArray(latestHist.radar) && latestHist.radar.length > 0) {
      radar = {};
      latestHist.radar.forEach(function (item) {
        if (item && item.key) radar[item.key] = Number(item.value || 0);
      });
    }

    const domains = Array.isArray(u.aiRoadmap && u.aiRoadmap.domains)
      ? u.aiRoadmap.domains.map(function (d) {
          return { id: d.id, percent: Number(d.percent || 0) };
        })
      : [];

    const lastScore =
      typeof u.skillLabLastScore === 'number'
        ? u.skillLabLastScore
        : latestV2 && typeof latestV2.score === 'number'
          ? latestV2.score
          : latestHist && typeof latestHist.score === 'number'
            ? Number(latestHist.score)
            : null;

    const bestScore =
      typeof u.skillLabBestScore === 'number'
        ? u.skillLabBestScore
        : typeof lastScore === 'number'
          ? lastScore
          : hist.length > 0
            ? Math.max.apply(
                null,
                hist.map(function (h) {
                  return Number(h.score || 0);
                })
              )
            : null;

    const evalAvg =
      typeof u.satisfactionScore === 'number' && u.satisfactionScore > 0
        ? Number(u.satisfactionScore)
        : u.evaluation && u.evaluation.ratings
          ? computeSelfEfficacyAvg(u.evaluation.ratings)
          : null;

    const preEffAvg =
      typeof u.preSelfEfficacyAvg === 'number' && u.preSelfEfficacyAvg > 0
        ? Number(u.preSelfEfficacyAvg)
        : latestV2
          ? computeSelfEfficacyAvg(latestV2.preSelfEfficacyAvg !== undefined ? latestV2.preSelfEfficacyAvg : latestV2.preEff)
          : null;

    const postEffAvg =
      typeof u.postSelfEfficacyAvg === 'number' && u.postSelfEfficacyAvg > 0
        ? Number(u.postSelfEfficacyAvg)
        : latestV2
          ? computeSelfEfficacyAvg(latestV2.postSelfEfficacyAvg !== undefined ? latestV2.postSelfEfficacyAvg : latestV2.postEff)
          : null;

    const rules = evaluateLearningProgressRules(u);
    const isPassed = Boolean(u.status === 'ผ่าน' || u.passed || rules.postDone);
    const progressVal =
      typeof u.progress === 'number' && u.progress > 0 ? Number(u.progress) : rules.studyProgressPercent;
    const hasLab = Boolean(u.skillLabPassed || latestV2 || hist.length > 0 || axes || radar);

    return {
      courseId: u.courseId || 'organ_donation_core',
      userType: u.userType || 'เรียนใหม่',
      regionId: resolveRegionId(u.department || u.region),
      professionGroup: u.professionGroup || 'บุคลากรสหวิชาชีพ',
      status: isPassed ? 'ผ่าน' : 'กำลังเรียน',
      passed: isPassed,
      progress: progressVal,
      hasLab: hasLab,
      skillLabPassed: Boolean(u.skillLabPassed || hasLab),
      skillLabVersion: u.skillLabVersion || (latestV2 || axes ? 'v2027.93' : null),
      skillLabAttempts: Number(u.skillLabAttempts || (hasLab ? 1 : 0)),
      skillLabLastScore: lastScore,
      skillLabBestScore: bestScore,
      skillLabAxes: axes,
      radar: radar,
      skillLabLearnerRoleId: u.skillLabLearnerRoleId || (latestV2 && latestV2.learnerRoleId) || null,
      skillLabLearnerRoleLabel: u.skillLabLearnerRoleLabel || (latestV2 && latestV2.learnerRoleLabel) || null,
      skillLabDecisionCode: u.skillLabDecisionCode || (latestV2 && latestV2.decisionCode) || null,
      skillLabCaseId: u.skillLabCaseId || (latestV2 && latestV2.caseId) || null,
      skillLabDifficultyId: u.skillLabDifficultyId || (latestV2 && latestV2.difficultyId) || null,
      skillLabLang: u.skillLabLang || (latestV2 && latestV2.lang) || null,
      skillLabSilenceCount:
        typeof u.skillLabSilenceCount === 'number'
          ? u.skillLabSilenceCount
          : latestV2 && typeof latestV2.silenceCount === 'number'
            ? latestV2.silenceCount
            : null,
      skillLabTriggerTotal:
        typeof u.skillLabTriggerTotal === 'number'
          ? u.skillLabTriggerTotal
          : latestV2 && typeof latestV2.triggerTotal === 'number'
            ? latestV2.triggerTotal
            : null,
      emotionalTrajectory: Array.isArray(u.emotionalTrajectory)
        ? u.emotionalTrajectory.slice(0, 60)
        : latestV2 && Array.isArray(latestV2.emotionalTrajectory)
          ? latestV2.emotionalTrajectory.slice(0, 60)
          : [],
      skillLabLastTimestamp: u.skillLabLastTimestamp || (latestV2 && latestV2.timestamp) || null,
      domains: domains,
      satisfactionScore: evalAvg,
      susScore: typeof u.susScore === 'number' && u.susScore >= 0 ? Number(u.susScore) : null,
      preSelfEfficacyAvg: preEffAvg,
      postSelfEfficacyAvg: postEffAvg,
      updatedAt: new Date().toISOString()
    };
  }

  // ============================================================================
  // 6. NATURAL THAI SPEECH POLISHER, ANTI-HISS 24kHz WAV DSP & AUDIO CACHE (v4)
  // ============================================================================
  const AUDIO_DB_NAME = 'rjcloud_lesson_audio_cache_v4';
  const AUDIO_STORE_NAME = 'clips';
  let audioDbPromise = null;

  /**
   * แปลงสัญลักษณ์และคำย่อทางการแพทย์ให้เป็นคำอ่านภาษาไทยที่เป็นธรรมชาติ ลื่นหู
   */
  function prepareNaturalThaiSpeech(rawText) {
    return String(rawText || '')
      .replace(/\[[^\]]+\]:?\s*/g, '')
      .replace(/≥/g, 'ไม่น้อยกว่า ')
      .replace(/≤/g, 'ไม่เกิน ')
      .replace(/°C/g, ' องศาเซลเซียส')
      .replace(/(\d+)\s*[–-]\s*(\d+)/g, '$1 ถึง $2')
      .replace(/GCS\s*=\s*(\d+)/gi, 'คะแนนจีซีเอสเท่ากับ $1')
      .replace(/\bODC\b/g, 'ศูนย์รับบริจาคอวัยวะสภากาชาดไทย')
      .replace(/\bTC\b/g, 'พยาบาลผู้ประสานงาน')
      .replace(/\bTBI\b/g, 'อุบัติเหตุทางศีรษะ')
      .replace(/\bDDAVP\b/g, 'ยาดีดีเอวีพี')
      .replace(/\bHLA\s*Typing\b/gi, 'การตรวจความเข้ากันได้ของเนื้อเยื่อ เอชแอลเอ')
      .replace(/\bEEG\b/g, 'การตรวจคลื่นไฟฟ้าสมอง')
      .replace(/\bECMO\b/g, 'เครื่องเอ็กโม')
      .replace(/\bICU\b/g, 'ไอซียู')
      .replace(/\bER\b/g, 'ห้องฉุกเฉิน')
      .replace(/\bOR\b/g, 'ห้องผ่าตัด')
      .replace(/\bDCD\b/g, 'การบริจาคหลังหัวใจหยุดเต้น')
      .replace(/\bB\.A\.L\.I\.\b/gi, 'หลักบาลี')
      .replace(/\bSPIKES\b/gi, 'หลักสไปค์ส')
      .replace(/\bCNEU\b/g, 'หน่วยคะแนนซีเอ็นอียู')
      .replace(/\bPDPA\b/g, 'พีดีพีเอ')
      .replace(/\bHIV\b/g, 'เอชไอวี')
      .replace(/\bNSAIDs\b/gi, 'ยาแก้ปวดกลุ่มเอ็นเสด')
      .replace(/ชม\./g, 'ชั่วโมง')
      .replace(/รพ\./g, 'โรงพยาบาล')
      .replace(/สธ\./g, 'กระทรวงสาธารณสุข')
      .replace(/\s*•\s*/g, ', ')
      .replace(/[()*"#_]/g, ' ')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  /**
   * กฎเหล็กเสียง AI สตูดิโอ 24kHz เท่านั้น: ปิดการใช้งาน window.speechSynthesis ของเบราว์เซอร์ถาวร
   * คงฟังก์ชันไว้คืนค่า null เพื่อไม่ให้โค้ดเก่าที่อาจเรียกใช้เกิด error
   */
  function pickNaturalBrowserVoice() {
    return null;
  }

  /**
   * แปลงเสียง Base64 PCM16/WAV หรือ Uint8Array จาก Gemini TTS เป็นไฟล์ WAV 24kHz สะอาด 100%
   * - หากต้นทางเป็นไฟล์ RIFF/WAVE จะอ่านเฉพาะช่วงไบต์ของก้อน 'data' (ตัด Metadata ท้ายไฟล์ทิ้ง)
   * - เสริม DSP ตัดเสียงซ่าท้ายคลิป (Anti-Hiss) + Smooth Cosine Fade-out + เติมความเงียบ 45ms
   */
  function pcm16ToWavBlob(inputAudio, sampleRate) {
    let rate = sampleRate || 24000;
    let rawBytes;

    try {
      if (inputAudio instanceof Uint8Array) {
        rawBytes = inputAudio;
      } else {
        let cleanB64 = String(inputAudio || '')
          .replace(/^data:audio\/[^;]+;base64,/, '')
          .replace(/\s+/g, '')
          .replace(/-/g, '+')
          .replace(/_/g, '/');
        while (cleanB64.length % 4 !== 0) cleanB64 += '=';
        const binaryString = global.atob(cleanB64);
        rawBytes = new Uint8Array(binaryString.length);
        for (let i = 0; i < binaryString.length; i++) {
          rawBytes[i] = binaryString.charCodeAt(i);
        }
      }
    } catch (_) {
      return new Blob([], { type: 'audio/wav' });
    }

    // หากต้นทางเป็นไฟล์บีบอัด (MP3 / OGG) ให้ส่งคืนทันทีโดยไม่แปลงเป็น PCM16
    if (
      rawBytes.length > 4 &&
      ((rawBytes[0] === 0x49 && rawBytes[1] === 0x44 && rawBytes[2] === 0x33) ||
        (rawBytes[0] === 0xff && (rawBytes[1] & 0xe0) === 0xe0))
    ) {
      return new Blob([rawBytes], { type: 'audio/mpeg' });
    }
    if (
      rawBytes.length > 4 &&
      rawBytes[0] === 0x4f &&
      rawBytes[1] === 0x67 &&
      rawBytes[2] === 0x67 &&
      rawBytes[3] === 0x53
    ) {
      return new Blob([rawBytes], { type: 'audio/ogg' });
    }

    let offsetBytes = 0;
    let byteLength = rawBytes.length;

    if (
      rawBytes.length >= 44 &&
      rawBytes[0] === 0x52 &&
      rawBytes[1] === 0x49 &&
      rawBytes[2] === 0x46 &&
      rawBytes[3] === 0x46 &&
      rawBytes[8] === 0x57 &&
      rawBytes[9] === 0x41 &&
      rawBytes[10] === 0x56 &&
      rawBytes[11] === 0x45
    ) {
      const hdrView = new DataView(rawBytes.buffer, rawBytes.byteOffset, rawBytes.byteLength);
      let pos = 12;
      let foundData = false;
      while (pos + 8 <= rawBytes.length) {
        const chunkId = String.fromCharCode(
          rawBytes[pos],
          rawBytes[pos + 1],
          rawBytes[pos + 2],
          rawBytes[pos + 3]
        );
        const chunkSize = hdrView.getUint32(pos + 4, true);
        if (chunkId === 'fmt ' && pos + 16 <= rawBytes.length) {
          const wavRate = hdrView.getUint32(pos + 12, true);
          if (wavRate >= 8000 && wavRate <= 96000) rate = wavRate;
        } else if (chunkId === 'data') {
          offsetBytes = pos + 8;
          byteLength = Math.min(chunkSize, rawBytes.length - offsetBytes);
          foundData = true;
          break;
        }
        const step = 8 + chunkSize + (chunkSize % 2);
        if (step <= 8) break;
        pos += step;
      }
      if (!foundData) {
        offsetBytes = 44;
        byteLength = Math.max(0, rawBytes.length - 44);
      }
    }

    const sampleCount = Math.floor(byteLength / 2);
    if (sampleCount <= 0) return new Blob([], { type: 'audio/wav' });

    const inView = new DataView(
      rawBytes.buffer,
      rawBytes.byteOffset + offsetBytes,
      sampleCount * 2
    );
    const samples = new Float32Array(sampleCount);
    for (let i = 0; i < sampleCount; i++) {
      samples[i] = inView.getInt16(i * 2, true) / 32768;
    }

    const frameSize = Math.max(128, Math.round(rate * 0.02));
    const numFrames = Math.floor(sampleCount / frameSize);
    const frameRms = new Float32Array(numFrames);
    const frameZcr = new Float32Array(numFrames);

    for (let f = 0; f < numFrames; f++) {
      const start = f * frameSize;
      let sumSq = 0;
      let zc = 0;
      let prev = samples[start];
      for (let j = 0; j < frameSize; j++) {
        const s = samples[start + j];
        sumSq += s * s;
        if ((s >= 0 && prev < 0) || (s < 0 && prev >= 0)) zc++;
        prev = s;
      }
      frameRms[f] = Math.sqrt(sumSq / frameSize);
      frameZcr[f] = zc / frameSize;
    }

    let endFrame = numFrames - 1;
    while (endFrame > 12) {
      const rms = frameRms[endFrame];
      const zcr = frameZcr[endFrame];
      if (rms < 0.016 || zcr > 0.22) {
        endFrame--;
      } else {
        break;
      }
    }

    const lookbackStart = Math.max(12, endFrame - Math.round(1.6 / 0.02));
    let silentRun = 0;
    for (let f = lookbackStart; f <= endFrame; f++) {
      if (frameRms[f] < 0.015) {
        silentRun++;
      } else {
        if (silentRun >= 5) {
          let tailZcrSum = 0;
          let tailCount = 0;
          for (let k = f; k <= endFrame; k++) {
            tailZcrSum += frameZcr[k];
            tailCount++;
          }
          if (tailCount > 0 && tailZcrSum / tailCount > 0.21) {
            endFrame = Math.max(12, f - silentRun - 1);
            break;
          }
        }
        silentRun = 0;
      }
    }

    const keptSamples = Math.min(
      sampleCount,
      Math.max(Math.min(sampleCount, Math.round(rate * 0.25)), (endFrame + 1) * frameSize)
    );
    const padZeroSamples = Math.round(rate * 0.045);
    const totalOutSamples = keptSamples + padZeroSamples;
    const outBytesLen = totalOutSamples * 2;

    const fadeInLen = Math.min(Math.round(rate * 0.012), Math.floor(keptSamples * 0.1));
    const fadeOutLen = Math.min(Math.round(rate * 0.075), Math.floor(keptSamples * 0.22));

    const buffer = new ArrayBuffer(44 + outBytesLen);
    const view = new DataView(buffer);
    const writeStr = function (offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + outBytesLen, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, outBytesLen, true);

    for (let i = 0; i < keptSamples; i++) {
      let s = samples[i];
      if (i < fadeInLen) {
        s *= i / fadeInLen;
      } else if (i >= keptSamples - fadeOutLen) {
        const t = (i - (keptSamples - fadeOutLen)) / fadeOutLen;
        s *= 0.5 * (1 + Math.cos(Math.PI * t));
      }
      const clamped = Math.max(-1, Math.min(1, s));
      view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
    }

    return new Blob([buffer], { type: 'audio/wav' });
  }

  /**
   * เปิดฐานข้อมูล IndexedDB สำหรับแคชเสียงบรรยายสรุปบทเรียน AI (เวอร์ชัน v4 ไร้เสียงซ่า)
   */
  function openAudioCacheDb() {
    if (audioDbPromise) return audioDbPromise;
    audioDbPromise = new Promise(function (resolve) {
      if (typeof indexedDB === 'undefined') return resolve(null);
      try {
        const req = indexedDB.open(AUDIO_DB_NAME, 1);
        req.onupgradeneeded = function () {
          const db = req.result;
          if (!db.objectStoreNames.contains(AUDIO_STORE_NAME)) {
            db.createObjectStore(AUDIO_STORE_NAME);
          }
        };
        req.onsuccess = function () {
          resolve(req.result);
        };
        req.onerror = function () {
          resolve(null);
        };
      } catch (_) {
        resolve(null);
      }
    });
    return audioDbPromise;
  }

  async function getCachedAudio(key) {
    const db = await openAudioCacheDb();
    if (!db) return null;
    return new Promise(function (resolve) {
      try {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readonly');
        const req = tx.objectStore(AUDIO_STORE_NAME).get(key);
        req.onsuccess = function () {
          resolve(req.result || null);
        };
        req.onerror = function () {
          resolve(null);
        };
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function setCachedAudio(key, blob) {
    if (!blob) return;
    const db = await openAudioCacheDb();
    if (!db) return;
    return new Promise(function (resolve) {
      try {
        const tx = db.transaction(AUDIO_STORE_NAME, 'readwrite');
        tx.objectStore(AUDIO_STORE_NAME).put(blob, key);
        tx.oncomplete = function () {
          resolve();
        };
        tx.onerror = function () {
          resolve();
        };
      } catch (_) {
        resolve();
      }
    });
  }

  // ============================================================================
  // 7. LESSON HELPERS, 24kHz STUDIO GUIDE AUDIO (DUAL-GATEWAY FAILOVER)
  // ============================================================================

  /**
   * ตัวช่วยสร้างบทสรุป 1 นาทีมาตรฐานสำหรับแต่ละบทเรียน
   */
  function buildDefaultOneMinSummary(lesson) {
    if (!lesson) return 'สรุปเนื้อหาสำคัญของบทเรียนเพื่อการประยุกต์ใช้จริงในคลินิก';
    if (lesson.oneMinSummary && String(lesson.oneMinSummary).trim()) {
      return String(lesson.oneMinSummary).trim();
    }
    const title = lesson.title || 'บทเรียนหลัก';
    const keyPoints =
      Array.isArray(lesson.keyPoints) && lesson.keyPoints.length > 0
        ? lesson.keyPoints
            .map(function (p, idx) {
              return idx + 1 + '. ' + p;
            })
            .join('\n')
        : '1. ทำความเข้าใจเกณฑ์มาตรฐานทางคลินิกและขั้นตอนปฏิบัติที่ถูกต้อง\n' +
          '2. ประสานงานทีมสหวิชาชีพและสื่อสารกับครอบครัวผู้ป่วยอย่างอ่อนโยน\n' +
          '3. บันทึกข้อมูลและตรวจสอบความถูกต้องตามระเบียบศูนย์รับบริจาคอวัยวะ';
    return 'สรุปสาระสำคัญ 1 นาที — ' + title + '\n' + keyPoints;
  }

  /**
   * ตัวช่วยแปลงลิงก์เอกสาร PDF / Google Drive ให้ฝังแสดงผลใน iframe ได้ทันที
   */
  function resolveLessonDocUrl(lesson) {
    const raw =
      (lesson && (lesson.documentUrl || lesson.docUrl || lesson.pdfUrl || lesson.url)) || '';
    if (!raw) return '';
    const trimmed = String(raw).trim();
    const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
    if (driveMatch && driveMatch[1]) {
      return 'https://drive.google.com/file/d/' + driveMatch[1] + '/preview';
    }
    return trimmed;
  }

  /**
   * ตรวจหาหมายเลขบทเรียน 1–20 จากพารามิเตอร์หรือข้อความสรุป เพื่อดึงไฟล์เสียงสำเร็จรูป ./audio/elearn-lesson-{id}-th.wav ก่อนยิง API
   */
  function detectLessonSummaryId(rawText, explicitIdOrOpts) {
    if (typeof explicitIdOrOpts === 'number' && explicitIdOrOpts >= 1 && explicitIdOrOpts <= 20) {
      return Math.floor(explicitIdOrOpts);
    }
    if (explicitIdOrOpts && typeof explicitIdOrOpts === 'object' && explicitIdOrOpts.lessonId) {
      const n = Number(explicitIdOrOpts.lessonId);
      if (n >= 1 && n <= 20) return Math.floor(n);
    }
    const text = String(rawText || '');
    const mNum = text.match(/บทที่\s*(\d{1,2})\b/);
    if (mNum) {
      const n = Number(mNum[1]);
      if (n >= 1 && n <= 20) return n;
    }
    const lessons = Array.isArray(global.INITIAL_LESSONS) ? global.INITIAL_LESSONS : [];
    for (let i = 0; i < lessons.length; i++) {
      const title = String((lessons[i] && lessons[i].title) || '').trim();
      if (title && title.length >= 6 && text.indexOf(title) !== -1) {
        return Number(lessons[i].id);
      }
    }
    return 0;
  }

  /**
   * สร้างหรือดึงไฟล์เสียง AI สตูดิโอ 24kHz เท่านั้น:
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

    // ด่านที่ 1: ดึงไฟล์เสียงสรุปบทเรียนสำเร็จรูป 1–20 จากโฟลเดอร์ ./audio/ ใน GitHub ก่อน (ฟรี 0 บาท)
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
   * อ่านค่าธีมมาตรฐาน (ค่าเริ่มต้น = ธีมสว่าง 'light' เว้นแต่ผู้ใช้กดสลับเป็น 'dark' เอง)
   */
  function resolvePreferredTheme() {
    try {
      const saved = global.localStorage && global.localStorage.getItem(UNIFIED_THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch (_) {
      return 'light';
    }
  }

  /**
   * ใช้ธีมสว่าง/มืดทันทีพร้อมซิงค์คีย์กลางทั้งระบบ organ cloud 2.0
   */
  function applyPreferredTheme(mode, persist) {
    const nextMode = mode === 'dark' ? 'dark' : 'light';
    try {
      if (global.document && global.document.documentElement) {
        global.document.documentElement.setAttribute('data-theme', nextMode);
      }
      const meta = global.document && global.document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', nextMode === 'dark' ? '#1c222b' : '#e6ebf0');
      if (persist && global.localStorage) {
        global.localStorage.setItem(UNIFIED_THEME_KEY, nextMode);
        global.localStorage.setItem('rjcloud_theme', nextMode);
      }
    } catch (_) {}
    return nextMode;
  }

  /**
   * สร้างสไตล์และองค์ประกอบม่านเปลี่ยนหน้าแบบอัลตร้าสมูทกลาง (ใช้ร่วมกันทุกหน้าใน e-Learning)
   */
  function ensureSmoothVeilDom() {
    if (!global.document || !global.document.body) return null;

    if (!global.document.getElementById('organ-cloud-smooth-transition-css')) {
      const style = global.document.createElement('style');
      style.id = 'organ-cloud-smooth-transition-css';
      style.textContent = [
        '.oc-transition-veil {',
        '  position: fixed; inset: 0; z-index: 99990;',
        '  display: flex; flex-direction: column; align-items: center; justify-content: center;',
        '  gap: 14px; padding: 24px; pointer-events: none; opacity: 0; visibility: hidden;',
        '  background: radial-gradient(ellipse 72% 58% at 50% 44%, rgba(36, 120, 112, 0.12) 0%, rgba(217, 72, 107, 0.07) 38%, rgba(230, 235, 240, 0.98) 78%), #e6ebf0;',
        '  backdrop-filter: blur(24px) saturate(140%); -webkit-backdrop-filter: blur(24px) saturate(140%);',
        '  transition: opacity 0.58s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.58s ease;',
        '}',
        'html[data-theme="dark"] .oc-transition-veil {',
        '  background: radial-gradient(ellipse 72% 58% at 50% 44%, rgba(94, 234, 212, 0.14) 0%, rgba(253, 164, 175, 0.08) 38%, rgba(28, 34, 43, 0.98) 78%), #1c222b;',
        '}',
        '.oc-transition-veil.is-active { opacity: 1; visibility: visible; pointer-events: auto; }',
        '.oc-transition-core {',
        '  display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center;',
        '  transform: translate3d(0, 10px, 0) scale(0.95); opacity: 0;',
        '  transition: transform 0.56s cubic-bezier(0.16, 1, 0.3, 1) 0.05s, opacity 0.48s ease 0.05s;',
        '}',
        '.oc-transition-veil.is-active .oc-transition-core { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }',
        '.oc-transition-orb {',
        '  width: 48px; height: 48px; border-radius: 9999px;',
        '  border: 2.5px solid rgba(36, 120, 112, 0.20); border-top-color: #247870; border-right-color: #d9486b;',
        '  box-shadow: 0 0 22px rgba(36, 120, 112, 0.20); animation: ocVeilSpin 0.86s linear infinite;',
        '}',
        'html[data-theme="dark"] .oc-transition-orb {',
        '  border-color: rgba(94, 234, 212, 0.22); border-top-color: #5eead4; border-right-color: #fda4af;',
        '  box-shadow: 0 0 24px rgba(94, 234, 212, 0.24);',
        '}',
        '.oc-transition-brand {',
        '  font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 10.5px; font-weight: 700;',
        '  letter-spacing: 0.22em; text-transform: uppercase; color: #247870;',
        '}',
        'html[data-theme="dark"] .oc-transition-brand { color: #5eead4; }',
        '.oc-transition-label {',
        '  font-family: "Prompt", "Anuphan", -apple-system, sans-serif; font-size: 14px; font-weight: 700;',
        '  color: #1f2b38; margin: 0;',
        '}',
        'html[data-theme="dark"] .oc-transition-label { color: #f4f7fb; }',
        '@keyframes ocVeilSpin { to { transform: rotate(360deg); } }'
      ].join('\n');
      global.document.head.appendChild(style);
    }

    let veil = global.document.getElementById('organCloudTransitionVeil');
    if (!veil) {
      veil = global.document.createElement('div');
      veil.id = 'organCloudTransitionVeil';
      veil.className = 'oc-transition-veil';
      veil.setAttribute('aria-live', 'polite');
      veil.setAttribute('aria-hidden', 'true');
      veil.innerHTML =
        '<div class="oc-transition-core">' +
        '  <div class="oc-transition-orb" aria-hidden="true"></div>' +
        '  <span class="oc-transition-brand">ORGAN CLOUD 2.0</span>' +
        '  <p id="organCloudTransitionLabel" class="oc-transition-label">กำลังเข้าสู่หน้าถัดไปอย่างนุ่มนวล...</p>' +
        '</div>';
      global.document.body.appendChild(veil);
    }
    return veil;
  }

  function hideSmoothVeil() {
    clearTimeout(smoothVeilTimer);
    smoothIsNavigating = false;
    const veil = global.document && global.document.getElementById('organCloudTransitionVeil');
    if (veil) {
      veil.classList.remove('is-active');
      veil.setAttribute('aria-hidden', 'true');
    }
  }

  /**
   * เปลี่ยนหน้าแบบอัลตร้าสมูทด้วยม่าน organ cloud 2.0 (ใช้ได้ทั้งลิงก์และปุ่ม React)
   */
  function navigateSmooth(targetUrl, statusText, openInNewTab) {
    if (!targetUrl) return;
    const reduced =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const veil = !reduced ? ensureSmoothVeilDom() : null;

    if (!veil || smoothIsNavigating) {
      if (openInNewTab) global.open(targetUrl, '_blank', 'noopener,noreferrer');
      else global.location.href = targetUrl;
      return;
    }

    smoothIsNavigating = true;
    const labelEl = global.document.getElementById('organCloudTransitionLabel');
    if (labelEl) {
      labelEl.textContent = statusText || 'กำลังเข้าสู่หน้าถัดไปอย่างนุ่มนวล...';
    }
    veil.classList.add('is-active');
    veil.setAttribute('aria-hidden', 'false');

    clearTimeout(smoothVeilTimer);
    smoothVeilTimer = setTimeout(function () {
      if (openInNewTab) {
        global.open(targetUrl, '_blank', 'noopener,noreferrer');
        setTimeout(hideSmoothVeil, 360);
      } else {
        global.location.href = targetUrl;
      }
    }, 520);
  }

  /**
   * ผูกตัวจับการคลิกลิงก์ข้ามหน้าและคืนสถานะเมื่อกดย้อนกลับ (pageshow) อัตโนมัติ
   */
  function initSmoothTransitions() {
    if (smoothTransitionsBound || !global.document) return;
    smoothTransitionsBound = true;

    const bindDom = function () {
      ensureSmoothVeilDom();
      hideSmoothVeil();
    };
    if (global.document.body) bindDom();
    else global.document.addEventListener('DOMContentLoaded', bindDom, { once: true });

    global.addEventListener('pageshow', hideSmoothVeil);
    global.document.addEventListener('visibilitychange', function () {
      if (!global.document.hidden && smoothIsNavigating) {
        setTimeout(hideSmoothVeil, 220);
      }
    });

    global.document.addEventListener('click', function (e) {
      const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!link || smoothIsNavigating) return;
      if (link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;
      const href = link.getAttribute('href') || '';
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('javascript:') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:')
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      e.preventDefault();
      const openBlank = link.getAttribute('target') === '_blank';
      const txt = (link.textContent || '').replace(/\s+/g, ' ').replace(/[↗→←]/g, '').trim();
      navigateSmooth(href, txt ? 'กำลังเปิด ' + txt + '...' : 'กำลังเข้าสู่หน้าถัดไปอย่างนุ่มนวล...', openBlank);
    });
  }

  /**
   * ซ่อนข้อความซ้ำ "เอกสารประกอบบทเรียนนี้" ในแถบเดียวกับปุ่ม "เปิดเอกสาร PDF" บนหน้าบทเรียนอัตโนมัติ
   * และจัดวางปุ่ม "เปิดเอกสาร PDF ↗" ให้ชิดขวาอย่างเรียบร้อย
   */
  let pdfDupCleanerBound = false;
  function cleanDuplicateLessonPdfLabel() {
    if (!global.document || !global.document.body) return;
    try {
      const candidates = global.document.querySelectorAll('div, span, p, label, strong');
      for (let i = 0; i < candidates.length; i++) {
        const el = candidates[i];
        if (!el || el.children.length > 2) continue;
        const txt = String(el.textContent || '').replace(/\s+/g, ' ').trim();
        if (txt !== 'เอกสารประกอบบทเรียนนี้') continue;
        const row = el.parentElement;
        if (!row) continue;
        const rowText = String(row.textContent || '');
        if (rowText.indexOf('เปิดเอกสาร PDF') !== -1) {
          el.style.display = 'none';
          el.setAttribute('aria-hidden', 'true');
          row.style.justifyContent = 'flex-end';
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
    cleanDuplicateLessonPdfLabel: cleanDuplicateLessonPdfLabel
  };

  global.RJCLOUD_CORE = api;
  global.RJLearningCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
