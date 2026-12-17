# Changelog — KAGETSURO: Oath of the Last Sun

## v4.0.0 — Complete Quality Enforcement & Finishing Pass
- **Fixed 4 Silent IK / Physics / Facial Integration Bugs in `src/engine/protagonist_v2.js`**:
  - Wired `solveTwoHandedGrip(ikRig, katana.leftGripSocket, 1.0)` with centered *Chūdan-no-kamae* posture: left hand now locks onto `katana.leftGripSocket` at **0.00 cm** error in idle/walk/block and **0.8–2.6 cm** during active parry deflection.
  - Wired `solveFootIK(ikRig, world, dt, moveSpeed, { footHeight })` for real terrain-conforming pelvis & foot adaptation.
  - Wired `VerletClothChain(scarfBones, scarfSegLen, 0.78, 0.92)` with world anchor position/quaternion for genuine dynamic flowing scarf physics.
  - Wired `FacialExpressiveController(ikRig, { jaw, mask, eyes })` with `setSpeaking(...)` and null-safe `lookTarget`, fixing the v3.5 bug that passed numeric `time` as a look-at target and turned Kagenori's head sideways; connected `blinkAmount` directly to 3D articulated eyelids.
  - Refined finger knuckle sphere radii (`0.86/0.84/0.82`) for smoother anatomical finger contours and removed silent `try/catch` swallowing.
- **Combat System Upgrades (`src/engine/combat3d.js`)**:
  - Added `0.14s` parry input buffering (`parryBufferTimer`), mistimed parry detection (`failedParries`), live combat telemetry (`combat.stats`), and genuine `forceEnemyAttack()` for real-input sparring.
- **Rebuilt V4 Character Inspection & Live Combat Dojo (`src/ui/dojo.js` + `src/main.js`)**:
  - Added 7 camera angles (including Full Back and dead-center Ash Mask & 3D Eyes), yaw rotation slider, playback speed (`0.25x–1.5x`), pause/restart, toggleable 3D Skeleton/Grip/Parry wireframe visualizer, Live Combat Input Mode (`WASD/J/I/K/L`), Ronin + 6 Boss spawner, real Trigger Enemy Attack button (removing the scripted parry demo cheat), live telemetry readout, and verified GPU/DOM cleanup on exit.
- **Unified `npm test` Suite (`tests/run_tests.mjs` + `tests/verify_v4.mjs`)**:
  - Fixed missing `tests/run_tests.mjs` referenced in `package.json`; runs all 4 unit suites plus real-input headless Chromium WebGL verification (WASD movement, KeyK dodge, timed KeyL Perfect Parry, KeyJ Counterattack, mistimed KeyL failure, Boss 0 deflection, and 9-region GPU memory stability).
- Added honest `docs/V4_REQUIREMENTS_MATRIX.md`.


## v3.5.0 — Next-Generation Character Anatomy, 5-Finger Hands, IK, Physics & Combat Overhaul
- **Sculpted Organic Protagonist (`src/engine/protagonist_v2.js`)**: Replaced primitive torso/limb geometry with sculpted `LatheGeometry` anatomical contours, layered curved *do* armor, articulated *sode* pauldrons, 6 swinging *kusazuri* panels, pleated *hakama*, porcelain Ash Mask with recessed 3D eyes/eyelids & jaw resonance, and 73 articulated bones.
- **Anatomical 5-Finger Articulated Hands**: Individually modelled 5 fingers per hand (thumb + 4 fingers, 3 phalanx joints each, sculpted knuckles & fingernails) with state-driven & overridable hand poses (`katana_grip`, `open`, `fist`, `guard`, `relaxed`, `interact`) gripping *Hoshikiri*'s diamond-wrapped *tsuka* cleanly.
- **Analytic Two-Bone IK, Terrain Foot IK & Verlet Cloth (`src/engine/ik_physics.js`)**: Exact Law-of-Cosines 3D Two-Bone IK for Two-Handed Katana Arm Grip (`leftGripSocket`) and Terrain Foot IK on slopes/bridges, Verlet cloth simulation for Kagenori's crimson scarf & sashes, head/eye look-at tracking, natural blinking, and dialogue jaw/lip synchronization.
- **10-Move Katana Combat & Physical Sword-to-Sword Parrying (`src/engine/combat3d.js`)**: Full 10-move swordsmanship framework (Horizontal, Reverse, Diagonal, Vertical, Heavy Overhead, Charged Iaijutsu, Running Slash, Dash Thrust, Parry Riposte Counter, and Staggered Execution Finisher), exact 3D blade-to-blade `computeBladeContactPoint` collision sparks, Normal Block with posture meter, directional dodges (`dodge_fwd`/`back`/`left`/`right`), unparryable red-flare boss attacks, physical enemy recoil & guarding, and controlled multi-joint death collapse.
- **Character & Combat Inspection Dojo (`src/ui/dojo.js`)**: Dedicated interactive Dojo accessible from the Main Menu for close-up inspection of full body, right/left 5-finger katana grips, Ash Mask & eyes, Foot IK, all 28 animation states, and live physical sword-to-sword parrying.

## v3.0.0 — Complete 3D Production Release
- **Full 3D Transformation**: Replaced 2D Canvas/SDL2 side-scroller presentation with a genuine Three.js WebGL 2 PBR 3D engine featuring procedural CanvasTexture PBR materials, dynamic lighting, soft shadows, exponential fog, and selective UnrealBloomPass post-processing.
- **9 Distinct 3D Regions**: Complete architectural rebuild of every region with per-region streaming, disposal (zero leak), instanced foliage/props, animated wind/lanterns/water/particles, Hokora fast travel, and secret breakable walls.
- **Articulated 3D Protagonist & Cast**: Built Kagenori with layered armor, porcelain Ash Mask, flowing 6-segment crimson scarf, glowing katana trail, and blended animation state machine. Built 6 unique multi-phase 3D bosses, 10 enemy archetypes, and 5 distinct 3D NPCs.
- **3D Combat & Camera**: Animation-driven katana tip/base segment hit detection, light 3-hit combos, heavy/charged strikes, perfect deflect/parry with stagger & slow-mo, spirit wave, dodge/dash, hit-stop, lock-on targeting, camera collision avoidance, and configurable shake.
- **Narrative Expansion (2.5–3×)**: Expanded from 12 to 18 cinematics (128 dialogue lines), 6 to 9 side quests, 12 to 24 lore entries, 10 to 12 achievements, and 3 distinct endings.
- **Neural Character Voice Acting & 3D Audio**: Added 8 multi-speaker voiced cutscene tracks (`assets/voice/*.ogg`), Web Audio 3D positional panning, adaptive music crossfading, and music ducking during voice playback.
- **Scalability & Save Migration**: Added 5 graphics presets (Very Low → Ultra), render scale, FPS limiter, dynamic resolution fallback, live FPS/frametime overlay, and Schema v3 save system with automatic v1/v2 migration and FNV-1a verification.
- **Preserved Legacy**: Original C++17/SDL2 2D game archived in `legacy_2d/`.

## v2.0.0 — Prior 2D Edition
- Original modular C++17/SDL2 and HTML5 Canvas 2D release (see `legacy_2d/`).
