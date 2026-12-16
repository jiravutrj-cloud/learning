/**
 * ============================================================================
 * © 2026–2027 ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี กรมการแพทย์
 * Copyright © 2026–2027 Center of Excellence in Organ Transplantation, Rajavithi Hospital.
 * All Rights Reserved.
 *
 * Project: organ cloud 2.0 — Admin Mission Control (learn.coerj.com/admin.html)
 * File   : admin-tabs.js (Modular Set Admin — File 4/5 • v2027.243)
 * Export : window.RJCLOUD_ADMIN_TABS
 * Role   : Zero-Build Pure JS React UI Primitives, Sparkle Theme Switch,
 *          Parabolic ARC Light-Jump Dock, Scroll Aurora Physics, and
 *          Admin Tabs 4–7 (Cert/CNEU Studio, Live Broadcast, Cloud/1-Read,
 *          and 404-Free Live Multi-Page Inspector).
 * ============================================================================
 */
(function (global) {
  'use strict';

  var VERSION = '2027.243-admin-tabs';

  function H() { return global.RJCLOUD_ADMIN_HELPERS || {}; }

  // ==========================================================================
  // 1. SCROLL-REACTIVE 3D AURORA PHYSICS & DIRECTIONAL GLASS SHEEN
  // ==========================================================================
  function attachScrollAuroraPhysics() {
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return function () {};
    }
    var orbJade = document.getElementById('scrollOrbJade');
    var orbGold = document.getElementById('scrollOrbGold');
    var orbSky = document.getElementById('scrollOrbSky');
    var kineticWave = document.getElementById('scrollKineticWave');
    var progressBeam = document.getElementById('scrollProgressBeam');
    var rootStyle = document.documentElement.style;
    var isTouch = Boolean(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);

    var pointerCleanups = [];
    if (!isTouch) {
      Array.prototype.slice.call(document.querySelectorAll('.spatial-card')).forEach(function (card) {
        var onMove = function (ev) {
          var r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          card.style.setProperty('--mx', (((ev.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          card.style.setProperty('--my', (((ev.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        };
        card.addEventListener('pointermove', onMove, { passive: true });
        pointerCleanups.push(function () { card.removeEventListener('pointermove', onMove); });
      });
    }

    var lastY = global.scrollY || 0, smoothY = lastY, velocity = 0, smoothVel = 0, energy = 0, rafId = 0;

    function tick() {
      rafId = 0;
      var curY = global.scrollY || 0;
      var maxScroll = Math.max(1, document.documentElement.scrollHeight - global.innerHeight);
      var progress = Math.max(0, Math.min(1, curY / maxScroll));
      var delta = curY - lastY;
      lastY = curY;
      velocity = velocity * 0.78 + delta * 0.55;
      smoothY += (curY - smoothY) * 0.14;
      smoothVel += (velocity - smoothVel) * 0.18;

      var normEnergy = Math.min(1, Math.min(60, Math.abs(smoothVel)) / 26);
      energy += (normEnergy - energy) * 0.14;
      var dir = smoothVel >= 0 ? 1 : -1;

      rootStyle.setProperty('--scroll-p', progress.toFixed(4));
      rootStyle.setProperty('--scroll-vel', smoothVel.toFixed(2));
      rootStyle.setProperty('--scroll-energy', energy.toFixed(3));
      rootStyle.setProperty('--scroll-dir', String(dir));
      if (progressBeam) progressBeam.style.width = (progress * 100).toFixed(2) + '%';

      var pShift = progress * 140;
      if (orbJade) {
        orbJade.style.transform = 'translate3d(' + (Math.sin(progress * Math.PI * 1.8) * 70 + smoothVel * 0.6).toFixed(1) + 'px,' + (pShift * 0.78 - smoothVel * 1.1).toFixed(1) + 'px,0) scale(' + (1 + energy * 0.10).toFixed(3) + ')';
        orbJade.style.opacity = (0.56 + energy * 0.22).toFixed(2);
      }
      if (orbGold) {
        orbGold.style.transform = 'translate3d(' + (-Math.sin(progress * Math.PI * 1.5) * 66 - smoothVel * 0.65).toFixed(1) + 'px,' + (-pShift * 0.58 + smoothVel * 1.2).toFixed(1) + 'px,0) scale(' + (1 + energy * 0.12).toFixed(3) + ')';
        orbGold.style.opacity = (0.52 + energy * 0.22).toFixed(2);
      }
      if (orbSky) {
        orbSky.style.transform = 'translate3d(' + (Math.cos(progress * Math.PI * 2.0) * 84 + smoothVel * 0.45).toFixed(1) + 'px,' + (-pShift * 0.48 - smoothVel * 0.95).toFixed(1) + 'px,0) scale(' + (1 + energy * 0.12).toFixed(3) + ')';
      }
      if (kineticWave) {
        kineticWave.style.transform = 'translate3d(0,' + ((progress - 0.5) * 320 + smoothVel * 2.0).toFixed(1) + 'px,0) scaleY(' + (0.85 + energy * 0.55).toFixed(3) + ')';
        kineticWave.style.opacity = (energy * 0.40).toFixed(3);
      }

      var vh = global.innerHeight || 800;
      var activeCards = document.querySelectorAll('.spatial-card');
      for (var i = 0; i < activeCards.length; i++) {
        var card = activeCards[i];
        var rect = card.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        var ratio = (vh - rect.top) / (vh + rect.height);
        var sheenPct = Math.max(0, Math.min(100, ratio * 110 - 5 + smoothVel * 0.35));
        card.style.setProperty('--sheen-pos', sheenPct.toFixed(1) + '%');
        card.style.setProperty('--sheen-o', (0.14 + energy * 0.40).toFixed(2));
        card.style.setProperty('--rim-top', (dir > 0 ? (0.12 + energy * 0.36) : (0.06 + energy * 0.10)).toFixed(2));
        card.style.setProperty('--rim-bot', (dir < 0 ? (0.12 + energy * 0.38) : (0.05 + energy * 0.10)).toFixed(2));
      }

      if (Math.abs(curY - smoothY) > 0.35 || Math.abs(smoothVel) > 0.12 || energy > 0.015) {
        rafId = requestAnimationFrame(tick);
      } else {
        velocity = 0; smoothVel = 0; energy = 0;
        rootStyle.setProperty('--scroll-energy', '0');
        if (kineticWave) kineticWave.style.opacity = '0';
      }
    }

    var wake = function () { if (!rafId) rafId = requestAnimationFrame(tick); };
    global.addEventListener('scroll', wake, { passive: true });
    global.addEventListener('resize', wake, { passive: true });
    wake();

    return function () {
      if (rafId) cancelAnimationFrame(rafId);
      global.removeEventListener('scroll', wake);
      global.removeEventListener('resize', wake);
      pointerCleanups.forEach(function (fn) { fn(); });
    };
  }

  // ==========================================================================
  // 2. REACT COMPONENT FACTORY (ZERO-BUILD PURE JS • NO BABEL REQUIRED)
  // ==========================================================================
  function createComponents(React, LucideIcons) {
    var h = React.createElement;
    var useState = React.useState;
    var useEffect = React.useEffect;
    var useRef = React.useRef;
    var useMemo = React.useMemo;

    // 2.1 Error Boundary
    class AdminErrorBoundary extends React.Component {
      constructor(props) { super(props); this.state = { hasError: false, err: null }; }
      static getDerivedStateFromError(err) { return { hasError: true, err: err }; }
      render() {
        if (this.state.hasError) {
          return h('div', { className: 'min-h-dvh flex items-center justify-center p-6 bg-[var(--neu-bg)] text-primary-adaptive' },
            h('div', { className: 'spatial-card max-w-md w-full rounded-[28px] p-6 text-center space-y-4' },
              h('h2', { className: 'font-display font-bold text-lg text-rose-adaptive' }, 'พบข้อผิดพลาดในระบบหลังบ้าน'),
              h('p', { className: 'text-xs font-mono neu-inset text-secondary-adaptive p-3 overflow-auto' }, String((this.state.err && this.state.err.message) || this.state.err)),
              h('button', { type: 'button', onClick: function () { global.location.reload(); }, className: 'rjc2-pill-btn touch-target w-full py-3 rounded-full font-display font-bold text-sm' }, 'โหลดหน้าใหม่')
            )
          );
        }
        return this.props.children;
      }
    }

    // 2.2 Lucide Icon Wrapper
    function Icon(props) {
      var Comp = (LucideIcons && (LucideIcons[props.name] || LucideIcons.ShieldCheck || LucideIcons.Activity)) || null;
      return Comp ? h(Comp, { size: props.size || 18, className: props.className || '' }) : null;
    }

    // 2.3 Sparkle Sun-Moon Theme Switch
    function ThemeToggleButton(props) {
      var btnRef = useRef(null);
      var isDark = props.theme === 'dark';

      function handleToggleWithSparkle() {
        var nextDark = !isDark;
        if (props.onToggle) props.onToggle();
        var btnEl = btnRef.current;
        if (!btnEl) return;
        var layer = btnEl.querySelector('.sw-spark-layer');
        if (!layer) return;
        var rect = btnEl.getBoundingClientRect();
        var originX = nextDark ? (rect.height * 0.5) : (rect.width - rect.height * 0.5);
        var originY = rect.height * 0.5;
        var palette = nextDark ? ['#e0e7ff', '#a5b4fc', '#7dd3fc', '#ffffff'] : ['#fef08a', '#fbbf24', '#fb923c', '#ffffff'];
        for (var i = 0; i < 11; i++) {
          var dot = document.createElement('span');
          dot.className = 'sw-spark-dot';
          var angle = (Math.PI * 2 * i) / 11 + (Math.random() - 0.5) * 0.45;
          var dist = 22 + Math.random() * 22;
          var size = 2.8 + Math.random() * 2.4;
          var col = palette[i % palette.length];
          dot.style.left = originX + 'px';
          dot.style.top = originY + 'px';
          dot.style.width = size.toFixed(1) + 'px';
          dot.style.height = size.toFixed(1) + 'px';
          dot.style.background = col;
          dot.style.boxShadow = '0 0 8px ' + col;
          dot.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(1) + 'px');
          dot.style.setProperty('--ty', (Math.sin(angle) * dist).toFixed(1) + 'px');
          dot.style.setProperty('--dur', (0.46 + Math.random() * 0.30).toFixed(2) + 's');
          layer.appendChild(dot);
          (function (d) { setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 850); })(dot);
        }
      }

      return h('button', {
        ref: btnRef, type: 'button', onClick: handleToggleWithSparkle,
        'aria-label': 'สลับโหมดมืดหรือสว่าง', 'aria-pressed': isDark ? 'true' : 'false', className: 'sparkle-switch'
      },
        h('span', { className: 'sw-aura', 'aria-hidden': 'true' }),
        h('span', { className: 'sw-thumb', 'aria-hidden': 'true' },
          h('span', { className: 'sw-icon-sun' },
            h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2.1', strokeLinecap: 'round', strokeLinejoin: 'round' },
              h('circle', { cx: 12, cy: 12, r: 4 }),
              h('path', { d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' })
            )
          ),
          h('span', { className: 'sw-icon-moon' },
            h('svg', { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'currentColor' },
              h('path', { d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z' })
            )
          )
        ),
        h('span', { className: 'sw-spark-layer', 'aria-hidden': 'true' })
      );
    }

    // 2.4 Floating Liquid Glass Parabolic ARC Light-Jump Dock (7 Admin Tabs)
    function AdminArcDock(props) {
      var navItems = props.navItems || [];
      var wrapRef = useRef(null), dockRef = useRef(null), ringRef = useRef(null);
      var rippleRef = useRef(null), orbRef = useRef(null), haloRef = useRef(null), coreRef = useRef(null);
      var onSelectRef = useRef(props.onSelectTab);
      onSelectRef.current = props.onSelectTab;

      var ARC_PALETTE = useMemo(function () {
        return [
          { color: '#2dd4bf', coneTop: 'rgba(45, 212, 191, 0.50)', coneMid: 'rgba(45, 212, 191, 0.22)', ring: 'rgba(94, 234, 212, 0.80)' },
          { color: '#38bdf8', coneTop: 'rgba(56, 189, 248, 0.52)', coneMid: 'rgba(56, 189, 248, 0.22)', ring: 'rgba(125, 211, 252, 0.82)' },
          { color: '#fbbf24', coneTop: 'rgba(251, 191, 36, 0.52)', coneMid: 'rgba(251, 191, 36, 0.22)', ring: 'rgba(253, 230, 138, 0.86)' },
          { color: '#fb7185', coneTop: 'rgba(251, 113, 133, 0.52)', coneMid: 'rgba(251, 113, 133, 0.22)', ring: 'rgba(253, 164, 175, 0.84)' },
          { color: '#f43f5e', coneTop: 'rgba(244, 63, 94, 0.54)',  coneMid: 'rgba(244, 63, 94, 0.22)',  ring: 'rgba(251, 113, 133, 0.86)' },
          { color: '#a78bfa', coneTop: 'rgba(167, 139, 250, 0.54)', coneMid: 'rgba(167, 139, 250, 0.22)', ring: 'rgba(196, 181, 253, 0.86)' },
          { color: '#34d399', coneTop: 'rgba(52, 211, 153, 0.52)', coneMid: 'rgba(52, 211, 153, 0.22)', ring: 'rgba(110, 231, 183, 0.84)' }
        ];
      }, []);

      var tabIdx = Math.max(0, navItems.findIndex(function (it) { return it.id === props.activeTab; }));
      var activeIdxRef = useRef(tabIdx);
      var visState = useState(tabIdx);
      var visualIdx = visState[0], setVisualIdx = visState[1];

      useEffect(function () {
        var wrap = wrapRef.current, dock = dockRef.current, ring = ringRef.current;
        var orb = orbRef.current, halo = haloRef.current, core = coreRef.current, ripple = rippleRef.current;
        if (!wrap || !dock || !ring) return;

        var tabs = Array.prototype.slice.call(dock.querySelectorAll('.admin-arc-btn'));
        var SVG_TOP_OFFSET = 105;
        var curX = 0, baseY = 23, isDown = false, isDrag = false, pId = null, downX = 0, dragX = 0, dragRaf = 0, flightRaf = 0;

        function getCenter(idx) {
          var btn = tabs[idx];
          if (!btn) return { x: 36, y: 23 };
          var dr = dock.getBoundingClientRect();
          var ico = btn.querySelector('.arc-ico') || btn;
          var ir = ico.getBoundingClientRect();
          return { x: ir.left - dr.left + ir.width * 0.5, y: ir.top - dr.top + ir.height * 0.5 };
        }
        function applyColors(idx) {
          var it = ARC_PALETTE[idx % ARC_PALETTE.length] || ARC_PALETTE[0];
          wrap.style.setProperty('--arc-color', it.color);
          wrap.style.setProperty('--arc-cone-top', it.coneTop);
          wrap.style.setProperty('--arc-cone-mid', it.coneMid);
          wrap.style.setProperty('--arc-ring', it.ring);
        }
        function placeRing(x, y) {
          curX = x; baseY = y;
          ring.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0)';
        }
        function pulseRipple() {
          if (!ripple) return;
          ripple.classList.remove('is-pulsing');
          void ripple.offsetWidth;
          ripple.classList.add('is-pulsing');
        }
        function clearFlight() {
          if (flightRaf) { cancelAnimationFrame(flightRaf); flightRaf = 0; }
          if (orb) orb.style.opacity = '0';
          if (halo) halo.setAttribute('opacity', '0');
          if (core) core.setAttribute('opacity', '0');
          ring.classList.remove('is-in-flight');
        }
        function launchJump(fromIdx, toIdx, triggerAction) {
          clearFlight();
          var fromPt = getCenter(fromIdx), toPt = getCenter(toIdx);
          var hops = Math.abs(toIdx - fromIdx);
          if (hops === 0) {
            placeRing(toPt.x, toPt.y); pulseRipple();
            if (triggerAction && onSelectRef.current && navItems[toIdx]) onSelectRef.current(navItems[toIdx].id);
            return;
          }
          applyColors(toIdx);
          ring.classList.add('is-in-flight');
          var sx = fromPt.x, ex = toPt.x, y0 = fromPt.y, mx = (sx + ex) * 0.5;
          var cy = y0 - (30 + Math.min(4, hops) * 14) * 2;
          var d = 'M ' + sx.toFixed(1) + ' ' + (y0 + SVG_TOP_OFFSET).toFixed(1) + ' Q ' + mx.toFixed(1) + ' ' + (cy + SVG_TOP_OFFSET).toFixed(1) + ' ' + ex.toFixed(1) + ' ' + (y0 + SVG_TOP_OFFSET).toFixed(1);
          halo.setAttribute('d', d); core.setAttribute('d', d);
          var totalLen = Math.abs(ex - sx) * 1.4;
          try { totalLen = core.getTotalLength(); } catch (_) {}
          var tailLen = Math.max(30, totalLen * 0.44);
          halo.style.strokeDasharray = tailLen.toFixed(1) + ' ' + (totalLen + tailLen).toFixed(1);
          core.style.strokeDasharray = (tailLen * 0.82).toFixed(1) + ' ' + (totalLen + tailLen).toFixed(1);
          var dur = 320 + Math.min(5, hops) * 42, t0 = performance.now(), swapped = false;

          function step(now) {
            var rawT = Math.min(1, (now - t0) / dur);
            var t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
            var inv = 1 - t;
            var px = inv * inv * sx + 2 * inv * t * mx + t * t * ex;
            var py = inv * inv * y0 + 2 * inv * t * cy + t * t * y0;
            var dx = 2 * inv * (mx - sx) + 2 * t * (ex - mx);
            var dy = 2 * inv * (cy - y0) + 2 * t * (y0 - cy);
            var ang = Math.atan2(dy, dx) * (180 / Math.PI);
            var st = 1 + Math.sin(rawT * Math.PI) * 0.40;
            var al = rawT < 0.08 ? rawT / 0.08 : (rawT > 0.88 ? (1 - rawT) / 0.12 : 1);
            orb.style.opacity = al.toFixed(3);
            orb.style.transform = 'translate3d(' + px.toFixed(2) + 'px,' + py.toFixed(2) + 'px,0) rotate(' + ang.toFixed(1) + 'deg) scale(' + st.toFixed(3) + ',' + (1 / Math.sqrt(st)).toFixed(3) + ')';
            var dashOff = tailLen - t * (totalLen + tailLen * 0.45);
            var tOp = Math.sin(rawT * Math.PI);
            halo.style.strokeDashoffset = dashOff.toFixed(1);
            core.style.strokeDashoffset = (dashOff - tailLen * 0.12).toFixed(1);
            halo.setAttribute('opacity', (tOp * 0.72).toFixed(3));
            core.setAttribute('opacity', (tOp * 0.92).toFixed(3));
            if (!swapped && rawT >= 0.55) {
              swapped = true; activeIdxRef.current = toIdx; setVisualIdx(toIdx); placeRing(ex, y0);
            }
            if (rawT < 1) { flightRaf = requestAnimationFrame(step); }
            else {
              flightRaf = 0; orb.style.opacity = '0'; halo.setAttribute('opacity', '0'); core.setAttribute('opacity', '0');
              placeRing(ex, y0); ring.classList.remove('is-in-flight');
              if (!swapped) { activeIdxRef.current = toIdx; setVisualIdx(toIdx); }
              pulseRipple();
              if (triggerAction && onSelectRef.current && navItems[toIdx]) onSelectRef.current(navItems[toIdx].id);
            }
          }
          flightRaf = requestAnimationFrame(step);
        }
        function nearestTab(clientX) {
          var dr = dock.getBoundingClientRect(), x = clientX - dr.left, best = 0, bestD = Infinity;
          for (var i = 0; i < tabs.length; i++) {
            var d = Math.abs(x - getCenter(i).x);
            if (d < bestD) { bestD = d; best = i; }
          }
          return best;
        }
        function dragTick() {
          dragRaf = 0; curX += (dragX - curX) * 0.34; placeRing(curX, baseY);
          orb.style.opacity = '0.92'; orb.style.transform = 'translate3d(' + curX.toFixed(2) + 'px,' + baseY.toFixed(2) + 'px,0) scale(0.95)';
          var near = nearestTab(dock.getBoundingClientRect().left + curX);
          if (near !== activeIdxRef.current) { activeIdxRef.current = near; applyColors(near); setVisualIdx(near); }
          if (isDrag || Math.abs(dragX - curX) > 0.4) dragRaf = requestAnimationFrame(dragTick);
          else orb.style.opacity = '0';
        }
        function onDown(ev) { isDown = true; isDrag = false; pId = ev.pointerId; downX = ev.clientX; try { dock.setPointerCapture(ev.pointerId); } catch (_) {} }
        function onMove(ev) {
          if (!isDown || ev.pointerId !== pId) return;
          if (!isDrag && Math.abs(ev.clientX - downX) > 7) { isDrag = true; clearFlight(); dock.classList.add('is-dragging'); }
          if (isDrag) {
            var dr = dock.getBoundingClientRect();
            dragX = Math.max(getCenter(0).x, Math.min(getCenter(tabs.length - 1).x, ev.clientX - dr.left));
            if (!dragRaf) dragRaf = requestAnimationFrame(dragTick);
          }
        }
        function onUp(ev) {
          if (!isDown || (ev && ev.pointerId !== pId)) return;
          var wasDrag = isDrag; isDown = false; isDrag = false; pId = null; dock.classList.remove('is-dragging');
          var target = nearestTab(ev.clientX);
          if (wasDrag) {
            dragX = getCenter(target).x; activeIdxRef.current = target; applyColors(target); setVisualIdx(target);
            if (!dragRaf) dragRaf = requestAnimationFrame(dragTick);
            pulseRipple();
            if (onSelectRef.current && navItems[target]) onSelectRef.current(navItems[target].id);
          } else {
            launchJump(activeIdxRef.current, target, true);
          }
        }
        function syncLayout() { applyColors(activeIdxRef.current); var c = getCenter(activeIdxRef.current); placeRing(c.x, c.y); }

        dock.addEventListener('pointerdown', onDown);
        dock.addEventListener('pointermove', onMove);
        dock.addEventListener('pointerup', onUp);
        dock.addEventListener('pointercancel', onUp);
        global.addEventListener('resize', syncLayout, { passive: true });
        requestAnimationFrame(syncLayout);
        wrap.__syncToIdx = function (idx) { if (idx !== activeIdxRef.current) launchJump(activeIdxRef.current, idx, false); };

        return function () {
          clearFlight(); if (dragRaf) cancelAnimationFrame(dragRaf);
          dock.removeEventListener('pointerdown', onDown); dock.removeEventListener('pointermove', onMove);
          dock.removeEventListener('pointerup', onUp); dock.removeEventListener('pointercancel', onUp);
          global.removeEventListener('resize', syncLayout);
        };
      }, [ARC_PALETTE, navItems]);

      useEffect(function () {
        if (wrapRef.current && typeof wrapRef.current.__syncToIdx === 'function') wrapRef.current.__syncToIdx(tabIdx);
      }, [tabIdx]);

      return h('nav', { id: 'adminArcDockFloat', ref: wrapRef, className: 'admin-arc-float no-print', 'aria-label': 'แถบนำทางลัด Admin Mission Control' },
        h('svg', { className: 'admin-arc-flight-svg', 'aria-hidden': 'true' },
          h('defs', null,
            h('filter', { id: 'adminArcTrailGlow', x: '-30%', y: '-30%', width: '160%', height: '160%' },
              h('feGaussianBlur', { stdDeviation: '3.2', result: 'blur' }),
              h('feMerge', null, h('feMergeNode', { in: 'blur' }), h('feMergeNode', { in: 'SourceGraphic' }))
            )
          ),
          h('path', { ref: haloRef, d: '', fill: 'none', stroke: 'var(--arc-color, #2dd4bf)', strokeWidth: '5.5', strokeLinecap: 'round', opacity: '0', filter: 'url(#adminArcTrailGlow)' }),
          h('path', { ref: coreRef, d: '', fill: 'none', stroke: '#ffffff', strokeWidth: '1.8', strokeLinecap: 'round', opacity: '0' })
        ),
        h('div', { ref: orbRef, className: 'admin-arc-orb', 'aria-hidden': 'true' }),
        h('div', { ref: dockRef, className: 'admin-arc-dock', role: 'tablist' },
          h('div', { ref: ringRef, className: 'admin-arc-ring-holder', 'aria-hidden': 'true' },
            h('div', { className: 'admin-arc-icon-bloom' }),
            h('div', { className: 'admin-arc-ring-circle' }),
            h('div', { ref: rippleRef, className: 'admin-arc-land-ripple' })
          ),
          navItems.map(function (item, idx) {
            return h('button', {
              key: item.id, type: 'button', role: 'tab', 'aria-selected': visualIdx === idx,
              className: 'admin-arc-btn ' + (visualIdx === idx ? 'is-active' : '')
            },
              h('span', { className: 'arc-ico' }, h(Icon, { name: item.icon, size: 17 })),
              h('span', { className: 'arc-lbl' }, item.label)
            );
          })
        )
      );
    }

    // 2.5 Reusable Primitives (FieldInput, LiveQrCanvas, ToastBanner, ConfirmModal, FiveStepTelemetryPills)
    function FieldInput(props) {
      var inputProps = Object.assign({}, props);
      delete inputProps.label;
      delete inputProps.className;
      inputProps.className = 'touch-target spatial-input w-full px-3.5 py-2 rounded-2xl text-sm';
      return h('div', { className: props.className || '' },
        props.label ? h('label', { className: 'block text-xs font-bold text-secondary-adaptive mb-1 ml-1' }, props.label) : null,
        h('input', inputProps)
      );
    }

    function LiveQrCanvas(props) {
      var ref = useRef(null);
      var size = props.size || 168;
      useEffect(function () {
        var canvas = ref.current, helpers = H();
        if (!canvas || !props.url) return;
        canvas.width = size; canvas.height = size;
        var ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, size, size);
        if (helpers.drawQrToCanvas) helpers.drawQrToCanvas(ctx, props.url, 10, 10, size - 20, '#0f172a');
      }, [props.url, size]);
      return h('canvas', { ref: ref, width: size, height: size, className: 'rounded-2xl bg-white shadow-lg border border-white/80 block' });
    }

    function ToastBanner(props) {
      if (!props.toast || !props.toast.visible) return null;
      var t = props.toast;
      return h('div', { className: 'no-print fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[180] w-[92vw] max-w-md pointer-events-none' },
        h('div', { className: 'spatial-card px-5 py-3.5 rounded-full flex items-center gap-2.5 text-xs sm:text-sm font-display font-bold text-primary-adaptive border-[var(--neu-teal-soft)]' },
          h(Icon, { name: t.type === 'error' ? 'AlertCircle' : (t.type === 'info' ? 'Sparkles' : 'CheckCircle2'), size: 17, className: (t.type === 'error' ? 'text-rose-adaptive' : 'text-accent-adaptive') + ' shrink-0' }),
          h('span', null, t.text)
        )
      );
    }

    function ConfirmModal(props) {
      var d = props.dialog || {};
      if (!d.open) return null;
      return h('div', { className: 'no-print fixed inset-0 z-[165] bg-slate-950/70 backdrop-blur-md flex items-end sm:items-center justify-center p-3 sm:p-4' },
        h('div', { className: 'spatial-card w-full sm:max-w-md rounded-[28px] p-6 space-y-4' },
          h('h3', { className: 'font-display font-bold text-lg text-primary-adaptive' }, d.title),
          h('p', { className: 'text-sm text-secondary-adaptive leading-relaxed' }, d.message),
          h('div', { className: 'grid grid-cols-2 gap-3 pt-2' },
            h('button', { type: 'button', onClick: props.onClose, className: 'neu-btn touch-target py-3 font-bold text-sm' }, 'ยกเลิก'),
            h('button', {
              type: 'button',
              onClick: function () { var fn = d.onConfirm; if (props.onClose) props.onClose(); if (fn) fn(); },
              className: (d.danger ? 'neu-btn text-rose-adaptive font-extrabold' : 'rjc2-pill-btn font-bold') + ' touch-target py-3 font-display text-sm'
            }, d.confirmText || 'ยืนยัน')
          )
        )
      );
    }

    function FiveStepTelemetryPills(props) {
      var helpers = H(), u = props.u || {};
      var st = helpers.getUserFiveStepStatus(u);
      var info = helpers.resolveLearnerStatusInfo(u);
      var pills = [
        { key: 'pre', label: 'Pre', done: st.step1Pre, title: 'Pre-test: ' + (u.pretest || '-') },
        { key: 'hr', label: info.isExempt ? 'เทียบโอน' : (st.progressPct + '%'), done: st.step2Hours, title: info.hoursLabel },
        { key: 'lab', label: st.bestLab !== null ? ('Lab ' + st.bestLab) : 'Lab', done: st.step3Lab, clickable: true, title: 'คลิกสลับสถานะผ่าน AI Skill Lab' },
        { key: 'post', label: 'Post', done: st.step4Post, title: 'Post-test: ' + (u.posttest || '-') },
        { key: 'cert', label: 'Cert', done: st.step5Cert, title: u.certificateCode ? ('รหัส: ' + u.certificateCode) : 'ยังไม่ออกใบประกาศฯ' }
      ];
      return h('div', { className: 'flex flex-wrap gap-1.5' },
        pills.map(function (p) {
          return h('button', {
            key: p.key, type: 'button', title: p.title,
            onClick: p.clickable ? props.onToggleLab : undefined,
            className: 'px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold border transition-all ' +
              (p.done ? 'bg-[var(--neu-bg)] shadow-[var(--shadow-pressed-sm)] border-[var(--neu-teal-soft)] text-accent-adaptive' : 'bg-[var(--neu-bg)] shadow-[var(--shadow-raised-sm)] border-[var(--neu-border)] text-muted-adaptive') +
              (p.clickable ? ' cursor-pointer hover:text-prism-adaptive' : ' cursor-default')
          }, (p.done ? '✓ ' : '') + p.label);
        })
      );
    }

    // ========================================================================
    // 3. TAB 4: CERTIFICATE DESIGNER & CNEU REPORT STUDIO
    // ========================================================================
    function CertTabView(p) {
      var helpers = H();
      var certCanvasRef = useRef(null);
      var subTab = p.certSubTab, setSubTab = p.setCertSubTab;
      var prof = p.certPreviewProf, setProf = p.setCertPreviewProf;
      var tpl = p.certTemplate, setTpl = p.setCertTemplate;
      var cneu = p.cneuConfig, setCneu = p.setCneuConfig;
      var meta = p.activeReportMeta, pb = p.passedBreakdown;

      useEffect(function () {
        if (subTab !== 'designer' || !certCanvasRef.current) return;
        var CERT = global.RJCLOUD_CERT || {};
        var isNurse = prof === 'พยาบาล';
        var sampleUser = {
          name: isNurse ? 'พว.กัญญารัตน์ วัฒนากูล' : (prof === 'แพทย์' ? 'นพ.กิตติพงษ์ สุวรรณภูมิ' : 'ภญ.ปิยะนุช ศรีสวัสดิ์'),
          professionGroup: prof, cneuEligible: isNurse, hospital: 'โรงพยาบาลราชวิถี',
          license: isNurse ? '4511128901' : (prof === 'แพทย์' ? '1100123456' : '7700128904'),
          certificateCode: (tpl.certPrefix || 'RJC-2027') + '-' + (isNurse ? 'NURSE01' : (prof === 'แพทย์' ? 'MD0001' : 'ALLIED1')),
          certificateIssuedAt: new Date().toISOString()
        };
        var mergedTpl = Object.assign({}, tpl, {
          cneuActivityCode: cneu.activityCode, cneuCredits: cneu.cneuCredits,
          cmeActivityCode: cneu.cmeActivityCode, cmeCredits: cneu.cmeCredits,
          trainingHours: String(cneu.trainingHours || p.liveHours || 8)
        });
        if (typeof CERT.drawMinimalistCertificate === 'function') {
          CERT.drawMinimalistCertificate(certCanvasRef.current, mergedTpl, sampleUser, global.location.origin + '/verify.html?code=' + sampleUser.certificateCode);
        } else {
          var cv = certCanvasRef.current; cv.width = 1200; cv.height = 848;
          var ctx = cv.getContext('2d');
          if (!ctx) return;
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 1200, 848);
          ctx.strokeStyle = '#c5a059'; ctx.lineWidth = 4; ctx.strokeRect(32, 32, 1136, 784);
          ctx.fillStyle = '#1d1d1f'; ctx.textAlign = 'center';
          ctx.font = '700 26px Prompt, sans-serif'; ctx.fillText(mergedTpl.orgTitleTH || '', 600, 130);
          ctx.font = '700 44px Prompt, sans-serif'; ctx.fillText('ประกาศนียบัตร', 600, 240);
          ctx.font = '700 42px Prompt, sans-serif'; ctx.fillText(sampleUser.name, 600, 350);
          ctx.fillStyle = '#475569'; ctx.font = '500 22px Sarabun, sans-serif'; ctx.fillText(mergedTpl.courseTitleTH || '', 600, 440);
          ctx.fillStyle = isNurse ? '#047857' : '#0369a1'; ctx.font = '700 20px Prompt, sans-serif';
          ctx.fillText(helpers.resolveCreditLineForAdmin(sampleUser, cneu), 600, 500);
          ctx.fillStyle = '#1d1d1f'; ctx.font = '600 22px Prompt, sans-serif'; ctx.fillText(mergedTpl.signerName || '', 600, 690);
        }
      }, [subTab, prof, tpl, cneu, p.liveHours]);

      return h('div', { key: 'tab_cert', className: 'oc-screen-enter space-y-5' },
        h('div', { className: 'no-print flex flex-wrap items-center justify-between gap-2' },
          h('div', { className: 'flex flex-wrap gap-2' },
            h('button', { type: 'button', onClick: function () { setSubTab('cneu'); }, className: 'neu-btn px-4 py-2 text-xs font-display font-bold ' + (subTab === 'cneu' ? 'is-pressed' : '') }, 'รายงาน CNEU (เฉพาะพยาบาล) & แยกวิชาชีพ'),
            h('button', { type: 'button', onClick: function () { setSubTab('designer'); }, className: 'neu-btn px-4 py-2 text-xs font-display font-bold ' + (subTab === 'designer' ? 'is-pressed' : '') }, 'ออกแบบประกาศนียบัตร')
          ),
          subTab === 'cneu' ? h('div', { className: 'flex flex-wrap gap-2' },
            h('button', { type: 'button', onClick: p.onExportReportCsv, className: 'neu-btn px-4 py-2.5 text-xs font-bold text-accent-adaptive' }, h(Icon, { name: 'FileSpreadsheet', size: 14 }), ' ส่งออก CSV กลุ่มนี้ (' + meta.rows.length + ')'),
            h('button', { type: 'button', onClick: function () { global.print(); }, className: 'rjc2-pill-btn px-5 py-2.5 font-display font-extrabold text-xs inline-flex items-center gap-1.5' }, h(Icon, { name: 'Printer', size: 15 }), ' พิมพ์ / Export PDF (' + meta.rows.length + ' ราย)')
          ) : null
        ),

        subTab === 'designer'
          ? h('div', { className: 'oc-step-enter grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' },
              h('div', { className: 'lg:col-span-5 spatial-card rounded-[1.75rem] p-5 space-y-3' },
                h('h3', { className: 'font-display font-bold text-base text-primary-adaptive' }, 'ตั้งค่าข้อความประกาศนียบัตร (ปรับหน่วยคะแนนตามวิชาชีพอัตโนมัติ)'),
                h(FieldInput, { label: 'รหัสนำหน้า (Prefix)', value: tpl.certPrefix, onChange: function (e) { setTpl(Object.assign({}, tpl, { certPrefix: e.target.value })); } }),
                h(FieldInput, { label: 'ชื่อหน่วยงาน (ไทย)', value: tpl.orgTitleTH, onChange: function (e) { setTpl(Object.assign({}, tpl, { orgTitleTH: e.target.value })); } }),
                h(FieldInput, { label: 'ชื่อหน่วยงาน (อังกฤษ)', value: tpl.orgTitleEN || '', onChange: function (e) { setTpl(Object.assign({}, tpl, { orgTitleEN: e.target.value })); } }),
                h(FieldInput, { label: 'ชื่อหลักสูตร (ไทย)', value: tpl.courseTitleTH, onChange: function (e) { setTpl(Object.assign({}, tpl, { courseTitleTH: e.target.value })); } }),
                h(FieldInput, { label: 'ชื่อหลักสูตร (อังกฤษ)', value: tpl.courseTitleEN, onChange: function (e) { setTpl(Object.assign({}, tpl, { courseTitleEN: e.target.value })); } }),
                h(FieldInput, { label: 'ชื่อผู้ลงนาม', value: tpl.signerName, onChange: function (e) { setTpl(Object.assign({}, tpl, { signerName: e.target.value })); } }),
                h(FieldInput, { label: 'ตำแหน่งผู้ลงนาม', value: tpl.signerPosition, onChange: function (e) { setTpl(Object.assign({}, tpl, { signerPosition: e.target.value })); } }),
                h(FieldInput, { label: 'URL รูปโลโก้ (PNG พื้นใส)', value: tpl.logoUrl, onChange: function (e) { setTpl(Object.assign({}, tpl, { logoUrl: e.target.value })); }, placeholder: 'https://...' }),
                h(FieldInput, { label: 'URL รูปลายเซ็น (PNG พื้นใส)', value: tpl.signatureUrl, onChange: function (e) { setTpl(Object.assign({}, tpl, { signatureUrl: e.target.value })); }, placeholder: 'https://...' }),
                h('button', { type: 'button', onClick: function () { p.onSaveSettings({ certTemplate: tpl }); }, className: 'rjc2-pill-btn touch-target w-full py-3 rounded-full font-display font-extrabold text-sm' }, 'บันทึกแม่แบบประกาศนียบัตรขึ้น Cloud')
              ),
              h('div', { className: 'lg:col-span-7 spatial-card rounded-[1.75rem] p-4 space-y-3' },
                h('div', { className: 'flex flex-wrap items-center justify-between gap-2' },
                  h('p', { className: 'font-mono text-[10px] font-bold text-prism-adaptive uppercase' }, 'LIVE CERTIFICATE PREVIEW BY PROFESSION'),
                  h('div', { className: 'flex gap-1.5' }, (helpers.PROFESSION_LIST || []).map(function (pr) {
                    return h('button', { key: pr, type: 'button', onClick: function () { setProf(pr); }, className: 'neu-btn px-3 py-1 text-[11px] font-bold ' + (prof === pr ? 'is-pressed' : '') }, pr === 'พยาบาล' ? 'พยาบาล (CNEU)' : pr);
                  }))
                ),
                h('div', { className: 'w-full aspect-[1.414/1] rounded-2xl overflow-hidden bg-white shadow-xl' },
                  h('canvas', { ref: certCanvasRef, className: 'w-full h-full object-contain block' })
                )
              )
            )
          : h('div', { className: 'oc-step-enter space-y-5' },
              h('div', { className: 'no-print spatial-card rounded-[1.75rem] p-5 space-y-4' },
                h('div', { className: 'flex flex-wrap items-center justify-between gap-2' },
                  h('div', null,
                    h('span', { className: 'font-mono text-[10px] font-bold text-accent-adaptive uppercase' }, 'PRE-CONFIGURED CNEU & TRAINING HOURS SETTINGS'),
                    h('h3', { className: 'font-display font-extrabold text-base text-primary-adaptive' }, 'ตั้งค่ารหัสกิจกรรม CNEU (เฉพาะพยาบาล) & ชั่วโมงการอบรมมาตรฐาน')
                  ),
                  h('button', { type: 'button', onClick: function () { p.onSaveSettings({ cneuConfig: cneu }); }, className: 'rjc2-pill-btn px-5 py-2 rounded-full font-display font-extrabold text-xs' }, 'บันทึกข้อมูล CNEU / ชม.อบรม ขึ้น Cloud')
                ),
                h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3' },
                  h(FieldInput, { label: 'รหัสกิจกรรม CNEU (เฉพาะพยาบาล)', value: cneu.activityCode, onChange: function (e) { setCneu(Object.assign({}, cneu, { activityCode: e.target.value })); } }),
                  h(FieldInput, { label: 'หน่วยคะแนน CNEU (เฉพาะพยาบาล)', value: cneu.cneuCredits, onChange: function (e) { setCneu(Object.assign({}, cneu, { cneuCredits: e.target.value })); } }),
                  h(FieldInput, { label: 'ชั่วโมงอบรมมาตรฐาน (แพทย์/สหวิชาชีพ)', type: 'number', min: '1', max: '100', value: cneu.trainingHours || '8', onChange: function (e) { setCneu(Object.assign({}, cneu, { trainingHours: e.target.value })); } }),
                  h(FieldInput, { label: 'รุ่น / ปีงบประมาณ', value: cneu.batchLabel, onChange: function (e) { setCneu(Object.assign({}, cneu, { batchLabel: e.target.value })); } }),
                  h(FieldInput, { className: 'sm:col-span-2', label: 'ชื่อหลักสูตรบนเอกสารรับรอง', value: cneu.courseName, onChange: function (e) { setCneu(Object.assign({}, cneu, { courseName: e.target.value })); } }),
                  h(FieldInput, { label: 'รหัส CME แพทย์ (ถ้ามี)', value: cneu.cmeActivityCode || '', onChange: function (e) { setCneu(Object.assign({}, cneu, { cmeActivityCode: e.target.value })); }, placeholder: 'เว้นว่าง = รับรองชั่วโมง' }),
                  h(FieldInput, { label: 'ช่วงวันที่จัดอบรม', value: cneu.dateRange, onChange: function (e) { setCneu(Object.assign({}, cneu, { dateRange: e.target.value })); } })
                ),
                h('div', { className: 'pt-3 border-t border-white/10 space-y-2.5' },
                  h('div', { className: 'flex flex-wrap items-center justify-between gap-2' },
                    h('span', { className: 'text-xs font-bold text-prism-adaptive' }, 'เลือกชุดรายงานที่ต้องการตรวจสอบ / พิมพ์ PDF / ส่งออก CSV:'),
                    h('label', { className: 'text-xs font-bold text-secondary-adaptive inline-flex items-center gap-2 cursor-pointer' },
                      h('input', { type: 'checkbox', checked: p.cneuIncludeScores, onChange: function (e) { p.setCneuIncludeScores(e.target.checked); }, className: 'accent-emerald-600' }),
                      h('span', null, 'แสดงคอลัมน์ผลประเมิน (ชั่วโมง • Post-test • AI Lab)')
                    )
                  ),
                  h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs' },
                    [
                      { id: 'nurse_cneu', title: '1. ส่งสภาการพยาบาล (CNEU)', sub: 'เฉพาะพยาบาลวิชาชีพ (' + pb.nurses.length + ' ราย)' },
                      { id: 'doctor_hours', title: '2. รายงานกลุ่มแพทย์', sub: 'รับรองชั่วโมงวิชาการ (' + pb.doctors.length + ' ราย)' },
                      { id: 'allied_hours', title: '3. บุคลากรสหวิชาชีพ', sub: 'รับรองชั่วโมงพัฒนาสมรรถนะ (' + pb.allied.length + ' ราย)' },
                      { id: 'all_exec', title: '4. รวมทุกวิชาชีพ (ผู้บริหาร)', sub: 'สรุปทั้งหมด (' + pb.allPassed.length + ' ราย)' }
                    ].map(function (tab) {
                      return h('button', {
                        key: tab.id, type: 'button', onClick: function () { p.setReportMode(tab.id); },
                        className: 'text-left p-3.5 rounded-2xl transition-all ' + (p.reportMode === tab.id ? 'neu-nav-active' : 'spatial-soft')
                      },
                        h('p', { className: 'font-display font-extrabold text-primary-adaptive' }, tab.title),
                        h('p', { className: 'text-[11px] text-secondary-adaptive mt-0.5' }, tab.sub)
                      );
                    })
                  )
                )
              ),
              h('article', { id: 'cneu-print-root', className: 'cneu-paper rounded-2xl p-6 sm:p-10 space-y-5 max-w-4xl mx-auto' },
                h('div', { className: 'text-center border-b-2 border-slate-800 pb-4 space-y-1' },
                  h('p', { className: 'text-xs font-bold uppercase ' + meta.badgeColor }, meta.topHeading),
                  h('h2', { className: 'font-display text-lg font-extrabold text-slate-900' }, cneu.orgName),
                  h('p', { className: 'text-sm font-bold text-slate-800' }, cneu.courseName),
                  h('p', { className: 'text-xs text-slate-600' }, meta.creditSummary)
                ),
                h('table', { className: 'cneu-table' },
                  h('thead', null, h('tr', null,
                    h('th', { style: { width: '40px' } }, 'ลำดับ'),
                    h('th', null, 'ชื่อ – นามสกุล'),
                    p.reportMode === 'all_exec' ? h('th', null, 'กลุ่มวิชาชีพ / การรับรอง') : null,
                    h('th', null, meta.licenseCol),
                    h('th', null, 'หน่วยงาน / โรงพยาบาล'),
                    p.cneuIncludeScores ? h('th', null, 'ผลการประเมิน') : null,
                    h('th', null, 'รหัสประกาศนียบัตร')
                  )),
                  h('tbody', null,
                    meta.rows.length > 0
                      ? meta.rows.map(function (u, idx) {
                          var lic = helpers.getUserLicense(u), st = helpers.getUserFiveStepStatus(u);
                          return h('tr', { key: u.id || lic || idx },
                            h('td', { className: 'text-center font-mono font-bold' }, idx + 1),
                            h('td', { className: 'font-bold' }, u.name || '-'),
                            p.reportMode === 'all_exec' ? h('td', { className: 'text-[11px]' }, h('span', { className: 'font-bold block' }, helpers.resolveProfessionGroupSafe(u)), h('span', { className: 'text-slate-600' }, helpers.resolveCreditLineForAdmin(u, cneu))) : null,
                            h('td', { className: 'text-center font-mono' }, lic),
                            h('td', null, u.hospital || '-'),
                            p.cneuIncludeScores ? h('td', { className: 'text-center font-mono text-[11px]' }, (helpers.isHoursExemptUser(u) ? 'เทียบโอน' : (st.progressPct + '%')) + ' • Post ' + (u.posttest || '-') + ' • Lab ' + (st.bestLab !== null ? st.bestLab : (st.step3Lab ? 'ผ่าน' : '-'))) : null,
                            h('td', { className: 'text-center font-mono font-bold' }, u.certificateCode || '-')
                          );
                        })
                      : h('tr', null, h('td', { colSpan: 7, className: 'text-center py-6 text-slate-500' }, 'ยังไม่มีผู้สำเร็จการอบรมในกลุ่มรายงานนี้ค่ะ'))
                  )
                ),
                h('p', { className: 'text-xs text-slate-700 leading-relaxed pt-2' }, meta.certifyText),
                h('div', { className: 'signature-block pt-6 grid grid-cols-2 gap-8 text-center text-xs' },
                  h('div', { className: 'space-y-1' }, h('p', null, 'ลงชื่อ ...............................................................'), h('p', { className: 'font-bold' }, '(' + cneu.reporterName + ')'), h('p', { className: 'text-slate-600' }, cneu.reporterPosition)),
                  h('div', { className: 'space-y-1' }, h('p', null, 'ลงชื่อ ...............................................................'), h('p', { className: 'font-bold' }, '(' + cneu.approverName + ')'), h('p', { className: 'text-slate-600' }, cneu.approverPosition))
                )
              )
            )
      );
    }

    // ========================================================================
    // 4. TAB 5: LIVE BROADCAST CONTROL
    // ========================================================================
    function LiveTabView(p) {
      var lc = p.liveConfig, setLc = p.setLiveConfig;
      return h('div', { key: 'tab_live', className: 'oc-screen-enter space-y-5 max-w-4xl mx-auto' },
        h('div', { className: 'flex flex-wrap items-center justify-between gap-3' },
          h('div', null,
            h('span', { className: 'font-mono text-[10px] font-bold text-rose-adaptive uppercase' }, 'LIVE BROADCAST • REAL-TIME CLASSROOM STREAM'),
            h('h2', { className: 'font-display text-xl sm:text-2xl font-extrabold text-primary-adaptive mt-0.5' }, 'ควบคุมการถ่ายทอดสดและเปิดสิทธิ์สอบ Post-test')
          ),
          h('span', { className: 'px-4 py-1.5 rounded-full font-mono text-xs font-bold bg-[var(--neu-bg)] shadow-[var(--shadow-pressed-sm)] ' + (lc.status === 'live' ? 'text-rose-adaptive' : 'text-muted-adaptive') }, lc.status === 'live' ? '● ON AIR กำลังถ่ายทอดสด' : '○ OFFLINE ปิดสัญญาณ')
        ),
        h('div', { className: 'spatial-card rounded-[28px] p-5 sm:p-7 space-y-4' },
          h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3.5' },
            h('div', null,
              h('label', { className: 'block text-xs font-bold text-secondary-adaptive mb-1 ml-1' }, 'สถานะการถ่ายทอดสด'),
              h('select', { value: lc.status, onChange: function (e) { setLc(Object.assign({}, lc, { status: e.target.value })); }, className: 'touch-target spatial-input w-full px-3.5 py-2 rounded-2xl text-sm font-bold' },
                h('option', { value: 'offline' }, 'OFFLINE (ปิดการแสดงกรอบถ่ายทอดสด)'),
                h('option', { value: 'live' }, 'LIVE ON AIR (แสดงบนหน้าห้องเรียนผู้เรียนทันที)')
              )
            ),
            h(FieldInput, { label: 'ชั่วโมงอบรมมาตรฐาน (ชั่วโมง)', type: 'number', min: '1', max: '100', value: lc.hours, onChange: function (e) { setLc(Object.assign({}, lc, { hours: Number(e.target.value) || 8 })); } }),
            h(FieldInput, { className: 'sm:col-span-2', label: 'หัวข้อการบรรยายสด', value: lc.topic, onChange: function (e) { setLc(Object.assign({}, lc, { topic: e.target.value })); } }),
            h(FieldInput, { className: 'sm:col-span-2', label: 'Embed URL ถ่ายทอดสด (YouTube / Vimeo / Zoom Embed)', value: lc.url, onChange: function (e) { setLc(Object.assign({}, lc, { url: e.target.value })); }, placeholder: 'https://www.youtube.com/embed/...' }),
            h(FieldInput, { className: 'sm:col-span-2', label: 'ลิงก์เอกสารประกอบการบรรยายสด (PDF / Google Drive)', value: lc.documentUrl, onChange: function (e) { setLc(Object.assign({}, lc, { documentUrl: e.target.value })); }, placeholder: 'https://drive.google.com/file/d/.../preview' })
          ),
          h('label', { className: 'neu-inset p-4 flex items-center justify-between gap-3 cursor-pointer' },
            h('div', null,
              h('p', { className: 'text-sm font-bold text-accent-adaptive m-0' }, 'เปิดสิทธิ์ให้ผู้เรียนทุกคนทำ Post-test ได้ทันที (โหมด Live / สอบพร้อมกันทั้งรุ่น)'),
              h('p', { className: 'text-xs text-muted-adaptive m-0 mt-0.5' }, 'หากเปิดใช้งาน ผู้เรียนที่เข้าร่วมอบรมสดจะสามารถกดเข้าทำแบบทดสอบหลังเรียนได้โดยไม่ต้องรอสะสมชั่วโมงวิดีโอ')
            ),
            h('input', { type: 'checkbox', checked: Boolean(lc.allowPosttest), onChange: function (e) { setLc(Object.assign({}, lc, { allowPosttest: e.target.checked })); }, className: 'w-5 h-5 accent-emerald-600 shrink-0' })
          ),
          h('button', { type: 'button', onClick: function () { p.onSaveSettings({ liveConfig: lc }, 'บันทึกสถานะ Live สดและสิทธิ์สอบขึ้น Cloud เรียบร้อยค่ะ'); }, className: 'rjc2-pill-btn touch-target w-full py-3.5 font-display font-extrabold text-sm' }, 'บันทึกการตั้งค่า Live สดขึ้น Cloud'),
          lc.url ? h('div', { className: 'space-y-2 pt-2' },
            h('span', { className: 'font-mono text-[10px] font-bold text-prism-adaptive uppercase block' }, 'PREVIEW LIVE STREAM FRAME'),
            h('div', { className: 'w-full aspect-video rounded-2xl overflow-hidden neu-inset bg-black' },
              h('iframe', { title: 'Live Broadcast Preview', src: lc.url, className: 'w-full h-full border-0', allowFullScreen: true })
            )
          ) : null
        )
      );
    }

    // ========================================================================
    // 5. TAB 6: CLOUD, WORKER HEALTH & 1-READ ZERO-PII SUMMARY
    // ========================================================================
    function SyncTabView(p) {
      var sc = p.systemConfig, setSc = p.setSystemConfig, wh = p.workerHealth, helpers = H();
      return h('div', { key: 'tab_sync', className: 'oc-screen-enter space-y-5 max-w-4xl mx-auto' },
        h('div', null,
          h('span', { className: 'font-mono text-[10px] font-bold text-accent-adaptive uppercase' }, 'CLOUD INFRASTRUCTURE • WORKER 6-KEY POOL, GAS & 1-READ TELEMETRY'),
          h('h2', { className: 'font-display text-xl sm:text-2xl font-extrabold text-primary-adaptive mt-0.5' }, 'การเชื่อมต่อ Cloud, เสียง AI 24kHz และสรุปข้อมูลผู้บริหาร')
        ),
        h('div', { className: 'spatial-card rounded-[28px] p-5 sm:p-7 space-y-4' },
          h('div', { className: 'space-y-3' },
            h('div', { className: 'flex flex-col sm:flex-row sm:items-end gap-2' },
              h(FieldInput, { className: 'flex-1', label: 'Cloudflare Worker Edge Gateway URL (Gemini + พูล 6 คีย์ + TTS 24kHz)', value: sc.gatewayUrl, onChange: function (e) { setSc(Object.assign({}, sc, { gatewayUrl: e.target.value })); }, placeholder: 'https://organ-cloud-api.jiravut-rj.workers.dev' }),
              h('button', { type: 'button', disabled: p.workerHealthBusy, onClick: p.onCheckWorkerHealth, className: 'neu-btn touch-target px-4 py-2 text-xs font-bold text-accent-adaptive shrink-0' }, h(Icon, { name: 'Activity', size: 14 }), p.workerHealthBusy ? 'กำลังเช็ก...' : 'เช็กสถานะ Worker')
            ),
            wh ? h('div', { className: 'neu-inset p-3.5 text-xs font-mono space-y-1' },
              h('div', { className: (wh.ok ? 'text-accent-adaptive' : 'text-rose-adaptive') + ' font-bold' }, wh.ok ? ('✓ ONLINE' + (wh.latencyMs ? (' (' + wh.latencyMs + ' ms)') : '') + ' • v' + (wh.version || '-') + ' • Key Pool: ' + (wh.geminiKeyPoolSize || 0) + ' คีย์') : ('✗ OFFLINE: ' + (wh.error || 'ไม่สามารถเชื่อมต่อได้'))),
              h('div', { className: 'text-[11px] text-secondary-adaptive' }, 'OTP Gateway (Apps Script): ' + (wh.gasReady ? '✓ พร้อมใช้งาน (Failover Active)' : '○ ยังไม่ได้ตั้งค่า URL'))
            ) : null,
            h(FieldInput, { label: 'Google Apps Script Web App URL (ส่ง OTP ทางอีเมล & สำรอง)', value: sc.appsScriptUrl, onChange: function (e) { setSc(Object.assign({}, sc, { appsScriptUrl: e.target.value })); }, placeholder: 'https://script.google.com/macros/s/.../exec' }),
            h(FieldInput, { label: 'Master Google Sheet CSV URL (ตัวเลือกเสริม)', value: sc.masterCsvUrl, onChange: function (e) { setSc(Object.assign({}, sc, { masterCsvUrl: e.target.value })); }, placeholder: 'https://docs.google.com/spreadsheets/d/.../export?format=csv' })
          ),
          h('label', { className: 'neu-inset p-4 flex items-center justify-between gap-3 cursor-pointer' },
            h('div', null,
              h('p', { className: 'text-sm font-bold text-primary-adaptive m-0' }, 'เปิดใช้งานการซิงค์อัตโนมัติจาก Master Sheet'),
              h('p', { className: 'text-xs text-muted-adaptive m-0 mt-0.5' }, 'ซิงค์ข้อมูลประกอบกับฐานข้อมูล Firestore กลาง (App ID: ' + ((helpers.CONFIG && helpers.CONFIG.appId) || 'rjcloud-organ-2027') + ')')
            ),
            h('input', { type: 'checkbox', checked: Boolean(sc.autoSyncFromSheet), onChange: function (e) { setSc(Object.assign({}, sc, { autoSyncFromSheet: e.target.checked })); }, className: 'w-5 h-5 accent-emerald-600 shrink-0' })
          ),
          h('button', {
            type: 'button',
            onClick: function () {
              p.onSaveSettings({ gatewayUrl: sc.gatewayUrl.trim(), appsScriptUrl: sc.appsScriptUrl.trim(), masterCsvUrl: sc.masterCsvUrl.trim(), autoSyncFromSheet: Boolean(sc.autoSyncFromSheet) }, 'บันทึกการตั้งค่า Cloud และ Gateway URL เรียบร้อยค่ะ');
            },
            className: 'rjc2-pill-btn touch-target w-full py-3.5 font-display font-extrabold text-sm'
          }, 'บันทึกการตั้งค่า Cloud ขึ้น Firestore')
        ),
        h('div', { className: 'spatial-card rounded-[28px] p-5 sm:p-7 space-y-4' },
          h('div', { className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-3' },
            h('div', { className: 'space-y-1' },
              h('span', { className: 'font-mono text-[10px] font-bold text-prism-adaptive uppercase block' }, 'ECO 1-READ EXECUTIVE CACHE (ZERO-PII)'),
              h('h3', { className: 'font-display font-extrabold text-base sm:text-lg text-primary-adaptive m-0' }, 'สร้างเอกสารสรุป Dashboard 13 เขตสุขภาพ (executive_summary/global)'),
              h('p', { className: 'text-xs text-secondary-adaptive m-0 leading-relaxed' }, 'ประมวลผลสถิติผู้เรียนทั้งหมด (' + p.usersCount + ' ราย) รวมคะแนน AI Skill Lab, KPI Gain, CSAT และความมั่นใจ Pre→Post แบบ Zero-PII 100% ค่ะ')
            ),
            h('button', { type: 'button', disabled: p.rebuildingSummary, onClick: p.onRebuildSummary, className: 'neu-btn touch-target px-5 py-3 text-xs font-display font-bold text-accent-adaptive shrink-0' },
              h(Icon, { name: 'RefreshCw', size: 15, className: p.rebuildingSummary ? 'animate-spin' : '' }),
              h('span', null, p.rebuildingSummary ? 'กำลังประมวลผล...' : 'อัปเดตสรุป 1-Read ทันที')
            )
          )
        )
      );
    }

    // ========================================================================
    // 6. TAB 7: LIVE MULTI-PAGE PREVIEW STUDIO (404-FREE ECOSYSTEM INSPECTOR)
    // ========================================================================
    function OverviewTabView(p) {
      var helpers = H();
      var links = useMemo(function () { return helpers.getInspectorLinks ? helpers.getInspectorLinks() : []; }, []);
      var activePage = links.find(function (x) { return x.id === p.previewPageId; }) || links[0] || {};
      var groups = ['e-Learning (learn.coerj.com)', 'Website Portal (coerj.com)'];

      return h('div', { key: 'tab_overview', className: 'oc-screen-enter space-y-5' },
        h('div', { className: 'flex flex-col lg:flex-row lg:items-center justify-between gap-3' },
          h('div', null,
            h('span', { className: 'font-mono text-[10px] font-bold text-prism-adaptive uppercase' }, 'ADMIN LIVE PREVIEW STUDIO • ALL ECOSYSTEM PAGES (404-FREE)'),
            h('h2', { className: 'font-display text-xl sm:text-2xl font-extrabold text-primary-adaptive mt-0.5' }, 'ตรวจสอบตัวอย่างจริงได้ครบทุกหน้า (e-Learning & Website)'),
            h('p', { className: 'text-xs text-secondary-adaptive mt-0.5' }, 'เลือกหน้าที่ต้องการตรวจสอบด้านซ้าย แล้วสลับขนาดหน้าจอ Desktop / Tablet / Mobile เพื่อตรวจความสมบูรณ์จริงแบบเรียลไทม์ค่ะ')
          ),
          h('div', { className: 'flex flex-wrap items-center gap-2 shrink-0' },
            h('button', {
              type: 'button', onClick: p.onTogglePreviewSession,
              className: 'neu-btn touch-target px-4 py-2 text-xs font-display font-bold ' + (p.adminPreviewSessionActive ? 'is-pressed text-accent-adaptive' : 'text-rose-adaptive')
            },
              h(Icon, { name: p.adminPreviewSessionActive ? 'ShieldCheck' : 'KeyRound', size: 15 }),
              h('span', null, p.adminPreviewSessionActive ? 'โหมด Admin Preview: เปิดอยู่ (คลิกเพื่อล้าง)' : 'เปิด Admin Preview (ตรวจห้องเรียน/Skill Lab)')
            )
          )
        ),
        h('div', { className: 'grid grid-cols-1 lg:grid-cols-12 gap-5 items-start' },
          h('aside', { className: 'lg:col-span-4 spatial-card rounded-[28px] p-4 space-y-4 max-h-[760px] overflow-y-auto custom-scrollbar' },
            groups.map(function (groupName) {
              return h('div', { key: groupName, className: 'space-y-2' },
                h('span', { className: 'font-mono text-[10px] font-bold text-accent-adaptive uppercase block px-1' }, groupName),
                h('div', { className: 'space-y-2' },
                  links.filter(function (x) { return x.group === groupName; }).map(function (it) {
                    var active = activePage.id === it.id;
                    return h('button', {
                      key: it.id, type: 'button',
                      onClick: function () {
                        p.setPreviewPageId(it.id);
                        if (it.requiresSession && !p.adminPreviewSessionActive && p.showToast) {
                          p.showToast('แนะนำกดปุ่ม “เปิด Admin Preview” ด้านบน เพื่อข้ามหน้า OTP เข้าตรวจดูด้านในได้ทันทีค่ะ', 'info');
                        }
                      },
                      className: 'w-full text-left p-3.5 rounded-2xl flex items-start gap-3 transition-all ' + (active ? 'neu-nav-active' : 'spatial-soft')
                    },
                      h('div', { className: 'w-9 h-9 rounded-full flex items-center justify-center shrink-0 ' + (active ? 'bg-emerald-500/20 text-accent-adaptive' : 'bg-[var(--neu-bg)] shadow-[var(--shadow-pressed-sm)] text-secondary-adaptive') }, h(Icon, { name: it.icon, size: 16 })),
                      h('div', { className: 'min-w-0 flex-1' },
                        h('div', { className: 'flex items-center justify-between gap-1.5' },
                          h('p', { className: 'font-display font-bold text-xs sm:text-[13px] text-primary-adaptive truncate m-0' }, it.title),
                          it.requiresSession ? h('span', { className: 'font-mono text-[9px] px-1.5 py-0.5 rounded-full bg-rose-500/15 text-rose-adaptive shrink-0' }, 'AUTH') : null
                        ),
                        h('p', { className: 'text-[11px] text-muted-adaptive mt-0.5 leading-snug m-0' }, it.desc)
                      )
                    );
                  })
                )
              );
            })
          ),
          h('section', { className: 'lg:col-span-8 spatial-card rounded-[28px] p-4 sm:p-5 space-y-4' },
            h('div', { className: 'flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--neu-divider)]' },
              h('div', { className: 'min-w-0' },
                h('span', { className: 'font-mono text-[10px] font-bold text-prism-adaptive uppercase block' }, 'LIVE PREVIEWING'),
                h('h3', { className: 'font-display font-extrabold text-sm sm:text-base text-primary-adaptive truncate m-0' }, activePage.title || '')
              ),
              h('div', { className: 'flex flex-wrap items-center gap-1.5' },
                [{ id: 'desktop', label: 'Desktop', icon: 'Monitor' }, { id: 'tablet', label: 'Tablet', icon: 'Tablet' }, { id: 'mobile', label: 'Mobile', icon: 'Smartphone' }].map(function (vp) {
                  return h('button', { key: vp.id, type: 'button', onClick: function () { p.setPreviewViewport(vp.id); }, className: 'neu-btn px-3 py-1.5 text-[11px] font-display font-bold ' + (p.previewViewport === vp.id ? 'is-pressed' : '') },
                    h(Icon, { name: vp.icon, size: 13 }), h('span', { className: 'hidden sm:inline' }, vp.label)
                  );
                }),
                h('button', { type: 'button', onClick: function () { p.setPreviewReloadKey(function (k) { return k + 1; }); }, className: 'neu-btn w-9 h-9 text-accent-adaptive', title: 'โหลดหน้าตัวอย่างใหม่' }, h(Icon, { name: 'RefreshCw', size: 14 })),
                h('a', { href: activePage.url || './index.html', target: '_blank', rel: 'noreferrer', className: 'rjc2-pill-btn px-3.5 py-2 text-[11px] font-display font-bold inline-flex items-center gap-1' }, h('span', null, 'เปิดเต็มจอ'), h(Icon, { name: 'ExternalLink', size: 13 }))
              )
            ),
            h('div', { className: 'neu-inset p-3 sm:p-4 flex flex-col items-center justify-center overflow-x-auto' },
              h('div', {
                className: 'w-full rounded-2xl overflow-hidden bg-[var(--neu-bg)] shadow-2xl border border-[var(--neu-border)] transition-all duration-500',
                style: { maxWidth: p.previewViewport === 'mobile' ? '390px' : (p.previewViewport === 'tablet' ? '768px' : '100%'), height: p.previewViewport === 'mobile' ? '680px' : '640px' }
              },
                h('iframe', {
                  key: (activePage.id || 'p') + '_' + p.previewReloadKey,
                  title: 'Admin Live Preview: ' + (activePage.title || ''),
                  src: activePage.url || './index.html',
                  className: 'w-full h-full border-0 block bg-[var(--neu-bg)]',
                  allow: 'microphone; autoplay; fullscreen; picture-in-picture',
                  allowFullScreen: true
                })
              ),
              h('p', { className: 'text-[11px] font-mono text-muted-adaptive mt-2.5 text-center m-0' },
                'URL: ', h('span', { className: 'text-prism-adaptive' }, activePage.url || './index.html'), ' • หากเว็บปลายทางไม่อนุญาตแสดงในกรอบ ให้กดปุ่ม “เปิดเต็มจอ ↗” ด้านบนได้เลยค่ะ'
              )
            )
          )
        )
      );
    }

    return {
      AdminErrorBoundary: AdminErrorBoundary,
      Icon: Icon,
      ThemeToggleButton: ThemeToggleButton,
      AdminArcDock: AdminArcDock,
      FieldInput: FieldInput,
      LiveQrCanvas: LiveQrCanvas,
      ToastBanner: ToastBanner,
      ConfirmModal: ConfirmModal,
      FiveStepTelemetryPills: FiveStepTelemetryPills,
      CertTabView: CertTabView,
      LiveTabView: LiveTabView,
      SyncTabView: SyncTabView,
      OverviewTabView: OverviewTabView
    };
  }

  global.RJCLOUD_ADMIN_TABS = {
    version: VERSION,
    attachScrollAuroraPhysics: attachScrollAuroraPhysics,
    createComponents: createComponents
  };
})(typeof window !== 'undefined' ? window : globalThis);
