#include "sdl_api.hpp"
#include "config.hpp"
#include "audio.hpp"
#include "assets.hpp"
#include "save.hpp"
#include "story.hpp"
#include "world.hpp"
#include "entities.hpp"
#include "renderer.hpp"

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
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

static bool saveRendererScreenshotPPM(sdl::API& api, void* ren, int w, int h, const std::string& path) {
    if (!api.RenderReadPixels) return false;
    std::vector<uint8_t> buf(static_cast<size_t>(w) * h * 4);
    // SDL_PIXELFORMAT_ARGB8888 = 0x16362004u (or ABGR8888 = 0x16762004u)
    // Use ABGR8888 = 0x16762004u (R,G,B,A in byte order on little-endian)
    if (api.RenderReadPixels(ren, nullptr, 0x16762004u, buf.data(), w * 4) != 0) return false;
    FILE* f = std::fopen(path.c_str(), "wb");
    if (!f) return false;
    std::fprintf(f, "P6\n%d %d\n255\n", w, h);
    for (int i = 0; i < w * h; ++i) {
        std::fwrite(&buf[i * 4], 1, 3, f);
    }
    std::fclose(f);
    return true;
}

int main(int argc, char** argv) {
    std::string autoShotDir;
    for (int i = 1; i < argc; ++i) {
        if (std::strcmp(argv[i], "--capture-shots") == 0 && i + 1 < argc) {
            autoShotDir = argv[++i];
        }
    }

    sdl::API api;
    if (!api.load()) {
        std::printf("Error: Could not load libSDL2-2.0.so.0 via dlopen.\n");
        return 1;
    }
    if (api.Init(sdl::INIT_VIDEO | sdl::INIT_AUDIO) < 0) {
        if (api.Init(sdl::INIT_VIDEO) < 0) return 1;
    }

    GameSettings cfg;
    cfg.load();

    if (api.GetCurrentDisplayMode) {
        sdl::DisplayMode dm{};
        if (api.GetCurrentDisplayMode(0, &dm) == 0 && dm.w > 0 && dm.h > 0) {
            while (cfg.resIdx > 0 && (RESOLUTIONS[cfg.resIdx].w > dm.w || RESOLUTIONS[cfg.resIdx].h > dm.h)) cfg.resIdx--;
        }
    }

    void* win = api.CreateWindow("KAGETSURU : Oath of the Last Sun",
                                 sdl::WINDOWPOS_CENTERED, sdl::WINDOWPOS_CENTERED,
                                 RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h,
                                 sdl::WINDOW_SHOWN | sdl::WINDOW_RESIZABLE);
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
    audio.init(&api, cfg, assets.baseDir);
    Renderer2D R{&api, ren, &assets};

    if (cfg.displayMode != DISP_WINDOWED) applyWindowSettings(api, win, ren, cfg, assets);

    // Core Game State
    GameWorld W;
    Player P;
    std::vector<Projectile> projs;
    std::vector<Particle> parts;
    std::vector<AfterImage> ghosts;
    std::vector<FloatingText> floatTexts;
    const auto& cutscenes = getCutscenes();

    bool bossesDefeated[6]{};
    bool cutscenesSeen[12]{};
    bool loreUnlocked[12]{};
    int questStage[6]{};
    bool achievements[10]{};
    bool bossIntroPlayed[6]{};
    int activeBossIdx = -1;
    int activeSlot = 0;
    bool practiceMode = false;
    int practiceBossKind = BOSS_ONIGASHIRA;

    enum ScreenMode {
        SCR_TITLE = 0, SCR_DIFF_SELECT, SCR_SAVES, SCR_SAVE_MGMT,
        SCR_SETTINGS, SCR_CONTROLS, SCR_ARCHIVE, SCR_PRACTICE, SCR_CREDITS,
        SCR_PLAY, SCR_PAUSE, SCR_INVENTORY, SCR_MAP, SCR_QUESTS, SCR_ENDING_CHOICE, SCR_VICTORY
    };
    ScreenMode screen = SCR_TITLE;
    ScreenMode returnScr = SCR_TITLE;

    bool running = true;
    int menuCursor = 0;
    int saveCursor = 0;
    bool confirmDelete = false;
    int settingsCursor = 0;
    GameSettings stagedCfg = cfg;
    int controlsCursor = 0;
    bool waitingRemap = false;
    int archiveTab = 0; // 0=Cutscenes, 1=Lore, 2=Achievements
    int archiveCursor = 0;

    // Portable Import Preview state
    bool importConfirm = false;
    SaveSlotData importPreviewData;
    std::string importPreviewPath;

    std::string uiToast;
    float uiToastTimer = 0.0f;

    // Cutscene Playback State
    bool inCutscene = false;
    int activeCutsceneId = 0;
    int csLineIdx = 0;
    float csCharTimer = 0.0f;
    size_t csVisibleChars = 0;
    bool csFromArchive = false;

    // Camera & Cinematics
    float camX = 0, camY = 0;
    float shakeTimer = 0, shakeMag = 0;
    float hitstop = 0;
    float fadeAlpha = 1.0f, fadeTarget = 0.0f;
    float runTime = 0;
    int currentRegion = 0;
    float bannerTimer = 0.0f;
    std::string bannerTitle, bannerSub;
    float loreTimer = 0.0f;
    std::string loreText;
    float bossIntroTimer = 0.0f;
    int introBossKind = -1;
    float deathTimer = 0.0f;
    float victoryTimer = 0.0f;
    int endingChoice = 1;

    uint32_t rng = 0x51A7F00Du;
    auto randf = [&]() -> float {
        rng = rng * 1664525u + 1013904223u;
        return static_cast<float>((rng >> 8) & 0xFFFF) / 65536.0f;
    };
    struct WeatherParticle { float x, y, vx, vy, r, phase; };
    std::vector<WeatherParticle> weather(120);
    for (auto& w : weather) {
        w.x = randf() * MAP_W * TILE_SZ; w.y = randf() * MAP_H * TILE_SZ;
        w.vx = -15.0f + randf() * 30.0f; w.vy = 18.0f + randf() * 36.0f;
        w.r = 1.6f + randf() * 2.4f; w.phase = randf() * 6.28f;
    }

    auto spawnParticles = [&](float x, float y, int baseCount, sdl::Color c, float speed, bool grav = false) {
        float sc = (cfg.particleDensity == 0) ? 0.30f : (cfg.particleDensity == 1 ? 0.65f : (cfg.particleDensity == 2 ? 1.0f : 1.45f));
        int cnt = std::max(1, static_cast<int>(baseCount * sc));
        int cap = (cfg.particleDensity == 0) ? 140 : (cfg.particleDensity == 1 ? 300 : 600);
        if (static_cast<int>(parts.size()) >= cap) return;
        for (int i = 0; i < cnt; ++i) {
            float ang = randf() * 6.28318f, spd = (0.3f + 0.7f * randf()) * speed;
            parts.push_back({x, y, std::cos(ang) * spd, std::sin(ang) * spd, 0.25f + randf() * 0.4f, 0.65f, 2.5f + randf() * 3.0f, c, grav});
        }
    };
    auto pushFloat = [&](float x, float y, const std::string& t, sdl::Color c) {
        floatTexts.push_back({x, y, -46.0f, 0.8f, t, c});
    };
    auto aabb = [](float ax, float ay, float aw, float ah, float bx, float by, float bw, float bh) {
        return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
    };

    auto buildSaveSnapshot = [&]() -> SaveSlotData {
        SaveSlotData s;
        s.occupied = true;
        s.timestamp = currentIsoTimestamp();
        s.playtimeSec = runTime;
        s.deaths = P.deaths;
        s.region = currentRegion;
        s.difficulty = cfg.difficulty;
        s.px = P.x; s.py = P.y; s.checkpointX = P.checkpointX; s.checkpointY = P.checkpointY;
        s.hp = P.hp; s.maxHp = P.maxHp; s.spirit = P.spirit; s.maxSpirit = P.maxSpirit;
        s.healsLeft = P.healsLeft; s.maxHeals = P.maxHeals; s.koku = P.koku; s.katanaLevel = P.katanaLevel;
        s.airDash = P.airDash; s.galeStep = P.galeStep; s.spiritSlash = P.spiritSlash; s.veilDive = P.veilDive;
        s.storyComplete = (endingChoice != 0 && bossesDefeated[5]); s.endingChosen = endingChoice;
        for (int i = 0; i < 6; ++i) {
            s.talismansUnlocked[i] = P.talismansUnlocked[i];
            s.talismansEquipped[i] = P.talismansEquipped[i];
            s.relics[i] = P.relics[i];
            s.bossesDefeated[i] = bossesDefeated[i];
            s.questStage[i] = questStage[i];
        }
        for (int i = 0; i < 12; ++i) { s.cutscenesSeen[i] = cutscenesSeen[i]; s.loreUnlocked[i] = loreUnlocked[i]; }
        for (int i = 0; i < 10; ++i) s.achievements[i] = achievements[i];
        for (int i = 0; i < 4; ++i) s.secretsBroken[i] = W.secretsBroken[i];
        return s;
    };

    auto triggerCutscene = [&](int id, bool fromArchive = false) {
        if (id < 0 || id >= static_cast<int>(cutscenes.size())) return;
        if (!fromArchive && cutscenesSeen[id]) return;
        if (!fromArchive) cutscenesSeen[id] = true;
        inCutscene = true; activeCutsceneId = id; csLineIdx = 0;
        csVisibleChars = 0; csCharTimer = 0.0f; csFromArchive = fromArchive;
        if (cutscenes[id].emotionalMusic) audio.setTracks(CLIP_MUS_EMOTIONAL, CLIP_AMB_WIND);
    };

    auto startCampaignSlot = [&](int slot, bool loadExisting, int diff) {
        activeSlot = slot; practiceMode = false;
        SaveSlotData s;
        bool ok = loadExisting && loadSlot(slot, s);
        if (!ok) {
            cfg.applyDifficultyDefaults(diff);
            cfg.save();
        } else {
            cfg.applyDifficultyDefaults(s.difficulty);
        }
        W.build(cfg.difficulty, cfg.frequentCheckpoints);
        projs.clear(); parts.clear(); ghosts.clear(); floatTexts.clear();
        P = Player{};
        if (ok) {
            runTime = s.playtimeSec; P.deaths = s.deaths;
            P.x = s.checkpointX; P.y = s.checkpointY; P.checkpointX = s.checkpointX; P.checkpointY = s.checkpointY;
            P.hp = s.maxHp; P.maxHp = s.maxHp; P.spirit = s.spirit; P.maxSpirit = s.maxSpirit;
            P.healsLeft = s.maxHeals; P.maxHeals = s.maxHeals; P.koku = s.koku; P.katanaLevel = s.katanaLevel;
            P.airDash = s.airDash; P.galeStep = s.galeStep; P.spiritSlash = s.spiritSlash; P.veilDive = s.veilDive;
            endingChoice = s.endingChosen;
            for (int i = 0; i < 6; ++i) {
                P.talismansUnlocked[i] = s.talismansUnlocked[i]; P.talismansEquipped[i] = s.talismansEquipped[i];
                P.relics[i] = s.relics[i]; bossesDefeated[i] = s.bossesDefeated[i];
                bossIntroPlayed[i] = s.bossesDefeated[i]; questStage[i] = s.questStage[i];
            }
            for (int i = 0; i < 12; ++i) { cutscenesSeen[i] = s.cutscenesSeen[i]; loreUnlocked[i] = s.loreUnlocked[i]; }
            for (int i = 0; i < 10; ++i) achievements[i] = s.achievements[i];
            for (int i = 0; i < 4; ++i) W.secretsBroken[i] = s.secretsBroken[i];
            if (W.secretsBroken[0]) W.fillRect(30, 35, 1, 4, TILE_EMPTY);
            if (W.secretsBroken[1]) W.fillRect(148, 13, 1, 5, TILE_EMPTY);
            if (W.secretsBroken[2]) W.fillRect(348, 13, 1, 5, TILE_EMPTY);
            for (auto& o : W.objects) {
                if (o.type == OBJ_TALISMAN && P.talismansUnlocked[o.id]) o.collected = true;
                if (o.type == OBJ_RELIC && P.relics[o.id]) o.collected = true;
            }
            for (auto& e : W.enemies) if (e.isBoss() && bossesDefeated[e.kind - BOSS_ONIGASHIRA]) e.alive = false;
        } else {
            runTime = 0;
            std::memset(bossesDefeated, 0, sizeof(bossesDefeated));
            std::memset(bossIntroPlayed, 0, sizeof(bossIntroPlayed));
            std::memset(cutscenesSeen, 0, sizeof(cutscenesSeen));
            std::memset(loreUnlocked, 0, sizeof(loreUnlocked));
            std::memset(questStage, 0, sizeof(questStage));
            std::memset(achievements, 0, sizeof(achievements));
            achievements[0] = true;
            endingChoice = 0;
            if (cfg.difficulty == DIFF_STORY) { P.maxHp = P.hp = 8; P.maxHeals = P.healsLeft = 5; }
            triggerCutscene(0, false);
        }
        for (int i = 0; i < 8; ++i) { P.scarfX[i] = P.x; P.scarfY[i] = P.y; }
        currentRegion = W.regionAtX(P.x);
        bannerTitle = REGIONS[currentRegion].name; bannerSub = REGIONS[currentRegion].subtitle; bannerTimer = 3.0f;
        activeBossIdx = -1; bossIntroTimer = 0; deathTimer = 0; victoryTimer = 0;
        fadeAlpha = 1.0f; fadeTarget = 0.0f;
        screen = SCR_PLAY;
    };

    auto startBossPractice = [&](int bossKind) {
        practiceMode = true; practiceBossKind = bossKind;
        W.build(cfg.difficulty, true);
        projs.clear(); parts.clear(); ghosts.clear(); floatTexts.clear();
        P = Player{};
        P.maxHp = P.hp = 7; P.maxHeals = P.healsLeft = 4; P.katanaLevel = 3;
        P.airDash = P.galeStep = P.spiritSlash = P.veilDive = true;
        int bi = bossKind - BOSS_ONIGASHIRA;
        static const float ARENA_X[6] = {72*32.0f, 120*32.0f, 166*32.0f, 212*32.0f, 258*32.0f, 376*32.0f};
        P.x = ARENA_X[bi]; P.y = 33 * TILE_SZ - 6; P.checkpointX = P.x; P.checkpointY = P.y;
        for (int i = 0; i < 8; ++i) { P.scarfX[i] = P.x; P.scarfY[i] = P.y; }
        for (auto& e : W.enemies) if (e.isBoss() && e.kind != bossKind) e.alive = false;
        bossIntroPlayed[bi] = true;
        inCutscene = false; activeBossIdx = -1;
        screen = SCR_PLAY;
    };

    auto damagePlayer = [&](int rawDmg, float knockX) {
        if (P.invuln > 0 || P.dashTimer > 0 || P.diveTimer > 0 || deathTimer > 0) return;
        if (P.deflectTimer > 0) {
            // PERFECT PARRY / DEFLECTION!
            P.deflectTimer = 0.0f;
            P.counterBuffTimer = 2.0f;
            P.spirit = std::min(P.maxSpirit, P.spirit + 20);
            achievements[1] = true;
            audio.play(CLIP_PARRY, 0.95f);
            hitstop = 0.075f;
            if (cfg.screenShake) { shakeTimer = 0.16f; shakeMag = 7.0f; }
            spawnParticles(P.x + P.w * 0.5f, P.y + 18, 22, {255, 225, 110, 250}, 280.0f);
            pushFloat(P.x, P.y - 18, "DEFLECT!", {255, 225, 110, 255});
            for (auto& e : W.enemies) {
                if (e.alive && std::fabs(e.x - P.x) < 110.0f && std::fabs(e.y - P.y) < 90.0f) {
                    e.stagger += 32;
                    if (e.stagger >= e.maxStagger) { e.stagger = 0; e.staggerTimer = 3.2f; e.state = 99; e.vx = 0; }
                }
            }
            return;
        }
        int dmg = std::max(1, (rawDmg * cfg.incomingDmgPct) / 100);
        P.hp -= dmg;
        P.invuln = P.talismansEquipped[4] ? 1.55f : 1.10f;
        P.flash = (cfg.flashIntensity == 0) ? 0.0f : (cfg.flashIntensity == 1 ? 0.12f : 0.25f);
        P.focusTimer = 0.0f;
        P.vx = knockX; P.vy = -300.0f;
        hitstop = 0.06f;
        if (cfg.screenShake) { shakeTimer = 0.22f; shakeMag = 8.5f; }
        audio.play(CLIP_HIT_FLESH, 0.9f);
        spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 16, {245, 95, 95, 230}, 250.0f, true);
        pushFloat(P.x, P.y - 12, "-" + std::to_string(dmg), {255, 100, 100, 255});

        if (P.talismansEquipped[5]) {
            spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 20, {180, 120, 255, 230}, 280.0f);
            for (auto& e : W.enemies) {
                if (e.alive && std::fabs(e.x - P.x) < 110.0f) { e.hp -= 14; e.flash = 0.15f; }
            }
        }
        if (P.hp <= 0) { P.hp = 0; P.deaths++; deathTimer = 1.6f; audio.play(CLIP_DEATH, 0.9f); }
    };

    auto respawnAtCheckpoint = [&]() {
        if (practiceMode) { startBossPractice(practiceBossKind); return; }
        P.hp = P.maxHp; P.healsLeft = P.maxHeals; P.spirit = std::max(33, P.spirit);
        P.x = P.checkpointX; P.y = P.checkpointY; P.vx = P.vy = 0;
        P.invuln = 0.9f; P.focusTimer = 0.0f;
        projs.clear(); activeBossIdx = -1; bossIntroTimer = 0.0f;
        for (auto& e : W.enemies) {
            if (!e.isBoss() || !bossesDefeated[e.kind - BOSS_ONIGASHIRA]) {
                e.alive = true; e.hp = e.maxHp; e.stagger = 0; e.staggerTimer = 0;
                e.x = e.spawnX * TILE_SZ; e.y = e.spawnY * TILE_SZ - (e.h - TILE_SZ);
                e.vx = e.vy = 0; e.state = 0; e.phase = 1; e.aiTimer = 0.7f;
            }
        }
        saveSlot(activeSlot, buildSaveSnapshot());
        fadeAlpha = 1.0f; fadeTarget = 0.0f;
    };

    uint64_t perfFreq = api.GetPerformanceFrequency ? api.GetPerformanceFrequency() : 1000ULL;
    uint64_t lastCounter = api.GetPerformanceCounter ? api.GetPerformanceCounter() : api.GetTicks();
    float accum = 0.0f;
    constexpr float FIXED_DT = 1.0f / 60.0f;
    float fpsSmooth = 60.0f, msSmooth = 16.6f;
    bool prevKeyState[512]{};
    int shotFrame = 0;

    while (running) {
        uint64_t nowCounter = api.GetPerformanceCounter ? api.GetPerformanceCounter() : api.GetTicks();
        float frameDt = static_cast<float>(nowCounter - lastCounter) / static_cast<float>(perfFreq);
        lastCounter = nowCounter;
        if (frameDt < 0.002f) frameDt = 0.002f;
        if (frameDt > 0.05f) frameDt = 0.05f;
        fpsSmooth = fpsSmooth * 0.92f + (1.0f / frameDt) * 0.08f;
        msSmooth = msSmooth * 0.92f + (frameDt * 1000.0f) * 0.08f;
        if (uiToastTimer > 0) uiToastTimer -= frameDt;
        fadeAlpha += (fadeTarget - fadeAlpha) * std::min(1.0f, frameDt * 5.0f);

        int lastSc = 0;
        bool mouseClick = false;
        float mouseLX = 0.0f, mouseLY = 0.0f;
        sdl::Event ev;
        while (api.PollEvent(&ev)) {
            if (ev.type == sdl::QUIT_EVT) running = false;
            else if (ev.type == sdl::KEYDOWN_EVT && ev.key.repeat == 0) lastSc = ev.key.keysym.scancode;
            else if (ev.type == sdl::MOUSEDOWN_EVT && ev.button.button == 1) {
                mouseClick = true;
                if (api.RenderWindowToLogical) api.RenderWindowToLogical(ren, ev.button.x, ev.button.y, &mouseLX, &mouseLY);
                else { mouseLX = static_cast<float>(ev.button.x); mouseLY = static_cast<float>(ev.button.y); }
            }
        }

        const uint8_t* ks = api.GetKeyboardState(nullptr);
        auto down = [&](int sc) { return (sc > 0 && sc < 512) ? (ks[sc] != 0) : false; };
        auto pressed = [&](int sc) { return (sc > 0 && sc < 512) ? (ks[sc] != 0 && !prevKeyState[sc]) : false; };
        auto actDown = [&](int a) {
            if (down(cfg.keys[a])) return true;
            if (a == ACT_LEFT && down(sdl::SC_LEFT)) return true;
            if (a == ACT_RIGHT && down(sdl::SC_RIGHT)) return true;
            if (a == ACT_UP && down(sdl::SC_UP)) return true;
            if (a == ACT_DOWN && down(sdl::SC_DOWN)) return true;
            if (a == ACT_DASH && (down(sdl::SC_LSHIFT) || down(sdl::SC_RSHIFT))) return true;
            return false;
        };
        auto actPressed = [&](int a) {
            if (pressed(cfg.keys[a])) return true;
            if (a == ACT_LEFT && pressed(sdl::SC_LEFT)) return true;
            if (a == ACT_RIGHT && pressed(sdl::SC_RIGHT)) return true;
            if (a == ACT_UP && pressed(sdl::SC_UP)) return true;
            if (a == ACT_DOWN && pressed(sdl::SC_DOWN)) return true;
            if (a == ACT_DASH && (pressed(sdl::SC_LSHIFT) || pressed(sdl::SC_RSHIFT))) return true;
            return false;
        };

        bool uiUp = pressed(sdl::SC_UP) || pressed(sdl::SC_W);
        bool uiDown = pressed(sdl::SC_DOWN) || pressed(sdl::SC_S);
        bool uiLeft = pressed(sdl::SC_LEFT) || pressed(sdl::SC_A);
        bool uiRight = pressed(sdl::SC_RIGHT) || pressed(sdl::SC_D);
        bool uiOk = pressed(cfg.keys[ACT_CONFIRM]) || pressed(sdl::SC_SPACE) || pressed(sdl::SC_RETURN);
        bool uiBack = pressed(cfg.keys[ACT_BACK]) || pressed(sdl::SC_ESCAPE) || pressed(sdl::SC_BACKSPACE);

        // Automated Screenshot Capture Mode (for real website media)
        if (!autoShotDir.empty()) {
            fadeAlpha = 0.0f; fadeTarget = 0.0f;
            shotFrame++;
            if (shotFrame == 6) saveRendererScreenshotPPM(api, ren, RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h, autoShotDir + "/shot_title.ppm");
            else if (shotFrame == 8) { startCampaignSlot(0, false, DIFF_NORMAL); fadeAlpha = 0.0f; inCutscene = false; }
            else if (shotFrame == 18) saveRendererScreenshotPPM(api, ren, RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h, autoShotDir + "/shot_village.ppm");
            else if (shotFrame == 20) { P.x = 76 * TILE_SZ; P.y = 33 * TILE_SZ - 6; camX = P.x - 500; inCutscene = false; bossIntroTimer = 0; }
            else if (shotFrame == 32) saveRendererScreenshotPPM(api, ren, RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h, autoShotDir + "/shot_boss1.ppm");
            else if (shotFrame == 34) { triggerCutscene(2, true); csVisibleChars = 48; }
            else if (shotFrame == 38) saveRendererScreenshotPPM(api, ren, RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h, autoShotDir + "/shot_cutscene.ppm");
            else if (shotFrame == 40) { inCutscene = false; P.x = 240 * TILE_SZ; P.y = 33 * TILE_SZ - 6; camX = P.x - 500; }
            else if (shotFrame == 52) saveRendererScreenshotPPM(api, ren, RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h, autoShotDir + "/shot_lanterns.ppm");
            else if (shotFrame == 54) { inCutscene = false; P.x = 384 * TILE_SZ; P.y = 33 * TILE_SZ - 6; camX = 372 * TILE_SZ; bossIntroTimer = 0; }
            else if (shotFrame == 66) { saveRendererScreenshotPPM(api, ren, RESOLUTIONS[cfg.resIdx].w, RESOLUTIONS[cfg.resIdx].h, autoShotDir + "/shot_palace.ppm"); running = false; }
        }

        // ====================================================================
        // MENU & OVERLAY INPUT
        // ====================================================================
        if (screen == SCR_TITLE) {
            if (uiUp) { menuCursor = (menuCursor + 8) % 9; audio.play(CLIP_INTERACT, 0.35f); }
            if (uiDown) { menuCursor = (menuCursor + 1) % 9; audio.play(CLIP_INTERACT, 0.35f); }
            if (mouseClick) {
                for (int i = 0; i < 9; ++i) {
                    float my = 325.0f + i * 38.0f;
                    if (mouseLX >= 420 && mouseLX <= 860 && mouseLY >= my - 6 && mouseLY <= my + 28) { menuCursor = i; uiOk = true; }
                }
            }
            if (uiOk) {
                audio.play(CLIP_INTERACT, 0.6f);
                if (menuCursor == 0) { screen = SCR_DIFF_SELECT; menuCursor = 1; }
                else if (menuCursor == 1) startCampaignSlot(0, true, cfg.difficulty);
                else if (menuCursor == 2) { screen = SCR_SAVES; confirmDelete = false; }
                else if (menuCursor == 3) { stagedCfg = cfg; returnScr = SCR_TITLE; screen = SCR_SETTINGS; settingsCursor = 0; }
                else if (menuCursor == 4) { returnScr = SCR_TITLE; screen = SCR_SAVE_MGMT; importConfirm = false; }
                else if (menuCursor == 5) { returnScr = SCR_TITLE; screen = SCR_ARCHIVE; archiveTab = 0; archiveCursor = 0; }
                else if (menuCursor == 6) { returnScr = SCR_TITLE; screen = SCR_PRACTICE; menuCursor = 0; }
                else if (menuCursor == 7) { returnScr = SCR_TITLE; screen = SCR_CREDITS; }
                else running = false;
            }
        } else if (screen == SCR_DIFF_SELECT) {
            if (uiUp) menuCursor = (menuCursor + 2) % 3;
            if (uiDown) menuCursor = (menuCursor + 1) % 3;
            if (uiOk) { audio.play(CLIP_INTERACT, 0.7f); startCampaignSlot(0, false, menuCursor); }
            if (uiBack) { screen = SCR_TITLE; menuCursor = 0; }
        } else if (screen == SCR_SAVES) {
            if (confirmDelete) {
                if (pressed(sdl::SC_Y) || uiOk) { deleteSlot(saveCursor); confirmDelete = false; uiToast = "SLOT DELETED"; uiToastTimer = 2.0f; }
                else if (pressed(sdl::SC_N) || uiBack) confirmDelete = false;
            } else {
                if (uiUp) saveCursor = (saveCursor + 2) % 3;
                if (uiDown) saveCursor = (saveCursor + 1) % 3;
                if (uiOk) startCampaignSlot(saveCursor, true, cfg.difficulty);
                if (pressed(sdl::SC_X) || pressed(sdl::SC_BACKSPACE)) confirmDelete = true;
                if (uiBack) screen = SCR_TITLE;
            }
        } else if (screen == SCR_SAVE_MGMT) {
            if (importConfirm) {
                if (pressed(sdl::SC_Y) || uiOk) {
                    saveSlot(saveCursor, importPreviewData);
                    importConfirm = false;
                    uiToast = "IMPORTED SAVE INTO SLOT " + std::to_string(saveCursor + 1) + " (BACKUP CREATED)";
                    uiToastTimer = 2.8f;
                    audio.play(CLIP_HEAL, 0.7f);
                } else if (pressed(sdl::SC_N) || uiBack) importConfirm = false;
            } else {
                if (uiLeft || uiRight) saveCursor = (saveCursor + (uiRight ? 1 : 2)) % 3;
                if (pressed(sdl::SC_E) || uiOk) {
                    SaveSlotData sd;
                    if (returnScr == SCR_PAUSE) sd = buildSaveSnapshot();
                    else if (!loadSlot(saveCursor, sd)) sd = buildSaveSnapshot();
                    std::string p = exportSavePortable(saveCursor, sd);
                    uiToast = p.empty() ? "EXPORT FAILED" : ("EXPORTED JSON: " + p);
                    uiToastTimer = 3.2f; audio.play(CLIP_INTERACT, 0.7f);
                }
                if (pressed(sdl::SC_I)) {
                    std::string p1 = getUserDataDir() + "/exports/kagetsuru_slot" + std::to_string(saveCursor + 1) + ".json";
                    std::string p2 = getUserDataDir() + "/kagetsuru_import.json";
                    if (previewImportPortable(p1, importPreviewData)) { importPreviewPath = p1; importConfirm = true; }
                    else if (previewImportPortable(p2, importPreviewData)) { importPreviewPath = p2; importConfirm = true; }
                    else { uiToast = "PLACE FILE AT " + p2 + " OR EXPORT FIRST"; uiToastTimer = 3.0f; }
                }
                if (uiBack) screen = returnScr;
            }
        } else if (screen == SCR_SETTINGS) {
            constexpr int SET_N = 32;
            if (uiUp) settingsCursor = (settingsCursor + SET_N - 1) % SET_N;
            if (uiDown) settingsCursor = (settingsCursor + 1) % SET_N;
            int d = (uiRight ? 1 : 0) - (uiLeft ? 1 : 0);
            if (d != 0 || uiOk) {
                int st = (d != 0) ? d : 1;
                switch (settingsCursor) {
                    case 0: stagedCfg.resIdx = (stagedCfg.resIdx + 6 + st) % 6; break;
                    case 1: stagedCfg.displayMode = (stagedCfg.displayMode + 3 + st) % 3; break;
                    case 2: stagedCfg.vsync = !stagedCfg.vsync; break;
                    case 3: { int o[4]={30,60,120,0}, k=1; for(int i=0;i<4;++i) if(o[i]==stagedCfg.fpsLimit) k=i; stagedCfg.fpsLimit=o[(k+4+st)%4]; break; }
                    case 4: stagedCfg.showFps = !stagedCfg.showFps; break;
                    case 5: stagedCfg.applyPreset((stagedCfg.preset + 4 + st) % 4); break;
                    case 6: stagedCfg.textureQuality = (stagedCfg.textureQuality + 4 + st) % 4; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 7: stagedCfg.spriteFiltering = (stagedCfg.spriteFiltering + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 8: stagedCfg.bgDetail = (stagedCfg.bgDetail + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 9: stagedCfg.animQuality = (stagedCfg.animQuality + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 10: stagedCfg.particleDensity = (stagedCfg.particleDensity + 4 + st) % 4; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 11: stagedCfg.lightingQuality = (stagedCfg.lightingQuality + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 12: stagedCfg.shadowQuality = (stagedCfg.shadowQuality + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 13: stagedCfg.glowQuality = (stagedCfg.glowQuality + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 14: stagedCfg.parallaxQuality = (stagedCfg.parallaxQuality + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 15: stagedCfg.fogQuality = (stagedCfg.fogQuality + 3 + st) % 3; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 16: stagedCfg.postProcess = !stagedCfg.postProcess; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 17: stagedCfg.antiAlias = !stagedCfg.antiAlias; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 18: stagedCfg.screenShake = !stagedCfg.screenShake; stagedCfg.preset = PRESET_CUSTOM; break;
                    case 19: stagedCfg.masterVol = std::max(0, std::min(100, stagedCfg.masterVol + st * 5)); audio.syncVolumes(stagedCfg); break;
                    case 20: stagedCfg.musicVol = std::max(0, std::min(100, stagedCfg.musicVol + st * 5)); audio.syncVolumes(stagedCfg); break;
                    case 21: stagedCfg.sfxVol = std::max(0, std::min(100, stagedCfg.sfxVol + st * 5)); audio.syncVolumes(stagedCfg); break;
                    case 22: stagedCfg.ambVol = std::max(0, std::min(100, stagedCfg.ambVol + st * 5)); audio.syncVolumes(stagedCfg); break;
                    case 23: stagedCfg.dialogVol = std::max(0, std::min(100, stagedCfg.dialogVol + st * 5)); audio.syncVolumes(stagedCfg); break;
                    case 24: stagedCfg.applyDifficultyDefaults((stagedCfg.difficulty + 3 + st) % 3); break;
                    case 25: { int o[4]={50,75,100,125}, k=2; for(int i=0;i<4;++i) if(o[i]==stagedCfg.incomingDmgPct) k=i; stagedCfg.incomingDmgPct=o[(k+4+st)%4]; break; }
                    case 26: stagedCfg.enemyAggro = (stagedCfg.enemyAggro + 3 + st) % 3; break;
                    case 27: stagedCfg.generousHealing = !stagedCfg.generousHealing; break;
                    case 28: stagedCfg.flashIntensity = (stagedCfg.flashIntensity + 3 + st) % 3; break;
                    case 29: stagedCfg.timingAssist = !stagedCfg.timingAssist; break;
                    case 30: if (uiOk) { screen = SCR_CONTROLS; controlsCursor = 0; waitingRemap = false; } break;
                    case 31: if (uiOk) {
                        cfg = stagedCfg; cfg.save();
                        applyWindowSettings(api, win, ren, cfg, assets); audio.syncVolumes(cfg);
                        uiToast = "SETTINGS APPLIED & SAVED"; uiToastTimer = 2.0f; screen = returnScr;
                    } break;
                }
            }
            if (pressed(sdl::SC_O)) {
                stagedCfg.applyPreset(fpsSmooth < 34.0f ? PRESET_LOW : PRESET_MED);
                stagedCfg.fpsLimit = 60; stagedCfg.vsync = true;
                uiToast = "AUTO-OPTIMIZED FOR INTEGRATED GPU"; uiToastTimer = 2.4f;
            }
            if (uiBack) { audio.syncVolumes(cfg); screen = returnScr; }
        } else if (screen == SCR_CONTROLS) {
            if (waitingRemap) {
                if (lastSc != 0) {
                    if (lastSc == sdl::SC_ESCAPE) waitingRemap = false;
                    else {
                        int conf = -1;
                        for (int i = 0; i < ACT_COUNT; ++i) if (i != controlsCursor && cfg.keys[i] == lastSc) conf = i;
                        if (conf >= 0) { uiToast = std::string("CONFLICT WITH ") + ACTION_NAMES[conf]; uiToastTimer = 2.2f; audio.play(CLIP_HIT_ARMOR, 0.7f); }
                        else { cfg.keys[controlsCursor] = lastSc; cfg.save(); uiToast = "KEY BOUND!"; uiToastTimer = 1.6f; audio.play(CLIP_INTERACT, 0.6f); }
                        waitingRemap = false;
                    }
                }
            } else {
                if (uiUp) controlsCursor = (controlsCursor + ACT_COUNT - 1) % ACT_COUNT;
                if (uiDown) controlsCursor = (controlsCursor + 1) % ACT_COUNT;
                if (uiOk) waitingRemap = true;
                if (pressed(sdl::SC_R)) { cfg.resetKeys(); cfg.save(); uiToast = "CONTROLS RESET"; uiToastTimer = 1.8f; }
                if (uiBack) screen = SCR_SETTINGS;
            }
        } else if (screen == SCR_ARCHIVE) {
            if (uiLeft) { archiveTab = (archiveTab + 2) % 3; archiveCursor = 0; }
            if (uiRight) { archiveTab = (archiveTab + 1) % 3; archiveCursor = 0; }
            int maxR = (archiveTab == 2) ? 10 : 12;
            if (uiUp) archiveCursor = (archiveCursor + maxR - 1) % maxR;
            if (uiDown) archiveCursor = (archiveCursor + 1) % maxR;
            if (uiOk && archiveTab == 0) { triggerCutscene(archiveCursor, true); screen = SCR_PLAY; }
            if (uiBack) screen = returnScr;
        } else if (screen == SCR_PRACTICE) {
            if (uiUp) menuCursor = (menuCursor + 5) % 6;
            if (uiDown) menuCursor = (menuCursor + 1) % 6;
            if (uiOk) startBossPractice(BOSS_ONIGASHIRA + menuCursor);
            if (uiBack) screen = SCR_TITLE;
        } else if (screen == SCR_CREDITS) {
            if (uiBack || uiOk) screen = SCR_TITLE;
        } else if (screen == SCR_PAUSE) {
            if (uiUp) menuCursor = (menuCursor + 7) % 8;
            if (uiDown) menuCursor = (menuCursor + 1) % 8;
            if (uiOk) {
                if (menuCursor == 0) screen = SCR_PLAY;
                else if (menuCursor == 1) screen = SCR_INVENTORY;
                else if (menuCursor == 2) screen = SCR_MAP;
                else if (menuCursor == 3) screen = SCR_QUESTS;
                else if (menuCursor == 4) { returnScr = SCR_PAUSE; screen = SCR_ARCHIVE; archiveTab = 0; archiveCursor = 0; }
                else if (menuCursor == 5) { stagedCfg = cfg; returnScr = SCR_PAUSE; screen = SCR_SETTINGS; settingsCursor = 0; }
                else if (menuCursor == 6) { returnScr = SCR_PAUSE; screen = SCR_SAVE_MGMT; importConfirm = false; }
                else { if (!practiceMode) saveSlot(activeSlot, buildSaveSnapshot()); screen = SCR_TITLE; menuCursor = 0; }
            }
            if (uiBack) screen = SCR_PLAY;
        } else if (screen == SCR_INVENTORY) {
            if (pressed(sdl::SC_1)) P.talismansEquipped[0] = !P.talismansEquipped[0];
            if (pressed(sdl::SC_2) && P.talismansUnlocked[1]) P.talismansEquipped[1] = !P.talismansEquipped[1];
            if (pressed(sdl::SC_3) && P.talismansUnlocked[2]) P.talismansEquipped[2] = !P.talismansEquipped[2];
            if (pressed(sdl::SC_4) && P.talismansUnlocked[3]) P.talismansEquipped[3] = !P.talismansEquipped[3];
            if (pressed(sdl::SC_5) && P.talismansUnlocked[4]) P.talismansEquipped[4] = !P.talismansEquipped[4];
            if (pressed(sdl::SC_6) && P.talismansUnlocked[5]) P.talismansEquipped[5] = !P.talismansEquipped[5];
            if (uiBack || actPressed(ACT_INVENTORY)) screen = SCR_PLAY;
        } else if (screen == SCR_MAP || screen == SCR_QUESTS) {
            if (uiBack || actPressed(ACT_MAP)) screen = SCR_PLAY;
        } else if (screen == SCR_ENDING_CHOICE) {
            if (pressed(sdl::SC_1) || uiLeft) endingChoice = 1;
            if (pressed(sdl::SC_2) || uiRight) endingChoice = 2;
            if (uiOk) {
                achievements[9] = true;
                if (!practiceMode) saveSlot(activeSlot, buildSaveSnapshot());
                triggerCutscene(11, false);
                victoryTimer = 0.4f;
                screen = SCR_PLAY;
            }
        } else if (screen == SCR_VICTORY) {
            if (uiOk || pressed(sdl::SC_R)) startCampaignSlot(activeSlot, false, cfg.difficulty);
            if (uiBack) screen = SCR_TITLE;
        } else if (screen == SCR_PLAY) {
            if (inCutscene) {
                const auto& cs = cutscenes[activeCutsceneId];
                const auto& ln = cs.lines[csLineIdx];
                size_t len = std::strlen(ln.text);
                if (pressed(sdl::SC_ESCAPE)) {
                    inCutscene = false;
                    if (csFromArchive) screen = SCR_ARCHIVE;
                } else if (uiOk || actPressed(ACT_INTERACT)) {
                    if (csVisibleChars < len) csVisibleChars = len;
                    else if (csLineIdx + 1 < static_cast<int>(cs.lines.size())) {
                        csLineIdx++; csVisibleChars = 0; csCharTimer = 0.0f;
                    } else {
                        inCutscene = false;
                        if (csFromArchive) screen = SCR_ARCHIVE;
                        else if (activeCutsceneId == 11) screen = SCR_VICTORY;
                    }
                }
            } else {
                if (actPressed(ACT_PAUSE)) { screen = SCR_PAUSE; menuCursor = 0; }
                else if (actPressed(ACT_INVENTORY)) screen = SCR_INVENTORY;
                else if (actPressed(ACT_MAP)) screen = SCR_MAP;
            }
        }

        // ====================================================================
        // SIMULATION
        // ====================================================================
        accum += frameDt;
        while (accum >= FIXED_DT) {
            accum -= FIXED_DT;
            float dt = FIXED_DT;

            for (auto& w : weather) {
                w.phase += dt * 1.6f;
                w.x += (w.vx + std::sin(w.phase) * 16.0f) * dt;
                w.y += w.vy * dt;
                if (w.y >= MAP_H * TILE_SZ) w.y = 0;
                if (w.x < 0) w.x = MAP_W * TILE_SZ;
                if (w.x >= MAP_W * TILE_SZ) w.x = 0;
            }

            if (screen != SCR_PLAY) continue;

            if (inCutscene) {
                const auto& ln = cutscenes[activeCutsceneId].lines[csLineIdx];
                size_t len = std::strlen(ln.text);
                if (csVisibleChars < len) {
                    csCharTimer += dt;
                    if (csCharTimer >= 0.025f) {
                        csCharTimer = 0.0f; csVisibleChars++;
                        if (csVisibleChars % 3 == 0 && ln.portraitId >= 0) audio.play(CLIP_DIALOG_TICK, 0.4f);
                    }
                }
                continue;
            }

            if (bannerTimer > 0) bannerTimer -= dt;
            if (loreTimer > 0) loreTimer -= dt;
            if (shakeTimer > 0) shakeTimer -= dt;
            if (bossIntroTimer > 0) bossIntroTimer -= dt;
            if (hitstop > 0) { hitstop -= dt; continue; }

            if (victoryTimer > 0 && !inCutscene) {
                victoryTimer -= dt;
                if (victoryTimer <= 0) screen = SCR_VICTORY;
            }
            if (deathTimer > 0) {
                deathTimer -= dt;
                if (deathTimer <= 0) respawnAtCheckpoint();
                continue;
            }

            runTime += dt; P.animTime += dt;

            int newReg = W.regionAtX(P.x);
            if (newReg != currentRegion) {
                currentRegion = newReg;
                bannerTitle = REGIONS[newReg].name; bannerSub = REGIONS[newReg].subtitle; bannerTimer = 3.2f;
                if (newReg == 1 && !cutscenesSeen[2]) triggerCutscene(2);
                else if (newReg == 2 && !cutscenesSeen[1]) triggerCutscene(1);
                else if (newReg == 3 && !cutscenesSeen[4]) triggerCutscene(4);
                else if (newReg == 4 && !cutscenesSeen[3]) triggerCutscene(3);
                else if (newReg == 5 && !cutscenesSeen[7]) triggerCutscene(7);
                else if (newReg == 6 && !cutscenesSeen[9]) triggerCutscene(9);
                else if (newReg == 7 && !cutscenesSeen[8]) triggerCutscene(8);
            }

            // Boss Arena Trigger
            activeBossIdx = -1;
            bool nearCombat = false;
            static const float ARENA_BOUNDS[6][2] = {
                {70*32.0f, 88*32.0f}, {118*32.0f, 134*32.0f}, {164*32.0f, 180*32.0f},
                {210*32.0f, 226*32.0f}, {256*32.0f, 272*32.0f}, {371*32.0f, 412*32.0f}
            };
            for (int i = 0; i < static_cast<int>(W.enemies.size()); ++i) {
                Enemy& e = W.enemies[i];
                if (!e.alive) continue;
                if (e.isBoss()) {
                    int bi = e.kind - BOSS_ONIGASHIRA;
                    if (P.x > ARENA_BOUNDS[bi][0] && P.x < ARENA_BOUNDS[bi][1] && P.y > 16 * TILE_SZ) {
                        activeBossIdx = i;
                        if (!bossIntroPlayed[bi]) {
                            bossIntroPlayed[bi] = true;
                            bossIntroTimer = 1.6f; introBossKind = e.kind;
                            audio.play(CLIP_BOSS_ROAR, 0.9f);
                            if (cfg.screenShake) { shakeTimer = 0.6f; shakeMag = 10.0f; }
                            if (bi == 4 && !cutscenesSeen[6]) triggerCutscene(6);
                            else if (bi == 5 && !cutscenesSeen[10]) triggerCutscene(10);
                        }
                    }
                } else if (std::fabs(P.x - e.x) < 340.0f) nearCombat = true;
            }
            bool bossLocked = (activeBossIdx >= 0);

            int ambClip = (currentRegion == 2 || currentRegion == 5) ? CLIP_AMB_SHRINE :
                          (currentRegion >= 7) ? CLIP_AMB_VEIL : CLIP_AMB_WIND;
            int musClip = bossLocked ? CLIP_MUS_BOSS : (nearCombat ? CLIP_MUS_COMBAT : CLIP_MUS_EXPLORE);
            audio.setTracks(musClip, ambClip);

            if (bossIntroTimer > 0) {
                const Enemy& b = W.enemies[activeBossIdx];
                camX += ((b.x - BASE_W * 0.5f) - camX) * 0.1f;
                camY += ((b.y - BASE_H * 0.55f) - camY) * 0.1f;
                continue;
            }

            if (P.invuln > 0) P.invuln -= dt;
            if (P.flash > 0) P.flash -= dt;
            if (P.dashCD > 0) P.dashCD -= dt;
            if (P.attackCD > 0) P.attackCD -= dt;
            if (P.attackTimer > 0) P.attackTimer -= dt;
            if (P.comboWindow > 0) P.comboWindow -= dt;
            if (P.deflectTimer > 0) P.deflectTimer -= dt;
            if (P.deflectCD > 0) P.deflectCD -= dt;
            if (P.counterBuffTimer > 0) P.counterBuffTimer -= dt;
            if (P.landTimer > 0) P.landTimer -= dt;
            if (P.wallJumpTimer > 0) P.wallJumpTimer -= dt;
            if (P.spellTimer > 0) P.spellTimer -= dt;

            // Interactions (Hokora Shrine, NPCs, Lore Steles, Talismans, Relics, Forges)
            if (actPressed(ACT_INTERACT)) {
                for (auto& obj : W.objects) {
                    float ox = obj.tx * TILE_SZ + 16.0f, oy = obj.ty * TILE_SZ + 16.0f;
                    float dx = (P.x + P.w * 0.5f) - ox, dy = (P.y + P.h * 0.5f) - oy;
                    if (dx * dx + dy * dy < 60.0f * 60.0f) {
                        if (obj.type == OBJ_HOKORA) {
                            P.hp = P.maxHp; P.healsLeft = P.maxHeals;
                            P.checkpointX = obj.tx * TILE_SZ + 4; P.checkpointY = obj.ty * TILE_SZ - 6;
                            if (!practiceMode) saveSlot(activeSlot, buildSaveSnapshot());
                            audio.play(CLIP_HEAL, 0.75f);
                            spawnParticles(ox, oy, 22, {255, 225, 140, 230}, 130.0f);
                            loreText = "HOKORA BLESSING: HEALTH & HEALS RESTORED - PROGRESS SAVED"; loreTimer = 2.8f;
                        } else if (obj.type == OBJ_STELE) {
                            loreUnlocked[obj.id] = true;
                            audio.play(CLIP_INTERACT, 0.7f);
                            loreText = std::string(LORE_ENTRIES[obj.id].title) + ": " + LORE_ENTRIES[obj.id].body;
                            loreTimer = 4.6f;
                        } else if (obj.type == OBJ_TALISMAN && !obj.collected) {
                            obj.collected = true; P.talismansUnlocked[obj.id] = true; P.talismansEquipped[obj.id] = true;
                            audio.play(CLIP_VICTORY, 0.8f);
                            loreText = std::string("TALISMAN ACQUIRED: ") + TALISMANS[obj.id].name; loreTimer = 3.8f;
                        } else if (obj.type == OBJ_RELIC && !obj.collected) {
                            obj.collected = true; P.relics[obj.id] = true; P.koku += 150;
                            if (obj.id == 4) { questStage[1] = 2; P.maxHeals++; P.healsLeft = P.maxHeals; achievements[8] = true; }
                            if (obj.id == 3) { questStage[3] = 2; P.koku += 180; achievements[8] = true; }
                            if (obj.id == 5) { questStage[5] = 2; loreUnlocked[10] = true; achievements[8] = true; }
                            audio.play(CLIP_VICTORY, 0.8f);
                            loreText = "ANCIENT RELIC RECOVERED! +150 KOKU"; loreTimer = 3.6f;
                        } else if (obj.type == OBJ_FORGE && !obj.collected) {
                            obj.collected = true;
                            P.katanaLevel = std::min(4, P.katanaLevel + 1);
                            if (obj.id == 1) { P.maxHp++; P.hp = P.maxHp; }
                            audio.play(CLIP_PARRY, 0.9f);
                            loreText = "HOSHIKIRI REFORGED! KATANA LV." + std::to_string(P.katanaLevel); loreTimer = 4.0f;
                        } else if (obj.type == OBJ_NPC) {
                            audio.play(CLIP_INTERACT, 0.7f);
                            if (obj.id == 0) { questStage[0] = std::max(questStage[0], 1); loreText = "HOTARU: RECOVER THE LOST NAMES FROM THE WARDENS."; }
                            else if (obj.id == 1) { questStage[1] = std::max(questStage[1], 1); loreText = "TADASHI: IF YOU CROSS THE BLOOD-MOON FIELD, FIND MY BROTHER'S SASH."; }
                            else if (obj.id == 2) { questStage[2] = std::max(questStage[2], 1); triggerCutscene(5); loreText = "MIKO REN: CLEANSE THE SUNKEN SHRINE..."; }
                            else { questStage[4] = std::max(questStage[4], 1); loreText = "HERMIT: FREE YUKI-NO-KENSHI AT THE PASS."; }
                            loreTimer = 4.0f;
                        }
                    }
                }
            }

            bool kLeft = actDown(ACT_LEFT), kRight = actDown(ACT_RIGHT);
            bool kUp = actDown(ACT_UP), kDown = actDown(ACT_DOWN);
            bool kJump = actDown(ACT_JUMP);

            // Healing (Flask + Spirit Focus)
            if (actPressed(ACT_HEAL) && P.hp < P.maxHp && (P.healsLeft > 0 || P.spirit >= 30 || cfg.generousHealing)) {
                if (P.healsLeft > 0) P.healsLeft--;
                else if (P.spirit >= 30) P.spirit -= 30;
                else if (cfg.generousHealing) P.spirit = std::max(0, P.spirit - 15);
                P.hp = std::min(P.maxHp, P.hp + 1);
                audio.play(CLIP_HEAL, 0.85f);
                spawnParticles(P.x + P.w * 0.5f, P.y + P.h * 0.5f, 22, {130, 235, 255, 240}, 180.0f);
                pushFloat(P.x, P.y - 16, "+1 HP", {130, 245, 255, 255});
            }

            // Deflection / Parry stance
            if (actPressed(ACT_DEFLECT) && P.deflectCD <= 0 && P.dashTimer <= 0) {
                P.deflectTimer = (cfg.timingAssist || P.talismansEquipped[3]) ? 0.34f : 0.22f;
                P.deflectCD = 0.45f;
                audio.play(CLIP_KATANA1, 0.45f);
            }

            int moveDir = (kRight ? 1 : 0) - (kLeft ? 1 : 0);
            if (moveDir != 0 && P.dashTimer <= 0 && P.dashAnticTimer <= 0) P.dir = moveDir;
            if (P.grounded) { P.coyote = 0.11f; P.airDashed = false; } else if (P.coyote > 0) P.coyote -= dt;
            if (actPressed(ACT_JUMP)) P.jumpBuf = 0.12f; else if (P.jumpBuf > 0) P.jumpBuf -= dt;

            // Dash / Air Dash
            if (actPressed(ACT_DASH) && P.dashCD <= 0 && (P.grounded || (P.airDash && !P.airDashed))) {
                P.dashAnticTimer = (cfg.animQuality >= 1) ? 0.03f : 0.0f;
                P.dashTimer = 0.16f;
                P.dashCD = P.galeStep ? 0.36f : 0.52f;
                if (!P.grounded) P.airDashed = true;
                audio.play(CLIP_DASH, 0.75f);
            }

            // Spirit Techniques (Wave / Veil Dive / Quick Gale Whirl)
            if ((actPressed(ACT_SPIRIT) || actPressed(ACT_QUICK)) && P.spirit >= 28 && P.dashTimer <= 0 && P.diveTimer <= 0) {
                bool isQuick = actPressed(ACT_QUICK);
                P.spirit -= 28;
                int sdmg = (P.talismansEquipped[2] ? 36 : 24) + (P.katanaLevel - 1) * 5;
                P.spellTimer = 0.22f;
                if (!P.grounded && kDown && P.veilDive) {
                    P.diveTimer = 0.55f; P.vx = 0; P.vy = 880.0f; P.invuln = 0.48f;
                    audio.play(CLIP_SPIRIT, 0.85f);
                } else if (isQuick) {
                    Projectile gw; gw.fromPlayer = true; gw.kind = 7;
                    gw.x = P.x - 42; gw.y = P.y - 24; gw.w = 108; gw.h = 72;
                    gw.damage = sdmg + 8; gw.pierce = true; gw.life = 0.25f;
                    projs.push_back(gw);
                    audio.play(CLIP_CHARGED, 0.85f);
                } else {
                    Projectile sp; sp.fromPlayer = true; sp.kind = 0;
                    sp.x = P.x + (P.dir > 0 ? P.w : -28); sp.y = P.y + 8; sp.w = 30; sp.h = 18;
                    sp.vx = P.dir * 660.0f; sp.damage = sdmg; sp.pierce = true; sp.life = 1.25f;
                    projs.push_back(sp);
                    audio.play(CLIP_SPIRIT, 0.85f);
                }
            }

            if (P.dashAnticTimer > 0) { P.dashAnticTimer -= dt; P.vx = 0; P.vy = 0; }
            else if (P.dashTimer > 0) {
                P.dashTimer -= dt; P.vx = P.dir * 710.0f; P.vy = 0;
                if (static_cast<int>(P.dashTimer * 100) % 2 == 0) {
                    int r=0, c=0; Renderer2D::kageCell(P, r, c);
                    ghosts.push_back({P.x, P.y, 0.18f, P.dir, r, c});
                }
            } else if (P.diveTimer > 0) {
                P.diveTimer -= dt; P.vx = 0; P.vy = 880.0f;
            } else {
                float tvx = moveDir * 295.0f;
                float acc = P.grounded ? 2700.0f : 1850.0f;
                if (P.vx < tvx) P.vx = std::min(tvx, P.vx + acc * dt);
                else if (P.vx > tvx) P.vx = std::max(tvx, P.vx - acc * dt);
                if (P.grounded && std::fabs(P.vx) > 60.0f) {
                    P.footstepDist += std::fabs(P.vx) * dt;
                    if (P.footstepDist >= 72.0f) { P.footstepDist = 0; audio.play(CLIP_FOOTSTEP, 0.35f); }
                }
                P.vy += 1550.0f * dt;
                if (P.wallDir != 0 && !P.grounded && P.vy > 125.0f && ((P.wallDir < 0 && kLeft) || (P.wallDir > 0 && kRight))) P.vy = 125.0f;
                if (P.vy > 830.0f) P.vy = 830.0f;

                if (P.jumpBuf > 0) {
                    if (P.coyote > 0) {
                        P.vy = -615.0f; P.grounded = false; P.coyote = 0; P.jumpBuf = 0;
                        audio.play(CLIP_JUMP, 0.6f);
                    } else if (P.wallDir != 0) {
                        P.vy = -585.0f; P.vx = -P.wallDir * 375.0f; P.dir = -P.wallDir;
                        P.jumpBuf = 0; P.airDashed = false; P.wallJumpTimer = 0.16f;
                        audio.play(CLIP_JUMP, 0.65f);
                    }
                }
                if (!kJump && P.vy < -220.0f) P.vy *= 0.68f;
            }

            // Katana 3-Hit Combo + Charged Strike
            if (actDown(ACT_ATTACK)) P.chargeHold += dt;
            else {
                if (P.chargeHold >= 0.45f && P.attackCD <= 0 && P.dashTimer <= 0) {
                    P.chargedStrike = true; P.attackTimer = 0.18f; P.attackCD = 0.28f; P.hitThisSwing = false;
                    P.attackDir = kUp ? 1 : ((!P.grounded && kDown) ? 2 : 0);
                    audio.play(CLIP_CHARGED, 0.9f);
                }
                P.chargeHold = 0.0f;
            }
            float atkCool = P.talismansEquipped[1] ? 0.16f : 0.25f;
            if (actPressed(ACT_ATTACK) && P.attackCD <= 0 && P.dashTimer <= 0 && P.diveTimer <= 0) {
                P.chargedStrike = false; P.attackTimer = 0.15f; P.attackCD = atkCool; P.hitThisSwing = false;
                P.attackDir = kUp ? 1 : ((!P.grounded && kDown) ? 2 : 0);
                P.comboStep = (P.comboWindow > 0) ? (P.comboStep + 1) % 3 : 0;
                P.comboWindow = 0.48f;
                audio.play(CLIP_KATANA1 + P.comboStep, 0.72f);
            }

            // Collisions X/Y
            P.x += P.vx * dt; P.wallDir = 0;
            {
                int ty0 = static_cast<int>(P.y + 2) / TILE_SZ, ty1 = static_cast<int>(P.y + P.h - 2) / TILE_SZ;
                if (P.vx > 0) {
                    int tx = static_cast<int>(P.x + P.w) / TILE_SZ;
                    for (int ty = ty0; ty <= ty1; ++ty) if (W.isSolid(W.getTile(tx, ty), bossLocked)) { P.x = tx * TILE_SZ - P.w - 0.01f; P.vx = 0; P.wallDir = 1; break; }
                } else if (P.vx < 0) {
                    int tx = static_cast<int>(P.x) / TILE_SZ;
                    for (int ty = ty0; ty <= ty1; ++ty) if (W.isSolid(W.getTile(tx, ty), bossLocked)) { P.x = (tx + 1) * TILE_SZ + 0.01f; P.vx = 0; P.wallDir = -1; break; }
                }
            }
            float prevB = P.y + P.h; P.y += P.vy * dt; bool wasG = P.grounded; P.grounded = false;
            {
                int tx0 = static_cast<int>(P.x + 2) / TILE_SZ, tx1 = static_cast<int>(P.x + P.w - 2) / TILE_SZ;
                if (P.vy >= 0) {
                    int ty = static_cast<int>(P.y + P.h) / TILE_SZ;
                    for (int tx = tx0; tx <= tx1; ++tx) {
                        uint8_t t = W.getTile(tx, ty);
                        if (W.isSolid(t, bossLocked) || ((t == TILE_PLAT || t == TILE_BOUNCE) && prevB <= ty * TILE_SZ + 7.0f && !kDown)) {
                            P.y = ty * TILE_SZ - P.h;
                            if (t == TILE_BOUNCE) { P.vy = -780.0f; P.airDashed = false; audio.play(CLIP_JUMP, 0.8f); }
                            else {
                                if (!wasG && P.diveTimer > 0) {
                                    P.diveTimer = 0; audio.play(CLIP_BOSS_IMPACT, 0.8f);
                                    for (auto& e : W.enemies) if (e.alive && std::fabs(e.x - P.x) < 150.0f && std::fabs(e.y - P.y) < 95.0f) { e.hp -= 38; e.stagger += 25; e.flash = 0.2f; }
                                } else if (!wasG && P.vy > 280.0f) { P.landTimer = 0.1f; audio.play(CLIP_LAND, 0.5f); }
                                P.vy = 0; P.grounded = true;
                            }
                            break;
                        }
                    }
                } else if (P.vy < 0) {
                    int ty = static_cast<int>(P.y) / TILE_SZ;
                    for (int tx = tx0; tx <= tx1; ++tx) if (W.isSolid(W.getTile(tx, ty), bossLocked)) { P.y = (ty + 1) * TILE_SZ + 0.01f; P.vy = 0; break; }
                }
            }

            // Spikes
            {
                int tx0 = static_cast<int>(P.x + 3) / TILE_SZ, tx1 = static_cast<int>(P.x + P.w - 3) / TILE_SZ;
                int ty0 = static_cast<int>(P.y + 4) / TILE_SZ, ty1 = static_cast<int>(P.y + P.h - 1) / TILE_SZ;
                for (int ty = ty0; ty <= ty1; ++ty) for (int tx = tx0; tx <= tx1; ++tx) if (W.getTile(tx, ty) == TILE_SPIKE) { damagePlayer(1, -P.dir * 220.0f); P.vy = -440.0f; }
            }

            // Katana Hitbox & Breakable Secret Walls
            if (P.attackTimer > 0 && !P.hitThisSwing) {
                float reach = P.talismansEquipped[3] ? 70.0f : 54.0f;
                if (P.comboStep == 2 || P.chargedStrike) reach += 12.0f;
                float hx = (P.attackDir == 0) ? ((P.dir > 0) ? P.x + P.w * 0.5f : P.x + P.w * 0.5f - reach) : (P.x - 16);
                float hy = (P.attackDir == 0) ? (P.y - 2) : (P.attackDir == 1 ? P.y - reach + 8 : P.y + P.h - 8);
                float hw = (P.attackDir == 0) ? reach : (P.w + 32), hh = (P.attackDir == 0) ? 42.0f : reach;

                int bx0 = static_cast<int>(hx) / TILE_SZ, bx1 = static_cast<int>(hx + hw) / TILE_SZ;
                int by0 = static_cast<int>(hy) / TILE_SZ, by1 = static_cast<int>(hy + hh) / TILE_SZ;
                for (int ty = by0; ty <= by1; ++ty) {
                    for (int tx = bx0; tx <= bx1; ++tx) {
                        if (W.getTile(tx, ty) == TILE_SECRET) {
                            P.hitThisSwing = true; achievements[7] = true;
                            if (tx == 30) { W.fillRect(30, 35, 1, 4, TILE_EMPTY); W.secretsBroken[0] = true; }
                            else if (tx == 148) { W.fillRect(148, 13, 1, 5, TILE_EMPTY); W.secretsBroken[1] = true; }
                            else if (tx == 348) { W.fillRect(348, 13, 1, 5, TILE_EMPTY); W.secretsBroken[2] = true; }
                            audio.play(CLIP_BOSS_IMPACT, 0.7f);
                            loreText = "HIDDEN PASSAGE UNSEALED!"; loreTimer = 2.6f;
                        }
                    }
                }
                if (P.attackDir == 2) {
                    bool spk = false;
                    for (int ty = by0; ty <= by1; ++ty) for (int tx = bx0; tx <= bx1; ++tx) if (W.getTile(tx, ty) == TILE_SPIKE) spk = true;
                    if (spk) { P.hitThisSwing = true; P.vy = -530.0f; P.airDashed = false; audio.play(CLIP_HIT_ARMOR, 0.7f); }
                }

                int baseDmg = 12 + (P.katanaLevel - 1) * 5;
                if (P.comboStep == 2) baseDmg = (baseDmg * 135) / 100;
                if (P.chargedStrike) baseDmg *= 2;
                if (P.counterBuffTimer > 0) { baseDmg = (baseDmg * 160) / 100; P.counterBuffTimer = 0.0f; }

                for (auto& e : W.enemies) {
                    if (!e.alive) continue;
                    if (aabb(hx, hy, hw, hh, e.x, e.y, e.w, e.h)) {
                        P.hitThisSwing = true;
                        bool exec = (e.staggerTimer > 0);
                        int dmg = exec ? (baseDmg * 2) : baseDmg;
                        e.hp -= dmg; e.flash = 0.15f;
                        if (exec) {
                            e.staggerTimer = 0; e.stagger = 0; hitstop = 0.08f;
                            audio.play(CLIP_HIT_CRIT, 0.9f);
                            pushFloat(e.x, e.y - 16, "IAIDO FINISH " + std::to_string(dmg) + "!", {255, 225, 110, 255});
                        } else {
                            e.stagger += (P.talismansEquipped[4] ? 16 : 10);
                            if (e.stagger >= e.maxStagger) { e.stagger = 0; e.staggerTimer = 3.2f; e.state = 99; e.vx = 0; pushFloat(e.x, e.y - 22, "STAGGERED!", {130, 245, 255, 255}); }
                            else pushFloat(e.x, e.y - 10, std::to_string(dmg), {255, 255, 255, 255});
                            audio.play(CLIP_HIT_FLESH, 0.78f); hitstop = 0.04f;
                        }
                        P.spirit = std::min(P.maxSpirit, P.spirit + (P.talismansEquipped[0] ? 16 : 11));
                        spawnParticles(e.x + e.w * 0.5f, e.y + e.h * 0.5f, 14, {255, 235, 180, 240}, 240.0f);
                        if (P.attackDir == 2) { P.vy = -530.0f; P.airDashed = false; }
                        else if (P.attackDir == 0) P.vx = -P.dir * 130.0f;
                        break;
                    }
                }
            }

            // Player anim state + Scarf physics
            if (deathTimer > 0) P.anim = K_DEATH;
            else if (P.flash > 0.08f) P.anim = K_HURT;
            else if (P.deflectTimer > 0) P.anim = K_DEFLECT;
            else if (P.diveTimer > 0) P.anim = K_DIVE;
            else if (P.dashTimer > 0) P.anim = K_DASH;
            else if (P.attackTimer > 0) P.anim = P.chargedStrike ? K_CHARGED : (P.attackDir == 1 ? K_ATK_UP : (P.attackDir == 2 ? K_ATK_DOWN : (P.comboStep == 0 ? K_ATK1 : (P.comboStep == 1 ? K_ATK2 : K_ATK3))));
            else if (P.spellTimer > 0) P.anim = K_SPELL;
            else if (!P.grounded && P.wallDir != 0 && P.vy > 0) P.anim = K_WALL;
            else if (!P.grounded) P.anim = (P.vy < 0) ? K_JUMP_UP : K_FALL;
            else if (P.landTimer > 0) P.anim = K_LAND;
            else if (std::fabs(P.vx) > 25.0f) P.anim = K_WALK;
            else P.anim = K_IDLE;

            P.scarfX[0] = P.x + P.w * 0.5f - P.dir * 4.0f; P.scarfY[0] = P.y + 15.0f;
            for (int i = 1; i < 8; ++i) {
                P.scarfX[i] += (P.scarfX[i - 1] - P.dir * 3.5f - P.scarfX[i]) * 0.36f;
                P.scarfY[i] += (P.scarfY[i - 1] + 2.0f - P.scarfY[i]) * 0.36f;
            }

            // Enemies & 6 Bosses AI
            float aggMult = (cfg.enemyAggro == 0) ? 0.72f : (cfg.enemyAggro == 2 ? 1.25f : 1.0f);
            for (int i = 0; i < static_cast<int>(W.enemies.size()); ++i) {
                Enemy& e = W.enemies[i];
                if (!e.alive) continue;
                e.animTime += dt;
                if (e.flash > 0) e.flash -= dt;
                if (e.attackCD > 0) e.attackCD -= dt * aggMult;
                if (e.stateTimer > 0) e.stateTimer -= dt;
                if (e.staggerTimer > 0) { e.staggerTimer -= dt; if (e.staggerTimer <= 0 && e.state == 99) e.state = 0; }

                if (e.hp <= 0) {
                    e.alive = false;
                    spawnParticles(e.x + e.w * 0.5f, e.y + e.h * 0.5f, e.isBoss() ? 65 : 22, {255, 195, 110, 240}, 320.0f, true);
                    if (e.isBoss()) {
                        int bi = e.kind - BOSS_ONIGASHIRA;
                        audio.play(CLIP_VICTORY, 0.9f);
                        if (practiceMode) { uiToast = "PRACTICE VICTORY! RETURNING..."; uiToastTimer = 2.5f; victoryTimer = 1.6f; continue; }
                        bossesDefeated[bi] = true; P.koku += 250;
                        if (bi < 5) achievements[2 + bi] = true;
                        if (bi == 0) { P.airDash = true; P.galeStep = true; questStage[0] = 2; achievements[8] = true; loreText = "ONI-KABUTO FALLS! AIR DASH UNLOCKED!"; }
                        else if (bi == 1) { P.spiritSlash = true; questStage[2] = 2; loreText = "KITSUNE CLEANSED! SPIRIT WAVE EMPOWERED!"; }
                        else if (bi == 2) { P.veilDive = true; P.maxHp++; P.hp = P.maxHp; loreText = "KARAKURI SHATTERED! VEIL DIVE & +1 MASK!"; }
                        else if (bi == 3) { P.katanaLevel = std::min(4, P.katanaLevel + 1); questStage[4] = 2; loreText = "YUKI-NO-KENSHI FREED! KATANA UPGRADED!"; }
                        else if (bi == 4) { P.maxHp++; P.hp = P.maxHp; loreText = "LORD AKATSUKI BESTED! THE TRUTH REMAINS."; }
                        else if (bi == 5) { screen = SCR_ENDING_CHOICE; }
                        loreTimer = 4.2f;
                        saveSlot(activeSlot, buildSaveSnapshot());
                    } else P.koku += 18;
                    continue;
                }

                float dx = (P.x + P.w * 0.5f) - (e.x + e.w * 0.5f);
                float dy = (P.y + P.h * 0.5f) - (e.y + e.h * 0.5f);
                float dist = std::sqrt(dx * dx + dy * dy);
                if (e.state == 99) { e.vy += 1200.0f * dt; e.vx = 0; }
                else if (e.kind == EN_SPIRIT_FOX || e.kind == EN_SHRINE_GUARDIAN) {
                    if (dist < 340.0f) { e.vx = (dx / std::max(1.0f, dist)) * 115.0f; e.vy = (dy / std::max(1.0f, dist)) * 115.0f; e.dir = dx > 0 ? 1 : -1; }
                    else { e.vx = std::cos(e.animTime * 2.0f) * 40.0f; e.vy = std::sin(e.animTime * 3.0f) * 20.0f; }
                } else if (e.isBoss()) {
                    e.vy += 1250.0f * dt;
                    if (activeBossIdx == i) {
                        e.phase = (e.hp < e.maxHp / 2) ? 2 : 1;
                        if (e.state == 0) {
                            e.dir = dx > 0 ? 1 : -1;
                            e.vx = e.dir * (90.0f + e.phase * 25.0f) * aggMult;
                            e.aiTimer -= dt * aggMult;
                            if (e.aiTimer <= 0) {
                                float r = randf();
                                if (r < 0.4f) { e.state = 1; e.stateTimer = 0.45f; e.vx = e.dir * 520.0f; audio.play(CLIP_DASH, 0.7f); }
                                else if (r < 0.75f) { e.state = 2; e.stateTimer = 0.6f; e.vy = -520.0f; e.vx = e.dir * 260.0f; audio.play(CLIP_BOSS_ROAR, 0.6f); }
                                else {
                                    e.state = 3; e.stateTimer = 0.5f; e.vx = 0; audio.play(CLIP_SPIRIT, 0.75f);
                                    int cnt = (e.phase == 2) ? 3 : 2;
                                    for (int k = 0; k < cnt; ++k) {
                                        Projectile pr; pr.kind = (e.kind == BOSS_MUNETAKA) ? 5 : 4;
                                        pr.x = e.x + 18; pr.y = e.y + 18 + k * 14; pr.w = 18; pr.h = 18;
                                        pr.vx = e.dir * (280.0f + k * 45.0f); pr.vy = (k - 1) * 70.0f; pr.life = 2.4f;
                                        projs.push_back(pr);
                                    }
                                }
                                e.aiTimer = (e.phase == 2) ? 0.8f : 1.25f;
                            }
                        } else if (e.stateTimer <= 0) { e.state = 0; e.vx = 0; }
                    } else e.vx = 0;
                } else {
                    e.vy += 1250.0f * dt;
                    if (dist < 300.0f) e.dir = dx > 0 ? 1 : -1;
                    e.vx = (dist < 300.0f ? e.dir * 95.0f : e.dir * 45.0f) * aggMult;
                    if (e.kind == EN_ARCHER && dist < 340.0f && e.attackCD <= 0) {
                        e.attackCD = 2.2f;
                        Projectile ar; ar.kind = 3; ar.x = e.x + 12; ar.y = e.y + 16; ar.w = 20; ar.h = 8;
                        ar.vx = e.dir * 320.0f; ar.life = 2.0f; projs.push_back(ar);
                    }
                }

                e.x += e.vx * dt;
                if (e.kind != EN_SPIRIT_FOX && e.kind != EN_SHRINE_GUARDIAN) {
                    int ty0 = static_cast<int>(e.y + 4) / TILE_SZ, ty1 = static_cast<int>(e.y + e.h - 4) / TILE_SZ;
                    int tx = static_cast<int>(e.vx > 0 ? e.x + e.w : e.x) / TILE_SZ;
                    for (int ty = ty0; ty <= ty1; ++ty) if (W.isSolid(W.getTile(tx, ty), true)) {
                        e.x = (e.vx > 0) ? (tx * TILE_SZ - e.w - 0.1f) : ((tx + 1) * TILE_SZ + 0.1f);
                        e.vx = 0; if (!e.isBoss()) e.dir = -e.dir; break;
                    }
                }
                e.y += e.vy * dt; e.grounded = false;
                if (e.kind != EN_SPIRIT_FOX && e.kind != EN_SHRINE_GUARDIAN) {
                    int tx0 = static_cast<int>(e.x + 3) / TILE_SZ, tx1 = static_cast<int>(e.x + e.w - 3) / TILE_SZ;
                    int ty = static_cast<int>(e.vy >= 0 ? e.y + e.h : e.y) / TILE_SZ;
                    for (int tx = tx0; tx <= tx1; ++tx) if (W.isSolid(W.getTile(tx, ty), true)) {
                        e.y = (e.vy >= 0) ? (ty * TILE_SZ - e.h) : ((ty + 1) * TILE_SZ + 0.1f);
                        e.vy = 0; if (e.vy >= 0) e.grounded = true; break;
                    }
                }
                if (e.state != 99 && aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, e.x + 4, e.y + 4, e.w - 8, e.h - 8)) {
                    damagePlayer(1, (dx > 0 ? 1 : -1) * 260.0f);
                }
            }

            // Projectiles
            for (auto& pr : projs) {
                if (!pr.active) continue;
                pr.life -= dt; if (pr.life <= 0) { pr.active = false; continue; }
                pr.x += pr.vx * dt; pr.y += pr.vy * dt;
                if (pr.kind != 7 && W.isSolid(W.getTile(static_cast<int>(pr.x) / TILE_SZ, static_cast<int>(pr.y) / TILE_SZ), bossLocked)) {
                    pr.active = false; continue;
                }
                if (pr.fromPlayer) {
                    for (auto& e : W.enemies) if (e.alive && aabb(pr.x, pr.y, pr.w, pr.h, e.x, e.y, e.w, e.h)) {
                        e.hp -= pr.damage; e.flash = 0.15f; pushFloat(e.x, e.y - 10, std::to_string(pr.damage), {170, 235, 255, 255});
                        if (!pr.pierce) { pr.active = false; break; }
                        pr.damage = std::max(8, pr.damage / 2);
                        if (pr.kind == 0) pr.x += (pr.vx > 0 ? 48.0f : -48.0f); else pr.active = false;
                    }
                } else if (aabb(P.x + 2, P.y + 2, P.w - 4, P.h - 4, pr.x, pr.y, pr.w, pr.h)) {
                    damagePlayer(1, (pr.vx >= 0 ? 1 : -1) * 250.0f); pr.active = false;
                }
            }
            projs.erase(std::remove_if(projs.begin(), projs.end(), [](const Projectile& p) { return !p.active; }), projs.end());
            for (auto& pt : parts) { pt.life -= dt; if (pt.gravity) pt.vy += 650.0f * dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; }
            parts.erase(std::remove_if(parts.begin(), parts.end(), [](const Particle& p) { return p.life <= 0; }), parts.end());
            for (auto& g : ghosts) g.life -= dt;
            ghosts.erase(std::remove_if(ghosts.begin(), ghosts.end(), [](const AfterImage& g) { return g.life <= 0; }), ghosts.end());
            for (auto& ft : floatTexts) { ft.life -= dt; ft.y += ft.vy * dt; }
            floatTexts.erase(std::remove_if(floatTexts.begin(), floatTexts.end(), [](const FloatingText& f) { return f.life <= 0; }), floatTexts.end());

            float tCamX = P.x + P.w * 0.5f - BASE_W * 0.5f + P.dir * 55.0f;
            float tCamY = P.y + P.h * 0.5f - BASE_H * 0.55f;
            if (activeBossIdx >= 0) {
                int bi = W.enemies[activeBossIdx].kind - BOSS_ONIGASHIRA;
                tCamX = (ARENA_BOUNDS[bi][0] + ARENA_BOUNDS[bi][1]) * 0.5f - BASE_W * 0.5f;
                tCamY = 27.5f * TILE_SZ - BASE_H * 0.5f;
            }
            camX += (std::max(0.0f, std::min(static_cast<float>(MAP_W * TILE_SZ - BASE_W), tCamX)) - camX) * 0.12f;
            camY += (std::max(0.0f, std::min(static_cast<float>(MAP_H * TILE_SZ - BASE_H), tCamY)) - camY) * 0.12f;
        }

        // ====================================================================
        // RENDERING
        // ====================================================================
        R.setColor({10, 10, 15, 255});
        api.RenderClear(ren);

        if (screen <= SCR_CREDITS) {
            if (assets.tex[TEX_BG6]) R.drawSprite(TEX_BG6, {0, 0, 1920, 1080}, {0, 0, BASE_W, BASE_H}, false, 0, {185, 185, 205, 255});
            for (const auto& w : weather) R.fillCircle(std::fmod(w.x, float(BASE_W)), std::fmod(w.y, float(BASE_H)), w.r, {255, 190, 175, 115}, 6);

            if (screen == SCR_TITLE) {
                if (cfg.glowQuality > 0) R.drawGlow(BASE_W * 0.5f, 150, 260, {195, 50, 45, 70}, 20);
                R.drawText(BASE_W * 0.5f, 65, "KAGETSURU", 8.5f, {245, 240, 228, 255}, true);
                R.drawText(BASE_W * 0.5f, 145, "OATH OF THE LAST SUN", 2.8f, {212, 172, 82, 255}, true);
                R.drawText(BASE_W * 0.5f, 180, "WHEN THE SUN FORGETS THE LIVING, THE DEAD REMEMBER EVERY OATH.", 1.5f, {195, 195, 210, 230}, true);
                if (assets.tex[TEX_KAGE]) {
                    int f = (api.GetTicks() / 220) % 4;
                    R.drawSprite(TEX_KAGE, {f * 256, 0, 256, 256}, {BASE_W * 0.5f - 64, 200, 128, 128});
                }
                const char* opts[9] = {"NEW GAME", "CONTINUE", "LOAD GAME", "SETTINGS", "SAVE MANAGEMENT", "STORY & LORE ARCHIVE", "BOSS PRACTICE", "CREDITS", "EXIT"};
                for (int i = 0; i < 9; ++i) {
                    bool sel = (menuCursor == i);
                    R.drawText(BASE_W * 0.5f, 330.0f + i * 38.0f, sel ? ("> " + std::string(opts[i]) + " <") : opts[i],
                               2.2f, sel ? sdl::Color{245, 215, 120, 255} : sdl::Color{215, 215, 225, 225}, true);
                }
            } else if (screen == SCR_DIFF_SELECT) {
                R.drawPanel(240, 120, BASE_W - 480, 460);
                R.drawText(BASE_W * 0.5f, 150, "SELECT DIFFICULTY", 3.2f, {245, 235, 215, 255}, true);
                const char* dn[3] = {"STORY MODE (FORGIVING & ACCESSIBLE)", "NORMAL MODE (RECOMMENDED)", "VETERAN MODE (DEMANDING DUELS)"};
                for (int i = 0; i < 3; ++i) R.drawText(BASE_W * 0.5f, 250.0f + i * 70.0f, (menuCursor == i ? "> " : "") + std::string(dn[i]), 2.2f, menuCursor == i ? sdl::Color{245, 215, 120, 255} : sdl::Color{215, 215, 225, 230}, true);
                R.drawText(BASE_W * 0.5f, 515, "ENTER: BEGIN EXPEDITION   |   ESC: BACK", 1.7f, {175, 185, 205, 225}, true);
            } else if (screen == SCR_SAVES || screen == SCR_SAVE_MGMT) {
                R.drawPanel(160, 80, BASE_W - 320, BASE_H - 160);
                R.drawText(BASE_W * 0.5f, 110, screen == SCR_SAVES ? "SAVE SLOTS" : "PORTABLE SAVE MANAGEMENT (JSON)", 2.8f, {245, 235, 215, 255}, true);
                for (int s = 0; s < 3; ++s) {
                    SaveSlotData sd; bool ok = loadSlot(s, sd);
                    float y = 175.0f + s * 118.0f; bool sel = (saveCursor == s);
                    R.drawPanel(210, y, BASE_W - 420, 96, sel ? sdl::Color{32, 26, 36, 240} : sdl::Color{18, 18, 26, 220},
                                sel ? sdl::Color{245, 215, 120, 255} : sdl::Color{110, 100, 90, 200});
                    if (ok) {
                        int sec = static_cast<int>(sd.playtimeSec);
                        R.drawText(235, y + 18, "SLOT " + std::to_string(s + 1) + " - " + REGIONS[sd.region].name + " (" + std::to_string(sd.completionPercent()) + "%)", 2.0f, {245, 240, 228, 255});
                        R.drawText(235, y + 50, "TIME: " + std::to_string(sec / 60) + "M " + std::to_string(sec % 60) + "S  DEATHS: " + std::to_string(sd.deaths) + "  " + sd.timestamp, 1.7f, {185, 195, 215, 245});
                    } else R.drawText(235, y + 36, "SLOT " + std::to_string(s + 1) + " - [EMPTY]", 2.0f, {165, 175, 195, 230});
                }
                if (confirmDelete) R.drawText(BASE_W * 0.5f, 555, "DELETE SLOT? PRESS Y TO CONFIRM OR N TO CANCEL", 2.0f, {255, 120, 120, 255}, true);
                else if (importConfirm) R.drawText(BASE_W * 0.5f, 545, "IMPORT VALIDATED (VER " + importPreviewData.gameVersion + ", " + std::to_string(importPreviewData.completionPercent()) + "%) - PRESS Y TO RESTORE", 1.8f, {135, 245, 185, 255}, true);
                else R.drawText(BASE_W * 0.5f, 565, screen == SCR_SAVES ? "ENTER: LOAD/START   BACKSPACE: DELETE   ESC: BACK" : "LEFT/RIGHT: SLOT   E: EXPORT JSON   I: IMPORT JSON   ESC: BACK", 1.7f, {195, 205, 225, 235}, true);
            } else if (screen == SCR_SETTINGS) {
                R.drawPanel(80, 36, BASE_W - 160, BASE_H - 72);
                R.drawText(BASE_W * 0.5f, 56, "SETTINGS (GRAPHICS / AUDIO / ACCESSIBILITY / CONTROLS)", 2.5f, {245, 235, 215, 255}, true);
                R.drawText(BASE_W * 0.5f, 88, "O: AUTO-OPTIMIZE FOR IRIS XE   |   LEFT/RIGHT: ADJUST   |   ESC: CANCEL", 1.5f, {185, 195, 215, 225}, true);
                static const char* LBL[32] = {
                    "RESOLUTION", "DISPLAY MODE", "VSYNC", "FPS LIMIT", "SHOW FPS HUD",
                    "GRAPHICS PRESET", "TEXTURE QUALITY", "SPRITE FILTERING", "BACKGROUND DETAIL", "ANIMATION QUALITY",
                    "PARTICLE DENSITY", "LIGHTING", "SHADOWS & REFLECTIONS", "GLOW", "PARALLAX", "FOG", "POST-PROCESSING",
                    "ANTI-ALIASING", "SCREEN SHAKE", "MASTER VOLUME", "MUSIC VOLUME", "SFX VOLUME", "AMBIENCE VOLUME",
                    "DIALOGUE VOLUME", "DIFFICULTY MODE", "INCOMING DAMAGE %", "ENEMY AGGRESSION", "GENEROUS HEALING",
                    "FLASH INTENSITY", "COMBAT TIMING ASSIST", "[ KEYBOARD REMAPPING ]", "[ APPLY & SAVE SETTINGS ]"
                };
                static const char* PRES[5]={"LOW","MEDIUM","HIGH","ULTRA","CUSTOM"};
                static const char* DISP[3]={"WINDOWED","BORDERLESS","FULLSCREEN"};
                static const char* DIFFS[3]={"STORY","NORMAL","VETERAN"};
                auto val = [&](int i) -> std::string {
                    switch(i) {
                        case 0: return RESOLUTIONS[stagedCfg.resIdx].label;
                        case 1: return DISP[stagedCfg.displayMode];
                        case 2: return stagedCfg.vsync ? "ON" : "OFF";
                        case 3: return stagedCfg.fpsLimit==0 ? "UNLIMITED" : std::to_string(stagedCfg.fpsLimit);
                        case 4: return stagedCfg.showFps ? "ON" : "OFF";
                        case 5: return PRES[stagedCfg.preset];
                        case 6: return std::to_string(stagedCfg.textureQuality);
                        case 7: return stagedCfg.spriteFiltering==0?"NEAREST":(stagedCfg.spriteFiltering==1?"LINEAR":"ANISO");
                        case 8: return std::to_string(stagedCfg.bgDetail);
                        case 9: return std::to_string(stagedCfg.animQuality);
                        case 10: return std::to_string(stagedCfg.particleDensity);
                        case 11: return std::to_string(stagedCfg.lightingQuality);
                        case 12: return std::to_string(stagedCfg.shadowQuality);
                        case 13: return std::to_string(stagedCfg.glowQuality);
                        case 14: return std::to_string(stagedCfg.parallaxQuality);
                        case 15: return std::to_string(stagedCfg.fogQuality);
                        case 16: return stagedCfg.postProcess ? "ON" : "OFF";
                        case 17: return stagedCfg.antiAlias ? "ON" : "OFF";
                        case 18: return stagedCfg.screenShake ? "ON" : "OFF";
                        case 19: return std::to_string(stagedCfg.masterVol) + "%";
                        case 20: return std::to_string(stagedCfg.musicVol) + "%";
                        case 21: return std::to_string(stagedCfg.sfxVol) + "%";
                        case 22: return std::to_string(stagedCfg.ambVol) + "%";
                        case 23: return std::to_string(stagedCfg.dialogVol) + "%";
                        case 24: return DIFFS[stagedCfg.difficulty];
                        case 25: return std::to_string(stagedCfg.incomingDmgPct) + "%";
                        case 26: return stagedCfg.enemyAggro==0?"CALM":(stagedCfg.enemyAggro==1?"STANDARD":"FIERCE");
                        case 27: return stagedCfg.generousHealing ? "ON" : "OFF";
                        case 28: return stagedCfg.flashIntensity==0?"OFF":(stagedCfg.flashIntensity==1?"LOW":"NORMAL");
                        case 29: return stagedCfg.timingAssist ? "ON" : "OFF";
                        case 30: return "OPEN";
                        default: return "CONFIRM";
                    }
                };
                int sr = std::max(0, std::min(32 - 15, settingsCursor - 7));
                for (int r = 0; r < 15; ++r) {
                    int idx = sr + r; float y = 126.0f + r * 35.0f; bool sel = (idx == settingsCursor);
                    if (sel) R.fillRect(120, y - 4, BASE_W - 240, 28, {46, 30, 36, 220});
                    R.drawText(140, y, LBL[idx], 1.9f, sel ? sdl::Color{245, 215, 120, 255} : sdl::Color{210, 215, 228, 235});
                    R.drawText(820, y, "< " + val(idx) + " >", 1.9f, sel ? sdl::Color{140, 235, 255, 255} : sdl::Color{200, 205, 220, 235});
                }
            } else if (screen == SCR_CONTROLS) {
                R.drawPanel(140, 50, BASE_W - 280, BASE_H - 100);
                R.drawText(BASE_W * 0.5f, 75, "KEYBOARD REMAPPING", 3.0f, {245, 235, 215, 255}, true);
                R.drawText(BASE_W * 0.5f, 108, "ENTER: REMAP   |   R: DEFAULTS   |   ESC: BACK", 1.6f, {185, 195, 215, 225}, true);
                int sr = std::max(0, std::min(ACT_COUNT - 13, controlsCursor - 6));
                for (int r = 0; r < 13 && sr + r < ACT_COUNT; ++r) {
                    int idx = sr + r; float y = 148.0f + r * 36.0f; bool sel = (idx == controlsCursor);
                    if (sel) R.fillRect(190, y - 4, BASE_W - 380, 28, {46, 30, 36, 220});
                    R.drawText(220, y, ACTION_NAMES[idx], 2.0f, sel ? sdl::Color{245, 215, 120, 255} : sdl::Color{215, 220, 232, 235});
                    std::string k = (sel && waitingRemap) ? "PRESS KEY..." : scancodeName(cfg.keys[idx]);
                    R.drawText(820, y, "[" + k + "]", 2.0f, (sel && waitingRemap) ? sdl::Color{255, 130, 130, 255} : sdl::Color{140, 235, 255, 255});
                }
            } else if (screen == SCR_ARCHIVE) {
                R.drawPanel(110, 55, BASE_W - 220, BASE_H - 110);
                const char* tabs[3] = {"[1] STORY CINEMATICS", "[2] LORE ARCHIVE", "[3] ACHIEVEMENTS"};
                R.drawText(BASE_W * 0.5f, 80, std::string(tabs[archiveTab]) + "   (LEFT/RIGHT SWITCH)", 2.3f, {245, 215, 120, 255}, true);
                int maxR = (archiveTab == 2) ? 10 : 12;
                for (int i = 0; i < maxR; ++i) {
                    float y = 132.0f + i * 40.0f; bool sel = (i == archiveCursor);
                    if (sel) R.fillRect(150, y - 4, BASE_W - 300, 32, {46, 30, 36, 215});
                    if (archiveTab == 0) {
                        R.drawText(175, y, cutscenes[i].title + std::string(cutscenesSeen[i] ? " [SEEN]" : " [REPLAY]"), 1.8f, sel ? sdl::Color{245, 215, 120, 255} : sdl::Color{215, 220, 235, 235});
                    } else if (archiveTab == 1) {
                        R.drawText(175, y, std::string(LORE_ENTRIES[i].title) + (loreUnlocked[i] ? "" : " [DISCOVER IN WORLD]"), 1.7f, loreUnlocked[i] ? sdl::Color{145, 235, 255, 255} : sdl::Color{140, 145, 165, 220});
                    } else {
                        R.drawText(175, y, std::string(ACHIEVEMENTS[i].name) + " - " + ACHIEVEMENTS[i].desc + (achievements[i] ? " [UNLOCKED]" : ""), 1.5f, achievements[i] ? sdl::Color{140, 245, 175, 255} : sdl::Color{140, 145, 165, 210});
                    }
                }
            } else if (screen == SCR_PRACTICE) {
                R.drawPanel(200, 90, BASE_W - 400, BASE_H - 180);
                R.drawText(BASE_W * 0.5f, 120, "BOSS PRACTICE ARCHIVE", 3.0f, {245, 215, 120, 255}, true);
                const char* bn[6] = {"ONI-KABUTO WARDEN", "KITSUNE-NO-KAGE", "IRON SHOGUNATE GOLEM", "YUKI-NO-KENSHI", "LORD AKATSUKI", "KUROGANE MUNETAKA"};
                for (int i = 0; i < 6; ++i) R.drawText(BASE_W * 0.5f, 200.0f + i * 56.0f, (menuCursor == i ? "> " : "") + std::string(bn[i]), 2.3f, menuCursor == i ? sdl::Color{245, 215, 120, 255} : sdl::Color{215, 220, 235, 230}, true);
            } else if (screen == SCR_CREDITS) {
                R.drawPanel(200, 110, BASE_W - 400, BASE_H - 220);
                R.drawText(BASE_W * 0.5f, 150, "KAGETSURU : OATH OF THE LAST SUN", 3.0f, {245, 215, 120, 255}, true);
                R.drawText(BASE_W * 0.5f, 230, "ORIGINAL 2D DARK-FANTASY SAMURAI ACTION RPG", 2.0f, {225, 225, 235, 245}, true);
                R.drawText(BASE_W * 0.5f, 285, "ENGINE: C++17 + SDL2 + SDL2_IMAGE", 1.9f, {185, 205, 235, 240}, true);
                R.drawText(BASE_W * 0.5f, 330, "ARTWORK: PYCAIRO VECTOR SPRITES & 4K BIOMES", 1.9f, {185, 205, 235, 240}, true);
                R.drawText(BASE_W * 0.5f, 375, "AUDIO: HIRAJOSHI PENTATONIC & TAIKO DSP SUITE", 1.9f, {185, 205, 235, 240}, true);
                R.drawText(BASE_W * 0.5f, 470, "PRESS ENTER OR ESC TO RETURN", 1.8f, {245, 215, 120, 255}, true);
            }
        } else {
            // IN-GAME RENDER
            float sx = 0, sy = 0;
            if (cfg.screenShake && shakeTimer > 0) { sx = (randf() - 0.5f) * 2.0f * shakeMag; sy = (randf() - 0.5f) * 2.0f * shakeMag; }
            float cx = camX + sx, cy = camY + sy;

            int bgId = TEX_BG0 + currentRegion;
            if (cfg.bgDetail > 0 && assets.tex[bgId]) {
                float pRate = (cfg.parallaxQuality == 0) ? 0.0f : 0.25f;
                float bgOff = -std::fmod(cx * pRate, float(BASE_W * 2));
                if (bgOff > 0) bgOff -= BASE_W * 2;
                R.drawSprite(bgId, {0, 0, 1920, 1080}, {bgOff, 0, BASE_W, BASE_H});
                R.drawSprite(bgId, {1920, 0, 1920, 1080}, {bgOff + BASE_W, 0, BASE_W, BASE_H});
                R.drawSprite(bgId, {0, 0, 1920, 1080}, {bgOff + BASE_W * 2, 0, BASE_W, BASE_H});
            }

            if (cfg.particleDensity > 0) {
                sdl::Color wc = (currentRegion == 4) ? sdl::Color{235, 245, 255, 155} :
                                (currentRegion == 1 || currentRegion == 6) ? sdl::Color{235, 95, 95, 145} :
                                (currentRegion == 7) ? sdl::Color{120, 215, 255, 145} : sdl::Color{245, 215, 175, 130};
                for (const auto& w : weather) {
                    float wx = w.x - cx, wy = w.y - cy;
                    if (wx >= -10 && wx <= BASE_W + 10 && wy >= -10 && wy <= BASE_H + 10) R.fillCircle(wx, wy, w.r, wc, 6);
                }
            }

            // Reflective Water Pools
            int x0 = std::max(0, static_cast<int>(cx / TILE_SZ) - 1), x1 = std::min(MAP_W - 1, static_cast<int>((cx + BASE_W) / TILE_SZ) + 1);
            int y0 = std::max(0, static_cast<int>(cy / TILE_SZ) - 1), y1 = std::min(MAP_H - 1, static_cast<int>((cy + BASE_H) / TILE_SZ) + 1);
            if (cfg.shadowQuality >= 2) {
                for (int tx = x0; tx <= x1; ++tx) if (W.getTile(tx, 34) == TILE_WATER) {
                    float wx = tx * TILE_SZ - cx, wy = 34 * TILE_SZ - cy;
                    if (std::fabs((P.x + 12) - (tx * TILE_SZ + 16)) < 70.0f && P.y < 34 * TILE_SZ) {
                        int r=0, c=0; Renderer2D::kageCell(P, r, c);
                        R.drawSprite(TEX_KAGE, {c*256, r*256, 256, 256}, {P.x - cx - 48, wy + 2, 120, 72}, P.dir < 0, 0.0, {180, 225, 255, 80}, true);
                    }
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {7*128, 128, 128, 128}, {wx, wy, TILE_SZ+1, TILE_SZ+1});
                }
            }

            bool bossLockedDraw = (activeBossIdx >= 0);
            for (int ty = y0; ty <= y1; ++ty) for (int tx = x0; tx <= x1; ++tx) {
                uint8_t t = W.tiles[ty][tx]; if (t == TILE_EMPTY) continue;
                float x = tx * TILE_SZ - cx, y = ty * TILE_SZ - cy;
                if (t == TILE_SOLID && assets.tex[TEX_TILES]) {
                    int b = (currentRegion == 2 || currentRegion == 7) ? 1 : (currentRegion >= 3 && currentRegion != 6 ? 2 : 0);
                    int col = b * 2 + (W.getTile(tx, ty - 1) == TILE_EMPTY ? 0 : 1);
                    R.drawSprite(TEX_TILES, {col*128, 0, 128, 128}, {x, y, TILE_SZ+1, TILE_SZ+1});
                } else if (t == TILE_SECRET && assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {6*128, 0, 128, 128}, {x, y, TILE_SZ+1, TILE_SZ+1});
                else if (t == TILE_PLAT && assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {7*128, 0, 128, 128}, {x, y, TILE_SZ+1, TILE_SZ+1});
                else if (t == TILE_SPIKE && assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {0, 128, 128, 128}, {x, y, TILE_SZ+1, TILE_SZ+1});
                else if (t == TILE_BOUNCE && assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {128, 128, 128, 128}, {x, y-6, TILE_SZ+2, TILE_SZ+6});
                else if (t == TILE_GATE && bossLockedDraw) R.fillRect(x+8, y, 16, TILE_SZ+1, {210, 70, 70, 220});
            }

            for (const auto& obj : W.objects) {
                float x = obj.tx * TILE_SZ - cx, y = obj.ty * TILE_SZ - cy;
                if (x < -140 || x > BASE_W + 140) continue;
                if (obj.type == OBJ_LANTERN) {
                    if (cfg.lightingQuality >= 1) R.drawGlow(x + 16, y + 16, 85, {255, 175, 85, 75}, 14);
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {2*128, 128, 128, 128}, {x-8, y-16, 48, 48});
                } else if (obj.type == OBJ_HOKORA) {
                    if (cfg.lightingQuality >= 1) R.drawGlow(x + 16, y + 10, 80, {255, 215, 120, 60}, 14);
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {3*128, 128, 128, 128}, {x-16, y-22, 64, 54});
                    if (std::fabs(P.x - obj.tx * TILE_SZ) < 55) R.drawText(x + 16, y - 28, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] HOKORA", 1.6f, {255, 235, 165, 240}, true);
                } else if (obj.type == OBJ_STELE) {
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {4*128, 128, 128, 128}, {x-8, y-16, 48, 48});
                    if (std::fabs(P.x - obj.tx * TILE_SZ) < 55) R.drawText(x + 16, y - 24, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] READ", 1.6f, {165, 225, 255, 240}, true);
                } else if (obj.type == OBJ_TALISMAN || obj.type == OBJ_RELIC || obj.type == OBJ_FORGE) {
                    if (assets.tex[TEX_TILES]) R.drawSprite(TEX_TILES, {5*128, 128, 128, 128}, {x-8, y-8, 48, 40});
                    if (!obj.collected) {
                        sdl::Color gc = (obj.type == OBJ_FORGE) ? sdl::Color{255, 145, 80, 255} :
                                        (obj.type == OBJ_RELIC) ? sdl::Color{255, 220, 110, 255} : sdl::Color{120, 240, 255, 255};
                        if (cfg.glowQuality > 0) R.drawGlow(x + 16, y, 42, {gc.r, gc.g, gc.b, 120}, 12);
                        R.fillCircle(x + 16, y, 9, gc, 10);
                        if (std::fabs(P.x - obj.tx * TILE_SZ) < 55) R.drawText(x + 16, y - 26, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] CLAIM", 1.6f, gc, true);
                    }
                } else if (obj.type == OBJ_NPC && assets.tex[TEX_NPCS]) {
                    R.drawSprite(TEX_NPCS, {obj.id * 256, 0, 256, 256}, {x - 44, y - 64, 116, 98});
                    if (std::fabs(P.x - obj.tx * TILE_SZ) < 60) R.drawText(x + 16, y - 48, "[" + scancodeName(cfg.keys[ACT_INTERACT]) + "] SPEAK", 1.6f, {255, 235, 175, 245}, true);
                } else if (obj.type == OBJ_CRYSTAL && assets.tex[TEX_TILES]) {
                    R.drawSprite(TEX_TILES, {6*128, 128, 128, 128}, {x-8, y-16, 48, 48});
                }
            }

            // Ghosts
            for (const auto& g : ghosts) if (assets.tex[TEX_KAGE]) {
                R.drawSprite(TEX_KAGE, {g.col*256, g.row*256, 256, 256}, {g.x - cx - 48, g.y - cy - 52, 120, 108}, g.dir < 0, 0.0, {120, 175, 255, static_cast<uint8_t>((g.life/0.18f)*140)});
            }

            // Enemies & 6 Bosses
            for (const auto& e : W.enemies) {
                if (!e.alive) continue;
                float x = e.x - cx, y = e.y - cy; if (x < -180 || x > BASE_W + 180) continue;
                if (cfg.shadowQuality >= 1 && e.grounded) R.fillCircle(x + e.w*0.5f, y + e.h, e.w*0.45f, {0,0,0,95}, 8);
                sdl::Color mod = (e.flash > 0) ? sdl::Color{255, 180, 180, 255} : sdl::Color{255, 255, 255, 255};
                int f4 = static_cast<int>(e.animTime * 6.0f) % 4;
                if (!e.isBoss() && assets.tex[TEX_YOKAI]) {
                    int row = e.kind / 2, col = (e.kind % 2) * 4 + f4;
                    float sw = e.w * 2.5f, sh = e.h * 2.2f;
                    R.drawSprite(TEX_YOKAI, {col*256, row*256, 256, 256}, {x + e.w*0.5f - sw*0.5f, y + e.h - sh*0.88f, sw, sh}, e.dir < 0, 0, mod);
                } else if (e.isBoss()) {
                    int tid = TEX_BOSS_ONI + (e.kind - BOSS_ONIGASHIRA);
                    int fr = (e.state == 99) ? (10 + f4 % 2) : (e.phase >= 2 && e.state == 0 ? 8 + f4 % 2 : (e.state > 0 ? 4 + f4 % 4 : f4));
                    float sw = e.w * 2.75f, sh = e.h * 2.35f;
                    if (e.state == 99 && cfg.glowQuality > 0) R.drawGlow(x + e.w*0.5f, y + e.h*0.4f, 80, {255, 225, 110, 125}, 14);
                    if (assets.tex[tid]) R.drawSprite(tid, {(fr%4)*384, (fr/4)*384, 384, 384}, {x + e.w*0.5f - sw*0.5f, y + e.h - sh*0.88f, sw, sh}, e.dir < 0, 0, mod);
                }
            }

            // Player Kagenori
            if (deathTimer <= 0 && !(P.invuln > 0 && static_cast<int>(P.invuln * 20) % 2 == 0)) {
                float px = P.x - cx, py = P.y - cy;
                if (cfg.shadowQuality >= 1 && P.grounded) R.fillCircle(px + P.w*0.5f, py + P.h, 16, {0,0,0,110}, 8);
                if (cfg.animQuality >= 2) for (int i = 0; i < 8; ++i) R.fillCircle(P.scarfX[i]-cx, P.scarfY[i]-cy, (10.0f-i)*0.45f, {175, 36, 40, 210}, 6);
                int r=0, c=0; Renderer2D::kageCell(P, r, c);
                if (assets.tex[TEX_KAGE]) R.drawSprite(TEX_KAGE, {c*256, r*256, 256, 256}, {px - 48, py - 52, 120, 108}, P.dir < 0, 0, P.flash > 0 ? sdl::Color{255,150,150,255} : sdl::Color{255,255,255,255});
                if (P.chargeHold >= 0.45f) R.drawGlow(px + 12, py + 18, 36, {255, 95, 65, 145}, 12);
                if (P.attackTimer > 0) {
                    float reach = P.talismansEquipped[3] ? 70.0f : 54.0f;
                    float a0 = -0.95f, a1 = 0.95f;
                    if (P.attackDir == 0 && P.dir < 0) { a0 = 3.14159f - 0.95f; a1 = 3.14159f + 0.95f; }
                    else if (P.attackDir == 1) { a0 = -1.5708f - 0.95f; a1 = -1.5708f + 0.95f; }
                    else if (P.attackDir == 2) { a0 = 1.5708f - 0.95f; a1 = 1.5708f + 0.95f; }
                    R.drawSlashArc(px + 12, py + 18, reach*0.4f, reach, a0, a1, P.chargedStrike ? sdl::Color{255,95,70,240} : sdl::Color{255,225,145,230});
                }
            }

            // Projectiles & Particles & Floating text
            for (const auto& pr : projs) {
                float x = pr.x - cx, y = pr.y - cy;
                sdl::Color pc = pr.fromPlayer ? sdl::Color{130, 225, 255, 240} : sdl::Color{255, 145, 95, 240};
                if (cfg.glowQuality > 0) R.drawGlow(x + pr.w*0.5f, y + pr.h*0.5f, 26, {pc.r, pc.g, pc.b, 145}, 10);
                R.fillCircle(x + pr.w*0.5f, y + pr.h*0.5f, std::min(16.0f, pr.w*0.5f), pc, 10);
            }
            for (const auto& pt : parts) R.fillCircle(pt.x - cx, pt.y - cy, pt.size, {pt.color.r, pt.color.g, pt.color.b, static_cast<uint8_t>((pt.life/pt.maxLife)*pt.color.a)}, 6);
            for (const auto& ft : floatTexts) R.drawText(ft.x - cx, ft.y - cy, ft.text, 1.9f, {ft.color.r, ft.color.g, ft.color.b, static_cast<uint8_t>(std::min(1.0f, ft.life*2.0f)*255)}, true);

            if (cfg.fogQuality >= 1) R.fillRect(0, BASE_H - 90, BASE_W, 90, {12, 12, 18, cfg.fogQuality == 2 ? uint8_t(65) : uint8_t(30)});

            // HUD
            if (!inCutscene) {
                float sr = static_cast<float>(P.spirit) / P.maxSpirit;
                R.fillCircle(52, 52, 28, {16, 16, 24, 235}, 16);
                if (sr > 0.01f) R.fillCircle(52, 52, 24.0f * std::sqrt(sr), {110, 215, 255, 235}, 16);
                R.drawText(52, 46, std::to_string(P.spirit), 1.7f, {18, 22, 32, 255}, true, false);
                for (int m = 0; m < P.maxHp; ++m) {
                    R.fillCircle(104.0f + m * 30.0f, 44.0f, 10, (m < P.hp) ? sdl::Color{235, 75, 75, 255} : sdl::Color{45, 35, 42, 200}, 10);
                }
                R.drawText(104, 64, "FLASKS: " + std::to_string(P.healsLeft) + "/" + std::to_string(P.maxHeals) + "   KOKU: " + std::to_string(P.koku) + "   KATANA LV." + std::to_string(P.katanaLevel), 1.5f, {225, 205, 145, 235});
                if (cfg.showFps) {
                    char fb[64]; std::snprintf(fb, sizeof(fb), "FPS:%d (%.1fMS)", static_cast<int>(fpsSmooth+0.5f), msSmooth);
                    R.drawText(BASE_W - 210, 24, fb, 1.6f, {145, 235, 195, 235});
                }
                if (activeBossIdx >= 0 && W.enemies[activeBossIdx].alive) {
                    const Enemy& b = W.enemies[activeBossIdx];
                    static const char* BNAMES[6] = {"ONI-KABUTO WARDEN", "KITSUNE-NO-KAGE", "IRON SHOGUNATE GOLEM", "YUKI-NO-KENSHI", "LORD AKATSUKI", "KUROGANE MUNETAKA, THE LAST SUN"};
                    float bw = 640.0f, bx = (BASE_W - bw) * 0.5f, by = BASE_H - 58.0f;
                    R.drawText(BASE_W * 0.5f, by - 26, BNAMES[b.kind - BOSS_ONIGASHIRA], 2.4f, {245, 235, 215, 255}, true);
                    R.fillRect(bx - 3, by - 3, bw + 6, 18, {14, 14, 20, 235});
                    R.fillRect(bx, by, bw * std::max(0.0f, float(b.hp) / b.maxHp), 12, b.state == 99 ? sdl::Color{245, 215, 95, 255} : sdl::Color{205, 55, 55, 255});
                    R.drawRect(bx - 3, by - 3, bw + 6, 18, {196, 162, 84, 230});
                }
                if (bossIntroTimer > 0 && introBossKind >= BOSS_ONIGASHIRA) {
                    static const char* BNAMES[6] = {"ONI-KABUTO WARDEN", "KITSUNE-NO-KAGE", "IRON SHOGUNATE GOLEM", "YUKI-NO-KENSHI", "LORD AKATSUKI", "KUROGANE MUNETAKA, THE LAST SUN"};
                    R.fillRect(0, BASE_H * 0.35f, BASE_W, 112, {8, 8, 14, 200});
                    R.drawText(BASE_W * 0.5f, BASE_H * 0.38f, BNAMES[introBossKind - BOSS_ONIGASHIRA], 4.0f, {245, 215, 120, 255}, true);
                    R.drawText(BASE_W * 0.5f, BASE_H * 0.45f, "OATHBOUND GUARDIAN", 1.9f, {215, 215, 225, 240}, true);
                } else if (bannerTimer > 0) {
                    uint8_t al = static_cast<uint8_t>(std::min(1.0f, bannerTimer) * 255);
                    R.drawText(BASE_W * 0.5f, 120, bannerTitle, 3.6f, {245, 240, 225, al}, true);
                    R.drawText(BASE_W * 0.5f, 158, bannerSub, 1.8f, {212, 172, 82, al}, true);
                }
                if (loreTimer > 0) {
                    R.drawPanel(110, BASE_H - 115, BASE_W - 220, 42);
                    R.drawText(BASE_W * 0.5f, BASE_H - 101, loreText, 1.6f, {245, 240, 228, 255}, true);
                }
            }

            // Cutscene Overlay
            if (inCutscene) {
                R.fillRect(0, 0, BASE_W, 74, {6, 6, 10, 245});
                R.drawPanel(80, BASE_H - 185, BASE_W - 160, 155);
                const auto& cs = cutscenes[activeCutsceneId];
                const auto& ln = cs.lines[csLineIdx];
                R.drawText(BASE_W * 0.5f, 26, cs.title, 2.4f, {212, 172, 82, 255}, true);
                if (ln.portraitId >= 0 && assets.tex[TEX_PORTRAITS]) {
                    R.drawSprite(TEX_PORTRAITS, {ln.portraitId * 256, 0, 256, 256}, {102, BASE_H - 170, 125, 125});
                }
                float tx = (ln.portraitId >= 0) ? 250.0f : 120.0f;
                R.drawText(tx, BASE_H - 165, ln.speaker, 2.2f, {245, 215, 120, 255});
                std::string visText = std::string(ln.text).substr(0, csVisibleChars);
                R.drawText(tx, BASE_H - 125, visText, 1.8f, {240, 238, 232, 255});
                R.drawText(BASE_W - 340, BASE_H - 54, "ENTER/E: NEXT   |   ESC: SKIP", 1.4f, {165, 175, 195, 220});
            }

            if (screen == SCR_PAUSE) {
                R.drawPanel(360, 120, BASE_W - 720, BASE_H - 240);
                R.drawText(BASE_W * 0.5f, 150, "PAUSED", 4.0f, {245, 235, 215, 255}, true);
                const char* po[8] = {"RESUME", "INVENTORY & TALISMANS", "WORLD MAP", "QUEST JOURNAL", "STORY & LORE ARCHIVE", "SETTINGS", "SAVE MANAGEMENT", "SAVE & RETURN TO TITLE"};
                for (int i = 0; i < 8; ++i) R.drawText(BASE_W * 0.5f, 225.0f + i * 38.0f, (menuCursor == i ? "> " : "") + std::string(po[i]), 2.0f, menuCursor == i ? sdl::Color{245, 215, 120, 255} : sdl::Color{215, 220, 235, 230}, true);
            } else if (screen == SCR_INVENTORY) {
                R.drawPanel(140, 80, BASE_W - 280, BASE_H - 160);
                R.drawText(BASE_W * 0.5f, 108, "TALISMANS & EQUIPMENT (PRESS 1-6 TO TOGGLE)", 2.3f, {245, 215, 120, 255}, true);
                for (int i = 0; i < 6; ++i) {
                    float y = 165.0f + i * 62.0f;
                    R.drawText(185, y, "[" + std::to_string(i + 1) + "] " + (P.talismansUnlocked[i] ? TALISMANS[i].name : "??? (LOCKED)") + (P.talismansEquipped[i] ? " [EQUIPPED]" : ""),
                               2.0f, P.talismansEquipped[i] ? sdl::Color{135, 240, 255, 255} : sdl::Color{205, 210, 225, 230});
                    if (P.talismansUnlocked[i]) R.drawText(185, y + 24, TALISMANS[i].desc, 1.5f, {175, 185, 205, 230});
                }
                R.drawText(BASE_W * 0.5f, 560, "HOSHIKIRI KATANA LV." + std::to_string(P.katanaLevel) + "   |   TAB / ESC TO CLOSE", 1.8f, {245, 235, 215, 255}, true);
            } else if (screen == SCR_MAP) {
                R.drawPanel(110, 90, BASE_W - 220, BASE_H - 180);
                R.drawText(BASE_W * 0.5f, 118, "REALMS OF AOKIGAHARA (WORLD MAP)", 2.6f, {245, 215, 120, 255}, true);
                for (int r = 0; r < 9; ++r) {
                    float rx = 150.0f + r * 110.0f;
                    bool here = (r == currentRegion);
                    R.drawPanel(rx, 260, 102, 120, here ? sdl::Color{65, 28, 34, 245} : sdl::Color{22, 24, 34, 235},
                                here ? sdl::Color{255, 220, 110, 255} : sdl::Color{130, 120, 95, 220});
                    R.drawText(rx + 51, 295, std::to_string(r + 1), 2.5f, {245, 240, 228, 255}, true);
                    R.drawText(rx + 51, 340, here ? "YOU" : (r < 6 && bossesDefeated[r] ? "SEALED" : ""), 1.4f, {145, 240, 185, 255}, true);
                    R.drawText(rx + 51, 405, std::string(REGIONS[r].name).substr(0, 12), 1.2f, {205, 210, 225, 230}, true);
                }
                R.drawText(BASE_W * 0.5f, 540, "CURRENT: " + std::string(REGIONS[currentRegion].name) + "   |   M / ESC TO CLOSE", 1.8f, {245, 235, 215, 255}, true);
            } else if (screen == SCR_QUESTS) {
                R.drawPanel(140, 80, BASE_W - 280, BASE_H - 160);
                R.drawText(BASE_W * 0.5f, 108, "CHARACTER QUEST JOURNAL", 2.6f, {245, 215, 120, 255}, true);
                for (int i = 0; i < 6; ++i) {
                    float y = 165.0f + i * 68.0f;
                    const char* st = (questStage[i] == 2) ? "[COMPLETED]" : (questStage[i] == 1 ? "[ACTIVE]" : "[UNDISCOVERED]");
                    sdl::Color sc = (questStage[i] == 2) ? sdl::Color{140, 245, 175, 255} : (questStage[i] == 1 ? sdl::Color{245, 215, 120, 255} : sdl::Color{135, 145, 165, 210});
                    R.drawText(180, y, std::string(QUESTS[i].title) + " (" + QUESTS[i].giver + ") " + st, 1.8f, sc);
                    if (questStage[i] > 0) R.drawText(180, y + 24, questStage[i] == 2 ? QUESTS[i].completeDesc : QUESTS[i].activeDesc, 1.4f, {200, 210, 228, 235});
                }
            } else if (screen == SCR_ENDING_CHOICE) {
                R.drawPanel(180, 150, BASE_W - 360, 400);
                R.drawText(BASE_W * 0.5f, 185, "THE LAST SUN TREMBLES BEFORE YOU", 2.8f, {245, 215, 120, 255}, true);
                R.drawText(BASE_W * 0.5f, 255, "[1] SHATTER THE LAST SUN - FREE THE DEAD & BEAR THE TRUTH", 2.0f, endingChoice == 1 ? sdl::Color{140, 240, 255, 255} : sdl::Color{205, 210, 225, 220}, true);
                R.drawText(BASE_W * 0.5f, 325, "[2] REFORGE THE OATH - PRESERVE THE KINGDOM'S SILENCE", 2.0f, endingChoice == 2 ? sdl::Color{255, 185, 110, 255} : sdl::Color{205, 210, 225, 220}, true);
                R.drawText(BASE_W * 0.5f, 445, "PRESS ENTER TO DECIDE AOKIGAHARA'S FATE", 2.0f, {245, 240, 228, 255}, true);
            } else if (screen == SCR_VICTORY) {
                R.drawPanel(160, 140, BASE_W - 320, 420);
                R.drawText(BASE_W * 0.5f, 185, endingChoice == 1 ? "DAWN OVER AOKIGAHARA" : "OATH OF THE SILENT SUN", 3.8f, {245, 215, 120, 255}, true);
                int sec = static_cast<int>(runTime);
                R.drawText(BASE_W * 0.5f, 280, "PLAYTIME: " + std::to_string(sec / 60) + "M " + std::to_string(sec % 60) + "S   DEATHS: " + std::to_string(P.deaths) + "   COMPLETION: " + std::to_string(buildSaveSnapshot().completionPercent()) + "%", 2.0f, {235, 240, 250, 255}, true);
                R.drawText(BASE_W * 0.5f, 380, "ENTER / R: NEW EXPEDITION   |   ESC: MAIN MENU", 2.0f, {165, 225, 255, 255}, true);
            }
        }

        if (uiToastTimer > 0) {
            R.drawPanel(260, BASE_H - 70, BASE_W - 520, 38);
            R.drawText(BASE_W * 0.5f, BASE_H - 57, uiToast, 1.7f, {245, 240, 228, 255}, true);
        }
        if (fadeAlpha > 0.02f) R.fillRect(0, 0, BASE_W, BASE_H, {6, 6, 10, static_cast<uint8_t>(std::min(1.0f, fadeAlpha) * 255)});

        api.RenderPresent(ren);
        for (int s = 0; s < 512; ++s) prevKeyState[s] = (ks[s] != 0);

        if (cfg.fpsLimit > 0 && !cfg.vsync) {
            uint64_t ec = api.GetPerformanceCounter ? api.GetPerformanceCounter() : api.GetTicks();
            float ems = (static_cast<float>(ec - nowCounter) / static_cast<float>(perfFreq)) * 1000.0f;
            float tms = 1000.0f / static_cast<float>(cfg.fpsLimit);
            if (ems < tms) api.Delay(static_cast<uint32_t>(tms - ems));
        }
    }

    audio.shutdown();
    assets.shutdown();
    api.DestroyRenderer(ren);
    api.DestroyWindow(win);
    api.Quit();
    return 0;
}
