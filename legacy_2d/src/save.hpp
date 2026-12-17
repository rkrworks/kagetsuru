#pragma once
#include "config.hpp"
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <string>
#include <vector>

constexpr int KAG_SAVE_SCHEMA = 2;
constexpr const char* KAG_GAME_VERSION = "2.0.0";

struct SaveSlotData {
    int schemaVersion = KAG_SAVE_SCHEMA;
    std::string gameVersion = KAG_GAME_VERSION;
    std::string timestamp;
    uint32_t checksum = 0;

    bool occupied = false;
    float playtimeSec = 0.0f;
    int deaths = 0;
    int region = 0;
    int difficulty = DIFF_NORMAL;

    float px = 224.0f, py = 1048.0f;
    float checkpointX = 224.0f, checkpointY = 1048.0f;
    int hp = 6, maxHp = 6;
    int spirit = 40, maxSpirit = 100;
    int healsLeft = 3, maxHeals = 3;
    int koku = 0; // Currency
    int katanaLevel = 1; // 1..4

    // Abilities & Progression
    bool airDash = false;
    bool galeStep = false;
    bool spiritSlash = false;
    bool veilDive = false;
    bool storyComplete = false;
    int endingChosen = 0; // 0=none, 1=Shatter the Sun, 2=Reforge Oath

    bool talismansUnlocked[6]{true, false, false, false, false, false};
    bool talismansEquipped[6]{true, false, false, false, false, false};
    bool relics[6]{};
    bool bossesDefeated[6]{};
    bool cutscenesSeen[12]{};
    bool loreUnlocked[12]{};
    int questStage[6]{}; // 0=unstarted, 1=active, 2=completed
    bool achievements[10]{};
    bool secretsBroken[4]{};

    int completionPercent() const {
        int pts = 0, total = 34;
        for (bool b : bossesDefeated) if (b) pts += 2;
        for (bool t : talismansUnlocked) if (t) pts += 1;
        for (bool r : relics) if (r) pts += 1;
        for (int q : questStage) if (q >= 2) pts += 1;
        for (bool s : secretsBroken) if (s) pts += 1;
        return std::min(100, (pts * 100) / total);
    }
};

inline uint32_t fnv1aStr(const std::string& s) {
    uint32_t h = 2166136261u;
    for (unsigned char c : s) { h ^= c; h *= 16777619u; }
    return h;
}

inline std::string currentIsoTimestamp() {
    std::time_t t = std::time(nullptr);
    char buf[64]{};
    if (std::tm* tm = std::localtime(&t)) {
        std::snprintf(buf, sizeof(buf), "%04d-%02d-%02d %02d:%02d",
                      tm->tm_year + 1900, tm->tm_mon + 1, tm->tm_mday, tm->tm_hour, tm->tm_min);
    }
    return buf;
}

inline std::string serializeSaveBody(const SaveSlotData& d) {
    auto bstr = [](const bool* arr, int n) {
        std::string r = "[";
        for (int i = 0; i < n; ++i) { r += (arr[i] ? "true" : "false"); if (i + 1 < n) r += ","; }
        return r + "]";
    };
    auto istr = [](const int* arr, int n) {
        std::string r = "[";
        for (int i = 0; i < n; ++i) { r += std::to_string(arr[i]); if (i + 1 < n) r += ","; }
        return r + "]";
    };
    std::string j = "{\n";
    j += "  \"schemaVersion\": " + std::to_string(KAG_SAVE_SCHEMA) + ",\n";
    j += "  \"gameVersion\": \"" + d.gameVersion + "\",\n";
    j += "  \"timestamp\": \"" + d.timestamp + "\",\n";
    j += "  \"playtimeSec\": " + std::to_string(static_cast<int>(d.playtimeSec)) + ",\n";
    j += "  \"deaths\": " + std::to_string(d.deaths) + ",\n";
    j += "  \"region\": " + std::to_string(d.region) + ",\n";
    j += "  \"difficulty\": " + std::to_string(d.difficulty) + ",\n";
    j += "  \"px\": " + std::to_string(static_cast<int>(d.px)) + ",\n";
    j += "  \"py\": " + std::to_string(static_cast<int>(d.py)) + ",\n";
    j += "  \"checkpointX\": " + std::to_string(static_cast<int>(d.checkpointX)) + ",\n";
    j += "  \"checkpointY\": " + std::to_string(static_cast<int>(d.checkpointY)) + ",\n";
    j += "  \"hp\": " + std::to_string(d.hp) + ",\n";
    j += "  \"maxHp\": " + std::to_string(d.maxHp) + ",\n";
    j += "  \"spirit\": " + std::to_string(d.spirit) + ",\n";
    j += "  \"maxSpirit\": " + std::to_string(d.maxSpirit) + ",\n";
    j += "  \"healsLeft\": " + std::to_string(d.healsLeft) + ",\n";
    j += "  \"maxHeals\": " + std::to_string(d.maxHeals) + ",\n";
    j += "  \"koku\": " + std::to_string(d.koku) + ",\n";
    j += "  \"katanaLevel\": " + std::to_string(d.katanaLevel) + ",\n";
    j += "  \"airDash\": " + std::string(d.airDash ? "true" : "false") + ",\n";
    j += "  \"galeStep\": " + std::string(d.galeStep ? "true" : "false") + ",\n";
    j += "  \"spiritSlash\": " + std::string(d.spiritSlash ? "true" : "false") + ",\n";
    j += "  \"veilDive\": " + std::string(d.veilDive ? "true" : "false") + ",\n";
    j += "  \"storyComplete\": " + std::string(d.storyComplete ? "true" : "false") + ",\n";
    j += "  \"endingChosen\": " + std::to_string(d.endingChosen) + ",\n";
    j += "  \"talismansUnlocked\": " + bstr(d.talismansUnlocked, 6) + ",\n";
    j += "  \"talismansEquipped\": " + bstr(d.talismansEquipped, 6) + ",\n";
    j += "  \"relics\": " + bstr(d.relics, 6) + ",\n";
    j += "  \"bossesDefeated\": " + bstr(d.bossesDefeated, 6) + ",\n";
    j += "  \"cutscenesSeen\": " + bstr(d.cutscenesSeen, 12) + ",\n";
    j += "  \"loreUnlocked\": " + bstr(d.loreUnlocked, 12) + ",\n";
    j += "  \"questStage\": " + istr(d.questStage, 6) + ",\n";
    j += "  \"achievements\": " + bstr(d.achievements, 10) + ",\n";
    j += "  \"secretsBroken\": " + bstr(d.secretsBroken, 4) + "\n";
    j += "}";
    return j;
}

inline std::string serializeSaveJson(SaveSlotData d) {
    if (d.timestamp.empty()) d.timestamp = currentIsoTimestamp();
    std::string body = serializeSaveBody(d);
    uint32_t sum = fnv1aStr(body);
    // Wrap with checksum + body
    std::string out = "{\n  \"checksum\": " + std::to_string(sum) + ",\n  \"payload\": " + body + "\n}\n";
    return out;
}

inline bool parseSaveJson(const std::string& raw, SaveSlotData& out) {
    auto findVal = [&](const std::string& src, const std::string& key, std::string& valOut) -> bool {
        std::string pat = "\"" + key + "\":";
        size_t pos = src.find(pat);
        if (pos == std::string::npos) return false;
        pos += pat.size();
        while (pos < src.size() && (src[pos] == ' ' || src[pos] == '\n' || src[pos] == '\r')) pos++;
        if (pos >= src.size()) return false;
        if (src[pos] == '"') {
            size_t end = src.find('"', pos + 1);
            if (end == std::string::npos) return false;
            valOut = src.substr(pos + 1, end - pos - 1);
            return true;
        }
        if (src[pos] == '[') {
            size_t end = src.find(']', pos);
            if (end == std::string::npos) return false;
            valOut = src.substr(pos + 1, end - pos - 1);
            return true;
        }
        size_t end = src.find_first_of(",\n}", pos);
        valOut = src.substr(pos, end - pos);
        return true;
    };

    // Extract checksum and payload object
    std::string csumStr;
    if (!findVal(raw, "checksum", csumStr)) return false;
    uint32_t expectedSum = static_cast<uint32_t>(std::strtoul(csumStr.c_str(), nullptr, 10));

    size_t pPos = raw.find("\"payload\":");
    if (pPos == std::string::npos) return false;
    size_t bOpen = raw.find('{', pPos);
    size_t bClose = raw.rfind('}');
    if (bOpen == std::string::npos || bClose == std::string::npos || bClose <= bOpen) return false;
    // Payload ends at the second-to-last '}'
    size_t pClose = raw.rfind('}', bClose - 1);
    if (pClose == std::string::npos || pClose <= bOpen) return false;
    std::string payload = raw.substr(bOpen, pClose - bOpen + 1);

    if (fnv1aStr(payload) != expectedSum) return false;

    SaveSlotData d;
    d.occupied = true;
    std::string v;
    if (!findVal(payload, "schemaVersion", v)) return false;
    int sch = std::atoi(v.c_str());
    if (sch < 1 || sch > KAG_SAVE_SCHEMA) return false;
    d.schemaVersion = KAG_SAVE_SCHEMA; // Migration v1 -> v2 safe defaults preserved

    if (findVal(payload, "gameVersion", v)) d.gameVersion = v;
    if (findVal(payload, "timestamp", v)) d.timestamp = v;
    if (findVal(payload, "playtimeSec", v)) d.playtimeSec = static_cast<float>(std::atoi(v.c_str()));
    if (findVal(payload, "deaths", v)) d.deaths = std::atoi(v.c_str());
    if (findVal(payload, "region", v)) d.region = std::max(0, std::min(8, std::atoi(v.c_str())));
    if (findVal(payload, "difficulty", v)) d.difficulty = std::max(0, std::min(2, std::atoi(v.c_str())));
    if (findVal(payload, "px", v)) d.px = static_cast<float>(std::atoi(v.c_str()));
    if (findVal(payload, "py", v)) d.py = static_cast<float>(std::atoi(v.c_str()));
    if (findVal(payload, "checkpointX", v)) d.checkpointX = static_cast<float>(std::atoi(v.c_str()));
    if (findVal(payload, "checkpointY", v)) d.checkpointY = static_cast<float>(std::atoi(v.c_str()));
    if (findVal(payload, "hp", v)) d.hp = std::max(1, std::atoi(v.c_str()));
    if (findVal(payload, "maxHp", v)) d.maxHp = std::max(4, std::min(12, std::atoi(v.c_str())));
    if (findVal(payload, "spirit", v)) d.spirit = std::max(0, std::min(200, std::atoi(v.c_str())));
    if (findVal(payload, "maxSpirit", v)) d.maxSpirit = std::max(100, std::min(200, std::atoi(v.c_str())));
    if (findVal(payload, "healsLeft", v)) d.healsLeft = std::max(0, std::atoi(v.c_str()));
    if (findVal(payload, "maxHeals", v)) d.maxHeals = std::max(2, std::min(8, std::atoi(v.c_str())));
    if (findVal(payload, "koku", v)) d.koku = std::max(0, std::atoi(v.c_str()));
    if (findVal(payload, "katanaLevel", v)) d.katanaLevel = std::max(1, std::min(4, std::atoi(v.c_str())));
    if (findVal(payload, "airDash", v)) d.airDash = (v.find("true") != std::string::npos);
    if (findVal(payload, "galeStep", v)) d.galeStep = (v.find("true") != std::string::npos);
    if (findVal(payload, "spiritSlash", v)) d.spiritSlash = (v.find("true") != std::string::npos);
    if (findVal(payload, "veilDive", v)) d.veilDive = (v.find("true") != std::string::npos);
    if (findVal(payload, "storyComplete", v)) d.storyComplete = (v.find("true") != std::string::npos);
    if (findVal(payload, "endingChosen", v)) d.endingChosen = std::atoi(v.c_str());

    auto parseBoolArr = [&](const char* key, bool* arr, int n) {
        if (!findVal(payload, key, v)) return;
        size_t cur = 0;
        for (int i = 0; i < n && cur < v.size(); ++i) {
            size_t comma = v.find(',', cur);
            std::string tok = v.substr(cur, comma == std::string::npos ? std::string::npos : comma - cur);
            arr[i] = (tok.find("true") != std::string::npos);
            if (comma == std::string::npos) break;
            cur = comma + 1;
        }
    };
    auto parseIntArr = [&](const char* key, int* arr, int n) {
        if (!findVal(payload, key, v)) return;
        size_t cur = 0;
        for (int i = 0; i < n && cur < v.size(); ++i) {
            size_t comma = v.find(',', cur);
            std::string tok = v.substr(cur, comma == std::string::npos ? std::string::npos : comma - cur);
            arr[i] = std::atoi(tok.c_str());
            if (comma == std::string::npos) break;
            cur = comma + 1;
        }
    };
    parseBoolArr("talismansUnlocked", d.talismansUnlocked, 6);
    parseBoolArr("talismansEquipped", d.talismansEquipped, 6);
    parseBoolArr("relics", d.relics, 6);
    parseBoolArr("bossesDefeated", d.bossesDefeated, 6);
    parseBoolArr("cutscenesSeen", d.cutscenesSeen, 12);
    parseBoolArr("loreUnlocked", d.loreUnlocked, 12);
    parseIntArr("questStage", d.questStage, 6);
    parseBoolArr("achievements", d.achievements, 10);
    parseBoolArr("secretsBroken", d.secretsBroken, 4);

    out = d;
    return true;
}

inline std::string saveSlotPath(int slot) {
    return getUserDataDir() + "/slot" + std::to_string(slot + 1) + ".json";
}

inline bool writeTextFileAtomic(const std::string& path, const std::string& content, bool makeBackup = true) {
    if (makeBackup) {
        FILE* oldF = std::fopen(path.c_str(), "rb");
        if (oldF) {
            std::string oldData;
            char buf[1024];
            size_t rd = 0;
            while ((rd = std::fread(buf, 1, sizeof(buf), oldF)) > 0) oldData.append(buf, rd);
            std::fclose(oldF);
            FILE* bf = std::fopen((path + ".bak").c_str(), "wb");
            if (bf) { std::fwrite(oldData.data(), 1, oldData.size(), bf); std::fclose(bf); }
        }
    }
    std::string tmp = path + ".tmp";
    FILE* f = std::fopen(tmp.c_str(), "wb");
    if (!f) return false;
    size_t wr = std::fwrite(content.data(), 1, content.size(), f);
    std::fclose(f);
    if (wr != content.size()) { std::remove(tmp.c_str()); return false; }
    std::remove(path.c_str());
    std::rename(tmp.c_str(), path.c_str());
    return true;
}

inline bool readTextFile(const std::string& path, std::string& out) {
    FILE* f = std::fopen(path.c_str(), "rb");
    if (!f) return false;
    out.clear();
    char buf[1024];
    size_t rd = 0;
    while ((rd = std::fread(buf, 1, sizeof(buf), f)) > 0) out.append(buf, rd);
    std::fclose(f);
    return !out.empty();
}

inline bool saveSlot(int slot, const SaveSlotData& d) {
    if (slot < 0 || slot >= 3) return false;
    return writeTextFileAtomic(saveSlotPath(slot), serializeSaveJson(d), true);
}

inline bool loadSlot(int slot, SaveSlotData& out) {
    if (slot < 0 || slot >= 3) return false;
    std::string raw;
    if (readTextFile(saveSlotPath(slot), raw) && parseSaveJson(raw, out)) return true;
    // Backup recovery if primary save was corrupted!
    if (readTextFile(saveSlotPath(slot) + ".bak", raw) && parseSaveJson(raw, out)) return true;
    return false;
}

inline void deleteSlot(int slot) {
    if (slot < 0 || slot >= 3) return;
    std::remove(saveSlotPath(slot).c_str());
    std::remove((saveSlotPath(slot) + ".bak").c_str());
}

inline std::string exportSavePortable(int slot, const SaveSlotData& d) {
    std::string expPath = getUserDataDir() + "/exports/kagetsuru_slot" + std::to_string(slot + 1) + ".json";
    if (writeTextFileAtomic(expPath, serializeSaveJson(d), false)) return expPath;
    return "";
}

inline bool previewImportPortable(const std::string& path, SaveSlotData& out) {
    std::string raw;
    if (!readTextFile(path, raw)) return false;
    return parseSaveJson(raw, out);
}
