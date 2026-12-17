# Changelog — KAGETSURO: Oath of the Last Sun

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
