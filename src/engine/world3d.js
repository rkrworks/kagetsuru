import * as THREE from 'three';
import { createProceduralTextures, disposeProceduralTextures } from './textures.js';

/**
 * Deterministic PRNG (Mulberry32) for consistent world layouts per region.
 */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export const REGION_NAMES = [
  'The Ashen Village',
  'Crimson Bamboo Expanse',
  'The Sunken Shrine',
  'The Shattered Shogunate',
  'The Snowbound Pass',
  'Thousand Lantern City',
  'Blood-Moon Battlefield',
  'Realm Beneath the Veil',
  'Palace of the Last Sun',
];

const REGION_BOUNDS = { minX: -62, maxX: 62, minZ: -52, maxZ: 52 };

/**
 * World3D manages all 9 visually distinct 3D regions of KAGETSURO: Oath of the Last Sun.
 * Uses per-region active streaming with full geometry/material disposal on region switch.
 */
export class World3D {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;

    this.regionId = -1;
    this.regionGroup = null;
    this.bossGateLocked = false;
    this.bossArena = null;

    this.settings = this._normalizeSettings({ quality: 2 });
    this.textures = createProceduralTextures(this.settings.quality);

    // Per-region state
    this._heightFn = () => 0;
    this._colliders = []; // { type: 'box'|'circle', ..., active: true, secretId? }
    this._interactables = [];
    this._enemySpawns = [];
    this._spawns = {};
    this._secretWalls = new Map();

    // Dynamic animation registries
    this._dirLight = null;
    this._hemiLight = null;
    this._flickerLights = [];
    this._animatedBanners = [];
    this._animatedLanterns = [];
    this._floatingProps = [];
    this._pickupMeshes = [];
    this._waterMaterials = [];
    this._swayInstanced = []; // { mesh, baseMatrices, phases, swayAmp, maxCount }
    this._foliageInstanced = []; // { mesh, maxCount }
    this._particleSystems = []; // { points, velocities, bounds, type, maxCount }
    this._debrisPieces = []; // shattered secret wall chunks
    this._bossBarrierGroup = null;
    this._celestialProps = [];
    this._fogConfig = null;

    this._tmpMatrix = new THREE.Matrix4();
    this._tmpPos = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
    this._tmpScale = new THREE.Vector3();
    this._tmpEuler = new THREE.Euler();
    this._debrisDummyPos = new THREE.Vector3();
  }

  _normalizeSettings(input) {
    let quality = 2;
    if (typeof input === 'number') {
      quality = clamp(Math.floor(input), 0, 3);
    } else if (typeof input === 'string') {
      const map = { low: 0, medium: 1, high: 2, ultra: 3 };
      quality = map[input.toLowerCase()] ?? 2;
    } else if (input && typeof input === 'object') {
      if (typeof input.quality === 'number') quality = clamp(Math.floor(input.quality), 0, 3);
      else if (typeof input.preset === 'string') {
        const map = { low: 0, medium: 1, high: 2, ultra: 3 };
        quality = map[input.preset.toLowerCase()] ?? 2;
      }
    }

    const defaultsByQ = [
      { shadowMapSize: 512, shadows: false, particleScale: 0.35, foliageScale: 0.45, fogScale: 1.15, exposure: 1.05 },
      { shadowMapSize: 1024, shadows: true, particleScale: 0.65, foliageScale: 0.72, fogScale: 1.05, exposure: 1.08 },
      { shadowMapSize: 1024, shadows: true, particleScale: 1.0, foliageScale: 1.0, fogScale: 1.0, exposure: 1.1 },
      { shadowMapSize: 2048, shadows: true, particleScale: 1.0, foliageScale: 1.0, fogScale: 0.92, exposure: 1.12 },
    ][quality];

    const obj = input && typeof input === 'object' ? input : {};
    return {
      quality,
      shadowMapSize: obj.shadowMapSize ?? defaultsByQ.shadowMapSize,
      shadows: obj.shadows ?? defaultsByQ.shadows,
      particleScale: clamp(obj.particleScale ?? obj.particles ?? defaultsByQ.particleScale, 0.1, 1.0),
      foliageScale: clamp(obj.foliageScale ?? obj.foliageDensity ?? defaultsByQ.foliageScale, 0.25, 1.0),
      fogEnabled: obj.fog ?? true,
      fogScale: obj.fogScale ?? defaultsByQ.fogScale,
      exposure: obj.toneMappingExposure ?? obj.exposure ?? defaultsByQ.exposure,
    };
  }

  /**
   * Unloads the active region, freeing all geometries and materials cleanly.
   * Shared procedural textures remain cached unless dispose() is called.
   */
  _unloadRegion() {
    if (this.regionGroup) {
      const disposedGeos = new Set();
      const disposedMats = new Set();

      this.regionGroup.traverse((obj) => {
        if (obj.geometry && !disposedGeos.has(obj.geometry)) {
          obj.geometry.dispose();
          disposedGeos.add(obj.geometry);
        }
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m && !disposedMats.has(m)) {
              // Dispose sky/canvas textures created specifically for this region
              if (m.userData && m.userData.ownedMap && m.map) {
                m.map.dispose();
              }
              if (m.userData && m.userData.ownedNormalMap && m.normalMap) {
                m.normalMap.dispose();
              }
              m.dispose();
              disposedMats.add(m);
            }
          }
        }
      });

      this.scene.remove(this.regionGroup);
      this.regionGroup = null;
    }

    this._colliders = [];
    this._interactables = [];
    this._enemySpawns = [];
    this._spawns = {};
    this._secretWalls.clear();
    this._dirLight = null;
    this._hemiLight = null;
    this._flickerLights = [];
    this._animatedBanners = [];
    this._animatedLanterns = [];
    this._floatingProps = [];
    this._pickupMeshes = [];
    this._waterMaterials = [];
    this._swayInstanced = [];
    this._foliageInstanced = [];
    this._particleSystems = [];
    this._debrisPieces = [];
    this._bossBarrierGroup = null;
    this._celestialProps = [];
    this._fogConfig = null;
    this.bossArena = null;
    this.bossGateLocked = false;
  }

  /**
   * Loads one of the 9 regions (0..8), cleaning up the previous region first.
   */
  loadRegion(regionId, settings) {
    const id = clamp(Math.floor(regionId ?? 0), 0, 8);
    if (settings !== undefined) {
      const next = this._normalizeSettings(settings);
      if (next.quality !== this.settings.quality) {
        disposeProceduralTextures(this.textures);
        this.textures = createProceduralTextures(next.quality);
      }
      this.settings = next;
    }

    this._unloadRegion();
    this.regionId = id;
    this.regionGroup = new THREE.Group();
    this.regionGroup.name = `Region_${id}_${REGION_NAMES[id]}`;
    this.scene.add(this.regionGroup);

    // Build region-specific geometry, terrain, lighting, props, and spawns
    switch (id) {
      case 0: this._buildRegion0AshenVillage(); break;
      case 1: this._buildRegion1CrimsonBamboo(); break;
      case 2: this._buildRegion2SunkenShrine(); break;
      case 3: this._buildRegion3ShatteredShogunate(); break;
      case 4: this._buildRegion4SnowboundPass(); break;
      case 5: this._buildRegion5ThousandLanternCity(); break;
      case 6: this._buildRegion6BloodMoonBattlefield(); break;
      case 7: this._buildRegion7YomiNoKage(); break;
      case 8: this._buildRegion8PalaceOfTheLastSun(); break;
    }

    // Standard West / East Region Gateways
    this._addRegionPortals(id);

    // Default player spawns for every entry side
    const hStart = this.getGroundHeight(this._spawns.start?.x ?? -42, this._spawns.start?.z ?? 0);
    if (!this._spawns.start) this._spawns.start = { x: -42, y: hStart, z: 0, yaw: Math.PI / 2 };
    else this._spawns.start.y = this.getGroundHeight(this._spawns.start.x, this._spawns.start.z);

    this._spawns.west = { x: -50, y: this.getGroundHeight(-50, 0), z: 0, yaw: Math.PI / 2 };
    this._spawns.east = { x: 50, y: this.getGroundHeight(50, 0), z: 0, yaw: -Math.PI / 2 };

    const hokora = this._interactables.find((i) => i.type === 'hokora');
    if (hokora) {
      const hx = hokora.x;
      const hz = hokora.z + 3.6;
      this._spawns.hokora = { x: hx, y: this.getGroundHeight(hx, hz), z: hz, yaw: Math.PI };
    } else {
      this._spawns.hokora = { ...this._spawns.start };
    }

    if (this.bossArena) {
      const bx = this.bossArena.center.x - Math.max(8, this.bossArena.radius * 0.55);
      const bz = this.bossArena.center.z;
      this._spawns.boss = { x: bx, y: this.getGroundHeight(bx, bz), z: bz, yaw: Math.PI / 2 };
    } else {
      this._spawns.boss = { ...this._spawns.start };
    }

    // Apply current graphics settings dynamically
    this.applyGraphicsSettings(this.settings);
    return this.regionId;
  }

  /**
   * Adjusts shadows, particle count, fog, foliage density/LOD, and renderer tone mapping dynamically.
   */
  applyGraphicsSettings(settings) {
    if (settings !== undefined) {
      this.settings = this._normalizeSettings(settings);
    }
    const s = this.settings;

    if (this.renderer) {
      if (this.renderer.shadowMap) {
        this.renderer.shadowMap.enabled = Boolean(s.shadows);
        this.renderer.shadowMap.needsUpdate = true;
      }
      if (typeof this.renderer.toneMappingExposure === 'number') {
        this.renderer.toneMappingExposure = s.exposure;
      }
    }

    if (this._dirLight) {
      this._dirLight.castShadow = Boolean(s.shadows);
      if (this._dirLight.shadow && this._dirLight.shadow.mapSize) {
        if (this._dirLight.shadow.mapSize.width !== s.shadowMapSize) {
          this._dirLight.shadow.mapSize.set(s.shadowMapSize, s.shadowMapSize);
          if (this._dirLight.shadow.map) {
            this._dirLight.shadow.map.dispose();
            this._dirLight.shadow.map = null;
          }
        }
      }
    }

    // Dynamic fog adjustment
    if (this._fogConfig) {
      if (s.fogEnabled) {
        this.scene.fog = new THREE.FogExp2(
          this._fogConfig.color,
          this._fogConfig.density * s.fogScale
        );
      } else {
        this.scene.fog = null;
      }
    }

    // Dynamic instanced foliage density
    for (const item of this._foliageInstanced) {
      item.mesh.count = Math.max(1, Math.floor(item.maxCount * s.foliageScale));
    }
    for (const item of this._swayInstanced) {
      item.mesh.count = Math.max(1, Math.floor(item.maxCount * s.foliageScale));
    }

    // Dynamic particle draw range
    for (const ps of this._particleSystems) {
      const active = Math.max(8, Math.floor(ps.maxCount * s.particleScale));
      ps.points.geometry.setDrawRange(0, active);
    }
  }

  /**
   * Smooth walkable terrain/bridge/stair elevation at (x, z).
   */
  getGroundHeight(x, z) {
    return this._heightFn(x, z);
  }

  /**
   * Clamps pos inside region bounds and pushes out of all active obstacles + locked boss gate.
   */
  resolveCollision(pos, radius = 0.65) {
    let collided = false;
    let nx = 0;
    let nz = 0;

    // 1. Region boundary clamp
    const minX = REGION_BOUNDS.minX + radius;
    const maxX = REGION_BOUNDS.maxX - radius;
    const minZ = REGION_BOUNDS.minZ + radius;
    const maxZ = REGION_BOUNDS.maxZ - radius;

    if (pos.x < minX) { pos.x = minX; nx += 1; collided = true; }
    else if (pos.x > maxX) { pos.x = maxX; nx -= 1; collided = true; }
    if (pos.z < minZ) { pos.z = minZ; nz += 1; collided = true; }
    else if (pos.z > maxZ) { pos.z = maxZ; nz -= 1; collided = true; }

    // 2. Solid obstacles (boxes & circles)
    for (let i = 0; i < this._colliders.length; i++) {
      const c = this._colliders[i];
      if (!c.active) continue;

      if (c.type === 'box') {
        const halfW = c.w * 0.5;
        const halfD = c.d * 0.5;
        const closestX = clamp(pos.x, c.x - halfW, c.x + halfW);
        const closestZ = clamp(pos.z, c.z - halfD, c.z + halfD);
        const dx = pos.x - closestX;
        const dz = pos.z - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < radius * radius) {
          collided = true;
          if (distSq > 1e-6) {
            const dist = Math.sqrt(distSq);
            const push = radius - dist;
            const px = dx / dist;
            const pz = dz / dist;
            pos.x += px * push;
            pos.z += pz * push;
            nx += px;
            nz += pz;
          } else {
            // Inside box: push out along shallowest axis
            const ox = halfW + radius - Math.abs(pos.x - c.x);
            const oz = halfD + radius - Math.abs(pos.z - c.z);
            if (ox < oz) {
              const s = pos.x >= c.x ? 1 : -1;
              pos.x += s * ox;
              nx += s;
            } else {
              const s = pos.z >= c.z ? 1 : -1;
              pos.z += s * oz;
              nz += s;
            }
          }
        }
      } else if (c.type === 'circle') {
        const dx = pos.x - c.x;
        const dz = pos.z - c.z;
        const minDist = c.r + radius;
        const distSq = dx * dx + dz * dz;
        if (distSq < minDist * minDist) {
          collided = true;
          const dist = Math.sqrt(distSq) || 0.001;
          const px = dx / dist;
          const pz = dz / dist;
          const push = minDist - dist;
          pos.x += px * push;
          pos.z += pz * push;
          nx += px;
          nz += pz;
        }
      }
    }

    // 3. Locked Boss Arena Barrier containment
    if (this.bossGateLocked && this.bossArena) {
      const cx = this.bossArena.center.x;
      const cz = this.bossArena.center.z;
      const maxR = Math.max(2, this.bossArena.radius - radius);
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const dist = Math.sqrt(dx * dx + dz * dz);
      if (dist > maxR) {
        collided = true;
        const px = dx / (dist || 1);
        const pz = dz / (dist || 1);
        pos.x = cx + px * maxR;
        pos.z = cz + pz * maxR;
        nx -= px;
        nz -= pz;
      }
    }

    const nLen = Math.hypot(nx, nz);
    return {
      collided,
      wallNormal: nLen > 1e-5 ? { x: nx / nLen, z: nz / nLen } : { x: 0, z: 0 },
    };
  }

  getInteractables() {
    return this._interactables;
  }

  /**
   * Shatters a breakable cracked obsidian secret wall with flying debris chunks.
   */
  breakSecretWall(secretId) {
    const entry = this._secretWalls.get(secretId);
    if (!entry || entry.broken) return false;
    entry.broken = true;

    // Disable collider
    if (entry.collider) entry.collider.active = false;
    if (entry.interactable) entry.interactable.collected = true;

    // Hide intact wall mesh
    if (entry.group) entry.group.visible = false;

    // Spawn shattering obsidian debris chunks
    const rand = mulberry32(800 + secretId * 37);
    const chunkGeo = new THREE.DodecahedronGeometry(0.45, 0);
    const chunkMat = new THREE.MeshStandardMaterial({
      map: this.textures.obsidian,
      color: 0x26203a,
      roughness: 0.4,
      metalness: 0.3,
      emissive: 0x3b1f6e,
      emissiveIntensity: 0.4,
    });

    for (let i = 0; i < 16; i++) {
      const chunk = new THREE.Mesh(chunkGeo, chunkMat);
      chunk.position.set(
        entry.x + (rand() - 0.5) * entry.w * 0.85,
        entry.y + 0.5 + rand() * entry.h * 0.8,
        entry.z + (rand() - 0.5) * 1.4
      );
      chunk.scale.setScalar(0.5 + rand() * 0.9);
      this.regionGroup.add(chunk);
      this._debrisPieces.push({
        mesh: chunk,
        vx: (rand() - 0.5) * 7.5,
        vy: 2.5 + rand() * 5.5,
        vz: (rand() - 0.5) * 7.5,
        rx: (rand() - 0.5) * 8,
        ry: (rand() - 0.5) * 8,
        life: 3.2,
      });
    }
    return true;
  }

  /**
   * Activates or deactivates glowing crimson/gold barrier pillars sealing the boss arena.
   */
  setBossGateLocked(locked) {
    this.bossGateLocked = Boolean(locked);
    if (this._bossBarrierGroup) {
      this._bossBarrierGroup.visible = this.bossGateLocked;
    }
  }

  getEnemySpawns() {
    return this._enemySpawns;
  }

  getPlayerSpawn(entrySide = 'start') {
    const s = this._spawns[entrySide] || this._spawns.start || { x: -42, y: 0, z: 0, yaw: Math.PI / 2 };
    return { x: s.x, y: s.y, z: s.z, yaw: s.yaw };
  }

  getBossArena() {
    if (!this.bossArena) return null;
    return {
      center: { x: this.bossArena.center.x, z: this.bossArena.center.z },
      radius: this.bossArena.radius,
      bossId: this.bossArena.bossId,
    };
  }

  getStats() {
    let objectCount = 0;
    if (this.regionGroup) {
      this.regionGroup.traverse(() => { objectCount++; });
    }
    const info = this.renderer && this.renderer.info && this.renderer.info.render
      ? this.renderer.info.render
      : { calls: 0, triangles: 0 };
    return {
      drawCalls: info.calls,
      triangles: info.triangles,
      objectCount,
      regionId: this.regionId,
    };
  }

  /**
   * Per-frame animation of foliage, banners, lanterns, firelights, water, monoliths, debris & particles.
   */
  update(dt, time, playerPos) {
    const safeDt = Math.min(dt || 0.016, 0.05);
    const t = time ?? performance.now() * 0.001;

    // 1. Flickering firelights & ember braziers
    for (let i = 0; i < this._flickerLights.length; i++) {
      const f = this._flickerLights[i];
      const wave =
        Math.sin(t * 7.3 + f.phase) * 0.14 +
        Math.sin(t * 17.1 + f.phase * 2.1) * 0.07;
      f.light.intensity = f.baseIntensity * (1 + wave);
      if (f.flame) {
        f.flame.scale.y = 0.85 + Math.sin(t * 11 + f.phase) * 0.22;
        f.flame.rotation.y = t * 2.2 + f.phase;
      }
    }

    // 2. Fluttering clan banners & noren curtains
    for (let i = 0; i < this._animatedBanners.length; i++) {
      const b = this._animatedBanners[i];
      b.mesh.rotation.z = b.baseRotZ + Math.sin(t * 2.8 + b.phase) * 0.12;
      b.mesh.rotation.x = Math.cos(t * 2.1 + b.phase) * 0.08;
    }

    // 3. Swinging lanterns
    for (let i = 0; i < this._animatedLanterns.length; i++) {
      const l = this._animatedLanterns[i];
      l.mesh.rotation.z = Math.sin(t * 1.9 + l.phase) * 0.14;
      l.mesh.rotation.x = Math.cos(t * 1.4 + l.phase) * 0.08;
    }

    // 4. Water normal scroll / shimmer
    for (let i = 0; i < this._waterMaterials.length; i++) {
      const wm = this._waterMaterials[i];
      if (wm.normalMap) {
        wm.normalMap.offset.x = (t * 0.028) % 1;
        wm.normalMap.offset.y = (t * 0.019) % 1;
      }
    }

    // 5. Floating obsidian monoliths / inverted torii (Region 7)
    for (let i = 0; i < this._floatingProps.length; i++) {
      const fp = this._floatingProps[i];
      fp.mesh.position.y = fp.baseY + Math.sin(t * fp.speed + fp.phase) * fp.amp;
      if (fp.rotSpeed) fp.mesh.rotation.y += fp.rotSpeed * safeDt;
    }

    // 6. Collectible talisman/relic glow bobbing
    for (let i = 0; i < this._pickupMeshes.length; i++) {
      const pk = this._pickupMeshes[i];
      if (pk.interactable.collected) {
        pk.mesh.visible = false;
        continue;
      }
      pk.mesh.position.y = pk.baseY + Math.sin(t * 2.6 + pk.phase) * 0.22;
      pk.mesh.rotation.y = t * 1.5 + pk.phase;
    }

    // 7. Swaying instanced bamboo grove (Region 1)
    for (let i = 0; i < this._swayInstanced.length; i++) {
      const sw = this._swayInstanced[i];
      const count = sw.mesh.count;
      for (let k = 0; k < count; k++) {
        sw.baseMatrices[k].decompose(this._tmpPos, this._tmpQuat, this._tmpScale);
        const phase = sw.phases[k];
        const swayX = Math.sin(t * 1.65 + phase) * sw.swayAmp;
        const swayZ = Math.cos(t * 1.25 + phase * 1.3) * sw.swayAmp * 0.7;
        this._tmpEuler.set(swayX, phase, swayZ);
        this._tmpQuat.setFromEuler(this._tmpEuler);
        this._tmpMatrix.compose(this._tmpPos, this._tmpQuat, this._tmpScale);
        sw.mesh.setMatrixAt(k, this._tmpMatrix);
      }
      sw.mesh.instanceMatrix.needsUpdate = true;
    }

    // 8. Celestial props (Blood-Moon pulse, Golden Solar Eclipse rotation)
    for (let i = 0; i < this._celestialProps.length; i++) {
      const cp = this._celestialProps[i];
      if (cp.rotZ) cp.mesh.rotation.z = t * cp.rotZ;
      if (cp.pulseScale) {
        const s = 1 + Math.sin(t * 1.4) * cp.pulseScale;
        cp.mesh.scale.setScalar(s);
      }
    }

    // 9. Boss arena barrier pulse
    if (this._bossBarrierGroup && this._bossBarrierGroup.visible) {
      this._bossBarrierGroup.rotation.y = t * 0.22;
    }

    // 10. Shattered secret wall debris physics
    for (let i = this._debrisPieces.length - 1; i >= 0; i--) {
      const d = this._debrisPieces[i];
      d.life -= safeDt;
      if (d.life <= 0) {
        this.regionGroup.remove(d.mesh);
        this._debrisPieces.splice(i, 1);
        continue;
      }
      d.vy -= 14.0 * safeDt;
      d.mesh.position.x += d.vx * safeDt;
      d.mesh.position.y += d.vy * safeDt;
      d.mesh.position.z += d.vz * safeDt;
      const floorY = this.getGroundHeight(d.mesh.position.x, d.mesh.position.z) + 0.2;
      if (d.mesh.position.y < floorY) {
        d.mesh.position.y = floorY;
        d.vy *= -0.3;
        d.vx *= 0.72;
        d.vz *= 0.72;
      }
      d.mesh.rotation.x += d.rx * safeDt;
      d.mesh.rotation.y += d.ry * safeDt;
      if (d.life < 0.7) {
        d.mesh.scale.multiplyScalar(0.94);
      }
    }

    // 11. Environmental particles (centered smoothly around region / player)
    const px = playerPos ? playerPos.x : 0;
    const pz = playerPos ? playerPos.z : 0;
    for (let i = 0; i < this._particleSystems.length; i++) {
      const ps = this._particleSystems[i];
      const posAttr = ps.points.geometry.attributes.position;
      const arr = posAttr.array;
      const count = ps.points.geometry.drawRange.count;
      const halfX = ps.spreadX * 0.5;
      const halfZ = ps.spreadZ * 0.5;

      for (let k = 0; k < count; k++) {
        const idx = k * 3;
        const vx = ps.velocities[idx];
        const vy = ps.velocities[idx + 1];
        const vz = ps.velocities[idx + 2];

        arr[idx] += (vx + Math.sin(t * 1.3 + k) * ps.swirl) * safeDt;
        arr[idx + 1] += vy * safeDt;
        arr[idx + 2] += (vz + Math.cos(t * 1.1 + k * 0.7) * ps.swirl) * safeDt;

        // Vertical wrap
        if (vy < 0 && arr[idx + 1] < ps.minY) {
          arr[idx + 1] = ps.maxY;
          arr[idx] = px + (Math.random() - 0.5) * ps.spreadX;
          arr[idx + 2] = pz + (Math.random() - 0.5) * ps.spreadZ;
        } else if (vy >= 0 && arr[idx + 1] > ps.maxY) {
          arr[idx + 1] = ps.minY;
          arr[idx] = px + (Math.random() - 0.5) * ps.spreadX;
          arr[idx + 2] = pz + (Math.random() - 0.5) * ps.spreadZ;
        }

        // Horizontal wrap around player/arena
        if (arr[idx] > px + halfX) arr[idx] -= ps.spreadX;
        else if (arr[idx] < px - halfX) arr[idx] += ps.spreadX;
        if (arr[idx + 2] > pz + halfZ) arr[idx + 2] -= ps.spreadZ;
        else if (arr[idx + 2] < pz - halfZ) arr[idx + 2] += ps.spreadZ;
      }
      posAttr.needsUpdate = true;
    }
  }

  /**
   * Disposes all region geometries/materials and cached procedural textures.
   */
  dispose() {
    this._unloadRegion();
    disposeProceduralTextures(this.textures);
    this.textures = null;
  }

  // =========================================================================
  // SHARED PREFAB & TERRAIN HELPERS
  // =========================================================================

  _addBoxCollider(x, z, w, d) {
    const c = { type: 'box', x, z, w, d, active: true };
    this._colliders.push(c);
    return c;
  }

  _addCircleCollider(x, z, r) {
    const c = { type: 'circle', x, z, r, active: true };
    this._colliders.push(c);
    return c;
  }

  _buildSkyDome(topHex, midHex, horizonHex, opts = {}) {
    const canvas = typeof document !== 'undefined' ? document.createElement('canvas') : null;
    let map = null;
    if (canvas) {
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0.0, topHex);
      grad.addColorStop(0.48, midHex);
      grad.addColorStop(0.76, horizonHex);
      grad.addColorStop(1.0, opts.bottomHex || horizonHex);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);

      if (opts.stars) {
        const rand = mulberry32(opts.starSeed || 42);
        for (let i = 0; i < 160; i++) {
          const sx = rand() * 256;
          const sy = rand() * 120;
          ctx.fillStyle = `rgba(255,248,235,${0.25 + rand() * 0.7})`;
          ctx.fillRect(sx, sy, 1.3, 1.3);
        }
      }
      map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
    }

    const skyGeo = new THREE.SphereGeometry(185, 24, 16);
    const skyMat = new THREE.MeshBasicMaterial({
      map,
      color: map ? 0xffffff : new THREE.Color(midHex),
      side: THREE.BackSide,
      fog: false,
      depthWrite: false,
    });
    skyMat.userData = { ownedMap: true };
    const sky = new THREE.Mesh(skyGeo, skyMat);
    this.regionGroup.add(sky);
    return sky;
  }

  _setupLighting({
    skyColor,
    groundColor,
    hemiIntensity = 0.7,
    dirColor = 0xffebd6,
    dirIntensity = 1.4,
    dirPos = [32, 46, 22],
    fogColor = 0x16141a,
    fogDensity = 0.011,
  }) {
    const hemi = new THREE.HemisphereLight(skyColor, groundColor, hemiIntensity);
    this.regionGroup.add(hemi);
    this._hemiLight = hemi;

    const dir = new THREE.DirectionalLight(dirColor, dirIntensity);
    dir.position.set(dirPos[0], dirPos[1], dirPos[2]);
    dir.castShadow = this.settings.shadows;
    dir.shadow.camera.left = -68;
    dir.shadow.camera.right = 68;
    dir.shadow.camera.top = 60;
    dir.shadow.camera.bottom = -60;
    dir.shadow.camera.near = 2;
    dir.shadow.camera.far = 160;
    dir.shadow.bias = -0.0005;
    this.regionGroup.add(dir);
    this._dirLight = dir;

    this._fogConfig = { color: fogColor, density: fogDensity };
  }

  _buildTerrain(texture, repeatX, repeatY, opts = {}) {
    const geo = new THREE.PlaneGeometry(150, 130, 84, 72);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, this._heightFn(x, z));
    }
    geo.computeVertexNormals();

    // Clone texture wrapper params safely by setting repeat on a lightweight cloned Texture or shared mat
    const map = texture ? texture.clone() : null;
    if (map) {
      map.wrapS = THREE.RepeatWrapping;
      map.wrapT = THREE.RepeatWrapping;
      map.repeat.set(repeatX, repeatY);
      map.needsUpdate = true;
    }

    const mat = new THREE.MeshStandardMaterial({
      map,
      color: opts.color ?? 0xffffff,
      roughness: opts.roughness ?? 0.92,
      metalness: opts.metalness ?? 0.04,
      bumpMap: opts.bumpMap || null,
      bumpScale: opts.bumpScale ?? 0.15,
    });
    if (map) mat.userData = { ownedMap: true };

    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    this.regionGroup.add(mesh);
    return mesh;
  }

  _buildWaterPlane(x, y, z, w, d, colorHex, emissiveHex = 0x000000, opacity = 0.86) {
    const nMap = this.textures.waterNormal.clone();
    nMap.wrapS = THREE.RepeatWrapping;
    nMap.wrapT = THREE.RepeatWrapping;
    nMap.repeat.set(Math.max(2, w / 10), Math.max(2, d / 10));
    nMap.needsUpdate = true;

    const geo = new THREE.PlaneGeometry(w, d, 1, 1);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: emissiveHex,
      emissiveIntensity: emissiveHex ? 0.45 : 0,
      normalMap: nMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughness: 0.14,
      metalness: 0.52,
      transparent: opacity < 1,
      opacity,
    });
    mat.userData = { ownedNormalMap: true };
    this._waterMaterials.push(mat);

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    this.regionGroup.add(mesh);
    return mesh;
  }

  _buildTorii(x, z, rotY = 0, scale = 1, opts = {}) {
    const g = new THREE.Group();
    const y = opts.y !== undefined ? opts.y : this.getGroundHeight(x, z);
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    if (opts.leanZ) g.rotation.z = opts.leanZ;
    if (opts.inverted) g.rotation.z = Math.PI;
    g.scale.setScalar(scale);

    const redMat = new THREE.MeshStandardMaterial({
      map: opts.obsidian ? this.textures.obsidian : this.textures.vermilion,
      color: opts.color ?? (opts.frozen ? 0xd06868 : 0xffffff),
      roughness: opts.obsidian ? 0.35 : 0.42,
      metalness: opts.obsidian ? 0.3 : 0.08,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      map: this.textures.woodDark,
      color: opts.frozen ? 0x6f8498 : 0x221b18,
      roughness: 0.78,
    });

    const pillarGeo = new THREE.CylinderGeometry(0.28, 0.34, 6.2, 10);
    const baseGeo = new THREE.CylinderGeometry(0.45, 0.52, 0.7, 10);

    for (const side of [-2.4, 2.4]) {
      const p = new THREE.Mesh(pillarGeo, redMat);
      p.position.set(side, 3.1, 0);
      p.castShadow = true;
      p.receiveShadow = true;
      g.add(p);

      const b = new THREE.Mesh(baseGeo, darkMat);
      b.position.set(side, 0.35, 0);
      g.add(b);
    }

    // Lower tie beam (nuki)
    const nuki = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.36, 0.34), redMat);
    nuki.position.set(0, 4.9, 0);
    nuki.castShadow = true;
    g.add(nuki);

    // Upper lintel (kasagi) with dark cap
    const kasagi = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.46, 0.62), redMat);
    kasagi.position.set(0, 6.1, 0);
    kasagi.castShadow = true;
    g.add(kasagi);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.24, 0.74), darkMat);
    cap.position.set(0, 6.42, 0);
    g.add(cap);

    // Center strut (gakuzuka)
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.0, 0.32), darkMat);
    strut.position.set(0, 5.45, 0);
    g.add(strut);

    if (opts.frozen) {
      const snowCap = new THREE.Mesh(
        new THREE.BoxGeometry(8.1, 0.22, 0.76),
        new THREE.MeshStandardMaterial({ map: this.textures.snow, roughness: 0.7 })
      );
      snowCap.position.set(0, 6.62, 0);
      g.add(snowCap);
    }

    if (opts.portalGlowColor) {
      const veil = new THREE.Mesh(
        new THREE.PlaneGeometry(4.2, 4.7),
        new THREE.MeshBasicMaterial({
          color: opts.portalGlowColor,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      veil.position.set(0, 2.5, 0);
      g.add(veil);
    }

    if (opts.collide !== false && !opts.inverted) {
      const cos = Math.cos(rotY);
      const sin = Math.sin(rotY);
      for (const side of [-2.4 * scale, 2.4 * scale]) {
        this._addCircleCollider(x + side * cos, z - side * sin, 0.55 * scale);
      }
    }

    this.regionGroup.add(g);
    return g;
  }

  _buildMinkaHouse(x, z, rotY = 0, opts = {}) {
    const w = opts.w || 7.2;
    const d = opts.d || 5.4;
    const h = opts.h || 3.4;
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);
    g.rotation.y = rotY;

    const wallMat = new THREE.MeshStandardMaterial({
      map: opts.charred ? this.textures.woodDark : this.textures.wood,
      color: opts.charred ? 0x3b302a : 0x8b6a4f,
      roughness: 0.88,
    });
    const roofMat = new THREE.MeshStandardMaterial({
      map: this.textures.woodDark,
      color: opts.snowRoof ? 0xdde8f2 : opts.charred ? 0x1e1a1c : 0x2a262c,
      roughness: 0.84,
    });
    const shojiMat = new THREE.MeshStandardMaterial({
      map: this.textures.paperLantern,
      color: opts.litWindows ? 0xffdfa2 : 0x524b44,
      emissive: opts.litWindows ? 0xff9d3b : 0x000000,
      emissiveIntensity: opts.litWindows ? 0.75 : 0,
      roughness: 0.7,
    });

    // Stone foundation
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.5, 0.5, d + 0.5),
      new THREE.MeshStandardMaterial({ map: this.textures.stone, roughness: 0.9 })
    );
    base.position.y = 0.25;
    base.receiveShadow = true;
    g.add(base);

    // Main timber body
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = 0.5 + h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Shoji window panels on front/back
    const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.52, h * 0.44, d + 0.08), shojiMat);
    win.position.y = 0.5 + h * 0.52;
    g.add(win);

    // Gabled curved roof (4-sided pyramid stretched)
    const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, d) * 0.78, h * 0.88, 4), roofMat);
    roof.rotation.y = Math.PI * 0.25;
    roof.scale.set(w / Math.max(w, d) * 1.15, 1, d / Math.max(w, d) * 1.15);
    roof.position.y = 0.5 + h + h * 0.42;
    roof.castShadow = true;
    roof.receiveShadow = true;
    g.add(roof);

    // Ridge beam
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.26, 0.34), wallMat);
    ridge.position.y = 0.5 + h + h * 0.82;
    g.add(ridge);

    this.regionGroup.add(g);

    if (opts.collide !== false) {
      const approxW = Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * d;
      const approxD = Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * d;
      this._addBoxCollider(x, z, approxW + 0.4, approxD + 0.4);
    }
    return g;
  }

  _buildHokora(x, z, regionId) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);

    const stoneMat = new THREE.MeshStandardMaterial({
      map: this.textures.stone,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.12,
      roughness: 0.86,
    });
    const redMat = new THREE.MeshStandardMaterial({
      map: this.textures.vermilion,
      roughness: 0.45,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      map: this.textures.woodDark,
      roughness: 0.75,
    });

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.6, 2.6), stoneMat);
    plinth.position.y = 0.3;
    plinth.receiveShadow = true;
    g.add(plinth);

    const shrineBody = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.5, 1.3), redMat);
    shrineBody.position.y = 1.35;
    shrineBody.castShadow = true;
    g.add(shrineBody);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.65, 1.05, 4), darkMat);
    roof.rotation.y = Math.PI * 0.25;
    roof.position.y = 2.6;
    roof.castShadow = true;
    g.add(roof);

    // Sacred glowing orb inside alcove
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 12, 10),
      new THREE.MeshBasicMaterial({ color: 0xffd57a })
    );
    orb.position.set(0, 1.4, 0.72);
    g.add(orb);

    const light = new THREE.PointLight(0xffb44c, 2.2, 13, 1.7);
    light.position.set(0, 1.9, 0.9);
    g.add(light);
    this._flickerLights.push({ light, baseIntensity: 2.2, phase: x * 0.3 + z * 0.2 });

    this.regionGroup.add(g);
    this._addBoxCollider(x, z, 2.4, 2.4);

    this._interactables.push({
      id: `hokora_${regionId}`,
      type: 'hokora',
      label: `Hokora Shrine — ${REGION_NAMES[regionId]}`,
      x,
      y,
      z,
      radius: 3.4,
      data: { regionId },
      mesh: g,
      collected: false,
    });
    return g;
  }

  _buildStoneLantern(x, z, scale = 1, glowColor = 0xffc864, addLight = false) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);
    g.scale.setScalar(scale);

    const stoneMat = new THREE.MeshStandardMaterial({
      map: this.textures.stone,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.1,
      roughness: 0.9,
    });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 0.45, 6), stoneMat);
    base.position.y = 0.22;
    g.add(base);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 1.85, 6), stoneMat);
    post.position.y = 1.35;
    post.castShadow = true;
    g.add(post);

    const firebox = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.62, 6),
      new THREE.MeshStandardMaterial({
        color: glowColor,
        emissive: glowColor,
        emissiveIntensity: 1.5,
        roughness: 0.4,
      })
    );
    firebox.position.y = 2.55;
    g.add(firebox);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.68, 6), stoneMat);
    cap.position.y = 3.18;
    cap.castShadow = true;
    g.add(cap);

    if (addLight) {
      const light = new THREE.PointLight(glowColor, 1.8, 14, 1.8);
      light.position.set(0, 2.55, 0);
      g.add(light);
      this._flickerLights.push({ light, baseIntensity: 1.8, phase: x + z });
    }

    this.regionGroup.add(g);
    this._addCircleCollider(x, z, 0.55 * scale);
    return g;
  }

  _buildBrazier(x, z, flameColor = 0xff6a1f, addLight = true, scale = 1) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);
    g.scale.setScalar(scale);

    const ironMat = new THREE.MeshStandardMaterial({
      map: this.textures.obsidian,
      color: 0x2c282b,
      roughness: 0.5,
      metalness: 0.65,
    });

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.52, 0.85, 8), ironMat);
    stand.position.y = 0.42;
    g.add(stand);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.42, 0.45, 8), ironMat);
    bowl.position.y = 1.05;
    bowl.castShadow = true;
    g.add(bowl);

    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.95, 7),
      new THREE.MeshBasicMaterial({ color: flameColor })
    );
    flame.position.y = 1.65;
    g.add(flame);

    if (addLight) {
      const light = new THREE.PointLight(flameColor, 2.4, 15, 1.7);
      light.position.set(0, 2.0, 0);
      g.add(light);
      this._flickerLights.push({ light, flame, baseIntensity: 2.4, phase: x * 0.7 - z * 0.4 });
    } else {
      this._flickerLights.push({
        light: { intensity: 0 },
        flame,
        baseIntensity: 0,
        phase: x * 0.7 - z * 0.4,
      });
    }

    this.regionGroup.add(g);
    this._addCircleCollider(x, z, 0.65 * scale);
    return g;
  }

  _buildBanner(x, z, rotY = 0, colorHex = 0x9e1b1b, height = 5.4) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);
    g.rotation.y = rotY;

    const poleMat = new THREE.MeshStandardMaterial({ map: this.textures.woodDark, roughness: 0.8 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, height, 6), poleMat);
    pole.position.y = height * 0.5;
    g.add(pole);

    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.08), poleMat);
    crossbar.position.set(0.65, height - 0.3, 0);
    g.add(crossbar);

    const clothMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.88,
      side: THREE.DoubleSide,
    });
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.25, height * 0.58), clothMat);
    cloth.position.set(0.65, height - 0.3 - height * 0.29, 0);
    g.add(cloth);

    this._animatedBanners.push({ mesh: cloth, baseRotZ: 0, phase: x * 0.4 + z * 0.3 });
    this.regionGroup.add(g);
    return g;
  }

  _buildNPC(id, label, x, z, robeColor, accentColor, lanternColor = null) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);

    const robeMat = new THREE.MeshStandardMaterial({ color: robeColor, roughness: 0.82 });
    const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.65 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xdec2a6, roughness: 0.7 });

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.46, 1.38, 10), robeMat);
    body.position.y = 0.69;
    body.castShadow = true;
    g.add(body);

    const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.37, 0.24, 10), accentMat);
    sash.position.y = 0.85;
    g.add(sash);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), skinMat);
    head.position.y = 1.56;
    g.add(head);

    // Traditional conical sedge hat (kasa)
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.26, 12), accentMat);
    hat.position.y = 1.76;
    g.add(hat);

    if (lanternColor) {
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 10, 8),
        new THREE.MeshBasicMaterial({ color: lanternColor })
      );
      orb.position.set(0.48, 1.28, 0.35);
      g.add(orb);

      const light = new THREE.PointLight(lanternColor, 2.0, 12, 1.6);
      light.position.set(0.48, 1.35, 0.35);
      g.add(light);
      this._flickerLights.push({ light, baseIntensity: 2.0, phase: x });
    }

    this.regionGroup.add(g);
    this._addCircleCollider(x, z, 0.55);

    this._interactables.push({
      id: `npc_${id}`,
      type: 'npc',
      label,
      x,
      y,
      z,
      radius: 3.2,
      data: { npcId: id },
      mesh: g,
      collected: false,
    });
    return g;
  }

  _buildStele(id, label, x, z, loreIndex = 0) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);

    const stoneMat = new THREE.MeshStandardMaterial({
      map: this.textures.stone,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.14,
      roughness: 0.85,
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.5, 0.38), stoneMat);
    slab.position.y = 1.25;
    slab.castShadow = true;
    g.add(slab);

    const rune = new THREE.Mesh(
      new THREE.PlaneGeometry(0.55, 1.6),
      new THREE.MeshBasicMaterial({ color: 0x7ad7ff, transparent: true, opacity: 0.72 })
    );
    rune.position.set(0, 1.35, 0.21);
    g.add(rune);

    this.regionGroup.add(g);
    this._addBoxCollider(x, z, 1.2, 0.6);

    this._interactables.push({
      id: `stele_${id}`,
      type: 'stele',
      label,
      x,
      y,
      z,
      radius: 2.8,
      data: { loreIndex },
      mesh: g,
      collected: false,
    });
    return g;
  }

  _buildPickup(id, type, label, x, z, colorHex, data = {}) {
    const y = this.getGroundHeight(x, z) + 1.1;
    const g = new THREE.Group();
    g.position.set(x, y, z);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 1.4,
        roughness: 0.2,
        metalness: 0.5,
      })
    );
    g.add(core);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.52, 0.04, 8, 24),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.75 })
    );
    ring.rotation.x = Math.PI * 0.35;
    g.add(ring);

    this.regionGroup.add(g);

    const interactable = {
      id,
      type, // 'talisman' or 'relic'
      label,
      x,
      y: y - 1.1,
      z,
      radius: 2.2,
      data,
      mesh: g,
      collected: false,
    };
    this._interactables.push(interactable);
    this._pickupMeshes.push({ mesh: g, baseY: y, phase: x * 0.5 + z * 0.3, interactable });
    return g;
  }

  _buildForge(id, label, x, z, isMemoryForge = false) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);

    const stoneMat = new THREE.MeshStandardMaterial({ map: this.textures.stone, roughness: 0.88 });
    const metalMat = new THREE.MeshStandardMaterial({
      map: this.textures.obsidian,
      color: 0x30323c,
      roughness: 0.4,
      metalness: 0.75,
    });

    const hearth = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 1.8), stoneMat);
    hearth.position.set(0, 0.55, -0.6);
    hearth.castShadow = true;
    g.add(hearth);

    const coalColor = isMemoryForge ? 0xff3b52 : 0xff6b1c;
    const coals = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.18, 1.0),
      new THREE.MeshBasicMaterial({ color: coalColor })
    );
    coals.position.set(0, 1.15, -0.6);
    g.add(coals);

    const anvil = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.72, 0.52), metalMat);
    anvil.position.set(0, 0.36, 1.05);
    anvil.castShadow = true;
    g.add(anvil);

    const light = new THREE.PointLight(coalColor, 2.8, 16, 1.6);
    light.position.set(0, 1.8, -0.4);
    g.add(light);
    this._flickerLights.push({ light, baseIntensity: 2.8, phase: 1.7 });

    this.regionGroup.add(g);
    this._addBoxCollider(x, z - 0.6, 2.7, 1.9);

    this._interactables.push({
      id,
      type: 'forge',
      label,
      x,
      y,
      z: z + 0.8,
      radius: 3.4,
      data: { isMemoryForge },
      mesh: g,
      collected: false,
    });
    return g;
  }

  _buildSecretWall(secretId, x, z, rotY = 0, w = 5.4, h = 4.6) {
    const g = new THREE.Group();
    const y = this.getGroundHeight(x, z);
    g.position.set(x, y, z);
    g.rotation.y = rotY;

    const wallMat = new THREE.MeshStandardMaterial({
      map: this.textures.obsidian,
      color: 0x261f35,
      roughness: 0.45,
      metalness: 0.25,
    });
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1.1), wallMat);
    slab.position.y = h * 0.5;
    slab.castShadow = true;
    slab.receiveShadow = true;
    g.add(slab);

    // Glowing mystic crack lines hinting it is breakable
    const crackMat = new THREE.MeshBasicMaterial({ color: 0xa56eff });
    const crack1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 0.68, 1.16), crackMat);
    crack1.position.set(-0.4, h * 0.52, 0);
    crack1.rotation.z = 0.22;
    g.add(crack1);

    const crack2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, h * 0.45, 1.16), crackMat);
    crack2.position.set(0.6, h * 0.44, 0);
    crack2.rotation.z = -0.35;
    g.add(crack2);

    this.regionGroup.add(g);

    const cw = Math.abs(Math.cos(rotY)) * w + Math.abs(Math.sin(rotY)) * 1.2;
    const cd = Math.abs(Math.sin(rotY)) * w + Math.abs(Math.cos(rotY)) * 1.2;
    const collider = this._addBoxCollider(x, z, cw, cd);

    const interactable = {
      id: `secret_wall_${secretId}`,
      type: 'secret_wall',
      label: 'Cracked Obsidian Wall',
      x,
      y,
      z,
      radius: 3.4,
      data: { secretId },
      mesh: g,
      collected: false,
    };
    this._interactables.push(interactable);

    this._secretWalls.set(secretId, {
      secretId,
      group: g,
      collider,
      interactable,
      x,
      y,
      z,
      w,
      h,
      broken: false,
    });
    return g;
  }

  _buildBossArena(cx, cz, radius, bossId, bossKind, barrierColor = 0xff2a3c) {
    this.bossArena = { center: { x: cx, z: cz }, radius, bossId };
    const y = this.getGroundHeight(cx, cz);

    // Decorative circular arena floor rim
    const rim = new THREE.Mesh(
      new THREE.RingGeometry(radius - 0.55, radius + 0.15, 48),
      new THREE.MeshBasicMaterial({
        color: barrierColor,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    rim.rotation.x = -Math.PI / 2;
    rim.position.set(cx, y + 0.06, cz);
    this.regionGroup.add(rim);

    // Toggleable Boss Gate Barrier Group
    const barrier = new THREE.Group();
    barrier.position.set(cx, y, cz);
    barrier.visible = false;

    const pillarCount = 12;
    const pillarGeo = new THREE.CylinderGeometry(0.18, 0.24, 5.2, 6);
    const pillarMat = new THREE.MeshBasicMaterial({
      color: barrierColor,
      transparent: true,
      opacity: 0.72,
    });

    for (let i = 0; i < pillarCount; i++) {
      const a = (i / pillarCount) * Math.PI * 2;
      const p = new THREE.Mesh(pillarGeo, pillarMat);
      p.position.set(Math.cos(a) * radius, 2.6, Math.sin(a) * radius);
      barrier.add(p);
    }

    const energyRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.14, 8, 48),
      new THREE.MeshBasicMaterial({ color: barrierColor, transparent: true, opacity: 0.65 })
    );
    energyRing1.rotation.x = Math.PI / 2;
    energyRing1.position.y = 1.6;
    barrier.add(energyRing1);

    const energyRing2 = energyRing1.clone();
    energyRing2.position.y = 3.6;
    barrier.add(energyRing2);

    this.regionGroup.add(barrier);
    this._bossBarrierGroup = barrier;

    // Register Boss Enemy Spawn
    this._enemySpawns.push({
      kind: bossKind,
      x: cx + radius * 0.3,
      z: cz,
      isBoss: true,
      bossId,
    });
  }

  _buildParticles({
    count = 320,
    color = 0xffffff,
    size = 0.22,
    opacity = 0.75,
    vx = 0.4,
    vy = -1.2,
    vz = 0.2,
    swirl = 0.35,
    minY = 0.2,
    maxY = 18,
    spreadX = 76,
    spreadZ = 68,
    seed = 101,
  }) {
    const rand = mulberry32(seed);
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      positions[idx] = (rand() - 0.5) * spreadX;
      positions[idx + 1] = minY + rand() * (maxY - minY);
      positions[idx + 2] = (rand() - 0.5) * spreadZ;

      velocities[idx] = vx * (0.65 + rand() * 0.7);
      velocities[idx + 1] = vy * (0.7 + rand() * 0.6);
      velocities[idx + 2] = vz * (0.65 + rand() * 0.7);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setDrawRange(0, count);

    const mat = new THREE.PointsMaterial({
      color,
      size,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.regionGroup.add(points);

    this._particleSystems.push({
      points,
      velocities,
      swirl,
      minY,
      maxY,
      spreadX,
      spreadZ,
      maxCount: count,
    });
    return points;
  }

  _addRegionPortals(regionId) {
    if (regionId > 0) {
      const px = -56;
      const pz = 0;
      const py = this.getGroundHeight(px, pz);
      const mesh = this._buildTorii(px, pz, Math.PI / 2, 1.05, {
        portalGlowColor: 0x6cd8ff,
        collide: false,
      });
      this._interactables.push({
        id: `portal_prev_${regionId}`,
        type: 'portal_prev',
        label: `Travel West to ${REGION_NAMES[regionId - 1]}`,
        x: px,
        y: py,
        z: pz,
        radius: 3.8,
        data: { targetRegion: regionId - 1, entrySide: 'east' },
        mesh,
        collected: false,
      });
    }

    if (regionId < 8) {
      const px = 56;
      const pz = 0;
      const py = this.getGroundHeight(px, pz);
      const mesh = this._buildTorii(px, pz, Math.PI / 2, 1.05, {
        portalGlowColor: 0xffae42,
        collide: false,
      });
      this._interactables.push({
        id: `portal_next_${regionId}`,
        type: 'portal_next',
        label: `Travel East to ${REGION_NAMES[regionId + 1]}`,
        x: px,
        y: py,
        z: pz,
        radius: 3.8,
        data: { targetRegion: regionId + 1, entrySide: 'west' },
        mesh,
        collected: false,
      });
    }
  }

  // =========================================================================
  // REGION 0: THE ASHEN VILLAGE
  // =========================================================================
  _buildRegion0AshenVillage() {
    this._heightFn = (x, z) => {
      // Gentle village basin with depressed dark pond around (10, 0) and arched bridge across it
      const pondDist = Math.hypot((x - 10) / 9.5, z / 15.5);
      let h = Math.sin(x * 0.05) * 0.35 + Math.cos(z * 0.06) * 0.35;
      if (pondDist < 1.15) {
        const dip = (1 - smoothstep(0.45, 1.15, pondDist)) * 1.4;
        h -= dip;
      }
      // Wooden bridge deck across pond at x: 1..19, z: -3.2..3.2
      if (x >= 1 && x <= 19 && Math.abs(z) <= 3.3) {
        const u = (x - 1) / 18;
        const arch = Math.sin(u * Math.PI) * 1.15 + 0.15;
        return Math.max(h, arch);
      }
      return h;
    };

    this._buildSkyDome('#110d14', '#2a181d', '#5a2b22', { stars: true, starSeed: 10 });
    this._setupLighting({
      skyColor: 0x6e4740,
      groundColor: 0x1c1518,
      hemiIntensity: 0.72,
      dirColor: 0xffa875,
      dirIntensity: 1.35,
      dirPos: [30, 38, 18],
      fogColor: 0x201518,
      fogDensity: 0.012,
    });

    this._buildTerrain(this.textures.ashGround, 18, 16, { roughness: 0.94 });

    // Reflective dark village pond
    this._buildWaterPlane(10, -0.58, 0, 22, 32, 0x0c141c, 0x05090e, 0.9);

    // Wooden arched bridge over the pond
    const bridgeGroup = new THREE.Group();
    const plankMat = new THREE.MeshStandardMaterial({ map: this.textures.wood, roughness: 0.82 });
    const railMat = new THREE.MeshStandardMaterial({ map: this.textures.vermilion, roughness: 0.55 });
    for (let i = 0; i < 18; i++) {
      const bx = 1.5 + i;
      const by = this.getGroundHeight(bx, 0);
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.22, 6.2), plankMat);
      plank.position.set(bx, by - 0.1, 0);
      plank.receiveShadow = true;
      bridgeGroup.add(plank);
      if (i % 3 === 0) {
        for (const sz of [-3.0, 3.0]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.2, 0.24), railMat);
          post.position.set(bx, by + 0.55, sz);
          bridgeGroup.add(post);
        }
      }
    }
    this.regionGroup.add(bridgeGroup);

    // Giant leaning vermilion Torii gate
    this._buildTorii(-22, -2, 0.18, 1.55, { leanZ: -0.11 });

    // Charred Japanese Minka houses
    this._buildMinkaHouse(-34, -22, 0.15, { charred: true, w: 8, d: 6 });
    this._buildMinkaHouse(-18, -26, -0.1, { charred: true, w: 7.4, d: 5.5 });
    this._buildMinkaHouse(-32, 22, -0.2, { charred: true, w: 7.6, d: 5.6, litWindows: false });
    this._buildMinkaHouse(30, -24, 0.12, { charred: true, w: 8.2, d: 5.8 });
    this._buildMinkaHouse(34, 24, -0.18, { charred: true, w: 7.5, d: 5.5 });

    // Glowing ember braziers
    this._buildBrazier(-30, -6, 0xff621e, true);
    this._buildBrazier(-12, 6, 0xff6a1f, true);
    this._buildBrazier(24, -7, 0xff5a1a, true);
    this._buildBrazier(42, 6, 0xff6a1f, false);

    // Hokora Shrine
    this._buildHokora(-38, -8, 0);

    // Hotaru's cold-blue lantern area
    this._buildStoneLantern(-28, 12, 1.1, 0x5fd8ff, true);
    this._buildNPC('hotaru', 'Hotaru — Keeper of Blue Flame', -25, 12, 0x1d2638, 0x4ca8d8, 0x62dcff);

    // Secret Chamber behind breakable cracked obsidian wall (secretId: 0) at North-East
    this._buildSecretWall(0, 12, -34, 0, 5.6, 4.6);
    const chamberWallMat = new THREE.MeshStandardMaterial({ map: this.textures.stone, roughness: 0.9 });
    for (const [wx, wz, ww, wd] of [[7, -41, 1.4, 14], [17, -41, 1.4, 14], [12, -48, 11.4, 1.4]]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ww, 5, wd), chamberWallMat);
      m.position.set(wx, this.getGroundHeight(wx, wz) + 2.5, wz);
      this.regionGroup.add(m);
      this._addBoxCollider(wx, wz, ww, wd);
    }
    this._buildPickup('relic_ashen_secret', 'relic', 'Ember-Heart Magatama', 12, -42, 0xff9d3c, { relicId: 0 });

    // Lore Stele & Talisman
    this._buildStele('ashen_0', 'Charred Village Stele', -8, -14, 0);
    this._buildPickup('talisman_ashen_0', 'talisman', 'Talisman of Soot', 28, 12, 0xffaa44, { talismanId: 0 });

    // Drifting ash & warm ember particles
    this._buildParticles({ count: 280, color: 0xbcb6ba, size: 0.18, vy: -0.65, vx: 0.9, swirl: 0.45, seed: 100 });
    this._buildParticles({ count: 140, color: 0xff6e24, size: 0.22, vy: 0.9, vx: 0.5, swirl: 0.55, seed: 101 });

    // Enemy spawns
    this._enemySpawns.push(
      { kind: 'ash_ronin', x: -6, z: 10, isBoss: false, bossId: null },
      { kind: 'ash_ronin', x: 26, z: -4, isBoss: false, bossId: null },
      { kind: 'ash_archer', x: 34, z: 10, isBoss: false, bossId: null },
      { kind: 'ash_brute', x: 44, z: -6, isBoss: false, bossId: null }
    );

    this._spawns.start = { x: -44, y: 0, z: 0, yaw: Math.PI / 2 };
  }

  // =========================================================================
  // REGION 1: CRIMSON BAMBOO EXPANSE
  // =========================================================================
  _buildRegion1CrimsonBamboo() {
    this._heightFn = (x, z) => {
      // Flat walled courtyard on East (x: 24..52, z: -18..18), gentle mossy hills elsewhere
      if (x >= 20 && x <= 55 && Math.abs(z) <= 21) {
        return 0.2;
      }
      return Math.sin(x * 0.06) * 0.45 + Math.cos(z * 0.07) * 0.4;
    };

    this._buildSkyDome('#140c12', '#33141c', '#63262e');
    this._setupLighting({
      skyColor: 0x7c4854,
      groundColor: 0x1e241b,
      hemiIntensity: 0.78,
      dirColor: 0xffb2a6,
      dirIntensity: 1.3,
      dirPos: [-24, 42, 26],
      fogColor: 0x26151c,
      fogDensity: 0.014,
    });

    this._buildTerrain(this.textures.cobble, 16, 14, { color: 0x707b64, roughness: 0.9 });

    // Mossy stone path from West to East courtyard
    const pathMat = new THREE.MeshStandardMaterial({ map: this.textures.cobble, roughness: 0.85 });
    for (let x = -52; x <= 22; x += 4.5) {
      const pz = Math.sin(x * 0.09) * 5.0;
      const slab = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.14, 8), pathMat);
      slab.position.set(x, this.getGroundHeight(x, pz) + 0.05, pz);
      slab.receiveShadow = true;
      this.regionGroup.add(slab);
    }

    // Dense InstancedMesh grove of 240 tall swaying crimson & emerald bamboo stalks
    const rand = mulberry32(1111);
    const bambooCount = 240;
    const stalkGeo = new THREE.CylinderGeometry(0.14, 0.21, 13.5, 7);
    stalkGeo.translate(0, 6.75, 0);
    const stalkMat = new THREE.MeshStandardMaterial({
      map: this.textures.bamboo,
      roughness: 0.62,
      metalness: 0.05,
    });
    const bambooMesh = new THREE.InstancedMesh(stalkGeo, stalkMat, bambooCount);
    bambooMesh.castShadow = true;
    bambooMesh.receiveShadow = true;

    const baseMatrices = [];
    const phases = new Float32Array(bambooCount);
    const color = new THREE.Color();
    let placed = 0;
    let tries = 0;

    while (placed < bambooCount && tries < 2000) {
      tries++;
      const bx = (rand() - 0.5) * 116;
      const bz = (rand() - 0.5) * 96;
      // Keep main path, Tadashi camp (-18, -14), and Boss Arena (x: 20..56, z: -22..22) clear
      if (bx > 18 && bx < 57 && Math.abs(bz) < 23) continue;
      if (Math.abs(bz - Math.sin(bx * 0.09) * 5.0) < 5.2 && bx < 24) continue;
      if (Math.hypot(bx + 18, bz + 14) < 8.5) continue;
      if (Math.hypot(bx + 42, bz - 10) < 7) continue;

      const by = this.getGroundHeight(bx, bz);
      const sx = 0.8 + rand() * 0.65;
      const sy = 0.85 + rand() * 0.55;
      const m = new THREE.Matrix4();
      m.compose(
        new THREE.Vector3(bx, by - 0.2, bz),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * Math.PI * 2, 0)),
        new THREE.Vector3(sx, sy, sx)
      );
      bambooMesh.setMatrixAt(placed, m);
      baseMatrices.push(m);
      phases[placed] = rand() * Math.PI * 2;

      // Alternate crimson-lacquered & deep emerald bamboo hues
      if (rand() > 0.42) color.setHex(0xb82b34).offsetHSL(0, 0, (rand() - 0.5) * 0.1);
      else color.setHex(0x3a6e47).offsetHSL(0, 0, (rand() - 0.5) * 0.1);
      bambooMesh.setColorAt(placed, color);
      placed++;
    }
    bambooMesh.count = placed;
    bambooMesh.instanceMatrix.needsUpdate = true;
    if (bambooMesh.instanceColor) bambooMesh.instanceColor.needsUpdate = true;
    this.regionGroup.add(bambooMesh);

    this._swayInstanced.push({
      mesh: bambooMesh,
      baseMatrices,
      phases,
      swayAmp: 0.048,
      maxCount: placed,
    });

    // Tadashi's rain-swept campfire & wooden shelter
    const shelter = new THREE.Group();
    const sy = this.getGroundHeight(-18, -14);
    shelter.position.set(-18, sy, -14);
    const woodMat = new THREE.MeshStandardMaterial({ map: this.textures.wood, roughness: 0.86 });
    const roof = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.26, 4.4), woodMat);
    roof.position.set(0, 3.2, 0);
    roof.rotation.x = 0.18;
    roof.castShadow = true;
    shelter.add(roof);
    for (const [px, pz] of [[-2.3, -1.8], [2.3, -1.8], [-2.3, 1.8], [2.3, 1.8]]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 3.2, 6), woodMat);
      post.position.set(px, 1.6, pz);
      shelter.add(post);
    }
    this.regionGroup.add(shelter);
    this._buildBrazier(-14.5, -12, 0xff7626, true, 0.85);
    this._buildNPC('tadashi', 'Tadashi — Wandering Ronin', -17.5, -13.5, 0x3b2c25, 0x992828);

    // Walled Courtyard Boss Arena #1 (Oni-Kabuto Warden) at East side (x: 24..52, z: -18..18)
    const wallMat = new THREE.MeshStandardMaterial({
      map: this.textures.stone,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.12,
      roughness: 0.86,
    });
    const courtyardWalls = [
      [38, -19, 30, 1.4],
      [38, 19, 30, 1.4],
      [23, -12, 1.4, 13],
      [23, 12, 1.4, 13],
      [53, -12, 1.4, 13],
      [53, 12, 1.4, 13],
    ];
    for (const [wx, wz, ww, wd] of courtyardWalls) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ww, 4.2, wd), wallMat);
      m.position.set(wx, 2.1, wz);
      m.castShadow = true;
      m.receiveShadow = true;
      this.regionGroup.add(m);
      this._addBoxCollider(wx, wz, ww, wd);
    }
    this._buildBrazier(26, -14, 0xff4c24, true);
    this._buildBrazier(26, 14, 0xff4c24, false);
    this._buildBrazier(50, -14, 0xff4c24, false);
    this._buildBrazier(50, 14, 0xff4c24, false);
    this._buildBossArena(38, 0, 16, 0, 'oni_kabuto_warden', 0xff3b2f);

    // Hokora, Stele, Talisman
    this._buildHokora(-42, 10, 1);
    this._buildStele('bamboo_1', 'Blade-Master Stele', -2, 14, 1);
    this._buildPickup('talisman_bamboo_1', 'talisman', 'Crimson Leaf Talisman', 6, -24, 0xff4d6a, { talismanId: 1 });

    // Falling scarlet leaves + rain streaks
    this._buildParticles({ count: 240, color: 0xe63946, size: 0.28, vy: -1.4, vx: 1.4, swirl: 0.9, seed: 201 });
    this._buildParticles({ count: 260, color: 0x99b8d4, size: 0.12, vy: -11.5, vx: -1.2, swirl: 0.05, opacity: 0.45, seed: 202 });

    this._enemySpawns.push(
      { kind: 'bamboo_stalker', x: -24, z: 6, isBoss: false, bossId: null },
      { kind: 'bamboo_stalker', x: -4, z: -6, isBoss: false, bossId: null },
      { kind: 'crimson_archer', x: 10, z: 8, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 2: THE SUNKEN SHRINE
  // =========================================================================
  _buildRegion2SunkenShrine() {
    this._heightFn = (x, z) => {
      // Elevated central walkway (z: -4.2..4.2), central shrine island (-10..10, -12..12), and eastern boss sanctuary (x: 22..52)
      const inMainWalkway = Math.abs(z) <= 4.2;
      const inCenterShrine = Math.hypot(x + 6, z) <= 13.5;
      const inBossPlatform = Math.hypot(x - 36, z) <= 17.5;
      const inWestLanding = x <= -44 && Math.abs(z) <= 14;
      const inEastLanding = x >= 48 && Math.abs(z) <= 10;

      if (inCenterShrine) return 1.1;
      if (inBossPlatform) return 0.9;
      if (inMainWalkway || inWestLanding || inEastLanding) return 0.55;
      return -0.75; // Flooded turquoise-indigo basin floor
    };

    this._buildSkyDome('#081224', '#132a46', '#1e5068', { stars: true, starSeed: 22 });
    this._setupLighting({
      skyColor: 0x4ea6c8,
      groundColor: 0x102438,
      hemiIntensity: 0.8,
      dirColor: 0xaef0ff,
      dirIntensity: 1.25,
      dirPos: [18, 44, -22],
      fogColor: 0x122c3f,
      fogDensity: 0.013,
    });

    this._buildTerrain(this.textures.stone, 18, 16, {
      color: 0x7c95a6,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.14,
    });

    // Flooded reflective turquoise-indigo temple basin
    this._buildWaterPlane(0, 0.05, 0, 140, 120, 0x14536e, 0x082a3d, 0.84);

    // Miko Ren's open-air wooden shrine pavilion + cracked Solar Bell monument at (-6, 0)
    const pav = new THREE.Group();
    const py = this.getGroundHeight(-6, 0);
    pav.position.set(-6, py, 0);

    const floorDeck = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 10.2, 0.5, 8),
      new THREE.MeshStandardMaterial({ map: this.textures.tatami, roughness: 0.85 })
    );
    floorDeck.position.y = 0.25;
    floorDeck.receiveShadow = true;
    pav.add(floorDeck);

    const pillarMat = new THREE.MeshStandardMaterial({ map: this.textures.vermilion, roughness: 0.45 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 5.4, 8), pillarMat);
      p.position.set(Math.cos(a) * 7.2, 2.9, Math.sin(a) * 7.2);
      p.castShadow = true;
      pav.add(p);
      this._addCircleCollider(-6 + Math.cos(a) * 7.2, Math.sin(a) * 7.2, 0.45);
    }

    const pavRoof = new THREE.Mesh(
      new THREE.ConeGeometry(10.8, 3.2, 8),
      new THREE.MeshStandardMaterial({ map: this.textures.woodDark, roughness: 0.78 })
    );
    pavRoof.position.y = 7.1;
    pavRoof.castShadow = true;
    pav.add(pavRoof);

    // Cracked Solar Bell monument suspended in the center
    const bell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.35, 2.2, 14),
      new THREE.MeshStandardMaterial({
        map: this.textures.goldFiligree,
        color: 0xc2a25a,
        roughness: 0.35,
        metalness: 0.72,
      })
    );
    bell.position.set(0, 3.3, -2.2);
    pav.add(bell);
    this.regionGroup.add(pav);

    this._buildNPC('ren', 'Miko Ren — Shrine Maiden', -6, 3.2, 0xf2eee8, 0xb82424, 0x76e8ff);

    // Towering weathered stone lanterns (toro) lining the flooded walkways
    const lanternSpots = [
      [-34, -5.2], [-34, 5.2], [-20, -5.2], [-20, 5.2],
      [14, -5.2], [14, 5.2], [24, -15], [24, 15],
    ];
    lanternSpots.forEach(([lx, lz], idx) => {
      this._buildStoneLantern(lx, lz, 1.35, 0x6ce8ff, idx % 3 === 0);
    });

    // Boss Arena #2 (Kitsune-no-Kage)
    this._buildBossArena(36, 0, 15.5, 1, 'kitsune_no_kage', 0x52d4ff);

    // Hokora, Stele, Relic
    this._buildHokora(-46, -8, 2);
    this._buildStele('shrine_2', 'Sunken Bell Inscription', -6, -8.5, 2);
    this._buildPickup('relic_shrine_2', 'relic', 'Tide-Mirror Relic', -6, 9.2, 0x58e0ff, { relicId: 1 });

    // Mist & water shimmer motes
    this._buildParticles({ count: 260, color: 0x8be9ff, size: 0.32, vy: 0.25, vx: 0.45, swirl: 0.5, opacity: 0.45, maxY: 8, seed: 301 });

    this._enemySpawns.push(
      { kind: 'shrine_wraith', x: -24, z: 0, isBoss: false, bossId: null },
      { kind: 'shrine_wraith', x: 14, z: 0, isBoss: false, bossId: null },
      { kind: 'kitsune_acolyte', x: 18, z: -3, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 3: THE SHATTERED SHOGUNATE
  // =========================================================================
  _buildRegion3ShatteredShogunate() {
    this._heightFn = (x, z) => {
      // Multi-tier stone castle courtyard stepping up from West to East
      const tier1 = smoothstep(-28, -22, x) * 1.1;
      const tier2 = smoothstep(10, 16, x) * 1.2;
      return tier1 + tier2;
    };

    this._buildSkyDome('#121118', '#2a2029', '#5e2e2a');
    this._setupLighting({
      skyColor: 0x7b6370,
      groundColor: 0x221d24,
      hemiIntensity: 0.72,
      dirColor: 0xffc09c,
      dirIntensity: 1.45,
      dirPos: [36, 48, 24],
      fogColor: 0x221c24,
      fogDensity: 0.011,
    });

    this._buildTerrain(this.textures.stone, 20, 18, {
      color: 0x8e8c94,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.16,
    });

    const castleMat = new THREE.MeshStandardMaterial({
      map: this.textures.stone,
      bumpMap: this.textures.stoneBump,
      bumpScale: 0.15,
      roughness: 0.88,
    });
    const roofMat = new THREE.MeshStandardMaterial({
      map: this.textures.woodDark,
      color: 0x252630,
      roughness: 0.75,
    });

    // Ruined dark-stone castle ramparts along North and South borders
    for (const sz of [-36, 36]) {
      for (let x = -46; x <= 46; x += 18) {
        const wallH = 6.2 + ((x * 7) % 3);
        const rampart = new THREE.Mesh(new THREE.BoxGeometry(15, wallH, 3.2), castleMat);
        rampart.position.set(x, this.getGroundHeight(x, sz) + wallH * 0.5, sz);
        rampart.castShadow = true;
        rampart.receiveShadow = true;
        this.regionGroup.add(rampart);
        this._addBoxCollider(x, sz, 15, 3.2);
      }
    }

    // Broken Castle Keep (Tenshu) monumental silhouette in the northern vista
    const keep = new THREE.Group();
    keep.position.set(4, this.getGroundHeight(4, -46), -46);
    const keepTiers = [
      { w: 22, h: 7, d: 14, y: 3.5 },
      { w: 16, h: 6, d: 11, y: 10 },
      { w: 10, h: 5, d: 8, y: 15.5 },
    ];
    for (const t of keepTiers) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), castleMat);
      box.position.y = t.y;
      keep.add(box);
      const eave = new THREE.Mesh(new THREE.BoxGeometry(t.w + 3.4, 0.7, t.d + 3.4), roofMat);
      eave.position.y = t.y + t.h * 0.5;
      keep.add(eave);
    }
    this.regionGroup.add(keep);

    // Katana Forge anvil with glowing coals
    this._buildForge('forge_shogunate', 'Imperial Katana Forge', -12, -16, false);

    // Fluttering crimson clan banners
    const bannerSpots = [
      [-32, -10], [-32, 10], [-8, -12], [-8, 12], [18, -14], [18, 14],
    ];
    for (const [bx, bz] of bannerSpots) {
      this._buildBanner(bx, bz, bz > 0 ? Math.PI : 0, 0xa81c22, 5.8);
    }

    // Secret Armory behind breakable cracked obsidian wall (secretId: 1) at South courtyard
    this._buildSecretWall(1, -12, 28, Math.PI, 5.6, 4.6);
    this._buildPickup('relic_shogunate_secret', 'relic', 'Shogunate War-Seal', -12, 34, 0xffc84a, { relicId: 2 });

    // Boss Arena #3 (Iron Shogunate Karakuri)
    this._buildBrazier(24, -14, 0xff621e, true);
    this._buildBrazier(24, 14, 0xff621e, true);
    this._buildBossArena(36, 0, 16, 2, 'iron_shogunate_karakuri', 0xff7824);

    // Hokora, Stele, Talisman
    this._buildHokora(-42, -12, 3);
    this._buildStele('shogunate_3', 'Fallen Clan Decree', 2, 16, 3);
    this._buildPickup('talisman_shogunate_3', 'talisman', 'Iron Will Talisman', -26, 20, 0xff8c42, { talismanId: 2 });

    // Castle ash & ember particles
    this._buildParticles({ count: 220, color: 0xff7a33, size: 0.2, vy: 0.7, vx: 0.8, swirl: 0.4, seed: 401 });

    this._enemySpawns.push(
      { kind: 'samurai_guard', x: -18, z: 4, isBoss: false, bossId: null },
      { kind: 'samurai_guard', x: -2, z: -6, isBoss: false, bossId: null },
      { kind: 'karakuri_scout', x: 10, z: 8, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 4: THE SNOWBOUND PASS
  // =========================================================================
  _buildRegion4SnowboundPass() {
    this._heightFn = (x, z) => {
      // Undulating snow-covered mountain ridge, flatter in Boss Arena at (36, 0)
      const distBoss = Math.hypot(x - 36, z);
      const ridge =
        Math.sin(x * 0.055) * 1.15 +
        Math.cos(z * 0.065) * 0.95 +
        Math.max(0, Math.abs(z) - 24) * 0.14;
      const bossBlend = smoothstep(14, 22, distBoss);
      return ridge * bossBlend + 0.8 * (1 - bossBlend);
    };

    this._buildSkyDome('#142034', '#314764', '#7a94b0');
    this._setupLighting({
      skyColor: 0xb8d4f2,
      groundColor: 0x3b4d63,
      hemiIntensity: 0.92,
      dirColor: 0xe6f2ff,
      dirIntensity: 1.45,
      dirPos: [-28, 46, 30],
      fogColor: 0x627c98,
      fogDensity: 0.013,
    });

    this._buildTerrain(this.textures.snow, 18, 16, { roughness: 0.82 });

    // Frozen Torii arch welcoming travelers onto the pass
    this._buildTorii(-26, 0, Math.PI / 2, 1.35, { frozen: true });

    // Instanced snow-laden cedar/pine trees (100 trees, 2 instanced meshes: trunks + snow canopies)
    const rand = mulberry32(4444);
    const treeCount = 100;
    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.38, 3.2, 6);
    trunkGeo.translate(0, 1.6, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ map: this.textures.woodDark, roughness: 0.9 });

    const canopyGeo = new THREE.ConeGeometry(2.1, 6.2, 7);
    canopyGeo.translate(0, 5.2, 0);
    const canopyMat = new THREE.MeshStandardMaterial({
      map: this.textures.snow,
      color: 0xc2d8d6,
      roughness: 0.78,
    });

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
    canopies.castShadow = true;
    canopies.receiveShadow = true;

    let placed = 0;
    let tries = 0;
    while (placed < treeCount && tries < 1500) {
      tries++;
      const tx = (rand() - 0.5) * 116;
      const tz = (rand() - 0.5) * 94;
      if (Math.abs(tz) < 7.5) continue; // Keep central mountain pass clear
      if (Math.hypot(tx - 36, tz) < 20) continue; // Keep boss arena clear
      if (Math.hypot(tx + 12, tz + 18) < 9) continue; // Keep hermit hut clear

      const ty = this.getGroundHeight(tx, tz);
      const sc = 0.8 + rand() * 0.75;
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(tx, ty - 0.2, tz),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rand() * Math.PI * 2, 0)),
        new THREE.Vector3(sc, sc, sc)
      );
      trunks.setMatrixAt(placed, m);
      canopies.setMatrixAt(placed, m);
      placed++;
    }
    trunks.count = placed;
    canopies.count = placed;
    trunks.instanceMatrix.needsUpdate = true;
    canopies.instanceMatrix.needsUpdate = true;
    this.regionGroup.add(trunks, canopies);
    this._foliageInstanced.push({ mesh: trunks, maxCount: placed }, { mesh: canopies, maxCount: placed });

    // Wind-carved rock cliffs lining the northern and southern pass walls
    const cliffMat = new THREE.MeshStandardMaterial({
      map: this.textures.stone,
      color: 0x627080,
      roughness: 0.92,
    });
    for (const sz of [-44, 44]) {
      for (let x = -48; x <= 48; x += 16) {
        const cliff = new THREE.Mesh(new THREE.DodecahedronGeometry(6.5, 1), cliffMat);
        cliff.scale.set(1.5, 1.35, 0.9);
        cliff.position.set(x, this.getGroundHeight(x, sz) + 3.2, sz);
        this.regionGroup.add(cliff);
        this._addCircleCollider(x, sz, 6.2);
      }
    }

    // Mountain Hermit's lantern hut & wooden origami crane shrine
    this._buildMinkaHouse(-12, -20, 0.25, { w: 6.2, d: 4.8, snowRoof: true, litWindows: true });
    this._buildStoneLantern(-6, -15, 1.1, 0xffd27a, true);
    this._buildNPC('hermit', 'Mountain Hermit', -9.5, -14.5, 0x4b535e, 0xd8e2ec, 0xffcb74);

    // Origami crane monument
    const crane = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshStandardMaterial({ color: 0xf7f2e8, roughness: 0.45 })
    );
    crane.scale.set(1.5, 0.7, 0.8);
    crane.position.set(-4, this.getGroundHeight(-4, -15) + 1.8, -15);
    this.regionGroup.add(crane);
    this._floatingProps.push({ mesh: crane, baseY: crane.position.y, amp: 0.16, speed: 2.0, phase: 0.5, rotSpeed: 0.6 });

    // Boss Arena #4 (Yuki-no-Kenshi)
    this._buildBossArena(36, 0, 15.5, 3, 'yuki_no_kenshi', 0x99e2ff);

    // Hokora, Stele, Talisman
    this._buildHokora(-42, 12, 4);
    this._buildStele('snow_4', 'Frost-Bitten Vow', 8, 16, 4);
    this._buildPickup('talisman_snow_4', 'talisman', 'Crane Feather Talisman', 2, -24, 0xb8f0ff, { talismanId: 3 });

    // Swirling snowfall particles
    this._buildParticles({ count: 380, color: 0xf0f7ff, size: 0.22, vy: -2.6, vx: 2.8, vz: 0.8, swirl: 1.2, opacity: 0.82, seed: 501 });

    this._enemySpawns.push(
      { kind: 'frost_ronin', x: -12, z: 4, isBoss: false, bossId: null },
      { kind: 'frost_ronin', x: 8, z: -4, isBoss: false, bossId: null },
      { kind: 'snow_archer', x: 16, z: 10, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 5: THOUSAND LANTERN CITY
  // =========================================================================
  _buildRegion5ThousandLanternCity() {
    this._heightFn = (x, z) => {
      // Dark canal running North-South at x: -8..+8 with arched wooden bridge at z: -4.2..+4.2
      if (x >= -9 && x <= 9 && Math.abs(z) <= 4.3) {
        const u = (x + 9) / 18;
        return Math.sin(u * Math.PI) * 1.85 + 0.25;
      }
      if (Math.abs(x) < 8.5) {
        return -1.35; // Canal bed
      }
      return 0.25; // Raised timber/cobble town streets & eastern plaza
    };

    this._buildSkyDome('#080814', '#16142a', '#352236', { stars: true, starSeed: 55 });
    this._setupLighting({
      skyColor: 0x423862,
      groundColor: 0x1a141c,
      hemiIntensity: 0.68,
      dirColor: 0xffc88a,
      dirIntensity: 1.15,
      dirPos: [20, 40, -28],
      fogColor: 0x141222,
      fogDensity: 0.013,
    });

    this._buildTerrain(this.textures.cobble, 20, 18, { color: 0x5c5864, roughness: 0.86 });

    // Night canal water
    this._buildWaterPlane(0, -0.45, 0, 18, 120, 0x0c1628, 0x0a0d1c, 0.9);

    // Arched wooden canal bridge
    const bridgeMat = new THREE.MeshStandardMaterial({ map: this.textures.wood, roughness: 0.78 });
    const redMat = new THREE.MeshStandardMaterial({ map: this.textures.vermilion, roughness: 0.45 });
    for (let i = 0; i < 18; i++) {
      const bx = -8.5 + i;
      const by = this.getGroundHeight(bx, 0);
      const step = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 8.2), bridgeMat);
      step.position.set(bx, by - 0.1, 0);
      step.receiveShadow = true;
      this.regionGroup.add(step);
      if (i % 3 === 0) {
        for (const sz of [-3.9, 3.9]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.35, 0.24), redMat);
          post.position.set(bx, by + 0.6, sz);
          this.regionGroup.add(post);
        }
      }
    }

    // Elevated dark-timber Machiya town houses flanking the canal & streets
    const machiyaSpots = [
      [-34, -22, 0], [-20, -22, 0], [-34, 22, Math.PI], [-20, 22, Math.PI],
      [18, -26, 0], [18, 26, Math.PI],
    ];
    for (const [mx, mz, rot] of machiyaSpots) {
      this._buildMinkaHouse(mx, mz, rot, { w: 10.5, d: 7.2, h: 4.8, litWindows: true });
      // Fluttering noren shop curtains in front
      const nz = mz + (mz < 0 ? 4.2 : -4.2);
      this._buildBanner(mx - 1.5, nz, rot, 0x263868, 3.4);
      this._buildBanner(mx + 1.5, nz, rot, 0x8c2424, 3.4);
    }

    // Instanced glowing warm-amber paper lanterns strung on cables across the town
    const lanternCount = 64;
    const lanternGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.82, 10);
    const lanternMat = new THREE.MeshStandardMaterial({
      map: this.textures.paperLantern,
      color: 0xffd288,
      emissive: 0xff9a2e,
      emissiveIntensity: 1.35,
      roughness: 0.5,
    });
    const lanterns = new THREE.InstancedMesh(lanternGeo, lanternMat, lanternCount);
    const cableMat = new THREE.LineBasicMaterial({ color: 0x241d26 });

    let idx = 0;
    const rows = [-14, -7, 7, 14];
    for (const rz of rows) {
      const pts = [];
      for (let i = 0; i < 16 && idx < lanternCount; i++) {
        const lx = -42 + i * 5.2;
        const sag = Math.sin((i / 15) * Math.PI) * 1.4;
        const ly = 6.8 - sag;
        pts.push(new THREE.Vector3(lx, ly + 0.45, rz));
        const m = new THREE.Matrix4().makeTranslation(lx, ly, rz);
        lanterns.setMatrixAt(idx++, m);
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      this.regionGroup.add(new THREE.Line(lineGeo, cableMat));
    }
    lanterns.instanceMatrix.needsUpdate = true;
    this.regionGroup.add(lanterns);
    this._foliageInstanced.push({ mesh: lanterns, maxCount: idx });

    // Key warm point lights + swinging hero lanterns near the bridge
    for (const [lx, lz] of [[-26, 0], [0, -5], [0, 5], [22, 0]]) {
      const light = new THREE.PointLight(0xffa43c, 2.8, 22, 1.5);
      light.position.set(lx, 5.8, lz);
      this.regionGroup.add(light);
      this._flickerLights.push({ light, baseIntensity: 2.8, phase: lx * 0.2 + lz });

      const heroLantern = new THREE.Mesh(lanternGeo, lanternMat);
      heroLantern.position.set(lx, 5.2, lz);
      this.regionGroup.add(heroLantern);
      this._animatedLanterns.push({ mesh: heroLantern, phase: lx * 0.3 + lz });
    }

    // Boss Arena #5 (Lord Akatsuki) in the grand Eastern plaza
    this._buildBossArena(36, 0, 15.5, 4, 'lord_akatsuki', 0xff9f2e);

    // Hokora, NPC, Stele, Talisman
    this._buildHokora(-44, -10, 5);
    this._buildNPC('lantern_keeper', 'Lantern Keeper', -24, -11, 0x261d34, 0xd89b3c, 0xffb84c);
    this._buildStele('lantern_5', 'Festival of Thousand Lights', -16, 12, 5);
    this._buildPickup('talisman_lantern_5', 'talisman', 'Amber Glow Talisman', 14, -16, 0xffbe4a, { talismanId: 4 });

    // Floating warm lantern sparks / fireflies
    this._buildParticles({ count: 220, color: 0xffc663, size: 0.22, vy: 0.55, vx: 0.3, swirl: 0.65, maxY: 14, seed: 601 });

    this._enemySpawns.push(
      { kind: 'night_shinobi', x: -20, z: 4, isBoss: false, bossId: null },
      { kind: 'night_shinobi', x: 14, z: -4, isBoss: false, bossId: null },
      { kind: 'lantern_assassin', x: 18, z: 8, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 6: BLOOD-MOON BATTLEFIELD
  // =========================================================================
  _buildRegion6BloodMoonBattlefield() {
    this._heightFn = (x, z) => {
      // Scarred ravine running at x: 14..26 with Tadashi's Last Stand wooden bridge at z: -4..4
      if (x >= 12 && x <= 28 && Math.abs(z) <= 4.2) {
        const u = (x - 12) / 16;
        return Math.sin(u * Math.PI) * 0.9 + 0.25;
      }
      const ravine = Math.exp(-Math.pow((x - 20) / 5.5, 2)) * 2.2;
      return Math.sin(x * 0.05) * 0.55 + Math.cos(z * 0.06) * 0.45 - ravine;
    };

    this._buildSkyDome('#140408', '#3c0b14', '#7a161e', { stars: true, starSeed: 66 });
    this._setupLighting({
      skyColor: 0x9c2c38,
      groundColor: 0x220c10,
      hemiIntensity: 0.72,
      dirColor: 0xff5a5a,
      dirIntensity: 1.5,
      dirPos: [45, 36, -40],
      fogColor: 0x2b0a10,
      fogDensity: 0.013,
    });

    this._buildTerrain(this.textures.bloodGround, 18, 16, { roughness: 0.92 });

    // Enormous glowing crimson Blood-Moon orb in the sky
    const moonGroup = new THREE.Group();
    moonGroup.position.set(62, 46, -98);
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(22, 24, 18),
      new THREE.MeshBasicMaterial({ color: 0xd91c2b, fog: false })
    );
    moonGroup.add(moon);
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(22.5, 32, 36),
      new THREE.MeshBasicMaterial({
        color: 0xff3b3b,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        fog: false,
      })
    );
    halo.lookAt(0, 0, 0);
    moonGroup.add(halo);
    this.regionGroup.add(moonGroup);
    this._celestialProps.push({ mesh: halo, pulseScale: 0.04 });

    // 200 instanced planted katana blades sticking out of the scarred battlefield
    const rand = mulberry32(6666);
    const bladeCount = 200;
    const bladeGeo = new THREE.BoxGeometry(0.08, 2.2, 0.16);
    bladeGeo.translate(0, 1.1, 0);
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xc8ccd6,
      roughness: 0.28,
      metalness: 0.88,
    });
    const blades = new THREE.InstancedMesh(bladeGeo, bladeMat, bladeCount);
    blades.castShadow = true;

    let placed = 0;
    let tries = 0;
    while (placed < bladeCount && tries < 1800) {
      tries++;
      const kx = (rand() - 0.5) * 110;
      const kz = (rand() - 0.5) * 90;
      if (Math.abs(kz) < 5.5) continue;
      if (Math.abs(kx - 20) < 9) continue;
      if (Math.hypot(kx + 22, kz + 14) < 7) continue;

      const ky = this.getGroundHeight(kx, kz);
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(kx, ky - 0.2, kz),
        new THREE.Quaternion().setFromEuler(
          new THREE.Euler((rand() - 0.5) * 0.55, rand() * Math.PI * 2, (rand() - 0.5) * 0.55)
        ),
        new THREE.Vector3(1, 0.75 + rand() * 0.6, 1)
      );
      blades.setMatrixAt(placed++, m);
    }
    blades.count = placed;
    blades.instanceMatrix.needsUpdate = true;
    this.regionGroup.add(blades);
    this._foliageInstanced.push({ mesh: blades, maxCount: placed });

    // Wooden bridge for Tadashi's Last Stand across the blood-stained ravine
    const woodMat = new THREE.MeshStandardMaterial({ map: this.textures.woodDark, roughness: 0.86 });
    for (let i = 0; i < 16; i++) {
      const bx = 12.5 + i;
      const by = this.getGroundHeight(bx, 0);
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.22, 7.6), woodMat);
      plank.position.set(bx, by - 0.1, 0);
      plank.receiveShadow = true;
      this.regionGroup.add(plank);
    }
    this._buildWaterPlane(20, -1.6, 0, 12, 110, 0x4a0b12, 0x260509, 0.88);

    // Tattered war banners
    for (const [bx, bz] of [[-32, -12], [-10, 12], [6, -10], [34, 10], [42, -12]]) {
      this._buildBanner(bx, bz, bz > 0 ? Math.PI : 0, 0x7d1016, 6.2);
    }

    // Memory Forge
    this._buildForge('forge_memory', 'Memory Forge of the Fallen', -22, -14, true);

    // Hokora, Tadashi's Echo NPC, Stele, Relic
    this._buildHokora(-42, 10, 6);
    this._buildNPC('tadashi_echo', 'Tadashi — Last Stand', 20, 0, 0x401c1c, 0xd83232, 0xff4c54);
    this._buildStele('blood_6', 'Oath of the Blood-Moon', -4, -14, 6);
    this._buildPickup('relic_blood_6', 'relic', 'Scarlet Blade Fragment', 40, 18, 0xff3b4e, { relicId: 3 });

    // Drifting crimson embers
    this._buildParticles({ count: 300, color: 0xff3840, size: 0.24, vy: 1.1, vx: 1.2, swirl: 0.7, seed: 701 });

    this._enemySpawns.push(
      { kind: 'blood_samurai', x: -12, z: 6, isBoss: false, bossId: null },
      { kind: 'blood_samurai', x: 4, z: -4, isBoss: false, bossId: null },
      { kind: 'crimson_oni', x: 36, z: 0, isBoss: false, bossId: null },
      { kind: 'blood_archer', x: 44, z: -8, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 7: REALM BENEATH THE VEIL (YOMI-NO-KAGE)
  // =========================================================================
  _buildRegion7YomiNoKage() {
    this._heightFn = (x, z) => {
      // Surreal obsidian causeway flanked by a glowing cold-blue spirit river
      const riverCenter = Math.sin(x * 0.06) * 10;
      const distRiver = Math.abs(z - riverCenter);
      if (Math.abs(z) <= 5.5) return 0.35; // Main obsidian causeway across the spirit river
      if (distRiver < 8) return -1.1;
      return 0.4 + Math.sin(x * 0.08 + z * 0.08) * 0.4;
    };

    this._buildSkyDome('#050512', '#101230', '#182c52', { stars: true, starSeed: 77 });
    this._setupLighting({
      skyColor: 0x4a78c8,
      groundColor: 0x0b0b1a,
      hemiIntensity: 0.75,
      dirColor: 0x86d4ff,
      dirIntensity: 1.2,
      dirPos: [-22, 42, -26],
      fogColor: 0x0b1026,
      fogDensity: 0.014,
    });

    this._buildTerrain(this.textures.obsidian, 16, 14, { roughness: 0.48, metalness: 0.28 });

    // Glowing cold-blue spirit river
    this._buildWaterPlane(0, -0.4, 0, 140, 115, 0x164a78, 0x2298ff, 0.82);

    // Floating obsidian rock monoliths (bobbing & slowly rotating)
    const rand = mulberry32(7771);
    const monoMat = new THREE.MeshStandardMaterial({
      map: this.textures.obsidian,
      color: 0x201c38,
      emissive: 0x1a2858,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      metalness: 0.4,
    });
    for (let i = 0; i < 24; i++) {
      const mx = (rand() - 0.5) * 108;
      const mz = (rand() > 0.5 ? 1 : -1) * (12 + rand() * 34);
      const my = 4.5 + rand() * 11;
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.4 + rand() * 2.2, 0),
        monoMat
      );
      mesh.scale.set(0.75, 1.8 + rand() * 1.1, 0.75);
      mesh.position.set(mx, my, mz);
      this.regionGroup.add(mesh);
      this._floatingProps.push({
        mesh,
        baseY: my,
        amp: 0.55 + rand() * 0.65,
        speed: 0.8 + rand() * 0.9,
        phase: rand() * Math.PI * 2,
        rotSpeed: (rand() - 0.5) * 0.35,
      });
    }

    // Inverted hovering Torii gates
    for (const [tx, tz, ty] of [[-18, -14, 13.5], [14, 15, 14.5], [34, -18, 12.5]]) {
      const inv = this._buildTorii(tx, tz, 0.4, 1.15, {
        y: ty,
        obsidian: true,
        inverted: true,
        collide: false,
      });
      this._floatingProps.push({ mesh: inv, baseY: ty, amp: 0.45, speed: 1.0, phase: tx * 0.2, rotSpeed: 0 });
    }

    // Secret Seventh Seal sanctum behind breakable cracked obsidian wall (secretId: 2)
    this._buildSecretWall(2, 6, -26, 0, 5.8, 4.8);
    this._buildPickup('relic_seventh_seal', 'relic', 'The Seventh Seal', 6, -33, 0x70f4ff, { relicId: 4 });

    // Glowing cyan lanterns along the causeway
    for (const lx of [-30, -10, 10, 30]) {
      this._buildStoneLantern(lx, -5.8, 1.15, 0x52ecff, lx === -10 || lx === 30);
      this._buildStoneLantern(lx, 5.8, 1.15, 0x52ecff, false);
    }

    // Hokora, Spirit Guide NPC, Stele, Talisman
    this._buildHokora(-42, 10, 7);
    this._buildNPC('yomi_guide', 'Veil-Walker Spirit', -22, 9, 0x162444, 0x6ce8ff, 0x56f0ff);
    this._buildStele('yomi_7', 'Tablet of Yomi-no-Kage', 22, 12, 7);
    this._buildPickup('talisman_yomi_7', 'talisman', 'Soul-Veil Talisman', -2, 22, 0x62f4ff, { talismanId: 5 });

    // Floating cyan soul wisps
    this._buildParticles({ count: 320, color: 0x62f0ff, size: 0.28, vy: 0.65, vx: 0.2, swirl: 0.85, maxY: 16, seed: 801 });

    this._enemySpawns.push(
      { kind: 'yomi_phantom', x: -14, z: 0, isBoss: false, bossId: null },
      { kind: 'yomi_phantom', x: 12, z: -2, isBoss: false, bossId: null },
      { kind: 'void_oni', x: 34, z: 2, isBoss: false, bossId: null }
    );
  }

  // =========================================================================
  // REGION 8: PALACE OF THE LAST SUN
  // =========================================================================
  _buildRegion8PalaceOfTheLastSun() {
    this._heightFn = (x, z) => {
      // Grand imperial red-carpeted stairway ascending from x: -24 to +4 onto the elevated throne dais (y = 3.2)
      return smoothstep(-24, 4, x) * 3.2;
    };

    this._buildSkyDome('#0d080c', '#2c1814', '#7a4818', { stars: true, starSeed: 88 });
    this._setupLighting({
      skyColor: 0xffd27a,
      groundColor: 0x241612,
      hemiIntensity: 0.85,
      dirColor: 0xffdc96,
      dirIntensity: 1.65,
      dirPos: [50, 42, 0],
      fogColor: 0x261812,
      fogDensity: 0.0095,
    });

    this._buildTerrain(this.textures.obsidian, 20, 18, {
      color: 0x2d2430,
      roughness: 0.34,
      metalness: 0.38,
    });

    // Grand red-carpeted imperial runner along the central stairway & throne hall
    const carpetMat = new THREE.MeshStandardMaterial({
      color: 0x8e1218,
      roughness: 0.84,
      metalness: 0.08,
    });
    for (let x = -48; x <= 44; x += 2.0) {
      const y = this.getGroundHeight(x, 0);
      const yNext = this.getGroundHeight(x + 2, 0);
      const slope = Math.atan2(yNext - y, 2.0);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.08, 7.2), carpetMat);
      strip.position.set(x + 1, (y + yNext) * 0.5 + 0.04, 0);
      strip.rotation.z = slope;
      strip.receiveShadow = true;
      this.regionGroup.add(strip);
    }

    // Towering gilded imperial columns with gold filigree capitals
    const colMat = new THREE.MeshStandardMaterial({
      map: this.textures.goldFiligree,
      roughness: 0.28,
      metalness: 0.78,
    });
    const baseMat = new THREE.MeshStandardMaterial({
      map: this.textures.obsidian,
      roughness: 0.35,
      metalness: 0.4,
    });

    for (const cx of [-34, -18, -2, 14, 48]) {
      for (const cz of [-15, 15]) {
        const cy = this.getGroundHeight(cx, cz);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 1.08, 14, 12), colMat);
        col.position.set(cx, cy + 7, cz);
        col.castShadow = true;
        this.regionGroup.add(col);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.9, 2.8), baseMat);
        cap.position.set(cx, cy + 14.2, cz);
        this.regionGroup.add(cap);

        this._addCircleCollider(cx, cz, 1.15);
      }
    }

    // Blazing dragon braziers flanking the stairway & throne arena
    this._buildBrazier(-24, -8, 0xffaa28, true, 1.25);
    this._buildBrazier(-24, 8, 0xffaa28, false, 1.25);
    this._buildBrazier(6, -10, 0xffb830, true, 1.3);
    this._buildBrazier(6, 10, 0xffb830, true, 1.3);
    this._buildBrazier(46, -12, 0xffb830, false, 1.3);
    this._buildBrazier(46, 12, 0xffb830, false, 1.3);

    // Massive fractured Golden Solar Eclipse floating above the eastern horizon
    const eclipseGroup = new THREE.Group();
    eclipseGroup.position.set(96, 38, 0);
    eclipseGroup.lookAt(0, 12, 0);

    const darkCore = new THREE.Mesh(
      new THREE.CircleGeometry(19, 36),
      new THREE.MeshBasicMaterial({ color: 0x07050a, fog: false })
    );
    eclipseGroup.add(darkCore);

    const coronaInner = new THREE.Mesh(
      new THREE.RingGeometry(19.2, 23.8, 48),
      new THREE.MeshBasicMaterial({
        color: 0xffcb4c,
        side: THREE.DoubleSide,
        fog: false,
      })
    );
    eclipseGroup.add(coronaInner);

    const coronaOuter = new THREE.Mesh(
      new THREE.RingGeometry(24.5, 31.5, 48),
      new THREE.MeshBasicMaterial({
        color: 0xff8c1a,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        fog: false,
      })
    );
    eclipseGroup.add(coronaOuter);

    // Fractured gold arc shards orbiting the eclipse
    const shardMat = new THREE.MeshBasicMaterial({ color: 0xffe078, side: THREE.DoubleSide, fog: false });
    for (let i = 0; i < 6; i++) {
      const shard = new THREE.Mesh(new THREE.RingGeometry(21, 26, 8, 1, i * 1.05, 0.55), shardMat);
      shard.position.z = 0.2;
      eclipseGroup.add(shard);
    }

    this.regionGroup.add(eclipseGroup);
    this._celestialProps.push({ mesh: coronaOuter, pulseScale: 0.05 }, { mesh: eclipseGroup, rotZ: 0.04 });

    // Final Boss Arena #6 (Kurogane Munetaka) on the elevated imperial throne dais
    this._buildBossArena(30, 0, 17, 5, 'kurogane_munetaka', 0xffc83c);

    // Hokora, Stele, Relic
    this._buildHokora(-42, -10, 8);
    this._buildStele('palace_8', 'Oath of the Last Sun', -30, 10, 8);
    this._buildPickup('relic_last_sun', 'relic', 'Crown of the Eclipse', -14, -18, 0xffd85a, { relicId: 5 });

    // Golden solar motes drifting upward
    this._buildParticles({ count: 320, color: 0xffd66b, size: 0.24, vy: 0.85, vx: -0.35, swirl: 0.55, maxY: 22, seed: 901 });
  }
}
