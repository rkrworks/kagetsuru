import * as THREE from 'three';

// ============================================================================
// KAGETSURO 3D — Character Animation, Inverse Kinematics & Secondary Physics
// Zero-dependency ES6 module built on Three.js
// ============================================================================

const EPSILON = 1e-6;
const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const FORWARD = new THREE.Vector3(0, 0, 1);
const RIGHT = new THREE.Vector3(1, 0, 0);

// Pre-allocated scratch objects to keep per-frame GC pressure at zero
const _ikRootPos = new THREE.Vector3();
const _ikMidPos = new THREE.Vector3();
const _ikEndPos = new THREE.Vector3();
const _ikTargetPos = new THREE.Vector3();
const _ikPolePos = new THREE.Vector3();
const _ikToTarget = new THREE.Vector3();
const _ikTargetDir = new THREE.Vector3();
const _ikPoleVec = new THREE.Vector3();
const _ikBendDir = new THREE.Vector3();
const _ikDir1 = new THREE.Vector3();
const _ikDir2 = new THREE.Vector3();
const _ikCurDir1 = new THREE.Vector3();
const _ikCurDir2 = new THREE.Vector3();
const _ikSolvedMidPos = new THREE.Vector3();
const _ikClampedTargetPos = new THREE.Vector3();
const _ikFkRootQuat = new THREE.Quaternion();
const _ikFkMidQuat = new THREE.Quaternion();
const _ikParentWorldQuat = new THREE.Quaternion();
const _ikInvParentQuat = new THREE.Quaternion();
const _ikRootWorldQuat = new THREE.Quaternion();
const _ikMidWorldQuat = new THREE.Quaternion();
const _ikDeltaQuat = new THREE.Quaternion();
const _ikSolvedRootLocal = new THREE.Quaternion();
const _ikSolvedMidLocal = new THREE.Quaternion();

// Foot IK scratch objects
const _footRootPos = new THREE.Vector3();
const _footRootQuat = new THREE.Quaternion();
const _footForward = new THREE.Vector3();
const _footRight = new THREE.Vector3();
const _footLeftPos = new THREE.Vector3();
const _footRightPos = new THREE.Vector3();
const _footLeftKneePos = new THREE.Vector3();
const _footRightKneePos = new THREE.Vector3();
const _footTarget = new THREE.Vector3();
const _footPole = new THREE.Vector3();
const _footNormalL = new THREE.Vector3();
const _footNormalR = new THREE.Vector3();
const _footSlopeQuat = new THREE.Quaternion();
const _footWorldQuat = new THREE.Quaternion();
const _footParentQuat = new THREE.Quaternion();
const _footLocalQuat = new THREE.Quaternion();
const _footFkQuat = new THREE.Quaternion();

// Two-handed grip scratch objects
const _gripTargetPos = new THREE.Vector3();
const _gripSocketQuat = new THREE.Quaternion();
const _gripShoulderPos = new THREE.Vector3();
const _gripForearmPos = new THREE.Vector3();
const _gripChestQuat = new THREE.Quaternion();
const _gripWorldLeft = new THREE.Vector3();
const _gripWorldBack = new THREE.Vector3();
const _gripWorldDown = new THREE.Vector3();
const _gripPolePos = new THREE.Vector3();
const _gripHandleAxis = new THREE.Vector3();
const _gripForearmDir = new THREE.Vector3();
const _gripPalmNormal = new THREE.Vector3();
const _gripBasisZ = new THREE.Vector3();
const _gripBasisMat = new THREE.Matrix4();
const _gripDesiredWorldQuat = new THREE.Quaternion();
const _gripForearmWorldQuat = new THREE.Quaternion();
const _gripTargetLocalQuat = new THREE.Quaternion();
const _gripFkHandQuat = new THREE.Quaternion();

// Blade contact scratch objects
const _bcD1 = new THREE.Vector3();
const _bcD2 = new THREE.Vector3();
const _bcR = new THREE.Vector3();
const _bcC1 = new THREE.Vector3();
const _bcC2 = new THREE.Vector3();

// Per-rig persistent Foot IK state
const _footIKStateMap = new WeakMap();

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function damp(current, target, lambda, dt) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function copyVec3Like(out, src) {
  if (!src) return out.set(0, 0, 0);
  if (typeof src.getWorldPosition === 'function') {
    return src.getWorldPosition(out);
  }
  return out.set(src.x ?? 0, src.y ?? 0, src.z ?? 0);
}

function safeSetFromUnitVectors(outQuat, fromDir, toDir) {
  const dot = clamp(fromDir.dot(toDir), -1, 1);
  if (dot > 0.999999) {
    return outQuat.identity();
  }
  if (dot < -0.999999) {
    // Pick a stable orthogonal axis for 180-degree rotation
    _ikBendDir.crossVectors(RIGHT, fromDir);
    if (_ikBendDir.lengthSq() < 1e-6) {
      _ikBendDir.crossVectors(UP, fromDir);
    }
    _ikBendDir.normalize();
    return outQuat.setFromAxisAngle(_ikBendDir, Math.PI);
  }
  return outQuat.setFromUnitVectors(fromDir, toDir);
}

// ============================================================================
// 1. Exact Analytic 3D Two-Bone Inverse Kinematics (Law of Cosines)
// ============================================================================

/**
 * Solves exact analytic 3D Two-Bone IK using the Law of Cosines and smoothly
 * blends between the current animated FK pose and the solved IK pose.
 *
 * @param {THREE.Object3D} rootJoint  Upper joint (thigh or upperArm)
 * @param {THREE.Object3D} midJoint   Middle hinge joint (shin/knee or forearm/elbow)
 * @param {THREE.Object3D} endJoint   End effector joint (foot or hand)
 * @param {THREE.Vector3|{x:number,y:number,z:number}} targetWorldPos
 * @param {THREE.Vector3|{x:number,y:number,z:number}|null} poleWorldPos
 * @param {number} [weight=1.0]       Blend factor [0..1]
 * @returns {boolean} True if solved and applied
 */
export function solveTwoBoneIK(
  rootJoint,
  midJoint,
  endJoint,
  targetWorldPos,
  poleWorldPos,
  weight = 1.0
) {
  if (!rootJoint || !midJoint || !endJoint || !targetWorldPos) {
    return false;
  }

  const w = clamp(Number.isFinite(weight) ? weight : 1.0, 0, 1);
  if (w <= 1e-4) {
    return false;
  }

  // Ensure ancestor and descendant world matrices are completely up to date
  rootJoint.updateWorldMatrix(true, true);

  // Exact upper and lower bone lengths from local positions
  const L1 = midJoint.position.length();
  const L2 = endJoint.position.length();
  if (L1 < 1e-5 || L2 < 1e-5) {
    return false;
  }

  // Preserve animated FK quaternions for smooth slerp blending
  _ikFkRootQuat.copy(rootJoint.quaternion);
  _ikFkMidQuat.copy(midJoint.quaternion);

  // Current world joint positions
  rootJoint.getWorldPosition(_ikRootPos);
  midJoint.getWorldPosition(_ikMidPos);
  endJoint.getWorldPosition(_ikEndPos);
  copyVec3Like(_ikTargetPos, targetWorldPos);

  // Vector from root to target and safe clamped distance
  _ikToTarget.subVectors(_ikTargetPos, _ikRootPos);
  const rawDist = _ikToTarget.length();

  const minDist = Math.abs(L1 - L2) + 0.002;
  const maxDist = Math.max(minDist + 1e-4, L1 + L2 - 0.002);
  const dist = clamp(rawDist, minDist, maxDist);

  if (rawDist > EPSILON) {
    _ikTargetDir.copy(_ikToTarget).divideScalar(rawDist);
  } else {
    _ikTargetDir.subVectors(_ikEndPos, _ikRootPos);
    if (_ikTargetDir.lengthSq() > EPSILON) {
      _ikTargetDir.normalize();
    } else {
      _ikTargetDir.copy(DOWN);
    }
  }

  // Compute bend-plane perpendicular vector from poleWorldPos (or current mid bend)
  if (poleWorldPos) {
    copyVec3Like(_ikPolePos, poleWorldPos);
    _ikPoleVec.subVectors(_ikPolePos, _ikRootPos);
  } else {
    _ikPoleVec.subVectors(_ikMidPos, _ikRootPos);
  }

  // Project pole vector orthogonal to targetDir
  const poleProj = _ikPoleVec.dot(_ikTargetDir);
  _ikBendDir.copy(_ikPoleVec).addScaledVector(_ikTargetDir, -poleProj);

  if (_ikBendDir.lengthSq() < 1e-8) {
    // Fallback 1: use current midJoint offset from root
    _ikPoleVec.subVectors(_ikMidPos, _ikRootPos);
    const midProj = _ikPoleVec.dot(_ikTargetDir);
    _ikBendDir.copy(_ikPoleVec).addScaledVector(_ikTargetDir, -midProj);
  }

  if (_ikBendDir.lengthSq() < 1e-8) {
    // Fallback 2: construct any deterministic axis orthogonal to targetDir
    _ikBendDir.crossVectors(FORWARD, _ikTargetDir);
    if (_ikBendDir.lengthSq() < 1e-8) {
      _ikBendDir.crossVectors(RIGHT, _ikTargetDir);
    }
  }
  _ikBendDir.normalize();

  // Law of Cosines for interior angle at rootJoint
  const cosAngleA = clamp(
    (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist),
    -1,
    1
  );
  const sinAngleA = Math.sqrt(Math.max(0, 1 - cosAngleA * cosAngleA));

  // Solved world-space upper bone direction & midJoint position
  _ikDir1
    .copy(_ikTargetDir)
    .multiplyScalar(cosAngleA)
    .addScaledVector(_ikBendDir, sinAngleA)
    .normalize();

  _ikSolvedMidPos.copy(_ikRootPos).addScaledVector(_ikDir1, L1);
  _ikClampedTargetPos.copy(_ikRootPos).addScaledVector(_ikTargetDir, dist);

  // Solved world-space lower bone direction
  _ikDir2.subVectors(_ikClampedTargetPos, _ikSolvedMidPos);
  if (_ikDir2.lengthSq() < 1e-10) {
    _ikDir2.copy(_ikTargetDir);
  } else {
    _ikDir2.normalize();
  }

  // --- Solve rootJoint local quaternion via minimum-rotation world delta ---
  _ikCurDir1.subVectors(_ikMidPos, _ikRootPos);
  if (_ikCurDir1.lengthSq() < 1e-10) {
    _ikCurDir1.copy(DOWN);
  } else {
    _ikCurDir1.normalize();
  }

  if (rootJoint.parent) {
    rootJoint.parent.getWorldQuaternion(_ikParentWorldQuat);
  } else {
    _ikParentWorldQuat.identity();
  }
  _ikInvParentQuat.copy(_ikParentWorldQuat).invert();

  _ikRootWorldQuat.copy(_ikParentWorldQuat).multiply(_ikFkRootQuat);
  safeSetFromUnitVectors(_ikDeltaQuat, _ikCurDir1, _ikDir1);
  _ikRootWorldQuat.premultiply(_ikDeltaQuat);
  _ikSolvedRootLocal.copy(_ikInvParentQuat).multiply(_ikRootWorldQuat).normalize();

  // Temporarily apply full solved rootJoint so midJoint world transform is exact
  rootJoint.quaternion.copy(_ikSolvedRootLocal);
  rootJoint.updateMatrixWorld(true);

  // --- Solve midJoint local quaternion ---
  midJoint.getWorldPosition(_ikMidPos);
  endJoint.getWorldPosition(_ikEndPos);
  _ikCurDir2.subVectors(_ikEndPos, _ikMidPos);
  if (_ikCurDir2.lengthSq() < 1e-10) {
    _ikCurDir2.copy(_ikDir1);
  } else {
    _ikCurDir2.normalize();
  }

  _ikMidWorldQuat.copy(_ikRootWorldQuat).multiply(_ikFkMidQuat);
  safeSetFromUnitVectors(_ikDeltaQuat, _ikCurDir2, _ikDir2);
  _ikMidWorldQuat.premultiply(_ikDeltaQuat);

  _ikInvParentQuat.copy(_ikRootWorldQuat).invert();
  _ikSolvedMidLocal.copy(_ikInvParentQuat).multiply(_ikMidWorldQuat).normalize();

  // Smoothly blend between FK pose and solved IK pose using quaternion slerp
  if (w >= 0.9999) {
    rootJoint.quaternion.copy(_ikSolvedRootLocal);
    midJoint.quaternion.copy(_ikSolvedMidLocal);
  } else {
    rootJoint.quaternion.copy(_ikFkRootQuat).slerp(_ikSolvedRootLocal, w);
    midJoint.quaternion.copy(_ikFkMidQuat).slerp(_ikSolvedMidLocal, w);
  }

  rootJoint.updateMatrixWorld(true);
  return true;
}

// ============================================================================
// 2. Terrain-Adaptive Foot IK with Pelvis Offset & Slope Normal Alignment
// ============================================================================

function sampleGroundNormal(world, x, z, outNormal) {
  const eps = 0.14;
  const hPx = world.getGroundHeight(x + eps, z);
  const hNx = world.getGroundHeight(x - eps, z);
  const hPz = world.getGroundHeight(x, z + eps);
  const hNz = world.getGroundHeight(x, z - eps);

  outNormal.set(hNx - hPx, 2 * eps, hNz - hPz);
  if (outNormal.lengthSq() < 1e-8) {
    return outNormal.copy(UP);
  }
  return outNormal.normalize();
}

function alignFootToSlope(footJoint, slopeNormal, blendWeight) {
  if (!footJoint || blendWeight <= 1e-4) return;

  // Clamp extreme cliff normals to <= 35 degrees for anatomical stability
  const maxTiltRad = THREE.MathUtils.degToRad(35);
  const cosMax = Math.cos(maxTiltRad);
  if (slopeNormal.y < cosMax) {
    const horizLen = Math.hypot(slopeNormal.x, slopeNormal.z);
    if (horizLen > EPSILON) {
      const sinMax = Math.sin(maxTiltRad);
      slopeNormal.set(
        (slopeNormal.x / horizLen) * sinMax,
        cosMax,
        (slopeNormal.z / horizLen) * sinMax
      );
    } else {
      slopeNormal.copy(UP);
    }
  }

  _footFkQuat.copy(footJoint.quaternion);
  safeSetFromUnitVectors(_footSlopeQuat, UP, slopeNormal);

  if (footJoint.parent) {
    footJoint.parent.getWorldQuaternion(_footParentQuat);
  } else {
    _footParentQuat.identity();
  }

  _footWorldQuat.copy(_footParentQuat).multiply(_footFkQuat);
  _footWorldQuat.premultiply(_footSlopeQuat);

  _footLocalQuat.copy(_footParentQuat).invert().multiply(_footWorldQuat).normalize();
  footJoint.quaternion.copy(_footFkQuat).slerp(_footLocalQuat, clamp(blendWeight, 0, 1));
}

/**
 * Adapts Kagenori's pelvis height and both legs/feet to terrain slopes and
 * stairs using world.getGroundHeight(x, z) and analytic Two-Bone IK.
 *
 * @param {object} rig        Character rig ({ skeleton, group, ... } or skeleton directly)
 * @param {object} world      World instance exposing getGroundHeight(x, z)
 * @param {number} dt         Frame delta time (seconds)
 * @param {number} moveSpeed  Current horizontal locomotion speed
 * @param {object} [options]  Optional overrides { grounded, state, footSoleOffset }
 * @returns {{ pelvisOffsetY: number, weight: number, leftGroundY: number, rightGroundY: number }|null}
 */
export function solveFootIK(rig, world, dt, moveSpeed = 0, options = {}) {
  if (!rig || !world || typeof world.getGroundHeight !== 'function') {
    return null;
  }

  const skel = rig.skeleton || rig;
  if (
    !skel.hips ||
    !skel.leftThigh ||
    !skel.leftShin ||
    !skel.leftFoot ||
    !skel.rightThigh ||
    !skel.rightShin ||
    !skel.rightFoot
  ) {
    return null;
  }

  const clampedDt = clamp(Number.isFinite(dt) ? dt : 0.016, 0.0005, 0.033);
  const root = skel.root || rig.group || skel.hips.parent || skel.hips;

  let state = _footIKStateMap.get(rig);
  if (!state) {
    state = {
      pelvisOffsetY: 0,
      weight: 1.0,
      leftOffsetY: 0,
      rightOffsetY: 0,
    };
    _footIKStateMap.set(rig, state);
  }

  root.updateMatrixWorld(true);
  root.getWorldPosition(_footRootPos);
  root.getWorldQuaternion(_footRootQuat);

  const rootGroundY = world.getGroundHeight(_footRootPos.x, _footRootPos.z);
  const footSoleOffset =
    options.footSoleOffset ?? rig.footSoleOffset ?? 0.062;

  // Determine grounded status
  let grounded;
  if (options.grounded !== undefined) {
    grounded = Boolean(options.grounded);
  } else if (rig.grounded !== undefined) {
    grounded = Boolean(rig.grounded);
  } else if (rig.isGrounded !== undefined) {
    grounded = Boolean(rig.isGrounded);
  } else {
    grounded = _footRootPos.y - rootGroundY < 0.24;
  }

  const animState = String(
    options.state ?? rig.currentState ?? rig.state ?? ''
  ).toLowerCase();
  const isAirborneState =
    animState === 'jump' ||
    animState === 'fall' ||
    animState === 'air' ||
    animState === 'airborne';
  const isEvadeState =
    animState === 'dodge' || animState === 'roll' || animState === 'dash';

  if (isAirborneState) {
    grounded = false;
  }

  // Compute target Foot IK weight:
  // Strong (0.85..1.0) during idle, walk, stop, guard, and combat stances;
  // fades down during full sprint and to 0 during jumps/falls.
  const speed = Math.max(0, Number.isFinite(moveSpeed) ? moveSpeed : 0);
  let targetWeight = 1.0;
  if (!grounded) {
    targetWeight = 0.0;
  } else if (isEvadeState) {
    targetWeight = 0.25;
  } else if (speed <= 0.2) {
    targetWeight = 1.0;
  } else if (speed <= 3.6) {
    const t = (speed - 0.2) / 3.4;
    targetWeight = lerp(1.0, 0.85, t);
  } else {
    const t = clamp((speed - 3.6) / 4.2, 0, 1);
    targetWeight = lerp(0.85, 0.2, t);
  }

  state.weight = damp(state.weight, targetWeight, grounded ? 14 : 24, clampedDt);

  if (state.weight < 0.005) {
    state.pelvisOffsetY = damp(state.pelvisOffsetY, 0, 16, clampedDt);
    state.leftOffsetY = damp(state.leftOffsetY, 0, 16, clampedDt);
    state.rightOffsetY = damp(state.rightOffsetY, 0, 16, clampedDt);
    if (Math.abs(state.pelvisOffsetY) > 1e-4) {
      skel.hips.position.y += state.pelvisOffsetY;
      skel.hips.updateMatrixWorld(true);
    }
    rig.pelvisOffsetY = state.pelvisOffsetY;
    return {
      pelvisOffsetY: state.pelvisOffsetY,
      weight: state.weight,
      leftGroundY: rootGroundY,
      rightGroundY: rootGroundY,
    };
  }

  // Sample FK foot world positions and terrain heights + slope normals
  skel.leftFoot.getWorldPosition(_footLeftPos);
  skel.rightFoot.getWorldPosition(_footRightPos);

  const leftGroundY = world.getGroundHeight(_footLeftPos.x, _footLeftPos.z);
  const rightGroundY = world.getGroundHeight(_footRightPos.x, _footRightPos.z);

  sampleGroundNormal(world, _footLeftPos.x, _footLeftPos.z, _footNormalL);
  sampleGroundNormal(world, _footRightPos.x, _footRightPos.z, _footNormalR);

  // Preserve animated FK lift during strides so swinging feet never glue to ground
  const baseFootWorldY = _footRootPos.y + footSoleOffset;
  const leftFkLift = Math.max(0, _footLeftPos.y - baseFootWorldY);
  const rightFkLift = Math.max(0, _footRightPos.y - baseFootWorldY);

  const rawLeftDelta = clamp(
    leftGroundY + footSoleOffset + leftFkLift - _footLeftPos.y,
    -0.42,
    0.42
  );
  const rawRightDelta = clamp(
    rightGroundY + footSoleOffset + rightFkLift - _footRightPos.y,
    -0.42,
    0.42
  );

  // Smooth foot vertical offsets to prevent stair/edge jitter
  state.leftOffsetY = damp(state.leftOffsetY, rawLeftDelta, 18, clampedDt);
  state.rightOffsetY = damp(state.rightOffsetY, rawRightDelta, 18, clampedDt);

  // Lower pelvis when standing on slopes/stairs so the lower foot reaches without stretching
  const minFootDelta = Math.min(state.leftOffsetY, state.rightOffsetY);
  const targetPelvisOffset = clamp(Math.min(0, minFootDelta), -0.34, 0.06) * state.weight;
  state.pelvisOffsetY = damp(state.pelvisOffsetY, targetPelvisOffset, 14, clampedDt);

  // Apply pelvis vertical adjustment and refresh leg world matrices
  skel.hips.position.y += state.pelvisOffsetY;
  rig.pelvisOffsetY = state.pelvisOffsetY;
  skel.hips.updateMatrixWorld(true);

  // World-space forward and right axes for anatomical knee pole targets
  _footForward.copy(FORWARD).applyQuaternion(_footRootQuat).normalize();
  _footRight.copy(RIGHT).applyQuaternion(_footRootQuat).normalize();

  // --- Left Leg Two-Bone IK ---
  skel.leftShin.getWorldPosition(_footLeftKneePos);
  _footTarget.set(
    _footLeftPos.x,
    _footLeftPos.y + state.leftOffsetY,
    _footLeftPos.z
  );
  _footPole
    .copy(_footLeftKneePos)
    .addScaledVector(_footForward, 0.55)
    .addScaledVector(_footRight, -0.07);

  solveTwoBoneIK(
    skel.leftThigh,
    skel.leftShin,
    skel.leftFoot,
    _footTarget,
    _footPole,
    state.weight
  );

  // --- Right Leg Two-Bone IK ---
  skel.rightShin.getWorldPosition(_footRightKneePos);
  _footTarget.set(
    _footRightPos.x,
    _footRightPos.y + state.rightOffsetY,
    _footRightPos.z
  );
  _footPole
    .copy(_footRightKneePos)
    .addScaledVector(_footForward, 0.55)
    .addScaledVector(_footRight, 0.07);

  solveTwoBoneIK(
    skel.rightThigh,
    skel.rightShin,
    skel.rightFoot,
    _footTarget,
    _footPole,
    state.weight
  );

  // Align planted feet to terrain surface slope normals
  const leftPlantWeight = clamp(1 - leftFkLift / 0.12, 0, 1) * state.weight;
  const rightPlantWeight = clamp(1 - rightFkLift / 0.12, 0, 1) * state.weight;

  alignFootToSlope(skel.leftFoot, _footNormalL, leftPlantWeight);
  alignFootToSlope(skel.rightFoot, _footNormalR, rightPlantWeight);

  skel.hips.updateMatrixWorld(true);

  return {
    pelvisOffsetY: state.pelvisOffsetY,
    weight: state.weight,
    leftGroundY,
    rightGroundY,
  };
}

// ============================================================================
// 3. Two-Handed Katana Grip Solver (Left Hand Locked to Lower Tsuka Socket)
// ============================================================================

/**
 * Solves Two-Bone IK on Kagenori's left arm so the left palm and fingers lock
 * cleanly onto the lower tsuka wrap socket of Hoshikiri, aligning the left wrist
 * to wrap naturally around the katana handle axis.
 *
 * @param {object} rig                     Character rig or skeleton
 * @param {THREE.Object3D|THREE.Vector3} leftHandTargetSocket
 * @param {number} [blendWeight=1.0]       Blend factor [0..1]
 * @returns {boolean}
 */
export function solveTwoHandedGrip(rig, leftHandTargetSocket, blendWeight = 1.0) {
  if (!rig || !leftHandTargetSocket) {
    return false;
  }

  const w = clamp(Number.isFinite(blendWeight) ? blendWeight : 1.0, 0, 1);
  if (w <= 1e-4) {
    return false;
  }

  const skel = rig.skeleton || rig;
  if (!skel.leftUpperArm || !skel.leftForearm || !skel.leftHand) {
    return false;
  }

  const root = skel.root || rig.group || skel.chest || skel.leftUpperArm;
  root.updateMatrixWorld(true);
  if (typeof leftHandTargetSocket.updateWorldMatrix === 'function') {
    leftHandTargetSocket.updateWorldMatrix(true, false);
  }

  copyVec3Like(_gripTargetPos, leftHandTargetSocket);

  // Build anatomical elbow pole target: outward-left, slightly back and down
  const refFrame = skel.chest || skel.torso || root;
  refFrame.getWorldQuaternion(_gripChestQuat);
  _gripWorldLeft.set(-1, 0, 0).applyQuaternion(_gripChestQuat).normalize();
  _gripWorldBack.set(0, 0, -1).applyQuaternion(_gripChestQuat).normalize();
  _gripWorldDown.set(0, -1, 0).applyQuaternion(_gripChestQuat).normalize();

  skel.leftUpperArm.getWorldPosition(_gripShoulderPos);
  _gripPolePos
    .copy(_gripShoulderPos)
    .addScaledVector(_gripWorldLeft, 0.48)
    .addScaledVector(_gripWorldBack, 0.34)
    .addScaledVector(_gripWorldDown, 0.24);

  // Solve left arm Two-Bone IK
  const solved = solveTwoBoneIK(
    skel.leftUpperArm,
    skel.leftForearm,
    skel.leftHand,
    _gripTargetPos,
    _gripPolePos,
    w
  );
  if (!solved) {
    return false;
  }

  // Align left wrist orientation smoothly to wrap around the katana handle axis
  let hasHandleOrientation = false;
  if (typeof leftHandTargetSocket.getWorldQuaternion === 'function') {
    leftHandTargetSocket.getWorldQuaternion(_gripSocketQuat);
    hasHandleOrientation = true;
  } else if (rig.katanaMount && typeof rig.katanaMount.getWorldQuaternion === 'function') {
    rig.katanaMount.getWorldQuaternion(_gripSocketQuat);
    hasHandleOrientation = true;
  } else if (skel.rightHand && typeof skel.rightHand.getWorldQuaternion === 'function') {
    skel.rightHand.getWorldQuaternion(_gripSocketQuat);
    hasHandleOrientation = true;
  }

  if (hasHandleOrientation) {
    _gripFkHandQuat.copy(skel.leftHand.quaternion);
    skel.leftForearm.getWorldPosition(_gripForearmPos);
    skel.leftForearm.getWorldQuaternion(_gripForearmWorldQuat);

    // Katana hilt extends along -Y, blade along +Y in katana local space
    _gripHandleAxis.copy(UP).applyQuaternion(_gripSocketQuat).normalize();

    // Forearm approach vector from elbow to tsuka socket
    _gripForearmDir.subVectors(_gripTargetPos, _gripForearmPos);
    if (_gripForearmDir.lengthSq() > EPSILON) {
      _gripForearmDir.normalize();
    } else {
      _gripForearmDir.copy(_gripWorldDown);
    }

    // Construct a twist-free orthonormal grip frame wrapping the hilt axis
    _gripPalmNormal.crossVectors(_gripHandleAxis, _gripForearmDir);
    if (_gripPalmNormal.lengthSq() < 1e-6) {
      _gripPalmNormal.crossVectors(_gripHandleAxis, _gripWorldLeft);
    }
    if (_gripPalmNormal.lengthSq() < 1e-6) {
      _gripPalmNormal.copy(RIGHT);
    } else {
      _gripPalmNormal.normalize();
    }

    // Re-orthogonalize: Y along -forearmDir (hand local -Y points down fingers),
    // X along handle axis so fingers wrap cleanly around the hilt circumference
    _gripBasisZ.crossVectors(_gripHandleAxis, _gripPalmNormal).normalize();
    _gripBasisMat.makeBasis(_gripHandleAxis, _gripBasisZ, _gripPalmNormal);
    _gripDesiredWorldQuat.setFromRotationMatrix(_gripBasisMat);

    // Convert desired world wrist orientation into leftForearm local space
    _gripTargetLocalQuat
      .copy(_gripForearmWorldQuat)
      .invert()
      .multiply(_gripDesiredWorldQuat)
      .normalize();

    skel.leftHand.quaternion.copy(_gripFkHandQuat).slerp(_gripTargetLocalQuat, w);
    skel.leftHand.updateMatrixWorld(true);
  }

  return true;
}

// ============================================================================
// 4. Stable Verlet Cloth Chain (Scarf, Waist Sashes & Armor Tassels)
// ============================================================================

export class VerletClothChain {
  /**
   * @param {THREE.Object3D[]} segments  Articulated chain of segment Groups/Meshes
   * @param {number} segLength           Rest length of each segment
   * @param {number} [stiffness=0.85]    Constraint stiffness [0.05..1.0]
   * @param {number} [damping=0.90]      Velocity retention per step [0.5..0.995]
   */
  constructor(segments, segLength, stiffness = 0.85, damping = 0.90) {
    this.segments = Array.isArray(segments) ? segments : [];
    this.count = this.segments.length;
    this.segLength = Math.max(0.01, Number.isFinite(segLength) ? segLength : 0.15);
    this.stiffness = clamp(Number.isFinite(stiffness) ? stiffness : 0.85, 0.05, 1.0);
    this.damping = clamp(Number.isFinite(damping) ? damping : 0.90, 0.5, 0.995);

    this.gravity = new THREE.Vector3(0, -9.8, 0);
    this.constraintIterations = 4;
    this.flutterAmp = 2.4;
    this.flutterFreq = 6.2;
    this.initialized = false;
    this._time = 0;

    // N segments -> N + 1 Verlet particles (particle 0 is pinned to anchor)
    this.positions = [];
    this.prevPositions = [];
    for (let i = 0; i <= this.count; i++) {
      this.positions.push(new THREE.Vector3());
      this.prevPositions.push(new THREE.Vector3());
    }

    // Pre-allocated scratch vectors/quaternions for zero-GC update()
    this._lastAnchorPos = new THREE.Vector3();
    this._anchorPos = new THREE.Vector3();
    this._anchorQuat = new THREE.Quaternion();
    this._invAnchorQuat = new THREE.Quaternion();
    this._wind = new THREE.Vector3();
    this._charVel = new THREE.Vector3();
    this._vel = new THREE.Vector3();
    this._accel = new THREE.Vector3();
    this._delta = new THREE.Vector3();
    this._backDir = new THREE.Vector3();
    this._sideDir = new THREE.Vector3();
    this._localPos = new THREE.Vector3();
    this._worldDir = new THREE.Vector3();
    this._localDir = new THREE.Vector3();
    this._parentQuat = new THREE.Quaternion();
    this._invParentQuat = new THREE.Quaternion();
    this._targetQuat = new THREE.Quaternion();
  }

  /**
   * Resets all Verlet particles cleanly behind the anchor.
   */
  reset(anchorWorldPos, anchorQuat) {
    if (this.count === 0) return;

    if (anchorWorldPos) {
      copyVec3Like(this._anchorPos, anchorWorldPos);
    } else if (this.segments[0]) {
      this.segments[0].getWorldPosition(this._anchorPos);
    } else {
      this._anchorPos.set(0, 0, 0);
    }

    if (anchorQuat) {
      this._anchorQuat.copy(anchorQuat);
    } else if (this.segments[0]?.parent) {
      this.segments[0].parent.getWorldQuaternion(this._anchorQuat);
    } else {
      this._anchorQuat.identity();
    }

    // Rest hang direction: downward with slight rearward trail (-Z in anchor frame)
    this._backDir.set(0, -0.94, -0.34).applyQuaternion(this._anchorQuat).normalize();

    for (let i = 0; i <= this.count; i++) {
      this.positions[i]
        .copy(this._anchorPos)
        .addScaledVector(this._backDir, i * this.segLength);
      this.prevPositions[i].copy(this.positions[i]);
    }

    this._lastAnchorPos.copy(this._anchorPos);
    this.initialized = true;
  }

  /**
   * Steps Verlet cloth simulation and updates segment orientations smoothly.
   *
   * @param {number} dt                         Frame delta time (clamped to <= 0.033)
   * @param {THREE.Vector3|null} anchorWorldPos World position of chain attachment
   * @param {THREE.Quaternion|null} anchorQuat  World orientation of attachment frame
   * @param {THREE.Vector3|null} [windVec]      World wind acceleration vector
   * @param {THREE.Vector3|null} [charVelocity] Character world velocity for drag/inertia
   */
  update(dt, anchorWorldPos, anchorQuat, windVec = null, charVelocity = null) {
    if (this.count === 0) return;

    // Hard clamp dt <= 0.033 to guarantee zero simulation explosions on FPS spikes
    const clampedDt = clamp(Number.isFinite(dt) ? dt : 0.016, 0.0005, 0.033);
    const dtSq = clampedDt * clampedDt;
    this._time += clampedDt;

    if (anchorWorldPos) {
      copyVec3Like(this._anchorPos, anchorWorldPos);
    } else if (this.segments[0]) {
      this.segments[0].getWorldPosition(this._anchorPos);
    }

    if (anchorQuat) {
      this._anchorQuat.copy(anchorQuat);
    } else if (this.segments[0]?.parent) {
      this.segments[0].parent.getWorldQuaternion(this._anchorQuat);
    } else {
      this._anchorQuat.identity();
    }

    if (!this.initialized) {
      this.reset(this._anchorPos, this._anchorQuat);
    }

    // Handle teleports / respawns cleanly without stretching
    this._delta.subVectors(this._anchorPos, this._lastAnchorPos);
    const jumpDist = this._delta.length();
    const maxTeleport = this.segLength * this.count * 2.5;
    if (jumpDist > maxTeleport) {
      for (let i = 0; i <= this.count; i++) {
        this.positions[i].add(this._delta);
        this.prevPositions[i].add(this._delta);
      }
    }

    // Wind & character velocity (fallback to finite-difference anchor velocity)
    if (windVec) {
      copyVec3Like(this._wind, windVec);
    } else {
      this._wind.set(0, 0, 0);
    }

    if (charVelocity) {
      copyVec3Like(this._charVel, charVelocity);
    } else {
      this._charVel.copy(this._delta).divideScalar(clampedDt);
      if (this._charVel.lengthSq() > 400) {
        this._charVel.setLength(20);
      }
    }

    this._backDir.set(0, 0, -1).applyQuaternion(this._anchorQuat).normalize();
    this._sideDir.set(1, 0, 0).applyQuaternion(this._anchorQuat).normalize();
    this._invAnchorQuat.copy(this._anchorQuat).invert();

    // Pin root particle to anchor
    this.positions[0].copy(this._anchorPos);
    this.prevPositions[0].copy(this._anchorPos);

    const maxStep = this.segLength * 0.85;
    const speedMag = this._charVel.length();

    // --- Verlet Integration ---
    for (let i = 1; i <= this.count; i++) {
      const pos = this.positions[i];
      const prev = this.prevPositions[i];
      const ratio = i / this.count;

      this._vel.subVectors(pos, prev).multiplyScalar(this.damping);
      const velLen = this._vel.length();
      if (velLen > maxStep) {
        this._vel.multiplyScalar(maxStep / velLen);
      }

      prev.copy(pos);

      // Gravity + wind + aerodynamic drag from character movement + organic flutter
      this._accel.copy(this.gravity);
      this._accel.addScaledVector(this._wind, 0.55 + ratio * 0.75);
      this._accel.addScaledVector(this._charVel, -(1.6 + ratio * 1.4));

      // Gentle rearward drape bias so scarf clears the character's back
      this._accel.addScaledVector(this._backDir, 1.4 + speedMag * 0.35);

      // Travelling cloth wave flutter
      const flutter =
        Math.sin(this._time * this.flutterFreq - i * 0.85) *
        this.flutterAmp *
        ratio *
        (0.45 + Math.min(1.5, speedMag * 0.25 + this._wind.length() * 0.12));
      this._accel.addScaledVector(this._sideDir, flutter);

      pos.add(this._vel).addScaledVector(this._accel, dtSq);
    }

    // --- Distance & Body-Clearance Constraints ---
    for (let iter = 0; iter < this.constraintIterations; iter++) {
      this.positions[0].copy(this._anchorPos);

      for (let i = 0; i < this.count; i++) {
        const pA = this.positions[i];
        const pB = this.positions[i + 1];

        this._delta.subVectors(pB, pA);
        const dist = this._delta.length();
        if (dist < EPSILON) {
          this._delta.copy(this._backDir).addScaledVector(DOWN, 1).normalize().multiplyScalar(this.segLength);
          pB.copy(pA).add(this._delta);
          continue;
        }

        const error = (dist - this.segLength) / dist;
        if (i === 0) {
          pB.addScaledVector(this._delta, -error);
        } else {
          const corrA = 0.35 * this.stiffness * error;
          const corrB = 0.65 * this.stiffness * error;
          pA.addScaledVector(this._delta, corrA);
          pB.addScaledVector(this._delta, -corrB);
        }
      }

      // Soft back-plane clearance so scarf never passes forward through torso
      for (let i = 1; i <= this.count; i++) {
        this._localPos
          .subVectors(this.positions[i], this._anchorPos)
          .applyQuaternion(this._invAnchorQuat);
        if (this._localPos.z > 0.03) {
          this._localPos.z = 0.03;
          this.positions[i]
            .copy(this._localPos)
            .applyQuaternion(this._anchorQuat)
            .add(this._anchorPos);
        }
      }
    }

    // --- Apply Solved Particle Directions to Segment Orientations ---
    const rotBlend = 1 - Math.exp(-26 * clampedDt);
    for (let i = 0; i < this.count; i++) {
      const seg = this.segments[i];
      if (!seg) continue;

      this._worldDir.subVectors(this.positions[i + 1], this.positions[i]);
      if (this._worldDir.lengthSq() < 1e-8) {
        this._worldDir.copy(DOWN);
      } else {
        this._worldDir.normalize();
      }

      if (seg.parent) {
        seg.parent.getWorldQuaternion(this._parentQuat);
      } else {
        this._parentQuat.identity();
      }

      this._invParentQuat.copy(this._parentQuat).invert();
      this._localDir.copy(this._worldDir).applyQuaternion(this._invParentQuat).normalize();

      // Segment geometry hangs along local -Y (DOWN)
      safeSetFromUnitVectors(this._targetQuat, DOWN, this._localDir);
      seg.quaternion.slerp(this._targetQuat, rotBlend);
      seg.updateMatrixWorld(false);
    }

    this._lastAnchorPos.copy(this._anchorPos);
  }
}

// ============================================================================
// 5. Facial & Head Expressive Controller (Look-At, Blink, Saccades, Speech)
// ============================================================================

export class FacialExpressiveController {
  /**
   * @param {object} rig
   * @param {object} [options]
   */
  constructor(rig, options = {}) {
    const skel = rig?.skeleton || rig || {};

    this.rig = rig;
    this.root = skel.root || rig?.group || null;
    this.chest = skel.chest || skel.torso || this.root;
    this.neck = skel.neck || null;
    this.head = skel.head || null;

    this.jaw = options.jaw || rig?.jaw || null;
    this.mask = options.mask || rig?.maskGroup || null;
    this.eyes = Array.isArray(options.eyes)
      ? options.eyes
      : Array.isArray(rig?.eyes)
        ? rig.eyes
        : [];

    // Cache base local transforms for eyes/mask/jaw so offsets never drift
    this._eyeBasePos = this.eyes.map((e) => e.position.clone());
    this._eyeBaseScaleY = this.eyes.map((e) => e.scale.y);
    this._maskBaseY = this.mask ? this.mask.position.y : 0;
    this._maskBaseRotX = this.mask ? this.mask.rotation.x : 0;
    this._jawBaseRotX = this.jaw ? this.jaw.rotation.x : 0;

    // Look-at limits (±55° yaw, ±25° pitch) & exponential damping
    this.maxYaw = THREE.MathUtils.degToRad(options.maxYawDeg ?? 55);
    this.maxPitch = THREE.MathUtils.degToRad(options.maxPitchDeg ?? 25);
    this.lookDamping = options.lookDamping ?? 8.5;

    this.lookTarget = null;
    this.currentYaw = 0;
    this.currentPitch = 0;
    this.lookWeight = 0;

    // Natural eye blinking (every 2.8–5.5s, 0.14s blink curve)
    this.blinkDuration = 0.14;
    this.blinkTimer = 0;
    this.nextBlinkInterval = this._randomBlinkInterval();
    this.blinkAmount = 0;

    // Subtle eye-saccade micro-movements
    this.saccadeTimer = 0;
    this.nextSaccadeInterval = 0.65 + Math.random() * 1.45;
    this.saccadeTargetX = 0;
    this.saccadeTargetY = 0;
    this.saccadeX = 0;
    this.saccadeY = 0;

    // Dialogue speech / lip-jaw synchronization
    this.speaking = false;
    this.speechTime = 0;
    this.emotion = 'neutral';
    this.jawOpen = 0;
    this.speechNodPitch = 0;
    this.speechHeadTilt = 0;

    // Scratch math objects
    this._headWorldPos = new THREE.Vector3();
    this._targetWorldPos = new THREE.Vector3();
    this._toTargetWorld = new THREE.Vector3();
    this._toTargetLocal = new THREE.Vector3();
    this._chestWorldQuat = new THREE.Quaternion();
    this._invChestQuat = new THREE.Quaternion();
  }

  _randomBlinkInterval() {
    return 2.8 + Math.random() * 2.7; // 2.8..5.5s
  }

  /**
   * Sets or clears the world-space look-at target (Vector3, Object3D, or null).
   */
  setLookTarget(target) {
    this.lookTarget = target || null;
  }

  /**
   * Drives dialogue speech / lip-jaw synchronization and expressive head nods.
   *
   * @param {boolean} active
   * @param {number} [time=0]
   * @param {string} [emotion='neutral']
   */
  setSpeaking(active, time = 0, emotion = 'neutral') {
    this.speaking = Boolean(active);
    if (Number.isFinite(time)) {
      this.speechTime = time;
    }
    this.emotion = String(emotion || 'neutral').toLowerCase();
  }

  /**
   * Updates head/neck look-at tracking, natural blinking, eye saccades,
   * and dialogue speech resonance.
   *
   * @param {number} dt
   * @param {THREE.Vector3|THREE.Object3D|null} [targetWorldPos]
   */
  update(dt, targetWorldPos = undefined) {
    const clampedDt = clamp(Number.isFinite(dt) ? dt : 0.016, 0.0005, 0.05);
    const activeTarget = targetWorldPos !== undefined ? targetWorldPos : this.lookTarget;

    // --- 1. Head & Neck Look-At Tracking (±55° yaw, ±25° pitch) ---
    let targetYaw = 0;
    let targetPitch = 0;
    let desiredLookWeight = 0;

    if (activeTarget && this.head) {
      if (this.root) {
        this.root.updateMatrixWorld(true);
      } else {
        this.head.updateWorldMatrix(true, false);
      }

      this.head.getWorldPosition(this._headWorldPos);
      copyVec3Like(this._targetWorldPos, activeTarget);

      this._toTargetWorld.subVectors(this._targetWorldPos, this._headWorldPos);
      if (this._toTargetWorld.lengthSq() > 1e-6) {
        this._toTargetWorld.normalize();

        if (this.chest) {
          this.chest.getWorldQuaternion(this._chestWorldQuat);
        } else {
          this._chestWorldQuat.identity();
        }
        this._invChestQuat.copy(this._chestWorldQuat).invert();
        this._toTargetLocal
          .copy(this._toTargetWorld)
          .applyQuaternion(this._invChestQuat)
          .normalize();

        // Character faces +Z in local rig space
        const rawYaw = Math.atan2(this._toTargetLocal.x, this._toTargetLocal.z);
        const rawPitch = -Math.asin(clamp(this._toTargetLocal.y, -1, 1));

        // Release look-at gracefully if target moves well behind the character
        if (Math.abs(rawYaw) < Math.PI * 0.72) {
          targetYaw = clamp(rawYaw, -this.maxYaw, this.maxYaw);
          targetPitch = clamp(rawPitch, -this.maxPitch, this.maxPitch);
          desiredLookWeight = 1.0;
        }
      }
    }

    this.lookWeight = damp(this.lookWeight, desiredLookWeight, 6.5, clampedDt);
    this.currentYaw = damp(
      this.currentYaw,
      targetYaw * this.lookWeight,
      this.lookDamping,
      clampedDt
    );
    this.currentPitch = damp(
      this.currentPitch,
      targetPitch * this.lookWeight,
      this.lookDamping,
      clampedDt
    );

    // --- 2. Periodic Natural Eye Blinking (2.8–5.5s interval, 0.14s curve) ---
    this.blinkTimer += clampedDt;
    if (this.blinkTimer >= this.nextBlinkInterval) {
      const elapsed = this.blinkTimer - this.nextBlinkInterval;
      if (elapsed >= this.blinkDuration) {
        this.blinkAmount = 0;
        this.blinkTimer = 0;
        this.nextBlinkInterval = this._randomBlinkInterval();
      } else {
        const u = elapsed / this.blinkDuration;
        // Asymmetric natural eyelid curve: fast close (0..0.38), smooth open (0.38..1.0)
        if (u < 0.38) {
          const t = u / 0.38;
          this.blinkAmount = t * t * (3 - 2 * t);
        } else {
          const t = (u - 0.38) / 0.62;
          this.blinkAmount = 1 - t * t * (3 - 2 * t);
        }
      }
    } else {
      this.blinkAmount = 0;
    }

    // --- 3. Subtle Eye-Saccade Micro-Movements ---
    this.saccadeTimer += clampedDt;
    if (this.saccadeTimer >= this.nextSaccadeInterval) {
      this.saccadeTimer = 0;
      this.nextSaccadeInterval = 0.55 + Math.random() * 1.65;
      this.saccadeTargetX = (Math.random() - 0.5) * 0.0055;
      this.saccadeTargetY = (Math.random() - 0.5) * 0.0028;
    }
    this.saccadeX = damp(this.saccadeX, this.saccadeTargetX, 26, clampedDt);
    this.saccadeY = damp(this.saccadeY, this.saccadeTargetY, 26, clampedDt);

    // Apply blink & saccades to eye meshes if present
    for (let i = 0; i < this.eyes.length; i++) {
      const eye = this.eyes[i];
      if (!eye) continue;
      const basePos = this._eyeBasePos[i];
      const baseScaleY = this._eyeBaseScaleY[i];
      eye.scale.y = baseScaleY * lerp(1.0, 0.08, this.blinkAmount);
      eye.position.x = basePos.x + this.saccadeX;
      eye.position.y = basePos.y + this.saccadeY;
    }

    // --- 4. Dialogue Speech / Lip-Jaw Sync & Expressive Head Nods ---
    let targetJaw = 0;
    let targetNod = 0;
    let targetTilt = 0;

    if (this.speaking) {
      this.speechTime += clampedDt;
      const t = this.speechTime;

      let intensity = 1.0;
      let rate = 1.0;
      if (this.emotion === 'angry' || this.emotion === 'fierce') {
        intensity = 1.35;
        rate = 1.25;
      } else if (this.emotion === 'calm' || this.emotion === 'solemn') {
        intensity = 0.72;
        rate = 0.82;
      } else if (this.emotion === 'surprised' || this.emotion === 'urgent') {
        intensity = 1.2;
        rate = 1.15;
      }

      // Multi-harmonic syllable envelope
      const syllable =
        Math.sin(t * 14.2 * rate) * 0.5 +
        Math.sin(t * 22.7 * rate + 1.1) * 0.3 +
        Math.sin(t * 7.6 * rate + 2.3) * 0.2;
      const phraseGate = 0.55 + 0.45 * Math.sin(t * 2.8 * rate);

      targetJaw = clamp(Math.max(0, syllable) * phraseGate * intensity, 0, 1);
      targetNod = Math.sin(t * 3.1 * rate) * 0.055 * intensity;
      targetTilt = Math.sin(t * 1.9 * rate + 0.7) * 0.04 * intensity;
    }

    this.jawOpen = damp(this.jawOpen, targetJaw, 20, clampedDt);
    this.speechNodPitch = damp(this.speechNodPitch, targetNod, 10, clampedDt);
    this.speechHeadTilt = damp(this.speechHeadTilt, targetTilt, 8, clampedDt);

    if (this.jaw) {
      this.jaw.rotation.x = this._jawBaseRotX + this.jawOpen * 0.28;
    }
    if (this.mask) {
      // Subtle jaw/mask resonance for masked samurai dialogue
      this.mask.position.y = this._maskBaseY - this.jawOpen * 0.0055;
      this.mask.rotation.x = this._maskBaseRotX + this.jawOpen * 0.045;
    }

    // --- 5. Distribute Look-At & Speech Nods Across Neck (38%) and Head (62%) ---
    if (this.neck) {
      this.neck.rotation.y += this.currentYaw * 0.38;
      this.neck.rotation.x += this.currentPitch * 0.38 + this.speechNodPitch * 0.35;
    }
    if (this.head) {
      this.head.rotation.y += this.currentYaw * 0.62;
      this.head.rotation.x += this.currentPitch * 0.62 + this.speechNodPitch * 0.65;
      this.head.rotation.z += this.speechHeadTilt;
    }

    return {
      yaw: this.currentYaw,
      pitch: this.currentPitch,
      blinkAmount: this.blinkAmount,
      jawOpen: this.jawOpen,
      saccadeX: this.saccadeX,
      saccadeY: this.saccadeY,
    };
  }
}

// ============================================================================
// 6. Exact 3D Segment-to-Segment Blade Parry Contact Solver
// ============================================================================

/**
 * Computes the exact closest point between two 3D line segments (e.g.,
 * Kagenori's katana and an enemy's weapon) for physical sword-to-sword
 * parry collision, spark placement, and deflection alignment.
 *
 * @param {THREE.Vector3} bladeABase
 * @param {THREE.Vector3} bladeATip
 * @param {THREE.Vector3} bladeBBase
 * @param {THREE.Vector3} bladeBTip
 * @param {THREE.Vector3} [outPoint]  Optional output Vector3 to avoid allocation
 * @returns {{ point: THREE.Vector3, distance: number, paramA: number, paramB: number }}
 */
export function computeBladeContactPoint(
  bladeABase,
  bladeATip,
  bladeBBase,
  bladeBTip,
  outPoint = null
) {
  _bcD1.subVectors(bladeATip, bladeABase);
  _bcD2.subVectors(bladeBTip, bladeBBase);
  _bcR.subVectors(bladeABase, bladeBBase);

  const a = _bcD1.dot(_bcD1); // Squared length of segment A
  const e = _bcD2.dot(_bcD2); // Squared length of segment B
  const f = _bcD2.dot(_bcR);

  let s = 0;
  let t = 0;

  if (a <= 1e-10 && e <= 1e-10) {
    // Both segments degenerate into points
    s = 0;
    t = 0;
  } else if (a <= 1e-10) {
    // Segment A degenerates into a point
    s = 0;
    t = clamp(f / e, 0, 1);
  } else {
    const c = _bcD1.dot(_bcR);
    if (e <= 1e-10) {
      // Segment B degenerates into a point
      t = 0;
      s = clamp(-c / a, 0, 1);
    } else {
      // General non-degenerate 3D line segments
      const b = _bcD1.dot(_bcD2);
      const denom = a * e - b * b;

      if (denom > 1e-10) {
        s = clamp((b * f - c * e) / denom, 0, 1);
      } else {
        // Segments are parallel
        s = 0;
      }

      const tNom = b * s + f;
      if (tNom < 0) {
        t = 0;
        s = clamp(-c / a, 0, 1);
      } else if (tNom > e) {
        t = 1;
        s = clamp((b - c) / a, 0, 1);
      } else {
        t = tNom / e;
      }
    }
  }

  _bcC1.copy(bladeABase).addScaledVector(_bcD1, s);
  _bcC2.copy(bladeBBase).addScaledVector(_bcD2, t);

  const distance = _bcC1.distanceTo(_bcC2);
  const point = (outPoint || new THREE.Vector3())
    .addVectors(_bcC1, _bcC2)
    .multiplyScalar(0.5);

  return {
    point,
    distance,
    paramA: s,
    paramB: t,
  };
}
