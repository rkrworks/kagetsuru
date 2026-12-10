#pragma once
#include "sdl_api.hpp"
#include "config.hpp"
#include <cstdio>
#include <string>

enum TextureId {
    TEX_KAGE = 0,
    TEX_YOKAI,
    TEX_BOSS_ONI,
    TEX_BOSS_KITSUNE,
    TEX_BOSS_KARAKURI,
    TEX_BOSS_YUKI,
    TEX_BOSS_AKATSUKI,
    TEX_BOSS_MUNETAKA,
    TEX_NPCS,
    TEX_PORTRAITS,
    TEX_TILES,
    TEX_BG0, TEX_BG1, TEX_BG2, TEX_BG3, TEX_BG4, TEX_BG5, TEX_BG6, TEX_BG7, TEX_BG8,
    TEX_COUNT
};

inline std::string resolveAssetBase() {
    const char* candidates[3] = {"game/", "", "../game/"};
    for (const char* c : candidates) {
        FILE* f = std::fopen((std::string(c) + "assets/sprites/kage_sheet.png").c_str(), "rb");
        if (f) { std::fclose(f); return c; }
    }
    return "game/";
}

struct AssetManager {
    sdl::API* api = nullptr;
    void* ren = nullptr;
    void* tex[TEX_COUNT]{};
    bool imgReady = false;
    int loadedCount = 0;
    std::string baseDir;

    bool init(sdl::API* a, void* r, const GameSettings& cfg) {
        api = a; ren = r;
        baseDir = resolveAssetBase();
        if (api->IMG_Init) imgReady = (api->IMG_Init(sdl::IMG_INIT_PNG) & sdl::IMG_INIT_PNG) != 0;
        reloadTextures(cfg);
        return loadedCount > 0;
    }

    void reloadTextures(const GameSettings& cfg) {
        destroyAll();
        if (!imgReady || !api->IMG_Load || !api->CreateTextureFromSurface) return;
        if (api->SetHint) {
            const char* fv = (!cfg.antiAlias || cfg.spriteFiltering == 0) ? "0" :
                             (cfg.spriteFiltering == 2 ? "2" : "1");
            api->SetHint("SDL_RENDER_SCALE_QUALITY", fv);
        }
        static const char* FILES[TEX_COUNT] = {
            "assets/sprites/kage_sheet.png",
            "assets/sprites/yokai_enemies.png",
            "assets/sprites/boss_onigashira.png",
            "assets/sprites/boss_kitsune.png",
            "assets/sprites/boss_karakuri.png",
            "assets/sprites/boss_yukikenshi.png",
            "assets/sprites/boss_akatsuki.png",
            "assets/sprites/boss_munetaka.png",
            "assets/sprites/npcs_sheet.png",
            "assets/portraits/portraits.png",
            "assets/sprites/world_tiles.png",
            "assets/backgrounds/bg_0.png", "assets/backgrounds/bg_1.png", "assets/backgrounds/bg_2.png",
            "assets/backgrounds/bg_3.png", "assets/backgrounds/bg_4.png", "assets/backgrounds/bg_5.png",
            "assets/backgrounds/bg_6.png", "assets/backgrounds/bg_7.png", "assets/backgrounds/bg_8.png"
        };
        loadedCount = 0;
        for (int i = 0; i < TEX_COUNT; ++i) {
            void* surf = api->IMG_Load((baseDir + FILES[i]).c_str());
            if (surf) {
                tex[i] = api->CreateTextureFromSurface(ren, surf);
                api->FreeSurface(surf);
                if (tex[i]) {
                    if (api->SetTextureBlendMode) api->SetTextureBlendMode(tex[i], sdl::BLENDMODE_BLEND);
                    loadedCount++;
                }
            }
        }
    }

    void destroyAll() {
        for (int i = 0; i < TEX_COUNT; ++i) {
            if (tex[i] && api && api->DestroyTexture) { api->DestroyTexture(tex[i]); tex[i] = nullptr; }
        }
    }

    void shutdown() {
        destroyAll();
        if (imgReady && api && api->IMG_Quit) { api->IMG_Quit(); imgReady = false; }
    }
};
