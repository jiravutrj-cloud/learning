// ... existing code ...
  var VERSION = '2027.112-ai-master-ultra-audio';
  if (global.RJCLOUD_KEYNOTE && global.RJCLOUD_KEYNOTE.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 1. CONFIGURATION, BILINGUAL KEYNOTE SCRIPT & GLOBAL LANGUAGE SYNC
  // ==========================================================================
  var AUDIO_BASE_DIR = './audio/';
  var AUDIO_VER = '2027112';
// ... existing code ...
  var KEYNOTE_SEGMENTS_BY_LANG = {
    th: [
      {
        id: 'kn_1',
        lang: 'th',
        file: 'keynote-1.wav',
        gapAfterMs: 260,
        text: 'ยินดีต้อนรับบุคลากรทางการแพทย์ทุกท่าน สู่สถาบันเรียนรู้ออนไลน์ ออร์แกน คลาวด์ สองจุดศูนย์ โดยศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถีค่ะ พื้นที่เรียนรู้ครบห้าขั้นตอน ตั้งแต่แบบทดสอบก่อนเรียน ยี่สิบบทเรียนคลินิก ระบบเทียบโอนชั่วโมงอบรมออนไซต์ จนถึงแบบทดสอบหลังเรียน และใบประกาศนียบัตรดิจิทัลพร้อมคิวอาร์โค้ดสองภาษาค่ะ'
      },
      {
        id: 'kn_2',
        lang: 'th',
        file: 'keynote-2.wav',
        gapAfterMs: 260,
        text: 'และขอแนะนำผู้ช่วยส่วนตัวคนใหม่ล่าสุด พี่เลี้ยง เอไอ มาสเตอร์ อัลตรา อาจารย์พี่เลี้ยงคลินิกอัจฉริยะ ที่จะจดจำความก้าวหน้าและอยู่เคียงข้างท่านตลอดสิบขั้นตอนจนเรียนจบหลักสูตรค่ะ เพียงแตะปุ่ม พี่เลี้ยง เอไอ มุมล่างซ้าย ท่านสามารถพิมพ์หรือกดไมค์พูดถามได้ทุกข้อสงสัยจากเนื้อหาจริงทั้งยี่สิบบทเรียน พร้อมวิเคราะห์จุดอ่อนเฉพาะบุคคล พาวาร์ปเปิดบทเรียนสำคัญได้ทันที และมีโหมดติวข้อสอบด่วน แฟลช ควิซ ช่วยเตรียมความพร้อมให้ท่านสอบผ่านเกณฑ์แปดสิบเปอร์เซ็นต์อย่างมั่นใจค่ะ'
      },
      {
        id: 'kn_3',
        lang: 'th',
        file: 'keynote-3.wav',
        gapAfterMs: 0,
        text: 'พร้อมสัมผัสห้องฝึกสื่อสารสามมิติ เอไอ สกิล แล็บ กรณีศึกษาคุณฌิชา ขับเคลื่อนด้วย เอไอ เบรน หกจุดศูนย์ อัลติเมท เพราะหนึ่งชีวิตของผู้ให้ สามารถต่อลมหายใจให้ผู้รับได้ถึงแปดชีวิต ขอเชิญเริ่มต้นการเรียนรู้ได้เลยค่ะ ขอบคุณค่ะ'
      }
    ],
    en: [
      {
        id: 'kn_4',
        lang: 'en',
        file: 'keynote-4-en.wav',
        gapAfterMs: 260,
        text: 'Welcome, healthcare professionals, to the Organ Cloud 2.0 e-Learning Academy by the Center of Excellence in Organ Transplantation at Rajavithi Hospital, offering a streamlined five-step clinical pathway across twenty modules and QR-verified bilingual digital certificates.'
      },
      {
        id: 'kn_5',
        lang: 'en',
        file: 'keynote-5-en.wav',
        gapAfterMs: 260,
        text: 'Meet your new personal clinical mentor, AI Master Ultra, built to remember your progress and guide you across all ten stages through graduation. Simply tap AI Master at the bottom left to type or speak any clinical question grounded in all twenty modules, receive personalized weakness coaching, jump straight to key lessons, and practice with Flash Quizzes to pass your Post-test with confidence.'
      },
      {
        id: 'kn_6',
        lang: 'en',
        file: 'keynote-6-en.wav',
        gapAfterMs: 0,
        text: 'And experience our interactive 3D AI Skill Lab powered by AI Brain 6.0 Ultimate. Because one donor can save up to eight lives, welcome aboard. Thank you.'
      }
    ]
  };
// ... existing code ...
    // Auto-collapse cleanly when tapping anywhere outside the top pill
    document.addEventListener('click', function (ev) {
      if (!dockCollapsed && dockEl && ev.target && !dockEl.contains(ev.target)) {
        dockCollapsed = true;
        syncHudUi();
      }
    });
  }

  // ==========================================================================
  // 7. BOOTSTRAP & PUBLIC API EXPORT
  // ==========================================================================
// ... existing code ...
