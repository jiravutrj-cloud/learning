/* ============================================================================
 * organ cloud 2.0 — e-Learning Keynote Launch, Language-First Entry & Cinema Audio
 * File: keynote-launch.js (Drop-in Production Module for learn.coerj.com)
 * Version: 2027.99-bilingual-keynote
 * Public Export: window.RJCLOUD_KEYNOTE
 * Upgrades:
 *   1. Language-First Champagne Frosted Split Capsule (ภาษาไทย | English) with
 *      Liquid-Champagne Sliding Thumb on BOTH Welcome Card & Dawn Peach Hero Stage
 *   2. Global Language Sync (?lang=th|en <-> localStorage rjcloud_lang_v2) +
 *      CustomEvent 'rjcloud:lang-change' for instant classroom localization
 *   3. Single-Language Keynote Narration (TH: 1–3 only | EN: 4–6 only) via
 *      Bit-Transparent Native OS Audio (Zero 24kHz->48kHz WebAudio Crackle/Aliasing)
 *   4. Upgraded 60 BPM Stereo Hall Reverb Cinema Score (Pure-Sine Silk Pad +
 *      Intimate Felt Piano + Vocal-Pocket EQ + Silk Auto-Ducking + Entrance Chime)
 *   5. Auto-hides floating Mentor FAB (#ocMentorFab) while on .hero-dawn-stage
 *      so RAJAVITHI HOSPITAL signature remains 100% crisp and unobstructed
 *   6. Cloudflare Worker Edge Gateway First + Apps Script Fallback + IndexedDB Cache
 * ============================================================================ */

(function (global) {
  'use strict';

  var VERSION = '2027.102-spatial-glass-keynote';
  if (global.RJCLOUD_KEYNOTE && global.RJCLOUD_KEYNOTE.version === VERSION) {
    return;
  }

  // ==========================================================================
  // 5. STYLES (VISIONOS SPATIAL GLASS + CHAMPAGNE CAPSULE + MENTOR FAB GUARD)
  // ==========================================================================
  function injectStylesOnce() {
    if (document.getElementById('rj-keynote-v102-style')) return;
    ['rj-keynote-v48-style', 'rj-keynote-v49-style', 'rj-keynote-v51-style', 'rj-keynote-v53-style', 'rj-keynote-v99-style'].forEach(function (id) {
      var old = document.getElementById(id);
      if (old) old.remove();
    });
    var st = document.createElement('style');
    st.id = 'rj-keynote-v102-style';
    st.textContent = [
      /* ซ่อนปุ่มลอยพี่เลี้ยง & ถาม AI ชั่วคราวขณะอยู่หน้าต้อนรับต้นดอกท้อ ไม่ให้บัง RAJAVITHI HOSPITAL */
      'body.rj-on-hero-launch #ocMentorFab, body.rj-on-hero-launch #ocMentorDrawer { opacity: 0 !important; pointer-events: none !important; visibility: hidden !important; }',
      '.kn-orig-enter-hidden { display: none !important; }',

      /* Top-Center VisionOS Spatial Glass Audio & Quick Language Bar */
      '#rjKeynoteDock{position:fixed;left:50%;top:calc(4.35rem + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:35;display:flex;flex-direction:column;align-items:center;gap:8px;max-width:min(94vw,580px);pointer-events:none;font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .35s ease;}',
      '#rjKeynoteDock.is-hidden{opacity:0;pointer-events:none;}',
      '#rjKeynoteDock .kn-row{display:inline-flex;align-items:center;gap:7px;pointer-events:auto;flex-wrap:wrap;justify-content:center;padding:5px 7px;border-radius:9999px;background:rgba(10,16,30,0.44);border:1px solid rgba(255,255,255,0.18);backdrop-filter:blur(22px) saturate(175%);-webkit-backdrop-filter:blur(22px) saturate(175%);box-shadow:0 14px 36px -10px rgba(4,8,20,0.56),inset 0 1px 0 rgba(255,255,255,0.22);}',
      '#rjKeynoteDock .kn-btn{display:inline-flex;align-items:center;gap:7px;min-height:36px;padding:6px 15px;border-radius:9999px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.24);color:#ffffff;text-shadow:0 1px 6px rgba(6,12,28,0.58);font-size:11.5px;font-weight:700;cursor:pointer;user-select:none;transition:transform .18s cubic-bezier(.22,1,.36,1),background .2s ease,border-color .2s ease,box-shadow .2s ease;}',
      '#rjKeynoteDock .kn-btn:hover{transform:translateY(-1px);background:rgba(255,255,255,0.20);border-color:rgba(253,230,138,0.75);}',
      '#rjKeynoteDock .kn-btn.is-on{background:linear-gradient(135deg,rgba(20,184,166,0.34),rgba(253,230,138,0.22));border-color:rgba(253,230,138,0.88);box-shadow:0 0 18px rgba(253,230,138,0.28),inset 0 1px 0 rgba(255,255,255,0.42);}',
      '.kn-eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px;}',
      '.kn-eq span{width:2.5px;height:100%;border-radius:999px;background:linear-gradient(180deg,#fde68a,#5eead4);animation:knEqBounce .68s ease-in-out infinite;transform-origin:bottom;}',
      '.kn-eq span:nth-child(2){animation-delay:.15s;}',
      '.kn-eq span:nth-child(3){animation-delay:.30s;}',
      '@keyframes knEqBounce{0%,100%{transform:scaleY(.28);}50%{transform:scaleY(1);}}',

      /* Compact Sliding TH | EN Switch in Dock */
      '.kn-mini-lang{position:relative;display:inline-grid;grid-template-columns:1fr 1fr;align-items:center;padding:3px;min-height:36px;min-width:86px;border-radius:9999px;background:rgba(10,14,26,0.58);border:1px solid rgba(253,230,138,0.46);user-select:none;}',
      '.kn-mini-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:9999px;background:linear-gradient(180deg,#fffdf8 0%,#f6e9d5 100%);box-shadow:0 4px 12px rgba(0,0,0,0.32);transform:translate3d(0%,0,0);transition:transform .44s cubic-bezier(.22,1,.36,1);pointer-events:none;z-index:1;}',
      '.kn-mini-lang[data-lang="en"] .kn-mini-thumb{transform:translate3d(100%,0,0);}',
      '.kn-mini-opt{position:relative;z-index:2;border:none;background:transparent;padding:4px 9px;font-family:"JetBrains Mono","Prompt",sans-serif;font-size:10.5px;font-weight:700;color:rgba(255,255,255,0.88);cursor:pointer;transition:color .32s ease;}',
      '.kn-mini-opt.is-active{color:#1c1917;}',

      /* Style 1: Champagne Frosted Split Capsule (Liquid-Champagne Sliding Thumb) */
      '.kn-split-wrap{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;margin:4px auto 2px;}',
      '.kn-split-hint{font-family:"JetBrains Mono","Anuphan",sans-serif;font-size:9.5px;letter-spacing:.18em;text-transform:uppercase;color:rgba(254,243,199,0.88);text-shadow:0 1px 8px rgba(8,10,18,0.82);}',
      '.kn-split-capsule{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:stretch;width:min(92vw,336px);border-radius:9999px;padding:4px;background:linear-gradient(135deg,rgba(255,250,242,0.22) 0%,rgba(26,22,36,0.52) 50%,rgba(255,244,224,0.16) 100%);backdrop-filter:blur(22px) saturate(165%);-webkit-backdrop-filter:blur(22px) saturate(165%);border:1px solid rgba(253,230,138,0.58);box-shadow:0 18px 40px -12px rgba(8,8,16,0.72),0 0 28px -4px rgba(253,230,138,0.26),inset 0 1px 0 rgba(255,255,255,0.55),inset 0 -1px 0 rgba(253,230,138,0.22);overflow:hidden;}',
      '.kn-split-capsule::after{content:"";position:absolute;inset:0;width:45%;z-index:3;background:linear-gradient(105deg,transparent 0%,rgba(255,250,230,0.26) 50%,transparent 100%);transform:translateX(-140%);animation:knLuxurySheen 5.2s cubic-bezier(.35,0,.2,1) infinite;pointer-events:none;}',
      '@keyframes knLuxurySheen{0%,24%{transform:translateX(-140%);}62%,100%{transform:translateX(340%);}}',
      '.kn-split-thumb{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:9999px;background:linear-gradient(180deg,rgba(255,253,248,0.98) 0%,rgba(248,237,220,0.94) 100%);box-shadow:0 8px 22px -4px rgba(10,8,16,0.46),0 0 22px -2px rgba(253,230,138,0.44),inset 0 1.5px 0 #ffffff,inset 0 -1px 2px rgba(180,132,62,0.18);transform:translate3d(0%,0,0);will-change:transform,box-shadow;pointer-events:none;z-index:1;transition:transform .52s cubic-bezier(.22,1,.36,1),box-shadow .42s cubic-bezier(.22,1,.36,1);}',
      '.kn-split-capsule[data-active-lang="en"] .kn-split-thumb{transform:translate3d(100%,0,0);}',
      '.kn-split-capsule.is-gliding .kn-split-thumb{box-shadow:0 10px 26px -4px rgba(10,8,16,0.56),0 0 32px 2px rgba(254,240,138,0.62),inset 0 1.5px 0 #ffffff;}',
      '.kn-split-divider{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);height:26px;width:1px;z-index:0;pointer-events:none;background:linear-gradient(180deg,transparent 0%,rgba(253,230,138,0.60) 50%,transparent 100%);transition:opacity .28s ease;}',
      '.kn-split-capsule.is-gliding .kn-split-divider{opacity:0.10;}',
      '.kn-split-btn{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:54px;padding:8px 14px;border:none;border-radius:9999px;background:transparent;color:rgba(255,255,255,0.94);cursor:pointer;touch-action:manipulation;font-family:"Prompt","Anuphan",sans-serif;transition:color .40s cubic-bezier(.22,1,.36,1),transform .30s cubic-bezier(.22,1,.36,1);}',
      '.kn-split-btn:hover:not(.is-selected){color:#fffbeb;}',
      '.kn-split-btn:active{transform:scale(0.965);}',
      '.kn-split-btn.is-selected{color:#1c1917 !important;transform:scale(1.015);}',
      '.kn-split-main{font-size:15px;font-weight:700;line-height:1.2;color:inherit;}',
      '.kn-split-sub{font-size:9.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.78;font-family:"JetBrains Mono","Anuphan",sans-serif;font-weight:600;transition:color .40s ease,opacity .36s ease;}',
      '.kn-split-btn.is-selected .kn-split-sub{color:#854d0e !important;opacity:.98;}',

      /* Welcome Card Overlay with Champagne Split Capsule */
      '#rjKeynoteWelcomeOverlay{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(ellipse 85% 75% at 50% 45%,rgba(14,22,44,0.56) 0%,rgba(8,13,28,0.80) 100%);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-family:"Prompt","Anuphan",-apple-system,sans-serif;transition:opacity .46s cubic-bezier(.22,1,.36,1),transform .46s cubic-bezier(.22,1,.36,1);}',
      '#rjKeynoteWelcomeOverlay.is-leaving{opacity:0;transform:scale(1.03);pointer-events:none;}',
      '#rjKeynoteWelcomeCard{position:relative;width:min(92vw,470px);border-radius:32px;padding:30px 24px 26px;text-align:center;color:#ffffff;user-select:none;background:linear-gradient(155deg,rgba(255,255,255,0.18) 0%,rgba(255,244,248,0.10) 48%,rgba(16,24,48,0.54) 100%);border:1px solid rgba(253,230,138,0.44);backdrop-filter:blur(26px) saturate(185%);-webkit-backdrop-filter:blur(26px) saturate(185%);box-shadow:0 32px 80px -20px rgba(4,8,24,0.78),inset 0 1px 1px rgba(255,255,255,0.52);}',
      '#rjKeynoteWelcomeCard .kw-word{font-size:clamp(44px,9vw,60px);font-weight:500;line-height:1;letter-spacing:-0.025em;margin:8px 0 6px;background:linear-gradient(100deg,#ffffff 0%,#fffbeb 32%,#fde68a 58%,#fbcfe8 82%,#ffffff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 20px rgba(8,12,32,0.55));}',
      '#rjKeynoteWelcomeCard .kw-skip{position:absolute;top:14px;right:16px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);border-radius:9999px;color:rgba(255,255,255,0.86);font-size:11px;font-weight:600;padding:4px 12px;cursor:pointer;}',
      '#rjKeynoteWelcomeCard .kw-skip:hover{background:rgba(255,255,255,0.24);color:#ffffff;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function syncHudUi() {
    var isEn = currentLang === 'en';
    if (btnVoiceEl) {
      var active = voicePlaying || voiceLoading;
      btnVoiceEl.classList.toggle('is-on', active);
      btnVoiceEl.innerHTML = active
        ? '<span class="kn-eq" aria-hidden="true"><span></span><span></span><span></span></span><span>' +
            (isEn ? 'Stop AI Voice' : 'หยุดเสียง AI') + '</span>'
        : '<span>🔊</span><span>' +
            (isEn ? 'Listen Keynote (EN)' : 'ฟังแนะนำ e-Learning (ไทย)') + '</span>';
    }
    if (btnMusicEl) {
      btnMusicEl.classList.toggle('is-on', musicOn);
      btnMusicEl.textContent = musicOn
        ? (isEn ? '♪ Dawn Score: On' : '♪ เพลงอรุณรุ่ง: เปิด')
        : (isEn ? '♪ Dawn Score: Off' : '♪ เพลงอรุณรุ่ง: ปิด');
    }
  }

  function buildChampagneSplitCapsule(id, activeLang, subTH, subEN, onChoose) {
    var cap = document.createElement('div');
    cap.id = id;
    cap.className = 'kn-split-capsule';
    cap.setAttribute('data-active-lang', activeLang);
    cap.setAttribute('role', 'group');
    cap.setAttribute('aria-label', 'เลือกภาษาไทยหรืออังกฤษ');

    cap.innerHTML =
      '<span class="kn-split-thumb" aria-hidden="true"></span>' +
      '<span class="kn-split-divider" aria-hidden="true"></span>' +
      '<button type="button" data-enter-lang="th" class="kn-split-btn' + (activeLang === 'th' ? ' is-selected' : '') + '">' +
        '<span class="kn-split-main">ภาษาไทย</span>' +
        '<span class="kn-split-sub">' + subTH + '</span>' +
      '</button>' +
      '<button type="button" data-enter-lang="en" class="kn-split-btn' + (activeLang === 'en' ? ' is-selected' : '') + '">' +
        '<span class="kn-split-main">English</span>' +
        '<span class="kn-split-sub">' + subEN + '</span>' +
      '</button>';

    cap.querySelectorAll('.kn-split-btn').forEach(function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var chosen = btn.getAttribute('data-enter-lang') === 'en' ? 'en' : 'th';
        onChoose(chosen, cap);
      });
    });
    return cap;
  }

  /**
   * แปลงปุ่ม "เข้าสู่ระบบ" เดิมบน .hero-dawn-stage เป็นปุ่มกระจกแชมเปญคู่ (ภาษาไทย | English)
   * โดยซ่อนปุ่ม React เดิมไว้ไม่ให้เกิดปัญหา DOM Reconciliation และสั่งคลิกต่อให้อัตโนมัติหลังเลือกภาษา
   */
  function upgradeHeroEnterButton(heroStage) {
    if (!heroStage) return;
    // หากหน้า index.html มีปุ่มกระจกแชมเปญคู่ (.hero-lang-capsule) ในตัวแล้ว ไม่ต้องสร้างซ้อน
    if (heroStage.querySelector('.hero-lang-capsule')) {
      syncHeroStageCopy(currentLang);
      return;
    }
    if (heroLangCapsuleEl && heroStage.contains(heroLangCapsuleEl)) {
      syncHeroStageCopy(currentLang);
      return;
    }

    var buttons = heroStage.querySelectorAll('button');
    var targetBtn = null;
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      if (!b || b.closest('#rjKeynoteHeroLangCapsule')) continue;
      var txt = String(b.textContent || '').trim();
      if (txt === 'เข้าสู่ระบบ' || txt === 'Sign In' || txt === 'Enter System' || txt.indexOf('เข้าสู่ระบบ') !== -1) {
        targetBtn = b;
        break;
      }
    }
    if (!targetBtn || !targetBtn.parentNode) return;

    origEnterBtnRef = targetBtn;
    targetBtn.classList.add('kn-orig-enter-hidden');

    var wrap = document.createElement('div');
    wrap.className = 'kn-split-wrap';
    wrap.innerHTML = '<div class="kn-split-hint">SELECT LANGUAGE • เลือกภาษาเพื่อเข้าสู่ระบบ</div>';

    var capsule = buildChampagneSplitCapsule(
      'rjKeynoteHeroLangCapsule',
      currentLang,
      'เข้าสู่ระบบ',
      'Sign In',
      function (chosenLang, capEl) {
        var changed = chosenLang !== currentLang;
        playSpatialChime(chosenLang === 'en');
        capEl.setAttribute('data-active-lang', chosenLang);
        if (changed) {
          capEl.classList.add('is-gliding');
          clearTimeout(glideTimerHero);
          glideTimerHero = setTimeout(function () { capEl.classList.remove('is-gliding'); }, 480);
        }
        setLanguage(chosenLang, { syncVoice: false });

        // หน่วงจังหวะเลื่อนแถบแก้วแชมเปญให้สวยงามแล้วเข้าสู่ระบบทันที
        setTimeout(function () {
          stopAll();
          if (origEnterBtnRef && typeof origEnterBtnRef.click === 'function') {
            origEnterBtnRef.click();
          }
        }, changed ? 290 : 120);
      }
    );

    heroLangCapsuleEl = capsule;
    wrap.appendChild(capsule);
    targetBtn.parentNode.insertBefore(wrap, targetBtn.nextSibling);
    syncHeroStageCopy(currentLang);
  }

  function dismissWelcomeCard(shouldPlayAudio, chosenLang) {
    if (welcomeDismissed) return;
    var nextLang = (chosenLang === 'en' || chosenLang === 'th') ? chosenLang : currentLang;
    welcomeDismissed = true;
    if (dockEl) dockEl.classList.remove('is-hidden');

    setLanguage(nextLang, { syncVoice: false });

    if (shouldPlayAudio) {
      unlockNativeVoiceEl();
      playSpatialChime(nextLang === 'en');
      startKeynoteNarration(nextLang);
    }

    if (welcomeOverlayEl) {
      var el = welcomeOverlayEl;
      welcomeOverlayEl = null;
      el.classList.add('is-leaving');
      setTimeout(function () {
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }, 480);
    }
  }

  function mountWelcomeCardOverlay() {
    if (welcomeDismissed || welcomeOverlayEl) return;
    welcomeOverlayEl = document.createElement('div');
    welcomeOverlayEl.id = 'rjKeynoteWelcomeOverlay';
    welcomeOverlayEl.setAttribute('role', 'dialog');
    welcomeOverlayEl.setAttribute('aria-modal', 'true');
    welcomeOverlayEl.setAttribute('aria-label', 'ต้อนรับสู่ e-Learning organ cloud 2.0');

    var card = document.createElement('div');
    card.id = 'rjKeynoteWelcomeCard';
    card.innerHTML =
      '<button type="button" class="kw-skip" id="rjKeynoteSkipBtn">ข้าม (ปิดเสียง)</button>' +
      '<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:9999px;background:rgba(255,255,255,0.14);border:1px solid rgba(255,255,255,0.28);font-family:JetBrains Mono,monospace;font-size:10px;letter-spacing:.08em;color:#fef3c7;">' +
        '<span style="width:7px;height:7px;border-radius:9999px;background:#6ee7b7;box-shadow:0 0 8px #6ee7b7;"></span>' +
        '<span>ORGAN CLOUD 2.0 • E-LEARNING</span>' +
      '</div>' +
      '<div style="font-size:38px;margin-top:12px;filter:drop-shadow(0 4px 14px rgba(251,182,206,0.65));">🌸</div>' +
      '<div class="kw-word">welcome</div>' +
      '<p style="margin:4px 0 0;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:#fef3c7;font-weight:600;">RAJAVITHI HOSPITAL • STANDARD 2027</p>' +
      '<p style="margin:6px 0 16px;font-size:13px;color:rgba(255,255,255,0.92);line-height:1.5;">ระบบอีเลิร์นนิงการรับบริจาคและปลูกถ่ายอวัยวะ<br/>1 Donor Saves 8 Lives • เลือกภาษาเพื่อเริ่มต้น</p>' +
      '<div id="rjWelcomeCapsuleMount" style="display:flex;justify-content:center;"></div>';

    var skipBtn = card.querySelector('#rjKeynoteSkipBtn');
    if (skipBtn) {
      skipBtn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        dismissWelcomeCard(false, currentLang);
      });
    }

    var capMount = card.querySelector('#rjWelcomeCapsuleMount');
    if (capMount) {
      var welcomeCapsule = buildChampagneSplitCapsule(
        'rjWelcomeLangCapsule',
        currentLang,
        'เสียง AI ไทย',
        'English Audio',
        function (chosenLang, capEl) {
          var changed = chosenLang !== currentLang;
          capEl.setAttribute('data-active-lang', chosenLang);
          if (changed) {
            capEl.classList.add('is-gliding');
            clearTimeout(glideTimerWelcome);
            glideTimerWelcome = setTimeout(function () { capEl.classList.remove('is-gliding'); }, 450);
          }
          capEl.querySelectorAll('.kn-split-btn').forEach(function (b) {
            b.classList.toggle('is-selected', b.getAttribute('data-enter-lang') === chosenLang);
          });
          setTimeout(function () {
            dismissWelcomeCard(true, chosenLang);
          }, changed ? 240 : 40);
        }
      );
      capMount.appendChild(welcomeCapsule);
    }

    welcomeOverlayEl.appendChild(card);
    document.body.appendChild(welcomeOverlayEl);

    // Pre-warm both TH and EN opening keynote segments quietly
    resolveSegmentBlobUrl(KEYNOTE_SEGMENTS_BY_LANG.th[0]).catch(function () {});
    resolveSegmentBlobUrl(KEYNOTE_SEGMENTS_BY_LANG.en[0]).catch(function () {});
  }

  function mountDockIfNeeded() {
    var heroStage = document.querySelector('.hero-dawn-stage');
    if (!heroStage) {
      if (document.body) document.body.classList.remove('rj-on-hero-launch');
      heroLangCapsuleEl = null;
      origEnterBtnRef = null;
      if (welcomeOverlayEl) {
        welcomeOverlayEl.remove();
        welcomeOverlayEl = null;
      }
      if (dockEl) {
        stopAll();
        dockEl.remove();
        dockEl = null;
      }
      return;
    }

    injectStylesOnce();
    if (document.body) document.body.classList.add('rj-on-hero-launch');
    upgradeHeroEnterButton(heroStage);

    if (dockEl && document.body.contains(dockEl)) return;

    dockEl = document.createElement('div');
    dockEl.id = 'rjKeynoteDock';
    if (!welcomeDismissed) dockEl.classList.add('is-hidden');
    dockEl.setAttribute('aria-label', 'ตัวควบคุมเสียงบรรยาย AI เพลงบรรเลง และภาษา');

    var row = document.createElement('div');
    row.className = 'kn-row';

    btnVoiceEl = document.createElement('button');
    btnVoiceEl.type = 'button';
    btnVoiceEl.className = 'kn-btn';
    btnVoiceEl.addEventListener('click', function () {
      if (voicePlaying || voiceLoading) stopVoice();
      else startKeynoteNarration(currentLang);
    });

    btnMusicEl = document.createElement('button');
    btnMusicEl.type = 'button';
    btnMusicEl.className = 'kn-btn';
    btnMusicEl.addEventListener('click', function () {
      if (musicOn) stopMusic();
      else startMusic();
    });

    dockLangSwitchEl = document.createElement('div');
    dockLangSwitchEl.className = 'kn-mini-lang';
    dockLangSwitchEl.setAttribute('data-lang', currentLang);
    dockLangSwitchEl.setAttribute('role', 'group');
    dockLangSwitchEl.setAttribute('aria-label', 'สลับภาษาไทยหรืออังกฤษ');
    dockLangSwitchEl.innerHTML =
      '<span class="kn-mini-thumb" aria-hidden="true"></span>' +
      '<button type="button" data-kn-lang="th" class="kn-mini-opt' + (currentLang === 'th' ? ' is-active' : '') + '">TH</button>' +
      '<button type="button" data-kn-lang="en" class="kn-mini-opt' + (currentLang === 'en' ? ' is-active' : '') + '">EN</button>';
    dockLangSwitchEl.querySelectorAll('[data-kn-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextL = btn.getAttribute('data-kn-lang');
        if (nextL === currentLang) return;
        playSpatialChime(nextL === 'en');
        setLanguage(nextL, { syncVoice: true });
      });
    });

    row.appendChild(btnVoiceEl);
    row.appendChild(btnMusicEl);
    row.appendChild(dockLangSwitchEl);
    dockEl.appendChild(row);
    document.body.appendChild(dockEl);
    syncHudUi();

    // หากข้ามมาจาก Portal พร้อม ?lang= ให้ข้าม Welcome Overlay ซ้ำซ้อนและเข้าหน้าต้นดอกท้อได้เลย
    var cameFromPortal = false;
    try {
      var p = new URLSearchParams(global.location.search);
      cameFromPortal = Boolean(p.get('lang'));
    } catch (_) {}

    if (!welcomeDismissed) {
      if (cameFromPortal) {
        welcomeDismissed = true;
        if (dockEl) dockEl.classList.remove('is-hidden');
        resolveSegmentBlobUrl((KEYNOTE_SEGMENTS_BY_LANG[currentLang] || KEYNOTE_SEGMENTS_BY_LANG.th)[0]).catch(function () {});
      } else {
        mountWelcomeCardOverlay();
      }
    }
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAll();
  });

  var obsTimer = null;
  function scheduleStageCheck() {
    clearTimeout(obsTimer);
    obsTimer = setTimeout(mountDockIfNeeded, 110);
  }

  function bootKeynoteModule() {
    mountDockIfNeeded();
    if (typeof MutationObserver !== 'undefined' && document.body) {
      var mo = new MutationObserver(scheduleStageCheck);
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootKeynoteModule);
  } else {
    bootKeynoteModule();
  }

  global.RJCLOUD_KEYNOTE = {
    version: VERSION,
    segments: ALL_KEYNOTE_SEGMENTS,
    segmentsByLang: KEYNOTE_SEGMENTS_BY_LANG,
    getLang: function () { return currentLang; },
    setLang: function (lang) { setLanguage(lang, { syncVoice: true }); },
    start: startKeynoteNarration,
    stop: stopAll,
    stopVoice: stopVoice,
    startMusic: startMusic,
    stopMusic: stopMusic
  };
})(typeof window !== 'undefined' ? window : globalThis);
