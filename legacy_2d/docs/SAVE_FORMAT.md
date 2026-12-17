# KAGETSURU — Portable Save Format Specification (`Schema v2`)

Saves are stored in `$XDG_DATA_HOME/kagetsuru/` (default `~/.local/share/kagetsuru/`):
- `slot1.json`, `slot2.json`, `slot3.json` (plus `.bak` automatic backup copies)
- `exports/kagetsuru_slotN.json` (portable user export)
- `settings.cfg` (graphics, audio, accessibility, difficulty, and keybindings)

## JSON Structure
```json
{
  "checksum": 3120491827,
  "payload": {
    "schemaVersion": 2,
    "gameVersion": "2.0.0",
    "timestamp": "2026-12-10 23:30",
    "playtimeSec": 1420,
    "deaths": 2,
    "region": 3,
    "difficulty": 1,
    "px": 4512,
    "py": 1048,
    "checkpointX": 3136,
    "checkpointY": 1048,
    "hp": 7,
    "maxHp": 7,
    "spirit": 65,
    "maxSpirit": 100,
    "healsLeft": 4,
    "maxHeals": 4,
    "koku": 450,
    "katanaLevel": 2,
    "airDash": true,
    "galeStep": true,
    "spiritSlash": false,
    "veilDive": false,
    "storyComplete": false,
    "endingChosen": 0,
    "talismansUnlocked": [...],
    "talismansEquipped": [...],
    "relics": [...],
    "bossesDefeated": [...],
    "cutscenesSeen": [...],
    "loreUnlocked": [...],
    "questStage": [...],
    "achievements": [...],
    "secretsBroken": [...]
  }
}
```

## Integrity, Migration & Recovery
- **Validation**: FNV-1a 32-bit checksum computed strictly over the `payload` JSON object. Any mismatch rejects import or primary load.
- **Backup Recovery**: `writeTextFileAtomic` copies the prior valid save to `.bak` before renaming the `.tmp` file. `loadSlot` automatically falls back to `.bak` if the primary save is corrupted.
- **Migration**: `schemaVersion` `1` upgrades seamlessly to `2` with safe defaults for any newly introduced fields.
