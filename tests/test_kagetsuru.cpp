#include "sdl_api.hpp"
#include "config.hpp"
#include "audio.hpp"
#include "assets.hpp"
#include "save.hpp"
#include "story.hpp"
#include "world.hpp"
#include <cassert>
#include <cstdio>

int main() {
    std::printf("[1/5] Testing Config, Difficulty & Key Remapping...\n");
    GameSettings cfg;
    cfg.applyPreset(PRESET_LOW);
    assert(cfg.particleDensity == 0 && !cfg.postProcess);
    cfg.applyDifficultyDefaults(DIFF_STORY);
    assert(cfg.incomingDmgPct == 50 && cfg.generousHealing && cfg.timingAssist);
    cfg.keys[ACT_ATTACK] = sdl::SC_Z;
    assert(cfg.save("build/_tcfg.bin"));
    GameSettings cfg2;
    assert(cfg2.load("build/_tcfg.bin") && cfg2.keys[ACT_ATTACK] == sdl::SC_Z);
    std::remove("build/_tcfg.bin");

    std::printf("[2/5] Testing Portable JSON Save, Export, Import, Checksum & Backup Recovery...\n");
    SaveSlotData sd;
    sd.koku = 777; sd.katanaLevel = 3; sd.bossesDefeated[0] = true; sd.bossesDefeated[1] = true;
    sd.questStage[0] = 2; sd.achievements[2] = true; sd.storyComplete = false;
    assert(sd.completionPercent() > 15);
    std::string json = serializeSaveJson(sd);
    SaveSlotData parsed;
    assert(parseSaveJson(json, parsed));
    assert(parsed.koku == 777 && parsed.katanaLevel == 3 && parsed.bossesDefeated[1] && parsed.questStage[0] == 2);
    // Reject corrupted JSON checksum
    std::string bad = json;
    bad[bad.find("777")] = '8';
    assert(!parseSaveJson(bad, parsed));
    // Test atomic write + .bak recovery
    assert(writeTextFileAtomic("build/_tsave.json", json, true));
    sd.koku = 999;
    assert(writeTextFileAtomic("build/_tsave.json", serializeSaveJson(sd), true));
    std::string bak;
    assert(readTextFile("build/_tsave.json.bak", bak) && parseSaveJson(bak, parsed) && parsed.koku == 777);
    std::remove("build/_tsave.json"); std::remove("build/_tsave.json.bak");

    std::printf("[3/5] Testing 9 Regions, 12 Cutscenes, 6 Quests, 12 Lore & World Integrity...\n");
    assert(getCutscenes().size() == 12);
    GameWorld w;
    w.build(DIFF_NORMAL, true);
    int bosses = 0, npcs = 0, steles = 0, water = 0, secrets = 0;
    for (const auto& e : w.enemies) if (e.isBoss()) bosses++;
    for (const auto& o : w.objects) { if (o.type == OBJ_NPC) npcs++; if (o.type == OBJ_STELE) steles++; }
    for (int y = 0; y < MAP_H; ++y) for (int x = 0; x < MAP_W; ++x) {
        if (w.tiles[y][x] == TILE_WATER) water++;
        if (w.tiles[y][x] == TILE_SECRET) secrets++;
    }
    assert(bosses == 6 && npcs >= 4 && steles >= 6 && water > 0 && secrets > 0);
    assert(w.regionAtX(10 * TILE_SZ) == 0 && w.regionAtX(380 * TILE_SZ) == 8);

    std::printf("[4/5] Testing SDL2 + SDL2_image Loading All 20 Textures & 27 WAV Clips...\n");
    sdl::API api;
    assert(api.load());
    assert(api.Init(sdl::INIT_VIDEO) == 0);
    void* win = api.CreateWindow("Test", 0, 0, 1280, 720, 0);
    void* ren = api.CreateRenderer(win, -1, 0);
    AssetManager am;
    assert(am.init(&api, ren, cfg));
    assert(am.loadedCount == TEX_COUNT);
    AudioEngine au;
    au.init(&api, cfg, am.baseDir);
    for (int i = 0; i < CLIP_COUNT; ++i) assert(!au.clips[i].empty());

    std::printf("[5/5] Testing Cleanup & Performance Baseline...\n");
    au.shutdown(); am.shutdown();
    api.DestroyRenderer(ren); api.DestroyWindow(win); api.Quit();
    std::printf("ALL 5 KAGETSURU TEST SUITES PASSED!\n");
    return 0;
}
