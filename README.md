# KAGETSURU: Oath of the Last Sun

> *When the sun forgets the living, the dead remember every oath.*

A 2D Japanese dark-fantasy action RPG built in modular C++17 with dynamic SDL2 + SDL2_image rendering, 4K-width parallax biomes, vector-illustrated sprite sheets, Hirajoshi/taiko WAV audio, portable JSON saves, 9 interconnected regions, 6 multi-phase bosses, 12 major cinematics, and an official website.

## Project Layout
```text
├── game/
│   ├── src/          # C++17 engine modules (sdl_api, config, audio, assets, save, story, world, entities, renderer, main)
│   ├── assets/       # Sprites, 4K biome backgrounds, portraits
│   └── audio/        # 27 synthesized WAV SFX, ambience, and music tracks
├── website/          # Official 14-page website + real downloads & client-side save validator
├── docs/             # Narrative Bible, Save Format, Testing Report, 100 Targets, Credits, Changelog
├── tests/            # Automated C++ verification suite (tests/test_kagetsuru.cpp)
├── scripts/          # Build & procedural art/audio/website generators
├── backup/           # Original voidhollow baseline
└── Makefile
```

## Build & Run (Linux)
Requirements: `g++` (C++17), runtime `libSDL2-2.0.so.0`, and `libSDL2_image-2.0.so.0` (loaded via `dlopen`; no `-devel` headers needed).
```bash
./scripts/build.sh
./build/kagetsuru
```
Run automated tests:
```bash
make test
```

## Limitations (Reported Honestly)
- **WebAssembly / Emscripten & Windows Cross-Build**: Neither `emcc` nor `x86_64-w64-mingw32-g++` was installed on the build host, so a native Linux x86_64 binary (`kagetsuru-linux-x86_64.tar.gz`) and full reproducible source archive (`kagetsuru-source-v2.0.0.zip`) are provided instead of a WebAssembly port or `.exe`.
- **14-Hour Campaign Scope**: The narrative bible, 12 cutscenes, 6 side quests, 12 lore steles, 9 regions, 6 bosses, and Boss Practice archive are all implemented and playable; total real-world playthrough duration depends on player pacing, exploration, and difficulty mode rather than artificial padding.
