import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';

const ROOT = path.resolve('.');
const OUT_DIR = path.join(ROOT, 'screenshots', 'overhaul');
fs.mkdirSync(OUT_DIR, { recursive: true });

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

async function waitFrames(n = 8) {
  await page.evaluate(
    (count) => new Promise((resolve) => {
      let i = 0;
      const step = () => { if (++i >= count) resolve(); else requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }),
    n
  );
}

console.log('Opening KAGETSURO 3D Overhaul v3.5 in Headless Chromium...');
await page.goto(`file://${path.join(ROOT, 'index.html')}`, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => Boolean(window.__KAGETSURO__), { timeout: 15000 });
await waitFrames(8);

// 1. Verify Kagenori v2 Anatomical Rig, 5-Finger Articulated Hands, IK & Combat Systems
const rigAudit = await page.evaluate(() => {
  const g = window.__KAGETSURO__;
  const rig = g.playerRig;
  const rFingers = rig.rightHandRig?.getFingerCount ? rig.rightHandRig.getFingerCount() : 0;
  const lFingers = rig.leftHandRig?.getFingerCount ? rig.leftHandRig.getFingerCount() : 0;
  const boneNames = rig.bones ? Object.keys(rig.bones) : [];
  const hasKatanaSockets = Boolean(rig.katana?.leftGripSocket && rig.katana?.bladeBaseSocket && rig.katana?.bladeTipSocket);
  const hasFacial = Boolean(rig.facial);
  return { rFingers, lFingers, boneCount: boneNames.length, hasKatanaSockets, hasFacial };
});
console.log('  Rig Audit:', JSON.stringify(rigAudit));
assert.equal(rigAudit.rFingers, 5, 'Right hand must have 5 individually modelled fingers');
assert.equal(rigAudit.lFingers, 5, 'Left hand must have 5 individually modelled fingers');
assert.ok(rigAudit.boneCount >= 16, 'Must have full articulated skeleton');
assert.equal(rigAudit.hasKatanaSockets, true, 'Katana must expose leftGripSocket, bladeBaseSocket, bladeTipSocket');
assert.equal(rigAudit.hasFacial, true, 'FacialExpressiveController must be attached');

// 2. Enter Character & Combat Dojo and capture close-up inspection shots
await page.evaluate(() => { window.__KAGETSURO__.dojo.enter(); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '01_dojo_full_body.png') });
console.log('  Captured 01_dojo_full_body.png');

await page.evaluate(() => { window.__KAGETSURO__.dojo.setCameraPreset('right_hand'); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '02_dojo_right_5finger_grip.png') });
console.log('  Captured 02_dojo_right_5finger_grip.png');

await page.evaluate(() => { window.__KAGETSURO__.dojo.setCameraPreset('left_hand'); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '03_dojo_left_5finger_ik.png') });
console.log('  Captured 03_dojo_left_5finger_ik.png');

await page.evaluate(() => { window.__KAGETSURO__.dojo.setCameraPreset('face'); });
await waitFrames(8);
await page.screenshot({ path: path.join(OUT_DIR, '04_dojo_ash_mask_eyes.png') });
console.log('  Captured 04_dojo_ash_mask_eyes.png');

await page.evaluate(() => {
  const d = window.__KAGETSURO__.dojo;
  d.currentAnim = 'atk_heavy';
  d.setCameraPreset('full');
});
await waitFrames(10);
await page.screenshot({ path: path.join(OUT_DIR, '05_dojo_heavy_slash.png') });
console.log('  Captured 05_dojo_heavy_slash.png');

// 3. Test Physical Sword-to-Sword Perfect Parry & Contact Point calculation!
const parryResult = await page.evaluate(() => {
  const g = window.__KAGETSURO__;
  g.dojo.spawnSparringPartner();
  g.dojo.triggerPerfectParryDemo();
  const c = g.combat.player.lastParryContact;
  const enemyState = g.dojo.sparringEnemy?.state;
  const parryBuff = g.combat.player.parryBuffTimer;
  return {
    hasContactPoint: Boolean(c && Number.isFinite(c.x) && Number.isFinite(c.y) && Number.isFinite(c.z)),
    contactY: c ? Number(c.y.toFixed(2)) : null,
    enemyState,
    parryBuffActive: parryBuff > 0,
  };
});
console.log('  Physical Parry Audit:', JSON.stringify(parryResult));
assert.equal(parryResult.hasContactPoint, true, 'Perfect parry must compute finite 3D blade contact point');
assert.ok(parryResult.enemyState === 'deflected' || parryResult.enemyState === 'stagger', 'Parried enemy must physically deflect or stagger');
assert.equal(parryResult.parryBuffActive, true, 'Perfect parry must grant riposte counter window');

await waitFrames(6);
await page.screenshot({ path: path.join(OUT_DIR, '06_dojo_physical_parry.png') });
console.log('  Captured 06_dojo_physical_parry.png');

// 4. Test all 25 animation states without NaN/errors
const animCheck = await page.evaluate(() => {
  const g = window.__KAGETSURO__;
  const states = [
    'idle', 'walk', 'run', 'sprint', 'stop_settle',
    'atk_horiz', 'atk_rev', 'atk_diag', 'atk_vert', 'atk_heavy', 'atk_charged',
    'atk_run', 'atk_dash', 'atk_counter', 'atk_finisher',
    'block', 'parry_perfect', 'parry_fail', 'dodge_fwd', 'dodge_back', 'dodge_left', 'dodge_right',
    'spirit', 'heal', 'interact', 'hurt', 'death', 'victory',
  ];
  let valid = 0;
  for (const st of states) {
    g.playerRig.updateAnimation(st, 0.016, 1.5, st === 'run' ? 5.8 : 0, { world: g.world, grounded: true, twoHandedIK: true, footIK: true });
    const pos = g.playerRig.group.position;
    if (Number.isFinite(pos.x) && Number.isFinite(pos.y) && Number.isFinite(pos.z)) valid++;
  }
  return { tested: states.length, valid };
});
console.log('  Animation State Check:', JSON.stringify(animCheck));
assert.equal(animCheck.valid, animCheck.tested, 'All animation states must update cleanly without NaN');

await browser.close();

if (errors.length > 0) {
  console.error('\nRUNTIME ERRORS:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('\nALL OVERHAUL QA CHECKS PASSED WITH ZERO RUNTIME ERRORS!');
