/**
 * KAGETSURO 3D — Next-Generation Protagonist Rig (v2.0)
 * Anatomically Sculpted Samurai (Kagenori), 5-Finger Articulated Hands,
 * Curved Hoshikiri Katana, IK & Verlet Cloth Integration, and Layered State Machine.
 */

import * as THREE from 'three';
import {
  solveTwoBoneIK,
  solveFootIK,
  solveTwoHandedGrip,
  VerletClothChain,
  FacialExpressiveController,
} from './ik_physics.js';

// ============================================================================
// Reusable Math & Zero-Allocation Scratch Buffers
// ============================================================================

const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _v4 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _e1 = new THREE.Euler(0, 0, 0, 'XYZ');
const _m1 = new THREE.Matrix4();
const _c1 = new THREE.Color();

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function dampAlpha(rate, dt) {
  return 1 - Math.exp(-Math.max(0.01, rate) * clamp(dt, 0, 0.1));
}

function damp(current, target, rate, dt) {
  return lerp(current, target, dampAlpha(rate, dt));
}

function dampAngle(current, target, rate, dt) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * dampAlpha(rate, dt);
}

// ============================================================================
// Resource Tracker, Material Factory & Procedural Anatomy Helpers
// ============================================================================

function createRigContext() {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  const flashEntries = [];

  function trackGeo(geo) {
    geometries.add(geo);
    return geo;
  }

  function trackMat(mat, allowFlash = true) {
    materials.add(mat);
    if (allowFlash && mat.emissive && typeof mat.emissiveIntensity === 'number') {
      flashEntries.push({
        mat,
        baseEmissive: mat.emissive.clone(),
        baseIntensity: mat.emissiveIntensity,
      });
    }
    return mat;
  }

  function stdMat(opts, allowFlash = true) {
    return trackMat(new THREE.MeshStandardMaterial(opts), allowFlash);
  }

  function physMat(opts, allowFlash = true) {
    return trackMat(new THREE.MeshPhysicalMaterial(opts), allowFlash);
  }

  function basicMat(opts) {
    return trackMat(new THREE.MeshBasicMaterial(opts), false);
  }

  function makeMesh(geo, mat, opts = {}) {
    trackGeo(geo);
    if (!materials.has(mat)) {
      trackMat(mat, !mat.transparent && Boolean(mat.isMeshStandardMaterial));
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = opts.castShadow !== undefined ? opts.castShadow : !mat.transparent;
    mesh.receiveShadow = opts.receiveShadow !== undefined ? opts.receiveShadow : !mat.transparent;
    if (opts.pos) mesh.position.set(opts.pos[0], opts.pos[1], opts.pos[2]);
    if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
    if (opts.scale !== undefined) {
      if (Array.isArray(opts.scale)) mesh.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
      else mesh.scale.setScalar(opts.scale);
    }
    if (opts.name) mesh.name = opts.name;
    return mesh;
  }

  /**
   * Builds a smooth organic LatheGeometry from [radius, y] control points
   * interpolated through a Catmull-Rom SplineCurve, optionally flattened on X/Z
   * for natural anatomical cross-sections.
   */
  function makeSculptedLathe(controlPoints, opts = {}) {
    const {
      segments = 18,
      curveSamples = 24,
      phiStart = 0,
      phiLength = Math.PI * 2,
      scaleX = 1,
      scaleZ = 1,
      flutes = 0,
      fluteAmp = 0,
    } = opts;

    const vecs = controlPoints.map(([r, y]) => new THREE.Vector2(Math.max(0.0005, r), y));
    const curve = new THREE.SplineCurve(vecs);
    const sampled = curve.getPoints(curveSamples);
    // Clamp radii >= 0.0004 to avoid inverted normals at poles
    for (let i = 0; i < sampled.length; i++) {
      if (sampled[i].x < 0.0004) sampled[i].x = 0.0004;
    }

    const geo = new THREE.LatheGeometry(sampled, segments, phiStart, phiLength);
    if (scaleX !== 1 || scaleZ !== 1 || (flutes > 0 && fluteAmp !== 0)) {
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        const y = pos.getY(i);
        let z = pos.getZ(i);
        if (flutes > 0 && fluteAmp !== 0) {
          const angle = Math.atan2(z, x);
          const f = 1 + Math.sin(angle * flutes) * fluteAmp;
          x *= f;
          z *= f;
        }
        pos.setXYZ(i, x * scaleX, y, z * scaleZ);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    }
    return trackGeo(geo);
  }

  /**
   * Curved lamellar armor plate swept along an arc (used for do, sode, kusazuri).
   */
  function makeCurvedPlateGeo(radius, height, arcAngle, thickness = 0.012, radialSegs = 12) {
    const halfArc = arcAngle * 0.5;
    const shape = new THREE.Shape();
    const rOut = radius + thickness * 0.5;
    const rIn = Math.max(0.005, radius - thickness * 0.5);

    for (let i = 0; i <= radialSegs; i++) {
      const a = -halfArc + (i / radialSegs) * arcAngle;
      const x = Math.sin(a) * rOut;
      const y = Math.cos(a) * rOut;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    for (let i = radialSegs; i >= 0; i--) {
      const a = -halfArc + (i / radialSegs) * arcAngle;
      shape.lineTo(Math.sin(a) * rIn, Math.cos(a) * rIn);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: true,
      bevelThickness: 0.0025,
      bevelSize: 0.002,
      bevelSegments: 2,
      curveSegments: 8,
    });
    // Orient height along Y centered at 0, arc facing +Z
    geo.rotateX(-Math.PI * 0.5);
    geo.translate(0, -height * 0.5, 0);
    geo.computeVertexNormals();
    return trackGeo(geo);
  }

  const flashColor = new THREE.Color(0xfff1e4);
  let lastFlash = 0;

  function setHitFlash(amount) {
    const a = clamp(Number(amount) || 0, 0, 1);
    if (Math.abs(a - lastFlash) < 0.001 && a === 0) return;
    lastFlash = a;
    for (let i = 0; i < flashEntries.length; i++) {
      const e = flashEntries[i];
      if (a <= 0.001) {
        e.mat.emissive.copy(e.baseEmissive);
        e.mat.emissiveIntensity = e.baseIntensity;
      } else {
        e.mat.emissive.copy(e.baseEmissive).lerp(flashColor, a);
        e.mat.emissiveIntensity = Math.max(e.baseIntensity, a * 2.2);
      }
    }
  }

  function dispose() {
    for (const g of geometries) g.dispose();
    for (const m of materials) m.dispose();
    for (const t of textures) t.dispose();
    geometries.clear();
    materials.clear();
    textures.clear();
    flashEntries.length = 0;
  }

  return {
    trackGeo,
    trackMat,
    stdMat,
    physMat,
    basicMat,
    makeMesh,
    makeSculptedLathe,
    makeCurvedPlateGeo,
    setHitFlash,
    dispose,
  };
}

// ============================================================================
// 5-Finger Anatomically Detailed Articulated Hand Builder
// ============================================================================

const HAND_POSE_PRESETS = {
  relaxed: {
    thumb:  { cmc: [0.35, 0.52, -0.32], mcp: [0.22, 0, 0], ip: [0.24, 0, 0] },
    index:  { mcp: [0.28, 0, 0.06],     pip: [0.34, 0, 0], dip: [0.22, 0, 0] },
    middle: { mcp: [0.34, 0, 0.01],     pip: [0.40, 0, 0], dip: [0.26, 0, 0] },
    ring:   { mcp: [0.40, 0, -0.04],    pip: [0.46, 0, 0], dip: [0.30, 0, 0] },
    pinky:  { mcp: [0.48, 0, -0.10],    pip: [0.54, 0, 0], dip: [0.34, 0, 0] },
  },
  // Wrapped naturally around the 2.8cm tsuka hilt, thumb locked over index/middle
  katana_grip: {
    thumb:  { cmc: [0.68, 0.92, -0.58], mcp: [0.64, 0.12, -0.10], ip: [0.72, 0, 0] },
    index:  { mcp: [1.18, 0, 0.04],     pip: [1.34, 0, 0],        dip: [0.84, 0, 0] },
    middle: { mcp: [1.26, 0, 0.0],      pip: [1.42, 0, 0],        dip: [0.88, 0, 0] },
    ring:   { mcp: [1.32, 0, -0.03],    pip: [1.48, 0, 0],        dip: [0.92, 0, 0] },
    pinky:  { mcp: [1.38, 0, -0.06],    pip: [1.52, 0, 0],        dip: [0.96, 0, 0] },
  },
  fist: {
    thumb:  { cmc: [0.74, 1.05, -0.66], mcp: [0.78, 0.18, -0.12], ip: [0.88, 0, 0] },
    index:  { mcp: [1.46, 0, 0.02],     pip: [1.58, 0, 0],        dip: [1.05, 0, 0] },
    middle: { mcp: [1.50, 0, 0.0],      pip: [1.62, 0, 0],        dip: [1.08, 0, 0] },
    ring:   { mcp: [1.54, 0, -0.02],    pip: [1.65, 0, 0],        dip: [1.10, 0, 0] },
    pinky:  { mcp: [1.58, 0, -0.05],    pip: [1.68, 0, 0],        dip: [1.12, 0, 0] },
  },
  open: {
    thumb:  { cmc: [0.16, 0.34, -0.46], mcp: [0.06, 0, 0], ip: [0.05, 0, 0] },
    index:  { mcp: [0.04, 0, 0.14],     pip: [0.06, 0, 0], dip: [0.04, 0, 0] },
    middle: { mcp: [0.03, 0, 0.02],     pip: [0.05, 0, 0], dip: [0.04, 0, 0] },
    ring:   { mcp: [0.05, 0, -0.08],    pip: [0.07, 0, 0], dip: [0.05, 0, 0] },
    pinky:  { mcp: [0.08, 0, -0.18],    pip: [0.09, 0, 0], dip: [0.06, 0, 0] },
  },
  guard: {
    thumb:  { cmc: [0.62, 0.88, -0.52], mcp: [0.58, 0.10, -0.08], ip: [0.66, 0, 0] },
    index:  { mcp: [1.12, 0, 0.04],     pip: [1.28, 0, 0],        dip: [0.78, 0, 0] },
    middle: { mcp: [1.20, 0, 0.0],      pip: [1.36, 0, 0],        dip: [0.82, 0, 0] },
    ring:   { mcp: [1.26, 0, -0.03],    pip: [1.42, 0, 0],        dip: [0.86, 0, 0] },
    pinky:  { mcp: [1.32, 0, -0.06],    pip: [1.46, 0, 0],        dip: [0.90, 0, 0] },
  },
  interact: {
    thumb:  { cmc: [0.42, 0.65, -0.36], mcp: [0.28, 0, 0], ip: [0.22, 0, 0] },
    index:  { mcp: [0.18, 0, 0.08],     pip: [0.22, 0, 0], dip: [0.14, 0, 0] },
    middle: { mcp: [0.24, 0, 0.02],     pip: [0.28, 0, 0], dip: [0.18, 0, 0] },
    ring:   { mcp: [0.36, 0, -0.04],    pip: [0.42, 0, 0], dip: [0.28, 0, 0] },
    pinky:  { mcp: [0.44, 0, -0.10],    pip: [0.50, 0, 0], dip: [0.32, 0, 0] },
  },
};

/**
 * Builds an anatomically detailed 5-finger articulated hand.
 * side = -1 for Left hand, side = +1 for Right hand.
 * Local space: wrist at (0,0,0), palm extends along -Y, dorsal back faces outward (+X*side),
 * palmar face inward (-X*side), thumb positioned on the anterior (+Z) side.
 */
export function createAnatomicalHand(side = 1, sharedMaterials = null, ctx = null) {
  const s = side < 0 ? -1 : 1;
  const sideName = s < 0 ? 'left' : 'right';
  const localCtx = ctx || createRigContext();

  const skinMat =
    sharedMaterials?.skinMat ||
    localCtx.physMat({
      color: 0xd2a88c,
      roughness: 0.56,
      metalness: 0.02,
      clearcoat: 0.08,
      clearcoatRoughness: 0.65,
    });

  const gloveMat =
    sharedMaterials?.gloveMat ||
    localCtx.stdMat({
      color: 0x201d22,
      roughness: 0.84,
      metalness: 0.06,
    });

  const nailMat =
    sharedMaterials?.nailMat ||
    localCtx.physMat({
      color: 0xe6d3c5,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.55,
      clearcoatRoughness: 0.2,
    });

  const tekkoArmorMat =
    sharedMaterials?.obsidianArmor ||
    localCtx.physMat({
      color: 0x151820,
      metalness: 0.65,
      roughness: 0.26,
      clearcoat: 0.72,
      clearcoatRoughness: 0.18,
    });

  const goldTrimMat =
    sharedMaterials?.goldTrim ||
    localCtx.stdMat({
      color: 0xd4a64a,
      metalness: 0.9,
      roughness: 0.24,
    });

  const group = new THREE.Group();
  group.name = `${sideName}AnatomicalHand`;

  // --- Sculpted Tapered Palm ---
  const palm = new THREE.Group();
  palm.name = `${sideName}Palm`;
  group.add(palm);

  const palmGeo = localCtx.makeSculptedLathe(
    [
      [0.018, 0.0],
      [0.029, -0.012],
      [0.036, -0.036],
      [0.040, -0.066],
      [0.037, -0.082],
      [0.014, -0.088],
    ],
    { segments: 14, curveSamples: 14, scaleX: 0.42, scaleZ: 1.05 }
  );
  palm.add(localCtx.makeMesh(palmGeo, skinMat, { name: `${sideName}PalmMesh` }));

  // Sculpted Thumb-Base Thenar Pad (muscular fleshy mound on palmar +Z side)
  const thenarGeo = localCtx.makeSculptedLathe(
    [
      [0.005, 0.022],
      [0.016, 0.012],
      [0.019, 0.0],
      [0.015, -0.014],
      [0.004, -0.022],
    ],
    { segments: 10, curveSamples: 10, scaleX: 0.72, scaleZ: 0.95 }
  );
  palm.add(
    localCtx.makeMesh(thenarGeo, skinMat, {
      pos: [-0.011 * s, -0.036, 0.024],
      rot: [0.28, 0, -0.22 * s],
      name: `${sideName}ThenarPad`,
    })
  );

  // Hypothenar Pad (pinky-side heel of palm)
  palm.add(
    localCtx.makeMesh(thenarGeo, skinMat, {
      pos: [-0.008 * s, -0.044, -0.024],
      scale: [0.72, 1.05, 0.72],
      name: `${sideName}HypothenarPad`,
    })
  );

  // Subtle Knuckle Ridge across metacarpal heads
  const ridgeGeo = localCtx.trackGeo(new THREE.CapsuleGeometry(0.0085, 0.056, 6, 10));
  ridgeGeo.rotateX(Math.PI * 0.5);
  palm.add(
    localCtx.makeMesh(ridgeGeo, skinMat, {
      pos: [0.003 * s, -0.082, 0.001],
      scale: [0.85, 0.95, 1.0],
      name: `${sideName}KnuckleRidge`,
    })
  );

  // Armored Tekko back-of-hand plate with gold mon rim & wrist strap
  const tekkoGeo = localCtx.makeCurvedPlateGeo(0.036, 0.068, 1.15, 0.007, 10);
  const tekko = localCtx.makeMesh(tekkoGeo, tekkoArmorMat, {
    pos: [-0.016 * s, -0.046, 0.0],
    rot: [0, s > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0],
    name: `${sideName}TekkoPlate`,
  });
  palm.add(tekko);

  const tekkoTrimGeo = localCtx.makeCurvedPlateGeo(0.0375, 0.008, 1.18, 0.005, 10);
  palm.add(
    localCtx.makeMesh(tekkoTrimGeo, goldTrimMat, {
      pos: [-0.016 * s, -0.078, 0.0],
      rot: [0, s > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0],
      name: `${sideName}TekkoGoldRim`,
    })
  );

  // Fingerless leather palm wrap / wrist band
  const wristStrapGeo = localCtx.trackGeo(new THREE.TorusGeometry(0.025, 0.0045, 8, 16));
  wristStrapGeo.rotateX(Math.PI * 0.5);
  palm.add(
    localCtx.makeMesh(wristStrapGeo, gloveMat, {
      pos: [0, -0.008, 0],
      scale: [0.72, 1, 1.18],
    })
  );

  // --- Shared Organic Phalanx & Fingernail Builders ---
  function makePhalanxMesh(length, rBase, rTip, isDistal, fingerName, segName) {
    const geo = localCtx.makeSculptedLathe(
      [
        [rBase * 0.88, 0.0],
        [rBase, -length * 0.14],
        [lerp(rBase, rTip, 0.55) * 0.94, -length * 0.52],
        [rTip * 1.02, -length * 0.84],
        [isDistal ? rTip * 0.72 : rTip * 0.88, -length * 0.96],
        [0.0008, -length],
      ],
      { segments: 10, curveSamples: 10, scaleX: 0.92, scaleZ: 1.04 }
    );
    const segGroup = new THREE.Group();
    segGroup.add(localCtx.makeMesh(geo, skinMat, { name: `${sideName}_${fingerName}_${segName}` }));

    // Distinct sculpted fingernail on the dorsal surface (+X * side) of distal phalanx
    if (isDistal) {
      const nailLen = length * 0.52;
      const nailW = rTip * 1.32;
      const nailGeo = localCtx.trackGeo(new THREE.SphereGeometry(1, 8, 6, 0, Math.PI, 0, Math.PI));
      const nail = localCtx.makeMesh(nailGeo, nailMat, {
        pos: [rTip * 0.62 * s, -length * 0.64, 0],
        rot: [0, s > 0 ? 0 : Math.PI, 0],
        scale: [rTip * 0.42, nailLen * 0.56, nailW * 0.58],
        name: `${sideName}_${fingerName}_nail`,
      });
      segGroup.add(nail);
    }
    return segGroup;
  }

  function makeKnuckleSphere(radius, name) {
    const geo = localCtx.trackGeo(new THREE.SphereGeometry(radius, 8, 8));
    return localCtx.makeMesh(geo, skinMat, { name });
  }

  // --- Build All 5 Articulated Fingers (3 Bone Pivots Each) ---
  const fingers = {};
  const joints = {};

  const fingerSpecs = [
    {
      name: 'thumb',
      isThumb: true,
      basePos: [-0.006 * s, -0.032, 0.036],
      baseRot: [0.36, 0.25 * s, -0.18 * s],
      lengths: [0.028, 0.025, 0.021],
      radii: [0.0105, 0.0092, 0.0080, 0.0068],
      jointNames: ['cmc', 'mcp', 'ip'],
    },
    {
      name: 'index',
      isThumb: false,
      basePos: [0.001 * s, -0.084, 0.027],
      baseRot: [0, 0, 0],
      lengths: [0.034, 0.024, 0.019],
      radii: [0.0086, 0.0076, 0.0066, 0.0056],
      jointNames: ['mcp', 'pip', 'dip'],
    },
    {
      name: 'middle',
      isThumb: false,
      basePos: [0.002 * s, -0.087, 0.008],
      baseRot: [0, 0, 0],
      lengths: [0.038, 0.027, 0.021],
      radii: [0.0088, 0.0078, 0.0068, 0.0058],
      jointNames: ['mcp', 'pip', 'dip'],
    },
    {
      name: 'ring',
      isThumb: false,
      basePos: [0.001 * s, -0.084, -0.011],
      baseRot: [0, 0, 0],
      lengths: [0.035, 0.025, 0.020],
      radii: [0.0083, 0.0073, 0.0063, 0.0053],
      jointNames: ['mcp', 'pip', 'dip'],
    },
    {
      name: 'pinky',
      isThumb: false,
      basePos: [-0.001 * s, -0.079, -0.028],
      baseRot: [0, 0, 0],
      lengths: [0.028, 0.020, 0.017],
      radii: [0.0073, 0.0064, 0.0056, 0.0047],
      jointNames: ['mcp', 'pip', 'dip'],
    },
  ];

  for (let i = 0; i < fingerSpecs.length; i++) {
    const spec = fingerSpecs[i];
    const [j0Name, j1Name, j2Name] = spec.jointNames;

    // Anchor group holds anatomical rest orientation
    const anchor = new THREE.Group();
    anchor.name = `${sideName}_${spec.name}_anchor`;
    anchor.position.set(spec.basePos[0], spec.basePos[1], spec.basePos[2]);
    anchor.rotation.set(spec.baseRot[0], spec.baseRot[1], spec.baseRot[2]);
    palm.add(anchor);

    // Joint 0 (MCP or CMC)
    const j0 = new THREE.Group();
    j0.name = `${sideName}_${spec.name}_${j0Name}`;
    anchor.add(j0);
    j0.add(makeKnuckleSphere(spec.radii[0] * 1.05, `${j0.name}_knuckle`));
    j0.add(makePhalanxMesh(spec.lengths[0], spec.radii[0], spec.radii[1], false, spec.name, 'proximal'));

    // Joint 1 (PIP or MCP)
    const j1 = new THREE.Group();
    j1.name = `${sideName}_${spec.name}_${j1Name}`;
    j1.position.set(0, -spec.lengths[0], 0);
    j0.add(j1);
    j1.add(makeKnuckleSphere(spec.radii[1] * 1.02, `${j1.name}_knuckle`));
    j1.add(makePhalanxMesh(spec.lengths[1], spec.radii[1], spec.radii[2], false, spec.name, 'middle'));

    // Joint 2 (DIP or IP)
    const j2 = new THREE.Group();
    j2.name = `${sideName}_${spec.name}_${j2Name}`;
    j2.position.set(0, -spec.lengths[1], 0);
    j1.add(j2);
    j2.add(makeKnuckleSphere(spec.radii[2] * 0.98, `${j2.name}_knuckle`));
    j2.add(makePhalanxMesh(spec.lengths[2], spec.radii[2], spec.radii[3], true, spec.name, 'distal'));

    // Fingertip marker
    const tip = new THREE.Object3D();
    tip.name = `${sideName}_${spec.name}_tip`;
    tip.position.set(0, -spec.lengths[2], 0);
    j2.add(tip);

    const fingerObj = {
      name: spec.name,
      anchor,
      [j0Name]: j0,
      [j1Name]: j1,
      [j2Name]: j2,
      pivots: [j0, j1, j2],
      jointNames: spec.jointNames,
      tip,
    };
    fingers[spec.name] = fingerObj;
    joints[`${spec.name}_${j0Name}`] = j0;
    joints[`${spec.name}_${j1Name}`] = j1;
    joints[`${spec.name}_${j2Name}`] = j2;
  }

  let currentPose = 'relaxed';

  /**
   * Smoothly blends all 15 finger bone pivots (5 fingers x 3 joints) into the target hand pose.
   * Supports both explicit blend factors (0..1) and per-frame dt (e.g. 0.016).
   */
  function setPose(poseName = 'relaxed', blendOrDt = 1) {
    const preset = HAND_POSE_PRESETS[poseName] || HAND_POSE_PRESETS.relaxed;
    currentPose = HAND_POSE_PRESETS[poseName] ? poseName : 'relaxed';

    const alpha =
      blendOrDt >= 0.999
        ? 1
        : blendOrDt <= 0.08
          ? 1 - Math.exp(-18 * Math.max(0, blendOrDt))
          : clamp(blendOrDt, 0, 1);

    const fingerNames = ['thumb', 'index', 'middle', 'ring', 'pinky'];
    for (let i = 0; i < fingerNames.length; i++) {
      const fName = fingerNames[i];
      const f = fingers[fName];
      const targetSpec = preset[fName];
      const isThumb = fName === 'thumb';

      for (let j = 0; j < 3; j++) {
        const pivot = f.pivots[j];
        const jName = f.jointNames[j];
        const ang = targetSpec[jName];

        // In palm local space:
        // Fingers curl inward toward palmar face (-X * side) by rotating around Z!
        // Thumb curls inward and across palm via combined X, Y, Z rotations.
        let tx;
        let ty;
        let tz;
        if (isThumb) {
          tx = -ang[0] * 0.55;
          ty = -ang[1] * s;
          tz = ang[2] * s + ang[0] * 0.72 * s;
        } else {
          // Non-thumb fingers: curl around Z toward -X * s, splay slightly around X
          tx = ang[2];
          ty = ang[1] * s;
          tz = -ang[0] * s;
        }

        pivot.rotation.x = lerp(pivot.rotation.x, tx, alpha);
        pivot.rotation.y = lerp(pivot.rotation.y, ty, alpha);
        pivot.rotation.z = lerp(pivot.rotation.z, tz, alpha);
      }
    }
  }

  // Initialize to relaxed pose
  setPose('relaxed', 1);

  return {
    group,
    palm,
    side: s,
    fingers,
    joints,
    setPose,
    getCurrentPose: () => currentPose,
    getFingerCount: () => Object.keys(fingers).length, // === 5
    getJointCount: () => Object.keys(joints).length,   // === 15
    dispose: ctx ? () => {} : localCtx.dispose,
  };
}

// ============================================================================
// Dynamic Glowing Weapon Slash Trail Ribbon
// ============================================================================

const TRAIL_PALETTES = {
  crimson: { head: 0xff3a2f, tail: 0x6b0b12 },
  gold:    { head: 0xffcf5c, tail: 0x8c4a08 },
  solar:   { head: 0xfff0a8, tail: 0xff6d1c },
  spirit:  { head: 0x56f0ff, tail: 0x104c9c },
  parry:   { head: 0xffe885, tail: 0xff9a28 },
};

function createSlashTrail(ctx, parentGroup, maxSamples = 20) {
  const positions = new Float32Array(maxSamples * 2 * 3);
  const colors = new Float32Array(maxSamples * 2 * 3);
  const indices = [];
  for (let i = 0; i < maxSamples - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }

  const geo = ctx.trackGeo(new THREE.BufferGeometry());
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.setDrawRange(0, 0);

  const mat = ctx.basicMat({
    vertexColors: true,
    transparent: true,
    opacity: 0.88,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 14;
  mesh.name = 'katanaSlashTrail';
  parentGroup.add(mesh);

  const samples = [];
  const headColor = new THREE.Color(TRAIL_PALETTES.crimson.head);
  const tailColor = new THREE.Color(TRAIL_PALETTES.crimson.tail);
  const targetHead = headColor.clone();
  const targetTail = tailColor.clone();

  let active = false;
  let fade = 0;

  function setActive(isActive, colorHex = null) {
    active = Boolean(isActive);
    if (colorHex !== null && colorHex !== undefined) {
      if (typeof colorHex === 'string' && TRAIL_PALETTES[colorHex]) {
        targetHead.setHex(TRAIL_PALETTES[colorHex].head);
        targetTail.setHex(TRAIL_PALETTES[colorHex].tail);
      } else {
        targetHead.set(colorHex);
        targetTail.copy(targetHead).multiplyScalar(0.32);
      }
    }
  }

  function update(baseWorld, tipWorld, dt) {
    headColor.lerp(targetHead, dampAlpha(14, dt));
    tailColor.lerp(targetTail, dampAlpha(14, dt));

    if (active) {
      fade = damp(fade, 1, 20, dt);
      // Convert world positions into parentGroup local space
      _v1.copy(baseWorld);
      _v2.copy(tipWorld);
      parentGroup.worldToLocal(_v1);
      parentGroup.worldToLocal(_v2);

      samples.unshift({ base: _v1.clone(), tip: _v2.clone() });
      if (samples.length > maxSamples) samples.pop();
    } else {
      fade = damp(fade, 0, 14, dt);
      if (samples.length > 0 && fade < 0.04) {
        samples.length = 0;
      } else if (samples.length > 1) {
        samples.pop();
      }
    }

    const count = samples.length;
    if (count < 2 || fade <= 0.01) {
      geo.setDrawRange(0, 0);
      return;
    }

    const posAttr = geo.attributes.position;
    const colAttr = geo.attributes.color;

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const alpha = Math.pow(1 - t, 1.55) * fade;
      const r = lerp(headColor.r, tailColor.r, t) * alpha;
      const g = lerp(headColor.g, tailColor.g, t) * alpha;
      const b = lerp(headColor.b, tailColor.b, t) * alpha;

      const s = samples[i];
      const idx = i * 2;
      posAttr.setXYZ(idx, s.tip.x, s.tip.y, s.tip.z);
      posAttr.setXYZ(idx + 1, s.base.x, s.base.y, s.base.z);

      colAttr.setXYZ(idx, r, g, b);
      colAttr.setXYZ(idx + 1, r * 0.25, g * 0.25, b * 0.25);
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    geo.setDrawRange(0, (count - 1) * 6);
  }

  return { mesh, setActive, update };
}

// ============================================================================
// Physically Modelled Curved Katana (Hoshikiri) & Curved Saya Scabbard
// ============================================================================

function createHoshikiriKatana(ctx, mats) {
  const bladeLength = 1.04;
  const bladeWidth = 0.032;
  const bladeThickness = 0.0085;
  const curvature = 0.048; // Traditional sori curve toward spine (-Z)
  const hiltLength = 0.28; // Tsuka length
  const hiltRadius = 0.014; // ~2.8cm diameter handle

  const katana = new THREE.Group();
  katana.name = 'hoshikiriKatana';

  // --- Swept Curved Shinogi-Zukuri Blade Geometry ---
  const segs = 28;
  const ringVerts = 4; // 0: mune (-Z), 1: shinogiRight (+X), 2: ha (+Z), 3: shinogiLeft (-X)
  const positions = [];
  const indices = [];

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const y = 0.025 + t * bladeLength;
    const sori = -curvature * t * t;

    // Kissaki point taper for top 12% of blade
    const tipFactor = t > 0.88 ? 1 - smoothstep(0.88, 1.0, t) : 1.0;
    const w = bladeWidth * (1 - 0.18 * t) * Math.max(0.02, tipFactor);
    const th = bladeThickness * (1 - 0.35 * t) * Math.max(0.04, tipFactor);

    const zMune = sori - w * 0.45;
    const zShinogi = sori - w * 0.14;
    const zHa = sori + w * 0.55;

    positions.push(
      0, y, zMune,        // 0: Spine (mune)
      th, y, zShinogi,    // 1: Right shinogi ridge
      0, y, zHa,          // 2: Cutting edge (ha)
      -th, y, zShinogi    // 3: Left shinogi ridge
    );

    if (i < segs) {
      const a = i * ringVerts;
      const b = (i + 1) * ringVerts;
      for (let k = 0; k < ringVerts; k++) {
        const kn = (k + 1) % ringVerts;
        indices.push(a + k, b + k, b + kn);
        indices.push(a + k, b + kn, a + kn);
      }
    }
  }

  const bladeGeo = ctx.trackGeo(new THREE.BufferGeometry());
  bladeGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  bladeGeo.setIndex(indices);
  bladeGeo.computeVertexNormals();
  katana.add(ctx.makeMesh(bladeGeo, mats.bladeObsidian, { name: 'hoshikiriBlade' }));

  // Glowing Golden Hamon Temper Edge Ribbon along cutting edge (+Z)
  const hamonPos = [];
  const hamonIdx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const y = 0.028 + t * (bladeLength - 0.006);
    const sori = -curvature * t * t;
    const tipFactor = t > 0.88 ? 1 - smoothstep(0.88, 1.0, t) : 1.0;
    const w = bladeWidth * (1 - 0.18 * t) * Math.max(0.02, tipFactor);
    const wave = Math.sin(t * Math.PI * 18) * 0.0022 * tipFactor;
    const zHa = sori + w * 0.565;
    const zInner = sori + w * 0.24 + wave;

    hamonPos.push(
      0.0022 * tipFactor, y, zInner,
      0.0, y, zHa,
      -0.0022 * tipFactor, y, zInner
    );
    if (i < segs) {
      const a = i * 3;
      const b = (i + 1) * 3;
      hamonIdx.push(a, b, b + 1, a, b + 1, a + 1);
      hamonIdx.push(a + 1, b + 1, b + 2, a + 1, b + 2, a + 2);
    }
  }
  const hamonGeo = ctx.trackGeo(new THREE.BufferGeometry());
  hamonGeo.setAttribute('position', new THREE.Float32BufferAttribute(hamonPos, 3));
  hamonGeo.setIndex(hamonIdx);
  hamonGeo.computeVertexNormals();
  katana.add(ctx.makeMesh(hamonGeo, mats.hamonGold, { name: 'hoshikiriHamon' }));

  // Habaki (brass blade collar)
  const habakiGeo = ctx.trackGeo(new THREE.CylinderGeometry(0.011, 0.013, 0.032, 8));
  katana.add(ctx.makeMesh(habakiGeo, mats.goldTrim, { pos: [0, 0.016, 0], scale: [0.68, 1, 1.45] }));

  // Ornate Circular Gold Tsuba Guard + Seppa Washers
  const tsubaRim = ctx.trackGeo(new THREE.TorusGeometry(0.044, 0.0045, 10, 24));
  tsubaRim.rotateX(Math.PI * 0.5);
  katana.add(ctx.makeMesh(tsubaRim, mats.goldTrim, { pos: [0, 0.0, 0], name: 'tsubaRim' }));

  const tsubaCore = ctx.trackGeo(new THREE.CylinderGeometry(0.041, 0.041, 0.005, 20));
  katana.add(ctx.makeMesh(tsubaCore, mats.darkSteel, { pos: [0, 0.0, 0], name: 'tsubaDisc' }));

  // 4 Gold Sun-Ray Spokes on Tsuba
  for (let i = 0; i < 4; i++) {
    const spoke = ctx.makeMesh(new THREE.BoxGeometry(0.076, 0.0065, 0.0065), mats.goldTrim, {
      pos: [0, 0, 0],
      rot: [0, (i * Math.PI) / 4, 0],
    });
    katana.add(spoke);
  }

  // Tsuka Hilt (2.8cm diameter elliptical core)
  const tsukaGeo = ctx.makeSculptedLathe(
    [
      [hiltRadius * 1.05, -0.004],
      [hiltRadius * 0.96, -hiltLength * 0.25],
      [hiltRadius * 0.90, -hiltLength * 0.55],
      [hiltRadius * 0.98, -hiltLength * 0.88],
      [hiltRadius * 1.06, -hiltLength],
    ],
    { segments: 12, curveSamples: 12, scaleX: 0.82, scaleZ: 1.16 }
  );
  katana.add(ctx.makeMesh(tsukaGeo, mats.crimsonLace, { name: 'tsukaCore' }));

  // Diamond-Wrapped Crimson/Obsidian Tsuka-ito Bindings
  const wrapCount = 11;
  for (let i = 0; i < wrapCount; i++) {
    const y = -0.022 - (i / wrapCount) * (hiltLength - 0.036);
    const tilt = i % 2 === 0 ? 0.26 : -0.26;
    const bandGeo = ctx.trackGeo(new THREE.TorusGeometry(hiltRadius * 1.01, 0.003, 6, 14));
    bandGeo.rotateX(Math.PI * 0.5);
    katana.add(
      ctx.makeMesh(bandGeo, i % 2 === 0 ? mats.charcoalCloth : mats.crimsonLace, {
        pos: [0, y, 0],
        rot: [tilt, 0, 0],
        scale: [0.84, 1, 1.18],
      })
    );
  }

  // Fuchi (upper hilt collar) & Kashira (pommel cap)
  katana.add(
    ctx.makeMesh(new THREE.CylinderGeometry(0.0155, 0.015, 0.016, 12), mats.goldTrim, {
      pos: [0, -0.01, 0],
      scale: [0.84, 1, 1.18],
    })
  );
  katana.add(
    ctx.makeMesh(new THREE.CylinderGeometry(0.0145, 0.016, 0.02, 12), mats.goldTrim, {
      pos: [0, -hiltLength - 0.006, 0],
      scale: [0.84, 1, 1.18],
    })
  );

  // --- Explicit Grip & Hitbox Sockets ---
  const rightGripSocket = new THREE.Object3D();
  rightGripSocket.name = 'rightGripSocket';
  rightGripSocket.position.set(0, -0.058, 0);
  katana.add(rightGripSocket);

  const leftGripSocket = new THREE.Object3D();
  leftGripSocket.name = 'leftGripSocket';
  leftGripSocket.position.set(0, -0.228, 0);
  katana.add(leftGripSocket);

  const bladeBaseSocket = new THREE.Object3D();
  bladeBaseSocket.name = 'bladeBaseSocket';
  bladeBaseSocket.position.set(0, 0.035, 0);
  katana.add(bladeBaseSocket);

  const bladeTipSocket = new THREE.Object3D();
  bladeTipSocket.name = 'bladeTipSocket';
  bladeTipSocket.position.set(0, 0.025 + bladeLength, -curvature);
  katana.add(bladeTipSocket);

  katana.rightGripSocket = rightGripSocket;
  katana.leftGripSocket = leftGripSocket;
  katana.bladeBaseSocket = bladeBaseSocket;
  katana.bladeTipSocket = bladeTipSocket;

  return katana;
}

function createCurvedSaya(ctx, mats) {
  const sayaGroup = new THREE.Group();
  sayaGroup.name = 'sayaScabbard';

  // Curved lacquer scabbard along a quadratic curve
  const pts = [];
  const len = 1.06;
  const curveAmt = 0.048;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    pts.push(new THREE.Vector3(0, -t * len, -curveAmt * t * t));
  }
  const path = new THREE.CatmullRomCurve3(pts);
  const tubeGeo = ctx.trackGeo(new THREE.TubeGeometry(path, 20, 0.0185, 10, false));
  // Flatten into elliptical scabbard profile
  const pos = tubeGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setX(i, pos.getX(i) * 0.62);
  }
  pos.needsUpdate = true;
  tubeGeo.computeVertexNormals();
  sayaGroup.add(ctx.makeMesh(tubeGeo, mats.obsidianArmor, { name: 'sayaBody' }));

  // Koiguchi (gold mouth collar) & Kojiri (gold end cap)
  sayaGroup.add(
    ctx.makeMesh(new THREE.CylinderGeometry(0.019, 0.019, 0.024, 12), mats.goldTrim, {
      pos: [0, -0.012, 0],
      scale: [0.66, 1, 1.05],
    })
  );
  sayaGroup.add(
    ctx.makeMesh(new THREE.SphereGeometry(0.019, 10, 8), mats.goldTrim, {
      pos: [0, -len, -curveAmt],
      scale: [0.64, 1.2, 1.02],
    })
  );

  // Kurikata cord knob + braided Crimson Sageo cord
  sayaGroup.add(
    ctx.makeMesh(new THREE.TorusGeometry(0.022, 0.0055, 8, 16), mats.crimsonLace, {
      pos: [0, -0.22, -curveAmt * 0.05],
      rot: [Math.PI * 0.5, 0, 0],
      scale: [0.75, 1.15, 1],
    })
  );
  const sageoPts = [
    new THREE.Vector3(-0.012, -0.22, 0.01),
    new THREE.Vector3(-0.045, -0.29, 0.045),
    new THREE.Vector3(-0.032, -0.40, 0.025),
    new THREE.Vector3(-0.018, -0.49, -0.01),
  ];
  const sageoCurve = new THREE.CatmullRomCurve3(sageoPts);
  const sageoGeo = ctx.trackGeo(new THREE.TubeGeometry(sageoCurve, 14, 0.0055, 6, false));
  sayaGroup.add(ctx.makeMesh(sageoGeo, mats.crimsonLace, { name: 'sageoCord' }));

  return sayaGroup;
}

// ============================================================================
// Main Export: createKagenoriRigV2 (~1.85m Sculpted Samurai)
// ============================================================================

export function createKagenoriRigV2() {
  const ctx = createRigContext();

  // --- Shared PBR Materials ---
  const mats = {
    obsidianArmor: ctx.physMat({
      color: 0x151821,
      metalness: 0.64,
      roughness: 0.24,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
    }),
    darkSteel: ctx.stdMat({ color: 0x262b38, metalness: 0.80, roughness: 0.30 }),
    goldTrim: ctx.stdMat({ color: 0xd9aa4c, metalness: 0.92, roughness: 0.22 }),
    crimsonLace: ctx.stdMat({ color: 0x9c1822, roughness: 0.76, metalness: 0.08 }),
    charcoalCloth: ctx.stdMat({ color: 0x1a1c24, roughness: 0.88, metalness: 0.04 }),
    innerCloth: ctx.stdMat({ color: 0x262430, roughness: 0.86, metalness: 0.04 }),
    scarfCloth: ctx.stdMat({
      color: 0xa41622,
      roughness: 0.80,
      metalness: 0.05,
      side: THREE.DoubleSide,
    }),
    skinMat: ctx.physMat({
      color: 0xd0a588,
      roughness: 0.56,
      metalness: 0.02,
      clearcoat: 0.08,
      clearcoatRoughness: 0.65,
    }),
    gloveMat: ctx.stdMat({ color: 0x1e1b22, roughness: 0.84, metalness: 0.06 }),
    nailMat: ctx.physMat({
      color: 0xe8d6c8,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 0.58,
      clearcoatRoughness: 0.18,
    }),
    porcelainMask: ctx.physMat({
      color: 0xebe6dd,
      roughness: 0.24,
      metalness: 0.04,
      clearcoat: 0.68,
      clearcoatRoughness: 0.18,
    }),
    sootVein: ctx.stdMat({ color: 0x191618, roughness: 0.94, metalness: 0.02 }),
    socketVoid: ctx.stdMat({ color: 0x0b0a0e, roughness: 0.95, metalness: 0.0 }),
    scleraMat: ctx.physMat({
      color: 0xded9d2,
      roughness: 0.18,
      metalness: 0.0,
      clearcoat: 0.85,
    }, false),
    emberIris: ctx.stdMat({
      color: 0xffa43c,
      emissive: 0xff6418,
      emissiveIntensity: 2.4,
      roughness: 0.15,
    }, false),
    pupilMat: ctx.stdMat({ color: 0x090708, roughness: 0.1 }, false),
    hairMat: ctx.stdMat({ color: 0x141318, roughness: 0.72, metalness: 0.12 }),
    warajiStraw: ctx.stdMat({ color: 0x705b42, roughness: 0.92, metalness: 0.0 }),
    bladeObsidian: ctx.physMat({
      color: 0x1a1f2c,
      metalness: 0.90,
      roughness: 0.18,
      clearcoat: 0.60,
    }),
    hamonGold: ctx.stdMat({
      color: 0xf2cb72,
      emissive: 0xc27a1a,
      emissiveIntensity: 0.85,
      metalness: 0.88,
      roughness: 0.14,
    }, false),
  };

  // --- Proportions (~1.85m Total Height) ---
  const P = {
    hipY: 0.96,
    spineY: 0.13,
    chestY: 0.23,
    neckY: 0.23,
    headY: 0.09,
    shoulderX: 0.215,
    shoulderY: 0.175,
    upperArmLen: 0.295,
    forearmLen: 0.265,
    hipX: 0.105,
    thighLen: 0.455,
    shinLen: 0.435,
    ankleY: 0.07,
  };

  // --- Skeleton Hierarchy ---
  const group = new THREE.Group();
  group.name = 'kagenoriRigV2';

  const hips = new THREE.Group();
  hips.name = 'hips';
  hips.position.set(0, P.hipY, 0);
  group.add(hips);

  const spine = new THREE.Group();
  spine.name = 'spine';
  spine.position.set(0, P.spineY, 0);
  hips.add(spine);

  const chest = new THREE.Group();
  chest.name = 'chest';
  chest.position.set(0, P.chestY, 0);
  spine.add(chest);

  const neck = new THREE.Group();
  neck.name = 'neck';
  neck.position.set(0, P.neckY, 0);
  chest.add(neck);

  const head = new THREE.Group();
  head.name = 'head';
  head.position.set(0, P.headY, 0);
  neck.add(head);

  // Arms (Left = -X, Right = +X)
  const leftShoulder = new THREE.Group();
  leftShoulder.name = 'leftShoulder';
  leftShoulder.position.set(-P.shoulderX, P.shoulderY, 0);
  chest.add(leftShoulder);

  const leftUpperArm = new THREE.Group();
  leftUpperArm.name = 'leftUpperArm';
  leftShoulder.add(leftUpperArm);

  const leftForearm = new THREE.Group();
  leftForearm.name = 'leftForearm';
  leftForearm.position.set(0, -P.upperArmLen, 0);
  leftUpperArm.add(leftForearm);

  const leftHand = new THREE.Group();
  leftHand.name = 'leftHand';
  leftHand.position.set(0, -P.forearmLen, 0);
  leftForearm.add(leftHand);

  const rightShoulder = new THREE.Group();
  rightShoulder.name = 'rightShoulder';
  rightShoulder.position.set(P.shoulderX, P.shoulderY, 0);
  chest.add(rightShoulder);

  const rightUpperArm = new THREE.Group();
  rightUpperArm.name = 'rightUpperArm';
  rightShoulder.add(rightUpperArm);

  const rightForearm = new THREE.Group();
  rightForearm.name = 'rightForearm';
  rightForearm.position.set(0, -P.upperArmLen, 0);
  rightUpperArm.add(rightForearm);

  const rightHand = new THREE.Group();
  rightHand.name = 'rightHand';
  rightHand.position.set(0, -P.forearmLen, 0);
  rightForearm.add(rightHand);

  // Legs
  const leftThigh = new THREE.Group();
  leftThigh.name = 'leftThigh';
  leftThigh.position.set(-P.hipX, -0.015, 0);
  hips.add(leftThigh);

  const leftShin = new THREE.Group();
  leftShin.name = 'leftShin';
  leftShin.position.set(0, -P.thighLen, 0);
  leftThigh.add(leftShin);

  const leftFoot = new THREE.Group();
  leftFoot.name = 'leftFoot';
  leftFoot.position.set(0, -P.shinLen, 0);
  leftShin.add(leftFoot);

  const rightThigh = new THREE.Group();
  rightThigh.name = 'rightThigh';
  rightThigh.position.set(P.hipX, -0.015, 0);
  hips.add(rightThigh);

  const rightShin = new THREE.Group();
  rightShin.name = 'rightShin';
  rightShin.position.set(0, -P.thighLen, 0);
  rightThigh.add(rightShin);

  const rightFoot = new THREE.Group();
  rightFoot.name = 'rightFoot';
  rightFoot.position.set(0, -P.shinLen, 0);
  rightShin.add(rightFoot);

  // ==========================================================================
  // 1A. Sculpted Organic Torso, Pelvis, Obi Sash & 6 Articulated Kusazuri
  // ==========================================================================

  // Iliac Pelvis (sculpted LatheGeometry)
  const pelvisGeo = ctx.makeSculptedLathe(
    [
      [0.095, -0.08],
      [0.145, -0.03],
      [0.168, 0.035],
      [0.158, 0.095],
      [0.140, 0.145],
    ],
    { segments: 18, curveSamples: 14, scaleX: 1.08, scaleZ: 0.78 }
  );
  hips.add(ctx.makeMesh(pelvisGeo, mats.charcoalCloth, { name: 'sculptedPelvis' }));

  // Layered Crimson Obi Sash with Gold Kanamono Clasp
  const obiGeo = ctx.makeSculptedLathe(
    [
      [0.162, 0.02],
      [0.174, 0.055],
      [0.172, 0.095],
      [0.156, 0.125],
    ],
    { segments: 20, curveSamples: 10, scaleX: 1.09, scaleZ: 0.80 }
  );
  hips.add(ctx.makeMesh(obiGeo, mats.crimsonLace, { name: 'obiSash' }));

  const obiCord = ctx.trackGeo(new THREE.TorusGeometry(0.165, 0.011, 8, 22));
  obiCord.rotateX(Math.PI * 0.5);
  hips.add(ctx.makeMesh(obiCord, mats.goldTrim, { pos: [0, 0.072, 0], scale: [1.11, 1, 0.82] }));

  // 6 Articulated Swinging Kusazuri Thigh Armor Panels
  const kusazuri = [];
  const kusazuriConfigs = [
    { name: 'kusazuriFrontLeft',  pos: [-0.095, 0.015, 0.125], rot: [0.10, -0.32, 0.05] },
    { name: 'kusazuriFrontRight', pos: [0.095, 0.015, 0.125],  rot: [0.10, 0.32, -0.05] },
    { name: 'kusazuriSideLeft',   pos: [-0.178, 0.015, 0.0],   rot: [0.0, -Math.PI * 0.5, 0.14] },
    { name: 'kusazuriSideRight',  pos: [0.178, 0.015, 0.0],    rot: [0.0, Math.PI * 0.5, -0.14] },
    { name: 'kusazuriBackLeft',   pos: [-0.092, 0.015, -0.122], rot: [-0.10, Math.PI + 0.32, 0.04] },
    { name: 'kusazuriBackRight',  pos: [0.092, 0.015, -0.122],  rot: [-0.10, Math.PI - 0.32, -0.04] },
  ];

  for (let i = 0; i < kusazuriConfigs.length; i++) {
    const cfg = kusazuriConfigs[i];
    const pivot = new THREE.Group();
    pivot.name = cfg.name;
    pivot.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    pivot.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    pivot.userData.baseRotX = cfg.rot[0];
    pivot.userData.baseRotZ = cfg.rot[2];

    for (let tier = 0; tier < 3; tier++) {
      const y = -0.048 - tier * 0.074;
      const plateGeo = ctx.makeCurvedPlateGeo(0.14 + tier * 0.012, 0.066, 0.88 + tier * 0.04, 0.011, 10);
      pivot.add(ctx.makeMesh(plateGeo, mats.obsidianArmor, { pos: [0, y, -0.135 - tier * 0.01] }));

      // Crimson Odoshi Lacing Band
      const laceGeo = ctx.makeCurvedPlateGeo(0.145 + tier * 0.012, 0.012, 0.90 + tier * 0.04, 0.008, 10);
      pivot.add(ctx.makeMesh(laceGeo, mats.crimsonLace, { pos: [0, y + 0.022, -0.135 - tier * 0.01] }));

      if (tier === 2) {
        const trimGeo = ctx.makeCurvedPlateGeo(0.146 + tier * 0.012, 0.010, 0.92 + tier * 0.04, 0.008, 10);
        pivot.add(ctx.makeMesh(trimGeo, mats.goldTrim, { pos: [0, y - 0.032, -0.135 - tier * 0.01] }));
      }
    }
    hips.add(pivot);
    kusazuri.push(pivot);
  }

  // Curved Saya Scabbard on Left Hip
  const sayaPivot = new THREE.Group();
  sayaPivot.name = 'sayaPivot';
  sayaPivot.position.set(-0.20, 0.055, -0.02);
  sayaPivot.rotation.set(0.46, 0.14, 0.18);
  const saya = createCurvedSaya(ctx, mats);
  sayaPivot.add(saya);
  hips.add(sayaPivot);

  // Tapered Mid-Torso / Abdominal Spine (sculpted LatheGeometry)
  const abdomenGeo = ctx.makeSculptedLathe(
    [
      [0.142, -0.02],
      [0.136, 0.06],
      [0.148, 0.15],
      [0.168, 0.24],
    ],
    { segments: 18, curveSamples: 14, scaleX: 1.06, scaleZ: 0.78 }
  );
  spine.add(ctx.makeMesh(abdomenGeo, mats.innerCloth, { name: 'sculptedAbdomen' }));

  // Sculpted Upper Chest, Broad Shoulders & Trapezius Slope
  const chestGeo = ctx.makeSculptedLathe(
    [
      [0.162, -0.03],
      [0.188, 0.05],
      [0.206, 0.135],
      [0.194, 0.185],
      [0.118, 0.228],
      [0.068, 0.252],
    ],
    { segments: 20, curveSamples: 18, scaleX: 1.12, scaleZ: 0.76 }
  );
  chest.add(ctx.makeMesh(chestGeo, mats.charcoalCloth, { name: 'sculptedChest' }));

  // Contoured Curved Lamellar Do Chestplate (Front + Back Tiers)
  for (let tier = 0; tier < 4; tier++) {
    const ty = -0.02 + tier * 0.062;
    const rad = 0.162 + tier * 0.011;
    const frontPlate = ctx.makeCurvedPlateGeo(rad, 0.058, 2.35, 0.014, 14);
    chest.add(ctx.makeMesh(frontPlate, mats.obsidianArmor, { pos: [0, ty, 0.012], scale: [1.14, 1, 0.80] }));

    const backPlate = ctx.makeCurvedPlateGeo(rad, 0.058, 2.20, 0.014, 14);
    chest.add(
      ctx.makeMesh(backPlate, mats.obsidianArmor, {
        pos: [0, ty, -0.012],
        rot: [0, Math.PI, 0],
        scale: [1.14, 1, 0.80],
      })
    );

    // Crimson Odoshi Lacing + Gold Kanamono Studs
    const laceBand = ctx.makeCurvedPlateGeo(rad + 0.004, 0.011, 2.32, 0.008, 14);
    chest.add(ctx.makeMesh(laceBand, mats.crimsonLace, { pos: [0, ty + 0.022, 0.013], scale: [1.14, 1, 0.80] }));
  }

  // Gold Kanamono Chest Crest & Collar Trim
  const chestTrimGeo = ctx.makeCurvedPlateGeo(0.202, 0.016, 1.95, 0.009, 14);
  chest.add(ctx.makeMesh(chestTrimGeo, mats.goldTrim, { pos: [0, 0.195, 0.015], scale: [1.12, 1, 0.79] }));

  // Gold Sun Emblem (Mon) on sternum
  const monRing = ctx.trackGeo(new THREE.TorusGeometry(0.036, 0.005, 8, 18));
  chest.add(ctx.makeMesh(monRing, mats.goldTrim, { pos: [0, 0.115, 0.165] }));
  chest.add(ctx.makeMesh(new THREE.SphereGeometry(0.014, 10, 8), mats.goldTrim, { pos: [0, 0.115, 0.165], scale: [1, 1, 0.45] }));

  // Shoulder Watagami Straps (connecting chestplate over trapezius to back)
  for (const s of [-1, 1]) {
    const strapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.115 * s, 0.185, 0.135),
      new THREE.Vector3(0.135 * s, 0.242, 0.02),
      new THREE.Vector3(0.120 * s, 0.185, -0.135),
    ]);
    const strapGeo = ctx.trackGeo(new THREE.TubeGeometry(strapCurve, 14, 0.018, 8, false));
    chest.add(ctx.makeMesh(strapGeo, mats.obsidianArmor, { scale: [1.35, 0.65, 1] }));

    const goldBuckle = ctx.makeMesh(new THREE.BoxGeometry(0.036, 0.018, 0.012), mats.goldTrim, {
      pos: [0.118 * s, 0.192, 0.14],
    });
    chest.add(goldBuckle);
  }

  // ==========================================================================
  // 1B. Flowing Crimson Scarf / Mantle Chain (VerletClothChain)
  // ==========================================================================

  const scarfWrapGeo = ctx.trackGeo(new THREE.TorusGeometry(0.105, 0.026, 10, 20));
  scarfWrapGeo.rotateX(Math.PI * 0.5);
  chest.add(ctx.makeMesh(scarfWrapGeo, mats.scarfCloth, { pos: [0, 0.228, 0.005], scale: [1.05, 1, 0.96] }));

  const scarfBones = [];
  let scarfParent = chest;
  const scarfSegLen = 0.145;
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Group();
    seg.name = `scarfBone_${i}`;
    if (i === 0) seg.position.set(-0.04, 0.20, -0.135);
    else seg.position.set(0, -scarfSegLen, 0);

    const wTop = 0.11 - i * 0.010;
    const wBot = Math.max(0.032, wTop - 0.012);
    const tailGeo = ctx.trackGeo(new THREE.PlaneGeometry(wTop, scarfSegLen * 1.08, 2, 2));
    // Taper bottom vertices
    const tp = tailGeo.attributes.position;
    for (let k = 0; k < tp.count; k++) {
      if (tp.getY(k) < 0) tp.setX(k, tp.getX(k) * (wBot / wTop));
    }
    tp.needsUpdate = true;
    tailGeo.computeVertexNormals();

    seg.add(ctx.makeMesh(tailGeo, mats.scarfCloth, { pos: [0, -scarfSegLen * 0.5, 0] }));
    scarfParent.add(seg);
    scarfBones.push(seg);
    scarfParent = seg;
  }

  let scarfVerlet = null;
  try {
    if (typeof VerletClothChain === 'function') {
      scarfVerlet = new VerletClothChain(scarfBones, {
        segmentLength: scarfSegLen,
        gravity: new THREE.Vector3(0, -7.8, 0),
        damping: 0.92,
        stiffness: 0.72,
      });
    }
  } catch (_) {
    scarfVerlet = null;
  }

  // ==========================================================================
  // 1C. Sculpted Neck, Porcelain Ash Mask, 3D Eyeballs, Eyelids, Jaw & Hair
  // ==========================================================================

  // Sculpted Neck (sternocleidomastoid taper)
  const neckGeo = ctx.makeSculptedLathe(
    [
      [0.068, -0.01],
      [0.056, 0.04],
      [0.054, 0.085],
      [0.060, 0.115],
    ],
    { segments: 14, curveSamples: 10, scaleX: 0.95, scaleZ: 1.02 }
  );
  neck.add(ctx.makeMesh(neckGeo, mats.charcoalCloth, { name: 'sculptedNeck' }));

  // Cranium Base (organic sculpted skull)
  const craniumGeo = ctx.makeSculptedLathe(
    [
      [0.056, -0.02],
      [0.088, 0.03],
      [0.104, 0.095],
      [0.102, 0.155],
      [0.078, 0.196],
      [0.022, 0.212],
    ],
    { segments: 18, curveSamples: 16, scaleX: 0.90, scaleZ: 1.06 }
  );
  head.add(ctx.makeMesh(craniumGeo, mats.charcoalCloth, { name: 'sculptedCranium' }));

  // Sculpted Porcelain Ash Mask (Brow Ridge, Cheekbones, Nose Bridge, Contoured Ceramic)
  const maskGeo = ctx.makeSculptedLathe(
    [
      [0.052, 0.002],
      [0.084, 0.036],
      [0.098, 0.082],
      [0.103, 0.125],
      [0.096, 0.165],
      [0.072, 0.194],
    ],
    {
      segments: 18,
      curveSamples: 16,
      phiStart: -Math.PI * 0.48,
      phiLength: Math.PI * 0.96,
      scaleX: 0.94,
      scaleZ: 1.08,
    }
  );
  // Sculpt brow ridge, cheekbones, and recessed eye sockets directly into mask vertices
  const mPos = maskGeo.attributes.position;
  for (let i = 0; i < mPos.count; i++) {
    let x = mPos.getX(i);
    const y = mPos.getY(i);
    let z = mPos.getZ(i);
    const ax = Math.abs(x);

    // Brow ridge protrusion
    const brow = Math.exp(-Math.pow((y - 0.132) / 0.015, 2)) * Math.exp(-Math.pow(ax / 0.065, 2));
    z += brow * 0.011;

    // Prominent cheekbones
    const cheek = Math.exp(-Math.pow((y - 0.078) / 0.020, 2)) * Math.exp(-Math.pow((ax - 0.048) / 0.024, 2));
    z += cheek * 0.010;
    x += Math.sign(x) * cheek * 0.006;

    // Sculpted nose bridge
    const nose = Math.exp(-Math.pow((y - 0.092) / 0.024, 2)) * Math.exp(-Math.pow(ax / 0.013, 2));
    z += nose * 0.018;

    // Recessed eye sockets
    const eyeRecess =
      Math.exp(-Math.pow((y - 0.110) / 0.014, 2)) * Math.exp(-Math.pow((ax - 0.034) / 0.018, 2));
    z -= eyeRecess * 0.022;

    mPos.setXYZ(i, x, y, z);
  }
  mPos.needsUpdate = true;
  maskGeo.computeVertexNormals();
  head.add(ctx.makeMesh(maskGeo, mats.porcelainMask, { pos: [0, 0.0, 0.006], name: 'porcelainAshMask' }));

  // Soot Fracture Veins etched across the Porcelain Mask
  const fracturePaths = [
    [
      new THREE.Vector3(-0.045, 0.172, 0.092),
      new THREE.Vector3(-0.038, 0.142, 0.106),
      new THREE.Vector3(-0.022, 0.125, 0.107),
      new THREE.Vector3(-0.015, 0.095, 0.114),
    ],
    [
      new THREE.Vector3(0.056, 0.155, 0.088),
      new THREE.Vector3(0.046, 0.126, 0.102),
      new THREE.Vector3(0.052, 0.092, 0.100),
      new THREE.Vector3(0.038, 0.058, 0.102),
    ],
    [
      new THREE.Vector3(-0.036, 0.086, 0.104),
      new THREE.Vector3(-0.050, 0.062, 0.096),
      new THREE.Vector3(-0.032, 0.035, 0.096),
    ],
  ];
  for (let i = 0; i < fracturePaths.length; i++) {
    const veinCurve = new THREE.CatmullRomCurve3(fracturePaths[i]);
    const veinGeo = ctx.trackGeo(new THREE.TubeGeometry(veinCurve, 12, 0.0018, 5, false));
    head.add(ctx.makeMesh(veinGeo, mats.sootVein, { name: `sootFracture_${i}` }));
  }

  // --- Recessed Eye Sockets, Actual 3D Eyeballs, Glowing Amber Irises & Articulated Eyelids ---
  function createArticulatedEye(sideSign) {
    const eName = sideSign < 0 ? 'left' : 'right';
    const socket = new THREE.Group();
    socket.name = `${eName}EyeSocket`;
    socket.position.set(0.034 * sideSign, 0.110, 0.092);
    head.add(socket);

    // Dark recessed cavity rim
    const cavity = ctx.makeMesh(new THREE.SphereGeometry(0.016, 10, 8), mats.socketVoid, {
      pos: [0, 0, -0.004],
      scale: [1.18, 0.78, 0.65],
    });
    socket.add(cavity);

    // 3D Eyeball Pivot (rotates for gaze tracking!)
    const eyeball = new THREE.Group();
    eyeball.name = `${eName}Eye`;
    socket.add(eyeball);

    eyeball.add(ctx.makeMesh(new THREE.SphereGeometry(0.0125, 14, 12), mats.scleraMat, { name: `${eName}Sclera` }));
    eyeball.add(
      ctx.makeMesh(new THREE.SphereGeometry(0.0072, 12, 10), mats.emberIris, {
        pos: [0, 0, 0.0078],
        scale: [1, 1, 0.45],
        name: `${eName}EmberIris`,
      })
    );
    eyeball.add(
      ctx.makeMesh(new THREE.SphereGeometry(0.0034, 10, 8), mats.pupilMat, {
        pos: [0, 0, 0.0108],
        scale: [1, 1, 0.35],
        name: `${eName}Pupil`,
      })
    );

    // Articulated Upper & Lower Eyelids (hemisphere shells pivoted at eyeball center)
    const upperLid = new THREE.Group();
    upperLid.name = `${eName}UpperLid`;
    const upperGeo = ctx.trackGeo(new THREE.SphereGeometry(0.0142, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.48));
    upperLid.add(ctx.makeMesh(upperGeo, mats.porcelainMask, { rot: [-0.35, 0, 0] }));
    socket.add(upperLid);

    const lowerLid = new THREE.Group();
    lowerLid.name = `${eName}LowerLid`;
    const lowerGeo = ctx.trackGeo(
      new THREE.SphereGeometry(0.0140, 12, 8, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44)
    );
    lowerLid.add(ctx.makeMesh(lowerGeo, mats.porcelainMask, { rot: [0.25, 0, 0] }));
    socket.add(lowerLid);

    return { socket, eyeball, upperLid, lowerLid };
  }

  const leftEyeRig = createArticulatedEye(-1);
  const rightEyeRig = createArticulatedEye(1);

  // Articulated Lower Jaw / Menpo Chin Guard
  const jaw = new THREE.Group();
  jaw.name = 'jaw';
  jaw.position.set(0, 0.042, 0.032);
  head.add(jaw);

  const jawGeo = ctx.makeCurvedPlateGeo(0.068, 0.044, 1.95, 0.012, 12);
  jaw.add(ctx.makeMesh(jawGeo, mats.obsidianArmor, { pos: [0, -0.012, 0.004], name: 'menpoJawGuard' }));
  jaw.add(
    ctx.makeMesh(ctx.makeCurvedPlateGeo(0.070, 0.008, 1.85, 0.006, 10), mats.goldTrim, {
      pos: [0, -0.032, 0.005],
    })
  );

  // Dark Tied Samurai Hair (Chonmage Topknot + Side Locks) & Kabuto Crescent Crest
  const hairTopGeo = ctx.makeSculptedLathe(
    [
      [0.098, 0.13],
      [0.108, 0.175],
      [0.092, 0.212],
      [0.032, 0.228],
    ],
    { segments: 16, curveSamples: 12, scaleX: 0.94, scaleZ: 1.08 }
  );
  head.add(ctx.makeMesh(hairTopGeo, mats.hairMat, { name: 'samuraiHairCrown' }));

  // Tied Topknot Ponytail
  const knotCord = ctx.trackGeo(new THREE.TorusGeometry(0.024, 0.006, 8, 14));
  knotCord.rotateX(Math.PI * 0.32);
  head.add(ctx.makeMesh(knotCord, mats.crimsonLace, { pos: [0, 0.215, -0.055] }));

  const topknotCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.218, -0.058),
    new THREE.Vector3(0, 0.248, -0.105),
    new THREE.Vector3(0, 0.210, -0.165),
    new THREE.Vector3(0, 0.140, -0.192),
  ]);
  const topknotGeo = ctx.trackGeo(new THREE.TubeGeometry(topknotCurve, 14, 0.021, 8, false));
  head.add(ctx.makeMesh(topknotGeo, mats.hairMat, { name: 'chonmageTopknot' }));

  // Headband (Hachimaki) + Ornate Gold Crescent Kabuto Crest (Maedate)
  const hachimaki = ctx.trackGeo(new THREE.TorusGeometry(0.103, 0.009, 8, 22));
  hachimaki.rotateX(Math.PI * 0.5);
  head.add(ctx.makeMesh(hachimaki, mats.obsidianArmor, { pos: [0, 0.166, 0.002], scale: [0.94, 1, 1.07] }));

  const crestGroup = new THREE.Group();
  crestGroup.name = 'kabutoCrest';
  crestGroup.position.set(0, 0.178, 0.110);
  const crescentGeo = ctx.trackGeo(new THREE.TorusGeometry(0.068, 0.0065, 8, 20, Math.PI * 1.15));
  crestGroup.add(
    ctx.makeMesh(crescentGeo, mats.goldTrim, {
      pos: [0, 0.052, 0],
      rot: [0.18, 0, Math.PI * 0.925],
      scale: [1.15, 0.92, 0.65],
    })
  );
  crestGroup.add(ctx.makeMesh(new THREE.SphereGeometry(0.015, 10, 8), mats.crimsonLace, { scale: [1, 1, 0.55] }));
  head.add(crestGroup);

  // Wire FacialExpressiveController
  let facial = null;
  try {
    if (typeof FacialExpressiveController === 'function') {
      facial = new FacialExpressiveController({
        leftEye: leftEyeRig.eyeball,
        rightEye: rightEyeRig.eyeball,
        leftUpperLid: leftEyeRig.upperLid,
        leftLowerLid: leftEyeRig.lowerLid,
        rightUpperLid: rightEyeRig.upperLid,
        rightLowerLid: rightEyeRig.lowerLid,
        jaw,
        head,
        neck,
      });
    }
  } catch (_) {
    facial = null;
  }

  // ==========================================================================
  // 1D. Sculpted Organic Arms, Independently Pivoted Sode Pauldrons, Kote & 5-Finger Hands
  // ==========================================================================

  function buildArm(sideSign, shoulderPivot, upperArmPivot, forearmPivot, handPivot) {
    const sName = sideSign < 0 ? 'left' : 'right';

    // Independently Pivoted Layered Curved Sode Pauldron
    const sodePivot = new THREE.Group();
    sodePivot.name = `${sName}Sode`;
    sodePivot.position.set(0.018 * sideSign, 0.042, 0);
    shoulderPivot.add(sodePivot);

    for (let tier = 0; tier < 4; tier++) {
      const y = -0.025 - tier * 0.052;
      const plateGeo = ctx.makeCurvedPlateGeo(0.088 + tier * 0.007, 0.048, 1.55, 0.010, 10);
      sodePivot.add(
        ctx.makeMesh(plateGeo, mats.obsidianArmor, {
          pos: [0.008 * sideSign, y, 0],
          rot: [0, sideSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, -0.14 * sideSign],
        })
      );
      const laceGeo = ctx.makeCurvedPlateGeo(0.092 + tier * 0.007, 0.009, 1.58, 0.006, 10);
      sodePivot.add(
        ctx.makeMesh(laceGeo, mats.crimsonLace, {
          pos: [0.008 * sideSign, y + 0.016, 0],
          rot: [0, sideSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, -0.14 * sideSign],
        })
      );
      if (tier === 3) {
        const trimGeo = ctx.makeCurvedPlateGeo(0.093 + tier * 0.007, 0.008, 1.60, 0.006, 10);
        sodePivot.add(
          ctx.makeMesh(trimGeo, mats.goldTrim, {
            pos: [0.008 * sideSign, y - 0.022, 0],
            rot: [0, sideSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, -0.14 * sideSign],
          })
        );
      }
    }

    // Sculpted Upper Arm (Deltoid Cap -> Bicep/Tricep Bulge -> Elbow Taper)
    const upperArmGeo = ctx.makeSculptedLathe(
      [
        [0.048, 0.038],
        [0.066, 0.002],
        [0.060, -0.065],
        [0.056, -0.145],
        [0.047, -0.235],
        [0.042, -P.upperArmLen],
      ],
      { segments: 16, curveSamples: 16, scaleX: 0.94, scaleZ: 1.06 }
    );
    upperArmPivot.add(ctx.makeMesh(upperArmGeo, mats.charcoalCloth, { name: `${sName}UpperArmMesh` }));

    // Sculpted Forearm (Brachioradialis Swell -> Slender Wrist)
    const forearmGeo = ctx.makeSculptedLathe(
      [
        [0.043, 0.012],
        [0.050, -0.055],
        [0.046, -0.120],
        [0.036, -0.195],
        [0.028, -P.forearmLen],
      ],
      { segments: 16, curveSamples: 14, scaleX: 0.90, scaleZ: 1.05 }
    );
    forearmPivot.add(ctx.makeMesh(forearmGeo, mats.innerCloth, { name: `${sName}ForearmMesh` }));

    // Armored Kote Forearm Guard (Contoured Steel Splints + Gold Bracer Rings)
    for (let sp = -1; sp <= 1; sp++) {
      const angle = (sideSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5) + sp * 0.52;
      const splintGeo = ctx.makeCurvedPlateGeo(0.048, 0.175, 0.42, 0.008, 6);
      forearmPivot.add(
        ctx.makeMesh(splintGeo, mats.obsidianArmor, {
          pos: [0, -0.135, 0],
          rot: [0, angle, 0],
        })
      );
    }
    const koteRingTop = ctx.trackGeo(new THREE.TorusGeometry(0.049, 0.005, 8, 16));
    koteRingTop.rotateX(Math.PI * 0.5);
    forearmPivot.add(ctx.makeMesh(koteRingTop, mats.goldTrim, { pos: [0, -0.052, 0] }));

    const koteRingBot = ctx.trackGeo(new THREE.TorusGeometry(0.036, 0.005, 8, 16));
    koteRingBot.rotateX(Math.PI * 0.5);
    forearmPivot.add(ctx.makeMesh(koteRingBot, mats.goldTrim, { pos: [0, -0.222, 0] }));

    // 5-Finger Articulated Anatomical Hand
    const handRig = createAnatomicalHand(sideSign, mats, ctx);
    handPivot.add(handRig.group);

    return { sodePivot, handRig };
  }

  const leftArmBuilt = buildArm(-1, leftShoulder, leftUpperArm, leftForearm, leftHand);
  const rightArmBuilt = buildArm(1, rightShoulder, rightUpperArm, rightForearm, rightHand);

  const leftSode = leftArmBuilt.sodePivot;
  const rightSode = rightArmBuilt.sodePivot;
  const leftHandRig = leftArmBuilt.handRig;
  const rightHandRig = rightArmBuilt.handRig;

  // Attach Physically Modelled Hoshikiri Katana to Right Hand Palm
  const katana = createHoshikiriKatana(ctx, mats);
  // Align katana rightGripSocket cleanly inside right hand palm
  const katanaMount = new THREE.Group();
  katanaMount.name = 'katanaMount';
  katanaMount.position.set(-0.018, -0.058, 0.012);
  katanaMount.rotation.set(Math.PI * 0.48, 0, 0);
  katana.position.set(0, 0.058, 0);
  katanaMount.add(katana);
  rightHand.add(katanaMount);

  // Weapon Slash Trail Ribbon attached to rig root group
  const slashTrail = createSlashTrail(ctx, group, 20);

  // ==========================================================================
  // 1E. Sculpted Organic Legs, Pleated Hakama, Laced Suneate & Waraji Tabi Boots
  // ==========================================================================

  function buildLeg(sideSign, thighPivot, shinPivot, footPivot) {
    const sName = sideSign < 0 ? 'left' : 'right';

    // Sculpted Quadriceps/Hamstring Thigh + Pleated Hakama Drape (fluted LatheGeometry)
    const hakamaGeo = ctx.makeSculptedLathe(
      [
        [0.096, 0.02],
        [0.118, -0.08],
        [0.126, -0.22],
        [0.114, -0.36],
        [0.082, -P.thighLen + 0.02],
        [0.060, -P.thighLen],
      ],
      { segments: 20, curveSamples: 16, scaleX: 0.96, scaleZ: 1.06, flutes: 7, fluteAmp: 0.055 }
    );
    thighPivot.add(ctx.makeMesh(hakamaGeo, mats.charcoalCloth, { name: `${sName}PleatedHakama` }));

    // Sculpted Knee Cap (Patella + Armored Tateage Poleyn)
    const kneeGeo = ctx.makeCurvedPlateGeo(0.068, 0.092, 1.45, 0.011, 10);
    shinPivot.add(ctx.makeMesh(kneeGeo, mats.obsidianArmor, { pos: [0, 0.012, 0.008], name: `${sName}KneePoleyn` }));
    shinPivot.add(
      ctx.makeMesh(ctx.makeCurvedPlateGeo(0.070, 0.010, 1.48, 0.006, 10), mats.goldTrim, {
        pos: [0, 0.054, 0.009],
      })
    );

    // Sculpted Lower Leg (Gastrocnemius Calf Swell -> Slender Achilles Ankle)
    const calfGeo = ctx.makeSculptedLathe(
      [
        [0.062, 0.0],
        [0.068, -0.095],
        [0.064, -0.175],
        [0.048, -0.285],
        [0.038, -0.375],
        [0.035, -P.shinLen],
      ],
      { segments: 16, curveSamples: 16, scaleX: 0.92, scaleZ: 1.04 }
    );
    shinPivot.add(ctx.makeMesh(calfGeo, mats.innerCloth, { name: `${sName}SculptedCalf` }));

    // Laced Suneate Shin Guard (3 Contoured Steel Splints + Crimson Ties)
    for (let sp = -1; sp <= 1; sp++) {
      const splintGeo = ctx.makeCurvedPlateGeo(0.064, 0.30, 0.50, 0.009, 6);
      shinPivot.add(
        ctx.makeMesh(splintGeo, mats.obsidianArmor, {
          pos: [0, -0.215, 0.006],
          rot: [0, sp * 0.56, 0],
        })
      );
    }
    for (const ty of [-0.095, -0.22, -0.34]) {
      const laceRing = ctx.trackGeo(new THREE.TorusGeometry(0.058 + (ty + 0.34) * 0.04, 0.0055, 8, 16));
      laceRing.rotateX(Math.PI * 0.5);
      shinPivot.add(ctx.makeMesh(laceRing, mats.crimsonLace, { pos: [0, ty, 0.002] }));
    }

    // Sculpted Arched Waraji Tabi Boot (Heel, Arch, Split Tabi Toe Box, Woven Straw Sole)
    const footBodyGeo = ctx.makeSculptedLathe(
      [
        [0.022, -0.055],
        [0.042, -0.025],
        [0.046, 0.035],
        [0.048, 0.105],
        [0.042, 0.155],
        [0.018, 0.178],
      ],
      { segments: 14, curveSamples: 14, scaleX: 1.02, scaleZ: 0.58 }
    );
    footBodyGeo.rotateX(Math.PI * 0.5);
    footPivot.add(
      ctx.makeMesh(footBodyGeo, mats.charcoalCloth, {
        pos: [0, -0.036, 0.025],
        name: `${sName}TabiFoot`,
      })
    );

    // Split Tabi Big Toe & Lesser Toes
    const bigToeGeo = ctx.trackGeo(new THREE.CapsuleGeometry(0.016, 0.028, 6, 8));
    bigToeGeo.rotateX(Math.PI * 0.5);
    footPivot.add(
      ctx.makeMesh(bigToeGeo, mats.charcoalCloth, {
        pos: [-0.020 * sideSign, -0.046, 0.175],
      })
    );
    const lesserToesGeo = ctx.trackGeo(new THREE.CapsuleGeometry(0.024, 0.026, 6, 8));
    lesserToesGeo.rotateX(Math.PI * 0.5);
    footPivot.add(
      ctx.makeMesh(lesserToesGeo, mats.charcoalCloth, {
        pos: [0.014 * sideSign, -0.046, 0.168],
        scale: [1.15, 0.72, 1],
      })
    );

    // Woven Straw Waraji Sole with Arched Instep
    const soleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.062, -0.045),
      new THREE.Vector3(0, -0.056, 0.045),
      new THREE.Vector3(0, -0.062, 0.145),
      new THREE.Vector3(0, -0.055, 0.195),
    ]);
    const soleGeo = ctx.trackGeo(new THREE.TubeGeometry(soleCurve, 14, 0.012, 8, false));
    footPivot.add(ctx.makeMesh(soleGeo, mats.warajiStraw, { scale: [3.8, 0.65, 1], name: `${sName}WarajiSole` }));

    // Crimson Waraji Ankle & Instep Straps
    const ankleTie = ctx.trackGeo(new THREE.TorusGeometry(0.040, 0.005, 6, 14));
    ankleTie.rotateX(Math.PI * 0.5);
    footPivot.add(ctx.makeMesh(ankleTie, mats.crimsonLace, { pos: [0, -0.006, 0] }));
  }

  buildLeg(-1, leftThigh, leftShin, leftFoot);
  buildLeg(1, rightThigh, rightShin, rightFoot);

  // ==========================================================================
  // 2. Named Bone Map (Full Skeleton + Armor + Face + Finger Joints)
  // ==========================================================================

  const bones = {
    hips,
    spine,
    torso: spine, // Compatibility alias
    chest,
    neck,
    head,
    jaw,
    leftEye: leftEyeRig.eyeball,
    rightEye: rightEyeRig.eyeball,
    leftUpperLid: leftEyeRig.upperLid,
    leftLowerLid: leftEyeRig.lowerLid,
    rightUpperLid: rightEyeRig.upperLid,
    rightLowerLid: rightEyeRig.lowerLid,
    leftShoulder,
    leftSode,
    leftUpperArm,
    leftForearm,
    leftHand,
    rightShoulder,
    rightSode,
    rightUpperArm,
    rightForearm,
    rightHand,
    leftThigh,
    leftShin,
    leftFoot,
    rightThigh,
    rightShin,
    rightFoot,
    sayaPivot,
    katanaMount,
  };

  for (let i = 0; i < kusazuri.length; i++) {
    bones[kusazuri[i].name] = kusazuri[i];
  }
  for (let i = 0; i < scarfBones.length; i++) {
    bones[scarfBones[i].name] = scarfBones[i];
  }
  for (const [k, v] of Object.entries(leftHandRig.joints)) {
    bones[`left_${k}`] = v;
  }
  for (const [k, v] of Object.entries(rightHandRig.joints)) {
    bones[`right_${k}`] = v;
  }

  // ==========================================================================
  // 3. Layered Animation State Machine with Smooth Crossfade Blending
  // ==========================================================================

  const ANIM_BONES = [
    'hips',
    'spine',
    'chest',
    'neck',
    'head',
    'leftUpperArm',
    'leftForearm',
    'leftHand',
    'rightUpperArm',
    'rightForearm',
    'rightHand',
    'leftThigh',
    'leftShin',
    'leftFoot',
    'rightThigh',
    'rightShin',
    'rightFoot',
  ];

  // State tracking
  let currentState = 'idle';
  let stateTime = 0;
  let stridePhase = 0;
  let smoothedTurn = 0;
  let parryAlignPitch = 0;
  let parryAlignYaw = 0;
  let parryAlignTimer = 0;

  // Target pose buffer (zero per-frame allocations)
  const targetPose = {};
  for (let i = 0; i < ANIM_BONES.length; i++) {
    targetPose[ANIM_BONES[i]] = { x: 0, y: 0, z: 0 };
  }
  let targetHipY = P.hipY;
  let targetHipX = 0;
  let targetHipZ = 0;
  let targetBlendRate = 12;
  let wantTwoHandedIK = true;
  let leftHandPose = 'katana_grip';
  let rightHandPose = 'katana_grip';

  function resetTargetPose() {
    for (let i = 0; i < ANIM_BONES.length; i++) {
      const p = targetPose[ANIM_BONES[i]];
      p.x = 0;
      p.y = 0;
      p.z = 0;
    }
    targetHipY = P.hipY;
    targetHipX = 0;
    targetHipZ = 0;
    targetBlendRate = 12;
    wantTwoHandedIK = true;
    leftHandPose = 'katana_grip';
    rightHandPose = 'katana_grip';
  }

  function setRot(name, x, y, z) {
    const p = targetPose[name];
    p.x = x;
    p.y = y;
    p.z = z;
  }

  function addRot(name, x, y, z) {
    const p = targetPose[name];
    p.x += x;
    p.y += y;
    p.z += z;
  }

  function normalizeState(state) {
    switch (state) {
      case 'atk_horiz':
        return 'atk1';
      case 'atk_rev':
        return 'atk2';
      case 'atk_vert':
        return 'atk3';
      case 'atk_heavy':
        return 'heavy';
      case 'atk_charged':
        return 'charged';
      case 'parry_perfect':
        return 'deflect';
      default:
        return state || 'idle';
    }
  }

  // Natural Chudan-no-Kamae ready katana posture
  function applyChudanReadyArms(breath) {
    setRot('rightUpperArm', -0.62 + breath * 0.02, -0.34, 0.24);
    setRot('rightForearm', -0.92, 0.14, -0.08);
    setRot('rightHand', 0.18, -0.06, -0.10);

    setRot('leftUpperArm', -0.68 + breath * 0.02, 0.48, -0.26);
    setRot('leftForearm', -0.96, -0.18, 0.10);
    setRot('leftHand', 0.14, 0.08, 0.12);
  }

  // Evaluates locomotion + combat + reaction target pose
  function evaluateStatePose(state, t, time, moveSpeed, turnRate) {
    resetTargetPose();
    const breath = Math.sin(time * 2.3);
    const breathSlow = Math.sin(time * 1.15);

    // Subtle universal chest breathing expansion
    addRot('chest', breath * 0.022, 0, 0);

    switch (state) {
      // ==================== LOCOMOTION ====================
      case 'idle': {
        targetBlendRate = 9;
        targetHipY = P.hipY - 0.02 + breath * 0.008;
        setRot('hips', 0.03, -0.22, 0);
        setRot('spine', 0.04 + breath * 0.015, 0.10, 0);
        setRot('chest', 0.03 + breath * 0.022, 0.14, 0);
        setRot('neck', -0.02, -0.04, 0);
        setRot('head', -0.02, -0.02 + Math.sin(time * 0.7) * 0.04, 0);

        setRot('leftThigh', -0.14, -0.10, -0.06);
        setRot('leftShin', 0.24, 0, 0);
        setRot('leftFoot', -0.10, 0, 0);

        setRot('rightThigh', 0.14, 0.14, 0.06);
        setRot('rightShin', 0.18, 0, 0);
        setRot('rightFoot', -0.30, 0, 0);

        applyChudanReadyArms(breath);
        break;
      }

      case 'idle_look': {
        targetBlendRate = 7;
        targetHipY = P.hipY - 0.015 + breath * 0.008;
        const scan = Math.sin(time * 0.85) * 0.42;
        setRot('hips', 0.02, -0.16, 0);
        setRot('spine', 0.03, 0.08 + scan * 0.18, 0);
        setRot('chest', 0.02 + breath * 0.02, 0.10 + scan * 0.28, 0);
        setRot('neck', 0.0, scan * 0.35, 0);
        setRot('head', -0.03 + Math.sin(time * 1.3) * 0.04, scan * 0.55, 0);
        setRot('leftThigh', -0.10, -0.08, -0.05);
        setRot('leftShin', 0.18, 0, 0);
        setRot('leftFoot', -0.08, 0, 0);
        setRot('rightThigh', 0.12, 0.12, 0.05);
        setRot('rightShin', 0.16, 0, 0);
        setRot('rightFoot', -0.26, 0, 0);
        applyChudanReadyArms(breath);
        break;
      }

      case 'walk_slow':
      case 'walk':
      case 'run':
      case 'sprint': {
        const isSprint = state === 'sprint';
        const isRun = state === 'run' || isSprint;
        const isSlow = state === 'walk_slow';
        targetBlendRate = isRun ? 15 : 11;

        const amp = isSprint ? 0.96 : isRun ? 0.78 : isSlow ? 0.36 : 0.54;
        const leanFwd = isSprint ? 0.34 : isRun ? 0.22 : isSlow ? 0.05 : 0.09;
        const bobAmp = isSprint ? 0.068 : isRun ? 0.052 : 0.024;
        const kneeLift = isSprint ? 1.12 : isRun ? 0.92 : isSlow ? 0.38 : 0.58;

        const ph = stridePhase;
        const sL = Math.sin(ph);
        const cL = Math.cos(ph);
        const sR = Math.sin(ph + Math.PI);
        const cR = Math.cos(ph + Math.PI);

        targetHipY = P.hipY - (isSprint ? 0.085 : isRun ? 0.055 : 0.02) + Math.abs(Math.sin(ph)) * bobAmp;
        setRot('hips', leanFwd * 0.35, -sL * 0.14, clamp(-turnRate * 0.18, -0.24, 0.24) + sL * 0.04);
        setRot('spine', leanFwd * 0.45, sL * 0.16, clamp(-turnRate * 0.14, -0.18, 0.18));
        setRot('chest', leanFwd * 0.30 + breath * 0.02, sL * 0.18, 0);
        // Head stabilization counter-acting torso lean & yaw
        setRot('neck', -leanFwd * 0.45, -sL * 0.08, 0);
        setRot('head', -leanFwd * 0.42, -sL * 0.10 + clamp(turnRate * 0.15, -0.25, 0.25), 0);

        // Left leg stride
        const lKnee = Math.max(0.10, -cL * kneeLift + (sL > 0 ? 0.15 : 0.32));
        setRot('leftThigh', -sL * amp - 0.06, 0, -0.03);
        setRot('leftShin', lKnee, 0, 0);
        setRot('leftFoot', -lKnee * 0.42 + sL * 0.24, 0, 0);

        // Right leg stride
        const rKnee = Math.max(0.10, -cR * kneeLift + (sR > 0 ? 0.15 : 0.32));
        setRot('rightThigh', -sR * amp - 0.06, 0, 0.03);
        setRot('rightShin', rKnee, 0, 0);
        setRot('rightFoot', -rKnee * 0.42 + sR * 0.24, 0, 0);

        if (isSprint) {
          // Sprint: Katana swept back in right hand, left arm pumping naturally
          wantTwoHandedIK = false;
          leftHandPose = 'fist';
          setRot('rightUpperArm', 0.56 + sL * 0.14, -0.18, 0.38);
          setRot('rightForearm', -0.44, 0.12, 0);
          setRot('rightHand', 0.48, 0, -0.14);

          setRot('leftUpperArm', -sR * 0.85 - 0.12, 0.14, -0.16);
          setRot('leftForearm', -1.05 - Math.max(0, -sR) * 0.45, 0, 0);
          setRot('leftHand', 0, 0, 0.08);
        } else if (isRun) {
          // Run: One-handed low-side katana carry, athletic left arm counter-swing
          wantTwoHandedIK = false;
          leftHandPose = 'relaxed';
          setRot('rightUpperArm', 0.34 + sL * 0.18, -0.24, 0.32);
          setRot('rightForearm', -0.58, 0.10, 0);
          setRot('rightHand', 0.35, 0, -0.10);

          setRot('leftUpperArm', -sR * 0.65 - 0.06, 0.12, -0.14);
          setRot('leftForearm', -0.82 - Math.max(0, -sR) * 0.35, 0, 0);
          setRot('leftHand', 0, 0, 0.06);
        } else {
          // Walk / Walk Slow: Two-handed composed katana carry with gentle sway
          wantTwoHandedIK = true;
          setRot('rightUpperArm', -0.54 + sL * 0.10, -0.32, 0.24);
          setRot('rightForearm', -0.88 + sL * 0.06, 0.12, -0.06);
          setRot('rightHand', 0.18, -0.06, -0.08);

          setRot('leftUpperArm', -0.62 + sL * 0.08, 0.46, -0.24);
          setRot('leftForearm', -0.92, -0.16, 0.08);
        }
        break;
      }

      case 'walk_back': {
        targetBlendRate = 12;
        const ph = -stridePhase;
        const sL = Math.sin(ph);
        const sR = Math.sin(ph + Math.PI);
        targetHipY = P.hipY - 0.045 + Math.abs(sL) * 0.022;
        setRot('hips', 0.06, -0.18, 0);
        setRot('spine', 0.08, 0.10, 0);
        setRot('chest', 0.06, 0.12, 0);
        setRot('head', -0.10, -0.06, 0);

        setRot('leftThigh', -sL * 0.44 - 0.12, 0, -0.04);
        setRot('leftShin', 0.34 + Math.max(0, sL) * 0.38, 0, 0);
        setRot('leftFoot', -0.18, 0, 0);

        setRot('rightThigh', -sR * 0.44 - 0.12, 0, 0.04);
        setRot('rightShin', 0.34 + Math.max(0, sR) * 0.38, 0, 0);
        setRot('rightFoot', -0.18, 0, 0);

        applyChudanReadyArms(breath);
        break;
      }

      case 'strafe_left':
      case 'strafe_right': {
        const dir = state === 'strafe_left' ? -1 : 1;
        targetBlendRate = 13;
        const ph = stridePhase;
        const s = Math.sin(ph);
        targetHipY = P.hipY - 0.055 + Math.abs(s) * 0.025;
        setRot('hips', 0.06, -0.14 * dir, 0.08 * dir);
        setRot('spine', 0.06, 0.10 * dir, -0.05 * dir);
        setRot('chest', 0.04, 0.08 * dir, -0.04 * dir);
        setRot('head', -0.06, -0.06 * dir, 0);

        setRot('leftThigh', -0.18, 0, -0.18 + s * 0.28 * dir);
        setRot('leftShin', 0.38 + Math.max(0, -s * dir) * 0.28, 0, 0);
        setRot('leftFoot', -0.18, 0, 0.08);

        setRot('rightThigh', -0.18, 0, 0.18 - s * 0.28 * dir);
        setRot('rightShin', 0.38 + Math.max(0, s * dir) * 0.28, 0, 0);
        setRot('rightFoot', -0.18, 0, -0.08);

        applyChudanReadyArms(breath);
        break;
      }

      case 'turn_left':
      case 'turn_right': {
        const dir = state === 'turn_left' ? 1 : -1;
        targetBlendRate = 12;
        const p = Math.sin(clamp(t * 5.0, 0, Math.PI));
        targetHipY = P.hipY - 0.035;
        setRot('hips', 0.04, 0.18 * dir * p, 0);
        setRot('spine', 0.04, 0.24 * dir * p, 0);
        setRot('chest', 0.03, 0.28 * dir * p, 0);
        setRot('head', -0.03, 0.32 * dir * p, 0);
        setRot('leftThigh', -0.16 * p, 0.12 * dir, -0.06);
        setRot('leftShin', 0.32, 0, 0);
        setRot('rightThigh', 0.12 * p, -0.12 * dir, 0.06);
        setRot('rightShin', 0.26, 0, 0);
        applyChudanReadyArms(breath);
        break;
      }

      case 'stop_settle': {
        targetBlendRate = 14;
        const decay = Math.exp(-t * 5.5);
        targetHipY = P.hipY - 0.07 * decay - 0.02;
        setRot('hips', 0.10 * decay, -0.22, 0);
        setRot('spine', 0.14 * decay, 0.10, 0);
        setRot('chest', 0.08 * decay, 0.14, 0);
        setRot('leftThigh', -0.28 * decay - 0.12, -0.08, -0.06);
        setRot('leftShin', 0.48 * decay + 0.20, 0, 0);
        setRot('rightThigh', 0.22 * decay + 0.12, 0.12, 0.06);
        setRot('rightShin', 0.34 * decay + 0.16, 0, 0);
        applyChudanReadyArms(breath);
        break;
      }

      case 'jump': {
        targetBlendRate = 16;
        wantTwoHandedIK = false;
        leftHandPose = 'open';
        targetHipY = P.hipY + 0.05;
        setRot('hips', -0.10, -0.10, 0);
        setRot('spine', 0.14, 0.06, 0);
        setRot('chest', 0.10, 0.08, 0);
        setRot('leftThigh', -0.68, 0, -0.08);
        setRot('leftShin', 1.15, 0, 0);
        setRot('leftFoot', 0.35, 0, 0);
        setRot('rightThigh', -0.32, 0, 0.08);
        setRot('rightShin', 0.68, 0, 0);
        setRot('rightFoot', 0.42, 0, 0);
        setRot('rightUpperArm', -0.35, -0.28, 0.55);
        setRot('rightForearm', -0.78, 0, 0);
        setRot('leftUpperArm', -0.45, 0.20, -0.62);
        setRot('leftForearm', -0.82, 0, 0);
        break;
      }

      case 'fall': {
        targetBlendRate = 12;
        wantTwoHandedIK = false;
        leftHandPose = 'open';
        targetHipY = P.hipY + 0.02;
        setRot('hips', -0.06, -0.08, 0);
        setRot('spine', 0.16, 0.05, 0);
        setRot('chest', 0.12, 0.05, 0);
        setRot('head', 0.18, 0, 0);
        setRot('leftThigh', -0.48, 0, -0.12);
        setRot('leftShin', 0.88, 0, 0);
        setRot('leftFoot', 0.22, 0, 0);
        setRot('rightThigh', -0.24, 0, 0.12);
        setRot('rightShin', 0.52, 0, 0);
        setRot('rightFoot', 0.28, 0, 0);
        setRot('rightUpperArm', -0.68, -0.22, 0.72);
        setRot('rightForearm', -0.65, 0, 0);
        setRot('leftUpperArm', -0.78, 0.16, -0.78);
        setRot('leftForearm', -0.68, 0, 0);
        break;
      }

      case 'land': {
        targetBlendRate = 18;
        const p = Math.exp(-t * 6.5);
        targetHipY = P.hipY - 0.24 * p - 0.02;
        setRot('hips', 0.20 * p, -0.18, 0);
        setRot('spine', 0.28 * p, 0.08, 0);
        setRot('chest', 0.18 * p, 0.10, 0);
        setRot('head', -0.28 * p, 0, 0);
        setRot('leftThigh', -0.68 * p - 0.12, -0.08, -0.10);
        setRot('leftShin', 1.24 * p + 0.20, 0, 0);
        setRot('leftFoot', -0.48 * p, 0, 0);
        setRot('rightThigh', -0.52 * p + 0.10, 0.10, 0.10);
        setRot('rightShin', 1.05 * p + 0.18, 0, 0);
        setRot('rightFoot', -0.42 * p, 0, 0);
        applyChudanReadyArms(breath);
        break;
      }

      // ==================== 10-MOVE KATANA COMBAT ====================
      case 'atk1': {
        // Horizontal right-to-left slash with full hip/shoulder torque
        targetBlendRate = 22;
        const p = clamp(t / 0.42, 0, 1);
        const wind = smoothstep(0.0, 0.24, p);
        const swing = smoothstep(0.24, 0.62, p);
        const yaw = lerp(0.85, -1.15, swing) * wind;

        targetHipY = P.hipY - 0.09 - 0.04 * Math.sin(p * Math.PI);
        setRot('hips', 0.08, yaw * 0.55, 0);
        setRot('spine', 0.12, yaw * 0.48, 0);
        setRot('chest', 0.10, yaw * 0.42, 0);
        setRot('head', -0.08, -yaw * 0.45, 0);

        setRot('rightUpperArm', -1.05, lerp(-0.95, 0.85, swing), lerp(0.85, -0.25, swing));
        setRot('rightForearm', -0.42, 0.18, lerp(-0.6, 0.5, swing));
        setRot('rightHand', 0.25, 0, lerp(-0.75, 0.65, swing));

        setRot('leftThigh', -0.34, -0.18, -0.10);
        setRot('leftShin', 0.56, 0, 0);
        setRot('rightThigh', 0.28, 0.22, 0.10);
        setRot('rightShin', 0.44, 0, 0);
        break;
      }

      case 'atk2': {
        // Reverse diagonal upward slash (low-left to high-right)
        targetBlendRate = 22;
        const p = clamp(t / 0.44, 0, 1);
        const swing = smoothstep(0.20, 0.66, p);
        const yaw = lerp(-0.92, 0.96, swing);

        targetHipY = P.hipY - 0.11 + swing * 0.08;
        setRot('hips', 0.06, yaw * 0.52, 0);
        setRot('spine', lerp(0.18, -0.06, swing), yaw * 0.46, 0);
        setRot('chest', lerp(0.14, -0.08, swing), yaw * 0.42, 0);
        setRot('head', 0, -yaw * 0.45, 0);

        setRot('rightUpperArm', lerp(-0.25, -1.85, swing), lerp(0.62, -0.58, swing), lerp(-0.32, 0.68, swing));
        setRot('rightForearm', lerp(-0.95, -0.32, swing), -0.15, 0.12);
        setRot('rightHand', lerp(0.42, -0.25, swing), 0, lerp(0.45, -0.45, swing));

        setRot('leftThigh', -0.26, -0.15, -0.09);
        setRot('leftShin', 0.48, 0, 0);
        setRot('rightThigh', 0.30, 0.18, 0.09);
        setRot('rightShin', 0.38, 0, 0);
        break;
      }

      case 'atk3': {
        // Powerful vertical overhead cleave with step-in
        targetBlendRate = 22;
        const p = clamp(t / 0.52, 0, 1);
        const raise = smoothstep(0.0, 0.32, p);
        const cleave = smoothstep(0.32, 0.68, p);

        targetHipY = P.hipY - 0.04 + raise * 0.06 - cleave * 0.18;
        targetHipZ = cleave * 0.14;
        setRot('hips', lerp(-0.08, 0.24, cleave), lerp(0.20, -0.26, cleave), 0);
        setRot('spine', lerp(-0.18, 0.36, cleave), lerp(0.14, -0.18, cleave), 0);
        setRot('chest', lerp(-0.14, 0.28, cleave), 0, 0);
        setRot('head', lerp(0.12, -0.24, cleave), 0, 0);

        setRot('rightUpperArm', lerp(-2.55, -0.28, cleave), -0.16, 0.14);
        setRot('rightForearm', lerp(-1.12, -0.22, cleave), 0, 0);
        setRot('rightHand', lerp(-0.35, 0.68, cleave), 0, 0);

        setRot('leftThigh', lerp(-0.18, -0.58, cleave), -0.06, -0.08);
        setRot('leftShin', lerp(0.28, 0.92, cleave), 0, 0);
        setRot('rightThigh', lerp(0.12, 0.46, cleave), 0.10, 0.08);
        setRot('rightShin', lerp(0.24, 0.42, cleave), 0, 0);
        break;
      }

      case 'atk_diag': {
        // Sweeping diagonal Kesa-giri (high-right shoulder to low-left hip)
        targetBlendRate = 22;
        const p = clamp(t / 0.46, 0, 1);
        const cut = smoothstep(0.22, 0.65, p);
        const yaw = lerp(0.88, -0.96, cut);

        targetHipY = P.hipY - 0.05 - cut * 0.10;
        setRot('hips', 0.12, yaw * 0.50, 0);
        setRot('spine', lerp(-0.10, 0.24, cut), yaw * 0.46, lerp(0.10, -0.12, cut));
        setRot('chest', lerp(-0.08, 0.20, cut), yaw * 0.40, 0);
        setRot('head', 0, -yaw * 0.42, 0);

        setRot('rightUpperArm', lerp(-2.25, -0.22, cut), lerp(-0.52, 0.65, cut), lerp(0.62, -0.35, cut));
        setRot('rightForearm', lerp(-0.92, -0.30, cut), 0.12, lerp(-0.42, 0.48, cut));
        setRot('rightHand', lerp(-0.22, 0.55, cut), 0, lerp(-0.45, 0.52, cut));

        setRot('leftThigh', -0.40, -0.14, -0.10);
        setRot('leftShin', 0.68, 0, 0);
        setRot('rightThigh', 0.34, 0.18, 0.10);
        setRot('rightShin', 0.40, 0, 0);
        break;
      }

      case 'heavy': {
        // High-guard Jodan wind-up -> crushing overhead strike
        targetBlendRate = 18;
        const p = clamp(t / 0.72, 0, 1);
        const wind = smoothstep(0.0, 0.44, p);
        const crush = smoothstep(0.44, 0.76, p);

        targetHipY = P.hipY + 0.04 * wind - 0.24 * crush;
        targetHipZ = crush * 0.18;
        setRot('hips', lerp(-0.12, 0.30, crush), lerp(0.28, -0.32, crush), 0);
        setRot('spine', lerp(-0.26 * wind, 0.44, crush), lerp(0.18, -0.20, crush), 0);
        setRot('chest', lerp(-0.22 * wind, 0.34, crush), 0, 0);
        setRot('head', lerp(0.18 * wind, -0.32, crush), 0, 0);

        setRot('rightUpperArm', lerp(-2.78 * wind - 0.5 * (1 - wind), -0.12, crush), -0.10, 0.12);
        setRot('rightForearm', lerp(-1.25 * wind - 0.6 * (1 - wind), -0.14, crush), 0, 0);
        setRot('rightHand', lerp(-0.45, 0.78, crush), 0, 0);

        setRot('leftThigh', lerp(-0.22, -0.72, crush), -0.08, -0.12);
        setRot('leftShin', lerp(0.32, 1.12, crush), 0, 0);
        setRot('rightThigh', lerp(0.16, 0.52, crush), 0.12, 0.12);
        setRot('rightShin', lerp(0.26, 0.48, crush), 0, 0);
        break;
      }

      case 'charged': {
        // Low Iaijutsu crouch-and-draw lightning slash
        targetBlendRate = 24;
        const p = clamp(t / 0.68, 0, 1);
        const draw = smoothstep(0.42, 0.68, p);

        targetHipY = P.hipY - 0.28 * (1 - draw * 0.55);
        targetHipZ = draw * 0.22;
        const yaw = lerp(-0.95, 1.25, draw);
        setRot('hips', 0.22, yaw * 0.58, 0);
        setRot('spine', 0.26 * (1 - draw * 0.4), yaw * 0.52, 0);
        setRot('chest', 0.18 * (1 - draw * 0.4), yaw * 0.46, 0);
        setRot('head', -0.20, -yaw * 0.55, 0);

        // One-handed lightning Iai draw from left hip across to wide right follow-through
        wantTwoHandedIK = false;
        leftHandPose = draw < 0.35 ? 'katana_grip' : 'open';
        setRot('rightUpperArm', lerp(-0.45, -1.25, draw), lerp(0.95, -1.10, draw), lerp(-0.45, 1.15, draw));
        setRot('rightForearm', lerp(-1.35, -0.18, draw), 0.2, 0);
        setRot('rightHand', lerp(0.2, 0.35, draw), 0, lerp(0.65, -0.75, draw));

        // Left hand stays on saya mouth then snaps back for counterweight
        setRot('leftUpperArm', lerp(-0.35, 0.48, draw), lerp(0.25, -0.35, draw), lerp(-0.12, -0.58, draw));
        setRot('leftForearm', lerp(-0.98, -0.55, draw), 0, 0);

        setRot('leftThigh', -0.78 + draw * 0.22, -0.14, -0.14);
        setRot('leftShin', 1.24 - draw * 0.32, 0, 0);
        setRot('rightThigh', 0.32 + draw * 0.24, 0.18, 0.14);
        setRot('rightShin', 0.84 - draw * 0.30, 0, 0);
        break;
      }

      case 'atk_run': {
        // Forward momentum lunging sweep
        targetBlendRate = 22;
        const p = clamp(t / 0.48, 0, 1);
        const sweep = smoothstep(0.18, 0.66, p);
        const yaw = lerp(0.75, -1.05, sweep);

        targetHipY = P.hipY - 0.16;
        targetHipZ = 0.18 * sweep;
        setRot('hips', 0.22, yaw * 0.48, 0);
        setRot('spine', 0.26, yaw * 0.44, 0);
        setRot('chest', 0.18, yaw * 0.40, 0);
        setRot('head', -0.26, -yaw * 0.42, 0);

        setRot('rightUpperArm', -1.18, lerp(-0.82, 0.92, sweep), lerp(0.92, -0.28, sweep));
        setRot('rightForearm', -0.28, 0.12, lerp(-0.55, 0.55, sweep));
        setRot('rightHand', 0.38, 0, lerp(-0.68, 0.62, sweep));

        setRot('leftThigh', -0.68, -0.10, -0.10);
        setRot('leftShin', 1.02, 0, 0);
        setRot('rightThigh', 0.56, 0.12, 0.10);
        setRot('rightShin', 0.36, 0, 0);
        break;
      }

      case 'atk_dash': {
        // Low piercing dash thrust (tsuki)
        targetBlendRate = 24;
        const p = clamp(t / 0.44, 0, 1);
        const thrust = smoothstep(0.16, 0.54, p);

        targetHipY = P.hipY - 0.22;
        targetHipZ = 0.26 * thrust;
        setRot('hips', 0.24, -0.42, 0);
        setRot('spine', 0.28, 0.22, 0);
        setRot('chest', 0.22, 0.28, 0);
        setRot('head', -0.32, -0.10, 0);

        setRot('rightUpperArm', lerp(-0.45, -1.48, thrust), -0.14, 0.12);
        setRot('rightForearm', lerp(-1.28, -0.08, thrust), 0, 0);
        setRot('rightHand', lerp(0.15, 0.85, thrust), 0, 0);

        setRot('leftThigh', -0.78, -0.10, -0.12);
        setRot('leftShin', 1.18, 0, 0);
        setRot('rightThigh', 0.64, 0.16, 0.12);
        setRot('rightShin', 0.30, 0, 0);
        break;
      }

      case 'atk_counter': {
        // Lightning parry riposte cross-slash
        targetBlendRate = 26;
        const p = clamp(t / 0.40, 0, 1);
        const riposte = smoothstep(0.12, 0.58, p);
        const yaw = lerp(-0.98, 1.18, riposte);

        targetHipY = P.hipY - 0.12;
        targetHipZ = 0.15 * riposte;
        setRot('hips', 0.12, yaw * 0.54, 0);
        setRot('spine', 0.14, yaw * 0.48, 0);
        setRot('chest', 0.12, yaw * 0.44, 0);
        setRot('head', -0.12, -yaw * 0.46, 0);

        setRot('rightUpperArm', lerp(-1.55, -0.65, riposte), lerp(0.85, -0.95, riposte), lerp(-0.45, 0.92, riposte));
        setRot('rightForearm', lerp(-0.78, -0.22, riposte), 0, 0);
        setRot('rightHand', 0.35, 0, lerp(0.55, -0.62, riposte));

        setRot('leftThigh', -0.48, -0.12, -0.10);
        setRot('leftShin', 0.78, 0, 0);
        setRot('rightThigh', 0.38, 0.16, 0.10);
        setRot('rightShin', 0.42, 0, 0);
        break;
      }

      case 'atk_finisher': {
        // Dramatic spinning execution plunge
        targetBlendRate = 22;
        const p = clamp(t / 0.86, 0, 1);
        const spin = smoothstep(0.0, 0.52, p);
        const plunge = smoothstep(0.52, 0.84, p);

        targetHipY = P.hipY + 0.16 * Math.sin(spin * Math.PI) - 0.28 * plunge;
        targetHipZ = 0.22 * plunge;
        setRot('hips', lerp(-0.08, 0.36, plunge), spin * Math.PI * 2, 0);
        setRot('spine', lerp(-0.18, 0.48, plunge), 0, 0);
        setRot('chest', lerp(-0.14, 0.32, plunge), 0, 0);
        setRot('head', lerp(0.10, -0.34, plunge), 0, 0);

        setRot('rightUpperArm', lerp(-2.72, -0.15, plunge), -0.12, 0.14);
        setRot('rightForearm', lerp(-1.05, -0.12, plunge), 0, 0);
        setRot('rightHand', lerp(-0.35, 0.92, plunge), 0, 0);

        setRot('leftThigh', lerp(-0.55, -0.88, plunge), -0.08, -0.12);
        setRot('leftShin', lerp(0.95, 1.32, plunge), 0, 0);
        setRot('rightThigh', lerp(-0.25, 0.54, plunge), 0.12, 0.12);
        setRot('rightShin', lerp(0.62, 0.48, plunge), 0, 0);
        break;
      }

      // ==================== DEFENSE & REACTIONS ====================
      case 'block': {
        // Two-handed diagonal blade guard held firmly across chest
        targetBlendRate = 20;
        leftHandPose = 'guard';
        rightHandPose = 'guard';
        targetHipY = P.hipY - 0.08;
        setRot('hips', 0.08, -0.26 + parryAlignYaw * 0.25, 0);
        setRot('spine', 0.10, 0.16 + parryAlignYaw * 0.25, 0);
        setRot('chest', 0.08, 0.16 + parryAlignYaw * 0.30, 0);
        setRot('head', -0.08 + parryAlignPitch * 0.2, -0.08, 0);

        setRot('rightUpperArm', -1.28 + parryAlignPitch * 0.35, 0.34 + parryAlignYaw * 0.35, 0.22);
        setRot('rightForearm', -1.22, -0.24, 0.48);
        setRot('rightHand', 0.12, 0.15, 0.78);

        setRot('leftThigh', -0.32, -0.12, -0.10);
        setRot('leftShin', 0.56, 0, 0);
        setRot('rightThigh', 0.22, 0.16, 0.10);
        setRot('rightShin', 0.42, 0, 0);
        break;
      }

      case 'deflect': {
        // Crisp directional upward/outward sword-clash deflection!
        targetBlendRate = 28;
        leftHandPose = 'guard';
        rightHandPose = 'guard';
        const p = clamp(t / 0.32, 0, 1);
        const snap = smoothstep(0.0, 0.35, p);

        targetHipY = P.hipY - 0.06 + 0.03 * snap;
        setRot('hips', 0.05, lerp(-0.28, 0.22, snap) + parryAlignYaw * 0.3, 0);
        setRot('spine', 0.04, lerp(0.14, 0.28, snap), 0);
        setRot('chest', -0.04, lerp(0.16, 0.34, snap), 0);
        setRot('head', -0.04, -0.16, 0);

        setRot(
          'rightUpperArm',
          lerp(-1.22, -1.92, snap) + parryAlignPitch * 0.4,
          lerp(0.32, -0.48, snap) + parryAlignYaw * 0.4,
          lerp(0.22, 0.78, snap)
        );
        setRot('rightForearm', lerp(-1.18, -0.52, snap), -0.16, lerp(0.45, -0.35, snap));
        setRot('rightHand', -0.18, 0.10, lerp(0.72, -0.42, snap));

        setRot('leftThigh', -0.28, -0.12, -0.10);
        setRot('leftShin', 0.48, 0, 0);
        setRot('rightThigh', 0.26, 0.16, 0.10);
        setRot('rightShin', 0.36, 0, 0);
        break;
      }

      case 'parry_fail': {
        // Pushed-back guard break recoil
        targetBlendRate = 18;
        wantTwoHandedIK = false;
        leftHandPose = 'open';
        const p = Math.sin(clamp(t / 0.55, 0, 1) * Math.PI);
        targetHipY = P.hipY - 0.08 * p;
        targetHipZ = -0.14 * p;
        setRot('hips', -0.16 * p, -0.22, 0);
        setRot('spine', -0.28 * p, -0.18 * p, 0);
        setRot('chest', -0.24 * p, -0.22 * p, 0);
        setRot('head', -0.22 * p, 0.18 * p, 0);

        setRot('rightUpperArm', -0.85, -0.68 * p, 1.15 * p + 0.3);
        setRot('rightForearm', -0.55, 0, 0);
        setRot('leftUpperArm', -0.72, 0.52 * p, -1.05 * p - 0.3);
        setRot('leftForearm', -0.62, 0, 0);

        setRot('leftThigh', -0.22, -0.10, -0.12);
        setRot('leftShin', 0.48, 0, 0);
        setRot('rightThigh', 0.26, 0.14, 0.12);
        setRot('rightShin', 0.44, 0, 0);
        break;
      }

      case 'dodge_fwd':
      case 'dodge_back':
      case 'dodge_left':
      case 'dodge_right':
      case 'dash': {
        targetBlendRate = 24;
        wantTwoHandedIK = false;
        leftHandPose = 'fist';
        targetHipY = P.hipY - 0.24;

        const pitch =
          state === 'dodge_back' ? -0.26 : state === 'dodge_fwd' || state === 'dash' ? 0.44 : 0.18;
        const roll = state === 'dodge_left' ? 0.36 : state === 'dodge_right' ? -0.36 : 0;

        setRot('hips', pitch * 0.4, -0.22, roll * 0.5);
        setRot('spine', pitch * 0.5, 0.14, roll * 0.4);
        setRot('chest', pitch * 0.35, 0.16, roll * 0.3);
        setRot('head', -pitch * 0.55, 0, -roll * 0.4);

        setRot('rightUpperArm', 0.52, -0.22, 0.48);
        setRot('rightForearm', -0.52, 0, 0);
        setRot('leftUpperArm', -0.78, 0.28, -0.38);
        setRot('leftForearm', -1.12, 0, 0);

        setRot('leftThigh', -0.78, -0.10, -0.14);
        setRot('leftShin', 1.24, 0, 0);
        setRot('rightThigh', 0.48, 0.12, 0.14);
        setRot('rightShin', 0.56, 0, 0);
        break;
      }

      case 'spirit': {
        // Channeling solar/spirit energy through blade
        targetBlendRate = 14;
        const pulse = Math.sin(time * 8.0) * 0.04;
        targetHipY = P.hipY - 0.10;
        setRot('hips', 0.06, -0.16, 0);
        setRot('spine', -0.06 + pulse, 0.08, 0);
        setRot('chest', -0.08 + pulse, 0.08, 0);
        setRot('head', -0.14, 0, 0);

        setRot('rightUpperArm', -1.55 + pulse, 0.18, 0.12);
        setRot('rightForearm', -1.18, 0, 0);
        setRot('rightHand', -0.12, 0, 0);

        setRot('leftThigh', -0.36, -0.10, -0.12);
        setRot('leftShin', 0.66, 0, 0);
        setRot('rightThigh', 0.22, 0.12, 0.12);
        setRot('rightShin', 0.48, 0, 0);
        break;
      }

      case 'heal': {
        // Left hand raises talisman/gourd to chest while right hand lowers katana
        targetBlendRate = 12;
        wantTwoHandedIK = false;
        leftHandPose = 'interact';
        targetHipY = P.hipY - 0.04 + breathSlow * 0.012;
        setRot('hips', 0.02, -0.12, 0);
        setRot('spine', 0.06, 0.06, 0);
        setRot('chest', 0.04, 0.06, 0);
        setRot('head', 0.14, -0.06, 0);

        setRot('rightUpperArm', 0.14, -0.18, 0.26);
        setRot('rightForearm', -0.38, 0, 0);
        setRot('leftUpperArm', -1.05, 0.58, -0.18);
        setRot('leftForearm', -1.48, -0.25, 0);

        setRot('leftThigh', -0.14, -0.06, -0.06);
        setRot('leftShin', 0.24, 0, 0);
        setRot('rightThigh', 0.10, 0.08, 0.06);
        setRot('rightShin', 0.20, 0, 0);
        break;
      }

      case 'interact': {
        targetBlendRate = 12;
        wantTwoHandedIK = false;
        leftHandPose = 'interact';
        targetHipY = P.hipY - 0.08;
        setRot('hips', 0.10, -0.10, 0);
        setRot('spine', 0.18, 0.08, 0);
        setRot('chest', 0.14, 0.08, 0);
        setRot('head', 0.18, 0, 0);

        setRot('rightUpperArm', 0.18, -0.14, 0.24);
        setRot('rightForearm', -0.45, 0, 0);
        setRot('leftUpperArm', -1.12, 0.18, -0.12);
        setRot('leftForearm', -0.36, 0, 0);

        setRot('leftThigh', -0.26, -0.06, -0.06);
        setRot('leftShin', 0.44, 0, 0);
        setRot('rightThigh', 0.18, 0.08, 0.06);
        setRot('rightShin', 0.34, 0, 0);
        break;
      }

      case 'hurt': {
        targetBlendRate = 24;
        wantTwoHandedIK = false;
        leftHandPose = 'open';
        const p = Math.exp(-t * 4.5);
        targetHipY = P.hipY - 0.09 * p;
        targetHipZ = -0.10 * p;
        setRot('hips', -0.18 * p, 0.22 * p, 0.10 * p);
        setRot('spine', -0.32 * p, -0.14 * p, 0.12 * p);
        setRot('chest', -0.26 * p, -0.16 * p, 0.08 * p);
        setRot('head', -0.38 * p, 0.24 * p, -0.16 * p);

        setRot('rightUpperArm', -0.42, -0.45 * p, 0.65 * p + 0.24);
        setRot('rightForearm', -0.68, 0, 0);
        setRot('leftUpperArm', -0.54, 0.32 * p, -0.78 * p - 0.22);
        setRot('leftForearm', -0.72, 0, 0);

        setRot('leftThigh', -0.24, -0.08, -0.08);
        setRot('leftShin', 0.46, 0, 0);
        setRot('rightThigh', 0.22, 0.10, 0.08);
        setRot('rightShin', 0.40, 0, 0);
        break;
      }

      case 'stagger': {
        targetBlendRate = 14;
        wantTwoHandedIK = false;
        leftHandPose = 'open';
        const sway = Math.sin(time * 5.2) * 0.16;
        targetHipY = P.hipY - 0.16;
        setRot('hips', 0.14, sway, sway * 0.5);
        setRot('spine', 0.24, -sway * 0.6, sway * 0.4);
        setRot('chest', 0.18, -sway * 0.5, 0);
        setRot('head', 0.34, sway * 0.8, sway * 0.4);

        setRot('rightUpperArm', 0.18, -0.24, 0.42);
        setRot('rightForearm', -0.44, 0, 0);
        setRot('leftUpperArm', -0.22, 0.28, -0.48);
        setRot('leftForearm', -0.64, 0, 0);

        setRot('leftThigh', -0.48, -0.12, -0.12);
        setRot('leftShin', 0.88, 0, 0);
        setRot('rightThigh', 0.22, 0.14, 0.12);
        setRot('rightShin', 0.62, 0, 0);
        break;
      }

      case 'death': {
        targetBlendRate = 10;
        wantTwoHandedIK = false;
        leftHandPose = 'open';
        rightHandPose = 'relaxed';
        const p = smoothstep(0.0, 0.95, t);
        const kneel = smoothstep(0.0, 0.42, p);
        const collapse = smoothstep(0.42, 1.0, p);

        targetHipY = lerp(P.hipY, 0.18, collapse) - 0.36 * kneel * (1 - collapse);
        targetHipZ = collapse * 0.42;
        setRot('hips', lerp(0.18 * kneel, Math.PI * 0.48, collapse), -0.15 * collapse, 0.14 * collapse);
        setRot('spine', lerp(0.28 * kneel, 0.18, collapse), 0, 0);
        setRot('chest', lerp(0.20 * kneel, 0.12, collapse), 0, 0);
        setRot('head', lerp(0.42 * kneel, -0.22, collapse), 0.32 * collapse, 0.18 * collapse);

        setRot('rightUpperArm', lerp(-0.18, -0.62, collapse), -0.25, lerp(0.32, 0.95, collapse));
        setRot('rightForearm', lerp(-0.45, -0.28, collapse), 0, 0);
        setRot('leftUpperArm', lerp(-0.15, -0.78, collapse), 0.22, lerp(-0.28, -1.05, collapse));
        setRot('leftForearm', lerp(-0.52, -0.32, collapse), 0, 0);

        setRot('leftThigh', lerp(-0.65 * kneel, -0.22, collapse), -0.10, -0.14);
        setRot('leftShin', lerp(1.65 * kneel, 0.48, collapse), 0, 0);
        setRot('rightThigh', lerp(-0.35 * kneel, 0.12, collapse), 0.12, 0.16);
        setRot('rightShin', lerp(1.42 * kneel, 0.32, collapse), 0, 0);
        break;
      }

      case 'victory': {
        // Ceremonial katana salute / flourishing chiburi
        targetBlendRate = 11;
        wantTwoHandedIK = false;
        leftHandPose = 'fist';
        targetHipY = P.hipY + 0.01 + breath * 0.008;
        setRot('hips', -0.03, -0.24, 0);
        setRot('spine', -0.05, 0.12, 0);
        setRot('chest', -0.06 + breath * 0.02, 0.16, 0);
        setRot('head', -0.08, -0.06, 0);

        setRot('rightUpperArm', -1.95, -0.16, 0.34);
        setRot('rightForearm', -0.45, 0.12, 0);
        setRot('rightHand', -0.15, 0, -0.18);

        setRot('leftUpperArm', 0.12, 0.28, -0.32);
        setRot('leftForearm', -0.88, -0.18, 0);

        setRot('leftThigh', -0.12, -0.10, -0.08);
        setRot('leftShin', 0.18, 0, 0);
        setRot('rightThigh', 0.14, 0.12, 0.08);
        setRot('rightShin', 0.16, 0, 0);
        break;
      }

      default: {
        applyChudanReadyArms(breath);
        break;
      }
    }
  }

  // ==========================================================================
  // 4. Main Per-Frame Update: Crossfade, IK, Cloth, Armor & Facial
  // ==========================================================================

  function updateAnimation(state, dt, time = 0, moveSpeed = 0, options = {}) {
    const safeDt = clamp(Number(dt) || 0.016, 0.0001, 0.08);
    const normState = normalizeState(state);

    if (normState !== currentState) {
      currentState = normState;
      stateTime = 0;
    } else {
      stateTime += safeDt;
    }

    const {
      world = null,
      grounded = true,
      lookTarget = null,
      speaking = false,
      turnRate = 0,
      twoHandedIK = true,
      footIK = true,
      handPoseOverride = null,
    } = options;

    smoothedTurn = damp(smoothedTurn, turnRate || 0, 10, safeDt);

    // Decay temporary parry alignment
    if (parryAlignTimer > 0) {
      parryAlignTimer = Math.max(0, parryAlignTimer - safeDt);
    } else {
      parryAlignPitch = damp(parryAlignPitch, 0, 8, safeDt);
      parryAlignYaw = damp(parryAlignYaw, 0, 8, safeDt);
    }

    // Advance stride phase synchronized to actual ground speed (prevents foot sliding!)
    const isLocomotion =
      normState === 'walk_slow' ||
      normState === 'walk' ||
      normState === 'run' ||
      normState === 'sprint' ||
      normState === 'walk_back' ||
      normState === 'strafe_left' ||
      normState === 'strafe_right';

    if (isLocomotion) {
      const effectiveSpeed = Math.max(
        0.4,
        moveSpeed ||
          (normState === 'sprint'
            ? 8.2
            : normState === 'run'
              ? 5.6
              : normState === 'walk_slow'
                ? 1.5
                : 2.8)
      );
      const strideLength = normState === 'sprint' ? 2.45 : normState === 'run' ? 2.05 : 1.38;
      stridePhase += (effectiveSpeed / strideLength) * Math.PI * 2 * safeDt;
    }

    // Evaluate layered target pose
    evaluateStatePose(normState, stateTime, time, moveSpeed, smoothedTurn);

    // Smooth quaternion/euler crossfade blending across all animated bones
    const blendAlpha = dampAlpha(targetBlendRate, safeDt);
    hips.position.y = lerp(hips.position.y, targetHipY, blendAlpha);
    hips.position.x = lerp(hips.position.x, targetHipX, blendAlpha);
    hips.position.z = lerp(hips.position.z, targetHipZ, blendAlpha);

    for (let i = 0; i < ANIM_BONES.length; i++) {
      const name = ANIM_BONES[i];
      const bone = bones[name];
      const tp = targetPose[name];
      _e1.set(tp.x, tp.y, tp.z, 'XYZ');
      _q1.setFromEuler(_e1);
      bone.quaternion.slerp(_q1, blendAlpha);
    }

    // Ensure world matrices are fresh before IK solvers
    group.updateMatrixWorld(true);

    // --- Two-Handed Katana Grip IK (Left Arm -> katana.leftGripSocket) ---
    if (twoHandedIK && wantTwoHandedIK && normState !== 'death') {
      try {
        if (typeof solveTwoHandedGrip === 'function') {
          solveTwoHandedGrip(leftUpperArm, leftForearm, leftHand, katana.leftGripSocket, 1.0);
        } else if (typeof solveTwoBoneIK === 'function') {
          katana.leftGripSocket.getWorldPosition(_v1);
          leftShoulder.getWorldPosition(_v2);
          _v2.x -= 0.35;
          _v2.y -= 0.25;
          _v2.z -= 0.22;
          solveTwoBoneIK(leftUpperArm, leftForearm, leftHand, _v1, _v2, 1.0);
        }
      } catch (_) {
        // Keep blended procedural left-arm grip pose
      }
    }

    // --- Terrain-Conforming Foot IK ---
    if (footIK && grounded && world && typeof world.getGroundHeight === 'function' && normState !== 'death') {
      try {
        if (typeof solveFootIK === 'function') {
          solveFootIK(leftThigh, leftShin, leftFoot, world, { footHeight: P.ankleY });
          solveFootIK(rightThigh, rightShin, rightFoot, world, { footHeight: P.ankleY });
        }
      } catch (_) {
        // Keep blended procedural leg pose
      }
    }

    // --- Secondary Armor Dynamics: Independently Pivoted Sode Pauldrons ---
    const lArmLift = Math.abs(leftUpperArm.rotation.x) * 0.34 + Math.max(0, -leftUpperArm.rotation.z) * 0.58;
    const rArmLift = Math.abs(rightUpperArm.rotation.x) * 0.34 + Math.max(0, rightUpperArm.rotation.z) * 0.58;
    leftSode.rotation.z = damp(leftSode.rotation.z, -clamp(lArmLift, 0, 0.85), 14, safeDt);
    rightSode.rotation.z = damp(rightSode.rotation.z, clamp(rArmLift, 0, 0.85), 14, safeDt);

    // --- Secondary Armor Dynamics: 6 Swinging Kusazuri Panels ---
    for (let i = 0; i < kusazuri.length; i++) {
      const panel = kusazuri[i];
      const isLeft = i === 0 || i === 2 || i === 4;
      const thighPitch = isLeft ? leftThigh.rotation.x : rightThigh.rotation.x;
      const isFront = i === 0 || i === 1;
      const isBack = i === 4 || i === 5;
      let swingX = panel.userData.baseRotX;
      if (isFront) swingX += Math.max(0, -thighPitch) * 0.62 + 0.04;
      else if (isBack) swingX -= Math.max(0, thighPitch) * 0.58 + 0.04;
      else swingX += Math.abs(thighPitch) * 0.25;
      panel.rotation.x = damp(panel.rotation.x, swingX, 14, safeDt);
    }

    // --- Secondary Saya Scabbard Subtle Motion ---
    sayaPivot.rotation.x = damp(sayaPivot.rotation.x, 0.46 + Math.abs(leftThigh.rotation.x) * 0.14, 10, safeDt);

    // --- Flowing Scarf Verlet Cloth Simulation (with Wind/Velocity Fallback) ---
    let verletRan = false;
    if (scarfVerlet && typeof scarfVerlet.update === 'function') {
      try {
        _v3.set(
          Math.sin(time * 2.1) * 1.4,
          0.35 * Math.sin(time * 3.4),
          -(1.2 + moveSpeed * 0.85)
        );
        scarfVerlet.update(safeDt, _v3);
        verletRan = true;
      } catch (_) {
        verletRan = false;
      }
    }
    if (!verletRan) {
      const windPush = clamp(0.18 + moveSpeed * 0.11, 0.18, 1.15);
      for (let i = 0; i < scarfBones.length; i++) {
        const wave = Math.sin(time * (4.2 + moveSpeed * 0.5) - i * 0.72) * (0.09 + i * 0.025);
        const flutter = Math.cos(time * 3.1 - i * 0.6) * (0.04 + i * 0.012);
        scarfBones[i].rotation.x = damp(scarfBones[i].rotation.x, windPush * (0.55 + i * 0.10) + wave, 10, safeDt);
        scarfBones[i].rotation.z = damp(scarfBones[i].rotation.z, flutter - smoothedTurn * 0.12, 10, safeDt);
      }
    }

    // --- 5-Finger Hand Poses ---
    const lPose = handPoseOverride?.left || (typeof handPoseOverride === 'string' ? handPoseOverride : leftHandPose);
    const rPose = handPoseOverride?.right || (typeof handPoseOverride === 'string' ? handPoseOverride : rightHandPose);
    leftHandRig.setPose(lPose, safeDt);
    rightHandRig.setPose(rPose, safeDt);

    // --- Facial Expressive Controller (Blinking, Gaze Tracking & Jaw) ---
    let facialRan = false;
    if (facial && typeof facial.update === 'function') {
      try {
        facial.update(safeDt, time, { lookTarget, speaking, state: normState });
        facialRan = true;
      } catch (_) {
        facialRan = false;
      }
    }
    if (!facialRan) {
      // Built-in natural blink + jaw speech/breathing fallback
      const blinkCycle = time % 4.3;
      const blink = blinkCycle > 4.12 ? Math.sin(((blinkCycle - 4.12) / 0.18) * Math.PI) : 0;
      leftEyeRig.upperLid.rotation.x = blink * 0.78;
      rightEyeRig.upperLid.rotation.x = blink * 0.78;
      leftEyeRig.lowerLid.rotation.x = -blink * 0.28;
      rightEyeRig.lowerLid.rotation.x = -blink * 0.28;

      const jawOpen = speaking ? 0.08 + Math.abs(Math.sin(time * 13.5)) * 0.16 : 0;
      jaw.rotation.x = damp(jaw.rotation.x, jawOpen, 18, safeDt);

      if (lookTarget && lookTarget.isVector3) {
        head.worldToLocal(_v4.copy(lookTarget));
        const eyeYaw = clamp(Math.atan2(_v4.x, Math.max(0.15, _v4.z)), -0.35, 0.35);
        const eyePitch = clamp(-Math.atan2(_v4.y - 0.11, Math.max(0.15, _v4.z)), -0.25, 0.25);
        leftEyeRig.eyeball.rotation.y = damp(leftEyeRig.eyeball.rotation.y, eyeYaw, 14, safeDt);
        rightEyeRig.eyeball.rotation.y = damp(rightEyeRig.eyeball.rotation.y, eyeYaw, 14, safeDt);
        leftEyeRig.eyeball.rotation.x = damp(leftEyeRig.eyeball.rotation.x, eyePitch, 14, safeDt);
        rightEyeRig.eyeball.rotation.x = damp(rightEyeRig.eyeball.rotation.x, eyePitch, 14, safeDt);
      }
    }

    // --- Update Slash Trail Ribbon ---
    group.updateMatrixWorld(true);
    katana.bladeBaseSocket.getWorldPosition(_v1);
    katana.bladeTipSocket.getWorldPosition(_v2);
    slashTrail.update(_v1, _v2, safeDt);
  }

  // ==========================================================================
  // 5. Public API Methods
  // ==========================================================================

  function getWeaponTipWorldPos(outVec = new THREE.Vector3()) {
    group.updateMatrixWorld(true);
    return katana.bladeTipSocket.getWorldPosition(outVec);
  }

  function getWeaponBaseWorldPos(outVec = new THREE.Vector3()) {
    group.updateMatrixWorld(true);
    return katana.bladeBaseSocket.getWorldPosition(outVec);
  }

  function setHitFlash(amount) {
    ctx.setHitFlash(amount);
  }

  function setSlashTrail(active, colorHex = null) {
    slashTrail.setActive(active, colorHex);
  }

  /**
   * Aligns Kagenori's guard/deflection posture toward an incoming enemy strike direction.
   */
  function setParryAlign(dirVec) {
    if (!dirVec) return;
    _v1.set(dirVec.x || 0, dirVec.y || 0, dirVec.z || 0);
    if (_v1.lengthSq() < 1e-6) return;
    _v1.normalize();

    // Transform world direction into rig local space
    _m1.copy(group.matrixWorld).invert();
    _v1.transformDirection(_m1);

    parryAlignYaw = clamp(Math.atan2(_v1.x, Math.max(0.2, _v1.z)), -0.85, 0.85);
    parryAlignPitch = clamp(-Math.asin(clamp(_v1.y, -0.8, 0.8)), -0.65, 0.65);
    parryAlignTimer = 0.35;
  }

  function dispose() {
    ctx.dispose();
  }

  // Initial pose settlement
  updateAnimation('idle', 0.016, 0, 0, { twoHandedIK: false, footIK: false });

  return {
    group,
    bones,
    leftHandRig,
    rightHandRig,
    facial,
    katana,
    updateAnimation,
    getWeaponTipWorldPos,
    getWeaponBaseWorldPos,
    setHitFlash,
    setSlashTrail,
    setParryAlign,
    dispose,
  };
}
