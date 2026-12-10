#!/usr/bin/env python3
"""
KAGETSURU: OATH OF THE LAST SUN — Japanese Dark-Fantasy WAV Audio Generator
Generates koto/shamisen plucks, shakuhachi-like flute pads, taiko drums,
bell chimes, layered katana SFX, parry ring, dialogue ticks, and region/boss music.
"""
import os
import wave
import numpy as np

OUT = "game/audio"
os.makedirs(OUT, exist_ok=True)
SR = 44100
RNG = np.random.default_rng(2026)


def save_wav(name, samples):
    samples = np.clip(samples, -1.0, 1.0)
    pcm = (samples * 29000.0).astype(np.int16)
    with wave.open(f"{OUT}/{name}", "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def t_arr(sec):
    return np.linspace(0.0, sec, int(SR * sec), endpoint=False)


def koto_note(freq, dur):
    t = t_arr(dur)
    u = t / dur
    env = np.exp(-u * 6.5) * np.minimum(1.0, t * 120.0)
    sig = (np.sin(2 * np.pi * freq * t) +
           0.55 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-u * 9.0) +
           0.30 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-u * 13.0))
    return sig * env


def gen_sfx():
    # Layered Katana 3-Hit Combo
    for idx, (f0, f1, dur) in enumerate([(760, 240, 0.12), (920, 280, 0.12), (560, 150, 0.19)], 1):
        t = t_arr(dur); u = t / dur
        env = (1.0 - u) ** 2 * np.minimum(1.0, u * 20.0)
        freq = f0 + (f1 - f0) * u
        phase = 2 * np.pi * np.cumsum(freq) / SR
        swoosh = 0.5 * np.sin(phase) + 0.6 * RNG.normal(0, 0.35, len(t))
        steel = 0.25 * np.sin(2 * np.pi * (f0 * 2.1) * t) * np.exp(-u * 10.0)
        save_wav(f"katana{idx}.wav", (swoosh + steel) * env)

    # Katana Deflection / Parry Ring!
    t = t_arr(0.30); u = t / 0.30
    parry = (0.55 * np.sin(2 * np.pi * 1320 * t) +
             0.45 * np.sin(2 * np.pi * 1980 * t) +
             0.30 * np.sin(2 * np.pi * 3140 * t)) * np.exp(-u * 7.5)
    save_wav("parry.wav", parry)

    # Charged Crimson Draw
    t = t_arr(0.28); u = t / 0.28
    save_wav("charged.wav", (0.6 * np.sin(2 * np.pi * (420 + 520 * u) * t) + 0.45 * RNG.normal(0, 0.3, len(t))) * np.sin(np.pi * u))

    # Hits, Armor, Crit, Boss Taiko Impact & Roar
    t = t_arr(0.14); u = t / 0.14
    save_wav("hit_flesh.wav", (0.75 * np.sin(2 * np.pi * (230 - 140 * u) * t) + 0.35 * RNG.normal(0, 0.35, len(t))) * np.exp(-u * 6.5))

    t = t_arr(0.20); u = t / 0.20
    save_wav("hit_armor.wav", (0.55 * np.sin(2 * np.pi * 960 * t) + 0.4 * np.sin(2 * np.pi * 1490 * t)) * np.exp(-u * 7.5))

    t = t_arr(0.28); u = t / 0.28
    save_wav("hit_crit.wav", (0.7 * np.sin(2 * np.pi * (380 - 200 * u) * t) + 0.45 * np.sin(2 * np.pi * 1180 * t)) * np.exp(-u * 5.0))

    t = t_arr(0.45); u = t / 0.45
    save_wav("boss_impact.wav", (0.9 * np.sin(2 * np.pi * (95 - 55 * u) * t) + 0.4 * RNG.normal(0, 0.45, len(t))) * np.exp(-u * 4.2))

    t = t_arr(0.65); u = t / 0.65
    f = 88 - 32 * u
    saw = 2.0 * (t * f - np.floor(t * f + 0.5))
    save_wav("boss_roar.wav", (0.65 * saw + 0.35 * RNG.normal(0, 0.38, len(t))) * np.sin(np.pi * u))

    # Footstep, Jump, Land, Dash, Heal, Spirit, Interact, Dialogue Tick, Death, Victory
    t = t_arr(0.06); u = t / 0.06
    save_wav("footstep.wav", (0.35 * np.sin(2 * np.pi * 135 * t) + 0.45 * RNG.normal(0, 0.28, len(t))) * np.exp(-u * 10.0) * 0.55)

    t = t_arr(0.11); u = t / 0.11
    save_wav("jump.wav", 0.55 * np.sin(2 * np.pi * (220 + 310 * u) * t) * (1.0 - u))

    t = t_arr(0.09); u = t / 0.09
    save_wav("land.wav", (0.55 * np.sin(2 * np.pi * 100 * t) + 0.35 * RNG.normal(0, 0.3, len(t))) * np.exp(-u * 8.0) * 0.65)

    t = t_arr(0.16); u = t / 0.16
    save_wav("dash.wav", (0.65 * RNG.normal(0, 0.38, len(t)) + 0.35 * np.sin(2 * np.pi * (360 - 180 * u) * t)) * np.sin(np.pi * u))

    t = t_arr(0.50); u = t / 0.50
    save_wav("heal.wav", (0.35 * np.sin(2 * np.pi * 523.25 * t) + 0.35 * np.sin(2 * np.pi * 698.46 * t) + 0.35 * np.sin(2 * np.pi * 830.61 * t)) * np.sin(np.pi * u))

    t = t_arr(0.26); u = t / 0.26
    save_wav("spirit.wav", (0.65 * np.sin(2 * np.pi * (580 - 380 * u) * t + 1.5 * np.sin(2 * np.pi * 72 * t)) + 0.3 * RNG.normal(0, 0.32, len(t))) * np.exp(-u * 3.8))

    t = t_arr(0.16); u = t / 0.16
    save_wav("interact.wav", (0.5 * np.sin(2 * np.pi * 698.46 * t) + 0.4 * np.sin(2 * np.pi * 1046.5 * t)) * np.exp(-u * 6.5))

    t = t_arr(0.045); u = t / 0.045
    save_wav("dialog_tick.wav", 0.38 * np.sin(2 * np.pi * 880 * t) * np.exp(-u * 12.0))

    t = t_arr(0.80); u = t / 0.80
    save_wav("death.wav", (0.65 * np.sin(2 * np.pi * (220 - 170 * u) * t) + 0.35 * RNG.normal(0, 0.35, len(t))) * np.exp(-u * 2.5))

    t = t_arr(1.3); u = t / 1.3
    # Hirajoshi victory cadence (C - Db - F - G - C5)
    notes = np.where(u < 0.25, 261.63, np.where(u < 0.5, 277.18, np.where(u < 0.75, 392.00, 523.25)))
    save_wav("victory.wav", (0.55 * np.sin(2 * np.pi * np.cumsum(notes) / SR) + 0.25 * np.sin(2 * np.pi * 130.81 * t)) * (1.0 - u * 0.45) * np.minimum(1.0, u * 10.0))


def gen_music_and_ambience():
    dur = 8.0
    t = t_arr(dur)
    raw = RNG.normal(0, 0.22, len(t))
    wind = np.convolve(raw, np.ones(72) / 72.0, mode="same")

    # 3 Distinct Biome Ambiences (Wind, Rain/Shrine, Spirit Veil)
    save_wav("amb_wind.wav", (wind * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t)) + 0.07 * np.sin(2 * np.pi * 130.81 * t)) * 0.55)
    save_wav("amb_shrine.wav", (wind * 0.4 + 0.11 * np.sin(2 * np.pi * 196.0 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * t))) * 0.55)
    save_wav("amb_veil.wav", (wind * 0.35 + 0.18 * np.sin(2 * np.pi * 65.41 * t) + 0.09 * np.sin(2 * np.pi * 138.59 * t)) * 0.6)

    # Hirajoshi Japanese Pentatonic Scale (C4, Db4, F4, G4, Ab4, C5)
    # 1. Main / Exploration Theme (Koto + Shakuhachi drone)
    hira = [261.63, 277.18, 349.23, 392.00, 415.30, 392.00, 349.23, 277.18,
            261.63, 392.00, 415.30, 523.25, 415.30, 392.00, 349.23, 277.18]
    mus_exp = 0.15 * np.sin(2 * np.pi * 130.81 * t) + 0.08 * np.sin(2 * np.pi * 196.00 * t)
    step = len(t) // len(hira)
    for i, f in enumerate(hira):
        note = koto_note(f, dur / len(hira))
        mus_exp[i * step:i * step + len(note)] += 0.32 * note
    save_wav("mus_explore.wav", mus_exp * 0.68)

    # 2. Combat / Duel Theme (Fast Shamisen + Taiko)
    combat_seq = [130.81, 130.81, 138.59, 174.61, 196.00, 174.61, 138.59, 130.81] * 4
    mus_cmb = np.zeros_like(t)
    cs = len(t) // len(combat_seq)
    for i, f in enumerate(combat_seq):
        n = koto_note(f * 2.0, dur / len(combat_seq))
        lt = np.linspace(0, dur / len(combat_seq), len(n), endpoint=False)
        taiko = 0.25 * np.sin(2 * np.pi * (95 - 50 * lt * 4) * lt) * np.exp(-lt * 12.0) if (i % 2 == 0) else 0.0
        mus_cmb[i * cs:i * cs + len(n)] += 0.30 * n + taiko
    save_wav("mus_combat.wav", mus_cmb * 0.70)

    # 3. Boss Theme (Dramatic Taiko + Urgent In-sen Motif)
    boss_seq = [130.81, 196.00, 207.65, 196.00, 174.61, 138.59, 130.81, 196.00] * 4
    mus_boss = 0.18 * np.sin(2 * np.pi * 65.41 * t)
    bs = len(t) // len(boss_seq)
    for i, f in enumerate(boss_seq):
        lt = np.linspace(0, dur / len(boss_seq), bs, endpoint=False)
        taiko = 0.32 * np.sin(2 * np.pi * (105 - 60 * lt * 5) * lt) * np.exp(-lt * 14.0)
        lead = 0.28 * np.tanh(1.7 * np.sin(2 * np.pi * f * lt)) * np.exp(-lt * 6.5)
        mus_boss[i * bs:i * bs + bs] += lead + taiko
    save_wav("mus_boss.wav", mus_boss * 0.72)

    # 4. Emotional / Cutscene / Ending Theme (Slow high koto + warm pad)
    emo_seq = [261.63, 392.00, 415.30, 523.25, 392.00, 349.23, 277.18, 261.63]
    mus_emo = 0.16 * np.sin(2 * np.pi * 130.81 * t) + 0.10 * np.sin(2 * np.pi * 261.63 * t)
    es = len(t) // len(emo_seq)
    for i, f in enumerate(emo_seq):
        n = koto_note(f, dur / len(emo_seq))
        mus_emo[i * es:i * es + len(n)] += 0.28 * n
    save_wav("mus_emotional.wav", mus_emo * 0.65)


if __name__ == "__main__":
    gen_sfx()
    gen_music_and_ambience()
    print("KAGETSURU audio assets generated.")
