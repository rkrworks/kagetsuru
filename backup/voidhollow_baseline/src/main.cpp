#include "sdl_api.hpp"
#include "config.hpp"
#include "audio.hpp"
#include "assets.hpp"
#include "save.hpp"
#include "world.hpp"
#include "entities.hpp"
#include "renderer.hpp"

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <string>
#include <vector>

static void applyWindowSettings(sdl::API& api, void* win, void* ren,
                                GameSettings& cfg, AssetManager& assets) {
    int rw = RESOLUTIONS[cfg.resIdx].w;
    int rh = RESOLUTIONS[cfg.resIdx].h;

    if (api.SetWindowFullscreen) {
        if (cfg.displayMode == DISP_WINDOWED) {
            api.SetWindowFullscreen(win, 0);
            if (api.SetWindowSize) api.SetWindowSize(win, rw, rh);
            if (api.SetWindowPosition) api.SetWindowPosition(win, sdl::WINDOWPOS_CENTERED, sdl::WINDOWPOS_CENTERED);
        } else if (cfg.displayMode == DISP_BORDERLESS) {
            api.SetWindowFullscreen(win, sdl::WINDOW_FULLSCREEN_DESKTOP);
        } else {
            if (api.SetWindowSize) api.SetWindowSize(win, rw, rh);
            api.SetWindowFullscreen(win, sdl::WINDOW_FULLSCREEN);
        }
    }
    if (api.RenderSetVSync) api.RenderSetVSync(ren, cfg.vsync ? 1 : 0);
    assets.reloadTextures(cfg);
}

int main() {
    sdl::API api;
    if (!api.load()) {
        std::printf("Error: Could not load libSDL2-2.0.so.0 via dlopen.\n");
        return 1;
    }
    if (api.Init(sdl::INIT_VIDEO | sdl::INIT_AUDIO) < 0) {
        if (api.Init(sdl::INIT_VIDEO) < 0) {
            std::printf("Error: SDL_Init failed.\n");
            return 1;
        }
    }

    GameSettings cfg;
    cfg.load();

    // Clamp resolution if larger than current display supports
    if (api.GetCurrentDisplayMode) {
        sdl::DisplayMode dm{};
        if (api.GetCurrentDisplayMode(0, &dm) == 0 && dm.w > 0 && dm.h > 0) {
            while (cfg.resIdx > 0 && (RESOLUTIONS[cfg.resIdx].w > dm.w || RESOLUTIONS[cfg.resIdx].h > dm.h)) {
                cfg.resIdx--;
            }
        }
    }

    int initW = RESOLUTIONS[cfg.resIdx].w;
    int initH = RESOLUTIONS[cfg.resIdx].h;
    void* win = api.CreateWindow("VOIDHOLLOW : Vessel of Ash (Remastered)",
                                 sdl::WINDOWPOS_CENTERED, sdl::WINDOWPOS_CENTERED,
                                 initW, initH, sdl::WINDOW_SHOWN | sdl::WINDOW_RESIZABLE);
    if (!win) { api.Quit(); return 1; }

    uint32_t rflags = sdl::RENDERER_ACCELERATED | (cfg.vsync ? sdl::RENDERER_PRESENTVSYNC : 0u);
    void* ren = api.CreateRenderer(win, -1, rflags);
    if (!ren) ren = api.CreateRenderer(win, -1, 0);
    if (!ren) { api.DestroyWindow(win); api.Quit(); return 1; }

    api.RenderSetLogicalSize(ren, BASE_W, BASE_H);
    api.SetRenderDrawBlendMode(ren, sdl::BLENDMODE_BLEND);

    AssetManager assets;
    assets.init(&api, ren, cfg);

    AudioEngine audio;
    audio.init(&api, cfg);

    Renderer2D R{&api, ren, &assets};

    if (cfg.displayMode != DISP_WINDOWED) {
        applyWindowSettings(api, win, ren, cfg, assets);
    }

    // World & Gameplay State
    GameWorld W;
    Player P;
    std::vector<Projectile> projs;
    std::vector<Particle> parts;
    std::vector<AfterImage> ghosts;
    std::vector<FloatingText> floatTexts;

    bool bossDefeated[3]{false, false, false};
    bool miniBossDefeated[2]{false, false};
    int activeBossIdx = -1;
    int activeSlot = 0;

    enum ScreenMode {
        SCR_TITLE = 0,
        SCR_SAVES,
        SCR_SETTINGS,
        SCR_CONTROLS,
        SCR_PLAY,
        SCR_VICTORY
    };
    ScreenMode screen = SCR_TITLE;
    ScreenMode settingsReturn = SCR_TITLE;

    bool running = true;
    bool paused = false;
    bool charmMenu = false;

    // UI Menu Cursors
    int titleCursor = 0;
    int saveCursor = 0;
    bool confirmDelete = false;
    int settingsCursor = 0;
    GameSettings stagedCfg = cfg;
    int controlsCursor = 0;
    bool waitingRemap = false;
    std::string uiToast;
    float uiToastTimer = 0.0f;

    // Camera, Cinematics & Feedback
    float camX = 0, camY = 0;
    float shakeTimer = 0, shakeMag = 0;
    float hitstop = 0;
    float fadeAlpha = 1.0f, fadeTarget = 0.0f;
    float runTime = 0;
    int hitsTaken = 0;
    int currentBiome = 0;
    float bannerTimer = 0.0f;
    std::string bannerTitle = "FORGOTTEN CROSSROADS";
    std::string bannerSub = "RUINS OF THE ANCIENT KINGDOM";
    float loreTimer = 0.0f;
    std::string loreText;

    float bossIntroTimer = 0.0f;
    int introBossKind = -1;
    bool bossIntroPlayed[3]{false, false, false};

    float deathTimer = 0.0f;
    float victoryTimer = 0.0f;
    float footstepDist = 0.0f;

    // RNG & Ambient Embers
    uint32_t rng = 0xCAFEBABEu;
    auto randf = [&]() -> float {
        rng = rng * 1664525u + 1013904223u;
        return static_cast<float>((rng >> 8) & 0xFFFF) / 65536.0f;
    };
    struct Ember { float x, y, vx, vy, r, phase; };
    std::vector<Ember> embers(110);
    for (auto& em : embers) {
        em.x = randf() * MAP_W * TILE_SZ;
        em.y = randf() * MAP_H * TILE_SZ;
        em.vx = (randf() - 0.5f) * 24.0f;
        em.vy = -12.0f - randf() * 24.0f;
        em.r = 1.5f + randf() * 2.5f;
        em.phase = randf() * 6.28f;
    }

    auto spawnParticles = [&](float x, float y, int baseCount, sdl::Color c, float speed, bool grav = false) {
        float scale = (cfg.particleDensity == 0) ? 0.30f :
                      (cfg.particleDensity == 1) ? 0.65f :
                      (cfg.particleDensity == 2) ? 1.00f : 1.45f;
        int count = std::max(1, static_cast<int>(baseCount * scale));
        int cap = (cfg.particleDensity == 0) ? 140 : (cfg.particleDensity == 1 ? 300 : 600);
        if (static_cast<int>(parts.size()) >= cap) return;
        for (int i = 0; i < count; ++i) {
            float ang = randf() * 6.28318f;
            float spd = (0.3f + 0.7f * randf()) * speed;
            Particle pt;
            pt.x = x; pt.y = y;
            pt.vx = std::cos(ang) * spd; pt.vy = std::sin(ang) * spd;
            pt.life = pt.maxLife = 0.25f + randf() * 0.45f;
            pt.size = 2.5f + randf() * 3.5f;
            pt.color = c;
            pt.gravity = grav;
            parts.push_back(pt);
        }
    };

    auto pushFloatText = [&](float x, float y, const std::string& txt, sdl::Color c) {
        floatTexts.push_back({x, y, -48.0f, 0.75f, txt, c});
    };

    auto aabb = [](float ax, float ay, float aw, float ah, float bx, float by, float bw, float bh) {
        return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
    };

    auto buildSaveSnapshot = [&]() -> SaveSlotData {
        SaveSlotData s;
        s.occupied = true;
        s.playtime = runTime;
        s.deaths = P.deaths;
        s.biome = currentBiome;
        s.px = P.x; s.py = P.y;
        s.benchX = P.benchX; s.benchY = P.benchY;
        s.hp = P.hp; s.maxHp = P.maxHp; s.soul = P.soul; s.geo = P.geo;
        s.shadowDash = P.shadowDashUnlocked;
        s.mantisMastery = P.mantisClawMastery;
        s.abyssShriek = P.abyssShriekUnlocked;
        for (int i = 0; i < 6; ++i) {
            s.charmUnlocked[i] = P.charmUnlocked[i];
            s.charmEquipped[i] = P.charmEquipped[i];
        }
        for (int i = 0; i < 4; ++i) s.relicFound[i] = P.relicFound[i];
        for (int i = 0; i < 3; ++i) {
            s.bossDefeated[i] = bossDefeated[i];
            s.secretWallBroken[i] = W.secretBroken[i];
        }
        for (int i = 0; i < 2; ++i) s.miniBossDefeated[i] = miniBossDefeated[i];
        return s;
    };

    auto startFromSlot = [&](int slot, bool loadExisting) {
        activeSlot = slot;
        SaveSlotData s;
        bool loaded = loadExisting && readSaveSlot(slot, s);
        W.build(cfg.relaxedMode);
        projs.clear(); parts.clear(); ghosts.clear(); floatTexts.clear();
        P = Player{};
        if (loaded) {
            runTime = s.playtime;
            P.deaths = s.deaths;
            P.x = s.benchX; P.y = s.benchY;
            P.benchX = s.benchX; P.benchY = s.benchY;
            P.hp = s.maxHp; P.maxHp = s.maxHp; P.soul = s.soul; P.geo = s.geo;
            P.shadowDashUnlocked = s.shadowDash;
            P.mantisClawMastery = s.mantisMastery;
            P.abyssShriekUnlocked = s.abyssShriek;
            for (int i = 0; i < 6; ++i) {
                P.charmUnlocked[i] = s.charmUnlocked[i];
                P.charmEquipped[i] = s.charmEquipped[i];
            }
            for (int i = 0; i < 4; ++i) P.relicFound[i] = s.relicFound[i];
            for (int i = 0; i < 3; ++i) {
                bossDefeated[i] = s.bossDefeated[i];
                bossIntroPlayed[i] = s.bossDefeated[i];
                W.secretBroken[i] = s.secretWallBroken[i];
            }
            for (int i = 0; i < 2; ++i) miniBossDefeated[i] = s.miniBossDefeated[i];
            if (W.secretBroken[0]) W.fillRect(30, 35, 1, 4, TILE_EMPTY);
            if (W.secretBroken[1]) W.fillRect(84, 12, 1, 5, TILE_EMPTY);
            if (W.secretBroken[2]) W.fillRect(155, 12, 1, 5, TILE_EMPTY);
            for (auto& obj : W.objects) {
                if (obj.type == OBJ_CHARM && P.charmUnlocked[obj.id]) obj.collected = true;
                if (obj.type == OBJ_RELIC && P.relicFound[obj.id]) obj.collected = true;
                if (obj.type == OBJ_SPELL_SHRINE && P.abyssShriekUnlocked) obj.collected = true;
            }
            for (auto& e : W.enemies) {
                if (e.isBoss() && bossDefeated[e.kind - BOSS_FALSE_KNIGHT]) e.alive = false;
                if (e.isMiniBoss() && miniBossDefeated[e.kind - MINI_MAWLEK]) e.alive = false;
            }
        } else {
            runTime = 0; hitsTaken = 0;
            bossDefeated[0] = bossDefeated[1] = bossDefeated[2] = false;
            bossIntroPlayed[0] = bossIntroPlayed[1] = bossIntroPlayed[2] = false;
            miniBossDefeated[0] = miniBossDefeated[1] = false;
            P.x = 8 * TILE_SZ; P.y = 33 * TILE_SZ - 6;
            P.benchX = P.x; P.benchY = P.y;
            if (cfg.relaxedMode) { P.maxHp = P.hp = 6; }
        }
        for (int i = 0; i < 10; ++i) { P.capeX[i] = P.x; P.capeY[i] = P.y; }
        currentBiome = (P.x < 65 * TILE_SZ) ? 0 : (P.x < 134 * TILE_SZ) ? 1 : 2;
        bannerTitle = currentBiome == 0 ? "FORGOTTEN CROSSROADS" :
                      currentBiome == 1 ? "FUNGAL SANCTUM" : "ABYSSAL SPIRE";
        bannerSub = currentBiome == 0 ? "RUINS OF THE ANCIENT KINGDOM" :
                    currentBiome == 1 ? "BIOLUMINESCENT SPORE GROVE" : "THRONE OF THE HOLLOW SOVEREIGN";
        bannerTimer = 3.0f;
        activeBossIdx = -1;
        bossIntroTimer = 0.0f;
        deathTimer = 0.0f;
        victoryTimer = 0.0f;
        paused = false;
        charmMenu = false;
        fadeAlpha = 1.0f;
        fadeTarget = 0.0f;
        screen = SCR_PLAY;
        audio.play(CLIP_RESPAWN, 0.7f);
    };

    auto damagePlayer = [&](int dmg, float knockX) {
        if (P.invuln > 0 || P.dashTimer > 0 || P.diveTimer > 0 || deathTimer > 0) return;
        if (cfg.relaxedMode && dmg > 1) dmg = 1;
        P.hp -= dmg;
        hitsTaken++;
        P.invuln = P.charmEquipped[4] ? 1.55f : 1.15f;
        P.flash = 0.25f;
        P.focusTimer = 0.0f;
        P.vx = knockX;
        P.vy = -310.0f;
        hitstop = 0.065f;
        if (cfg.screenShake) { shakeTimer = 0.24f; shakeMag = 9.0f; }
        audio.play(CLIP_HIT_FLESH, 0.9f);
        spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 18, {235, 242, 255, 230}, 260.0f, true);
        pushFloatText(P.x, P.y - 14, "-" + std::to_string(dmg), {255, 110, 110, 255});

        // Thorns of Agony retaliation
        if (P.charmEquipped[5]) {
            int thornDmg = P.synUnbrokenVessel() ? 24 : 12;
            if (P.synUnbrokenVessel()) P.soul = std::min(P.maxSoul, P.soul + 15);
            spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 22, {185, 120, 255, 240}, 300.0f);
            for (auto& e : W.enemies) {
                if (e.alive && std::fabs((e.x + e.w * 0.5f) - (P.x + P.w * 0.5f)) < 110.0f &&
                    std::fabs((e.y + e.h * 0.5f) - (P.y + P.h * 0.5f)) < 90.0f) {
                    e.hp -= thornDmg; e.flash = 0.16f;
                }
            }
        }

        if (P.hp <= 0) {
            P.hp = 0;
            P.deaths++;
            deathTimer = 1.7f;
            audio.play(CLIP_DEATH, 0.9f);
        }
    };

    auto respawnAtBench = [&]() {
        P.hp = P.maxHp;
        P.soul = 33;
        P.x = P.benchX; P.y = P.benchY;
        P.vx = P.vy = 0;
        P.invuln = 0.9f;
        P.focusTimer = 0.0f;
        projs.clear();
        activeBossIdx = -1;
        bossIntroTimer = 0.0f;
        for (auto& e : W.enemies) {
            if (e.isBoss()) {
                int bi = e.kind - BOSS_FALSE_KNIGHT;
                if (!bossDefeated[bi]) {
                    e.alive = true; e.hp = e.maxHp; e.stagger = 0; e.staggerTimer = 0;
                    e.x = e.spawnX * TILE_SZ; e.y = e.spawnY * TILE_SZ - (e.h - TILE_SZ);
                    e.vx = e.vy = 0; e.state = 0; e.phase = 1; e.aiTimer = 0.6f;
                }
            } else if (!e.isMiniBoss() || !miniBossDefeated[e.kind - MINI_MAWLEK]) {
                e.alive = true; e.hp = e.maxHp; e.stagger = 0; e.staggerTimer = 0;
                e.x = e.spawnX * TILE_SZ; e.y = e.spawnY * TILE_SZ - (e.h - TILE_SZ);
                e.vx = e.vy = 0; e.state = 0;
            }
        }
        writeSaveSlot(activeSlot, buildSaveSnapshot());
        audio.play(CLIP_RESPAWN, 0.75f);
        fadeAlpha = 1.0f; fadeTarget = 0.0f;
    };

    // Performance monitoring & frame timing
    uint64_t perfFreq = api.GetPerformanceFrequency ? api.GetPerformanceFrequency() : 1000ULL;
    uint64_t lastCounter = api.GetPerformanceCounter ? api.GetPerformanceCounter() : api.GetTicks();
    float accum = 0.0f;
    constexpr float FIXED_DT = 1.0f / 60.0f;
    float fpsSmooth = 60.0f;
    float frameMsSmooth = 16.6f;
    bool prevKeyState[512]{};

    while (running) {
        uint64_t nowCounter = api.GetPerformanceCounter ? api.GetPerformanceCounter() : api.GetTicks();
        float frameDt = static_cast<float>(nowCounter - lastCounter) / static_cast<float>(perfFreq);
        lastCounter = nowCounter;
        if (frameDt <= 0.0f) frameDt = 0.001f;
        if (frameDt > 0.05f) frameDt = 0.05f;
        fpsSmooth = fpsSmooth * 0.92f + (1.0f / frameDt) * 0.08f;
        frameMsSmooth = frameMsSmooth * 0.92f + (frameDt * 1000.0f) * 0.08f;

        if (uiToastTimer > 0) uiToastTimer -= frameDt;
        fadeAlpha += (fadeTarget - fadeAlpha) * std::min(1.0f, frameDt * 5.0f);

        int lastPressedScancode = 0;
        sdl::Event ev;
        while (api.PollEvent(&ev)) {
            if (ev.type == sdl::QUIT_EVT) running = false;
            else if (ev.type == sdl::KEYDOWN_EVT && ev.key.repeat == 0) {
                lastPressedScancode = ev.key.keysym.scancode;
            }
        }

        const uint8_t* ks = api.GetKeyboardState(nullptr);
        auto down = [&](int sc) -> bool { return (sc > 0 && sc < 512) ? (ks[sc] != 0) : false; };
        auto pressed = [&](int sc) -> bool { return (sc > 0 && sc < 512) ? (ks[sc] != 0 && !prevKeyState[sc]) : false; };

        auto actDown = [&](int act) -> bool {
            if (down(cfg.keys[act])) return true;
            if (act == ACT_LEFT && down(sdl::SC_LEFT)) return true;
            if (act == ACT_RIGHT && down(sdl::SC_RIGHT)) return true;
            if (act == ACT_UP && down(sdl::SC_UP)) return true;
            if (act == ACT_DOWN && down(sdl::SC_DOWN)) return true;
            if (act == ACT_DASH && (down(sdl::SC_LSHIFT) || down(sdl::SC_RSHIFT))) return true;
            return false;
        };
        auto actPressed = [&](int act) -> bool {
            if (pressed(cfg.keys[act])) return true;
            if (cfg.keyRepeat && lastPressedScancode == cfg.keys[act]) return true;
            if (act == ACT_LEFT && pressed(sdl::SC_LEFT)) return true;
            if (act == ACT_RIGHT && pressed(sdl::SC_RIGHT)) return true;
            if (act == ACT_UP && pressed(sdl::SC_UP)) return true;
            if (act == ACT_DOWN && pressed(sdl::SC_DOWN)) return true;
            if (act == ACT_DASH && (pressed(sdl::SC_LSHIFT) || pressed(sdl::SC_RSHIFT))) return true;
            return false;
        };

        bool uiUp = pressed(sdl::SC_UP) || pressed(sdl::SC_W);
        bool uiDown = pressed(sdl::SC_DOWN) || pressed(sdl::SC_S);
        bool uiLeft = pressed(sdl::SC_LEFT) || pressed(sdl::SC_A);
        bool uiRight = pressed(sdl::SC_RIGHT) || pressed(sdl::SC_D);
        bool uiOk = pressed(sdl::SC_RETURN) || pressed(sdl::SC_SPACE);
        bool uiBack = pressed(sdl::SC_ESCAPE);

        // ====================================================================
        // MENU INPUT ROUTING
        // ====================================================================
        if (screen == SCR_TITLE) {
            if (uiUp) { titleCursor = (titleCursor + 4) % 5; audio.play(CLIP_INTERACT, 0.4f); }
            if (uiDown) { titleCursor = (titleCursor + 1) % 5; audio.play(CLIP_INTERACT, 0.4f); }
            if (uiOk) {
                audio.play(CLIP_INTERACT, 0.6f);
                if (titleCursor == 0) startFromSlot(0, true);
                else if (titleCursor == 1) { screen = SCR_SAVES; confirmDelete = false; }
                else if (titleCursor == 2) { stagedCfg = cfg; settingsReturn = SCR_TITLE; screen = SCR_SETTINGS; }
                else if (titleCursor == 3) { settingsReturn = SCR_TITLE; screen = SCR_CONTROLS; waitingRemap = false; }
                else if (titleCursor == 4) running = false;
            }
            if (uiBack) running = false;
        } else if (screen == SCR_SAVES) {
            if (confirmDelete) {
                if (pressed(sdl::SC_Y) || uiOk) {
                    deleteSaveSlot(saveCursor);
                    confirmDelete = false;
                    uiToast = "SAVE SLOT DELETED"; uiToastTimer = 2.0f;
                    audio.play(CLIP_HIT_ARMOR, 0.6f);
                } else if (pressed(sdl::SC_N) || uiBack) {
                    confirmDelete = false;
                }
            } else {
                if (uiUp) { saveCursor = (saveCursor + 2) % 3; audio.play(CLIP_INTERACT, 0.35f); }
                if (uiDown) { saveCursor = (saveCursor + 1) % 3; audio.play(CLIP_INTERACT, 0.35f); }
                if (uiOk) { audio.play(CLIP_INTERACT, 0.6f); startFromSlot(saveCursor, true); }
                if (pressed(sdl::SC_BACKSPACE) || pressed(sdl::SC_X)) {
                    SaveSlotData tmp;
                    if (readSaveSlot(saveCursor, tmp)) confirmDelete = true;
                }
                if (uiBack) screen = SCR_TITLE;
            }
        } else if (screen == SCR_SETTINGS) {
            constexpr int SET_ITEMS = 27;
            if (uiUp) { settingsCursor = (settingsCursor + SET_ITEMS - 1) % SET_ITEMS; audio.play(CLIP_INTERACT, 0.3f); }
            if (uiDown) { settingsCursor = (settingsCursor + 1) % SET_ITEMS; audio.play(CLIP_INTERACT, 0.3f); }
            int delta = (uiRight ? 1 : 0) - (uiLeft ? 1 : 0);
            if (delta != 0 || uiOk) {
                int step = (delta != 0) ? delta : 1;
                switch (settingsCursor) {
                    case 0: stagedCfg.resIdx = (stagedCfg.resIdx + 6 + step) % 6; break;
                    case 1: stagedCfg.displayMode = (stagedCfg.displayMode + 3 + step) % 3; break;
                    case 2: stagedCfg.vsync = !stagedCfg.vsync; break;
                    case 3: {
                        int opts[4] = {30, 60, 120, 0};
                        int idx = 1;
                        for (int k = 0; k < 4; ++k) if (opts[k] == stagedCfg.fpsLimit) idx = k;
                        stagedCfg.fpsLimit = opts[(idx + 4 + step) % 4];
                        break;
                    }
                    case 4: stagedCfg.showFps = !stagedCfg.showFps; break;
                    case 5: {
                        int p = (stagedCfg.preset + 4 + step) % 4;
                        stagedCfg.applyPreset(p);
                        break;
                    }
                    case 6: stagedCfg.spriteQuality = (stagedCfg.spriteQuality + 4 + step) % 4; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 7: stagedCfg.animQuality = (stagedCfg.animQuality + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 8: stagedCfg.bgDetail = (stagedCfg.bgDetail + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 9: stagedCfg.particleDensity = (stagedCfg.particleDensity + 4 + step) % 4; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 10: stagedCfg.lightingQuality = (stagedCfg.lightingQuality + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 11: stagedCfg.glowQuality = (stagedCfg.glowQuality + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 12: stagedCfg.shadowQuality = (stagedCfg.shadowQuality + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 13: stagedCfg.parallaxQuality = (stagedCfg.parallaxQuality + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 14: stagedCfg.fogQuality = (stagedCfg.fogQuality + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 15: stagedCfg.postProcess = !stagedCfg.postProcess; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 16: stagedCfg.antiAlias = !stagedCfg.antiAlias; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 17: stagedCfg.screenShake = !stagedCfg.screenShake; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 18: stagedCfg.motionEffects = !stagedCfg.motionEffects; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 19: stagedCfg.envEffects = !stagedCfg.envEffects; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 20: stagedCfg.texFiltering = (stagedCfg.texFiltering + 3 + step) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 21: stagedCfg.masterVol = std::max(0, std::min(100, stagedCfg.masterVol + step * 5)); audio.syncVolumes(stagedCfg); break;
                    case 22: stagedCfg.musicVol = std::max(0, std::min(100, stagedCfg.musicVol + step * 5)); audio.syncVolumes(stagedCfg); break;
                    case 23: stagedCfg.sfxVol = std::max(0, std::min(100, stagedCfg.sfxVol + step * 5)); audio.syncVolumes(stagedCfg); break;
                    case 24: stagedCfg.ambVol = std::max(0, std::min(100, stagedCfg.ambVol + step * 5)); audio.syncVolumes(stagedCfg); break;
                    case 25: stagedCfg.relaxedMode = !stagedCfg.relaxedMode; break;
                    case 26:
                        if (uiOk) {
                            cfg = stagedCfg;
                            cfg.save();
                            applyWindowSettings(api, win, ren, cfg, assets);
                            audio.syncVolumes(cfg);
                            uiToast = "SETTINGS APPLIED & SAVED"; uiToastTimer = 2.0f;
                            screen = settingsReturn;
                        }
                        break;
                }
            }
            if (pressed(sdl::SC_O)) {
                // Auto-optimize for Integrated Iris Xe / 30+ FPS stability
                stagedCfg.applyPreset(fpsSmooth < 34.0f ? PRESET_LOW : PRESET_MED);
                stagedCfg.fpsLimit = 60;
                stagedCfg.vsync = true;
                uiToast = "AUTO-OPTIMIZED FOR INTEGRATED GPU"; uiToastTimer = 2.4f;
                audio.play(CLIP_HEAL, 0.5f);
            }
            if (uiBack) {
                audio.syncVolumes(cfg);
                screen = settingsReturn;
            }
        } else if (screen == SCR_CONTROLS) {
            if (waitingRemap) {
                if (lastPressedScancode != 0) {
                    if (lastPressedScancode == sdl::SC_ESCAPE) {
                        waitingRemap = false;
                    } else {
                        int conflict = -1;
                        for (int i = 0; i < ACT_COUNT; ++i) {
                            if (i != controlsCursor && cfg.keys[i] == lastPressedScancode) { conflict = i; break; }
                        }
                        if (conflict >= 0) {
                            uiToast = std::string("CONFLICT WITH ") + ACTION_NAMES[conflict];
                            uiToastTimer = 2.4f;
                            audio.play(CLIP_HIT_ARMOR, 0.7f);
                        } else {
                            cfg.keys[controlsCursor] = lastPressedScancode;
                            cfg.save();
                            uiToast = std::string("BOUND ") + ACTION_NAMES[controlsCursor] + " -> " + scancodeName(lastPressedScancode);
                            uiToastTimer = 2.0f;
                            audio.play(CLIP_INTERACT, 0.6f);
                        }
                        waitingRemap = false;
                    }
                }
            } else {
                if (uiUp) { controlsCursor = (controlsCursor + ACT_COUNT - 1) % ACT_COUNT; audio.play(CLIP_INTERACT, 0.3f); }
                if (uiDown) { controlsCursor = (controlsCursor + 1) % ACT_COUNT; audio.play(CLIP_INTERACT, 0.3f); }
                if (uiOk) { waitingRemap = true; }
                if (pressed(sdl::SC_R)) {
                    cfg.resetKeys(); cfg.save();
                    uiToast = "CONTROLS RESET TO DEFAULTS"; uiToastTimer = 2.0f;
                    audio.play(CLIP_HEAL, 0.6f);
                }
                if (uiBack) screen = settingsReturn;
            }
        } else if (screen == SCR_VICTORY) {
            if (uiOk || pressed(sdl::SC_R)) startFromSlot(activeSlot, false);
            if (uiBack) screen = SCR_TITLE;
        } else if (screen == SCR_PLAY) {
            if (actPressed(ACT_PAUSE)) {
                if (charmMenu) charmMenu = false;
                else paused = !paused;
            }
            if (actPressed(ACT_INVENTORY) && !paused) charmMenu = !charmMenu;

            if (paused) {
                if (uiUp) { titleCursor = (titleCursor + 3) % 4; audio.play(CLIP_INTERACT, 0.3f); }
                if (uiDown) { titleCursor = (titleCursor + 1) % 4; audio.play(CLIP_INTERACT, 0.3f); }
                if (uiOk) {
                    if (titleCursor == 0) paused = false;
                    else if (titleCursor == 1) { stagedCfg = cfg; settingsReturn = SCR_PLAY; screen = SCR_SETTINGS; }
                    else if (titleCursor == 2) { settingsReturn = SCR_PLAY; screen = SCR_CONTROLS; waitingRemap = false; }
                    else if (titleCursor == 3) { writeSaveSlot(activeSlot, buildSaveSnapshot()); screen = SCR_TITLE; paused = false; }
                }
            } else if (charmMenu) {
                bool nearBench = false;
                for (const auto& obj : W.objects) {
                    if (obj.type == OBJ_BENCH) {
                        float dx = obj.tx * TILE_SZ - P.x, dy = obj.ty * TILE_SZ - P.y;
                        if (dx * dx + dy * dy < 68.0f * 68.0f) nearBench = true;
                    }
                }
                if (nearBench) {
                    auto tog = [&](int idx) {
                        if (P.charmUnlocked[idx]) {
                            P.charmEquipped[idx] = !P.charmEquipped[idx];
                            audio.play(CLIP_INTERACT, 0.55f);
                        }
                    };
                    if (actPressed(ACT_QUICK1)) tog(0);
                    if (actPressed(ACT_QUICK2)) tog(1);
                    if (actPressed(ACT_QUICK3)) tog(2);
                    if (actPressed(ACT_QUICK4)) tog(3);
                    if (pressed(sdl::SC_5)) tog(4);
                    if (pressed(sdl::SC_6)) tog(5);
                }
            }
        }

        // ====================================================================
        // FIXED-TIMESTEP SIMULATION
        // ====================================================================
        accum += frameDt;
        while (accum >= FIXED_DT) {
            accum -= FIXED_DT;
            float dt = FIXED_DT;

            for (auto& em : embers) {
                em.phase += dt * 1.8f;
                em.x += (em.vx + std::sin(em.phase) * 14.0f) * dt;
                em.y += em.vy * dt;
                if (em.y < 0) em.y = MAP_H * TILE_SZ;
                if (em.x < 0) em.x = MAP_W * TILE_SZ;
                if (em.x >= MAP_W * TILE_SZ) em.x = 0;
            }

            if (screen != SCR_PLAY || paused || charmMenu) continue;

            if (bannerTimer > 0) bannerTimer -= dt;
            if (loreTimer > 0) loreTimer -= dt;
            if (shakeTimer > 0) shakeTimer -= dt;
            if (bossIntroTimer > 0) bossIntroTimer -= dt;
            if (hitstop > 0) { hitstop -= dt; continue; }

            if (victoryTimer > 0) {
                victoryTimer -= dt;
                if (victoryTimer <= 0) {
                    writeSaveSlot(activeSlot, buildSaveSnapshot());
                    screen = SCR_VICTORY;
                }
            }
            if (deathTimer > 0) {
                deathTimer -= dt;
                if (deathTimer <= 0) respawnAtBench();
                continue;
            }

            runTime += dt;
            P.animTime += dt;

            int newBiome = (P.x < 65 * TILE_SZ) ? 0 : (P.x < 134 * TILE_SZ) ? 1 : 2;
            if (newBiome != currentBiome) {
                currentBiome = newBiome;
                bannerTimer = 3.2f;
                if (newBiome == 0) { bannerTitle = "FORGOTTEN CROSSROADS"; bannerSub = "RUINS OF THE ANCIENT KINGDOM"; }
                else if (newBiome == 1) { bannerTitle = "FUNGAL SANCTUM"; bannerSub = "BIOLUMINESCENT SPORE GROVE"; }
                else { bannerTitle = "ABYSSAL SPIRE"; bannerSub = "THRONE OF THE HOLLOW SOVEREIGN"; }
            }

            // Active Boss Detection & Entrance Cinematic
            activeBossIdx = -1;
            bool nearbyCombat = false;
            for (int i = 0; i < static_cast<int>(W.enemies.size()); ++i) {
                Enemy& e = W.enemies[i];
                if (!e.alive) continue;
                if (e.isBoss()) {
                    int bi = e.kind - BOSS_FALSE_KNIGHT;
                    float ax0 = (bi == 0 ? 46.0f : bi == 1 ? 108.0f : 169.0f) * TILE_SZ;
                    float ax1 = (bi == 0 ? 64.0f : bi == 1 ? 128.0f : 204.0f) * TILE_SZ;
                    if (P.x > ax0 && P.x < ax1 && P.y > 16 * TILE_SZ) {
                        activeBossIdx = i;
                        if (!bossIntroPlayed[bi]) {
                            bossIntroPlayed[bi] = true;
                            bossIntroTimer = 1.65f;
                            introBossKind = e.kind;
                            audio.play(CLIP_BOSS_ROAR, 0.9f);
                            if (cfg.screenShake) { shakeTimer = 0.65f; shakeMag = 10.0f; }
                        }
                    }
                } else {
                    if (std::fabs(P.x - e.x) < 340.0f && std::fabs(P.y - e.y) < 220.0f) nearbyCombat = true;
                }
            }
            bool bossLocked = (activeBossIdx >= 0);

            // Dynamic Audio Tracks
            int ambClip = (currentBiome == 0) ? CLIP_AMB_CROSS : (currentBiome == 1 ? CLIP_AMB_FUNGAL : CLIP_AMB_ABYSS);
            int musClip = bossLocked ? CLIP_MUS_BOSS : (nearbyCombat ? CLIP_MUS_COMBAT : CLIP_MUS_EXPLORE);
            audio.setTracks(musClip, ambClip);

            if (bossIntroTimer > 0) {
                // Smooth camera focus on boss during entrance cinematic
                const Enemy& b = W.enemies[activeBossIdx];
                camX += ((b.x - BASE_W * 0.5f) - camX) * 0.1f;
                camY += ((b.y - BASE_H * 0.55f) - camY) * 0.1f;
                continue;
            }

            // Timers
            if (P.invuln > 0) P.invuln -= dt;
            if (P.flash > 0) P.flash -= dt;
            if (P.dashCD > 0) P.dashCD -= dt;
            if (P.attackCD > 0) P.attackCD -= dt;
            if (P.attackTimer > 0) P.attackTimer -= dt;
            if (P.comboWindow > 0) P.comboWindow -= dt;
            if (P.landTimer > 0) P.landTimer -= dt;
            if (P.wallJumpTimer > 0) P.wallJumpTimer -= dt;
            if (P.spellTimer > 0) P.spellTimer -= dt;

            // Interactions
            if (actPressed(ACT_INTERACT)) {
                for (auto& obj : W.objects) {
                    float ox = obj.tx * TILE_SZ + 16.0f, oy = obj.ty * TILE_SZ + 16.0f;
                    float dx = (P.x + P.w * 0.5f) - ox, dy = (P.y + P.h * 0.5f) - oy;
                    if (dx * dx + dy * dy < 58.0f * 58.0f) {
                        if (obj.type == OBJ_BENCH) {
                            P.hp = P.maxHp;
                            P.benchX = obj.tx * TILE_SZ + 4; P.benchY = obj.ty * TILE_SZ - 6;
                            writeSaveSlot(activeSlot, buildSaveSnapshot());
                            audio.play(CLIP_HEAL, 0.75f);
                            spawnParticles(ox, oy, 22, {220, 245, 255, 230}, 130.0f);
                            loreText = "SAVED AT BENCH - MASKS RESTORED (PRESS TAB TO EQUIP CHARMS)";
                            loreTimer = 2.8f;
                        } else if (obj.type == OBJ_TABLET) {
                            audio.play(CLIP_INTERACT, 0.7f);
                            if (obj.id == 0) loreText = "TABLET: CHAIN 3-HIT NAIL COMBOS - S+ATTACK IN AIR TO POGO SPIKES";
                            else if (obj.id == 1) loreText = "TABLET: CRACKED WALLS HIDE RELICS & CHARMS - HIT THEM TO SHATTER";
                            else if (obj.id == 2) loreText = "TABLET: STAGGER BOSSES TO EXPOSE WEAK POINTS FOR EXECUTION STRIKES";
                            else loreText = "TABLET: HOLD FOCUS WITH SOUL TO MEND MASKS - W+SPELL FOR SHRIEK";
                            loreTimer = 4.2f;
                        } else if (obj.type == OBJ_CHARM && !obj.collected) {
                            obj.collected = true;
                            P.charmUnlocked[obj.id] = true;
                            P.charmEquipped[obj.id] = true;
                            audio.play(CLIP_VICTORY, 0.8f);
                            spawnParticles(ox, oy, 30, {120, 240, 255, 255}, 190.0f);
                            loreText = std::string("CHARM FOUND: ") + CHARM_DEFS[obj.id].name + " (EQUIPPED)";
                            loreTimer = 4.0f;
                            writeSaveSlot(activeSlot, buildSaveSnapshot());
                        } else if (obj.type == OBJ_RELIC && !obj.collected) {
                            obj.collected = true;
                            P.relicFound[obj.id] = true;
                            P.geo += 150;
                            if (obj.id == 2) { P.maxHp++; P.hp = P.maxHp; }
                            audio.play(CLIP_VICTORY, 0.75f);
                            spawnParticles(ox, oy, 26, {255, 225, 130, 255}, 180.0f);
                            loreText = (obj.id == 2) ? "KING'S IDOL RELIC! +150 GEO & +1 MAX MASK!" : "ANCIENT RELIC COLLECTED! +150 GEO";
                            loreTimer = 3.8f;
                        } else if (obj.type == OBJ_SPELL_SHRINE && !obj.collected) {
                            obj.collected = true;
                            P.abyssShriekUnlocked = true;
                            audio.play(CLIP_SHRIEK, 0.85f);
                            spawnParticles(ox, oy, 34, {200, 140, 255, 255}, 220.0f);
                            loreText = "ABYSS SHRIEK UNLOCKED! PRESS W + SPELL FOR AN UPWARD VOID BLAST!";
                            loreTimer = 4.4f;
                            writeSaveSlot(activeSlot, buildSaveSnapshot());
                        }
                    }
                }
            }

            bool kLeft = actDown(ACT_LEFT), kRight = actDown(ACT_RIGHT);
            bool kUp = actDown(ACT_UP), kDown = actDown(ACT_DOWN);
            bool kJump = actDown(ACT_JUMP);
            bool kFocus = actDown(ACT_FOCUS);

            // Focus Heal
            bool canFocus = P.grounded && P.dashTimer <= 0 && P.attackTimer <= 0 && P.diveTimer <= 0 &&
                            !kLeft && !kRight && !kJump && P.hp < P.maxHp && P.soul >= P.spellCost();
            if (kFocus && canFocus) {
                P.focusTimer += dt;
                P.vx = 0;
                if (static_cast<int>(P.focusTimer * 30) % 4 == 0) {
                    spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 2, {235, 245, 255, 200}, 75.0f);
                }
                if (P.focusTimer >= 0.62f) {
                    P.focusTimer = 0.0f;
                    P.soul -= P.spellCost();
                    P.hp = std::min(P.maxHp, P.hp + 1);
                    audio.play(CLIP_HEAL, 0.85f);
                    spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 24, {255, 255, 255, 240}, 200.0f);
                    pushFloatText(P.x, P.y - 14, "+1 MASK", {190, 245, 255, 255});
                }
            } else {
                P.focusTimer = 0.0f;
            }

            if (P.focusTimer <= 0.0f) {
                int moveDir = (kRight ? 1 : 0) - (kLeft ? 1 : 0);
                if (moveDir != 0 && P.dashTimer <= 0 && P.dashAnticTimer <= 0) P.dir = moveDir;

                if (P.grounded) { P.coyote = 0.10f; P.airDashed = false; }
                else if (P.coyote > 0) P.coyote -= dt;

                if (actPressed(ACT_JUMP)) P.jumpBuf = 0.12f;
                else if (P.jumpBuf > 0) P.jumpBuf -= dt;

                // Dash with brief anticipation
                float dashCD = P.shadowDashUnlocked ? 0.36f : 0.52f;
                if (actPressed(ACT_DASH) && P.dashCD <= 0 && (P.grounded || !P.airDashed)) {
                    P.dashAnticTimer = (cfg.animQuality >= 1) ? 0.035f : 0.0f;
                    P.dashTimer = 0.16f;
                    P.dashCD = dashCD;
                    if (!P.grounded) P.airDashed = true;
                    audio.play(CLIP_DASH, 0.75f);
                }

                // 3 Spell Variations (Spirit / Dive / Abyss Shriek)
                if (actPressed(ACT_SPELL) && P.soul >= P.spellCost() && P.dashTimer <= 0 && P.diveTimer <= 0) {
                    P.soul -= P.spellCost();
                    int spellDmg = P.charmEquipped[2] ? 34 : 21;
                    P.spellTimer = 0.22f;
                    if (!P.grounded && kDown) {
                        P.diveTimer = 0.55f;
                        P.vx = 0; P.vy = 880.0f; P.invuln = 0.48f;
                        audio.play(CLIP_SPELL, 0.85f);
                    } else if (kUp && P.abyssShriekUnlocked) {
                        // Abyss Shriek upward wave
                        Projectile sh;
                        sh.fromPlayer = true; sh.kind = 7;
                        sh.x = P.x - 42; sh.y = P.y - 120; sh.w = 108; sh.h = 124;
                        sh.vx = 0; sh.vy = -60; sh.damage = spellDmg + 14; sh.pierce = true; sh.life = 0.28f;
                        projs.push_back(sh);
                        audio.play(CLIP_SHRIEK, 0.9f);
                        if (cfg.screenShake) { shakeTimer = 0.18f; shakeMag = 7.0f; }
                        spawnParticles(P.x + P.w * 0.5f, P.y - 24, 28, {205, 145, 255, 240}, 280.0f);
                    } else {
                        Projectile sp;
                        sp.fromPlayer = true; sp.kind = 0;
                        sp.x = P.x + (P.dir > 0 ? P.w : -28); sp.y = P.y + 8;
                        sp.w = 30; sp.h = 18; sp.vx = P.dir * 660.0f; sp.vy = 0;
                        sp.damage = spellDmg; sp.pierce = true; sp.life = 1.25f;
                        projs.push_back(sp);
                        P.vx -= P.dir * 125.0f;
                        audio.play(CLIP_SPELL, 0.8f);
                        spawnParticles(sp.x + 15, sp.y + 9, 14, {235, 245, 255, 230}, 190.0f);
                    }
                }

                if (P.dashAnticTimer > 0) {
                    P.dashAnticTimer -= dt;
                    P.vx = 0; P.vy = 0;
                } else if (P.dashTimer > 0) {
                    P.dashTimer -= dt;
                    P.vx = P.dir * 710.0f; P.vy = 0;
                    if (cfg.motionEffects && static_cast<int>(P.dashTimer * 100) % 2 == 0) {
                        int r = 0, c = 0;
                        Renderer2D::playerAnimCell(P, r, c);
                        ghosts.push_back({P.x, P.y, 0.18f, P.dir, r, c});
                    }
                } else if (P.diveTimer > 0) {
                    P.diveTimer -= dt;
                    P.vx = 0; P.vy = 880.0f;
                    spawnParticles(P.x + P.w * 0.5f, P.y + P.h, 2, {220, 235, 255, 200}, 90.0f);
                } else {
                    float targetVx = moveDir * 295.0f;
                    float accel = P.grounded ? 2700.0f : 1850.0f;
                    if (P.vx < targetVx) P.vx = std::min(targetVx, P.vx + accel * dt);
                    else if (P.vx > targetVx) P.vx = std::max(targetVx, P.vx - accel * dt);

                    if (P.grounded && std::fabs(P.vx) > 60.0f) {
                        footstepDist += std::fabs(P.vx) * dt;
                        if (footstepDist >= 72.0f) {
                            footstepDist = 0.0f;
                            audio.play(CLIP_FOOTSTEP, 0.35f);
                        }
                    }

                    P.vy += 1550.0f * dt;
                    if (P.wallDir != 0 && !P.grounded && P.vy > 125.0f &&
                        ((P.wallDir < 0 && kLeft) || (P.wallDir > 0 && kRight))) {
                        P.vy = 125.0f;
                        if (randf() < 0.3f) spawnParticles(P.wallDir < 0 ? P.x : P.x + P.w, P.y + 18, 1, {200, 210, 225, 160}, 45.0f);
                    }
                    if (P.vy > 830.0f) P.vy = 830.0f;

                    if (P.jumpAnticTimer > 0) {
                        P.jumpAnticTimer -= dt;
                        if (P.jumpAnticTimer <= 0) {
                            P.vy = -615.0f;
                            P.grounded = false; P.coyote = 0.0f;
                            audio.play(CLIP_JUMP, 0.6f);
                            spawnParticles(P.x + P.w * 0.5f, P.y + P.h, 8, {200, 215, 230, 180}, 105.0f);
                        }
                    } else if (P.jumpBuf > 0) {
                        if (P.coyote > 0) {
                            P.jumpBuf = 0.0f;
                            if (cfg.animQuality >= 2) P.jumpAnticTimer = 0.025f;
                            else {
                                P.vy = -615.0f; P.grounded = false; P.coyote = 0.0f;
                                audio.play(CLIP_JUMP, 0.6f);
                            }
                        } else if (P.wallDir != 0) {
                            P.vy = -585.0f;
                            P.vx = -P.wallDir * 375.0f;
                            P.dir = -P.wallDir;
                            P.jumpBuf = 0.0f;
                            P.airDashed = false;
                            P.wallJumpTimer = 0.16f;
                            audio.play(CLIP_JUMP, 0.65f);
                            spawnParticles(P.wallDir < 0 ? P.x : P.x + P.w, P.y + 16, 10, {220, 235, 255, 200}, 130.0f);
                        }
                    }
                    if (!kJump && P.vy < -220.0f) P.vy *= 0.68f;
                }

                // 3-Hit Sword Combo + Air Combos + Up/Down Pogo
                float atkCool = P.charmEquipped[1] ? 0.16f : 0.25f;
                if (actPressed(ACT_ATTACK) && P.attackCD <= 0 && P.dashTimer <= 0 && P.diveTimer <= 0) {
                    P.attackTimer = 0.15f;
                    P.attackCD = atkCool;
                    P.hitThisSwing = false;
                    if (kUp) P.attackDir = 1;
                    else if (kDown && !P.grounded) P.attackDir = 2;
                    else P.attackDir = 0;

                    if (P.comboWindow > 0) P.comboStep = (P.comboStep + 1) % 3;
                    else P.comboStep = 0;
                    P.comboWindow = 0.48f;
                    audio.play(CLIP_SLASH1 + P.comboStep, 0.72f);
                }
            }

            // Tile Collision (X)
            P.x += P.vx * dt;
            P.wallDir = 0;
            {
                int ty0 = static_cast<int>(P.y + 2) / TILE_SZ;
                int ty1 = static_cast<int>(P.y + P.h - 2) / TILE_SZ;
                if (P.vx > 0) {
                    int tx = static_cast<int>(P.x + P.w) / TILE_SZ;
                    for (int ty = ty0; ty <= ty1; ++ty) {
                        if (W.isSolid(W.getTile(tx, ty), bossLocked)) {
                            P.x = tx * TILE_SZ - P.w - 0.01f; P.vx = 0; P.wallDir = 1; break;
                        }
                    }
                } else if (P.vx < 0) {
                    int tx = static_cast<int>(P.x) / TILE_SZ;
                    for (int ty = ty0; ty <= ty1; ++ty) {
                        if (W.isSolid(W.getTile(tx, ty), bossLocked)) {
                            P.x = (tx + 1) * TILE_SZ + 0.01f; P.vx = 0; P.wallDir = -1; break;
                        }
                    }
                }
            }

            // Tile Collision (Y)
            float prevBottom = P.y + P.h;
            P.y += P.vy * dt;
            bool wasGrounded = P.grounded;
            P.grounded = false;
            {
                int tx0 = static_cast<int>(P.x + 2) / TILE_SZ;
                int tx1 = static_cast<int>(P.x + P.w - 2) / TILE_SZ;
                if (P.vy >= 0) {
                    int ty = static_cast<int>(P.y + P.h) / TILE_SZ;
                    for (int tx = tx0; tx <= tx1; ++tx) {
                        uint8_t t = W.getTile(tx, ty);
                        bool solid = W.isSolid(t, bossLocked);
                        bool plat = (t == TILE_PLAT || t == TILE_BOUNCE) && prevBottom <= ty * TILE_SZ + 7.0f && !kDown;
                        if (solid || plat) {
                            P.y = ty * TILE_SZ - P.h;
                            if (t == TILE_BOUNCE) {
                                P.vy = -780.0f; P.airDashed = false;
                                audio.play(CLIP_JUMP, 0.8f);
                                spawnParticles(P.x + P.w * 0.5f, ty * TILE_SZ, 14, {90, 240, 200, 230}, 160.0f);
                            } else {
                                if (!wasGrounded) {
                                    if (P.diveTimer > 0) {
                                        P.diveTimer = 0.0f;
                                        if (cfg.screenShake) { shakeTimer = 0.28f; shakeMag = 12.0f; }
                                        hitstop = 0.055f;
                                        audio.play(CLIP_BOSS_IMPACT, 0.8f);
                                        spawnParticles(P.x + P.w * 0.5f, P.y + P.h, 30, {230, 245, 255, 240}, 340.0f);
                                        int diveDmg = P.charmEquipped[2] ? 46 : 30;
                                        for (auto& e : W.enemies) {
                                            if (e.alive && std::fabs((e.x + e.w * 0.5f) - (P.x + P.w * 0.5f)) < 150.0f &&
                                                std::fabs((e.y + e.h * 0.5f) - (P.y + P.h)) < 95.0f) {
                                                e.hp -= diveDmg; e.stagger += 22; e.flash = 0.2f;
                                                pushFloatText(e.x, e.y - 10, std::to_string(diveDmg), {200, 240, 255, 255});
                                            }
                                        }
                                    } else if (P.vy > 280.0f) {
                                        P.landTimer = 0.11f;
                                        audio.play(CLIP_LAND, 0.55f);
                                        spawnParticles(P.x + P.w * 0.5f, P.y + P.h, 8, {195, 210, 230, 170}, 95.0f);
                                    }
                                }
                                P.vy = 0; P.grounded = true;
                            }
                            break;
                        }
                    }
                } else if (P.vy < 0) {
                    int ty = static_cast<int>(P.y) / TILE_SZ;
                    for (int tx = tx0; tx <= tx1; ++tx) {
                        if (W.isSolid(W.getTile(tx, ty), bossLocked)) {
                            P.y = (ty + 1) * TILE_SZ + 0.01f; P.vy = 0; break;
                        }
                    }
                }
            }

            // Spikes
            {
                int tx0 = static_cast<int>(P.x + 3) / TILE_SZ, tx1 = static_cast<int>(P.x + P.w - 3) / TILE_SZ;
                int ty0 = static_cast<int>(P.y + 4) / TILE_SZ, ty1 = static_cast<int>(P.y + P.h - 1) / TILE_SZ;
                for (int ty = ty0; ty <= ty1; ++ty)
                    for (int tx = tx0; tx <= tx1; ++tx)
                        if (W.getTile(tx, ty) == TILE_SPIKE) { damagePlayer(1, -P.dir * 220.0f); P.vy = -440.0f; }
            }

            // Nail Attack Hitbox + Breakable Secret Walls + Execution on Staggered Bosses!
            if (P.attackTimer > 0 && !P.hitThisSwing) {
                float reach = P.charmEquipped[3] ? 68.0f : 52.0f;
                if (P.comboStep == 2) reach += 10.0f;
                float hx = P.x, hy = P.y, hw = reach, hh = 42.0f;
                if (P.attackDir == 0) {
                    hx = (P.dir > 0) ? (P.x + P.w * 0.5f) : (P.x + P.w * 0.5f - reach);
                    hy = P.y - 2;
                } else if (P.attackDir == 1) {
                    hx = P.x - 16; hy = P.y - reach + 8; hw = P.w + 32; hh = reach;
                } else {
                    hx = P.x - 16; hy = P.y + P.h - 8; hw = P.w + 32; hh = reach;
                }

                // Check breakable secret walls
                int bx0 = static_cast<int>(hx) / TILE_SZ, bx1 = static_cast<int>(hx + hw) / TILE_SZ;
                int by0 = static_cast<int>(hy) / TILE_SZ, by1 = static_cast<int>(hy + hh) / TILE_SZ;
                for (int ty = by0; ty <= by1; ++ty) {
                    for (int tx = bx0; tx <= bx1; ++tx) {
                        if (W.getTile(tx, ty) == TILE_SECRET) {
                            P.hitThisSwing = true;
                            if (tx == 30) { W.fillRect(30, 35, 1, 4, TILE_EMPTY); W.secretBroken[0] = true; }
                            else if (tx == 84) { W.fillRect(84, 12, 1, 5, TILE_EMPTY); W.secretBroken[1] = true; }
                            else if (tx == 155) { W.fillRect(155, 12, 1, 5, TILE_EMPTY); W.secretBroken[2] = true; }
                            audio.play(CLIP_BOSS_IMPACT, 0.7f);
                            spawnParticles(tx * TILE_SZ + 16.0f, ty * TILE_SZ + 16.0f, 24, {160, 175, 200, 230}, 210.0f, true);
                            loreText = "SECRET PASSAGE DISCOVERED!"; loreTimer = 2.6f;
                        }
                    }
                }

                // Pogo off spikes
                if (P.attackDir == 2) {
                    bool hitSpike = false;
                    for (int ty = by0; ty <= by1; ++ty)
                        for (int tx = bx0; tx <= bx1; ++tx)
                            if (W.getTile(tx, ty) == TILE_SPIKE) hitSpike = true;
                    if (hitSpike) {
                        P.hitThisSwing = true;
                        P.vy = P.charmEquipped[3] ? -570.0f : -520.0f;
                        P.airDashed = false;
                        audio.play(CLIP_HIT_ARMOR, 0.7f);
                        spawnParticles(P.x + P.w * 0.5f, P.y + P.h + 10, 12, {255, 240, 180, 230}, 190.0f);
                    }
                }

                int baseDmg = P.mantisClawMastery ? 17 : 12;
                if (P.comboStep == 2) baseDmg = (baseDmg * (P.synTempestEdge() ? 165 : 135)) / 100;
                int soulGain = P.charmEquipped[0] ? 17 : 11;
                int stagGain = P.charmEquipped[4] ? 16 : 10;

                for (auto& e : W.enemies) {
                    if (!e.alive) continue;
                    if (aabb(hx, hy, hw, hh, e.x, e.y, e.w, e.h)) {
                        P.hitThisSwing = true;
                        bool blocked = (e.kind == EN_MOSS_KNIGHT && P.attackDir == 0 && e.dir != P.dir && e.state == 0);
                        if (blocked) {
                            audio.play(CLIP_HIT_ARMOR, 0.85f);
                            P.vx = -P.dir * 215.0f;
                            spawnParticles(e.x + e.w * 0.5f, e.y + 18, 12, {255, 220, 120, 230}, 190.0f);
                        } else {
                            bool exec = (e.staggerTimer > 0);
                            int dmg = exec ? (baseDmg * 2) : baseDmg;
                            e.hp -= dmg;
                            e.flash = 0.15f;
                            if (exec) {
                                e.staggerTimer = 0.0f; e.stagger = 0;
                                hitstop = 0.085f;
                                if (cfg.screenShake) { shakeTimer = 0.2f; shakeMag = 8.0f; }
                                audio.play(CLIP_HIT_CRIT, 0.9f);
                                pushFloatText(e.x, e.y - 16, "EXECUTION " + std::to_string(dmg) + "!", {255, 225, 110, 255});
                            } else {
                                e.stagger += stagGain;
                                if ((e.isBoss() || e.isMiniBoss()) && e.stagger >= e.maxStagger) {
                                    e.stagger = 0; e.staggerTimer = 3.2f; e.state = 99; e.vx = 0;
                                    audio.play(CLIP_HIT_CRIT, 0.85f);
                                    pushFloatText(e.x, e.y - 24, "STAGGERED!", {130, 245, 255, 255});
                                } else {
                                    audio.play((e.kind == BOSS_FALSE_KNIGHT || e.kind == EN_KINGSMOULD) ? CLIP_HIT_ARMOR : CLIP_HIT_FLESH, 0.78f);
                                    pushFloatText(e.x + e.w * 0.3f, e.y - 10, std::to_string(dmg), {255, 255, 255, 255});
                                }
                                hitstop = (P.comboStep == 2) ? 0.052f : 0.036f;
                                if (cfg.screenShake) { shakeTimer = 0.09f; shakeMag = (P.comboStep == 2) ? 6.0f : 4.0f; }
                            }
                            if (!e.isBoss() && !e.isMiniBoss()) e.vx = (P.attackDir == 0 ? P.dir * 205.0f : 0);
                            P.soul = std::min(P.maxSoul, P.soul + soulGain);
                            spawnParticles(e.x + e.w * 0.5f, e.y + e.h * 0.5f, exec ? 24 : 13,
                                           exec ? sdl::Color{255, 225, 110, 250} : sdl::Color{255, 255, 255, 230}, 250.0f);
                            if (P.attackDir == 2) {
                                P.vy = P.charmEquipped[3] ? -575.0f : -525.0f;
                                P.airDashed = false;
                            } else if (P.attackDir == 0) {
                                P.vx = -P.dir * 135.0f;
                            }
                        }
                        break;
                    }
                }
            }

            // Resolve Player Animation State
            if (deathTimer > 0) P.animState = ANIM_DEATH;
            else if (victoryTimer > 0) P.animState = ANIM_VICTORY;
            else if (P.flash > 0.08f) P.animState = ANIM_HURT;
            else if (P.diveTimer > 0) P.animState = ANIM_DIVE;
            else if (P.dashAnticTimer > 0) P.animState = ANIM_DASH_ANTIC;
            else if (P.dashTimer > 0) P.animState = ANIM_DASH;
            else if (P.attackTimer > 0) {
                if (P.attackDir == 1) P.animState = ANIM_ATK_UP;
                else if (P.attackDir == 2) P.animState = ANIM_ATK_DOWN;
                else P.animState = (P.comboStep == 0) ? ANIM_ATK1 : (P.comboStep == 1 ? ANIM_ATK2 : ANIM_ATK3);
            } else if (P.spellTimer > 0) P.animState = ANIM_SPELL;
            else if (P.focusTimer > 0) P.animState = ANIM_HEAL;
            else if (P.jumpAnticTimer > 0) P.animState = ANIM_JUMP_ANTIC;
            else if (P.wallJumpTimer > 0) P.animState = ANIM_WALL_JUMP;
            else if (!P.grounded && P.wallDir != 0 && P.vy > 0) P.animState = ANIM_WALL_SLIDE;
            else if (!P.grounded) P.animState = (P.vy < 0) ? ANIM_JUMP_UP : ANIM_FALL;
            else if (P.landTimer > 0) P.animState = ANIM_LAND;
            else if (std::fabs(P.vx) > 25.0f) P.animState = ANIM_WALK;
            else P.animState = ANIM_IDLE;

            // Secondary Cape Physics
            P.capeX[0] = P.x + P.w * 0.5f - P.dir * 4.0f;
            P.capeY[0] = P.y + 16.0f;
            int capeSegs = (cfg.animQuality >= 2) ? 10 : 5;
            for (int i = 1; i < capeSegs; ++i) {
                P.capeX[i] += (P.capeX[i - 1] - P.dir * 3.0f - P.capeX[i]) * 0.36f;
                P.capeY[i] += (P.capeY[i - 1] + 2.2f - P.capeY[i]) * 0.36f;
            }

            // Enemies, Mini-Bosses & Bosses AI
            for (int i = 0; i < static_cast<int>(W.enemies.size()); ++i) {
                Enemy& e = W.enemies[i];
                if (!e.alive) continue;
                e.animTime += dt;
                if (e.flash > 0) e.flash -= dt;
                if (e.attackCD > 0) e.attackCD -= dt;
                if (e.stateTimer > 0) e.stateTimer -= dt;
                if (e.staggerTimer > 0) {
                    e.staggerTimer -= dt;
                    if (e.staggerTimer <= 0 && e.state == 99) e.state = 0;
                }

                if (e.hp <= 0) {
                    e.alive = false;
                    spawnParticles(e.x + e.w * 0.5f, e.y + e.h * 0.5f, e.isBoss() ? 70 : 24,
                                   e.isBoss() ? sdl::Color{255, 195, 100, 250} : sdl::Color{240, 140, 60, 230},
                                   e.isBoss() ? 400.0f : 230.0f, true);
                    if (e.isBoss()) {
                        int bi = e.kind - BOSS_FALSE_KNIGHT;
                        bossDefeated[bi] = true;
                        audio.play(CLIP_VICTORY, 0.9f);
                        if (cfg.screenShake) { shakeTimer = 0.55f; shakeMag = 14.0f; }
                        hitstop = 0.14f;
                        P.geo += 250;
                        if (bi == 0) {
                            P.shadowDashUnlocked = true; P.maxHp = std::max(P.maxHp, 6); P.hp = P.maxHp;
                            loreText = "FALSE KNIGHT VANQUISHED! SHADOW DASH & +1 MASK VESSEL!";
                            loreTimer = 4.5f;
                        } else if (bi == 1) {
                            P.mantisClawMastery = true; P.maxHp = std::max(P.maxHp, 7); P.hp = P.maxHp;
                            loreText = "MANTIS SOVEREIGN BESTED! PURE NAIL & +1 MASK VESSEL!";
                            loreTimer = 4.5f;
                        } else {
                            victoryTimer = 2.4f;
                            loreText = "THE HOLLOW SOVEREIGN SEALED! ASCENDING...";
                            loreTimer = 4.0f;
                        }
                        writeSaveSlot(activeSlot, buildSaveSnapshot());
                    } else if (e.isMiniBoss()) {
                        miniBossDefeated[e.kind - MINI_MAWLEK] = true;
                        audio.play(CLIP_VICTORY, 0.8f);
                        P.geo += 120;
                        loreText = "GUARDIAN DEFEATED! +120 GEO!"; loreTimer = 3.2f;
                        writeSaveSlot(activeSlot, buildSaveSnapshot());
                    } else {
                        P.geo += 14;
                    }
                    continue;
                }

                float dx = (P.x + P.w * 0.5f) - (e.x + e.w * 0.5f);
                float dy = (P.y + P.h * 0.5f) - (e.y + e.h * 0.5f);
                float dist = std::sqrt(dx * dx + dy * dy);

                if (e.state == 99) {
                    e.vy += 1200.0f * dt;
                    e.vx = 0;
                } else if (e.kind == EN_HUSK) {
                    e.vy += 1200.0f * dt;
                    if (dist < 260.0f) e.dir = (dx > 0) ? 1 : -1;
                    e.vx = e.dir * (dist < 260.0f ? 98.0f : 55.0f);
                } else if (e.kind == EN_VENGEFLY) {
                    if (dist < 340.0f) {
                        e.vx = (dx / std::max(1.0f, dist)) * 120.0f;
                        e.vy = (dy / std::max(1.0f, dist)) * 120.0f + std::sin(e.animTime * 6.0f) * 35.0f;
                        e.dir = (dx > 0) ? 1 : -1;
                    } else {
                        e.vx = std::cos(e.animTime * 1.5f) * 40.0f;
                        e.vy = std::sin(e.animTime * 3.0f) * 25.0f;
                    }
                } else if (e.kind == EN_MOSS_KNIGHT) {
                    e.vy += 1300.0f * dt;
                    if (e.state == 0) {
                        e.dir = (dx > 0) ? 1 : -1;
                        e.vx = (dist < 280.0f) ? e.dir * 65.0f : 0;
                        if (dist < 145.0f && e.attackCD <= 0) { e.state = 1; e.stateTimer = 0.45f; e.attackCD = 1.6f; }
                    } else {
                        e.vx = e.dir * 245.0f;
                        if (e.stateTimer <= 0) e.state = 0;
                    }
                } else if (e.kind == EN_SPORE_SHROOM) {
                    e.vy += 1200.0f * dt; e.vx = 0; e.dir = (dx > 0) ? 1 : -1;
                    if (dist < 360.0f && e.attackCD <= 0) {
                        e.attackCD = 2.0f;
                        Projectile pr; pr.kind = 4; pr.x = e.x + 10; pr.y = e.y + 8; pr.w = 14; pr.h = 14;
                        pr.vx = e.dir * 195.0f; pr.vy = -265.0f; pr.life = 2.4f;
                        projs.push_back(pr);
                    }
                } else if (e.kind == EN_MANTIS) {
                    e.vy += 1300.0f * dt;
                    if (e.state == 0) {
                        e.dir = (dx > 0) ? 1 : -1;
                        e.vx = (dist < 340.0f) ? e.dir * 125.0f : 0;
                        if (dist < 225.0f && e.attackCD <= 0) {
                            e.state = 1; e.stateTimer = 0.35f; e.attackCD = 1.4f;
                            e.vx = e.dir * 425.0f; if (e.grounded) e.vy = -215.0f;
                        }
                    } else if (e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
                } else if (e.kind == EN_KINGSMOULD) {
                    e.vy += 1300.0f * dt; e.dir = (dx > 0) ? 1 : -1;
                    e.vx = (dist < 320.0f) ? e.dir * 105.0f : 0;
                    if (dist < 300.0f && e.attackCD <= 0) {
                        e.attackCD = 2.1f;
                        Projectile pr; pr.kind = 3; pr.x = e.x + 10; pr.y = e.y + 18; pr.w = 22; pr.h = 12;
                        pr.vx = e.dir * 340.0f; pr.life = 1.8f; projs.push_back(pr);
                    }
                } else if (e.kind == MINI_MAWLEK) {
                    e.vy += 1300.0f * dt;
                    e.dir = (dx > 0) ? 1 : -1;
                    if (dist < 360.0f) {
                        e.vx = e.dir * 75.0f;
                        if (e.attackCD <= 0) {
                            e.attackCD = 1.9f;
                            for (int a = -1; a <= 1; ++a) {
                                Projectile ag; ag.kind = 8; ag.x = e.x + 22; ag.y = e.y + 8; ag.w = 14; ag.h = 14;
                                ag.vx = a * 120.0f + e.dir * 90.0f; ag.vy = -340.0f; ag.life = 2.2f;
                                projs.push_back(ag);
                            }
                        }
                    } else e.vx = 0;
                } else if (e.kind == MINI_SOUL_WARRIOR) {
                    e.vy += 1200.0f * dt; e.dir = (dx > 0) ? 1 : -1;
                    if (dist < 380.0f) {
                        if (e.state == 0) {
                            e.vx = e.dir * 135.0f;
                            if (e.attackCD <= 0) {
                                e.attackCD = 1.6f;
                                if (randf() < 0.5f) { e.state = 1; e.stateTimer = 0.36f; e.vx = e.dir * 480.0f; audio.play(CLIP_DASH, 0.7f); }
                                else {
                                    Projectile ob; ob.kind = 4; ob.x = e.x + 12; ob.y = e.y + 16; ob.w = 16; ob.h = 16;
                                    ob.vx = e.dir * 290.0f; ob.vy = 0; ob.life = 2.0f; projs.push_back(ob);
                                }
                            }
                        } else if (e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
                    } else e.vx = 0;
                } else if (e.kind == BOSS_FALSE_KNIGHT) {
                    e.vy += 1300.0f * dt;
                    if (activeBossIdx == i) {
                        e.phase = (e.hp < e.maxHp / 2) ? 2 : 1;
                        if (e.state == 0) {
                            e.dir = (dx > 0) ? 1 : -1;
                            e.vx = e.dir * (e.phase == 2 ? 122.0f : 82.0f);
                            e.aiTimer -= dt;
                            if (e.aiTimer <= 0) {
                                float r = randf();
                                if (r < 0.45f) { e.state = 1; e.vy = -595.0f; e.vx = e.dir * 275.0f; e.stateTimer = 1.1f; }
                                else if (r < 0.80f) { e.state = 2; e.vx = 0; e.stateTimer = 0.55f; }
                                else {
                                    e.state = 3; e.vx = 0; e.stateTimer = 1.2f;
                                    audio.play(CLIP_BOSS_ROAR, 0.85f);
                                    if (cfg.screenShake) { shakeTimer = 0.45f; shakeMag = 8.0f; }
                                }
                                e.aiTimer = (e.phase == 2) ? 0.9f : 1.35f;
                            }
                        } else if (e.state == 1 && e.grounded && e.vy >= 0) {
                            e.state = 0; e.vx = 0;
                            if (cfg.screenShake) { shakeTimer = 0.22f; shakeMag = 9.0f; }
                            audio.play(CLIP_BOSS_IMPACT, 0.85f);
                            spawnParticles(e.x + e.w * 0.5f, e.y + e.h, 18, {210, 200, 180, 220}, 210.0f);
                        } else if (e.state == 2 && e.stateTimer <= 0) {
                            e.state = 0;
                            if (cfg.screenShake) { shakeTimer = 0.24f; shakeMag = 9.0f; }
                            audio.play(CLIP_BOSS_IMPACT, 0.8f);
                            for (int sd = -1; sd <= 1; sd += 2) {
                                if (e.phase == 1 && sd != e.dir) continue;
                                Projectile sw; sw.kind = 1; sw.x = e.x + e.w * 0.5f; sw.y = 34 * TILE_SZ - 26;
                                sw.w = 24; sw.h = 26; sw.vx = sd * 395.0f; sw.life = 1.6f; projs.push_back(sw);
                            }
                        } else if (e.state == 3) {
                            if (static_cast<int>(e.stateTimer * 20) % 5 == 0) {
                                Projectile rk; rk.kind = 2; rk.x = (47.0f + randf() * 15.0f) * TILE_SZ;
                                rk.y = 19 * TILE_SZ; rk.w = 22; rk.h = 22;
                                rk.vx = (randf() - 0.5f) * 60.0f; rk.vy = 265.0f; rk.life = 2.2f; projs.push_back(rk);
                            }
                            if (e.stateTimer <= 0) e.state = 0;
                        }
                    } else e.vx = 0;
                } else if (e.kind == BOSS_MANTIS_SOVEREIGN) {
                    if (activeBossIdx == i) {
                        e.phase = (e.hp < e.maxHp * 55 / 100) ? 2 : 1;
                        if (e.state == 0) {
                            e.vy += 1300.0f * dt; e.dir = (dx > 0) ? 1 : -1; e.vx = e.dir * 115.0f;
                            e.aiTimer -= dt;
                            if (e.aiTimer <= 0) {
                                float r = randf();
                                if (r < 0.40f) {
                                    e.state = 1; e.stateTimer = 0.42f;
                                    e.vx = e.dir * (e.phase == 2 ? 645.0f : 525.0f); e.vy = 0;
                                    audio.play(CLIP_DASH, 0.8f);
                                } else if (r < 0.72f) {
                                    e.state = 2; e.stateTimer = 0.85f;
                                    e.x = P.x + (randf() > 0.5f ? 140.0f : -140.0f); e.y = 21 * TILE_SZ;
                                    e.vx = (P.x - e.x) * 1.4f; e.vy = 485.0f; audio.play(CLIP_SLASH1, 0.8f);
                                } else {
                                    e.state = 3; e.stateTimer = 0.45f; e.vx = 0; audio.play(CLIP_BOSS_ROAR, 0.55f);
                                    int cnt = (e.phase == 2) ? 2 : 1;
                                    for (int s = 0; s < cnt; ++s) {
                                        Projectile sc; sc.kind = 3; sc.x = e.x + 12; sc.y = e.y + 18 + s * 16;
                                        sc.w = 28; sc.h = 16; sc.vx = e.dir * (385.0f - s * 70.0f); sc.life = 2.6f;
                                        projs.push_back(sc);
                                    }
                                }
                                e.aiTimer = (e.phase == 2) ? 0.65f : 1.05f;
                            }
                        } else if (e.state == 1 || e.state == 3) {
                            if (e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
                        } else if (e.state == 2) {
                            e.vy += 900.0f * dt;
                            if (e.grounded || e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
                        }
                    } else { e.vy += 1300.0f * dt; e.vx = 0; }
                } else if (e.kind == BOSS_HOLLOW_SOVEREIGN) {
                    if (activeBossIdx == i) {
                        e.phase = (e.hp < e.maxHp * 30 / 100) ? 3 : (e.hp < e.maxHp * 65 / 100) ? 2 : 1;
                        if (e.state == 0) {
                            e.vy += 1200.0f * dt; e.dir = (dx > 0) ? 1 : -1;
                            e.vx = e.dir * (e.phase == 3 ? 135.0f : 92.0f);
                            e.aiTimer -= dt;
                            if (e.aiTimer <= 0) {
                                float r = randf();
                                if (r < 0.30f) {
                                    e.state = 1; e.stateTimer = 0.45f; e.vx = e.dir * 585.0f; e.vy = 0;
                                    audio.play(CLIP_SLASH3, 0.85f);
                                } else if (r < 0.60f) {
                                    e.state = 2; e.stateTimer = 0.7f; e.vx = 0; audio.play(CLIP_BOSS_ROAR, 0.85f);
                                    int pillars = (e.phase >= 2) ? 5 : 3;
                                    for (int p = 0; p < pillars; ++p) {
                                        Projectile vp; vp.kind = 6;
                                        vp.x = (171.0f + p * (26.0f / pillars) + randf() * 2.5f) * TILE_SZ;
                                        vp.y = 22 * TILE_SZ; vp.w = 28; vp.h = 12 * TILE_SZ;
                                        vp.life = 1.25f; vp.timer = 0.55f; projs.push_back(vp);
                                    }
                                } else if (r < 0.85f) {
                                    spawnParticles(e.x + e.w * 0.5f, e.y + e.h * 0.5f, 22, {160, 110, 255, 220}, 200.0f);
                                    e.x = (172.0f + randf() * 26.0f) * TILE_SZ;
                                    e.y = (22.0f + randf() * 6.0f) * TILE_SZ;
                                    e.state = 3; e.stateTimer = 0.65f; e.vx = 0; e.vy = 0;
                                    audio.play(CLIP_SPELL, 0.85f);
                                    int orbs = (e.phase == 3) ? 6 : 4;
                                    for (int o = 0; o < orbs; ++o) {
                                        float ang = (6.28318f * o) / orbs + randf() * 0.3f;
                                        Projectile ob; ob.kind = 4; ob.x = e.x + 20; ob.y = e.y + 24; ob.w = 16; ob.h = 16;
                                        ob.vx = std::cos(ang) * 245.0f; ob.vy = std::sin(ang) * 245.0f; ob.life = 2.6f;
                                        projs.push_back(ob);
                                    }
                                } else {
                                    e.state = 3; e.stateTimer = 0.75f; e.vx = 0; audio.play(CLIP_BOSS_ROAR, 0.75f);
                                    int spears = (e.phase == 3) ? 7 : 4;
                                    for (int s = 0; s < spears; ++s) {
                                        Projectile sp; sp.kind = 5;
                                        sp.x = (171.0f + s * 4.2f) * TILE_SZ; sp.y = 18 * TILE_SZ;
                                        sp.w = 14; sp.h = 34; sp.vy = 395.0f; sp.life = 2.0f; projs.push_back(sp);
                                    }
                                }
                                e.aiTimer = (e.phase == 3) ? 0.58f : (e.phase == 2 ? 0.80f : 1.05f);
                            }
                        } else if (e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
                    } else { e.vy += 1200.0f * dt; e.vx = 0; }
                }

                // Move & Collide Enemy
                e.x += e.vx * dt;
                if (e.kind != EN_VENGEFLY && e.kind != BOSS_HOLLOW_SOVEREIGN) {
                    int ty0 = static_cast<int>(e.y + 4) / TILE_SZ, ty1 = static_cast<int>(e.y + e.h - 4) / TILE_SZ;
                    if (e.vx > 0) {
                        int tx = static_cast<int>(e.x + e.w) / TILE_SZ;
                        for (int ty = ty0; ty <= ty1; ++ty) if (W.isSolid(W.getTile(tx, ty), true)) {
                            e.x = tx * TILE_SZ - e.w - 0.1f; e.vx = 0; if (e.kind == EN_HUSK) e.dir = -1; break;
                        }
                    } else if (e.vx < 0) {
                        int tx = static_cast<int>(e.x) / TILE_SZ;
                        for (int ty = ty0; ty <= ty1; ++ty) if (W.isSolid(W.getTile(tx, ty), true)) {
                            e.x = (tx + 1) * TILE_SZ + 0.1f; e.vx = 0; if (e.kind == EN_HUSK) e.dir = 1; break;
                        }
                    }
                } else if (e.isBoss()) {
                    e.x = std::max(170.5f * TILE_SZ, std::min(202.0f * TILE_SZ, e.x));
                }

                e.y += e.vy * dt;
                e.grounded = false;
                if (e.kind != EN_VENGEFLY) {
                    int tx0 = static_cast<int>(e.x + 3) / TILE_SZ, tx1 = static_cast<int>(e.x + e.w - 3) / TILE_SZ;
                    if (e.vy >= 0) {
                        int ty = static_cast<int>(e.y + e.h) / TILE_SZ;
                        for (int tx = tx0; tx <= tx1; ++tx) if (W.isSolid(W.getTile(tx, ty), true)) {
                            e.y = ty * TILE_SZ - e.h; e.vy = 0; e.grounded = true; break;
                        }
                    } else if (e.vy < 0) {
                        int ty = static_cast<int>(e.y) / TILE_SZ;
                        for (int tx = tx0; tx <= tx1; ++tx) if (W.isSolid(W.getTile(tx, ty), true)) {
                            e.y = (ty + 1) * TILE_SZ + 0.1f; e.vy = 0; break;
                        }
                    }
                }

                if (e.state != 99 && aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, e.x + 4, e.y + 4, e.w - 8, e.h - 8)) {
                    damagePlayer((e.kind == BOSS_HOLLOW_SOVEREIGN && e.phase == 3) ? 2 : 1, (dx > 0 ? 1 : -1) * 280.0f);
                }
            }

            // Update Projectiles
            for (auto& pr : projs) {
                if (!pr.active) continue;
                pr.life -= dt;
                if (pr.life <= 0) { pr.active = false; continue; }

                if (pr.kind == 8) pr.vy += 480.0f * dt;
                if (pr.kind == 4 && !pr.fromPlayer && pr.vy != 0 && std::fabs(pr.vx) < 200.0f && pr.vy < 0) pr.vy += 420.0f * dt;
                if (pr.kind == 3 && !pr.fromPlayer && pr.life < 1.3f) pr.vx *= 0.96f;

                if (pr.kind == 6) {
                    if (pr.timer > 0) pr.timer -= dt;
                    else if (aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, pr.x, pr.y, pr.w, pr.h)) {
                        damagePlayer(1, (P.x > pr.x ? 1 : -1) * 240.0f);
                    }
                    continue;
                }

                pr.x += pr.vx * dt;
                pr.y += pr.vy * dt;

                if (pr.kind != 7) {
                    int tx = static_cast<int>(pr.x + pr.w * 0.5f) / TILE_SZ;
                    int ty = static_cast<int>(pr.y + pr.h * 0.5f) / TILE_SZ;
                    if (W.isSolid(W.getTile(tx, ty), bossLocked)) {
                        pr.active = false;
                        spawnParticles(pr.x + pr.w * 0.5f, pr.y + pr.h * 0.5f, 8, {200, 210, 230, 200}, 120.0f);
                        continue;
                    }
                }

                if (pr.fromPlayer) {
                    for (auto& e : W.enemies) {
                        if (!e.alive) continue;
                        if (aabb(pr.x, pr.y, pr.w, pr.h, e.x, e.y, e.w, e.h)) {
                            e.hp -= pr.damage; e.stagger += 10; e.flash = 0.16f;
                            audio.play(CLIP_HIT_FLESH, 0.8f);
                            pushFloatText(e.x, e.y - 10, std::to_string(pr.damage), {200, 240, 255, 255});
                            spawnParticles(pr.x + pr.w * 0.5f, pr.y + pr.h * 0.5f, 14, {235, 250, 255, 240}, 220.0f);
                            if (!pr.pierce) { pr.active = false; break; }
                            pr.damage = std::max(8, pr.damage / 2);
                            if (pr.kind == 0) pr.x += (pr.vx > 0 ? 48.0f : -48.0f);
                            else pr.active = false;
                        }
                    }
                } else {
                    if (aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, pr.x, pr.y, pr.w, pr.h)) {
                        damagePlayer(1, (pr.vx >= 0 ? 1 : -1) * 260.0f);
                        if (pr.kind != 1) pr.active = false;
                    }
                }
            }
            projs.erase(std::remove_if(projs.begin(), projs.end(), [](const Projectile& p) { return !p.active; }), projs.end());

            // Update Particles, Ghosts, Floating Texts
            for (auto& pt : parts) {
                pt.life -= dt;
                if (pt.gravity) pt.vy += 650.0f * dt;
                pt.x += pt.vx * dt; pt.y += pt.vy * dt;
            }
            parts.erase(std::remove_if(parts.begin(), parts.end(), [](const Particle& p) { return p.life <= 0; }), parts.end());
            for (auto& g : ghosts) g.life -= dt;
            ghosts.erase(std::remove_if(ghosts.begin(), ghosts.end(), [](const AfterImage& g) { return g.life <= 0; }), ghosts.end());
            for (auto& ft : floatTexts) { ft.life -= dt; ft.y += ft.vy * dt; }
            floatTexts.erase(std::remove_if(floatTexts.begin(), floatTexts.end(), [](const FloatingText& f) { return f.life <= 0; }), floatTexts.end());

            // Smooth Camera
            float tCamX = P.x + P.w * 0.5f - BASE_W * 0.5f + P.dir * 60.0f;
            float tCamY = P.y + P.h * 0.5f - BASE_H * 0.55f;
            if (activeBossIdx >= 0) {
                int bi = W.enemies[activeBossIdx].kind - BOSS_FALSE_KNIGHT;
                float arenaCenter = (bi == 0 ? 55.0f : bi == 1 ? 118.0f : 186.5f) * TILE_SZ;
                tCamX = arenaCenter - BASE_W * 0.5f;
                tCamY = 27.5f * TILE_SZ - BASE_H * 0.5f;
            }
            tCamX = std::max(0.0f, std::min(static_cast<float>(MAP_W * TILE_SZ - BASE_W), tCamX));
            tCamY = std::max(0.0f, std::min(static_cast<float>(MAP_H * TILE_SZ - BASE_H), tCamY));
            camX += (tCamX - camX) * 0.12f;
            camY += (tCamY - camY) * 0.12f;
        }

        // ====================================================================
        // RENDERING PIPELINE
        // ====================================================================
        R.setColor({10, 14, 22, 255});
        api.RenderClear(ren);

        if (screen == SCR_TITLE || screen == SCR_SAVES || screen == SCR_SETTINGS || screen == SCR_CONTROLS) {
            if (assets.tex[TEX_BG0]) {
                R.drawSprite(TEX_BG0, {0, 0, 3840, 1080}, {0, 0, static_cast<float>(BASE_W), static_cast<float>(BASE_H)},
                             false, 0, {180, 200, 235, 255});
            }
            for (const auto& em : embers) {
                R.fillCircle(std::fmod(em.x, static_cast<float>(BASE_W)),
                             std::fmod(em.y, static_cast<float>(BASE_H)), em.r, {170, 220, 255, 110}, 8);
            }

            if (screen == SCR_TITLE) {
                if (cfg.glowQuality > 0) R.drawGlow(BASE_W * 0.5f, 195, 240, {140, 195, 255, 60}, 20);
                R.drawText(BASE_W * 0.5f, 95, "VOIDHOLLOW", 9.0f, {245, 248, 255, 255}, true);
                R.drawText(BASE_W * 0.5f, 178, "VESSEL OF ASH  -  ULTIMATE 2D REMASTER", 2.5f, {160, 200, 245, 255}, true);

                // Animated protagonist sprite preview on title screen
                if (assets.tex[TEX_PLAYER]) {
                    int idleF = (api.GetTicks() / 220) % 4;
                    R.drawSprite(TEX_PLAYER, {idleF * 256, 0, 256, 256}, {BASE_W * 0.5f - 85, 205, 170, 170});
                }

                const char* opts[5] = {"CONTINUE / PLAY", "SAVE SLOTS", "GRAPHICS & AUDIO SETTINGS", "KEYBOARD CONTROLS", "QUIT"};
                for (int i = 0; i < 5; ++i) {
                    bool sel = (titleCursor == i);
                    sdl::Color c = sel ? sdl::Color{255, 235, 150, 255} : sdl::Color{200, 215, 235, 220};
                    std::string s = sel ? ("> " + std::string(opts[i]) + " <") : opts[i];
                    R.drawText(BASE_W * 0.5f, 405.0f + i * 44.0f, s, 2.7f, c, true);
                }
                R.drawText(BASE_W * 0.5f, 665, "UP/DOWN: NAVIGATE   ENTER/SPACE: SELECT   INTEGRATED GPU OPTIMIZED", 1.7f, {145, 165, 195, 210}, true);
            } else if (screen == SCR_SAVES) {
                R.fillRect(180, 75, BASE_W - 360, BASE_H - 150, {12, 16, 28, 232});
                R.drawRect(180, 75, BASE_W - 360, BASE_H - 150, {165, 195, 235, 230});
                R.drawText(BASE_W * 0.5f, 105, "SELECT SAVE SLOT", 3.4f, {245, 250, 255, 255}, true);
                for (int s = 0; s < 3; ++s) {
                    SaveSlotData sd;
                    bool ok = readSaveSlot(s, sd);
                    float y = 185.0f + s * 125.0f;
                    bool sel = (saveCursor == s);
                    R.fillRect(230, y, BASE_W - 460, 100, sel ? sdl::Color{30, 44, 72, 235} : sdl::Color{18, 24, 40, 220});
                    R.drawRect(230, y, BASE_W - 460, 100, sel ? sdl::Color{255, 230, 140, 255} : sdl::Color{90, 110, 145, 200});
                    if (ok) {
                        int sec = static_cast<int>(sd.playtime);
                        const char* bname = (sd.biome == 0) ? "CROSSROADS" : (sd.biome == 1 ? "FUNGAL SANCTUM" : "ABYSSAL SPIRE");
                        R.drawText(260, y + 18, "SLOT " + std::to_string(s + 1) + "  -  " + bname + "  (" + std::to_string(sd.completionPercent()) + "%)", 2.3f, {245, 250, 255, 255});
                        R.drawText(260, y + 54, "TIME: " + std::to_string(sec / 60) + "M " + std::to_string(sec % 60) + "S   DEATHS: " + std::to_string(sd.deaths) + "   GEO: " + std::to_string(sd.geo), 1.9f, {175, 205, 235, 255});
                    } else {
                        R.drawText(260, y + 36, "SLOT " + std::to_string(s + 1) + "  -  [EMPTY SLOT - START NEW EXPEDITION]", 2.2f, {165, 185, 210, 230});
                    }
                }
                if (confirmDelete) {
                    R.fillRect(340, 280, BASE_W - 680, 140, {28, 14, 18, 250});
                    R.drawRect(340, 280, BASE_W - 680, 140, {255, 120, 120, 255});
                    R.drawText(BASE_W * 0.5f, 320, "DELETE SAVE SLOT " + std::to_string(saveCursor + 1) + "?", 2.6f, {255, 210, 210, 255}, true);
                    R.drawText(BASE_W * 0.5f, 368, "PRESS Y / ENTER TO CONFIRM   |   N / ESC TO CANCEL", 1.8f, {240, 220, 220, 255}, true);
                } else {
                    R.drawText(BASE_W * 0.5f, 590, "ENTER: PLAY   |   BACKSPACE: DELETE SLOT   |   ESC: BACK", 1.9f, {180, 205, 235, 255}, true);
                }
            } else if (screen == SCR_SETTINGS) {
                R.fillRect(90, 40, BASE_W - 180, BASE_H - 80, {12, 16, 28, 240});
                R.drawRect(90, 40, BASE_W - 180, BASE_H - 80, {165, 195, 235, 230});
                R.drawText(BASE_W * 0.5f, 62, "GRAPHICS & AUDIO SETTINGS", 3.1f, {245, 250, 255, 255}, true);
                R.drawText(BASE_W * 0.5f, 96, "PRESS O FOR AUTO-OPTIMIZE  |  LEFT/RIGHT TO CHANGE  |  ESC TO CANCEL", 1.6f, {165, 195, 230, 220}, true);

                static const char* PRESETS[5] = {"LOW", "MEDIUM", "HIGH", "ULTRA", "CUSTOM"};
                static const char* DISPS[3] = {"WINDOWED", "BORDERLESS", "EXCLUSIVE"};
                static const char* Q4[4] = {"LOW", "MEDIUM", "HIGH", "ULTRA"};
                static const char* Q3[3] = {"OFF", "LOW", "HIGH"};
                static const char* FILT[3] = {"NEAREST", "LINEAR", "ANISOTROPIC"};

                auto valStr = [&](int i) -> std::string {
                    switch (i) {
                        case 0: return RESOLUTIONS[stagedCfg.resIdx].label;
                        case 1: return DISPS[stagedCfg.displayMode];
                        case 2: return stagedCfg.vsync ? "ON" : "OFF";
                        case 3: return stagedCfg.fpsLimit == 0 ? "UNLIMITED" : std::to_string(stagedCfg.fpsLimit);
                        case 4: return stagedCfg.showFps ? "ON" : "OFF";
                        case 5: return PRESETS[stagedCfg.preset];
                        case 6: return Q4[stagedCfg.spriteQuality];
                        case 7: return stagedCfg.animQuality == 0 ? "BASIC" : (stagedCfg.animQuality == 1 ? "STANDARD" : "FULL");
                        case 8: return stagedCfg.bgDetail == 0 ? "MINIMAL" : (stagedCfg.bgDetail == 1 ? "MEDIUM" : "FULL");
                        case 9: return Q4[stagedCfg.particleDensity];
                        case 10: return Q3[stagedCfg.lightingQuality];
                        case 11: return stagedCfg.glowQuality == 0 ? "OFF" : (stagedCfg.glowQuality == 1 ? "SOFT" : "FULL");
                        case 12: return stagedCfg.shadowQuality == 0 ? "OFF" : (stagedCfg.shadowQuality == 1 ? "DROP" : "WATER REFL");
                        case 13: return stagedCfg.parallaxQuality == 0 ? "STATIC" : (stagedCfg.parallaxQuality == 1 ? "1-LAYER" : "MULTI-LAYER");
                        case 14: return stagedCfg.fogQuality == 0 ? "OFF" : (stagedCfg.fogQuality == 1 ? "LIGHT" : "LAYERED");
                        case 15: return stagedCfg.postProcess ? "ON" : "OFF";
                        case 16: return stagedCfg.antiAlias ? "ON" : "OFF";
                        case 17: return stagedCfg.screenShake ? "ON" : "OFF";
                        case 18: return stagedCfg.motionEffects ? "ON" : "OFF";
                        case 19: return stagedCfg.envEffects ? "ON" : "OFF";
                        case 20: return FILT[stagedCfg.texFiltering];
                        case 21: return std::to_string(stagedCfg.masterVol) + "%";
                        case 22: return std::to_string(stagedCfg.musicVol) + "%";
                        case 23: return std::to_string(stagedCfg.sfxVol) + "%";
                        case 24: return std::to_string(stagedCfg.ambVol) + "%";
                        case 25: return stagedCfg.relaxedMode ? "RELAXED" : "STANDARD";
                        default: return "SAVE & APPLY";
                    }
                };
                static const char* LABELS[27] = {
                    "RESOLUTION", "DISPLAY MODE", "VSYNC", "FPS LIMIT", "SHOW FPS HUD",
                    "GRAPHICS PRESET", "SPRITE QUALITY", "ANIMATION QUALITY", "BACKGROUND DETAIL",
                    "PARTICLE DENSITY", "LIGHTING QUALITY", "GLOW QUALITY", "SHADOW & REFLECTIONS",
                    "PARALLAX QUALITY", "FOG QUALITY", "POST-PROCESSING", "ANTI-ALIASING",
                    "SCREEN SHAKE", "MOTION EFFECTS", "ENVIRONMENTAL FX", "TEXTURE FILTERING",
                    "MASTER VOLUME", "MUSIC VOLUME", "SFX VOLUME", "AMBIENCE VOLUME",
                    "COMBAT DIFFICULTY", "[ APPLY SETTINGS ]"
                };

                int startRow = std::max(0, std::min(27 - 15, settingsCursor - 7));
                for (int r = 0; r < 15 && startRow + r < 27; ++r) {
                    int idx = startRow + r;
                    float y = 132.0f + r * 34.0f;
                    bool sel = (idx == settingsCursor);
                    if (sel) R.fillRect(140, y - 4, BASE_W - 280, 28, {36, 52, 84, 220});
                    sdl::Color lc = sel ? sdl::Color{255, 235, 145, 255} : sdl::Color{205, 220, 240, 235};
                    R.drawText(160, y, LABELS[idx], 2.0f, lc);
                    R.drawText(760, y, "< " + valStr(idx) + " >", 2.0f, sel ? sdl::Color{140, 245, 255, 255} : lc);
                }
            } else if (screen == SCR_CONTROLS) {
                R.fillRect(150, 50, BASE_W - 300, BASE_H - 100, {12, 16, 28, 240});
                R.drawRect(150, 50, BASE_W - 300, BASE_H - 100, {165, 195, 235, 230});
                R.drawText(BASE_W * 0.5f, 75, "KEYBOARD CONTROLS", 3.1f, {245, 250, 255, 255}, true);
                R.drawText(BASE_W * 0.5f, 108, "ENTER: REMAP KEY   |   R: RESET DEFAULTS   |   ESC: BACK", 1.6f, {165, 195, 230, 220}, true);

                int startRow = std::max(0, std::min(ACT_COUNT - 13, controlsCursor - 6));
                for (int r = 0; r < 13 && startRow + r < ACT_COUNT; ++r) {
                    int idx = startRow + r;
                    float y = 148.0f + r * 36.0f;
                    bool sel = (idx == controlsCursor);
                    if (sel) R.fillRect(200, y - 4, BASE_W - 400, 30, {36, 52, 84, 220});
                    R.drawText(230, y, ACTION_NAMES[idx], 2.1f, sel ? sdl::Color{255, 235, 145, 255} : sdl::Color{205, 220, 240, 235});
                    std::string keyTxt = (sel && waitingRemap) ? "PRESS NEW KEY..." : scancodeName(cfg.keys[idx]);
                    R.drawText(820, y, "[" + keyTxt + "]", 2.1f, (sel && waitingRemap) ? sdl::Color{255, 150, 150, 255} : sdl::Color{140, 245, 255, 255});
                }
            }
        } else {
            // ================================================================
            // IN-GAME RENDERING (Parallax, Water Reflections, Sprites, Lighting)
            // ================================================================
            float sx = 0, sy = 0;
            if (cfg.screenShake && shakeTimer > 0) {
                sx = (randf() - 0.5f) * 2.0f * shakeMag;
                sy = (randf() - 0.5f) * 2.0f * shakeMag;
            }
            float cx = camX + sx;
            float cy = camY + sy;

            // 1. 4K Parallax Background Layer
            int bgTex = TEX_BG0 + currentBiome;
            if (cfg.bgDetail > 0 && assets.tex[bgTex]) {
                float pRate = (cfg.parallaxQuality == 0) ? 0.0f : 0.25f;
                float bgOff = -std::fmod(cx * pRate, static_cast<float>(BASE_W));
                if (bgOff > 0) bgOff -= BASE_W;
                R.drawSprite(bgTex, {0, 0, 3840, 1080}, {bgOff, 0, static_cast<float>(BASE_W), static_cast<float>(BASE_H)});
                R.drawSprite(bgTex, {0, 0, 3840, 1080}, {bgOff + BASE_W, 0, static_cast<float>(BASE_W), static_cast<float>(BASE_H)});
            }

            // 2. Mid-layer Parallax Ruins / Silhouettes
            if (cfg.parallaxQuality >= 2 && cfg.bgDetail >= 2) {
                sdl::Color pCol = (currentBiome == 0) ? sdl::Color{22, 30, 48, 175} :
                                  (currentBiome == 1) ? sdl::Color{16, 40, 42, 175} : sdl::Color{26, 16, 42, 175};
                for (int p = 0; p < 34; ++p) {
                    float px = p * 230.0f - cx * 0.45f;
                    if (px < -120 || px > BASE_W + 120) continue;
                    R.fillRect(px, 0, 48, BASE_H, pCol);
                }
            }

            // 3. Ambient Embers
            if (cfg.envEffects) {
                sdl::Color ec = (currentBiome == 0) ? sdl::Color{170, 220, 255, 130} :
                                (currentBiome == 1) ? sdl::Color{100, 255, 210, 145} : sdl::Color{210, 160, 255, 145};
                for (const auto& em : embers) {
                    float ex = em.x - cx, ey = em.y - cy;
                    if (ex >= -10 && ex <= BASE_W + 10 && ey >= -10 && ey <= BASE_H + 10) R.fillCircle(ex, ey, em.r, ec, 8);
                }
            }

            // 4. Water Reflection Pass (if Shadow Quality == 2 / Water Reflections)
            if (cfg.shadowQuality >= 2 && cfg.envEffects) {
                int xStart = std::max(0, static_cast<int>(cx / TILE_SZ) - 1);
                int xEnd = std::min(MAP_W - 1, static_cast<int>((cx + BASE_W) / TILE_SZ) + 1);
                for (int tx = xStart; tx <= xEnd; ++tx) {
                    if (W.getTile(tx, 34) == TILE_WATER) {
                        float wx = tx * TILE_SZ - cx, wy = 34 * TILE_SZ - cy;
                        if (std::fabs((P.x + P.w * 0.5f) - (tx * TILE_SZ + 16)) < 75.0f && P.y < 34 * TILE_SZ) {
                            int r = 0, c = 0;
                            Renderer2D::playerAnimCell(P, r, c);
                            R.drawSprite(TEX_PLAYER, {c * 256, r * 256, 256, 256},
                                         {P.x - cx - 44, wy + 2, 112, 72}, P.dir < 0, 0.0, {180, 225, 255, 80}, true);
                        }
                        if (assets.tex[TEX_TILES]) {
                            R.drawSprite(TEX_TILES, {7 * 128, 128, 128, 128}, {wx, wy, TILE_SZ + 1, TILE_SZ + 1});
                        }
                    }
                }
            }

            // 5. Frustum-Culled Tilemap
            int xStart = std::max(0, static_cast<int>(cx / TILE_SZ) - 1);
            int xEnd = std::min(MAP_W - 1, static_cast<int>((cx + BASE_W) / TILE_SZ) + 1);
            int yStart = std::max(0, static_cast<int>(cy / TILE_SZ) - 1);
            int yEnd = std::min(MAP_H - 1, static_cast<int>((cy + BASE_H) / TILE_SZ) + 1);

            bool bossLockedDraw = (activeBossIdx >= 0);
            for (int ty = yStart; ty <= yEnd; ++ty) {
                for (int tx = xStart; tx <= xEnd; ++tx) {
                    uint8_t t = W.tiles[ty][tx];
                    if (t == TILE_EMPTY) continue;
                    float x = tx * TILE_SZ - cx, y = ty * TILE_SZ - cy;
                    if (t == TILE_SOLID) {
                        int tb = (tx < 65) ? 0 : (tx < 135 ? 1 : 2);
                        int col = tb * 2 + (W.getTile(tx, ty - 1) == TILE_EMPTY ? 0 : 1);
                        if (assets.tex[TEX_TILES]) {
                            R.drawSprite(TEX_TILES, {col * 128, 0, 128, 128}, {x, y, TILE_SZ + 1, TILE_SZ + 1});
                        } else {
                            R.fillRect(x, y, TILE_SZ + 1, TILE_SZ + 1, {40, 50, 70, 255});
                        }
                    } else if (t == TILE_SECRET) {
                        if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {6 * 128, 0, 128, 128}, {x, y, TILE_SZ + 1, TILE_SZ + 1});
                    } else if (t == TILE_PLAT) {
                        if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {7 * 128, 0, 128, 128}, {x, y, TILE_SZ + 1, TILE_SZ + 1});
                    } else if (t == TILE_SPIKE) {
                        if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {0, 128, 128, 128}, {x, y, TILE_SZ + 1, TILE_SZ + 1});
                    } else if (t == TILE_BOUNCE) {
                        if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {128, 128, 128, 128}, {x, y - 6, TILE_SZ + 2, TILE_SZ + 6});
                    } else if (t == TILE_GATE && bossLockedDraw) {
                        R.fillRect(x + 8, y, 16, TILE_SZ + 1, {210, 90, 90, 210});
                        R.fillRect(x + 13, y, 6, TILE_SZ + 1, {255, 210, 180, 230});
                    } else if (t == TILE_WATER && cfg.shadowQuality < 2) {
                        R.fillRect(x, y, TILE_SZ + 1, TILE_SZ + 1, {25, 65, 95, 195});
                    }
                }
            }

            // 6. World Objects & Dynamic Environmental Lighting
            for (const auto& obj : W.objects) {
                float x = obj.tx * TILE_SZ - cx, y = obj.ty * TILE_SZ - cy;
                if (x < -140 || x > BASE_W + 140) continue;
                if (obj.type == OBJ_LANTERN) {
                    float sway = cfg.envEffects ? std::sin(runTime * 2.4f + obj.tx) * 4.0f : 0.0f;
                    if (cfg.lightingQuality >= 1) R.drawGlow(x + 16 + sway, y + 16, 90, {255, 205, 115, 75}, 16);
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {2 * 128, 128, 128, 128}, {x - 8 + sway, y - 16, 48, 48});
                } else if (obj.type == OBJ_BENCH) {
                    if (cfg.lightingQuality >= 1) R.drawGlow(x + 16, y + 12, 75, {200, 225, 255, 55}, 14);
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {3 * 128, 128, 128, 128}, {x - 16, y - 16, 64, 48});
                    if (std::fabs((P.x + 12) - (obj.tx * TILE_SZ + 16)) < 54) R.drawText(x + 16, y - 22, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] BENCH", 1.8f, {255, 255, 255, 240}, true);
                } else if (obj.type == OBJ_TABLET) {
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {4 * 128, 128, 128, 128}, {x - 8, y - 16, 48, 48});
                    if (std::fabs((P.x + 12) - (obj.tx * TILE_SZ + 16)) < 54) R.drawText(x + 16, y - 22, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] READ", 1.8f, {195, 235, 255, 240}, true);
                } else if (obj.type == OBJ_CHARM || obj.type == OBJ_RELIC || obj.type == OBJ_SPELL_SHRINE) {
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {5 * 128, 128, 128, 128}, {x - 8, y - 8, 48, 40});
                    if (!obj.collected) {
                        float bob = std::sin(runTime * 4.0f) * 5.0f;
                        sdl::Color gc = (obj.type == OBJ_RELIC) ? sdl::Color{255, 220, 110, 255} :
                                        (obj.type == OBJ_SPELL_SHRINE) ? sdl::Color{210, 130, 255, 255} : sdl::Color{120, 245, 255, 255};
                        if (cfg.glowQuality > 0) R.drawGlow(x + 16, y + bob, 44, {gc.r, gc.g, gc.b, 120}, 14);
                        R.fillCircle(x + 16, y + bob, 9, gc, 12);
                        if (std::fabs((P.x + 12) - (obj.tx * TILE_SZ + 16)) < 56) {
                            R.drawText(x + 16, y - 28, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] COLLECT", 1.8f, gc, true);
                        }
                    }
                } else if (obj.type == OBJ_CRYSTAL) {
                    if (cfg.lightingQuality >= 1) R.drawGlow(x + 16, y + 12, 65, {110, 225, 255, 65}, 12);
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {6 * 128, 128, 128, 128}, {x - 8, y - 16, 48, 48});
                } else if (obj.type == OBJ_FLORA && cfg.envEffects) {
                    float sw = std::sin(runTime * 3.0f + obj.tx) * 5.0f;
                    R.fillTri(x + 8, y + 32, x + 14 + sw, y + 8, x + 20, y + 32, {65, 165, 110, 220});
                    R.fillTri(x + 16, y + 32, x + 24 - sw, y + 12, x + 30, y + 32, {85, 195, 130, 220});
                }
            }

            // 7. Dash Ghost Afterimages
            if (cfg.motionEffects) {
                for (const auto& g : ghosts) {
                    uint8_t a = static_cast<uint8_t>((g.life / 0.18f) * 140);
                    if (assets.tex[TEX_PLAYER]) {
                        R.drawSprite(TEX_PLAYER, {g.animCol * 256, g.animRow * 256, 256, 256},
                                     {g.x - cx - 48, g.y - cy - 52, 120, 108}, g.dir < 0, 0.0, {120, 175, 255, a});
                    }
                }
            }

            // 8. Illustrated Enemies & Boss Sprites
            for (const auto& e : W.enemies) {
                if (!e.alive) continue;
                float x = e.x - cx, y = e.y - cy;
                if (x < -160 || x > BASE_W + 160) continue;

                if (cfg.shadowQuality >= 1 && e.grounded) {
                    R.fillCircle(x + e.w * 0.5f, y + e.h, e.w * 0.45f, {0, 0, 0, 95}, 10);
                }

                sdl::Color mod = (e.flash > 0) ? sdl::Color{255, 190, 190, 255} : sdl::Color{255, 255, 255, 255};
                int f4 = static_cast<int>(e.animTime * 6.0f) % 4;
                if (!e.isBoss() && assets.tex[TEX_ENEMIES]) {
                    int row = 0, col = f4;
                    if (e.kind == EN_HUSK) { row = 0; col = f4; }
                    else if (e.kind == EN_VENGEFLY) { row = 0; col = 4 + f4; }
                    else if (e.kind == EN_MOSS_KNIGHT) { row = 1; col = (e.state == 1 ? 2 + (f4 % 2) : f4 % 2); }
                    else if (e.kind == EN_SPORE_SHROOM) { row = 1; col = 4 + (e.attackCD > 1.5f ? 2 : f4 % 2); }
                    else if (e.kind == EN_MANTIS) { row = 2; col = (e.state == 1 ? 2 + (f4 % 2) : f4 % 2); }
                    else if (e.kind == EN_KINGSMOULD) { row = 2; col = 4 + f4; }
                    else if (e.kind == MINI_MAWLEK) { row = 3; col = (e.state == 99 ? 3 : f4 % 3); }
                    else if (e.kind == MINI_SOUL_WARRIOR) { row = 3; col = 4 + (e.state == 99 ? 3 : f4 % 3); }
                    float sw = e.w * 2.5f, sh = e.h * 2.2f;
                    R.drawSprite(TEX_ENEMIES, {col * 256, row * 256, 256, 256},
                                 {x + e.w * 0.5f - sw * 0.5f, y + e.h - sh * 0.88f, sw, sh}, e.dir < 0, 0.0, mod);
                } else if (e.isBoss()) {
                    int texId = (e.kind == BOSS_FALSE_KNIGHT) ? TEX_BOSS_FALSE :
                                (e.kind == BOSS_MANTIS_SOVEREIGN) ? TEX_BOSS_MANTIS : TEX_BOSS_HOLLOW;
                    if (assets.tex[texId]) {
                        int frame = (e.state == 99) ? (10 + (f4 % 2)) :
                                    (e.phase >= 2 && e.state == 0) ? (8 + (f4 % 2)) :
                                    (e.state == 2) ? (4 + (f4 % 2)) :
                                    (e.state == 1 || e.state == 3) ? (6 + (f4 % 2)) : (f4 % 4);
                        int r = frame / 4, c = frame % 4;
                        float sw = e.w * 2.75f, sh = e.h * 2.35f;
                        if (cfg.glowQuality > 0 && e.state == 99) {
                            R.drawGlow(x + e.w * 0.5f, y + e.h * 0.4f, 80, {255, 225, 110, 120}, 16);
                        }
                        R.drawSprite(texId, {c * 384, r * 384, 384, 384},
                                     {x + e.w * 0.5f - sw * 0.5f, y + e.h - sh * 0.89f, sw, sh}, e.dir < 0, 0.0, mod);
                    }
                }
            }

            // 9. Illustrated Player + Dynamic Cape + Layered Weapon Trails
            if (deathTimer <= 0) {
                bool blinkSkip = (P.invuln > 0 && static_cast<int>(P.invuln * 22) % 2 == 0);
                if (!blinkSkip) {
                    float px = P.x - cx, py = P.y - cy;
                    if (cfg.shadowQuality >= 1 && P.grounded) {
                        R.fillCircle(px + P.w * 0.5f, py + P.h, 16, {0, 0, 0, 110}, 10);
                    }
                    if (cfg.lightingQuality >= 2) {
                        R.drawGlow(px + P.w * 0.5f, py + P.h * 0.45f, 75, {190, 220, 255, 45}, 14);
                    }
                    if (P.focusTimer > 0 && cfg.glowQuality > 0) {
                        R.drawGlow(px + P.w * 0.5f, py + P.h * 0.5f, 58 + std::sin(runTime * 28.0f) * 8.0f, {235, 248, 255, 165}, 18);
                    }
                    if (cfg.animQuality >= 2) {
                        for (int i = 0; i < 8; ++i) {
                            R.fillCircle(P.capeX[i] - cx, P.capeY[i] - cy, (12.0f - i) * 0.48f, {36, 42, 60, 210}, 8);
                        }
                    }
                    if (assets.tex[TEX_PLAYER]) {
                        int r = 0, c = 0;
                        Renderer2D::playerAnimCell(P, r, c);
                        sdl::Color pmod = (P.flash > 0) ? sdl::Color{255, 150, 150, 255} : sdl::Color{255, 255, 255, 255};
                        R.drawSprite(TEX_PLAYER, {c * 256, r * 256, 256, 256},
                                     {px - 48, py - 52, 120, 108}, P.dir < 0, 0.0, pmod);
                    }
                    if (P.attackTimer > 0 && cfg.motionEffects) {
                        float reach = P.charmEquipped[3] ? 68.0f : 52.0f;
                        float a0 = -0.95f, a1 = 0.95f;
                        if (P.attackDir == 0 && P.dir < 0) { a0 = 3.14159f - 0.95f; a1 = 3.14159f + 0.95f; }
                        else if (P.attackDir == 1) { a0 = -1.5708f - 0.95f; a1 = -1.5708f + 0.95f; }
                        else if (P.attackDir == 2) { a0 = 1.5708f - 0.95f; a1 = 1.5708f + 0.95f; }
                        sdl::Color trailCol = (P.comboStep == 2) ? sdl::Color{255, 240, 190, 235} : sdl::Color{235, 245, 255, 225};
                        R.drawSlashArc(px + P.w * 0.5f, py + 18, reach * 0.4f, reach, a0, a1, trailCol);
                    }
                }
            }

            // 10. Projectiles, Particles & Floating Combat Numbers
            for (const auto& pr : projs) {
                float x = pr.x - cx, y = pr.y - cy;
                if (pr.kind == 0) {
                    if (cfg.glowQuality > 0) R.drawGlow(x + pr.w * 0.5f, y + pr.h * 0.5f, 32, {220, 240, 255, 170}, 12);
                    R.fillCircle(x + pr.w * 0.5f, y + pr.h * 0.5f, 11, {255, 255, 255, 255}, 12);
                } else if (pr.kind == 1) {
                    R.fillTri(x, y + 26, x + 12, y, x + 24, y + 26, {255, 230, 160, 255});
                } else if (pr.kind == 2) {
                    R.fillCircle(x + 11, y + 11, 11, {140, 130, 125, 255}, 10);
                } else if (pr.kind == 3) {
                    R.fillRect(x, y + 4, pr.w, 8, {175, 255, 230, 255});
                } else if (pr.kind == 4 || pr.kind == 8) {
                    sdl::Color oc = (pr.kind == 8) ? sdl::Color{255, 150, 60, 255} : sdl::Color{235, 190, 255, 255};
                    if (cfg.glowQuality > 0) R.drawGlow(x + 8, y + 8, 22, {oc.r, oc.g, oc.b, 140}, 10);
                    R.fillCircle(x + 8, y + 8, 7, oc, 10);
                } else if (pr.kind == 5) {
                    R.fillTri(x, y, x + 14, y, x + 7, y + pr.h, {255, 240, 190, 255});
                } else if (pr.kind == 6) {
                    if (pr.timer > 0) R.fillRect(x + 8, y, pr.w - 16, pr.h, {180, 110, 255, 75});
                    else { R.fillRect(x, y, pr.w, pr.h, {180, 110, 255, 195}); R.fillRect(x + 6, y, pr.w - 12, pr.h, {245, 235, 255, 225}); }
                } else if (pr.kind == 7) {
                    R.drawGlow(x + pr.w * 0.5f, y + pr.h * 0.5f, 75, {200, 130, 255, 180}, 16);
                    R.fillTri(x, y + pr.h, x + pr.w * 0.5f, y, x + pr.w, y + pr.h, {235, 210, 255, 190});
                }
            }

            for (const auto& pt : parts) {
                uint8_t a = static_cast<uint8_t>((pt.life / pt.maxLife) * pt.color.a);
                R.fillCircle(pt.x - cx, pt.y - cy, pt.size, {pt.color.r, pt.color.g, pt.color.b, a}, 8);
            }
            for (const auto& ft : floatTexts) {
                uint8_t a = static_cast<uint8_t>(std::min(1.0f, ft.life * 2.0f) * 255);
                R.drawText(ft.x - cx, ft.y - cy, ft.text, 2.0f, {ft.color.r, ft.color.g, ft.color.b, a}, true);
            }

            // 11. Atmospheric Fog & Post-Processing Vignette
            if (cfg.fogQuality >= 1) {
                R.fillRect(0, BASE_H - 95, BASE_W, 95, {18, 24, 38, cfg.fogQuality == 2 ? uint8_t(65) : uint8_t(32)});
            }
            if (cfg.postProcess) {
                R.fillRect(0, 0, BASE_W, 24, {4, 6, 12, 110});
                R.fillRect(0, BASE_H - 24, BASE_W, 24, {4, 6, 12, 110});
            }

            // 12. Premium HUD (Soul Orb, Masks, Boss Bar, FPS Monitor)
            float soulRatio = static_cast<float>(P.soul) / P.maxSoul;
            R.fillCircle(52, 52, 30, {16, 20, 32, 235}, 18);
            if (soulRatio > 0.01f) {
                float fillR = 25.0f * std::sqrt(soulRatio);
                if (cfg.glowQuality > 0) R.drawGlow(52, 52, 38, {210, 235, 255, static_cast<uint8_t>(100 * soulRatio)}, 16);
                R.fillCircle(52, 52, fillR, {235, 245, 255, 240}, 16);
            }
            R.drawText(52, 46, std::to_string(P.soul), 1.8f, {28, 38, 58, 255}, true, false);

            for (int m = 0; m < P.maxHp; ++m) {
                float mx = 104.0f + m * 34.0f, my = 44.0f;
                bool full = (m < P.hp);
                sdl::Color mc = full ? sdl::Color{242, 246, 255, 255} : sdl::Color{40, 45, 62, 200};
                R.fillTri(mx - 8, my - 6, mx - 12, my - 18, mx - 2, my - 9, mc);
                R.fillTri(mx + 8, my - 6, mx + 12, my - 18, mx + 2, my - 9, mc);
                R.fillCircle(mx, my, 10, mc, 12);
                if (full) {
                    R.fillCircle(mx - 3, my + 1, 2.2f, {15, 18, 28, 255}, 6);
                    R.fillCircle(mx + 3, my + 1, 2.2f, {15, 18, 28, 255}, 6);
                }
            }

            R.drawText(BASE_W - 180, 24, "GEO: " + std::to_string(P.geo), 2.2f, {245, 220, 140, 255});
            if (cfg.showFps) {
                char fbuf[64];
                std::snprintf(fbuf, sizeof(fbuf), "FPS: %d (%.1f MS)", static_cast<int>(fpsSmooth + 0.5f), frameMsSmooth);
                R.drawText(BASE_W - 220, 52, fbuf, 1.6f, {145, 235, 195, 230});
            }
            R.drawText(100, 74, "[" + scancodeName(cfg.keys[ACT_INVENTORY]) + "] CHARMS   [" + scancodeName(cfg.keys[ACT_PAUSE]) + "] PAUSE", 1.5f, {165, 185, 215, 215});

            if (activeBossIdx >= 0 && W.enemies[activeBossIdx].alive) {
                const Enemy& b = W.enemies[activeBossIdx];
                const char* bName = (b.kind == BOSS_FALSE_KNIGHT) ? "FALSE KNIGHT" :
                                    (b.kind == BOSS_MANTIS_SOVEREIGN) ? "MANTIS SOVEREIGN" : "THE HOLLOW SOVEREIGN";
                float bw = 640.0f, bx = (BASE_W - bw) * 0.5f, by = BASE_H - 58.0f;
                float ratio = std::max(0.0f, static_cast<float>(b.hp) / b.maxHp);
                R.drawText(BASE_W * 0.5f, by - 26, bName, 2.6f, {255, 245, 235, 255}, true);
                R.fillRect(bx - 3, by - 3, bw + 6, 20, {15, 18, 28, 230});
                R.fillRect(bx, by, bw * ratio, 14, b.state == 99 ? sdl::Color{255, 225, 100, 255} :
                           (b.phase >= 2 ? sdl::Color{245, 130, 80, 255} : sdl::Color{225, 235, 250, 255}));
                R.drawRect(bx - 3, by - 3, bw + 6, 20, {160, 175, 205, 220});
            }

            if (bossIntroTimer > 0) {
                const char* bName = (introBossKind == BOSS_FALSE_KNIGHT) ? "FALSE KNIGHT" :
                                    (introBossKind == BOSS_MANTIS_SOVEREIGN) ? "MANTIS SOVEREIGN" : "THE HOLLOW SOVEREIGN";
                R.fillRect(0, BASE_H * 0.36f, BASE_W, 110, {8, 10, 18, 195});
                R.drawText(BASE_W * 0.5f, BASE_H * 0.39f, bName, 4.6f, {255, 242, 210, 255}, true);
                R.drawText(BASE_W * 0.5f, BASE_H * 0.46f, "GUARDIAN OF THE DEEP", 2.0f, {185, 205, 235, 255}, true);
            } else if (bannerTimer > 0) {
                uint8_t al = static_cast<uint8_t>(std::min(1.0f, bannerTimer) * 255);
                R.drawText(BASE_W * 0.5f, 125, bannerTitle, 3.8f, {245, 250, 255, al}, true);
                R.drawText(BASE_W * 0.5f, 165, bannerSub, 1.9f, {170, 195, 225, al}, true);
            }

            if (loreTimer > 0) {
                R.fillRect(120, BASE_H - 115, BASE_W - 240, 38, {12, 16, 26, 225});
                R.drawRect(120, BASE_H - 115, BASE_W - 240, 38, {160, 190, 230, 205});
                R.drawText(BASE_W * 0.5f, BASE_H - 102, loreText, 1.8f, {240, 248, 255, 255}, true);
            }

            if (deathTimer > 0) {
                R.fillRect(0, 0, BASE_W, BASE_H, {8, 10, 16, 175});
                R.drawText(BASE_W * 0.5f, BASE_H * 0.45f, "VESSEL SHATTERED...", 4.2f, {245, 235, 240, 255}, true);
            }

            if (charmMenu) {
                R.fillRect(160, 85, BASE_W - 320, BASE_H - 170, {14, 18, 30, 244});
                R.drawRect(160, 85, BASE_W - 320, BASE_H - 170, {180, 205, 240, 255});
                R.drawText(BASE_W * 0.5f, 108, "CHARMS & SYNERGIES (TOGGLE 1-6 AT BENCH)", 2.3f, {245, 250, 255, 255}, true);
                for (int c = 0; c < 6; ++c) {
                    float cyRow = 158.0f + c * 64.0f;
                    bool unl = P.charmUnlocked[c], eq = P.charmEquipped[c];
                    sdl::Color col = !unl ? sdl::Color{90, 100, 120, 255} :
                                     eq ? sdl::Color{130, 245, 255, 255} : sdl::Color{215, 225, 240, 255};
                    std::string label = "[" + std::to_string(c + 1) + "] " + (unl ? CHARM_DEFS[c].name : "??? (LOCKED)") + (eq ? "  [EQUIPPED]" : "");
                    R.drawText(205, cyRow, label, 2.0f, col);
                    if (unl) R.drawText(205, cyRow + 24, CHARM_DEFS[c].desc, 1.5f, {175, 190, 215, 255});
                }
                std::string syn = std::string("ACTIVE SYNERGIES: ") +
                                  (P.synTempestEdge() ? "[TEMPEST EDGE] " : "") +
                                  (P.synAbyssResonance() ? "[ABYSSAL RESONANCE] " : "") +
                                  (P.synUnbrokenVessel() ? "[UNBROKEN VESSEL]" : "");
                R.drawText(BASE_W * 0.5f, 558, syn, 1.8f, {255, 225, 130, 255}, true);
                R.drawText(BASE_W * 0.5f, 594, "PRESS TAB OR ESC TO CLOSE", 1.8f, {190, 210, 235, 255}, true);
            }

            if (paused) {
                R.fillRect(0, 0, BASE_W, BASE_H, {8, 10, 18, 190});
                R.drawText(BASE_W * 0.5f, 180, "PAUSED", 5.0f, {245, 250, 255, 255}, true);
                const char* popts[4] = {"RESUME", "SETTINGS", "KEYBOARD CONTROLS", "SAVE & RETURN TO TITLE"};
                for (int i = 0; i < 4; ++i) {
                    bool sel = (titleCursor == i);
                    R.drawText(BASE_W * 0.5f, 290.0f + i * 48.0f, sel ? ("> " + std::string(popts[i]) + " <") : popts[i],
                               2.6f, sel ? sdl::Color{255, 235, 145, 255} : sdl::Color{205, 220, 240, 230}, true);
                }
            }

            if (screen == SCR_VICTORY) {
                R.fillRect(0, 0, BASE_W, BASE_H, {10, 12, 22, 230});
                if (cfg.glowQuality > 0) R.drawGlow(BASE_W * 0.5f, 240, 260, {255, 225, 140, 85}, 20);
                R.drawText(BASE_W * 0.5f, 175, "THE HOLLOW SOVEREIGN SEALED", 4.0f, {255, 242, 205, 255}, true);
                R.drawText(BASE_W * 0.5f, 238, "HALLOWNEST RESTS IN SILENCE", 2.4f, {200, 220, 245, 255}, true);
                int secs = static_cast<int>(runTime);
                std::string stat = "TIME: " + std::to_string(secs / 60) + "M " + std::to_string(secs % 60) +
                                   "S   HITS: " + std::to_string(hitsTaken) + "   DEATHS: " + std::to_string(P.deaths) + "   GEO: " + std::to_string(P.geo);
                R.drawText(BASE_W * 0.5f, 340, stat, 2.2f, {235, 245, 255, 255}, true);
                R.drawText(BASE_W * 0.5f, 435, "ENTER / R: PLAY AGAIN   |   ESC: MAIN MENU", 2.2f, {175, 215, 255, 255}, true);
            }
        }

        if (uiToastTimer > 0) {
            R.fillRect(300, BASE_H - 72, BASE_W - 600, 36, {16, 24, 42, 235});
            R.drawRect(300, BASE_H - 72, BASE_W - 600, 36, {140, 235, 255, 255});
            R.drawText(BASE_W * 0.5f, BASE_H - 60, uiToast, 1.9f, {245, 250, 255, 255}, true);
        }

        if (fadeAlpha > 0.02f) {
            R.fillRect(0, 0, BASE_W, BASE_H, {6, 8, 14, static_cast<uint8_t>(std::min(1.0f, fadeAlpha) * 255)});
        }

        api.RenderPresent(ren);

        // Save previous keyboard state for edge detection
        for (int s = 0; s < 512; ++s) prevKeyState[s] = (ks[s] != 0);

        // Frame-rate limiter when VSync is off or FPS cap < display refresh
        if (cfg.fpsLimit > 0 && !cfg.vsync) {
            uint64_t endCounter = api.GetPerformanceCounter ? api.GetPerformanceCounter() : api.GetTicks();
            float elapsedMs = (static_cast<float>(endCounter - nowCounter) / static_cast<float>(perfFreq)) * 1000.0f;
            float targetMs = 1000.0f / static_cast<float>(cfg.fpsLimit);
            if (elapsedMs < targetMs) api.Delay(static_cast<uint32_t>(targetMs - elapsedMs));
        }
    }

    audio.shutdown();
    assets.shutdown();
    api.DestroyRenderer(ren);
    api.DestroyWindow(win);
    api.Quit();
    return 0;
}
