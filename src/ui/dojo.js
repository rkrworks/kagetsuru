/**
 * KAGETSURO 3D — Dedicated Character, 5-Finger Hand, IK & Combat Inspection Dojo
 * Allows close-up verification of Kagenori's sculpted anatomy, 5-finger articulated hands,
 * katana grip IK, Foot IK on slopes, all animation states, and live physical sword-to-sword parrying.
 */

import * as THREE from 'three';

export const DOJO_CAMERAS = {
  full:       { label: 'Full Body',          offset: [0.2, 1.45, 3.1],   look: [0, 1.05, 0] },
  right_hand: { label: 'Right 5-Finger Grip', offset: [0.55, 1.18, 0.85], look: [0.24, 1.02, 0.22] },
  left_hand:  { label: 'Left 5-Finger IK',    offset: [-0.55, 1.15, 0.85], look: [-0.12, 0.98, 0.24] },
  face:       { label: 'Ash Mask & Eyes',     offset: [0.35, 1.68, 0.85], look: [0, 1.64, 0.05] },
  feet:       { label: 'Foot IK & Slope',     offset: [1.3, 0.55, 1.7],   look: [0, 0.30, 0] },
  combat:     { label: 'Combat & Parry',      offset: [0.0, 2.3, 5.2],    look: [0, 1.2, 0] },
};

export const DOJO_ANIMATIONS = [
  'idle', 'walk', 'run', 'sprint', 'stop_settle',
  'atk_horiz', 'atk_rev', 'atk_diag', 'atk_vert', 'atk_heavy', 'atk_charged', 'atk_counter', 'atk_finisher',
  'block', 'parry_perfect', 'parry_fail', 'dodge_fwd', 'dodge_back', 'dodge_left', 'dodge_right',
  'spirit', 'heal', 'interact', 'hurt', 'victory',
];

export const DOJO_HAND_POSES = ['katana_grip', 'open', 'fist', 'guard', 'relaxed', 'interact'];

export class DojoController {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.panel = null;
    this.currentCam = 'full';
    this.currentAnim = 'idle';
    this.handPoseOverride = null;
    this.twoHandedIK = true;
    this.footIK = true;
    this.orbitAngle = 0;
    this.autoOrbit = false;
    this.sparringEnemy = null;
    this.studioLight = null;
  }

  enter() {
    this.active = true;
    const g = this.game;
    g.mode = 'dojo';
    g.ui.hideMainMenu();
    g.world.loadRegion(0, g.settings);
    g.combat.clearEnemies();

    // Place Kagenori on clear stone courtyard near the bridge slope
    g.combat.player.pos.set(-14, g.world.getGroundHeight(-14, 0), 0);
    g.combat.player.yaw = 0;
    g.playerRig.group.position.copy(g.combat.player.pos);
    g.playerRig.group.rotation.y = 0;

    this.currentCam = 'full';
    this.currentAnim = 'idle';
    this.handPoseOverride = null;
    this._mountPanel();
    if (!this.studioLight) {
      this.studioLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
      this.studioLight.position.set(-10, 6, 6);
      g.scene.add(this.studioLight);
    }
    this.setCameraPreset('full');
  }

  exit() {
    this.active = false;
    if (this.panel) { this.panel.remove(); this.panel = null; }
    if (this.studioLight) { this.game.scene.remove(this.studioLight); this.studioLight = null; }
    this.game.combat.clearEnemies();
    this.game.enterMainMenu();
  }

  setCameraPreset(key) {
    this.currentCam = key;
    const preset = DOJO_CAMERAS[key] || DOJO_CAMERAS.full;
    const p = this.game.combat.player.pos;
    this.game.cameraCtrl.setCinematic(null);
    this.game.camera.position.set(p.x + preset.offset[0], p.y + preset.offset[1], p.z + preset.offset[2]);
    this.game.camera.lookAt(p.x + preset.look[0], p.y + preset.look[1], p.z + preset.look[2]);
  }

  spawnSparringPartner() {
    const g = this.game;
    g.combat.clearEnemies();
    const p = g.combat.player.pos;
    this.sparringEnemy = g.combat.spawnSingleSparringEnemy(3, new THREE.Vector3(p.x, p.y, p.z + 2.6), false, -1);
    this.setCameraPreset('combat');
    g.ui.showToast('Crimson Ronin spawned — Click "Test Perfect Parry" or exit to live duel!', '#ffd166');
  }

  triggerPerfectParryDemo() {
    const g = this.game;
    if (!this.sparringEnemy || !this.sparringEnemy.alive) this.spawnSparringPartner();
    g.combat.player.deflectTimer = 0.45;
    this.currentAnim = 'parry_perfect';
    g.combat._resolveIncomingAttack(16, this.sparringEnemy, g.save, g.playerRig);
  }

  update(dt, time) {
    if (!this.active) return;
    const g = this.game;
    const p = g.combat.player.pos;
    const moveSpeed = this.currentAnim === 'sprint' ? 9.0 : this.currentAnim === 'run' ? 5.8 : this.currentAnim === 'walk' ? 2.8 : 0;

    g.playerRig.updateAnimation(this.currentAnim, dt, time, moveSpeed, {
      world: g.world,
      grounded: true,
      twoHandedIK: this.twoHandedIK,
      footIK: this.footIK,
      handPoseOverride: this.handPoseOverride,
      speaking: this.currentCam === 'face',
    });

    if (this.sparringEnemy && this.sparringEnemy.alive) {
      const e = this.sparringEnemy;
      e.rig.updateAnimation(e.state === 'deflected' ? 'stagger' : 'idle', dt, time, 0);
      e.rig.group.rotation.set(e.recoilPitch, Math.PI, e.recoilRoll);
    }

    g.combat.vfx.update(dt);

    if (this.autoOrbit) {
      this.orbitAngle += dt * 0.5;
      const preset = DOJO_CAMERAS[this.currentCam] || DOJO_CAMERAS.full;
      const r = Math.hypot(preset.offset[0], preset.offset[2]);
      g.camera.position.set(
        p.x + Math.sin(this.orbitAngle) * r,
        p.y + preset.offset[1],
        p.z + Math.cos(this.orbitAngle) * r
      );
      g.camera.lookAt(p.x + preset.look[0], p.y + preset.look[1], p.z + preset.look[2]);
    }
  }

  _mountPanel() {
    if (this.panel) this.panel.remove();
    const div = document.createElement('div');
    div.id = 'dojo-panel';
    div.style.cssText = `
      position:fixed; top:16px; left:16px; z-index:45; width:310px; max-height:90vh; overflow-y:auto;
      background:rgba(10,12,18,0.92); border:1px solid rgba(228,186,99,0.55); border-radius:6px;
      padding:14px; color:#f1ece1; font-size:12px;
    `;
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <strong style="color:#e4ba63;letter-spacing:0.14em;">CHARACTER & COMBAT DOJO</strong>
        <button id="dojo-exit" class="btn-small">EXIT</button>
      </div>
      <div style="margin-bottom:10px;">
        <div style="color:#a4a2a0;margin-bottom:4px;">CAMERA INSPECTION ANGLES</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;">
          ${Object.entries(DOJO_CAMERAS).map(([k, v]) => `<button class="btn-small" data-dcam="${k}">${v.label}</button>`).join('')}
        </div>
      </div>
      <div style="margin-bottom:10px;">
        <label>Animation State
          <select id="dojo-anim">${DOJO_ANIMATIONS.map((a) => `<option value="${a}">${a}</option>`).join('')}</select>
        </label>
        <label>5-Finger Hand Pose Override
          <select id="dojo-hand">
            <option value="">Auto (State-Driven)</option>
            ${DOJO_HAND_POSES.map((h) => `<option value="${h}">${h}</option>`).join('')}
          </select>
        </label>
        <label class="check-row"><input type="checkbox" id="dojo-2hik" checked> Two-Handed Katana Arm IK</label>
        <label class="check-row"><input type="checkbox" id="dojo-footik" checked> Terrain Foot IK</label>
        <label class="check-row"><input type="checkbox" id="dojo-orbit"> Auto-Orbit Camera</label>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button id="dojo-spawn" class="btn-secondary">SPAWN SPARRING RONIN</button>
        <button id="dojo-parry" class="btn-primary">TEST PHYSICAL SWORD PARRY</button>
      </div>
    `;
    document.body.appendChild(div);
    this.panel = div;

    div.querySelector('#dojo-exit').onclick = () => this.exit();
    div.querySelectorAll('[data-dcam]').forEach((b) => {
      b.onclick = () => this.setCameraPreset(b.dataset.dcam);
    });
    div.querySelector('#dojo-anim').onchange = (e) => { this.currentAnim = e.target.value; };
    div.querySelector('#dojo-hand').onchange = (e) => { this.handPoseOverride = e.target.value || null; };
    div.querySelector('#dojo-2hik').onchange = (e) => { this.twoHandedIK = e.target.checked; };
    div.querySelector('#dojo-footik').onchange = (e) => { this.footIK = e.target.checked; };
    div.querySelector('#dojo-orbit').onchange = (e) => { this.autoOrbit = e.target.checked; };
    div.querySelector('#dojo-spawn').onclick = () => this.spawnSparringPartner();
    div.querySelector('#dojo-parry').onclick = () => this.triggerPerfectParryDemo();
  }
}
