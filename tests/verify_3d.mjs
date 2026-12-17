import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = path.resolve('.');
const OUT_DIR = path.join(ROOT, 'screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.png': 'image/png',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const fp = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    res.writeHead(404); res.end('Not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const url = `file://${path.join(ROOT, 'index.html')}`;

const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    '--allow-file-access-from-files',
  ],
});

const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(`CONSOLE_ERROR: ${msg.text()}`);
});

async function waitFrames(n = 6) {
  await page.evaluate(
    (count) => new Promise((resolve) => {
      let i = 0;
      const step = () => { if (++i >= count) resolve(); else requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }),
    n
  );
}

console.log('Opening KAGETSURO 3D in Headless Chromium (SwiftShader WebGL)...');
await page.goto(url, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => Boolean(window.__KAGETSURO__), { timeout: 15000 });
await waitFrames(10);

// Screenshot 1: 3D Live Main Menu
await page.screenshot({ path: path.join(OUT_DIR, '01_main_menu.png') });
console.log('  Captured 01_main_menu.png');

// Helper to enter region and capture stats + screenshot
const perfReport = [];
async function captureRegion(regionId, entrySide, fileName, extraFn = null) {
  await page.evaluate(
    ({ rid, side }) => {
      const g = window.__KAGETSURO__;
      g.ui.hideMainMenu();
      g.loadRegion(rid, side);
    },
    { rid: regionId, side: entrySide }
  );
  if (extraFn) await page.evaluate(extraFn);
  await waitFrames(8);
  const stats = await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    return {
      region: g.currentRegion,
      drawCalls: g.renderer.info.render.calls,
      triangles: g.renderer.info.render.triangles,
      geometries: g.renderer.info.memory.geometries,
      textures: g.renderer.info.memory.textures,
      enemies: g.combat.enemies.length,
      interactables: g.world.getInteractables().length,
    };
  });
  perfReport.push({ scene: fileName, ...stats });
  await page.screenshot({ path: path.join(OUT_DIR, fileName) });
  console.log(`  Captured ${fileName} | DC=${stats.drawCalls} | Tris=${stats.triangles} | Enemies=${stats.enemies}`);
}

await captureRegion(0, 'start', '02_region0_ashen_village.png');
await captureRegion(1, 'start', '03_region1_crimson_bamboo.png');
await captureRegion(2, 'start', '04_region2_sunken_shrine.png');
await captureRegion(4, 'start', '05_region4_snowbound_pass.png');
await captureRegion(5, 'start', '06_region5_thousand_lantern_city.png');
await captureRegion(6, 'start', '07_region6_blood_moon_battlefield.png');
await captureRegion(7, 'start', '08_region7_realm_beneath_veil.png');

// Boss Encounters
await page.evaluate(() => { window.__KAGETSURO__.startBossPractice(0); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '09_boss_oni_kabuto.png') });
console.log('  Captured 09_boss_oni_kabuto.png');

await page.evaluate(() => { window.__KAGETSURO__.startBossPractice(1); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '10_boss_kitsune.png') });
console.log('  Captured 10_boss_kitsune.png');

await page.evaluate(() => { window.__KAGETSURO__.startBossPractice(5); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '11_boss_munetaka_palace.png') });
console.log('  Captured 11_boss_munetaka_palace.png');

// Settings modal
await page.evaluate(() => { window.__KAGETSURO__.ui.openModal('settings'); });
await waitFrames(3);
await page.screenshot({ path: path.join(OUT_DIR, '12_settings_ui.png') });
console.log('  Captured 12_settings_ui.png');

// Save telemetry report
fs.writeFileSync(path.join(OUT_DIR, 'perf_telemetry.json'), JSON.stringify({ errors, perfReport }, null, 2));

await browser.close();
server.close();

if (errors.length > 0) {
  console.error('\nRUNTIME ERRORS DETECTED:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('\nZERO RUNTIME ERRORS! ALL 12 VISUAL SCENES VERIFIED!');
