#pragma once
#include "sdl_api.hpp"
#include "config.hpp"
#include <cstdio>

enum TextureId {
    TEX_PLAYER = 0,
    TEX_ENEMIES,
    TEX_BOSS_FALSE,
    TEX_BOSS_MANTIS,
    TEX_BOSS_HOLLOW,
    TEX_TILES,
    TEX_BG0,
    TEX_BG1,
    TEX_BG2,
    TEX_COUNT
};

struct AssetManager {
    sdl::API* api = nullptr;
    void* ren = nullptr;
    void* tex[TEX_COUNT]{};
    bool imgReady = false;
    int loadedCount = 0;

    bool init(sdl::API* a, void* r, const GameSettings& cfg) {
        api = a;
        ren = r;
        if (api->IMG_Init) {
            imgReady = (api->IMG_Init(sdl::IMG_INIT_PNG) & sdl::IMG_INIT_PNG) != 0;
        }
        reloadTextures(cfg);
        return loadedCount > 0;
    }

    void applyFilteringHint(const GameSettings& cfg) {
        if (!api->SetHint) return;
        const char* val = (cfg.texFiltering == 0) ? "0" : (cfg.texFiltering == 2 ? "2" : "1");
        api->SetHint("SDL_RENDER_SCALE_QUALITY", val);
    }

    void reloadTextures(const GameSettings& cfg) {
        destroyAll();
        if (!imgReady || !api->IMG_Load || !api->CreateTextureFromSurface) return;
        applyFilteringHint(cfg);

        static const char* PATHS[TEX_COUNT] = {
            "assets/sprites/player_sheet.png",
            "assets/sprites/enemies_sheet.png",
            "assets/sprites/boss_false_knight.png",
            "assets/sprites/boss_mantis_sovereign.png",
            "assets/sprites/boss_hollow_sovereign.png",
            "assets/sprites/tiles_props.png",
            "assets/backgrounds/bg_biome0.png",
            "assets/backgrounds/bg_biome1.png",
            "assets/backgrounds/bg_biome2.png"
        };

        loadedCount = 0;
        for (int i = 0; i < TEX_COUNT; ++i) {
            void* surf = api->IMG_Load(PATHS[i]);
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
            if (tex[i] && api && api->DestroyTexture) {
                api->DestroyTexture(tex[i]);
                tex[i] = nullptr;
            }
        }
    }

    void shutdown() {
        destroyAll();
        if (imgReady && api && api->IMG_Quit) {
            api->IMG_Quit();
            imgReady = false;
        }
    }
};
