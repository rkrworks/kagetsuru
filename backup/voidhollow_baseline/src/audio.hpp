#pragma once
#include "sdl_api.hpp"
#include "config.hpp"
#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <vector>

enum AudioClipId {
    CLIP_SLASH1 = 0, CLIP_SLASH2, CLIP_SLASH3,
    CLIP_HIT_FLESH, CLIP_HIT_ARMOR, CLIP_HIT_CRIT,
    CLIP_BOSS_IMPACT, CLIP_BOSS_ROAR,
    CLIP_FOOTSTEP, CLIP_JUMP, CLIP_LAND, CLIP_DASH,
    CLIP_HEAL, CLIP_SPELL, CLIP_SHRIEK, CLIP_INTERACT,
    CLIP_DEATH, CLIP_RESPAWN, CLIP_VICTORY,
    CLIP_AMB_CROSS, CLIP_AMB_FUNGAL, CLIP_AMB_ABYSS,
    CLIP_MUS_EXPLORE, CLIP_MUS_COMBAT, CLIP_MUS_BOSS,
    CLIP_COUNT
};

struct AudioVoice {
    int clip = -1;
    size_t pos = 0;
    float gain = 1.0f;
};

struct AudioEngine {
    sdl::API* api = nullptr;
    uint32_t dev = 0;
    std::vector<int16_t> clips[CLIP_COUNT];
    AudioVoice voices[20];

    int curMusic = CLIP_MUS_EXPLORE;
    size_t musPos = 0;
    int curAmb = CLIP_AMB_CROSS;
    size_t ambPos = 0;

    float masterGain = 0.8f;
    float musicGain = 0.65f;
    float sfxGain = 0.85f;
    float ambGain = 0.70f;

    static bool loadWavFile(const char* path, std::vector<int16_t>& out) {
        FILE* f = std::fopen(path, "rb");
        if (!f) return false;
        uint8_t hdr[44];
        if (std::fread(hdr, 1, 44, f) != 44) { std::fclose(f); return false; }
        if (std::memcmp(hdr, "RIFF", 4) != 0 || std::memcmp(hdr + 8, "WAVE", 4) != 0) {
            std::fclose(f); return false;
        }
        std::fseek(f, 12, SEEK_SET);
        while (!std::feof(f)) {
            uint8_t ch[8];
            if (std::fread(ch, 1, 8, f) != 8) break;
            uint32_t sz = ch[4] | (ch[5] << 8) | (ch[6] << 16) | (ch[7] << 24);
            if (std::memcmp(ch, "data", 4) == 0) {
                out.resize(sz / 2);
                size_t got = std::fread(out.data(), 2, sz / 2, f);
                out.resize(got);
                std::fclose(f);
                return true;
            }
            std::fseek(f, static_cast<long>(sz), SEEK_CUR);
        }
        std::fclose(f);
        return false;
    }

    static void callback(void* userdata, uint8_t* stream, int len) {
        auto* eng = static_cast<AudioEngine*>(userdata);
        auto* out = reinterpret_cast<int16_t*>(stream);
        int samples = len / 2;
        for (int i = 0; i < samples; ++i) {
            float mix = 0.0f;
            if (eng->curMusic >= 0 && !eng->clips[eng->curMusic].empty()) {
                const auto& m = eng->clips[eng->curMusic];
                if (eng->musPos >= m.size()) eng->musPos = 0;
                mix += m[eng->musPos++] * (eng->musicGain * eng->masterGain);
            }
            if (eng->curAmb >= 0 && !eng->clips[eng->curAmb].empty()) {
                const auto& a = eng->clips[eng->curAmb];
                if (eng->ambPos >= a.size()) eng->ambPos = 0;
                mix += a[eng->ambPos++] * (eng->ambGain * eng->masterGain * 0.65f);
            }
            for (auto& v : eng->voices) {
                if (v.clip >= 0) {
                    const auto& c = eng->clips[v.clip];
                    if (v.pos < c.size()) {
                        mix += c[v.pos++] * (v.gain * eng->sfxGain * eng->masterGain);
                    } else {
                        v.clip = -1;
                    }
                }
            }
            int imix = static_cast<int>(mix);
            if (imix > 32767) imix = 32767;
            if (imix < -32768) imix = -32768;
            out[i] = static_cast<int16_t>(imix);
        }
    }

    void init(sdl::API* a, const GameSettings& cfg) {
        api = a;
        syncVolumes(cfg);
        static const char* FILES[CLIP_COUNT] = {
            "assets/audio/slash1.wav", "assets/audio/slash2.wav", "assets/audio/slash3.wav",
            "assets/audio/hit_flesh.wav", "assets/audio/hit_armor.wav", "assets/audio/hit_crit.wav",
            "assets/audio/boss_impact.wav", "assets/audio/boss_roar.wav",
            "assets/audio/footstep.wav", "assets/audio/jump.wav", "assets/audio/land.wav", "assets/audio/dash.wav",
            "assets/audio/heal.wav", "assets/audio/spell.wav", "assets/audio/shriek.wav", "assets/audio/interact.wav",
            "assets/audio/death.wav", "assets/audio/respawn.wav", "assets/audio/victory.wav",
            "assets/audio/amb_crossroads.wav", "assets/audio/amb_fungal.wav", "assets/audio/amb_abyss.wav",
            "assets/audio/mus_explore.wav", "assets/audio/mus_combat.wav", "assets/audio/mus_boss.wav"
        };
        for (int i = 0; i < CLIP_COUNT; ++i) loadWavFile(FILES[i], clips[i]);

        if (!api->OpenAudioDevice) return;
        sdl::AudioSpec want{};
        want.freq = 44100;
        want.format = sdl::AUDIO_S16LSB;
        want.channels = 1;
        want.samples = 1024;
        want.callback = &AudioEngine::callback;
        want.userdata = this;
        dev = api->OpenAudioDevice(nullptr, 0, &want, nullptr, 0);
        if (dev != 0 && api->PauseAudioDevice) api->PauseAudioDevice(dev, 0);
    }

    void syncVolumes(const GameSettings& cfg) {
        masterGain = cfg.masterVol / 100.0f;
        musicGain = cfg.musicVol / 100.0f;
        sfxGain = cfg.sfxVol / 100.0f;
        ambGain = cfg.ambVol / 100.0f;
    }

    void setTracks(int musicClip, int ambClip) {
        if (dev == 0) return;
        if (curMusic != musicClip || curAmb != ambClip) {
            api->LockAudioDevice(dev);
            if (curMusic != musicClip) { curMusic = musicClip; musPos = 0; }
            if (curAmb != ambClip) { curAmb = ambClip; ambPos = 0; }
            api->UnlockAudioDevice(dev);
        }
    }

    void play(int clip, float gain = 0.8f) {
        if (dev == 0 || clip < 0 || clip >= CLIP_COUNT || clips[clip].empty()) return;
        api->LockAudioDevice(dev);
        for (auto& v : voices) {
            if (v.clip < 0) {
                v.clip = clip; v.pos = 0; v.gain = gain;
                break;
            }
        }
        api->UnlockAudioDevice(dev);
    }

    void shutdown() {
        if (dev != 0 && api && api->CloseAudioDevice) {
            api->CloseAudioDevice(dev);
            dev = 0;
        }
    }
};
