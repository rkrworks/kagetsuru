import assert from 'node:assert/strict';
import {
  REGIONS, BOSS_INFO, TALISMANS, RELICS, QUESTS, LORE_ENTRIES, ACHIEVEMENTS, CUTSCENES, NPC_DIALOGUES, ENDINGS,
} from '../src/data/narrative.js';
import { GameSettings, GRAPHICS_PRESETS, DIFFICULTY_MODES } from '../src/core/config.js';
import {
  fnv1a32, createDefaultSaveData, serializeSaveJson, parseSaveJson, computeCompletionPercent,
} from '../src/core/save.js';

console.log('=== [1/4] Narrative Bible Expansion Integrity ===');
assert.equal(REGIONS.length, 9, 'Must have 9 regions');
assert.equal(BOSS_INFO.length, 6, 'Must have 6 bosses');
assert.equal(TALISMANS.length, 6, 'Must have 6 talismans');
assert.equal(RELICS.length, 6, 'Must have 6 relics');
assert.equal(QUESTS.length, 9, 'Must have 9 expanded quests');
assert.equal(LORE_ENTRIES.length, 24, 'Must have 24 expanded lore entries');
assert.equal(ACHIEVEMENTS.length, 12, 'Must have 12 achievements');
assert.equal(CUTSCENES.length, 18, 'Must have 18 expanded cutscenes');
assert.equal(ENDINGS.length, 3, 'Must have 3 endings');
assert.ok(Object.keys(NPC_DIALOGUES).length >= 5, 'Must have 5 NPCs');
const totalLines = CUTSCENES.reduce((acc, c) => acc + c.lines.length, 0);
console.log(`  PASS: 9 regions, 6 bosses, 18 cutscenes (${totalLines} dialogue lines), 9 quests, 24 lore, 3 endings.`);

console.log('=== [2/4] Graphics Presets & Difficulty Config ===');
const cfg = new GameSettings();
for (let p = 0; p <= 4; p++) {
  cfg.applyPreset(p);
  assert.equal(cfg.preset, p);
  assert.equal(cfg.renderScale, GRAPHICS_PRESETS[p].renderScale);
}
cfg.applyDifficulty(0);
assert.equal(cfg.incomingDmgPct, 50);
assert.equal(cfg.timingAssist, true);
cfg.applyDifficulty(2);
assert.equal(cfg.incomingDmgPct, 125);
console.log(`  PASS: 5 presets (Very Low -> Ultra) and ${DIFFICULTY_MODES.length} difficulty modes verified.`);

console.log('=== [3/4] Portable Save Schema v3, FNV-1a Checksum & Tamper Rejection ===');
const sd = createDefaultSaveData();
sd.koku = 777;
sd.katanaLevel = 3;
sd.bossesDefeated[0] = true;
sd.bossesDefeated[1] = true;
sd.relics[0] = true;
sd.questStage[0] = 2;
const json = serializeSaveJson(sd);
const okRes = parseSaveJson(json);
assert.equal(okRes.ok, true);
assert.equal(okRes.data.koku, 777);
assert.equal(okRes.data.katanaLevel, 3);
assert.equal(okRes.data.bossesDefeated[1], true);
assert.ok(computeCompletionPercent(okRes.data) > 10);

const tampered = json.replace('777', '999');
const badRes = parseSaveJson(tampered);
assert.equal(badRes.ok, false, 'Tampered JSON must fail FNV-1a checksum');
console.log('  PASS: FNV-1a serialization, round-trip load, and tamper rejection verified.');

console.log('=== [4/4] Legacy Schema v2 (2D C++17) -> Schema v3 (3D) Migration ===');
const legacyPayload = JSON.stringify({
  schemaVersion: 2,
  gameVersion: '2.0.0',
  region: 5,
  hp: 6,
  maxHp: 8,
  koku: 450,
  katanaLevel: 2,
  bossesDefeated: [true, true, true, true, false, false],
  talismansUnlocked: [true, true, false, true, false, false],
}, null, 2);
const legacyJson = `{\n  "checksum": ${fnv1a32(legacyPayload)},\n  "payload": ${legacyPayload}\n}`;
const migRes = parseSaveJson(legacyJson);
assert.equal(migRes.ok, true);
assert.equal(migRes.migratedFrom, 2);
assert.equal(migRes.data.schemaVersion, 3);
assert.equal(migRes.data.region, 5);
assert.equal(migRes.data.koku, 450);
assert.equal(migRes.data.maxHp, 133); // Scaled from 8 pips
assert.equal(migRes.data.regionsVisited[5], true);
console.log('  PASS: Schema v2 save migrated cleanly to 3D Schema v3!');

console.log('\nALL 4 AUTOMATED TEST SUITES PASSED!');
