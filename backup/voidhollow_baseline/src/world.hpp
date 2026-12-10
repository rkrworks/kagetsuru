#pragma once
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <string>
#include <vector>

constexpr int BASE_W = 1280;
constexpr int BASE_H = 720;
constexpr int TILE_SZ = 32;
constexpr int MAP_W = 210;
constexpr int MAP_H = 46;

// Tile IDs:
// 0=Empty, 1=Stone/Terrain, 2=One-way platform, 3=Spikes, 4=Boss Gate,
// 9=Bouncy Mushroom, 10=Breakable Secret Wall, 11=Reflective Water Pool
enum TileId : uint8_t {
    TILE_EMPTY = 0,
    TILE_SOLID = 1,
    TILE_PLAT = 2,
    TILE_SPIKE = 3,
    TILE_GATE = 4,
    TILE_BOUNCE = 9,
    TILE_SECRET = 10,
    TILE_WATER = 11
};

enum ObjType {
    OBJ_BENCH = 5,
    OBJ_LANTERN = 6,
    OBJ_TABLET = 7,
    OBJ_CHARM = 8,
    OBJ_CRYSTAL = 9,
    OBJ_FLORA = 10,
    OBJ_RELIC = 11,
    OBJ_SPELL_SHRINE = 12
};

struct WorldObject {
    int tx, ty, type, id;
    bool collected = false;
};

struct CharmDef {
    const char* name;
    const char* desc;
};

inline const CharmDef CHARM_DEFS[6] = {
    {"SOUL CATCHER",  "GAIN +50% EXTRA SOUL ON NAIL STRIKES"},
    {"QUICK SLASH",   "MUCH FASTER 3-HIT NAIL COMBOS"},
    {"SHAMAN STONE",  "SOUL SPELLS DEAL +60% BONUS DAMAGE"},
    {"MARK OF PRIDE", "EXTENDS NAIL REACH AND POGO BOUNCE"},
    {"STALWART SHELL","LONGER INVULN AND +50% BOSS STAGGER"},
    {"THORNS OF AGONY","UNLEASHES VOID THORNS WHEN DAMAGED"}
};

enum EnemyKind {
    EN_HUSK = 0,
    EN_VENGEFLY,
    EN_MOSS_KNIGHT,
    EN_SPORE_SHROOM,
    EN_MANTIS,
    EN_KINGSMOULD,
    MINI_MAWLEK,
    MINI_SOUL_WARRIOR,
    BOSS_FALSE_KNIGHT,
    BOSS_MANTIS_SOVEREIGN,
    BOSS_HOLLOW_SOVEREIGN
};

struct Enemy {
    bool alive = true;
    int kind = EN_HUSK;
    int spawnX = 0, spawnY = 0;
    float x = 0, y = 0, w = 28, h = 36;
    float vx = 0, vy = 0;
    int dir = -1;
    int hp = 30, maxHp = 30;
    int stagger = 0, maxStagger = 50;
    float staggerTimer = 0.0f;
    float flash = 0.0f;
    float aiTimer = 0.6f;
    float attackCD = 0.0f;
    int state = 0;
    int phase = 1;
    float stateTimer = 0.0f;
    float animTime = 0.0f;
    bool grounded = false;

    bool isBoss() const { return kind >= BOSS_FALSE_KNIGHT; }
    bool isMiniBoss() const { return kind == MINI_MAWLEK || kind == MINI_SOUL_WARRIOR; }
};

struct GameWorld {
    uint8_t tiles[MAP_H][MAP_W]{};
    std::vector<WorldObject> objects;
    std::vector<Enemy> enemies;
    bool secretBroken[3]{false, false, false};

    uint8_t getTile(int x, int y) const {
        if (x < 0 || x >= MAP_W || y < 0 || y >= MAP_H) return TILE_SOLID;
        return tiles[y][x];
    }

    void setTile(int x, int y, uint8_t t) {
        if (x >= 0 && x < MAP_W && y >= 0 && y < MAP_H) tiles[y][x] = t;
    }

    void fillRect(int x0, int y0, int w, int h, uint8_t t) {
        for (int y = y0; y < y0 + h; ++y)
            for (int x = x0; x < x0 + w; ++x) setTile(x, y, t);
    }

    bool isSolid(uint8_t t, bool bossLocked) const {
        if (t == TILE_SOLID || t == TILE_SECRET) return true;
        if (t == TILE_GATE && bossLocked) return true;
        return false;
    }

    void addEnemy(int kind, int tx, int ty, bool relaxed) {
        Enemy e;
        e.kind = kind;
        e.spawnX = tx; e.spawnY = ty;
        e.x = static_cast<float>(tx * TILE_SZ);
        e.y = static_cast<float>(ty * TILE_SZ);
        if (kind == EN_HUSK) { e.w = 28; e.h = 34; e.hp = 32; e.maxStagger = 999; }
        else if (kind == EN_VENGEFLY) { e.w = 28; e.h = 26; e.hp = 22; e.maxStagger = 999; }
        else if (kind == EN_MOSS_KNIGHT) { e.w = 34; e.h = 44; e.hp = 56; e.maxStagger = 999; }
        else if (kind == EN_SPORE_SHROOM) { e.w = 30; e.h = 36; e.hp = 40; e.maxStagger = 999; }
        else if (kind == EN_MANTIS) { e.w = 30; e.h = 46; e.hp = 54; e.maxStagger = 999; }
        else if (kind == EN_KINGSMOULD) { e.w = 36; e.h = 50; e.hp = 78; e.maxStagger = 999; }
        else if (kind == MINI_MAWLEK) { e.w = 56; e.h = 54; e.hp = 150; e.maxStagger = 65; }
        else if (kind == MINI_SOUL_WARRIOR) { e.w = 38; e.h = 54; e.hp = 165; e.maxStagger = 60; }
        else if (kind == BOSS_FALSE_KNIGHT) { e.w = 70; e.h = 78; e.hp = 240; e.maxStagger = 80; }
        else if (kind == BOSS_MANTIS_SOVEREIGN) { e.w = 46; e.h = 68; e.hp = 285; e.maxStagger = 90; }
        else if (kind == BOSS_HOLLOW_SOVEREIGN) { e.w = 54; e.h = 82; e.hp = 420; e.maxStagger = 110; }
        if (relaxed) e.hp = (e.hp * 75) / 100;
        e.maxHp = e.hp;
        e.y -= (e.h - TILE_SZ);
        enemies.push_back(e);
    }

    void build(bool relaxed) {
        std::memset(tiles, 0, sizeof(tiles));
        objects.clear();
        enemies.clear();

        // Outer Frame
        fillRect(0, 0, MAP_W, 3, TILE_SOLID);
        fillRect(0, MAP_H - 2, MAP_W, 2, TILE_SOLID);
        fillRect(0, 0, 2, MAP_H, TILE_SOLID);
        fillRect(MAP_W - 2, 0, 2, MAP_H, TILE_SOLID);

        // ====================================================================
        // BIOME 1: FORGOTTEN CROSSROADS (x: 2..68)
        // ====================================================================
        fillRect(2, 34, 66, 10, TILE_SOLID);
        // Reflective shrine pool at spawn
        fillRect(3, 34, 4, 1, TILE_WATER);
        fillRect(4, 24, 10, 2, TILE_SOLID);
        objects.push_back({8, 33, OBJ_BENCH, 0});
        objects.push_back({13, 33, OBJ_TABLET, 0});
        objects.push_back({5, 30, OBJ_LANTERN, 0});
        objects.push_back({18, 29, OBJ_LANTERN, 0});
        objects.push_back({10, 33, OBJ_FLORA, 0});
        objects.push_back({15, 33, OBJ_CRYSTAL, 0});

        // Pogo Spike Pit + Upper Mossy Route
        fillRect(16, 30, 6, 1, TILE_PLAT);
        fillRect(23, 27, 5, 1, TILE_PLAT);
        fillRect(22, 34, 8, 3, TILE_EMPTY);
        fillRect(22, 36, 8, 1, TILE_SPIKE);
        fillRect(25, 31, 2, 1, TILE_PLAT);

        // Upper Secret Charm Shrine (Quick Slash)
        fillRect(18, 21, 9, 1, TILE_PLAT);
        fillRect(8, 18, 8, 2, TILE_SOLID);
        objects.push_back({11, 17, OBJ_CHARM, 1}); // Quick Slash
        objects.push_back({12, 16, OBJ_LANTERN, 0});
        objects.push_back({9, 17, OBJ_RELIC, 0});  // Wanderer's Journal Relic

        // SECRET CHAMBER 1: Below Crossroads (Breakable wall at x=31, y=35..38)
        fillRect(31, 35, 12, 6, TILE_EMPTY);
        fillRect(31, 41, 12, 3, TILE_SOLID);
        fillRect(30, 35, 1, 4, TILE_SECRET); // Breakable secret wall from pit/right!
        fillRect(28, 38, 2, 1, TILE_PLAT);
        fillRect(22, 37, 8, 3, TILE_EMPTY);  // Carve drop shaft beside spikes? Keep spikes safe via left ledge:
        fillRect(22, 36, 6, 1, TILE_SPIKE);
        fillRect(28, 35, 2, 1, TILE_PLAT);   // Drop-through gate into secret cavern!
        fillRect(28, 36, 2, 4, TILE_EMPTY);
        objects.push_back({41, 40, OBJ_CHARM, 4}); // Stalwart Shell
        objects.push_back({38, 40, OBJ_CRYSTAL, 0});
        objects.push_back({35, 37, OBJ_LANTERN, 0});

        // Wall-Jump Chimney into Crossroads Bridge
        fillRect(32, 24, 3, 10, TILE_SOLID);
        fillRect(35, 24, 8, 1, TILE_PLAT);
        fillRect(39, 30, 4, 1, TILE_PLAT);
        objects.push_back({37, 29, OBJ_LANTERN, 0});
        objects.push_back({40, 23, OBJ_TABLET, 3});

        // BOSS ARENA 1: FALSE KNIGHT (x: 46..64)
        fillRect(45, 18, 2, 10, TILE_SOLID);
        fillRect(45, 28, 1, 6, TILE_GATE);
        fillRect(64, 18, 2, 10, TILE_SOLID);
        fillRect(64, 28, 1, 6, TILE_GATE);
        fillRect(50, 28, 4, 1, TILE_PLAT);
        fillRect(57, 28, 4, 1, TILE_PLAT);
        objects.push_back({48, 26, OBJ_LANTERN, 0});
        objects.push_back({61, 26, OBJ_LANTERN, 0});

        // ====================================================================
        // BIOME 2: FUNGAL SANCTUM (x: 65..134)
        // ====================================================================
        fillRect(65, 34, 70, 10, TILE_SOLID);
        fillRect(67, 34, 3, 1, TILE_WATER); // Reflective glowing pool
        objects.push_back({71, 33, OBJ_BENCH, 1});
        objects.push_back({72, 29, OBJ_LANTERN, 0});
        objects.push_back({69, 33, OBJ_FLORA, 1});

        // Bouncy Mushroom Chasm
        fillRect(74, 34, 14, 3, TILE_EMPTY);
        fillRect(74, 36, 14, 1, TILE_SPIKE);
        fillRect(76, 33, 3, 1, TILE_BOUNCE);
        fillRect(82, 30, 3, 1, TILE_BOUNCE);
        fillRect(78, 25, 6, 1, TILE_PLAT);
        objects.push_back({80, 24, OBJ_CHARM, 2}); // Shaman Stone

        // SECRET VAULT 2: Upper Fungal Sanctum (x: 84..97, y: 10..17) behind breakable wall
        fillRect(84, 10, 14, 7, TILE_EMPTY);
        fillRect(84, 17, 14, 2, TILE_SOLID);
        fillRect(84, 12, 1, 5, TILE_SECRET);
        fillRect(79, 17, 5, 1, TILE_PLAT);
        fillRect(82, 21, 3, 1, TILE_BOUNCE); // Bounce straight up to secret vault!
        objects.push_back({94, 16, OBJ_SPELL_SHRINE, 0}); // Abyss Shriek Upgrade!
        objects.push_back({91, 16, OBJ_CHARM, 5});        // Thorns of Agony
        objects.push_back({89, 16, OBJ_CRYSTAL, 1});

        // Mantis Vertical Climb & Dual Platforms
        fillRect(91, 20, 2, 10, TILE_SOLID);
        fillRect(97, 16, 2, 14, TILE_SOLID);
        fillRect(89, 30, 3, 1, TILE_PLAT);
        fillRect(93, 25, 4, 1, TILE_PLAT);
        fillRect(93, 19, 4, 1, TILE_PLAT);
        fillRect(99, 22, 6, 1, TILE_PLAT);
        objects.push_back({101, 21, OBJ_TABLET, 1});
        objects.push_back({103, 21, OBJ_RELIC, 1});

        // BOSS ARENA 2: MANTIS SOVEREIGN (x: 108..128)
        fillRect(107, 18, 2, 10, TILE_SOLID);
        fillRect(107, 28, 1, 6, TILE_GATE);
        fillRect(128, 18, 2, 10, TILE_SOLID);
        fillRect(128, 28, 1, 6, TILE_GATE);
        fillRect(112, 28, 4, 1, TILE_PLAT);
        fillRect(120, 28, 4, 1, TILE_PLAT);
        objects.push_back({110, 25, OBJ_LANTERN, 0});
        objects.push_back({125, 25, OBJ_LANTERN, 0});

        // ====================================================================
        // BIOME 3: ABYSSAL SPIRE (x: 135..207)
        // ====================================================================
        fillRect(135, 34, 73, 10, TILE_SOLID);
        fillRect(138, 34, 16, 3, TILE_EMPTY);
        fillRect(138, 37, 16, 1, TILE_SPIKE);
        fillRect(140, 32, 3, 1, TILE_PLAT);
        fillRect(145, 29, 3, 1, TILE_BOUNCE);
        fillRect(150, 27, 4, 1, TILE_PLAT);
        fillRect(145, 21, 6, 1, TILE_PLAT);
        objects.push_back({147, 20, OBJ_CHARM, 3}); // Mark of Pride

        // SECRET CHAMBER 3: Abyssal Reliquary (x: 155..167, y: 11..17)
        fillRect(155, 11, 13, 6, TILE_EMPTY);
        fillRect(155, 17, 13, 2, TILE_SOLID);
        fillRect(155, 12, 1, 5, TILE_SECRET);
        fillRect(151, 17, 4, 1, TILE_PLAT);
        objects.push_back({163, 16, OBJ_RELIC, 2}); // King's Idol (+1 Max Mask!)
        objects.push_back({160, 16, OBJ_CRYSTAL, 2});

        // Final Bench & Lore Tablet before Throne Room
        objects.push_back({160, 33, OBJ_BENCH, 2});
        objects.push_back({164, 33, OBJ_TABLET, 2});
        objects.push_back({160, 29, OBJ_LANTERN, 0});
        fillRect(157, 34, 2, 1, TILE_WATER);

        // BOSS ARENA 3: THE HOLLOW SOVEREIGN THRONE ROOM (x: 170..204)
        fillRect(168, 14, 2, 14, TILE_SOLID);
        fillRect(168, 28, 1, 6, TILE_GATE);
        fillRect(174, 27, 4, 1, TILE_PLAT);
        fillRect(193, 27, 4, 1, TILE_PLAT);
        fillRect(183, 23, 5, 1, TILE_PLAT);
        objects.push_back({172, 24, OBJ_LANTERN, 0});
        objects.push_back({199, 24, OBJ_LANTERN, 0});
        objects.push_back({185, 33, OBJ_CRYSTAL, 2});

        // Populate Enemies, Mini-Bosses & 3 Main Bosses
        addEnemy(EN_HUSK, 17, 33, relaxed);
        addEnemy(EN_VENGEFLY, 26, 25, relaxed);
        addEnemy(EN_HUSK, 38, 33, relaxed);
        addEnemy(EN_MOSS_KNIGHT, 40, 23, relaxed);
        addEnemy(EN_VENGEFLY, 20, 17, relaxed);
        addEnemy(MINI_MAWLEK, 37, 40, relaxed); // Secret Chamber 1 Mini-Boss!

        addEnemy(EN_SPORE_SHROOM, 73, 33, relaxed);
        addEnemy(EN_VENGEFLY, 80, 21, relaxed);
        addEnemy(EN_MANTIS, 100, 33, relaxed);
        addEnemy(EN_SPORE_SHROOM, 102, 21, relaxed);
        addEnemy(MINI_SOUL_WARRIOR, 90, 16, relaxed); // Secret Vault 2 Mini-Boss!

        addEnemy(EN_KINGSMOULD, 156, 33, relaxed);
        addEnemy(EN_VENGEFLY, 146, 24, relaxed);
        addEnemy(EN_MANTIS, 166, 33, relaxed);

        addEnemy(BOSS_FALSE_KNIGHT, 58, 33, relaxed);
        addEnemy(BOSS_MANTIS_SOVEREIGN, 120, 33, relaxed);
        addEnemy(BOSS_HOLLOW_SOVEREIGN, 192, 33, relaxed);
    }
};
