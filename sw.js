/**
 * ============================================================================
 * organ cloud 2.0 — Offline-Ready Service Worker (sw.js • v2027.93 Clean-Slate)
 * ศูนย์ความเป็นเลิศทางการแพทย์ด้านปลูกถ่ายอวัยวะ โรงพยาบาลราชวิถี
 *
 * ความสามารถหลัก (Zero-Cost PWA Architecture):
 * 1. Pre-cache ไฟล์หลักของระบบแบบ Resilient (ตัดไฟล์เก่า skilllab-engine.js และ audio/*.wav เดิมออกแล้ว)
 * 2. Network-First สำหรับหน้า HTML (รวม aiskilllab.html) และโมดูล skilllab-*.js — ได้โค้ดล่าสุดเสมอเมื่อมีเน็ต
 * 3. Cache-First สำหรับโมเดล 3 มิติ (.glb เช่น Tia_Nicha_CasualSit_BlackHair_20MB.glb) — ประหยัดเน็ตโรงพยาบาลและมือถือ
 * 4. Network-First แบบปลอดภัยสำหรับโฟลเดอร์ ./audio/ (ไม่แคช 404/HTML ระหว่างรอสร้างชุดเสียงใหม่)
 * 5. Stale-While-Revalidate แบบแยกเวอร์ชัน Query String สำหรับโมดูลหลักและ CDN UI/Fonts
 * 6. PDPA & Real-Time Guard — ห้ามแคช POST, admin.html, Firebase, OTP, Gemini AI/TTS และวิดีโอ (YouTube/Vimeo/Drive)
 * ============================================================================
 */

const CACHE_VERSION = 'v2027-93';
const APP_SHELL_CACHE = `rjcloud-shell-${CACHE_VERSION}`;
const RUNTIME_CDN_CACHE = `rjcloud-cdn-${CACHE_VERSION}`;
const MODEL_3D_CACHE = `rjcloud-3d-${CACHE_VERSION}`;
const ACTIVE_CACHES = [APP_SHELL_CACHE, RUNTIME_CDN_CACHE, MODEL_3D_CACHE];

/**
 * รายการไฟล์หลักภายในโดเมนเดียวกันที่จะ Pre-cache ไว้ใช้ออฟไลน์
 * หมายเหตุ: ไม่ Pre-cache ไฟล์ .glb ขนาด ~20 MB และโฟลเดอร์ audio/ ตอน install เพื่อป้องกันเน็ตมือถือ/รพ. หน่วง
 */
const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './aiskilllab.html',
  './onsite.html',
  './verify.html',
  './executive.html',
  './manifest.json',
  './data.js',
  './learning-core.js',
  './cert-engine.js',
  './keynote-launch.js',
  './hero-peach-engine.js',
  './skilllab-fx-engine.js',
  './skilllab-scenario-data.js',
  './skilllab-audio-engine.js'
];

/**
 * โดเมนภายนอกที่อนุญาตให้แคชแบบ Stale-While-Revalidate เพื่อให้ UI/ฟอนต์/3D Engine เปิดได้รวดเร็ว
 */
const ALLOWED_CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'esm.sh',
  'unpkg.com',
  'cdnjs.cloudflare.com',
  'cdn.jsdelivr.net'
];

/**
 * โดเมนหรือเส้นทางที่ห้ามแคชเด็ดขาด (เพื่อความปลอดภัย PDPA และความสดใหม่ของข้อมูล Cloud / วิดีโอสตรีม)
 */
const BYPASS_HOST_PATTERNS = [
  'firestore.googleapis.com',
  'firebase.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'script.google.com',
  'script.googleusercontent.com',
  'generativelanguage.googleapis.com',
  'youtube.com',
  'ytimg.com',
  'googlevideo.com',
  'vimeo.com',
  'player.vimeo.com',
  'vimeocdn.com',
  'drive.google.com',
  'docs.google.com',
  'www.gstatic.com/firebasejs'
];

/**
 * ตรวจสอบว่า URL นี้ควรข้ามแคช (Network-Only) หรือไม่
 */
function shouldBypassCache(urlObj) {
  if (!urlObj || (urlObj.protocol !== 'http:' && urlObj.protocol !== 'https:')) {
    return true;
  }
  const full = `${urlObj.hostname}${urlObj.pathname}`.toLowerCase();
  if (full.endsWith('/admin.html') || full.endsWith('admin.html')) {
    return true;
  }
  return BYPASS_HOST_PATTERNS.some((pattern) => full.includes(pattern));
}

/**
 * ตรวจสอบว่าเป็นโดเมน CDN ที่เชื่อถือได้สำหรับแคช UI/Fonts หรือไม่
 */
function isAllowedCdn(urlObj) {
  return ALLOWED_CDN_HOSTS.some((host) => urlObj.hostname === host || urlObj.hostname.endsWith(`.${host}`));
}

/**
 * ตรวจสอบว่าเป็นไฟล์โมเดล 3 มิติ (.glb / .gltf รวมถึง Tia_Nicha_CasualSit_BlackHair_20MB.glb) หรือไม่
 */
function isModel3DAsset(urlObj) {
  const path = (urlObj.pathname || '').toLowerCase();
  return path.endsWith('.glb') || path.endsWith('.gltf');
}

/**
 * ตรวจสอบว่าเป็นโมดูลโค้ด AI Skill Lab (skilllab-*.js) ที่ต้องใช้ Network-First เสมอหรือไม่
 */
function isSkillLabJsAsset(urlObj) {
  const path = (urlObj.pathname || '').toLowerCase();
  return /(?:^|\/)skilllab-[^/]+\.js$/i.test(path);
}

/**
 * ตรวจสอบว่าเป็นไฟล์เสียงในโฟลเดอร์ ./audio/ หรือไฟล์เสียงสแตติกหรือไม่
 */
function isAudioAsset(urlObj) {
  const path = (urlObj.pathname || '').toLowerCase();
  return path.includes('/audio/') || /\.(wav|mp3|ogg|m4a)$/i.test(path);
}

/**
 * ตรวจสอบว่า Response สมบูรณ์และปลอดภัยสำหรับการเขียนลง Cache API (ป้องกัน 206 Partial Content)
 */
function isCacheableFullResponse(res) {
  return Boolean(res && res.ok && res.status === 200);
}

/**
 * สร้างหน้า HTML สำรองกรณีผู้เรียนเปิดหน้าใหม่ขณะออฟไลน์ที่ยังไม่เคยถูกแคชไว้
 */
function buildOfflineFallbackResponse() {
  const html = `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>โหมดออฟไลน์ — organ cloud 2.0</title>
  <style>
    body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; background:#e6ebf0; color:#1f2b38; font-family:-apple-system,BlinkMacSystemFont,'Anuphan','Sarabun',sans-serif; text-align:center; }
    .card { max-width:420px; width:100%; background:#e6ebf0; border:1px solid rgba(255,255,255,0.76); border-radius:28px; padding:28px 22px; box-shadow:12px 12px 26px #c5ced9,-12px -12px 26px #ffffff; }
    h1 { margin:0 0 8px; font-size:20px; color:#247870; }
    p { margin:0 0 18px; font-size:14px; line-height:1.65; color:#47586b; }
    .actions { display:flex; gap:10px; justify-content:center; flex-wrap:wrap; }
    a, button { padding:11px 20px; border-radius:9999px; font-weight:700; font-size:13px; text-decoration:none; border:none; cursor:pointer; }
    .primary { background:linear-gradient(145deg,#258077,#1b615a); color:#ffffff; box-shadow:5px 5px 12px #c5ced9,-5px -5px 12px #ffffff; }
    .soft { background:#e6ebf0; color:#1f2b38; border:1px solid rgba(255,255,255,0.76); box-shadow:5px 5px 12px #c5ced9,-5px -5px 12px #ffffff; }
  </style>
</head>
<body>
  <div class="card">
    <h1>โหมดออฟไลน์ (สัญญาณอินเทอร์เน็ตขาดหาย)</h1>
    <p>ขณะนี้ไม่สามารถเชื่อมต่ออินเทอร์เน็ตได้ แต่คุณยังสามารถกลับไปเปิดหน้าหลักของ organ cloud 2.0 เพื่ออ่านเนื้อหาที่แคชไว้บนเครื่องได้ค่ะ</p>
    <div class="actions">
      <a href="./index.html" class="primary">กลับหน้าหลัก organ cloud 2.0</a>
      <button type="button" class="soft" onclick="window.location.reload()">ลองเชื่อมต่อใหม่</button>
    </div>
  </div>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  });
}

// ============================================================================
// 1. INSTALL: แคชไฟล์หลักแบบ Resilient (ทีละไฟล์เพื่อไม่ให้ล่มหากบางไฟล์ยังไม่พร้อม)
// ============================================================================
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(APP_SHELL_CACHE);
        await Promise.allSettled(
          APP_SHELL_ASSETS.map(async (assetPath) => {
            try {
              const req = new Request(assetPath, { cache: 'reload' });
              const res = await fetch(req);
              if (isCacheableFullResponse(res)) {
                await cache.put(assetPath, res.clone());
              }
            } catch (_) {
              // ข้ามไฟล์ที่โหลดไม่สำเร็จชั่วคราวโดยไม่ขัดขวางการติดตั้ง SW
            }
          })
        );
      } catch (_) {}
      await self.skipWaiting();
    })()
  );
});

// ============================================================================
// 2. ACTIVATE: ลบแคชเวอร์ชันเก่าอัตโนมัติ (รวม skilllab-engine.js และ audio เก่า)
// ============================================================================
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(
          keys.map((key) => {
            if (!ACTIVE_CACHES.includes(key)) {
              return caches.delete(key);
            }
            return Promise.resolve();
          })
        );
      } catch (_) {}
      await self.clients.claim();
    })()
  );
});

// ============================================================================
// 3. FETCH: แยกกลยุทธ์แคชตามประเภททรัพยากร
//    - .glb/.gltf (Tia_Nicha_CasualSit_BlackHair_20MB.glb) -> Cache-First
//    - HTML (รวม aiskilllab.html) และ skilllab-*.js -> Network-First
//    - ./audio/* -> Network-First (กันแคช 404/HTML ระหว่างรอสร้างเสียงใหม่)
//    - Same-origin อื่นๆ & CDN -> Stale-While-Revalidate (เคารพ Query String เวอร์ชัน)
// ============================================================================
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (!request || request.method !== 'GET') return;

  let urlObj = null;
  try {
    urlObj = new URL(request.url);
  } catch (_) {
    return;
  }

  // 1) ข้ามคำขอที่เกี่ยวกับ PDPA, admin.html, Firebase, OTP, AI และวิดีโอสตรีม
  if (shouldBypassCache(urlObj)) return;

  const isSameOrigin = urlObj.origin === self.location.origin;

  // 2) โมเดล 3 มิติ (.glb / .gltf เช่น Tia_Nicha_CasualSit_BlackHair_20MB.glb): Cache-First
  if (isSameOrigin && isModel3DAsset(urlObj)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(MODEL_3D_CACHE);
        const hasRangeHeader = request.headers && request.headers.has('range');
        if (!hasRangeHeader) {
          const cachedExact = await cache.match(request);
          if (cachedExact) return cachedExact;
          const cachedFallback = await cache.match(request, { ignoreSearch: true });
          if (cachedFallback) return cachedFallback;
        }
        try {
          const networkRes = await fetch(request);
          if (!hasRangeHeader && isCacheableFullResponse(networkRes)) {
            cache.put(request, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        } catch (_) {
          const cachedOffline = await cache.match(request, { ignoreSearch: true });
          return cachedOffline || new Response('', { status: 503, statusText: 'Offline 3D Model' });
        }
      })()
    );
    return;
  }

  // 3) หน้าเว็บ HTML (รวม aiskilllab.html): Network-First เพื่อให้ได้อัปเดตล่าสุดจาก GitHub Pages เสมอ
  if (request.mode === 'navigate' || (isSameOrigin && urlObj.pathname.toLowerCase().endsWith('.html'))) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(APP_SHELL_CACHE);
        try {
          const networkRes = await fetch(request);
          if (isCacheableFullResponse(networkRes)) {
            cache.put(request, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        } catch (_) {
          const cachedExact = await cache.match(request);
          if (cachedExact) return cachedExact;
          const cachedNoQuery = await cache.match(request, { ignoreSearch: true });
          if (cachedNoQuery) return cachedNoQuery;
          const cachedIndex = await cache.match('./index.html');
          return cachedIndex || buildOfflineFallbackResponse();
        }
      })()
    );
    return;
  }

  // 4) โมดูลโค้ด AI Skill Lab (skilllab-*.js): Network-First เสมอเพื่อไม่ให้โค้ด 3 มิติและสมองคลินิกค้างรุ่นเก่า
  if (isSameOrigin && isSkillLabJsAsset(urlObj)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(APP_SHELL_CACHE);
        try {
          const freshReq = new Request(request, { cache: 'no-cache' });
          const networkRes = await fetch(freshReq);
          if (isCacheableFullResponse(networkRes)) {
            cache.put(request, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        } catch (_) {
          const cachedExact = await cache.match(request);
          if (cachedExact) return cachedExact;
          const cachedNoQuery = await cache.match(request, { ignoreSearch: true });
          return cachedNoQuery || new Response('', { status: 503, statusText: 'Offline SkillLab Module' });
        }
      })()
    );
    return;
  }

  // 5) ไฟล์เสียงใน ./audio/: Network-First แบบปลอดภัย (ไม่แคชหน้า 404/HTML และอัปเดตทันทีเมื่อสร้างชุดเสียงใหม่)
  if (isSameOrigin && isAudioAsset(urlObj)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(APP_SHELL_CACHE);
        try {
          const networkRes = await fetch(request);
          const contentType = String(networkRes.headers.get('content-type') || '').toLowerCase();
          if (isCacheableFullResponse(networkRes) && !contentType.includes('text/html')) {
            cache.put(request, networkRes.clone()).catch(() => {});
          }
          return networkRes;
        } catch (_) {
          const cached = (await cache.match(request)) || (await cache.match(request, { ignoreSearch: true }));
          return cached || new Response('', { status: 503, statusText: 'Offline Audio' });
        }
      })()
    );
    return;
  }

  // 6) ไฟล์โมดูลภายในโดเมนเดียวกันอื่นๆ (JS / CSS / JSON / รูปภาพ): Stale-While-Revalidate (เคารพ Query String)
  if (isSameOrigin) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(APP_SHELL_CACHE);
        const cachedExact = await cache.match(request);
        const networkPromise = fetch(request)
          .then((res) => {
            if (isCacheableFullResponse(res)) {
              cache.put(request, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => null);

        if (cachedExact) {
          event.waitUntil(networkPromise);
          return cachedExact;
        }
        const fresh = await networkPromise;
        if (fresh) return fresh;
        const cachedOffline = await cache.match(request, { ignoreSearch: true });
        return cachedOffline || new Response('', { status: 503, statusText: 'Offline' });
      })()
    );
    return;
  }

  // 7) ไลบรารี UI และฟอนต์จาก CDN ที่เชื่อถือได้: Stale-While-Revalidate
  if (isAllowedCdn(urlObj)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(RUNTIME_CDN_CACHE);
        const cached = await cache.match(request);
        const networkPromise = fetch(request)
          .then((res) => {
            if (res && (isCacheableFullResponse(res) || res.type === 'opaque')) {
              cache.put(request, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        const fresh = await networkPromise;
        return fresh || new Response('', { status: 503, statusText: 'Offline CDN' });
      })()
    );
  }
});

// ============================================================================
// 4. MESSAGE CHANNEL: รองรับคำสั่งอัปเดตเวอร์ชันหรือล้างแคชจากหน้าเว็บ
// ============================================================================
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (data.type === 'CLEAR_OFFLINE_CACHE') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  } else if (data.type === 'CLEAR_MODEL_CACHE') {
    event.waitUntil(caches.delete(MODEL_3D_CACHE));
  }
});
