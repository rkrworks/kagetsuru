#pragma once
#include "sdl_api.hpp"
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <sys/stat.h>

enum ActionId {
    ACT_LEFT = 0,
    ACT_RIGHT,
    ACT_UP,
    ACT_DOWN,
    ACT_JUMP,
    ACT_ATTACK,
    ACT_DASH,
    ACT_DEFLECT,
    ACT_SPIRIT,
    ACT_HEAL,
    ACT_INTERACT,
    ACT_INVENTORY,
    ACT_MAP,
    ACT_QUICK,
    ACT_PAUSE,
    ACT_CONFIRM,
    ACT_BACK,
    ACT_COUNT
};

inline const char* const ACTION_NAMES[ACT_COUNT] = {
    "MOVE LEFT", "MOVE RIGHT", "LOOK UP", "LOOK DOWN / POISE",
    "JUMP", "KATANA ATTACK", "DASH", "DEFLECT / PARRY",
    "SPIRIT TECHNIQUE", "HEAL", "INTERACT", "INVENTORY / TALISMANS",
    "WORLD MAP", "QUICK TECHNIQUE", "PAUSE", "CONFIRM", "BACK"
};

struct ResolutionOption { int w, h; const char* label; };
inline const ResolutionOption RESOLUTIONS[6] = {
    {1280, 720,  "1280 X 720 (720P)"},
    {1366, 768,  "1366 X 768"},
    {1600, 900,  "1600 X 900 (900P)"},
    {1920, 1080, "1920 X 1080 (1080P)"},
    {2560, 1440, "2560 X 1440 (1440P)"},
    {3840, 2160, "3840 X 2160 (4K)"}
};

enum DisplayModeOpt { DISP_WINDOWED = 0, DISP_BORDERLESS = 1, DISP_FULLSCREEN = 2 };
enum PresetLevel { PRESET_LOW = 0, PRESET_MED = 1, PRESET_HIGH = 2, PRESET_ULTRA = 3, PRESET_CUSTOM = 4 };
enum DifficultyMode { DIFF_STORY = 0, DIFF_NORMAL = 1, DIFF_VETERAN = 2 };

inline std::string getUserDataDir() {
    const char* xdg = std::getenv("XDG_DATA_HOME");
    std::string base;
    if (xdg && xdg[0] != '\0') {
        base = std::string(xdg) + "/kagetsuru";
    } else {
        const char* home = std::getenv("HOME");
        if (home && home[0] != '\0') base = std::string(home) + "/.local/share/kagetsuru";
        else base = "./saves";
    }
    mkdir(base.c_str(), 0755);
    mkdir((base + "/exports").c_str(), 0755);
    return base;
}

struct GameSettings {
    int resIdx = 0;
    int displayMode = DISP_WINDOWED;
    bool vsync = true;
    int fpsLimit = 60; // 30, 60, 120, 0
    bool showFps = true;

    int preset = PRESET_HIGH;
    int textureQuality = 2;   // 0..3
    int spriteFiltering = 1;  // 0=Nearest, 1=Linear, 2=Aniso
    int bgDetail = 2;         // 0..2
    int animQuality = 2;      // 0..2
    int particleDensity = 2;  // 0..3
    int lightingQuality = 2;  // 0..2
    int shadowQuality = 2;    // 0..2
    int glowQuality = 2;      // 0..2
    int parallaxQuality = 2;  // 0..2
    int fogQuality = 2;       // 0..2
    bool postProcess = true;
    bool antiAlias = true;
    bool screenShake = true;

    // Audio (0..100)
    int masterVol = 85;
    int musicVol = 68;
    int sfxVol = 85;
    int ambVol = 72;
    int dialogVol = 80;

    // Difficulty & Accessibility
    int difficulty = DIFF_NORMAL;
    int incomingDmgPct = 100;   // 50, 75, 100, 125
    int enemyAggro = 1;         // 0=Calm, 1=Standard, 2=Fierce
    bool generousHealing = false;
    bool frequentCheckpoints = true;
    int flashIntensity = 2;     // 0=Off, 1=Low, 2=Normal
    bool timingAssist = false;  // Widens parry/deflect window

    int keys[ACT_COUNT]{};

    void resetKeys() {
        keys[ACT_LEFT] = sdl::SC_A;
        keys[ACT_RIGHT] = sdl::SC_D;
        keys[ACT_UP] = sdl::SC_W;
        keys[ACT_DOWN] = sdl::SC_S;
        keys[ACT_JUMP] = sdl::SC_SPACE;
        keys[ACT_ATTACK] = sdl::SC_J;
        keys[ACT_DASH] = sdl::SC_K;
        keys[ACT_DEFLECT] = sdl::SC_L;
        keys[ACT_SPIRIT] = sdl::SC_U;
        keys[ACT_HEAL] = sdl::SC_H;
        keys[ACT_INTERACT] = sdl::SC_E;
        keys[ACT_INVENTORY] = sdl::SC_TAB;
        keys[ACT_MAP] = sdl::SC_M;
        keys[ACT_QUICK] = sdl::SC_Q;
        keys[ACT_PAUSE] = sdl::SC_ESCAPE;
        keys[ACT_CONFIRM] = sdl::SC_RETURN;
        keys[ACT_BACK] = sdl::SC_BACKSPACE;
    }

    void applyPreset(int p) {
        preset = p;
        if (p == PRESET_LOW) {
            textureQuality = 1; spriteFiltering = 0; bgDetail = 0; animQuality = 1;
            particleDensity = 0; lightingQuality = 0; shadowQuality = 0; glowQuality = 0;
            parallaxQuality = 0; fogQuality = 0; postProcess = false; antiAlias = false; screenShake = true;
        } else if (p == PRESET_MED) {
            textureQuality = 2; spriteFiltering = 1; bgDetail = 1; animQuality = 2;
            particleDensity = 1; lightingQuality = 1; shadowQuality = 1; glowQuality = 1;
            parallaxQuality = 1; fogQuality = 1; postProcess = true; antiAlias = true; screenShake = true;
        } else if (p == PRESET_HIGH) {
            textureQuality = 2; spriteFiltering = 1; bgDetail = 2; animQuality = 2;
            particleDensity = 2; lightingQuality = 2; shadowQuality = 2; glowQuality = 2;
            parallaxQuality = 2; fogQuality = 2; postProcess = true; antiAlias = true; screenShake = true;
        } else if (p == PRESET_ULTRA) {
            textureQuality = 3; spriteFiltering = 2; bgDetail = 2; animQuality = 2;
            particleDensity = 3; lightingQuality = 2; shadowQuality = 2; glowQuality = 2;
            parallaxQuality = 2; fogQuality = 2; postProcess = true; antiAlias = true; screenShake = true;
        }
    }

    void applyDifficultyDefaults(int d) {
        difficulty = d;
        if (d == DIFF_STORY) {
            incomingDmgPct = 50; enemyAggro = 0; generousHealing = true;
            frequentCheckpoints = true; timingAssist = true;
        } else if (d == DIFF_NORMAL) {
            incomingDmgPct = 100; enemyAggro = 1; generousHealing = false;
            frequentCheckpoints = true; timingAssist = false;
        } else {
            incomingDmgPct = 125; enemyAggro = 2; generousHealing = false;
            frequentCheckpoints = false; timingAssist = false;
        }
    }

    GameSettings() { resetKeys(); applyPreset(PRESET_HIGH); applyDifficultyDefaults(DIFF_NORMAL); }

    bool save(const std::string& path = "") const {
        std::string p = path.empty() ? (getUserDataDir() + "/settings.cfg") : path;
        FILE* f = std::fopen(p.c_str(), "wb");
        if (!f) return false;
        uint32_t magic = 0x4B475331u, ver = 1;
        std::fwrite(&magic, 4, 1, f);
        std::fwrite(&ver, 4, 1, f);
        std::fwrite(this, sizeof(GameSettings), 1, f);
        std::fclose(f);
        return true;
    }

    bool load(const std::string& path = "") {
        std::string p = path.empty() ? (getUserDataDir() + "/settings.cfg") : path;
        FILE* f = std::fopen(p.c_str(), "rb");
        if (!f) return false;
        uint32_t magic = 0, ver = 0;
        if (std::fread(&magic, 4, 1, f) != 1 || std::fread(&ver, 4, 1, f) != 1 || magic != 0x4B475331u || ver != 1) {
            std::fclose(f); return false;
        }
        GameSettings tmp;
        if (std::fread(&tmp, sizeof(GameSettings), 1, f) == 1 && tmp.resIdx >= 0 && tmp.resIdx < 6) {
            *this = tmp;
            std::fclose(f);
            return true;
        }
        std::fclose(f);
        return false;
    }
};

inline std::string scancodeName(int sc) {
    if (sc >= sdl::SC_A && sc <= sdl::SC_Z) return std::string(1, static_cast<char>('A' + (sc - sdl::SC_A)));
    if (sc >= sdl::SC_1 && sc <= sdl::SC_9) return std::string(1, static_cast<char>('1' + (sc - sdl::SC_1)));
    switch (sc) {
        case sdl::SC_0: return "0";
        case sdl::SC_SPACE: return "SPACE";
        case sdl::SC_RETURN: return "ENTER";
        case sdl::SC_ESCAPE: return "ESC";
        case sdl::SC_TAB: return "TAB";
        case sdl::SC_BACKSPACE: return "BKSP";
        case sdl::SC_LEFT: return "LEFT";
        case sdl::SC_RIGHT: return "RIGHT";
        case sdl::SC_UP: return "UP";
        case sdl::SC_DOWN: return "DOWN";
        case sdl::SC_LSHIFT: case sdl::SC_RSHIFT: return "SHIFT";
        case sdl::SC_LCTRL: case sdl::SC_RCTRL: return "CTRL";
        case sdl::SC_LALT: case sdl::SC_RALT: return "ALT";
        default: return "KEY" + std::to_string(sc);
    }
}
