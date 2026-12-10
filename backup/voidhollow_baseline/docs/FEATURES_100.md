# VOIDHOLLOW: Vessel of Ash — 100-Feature Upgrade Program

## A. Character & Animation (1–15)
1. High-resolution 256x256 vector-illustrated protagonist sprite sheet (`assets/sprites/player_sheet.png`).
2. 4-directional & directional attack artwork (Horizontal Combo 1–3, Up-slash, Down-pogo).
3. 4-frame animated breathing idle (`ANIM_IDLE`).
4. Smooth walking/running locomotion cycle (`ANIM_WALK`) with acceleration/deceleration.
5. Distinct jump anticipation, ascent, and falling animation states.
6. Compression landing animation (`ANIM_LAND`) with landing dust particles.
7. Secondary 10-node dynamic cape physics trail.
8. Detailed forged nail artwork in every combat frame.
9. 3-hit sword combo animations (`ATK1`, `ATK2`, `ATK3`).
10. Layered crescent weapon trails (`drawSlashArc`).
11. Dash anticipation + dash streak + ghost afterimages (`ANIM_DASH_ANTIC`, `ANIM_DASH`).
12. High-quality spell casting animation (`ANIM_SPELL`, `ANIM_DIVE`).
13. Focus healing animation with pulsing aura (`ANIM_HEAL`).
14. Damage flash & recoil/knockback states (`ANIM_HURT`).
15. Unique death shatter (`ANIM_DEATH`) and bench respawn / victory pose (`ANIM_VICTORY`).

## B. Enemy & Boss Graphics (16–30)
16–21. Remastered high-res sprites in `assets/sprites/enemies_sheet.png` for Husk, Vengefly, Moss Knight, Spore Shroom, Mantis Warrior, and Kingsmould.
22–24. Remastered 384x384 multi-frame boss sheets (`boss_false_knight.png`, `boss_mantis_sovereign.png`, `boss_hollow_sovereign.png`).
25. Animated boss entrance cinematics with camera pan, roar, and title overlay.
26. Unique phase-scaled boss attack animations (slams, dash-slashes, void pillars, radiant spears).
27–28. Improved enemy aggro, wall collision, shield-blocking, and ranged/aerial patterns.
29. Particle burst & floating feedback on enemy deaths.
30. Readable boss telegraphs (windup mace glow, floor pillar preview columns).

## C. Environment & World (31–45)
31–33. 3840x1080 4K-width parallax backdrops for Crossroads, Fungal Sanctum, and Abyssal Spire.
34–35. Multi-layer parallax ruins, mountain silhouettes, and cathedral arches.
36. Layered atmospheric ground fog pass.
37. Dynamic radial lighting around lanterns, crystals, benches, and the player.
38. Animated swaying foreground flora (`OBJ_FLORA`) & pulsing bouncy mushrooms.
39. Glowing crystal clusters (`OBJ_CRYSTAL`).
40. Reflective underground water pools (`TILE_WATER`) with inverted player reflections.
41. Swaying animated lanterns (`OBJ_LANTERN`).
42–43. Textured stone, moss, fungal, obsidian, and platform tiles (`tiles_props.png`).
44. Biome-tinted drifting ambient embers.
45. Configurable multi-layer parallax scrolling.

## D. Combat & Gameplay (46–60)
46. Three-hit nail combo system with combo window & boosted finisher.
47–50. Input buffering, coyote time, directional hitboxes, hitstop freeze frames, and floating damage text.
51. Responsive dash with anticipation and air-dash reset on land/pogo.
52. Air-combo & mid-air directional attack chaining.
53. Down-slash pogo off spikes, enemies, and bosses.
54–55. Soul charging + 3 spell variations: Vengeful Spirit, Descending Dive, and Abyss Shriek.
56. Focus heal rings, particles, chime, and floating `+1 MASK` indicator.
57–59. Boss/mini-boss stagger meter, exposed weak-point kneel state, and 2x Execution finishers.
60. Optional **Relaxed Combat Difficulty** toggle in Settings.

## E. World & Progression (61–70)
61–63. Expanded 210x46 world preserving original layout plus 3 breakable-wall secret chambers.
64–67. Collectible Relics, extra Lore Tablets, environmental storytelling props, and hidden treasure vaults.
68. Two optional Mini-Bosses: **Brooding Mawlek** and **Soul Warrior**.
69–70. Six Charms + 3 active Charm Synergies (*Tempest Edge*, *Abyssal Resonance*, *Unbroken Vessel*) + Abyss Shriek shrine reward.

## F. Visual Effects (71–80)
71–76. Sword spark particles, soul wisps, magical glows, directional hit impacts, embers, and landing dust.
77–80. Smooth screen fade transitions, boss entrance cinematics, lookahead camera smoothing, and configurable screen shake.

## G. UI & Presentation (81–90)
81–83. Redesigned Main Menu, animated Title Screen with sprite preview, and crisp shadowed pixel typography.
84–86. Horned Mask health indicators, pulsing Soul Vessel orb, and phase-reactive Boss Health Bar.
87–90. Biome entry banners, Pause Menu, full-screen Settings UI, and Charm & Synergy menu.

## H. Technical & QoL (91–100)
91–92. 16 remappable keyboard controls with conflict detection and Reset Defaults.
93–94. Atomic 3-slot save/load system with delete confirmation, FNV-1a corruption check, versioning, playtime, deaths, and completion %.
95–99. 5 Graphics Presets + 15 individual options, 6 resolutions, 3 display modes, 4 audio sliders, live FPS/ms monitor, and `O` Auto-Optimize.
100. Automated C++ test suite (`tools/test_suite.cpp`) + real-display & headless verification.
