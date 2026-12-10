#pragma once
#include "sdl_api.hpp"
#include <cstdio>
#include <cstring>
#include <string>

enum ActionId {
    ACT_LEFT = 0,
    ACT_RIGHT,
    ACT_UP,
    ACT_DOWN,
    ACT_JUMP,
    ACT_ATTACK,
    ACT_DASH,
    ACT_SPELL,
    ACT_FOCUS,
    ACT_INTERACT,
    ACT_INVENTORY,
    ACT_PAUSE,
    ACT_QUICK1,
    ACT_QUICK2,
    ACT_QUICK3,
    ACT_QUICK4,
    ACT_COUNT
};

inline const char* const ACTION_NAMES[ACT_COUNT] = {
    "MOVE LEFT", "MOVE RIGHT", "LOOK UP", "CROUCH / DOWN",
    "JUMP", "ATTACK", "DASH", "SPELL",
    "FOCUS / HEAL", "INTERACT", "CHARMS / INV", "PAUSE",
    "QUICK CHARM 1", "QUICK CHARM 2", "QUICK CHARM 3", "QUICK CHARM 4"
};

struct ResolutionOption {
    int w, h;
    const char* label;
};

inline const ResolutionOption RESOLUTIONS[6] = {
    {1280, 720,  "1280 X 720"},
    {1366, 768,  "1366 X 768"},
    {1600, 900,  "1600 X 900"},
    {1920, 1080, "1920 X 1080"},
    {2560, 1440, "2560 X 1440"},
    {3840, 2160, "3840 X 2160"}
};

enum DisplayModeOpt { DISP_WINDOWED = 0, DISP_BORDERLESS = 1, DISP_EXCLUSIVE = 2 };
enum PresetLevel { PRESET_LOW = 0, PRESET_MED = 1, PRESET_HIGH = 2, PRESET_ULTRA = 3, PRESET_CUSTOM = 4 };

struct GameSettings {
    // Display
    int resIdx = 0;       // 0..5
    int displayMode = 0;  // 0=Windowed, 1=Borderless, 2=Exclusive
    bool vsync = true;
    int fpsLimit = 60;    // 30, 60, 120, 0(Unlimited)
    bool showFps = true;

    // Graphics Preset + 15 Individual Options
    int preset = PRESET_HIGH;
    int spriteQuality = 2;     // 0=Low, 1=Med, 2=High, 3=Ultra
    int animQuality = 2;       // 0=Basic, 1=Standard, 2=Full
    int bgDetail = 2;          // 0=Minimal, 1=Med, 2=Full
    int particleDensity = 2;   // 0=Low(30%), 1=Med(65%), 2=High(100%), 3=Ultra(150%)
    int lightingQuality = 2;   // 0=Off, 1=Simple, 2=Dynamic
    int glowQuality = 2;       // 0=Off, 1=Soft, 2=Full
    int shadowQuality = 2;     // 0=Off, 1=Drop, 2=Soft+WaterRefl
    int parallaxQuality = 2;   // 0=Static, 1=1-Layer, 2=Multi-Layer
    int fogQuality = 2;        // 0=Off, 1=Light, 2=Layered
    bool postProcess = true;   // Vignette + Hit/Boss tint
    bool antiAlias = true;     // Linear smoothing hint
    bool screenShake = true;
    bool motionEffects = true; // Dash ghosts + weapon trails
    bool envEffects = true;    // Water ripples, swaying grass, rain/embers
    int texFiltering = 1;      // 0=Nearest, 1=Linear, 2=Anisotropic(Best)

    // Audio (0..100)
    int masterVol = 80;
    int musicVol = 65;
    int sfxVol = 85;
    int ambVol = 70;

    // Gameplay & Input
    bool relaxedMode = false;
    bool keyRepeat = false;
    int keys[ACT_COUNT]{};

    void resetKeys() {
        keys[ACT_LEFT] = sdl::SC_A;
        keys[ACT_RIGHT] = sdl::SC_D;
        keys[ACT_UP] = sdl::SC_W;
        keys[ACT_DOWN] = sdl::SC_S;
        keys[ACT_JUMP] = sdl::SC_SPACE;
        keys[ACT_ATTACK] = sdl::SC_J;
        keys[ACT_DASH] = sdl::SC_K;
        keys[ACT_SPELL] = sdl::SC_U;
        keys[ACT_FOCUS] = sdl::SC_H;
        keys[ACT_INTERACT] = sdl::SC_E;
        keys[ACT_INVENTORY] = sdl::SC_TAB;
        keys[ACT_PAUSE] = sdl::SC_ESCAPE;
        keys[ACT_QUICK1] = sdl::SC_1;
        keys[ACT_QUICK2] = sdl::SC_2;
        keys[ACT_QUICK3] = sdl::SC_3;
        keys[ACT_QUICK4] = sdl::SC_4;
    }

    void applyPreset(int p) {
        preset = p;
        if (p == PRESET_LOW) {
            spriteQuality = 1; animQuality = 1; bgDetail = 0; particleDensity = 0;
            lightingQuality = 0; glowQuality = 0; shadowQuality = 0; parallaxQuality = 0;
            fogQuality = 0; postProcess = false; antiAlias = false; screenShake = true;
            motionEffects = false; envEffects = false; texFiltering = 0;
        } else if (p == PRESET_MED) {
            spriteQuality = 2; animQuality = 2; bgDetail = 1; particleDensity = 1;
            lightingQuality = 1; glowQuality = 1; shadowQuality = 1; parallaxQuality = 1;
            fogQuality = 1; postProcess = true; antiAlias = true; screenShake = true;
            motionEffects = true; envEffects = true; texFiltering = 1;
        } else if (p == PRESET_HIGH) {
            spriteQuality = 2; animQuality = 2; bgDetail = 2; particleDensity = 2;
            lightingQuality = 2; glowQuality = 2; shadowQuality = 2; parallaxQuality = 2;
            fogQuality = 2; postProcess = true; antiAlias = true; screenShake = true;
            motionEffects = true; envEffects = true; texFiltering = 1;
        } else if (p == PRESET_ULTRA) {
            spriteQuality = 3; animQuality = 2; bgDetail = 2; particleDensity = 3;
            lightingQuality = 2; glowQuality = 2; shadowQuality = 2; parallaxQuality = 2;
            fogQuality = 2; postProcess = true; antiAlias = true; screenShake = true;
            motionEffects = true; envEffects = true; texFiltering = 2;
        }
    }

    GameSettings() { resetKeys(); applyPreset(PRESET_HIGH); }

    bool save(const char* path = "saves/settings.cfg") const {
        FILE* f = std::fopen(path, "wb");
        if (!f) return false;
        uint32_t magic = 0x56484346u; // VHCF
        uint32_t ver = 2;
        std::fwrite(&magic, sizeof(magic), 1, f);
        std::fwrite(&ver, sizeof(ver), 1, f);
        std::fwrite(this, sizeof(GameSettings), 1, f);
        std::fclose(f);
        return true;
    }

    bool load(const char* path = "saves/settings.cfg") {
        FILE* f = std::fopen(path, "rb");
        if (!f) return false;
        uint32_t magic = 0, ver = 0;
        if (std::fread(&magic, sizeof(magic), 1, f) != 1 ||
            std::fread(&ver, sizeof(ver), 1, f) != 1 ||
            magic != 0x56484346u || ver != 2) {
            std::fclose(f);
            return false;
        }
        GameSettings tmp;
        if (std::fread(&tmp, sizeof(GameSettings), 1, f) == 1) {
            if (tmp.resIdx >= 0 && tmp.resIdx < 6 && tmp.displayMode >= 0 && tmp.displayMode <= 2) {
                *this = tmp;
                std::fclose(f);
                return true;
            }
        }
        std::fclose(f);
        return false;
    }
};

inline std::string scancodeName(int sc) {
    if (sc >= sdl::SC_A && sc <= sdl::SC_Z) {
        char c = static_cast<char>('A' + (sc - sdl::SC_A));
        return std::string(1, c);
    }
    if (sc >= sdl::SC_1 && sc <= sdl::SC_9) {
        return std::string(1, static_cast<char>('1' + (sc - sdl::SC_1)));
    }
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
