#pragma once
#include "sdl_api.hpp"
#include "world.hpp"
#include <vector>

struct Particle {
    float x, y, vx, vy;
    float life, maxLife, size;
    sdl::Color color;
    bool gravity = false;
};

struct AfterImage {
    float x, y, life;
    int dir;
    int animRow, animCol;
};

struct FloatingText {
    float x, y, vy, life;
    std::string text;
    sdl::Color color;
};

struct Projectile {
    bool active = true;
    bool fromPlayer = false;
    int kind = 0; // 0=Soul Spirit, 1=Shockwave, 2=Boulder, 3=Scythe, 4=Soul Orb, 5=Void Spear, 6=Void Pillar, 7=Abyss Shriek, 8=Acid Glob
    float x = 0, y = 0, vx = 0, vy = 0, w = 16, h = 16;
    float life = 3.0f, timer = 0.0f;
    int damage = 1;
    bool pierce = false;
};

enum PlayerAnimState {
    ANIM_IDLE = 0,
    ANIM_WALK,
    ANIM_JUMP_ANTIC,
    ANIM_JUMP_UP,
    ANIM_FALL,
    ANIM_LAND,
    ANIM_WALL_SLIDE,
    ANIM_WALL_JUMP,
    ANIM_DASH_ANTIC,
    ANIM_DASH,
    ANIM_ATK1,
    ANIM_ATK2,
    ANIM_ATK3,
    ANIM_ATK_UP,
    ANIM_ATK_DOWN,
    ANIM_SPELL,
    ANIM_HEAL,
    ANIM_HURT,
    ANIM_DEATH,
    ANIM_VICTORY,
    ANIM_DIVE
};

struct Player {
    float x = 256.0f, y = 1052.0f;
    float w = 24.0f, h = 38.0f;
    float vx = 0.0f, vy = 0.0f;
    int dir = 1;
    bool grounded = false;
    int wallDir = 0;

    float coyote = 0.0f, jumpBuf = 0.0f;
    float jumpAnticTimer = 0.0f, landTimer = 0.0f, wallJumpTimer = 0.0f;
    float dashAnticTimer = 0.0f, dashTimer = 0.0f, dashCD = 0.0f;
    bool airDashed = false;

    bool shadowDashUnlocked = false;
    bool mantisClawMastery = false;
    bool abyssShriekUnlocked = false;

    float attackTimer = 0.0f, attackCD = 0.0f;
    int attackDir = 0; // 0=horiz, 1=up, 2=down
    int comboStep = 0; // 0..2 (3-hit combo!)
    float comboWindow = 0.0f;
    bool hitThisSwing = false;

    float invuln = 0.0f, flash = 0.0f;
    float focusTimer = 0.0f, spellTimer = 0.0f, diveTimer = 0.0f;
    float stepTimer = 0.0f;

    int hp = 5, maxHp = 5;
    int soul = 33, maxSoul = 100;
    int geo = 0;
    int deaths = 0;

    float benchX = 256.0f, benchY = 1052.0f;
    bool charmUnlocked[6]{true, false, false, false, false, false};
    bool charmEquipped[6]{true, false, false, false, false, false};
    bool relicFound[4]{false, false, false, false};

    float capeX[10]{}, capeY[10]{};
    float animTime = 0.0f;
    PlayerAnimState animState = ANIM_IDLE;

    // Charm Synergies
    bool synTempestEdge() const { return charmEquipped[1] && charmEquipped[3]; }
    bool synAbyssResonance() const { return charmEquipped[0] && charmEquipped[2]; }
    bool synUnbrokenVessel() const { return charmEquipped[4] && charmEquipped[5]; }
    int spellCost() const { return synAbyssResonance() ? 25 : 33; }
};
