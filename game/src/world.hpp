#pragma once
#include "story.hpp"
#include <algorithm>
#include <cstdint>
#include <cstring>
#include <vector>

constexpr int BASE_W = 1280;
constexpr int BASE_H = 720;
constexpr int TILE_SZ = 32;
constexpr int MAP_W = 416;
constexpr int MAP_H = 46;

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
    OBJ_HOKORA = 5,
    OBJ_LANTERN = 6,
    OBJ_STELE = 7,
    OBJ_TALISMAN = 8,
    OBJ_CRYSTAL = 9,
    OBJ_FLORA = 10,
    OBJ_RELIC = 11,
    OBJ_NPC = 12,
    OBJ_FORGE = 13
};

struct WorldObject {
    int tx, ty, type, id;
    bool collected = false;
};

enum EnemyKind {
    EN_FALLEN_SAMURAI = 0,
    EN_ARCHER,
    EN_ASSASSIN,
    EN_RONIN,
    EN_SPIRIT_FOX,
    EN_SHRINE_GUARDIAN,
    EN_ONI,
    EN_MONK,
    EN_SHADOW,
    EN_KARAKURI,
    BOSS_ONIGASHIRA,
    BOSS_KITSUNE,
    BOSS_KARAKURI,
    BOSS_YUKI,
    BOSS_AKATSUKI,
    BOSS_MUNETAKA
};

struct Enemy {
    bool alive = true;
    int kind = EN_FALLEN_SAMURAI;
    int spawnX = 0, spawnY = 0;
    float x = 0, y = 0, w = 28, h = 38;
    float vx = 0, vy = 0;
    int dir = -1;
    int hp = 36, maxHp = 36;
    int stagger = 0, maxStagger = 50;
    float staggerTimer = 0.0f;
    float flash = 0.0f;
    float telegraphTimer = 0.0f;
    float aiTimer = 0.7f;
    float attackCD = 0.0f;
    int state = 0; // 0=patrol/chase, 1..4=attack, 99=staggered!
    int phase = 1;
    float stateTimer = 0.0f;
    float animTime = 0.0f;
    bool grounded = false;

    bool isBoss() const { return kind >= BOSS_ONIGASHIRA; }
};

struct GameWorld {
    uint8_t tiles[MAP_H][MAP_W]{};
    std::vector<WorldObject> objects;
    std::vector<Enemy> enemies;
    bool secretsBroken[4]{};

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

    int regionAtX(float px) const {
        int tx = static_cast<int>(px / TILE_SZ);
        for (int r = 8; r >= 0; --r) {
            if (tx >= REGIONS[r].xStart) return r;
        }
        return 0;
    }

    void addEnemy(int kind, int tx, int ty, int difficulty) {
        Enemy e;
        e.kind = kind;
        e.spawnX = tx; e.spawnY = ty;
        e.x = static_cast<float>(tx * TILE_SZ);
        e.y = static_cast<float>(ty * TILE_SZ);
        if (kind == EN_FALLEN_SAMURAI) { e.w = 28; e.h = 38; e.hp = 36; e.maxStagger = 45; }
        else if (kind == EN_ARCHER) { e.w = 26; e.h = 38; e.hp = 26; e.maxStagger = 35; }
        else if (kind == EN_ASSASSIN) { e.w = 26; e.h = 36; e.hp = 34; e.maxStagger = 40; }
        else if (kind == EN_RONIN) { e.w = 32; e.h = 44; e.hp = 58; e.maxStagger = 55; }
        else if (kind == EN_SPIRIT_FOX) { e.w = 28; e.h = 28; e.hp = 28; e.maxStagger = 35; }
        else if (kind == EN_SHRINE_GUARDIAN) { e.w = 30; e.h = 34; e.hp = 48; e.maxStagger = 50; }
        else if (kind == EN_ONI) { e.w = 38; e.h = 52; e.hp = 82; e.maxStagger = 70; }
        else if (kind == EN_MONK) { e.w = 30; e.h = 44; e.hp = 54; e.maxStagger = 50; }
        else if (kind == EN_SHADOW) { e.w = 28; e.h = 42; e.hp = 60; e.maxStagger = 50; }
        else if (kind == EN_KARAKURI) { e.w = 36; e.h = 48; e.hp = 76; e.maxStagger = 65; }
        else if (kind == BOSS_ONIGASHIRA) { e.w = 66; e.h = 78; e.hp = 210; e.maxStagger = 80; }
        else if (kind == BOSS_KITSUNE) { e.w = 54; e.h = 68; e.hp = 240; e.maxStagger = 80; }
        else if (kind == BOSS_KARAKURI) { e.w = 72; e.h = 80; e.hp = 290; e.maxStagger = 95; }
        else if (kind == BOSS_YUKI) { e.w = 46; e.h = 68; e.hp = 270; e.maxStagger = 85; }
        else if (kind == BOSS_AKATSUKI) { e.w = 48; e.h = 72; e.hp = 320; e.maxStagger = 95; }
        else if (kind == BOSS_MUNETAKA) { e.w = 56; e.h = 84; e.hp = 420; e.maxStagger = 110; }

        if (difficulty == 0) e.hp = (e.hp * 72) / 100;
        else if (difficulty == 2) e.hp = (e.hp * 120) / 100;
        e.maxHp = e.hp;
        e.y -= (e.h - TILE_SZ);
        enemies.push_back(e);
    }

    void build(int difficulty, bool frequentCheckpoints) {
        std::memset(tiles, 0, sizeof(tiles));
        objects.clear();
        enemies.clear();

        // Outer Frame
        fillRect(0, 0, MAP_W, 3, TILE_SOLID);
        fillRect(0, MAP_H - 2, MAP_W, 2, TILE_SOLID);
        fillRect(0, 0, 2, MAP_H, TILE_SOLID);
        fillRect(MAP_W - 2, 0, 2, MAP_H, TILE_SOLID);

        // Main interconnected ground baseline across all 9 regions (y=34)
        fillRect(2, 34, MAP_W - 4, 10, TILE_SOLID);

        // --------------------------------------------------------------------
        // 0. THE ASHEN VILLAGE (0..44)
        // --------------------------------------------------------------------
        fillRect(4, 34, 4, 1, TILE_WATER);
        objects.push_back({7, 33, OBJ_HOKORA, 0});
        objects.push_back({10, 33, OBJ_NPC, 0});  // Hotaru
        objects.push_back({14, 33, OBJ_STELE, 0}); // Lore 0
        objects.push_back({5, 29, OBJ_LANTERN, 0});
        objects.push_back({18, 29, OBJ_LANTERN, 0});
        objects.push_back({12, 33, OBJ_FLORA, 0});
        fillRect(16, 30, 5, 1, TILE_PLAT);
        fillRect(22, 27, 5, 1, TILE_PLAT);
        fillRect(22, 34, 8, 3, TILE_EMPTY);
        fillRect(22, 36, 8, 1, TILE_SPIKE);
        fillRect(25, 31, 2, 1, TILE_PLAT);
        fillRect(17, 21, 8, 1, TILE_PLAT);
        fillRect(8, 18, 7, 2, TILE_SOLID);
        objects.push_back({11, 17, OBJ_TALISMAN, 1}); // Swift Wind
        objects.push_back({9, 17, OBJ_RELIC, 0});
        addEnemy(EN_FALLEN_SAMURAI, 18, 33, difficulty);
        addEnemy(EN_SPIRIT_FOX, 25, 24, difficulty);
        addEnemy(EN_FALLEN_SAMURAI, 35, 33, difficulty);

        // Secret Chamber #0 below Crossroads bridge
        fillRect(29, 34, 2, 5, TILE_EMPTY);
        fillRect(29, 34, 2, 1, TILE_PLAT);
        fillRect(31, 35, 11, 6, TILE_EMPTY);
        fillRect(31, 41, 11, 3, TILE_SOLID);
        fillRect(30, 35, 1, 4, TILE_SECRET);
        objects.push_back({39, 40, OBJ_TALISMAN, 4}); // Iron Crane
        objects.push_back({35, 40, OBJ_CRYSTAL, 0});

        // --------------------------------------------------------------------
        // 1. CRIMSON BAMBOO EXPANSE (44..90) + BOSS 1: ONI-KABUTO WARDEN
        // --------------------------------------------------------------------
        fillRect(46, 29, 5, 1, TILE_PLAT);
        fillRect(54, 25, 5, 1, TILE_PLAT);
        objects.push_back({49, 33, OBJ_NPC, 1}); // Tadashi campfire
        objects.push_back({52, 29, OBJ_LANTERN, 0});
        objects.push_back({56, 24, OBJ_STELE, 2});
        if (frequentCheckpoints) objects.push_back({65, 33, OBJ_HOKORA, 1});
        addEnemy(EN_ARCHER, 48, 28, difficulty);
        addEnemy(EN_ASSASSIN, 60, 33, difficulty);
        // Arena 1 (70..88)
        fillRect(69, 18, 2, 10, TILE_SOLID);
        fillRect(69, 28, 1, 6, TILE_GATE);
        fillRect(88, 18, 2, 10, TILE_SOLID);
        fillRect(88, 28, 1, 6, TILE_GATE);
        fillRect(74, 28, 4, 1, TILE_PLAT);
        fillRect(81, 28, 4, 1, TILE_PLAT);
        objects.push_back({72, 25, OBJ_LANTERN, 0});
        objects.push_back({85, 25, OBJ_LANTERN, 0});
        addEnemy(BOSS_ONIGASHIRA, 82, 33, difficulty);

        // --------------------------------------------------------------------
        // 2. THE SUNKEN SHRINE (90..136) + BOSS 2: KITSUNE-NO-KAGE
        // --------------------------------------------------------------------
        fillRect(92, 34, 5, 1, TILE_WATER);
        objects.push_back({98, 33, OBJ_HOKORA, 2});
        objects.push_back({101, 33, OBJ_NPC, 2}); // Miko Ren
        objects.push_back({104, 33, OBJ_STELE, 1});
        fillRect(104, 34, 10, 3, TILE_EMPTY);
        fillRect(104, 36, 10, 1, TILE_SPIKE);
        fillRect(106, 33, 2, 1, TILE_BOUNCE);
        fillRect(110, 30, 2, 1, TILE_BOUNCE);
        fillRect(107, 24, 5, 1, TILE_PLAT);
        objects.push_back({109, 23, OBJ_TALISMAN, 2}); // Crimson Flame
        addEnemy(EN_SHRINE_GUARDIAN, 100, 29, difficulty);
        addEnemy(EN_MONK, 115, 33, difficulty);
        // Arena 2 (118..134)
        fillRect(117, 18, 2, 10, TILE_SOLID);
        fillRect(117, 28, 1, 6, TILE_GATE);
        fillRect(134, 18, 2, 10, TILE_SOLID);
        fillRect(134, 28, 1, 6, TILE_GATE);
        fillRect(122, 28, 3, 1, TILE_PLAT);
        fillRect(128, 28, 3, 1, TILE_PLAT);
        addEnemy(BOSS_KITSUNE, 128, 33, difficulty);

        // --------------------------------------------------------------------
        // 3. THE SHATTERED SHOGUNATE (136..182) + BOSS 3: IRON KARAKURI
        // --------------------------------------------------------------------
        fillRect(142, 20, 2, 10, TILE_SOLID); // Wall jump tower
        fillRect(148, 16, 2, 14, TILE_SOLID);
        fillRect(144, 25, 4, 1, TILE_PLAT);
        fillRect(144, 19, 4, 1, TILE_PLAT);
        fillRect(150, 22, 6, 1, TILE_PLAT);
        objects.push_back({152, 21, OBJ_STELE, 4});
        objects.push_back({154, 21, OBJ_FORGE, 0}); // Katana Upgrade Forge #1!
        // Secret Armory #1 behind wall
        fillRect(138, 12, 10, 6, TILE_EMPTY);
        fillRect(138, 18, 10, 2, TILE_SOLID);
        fillRect(148, 13, 1, 5, TILE_SECRET);
        objects.push_back({141, 17, OBJ_RELIC, 1});
        objects.push_back({144, 17, OBJ_TALISMAN, 5}); // Wisteria Thorn
        if (frequentCheckpoints) objects.push_back({160, 33, OBJ_HOKORA, 3});
        addEnemy(EN_RONIN, 140, 33, difficulty);
        addEnemy(EN_KARAKURI, 155, 33, difficulty);
        // Arena 3 (164..180)
        fillRect(163, 18, 2, 10, TILE_SOLID);
        fillRect(163, 28, 1, 6, TILE_GATE);
        fillRect(180, 18, 2, 10, TILE_SOLID);
        fillRect(180, 28, 1, 6, TILE_GATE);
        fillRect(168, 28, 3, 1, TILE_PLAT);
        fillRect(174, 28, 3, 1, TILE_PLAT);
        addEnemy(BOSS_KARAKURI, 174, 33, difficulty);

        // --------------------------------------------------------------------
        // 4. THE SNOWBOUND PASS (182..228) + BOSS 4: YUKI-NO-KENSHI
        // --------------------------------------------------------------------
        objects.push_back({185, 33, OBJ_HOKORA, 4});
        objects.push_back({189, 33, OBJ_NPC, 3}); // Mountain Hermit
        objects.push_back({192, 33, OBJ_STELE, 8});
        fillRect(194, 30, 5, 1, TILE_PLAT);
        fillRect(201, 27, 5, 1, TILE_PLAT);
        objects.push_back({203, 26, OBJ_RELIC, 2}); // Wooden Crane Relic
        addEnemy(EN_ASSASSIN, 195, 29, difficulty);
        addEnemy(EN_ONI, 200, 33, difficulty);
        // Arena 4 (210..226)
        fillRect(209, 18, 2, 10, TILE_SOLID);
        fillRect(209, 28, 1, 6, TILE_GATE);
        fillRect(226, 18, 2, 10, TILE_SOLID);
        fillRect(226, 28, 1, 6, TILE_GATE);
        fillRect(214, 28, 3, 1, TILE_PLAT);
        fillRect(220, 28, 3, 1, TILE_PLAT);
        addEnemy(BOSS_YUKI, 220, 33, difficulty);

        // --------------------------------------------------------------------
        // 5. THOUSAND LANTERN CITY (228..274) + BOSS 5: LORD AKATSUKI
        // --------------------------------------------------------------------
        fillRect(230, 34, 4, 1, TILE_WATER);
        objects.push_back({236, 33, OBJ_HOKORA, 5});
        objects.push_back({240, 33, OBJ_LANTERN, 0});
        objects.push_back({248, 33, OBJ_LANTERN, 0});
        fillRect(238, 29, 6, 1, TILE_PLAT);
        fillRect(246, 25, 6, 1, TILE_PLAT);
        objects.push_back({248, 24, OBJ_RELIC, 3}); // Undelivered Letters!
        objects.push_back({241, 28, OBJ_TALISMAN, 3}); // Solar Edge
        addEnemy(EN_ARCHER, 240, 28, difficulty);
        addEnemy(EN_RONIN, 244, 33, difficulty);
        addEnemy(EN_SHADOW, 251, 33, difficulty);
        // Arena 5 (256..272)
        fillRect(255, 18, 2, 10, TILE_SOLID);
        fillRect(255, 28, 1, 6, TILE_GATE);
        fillRect(272, 18, 2, 10, TILE_SOLID);
        fillRect(272, 28, 1, 6, TILE_GATE);
        fillRect(260, 28, 3, 1, TILE_PLAT);
        fillRect(266, 28, 3, 1, TILE_PLAT);
        addEnemy(BOSS_AKATSUKI, 266, 33, difficulty);

        // --------------------------------------------------------------------
        // 6. BLOOD-MOON BATTLEFIELD (274..320)
        // --------------------------------------------------------------------
        objects.push_back({278, 33, OBJ_HOKORA, 6});
        objects.push_back({284, 33, OBJ_STELE, 9});
        fillRect(288, 34, 12, 3, TILE_EMPTY);
        fillRect(288, 36, 12, 1, TILE_SPIKE);
        fillRect(291, 31, 3, 1, TILE_PLAT);
        fillRect(296, 28, 3, 1, TILE_PLAT);
        objects.push_back({297, 27, OBJ_RELIC, 4}); // Tadashi's Brother's Sash!
        objects.push_back({308, 33, OBJ_FORGE, 1}); // Memory Forge (+1 Katana & +1 Mask)
        addEnemy(EN_FALLEN_SAMURAI, 282, 33, difficulty);
        addEnemy(EN_ONI, 304, 33, difficulty);
        addEnemy(EN_SHADOW, 313, 33, difficulty);

        // --------------------------------------------------------------------
        // 7. REALM BENEATH THE VEIL (320..366)
        // --------------------------------------------------------------------
        fillRect(323, 34, 4, 1, TILE_WATER);
        objects.push_back({328, 33, OBJ_CRYSTAL, 2});
        fillRect(332, 34, 14, 3, TILE_EMPTY);
        fillRect(332, 37, 14, 1, TILE_SPIKE);
        fillRect(334, 32, 3, 1, TILE_BOUNCE);
        fillRect(340, 28, 3, 1, TILE_BOUNCE);
        fillRect(336, 22, 6, 1, TILE_PLAT);
        // Secret Seventh Seal Vault behind breakable wall
        fillRect(348, 12, 12, 6, TILE_EMPTY);
        fillRect(348, 18, 12, 2, TILE_SOLID);
        fillRect(348, 13, 1, 5, TILE_SECRET);
        fillRect(344, 18, 4, 1, TILE_PLAT);
        objects.push_back({354, 17, OBJ_RELIC, 5}); // The Seventh Seal Relic!
        objects.push_back({356, 17, OBJ_STELE, 10});
        objects.push_back({360, 33, OBJ_HOKORA, 7});
        objects.push_back({363, 33, OBJ_STELE, 11});
        addEnemy(EN_SPIRIT_FOX, 338, 25, difficulty);
        addEnemy(EN_SHRINE_GUARDIAN, 351, 33, difficulty);
        addEnemy(EN_SHADOW, 356, 33, difficulty);

        // --------------------------------------------------------------------
        // 8. PALACE OF THE LAST SUN (366..414) + FINAL BOSS: MUNETAKA
        // --------------------------------------------------------------------
        fillRect(370, 14, 2, 14, TILE_SOLID);
        fillRect(370, 28, 1, 6, TILE_GATE);
        fillRect(377, 27, 4, 1, TILE_PLAT);
        fillRect(397, 27, 4, 1, TILE_PLAT);
        fillRect(387, 22, 5, 1, TILE_PLAT);
        objects.push_back({375, 24, OBJ_LANTERN, 0});
        objects.push_back({404, 24, OBJ_LANTERN, 0});
        objects.push_back({389, 33, OBJ_CRYSTAL, 2});
        addEnemy(BOSS_MUNETAKA, 398, 33, difficulty);
    }
};
