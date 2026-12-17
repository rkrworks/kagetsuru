# Changelog

## v2.0.0 — KAGETSURU: Oath of the Last Sun
- Complete identity, narrative, and visual transformation from `backup/voidhollow_baseline` into an original Japanese dark-fantasy 2D action RPG.
- Added 9 interconnected regions, 12 replayable cutscenes, 6 side quests, 12 lore steles, 10 achievements, and dual-choice ending.
- Added Katana 3-hit combos, Charged Crimson Draw, Perfect Deflection/Parry with stagger & execution finishers, and 6 unique bosses + Boss Practice mode.
- Added Story/Normal/Veteran difficulty modes, Accessibility settings, 17 remappable controls, Graphics/Audio/FPS settings, and Portable JSON Save Export/Import with FNV-1a checksum & `.bak` recovery.
- Built 14-page official website in `website/public/` with native download archives and client-side save validator.

## v2.1.0 — Playable Browser Edition (`/play`)
- Added `website/public/play.html`, `website/public/game_web.js`, and `website/public/game_assets/` delivering a playable HTML5 Canvas 2D + Web Audio API edition on the website reusing the sprite sheets, 4K biome backgrounds, portraits, and WAV audio files.
- Supports all 9 interconnected regions, 6 bosses + Boss Practice selector, 12 cutscenes, 6 Talismans, 3-hit katana combos, Charged Crimson Draw, Perfect Deflect/Parry, Spirit Wave, Flask healing, `localStorage` autosave/backup, mobile touch controls, and portable FNV-1a JSON Save Export/Import compatible with the native C++ game.
- Updated `scripts/build_website.py` navigation, homepage hero CTA, and `/download` page to link to `/play`.
