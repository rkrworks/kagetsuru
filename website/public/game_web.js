/* KAGETSURU: Oath of the Last Sun — Browser Edition (HTML5 Canvas 2D + Web Audio API)
 * Uses the exact same sprite sheets, 4K biome backgrounds, WAV audio tracks,
 * 9-region world, 6 bosses, 12 cutscenes, and portable JSON save schema as the C++ build. */
(() => {
  "use strict";

  const BASE_W = 1280, BASE_H = 720, TILE_SZ = 32, MAP_W = 416, MAP_H = 46;
  const TILE_EMPTY = 0, TILE_SOLID = 1, TILE_PLAT = 2, TILE_SPIKE = 3, TILE_GATE = 4, TILE_BOUNCE = 9, TILE_SECRET = 10, TILE_WATER = 11;
  const OBJ_HOKORA = 5, OBJ_LANTERN = 6, OBJ_STELE = 7, OBJ_TALISMAN = 8, OBJ_CRYSTAL = 9, OBJ_RELIC = 11, OBJ_NPC = 12, OBJ_FORGE = 13;

  const REGIONS = [
    { name: "THE ASHEN VILLAGE", sub: "WHERE THE SOLAR BELL FELL SILENT", x: 0 },
    { name: "CRIMSON BAMBOO EXPANSE", sub: "WHISPERS AMONG SCARLET STALKS", x: 44 },
    { name: "THE SUNKEN SHRINE", sub: "SUBMERGED PRAYERS OF THE FORGOTTEN", x: 90 },
    { name: "THE SHATTERED SHOGUNATE", sub: "RUINS OF KUROGANE DYNASTY", x: 136 },
    { name: "THE SNOWBOUND PASS", sub: "FROZEN CREST ABOVE THE CLOUDS", x: 182 },
    { name: "THOUSAND LANTERN CITY", sub: "WARM LIGHT OVER HOLLOW STREETS", x: 228 },
    { name: "BLOOD-MOON BATTLEFIELD", sub: "A THOUSAND BLADES REMEMBER", x: 274 },
    { name: "REALM BENEATH THE VEIL", sub: "YOMI-NO-KAGE UNBOUND", x: 320 },
    { name: "PALACE OF THE LAST SUN", sub: "THRONE OF KUROGANE MUNETAKA", x: 366 }
  ];

  const TALISMANS = [
    { name: "ASHEN BELL", desc: "Gain +50% Spirit energy per katana strike" },
    { name: "SWIFT WIND", desc: "Faster 3-hit katana combos & air recovery" },
    { name: "CRIMSON FLAME", desc: "Spirit techniques deal +55% bonus damage" },
    { name: "SOLAR EDGE", desc: "Extends katana reach & deflection window" },
    { name: "IRON CRANE", desc: "Longer invulnerability & +45% stagger power" },
    { name: "WISTERIA THORN", desc: "Unleashes spirit thorns when struck" }
  ];

  const CUTSCENES = [
    { title: "I. ASHEN AWAKENING", lines: [
      [-1, "NARRATION", "Ash drifts like winter snow over charred torii gates."],
      [1, "HOTARU", "You woke again, wanderer. Your mask still smells of smoke."],
      [0, "KAGENORI", "Six Solar Seals were stolen from the Shogunate. I will return them."],
      [1, "HOTARU", "Then carry my lantern. When the sun forgets the living, the dead remember every oath."]
    ]},
    { title: "II. THE FORGOTTEN BELL", lines: [
      [3, "MIKO REN", "Look at the stone stele. Every carved name has been worn smooth."],
      [0, "KAGENORI", "Who were these people?"],
      [3, "MIKO REN", "Neighbors. Daughters. Soldiers. When the Shogun stopped death, we lost memory in exchange."]
    ]},
    { title: "III. LANTERNS AT THE EDGE OF MIST", lines: [
      [2, "TADASHI", "Sit by the brazier, ronin. Even cursed blades grow cold in this rain."],
      [1, "HOTARU", "Tadashi's hands shake when he speaks of the Eclipse."],
      [2, "TADASHI", "A coward's hands always remember what his sword failed to protect."]
    ]},
    { title: "IV. THE CHILD'S WOODEN CRANE", lines: [
      [-1, "SILENCE", "Snow falls without sound beside a carved cedar origami crane."],
      [0, "KAGENORI", "It is only cedar... yet my hand remembers folding these wings."],
      [1, "HOTARU", "Hold onto small kindnesses, Kagenori. They will anchor you later."]
    ]},
    { title: "V. THE IMPERIAL PYRE", lines: [
      [0, "KAGENORI", "This ledger... the burning of Ashen Village was not yokai."],
      [0, "KAGENORI", "It bears the vermilion seal of Kurogane Munetaka himself."],
      [1, "HOTARU", "Do not look away. The First Solar Seal was forged from our ashes."]
    ]},
    { title: "VI. THE MASK CRACKS", lines: [
      [3, "MIKO REN", "Forgive me. I helped Munetaka strike the Bell twelve years ago."],
      [0, "KAGENORI", "The Shrine Keeper was the architect... yet my own heart feels guilty."]
    ]},
    { title: "VII. IDEOLOGIES IN CRIMSON", lines: [
      [4, "LORD AKATSUKI", "You restore the Seals thinking you save the living, blind fool."],
      [4, "LORD AKATSUKI", "Every Seal you rekindle burns souls in Thousand Lantern City!"]
    ]},
    { title: "VIII. SILENT TEA AFTER RAIN", lines: [
      [-1, "SILENCE", "Warm orange lanterns drift slowly down the canal below the rooftops."],
      [1, "HOTARU", "Akatsuki was not cruel. He refused to let the city pay for a lie."]
    ]},
    { title: "IX. THE SHATTERED OATH", lines: [
      [1, "HOTARU", "Look into my lantern, Kagenori. The names inside are your own sealed memories."],
      [0, "KAGENORI", "No... the blood on Hoshikiri was never enemy blood."]
    ]},
    { title: "X. TADASHI'S LAST STAND", lines: [
      [2, "TADASHI", "You were Kagetsuru — the Shogun's First Blade. Yet you masked yourself to stop serving him!"],
      [0, "KAGENORI", "I will not waste your courage, Tadashi."]
    ]},
    { title: "XI. THRONE OF THE LAST SUN", lines: [
      [5, "MUNETAKA", "My Shadow Crane returns at last. A kingdom of comforting lies is merciful."],
      [0, "KAGENORI", "A peace that forgets the dead is a prison for the living. Draw your blade."]
    ]},
    { title: "XII. DAWN OVER AOKIGAHARA", lines: [
      [-1, "NARRATION", "The Ash Mask shatters into light. Hotaru's flame rises into the morning sky."],
      [1, "HOTARU", "The Bell rings once more. Every name is remembered."],
      [0, "KAGENORI", "We will carry the weight of morning — together."]
    ]}
  ];

  const BOSS_NAMES = [
    "ONI-KABUTO WARDEN", "KITSUNE-NO-KAGE", "IRON SHOGUNATE GOLEM",
    "YUKI-NO-KENSHI", "LORD AKATSUKI", "KUROGANE MUNETAKA, THE LAST SUN"
  ];

  // FNV-1a compatible with C++ save.hpp
  function fnv1aStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i) & 0xff;
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const statusEl = document.getElementById("web-status");
  const diffSel = document.getElementById("web-difficulty");
  const bossSel = document.getElementById("web-boss-practice");
  const volRange = document.getElementById("web-volume");

  // Asset Preloader (20 PNGs + key WAVs)
  const imgs = {};
  const IMG_LIST = {
    kage: "/game_assets/sprites/kage_sheet.png",
    yokai: "/game_assets/sprites/yokai_enemies.png",
    boss0: "/game_assets/sprites/boss_onigashira.png",
    boss1: "/game_assets/sprites/boss_kitsune.png",
    boss2: "/game_assets/sprites/boss_karakuri.png",
    boss3: "/game_assets/sprites/boss_yukikenshi.png",
    boss4: "/game_assets/sprites/boss_akatsuki.png",
    boss5: "/game_assets/sprites/boss_munetaka.png",
    npcs: "/game_assets/sprites/npcs_sheet.png",
    portraits: "/game_assets/portraits/portraits.png",
    tiles: "/game_assets/sprites/world_tiles.png",
    bg0: "/game_assets/backgrounds/bg_0.png",
    bg1: "/game_assets/backgrounds/bg_1.png",
    bg2: "/game_assets/backgrounds/bg_2.png",
    bg3: "/game_assets/backgrounds/bg_3.png",
    bg4: "/game_assets/backgrounds/bg_4.png",
    bg5: "/game_assets/backgrounds/bg_5.png",
    bg6: "/game_assets/backgrounds/bg_6.png",
    bg7: "/game_assets/backgrounds/bg_7.png",
    bg8: "/game_assets/backgrounds/bg_8.png"
  };

  // Web Audio Engine using real WAV files from /game_assets/audio/
  let actx = null;
  let masterGain = null;
  const audioBufs = {};
  let currentMusicNode = null;
  let currentMusicKey = "";
  const WAV_LIST = {
    katana1: "/game_assets/audio/katana1.wav",
    katana2: "/game_assets/audio/katana2.wav",
    katana3: "/game_assets/audio/katana3.wav",
    parry: "/game_assets/audio/parry.wav",
    charged: "/game_assets/audio/charged.wav",
    hit_flesh: "/game_assets/audio/hit_flesh.wav",
    hit_crit: "/game_assets/audio/hit_crit.wav",
    boss_impact: "/game_assets/audio/boss_impact.wav",
    boss_roar: "/game_assets/audio/boss_roar.wav",
    jump: "/game_assets/audio/jump.wav",
    land: "/game_assets/audio/land.wav",
    dash: "/game_assets/audio/dash.wav",
    heal: "/game_assets/audio/heal.wav",
    spirit: "/game_assets/audio/spirit.wav",
    interact: "/game_assets/audio/interact.wav",
    death: "/game_assets/audio/death.wav",
    victory: "/game_assets/audio/victory.wav",
    mus_explore: "/game_assets/audio/mus_explore.wav",
    mus_boss: "/game_assets/audio/mus_boss.wav"
  };

  function unlockAudio() {
    if (!actx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      actx = new AC();
      masterGain = actx.createGain();
      masterGain.gain.value = (volRange ? Number(volRange.value) / 100 : 0.75);
      masterGain.connect(actx.destination);
      for (const [k, url] of Object.entries(WAV_LIST)) {
        fetch(url).then(r => r.arrayBuffer()).then(buf => actx.decodeAudioData(buf)).then(dec => {
          audioBufs[k] = dec;
          if (k === "mus_explore" && !currentMusicNode && state.mode === "play") setMusic("mus_explore");
        }).catch(() => {});
      }
    } else if (actx.state === "suspended") {
      actx.resume();
    }
  }
  function playSfx(key, gain = 0.75) {
    if (!actx || !audioBufs[key] || !masterGain) return;
    const src = actx.createBufferSource();
    src.buffer = audioBufs[key];
    const g = actx.createGain();
    g.gain.value = gain;
    src.connect(g); g.connect(masterGain);
    src.start(0);
  }
  function setMusic(key) {
    if (!actx || currentMusicKey === key || !audioBufs[key] || !masterGain) return;
    if (currentMusicNode) { try { currentMusicNode.stop(); } catch (_) {} }
    const src = actx.createBufferSource();
    src.buffer = audioBufs[key];
    src.loop = true;
    const g = actx.createGain();
    g.gain.value = 0.42;
    src.connect(g); g.connect(masterGain);
    src.start(0);
    currentMusicNode = src;
    currentMusicKey = key;
  }
  if (volRange) {
    volRange.addEventListener("input", () => {
      if (masterGain) masterGain.gain.value = Number(volRange.value) / 100;
    });
  }

  // World & State
  const tiles = Array.from({ length: MAP_H }, () => new Uint8Array(MAP_W));
  let objects = [], enemies = [], projs = [], parts = [], floatTexts = [], ghosts = [];
  const state = {
    mode: "loading", // loading | title | play | paused | inv | map | victory
    difficulty: 1,
    playtime: 0, deaths: 0, region: 0,
    bossesDefeated: [false, false, false, false, false, false],
    cutscenesSeen: new Array(12).fill(false),
    loreUnlocked: new Array(12).fill(false),
    questStage: [0, 0, 0, 0, 0, 0],
    achievements: new Array(10).fill(false),
    secretsBroken: [false, false, false, false],
    inCutscene: false, csId: 0, csLine: 0, csChars: 0, csTimer: 0,
    activeBossIdx: -1, bossIntroTimer: 0, deathTimer: 0, bannerTimer: 0,
    bannerTitle: "", bannerSub: "", loreText: "", loreTimer: 0,
    camX: 0, camY: 0, shakeTimer: 0, shakeMag: 0, hitstop: 0,
    practiceMode: false, practiceBossKind: 10
  };

  const P = {
    x: 224, y: 1048, w: 24, h: 38, vx: 0, vy: 0, dir: 1,
    grounded: false, wallDir: 0, coyote: 0, jumpBuf: 0,
    dashTimer: 0, dashCD: 0, airDashed: false,
    airDash: false, spiritSlash: false, veilDive: false,
    attackTimer: 0, attackCD: 0, attackDir: 0, comboStep: 0, comboWin: 0,
    chargeHold: 0, chargedStrike: false, hitThisSwing: false,
    deflectTimer: 0, deflectCD: 0, counterBuff: 0,
    invuln: 0, flash: 0, diveTimer: 0, spellTimer: 0,
    hp: 6, maxHp: 6, spirit: 40, maxSpirit: 100, healsLeft: 3, maxHeals: 3,
    koku: 0, katanaLevel: 1, checkpointX: 224, checkpointY: 1048,
    talismansUnlocked: [true, false, false, false, false, false],
    talismansEquipped: [true, false, false, false, false, false],
    relics: [false, false, false, false, false, false],
    animTime: 0
  };

  function setTile(x, y, t) { if (x >= 0 && x < MAP_W && y >= 0 && y < MAP_H) tiles[y][x] = t; }
  function getTile(x, y) { return (x < 0 || x >= MAP_W || y < 0 || y >= MAP_H) ? TILE_SOLID : tiles[y][x]; }
  function fillTile(x0, y0, w, h, t) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) setTile(x, y, t); }
  function isSolid(t, lock) { return t === TILE_SOLID || t === TILE_SECRET || (t === TILE_GATE && lock); }
  function regionAtX(px) { const tx = (px / TILE_SZ) | 0; for (let r = 8; r >= 0; r--) if (tx >= REGIONS[r].x) return r; return 0; }

  function addEnemy(kind, tx, ty, diff) {
    const boss = kind >= 10;
    let w = boss ? 56 : 28, h = boss ? 74 : 38;
    let hp = boss ? (210 + (kind - 10) * 40) : (kind === 6 ? 80 : 36);
    if (diff === 0) hp = Math.floor(hp * 0.72);
    if (diff === 2) hp = Math.floor(hp * 1.20);
    enemies.push({
      alive: true, kind, spawnX: tx, spawnY: ty, x: tx * TILE_SZ, y: ty * TILE_SZ - (h - TILE_SZ),
      w, h, vx: 0, vy: 0, dir: -1, hp, maxHp: hp, stagger: 0, maxStagger: boss ? 85 : 45,
      staggerTimer: 0, flash: 0, aiTimer: 0.7, attackCD: 0, state: 0, phase: 1, stateTimer: 0, animTime: 0, grounded: false, isBoss: boss
    });
  }

  function buildWorld(diff) {
    for (let y = 0; y < MAP_H; y++) tiles[y].fill(0);
    objects = []; enemies = [];
    fillTile(0, 0, MAP_W, 3, TILE_SOLID); fillTile(0, MAP_H - 2, MAP_W, 2, TILE_SOLID);
    fillTile(0, 0, 2, MAP_H, TILE_SOLID); fillTile(MAP_W - 2, 0, 2, MAP_H, TILE_SOLID);
    fillTile(2, 34, MAP_W - 4, 10, TILE_SOLID);

    // 0. Ashen Village
    fillTile(4, 34, 4, 1, TILE_WATER);
    objects.push({ tx: 7, ty: 33, type: OBJ_HOKORA, id: 0 }, { tx: 10, ty: 33, type: OBJ_NPC, id: 0 }, { tx: 14, ty: 33, type: OBJ_STELE, id: 0 });
    objects.push({ tx: 5, ty: 29, type: OBJ_LANTERN, id: 0 }, { tx: 18, ty: 29, type: OBJ_LANTERN, id: 0 });
    fillTile(16, 30, 5, 1, TILE_PLAT); fillTile(22, 27, 5, 1, TILE_PLAT);
    fillTile(22, 34, 8, 3, TILE_EMPTY); fillTile(22, 36, 8, 1, TILE_SPIKE); fillTile(25, 31, 2, 1, TILE_PLAT);
    fillTile(17, 21, 8, 1, TILE_PLAT); fillTile(8, 18, 7, 2, TILE_SOLID);
    objects.push({ tx: 11, ty: 17, type: OBJ_TALISMAN, id: 1 }, { tx: 9, ty: 17, type: OBJ_RELIC, id: 0 });
    addEnemy(0, 18, 33, diff); addEnemy(4, 25, 24, diff); addEnemy(0, 35, 33, diff);
    // Secret 0
    fillTile(29, 34, 2, 5, TILE_EMPTY); fillTile(29, 34, 2, 1, TILE_PLAT);
    fillTile(31, 35, 11, 6, TILE_EMPTY); fillTile(31, 41, 11, 3, TILE_SOLID); fillTile(30, 35, 1, 4, TILE_SECRET);
    objects.push({ tx: 39, ty: 40, type: OBJ_TALISMAN, id: 4 });

    // 1. Crimson Bamboo + Boss 0
    fillTile(46, 29, 5, 1, TILE_PLAT); fillTile(54, 25, 5, 1, TILE_PLAT);
    objects.push({ tx: 49, ty: 33, type: OBJ_NPC, id: 1 }, { tx: 65, ty: 33, type: OBJ_HOKORA, id: 1 });
    addEnemy(1, 48, 28, diff); addEnemy(2, 60, 33, diff);
    fillTile(69, 18, 2, 10, TILE_SOLID); fillTile(69, 28, 1, 6, TILE_GATE);
    fillTile(88, 18, 2, 10, TILE_SOLID); fillTile(88, 28, 1, 6, TILE_GATE);
    fillTile(74, 28, 4, 1, TILE_PLAT); fillTile(81, 28, 4, 1, TILE_PLAT);
    addEnemy(10, 82, 33, diff);

    // 2. Sunken Shrine + Boss 1
    fillTile(92, 34, 5, 1, TILE_WATER);
    objects.push({ tx: 98, ty: 33, type: OBJ_HOKORA, id: 2 }, { tx: 101, ty: 33, type: OBJ_NPC, id: 2 });
    fillTile(104, 34, 10, 3, TILE_EMPTY); fillTile(104, 36, 10, 1, TILE_SPIKE);
    fillTile(106, 33, 2, 1, TILE_BOUNCE); fillTile(110, 30, 2, 1, TILE_BOUNCE); fillTile(107, 24, 5, 1, TILE_PLAT);
    objects.push({ tx: 109, ty: 23, type: OBJ_TALISMAN, id: 2 });
    addEnemy(5, 100, 29, diff); addEnemy(7, 115, 33, diff);
    fillTile(117, 18, 2, 10, TILE_SOLID); fillTile(117, 28, 1, 6, TILE_GATE);
    fillTile(134, 18, 2, 10, TILE_SOLID); fillTile(134, 28, 1, 6, TILE_GATE);
    fillTile(122, 28, 3, 1, TILE_PLAT); fillTile(128, 28, 3, 1, TILE_PLAT);
    addEnemy(11, 128, 33, diff);

    // 3. Shattered Shogunate + Boss 2
    fillTile(142, 20, 2, 10, TILE_SOLID); fillTile(148, 16, 2, 14, TILE_SOLID);
    fillTile(144, 25, 4, 1, TILE_PLAT); fillTile(144, 19, 4, 1, TILE_PLAT); fillTile(150, 22, 6, 1, TILE_PLAT);
    objects.push({ tx: 154, ty: 21, type: OBJ_FORGE, id: 0 }, { tx: 160, ty: 33, type: OBJ_HOKORA, id: 3 });
    fillTile(138, 12, 10, 6, TILE_EMPTY); fillTile(138, 18, 10, 2, TILE_SOLID); fillTile(148, 13, 1, 5, TILE_SECRET);
    objects.push({ tx: 144, ty: 17, type: OBJ_TALISMAN, id: 5 });
    addEnemy(3, 140, 33, diff); addEnemy(9, 155, 33, diff);
    fillTile(163, 18, 2, 10, TILE_SOLID); fillTile(163, 28, 1, 6, TILE_GATE);
    fillTile(180, 18, 2, 10, TILE_SOLID); fillTile(180, 28, 1, 6, TILE_GATE);
    addEnemy(12, 174, 33, diff);

    // 4. Snowbound Pass + Boss 3
    objects.push({ tx: 185, ty: 33, type: OBJ_HOKORA, id: 4 }, { tx: 189, ty: 33, type: OBJ_NPC, id: 3 });
    fillTile(194, 30, 5, 1, TILE_PLAT); fillTile(201, 27, 5, 1, TILE_PLAT);
    addEnemy(6, 200, 33, diff);
    fillTile(209, 18, 2, 10, TILE_SOLID); fillTile(209, 28, 1, 6, TILE_GATE);
    fillTile(226, 18, 2, 10, TILE_SOLID); fillTile(226, 28, 1, 6, TILE_GATE);
    addEnemy(13, 220, 33, diff);

    // 5. Thousand Lantern City + Boss 4
    fillTile(230, 34, 4, 1, TILE_WATER);
    objects.push({ tx: 236, ty: 33, type: OBJ_HOKORA, id: 5 }, { tx: 240, ty: 33, type: OBJ_LANTERN, id: 0 }, { tx: 248, ty: 33, type: OBJ_LANTERN, id: 0 });
    fillTile(238, 29, 6, 1, TILE_PLAT); objects.push({ tx: 241, ty: 28, type: OBJ_TALISMAN, id: 3 });
    addEnemy(3, 244, 33, diff); addEnemy(8, 251, 33, diff);
    fillTile(255, 18, 2, 10, TILE_SOLID); fillTile(255, 28, 1, 6, TILE_GATE);
    fillTile(272, 18, 2, 10, TILE_SOLID); fillTile(272, 28, 1, 6, TILE_GATE);
    addEnemy(14, 266, 33, diff);

    // 6. Blood-Moon Battlefield
    objects.push({ tx: 278, ty: 33, type: OBJ_HOKORA, id: 6 }, { tx: 308, ty: 33, type: OBJ_FORGE, id: 1 });
    fillTile(288, 34, 12, 3, TILE_EMPTY); fillTile(288, 36, 12, 1, TILE_SPIKE);
    fillTile(291, 31, 3, 1, TILE_PLAT); fillTile(296, 28, 3, 1, TILE_PLAT);
    objects.push({ tx: 297, ty: 27, type: OBJ_RELIC, id: 4 });
    addEnemy(0, 282, 33, diff); addEnemy(6, 304, 33, diff);

    // 7. Realm Beneath the Veil
    fillTile(323, 34, 4, 1, TILE_WATER);
    fillTile(332, 34, 14, 3, TILE_EMPTY); fillTile(332, 37, 14, 1, TILE_SPIKE);
    fillTile(334, 32, 3, 1, TILE_BOUNCE); fillTile(340, 28, 3, 1, TILE_BOUNCE);
    objects.push({ tx: 360, ty: 33, type: OBJ_HOKORA, id: 7 });
    addEnemy(4, 338, 25, diff); addEnemy(8, 356, 33, diff);

    // 8. Palace of the Last Sun + Boss 5 (Final)
    fillTile(370, 14, 2, 14, TILE_SOLID); fillTile(370, 28, 1, 6, TILE_GATE);
    fillTile(377, 27, 4, 1, TILE_PLAT); fillTile(397, 27, 4, 1, TILE_PLAT); fillTile(387, 22, 5, 1, TILE_PLAT);
    objects.push({ tx: 375, ty: 24, type: OBJ_LANTERN, id: 0 }, { tx: 404, ty: 24, type: OBJ_LANTERN, id: 0 });
    addEnemy(15, 398, 33, diff);
  }

  function exportSaveObject() {
    const payload = {
      schemaVersion: 2,
      gameVersion: "2.0.0",
      timestamp: new Date().toISOString().slice(0, 16).replace("T", " "),
      playtimeSec: Math.floor(state.playtime),
      deaths: state.deaths,
      region: state.region,
      difficulty: state.difficulty,
      px: Math.floor(P.x), py: Math.floor(P.y),
      checkpointX: Math.floor(P.checkpointX), checkpointY: Math.floor(P.checkpointY),
      hp: P.hp, maxHp: P.maxHp, spirit: P.spirit, maxSpirit: P.maxSpirit,
      healsLeft: P.healsLeft, maxHeals: P.maxHeals, koku: P.koku, katanaLevel: P.katanaLevel,
      airDash: P.airDash, galeStep: P.airDash, spiritSlash: P.spiritSlash, veilDive: P.veilDive,
      storyComplete: state.bossesDefeated[5], endingChosen: state.bossesDefeated[5] ? 1 : 0,
      talismansUnlocked: P.talismansUnlocked, talismansEquipped: P.talismansEquipped,
      relics: P.relics, bossesDefeated: state.bossesDefeated,
      cutscenesSeen: state.cutscenesSeen, loreUnlocked: state.loreUnlocked,
      questStage: state.questStage, achievements: state.achievements, secretsBroken: state.secretsBroken
    };
    const payloadStr = JSON.stringify(payload, null, 2);
    const checksum = fnv1aStr(payloadStr);
    return `{\n  "checksum": ${checksum},\n  "payload": ${payloadStr}\n}\n`;
  }

  function saveBrowserLocal() {
    if (state.practiceMode) return;
    try {
      const prev = localStorage.getItem("kagetsuru_web_save_slot1");
      if (prev) localStorage.setItem("kagetsuru_web_save_slot1_bak", prev);
      localStorage.setItem("kagetsuru_web_save_slot1", exportSaveObject());
    } catch (_) {}
  }

  function applySaveObject(raw) {
    const parsed = JSON.parse(raw);
    const pIdx = raw.indexOf('"payload":');
    const bOpen = raw.indexOf("{", pIdx);
    const bClose = raw.lastIndexOf("}", raw.lastIndexOf("}") - 1);
    const rawPayload = raw.slice(bOpen, bClose + 1);
    if (fnv1aStr(rawPayload) !== parsed.checksum) throw new Error("Checksum mismatch");
    const d = parsed.payload;
    state.difficulty = d.difficulty ?? 1;
    if (diffSel) diffSel.value = String(state.difficulty);
    buildWorld(state.difficulty);
    state.playtime = d.playtimeSec || 0; state.deaths = d.deaths || 0;
    P.x = d.checkpointX ?? 224; P.y = d.checkpointY ?? 1048;
    P.checkpointX = P.x; P.checkpointY = P.y;
    P.hp = d.maxHp || 6; P.maxHp = d.maxHp || 6; P.spirit = d.spirit ?? 40;
    P.healsLeft = d.maxHeals || 3; P.maxHeals = d.maxHeals || 3;
    P.koku = d.koku || 0; P.katanaLevel = d.katanaLevel || 1;
    P.airDash = !!d.airDash; P.spiritSlash = !!d.spiritSlash; P.veilDive = !!d.veilDive;
    if (d.talismansUnlocked) P.talismansUnlocked = d.talismansUnlocked;
    if (d.talismansEquipped) P.talismansEquipped = d.talismansEquipped;
    if (d.bossesDefeated) state.bossesDefeated = d.bossesDefeated;
    if (d.cutscenesSeen) state.cutscenesSeen = d.cutscenesSeen;
    enemies.forEach(e => { if (e.isBoss && state.bossesDefeated[e.kind - 10]) e.alive = false; });
    state.mode = "play"; state.inCutscene = false;
  }

  function startNewGame(loadSaved) {
    unlockAudio();
    if (loadSaved) {
      try {
        const raw = localStorage.getItem("kagetsuru_web_save_slot1");
        if (raw) { applySaveObject(raw); setMusic("mus_explore"); return; }
      } catch (_) {}
    }
    state.difficulty = diffSel ? Number(diffSel.value) : 1;
    state.practiceMode = false;
    buildWorld(state.difficulty);
    Object.assign(P, {
      x: 224, y: 1048, vx: 0, vy: 0, dir: 1, hp: state.difficulty === 0 ? 8 : 6,
      maxHp: state.difficulty === 0 ? 8 : 6, healsLeft: state.difficulty === 0 ? 5 : 3,
      maxHeals: state.difficulty === 0 ? 5 : 3, spirit: 40, koku: 0, katanaLevel: 1,
      checkpointX: 224, checkpointY: 1048, airDash: false, spiritSlash: false, veilDive: false
    });
    state.bossesDefeated.fill(false); state.cutscenesSeen.fill(false);
    state.inCutscene = true; state.csId = 0; state.csLine = 0; state.csChars = 0;
    state.cutscenesSeen[0] = true;
    state.mode = "play";
    state.bannerTitle = REGIONS[0].name; state.bannerSub = REGIONS[0].sub; state.bannerTimer = 3.0;
    setMusic("mus_explore");
  }

  // Input handling (Keyboard + Touch buttons)
  const keys = {}, prevKeys = {};
  const MAP_KEYS = {
    ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
    ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
    Space: "jump", KeyJ: "atk", KeyK: "dash", ShiftLeft: "dash", ShiftRight: "dash",
    KeyL: "deflect", KeyU: "spirit", KeyQ: "quick", KeyH: "heal", KeyE: "interact",
    Tab: "inv", KeyM: "map", Escape: "pause", KeyP: "pause", Enter: "ok"
  };
  window.addEventListener("keydown", e => {
    const act = MAP_KEYS[e.code];
    if (act) {
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) e.preventDefault();
      keys[act] = true;
    }
  });
  window.addEventListener("keyup", e => {
    const act = MAP_KEYS[e.code];
    if (act) keys[act] = false;
  });
  document.querySelectorAll("[data-touch-act]").forEach(btn => {
    const act = btn.getAttribute("data-touch-act");
    btn.addEventListener("touchstart", e => { e.preventDefault(); unlockAudio(); keys[act] = true; });
    btn.addEventListener("touchend", e => { e.preventDefault(); keys[act] = false; });
    btn.addEventListener("mousedown", () => { unlockAudio(); keys[act] = true; });
    btn.addEventListener("mouseup", () => { keys[act] = false; });
  });
  const just = act => !!keys[act] && !prevKeys[act];

  // Buttons in play.html
  document.getElementById("btn-new")?.addEventListener("click", () => startNewGame(false));
  document.getElementById("btn-cont")?.addEventListener("click", () => startNewGame(true));
  document.getElementById("btn-practice")?.addEventListener("click", () => {
    unlockAudio();
    const kind = bossSel ? Number(bossSel.value) : 10;
    state.difficulty = diffSel ? Number(diffSel.value) : 1;
    state.practiceMode = true; state.practiceBossKind = kind;
    buildWorld(state.difficulty);
    const AX = [72*32, 120*32, 166*32, 212*32, 258*32, 376*32];
    Object.assign(P, { x: AX[kind - 10], y: 33 * 32 - 6, vx: 0, vy: 0, hp: 7, maxHp: 7, healsLeft: 4, maxHeals: 4, katanaLevel: 3, airDash: true, spiritSlash: true, veilDive: true });
    enemies.forEach(e => { if (e.isBoss && e.kind !== kind) e.alive = false; });
    state.inCutscene = false; state.mode = "play"; setMusic("mus_boss");
  });
  document.getElementById("btn-export")?.addEventListener("click", () => {
    const blob = new Blob([exportSaveObject()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "kagetsuru_web_slot1.json";
    a.click();
  });
  document.getElementById("btn-import-file")?.addEventListener("change", async e => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const txt = await f.text();
      unlockAudio();
      applySaveObject(txt);
      saveBrowserLocal();
      if (statusEl) statusEl.textContent = "Imported save verified and restored!";
    } catch (err) {
      if (statusEl) statusEl.textContent = "Import failed: invalid or corrupted checksum.";
    }
  });
  document.getElementById("btn-fullscreen")?.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else canvas.requestFullscreen?.();
  });

  function spawnParts(x, y, n, col, spd) {
    for (let i = 0; i < n && parts.length < 250; i++) {
      const a = Math.random() * 6.283, s = (0.3 + 0.7 * Math.random()) * spd;
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.35 + Math.random() * 0.35, max: 0.7, col, r: 2 + Math.random() * 3 });
    }
  }
  function aabb(ax, ay, aw, ah, bx, by, bw, bh) { return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by; }

  function damagePlayer(rawDmg, knockX) {
    if (P.invuln > 0 || P.dashTimer > 0 || P.diveTimer > 0 || state.deathTimer > 0) return;
    if (P.deflectTimer > 0) {
      P.deflectTimer = 0; P.counterBuff = 2.0; P.spirit = Math.min(P.maxSpirit, P.spirit + 20);
      playSfx("parry", 0.9); state.hitstop = 0.07; state.shakeTimer = 0.15; state.shakeMag = 7;
      spawnParts(P.x + 12, P.y + 18, 18, "#ffe270", 260);
      floatTexts.push({ x: P.x, y: P.y - 16, vy: -45, life: 0.8, text: "DEFLECT!", col: "#ffe270" });
      enemies.forEach(e => { if (e.alive && Math.abs(e.x - P.x) < 110) { e.stagger += 32; if (e.stagger >= e.maxStagger) { e.stagger = 0; e.staggerTimer = 3.0; e.state = 99; } } });
      return;
    }
    const mult = state.difficulty === 0 ? 0.5 : (state.difficulty === 2 ? 1.25 : 1.0);
    const dmg = Math.max(1, Math.round(rawDmg * mult));
    P.hp -= dmg; P.invuln = 1.1; P.flash = 0.25; P.vx = knockX; P.vy = -290;
    state.hitstop = 0.055; state.shakeTimer = 0.2; state.shakeMag = 8;
    playSfx("hit_flesh", 0.85);
    floatTexts.push({ x: P.x, y: P.y - 12, vy: -45, life: 0.75, text: "-" + dmg, col: "#ff6b6b" });
    if (P.hp <= 0) {
      P.hp = 0; state.deaths++; state.deathTimer = 1.5; playSfx("death", 0.9);
    }
  }

  function step(dt) {
    if (state.mode === "title" && (just("ok") || just("jump"))) startNewGame(false);
    if (state.mode === "play") {
      if (state.inCutscene) {
        const cs = CUTSCENES[state.csId];
        const ln = cs.lines[state.csLine];
        if (just("pause")) { state.inCutscene = false; return; }
        state.csTimer += dt;
        if (state.csTimer >= 0.025 && state.csChars < ln[2].length) { state.csTimer = 0; state.csChars++; }
        if (just("ok") || just("interact") || just("jump")) {
          if (state.csChars < ln[2].length) state.csChars = ln[2].length;
          else if (state.csLine + 1 < cs.lines.length) { state.csLine++; state.csChars = 0; }
          else { state.inCutscene = false; if (state.csId === 11) state.mode = "victory"; }
        }
        return;
      }
      if (just("pause")) { state.mode = "paused"; return; }
      if (just("inv")) { state.mode = "inv"; return; }
      if (just("map")) { state.mode = "map"; return; }
    } else if (state.mode === "paused" || state.mode === "inv" || state.mode === "map") {
      if (just("pause") || just("inv") || just("map") || just("ok")) state.mode = "play";
      return;
    } else if (state.mode === "victory") {
      if (just("ok")) startNewGame(false);
      return;
    }
    if (state.mode !== "play") return;

    if (state.bannerTimer > 0) state.bannerTimer -= dt;
    if (state.loreTimer > 0) state.loreTimer -= dt;
    if (state.shakeTimer > 0) state.shakeTimer -= dt;
    if (state.hitstop > 0) { state.hitstop -= dt; return; }
    if (state.deathTimer > 0) {
      state.deathTimer -= dt;
      if (state.deathTimer <= 0) {
        P.hp = P.maxHp; P.healsLeft = P.maxHeals; P.x = P.checkpointX; P.y = P.checkpointY; P.vx = P.vy = 0;
        projs = []; state.activeBossIdx = -1;
        enemies.forEach(e => { if (!e.isBoss || !state.bossesDefeated[e.kind - 10]) { e.alive = true; e.hp = e.maxHp; e.x = e.spawnX * TILE_SZ; e.y = e.spawnY * TILE_SZ - (e.h - TILE_SZ); e.state = 0; } });
      }
      return;
    }

    state.playtime += dt; P.animTime += dt;
    const reg = regionAtX(P.x);
    if (reg !== state.region) {
      state.region = reg; state.bannerTitle = REGIONS[reg].name; state.bannerSub = REGIONS[reg].sub; state.bannerTimer = 3.0;
    }

    // Active Boss Check
    const BOUNDS = [[70*32, 88*32], [118*32, 134*32], [164*32, 180*32], [210*32, 226*32], [256*32, 272*32], [371*32, 412*32]];
    state.activeBossIdx = -1;
    enemies.forEach((e, idx) => {
      if (e.alive && e.isBoss) {
        const bi = e.kind - 10;
        if (P.x > BOUNDS[bi][0] && P.x < BOUNDS[bi][1] && P.y > 16 * 32) state.activeBossIdx = idx;
      }
    });
    const bossLock = state.activeBossIdx >= 0;
    setMusic(bossLock ? "mus_boss" : "mus_explore");

    // Timers
    ["invuln", "flash", "dashCD", "attackCD", "attackTimer", "comboWin", "deflectTimer", "deflectCD", "counterBuff", "spellTimer"].forEach(k => { if (P[k] > 0) P[k] -= dt; });

    // Interact
    if (just("interact")) {
      for (const o of objects) {
        if (Math.hypot(P.x - o.tx * TILE_SZ, P.y - o.ty * TILE_SZ) < 60) {
          if (o.type === OBJ_HOKORA) {
            P.hp = P.maxHp; P.healsLeft = P.maxHeals; P.checkpointX = o.tx * TILE_SZ + 4; P.checkpointY = o.ty * TILE_SZ - 6;
            saveBrowserLocal(); playSfx("heal", 0.75);
            state.loreText = "HOKORA SAVED PROGRESS"; state.loreTimer = 2.6;
          } else if (o.type === OBJ_TALISMAN && !o.collected) {
            o.collected = true; P.talismansUnlocked[o.id] = true; P.talismansEquipped[o.id] = true;
            playSfx("victory", 0.75); state.loreText = "TALISMAN FOUND: " + TALISMANS[o.id].name; state.loreTimer = 3.2;
          } else if (o.type === OBJ_FORGE && !o.collected) {
            o.collected = true; P.katanaLevel = Math.min(4, P.katanaLevel + 1);
            playSfx("parry", 0.9); state.loreText = "HOSHIKIRI REFORGED LV." + P.katanaLevel; state.loreTimer = 3.2;
          } else if (o.type === OBJ_NPC) {
            playSfx("interact", 0.7);
            state.loreText = o.id === 0 ? "HOTARU: RECOVER THE LOST NAMES." : "WARRIOR: SEEK THE TRUTH AT THE PALACE.";
            state.loreTimer = 3.4;
          }
        }
      }
    }

    if (just("heal") && P.hp < P.maxHp && (P.healsLeft > 0 || P.spirit >= 30)) {
      if (P.healsLeft > 0) P.healsLeft--; else P.spirit -= 30;
      P.hp = Math.min(P.maxHp, P.hp + 1); playSfx("heal", 0.85);
      floatTexts.push({ x: P.x, y: P.y - 16, vy: -45, life: 0.75, text: "+1 HP", col: "#82f5ff" });
    }
    if (just("deflect") && P.deflectCD <= 0 && P.dashTimer <= 0) {
      P.deflectTimer = state.difficulty === 0 ? 0.34 : 0.24; P.deflectCD = 0.45; playSfx("katana1", 0.5);
    }

    const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (moveDir !== 0 && P.dashTimer <= 0) P.dir = moveDir;
    if (P.grounded) { P.coyote = 0.11; P.airDashed = false; } else if (P.coyote > 0) P.coyote -= dt;
    if (just("jump")) P.jumpBuf = 0.12; else if (P.jumpBuf > 0) P.jumpBuf -= dt;

    if (just("dash") && P.dashCD <= 0 && (P.grounded || (P.airDash && !P.airDashed))) {
      P.dashTimer = 0.16; P.dashCD = 0.46; if (!P.grounded) P.airDashed = true; playSfx("dash", 0.75);
    }
    if ((just("spirit") || just("quick")) && P.spirit >= 28 && P.dashTimer <= 0) {
      P.spirit -= 28; P.spellTimer = 0.2; playSfx("spirit", 0.85);
      const sdmg = (P.talismansEquipped[2] ? 36 : 24) + (P.katanaLevel - 1) * 5;
      projs.push({ active: true, fromPlayer: true, kind: 0, x: P.x + (P.dir > 0 ? P.w : -28), y: P.y + 8, w: 30, h: 18, vx: P.dir * 660, vy: 0, life: 1.2, damage: sdmg, pierce: true });
    }

    if (P.dashTimer > 0) {
      P.dashTimer -= dt; P.vx = P.dir * 700; P.vy = 0;
      ghosts.push({ x: P.x, y: P.y, life: 0.16, dir: P.dir });
    } else {
      const tvx = moveDir * 295, acc = P.grounded ? 2600 : 1850;
      P.vx = P.vx < tvx ? Math.min(tvx, P.vx + acc * dt) : Math.max(tvx, P.vx - acc * dt);
      P.vy += 1550 * dt;
      if (P.wallDir !== 0 && !P.grounded && P.vy > 125) P.vy = 125;
      if (P.vy > 830) P.vy = 830;
      if (P.jumpBuf > 0) {
        if (P.coyote > 0) { P.vy = -615; P.grounded = false; P.coyote = 0; P.jumpBuf = 0; playSfx("jump", 0.6); }
        else if (P.wallDir !== 0) { P.vy = -585; P.vx = -P.wallDir * 375; P.dir = -P.wallDir; P.jumpBuf = 0; P.airDashed = false; playSfx("jump", 0.65); }
      }
      if (!keys.jump && P.vy < -220) P.vy *= 0.68;
    }

    if (keys.atk) P.chargeHold += dt;
    else {
      if (P.chargeHold >= 0.45 && P.attackCD <= 0) {
        P.chargedStrike = true; P.attackTimer = 0.18; P.attackCD = 0.28; P.hitThisSwing = false;
        P.attackDir = keys.up ? 1 : ((!P.grounded && keys.down) ? 2 : 0); playSfx("charged", 0.9);
      }
      P.chargeHold = 0;
    }
    if (just("atk") && P.attackCD <= 0 && P.dashTimer <= 0) {
      P.chargedStrike = false; P.attackTimer = 0.15; P.attackCD = P.talismansEquipped[1] ? 0.16 : 0.25; P.hitThisSwing = false;
      P.attackDir = keys.up ? 1 : ((!P.grounded && keys.down) ? 2 : 0);
      P.comboStep = P.comboWin > 0 ? (P.comboStep + 1) % 3 : 0; P.comboWin = 0.48;
      playSfx("katana" + (P.comboStep + 1), 0.7);
    }

    // Collisions
    P.x += P.vx * dt; P.wallDir = 0;
    {
      const ty0 = ((P.y + 2) / TILE_SZ) | 0, ty1 = ((P.y + P.h - 2) / TILE_SZ) | 0;
      const tx = ((P.vx > 0 ? P.x + P.w : P.x) / TILE_SZ) | 0;
      for (let ty = ty0; ty <= ty1; ty++) if (isSolid(getTile(tx, ty), bossLock)) {
        P.x = P.vx > 0 ? (tx * TILE_SZ - P.w - 0.01) : ((tx + 1) * TILE_SZ + 0.01);
        P.wallDir = P.vx > 0 ? 1 : -1; P.vx = 0; break;
      }
    }
    const prevB = P.y + P.h; P.y += P.vy * dt; P.grounded = false;
    {
      const tx0 = ((P.x + 2) / TILE_SZ) | 0, tx1 = ((P.x + P.w - 2) / TILE_SZ) | 0;
      const ty = ((P.vy >= 0 ? P.y + P.h : P.y) / TILE_SZ) | 0;
      for (let tx = tx0; tx <= tx1; tx++) {
        const t = getTile(tx, ty);
        if (isSolid(t, bossLock) || (P.vy >= 0 && (t === TILE_PLAT || t === TILE_BOUNCE) && prevB <= ty * TILE_SZ + 7 && !keys.down)) {
          if (P.vy >= 0) {
            P.y = ty * TILE_SZ - P.h;
            if (t === TILE_BOUNCE) { P.vy = -780; P.airDashed = false; playSfx("jump", 0.8); }
            else { P.vy = 0; P.grounded = true; }
          } else { P.y = (ty + 1) * TILE_SZ + 0.01; P.vy = 0; }
          break;
        }
      }
    }
    if (getTile(((P.x + 12) / TILE_SZ) | 0, ((P.y + P.h - 2) / TILE_SZ) | 0) === TILE_SPIKE) {
      damagePlayer(1, -P.dir * 220); P.vy = -440;
    }

    // Hitbox
    if (P.attackTimer > 0 && !P.hitThisSwing) {
      const reach = (P.talismansEquipped[3] ? 70 : 54) + (P.comboStep === 2 ? 12 : 0);
      const hx = P.attackDir === 0 ? (P.dir > 0 ? P.x + 12 : P.x + 12 - reach) : P.x - 16;
      const hy = P.attackDir === 0 ? P.y - 2 : (P.attackDir === 1 ? P.y - reach + 8 : P.y + P.h - 8);
      const hw = P.attackDir === 0 ? reach : P.w + 32, hh = P.attackDir === 0 ? 42 : reach;

      for (let ty = (hy / TILE_SZ) | 0; ty <= ((hy + hh) / TILE_SZ) | 0; ty++) {
        for (let tx = (hx / TILE_SZ) | 0; tx <= ((hx + hw) / TILE_SZ) | 0; tx++) {
          if (getTile(tx, ty) === TILE_SECRET) {
            P.hitThisSwing = true;
            if (tx === 30) fillTile(30, 35, 1, 4, TILE_EMPTY);
            if (tx === 148) fillTile(148, 13, 1, 5, TILE_EMPTY);
            playSfx("boss_impact", 0.7); state.loreText = "HIDDEN PASSAGE UNSEALED!"; state.loreTimer = 2.6;
          }
          if (P.attackDir === 2 && getTile(tx, ty) === TILE_SPIKE) {
            P.hitThisSwing = true; P.vy = -530; P.airDashed = false; playSfx("parry", 0.6);
          }
        }
      }

      let dmg = 12 + (P.katanaLevel - 1) * 5;
      if (P.comboStep === 2) dmg = Math.floor(dmg * 1.35);
      if (P.chargedStrike) dmg *= 2;
      if (P.counterBuff > 0) { dmg = Math.floor(dmg * 1.6); P.counterBuff = 0; }
      for (const e of enemies) {
        if (e.alive && aabb(hx, hy, hw, hh, e.x, e.y, e.w, e.h)) {
          P.hitThisSwing = true;
          const exec = e.staggerTimer > 0;
          const hitDmg = exec ? dmg * 2 : dmg;
          e.hp -= hitDmg; e.flash = 0.15;
          if (exec) { e.staggerTimer = 0; e.stagger = 0; playSfx("hit_crit", 0.9); }
          else { e.stagger += 12; if (e.stagger >= e.maxStagger) { e.stagger = 0; e.staggerTimer = 3.0; e.state = 99; } playSfx("hit_flesh", 0.75); }
          P.spirit = Math.min(P.maxSpirit, P.spirit + (P.talismansEquipped[0] ? 16 : 11));
          spawnParts(e.x + e.w * 0.5, e.y + e.h * 0.5, 12, "#ffebae", 220);
          floatTexts.push({ x: e.x, y: e.y - 10, vy: -45, life: 0.7, text: exec ? ("IAIDO " + hitDmg) : String(hitDmg), col: exec ? "#ffe066" : "#fff" });
          if (P.attackDir === 2) { P.vy = -530; P.airDashed = false; } else if (P.attackDir === 0) P.vx = -P.dir * 130;
          break;
        }
      }
    }

    // Enemies & Bosses
    const agg = state.difficulty === 0 ? 0.72 : (state.difficulty === 2 ? 1.25 : 1.0);
    enemies.forEach((e, idx) => {
      if (!e.alive) return;
      e.animTime += dt;
      if (e.flash > 0) e.flash -= dt;
      if (e.attackCD > 0) e.attackCD -= dt * agg;
      if (e.stateTimer > 0) e.stateTimer -= dt;
      if (e.staggerTimer > 0) { e.staggerTimer -= dt; if (e.staggerTimer <= 0 && e.state === 99) e.state = 0; }
      if (e.hp <= 0) {
        e.alive = false; spawnParts(e.x + e.w * 0.5, e.y + e.h * 0.5, e.isBoss ? 50 : 18, "#ffc670", 300);
        if (e.isBoss) {
          const bi = e.kind - 10;
          playSfx("victory", 0.9);
          if (state.practiceMode) { state.mode = "victory"; return; }
          state.bossesDefeated[bi] = true; P.koku += 250;
          if (bi === 0) { P.airDash = true; state.loreText = "ONI-KABUTO DEFEATED! AIR DASH UNLOCKED!"; }
          else if (bi === 1) { P.spiritSlash = true; state.loreText = "KITSUNE CLEANSED!"; }
          else if (bi === 2) { P.veilDive = true; P.maxHp++; P.hp = P.maxHp; state.loreText = "KARAKURI SHATTERED! +1 MASK!"; }
          else if (bi === 5) { state.inCutscene = true; state.csId = 11; state.csLine = 0; state.csChars = 0; }
          state.loreTimer = 3.8; saveBrowserLocal();
        } else P.koku += 18;
        return;
      }
      const dx = (P.x + 12) - (e.x + e.w * 0.5), dist = Math.abs(dx);
      if (e.state === 99) { e.vx = 0; e.vy += 1200 * dt; }
      else if (e.isBoss) {
        e.vy += 1250 * dt;
        if (state.activeBossIdx === idx) {
          e.phase = e.hp < e.maxHp / 2 ? 2 : 1;
          if (e.state === 0) {
            e.dir = dx > 0 ? 1 : -1; e.vx = e.dir * (90 + e.phase * 25) * agg; e.aiTimer -= dt * agg;
            if (e.aiTimer <= 0) {
              const r = Math.random();
              if (r < 0.4) { e.state = 1; e.stateTimer = 0.45; e.vx = e.dir * 510; playSfx("dash", 0.7); }
              else if (r < 0.75) { e.state = 2; e.stateTimer = 0.6; e.vy = -510; e.vx = e.dir * 250; playSfx("boss_roar", 0.6); }
              else {
                e.state = 3; e.stateTimer = 0.5; e.vx = 0; playSfx("spirit", 0.75);
                for (let k = 0; k < (e.phase === 2 ? 3 : 2); k++) {
                  projs.push({ active: true, fromPlayer: false, kind: 4, x: e.x + 18, y: e.y + 18 + k * 14, w: 18, h: 18, vx: e.dir * (270 + k * 40), vy: (k - 1) * 65, life: 2.3 });
                }
              }
              e.aiTimer = e.phase === 2 ? 0.85 : 1.25;
            }
          } else if (e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
        } else e.vx = 0;
      } else {
        e.vy += 1250 * dt;
        if (dist < 300) e.dir = dx > 0 ? 1 : -1;
        e.vx = (dist < 300 ? e.dir * 92 : e.dir * 42) * agg;
      }
      e.x += e.vx * dt;
      {
        const tx = ((e.vx > 0 ? e.x + e.w : e.x) / TILE_SZ) | 0;
        if (isSolid(getTile(tx, ((e.y + 16) / TILE_SZ) | 0), true)) { e.vx = 0; if (!e.isBoss) e.dir = -e.dir; }
      }
      e.y += e.vy * dt;
      const ty = ((e.y + e.h) / TILE_SZ) | 0;
      if (isSolid(getTile(((e.x + e.w * 0.5) / TILE_SZ) | 0, ty), true)) { e.y = ty * TILE_SZ - e.h; e.vy = 0; }
      if (e.state !== 99 && aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, e.x + 4, e.y + 4, e.w - 8, e.h - 8)) {
        damagePlayer(1, (dx > 0 ? 1 : -1) * 250);
      }
    });

    projs.forEach(pr => {
      pr.life -= dt; if (pr.life <= 0) pr.active = false;
      pr.x += pr.vx * dt; pr.y += pr.vy * dt;
      if (isSolid(getTile((pr.x / TILE_SZ) | 0, (pr.y / TILE_SZ) | 0), bossLock)) pr.active = false;
      if (pr.fromPlayer) {
        enemies.forEach(e => { if (e.alive && aabb(pr.x, pr.y, pr.w, pr.h, e.x, e.y, e.w, e.h)) { e.hp -= pr.damage; e.flash = 0.14; if (!pr.pierce) pr.active = false; else pr.x += pr.vx > 0 ? 48 : -48; } });
      } else if (aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, pr.x, pr.y, pr.w, pr.h)) {
        damagePlayer(1, (pr.vx >= 0 ? 1 : -1) * 240); pr.active = false;
      }
    });
    projs = projs.filter(p => p.active);
    parts.forEach(pt => { pt.life -= dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; });
    parts = parts.filter(p => p.life > 0);
    ghosts.forEach(g => { g.life -= dt; }); ghosts = ghosts.filter(g => g.life > 0);
    floatTexts.forEach(f => { f.life -= dt; f.y += f.vy * dt; }); floatTexts = floatTexts.filter(f => f.life > 0);

    let tCamX = P.x + 12 - BASE_W * 0.5 + P.dir * 55;
    let tCamY = P.y + 18 - BASE_H * 0.55;
    if (state.activeBossIdx >= 0) {
      const bi = enemies[state.activeBossIdx].kind - 10;
      tCamX = (BOUNDS[bi][0] + BOUNDS[bi][1]) * 0.5 - BASE_W * 0.5; tCamY = 27.5 * 32 - BASE_H * 0.5;
    }
    state.camX += (Math.max(0, Math.min(MAP_W * TILE_SZ - BASE_W, tCamX)) - state.camX) * 0.12;
    state.camY += (Math.max(0, Math.min(MAP_H * TILE_SZ - BASE_H, tCamY)) - state.camY) * 0.12;
  }

  function drawSpriteFlipped(img, sx, sy, sw, sh, dx, dy, dw, dh, flipX, alpha = 1.0) {
    if (!img) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    if (flipX) {
      ctx.translate(dx + dw, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);
    } else {
      ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    }
    ctx.restore();
  }

  function render() {
    ctx.fillStyle = "#08080e"; ctx.fillRect(0, 0, BASE_W, BASE_H);
    if (state.mode === "loading") {
      ctx.fillStyle = "#efe8d8"; ctx.font = "28px Georgia, serif"; ctx.textAlign = "center";
      ctx.fillText("LOADING KAGETSURU ASSETS...", BASE_W / 2, BASE_H / 2);
      return;
    }
    if (state.mode === "title") {
      if (imgs.bg6) ctx.drawImage(imgs.bg6, 0, 0, 1920, 1080, 0, 0, BASE_W, BASE_H);
      ctx.fillStyle = "rgba(8,8,14,0.45)"; ctx.fillRect(0, 0, BASE_W, BASE_H);
      ctx.textAlign = "center";
      ctx.fillStyle = "#efe8d8"; ctx.font = "bold 72px Georgia, serif";
      ctx.fillText("KAGETSURU", BASE_W / 2, 220);
      ctx.fillStyle = "#cca454"; ctx.font = "24px Georgia, serif";
      ctx.fillText("OATH OF THE LAST SUN — BROWSER EDITION", BASE_W / 2, 265);
      if (imgs.kage) ctx.drawImage(imgs.kage, 0, 0, 256, 256, BASE_W / 2 - 72, 290, 144, 144);
      ctx.fillStyle = "#fff"; ctx.font = "20px system-ui, sans-serif";
      ctx.fillText("CLICK 'NEW GAME' / 'CONTINUE' BELOW OR PRESS ENTER TO BEGIN", BASE_W / 2, 485);
      return;
    }

    const sx = state.shakeTimer > 0 ? (Math.random() - 0.5) * 2 * state.shakeMag : 0;
    const sy = state.shakeTimer > 0 ? (Math.random() - 0.5) * 2 * state.shakeMag : 0;
    const cx = state.camX + sx, cy = state.camY + sy;

    const bg = imgs["bg" + state.region];
    if (bg) {
      let off = -((cx * 0.25) % (BASE_W * 2));
      if (off > 0) off -= BASE_W * 2;
      ctx.drawImage(bg, 0, 0, 1920, 1080, off, 0, BASE_W, BASE_H);
      ctx.drawImage(bg, 1920, 0, 1920, 1080, off + BASE_W, 0, BASE_W, BASE_H);
      ctx.drawImage(bg, 0, 0, 1920, 1080, off + BASE_W * 2, 0, BASE_W, BASE_H);
    }

    const x0 = Math.max(0, (cx / TILE_SZ) | 0 - 1), x1 = Math.min(MAP_W - 1, ((cx + BASE_W) / TILE_SZ) | 0 + 1);
    const y0 = Math.max(0, (cy / TILE_SZ) | 0 - 1), y1 = Math.min(MAP_H - 1, ((cy + BASE_H) / TILE_SZ) | 0 + 1);
    const bossLock = state.activeBossIdx >= 0;

    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
      const t = tiles[ty][tx]; if (t === 0) continue;
      const x = tx * TILE_SZ - cx, y = ty * TILE_SZ - cy;
      if (imgs.tiles) {
        if (t === TILE_SOLID) {
          const b = (state.region === 2 || state.region === 7) ? 1 : (state.region >= 3 && state.region !== 6 ? 2 : 0);
          const col = b * 2 + (getTile(tx, ty - 1) === 0 ? 0 : 1);
          ctx.drawImage(imgs.tiles, col * 128, 0, 128, 128, x, y, TILE_SZ + 1, TILE_SZ + 1);
        } else if (t === TILE_SECRET) ctx.drawImage(imgs.tiles, 6 * 128, 0, 128, 128, x, y, TILE_SZ + 1, TILE_SZ + 1);
        else if (t === TILE_PLAT) ctx.drawImage(imgs.tiles, 7 * 128, 0, 128, 128, x, y, TILE_SZ + 1, TILE_SZ + 1);
        else if (t === TILE_SPIKE) ctx.drawImage(imgs.tiles, 0, 128, 128, 128, x, y, TILE_SZ + 1, TILE_SZ + 1);
        else if (t === TILE_BOUNCE) ctx.drawImage(imgs.tiles, 128, 128, 128, 128, x, y - 6, TILE_SZ + 2, TILE_SZ + 6);
        else if (t === TILE_WATER) ctx.drawImage(imgs.tiles, 7 * 128, 128, 128, 128, x, y, TILE_SZ + 1, TILE_SZ + 1);
        else if (t === TILE_GATE && bossLock) { ctx.fillStyle = "#d24646"; ctx.fillRect(x + 8, y, 16, TILE_SZ + 1); }
      }
    }

    for (const o of objects) {
      const x = o.tx * TILE_SZ - cx, y = o.ty * TILE_SZ - cy;
      if (x < -120 || x > BASE_W + 120) continue;
      if (o.type === OBJ_LANTERN && imgs.tiles) ctx.drawImage(imgs.tiles, 256, 128, 128, 128, x - 8, y - 16, 48, 48);
      else if (o.type === OBJ_HOKORA && imgs.tiles) {
        ctx.drawImage(imgs.tiles, 384, 128, 128, 128, x - 16, y - 22, 64, 54);
        if (Math.abs(P.x - o.tx * TILE_SZ) < 55) { ctx.fillStyle = "#ffe89e"; ctx.font = "13px monospace"; ctx.textAlign = "center"; ctx.fillText("[E] HOKORA", x + 16, y - 26); }
      } else if (o.type === OBJ_NPC && imgs.npcs) {
        ctx.drawImage(imgs.npcs, o.id * 256, 0, 256, 256, x - 44, y - 64, 116, 98);
      } else if ((o.type === OBJ_TALISMAN || o.type === OBJ_FORGE || o.type === OBJ_RELIC) && !o.collected) {
        if (imgs.tiles) ctx.drawImage(imgs.tiles, 5 * 128, 128, 128, 128, x - 8, y - 8, 48, 40);
        ctx.fillStyle = o.type === OBJ_FORGE ? "#ff9150" : "#78f0ff";
        ctx.beginPath(); ctx.arc(x + 16, y, 9, 0, 6.283); ctx.fill();
      }
    }

    for (const g of ghosts) drawSpriteFlipped(imgs.kage, 7 * 256, 256, 256, 256, g.x - cx - 48, g.y - cy - 52, 120, 108, g.dir < 0, g.life / 0.16 * 0.55);

    for (const e of enemies) {
      if (!e.alive) continue;
      const x = e.x - cx, y = e.y - cy; if (x < -180 || x > BASE_W + 180) continue;
      const f4 = ((e.animTime * 6) | 0) % 4;
      if (!e.isBoss && imgs.yokai) {
        const row = (e.kind / 2) | 0, col = (e.kind % 2) * 4 + f4;
        const sw = e.w * 2.5, sh = e.h * 2.2;
        drawSpriteFlipped(imgs.yokai, col * 256, row * 256, 256, 256, x + e.w * 0.5 - sw * 0.5, y + e.h - sh * 0.88, sw, sh, e.dir < 0);
      } else if (e.isBoss) {
        const bi = e.kind - 10, bImg = imgs["boss" + bi];
        const fr = e.state === 99 ? 10 : (e.state > 0 ? 4 + (f4 % 4) : f4);
        const sw = e.w * 2.75, sh = e.h * 2.35;
        drawSpriteFlipped(bImg, (fr % 4) * 384, ((fr / 4) | 0) * 384, 384, 384, x + e.w * 0.5 - sw * 0.5, y + e.h - sh * 0.88, sw, sh, e.dir < 0);
      }
    }

    if (state.deathTimer <= 0 && !(P.invuln > 0 && (((P.invuln * 20) | 0) % 2 === 0))) {
      let r = 0, c = ((P.animTime * 8) | 0) % 4;
      if (P.deflectTimer > 0) { r = 2; c = 7; }
      else if (P.dashTimer > 0) { r = 1; c = 7; }
      else if (P.attackTimer > 0) { r = 2; c = P.attackDir === 1 ? 5 : (P.attackDir === 2 ? 6 : P.comboStep * 2); }
      else if (!P.grounded) { r = 1; c = P.vy < 0 ? 1 : 2; }
      else if (Math.abs(P.vx) > 25) { r = 0; c = 4 + (((P.animTime * 8) | 0) % 4); }
      drawSpriteFlipped(imgs.kage, c * 256, r * 256, 256, 256, P.x - cx - 48, P.y - cy - 52, 120, 108, P.dir < 0);
    }

    for (const pr of projs) {
      ctx.fillStyle = pr.fromPlayer ? "#82e1ff" : "#ff915f";
      ctx.beginPath(); ctx.arc(pr.x - cx + pr.w * 0.5, pr.y - cy + pr.h * 0.5, Math.min(14, pr.w * 0.5), 0, 6.283); ctx.fill();
    }
    for (const pt of parts) {
      ctx.globalAlpha = Math.max(0, pt.life / pt.max); ctx.fillStyle = pt.col;
      ctx.beginPath(); ctx.arc(pt.x - cx, pt.y - cy, pt.r, 0, 6.283); ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.font = "bold 16px monospace"; ctx.textAlign = "center";
    for (const ft of floatTexts) { ctx.fillStyle = ft.col; ctx.fillText(ft.text, ft.x - cx, ft.y - cy); }

    // HUD
    if (!state.inCutscene) {
      ctx.fillStyle = "rgba(16,16,24,0.9)"; ctx.beginPath(); ctx.arc(52, 52, 28, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#6ed7ff"; ctx.beginPath(); ctx.arc(52, 52, 24 * Math.sqrt(P.spirit / P.maxSpirit), 0, 6.283); ctx.fill();
      ctx.fillStyle = "#121620"; ctx.font = "bold 15px monospace"; ctx.fillText(String(P.spirit), 52, 57);
      for (let m = 0; m < P.maxHp; m++) {
        ctx.fillStyle = m < P.hp ? "#eb4b4b" : "rgba(45,35,42,0.8)";
        ctx.beginPath(); ctx.arc(104 + m * 28, 44, 10, 0, 6.283); ctx.fill();
      }
      ctx.textAlign = "left"; ctx.fillStyle = "#e1cd91"; ctx.font = "14px monospace";
      ctx.fillText(`FLASKS: ${P.healsLeft}/${P.maxHeals}   KOKU: ${P.koku}   KATANA LV.${P.katanaLevel}`, 96, 72);

      if (state.activeBossIdx >= 0 && enemies[state.activeBossIdx].alive) {
        const b = enemies[state.activeBossIdx];
        ctx.textAlign = "center"; ctx.fillStyle = "#f5ebd7"; ctx.font = "bold 18px Georgia, serif";
        ctx.fillText(BOSS_NAMES[b.kind - 10], BASE_W / 2, BASE_H - 68);
        ctx.fillStyle = "rgba(14,14,20,0.9)"; ctx.fillRect(BASE_W / 2 - 320, BASE_H - 58, 640, 16);
        ctx.fillStyle = b.state === 99 ? "#f5d75f" : "#cd3737";
        ctx.fillRect(BASE_W / 2 - 317, BASE_H - 55, 634 * Math.max(0, b.hp / b.maxHp), 10);
      }
      if (state.bannerTimer > 0) {
        ctx.textAlign = "center"; ctx.fillStyle = "#f5f0e1"; ctx.font = "bold 36px Georgia, serif";
        ctx.fillText(state.bannerTitle, BASE_W / 2, 130);
        ctx.fillStyle = "#d4ac52"; ctx.font = "16px system-ui, sans-serif";
        ctx.fillText(state.bannerSub, BASE_W / 2, 158);
      }
      if (state.loreTimer > 0) {
        ctx.fillStyle = "rgba(14,14,22,0.9)"; ctx.fillRect(140, BASE_H - 115, BASE_W - 280, 42);
        ctx.strokeStyle = "#cca454"; ctx.strokeRect(140, BASE_H - 115, BASE_W - 280, 42);
        ctx.textAlign = "center"; ctx.fillStyle = "#f5f0e4"; ctx.font = "15px monospace";
        ctx.fillText(state.loreText, BASE_W / 2, BASE_H - 89);
      }
    } else {
      const cs = CUTSCENES[state.csId], ln = cs.lines[state.csLine];
      ctx.fillStyle = "rgba(6,6,10,0.95)"; ctx.fillRect(0, 0, BASE_W, 74);
      ctx.fillStyle = "rgba(14,14,22,0.95)"; ctx.fillRect(80, BASE_H - 185, BASE_W - 160, 155);
      ctx.strokeStyle = "#c4a254"; ctx.strokeRect(80, BASE_H - 185, BASE_W - 160, 155);
      ctx.textAlign = "center"; ctx.fillStyle = "#d4ac52"; ctx.font = "bold 20px Georgia, serif"; ctx.fillText(cs.title, BASE_W / 2, 46);
      if (ln[0] >= 0 && imgs.portraits) ctx.drawImage(imgs.portraits, ln[0] * 256, 0, 256, 256, 102, BASE_H - 170, 125, 125);
      ctx.textAlign = "left"; ctx.fillStyle = "#f5d778"; ctx.font = "bold 18px Georgia, serif";
      ctx.fillText(ln[1], ln[0] >= 0 ? 250 : 120, BASE_H - 142);
      ctx.fillStyle = "#f0eee8"; ctx.font = "17px system-ui, sans-serif";
      ctx.fillText(ln[2].slice(0, state.csChars), ln[0] >= 0 ? 250 : 120, BASE_H - 106);
      ctx.fillStyle = "#a5afc3"; ctx.font = "13px monospace";
      ctx.fillText("ENTER / E: NEXT   |   ESC: SKIP", BASE_W - 350, BASE_H - 44);
    }

    if (state.mode === "paused" || state.mode === "inv" || state.mode === "map" || state.mode === "victory") {
      ctx.fillStyle = "rgba(8,8,14,0.88)"; ctx.fillRect(160, 90, BASE_W - 320, BASE_H - 180);
      ctx.strokeStyle = "#c4a254"; ctx.strokeRect(160, 90, BASE_W - 320, BASE_H - 180);
      ctx.textAlign = "center"; ctx.fillStyle = "#f5d778"; ctx.font = "bold 30px Georgia, serif";
      if (state.mode === "paused") {
        ctx.fillText("PAUSED", BASE_W / 2, 160);
        ctx.fillStyle = "#efe8d8"; ctx.font = "18px system-ui, sans-serif";
        ctx.fillText("PRESS ESC / ENTER TO RESUME", BASE_W / 2, 230);
        ctx.fillText("A/D: MOVE | SPACE: JUMP | J: KATANA | K: DASH | L: PARRY | U: SPIRIT | H: HEAL", BASE_W / 2, 300);
      } else if (state.mode === "inv") {
        ctx.fillText("TALISMANS & EQUIPMENT", BASE_W / 2, 145);
        ctx.textAlign = "left"; ctx.font = "16px monospace";
        TALISMANS.forEach((t, i) => {
          ctx.fillStyle = P.talismansEquipped[i] ? "#87f0ff" : "#9aa0b4";
          ctx.fillText(`[${i + 1}] ${P.talismansUnlocked[i] ? t.name : "??? (LOCKED)"} ${P.talismansEquipped[i] ? "[EQUIPPED]" : ""}`, 210, 210 + i * 52);
        });
      } else if (state.mode === "map") {
        ctx.fillText("NINE REALMS OF AOKIGAHARA", BASE_W / 2, 145);
        REGIONS.forEach((r, i) => {
          ctx.fillStyle = i === state.region ? "#f5d778" : "#cbd0de"; ctx.font = "15px monospace";
          ctx.fillText(`${i + 1}. ${r.name}${i === state.region ? "  <-- YOU ARE HERE" : ""}`, BASE_W / 2, 200 + i * 40);
        });
      } else if (state.mode === "victory") {
        ctx.fillText("DAWN OVER AOKIGAHARA", BASE_W / 2, 210);
        ctx.fillStyle = "#efe8d8"; ctx.font = "20px system-ui, sans-serif";
        ctx.fillText(`PLAYTIME: ${(state.playtime / 60) | 0}M ${(state.playtime | 0) % 60}S   DEATHS: ${state.deaths}   KOKU: ${P.koku}`, BASE_W / 2, 290);
        ctx.fillText("PRESS ENTER TO PLAY AGAIN", BASE_W / 2, 360);
      }
    }
  }

  // Load all images then start 60Hz loop
  let loaded = 0;
  const entries = Object.entries(IMG_LIST);
  entries.forEach(([k, url]) => {
    const im = new Image();
    im.onload = im.onerror = () => {
      imgs[k] = im; loaded++;
      if (loaded === entries.length) {
        state.mode = "title";
        if (statusEl) statusEl.textContent = "Ready — 20 sprite sheets & 4K backdrops loaded.";
      }
    };
    im.src = url;
  });

  let last = performance.now(), acc = 0;
  function frame(now) {
    let dt = (now - last) / 1000; last = now;
    if (dt > 0.05) dt = 0.05;
    acc += dt;
    while (acc >= 1 / 60) {
      step(1 / 60);
      for (const k of Object.keys(keys)) prevKeys[k] = keys[k];
      acc -= 1 / 60;
    }
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
