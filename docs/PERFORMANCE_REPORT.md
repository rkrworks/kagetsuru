# KAGETSURO 3D — Performance, Architecture & Test Report

## 1. Automated Unit Test Results (`node tests/unit_tests.mjs`)
- **Suite 1 — Narrative Bible Expansion Integrity**: PASS
  - 9 regions, 6 bosses, 6 talismans, 6 relics, 9 expanded quests, 24 lore entries, 12 achievements, 18 cutscenes (**128 dialogue lines**), 5 NPCs, 3 endings.
- **Suite 2 — Graphics Presets & Difficulty Config**: PASS
  - Verified all 5 presets (`VERY LOW`, `LOW`, `MEDIUM`, `HIGH`, `ULTRA`) and 3 difficulty modes (`STORY`, `NORMAL`, `VETERAN`).
- **Suite 3 — Portable Save Schema v3, FNV-1a Checksum & Tamper Rejection**: PASS
  - Confirmed serialization, round-trip load, completion percentage calculation, and rejection of tampered checksum JSON.
- **Suite 4 — Legacy Schema v2 (2D C++17) -> Schema v3 (3D) Migration**: PASS
  - Confirmed automatic HP scaling, region preservation, koku/katana carryover, and visited region hydration.

## 2. Headless Chromium WebGL Visual QA (`tests/verify_3d.mjs`)
- **Browser**: Chromium 156 (SwiftShader software WebGL rasterizer, 1280×720, Medium preset)
- **Uncaught Runtime / Console Errors**: **0**
- **Scenes Captured & Verified (12/12)**:
  1. `01_main_menu.png` — Live 3D animated menu with Kagenori
  2. `02_region0_ashen_village.png` — Ashen Village + HUD
  3. `03_region1_crimson_bamboo.png` — Crimson Bamboo Expanse (220+ instanced stalks)
  4. `04_region2_sunken_shrine.png` — Sunken Shrine flooded basin
  5. `05_region4_snowbound_pass.png` — Snowbound Pass
  6. `06_region5_thousand_lantern_city.png` — Thousand Lantern City night canal
  7. `07_region6_blood_moon_battlefield.png` — Blood-Moon Battlefield (180+ instanced blades)
  8. `08_region7_realm_beneath_veil.png` — Realm Beneath the Veil (Yomi-no-Kage)
  9. `09_boss_oni_kabuto.png` — Boss #1: Oni-Kabuto Warden arena
  10. `10_boss_kitsune.png` — Boss #2: Kitsune-no-Kage (9 spirit tails)
  11. `11_boss_munetaka_palace.png` — Final Boss #6: Kurogane Munetaka beneath fractured Solar Eclipse
  12. `12_settings_ui.png` — Graphics, Audio, Difficulty & Controls Settings UI

## 3. Performance Note (Honest Hardware Measurement)
- Inside the headless Linux build VM (2 vCPU, **SwiftShader software CPU rasterization**, no physical GPU): 2–3 FPS (308–416 ms/frame) at 1280×720 Medium with bloom and shadows enabled.
- On real GPU hardware, **Medium** (0.90× render scale, 1024px shadows, instanced foliage/props, frustum culling, per-region asset streaming) is tuned for **Intel Iris Xe / entry dedicated GPUs targeting 1080p 30–60 FPS**. Older integrated GPUs should use **Low** or **Very Low** (0.65×–0.80× render scale, bloom off) and enable **Dynamic Resolution Fallback**.
