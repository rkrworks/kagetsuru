/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * Agent 4: 3D Gameplay, Third-Person Movement, Combat, Hitboxes, VFX, Enemy & Boss AI.
 */

import * as THREE from 'three';
import { createEnemyRig, createBossRig } from './characters3d.js';
import { BOSS_INFO } from '../data/narrative.js';

export class CombatVfxPool {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.rings = [];
    this.projectiles = [];

    this._sparkGeo = new THREE.BoxGeometry(0.08, 0.08, 0.28);
    this._orbGeo = new THREE.SphereGeometry(0.28, 10, 10);
    this._ringGeo = new THREE.RingGeometry(0.25, 0.48, 24);
    this._ringGeo.rotateX(-Math.PI / 2);
  }

  spawnSparks(pos, colorHex, count = 14, speed = 7.5) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this._sparkGeo, mat);
      m.position.copy(pos);
      const a = Math.random() * Math.PI * 2;
      const up = (Math.random() * 0.7 + 0.2) * speed;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      const vx = Math.cos(a) * spd;
      const vz = Math.sin(a) * spd;
      m.lookAt(pos.x + vx, pos.y + up, pos.z + vz);
      this.scene.add(m);
      this.particles.push({ mesh: m, mat, vx, vy: up, vz, life: 0.35 + Math.random() * 0.25, maxLife: 0.55, sharedMat: i > 0 });
    }
  }

  spawnShockRing(pos, colorHex, maxScale = 4.5, duration = 0.42) {
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const m = new THREE.Mesh(this._ringGeo, mat);
    m.position.set(pos.x, pos.y + 0.12, pos.z);
    this.scene.add(m);
    this.rings.push({ mesh: m, mat, life: duration, maxLife: duration, maxScale });
  }

  spawnProjectile({ fromPlayer, pos, vel, colorHex, damage, radius = 0.55, life = 2.8, kind = 'orb' }) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    const geo = kind === 'wave' ? new THREE.BoxGeometry(1.5, 0.22, 0.45) : this._orbGeo;
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    if (kind === 'wave') {
      mesh.rotation.y = Math.atan2(vel.x, vel.z);
    }
    this.scene.add(mesh);
    this.projectiles.push({
      mesh,
      mat,
      ownGeo: kind === 'wave',
      fromPlayer,
      pos: pos.clone(),
      vel: vel.clone(),
      damage,
      radius,
      life,
      active: true,
    });
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        if (!p.sharedMat) p.mat.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vy -= 18 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      const t = p.life / p.maxLife;
      p.mesh.scale.setScalar(Math.max(0.05, t));
      p.mat.opacity = t;
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.scene.remove(r.mesh);
        r.mat.dispose();
        this.rings.splice(i, 1);
        continue;
      }
      const prog = 1 - r.life / r.maxLife;
      const s = 0.5 + prog * r.maxScale;
      r.mesh.scale.set(s, s, s);
      r.mat.opacity = (1 - prog) * 0.8;
    }

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      if (!pr.active || pr.life <= 0) {
        this.scene.remove(pr.mesh);
        if (pr.ownGeo) pr.mesh.geometry.dispose();
        pr.mat.dispose();
        this.projectiles.splice(i, 1);
        continue;
      }
      pr.pos.addScaledVector(pr.vel, dt);
      pr.mesh.position.copy(pr.pos);
    }
  }

  clear() {
    for (const p of this.particles) { this.scene.remove(p.mesh); if (!p.sharedMat) p.mat.dispose(); }
    for (const r of this.rings) { this.scene.remove(r.mesh); r.mat.dispose(); }
    for (const pr of this.projectiles) {
      this.scene.remove(pr.mesh);
      if (pr.ownGeo) pr.mesh.geometry.dispose();
      pr.mat.dispose();
    }
    this.particles.length = 0;
    this.rings.length = 0;
    this.projectiles.length = 0;
  }
}

export class EnemyEntity3D {
  constructor(scene, spawn, difficultyScale = 1.0) {
    this.scene = scene;
    this.kind = spawn.kind;
    this.isBoss = Boolean(spawn.isBoss);
    this.bossId = this.isBoss ? spawn.bossId : -1;
    this.bossMeta = this.isBoss ? BOSS_INFO[this.bossId] : null;

    this.spawnPos = new THREE.Vector3(spawn.x, 0, spawn.z);
    this.pos = new THREE.Vector3(spawn.x, 0, spawn.z);
    this.vel = new THREE.Vector3();
    this.yaw = Math.PI;
    this.alive = true;

    const baseStats = this.isBoss
      ? {
          hp: this.bossMeta ? this.bossMeta.maxHp : 280,
          stagger: this.bossMeta ? this.bossMeta.maxStagger : 90,
          radius: 1.15,
          reach: 3.1,
          speed: 4.5,
          dmg: 18 + this.bossId * 2.5,
          koku: 120 + this.bossId * 35,
        }
      : {
          hp: [55, 42, 48, 82, 45, 72, 110, 76, 84, 98][spawn.kind % 10] || 60,
          stagger: 50,
          radius: 0.65,
          reach: 2.15,
          speed: spawn.kind === 2 || spawn.kind === 4 ? 5.6 : 3.9,
          dmg: 11 + (spawn.kind % 5) * 2,
          koku: 18 + (spawn.kind % 6) * 6,
        };

    this.maxHp = Math.round(baseStats.hp * difficultyScale);
    this.hp = this.maxHp;
    this.maxStagger = baseStats.stagger;
    this.stagger = 0;
    this.radius = baseStats.radius;
    this.reach = baseStats.reach;
    this.moveSpeed = baseStats.speed;
    this.damage = Math.round(baseStats.dmg);
    this.kokuReward = baseStats.koku;

    this.phase = 1;
    this.state = 'idle'; // idle, chase, telegraph, attack, recover, stagger, hurt, death
    this.stateTimer = 0;
    this.attackCooldown = 0.9 + Math.random() * 0.6;
    this.attackPattern = 0;
    this.attackDidHit = false;
    this.hitFlash = 0;
    this.deathTimer = 0;
    this.aggroed = false;
    this.phaseShiftTriggered = false;

    this.rig = this.isBoss ? createBossRig(this.bossId) : createEnemyRig(this.kind);
    this.rig.group.position.copy(this.pos);
    scene.add(this.rig.group);
  }

  takeDamage(amount, staggerDmg, knockDir, isParryCounter = false) {
    if (!this.alive) return { killed: false, staggered: false, phaseChanged: false };
    const mult = this.state === 'stagger' ? 1.55 : 1.0;
    const finalDmg = Math.max(1, Math.round(amount * mult * (isParryCounter ? 1.4 : 1.0)));
    this.hp = Math.max(0, this.hp - finalDmg);
    this.stagger = Math.min(this.maxStagger, this.stagger + staggerDmg);
    this.hitFlash = 0.22;
    if (this.rig.setHitFlash) this.rig.setHitFlash(1.0);

    if (knockDir) {
      const kb = this.isBoss ? 2.2 : 5.5;
      this.vel.x += knockDir.x * kb;
      this.vel.z += knockDir.z * kb;
    }

    let phaseChanged = false;
    if (this.isBoss && this.hp > 0) {
      const hpRatio = this.hp / this.maxHp;
      const maxPhases = this.bossMeta ? this.bossMeta.phases : 2;
      if (this.phase === 1 && hpRatio <= 0.58) {
        this.phase = 2;
        phaseChanged = true;
        if (this.rig.setPhase) this.rig.setPhase(2);
        this.state = 'phase_shift';
        this.stateTimer = 0.9;
      } else if (maxPhases >= 3 && this.phase === 2 && hpRatio <= 0.28) {
        this.phase = 3;
        phaseChanged = true;
        if (this.rig.setPhase) this.rig.setPhase(3);
        this.state = 'phase_shift';
        this.stateTimer = 0.9;
      }
    }

    let staggered = false;
    if (this.hp <= 0) {
      this.alive = false;
      this.state = 'death';
      this.deathTimer = 2.0;
      return { killed: true, finalDmg, staggered: false, phaseChanged };
    }

    if (this.stagger >= this.maxStagger && this.state !== 'stagger' && !phaseChanged) {
      this.state = 'stagger';
      this.stateTimer = this.isBoss ? 2.4 : 2.1;
      this.stagger = 0;
      staggered = true;
    } else if (!this.isBoss && this.state !== 'attack' && this.state !== 'stagger') {
      this.state = 'hurt';
      this.stateTimer = 0.22;
    }

    return { killed: false, finalDmg, staggered, phaseChanged };
  }

  dispose() {
    this.scene.remove(this.rig.group);
    if (this.rig.dispose) this.rig.dispose();
  }
}

export class CombatSystem3D {
  constructor(scene, world, audio, cameraCtrl, settings, hooks = {}) {
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.cameraCtrl = cameraCtrl;
    this.settings = settings;
    this.hooks = hooks; // { onBossStart, onBossPhase, onBossDefeat, onPlayerDeath, onFloatingText, onAchievement }

    this.vfx = new CombatVfxPool(scene);
    this.enemies = [];
    this.activeBoss = null;

    // Player 3D state
    this.player = {
      pos: new THREE.Vector3(-38, 0, 0),
      vel: new THREE.Vector3(),
      yaw: Math.PI * 0.5,
      radius: 0.48,
      grounded: true,
      coyoteTimer: 0,
      hp: 100,
      maxHp: 100,
      spirit: 45,
      maxSpirit: 100,
      healsLeft: 3,
      maxHeals: 3,
      koku: 50,
      katanaLevel: 1,
      // Combat state machine
      animState: 'idle',
      attackTimer: 0,
      attackDuration: 0,
      attackType: 'none', // light1, light2, light3, heavy, charged, spirit, aerial
      comboStep: 0,
      comboWindow: 0,
      chargeHold: 0,
      hitIdsThisSwing: new Set(),
      dodgeTimer: 0,
      dodgeCooldown: 0,
      dodgeDir: new THREE.Vector3(1, 0, 0),
      deflectTimer: 0,
      deflectCooldown: 0,
      parryBuffTimer: 0,
      healTimer: 0,
      hurtTimer: 0,
      invulnTimer: 0,
      hitFlash: 0,
      footstepAccum: 0,
      dead: false,
    };

    this.hitStopTimer = 0;
    this.slowMoTimer = 0;
    this._tmpVecA = new THREE.Vector3();
    this._tmpVecB = new THREE.Vector3();
    this._tmpForward = new THREE.Vector3();
    this._tmpRight = new THREE.Vector3();
  }

  syncFromSave(save) {
    const p = this.player;
    p.hp = save.hp;
    p.maxHp = save.maxHp;
    p.spirit = save.spirit;
    p.maxSpirit = save.maxSpirit;
    p.healsLeft = save.healsLeft;
    p.maxHeals = save.maxHeals;
    p.koku = save.koku;
    p.katanaLevel = save.katanaLevel;
    p.dead = false;
    p.hurtTimer = 0;
    p.invulnTimer = 0.6;
  }

  syncToSave(save) {
    const p = this.player;
    save.px = Math.round(p.pos.x * 10) / 10;
    save.py = Math.round(p.pos.y * 10) / 10;
    save.pz = Math.round(p.pos.z * 10) / 10;
    save.hp = Math.round(p.hp);
    save.maxHp = Math.round(p.maxHp);
    save.spirit = Math.round(p.spirit);
    save.maxSpirit = Math.round(p.maxSpirit);
    save.healsLeft = p.healsLeft;
    save.maxHeals = p.maxHeals;
    save.koku = p.koku;
    save.katanaLevel = p.katanaLevel;
  }

  clearEnemies() {
    for (const e of this.enemies) e.dispose();
    this.enemies.length = 0;
    this.activeBoss = null;
    this.cameraCtrl.setBossMode(false);
    this.cameraCtrl.setLockTarget(null);
    this.vfx.clear();
  }

  spawnRegionEnemies(spawns, bossesDefeated, practiceBossId = -1) {
    this.clearEnemies();
    const diffScale = this.settings.difficulty === 0 ? 0.72 : this.settings.difficulty === 2 ? 1.25 : 1.0;

    for (const sp of spawns) {
      if (practiceBossId >= 0) {
        if (!sp.isBoss || sp.bossId !== practiceBossId) continue;
      } else if (sp.isBoss && bossesDefeated && bossesDefeated[sp.bossId]) {
        continue;
      }
      const ent = new EnemyEntity3D(this.scene, sp, diffScale);
      ent.pos.y = this.world.getGroundHeight(ent.pos.x, ent.pos.z);
      ent.rig.group.position.copy(ent.pos);
      this.enemies.push(ent);
    }
  }

  toggleLockOn() {
    if (this.cameraCtrl.lockTarget && this.cameraCtrl.lockTarget.alive) {
      // Try switching to next closest enemy, or release
      const candidates = this.enemies
        .filter((e) => e.alive && e !== this.cameraCtrl.lockTarget && e.pos.distanceTo(this.player.pos) < 28)
        .sort((a, b) => a.pos.distanceTo(this.player.pos) - b.pos.distanceTo(this.player.pos));
      if (candidates.length > 0 && candidates[0].pos.distanceTo(this.player.pos) < 18) {
        this.cameraCtrl.setLockTarget(candidates[0]);
      } else {
        this.cameraCtrl.setLockTarget(null);
      }
      return;
    }

    let best = null;
    let bestDist = 28;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const d = e.pos.distanceTo(this.player.pos);
      if (d < bestDist) {
        bestDist = d;
        best = e;
      }
    }
    this.cameraCtrl.setLockTarget(best);
  }

  triggerLightAttack(save) {
    const p = this.player;
    if (p.dead || p.hurtTimer > 0 || p.dodgeTimer > 0.08 || p.healTimer > 0) return;
    if (p.attackTimer > 0.08) return;

    const swiftBonus = save?.talismansEquipped?.[1] ? 0.84 : 1.0;
    if (!p.grounded) {
      p.attackType = 'aerial';
      p.attackDuration = 0.34 * swiftBonus;
      p.attackTimer = p.attackDuration;
      p.animState = 'atk2';
      p.hitIdsThisSwing.clear();
      this.audio.playSfx('katana2');
      return;
    }

    p.comboStep = p.comboWindow > 0 ? ((p.comboStep % 3) + 1) : 1;
    p.comboWindow = 0.72;
    p.attackType = `light${p.comboStep}`;
    p.attackDuration = (p.comboStep === 3 ? 0.42 : 0.30) * swiftBonus;
    p.attackTimer = p.attackDuration;
    p.animState = `atk${p.comboStep}`;
    p.hitIdsThisSwing.clear();

    // Forward lunge step on slash
    const fwdX = Math.sin(p.yaw);
    const fwdZ = Math.cos(p.yaw);
    p.vel.x += fwdX * (p.comboStep === 3 ? 5.5 : 3.2);
    p.vel.z += fwdZ * (p.comboStep === 3 ? 5.5 : 3.2);

    this.audio.playSfx(`katana${p.comboStep}`);
  }

  triggerHeavyAttack(isCharged = false) {
    const p = this.player;
    if (p.dead || p.hurtTimer > 0 || p.dodgeTimer > 0.08 || p.attackTimer > 0.08) return;
    p.attackType = isCharged ? 'charged' : 'heavy';
    p.attackDuration = isCharged ? 0.56 : 0.48;
    p.attackTimer = p.attackDuration;
    p.animState = isCharged ? 'charged' : 'heavy';
    p.hitIdsThisSwing.clear();

    const fwdX = Math.sin(p.yaw);
    const fwdZ = Math.cos(p.yaw);
    p.vel.x += fwdX * (isCharged ? 9.5 : 5.8);
    p.vel.z += fwdZ * (isCharged ? 9.5 : 5.8);

    this.audio.playSfx(isCharged ? 'charged' : 'katana3', { pitch: 0.88 });
    if (isCharged) {
      this.vfx.spawnShockRing(p.pos, 0xffc857, 3.6, 0.35);
      this.cameraCtrl.addShake(0.22, 0.2);
    }
  }

  triggerDeflect(save) {
    const p = this.player;
    if (p.dead || p.deflectCooldown > 0 || p.dodgeTimer > 0) return;
    const bonus = (this.settings.timingAssist ? 0.14 : 0) + (save?.talismansEquipped?.[3] ? 0.08 : 0);
    p.deflectTimer = 0.30 + bonus;
    p.deflectCooldown = 0.42;
    p.attackTimer = 0;
    p.animState = 'deflect';
    this.audio.playSfx('katana1', { pitch: 1.35, volume: 0.45 });
  }

  triggerDodge(moveDir) {
    const p = this.player;
    if (p.dead || p.dodgeCooldown > 0) return;
    p.dodgeTimer = 0.28;
    p.dodgeCooldown = 0.48;
    p.invulnTimer = Math.max(p.invulnTimer, 0.32);
    p.attackTimer = 0;
    if (moveDir && moveDir.lengthSq() > 0.01) {
      p.dodgeDir.copy(moveDir).normalize();
      p.yaw = Math.atan2(p.dodgeDir.x, p.dodgeDir.z);
    } else {
      p.dodgeDir.set(Math.sin(p.yaw), 0, Math.cos(p.yaw));
    }
    p.animState = 'dash';
    this.audio.playSfx('dash');
    this.vfx.spawnSparks(new THREE.Vector3(p.pos.x, p.pos.y + 0.8, p.pos.z), 0x89d6fb, 8, 4.5);
  }

  triggerSpiritTechnique(save) {
    const p = this.player;
    if (p.dead || p.spirit < 28 || p.attackTimer > 0.1) return;
    p.spirit -= 28;
    p.attackType = 'spirit';
    p.attackDuration = 0.44;
    p.attackTimer = p.attackDuration;
    p.animState = 'spirit';

    const fwd = new THREE.Vector3(Math.sin(p.yaw), 0, Math.cos(p.yaw));
    const dmgBonus = save?.talismansEquipped?.[2] ? 1.55 : 1.0;
    const baseDmg = (34 + p.katanaLevel * 9) * dmgBonus;

    this.vfx.spawnProjectile({
      fromPlayer: true,
      pos: new THREE.Vector3(p.pos.x + fwd.x * 1.1, p.pos.y + 1.2, p.pos.z + fwd.z * 1.1),
      vel: fwd.multiplyScalar(22),
      colorHex: 0x6ce5ff,
      damage: Math.round(baseDmg),
      radius: 1.15,
      life: 1.4,
      kind: 'wave',
    });
    this.vfx.spawnShockRing(p.pos, 0x6ce5ff, 3.8, 0.38);
    this.cameraCtrl.addShake(0.18, 0.16);
    this.audio.playSfx('spirit');
  }

  triggerHeal() {
    const p = this.player;
    if (p.dead || p.healsLeft <= 0 || p.hp >= p.maxHp || p.healTimer > 0) return;
    p.healsLeft--;
    const amount = Math.round(p.maxHp * (this.settings.generousHealing ? 0.65 : 0.48));
    p.hp = Math.min(p.maxHp, p.hp + amount);
    p.healTimer = 0.55;
    p.animState = 'heal';
    this.audio.playSfx('heal');
    this.vfx.spawnShockRing(p.pos, 0x7ef5b8, 2.8, 0.45);
    this.vfx.spawnSparks(new THREE.Vector3(p.pos.x, p.pos.y + 1.1, p.pos.z), 0x7ef5b8, 12, 4.0);
    if (this.hooks.onFloatingText) this.hooks.onFloatingText(`+${amount} HP`, '#7ef5b8');
  }

  update(rawDt, time, input, playerRig, save) {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= rawDt;
      return;
    }
    let dt = Math.min(rawDt, 0.05);
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= rawDt;
      dt *= 0.32;
    }

    this._updatePlayer(dt, time, input, playerRig, save);
    this._updateEnemies(dt, time, save);
    this._updateProjectiles(dt, save);
    this.vfx.update(dt);
  }

  _updatePlayer(dt, time, input, playerRig, save) {
    const p = this.player;
    if (p.dead) {
      playerRig.updateAnimation('death', dt, time, 0);
      return;
    }

    p.comboWindow = Math.max(0, p.comboWindow - dt);
    p.dodgeCooldown = Math.max(0, p.dodgeCooldown - dt);
    p.deflectTimer = Math.max(0, p.deflectTimer - dt);
    p.deflectCooldown = Math.max(0, p.deflectCooldown - dt);
    p.parryBuffTimer = Math.max(0, p.parryBuffTimer - dt);
    p.healTimer = Math.max(0, p.healTimer - dt);
    p.hurtTimer = Math.max(0, p.hurtTimer - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    p.hitFlash = Math.max(0, p.hitFlash - dt);
    if (playerRig.setHitFlash) playerRig.setHitFlash(p.hitFlash > 0 ? 1 : 0);

    // Camera-relative movement direction
    const camFwd = this.cameraCtrl.getForwardFlat(this._tmpForward);
    const camRight = this.cameraCtrl.getRightFlat(this._tmpRight);
    const moveDir = this._tmpVecA.set(0, 0, 0);
    if (input.moveZ !== 0) moveDir.addScaledVector(camFwd, input.moveZ);
    if (input.moveX !== 0) moveDir.addScaledVector(camRight, input.moveX);
    const hasMove = moveDir.lengthSq() > 0.001;
    if (hasMove) moveDir.normalize();

    if (input.dodgePressed) this.triggerDodge(hasMove ? moveDir : null);
    if (input.deflectPressed) this.triggerDeflect(save);
    if (input.lightPressed) this.triggerLightAttack(save);
    if (input.heavyPressed) this.triggerHeavyAttack(false);
    if (input.chargedReleased) this.triggerHeavyAttack(true);
    if (input.spiritPressed) this.triggerSpiritTechnique(save);
    if (input.healPressed) this.triggerHeal();

    let moveSpeed = 0;
    if (p.dodgeTimer > 0) {
      p.dodgeTimer -= dt;
      const dashSpd = 14.5;
      p.vel.x = p.dodgeDir.x * dashSpd;
      p.vel.z = p.dodgeDir.z * dashSpd;
    } else if (p.attackTimer > 0) {
      p.attackTimer -= dt;
      p.vel.x *= Math.exp(-8 * dt);
      p.vel.z *= Math.exp(-8 * dt);
      // Active hitbox window aligned with sword swing arc!
      const prog = 1 - p.attackTimer / Math.max(0.01, p.attackDuration);
      if (prog >= 0.22 && prog <= 0.72) {
        this._checkPlayerWeaponHits(playerRig, save);
      }
      if (p.attackTimer <= 0) p.attackType = 'none';
    } else if (p.hurtTimer > 0) {
      p.vel.x *= Math.exp(-7 * dt);
      p.vel.z *= Math.exp(-7 * dt);
    } else {
      const targetSpd = input.sprint ? 9.4 : 6.2;
      if (hasMove) {
        const accel = p.grounded ? 18 : 8;
        p.vel.x = THREE.MathUtils.lerp(p.vel.x, moveDir.x * targetSpd, 1 - Math.exp(-accel * dt));
        p.vel.z = THREE.MathUtils.lerp(p.vel.z, moveDir.z * targetSpd, 1 - Math.exp(-accel * dt));
        moveSpeed = Math.hypot(p.vel.x, p.vel.z);

        // Smooth facing rotation (or face locked target)
        const targetYaw =
          this.cameraCtrl.lockTarget && this.cameraCtrl.lockTarget.alive
            ? Math.atan2(this.cameraCtrl.lockTarget.pos.x - p.pos.x, this.cameraCtrl.lockTarget.pos.z - p.pos.z)
            : Math.atan2(moveDir.x, moveDir.z);
        let dyaw = targetYaw - p.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        p.yaw += dyaw * (1 - Math.exp(-14 * dt));
      } else {
        p.vel.x *= Math.exp(-12 * dt);
        p.vel.z *= Math.exp(-12 * dt);
        moveSpeed = Math.hypot(p.vel.x, p.vel.z);
      }
    }

    // Jump & gravity
    if (p.grounded) p.coyoteTimer = 0.14;
    else p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);

    if (input.jumpPressed && p.coyoteTimer > 0 && p.attackTimer <= 0) {
      p.vel.y = 8.4;
      p.grounded = false;
      p.coyoteTimer = 0;
      this.audio.playSfx('jump');
    }

    p.vel.y -= 22.0 * dt;
    p.pos.x += p.vel.x * dt;
    p.pos.y += p.vel.y * dt;
    p.pos.z += p.vel.z * dt;

    // World wall & ground collision
    this.world.resolveCollision(p.pos, p.radius);
    const groundY = this.world.getGroundHeight(p.pos.x, p.pos.z);
    if (p.pos.y <= groundY) {
      if (!p.grounded && p.vel.y < -6.5) {
        this.audio.playSfx('land');
        this.cameraCtrl.addShake(0.08, 0.12);
      }
      p.pos.y = groundY;
      p.vel.y = 0;
      p.grounded = true;
    } else if (p.pos.y > groundY + 0.12) {
      p.grounded = false;
    }

    // Footstep foley
    if (p.grounded && moveSpeed > 1.8 && p.dodgeTimer <= 0) {
      p.footstepAccum += moveSpeed * dt;
      if (p.footstepAccum >= 2.2) {
        p.footstepAccum = 0;
        this.audio.playSfx('footstep', { volume: 0.35, pitchJitter: 0.14 });
      }
    }

    // Select animation state
    if (p.hurtTimer > 0) p.animState = 'hurt';
    else if (p.healTimer > 0) p.animState = 'heal';
    else if (p.deflectTimer > 0) p.animState = 'deflect';
    else if (p.dodgeTimer > 0) p.animState = 'dash';
    else if (p.attackTimer > 0) { /* keep attack anim */ }
    else if (!p.grounded) p.animState = p.vel.y > 0.5 ? 'jump' : 'fall';
    else if (moveSpeed > 7.2) p.animState = 'sprint';
    else if (moveSpeed > 2.5) p.animState = 'run';
    else if (moveSpeed > 0.35) p.animState = 'walk';
    else p.animState = 'idle';

    playerRig.group.position.copy(p.pos);
    playerRig.group.rotation.y = p.yaw;
    playerRig.updateAnimation(p.animState, dt, time, moveSpeed);
  }

  _checkPlayerWeaponHits(playerRig, save) {
    const p = this.player;
    const tip = this._tmpVecA;
    const base = this._tmpVecB;
    if (playerRig.getWeaponTipWorldPos && playerRig.getWeaponBaseWorldPos) {
      playerRig.getWeaponTipWorldPos(tip);
      playerRig.getWeaponBaseWorldPos(base);
    } else {
      base.set(p.pos.x, p.pos.y + 1.1, p.pos.z);
      tip.set(p.pos.x + Math.sin(p.yaw) * 2.2, p.pos.y + 1.1, p.pos.z + Math.cos(p.yaw) * 2.2);
    }

    const reachBonus = save?.talismansEquipped?.[3] ? 0.55 : 0;
    const katanaDmg = 16 + (p.katanaLevel - 1) * 7;
    const typeMult =
      p.attackType === 'charged' ? 2.1 :
      p.attackType === 'heavy' ? 1.55 :
      p.attackType === 'light3' ? 1.35 : 1.0;
    const staggerMult = save?.talismansEquipped?.[4] ? 1.45 : 1.0;
    const spiritGain = save?.talismansEquipped?.[0] ? 15 : 10;

    for (const e of this.enemies) {
      if (!e.alive || p.hitIdsThisSwing.has(e)) continue;
      // Closest point on weapon segment to enemy torso
      const eCenterX = e.pos.x;
      const eCenterY = e.pos.y + (e.isBoss ? 1.35 : 1.0);
      const eCenterZ = e.pos.z;
      const midX = (tip.x + base.x) * 0.5;
      const midY = (tip.y + base.y) * 0.5;
      const midZ = (tip.z + base.z) * 0.5;
      const dTip = Math.hypot(tip.x - eCenterX, tip.y - eCenterY, tip.z - eCenterZ);
      const dMid = Math.hypot(midX - eCenterX, midY - eCenterY, midZ - eCenterZ);
      const hitRadius = e.radius + 1.05 + reachBonus;

      if (Math.min(dTip, dMid) <= hitRadius) {
        p.hitIdsThisSwing.add(e);
        const knock = new THREE.Vector3(e.pos.x - p.pos.x, 0, e.pos.z - p.pos.z).normalize();
        const isCounter = p.parryBuffTimer > 0;
        const res = e.takeDamage(katanaDmg * typeMult, 18 * typeMult * staggerMult, knock, isCounter);
        p.spirit = Math.min(p.maxSpirit, p.spirit + spiritGain);

        const impactPos = new THREE.Vector3(e.pos.x, e.pos.y + 1.2, e.pos.z);
        this.vfx.spawnSparks(impactPos, isCounter || p.attackType === 'charged' ? 0xffd166 : 0xff6b4a, isCounter ? 20 : 12, 8.5);
        this.audio.playSfx(isCounter ? 'hit_crit' : e.isBoss ? 'hit_armor' : 'hit_flesh', { position: impactPos });

        // Crisp hit-stop & camera feedback
        this.hitStopTimer = p.attackType === 'charged' || isCounter ? 0.065 : 0.032;
        this.cameraCtrl.addShake(p.attackType === 'charged' ? 0.24 : 0.11, 0.15);
        this.cameraCtrl.addRecoil(0.18);

        if (this.hooks.onFloatingText) {
          this.hooks.onFloatingText(isCounter ? `CRIT ${res.finalDmg}!` : `${res.finalDmg}`, isCounter ? '#ffd166' : '#ffece1');
        }
        if (res.staggered) {
          this.vfx.spawnShockRing(e.pos, 0xffc857, 3.2, 0.4);
          this.audio.playSfx('parry', { position: impactPos, pitch: 0.75 });
          if (this.hooks.onFloatingText) this.hooks.onFloatingText('STAGGERED!', '#ffc857');
        }
        if (res.phaseChanged && this.hooks.onBossPhase) {
          this.hooks.onBossPhase(e);
          this.vfx.spawnShockRing(e.pos, 0xe63946, 6.0, 0.55);
          this.audio.playSfx('boss_roar', { position: impactPos });
          this.cameraCtrl.addShake(0.35, 0.35);
        }
        if (res.killed) {
          p.koku += e.kokuReward;
          this.vfx.spawnShockRing(e.pos, 0xffd166, e.isBoss ? 7.5 : 3.0, 0.55);
          if (e.isBoss) {
            this.slowMoTimer = 0.85;
            this.cameraCtrl.addShake(0.45, 0.45);
            this.audio.playSfx('victory');
            this.world.setBossGateLocked(false);
            this.cameraCtrl.setBossMode(false);
            this.activeBoss = null;
            if (this.hooks.onBossDefeat) this.hooks.onBossDefeat(e);
          } else {
            this.audio.playSfx('hit_crit', { position: impactPos, pitch: 0.8 });
          }
          if (this.cameraCtrl.lockTarget === e) this.cameraCtrl.setLockTarget(null);
        }
      }
    }

    // Check breakable secret walls!
    for (const obj of this.world.getInteractables()) {
      if (obj.type === 'secret_wall' && !obj.collected) {
        const d = Math.hypot(tip.x - obj.x, tip.z - obj.z);
        if (d < 2.6) {
          this.world.breakSecretWall(obj.data.secretId);
          this.vfx.spawnSparks(new THREE.Vector3(obj.x, obj.y + 1.5, obj.z), 0x74c7ec, 24, 9.0);
          this.audio.playSfx('boss_impact');
          this.cameraCtrl.addShake(0.28, 0.25);
          if (save && save.secretsBroken) save.secretsBroken[obj.data.secretId] = true;
          if (this.hooks.onAchievement) this.hooks.onAchievement(7);
          if (this.hooks.onFloatingText) this.hooks.onFloatingText('SECRET PATH UNCOVERED!', '#74c7ec');
        }
      }
    }
  }

  _updateEnemies(dt, time, save) {
    const p = this.player;
    const aggroMult = this.settings.difficulty === 2 ? 1.25 : this.settings.difficulty === 0 ? 0.78 : 1.0;

    for (const e of this.enemies) {
      if (e.hitFlash > 0) {
        e.hitFlash = Math.max(0, e.hitFlash - dt);
        if (e.rig.setHitFlash) e.rig.setHitFlash(e.hitFlash > 0 ? 1 : 0);
      }

      if (!e.alive) {
        e.deathTimer -= dt;
        e.rig.updateAnimation('death', dt, time, 0);
        if (e.deathTimer < 0.6) {
          e.rig.group.position.y -= dt * 1.4;
        }
        continue;
      }

      const dx = p.pos.x - e.pos.x;
      const dz = p.pos.z - e.pos.z;
      const dist = Math.hypot(dx, dz);

      // Boss arena trigger
      if (e.isBoss && !e.aggroed && dist < 21) {
        e.aggroed = true;
        this.activeBoss = e;
        this.world.setBossGateLocked(true);
        this.cameraCtrl.setBossMode(true);
        this.audio.playSfx('boss_roar', { position: e.pos });
        this.audio.setMusic('mus_boss');
        if (this.hooks.onBossStart) this.hooks.onBossStart(e);
      } else if (!e.isBoss && dist < 16) {
        e.aggroed = true;
      } else if (!e.isBoss && dist > 28) {
        e.aggroed = false;
      }

      e.attackCooldown = Math.max(0, e.attackCooldown - dt * aggroMult);

      if (e.state === 'stagger' || e.state === 'hurt' || e.state === 'phase_shift') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) e.state = 'chase';
      } else if (e.state === 'telegraph') {
        e.stateTimer -= dt;
        // Track player slowly during windup
        e.yaw = Math.atan2(dx, dz);
        if (e.stateTimer <= 0) {
          e.state = 'attack';
          e.stateTimer = e.isBoss ? 0.42 : 0.34;
          e.attackDidHit = false;
          // Lunge toward player
          const inv = dist > 0.01 ? 1 / dist : 0;
          e.vel.x += dx * inv * (e.isBoss ? 8.5 : 5.5);
          e.vel.z += dz * inv * (e.isBoss ? 8.5 : 5.5);
          this.audio.playSfx(e.isBoss ? 'boss_impact' : 'katana2', { position: e.pos, pitch: e.isBoss ? 0.85 : 1.05 });

          // Ranged / Boss special projectiles
          if ((e.isBoss && e.attackPattern === 2) || e.kind === 1 || e.kind === 4 || e.kind === 7) {
            const dir = new THREE.Vector3(dx * inv, 0, dz * inv);
            const count = e.isBoss && e.phase >= 2 ? 3 : 1;
            for (let k = 0; k < count; k++) {
              const spread = (k - (count - 1) * 0.5) * 0.24;
              const v = dir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), spread).multiplyScalar(13.5);
              this.vfx.spawnProjectile({
                fromPlayer: false,
                pos: new THREE.Vector3(e.pos.x, e.pos.y + 1.3, e.pos.z),
                vel: v,
                colorHex: e.bossId === 5 ? 0xffc857 : e.bossId === 3 ? 0x89d6fb : 0xe63946,
                damage: Math.round(e.damage * 0.85),
                radius: 0.6,
              });
            }
          }
        }
      } else if (e.state === 'attack') {
        e.stateTimer -= dt;
        if (!e.attackDidHit && dist < e.reach + 0.5 && e.stateTimer < 0.28) {
          e.attackDidHit = true;
          this._damagePlayer(e.damage, e, save);
        }
        if (e.stateTimer <= 0) {
          e.state = 'recover';
          e.stateTimer = e.isBoss ? (e.phase >= 2 ? 0.45 : 0.68) : 0.65;
          e.attackCooldown = e.isBoss ? (e.phase >= 2 ? 0.85 : 1.25) : 1.4;
          e.attackPattern = (e.attackPattern + 1) % 3;
        }
      } else if (e.state === 'recover') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) e.state = 'chase';
      } else if (e.aggroed && !p.dead) {
        e.state = 'chase';
        e.yaw = Math.atan2(dx, dz);
        const preferredDist = (e.kind === 1 || e.kind === 7) ? 9.0 : e.reach * 0.85;
        if (dist > preferredDist) {
          const inv = 1 / Math.max(0.01, dist);
          const spd = e.moveSpeed * (e.isBoss && e.phase >= 2 ? 1.22 : 1.0);
          e.vel.x = THREE.MathUtils.lerp(e.vel.x, dx * inv * spd, 1 - Math.exp(-6 * dt));
          e.vel.z = THREE.MathUtils.lerp(e.vel.z, dz * inv * spd, 1 - Math.exp(-6 * dt));
        } else if (e.attackCooldown <= 0) {
          e.state = 'telegraph';
          e.stateTimer = e.isBoss ? (e.phase >= 2 ? 0.42 : 0.56) : 0.48;
          this.vfx.spawnSparks(new THREE.Vector3(e.pos.x, e.pos.y + 1.6, e.pos.z), 0xff4d4d, 6, 3.2);
        }
      } else {
        e.state = 'idle';
        e.vel.x *= Math.exp(-6 * dt);
        e.vel.z *= Math.exp(-6 * dt);
      }

      // Integrate enemy physics & ground/wall clamping
      e.vel.x *= Math.exp(-4.5 * dt);
      e.vel.z *= Math.exp(-4.5 * dt);
      e.pos.x += e.vel.x * dt;
      e.pos.z += e.vel.z * dt;
      this.world.resolveCollision(e.pos, e.radius);
      e.pos.y = this.world.getGroundHeight(e.pos.x, e.pos.z);

      e.rig.group.position.copy(e.pos);
      e.rig.group.rotation.y = e.yaw;
      const animKey =
        e.state === 'chase' ? 'walk' :
        e.state === 'attack' ? `attack${(e.attackPattern % 3) + 1}` :
        e.state === 'recover' ? 'idle' : e.state;
      e.rig.updateAnimation(animKey, dt, time, Math.hypot(e.vel.x, e.vel.z));
    }
  }

  _updateProjectiles(dt, save) {
    const p = this.player;
    for (const pr of this.vfx.projectiles) {
      if (!pr.active) continue;
      if (pr.fromPlayer) {
        for (const e of this.enemies) {
          if (!e.alive) continue;
          const d = Math.hypot(pr.pos.x - e.pos.x, pr.pos.z - e.pos.z);
          if (d < e.radius + pr.radius) {
            pr.active = false;
            const knock = pr.vel.clone().setY(0).normalize();
            const res = e.takeDamage(pr.damage, 28, knock, false);
            this.vfx.spawnSparks(pr.pos, 0x6ce5ff, 14, 7.5);
            this.audio.playSfx('hit_crit', { position: pr.pos });
            if (this.hooks.onFloatingText) this.hooks.onFloatingText(`${res.finalDmg}`, '#6ce5ff');
            if (res.killed && e.isBoss && this.hooks.onBossDefeat) {
              this.world.setBossGateLocked(false);
              this.cameraCtrl.setBossMode(false);
              this.activeBoss = null;
              this.hooks.onBossDefeat(e);
            }
            break;
          }
        }
      } else if (!p.dead) {
        const d = Math.hypot(pr.pos.x - p.pos.x, pr.pos.z - p.pos.z);
        if (d < p.radius + pr.radius) {
          pr.active = false;
          this._damagePlayer(pr.damage, null, save);
        }
      }
    }
  }

  _damagePlayer(rawDmg, attacker, save) {
    const p = this.player;
    if (p.dead || p.invulnTimer > 0) return;

    // Perfect Deflection / Parry!
    if (p.deflectTimer > 0) {
      p.deflectTimer = 0;
      p.parryBuffTimer = 1.8;
      p.spirit = Math.min(p.maxSpirit, p.spirit + 22);
      this.hitStopTimer = 0.085;
      this.slowMoTimer = 0.22;
      this.audio.playSfx('parry');
      this.cameraCtrl.addShake(0.24, 0.2);
      this.vfx.spawnSparks(new THREE.Vector3(p.pos.x, p.pos.y + 1.3, p.pos.z), 0xffd166, 22, 9.5);
      this.vfx.spawnShockRing(p.pos, 0xffd166, 3.2, 0.32);
      if (attacker) {
        attacker.stagger = Math.min(attacker.maxStagger, attacker.stagger + 42);
        if (attacker.stagger >= attacker.maxStagger) {
          attacker.state = 'stagger';
          attacker.stateTimer = 2.4;
          attacker.stagger = 0;
        }
      }
      if (this.hooks.onAchievement) this.hooks.onAchievement(1);
      if (this.hooks.onFloatingText) this.hooks.onFloatingText('PERFECT DEFLECT!', '#ffd166');
      return;
    }

    const scaled = Math.max(1, Math.round(rawDmg * ((this.settings.incomingDmgPct ?? 100) / 100)));
    p.hp = Math.max(0, p.hp - scaled);
    p.hurtTimer = 0.25;
    p.invulnTimer = save?.talismansEquipped?.[4] ? 0.95 : 0.65;
    p.hitFlash = 0.28;
    this.audio.playSfx('hit_flesh', { pitch: 0.75 });
    this.cameraCtrl.addShake(0.26, 0.22);
    this.vfx.spawnSparks(new THREE.Vector3(p.pos.x, p.pos.y + 1.2, p.pos.z), 0xe63946, 12, 6.5);
    if (this.hooks.onFloatingText) this.hooks.onFloatingText(`-${scaled}`, '#ff5e5e');

    // Wisteria Thorn talisman counter-burst
    if (save?.talismansEquipped?.[5] && attacker && attacker.alive) {
      attacker.takeDamage(18, 12, null, false);
      this.vfx.spawnShockRing(p.pos, 0xc77dff, 3.4, 0.35);
    }

    if (p.hp <= 0) {
      p.dead = true;
      this.audio.playSfx('death');
      if (this.hooks.onPlayerDeath) this.hooks.onPlayerDeath();
    }
  }
}
