#pragma once
#include "sdl_api.hpp"
#include "config.hpp"
#include "assets.hpp"
#include "world.hpp"
#include "entities.hpp"
#include <algorithm>
#include <cmath>
#include <string>
#include <vector>

struct Glyph5x7 { char ch; uint8_t rows[7]; };

static const Glyph5x7 FONT_5X7[] = {
    {' ', {0x00,0x00,0x00,0x00,0x00,0x00,0x00}},
    {'!', {0x04,0x04,0x04,0x04,0x04,0x00,0x04}},
    {'"', {0x0A,0x0A,0x00,0x00,0x00,0x00,0x00}},
    {'%', {0x19,0x1A,0x04,0x04,0x0B,0x13,0x00}},
    {'\'',{0x04,0x04,0x08,0x00,0x00,0x00,0x00}},
    {'(', {0x02,0x04,0x08,0x08,0x08,0x04,0x02}},
    {')', {0x08,0x04,0x02,0x02,0x02,0x04,0x08}},
    {'+', {0x00,0x04,0x04,0x1F,0x04,0x04,0x00}},
    {',', {0x00,0x00,0x00,0x00,0x04,0x04,0x08}},
    {'-', {0x00,0x00,0x00,0x1F,0x00,0x00,0x00}},
    {'.', {0x00,0x00,0x00,0x00,0x00,0x04,0x04}},
    {'/', {0x01,0x02,0x02,0x04,0x08,0x08,0x10}},
    {'0', {0x0E,0x11,0x13,0x15,0x19,0x11,0x0E}},
    {'1', {0x04,0x0C,0x04,0x04,0x04,0x04,0x0E}},
    {'2', {0x0E,0x11,0x01,0x02,0x04,0x08,0x1F}},
    {'3', {0x1F,0x02,0x04,0x02,0x01,0x11,0x0E}},
    {'4', {0x02,0x06,0x0A,0x12,0x1F,0x02,0x02}},
    {'5', {0x1F,0x10,0x1E,0x01,0x01,0x11,0x0E}},
    {'6', {0x06,0x08,0x10,0x1E,0x11,0x11,0x0E}},
    {'7', {0x1F,0x01,0x02,0x04,0x08,0x08,0x08}},
    {'8', {0x0E,0x11,0x11,0x0E,0x11,0x11,0x0E}},
    {'9', {0x0E,0x11,0x11,0x0F,0x01,0x02,0x0C}},
    {':', {0x00,0x04,0x04,0x00,0x04,0x04,0x00}},
    {'<', {0x02,0x04,0x08,0x10,0x08,0x04,0x02}},
    {'>', {0x08,0x04,0x02,0x01,0x02,0x04,0x08}},
    {'?', {0x0E,0x11,0x01,0x02,0x04,0x00,0x04}},
    {'[', {0x0E,0x08,0x08,0x08,0x08,0x08,0x0E}},
    {']', {0x0E,0x02,0x02,0x02,0x02,0x02,0x0E}},
    {'|', {0x04,0x04,0x04,0x04,0x04,0x04,0x04}},
    {'_', {0x00,0x00,0x00,0x00,0x00,0x00,0x1F}},
    {'A', {0x0E,0x11,0x11,0x1F,0x11,0x11,0x11}},
    {'B', {0x1E,0x11,0x11,0x1E,0x11,0x11,0x1E}},
    {'C', {0x0E,0x11,0x10,0x10,0x10,0x11,0x0E}},
    {'D', {0x1C,0x12,0x11,0x11,0x11,0x12,0x1C}},
    {'E', {0x1F,0x10,0x10,0x1E,0x10,0x10,0x1F}},
    {'F', {0x1F,0x10,0x10,0x1E,0x10,0x10,0x10}},
    {'G', {0x0E,0x11,0x10,0x17,0x11,0x11,0x0F}},
    {'H', {0x11,0x11,0x11,0x1F,0x11,0x11,0x11}},
    {'I', {0x0E,0x04,0x04,0x04,0x04,0x04,0x0E}},
    {'J', {0x07,0x02,0x02,0x02,0x02,0x12,0x0C}},
    {'K', {0x11,0x12,0x14,0x18,0x14,0x12,0x11}},
    {'L', {0x10,0x10,0x10,0x10,0x10,0x10,0x1F}},
    {'M', {0x11,0x1B,0x15,0x15,0x11,0x11,0x11}},
    {'N', {0x11,0x11,0x19,0x15,0x13,0x11,0x11}},
    {'O', {0x0E,0x11,0x11,0x11,0x11,0x11,0x0E}},
    {'P', {0x1E,0x11,0x11,0x1E,0x10,0x10,0x10}},
    {'Q', {0x0E,0x11,0x11,0x11,0x15,0x12,0x0D}},
    {'R', {0x1E,0x11,0x11,0x1E,0x14,0x12,0x11}},
    {'S', {0x0F,0x10,0x10,0x0E,0x01,0x01,0x1E}},
    {'T', {0x1F,0x04,0x04,0x04,0x04,0x04,0x04}},
    {'U', {0x11,0x11,0x11,0x11,0x11,0x11,0x0E}},
    {'V', {0x11,0x11,0x11,0x11,0x11,0x0A,0x04}},
    {'W', {0x11,0x11,0x11,0x15,0x15,0x1B,0x11}},
    {'X', {0x11,0x11,0x0A,0x04,0x0A,0x11,0x11}},
    {'Y', {0x11,0x11,0x0A,0x04,0x04,0x04,0x04}},
    {'Z', {0x1F,0x01,0x02,0x04,0x08,0x10,0x1F}},
};

struct Renderer2D {
    sdl::API* api = nullptr;
    void* ren = nullptr;
    AssetManager* assets = nullptr;

    void setColor(sdl::Color c) const { api->SetRenderDrawColor(ren, c.r, c.g, c.b, c.a); }

    void fillRect(float x, float y, float w, float h, sdl::Color c) const {
        sdl::Rect r{static_cast<int>(x), static_cast<int>(y), static_cast<int>(w), static_cast<int>(h)};
        setColor(c);
        api->RenderFillRect(ren, &r);
    }

    void drawRect(float x, float y, float w, float h, sdl::Color c) const {
        sdl::Rect r{static_cast<int>(x), static_cast<int>(y), static_cast<int>(w), static_cast<int>(h)};
        setColor(c);
        api->RenderDrawRect(ren, &r);
    }

    void fillTri(float x1, float y1, float x2, float y2, float x3, float y3, sdl::Color c) const {
        sdl::Vertex v[3] = {{{x1, y1}, c, {0, 0}}, {{x2, y2}, c, {0, 0}}, {{x3, y3}, c, {0, 0}}};
        api->RenderGeometry(ren, nullptr, v, 3, nullptr, 0);
    }

    void fillCircle(float cx, float cy, float radius, sdl::Color c, int segs = 14) const {
        if (radius <= 0.5f) return;
        std::vector<sdl::Vertex> verts(segs + 2);
        std::vector<int> idx(segs * 3);
        verts[0] = {{cx, cy}, c, {0, 0}};
        for (int i = 0; i <= segs; ++i) {
            float ang = (6.2831853f * i) / segs;
            verts[i + 1] = {{cx + std::cos(ang) * radius, cy + std::sin(ang) * radius}, c, {0, 0}};
        }
        for (int i = 0; i < segs; ++i) {
            idx[i * 3] = 0; idx[i * 3 + 1] = i + 1; idx[i * 3 + 2] = i + 2;
        }
        api->RenderGeometry(ren, nullptr, verts.data(), static_cast<int>(verts.size()),
                            idx.data(), static_cast<int>(idx.size()));
    }

    void drawGlow(float cx, float cy, float radius, sdl::Color c, int segs = 16) const {
        if (radius <= 1.0f || c.a == 0) return;
        std::vector<sdl::Vertex> verts(segs + 2);
        std::vector<int> idx(segs * 3);
        verts[0] = {{cx, cy}, c, {0, 0}};
        sdl::Color edge{c.r, c.g, c.b, 0};
        for (int i = 0; i <= segs; ++i) {
            float ang = (6.2831853f * i) / segs;
            verts[i + 1] = {{cx + std::cos(ang) * radius, cy + std::sin(ang) * radius}, edge, {0, 0}};
        }
        for (int i = 0; i < segs; ++i) {
            idx[i * 3] = 0; idx[i * 3 + 1] = i + 1; idx[i * 3 + 2] = i + 2;
        }
        api->RenderGeometry(ren, nullptr, verts.data(), static_cast<int>(verts.size()),
                            idx.data(), static_cast<int>(idx.size()));
    }

    void drawSlashArc(float cx, float cy, float rInner, float rOuter,
                      float aStart, float aEnd, sdl::Color c) const {
        constexpr int SEGS = 12;
        std::vector<sdl::Vertex> verts((SEGS + 1) * 2);
        std::vector<int> idx;
        idx.reserve(SEGS * 6);
        for (int i = 0; i <= SEGS; ++i) {
            float u = static_cast<float>(i) / SEGS;
            float a = aStart + (aEnd - aStart) * u;
            float taper = std::sin(3.14159f * u);
            float r1 = rInner + (rOuter - rInner) * (1.0f - taper) * 0.45f;
            float r2 = rOuter * (0.72f + 0.28f * taper);
            uint8_t al = static_cast<uint8_t>(c.a * (0.35f + 0.65f * taper));
            sdl::Color vc{c.r, c.g, c.b, al};
            verts[i * 2]     = {{cx + std::cos(a) * r1, cy + std::sin(a) * r1}, vc, {0, 0}};
            verts[i * 2 + 1] = {{cx + std::cos(a) * r2, cy + std::sin(a) * r2}, vc, {0, 0}};
        }
        for (int i = 0; i < SEGS; ++i) {
            int b = i * 2;
            idx.push_back(b); idx.push_back(b + 1); idx.push_back(b + 3);
            idx.push_back(b); idx.push_back(b + 3); idx.push_back(b + 2);
        }
        api->RenderGeometry(ren, nullptr, verts.data(), static_cast<int>(verts.size()),
                            idx.data(), static_cast<int>(idx.size()));
    }

    void drawSprite(int texId, const sdl::Rect& src, const sdl::FRect& dst,
                    bool flipX = false, double angle = 0.0,
                    sdl::Color mod = {255, 255, 255, 255}, bool flipY = false) const {
        if (!assets || !assets->tex[texId] || !api->RenderCopyExF) return;
        void* t = assets->tex[texId];
        if (api->SetTextureColorMod) api->SetTextureColorMod(t, mod.r, mod.g, mod.b);
        if (api->SetTextureAlphaMod) api->SetTextureAlphaMod(t, mod.a);
        int flip = (flipX ? sdl::FLIP_HORIZONTAL : 0) | (flipY ? sdl::FLIP_VERTICAL : 0);
        api->RenderCopyExF(ren, t, &src, &dst, angle, nullptr, flip);
    }

    void drawText(float x, float y, const std::string& text, float scale, sdl::Color c,
                  bool centered = false, bool shadow = true) const {
        float charW = 6.0f * scale;
        float startX = centered ? (x - (text.size() * charW - scale) * 0.5f) : x;
        if (shadow) {
            float sx = startX + std::max(1.0f, scale * 0.55f);
            float sy = y + std::max(1.0f, scale * 0.55f);
            sdl::Color sc{8, 10, 16, static_cast<uint8_t>(c.a * 0.85f)};
            drawText(sx, sy, text, scale, sc, false, false);
        }
        float curX = startX, curY = y;
        for (char raw : text) {
            if (raw == '\n') { curX = startX; curY += 9.0f * scale; continue; }
            char ch = (raw >= 'a' && raw <= 'z') ? static_cast<char>(raw - 32) : raw;
            const Glyph5x7* g = &FONT_5X7[0];
            for (const auto& entry : FONT_5X7) {
                if (entry.ch == ch) { g = &entry; break; }
            }
            for (int r = 0; r < 7; ++r) {
                for (int col = 0; col < 5; ++col) {
                    if (g->rows[r] & (1 << (4 - col))) {
                        fillRect(curX + col * scale, curY + r * scale, scale + 0.5f, scale + 0.5f, c);
                    }
                }
            }
            curX += charW;
        }
    }

    // Select Player sprite sheet cell (row, col) from animation state
    static void playerAnimCell(const Player& P, int& outRow, int& outCol) {
        int tick4 = static_cast<int>(P.animTime * 8.0f) % 4;
        switch (P.animState) {
            case ANIM_IDLE:       outRow = 0; outCol = tick4; break;
            case ANIM_WALK:       outRow = 0; outCol = 4 + tick4; break;
            case ANIM_JUMP_ANTIC: outRow = 1; outCol = 0; break;
            case ANIM_JUMP_UP:    outRow = 1; outCol = 1; break;
            case ANIM_FALL:       outRow = 1; outCol = 2; break;
            case ANIM_LAND:       outRow = 1; outCol = 3; break;
            case ANIM_WALL_SLIDE: outRow = 1; outCol = 4; break;
            case ANIM_WALL_JUMP:  outRow = 1; outCol = 5; break;
            case ANIM_DASH_ANTIC: outRow = 1; outCol = 6; break;
            case ANIM_DASH:       outRow = 1; outCol = 7; break;
            case ANIM_ATK1:       outRow = 2; outCol = (P.attackTimer > 0.08f ? 0 : 1); break;
            case ANIM_ATK2:       outRow = 2; outCol = (P.attackTimer > 0.08f ? 2 : 3); break;
            case ANIM_ATK3:       outRow = 2; outCol = (P.attackTimer > 0.09f ? 4 : 5); break;
            case ANIM_ATK_UP:     outRow = 2; outCol = 6; break;
            case ANIM_ATK_DOWN:   outRow = 2; outCol = 7; break;
            case ANIM_SPELL:      outRow = 3; outCol = (P.spellTimer > 0.1f ? 0 : 1); break;
            case ANIM_HEAL:       outRow = 3; outCol = 2 + (static_cast<int>(P.focusTimer * 6.0f) % 2); break;
            case ANIM_HURT:       outRow = 3; outCol = 4 + (P.flash > 0.12f ? 0 : 1); break;
            case ANIM_DEATH:      outRow = 3; outCol = 6; break;
            case ANIM_VICTORY:    outRow = 3; outCol = 7; break;
            case ANIM_DIVE:       outRow = 4; outCol = 2 + (static_cast<int>(P.animTime * 10.0f) % 2); break;
        }
    }
};
