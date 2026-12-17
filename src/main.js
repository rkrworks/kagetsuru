/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * Main 3D Engine Orchestrator:
 * - Three.js WebGL 2 PBR Renderer + ACESFilmicToneMapping + UnrealBloomPass
 * - Live 3D Animated Main Menu
 * - Seamless 9-Region 3D World Streaming & Hokora Fast Travel
 * - Full Input (Keyboard + Mouse PointerLock/Drag + Gamepad API)
 * - Fixed-Timestep Simulation, Dynamic Resolution Fallback, & Telemetry Hook
 */

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

import { GameSettings } from './core/config.js';
import {
  SaveManager, createDefaultSaveData, parseSaveJson,
} from './core/save.js';
import { AudioEngine3D } from './core/audio.js';
import {
  REGIONS, BOSS_INFO, CUTSCENES, NPC_DIALOGUES, LORE_ENTRIES, TALISMANS, RELICS, QUESTS, ENDINGS,
} from './data/narrative.js';
import { World3D } from './engine/world3d.js';
import { createKagenoriRigV2 } from './engine/protagonist_v2.js';
import { DojoController } from './ui/dojo.js';
import { ThirdPersonCamera } from './engine/camera3d.js';
import { CombatSystem3D } from './engine/combat3d.js';
import { UIController } from './ui/hud.js';

class Kagetsuro3DGame {
  constructor() {
    this.settings = new GameSettings();
    this.settings.load();
    this.saveManager = new SaveManager();
    this.save = createDefaultSaveData();
    this.audio = new AudioEngine3D(this.settings);

    this.mode = 'menu'; // 'menu', 'playing', 'cutscene', 'dead'
    this.practiceBossId = -1;
    this.currentRegion = 0;

    // Renderer & Scene
    this.canvas = document.getElementById('game-canvas');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: this.settings.antialias,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * this.settings.renderScale);
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = this.settings.shadows;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.48;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.15, 260);

    // Post-processing bloom composer
    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      this.settings.bloomStrength,
      0.45,
      0.78
    );
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloomPass);

    // Core 3D Subsystems
    this.world = new World3D(this.scene, this.renderer);
    this.playerRig = createKagenoriRigV2();
    this.scene.add(this.playerRig.group);
    const kageRim = new THREE.PointLight(0xffdfb0, 1.35, 7.5, 1.6);
    kageRim.position.set(0.4, 2.2, 1.4);
    this.playerRig.group.add(kageRim);
    this.cameraCtrl = new ThirdPersonCamera(this.camera, this.settings);

    this.dojo = new DojoController(this);
    this.combat = new CombatSystem3D(this.scene, this.world, this.audio, this.cameraCtrl, this.settings, {
      onBossStart: (boss) => this._onBossStart(boss),
      onBossPhase: (boss) => this.ui.showToast(`${boss.bossMeta.name}: "${boss.bossMeta.phase2Line}"`, '#e63946'),
      onBossDefeat: (boss) => this._onBossDefeat(boss),
      onPlayerDeath: () => this._onPlayerDeath(),
      onFloatingText: (txt, col) => this.ui.spawnFloatingText(txt, col),
      onAchievement: (id) => this._unlockAchievement(id),
    });

    this.ui = new UIController({
      getState: () => ({ save: this.save, settings: this.settings, saveManager: this.saveManager }),
      onNewGame: () => this.startNewGame(),
      onContinue: () => this.continueGame(),
      onTravelRegion: (rid) => this.loadRegion(rid, 'hokora'),
      onStartBossPractice: (bid) => this.startBossPractice(bid),
      onOpenDojo: () => this.dojo.enter(),
      onPlayCutscene: (idx) => this.playCutscene(idx),
      onReplayVoice: () => this.audio.replayLastVoice(),
      onStopVoice: () => this.audio.stopVoice(),
      onUpgradeKatana: () => this.upgradeKatana(),
      onSaveSlot: (slot) => this._saveToSlot(slot),
      onLoadSlot: (slot) => this._loadFromSlot(slot),
      onImportSaveJson: (json) => this._importSaveJson(json),
      onSettingsChanged: () => this.applySettings(),
      onRespawn: () => this.respawnAtCheckpoint(),
      onReturnToMenu: () => this.enterMainMenu(),
    });

    // Input state
    this.keysDown = new Set();
    this.justPressed = new Set();
    this.mouseRightDown = false;
    this.chargeDownTime = 0;
    this.lastFrameTime = performance.now();
    this.elapsedTime = 0;

    // Performance Telemetry
    this.perf = { fps: 60, frameMs: 16.6, drawCalls: 0, triangles: 0, frames: 0, accumMs: 0, dynamicScale: this.settings.renderScale };

    this._bindEvents();
    this.enterMainMenu();

    // Expose clean test & telemetry API for QA / automated verification
    window.__KAGETSURO__ = this;
    requestAnimationFrame((t) => this._loop(t));
  }

  _bindEvents() {
    window.addEventListener('resize', () => this._onResize());

    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')) return;
      if (!this.keysDown.has(e.code)) this.justPressed.add(e.code);
      this.keysDown.add(e.code);

      if (this.mode === 'cutscene') {
        if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); this.ui.advanceCutscene(); }
        else if (e.code === 'KeyR') this.audio.replayLastVoice();
        else if (e.code === 'Escape') this.ui.finishCutscene();
        return;
      }

      if (e.code === 'Escape') {
        if (this.ui.activeModal) this.ui.closeModal();
        else if (this.mode === 'playing') this.ui.openModal('pause');
        return;
      }
      if (this.mode === 'playing') {
        if (e.code === this.settings.keys.inventory) {
          e.preventDefault();
          this.ui.activeModal === 'inventory' ? this.ui.closeModal() : this.ui.openModal('inventory');
        } else if (e.code === this.settings.keys.worldMap) {
          this.ui.activeModal === 'map' ? this.ui.closeModal() : this.ui.openModal('map');
        } else if (e.code === this.settings.keys.journal) {
          this.ui.activeModal === 'journal' ? this.ui.closeModal() : this.ui.openModal('journal');
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });

    this.canvas.addEventListener('mousedown', (e) => {
      this.audio.init();
      const activePlay = this.mode === 'playing' || (this.mode === 'dojo' && this.dojo.liveCombat);
      if (!activePlay || this.ui.activeModal) return;
      if (e.button === 0) {
        this.justPressed.add('MOUSE_LMB');
      } else if (e.button === 2) {
        this.mouseRightDown = true;
        this.chargeDownTime = performance.now();
      } else if (e.button === 1) {
        e.preventDefault();
        this.combat.toggleLockOn();
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 2 && this.mouseRightDown) {
        this.mouseRightDown = false;
        const heldMs = performance.now() - this.chargeDownTime;
        if (this.mode === 'playing' && !this.ui.activeModal) {
          if (heldMs > 380) this.justPressed.add('MOUSE_CHARGED');
          else this.justPressed.add('MOUSE_RMB');
        }
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    window.addEventListener('mousemove', (e) => {
      const activePlay = this.mode === 'playing' || (this.mode === 'dojo' && this.dojo.liveCombat);
      if (!activePlay || this.ui.activeModal) return;
      if (document.pointerLockElement === this.canvas || this.mouseRightDown) {
        this.cameraCtrl.addInput(e.movementX, e.movementY);
      }
    });

    this.canvas.addEventListener('dblclick', () => {
      if (this.mode === 'playing' && !this.ui.activeModal && this.canvas.requestPointerLock) {
        this.canvas.requestPointerLock();
      }
    });
  }

  _onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const scale = this.settings.dynamicResolution ? this.perf.dynamicScale : this.settings.renderScale;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * scale);
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
  }

  applySettings() {
    this.settings.save();
    this.renderer.shadowMap.enabled = this.settings.shadows;
    this.bloomPass.strength = this.settings.bloom ? this.settings.bloomStrength : 0;
    this.world.applyGraphicsSettings(this.settings);
    this.audio.applyVolumes();
    this._onResize();
  }

  enterMainMenu() {
    this.mode = 'menu';
    this.practiceBossId = -1;
    this.world.loadRegion(0, this.settings);
    this.combat.clearEnemies();
    const spawn = this.world.getPlayerSpawn('start');
    this.playerRig.group.position.set(spawn.x, spawn.y, spawn.z);
    this.playerRig.group.rotation.y = Math.PI * 0.35;
    this.cameraCtrl.setCinematic({
      focusPos: new THREE.Vector3(spawn.x, spawn.y + 0.2, spawn.z),
      distance: 4.8,
      height: 1.9,
      lookHeight: 1.35,
      orbitSpeed: 0.14,
      angle: 0.9,
    });
    const slots = this.saveManager.listSlots();
    this.ui.showMainMenu(slots.some((s) => s.occupied));
  }

  startNewGame() {
    this.audio.init();
    this.save = createDefaultSaveData();
    this.save.difficulty = this.settings.difficulty;
    this.practiceBossId = -1;
    this.combat.syncFromSave(this.save);
    this.ui.hideMainMenu();
    this.loadRegion(0, 'start');
    this._unlockAchievement(0);
    // Play opening voiced cinematic!
    this.playCutscene(0);
  }

  continueGame() {
    this.audio.init();
    const slots = this.saveManager.listSlots();
    const first = slots.find((s) => s.occupied);
    if (first) this._loadFromSlot(first.slot);
    else this.startNewGame();
  }

  startBossPractice(bossId) {
    this.audio.init();
    const boss = BOSS_INFO[bossId];
    if (!boss) return;
    this.practiceBossId = bossId;
    this.save = createDefaultSaveData();
    this.save.katanaLevel = Math.min(4, 1 + Math.floor(bossId / 2));
    this.save.maxHp = 120 + bossId * 12;
    this.save.hp = this.save.maxHp;
    this.save.healsLeft = 4;
    this.save.maxHeals = 4;
    this.combat.syncFromSave(this.save);
    this.ui.hideMainMenu();
    this.loadRegion(boss.regionId, 'boss');
    this.ui.showToast(`BOSS PRACTICE: ${boss.name}`, '#e63946');
  }

  loadRegion(regionId, entrySide = 'start') {
    this.currentRegion = Math.max(0, Math.min(8, regionId));
    this.save.region = this.currentRegion;
    this.save.regionsVisited[this.currentRegion] = true;

    this.world.loadRegion(this.currentRegion, this.settings);
    const spawn = this.world.getPlayerSpawn(entrySide);
    this.combat.player.pos.set(spawn.x, spawn.y, spawn.z);
    this.combat.player.vel.set(0, 0, 0);
    this.combat.player.yaw = spawn.yaw ?? Math.PI * 0.5;
    this.cameraCtrl.setCinematic(null);
    this.cameraCtrl.snapToPlayer(this.combat.player.pos, this.combat.player.yaw);

    // Sync already-broken secrets & collected items
    for (const obj of this.world.getInteractables()) {
      if (obj.type === 'secret_wall' && this.save.secretsBroken[obj.data.secretId]) {
        this.world.breakSecretWall(obj.data.secretId);
      }
      if (obj.type === 'talisman' && this.save.talismansUnlocked[obj.data.talismanId]) {
        obj.collected = true;
        if (obj.mesh) obj.mesh.visible = false;
      }
      if (obj.type === 'relic' && this.save.relics[obj.data.relicId]) {
        obj.collected = true;
        if (obj.mesh) obj.mesh.visible = false;
      }
    }

    this.combat.spawnRegionEnemies(this.world.getEnemySpawns(), this.save.bossesDefeated, this.practiceBossId);
    this.mode = 'playing';
    this.ui.showRegionBanner(this.currentRegion);

    // Adaptive music & ambience per region
    const ambKey = this.currentRegion === 7 ? 'amb_veil' : this.currentRegion === 2 ? 'amb_shrine' : 'amb_wind';
    this.audio.setAmbience(ambKey);
    this.audio.setMusic(this.currentRegion === 8 ? 'mus_emotional' : 'mus_explore');
  }

  playCutscene(idx, onDone = null) {
    const cs = CUTSCENES[idx];
    if (!cs) { if (onDone) onDone(); return; }
    this.mode = 'cutscene';
    this.save.cutscenesSeen[idx] = true;
    this.audio.setMusic(cs.emotionalMusic ? 'mus_emotional' : 'mus_explore');

    this.cameraCtrl.setCinematic({
      focusPos: this.combat.player.pos.clone(),
      distance: 4.5,
      height: 1.85,
      lookHeight: 1.4,
      orbitSpeed: 0.12,
      angle: this.cameraCtrl.yaw + 0.6,
    });

    const hasVoice = this.audio.getAvailableVoiceClips().includes(cs.voiceClip);
    if (hasVoice) this.audio.playVoice(cs.voiceClip);

    this.ui.startCutscene(cs, hasVoice, () => {
      this.cameraCtrl.setCinematic(null);
      this.mode = 'playing';
      if (onDone) onDone();
    });
  }

  _onBossStart(boss) {
    const info = boss.bossMeta;
    if (info) this.ui.showToast(`${info.name}: "${info.introLine}"`, '#e4ba63');
  }

  _onBossDefeat(boss) {
    const bid = boss.bossId;
    const info = boss.bossMeta;
    this.save.bossesDefeated[bid] = true;
    this._unlockAchievement(Math.min(11, 2 + bid));
    this.ui.showToast(`SOLAR SEAL CLEARED — ${info.name} DEFEATED!`, '#7ef5b8');
    this.audio.setMusic('mus_explore');

    if (this.practiceBossId >= 0) {
      setTimeout(() => this.enterMainMenu(), 2600);
      return;
    }

    // Final boss completion -> Ending cutscene!
    if (bid === 5) {
      this.save.storyComplete = true;
      this.save.endingChosen = this.save.relics[5] ? 3 : 1;
      this._unlockAchievement(9);
      setTimeout(() => {
        this.playCutscene(11, () => {
          const endObj = ENDINGS[this.save.endingChosen - 1] || ENDINGS[0];
          this.ui.showToast(`CAMPAIGN COMPLETE — ENDING: ${endObj.title}`, '#ffd166');
          this._saveToSlot(1);
        });
      }, 1500);
    } else {
      this._saveToSlot(1);
    }
  }

  _onPlayerDeath() {
    this.mode = 'dead';
    this.save.deaths++;
    this.ui.showDeathScreen(true);
  }

  respawnAtCheckpoint() {
    this.ui.showDeathScreen(false);
    this.combat.player.hp = this.combat.player.maxHp;
    this.combat.player.healsLeft = this.combat.player.maxHeals;
    this.combat.player.spirit = Math.max(40, this.combat.player.spirit);
    this.combat.player.dead = false;
    this.loadRegion(this.save.checkpointRegion ?? this.currentRegion, 'hokora');
  }

  upgradeKatana() {
    const cost = this.save.katanaLevel * 120;
    if (this.save.katanaLevel >= 4 || this.combat.player.koku < cost) return;
    this.combat.player.koku -= cost;
    this.combat.player.katanaLevel++;
    this.combat.syncToSave(this.save);
    this.audio.playSfx('parry');
    this.ui.showToast(`Hoshikiri tempered to Level ${this.save.katanaLevel}!`, '#ffd166');
  }

  _unlockAchievement(id) {
    if (!this.save.achievements[id]) {
      this.save.achievements[id] = true;
    }
  }

  _saveToSlot(slot) {
    this.combat.syncToSave(this.save);
    const res = this.saveManager.saveSlot(slot, this.save);
    if (res.ok) this.ui.showToast(`Progress saved to Slot ${slot} (FNV-1a verified)`, '#7ef5b8');
    else this.ui.showToast(`Save failed: ${res.error}`, '#e63946');
  }

  _loadFromSlot(slot) {
    const res = this.saveManager.loadSlot(slot);
    if (!res.ok) {
      this.ui.showToast(res.error || 'Could not load slot', '#e63946');
      return;
    }
    this.save = res.data;
    this.practiceBossId = -1;
    this.combat.syncFromSave(this.save);
    this.ui.hideMainMenu();
    this.loadRegion(this.save.region, 'hokora');
    this.ui.showToast(`Loaded Slot ${slot}${res.recoveredFromBackup ? ' (Recovered from .bak)' : ''}`, '#7ef5b8');
  }

  _importSaveJson(jsonStr) {
    const res = parseSaveJson(jsonStr);
    if (!res.ok) {
      this.ui.showToast(`Import rejected: ${res.error}`, '#e63946');
      return false;
    }
    this.save = res.data;
    this.saveManager.saveSlot(1, this.save);
    this.combat.syncFromSave(this.save);
    this.ui.hideMainMenu();
    this.loadRegion(this.save.region, 'hokora');
    this.ui.showToast(`Imported Schema v${res.migratedFrom} save successfully!`, '#7ef5b8');
    return true;
  }

  _handleInteract(obj) {
    this.audio.playSfx('interact');
    this.combat.triggerInteractAnim();
    if (obj.type === 'hokora') {
      this.combat.player.hp = this.combat.player.maxHp;
      this.combat.player.healsLeft = this.combat.player.maxHeals;
      this.combat.player.spirit = this.combat.player.maxSpirit;
      this.save.checkpointRegion = this.currentRegion;
      this._saveToSlot(1);
      this.ui.showToast('Rested at Hokora Shrine — Vitality & Heals Restored', '#7ef5b8');
    } else if (obj.type === 'portal_next' && this.currentRegion < 8) {
      this.loadRegion(this.currentRegion + 1, 'west');
    } else if (obj.type === 'portal_prev' && this.currentRegion > 0) {
      this.loadRegion(this.currentRegion - 1, 'east');
    } else if (obj.type === 'stele') {
      const lid = obj.data.loreId;
      this.save.loreUnlocked[lid] = true;
      const entry = LORE_ENTRIES[lid];
      if (entry) this.ui.showToast(`LORE UNLOCKED: ${entry.title} — ${entry.body}`, '#89d6fb');
    } else if (obj.type === 'talisman' && !obj.collected) {
      obj.collected = true;
      if (obj.mesh) obj.mesh.visible = false;
      const tid = obj.data.talismanId;
      this.save.talismansUnlocked[tid] = true;
      this.ui.showToast(`TALISMAN OBTAINED: ${TALISMANS[tid].name}`, '#ffd166');
    } else if (obj.type === 'relic' && !obj.collected) {
      obj.collected = true;
      if (obj.mesh) obj.mesh.visible = false;
      const rid = obj.data.relicId;
      this.save.relics[rid] = true;
      const r = RELICS[rid];
      this.ui.showToast(`RELIC RECOVERED: ${r.name}`, '#ffd166');
    } else if (obj.type === 'forge') {
      this.ui.openModal('inventory');
    } else if (obj.type === 'npc') {
      const nid = obj.data.npcId;
      const npc = NPC_DIALOGUES[nid];
      if (npc) {
        const qId = obj.data.questId ?? nid;
        const st = this.save.questStage[qId] || 0;
        if (st === 0) {
          this.save.questStage[qId] = 1;
          this.ui.showToast(`${npc.name}: "${npc.questLines.start}" [Quest Started: ${QUESTS[qId]?.title || ''}]`, '#e4ba63');
        } else if (st === 1 && (this.save.bossesDefeated[Math.min(5, qId)] || this.save.relics[Math.min(5, qId)])) {
          this.save.questStage[qId] = 2;
          this.combat.player.koku += (QUESTS[qId]?.kokuReward || 150);
          this._unlockAchievement(8);
          this.ui.showToast(`${npc.name}: "${npc.questLines.complete}"`, '#7ef5b8');
        } else {
          const line = npc.greetings[Math.floor(Math.random() * npc.greetings.length)];
          this.ui.showToast(`${npc.name}: "${line}"`, '#e4ba63');
        }
      }
    }
  }

  _readInput() {
    const k = this.settings.keys;
    let moveZ = (this.keysDown.has(k.moveForward) ? 1 : 0) - (this.keysDown.has(k.moveBack) ? 1 : 0);
    let moveX = (this.keysDown.has(k.moveRight) ? 1 : 0) - (this.keysDown.has(k.moveLeft) ? 1 : 0);
    let sprint = this.keysDown.has(k.sprint);

    // Gamepad API support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const gp = pads[0];
    if (gp) {
      if (Math.abs(gp.axes[0]) > 0.18) moveX = gp.axes[0];
      if (Math.abs(gp.axes[1]) > 0.18) moveZ = -gp.axes[1];
      if (Math.abs(gp.axes[2]) > 0.18 || Math.abs(gp.axes[3]) > 0.18) {
        this.cameraCtrl.addInput(gp.axes[2] * 14, gp.axes[3] * 10);
      }
      if (gp.buttons[10]?.pressed) sprint = true;
    }

    const inp = {
      moveX,
      moveZ,
      sprint,
      jumpPressed: this.justPressed.has(k.jump),
      lightPressed: this.justPressed.has(k.lightAttack) || this.justPressed.has('MOUSE_LMB'),
      heavyPressed: this.justPressed.has(k.heavyAttack) || this.justPressed.has('MOUSE_RMB'),
      chargedReleased: this.justPressed.has('MOUSE_CHARGED'),
      deflectPressed: this.justPressed.has(k.deflect),
      blockHeld: this.keysDown.has(k.deflect),
      dodgePressed: this.justPressed.has(k.dodge),
      spiritPressed: this.justPressed.has(k.spirit),
      healPressed: this.justPressed.has(k.heal),
      interactPressed: this.justPressed.has(k.interact),
      lockPressed: this.justPressed.has(k.lockOn),
    };
    this.justPressed.clear();
    return inp;
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));

    // Optional FPS limiter
    const rawMs = now - this.lastFrameTime;
    if (this.settings.fpsLimit > 0 && rawMs < (1000 / this.settings.fpsLimit) - 1.5) return;
    this.lastFrameTime = now;

    const dt = Math.min(rawMs / 1000, 0.05);
    this.elapsedTime += dt;

    // Performance stats & optional dynamic resolution fallback
    this.perf.frames++;
    this.perf.accumMs += rawMs;
    if (this.perf.accumMs >= 500) {
      this.perf.fps = Math.round((this.perf.frames * 1000) / this.perf.accumMs);
      this.perf.frameMs = this.perf.accumMs / this.perf.frames;
      this.perf.drawCalls = this.renderer.info.render.calls;
      this.perf.triangles = this.renderer.info.render.triangles;
      this.perf.frames = 0;
      this.perf.accumMs = 0;

      if (this.settings.dynamicResolution) {
        if (this.perf.fps < 28 && this.perf.dynamicScale > 0.55) {
          this.perf.dynamicScale = Math.max(0.55, this.perf.dynamicScale - 0.05);
          this._onResize();
        } else if (this.perf.fps > 45 && this.perf.dynamicScale < this.settings.renderScale) {
          this.perf.dynamicScale = Math.min(this.settings.renderScale, this.perf.dynamicScale + 0.05);
          this._onResize();
        }
      }
    }

    // Update 3D world animations
    this.world.update(dt, this.elapsedTime, this.combat.player.pos);

    if (this.mode === 'dojo') {
      const dojoInput = this.dojo.liveCombat ? this._readInput() : null;
      this.dojo.update(dt, this.elapsedTime, dojoInput);
    } else if (this.mode === 'menu') {
      this.playerRig.updateAnimation('idle', dt, this.elapsedTime, 0);
      this.cameraCtrl.update(dt, this.playerRig.group.position, this.world, this.elapsedTime);
    } else if (this.mode === 'cutscene') {
      this.playerRig.updateAnimation('idle', dt, this.elapsedTime, 0, { world: this.world, grounded: true, speaking: true, footIK: true });
      this.cameraCtrl.update(dt, this.combat.player.pos, this.world, this.elapsedTime);
    } else if (this.mode === 'playing' && !this.ui.activeModal) {
      this.save.playtimeSec += dt;
      const input = this._readInput();
      if (input.lockPressed) this.combat.toggleLockOn();

      this.combat.update(dt, this.elapsedTime, input, this.playerRig, this.save, this.currentRegion);
      this.cameraCtrl.update(dt, this.combat.player.pos, this.world, this.elapsedTime);

      // Update 3D audio listener
      const fwd = new THREE.Vector3();
      this.camera.getWorldDirection(fwd);
      this.audio.updateListener(this.camera.position, fwd, this.camera.up);

      // Find nearest interactable
      let nearest = null;
      let bestD = 3.6;
      for (const obj of this.world.getInteractables()) {
        if (obj.collected || obj.type === 'secret_wall') continue;
        const d = Math.hypot(obj.x - this.combat.player.pos.x, obj.z - this.combat.player.pos.z);
        if (d < (obj.radius || bestD)) {
          bestD = d;
          nearest = obj;
        }
      }
      if (nearest && input.interactPressed) this._handleInteract(nearest);

      // Lock-on reticle projection
      if (this.cameraCtrl.lockTarget && this.cameraCtrl.lockTarget.alive) {
        const v = this.cameraCtrl.lockTarget.pos.clone();
        v.y += this.cameraCtrl.lockTarget.isBoss ? 1.8 : 1.2;
        v.project(this.camera);
        if (v.z < 1) {
          this.ui.updateLockReticle({
            x: (v.x * 0.5 + 0.5) * window.innerWidth,
            y: (-v.y * 0.5 + 0.5) * window.innerHeight,
          });
        } else this.ui.updateLockReticle(null);
      } else {
        this.ui.updateLockReticle(null);
      }

      this.ui.updateHud(this.combat.player, this.save, this.combat.activeBoss, nearest, this.perf, this.settings);
    }

    // Render frame (with bloom if enabled, else direct fast path for Very Low/Low!)
    if (this.settings.bloom && this.settings.bloomStrength > 0.01) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }
}

new Kagetsuro3DGame();
