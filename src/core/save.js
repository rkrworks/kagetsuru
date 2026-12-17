/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * Portable Save System (Schema v3) with FNV-1a 32-bit Checksum,
 * Automatic .bak Recovery, 3 Save Slots, Export/Import JSON,
 * AND seamless migration from original 2D Schema v1/v2 saves!
 */

export const SAVE_SCHEMA_VERSION = 3;
export const GAME_VERSION = '3.0.0';

/**
 * Exact FNV-1a 32-bit hash matching the original C++17 save.hpp implementation.
 */
export function fnv1a32(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i) & 0xff;
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function currentIsoTimestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function createDefaultSaveData() {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    gameVersion: GAME_VERSION,
    timestamp: currentIsoTimestamp(),
    playtimeSec: 0,
    deaths: 0,
    region: 0,
    difficulty: 1,
    // 3D world coordinates (meters)
    px: -38,
    py: 0,
    pz: 0,
    checkpointRegion: 0,
    checkpointX: -38,
    checkpointY: 0,
    checkpointZ: 0,
    hp: 100,
    maxHp: 100,
    spirit: 45,
    maxSpirit: 100,
    healsLeft: 3,
    maxHeals: 3,
    koku: 50,
    katanaLevel: 1, // 1..4
    // Abilities
    airDash: true,
    galeStep: false,
    spiritSlash: true,
    veilDive: false,
    // Story & Endings
    storyComplete: false,
    endingChosen: 0, // 0=none, 1=Shatter the Last Sun, 2=Reforge Oath in Truth, 3=Dawn of the Seventh Seal
    // Progression arrays
    regionsVisited: [true, false, false, false, false, false, false, false, false],
    talismansUnlocked: [true, false, false, false, false, false],
    talismansEquipped: [true, false, false, false, false, false],
    relics: [false, false, false, false, false, false],
    bossesDefeated: [false, false, false, false, false, false],
    cutscenesSeen: new Array(18).fill(false),
    loreUnlocked: new Array(24).fill(false),
    questStage: new Array(9).fill(0), // 0=unstarted, 1=active, 2=midpoint, 3=completed
    achievements: new Array(12).fill(false),
    secretsBroken: [false, false, false, false],
  };
}

export function computeCompletionPercent(save) {
  let pts = 0;
  const total = 48;
  for (const b of save.bossesDefeated || []) if (b) pts += 3;
  for (const t of save.talismansUnlocked || []) if (t) pts += 1;
  for (const r of save.relics || []) if (r) pts += 1;
  for (const q of save.questStage || []) if (q >= 2) pts += 1;
  for (const s of save.secretsBroken || []) if (s) pts += 1;
  for (const l of (save.loreUnlocked || []).slice(0, 12)) if (l) pts += 0.5;
  return Math.min(100, Math.round((pts / total) * 100));
}

/**
 * Migrate legacy Schema v1/v2 (from 2D C++17 / HTML5 edition) into Schema v3 3D save data.
 */
export function migrateSavePayload(rawPayload) {
  const base = createDefaultSaveData();
  const ver = Number(rawPayload.schemaVersion || 1);

  const merged = { ...base };
  merged.schemaVersion = SAVE_SCHEMA_VERSION;
  merged.gameVersion = GAME_VERSION;
  merged.timestamp = rawPayload.timestamp || currentIsoTimestamp();
  merged.playtimeSec = Number(rawPayload.playtimeSec || 0);
  merged.deaths = Number(rawPayload.deaths || 0);
  merged.region = Math.max(0, Math.min(8, Number(rawPayload.region || 0)));
  merged.difficulty = Math.max(0, Math.min(2, Number(rawPayload.difficulty ?? 1)));

  if (ver <= 2) {
    // Convert 2D HP (6..10 pips) into 3D HP scale (100..180)
    const oldMaxHp = Number(rawPayload.maxHp || 6);
    const oldHp = Number(rawPayload.hp || oldMaxHp);
    merged.maxHp = Math.max(100, Math.round((oldMaxHp / 6) * 100));
    merged.hp = Math.min(merged.maxHp, Math.max(15, Math.round((oldHp / oldMaxHp) * merged.maxHp)));
    // Reset position to region's 3D entry spawn cleanly
    merged.px = -38;
    merged.py = 0;
    merged.pz = 0;
    merged.checkpointRegion = merged.region;
    merged.checkpointX = -38;
    merged.checkpointY = 0;
    merged.checkpointZ = 0;
  } else {
    merged.px = Number(rawPayload.px ?? base.px);
    merged.py = Number(rawPayload.py ?? base.py);
    merged.pz = Number(rawPayload.pz ?? base.pz);
    merged.checkpointRegion = Number(rawPayload.checkpointRegion ?? merged.region);
    merged.checkpointX = Number(rawPayload.checkpointX ?? base.checkpointX);
    merged.checkpointY = Number(rawPayload.checkpointY ?? base.checkpointY);
    merged.checkpointZ = Number(rawPayload.checkpointZ ?? base.checkpointZ);
    merged.maxHp = Number(rawPayload.maxHp || 100);
    merged.hp = Math.min(merged.maxHp, Number(rawPayload.hp || merged.maxHp));
  }

  merged.spirit = Number(rawPayload.spirit ?? base.spirit);
  merged.maxSpirit = Number(rawPayload.maxSpirit ?? base.maxSpirit);
  merged.healsLeft = Number(rawPayload.healsLeft ?? base.healsLeft);
  merged.maxHeals = Number(rawPayload.maxHeals ?? base.maxHeals);
  merged.koku = Number(rawPayload.koku ?? base.koku);
  merged.katanaLevel = Math.max(1, Math.min(4, Number(rawPayload.katanaLevel || 1)));
  merged.airDash = Boolean(rawPayload.airDash ?? true);
  merged.galeStep = Boolean(rawPayload.galeStep ?? false);
  merged.spiritSlash = Boolean(rawPayload.spiritSlash ?? true);
  merged.veilDive = Boolean(rawPayload.veilDive ?? false);
  merged.storyComplete = Boolean(rawPayload.storyComplete ?? false);
  merged.endingChosen = Number(rawPayload.endingChosen || 0);

  const copyBoolArr = (src, len, def) => {
    const out = [...def];
    if (Array.isArray(src)) {
      for (let i = 0; i < Math.min(src.length, len); i++) out[i] = Boolean(src[i]);
    }
    return out;
  };
  const copyIntArr = (src, len, def) => {
    const out = [...def];
    if (Array.isArray(src)) {
      for (let i = 0; i < Math.min(src.length, len); i++) out[i] = Number(src[i] || 0);
    }
    return out;
  };

  merged.regionsVisited = copyBoolArr(rawPayload.regionsVisited, 9, base.regionsVisited);
  merged.regionsVisited[merged.region] = true;
  for (let r = 0; r <= merged.region; r++) merged.regionsVisited[r] = true;

  merged.talismansUnlocked = copyBoolArr(rawPayload.talismansUnlocked, 6, base.talismansUnlocked);
  merged.talismansEquipped = copyBoolArr(rawPayload.talismansEquipped, 6, base.talismansEquipped);
  merged.relics = copyBoolArr(rawPayload.relics, 6, base.relics);
  merged.bossesDefeated = copyBoolArr(rawPayload.bossesDefeated, 6, base.bossesDefeated);
  merged.cutscenesSeen = copyBoolArr(rawPayload.cutscenesSeen, 18, base.cutscenesSeen);
  merged.loreUnlocked = copyBoolArr(rawPayload.loreUnlocked, 24, base.loreUnlocked);
  merged.questStage = copyIntArr(rawPayload.questStage, 9, base.questStage);
  merged.achievements = copyBoolArr(rawPayload.achievements, 12, base.achievements);
  merged.secretsBroken = copyBoolArr(rawPayload.secretsBroken, 4, base.secretsBroken);

  return merged;
}

export function serializeSaveJson(saveData) {
  const payload = {
    ...saveData,
    schemaVersion: SAVE_SCHEMA_VERSION,
    gameVersion: GAME_VERSION,
    timestamp: currentIsoTimestamp(),
  };
  const payloadStr = JSON.stringify(payload, null, 2);
  const checksum = fnv1a32(payloadStr);
  return `{\n  "checksum": ${checksum},\n  "payload": ${payloadStr}\n}`;
}

/**
 * Parses and validates FNV-1a checksum over the exact payload JSON substring.
 * Also supports importing original Schema v2 saves cleanly!
 */
export function parseSaveJson(jsonStr) {
  if (typeof jsonStr !== 'string' || !jsonStr.trim()) {
    return { ok: false, error: 'Empty save file' };
  }
  const keyIdx = jsonStr.indexOf('"payload"');
  if (keyIdx === -1) return { ok: false, error: 'Missing payload field' };
  const braceStart = jsonStr.indexOf('{', keyIdx);
  if (braceStart === -1) return { ok: false, error: 'Malformed payload object' };

  // Extract balanced payload object substring for exact checksum verification
  let depth = 0;
  let inStr = false;
  let escaped = false;
  let braceEnd = -1;
  for (let i = braceStart; i < jsonStr.length; i++) {
    const ch = jsonStr[i];
    if (inStr) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inStr = false;
    } else {
      if (ch === '"') inStr = true;
      else if (ch === '{') depth++;
      else if (ch === '}') {
        depth--;
        if (depth === 0) {
          braceEnd = i;
          break;
        }
      }
    }
  }
  if (braceEnd === -1) return { ok: false, error: 'Unterminated payload object' };

  const payloadSubstr = jsonStr.slice(braceStart, braceEnd + 1);
  let parsed;
  try {
    parsed = JSON.parse(jsonStr);
  } catch (e) {
    return { ok: false, error: `Invalid JSON: ${e.message}` };
  }

  const expected = Number(parsed.checksum) >>> 0;
  const actual = fnv1a32(payloadSubstr);
  if (expected !== actual) {
    return { ok: false, error: `Checksum mismatch (expected ${expected}, computed ${actual})` };
  }

  const migrated = migrateSavePayload(parsed.payload);
  return {
    ok: true,
    migratedFrom: Number(parsed.payload.schemaVersion || 1),
    data: migrated,
  };
}

export class SaveManager {
  constructor(storagePrefix = 'kagetsuru_3d_slot_') {
    this.prefix = storagePrefix;
  }

  _key(slot) {
    return `${this.prefix}${slot}`;
  }

  _bakKey(slot) {
    return `${this.prefix}${slot}_bak`;
  }

  saveSlot(slot, data) {
    const json = serializeSaveJson(data);
    try {
      if (typeof localStorage !== 'undefined') {
        const existing = localStorage.getItem(this._key(slot));
        if (existing) localStorage.setItem(this._bakKey(slot), existing);
        localStorage.setItem(this._key(slot), json);
      }
      return { ok: true, json };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  loadSlot(slot) {
    if (typeof localStorage === 'undefined') return { ok: false, error: 'No storage' };
    const primary = localStorage.getItem(this._key(slot));
    if (primary) {
      const res = parseSaveJson(primary);
      if (res.ok) return res;
    }
    // Automatic .bak recovery!
    const backup = localStorage.getItem(this._bakKey(slot));
    if (backup) {
      const res = parseSaveJson(backup);
      if (res.ok) return { ...res, recoveredFromBackup: true };
    }
    return { ok: false, error: 'Slot empty or corrupted' };
  }

  deleteSlot(slot) {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(this._key(slot));
    localStorage.removeItem(this._bakKey(slot));
  }

  listSlots() {
    const out = [];
    for (let s = 1; s <= 3; s++) {
      const res = this.loadSlot(s);
      if (res.ok) {
        out.push({
          slot: s,
          occupied: true,
          region: res.data.region,
          timestamp: res.data.timestamp,
          playtimeSec: res.data.playtimeSec,
          completion: computeCompletionPercent(res.data),
          difficulty: res.data.difficulty,
          katanaLevel: res.data.katanaLevel,
        });
      } else {
        out.push({ slot: s, occupied: false });
      }
    }
    return out;
  }
}
