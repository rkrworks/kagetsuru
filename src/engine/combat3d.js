/**
 * KAGETSURO: Oath of the Last Sun (3D Overhaul v3.5.0)
 * Next-Generation 3D Katana Combat, Physical Sword-to-Sword Parrying,
 * Block/Posture, 10-Move Katana Framework, Directional Dodges, Finisher Executions,
 * Physical Enemy Reactions, & Surface-Aware Spatial Audio.
 */

import * as THREE from 'three';
import { createEnemyRig, createBossRig } from './characters3d.js';
import { computeBladeContactPoint } from './ik_physics.js';
import { BOSS_INFO } from '../data/narrative.js';

export const KATANA_MOVES = {
  atk_horiz:    { anim: 'atk_horiz',    dur: 0.34, windup: 0.22, activeEnd: 0.68, dmgMult: 1.00, stagMult: 1.0, lunge: 3.4, trail: 0xff6b4a, sfx: 'katana1' },
  atk_rev:      { anim: 'atk_rev',      dur: 0.34, windup: 0.20, activeEnd: 0.68, dmgMult: 1.12, stagMult: 1.1, lunge: 3.8, trail: 0xff8052, sfx: 'katana2' },
  atk_vert:     { anim: 'atk_vert',     dur: 0.42, windup: 0.26, activeEnd: 0.72, dmgMult: 1.38, stagMult: 1.4, lunge: 5.2, trail: 0xffb74d, sfx: 'katana3' },
  atk_diag:     { anim: 'atk_diag',     dur: 0.38, windup: 0.22, activeEnd: 0.70, dmgMult: 1.24, stagMult: 1.2, lunge: 4.5, trail: 0xff914d, sfx: 'katana2' },
  atk_heavy:    { anim: 'atk_heavy',    dur: 0.54, windup: 0.34, activeEnd: 0.74, dmgMult: 1.65, stagMult: 1.9, lunge: 6.2, trail: 0xffd166, sfx: 'katana3' },
  atk_charged:  { anim: 'atk_charged',  dur: 0.62, windup: 0.30, activeEnd: 0.76, dmgMult: 2.25, stagMult: 2.5, lunge: 9.8, trail: 0xffe082, sfx: 'charged' },
  atk_run:      { anim: 'atk_run',      dur: 0.40, windup: 0.20, activeEnd: 0.68, dmgMult: 1.30, stagMult: 1.3, lunge: 7.5, trail: 0xff784f, sfx: 'katana2' },
  atk_dash:     { anim: 'atk_dash',     dur: 0.36, windup: 0.18, activeEnd: 0.65, dmgMult: 1.35, stagMult: 1.4, lunge: 8.8, trail: 0x74e0ff, sfx: 'katana1' },
  atk_counter:  { anim: 'atk_counter',  dur: 0.42, windup: 0.14, activeEnd: 0.66, dmgMult: 2.15, stagMult: 2.4, lunge: 6.8, trail: 0xffd166, sfx: 'hit_crit' },
  atk_finisher: { anim: 'atk_finisher', dur: 0.72, windup: 0.24, activeEnd: 0.78, dmgMult: 3.20, stagMult: 3.0, lunge: 5.0, trail: 0xffc857, sfx: 'charged' },
};

export class CombatVfxPool {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.rings = [];
    this.projectiles = [];

    this._sparkGeo = new THREE.BoxGeometry(0.06, 0.06, 0.26);
    this._orbGeo = new THREE.SphereGeometry(0.28, 10, 10);
    this._ringGeo = new THREE.RingGeometry(0.24, 0.46, 24);
    this._ringGeo.rotateX(-Math.PI / 2);
  }

  spawnSparks(pos, colorHex, count = 14, speed = 7.5) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this._sparkGeo, mat);
      m.position.copy(pos);
      const a = Math.random() * Math.PI * 2;
      const up = (Math.random() * 0.7 + 0.15) * speed;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      const vx = Math.cos(a) * spd;
      const vz = Math.sin(a) * spd;
      m.lookAt(pos.x + vx, pos.y + up, pos.z + vz);
      this.scene.add(m);
      this.particles.push({ mesh: m, mat, vx, vy: up, vz, life: 0.32 + Math.random() * 0.22, maxLife: 0.54, sharedMat: i > 0 });
    }
  }

  spawnShockRing(pos, colorHex, maxScale = 4.2, duration = 0.38) {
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
    if (kind === 'wave') mesh.rotation.y = Math.atan2(vel.x, vel.z);
    this.scene.add(mesh);
    this.projectiles.push({
      mesh, mat, ownGeo: kind === 'wave', fromPlayer,
      pos: pos.clone(), vel: vel.clone(), damage, radius, life, active: true,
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
      const s = 0.45 + prog * r.maxScale;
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
          hp: [58, 42, 48, 86, 45, 72, 112, 76, 84, 98][spawn.kind % 10] || 60,
          stagger: 52,
          radius: 0.65,
          reach: 2.25,
          speed: spawn.kind === 2 || spawn.kind === 4 ? 5.6 : 3.9,
          dmg: 12 + (spawn.kind % 5) * 2,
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
    this.state = 'idle'; // idle, chase, guard, telegraph, attack, deflected, recover, stagger, hurt, death
    this.stateTimer = 0;
    this.attackCooldown = 0.9 + Math.random() * 0.6;
    this.attackPattern = 0;
    this.attackDidHit = false;
    this.currentAttackUnparryable = false;
    this.hitFlash = 0;
    this.deathTimer = 0;
    this.aggroed = false;

    // Physical reaction recoil tilt (controlled directional recoil & collapse)
    this.recoilPitch = 0;
    this.recoilRoll = 0;
    this.canGuard = this.isBoss ? (this.bossId === 3 || this.bossId === 4 || this.bossId === 5) : (this.kind === 0 || this.kind === 3);

    this.rig = this.isBoss ? createBossRig(this.bossId) : createEnemyRig(this.kind);
    this.rig.group.position.copy(this.pos);
    scene.add(this.rig.group);
  }

  getWeaponSegment(baseOut, tipOut) {
    if (this.rig.getWeaponTipWorldPos && this.rig.getWeaponBaseWorldPos) {
      this.rig.getWeaponBaseWorldPos(baseOut);
      this.rig.getWeaponTipWorldPos(tipOut);
      return;
    }
    const fwdX = Math.sin(this.yaw);
    const fwdZ = Math.cos(this.yaw);
    const h = this.isBoss ? 1.55 : 1.15;
    baseOut.set(this.pos.x + fwdX * 0.35, this.pos.y + h, this.pos.z + fwdZ * 0.35);
    tipOut.set(this.pos.x + fwdX * this.reach, this.pos.y + h, this.pos.z + fwdZ * this.reach);
  }

  applyPhysicalDeflect(dirFromPlayer) {
    this.state = 'deflected';
    this.stateTimer = this.isBoss ? 0.85 : 1.05;
    this.attackDidHit = true;
    this.recoilPitch = -0.32;
    this.recoilRoll = 0.28;
    if (dirFromPlayer) {
      const push = this.isBoss ? 3.2 : 5.6;
      this.vel.x += dirFromPlayer.x * push;
      this.vel.z += dirFromPlayer.z * push;
    }
    this.stagger = Math.min(this.maxStagger, this.stagger + (this.isBoss ? 34 : 46));
    if (this.stagger >= this.maxStagger) {
      this.state = 'stagger';
      this.stateTimer = this.isBoss ? 2.8 : 2.6;
      this.stagger = 0;
      return true;
    }
    return false;
  }

  takeDamage(amount, staggerDmg, knockDir, isParryCounter = false, hitSide = 1) {
    if (!this.alive) return { killed: false, staggered: false, phaseChanged: false, blocked: false };

    // Enemy blocking/guarding check (for skilled swordsmen/bosses when not staggered or mid-attack)
    if (this.state === 'guard' && !isParryCounter) {
      const chip = Math.max(1, Math.round(amount * 0.25));
      this.hp = Math.max(1, this.hp - chip);
      this.stagger = Math.min(this.maxStagger, this.stagger + staggerDmg * 1.15);
      this.recoilPitch = -0.14;
      if (knockDir) {
        this.vel.x += knockDir.x * 2.6;
        this.vel.z += knockDir.z * 2.6;
      }
      if (this.stagger >= this.maxStagger) {
        this.state = 'stagger';
        this.stateTimer = 2.5;
        this.stagger = 0;
        return { killed: false, finalDmg: chip, staggered: true, phaseChanged: false, blocked: false };
      }
      return { killed: false, finalDmg: chip, staggered: false, phaseChanged: false, blocked: true };
    }

    const mult = this.state === 'stagger' || this.state === 'deflected' ? 1.6 : 1.0;
    const finalDmg = Math.max(1, Math.round(amount * mult * (isParryCounter ? 1.45 : 1.0)));
    this.hp = Math.max(0, this.hp - finalDmg);
    this.stagger = Math.min(this.maxStagger, this.stagger + staggerDmg);
    this.hitFlash = 0.22;
    if (this.rig.setHitFlash) this.rig.setHitFlash(1.0);

    // Directional physical body recoil
    this.recoilPitch = -0.22;
    this.recoilRoll = hitSide * 0.20;

    if (knockDir) {
      const kb = this.isBoss ? 2.4 : 5.8;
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
      this.deathTimer = 2.4;
      this.recoilPitch = -0.45;
      return { killed: true, finalDmg, staggered: false, phaseChanged, blocked: false };
    }

    if (this.stagger >= this.maxStagger && this.state !== 'stagger' && !phaseChanged) {
      this.state = 'stagger';
      this.stateTimer = this.isBoss ? 2.8 : 2.6;
      this.stagger = 0;
      staggered = true;
    } else if (!this.isBoss && this.state !== 'attack' && this.state !== 'stagger') {
      this.state = 'hurt';
      this.stateTimer = 0.26;
    }

    return { killed: false, finalDmg, staggered, phaseChanged, blocked: false };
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
    this.hooks = hooks;

    this.vfx = new CombatVfxPool(scene);
    this.enemies = [];
    this.activeBoss = null;

    this.player = {
      pos: new THREE.Vector3(-38, 0, 0),
      vel: new THREE.Vector3(),
      yaw: Math.PI * 0.5,
      prevYaw: Math.PI * 0.5,
      turnRate: 0,
      radius: 0.48,
      grounded: true,
      coyoteTimer: 0,
      hp: 100,
      maxHp: 100,
      spirit: 45,
      maxSpirit: 100,
      posture: 0,
      maxPosture: 100,
      healsLeft: 3,
      maxHeals: 3,
      koku: 50,
      katanaLevel: 1,
      animState: 'idle',
      attackTimer: 0,
      attackDuration: 0,
      attackMoveKey: null,
      comboStep: 0,
      comboWindow: 0,
      hitIdsThisSwing: new Set(),
      dodgeTimer: 0,
      dodgeCooldown: 0,
      dodgeAnim: 'dodge_fwd',
      dodgeDir: new THREE.Vector3(1, 0, 0),
      // Parry & Block state
      blocking: false,
      deflectTimer: 0,
      parryBufferTimer: 0,
      deflectCooldown: 0,
      parryFailTimer: 0,
      parryBuffTimer: 0,
      healTimer: 0,
      interactTimer: 0,
      hurtTimer: 0,
      invulnTimer: 0,
      hitFlash: 0,
      stopSettleTimer: 0,
      wasMoving: false,
      footstepAccum: 0,
      dead: false,
      lastParryContact: null,
    };

    this.stats = {
      perfectParries: 0,
      blocks: 0,
      failedParries: 0,
      counters: 0,
      dodges: 0,
      staggers: 0,
      hitsLanded: 0,
      damageDealt: 0,
      damageTaken: 0,
    };
    this.hitStopTimer = 0;
    this.slowMoTimer = 0;
    this._tmpVecA = new THREE.Vector3();
    this._tmpVecB = new THREE.Vector3();
    this._tmpVecC = new THREE.Vector3();
    this._tmpVecD = new THREE.Vector3();
    this._tmpContact = new THREE.Vector3();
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
    p.posture = 0;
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

  spawnSingleSparringEnemy(kind, pos, isBoss = false, bossId = -1) {
    const ent = new EnemyEntity3D(this.scene, { kind, x: pos.x, z: pos.z, isBoss, bossId }, 1.0);
    ent.pos.y = this.world.getGroundHeight(ent.pos.x, ent.pos.z);
    ent.rig.group.position.copy(ent.pos);
    ent.aggroed = true;
    this.enemies.push(ent);
    return ent;
  }

  forceEnemyAttack(enemy, unparryable = false) {
    const target = enemy || this.enemies.find((e) => e.alive);
    if (!target || !target.alive) return false;
    target.aggroed = true;
    target.state = 'telegraph';
    target.currentAttackUnparryable = Boolean(unparryable);
    target.stateTimer = unparryable ? 0.65 : 0.46;
    target.attackDidHit = false;
    target.attackCooldown = 0;
    this.vfx.spawnSparks(
      new THREE.Vector3(target.pos.x, target.pos.y + 1.65, target.pos.z),
      unparryable ? 0xff1e42 : 0xffb703,
      unparryable ? 12 : 8,
      3.8
    );
    return true;
  }

  resetStats() {
    for (const k of Object.keys(this.stats)) this.stats[k] = 0;
  }

  toggleLockOn() {
    if (this.cameraCtrl.lockTarget && this.cameraCtrl.lockTarget.alive) {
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
      if (d < bestDist) { bestDist = d; best = e; }
    }
    this.cameraCtrl.setLockTarget(best);
  }

  _startMove(moveKey, save, playerRig) {
    const p = this.player;
    const m = KATANA_MOVES[moveKey] || KATANA_MOVES.atk_horiz;
    const swiftBonus = save?.talismansEquipped?.[1] ? 0.86 : 1.0;

    p.attackMoveKey = moveKey;
    p.attackDuration = m.dur * swiftBonus;
    p.attackTimer = p.attackDuration;
    p.animState = m.anim;
    p.hitIdsThisSwing.clear();

    // Auto-orient toward locked enemy or nearest enemy within 4.5m for crisp swordsmanship
    const target = this.cameraCtrl.lockTarget?.alive
      ? this.cameraCtrl.lockTarget
      : this.enemies.find((e) => e.alive && e.pos.distanceTo(p.pos) < 4.5);
    if (target) {
      p.yaw = Math.atan2(target.pos.x - p.pos.x, target.pos.z - p.pos.z);
    }

    const fwdX = Math.sin(p.yaw);
    const fwdZ = Math.cos(p.yaw);
    p.vel.x += fwdX * m.lunge;
    p.vel.z += fwdZ * m.lunge;

    if (playerRig && playerRig.setSlashTrail) playerRig.setSlashTrail(true, m.trail);
    this.audio.playSfx(m.sfx);
  }

  triggerLightAttack(save, playerRig, currentSpeed = 0) {
    const p = this.player;
    if (p.dead || p.hurtTimer > 0 || p.healTimer > 0 || p.attackTimer > 0.08) return;

    // 1. Check Staggered Enemy Finisher Execution!
    const staggeredNear = this.enemies.find((e) => e.alive && e.state === 'stagger' && e.pos.distanceTo(p.pos) < 3.4);
    if (staggeredNear) {
      this._startMove('atk_finisher', save, playerRig);
      this.slowMoTimer = 0.25;
      this.cameraCtrl.pulseFov(-7);
      if (this.hooks.onFloatingText) this.hooks.onFloatingText('EXECUTION!', '#ffd166');
      return;
    }

    // 2. Parry Riposte Counterattack!
    if (p.parryBuffTimer > 0) {
      p.parryBuffTimer = 0;
      this.stats.counters++;
      this._startMove('atk_counter', save, playerRig);
      return;
    }

    // 3. Dash Attack!
    if (p.dodgeTimer > 0) {
      p.dodgeTimer = 0;
      this._startMove('atk_dash', save, playerRig);
      return;
    }

    // 4. Running Attack!
    if (currentSpeed > 7.0 && p.comboWindow <= 0) {
      this._startMove('atk_run', save, playerRig);
      return;
    }

    // 5. 4-Move Flowing Katana Combo: Horizontal -> Reverse -> Diagonal -> Vertical Cleave
    p.comboStep = p.comboWindow > 0 ? ((p.comboStep % 4) + 1) : 1;
    p.comboWindow = 0.78;
    const seq = ['atk_horiz', 'atk_rev', 'atk_diag', 'atk_vert'];
    this._startMove(seq[p.comboStep - 1], save, playerRig);
  }

  triggerHeavyAttack(isCharged, save, playerRig) {
    const p = this.player;
    if (p.dead || p.hurtTimer > 0 || p.dodgeTimer > 0.08 || p.attackTimer > 0.08) return;
    this._startMove(isCharged ? 'atk_charged' : 'atk_heavy', save, playerRig);
    if (isCharged) {
      this.vfx.spawnShockRing(p.pos, 0xffc857, 3.6, 0.35);
      this.cameraCtrl.addShake(0.18, 0.16);
    }
  }

  triggerDeflect(save) {
    const p = this.player;
    if (p.dead || p.dodgeTimer > 0) return;
    if (p.deflectCooldown > 0) {
      // Buffer slightly early parry press (0.14s window) so responsive inputs execute cleanly
      p.parryBufferTimer = 0.14;
      return;
    }
    const bonus = (this.settings.timingAssist ? 0.14 : 0) + (save?.talismansEquipped?.[3] ? 0.08 : 0);
    p.deflectTimer = 0.28 + bonus;
    p.deflectCooldown = 0.38;
    p.parryBufferTimer = 0;
    p.attackTimer = 0;
    p.animState = 'deflect';
    this.audio.playSfx('katana1', { pitch: 1.42, volume: 0.45 });
  }

  triggerDodge(moveDir) {
    const p = this.player;
    if (p.dead || p.dodgeCooldown > 0) return;
    p.dodgeTimer = 0.30;
    p.dodgeCooldown = 0.48;
    p.invulnTimer = Math.max(p.invulnTimer, 0.34);
    p.attackTimer = 0;

    if (moveDir && moveDir.lengthSq() > 0.01) {
      p.dodgeDir.copy(moveDir).normalize();
      // Determine directional evasion animation relative to player facing
      const fwdX = Math.sin(p.yaw);
      const fwdZ = Math.cos(p.yaw);
      const rightX = Math.cos(p.yaw);
      const rightZ = -Math.sin(p.yaw);
      const dotF = p.dodgeDir.x * fwdX + p.dodgeDir.z * fwdZ;
      const dotR = p.dodgeDir.x * rightX + p.dodgeDir.z * rightZ;
      if (Math.abs(dotF) >= Math.abs(dotR)) {
        p.dodgeAnim = dotF >= 0 ? 'dodge_fwd' : 'dodge_back';
      } else {
        p.dodgeAnim = dotR >= 0 ? 'dodge_right' : 'dodge_left';
      }
      if (!this.cameraCtrl.lockTarget) {
        p.yaw = Math.atan2(p.dodgeDir.x, p.dodgeDir.z);
        p.dodgeAnim = 'dodge_fwd';
      }
    } else {
      p.dodgeDir.set(-Math.sin(p.yaw), 0, -Math.cos(p.yaw));
      p.dodgeAnim = 'dodge_back';
    }

    this.stats.dodges++;
    p.animState = p.dodgeAnim;
    this.audio.playSfx('dash');
    this.vfx.spawnSparks(new THREE.Vector3(p.pos.x, p.pos.y + 0.7, p.pos.z), 0x89d6fb, 7, 4.0);
  }

  triggerSpiritTechnique(save, playerRig) {
    const p = this.player;
    if (p.dead || p.spirit < 28 || p.attackTimer > 0.1) return;
    p.spirit -= 28;
    p.attackMoveKey = null;
    p.attackDuration = 0.44;
    p.attackTimer = p.attackDuration;
    p.animState = 'spirit';
    if (playerRig && playerRig.setSlashTrail) playerRig.setSlashTrail(true, 0x6ce5ff);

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
    this.cameraCtrl.addShake(0.15, 0.15);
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
    if (this.hooks.onFloatingText) this.hooks.onFloatingText(`+${amount} HP`, '#7ef5b8');
  }

  triggerInteractAnim() {
    this.player.interactTimer = 0.55;
  }

  _playSurfaceFootstep(regionId) {
    // Region-aware surface acoustics: wood/bridges, stone shrines, snow/mud
    const pitchMap = [0.92, 0.84, 1.12, 1.08, 0.72, 1.18, 0.88, 0.98, 1.14];
    const pitch = pitchMap[regionId % pitchMap.length] || 1.0;
    this.audio.playSfx('footstep', { volume: 0.34, pitch, pitchJitter: 0.12 });
  }

  update(rawDt, time, input, playerRig, save, regionId = 0) {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= rawDt;
      return;
    }
    let dt = Math.min(rawDt, 0.05);
    if (this.slowMoTimer > 0) {
      this.slowMoTimer -= rawDt;
      dt *= 0.34;
    }

    this._updatePlayer(dt, time, input, playerRig, save, regionId);
    this._updateEnemies(dt, time, save, playerRig);
    this._updateProjectiles(dt, save, playerRig);
    this.vfx.update(dt);
  }

  _updatePlayer(dt, time, input, playerRig, save, regionId) {
    const p = this.player;
    if (p.dead) {
      playerRig.updateAnimation('death', dt, time, 0, { world: this.world, grounded: true, footIK: false });
      return;
    }

    p.comboWindow = Math.max(0, p.comboWindow - dt);
    p.dodgeCooldown = Math.max(0, p.dodgeCooldown - dt);
    p.deflectTimer = Math.max(0, p.deflectTimer - dt);
    p.deflectCooldown = Math.max(0, p.deflectCooldown - dt);
    p.parryBufferTimer = Math.max(0, p.parryBufferTimer - dt);
    if (p.parryBufferTimer > 0 && p.deflectCooldown <= 0 && p.dodgeTimer <= 0) {
      this.triggerDeflect(save);
    }
    p.parryFailTimer = Math.max(0, p.parryFailTimer - dt);
    p.parryBuffTimer = Math.max(0, p.parryBuffTimer - dt);
    p.healTimer = Math.max(0, p.healTimer - dt);
    p.interactTimer = Math.max(0, p.interactTimer - dt);
    p.hurtTimer = Math.max(0, p.hurtTimer - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);
    p.hitFlash = Math.max(0, p.hitFlash - dt);
    p.stopSettleTimer = Math.max(0, p.stopSettleTimer - dt);
    p.posture = Math.max(0, p.posture - dt * 16);
    p.blocking = Boolean(input.blockHeld) && p.attackTimer <= 0 && p.dodgeTimer <= 0 && p.hurtTimer <= 0;

    if (playerRig.setHitFlash) playerRig.setHitFlash(p.hitFlash > 0 ? 1 : 0);

    const camFwd = this.cameraCtrl.getForwardFlat(this._tmpForward);
    const camRight = this.cameraCtrl.getRightFlat(this._tmpRight);
    const moveDir = this._tmpVecA.set(0, 0, 0);
    if (input.moveZ !== 0) moveDir.addScaledVector(camFwd, input.moveZ);
    if (input.moveX !== 0) moveDir.addScaledVector(camRight, input.moveX);
    const hasMove = moveDir.lengthSq() > 0.001;
    if (hasMove) moveDir.normalize();

    const curSpeed = Math.hypot(p.vel.x, p.vel.z);

    if (input.dodgePressed) this.triggerDodge(hasMove ? moveDir : null);
    if (input.deflectPressed) this.triggerDeflect(save);
    if (input.lightPressed) this.triggerLightAttack(save, playerRig, curSpeed);
    if (input.heavyPressed) this.triggerHeavyAttack(false, save, playerRig);
    if (input.chargedReleased) this.triggerHeavyAttack(true, save, playerRig);
    if (input.spiritPressed) this.triggerSpiritTechnique(save, playerRig);
    if (input.healPressed) this.triggerHeal();

    let moveSpeed = 0;
    p.prevYaw = p.yaw;

    if (p.dodgeTimer > 0) {
      p.dodgeTimer -= dt;
      const dashSpd = 13.5;
      p.vel.x = p.dodgeDir.x * dashSpd;
      p.vel.z = p.dodgeDir.z * dashSpd;
    } else if (p.attackTimer > 0) {
      p.attackTimer -= dt;
      p.vel.x *= Math.exp(-8.5 * dt);
      p.vel.z *= Math.exp(-8.5 * dt);

      const moveDef = KATANA_MOVES[p.attackMoveKey];
      const prog = 1 - p.attackTimer / Math.max(0.01, p.attackDuration);
      if (moveDef && prog >= moveDef.windup && prog <= moveDef.activeEnd) {
        this._checkPlayerWeaponHits(playerRig, save, moveDef);
      }
      if (p.attackTimer <= 0) {
        p.attackMoveKey = null;
        if (playerRig.setSlashTrail) playerRig.setSlashTrail(false);
      }
    } else if (p.hurtTimer > 0 || p.parryFailTimer > 0) {
      p.vel.x *= Math.exp(-7 * dt);
      p.vel.z *= Math.exp(-7 * dt);
    } else {
      const targetSpd = p.blocking ? 2.6 : input.sprint ? 9.2 : 5.8;
      if (hasMove) {
        const accel = p.grounded ? 15 : 7.5;
        p.vel.x = THREE.MathUtils.lerp(p.vel.x, moveDir.x * targetSpd, 1 - Math.exp(-accel * dt));
        p.vel.z = THREE.MathUtils.lerp(p.vel.z, moveDir.z * targetSpd, 1 - Math.exp(-accel * dt));
        moveSpeed = Math.hypot(p.vel.x, p.vel.z);

        const targetYaw =
          this.cameraCtrl.lockTarget && this.cameraCtrl.lockTarget.alive
            ? Math.atan2(this.cameraCtrl.lockTarget.pos.x - p.pos.x, this.cameraCtrl.lockTarget.pos.z - p.pos.z)
            : Math.atan2(moveDir.x, moveDir.z);
        let dyaw = targetYaw - p.yaw;
        while (dyaw > Math.PI) dyaw -= Math.PI * 2;
        while (dyaw < -Math.PI) dyaw += Math.PI * 2;
        p.yaw += dyaw * (1 - Math.exp(-11.5 * dt));
        p.wasMoving = true;
      } else {
        if (p.wasMoving && curSpeed > 2.2) {
          p.stopSettleTimer = 0.28;
          p.wasMoving = false;
        }
        p.vel.x *= Math.exp(-11 * dt);
        p.vel.z *= Math.exp(-11 * dt);
        moveSpeed = Math.hypot(p.vel.x, p.vel.z);
      }
    }

    p.turnRate = (p.yaw - p.prevYaw) / Math.max(0.001, dt);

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

    this.world.resolveCollision(p.pos, p.radius);
    const groundY = this.world.getGroundHeight(p.pos.x, p.pos.z);
    if (p.pos.y <= groundY) {
      if (!p.grounded && p.vel.y < -6.0) {
        this.audio.playSfx('land');
        this.cameraCtrl.addShake(0.07, 0.12);
      }
      p.pos.y = groundY;
      p.vel.y = 0;
      p.grounded = true;
    } else if (p.pos.y > groundY + 0.12) {
      p.grounded = false;
    }

    // Surface-aware footsteps synced to stride distance
    if (p.grounded && moveSpeed > 1.4 && p.dodgeTimer <= 0) {
      p.footstepAccum += moveSpeed * dt;
      if (p.footstepAccum >= 2.05) {
        p.footstepAccum = 0;
        this._playSurfaceFootstep(regionId);
      }
    }

    // Determine expressive animation state (including strafe, walk_back, stop_settle, block, parry)
    if (p.parryFailTimer > 0) p.animState = 'parry_fail';
    else if (p.hurtTimer > 0) p.animState = 'hurt';
    else if (p.healTimer > 0) p.animState = 'heal';
    else if (p.interactTimer > 0) p.animState = 'interact';
    else if (p.deflectTimer > 0) p.animState = 'parry_perfect';
    else if (p.dodgeTimer > 0) p.animState = p.dodgeAnim;
    else if (p.attackTimer > 0) { /* keep active katana move */ }
    else if (p.blocking) p.animState = 'block';
    else if (!p.grounded) p.animState = p.vel.y > 0.5 ? 'jump' : 'fall';
    else if (moveSpeed > 7.2) p.animState = 'sprint';
    else if (moveSpeed > 3.2) {
      if (this.cameraCtrl.lockTarget && this.cameraCtrl.lockTarget.alive) {
        const fwdX = Math.sin(p.yaw), fwdZ = Math.cos(p.yaw);
        const dotF = (p.vel.x * fwdX + p.vel.z * fwdZ) / Math.max(0.01, moveSpeed);
        const cross = (fwdX * p.vel.z - fwdZ * p.vel.x) / Math.max(0.01, moveSpeed);
        if (dotF < -0.5) p.animState = 'walk_back';
        else if (Math.abs(cross) > 0.6) p.animState = cross > 0 ? 'strafe_left' : 'strafe_right';
        else p.animState = 'run';
      } else {
        p.animState = 'run';
      }
    } else if (moveSpeed > 0.45) p.animState = 'walk';
    else if (p.stopSettleTimer > 0) p.animState = 'stop_settle';
    else p.animState = 'idle';

    playerRig.group.position.copy(p.pos);
    playerRig.group.rotation.y = p.yaw;

    const lookTarget = this.cameraCtrl.lockTarget?.alive
      ? new THREE.Vector3(this.cameraCtrl.lockTarget.pos.x, this.cameraCtrl.lockTarget.pos.y + 1.5, this.cameraCtrl.lockTarget.pos.z)
      : null;

    playerRig.updateAnimation(p.animState, dt, time, moveSpeed, {
      world: this.world,
      grounded: p.grounded,
      lookTarget,
      turnRate: p.turnRate,
      twoHandedIK: true,
      footIK: true,
    });
  }

  _checkPlayerWeaponHits(playerRig, save, moveDef) {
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

    const reachBonus = save?.talismansEquipped?.[3] ? 0.45 : 0;
    const katanaDmg = 16 + (p.katanaLevel - 1) * 7;
    const staggerMult = save?.talismansEquipped?.[4] ? 1.45 : 1.0;
    const spiritGain = save?.talismansEquipped?.[0] ? 15 : 10;

    for (const e of this.enemies) {
      if (!e.alive || p.hitIdsThisSwing.has(e)) continue;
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
        const isCounter = p.attackMoveKey === 'atk_counter' || p.attackMoveKey === 'atk_finisher';
        const hitSide = (p.comboStep % 2 === 0) ? -1 : 1;

        const res = e.takeDamage(katanaDmg * moveDef.dmgMult, 18 * moveDef.stagMult * staggerMult, knock, isCounter, hitSide);
        this.stats.hitsLanded++;
        this.stats.damageDealt += (res.finalDmg || 0);
        if (res.staggered) this.stats.staggers++;
        p.spirit = Math.min(p.maxSpirit, p.spirit + spiritGain);

        const impactPos = new THREE.Vector3(tip.x * 0.5 + eCenterX * 0.5, eCenterY + 0.1, tip.z * 0.5 + eCenterZ * 0.5);
        if (res.blocked) {
          this.vfx.spawnSparks(impactPos, 0xffd166, 14, 7.5);
          this.audio.playSfx('parry', { position: impactPos, pitch: 1.15 });
          this.hitStopTimer = 0.04;
          if (this.hooks.onFloatingText) this.hooks.onFloatingText('GUARDED', '#cbd5e1');
        } else {
          this.vfx.spawnSparks(impactPos, isCounter ? 0xffd166 : 0xff6b4a, isCounter ? 20 : 12, 8.2);
          this.audio.playSfx(isCounter ? 'hit_crit' : e.isBoss ? 'hit_armor' : 'hit_flesh', { position: impactPos });
          this.hitStopTimer = isCounter || p.attackMoveKey === 'atk_charged' ? 0.068 : 0.032;
          this.cameraCtrl.addShake(isCounter ? 0.22 : 0.09, 0.14);
          this.cameraCtrl.addRecoil(0.14);
          if (this.hooks.onFloatingText) {
            this.hooks.onFloatingText(isCounter ? `CRIT ${res.finalDmg}!` : `${res.finalDmg}`, isCounter ? '#ffd166' : '#ffece1');
          }
        }

        if (res.staggered) {
          this.vfx.spawnShockRing(e.pos, 0xffc857, 3.2, 0.38);
          this.audio.playSfx('parry', { position: impactPos, pitch: 0.72 });
          if (this.hooks.onFloatingText) this.hooks.onFloatingText('STAGGERED — PRESS ATTACK TO EXECUTE!', '#ffc857');
        }
        if (res.phaseChanged && this.hooks.onBossPhase) {
          this.hooks.onBossPhase(e);
          this.vfx.spawnShockRing(e.pos, 0xe63946, 6.0, 0.55);
          this.audio.playSfx('boss_roar', { position: impactPos });
          this.cameraCtrl.addShake(0.32, 0.32);
        }
        if (res.killed) {
          p.koku += e.kokuReward;
          this.vfx.spawnShockRing(e.pos, 0xffd166, e.isBoss ? 7.5 : 3.0, 0.55);
          if (e.isBoss) {
            this.slowMoTimer = 0.85;
            this.cameraCtrl.addShake(0.38, 0.4);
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

    // Breakable secret walls
    for (const obj of this.world.getInteractables()) {
      if (obj.type === 'secret_wall' && !obj.collected) {
        const d = Math.hypot(tip.x - obj.x, tip.z - obj.z);
        if (d < 2.6) {
          this.world.breakSecretWall(obj.data.secretId);
          this.vfx.spawnSparks(new THREE.Vector3(obj.x, obj.y + 1.5, obj.z), 0x74c7ec, 24, 9.0);
          this.audio.playSfx('boss_impact');
          this.cameraCtrl.addShake(0.24, 0.22);
          if (save && save.secretsBroken) save.secretsBroken[obj.data.secretId] = true;
          if (this.hooks.onAchievement) this.hooks.onAchievement(7);
          if (this.hooks.onFloatingText) this.hooks.onFloatingText('SECRET PATH UNCOVERED!', '#74c7ec');
        }
      }
    }
  }

  _updateEnemies(dt, time, save, playerRig) {
    const p = this.player;
    const aggroMult = this.settings.difficulty === 2 ? 1.25 : this.settings.difficulty === 0 ? 0.78 : 1.0;

    for (const e of this.enemies) {
      if (e.hitFlash > 0) {
        e.hitFlash = Math.max(0, e.hitFlash - dt);
        if (e.rig.setHitFlash) e.rig.setHitFlash(e.hitFlash > 0 ? 1 : 0);
      }

      // Smoothly decay physical recoil pitch/roll
      e.recoilPitch *= Math.exp(-8 * dt);
      e.recoilRoll *= Math.exp(-8 * dt);

      if (!e.alive) {
        e.deathTimer -= dt;
        e.rig.updateAnimation('death', dt, time, 0);
        // Controlled multi-joint collapse (no flying limbs!)
        const collapse = Math.min(1, (2.4 - e.deathTimer) * 1.4);
        e.rig.group.rotation.x = THREE.MathUtils.lerp(0, -Math.PI * 0.44, collapse);
        if (e.deathTimer < 0.5) e.rig.group.position.y -= dt * 1.1;
        continue;
      }

      const dx = p.pos.x - e.pos.x;
      const dz = p.pos.z - e.pos.z;
      const dist = Math.hypot(dx, dz);

      if (e.isBoss && !e.aggroed && dist < 21) {
        e.aggroed = true;
        this.activeBoss = e;
        this.world.setBossGateLocked(true);
        this.cameraCtrl.setBossMode(true);
        this.audio.playSfx('boss_roar', { position: e.pos });
        this.audio.setMusic('mus_boss');
        if (this.hooks.onBossStart) this.hooks.onBossStart(e);
      } else if (!e.isBoss && dist < 16) e.aggroed = true;
      else if (!e.isBoss && dist > 28) e.aggroed = false;

      e.attackCooldown = Math.max(0, e.attackCooldown - dt * aggroMult);

      if (e.state === 'stagger' || e.state === 'hurt' || e.state === 'phase_shift' || e.state === 'deflected') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) e.state = 'chase';
      } else if (e.state === 'guard') {
        e.stateTimer -= dt;
        e.yaw = Math.atan2(dx, dz);
        if (e.stateTimer <= 0 || dist > 4.5) e.state = 'chase';
      } else if (e.state === 'telegraph') {
        e.stateTimer -= dt;
        e.yaw = Math.atan2(dx, dz);
        if (e.stateTimer <= 0) {
          e.state = 'attack';
          e.stateTimer = e.isBoss ? 0.42 : 0.34;
          e.attackDidHit = false;
          const inv = dist > 0.01 ? 1 / dist : 0;
          e.vel.x += dx * inv * (e.isBoss ? 8.5 : 5.5);
          e.vel.z += dz * inv * (e.isBoss ? 8.5 : 5.5);
          this.audio.playSfx(e.isBoss ? 'boss_impact' : 'katana2', { position: e.pos, pitch: e.isBoss ? 0.85 : 1.05 });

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
        if (!e.attackDidHit && dist < e.reach + 0.55 && e.stateTimer < 0.28) {
          e.attackDidHit = true;
          this._resolveIncomingAttack(e.damage, e, save, playerRig);
        }
        if (e.stateTimer <= 0) {
          e.state = 'recover';
          e.stateTimer = e.isBoss ? (e.phase >= 2 ? 0.45 : 0.68) : 0.65;
          e.attackCooldown = e.isBoss ? (e.phase >= 2 ? 0.85 : 1.25) : 1.35;
          e.attackPattern = (e.attackPattern + 1) % 3;
        }
      } else if (e.state === 'recover') {
        e.stateTimer -= dt;
        if (e.stateTimer <= 0) {
          // Skilled swordsmen occasionally enter defensive guard posture
          if (e.canGuard && dist < 4.2 && Math.random() < 0.30) {
            e.state = 'guard';
            e.stateTimer = 0.85;
          } else {
            e.state = 'chase';
          }
        }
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
          e.currentAttackUnparryable = e.isBoss && e.phase >= 2 && e.attackPattern === 2;
          e.stateTimer = e.isBoss ? (e.currentAttackUnparryable ? 0.72 : 0.50) : 0.48;
          this.vfx.spawnSparks(
            new THREE.Vector3(e.pos.x, e.pos.y + 1.65, e.pos.z),
            e.currentAttackUnparryable ? 0xff1e42 : 0xffb703,
            e.currentAttackUnparryable ? 12 : 6,
            3.6
          );
          if (e.currentAttackUnparryable && this.hooks.onFloatingText) {
            this.hooks.onFloatingText('UNPARRYABLE — DODGE!', '#ff2e4c');
          }
        }
      } else {
        e.state = 'idle';
        e.vel.x *= Math.exp(-6 * dt);
        e.vel.z *= Math.exp(-6 * dt);
      }

      e.vel.x *= Math.exp(-4.5 * dt);
      e.vel.z *= Math.exp(-4.5 * dt);
      e.pos.x += e.vel.x * dt;
      e.pos.z += e.vel.z * dt;
      this.world.resolveCollision(e.pos, e.radius);
      e.pos.y = this.world.getGroundHeight(e.pos.x, e.pos.z);

      e.rig.group.position.copy(e.pos);
      e.rig.group.rotation.set(e.recoilPitch, e.yaw, e.recoilRoll);
      const animKey =
        e.state === 'chase' ? 'walk' :
        e.state === 'deflected' ? 'stagger' :
        e.state === 'guard' ? 'idle' :
        e.state === 'attack' ? `attack${(e.attackPattern % 3) + 1}` :
        e.state === 'recover' ? 'idle' : e.state;
      e.rig.updateAnimation(animKey, dt, time, Math.hypot(e.vel.x, e.vel.z));
    }
  }

  _updateProjectiles(dt, save, playerRig) {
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
          this._resolveIncomingAttack(pr.damage, null, save, playerRig);
        }
      }
    }
  }

  /**
   * Physical Sword-to-Sword Perfect Parry, Normal Block, Failed Parry, & Unparryable Resolution!
   */
  _resolveIncomingAttack(rawDmg, attacker, save, playerRig) {
    const p = this.player;
    if (p.dead || p.invulnTimer > 0) return;

    const unparryable = Boolean(attacker && attacker.currentAttackUnparryable);

    // 1. PERFECT PARRY (Physical blade-to-blade contact point!)
    if (p.deflectTimer > 0 && !unparryable) {
      this.stats.perfectParries++;
      p.deflectTimer = 0;
      p.parryBuffTimer = 2.0;
      p.spirit = Math.min(p.maxSpirit, p.spirit + 24);
      p.posture = Math.max(0, p.posture - 15);

      // Compute exact 3D sword-to-sword collision point!
      let contactPos = new THREE.Vector3(p.pos.x, p.pos.y + 1.35, p.pos.z);
      if (playerRig && playerRig.getWeaponBaseWorldPos && playerRig.getWeaponTipWorldPos) {
        playerRig.getWeaponBaseWorldPos(this._tmpVecA);
        playerRig.getWeaponTipWorldPos(this._tmpVecB);
        if (attacker) {
          attacker.getWeaponSegment(this._tmpVecC, this._tmpVecD);
          const contact = computeBladeContactPoint(this._tmpVecA, this._tmpVecB, this._tmpVecC, this._tmpVecD, this._tmpContact);
          contactPos.copy(contact.point);
        } else {
          contactPos.copy(this._tmpVecA).lerp(this._tmpVecB, 0.6);
        }
      }
      p.lastParryContact = contactPos.clone();

      // Face attacker & align sword guard directionally
      if (attacker) {
        const toAttacker = new THREE.Vector3(attacker.pos.x - p.pos.x, 0, attacker.pos.z - p.pos.z).normalize();
        p.yaw = Math.atan2(toAttacker.x, toAttacker.z);
        if (playerRig && playerRig.setParryAlign) playerRig.setParryAlign(toAttacker);
        const staggered = attacker.applyPhysicalDeflect(toAttacker);
        if (staggered) this.stats.staggers++;
        if (staggered && this.hooks.onFloatingText) {
          this.hooks.onFloatingText('PERFECT PARRY — STAGGERED!', '#ffd166');
        }
      }

      this.hitStopTimer = 0.088;
      this.slowMoTimer = 0.24;
      this.audio.playSfx('parry', { position: contactPos, pitch: 1.04 });
      this.cameraCtrl.addShake(0.18, 0.18);
      this.cameraCtrl.pulseFov(-4.5);
      this.vfx.spawnSparks(contactPos, 0xffd166, 26, 9.5);
      this.vfx.spawnShockRing(contactPos, 0xffd166, 2.8, 0.28);
      if (this.hooks.onAchievement) this.hooks.onAchievement(1);
      if (this.hooks.onFloatingText) this.hooks.onFloatingText('PERFECT PARRY!', '#ffd166');
      return;
    }

    // 2. ORDINARY BLOCK (Holding guard)
    if (p.blocking && !unparryable) {
      this.stats.blocks++;
      const chip = Math.max(1, Math.round(rawDmg * 0.22));
      p.hp = Math.max(1, p.hp - chip);
      p.posture += rawDmg * 1.45;
      p.invulnTimer = 0.28;
      const blockPos = new THREE.Vector3(p.pos.x + Math.sin(p.yaw) * 0.65, p.pos.y + 1.3, p.pos.z + Math.cos(p.yaw) * 0.65);
      this.vfx.spawnSparks(blockPos, 0xe2e8f0, 12, 6.2);
      this.audio.playSfx('hit_armor', { position: blockPos, pitch: 1.25 });
      this.cameraCtrl.addShake(0.10, 0.12);

      if (p.posture >= p.maxPosture) {
        p.posture = 0;
        p.parryFailTimer = 0.55;
        if (this.hooks.onFloatingText) this.hooks.onFloatingText('GUARD BROKEN!', '#ff5e5e');
      } else {
        if (this.hooks.onFloatingText) this.hooks.onFloatingText(`BLOCKED (-${chip})`, '#cbd5e1');
      }
      return;
    }

    // 3. FAILED PARRY / DIRECT HIT
    const wasMistimedParry = p.deflectCooldown > 0 && p.deflectTimer <= 0;
    const scaled = Math.max(1, Math.round(rawDmg * ((this.settings.incomingDmgPct ?? 100) / 100)));
    this.stats.damageTaken += scaled;
    p.hp = Math.max(0, p.hp - scaled);
    if (wasMistimedParry) {
      this.stats.failedParries++;
      p.parryFailTimer = 0.36;
    } else {
      p.hurtTimer = 0.28;
    }
    p.invulnTimer = save?.talismansEquipped?.[4] ? 0.95 : 0.65;
    p.hitFlash = 0.28;
    this.audio.playSfx('hit_flesh', { pitch: 0.75 });
    this.cameraCtrl.addShake(0.22, 0.20);
    this.vfx.spawnSparks(new THREE.Vector3(p.pos.x, p.pos.y + 1.2, p.pos.z), 0xe63946, 12, 6.5);
    if (this.hooks.onFloatingText) this.hooks.onFloatingText(unparryable ? `UNPARRYABLE -${scaled}!` : `-${scaled}`, '#ff5e5e');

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
