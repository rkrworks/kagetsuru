# KAGETSURU — 100 Improvement Targets Implementation Matrix

All 100 targets from §16 are implemented across `game/src/`, `game/assets/`, `game/audio/`, `website/`, `tests/`, and `docs/`:
- **1–15 (Character & Animation)**: `kage_sheet.png` (256×256 frames), katana, idle breathing, walk/run, jump/fall, wall movement, dash + afterimages, 3-hit + charged + deflect animations, heal/hurt/death/victory poses (`KageAnim` + `kageCell`).
- **16–30 (Enemies & Bosses)**: `yokai_enemies.png` (10 archetypes), 6 boss sheets (`boss_*.png`), stagger/telegraphs, phase transitions, entrance cinematics, victory rewards, death particles, arena locks, and Boss Practice mode.
- **31–45 (World & Exploration)**: All 9 regions (`REGIONS[0..8]`), breakable hidden passages, Hokora checkpoints, World Map UI, 4 interactive NPCs, 6 side quests, 12-entry Lore Archive.
- **46–60 (Combat & Progression)**: Buffered hit detection, hit-stop, knockback, combo counter, layered slash arcs, Flask + Spirit healing, Spirit Wave/Veil Dive/Gale Whirl, 6 Talismans, Katana Lv.1–4 Forges, Health/Spirit upgrades, Koku currency, Relics, 10 Achievements.
- **61–70 (Story & Cinematics)**: Complete Narrative Bible, opening awakening, 12 cutscenes with Story Archive replay, character arcs, dialogue ticks, 3 foreshadowed twists, emotional/silence scenes, dual-choice ending.
- **71–80 (Audio & Visuals)**: Dynamic radial lighting, glow, weather/combat particles, atmospheric fog, rain/snow/embers/petals, screen fade transitions, configurable screen shake, 27 original Hirajoshi/taiko WAV files, 5-channel audio mixer.
- **81–90 (UI & UX)**: Redesigned Japanese dark-fantasy Main Menu, HUD, Pause Menu, Inventory/Talismans, World Map, Quest Journal, Save Management, Graphics Settings, Audio Settings, Accessibility.
- **91–100 (Technical & Release)**: Autosave/Hokora save, Manual Save Management, Portable JSON Export & Import (`save.hpp`), 17-key remapping, Iris Xe optimization, Linux native & source packages, automated C++ test suite, 14-page official website, GitHub repository, and Vercel production deployment.
