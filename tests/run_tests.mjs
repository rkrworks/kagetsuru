import { fileURLToPath } from 'node:url';
/**
 * KAGETSURO 3D — Unified `npm test` Runner (V4)
 * Executes:
 * 1. Core unit tests (Save v2->v3 migration, Narrative Bible counts, Config presets, IK math)
 * 2. Real-input Headless Chromium V4 Acceptance Suite (verify_v4.mjs)
 */

import { spawnSync } from 'node:child_process';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function runStep(label, scriptRel) {
  console.log(`\n>>> Running ${label} (${scriptRel})...`);
  const res = spawnSync(process.execPath, [path.join(ROOT, scriptRel)], {
    cwd: ROOT,
    stdio: 'inherit',
  });
  if (res.status !== 0) {
    console.error(`\n[FAIL] ${label} exited with code ${res.status}`);
    process.exit(res.status || 1);
  }
}

runStep('Core Unit Tests', 'tests/unit_tests.mjs');
runStep('V4 Real-Input Headless WebGL Acceptance Suite', 'tests/verify_v4.mjs');
console.log('\n[ALL TESTS PASSED] KAGETSURO 3D V4 verification complete.');
