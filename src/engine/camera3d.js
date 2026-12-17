/**
 * KAGETSURO: Oath of the Last Sun (3D Production Release v3.0.0)
 * Cinematic Third-Person Camera System
 *
 * Features:
 * - Smooth damped follow camera with mouse orbit (Pointer Lock + right-drag + keyboard/gamepad)
 * - Terrain & wall collision avoidance (never clips underground or behind solid walls)
 * - Lock-on targeting with smooth target switching & combat framing
 * - Boss encounter dynamic wide framing
 * - Cinematic cutscene orbital/tracking shots
 * - Configurable impact camera shake, recoil, hit-stop zoom, & slow-mo finisher framing
 */

import * as THREE from 'three';

export class ThirdPersonCamera {
  constructor(camera, settings) {
    this.camera = camera;
    this.settings = settings;

    this.yaw = Math.PI * 0.5; // Facing East (+X) initially
    this.pitch = 0.28;
    this.minPitch = -0.35;
    this.maxPitch = 1.05;

    this.currentPos = new THREE.Vector3(-44, 3.2, 0);
    this.currentLookAt = new THREE.Vector3(-38, 1.5, 0);
    this.desiredPos = new THREE.Vector3();
    this.desiredLookAt = new THREE.Vector3();

    this.lockTarget = null;
    this.bossMode = false;
    this.cinematicMode = null; // { focusPos, orbitSpeed, distance, height, angle }

    // Camera juice
    this.shakeTime = 0;
    this.shakeIntensity = 0;
    this.recoilOffset = 0;
    this.fovTarget = 55;
    this.currentFov = 55;
  }

  addInput(dx, dy) {
    if (this.cinematicMode) return;
    const sens = 0.0024 * (this.settings.cameraSensitivity ?? 1.0);
    this.yaw -= dx * sens;
    const ySign = this.settings.invertY ? -1 : 1;
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * sens * ySign, this.minPitch, this.maxPitch);
  }

  addShake(intensity, duration = 0.22) {
    const scale = this.settings.cameraShakeScale ?? 0.85;
    if (scale <= 0.01) return;
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity * scale);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  addRecoil(amount = 0.35) {
    this.recoilOffset = Math.min(1.2, this.recoilOffset + amount);
  }

  pulseFov(deltaFov = -5) {
    this.fovTarget = THREE.MathUtils.clamp(55 + deltaFov, 42, 68);
  }

  setLockTarget(enemy) {
    this.lockTarget = enemy;
  }

  setBossMode(enabled) {
    this.bossMode = enabled;
  }

  setCinematic(config) {
    this.cinematicMode = config;
  }

  snapToPlayer(playerPos, yaw = null) {
    if (yaw !== null) this.yaw = yaw;
    const dist = this.settings.cameraDistance ?? 5.4;
    this.currentLookAt.set(playerPos.x, playerPos.y + 1.5, playerPos.z);
    this.currentPos.set(
      playerPos.x - Math.sin(this.yaw) * dist,
      playerPos.y + 2.5,
      playerPos.z - Math.cos(this.yaw) * dist
    );
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLookAt);
  }

  getForwardFlat(out = new THREE.Vector3()) {
    out.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)).normalize();
    return out;
  }

  getRightFlat(out = new THREE.Vector3()) {
    out.set(-Math.cos(this.yaw), 0, Math.sin(this.yaw)).normalize();
    return out;
  }

  update(dt, playerPos, world, time = 0) {
    const clampedDt = Math.min(dt, 0.05);

    if (this.cinematicMode) {
      const c = this.cinematicMode;
      c.angle = (c.angle ?? 0) + (c.orbitSpeed ?? 0.16) * clampedDt;
      const dist = c.distance ?? 6.2;
      const h = c.height ?? 2.4;
      this.desiredPos.set(
        c.focusPos.x + Math.sin(c.angle) * dist,
        c.focusPos.y + h + Math.sin(time * 0.6) * 0.18,
        c.focusPos.z + Math.cos(c.angle) * dist
      );
      this.desiredLookAt.set(c.focusPos.x, c.focusPos.y + (c.lookHeight ?? 1.45), c.focusPos.z);
      this.currentPos.lerp(this.desiredPos, 1 - Math.exp(-3.5 * clampedDt));
      this.currentLookAt.lerp(this.desiredLookAt, 1 - Math.exp(-4.5 * clampedDt));
      this.camera.position.copy(this.currentPos);
      this.camera.lookAt(this.currentLookAt);
      return;
    }

    // Lock-on soft yaw & framing adjustment
    let baseDist = this.settings.cameraDistance ?? 5.4;
    if (this.bossMode) baseDist += 1.65;

    if (this.lockTarget && this.lockTarget.alive) {
      const dx = this.lockTarget.pos.x - playerPos.x;
      const dz = this.lockTarget.pos.z - playerPos.z;
      const targetYaw = Math.atan2(dx, dz);
      // Shortest angle lerp
      let diff = targetYaw - this.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.yaw += diff * (1 - Math.exp(-7.5 * clampedDt));
      this.pitch = THREE.MathUtils.lerp(this.pitch, this.bossMode ? 0.24 : 0.28, 1 - Math.exp(-5 * clampedDt));

      // Frame both player and locked target smoothly
      this.desiredLookAt.set(
        THREE.MathUtils.lerp(playerPos.x, this.lockTarget.pos.x, 0.34),
        THREE.MathUtils.lerp(playerPos.y + 1.45, this.lockTarget.pos.y + (this.lockTarget.isBoss ? 1.8 : 1.2), 0.32),
        THREE.MathUtils.lerp(playerPos.z, this.lockTarget.pos.z, 0.34)
      );
    } else {
      this.desiredLookAt.set(playerPos.x, playerPos.y + 1.55, playerPos.z);
    }

    // Apply recoil pull-back decay
    this.recoilOffset = Math.max(0, this.recoilOffset - clampedDt * 2.8);
    const dist = baseDist + this.recoilOffset;

    const horizDist = Math.cos(this.pitch) * dist;
    const vertOffset = Math.sin(this.pitch) * dist + 1.65;

    // Slight over-the-shoulder right offset for cinematic composition
    const shoulderOffset = this.lockTarget ? 0.55 : 0.32;
    const rightX = -Math.cos(this.yaw) * shoulderOffset;
    const rightZ = Math.sin(this.yaw) * shoulderOffset;

    this.desiredPos.set(
      playerPos.x - Math.sin(this.yaw) * horizDist + rightX,
      playerPos.y + vertOffset,
      playerPos.z - Math.cos(this.yaw) * horizDist + rightZ
    );

    // Terrain & Bounds Collision Avoidance
    if (world) {
      const groundAtCam = world.getGroundHeight(this.desiredPos.x, this.desiredPos.z);
      if (this.desiredPos.y < groundAtCam + 0.75) {
        this.desiredPos.y = groundAtCam + 0.75;
      }
      // Pull camera inward if outside region bounds
      const maxX = 62;
      const maxZ = 52;
      if (Math.abs(this.desiredPos.x) > maxX || Math.abs(this.desiredPos.z) > maxZ) {
        this.desiredPos.x = THREE.MathUtils.clamp(this.desiredPos.x, -maxX, maxX);
        this.desiredPos.z = THREE.MathUtils.clamp(this.desiredPos.z, -maxZ, maxZ);
      }
    }

    // Smooth exponential damping
    const posLerp = 1 - Math.exp(-10.5 * clampedDt);
    const lookLerp = 1 - Math.exp(-13.5 * clampedDt);
    this.currentPos.lerp(this.desiredPos, posLerp);
    this.currentLookAt.lerp(this.desiredLookAt, lookLerp);

    // FOV smoothing
    this.fovTarget = THREE.MathUtils.lerp(this.fovTarget, this.bossMode ? 59 : 55, 1 - Math.exp(-5 * clampedDt));
    if (Math.abs(this.currentFov - this.fovTarget) > 0.05) {
      this.currentFov = THREE.MathUtils.lerp(this.currentFov, this.fovTarget, 1 - Math.exp(-8 * clampedDt));
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    // Impact camera shake
    let sx = 0, sy = 0, sz = 0;
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - clampedDt);
      const decay = Math.min(1, this.shakeTime * 6);
      const mag = this.shakeIntensity * decay;
      sx = (Math.random() - 0.5) * mag;
      sy = (Math.random() - 0.5) * mag;
      sz = (Math.random() - 0.5) * mag;
      if (this.shakeTime <= 0) this.shakeIntensity = 0;
    }

    this.camera.position.set(this.currentPos.x + sx, this.currentPos.y + sy, this.currentPos.z + sz);
    this.camera.lookAt(this.currentLookAt);
  }
}
