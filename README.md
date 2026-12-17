# KAGETSURO: Oath of the Last Sun — 3D Production Release v3.0.0

> *"When the sun forgets the living, the dead remember every oath."*

A complete 3D Japanese dark-fantasy action RPG transformation of **KAGETSURO: Oath of the Last Sun**, powered by a custom **Three.js WebGL 2 PBR engine** bundled into a zero-CDN, fully offline launchable package (plus the preserved original C++17/SDL2 2D edition in `legacy_2d/`).

## Quick Start (One-Command Launch)

### Linux / macOS
```bash
./launch.sh
```
Opens a zero-dependency local HTTP server on `http://127.0.0.1:4173` and launches your browser.
(Rebuild anytime after editing `src/` with `./build.sh` or `npm run build`.)

### Windows
Double-click `launch.bat` (requires Node.js 18+).

### Run Automated Verification Tests
```bash
npm test
# or: node tests/unit_tests.mjs
```

## Architecture & Engine Selection
**Why Three.js WebGL 2 (ESBuild Single-Bundle) instead of Godot 4?**
Neither Godot 4, `cmake`, nor `blender` was available on the build host, whereas **Node.js, Chromium (WebGL 2), `g++`, and `ffmpeg`** were installed. A modular Three.js WebGL 2 PBR architecture gives:
- Genuine 3D articulated characters, bosses, environments, lighting, shadows, and bloom.
- Zero external CDN dependencies (`dist/bundle.js`, 783 KB minified).
- Instant cross-platform portability (Linux, Windows, macOS) with integrated Intel Iris Xe and older GPU scalability via 5 graphics presets and optional dynamic resolution fallback.
- Native reuse of all 27 original WAV SFX/music clips, neural voice-acting OGG tracks, and exact FNV-1a checksum compatibility with original Schema v2 saves (auto-migrated to Schema v3).

## Key Features Implemented
- **9 Distinct Explorable 3D Regions**: The Ashen Village, Crimson Bamboo Expanse, The Sunken Shrine, The Shattered Shogunate, The Snowbound Pass, Thousand Lantern City, Blood-Moon Battlefield, Realm Beneath the Veil, and Palace of the Last Sun — each with bespoke procedural PBR textures, instanced foliage/props, environmental particles, sky domes, lighting, Hokora Fast Travel, and secret breakable walls.
- **Articulated 3D Protagonist (Kagenori)**: Hierarchical skeletal rig, porcelain Ash Mask, layered obsidian-and-gold samurai armor, flowing 6-segment crimson scarf physics, *Hoshikiri* katana with glowing weapon trail ribbon, and smoothly blended animation states (`idle`, `walk`, `run`, `sprint`, `jump`, `fall`, `dash`, `atk1–3`, `heavy`, `charged`, `deflect`, `spirit`, `heal`, `hurt`, `death`, `victory`).
- **Third-Person Cinematic Camera**: Mouse orbit + right-drag + gamepad support, terrain/bounds collision avoidance, lock-on targeting & switching, boss encounter framing, cinematic cutscene orbits, recoil, FOV pulses, hit-stop, and configurable camera shake.
- **6 Uniquely Modelled 3D Bosses**: Oni-Kabuto Warden, Kitsune-no-Kage (9 articulated translucent tails + spirit orbs), Iron Shogunate Karakuri (rotating interlocking brass gears), Yuki-no-Kenshi, Lord Akatsuki, and Kurogane Munetaka (3 phases + colossal golden Solar Eclipse halo).
- **10 3D Enemy Archetypes & 5 3D NPCs**: Fallen Samurai, Ash Archer, Shadow Assassin, Crimson Ronin, Spirit Fox, Shrine Guardian, Armored Oni, Corrupted Monk, Veil Shadow, and Karakuri Automaton; Hotaru, Tadashi, Miko Ren, Mountain Hermit, and Lantern Courier.
- **2.5–3× Expanded Canonical Narrative**: 18 chapter cinematics (**128 dialogue lines**), 9 character side quests, 24 environmental lore chronicles, 12 achievements, and 3 endings — preserving 100% of the canonical Narrative Bible.
- **Character Voice Acting & 3D Audio**: 8 major dramatic cinematics voiced with distinct neural character voices (`assets/voice/*.ogg`: Kagenori, Hotaru, Tadashi, Miko Ren, Lord Akatsuki, Munetaka), plus all 27 original WAV SFX/ambience/music tracks, Web Audio 3D positional panning, adaptive music crossfading, music ducking during speech, subtitles, replay, and skip.
- **5 Graphics Presets & Performance Controls**: Very Low (0.65× scale, no shadows/bloom), Low, Medium (default for Intel Iris Xe), High, and Ultra — plus render scale slider, FPS limiter, dynamic resolution fallback targeting 30 FPS, and live telemetry overlay.
- **Portable Save System (`Schema v3`)**: 3 save slots with FNV-1a 32-bit integrity checksum, automatic `.bak` recovery, JSON export/import, and seamless migration from original 2D Schema v1/v2 saves.

## Known Limitations (Reported Honestly)
- **Voice Acting Coverage**: 8 of the 18 cinematics carry full neural two-speaker voice acting (`cs_01`, `cs_03`, `cs_06`, `cs_07`, `cs_09`, `cs_10`, `cs_11`, `cs_12`). The remaining 10 scenes use full subtitle playback with atmospheric music ducking and replayable dialogue timing.
- **Hardware Profiling**: Automated visual QA ran inside headless Chromium using **SwiftShader software WebGL rasterization** (measuring 2–3 FPS CPU-rasterized at 1280×720 Medium, with zero runtime errors). Native GPU hardware (e.g., Intel Iris Xe, GTX/RTX, Apple Silicon) was not attached to this build VM, so real-GPU 30/60 FPS numbers must be measured directly on target hardware using the built-in FPS/frametime overlay.
- **Native Engine**: Godot 4 and Blender were not installed on the build VM; the production 3D game is built on Three.js WebGL 2. The original C++17/SDL2 2D build is preserved in `legacy_2d/`.

## Controls
| Action | Key / Mouse |
| --- | --- |
| Move | `W` `A` `S` `D` |
| Sprint | `Left Shift` |
| Jump | `Space` |
| Camera Orbit | Mouse (dbl-click to lock) / Right-Drag / Gamepad R-Stick |
| Light Combo (3-hit) | `LMB` / `J` |
| Heavy / Charged Strike | `RMB` (hold for Charged) / `I` |
| Deflect / Parry | `L` |
| Dodge / Dash | `K` |
| Spirit Wave | `U` |
| Heal | `H` |
| Lock-On / Switch Target | `Q` / Middle-Click |
| Interact (NPC / Shrine / Portal) | `E` |
| Inventory & Katana Forge | `Tab` |
| World Map & Fast Travel | `M` |
| Quest Journal & Lore | `N` |
| Pause / Settings | `Esc` |
