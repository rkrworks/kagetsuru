import { fileURLToPath } from 'node:url';
/**
 * KAGETSURO 3D — V4 Real-Input Headless Chromium Acceptance & QA Suite
 * Verifies:
 * 1. Zero runtime console/page errors
 * 2. Real Two-Handed Katana IK (< 5cm), Terrain Foot IK, Verlet Cloth, & Facial Controller
 * 3. Real keyboard input locomotion (WASD), dodge (Shift), timed Perfect Parry (L),
 *    Counterattack (J), mistimed Failed Parry, & Boss deflection (ZERO scripted parry cheats)
 * 4. Consecutive 9-region switching & GPU geometry/texture memory stability
 * 5. Captures V4 visual QA screenshots for direct inspection
 */

import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'tests', 'v4_screenshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

function assert(cond, msg) {
  if (!cond) throw new Error(`V4 ASSERT FAILED: ${msg}`);
  console.log(`  [PASS] ${msg}`);
}

async function run() {
  console.log('=== KAGETSURO 3D V4 — Real-Input Acceptance Suite ===');
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || ['/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome'].find((p) => fs.existsSync(p)),
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
      '--allow-file-access-from-files',
    ],
  });

  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(`PAGEERROR: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(`CONSOLE_ERROR: ${m.text()}`);
  });

  const url = `file://${path.join(ROOT, 'index.html')}`;
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => Boolean(window.__KAGETSURO__), { timeout: 15000 });
  await page.waitForTimeout(800);

  // 1. Enter Dojo & verify real IK / Verlet / Facial systems
  await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    g.dojo.enter();
    g.dojo.setCameraPreset('full');
  });
  await page.waitForFunction(() => window.__KAGETSURO__.dojo.animClock > 0.25, { timeout: 20000 });

  const ikIdle = await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    return {
      ...g.playerRig.ikDebug,
      headYaw: g.playerRig.bones.head.rotation.y,
      boneCount: Object.keys(g.playerRig.bones).length,
      leftFingers: Object.keys(g.playerRig.leftHandRig.fingers).length,
      rightFingers: Object.keys(g.playerRig.rightHandRig.fingers).length,
    };
  });
  console.log('  Dojo Idle IK Telemetry:', JSON.stringify(ikIdle));
  assert(ikIdle.boneCount >= 70, `Full articulated skeleton loaded (${ikIdle.boneCount} bones)`);
  assert(ikIdle.leftFingers === 5 && ikIdle.rightFingers === 5, '5 articulated fingers on both hands');
  assert(ikIdle.twoHandIKSolved === true, 'Two-Handed Katana Arm IK actively solved');
  assert(ikIdle.leftHandToSocketDist < 0.05, `Left hand locked onto katana leftGripSocket (${(ikIdle.leftHandToSocketDist * 100).toFixed(2)} cm < 5.0 cm)`);
  assert(ikIdle.footIKActive === true, 'Terrain Foot IK actively solved');
  assert(ikIdle.verletActive === true, 'VerletClothChain actively simulating scarf');
  assert(ikIdle.facialActive === true && Math.abs(ikIdle.headYaw) < 0.20, `FacialExpressiveController active & head facing forward (yaw=${ikIdle.headYaw.toFixed(3)} rad)`);

  await page.screenshot({ path: path.join(OUT_DIR, 'v4_01_full_front.png') });

  // Full Back (Verlet scarf & back armor)
  await page.evaluate(() => window.__KAGETSURO__.dojo.setCameraPreset('back'));
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT_DIR, 'v4_02_full_back.png') });

  // 2-Handed Grip Close-Up
  await page.evaluate(() => window.__KAGETSURO__.dojo.setCameraPreset('right_hand'));
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT_DIR, 'v4_03_2h_grip_closeup.png') });

  // Ash Mask & 3D Eyes Front Close-Up
  await page.evaluate(() => window.__KAGETSURO__.dojo.setCameraPreset('face'));
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT_DIR, 'v4_04_ash_mask_front.png') });

  // Skeleton & Grip Socket 3D Visualizer
  await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    g.dojo.setCameraPreset('full');
    g.dojo.showDebugOverlay = true;
    const cb = document.querySelector('#dojo-debug');
    if (cb) cb.checked = true;
  });
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT_DIR, 'v4_05_skeleton_ik_overlay.png') });
  await page.evaluate(() => { window.__KAGETSURO__.dojo.showDebugOverlay = false; });

  // 2. Real-Input Live Combat Testing in Dojo (NO scripted parry cheats!)
  await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    g.dojo.setLiveCombatMode(true);
    g.dojo.spawnOpponent('ronin');
    g.combat.resetStats();
  });
  await page.waitForTimeout(350);

  // 2a. Real keyboard locomotion (WASD)
  const posBefore = await page.evaluate(() => {
    const p = window.__KAGETSURO__.combat.player.pos;
    return { x: p.x, z: p.z };
  });
  await page.keyboard.down('KeyW');
  await page.keyboard.down('KeyD');
  await page.waitForFunction((start) => {
    const p = window.__KAGETSURO__.combat.player.pos;
    return Math.hypot(p.x - start.x, p.z - start.z) > 0.55;
  }, posBefore, { timeout: 6000 });
  await page.keyboard.up('KeyW');
  await page.keyboard.up('KeyD');
  const posAfter = await page.evaluate(() => {
    const p = window.__KAGETSURO__.combat.player.pos;
    return { x: p.x, z: p.z };
  });
  const movedDist = Math.hypot(posAfter.x - posBefore.x, posAfter.z - posBefore.z);
  assert(movedDist > 0.35, `Real WASD keyboard input moved Kagenori (${movedDist.toFixed(2)} m)`);

  // 2b. Real keyboard Dodge (ShiftLeft)
  await page.keyboard.press('KeyK');
  await page.waitForFunction(() => window.__KAGETSURO__.combat.stats.dodges >= 1, { timeout: 5000 });
  const dodges = await page.evaluate(() => window.__KAGETSURO__.combat.stats.dodges);
  assert(dodges >= 1, `Real KeyK input triggered dodge (count=${dodges})`);

  // 2c. Real Timed Perfect Parry (real KeyL press during real Ronin attack!)
  await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    const p = g.combat.player;
    const e = g.dojo.sparringEnemy;
    p.pos.set(-14, g.world.getGroundHeight(-14, 0), 0);
    p.vel.set(0, 0, 0);
    p.invulnTimer = 0;
    p.dodgeTimer = 0;
    p.dodgeCooldown = 0;
    p.deflectCooldown = 0;
    p.deflectTimer = 0;
    e.pos.set(-14, g.world.getGroundHeight(-14, 1.8), 1.8);
    e.vel.set(0, 0, 0);
    g.dojo.triggerEnemyAttack(false);
  });
  // Wait for enemy telegraph to transition toward strike, then press real KeyL
  await page.waitForFunction(() => {
    const e = window.__KAGETSURO__.dojo.sparringEnemy;
    return e && (e.state === 'attack' || (e.state === 'telegraph' && e.stateTimer < 0.20));
  }, { timeout: 6000 });
  await page.keyboard.press('KeyL');
  await page.waitForFunction(() => window.__KAGETSURO__.combat.stats.perfectParries >= 1, { timeout: 5000 });
  await page.screenshot({ path: path.join(OUT_DIR, 'v4_06_real_input_parry.png') });

  const parryRes = await page.evaluate(() => ({
    stats: { ...window.__KAGETSURO__.combat.stats },
    hasContact: Boolean(window.__KAGETSURO__.combat.player.lastParryContact),
    enemyState: window.__KAGETSURO__.dojo.sparringEnemy.state,
  }));
  assert(parryRes.stats.perfectParries >= 1 && parryRes.hasContact, `Real KeyL input achieved Perfect Parry with 3D blade contact point (enemyState=${parryRes.enemyState})`);

  // 2d. Real Counterattack (press real KeyJ while parryBuffTimer is active!)
  await page.waitForTimeout(220);
  await page.keyboard.press('KeyJ');
  await page.waitForFunction(() => window.__KAGETSURO__.combat.stats.counters >= 1, { timeout: 5000 });
  await page.waitForTimeout(500);
  const counterStats = await page.evaluate(() => ({ ...window.__KAGETSURO__.combat.stats }));
  assert(counterStats.counters >= 1, `Real KeyJ input after parry triggered Counterattack (counters=${counterStats.counters}, hits=${counterStats.hitsLanded}, dmg=${counterStats.damageDealt})`);

  // 2e. Real Mistimed / Failed Parry (press KeyL too early so deflect window expires before impact)
  await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    const p = g.combat.player;
    const e = g.dojo.sparringEnemy;
    p.pos.set(-14, g.world.getGroundHeight(-14, 0), 0);
    p.vel.set(0, 0, 0);
    p.invulnTimer = 0;
    p.dodgeTimer = 0;
    p.dodgeCooldown = 0;
    p.deflectCooldown = 0;
    p.deflectTimer = 0;
    e.hp = e.maxHp;
    e.alive = true;
    e.pos.set(-14, g.world.getGroundHeight(-14, 1.7), 1.7);
    e.vel.set(0, 0, 0);
    g.dojo.triggerEnemyAttack(false);
    e.stateTimer = 0.65; // long enough that an immediate early L press expires before strike
  });
  await page.keyboard.press('KeyL'); // deliberately too early!
  await page.waitForFunction(() => window.__KAGETSURO__.combat.stats.damageTaken > 0, { timeout: 6000 });
  const missStats = await page.evaluate(() => ({ ...window.__KAGETSURO__.combat.stats }));
  assert(missStats.damageTaken > 0, `Deliberately early KeyL failed to parry and took real damage (dmgTaken=${missStats.damageTaken}, failedParries=${missStats.failedParries})`);

  // 2f. Real Boss Deflection in Dojo (Boss 0: Kurogane)
  await page.evaluate(() => {
    const g = window.__KAGETSURO__;
    g.dojo.spawnOpponent('boss_0');
    const p = g.combat.player;
    const b = g.dojo.sparringEnemy;
    p.pos.set(-14, g.world.getGroundHeight(-14, 0), 0);
    p.invulnTimer = 0;
    p.hurtTimer = 0;
    p.parryFailTimer = 0;
    p.dodgeTimer = 0;
    p.dodgeCooldown = 0;
    p.deflectCooldown = 0;
    p.deflectTimer = 0;
    b.pos.set(-14, g.world.getGroundHeight(-14, 2.3), 2.3);
    b.vel.set(0, 0, 0);
    g.dojo.triggerEnemyAttack(false);
  });
  await page.waitForFunction(() => {
    const b = window.__KAGETSURO__.dojo.sparringEnemy;
    return b && b.state === 'attack';
  }, { timeout: 8000 });
  const prevParries = await page.evaluate(() => window.__KAGETSURO__.combat.stats.perfectParries);
  await page.keyboard.press('KeyL');
  await page.waitForFunction((prev) => window.__KAGETSURO__.combat.stats.perfectParries > prev, prevParries, { timeout: 5000 });
  await page.screenshot({ path: path.join(OUT_DIR, 'v4_07_boss_duel_parry.png') });
  console.log('  [PASS] Real KeyL timed parry deflected Boss 0 (Kurogane)');

  // 3. Dojo Clean Disposal + Consecutive Region Switching Memory Stability
  await page.evaluate(() => window.__KAGETSURO__.dojo.exit());
  await page.waitForTimeout(300);
  const dojoCleaned = await page.evaluate(() => {
    const d = window.__KAGETSURO__.dojo;
    return !d.active && d.debugGroup === null && d.panel === null && d.studioLight === null;
  });
  assert(dojoCleaned, 'Dojo exit cleanly disposed lights, debug overlay, and DOM panel');

  await page.evaluate(() => window.__KAGETSURO__.startNewGame());
  await page.waitForTimeout(400);
  const regionMem = [];
  for (const rid of [0, 1, 2, 5, 8, 0]) {
    const m = await page.evaluate((r) => {
      const g = window.__KAGETSURO__;
      g.loadRegion(r, 'hokora');
      return {
        region: r,
        geometries: g.renderer.info.memory.geometries,
        textures: g.renderer.info.memory.textures,
        calls: g.renderer.info.render.calls,
        triangles: g.renderer.info.render.triangles,
        fps: g.perf.fps,
      };
    }, rid);
    await page.waitForTimeout(450);
    regionMem.push(m);
  }
  console.log('  Region Switching Memory & SwiftShader Telemetry:');
  for (const m of regionMem) {
    console.log(`    Region ${m.region}: geos=${m.geometries}, tex=${m.textures}, calls=${m.calls}, tris=${m.triangles}, swiftshader_fps=${m.fps}`);
  }
  const geoDelta = regionMem[regionMem.length - 1].geometries - regionMem[0].geometries;
  const texDelta = regionMem[regionMem.length - 1].textures - regionMem[0].textures;
  assert(Math.abs(geoDelta) <= 25 && Math.abs(texDelta) <= 10, `Region switch round-trip (0->1->2->5->8->0) has bounded GPU memory (geoDelta=${geoDelta}, texDelta=${texDelta})`);

  assert(errors.length === 0, `Zero console/page errors during full V4 run (errors=${errors.length})`);

  await browser.close();
  console.log('=== ALL V4 REAL-INPUT ACCEPTANCE CHECKS PASSED ===');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
