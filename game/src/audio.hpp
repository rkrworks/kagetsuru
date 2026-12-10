#pragma once
#include "sdl_api.hpp"
#include "config.hpp"
#include <cstdio>
#include <cstring>
#include <string>
#include <vector>

enum AudioClipId {
    CLIP_KATANA1 = 0, CLIP_KATANA2, CLIP_KATANA3,
    CLIP_PARRY, CLIP_CHARGED,
    CLIP_HIT_FLESH, CLIP_HIT_ARMOR, CLIP_HIT_CRIT,
    CLIP_BOSS_IMPACT, CLIP_BOSS_ROAR,
    CLIP_FOOTSTEP, CLIP_JUMP, CLIP_LAND, CLIP_DASH,
    CLIP_HEAL, CLIP_SPIRIT, CLIP_INTERACT, CLIP_DIALOG_TICK,
    CLIP_DEATH, CLIP_VICTORY,
    CLIP_AMB_WIND, CLIP_AMB_SHRINE, CLIP_AMB_VEIL,
    CLIP_MUS_EXPLORE, CLIP_MUS_COMBAT, CLIP_MUS_BOSS, CLIP_MUS_EMOTIONAL,
    CLIP_COUNT
};

struct AudioVoice {
    int clip = -1;
    size_t pos = 0;
    float gain = 1.0f;
    bool isDialog = false;
};

struct AudioEngine {
    sdl::API* api = nullptr;
    uint32_t dev = 0;
    std::vector<int16_t> clips[CLIP_COUNT];
    AudioVoice voices[24];

    int curMusic = CLIP_MUS_EXPLORE;
    size_t musPos = 0;
    int curAmb = CLIP_AMB_WIND;
    size_t ambPos = 0;

    float masterGain = 0.85f, musicGain = 0.68f, sfxGain = 0.85f, ambGain = 0.72f, dialogGain = 0.80f;

    static bool loadWav(const std::string& path, std::vector<int16_t>& out) {
        FILE* f = std::fopen(path.c_str(), "rb");
        if (!f) return false;
        uint8_t hdr[44];
        if (std::fread(hdr, 1, 44, f) != 44 || std::memcmp(hdr, "RIFF", 4) != 0 || std::memcmp(hdr + 8, "WAVE", 4) != 0) {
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
                mix += a[eng->ambPos++] * (eng->ambGain * eng->masterGain * 0.6f);
            }
            for (auto& v : eng->voices) {
                if (v.clip >= 0) {
                    const auto& c = eng->clips[v.clip];
                    if (v.pos < c.size()) {
                        float cat = v.isDialog ? eng->dialogGain : eng->sfxGain;
                        mix += c[v.pos++] * (v.gain * cat * eng->masterGain);
                    } else v.clip = -1;
                }
            }
            int imix = static_cast<int>(mix);
            if (imix > 32767) imix = 32767;
            if (imix < -32768) imix = -32768;
            out[i] = static_cast<int16_t>(imix);
        }
    }

    void init(sdl::API* a, const GameSettings& cfg, const std::string& baseDir) {
        api = a;
        syncVolumes(cfg);
        static const char* FILES[CLIP_COUNT] = {
            "audio/katana1.wav", "audio/katana2.wav", "audio/katana3.wav",
            "audio/parry.wav", "audio/charged.wav",
            "audio/hit_flesh.wav", "audio/hit_armor.wav", "audio/hit_crit.wav",
            "audio/boss_impact.wav", "audio/boss_roar.wav",
            "audio/footstep.wav", "audio/jump.wav", "audio/land.wav", "audio/dash.wav",
            "audio/heal.wav", "audio/spirit.wav", "audio/interact.wav", "audio/dialog_tick.wav",
            "audio/death.wav", "audio/victory.wav",
            "audio/amb_wind.wav", "audio/amb_shrine.wav", "audio/amb_veil.wav",
            "audio/mus_explore.wav", "audio/mus_combat.wav", "audio/mus_boss.wav", "audio/mus_emotional.wav"
        };
        for (int i = 0; i < CLIP_COUNT; ++i) loadWav(baseDir + FILES[i], clips[i]);
        if (!api->OpenAudioDevice) return;
        sdl::AudioSpec want{};
        want.freq = 44100; want.format = sdl::AUDIO_S16LSB; want.channels = 1; want.samples = 1024;
        want.callback = &AudioEngine::callback; want.userdata = this;
        dev = api->OpenAudioDevice(nullptr, 0, &want, nullptr, 0);
        if (dev != 0 && api->PauseAudioDevice) api->PauseAudioDevice(dev, 0);
    }

    void syncVolumes(const GameSettings& cfg) {
        masterGain = cfg.masterVol / 100.0f;
        musicGain = cfg.musicVol / 100.0f;
        sfxGain = cfg.sfxVol / 100.0f;
        ambGain = cfg.ambVol / 100.0f;
        dialogGain = cfg.dialogVol / 100.0f;
    }

    void setTracks(int musClip, int ambClip) {
        if (dev == 0) return;
        if (curMusic != musClip || curAmb != ambClip) {
            api->LockAudioDevice(dev);
            if (curMusic != musClip) { curMusic = musClip; musPos = 0; }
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
                v.isDialog = (clip == CLIP_DIALOG_TICK);
                break;
            }
        }
        api->UnlockAudioDevice(dev);
    }

    void shutdown() {
        if (dev != 0 && api && api->CloseAudioDevice) { api->CloseAudioDevice(dev); dev = 0; }
    }
};
