# KAGETSURU — Testing & Verification Report

## 1. Compiler & Static Strictness
- Built `game/src/main.cpp` and `tests/test_kagetsuru.cpp` using `g++ -std=c++17 -O2 -Wall -Wextra -Werror -Igame/src -ldl`.
- Result: **0 warnings, 0 errors**.

## 2. Automated Engine & Save Suite (`make test`)
- **Config, Difficulty & Key Remapping**: Verified preset switching (`PRESET_LOW` -> `PRESET_HIGH`), Story Mode defaults (`50%` incoming damage, generous healing, timing assist), and persistent remapped scancodes.
- **Portable JSON Save System**: Verified serialization, parsing, FNV-1a checksum rejection when 1 byte is altered, and atomic `.bak` backup recovery.
- **World & Narrative Integrity**: Verified 12 cutscenes, 6 bosses, 4+ NPCs, 6+ lore steles, reflective water pools, breakable secret walls, and region boundary lookups (`0..8`).
- **Asset & Audio Pipeline**: Verified SDL2 + SDL2_image loading all `20/20` PNG textures and all `27/27` WAV audio tracks.

## 3. Live Render & Screenshot Verification
- Executed `./build/kagetsuru --capture-shots website/public/media` on the live X11/Wayland display (`1280x720`).
- Observed live HUD FPS/frame-time telemetry (`FPS: 78`, `17.1 ms`), water reflections, Hokora shrine lighting, NPC Hotaru, Boss 1 arena, and cutscene dialogue portraits.
