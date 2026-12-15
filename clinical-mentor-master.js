// ... existing code ...
(function (global) {
  'use strict';

  var VERSION = '2027.195-ai-master-ultra-7.0-vita-lumina-director';
  if (global.RJCLOUD_MENTOR_MASTER && global.RJCLOUD_MENTOR_MASTER.version === VERSION) {
    return;
  }
// ... existing code ...
  function isWebsiteHostContext() {
    try {
      var path = String(global.location.pathname || '').toLowerCase();
      return path.indexOf('website.html') !== -1 || Boolean(document.getElementById('anatomy3DHost'));
    } catch (_) { return false; }
  }
// ... existing code ...
  function detectAgenticCommand(rawText, lang, ctx, mem) {
    var q = String(rawText || '').trim();
    var low = q.toLowerCase();
    var isEn = lang === 'en';

    // 0. Spatial 3D Anatomy Director 7.0 Commands (Two-Way Control with Vita-Lumina 7.0)
    if (isWebsiteHostContext() || state.anatomyCtx) {
      var detectOrganId = function (txt) {
        if (/(หัวใจ|heart)/i.test(txt)) return 'heart';
        if (/(ปอด|lung)/i.test(txt)) return 'lungs';
        if (/(ตับอ่อน|pancreas)/i.test(txt)) return 'pancreas';
        if (/(ตับ|liver)/i.test(txt)) return 'liver';
        if (/(ไต|kidney|renal)/i.test(txt)) return 'kidneys';
        if (/(ลำไส้|intestine)/i.test(txt)) return 'intestine';
        if (/(กระจกตา|ดวงตา|ตา|cornea)/i.test(txt)) return 'corneas';
        if (/(ลิ้นหัวใจ|กระดูก|เนื้อเยื่อ|tissue|valve)/i.test(txt)) return 'tissues';
        return null;
      };
      var hitOrgan = detectOrganId(low);

      // 0.1 4-Stage Organ Journey Story Mode ("1 Donor = 8 Lives")
      if (/(สตอรี่|story\s*(mode|4)?|4\s*ขั้น|สี่ขั้น|organ\s*journey|เล่นเรื่องราว|1\s*ผู้ให้\s*8\s*ชีวิต)/i.test(low)) {
        return {
          tool: 'anatomy_3d',
          cmd: 'directorPreset',
          val: { storyStage: 0, storyAutoPlay: true, callouts: true },
          banner: isEn ? '✨ Vita-Lumina 7.0: 4-Stage Organ Journey Story Active' : '✨ เปิดสตอรี่ 4 ขั้น (“1 ผู้ให้ = 8 ชีวิต”) บน Vita-Lumina 7.0 แล้วค่ะ',
          reply: isEn
            ? 'Launched the 4-Stage Organ Journey Story (Living 37°C → Cold 4°C → Explode 8 → Reperfuse 37°C) with automatic playback!'
            : 'เปิดโหมดสตอรี่ 4 ขั้นตอน (“มีชีวิต 37°C → ถนอม 4°C → แยก 8 อวัยวะ → ปลูกถ่ายคืนชีพ 37°C”) พร้อมเล่นอัตโนมัติให้เรียบร้อยค่ะ'
        };
      }

      // 0.2 Interactive MRI Cross-Section Slicer (Axial / Coronal + Optional Organ Focus)
      if (/(ผ่า\s*mri|ผ่าดู|ภาพตัดขวาง|ตัดขวาง|ผ่าแนวตั้ง|mri\s*slice|cross[\s-]*section|axial\s*slice|coronal\s*slice)/i.test(low)) {
        var sliceAxis = /(แนวตั้ง|coronal)/i.test(low) ? 'coronal' : 'axial';
        var slicePreset = { sliceMode: sliceAxis, callouts: true };
        if (hitOrgan) {
          slicePreset.organId = hitOrgan;
          slicePreset.solo = true;
        }
        return {
          tool: 'anatomy_3d',
          cmd: 'directorPreset',
          val: slicePreset,
          banner: isEn ? ('🔪 Vita-Lumina 7.0: MRI ' + sliceAxis.toUpperCase() + ' Slicer Active') : ('🔪 เปิดระนาบผ่า MRI (' + (sliceAxis === 'coronal' ? 'แนวตั้ง Z' : 'แนวขวาง Y') + ') แล้วค่ะ'),
          reply: isEn
            ? 'Activated the MRI cross-section slicer on the 3D stage. Drag the Liquid Glass slider to inspect internal structures!'
            : 'เปิดโหมดผ่าตัดขวาง MRI บนหุ่น 3 มิติให้แล้วค่ะ สามารถเลื่อนแถบสไลเดอร์เพื่อดูโครงสร้างภายในได้อย่างละเอียดเลยค่ะ'
        };
      }

      // 0.3 Explode 8 Organs / Re-Assemble
      if (/(แยก\s*8|แยกแปด|กระจายอวัยวะ|explode\s*8?|ประกอบกลับ|รวมกลับ|assemble)/i.test(low)) {
        var wantAssemble = /(ประกอบกลับ|รวมกลับ|assemble)/i.test(low);
        return {
          tool: 'anatomy_3d',
          cmd: 'directorPreset',
          val: wantAssemble ? { explode: 0, solo: false } : { explode: 1, organId: null, solo: false },
          banner: wantAssemble
            ? (isEn ? '✨ Vita-Lumina 7.0: Organs Assembled' : '✨ รวมอวัยวะทั้ง 8 กลับเข้าตำแหน่งเดิมแล้วค่ะ')
            : (isEn ? '💥 Vita-Lumina 7.0: Explode 8 Organs Active' : '💥 แยกกระจายทั้ง 8 อวัยวะ (Explode 8) ให้ชมชัดเจนแล้วค่ะ'),
          reply: wantAssemble
            ? (isEn ? 'Re-assembled all 8 organs back into anatomical position.' : 'ประกอบอวัยวะทั้ง 8 กลับสู่ตำแหน่งกายวิภาคเดิมเรียบร้อยค่ะ')
            : (isEn ? 'Expanded all 8 organs into Exploded View—illustrating how 1 deceased donor can save up to 8 lives!' : 'แยกกระจายอวัยวะทั้ง 8 ชิ้นออกให้ชมชัดๆ แล้วค่ะ สะท้อนภาพว่า 1 ผู้บริจาคช่วยต่อชีวิตใหม่ได้สูงสุดถึง 8 ชีวิตค่ะ')
        };
      }

      // 0.4 Cold Chain 4°C Preservation <-> Warm 37°C Reperfusion Wave
      if (/(แช่เย็น|แช่\s*4|4\s*องศา|โหมดเย็น|cold\s*4|cryo|คืนชีพ|ปล่อยเลือดอุ่น|37\s*องศา|reperfus)/i.test(low)) {
        var wantReperf = /(คืนชีพ|ปล่อยเลือดอุ่น|37\s*องศา|reperfus)/i.test(low);
        return {
          tool: 'anatomy_3d',
          cmd: 'setThermalMode',
          val: wantReperf ? 'reperfuse' : 'cold',
          banner: wantReperf
            ? (isEn ? '🔥 Vita-Lumina 7.0: 37°C Reperfusion Wave Triggered' : '🔥 ปล่อยคลื่นเลือดอุ่นคืนชีพ 37°C (Reperfusion) แล้วค่ะ')
            : (isEn ? '❄️ Vita-Lumina 7.0: Cold Chain 2–4°C Mode Active' : '❄️ เปิดโหมดถนอมอวัยวะ Cold Chain 2–4°C แล้วค่ะ'),
          reply: wantReperf
            ? (isEn ? 'Triggered the warm 37°C reperfusion wave—watch metabolic vitality and pulsation return across the organs!' : 'ปล่อยคลื่นเลือดอุ่นคืนชีพ 37°C แล้วค่ะ สังเกตจังหวะการเต้นและอนุภาคไหลเวียนที่กลับมาทำงานเต็มที่นะคะ')
            : (isEn ? 'Switched to Cold Chain 2–4°C preservation mode—slowing organ metabolism during the CIT golden window [MOD:14].' : 'สลับเข้าโหมดถนอมอวัยวะ Cold Chain 2–4°C เพื่อชะลอเมตาบอลิซึมระหว่างช่วงเวลาทอง CIT แล้วค่ะ [MOD:14]')
        };
      }

      // 0.5 Transplant View & Split-Liver Couinaud Plane
      if (/(แบ่งตับ|แบ่งกลีบตับ|split[\s-]*liver|couinaud|ปลูกถ่ายไต|แอ่งเชิงกราน|โหมดปลูกถ่าย|transplant\s*view|tx\s*view)/i.test(low)) {
        var isSplitLiver = /(แบ่งตับ|แบ่งกลีบตับ|split[\s-]*liver|couinaud)/i.test(low);
        var txPreset = isSplitLiver
          ? { organId: 'liver', solo: true, transplantView: true, callouts: true }
          : { organId: hitOrgan || 'kidneys', solo: false, transplantView: true, callouts: true };
        return {
          tool: 'anatomy_3d',
          cmd: 'directorPreset',
          val: txPreset,
          banner: isSplitLiver
            ? (isEn ? '🏥 Vita-Lumina 7.0: Split-Liver Couinaud Plane' : '🏥 เปิดแนวแบ่งกลีบตับ Couinaud (Split-Liver) แล้วค่ะ')
            : (isEn ? '🏥 Vita-Lumina 7.0: Heterotopic Transplant View' : '🏥 เปิดโหมดแสดงตำแหน่งปลูกถ่ายอวัยวะ (Transplant View) แล้วค่ะ'),
          reply: isSplitLiver
            ? (isEn ? 'Highlighted the Couinaud Split-Liver plane (Lobes II–III for pediatric, IV–VIII for adult recipient)—1 liver saving 2 lives!' : 'เปิดเส้นแนวแบ่งกลีบตับ Couinaud ให้เรียบร้อยค่ะ กลีบซ้าย (II–III) ช่วยเด็กและกลีบขวา (IV–VIII) ช่วยผู้ใหญ่ รวมช่วยได้ถึง 2 ชีวิตค่ะ')
            : (isEn ? 'Activated Transplant View showing the heterotopic kidney graft placed in the right iliac fossa with vascular anastomosis.' : 'เปิดโหมด Transplant View แสดงตำแหน่งไตปลูกถ่ายที่แอ่งเชิงกรานขวาพร้อมจุดต่อหลอดเลือดเรียบร้อยค่ะ')
        };
      }

      if (/(หมุน.*หลัง|ดูด้านหลัง|มุมด้านหลัง|rotate\s*back|back\s*view|posterior)/i.test(low)) {
        return {
          tool: 'anatomy_3d', cmd: 'rotateBack', val: true,
          banner: isEn ? '🔄 3D Anatomy: Rotated to Posterior View' : '🔄 สั่งหุ่น 3 มิติหมุนไปด้านหลังแล้วค่ะ',
          reply: isEn ? 'Rotated the 3D body to the posterior view so you can clearly inspect both kidneys, adrenal glands, and ureters.' : 'หมุนหุ่น Anatomy 3D ไปด้านหลังให้เรียบร้อยค่ะ จะเห็นตำแหน่งไตคู่ ต่อมหมวกไต และท่อไตชัดเจนเลยค่ะ'
        };
      }
      if (/(แยกเดี่ยว|ดูอวัยวะเดี่ยว|solo\s*mode|isolate)/i.test(low)) {
        return {
          tool: 'anatomy_3d', cmd: 'setSolo', val: { solo: true, organId: hitOrgan },
          banner: isEn ? '🔬 3D Anatomy: Isolated Solo View' : '🔬 สั่งแยกอวัยวะเดี่ยวบนหุ่น 3 มิติแล้วค่ะ',
          reply: isEn ? 'Switched 3D Anatomy into Solo Isolation mode for close-up inspection.' : 'เปิดโหมดแยกอวัยวะเดี่ยวบนหุ่น 3 มิติให้เรียบร้อยค่ะ หมุนซูมดูรายละเอียดได้รอบทิศทางเลยค่ะ'
        };
      }
      if (/(รวม\s*8|ดูทั้งหมด|รีเซ็ตมุม|reset\s*view|all\s*organs)/i.test(low)) {
        return {
          tool: 'anatomy_3d', cmd: 'resetView', val: true,
          banner: isEn ? '✨ 3D Anatomy: Reset to All 8 Organs' : '✨ รีเซ็ตหุ่น 3 มิติกลับสู่มุมรวมทั้ง 8 อวัยวะค่ะ',
          reply: isEn ? 'Reset the 3D Anatomy Observatory back to the full 8-organ view.' : 'รีเซ็ตมุมกล้องและแสดงรวมทั้ง 8 อวัยวะให้เรียบร้อยค่ะ'
        };
      }
      if (/(โหมดพีช|แสงพีช|peach\s*mood|โหมด\s*mri|วงแหวน\s*mri)/i.test(low)) {
        var isPeach = /(พีช|peach)/i.test(low);
        return {
          tool: 'anatomy_3d', cmd: isPeach ? 'setMood' : 'setScan', val: isPeach ? 'peach' : true,
          banner: isPeach ? '🌸 3D Dome: Peach Horizon Lighting' : '◎ 3D Dome: MRI Scan Ring Active',
          reply: isEn ? 'Updated the 3D Anatomy lighting and visualization mode.' : 'ปรับแสงและโหมดแสดงผลในหอสังเกตการณ์ 3 มิติให้เรียบร้อยค่ะ'
        };
      }
      if (hitOrgan && /(ดู|โฟกัส|ซูม|เปิดดู|หมุนไปที่|show|focus|zoom|inspect)/i.test(low)) {
        return {
          tool: 'anatomy_3d',
          cmd: 'directorPreset',
          val: { organId: hitOrgan, alignCamera: true, callouts: true },
          banner: isEn ? ('🫀 Vita-Lumina 7.0: Focused on ' + hitOrgan.toUpperCase()) : ('🫀 โฟกัสกล้อง 3 มิติไปที่อวัยวะที่เลือกแล้วค่ะ'),
          reply: isEn ? ('Focused the 3D Observatory on the ' + hitOrgan + ' with smart clinical callouts active.') : ('ซูมและโฟกัสหุ่น 3 มิติพร้อมเปิดป้ายชี้รายละเอียดให้เรียบร้อยค่ะ แตะที่ป้ายชี้หรือถามต่อได้เลยนะคะ')
        };
      }
    }
// ... existing code ...
  function executeAgenticTool(cmd, ctx) {
    if (!cmd) return;
    state.lastAgentBanner = cmd.banner || '';
    if (cmd.tool === 'anatomy_3d') {
      if (cmd.cmd === 'setSolo' && cmd.val && cmd.val.organId) {
        sendAnatomyCommand('directorPreset', { organId: cmd.val.organId, solo: true, callouts: true });
      } else {
        sendAnatomyCommand(cmd.cmd, cmd.val);
      }
      return;
    }
// ... existing code ...
    var jsonSpec = 'TRUE JSON MULTI-TOOL ORCHESTRATOR: Return ONLY valid JSON: {"reply":"...","tools":[{"name":"openBedsideTab|openLesson|launchIrtQuiz|fillBedsideCalc|openSbarDrill|controlAnatomy3D","args":{}}],"followUpChips":["short suggestion 1","short suggestion 2"]}. For controlAnatomy3D use args {"command":"directorPreset|selectOrgan|rotateBack|resetView|setSolo|setMood|setExplode|setSliceMode|setThermalMode|setTransplantView|setStoryStage","value":{"organId":"heart|lungs|liver|kidneys|pancreas|intestine|corneas|tissues","solo":true,"explode":0,"sliceMode":"off|axial|coronal","thermalMode":"living|cold|reperfuse","transplantView":false,"storyStage":0,"callouts":true}} (or a primitive string/boolean for single commands). Always provide 2 short followUpChips in target language.';
// ... existing code ...
          } else if (tc.name === 'controlAnatomy3D' && args.command) {
            sendAnatomyCommand(String(args.command), args.value);
            state.lastAgentBanner = isEn ? ('🫀 Vita-Lumina 7.0 Action: ' + args.command) : ('🫀 สั่งควบคุม Vita-Lumina 3D 7.0: ' + args.command);
          } else if (tc.name === 'launchIrtQuiz') {
// ... existing code ...
    var anatomyCardHtml = '';
    if (isWebsiteHostContext() || state.anatomyCtx) {
      var orgName = state.anatomyCtx ? (isEn ? state.anatomyCtx.organEN : state.anatomyCtx.organTH) : (isEn ? 'All 8 Organs' : 'รวมทั้ง 8 อวัยวะ');
      anatomyCardHtml =
        '<div class="rjm-card" style="display:flex;flex-direction:column;gap:7px;border-color:rgba(15,118,110,0.32);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
            '<span style="font-size:10.5px;font-weight:700;color:#0f766e;">🫀 VITA-LUMINA 7.0 CO-PILOT</span>' +
            '<span style="font-family:monospace;font-size:10px;opacity:0.8;">' + escapeHtml(orgName) + '</span>' +
          '</div>' +
          '<div class="rjm-chips">' +
            '<button type="button" data-rjm-3d="toggleStory:true" class="rjm-chip" style="border-color:rgba(2,132,199,0.36);color:#0284c7;">✨ ' + (isEn ? 'Story 4' : 'สตอรี่ 4 ขั้น') + '</button>' +
            '<button type="button" data-rjm-3d="setExplode:1" class="rjm-chip">💥 ' + (isEn ? 'Explode 8' : 'แยก 8') + '</button>' +
            '<button type="button" data-rjm-3d="setSliceMode:axial" class="rjm-chip">🔪 ' + (isEn ? 'MRI Slice' : 'ผ่า MRI') + '</button>' +
            '<button type="button" data-rjm-3d="setThermalMode:cold" class="rjm-chip">❄️ 4°C</button>' +
            '<button type="button" data-rjm-3d="setThermalMode:reperfuse" class="rjm-chip">🔥 37°C</button>' +
            '<button type="button" data-rjm-3d="setTransplantView:true" class="rjm-chip">🏥 ' + (isEn ? 'Tx View' : 'ปลูกถ่าย') + '</button>' +
            '<button type="button" data-rjm-3d="rotateBack:true" class="rjm-chip">🔄 ' + (isEn ? 'Back' : 'ด้านหลัง') + '</button>' +
            '<button type="button" data-rjm-3d="resetView:true" class="rjm-chip">↺ ' + (isEn ? 'Reset' : 'รีเซ็ต') + '</button>' +
          '</div>' +
        '</div>';
    }
// ... existing code ...
    modalEl.querySelectorAll('[data-rjm-3d]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = String(btn.getAttribute('data-rjm-3d') || '').split(':');
        if (!parts[0]) return;
        var rawVal = parts[1];
        var parsedVal = rawVal === 'true' ? true : (rawVal === 'false' ? false : (/^-?\d+(?:\.\d+)?$/.test(rawVal || '') ? Number(rawVal) : rawVal));
        sendAnatomyCommand(parts[0], parsedVal);
      });
    });
// ... existing code ...
    /* Pillar 1 (7.0): Listen to live 3D organ selection from website.html */
    global.addEventListener('rjcloud:anatomy-context', function (ev) {
      var d = (ev && ev.detail) || null;
      state.anatomyCtx = d && d.organId ? d : null;
      if (state.open) renderModalContent();
    });

    /* Standalone Smart Callout -> Ask AI listener (skipped if website-anatomy-v7-bridge handles it) */
    global.addEventListener('rjcloud:anatomy-callout-ask', function (ev) {
      if (global.RJCLOUD_WEBSITE_V7_BRIDGE) return;
      var payload = (ev && ev.detail) || null;
      if (!payload) return;
      var isEnCall = (payload.lang || getLang()) === 'en';
      var lbl = isEnCall ? (payload.labelEN || payload.labelTH) : (payload.labelTH || payload.labelEN);
      if (!lbl) return;
      var qTxt = isEnCall
        ? ('Please explain "' + lbl + '" in organ donation and transplantation.')
        : ('ช่วยอธิบายเรื่อง "' + lbl + '" และความสำคัญต่อการบริจาคและปลูกถ่ายอวัยวะค่ะ');
      askQuestionProgrammatically(qTxt);
    });
  }

  function askQuestionProgrammatically(questionText) {
    var q = String(questionText || '').trim();
    if (!q) return;
    openModal('mentor');
    setTimeout(function () {
      var inp = document.getElementById('rjmChatInput');
      var form = document.getElementById('rjmChatForm');
      if (inp && form) {
        inp.value = q;
        form.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    }, 220);
  }

  global.RJCLOUD_MENTOR_MASTER = {
    version: VERSION,
    open: openModal,
    close: closeModal,
    ask: askQuestionProgrammatically,
    openBedside: function () { state.persona = 'clinician'; openModal('bedside'); },
// ... existing code ...
