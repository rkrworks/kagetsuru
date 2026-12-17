#pragma once
#include "sdl_api.hpp"
#include "world.hpp"
#include <string>
#include <vector>

struct Particle {
    float x, y, vx, vy;
    float life, maxLife, size;
    sdl::Color color;
    bool gravity = false;
};

struct AfterImage {
    float x, y, life;
    int dir, row, col;
};

struct FloatingText {
    float x, y, vy, life;
    std::string text;
    sdl::Color color;
};

struct Projectile {
    bool active = true;
    bool fromPlayer = false;
    int kind = 0; // 0=Spirit Wave, 1=Shockwave, 2=Boulder/Ice, 3=Blade/Scythe, 4=Spirit Orb, 5=Spear, 6=Pillar, 7=Gale Whirl
    float x = 0, y = 0, vx = 0, vy = 0, w = 18, h = 18;
    float life = 3.0f, timer = 0.0f;
    int damage = 1;
    bool pierce = false;
};

enum KageAnim {
    K_IDLE = 0, K_WALK,
    K_JUMP_ANTIC, K_JUMP_UP, K_FALL, K_LAND, K_WALL, K_WALL_KICK, K_DASH_ANTIC, K_DASH,
    K_ATK1, K_ATK2, K_ATK3, K_ATK_UP, K_ATK_DOWN, K_DEFLECT,
    K_CHARGED, K_SPELL, K_HEAL, K_DIVE, K_HURT, K_DEATH, K_VICTORY
};

struct Player {
    float x = 224.0f, y = 1048.0f;
    float w = 24.0f, h = 38.0f;
    float vx = 0.0f, vy = 0.0f;
    int dir = 1;
    bool grounded = false;
    int wallDir = 0;

    float coyote = 0.0f, jumpBuf = 0.0f;
    float jumpAnticTimer = 0.0f, landTimer = 0.0f, wallJumpTimer = 0.0f;
    float dashAnticTimer = 0.0f, dashTimer = 0.0f, dashCD = 0.0f;
    bool airDashed = false;

    bool airDash = false;
    bool galeStep = false;
    bool spiritSlash = false;
    bool veilDive = false;

    float attackTimer = 0.0f, attackCD = 0.0f;
    int attackDir = 0; // 0=horiz, 1=up, 2=down
    int comboStep = 0;
    float comboWindow = 0.0f;
    float chargeHold = 0.0f;
    bool chargedStrike = false;
    bool hitThisSwing = false;

    float deflectTimer = 0.0f, deflectCD = 0.0f;
    float counterBuffTimer = 0.0f;
    float invuln = 0.0f, flash = 0.0f;
    float focusTimer = 0.0f, spellTimer = 0.0f, diveTimer = 0.0f;
    float footstepDist = 0.0f;

    int hp = 6, maxHp = 6;
    int spirit = 40, maxSpirit = 100;
    int healsLeft = 3, maxHeals = 3;
    int koku = 0;
    int katanaLevel = 1;
    int deaths = 0;

    float checkpointX = 224.0f, checkpointY = 1048.0f;
    bool talismansUnlocked[6]{true, false, false, false, false, false};
    bool talismansEquipped[6]{true, false, false, false, false, false};
    bool relics[6]{};

    float scarfX[8]{}, scarfY[8]{};
    float animTime = 0.0f;
    KageAnim anim = K_IDLE;
};
