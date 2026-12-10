# Changelog — VOIDHOLLOW: Vessel of Ash

## v2.0.0 — Ultimate 2D Remaster
- **Architecture**: Modularized monolithic prototype (`backup/voidhollow_original.cpp`) into `src/` headers (`sdl_api.hpp`, `config.hpp`, `audio.hpp`, `assets.hpp`, `save.hpp`, `world.hpp`, `entities.hpp`, `renderer.hpp`, `main.cpp`) with `Makefile` and `build.sh`.
- **Artwork**: Replaced primitive geometric placeholders with PyCairo-generated RGBA sprite sheets (`player_sheet.png`, `enemies_sheet.png`, `boss_false_knight.png`, `boss_mantis_sovereign.png`, `boss_hollow_sovereign.png`, `tiles_props.png`) and 3840x1080 4K-width parallax backgrounds (`bg_biome0..2.png`), loaded via `libSDL2_image-2.0.so.0`.
- **Audio**: Replaced single-buffer synth with 25 WAV assets (`assets/audio/*.wav`) and a multi-channel mixer with adaptive Exploration/Combat/Boss music, biome ambience, footsteps, layered combo slashes, and independent volume sliders.
- **Combat & Bosses**: Added 3-hit nail combo, air combos, Abyss Shriek spell, boss entrance cinematics, stagger & execution finishers, 2 optional mini-bosses (Brooding Mawlek, Soul Warrior), 6 charms with 3 synergies, breakable secret walls, and Relaxed Difficulty mode.
- **UI, Saves & Performance**: Added Title/Pause/Settings/Controls/Save-Slot menus, 16 remappable keys with conflict checking, 3 FNV-1a checksum-verified save slots, 6 resolutions, 3 display modes, 15 graphics toggles, FPS/ms HUD, and Auto-Optimize for integrated GPUs.

## v1.0.0 — Original Prototype (`backup/voidhollow_original.cpp`)
- Single-file C++ SDL2 action-platformer with 3 biomes, 6 enemy types, 3 multi-phase bosses, 4 charms, procedural geometry rendering, and synthesized SFX.
