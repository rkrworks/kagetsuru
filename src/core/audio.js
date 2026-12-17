/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * 3D Positional Audio, Adaptive Japanese Music System, & Character Voice Acting Pipeline.
 *
 * - Loads all 27 original WAV SFX/ambience/music clips + synthesized voice acting clips (.ogg/.wav).
 * - Uses Web Audio API PannerNode (HRTF / equalpower) for genuine 3D positional SFX.
 * - Smooth crossfading adaptive music across exploration, combat, boss, and emotional story states.
 * - Supports voice acting playback with replay, skip, subtitle sync, and independent channel volumes.
 */

export const AUDIO_CLIPS = [
  'katana1', 'katana2', 'katana3', 'charged', 'parry', 'dash', 'jump', 'land',
  'footstep', 'hit_flesh', 'hit_armor', 'hit_crit', 'heal', 'spirit', 'interact',
  'dialog_tick', 'boss_roar', 'boss_impact', 'death', 'victory',
  'amb_wind', 'amb_shrine', 'amb_veil',
  'mus_explore', 'mus_combat', 'mus_boss', 'mus_emotional',
];

export const VOICE_CLIPS = {
  cs_01: 'assets/voice/cs_01_ashen_awakening.ogg',
  cs_03: 'assets/voice/cs_03_lanterns_mist.ogg',
  cs_06: 'assets/voice/cs_06_mask_cracks.ogg',
  cs_07: 'assets/voice/cs_07_crimson_ideology.ogg',
  cs_09: 'assets/voice/cs_09_shattered_oath.ogg',
  cs_10: 'assets/voice/cs_10_tadashi_last_stand.ogg',
  cs_11: 'assets/voice/cs_11_throne_last_sun.ogg',
  cs_12: 'assets/voice/cs_12_dawn_aokigahara.ogg',
};

export class AudioEngine3D {
  constructor(settings) {
    this.settings = settings;
    this.ctx = null;
    this.unlocked = false;
    this.buffers = new Map();
    this.voiceBuffers = new Map();
    this.loadingPromises = new Map();

    // Channel gain nodes
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambGain = null;
    this.voiceGain = null;

    // Active looping sources
    this.currentMusicKey = null;
    this.currentMusicNode = null;
    this.currentAmbKey = null;
    this.currentAmbNode = null;
    this.currentVoiceNode = null;
    this.lastVoiceKey = null;
    this.voicePlaying = false;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.ambGain = this.ctx.createGain();
    this.voiceGain = this.ctx.createGain();

    this.musicGain.connect(this.masterGain);
    this.sfxGain.connect(this.masterGain);
    this.ambGain.connect(this.masterGain);
    this.voiceGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.applyVolumes();
    this.unlocked = true;
    this.preloadCoreClips();
  }

  applyVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const m = (this.settings.masterVol ?? 85) / 100;
    this.masterGain.gain.setTargetAtTime(m, now, 0.04);
    this.musicGain.gain.setTargetAtTime((this.settings.musicVol ?? 65) / 100 * 0.45, now, 0.08);
    this.sfxGain.gain.setTargetAtTime((this.settings.sfxVol ?? 85) / 100 * 0.78, now, 0.04);
    this.ambGain.gain.setTargetAtTime((this.settings.ambVol ?? 70) / 100 * 0.35, now, 0.08);
    this.voiceGain.gain.setTargetAtTime((this.settings.voiceVol ?? 92) / 100 * 0.95, now, 0.04);
  }

  async _loadBuffer(url, map, key) {
    if (!this.ctx) return null;
    if (map.has(key)) return map.get(key);
    if (this.loadingPromises.has(url)) return this.loadingPromises.get(url);

    const p = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((ab) => (ab && this.ctx ? this.ctx.decodeAudioData(ab) : null))
      .then((buf) => {
        if (buf) map.set(key, buf);
        this.loadingPromises.delete(url);
        return buf;
      })
      .catch(() => {
        this.loadingPromises.delete(url);
        return null;
      });
    this.loadingPromises.set(url, p);
    return p;
  }

  preloadCoreClips() {
    const priority = ['katana1', 'katana2', 'katana3', 'parry', 'dash', 'hit_flesh', 'hit_armor', 'footstep', 'mus_explore', 'amb_wind'];
    for (const k of priority) {
      this._loadBuffer(`assets/audio/${k}.wav`, this.buffers, k);
    }
  }

  updateListener(pos, forward, up) {
    if (!this.ctx || !this.ctx.listener) return;
    const L = this.ctx.listener;
    const t = this.ctx.currentTime;
    if (L.positionX) {
      L.positionX.setTargetAtTime(pos.x, t, 0.02);
      L.positionY.setTargetAtTime(pos.y, t, 0.02);
      L.positionZ.setTargetAtTime(pos.z, t, 0.02);
      L.forwardX.setTargetAtTime(forward.x, t, 0.02);
      L.forwardY.setTargetAtTime(forward.y, t, 0.02);
      L.forwardZ.setTargetAtTime(forward.z, t, 0.02);
      L.upX.setTargetAtTime(up.x, t, 0.02);
      L.upY.setTargetAtTime(up.y, t, 0.02);
      L.upZ.setTargetAtTime(up.z, t, 0.02);
    }
  }

  /**
   * Play a 2D or 3D positional SFX clip.
   */
  async playSfx(key, opts = {}) {
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});

    let buf = this.buffers.get(key);
    if (!buf) {
      buf = await this._loadBuffer(`assets/audio/${key}.wav`, this.buffers, key);
    }
    if (!buf) {
      this._playSynthFallback(key, opts.volume ?? 0.4);
      return;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = (opts.pitch ?? 1.0) + (Math.random() - 0.5) * (opts.pitchJitter ?? 0.06);

    const g = this.ctx.createGain();
    g.gain.value = opts.volume ?? 0.85;
    src.connect(g);

    if (opts.position) {
      const panner = this.ctx.createPanner();
      panner.panningModel = 'equalpower';
      panner.distanceModel = 'inverse';
      panner.refDistance = 4;
      panner.maxDistance = 48;
      panner.rolloffFactor = 1.2;
      panner.positionX.value = opts.position.x;
      panner.positionY.value = opts.position.y;
      panner.positionZ.value = opts.position.z;
      g.connect(panner);
      panner.connect(this.sfxGain);
    } else {
      g.connect(this.sfxGain);
    }

    src.start();
  }

  _playSynthFallback(key, vol = 0.25) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const now = this.ctx.currentTime;
    osc.type = key.includes('parry') ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(key.includes('parry') ? 880 : 220, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.14);
    g.gain.setValueAtTime(vol * 0.3, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  /**
   * Adaptive cross-fading music state: 'mus_explore', 'mus_combat', 'mus_boss', 'mus_emotional'
   */
  async setMusic(musicKey) {
    if (!this.ctx || this.currentMusicKey === musicKey) return;
    this.currentMusicKey = musicKey;

    let buf = this.buffers.get(musicKey);
    if (!buf) {
      buf = await this._loadBuffer(`assets/audio/${musicKey}.wav`, this.buffers, musicKey);
    }
    if (!buf || this.currentMusicKey !== musicKey) return;

    const now = this.ctx.currentTime;
    if (this.currentMusicNode) {
      const old = this.currentMusicNode;
      try {
        old.gain.gain.setTargetAtTime(0.0001, now, 0.35);
        setTimeout(() => { try { old.src.stop(); } catch {} }, 1200);
      } catch {}
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.setTargetAtTime(1.0, now, 0.45);
    src.connect(g);
    g.connect(this.musicGain);
    src.start();
    this.currentMusicNode = { src, gain: g };
  }

  /**
   * Environmental ambience loop: 'amb_wind', 'amb_shrine', 'amb_veil'
   */
  async setAmbience(ambKey) {
    if (!this.ctx || this.currentAmbKey === ambKey) return;
    this.currentAmbKey = ambKey;

    let buf = this.buffers.get(ambKey);
    if (!buf) {
      buf = await this._loadBuffer(`assets/audio/${ambKey}.wav`, this.buffers, ambKey);
    }
    if (!buf || this.currentAmbKey !== ambKey) return;

    const now = this.ctx.currentTime;
    if (this.currentAmbNode) {
      const old = this.currentAmbNode;
      try {
        old.gain.gain.setTargetAtTime(0.0001, now, 0.3);
        setTimeout(() => { try { old.src.stop(); } catch {} }, 1000);
      } catch {}
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.setTargetAtTime(1.0, now, 0.4);
    src.connect(g);
    g.connect(this.ambGain);
    src.start();
    this.currentAmbNode = { src, gain: g };
  }

  /**
   * Play character voice acting clip for a cutscene (with music ducking!).
   */
  async playVoice(voiceKey, onEnded = null) {
    this.stopVoice();
    this.lastVoiceKey = voiceKey;
    const url = VOICE_CLIPS[voiceKey];
    if (!this.ctx || !url) return false;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});

    let buf = this.voiceBuffers.get(voiceKey);
    if (!buf) {
      buf = await this._loadBuffer(url, this.voiceBuffers, voiceKey);
    }
    if (!buf) return false;

    const now = this.ctx.currentTime;
    // Duck music gently during voice acting
    this.musicGain.gain.setTargetAtTime((this.settings.musicVol ?? 65) / 100 * 0.18, now, 0.15);

    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.voiceGain);
    src.onended = () => {
      this.voicePlaying = false;
      this.currentVoiceNode = null;
      this.applyVolumes();
      if (onEnded) onEnded();
    };
    this.currentVoiceNode = src;
    this.voicePlaying = true;
    src.start();
    return true;
  }

  replayLastVoice() {
    if (this.lastVoiceKey) return this.playVoice(this.lastVoiceKey);
    return Promise.resolve(false);
  }

  stopVoice() {
    if (this.currentVoiceNode) {
      try {
        this.currentVoiceNode.onended = null;
        this.currentVoiceNode.stop();
      } catch {}
      this.currentVoiceNode = null;
    }
    this.voicePlaying = false;
    this.applyVolumes();
  }

  getAvailableVoiceClips() {
    return Object.keys(VOICE_CLIPS);
  }
}
