#pragma once
#include <cstdint>
#include <cstdio>
#include <cstring>

constexpr uint32_t VH_SAVE_MAGIC = 0x56485332u; // VHS2
constexpr uint32_t VH_SAVE_VER = 2;

struct SaveSlotData {
    uint32_t magic = VH_SAVE_MAGIC;
    uint32_t version = VH_SAVE_VER;
    uint32_t checksum = 0;

    bool occupied = false;
    float playtime = 0.0f;
    int deaths = 0;
    int biome = 0;

    float px = 256.0f, py = 1052.0f;
    float benchX = 256.0f, benchY = 1052.0f;
    int hp = 5, maxHp = 5, soul = 33, geo = 0;

    bool shadowDash = false;
    bool mantisMastery = false;
    bool abyssShriek = false;
    bool charmUnlocked[6]{true, false, false, false, false, false};
    bool charmEquipped[6]{true, false, false, false, false, false};
    bool relicFound[4]{false, false, false, false};
    bool bossDefeated[3]{false, false, false};
    bool miniBossDefeated[2]{false, false};
    bool secretWallBroken[3]{false, false, false};

    int completionPercent() const {
        int pts = 0, total = 15;
        for (int i = 0; i < 3; ++i) if (bossDefeated[i]) pts += 2;
        for (int i = 0; i < 2; ++i) if (miniBossDefeated[i]) pts += 1;
        for (int i = 0; i < 6; ++i) if (charmUnlocked[i]) pts += 1;
        if (abyssShriek) pts += 1;
        return (pts * 100) / total;
    }
};

inline uint32_t fnv1aSave(const uint8_t* data, size_t len) {
    uint32_t h = 2166136261u;
    for (size_t i = 0; i < len; ++i) {
        h ^= data[i];
        h *= 16777619u;
    }
    return h;
}

inline void saveSlotPath(int slot, char* out, size_t cap) {
    std::snprintf(out, cap, "saves/slot%d.sav", slot + 1);
}

inline bool writeSaveSlot(int slot, SaveSlotData data) {
    if (slot < 0 || slot >= 3) return false;
    char path[64];
    saveSlotPath(slot, path, sizeof(path));
    data.magic = VH_SAVE_MAGIC;
    data.version = VH_SAVE_VER;
    data.occupied = true;
    data.checksum = 0;
    data.checksum = fnv1aSave(reinterpret_cast<const uint8_t*>(&data), sizeof(data));

    // Atomic-style write via temp file to protect existing save on failure
    char tmpPath[80];
    std::snprintf(tmpPath, sizeof(tmpPath), "%s.tmp", path);
    FILE* f = std::fopen(tmpPath, "wb");
    if (!f) return false;
    size_t wr = std::fwrite(&data, sizeof(data), 1, f);
    std::fclose(f);
    if (wr != 1) { std::remove(tmpPath); return false; }
    std::remove(path);
    std::rename(tmpPath, path);
    return true;
}

inline bool readSaveSlot(int slot, SaveSlotData& out) {
    if (slot < 0 || slot >= 3) return false;
    char path[64];
    saveSlotPath(slot, path, sizeof(path));
    FILE* f = std::fopen(path, "rb");
    if (!f) return false;
    SaveSlotData tmp;
    size_t rd = std::fread(&tmp, sizeof(tmp), 1, f);
    std::fclose(f);
    if (rd != 1 || tmp.magic != VH_SAVE_MAGIC || tmp.version != VH_SAVE_VER) return false;
    uint32_t savedSum = tmp.checksum;
    tmp.checksum = 0;
    if (fnv1aSave(reinterpret_cast<const uint8_t*>(&tmp), sizeof(tmp)) != savedSum) return false;
    tmp.checksum = savedSum;
    out = tmp;
    return true;
}

inline void deleteSaveSlot(int slot) {
    if (slot < 0 || slot >= 3) return;
    char path[64];
    saveSlotPath(slot, path, sizeof(path));
    std::remove(path);
}
