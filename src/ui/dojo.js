/**
 * KAGETSURO 3D — V4 Character Inspection & Live Combat Testing Dojo
 * Provides:
 * - Close-up front/back/hand/face/foot camera inspection angles + yaw rotation slider
 * - Animation playback speed (0.25x–1.5x), pause/resume, restart, and 5-finger pose override
 * - Live 3D Skeleton, Joint, Grip Socket, Blade Axis & Parry Contact visualizer
 * - Real-input Live Combat Sandbox (WASD/J/I/K/L/Q) against Sparring Ronin or any of 6 Bosses
 * - Genuine "Trigger Enemy Attack" button (real telegraph -> attack, zero scripted parry cheats)
 * - Clean GPU/DOM disposal on exit
 */

import * as THREE from 'three';
import { BOSS_INFO } from '../data/narrative.js';

export const DOJO_CAMERAS = {
  full:       { label: 'Full Front',       offset: [0.0, 1.38, 3.05],   look: [0, 1.02, 0] },
  back:       { label: 'Full Back',        offset: [0.0, 1.42, -3.05],  look: [0, 1.05, 0] },
  right_hand: { label: '2H Grip Close',    offset: [0.08, 1.16, 1.02],  look: [-0.04, 1.02, 0.22] },
  left_hand:  { label: 'Left 5-Finger IK', offset: [-0.52, 1.12, 0.90], look: [-0.10, 1.00, 0.22] },
  face:       { label: 'Ash Mask & Eyes',  offset: [0.0, 1.66, 0.78],   look: [0, 1.64, 0.08] },
  feet:       { label: 'Foot IK & Slope',  offset: [1.35, 0.55, 1.65],  look: [0, 0.30, 0] },
  combat:     { label: 'Combat Arena',     offset: [0.0, 2.35, 5.40],   look: [0, 1.15, 0.8] },
};

export const DOJO_ANIMATIONS = [
  'idle', 'idle_look', 'walk_slow', 'walk', 'run', 'sprint', 'stop_settle',
  'atk_horiz', 'atk_rev', 'atk_diag', 'atk_vert', 'atk_heavy', 'atk_charged', 'atk_counter', 'atk_finisher',
  'block', 'parry_perfect', 'parry_fail', 'dodge_fwd', 'dodge_back', 'dodge_left', 'dodge_right',
  'spirit', 'heal', 'interact', 'hurt', 'victory',
];

export const DOJO_HAND_POSES = ['katana_grip', 'open', 'fist', 'guard', 'relaxed', 'interact'];

const SKELETON_EDGES = [
  ['hips', 'spine'], ['spine', 'chest'], ['chest', 'neck'], ['neck', 'head'],
  ['chest', 'leftShoulder'], ['leftShoulder', 'leftUpperArm'], ['leftUpperArm', 'leftForearm'], ['leftForearm', 'leftHand'],
  ['chest', 'rightShoulder'], ['rightShoulder', 'rightUpperArm'], ['rightUpperArm', 'rightForearm'], ['rightForearm', 'rightHand'],
  ['hips', 'leftThigh'], ['leftThigh', 'leftShin'], ['leftShin', 'leftFoot'],
  ['hips', 'rightThigh'], ['rightThigh', 'rightShin'], ['rightShin', 'rightFoot'],
];

export class DojoController {
  constructor(game) {
    this.game = game;
    this.active = false;
    this.liveCombat = false;
    this.panel = null;
    this.telemetryEl = null;

    this.currentCam = 'full';
    this.currentAnim = 'idle';
    this.handPoseOverride = null;
    this.twoHandedIK = true;
    this.footIK = true;
    this.showDebugOverlay = false;

    this.playbackSpeed = 1.0;
    this.paused = false;
    this.animClock = 0;
    this.charYawDeg = 0;
    this.orbitAngle = 0;
    this.autoOrbit = false;

    this.sparringEnemy = null;
    this.selectedOpponent = 'ronin';
    this.studioLight = null;
    this.fillLight = null;
    this.debugGroup = null;
    this._debugParts = null;
    this._tmpA = new THREE.Vector3();
    this._tmpB = new THREE.Vector3();
  }

  enter() {
    this.active = true;
    this.liveCombat = false;
    this.paused = false;
    this.playbackSpeed = 1.0;
    this.animClock = 0;
    this.charYawDeg = 0;

    const g = this.game;
    g.mode = 'dojo';
    g.ui.hideMainMenu();
    g.world.loadRegion(0, g.settings);
    g.combat.clearEnemies();
    g.combat.resetStats();

    // Place Kagenori on clear stone courtyard near the sloped bridge approach
    const startX = -14;
    const startZ = 0;
    g.combat.player.pos.set(startX, g.world.getGroundHeight(startX, startZ), startZ);
    g.combat.player.vel.set(0, 0, 0);
    g.combat.player.yaw = 0;
    g.combat.player.hp = g.combat.player.maxHp;
    g.combat.player.dead = false;
    g.combat.player.lastParryContact = null;
    g.playerRig.group.position.copy(g.combat.player.pos);
    g.playerRig.group.rotation.y = 0;

    this.currentCam = 'full';
    this.currentAnim = 'idle';
    this.handPoseOverride = null;
    this._mountLights();
    this._buildDebugOverlay();
    this._mountPanel();
    this.setCameraPreset('full');
  }

  exit() {
    this.active = false;
    this.liveCombat = false;
    if (this.panel) { this.panel.remove(); this.panel = null; this.telemetryEl = null; }
    if (this.studioLight) { this.game.scene.remove(this.studioLight); this.studioLight = null; }
    if (this.fillLight) { this.game.scene.remove(this.fillLight); this.fillLight = null; }
    this._disposeDebugOverlay();
    this.sparringEnemy = null;
    this.game.combat.clearEnemies();
    this.game.enterMainMenu();
  }

  _mountLights() {
    const g = this.game;
    if (!this.studioLight) {
      this.studioLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
      this.studioLight.position.set(-10, 6, 7);
      g.scene.add(this.studioLight);
    }
    if (!this.fillLight) {
      this.fillLight = new THREE.DirectionalLight(0x9ec5ff, 0.85);
      this.fillLight.position.set(-18, 3, -5);
      g.scene.add(this.fillLight);
    }
  }

  _buildDebugOverlay() {
    this._disposeDebugOverlay();
    const g = this.game;
    const group = new THREE.Group();
    group.name = 'dojoDebugOverlay';
    group.visible = this.showDebugOverlay;

    const bonePos = new Float32Array(SKELETON_EDGES.length * 2 * 3);
    const boneGeo = new THREE.BufferGeometry();
    boneGeo.setAttribute('position', new THREE.BufferAttribute(bonePos, 3));
    const boneMat = new THREE.LineBasicMaterial({ color: 0x34d399, depthTest: false, transparent: true, opacity: 0.92 });
    const boneLines = new THREE.LineSegments(boneGeo, boneMat);
    boneLines.renderOrder = 999;
    group.add(boneLines);

    const bladeGeo = new THREE.BufferGeometry();
    bladeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    const bladeMat = new THREE.LineBasicMaterial({ color: 0xff4d6d, depthTest: false });
    const bladeLine = new THREE.Line(bladeGeo, bladeMat);
    bladeLine.renderOrder = 999;
    group.add(bladeLine);

    const socketGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const leftSocketMat = new THREE.MeshBasicMaterial({ color: 0xffd166, depthTest: false });
    const leftHandMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false });
    const contactMat = new THREE.MeshBasicMaterial({ color: 0xff6b00, depthTest: false });

    const leftSocketMarker = new THREE.Mesh(socketGeo, leftSocketMat);
    const leftHandMarker = new THREE.Mesh(socketGeo, leftHandMat);
    const parryContactMarker = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), contactMat);
    parryContactMarker.visible = false;
    leftSocketMarker.renderOrder = 1000;
    leftHandMarker.renderOrder = 1000;
    parryContactMarker.renderOrder = 1001;
    group.add(leftSocketMarker, leftHandMarker, parryContactMarker);

    g.scene.add(group);
    this.debugGroup = group;
    this._debugParts = {
      boneGeo, boneMat, bladeGeo, bladeMat, socketGeo, leftSocketMat, leftHandMat, contactMat,
      leftSocketMarker, leftHandMarker, parryContactMarker,
    };
  }

  _disposeDebugOverlay() {
    if (!this.debugGroup) return;
    this.game.scene.remove(this.debugGroup);
    if (this._debugParts) {
      const p = this._debugParts;
      p.boneGeo.dispose();
      p.boneMat.dispose();
      p.bladeGeo.dispose();
      p.bladeMat.dispose();
      p.socketGeo.dispose();
      p.leftSocketMat.dispose();
      p.leftHandMat.dispose();
      p.contactMat.dispose();
      p.parryContactMarker.geometry.dispose();
    }
    this.debugGroup = null;
    this._debugParts = null;
  }

  _updateDebugOverlay() {
    if (!this.debugGroup || !this._debugParts) return;
    this.debugGroup.visible = this.showDebugOverlay;
    if (!this.showDebugOverlay) return;

    const rig = this.game.playerRig;
    rig.group.updateMatrixWorld(true);
    const p = this._debugParts;
    const arr = p.boneGeo.attributes.position.array;
    let offset = 0;
    for (let i = 0; i < SKELETON_EDGES.length; i++) {
      const [aName, bName] = SKELETON_EDGES[i];
      const a = rig.bones[aName];
      const b = rig.bones[bName];
      if (a && b) {
        a.getWorldPosition(this._tmpA);
        b.getWorldPosition(this._tmpB);
      } else {
        this._tmpA.set(0, 0, 0);
        this._tmpB.set(0, 0, 0);
      }
      arr[offset++] = this._tmpA.x; arr[offset++] = this._tmpA.y; arr[offset++] = this._tmpA.z;
      arr[offset++] = this._tmpB.x; arr[offset++] = this._tmpB.y; arr[offset++] = this._tmpB.z;
    }
    p.boneGeo.attributes.position.needsUpdate = true;

    rig.getWeaponBaseWorldPos(this._tmpA);
    rig.getWeaponTipWorldPos(this._tmpB);
    const bArr = p.bladeGeo.attributes.position.array;
    bArr[0] = this._tmpA.x; bArr[1] = this._tmpA.y; bArr[2] = this._tmpA.z;
    bArr[3] = this._tmpB.x; bArr[4] = this._tmpB.y; bArr[5] = this._tmpB.z;
    p.bladeGeo.attributes.position.needsUpdate = true;

    rig.katana.leftGripSocket.getWorldPosition(p.leftSocketMarker.position);
    rig.bones.leftHand.getWorldPosition(p.leftHandMarker.position);

    const lastContact = this.game.combat.player.lastParryContact;
    if (lastContact) {
      p.parryContactMarker.visible = true;
      p.parryContactMarker.position.copy(lastContact);
    } else {
      p.parryContactMarker.visible = false;
    }
  }

  setCameraPreset(key) {
    this.currentCam = key;
    const preset = DOJO_CAMERAS[key] || DOJO_CAMERAS.full;
    const p = this.game.combat.player.pos;
    this.game.cameraCtrl.setCinematic(null);
    this.game.camera.position.set(p.x + preset.offset[0], p.y + preset.offset[1], p.z + preset.offset[2]);
    this.game.camera.lookAt(p.x + preset.look[0], p.y + preset.look[1], p.z + preset.look[2]);
  }

  setLiveCombatMode(enabled) {
    this.liveCombat = Boolean(enabled);
    const g = this.game;
    if (this.liveCombat) {
      g.combat.player.hp = g.combat.player.maxHp;
      g.combat.player.dead = false;
      this.setCameraPreset('combat');
      if (!this.sparringEnemy || !this.sparringEnemy.alive) {
        this.spawnOpponent(this.selectedOpponent);
      }
      g.ui.showToast('LIVE COMBAT MODE: WASD Move | J Attack | I Heavy | K Dodge | L Parry/Block', '#7ef5b8');
    } else {
      this.setCameraPreset(this.currentCam === 'combat' ? 'full' : this.currentCam);
    }
    const cb = this.panel?.querySelector('#dojo-live');
    if (cb) cb.checked = this.liveCombat;
  }

  spawnOpponent(code = 'ronin') {
    this.selectedOpponent = code;
    const g = this.game;
    g.combat.clearEnemies();
    const p = g.combat.player.pos;
    const spawnPos = new THREE.Vector3(p.x, p.y, p.z + 2.75);
    if (code.startsWith('boss_')) {
      const bossId = Math.max(0, Math.min(5, Number(code.split('_')[1]) || 0));
      this.sparringEnemy = g.combat.spawnSingleSparringEnemy(0, spawnPos, true, bossId);
      const bName = BOSS_INFO[bossId]?.name || `Boss ${bossId}`;
      g.ui.showToast(`${bName} spawned for live sparring!`, '#ffd166');
    } else {
      this.sparringEnemy = g.combat.spawnSingleSparringEnemy(3, spawnPos, false, -1);
      g.ui.showToast('Crimson Ronin spawned — enable Live Combat or click Trigger Enemy Attack!', '#ffd166');
    }
    this.setCameraPreset('combat');
    return this.sparringEnemy;
  }

  triggerEnemyAttack(unparryable = false) {
    if (!this.sparringEnemy || !this.sparringEnemy.alive) {
      this.spawnOpponent(this.selectedOpponent);
    }
    if (!this.liveCombat) {
      this.setLiveCombatMode(true);
    }
    return this.game.combat.forceEnemyAttack(this.sparringEnemy, unparryable);
  }

  update(dt, time, liveInput = null) {
    if (!this.active) return;
    const g = this.game;
    const p = g.combat.player;

    if (this.liveCombat && liveInput) {
      if (liveInput.lockPressed) g.combat.toggleLockOn();
      g.combat.update(dt, time, liveInput, g.playerRig, g.save, 0);
      g.cameraCtrl.update(dt, p.pos, g.world, time);
      // Keep sparring player alive in dojo sandbox if HP hits 0
      if (p.hp <= 0) {
        p.hp = p.maxHp;
        p.dead = false;
        g.ui.showToast('Dojo vitality restored', '#7ef5b8');
      }
    } else {
      const effDt = this.paused ? 0.0001 : dt * this.playbackSpeed;
      if (!this.paused) this.animClock += effDt;
      const moveSpeed =
        this.currentAnim === 'sprint' ? 9.0 :
        this.currentAnim === 'run' ? 5.8 :
        this.currentAnim === 'walk' ? 2.8 :
        this.currentAnim === 'walk_slow' ? 1.5 : 0;

      g.playerRig.group.position.copy(p.pos);
      g.playerRig.group.rotation.y = THREE.MathUtils.degToRad(this.charYawDeg);

      g.playerRig.updateAnimation(this.currentAnim, effDt, this.animClock, moveSpeed, {
        world: g.world,
        grounded: true,
        twoHandedIK: this.twoHandedIK,
        footIK: this.footIK,
        handPoseOverride: this.handPoseOverride,
        speaking: this.currentCam === 'face',
      });

      if (this.sparringEnemy && this.sparringEnemy.alive) {
        const e = this.sparringEnemy;
        e.rig.updateAnimation(e.state === 'deflected' ? 'stagger' : 'idle', effDt, this.animClock, 0);
        e.rig.group.rotation.set(e.recoilPitch, Math.PI, e.recoilRoll);
      }

      g.combat.vfx.update(effDt);

      if (this.autoOrbit) {
        this.orbitAngle += dt * 0.55;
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

    this._updateDebugOverlay();
    this._updateTelemetryReadout();
  }

  _updateTelemetryReadout() {
    if (!this.telemetryEl) return;
    const ik = this.game.playerRig.ikDebug || {};
    const st = this.game.combat.stats || {};
    const distCm = ((ik.leftHandToSocketDist || 0) * 100).toFixed(1);
    const pelvCm = ((ik.pelvisOffsetY || 0) * 100).toFixed(1);
    this.telemetryEl.innerHTML = `
      <div>2H Grip IK: <b>${ik.twoHandIKSolved ? 'ON' : 'OFF'}</b> (${distCm} cm) | Foot IK: <b>${ik.footIKActive ? 'ON' : 'OFF'}</b> (${pelvCm} cm)</div>
      <div>Verlet Cloth: <b>${ik.verletActive ? 'ACTIVE' : 'OFF'}</b> | Facial Blink: <b>${(ik.blinkAmount || 0).toFixed(2)}</b></div>
      <div>Parry: <b>${st.perfectParries}</b> | Block: <b>${st.blocks}</b> | Miss: <b>${st.failedParries}</b> | Counter: <b>${st.counters}</b> | Stagger: <b>${st.staggers}</b></div>
    `;
  }

  _mountPanel() {
    if (this.panel) this.panel.remove();
    const div = document.createElement('div');
    div.id = 'dojo-panel';
    div.style.cssText = `
      position:fixed; top:12px; left:12px; z-index:45; width:328px; max-height:92vh; overflow-y:auto;
      background:rgba(10,12,18,0.93); border:1px solid rgba(228,186,99,0.55); border-radius:6px;
      padding:12px; color:#f1ece1; font-size:12px; line-height:1.35;
    `;
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="color:#e4ba63;letter-spacing:0.12em;">V4 CHARACTER & COMBAT DOJO</strong>
        <button id="dojo-exit" class="btn-small">EXIT</button>
      </div>
      <div id="dojo-telemetry" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);border-radius:4px;padding:6px 8px;margin-bottom:8px;font-size:11px;color:#cbd5e1;"></div>
      <div style="margin-bottom:8px;">
        <div style="color:#a4a2a0;margin-bottom:4px;">CAMERA INSPECTION ANGLES</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">
          ${Object.entries(DOJO_CAMERAS).map(([k, v]) => `<button class="btn-small" data-dcam="${k}">${v.label}</button>`).join('')}
        </div>
      </div>
      <div style="margin-bottom:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;"><span>Yaw Rotation</span><span id="dojo-yaw-val" style="color:#e4ba63;">0°</span></div>
        <input type="range" id="dojo-yaw" min="-180" max="180" value="0" style="width:100%;margin-bottom:6px;">
        <label>Animation State
          <select id="dojo-anim">${DOJO_ANIMATIONS.map((a) => `<option value="${a}">${a}</option>`).join('')}</select>
        </label>
        <div style="display:flex;gap:4px;margin:4px 0 6px;">
          <select id="dojo-speed" style="flex:1;">
            <option value="0.25">0.25x Slow</option>
            <option value="0.5">0.5x Half</option>
            <option value="1" selected>1.0x Normal</option>
            <option value="1.5">1.5x Fast</option>
          </select>
          <button id="dojo-pause" class="btn-small">Pause</button>
          <button id="dojo-restart" class="btn-small">Restart</button>
        </div>
        <label>5-Finger Hand Pose Override
          <select id="dojo-hand">
            <option value="">Auto (State-Driven)</option>
            ${DOJO_HAND_POSES.map((h) => `<option value="${h}">${h}</option>`).join('')}
          </select>
        </label>
        <label class="check-row"><input type="checkbox" id="dojo-2hik" checked> Two-Handed Katana Arm IK</label>
        <label class="check-row"><input type="checkbox" id="dojo-footik" checked> Terrain Foot IK</label>
        <label class="check-row"><input type="checkbox" id="dojo-debug"> 3D Skeleton / Grip / Parry Visualizer</label>
        <label class="check-row"><input type="checkbox" id="dojo-orbit"> Auto-Orbit Camera</label>
      </div>
      <div style="border-top:1px solid rgba(255,255,255,0.14);padding-top:8px;display:flex;flex-direction:column;gap:6px;">
        <label class="check-row" style="color:#7ef5b8;font-weight:bold;"><input type="checkbox" id="dojo-live"> LIVE COMBAT INPUT MODE (WASD/J/I/K/L)</label>
        <select id="dojo-opponent">
          <option value="ronin">Crimson Ronin (Sparring)</option>
          ${BOSS_INFO.map((b, idx) => `<option value="boss_${idx}">Boss ${idx + 1}: ${b.name}</option>`).join('')}
        </select>
        <div style="display:flex;gap:5px;">
          <button id="dojo-spawn" class="btn-secondary" style="flex:1;">SPAWN OPPONENT</button>
          <button id="dojo-atk" class="btn-primary" style="flex:1;">TRIGGER ATTACK</button>
        </div>
      </div>
    `;
    document.body.appendChild(div);
    this.panel = div;
    this.telemetryEl = div.querySelector('#dojo-telemetry');

    div.querySelector('#dojo-exit').onclick = () => this.exit();
    div.querySelectorAll('[data-dcam]').forEach((b) => {
      b.onclick = () => this.setCameraPreset(b.dataset.dcam);
    });
    div.querySelector('#dojo-yaw').oninput = (e) => {
      this.charYawDeg = Number(e.target.value) || 0;
      div.querySelector('#dojo-yaw-val').textContent = `${this.charYawDeg}°`;
    };
    div.querySelector('#dojo-anim').onchange = (e) => {
      this.currentAnim = e.target.value;
      this.animClock = 0;
    };
    div.querySelector('#dojo-speed').onchange = (e) => { this.playbackSpeed = Number(e.target.value) || 1.0; };
    div.querySelector('#dojo-pause').onclick = (e) => {
      this.paused = !this.paused;
      e.target.textContent = this.paused ? 'Resume' : 'Pause';
    };
    div.querySelector('#dojo-restart').onclick = () => { this.animClock = 0; };
    div.querySelector('#dojo-hand').onchange = (e) => { this.handPoseOverride = e.target.value || null; };
    div.querySelector('#dojo-2hik').onchange = (e) => { this.twoHandedIK = e.target.checked; };
    div.querySelector('#dojo-footik').onchange = (e) => { this.footIK = e.target.checked; };
    div.querySelector('#dojo-debug').onchange = (e) => { this.showDebugOverlay = e.target.checked; };
    div.querySelector('#dojo-orbit').onchange = (e) => { this.autoOrbit = e.target.checked; };
    div.querySelector('#dojo-live').onchange = (e) => { this.setLiveCombatMode(e.target.checked); };
    div.querySelector('#dojo-opponent').onchange = (e) => { this.selectedOpponent = e.target.value; };
    div.querySelector('#dojo-spawn').onclick = () => this.spawnOpponent(this.selectedOpponent);
    div.querySelector('#dojo-atk').onclick = () => this.triggerEnemyAttack(false);
  }
}
