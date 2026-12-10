#!/usr/bin/env node
/**
 * ============================================================================
 * ORGAN CLOUD 2.0 — AUTOMATED QA & E2E TESTING BOT (v2027.109)
 * File: qa-bot.mjs (Standalone Node.js + Playwright Runner)
 *
 * อัปเกรดใน v2027.109:
 * 0. Strict #app-root Scoped Selectors — เจาะจงปุ่ม submit, aside, Send และ canvas
 *    ให้อยู่เฉพาะภายใน #app-root ป้องกัน Playwright strict mode ชนกับ #ocMentorDrawer
 * 1. Comment-Safe Static Audit — ตัดคอมเมนต์ HTML/JS ออกก่อนตรวจ alert()/confirm()
 *    ป้องกัน False Positive จากคอมเมนต์ เช่น <!-- Zero alert()/confirm() -->
 * 2. Keynote Overlay Auto-Dismiss — กดปิดการ์ดต้อนรับ #rjKeynoteWelcomeOverlay
 *    (#rjKeynoteSkipBtn) อัตโนมัติก่อนคลิก .hero-lang-capsule ทั้งบน Desktop และ Mobile
 * 3. Instant Zero-Hang Firestore ESM Mock — จำลอง firebase-firestore.js ในตัวบอท
 *    ทำให้ setDoc/getDoc ไม่ค้างรอเครือข่ายและไม่เขียนข้อมูลขยะขึ้น Firestore จริง 100%
 * 4. Smart Domain-Aware Suite — แยกชุดทดสอบอัตโนมัติระหว่าง learn.coerj.com และ coerj.com
 * 5. Full 5-Step E2E Testing (EN + TH Mobile 390×844) + PDPA Zero-Passport Audit
 *    + Multi-Page Smoke Guard + HTML Visual Report (./qa-report/index.html)
 *
 * วิธีรันในเครื่อง (หรือใน GitHub Actions):
 *   npm install --no-save playwright && npx playwright install chromium
 *   node qa-bot.mjs                          # ทดสอบไฟล์ในโฟลเดอร์ปัจจุบัน
 *   node qa-bot.mjs --file=learning-index.html
 *   node qa-bot.mjs --url=https://learn.coerj.com --smoke-only
 *   node qa-bot.mjs --url=https://www.coerj.com --smoke-only
 * ============================================================================
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// ============================================================================
// 1. CLI ARGUMENTS & CONFIGURATION
// ============================================================================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function parseCliArgs(argv) {
  const args = {
    dir: process.cwd(),
    url: '',
    classroomFile: '',
    headless: true,
    smokeOnly: false,
    reportDir: path.join(process.cwd(), 'qa-report'),
    timeoutMs: 25000
  };
  for (const raw of argv.slice(2)) {
    if (raw.startsWith('--dir=')) args.dir = path.resolve(raw.slice(6));
    else if (raw.startsWith('--url=')) args.url = raw.slice(6).replace(/\/+$/, '');
    else if (raw.startsWith('--file=')) args.classroomFile = raw.slice(7).replace(/^\/+/, '');
    else if (raw.startsWith('--report=')) args.reportDir = path.resolve(raw.slice(9));
    else if (raw === '--headed') args.headless = false;
    else if (raw === '--smoke-only') args.smokeOnly = true;
  }
  return args;
}

const OPTS = parseCliArgs(process.argv);

// เฉลยข้อสอบมาตรฐานภาษาอังกฤษ 10 ข้อใน learning-index.html (ใช้ทดสอบเส้นทางผ่านเกณฑ์ ≥ 80%)
const EN_CORRECT_ANSWERS = [1, 1, 2, 1, 1, 0, 1, 1, 1, 0];

// ไฟล์เสียง WAV เงียบขนาด 0.2 วินาที (Base64) สำหรับ Mock ระบบ TTS 24kHz โดยไม่เสียโควต้า
const MOCK_SILENT_WAV_B64 =
  'UklGRiQAAABXQVZFZm10IBAAAAABAAEAwF0AAIC7AAACABAAZGF0YQAAAAA=';

// โมดูล Mock สำหรับ firebase-firestore.js เพื่อให้ทุกคำสั่งอ่าน/เขียนจบทันทีโดยไม่แตะฐานข้อมูลจริง
const MOCK_FIRESTORE_ESM = `
export function getFirestore() { return { __qaMockDb: true }; }
export function collection() { return { __qaMockCol: true }; }
export function doc() { return { __qaMockDoc: true }; }
export function query() { return { __qaMockQuery: true }; }
export function where() { return { __qaMockWhere: true }; }
export function orderBy() { return { __qaMockOrderBy: true }; }
export function limit() { return { __qaMockLimit: true }; }
export async function getDoc() { return { exists: () => false, data: () => ({}), id: '' }; }
export async function getDocs() { return { empty: true, docs: [], forEach: () => {} }; }
export async function setDoc() { return undefined; }
export async function updateDoc() { return undefined; }
export async function addDoc() { return { id: 'qa-mock-id' }; }
export async function deleteDoc() { return undefined; }
export function onSnapshot() { return () => {}; }
`;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.wav': 'audio/wav',
  '.ico': 'image/x-icon',
  '.glb': 'model/gltf-binary'
};

// ============================================================================
// 2. ZERO-DEPENDENCY LOCAL STATIC SERVER (FOR REPO TESTING)
// ============================================================================
function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const cleanUrl = (req.url || '/').split('?')[0].split('#')[0];
        let relPath = decodeURIComponent(cleanUrl);
        if (relPath === '/' || relPath === '') relPath = '/index.html';

        const fullPath = path.resolve(rootDir, '.' + relPath);
        if (!fullPath.startsWith(rootDir)) {
          res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Forbidden');
          return;
        }

        if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not Found: ' + relPath);
          return;
        }

        const ext = path.extname(fullPath).toLowerCase();
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
          'Content-Type': mime,
          'Cache-Control': 'no-cache'
        });
        fs.createReadStream(fullPath).pipe(res);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Server Error: ' + err.message);
      }
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${addr.port}`
      });
    });
  });
}

// ============================================================================
// 3. STATIC CODE INTEGRITY AUDIT (COMMENT-SAFE • CATCH TRUNCATION / ELLIPSIS)
// ============================================================================
function stripCodeComments(rawText) {
  return String(rawText || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:\\])\/\/[^\r\n]*/g, '$1');
}

function runStaticCodeAudit(rootDir) {
  const findings = [];
  const scannedFiles = [];

  try {
    const entries = fs.readdirSync(rootDir, { withFileTypes: true });
    const targetFiles = entries
      .filter((e) => e.isFile() && /\.(html|js)$/i.test(e.name) && e.name !== 'qa-bot.mjs')
      .map((e) => e.name);

    for (const fileName of targetFiles) {
      const fullPath = path.join(rootDir, fileName);
      const content = fs.readFileSync(fullPath, 'utf8');
      scannedFiles.push(fileName);

      if (/\.{3}\s*existing\s+code\s*\.{3}/i.test(content)) {
        findings.push(`${fileName}: พบตัวคั่น "... existing code ..." ค้างอยู่ในไฟล์ (โค้ดอาจแหว่ง!)`);
      }

      if (fileName.endsWith('.html')) {
        if (!/<!DOCTYPE\s+html>/i.test(content)) {
          findings.push(`${fileName}: ไม่พบ <!DOCTYPE html> ที่ส่วนหัวไฟล์`);
        }
        if (!/<\/html>\s*$/i.test(content.trim())) {
          findings.push(`${fileName}: ไม่พบแท็กปิด </html> ที่ท้ายไฟล์`);
        }
      }

      const codeWithoutComments = stripCodeComments(content);
      if (/\b(?:window\.)?(alert|confirm)\s*\(/.test(codeWithoutComments)) {
        findings.push(`${fileName}: พบการเรียกใช้ alert() หรือ confirm() จริงในโค้ด`);
      }

      if (/audio_studio_exporter/i.test(fileName)) {
        const idMatches = content.match(/\bid:\s*['"]([a-z0-9_]+)['"]/gi) || [];
        const seen = new Set();
        const dupes = [];
        for (const m of idMatches) {
          const clean = m.toLowerCase();
          if (seen.has(clean)) dupes.push(m);
          seen.add(clean);
        }
        if (dupes.length > 0) {
          findings.push(`${fileName}: พบ clip ID ซ้ำกัน ${dupes.length} จุด (${dupes.slice(0, 3).join(', ')})`);
        }
      }
    }
  } catch (err) {
    findings.push(`Static Audit Error: ${err.message}`);
  }

  return { scannedCount: scannedFiles.length, scannedFiles, findings };
}

// ============================================================================
// 4. NETWORK SHIELD (MOCK FIRESTORE / OTP / GEMINI / TTS — ZERO POLLUTION)
// ============================================================================
async function attachZeroPollutionNetworkShield(page) {
  const telemetry = {
    blockedWrites: 0,
    mockedOtpCalls: 0,
    mockedAiCalls: 0,
    mockedTtsCalls: 0
  };

  // จำลอง firebase-firestore.js ในตัวเพื่อให้ setDoc/getDoc ไม่ค้างรอและไม่เขียนลง DB จริง 100%
  await page.route('**/*firebase-firestore.js*', async (route) => {
    telemetry.blockedWrites += 1;
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript; charset=utf-8',
      body: MOCK_FIRESTORE_ESM
    });
  });

  await page.route('**/*firestore.googleapis.com/**', async (route) => {
    telemetry.blockedWrites += 1;
    await route.abort('blockedbyclient');
  });
  await page.route('**/*identitytoolkit.googleapis.com/**', async (route) => {
    telemetry.blockedWrites += 1;
    await route.abort('blockedbyclient');
  });

  const gatewayHandler = async (route) => {
    const req = route.request();
    if (req.method() !== 'POST') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ status: 'ok', version: 'qa-mock', geminiKeyPoolSize: 6 })
      });
    }

    let body = {};
    try {
      body = JSON.parse(req.postData() || '{}');
    } catch (_) {}

    const action = String(body.action || '');

    if (action === 'sendOtp') {
      telemetry.mockedOtpCalls += 1;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, sent: true, status: 'ok', message: 'QA Mock OTP Sent' })
      });
    }

    if (action === 'verifyOtp') {
      telemetry.mockedOtpCalls += 1;
      const valid = String(body.otp || '').length === 6;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: valid, verified: valid, status: valid ? 'ok' : 'error' })
      });
    }

    if (action === 'callGeminiTTS') {
      telemetry.mockedTtsCalls += 1;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          status: 'success',
          ok: true,
          model: 'qa-mock-tts-24k',
          inlineData: { mimeType: 'audio/wav', data: MOCK_SILENT_WAV_B64 }
        })
      });
    }

    if (action === 'callGemini') {
      telemetry.mockedAiCalls += 1;
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          status: 'success',
          ok: true,
          model: 'qa-mock-gemini-4',
          reply: 'QA Mock Clinical Answer: Kidney cold-chain target is 2–4°C in melting crushed ice (never dry ice).'
        })
      });
    }

    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ status: 'ok', ok: true })
    });
  };

  await page.route('**/*organ-cloud-api*.workers.dev/**', gatewayHandler);
  await page.route('**/*script.google.com/macros/s/**', gatewayHandler);

  return telemetry;
}

// ปิดการ์ดต้อนรับ Keynote (#rjKeynoteWelcomeOverlay) อัตโนมัติหากเปิดซ้อนอยู่บนหน้า Hero
async function dismissKeynoteWelcomeOverlayIfVisible(page) {
  try {
    await page.waitForTimeout(350);
    const skipBtn = page.locator('#rjKeynoteSkipBtn');
    if (await skipBtn.isVisible({ timeout: 1200 }).catch(() => false)) {
      await skipBtn.click({ force: true });
      await page.locator('#rjKeynoteWelcomeOverlay').waitFor({ state: 'detached', timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(150);
    }
  } catch (_) {}
}

// ============================================================================
// 5. TEST RUNNER UTILITIES & REPORT BUILDER
// ============================================================================
function createTestCollector(reportDir) {
  fs.mkdirSync(reportDir, { recursive: true });
  const results = [];

  async function runCase(id, title, fn, pageForScreenshot = null) {
    const t0 = Date.now();
    process.stdout.write(`  ⏳ [${id}] ${title} ... `);
    try {
      const detail = await fn();
      const ms = Date.now() - t0;
      console.log(`✅ PASS (${ms}ms)`);
      results.push({ id, title, status: 'PASS', ms, detail: detail || '', screenshot: '' });
      return true;
    } catch (err) {
      const ms = Date.now() - t0;
      const errMsg = err && err.message ? err.message : String(err);
      let shotFile = '';
      if (pageForScreenshot) {
        try {
          shotFile = `fail-${id.replace(/[^a-z0-9_-]/gi, '_')}.png`;
          await pageForScreenshot.screenshot({ path: path.join(reportDir, shotFile), fullPage: false });
        } catch (_) {
          shotFile = '';
        }
      }
      console.log(`❌ FAIL (${ms}ms)\n     ↳ ${errMsg}`);
      results.push({ id, title, status: 'FAIL', ms, detail: errMsg, screenshot: shotFile });
      return false;
    }
  }

  function assert(cond, msg) {
    if (!cond) throw new Error(msg || 'Assertion failed');
  }

  function writeHtmlReport(meta) {
    const passCount = results.filter((r) => r.status === 'PASS').length;
    const failCount = results.filter((r) => r.status === 'FAIL').length;
    const totalMs = results.reduce((sum, r) => sum + r.ms, 0);

    const esc = (s) =>
      String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const rowsHtml = results
      .map(
        (r) => `
      <tr style="border-bottom:1px solid #e2e8f0;">
        <td style="padding:12px;font-family:monospace;font-weight:700;">${esc(r.id)}</td>
        <td style="padding:12px;font-weight:600;">${esc(r.title)}</td>
        <td style="padding:12px;text-align:center;">
          <span style="padding:4px 10px;border-radius:999px;font-weight:700;font-size:12px;${
            r.status === 'PASS'
              ? 'background:#d1fae5;color:#065f46;'
              : 'background:#ffe4e6;color:#9f1239;'
          }">${r.status}</span>
        </td>
        <td style="padding:12px;font-family:monospace;text-align:right;">${r.ms} ms</td>
        <td style="padding:12px;font-size:13px;color:#334155;">
          ${esc(r.detail)}
          ${r.screenshot ? `<div style="margin-top:6px;"><a href="./${esc(r.screenshot)}" target="_blank" style="color:#0284c7;font-weight:700;">ดูภาพหน้าจอจุดที่พบปัญหา ↗</a></div>` : ''}
        </td>
      </tr>`
      )
      .join('');

    const html = `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>organ cloud 2.0 — Automated QA Bot Report</title>
</head>
<body style="margin:0;padding:28px;background:#e6ebf0;color:#1f2b38;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:1040px;margin:0 auto;background:#ffffff;border-radius:24px;padding:28px;box-shadow:0 18px 42px rgba(15,23,42,0.12);">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-bottom:2px solid #f1f5f9;padding-bottom:16px;">
      <div>
        <div style="font-size:11px;font-family:monospace;font-weight:700;color:#17665f;">ORGAN CLOUD 2.0 • AUTOMATED QA BOT REPORT</div>
        <h1 style="margin:4px 0 0;font-size:22px;">ผลการทดสอบอัตโนมัติ (Playwright E2E &amp; Integrity Guard)</h1>
      </div>
      <div style="font-family:monospace;font-size:12px;color:#475569;text-align:right;">
        <div>Target: ${esc(meta.baseUrl)}</div>
        <div>Timestamp: ${esc(new Date().toLocaleString('th-TH'))}</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:20px 0;">
      <div style="padding:14px;border-radius:16px;background:#f8fafc;border:1px solid #e2e8f0;">
        <div style="font-size:12px;color:#64748b;">ทดสอบทั้งหมด</div>
        <div style="font-size:26px;font-weight:800;font-family:monospace;">${results.length}</div>
      </div>
      <div style="padding:14px;border-radius:16px;background:#ecfdf5;border:1px solid #a7f3d0;">
        <div style="font-size:12px;color:#065f46;">ผ่าน (PASS)</div>
        <div style="font-size:26px;font-weight:800;font-family:monospace;color:#059669;">${passCount}</div>
      </div>
      <div style="padding:14px;border-radius:16px;background:${failCount > 0 ? '#fff1f2' : '#f8fafc'};border:1px solid ${failCount > 0 ? '#fecdd3' : '#e2e8f0'};">
        <div style="font-size:12px;color:${failCount > 0 ? '#9f1239' : '#64748b'};">ไม่ผ่าน (FAIL)</div>
        <div style="font-size:26px;font-weight:800;font-family:monospace;color:${failCount > 0 ? '#e11d48' : '#334155'};">${failCount}</div>
      </div>
      <div style="padding:14px;border-radius:16px;background:#f8fafc;border:1px solid #e2e8f0;">
        <div style="font-size:12px;color:#64748b;">เวลารวม</div>
        <div style="font-size:26px;font-weight:800;font-family:monospace;">${(totalMs / 1000).toFixed(1)}s</div>
      </div>
    </div>

    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#f1f5f9;text-align:left;font-size:12px;color:#475569;">
            <th style="padding:10px 12px;">ID</th>
            <th style="padding:10px 12px;">รายการทดสอบ</th>
            <th style="padding:10px 12px;text-align:center;">ผลลัพธ์</th>
            <th style="padding:10px 12px;text-align:right;">เวลา</th>
            <th style="padding:10px 12px;">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  </div>
</body>
</html>`;

    const htmlPath = path.join(reportDir, 'index.html');
    const jsonPath = path.join(reportDir, 'summary.json');
    fs.writeFileSync(htmlPath, html, 'utf8');
    fs.writeFileSync(
      jsonPath,
      JSON.stringify({ meta, passCount, failCount, totalMs, results }, null, 2),
      'utf8'
    );
    return { htmlPath, jsonPath, passCount, failCount };
  }

  return { runCase, assert, writeHtmlReport, results };
}

// ============================================================================
// 6. MAIN AUTOMATED QA BOT EXECUTION
// ============================================================================
async function main() {
  console.log('\n🤖 ==============================================================');
  console.log('   ORGAN CLOUD 2.0 — AUTOMATED QA & E2E TESTING BOT (v2027.109)');
  console.log('==============================================================\n');

  let playwright;
  try {
    playwright = await import('playwright');
  } catch (_) {
    console.error('❌ ยังไม่ได้ติดตั้ง Playwright ในเครื่องนี้');
    console.error('   กรุณารันคำสั่งนี้ 1 ครั้งก่อนใช้งาน:');
    console.error('   npm install --no-save playwright && npx playwright install chromium\n');
    process.exit(1);
  }

  const collector = createTestCollector(OPTS.reportDir);
  let staticServer = null;
  let baseUrl = OPTS.url;

  const isPortalDomainTarget = Boolean(
    OPTS.url && /^https?:\/\/(www\.)?coerj\.com(\/|$)/i.test(OPTS.url)
  );

  const detectedClassroomFile =
    OPTS.classroomFile ||
    (fs.existsSync(path.join(OPTS.dir, 'learning-index.html')) ? 'learning-index.html' : 'index.html');

  try {
    // ------------------------------------------------------------------------
    // SUITE 1: STATIC CODE INTEGRITY AUDIT (เฉพาะโหมดทดสอบโฟลเดอร์โลคัล)
    // ------------------------------------------------------------------------
    if (!baseUrl) {
      await collector.runCase('STATIC-01', 'สแกนความสมบูรณ์โค้ดทั้งโฟลเดอร์ (ห้ามแหว่ง/ห้ามมี ... existing code ...)', async () => {
        const audit = runStaticCodeAudit(OPTS.dir);
        collector.assert(
          audit.findings.length === 0,
          `พบจุดเสี่ยง ${audit.findings.length} รายการ:\n- ` + audit.findings.join('\n- ')
        );
        return `สแกนครบ ${audit.scannedCount} ไฟล์ (${audit.scannedFiles.slice(0, 6).join(', ')}${audit.scannedCount > 6 ? '...' : ''}) สะอาด 100%`;
      });

      const srv = await startStaticServer(OPTS.dir);
      staticServer = srv.server;
      baseUrl = srv.baseUrl;
      console.log(`\n🌐 Local QA Server started at ${baseUrl} (Classroom file: ${detectedClassroomFile})\n`);
    } else {
      console.log(`\n🌐 Testing Live URL: ${baseUrl}\n`);
    }

    const browser = await playwright.chromium.launch({ headless: OPTS.headless });

    // ========================================================================
    // SUITE 2: PORTAL (coerj.com) OR CLASSROOM (learn.coerj.com) E2E
    // ========================================================================
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      locale: 'en-US'
    });
    const page = await desktopCtx.newPage();
    page.setDefaultTimeout(OPTS.timeoutMs);

    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message || String(err)));

    const shieldTelemetry = await attachZeroPollutionNetworkShield(page);

    if (isPortalDomainTarget) {
      await collector.runCase(
        'SMOKE-PORTAL',
        'หน้า Gateway Portal (coerj.com) โหลดครบทั้ง 4 การ์ด ไร้ Error',
        async () => {
          const res = await page.goto(`${baseUrl}/?view=cards`, { waitUntil: 'networkidle' });
          collector.assert(res && res.status() < 400, `HTTP Status ${res ? res.status() : 'N/A'}`);
          await page.waitForSelector('#welcomeCard', { state: 'visible' });
          await page.waitForSelector('#dashboardBentoCard', { state: 'visible' });
          await page.waitForSelector('#videoPortalCard', { state: 'visible' });
          await page.waitForSelector('#moonlitBentoCard', { state: 'visible' });
          collector.assert(pageErrors.length === 0, 'พบ JS PageError: ' + pageErrors.join(' | '));
          return 'HTTP 200 • ครบทั้ง 4 การ์ด • 0 PageErrors';
        },
        page
      );
    } else {
      const classroomUrl = `${baseUrl}/${detectedClassroomFile}`;

      // TEST 2.1: Hero Stage Render & Zero White Screen
      await collector.runCase(
        'E2E-EN-01',
        'หน้า Hero ต้นดอกท้อโหลดสมบูรณ์ (ไม่จอขาว, ไร้ Uncaught Error, ปุ่ม TH/EN ครบ)',
        async () => {
          await page.goto(classroomUrl, { waitUntil: 'networkidle' });
          await page.waitForSelector('#app-root[data-mounted="true"]', { timeout: 20000 });
          await dismissKeynoteWelcomeOverlayIfVisible(page);
          await page.waitForSelector('.hero-lang-capsule', { state: 'visible' });

          const hasOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth + 2
          );
          collector.assert(!hasOverflow, 'พบอาการล้นจอด้านข้าง (Horizontal Overflow) บน Desktop');
          collector.assert(pageErrors.length === 0, 'พบ JS PageError: ' + pageErrors.join(' | '));
          return 'Mounted #app-root เรียบร้อย ไร้ Error และปุ่มเลือกภาษาชัดเจน';
        },
        page
      );

      if (!OPTS.smokeOnly) {
        let issuedIntlRefId = '';

        // TEST 2.2: Select English -> Email Lookup -> Auto INT-2027-XXXXXX -> PDPA Zero-Passport Audit
        await collector.runCase(
          'E2E-EN-02',
          'เส้นทางต่างชาติ (EN): ออกรหัส INT-2027-XXXXXX อัตโนมัติ + ตรวจ PDPA ไม่มีช่อง Passport',
          async () => {
            await dismissKeynoteWelcomeOverlayIfVisible(page);
            await page.locator('.hero-lang-capsule button', { hasText: 'English' }).click();
            await page.waitForSelector('input[type="email"][placeholder="name@hospital.org"]', { state: 'visible' });

            await page.fill('input[type="email"][placeholder="name@hospital.org"]', 'qa.intl.bot@hospital.org');
            await page.locator('#app-root button[type="submit"]').click();

            await page.waitForSelector('input[placeholder*="Dr. Sarah Chen"]', { state: 'visible' });

            const passportInputs = await page.locator('input[name*="passport" i], input[placeholder*="passport" i]').count();
            collector.assert(passportInputs === 0, 'ละเมิด PDPA: พบช่องกรอกเลข Passport ในหน้าลงทะเบียนต่างชาติ!');

            const bodyText = await page.locator('body').innerText();
            const mRef = bodyText.match(/INT-2027-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6}/);
            collector.assert(Boolean(mRef), 'ไม่พบรหัสประจำตัวผู้เรียนอัตโนมัติรูปแบบ INT-2027-XXXXXX');
            issuedIntlRefId = mRef[0];

            await page.fill('input[placeholder*="Dr. Sarah Chen"]', 'Dr. QA Automation');
            await page.fill('input[placeholder*="Singapore General Hospital"]', 'Singapore General Hospital');
            await page.locator('#app-root button[type="submit"]').click();

            await page.waitForSelector('input[aria-label="OTP digit 1"]', { state: 'visible' });
            for (let i = 1; i <= 6; i++) {
              await page.fill(`input[aria-label="OTP digit ${i}"]`, String(i));
            }
            await page.locator('#app-root button[type="submit"]').click();

            await page.waitForSelector('text=LESSON 1 /', { state: 'visible' });

            const leakedPassport = await page.evaluate(() => {
              const raw = localStorage.getItem('rjcloud_user_v2') || '';
              return /passport/i.test(raw);
            });
            collector.assert(!leakedPassport, 'พบคำว่า passport หลุดเข้าไปใน localStorage!');

            return `ออกรหัส ${issuedIntlRefId} สำเร็จ • Mock OTP ผ่าน • ตรวจ PDPA ผ่าน 100%`;
          },
          page
        );

        // TEST 2.3: Classroom Syllabus Search, Filter, Briefing & AI Tutor Modal
        await collector.runCase(
          'E2E-EN-03',
          'ห้องเรียน (EN): ทดสอบค้นหาสารบัญ, ตัวกรองหมวด, ปุ่ม 1-Min Briefing และถาม AI Tutor',
          async () => {
            await page.locator('#app-root button.syllabus-chip', { hasText: 'Brain Death' }).click();
            await page.fill('#app-root input[placeholder="Search module or number..."]', '12');
            const visibleItemsText = await page.locator('#app-root aside').innerText();
            collector.assert(visibleItemsText.includes('Brain Death') || visibleItemsText.includes('12'), 'การค้นหาบทที่ 12 ไม่แสดงผล');

            await page.fill('#app-root input[placeholder="Search module or number..."]', '');
            await page.locator('#app-root button.syllabus-chip', { hasText: 'All' }).click();
            await page.locator('#app-root header button', { hasText: 'AI Tutor' }).click();
            await page.waitForSelector('#app-root input[placeholder="Ask any clinical question..."]', { state: 'visible' });
            await page.fill('#app-root input[placeholder="Ask any clinical question..."]', 'What is kidney cold chain temperature?');
            await page.locator('#app-root form button[type="submit"]', { hasText: 'Send' }).click();
            await page.waitForSelector('text=2–4°C', { timeout: 10000 });

            await page.locator('#app-root div.fixed button.neu-btn').first().click();
            return 'สารบัญ, ตัวกรองหมวด และ AI Tutor Modal ทำงานครบถ้วน (ใช้ Mock Gemini = 0 โควต้า)';
          },
          page
        );

        // TEST 2.4: Pre-test Validation Guard & Submission
        await collector.runCase(
          'E2E-EN-04',
          'STEP 1 Pre-test: ตรวจการแจ้งเตือนเมื่อตอบไม่ครบ และส่งข้อสอบครบ 10 ข้อ',
          async () => {
            await page.locator('button.neu-step-pill', { hasText: 'Pre-test' }).click();
            await page.waitForSelector('#qcard_0', { state: 'visible' });

            await page.locator('button', { hasText: 'Submit Pre-Test' }).click();
            await page.waitForSelector('text=Please answer Question 1', { timeout: 5000 });

            for (let qi = 0; qi < EN_CORRECT_ANSWERS.length; qi++) {
              await page.locator(`#qcard_${qi} button.neu-step-pill`).nth(EN_CORRECT_ANSWERS[qi]).click();
            }
            await page.locator('button', { hasText: 'Submit Pre-Test' }).click();
            await page.waitForSelector('text=LESSON 1 /', { state: 'visible' });
            return 'ระบบดักจับการตอบไม่ครบทำงานถูกต้อง และบันทึกคะแนน Pre-test 10/10 (100%) สำเร็จ';
          },
          page
        );

        // TEST 2.5: Simulate AI Skill Lab Return -> Post-test ≥80% -> Bilingual Certificate Canvas & QR Link
        await collector.runCase(
          'E2E-EN-05',
          'STEP 3➔5: จำลองกลับจาก AI Skill Lab ➔ สอบ Post-test 100% ➔ ตรวจ Canvas ใบประกาศฯ 2 ภาษา & Verify QR',
          async () => {
            await page.evaluate((refId) => {
              localStorage.setItem(
                'rjcloud_skilllab_history_v2',
                JSON.stringify([
                  {
                    score: 94,
                    license: refId,
                    decisionCode: 'CONSENT',
                    timestamp: new Date().toISOString()
                  }
                ])
              );
            }, issuedIntlRefId);

            await page.goto(`${classroomUrl}?return=posttest&lang=en`, { waitUntil: 'networkidle' });
            await page.waitForSelector('#qcard_0', { state: 'visible' });

            for (let qi = 0; qi < EN_CORRECT_ANSWERS.length; qi++) {
              await page.locator(`#qcard_${qi} button.neu-step-pill`).nth(EN_CORRECT_ANSWERS[qi]).click();
            }
            await page.locator('#app-root button', { hasText: 'Submit Post-Test' }).click();

            await page.waitForSelector('#app-root canvas', { state: 'visible' });
            await page.waitForTimeout(450);

            const canvasInfo = await page.evaluate(() => {
              const cv = document.querySelector('#app-root canvas');
              if (!cv) return { ok: false, w: 0, h: 0 };
              const ctx = cv.getContext('2d');
              const data = ctx.getImageData(0, 0, Math.min(200, cv.width), Math.min(200, cv.height)).data;
              let nonWhite = 0;
              for (let i = 0; i < data.length; i += 4) {
                if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) nonWhite += 1;
              }
              return { ok: cv.width >= 1000 && nonWhite > 50, w: cv.width, h: cv.height, nonWhite };
            });
            collector.assert(canvasInfo.ok, `Canvas ใบประกาศฯ ไม่ได้วาดภาพจริง (${JSON.stringify(canvasInfo)})`);

            await page.locator('[aria-label="Switch certificate language"] button', { hasText: 'ไทย' }).click();
            await page.waitForTimeout(250);
            const verifyHref = await page.locator('a', { hasText: 'Verify QR' }).getAttribute('href');
            collector.assert(Boolean(verifyHref && verifyHref.includes('verify.html?code=RJC-2027-')), `ลิงก์ตรวจ QR ไม่ถูกต้อง: ${verifyHref}`);

            return `Post-test ผ่าน 100% • Canvas วาดสมบูรณ์ (${canvasInfo.w}×${canvasInfo.h}px) • ลิงก์ ${verifyHref}`;
          },
          page
        );
      }
    }

    await desktopCtx.close();

    // ========================================================================
    // SUITE 3: THAI CLINICAL TRACK ON MOBILE VIEWPORT (390×844)
    // ========================================================================
    if (!OPTS.smokeOnly && !isPortalDomainTarget) {
      const classroomUrl = `${baseUrl}/${detectedClassroomFile}`;
      const mobileCtx = await browser.newContext({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
        locale: 'th-TH'
      });
      const mPage = await mobileCtx.newPage();
      mPage.setDefaultTimeout(OPTS.timeoutMs);
      const mErrors = [];
      mPage.on('pageerror', (err) => mErrors.push(err.message || String(err)));
      await attachZeroPollutionNetworkShield(mPage);

      await collector.runCase(
        'E2E-TH-MOBILE',
        'เส้นทางบุคลากรไทย (TH) บนจอมือถือ 390×844: เลขใบประกอบฯ ➔ OTP ➔ เข้าห้องเรียน ไร้ล้นจอ',
        async () => {
          await mPage.goto(classroomUrl, { waitUntil: 'networkidle' });
          await mPage.waitForSelector('#app-root[data-mounted="true"]', { timeout: 20000 });
          await dismissKeynoteWelcomeOverlayIfVisible(mPage);
          await mPage.waitForSelector('.hero-lang-capsule', { state: 'visible' });
          await mPage.locator('.hero-lang-capsule button', { hasText: 'ภาษาไทย' }).tap();

          await mPage.waitForSelector('input[placeholder="เช่น 4511128901"]', { state: 'visible' });
          await mPage.fill('input[placeholder="เช่น 4511128901"]', '4511998877');
          await mPage.locator('#app-root button[type="submit"]').tap();

          await mPage.waitForSelector('input[placeholder="เช่น พว.ใจดี มีเมตตา"]', { state: 'visible' });
          await mPage.fill('input[placeholder="เช่น พว.ใจดี มีเมตตา"]', 'พว.ทดสอบ อัตโนมัติ');
          await mPage.fill('input[placeholder="เช่น รพ.ราชวิถี"]', 'โรงพยาบาลราชวิถี');
          await mPage.fill('input[placeholder="name@hospital.go.th"]', 'qa.thai@rajavithi.go.th');
          await mPage.locator('#app-root button[type="submit"]').tap();

          await mPage.waitForSelector('input[aria-label="OTP digit 1"]', { state: 'visible' });
          for (let i = 1; i <= 6; i++) {
            await mPage.fill(`input[aria-label="OTP digit ${i}"]`, '9');
          }
          await mPage.locator('#app-root button[type="submit"]').tap();
          await mPage.waitForSelector('text=สารบัญบทเรียน', { state: 'visible' });

          const overflow = await mPage.evaluate(
            () => document.documentElement.scrollWidth > window.innerWidth + 3
          );
          collector.assert(!overflow, 'พบการล้นจอด้านข้าง (Horizontal Scroll) บนหน้าจอมือถือ 390px');
          collector.assert(mErrors.length === 0, 'พบ JS PageError บนมือถือ: ' + mErrors.join(' | '));
          return 'ลงทะเบียนบุคลากรไทย + Mock OTP + แสดงผลห้องเรียนบนมือถือ 390×844 ผ่านสมบูรณ์';
        },
        mPage
      );

      await mobileCtx.close();
    }

    // ========================================================================
    // SUITE 4: SMART DOMAIN-AWARE MULTI-PAGE SMOKE GUARD
    // ========================================================================
    let candidatePages = ['onsite.html', 'verify.html', 'aiskilllab.html', 'executive.html', 'admin.html', 'website.html'];
    if (OPTS.url) {
      if (isPortalDomainTarget) {
        candidatePages = ['website.html'];
      } else if (/learn\.coerj\.com/i.test(OPTS.url)) {
        candidatePages = ['onsite.html', 'verify.html', 'aiskilllab.html', 'executive.html', 'admin.html'];
      }
    }

    const smokeCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });

    for (const fileName of candidatePages) {
      if (!OPTS.url && !fs.existsSync(path.join(OPTS.dir, fileName))) continue;
      const sPage = await smokeCtx.newPage();
      sPage.setDefaultTimeout(18000);
      const sErrors = [];
      sPage.on('pageerror', (err) => sErrors.push(err.message || String(err)));
      await attachZeroPollutionNetworkShield(sPage);

      await collector.runCase(
        `SMOKE-${fileName.replace('.html', '').toUpperCase()}`,
        `ตรวจเกราะกันจอขาว & Error หน้า ${fileName}`,
        async () => {
          const res = await sPage.goto(`${baseUrl}/${fileName}`, { waitUntil: 'domcontentloaded' });
          collector.assert(res && res.status() < 400, `HTTP Status ${res ? res.status() : 'N/A'}`);
          await sPage.waitForTimeout(1600);
          const textLen = await sPage.evaluate(() => (document.body.innerText || '').trim().length);
          collector.assert(textLen > 30, `หน้า ${fileName} ขึ้นจอขาวหรือเนื้อหาไม่โหลด (ตัวอักษร = ${textLen})`);
          collector.assert(sErrors.length === 0, `พบ Uncaught Error: ${sErrors.join(' | ')}`);
          return `HTTP ${res.status()} • โหลดเนื้อหา ${textLen} ตัวอักษร • 0 PageErrors`;
        },
        sPage
      );

      await sPage.close();
    }

    await smokeCtx.close();
    await browser.close();

    // ========================================================================
    // 7. SUMMARY & REPORT EXPORT
    // ========================================================================
    const summary = collector.writeHtmlReport({
      baseUrl,
      classroomFile: detectedClassroomFile,
      shieldTelemetry
    });

    console.log('\n📊 ==============================================================');
    console.log(`   สรุปผลการทดสอบ: ผ่าน ${summary.passCount} / ${collector.results.length} รายการ | ไม่ผ่าน ${summary.failCount} รายการ`);
    console.log(`   🛡️ Network Shield: บล็อกเขียน Firestore ${shieldTelemetry.blockedWrites} ครั้ง | Mock OTP ${shieldTelemetry.mockedOtpCalls} | Mock AI ${shieldTelemetry.mockedAiCalls}`);
    console.log(`   📄 รายงานฉบับเต็ม (HTML): ${summary.htmlPath}`);
    console.log('==============================================================\n');

    process.exitCode = summary.failCount > 0 ? 1 : 0;
  } catch (fatal) {
    console.error('\n❌ QA Bot Fatal Error:', fatal);
    process.exitCode = 1;
  } finally {
    if (staticServer) {
      await new Promise((r) => staticServer.close(r));
    }
  }
}

main();
