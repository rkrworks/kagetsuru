/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * Core Configuration, Graphics Presets (Very Low -> Ultra), Difficulty, Accessibility & Keybindings.
 */

export const GRAPHICS_PRESETS = {
  0: {
    id: 0,
    name: 'VERY LOW',
    desc: 'Older Integrated Graphics (Intel HD / UHD) — Max FPS',
    renderScale: 0.65,
    shadows: false,
    shadowMapSize: 512,
    antialias: false,
    bloom: false,
    bloomStrength: 0,
    particleScale: 0.25,
    foliageScale: 0.35,
    textureQuality: 0,
    fogEnabled: true,
    maxLights: 2,
    lodBias: 0.5,
  },
  1: {
    id: 1,
    name: 'LOW',
    desc: 'Integrated Graphics (Intel UHD / Older GPUs)',
    renderScale: 0.80,
    shadows: true,
    shadowMapSize: 512,
    antialias: false,
    bloom: false,
    bloomStrength: 0,
    particleScale: 0.50,
    foliageScale: 0.55,
    textureQuality: 1,
    fogEnabled: true,
    maxLights: 4,
    lodBias: 0.7,
  },
  2: {
    id: 2,
    name: 'MEDIUM',
    desc: 'Intel Iris Xe / Entry Dedicated GPUs (1080p 30–60 FPS)',
    renderScale: 0.90,
    shadows: true,
    shadowMapSize: 1024,
    antialias: true,
    bloom: true,
    bloomStrength: 0.32,
    particleScale: 0.75,
    foliageScale: 0.80,
    textureQuality: 2,
    fogEnabled: true,
    maxLights: 6,
    lodBias: 0.85,
  },
  3: {
    id: 3,
    name: 'HIGH',
    desc: 'Mid-Range Dedicated GPUs — Full Atmospheric PBR',
    renderScale: 1.0,
    shadows: true,
    shadowMapSize: 2048,
    antialias: true,
    bloom: true,
    bloomStrength: 0.45,
    particleScale: 1.0,
    foliageScale: 1.0,
    textureQuality: 2,
    fogEnabled: true,
    maxLights: 8,
    lodBias: 1.0,
  },
  4: {
    id: 4,
    name: 'ULTRA',
    desc: 'High-End Hardware — Maximum Detail & Shadows',
    renderScale: 1.0,
    shadows: true,
    shadowMapSize: 2048,
    antialias: true,
    bloom: true,
    bloomStrength: 0.55,
    particleScale: 1.35,
    foliageScale: 1.2,
    textureQuality: 3,
    fogEnabled: true,
    maxLights: 10,
    lodBias: 1.2,
  },
};

export const RESOLUTIONS = [
  { w: 1280, h: 720, label: '1280 × 720 (720p)' },
  { w: 1600, h: 900, label: '1600 × 900 (900p)' },
  { w: 1920, h: 1080, label: '1920 × 1080 (1080p)' },
  { w: 2560, h: 1440, label: '2560 × 1440 (1440p)' },
];

export const DIFFICULTY_MODES = [
  {
    id: 0,
    name: 'STORY (ASHEN PATH)',
    desc: '50% incoming damage, wider deflection window, generous healing.',
    incomingDmgPct: 50,
    enemyHpScale: 0.72,
    enemyAggro: 0,
    timingAssist: true,
    generousHealing: true,
  },
  {
    id: 1,
    name: 'NORMAL (RONIN)',
    desc: 'Balanced dark-fantasy action RPG challenge.',
    incomingDmgPct: 100,
    enemyHpScale: 1.0,
    enemyAggro: 1,
    timingAssist: false,
    generousHealing: false,
  },
  {
    id: 2,
    name: 'VETERAN (KAGETSURU)',
    desc: '125% incoming damage, aggressive foes, unforgiving timing.',
    incomingDmgPct: 125,
    enemyHpScale: 1.25,
    enemyAggro: 2,
    timingAssist: false,
    generousHealing: false,
  },
];

export const DEFAULT_KEYBINDS = {
  moveForward: 'KeyW',
  moveBack: 'KeyS',
  moveLeft: 'KeyA',
  moveRight: 'KeyD',
  sprint: 'ShiftLeft',
  jump: 'Space',
  lightAttack: 'KeyJ',
  heavyAttack: 'KeyI',
  deflect: 'KeyL',
  dodge: 'KeyK',
  spirit: 'KeyU',
  heal: 'KeyH',
  interact: 'KeyE',
  lockOn: 'KeyQ',
  inventory: 'Tab',
  worldMap: 'KeyM',
  journal: 'KeyN',
  pause: 'Escape',
};

const STORAGE_KEY = 'kagetsuru_3d_settings_v3';

export class GameSettings {
  constructor() {
    this.preset = 2; // Medium default — balanced for Intel Iris Xe & dedicated GPUs
    this.resolutionIdx = 2; // 1080p target
    this.renderScale = GRAPHICS_PRESETS[2].renderScale;
    this.dynamicResolution = false;
    this.vsync = true;
    this.fpsLimit = 60; // 30, 60, 120, 0 (unlimited)
    this.showFps = true;

    this.shadows = GRAPHICS_PRESETS[2].shadows;
    this.shadowMapSize = GRAPHICS_PRESETS[2].shadowMapSize;
    this.antialias = GRAPHICS_PRESETS[2].antialias;
    this.bloom = GRAPHICS_PRESETS[2].bloom;
    this.bloomStrength = GRAPHICS_PRESETS[2].bloomStrength;
    this.particleScale = GRAPHICS_PRESETS[2].particleScale;
    this.foliageScale = GRAPHICS_PRESETS[2].foliageScale;
    this.textureQuality = GRAPHICS_PRESETS[2].textureQuality;
    this.fogEnabled = true;

    // Camera
    this.cameraDistance = 5.4;
    this.cameraSensitivity = 1.0;
    this.cameraShakeScale = 0.85; // 0..1 configurable
    this.invertY = false;

    // Audio (0..100)
    this.masterVol = 85;
    this.musicVol = 65;
    this.sfxVol = 85;
    this.ambVol = 70;
    this.voiceVol = 92;
    this.subtitles = true;
    this.subtitleSize = 'medium'; // small, medium, large

    // Difficulty & Accessibility
    this.difficulty = 1;
    this.incomingDmgPct = 100;
    this.timingAssist = false;
    this.generousHealing = false;
    this.flashIntensity = 1.0; // 0..1

    this.keys = { ...DEFAULT_KEYBINDS };
  }

  applyPreset(presetId) {
    const p = GRAPHICS_PRESETS[presetId] || GRAPHICS_PRESETS[2];
    this.preset = p.id;
    this.renderScale = p.renderScale;
    this.shadows = p.shadows;
    this.shadowMapSize = p.shadowMapSize;
    this.antialias = p.antialias;
    this.bloom = p.bloom;
    this.bloomStrength = p.bloomStrength;
    this.particleScale = p.particleScale;
    this.foliageScale = p.foliageScale;
    this.textureQuality = p.textureQuality;
    this.fogEnabled = p.fogEnabled;
  }

  applyDifficulty(diffId) {
    const d = DIFFICULTY_MODES[diffId] || DIFFICULTY_MODES[1];
    this.difficulty = d.id;
    this.incomingDmgPct = d.incomingDmgPct;
    this.timingAssist = d.timingAssist;
    this.generousHealing = d.generousHealing;
  }

  resetKeys() {
    this.keys = { ...DEFAULT_KEYBINDS };
  }

  save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this));
      }
      return true;
    } catch {
      return false;
    }
  }

  load() {
    try {
      if (typeof localStorage === 'undefined') return false;
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      Object.assign(this, data);
      this.keys = { ...DEFAULT_KEYBINDS, ...(data.keys || {}) };
      return true;
    } catch {
      return false;
    }
  }
}

export function formatKeyCode(code) {
  if (!code) return '---';
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  const map = {
    ShiftLeft: 'L-SHIFT',
    ShiftRight: 'R-SHIFT',
    ControlLeft: 'L-CTRL',
    Space: 'SPACE',
    Escape: 'ESC',
    Tab: 'TAB',
    Enter: 'ENTER',
  };
  return map[code] || code.toUpperCase();
}
